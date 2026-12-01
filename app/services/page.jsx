import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import { ArrowRightIcon } from '../../components/work/WorkStaticPrimitives';
import InlineText from '../../lib/inline-text';
import { getPublishedServices } from '../../content/services';
import { getPageMeta } from '../../content/page-meta';
import { FAQ_ITEMS } from '../../content/faq';
import {
  PRICING_MODEL_COPY,
  PRICING_MODELS,
  SERVICE_PRICING,
} from '../../content/pricing';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildMetadata,
} from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Software Development Services | Projekts Vision',
  ogTitle: getPageMeta('/services')?.ogTitle,
  description:
    'Explore 10 software development services, AI automation, Wallet passes, Next.js SEO audits, and paid ads—shipped with fixed quotes and code ownership.',
  path: '/services',
  published: true,
});

const SERVICE_GROUPS = [
  {
    id: 'build',
    kicker: '01 · Build',
    title: 'Product design, custom software, mobile & Wallet pass builds',
    summary:
      'You get owned [custom software platforms](/services/custom-software-development), [Next.js web portals](/services/web-application-development), [Expo iOS and Android apps](/services/mobile-app-development), [six-week startup MVPs](/services/mvp-development), [clickable Figma UI systems](/services/product-design), and [Apple & Google Wallet loyalty passes](/services/apple-google-wallet-development) under written fixed project quotes.',
    slugs: [
      'custom-software-development',
      'web-application-development',
      'mobile-app-development',
      'mvp-development',
      'product-design',
      'apple-google-wallet-development',
    ],
  },
  {
    id: 'automate',
    kicker: '02 · Automate',
    title: 'AI workflow automation with schema checks & staff takeover',
    summary:
      'Replace manual intake, booking chats, and proposal drafting with [guarded AI automation](/services/ai-automation). Every tool call checks strict schemas and gives your staff one-click human takeover—proven in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio).',
    slugs: ['ai-automation'],
  },
  {
    id: 'grow',
    kicker: '03 · Grow',
    title: 'Technical SEO, Next.js audits & conversion-tracked paid ads',
    summary:
      'Pair clean server-rendered HTML with ongoing [technical SEO](/services/search-engine-optimization), code-level [Next.js SEO audits & fixes](/services/nextjs-seo-audit), and [Google Ads & Meta Ads management](/services/paid-advertising) wired to GA4 and Conversions API.',
    slugs: ['search-engine-optimization', 'nextjs-seo-audit', 'paid-advertising'],
  },
];

const COMPARISON_ROWS = [
  [
    '[Custom software development](/services/custom-software-development).',
    'Replacing fragile sheets, manual quotes, or split CRMs and ERPs.',
    'Fixed project quote.',
    'Source repo, SQL schemas, APIs & tests.',
  ],
  [
    '[Web application development](/services/web-application-development).',
    'Booking portals, contract wizards, and role-gated web dashboards.',
    'Fixed project quote.',
    'Next.js app, RBAC API & database.',
  ],
  [
    '[Mobile app development](/services/mobile-app-development).',
    'iOS and Android member apps sharing one backend API.',
    'Fixed project quote.',
    'Signed App Store & Play builds + repo.',
  ],
  [
    '[MVP development for startups](/services/mvp-development).',
    'Testing a core product loop in ~6 weeks on clean owned code.',
    'Fixed project quote.',
    'Live web or mobile MVP & clean repo.',
  ],
  [
    '[Product design (UI/UX)](/services/product-design).',
    'Mapping user flows, edge states, and Figma kits before code.',
    'Fixed project quote.',
    'Clickable Figma prototype & UI tokens.',
  ],
  [
    '[Apple & Google Wallet development](/services/apple-google-wallet-development).',
    'Issuing auto-stamped lock-screen loyalty cards tied to bookings.',
    'Fixed build + optional care.',
    'PassKit & Google Wallet issuer code.',
  ],
  [
    '[AI automation](/services/ai-automation).',
    'Vision intake, live slot concierges, and AI proposal tools.',
    'Fixed build + optional care.',
    'Schema-checked pipeline & takeover UI.',
  ],
  [
    '[Search Engine Optimization (SEO)](/services/search-engine-optimization).',
    'Growing search clicks across service, city, and guide pages.',
    'Flat monthly contract.',
    'SSR fixes, schema & Search Console reports.',
  ],
  [
    '[Next.js SEO audit & implementation](/services/nextjs-seo-audit).',
    'Fixing streamed hidden divs, canonical bugs, sitemaps, and CWV.',
    'Fixed project quote.',
    'Code audit report & merged PR fixes.',
  ],
  [
    '[Paid Advertising — Google & Meta Ads](/services/paid-advertising).',
    'Capturing search and social leads with server-side CAPI.',
    'Flat monthly contract.',
    'Owned ad accounts, landing UX & tracking.',
  ],
];

