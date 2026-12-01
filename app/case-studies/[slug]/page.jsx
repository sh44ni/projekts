import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../components/shared/Container';
import ProboCameo from '../../../components/shared/ProboCameo';
import Reveal from '../../../components/shared/Reveal';
import SubpageLayout from '../../../components/shared/SubpageLayout';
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
    editorId: study.editorId,
  });
  const faqSchema = Array.isArray(study.faqs) && study.faqs.length ? buildFaqSchema(study.faqs) : null;

  const serviceItems = SERVICES.filter((svc) => study.services.includes(svc.slug));
  const relatedPosts = getPublishedPosts().filter(
    (post) =>
      post.relatedCaseStudySlug === study.slug ||
      (post.relatedServiceSlug && study.services.includes(post.relatedServiceSlug))
  );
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
      <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={study.evidence?.length}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />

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
                    <p style={{ margin: '6px 0 0', color: 'var(--text)', fontWeight: 500 }}>{fact.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          <Reveal as="section" className="pv-subpage-band" aria-label="Snapshot summary">
            <div className="pv-three-col-cards">
              <article className="pv-surface-box">
                <span className="pv-work-bp-kicker">Challenge</span>
                <p style={{ margin: '8px 0 0', color: 'var(--muted)', lineHeight: 1.6 }}>{study.problem}</p>
              </article>
              <article className="pv-surface-box">
                <span className="pv-work-bp-kicker">What we built</span>
                <p style={{ margin: '8px 0 0', color: 'var(--muted)', lineHeight: 1.6 }}>{study.approach}</p>
              </article>
              <article className="pv-surface-box">
                <span className="pv-work-bp-kicker">Outcome</span>
                <p style={{ margin: '8px 0 0', color: 'var(--text)', lineHeight: 1.6 }}>{study.result}</p>
              </article>
            </div>
          </Reveal>

          <Reveal as="aside" className="pv-subpage-band pv-subpage-band--last" aria-label="Next step">
            <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div style={{ display: 'grid', gap: '6px' }}>
                <p className="pv-subpage-h2" style={{ margin: 0 }}>
                  {study.ctaTitle || 'Planning a similar platform?'}
                </p>
                <p style={{ margin: 0, color: 'var(--muted)' }}>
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
    );
  }

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={study.evidence?.length}>
      <div className="pv-reading-progress" aria-hidden="true" />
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

            {Array.isArray(study.metrics) && study.metrics.length ? (
              <div className="pv-work-metrics pv-work-metrics--ledger" style={{ width: '100%' }}>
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

          <div style={{ minWidth: 0 }}>
            <WorkPreviewVisual entry={study} variant="featured" surface="hero" priority />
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
                  <p style={{ margin: '6px 0 0', color: 'var(--text)', fontWeight: 500 }}>{fact.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="cs-overview-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Engagement breakdown
          </span>
          <h2 id="cs-overview-heading" className="pv-subpage-h2">
            Problem, engineering approach &amp; verified outcome
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}
          >
            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                01 · Challenge
              </span>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.62 }}>
                <InlineText text={study.problem} />
              </p>
            </article>

            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                02 · Architecture
              </span>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.62 }}>
                <InlineText text={study.approach} />
              </p>
            </article>

            <article className="pv-surface-box">
              <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
                03 · Outcome
              </span>
              <p style={{ margin: 0, color: 'var(--text)', lineHeight: 1.62 }}>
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
            <div style={{ display: 'grid', gap: '14px', maxWidth: '72ch' }}>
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
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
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
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Technical deep dives
            </span>
            <h2 id="cs-pillars-heading" className="pv-subpage-h2">
              Delivered modules &amp; engineering decisions
            </h2>
            <div className="pv-cs-pillars">
              {study.pillars.map((pillar) => (
                <article key={pillar.id} id={pillar.id} className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
                  <div>
                    <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '6px' }}>
                      {pillar.kicker}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.18rem', color: 'var(--text)' }}>
                      {pillar.title}
                    </h3>
                  </div>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.93rem', lineHeight: 1.58 }}>
                    <InlineText text={pillar.summary} />
                  </p>
                  <ul className="pv-check-list" style={{ fontSize: '0.9rem' }}>
                    {pillar.highlights.map((item) => (
                      <li key={item}>
                        <InlineText text={item} />
                      </li>
                    ))}
                  </ul>
                  {pillar.guardrailNote ? (
                    <p
                      style={{
                        margin: 0,
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(185, 166, 255, 0.06)',
                        border: '1px solid rgba(185, 166, 255, 0.16)',
                        color: 'var(--lavender)',
                        fontSize: '0.82rem',
                        lineHeight: 1.5,
                      }}
                    >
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
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Interface captures
            </span>
            <h2 id="cs-gallery-heading" className="pv-subpage-h2">
              Shipped screens &amp; flows
            </h2>
            <div
              className="pv-cs-shot-grid"
              style={
                study.gallery.length === 1
                  ? { gridTemplateColumns: 'minmax(0, 1fr)' }
                  : undefined
              }
            >
              {study.gallery.map((shot, idx) => (
                <figure
                  key={shot.id}
                  className="pv-cs-figure"
                  style={
                    study.gallery.length === 3 && idx === 0
                      ? { gridColumn: '1 / -1' }
                      : undefined
                  }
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
            <div className="pv-surface-box" style={{ display: 'grid', gap: '14px', alignContent: 'start' }}>
              <div>
                <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '6px' }}>
                  Technology &amp; services
                </span>
                <h2 id="cs-stack-heading" className="pv-subpage-h2" style={{ marginBottom: '12px' }}>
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
              <div className="pv-work-tags" style={{ marginTop: '4px' }}>
                {serviceItems.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="pv-filter-pill"
                    style={{ textDecoration: 'none' }}
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
              <span className="pv-work-bp-kicker">Audit &amp; measurement notes</span>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
                Verified scope boundaries
              </h3>
              <ul className="pv-check-list" style={{ fontSize: '0.9rem' }}>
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
                <article className="pv-surface-box" style={{ display: 'grid', gap: '10px', alignContent: 'start' }}>
                  <span className="pv-work-bp-kicker">Honest engineering backlog</span>
                  <h2 className="pv-subpage-h2" style={{ margin: 0, fontSize: '1.22rem' }}>
                    What we would tackle next
                  </h2>
                  <ul className="pv-check-list" style={{ fontSize: '0.92rem' }}>
                    {study.nextStepsBacklog.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ) : null}
              {Array.isArray(study.idealFor) && study.idealFor.length ? (
                <article className="pv-surface-box" style={{ display: 'grid', gap: '10px', alignContent: 'start' }}>
                  <span className="pv-work-bp-kicker">Built for businesses like yours</span>
                  <h2 className="pv-subpage-h2" style={{ margin: 0, fontSize: '1.22rem' }}>
                    Where this architecture fits best
                  </h2>
                  <ul className="pv-check-list" style={{ fontSize: '0.92rem' }}>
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
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px',
              }}
            >
              {otherStudies.map((other) => (
                <article key={other.slug} className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
                  <span className="pv-work-bp-kicker">Case study · {other.client}</span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>{other.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {other.headline}
                  </p>
                  <Link className="pv-work-bp-link" href={`/case-studies/${other.slug}`}>
                    <span>Read {other.client} case study</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ))}
              {relatedPosts.map((post) => (
                <article key={post.slug} className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
                  <span className="pv-work-bp-kicker">Guide · {getPostReadingTime(post)}</span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>{post.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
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
          <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ display: 'grid', gap: '12px', maxWidth: '58ch' }}>
              <p id="cs-cta-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                {study.ctaTitle || 'Ready to own your custom platform & search growth?'}
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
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
              style={{ flex: '0 0 auto', marginInline: 'auto' }}
              mobileStatic
            />
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
