import { quoteLink } from '../../../../../lib/lead-context';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Container from '../../../../../components/shared/Container';
import ProboCameo from '../../../../../components/shared/ProboCameo';
import Reveal from '../../../../../components/shared/Reveal';
import SubpageLayout from '../../../../../components/shared/SubpageLayout';
import AuthorByline from '../../../../../components/shared/AuthorByline';
import BlogDiagramCard from '../../../../../components/blog/BlogDiagramCard';
import BodyBlocks, { getGuideH2Text, renderBodyBlock } from '../../../../../components/blog/BodyBlocks';
import { ArrowRightIcon } from '../../../../../components/work/WorkStaticPrimitives';
import { getPublishedPosts, getPostBySlug, getPostReadingTime } from '../../../../../content/posts';
import { getServiceBySlug } from '../../../../../content/services';
import { getCaseStudyBySlug } from '../../../../../content/case-studies';
import {
  buildMetadata,
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
} from '../../../../../lib/seo';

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
    ogTitle: post.ogTitle,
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
  const contactHref = quoteLink(post.relatedServiceSlug || 'custom-software-development','nextjs-audit');
  const ctaLabel = post.ctaLabel || 'Scope a similar build';

  const tocItems = (post.body || [])
    .filter((b) => b && typeof b === 'object' && b.type === 'h2' && b.id && b.text)
    .map((b) => ({ ...b, text: getGuideH2Text(b) }));

  return (
    <>
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={post.evidence?.length}>
      <div className="pv-reading-progress" aria-hidden="true" />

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
              <Link className="btn-primary" data-placement="guide" href={contactHref}>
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
              <BodyBlocks blocks={post.body} />
              {Array.isArray(post.faqs) && post.faqs.length > 0 ? (
                <section aria-label="Frequently asked questions" className="pv-stack-lg pv-mt-12">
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
                  <span className="pv-work-bp-kicker pv-kicker-mb-10">
                    {takeawaysHeading}
                  </span>
                  <ul className="pv-check-list pv-list-md">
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
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              Apply this architecture
            </span>
            <p id="blog-related-proof-heading" className="pv-subpage-h2">
              Related capability &amp; shipped proof
            </p>
            <div className="pv-two-col-cards">
              {relatedService ? (
                <article className="pv-surface-box pv-stack-sm">
                  <span className="pv-work-bp-kicker">Service capability</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {relatedService.title}
                  </h3>
                  <p className="pv-card-p pv-card-p--sm">
                    {relatedService.shortLine}
                  </p>
                  <Link className="pv-work-bp-link" href={`/services/${relatedService.slug}`}>
                    <span>Explore {relatedService.title}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              ) : null}

              {relatedStudy && relatedStudy.published && !relatedStudy.sample ? (
                <article className="pv-surface-box pv-stack-sm">
                  <span className="pv-work-bp-kicker">Verified case study · {relatedStudy.client}</span>
                  <h3 className="pv-card-h pv-card-h--lg">
                    {relatedStudy.title}
                  </h3>
                  <p className="pv-card-p pv-card-p--sm">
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
                <article key={other.slug} className="pv-surface-box pv-stack-sm">
                  <span className="pv-work-bp-kicker">
                    {other.category || 'Guide'} · {getPostReadingTime(other)}
                  </span>
                  <h3 className="pv-card-h pv-card-h--md">
                    <Link href={`/blog/${other.slug}`} className="pv-inherit-link">
                      {other.title}
                    </Link>
                  </h3>
                  <p className="pv-card-p pv-card-p--sm">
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
          <div className="pv-surface-box pv-banner-row pv-banner-row--gap20">
            <div className="pv-stack-md pv-max-60">
              <span className="pv-work-bp-kicker">Written scope in 1 business day</span>
              <p id="blog-closing-cta" className="pv-subpage-h2 pv-m-0">
                Ready to put this into production?
              </p>
              <p className="pv-card-p">
                Fixed project quotes for new builds, monthly contracts for ongoing SEO and ads, zero hourly billing, and 100% source code ownership.
              </p>
            </div>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" data-placement="guide" href={contactHref}>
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
