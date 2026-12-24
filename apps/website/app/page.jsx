import './home.css';
import Link from 'next/link';
import HeroSection from '../../../components/HeroSection';
import PrimaryLinks from '../../../components/shared/PrimaryLinks';
import Container from '../../../components/shared/Container';
import DeferredScrollSpy from '../../../components/shared/DeferredScrollSpy';
import ClientsStrip from '../../../components/sections/ClientsStrip';
import ServicesSection from '../../../components/sections/ServicesSection';
import ProcessSection from '../../../components/sections/ProcessSection';
import PricingBand from '../../../components/sections/PricingBand';
import FaqSection from '../../../components/sections/FaqSection';
import ContactSection from '../../../components/sections/ContactSection';
import SiteFooter from '../../../components/sections/SiteFooter';
import HomeWorkShowcase from '../../../components/home/HomeWorkShowcase';
import BusinessGoalTiles from '../../../components/ui/BusinessGoalTiles';
import OwnershipComparison from '../../../components/ui/OwnershipComparison';
import ProboContextTrigger from '../../../components/ui/ProboContextTrigger';
import { getClients } from '../../../content/clients';
import { FAQ_ITEMS } from '../../../content/faq';
import { getPageMeta } from '../../../content/page-meta';
import { SITE } from '../../../content/site';
import { isPricingApproved } from '../../../lib/catalog-public';
import { buildMetadata } from '../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Custom Software, Websites & Local SEO | Projekts Vision',
  ogTitle: getPageMeta('/')?.ogTitle,
  description:
    'Professional websites, local SEO services, digital ads and custom business software built around your workflows with fixed quotes and code ownership.',
  path: '/',
});

const HOME_FAQ_IDS = new Set([
  'scope-and-pricing',
  'code-and-ip-ownership',
  'keep-existing-tools',
  'ongoing-costs',
  'migration-without-downtime',
  'mvp-timeline',
]);

function buildExtraHomeFaqs(pricingApproved) {
  return [
    {
      id: 'home-qa-basic-website-package',
      question: 'Which service package is best if I only need a basic business website?',
      answer: pricingApproved
        ? 'The Business Launch package is the clearest fit for a simple, trusted online presence. It starts at $1,000, depending on the project size. This includes a responsive website, core pages, an enquiry form, basic search, traffic setup, launch, and handover.'
        : 'The Business Launch package is the clearest fit for a simple, trusted online presence under a written fixed quote. This includes a responsive website, core pages, an enquiry form, basic search, traffic setup, launch, and handover.',
    },
    {
      id: 'home-qa-growth-vs-launch',
      question: 'When should a business choose Business Growth instead of Business Launch?',
      answer:
        'Business Growth is better when the goal is not just having a website, but winning more local leads and tracking enquiries. It includes service and city pages for local searches. It has a stronger technical SEO base. There is lead capture linked to a simple CRM tool. It also features goal or call tracking.',
    },
    {
      id: 'home-qa-industries-built',
      question: 'What kinds of businesses has Projekts Vision already built systems for?',
      answer:
        'The live examples include beauty appointments, roofing and construction, property management, recruitment, security, travel, and retail. These projects include different types of websites. They feature local SEO pages, booking platforms, CRMs, and ERPs. They also have wallet loyalty systems, bilingual contracts, and workflow automation.',
    },
    {
      id: 'home-qa-monthly-costs',
      question: 'Does owning custom software mean there are no monthly costs at all?',
      answer:
        'No. Ownership can reduce or replace unnecessary SaaS subscriptions, but unavoidable third-party costs still remain. These can include hosting, domains, payment processing, API usage, and AI or SMS usage. They also cover paid media spending and store account fees, like the Apple Developer fee for Wallet passes.',
    },
  ];
}

const FEATURED_GUIDES = [
  {
    href: '/blog/custom-software-vs-off-the-shelf-saas-tco-guide',
    thumb: '/services/media/thumb-ops.webp',
    alt: 'Custom business operations system replacing overlapping SaaS subscriptions',
    title: 'Custom software vs off-the-shelf SaaS cost guide',
    summary:
      'Compare 24-month subscription bills against building software your business owns, including hosting and maintenance.',
    cta: 'Read the custom software vs SaaS cost guide',
  },
  {
    href: '/blog/how-much-does-custom-software-development-cost',
    thumb: '/services/media/thumb-mvp.webp',
    alt: 'Written milestone scoping and fixed-quote planning architecture for software builds',
    title: 'How much does custom software cost?',
    summary:
      'See how user roles, external integrations, and milestone scoping determine a written fixed quote.',
    cta: 'Read the custom software pricing breakdown',
  },
  {
    href: '/blog/apple-google-wallet-loyalty-cards-for-business',
    thumb: '/services/media/thumb-studio.webp',
    alt: 'Branded digital salon stamp pass running inside Apple Wallet and Google Wallet',
    title: 'Apple & Google Wallet loyalty cards for businesses',
    summary:
      'Learn how lock-screen stamp cards work after completed visits without charging customers to install an app.',
    cta: 'Read the Wallet loyalty card guide',
  },
  {
    href: '/blog/programmatic-local-seo-nextjs-technical-checklist',
    thumb: '/services/media/thumb-storefront.webp',
    alt: 'Clean Next.js local storefront pages indexed clearly in Google Search Console',
    title: 'Local SEO and service-area page structure',
    summary:
      'How real project photos, clean URLs, and clear service copy help local customers find your business on Google.',
    cta: 'Read the local SEO structure checklist',
  },
];

