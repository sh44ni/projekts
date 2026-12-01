import assert from 'node:assert/strict';
import { mountProbo } from '../lib/probo.js';
import { isLowEndRenderer } from '../lib/device-tier.js';

const requested = [];
let lost = 0, cancelled = 0, removedListener = 0;
const media = { matches: false, addEventListener() {}, removeEventListener() { removedListener++; } };
globalThis.window = { innerWidth: 390, matchMedia: () => media };
globalThis.innerWidth = 390;
globalThis.matchMedia = () => media;
const software = { getExtension: () => ({ UNMASKED_RENDERER_WEBGL: 1 }), getParameter: () => 'Google SwiftShader' };
const hardware = { ...software, getParameter: () => 'ANGLE (NVIDIA GeForce)' };
assert.equal(isLowEndRenderer(software), true);
assert.equal(isLowEndRenderer(hardware), false);
window.innerWidth = 1280;
assert.equal(isLowEndRenderer(software), false, 'Preserve the existing mobile-only device rule');
window.innerWidth = 390;
try {
  const gl = { getExtension(name) { requested.push(name); assert.equal(name, 'WEBGL_lose_context', 'A declined context must not initialize material extensions'); return { loseContext() { lost++; } }; } };
  const result = await mountProbo(null, {
    canvas: { getContext: () => gl },
    acceptContext: () => false,
    workerTask: { promise: Promise.resolve(null), cancel() { cancelled++; } },
  });
  assert.equal(result, null);
  assert.equal(cancelled, 1);
  assert.equal(lost, 1);
  assert.equal(removedListener, 1);
  assert.deepEqual(requested, ['WEBGL_lose_context']);
  console.log('Weak mobile renderer exits before material initialization and releases its context/task.');
} finally {
  delete globalThis.window;
  delete globalThis.innerWidth;
  delete globalThis.matchMedia;
}
