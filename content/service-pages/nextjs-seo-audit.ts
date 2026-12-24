import type { ServiceItem } from '../types';

export const nextjsSeoService: ServiceItem = {
  slug: 'nextjs-seo-audit',
  title: 'Next.js SEO audit & implementation',
  h1: 'Next.js SEO audits with fixes your team can ship',
  seoTitle: 'Next.js SEO Audit & Implementation | Projekts Vision',
  ogTitle: 'Next.js SEO Audit & Implementation | Projekts Vision',
  metaDescription:
    'Request a Next.js SEO audit for missing pages or indexing issues. Get a prioritized repair plan, optional code changes and a test for every fix.',
  author: 'zeeshan-khan',
  reviewedBy: 'bilal-ahmed',
  reviewerId: 'bilal-ahmed',
  primaryKeyword: 'Next.js SEO audit',
  secondaryKeywords: [
    'technical SEO agency',
    'Next.js App Router SEO',
    'Next.js technical SEO fixes',
    'React server rendering audit',
    'Next.js canonical and sitemap check',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  sources: [
    {
      label: 'Next.js Docs: generateMetadata Function & Metadata API',
      url: 'https://nextjs.org/docs/app/api-reference/functions/generate-metadata',
      claim: 'Server metadata resolution, canonical alternates, metadataBase, and streaming head behavior.',
    },
    {
      label: 'Next.js Docs: notFound Function',
      url: 'https://nextjs.org/docs/app/api-reference/functions/not-found',
      claim: 'HTTP 404 status behavior vs streamed 200 responses when headers have already flushed.',
    },
    {
      label: 'Next.js Docs: sitemap.xml File Convention',
      url: 'https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap',
      claim: 'Typed App Router sitemap generation with per-route lastModified dates and image entries.',
    },
    {
      label: 'Google Search Central: Understand JavaScript SEO Basics',
      url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
      claim: 'Delivering primary text, links, and status codes cleanly in initial server HTML.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/nextjs-seo-audit-pipeline.svg',
      note: 'Five-stage Next.js App Router SEO audit and CI verification workflow diagram.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio (Next.js 16.1.1, San Marcos, CA): 64 of 69 submitted sitemap URLs indexed as of Dec 1, 2026; 266 clicks and 11,851 impressions over 90 days; 80/80 single-H1 pass; code-audit findings C01–C04.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing (Next.js 16.3.3, California): 81 canonical sitemap URLs and 68 clicks / 24,081 impressions over 34 days as of Oct 11, 2026.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/seo-service-areas.webp',
      note: 'Shipped Next.js 16 local landing route in San Marcos, CA with server-rendered breadcrumb schema.',
    },
  ],
  pricingModel: 'project',
  shortLine:
    'Find why Next.js App Router pages fail to index, stream hidden HTML, or leak canonicals—then ship tested pull requests.',
  tags: ['App Router SSR', 'Indexability', 'Code PR fixes'],
  preview: 'seo-discovery',
  previewCaption:
    'Illustrative Next.js route and HTML diagnostic; search indexing and rankings are decided by Google, never guaranteed.',
  workbenchH2:
    'A Next.js SEO audit that checks raw HTML, routes, and status codes together',
  painPointsHeading: 'Signs your application needs a Next.js SEO audit',
  whatWeBuildHeading: 'What we build during a Next.js SEO audit & fix sprint',
  useCasesHeading:
    'Where a code-level Next.js SEO audit fixes lost organic visibility',
  heroScene: {
    src: '/services/nextjs-seo-audit.webp',
    alt: 'Next.js SEO audit diagnostics inspecting App Router HTML, canonicals, sitemaps, and GSC indexation',
    contextLabel: '5-stage App Router & HTML audit',
    caption: 'Raw SSR HTML, real 404 status gates, self-canonicals, RSC payload budgets, and CI checks.',
    width: 1200,
    height: 750,
  },
  proboRole: 'Search Diagnostics',
  proboTip:
    'Listing a URL in sitemap.ts never proves it returns HTTP 200, clean server HTML, or a matching canonical.',
  contactScene: 'software',
  intro:
    'A Next.js SEO audit inspects your App Router or Pages Router code, raw server HTML, HTTP status codes, canonicals, `app/sitemap.ts`, and Core Web Vitals, then ships pull requests to fix every defect. Illustrative planning bands run $1,500–$3,500 under a written fixed quote after scoping—zero hourly billing and zero fake ranking promises.',
  painPoints: [
    {
      title: 'Suspense wrappers stream copy outside `<main>`',
      detail:
        'Calling `dynamic(..., { ssr: false })` below a broad `<Suspense>` boundary pushes sections into `<div hidden id="S:...">` blocks after the closing `main` element. Non-JS crawlers miss key text and FAQs.',
    },
    {
      title: 'Missing dynamic slugs return soft HTTP 200s',
      detail:
        'When a dynamic route starts streaming before checking the database, calling `notFound()` late leaves the HTTP status at 200—creating soft-404 bloat in Search Console.',
    },
    {
      title: 'Metadata and canonicals inherit the wrong URL',
      detail:
        'Misconfigured `metadataBase` or shared layout defaults stamp the homepage canonical onto child pages, telling Google to drop your deep routes from the index.',
    },
    {
      title: 'Oversized client props bloat RSC flight scripts',
      detail:
        'Passing full content arrays into `"use client"` components balloons `self.__next_f` script payloads past 60% of HTML bytes and slows mobile Interaction to Next Paint.',
    },
  ],
  whatWeBuild: [
    'Route-by-route raw HTML crawl checking `<main>` copy, single H1s, and streamed `<div hidden id="S:...">` blocks.',
    'Status and metadata fixes for [`generateMetadata()`](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [`notFound()`](https://nextjs.org/docs/app/api-reference/functions/not-found), and 301/308 redirects.',
    'Typed [`sitemap.ts`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) sync, self-referencing canonicals, and linked `@id` JSON-LD graphs.',
    'Automated Node release-check scripts so future deploys never re-break titles, H1s, links, or 404 status codes.',
  ],
  deliverables: [
    'Written audit mapping every observed defect to exact file paths, line numbers, and root causes.',
    'Reviewed pull requests fixing SSR boundaries, metadata, canonicals, sitemaps, and image dimensions.',
    'Candidate-build crawl log proving HTTP 200 on live routes, 404 on invalid slugs, and zero redirect-chain links.',
    'CI quality script and handover guide covering Search Console URL Inspection and ongoing checks.',
  ],
  useCases: [
    {
      title: 'Post-migration traffic & index drops.',
      body:
        'Moving from WordPress or an old SPA to Next.js can drop pages when redirects, slashes, or SSR rules break.',
      example:
        'See our [website migration URL checklist](/blog/website-migration-url-preservation-checklist) for one-hop 301/308 checks.',
    },
    {
      title: 'Fixing local & dynamic `[slug]` routes.',
      body:
        'Dynamic routes stall when thin templates overlap or old alias paths stay live without redirects.',
      example:
        'On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) (`Next.js 16.1.1` in San Marcos, CA), the team consolidated alias URLs with permanent redirects. We checked the destinations, sitemap entries and canonical tags together so the team could spot a regression after deployment.',
    },
    {
      title: 'Keeping private portals out of Google.',
      body:
        'Hybrid apps mix public pages with private dashboards. We lock auth routes with `noindex` while public hubs stay fast and crawlable.',
      example:
        'Pair public hubs safely with a [customer self-service portal](/solutions/customer-self-service-portal). On Rise Up (`Next.js 16.3.3`), 81 canonical URLs earned 68 clicks and 24,081 impressions in 34 days (as of Oct 11, 2026) while `/careers/[slug]` stayed `noIndex`.',
    },
    {
      title: 'Pre-launch & Next.js 16 upgrade checks.',
      body:
        'Before a major release, we crawl a local build to catch soft-200 bugs, duplicate titles, and broken schema.',
      example:
        'Follow our step-by-step tests in the [Next.js page indexability guide](/blog/check-nextjs-page-indexability).',
    },
  ],
  comparison: {
    title: 'Generic SEO tool scan vs an engineering Next.js SEO audit',
    intro:
      'Generic crawlers spot surface symptoms. They cannot see which App Router file or Suspense wrapper caused the bug.',
    columns: ['Audit layer', 'Generic crawler PDF', 'Projekts Vision Next.js audit'],
    rows: [
      [
        'Stage 01 · Raw SSR HTML.',
        'Reads browser DOM only; misses hidden `S:` divs.',
        'Diffs raw HTML vs DOM and fixes `ssr: false` leaks.',
      ],
      [
        'Stage 02 · Status & metadata.',
        'Misses soft-200 responses on bad slugs.',
        'Tests fake slugs and fixes `generateMetadata` + `notFound()` order.',
      ],
      [
        'Stage 03 · Canonicals & sitemap.',
        'Lists duplicates with no code path.',
        'Syncs `sitemap.ts`, `redirects.json`, and self-canonicals in code.',
      ],
      [
        'Stage 04 · Web Vitals & RSC.',
        'Says "trim JS" with zero file hints.',
        'Splits leaf client islands to shrink `self.__next_f` and speed up LCP.',
      ],
      [
        'Stage 05 · Release gate.',
        'Static PDF that goes stale next week.',
        'Adds a local Node check script to block future regressions.',
      ],
    ],
  },
  bodySections: [
    {
      id: 'app-router-streaming-and-status-bugs',
      h2: 'Which Next.js App Router bugs block crawling and indexing?',
      paragraphs: [
        'Three Next.js code defects cause most indexing drops: broad `<Suspense>` wrappers pushing content outside `<main>` in hidden streaming divs, late `notFound()` calls returning soft HTTP 200s on missing slugs, and shared layout `metadataBase` rules stamping homepage canonicals onto child routes. We audit raw server HTML before JavaScript runs to isolate every fault.',
        'First, we check `<Suspense>` wrappers. Putting a broad `<Suspense>` around a client widget (`ssr: false`) pushes page copy into `<div hidden id="S:...">` tags after the closing `main` element. Moving `<Suspense>` down to the leaf widget keeps H2s and FAQs inside `<main>`, matching [Google JavaScript SEO rules](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).',
        'Second, we hit fake dynamic URLs on a production build. In our Dec 1, 2026 audit on Glitz & Glamour Studio, we caught soft-200 streaming on missing `/special-events/[slug]` routes (`C01`), 23 unredirected aliases (`C02`), and stale `lastmod` dates on 27 service pages (`C03`). Checking data before streaming restores a true HTTP 404.',
      ],
    },
    {
      id: 'sample-audit-reproducible-checks',
      h2: 'How do we verify `app/sitemap.ts`, `app/robots.ts`, and fixes?',
      paragraphs: [
        'Every audit finding pairs an exact source file path with a pass/fail HTTP check run against a production build. We verify that `app/sitemap.ts` outputs only live HTTP 200 self-canonical URLs with honest `lastModified` dates, while `app/robots.ts` allows public routes and points directly to your XML sitemap.',
        'We separate hard code bugs (duplicate titles, missing image dimensions, redirect-chain links, or 80/80 single-H1 checks) from ranking hypotheses that require 28-day Search Console observation. See our [Next.js page indexability guide](/blog/check-nextjs-page-indexability) for sample `app/sitemap.ts` and `app/robots.ts` code.',
      ],
      h3s: [
        {
          title: 'Raw HTML vs DOM diff.',
          text: 'Confirm H1, main prose, links, and JSON-LD arrive before browser scripts run.',
        },
        {
          title: 'Invalid-slug 404 gate.',
          text: 'Hit missing `/blog/*` and `/services/*` paths to verify HTTP 404 plus `noindex`.',
        },
        {
          title: 'Zero redirect-source links.',
          text: 'Scan every link in `<main>`, nav, and footer so none point to a 301/308 source.',
        },
        {
          title: 'Clean `lastmod` & schema.',
          text: 'Verify `sitemap.xml` dates and check that `Article.author` maps to a real `Person`.',
        },
      ],
    },
    {
      id: 'audit-pricing-tiers-and-migration-risk',
      h2: 'How much does a Next.js SEO audit cost and what are the tiers?',
      paragraphs: [
        'Illustrative USD planning bands for a Next.js SEO audit run **$1,500** (Express Audit), **$2,500** (Full App Router Crawl + Schema), and **$3,500** (Migration + Core Web Vitals Remediation). Every project receives a written fixed quote after scoping your route count, CMS setup, and whether our engineers ship the pull requests directly.',
        'Each tier protects migration safety by checking one-hop 301/308 redirect maps, rollback readiness, and production-build 404 checks before DNS cutover. Review [website migration URL checks](/blog/website-migration-url-preservation-checklist) or compare full [fixed project quotes](/pricing).',
      ],
      h3s: [
        {
          title: '$1,500 · Express Audit (illustrative band)',
          text: 'Raw HTML crawl, soft-200 status checks, `app/sitemap.ts` and `app/robots.ts` review, canonical check, and prioritized fix spec.',
        },
        {
          title: '$2,500 · Full App Router Crawl + Schema (illustrative band)',
          text: 'Everything in Express plus code-level `<Suspense>` boundary audit, linked `@id` JSON-LD schema design, and PRs for core metadata fixes.',
        },
        {
          title: '$3,500 · Migration + CWV Remediation (illustrative band)',
          text: 'Staging pre-flight audit, 301/308 chain elimination, rollback checklist, RSC payload trimming toward `LCP <= 2.5s` / `INP <= 200ms`, and CI check script.',
        },
        {
          title: 'Migration risk & rollback gate',
          text: 'Keep old URLs mapped 1:1 with zero two-hop chains, hold legacy DNS TTL low during cutover, and verify Search Console coverage within 48 hours.',
        },
      ],
    },
    {
      id: 'cwv-rsc-payload-and-ci-gates',
      h2: 'How do RSC payloads affect Core Web Vitals in Next.js?',
      paragraphs: [
        'Passing full data arrays into `"use client"` components copies every string inside `self.__next_f` flight scripts, bloating HTML bytes and slowing mobile hydration and INP. Keeping static copy in Server Components, passing minimal props to client islands, and moving FAQs to native `<details>` cuts payload weight directly.',
        'That cleanup drives p75 targets (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`). Pair this sprint with [ongoing technical SEO](/services/search-engine-optimization), [web app builds](/services/web-application-development), or [server-side ad conversion attribution](/blog/google-ads-meta-capi-server-side-attribution), read our [local SEO in Next.js checklist](/blog/programmatic-local-seo-nextjs-technical-checklist), check [fixed quotes](/pricing), or use [contact](/contact?service=nextjs-seo-audit).',
      ],
    },
  ],
  stack: [
    {
      name: 'Next.js 15 & 16 App Router',
      why: 'Deep familiarity with Server Components, `generateStaticParams`, `generateMetadata`, and streaming.',
    },
    {
      name: 'Local build & HTTP crawlers',
      why: 'Audits raw HTML, gzip byte budgets, RSC share, H1 counts, and 5-gram duplicate text before deploy.',
    },
    {
      name: 'Google Search Console & CrUX',
      why: 'Reconciles code fixes against URL Inspection indexing states and p75 field Core Web Vitals.',
    },
    {
      name: 'TypeScript schema & link validators',
      why: 'Fails builds early when required metadata, `Person` authors, or canonical paths drift.',
    },
  ],
  timeline: [
    {
      label: 'Days 1–3',
      title: 'Repo & live crawl diagnosis',
      body: 'Crawl production and staging HTML, inspect App Router layouts, and review Search Console.',
    },
    {
      label: 'Days 4–7',
      title: 'Ranked defect & fix spec',
      body: 'Deliver file-level findings sorted by indexing and conversion impact with clear acceptance tests.',
    },
    {
      label: 'Week 02',
      title: 'PR implementation sprint',
      body: 'Ship clean pull requests for SSR boundaries, canonicals, sitemaps, 404s, schema, and CWV.',
    },
    {
      label: 'Handover',
      title: 'Candidate verification & CI gate',
      body: 'Run full release checks on staging, verify production deploy, and hand over automated scripts.',
    },
  ],
  costDrivers: {
    title: 'What shapes Next.js SEO audit scope and fixed quotes',
    status: 'Illustrative $1,500–$3,500 band',
    steps: [
      {
        code: '01',
        title: 'Router & rendering mix',
        detail: 'Single App Router app vs hybrid Pages + App Router or external headless CMS.',
      },
      {
        code: '02',
        title: 'Route & redirect count',
        detail: '20 static routes vs thousands of dynamic `[slug]` pages and legacy 301 maps.',
      },
      {
        code: '03',
        title: 'Audit vs PR execution',
        detail: 'Diagnostic spec for your team vs our engineers shipping the code fixes directly.',
      },
      {
        code: '04',
        title: 'CWV & bundle depth',
        detail: 'Metadata and indexing cleanup vs deep client-component splitting for LCP and INP.',
      },
    ],
  },
  processSummary: [
    'Lock route scope, environments, Search Console access, and acceptance rules in writing.',
    'Crawl served HTML and inspect Next.js routing, metadata, Suspense, and schema code.',
    'Ship and test targeted pull requests against an isolated production build.',
    'Hand over verified code, CI check scripts, and post-deploy Search Console steps.',
  ],
  proofPillarId: 'seo-visibility',
  proofScreens: ['glitz-gsc-growth-verified', 'glitz-seo-service-areas'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: [
    'search-engine-optimization',
    'web-application-development',
    'custom-software-development',
    'product-design',
  ],
  relatedPostSlugs: [
    'check-nextjs-page-indexability',
    'website-migration-url-preservation-checklist',
    'programmatic-local-seo-nextjs-technical-checklist',
    'nextjs-vs-wordpress-for-business-sites-portals',
  ],
  faqs: [
    {
      question: 'How is a Next.js SEO audit priced?',
      answer:
        'Illustrative USD planning bands run $1,500 for an Express Audit, $2,500 for a Full App Router Crawl + Schema sprint, and $3,500 for Migration + CWV Remediation. Final pricing uses a written fixed project quote after scoping—never hourly billing. See [fixed quotes and monthly plans](/pricing).',
    },
    {
      question: 'Do you implement the Next.js code fixes or only write a report?',
      answer:
        'Both. You can request a code-level audit for your internal team, or have our Next.js engineers open pull requests and verify the build directly.',
    },
    {
      question: 'Why does Google Search Console say "Crawled — currently not indexed" on Next.js routes?',
      answer:
        'Common causes include client-only shells hiding main text, accidental homepage canonical inheritance, thin city or tag clones, or links to old paths. Our audit pinpoints which layer failed per URL.',
    },
    {
      question: 'How do `<Suspense>` and `dynamic(..., { ssr: false })` affect crawlers?',
      answer:
        'A page-level `<Suspense>` around a `ssr: false` widget streams sections inside hidden `<div hidden id="S:...">` tags after the closing `main` element. Scoping `<Suspense>` to the leaf widget keeps prose inside the `main` landmark.',
    },
    {
      question: 'Why do missing dynamic `[slug]` routes sometimes return HTTP 200 in Next.js?',
      answer:
        'If streaming flushes headers before your data fetch calls `notFound()`, HTTP status stays 200. Checking critical route data before streaming restores a true 404.',
    },
    {
      question: 'Can you audit a Next.js site before we migrate from WordPress or an old SPA?',
      answer:
        'Yes. Auditing your staging build and 301 map before DNS cutover prevents lost rankings, broken canonicals, and 404 spikes.',
    },
    {
      question: 'Who owns the audit scripts, code changes, and Search Console property?',
      answer:
        'Your business owns 100% of the repository commits, CI check scripts, and Google Search Console / analytics accounts.',
    },
    {
      question: 'Does passing every technical check guarantee #1 Google rankings?',
      answer:
        'No. Technical fixes clear crawl, rendering, and canonical blocks so pages compete fairly, while rankings still depend on content value, links, and competition.',
    },
  ],
  published: true,
};
