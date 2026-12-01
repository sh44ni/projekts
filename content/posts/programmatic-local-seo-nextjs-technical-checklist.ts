import type { BlogPost } from '../types';

export const programmaticSeoPost: BlogPost = {
  slug: 'programmatic-local-seo-nextjs-technical-checklist',
  title: 'Programmatic local SEO in Next.js: Technical architecture & indexing checklist',
  seoTitle: 'Programmatic Local SEO in Next.js | Projekts Vision',
  metaDescription:
    'Next.js programmatic SEO checklist for local service routes: avoiding thin doorway clones, SSR canonicals, appropriate structured data, internal links, and Search Console QA.',
  excerpt:
    'How to architect multi-city and specialty landing hubs in Next.js without doorway-page penalties—combining single-H1 HTML templates, linked JSON-LD, and Search Console QA.',
  category: 'SEO & Ads',
  cluster: 'SEO & Ads',
  readingTime: '10 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-11-27',
  image: '/services/search-engine-optimization.webp',
  ctaLabel: 'Book a technical SEO & indexation audit',
  relatedServiceSlug: 'search-engine-optimization',
  relatedServiceSlugs: ['search-engine-optimization', 'web-application-development', 'paid-advertising'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'search-engine-optimization',
  takeaways: [
    'Programmatic local pages only survive Google quality filters when each URL delivers genuine service depth, local relevance, and clean internal links—not word-swapped clones.',
    'Next.js App Router templates enforce single-H1 hierarchy, server-rendered metadata, canonical URLs, and draft noindex guards systematically across dozens of routes.',
    'In Glitz & Glamour Studio, fixing crawl/H1 debt alongside localized San Marcos & Vista hubs grew indexed URLs from 7 to 75 and lifted daily clicks 2.4x across matched comparisons.',
  ],
  diagram: {
    title: 'Next.js Local SEO Indexing Funnel',
    status: 'Search architecture',
    steps: [
      { code: '01', title: 'Audit Baseline Debt', detail: 'Spot unindexed sitemap URLs, duplicate H1s & LCP' },
      { code: '02', title: 'Intent Taxonomy', detail: 'Separate core services, geo hubs & specialty topics' },
      { code: '03', title: 'SSR + Canonicals + Links', detail: 'Emit useful HTML and consistent canonical signals' },
      { code: '04', title: 'Weekly GSC QA', detail: 'Compare normalized daily clicks, impr. & indexing' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'warn',
      title: 'Why thin programmatic city pages fail cleanly in 2026',
      text: 'Spinning up 40 identical Next.js pages that only swap `{city}` tokens triggers "Crawled — currently not indexed" inside Google Search Console and risks doorway-page suppression. Every indexed route must justify why a buyer in that location or specialty benefits from landing there.',
    },
    {
      type: 'p',
      text: 'Multi-location and regional service businesses face an uncomfortable dilemma. Put every service and city onto a single flat homepage and high-intent local searches vanish to smaller competitors with city-specific pages. Yet hire a cheap automation script to churn out 100 thin cloned templates and Google leaves 85% of your sitemap out of the index altogether.',
    },
    {
      type: 'p',
      text: 'Through our [technical SEO services](/services/search-engine-optimization) and [Next.js web application engineering](/services/web-application-development), we solve programmatic local search inside code rather than relying on fragile spreadsheet exports—combining strict App Router metadata guarantees with meaningful content depth per hub.',
    },
    {
      type: 'h2',
      id: 'doorway-pages-vs-structured-hubs',
      text: 'Doorway pages vs legitimate regional & specialty landing architecture',
    },
    {
      type: 'p',
      text: 'Search engines do not penalize structured multi-page architectures simply because pages share a React component layout—large directories, marketplaces, and multi-office firms rely cleanly on dynamic `[slug]` routes every day. Google suppresses **doorway abuse** when generated URLs exist purely as thin keyword funnels offering no distinct utility, staff proof, neighborhood service details, or direct conversion next steps.',
    },
    {
      type: 'table',
      caption: 'Thin doorway templates vs production-grade Next.js local architecture',
      columns: ['Signal', 'Thin doorway template (Avoid)', 'Structured Next.js local hub (Ship)'],
      rows: [
        ['Content differentiation', 'Identical paragraphs with city string replaced', 'Distinct neighborhood services, pricing context, FAQs & local notes'],
        ['Proof & imagery', 'Stock banners reused across every city', 'Location-relevant case examples, catalog details & reviewed copy'],
        ['Heading structure', 'Missing hero H1 or duplicated H1 logo wrappers', 'Strict one `<h1>` per route checked via Screaming Frog crawls'],
        ['Sitemap & draft hygiene', 'Unfinished sample routes submitted publicly', 'Strict `published` gate keeping unfinished routes out of XML sitemap & indexed results'],
      ],
    },
    {
      type: 'h2',
      id: 'nextjs-app-router-architecture',
      text: 'Next.js App Router implementation pattern (`generateMetadata` + canonical safety)',
    },
    {
      type: 'p',
      text: 'Centralizing SEO gates inside Next.js `generateStaticParams` and `generateMetadata` ensures unpublished drafts never slip into `sitemap.xml` accidentally and every live URL outputs matching canonical tags server-side before hydration runs.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Safe programmatic route metadata and sitemap gating in Next.js App Router',
      code: `export async function generateStaticParams() {
  return getPublishedAreas().map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const area = getPublishedAreaBySlug(city);
  if (!area) {
    return buildMetadata({ title: 'Not found', path: '/service-areas', published: false });
  }
  return buildMetadata({
    title: area.seoTitle,        // <= 60 chars strictly verified
    description: area.metaDesc,  // 140-155 chars unique per hub
    path: \`/service-areas/\${area.slug}\`,
    published: true,
  });
}`,
    },
    {
      type: 'h2',
      id: 'glitz-verified-seo-results',
      text: 'Real Search Console & crawl proof: Glitz & Glamour Studio (matched windows)',
    },
    {
      // CONFIRM: Add approved Search Console chart screenshot once owner-cleared.
      type: 'image',
      src: '/case-studies/glitz/seo-service-areas.webp',
      alt: 'Glitz & Glamour Studio localized San Marcos North County San Diego SEO landing hub',
      caption:
        'Live local landing hub (`/service-areas/san-marcos-ca`) shipped on Next.js 16 with server-rendered metadata, breadcrumbs, and distinct North County service context.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'When we audited [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in May 2026, only 7 of 45 sitemap URLs were indexed in Google Search Console, and Screaming Frog flagged missing and conflicting H1 headings across site templates. We fixed 2 missing H1 and 8 multiple-H1 violations so **80/80 crawled HTML routes pass single-H1 validation**, launched 8 localized North County San Diego `/service-areas/[city]` hubs, 10 `/special-events/[slug]` pages, 5 category hubs, a full service catalog, and `llms.txt`.',
    },
    {
      type: 'table',
      caption: 'Verified Glitz Search Console metrics normalized across equal daily run-rates',
      columns: ['Audit metric', 'Baseline window (Mar 20 – May 4, 46d)', 'Post-launch window (Aug 11 – Nov 10, 92d)', 'Normalized comparison'],
      rows: [
        ['Indexed URLs in Search Console', '7 / 45 sitemap URLs (May 7)', '75 indexed URLs (Nov 9)', '+68 indexed routes'],
        ['Total organic clicks', '53 clicks', '259 clicks', 'Normalized per-day comparison below'],
        ['Daily click run-rate', '1.15 clicks / day', '2.82 clicks / day', '2.4x daily click lift'],
        ['Total impressions', '1,730 impressions', '9,358 impressions', '2.77% steady CTR'],
        ['Daily impression run-rate', '37.6 impressions / day', '101.7 impressions / day', '2.7x daily impression lift'],
        ['Single-H1 template validation', '2 missing H1 + 8 multi-H1 defects', '80/80 HTML routes clean (Nov 12 crawl)', '100% single-H1 compliant'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Core Web Vitals honesty note',
      text: 'Our Aug 17 PageSpeed Insights baseline recorded a 7.0s mobile Largest Contentful Paint prior to SSR cleanup. Moving metadata cleanly server-side stabilized crawlability while ongoing hero asset compression continues—another reminder to verify real telemetry rather than hiding slow baselines.',
    },
    {
      type: 'h2',
      id: 'json-ld-and-llms-txt',
      text: 'Accurate structured data and crawlable discovery paths',
    },
    {
      type: 'p',
      text: 'Clean HTML wins crawls; explicit structured entities tell both Google and AI retrieval systems exactly what your company offers and where you operate. Connect page-level `Service` and `BreadcrumbList` nodes back cleanly to your root `@id` Organization entity rather than emitting orphaned JSON fragments.',
    },
    {
      type: 'code',
      lang: 'json',
      caption: 'Linked BreadcrumbList + Service schema pattern per local hub',
      code: `{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Local Service Hub Title",
  "url": "https://yourdomain.com/service-areas/city-name",
  "areaServed": ["City Name", "Surrounding Region"],
  "provider": { "@id": "https://yourdomain.com/#organization" }
}`,
    },
    {
      type: 'h2',
      id: '16-point-technical-seo-qa-checklist',
      text: '16-point technical SEO & programmatic launch checklist',
    },
    {
      type: 'ol',
      items: [
        'Confirm `sitemap.xml` includes published canonical routes only and omits draft, sample, or `noindex` pages.',
        'Verify `<link rel="canonical">` resolves identically to the preferred `https://` URL without trailing-slash duplicates.',
        'Enforce exactly one descriptive `<h1>` per page inside `<main>` (no logo spans or nav banners using `<h1>`).',
        'Keep unique `<title>` tags cleanly at <= 60 characters and meta descriptions between 140 and 155 characters.',
        'Verify critical copy, navigation links, and interactive tab content exist in server-rendered HTML without requiring JS clicks.',
        'Include explicit neighborhood/regional context so local routes never read as pure city-swap duplicates.',
        'Build shallow internal links connecting blog playbooks -> service detail pages -> local hubs -> case studies.',
        'Validate `Service`, `FAQPage` (matching visible DOM answers), and `BreadcrumbList` schemas via schema validators.',
        'Use real internal links and accurate structured data. An optional llms.txt may serve other systems, but Google states it does not improve Google visibility or rankings.',
        'Check mobile layouts at `390px` width to guarantee zero horizontal overflow and readable tap targets.',
        'Optimize hero/above-the-fold images (`loading="eager"`, explicit width/height) to protect mobile LCP.',
        'Test `404` responses so unknown slugs return crisp HTTP 404 rather than soft-404 duplicate redirects.',
        'Run a post-deploy full-site Screaming Frog crawl checking status codes, duplicate titles, and broken internal anchors.',
        'Verify Google Search Console sitemap submission and inspect newly launched hubs via URL Inspection.',
        'Compare Search Console daily averages strictly across matched windows (`clicks/day` and `impressions/day`).',
        'Review Search Console "Crawled — currently not indexed" monthly and strengthen any thin or overlapping route.',
      ],
    },
    {
      type: 'h2',
      id: 'ongoing-qa-and-cannibalization',
      text: 'Weekly post-launch Search Console cadence & preventing cannibalization',
    },
    {
      type: 'p',
      text: 'Launching clean local routes is half the discipline; watching how Google indexes and matches queries across weeks 2 through 12 keeps momentum compounding rather than fragmenting across overlapping URLs:',
    },
    {
      type: 'ul',
      items: [
        '**Watch overlapping service vs city queries:** If two routes compete silently for the same primary city phrase, tighten anchor links and distinguish one URL squarely around local execution while centering the main capability guide on service scope.',
        '**Prune or merge chronic zero-impression URLs:** When a thin sub-location gathers zero impressions after two crawl cycles despite internal links, consolidate it cleanly into its stronger metro parent rather than hoarding deadweight URLs.',
        '**Refresh proven winners monthly:** Pages hovering in positions 6–15 inside Search Console deliver fast gains when strengthened with sharper FAQs, real screenshot captions, and direct internal links from new engineering articles.',
        '**Guard metadata & H1 invariants in CI:** Wire automated HTML smoke checks into `npm test` (mirroring our own `check-hero` and metadata length scripts) so routine UI refactors never reintroduce duplicate H1s or missing canonical tags.',
      ],
    },
    {
      type: 'p',
      text: 'Pairing clean programmatic Next.js templates with genuine regional utility ensures growth stays durable across core search updates. When every location hub answers local buyer questions cleanly, carries unique examples, serves fast HTML without heavy JavaScript bloat, links cleanly back to sibling guides and capability pages, and monitors real Search Console click velocity monthly, organic impressions compound smoothly quarter after quarter without risking doorway penalties. Treating technical SEO metrics—indexation coverage, single-H1 HTML compliance, and normalized daily click trajectories—with the same automated rigor as production software tests turns search acquisition into reliable long-term engineering equity rather than unpredictable guesswork.',
    },
    {
      type: 'p',
      text: 'Need hands-on engineers to execute these fixes directly in your Next.js repository rather than sending another spreadsheet? Explore our [pricing policy](/pricing) (predictable monthly contracts for ongoing SEO and zero hourly billing) or pair organic discovery cleanly with [fast paid acquisition landing pages](/services/paid-advertising).',
    },
    {
      type: 'cta',
      title: 'Turn unindexed pages into compounding search visibility',
      text: 'Share your domain for a baseline crawl, Search Console coverage review, and engineering-led technical SEO roadmap.',
      ctaLabel: 'Book a technical SEO audit',
      href: '/contact?service=search-engine-optimization',
    },
  ],
  faqs: [
    {
      question: 'Does Next.js rank well on Google compared to WordPress?',
      answer:
        'Yes—when configured properly with App Router server components, clean metadata exports, single-H1 templates, and fast Core Web Vitals, Next.js gives developers tighter technical SEO control than sprawling plugin stacks.',
    },
    {
      question: 'How many programmatic city pages should we launch on day one?',
      answer:
        'Start strictly with regions and specialties you actively serve where you can supply genuinely useful details, workflows, and FAQs—even 8 high-quality local hubs outperform 80 thin cloned templates.',
    },
    {
      question: 'Why normalize Search Console clicks per day instead of raw totals?',
      answer:
        'Comparing a 46-day export raw total against a 92-day export exaggerates growth artificially. Converting to daily rates (`clicks / days`) lets stakeholders evaluate true SEO momentum fairly.',
    },
    {
      question: 'Do we still need `llms.txt` if we already publish XML sitemaps and JSON-LD?',
      answer:
        'No. Google states that llms.txt is not needed for Google Search and does not improve visibility or rankings. Maintain useful pages, crawlable links, accurate canonicals and a consistent sitemap.',
    },
    {
      question: 'How do you bill ongoing technical SEO & content expansion?',
      answer:
        'Technical SEO runs on a transparent monthly contract tailored to site scale and market scope—never hourly billing or open-ended ticket estimates.',
    },
  ],
  published: true,
};
