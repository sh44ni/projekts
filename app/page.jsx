import './home.css';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import PrimaryLinks from '../components/shared/PrimaryLinks';
import Container from '../components/shared/Container';
import DeferredScrollSpy from '../components/shared/DeferredScrollSpy';
import ClientsStrip from '../components/sections/ClientsStrip';
import ServicesSection from '../components/sections/ServicesSection';
import ProcessSection from '../components/sections/ProcessSection';
import PricingBand from '../components/sections/PricingBand';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';
import SiteFooter from '../components/sections/SiteFooter';
import BusinessGoalTiles from '../components/ui/BusinessGoalTiles';
import OwnershipComparison from '../components/ui/OwnershipComparison';
import ProboContextTrigger from '../components/ui/ProboContextTrigger';
import { getClients } from '../content/clients';
import { FAQ_ITEMS } from '../content/faq';
import { FOUNDED_YEAR } from '../content/portfolio';
import { getPageMeta } from '../content/page-meta';
import { SITE } from '../content/site';
import { getPublicCatalog } from '../lib/catalog-public';
import { buildMetadata } from '../lib/seo';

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

const FEATURED_GUIDES = [
  {
    href: '/blog/custom-software-vs-off-the-shelf-saas-tco-guide',
    title: 'Custom software vs off-the-shelf SaaS cost guide',
    summary:
      'Compare 24-month subscription bills against building software your business owns, including hosting and maintenance.',
    cta: 'Read the custom software vs SaaS cost guide',
  },
  {
    href: '/blog/how-much-does-custom-software-development-cost',
    title: 'How much does custom software cost?',
    summary:
      'See how user roles, external integrations, and milestone scoping determine a written fixed quote.',
    cta: 'Read the custom software pricing breakdown',
  },
  {
    href: '/blog/apple-google-wallet-loyalty-cards-for-business',
    title: 'Apple & Google Wallet loyalty cards for businesses',
    summary:
      'Learn how lock-screen stamp cards work after completed visits without charging customers to install an app.',
    cta: 'Read the Wallet loyalty card guide',
  },
  {
    href: '/blog/programmatic-local-seo-nextjs-technical-checklist',
    title: 'Local SEO and service-area page structure',
    summary:
      'How real project photos, clean URLs, and clear service copy help local customers find your business on Google.',
    cta: 'Read the local SEO structure checklist',
  },
];

