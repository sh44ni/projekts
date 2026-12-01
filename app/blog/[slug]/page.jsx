import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../components/shared/Container';
import ProboCameo from '../../../components/shared/ProboCameo';
import Reveal from '../../../components/shared/Reveal';
import SubpageLayout from '../../../components/shared/SubpageLayout';
import AuthorByline from '../../../components/shared/AuthorByline';
import BlogDiagramCard from '../../../components/blog/BlogDiagramCard';
import { ArrowRightIcon } from '../../../components/work/WorkStaticPrimitives';
import { getPublishedPosts, getPostBySlug, getPostReadingTime } from '../../../content/posts';
import { getServiceBySlug } from '../../../content/services';
import { getCaseStudyBySlug } from '../../../content/case-studies';
import InlineText from '../../../lib/inline-text';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
} from '../../../lib/seo';

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({
    slug: post.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: 'Article not found',
      path: `/blog/${slug}`,
      published: false,
    });
  }

  return buildMetadata({
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    published: Boolean(post.published),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
    author: post.author || post.editorId,
  });
}

function getTakeawaysHeading(category) {
  if (category === 'SEO & Ads') return 'Key SEO & ads takeaways';
  if (category === 'Software & MVP' || category === 'Mobile & AI') return 'Key engineering takeaways';
  return 'Key takeaways';
}

function collectFaqs(post) {
  const list = Array.isArray(post.faqs) ? [...post.faqs] : [];
  if (Array.isArray(post.body)) {
    for (const block of post.body) {
      if (block && typeof block === 'object' && block.type === 'faq' && Array.isArray(block.items)) {
        list.push(...block.items);
      }
    }
  }
  return list;
}

