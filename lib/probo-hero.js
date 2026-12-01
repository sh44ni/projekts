import { PROBO_RENDER_WORKER_VERSION } from './probo-worker-version.js';

// The DOM and intro timeline stay on the main thread. The exact existing rig,
// textures, shaders and animation loop can run on a transferred canvas.
export function canRenderInWorker() {
  return typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined' && typeof HTMLCanvasElement !== 'undefined' && typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function';
}

async function mountMainThread(container, options) {
  const { mountProbo } = await import('./probo.js');
  const instance = await mountProbo(container, options);
  if (instance) instance.canvas.dataset.proboThread = 'main';
  return instance;
}

export async function mountProbo(container, options = {}) {
  if (!canRenderInWorker() || options.mainThread || options.canvas) return mountMainThread(container, options);
  if (options.signal?.aborted) return null;
  const canvas = document.createElement('canvas');
  canvas.dataset.proboThread = 'worker';
  container.appendChild(canvas);
  let worker;
  try {
    worker = new Worker(`/probo/render-worker.${PROBO_RENDER_WORKER_VERSION}.js`, { name: 'probo-render' });
  } catch {
    canvas.remove();
    return mountMainThread(container, options);
  }
  let destroyed = false, ready = false, serial = 0;
  let resizeObserver, intersectionObserver, timeout;
  const replies = new Map();
  const baseState = { emote: null, lastEmote: null, paused: !!options.startPaused };
  const mqReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mqMobile = matchMedia('(pointer: coarse)');
  const post = (message, transfer = []) => { if (!destroyed) worker.postMessage(message, transfer); };
  const measure = () => {
    const rect = container.getBoundingClientRect();
    const mobile = mqMobile.matches || innerWidth <= 768;
    return { width: rect.width || options.width || 520, height: rect.height || options.height || 560, pixelRatio: options.pixelRatio || Math.min(devicePixelRatio || 1, options.lod === 'mobile' ? 1.25 : 2), mobile };
  };
  const resize = () => post({ type: 'resize', view: measure() });
  let visible = true;
  const syncVisibility = () => post({ type: 'visibility', value: [visible, !document.hidden] });
  const syncReduced = () => post({ type: 'reduced-motion', value: mqReduced.matches });
  let settle;
  const initialized = new Promise(resolve => { settle = resolve; });

  function cleanup() {
    if (destroyed) return;
    post({ type: 'destroy' });
    destroyed = true;
    clearTimeout(timeout);
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', syncVisibility);
    mqReduced.removeEventListener('change', syncReduced);
    options.signal?.removeEventListener('abort', abort);
    for (const resolve of replies.values()) resolve(null);
    replies.clear();
    canvas.remove();
    // Termination also releases resources if the worker is stuck in a driver call.
    setTimeout(() => worker.terminate(), 0);
  }
  function abort() { cleanup(); settle('aborted'); }
  function failure(reason) {
    container.dataset.proboWorkerFailure = String(reason?.message || reason || 'worker-error').slice(0, 200);
    const wasReady = ready;
    cleanup();
    settle('unsupported');
    if (wasReady) options.onContextLost?.('worker-unavailable');
  }
  worker.onerror = failure;
  worker.onmessageerror = failure;
  worker.onmessage = ({ data }) => {
    if (destroyed) return;
    if (data.type === 'booted') {
      try {
        const offscreen = canvas.transferControlToOffscreen();
        post({ type: 'init', canvas: offscreen, options: safeOptions, view: measure() }, [offscreen]);
      } catch (error) { failure(error); }
    } else if (data.type === 'ready') {
      ready = true;
      clearTimeout(timeout);
      for (const mark of data.marks || []) performance.mark(mark.name.replace('probo:', 'probo:worker:'), { startTime: Math.max(0, mark.time - performance.timeOrigin) });
      canvas.dataset.proboReady = 'true';
      performance.mark('probo:worker:ready');
      settle('ready');
    } else if (data.type === 'idle') options.onIdlePoll?.();
    else if (data.type === 'state') {
      Object.assign(baseState, data.state);
      canvas.dataset.proboEmote = data.state.emote?.name || '';
    } else if (data.type === 'reply') {
      replies.get(data.id)?.(data.value);
      replies.delete(data.id);
    } else if (data.type === 'declined') { cleanup(); settle('declined'); }
    else if (data.type === 'unsupported' || data.type === 'error') failure(data.message || data.type);
    else if (data.type === 'context-lost') {
      cleanup(); settle('declined'); options.onContextLost?.(data.reason);
    }
  };
  options.signal?.addEventListener('abort', abort, { once: true });
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  intersectionObserver = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    syncVisibility();
  }, { threshold: 0.02 });
  intersectionObserver.observe(container.closest('[data-hero]') || container);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', syncVisibility);
  mqReduced.addEventListener('change', syncReduced);
  timeout = setTimeout(() => failure('startup-timeout'), 12000);
  const safeOptions = {};
  for (const key of ['lod', 'overscan', 'camera', 'manualLoop', 'preserveDrawingBuffer', 'posterCutout', 'startPaused', 'allowWeakRenderer', 'extraPoses', 'extraExpressions']) if (options[key] !== undefined) safeOptions[key] = options[key];
  safeOptions.reducedMotion = mqReduced.matches;
  const result = await initialized;
  if (result !== 'ready') {
    if (result === 'aborted' || result === 'declined' || options.signal?.aborted) return null;
    return mountMainThread(container, options);
  }
  const call = (method, args, acknowledge = false) => {
    if (destroyed) return acknowledge ? Promise.resolve(null) : undefined;
    const id = acknowledge ? ++serial : undefined;
    const response = acknowledge ? new Promise(resolve => replies.set(id, resolve)) : undefined;
    post({ type: 'call', method, args, id });
    return response;
  };
  const state = new Proxy(baseState, { set(target, key, value) { target[key] = value; if (key === 'emote' && value === null) post({ type: 'clear-emote' }); return true; } });
  return {
    canvas, state,
    setPose: (...args) => call('setPose', args),
    setExpression: (...args) => call('setExpression', args),
    glanceAt: (...args) => call('glanceAt', args),
    setPointerNormalized: (...args) => call('setPointerNormalized', args),
    setFlight: (...args) => call('setFlight', args),
    setPaused: value => { baseState.paused = !!value; call('setPaused', [value]); },
    triggerEmote: () => { if (!baseState.emote && !baseState.paused) { baseState.emote = { pending: true }; call('triggerEmote', []); } },
    renderOnce: (...args) => call('renderOnce', args, true),
    resize, destroy: cleanup,
  };
}
