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

const SOLUTION_AND_PRICING_LINKS = [
  { label: 'All services', href: '/services' },
  { label: 'Business solutions', href: '/solutions' },
  { label: 'Our work & case studies', href: '/case-studies' },
  { label: 'Packages & pricing', href: '/pricing' },
  { label: "Let's talk", href: '/contact' },
];

const RESOURCE_AND_COMPANY_LINKS = [
  { label: 'Guides & articles', href: '/blog' },
  { label: 'Tools & calculators', href: '/tools' },
  { label: 'P-Snap Chrome Extension', href: '/products/p-snap' },
  { label: 'Software ownership calculator', href: '/tools/custom-software-tco-calculator' },
  { label: 'Wallet loyalty cost calculator', href: '/tools/wallet-loyalty-cost-calculator' },
  { label: 'About Projekts Vision', href: '/about' },
];

export default function SiteFooter({ services = SERVICES }) {
  const base =
    Array.isArray(services) && services.length > 0 ? [...services] : [...SERVICES];
  const slugs = new Set(base.map((s) => s.slug));
  for (const extra of GROWTH_FALLBACK_SERVICES) {
    if (!slugs.has(extra.slug)) {
      base.push(extra);
    }
  }
  const resolvedServices = base;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pv-footer" role="contentinfo" data-nosnippet="">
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
              Custom business websites, local SEO, Google &amp; Meta Ads, and owned software
              systems built around the way your team works.
            </p>

            <div className="pv-footer-contact">
              <a
                href={`tel:${SITE.phoneE164}`}
                className="pv-footer-phone"
                data-placement="footer_phone"
              >
                {SITE.phone}
              </a>
              <span className="pv-footer-phone-note">US &amp; Canada toll-free</span>
              <a href={`mailto:${SITE.email}`} className="pv-footer-email">
                {SITE.email}
              </a>
            </div>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Services</p>
            <ul className="pv-footer-links">
              {resolvedServices.map((service) => (
                <li key={service.slug}>
                  <a href={`/services/${service.slug}`} className="pv-footer-link">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Solutions, Work &amp; Pricing</p>
            <ul className="pv-footer-links">
              {SOLUTION_AND_PRICING_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="pv-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pv-footer-col">
            <p className="pv-footer-heading">Resources &amp; Company</p>
            <ul className="pv-footer-links">
              {RESOURCE_AND_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="pv-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pv-footer-bottom">
          <p className="pv-footer-legal">
            &copy; {currentYear} {SITE.legalName || SITE.name}
          </p>

          <ul className="pv-footer-legal-links" aria-label="Legal">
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
