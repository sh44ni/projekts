import { mountProbo, PROBO_CONFIG } from './probo.js';
import { proboWorkerFactory } from './probo-worker.js';
import { CAMERA_PRESETS, ALL_SCENE_POSES, SCENE_EXPRESSIONS, SCENE_DIRECTIVES, buildSceneProps, resolveFieldGlance } from './probo-scenes.js';

let instance, props, canvas, raf = 0, last = 0, playing = false, hidden = false, reduced = false;
let variant = 'process', sceneKey = 'discover', checklistProgress = 0, start = 0, duration = .9, settleWindow = 1.85, pointerUntil = 0, token = 0;
let directive = SCENE_DIRECTIVES['process:discover'], midFired = false, settledFired = false, nodFired = false;
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
async function snapshot(id = token) {
  if (!instance || !id) return;
  const bitmap = await createImageBitmap(canvas);
  self.postMessage({ type: 'snapshot', token: id, bitmap }, [bitmap]);
}
function tick(now) {
  raf = 0;
  if (hidden) return;
  const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)); last = now;
  const nowSec = now / 1000, elapsed = nowSec - start;
  if (playing) {
    const progress = clamp(elapsed / duration, 0, 1);
    if (!midFired && directive.midPose && progress >= directive.midPose.at) { midFired = true; instance.setPose(directive.midPose.pose, directive.midPose.dur || .34); }
    if (!settledFired && progress >= (directive.settledAt ?? .38)) { settledFired = true; instance.setPose(directive.settledPose, .44); if (directive.expression) instance.setExpression(directive.expression); }
    if (!nodFired && directive.nodAt && progress >= directive.nodAt) { nodFired = true; instance.glanceAt(null, null, true); }
  }
  instance.renderOnce(dt, 1);
  if ((playing && elapsed < settleWindow) || nowSec < pointerUntil) raf = requestAnimationFrame(tick);
  else { playing = false; snapshot().catch(fail); }
}
function wake() { if (!hidden && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function fail(error) { self.postMessage({ type: 'error', message: String(error?.message || error) }); }
function applyScene(message) {
  stop();
  ({ variant, sceneKey, checklistProgress, token } = message);
  directive = SCENE_DIRECTIVES[`${variant}:${sceneKey}`] || SCENE_DIRECTIVES['process:discover'];
  instance.resizeView(message.width, message.height, message.pixelRatio, message.mobile);
  instance.setCamera(CAMERA_PRESETS[variant], 0);
  instance.setFlight(directive.flight || { yaw: 0, pitch: 0, airRatio: 0 });
  if (message.playTransition && !reduced) {
    playing = true; start = performance.now() / 1000; duration = directive.duration || .9; settleWindow = duration + .85;
    midFired = false; settledFired = directive.startPose === directive.settledPose && !directive.midPose; nodFired = false;
    props.ensureSceneGroup(`${variant}:${sceneKey}`);
    instance.setPose(directive.startPose, .24);
    if (directive.startPose === directive.settledPose && directive.expression) instance.setExpression(directive.expression);
    instance.renderOnce(.016, 1); wake();
  } else {
    playing = false;
    instance.resetPoseImmediate(directive.settledPose, directive.expression);
    props.setActiveScene(variant, sceneKey, 1, 1.2, { checklistProgress });
    instance.renderOnce(.016, 4);
    snapshot().catch(fail);
  }
  const glance = variant === 'contact' ? resolveFieldGlance(message.focusedField) : null;
  instance.glanceAt(glance?.[0] ?? null, glance?.[1] ?? null, glance?.[2] || false);
  self.postMessage({ type: 'painted', token });
}
async function handle(message) {
  if (message.type === 'init') {
    if (typeof self.requestAnimationFrame !== 'function' || typeof createImageBitmap !== 'function') throw Error('Worker rendering unavailable');
    canvas = message.canvas; reduced = message.reduced;
    const data = proboWorkerFactory().buildProboData({ smudge: PROBO_CONFIG.surface.smudge, lod: message.lod }).payload;
    instance = await mountProbo(null, {
      canvas, width: 500, height: 400, fixedSize: true, pixelRatio: message.pixelRatio, mobile: message.mobile, lod: message.lod,
      overscan: 0, posterCutout: false, mirror: false, trueAspect: true, preserveDrawingBuffer: true, manualLoop: true,
      camera: CAMERA_PRESETS.process, extraPoses: ALL_SCENE_POSES, extraExpressions: SCENE_EXPRESSIONS,
      workerTask: { promise: Promise.resolve(data), cancel() {} },
      onContextLost: () => fail('Graphics context lost'),
      onBeforeRenderStep(clock) {
        if (props) props.setActiveScene(variant, sceneKey, playing ? clamp((performance.now() / 1000 - start) / duration, 0, 1) : 1, clock, { checklistProgress });
      },
    });
    if (!instance) throw Error('Worker WebGL unavailable');
    props = buildSceneProps(instance);
    self.postMessage({ type: 'ready' });
  } else if (message.type === 'scene' && instance) applyScene(message);
  else if (message.type === 'resize' && instance) { instance.resizeView(message.width, message.height, message.pixelRatio, message.mobile); instance.renderOnce(0); }
  else if (message.type === 'snapshot') await snapshot(message.token);
  else if (message.type === 'pause') { stop(); playing = false; }
  else if (message.type === 'visibility') { hidden = message.hidden; reduced = message.reduced; if (hidden) stop(); else if (playing || performance.now() / 1000 < pointerUntil) wake(); }
  else if (message.type === 'pointer' && !reduced && instance) { instance.setPointerNormalized(message.nx, message.ny); pointerUntil = performance.now() / 1000 + .75; wake(); }
  else if (message.type === 'contact' && instance) {
    checklistProgress = message.progress;
    props.updateChecklist(checklistProgress, sceneKey === 'celebrate');
    const glance = resolveFieldGlance(message.field);
    instance.glanceAt(glance?.[0] ?? null, glance?.[1] ?? null, glance?.[2] || false);
    pointerUntil = performance.now() / 1000 + .65; wake();
  } else if (message.type === 'blink') instance?.triggerBlink();
  else if (message.type === 'destroy') { stop(); instance?.destroy(); self.close(); }
}
let queue = Promise.resolve();
self.onmessage = ({ data }) => { queue = queue.then(() => handle(data)).catch(fail); };
self.postMessage({ type: 'booted' });
