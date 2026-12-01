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
  PRICING_CANONICAL_LONG,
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
  description:
    'Custom software, web and mobile apps, startup MVPs, AI automation, UI/UX design, technical SEO, and Google & Meta Ads with full source code ownership.',
  path: '/services',
  published: true,
});

const SERVICE_GROUPS = [
  {
    id: 'build',
    kicker: '01 · Build',
    title: 'Product design, software & mobile platforms',
    summary:
      'For startups and growing businesses shipping [custom software platforms](/services/custom-software-development), [customer web portals](/services/web-application-development), [iOS and Android apps](/services/mobile-app-development), [six-week MVPs](/services/mvp-development), or [dev-ready Figma UX systems](/services/product-design) on codebases your company owns outright.',
    slugs: [
      'custom-software-development',
      'web-application-development',
      'mobile-app-development',
      'mvp-development',
      'product-design',
    ],
  },
  {
    id: 'automate',
    kicker: '02 · Automate',
    title: 'AI workflow automation with human guardrails',
    summary:
      'For operations teams replacing repetitive document intake, support triage, and multi-system entry with [schema-validated AI workflows](/services/ai-automation) featuring one-click staff takeover—modeled directly after production patterns proven in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio).',
    slugs: ['ai-automation'],
  },
  {
    id: 'grow',
    kicker: '03 · Grow',
    title: 'Technical SEO & conversion-tracked paid ads',
    summary:
      'For companies pairing fast server-rendered architecture with [engineering-led technical SEO](/services/search-engine-optimization) and [Google Ads & Meta Ads management](/services/paid-advertising) backed by verified server-side Conversions API tracking.',
    slugs: ['search-engine-optimization', 'paid-advertising'],
  },
];

