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
            <a
              className="brand-logo pv-footer-brand-logo"
              href="/"
              aria-label="Projekts Vision home"
            >
              <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
                <use href="#pv-brand-mark" />
              </svg>
              <span>projekts</span>
            </a>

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
                  <a href={`/services/${service.slug}`} className="pv-footer-link">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Explore</p>
            <ul className="pv-footer-links">
              {SECTION_LINKS.map(item => (
                <li key={item.href}>
                  <a href={item.href} className="pv-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Company</p>
            <ul className="pv-footer-links">
              <li>
                <a href="/about" className="pv-footer-link">
                  About
                </a>
              </li>
              <li>
                <a href="/case-studies" className="pv-footer-link">
                  Case studies
                </a>
              </li>
              <li>
                <a href="/blog" className="pv-footer-link">
                  Insights &amp; guides
                </a>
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
              <a href="/privacy" className="pv-footer-link">
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className="pv-footer-link">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
