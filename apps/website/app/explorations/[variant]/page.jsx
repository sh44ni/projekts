import '../../home.css';
import '../explorations.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import HeroSection from '../../../../../components/HeroSection';
import PrimaryLinks from '../../../../../components/shared/PrimaryLinks';
import Container from '../../../../../components/shared/Container';
import DeferredScrollSpy from '../../../../../components/shared/DeferredScrollSpy';
import ClientsStrip from '../../../../../components/sections/ClientsStrip';
import SiteFooter from '../../../../../components/sections/SiteFooter';
import BusinessGoalTiles from '../../../../../components/ui/BusinessGoalTiles';
import PackageCards from '../../../../../components/ui/PackageCards';
import OwnershipComparison from '../../../../../components/ui/OwnershipComparison';
import ProboContextTrigger from '../../../../../components/ui/ProboContextTrigger';
import { getClients } from '../../../../../content/clients';
import { SITE } from '../../../../../content/site';
import { getPublicCatalog } from '../../../../../lib/catalog-public';

const VARIANT_META = {
  a: {
    title: 'Exploration A — Editorial Consultancy | Projekts Vision',
    description:
      'Editorial art-direction prototype for Projekts Vision featuring asymmetric storytelling, real client proof, and software ownership clarity.',
  },
  b: {
    title: 'Exploration B — Product-Led Visual Storytelling | Projekts Vision',
    description:
      'Product-led visual storytelling prototype showing real customer booking, Wallet loyalty, and custom workflow systems.',
  },
  c: {
    title: 'Exploration C — Proof-Led Digital Partner | Projekts Vision',
    description:
      'Proof-led digital partner prototype prioritizing verified client outcomes, ownership comparison, and clear project packages.',
  },
};

export function generateStaticParams() {
  return [{ variant: 'a' }, { variant: 'b' }, { variant: 'c' }];
}

