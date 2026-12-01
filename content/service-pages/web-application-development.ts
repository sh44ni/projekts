import type { ServiceItem } from '../types';

export const webApplicationDevelopmentService: ServiceItem = {
  slug: 'web-application-development',
  title: 'Web application development',
  h1: 'Web application development services',
  seoTitle: 'Web Application Development Services | Projekts Vision',
  metaDescription:
    'Web application development services for fast Next.js customer portals, booking engines, and operational dashboards built with strict role permissions.',
  pricingModel: 'project',
  shortLine:
    'Fast, accessible customer portals, booking platforms and real-time operational dashboards.',
  tags: ['Customer portals', 'Web platforms', 'Dashboards'],
  preview: 'web',
  previewCaption:
    'Interactive customer portals and admin consoles engineered with role-based permissions, server validation, and responsive speed.',
  workbenchH2: 'Built for everyday customer self-service and fast internal operations',
  painPointsHeading: 'When a marketing site is no longer enough',
  whatWeBuildHeading: 'Web applications we engineer',
  useCasesHeading: 'Live web portals & production platforms we have shipped',
  heroScene: {
    src: '/services/web-application-development.webp',
    alt: 'Product lead working on a fast dark-mode web platform in an architectural dusk studio',
    contextLabel: 'Customer portals & live dashboards',
    caption: 'Sub-second server-rendered pages, typed APIs, and responsive account portals on every screen.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Web Platform Lead',
  proboTip: 'Every route ships with server-side validation, role checks, and keyboard-accessible states.',
  contactScene: 'software',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-11-27',
  intro:
    'When your customers need to book appointments, track documents, sign agreements, or log into an account dashboard, a static marketing website hits its limit fast. Our web application development services turn messy inbox handoffs and spreadsheet trackers into dependable browser platforms built with Next.js, React, TypeScript, and PostgreSQL—scoped upfront on a written fixed project quote with zero hourly billing.',
  painPoints: [
    {
      title: 'Customers keep emailing for status updates',
      detail:
        'Without a self-service portal, staff spend hours copying dates, receipts, and approval status from internal sheets into manual replies.',
    },
    {
      title: 'Slow client-side dashboards stall field teams',
      detail:
        'Heavy browser bundles that fetch unindexed tables make simple lookups painful on mobile connections or shared front-desk tablets.',
    },
    {
      title: 'Public pages fail to rank in Google',
      detail:
        'Single-page JavaScript apps often hide service catalogs and location pages from search crawlers instead of shipping server-rendered HTML with clean [technical SEO architecture](/services/search-engine-optimization).',
    },
    {
      title: 'Fragile plugins break every quarter',
      detail:
        'Stitching together form builders, booking embeds, and third-party automation zaps leaves gaps in authentication, audit trails, and billing reconciliation.',
    },
  ],
  whatWeBuild: [
    'Customer portals, self-service account dashboards, and multi-language onboarding flows',
    'Booking, scheduling, ordering, and custom quote engines with real-time slot logic',
    'Operational admin consoles with approval queues, audit logs, and first-party UTM analytics',
    'B2B partner and vendor portals with granular role-based permissions and document storage',
  ],
  // CONFIRM: Confirm standard deliverables for web application projects.
  deliverables: [
    'Responsive Next.js and React interface tested across desktop, tablet, and mobile viewports',
    'Typed backend API routes with session authentication, role checks, and schema validation',
    'Relational PostgreSQL database schema, versioned migrations, and S3-compatible document storage',
    'Staging preview, production deployment checklist, and full repository handover under your ownership',
  ],
  useCases: [
    {
      title: 'Customer booking & loyalty portals',
      body:
        'Direct scheduling portals that validate staff availability in real time, capture intake preferences, and sync completed appointments to member loyalty accounts without third-party commission fees.',
      example:
        'Example shipped: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) combines bilingual EN/ES service booking, digital member cards, and live staff scheduling in one Next.js 16 application.',
    },
    {
      title: 'Travel & visa document portals',
      body:
        'Step-by-step application workflows where travelers submit destination requirements, upload supporting paperwork, and track review milestones while staff process queues cleanly.',
      example: 'Example shipped: Think On Trip (thinkontrip.com) travel booking and multi-entry visa assistance portal.',
    },
    {
      title: 'Recruitment & candidate placement portals',
      body:
        'Multi-role portals uniting candidate profiles, employer requests, document checks, and interview pipelines alongside indexable public listings.',
      example: 'Example shipped: Al Ghawali Manpower (alghawalimanpower.com) recruitment and candidate placement portal in Muscat.',
    },
    {
      title: 'High-speed storefronts with order CRM',
      body:
        'Custom commerce platforms that tie storefront browsing, product catalogs, checkout states, and fulfillment tracking into one backend instead of slow plug-in chains.',
      example: 'Example shipped: Opulique Oman (opuliqueoman.com) high-speed e-commerce platform and order/buyer CRM.',
    },
  ],
  comparison: {
    title: 'Web app vs marketing website vs custom internal software',
    intro:
      'Choosing the right architecture keeps scope lean. Here is how a browser web application differs from a brochure site or an internal [custom software platform](/services/custom-software-development).',
    columns: ['Dimension', 'Marketing website', 'Web application', 'Custom internal platform'],
    rows: [
      ['Primary user job', 'Read services and submit a contact form', 'Log in, book, upload docs, pay, or manage live orders', 'Run multi-department back-office ERP, dispatch, and ledger rules'],
      ['Authentication & roles', 'Public content only (or single admin login)', 'Customer, member, partner, and staff role boundaries', 'Granular department approvals, audit logs, and legacy sync'],
      ['Data model', 'CMS pages, blog posts, and lead forms', 'Relational bookings, user state, transactions, and storage objects', 'Multi-system state synchronized across ERP, accounting, and CRM'],
      ['Best Next.js pattern', 'Static & server-rendered landing pages', 'Hybrid SSR public routes plus dynamic authenticated app routes', 'API-first backend with background workers and [AI automation](/services/ai-automation)'],
    ],
  },
  bodySections: [
    {
      id: 'modernizing-existing-web-app',
      h2: 'Modernizing an existing web application without breaking live users',
      paragraphs: [
        'Many growing teams already have an older customer portal, WordPress plug-in stack, or slow client-rendered dashboard that frustrates users and blocks new features. Replacing everything in one risky big-bang rewrite is rarely the smartest move.',
        'We modernize existing web apps incrementally: profiling slow database queries, moving public landing routes to fast server-rendered Next.js pages, introducing typed validation boundaries on fragile endpoints, and migrating user sessions safely alongside your live traffic. When your roadmap also calls for a companion phone client, the same backend powers [mobile app development](/services/mobile-app-development) cleanly.',
      ],
    },
    {
      id: 'security-performance-baseline',
      h2: 'Performance, security & accessibility baseline on every route',
      paragraphs: [
        'A web application feels trustworthy when pages respond quickly on average phones, interactive forms fail gracefully, and permissions hold up under adversarial inputs. We build those checks into the template layer before visual polish.',
      ],
      h3s: [
        {
          title: 'Role-based access control (RBAC)',
          text: 'Every protected page and API handler verifies the caller session and ownership record on the server—never trusting hidden UI buttons or client flags.',
        },
        {
          title: 'Server-side schema validation',
          text: 'Booking inputs, file uploads, and webhook payloads are parsed against strict runtime schemas so malformed requests return clear field errors without corrupting database rows.',
        },
        {
          title: 'Keyboard & semantic HTML accessibility',
          // CONFIRM: Confirm target WCAG conformance level committed in standard web delivery.
          text: 'Forms carry explicit labels, interactive tabs manage focus properly, and single-H1 semantic landmarks stay intact across breakpoints.',
        },
        {
          title: 'Server rendering & Core Web Vitals discipline',
          // CONFIRM: Confirm standard Core Web Vitals budget benchmarks.
          text: 'Critical catalog and landing routes render server-side with sized images and minimal client JavaScript so search bots and mobile visitors get fast first paint.',
        },
      ],
    },
  ],
  // CONFIRM: Confirm standard web application stack choices (Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma).
  stack: [
    {
      name: 'Next.js & React (App Router)',
      why: 'Serves fast SEO-friendly HTML for public acquisition routes alongside dynamic, interactive portals inside a single codebase.',
    },
    {
      name: 'TypeScript end to end',
      why: 'Shared static types between database queries, API payloads, and browser forms catch breaking changes before staging deploys.',
    },
    {
      name: 'Node.js & Python workers',
      why: 'Clean server runtimes for auth, payment webhooks, PDF generation, and background integrations with external services.',
    },
    {
      name: 'PostgreSQL & Prisma ORM',
      why: 'Predictable relational integrity for bookings, ledgers, role permissions, and audit history with versioned schema migrations.',
    },
    {
      name: 'S3-compatible object storage (e.g. MinIO)',
      why: 'Private signed URLs and durable bucket storage for uploaded contracts, IDs, receipts, and media without bloating the database.',
    },
    {
      name: 'First-party analytics & server telemetry',
      why: 'Track funnel drop-off and UTM attribution accurately alongside [technical SEO](/services/search-engine-optimization) improvements.',
    },
  ],
  timeline: [
    {
      label: 'Stage 01',
      title: 'Role map & fixed quote',
      body: 'Map customer, staff, and admin user journeys, confirm third-party integrations, and lock a written fixed project quote tailored to scope with zero hourly billing.',
    },
    {
      label: 'Stage 02',
      title: 'Clickable flows & API contract',
      body: 'Approve desktop and mobile wireframes alongside database models and endpoint schemas before engineering ramps up.',
    },
    {
      label: 'Stage 03',
      title: 'Iterative staging releases',
      body: 'Test live browser builds every cycle on staging with real test accounts, permissions, and validation error states.',
    },
    {
      label: 'Stage 04',
      title: 'Hardening, launch & handover',
      body: 'Run cross-device QA, metadata/SEO verification, and monitoring setup, then hand over the full codebase or transition to a [monthly care plan](/pricing).',
    },
  ],
  costDrivers: {
    title: 'Web app scope & fixed quote drivers',
    status: 'Fixed project quote',
    steps: [
      { label: '01 · Roles', title: 'User roles & portals', meta: 'Customer vs staff vs B2B partner views' },
      { label: '02 · Logic', title: 'Workflow rules', meta: 'Booking availability, quotas, multi-step forms' },
      { label: '03 · Sync', title: 'Payments & APIs', meta: 'Gateways, webhooks, storage, legacy feeds' },
      { label: '04 · Scale', title: 'Public SEO routes', meta: 'SSR service catalogs & localized hubs' },
    ],
  },
  processSummary: [
    'Map user roles, core customer journeys, and data integrity rules with your team.',
    'Design responsive screen flows and lock relational schema and API contracts early.',
    'Ship frontend views and backend endpoints in regular browser-testable staging builds.',
    'Verify speed, security boundaries, accessibility, and SEO metadata before launch.',
  ],
  proofPillarId: 'crm-mobile',
  proofScreens: ['booking-pipeline', 'admin-analytics', 'services-catalog'],
  portfolioIds: ['al-ghawali-manpower', 'think-on-trip', 'opulique-oman'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['custom-software-development', 'mobile-app-development', 'search-engine-optimization', 'product-design'],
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
        'Pricing depends on user roles, integrations, and workflow complexity, and is always locked in a written fixed project quote tailored to scope before work starts—with zero hourly billing—plus optional ongoing care on a monthly contract. See our [pricing policy](/pricing) and [cost breakdown guide](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      question: 'How long does it take to build a custom web application?',
      answer:
        'Focused portals or booking modules can launch in weeks when scoped tightly, while multi-role platforms with third-party integrations take several staged milestones. You receive an itemized milestone schedule inside your written fixed proposal.',
    },
    {
      question: 'Why does Next.js server rendering matter for web app SEO?',
      answer:
        'Traditional single-page apps send an empty shell and wait for browser JavaScript, which can delay or drop search indexing. Next.js renders clean HTML on the server for public pages while keeping logged-in dashboards responsive inside the same app.',
    },
    {
      question: 'Who owns the source code, database, and cloud hosting?',
      answer:
        'Upon final payment under our standard agreement, your company owns 100% of the custom source code repository, database schemas, and cloud infrastructure accounts with zero proprietary license lock-in.',
    },
    {
      question: 'What web technologies do you typically use?',
      // CONFIRM: Confirm preferred web stack (Next.js, React, TypeScript, Node.js, PostgreSQL).
      answer:
        'We typically build modern web applications with Next.js, React, TypeScript, Node.js, and PostgreSQL, selecting proven tools your future engineers or our monthly maintenance team can support cleanly.',
    },
    {
      question: 'Will our web application work well on mobile browsers?',
      answer:
        'Yes. Every portal and admin dashboard we ship is designed mobile-first and tested across narrow phone and desktop widths so customers and staff can complete workflows from any screen.',
    },
    {
      question: 'How do you handle security and user permissions?',
      // CONFIRM: Confirm baseline security practices for web apps.
      answer:
        'We enforce session authentication, server-side role-based access control, and schema validation at every API boundary so sensitive pricing, records, and administrative routes stay protected.',
    },
    {
      question: 'How is ongoing maintenance handled after launch?',
      answer:
        'New builds ship under a fixed project quote. After launch, you can run independently with full documentation or continue on a predictable [monthly contract](/pricing) for feature iterations, security updates, and technical SEO growth.',
    },
  ],
  published: true,
};
