import type { ServiceItem } from '../types';

export const webApplicationDevelopmentService: ServiceItem = {
  slug: 'web-application-development',
  title: 'Web application development',
  h1: 'Online platforms and custom web application development',
  seoTitle: 'Custom Web & Web App Development Services | Projekts',
  ogTitle: 'Custom Web & Web App Development — Portals & Owned SQL Code',
  metaDescription:
    'Custom web development services for fast booking platforms, client portals, and business dashboards—fixed quotes and 100% owned code. Plan your build.',
  primaryKeyword: 'custom web development services',
  secondaryKeywords: [
    'web application development services',
    'custom web development company',
    'customer portal development',
    'custom booking platform development',
    'B2B operational dashboard development',
  ],
  searchIntent: 'commercial',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  reviewerId: 'umar-farooq',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  sources: [
    {
      label: 'Next.js Documentation — Server and Client Components',
      url: 'https://nextjs.org/docs/app/building-your-application/rendering/server-components',
      claim: 'Server Components send clean HTML from the server and cut browser JavaScript weight.',
    },
    {
      label: 'W3C Recommendation — Web Content Accessibility Guidelines (WCAG) 2.2',
      url: 'https://www.w3.org/TR/WCAG22/',
      claim: 'Accessible web forms require clear labels, visible focus states, and helpful error text.',
    },
    {
      label: 'Google web.dev — Core Web Vitals Thresholds',
      url: 'https://web.dev/articles/vitals',
      claim: 'Fast pages aim for LCP at or under 2.5 s, INP under 200 ms, and CLS under 0.1.',
    },
  ],
  evidence: [
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio Next.js 16.1.1 + PostgreSQL platform earned 266 clicks and 11,851 GSC impressions over 90 days, with 64 of 69 sitemap URLs indexed as of Dec 1, 2026 and 80/80 single-H1 pass.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/booking-pipeline.webp',
      note: 'Live Glitz & Glamour Studio front-desk booking queue, first-party traffic dashboard, and service catalog.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/others.md',
      note: 'Documented multi-role web portal builds for Al Ghawali Manpower (Muscat), Think On Trip (Oman), and Opulique Oman.',
    },
  ],
  pricingModel: 'project',
  shortLine:
    'Fast online booking platforms, client self-service portals, and staff dashboards built around your daily work.',
  tags: ['Customer portals', 'Web platforms', 'Dashboards'],
  preview: 'web',
  previewCaption:
    'Illustrative browser portal with role checks, server rules, and mobile-first screens.',
  workbenchH2: 'Custom web development services for fast portals and staff desks',
  painPointsHeading: 'When your team needs custom web application development',
  whatWeBuildHeading: 'Online platforms and customer portals we build',
  useCasesHeading: 'Live portals shipped with our custom web development services',
  heroScene: {
    src: '/services/web-application-development.webp',
    alt: 'Product engineer delivering web application development services on a dark-mode customer portal screen',
    contextLabel: 'Client portals & live desks',
    caption: 'Fast server HTML pages paired with safe member logins and staff queues.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Web Platform Lead',
  proboTip: 'Every route checks inputs on the server, guards user rows, and works cleanly by keyboard.',
  contactScene: 'software',
  intro:
    'Our custom web development services turn messy inbox threads and shared sheets into fast browser portals for bookings, file uploads, payments, and staff queues. We build web applications on a written fixed project quote with clear role permissions and 100% code ownership. When buyers need to log in, check status, sign forms, or pick open slots on any phone, a basic brochure site hits a wall.',
  painPoints: [
    {
      title: 'Clients message all day for status checks',
      detail:
        'Without an account view, your team wastes hours pasting dates, receipts, and visa steps into chat replies.',
    },
    {
      title: 'Heavy browser scripts freeze on phones',
      detail:
        'Slow single-page apps ship large bundles that lag on cell networks and front-desk tablets.',
    },
    {
      title: 'Public service pages fail to rank on Google',
      detail:
        'Blank JavaScript shells hide your catalog from search bots instead of serving fast HTML backed by a [Next.js SEO audit](/services/nextjs-seo-audit).',
    },
    {
      title: 'Stacked plugins break every few months',
      detail:
        'Gluing form widgets, booking embeds, and third-party zaps splits logins and drops payment logs.',
    },
  ],
  whatWeBuild: [
    'Client self-service portals with safe login, file uploads, status timelines, and EN/ES or EN/AR toggles.',
    'Direct booking, event quote, and slot-lock engines with zero marketplace commission fees.',
    'Staff admin desks with review queues, manual date blocks, role guards, and UTM tracking.',
    'Staffing, travel visa, and B2B partner portals with clear step-by-step document checks.',
    'Fast mobile storefronts linked straight to order queues and repeat-buyer CRM tables.',
  ],
  deliverables: [
    'Responsive Next.js and React 19 UI tested across phones, tablets, and desktops.',
    'Typed server API routes enforcing session auth, row ownership, and input rules.',
    'Clean PostgreSQL tables with Prisma or SQLAlchemy migrations and private S3/MinIO storage.',
    'Staging link, launch checklist, Core Web Vitals checks, and full Git repo handover.',
  ],
  useCases: [
    {
      title: 'Owned salon booking & loyalty web app',
      body:
        'Runs 28 services across 5 hubs, multi-service booking with photo uploads, member stamp cards, and a front-desk admin panel in one app.',
      example:
        'Shipped proof: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA (Suite 101) runs a [custom booking platform](/solutions/custom-booking-platform) on Next.js 16.1.1 and PostgreSQL, earning 266 clicks and 11,851 search impressions over 90 days with 64 of 69 sitemap URLs indexed (as of Dec 1, 2026).',
    },
    {
      title: 'Travel & visa document portal',
      body:
        'Guides travelers through package choice, passport uploads, and embassy stages while staff clear missing items from one queue.',
      example:
        'Shipped proof: Think On Trip (thinkontrip.com) in Oman runs a [travel document workflow](/solutions/travel-document-workflow) portal paired with destination search pages.',
    },
    {
      title: 'Staffing & sponsor placement portal',
      body:
        'Links candidate profiles, sponsor requests, visa checks, and placement handover inside one clean web app.',
      example:
        'Shipped proof: Al Ghawali Manpower (alghawalimanpower.com) in Muscat runs a [recruitment agency portal](/solutions/recruitment-agency-portal) and local search hub.',
    },
    {
      title: 'Fast storefront & order CRM',
      body:
        'Pairs fast catalog pages and Product schema with mobile checkout, order tracking, and repeat-buyer records.',
      example:
        'Shipped proof: Opulique Oman (opuliqueoman.com) connects an e-commerce web app to [order management workflows](/solutions/ecommerce-order-management).',
    },
  ],
  comparison: {
    title: 'Web app vs brochure site vs internal ERP',
    intro:
      'Pick the right shape before you scope. Compare a browser web app against a brochure site or an internal [custom software ERP](/services/custom-software-development), or read our [web app vs website guide](/blog/web-app-vs-website-which-does-your-business-need).',
    columns: ['Area', 'Brochure site', 'Web application', 'Internal ERP'],
    rows: [
      ['Main task', 'Read pages and send a lead form.', 'Log in, book, upload files, or pay.', 'Run branch ledgers, SLA dispatch, and VAT.'],
      ['Access rules', 'Public pages plus one editor login.', 'Client, partner, and staff sessions.', 'Strict role matrices and full audit logs.'],
      ['Data tables', 'Copy, blog posts, and lead rows.', 'Live bookings, user state, and S3 files.', 'Cross-tool money rows and job queues.'],
      ['Next.js setup', 'Static or server HTML pages.', 'SSR public pages plus logged-in routes.', 'Private desk backed by API workers.'],
    ],
  },
  bodySections: [
    {
      id: 'modernizing-legacy-web-apps',
      h2: 'Upgrading an old web app without breaking live users',
      paragraphs: [
        'Many growing teams run an old PHP portal, a slow WordPress stack, or a heavy single-page app that blocks new work. Compare options in our [Next.js vs WordPress portal guide](/blog/nextjs-vs-wordpress-for-business-sites-portals).',
        'We upgrade live apps step by step: fixing slow SQL queries, moving public pages to [Next.js Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components), and keeping ranking URLs safe via our [website migration URL checklist](/blog/website-migration-url-preservation-checklist). Later, the same API can power [mobile app development](/services/mobile-app-development) with zero duplicate logic.',
      ],
    },
    {
      id: 'security-speed-accessibility',
      h2: 'Security, speed, and clean forms on every web route',
      paragraphs: [
        'Every API route checks session ownership before sending bookings or short-lived S3 file links, and inputs pass Zod or Pydantic checks on the server—matching the token portals in our [Rise Up Roofing case study](/case-studies/rise-up-construction) and the bilingual Next.js 16.3.3 staff views in our [Telal Al-Bidaya ERP case study](/case-studies/telal-al-bidaya). Forms follow [W3C WCAG 2.2 rules](https://www.w3.org/TR/WCAG22/) for labels and keyboard focus, while public routes target [Google Core Web Vitals](https://web.dev/articles/vitals) (LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1).',
      ],
    },
    {
      id: 'fit-boundaries-acceptance',
      h2: 'Where web apps fit, failure rules, and launch checks',
      paragraphs: [
        'Build a web app when clients or staff repeat structured tasks each week—like slot booking, [customer self-service portal](/solutions/customer-self-service-portal) checks, file review, or order tracking—tied to live SQL tables. Payment and email timeouts save pending states safely with manual staff overrides.',
        'Before handover, we run four staging checks with you: two isolated client accounts, bad inputs, a faked API failure, and one complete end-to-end booking or upload.',
      ],
    },
    {
      id: 'sources',
      h2: 'Sources',
      paragraphs: [
        '1. [Next.js Docs — Server and Client Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components) for server HTML.',
        '2. [W3C WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/) for accessible forms and focus.',
        '3. [Google web.dev — Core Web Vitals](https://web.dev/articles/vitals) for speed targets.',
      ],
    },
  ],
  stack: [
    {
      name: 'Next.js 16 & React 19',
      why: 'Serves crawlable HTML for public pages and fast logged-in desks in one repo.',
    },
    {
      name: 'TypeScript & Zod',
      why: 'Shares strict data types across SQL queries, API routes, and browser forms.',
    },
    {
      name: 'Node.js & Python workers',
      why: 'Runs auth, PDF rendering, Resend emails, and external webhooks cleanly.',
    },
    {
      name: 'PostgreSQL & Prisma',
      why: 'Guards bookings, user roles, consent logs, and payments with clean migrations.',
    },
    {
      name: 'MinIO & S3 storage',
      why: 'Keeps private IDs, signed contracts, and photos behind short-lived signed links.',
    },
    {
      name: 'First-party UTM stats',
      why: 'Tracks funnel drop-off and search leads beside [technical SEO](/services/search-engine-optimization).',
    },
  ],
  timeline: [
    {
      label: 'Stage 01',
      title: 'Role map & fixed quote',
      body: 'We map guest, client, and staff tasks, list external APIs, and sign a fixed quote with zero hourly fees.',
    },
    {
      label: 'Stage 02',
      title: 'Flows & API specs',
      body: 'You approve phone and desktop screens via [product design](/services/product-design) plus table specs before full build.',
    },
    {
      label: 'Stage 03',
      title: 'Staging releases',
      body: 'We ship live browser slices to staging so your staff can test real logins, uploads, and errors.',
    },
    {
      label: 'Stage 04',
      title: 'QA, SEO & handover',
      body: 'We test phone speed, role guards, and meta tags, then hand over the repo or start a [monthly plan](/pricing).',
    },
  ],
  costDrivers: {
    title: 'Web app scope & fixed quote drivers',
    status: 'Fixed project quote',
    steps: [
      {
        code: '01',
        title: 'User roles',
        detail: 'Guests, logged-in clients, partners, and multi-tier staff.',
      },
      {
        code: '02',
        title: 'Slot & form rules',
        detail: 'Live slot locks, blocked dates, and multi-step intake.',
      },
      {
        code: '03',
        title: 'Pay, PDFs & files',
        detail: 'Checkout hooks, private S3 vaults, and EN/ES or EN/AR emails.',
      },
      {
        code: '04',
        title: 'Public SEO hubs',
        detail: 'Server-rendered service pages, city hubs, and JSON-LD.',
      },
    ],
  },
  processSummary: [
    'Map user roles, core tasks, and access rules in a written fixed quote.',
    'Approve responsive screen flows, SQL tables, and API specs early.',
    'Test live browser builds on staging with real accounts and error cases.',
    'Check role safety, mobile speed, keyboard access, and SEO tags before launch.',
  ],
  proofPillarId: 'crm-mobile',
  proofScreens: ['riseup-interactive-roof-estimator', 'glitz-storefront-hero'],
  portfolioIds: ['al-ghawali-manpower', 'think-on-trip', 'opulique-oman'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['custom-software-development', 'mobile-app-development', 'nextjs-seo-audit', 'product-design'],
  relatedPostSlugs: [
    'web-app-vs-website-which-does-your-business-need',
    'nextjs-vs-wordpress-for-business-sites-portals',
    'how-much-does-custom-software-development-cost',
    'programmatic-local-seo-nextjs-technical-checklist',
  ],
  faqs: [
    {
      question: 'How much do web application development services cost?',
      answer:
        'Your price is locked in writing before work starts—never hourly. See our [fixed project quotes and monthly plans](/pricing) and [software cost guide](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      question: 'How long does it take to launch a custom web app?',
      answer:
        'Focused booking tools or client portals ship in a few milestone weeks, while multi-role apps roll out in clear phases.',
    },
    {
      question: 'Why pick Next.js server HTML over a blank React SPA?',
      answer:
        'Next.js sends fast server HTML for public search pages while keeping logged-in desks snappy inside one app.',
    },
    {
      question: 'Who owns the code, database, and cloud accounts?',
      answer:
        'At final payment, your company owns 100% of the Git repo, SQL tables, domain setup, and cloud servers.',
    },
    {
      question: 'How do you keep one client from seeing another user’s files?',
      answer:
        'Every API route checks session ownership against the row ID, and private files use short-lived signed S3 links.',
    },
    {
      question: 'Can we add a mobile app or Wallet pass to the same backend later?',
      answer:
        'Yes. Clean PostgreSQL tables and typed API routes let future iOS, Android, or Wallet passes share the same backend.',
    },
  ],
  published: true,
};