const COMPARISON_ROWS = [
  ['[Custom software development](/services/custom-software-development)', 'Replacing spreadsheets, legacy tools, or multi-system ERP/CRM gaps', 'Fixed project quote', 'Source repo, schemas, APIs & tests'],
  ['[Web application development](/services/web-application-development)', 'Customer portals, booking flows, and real-time dashboards', 'Fixed project quote', 'Next.js/React web app, RBAC API & DB'],
  ['[Mobile app development](/services/mobile-app-development)', 'iOS & Android customer apps or Apple & Google Wallet passes', 'Fixed project quote', 'Signed store builds & shared API'],
  ['[MVP development for startups](/services/mvp-development)', 'Validating a core workflow in ~6 weeks without throwaway code', 'Fixed project quote', 'Live web/mobile MVP & clean repo'],
  ['[Product design (UI/UX)](/services/product-design)', 'Aligning user flows and every UI state before engineering', 'Fixed project quote', 'Clickable Figma prototype & tokens'],
  ['[AI automation](/services/ai-automation)', 'Document extraction, grounded support & guarded CRM workflows', 'Fixed build + monthly care', 'Validated pipeline & audit controls'],
  ['[Technical SEO](/services/search-engine-optimization)', 'Fixing crawlability, schema, Core Web Vitals & local search intent', 'Monthly contract', 'Audit fixes, schema & Search Console'],
  ['[Google Ads & Meta Ads](/services/paid-advertising)', 'Capturing search intent & paid social demand with CAPI tracking', 'Monthly contract', 'Campaigns, landing UX & attribution'],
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
    name: 'Projekts Vision Software & Growth Services',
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
            <span className="pv-eyebrow">Eight integrated capabilities · Est. 2021</span>
            <h1 className="pv-subpage-h1">
              Software development, AI automation &amp; digital growth services
            </h1>
            <p className="pv-subpage-lead">
              One senior engineering and growth team covering custom software, web and mobile products, startup MVPs, UI/UX design, AI workflow automation, technical SEO, and Google &amp; Meta Ads.
            </p>
            <p className="pv-subpage-intro">
              {PRICING_CANONICAL_LONG} Every new build uses a fixed project quote, ongoing growth and support run on a monthly contract, and your company owns 100% of custom code, designs, and ad accounts.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                See pricing policy
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                View case studies
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo introducing Projekts Vision services">
            <ProboCameo
              variant="process"
              sceneKey="create"
              width={250}
              height={200}
              caption="Build, automate, and compound search & paid acquisition under one roof"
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
              <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                {group.kicker}
              </span>
              <h2 id={`svc-group-${group.id}`} className="pv-subpage-h2">
                {group.title}
              </h2>
              <p style={{ margin: '0 0 20px', maxWidth: '68ch', color: 'var(--muted)', lineHeight: 1.6 }}>
                <InlineText text={group.summary} />
              </p>

              <div className="pv-two-col-cards">
                {groupServices.map((svc) => {
                  const modelId = SERVICE_PRICING[svc.slug] || 'project';
                  const modelCopy = PRICING_MODEL_COPY[modelId];
                  return (
                    <article key={svc.slug} className="pv-surface-box" style={{ display: 'grid', gap: '10px', alignContent: 'start' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px' }}>
                        <span className="pv-work-bp-kicker">{modelCopy.label}</span>
                        <div className="pv-work-tags">
                          {svc.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="pv-work-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.18rem', color: 'var(--text)' }}>
                        <Link href={`/services/${svc.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                          {svc.title}
                        </Link>
                      </h3>
                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>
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
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Scope comparison
          </span>
          <h2 id="svc-compare-heading" className="pv-subpage-h2">
            Which service fits your project?
          </h2>
          <div className="pv-prose-table-wrap">
            <table className="pv-comparison-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Best fit when</th>
                  <th>Pricing model</th>
                  <th>Core handover</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    <td>
                      <strong style={{ color: 'var(--text)' }}>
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
          <div className="pv-surface-box" style={{ display: 'grid', gap: '12px' }}>
            <span className="pv-work-bp-kicker">Verified production footprint</span>
            <h2 id="svc-proof-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
              How our services connect in real client platforms
            </h2>
            <p style={{ margin: 0, maxWidth: '72ch', color: 'var(--muted)', lineHeight: 1.64 }}>
              <InlineText text="Most teams engage us when fragmented software and disconnected marketing slow revenue down. Inside [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), one unified Next.js & PostgreSQL architecture replaced paid loyalty scanning apps with automated Apple & Google Wallet completion stamps, shipped a 10-phase EN/ES contract signing wizard, added Kitty 2.0 vision AI concierge with staff takeover, and grew Search Console visibility from 7 to 75 indexed URLs (2.4x daily clicks across matched windows)." />
            </p>
            <p style={{ margin: 0, maxWidth: '72ch', color: 'var(--muted)', lineHeight: 1.64 }}>
              <InlineText text="Alongside Glitz, six additional production systems operate across California, the Sultanate of Oman, and Pakistan—covering Rise Up Roofing & Construction (`riseuprac.com`), Telal Al-Bidaya, Al Ghawali Manpower (`alghawalimanpower.com`), Himalaya Security (`himalayasecurity.com`), Think On Trip (`thinkontrip.com`), and Opulique Oman (`opuliqueoman.com`). Explore the full deployment record in [case studies](/case-studies)." />
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="svc-pricing-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Transparent engagement models
          </span>
          <h2 id="svc-pricing-heading" className="pv-subpage-h2">
            Fixed project quotes &amp; monthly contracts—never hourly
          </h2>
          <div className="pv-two-col-cards">
            {PRICING_MODELS.map((model) => (
              <article key={model.id} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                <span className="pv-work-bp-kicker">{model.badge}</span>
                <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>{model.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>{model.usedFor}</p>
                <Link className="pv-work-bp-link" href="/pricing">
                  <span>Read pricing policy</span>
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
          <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ display: 'grid', gap: '10px', maxWidth: '60ch' }}>
              <h2 id="svc-hub-cta-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                Not sure which service to start with?
              </h2>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Share what your team is trying to ship or automate and we will recommend the leanest Phase 1 scope within 1 business day.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href="/contact">
                  Scope your project
                </Link>
                <Link className="btn-secondary" href="/pricing">
                  Pricing policy
                </Link>
              </div>
            </div>
            <ProboCameo
              variant="contact"
              sceneKey="listen"
              width={180}
              height={164}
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
