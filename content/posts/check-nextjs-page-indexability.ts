import type { BlogPost } from '../types';

export const checkNextjsPageIndexabilityPost: BlogPost = {
  "slug": "check-nextjs-page-indexability",
  "title": "How to check whether a Next.js page is indexable",
  "seoTitle": "How to check whether a Next.js page is indexable",
  "metaDescription": "Check the actual response, index directives, canonical, primary content and discovery path before interpreting Search Console. An HTTP 200 and sitemap…",
  "excerpt": "Check the actual response, index directives, canonical, primary content and discovery path before interpreting Search Console. An HTTP 200 and sitemap entry do not prove indexing. A route must serve a useful public page with consistent signals, and Google still decides whether to include it.",
  "category": "SEO & Ads",
  "cluster": "SEO & Ads",
  "readingTime": "4 min read",
  "publishedAt": "2026-11-30",
  "updatedAt": "2026-11-30",
  "published": true,
  "image": "/services/search-engine-optimization.webp",
  "relatedServiceSlug": "nextjs-seo-audit",
  "relatedServiceSlugs": [
    "nextjs-seo-audit"
  ],
  "editorId": "bilal-ahmed",
  "proboScene": "search-engine-optimization",
  "takeaways": [
    "Check full response metadata and headers.",
    "Verify actual status for missing and unpublished slugs.",
    "Confirm hub links and sitemap match the candidate inventory."
  ],
  "body": [
    {
      "type": "p",
      "text": "Check the actual response, index directives, canonical, primary content and discovery path before interpreting Search Console. An HTTP 200 and sitemap entry do not prove indexing. A route must serve a useful public page with consistent signals, and Google still decides whether to include it."
    },
    {
      "type": "h2",
      "id": "section-1",
      "text": "Inspect the served page rather than only the source file"
    },
    {
      "type": "p",
      "text": "Request the intended production path and record its status and final URL. Read the complete response for the title, canonical, robots metadata, H1 and primary answer. A file in a content directory does not establish that the deployed build includes that page. Compare the release revision when local and public behaviour differ."
    },
    {
      "type": "p",
      "text": "Inspect response headers as well as HTML. A noindex header can override the expectation created by a template. A robots block may prevent Google from seeing a page directive at all; it is not a reliable method of removing a known URL from results."
    },
    {
      "type": "h2",
      "id": "section-2",
      "text": "Separate delivery, discovery and inclusion"
    },
    {
      "type": "p",
      "text": "Confirm that useful hubs link to the page through actual anchors, and that the canonical version appears in the sitemap. Then use Search Console URL Inspection when available to compare discovery and indexing information. Do not call an unverified URL indexed merely because your own request succeeds."
    },
    {
      "type": "p",
      "text": "Next.js may stream metadata for some clients. A tool that reads only the first head fragment can falsely report a missing canonical. Missing routes can also retain HTTP 200 after streaming starts, so negative-route checks belong in a production-build crawl."
    },
    {
      "type": "h2",
      "id": "worked-example",
      "text": "Compare one candidate page and one invalid slug"
    },
    {
      "type": "callout",
      "title": "Illustrative example",
      "text": "The reference check below uses your local candidate build. It describes expected observations rather than claiming that any production URL has passed."
    },
    {
      "type": "table",
      "caption": "Reference design to adapt to your own operating rules",
      "columns": [
        "Check",
        "Valid candidate",
        "Unknown slug"
      ],
      "rows": [
        [
          "HTTP status",
          "200",
          "404"
        ],
        [
          "Canonical",
          "Intended public path",
          "No misleading successful content"
        ],
        [
          "Primary body",
          "Useful answer and links",
          "Clear missing-page state"
        ],
        [
          "Sitemap",
          "Included when eligible",
          "Absent"
        ]
      ]
    },
    {
      "type": "h2",
      "id": "acceptance-checks",
      "text": "Pre-launch validation checks for how to check whether a Next.js page is indexable"
    },
    {
      "type": "ul",
      "items": [
        "Check full response metadata and headers.",
        "Verify actual status for missing and unpublished slugs.",
        "Confirm hub links and sitemap match the candidate inventory."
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
        "[Next.js metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)",
        "[Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)",
        "[Next.js notFound behaviour](https://nextjs.org/docs/app/api-reference/functions/not-found)"
      ]
    }
  ]
};
