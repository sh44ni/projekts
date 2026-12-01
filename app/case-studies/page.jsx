import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import ClientsStrip from '../../components/sections/ClientsStrip';
import { CaseStudiesDirectory } from '../../components/sections/WorkSection';
import CaseStudiesCatalog from '../../components/case-studies/CaseStudiesCatalog';
import { CASE_STUDIES, getPublishedCaseStudies } from '../../content/case-studies';
import { getPublishedServices } from '../../content/services';
import { UPCOMING_PORTFOLIO_PROJECTS } from '../../content/portfolio';
import { getPageMeta } from '../../content/page-meta';
import { CLIENTS } from '../../content/clients';
import InlineText from '../../lib/inline-text';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from '../../lib/seo';

const CASE_STUDY_FAQS = [
  {
    question: 'Why do we normalize Search Console metrics by daily averages instead of raw totals?',
    answer:
      'Comparing a 46-day window raw total directly against a 92-day window overstates traffic lift simply because one window has twice as many days. Reporting normalized daily run-rates (clicks/day and impressions/day) keeps SEO measurement honest.',
  },
  {
    question: 'Why do six live production builds appear here without full standalone case study articles?',
    answer:
      'We never invent dates, testimonials, or unverified conversion metrics. Those six live platforms show their verified domains and delivered stack transparently while full metric exports await written client clearance.',
  },
  {
    question: 'Can we walk through similar system architectures before signing a contract?',
    answer:
      'Yes. Request a scope walkthrough through our contact page and a senior engineer will walk through relevant database schemas, admin queues, or search architecture under a mutual NDA if helpful.',
  },
];

export function generateMetadata() {
  const published = getPublishedCaseStudies();
  return buildMetadata({
    title: 'Case Studies: Software, Apps & SEO | Projekts Vision',
    description:
      'Verified software development case studies covering custom platforms, Apple & Google Wallet loyalty passes, AI workflows, and matched-window SEO growth.',
    path: '/case-studies',
    published: published.length > 0,
  });
}