export default function ServicesHubPage() {
  const services = getPublishedServices();
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ];

  const hubFaqs = FAQ_ITEMS.filter((item) =>
    [
      'combine-services',
      'work-with-existing-website',
      'scope-and-pricing',
      'hourly-billing',
      'code-and-ip-ownership',
      'post-launch-support',
    ].includes(item.id)
  );

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const itemListSchema = buildItemListSchema({
    name: 'Projekts Vision Software Development, AI & Growth Services',
    url: '/services',
    items: services.map((s) => ({ name: s.title, url: `/services/${s.slug}` })),
  });
  const faqSchema = buildFaqSchema(hubFaqs);

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/services')?.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Ten integrated capabilities · Est. 2021</span>
            <h1 className="pv-subpage-h1">
              Software development services, AI automation &amp; search growth
            </h1>
            <p className="pv-subpage-lead">
              Projekts Vision delivers 10 integrated software development services, AI workflow automations, and search growth tracks from one senior team. New software builds ship on written fixed project quotes, ongoing SEO and ads run on flat monthly plans, and you own 100% of your code.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Looking for vertical blueprints by industry? Browse our [industry & workflow solutions](/solutions) or estimate 24-month budgets inside the [custom software TCO calculator](/tools/custom-software-tco-calculator)." />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Scope your project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                Fixed quotes &amp; monthly plans
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                Inspect case studies
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo introducing Projekts Vision services">
            <ProboCameo
              variant="process"
              sceneKey="create"
              width={250}
              height={200}
              caption="Design, code, Wallet loyalty, AI & search under one roof"
              priority
              mobileStatic
            />
          </aside>
        </header>

        {SERVICE_GROUPS.map((group) => {
          const groupServices = group.slugs.map((slug) => bySlug[slug]).filter(Boolean);
          return (
            <Reveal
              key={group.id}
              as="section"
              className="pv-subpage-band"
              aria-labelledby={`svc-group-${group.id}`}
            >
              <span className="pv-work-bp-kicker pv-kicker-mb-8">
                {group.kicker}
              </span>
              <h2 id={`svc-group-${group.id}`} className="pv-subpage-h2">
                {group.title}
              </h2>
              <p className="pv-card-p--subwide">
                <InlineText text={group.summary} />
              </p>

              <div className="pv-two-col-cards">
                {groupServices.map((svc) => {
                  const modelId = SERVICE_PRICING[svc.slug] || 'project';
                  const modelCopy = PRICING_MODEL_COPY[modelId];
                  return (
                    <article key={svc.slug} className="pv-surface-box pv-stack-md pv-stack-start">
                      <div className="pv-banner-row">
                        <span className="pv-work-bp-kicker">{modelCopy.label}</span>
                        <div className="pv-work-tags">
                          {svc.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="pv-work-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <h3 className="pv-card-h pv-card-h--lg">
                        <Link href={`/services/${svc.slug}`} className="pv-inherit-link">
                          {svc.title}
                        </Link>
                      </h3>
                      <p className="pv-card-p pv-card-p--md">
                        {svc.shortLine}
                      </p>
                      <Link className="pv-work-bp-link" href={`/services/${svc.slug}`}>
                        <span>Explore {svc.title.toLowerCase()}</span>
                        <ArrowRightIcon />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          );
        })}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-compare-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Scope &amp; handover matrix
          </span>
          <h2 id="svc-compare-heading" className="pv-subpage-h2">
            Compare our 10 software development services and growth tracks
          </h2>
          <div className="pv-prose-table-wrap">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Service track</th>
                  <th>Best fit when</th>
                  <th>Pricing model</th>
                  <th>Core client handover</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong className="pv-text-link">
                        <InlineText text={row[0]} />
                      </strong>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-proof-heading">
          <div className="pv-surface-box pv-stack-lg">
            <span className="pv-work-bp-kicker">Verified production footprint</span>
            <h2 id="svc-proof-heading" className="pv-subpage-h2 pv-m-0">
              How software, AI &amp; search services connect in live client builds
            </h2>
            <p className="pv-card-p pv-card-p--wide">
              Most buyers call us when rented apps and split agencies slow daily work down. For{' '}
              <Link href="/case-studies/glitz-and-glamour-studio" className="pv-inline-link">
                Glitz &amp; Glamour Studio
              </Link>{' '}
              in San Marcos, CA (Suite 101), we built one Next.js 16 and PostgreSQL system. It replaced paid loyalty SaaS tools with auto-stamped Apple PassKit and{' '}
              <a
                href="https://developers.google.com/wallet"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google Wallet API
              </a>{' '}
              cards. It also shipped a 7-stage (29-step) EN/ES contract wizard with 23 initial checks and Kitty 2.0 vision AI with staff takeover. As of Dec 1, 2026, Search Console reached 266 clicks and 11,851 impressions over 90 days, with 64 of 69 sitemap URLs indexed.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              Six more systems run live across California, Oman, and Pakistan. Rise Up Roofing (`riseuprac.com`) pairs a 5-macro / 15-Kanban stage CRM and AI Proposal Studio with 81 pages built to{' '}
              <a
                href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics"
                target="_blank"
                rel="noopener"
                className="pv-inline-link"
              >
                Google JS SEO rules
              </a>{' '}
              (68 clicks and 24,081 impressions as of Oct 11, 2026). Telal Al-Bidaya v2 runs an EN/AR RTL property ERP on SQLite WAL with 3-decimal OMR ledgers, 5% Oman VAT tax invoices, and Puppeteer PDF contracts. We also built Al Ghawali Manpower (`alghawalimanpower.com`), Himalaya Security (`himalayasecurity.com`), Think On Trip (`thinkontrip.com`), and Opulique Oman (`opuliqueoman.com`). Browse{' '}
              <Link href="/case-studies" className="pv-inline-link">
                all case studies
              </Link>{' '}
              or explore <Link href="/solutions/salon-loyalty-software" className="pv-inline-link">salon loyalty</Link>,{' '}
              <Link href="/solutions/roofing-construction-crm" className="pv-inline-link">roofing CRMs</Link>, and{' '}
              <Link href="/solutions/property-management-erp" className="pv-inline-link">property ERPs</Link>.
            </p>

            <figure className="pv-prose-figure pv-mt-12">
              <img
                src="/case-studies/glitz/loyalty-wallet-pass.webp"
                alt="Glitz & Glamour digital loyalty card built with our software development services and Wallet APIs"
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Live Glitz &amp; Glamour Studio member loyalty card (`glitzandglamours.com/card`) synced with Apple Wallet, Google Wallet, and booking completion events.
              </figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-pricing-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Written commercial models
          </span>
          <h2 id="svc-pricing-heading" className="pv-subpage-h2">
            Fixed project quotes &amp; monthly plans across every service
          </h2>
          <div className="pv-two-col-cards">
            {PRICING_MODELS.map((model) => (
              <article key={model.id} className="pv-surface-box pv-stack-sm">
                <span className="pv-work-bp-kicker">{model.badge}</span>
                <h3 className="pv-card-h pv-card-h--lg">{model.title}</h3>
                <p className="pv-card-p">{model.usedFor}</p>
                <Link className="pv-work-bp-link" href="/pricing">
                  <span>Compare {model.id === 'project' ? 'fixed project quotes' : 'flat monthly plans'}</span>
                  <ArrowRightIcon />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-hub-faq-heading">
          <h2 id="svc-hub-faq-heading" className="pv-subpage-h2">
            Frequently asked questions
          </h2>
          <div className="pv-faq-grid">
            {hubFaqs.map((faq, idx) => (
              <details key={faq.id} className="pv-faq-card pv-faq-details" open={idx === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pv-faq-details-body">
                  <div className="pv-faq-details-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="svc-hub-cta-heading">
          <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
            <div className="pv-stack-md pv-max-60">
              <h2 id="svc-hub-cta-heading" className="pv-subpage-h2 pv-m-0">
                Scope the right software or growth service for your team
              </h2>
              <p className="pv-card-p">
                Share what you want to launch or fix and a senior lead will reply within 1 business day with a clear Phase 1 recommendation.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Scope your project
                </Link>
                <Link className="btn-secondary" href="/solutions">
                  Browse industry solutions
                </Link>
              </div>
            </div>
            <ProboCameo
              variant="contact"
              sceneKey="listen"
              width={180}
              height={164}
              caption="Senior scope review"
              className="pv-cameo-auto"
              mobileStatic
            />
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
