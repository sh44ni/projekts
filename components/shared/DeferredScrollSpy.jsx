'use client';

import { useEffect } from 'react';

export default function DeferredScrollSpy() {
  useEffect(() => {
    let cancelled = false;
    let cleanup = null;
    let booted = false;
    let mounted = false;
    let pendingAnchor = null;

    const boot = () => {
      if (booted || cancelled) return;
      booted = true;
      window.removeEventListener('scroll', boot);
      window.removeEventListener('pointermove', boot);
      window.removeEventListener('pointerdown', boot);
      window.removeEventListener('touchstart', boot);
      window.removeEventListener('keydown', boot);
      import('./ScrollSpyAndMotion')
        .then(mod => {
          if (!cancelled) {
            mounted = true;
            document.removeEventListener('click', onEarlyClick);
            cleanup = mod.mountScrollSpyAndMotion();
            // Let the installed handler measure the real section layout instead
            // of racing the browser's native jump while this module downloads.
            const anchor = pendingAnchor;
            pendingAnchor = null;
            if (anchor?.isConnected) anchor.click();
          }
        })
        .catch(() => {
          if (!cancelled && pendingAnchor?.isConnected) {
            window.location.hash = pendingAnchor.getAttribute('href').replace(/^\//, '');
          }
          pendingAnchor = null;
        });
    };

    const onEarlyClick = e => {
      if (mounted || cancelled || e.button !== 0 || e.defaultPrevented) return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      const anchor = target.closest('a[href]');
      const href = anchor?.getAttribute('href') || '';
      const localHash = href.startsWith('#') || (href.startsWith('/#') && window.location.pathname === '/');
      const cleanId = href.replace(/^\//, '').slice(1).split('?')[0];
      if (localHash && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && document.getElementById(cleanId)) {
        e.preventDefault();
        pendingAnchor = anchor;
      }
      if (target.closest('a[href*="#"], [data-menu-toggle], [data-sheet-link]')) {
        boot();
      }
    };

    document.addEventListener('click', onEarlyClick);

    if (window.scrollY > 4 || window.location.hash.length > 1) {
      boot();
    } else {
      window.addEventListener('scroll', boot, { passive: true, once: true });
      window.addEventListener('pointermove', boot, { passive: true, once: true });
      window.addEventListener('pointerdown', boot, { passive: true, once: true });
      window.addEventListener('touchstart', boot, { passive: true, once: true });
      window.addEventListener('keydown', boot, { passive: true, once: true });
    }

    return () => {
      cancelled = true;
      document.removeEventListener('click', onEarlyClick);
      window.removeEventListener('scroll', boot);
      window.removeEventListener('pointermove', boot);
      window.removeEventListener('pointerdown', boot);
      window.removeEventListener('touchstart', boot);
      window.removeEventListener('keydown', boot);
      cleanup?.();
    };
  }, []);

  return null;
}