export default function CaseStudiesIndexPage() {
  const publishedCaseStudies = getPublishedCaseStudies();
  const featuredStudy = publishedCaseStudies[0] || null;
  const publishedServices = getPublishedServices();

  const serviceSummaries = publishedServices.map((s) => ({
    slug: s.slug,
    title: s.title,
  }));

  const snapshotBySlug = new Map(
    CASE_STUDIES.filter((cs) => cs.kind === 'snapshot').map((cs) => [cs.slug, cs])
  );

  const catalogProjects = UPCOMING_PORTFOLIO_PROJECTS.map((project) => {
    const snap = snapshotBySlug.get(project.id);
    return {
      id: project.id,
      slug: snap?.slug,
      published: Boolean(snap?.published),
      client: project.client,
      clientLogoFile: project.clientLogoFile,
      monogram: project.monogram,
      locationLabel: project.locationLabel,
      sector: project.sector,
      headline: project.headline,
      summary: project.summary,
      stack: project.deliveredStack,
      domain: project.domain,
      serviceParam: project.serviceParam,
      externalTags: project.externalTags || [],
    };
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Case Studies', href: '/case-studies' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFaqSchema(CASE_STUDY_FAQS);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Software development case studies & client results',
    description:
      'Verified software engineering, AI automation, Wallet loyalty, and technical SEO case studies from Projekts Vision.',
    url: '/case-studies',
    items: publishedCaseStudies.map((cs) => ({
      name: cs.title,
      url: `/case-studies/${cs.slug}`,
    })),
  });

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/case-studies')?.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Selected work · Verified systems</span>
            <h1 className="pv-subpage-h1">
              Software development case studies &amp; client results
            </h1>
            <p className="pv-subpage-lead">
              How we combine custom software development, web applications, mobile apps, AI automation, and technical SEO into measurable business infrastructure.
            </p>
            <p className="pv-subpage-intro">
              Every published case study pairs exact architecture built in production with matched-window Search Console or crawl exports—never placeholder percentages or unverified quotes.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                See pricing policy
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo reviewing verified production metrics">
            <ProboCameo
              variant="process"
              sceneKey="improve"
              width={250}
              height={200}
              caption="Matched-window search & production verification"
              priority
              mobileStatic
            />
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-verify-heading">
          <div className="pv-surface-box" style={{ display: 'grid', gap: '12px' }}>
            <span className="pv-work-bp-kicker">Measurement discipline</span>
            <h2 id="cs-verify-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
              How we verify client results
            </h2>
            <p style={{ margin: 0, maxWidth: '72ch', color: 'var(--muted)', lineHeight: 1.64 }}>
              <InlineText text="Software and marketing agencies routinely present cherry-picked percentage multipliers across mismatched calendar ranges or showcase speculative mockups without production telemetry. We follow a stricter standard: [technical SEO results](/services/search-engine-optimization) are normalized into equal daily run-rates directly from Google Search Console exports alongside dated Screaming Frog HTML crawls. System capabilities—including our [Glitz & Glamour Studio platform](/case-studies/glitz-and-glamour-studio), automated Wallet stamps, 10-phase EN/ES contracts in [custom software](/services/custom-software-development), and human takeover in [AI automation](/services/ai-automation)—are checked straight against live production repositories." />
            </p>
            <p style={{ margin: 0, maxWidth: '72ch', color: 'var(--muted)', lineHeight: 1.64 }}>
              <InlineText text="Where additional client builds are live across the Americas, Oman, and Pakistan while formal metrics or client quotes await signed release, we list their verified production domains honestly without inventing KPIs—backed by our transparent [fixed-quote & monthly pricing policy](/pricing)." />
            </p>
          </div>
        </Reveal>

        <section className="pv-subpage-band" aria-labelledby="cs-featured-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Featured full case study
          </span>
          <h2 id="cs-featured-heading" className="pv-subpage-h2">
            Glitz &amp; Glamour Studio: booking platform, Wallet passes &amp; local SEO
          </h2>

          <CaseStudiesDirectory
            caseStudies={publishedCaseStudies}
            upcomingProjects={[]}
            clients={CLIENTS}
            mode="all"
          />

          {featuredStudy ? (
            <div className="pv-cs-shot-grid" style={{ marginTop: '20px' }}>
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/glitz/storefront-hero.webp"
                    alt="Glitz & Glamour Studio bilingual Next.js 16 storefront hero"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  Bilingual EN/ES Next.js storefront supporting 8 North County San Diego hubs and 75 indexed Google URLs.
                </figcaption>
              </figure>
              <figure className="pv-cs-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src="/case-studies/glitz/loyalty-wallet-pass.webp"
                    alt="Glitz & Glamour 10-stamp digital loyalty pass synced to Apple & Google Wallet"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  10-stamp Apple &amp; Google Wallet pass automatically credited on completed visits—replacing recurring SaaS fees.
                </figcaption>
              </figure>
            </div>
          ) : null}
        </section>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-production-directory-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Live deployments by industry &amp; service
          </span>
          <h2 id="cs-production-directory-heading" className="pv-subpage-h2">
            Additional live client platforms in production
          </h2>
          <p style={{ margin: '0 0 18px', maxWidth: '68ch', color: 'var(--muted)', lineHeight: 1.6 }}>
            Filter our six additional production systems by industry or capability. Full single-page breakdowns publish only once each client clears metrics and permission for release.
          </p>

          <CaseStudiesCatalog
            projects={catalogProjects}
            services={serviceSummaries}
            clients={CLIENTS}
          />
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="case-studies-capabilities-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Full capability stack
          </span>
          <h2 id="case-studies-capabilities-heading" className="pv-subpage-h2">
            Explore the services behind these launches
          </h2>
          <div className="pv-work-tags">
            {publishedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="pv-filter-pill"
                style={{ textDecoration: 'none' }}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>

      <ClientsStrip clients={CLIENTS} />

      <Container>
        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-verify-faq-heading">
          <h2 id="cs-verify-faq-heading" className="pv-subpage-h2">
            Case study &amp; verification FAQs
          </h2>
          <div className="pv-faq-grid">
            {CASE_STUDY_FAQS.map((faq, idx) => (
              <details key={faq.question} className="pv-faq-card pv-faq-details" open={idx === 0}>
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

        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="case-studies-cta-heading">
          <div className="pv-surface-box" style={{ display: 'grid', gap: '14px' }}>
            <h2 id="case-studies-cta-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
              Need a custom platform, loyalty pass integration or technical SEO overhaul?
            </h2>
            <p style={{ margin: 0, maxWidth: '64ch', color: 'var(--muted)', lineHeight: 1.6 }}>
              Share what your team is building—new software projects carry a written fixed quote tailored to scope, and ongoing SEO, ads, or care run on clear monthly contracts with zero hourly billing.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/contact">
                Start a project
              </Link>
              <Link className="btn-secondary" href="/pricing">
                Read pricing policy
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
