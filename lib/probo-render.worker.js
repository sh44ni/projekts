import { mountProbo, PROBO_CONFIG } from './probo.js';
import { proboWorkerFactory } from './probo-worker.js';
import { isLowEndRenderer } from './device-tier.js';

let instance = null;
let controller = null;
let view = null;
let visibility = [true, true];
let reducedMotion = false;
let stateSignature = '';
const METHODS = new Set(['setPose', 'setExpression', 'glanceAt', 'setPointerNormalized', 'setFlight', 'setPaused', 'triggerEmote', 'renderOnce']);

function publishState(state, force = false) {
  const snapshot = { emote: state.emote, lastEmote: state.lastEmote, paused: state.paused, pose: state.pose, expression: state.expression };
  const signature = JSON.stringify(snapshot);
  if (signature !== stateSignature || force) {
    stateSignature = signature;
    self.postMessage({ type: 'state', state: snapshot });
  }
}

async function initialize(message) {
  if (typeof self.requestAnimationFrame !== 'function') {
    self.postMessage({ type: 'unsupported' });
    return;
  }
  controller = new AbortController();
  const { canvas, options } = message;
  view = message.view;
  reducedMotion = options.reducedMotion;
  let declined = false;
  let polls = 0;
  const data = Promise.resolve().then(() => controller.signal.aborted ? null : proboWorkerFactory().buildProboData({ smudge: PROBO_CONFIG.surface.smudge, lod: options.lod }).payload);
  instance = await mountProbo(null, {
    ...options, canvas, width: view.width, height: view.height,
    pixelRatio: view.pixelRatio, mobile: view.mobile, fixedSize: true,
    signal: controller.signal,
    workerTask: { promise: data, cancel() {} },
    acceptContext: gl => {
      declined = !options.allowWeakRenderer && isLowEndRenderer(gl, view.mobile);
      return !declined;
    },
    onContextLost: reason => self.postMessage({ type: 'context-lost', reason }),
    onIdlePoll: () => { if (polls++ < 8) self.postMessage({ type: 'idle' }); },
    onAfterRenderStep: publishState,
  });
  if (controller.signal.aborted) { instance?.destroy(); return; }
  if (!instance) {
    self.postMessage({ type: declined ? 'declined' : 'unsupported' });
    return;
  }
  instance.resizeView(view.width, view.height, view.pixelRatio, view.mobile);
  instance.setVisibility(...visibility);
  instance.setReducedMotion(reducedMotion);
  self.postMessage({ type: 'ready', marks: performance.getEntriesByType('mark').map(m => ({ name: m.name, time: performance.timeOrigin + m.startTime })) });
  publishState(instance.state);
}

self.onmessage = event => {
  const message = event.data;
  if (message.type === 'init') {
    initialize(message).catch(error => self.postMessage({ type: 'error', message: String(error?.message || error) }));
  } else if (message.type === 'resize') {
    view = message.view;
    instance?.resizeView(view.width, view.height, view.pixelRatio, view.mobile);
  } else if (message.type === 'visibility') {
    visibility = message.value;
    instance?.setVisibility(...visibility);
  } else if (message.type === 'reduced-motion') {
    reducedMotion = message.value;
    instance?.setReducedMotion(reducedMotion);
  } else if (message.type === 'clear-emote') {
    if (instance) instance.state.emote = null;
  } else if (message.type === 'call' && instance && METHODS.has(message.method)) {
    try {
      const value = instance[message.method](...message.args);
      publishState(instance.state, message.method === 'triggerEmote');
      if (message.id) self.postMessage({ type: 'reply', id: message.id, value });
    } catch (error) {
      self.postMessage({ type: 'error', message: String(error?.message || error) });
    }
  } else if (message.type === 'destroy') {
    controller?.abort();
    if (instance) {
      const gl = instance.renderer.getContext();
      instance.destroy();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    self.close();
  }
};
self.postMessage({ type: 'booted' });
