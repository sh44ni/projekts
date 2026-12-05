import type { BlogPost } from '../types';

export const programmaticSeoPost: BlogPost = {
  slug: 'programmatic-local-seo-nextjs-technical-checklist',
  title: 'Programmatic Local SEO in Next.js: Architecture & QA Checklist',
  seoTitle: 'Programmatic Local SEO in Next.js: Indexing Checklist',
  metaDescription:
    'Build programmatic local SEO in Next.js without doorway clones: App Router metadata, Service schema, 64/69 Glitz indexation proof, and a 16-step QA list.',
  ogTitle: 'Programmatic Local SEO in Next.js: Schema & 16-Step QA List',
  excerpt:
    'Shipping programmatic local SEO in Next.js works only when each city or service route adds real buyer value. Skip word-swapped clones and write distinct local logistics, pricing context, and FAQs. Lock routes with typed static params, early 404 guards, honest Service areaServed schema, real lastmod dates, and Search Console pruning.',
  category: 'SEO & Ads',
  cluster: 'SEO & Ads',
  readingTime: '10 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  editorId: 'bilal-ahmed',
  primaryKeyword: 'programmatic local SEO in Next.js',
  secondaryKeywords: [
    'Next.js programmatic SEO checklist',
    'local service area pages Next.js App Router',
    'doorway page prevention local SEO',
    'Next.js generateStaticParams sitemap SEO',
    'Service areaServed JSON-LD schema',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/blog/covers/local-seo-city-grid.webp',
  ctaLabel: 'Book a technical SEO & indexation audit',
  relatedServiceSlug: 'search-engine-optimization',
  relatedServiceSlugs: ['search-engine-optimization', 'nextjs-seo-audit', 'web-application-development', 'paid-advertising'],
  relatedSolutionSlug: 'salon-loyalty-software',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'search-engine-optimization',
  sources: [
    {
      label: 'Google Search Central — Spam Policies: Doorway Abuse',
      url: 'https://developers.google.com/search/docs/essentials/spam-policies#doorways',
      claim: 'Thin location pages created solely to funnel users to one destination without distinct local value violate Google doorway policies.',
    },
    {
      label: 'Google Search Central — LocalBusiness Structured Data Guidelines',
      url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business',
      claim: 'LocalBusiness PostalAddress markup applies to real staffed business locations rather than unstaffed regional service-area pages.',
    },
    {
      label: 'Next.js Documentation — generateStaticParams Reference',
      url: 'https://nextjs.org/docs/app/api-reference/functions/generate-static-params',
      claim: 'generateStaticParams paired with dynamicParams = false pre-renders approved slugs at build time and returns 404 for unknown routes.',
    },
    {
      label: 'Next.js Documentation — sitemap.xml File Convention',
      url: 'https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap',
      claim: 'Next.js MetadataRoute.Sitemap generates typed XML sitemaps directly from published route data.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/programmatic-local-seo-nextjs-technical-checklist-architecture.svg',
      note: '4-layer Next.js local SEO pipeline covering typed geo data gates, App Router 404 guards, Service areaServed schema, and GSC pruning.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Dec 1, 2026 Glitz & Glamour Studio GSC & indexing audit (266 clicks and 11,851 impressions in 90 days; 64 of 69 sitemap URLs indexed; 7 city + 5 event hubs; 80/80 single-H1 pass).',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Verified Oct 11, 2026 Rise Up Roofing & Construction GSC export (68 clicks and 24,081 impressions over 34 days across 81 canonical Next.js URLs including 32 city hubs).',
    },
  ],
  takeaways: [
    'Never ship 50 cloned city pages that only swap a town name. Each URL needs distinct travel rules, pricing context, proof, and FAQs.',
    'Lock Next.js App Router with dynamicParams = false, early notFound() calls before streaming, real lastmod dates, and Service areaServed schema.',
    'Prune overlapping URLs in Search Console: consolidating Glitz down to 69 clean URLs kept 64 indexed while 90-day impressions climbed 77.7%.',
  ],
  diagram: {
    title: 'Next.js Local SEO Indexing Pipeline',
    status: 'Search architecture',
    steps: [
      { code: '01', title: 'Gate Local Data', detail: 'Require published flags, distinct scope, and unique copy.' },
      { code: '02', title: 'Lock App Router', detail: 'Pre-render slugs and fire 404s before HTML streaming.' },
      { code: '03', title: 'Emit Honest Schema', detail: 'Use Service areaServed + real updatedAt in sitemap.ts.' },
      { code: '04', title: 'Prune via GSC', detail: 'Track clicks/day and merge cannibalizing city slugs.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Building **programmatic local SEO in Next.js** works only when every dynamic city or service URL gives local buyers distinct answers. Never ship a cloned paragraph with a town token swapped in. Combine typed route data, server-rendered HTML, honest Service schema, and strict sitemap gates so Google indexes your hubs.',
    },
    {
      type: 'p',
      text: 'Regional service brands face a common trap. Stuffing twelve cities onto one homepage loses local searches to nearby shops, while publishing 100 thin city clones triggers quality filters. Across our [search engine optimization](/services/search-engine-optimization), [Next.js SEO audit](/services/nextjs-seo-audit), and [web application development](/services/web-application-development) work, we build regional hubs as clean TypeScript code. Skip spreadsheet exports and bloated plugins—see our [Next.js vs WordPress guide](/blog/nextjs-vs-wordpress-for-business-sites-portals).',
    },
    {
      type: 'image',
      src: '/diagrams/programmatic-local-seo-nextjs-technical-checklist-architecture.svg',
      alt: 'Architecture diagram for programmatic local SEO in Next.js from typed data gates to Search Console pruning',
      caption:
        '4-layer pipeline: typed local data gates, App Router status guards, policy-compliant Service schema, and monthly Search Console pruning.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'doorway-pages-vs-structured-hubs',
      text: 'Doorway clones vs helpful programmatic local SEO in Next.js',
    },
    {
      type: 'p',
      text: 'Google does not penalize websites for using dynamic city templates in React. Per [Google Search Central doorway abuse rules](https://developers.google.com/search/docs/essentials/spam-policies#doorways), suppression hits when generated URLs act only as keyword funnels. Every city page needs distinct local value rather than recycled copy.',
    },
    {
      type: 'table',
      caption: 'Comparing risky doorway templates against durable Next.js regional hubs.',
      columns: ['Signal', 'Thin doorway clone (Fails)', 'Helpful Next.js local hub (Indexes)'],
      rows: [
        ['Body copy', '95% identical prose with city token swapped.', 'Real travel radius, local rules, pricing notes, and city FAQs.'],
        ['Headquarters overlap', 'Separate /service-areas/hq-city fighting Home.', 'Home owns the HQ city; /service-areas/[city] covers nearby towns.'],
        ['Heading discipline', 'Missing hero H1 or extra H1s in nav/footer.', 'Exactly one descriptive H1 per route verified by crawl.'],
        ['Draft & unknown slugs', 'Half-empty rows or soft-200 error shells.', 'Strict published gate plus crisp HTTP 404 on unknown slugs.'],
      ],
    },
    {
      type: 'h2',
      id: 'nextjs-app-router-architecture',
      text: 'App Router route guards: generateStaticParams, metadata, and 404s',
    },
    {
      type: 'p',
      text: 'Many Next.js SEO tutorials leave two subtle bugs in production. Either arbitrary slugs render empty pages, or notFound() runs inside a streamed child after Next.js flushes an HTTP 200 header. Per the [Next.js generateStaticParams reference](https://nextjs.org/docs/app/api-reference/functions/generate-static-params), set dynamicParams = false and verify the record at the top of the page:',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Production App Router pattern preventing unpublished leaks and soft-200 missing slugs.',
      code: `import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedServiceAreas().map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const area = getPublishedAreaBySlug(city);
  if (!area) return { robots: { index: false, follow: false } };
  return {
    title: area.seoTitle,        // strictly <= 60 chars
    description: area.metaDesc,  // unique 115-155 chars
    alternates: { canonical: \`https://yourdomain.com/service-areas/\${area.slug}\` },
  };
}

export default async function ServiceAreaPage({ params }: Props) {
  const { city } = await params;
  const area = getPublishedAreaBySlug(city);
  if (!area) notFound(); // fires before streaming so HTTP status is 404
  return <ServiceAreaTemplate area={area} />;
}`,
    },
    {
      type: 'p',
      text: 'Want a repeatable test script to verify headers, canonicals, and negative slugs on your own build? Walk through our step-by-step guide on [how to check whether a Next.js page is indexable](/blog/check-nextjs-page-indexability).',
    },
    {
      type: 'h2',
      id: 'json-ld-and-sitemap-rules',
      text: 'Schema and sitemap rules: Service areaServed, real lastmod, and llms.txt',
    },
    {
      type: 'p',
      text: 'Many pSEO tutorials teach a risky shortcut: pasting LocalBusiness JSON-LD with invented street addresses onto unstaffed city pages. Per [Google LocalBusiness structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/local-business), only staffed offices carry LocalBusiness PostalAddress markup. For surrounding cities served by mobile teams or appointments, emit Service schema with areaServed linked to one root Organization node:',
    },
    {
      type: 'code',
      lang: 'json',
      caption: 'Policy-compliant Service + areaServed JSON-LD linked to one staffed Organization node.',
      code: `{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Mobile Bridal Hair & Makeup — Carlsbad & Coastal North County",
  "url": "https://yourdomain.com/service-areas/carlsbad-ca",
  "areaServed": ["Carlsbad, CA", "Oceanside, CA", "Encinitas, CA"],
  "provider": { "@id": "https://yourdomain.com/#organization" }
}`,
    },
    {
      type: 'p',
      text: 'Apply the same honesty to sitemap.ts and llms.txt. Per the [Next.js sitemap.xml convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap), build your sitemap from the same published helper and set lastModified to each record’s real updatedAt date. Never stamp today’s date on every deploy. Google also confirms llms.txt plays zero role in Google Search indexing, so prioritize clean HTML and canonicals.',
    },
    {
      type: 'h2',
      id: 'verified-search-console-results',
      text: 'Verified Search Console proof on Glitz & Glamour Studio and Rise Up',
    },
    {
      type: 'p',
      text: 'Real Search Console exports from our [client case studies](/case-studies) show how regional hubs scale and why pruning matters:',
    },
    {
      type: 'image',
      src: '/case-studies/riseup/san-diego-projects-map.webp',
      alt: 'Rise Up Roofing & Construction interactive San Diego regional project map powering city-level local SEO hubs',
      caption:
        'Regional project map view from Rise Up Roofing & Construction (81 canonical Next.js URLs including 32 city hubs): ties real neighborhood job records to local service pages.',
      width: 1200,
      height: 750,
    },
    {
      type: 'ul',
      items: [
        '**[Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) (935 W San Marcos Blvd, Suite 101, San Marcos, CA).** One San Marcos salon plus an Oceanside mobile bridal team serves North County. In May 2026, **7 of 45** sitemap URLs were indexed (53 clicks, 1,730 impressions over 46 days). We fixed heading bugs (**80 of 80** single-H1 pass), shipped 28 services across 5 hubs, and kept **7** /service-areas/[city] hubs plus **5** /special-events/[slug] pages.',
        '**Glitz Dec 1, 2026 GSC & indexing results.** Over Sep 1 – Nov 29, 2026 (90 days), Glitz earned **266 clicks** (2.96/day) and **11,851 impressions** (131.7/day), up **+77.7%** in impressions over the prior 90 days (249 clicks, 6,670 impressions). November hit 3.45 clicks/day and 190.2 impressions/day, with **64 of 69** sitemap URLs indexed (612 clicks, 21,755 impressions all-time). See the loyalty side on our [salon loyalty software](/solutions/salon-loyalty-software) page.',
        '**Rise Up Roofing & Construction (riseuprac.com).** Runs **81 canonical URLs** in Next.js 16.3.3 across 16 services, 32 city hubs, 13 static pages, 9 guides, and 11 projects. Its 34-day Oct 11, 2026 GSC export logged **68 clicks** and **24,081 impressions**, feeding its [roofing and construction CRM](/solutions/roofing-construction-crm) (5 macro / 15 Kanban stages, 53 RBAC permissions).',
      ],
    },
    {
      type: 'table',
      caption: 'Verified Glitz & Glamour Studio Search Console progression across normalized daily rates.',
      columns: ['Audit metric', 'May 7, 2026 baseline (46d)', 'Latest 90d (Sep 1 – Nov 29, 2026)', 'Nov 2026 run-rate (29d)'],
      rows: [
        ['Submitted & indexed URLs', '7 / 45 sitemap URLs (15.6%)', '64 / 69 indexed (as of Dec 1, 2026)', '92.8% sitemap indexation'],
        ['Organic clicks', '53 clicks (1.15 / day)', '266 clicks (2.96 / day)', '100 clicks (3.45 / day)'],
        ['Organic impressions', '1,730 impr (37.6 / day)', '11,851 impr (131.7 / day)', '5,517 impr (190.2 / day)'],
        ['Template H1 & code QA', 'Missing & duplicate H1s', '80 / 80 single-H1 crawl pass', 'Soft-200 C01 guard queued'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Telemetry honesty: track CWV and streaming edge cases openly',
      text: 'Our Glitz audit logs wins and open fixes side by side. It records an Aug 17 lab baseline of 7.0s mobile LCP before SSR cleanup, 5 service URLs awaiting indexing out of 69, and code finding C01 for missing event 404 guards.',
    },
    {
      type: 'h2',
      id: '16-point-technical-seo-qa-checklist',
      text: '16-point Next.js local SEO launch and indexing checklist',
    },
    {
      type: 'ol',
      items: [
        'Sync sitemap.xml strictly to published canonical routes. Exclude drafts, redirects, and noindex pages.',
        'Set dynamicParams = false or call notFound() before streaming. Unknown slugs must return HTTP 404.',
        'Match each canonical link tag to the exact HTTPS URL. Avoid trailing-slash drift.',
        'Render one descriptive H1 per page inside main content. Never wrap header logos in H1 tags.',
        'Keep unique title tags at 60 characters or under. Write meta descriptions inside 115–155 characters.',
        'Render primary copy, city notes, and FAQ details blocks in server HTML. Never hide core text behind JS clicks.',
        'Let your homepage own your physical HQ city. Skip competing HQ city sub-pages.',
        'Write distinct service notes, travel rules, and local FAQs per city. Keep cross-page similarity low.',
        'Use Service and areaServed JSON-LD for unstaffed areas. Reserve LocalBusiness addresses for staffed offices.',
        'Stamp real per-page updatedAt dates in sitemap.ts. Never output today’s date on every deploy.',
        'Link /services and /service-areas hubs down to child pages. Add BreadcrumbList schema pointing back up.',
        'Ship one-hop permanent redirects when merging thin slugs. See our [website migration URL checklist](/blog/website-migration-url-preservation-checklist).',
        'Set explicit width and height on every image. Keep hero WebP files light to protect mobile LCP.',
        'Test layouts at 390px mobile width. Check tap spacing and confirm zero horizontal scroll.',
        'Inspect new hubs in Google Search Console. Track your submitted-and-indexed ratio weekly.',
        'Measure Search Console progress using daily rates. Compare clicks/day and impressions/day across matched windows.',
      ],
    },
    {
      type: 'h2',
      id: 'ongoing-qa-and-cannibalization',
      text: 'Monthly Search Console pruning and cannibalization control',
    },
    {
      type: 'p',
      text: 'Publishing routes is half the job. Watching query overlap over weeks 4 through 12 keeps authority concentrated:',
    },
    {
      type: 'ul',
      items: [
        '**Merge cannibalizing slugs fast.** On Nov 28, Glitz consolidated 11 URLs via 308 redirects: 1 overlapping HQ city page (/service-areas/san-marcos-ca), 5 secondary event slugs, and 5 overlapping blog posts. Submitted sitemap URLs dropped from **80** (**68** indexed on Nov 26) to **69** (**64** indexed as of Dec 1, 2026).',
        '**Upgrade page-two hubs first.** Routes ranking at positions 8–18 respond fastest to sharper titles, 50-word opening answers, and fresh internal links.',
        '**Pair organic hubs with paid search tests.** High-converting city pages double as fast landing pages for [Google and Meta paid advertising](/services/paid-advertising) while organic rankings mature.',
      ],
    },
    {
      type: 'p',
      text: 'Want engineers to wire these checks directly into your Next.js repo? Review our [monthly SEO and fixed-quote plans](/pricing) (zero hourly billing) or browse more search playbooks on our [insights hub](/blog).',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Google Search Central — Spam Policies: Doorway Abuse](https://developers.google.com/search/docs/essentials/spam-policies#doorways) — Quality rules against thin word-swapped city funnels.',
        '[Google Search Central — LocalBusiness Structured Data Guidelines](https://developers.google.com/search/docs/appearance/structured-data/local-business) — Physical branch vs service-area schema rules.',
        '[Next.js Documentation — generateStaticParams Reference](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — Build-time static route generation and dynamicParams behavior.',
        '[Next.js Documentation — sitemap.xml File Convention](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) — Programmatic XML sitemap generation in App Router.',
      ],
    },
    {
      type: 'cta',
      title: 'Fix "Crawled — currently not indexed" on your Next.js site',
      text: 'Send your domain for an H1, canonical, schema, and Search Console coverage audit—delivered with a clear engineering fix plan.',
      ctaLabel: 'Book a technical SEO audit',
      href: '/contact?service=search-engine-optimization',
    },
  ],
  faqs: [
    {
      question: 'How many programmatic city pages should a local business launch first?',
      answer:
        'Start with 5 to 15 nearby cities you genuinely serve. Write distinct travel rules, pricing context, and local FAQs—seven strong hubs beat 80 clones.',
    },
    {
      question: 'Should we create a separate /service-areas/city page for our headquarters city?',
      answer:
        'Usually no. Let your homepage own your physical HQ city and keep /service-areas/[city] routes for nearby towns to prevent cannibalization.',
    },
    {
      question: 'Can we put LocalBusiness PostalAddress schema on every city page?',
      answer:
        'Only if you staff a real office at that street address. For surrounding mobile or appointment areas, use Service schema with areaServed linked to your root Organization.',
    },
    {
      question: 'Why did my unknown Next.js dynamic slug return HTTP 200 instead of 404?',
      answer:
        'Streaming a Suspense boundary before calling notFound() flushes HTTP 200 headers early. Set dynamicParams = false or call notFound() at the top of the page.',
    },
    {
      question: 'Does adding an llms.txt file help Google index programmatic pages faster?',
      answer:
        'No. Google confirms llms.txt is not used for Google Search indexing or ranking. Focus on server HTML, internal links, canonicals, and your XML sitemap.',
    },
  ],
};
