import './home.css';
import GrowthDiscovery from '../components/sections/GrowthDiscovery';
import PrimaryLinks from '../components/shared/PrimaryLinks';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import ClientsStrip from '../components/sections/ClientsStrip';
import ServicesSection from '../components/sections/ServicesSection';
import ProcessSection from '../components/sections/ProcessSection';
import WorkSection from '../components/sections/WorkSection';
import InsightsSection from '../components/sections/InsightsSection';
import PricingBand from '../components/sections/PricingBand';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';
import SiteFooter from '../components/sections/SiteFooter';
import Container from '../components/shared/Container';
import DeferredScrollSpy from '../components/shared/DeferredScrollSpy';
import { getClients } from '../content/clients';
import { FAQ_ITEMS } from '../content/faq';
import { getPublishedPosts } from '../content/posts';
import { FOUNDED_YEAR } from '../content/portfolio';
import { getPageMeta } from '../content/page-meta';
import { SERVICES_SUMMARY } from '../content/services-summary';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
  title: 'Custom Software Development & AI Automation Company',
  ogTitle: getPageMeta('/')?.ogTitle,
  description:
    'Custom software development and AI automation company with 7 live builds since 2021: web apps, mobile, SEO, and 100% owned code. Get a fixed quote.',
  path: '/',
});

const PROOF_STATS = [
  { label: 'Est.', value: String(FOUNDED_YEAR) },
  { label: 'Live client systems', value: '7 in production' },
  { label: 'Operating hubs', value: 'Americas · Oman · Pakistan' },
  { label: 'Service tracks', value: '10 capabilities' },
];

const CORE_SERVICES = SERVICES_SUMMARY.slice(0, 8);

const HOME_FAQ_IDS = new Set([
  'scope-and-pricing',
  'code-and-ip-ownership',
  'ai-automation-day-to-day',
]);

export default function HomePage() {
  const clients = getClients();
  const homeEvidenceCount = getPageMeta('/')?.evidence?.length;
  const homeFaqs = FAQ_ITEMS.filter((item) => HOME_FAQ_IDS.has(item.id));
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
        <div className="cursor-spotlight" data-spotlight=""></div>
        <canvas className="dust-canvas" data-dust-canvas=""></canvas>
      </div>

      {/* Sticky Navigation (72px) */}
      <header className="site-header" data-header="">
        <nav className="nav-inner" aria-label="Primary">
          <Link className="brand-logo" href="/" aria-label="Projekts Vision home">
            <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
              <use href="#pv-brand-mark" />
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
            data-menu-toggle=""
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
        data-mobile-sheet=""
      >
        <PrimaryLinks mobile />
        <a className="mobile-sheet-cta" href="#contact" data-sheet-link="">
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
        <section className="hero" aria-labelledby="hero-heading" data-hero="">
          <div className="hero-grid">
            {/* Left Column: Copy */}
            <div className="hero-copy" data-parallax-copy="">
              <p className="hero-eyebrow" data-eyebrow="">
                <span className="hero-eyebrow-dot" aria-hidden="true"></span>
                Software development company
              </p>

              <h1 className="hero-h1" id="hero-heading" aria-label="Custom software development and AI automation that run your business.">
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    Custom software
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    development and
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    <span className="h1-accent" data-shimmer="" data-text="AI automation">
                      AI automation
                    </span>{' that'}
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    run your business.
                  </span>
                </span>
              </h1>

              <p className="hero-subhead" data-subhead="">
                Projekts Vision is a custom software development and AI automation company founded in 2021. Senior engineers in the Americas, Oman, and Pakistan build web apps, mobile apps, Wallet passes, CRMs, and technical SEO. You get written fixed project quotes or flat monthly plans, zero hourly billing, and 100% source-code ownership.
              </p>

              <div className="hero-cta-group">
                <div className="hero-ctas">
                  <a className="btn-primary" href="#contact" data-primary-cta="">
                    <span>Start your project</span>
                    <svg className="btn-primary-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <use href="#pv-arrow-right" />
                    </svg>
                  </a>
                  <a className="btn-secondary" href="#work" data-secondary-cta="">
                    Inspect client builds
                  </a>
                </div>
              </div>

              <ul className="service-chips" aria-label="Core services">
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
            <div className="hero-stage" data-parallax-stage="">
              <svg className="stage-glow" viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <radialGradient id="proboStageGlow" cx="56%" cy="46%" r="50%">
                    <stop offset="0" stopColor="#EFE6FF" stopOpacity=".34" />
                    <stop offset=".38" stopColor="#B9A6FF" stopOpacity=".22" />
                    <stop offset=".7" stopColor="#B9A6FF" stopOpacity=".06" />
                    <stop offset="1" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="195" fill="url(#proboStageGlow)" />
              </svg>
              <svg className="stage-floor" viewBox="0 0 600 120" aria-hidden="true">
                <defs>
                  <radialGradient id="proboFloorAmbient" cx="56%" cy="52%" r="48%">
                    <stop offset="0" stopColor="#B9A6FF" stopOpacity=".22" />
                    <stop offset=".44" stopColor="#B9A6FF" stopOpacity=".08" />
                    <stop offset=".76" stopColor="#0c0c11" stopOpacity=".18" />
                    <stop offset="1" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="proboFloorBounce">
                    <stop offset="0" stopColor="#EFE6FF" stopOpacity=".28" />
                    <stop offset=".45" stopColor="#B9A6FF" stopOpacity=".12" />
                    <stop offset="1" stopColor="#050507" stopOpacity="0" />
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
              <div className="probo-stage-wrap" data-probo-wrap="">
                <div className="probo-bubble" role="status" aria-live="polite" data-probo-bubble=""></div>
                <button type="button" className="probo-button" aria-label="Say hi to Probo" data-probo-btn="">
                  <div className="probo-canvas-mount" data-probo-mount="" aria-hidden="true"></div>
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
            <p className="pv-card-p pv-card-p--sm pv-mt-12">
              You speak directly with senior leads Zeeshan Khan and Christian Lavalle—never junior account managers. Each build ships in weekly staging milestones with APIs, Wallet passes, and search markup in one repo. At launch, you receive full Git, SQL, and ad-account custody. Page facts and Search Console metrics verified Dec 1, 2026.
            </p>
          </Container>
        </section>
        <ClientsStrip clients={clients} />
        <ServicesSection services={CORE_SERVICES} />
        <ProcessSection />
        <WorkSection />
        <GrowthDiscovery />
        <PricingBand />
        <InsightsSection posts={publishedPosts} limit={2} />
        <FaqSection items={homeFaqs} />
        <ContactSection />
      </main>

      <SiteFooter />
      <DeferredScrollSpy />
    </>
  );
}
