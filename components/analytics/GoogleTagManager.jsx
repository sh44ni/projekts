'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { GTM_INITIALIZER, GTM_SCRIPT_URL, shouldLoadTagManager } from '../../lib/tag-manager';

export default function GoogleTagManager() {
  const pathname = usePathname() || '/', [enabled, setEnabled] = useState(false);
  useEffect(() => {
    setEnabled(shouldLoadTagManager(window.location.hostname, pathname, process.env.NODE_ENV === 'production'));
  }, [pathname]);
  if (!enabled || pathname === '/crm' || pathname.startsWith('/crm/')) return null;
  return <>
    <Script id="projekts-gtm-initializer" strategy="afterInteractive">{GTM_INITIALIZER}</Script>
    <Script id="projekts-gtm-container" src={GTM_SCRIPT_URL} strategy="afterInteractive" async />
  </>;
}
