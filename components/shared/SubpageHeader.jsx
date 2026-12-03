'use client';

import Link from 'next/link';
import PrimaryLinks from './PrimaryLinks';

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
      </div>
    </>
  );
}
