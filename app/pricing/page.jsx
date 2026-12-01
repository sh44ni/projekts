import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import { ArrowRightIcon } from '../../components/work/WorkStaticPrimitives';
import InlineText from '../../lib/inline-text';
import {
  NEVER_LIST,
  PRICING_CANONICAL_LONG,
  PRICING_FAQS,
  PRICING_MODEL_COPY,
  PRICING_MODELS,
  SERVICE_PRICING,
} from '../../content/pricing';
import { getPublishedServices } from '../../content/services';
import { getPageMeta } from '../../content/page-meta';
import { SITE } from '../../content/site';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
} from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing: Project Quotes & Monthly Plans | Projekts Vision',
  description:
    'Fixed project quotes for new software builds and monthly contracts for ongoing SEO, ads, and product care—scoped in writing with zero hourly billing.',
  path: '/pricing',
  published: true,
});

const PRICING_COMPARISON_ROWS = [
  ['Best fit when', 'Building new software, web apps, mobile apps, MVPs, UI/UX, or AI workflows', 'Running ongoing technical SEO, Google & Meta Ads, AI monitoring, or software care'],
  ['Scope definition', 'Itemized written milestones locked before design or coding begins', 'Agreed recurring deliverables, reporting cadence, and monthly priorities'],
  ['Billing structure', 'Fixed total project price paid across completed staging milestones', 'Predictable flat monthly contract fee'],
  ['Hourly timesheets', 'None — zero per-hour billing or open-ended T&M', 'None — zero per-hour billing or ticket surcharges'],
  ['Mid-stream changes', 'Isolated into a separate written add-on quote for approval first', 'Priorities adjust smoothly month-to-month within agreed scope'],
  ['Code & account custody', '100% repo, database, Figma, and Wallet ownership upon final payment', '100% Google Ads, Meta Business Manager, GA4 & codebase ownership'],
];

const QUOTE_STEPS = [
  {
    code: '01',
    title: 'Focused discovery call',
    detail:
      'We map user roles, workflows, external integrations, or search and campaign baselines with senior engineers—not junior sales reps.',
  },
  {
    code: '02',
    title: 'Written milestone scope',
    detail:
      'Within 1 business day, you receive a plain-English scope separating Phase 1 essentials from optional later phases.',
  },
  {
    code: '03',
    title: 'Fixed price agreed up front',
    detail:
      'Every milestone carries an agreed deliverable and fixed cost before a line of code or design is started—zero hourly billing.',
  },
  {
    code: '04',
    title: 'Staging reviews & handover',
    detail:
      'You test real builds on staging throughout delivery and receive full repository, schema, and account ownership upon completion.',
  },
];

