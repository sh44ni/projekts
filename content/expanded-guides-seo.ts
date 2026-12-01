import { buildGuide, type GuideBrief } from './guide-builder';
const briefs: GuideBrief[] = [
  {
    "slug": "check-nextjs-page-indexability",
    "title": "How to check whether a Next.js page is indexable",
    "answer": "Check the actual response, index directives, canonical, primary content and discovery path before interpreting Search Console. An HTTP 200 and sitemap entry do not prove indexing. A route must serve a useful public page with consistent signals, and Google still decides whether to include it.",
    "service": "nextjs-seo-audit",
    "sections": [
      {
        "heading": "Inspect the served page rather than only the source file",
        "paragraphs": [
          "Request the intended production path and record its status and final URL. Read the complete response for the title, canonical, robots metadata, H1 and primary answer. A file in a content directory does not establish that the deployed build includes that page. Compare the release revision when local and public behaviour differ.",
          "Inspect response headers as well as HTML. A noindex header can override the expectation created by a template. A robots block may prevent Google from seeing a page directive at all; it is not a reliable method of removing a known URL from results."
        ]
      },
      {
        "heading": "Separate delivery, discovery and inclusion",
        "paragraphs": [
          "Confirm that useful hubs link to the page through actual anchors, and that the canonical version appears in the sitemap. Then use Search Console URL Inspection when available to compare discovery and indexing information. Do not call an unverified URL indexed merely because your own request succeeds.",
          "Next.js may stream metadata for some clients. A tool that reads only the first head fragment can falsely report a missing canonical. Missing routes can also retain HTTP 200 after streaming starts, so negative-route checks belong in a production-build crawl."
        ]
      }
    ],
    "example": {
      "title": "Compare one candidate page and one invalid slug",
      "text": "The reference check below uses your local candidate build. It describes expected observations rather than claiming that any production URL has passed.",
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
    "checks": [
      "Check full response metadata and headers.",
      "Verify actual status for missing and unpublished slugs.",
      "Confirm hub links and sitemap match the candidate inventory."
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
  },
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
    "slug": "website-migration-url-preservation-checklist",
    "title": "Preserve useful URLs during a website migration",
    "answer": "Inventory useful old URLs, map them to equivalent destinations, and verify redirects, canonicals, content and internal links on the exact release candidate. Preserve stable slugs when possible. A redesign should not send every old page to Home or discard working customer and campaign paths.",
    "service": "search-engine-optimization",
    "sections": [
      {
        "heading": "Map value and intent before changing routes",
        "paragraphs": [
          "Start with the old crawl, sitemap, analytics and available Search Console data. Include important linked assets and anchors when they support customer tasks. Assign each old URL a decision: retain, redirect to an equivalent page, or retire with the appropriate missing-content response.",
          "A new visual layout does not require a new URL. When a merger is justified, identify the destination that actually answers the old reader task. Avoid redirect chains and make sure internal links point directly to the final version."
        ]
      },
      {
        "heading": "Rehearse the release and its reversal",
        "paragraphs": [
          "Use isolated staging and prevent it from being publicly indexed. Test the production-equivalent build, not only a development server. Verify new routes and negative cases, title/canonical inheritance, useful body text and forms with retained service parameters.",
          "Prepare the final sitemap and host configuration together with the app artifact. Keep the last working release available, preserve persistent application data and record how a critical failure triggers rollback. After launch, compare the full production inventory with the candidate rather than assuming upload success proves parity."
        ]
      }
    ],
    "example": {
      "title": "A small redirect map with explicit decisions",
      "text": "A fictional agency retains its software service URL, merges a duplicated guide into the stronger equivalent guide and retires an obsolete temporary campaign. Each action preserves meaning where a replacement exists.",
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
    "checks": [
      "Give every important old URL an explicit decision.",
      "Remove staging-only restrictions from the production configuration.",
      "Crawl the complete deployed inventory after the coordinated release."
    ],
    "sources": [
      {
        "label": "Google canonicalization guidance",
        "url": "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
      },
      {
        "label": "Google JavaScript SEO basics",
        "url": "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics"
      },
      {
        "label": "Google site moves with URL changes",
        "url": "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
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
