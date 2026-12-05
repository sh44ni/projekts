import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import ProboCameo from '../../../../components/shared/ProboCameo';
import Reveal from '../../../../components/shared/Reveal';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import ProboContextTrigger from '../../../../components/ui/ProboContextTrigger';
import { ArrowRightIcon } from '../../../../components/work/WorkStaticPrimitives';
import InlineText from '../../../../lib/inline-text';
import { getPublicCatalog } from '../../../../lib/catalog-public';
import { getPublishedServices } from '../../../../content/services';
import { getPageMeta } from '../../../../content/page-meta';
import { FAQ_ITEMS } from '../../../../content/faq';
import {
  PRICING_MODEL_COPY,
  PRICING_MODELS,
  SERVICE_PRICING,
} from '../../../../content/pricing';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildMetadata,
} from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Software Development Services | Projekts Vision',
  ogTitle: getPageMeta('/services')?.ogTitle,
  description:
    'Compare 10 business software, website, AI automation, Wallet loyalty, and local SEO services—fixed quotes, monthly care, and 100% code ownership.',
  path: '/services',
  published: true,
});

const GOAL_HEADINGS = {
  'get-online': {
    kicker: 'Goal 01 · Get online',
    title: 'Websites, customer portals & first product launches',
  },
  'grow-online': {
    kicker: 'Goal 02 · Grow online',
    title: 'Local SEO, search audits & tracked paid advertising',
  },
  'work-smarter': {
    kicker: 'Goal 03 · Work smarter',
    title: 'Custom business systems, mobile apps & AI automation',
  },
  'own-more-spend-less': {
    kicker: 'Goal 04 · Own more & spend less',
    title: 'Replace recurring software fees with tools you own',
  },
};

const COMPARISON_ROWS = [
  [
    '[Custom business software development](/services/custom-software-development).',
    'Replacing fragile sheets, manual quotes, or split CRMs and ERPs.',
    'Fixed project quote.',
    'Source code, database tables, and tests.',
  ],
  [
    '[Web application & portal development](/services/web-application-development).',
    'Booking platforms, contract wizards, and self-service client portals.',
    'Fixed project quote.',
    'Web app, user logins, and database.',
  ],
  [
    '[Custom mobile app development](/services/mobile-app-development).',
    'iOS and Android member or field apps sharing one backend.',
    'Fixed project quote.',
    'Signed App Store and Play builds plus repo.',
  ],
  [
    '[MVP & startup software development](/services/mvp-development).',
    'Launching a focused first product in ~6 weeks on clean owned code.',
    'Fixed project quote.',
    'Live web or mobile V1 and clean repo.',
  ],
  [
    '[Product design (UI/UX)](/services/product-design).',
    'Mapping user flows, mobile steps, and Figma prototypes before code.',
    'Fixed project quote.',
    'Clickable Figma prototype and UI kit.',
  ],
  [
    '[Apple & Google Wallet development](/services/apple-google-wallet-development).',
    'Auto-stamped lock-screen loyalty cards tied to visits or POS.',
    'Fixed build + optional care.',
    'Apple and Google Wallet pass code and ledger.',
  ],
  [
    '[Business & AI workflow automation](/services/ai-automation).',
    'Booking concierges, PDF intake, and proposal helpers with staff takeover.',
    'Fixed build + optional care.',
    'Checked intake flows and staff takeover desk.',
  ],
  [
    '[Local & small business SEO services](/services/search-engine-optimization).',
    'Attracting local and organic enquiries across service and city pages.',
    'Flat monthly plan.',
    'Local search structure, code fixes, and GSC reports.',
  ],
  [
    '[Next.js SEO audit & technical SEO](/services/nextjs-seo-audit).',
    'Fixing streamed hidden blocks, canonical bugs, sitemaps, and speed.',
    'Fixed project quote.',
    'Code audit report and merged PR fixes.',
  ],
  [
    '[PPC management — Google & Meta Ads](/services/paid-advertising).',
    'Capturing search and social leads inside ad accounts you own.',
    'Flat monthly plan.',
    'Owned ad accounts, landing pages, and tracking.',
  ],
];

