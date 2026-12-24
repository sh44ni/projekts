'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const INTERACTION_EVENTS = ['scroll', 'touchstart', 'pointerdown', 'keydown'];

export default function ProboChatLoader() {
  const pathname = usePathname() || '/';
  const privateRoute = pathname.startsWith('/crm');
  const [Widget, setWidget] = useState(null);
  const [initialOpenPayload, setInitialOpenPayload] = useState(null);

  useEffect(() => {
    if (privateRoute) return;
    let cancelled = false;
    let loading = false;
    let idleId = null;
    let timerId = null;
    let listenersAttached = false;

    const cleanupTriggers = () => {
      if (listenersAttached) {
        listenersAttached = false;
        for (const ev of INTERACTION_EVENTS) {
          window.removeEventListener(ev, onFirstInteraction);
        }
      }
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
        idleId = null;
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const loadWidget = openDetail => {
      if (openDetail && !cancelled) {
        setInitialOpenPayload(openDetail);
      }
      if (loading || cancelled) return;
      loading = true;
      cleanupTriggers();
      import('./ProboChatWidget')
        .then(mod => {
          if (!cancelled && mod?.default) {
            setWidget(() => mod.default);
          }
        })
        .catch(() => {
          loading = false;
        });
    };

    function onFirstInteraction() {
      loadWidget(null);
    }

    const onOpenChat = e => {
      loadWidget(e?.detail || {});
    };

    window.addEventListener('projekts:open-chat', onOpenChat);
    window.addEventListener('pv:open-probo', onOpenChat);

    if (window.innerWidth <= 768) {
      listenersAttached = true;
      for (const ev of INTERACTION_EVENTS) {
        window.addEventListener(ev, onFirstInteraction, { passive: true, once: true });
      }
      timerId = window.setTimeout(() => loadWidget(null), 6000);
    } else if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => loadWidget(null), { timeout: 1800 });
    } else {
      timerId = window.setTimeout(() => loadWidget(null), 1400);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('projekts:open-chat', onOpenChat);
      window.removeEventListener('pv:open-probo', onOpenChat);
      cleanupTriggers();
    };
  }, [privateRoute]);

  if (privateRoute || !Widget) return null;
  return (
    <div data-nosnippet="">
      <Widget initialOpenPayload={initialOpenPayload} />
    </div>
  );
}
