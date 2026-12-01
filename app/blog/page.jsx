import Link from 'next/link';
import Container from '../../components/shared/Container';
import ProboCameo from '../../components/shared/ProboCameo';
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
    title: 'Software Development and SEO Guides | Projekts Vision',
    ogTitle: getPageMeta('/blog')?.ogTitle,
    description:
      'Read 21 software development and SEO guides on custom software cost, Wallet loyalty passes, AI guardrails, Next.js indexing, and paid attribution.',
    path: '/blog',
    published: published.length > 0,
  });
}

const TOPIC_HUB_INTROS = [
  {
    category: 'Software & MVP',
    title: 'Software scoping, MVPs & TCO.',
    intro:
      'Compare custom tools against SaaS seat bills. Scope a six-week MVP around one core job. See why written fixed quotes beat open hourly sheets.',
    links: [
      { label: 'Custom software', href: '/services/custom-software-development' },
      { label: 'Web apps', href: '/services/web-application-development' },
      { label: 'MVP development', href: '/services/mvp-development' },
      { label: 'Product design', href: '/services/product-design' },
    ],
  },
  {
    category: 'Mobile & AI',
    title: 'Mobile apps, Wallet passes & AI.',
    intro:
      'Weigh React Native and Expo against Flutter. Ship Apple and Google Wallet loyalty cards. Add schema checks and one-click staff takeover to AI chats.',
    links: [
      { label: 'Mobile app dev', href: '/services/mobile-app-development' },
      { label: 'Wallet passes', href: '/services/apple-google-wallet-development' },
      { label: 'AI automation', href: '/services/ai-automation' },
    ],
  },
  {
    category: 'SEO & Ads',
    title: 'Next.js SEO & paid ad tracking.',
    intro:
      'Audit server HTML, single-H1 rules, canonical tags, and URL redirects in Next.js. Pair Google Ads and Meta Ads with clean server-side CAPI events.',
    links: [
      { label: 'Technical SEO', href: '/services/search-engine-optimization' },
      { label: 'Next.js SEO audit', href: '/services/nextjs-seo-audit' },
      { label: 'Google & Meta Ads', href: '/services/paid-advertising' },
    ],
  },
];

