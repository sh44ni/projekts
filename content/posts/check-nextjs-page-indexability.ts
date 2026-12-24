import type { BlogPost } from '../types';

export const checkNextjsPageIndexabilityPost: BlogPost = {
  slug: 'check-nextjs-page-indexability',
  title: 'How to Check Next.js Page Indexability in App Router',
  seoTitle: 'Check Next.js Page Indexability: SSR, Canonicals & 404s',
  metaDescription:
    'Verify Next.js page indexability with curl checks for App Router streaming, S: hidden divs, soft-200 404s, and 64/69 indexed GSC proof. Run the audit.',
  ogTitle: 'How to Check Next.js Page Indexability: CLI, Streaming & GSC',
  excerpt:
    'To check Next.js page indexability, inspect the live production response across five layers: HTTP status on valid and missing slugs, robots headers and meta tags, raw SSR HTML outside Suspense S: hidden divs, self-canonicals and sitemap parity, and Search Console URL Inspection.',
  category: 'SEO & Ads',
  cluster: 'SEO & Ads',
  readingTime: '10 min read',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  editorId: 'bilal-ahmed',
  primaryKeyword: 'Next.js page indexability',
  secondaryKeywords: [
    'check Next.js page indexability',
    'Next.js App Router SEO troubleshooting',
    'Next.js App Router canonical debugging',
    'Suspense hidden div S: SEO',
    'Next.js soft 200 notFound 404',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/blog/covers/nextjs-indexability-audit.webp',
  ctaLabel: 'Book a Next.js SEO audit',
  relatedServiceSlug: 'nextjs-seo-audit',
  relatedServiceSlugs: ['nextjs-seo-audit', 'search-engine-optimization', 'web-application-development'],
  relatedSolutionSlug: 'customer-self-service-portal',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'search-engine-optimization',
  sources: [
    {
      label: 'Next.js Docs — generateMetadata Function',
      url: 'https://nextjs.org/docs/app/api-reference/functions/generate-metadata',
      claim: 'App Router resolves metadata on the server and may stream metadata into the HTML body for bots that do not block on full head rendering.',
    },
    {
      label: 'Next.js Docs — notFound Function',
      url: 'https://nextjs.org/docs/app/api-reference/functions/not-found',
      claim: 'Calling notFound() renders not-found UI, and returns HTTP 404 when invoked before response headers have streamed.',
    },
    {
      label: 'Next.js Docs — sitemap.xml File Convention',
      url: 'https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap',
      claim: 'app/sitemap.ts exports typed canonical URL inventories and accurate lastModified dates.',
    },
    {
      label: 'Google Search Central — Consolidate Duplicate URLs',
      url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      claim: 'Consistent HTTP redirects, rel=canonical tags, internal links, and sitemap entries reinforce the preferred canonical URL.',
    },
    {
      label: 'Google Search Central — JavaScript SEO Basics',
      url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
      claim: 'Server-rendered HTML delivers primary copy and links immediately without waiting on deferred JavaScript execution or failing client effects.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/check-nextjs-page-indexability-layers.svg',
      note: 'Five-layer App Router indexability verification flow covering HTTP status, robots directives, SSR Suspense HTML, canonical/sitemap parity, and Search Console.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio (Next.js 16.1.1, San Marcos, CA Suite 101): 64 of 69 sitemap URLs indexed as of Dec 1, 2026 (266 clicks / 11,851 impressions over 90d) plus real C01 soft-200 streaming and C03 stale lastmod audit findings.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing & Construction (Next.js 16.3.3, California): 81 canonical sitemap URLs (/careers/[slug] gated via noIndex: true) with 68 clicks and 24,081 impressions as of Oct 11, 2026.',
    },
  ],
  takeaways: [
    'An HTTP 200 status and a sitemap row prove technical eligibility, never guaranteed Google indexing.',
    'Always test one valid route (expect 200) and one fake slug (expect 404) so streamed App Router routes cannot leak soft-200 pages.',
    'Scan raw production HTML for root-layout canonical bugs and <div hidden id="S:..."> blocks streamed outside the closing main element.',
  ],
  diagram: {
    title: '5-Layer Next.js Indexability Gate',
    status: 'App Router SEO check',
    steps: [
      { code: '01', title: 'HTTP & 404 Gate', detail: 'Confirm 200 in one hop on live routes and real 404 on fake slugs.' },
      { code: '02', title: 'Robots & Headers', detail: 'Check X-Robots-Tag, meta robots, and streamed body metadata.' },
      { code: '03', title: 'Raw SSR & S: Divs', detail: 'Verify H1 and answer sit inside main with zero S: hidden divs.' },
      { code: '04', title: 'Canonical & Sitemap', detail: 'Match self-canonicals, internal links, and 200-only sitemap URLs.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'To verify **Next.js page indexability**, test your live production URL across five layers. Check HTTP status on valid and fake slugs, `X-Robots-Tag` and `<meta name="robots">` rules, raw SSR HTML outside `<Suspense>` blocks, self-canonicals matched to `/sitemap.xml`, and Google Search Console URL Inspection.',
    },
    {
      type: 'p',
      text: 'Viewing a file in `app/` or seeing a green Lighthouse score proves very little. An HTTP `200` status and a sitemap row show technical eligibility, not guaranteed indexing. Google still decides whether your page adds enough unique value to include.',
    },
    {
      type: 'p',
      text: 'This guide merges our canonical, sitemap, and App Router rendering checks into one workflow. We run these exact steps in every [Next.js SEO audit](/services/nextjs-seo-audit) and [technical SEO engagement](/services/search-engine-optimization).',
    },
    {
      type: 'h2',
      id: 'five-layer-verification-order',
      text: 'Five layers to verify Next.js page indexability in order',
    },
    {
      type: 'p',
      text: 'Debug from the wire inward across five ordered checks. Teams often rewrite titles or tweak sitemaps while missing a proxy `X-Robots-Tag: noindex` header, a two-hop redirect, or a client hook hiding primary copy.',
    },
    {
      type: 'ol',
      items: [
        '**Test HTTP status & fake slugs:** Confirm live URLs return 200 in one hop and unknown slugs return a real 404.',
        '**Inspect robots headers & meta tags:** Check both `X-Robots-Tag` headers and HTML `<meta name="robots">` rules.',
        '**Audit raw SSR HTML:** Verify the H1 and direct answer sit inside `<main>` with zero `<div hidden id="S:...">` blocks.',
        '**Reconcile canonicals & sitemaps:** Align self-canonicals, internal links, and 200-only `/sitemap.xml` URLs.',
        '**Verify in Search Console:** Run URL Inspection to match user-declared and Google-selected canonicals.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/check-nextjs-page-indexability-layers.svg',
      alt: 'Five-layer Next.js page indexability verification flow from HTTP status to Search Console',
      caption: 'Check in order: Layer 1 status and 404s, Layer 2 robots rules, Layer 3 SSR HTML, Layer 4 canonicals and sitemaps, and Layer 5 Search Console.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'layer-1-http-status-and-soft-200',
      text: 'Layer 1: test HTTP status, redirects, and soft-200 missing slugs',
    },
    {
      type: 'p',
      text: 'Run checks against a production build (`next start` or live HTTPS), never `next dev`. Test `http://`, `https://`, `www`, and trailing-slash variants of a real route. Every variant should resolve to one HTTPS URL in a **single `301` or `308` hop** while keeping the deep path.',
    },
    {
      type: 'p',
      text: 'Next, request a fake slug like `/blog/does-not-exist-999`. Per the [Next.js notFound() documentation](https://nextjs.org/docs/app/api-reference/functions/not-found), streaming a `<Suspense>` shell **before** awaiting the lookup that calls `notFound()` flushes HTTP `200` first. Bots then crawl hundreds of soft-404 URLs.',
    },
    {
      type: 'code',
      lang: 'bash',
      caption: 'Layer 1 & 2 CLI commands checking status hops, headers, and fake slugs.',
      code: `# 1. Check valid page returns 200 and inspect X-Robots-Tag.
curl -sSI https://example.com/services/nextjs-seo-audit | grep -iE '^(HTTP/|location:|x-robots-tag:)'

# 2. Check www redirect keeps deep path in 1 hop (301 or 308).
curl -sSI https://www.example.com/services/nextjs-seo-audit | grep -iE '^(HTTP/|location:)'

# 3. Negative-slug check: fake slug MUST return HTTP 404.
curl -sSI https://example.com/blog/unknown-slug-999 | head -n 5`,
    },
    {
      type: 'h2',
      id: 'layer-2-robots-and-streamed-metadata',
      text: 'Layer 2: inspect robots headers, meta tags, and streamed metadata',
    },
    {
      type: 'p',
      text: 'Two traps hide inside Layer 2. Preview hosts, nginx rules, or staging flags (`VERCEL_ENV !== "production"`) often add `X-Robots-Tag: noindex` in HTTP headers while HTML `<meta name="robots">` looks fine. Always inspect both.',
    },
    {
      type: 'p',
      text: 'Keep `robots.txt` and `noindex` jobs separate too. Disallowing a path in `robots.txt` blocks Googlebot from fetching the URL, so Google **never reads** its `noindex` tag. To drop a gated view such as a [customer self-service portal](/solutions/customer-self-service-portal) login screen, allow crawling until Google sees `noindex`, or put private routes behind auth.',
    },
    {
      type: 'p',
      text: 'Watch how [Next.js generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) streams tags as well. For clients outside Next.js’s bot list, async tags can stream inside `<body>` instead of `<head>`. Read the full HTML body before flagging a missing canonical.',
    },
    {
      type: 'h2',
      id: 'layer-3-ssr-html-and-suspense-divs',
      text: 'Layer 3: audit raw SSR HTML and Suspense S: hidden divs',
    },
    {
      type: 'p',
      text: 'Per [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), Googlebot runs JavaScript, yet client-only copy still slows indexing and leaves non-JS AI bots (`GPTBot`, `ClaudeBot`, `PerplexityBot`) blind. Separate three distinct rendering bugs:',
    },
    {
      type: 'ul',
      items: [
        '**Client `useEffect` shell:** Initial HTML shows only a spinner. Move public copy into Server Components so answers ship on the first byte.',
        '**Broad `<Suspense>` + `dynamic(..., { ssr: false })` bailout:** Wrapping a whole page around an `ssr: false` widget streams copy in `<div hidden id="S:0">` blocks **after** the closing `main` element. Wrap only the small interactive leaf.',
        '**Stuck reveal animation:** Full copy sits in HTML, but an `opacity: 0` script fails. Disable JavaScript in DevTools to verify text and links stay visible.',
      ],
    },
    {
      type: 'code',
      lang: 'js',
      caption: 'Node script checking HTTP status, canonical, H1 count, and S: hidden divs.',
      code: `// Run: node check-url.mjs https://example.com/blog/your-slug.
const res = await fetch(process.argv[2], { redirect: 'manual' });
const html = await res.text();
console.table({
  status: res.status,
  xRobots: res.headers.get('x-robots-tag') ?? 'none',
  canonical: html.match(/rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1],
  h1Count: [...html.matchAll(/<h1\\b/gi)].length,
  hiddenStreams: [...html.matchAll(/<div\\b[^>]*\\bhidden\\b[^>]*\\bid=["']S:/gi)].length,
});`,
    },
    {
      type: 'h2',
      id: 'layer-4-canonicals-and-sitemaps',
      text: 'Layer 4: reconcile canonicals, root layout inheritance, and sitemaps',
    },
    {
      type: 'p',
      text: 'One App Router bug comes straight from bad tutorials. Developers set `metadataBase` plus `alternates: { canonical: "/" }` in `app/layout.tsx`, expecting Next.js to append subpage paths. It does not! Every child route without its own `alternates.canonical` inherits `/` and tells Google it duplicates Home.',
    },
    {
      type: 'p',
      text: 'Follow [Google canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and the [Next.js sitemap.ts convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap). Make redirects, canonicals, internal `<a>` links, and `/sitemap.xml` agree on one URL per page.',
    },
    {
      type: 'table',
      caption: 'Illustrative canonical, status, and sitemap matrix (bare HTTPS host policy).',
      columns: ['Request pattern', 'Expected status', 'Declared canonical', 'In /sitemap.xml?'],
      rows: [
        ['Published `/blog/slug`', '200 OK.', '`https://example.com/blog/slug`.', 'Yes, real `lastModified`.'],
        ['`www` host + deep path', '301/308 to bare HTTPS.', '`https://example.com/blog/slug`.', 'No, final URL only.'],
        ['Path + `?utm_source=ads`', '200 OK.', '`https://example.com/blog/slug`.', 'No, strip tracking.'],
        ['Unknown `/blog/fake-99`', '404 Not Found.', 'None on error view.', 'No.'],
        ['Gated `noindex` route', '200 OK + `noindex`.', 'Self-referencing path.', 'No, exclude `noindex`.'],
      ],
    },
    {
      type: 'p',
      text: 'Keep calculator states, filter queries, and old redirecting slugs out of `app/sitemap.ts`. Never stamp `new Date()` on every build; bump `lastModified` only after real content edits. See our [website migration URL preservation checklist](/blog/website-migration-url-preservation-checklist) and [programmatic local SEO in Next.js](/blog/programmatic-local-seo-nextjs-technical-checklist) guide for multi-route rollouts.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Typed App Router app/sitemap.ts and app/robots.ts keeping 200-only URLs and honest lastModified dates.',
      code: `// app/sitemap.ts
import type { MetadataRoute } from 'next';

const ORIGIN = 'https://example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return getIndexablePages()
    .filter((page) => !page.noIndex && page.published)
    .map((page) => ({
      url: \`\${ORIGIN}\${page.path}\`,
      lastModified: page.updatedAt, // Real edit date — never new Date()
    }));
}

// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] }],
    sitemap: \`\${ORIGIN}/sitemap.xml\`,
    host: ORIGIN,
  };
}`,
    },
    {
      type: 'h2',
      id: 'cwv-and-migration-risk-checklist',
      text: 'Core Web Vitals (INP, LCP, CLS) and migration rollback checks',
    },
    {
      type: 'p',
      text: 'Indexability audits catch crawl blockers first, then verify real-user speed and migration safety. Slow hydration or a broken redirect map can stall organic growth for months even when every page returns HTTP 200. Check these thresholds and rollback controls before any production cutover.',
    },
    {
      type: 'ul',
      items: [
        '**LCP (`<= 2.5s` mobile):** Preload the hero image with `fetchPriority="high"` and keep above-the-fold text server-rendered instead of waiting on WebGL or JS animations.',
        '**INP (`<= 200ms`):** Split heavy interactive widgets into leaf Client Components so hydration does not block menu taps or form input.',
        '**CLS (`<= 0.1`):** Give every `<img>`, SVG diagram, and async banner explicit `width` and `height` attributes.',
        '**Migration & rollback risk:** Ship one-hop `301`/`308` redirects for every replaced URL, never redirect old pages blindly to `/`, and test `404` behavior on unknown slugs before switching DNS or PM2.',
      ],
    },
    {
      type: 'h2',
      id: 'layer-5-gsc-and-client-proof',
      text: 'Layer 5: confirm Search Console discovery and real Next.js 16 results',
    },
    {
      type: 'p',
      text: 'Once Layers 1 to 4 pass, open Google Search Console URL Inspection. Check that **User-declared canonical** matches **Google-selected canonical**. Confirm **Referring page** links appear in server HTML hubs like our [engineering guides hub](/blog), and inspect the crawled HTML tab.',
    },
    {
      type: 'p',
      text: 'Our [client case studies](/case-studies) show why code checks matter. On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, California (`935 W San Marcos Blvd, Suite 101`, `Next.js 16.1.1`), indexed pages grew from `7 of 45` sitemap URLs in May 2026 to **`64 of 69` submitted sitemap URLs indexed** as of Dec 1, 2026 after `308` redirect cleanup (`80/80` single-H1 pass; **`266 clicks` and `11,851 impressions`** over 90 days). Code audits also caught a `C01` soft-200 streaming bug on missing `/special-events/<slug>` routes and `C03` stale `lastmod` dates on 27 service pages.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/gsc-growth-verified.webp',
      alt: 'Verified Google Search Console performance and 64 of 69 indexed sitemap URLs for Glitz & Glamour Studio',
      caption:
        'Verified Google Search Console view for Glitz & Glamour Studio as of Dec 1, 2026: 266 clicks, 11,851 impressions over 90 days, and 64 of 69 sitemap URLs indexed.',
      width: 1200,
      height: 750,
    },
    {
      type: 'p',
      text: 'On Rise Up Roofing & Construction in California (`Next.js 16.3.3`), clean routing across **`81 canonical sitemap URLs`** (`16` services and `32` city pages, with `/careers/[slug]` set to `noIndex: true`) earned **`68 clicks` and `24,081 impressions`** as of Oct 11, 2026. Weighing CMS options first? Read [Next.js vs WordPress for business sites and portals](/blog/nextjs-vs-wordpress-for-business-sites-portals), or review our [fixed project quotes and monthly SEO retainers](/pricing).',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Next.js Docs — generateMetadata Function](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) — Metadata resolution, `metadataBase`, canonical inheritance, and streaming.',
        '[Next.js Docs — notFound Function](https://nextjs.org/docs/app/api-reference/functions/not-found) — Real HTTP 404 status codes vs post-stream soft-200 traps.',
        '[Next.js Docs — sitemap.xml File Convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) — Typed App Router sitemaps and `lastModified` dates.',
        '[Google Search Central — Consolidate Duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) — Aligning redirects, canonicals, internal links, and sitemaps.',
        '[Google Search Central — JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — Server HTML delivery, rendering waves, and script error safety.',
      ],
    },
    {
      type: 'cta',
      title: 'Seeing "Crawled — currently not indexed" on your Next.js routes?',
      text: 'If the checks still disagree, our [Next.js SEO audit and implementation service](/services/nextjs-seo-audit) traces the affected template and includes a retest. Start with one public URL and what changed.',
      ctaLabel: 'Request a Next.js SEO audit',
      href: '/contact?service=nextjs-seo-audit&offer=nextjs-audit',
    },
  ],
  faqs: [
    {
      question: 'Does an HTTP 200 status and sitemap entry guarantee Google will index my Next.js page?',
      answer:
        'No. Passing HTTP 200, canonical, and SSR checks proves technical eligibility. Google still judges content depth, internal links, and query fit before indexing.',
    },
    {
      question: 'Why do unknown dynamic slugs in Next.js App Router sometimes return HTTP 200?',
      answer:
        'Streaming a Suspense shell before awaiting the query that calls notFound() flushes HTTP 200 headers early. Await slug existence before streaming or inside generateMetadata.',
    },
    {
      question: 'Why did setting canonical: "/" in app/layout.tsx de-index our subpages?',
      answer:
        'Next.js does not append subpaths to a root canonical string. Child routes without their own alternates.canonical inherit "/" and tell Google they duplicate Home.',
    },
    {
      question: 'What are <div hidden id="S:..."> blocks in Next.js HTML source?',
      answer:
        'They are React Suspense chunks streamed after the closing main element and moved by client scripts. Wrapping a whole page around dynamic(..., { ssr: false }) hides copy from non-JS bots.',
    },
    {
      question: 'Should noindex pages stay in app/sitemap.ts until Google drops them?',
      answer:
        'Remove noindex routes from your regular sitemap to avoid conflicting signals. Leave them crawlable in robots.txt so Googlebot can read the noindex tag directly.',
    },
  ],
};
