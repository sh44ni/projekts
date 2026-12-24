import Link from 'next/link';
import Container from '../../../../components/shared/Container';
import ProboCameo from '../../../../components/shared/ProboCameo';
import Reveal from '../../../../components/shared/Reveal';
import SubpageLayout from '../../../../components/shared/SubpageLayout';
import PackageCards from '../../../../components/ui/PackageCards';
import ProboContextTrigger from '../../../../components/ui/ProboContextTrigger';
import { ArrowRightIcon } from '../../../../components/work/WorkStaticPrimitives';
import InlineText from '../../../../lib/inline-text';
import {
  MONTHLY_PARTNERSHIP_BOUNDARIES,
  NEVER_LIST,
  PRICING_FAQS,
  PRICING_MODEL_COPY,
  PRICING_MODELS,
  SERVICE_PRICING,
} from '../../../../content/pricing';
import { getPublishedServices } from '../../../../content/services';
import { getPublicCatalog } from '../../../../lib/catalog-public';
import { getPageMeta } from '../../../../content/page-meta';
import { SITE } from '../../../../content/site';
import {
  buildBreadcrumbSchema,
  buildMetadata,
} from '../../../../lib/seo';

export const metadata = buildMetadata({
  title: 'Software Development Pricing & Plans | Projekts Vision',
  ogTitle: getPageMeta('/pricing')?.ogTitle,
  description:
    'Website & software development pricing: plans from $1,000 and $3,500, custom fixed quotes, and monthly SEO/care from $500/mo with 100% code ownership.',
  path: '/pricing',
  published: true,
});

const PRICING_COMPARISON_ROWS = [
  [
    'Best fit when',
    'Building a business website, custom software, web or mobile app, 6-week MVP, UI/UX, or Next.js SEO audit.',
    'Running ongoing technical SEO, Google & Meta Ads, AI tuning, or post-launch software care.',
  ],
  [
    'Scope definition',
    'Written milestones, deliverables, and exclusions locked before design or coding starts.',
    'Agreed monthly deliverables, priority queue, and clear reporting cadence.',
  ],
  [
    'Billing model',
    'Locked written fixed quote paid across completed staging milestones.',
    'Flat monthly plan with zero ticket surcharges or unlimited-work illusions.',
  ],
  [
    'Overrun risk',
    'Absorbed by Projekts Vision inside the agreed written scope.',
    'Capped at your flat monthly plan. Zero surprise hourly bills.',
  ],
  [
    'Mid-build changes',
    'Priced as a separate optional fixed add-on quote before work starts.',
    'Priorities adjust cleanly month to month inside your agreed monthly slice.',
  ],
  [
    'Code & ad custody',
    '100% Git repo, SQL schema, Figma, and Wallet keys upon final payment.',
    '100% Google Ads, Meta Business Manager, GA4, and Search Console custody.',
  ],
];

const QUOTE_STEPS = [
  {
    code: '01',
    title: 'Free senior scoping call',
    detail:
      'You map user roles, workflows, APIs, or search baselines directly with senior leads—never a junior sales script.',
  },
  {
    code: '02',
    title: '1-day written milestone plan',
    detail:
      'Within 1 business day, you receive a plain-English proposal separating Phase 1 essentials from optional Phase 2 ideas.',
  },
  {
    code: '03',
    title: 'Fixed price locked up front',
    detail:
      'Every milestone shows its exact deliverable and fixed price before design or coding begins, with zero hourly billing.',
  },
  {
    code: '04',
    title: 'Weekly staging & full handover',
    detail:
      'You test live staging links each week and take 100% custody of source code, schemas, and accounts upon completion.',
  },
];

const ILLUSTRATIVE_SERVICE_BANDS = {
  'nextjs-seo-audit': '$1,500–$3,500 (fixed audit)',
  'apple-google-wallet-development': '$6,000–$15,000 (+ optional care)',
  'product-design': '$4,000–$12,000',
  'ai-automation': '$8,000–$22,000 (+ optional care)',
  'mvp-development': '$12,000–$30,000',
  'web-application-development': '$12,000–$35,000',
  'custom-software-development': '$20,000–$60,000+',
  'mobile-app-development': '$18,000–$45,000',
  'search-engine-optimization': 'From $500/mo (flat monthly plan)',
  'paid-advertising': 'From $500/mo (media spend billed direct)',
};

