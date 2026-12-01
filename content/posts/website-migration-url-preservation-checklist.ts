import type { BlogPost } from '../types';

export const websiteMigrationUrlPreservationChecklistPost: BlogPost = {
  "slug": "website-migration-url-preservation-checklist",
  "title": "Preserve useful URLs during a website migration",
  "seoTitle": "Preserve useful URLs during a website migration",
  "metaDescription": "Inventory useful old URLs, map them to equivalent destinations, and verify redirects, canonicals, content and internal links on the exact release…",
  "excerpt": "Inventory useful old URLs, map them to equivalent destinations, and verify redirects, canonicals, content and internal links on the exact release candidate. Preserve stable slugs when possible. A redesign should not send every old page to Home or discard working customer and campaign paths.",
  "category": "SEO & Ads",
  "cluster": "SEO & Ads",
  "readingTime": "4 min read",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-11-30",
  "published": true,
  "image": "/services/search-engine-optimization.webp",
  "relatedServiceSlug": "search-engine-optimization",
  "relatedServiceSlugs": [
    "search-engine-optimization"
  ],
  "editorId": "bilal-ahmed",
  "proboScene": "search-engine-optimization",
  "takeaways": [
    "Give every important old URL an explicit decision.",
    "Remove staging-only restrictions from the production configuration.",
    "Crawl the complete deployed inventory after the coordinated release."
  ],
  "body": [
    {
      "type": "p",
      "text": "Inventory useful old URLs, map them to equivalent destinations, and verify redirects, canonicals, content and internal links on the exact release candidate. Preserve stable slugs when possible. A redesign should not send every old page to Home or discard working customer and campaign paths."
    },
    {
      "type": "h2",
      "id": "section-1",
      "text": "Map value and intent before changing routes"
    },
    {
      "type": "p",
      "text": "Start with the old crawl, sitemap, analytics and available Search Console data. Include important linked assets and anchors when they support customer tasks. Assign each old URL a decision: retain, redirect to an equivalent page, or retire with the appropriate missing-content response."
    },
    {
      "type": "p",
      "text": "A new visual layout does not require a new URL. When a merger is justified, identify the destination that actually answers the old reader task. Avoid redirect chains and make sure internal links point directly to the final version."
    },
    {
      "type": "h2",
      "id": "section-2",
      "text": "Rehearse the release and its reversal"
    },
    {
      "type": "p",
      "text": "Use isolated staging and prevent it from being publicly indexed. Test the production-equivalent build, not only a development server. Verify new routes and negative cases, title/canonical inheritance, useful body text and forms with retained service parameters."
    },
    {
      "type": "p",
      "text": "Prepare the final sitemap and host configuration together with the app artifact. Keep the last working release available, preserve persistent application data and record how a critical failure triggers rollback. After launch, compare the full production inventory with the candidate rather than assuming upload success proves parity."
    },
    {
      "type": "h2",
      "id": "worked-example",
      "text": "A small redirect map with explicit decisions"
    },
    {
      "type": "callout",
      "title": "Illustrative example",
      "text": "A fictional agency retains its software service URL, merges a duplicated guide into the stronger equivalent guide and retires an obsolete temporary campaign. Each action preserves meaning where a replacement exists."
    },
    {
      "type": "table",
      "caption": "Reference design to adapt to your own operating rules",
      "columns": [
        "Old URL type",
        "Decision",
        "Verification"
      ],
      "rows": [
        [
          "Stable useful service",
          "Retain",
          "200 and same primary intent"
        ],
        [
          "Duplicate guide",
          "Redirect once",
          "Relevant final guide and canonical"
        ],
        [
          "Expired temporary page",
          "Retire where appropriate",
          "No false 200 or irrelevant redirect"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "acceptance-checks",
      "text": "Pre-launch validation checks for preserve useful URLs during a website migration"
    },
    {
      "type": "ul",
      "items": [
        "Give every important old URL an explicit decision.",
        "Remove staging-only restrictions from the production configuration.",
        "Crawl the complete deployed inventory after the coordinated release."
      ]
    },
    {
      "type": "h2",
      "id": "references",
      "text": "Sources"
    },
    {
      "type": "ul",
      "items": [
        "[Google canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)",
        "[Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)",
        "[Google site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)"
      ]
    }
  ]
};