export async function generateMetadata({ params }) {
  const { variant } = await params;
  const meta = VARIANT_META[variant];
  if (!meta) {
    return {
      title: 'Exploration Not Found | Projekts Vision',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: meta.title,
    description: meta.description,
    robots: { index: false, follow: false },
  };
}

function VariantASections({ services }) {
  return (
    <>
      <section className="exp-band" id="goals" aria-labelledby="exp-a-goals">
        <Container>
          <div className="exp-a-split">
            <div className="exp-a-sticky">
              <h2 className="exp-heading" id="exp-a-goals">
                What would you like to improve?
              </h2>
              <p className="exp-lead">
                Start with the outcome your business needs right now — whether that is a stronger
                website, local Google visibility, streamlined daily workflows, or fewer monthly
                subscriptions.
              </p>
              <div className="exp-actions">
                <Link href="/services" prefetch={false} className="btn-secondary">
                  <span>See all 10 capabilities</span>
                </Link>
              </div>
            </div>
            <BusinessGoalTiles />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="work" aria-labelledby="exp-a-work">
        <Container>
          <h2 className="exp-heading" id="exp-a-work">
            Real businesses. Real solutions.
          </h2>
          <p className="exp-lead">
            Every system below is running in production with measurable search visibility and
            everyday operational workflows built around each team.
          </p>

          <div className="exp-a-stories pv-mt-20">
            <article className="exp-a-story">
              <div className="exp-a-story-media">
                <img
                  src="/case-studies/glitz/storefront-hero.webp"
                  alt="Glitz & Glamour Studio booking website and service pages in San Marcos, California"
                  width="1200"
                  height="750"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="exp-subhead-title">
                  Glitz &amp; Glamour Studio — San Marcos, California
                </h3>
                <p className="exp-lead">
                  Replaced paid loyalty software and manual bridal PDFs with one owned booking
                  platform, automatic Apple &amp; Google Wallet stamps, an AI style concierge with
                  staff takeover, and bilingual English/Spanish contracts.
                </p>
                <ul className="exp-a-fact-list">
                  <li>
                    266 clicks and 11,851 search impressions in 90 days (Sep 1 – Nov 29, 2026;
                    +77.7% impressions vs prior 90 days)
                  </li>
                  <li>
                    64 of 69 submitted sitemap URLs indexed in Google Search Console (Dec 1, 2026)
                  </li>
                </ul>
                <div className="exp-actions">
                  <Link
                    href="/case-studies/glitz-and-glamour-studio"
                    prefetch={false}
                    className="exp-inline-link"
                  >
                    Read the Glitz &amp; Glamour case study
                  </Link>
                </div>
              </div>
            </article>

            <article className="exp-a-story">
              <div>
                <h3 className="exp-subhead-title">
                  Rise Up Roofing &amp; Construction — California
                </h3>
                <p className="exp-lead">
                  Connected 32 California service-area landing pages directly into a 15-stage CRM
                  pipeline, 7-page digital contracts, and estimate authoring so enquiries move cleanly
                  from first call to completed roof.
                </p>
                <ul className="exp-a-fact-list">
                  <li>
                    24,081 search impressions and 68 clicks across 56 ranking pages (Sep 5 – Oct 8,
                    2026 GSC export)
                  </li>
                  <li>
                    81 canonical pages live alongside Proposal Studio QA across 103 Letter PDF
                    pages
                  </li>
                </ul>
                <div className="exp-actions">
                  <Link
                    href="/case-studies/rise-up-construction"
                    prefetch={false}
                    className="exp-inline-link"
                  >
                    Read the Rise Up Roofing case study
                  </Link>
                </div>
              </div>
              <div className="exp-a-story-media">
                <img
                  src="/case-studies/riseup/storefront-hero.webp"
                  alt="Rise Up Roofing & Construction customer website and project enquiry portal"
                  width="1200"
                  height="750"
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="exp-band" id="ownership" aria-labelledby="exp-a-ownership">
        <Container>
          <div className="exp-a-split">
            <div>
              <h2 className="exp-heading" id="exp-a-ownership">
                What if you could own the software your business depends on?
              </h2>
              <p className="exp-lead">
                Keep affordable tools that already serve your staff well, and consolidate
                overlapping subscriptions into one owned system with transparent operating costs.
              </p>
            </div>
            <OwnershipComparison />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="packages" aria-labelledby="exp-a-packages">
        <Container>
          <h2 className="exp-heading" id="exp-a-packages">
            A clear place to start
          </h2>
          <p className="exp-lead">
            Written fixed milestone quotes for builds, plus optional flat monthly support after
            launch. Zero hourly timesheets.
          </p>
          <div className="pv-mt-20">
            <PackageCards />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="contact" aria-labelledby="exp-a-contact">
        <Container>
          <div className="exp-cta-panel">
            <div>
              <h2 className="exp-heading" id="exp-a-contact">
                Tell us where you want your business to go.
              </h2>
              <p className="exp-lead">
                Speak directly with senior leads Zeeshan Khan and Christian Lavalle, or ask Probo
                to help outline your goals before we scope anything.
              </p>
            </div>
            <div className="exp-actions">
              <Link href="/contact" prefetch={false} className="btn-primary">
                <span>Let&apos;s talk about your business</span>
              </Link>
              <ProboContextTrigger
                label="Ask Probo before reaching out"
                contextType="homepage-exploration"
                contextId="variant-a"
                promptHint="Help me figure out which package or service makes the most sense for my business."
              />
            </div>
          </div>

          <div className="exp-a-faq-list" aria-label="Common questions">
            <details className="exp-a-faq-item">
              <summary>Do we own the source code and customer database?</summary>
              <p>
                Yes. Upon final milestone payment, 100% of the custom repository, design files, and
                database belong to your business. You still pay third-party hosting, domain, and
                payment-processing providers directly.
              </p>
            </details>
            <details className="exp-a-faq-item">
              <summary>Can we keep existing software tools that already work?</summary>
              <p>
                Yes. We integrate with existing accounting, email, or payment processors whenever
                keeping them is cheaper and simpler than replacing them. See all{' '}
                {services.length} service tracks on our{' '}
                <Link href="/services" prefetch={false} className="pv-text-link">
                  services page
                </Link>
                .
              </p>
            </details>
          </div>
        </Container>
      </section>
    </>
  );
}

function VariantBSections() {
  return (
    <>
      <section className="exp-band" id="work" aria-labelledby="exp-b-showcase">
        <Container>
          <h2 className="exp-heading" id="exp-b-showcase">
            See what custom business systems look like in daily use
          </h2>
          <p className="exp-lead">
            From your public website and phone loyalty card to the internal pipeline your team opens
            every morning, everything connects in one place.
          </p>

          <div className="exp-b-showcase">
            <article className="exp-b-frame">
              <div className="exp-b-shot">
                <img
                  src="/case-studies/glitz/storefront-hero.webp"
                  alt="Glitz & Glamour Studio public booking website"
                  width="1200"
                  height="750"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="exp-subhead-title">Customer booking &amp; local visibility</h3>
                <p className="exp-b-step-copy">
                  Fast mobile pages structured for local Google searches, paired with direct
                  appointment requests. Glitz reached 11,851 search impressions in 90 days (Dec 1,
                  2026 GSC).
                </p>
                <div className="exp-actions">
                  <Link
                    href="/case-studies/glitz-and-glamour-studio"
                    prefetch={false}
                    className="exp-inline-link"
                  >
                    See Glitz &amp; Glamour Studio build
                  </Link>
                </div>
              </div>
            </article>

            <article className="exp-b-frame">
              <div className="exp-b-shot">
                <img
                  src="/case-studies/glitz/loyalty-wallet-pass.webp"
                  alt="Apple Wallet and Google Wallet salon loyalty stamp card"
                  width="1200"
                  height="750"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="exp-subhead-title">Automatic Wallet loyalty passes</h3>
                <p className="exp-b-step-copy">
                  Customers save your card to Apple Wallet or Google Wallet. Completed visits stamp
                  automatically — removing monthly third-party loyalty app fees (hosting and $99/yr
                  Apple Developer fee remain).
                </p>
                <div className="exp-actions">
                  <Link
                    href="/services/apple-google-wallet-development"
                    prefetch={false}
                    className="exp-inline-link"
                  >
                    See Wallet loyalty development
                  </Link>
                </div>
              </div>
            </article>

            <article className="exp-b-frame exp-b-frame--wide">
              <div className="exp-b-shot">
                <img
                  src="/diagrams/roofing-construction-crm-pipeline.svg"
                  alt="Diagram of Rise Up Roofing 15-stage enquiry-to-job CRM pipeline"
                  width="960"
                  height="540"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="exp-subhead-title">Internal pipeline matched to your team</h3>
                <p className="exp-b-step-copy">
                  Rise Up Roofing tracks leads from web enquiry through estimates, 7-page digital
                  contracts, and active job stages in one system — alongside 24,081 search
                  impressions (Oct 11, 2026 GSC).
                </p>
                <div className="exp-actions">
                  <Link
                    href="/case-studies/rise-up-construction"
                    prefetch={false}
                    className="exp-inline-link"
                  >
                    See Rise Up Roofing CRM case study
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="exp-band" id="goals" aria-labelledby="exp-b-goals">
        <Container>
          <h2 className="exp-heading" id="exp-b-goals">
            Choose the goal that matches your next step
          </h2>
          <p className="exp-lead">
            Whether you need a reliable website first or want to replace scattered tools, each path
            starts with a plain-English scope.
          </p>
          <div className="pv-mt-20">
            <BusinessGoalTiles />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="process" aria-labelledby="exp-b-process">
        <Container>
          <h2 className="exp-heading" id="exp-b-process">
            How we work together
          </h2>
          <div className="exp-b-steps">
            <div className="exp-b-step">
              <h3 className="exp-b-step-title">Tell us about your business</h3>
              <p className="exp-b-step-copy">
                Share how leads arrive today, where staff waste time, and which tools you already pay
                for.
              </p>
            </div>
            <div className="exp-b-step">
              <h3 className="exp-b-step-title">We recommend what makes sense</h3>
              <p className="exp-b-step-copy">
                Keep what works, cut redundant subscriptions, and review a fixed written scope and
                price.
              </p>
            </div>
            <div className="exp-b-step">
              <h3 className="exp-b-step-title">We build and launch</h3>
              <p className="exp-b-step-copy">
                You review working previews at each milestone before launch, with clean data import
                and team walkthroughs.
              </p>
            </div>
            <div className="exp-b-step">
              <h3 className="exp-b-step-title">We support you as you grow</h3>
              <p className="exp-b-step-copy">
                Own 100% of your system from day one, with optional monthly support for SEO, ads, or
                new features.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="exp-band" id="ownership" aria-labelledby="exp-b-ownership">
        <Container>
          <h2 className="exp-heading" id="exp-b-ownership">
            Compare recurring subscriptions with owning your system
          </h2>
          <div className="pv-mt-20">
            <OwnershipComparison />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="packages" aria-labelledby="exp-b-packages">
        <Container>
          <h2 className="exp-heading" id="exp-b-packages">
            Clear starting options
          </h2>
          <div className="pv-mt-20">
            <PackageCards />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="contact" aria-labelledby="exp-b-contact">
        <Container>
          <div className="exp-cta-panel">
            <div>
              <h2 className="exp-heading" id="exp-b-contact">
                Ready to map out your system?
              </h2>
              <p className="exp-lead">
                Reach us directly at {SITE.email} or send a quick note about your business goals.
              </p>
            </div>
            <div className="exp-actions">
              <Link href="/contact" prefetch={false} className="btn-primary">
                <span>Let&apos;s talk</span>
              </Link>
              <ProboContextTrigger
                label="Ask Probo a quick question"
                contextType="homepage-exploration"
                contextId="variant-b"
                promptHint="Walk me through how Projekts Vision scopes a new website or custom workflow."
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function VariantCSections({ services }) {
  const goalGroups = [
    {
      title: 'Get online & attract local customers',
      items: services.filter((s) =>
        ['web-application-development', 'search-engine-optimization', 'paid-advertising'].includes(
          s.id
        )
      ),
    },
    {
      title: 'Simplify workflows & own your tools',
      items: services.filter((s) =>
        [
          'custom-software-development',
          'ai-automation',
          'apple-google-wallet-development',
          'mobile-app-development',
        ].includes(s.id)
      ),
    },
  ];

  return (
    <>
      <section className="exp-band" id="work" aria-labelledby="exp-c-proof">
        <Container>
          <h2 className="exp-heading" id="exp-c-proof">
            Measured outcomes from production client systems
          </h2>
          <p className="exp-lead">
            Published evidence from live engagements across beauty, construction, and property
            operations since 2021.
          </p>

          <div className="exp-c-proof-grid">
            <article className="exp-c-proof-card">
              <div>
                <h3 className="exp-subhead-title">Glitz &amp; Glamour Studio</h3>
                <p className="exp-c-metric">11,851 impressions · 266 clicks</p>
                <p className="exp-c-meta">
                  Google Search Console (Sep 1 – Nov 29, 2026; +77.7% impressions vs prior 90d) and
                  64/69 sitemap URLs indexed (Dec 1, 2026). Removed prior monthly loyalty SaaS fees.
                </p>
              </div>
              <Link
                href="/case-studies/glitz-and-glamour-studio"
                prefetch={false}
                className="exp-inline-link"
              >
                Inspect Glitz &amp; Glamour case study
              </Link>
            </article>

            <article className="exp-c-proof-card">
              <div>
                <h3 className="exp-subhead-title">Rise Up Roofing &amp; Construction</h3>
                <p className="exp-c-metric">24,081 impressions · 81 URLs</p>
                <p className="exp-c-meta">
                  Sep 5 – Oct 8, 2026 GSC export (68 clicks across 56 ranking pages), 32 California
                  city hubs, and a 15-stage CRM pipeline with Proposal Studio QA.
                </p>
              </div>
              <Link
                href="/case-studies/rise-up-construction"
                prefetch={false}
                className="exp-inline-link"
              >
                Inspect Rise Up Roofing case study
              </Link>
            </article>

            <article className="exp-c-proof-card">
              <div>
                <h3 className="exp-subhead-title">Telal Al-Bidaya</h3>
                <p className="exp-c-metric">EN/AR RTL · 0.001 OMR ERP</p>
                <p className="exp-c-meta">
                  Replaced spreadsheet and Word lease tracking with bilingual rental and sale
                  contracts, rent ledgers, and 5% VAT invoice calculation features.
                </p>
              </div>
              <Link href="/case-studies/telal-al-bidaya" prefetch={false} className="exp-inline-link">
                Inspect Telal Al-Bidaya case study
              </Link>
            </article>
          </div>
        </Container>
      </section>

      <section className="exp-band" id="ownership" aria-labelledby="exp-c-ownership">
        <Container>
          <h2 className="exp-heading" id="exp-c-ownership">
            Stop renting disconnected tools your team has outgrown
          </h2>
          <p className="exp-lead">
            Compare recurring software licenses against owning a focused system with clear, upfront
            ongoing hosting and third-party costs.
          </p>
          <div className="pv-mt-20">
            <OwnershipComparison />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="services" aria-labelledby="exp-c-services">
        <Container>
          <h2 className="exp-heading" id="exp-c-services">
            Services organized around business outcomes
          </h2>
          <div className="exp-c-services-grid">
            {goalGroups.map((group) => (
              <div key={group.title} className="exp-c-service-group">
                <h3 className="exp-subhead-title">{group.title}</h3>
                <ul className="exp-c-service-links">
                  {group.items.map((svc) => (
                    <li key={svc.id}>
                      <Link href={svc.route} prefetch={false}>
                        {svc.buyerTitle} — {svc.specialistTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="exp-actions">
            <Link href="/services" prefetch={false} className="btn-secondary">
              <span>See all 10 service capabilities</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="exp-band" id="goals" aria-labelledby="exp-c-goals">
        <Container>
          <h2 className="exp-heading" id="exp-c-goals">
            Start from your main business priority
          </h2>
          <div className="pv-mt-20">
            <BusinessGoalTiles />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="packages" aria-labelledby="exp-c-packages">
        <Container>
          <h2 className="exp-heading" id="exp-c-packages">
            Fixed milestone packages &amp; optional monthly care
          </h2>
          <div className="pv-mt-20">
            <PackageCards />
          </div>
        </Container>
      </section>

      <section className="exp-band" id="contact" aria-labelledby="exp-c-contact">
        <Container>
          <div className="exp-cta-panel">
            <div>
              <h2 className="exp-heading" id="exp-c-contact">
                Talk directly with our senior team
              </h2>
              <p className="exp-lead">
                Tell us what is slowing your business down or email {SITE.email} for a fixed scope
                discussion.
              </p>
            </div>
            <div className="exp-actions">
              <Link href="/contact" prefetch={false} className="btn-primary">
                <span>Let&apos;s talk about your business</span>
              </Link>
              <ProboContextTrigger
                label="Ask Probo about timelines & fit"
                contextType="homepage-exploration"
                contextId="variant-c"
                promptHint="We want to reduce software subscriptions and attract more local customers. Where should we start?"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default async function ExplorationPage({ params }) {
  const { variant } = await params;
  if (!VARIANT_META[variant]) {
    notFound();
  }

  const clients = getClients();
  const { services } = getPublicCatalog();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <div className="hero-ambient" aria-hidden="true">
        <div className="cursor-spotlight" data-spotlight=""></div>
        <canvas className="dust-canvas" data-dust-canvas=""></canvas>
      </div>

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
            <Link className="btn-nav" href="/contact" prefetch={false}>
              Let&apos;s talk
            </Link>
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

      <div
        className="mobile-sheet"
        id="mobile-nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        data-mobile-sheet=""
      >
        <PrimaryLinks mobile />
        <Link className="mobile-sheet-cta" href="/contact" prefetch={false} data-sheet-link="">
          Let&apos;s talk
        </Link>
      </div>

      <main id="main">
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

        <section className="hero" aria-labelledby="hero-heading" data-hero="">
          <div className="hero-grid">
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
                    <svg
                      className="btn-primary-arrow"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <use href="#pv-arrow-right" />
                    </svg>
                  </a>
                  <a className="btn-secondary" href="#work" data-secondary-cta="">
                    See our work
                  </a>
                </div>
              </div>

              <ul className="service-chips" aria-label="Primary business goals">
                <li>
                  <a className="service-chip" href="#goals" data-chip="browser">
                    Websites &amp; portals
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#work" data-chip="all">
                    Local SEO &amp; ads
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#ownership" data-chip="flow">
                    Custom CRM &amp; AI
                  </a>
                </li>
                <li>
                  <a className="service-chip" href="#packages" data-chip="phone">
                    Wallet &amp; mobile
                  </a>
                </li>
              </ul>
            </div>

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
                  <div
                    className="probo-canvas-mount"
                    data-probo-mount=""
                    aria-hidden="true"
                  ></div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <HeroSection />
        <ClientsStrip clients={clients} />

        {variant === 'a' ? <VariantASections services={services} /> : null}
        {variant === 'b' ? <VariantBSections /> : null}
        {variant === 'c' ? <VariantCSections services={services} /> : null}
      </main>

      <SiteFooter />
      <DeferredScrollSpy />
    </>
  );
}
