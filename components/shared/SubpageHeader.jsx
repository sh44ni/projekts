'use client';

import Link from 'next/link';
import PrimaryLinks from './PrimaryLinks';
import { SITE } from '../../content/site';

export default function SubpageHeader() {
  return (
    <>
      <svg className="pv-svg-sprite" aria-hidden="true">
        <defs>
          <symbol id="pv-arrow-right" viewBox="0 0 16 16">
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="pv-brand-mark" viewBox="0 0 100 120">
            <polygon points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5" fill="#F4F4F8" />
            <polygon points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5" fill="#A9A9BC" />
          </symbol>
        </defs>
      </svg>

      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header" data-header data-vt-header>
        <nav className="nav-inner" aria-label="Primary">
          <Link className="brand-logo" href="/" aria-label="Projekts Vision home">
            <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
              <use href="#pv-brand-mark" />
            </svg>
            <span>projekts</span>
          </Link>

          <PrimaryLinks />

          <div className="nav-actions">
            <a className="nav-phone" href={`tel:${SITE.phoneE164}`} data-placement="header_phone">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.19a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.61.62A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span>{SITE.phone}</span>
            </a>
            <Link className="btn-nav" href="/contact">
              Let&apos;s talk
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-nav-sheet"
            data-menu-toggle
          >
            <span className="menu-bars" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>
        </nav>
      </header>

      <div
        className="mobile-sheet"
        id="mobile-nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        data-mobile-sheet
      >
        <PrimaryLinks mobile />
        <Link className="mobile-sheet-cta" href="/contact" data-sheet-link>
          Let&apos;s talk
        </Link>
        <a
          className="mobile-sheet-phone"
          href={`tel:${SITE.phoneE164}`}
          data-placement="mobile_nav_phone"
          data-sheet-link="true"
        >
          Call {SITE.phone}
        </a>
      </div>
    </>
  );
}
