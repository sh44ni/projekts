import { buildGuide, type GuideBrief } from './guide-builder';
const briefs: GuideBrief[] = [
  {
    "slug": "nextjs-canonical-sitemap-troubleshooting",
    "title": "Troubleshoot Next.js canonicals and sitemaps",
    "answer": "Make the preferred host, route metadata, internal links and sitemap agree on one useful URL per page. Redirect true duplicates where appropriate, keep tracking parameters out of canonicals, and remove noindex or error routes from the sitemap. A sitemap is an inventory signal, not a repair for a missing route.",
    "service": "nextjs-seo-audit",
    "sections": [
      {
        "heading": "Diagnose the conflicting signal",
        "paragraphs": [
          "Compare the requested URL with the final response URL and declared canonical. Test www and non-www, HTTP and HTTPS, trailing slashes and a tracking parameter. The redirect must preserve the deep path and relevant query rather than sending every request to Home.",
          "Check metadata inheritance. If the root layout declares the home canonical, each content page must override it correctly. A route that renders a generic error with a home canonical should not be treated as a successful content page simply because those tags are present."
        ]
      },
      {
        "heading": "Reconcile sets instead of adjusting priorities",
        "paragraphs": [
          "Build a set of eligible published routes and compare it with the sitemap. Flag missing URLs and entries returning errors, redirects or noindex. Use maintained modification dates when available; do not refresh every date on every build to simulate content updates.",
          "Keep ephemeral calculator states, filter combinations and tracking URLs outside the inventory. Use a separate indexing decision for a genuinely useful standalone filtered page rather than allowing arbitrary parameters to create a crawlable matrix."
        ]
      }
    ],
    "example": {
      "title": "A canonical diagnostic matrix",
      "text": "This illustrative matrix assumes the bare HTTPS domain is the preferred host. It must be adapted to the actual server and route policy.",
      "columns": [
        "Request",
        "Expected behaviour",
        "Canonical"
      ],
      "rows": [
        [
          "www host + deep path",
          "Permanent host redirect",
          "Bare HTTPS deep path"
        ],
        [
          "Tracking query",
          "Useful page still works",
          "Clean path without tracking"
        ],
        [
          "Unknown content slug",
          "Real 404",
          "Not a sitemap entry"
        ],
        [
          "Published article",
          "200",
          "Its own path"
        ]
      ]
    },
    "checks": [
      "Compare exact sitemap and publication sets.",
      "Test redirects with deep paths and parameters.",
      "Inspect inherited metadata on every page family."
    ],
    "sources": [
      {
        "label": "Google canonicalization guidance",
        "url": "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
      },
      {
        "label": "Next.js metadata API",
        "url": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
      },
      {
        "label": "Next.js sitemap convention",
        "url": "https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap"
      }
    ]
  },
  {
    "slug": "nextjs-rendering-search-troubleshooting-example",
    "title": "A Next.js rendering and search diagnosis example",
    "answer": "Diagnose rendering by comparing the server response with the browser experience and the intended page task. Missing client content, streamed metadata and a failed optional animation are different problems. A useful diagnosis identifies the failing layer and a repeatable check for the specific fix.",
    "service": "nextjs-seo-audit",
    "sections": [
      {
        "heading": "Distinguish content delivery from decorative readiness",
        "paragraphs": [
          "Consider a guide whose main answer is fetched only after a browser effect runs. A successful HTML shell is not evidence that the answer was delivered. Move suitable public content into the server-rendered page and leave optional interactivity as an enhancement. Do not render an initial noindex directive expecting browser code to remove it later.",
          "A different page may already include its answer but hide it behind a reveal animation that never initialises. Inspect visibility and script errors rather than rewriting metadata. Essential text and links should remain accessible when optional animation code fails."
        ]
      },
      {
        "heading": "Use a framework-aware reproduction",
        "paragraphs": [
          "Next.js can stream metadata outside the initial head fragment for some clients. Inspect the full response and rendered DOM before concluding that tags are absent. A missing slug should be looked up early, with actual production-build status checked because a started stream may retain 200.",
          "Record route, build version, request conditions, observed response and browser behaviour. Change the layer responsible for the defect, then repeat the same checks. A Lighthouse category score alone does not establish answer quality, indexing or the correctness of every route."
        ]
      }
    ],
    "example": {
      "title": "An illustrative client-only answer defect",
      "text": "Before the change, a guide returns a heading and loading state while its answer depends on an effect. After the change, the server response contains the article and real links; a calculator or animation hydrates separately. This is a reproducible reference design, not a claim that an external page was tested.",
      "columns": [
        "Evidence",
        "Before",
        "Acceptance after fix"
      ],
      "rows": [
        [
          "Full HTML answer",
          "Missing",
          "Present"
        ],
        [
          "Browser with optional script failure",
          "Task blocked",
          "Answer remains readable"
        ],
        [
          "Unknown guide slug",
          "Must be measured",
          "404 and excluded from sitemap"
        ]
      ]
    },
    "checks": [
      "Save both raw-response and rendered evidence.",
      "Disable optional scripts and inspect the primary task.",
      "Repeat the production-build test on a known valid and invalid route."
    ],
    "sources": [
      {
        "label": "Next.js metadata API",
        "url": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
      },
      {
        "label": "Google JavaScript SEO basics",
        "url": "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics"
      },
      {
        "label": "Next.js notFound behaviour",
        "url": "https://nextjs.org/docs/app/api-reference/functions/not-found"
      }
    ]
  }
];
export const seoGuides = briefs.map(buildGuide);
