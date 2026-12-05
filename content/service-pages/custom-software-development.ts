import type { ServiceItem } from '../types';

export const customSoftwareDevelopmentService: ServiceItem = {
  slug: 'custom-software-development',
  title: 'Custom software development',
  h1: 'Custom business software that works the way you do.',
  seoTitle: 'Custom Business Software Development | Projekts Vision',
  ogTitle: 'Custom Business Software Development — Fixed Quotes & Full Ownership',
  metaDescription:
    'Custom business software development for small business CRMs, ERPs, and integrations—fixed milestone quotes and 100% code ownership. Scope yours today.',
  primaryKeyword: 'custom business software development',
  secondaryKeywords: [
    'custom software development for small business',
    'custom software development agency',
    'custom CRM development',
    'custom software integration services',
    'b2b custom software development',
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
      label: 'PostgreSQL 16 Documentation — Transaction Isolation',
      url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
      claim: 'ACID transaction isolation protects concurrent financial balances, ledger writes, and status updates from race conditions.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Access checks must run on the server on every request using deny-by-default rules and row-level ownership checks.',
    },
    {
      label: 'SQLite Documentation — Write-Ahead Logging (WAL)',
      url: 'https://www.sqlite.org/wal.html',
      claim: 'Write-Ahead Logging supports fast concurrent reads alongside single-file writes on private VPS deployments.',
    },
  ],
  evidence: [
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing 5-macro / 15-Kanban stage CRM with 24h–168h SLA timers, 13-scenario / 103-page Proposal Studio PDF parity, and 68 clicks / 24,081 GSC impressions (as of Oct 11, 2026).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/telal.md',
      note: 'Telal Al-Bidaya v2 Python FastAPI + SQLite WAL property ERP with 12 API router groups, bilingual EN/AR RTL UI, 3-decimal OMR math, and 5% Oman VAT TaxInvoice ledger.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/contract-signing-wizard.webp',
      note: 'Glitz & Glamour Studio EN/ES contract wizard (7 section groups / 29 mobile steps across 31 clauses and 23 tap-to-initial checkpoints) and 266 clicks / 11,851 GSC impressions over 90 days (as of Dec 1, 2026).',
    },
  ],
  pricingModel: 'project',
  shortLine:
    'Custom business software, tailored CRMs, and connected systems built around how your team actually works.',
  tags: ['Internal portals', 'Integrations', 'Architecture'],
  preview: 'architecture',
  previewCaption:
    'Illustrative system map showing role checks, approval queues, and retry-safe sync.',
  workbenchH2: 'Custom business software built for daily work, not generic templates',
  painPointsHeading: '6 signs your team needs custom business software',
  whatWeBuildHeading: 'Custom software systems and CRM workflows we build',
  useCasesHeading: 'Real workflows solved with custom business software',
  heroScene: {
    src: '/services/custom-software-development.webp',
    alt: 'Two senior engineers planning custom software development schemas and role queues on dark studio monitors',
    contextLabel: 'Operations & ERP systems',
    caption: 'Built for real dispatch desks, approval queues, and strict role rules.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Systems Architect',
  proboTip: 'We lock database tables, role checks, and webhook retries before we draw UI screens.',
  contactScene: 'software',
  intro:
    'Custom business software gives small and growing companies owned CRMs, internal portals, and tool integrations when off-the-shelf apps or spreadsheets no longer fit. We build reliable systems on a written fixed project quote, and you own 100% of the code. Your staff stops copying rows across sheets, chats, and flat PDFs. Every job runs in one clear place.',
  painPoints: [
    {
      title: 'Core work lives in fragile sheets',
      detail:
        'Quotes, rent rows, and schedules sit in shared tabs where one stray edit stalls your desk.',
    },
    {
      title: 'Staff type the same client three times',
      detail:
        'Leads land in email, get pasted into a CRM, and get retyped into bills.',
    },
    {
      title: 'Per-seat fees punish team growth',
      detail:
        'Adding field crews raises SaaS bills fast. Check break-even in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      title: 'Role rules are all or nothing',
      detail:
        'Stock tools expose margins or client lists because basic tiers miss your real team rules.',
    },
    {
      title: 'Contracts still use flat PDF files',
      detail:
        'Chasing signatures and initials by chat slows down retainers and hides price splits.',
    },
    {
      title: 'Edits leave zero audit trail',
      detail:
        'When a stage, tax rate, or quote shifts, nobody can see who changed the row.',
    },
  ],
  whatWeBuild: [
    'Internal portals, dispatch boards, and multi-step staff approval queues.',
    'Custom CRMs for roofing estimates, staffing teams, security crews, and field work.',
    'Property ERPs with OMR math, 5% VAT tax bills, and owner payout ledgers.',
    'Two-way API and webhook workers linking billing, storage, email, and legacy tools.',
    'Guided EN/ES and EN/AR contract wizards, PDF engines, and clear audit logs.',
  ],
  deliverables: [
    'Written system plan, table diagrams, role charts, and API specs.',
    'Clean TypeScript and Python code in your own Git repo.',
    'Automated tests for price math, tax rules, and role guards.',
    'Tested import scripts matching row counts from your old sheets.',
    'Server runbooks, backup checks, and recorded staff guides.',
  ],
  useCases: [
    {
      title: '5-macro / 15-stage roofing CRM',
      body:
        'Inspectors and office staff share one job board. Built-in 24h to 168h SLA timers flag late leads, and Proposal Studio builds clean Letter PDFs.',
      example:
        'Shipped proof: [Rise Up Roofing & Construction](/case-studies/rise-up-construction) (riseuprac.com) runs a FastAPI, PostgreSQL 16, and React 19 [roofing and construction CRM](/solutions/roofing-construction-crm) with 53 granular RBAC permissions, Proposal Studio passing 13 PDF QA checks (103 pages), and 68 clicks across 24,081 Search Console impressions (as of Oct 11, 2026).',
    },
    {
      title: 'Property ERP & 5% VAT ledger',
      body:
        'Managers add whole apartment blocks at once and track 14-day late rent states. They issue 5% VAT tax bills, split owner fees, and print signed contracts.',
      example:
        'Shipped proof: [Telal Al-Bidaya](/case-studies/telal-al-bidaya) in Muscat runs a v2 [property management ERP](/solutions/property-management-erp) on Python FastAPI and SQLite WAL with English and Arabic RTL views, 3-decimal OMR baisa math, and Puppeteer PDF contracts.',
    },
    {
      title: 'Guided EN/ES contract wizard',
      body:
        'Event teams swap flat PDF attachments for a clear mobile signing flow. The server computes 50% retainers, checks clause initials, and saves locked PDFs.',
      example:
        'Shipped proof: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA runs an EN/ES [contract signing wizard](/solutions/bilingual-contract-signing) with 7 section groups (29 mobile steps) across 31 clauses and 23 tap-to-initial marks, plus 266 clicks and 11,851 search impressions over 90 days (as of Dec 1, 2026).',
    },
    {
      title: 'Security quote & guard dispatch CRM',
      body:
        'Coordinators route corporate security requests, log site risk notes, and track guard rosters next to fast [web portals](/services/web-application-development).',
      example:
        'Shipped proof: Himalaya Security Services (himalayasecurity.com) runs a corporate lead and [security workforce dispatch](/solutions/security-workforce-dispatch) system across Pakistan.',
    },
  ],
  comparison: {
    title: 'Custom software vs SaaS, low-code, and API bridges',
    intro:
      'We tell you plainly when an existing tool is the smarter buy. Use this table to compare all four options.',
    columns: ['Factor', 'Off-the-shelf SaaS', 'Low-code tools', 'API sync bridge', 'Custom software'],
    rows: [
      ['24-month cost', 'Low start, then seat fees climb.', 'Fast start, then tier caps bite.', 'Fixed quote to link tools you keep.', 'Fixed quote up front; zero seat fees.'],
      ['Code control', 'Vendor owns tables and exports.', 'Locked to vendor runtime.', 'You own sync code; apps stay SaaS.', 'You own 100% of code and tables.'],
      ['Rule fit', 'Staff bends work to stock forms.', 'Fits simple lists; breaks on complex math.', 'Syncs rows when both APIs allow it.', 'Built 1:1 around your rules and roles.'],
      ['Best fit', 'Email, payroll, or basic books.', 'Short internal tests with low risk.', 'Two good SaaS apps lacking sync.', 'Core work where speed or IP wins.'],
    ],
  },
  bodySections: [
    {
      id: 'small-business-crm-integrations',
      h2: 'Custom software for small businesses, CRMs, and tool integrations',
      paragraphs: [
        'Small and growing teams rarely need an oversized enterprise suite. They need custom business software that replaces manual quote sheets, tracks every client follow-up in one [custom CRM](/solutions/spreadsheet-to-custom-crm), and connects billing, calendar, and messaging tools cleanly.',
        'Whether you are connecting an existing accounting app or replacing three overlapping per-seat tools, we scope Phase 1 around the daily bottlenecks costing your staff the most hours.',
      ],
    },
    {
      id: 'architecture-migration-integrations',
      h2: 'Custom software tables, data moves, and safe API sync',
      paragraphs: [
        'Good business software keeps core rules on the server. Web and phone views call a typed API that checks [OWASP access rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) on every request. Balances, retainers, and counts commit inside [PostgreSQL ACID transactions](https://www.postgresql.org/docs/current/transaction-iso.html), while single-office ERPs like Telal Al-Bidaya v2 run [SQLite Write-Ahead Logging (WAL)](https://www.sqlite.org/wal.html) on a private Linux VPS.',
        'Following our [spreadsheet-to-custom-CRM steps](/solutions/spreadsheet-to-custom-crm), we clean bad dates, merge duplicate contacts, and match staging row counts against your books before cutover. Links to Stripe, S3, email, or [AI workflow automation](/services/ai-automation) use retry-safe webhook keys so network hiccups never bill twice.',
      ],
    },
    {
      id: 'pricing-ownership-leadership',
      h2: 'Custom software pricing, code ownership, and senior leads',
      paragraphs: [
        'Every build starts with a written fixed quote tied to clear milestones—never hourly billing. Read our [custom software cost guide](/blog/how-much-does-custom-software-development-cost) and compare [fixed quotes and monthly care plans](/pricing) before you commit.',
        'At final payment, your company owns 100% of the Git repo, tables, and server docs. **Zeeshan Khan** and **Umar Farooq** lead every build directly; meet them on our [team page](/about) or use our [15-point software buyer checklist](/blog/how-to-choose-a-software-development-company-checklist).',
      ],
    },
    {
      id: 'fit-limits-acceptance',
      h2: 'When custom software fits, real limits, and launch checks',
      paragraphs: [
        'Pick a custom build when your price math, tax laws, or role rules break stock SaaS apps, and check our [24-month custom vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide). Name a clear owner for cloud hosting, backups, and API keys; if a stock tool already fits well, keep it.',
        'Before handover, we verify four live staging checks with your lead: one full job from intake to bill, two restricted staff roles, a void or error case, and a reconciled sheet import.',
      ],
    },
    {
      id: 'sources',
      h2: 'Sources',
      paragraphs: [
        '1. [PostgreSQL 16 Docs — Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) for safe balance writes.',
        '2. [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) for server role checks.',
        '3. [SQLite Docs — Write-Ahead Logging](https://www.sqlite.org/wal.html) for single-node ERP reads and writes.',
      ],
    },
  ],
  stack: [
    {
      name: 'Python & FastAPI',
      why: 'Runs strict data checks, SLA timers, VAT math, PDF output, and background task queues.',
    },
    {
      name: 'Next.js, React 19 & TypeScript',
      why: 'Powers fast staff desks, Kanban boards, RTL/LTR views, and shared form checks.',
    },
    {
      name: 'Node.js APIs & webhooks',
      why: 'Handles payment events, Resend emails, and external sync with safe retry keys.',
    },
    {
      name: 'PostgreSQL, SQLite WAL & S3',
      why: 'Pairs strict table keys with private MinIO or S3 storage for signed PDFs and photos.',
    },
  ],
  timeline: [
    {
      label: 'Phase 01',
      title: 'Audit & fixed quote',
      body: 'We check your sheets, PDFs, and roles, then sign a written milestone quote.',
    },
    {
      label: 'Phase 02',
      title: 'Tables & wireframes',
      body: 'We lock SQL tables, role rules, API shapes, and screen flows with your lead.',
    },
    {
      label: 'Phase 03',
      title: 'Staging builds',
      body: 'Your staff tests working slices on a private staging link at each milestone.',
    },
    {
      label: 'Phase 04',
      title: 'Data move & go-live',
      body: 'We verify imported rows, check backups, train admins, and hand over the repo.',
    },
  ],
  costDrivers: {
    title: 'Four factors that shape custom software cost',
    status: 'Written quote drivers',
    steps: [
      {
        code: '01',
        title: 'Price & state rules',
        detail: 'Approvals, SLA timers, VAT math, and soft-cancel logs.',
      },
      {
        code: '02',
        title: 'API sync links',
        detail: 'Two-way webhooks, payment rails, email tools, and retry queues.',
      },
      {
        code: '03',
        title: 'Roles & languages',
        detail: 'Field, office, and client views, plus EN/ES or EN/AR RTL screens.',
      },
      {
        code: '04',
        title: 'Old data cleanup',
        detail: 'Merging messy spreadsheet tabs into clean database tables.',
      },
    ],
  },
  processSummary: [
    'Review your sheets, PDFs, and handoffs to lock a written fixed quote.',
    'Model clean tables, role rules, and retry queues before building UI.',
    'Ship working slices to staging so your staff tests real tasks early.',
    'Verify imported rows, check backups, and hand over 100% repo control.',
  ],
  proofPillarId: 'contract-wizard',
  proofScreens: ['telal-dashboard-rent-collection', 'riseup-crm-pipeline-kanban'],
  portfolioIds: ['rise-up-construction', 'telal-al-bidaya', 'himalaya-security'],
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
        'Each build is priced on a written fixed quote before work starts—never hourly. Read our [software cost guide](/blog/how-much-does-custom-software-development-cost) and check our [fixed quotes and monthly plans](/pricing).',
    },
    {
      question: 'When does custom software beat off-the-shelf SaaS?',
      answer:
        'Custom wins when stock tools force double entry, lack strict role rules, or charge seat fees that pass your build cost in two years. If SaaS fits well, we tell you up front.',
    },
    {
      question: 'Can you link new software to tools we already run?',
      answer:
        'Yes. Any billing app, calendar, payment rail, or database with an API, webhook, or clean CSV feed can sync with retry logs.',
    },
    {
      question: 'How long does a custom build take to launch?',
      answer:
        'Focused workflow tools ship in a few milestone weeks, while multi-role CRMs and ERPs launch in clear phases so staff use Phase 1 early.',
    },
    {
      question: 'Who owns the code and database after final payment?',
      answer:
        'Your company owns 100% of the Git repo, database tables, and runbooks upon final payment, with zero license fees owed to us.',
    },
    {
      question: 'Do you sign an NDA and how do you protect private data?',
      answer:
        'Yes. Request a mutual NDA on our [project contact page](/contact?service=custom-software-development). Every app ships with hashed logins, httpOnly cookies, CSRF checks, and server role guards.',
    },
  ],
  published: true,
};
