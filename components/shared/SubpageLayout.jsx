import PrimaryLinks from './PrimaryLinks';

import Link from 'next/link';
import Container from './Container';
import SiteFooter from '../sections/SiteFooter';
import ScrollSpyAndMotion from './ScrollSpyAndMotion';

export default function SubpageLayout({ children, breadcrumbs = [], evidenceCount }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header
        className="site-header"
        data-header
        data-vt-header
        style={{ viewTransitionName: 'site-header' }}
      >
        <nav className="nav-inner" aria-label="Primary">
          <Link className="brand-logo" href="/" aria-label="Projekts Vision home">
            <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
              <polygon points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5" fill="#F4F4F8" />
              <polygon points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5" fill="#A9A9BC" />
            </svg>
            <span>projekts</span>
          </Link>

          <PrimaryLinks />

          <div className="nav-actions">
            <Link className="btn-nav" href="/contact">
              Get started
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
          Get started
        </Link>
      </div>

      <main
        id="main"
        className="pv-subpage-main"
        {...(typeof evidenceCount === 'number' ? { 'data-evidence-count': evidenceCount } : {})}
      >
        {breadcrumbs.length > 0 ? (
          <Container>
            <nav aria-label="Breadcrumb" className="pv-breadcrumbs">
              <ol className="pv-breadcrumb-list">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  const isSpaRoute =
                    Boolean(crumb.href) &&
                    crumb.href.startsWith('/') &&
                    !crumb.href.startsWith('/#');
                  return (
                    <li key={crumb.href || crumb.label} className="pv-breadcrumb-item">
                      {!isLast && crumb.href ? (
                        isSpaRoute ? (
                          <Link href={crumb.href} className="pv-breadcrumb-link">
                            {crumb.label}
                          </Link>
                        ) : (
                          <a href={crumb.href} className="pv-breadcrumb-link">
                            {crumb.label}
                          </a>
                        )
                      ) : (
                        <span aria-current={isLast ? 'page' : undefined} className="pv-breadcrumb-current">
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </Container>
        ) : null}
        {children}
      </main>

      <SiteFooter />
      <ScrollSpyAndMotion />
    </>
  );
}
