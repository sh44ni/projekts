import assert from 'node:assert/strict';
import { mountProbo, canRenderInWorker } from '../lib/probo-hero.js';

const workers = [], canvases = [];
let transfers = 0, losses = 0;
class FakeWorker {
  constructor() { workers.push(this); this.messages = []; }
  postMessage(message, transfer) { this.messages.push({ message, transfer }); }
  emit(data) { this.onmessage({ data }); }
  terminate() { this.terminated = true; }
}
class FakeCanvas {
  constructor() { this.dataset = {}; canvases.push(this); }
  transferControlToOffscreen() { transfers++; return { fakeOffscreen: true }; }
  remove() { this.removed = true; }
}
class Observer { observe() {} disconnect() { this.disconnected = true; } }
const media = { matches: false, addEventListener() {}, removeEventListener() {} };
Object.assign(globalThis, {
  Worker: FakeWorker, HTMLCanvasElement: FakeCanvas, OffscreenCanvas: class {},
  ResizeObserver: Observer, IntersectionObserver: Observer, matchMedia: () => media,
  innerWidth: 390, devicePixelRatio: 2,
  window: { addEventListener() {}, removeEventListener() {} },
  document: { createElement: () => new FakeCanvas(), hidden: false, addEventListener() {}, removeEventListener() {} },
});
const host = { dataset: {}, appendChild() {}, closest() { return this; }, getBoundingClientRect: () => ({ width: 320, height: 300 }) };
try {
  assert.equal(canRenderInWorker(), true);
  const aborted = new AbortController(); aborted.abort();
  assert.equal(await mountProbo(host, { signal: aborted.signal }), null);
  assert.equal(workers.length, 0);
  const controller = new AbortController();
  const pending = mountProbo(host, { signal: controller.signal, startPaused: true, lod: 'mobile', acceptContext() {}, onContextLost() { losses++; } });
  const worker = workers[0];
  assert.equal(transfers, 0, 'The canvas must stay untransferred before the bootstrap handshake');
  worker.emit({ type: 'booted' });
  const init = worker.messages.find(m => m.message.type === 'init');
  assert.equal(transfers, 1); assert.equal(init.transfer.length, 1);
  assert.equal(init.message.view.pixelRatio, 1.25, 'Preserve the mobile DPR cap');
  assert.doesNotThrow(() => structuredClone(init.message.options), 'Callbacks cannot cross the worker boundary');
  worker.emit({ type: 'ready' });
  const api = await pending;
  api.setFlight({ yaw: 5 });
  assert.deepEqual(worker.messages.at(-1).message.args, [{ yaw: 5 }]);
  const rendered = api.renderOnce(0, 4);
  const request = worker.messages.at(-1).message;
  worker.emit({ type: 'reply', id: request.id, value: 'painted' });
  assert.equal(await rendered, 'painted', 'First-frame reveal must be able to await completed rendering');
  const interruptedRender = api.renderOnce(0);
  worker.emit({ type: 'error', message: 'simulated context failure' });
  assert.equal(await interruptedRender, null);
  assert.equal(losses, 1); assert.equal(canvases[0].removed, true);
  await new Promise(resolve => setTimeout(resolve, 2));
  assert.equal(worker.terminated, true);
  const cancelController = new AbortController();
  const cancelled = mountProbo(host, { signal: cancelController.signal });
  cancelController.abort();
  assert.equal(await cancelled, null, 'Navigation cancellation must not start a main-thread fallback');
  console.log('Worker checks passed handshake, transfer, DPR, serializable options, frame acknowledgement, failure recovery and cancellation.');
} finally {
  for (const key of ['Worker','HTMLCanvasElement','OffscreenCanvas','ResizeObserver','IntersectionObserver','matchMedia','innerWidth','devicePixelRatio','window','document']) delete globalThis[key];
}
