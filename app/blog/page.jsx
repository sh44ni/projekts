import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
import Reveal from '../../components/shared/Reveal';
import SubpageLayout from '../../components/shared/SubpageLayout';
import { ArrowRightIcon } from '../../components/work/WorkStaticPrimitives';
import { getPublishedPosts, getPostReadingTime } from '../../content/posts';
import { LEADERSHIP_TEAM } from '../../content/portfolio';
import { getPublishedServices } from '../../content/services';
import { getPageMeta } from '../../content/page-meta';
import InlineText from '../../lib/inline-text';
import {
  buildBlogSchema,
  buildMetadata,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
} from '../../lib/seo';

export function generateMetadata() {
  const published = getPublishedPosts();
  return buildMetadata({
    title: 'Software, AI & SEO Guides | Projekts Vision Blog',
    description:
      'Engineering and growth guides from Projekts Vision covering software cost, MVPs, React Native vs Flutter, AI guardrails, local SEO, and Meta CAPI.',
    path: '/blog',
    published: published.length > 0,
  });
}

const TOPIC_HUB_INTROS = [
  {
    category: 'Software & MVP',
    title: 'Software architecture, scoping & pricing guides',
    intro:
      'How founders and operations leads evaluate custom internal tools vs off-the-shelf SaaS, structure six-week single-workflow MVPs, and understand why written fixed project quotes beat hourly timesheets.',
    links: [
      { label: 'Custom software', href: '/services/custom-software-development' },
      { label: 'Web apps', href: '/services/web-application-development' },
      { label: 'MVP development', href: '/services/mvp-development' },
      { label: 'Product design', href: '/services/product-design' },
    ],
  },
  {
    category: 'Mobile & AI',
    title: 'Cross-platform mobile apps & guarded AI workflows',
    intro:
      'Practical engineering breakdowns on React Native/Expo vs Flutter, native Apple & Google Wallet passes with explicit operating responsibilities, schema-validated AI workers, and seamless human takeover in live CRM queues.',
    links: [
      { label: 'Mobile app dev', href: '/services/mobile-app-development' },
      { label: 'AI automation', href: '/services/ai-automation' },
    ],
  },
  {
    category: 'SEO & Ads',
    title: 'Technical SEO architecture & server-side attribution',
    intro:
      'Checklists shaped directly inside production Next.js deployments—covering clean programmatic local routes, crawl coverage, single-H1 HTML enforcement, Google Search Console normalization, and Meta CAPI event deduplication.',
    links: [
      { label: 'Technical SEO', href: '/services/search-engine-optimization' },
      { label: 'Google & Meta Ads', href: '/services/paid-advertising' },
    ],
  },
];

const BLOG_CLUSTERS = [
  {
    key: 'Wallet loyalty',
    id: 'cluster-wallet-loyalty',
    title: 'Wallet loyalty architecture & passes',
    intro:
      'Implementation guides covering Apple Wallet (.pkpass + APNs), Google Wallet classes and objects, idempotent appointment stamps, and app-free pass distribution.',
    pillarSlug: 'apple-google-wallet-loyalty-cards-for-business',
    orderedSlugs: [
      'apple-google-wallet-loyalty-cards-for-business',
      'apple-wallet-vs-google-wallet-loyalty-implementation',
      'wallet-passes-vs-loyalty-app',
      'automatic-loyalty-stamps-after-appointment-completion',
    ],
  },
  {
    key: 'Booking & AI',
    id: 'cluster-booking-ai',
    title: 'Booking concierges & guarded AI workflows',
    intro:
      'Production patterns for AI booking assistants, schema-validated tool execution, human takeover queues, and operational guardrails.',
    pillarSlug: 'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
    orderedSlugs: [
      'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
      'ai-workflow-automation-human-in-the-loop-guardrails',
    ],
  },
  {
    key: 'Custom software planning',
    id: 'cluster-custom-software',
    title: 'Custom software planning, MVPs & TCO',
    intro:
      'Cost drivers, build-vs-SaaS total cost comparisons, vendor checklists, MVP scoping, and choosing between a marketing site and a web application.',
    orderedSlugs: [
      'how-much-does-custom-software-development-cost',
      'custom-software-vs-off-the-shelf-saas-tco-guide',
      'how-to-choose-a-software-development-company-checklist',
      'what-is-an-mvp-and-how-do-you-build-one',
      'web-app-vs-website-which-does-your-business-need',
    ],
  },
  {
    key: 'Mobile',
    id: 'cluster-mobile',
    title: 'Mobile app development & cross-platform choices',
    intro:
      'Budget drivers and architectural trade-offs for shipping iOS and Android applications on React Native / Expo or Flutter.',
    orderedSlugs: [
      'how-much-does-it-cost-to-build-a-mobile-app',
      'flutter-vs-react-native-which-should-you-choose',
    ],
  },
  {
    key: 'SEO & Ads',
    id: 'cluster-seo-ads',
    title: 'Technical SEO & server-side paid attribution',
    intro:
      'Next.js indexability verification, URL migration checklists, local SEO architecture, and conversion-tracked Google Ads and Meta CAPI pipelines.',
    orderedSlugs: [
      'programmatic-local-seo-nextjs-technical-checklist',
      'nextjs-vs-wordpress-for-business-sites-portals',
      'check-nextjs-page-indexability',
      'website-migration-url-preservation-checklist',
      'google-ads-vs-meta-ads-for-service-businesses',
      'google-ads-meta-capi-server-side-attribution',
    ],
  },
  {
    key: 'Product design',
    id: 'cluster-product-design',
    title: 'Product design & lean design systems',
    intro:
      'UI/UX discovery through developer-ready handoff, edge-state coverage, and deciding when an early-stage product needs a shared design system.',
    orderedSlugs: [
      'product-design-process-discovery-to-dev-ready-ui',
      'design-systems-for-startups-when-to-build-one',
    ],
  },
];

