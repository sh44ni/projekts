'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const PRIMARY_LINKS = [
  ['Services', '/services'],
  ['Solutions', '/solutions'],
  ['Our Work', '/case-studies'],
  ['Pricing', '/pricing'],
  ['About', '/about'],
];

const RESOURCE_LINKS = [
  ['Guides', '/blog'],
  ['Tools & Calculators', '/tools'],
  ['P-Snap (Chrome Extension)', '/products/p-snap'],
];

const MOBILE_EXTRA_LINKS = [];

function isPathActive(pathname, href) {
  return pathname === href || Boolean(pathname?.startsWith(`${href}/`));
}

export default function PrimaryLinks({ mobile = false }) {
  const pathname = usePathname();
  const detailsRef = useRef(null);

  useEffect(() => {
    if (mobile) return undefined;
    const closeMenu = () => {
      if (detailsRef.current) detailsRef.current.open = false;
    };
    const onPointerDown = (event) => {
      if (detailsRef.current?.open && !detailsRef.current.contains(event.target)) {
        closeMenu();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && detailsRef.current?.open) {
        closeMenu();
        detailsRef.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobile]);

  useEffect(() => {
    if (!mobile && detailsRef.current?.open) {
      detailsRef.current.open = false;
    }
  }, [pathname, mobile]);

  if (mobile) {
    const mobileLinks = [...PRIMARY_LINKS, ...RESOURCE_LINKS, ...MOBILE_EXTRA_LINKS];
    return (
      <ul className="mobile-sheet-links">
        {mobileLinks.map(([name, href]) => {
          const active = isPathActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                prefetch={false}
                className={`mobile-sheet-link${active ? ' is-active' : ''}`}
                aria-current={pathname === href ? 'page' : undefined}
                data-sheet-link="true"
              >
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  const resourcesActive = RESOURCE_LINKS.some(([, href]) => isPathActive(pathname, href));

  return (
    <ul className="nav-links">
      {PRIMARY_LINKS.map(([name, href]) => {
        const active = isPathActive(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className={`nav-link${active ? ' is-active' : ''}`}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {name}
            </Link>
          </li>
        );
      })}
      <li>
        <details ref={detailsRef} className="pv-nav-resources">
          <summary
            className={`nav-link pv-nav-resources-summary${resourcesActive ? ' is-active' : ''}`}
          >
            <span>Resources</span>
            <svg
              className="pv-nav-chevron"
              viewBox="0 0 12 12"
              width="12"
              height="12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>
          <div className="pv-nav-resources-menu" role="group" aria-label="Resources">
            {RESOURCE_LINKS.map(([name, href]) => {
              const active = isPathActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  className={`pv-nav-resources-item${active ? ' is-active' : ''}`}
                  aria-current={pathname === href ? 'page' : undefined}
                  onClick={() => {
                    if (detailsRef.current) detailsRef.current.open = false;
                  }}
                >
                  {name}
                </Link>
              );
            })}
          </div>
        </details>
      </li>
    </ul>
  );
}