export default function PricingPage() {
  const services = getPublishedServices();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Pricing', href: '/pricing' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFaqSchema(PRICING_FAQS);
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Pricing: Project Quotes & Monthly Plans',
    url: `${SITE.url}/pricing`,
    description:
      'How Projekts Vision prices software, web and mobile builds, AI automation, SEO, and paid ads using fixed project quotes and monthly contracts.',
    isPartOf: { '@id': `${SITE.url}/#website` },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Transparent pricing policy</span>
            <h1 className="pv-subpage-h1">
              How our pricing works: fixed project quotes and monthly plans
            </h1>
            <p className="pv-subpage-lead">{PRICING_CANONICAL_LONG}</p>
            <p className="pv-subpage-intro">
              We do not bill hourly, track timesheets, or lock clients into open-ended time-and-materials contracts. New software, web, mobile, design, and MVP builds use a fixed project price; ongoing SEO, paid ads, and product care run on a monthly contract.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Get a fixed quote
              </Link>
              <Link className="btn-secondary" href="/services">
                Explore services
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo reviewing milestone scope">
            <ProboCameo
              variant="process"
              sceneKey="strategize"
              width={250}
              height={200}
              caption="Written milestone scope delivered within 1 business day"
              priority
              mobileStatic
            />
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-models-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Two engagement models
          </span>
          <h2 id="pricing-models-heading" className="pv-subpage-h2">
            Fixed project quotes vs. monthly contracts
          </h2>
          <div className="pv-two-col-cards">
            {PRICING_MODELS.map((model) => (
              <article key={model.id} className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
                <span className="pv-work-bp-kicker">{model.badge}</span>
                <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>
                  {model.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--text)' }}>Used for:</strong> {model.usedFor}
                </p>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--text)' }}>How it works:</strong> {model.howItWorks}
                </p>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--text)' }}>Billing:</strong> {model.billing}
                </p>
                <ul className="pv-check-list" style={{ fontSize: '0.92rem' }}>
                  {model.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="pv-prose-table-wrap" style={{ marginTop: '24px' }}>
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Comparison dimension</th>
                  <th>Project-based fixed quote</th>
                  <th>Monthly contract</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong style={{ color: 'var(--text)' }}>{row[0]}</strong>
                    </td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-service-map-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Service-by-service breakdown
          </span>
          <h2 id="pricing-service-map-heading" className="pv-subpage-h2">
            Which pricing model fits your work
          </h2>
          <div className="pv-two-col-cards">
            {services.map((svc) => {
              const modelId = SERVICE_PRICING[svc.slug] || 'project';
              const modelCopy = PRICING_MODEL_COPY[modelId];
              return (
                <article key={svc.slug} className="pv-surface-box" style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
                  <span className="pv-work-bp-kicker">{modelCopy.label}</span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>
                    <Link href={`/services/${svc.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {svc.title}
                    </Link>
                  </h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.56 }}>
                    {modelCopy.summary}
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

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-quote-flow-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            From idea to fixed proposal
          </span>
          <h2 id="pricing-quote-flow-heading" className="pv-subpage-h2">
            How a fixed project quote is built
          </h2>
          <div className="pv-two-col-cards">
            {QUOTE_STEPS.map((step) => (
              <article key={step.code} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                <span className="pv-work-bp-kicker">Step {step.code}</span>
                <h3 style={{ margin: 0, fontSize: '1.12rem', color: 'var(--text)' }}>{step.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>{step.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-no-hourly-heading">
          <div className="pv-two-col-cards">
            <article className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
              <span className="pv-work-bp-kicker">Why we work this way</span>
              <h2 id="pricing-no-hourly-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                Why we don&rsquo;t bill by the hour
              </h2>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65 }}>
                <InlineText text="Hourly billing rewards slow execution and leaves buyers guessing what the final invoice will be. When we quote a fixed project price—whether for [custom software development](/services/custom-software-development), a modular portal like [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), or an MVP—you know the exact cost and deliverable list before engineering begins. Read our [software cost breakdown guide](/blog/how-much-does-custom-software-development-cost) for what drives scope." />
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65 }}>
                <InlineText text="For ongoing [technical SEO](/services/search-engine-optimization), [Google & Meta Ads management](/services/paid-advertising), and post-launch software care, a monthly contract keeps priorities flexible without turning every email or fix into a timesheet line item." />
              </p>
            </article>

            <div style={{ display: 'grid', gap: '18px', alignContent: 'start' }}>
              <article className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
                <span className="pv-work-bp-kicker">Hard policy</span>
                <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
                  What we never do
                </h3>
                <ul className="pv-check-list" style={{ fontSize: '0.94rem' }}>
                  {NEVER_LIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
                <span className="pv-work-bp-kicker">Mid-project updates</span>
                <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
                  Changes and new requests
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                  If your team requests a new integration or feature after a fixed quote is signed, we isolate the addition, agree on a separate fixed add-on quote before building it, and keep the original milestone plan intact.
                </p>
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" className="pv-subpage-h2">
            Pricing questions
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
          <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ display: 'grid', gap: '12px', maxWidth: '58ch' }}>
              <h2 id="pricing-cta-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                Ready for a written fixed quote or monthly plan?
              </h2>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Share your goals and timeline and we will send a tailored milestone scope within 1 business day. {PRICING_CANONICAL_LONG}
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Get a fixed quote
                </Link>
                <Link className="btn-secondary" href="/blog/how-much-does-custom-software-development-cost">
                  Read cost breakdown guide
                </Link>
              </div>
            </div>
            <ProboCameo
              variant="contact"
              sceneKey="software"
              width={180}
              height={180}
              caption="Senior scope review"
              style={{ flex: '0 0 auto', marginInline: 'auto' }}
              mobileStatic
            />
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