const BLOG_CLUSTERS = [
  {
    key: 'Wallet loyalty',
    id: 'cluster-wallet-loyalty',
    title: 'Wallet loyalty architecture & passes.',
    intro:
      'Customers hate downloading a separate app just to collect loyalty stamps at checkout. These four guides show you how native Apple Wallet and Google Wallet cards work from one backend database. Start with our pillar guide to compare custom Wallet passes against recurring loyalty SaaS tools. Then inspect how Apple PassKit signs .pkpass files and pushes silent lock-screen updates over APNs, while Google Wallet updates Loyalty Objects with RS256 tokens. You also see how an idempotent booking hook awards one stamp per completed visit—proven on Glitz & Glamour Studio in San Marcos, CA—and when a business needs a companion mobile app alongside lock-screen passes.',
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
    title: 'Booking concierges & guarded AI workflows.',
    intro:
      'An AI assistant helps your team only when it respects real calendar slots, pricing rules, and human oversight. Start with our booking chatbot pillar guide to weigh off-the-shelf chat widgets against a custom concierge wired straight to your SQL schedule. Next, read our engineering deep dive on human-in-the-loop guardrails. We break down typed tool schemas, read-versus-write boundaries, failure fallbacks, and one-click staff takeover queues like the live /admin/chats console we built for Glitz & Glamour Studio. You learn which customer tasks are safe to automate and where a staff member should approve the final step before data changes.',
    pillarSlug: 'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
    orderedSlugs: [
      'ai-chatbot-for-bookings-lead-qualification-build-vs-buy',
      'ai-workflow-automation-human-in-the-loop-guardrails',
    ],
  },
  {
    key: 'Custom software planning',
    id: 'cluster-custom-software',
    title: 'Custom software planning, MVPs & TCO.',
    intro:
      'Software budgets slip when teams price a feature wish list instead of a clear daily workflow. These five planning guides help founders and operations leads scope builds with open eyes. You get a plain breakdown of what drives custom software quotes—roles, data imports, PDFs, and third-party APIs—plus a 24-month total cost model comparing per-seat SaaS bills against code you own. Use our 15-point checklist to vet engineering partners on real repository proof rather than slide decks. Finally, see how to ship a focused six-week MVP you will not throw away, and decide whether your team needs a marketing site or a full web app.',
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
    title: 'Mobile app development & cross-platform choices.',
    intro:
      'Shipping on iOS and Android doubles your work if you build two separate codebases or rebuild backend rules on the phone. These two mobile guides walk through the budget and stack choices that matter before you write code. First, inspect what shapes mobile app cost: shared REST APIs, push alerts, Apple Sign-In, offline limits, and App Store or Google Play review steps. Second, compare Flutter against React Native and Expo when your web platform already runs on TypeScript and Next.js. We share practical lessons from shipping a shared PostgreSQL backend across web and Expo mobile without duplicating business logic.',
    orderedSlugs: [
      'how-much-does-it-cost-to-build-a-mobile-app',
      'flutter-vs-react-native-which-should-you-choose',
    ],
  },
  {
    key: 'SEO & Ads',
    id: 'cluster-seo-ads',
    title: 'Technical SEO & server-side paid attribution.',
    intro:
      'Search rankings and paid ad returns drop fast when pages hide text in client scripts or lose conversion tracking in mobile browsers. These six guides cover the full technical search and paid growth loop. Learn how to verify Next.js page indexability, keep URL equity safe during a site migration with one-hop 301 redirects, and structure local city and service hubs—the exact approach that lifted Glitz & Glamour Studio from 7 of 45 to 64 of 69 indexed sitemap URLs and 11,851 impressions in 90 days. Then compare Next.js against WordPress, match Google Ads vs Meta Ads to buyer intent, and wire Meta Conversions API deduplication.',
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
    title: 'Product design & lean design systems.',
    intro:
      'Good interface design removes staff guesswork before engineering starts. When screens skip loading, empty, error, or role-permission states, developers lose weeks guessing how forms should behave in production. These two product design guides show how we turn rough workflow notes into clickable Figma prototypes ready for clean code handoff. You see how to map field checklists, mobile contract wizards, and dense CRM queues for busy staff counters. You also get a clear rule of thumb for startups: stay fast with a small token set in V1, and invest in a full shared design system only when multiple apps or teams need one.',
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
    name: 'Software Development and SEO Guides — Projekts Vision',
    description:
      'Read 21 software development and SEO guides on custom software cost, Wallet loyalty passes, AI guardrails, Next.js indexing, and paid attribution.',
    url: '/blog',
    items: publishedPosts.map((p) => ({ name: p.title, url: `/blog/${p.slug}` })),
  });
  const blogSchema = buildBlogSchema({
    name: 'Projekts Vision — Software Development and SEO Guides',
    description:
      'Code-backed guides on custom software scoping, Apple and Google Wallet passes, guarded AI tools, Next.js SEO, and paid ad tracking.',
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
            <span className="pv-eyebrow">21 engineering &amp; search playbooks</span>
            <h1 className="pv-subpage-h1">
              Software development and SEO guides from live client builds
            </h1>
            <p className="pv-subpage-lead">
              Our software development and SEO guides give you clear steps for custom web apps, Apple and Google Wallet passes, AI booking tools, and Next.js search growth. Every guide comes straight from shipped client code. You get real cost models, schema checks, and dated Search Console proof without fluff.
            </p>
            <p className="pv-subpage-intro">
              <InlineText text="Looking for ready-to-scope builds or budget models? Explore our [10 software and SEO services](/services), browse [13 workflow solutions](/solutions), or run numbers inside our [free cost calculators](/tools)." />
            </p>
            <div className="pv-subpage-actions">
              <Link className="btn-primary" href="/case-studies">
                View case studies
              </Link>
              <Link className="btn-secondary" href="/tools">
                Try cost calculators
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
              caption="Architecture breakdowns, cost scoping & technical SEO checklists."
              priority
              mobileStatic
            />
          </aside>
        </header>

        {featuredPost ? (
          <section className="pv-subpage-band" aria-labelledby="blog-featured-heading">
            <article className="pv-surface-box pv-stack-xl">
              <div className="pv-banner-row pv-banner-row--gap12">
                <span className="pv-work-bp-kicker">Featured scoping guide · {featuredPost.category}.</span>
                <span className="pv-work-tag">
                  {featuredPost.readingTime}
                  {featuredPost.diagramSteps ? ` · ${featuredPost.diagramSteps}-step breakdown` : ''}.
                </span>
              </div>
              <h2 id="blog-featured-heading" className="pv-subpage-h2 pv-m-0">
                <Link href={`/blog/${featuredPost.slug}`} className="pv-inherit-link">
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="pv-card-p--wide">
                {featuredPost.excerpt}
              </p>
              <div>
                <Link className="pv-work-cta" href={`/blog/${featuredPost.slug}`}>
                  <span>Read guide: {featuredPost.title}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>
          </section>
        ) : null}

        <section className="pv-subpage-band" aria-labelledby="blog-hubs-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            Core knowledge tracks.
          </span>
          <h2 id="blog-hubs-heading" className="pv-subpage-h2">
            How our software development and SEO guides are organized.
          </h2>
          <p className="pv-card-p--subwide">
            Each article checks vendor claims against primary docs such as the{' '}
            <a
              href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
              target="_blank"
              rel="noopener"
              className="pv-inline-link"
            >
              Google Search Central SEO Starter Guide
            </a>
            ,{' '}
            <a
              href="https://developer.apple.com/wallet/"
              target="_blank"
              rel="noopener"
              className="pv-inline-link"
            >
              Apple PassKit documentation
            </a>
            , and{' '}
            <a
              href="https://nextjs.org/docs/app"
              target="_blank"
              rel="noopener"
              className="pv-inline-link"
            >
              Next.js App Router docs
            </a>
            . A named engineer reviews every code block and metric before we publish.
          </p>
          <div className="pv-three-col-cards">
            {TOPIC_HUB_INTROS.map((hub) => (
              <article key={hub.category} className="pv-surface-box pv-stack-md pv-stack-between">
                <div className="pv-stack-sm">
                  <span className="pv-work-bp-kicker">{hub.category}.</span>
                  <h3 className="pv-card-h pv-card-h--md">{hub.title}</h3>
                  <p className="pv-card-p pv-card-p--sm">
                    {hub.intro}
                  </p>
                </div>
                <div className="pv-work-tags">
                  {hub.links.map((l) => (
                    <Link key={l.href} href={l.href} className="pv-filter-pill pv-pill-link">
                      {l.label}.
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <figure className="pv-prose-figure pv-mt-20">
            <img
              src="/diagrams/blog-cluster-map.svg"
              alt="Cluster map of 21 software development and SEO guides across six engineering and growth tracks"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="pv-fig-cap">
              Six topic clusters link 21 guides to our 10 services, 13 workflow solutions, 2 free cost calculators, and verified client proof.
            </figcaption>
          </figure>
        </section>

        <section className="pv-subpage-band" aria-labelledby="blog-directory-heading">
          <h2 id="blog-directory-heading" className="pv-subpage-h2">
            Browse all 21 guides by topic cluster.
          </h2>
          <p className="pv-card-p--subwide">
            <InlineText text="Every cluster lists its pillar guide first so you can grasp the core build-versus-buy trade-off before diving into code. Our examples draw from the [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio), [custom software builds](/services/custom-software-development), [industry workflow solutions](/solutions), and [written fixed quotes & monthly plans](/pricing)." />
          </p>
        </section>

        {clusteredSections.map((cluster) => (
          <section key={cluster.key} className="pv-subpage-band" aria-labelledby={cluster.id}>
            <span className="pv-work-bp-kicker pv-kicker-mb-8">
              {cluster.key} · {cluster.posts.length} guides.
            </span>
            <h2 id={cluster.id} className="pv-subpage-h2">
              {cluster.title}
            </h2>
            <p className="pv-card-p--subwide">
              {cluster.intro}
            </p>
            <div className="pv-two-col-cards">
              {cluster.posts.map((post) => {
                const displayDate = post.updatedAt || post.publishedAt;
                const isPillar = cluster.pillarSlug === post.slug;
                return (
                  <article key={post.slug} className="pv-surface-box pv-stack-lg pv-stack-between">
                    <div className="pv-stack-md">
                      <div className="pv-banner-row pv-banner-row--gap12">
                        <span className="pv-work-bp-kicker">
                          {isPillar ? `${cluster.key} · Pillar guide.` : `${post.category || cluster.key}.`}
                        </span>
                        <span className="pv-card-p pv-card-p--sm">
                          {post.readingTime}
                          {displayDate ? ` · ${displayDate}.` : '.'}
                        </span>
                      </div>

                      <h3 className="pv-card-h pv-card-h--lg">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="pv-inherit-link"
                        >
                          {post.title}.
                        </Link>
                      </h3>

                      <p className="pv-card-p pv-card-p--md">
                        {post.excerpt}
                      </p>

                      {Array.isArray(post.takeaways) && post.takeaways[0] ? (
                        <p className="pv-card-note-box">
                          Key takeaway: {post.takeaways[0]}
                        </p>
                      ) : null}
                    </div>

                    <div className="pv-banner-row pv-banner-row--gap12">
                      <Link className="pv-work-bp-link" href={`/blog/${post.slug}`}>
                        <span>Read: {post.title}.</span>
                        <ArrowRightIcon />
                      </Link>
                      {post.authorName ? (
                        <span className="pv-work-tag">{post.authorName}.</span>
                      ) : post.diagramSteps ? (
                        <span className="pv-work-tag">{post.diagramSteps}-step diagram.</span>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <section className="pv-subpage-band pv-subpage-band--last" aria-labelledby="blog-services-heading">
          <span className="pv-work-bp-kicker pv-kicker-mb-8">
            From guide to live code.
          </span>
          <h2 id="blog-services-heading" className="pv-subpage-h2">
            Need help building one of these software or SEO workflows?
          </h2>
          <p className="pv-card-p--subwide">
            <InlineText text="Compare all [10 engineering and growth services](/services), check your 24-month numbers in our [free cost calculators](/tools), or send us your brief for a written fixed quote within one business day." />
          </p>
          <div className="pv-work-tags pv-mb-20">
            {publishedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="pv-filter-pill pv-pill-link"
              >
                {svc.title}.
              </Link>
            ))}
          </div>
          <Link className="btn-primary" href="/contact">
            Start a project
          </Link>
        </section>
      </Container>
    </SubpageLayout>
  );
}
