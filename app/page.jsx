import './home.css';
import GrowthDiscovery from '../components/sections/GrowthDiscovery';
import PrimaryLinks from '../components/shared/PrimaryLinks';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import ClientsStrip from '../components/sections/ClientsStrip';
import ServicesSection from '../components/sections/ServicesSection';
import ProcessSection from '../components/sections/ProcessSection';
import WorkSection from '../components/sections/WorkSection';
import AudiencesSection from '../components/sections/AudiencesSection';
import InsightsSection from '../components/sections/InsightsSection';
import PricingBand from '../components/sections/PricingBand';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';
import SiteFooter from '../components/sections/SiteFooter';
import Container from '../components/shared/Container';
import DeferredScrollSpy from '../components/shared/DeferredScrollSpy';
import { getClients } from '../content/clients';
import { getPublishedPosts } from '../content/posts';
import { FOUNDED_YEAR } from '../content/portfolio';
import { getPageMeta } from '../content/page-meta';
import { SITE } from '../content/site';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
  title: `Custom Software & AI Automation Company | ${SITE.name}`,
  description:
    'Custom software, web and mobile apps, startup MVPs, AI automation, technical SEO, and Google & Meta Ads built since 2021 with full code ownership.',
  path: '/',
});

const PROOF_STATS = [
  { label: 'Est.', value: String(FOUNDED_YEAR) },
  { label: 'Production systems', value: '7 live client builds' },
  { label: 'Operating regions', value: 'Americas · Oman · Pakistan' },
  { label: 'Capabilities', value: '10 service offerings' },
];

const HOME_INDUSTRIES = [
  {
    sector: 'Beauty & Salon Studios',
    scope: 'Next.js booking engine, Apple & Google Wallet loyalty stamps, EN/ES contracts & AI concierge',
    serviceHref: '/case-studies/glitz-and-glamour-studio',
    cta: 'View Glitz case study',
  },
  {
    sector: 'Construction & Roofing',
    scope: 'Inspection-to-estimate construction CRMs paired with regional commercial search visibility',
    serviceHref: '/services/custom-software-development',
    cta: 'Custom CRM systems',
  },
  {
    sector: 'Property Management ERPs',
    scope: 'Multi-unit tenant ledgers, automated rent billing schedules & maintenance coordination portals',
    serviceHref: '/services/custom-software-development',
    cta: 'Explore property ERP builds',
  },
  {
    sector: 'Recruitment & Staffing',
    scope: 'Candidate placement CRMs, document review workflows & bilingual organic search discovery',
    serviceHref: '/services/web-application-development',
    cta: 'Web portal development',
  },
  {
    sector: 'Enterprise Security Services',
    scope: 'Guard deployment inquiry tracking and multi-city search architecture for corporate accounts',
    serviceHref: '/services/search-engine-optimization',
    cta: 'Technical SEO architecture',
  },
  {
    sector: 'Travel, Visa & E-Commerce',
    scope: 'Multi-entry visa assistance pipelines, fast storefronts & order-fulfillment CRM workspaces',
    serviceHref: '/services/web-application-development',
    cta: 'Explore web platforms',
  },
];

const HOME_TECH_STACK = [
  'Next.js & React',
  'TypeScript',
  'Python & Node.js',
  'PostgreSQL & Prisma',
  'React Native / Expo',
  'Apple PassKit & Google Wallet',
  'GA4, GTM & Meta CAPI',
  'Technical SEO & JSON-LD',
];

