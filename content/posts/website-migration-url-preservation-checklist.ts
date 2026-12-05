import type { BlogPost } from '../types';

export const websiteMigrationUrlPreservationChecklistPost: BlogPost = {
  slug: 'website-migration-url-preservation-checklist',
  title: 'Website Migration URL Preservation Checklist',
  seoTitle: 'Website Migration URL Preservation: 301 & 308 Checklist',
  metaDescription:
    'Run website migration URL preservation without losing rankings: build a 1-hop 301/308 redirect map, test staging, and audit Search Console indexing.',
  ogTitle: 'Website Migration URL Preservation: 1-Hop Redirect Checklist',
  excerpt:
    'Website migration URL preservation keeps your ranked pages, bookmarks, and ad links working during a site rebuild. Keep active slugs unchanged where you can. Map merged paths with one-hop 301 or 308 redirects, and test every route before launch.',
  category: 'SEO & Ads',
  cluster: 'SEO & Ads',
  readingTime: '8 min read',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  editorId: 'bilal-ahmed',
  primaryKeyword: 'website migration URL preservation',
  secondaryKeywords: [
    'website migration URL checklist',
    '301 vs 308 redirect map',
    'Next.js permanent redirect configuration',
    'prevent redirect chains during redesign',
    'post-migration Search Console indexing audit',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/services/search-engine-optimization.webp',
  ctaLabel: 'Scope a migration audit',
  relatedServiceSlug: 'search-engine-optimization',
  relatedServiceSlugs: ['search-engine-optimization', 'nextjs-seo-audit'],
  relatedSolutionSlug: 'custom-booking-platform',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'search-engine-optimization',
  sources: [
    {
      label: 'Google Search Central — Site Moves with URL Changes',
      url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
      claim: 'Site moves with URL changes require a complete legacy-to-new URL map, updated internal links, and Search Console verification.',
    },
    {
      label: 'Google Search Central — Redirects and Google Search',
      url: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
      claim: 'Google treats both HTTP 301 and HTTP 308 as permanent redirects that transfer ranking signals.',
    },
    {
      label: 'Google Search Central — Consolidate Duplicate URLs',
      url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      claim: 'Canonical tags, internal links, sitemaps, and redirects must agree on one preferred URL.',
    },
    {
      label: 'Next.js Documentation — redirects in next.config.js',
      url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects',
      claim: 'Setting permanent: true in Next.js redirects() emits an HTTP 308 Permanent Redirect.',
    },
    {
      label: 'IETF RFC 9110 — HTTP Semantics §15.4 (Redirection 3xx)',
      url: 'https://www.rfc-editor.org/rfc/rfc9110#section-15.4',
      claim: 'HTTP 308 preserves the request method and body across redirects, while HTTP 301 allows POST-to-GET rewrites.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/website-migration-url-preservation-checklist-flow.svg',
      note: 'Five-stage website migration URL preservation workflow from crawl inventory through 1-hop redirect QA and Search Console URL Inspection.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Dec 1, 2026 Google Search Console data for Glitz & Glamour Studio (San Marcos, CA): 64 of 69 submitted sitemap URLs indexed after the Nov 28 11-URL 308 consolidation, with 266 clicks and 11,851 impressions over 90 days.',
    },
    {
      type: 'code',
      ref: 'scripts/check-seo-release.mjs',
      note: 'Automated local release check asserting single-hop 301/308 redirects from content/redirects.json, www-to-apex path/query preservation, real 404s, and 200-only sitemap entries.',
    },
  ],
  takeaways: [
    'Keep working URL slugs unchanged unless you merge duplicate pages or fix broken paths.',
    'Give every old route one tested rule: 200 retain, one-hop 301 or 308 merge, or 404/410 retire.',
    'Lock staging with auth and noindex. Test hops manually, then strip staging locks at launch.',
  ],
  diagram: {
    title: '5-Stage URL Preservation Gate',
    status: 'Release checklist',
    steps: [
      { code: '01', title: 'Inventory Signals', detail: 'Merge live crawl, 16-month GSC, GA4 paths, and backlinks.' },
      { code: '02', title: 'Map Route Rules', detail: 'Assign 200 retain, 1-hop 301/308 merge, or 404/410 retire.' },
      { code: '03', title: 'Test Locked Staging', detail: 'Assert manual 1-hop status, self-canonicals, and zero chains.' },
      { code: '04', title: 'Cut Over & Inspect', detail: 'Deploy redirect config, ship 200-only sitemap, and check GSC.' },
    ],
  },
  faqs: [
    {
      question: 'Does Google treat HTTP 308 the same as HTTP 301 during a site migration?',
      answer: 'Yes. Per [Google Search Central redirect rules](https://developers.google.com/search/docs/crawling-indexing/301-redirects), Google treats both 301 and 308 as permanent signals. Both pass ranking weight the same way. Next.js sends 308 when permanent is true because [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-15.4) keeps POST methods intact.',
    },
    {
      question: 'Should I redirect deleted pages with no replacement to my homepage?',
      answer: 'No. Sending dead blog posts or expired promos to your homepage confuses buyers. Google also flags mass homepage redirects as soft 404 errors. Redirect an old URL only when a matching topic page exists. Otherwise serve a clean 404 or 410 code.',
    },
    {
      question: 'How long should permanent migration redirects stay in our server config?',
      answer: 'Keep permanent redirects live for at least one full year per [Google site move rules](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes). Leave them in place forever if external backlinks or saved bookmarks still hit those paths. A plain JSON redirect table adds almost zero server load.',
    },
    {
      question: 'Why did Search Console report Page with redirect after our launch?',
      answer: 'Seeing old URLs move into the Page with redirect bucket is normal after merging pages. You only have a bug if those old URLs remain inside sitemap.xml. Fix any internal links that still point to old paths instead of final 200 URLs.',
    },
    {
      question: 'Can we change design, CMS, and URL structure in the same release?',
      answer: 'You can, though changing visuals, your CMS, and URL slugs at once makes debugging harder. When teams compare [Next.js vs WordPress portals](/blog/nextjs-vs-wordpress-for-business-sites-portals), keeping current URL paths intact isolates template changes from redirect risk.',
    },
  ],
  body: [
    {
      type: 'p',
      text: '**Website migration URL preservation** keeps your ranked pages, saved bookmarks, and ad links working during a site rebuild. Keep active slugs unchanged whenever you can. Map merged URLs with one-hop 301 or 308 redirects to matching pages, and return real 404 or 410 codes on retired pages.',
    },
    {
      type: 'p',
      text: 'Most launch traffic drops do not come from fresh CSS or new layouts. Rankings drop when teams rename working slugs for style, ship redirect chains, or leave staging noindex headers live. Drawn from our [technical SEO guides](/blog) and [search engine optimization](/services/search-engine-optimization) work, this checklist covers every check from crawl export to Search Console review.',
    },
    {
      type: 'h2',
      id: 'why-url-preservation-starts-before-design',
      text: 'Why website migration URL preservation starts before design',
    },
    {
      type: 'p',
      text: 'A new visual design never requires new URLs. Yet teams often rename /services/roofing to /what-we-do/roofing without checking search logs. Per [Google Search Central site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), changing URLs forces Googlebot to recrawl old paths and re-score canonical targets over several weeks.',
    },
    {
      type: 'p',
      text: 'Lock your route map before building new page templates. If a slug ranks, holds backlinks, or sits on printed QR codes, keep its exact path and HTTP 200 status. Change URLs only to merge thin duplicates, retire dead offers, or fix broken folders.',
    },
    {
      type: 'image',
      src: '/diagrams/website-migration-url-preservation-checklist-flow.svg',
      alt: 'Five-stage website migration URL preservation workflow from crawl inventory to Search Console checks',
      caption:
        'Five-stage workflow: build a full URL inventory, assign 200 or 301/308/404 rules, run manual 1-hop staging checks, cut over atomically, and verify Search Console indexing.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'build-complete-url-inventory',
      text: 'Build a complete URL inventory from crawls, Search Console, and backlinks',
    },
    {
      type: 'p',
      text: 'Never trust your old sitemap.xml alone to list every route. Old sitemaps miss orphan ad pages, PDF files, and older posts that still hold external links. Merge four exports into one master CSV before editing routes:',
    },
    {
      type: 'ol',
      items: [
        '**Live site crawl:** Crawl your live domain to capture status codes, canonical tags, H1 headings, and internal link counts.',
        '**16-month Google Search Console export:** Export all Pages and query rows over 16 months so seasonal pages with impressions stay visible.',
        '**GA4 and CRM landing paths:** Pull organic, paid, and referral landing URLs plus [custom booking platform](/solutions/custom-booking-platform) entry routes that drive leads.',
        '**External backlink targets:** Export linked URLs from Search Console Links and your backlink tool, including old 404 paths with clean referring domains.',
      ],
    },
    {
      type: 'p',
      text: 'Strip tracking queries such as utm_source or gclid when deduplicating rows. Still test host and trailing-slash rules separately. Flag any path with 100+ impressions in 90 days, ad spend, or external links as must-keep.',
    },
    {
      type: 'h2',
      id: 'assign-route-decisions',
      text: 'Assign retain, 301/308 redirect, or 404/410 decisions per route',
    },
    {
      type: 'p',
      text: 'Give every row in your CSV one clear rule before staging QA starts. Catch-all wildcards hide broken routes and create soft-404 errors.',
    },
    {
      type: 'table',
      caption: 'Route decision matrix for website migrations.',
      columns: ['Legacy URL state', 'HTTP action', 'Target rule', 'Pre-launch check'],
      rows: [
        [
          'Active page keeping its topic',
          'Retain (200 OK)',
          'Keep exact path and self-canonical.',
          'Status 200, matching H1, in sitemap.xml.',
        ],
        [
          'Thin or duplicate pages merged',
          'Redirect (301 or 308)',
          'One hop to closest topic match.',
          'Zero chains, old slug dropped from nav.',
        ],
        [
          'www host or slash variant',
          'Host redirect (308 or 301)',
          'Keep full deep path and query string.',
          'Test deep URL with UTM on www host.',
        ],
        [
          'Obsolete promo with no match',
          'Retire (404 or 410)',
          'Serve real error code with noindex.',
          'Zero internal links and no soft 200.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Skip two common mistakes here. First, never redirect dead pages to / unless that old slug duplicated your homepage. Second, when merging thin posts into one guide, move useful tables and answers onto the survivor page before turning on redirects.',
    },
    {
      type: 'h2',
      id: 'implement-redirects-nextjs',
      text: 'Implement one-hop redirects and canonicals in Next.js',
    },
    {
      type: 'p',
      text: 'In Next.js App Router, setting permanent: true in next.config.mjs returns **HTTP 308 Permanent Redirect** ([Next.js redirects docs](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects)). Under [IETF RFC 9110 §15.4](https://www.rfc-editor.org/rfc/rfc9110#section-15.4), 308 stops browsers from turning POST calls into GET. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/301-redirects) confirms 301 and 308 pass equal ranking weight.',
    },
    {
      type: 'p',
      text: 'Keep your redirect pairs in a JSON file so next.config.mjs and your test script read the same list. In our own move from 86 routes to 56 indexable pages, content/redirects.json holds 30 single-hop rules right after the www host rule:',
    },
    {
      type: 'code',
      lang: 'javascript',
      caption: 'next.config.mjs — host rule plus JSON permanent 308 map.',
      code: `import fs from 'node:fs';
// Load 1-hop source and destination pairs.
const pairs = JSON.parse(fs.readFileSync('./content/redirects.json', 'utf8'));

export default {
  async redirects() {
    return [
      // Force bare HTTPS host and keep deep path plus query.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.projektsvision.com' }],
        destination: 'https://projektsvision.com/:path*',
        permanent: true,
      },
      // Map merged routes in one permanent 308 hop.
      ...pairs.map(({ source, destination }) => ({ source, destination, permanent: true })),
    ];
  },
};`,
    },
    {
      type: 'p',
      text: 'Watch rule order closely. A request to www.example.com/old-slug that hits a host rule and then a path rule creates two hops. Point all internal links, ad URLs, and canonicals directly at your final HTTPS host ([Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)). Every surviving route must also render its own self-canonical tag.',
    },
    {
      type: 'image',
      src: '/case-studies/riseup/storefront-hero.webp',
      alt: 'Rise Up Roofing & Construction Next.js 16.3.3 storefront running 81 canonical URLs with single-hop host redirects',
      caption:
        'Rise Up Roofing & Construction Next.js 16.3.3 production storefront (81 canonical URLs): clean route structure, self-canonicals, and single-hop HTTPS redirects protect search visibility.',
      width: 1200,
      height: 750,
    },
    {
      type: 'h2',
      id: 'staging-isolation-and-automated-qa',
      text: 'Isolate staging and automate pre-launch redirect verification',
    },
    {
      type: 'p',
      text: 'Block public crawlers from your staging host. If Googlebot indexes a staging subdomain, test pages compete with your live site. Put staging behind Basic Auth or VPN access, and attach an X-Robots-Tag: noindex header via a staging-only env flag.',
    },
    {
      type: 'p',
      text: 'Test a compiled production build before cutover rather than a dev server. Our [Next.js SEO audit](/services/nextjs-seo-audit) runner calls fetch with redirect set to manual. It proves every old path resolves in one hop to HTTP 200, and pairs well with our [Next.js page indexability checks](/blog/check-nextjs-page-indexability):',
    },
    {
      type: 'code',
      lang: 'javascript',
      caption: 'Manual single-hop check adapted from scripts/check-seo-release.mjs.',
      code: `import assert from 'node:assert/strict';
// Verify each old path resolves in one hop to HTTP 200.
export async function checkRedirects(origin, rules) {
  const sources = new Set(rules.map((r) => r.source));
  for (const { source, destination } of rules) {
    assert.equal(sources.has(destination), false, 'Redirect chain found.');
    const hop = await fetch(origin + source, { redirect: 'manual' });
    assert.ok(hop.status === 301 || hop.status === 308, 'Expected 301 or 308.');
    const target = new URL(hop.headers.get('location') || '', origin).pathname;
    assert.equal(target, destination, 'Wrong Location header.');
    const res = await fetch(origin + destination, { redirect: 'manual' });
    assert.equal(res.status, 200, 'Final page must return 200.');
  }
}`,
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Catch streamed soft-200 errors early',
      text: 'In Next.js App Router, late data lookups inside streamed blocks can send HTTP 200 before notFound() fires. Test fake slugs like /blog/not-a-guide on your production build to confirm a real 404 status with noindex.',
    },
    {
      type: 'h2',
      id: 'glitz-url-consolidation-proof',
      text: 'Field proof: Glitz & Glamour Studio Nov 28 URL consolidation',
    },
    {
      type: 'p',
      text: 'Real Search Console logs show how clean redirects protect search growth. At [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) (935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078), a May 7, 2026 baseline had only **7 of 45** sitemap URLs indexed (**15.6%**). That early site earned 53 clicks and 1,730 impressions from March 20 to May 4, 2026.',
    },
    {
      type: 'p',
      text: 'We rebuilt the storefront on Next.js 16.1.1 using [programmatic local SEO templates](/blog/programmatic-local-seo-nextjs-technical-checklist) where 80 of 80 pages passed single-H1 checks on November 12. Indexed URLs climbed to **68 of 80** by November 26, 2026. We then ran a focused November 28 cleanup on 11 overlapping routes:',
    },
    {
      type: 'ul',
      items: [
        '**Home-city duplicate merged:** /service-areas/san-marcos-ca overlapped the San Marcos studio homepage. A one-hop 308 redirect to / left **7** focused North County city pages plus the /service-areas hub.',
        '**Thin event slugs folded in:** Five secondary event URLs redirected via 308 to /special-events, keeping **5** primary event pages in the sitemap.',
        '**Verified Dec 1, 2026 outcome:** **64 of 69** submitted sitemap URLs stand indexed in Search Console (with 5 service hubs awaiting recrawl). Over the 90 days ending November 29, 2026, Glitz recorded **266 clicks** and **11,851 impressions** (+77.7% impressions vs the prior 90 days).',
      ],
    },
    {
      type: 'p',
      text: 'Our December 1, 2026 code audit also logged what stays in the queue: 23 older unredirected or meta-refresh aliases (C02) and a soft-200 stream on missing /special-events slugs (C01). Tracking both wins and open edge cases keeps post-launch SEO honest.',
    },
    {
      type: 'h2',
      id: 'post-launch-monitoring-and-rollback',
      text: 'Post-launch Search Console monitoring and rollback readiness',
    },
    {
      type: 'p',
      text: 'Deploy your app build, redirect config, and 200-only sitemap.xml together. Keep the prior build artifact ready on your server—just as in a [spreadsheet-to-custom-crm rollout](/solutions/spreadsheet-to-custom-crm)—so you can roll back fast if a proxy rule breaks.',
    },
    {
      type: 'ol',
      items: [
        '**Minutes 0–15:** Confirm staging noindex headers and auth prompts are gone. Run your manual hop script against the live host for every row in your CSV.',
        '**Hour 1:** Check that /sitemap.xml serves HTTP 200 and lists only final 200 URLs. Submit the sitemap in Google Search Console and Bing Webmaster Tools.',
        '**Days 1–14:** Inspect top landing pages in URL Inspection. Watch server logs and the Pages report for new 404, soft-404, or canonical mismatch spikes.',
        '**Days 15–60:** Compare 28-day clicks, impressions, and leads against your baseline as old merged paths settle into Page with redirect.',
      ],
    },
    {
      type: 'p',
      text: 'Planning a site rebuild, domain switch, or route cleanup? Review our [fixed quotes and monthly SEO plans](/pricing), or [book a technical SEO migration check](/contact?service=search-engine-optimization) before cutover.',
    },
    {
      type: 'h2',
      id: 'references',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Google Search Central — Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).',
        '[Google Search Central — Redirects and Google Search (301 & 308)](https://developers.google.com/search/docs/crawling-indexing/301-redirects).',
        '[Google Search Central — Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).',
        '[Next.js App Router Docs — redirects in next.config.js](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects).',
        '[IETF RFC 9110 — HTTP Semantics §15.4 (301 & 308)](https://www.rfc-editor.org/rfc/rfc9110#section-15.4).',
      ],
    },
  ],
};
