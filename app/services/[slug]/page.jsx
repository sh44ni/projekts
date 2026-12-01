import { ViewTransition } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../components/shared/Container';
import ProboCameo from '../../../components/shared/ProboCameo';
import Reveal from '../../../components/shared/Reveal';
import SubpageLayout from '../../../components/shared/SubpageLayout';
import AuthorByline from '../../../components/shared/AuthorByline';
import ServiceVisualPreview from '../../../components/cards/ServiceVisualPreview';
import BlogDiagramCard from '../../../components/blog/BlogDiagramCard';
import {
  AnimatedMetric,
  ArrowRightIcon,
  ClientMark,
} from '../../../components/work/WorkStaticPrimitives';
import { WorkPreviewVisual } from '../../../components/work/WorkPrimitives';
import { getPublishedServices, getServiceBySlug } from '../../../content/services';
import { getPublishedCaseStudies } from '../../../content/case-studies';
import { CLIENTS } from '../../../content/clients';
import { UPCOMING_PORTFOLIO_PROJECTS } from '../../../content/portfolio';
import { PROCESS_STEPS } from '../../../content/process';
import { getPublishedPosts, getPostReadingTime } from '../../../content/posts';
import {
  PRICING_CANONICAL_SHORT,
  PRICING_MODEL_COPY,
  SERVICE_PRICING,
} from '../../../content/pricing';
import InlineText from '../../../lib/inline-text';
import RelatedSolutions from '../../../components/shared/RelatedSolutions';
import {
  buildMetadata,
  buildServiceSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../../../lib/seo';

export function generateStaticParams() {
  return getPublishedServices().map((service) => ({
    slug: service.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: 'Service not found',
      path: `/services/${slug}`,
      published: false,
    });
  }

  return buildMetadata({
    title: service.seoTitle || service.title,
    description: service.metaDescription || service.shortLine,
    path: `/services/${service.slug}`,
    published: service.published,
  });
}

const SERVICE_CTA_LABELS = {
  'custom-software-development': 'custom software',
  'web-application-development': 'web application',
  'mobile-app-development': 'mobile app',
  'mvp-development': 'startup MVP',
  'ai-automation': 'AI automation',
  'product-design': 'product design',
  'search-engine-optimization': 'technical SEO',
  'paid-advertising': 'Google & Meta Ads',
};

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || !service.published) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: service.title, href: `/services/${service.slug}` },
  ];

  const allServices = getPublishedServices();
  const siblingServices = Array.isArray(service.relatedServiceSlugs) && service.relatedServiceSlugs.length
    ? service.relatedServiceSlugs
        .map((s) => allServices.find((item) => item.slug === s))
        .filter((item) => item && item.slug !== service.slug)
    : allServices.filter((item) => item.slug !== service.slug).slice(0, 4);

  const publishedCaseStudies = getPublishedCaseStudies();
  const relatedCaseStudy =
    (service.relatedCaseStudySlug &&
      publishedCaseStudies.find((item) => item.slug === service.relatedCaseStudySlug)) ||
    publishedCaseStudies.find((item) => item.services.includes(service.slug)) ||
    null;

  const matchedPortfolio = UPCOMING_PORTFOLIO_PROJECTS.filter(
    (project) =>
      project.serviceParam === service.slug ||
      (Array.isArray(service.portfolioIds) && service.portfolioIds.includes(project.id))
  );

  const publishedPosts = getPublishedPosts();
  const relatedPosts = Array.isArray(service.relatedPostSlugs) && service.relatedPostSlugs.length
    ? service.relatedPostSlugs
        .map((pSlug) => publishedPosts.find((p) => p.slug === pSlug))
        .filter(Boolean)
    : publishedPosts.filter(
        (post) =>
          post.relatedServiceSlug === service.slug ||
          (Array.isArray(post.relatedServiceSlugs) && post.relatedServiceSlugs.includes(service.slug))
      );

  const serviceSchema = buildServiceSchema(service);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = service.faqs?.length ? buildFaqSchema(service.faqs) : null;
  const heroScene = service.heroScene;
  const pricingModelId = service.pricingModel || SERVICE_PRICING[service.slug] || 'project';
  const pricingCopy = PRICING_MODEL_COPY[pricingModelId];
  const contactHref = `/contact?service=${service.slug}`;

  const matchedPillar =
    relatedCaseStudy && service.proofPillarId && Array.isArray(relatedCaseStudy.pillars)
      ? relatedCaseStudy.pillars.find((p) => p.id === service.proofPillarId) || null
      : null;

  const matchedScreens =
    relatedCaseStudy && Array.isArray(service.proofScreens) && service.proofScreens.length
      ? service.proofScreens
          .map(
            (id) =>
              relatedCaseStudy.gallery?.find((g) => g.id === id) ||
              relatedCaseStudy.showcaseScreens?.find((s) => s.id === id)
          )
          .filter(Boolean)
      : [];

  const displayMetrics = Array.isArray(service.proofMetrics)
    ? service.proofMetrics
    : service.slug === 'search-engine-optimization' && relatedCaseStudy?.metrics
      ? relatedCaseStudy.metrics
      : [];

  const hasProofSection = Boolean(relatedCaseStudy || matchedPortfolio.length > 0);
  const afterContactSteps = PROCESS_STEPS.slice(0, 3);

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={service.evidence?.length}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <div className="pv-work-tags">
              {service.tags.map((tag) => (
                <span key={tag} className="pv-work-tag">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="pv-subpage-h1">{service.h1 || service.title}</h1>
            <p className="pv-subpage-lead">{service.shortLine}</p>
            <p className="pv-subpage-intro">
              <InlineText text={service.intro} />
            </p>
            <AuthorByline
              reviewerId={service.reviewerId}
              updatedAt={service.updatedAt}
              label="Reviewed by"
            />

            <div className="pv-subpage-actions">
              <Link className="btn-primary" href={contactHref}>
                Start a project
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                View case studies
              </Link>
              <Link className="btn-secondary" href="/services">
                All services
              </Link>
            </div>
          </div>

          {heroScene ? (
            <ViewTransition name={`svc-hero-${service.slug}`}>
              <figure className="pv-service-hero-photo pv-scroll-depth-frame">
                <img
                  src={heroScene.src}
                  alt={heroScene.alt}
                  width={heroScene.width}
                  height={heroScene.height}
                  loading="eager"
                  decoding="async"
                  className="pv-service-hero-img"
                />
                <figcaption className="pv-service-hero-overlay">
                  <span className="pv-service-hero-badge">
                    <span className="pv-work-stage-dot" aria-hidden="true" />
                    <span>{heroScene.contextLabel}</span>
                  </span>
                  <p className="pv-service-hero-caption">{heroScene.caption}</p>
                </figcaption>
              </figure>
            </ViewTransition>
          ) : null}
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="interactive-workbench-heading">
          <div className="pv-service-workbench">
            <figure style={{ margin: 0 }}>
              <div className={`pv-service-workbench-stage pv-service-workbench-stage--${service.preview}`}>
                <div className="pv-work-stage-bar">
                  <span className="pv-work-stage-route">Illustrative deliverable preview</span>
                  <span className="pv-service-sample-pill">Illustrative workflow</span>
                </div>

                <div className="pv-service-workbench-canvas">
                  <ServiceVisualPreview previewKind={service.preview} />
                </div>
              </div>
              <figcaption className="pv-preview-figcaption">
                {service.previewCaption || service.proboTip}
              </figcaption>
            </figure>

            <div className="pv-service-workbench-probo">
              <div className="pv-service-probo-head">
                <ProboCameo
                  variant="service"
                  sceneKey={service.slug}
                  width={220}
                  height={165}
                  caption={null}
                  mobileStatic
                />
                <span className="pv-service-probo-badge">
                  Probo · {service.proboRole || 'Systems Architect'}
                </span>
              </div>

              <div className="pv-service-probo-copy">
                <h2 id="interactive-workbench-heading" className="pv-service-workbench-h2">
                  {service.workbenchH2 || 'Engineered around real operations, not generic templates'}
                </h2>
                <p className="pv-service-workbench-tip">
                  {service.proboTip ||
                    `Senior engineering, clear architecture boundaries, and full source ownership for ${service.title.toLowerCase()}.`}
                </p>
                <Link className="pv-work-cta" href={contactHref}>
                  <span>Scope {SERVICE_CTA_LABELS[service.slug] || 'this project'}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {Array.isArray(service.painPoints) && service.painPoints.length > 0 ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-pain-heading">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              When it is time
            </span>
            <h2 id="service-pain-heading" className="pv-subpage-h2">
              {service.painPointsHeading ||
                `Signs your team needs ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()}`}
            </h2>
            <div className="pv-two-col-cards">
              {service.painPoints.map((item) => (
                <article key={item.title} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text)' }}>{item.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>
                    <InlineText text={item.detail} />
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="what-we-build-heading">
          <div className="pv-two-col-cards">
            <div className="pv-surface-box">
              <h2 id="what-we-build-heading" className="pv-subpage-h2">
                {service.whatWeBuildHeading || 'What we build'}
              </h2>
              <ul className="pv-check-list">
                {service.whatWeBuild.map((item) => (
                  <li key={item}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="pv-surface-box">
              <h2 id="deliverables-heading" className="pv-subpage-h2">
                {SERVICE_CTA_LABELS[service.slug]
                  ? `Deliverables & handover for ${SERVICE_CTA_LABELS[service.slug]}`
                  : 'Deliverables & handover'}
              </h2>
              <ul className="pv-check-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {Array.isArray(service.useCases) && service.useCases.length > 0 ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-usecases-heading">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Core engagements
            </span>
            <h2 id="service-usecases-heading" className="pv-subpage-h2">
              {service.useCasesHeading ||
                `Where ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} delivers immediate impact`}
            </h2>
            <div className="pv-two-col-cards">
              {service.useCases.map((uc) => (
                <article key={uc.title} className="pv-surface-box" style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
                  <h3 style={{ margin: 0, fontSize: '1.12rem', color: 'var(--text)' }}>{uc.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                    <InlineText text={uc.body} />
                  </p>
                  {uc.example ? (
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--lavender-hi, #EFE6FF)', lineHeight: 1.5 }}>
                      <InlineText text={uc.example} />
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        {service.comparison ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-comparison-heading">
            <h2 id="service-comparison-heading" className="pv-subpage-h2">
              {service.comparison.title}
            </h2>
            {service.comparison.intro ? (
              <p style={{ margin: '0 0 16px', maxWidth: '68ch', color: 'var(--muted)', lineHeight: 1.6 }}>
                <InlineText text={service.comparison.intro} />
              </p>
            ) : null}
            <div className="pv-prose-table-wrap">
              <table className="pv-comparison-table">
                <thead>
                  <tr>
                    {service.comparison.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {service.comparison.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>
                          <InlineText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        ) : null}

        <RelatedSolutions serviceSlug={service.slug} />
        {Array.isArray(service.bodySections) && service.bodySections.length > 0
          ? service.bodySections.map((sec, sIdx) => (
              <Reveal
                key={sec.id || sec.h2}
                as="section"
                className="pv-subpage-band"
                aria-labelledby={`svc-body-${sIdx}`}
              >
                <h2 id={`svc-body-${sIdx}`} className="pv-subpage-h2">
                  {sec.h2}
                </h2>
                <div style={{ display: 'grid', gap: '14px', maxWidth: '72ch' }}>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="pv-prose-p">
                      <InlineText text={p} />
                    </p>
                  ))}
                </div>
                {Array.isArray(sec.h3s) && sec.h3s.length > 0 ? (
                  <div className="pv-two-col-cards" style={{ marginTop: '18px' }}>
                    {sec.h3s.map((sub) => (
                      <article key={sub.title} className="pv-surface-box" style={{ display: 'grid', gap: '6px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.06rem', color: 'var(--text)' }}>{sub.title}</h3>
                        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>
                          <InlineText text={sub.text} />
                        </p>
                      </article>
                    ))}
                  </div>
                ) : null}
              </Reveal>
            ))
          : null}

        {Array.isArray(service.stack) && service.stack.length > 0 ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-stack-heading">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Technology choices
            </span>
            <h2 id="service-stack-heading" className="pv-subpage-h2">
              {`Architecture & stack for ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()}`}
            </h2>
            <div className="pv-two-col-cards">
              {service.stack.map((item) => (
                <article key={item.name} className="pv-surface-box" style={{ display: 'grid', gap: '6px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text)' }}>{item.name}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>
                    <InlineText text={item.why} />
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        {Array.isArray(service.timeline) && service.timeline.length > 0 ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-timeline-heading">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Cadence &amp; milestones
            </span>
            <h2 id="service-timeline-heading" className="pv-subpage-h2">
              {`Phase-by-phase ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} rollout`}
            </h2>
            <div className="pv-two-col-cards">
              {service.timeline.map((step) => (
                <article key={step.label + step.title} className="pv-surface-box" style={{ display: 'grid', gap: '6px' }}>
                  <span className="pv-work-bp-kicker">{step.label}</span>
                  <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text)' }}>{step.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>
                    <InlineText text={step.body} />
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        {service.costDrivers ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-cost-drivers-heading">
            <h2 id="service-cost-drivers-heading" className="pv-subpage-h2">
              {service.costDrivers.heading || `What shapes ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} scope and budget`}
            </h2>
            <BlogDiagramCard diagram={service.costDrivers} />
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="process-summary-heading">
          <h2 id="process-summary-heading" className="pv-subpage-h2">
            How we deliver {SERVICE_CTA_LABELS[service.slug] || service.title}
          </h2>
          <ol className="pv-work-bp-flow" style={{ margin: 0 }}>
            {service.processSummary.map((step) => (
              <li key={step} className="pv-work-bp-step">
                <div
                  className="pv-work-bp-node"
                  style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: 500, lineHeight: 1.5 }}
                >
                  <span>{step}</span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {hasProofSection ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="related-case-study-heading">
            <h2 id="related-case-study-heading" className="pv-subpage-h2">
              {`Shipped ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} proof`}
            </h2>

            {matchedPillar ? (
              <article className="pv-surface-box" style={{ display: 'grid', gap: '12px', marginBottom: '20px' }}>
                <span className="pv-work-bp-kicker">{matchedPillar.kicker}</span>
                <h3 style={{ margin: 0, fontSize: '1.22rem', color: 'var(--text)' }}>
                  {matchedPillar.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {matchedPillar.summary}
                </p>
                <ul className="pv-check-list" style={{ fontSize: '0.92rem' }}>
                  {matchedPillar.highlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>
                <div>
                  <Link className="pv-work-cta" href={`/case-studies/${relatedCaseStudy.slug}`}>
                    <span>Read full {relatedCaseStudy.client} case study</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            ) : null}

            {matchedScreens.length > 0 ? (
              <div className="pv-cs-shot-grid" style={{ marginBottom: '20px' }}>
                {matchedScreens.map((shot) => (
                  <figure key={shot.id} className="pv-cs-figure">
                    <div className="pv-work-shot-wrap">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="pv-work-shot-img"
                      />
                    </div>
                    <figcaption className="pv-cs-figcaption">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}

            {relatedCaseStudy && !matchedPillar ? (
              <article className="pv-work-card pv-work-card--featured" style={{ marginBottom: matchedPortfolio.length ? '20px' : 0 }}>
                <WorkPreviewVisual
                  entry={relatedCaseStudy}
                  variant="featured"
                  surface="card"
                  href={`/case-studies/${relatedCaseStudy.slug}`}
                />

                <div className="pv-work-body">
                  <div className="pv-work-meta-row">
                    <ClientMark entry={relatedCaseStudy} clients={CLIENTS} showLocation />
                  </div>

                  <h3 className="pv-work-h3">
                    <Link href={`/case-studies/${relatedCaseStudy.slug}`} className="pv-work-h3-link">
                      {relatedCaseStudy.cardHeadline || relatedCaseStudy.title}
                    </Link>
                  </h3>
                  <p className="pv-work-summary">
                    {relatedCaseStudy.cardSummary || relatedCaseStudy.headline}
                  </p>

                  {displayMetrics.length > 0 ? (
                    <div className="pv-work-metrics pv-work-metrics--ledger">
                      {displayMetrics.map((metric) => (
                        <AnimatedMetric key={metric.label} metric={metric} compact />
                      ))}
                    </div>
                  ) : null}

                  <div className="pv-work-card-footer">
                    <Link href={`/case-studies/${relatedCaseStudy.slug}`} className="pv-work-cta">
                      <span>Explore {relatedCaseStudy.client} case study</span>
                      <ArrowRightIcon />
                    </Link>
                    <Link className="pv-work-bp-link" href="/case-studies">
                      <span>All case studies</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </div>
              </article>
            ) : null}

            {matchedPortfolio.length > 0 ? (
              <div style={{ display: 'grid', gap: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.08rem', color: 'var(--text)' }}>
                  Related live client systems
                </h3>
                <div className="pv-slim-project-grid" role="list">
                  {matchedPortfolio.map((project) => {
                    const clientEntry = {
                      client: project.client,
                      clientLogoFile: project.clientLogoFile,
                      location: project.locationLabel,
                    };
                    return (
                      <article key={project.id} className="pv-slim-project-card" role="listitem">
                        <div className="pv-slim-project-head">
                          {project.clientLogoFile ? (
                            <ClientMark entry={clientEntry} clients={CLIENTS} showLocation />
                          ) : (
                            <span className="pv-work-client">
                              <span className="pv-frosted-monogram" aria-hidden="true">
                                {project.monogram}
                              </span>
                              <span className="pv-work-client-name">{project.client}</span>
                              {project.locationLabel ? (
                                <>
                                  <span className="pv-work-client-sep" aria-hidden="true">·</span>
                                  <span className="pv-work-client-loc">{project.locationLabel}</span>
                                </>
                              ) : null}
                            </span>
                          )}
                          {project.sector ? (
                            <span className="pv-slim-project-sector">{project.sector}</span>
                          ) : null}
                        </div>
                        <p className="pv-slim-project-title" style={{ fontSize: '0.94rem' }}>
                          {project.headline}
                        </p>
                        <div className="pv-slim-project-foot">
                          {project.domain ? (
                            <a
                              href={`https://${project.domain}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pv-slim-project-domain"
                            >
                              <span>{project.domain}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          ) : null}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="pv-surface-box" style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.55 }}>
                Want an architecture walkthrough of a system like this for your team?
              </p>
              <Link className="btn-primary" href={contactHref}>
                Request a scope &amp; walkthrough
              </Link>
            </div>
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="service-faq-heading">
          <h2 id="service-faq-heading" className="pv-subpage-h2">
            {`${service.title} FAQs`}
          </h2>
          <div className="pv-faq-grid">
            {service.faqs.map((faq, index) => (
              <details key={faq.question} className="pv-faq-card pv-faq-details" open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="pv-faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pv-faq-details-body">
                  <div className="pv-faq-details-inner">
                    <p>
                      <InlineText text={faq.answer} />
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal as="aside" className="pv-subpage-band" aria-labelledby="related-capabilities-heading">
          <p id="related-capabilities-heading" className="pv-subpage-h2">
            {relatedPosts.length
              ? `Complementary capabilities & guides for ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()}`
              : `Complementary capabilities for ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()}`}
          </p>
          {relatedPosts.length ? (
            <div
              className="pv-two-col-cards"
              style={{
                marginBottom: '20px',
                ...(relatedPosts.length === 1 ? { gridTemplateColumns: 'minmax(0, 1fr)' } : {}),
              }}
            >
              {relatedPosts.map((post) => (
                <article key={post.slug} className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>{post.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                      <span>Read guide: {post.title}</span>
                      <ArrowRightIcon />
                    </Link>
                    <span className="pv-service-guide-meta">{getPostReadingTime(post)}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          <div className="pv-two-col-cards" aria-label="Related services">
            {siblingServices.map((other) => (
              <article key={other.slug} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text)' }}>
                  <Link href={`/services/${other.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {other.title}
                  </Link>
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.52 }}>
                  {other.shortLine}
                </p>
                <Link className="pv-work-bp-link" href={`/services/${other.slug}`}>
                  <span>Explore {other.title}</span>
                  <ArrowRightIcon />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="aside" className="pv-subpage-band" aria-labelledby="service-pricing-heading">
          <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px 24px' }}>
            <div style={{ display: 'grid', gap: '6px', maxWidth: '62ch' }}>
              <span className="pv-work-bp-kicker">How this is priced · {pricingCopy.label}</span>
              <p id="service-pricing-heading" className="pv-subpage-h2" style={{ margin: 0, fontSize: '1.25rem' }}>
                {`Transparent pricing for ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} — no hourly billing`}
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.58 }}>
                {pricingCopy.summary} {PRICING_CANONICAL_SHORT} — exact pricing is confirmed in writing before work starts.
              </p>
            </div>
            <Link className="btn-secondary" href="/pricing">
              <span>Compare fixed quotes &amp; monthly plans</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </Reveal>

        <Reveal as="aside" className="pv-subpage-band" aria-labelledby="service-after-contact-heading">
          <p id="service-after-contact-heading" className="pv-subpage-h2">
            {`What happens after you request ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()}`}
          </p>
          <div className="pv-three-col-cards">
            {afterContactSteps.map((step, idx) => (
              <article key={step.id} className="pv-surface-box" style={{ display: 'grid', gap: '6px' }}>
                <span className="pv-work-bp-kicker">Stage 0{idx + 1} · {step.title}</span>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                  {step.outcome}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="aside" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="service-cta-heading">
          <div className="pv-surface-box pv-service-closing-cta">
            <div className="pv-service-closing-copy">
              <p id="service-cta-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                {`Scope your ${SERVICE_CTA_LABELS[service.slug] || service.title.toLowerCase()} roadmap`}
              </p>
              <p style={{ margin: 0, maxWidth: '58ch', color: 'var(--muted)', lineHeight: 1.6 }}>
                Share a short note about your workflow, timeline or product idea and we will reply within 1 business day with practical next steps and a written scope.
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href={contactHref}>
                  Start a project
                </Link>
                <Link className="btn-secondary" href="/case-studies">
                  See our work
                </Link>
              </div>
            </div>

            <ProboCameo
              variant="contact"
              sceneKey={service.contactScene || 'listen'}
              width={184}
              height={164}
              caption={service.proboRole || 'Senior scope review'}
              style={{ flex: '0 0 auto', marginInline: 'auto' }}
              mobileStatic
            />
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