export default function BlogIndexPage() {
  const rawPosts = [...getPublishedPosts()].sort((a, b) =>
    (b.updatedAt || b.publishedAt || '').localeCompare(a.updatedAt || a.publishedAt || '')
  );

  const publishedPosts = rawPosts.map((post) => {
    const author = post.author
      ? LEADERSHIP_TEAM.find((l) => l.id === post.author || l.name === post.author)
      : null;
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      cluster: post.cluster,
      readingTime: getPostReadingTime(post),
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      authorName: author?.name || '',
      takeaways: post.takeaways?.length ? [post.takeaways[0]] : [],
      diagramSteps: post.diagram?.steps?.length || 0,
    };
  });

  const postBySlug = new Map(publishedPosts.map((p) => [p.slug, p]));
  const clusteredSections = BLOG_CLUSTERS.map((cluster) => {
    const inCluster = publishedPosts.filter((p) => p.cluster === cluster.key);
    const ordered = cluster.orderedSlugs
      .map((slug) => postBySlug.get(slug))
      .filter((p) => p && p.cluster === cluster.key);
    const extras = inCluster.filter((p) => !cluster.orderedSlugs.includes(p.slug));
    return { ...cluster, posts: [...ordered, ...extras] };
  });

  const featuredPost =
    publishedPosts.find((p) => p.slug === 'how-much-does-custom-software-development-cost') ||
    publishedPosts[0] ||
    null;

  const publishedServices = getPublishedServices();

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights & Guides', href: '/blog' },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const collectionSchema = buildCollectionPageSchema({
    name: 'Software, AI & SEO Guides — Projekts Vision Blog',
    description:
      'Engineering and growth playbooks on custom software cost, MVPs, React Native vs Flutter, AI guardrails, Next.js SEO, and Meta CAPI.',
    url: '/blog',
    items: publishedPosts.map((p) => ({ name: p.title, url: `/blog/${p.slug}` })),
  });
  const blogSchema = buildBlogSchema({
    name: 'Projekts Vision Blog — Software, AI & SEO Guides',
    description:
      'Practical field notes on custom software architecture, MVP scoping, Wallet passes, guarded AI, technical SEO, and attribution.',
    url: '/blog',
    posts: rawPosts,
  });

  return (
    <SubpageLayout breadcrumbs={breadcrumbs} evidenceCount={getPageMeta('/blog')?.evidence?.length}>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <Container>
        <header className="pv-subpage-hero-split">
          <div className="pv-subpage-hero-copy">
            <span className="pv-eyebrow">Engineering &amp; growth playbooks</span>
            <h1 className="pv-subpage-h1">
              Field notes on software architecture, AI automation &amp; search growth
            </h1>
            <p className="pv-subpage-lead">
              Practical guides shaped directly by production builds across custom web applications, mobile wallets, local technical SEO, Google Ads, and Meta Ads.
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/case-studies">
                View case studies
              </Link>
              <Link className="btn-secondary" href="/contact">
                Start a project
              </Link>
            </div>
          </div>

          <aside className="pv-subpage-visual-card" aria-label="Probo authoring architecture playbooks">
            <ProboCameo
              variant="process"
              sceneKey="create"
              width={250}
              height={200}
              caption="Architecture breakdowns, cost scoping & technical SEO checklists"
              priority
              mobileStatic
            />
          </aside>
        </header>

        {featuredPost ? (
          <Reveal as="section" className="pv-subpage-band" aria-labelledby="blog-featured-heading">
            <article className="pv-surface-box" style={{ display: 'grid', gap: '14px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span className="pv-work-bp-kicker">Featured pillar guide · {featuredPost.category}</span>
                <span className="pv-work-tag">
                  {featuredPost.readingTime}
                  {featuredPost.diagramSteps ? ` · ${featuredPost.diagramSteps}-step breakdown` : ''}
                </span>
              </div>
              <h2 id="blog-featured-heading" className="pv-subpage-h2" style={{ margin: 0 }}>
                <Link href={`/blog/${featuredPost.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {featuredPost.title}
                </Link>
              </h2>
              <p style={{ margin: 0, maxWidth: '68ch', color: 'var(--muted)', lineHeight: 1.62 }}>
                {featuredPost.excerpt}
              </p>
              <div>
                <Link className="pv-work-cta" href={`/blog/${featuredPost.slug}`}>
                  <span>Read featured guide</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>
          </Reveal>
        ) : null}

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="blog-hubs-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Core knowledge tracks
          </span>
          <h2 id="blog-hubs-heading" className="pv-subpage-h2">
            What our playbooks cover by discipline
          </h2>
          <div className="pv-three-col-cards">
            {TOPIC_HUB_INTROS.map((hub) => (
              <article key={hub.category} className="pv-surface-box" style={{ display: 'grid', gap: '10px', alignContent: 'space-between' }}>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <span className="pv-work-bp-kicker">{hub.category}</span>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>{hub.title}</h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.56 }}>
                    {hub.intro}
                  </p>
                </div>
                <div className="pv-work-tags">
                  {hub.links.map((l) => (
                    <Link key={l.href} href={l.href} className="pv-filter-pill" style={{ textDecoration: 'none' }}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="pv-subpage-band" aria-labelledby="blog-directory-heading">
          <h2 id="blog-directory-heading" className="pv-subpage-h2">
            Browse all guides by topic cluster
          </h2>
          <p style={{ margin: '0 0 18px', maxWidth: '70ch', color: 'var(--muted)', lineHeight: 1.6 }}>
            <InlineText text="Every article translates shipped code directly from our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio), [custom software builds](/services/custom-software-development), [guarded AI workflows](/services/ai-automation), and [technical SEO audits](/services/search-engine-optimization)—paired with clear [fixed-quote & monthly pricing terms](/pricing)." />
          </p>
        </Reveal>

        {clusteredSections.map((cluster) => (
          <Reveal key={cluster.key} as="section" className="pv-subpage-band" aria-labelledby={cluster.id}>
            <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
              {cluster.key} · {cluster.posts.length} guides
            </span>
            <h2 id={cluster.id} className="pv-subpage-h2">
              {cluster.title}
            </h2>
            <p style={{ margin: '0 0 18px', maxWidth: '70ch', color: 'var(--muted)', lineHeight: 1.6 }}>
              {cluster.intro}
            </p>
            <div className="pv-two-col-cards">
              {cluster.posts.map((post) => {
                const displayDate = post.updatedAt || post.publishedAt;
                const isPillar = cluster.pillarSlug === post.slug;
                return (
                  <article key={post.slug} className="pv-surface-box" style={{ display: 'grid', gap: '12px', alignContent: 'space-between' }}>
                    <div style={{ display: 'grid', gap: '10px' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <span className="pv-work-bp-kicker">
                          {isPillar ? `${cluster.key} · Pillar guide` : post.category || cluster.key}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {post.readingTime}
                          {displayDate ? ` · ${displayDate}` : ''}
                        </span>
                      </div>

                      <h3 style={{ margin: 0, fontSize: '1.18rem', lineHeight: 1.32, color: 'var(--text)' }}>
                        <Link
                          href={`/blog/${post.slug}`}
                          style={{ color: 'inherit', textDecoration: 'none' }}
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.58 }}>
                        {post.excerpt}
                      </p>

                      {Array.isArray(post.takeaways) && post.takeaways[0] ? (
                        <p
                          style={{
                            margin: 0,
                            padding: '10px 12px',
                            borderRadius: '10px',
                            background: 'rgba(185, 166, 255, 0.05)',
                            border: '1px solid rgba(185, 166, 255, 0.14)',
                            fontSize: '0.82rem',
                            color: 'var(--lavender)',
                            lineHeight: 1.48,
                          }}
                        >
                          Key takeaway: {post.takeaways[0]}
                        </p>
                      ) : null}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px' }}>
                      <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                        <span>Read guide: {post.title}</span>
                        <ArrowRightIcon />
                      </Link>
                      {post.authorName ? (
                        <span className="pv-work-tag">{post.authorName}</span>
                      ) : post.diagramSteps ? (
                        <span className="pv-work-tag">{post.diagramSteps}-step diagram</span>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        ))}

        <Reveal as="section" className="pv-subpage-band pv-subpage-band--last" aria-labelledby="blog-services-heading">
          <span className="pv-work-bp-kicker" style={{ display: 'block', marginBottom: '8px' }}>
            Explore capabilities
          </span>
          <h2 id="blog-services-heading" className="pv-subpage-h2">
            Looking for help implementing one of these workflows?
          </h2>
          <div className="pv-work-tags" style={{ marginBottom: '20px' }}>
            {publishedServices.map((svc) => (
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
          <Link className="btn-primary" href="/contact">
            Start a project
          </Link>
        </Reveal>
      </Container>
    </SubpageLayout>
  );
}
