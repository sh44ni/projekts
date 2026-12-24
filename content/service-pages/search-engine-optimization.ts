import type { ServiceItem } from '../types';

export const searchEngineOptimizationService: ServiceItem = {
  slug: 'search-engine-optimization',
  title: 'Search Engine Optimization (SEO)',
  h1: 'Local SEO and small business search services',
  seoTitle: 'Local & Small Business SEO Services | Projekts Vision',
  ogTitle: 'Local & Small Business SEO Services | Projekts Vision',
  metaDescription:
    'Local and small business SEO services that help nearby buyers find you on Google—backed by Glitz & Rise Up proof and codebase fixes on a flat monthly plan.',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  reviewerId: 'zeeshan-khan',
  primaryKeyword: 'local SEO services for small business',
  secondaryKeywords: [
    'small business SEO services',
    'seo services for small business',
    'technical SEO services',
    'Google Business local visibility',
    'Search Console indexing fixes',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  sources: [
    {
      label: 'Google Search Central: Understand JavaScript SEO Basics',
      url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
      claim: 'Server-rendered HTML delivery, crawlable anchor tags, and JavaScript rendering behavior.',
    },
    {
      label: 'Google Search Central: Consolidate Duplicate URLs',
      url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      claim: 'Self-referencing rel=canonical links and permanent redirects to resolve duplicate routes.',
    },
    {
      label: 'Google Search Central: General Structured Data Guidelines',
      url: 'https://developers.google.com/search/docs/appearance/structured-data/sd-policies',
      claim: 'Schema parity with visible page text and FAQPage rich-result eligibility limits.',
    },
    {
      label: 'Google Search Central: Understanding Core Web Vitals',
      url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
      claim: 'Field p75 thresholds of LCP <= 2.5s, INP <= 200ms, and CLS <= 0.1.',
    },
  ],
  evidence: [
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio verified GSC (as of Dec 1, 2026): 266 clicks and 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026); 64 of 69 submitted sitemap URLs indexed; 80/80 single-H1 pass.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing verified GSC (as of Oct 11, 2026): 68 clicks and 24,081 impressions over 34 days across 56 ranking pages and 81 canonical sitemap URLs.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/seo-service-areas.webp',
      note: 'Shipped North County San Diego local landing architecture anchored at San Marcos Suite 101.',
    },
  ],
  pricingModel: 'monthly',
  shortLine:
    'Help local and national buyers find your business on Google with clean service pages, local structure, and codebase SEO fixes.',
  tags: ['Local SEO', 'Small business SEO', 'Code fixes'],
  preview: 'seo-discovery',
  previewCaption:
    'Illustrative Search Console indexation and query workflow; rankings and clicks always depend on market competition.',
  workbenchH2:
    'Local and small business SEO backed by real codebase fixes',
  painPointsHeading:
    'Signs your business needs local and small business SEO services',
  whatWeBuildHeading: 'Local SEO, service pages & technical fixes we ship',
  useCasesHeading:
    'Where local and small business SEO grows steady enquiries',
  heroScene: {
    src: '/services/search-engine-optimization.webp',
    alt: 'Local SEO and small business search storefront showing regional visibility and crawlable service hubs',
    contextLabel: 'Local visibility & buyer search intent',
    caption: 'Clear local service pages paired with fast server HTML, schema, and Google Search Console tracking.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Search Inspector',
  proboTip:
    'Clear local service pages, one crisp H1 per page, and fast server HTML beat 80-page audit PDFs every time.',
  contactScene: 'seo',
  intro:
    'Be the business customers find when they search for the services you offer. Our local and small business SEO services pair clear service and city pages with direct codebase fixes for crawl blockers, slow pages, and missing structure. Search specialists and developers work together on a flat monthly plan with zero ranking guarantees and full transparency.',
  painPoints: [
    {
      title: 'High-value pages sit "Crawled — not indexed."',
      detail:
        'Client-only React shells, split canonicals, thin copy, or weak links keep your core service URLs out of Google Search Console.',
    },
    {
      title: 'Agency audit decks stall in dev queues.',
      detail:
        'Content-only vendors drop off huge spreadsheets and walk away. Nothing ships because their team never writes Next.js, schema, or redirects.',
    },
    {
      title: 'Headings, titles, and redirects drift.',
      detail:
        'Missing H1 tags, long cut-off titles, and chains of old URLs weaken page signals quietly across releases.',
    },
    {
      title: 'City pages read like thin doorway clones.',
      detail:
        'Swapping a city name into boilerplate copy fails helpful-content checks and gives local buyers zero reason to call.',
    },
  ],
  whatWeBuild: [
    'Code pull requests for crawl rules, status codes, canonicals, and redirects—tested before deploy.',
    'Server HTML fixes aligned with [Google JavaScript SEO rules](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).',
    'Linked JSON-LD graphs (`Organization`, `Service`, `Article`, `BreadcrumbList`, and `FAQPage`).',
    'Commercial service, solution, and city pages wired straight to CRM lead forms.',
  ],
  deliverables: [
    'Full URL, HTTP status, canonical, and Search Console baseline audit ranked by lead value.',
    'Keyword-to-URL map giving each buyer query one clear home without overlap.',
    'Shipped code updates for titles, single-H1 layouts, XML sitemaps, and JSON-LD schema.',
    'Monthly Search Console reports tracking indexed URLs, impressions, clicks, and leads.',
  ],
  useCases: [
    {
      title: 'Fixing blocked indexation & heading bugs.',
      body:
        'We match your XML sitemap against Google URL Inspection and full HTML crawls. Then we fix missing H1s, soft 404s, and duplicate URLs.',
      example:
        'On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) (San Marcos, CA Suite 101), indexed sitemap URLs rose from 7 of 45 (May 2026) to 64 of 69 (as of Dec 1, 2026) after a Nov 28 redirect cleanup, with 80/80 pages passing single-H1 checks.',
    },
    {
      title: 'Matched-window impression & click growth.',
      body:
        'We compare equal day counts in Search Console instead of cherry-picked weeks. Organic pages link straight to booking flows or [paid ad landing pages](/services/paid-advertising).',
      example:
        'Glitz logged 266 clicks and 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026). That is up 77.7% in impressions vs the prior 90 days (249 clicks / 6,670 impressions).',
    },
    {
      title: 'Regional & multi-city service hubs.',
      body:
        'We build real city and specialty pages with local scope, clear FAQs, and breadcrumbs—see our [programmatic local SEO checklist](/blog/programmatic-local-seo-nextjs-technical-checklist).',
      example:
        'Rise Up Roofing (`riseuprac.com`) shipped 81 canonical sitemap URLs (16 services + 32 California city hubs). It earned 68 clicks and 24,081 impressions in 34 days as of Oct 11, 2026.',
    },
    {
      title: 'Linking organic leads to owned CRMs.',
      body:
        'Clicks do not pay bills if enquiries sit in messy inboxes. We route search forms into [custom CRM workflows](/services/custom-software-development) so staff track every quote.',
      example:
        'Need a one-time App Router teardown first? Start with our fixed-quote [Next.js SEO audit](/services/nextjs-seo-audit).',
    },
  ],
  comparison: {
    title: 'Engineering-led technical SEO services vs content-only agencies',
    intro:
      'Search growth needs clean HTML under clear buyer copy. Pairing engineers with search leads removes the handoff bottleneck.',
    columns: ['Area', 'Content-only SEO agency', 'Projekts Vision (Code + Search)'],
    rows: [
      [
        'SSR & routing bugs.',
        'Logs an issue in a PDF and waits months on your devs.',
        'Finds streaming or canonical bugs and ships the PR directly.',
      ],
      [
        'Local & service hubs.',
        'Clones thin CMS pages by hand with swapped city names.',
        'Builds typed routes, sitemaps, and unique local proof blocks.',
      ],
      [
        'Schema JSON-LD.',
        'Drops disconnected plugin widgets onto every page.',
        'Writes one valid `@id` graph matching visible page copy.',
      ],
      [
        'Speed & Web Vitals.',
        'Sends generic Lighthouse screenshots.',
        'Trims JS bundles, fixes image dimensions, and tunes LCP in code.',
      ],
    ],
  },
  bodySections: [
    {
      id: 'local-small-business-seo-foundation',
      h2: 'How does local and small business SEO generate steady enquiries?',
      paragraphs: [
        'Local SEO converts nearby buyer intent by matching dedicated service and city pages to clear business proof, accurate hours, and crawlable server HTML. Combining genuine regional copy with Google Business alignment and fast enquiry forms lets nearby customers discover your business without paying per click on every search.',
        'Every local page carries genuine service scope, real client proof, and direct enquiry paths rather than thin city-swapped clones. Underneath that plain-language copy, our engineers keep your HTML, canonicals, and schema clean.',
      ],
    },
    {
      id: 'technical-seo-audit-checklist',
      h2: 'What does a technical SEO audit inspect in code and Search Console?',
      paragraphs: [
        'A technical SEO audit checks crawl rules (`robots.txt`, XML sitemaps), HTTP status codes, raw server HTML, single-H1 hierarchy, self-referencing canonicals, linked JSON-LD schema, and Core Web Vitals field scores. Every finding maps straight to the source file and Search Console coverage state rather than a generic automated PDF.',
        'We benchmark against [Google canonical rules](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [Core Web Vitals targets](https://developers.google.com/search/docs/appearance/core-web-vitals) honestly—for example, logging a 7.0s mobile LCP lab score on Glitz in Aug 2026 before moving metadata server-side and scheduling hero image compression.',
      ],
      h3s: [
        {
          title: 'Crawl & index coverage',
          text: 'Check `robots.txt`, XML sitemaps, parameter traps, and URLs stuck in "Crawled — currently not indexed" so bots focus on money pages.',
        },
        {
          title: 'Server HTML & single H1',
          text: 'Confirm body copy, links, and FAQs render in raw server HTML with one clear H1 and no skipped heading levels.',
        },
        {
          title: 'Canonicals & one-hop 301s',
          text: 'Stop keyword split across trailing slashes, aliases, and old paths—covered step by step in our [website migration checklist](/blog/website-migration-url-preservation-checklist).',
        },
        {
          title: 'Valid JSON-LD schema',
          text: 'Match `Service`, `Article`, and `BreadcrumbList` markup to visible text per [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Since Aug 2023, FAQ rich results show mainly for gov/health sites, so we use FAQs for reader clarity.',
        },
      ],
    },
    {
      id: 'why-engineers-and-portfolio',
      h2: 'Why does engineering-led SEO ship fixes faster than content agencies?',
      paragraphs: [
        'Content-only agencies send audit spreadsheets that stall in developer backlogs for months. Pairing search leads directly with engineers who ship [web applications](/services/web-application-development), [custom software](/services/custom-software-development), and [Next.js SEO audits](/services/nextjs-seo-audit) gets canonical, redirect, schema, and Core Web Vitals pull requests deployed in days.',
        'Alongside Glitz & Glamour Studio (7 North County city hubs and 5 active special-event pages) and Rise Up Roofing (81 canonical URLs paired with a 5-macro / 15-Kanban stage CRM), we build search-ready platforms for Himalaya Security Services (`himalayasecurity.com` multi-city hubs in Pakistan), Think On Trip (`thinkontrip.com` destination and visa routes in Oman), and Opulique Oman (`opuliqueoman.com` Product schema and catalog SEO).',
      ],
    },
    {
      id: 'scope-limits-and-verification',
      h2: 'How much does ongoing SEO cost and how long do results take?',
      paragraphs: [
        'Illustrative ongoing SEO plans start **from $500/month** as a flat monthly plan sized to your URL count, engineering pull requests, and new page pace—final terms are scoped in writing. Indexation fixes typically show in Search Console within 2 to 4 weeks, while competitive rankings build over 3 to 6 months.',
        'A valid sitemap, clean schema, or 100/100 lab score never guarantees page-one rankings. Before every release, we check your URL list, HTTP status codes, canonicals, H1s, and internal links on staging—see our [Next.js indexability guide](/blog/check-nextjs-page-indexability), review [monthly plans](/pricing), or start via [contact](/contact?service=search-engine-optimization).',
      ],
    },
  ],
  stack: [
    {
      name: 'Google Search Console & URL Inspection',
      why: 'Shows real query impressions, click rates, canonical picks, and exact indexing status.',
    },
    {
      name: 'Full HTML & Screaming Frog crawls',
      why: 'Catches broken links, duplicate titles, missing image dimensions, and H1 errors across every URL.',
    },
    {
      name: 'Next.js Metadata, Sitemaps & JSON-LD',
      why: 'Emits server-side titles, Open Graph cards, `lastmod` dates, and linked schema on every build.',
    },
    {
      name: 'Core Web Vitals & payload checks',
      why: 'Tracks mobile LCP, INP, CLS, and HTML byte weight before new code ships live.',
    },
  ],
  timeline: [
    {
      label: 'Month 01',
      title: 'Crawl audit & code fixes',
      body: 'Fix indexing blockers, sitemaps, canonicals, redirects, H1s, and Search Console tracking.',
    },
    {
      label: 'Month 02',
      title: 'Service pages & JSON-LD',
      body: 'Deepen thin commercial pages, wire `@id` schema graphs, and clean up generic link anchors.',
    },
    {
      label: 'Month 03',
      title: 'Local hubs & buyer guides',
      body: 'Ship city or vertical landing pages and practical comparison guides that earn links and leads.',
    },
    {
      label: 'Ongoing Monthly',
      title: 'GSC iteration & CTR tuning',
      body: 'Upgrade pages ranking in positions 3–15, merge overlapping posts, and guard Core Web Vitals.',
    },
  ],
  costDrivers: {
    title: 'What shapes an SEO monthly contract scope',
    status: 'From $500/mo (flat plan)',
    steps: [
      {
        code: '01',
        title: 'Codebase health',
        detail: 'Client-rendered SPA debt vs clean server-rendered templates.',
      },
      {
        code: '02',
        title: 'URL & city footprint',
        detail: 'Single-location service site vs multi-city or catalog routes.',
      },
      {
        code: '03',
        title: 'Monthly ship pace',
        detail: 'Volume of engineering PRs, new landing pages, and buyer guides.',
      },
      {
        code: '04',
        title: 'SERP competition',
        detail: 'Regional trade queries vs national B2B software terms.',
      },
    ],
  },
  processSummary: [
    'Crawl your live URLs and Search Console logs to find indexing and speed leaks.',
    'Map buyer queries to one clear service, city, or guide URL per intent.',
    'Ship HTML, canonical, schema, and copy upgrades straight into your repo.',
    'Review matched-window clicks, impressions, and leads each month to pick next wins.',
  ],
  proofPillarId: 'seo-visibility',
  proofScreens: ['riseup-san-diego-projects-map', 'glitz-gsc-growth-verified'],
  portfolioIds: ['himalaya-security', 'think-on-trip', 'opulique-oman'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: [
    'nextjs-seo-audit',
    'paid-advertising',
    'web-application-development',
    'custom-software-development',
  ],
  relatedPostSlugs: [
    'programmatic-local-seo-nextjs-technical-checklist',
    'check-nextjs-page-indexability',
    'website-migration-url-preservation-checklist',
    'nextjs-vs-wordpress-for-business-sites-portals',
  ],
  faqs: [
    {
      question: 'How much do your technical SEO services cost?',
      answer:
        'Ongoing SEO runs on a flat monthly plan starting from $500/month, sized to your URL count, codebase fixes, and content pace—zero hourly billing. One-off App Router teardowns use a fixed [Next.js SEO audit](/services/nextjs-seo-audit) quote ($1,500–$3,500 illustrative band). Compare [monthly SEO plans and fixed quotes](/pricing).',
    },
    {
      question: 'Do your engineers write code fixes or only send audit spreadsheets?',
      answer:
        'Our engineers ship pull requests directly in your repository. We update routing, titles, single-H1 layouts, canonical tags, redirects, sitemaps, and JSON-LD schema on staging for your review.',
    },
    {
      question: 'Can you improve our current site without forcing a full rebuild?',
      answer:
        'Yes. Most clients start on their existing codebase. We only suggest replatforming when a locked CMS blocks basic canonicals, clean URLs, or acceptable mobile speed.',
    },
    {
      question: 'How do you measure SEO progress without vanity metrics?',
      answer:
        'We compare equal day-count windows in Google Search Console: submitted vs indexed URLs, non-branded clicks, impressions, click-through rate, and tracked contact or booking leads.',
    },
    {
      question: 'Why are my Next.js or React pages crawled but not indexed?',
      answer:
        'Common causes include client-only rendering that hides copy in empty shells, duplicate canonical URLs, soft-200 error pages, or thin boilerplate text. Server HTML and unique page value fix the root cause.',
    },
    {
      question: 'Does adding `llms.txt` boost Google or AI search rankings?',
      answer:
        'No. Google has stated that `llms.txt` plays no role in Google Search, and no proven ranking effect exists. Clean server HTML in reading order, clear facts, and primary citations help both search crawlers and AI answer tools.',
    },
    {
      question: 'Will FAQ schema give our service pages star or dropdown rich results?',
      answer:
        'Not for most businesses. Since August 2023, Google shows FAQ rich results mainly for government and health domains. We still include visible FAQs and clean schema because buyers read them before enquiring.',
    },
    {
      question: 'How long does technical SEO take to show real movement?',
      answer:
        'Indexation and crawl fixes often register in Search Console within 2 to 4 weeks after deploy. Competitive commercial rankings and steady click growth build over 3 to 6 months.',
    },
  ],
  published: true,
};