export default function HomePage() {
  const clients = getClients();
  const homeEvidenceCount = getPageMeta('/')?.evidence?.length;
  const publishedPosts = [...getPublishedPosts()].sort((a, b) =>
    (b.updatedAt || b.publishedAt || '').localeCompare(a.updatedAt || a.publishedAt || '')
  );

  return (
    <>
      <link
        rel="preload"
        href="/probo-hero-mobile.webp"
        as="image"
        type="image/webp"
        media="(max-width: 768px)"
      />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      {/* Subtle background spotlight (~6% lavender) & drifting dust particles */}
      <div className="hero-ambient" aria-hidden="true">
        <div className="cursor-spotlight" data-spotlight></div>
        <canvas className="dust-canvas" data-dust-canvas></canvas>
      </div>

      {/* Sticky Navigation (72px) */}
      <header className="site-header" data-header>
        <nav className="nav-inner" aria-label="Primary">
          <Link className="brand-logo" href="/" aria-label="Projekts Vision home">
            {/* Exact 2-piece isometric Projekts P mark */}
            <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
              <polygon points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5" fill="#F4F4F8" />
              <polygon points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5" fill="#A9A9BC" />
            </svg>
            <span>projekts</span>
          </Link>

          <PrimaryLinks />

          <div className="nav-actions">
            <a className="btn-nav" href="#contact">
              Get started
            </a>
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

      {/* Mobile Full-Screen Sheet with Focus Trap & Esc to Close */}
      <div
        className="mobile-sheet"
        id="mobile-nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        data-mobile-sheet
      >
        <PrimaryLinks mobile />
        <a className="mobile-sheet-cta" href="#contact" data-sheet-link>
          Get started
        </a>
      </div>

      {/* Main Hero Surface */}
      <main
        id="main"
        {...(typeof homeEvidenceCount === 'number'
          ? { 'data-evidence-count': homeEvidenceCount }
          : {})}
      >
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
        <section className="hero" aria-labelledby="hero-heading" data-hero>
          <div className="hero-grid">
            {/* Left Column: Copy */}
            <div className="hero-copy" data-parallax-copy>
              <p className="hero-eyebrow" data-eyebrow>
                <span className="hero-eyebrow-dot" aria-hidden="true"></span>
                <span>Software development company</span>
              </p>

              <h1 className="hero-h1" id="hero-heading" aria-label="Custom software development and AI automation that run your business." data-h1>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line>
                    Custom software
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line>
                    development and
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line>
                    <span className="h1-accent" data-shimmer data-text="AI automation">
                      AI automation
                    </span>{' '}
                    that
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line>
                    run your business.
                  </span>
                </span>
              </h1>

              <p className="hero-subhead" data-subhead>
                Projekts Vision builds web platforms, mobile apps and MVPs for startups and growing businesses, then
                automates the busywork with AI. From first idea to launch.
              </p>

              <div className="hero-cta-group" data-cta-group>
                <div className="hero-ctas">
                  <a className="btn-primary" href="#contact" data-primary-cta>
                    <span>Start your project</span>
                    <svg className="btn-primary-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <use href="#pv-arrow-right" />
                    </svg>
                  </a>
                  <a className="btn-secondary" href="#work" data-secondary-cta>
                    View our work
                  </a>
                </div>
              </div>

              <ul className="service-chips" aria-label="Core services" data-chips>
                <li>
                  <a className="service-chip" href="#services" data-chip="all">
                    Custom software
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="browser">
                    Web apps
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="phone">
                    Mobile apps
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="all">
                    MVP development
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="flow">
                    AI automation
                  </a>
                </li>
              </ul>
            </div>

            {/* Right Column: Probo's Stage & 3 Dark-Glass Build Cards */}
            <div className="hero-stage" data-stage data-parallax-stage>
              <svg className="stage-glow" data-stage-glow viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <radialGradient id="proboStageGlow" cx="56%" cy="46%" r="50%">
                    <stop offset="0%" stopColor="#EFE6FF" stopOpacity="0.34" />
                    <stop offset="38%" stopColor="#B9A6FF" stopOpacity="0.22" />
                    <stop offset="70%" stopColor="#B9A6FF" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="195" fill="url(#proboStageGlow)" />
              </svg>
              <svg className="stage-floor" data-stage-floor viewBox="0 0 600 120" aria-hidden="true">
                <defs>
                  <radialGradient id="proboFloorAmbient" cx="56%" cy="52%" r="48%">
                    <stop offset="0%" stopColor="#B9A6FF" stopOpacity="0.22" />
                    <stop offset="44%" stopColor="#B9A6FF" stopOpacity="0.08" />
                    <stop offset="76%" stopColor="#0c0c11" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="proboFloorBounce" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#EFE6FF" stopOpacity="0.28" />
                    <stop offset="45%" stopColor="#B9A6FF" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="348" cy="60" rx="280" ry="44" fill="url(#proboFloorAmbient)" />
                <ellipse cx="364" cy="56" rx="156" ry="24" fill="url(#proboFloorBounce)" />
              </svg>

              {/* Three realistic product UI cards (illustrative sample data, not client results) */}
              <div className="build-cards" data-reveal="pending" role="group" aria-label="Examples of web, mobile and automation work">
                <div className="build-card card-web" data-build-card="browser" data-card-mount="web" aria-hidden="true"></div>
                <div className="build-card card-phone" data-build-card="phone" data-card-mount="phone" aria-hidden="true"></div>
                <div className="build-card card-flow" data-build-card="flow" data-card-mount="flow" aria-hidden="true"></div>
              </div>

              {/* Probo Interactive Mascot Stage */}
              <div className="probo-stage-wrap" data-probo-wrap>
                <div className="probo-bubble" role="status" aria-live="polite" data-probo-bubble></div>
                <button type="button" className="probo-button" aria-label="Say hi to Probo" data-probo-btn>
                  <div className="probo-canvas-mount" data-probo-mount aria-hidden="true"></div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <HeroSection />
        <section className="pv-proof-bar" aria-label="Track record summary">
          <Container>
            <ul className="pv-proof-bar-list">
              {PROOF_STATS.map((item) => (
                <li key={item.label} className="pv-proof-bar-item">
                  <span className="pv-proof-bar-value">{item.value}</span>
                  <span className="pv-proof-bar-label">{item.label}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
        <ClientsStrip clients={clients} />
        <ServicesSection />
        <ProcessSection />
        <WorkSection />
        <section id="industries" className="pv-section" aria-labelledby="industries-heading">
          <Container>
            <div className="pv-home-band-head">
              <div>
                <span className="pv-work-bp-kicker">Industries &amp; engineering stack</span>
                <h2 id="industries-heading" className="pv-h2 pv-home-band-title">
                  Industries &amp; core technology we ship on
                </h2>
              </div>
              <Link className="pv-section-link" href="/case-studies" prefetch={false}>
                <span>Explore verified work</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="pv-industries-grid">
              {HOME_INDUSTRIES.map((item) => (
                <article key={item.sector} className="pv-industry-card">
                  <h3 className="pv-industry-title">{item.sector}</h3>
                  <p className="pv-industry-copy">{item.scope}</p>
                  <Link className="pv-work-bp-link" href={item.serviceHref} prefetch={false}>
                    <span>{item.cta}</span>
                  </Link>
                </article>
              ))}
            </div>

            <div className="pv-stack-strip" aria-label="Core technology stack">
              <span className="pv-stack-strip-label">Production stack</span>
              <ul className="pv-stack-strip-list">
                {HOME_TECH_STACK.map((tech) => (
                  <li key={tech} className="pv-work-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
        <AudiencesSection />
        <GrowthDiscovery />
        <PricingBand />
        <InsightsSection posts={publishedPosts} />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <DeferredScrollSpy />
    </>
  );
}
