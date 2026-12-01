import type { ServiceItem } from '../types';
export const nextjsSeoService: ServiceItem = {
  "published": true,
  "updatedAt": "2026-11-30",
  "contactScene": "software",
  "pricingModel": "project",
  "relatedCaseStudySlug": "glitz-and-glamour-studio",
  "processSummary": [
    "Define the workflow, accounts, dependencies and acceptance criteria in a written scope.",
    "Build and review the integration on an isolated environment with representative failure cases.",
    "Verify ownership, monitoring and recovery procedures before a coordinated handover."
  ],
  "deliverables": [
    "Agreed implementation scope with dependencies, exclusions and acceptance checks.",
    "Source code and configuration handover with client-owned provider accounts.",
    "Representative successful, failed and repeated-operation checks.",
    "Operating notes describing monitoring, credentials, recovery and optional maintenance."
  ],
  "faqs": [
    {
      "question": "How is this work priced?",
      "answer": "The initial audit or integration uses a written fixed project quote. Optional ongoing monitoring and maintenance use an agreed monthly contract. Provider fees and usage costs are itemised separately."
    },
    {
      "question": "Who owns the accounts and code?",
      "answer": "The agreement identifies client-owned accounts, credentials, source code and handover deliverables. Production secrets stay on the server and are transferred through an appropriate secure process."
    }
  ],
  "slug": "nextjs-seo-audit",
  "title": "Next.js SEO audit & implementation",
  "h1": "Next.js SEO audits that connect diagnosis to implementation",
  "seoTitle": "Next.js SEO Audit and Implementation Services",
  "metaDescription": "Audit rendering, routes, canonicals, sitemaps and performance in a Next.js application, with a concrete fix plan and implementation verification.",
  "shortLine": "Find why important Next.js pages are missing, duplicated or difficult to crawl, then verify the fixes against the actual production build.",
  "tags": [
    "Rendering",
    "Indexability",
    "Implementation"
  ],
  "preview": "seo-discovery",
  "previewCaption": "Illustrative diagnostic workflow. Search inclusion is determined by Google and is never guaranteed by a checklist.",
  "workbenchH2": "Check the route, its response and its purpose together",
  "proboRole": "Search Diagnostics",
  "proboTip": "A sitemap lists URLs; it does not prove they return the intended page or are indexed.",
  "heroScene": {
    "src": "/services/search-engine-optimization.webp",
    "alt": "Technical search architecture workbench",
    "width": 1280,
    "height": 720,
    "contextLabel": "Rendering and search architecture",
    "caption": "Implementation checks cover served HTML, actual status codes and the complete URL inventory."
  },
  "intro": "A Next.js SEO issue can originate in routing, metadata inheritance, rendering, canonical policy, unavailable content or the page itself. Our audit separates those causes and produces specific changes that an engineer can review and verify. The service suits teams that need implementation as well as a report. It does not promise indexation, rankings or a traffic multiplier.",
  "painPoints": [
    {
      "title": "Sitemap and deployment disagree",
      "detail": "A route in a content file may not exist on the deployed build. Compare the intended inventory with actual HTTP responses."
    },
    {
      "title": "Metadata is present but misleading",
      "detail": "A missing page may inherit the home canonical or a title may describe an older template. Inspect the full response and actual route."
    },
    {
      "title": "Useful content depends on browser execution",
      "detail": "Check which primary text and links are delivered on the server and how the page behaves when optional scripts fail."
    }
  ],
  "whatWeBuild": [
    "Route-by-route indexability and canonical inventory.",
    "Rendering and metadata diagnosis using the actual application build.",
    "Prioritized code fixes with a reproducible acceptance check.",
    "A crawl and release-verification process to catch recurrence."
  ],
  "useCases": [
    {
      "title": "Missing search pages",
      "body": "Separate discovery, crawling, rendering and indexing using responses, links, sitemap and available Search Console evidence."
    },
    {
      "title": "Migration verification",
      "body": "Map useful old URLs to relevant replacements and verify redirects, metadata and content together."
    },
    {
      "title": "Application growth",
      "body": "Keep authenticated app routes separate from useful public discovery pages without leaking private data."
    }
  ],
  "comparison": {
    "title": "What the audit checks",
    "columns": [
      "Layer",
      "Observed evidence",
      "Resulting work"
    ],
    "rows": [
      [
        "Route",
        "Status, actual content and deployment version",
        "Fix missing routes and incorrect publication rules"
      ],
      [
        "Canonical",
        "Host, path, parameters and declared URL",
        "Make signals consistent without redirecting useful pages indiscriminately"
      ],
      [
        "Rendering",
        "Server HTML, metadata and browser behaviour",
        "Fix blocked or missing primary content"
      ],
      [
        "Discovery",
        "Hub links and sitemap set",
        "Remove orphan pages and contradictory sitemap entries"
      ],
      [
        "Quality",
        "Task, overlap, examples and commercial relevance",
        "Improve or consolidate pages based on purpose"
      ]
    ]
  },
  "bodySections": [
    {
      "id": "sample-audit",
      "h2": "A sample finding needs a reproducible check",
      "paragraphs": [
        "Example: a candidate release lists a guide in its sitemap but requests to the path return 404. The remedy is to fix the publication and build inventory, then confirm status, canonical, H1, body text and links on the exact candidate artifact. Changing the sitemap priority does not repair the missing route.",
        "The report distinguishes directly observed defects from hypotheses that need Search Console or field data. Deliverables identify the affected path, why it matters, the proposed change and the check that establishes whether it worked."
      ]
    },
    {
      "id": "next-metadata",
      "h2": "Rendering details require framework-aware inspection",
      "paragraphs": [
        "Next.js metadata can be streamed for some clients, so a head-only string search can misdiagnose a response. A missing page can also retain HTTP 200 if streaming has already started. Inspect complete responses and verify negative routes against a production build.",
        "See the official [metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [notFound behaviour](https://nextjs.org/docs/app/api-reference/functions/not-found) and [Google JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)."
      ]
    }
  ],
  "stack": [
    {
      "name": "Next.js App Router",
      "why": "Understand route, metadata and streaming behaviour."
    },
    {
      "name": "HTTP crawl",
      "why": "Reconcile intended content with served pages and links."
    },
    {
      "name": "Search Console",
      "why": "Observe Google discovery and indexing when access is available."
    }
  ],
  "relatedServiceSlugs": [
    "search-engine-optimization",
    "web-application-development"
  ],
  "relatedPostSlugs": [
    "check-nextjs-page-indexability",
    "nextjs-canonical-sitemap-troubleshooting",
    "nextjs-rendering-search-troubleshooting-example",
    "website-migration-url-preservation-checklist"
  ]
};
