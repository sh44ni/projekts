'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { skipBrowserAnalytics } from '../../lib/analytics.js';
import { GTM_INITIALIZER, GTM_SCRIPT_URL, shouldLoadTagManager } from '../../lib/tag-manager';

const INTERACTION_EVENTS = ['scroll', 'pointerdown', 'touchstart', 'keydown'];

export default function GoogleTagManager() {
  const pathname = usePathname() || '/', [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!shouldLoadTagManager(window.location.hostname, pathname, process.env.NODE_ENV === 'production') || skipBrowserAnalytics()) {
      setEnabled(false);
      return;
    }
    let cancelled = false, activated = false, idleId = null, timerId = null;
    const cleanup = () => {
      for (const ev of INTERACTION_EVENTS) window.removeEventListener(ev, activate);
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
        idleId = null;
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };
    function activate() {
      if (activated || cancelled) return;
      activated = true;
      cleanup();
      setEnabled(true);
    }
    for (const ev of INTERACTION_EVENTS) {
      window.addEventListener(ev, activate, { passive: true, once: true });
    }
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(activate, { timeout: 3500 });
    }
    timerId = window.setTimeout(activate, 3500);
    return () => { cancelled = true; cleanup(); };
  }, [pathname]);
  if (!enabled || pathname === '/crm' || pathname.startsWith('/crm/')) return null;
  return <>
    <Script id="projekts-gtm-initializer" strategy="afterInteractive">{GTM_INITIALIZER}</Script>
    <Script id="projekts-gtm-container" src={GTM_SCRIPT_URL} strategy="afterInteractive" async />
  </>;
}