export default function HomePage() {
  const clients = getClients();
  const homeEvidenceCount = getPageMeta('/')?.evidence?.length;
  const homeFaqs = FAQ_ITEMS.filter((item) => HOME_FAQ_IDS.has(item.id));
  const { packages } = getPublicCatalog();
  const monthlyPackage = packages.find((pkg) => pkg.kind === 'monthly');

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
                We help businesses attract more customers with professional websites, local SEO
                services and custom business software built around the way they work.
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
              </div>
            </div>
          </div>
        </section>

        <HeroSection />

        {/* Section 2: Trust Strip */}
        <ClientsStrip clients={clients} />
        <div className="pv-clients-meta-bar">
          <span>
            <strong>Founded {FOUNDED_YEAR}.</strong> Teams in the Americas, Oman, and Pakistan.
          </span>
          <span>
            <strong>7 live client systems.</strong> Running in daily use.
          </span>
          <span>
            <strong>Direct senior leads.</strong> Zeeshan Khan and Christian Lavalle.
          </span>
        </div>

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
                  stronger local Google visibility, streamlined daily work, or fewer monthly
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

        {/* Section 4: Featured Work (Direction A Editorial Stories + Direction B Visual Proof) */}
        <section
          className="pv-home-band"
          id="work"
          data-featured-work=""
          aria-labelledby="work-heading"
        >
          <Container>
            <div className="pv-home-section-head">
              <div>
                <h2 id="work-heading" className="pv-h2">
                  Real businesses. Real solutions.
                </h2>
                <p className="pv-home-lead">
                  Every platform below runs live today. Each system carries measured Search Console
                  data and workflows shaped around how the team works.
                </p>
              </div>
              <Link href="/case-studies" prefetch={false} className="pv-section-link">
                <span>Browse all client case studies</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="pv-home-stories">
              <article className="pv-home-story">
                <div className="pv-home-story-media">
                  <img
                    src="/case-studies/glitz/storefront-hero.webp"
                    alt="Glitz & Glamour Studio booking website and service pages in San Marcos, California"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <span className="pv-home-story-kicker">Beauty &amp; Appointments · San Marcos, CA.</span>
                  <h3 className="pv-home-story-title">
                    Glitz &amp; Glamour Studio — owned booking platform, Wallet loyalty, and local
                    SEO.
                  </h3>
                  <p className="pv-home-lead">
                    We replaced monthly loyalty SaaS fees and paper bridal forms with one owned
                    booking site. The launch includes Apple and Google Wallet stamps, an AI style
                    assistant with staff takeover, and bilingual contracts.
                  </p>
                  <ul className="pv-home-fact-list">
                    <li>
                      266 clicks and 11,851 search impressions in 90 days (Sep 1 – Nov 29, 2026;
                      +77.7% impressions vs prior 90 days).
                    </li>
                    <li>
                      64 of 69 submitted sitemap URLs indexed in Google Search Console (Dec 1,
                      2026).
                    </li>
                  </ul>
                  <div className="pv-home-actions">
                    <Link
                      href="/case-studies/glitz-and-glamour-studio"
                      prefetch={false}
                      className="pv-inline-link"
                    >
                      Read the Glitz &amp; Glamour case study
                    </Link>
                  </div>
                </div>
              </article>

              <article className="pv-home-story">
                <div>
                  <span className="pv-home-story-kicker">
                    Roofing &amp; Construction · California (riseuprac.com).
                  </span>
                  <h3 className="pv-home-story-title">
                    Rise Up Roofing &amp; Construction — local search pages connected to a custom
                    CRM.
                  </h3>
                  <p className="pv-home-lead">
                    We linked 32 California city service pages to one 15-stage CRM pipeline. Digital
                    estimates and Proposal Studio contracts help enquiries move cleanly from first
                    call to finished roof.
                  </p>
                  <ul className="pv-home-fact-list">
                    <li>
                      24,081 search impressions and 68 clicks across 56 ranking pages (Sep 5 – Oct 8,
                      2026 GSC export).
                    </li>
                    <li>81 canonical URLs live alongside Proposal Studio and job management.</li>
                  </ul>
                  <div className="pv-home-actions">
                    <Link
                      href="/case-studies/rise-up-construction"
                      prefetch={false}
                      className="pv-inline-link"
                    >
                      Read the Rise Up Roofing case study
                    </Link>
                  </div>
                </div>
                <div className="pv-home-story-media">
                  <img
                    src="/case-studies/riseup/storefront-hero.webp"
                    alt="Rise Up Roofing & Construction customer website and project enquiry portal"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            </div>

            {/* Direction B Visual Proof Cards: Wallet Pass & CRM Pipeline Diagram */}
            <div className="pv-home-b-visuals" aria-label="Systems in daily use">
              <article className="pv-home-visual-card">
                <div className="pv-home-visual-shot">
                  <img
                    src="/case-studies/glitz/loyalty-wallet-pass.webp"
                    alt="Apple Wallet and Google Wallet salon loyalty stamp card for Glitz & Glamour Studio"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3 className="pv-home-visual-title">Automatic Wallet loyalty passes</h3>
                  <p className="pv-home-visual-copy">
                    Customers save your loyalty card to Apple Wallet or Google Wallet with zero app
                    downloads. Completed visits stamp automatically—removing monthly third-party
                    loyalty fees while hosting and the $99/yr Apple Developer account stay separate.
                  </p>
                </div>
                <Link
                  href="/services/apple-google-wallet-development"
                  prefetch={false}
                  className="pv-inline-link"
                >
                  See Apple and Google Wallet loyalty development
                </Link>
              </article>

              <article className="pv-home-visual-card">
                <div className="pv-home-visual-shot">
                  <img
                    src="/diagrams/roofing-construction-crm-pipeline.svg"
                    alt="Diagram of Rise Up Roofing 15-stage enquiry-to-job CRM pipeline"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3 className="pv-home-visual-title">Internal pipeline matched to your team</h3>
                  <p className="pv-home-visual-copy">
                    Web enquiries flow straight into estimating, digital contracts, and job
                    delivery stages tailored to your crew instead of forcing your staff into rigid
                    per-seat software templates.
                  </p>
                </div>
                <Link
                  href="/solutions/roofing-construction-crm"
                  prefetch={false}
                  className="pv-inline-link"
                >
                  See the roofing CRM workflow blueprint
                </Link>
              </article>
            </div>

            {/* Additional Live Client Systems */}
            <div className="pv-home-more-wrap">
              <h3 className="pv-home-visual-title">More live production systems</h3>
              <div className="pv-home-more-grid">
                <article className="pv-home-more-card">
                  <div>
                    <span className="pv-home-more-meta">Muscat, Oman · Property ERP</span>
                    <h4 className="pv-home-more-title">Telal Al-Bidaya</h4>
                    <p className="pv-home-visual-copy">
                      Replaced manual Word and spreadsheet lease tracking with a bilingual English
                      and Arabic RTL system featuring 5-section rental and 7-section sale contracts,
                      rent ledgers, 0.001 OMR precision, and 5% VAT calculation features.
                    </p>
                  </div>
                  <Link
                    href="/case-studies/telal-al-bidaya"
                    prefetch={false}
                    className="pv-inline-link"
                  >
                    Read the Telal Al-Bidaya case study
                  </Link>
                </article>

                <article className="pv-home-more-card">
                  <div>
                    <span className="pv-home-more-meta">
                      Oman · Staffing Portal (alghawalimanpower.com)
                    </span>
                    <h4 className="pv-home-more-title">Al Ghawali Manpower</h4>
                    <p className="pv-home-visual-copy">
                      Candidate placement, client booking requests, and document tracking built in
                      one structured portal on alghawalimanpower.com.
                    </p>
                  </div>
                  <Link
                    href="/solutions/recruitment-agency-portal"
                    prefetch={false}
                    className="pv-inline-link"
                  >
                    See the recruitment portal blueprint
                  </Link>
                </article>

                <article className="pv-home-more-card">
                  <div>
                    <span className="pv-home-more-meta">
                      Pakistan · Security Ops (himalayasecurity.com)
                    </span>
                    <h4 className="pv-home-more-title">Himalaya Security</h4>
                    <p className="pv-home-visual-copy">
                      Commercial security service presence and workforce dispatch foundation built
                      for local and national visibility on himalayasecurity.com.
                    </p>
                  </div>
                  <Link
                    href="/solutions/security-workforce-dispatch"
                    prefetch={false}
                    className="pv-inline-link"
                  >
                    See the security dispatch blueprint
                  </Link>
                </article>
              </div>
            </div>
          </Container>
        </section>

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

        {/* Section 9: Ongoing Partnership */}
        <section className="pv-home-band" id="partnership" aria-labelledby="partnership-heading">
          <Container>
            <article className="pv-partnership-band">
              <div>
                <h2 id="partnership-heading" className="pv-h2">
                  One team that understands your business
                </h2>
                <p className="pv-home-lead">
                  After launch, run everything in house or keep our team on an optional flat
                  monthly plan. We cover website care, local SEO fixes, Google and Meta Ads, and
                  new features. Ad budgets, hosting, domains, and API usage stay billed directly to
                  you.
                </p>
                {monthlyPackage ? (
                  <p className="pv-package-price pv-mt-12">
                    {monthlyPackage.startingPriceFormatted || 'Written fixed monthly quote.'}
                  </p>
                ) : null}
              </div>

              <div className="pv-package-actions">
                <ul className="pv-package-list pv-m-0">
                  <li>Monthly slice of website updates and uptime checks.</li>
                  <li>Local and technical SEO fixes tracked in Search Console.</li>
                  <li>Google Search and Meta Ads run inside your own ad accounts.</li>
                  <li>Workflow and AI assistant refinements as your team grows.</li>
                </ul>
                <div className="pv-goal-actions">
                  <Link
                    href="/contact?package=monthly-partnership"
                    prefetch={false}
                    className="btn-secondary"
                  >
                    <span>Discuss monthly support</span>
                  </Link>
                  <Link href="/pricing" prefetch={false} className="pv-inline-link">
                    Compare fixed quotes and monthly plans
                  </Link>
                  <ProboContextTrigger
                    label="Ask Probo about monthly care"
                    contextType="package"
                    contextId="monthly-partnership"
                    promptHint="How does the optional monthly digital partnership work after launch?"
                  />
                </div>
              </div>
            </article>
          </Container>
        </section>

        {/* Section 10: Plain-English Business FAQ */}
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
                  <div>
                    <h3 className="pv-guide-title">{guide.title}</h3>
                    <p className="pv-guide-copy">{guide.summary}</p>
                  </div>
                  <Link href={guide.href} prefetch={false} className="pv-inline-link">
                    {guide.cta}
                  </Link>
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
