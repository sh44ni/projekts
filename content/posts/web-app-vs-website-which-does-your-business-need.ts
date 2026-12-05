import type { BlogPost } from '../types';

export const webAppVsWebsitePost: BlogPost = {
  slug: 'web-app-vs-website-which-does-your-business-need',
  title: 'Web App vs Website: Which Architecture Does Your Business Need?',
  seoTitle: 'Web App vs Website: Which Architecture Do You Need?',
  metaDescription:
    'Weighing a web app vs website? Compare login roles, SQL state, hybrid Next.js SEO routes, and 3 shipped client builds before scoping. Plan your stack.',
  ogTitle: 'Web App vs Website: Architecture & Scoping Guide for Teams',
  excerpt:
    'Deciding on a web app vs website follows what users do after landing. Build a website when visitors read pages and submit an inquiry form; build a web application when customers or staff log in, lock live slots, sign contracts, or update shared database records.',
  category: 'Software & MVP',
  cluster: 'Custom software planning',
  readingTime: '9 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'web app vs website',
  secondaryKeywords: [
    'difference between web app and website',
    'business web application vs marketing website',
    'hybrid Next.js website and customer portal',
    'when does a business need a web app',
    'custom web portal scoping',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  published: true,
  image: '/services/web-application-development.webp',
  ctaLabel: 'Scope a custom web platform',
  relatedServiceSlug: 'web-application-development',
  relatedServiceSlugs: ['web-application-development', 'custom-software-development', 'product-design'],
  relatedSolutionSlug: 'customer-self-service-portal',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'web-application-development',
  sources: [
    {
      label: 'MDN Web Docs — HTTP Caching Guide',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching',
      claim: 'Public anonymous HTML and static assets can be cached safely across shared CDN and browser caches, while personalized responses require private cache controls.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Session Management Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html',
      claim: 'Stateful web applications rely on HttpOnly, Secure session tokens and server-side expiry checks to isolate authenticated user state.',
    },
    {
      label: 'Next.js Documentation — Server and Client Components',
      url: 'https://nextjs.org/docs/app/getting-started/server-and-client-components',
      claim: 'Next.js App Router renders public HTML on the server while isolating interactive stateful client islands in the same project.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/web-app-vs-website-which-does-your-business-need-hybrid.svg',
      note: 'Hybrid Next.js architecture splitting public server-rendered SEO routes from authenticated portal and admin routes over one shared backend.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/booking-pipeline.webp',
      note: 'Glitz & Glamour Studio stateful Next.js booking queue connected to public San Marcos discovery routes and automated Wallet pass updates.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing & Construction monorepo pairing 81 canonical Next.js 16.3.3 URLs and token-gated portals with a 5-macro / 15-Kanban CRM and 53 RBAC permissions.',
    },
  ],
  takeaways: [
    'A marketing website publishes pages to anonymous visitors; a web application authenticates users, enforces rules, and mutates shared records.',
    'Most growing service brands win with a hybrid Next.js build: public SEO pages up front and a focused portal behind login on the same domain.',
    'Never bolt five third-party booking, PDF, and form widgets onto a brochure template when staff lose hours fixing mismatched data.',
  ],
  diagram: {
    title: 'Website vs Web App Scoping Split',
    status: 'Architecture split',
    steps: [
      { code: '01', title: 'Map User Tasks', detail: 'Split public reading and inquiry forms from login and live state.' },
      { code: '02', title: 'Set Role Rules', detail: 'Define buyer, partner, and staff permissions on the server.' },
      { code: '03', title: 'Pair SEO + Portal', detail: 'Serve indexable SSR pages beside noindex portal routes.' },
      { code: '04', title: 'Lock Fixed Scope', detail: 'Quote Phase 1 milestones in writing with zero hourly billing.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Choosing a **web app vs website** comes down to what users do after the page loads. Build a website when visitors read service pages, check proof, and send an inquiry form. Build a web application when buyers or staff log in, reserve live slots, upload files, sign contracts, or update shared database rows.',
    },
    {
      type: 'p',
      text: 'Teams waste budget in both directions. Some founders fund a complex login portal when six fast landing pages and one clean quote form would win clients in weeks. Other operators stretch a brochure site past its limit with widget embeds and spreadsheet copy-paste. Across our [web application development](/services/web-application-development), [custom software development](/services/custom-software-development), and [product design](/services/product-design) builds, we draw the line strictly from user actions.',
    },
    {
      type: 'image',
      src: '/diagrams/web-app-vs-website-which-does-your-business-need-hybrid.svg',
      alt: 'Architecture diagram comparing web app vs website layers inside a hybrid Next.js platform',
      caption:
        'A hybrid Next.js platform serves fast public SEO pages to anonymous visitors while running login-gated portals and staff queues on the same backend.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'core-differences-website-vs-web-app',
      text: 'Web app vs website: core differences in state, auth, and caching',
    },
    {
      type: 'p',
      text: 'Both open in Safari or Chrome under your domain, yet they work very differently under the hood. Per the [MDN HTTP Caching Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching), a marketing website serves identical public HTML. Edge caches can reuse that response for thousands of readers. Per the [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), a web app tracks private HttpOnly sessions, checks user roles on every request, and writes relational transactions.',
    },
    {
      type: 'table',
      caption: 'Comparing a marketing website, a standalone web app, and a hybrid Next.js platform.',
      columns: ['Dimension', 'Marketing website', 'Web application', 'Hybrid Next.js platform'],
      rows: [
        [
          'Primary user job',
          'Read services, inspect proof, send a lead form.',
          'Log in, book slots, sign forms, track live status.',
          'Rank commercial pages publicly and run logged-in portals.',
        ],
        [
          'Identity & roles',
          'Anonymous visitors plus an optional CMS editor.',
          'Scoped buyer, applicant, manager, and admin roles.',
          'Open public paths; strict server auth on portal paths.',
        ],
        [
          'Database state',
          'Published copy, guides, and inbound contact rows.',
          'Schedules, ledgers, contracts, files, and audit logs.',
          'Shared PostgreSQL tables feeding catalog and portals.',
        ],
        [
          'Google indexing',
          'Every core page built to rank in organic search.',
          'Closed behind login (noindex and auth middleware).',
          'SSR landing hubs indexed; private app paths blocked.',
        ],
        [
          'Failure impact',
          'Slow load times or a missed email alert.',
          'Double bookings, wrong totals, or leaked client files.',
          'Guarded by Zod/Pydantic schemas and ACID locks.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'five-signals-you-need-a-web-app',
      text: 'Five workflow signs your business has outgrown a plain website',
    },
    {
      type: 'p',
      text: 'Company headcount does not decide this split. A five-person studio can need a web app long before a fifty-person consultancy when fulfillment runs on live schedules or multi-party approvals. Watch for these five daily bottlenecks:',
    },
    {
      type: 'ol',
      items: [
        '**Buyers call or message daily for status updates.** Clients, travelers, or applicants should not have to ask whether files passed review or orders shipped. A [customer self-service portal](/solutions/customer-self-service-portal) cuts that daily inbox noise.',
        '**Staff copy website form rows into spreadsheets by hand.** Re-typing every lead into Excel, WhatsApp, and PDF templates creates typos. Follow-ups slip through the cracks every week.',
        '**Different users need strictly scoped views.** Field crews, outside sponsors, branch leads, and retail buyers need separate role rules. Sharing one flat sheet invites privacy leaks.',
        '**Checkout or intake runs multi-step math.** Browser-only form widgets cannot safely lock technician slots, compute 50% event retainers, or verify 3-decimal tax totals. Those rules belong on the server.',
        '**Monthly SaaS add-ons are piling up.** Paying separate per-seat bills for booking, loyalty, e-signing, and forms adds up fast. Over two years, it often costs more than an owned build—see our [custom vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
      ],
    },
    {
      type: 'h2',
      id: 'when-a-lean-website-wins',
      text: 'When a lean marketing website beats building a portal',
    },
    {
      type: 'p',
      text: 'Knowing when **not** to build a web app saves months of wasted work. Keep Phase 1 as a fast website when sales happen through discovery calls, on-site visits, or custom B2B quotes. If buyers never need an account before signing, a lean site wins:',
    },
    {
      type: 'ul',
      items: [
        '**Consultative B2B services.** Clear capability pages, verified [client case studies](/case-studies), and a fast inquiry form convert executive buyers. Forced sign-up walls only add friction.',
        '**Local and regional search capture.** Clean [search engine optimization](/services/search-engine-optimization) with single-H1 HTML, fast mobile rendering, and focused city hubs builds steady inbound leads first.',
        '**Early demand testing.** Founders can test positioning on lean landing pages first. Once buyer requests repeat, fund [MVP development](/services/mvp-development) for the core workflow.',
      ],
    },
    {
      type: 'h2',
      id: 'how-hybrid-nextjs-platforms-work',
      text: 'How hybrid Next.js platforms run public SEO and private apps together',
    },
    {
      type: 'p',
      text: 'You rarely have to pick between ranking on Google and running custom workflows. Per the [Next.js Server and Client Components guide](https://nextjs.org/docs/app/getting-started/server-and-client-components), Next.js App Router renders fast HTML for public pages (/services/[slug], /service-areas/[city]). On the same database, it also serves login-gated routes (/book, /sign/[token], /admin). If you are weighing CMS options too, read our [Next.js vs WordPress comparison](/blog/nextjs-vs-wordpress-for-business-sites-portals).',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/booking-pipeline.webp',
      alt: 'Glitz & Glamour Studio admin booking queue showing stateful web app workflows behind public SEO pages',
      caption:
        'Inside Glitz & Glamour Studio: public San Marcos search pages feed directly into a stateful Next.js booking queue that triggers Apple and Google Wallet loyalty stamps.',
      width: 1440,
      height: 900,
    },
    {
      type: 'h2',
      id: 'real-production-examples-from-our-work',
      text: 'Real production boundaries across Glitz, Rise Up, Telal, Oman, and Pakistan',
    },
    {
      type: 'p',
      text: 'Shipped builds across our portfolio show all three patterns—hybrid storefront + portal, public SEO site + staff CRM, and pure internal web app:',
    },
    {
      type: 'ul',
      items: [
        '**Hybrid storefront + client portal — [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) (San Marcos, CA Suite 101).** Public Next.js 16.1.1 pages earned **266 clicks** and **11,851 impressions** over 90 days (as of Dec 1, 2026), with **64 of 69** sitemap URLs indexed. On the same PostgreSQL database, its [custom booking platform](/solutions/custom-booking-platform) runs Kitty 2.0 vision AI booking with staff takeover and idempotent Apple and Google Wallet loyalty stamps. Clients also complete a 7-stage (29-step) EN/ES contract wizard with 23 tap-to-initial marks.',
        '**Public local SEO + staff CRM + token portals — Rise Up Roofing & Construction (riseuprac.com).** An **81-URL** canonical Next.js 16.3.3 site earned **68 clicks** and **24,081 impressions** in 34 days (as of Oct 11, 2026). It captures California search demand and hosts token-gated /proposal/[id], /inspection/[id], and /warranty/[id] homeowner portals. Staff work inside a React 19 + FastAPI CRM with **5 macro stages**, **15 Kanban stages**, **53 RBAC permissions**, and Playwright PDF proposals.',
        '**Pure login-gated internal web app — Telal Al-Bidaya (Muscat, Oman).** Telal’s v2 property ERP serves internal staff rather than public property search. Its Next.js 16.3.3 middleware gates every operational route behind HttpOnly JWT cookies with zero public SEO pages. Staff run bilingual EN/AR RTL screens, 3-decimal OMR math, 5% Oman VAT TaxInvoice ledgers, and Puppeteer PDF contracts on FastAPI and SQLite WAL.',
        '**Industry portals across Oman and Pakistan.** In the Sultanate of Oman, Think On Trip (thinkontrip.com) pairs destination search with [travel document workflows](/solutions/travel-document-workflow), while Al Ghawali Manpower (alghawalimanpower.com) links Muscat SEO to a [recruitment agency portal](/solutions/recruitment-agency-portal). Opulique Oman (opuliqueoman.com) also connects Product schema pages to [ecommerce order management](/solutions/ecommerce-order-management) in Oman. In Pakistan, Himalaya Security Services (himalayasecurity.com) pairs multi-city commercial SEO with [security workforce dispatch](/solutions/security-workforce-dispatch) and corporate quote CRM workflows.',
      ],
    },
    {
      type: 'h2',
      id: 'hidden-risks-of-stretching-a-website',
      text: 'Why patching a brochure site with widget embeds breaks at scale',
    },
    {
      type: 'p',
      text: 'Many teams dodge building a web app by pasting four third-party embeds onto a marketing template. One iframe handles scheduling, one collects forms, one captures signatures, and webhook glue links them together. Under real customer volume, four cracks appear fast:',
    },
    {
      type: 'ul',
      items: [
        '**Drop-off across external redirects.** Sending mobile buyers out to unstyled third-party domains right at booking or deposit time hurts conversion.',
        '**Split records across tools.** When a slot moves in the calendar tool while the signed PDF and loyalty count stay frozen elsewhere, staff stop trusting the data.',
        '**Missing row-level security.** Generic form embeds and sheet zaps rarely enforce strict server role checks, CSRF tokens, or tamper-evident logs.',
        '**Heavy third-party scripts.** Loading four external widget bundles on every landing page drags down mobile Core Web Vitals and organic rankings.',
      ],
    },
    {
      type: 'h2',
      id: 'pricing-and-scoping-your-build',
      text: 'How to scope Phase 1 without paying for unused screens',
    },
    {
      type: 'p',
      text: 'Start with the single manual step costing your staff the most hours each week. Often the smartest Phase 1 release pairs fast server-rendered service pages with one focused portal flow, such as online slot booking or document upload. Secondary admin reports can wait for Phase 2 once live usage proves the need.',
    },
    {
      type: 'p',
      text: 'At Projekts Vision, every website and web application follows our [discovery-to-dev product design process](/blog/product-design-process-discovery-to-dev-ready-ui) and ships under [fixed project quotes and monthly plans](/pricing) agreed in writing before work begins. You get zero hourly billing and 100% repository ownership. Browse more architecture guides on our [insights hub](/blog).',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[MDN Web Docs — HTTP Caching Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — Public vs private HTTP cache rules for anonymous pages and user sessions.',
        '[OWASP Cheat Sheet Series — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Securing stateful web application cookies and session lifecycles.',
        '[Next.js Documentation — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) — Combining server-rendered HTML routes with interactive app components.',
      ],
    },
    {
      type: 'cta',
      title: 'Unsure whether Phase 1 needs a site, a portal, or both?',
      text: 'Walk us through what your buyers and staff do today. We will map the leanest architecture and send a written fixed project quote within one business day.',
      ctaLabel: 'Request a scoping call',
      href: '/contact?service=web-application-development',
    },
  ],
  faqs: [
    {
      question: 'Can a public marketing website and a private web app run on one domain?',
      answer:
        'Yes. In Next.js App Router, public service and city pages render server-side HTML for Google Search while logged-in buyer portals and staff queues run under protected routes on the same domain and database.',
    },
    {
      question: 'What is the fastest test to decide between a web app vs website?',
      answer:
        'Check whether users need saved identity and mutable state. If visitors only read copy and send an inquiry, build a website; if users log in, book live slots, upload files, or approve records, build a web app.',
    },
    {
      question: 'Does adding a logged-in customer portal hurt Google SEO?',
      answer:
        'No, as long as public discovery pages render clean server HTML with self-referencing canonicals while private portal routes sit behind authentication middleware and noindex headers.',
    },
    {
      question: 'Can we launch a fast Next.js website first and add portal features later?',
      answer:
        'Yes. Starting on a clean Next.js and TypeScript codebase lets you ship public acquisition pages in Phase 1 and add authenticated booking, contract, or CRM modules in fixed Phase 2 milestones without a rebuild.',
    },
    {
      question: 'When should an internal web application skip public SEO altogether?',
      answer:
        'When the software is used strictly by employees or contracted partners—like Telal Al-Bidaya’s internal property ERP—every operational route should sit behind login middleware rather than exposing public pages.',
    },
  ],
};
