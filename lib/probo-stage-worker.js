import { PROBO_STAGE_WORKER_VERSION } from './probo-worker-version.js';
import { normalizeVariant, normalizeSceneKey, VARIANT_DIMENSIONS } from './probo-cameo-meta.js';

export function createWorkerStage(onFailure) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(`/probo/stage-worker.${PROBO_STAGE_WORKER_VERSION}.js`, { name: 'probo-stage' });
    const canvas = document.createElement('canvas');
    canvas.dataset.proboThread = 'worker';
    Object.assign(canvas.style, { width: '100%', height: '100%', display: 'block' });
    const owners = new Set(), records = new Map();
    let active = null, serial = 0, currentToken = 0, ready = false, failed = false, animating = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = () => matchMedia('(pointer: coarse)').matches || innerWidth <= 768;
    const pixelRatio = () => Math.min(devicePixelRatio || 1, mobile() ? 1.25 : 2);
    const post = (message, transfer = []) => { if (!failed) worker.postMessage(message, transfer); };
    const sync = () => post({ type: 'visibility', hidden: document.hidden, reduced: reduced.matches });
    const resize = () => {
      if (!active) return;
      const rect = active.hostEl.getBoundingClientRect();
      post({ type: 'resize', width: rect.width || active.width, height: rect.height || active.height, pixelRatio: pixelRatio(), mobile: mobile() });
    };
    const observer = new ResizeObserver(resize);
    function fail(error) {
      if (failed) return;
      failed = true; clearTimeout(timer); worker.terminate(); canvas.remove();
      document.removeEventListener('visibilitychange', sync); reduced.removeEventListener('change', sync);
      window.removeEventListener('resize', resize); observer.disconnect();
      active?.onLiveChange?.(false);
      if (ready) onFailure?.(active, [...owners]); else reject(error);
    }
    const timer = setTimeout(() => fail(Error('Stage worker startup timed out')), 12000);
    function snapshot(owner = active) { if (owner && owner === active && currentToken) post({ type: 'snapshot', token: currentToken }); }
    function scene(owner, options = {}, attach = true) {
      if (!owner?.hostEl) return;
      if (attach) {
        if (active && active !== owner) { snapshot(active); active.onLiveChange?.(false); observer.unobserve(active.hostEl); }
        active = owner; owner.enteredOnce = true;
        owner.hostEl.appendChild(canvas); owner.onLiveChange?.(true);
        observer.observe(owner.hostEl);
      }
      const variant = normalizeVariant(owner.variant), sceneKey = normalizeSceneKey(variant, owner.sceneKey);
      currentToken = ++serial;
      animating = !!options.playTransition && !reduced.matches;
      records.set(currentToken, { owner, sceneId: owner.sceneId });
      if (records.size > 32) records.delete(records.keys().next().value);
      const rect = owner.hostEl.getBoundingClientRect(), dims = VARIANT_DIMENSIONS[variant];
      post({ type: 'scene', token: currentToken, variant, sceneKey, checklistProgress: owner.checklistProgress ?? 0, focusedField: owner.focusedField,
        playTransition: !!options.playTransition, width: rect.width || owner.width || dims.width, height: rect.height || owner.height || dims.height,
        pixelRatio: pixelRatio(), mobile: mobile() });
    }
    const api = {
      registerOwner(owner) { if (owner) owners.add(owner); },
      unregisterOwner(owner) { owners.delete(owner); },
      getActiveOwner() { return active; },
      claimStage: scene,
      updateOwnerScene(owner, options) { scene(owner, options); },
      handoffIfSuperseded(owner) {
        if (active !== owner) return;
        for (const next of owners) if (next !== owner && next.inView && !next.staticMode && next.hostEl && next.intersectionRatio >= .4) { scene(next, { playTransition: true }); break; }
      },
      releaseStage(owner) {
        if (active !== owner) return;
        snapshot(owner); post({ type: 'pause' }); owner.onLiveChange?.(false); observer.unobserve(owner.hostEl); canvas.remove(); active = null;
        for (const next of owners) if (next !== owner && next.inView && !next.staticMode && next.hostEl) { scene(next, { playTransition: !next.enteredOnce || next.intersectionRatio >= .4 }); break; }
      },
      notifyPointer(owner, nx, ny) { if (active === owner) post({ type: 'pointer', nx, ny }); },
      setContactState(owner, progress, field) { if (active === owner) post({ type: 'contact', progress, field }); },
      replayAction(owner) { scene(owner, { playTransition: true }); post({ type: 'blink' }); },
      bakeStandbySnapshot(owner) {
        if (!owner?.snapshotCanvas || animating) return false;
        if (active === owner) { snapshot(owner); return true; }
        if (active) {
          snapshot(active); active.onLiveChange?.(false); observer.unobserve(active.hostEl);
          active = null; canvas.remove();
        }
        // Render the standby frame without claiming or revealing a live stage.
        scene(owner, { playTransition: false }, false);
        return true;
      },
    };
    worker.onerror = fail; worker.onmessageerror = fail;
    worker.onmessage = ({ data }) => {
      if (failed) { data.bitmap?.close(); return; }
      if (data.type === 'booted') {
        try {
          const offscreen = canvas.transferControlToOffscreen();
          post({ type: 'init', canvas: offscreen, lod: mobile() ? 'mobile' : 'high', mobile: mobile(), pixelRatio: pixelRatio(), reduced: reduced.matches }, [offscreen]);
        } catch (error) { fail(error); }
      } else if (data.type === 'ready') {
        ready = true; clearTimeout(timer); canvas.dataset.proboReady = 'true'; performance.mark('probo:stage:worker:ready'); sync(); resolve(api);
      } else if (data.type === 'painted') {
        const record = records.get(data.token);
        requestAnimationFrame(() => { if (record && active === record.owner && record.owner.sceneId === record.sceneId) record.owner.onPainted?.(record.sceneId); });
      } else if (data.type === 'snapshot') {
        if (data.token === currentToken) animating = false;
        const record = records.get(data.token), target = record?.owner.snapshotCanvas;
        try {
          if (record && record.owner.sceneId === record.sceneId && target) {
            target.width = data.bitmap.width; target.height = data.bitmap.height;
            target.getContext('2d')?.drawImage(data.bitmap, 0, 0);
            record.owner.onSnapshot?.(true);
          }
        } finally { data.bitmap.close(); }
      } else if (data.type === 'error') fail(Error(data.message));
    };
    document.addEventListener('visibilitychange', sync); reduced.addEventListener('change', sync);
    window.addEventListener('resize', resize, { passive: true });
  });
}
