import Results from '../../../../../components/case-studies/Results';
import { RESULTS_BY_SLUG } from '../../../../../content/case-results';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../../../components/shared/Container';
import ProboCameo from '../../../../../components/shared/ProboCameo';
import SubpageLayout from '../../../../../components/shared/SubpageLayout';
import AuthorByline from '../../../../../components/shared/AuthorByline';
import TestimonialBlock from '../../../../../components/shared/TestimonialBlock';
import ProboContextTrigger from '../../../../../components/ui/ProboContextTrigger';
import CaseStudyShowcases from '../../../../../components/case-studies/CaseStudyShowcases';
import {
  AnimatedMetric,
  ArrowRightIcon,
  ClientMark,
} from '../../../../../components/work/WorkStaticPrimitives';
import { WorkPreviewVisual } from '../../../../../components/work/WorkPrimitives';
import { CLAIMS } from '../../../../../content/claims';
import {
  getPublishedCaseStudies,
  getCaseStudyBySlug,
} from '../../../../../content/case-studies';
import { getPublishedPosts, getPostReadingTime } from '../../../../../content/posts';
import { CLIENTS } from '../../../../../content/clients';
import { SERVICES } from '../../../../../content/services';
import InlineText from '../../../../../lib/inline-text';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
} from '../../../../../lib/seo';

export function generateStaticParams() {
  return getPublishedCaseStudies().map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return buildMetadata({
      title: 'Case study not found',
      path: `/case-studies/${slug}`,
      published: false,
    });
  }

  return buildMetadata({
    title: study.seoTitle || `${study.client} Case Study`,
    ogTitle: study.ogTitle,
    image: RESULTS_BY_SLUG[slug] ? study.heroVisual?.src : undefined,
    description: study.metaDescription || study.headline,
    path: `/case-studies/${study.slug}`,
    published: Boolean(study.published && !study.sample),
    type: 'article',
    publishedTime: study.publishedAt,
    modifiedTime: study.updatedAt || study.publishedAt,
    author: study.author || study.editorId,
  });
}

