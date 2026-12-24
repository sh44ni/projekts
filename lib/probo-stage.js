import { canRenderInWorker } from './probo-hero.js';
import { createWorkerStage } from './probo-stage-worker.js';
let pending, failed = false;
async function heroGate() {
  if (!document.querySelector('[data-hero]')) return;
  await new Promise(resolve => {
    let observer;
    const finish = () => { observer?.disconnect(); clearTimeout(timer); window.removeEventListener('scroll', check); resolve(); };
    const check = () => { if (scrollY > 40 || (!document.documentElement.classList.contains('js-intro-pending') && !document.documentElement.classList.contains('is-intro-active'))) finish(); };
    const timer = setTimeout(finish, 8500);
    observer = new MutationObserver(check); observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('scroll', check, { passive: true }); setTimeout(check, 120);
  });
}
function stageIdleGate() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return Promise.resolve();
  if (window.scrollY > 40) return Promise.resolve();
  return new Promise(resolve => {
    let idleId = null, timer = null, done = false;
    const events = ['scroll', 'pointerdown', 'touchstart', 'keydown'];
    const finish = () => {
      if (done) return;
      done = true;
      events.forEach(ev => window.removeEventListener(ev, finish));
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      if (timer !== null) clearTimeout(timer);
      resolve();
    };
    events.forEach(ev => window.addEventListener(ev, finish, { passive: true, once: true }));
    if (typeof window.requestIdleCallback === 'function') idleId = window.requestIdleCallback(finish, { timeout: 3500 });
    timer = setTimeout(finish, 3500);
  });
}
async function mainStage() { return (await import('./probo-scenes.js')).getSingletonStageEngine(); }
export function getSingletonStageEngine() {
  if (!pending) pending = (async () => {
    await heroGate();
    await stageIdleGate();
    if (failed || !canRenderInWorker() || new URLSearchParams(location.search).get('render') === 'main') return mainStage();
    try {
      return await createWorkerStage((active, owners) => {
        failed = true; pending = null;
        getSingletonStageEngine().then(stage => { owners.forEach(owner => stage.registerOwner(owner)); if (active?.inView) stage.claimStage(active, { playTransition: false }); }).catch(() => {});
      });
    } catch { failed = true; return mainStage(); }
  })();
  return pending;
}
export async function installProboBakeApi() { return (await import('./probo-scenes.js')).installProboBakeApi(); }
