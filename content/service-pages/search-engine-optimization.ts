import type { ServiceItem } from '../types';

export const searchEngineOptimizationService: ServiceItem = {
  slug: 'search-engine-optimization',
  title: 'Search Engine Optimization (SEO)',
  h1: 'Technical SEO services',
  seoTitle: 'Technical SEO Services & Audits | Projekts Vision',
  metaDescription:
    'Technical SEO services engineered directly into Next.js, schema markup, crawlability, Core Web Vitals, and local landing architecture on monthly contracts.',
  pricingModel: 'monthly',
  shortLine:
    'Technical SEO, search-intent site architecture and structured schema that compound qualified organic discovery.',
  tags: ['Technical SEO', 'Search intent', 'Schema'],
  preview: 'seo-discovery',
  previewCaption:
    'Measured organic indexation and query visibility engineered via semantic templates, structured schema, and internal links.',
  workbenchH2: 'Technical SEO shipped straight in your codebase—not just PDF checklists',
  painPointsHeading: 'Why good businesses stay invisible in organic search',
  whatWeBuildHeading: 'Technical & architectural SEO work we execute',
  useCasesHeading: 'Where engineering-led SEO compounds qualified traffic',
  heroScene: {
    src: '/services/search-engine-optimization.webp',
    alt: 'Local boutique storefront representing regional search visibility and technical SEO architecture',
    contextLabel: 'Technical crawlability & buyer search intent',
    caption: 'Indexable server-rendered architecture, validated JSON-LD schema, and local commercial landing hubs.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Search Inspector',
  proboTip: 'Clean single-H1 hierarchy, internal link authority, and fast Core Web Vitals compound every month.',
  contactScene: 'seo',
  reviewerId: 'bilal-ahmed',
  updatedAt: '2026-11-27',
  intro:
    'Generic blog posts cannot rescue a website whose critical service pages are slow, blocked from indexing, missing semantic headings, or competing against each other for the same terms. Our technical SEO services pair hands-on engineers and search strategists directly inside your repository and Search Console—fixing crawlability, Next.js rendering, structured JSON-LD schema, and local search architecture on a predictable monthly contract tailored to your site and growth goals, with zero hourly billing.',
  painPoints: [
    {
      title: 'Important service pages are crawled but not indexed',
      detail:
        'Duplicate canonicals, client-only JavaScript shells, thin copy, or missing internal links leave high-intent commercial pages invisible in Google Search Console.',
    },
    {
      title: 'Recommendations sit unread in agency slide decks',
      detail:
        'Marketing-only SEO vendors hand your team 80-page spreadsheets that never get shipped because nobody on their side touches Next.js routing, headers, or schema templates.',
    },
    {
      title: 'Heading structure and metadata drift across releases',
      detail:
        'Missing H1 tags, multiple conflicting H1 headings per route, or truncated 80-character titles dilute relevance signals silently over time.',
    },
    {
      title: 'Local or multi-city hubs feel like thin doorway spam',
      detail:
        'Copy-pasted city templates without genuine service detail, FAQ depth, or structured breadcrumbs fail both helpful-content checks and human conversion.',
    },
  ],
  whatWeBuild: [
    'Engineering-grade technical SEO audits & pull requests covering crawlability, index coverage, canonicals, and redirects',
    'Server-rendered Next.js & JavaScript SEO fixes eliminating empty-shell hydration bottlenecks',
    'Validated JSON-LD structured data (Organization, Service, FAQPage, Article, BreadcrumbList, ItemList)',
    'Useful commercial landing pages, differentiated regional content and crawlable internal architecture',
  ],
  // CONFIRM: Confirm standard deliverables for SEO engagements.
  deliverables: [
    'Technical SEO and performance diagnostic prioritized directly by pipeline and indexation impact',
    'Search-intent keyword map pairing commercial terms to distinct service, location, and guide URLs',
    'Direct implementation of metadata, single-H1 templates, canonical rules, sitemaps, and JSON-LD schema',
    'Monthly Search Console progress reviews tracking indexed URLs, impressions, daily clicks, and conversion paths',
  ],
  useCases: [
    {
      title: 'Rescuing blocked indexation & heading semantics',
      body:
        'Audit sitemap-vs-indexed gaps directly in Search Console and Screaming Frog, resolving missing or duplicate H1 elements and canonical mismatches across every template.',
      example:
        'Verified in [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio): grew from 7/45 sitemap URLs indexed (May 7) to 75 indexed URLs (Nov 9), with 80/80 crawled pages passing single-H1 validation.',
    },
    {
      title: 'Programmatic local & regional landing hubs',
      body:
        'Architect city, neighborhood, and specialty service routes with unique local context, internal cross-links, and breadcrumbs that earn clicks cleanly.',
      example:
        'See our [programmatic local SEO technical checklist](/blog/programmatic-local-seo-nextjs-technical-checklist) and Glitz’s 8 North County San Diego hubs + 10 special-event routes.',
    },
    {
      title: 'Matched-window commercial search growth',
      body:
        'Track true daily run-rates across equal comparisons rather than cherry-picked percentages—growing organic visibility into [paid-ready landing experiences](/services/paid-advertising) or booking pipelines.',
      example:
        'Glitz grew from 1.15 clicks and 37.6 impressions/day (46d Mar–May) to 2.82 clicks and 101.7 impressions/day (92d Aug–Nov)—2.4x daily clicks and 2.7x daily impressions.',
    },
    {
      title: 'Search-ready content and entity clarity',
      body:
        'Publish clear entity definitions, author credits, structured FAQs, and clean markdown-friendly routes so both traditional search engines and AI answer engines attribute your expertise accurately.',
    },
  ],
  comparison: {
    title: 'Engineering-led SEO vs content-only agencies',
    intro:
      'Durable search growth requires clean code underneath clean writing. Here is why having engineers inside the SEO workflow changes execution speed.',
    columns: ['Capability', 'Typical SEO content agency', 'Projekts Vision (Engineers + Search)'],
    rows: [
      ['Next.js / SSR rendering fixes', 'Flags problem in a PDF; waits months for external devs', 'Diagnoses Hydration/LCP issues and ships code directly'],
      ['Programmatic route templates', 'Manual CMS cloning by hand', 'Typed dynamic routes, sitemaps, canonicals & automated checks'],
      ['Schema.org JSON-LD', 'Generic plugin snippets with missing links', 'Connected graph (`@id`) across Service, FAQ, Article & Breadcrumb'],
      ['Core Web Vitals fixes', 'Generic "compress images" advice', 'Fixes layout shift, render-blocking scripts & SSR metadata directly'],
    ],
  },
  bodySections: [
    {
      id: 'technical-seo-audit-checklist',
      h2: 'What our technical SEO audit checks inside your site',
      paragraphs: [
        'Every engagement opens with a complete crawl and codebase inspection rather than generic score gauges—including real checks against Google Search Console and Core Web Vitals baselines (for example, diagnosing the 7.0s Aug 17 mobile LCP baseline on Glitz and shifting runtime metadata cleanly server-side while image tuning continues).',
      ],
      h3s: [
        {
          title: 'Crawlability & index coverage',
          text: 'Inspect `robots.txt`, XML sitemaps, parameter traps, soft 404s, and pages marked "Crawled — currently not indexed" so crawl budget stays focused on commercial assets.',
        },
        {
          title: 'SSR rendering & HTML semantics',
          text: 'Confirm critical copy, links, headings, and interactive tab content exist in server-returned HTML with one clear H1 per route.',
        },
        {
          title: 'URL & canonical hierarchy',
          text: 'Prevent cannibalization across trailing slashes, query parameters, and competing keyword pages by keeping one authoritative URL per intent.',
        },
        {
          title: 'Structured JSON-LD & AI discovery',
          text: 'Validate accurate Service, Article, Organization and Breadcrumb data against visible content. FAQ answers can help readers; Google no longer displays FAQ rich results.',
        },
        {
          title: 'Core Web Vitals & media payloads',
          text: 'Isolate largest-contentful-paint images, layout shifts, oversized client bundles, and unused JavaScript hurting mobile search UX.',
        },
        {
          title: 'Internal link & topic clusters',
          text: 'Connect educational guides back to high-intent [web application](/services/web-application-development) and service pages using descriptive anchor text.',
        },
      ],
    },
    {
      id: 'why-engineers-and-portfolio',
      h2: 'Why engineers make better technical SEOs & live client implementations',
      // CONFIRM: Add verified Search Console before/after figures for Himalaya, Think On Trip, and Opulique once client exports are approved.
      paragraphs: [
        'Because our search leads sit alongside full-stack engineers under one roof, technical tickets never vanish into external backlogs. Alongside Glitz & Glamour Studio, we also engineer production search architecture on client builds including Himalaya Security Services (`himalayasecurity.com` — national security acquisition hubs), Think On Trip (`thinkontrip.com` — destination & visa search routes), and Opulique Oman (`opuliqueoman.com` — product schema and catalog SEO).',
      ],
    },
  ],
  stack: [
    {
      name: 'Google Search Console & GA4 telemetry',
      why: 'Ground truth for query impressions, daily click run-rates, index coverage errors, and canonical choices.',
    },
    {
      name: 'Full-site Screaming Frog & HTML checks',
      why: 'Audits every route for status codes, duplicate titles, missing alt text, broken links, and single-H1 enforcement.',
    },
    {
      name: 'Next.js Metadata, Sitemaps & JSON-LD',
      why: 'Ships dynamic Open Graph metadata, server-rendered routes, and connected schema definitions automatically per build.',
    },
    {
      name: 'Core Web Vitals & Lighthouse profiling',
      why: 'Catches mobile LCP regressions, layout shifts, and bundle bloat before updates reach production.',
    },
  ],
  timeline: [
    {
      label: 'Month 01',
      title: 'Technical audit, fixes & tracking',
      body: 'Fix crawl blockers, sitemap hygiene, canonical tags, metadata gaps, H1 structure, and Search Console baseline tracking.',
    },
    {
      label: 'Month 02',
      title: 'Commercial service pages & schema',
      body: 'Expand thin inside pages, add connected Service/FAQ schema, and restructure internal anchor paths cleanly.',
    },
    {
      label: 'Month 03',
      title: 'Local hubs & topic-cluster guides',
      body: 'Publish targeted city/service landing pages and authoritative educational posts answering buyer comparison questions.',
    },
    {
      label: 'Ongoing Monthly',
      title: 'Search Console iteration & speed',
      // CONFIRM: Confirm minimum recommended monthly term for SEO contracts.
      body: 'Expand pages climbing onto page one, prune cannibalization, refresh aging guides, and protect Core Web Vitals under a [monthly contract](/pricing).',
    },
  ],
  costDrivers: {
    title: 'What shapes an SEO monthly contract scope',
    status: 'Monthly contract',
    steps: [
      { label: '01 · Codebase', title: 'Technical debt load', meta: 'SPA hydration issues vs clean Next.js templates' },
      { label: '02 · Footprint', title: 'Page & location count', meta: 'Single-city service vs multi-region hubs' },
      { label: '03 · Cadence', title: 'Content & dev velocity', meta: 'Monthly technical PRs, guides & schema rollout' },
      { label: '04 · Competition', title: 'Market search difficulty', meta: 'Local trades vs national SaaS keywords' },
    ],
  },
  processSummary: [
    'Crawl the live site and Search Console logs to expose indexation, rendering, and speed leaks.',
    'Map commercial buyer queries to distinct service, local landing, and resource templates.',
    'Ship technical fixes, schema, internal links, and page upgrades straight into code.',
    'Track matched-window daily clicks, impressions, and leads to prioritize monthly gains.',
  ],
  proofPillarId: 'seo-visibility',
  proofScreens: ['seo-service-areas'],
  portfolioIds: ['himalaya-security', 'think-on-trip', 'opulique-oman'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['paid-advertising', 'web-application-development', 'custom-software-development', 'product-design'],
  relatedPostSlugs: [
    'programmatic-local-seo-nextjs-technical-checklist',
    'nextjs-vs-wordpress-for-business-sites-portals',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do technical SEO services cost?',
      answer:
        'SEO runs on a clear monthly contract tailored to site complexity, engineering fixes required, and content cadence—never hourly billing. Any standalone pre-contract audits or rebuilds use a written fixed project quote. See our [pricing policy](/pricing).',
    },
    {
      question: 'What is the difference between technical SEO and content SEO?',
      answer:
        'Technical SEO ensures Google can crawl, render, index, and interpret your routes quickly (clean HTML, sitemaps, canonicals, Core Web Vitals, schema). Content SEO matches buyer questions cleanly. Durable growth needs both working together.',
    },
    {
      question: 'Can you optimize an existing website, or do we need a rebuild?',
      answer:
        'We routinely fix and grow existing websites first without disruptive rebuilds. We only recommend replatforming if severe rendering or CMS constraints block clean metadata and speed.',
    },
    {
      question: 'Do your engineers actually implement technical SEO fixes or just send PDFs?',
      answer:
        'Our engineers implement fixes directly in your codebase—updating routing, semantic headings, canonical URLs, JSON-LD schema, and image optimization on staging for your review.',
    },
    {
      question: 'How do you report search progress without vanity metrics?',
      answer:
        'We compare equal time windows in Google Search Console—tracking indexed URLs, non-branded daily clicks, daily impressions, click-through rate, and qualified conversion events.',
    },
    {
      question: 'Why do Next.js and React apps sometimes struggle to rank on Google?',
      answer:
        'Misconfigured client-only bundles hide copy until JavaScript finishes executing or duplicate metadata across routes. Server-side rendering and strict route metadata solve both.',
    },
    {
      question: 'Do you also optimize for AI search assistants and `llms.txt`?',
      answer:
        'We improve accessible content, factual entity descriptions and useful source material. Google states that llms.txt does not improve its visibility or rankings; citations and search inclusion are never guaranteed.',
    },
    {
      question: 'How long before technical SEO fixes show measurable gains?',
      answer:
        'Indexation improvements often surface within weeks once crawl blockers clear, while commercial rankings and daily click growth build steadily over months—never overnight promises.',
    },
  ],
  published: true,
};