function getApprovedClaimsForStudy(study) {
  const claimIds = Array.isArray(study.claimIds) ? study.claimIds : [];
  const byId = new Map(
    CLAIMS.filter(
      (c) => c.status !== 'prohibited' && c.permissionStatus === 'approved-public'
    ).map((c) => [c.claimId, c])
  );
  return claimIds.map((id) => byId.get(id)).filter(Boolean).slice(0, 4);
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study || !study.published || study.sample) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: study.client, href: `/case-studies/${study.slug}` },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const articleSchema = buildArticleSchema({
    title: study.title,
    excerpt: study.headline,
    metaDescription: study.metaDescription,
    path: `/case-studies/${study.slug}`,
    image: study.heroVisual?.src || undefined,
    publishedAt: study.publishedAt,
    updatedAt: study.updatedAt,
    author: study.author,
    reviewedBy: study.reviewedBy,
    editorId: study.editorId,
    aboutClient: {
      name: study.client,
      ...(study.domain
        ? { url: study.domain.startsWith('http') ? study.domain : `https://${study.domain}` }
        : {}),
    },
    mentions: study.stack,
  });
  const faqSchema = Array.isArray(study.faqs) && study.faqs.length ? buildFaqSchema(study.faqs) : null;

  const approvedClaims = getApprovedClaimsForStudy(study);
  const serviceItems = SERVICES.filter((svc) => study.services.includes(svc.slug));
  const postRank = (p) => (p.relatedCaseStudySlug === study.slug ? 0 : p.isPillar ? 1 : 2);
  const relatedPosts = getPublishedPosts()
    .filter(
      (post) =>
        post.relatedCaseStudySlug === study.slug ||
        (post.relatedServiceSlug && study.services.includes(post.relatedServiceSlug))
    )
    .sort((a, b) => postRank(a) - postRank(b))
    .slice(0, 1);
  const otherStudies = getPublishedCaseStudies().filter((item) => item.slug !== study.slug);
  const result = RESULTS_BY_SLUG[slug];
  const contactHref = result
    ? `/contact?service=${result.service}&offer=${result.offer}&case=${study.slug}`
    : `/contact?service=${study.services[0] || 'custom-software-development'}`;
  const showInteractive = !result && study.gallery?.length > 0;

  if (study.kind === 'snapshot') {
    return (
      <>
        <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={study.evidence?.length}>
          <Container>
            <header className="pv-subpage-hero-split">
              <div className="pv-subpage-hero-copy">
                <ClientMark entry={study} clients={CLIENTS} showLocation />
                <h1 className="pv-subpage-h1">{study.title}</h1>
                <p className="pv-subpage-lead">{study.headline}</p>
                <div className="pv-subpage-actions">
                  <Link className="btn-primary" href={contactHref} data-offer={result?.offer} data-placement="case-footer">
                    {result?.action || 'Let’s talk about your business'}
                  </Link>
                  <Link className="btn-secondary" href="/case-studies">
                    Browse all case studies
                  </Link>
                </div>
              </div>
            </header>
          </Container>
        </SubpageLayout>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </>
    );
  }

  return (
    <>
      <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={study.evidence?.length}>
        <div className="pv-reading-progress" aria-hidden="true" />

        <Container>
          {result ? (
            <Results study={study} result={result} contactHref={contactHref} />
          ) : (<>

          {/* 2. 1-paragraph summary of what changed and why it matters */}
          <header className="pv-subpage-hero-split">
            <div className="pv-subpage-hero-copy">
              <ClientMark entry={study} clients={CLIENTS} showLocation />

              <div className="pv-work-tags" aria-label="Case study focus areas">
                {study.industry ? <span className="pv-work-tag">{`${study.industry}.`}</span> : null}
                {study.tags.map((tag) => (
                  <span key={tag} className="pv-work-tag">
                    {tag.endsWith('.') ? tag : `${tag}.`}
                  </span>
                ))}
              </div>

              <h1 className="pv-subpage-h1">{study.title}</h1>
              <p className="pv-subpage-lead">{study.headline}</p>
              <AuthorByline
                authorId={study.author}
                reviewerId={study.reviewedBy}
                editorId={study.editorId}
                publishedAt={study.publishedAt}
                updatedAt={study.updatedAt}
              />

              {Array.isArray(study.metrics) && study.metrics.length ? (
                <div className="pv-work-metrics pv-work-metrics--ledger pv-w-full">
                  {study.metrics.map((metric) => (
                    <AnimatedMetric key={metric.label} metric={metric} />
                  ))}
                </div>
              ) : null}

              <div className="pv-subpage-actions">
                <Link className="btn-primary" href={contactHref}>
                  {result?.action || 'Let’s talk about your business'}
                </Link>
                <Link className="btn-secondary" href="/case-studies">
                  Browse all case studies
                </Link>
                <ProboContextTrigger
                  label={`Ask Probo about ${study.client}`}
                  contextType="case-study"
                  contextId={study.slug}
                  promptHint={`Walk me through how the ${study.client} system works and whether a similar setup fits my business.`}
                />
              </div>
            </div>

            <div className="pv-minw-0">
              <WorkPreviewVisual
                entry={{
                  slug: study.slug,
                  client: study.client,
                  sample: study.sample,
                  heroVisual: study.heroVisual,
                  showcaseScreens: study.showcaseScreens,
                }}
                variant="featured"
                surface="hero"
                priority
              />
            </div>
          </header>

          {/* 3. At-a-glance card (problem, delivered solutions, live status, approved link) */}
          <section className="pv-subpage-band" aria-labelledby="cs-glance-heading">
            <h2 id="cs-glance-heading" className="pv-subpage-h2">
              At a glance: problem, delivered solutions, and live status
            </h2>

            <div className="pv-three-col-cards">
              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">01 · Business problem</span>
                <p className="pv-card-p pv-card-p--flush">
                  <InlineText text={study.problem} />
                </p>
              </article>

              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">02 · Delivered solutions</span>
                <p className="pv-card-p pv-card-p--flush">
                  <InlineText text={study.atAGlance?.deliveredSummary || study.approach} />
                </p>
              </article>

              <article className="pv-surface-box pv-stack-md">
                <span className="pv-work-bp-kicker">03 · Live status &amp; verification</span>
                <p className="pv-card-p pv-card-p--text">
                  {study.atAGlance?.liveStatus || 'Live production system.'}
                </p>
                {study.domain ? (
                  <p className="pv-card-p pv-card-p--sm">
                    <a
                      href={`https://${study.domain}`}
                      target="_blank"
                      rel="noopener"
                      className="pv-inline-link"
                    >
                      {study.atAGlance?.externalUrlLabel || `Visit ${study.domain}`}
                    </a>
                  </p>
                ) : (
                  <p className="pv-card-p pv-card-p--sm">
                    Internal system URL remains private pending written owner sign-off.
                  </p>
                )}
              </article>
            </div>
          </section>

          </>)}
          {/* 5. Before: everyday operational friction */}
          {study.beforeDayCopy ? (
            <section className="pv-subpage-band" aria-labelledby="cs-before-heading">
              <h2 id="cs-before-heading" className="pv-subpage-h2">
                {study.beforeDayCopy.title}
              </h2>
              <div className="pv-prose-stack">
                {study.beforeDayCopy.paragraphs.map((p, idx) => (
                  <p key={idx} className="pv-prose-p">
                    <InlineText text={p} />
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          {/* 6. What we built: modules framed around what customers and staff can do */}
          {study.whatWeBuilt ? (
            <section className="pv-subpage-band" aria-labelledby="cs-built-heading">
              <h2 id="cs-built-heading" className="pv-subpage-h2">
                {study.whatWeBuilt.title}
              </h2>
              <p className="pv-card-p--subwide">
                {study.whatWeBuilt.intro}
              </p>
              <div className="pv-cs-pillars">
                {study.whatWeBuilt.modules.map((mod) => (
                  <article key={mod.title} className="pv-surface-box pv-stack-lg pv-stack-start">
                    <div>
                      <span className="pv-work-bp-kicker pv-kicker-mb-6">
                        {mod.audience}
                      </span>
                      <h3 className="pv-card-h pv-card-h--lg">
                        {mod.title}
                      </h3>
                    </div>
                    <p className="pv-card-p pv-card-p--md">
                      {mod.summary}
                    </p>
                    <ul className="pv-check-list pv-list-sm">
                      {mod.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    {mod.statusNote ? (
                      <p className="pv-card-note-box">
                        {mod.statusNote}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* 7. How it works together: customer/staff workflow diagram */}
          {study.workflowDiagram ? (
            <section className="pv-subpage-band" aria-labelledby="cs-workflow-heading">
              <h2 id="cs-workflow-heading" className="pv-subpage-h2">
                {study.workflowDiagram.title}
              </h2>
              <figure className="pv-prose-figure">
                <div className="pv-work-shot-wrap">
                  <img
                    src={study.workflowDiagram.src}
                    alt={study.workflowDiagram.alt}
                    width={study.workflowDiagram.width}
                    height={study.workflowDiagram.height}
                    loading="lazy"
                    decoding="async"
                    className="pv-work-shot-img"
                  />
                </div>
                <figcaption className="pv-cs-figcaption">
                  {study.workflowDiagram.caption}
                </figcaption>
              </figure>
              <div className="pv-two-col-cards pv-mt-20">
                {study.workflowDiagram.steps.map((step) => (
                  <article key={step.label} className="pv-surface-box pv-stack-sm">
                    <h3 className="pv-card-h pv-card-h--md">{step.label}</h3>
                    <p className="pv-card-p">{step.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* 8. Business impact: measured search/coverage outcomes strictly separated from qualitative enablement */}
          {study.businessImpact ? (
            <section className="pv-subpage-band" aria-labelledby="cs-impact-heading">
              <h2 id="cs-impact-heading" className="pv-subpage-h2">
                {study.businessImpact.title}
              </h2>
              <div className="pv-two-col-cards">
                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">Measured data</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {study.businessImpact.measuredTitle}
                  </h3>
                  <ul className="pv-check-list pv-list-sm">
                    {study.businessImpact.measuredBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">How the team works</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {study.businessImpact.enablementTitle}
                  </h3>
                  <ul className="pv-check-list pv-list-sm">
                    {study.businessImpact.enablementBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
              <p className="pv-card-note-box pv-mt-20">
                {study.businessImpact.scopeNote}
              </p>
            </section>
          ) : null}

          {/* 9. Ownership & cost implications */}
          <section className="pv-subpage-band" aria-labelledby="cs-ownership-heading">
            <h2 id="cs-ownership-heading" className="pv-subpage-h2">
              {study.ownershipCost?.title || 'Ownership and ongoing cost implications'}
            </h2>

            {study.ownershipCost ? (
              <div className="pv-two-col-cards">
                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">Removed or avoided SaaS costs</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {study.ownershipCost.removedTitle}
                  </h3>
                  <ul className="pv-check-list pv-list-sm">
                    {study.ownershipCost.removedBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">Remaining ongoing costs</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {study.ownershipCost.ongoingTitle}
                  </h3>
                  <ul className="pv-check-list pv-list-sm">
                    {study.ownershipCost.ongoingBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            ) : null}

            {study.saasComparison ? (
              <div className="pv-prose-table-wrap pv-mt-20">
                <table className="pv-comparison-table">
                  <thead>
                    <tr>
                      {study.saasComparison.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {study.saasComparison.rows.map((row, idx) => (
                      <tr key={idx}>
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
            ) : null}
          </section>

          {study.quote ? <TestimonialBlock testimonials={[study.quote]} heading="Client perspective" /> : null}

          {/* 10. Visual gallery: redacted/sanitized screenshots & keyboard-accessible walkthrough */}
          {showInteractive ? (
            <section className="pv-subpage-band" aria-labelledby="cs-gallery-heading">
              <h2 id="cs-gallery-heading" className="pv-subpage-h2">
                Visual gallery and interactive system walkthrough
              </h2>
              <CaseStudyShowcases slug={study.slug} />
            </section>
          ) : null}

          {/* 4. 2–4 dated, sourced evidence cards referencing content/claims.ts */}
          {approvedClaims.length > 0 ? (
            <section className="pv-subpage-band" aria-labelledby="cs-evidence-heading">
              <h2 id="cs-evidence-heading" className="pv-subpage-h2">
                Sources and reporting periods
              </h2>
              <div className="pv-two-col-cards">
                {approvedClaims.map((claim) => (
                  <article key={claim.claimId} className="pv-surface-box pv-stack-sm pv-stack-start">
                    <span className="pv-work-bp-kicker">
                      {`${claim.dateWindow}`}
                    </span>
                    <p className="pv-card-p pv-card-p--text">
                      {claim.statement}
                    </p>
                    <p className="pv-growth-status">
                      {`${claim.sourceRef}.`}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* 11. Technical implementation & methodology appendix */}
          <section className="pv-subpage-band" aria-labelledby="cs-appendix-heading">
            <h2 id="cs-appendix-heading" className="pv-subpage-h2">
              How the system works
            </h2>
            <p className="pv-card-p--subwide">
              Explore the design decisions, integrations and operational limits behind the system.
            </p>

            {Array.isArray(study.pillars) && study.pillars.length ? (
              <div className="pv-cs-pillars">
                {study.pillars.map((pillar) => (
                  <article key={pillar.id} id={pillar.id} className="pv-surface-box pv-stack-lg pv-stack-start">
                    <div>
                      <span className="pv-work-bp-kicker pv-kicker-mb-6">
                        {pillar.kicker}
                      </span>
                      <h3 className="pv-card-h pv-card-h--lg">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="pv-card-p pv-card-p--md">
                      <InlineText text={pillar.summary} />
                    </p>
                    <ul className="pv-check-list pv-list-sm">
                      {pillar.highlights.map((item) => (
                        <li key={item}>
                          <InlineText text={item} />
                        </li>
                      ))}
                    </ul>
                    {pillar.guardrailNote ? (
                      <p className="pv-card-note-box">
                        {pillar.guardrailNote}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}

            <div className="pv-two-col-cards pv-mt-20">
              <div className="pv-surface-box pv-stack-xl pv-stack-start">
                <div>
                  <span className="pv-work-bp-kicker pv-kicker-mb-6">
                    Technology stack
                  </span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    Verified stack &amp; platform layers
                  </h3>
                </div>
                <div className="pv-work-tags">
                  {study.stack.map((tech) => (
                    <span key={tech} className="pv-work-tag">
                      {tech.endsWith('.') ? tech : `${tech}.`}
                    </span>
                  ))}
                </div>
                {Array.isArray(study.sources) && study.sources.length ? (
                  <div className="pv-stack-sm">
                    <span className="pv-work-bp-kicker">Technical documentation references</span>
                    <ul className="pv-check-list pv-list-sm">
                      {study.sources.map((src) => (
                        <li key={src.url}>
                          <a href={src.url} target="_blank" rel="noopener" className="pv-inline-link">
                            {src.label}
                          </a>
                          {src.claim ? `: ${src.claim}` : '.'}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="pv-surface-box pv-stack-lg pv-stack-start">
                <span className="pv-work-bp-kicker">Audit &amp; measurement notes</span>
                <h3 className="pv-card-h pv-card-h--lg">
                  Verified scope boundaries
                </h3>
                <ul className="pv-check-list pv-list-sm">
                  {(study.verificationNotes || []).map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <AuthorByline
                  authorId={study.author}
                  reviewerId={study.reviewedBy}
                  editorId={study.editorId}
                  publishedAt={study.publishedAt}
                  updatedAt={study.updatedAt}
                  label="Technically reviewed by"
                />
              </div>
            </div>

            {Array.isArray(study.nextStepsBacklog) && study.nextStepsBacklog.length ? (
              <div className="pv-surface-box pv-stack-md pv-stack-start pv-mt-20">
                <span className="pv-work-bp-kicker">Honest engineering backlog</span>
                <h3 className="pv-card-h pv-card-h--lg">
                  What we would tackle next
                </h3>
                <ul className="pv-check-list pv-list-md">
                  {study.nextStepsBacklog.map((item) => (
                    <li key={item}>
                      <InlineText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {Array.isArray(study.faqs) && study.faqs.length ? (
            <section className="pv-subpage-band" aria-labelledby="cs-faq-heading">
              <h2 id="cs-faq-heading" className="pv-subpage-h2">
                Project questions
              </h2>
              <div className="pv-faq-grid">
                {study.faqs.map((faq, idx) => (
                  <details key={faq.question} className="pv-faq-card pv-faq-details" open={idx === 0}>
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
            </section>
          ) : null}

          {/* 12. Relevant services, solutions, tools & CTAs */}
          <aside className="pv-subpage-band" aria-labelledby="cs-next-heading">
            <h2 id="cs-next-heading" className="pv-subpage-h2">
              Relevant services, tools, and related client work
            </h2>

            <div className="pv-surface-box pv-stack-lg pv-mb-12">
              <span className="pv-work-bp-kicker">Explore related services, workflows, and calculators</span>
              <div className="pv-work-tags">
                {serviceItems.map((svc) => {
                  const anchor = study.serviceAnchors?.[svc.slug] || `Explore ${svc.title.toLowerCase()}`;
                  return (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="pv-filter-pill pv-pill-link"
                    >
                      {anchor.endsWith('.') ? anchor : `${anchor}.`}
                    </Link>
                  );
                })}
                {(study.relatedSolutions || []).map((sol) => (
                  <Link
                    key={sol.slug}
                    href={`/solutions/${sol.slug}`}
                    className="pv-filter-pill pv-pill-link"
                  >
                    {sol.label.endsWith('.') ? sol.label : `${sol.label}.`}
                  </Link>
                ))}
                {(study.relatedTools || []).map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="pv-filter-pill pv-pill-link"
                  >
                    {tool.label.endsWith('.') ? tool.label : `${tool.label}.`}
                  </Link>
                ))}
              </div>
            </div>

            {(relatedPosts.length || otherStudies.length) ? (
              <div className="pv-auto-grid pv-mt-20">
                {otherStudies.map((other) => (
                  <article key={other.slug} className="pv-surface-box pv-stack-md">
                    <span className="pv-work-bp-kicker">Case study · {other.client}</span>
                    <h3 className="pv-card-h pv-card-h--md">{other.title}</h3>
                    <Link className="pv-work-bp-link" href={`/case-studies/${other.slug}`}>
                      <span>{`Read the ${other.client} case study`}</span>
                      <ArrowRightIcon />
                    </Link>
                  </article>
                ))}
                {relatedPosts.map((post) => (
                  <article key={post.slug} className="pv-surface-box pv-stack-md">
                    <span className="pv-work-bp-kicker">Guide · {getPostReadingTime(post)}</span>
                    <h3 className="pv-card-h pv-card-h--md">{post.title}</h3>
                    <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                      <span>{`Read guide: ${post.title}`}</span>
                      <ArrowRightIcon />
                    </Link>
                  </article>
                ))}
              </div>
            ) : null}
          </aside>

          <aside className="pv-subpage-band pv-subpage-band--last" aria-labelledby="cs-cta-heading">
            <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
              <div className="pv-stack-lg pv-max-58">
                <h2 id="cs-cta-heading" className="pv-subpage-h2 pv-m-0">
                  {study.ctaTitle || 'Ready to build a system your team owns?'}
                </h2>
                <p className="pv-card-p">
                  {study.ctaDescription ||
                    'Whether replacing disconnected subscriptions, launching customer portals, or improving local Google visibility, speak directly with our senior team.'}
                </p>
                <div className="pv-subpage-actions">
                  <Link className="btn-primary" href={contactHref}>
                    {result?.action || 'Let’s talk about your business'}
                  </Link>
                  <Link className="btn-secondary" href="/pricing">
                    Compare fixed quotes &amp; plans
                  </Link>
                  <Link className="btn-secondary" href="/case-studies">
                    Browse all case studies
                  </Link>
                  <ProboContextTrigger
                    label="Review a similar plan with Probo"
                    contextType="case-study"
                    contextId={study.slug}
                    promptHint={`Compare my business needs against the ${study.client} case study and suggest sensible first steps.`}
                  />
                </div>
              </div>
              <ProboCameo
                variant="contact"
                sceneKey="software"
                width={180}
                height={180}
                caption="Architecture review with Probo"
                className="pv-cameo-auto"
                mobileStatic
              />
            </div>
          </aside>
        </Container>
      </SubpageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
    </>
  );
}