export default function HomePage() {
  const clients = getClients();
  const homeEvidenceCount = getPageMeta('/')?.evidence?.length;
  const pricingApproved = isPricingApproved();
  const homeFaqs = [
    ...FAQ_ITEMS.filter((item) => HOME_FAQ_IDS.has(item.id)),
    ...buildExtraHomeFaqs(pricingApproved),
  ];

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
            <a className="nav-phone" href={`tel:${SITE.phoneE164}`} data-placement="header_phone">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.19a2 2 0 0 1 2.11-.45c.84.29 1.71.5 2.61.62A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span>{SITE.phone}</span>
            </a>
            <a className="btn-nav" href="#contact">
              Let&apos;s talk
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
          Let&apos;s talk
        </a>
        <a
          className="mobile-sheet-phone"
          href={`tel:${SITE.phoneE164}`}
          data-placement="mobile_nav_phone"
          data-sheet-link="true"
        >
          Call {SITE.phone}
        </a>
      </div>

      {/* Main Content Surface */}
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
              <polygon
                points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
                fill="#F4F4F8"
              />
              <polygon
                points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5"
                fill="#A9A9BC"
              />
            </symbol>
          </defs>
        </svg>

        {/* Section 1: Preserved 3D Hero Stage */}
        <section className="hero" aria-labelledby="hero-heading" data-hero="">
          <div className="hero-grid">
            {/* Left Column: Business-First Copy */}
            <div className="hero-copy" data-parallax-copy="">
              <p className="hero-eyebrow" data-eyebrow="">
                <span className="hero-eyebrow-dot" aria-hidden="true"></span>
                Your digital business partner
              </p>

              <h1
                className="hero-h1"
                id="hero-heading"
                aria-label="Grow your business. Simplify your work. Own your technology."
              >
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    Grow your business.
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    Simplify your work.
                  </span>
                </span>
                <span className="h1-line">
                  <span className="h1-line-inner" data-h1-line="">
                    <span
                      className="h1-accent"
                      data-shimmer=""
                      data-text="Own your technology."
                    >
                      Own your technology.
                    </span>
                  </span>
                </span>
              </h1>

              <p className="hero-subhead" data-subhead="">
                We help businesses get more customers. We create professional websites, offer local
                SEO services, and build custom software that fits their needs.
              </p>

              <div className="hero-cta-group">
                <div className="hero-ctas">
                  <a className="btn-primary" href="#contact" data-primary-cta="">
                    <span>Let&apos;s talk about your business</span>
                    <svg className="btn-primary-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <use href="#pv-arrow-right" />
                    </svg>
                  </a>
                  <a className="btn-secondary" href="#work" data-secondary-cta="">
                    Explore client work
                  </a>
                </div>
              </div>

              <ul className="service-chips" aria-label="Core capabilities">
                <li>
                  <a className="service-chip" href="#services" data-chip="browser">
                    Websites &amp; portals
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="all">
                    Local SEO &amp; ads
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="flow">
                    Custom CRM &amp; AI
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="phone">
                    Wallet &amp; mobile
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#services" data-chip="all">
                    Software ownership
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
              <div
                className="build-cards"
                data-reveal="pending"
                role="group"
                aria-label="Examples of web, mobile and automation work"
              >
                <div
                  className="build-card card-web"
                  data-build-card="browser"
                  data-card-mount="web"
                  aria-hidden="true"
                ></div>
                <div
                  className="build-card card-phone"
                  data-build-card="phone"
                  data-card-mount="phone"
                  aria-hidden="true"
                ></div>
                <div
                  className="build-card card-flow"
                  data-build-card="flow"
                  data-card-mount="flow"
                  aria-hidden="true"
                ></div>
              </div>

              {/* Probo Interactive Mascot Stage */}
              <div className="probo-stage-wrap" data-probo-wrap="">
                <div
                  className="probo-bubble"
                  role="status"
                  aria-live="polite"
                  data-probo-bubble=""
                ></div>
                <button
                  type="button"
                  className="probo-button"
                  aria-label="Say hi to Probo"
                  data-probo-btn=""
                >
                  <div className="probo-canvas-mount" data-probo-mount="" aria-hidden="true"></div>
                </button>
                <picture className="probo-hero-mobile-picture">
                  <source
                    media="(min-width: 769px)"
                    srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                  />
                  <img
                    className="probo-hero-mobile-img"
                    src="/probo-hero-mobile.webp"
                    alt=""
                    aria-hidden="true"
                    width={800}
                    height={800}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
        </section>

        <HeroSection />

        {/* Section 2: Unified Trust Monument & Client Strip */}
        <ClientsStrip clients={clients} showStats />

        {/* Section 3: Business Goals (Direction A Sticky Split) */}
        <section className="pv-home-band" id="goals" aria-labelledby="goals-heading">
          <Container>
            <div className="pv-home-split">
              <div className="pv-home-sticky">
                <h2 id="goals-heading" className="pv-h2">
                  What would you like to improve?
                </h2>
                <p className="pv-home-lead">
                  Start with the outcome your business needs most right now. Pick a clear website,
                  stronger local Google visibility, smoother daily work, or fewer monthly
                  software tools. Each path links plain-English guidance with fixed quotes, real
                  client proof, and software your team owns outright.
                </p>
                <div className="pv-home-actions">
                  <Link href="/services" prefetch={false} className="btn-secondary">
                    <span>See all 10 business and technical services</span>
                  </Link>
                </div>
              </div>

              <BusinessGoalTiles />
            </div>
          </Container>
        </section>

        {/* Section 4: Interactive Case Study Showcases + Metrics */}
        <HomeWorkShowcase />

        {/* Section 5: Grouped Services */}
        <ServicesSection />

        {/* Section 6: Ownership & Costs */}
        <section className="pv-home-band" id="ownership" aria-labelledby="ownership-heading">
          <Container>
            <div className="pv-home-split">
              <div>
                <h2 id="ownership-heading" className="pv-h2">
                  What if you could own the software your business depends on?
                </h2>
                <p className="pv-home-lead">
                  Stop paying rising per-seat fees for tools that still need manual spreadsheets.
                  Keep affordable apps that already work well. Move repeat software fees into one
                  owned system. You keep full code and data rights while paying hosting and card
                  fees directly.
                </p>
              </div>

              <OwnershipComparison />
            </div>
          </Container>
        </section>

        {/* Section 7: Packages */}
        <PricingBand />

        {/* Section 8: How We Work */}
        <ProcessSection />

        {/* Section 9: Plain-English Business FAQ */}
        <FaqSection items={homeFaqs} />

        {/* Section 11: Compact Practical Guides + Final Direct Contact */}
        <section className="pv-home-band" id="insights" aria-labelledby="insights-heading">
          <Container>
            <div className="pv-home-section-head">
              <div>
                <h2 id="insights-heading" className="pv-h2">
                  Practical guides and planning tools
                </h2>
                <p className="pv-home-lead">
                  Explore plain-English cost comparisons, industry workflow blueprints, and free
                  calculators before booking a conversation.
                </p>
              </div>
              <div className="pv-goal-actions">
                <Link href="/blog" prefetch={false} className="pv-inline-link">
                  Browse all 21 guides
                </Link>
                <Link href="/tools" prefetch={false} className="pv-inline-link">
                  Open free cost calculators
                </Link>
                <Link href="/solutions" prefetch={false} className="pv-inline-link">
                  View all 13 industry solutions
                </Link>
              </div>
            </div>

            <div className="pv-guides-grid">
              {FEATURED_GUIDES.map((guide) => (
                <article key={guide.href} className="pv-guide-card">
                  {guide.thumb ? (
                    <div className="pv-guide-thumb">
                      <img
                        src={guide.thumb}
                        alt={guide.alt}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : null}
                  <div className="pv-guide-body">
                    <div>
                      <h3 className="pv-guide-title">{guide.title}</h3>
                      <p className="pv-guide-copy">{guide.summary}</p>
                    </div>
                    <Link href={guide.href} prefetch={false} className="pv-inline-link">
                      {guide.cta}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="pv-cta-banner">
              <div>
                <p className="pv-guide-title">Want to estimate digital loyalty or TCO first?</p>
                <p className="pv-guide-copy">
                  Run your numbers with zero email gate or ask Probo to outline options for your
                  business.
                </p>
              </div>
              <div className="pv-goal-actions">
                <Link
                  href="/tools/wallet-loyalty-cost-calculator"
                  prefetch={false}
                  className="btn-secondary"
                >
                  <span>Run Wallet loyalty cost calculator</span>
                </Link>
                <ProboContextTrigger
                  label="Ask Probo before reaching out"
                  contextType="homepage"
                  contextId="final-cta"
                  promptHint="Help me outline which service or starting package makes the most sense for my business."
                />
                <Link href="/contact" prefetch={false} className="pv-inline-link">
                  View scoping checklist &amp; NDA terms
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <ContactSection heading="Tell us where you want your business to go." />
      </main>

      <SiteFooter />
      <DeferredScrollSpy />
    </>
  );
}
