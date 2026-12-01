import Link from 'next/link';
import Container from '../shared/Container';
import { SERVICES_SUMMARY as SERVICES } from '../../content/services-summary';
import { SITE } from '../../content/site';

const GROWTH_FALLBACK_SERVICES = [
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
  },
  {
    slug: 'paid-advertising',
    title: 'Google Ads & Meta Ads',
  },
];

const SECTION_LINKS = [
  { label: 'All services', href: '/services' },
  { label: 'Business solutions', href: '/solutions' },
  { label: 'Planning tools', href: '/tools' },
  { label: 'Pricing policy', href: '/pricing' },
  { label: 'Start a project', href: '/contact' },
];

export default function SiteFooter({
  services = SERVICES,
}) {
  const base =
    Array.isArray(services) && services.length > 0 ? [...services] : [...SERVICES];
  const slugs = new Set(base.map(s => s.slug));
  for (const extra of GROWTH_FALLBACK_SERVICES) {
    if (!slugs.has(extra.slug)) {
      base.push(extra);
    }
  }
  const resolvedServices = base;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pv-footer" role="contentinfo">

      <Container>
        <div className="pv-footer-grid">
          <div className="pv-footer-brand">
            <Link
              className="brand-logo pv-footer-brand-logo"
              href="/"
              prefetch={false}
              aria-label="Projekts Vision home"
            >
              <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
                <polygon
                  points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
                  fill="#F4F4F8"
                />
                <polygon
                  points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5"
                  fill="#A9A9BC"
                />
              </svg>
              <span>projekts</span>
            </Link>

            <p className="pv-footer-tagline">
              Custom software development, web &amp; mobile products, AI workflow automation,
              technical SEO, and Google &amp; Meta Ads.
            </p>

            <a href={`mailto:${SITE.email}`} className="pv-footer-email">
              {SITE.email}
            </a>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Services</p>
            <ul className="pv-footer-links">
              {resolvedServices.map(service => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    prefetch={false}
                    className="pv-footer-link"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Explore</p>
            <ul className="pv-footer-links">
              {SECTION_LINKS.map(item => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="pv-footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Company</p>
            <ul className="pv-footer-links">
              <li>
                <Link href="/about" prefetch={false} className="pv-footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link href="/case-studies" prefetch={false} className="pv-footer-link">
                  Case studies
                </Link>
              </li>
              <li>
                <Link href="/blog" prefetch={false} className="pv-footer-link">
                  Insights &amp; guides
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pv-footer-bottom">
          <p className="pv-footer-legal">
            &copy; {currentYear} {SITE.legalName || SITE.name}
          </p>

          <ul className="pv-footer-legal-links">
            <li>
              <Link href="/privacy" prefetch={false} className="pv-footer-link">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" prefetch={false} className="pv-footer-link">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
