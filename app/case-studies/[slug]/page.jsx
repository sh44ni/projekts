import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../components/shared/Container';
import ProboCameo from '../../../components/shared/ProboCameo';
import Reveal from '../../../components/shared/Reveal';
import SubpageLayout from '../../../components/shared/SubpageLayout';
import AuthorByline from '../../../components/shared/AuthorByline';
import TestimonialBlock from '../../../components/shared/TestimonialBlock';
import CaseStudyShowcases from '../../../components/case-studies/CaseStudyShowcases';
import {
  AnimatedMetric,
  ArrowRightIcon,
  ClientMark,
} from '../../../components/work/WorkStaticPrimitives';
import { WorkPreviewVisual } from '../../../components/work/WorkPrimitives';
import {
  getPublishedCaseStudies,
  getCaseStudyBySlug,
} from '../../../content/case-studies';
import { getPublishedPosts, getPostReadingTime } from '../../../content/posts';
import { CLIENTS } from '../../../content/clients';
import { SERVICES } from '../../../content/services';
import InlineText from '../../../lib/inline-text';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
} from '../../../lib/seo';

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
    description: study.metaDescription || study.headline,
    path: `/case-studies/${study.slug}`,
    published: Boolean(study.published && !study.sample),
    type: 'article',
    publishedTime: study.publishedAt,
    modifiedTime: study.updatedAt || study.publishedAt,
    author: study.author || study.editorId,
  });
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

  const serviceItems = SERVICES.filter((svc) => study.services.includes(svc.slug));
  const postRank = (p) => (p.relatedCaseStudySlug === study.slug ? 0 : p.isPillar ? 1 : 2);
  const relatedPosts = getPublishedPosts()
    .filter(
      (post) =>
        post.relatedCaseStudySlug === study.slug ||
        (post.relatedServiceSlug && study.services.includes(post.relatedServiceSlug))
    )
    .sort((a, b) => postRank(a) - postRank(b))
    .slice(0, 4);
  const otherStudies = getPublishedCaseStudies().filter((item) => item.slug !== study.slug);
  const contactHref = `/contact?service=${study.services[0] || 'custom-software-development'}`;
  const showExplorer = study.slug === 'glitz-and-glamour-studio';

  const factItems = [
    study.industry ? { label: 'Industry', value: study.industry } : null,
    study.location ? { label: 'Location', value: study.location } : null,
    study.engagementStart ? { label: 'Started', value: study.engagementStart } : null,
    study.duration ? { label: 'Duration', value: study.duration } : null,
    Array.isArray(study.team) && study.team.length ? { label: 'Team', value: study.team.join(', ') } : null,
    study.domain ? { label: 'Live domain', value: study.domain } : null,
  ].filter(Boolean);

  if (study.kind === 'snapshot') {
    return (
      <>
        <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={study.evidence?.length}>
          <Container>
            <header className="pv-subpage-hero-split">
              <div className="pv-subpage-hero-copy">
                <ClientMark entry={study} clients={CLIENTS} showLocation />
                <div className="pv-work-tags">
                  {study.tags.map((tag) => (
                    <span key={tag} className="pv-work-tag">
                      {tag}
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
                <div className="pv-subpage-actions">
                  <Link className="btn-primary" href={contactHref}>
                    Build something similar
                  </Link>
                  <Link className="btn-secondary" href="/case-studies">
                    All case studies
                  </Link>
                </div>
              </div>
            </header>

            {factItems.length ? (
              <Reveal as="section" className="pv-subpage-band" aria-label="Project facts">
                <div className="pv-three-col-cards">
                  {factItems.map((fact) => (
                    <div key={fact.label} className="pv-surface-box">
                      <span className="pv-work-bp-kicker">{fact.label}</span>
                      <p className="pv-card-p--sub">{fact.value}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}

            <Reveal as="section" className="pv-subpage-band" aria-label="Snapshot summary">
              <div className="pv-three-col-cards">
                <article className="pv-surface-box">
                  <span className="pv-work-bp-kicker">Challenge</span>
                  <p className="pv-card-p--top">{study.problem}</p>
                </article>
                <article className="pv-surface-box">
                  <span className="pv-work-bp-kicker">What we built</span>
                  <p className="pv-card-p--top">{study.approach}</p>
                </article>
                <article className="pv-surface-box">
                  <span className="pv-work-bp-kicker">Outcome</span>
                  <p className="pv-card-p--top-text">{study.result}</p>
                </article>
              </div>
            </Reveal>

            <Reveal as="aside" className="pv-subpage-band pv-subpage-band--last" aria-label="Next step">
              <div className="pv-surface-box pv-banner-row">
                <div className="pv-stack-xs">
                  <p className="pv-subpage-h2 pv-m-0">
                    {study.ctaTitle || 'Planning a similar platform?'}
                  </p>
                  <p className="pv-card-p">
                    {study.ctaDescription || 'Request an architecture walkthrough and fixed milestone quote within 1 business day.'}
                  </p>
                </div>
                <Link className="btn-primary" href={contactHref}>
                  Start a project
                </Link>
              </div>
            </Reveal>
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
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <ClientMark entry={study} clients={CLIENTS} />

            <div className="pv-work-tags">
              {study.tags.map((tag) => (
                <span key={tag} className="pv-work-tag">
                  {tag}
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
                Build something similar
              </Link>
              <Link className="btn-secondary" href="/case-studies">
                All case studies
              </Link>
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

        {factItems.length > 0 ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-facts-heading">
            <h2 id="cs-facts-heading" className="pv-subpage-h2">
              At a glance
            </h2>
            <div className="pv-three-col-cards">
              {factItems.map((fact) => (
                <div key={fact.label} className="pv-surface-box">
                  <span className="pv-work-bp-kicker">{fact.label}</span>
                  <p className="pv-card-p--sub">{fact.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-overview-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Engagement breakdown
          </span>
          <h2 id="cs-overview-heading" className="pv-subpage-h2">
            Problem, engineering approach &amp; verified outcome
          </h2>

          <div
            className="pv-auto-grid"
          >
            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker pv-kicker-mb-8">
                01 · Challenge
              </span>
              <p className="pv-card-p pv-card-p--flush">
                <InlineText text={study.problem} />
              </p>
            </article>

            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker pv-kicker-mb-8">
                02 · Architecture
              </span>
              <p className="pv-card-p pv-card-p--flush">
                <InlineText text={study.approach} />
              </p>
            </article>

            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker pv-kicker-mb-8">
                03 · Outcome
              </span>
              <p className="pv-card-p pv-card-p--text">
                <InlineText text={study.result} />
              </p>
            </article>
          </div>
        </Reveal>

        {study.beforeDayCopy ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-before-heading">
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
          </Reveal>
        ) : null}

        {study.saasComparison ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-saas-compare-heading">
            <h2 id="cs-saas-compare-heading" className="pv-subpage-h2">
              {study.saasComparison.title}
            </h2>
            <div className="pv-prose-table-wrap">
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
          </Reveal>
        ) : null}

        {study.quote ? <TestimonialBlock testimonials={[study.quote]} heading="Client perspective" /> : null}

        {showExplorer ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-interactive-heading">
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Live system walkthrough
            </span>
            <h2 id="cs-interactive-heading" className="pv-subpage-h2">
              Interactive architecture &amp; workflow explorer
            </h2>
            <CaseStudyShowcases slug={study.slug} />
          </Reveal>
        ) : null}

        {Array.isArray(study.pillars) && study.pillars.length ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-pillars-heading">
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Technical deep dives
            </span>
            <h2 id="cs-pillars-heading" className="pv-subpage-h2">
              Delivered modules &amp; engineering decisions
            </h2>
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
          </Reveal>
        ) : null}

        {Array.isArray(study.gallery) && study.gallery.length ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-gallery-heading">
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Interface captures
            </span>
            <h2 id="cs-gallery-heading" className="pv-subpage-h2">
              Shipped screens &amp; flows
            </h2>
            <div
              className={study.gallery.length === 1 ? 'pv-cs-shot-grid pv-single-col' : 'pv-cs-shot-grid'}
            >
              {study.gallery.map((shot, idx) => (
                <figure
                  key={shot.id}
                  className={study.gallery.length === 3 && idx === 0 ? 'pv-cs-figure pv-full-span' : 'pv-cs-figure'}
                >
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
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-stack-heading">
          <div className="pv-two-col-cards">
            <div className="pv-surface-box pv-stack-xl pv-stack-start">
              <div>
                <span className="pv-work-bp-kicker pv-kicker-mb-6">
                  Technology &amp; services
                </span>
                <h2 id="cs-stack-heading" className="pv-subpage-h2 pv-mb-12">
                  Stack &amp; capabilities deployed
                </h2>
              </div>
              <div className="pv-work-tags">
                {study.stack.map((tech) => (
                  <span key={tech} className="pv-work-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pv-work-tags pv-mt-4">
                {serviceItems.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="pv-filter-pill pv-pill-link"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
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
            </div>
          </div>
        </Reveal>

        {(Array.isArray(study.nextStepsBacklog) && study.nextStepsBacklog.length) ||
        (Array.isArray(study.idealFor) && study.idealFor.length) ? (
          <Reveal as="section" className="pv-subpage-band" aria-label="Roadmap and industry fit">
            <div className="pv-two-col-cards">
              {Array.isArray(study.nextStepsBacklog) && study.nextStepsBacklog.length ? (
                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">Honest engineering backlog</span>
                  <h2 className="pv-subpage-h2 pv-m-0 pv-card-h--xl">
                    What we would tackle next
                  </h2>
                  <ul className="pv-check-list pv-list-md">
                    {study.nextStepsBacklog.map((item) => (
                      <li key={item}>
                        <InlineText text={item} />
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
              {Array.isArray(study.idealFor) && study.idealFor.length ? (
                <article className="pv-surface-box pv-stack-md pv-stack-start">
                  <span className="pv-work-bp-kicker">Built for businesses like yours</span>
                  <h2 className="pv-subpage-h2 pv-m-0 pv-card-h--xl">
                    Where this architecture fits best
                  </h2>
                  <ul className="pv-check-list pv-list-md">
                    {study.idealFor.map((item) => (
                      <li key={item}>
                        <InlineText text={item} />
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
            </div>
          </Reveal>
        ) : null}

        {Array.isArray(study.faqs) && study.faqs.length ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-faq-heading">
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
          </Reveal>
        ) : null}

        {(relatedPosts.length || otherStudies.length) ? (
          <Reveal as="aside" className="pv-subpage-band" aria-labelledby="cs-next-heading">
            <p id="cs-next-heading" className="pv-subpage-h2">
              Related guides &amp; client work
            </p>
            <div
              className="pv-auto-grid"
            >
              {otherStudies.map((other) => (
                <article key={other.slug} className="pv-surface-box pv-stack-md">
                  <span className="pv-work-bp-kicker">Case study · {other.client}</span>
                  <h3 className="pv-card-h pv-card-h--md">{other.title}</h3>
                  <p className="pv-card-p pv-card-p--sm">
                    {other.headline}
                  </p>
                  <Link className="pv-work-bp-link" href={`/case-studies/${other.slug}`}>
                    <span>Read {other.client} case study</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ))}
              {relatedPosts.map((post) => (
                <article key={post.slug} className="pv-surface-box pv-stack-md">
                  <span className="pv-work-bp-kicker">Guide · {getPostReadingTime(post)}</span>
                  <h3 className="pv-card-h pv-card-h--md">{post.title}</h3>
                  <p className="pv-card-p pv-card-p--sm">
                    {post.excerpt}
                  </p>
                  <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                    <span>Read: {post.title}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal as="aside" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="cs-cta-heading">
          <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
            <div className="pv-stack-lg pv-max-58">
              <p id="cs-cta-heading" className="pv-subpage-h2 pv-m-0">
                {study.ctaTitle || 'Ready to own your custom platform & search growth?'}
              </p>
              <p className="pv-card-p">
                {study.ctaDescription ||
                  'Whether replacing fragmented SaaS tools, shipping web and mobile products, or scaling organic and paid search, talk directly with our senior engineers.'}
              </p>
              <div className="pv-subpage-actions">
                <Link className="btn-primary" href={contactHref}>
                  Start a project
                </Link>
                <Link className="btn-secondary" href="/case-studies">
                  Back to case studies
                </Link>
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
        </Reveal>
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
