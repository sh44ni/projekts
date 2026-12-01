import type { ServiceItem } from '../types';

export const mvpDevelopmentService: ServiceItem = {
  slug: 'mvp-development',
  title: 'MVP development for startups',
  h1: 'MVP development for startups',
  seoTitle: 'MVP Development for Startups in 6 Weeks | Projekts Vision',
  metaDescription:
    'MVP development company helping startup founders cut bloat, validate core revenue workflows, and ship clean production web or mobile apps on a fixed quote.',
  pricingModel: 'project',
  shortLine:
    'Launch-ready web and mobile MVPs scoped to the core workflow that proves demand—built to scale after.',
  tags: ['Lean scoping', 'Rapid build', 'Launch-ready'],
  preview: 'roadmap',
  previewCaption:
    'Focused six-week roadmap isolating the single core loop that proves user demand without disposable code.',
  workbenchH2: 'Ship the core value loop fast on code you never have to throw away',
  painPointsHeading: 'Why first-time MVPs stall before reaching real users',
  whatWeBuildHeading: 'Startup MVPs we take from idea to first traction',
  useCasesHeading: 'Where lean MVP scoping unlocks traction fastest',
  heroScene: {
    src: '/services/mvp-development.webp',
    alt: 'Two startup founders reviewing mobile product prototypes and clean wireframe sketches under studio lighting',
    contextLabel: 'Six-week founder sprints',
    caption: 'Scoped strictly to the core workflow that proves customer demand—on a codebase built to keep.',
    width: 1280,
    height: 720,
  },
  proboRole: 'MVP Launch Partner',
  proboTip: 'We cut secondary wish-list features—never auth, database integrity, or deployment automation.',
  contactScene: 'listen',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-11-27',
  intro:
    'A great startup MVP is neither a fragile no-code mockup that breaks at 100 users nor an overbuilt six-month V1 stuffed with admin settings nobody asked for yet. As a focused MVP development company, we help founders trim scope down to the one workflow that validates real demand and revenue—then engineer it on a clean PostgreSQL, Next.js, or React Native codebase under a written fixed project quote tailored to scope with zero hourly billing.',
  painPoints: [
    {
      title: 'Feature creep expands the first release before validation',
      detail:
        'Trying to satisfy every theoretical edge case—multi-theme builders, deep role trees, referral engines—keeps the product out of user hands for months.',
    },
    {
      title: 'Disposable prototypes force a costly rewrite',
      detail:
        'Shortcuts taken on database relations, authentication, or hardcoded state mean seed funding goes straight into rebuilding Version 1 from scratch.',
    },
    {
      title: 'Hourly agencies reward slow scoping',
      detail:
        'Open-ended time-and-materials contracts burn founder runway whenever requirements shift mid-sprint.',
    },
    {
      title: 'No plan for user acquisition on day one',
      detail:
        'Launching a locked web app without fast indexable landing pages or basic conversion tracking leaves founders guessing why signups stay flat.',
    },
  ],
  whatWeBuild: [
    'Focused SaaS web MVPs with clean onboarding, core workflow, and billing hooks',
    'Booking, service-marketplace, and quote-funnel MVPs connecting buyers and operators',
    'Cross-platform mobile MVPs in React Native/Expo paired with a lean admin dashboard',
    'AI-assisted workflow MVPs grounded in your proprietary prompts, rules, and human approval checks',
  ],
  // CONFIRM: Confirm standard MVP deliverables for startup founders.
  deliverables: [
    'Prioritized V1 scope separating launch must-haves from post-traction Phase 2 backlog',
    'Clickable Figma UI flows built alongside engineering so screen states match reality',
    'Production-deployed web or mobile MVP with auth, clean migrations, and basic analytics',
    'Full source repository handover ready for in-house hires or ongoing monthly iterations',
  ],
  useCases: [
    {
      title: 'Single-loop SaaS & workflow tools',
      body:
        'Validate whether customers will complete your core workflow and pay for it before adding advanced billing tiers, custom exports, or self-serve team invites.',
      example:
        'Combines [UI/UX product design](/services/product-design) clickable validation with production Next.js + PostgreSQL delivery.',
    },
    {
      title: 'Two-sided marketplaces & booking platforms',
      body:
        'Launch streamlined buyer booking or quote request flows alongside simple internal triage tools—upgrading manual operator approvals to automated queues once volume justifies it.',
      example:
        'Read how [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) expanded a focused Next.js platform modularly across booking, Wallet loyalty, AI concierge, and contracts.',
    },
    {
      title: 'Mobile companion & consumer apps',
      body:
        'Ship an iOS and Android V1 over a shared API using [mobile app development](/services/mobile-app-development) practices without maintaining two separate native codebases.',
    },
    {
      title: 'Grounded AI product pilots',
      body:
        'Test whether buyers trust an [AI workflow assistant](/services/ai-automation) on real customer inputs, backed by strict validation schemas and quick staff fallback.',
    },
  ],
  comparison: {
    title: 'Proof of concept vs prototype vs production MVP',
    intro:
      'Founders often pay for the wrong stage. Pick the leanest artifact that answers your riskiest assumption right now.',
    columns: ['Artifact', 'Main goal', 'Real users?', 'Code kept after?', 'Typical fit'],
    rows: [
      ['Proof of Concept (PoC)', 'Prove a tricky API, AI model, or technical limit works', 'Internal only', 'Rarely (spike code)', 'Validating unknown technical risk first'],
      ['Clickable Prototype', 'Test user comprehension and show investors the vision', 'Usability tests only', 'Figma assets reused in V1', 'Non-technical founders validating UX pre-code'],
      ['Production MVP', 'Prove paying users complete the core loop in live market', 'Yes — live customers', 'Yes — clean schema & repo', 'Founders ready to launch V1 and learn from traction'],
    ],
  },
  bodySections: [
    {
      id: 'what-we-cut-vs-never-cut',
      h2: 'What we cut in Version 1 vs what we never cut',
      paragraphs: [
        'Speed in an MVP comes from cutting secondary screens—not from cutting engineering discipline. Check our [step-by-step MVP guide](/blog/what-is-an-mvp-and-how-do-you-build-one) for deeper examples of how founders scope cleanly.',
      ],
      h3s: [
        {
          title: 'What waits for Phase 2',
          text: 'Custom billing portals, multi-level sub-roles, full white-label theming, bulk CSV importers, and complex notification preferences wait until active users ask for them.',
        },
        {
          title: 'What we never cut',
          text: 'Real password/session security, normalized database foreign keys, server-side input validation, clean repository hygiene, and repeatable staging deploys stay in from day one.',
        },
      ],
    },
    {
      id: 'for-non-technical-founders-and-pricing',
      h2: 'For non-technical founders: what to bring & how pricing stays safe',
      paragraphs: [
        'You do not need technical specs or wireframes to start. Bring rough notes, a pitch deck, or competitor examples you dislike. During Week 1 discovery we translate those goals into clickable [product design](/services/product-design) flows and a written fixed project quote tailored to scope before code begins—never billed hourly.',
        // CONFIRM: Confirm whether Glitz initially launched as a phased Phase 1 MVP before subsequent pillars rolled out.
        'Note on Glitz & Glamour Studio: the platform architecture spans public storefront booking, Wallet loyalty, AI concierge, and contracts in modular layers built on one clean PostgreSQL core.',
        'After Version 1 goes live, you keep complete code ownership: either bring your own engineering hire into a clean repository or switch to a predictable [monthly contract](/pricing) to ship post-launch user feedback, [technical SEO](/services/search-engine-optimization), and landing iteration.',
      ],
    },
  ],
  stack: [
    {
      name: 'Next.js + TypeScript monolith',
      why: 'Avoids premature microservices overhead—frontend UI, API routes, and server rendering deploy cleanly as one fast unit.',
    },
    {
      name: 'PostgreSQL + Prisma migrations',
      why: 'Clean relational schema ensures early traction never hits dead-end data migrations when V2 features arrive.',
    },
    {
      name: 'React Native / Expo (when mobile is V1)',
      why: 'Shares validation logic and TypeScript types cleanly across iOS, Android, and web admin consoles.',
    },
    {
      name: 'Managed auth & payment-provider webhooks',
      why: 'Uses proven authentication and checkout rails out of the box so engineering budget goes into your unique product value.',
    },
  ],
  // CONFIRM: Confirm 6-week MVP sprint milestone framing as standard target cadence for scoped single-loop web MVPs.
  timeline: [
    {
      label: 'Weeks 1–2',
      title: 'Discovery, flows & clickable prototype',
      body: 'Cut scope down to one testable revenue loop, align Figma screens on desktop/mobile, and lock database architecture.',
    },
    {
      label: 'Weeks 3–4',
      title: 'Core workflow & staging preview',
      body: 'Ship authentication, primary user loop, admin oversight table, and live staging links you can click every few days.',
    },
    {
      label: 'Week 5',
      title: 'QA, edge states & telemetry',
      body: 'Test empty states, mobile viewports, validation errors, SEO basics, and core conversion events across real scenarios.',
    },
    {
      label: 'Week 6',
      title: 'Production launch & V2 roadmap',
      body: 'Deploy live on your domain, verify backups, hand over full documentation, and prioritize V2 items driven by early users.',
    },
  ],
  costDrivers: {
    title: 'What drives startup MVP cost & timeline',
    status: 'Fixed-scope clarity',
    steps: [
      { label: '01 · Surface', title: 'Web vs mobile V1', meta: 'Single browser platform ships leanest' },
      { label: '02 · Actors', title: 'One side vs marketplace', meta: 'Buyer + seller dashboards double screens' },
      { label: '03 · Sync', title: 'Third-party APIs', meta: 'Payments, maps, calendars, LLM providers' },
      { label: '04 · Polish', title: 'Interactive Figma phase', meta: 'Saves engineering rework mid-build' },
    ],
  },
  processSummary: [
    'Challenge every feature on the wish list to isolate one clear user outcome.',
    'Validate the primary journey visually in clickable prototypes before heavy engineering.',
    'Build the core V1 loop with solid database design and automated staging builds.',
    'Launch cleanly to first users, track real behavior, and iterate without rewriting.',
  ],
  proofPillarId: 'crm-mobile',
  proofScreens: ['storefront', 'special-events-quiz'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['product-design', 'web-application-development', 'mobile-app-development', 'custom-software-development'],
  relatedPostSlugs: [
    'what-is-an-mvp-and-how-do-you-build-one',
    'design-systems-for-startups-when-to-build-one',
    'how-to-choose-a-software-development-company-checklist',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much does it cost to build a startup MVP?',
      answer:
        'Every MVP is tailored to your core loop, user roles, and integrations under a written fixed project quote before work begins—zero hourly billing—with optional post-launch work on a monthly contract. Explore our [pricing policy](/pricing) and [cost breakdown post](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      question: 'Can a 6-week MVP actually launch ready for real users?',
      // CONFIRM: Confirm 6-week timeline holds for single-workflow web MVPs vs multi-platform builds.
      answer:
        'Yes, when V1 focuses strictly on the single workflow that tests demand rather than secondary settings or multi-platform apps. Larger multi-role or iOS+Android builds are broken into sequenced fixed milestones.',
    },
    {
      question: 'Do you accept equity-only or deferred payment for MVPs?',
      // CONFIRM: Confirm commercial payment policy (fixed milestone cash fee vs equity/deferred arrangements).
      answer:
        'Our standard model is a written fixed project quote tailored to scope and paid per milestone—never hourly billing—so you keep full ownership of your code. Ask us about your situation during scoping.',
    },
    {
      question: 'Will we have to rewrite the codebase once we get users or funding?',
      // CONFIRM: Confirm architectural approach for MVPs so founders know what scales vs what is deferred.
      answer:
        'No. We save time by trimming feature count, never by sacrificing relational database integrity, authentication boundaries, or TypeScript maintainability.',
    },
    {
      question: 'Do you sign an NDA before reviewing our pitch deck?',
      answer:
        'Yes. Mention your NDA preference when submitting your brief on our [contact page](/contact) and we will execute mutual confidentiality before deep technical review.',
    },
    {
      question: 'Is the MVP strong enough for investor demos and live beta testing?',
      answer:
        'Yes. You get a clickable prototype early for initial conversations, followed by a production-deployed URL you can demo live and onboard early customers onto safely.',
    },
    {
      question: 'What if I am a non-technical founder with only rough notes?',
      answer:
        'That is a common starting point. We turn notes into clear user flows, clickable Figma screens, and plain-English milestone deliverables before engineering begins.',
    },
    {
      question: 'How do updates work after launch once early feedback arrives?',
      answer:
        'You can pause cleanly with complete source ownership, hire an internal team onto the repo, or move to a predictable [monthly contract](/pricing) for steady iteration.',
    },
  ],
  published: true,
};