function selectRelatedPosts(post) {
  const candidates = getPublishedPosts().filter((p) => p.slug !== post.slug);
  const serviceSet = new Set(
    [post.relatedServiceSlug, ...(post.relatedServiceSlugs || [])].filter(Boolean)
  );

  return candidates
    .map((candidate) => {
      let score = 0;
      if (candidate.relatedServiceSlug && serviceSet.has(candidate.relatedServiceSlug)) {
        score += 3;
      }
      if (candidate.category && candidate.category === post.category) {
        score += 2;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((entry) => entry.candidate);
}

function getGuideH2Text(block) {
  return block?.id === 'primary-reference-notes' ? 'Sources' : block?.text;
}

function renderBodyBlock(block, index) {
  if (typeof block === 'string') {
    return (
      <p
        key={index}
        className="pv-prose-p"
        style={index === 0 ? { color: 'var(--text)', fontSize: '1.06rem' } : undefined}
      >
        <InlineText text={block} />
      </p>
    );
  }

  if (!block || typeof block !== 'object') return null;

  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} id={block.id} className="pv-prose-h2">
          {getGuideH2Text(block)}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} id={block.id} className="pv-prose-h3">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p
          key={index}
          className="pv-prose-p"
          style={index === 0 ? { color: 'var(--text)', fontSize: '1.06rem' } : undefined}
        >
          <InlineText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul key={index} className="pv-check-list" style={{ fontSize: '0.98rem' }}>
          {(block.items || []).map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={index} className="pv-prose-ol">
          {(block.items || []).map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div key={index} className="pv-prose-table-wrap">
          <table className="pv-comparison-table">
            {block.caption ? <caption>{block.caption}</caption> : null}
            <thead>
              <tr>
                {(block.columns || []).map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(block.rows || []).map((row, rIdx) => (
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
      );
    case 'code':
      return (
        <figure key={index} style={{ margin: 0, display: 'grid', gap: '6px' }}>
          <pre className="pv-prose-code">
            <code>{block.code}</code>
          </pre>
          {block.caption ? (
            <figcaption style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case 'callout':
      return (
        <aside key={index} className="pv-prose-callout">
          {block.title ? (
            <strong style={{ color: 'var(--text)', fontSize: '0.96rem' }}>{block.title}</strong>
          ) : null}
          <p className="pv-prose-p" style={{ fontSize: '0.94rem' }}>
            <InlineText text={block.text} />
          </p>
        </aside>
      );
    case 'image':
      return (
        <figure key={index} className="pv-prose-figure">
          <img
            src={block.src}
            alt={block.alt}
            width={block.width || 1280}
            height={block.height || 800}
            loading="lazy"
            decoding="async"
          />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case 'faq':
      return (
        <div key={index} className="pv-faq-grid">
          {(block.items || []).map((faq, fIdx) => (
            <details key={faq.question} className="pv-faq-card pv-faq-details" open={fIdx === 0}>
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
      );
    case 'cta':
      return (
        <div key={index} className="pv-surface-box" style={{ display: 'grid', gap: '10px' }}>
          <strong style={{ fontSize: '1.08rem', color: 'var(--text)' }}>{block.title}</strong>
          <p className="pv-prose-p" style={{ fontSize: '0.94rem' }}>
            <InlineText text={block.text} />
          </p>
          <div>
            <Link className="btn-primary" href={block.href || '/contact'}>
              {block.ctaLabel || 'Start a project'}
            </Link>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights & Guides', href: '/blog' },
    { label: post.title, href: `/blog/${post.slug}` },
  ];

  const allFaqs = collectFaqs(post);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const articleSchema = buildArticleSchema(post);
  const faqSchema = allFaqs.length ? buildFaqSchema(allFaqs) : null;

  const relatedService = post.relatedServiceSlug ? getServiceBySlug(post.relatedServiceSlug) : null;
  const relatedStudy = post.relatedCaseStudySlug ? getCaseStudyBySlug(post.relatedCaseStudySlug) : null;
  const otherPosts = selectRelatedPosts(post);
  const readingTime = getPostReadingTime(post);
  const takeawaysHeading = getTakeawaysHeading(post.category);
  const contactHref = `/contact?service=${post.relatedServiceSlug || 'custom-software-development'}`;
  const ctaLabel = post.ctaLabel || 'Scope a similar build';

  const tocItems = (post.body || [])
    .filter((b) => b && typeof b === 'object' && b.type === 'h2' && b.id && b.text)
    .map((b) => ({ ...b, text: getGuideH2Text(b) }));

  return (
    <SubpageLayout breadcrumbs={breadcrumbs}>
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
            <div className="pv-work-tags">
              {post.category ? <span className="pv-work-tag">{post.category}</span> : null}
              {readingTime ? <span className="pv-work-tag">{readingTime}</span> : null}
              {post.publishedAt ? <span className="pv-work-tag">{post.publishedAt}</span> : null}
            </div>

            <h1 className="pv-subpage-h1">{post.title}</h1>
            <p className="pv-subpage-lead">{post.excerpt}</p>
            <AuthorByline
              authorId={post.author}
              reviewerId={post.reviewedBy}
              editorId={post.editorId}
              publishedAt={post.publishedAt}
              updatedAt={post.updatedAt}
            />

            <div className="pv-subpage-actions">
              <Link className="btn-primary" href={contactHref}>
                {ctaLabel}
              </Link>
              <Link className="btn-secondary" href="/blog">
                All guides
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo workbench matching guide topic">
            <ProboCameo
              variant="service"
              sceneKey={post.proboScene || post.relatedServiceSlug || 'custom-software-development'}
              width={240}
              height={180}
              caption={relatedService ? `${relatedService.title} guide` : 'Projekts Vision engineering note'}
              priority
              mobileStatic
            />
          </aside>
        </header>

        <Reveal as="section" className="pv-subpage-band" aria-label="Architectural overview and article content">
          <div className="pv-blog-article-layout">
            <article className="pv-blog-prose">
              {post.body.map((block, index) => renderBodyBlock(block, index))}
              {Array.isArray(post.faqs) && post.faqs.length > 0 ? (
                <section aria-label="Frequently asked questions" style={{ display: 'grid', gap: '12px', marginTop: '12px' }}>
                  <h2 id="article-faq" className="pv-prose-h2">
                    Frequently asked questions
                  </h2>
                  {renderBodyBlock({ type: 'faq', items: post.faqs }, 'top-faqs')}
                </section>
              ) : null}
            </article>

            <aside className="pv-blog-aside" aria-label="Article navigation and takeaways">
              {tocItems.length > 0 ? (
                <nav className="pv-blog-toc" aria-label="Table of contents">
                  <span className="pv-work-bp-kicker">On this guide</span>
                  <ol>
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}

              <BlogDiagramCard diagram={post.diagram} />

              {Array.isArray(post.takeaways) && post.takeaways.length ? (
                <div className="pv-surface-box">
                  <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '10px' }}>
                    {takeawaysHeading}
                  </span>
                  <ul className="pv-check-list" style={{ fontSize: '0.92rem' }}>
                    {post.takeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Reveal>

        {(relatedService || (relatedStudy && relatedStudy.published && !relatedStudy.sample)) ? (
          <Reveal as="aside" className="pv-subpage-band" aria-labelledby="blog-related-proof-heading">
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              Apply this architecture
            </span>
            <p id="blog-related-proof-heading" className="pv-subpage-h2">
              Related capability &amp; shipped proof
            </p>
            <div className="pv-two-col-cards">
              {relatedService ? (
                <article className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">Service capability</span>
                  <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
                    {relatedService.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {relatedService.shortLine}
                  </p>
                  <Link className="pv-work-bp-link" href={`/services/${relatedService.slug}`}>
                    <span>Explore {relatedService.title}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ) : null}

              {relatedStudy && relatedStudy.published && !relatedStudy.sample ? (
                <article className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">Verified case study · {relatedStudy.client}</span>
                  <h3 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text)' }}>
                    {relatedStudy.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {relatedStudy.headline}
                  </p>
                  <Link className="pv-work-bp-link" href={`/case-studies/${relatedStudy.slug}`}>
                    <span>Read {relatedStudy.client} case study</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ) : null}
            </div>
          </Reveal>
        ) : null}

        {otherPosts.length ? (
          <Reveal as="aside" className="pv-subpage-band" aria-labelledby="blog-more-heading">
            <p id="blog-more-heading" className="pv-subpage-h2">
              Continue reading
            </p>
            <div className="pv-two-col-cards">
              {otherPosts.map((other) => (
                <article key={other.slug} className="pv-surface-box" style={{ display: 'grid', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">
                    {other.category || 'Guide'} · {getPostReadingTime(other)}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>
                    <Link href={`/blog/${other.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {other.title}
                    </Link>
                  </h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {other.excerpt}
                  </p>
                  <Link className="pv-work-bp-link" href={`/blog/${other.slug}`}>
                    <span>Read: {other.title}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal as="aside" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="blog-closing-cta">
          <div className="pv-surface-box" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ display: 'grid', gap: '10px', maxWidth: '60ch' }}>
              <span className="pv-work-bp-kicker">Written scope in 1 business day</span>
              <p id="blog-closing-cta" className="pv-subpage-h2" style={{ margin: 0 }}>
                Ready to put this into production?
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
                Fixed project quotes for new builds, monthly contracts for ongoing SEO and ads, zero hourly billing, and 100% source code ownership.
              </p>
            </div>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href={contactHref}>
                {ctaLabel}
              </Link>
              <Link className="btn-secondary" href="/pricing">
                Fixed quotes &amp; monthly plans
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