export default function PricingPage() {
  const services = getPublishedServices();
  const { packages } = getPublicCatalog();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Pricing', href: '/pricing' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Software Development Pricing: Fixed Quotes & Monthly Plans',
    url: `${SITE.url}/pricing`,
    description:
      'Website & software development pricing: plans from $1,000 and $3,500, custom fixed quotes, and monthly SEO/care from $500/mo with 100% code ownership.',
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'Projekts Vision Software & Growth Packages',
      itemListElement: packages.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        description: pkg.bestFit,
        url: `${SITE.url}${pkg.ctaHref}`,
        ...(pkg.startingPriceMinor !== null
          ? {
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                minPrice: pkg.startingPriceMinor / 100,
                priceCurrency: pkg.currency,
                ...(pkg.billingUnit === 'month' ? { unitCode: 'MON' } : {}),
              },
            }
          : {}),
        itemOffered: {
          '@type': 'Service',
          name: pkg.name,
          description: pkg.bestFit,
          provider: { '@id': `${SITE.url}/#organization` },
        },
      })),
    },
  };

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/pricing')?.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Written commercial terms · Zero hourly billing</span>
            <h1 className="pv-subpage-h1">
              Software development pricing: fixed project quotes and monthly plans
            </h1>
            <p className="pv-subpage-lead">
              Every build starts with a written fixed quote or a flat monthly care plan. We never
              bill hourly rates or open-ended timesheets. You approve exact milestones in writing
              before work starts, and you own 100% of your code and accounts.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Weighing monthly SaaS tools against an owned build first? Explore our [planning tools hub](/tools), browse [industry workflow solutions](/solutions), or meet our [global senior team](/about) before modeling your [custom software TCO](/tools/custom-software-tco-calculator)." />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Request a fixed quote
              </Link>
              <Link className="btn-secondary" href="/tools/custom-software-tco-calculator">
                Run multi-subscription TCO calculator
              </Link>
              <ProboContextTrigger
                label="Ask Probo which option fits"
                contextType="pricing"
                contextId="pricing-hero"
                promptHint="Help me compare Business Launch, Business Growth, Custom Business Solutions, and Monthly Digital Partnership."
              />
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo reviewing milestone scope">
            <ProboCameo
              variant="process"
              sceneKey="strategize"
              width={250}
              height={200}
              caption="Written milestone scope delivered in 1 business day"
              priority
              mobileStatic
            />
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-packages-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Starting paths &amp; custom scopes
          </span>
          <h2 id="pricing-packages-heading" className="pv-subpage-h2">
            Packages, custom builds, and written fixed quotes
          </h2>
          <p className="pv-card-p--intro">
            Start with Business Launch (from $1,000 depending on initial scope) or Business Growth
            (from $3,500), add Monthly Digital Partnership care (from $500/mo), or request a Custom
            Business Solutions fixed quote for portals, CRMs, apps, and Wallet passes.
          </p>
          <PackageCards />
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-partnership-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Optional ongoing care
          </span>
          <h2 id="pricing-partnership-heading" className="pv-subpage-h2">
            Monthly Digital Partnership and ongoing growth terms
          </h2>
          <p className="pv-card-p--intro">
            After launch, keep your site fast with our optional Monthly Digital Partnership. You get
            an agreed monthly slice of senior SEO, paid ads, and software care on a flat fee. There
            are zero hourly bills and zero fake unlimited promises.
          </p>
          <div className="pv-two-col-cards">
            <article className="pv-surface-box pv-stack-md pv-stack-start">
              <span className="pv-work-bp-kicker">Covered in monthly care</span>
              <h3 className="pv-card-h pv-card-h--lg">
                Monthly deliverables and priority queue
              </h3>
              <ul className="pv-check-list pv-list-md">
                {MONTHLY_PARTNERSHIP_BOUNDARIES.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="pv-surface-box pv-stack-md pv-stack-start">
              <span className="pv-work-bp-kicker">Paid directly by you</span>
              <h3 className="pv-card-h pv-card-h--lg">
                Third-party pass-through costs kept separate
              </h3>
              <ul className="pv-check-list pv-list-md">
                {MONTHLY_PARTNERSHIP_BOUNDARIES.billedDirectly.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-models-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Two engagement models
          </span>
          <h2 id="pricing-models-heading" className="pv-subpage-h2">
            How our software development pricing models compare
          </h2>
          <div className="pv-two-col-cards">
            {PRICING_MODELS.map((model) => (
              <article key={model.id} className="pv-surface-box pv-stack-lg pv-stack-start">
                <span className="pv-work-bp-kicker">{model.badge}</span>
                <h3 className="pv-card-h pv-card-h--2xl">
                  {model.title}
                </h3>
                <p className="pv-card-p">
                  <strong className="pv-text-link">Used for:</strong> {model.usedFor}
                </p>
                <p className="pv-card-p">
                  <strong className="pv-text-link">How it works:</strong> {model.howItWorks}
                </p>
                <p className="pv-card-p">
                  <strong className="pv-text-link">Billing:</strong> {model.billing}
                </p>
                <ul className="pv-check-list pv-list-md">
                  {model.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pv-prose-table-wrap pv-mt-20">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Comparison factor</th>
                  <th>Project-based fixed quote</th>
                  <th>Flat monthly contract</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong className="pv-text-link">{row[0]}</strong>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/pricing-engagement-models.svg"
              alt="Software development pricing diagram comparing fixed milestone project quotes with flat monthly plans"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              How fixed milestone quotes, flat monthly plans, and hybrid AI or Wallet care work without hourly timesheets.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-service-map-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Service-by-service map
          </span>
          <h2 id="pricing-service-map-heading" className="pv-subpage-h2">
            Pricing model map across all 10 software and growth services
          </h2>
          <p className="pv-card-p--intro">
            Each card shows its billing model and an illustrative Phase 1 planning band (not a binding quote). Exact written fixed quotes follow a free scoping review.
          </p>
          <div className="pv-two-col-cards">
            {services.map((svc) => {
              const modelId = SERVICE_PRICING[svc.slug] || 'project';
              const modelCopy = PRICING_MODEL_COPY[modelId];
              const illustrativeBand = ILLUSTRATIVE_SERVICE_BANDS[svc.slug];
              return (
                <article key={svc.slug} className="pv-surface-box pv-stack-sm pv-stack-start">
                  <span className="pv-work-bp-kicker">{modelCopy.label}</span>
                  <h3 className="pv-card-h pv-card-h--md">
                    <Link href={`/services/${svc.slug}`} className="pv-inherit-link">
                      {svc.title}
                    </Link>
                  </h3>
                  {illustrativeBand ? (
                    <p className="pv-card-p pv-card-p--sm">
                      <strong className="pv-text-link">Illustrative Phase 1 planning band:</strong>{' '}
                      {illustrativeBand}
                    </p>
                  ) : null}
                  <p className="pv-card-p pv-card-p--sm">
                    {modelCopy.summary}
                  </p>
                  <Link className="pv-work-bp-link" href={`/services/${svc.slug}`}>
                    <span>Inspect {svc.title.toLowerCase()} scope</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-quote-flow-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Scope drivers &amp; milestones
          </span>
          <h2 id="pricing-quote-flow-heading" className="pv-subpage-h2">
            What drives a fixed software quote and how changes work
          </h2>
          <p className="pv-card-p--intro">
            <InlineText text="Real software cost tracks workflow complexity, not page count. A 15-stage CRM pipeline with SLA timers, bilingual EN/AR tax invoices in 3-decimal OMR, or auto-stamped Wallet passes takes more build work than a simple single-role portal. Read our [custom software cost breakdown guide](/blog/how-much-does-custom-software-development-cost) and [SaaS vs custom TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide) for examples." />
          </p>
          <div className="pv-two-col-cards">
            {QUOTE_STEPS.map((step) => (
              <article key={step.code} className="pv-surface-box pv-stack-sm">
                <span className="pv-work-bp-kicker">Step {step.code}</span>
                <h3 className="pv-card-h pv-card-h--md">{step.title}</h3>
                <p className="pv-card-p">{step.detail}</p>
              </article>
            ))}
          </div>

          <figure className="pv-cs-figure pv-mt-20">
            <div className="pv-work-shot-wrap">
              <img
                src="/pricing/scope-milestone-plate.webp"
                alt="Written software scope and milestone schedule plate showing fixed-quote deliverables and staging sign-off gates"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="pv-work-shot-img"
              />
            </div>
            <figcaption className="pv-cs-figcaption">
              Written milestone scope format separating Phase 1 launch deliverables, weekly staging checks, and optional Phase 2 additions before coding begins.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-proof-builds-heading">
          <h2 id="pricing-proof-builds-heading" className="pv-subpage-h2">
            Real systems shipped under written fixed milestone scopes
          </h2>
          <p className="pv-card-p--intro">
            Every custom quote maps directly to working software modules verified on staging before milestone sign-off.
          </p>
          <div className="pv-three-col-cards">
            <figure className="pv-cs-figure">
              <div className="pv-work-shot-wrap">
                <img
                  src="/case-studies/glitz/storefront-hero.webp"
                  alt="Glitz & Glamour Studio Next.js storefront and Wallet loyalty platform"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="pv-work-shot-img"
                />
              </div>
              <figcaption className="pv-cs-figcaption">
                Glitz &amp; Glamour Studio storefront, auto-stamped Wallet passes, and EN/ES booking flow in San Marcos.
              </figcaption>
            </figure>

            <figure className="pv-cs-figure">
              <div className="pv-work-shot-wrap">
                <img
                  src="/case-studies/riseup/crm-pipeline-kanban.webp"
                  alt="Rise Up Roofing 15-stage CRM pipeline and job workflow board"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="pv-work-shot-img"
                />
              </div>
              <figcaption className="pv-cs-figcaption">
                Rise Up Roofing 15-stage CRM pipeline, inspection tracking, and field estimation portal.
              </figcaption>
            </figure>

            <figure className="pv-cs-figure">
              <div className="pv-work-shot-wrap">
                <img
                  src="/case-studies/telal/contracts-bilingual-wizard.webp"
                  alt="Telal Al-Bidaya bilingual English and Arabic leasing contract wizard"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="pv-work-shot-img"
                />
              </div>
              <figcaption className="pv-cs-figcaption">
                Telal Al-Bidaya bilingual English and Arabic leasing contract wizard and property operations ledger.
              </figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-no-hourly-heading">
          <div className="pv-two-col-cards">
            <article className="pv-surface-box pv-stack-lg pv-stack-start">
              <span className="pv-work-bp-kicker">Ownership &amp; direct vendor billing</span>
              <h2 id="pricing-no-hourly-heading" className="pv-subpage-h2 pv-m-0">
                Code custody, ad spend billing &amp; what we never charge
              </h2>
              <p className="pv-card-p">
                <InlineText text="Hourly billing rewards slow work and leaves buyers guessing the final cost. When we quote a fixed project price—as when replacing loyalty SaaS fees in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio)—you know exact deliverables up front. You also get 100% source code ownership on final payment." />
              </p>
              <p className="pv-card-p">
                Vendor accounts stay in your name too. Your company holds its own{' '}
                <a
                  href="https://developer.apple.com/programs/"
                  target="_blank"
                  rel="noopener"
                  className="pv-inline-link"
                >
                  Apple Developer Program membership ($99/yr)
                </a>{' '}
                for PassKit signing keys. You also pay ad spend directly inside your own{' '}
                <a
                  href="https://support.google.com/google-ads/answer/1704418"
                  target="_blank"
                  rel="noopener"
                  className="pv-inline-link"
                >
                  Google Ads billing profile
                </a>{' '}
                and Meta Business Manager, with zero agency markup.
              </p>
            </article>

            <div className="pv-stack-2xl pv-stack-start">
              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">Hard policy</span>
                <h3 className="pv-card-h pv-card-h--lg">
                  What we never charge
                </h3>
                <ul className="pv-check-list pv-list-md">
                  {NEVER_LIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">Mid-project updates</span>
                <h3 className="pv-card-h pv-card-h--lg">
                  How new requests are handled
                </h3>
                <p className="pv-card-p">
                  If your team asks for a new API or module after signing a fixed quote, we price that addition in a separate written add-on quote first. Your original milestone schedule and budget stay untouched.
                </p>
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" className="pv-subpage-h2">
            Frequently asked questions
          </h2>
          <div className="pv-faq-grid">
            {PRICING_FAQS.map((faq, idx) => (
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

        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="pricing-cta-heading">
          <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
            <div className="pv-stack-lg pv-max-58">
              <h2 id="pricing-cta-heading" className="pv-subpage-h2 pv-m-0">
                Request a written software quote or monthly growth plan
              </h2>
              <p className="pv-card-p">
                Send your goals or live URL and a senior lead will reply within 1 business day with a clear milestone scope and fixed price.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Get a fixed quote
                </Link>
                <Link className="btn-secondary" href="/services">
                  Compare all 10 services
                </Link>
                <ProboContextTrigger
                  label="Review scope with Probo"
                  contextType="pricing"
                  contextId="pricing-cta"
                  promptHint="Walk me through fixed milestone quotes vs Monthly Digital Partnership for my business."
                />
              </div>
            </div>
            <ProboCameo
              variant="contact"
              sceneKey="software"
              width={180}
              height={180}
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