export default function ServicesHubPage() {
  const services = getPublishedServices();
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
  const { goals, services: catalogServices } = getPublicCatalog();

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
            <span className="pv-eyebrow">Four buyer goals · Ten services · Est. 2021</span>
            <h1 className="pv-subpage-h1">
              Software, websites, AI &amp; local SEO built around your business goals
            </h1>
            <p className="pv-subpage-lead">
              Start with the business outcome you want most—getting online, growing local demand,
              simplifying daily work, or replacing recurring software fees. New builds ship on
              written fixed project quotes, ongoing SEO and ads run on flat monthly plans, and you
              own 100% of your code.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Looking for industry workflows right away? Browse our [13 business software solutions](/solutions), read our [practical cost and tech guides](/blog), explore our [planning tools hub](/tools) ([custom software TCO calculator](/tools/custom-software-tco-calculator)), or meet our [global engineering and growth team](/about)." />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Scope your project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                Fixed quotes &amp; monthly plans
              </Link>
              <ProboContextTrigger
                label="Not sure what you need? Ask Probo"
                contextType="services"
                contextId="services-hub-hero"
                promptHint="Help me pick which service matches my business goal right now."
              />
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

        {goals.map((goal) => {
          const headingMeta = GOAL_HEADINGS[goal.id] || {
            kicker: goal.title,
            title: goal.title,
          };
          const goalServices = catalogServices.filter((svc) => svc.goals[0] === goal.id);
          return (
            <Reveal
              key={goal.id}
              as="section"
              className="pv-subpage-band"
              aria-labelledby={`svc-goal-${goal.id}`}
            >
              <span className="pv-work-bp-kicker pv-kicker-mb-8">
                {headingMeta.kicker}
              </span>
              <h2 id={`svc-goal-${goal.id}`} className="pv-subpage-h2">
                {headingMeta.title}
              </h2>
              <p className="pv-card-p--subwide">
                {goal.summary}
              </p>

              <div className="pv-two-col-cards">
                {goalServices.map((catalogSvc) => {
                  const svc = bySlug[catalogSvc.id];
                  const modelId = SERVICE_PRICING[catalogSvc.id] || 'project';
                  const modelCopy = PRICING_MODEL_COPY[modelId];
                  return (
                    <article key={catalogSvc.id} className="pv-surface-box pv-stack-md pv-stack-start">
                      <div className="pv-work-shot-wrap">
                        <img
                          src={`/services/${svc?.slug || catalogSvc.id}.webp`}
                          alt={svc?.heroScene?.alt || `${catalogSvc.buyerTitle} preview`}
                          width={600}
                          height={375}
                          loading="lazy"
                          decoding="async"
                          className="pv-work-shot-img"
                        />
                      </div>
                      <div className="pv-banner-row">
                        <span className="pv-work-bp-kicker">{modelCopy.label}</span>
                        {svc?.tags?.length ? (
                          <div className="pv-work-tags">
                            {svc.tags.slice(0, 2).map((tag) => (
                              <span key={tag} className="pv-work-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <h3 className="pv-card-h pv-card-h--lg">
                        <Link href={catalogSvc.route} className="pv-inherit-link">
                          {catalogSvc.buyerTitle}
                        </Link>
                      </h3>
                      <p className="pv-work-bp-kicker pv-m-0">{catalogSvc.specialistTitle}.</p>
                      <p className="pv-card-p pv-card-p--md">
                        {catalogSvc.buyerSummary}
                      </p>
                      <Link className="pv-work-bp-link" href={catalogSvc.route}>
                        <span>{catalogSvc.ctaLabel} — {catalogSvc.specialistTitle}</span>
                        <ArrowRightIcon />
                      </Link>
                    </article>
                  );
                })}

                {goal.id === 'own-more-spend-less' ? (
                  <article className="pv-surface-box pv-stack-md pv-stack-start">
                    <span className="pv-work-bp-kicker">Free planning tools</span>
                    <h3 className="pv-card-h pv-card-h--lg">
                      <Link href="/tools/custom-software-tco-calculator" className="pv-inherit-link">
                        Compare software ownership vs subscriptions
                      </Link>
                    </h3>
                    <p className="pv-card-p pv-card-p--md">
                      Test 12-to-60 month subscription totals against an owned custom build or
                      Wallet pass system with zero email gate.
                    </p>
                    <div className="pv-stack-sm">
                      <Link className="pv-work-bp-link" href="/tools/custom-software-tco-calculator">
                        <span>Open custom software TCO calculator</span>
                        <ArrowRightIcon />
                      </Link>
                      <Link className="pv-work-bp-link" href="/tools/wallet-loyalty-cost-calculator">
                        <span>Open Wallet loyalty cost calculator</span>
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </article>
                ) : null}
              </div>
            </Reveal>
          );
        })}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-probo-helper-heading">
          <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
            <div className="pv-stack-sm pv-max-60">
              <span className="pv-work-bp-kicker">Quick fit check</span>
              <h2 id="svc-probo-helper-heading" className="pv-subpage-h2 pv-m-0">
                Not sure which service fits your team best?
              </h2>
              <p className="pv-card-p">
                Tell Probo what slows your business down today, such as manual spreadsheets, low local
                calls, or high monthly software bills. You get plain-English advice and a clear
                starting path across our four buyer goals before requesting a fixed quote or call.
              </p>
            </div>
            <ProboContextTrigger
              label="Not sure what you need? Ask Probo"
              contextType="services"
              contextId="services-hub-helper"
              promptHint="I am not sure which service I need yet. Ask me about my business goal and suggest the right starting path."
            />
          </div>
        </Reveal>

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
            <p className="pv-card-p pv-card-p--wide">
              New websites, web portals, mobile apps, and custom CRMs ship under written fixed milestone quotes with full Git repo and database handover on final payment. Once your system is live, you can run it independently on your own cloud accounts or add flat-monthly local SEO, Google and Meta ads, or site care with zero lock-in.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              Before any work starts, we check your current URLs, hosting setup, and daily spreadsheet steps so you never pay for unneeded rebuilds. If your existing site already converts well, a focused Next.js SEO fix or small API bridge often pays back faster than replacing the whole stack. You talk straight with the four senior leads who design, code, and test your platform from day one.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              That direct model keeps delivery honest and fast across websites, custom CRMs, mobile apps, Wallet passes, and local search growth. You get weekly live test links, clean SQL schemas, and written scope checks instead of vague status decks. When the final milestone clears, every repo, cloud key, and ad account stays in your own company name with no recurring seat rent.
            </p>
            <p className="pv-card-p pv-card-p--wide">
              Use our free planning tools or book a short scope call to test build-versus-SaaS math before you commit. You will leave with clear options, plain pricing, and a step-by-step plan you can check with your team.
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
                <ProboContextTrigger
                  label="Ask Probo which service fits"
                  contextType="services"
                  contextId="services-hub-cta"
                  promptHint="Help me decide which service to start with based on my goals."
                />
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
