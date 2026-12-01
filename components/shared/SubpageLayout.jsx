import Link from 'next/link';
import Container from './Container';
import SiteFooter from '../sections/SiteFooter';
import ScrollSpyAndMotion from './ScrollSpyAndMotion';
import SubpageHeader from './SubpageHeader';

export default function SubpageLayout({ children, breadcrumbs = [], evidenceCount }) {
  return (
    <>
      <SubpageHeader />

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
