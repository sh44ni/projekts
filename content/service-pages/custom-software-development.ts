import type { ServiceItem } from '../types';

export const customSoftwareDevelopmentService: ServiceItem = {
  slug: 'custom-software-development',
  title: 'Custom software development',
  h1: 'Custom software development',
  seoTitle: 'Custom Software Development Company | Projekts Vision',
  metaDescription:
    'Custom software development company building internal portals, custom CRMs, and ERP integrations around your workflows with full IP ownership.',
  pricingModel: 'project',
  shortLine:
    'Internal portals, operations platforms and two-way integrations built around how your team actually works.',
  tags: ['Internal portals', 'Integrations', 'Architecture'],
  preview: 'architecture',
  previewCaption:
    'Engineered around strict database schemas, approval queues, and auditable third-party sync.',
  workbenchH2: 'Engineered around real operations, not generic templates',
  painPointsHeading: '6 signs your team has outgrown off-the-shelf SaaS tools',
  whatWeBuildHeading: 'Custom software systems we engineer',
  useCasesHeading: 'Production business systems built around real operations',
  heroScene: {
    src: '/services/custom-software-development.webp',
    alt: 'Two senior software engineers reviewing operations architecture beside dark workstation monitors in an industrial studio',
    contextLabel: 'Operations & ERP command systems',
    caption: 'Engineered around real dispatch desks, approval queues, and multi-system permissions.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Systems Architect',
  proboTip: 'We lock database schemas, role boundaries, and two-way webhook retry rules before writing UI code.',
  contactScene: 'software',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-11-27',
  intro:
    'Off-the-shelf SaaS works until your staff spends half their week copying numbers between spreadsheets, PDF agreements, and disconnected tools. As a custom software development company, we design and build internal operations platforms, custom CRMs, and two-way integrations tailored to how your business runs—scoped under a written fixed project quote with full source ownership and zero hourly billing.',
  painPoints: [
    {
      title: 'Critical processes run in fragile spreadsheets',
      detail:
        'Estimating, scheduling, lease ledgers, or approvals live in shared sheets where one broken formula or overwritten cell halts the team.',
    },
    {
      title: 'Staff re-enter the same customer data three times',
      detail:
        'Intake leads arrive in email, get copied into a CRM, then typed again into contracts or billing because existing SaaS apps refuse to sync cleanly.',
    },
    {
      title: 'Per-seat SaaS costs punish headcount growth',
      detail:
        'Adding seasonal field reps, dispatchers, or external partners multiplies monthly software bills for features you barely touch.',
    },
    {
      title: 'Permissions are all-or-nothing',
      detail:
        'Generic tools expose sensitive margins, customer phone numbers, or admin billing settings because role rules cannot match your real approval chain.',
    },
    {
      title: 'Bilingual or custom legal workflows rely on manual PDFs',
      detail:
        'Printing, scanning, and chasing initials over messaging apps creates delays and unsigned clauses when terms differ by service package.',
    },
    {
      title: 'Zero reliable audit trail across changes',
      detail:
        'When a status, price, or agreement changes mid-job, nobody can see who updated the record, when it happened, or what was triggered downstream.',
    },
  ],
  whatWeBuild: [
    'Internal operations portals, back-office tools, and multi-stage approval queues',
    'Custom CRM platforms for construction inspections, property management, staffing, and dispatch',
    'Two-way API and webhook integrations synchronizing databases, billing, inventory, and legacy systems',
    'Structured agreement builders, PDF generators, and audit-ready PostgreSQL record ledgers',
  ],
  // CONFIRM: Confirm standard deliverables handed over at the end of custom software engagements.
  deliverables: [
    'System architecture notes, relational data model diagrams, and endpoint contracts',
    'Clean application source code committed directly to your organization repository',
    'Automated validation and test coverage around financial calculations and state transitions',
    'Environment runbooks, staging verification, and operational handover for your staff',
  ],
  useCases: [
    {
      title: 'Inspection-to-estimate construction CRM',
      body:
        'Field inspectors, estimators, and office managers work from one structured pipeline—capturing roof and site details on mobile without losing revisions between quote drafts.',
      example:
        'Example shipped: Rise Up Roofing & Construction (riseuprac.com) operations CRM paired with regional search visibility in California.',
    },
    {
      title: 'Multi-unit property management ERP & ledger',
      body:
        'Lease tracking, tenant communication logs, billing schedules, and maintenance tickets live inside one governed database tailored to multi-building portfolios.',
      example:
        'Example shipped: Telal Al-Bidaya (Sultanate of Oman) multi-unit property management ERP and lease billing platform.',
    },
    {
      title: 'Bilingual interactive contract signing wizard',
      body:
        'Replaced manual PDF attachments with a 10-phase EN/ES mobile signing workflow that calculates 50% retainers, collects 23 tap-to-initial confirmations, and archives immutable PDFs.',
      example:
        'Example shipped: [Glitz & Glamour Studio Contract Wizard](/case-studies/glitz-and-glamour-studio) stored directly inside MinIO object storage.',
    },
    {
      title: 'Security dispatch & workforce operations hub',
      body:
        'Unified guard deployment schedules, client account directories, and inbound lead dispatch alongside structured [web portal workflows](/services/web-application-development).',
      example:
        'Example shipped: Himalaya Security Services (himalayasecurity.com) dispatch CRM and national acquisition hub.',
    },
  ],
  comparison: {
    title: 'Build vs buy vs integrate: choosing the right path',
    intro:
      'We tell clients plainly when buying off-the-shelf software is smarter. Use this matrix to decide when custom code earns back its investment.',
    columns: ['Factor', 'Off-the-shelf SaaS', 'Low-code / No-code', 'Integration layer', 'Custom software'],
    rows: [
      ['Cost curve', 'Low upfront; per-seat fees rise every year', 'Fast start; platform limits force workarounds later', 'Targeted fixed build connecting existing tools', 'Fixed project quote up front; zero per-seat fees to us'],
      ['Code & data ownership', 'Vendor-hosted; limited export schemas', 'Tied to platform runtime and pricing tiers', 'You own middleware; source apps stay SaaS', 'Full IP, database schema, and repo ownership'],
      ['Workflow fit', 'Team adapts habits to generic templates', 'Covers simple CRUD; struggles on complex rules', 'Synchronizes two or more existing systems cleanly', 'Built 1:1 around approvals, math, and permissions'],
      ['Best fit', 'Commodity accounting, email, or payroll', 'Quick internal experiments with low risk', 'When core SaaS tools work well except manual sync', 'When operational speed or proprietary IP is your edge'],
    ],
  },
  bodySections: [
    {
      id: 'architecture-and-integrations',
      h2: 'Architecture we deliver & systems we integrate safely',
      paragraphs: [
        'Reliable custom software follows clear separation of concerns: **Client & Staff Portal** -> **Authenticated API & Validation Layer** -> **Workflow & Pricing Engine** -> **External Sync Queue (webhooks/retries)** -> **PostgreSQL & Object Storage**. Keeping business math and permission checks on the server ensures desktop browsers, mobile clients, and [AI workflow automations](/services/ai-automation) all obey one set of rules.',
        // CONFIRM: Confirm specific named third-party ERP/CRM connectors completed across client engagements.
        'If an existing accounting tool, calendar, payment processor, messaging gateway, or ERP exposes a REST API, GraphQL endpoint, webhook, or structured CSV/database feed, we build idempotent sync adapters with retry queues and human-readable error logs—never silent failures.',
      ],
    },
    {
      id: 'pricing-and-senior-team',
      h2: 'How custom software is priced & who leads your build',
      paragraphs: [
        // CONFIRM: Confirm standard post-launch warranty period on fixed-scope software builds.
        'We scope every custom software build under a **written fixed project quote** tied to clear milestones before a single line of production code is written—never billed by the hour. Once launched, optional bug-fix care or ongoing feature work runs on a clear [monthly contract](/pricing), or you can transition cleanly to your internal engineers.',
        'You work directly with senior builders rather than account managers: **Zeeshan Khan** (Founder & Head of Operations, Python, Next.js & PostgreSQL architecture) and **Umar Farooq** (Co-Founder & CEO Pakistan, Node.js, distributed APIs & custom CRM systems) oversee architecture, code quality, and production handover across every timezone we serve. Read more about our [leadership team and regional hubs](/about).',
      ],
    },
  ],
  stack: [
    {
      name: 'Python services & background workers',
      why: 'Ideal for document processing, billing rules, scheduled ERP reconciliations, and data transformation jobs.',
    },
    {
      name: 'Next.js, React & TypeScript',
      why: 'Clean internal back-office consoles, customer self-service views, and strict payload validation from form to database.',
    },
    {
      name: 'Node.js APIs & webhook queues',
      why: 'Handles real-time booking updates, idempotent external webhooks, and payment state changes predictably.',
    },
    {
      name: 'PostgreSQL & transactional ledgers',
      why: 'ACID transactions protect financial balances, loyalty stamp crediting, and multi-user status transitions from race conditions.',
    },
  ],
  timeline: [
    {
      label: 'Phase 01',
      title: 'Workflow audit & fixed proposal',
      body: 'Shadow your current spreadsheets, permissions, and failure cases to lock a written milestone scope before coding.',
    },
    {
      label: 'Phase 02',
      title: 'Schema & integration design',
      body: 'Finalize database entities, role access matrices, API integration contracts, and UI wireframes with your operations lead.',
    },
    {
      label: 'Phase 03',
      title: 'Milestone staging builds',
      body: 'Deliver tested working slices on staging so staff validate real workflows early instead of waiting until final delivery.',
    },
    {
      label: 'Phase 04',
      title: 'Data migration & staff rollout',
      body: 'Cleanly import active records, verify edge cases, deploy production backups, and train administrators with runbooks.',
    },
  ],
  costDrivers: {
    title: 'Four factors that shape custom software cost',
    status: 'Written quote drivers',
    steps: [
      { label: '01 · Rules', title: 'Business & pricing logic', meta: 'Retainers, state machines, audit requirements' },
      { label: '02 · Sync', title: 'External integrations', meta: 'Two-way webhooks, payment or ERP bridges' },
      { label: '03 · Roles', title: 'Permissions & portals', meta: 'Staff, inspectors, customers, multi-branch access' },
      { label: '04 · Data', title: 'Legacy cleanup & migration', meta: 'Normalizing messy spreadsheets into clean tables' },
    ],
  },
  processSummary: [
    'Audit existing spreadsheets, tools, and manual handoffs to lock an unambiguous scope.',
    'Model database schemas, user roles, and external integration retries before writing UI.',
    'Ship testable software milestones in regular staging reviews with direct engineering feedback.',
    'Migrate live records cleanly, train operators, and hand over full repository ownership.',
  ],
  proofPillarId: 'contract-wizard',
  proofScreens: ['contract-signing-wizard', 'booking-pipeline'],
  portfolioIds: ['rise-up-construction', 'telal-al-bidaya'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['web-application-development', 'ai-automation', 'mvp-development', 'product-design'],
  relatedPostSlugs: [
    'how-much-does-custom-software-development-cost',
    'custom-software-vs-off-the-shelf-saas-tco-guide',
    'how-to-choose-a-software-development-company-checklist',
    'ai-workflow-automation-human-in-the-loop-guardrails',
  ],
  faqs: [
    {
      question: 'How much does custom software development cost?',
      answer:
        'Every project is scoped to your workflow rules, permissions, and integrations and delivered under a written fixed project quote up front—never hourly rates—with optional post-launch care on a monthly contract. Review our [software cost guide](/blog/how-much-does-custom-software-development-cost) and [pricing page](/pricing).',
    },
    {
      question: 'When does custom software make more sense than off-the-shelf SaaS?',
      answer:
        'Custom software pays off when your workflow is your competitive edge, when per-seat licensing rises faster than team margin, or when staff waste hours bridging disconnected tools by hand. We will advise you honestly during discovery if configuring an existing SaaS tool is cheaper.',
    },
    {
      question: 'Can you integrate with legacy tools or software we already use?',
      // CONFIRM: Confirm scope of third-party API/webhook/database integration capabilities.
      answer:
        'Yes. Any system with an API, webhook, database access, or structured file export can be synchronized cleanly with validation checks, idempotency keys, and retry logs.',
    },
    {
      question: 'How long does a typical custom software build take?',
      answer:
        'Targeted internal tools and workflow portals ship in focused multi-week milestones, while multi-module CRMs and ERPs roll out in phased releases so your team sees usable software early rather than waiting months.',
    },
    {
      question: 'How do you migrate existing customer data and spreadsheets?',
      answer:
        'We inspect your legacy exports, write repeatable migration scripts that flag malformed or duplicate rows, validate totals against test imports on staging, and cut over cleanly during a scheduled window.',
    },
    {
      question: 'Who owns the source code once the system is delivered?',
      // CONFIRM: Confirm IP assignment terms upon final payment in your client contract.
      answer:
        'Upon final payment under our standard agreement, your company owns 100% of the custom repository, database schemas, and architecture documentation with zero ongoing license fees to Projekts Vision.',
    },
    {
      question: 'Can you sign an NDA and how do you handle system security?',
      answer:
        'Yes—mutual NDAs are available on request via our [contact page](/contact) before sharing internal schemas or proprietary workflows. Systems ship with hashed credentials, server-side authorization checks, and least-privilege secrets.',
    },
    {
      question: 'What happens after launch if we need changes or maintenance?',
      answer:
        'After fixed-project handover, you can either maintain the documented repo in-house or add a predictable [monthly contract](/pricing) for security patching, integration monitoring, and new feature milestones.',
    },
  ],
  published: true,
};
