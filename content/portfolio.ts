import type { BuyerGoalId, LeaderProfile } from './types';
import { assertSeoFields } from './validate';

export type { LeaderProfile };
export const FOUNDED_YEAR = 2021;

export interface OperatingHub {
  region: string;
  summary: string;
}

export const OPERATING_HUBS: OperatingHub[] = [
  {
    region: 'Americas',
    summary:
      'Client strategy, custom web and mobile builds, field CRMs, and local SEO across the Americas.',
  },
  {
    region: 'Sultanate of Oman',
    summary:
      'Bilingual property ERPs, retail stores, staffing portals, and visa workflows built in Oman since 2021.',
  },
  {
    region: 'Pakistan',
    summary:
      'Core Python, Node.js, Next.js, and PostgreSQL engineering hub plus national search and AI labs.',
  },
];

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'zeeshan-khan',
    code: '01',
    hub: 'Global Operations',
    name: 'Zeeshan Khan',
    role: 'Founder & Head of Operations',
    specialty: 'Full-Stack Architecture · Python, Next.js & PostgreSQL',
    stack: ['Python', 'Next.js', 'PostgreSQL', 'System Architecture'],
    bio: 'Leads global delivery, Python and Next.js architecture, and SQL data models from scope to handover.',
    photo: undefined, // BLOCKED-OWNER: real portrait pending owner upload
    yearsExperience: undefined, // BLOCKED-OWNER: individual career start year pending owner confirmation; founded Projekts Vision in 2021
    sameAs: [], // BLOCKED-OWNER: verified LinkedIn / GitHub profile URLs pending owner confirmation
    longBio:
      'Zeeshan Khan co-founded Projekts Vision in 2021 and serves as Founder and Head of Operations. He leads full-stack design, SQL data models, and global delivery across the Americas, Oman, and Pakistan. You speak with him directly when planning Python, Next.js, and PostgreSQL apps.\n\nBefore your build starts, Zeeshan maps user roles, database tables, and edge cases into a written fixed scope. For Glitz & Glamour Studio in San Marcos, he designed the Next.js 16 and PostgreSQL booking core. That system fires automatic Apple PassKit APNs and Google Wallet updates. It also runs a 29-step bilingual contract wizard on phones. For Rise Up Roofing in California, he shaped the Python FastAPI, PostgreSQL 16, and Redis 7 backend. It runs a 15-stage Kanban CRM, SLA timers, and Playwright Letter PDF proposals.\n\nIn Oman, Zeeshan guided the v2 rebuild of Telal Al-Bidaya on FastAPI and SQLite WAL. That internal property ERP handles English and Arabic RTL screens, 3-decimal OMR rent ledgers, and 5% VAT tax invoices. Across every release, he checks schema keys, access rules, and staging builds. At final sign-off, he hands over every Git repo and cloud key so your team owns 100% of the code.',
    credentials: [
      'Co-founded Projekts Vision in 2021 and leads engineering operations across the Americas, Oman, and Pakistan.',
      'Architected the Next.js 16.1.1, PostgreSQL, Apple PassKit APNs, Google Wallet RS256, and 29-step EN/ES contract platform for Glitz & Glamour Studio.',
      'Designed the Python FastAPI 0.115.6, PostgreSQL 16, Redis 7, and 15-stage CRM + Playwright Letter PDF Proposal Studio architecture for Rise Up Roofing.',
      'Led the FastAPI and SQLite WAL v2 property ERP for Telal Al-Bidaya in Muscat with EN/AR RTL views, 3-decimal OMR ledgers, and 5% VAT tax invoices.',
      'Reviews database constraints, deployment boundaries, and 100% source repository and signing-key transfer on client releases.',
    ],
    seoTitle: 'Zeeshan Khan — Founder & Architect | Projekts Vision',
    ogTitle: 'Zeeshan Khan — Founder & Head of Operations at Projekts Vision',
    metaDescription:
      'Meet Zeeshan Khan, Founder & Head of Operations at Projekts Vision since 2021: Python, Next.js, and PostgreSQL architect. View shipped builds & guides.',
    primaryKeyword: 'Zeeshan Khan',
    secondaryKeywords: [
      'Projekts Vision founder',
      'Next.js and Python software architect',
      'Apple and Google Wallet loyalty engineer',
      'PostgreSQL and FastAPI systems lead',
    ],
    searchIntent: 'informational',
    author: 'zeeshan-khan',
    reviewedBy: 'umar-farooq',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'Next.js App Router Documentation',
        url: 'https://nextjs.org/docs/app',
        claim: 'React Server Components render HTML in document order for fast page loads and clean search indexing.',
      },
      {
        label: 'Apple Developer — Wallet & PassKit Documentation',
        url: 'https://developer.apple.com/documentation/walletpasses',
        claim: 'Apple PassKit signs .pkpass files and pushes silent pass updates to iOS devices over APNs.',
      },
      {
        label: 'FastAPI Official Documentation',
        url: 'https://fastapi.tiangolo.com/',
        claim: 'Typed Python endpoints and Pydantic schemas validate request and response contracts at API boundaries.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/portfolio.ts',
        note: 'Verified role as Founder & Head of Operations at Projekts Vision since 2021 across Global Operations.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Shipped Glitz & Glamour Studio platform on Next.js 16.1.1, PostgreSQL, Apple PassKit APNs, Google Wallet RS256, and 7-stage (29-step) EN/ES contracts.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/telal.md',
        note: 'Shipped Telal Al-Bidaya v2 bilingual EN/AR RTL property ERP on FastAPI, SQLite WAL, 3-decimal OMR ledgers, and 5% Oman VAT tax invoices.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/team-zeeshan-khan-focus.svg',
        note: 'Full-stack architecture and four-gate engineering handover diagram for Zeeshan Khan.',
      },
    ],
    glyph: 'ops',
  },
  {
    id: 'christian-lavalle',
    code: '02',
    hub: 'Americas',
    name: 'Christian Lavalle',
    role: 'CEO USA',
    specialty: 'Client Strategy & Scoping Across the Americas',
    stack: ['Americas Strategy', 'Fixed Scoping', 'Client Partnerships', 'Milestone Reviews'],
    bio: 'Directs client partnerships, fixed-quote scoping, and milestone reviews for teams across the Americas.',
    photo: undefined, // BLOCKED-OWNER: real portrait pending owner upload
    yearsExperience: undefined, // BLOCKED-OWNER: individual career start year pending owner confirmation
    sameAs: [], // BLOCKED-OWNER: verified LinkedIn profile URL pending owner confirmation
    longBio:
      'Christian Lavalle serves as CEO USA at Projekts Vision and leads client strategy across the Americas. He guides fixed-quote scoping, clear contract terms, and weekly milestone checks for startups and service teams. When you share a project brief, Christian turns rough notes into a written scope in one business day.\n\nMost software delays start with vague user roles, surprise vendor fees, or fuzzy sign-off rules. Christian stops scope drift early. He locks features, non-goals, role permissions, and test steps in writing before our engineers start coding. New builds run on fixed milestone quotes. Ongoing SEO, paid ads, and app care run on flat monthly plans with zero hourly billing.\n\nAcross the Americas, Christian led scoping and milestone reviews for Glitz & Glamour Studio in San Marcos, California. That build replaced monthly loyalty SaaS bills with owned booking, Wallet passes, and bilingual event contracts. He also guided scoping for Rise Up Roofing in California across its 15-stage CRM and AI Proposal Studio. At final payment, Christian checks that your team holds 100% custody of every Git repo, domain, Wallet key, and ad account.',
    credentials: [
      'Serves as CEO USA at Projekts Vision, leading client partnerships and commercial scoping across the Americas.',
      'Structures written fixed-price milestone quotes for new software builds and flat monthly plans for ongoing SEO, ads, and care.',
      'Coordinated Americas discovery, milestone staging reviews, and production sign-off for Glitz & Glamour Studio in San Marcos, CA.',
      'Guided multi-stage CRM, Proposal Studio, and 81-URL local search scoping for Rise Up Roofing & Construction in California, USA.',
      'Audits final client custody of Git repositories, Figma design files, Apple and Google Wallet credentials, and ad billing profiles.',
    ],
    seoTitle: 'Christian Lavalle — CEO USA | Projekts Vision',
    ogTitle: 'Christian Lavalle — CEO USA & Americas Lead at Projekts Vision',
    metaDescription:
      'Meet Christian Lavalle, CEO USA at Projekts Vision: Americas client strategy, 1-day fixed-quote scoping, and 100% IP handover. See shipped builds.',
    primaryKeyword: 'Christian Lavalle',
    secondaryKeywords: [
      'Projekts Vision CEO USA',
      'Americas custom software scoping',
      'fixed quote software delivery',
      'milestone acceptance governance',
    ],
    searchIntent: 'informational',
    author: 'christian-lavalle',
    reviewedBy: 'zeeshan-khan',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'OWASP Application Security Verification Standard (ASVS)',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        claim: 'Documenting user roles, session rules, and permission boundaries during scoping prevents access-control gaps.',
      },
      {
        label: 'W3C Web Content Accessibility Guidelines (WCAG) 2.2',
        url: 'https://www.w3.org/TR/WCAG22/',
        claim: 'Clear keyboard navigation, focus states, and form labels improve usability across public web workflows.',
      },
      {
        label: 'Apple Developer Program — Organization Membership',
        url: 'https://developer.apple.com/programs/',
        claim: 'Enrolling under the client organization keeps App Store Connect and Wallet pass signing keys in client hands.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/portfolio.ts',
        note: 'Verified role as CEO USA leading Americas strategy, fixed-quote scoping, and milestone governance at Projekts Vision.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Americas delivery for Glitz & Glamour Studio in San Marcos, CA (64/69 sitemap URLs indexed; 266 clicks and 11,851 impressions in 90d as of Dec 1, 2026).',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Americas scoping and rollout for Rise Up Roofing & Construction in California (5-macro / 15-Kanban stage CRM and 24,081 GSC impressions as of Oct 11, 2026).',
      },
      {
        type: 'diagram',
        ref: '/diagrams/team-christian-lavalle-focus.svg',
        note: 'Americas fixed-quote scoping, weekly staging review, and 100% IP transfer workflow led by Christian Lavalle.',
      },
    ],
    glyph: 'americas',
  },
  {
    id: 'umar-farooq',
    code: '03',
    hub: 'Pakistan Engineering Hub',
    name: 'Umar Farooq',
    role: 'Co-Founder & CEO Pakistan',
    specialty: 'Backend Systems · Node.js, PostgreSQL & Custom CRMs',
    stack: ['Node.js', 'PostgreSQL', 'REST APIs', 'CRM Engines'],
    bio: 'Runs our Pakistan hub and builds Node.js and PostgreSQL backends for portals, CRMs, and API sync.',
    photo: undefined, // BLOCKED-OWNER: real portrait pending owner upload
    yearsExperience: undefined, // BLOCKED-OWNER: individual career start year pending owner confirmation; co-founded Projekts Vision in 2021
    sameAs: [], // BLOCKED-OWNER: verified LinkedIn / GitHub profile URLs pending owner confirmation
    longBio:
      'Umar Farooq co-founded Projekts Vision in 2021 and serves as Co-Founder and CEO Pakistan. He runs our core build hub in Pakistan and writes Node.js, REST API, and PostgreSQL backends for CRMs and web portals. You work with Umar when moving messy sheets into clean SQL tables or linking web and mobile apps to one API.\n\nBusiness apps break when role checks live only in the browser or when retries write twice. Umar builds server-side role gates, foreign keys, audit logs, and safe webhook checks before launch. On multi-role CRMs like Rise Up Roofing, backend routes enforce 53 permissions across 17 resources. Those routes also track 24-hour to 168-hour stage timers. On Glitz & Glamour Studio, booking completion checks one stamp flag so desk retries never double-award points across web and Expo mobile screens.\n\nAcross Oman and Pakistan, Umar also backs server builds for staffing portals, retail orders, and guard dispatch CRMs. Recent live systems include Al Ghawali Manpower, Opulique Oman, and Himalaya Security. Before handover, he checks SQL migrations, API error paths, backups, and staging tests so your team can run the app with ease.',
    credentials: [
      'Co-founded Projekts Vision in 2021 and runs core backend builds from our Pakistan hub.',
      'Writes Node.js, REST API, and PostgreSQL apps for custom CRMs, client portals, and shared web and mobile backends.',
      'Checks server role rules and stage timers, including 53-rule CRM setups across 17 data keys.',
      'Builds one-run stamp and webhook guards so desk clicks and retries never write duplicate rows.',
      'Backs server builds across Oman and Pakistan for Al Ghawali Manpower, Opulique Oman, and Himalaya Security.',
    ],
    seoTitle: 'Umar Farooq — Co-Founder & Backend Lead | Projekts Vision',
    ogTitle: 'Umar Farooq — Co-Founder & CEO Pakistan at Projekts Vision',
    metaDescription:
      'Meet Umar Farooq, Co-Founder & CEO Pakistan at Projekts Vision since 2021: Node.js, PostgreSQL, and 53-rule RBAC CRM backends. View builds & reviews.',
    primaryKeyword: 'Umar Farooq',
    secondaryKeywords: [
      'Projekts Vision Co-Founder',
      'Node.js and PostgreSQL backend architect',
      'custom CRM and portal engineer',
      'Pakistan software engineering hub',
    ],
    searchIntent: 'informational',
    author: 'umar-farooq',
    reviewedBy: 'zeeshan-khan',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'PostgreSQL Current Documentation — Concurrency Control',
        url: 'https://www.postgresql.org/docs/current/mvcc.html',
        claim: 'Transactional isolation and relational constraints protect multi-user CRM and ledger integrity under concurrent writes.',
      },
      {
        label: 'OWASP Authorization Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
        claim: 'Every API route must enforce role and record ownership checks on the server rather than trusting client UI state.',
      },
      {
        label: 'Node.js Official API Documentation',
        url: 'https://nodejs.org/docs/latest/api/',
        claim: 'Structured async I/O, timeouts, and error boundaries keep REST APIs and background webhook workers predictable.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/portfolio.ts',
        note: 'Verified role as Co-Founder & CEO Pakistan since 2021, leading Node.js, PostgreSQL, REST API, and CRM engineering.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Granular RBAC (53 permissions across 17 resource keys) and 24h–168h stage SLA enforcement shipped in production CRM architecture.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Idempotent stampAwarded completion guard and shared backend API serving web and Expo React Native mobile clients.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/team-umar-farooq-focus.svg',
        note: 'Backend API, RBAC permission gate, PostgreSQL ledger, and idempotent webhook sync diagram for Umar Farooq.',
      },
    ],
    glyph: 'systems',
  },
  {
    id: 'bilal-ahmed',
    code: '04',
    hub: 'Search, Paid & AI Lab',
    name: 'Bilal Ahmed',
    role: 'SEO, Digital Marketing & AI Automations',
    specialty: 'Technical SEO, Google & Meta Ads & Guarded AI',
    stack: ['Technical SEO', 'Google & Meta Ads', 'AI Workflows', 'CRM Attribution'],
    bio: 'Leads technical SEO audits, server-tracked Google and Meta Ads, and AI workflows with staff review.',
    photo: undefined, // BLOCKED-OWNER: real portrait pending owner upload
    yearsExperience: undefined, // BLOCKED-OWNER: individual career start year pending owner confirmation
    sameAs: [], // BLOCKED-OWNER: verified LinkedIn profile URL pending owner confirmation
    longBio:
      "Bilal Ahmed leads our Search, Paid & AI Lab at Projekts Vision. Working with our team since our 2021 start, he runs technical SEO, Google and Meta Ads, and safe AI workflows. You work with Bilal when fixing Next.js indexing bugs, wiring server ad tracking, or adding AI chat to a live CRM.\n\nSearch growth stalls when pages hide text in client scripts, repeat titles, or ship thin copy. Bilal checks status codes, canonical tags, sitemaps, JSON-LD schema, and page speed right in the code. On Glitz & Glamour Studio, his SEO fixes lifted indexed pages from 7 of 45 in May 2026 to 64 of 69 as of Dec 1, 2026. Search Console also hit 266 clicks and 11,851 impressions over 90 days. On Rise Up Roofing, he built an 81-URL Next.js local sitemap that reached 24,081 impressions as of Oct 11, 2026.\n\nFor paid media and AI, Bilal wires Google Ads and Meta CAPI event matching inside ad accounts you own. He also designs safe AI tools like Glitz's Kitty 2.0 vision chat, using strict tool rules and one-click staff takeover.",
    credentials: [
      'Leads the Search, Paid & AI Lab at Projekts Vision across technical SEO, Google and Meta Ads, and guarded AI workflows.',
      'Executed technical and local SEO for Glitz & Glamour Studio: 64/69 sitemap URLs indexed, 80/80 single-H1 pass, and 11,851 GSC impressions in 90d (as of Dec 1, 2026).',
      'Structured the 81-URL Next.js local SEO architecture for Rise Up Roofing (68 clicks and 24,081 GSC impressions across Sep 5 – Oct 8, 2026 as of Oct 11, 2026).',
      'Implements Google Ads and Meta Conversions API (CAPI) browser-plus-server event deduplication linked to qualified CRM stages.',
      'Designs human-in-the-loop AI guardrails, typed tool definitions, and staff takeover controls such as Kitty 2.0 (4-photo vision + 10 tools + isTakenOver).',
    ],
    seoTitle: 'Bilal Ahmed — Technical SEO & AI Lead | Projekts Vision',
    ogTitle: 'Bilal Ahmed — Technical SEO, Ads & AI Lead at Projekts Vision',
    metaDescription:
      'Meet Bilal Ahmed, Technical SEO, Ads & AI Lead at Projekts Vision: 64/69 URLs indexed, Meta CAPI tracking, and guarded AI tools. Read his guides.',
    primaryKeyword: 'Bilal Ahmed',
    secondaryKeywords: [
      'Projekts Vision technical SEO lead',
      'Next.js SEO audit specialist',
      'Google Ads and Meta CAPI attribution',
      'human-in-the-loop AI workflow engineer',
    ],
    searchIntent: 'informational',
    author: 'bilal-ahmed',
    reviewedBy: 'zeeshan-khan',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Search Central — Creating Helpful, Reliable, People-First Content',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
        claim: 'Clean crawlability, accurate structured data, and first-hand production proof support sustainable organic visibility.',
      },
      {
        label: 'Meta for Developers — Conversions API Deduplication',
        url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events',
        claim: 'Matching event_name and event_id across browser Pixel and server CAPI calls prevents double-counted ad conversions.',
      },
      {
        label: 'OWASP AI Agent Security Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html',
        claim: 'Typed tool schemas, read/write separation, and human takeover gates prevent unsafe autonomous writes.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/portfolio.ts',
        note: 'Verified role leading Technical SEO, Google & Meta Ads, and AI Automations in the Search, Paid & AI Lab.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Glitz & Glamour Studio Dec 1, 2026 GSC metrics (266 clicks, 11,851 impressions in 90d; 64/69 indexed URLs) and Kitty 2.0 10-tool AI concierge.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing 81-URL Next.js local SEO sitemap and Oct 11, 2026 GSC export (68 clicks, 24,081 impressions across 34 days).',
      },
      {
        type: 'diagram',
        ref: '/diagrams/team-bilal-ahmed-focus.svg',
        note: 'Technical SEO indexing, server-side CAPI attribution, and guarded AI takeover workflow led by Bilal Ahmed.',
      },
    ],
    glyph: 'growth',
  },
];

export const LEADER_IDS = LEADERSHIP_TEAM.map((l) => l.id);

export function getLeadershipTeam(): LeaderProfile[] {
  for (const leader of LEADERSHIP_TEAM) {
    assertSeoFields('team', { slug: leader.id, ...leader }, LEADER_IDS);
  }
  return LEADERSHIP_TEAM;
}

export function getLeaderById(slug: string): LeaderProfile | undefined {
  const leader = LEADERSHIP_TEAM.find((item) => item.id === slug);
  if (leader) {
    assertSeoFields('team', { slug: leader.id, ...leader }, LEADER_IDS);
  }
  return leader;
}

export type PortfolioMockupKind =
  | 'construction'
  | 'property-erp'
  | 'manpower-crm'
  | 'security-ops'
  | 'travel-visa'
  | 'ecommerce-crm';

export interface PortfolioTelemetryKpi {
  label: string;
  value: string;
}

export interface UpcomingPortfolioProject {
  id: string;
  client: string;
  domain?: string;
  region: 'Americas' | 'Oman' | 'Pakistan';
  locationLabel: string;
  sector: string;
  clientLogoFile?: string;
  monogram: string;
  featuredOnHome: boolean;
  serviceParam: string;
  goals: BuyerGoalId[];
  mockupKind: PortfolioMockupKind;
  routeLabel: string;
  headline: string;
  summary: string;
  deliveredStack: string[];
  telemetryKpis: PortfolioTelemetryKpi[];
  pipelineStages: string[];
}

export const UPCOMING_PORTFOLIO_PROJECTS: UpcomingPortfolioProject[] = [
  {
    id: 'rise-up-construction',
    client: 'Rise Up Roofing & Construction',
    domain: 'riseuprac.com',
    region: 'Americas',
    locationLabel: 'California, USA',
    sector: 'Construction & Roofing',
    clientLogoFile: 'logo.svg',
    monogram: 'RU',
    featuredOnHome: true,
    serviceParam: 'custom-software-development',
    goals: ['work-smarter', 'grow-online'],
    mockupKind: 'construction',
    routeLabel: 'riseuprac.com · Enquiry-to-Job CRM + Proposal Studio + Local SEO',
    headline: 'Connecting customer enquiries, roofing estimates and job management in one system.',
    summary:
      'Roofing platform uniting an organized 15-stage enquiry-to-job CRM, Proposal Studio Letter PDFs, digital contracts, and 81 canonical URLs (68 clicks and 24,081 impressions as of Oct 11, 2026).',
    deliveredStack: ['15-Stage CRM', 'Proposal Studio', 'FastAPI & Next.js', 'Technical SEO'],
    telemetryKpis: [
      { label: 'CRM Pipeline', value: '5 Macro / 15 Stages' },
      { label: 'Proposals', value: 'AI + Letter PDF' },
      { label: 'GSC (Oct 11, 2026)', value: '68 Clicks / 24K Impr' },
    ],
    pipelineStages: ['Lead Gen & Call', 'Site Visit & Scope', 'Proposal Studio', 'Contract & Dispatch'],
  },
  {
    id: 'telal-al-bidaya',
    client: 'Telal Al-Bidaya',
    domain: undefined,
    region: 'Oman',
    locationLabel: 'Sultanate of Oman',
    sector: 'Property Management ERP',
    clientLogoFile: 'telalalbidaya.svg',
    monogram: 'TB',
    featuredOnHome: true,
    serviceParam: 'custom-software-development',
    goals: ['work-smarter', 'own-more-spend-less'],
    mockupKind: 'property-erp',
    routeLabel: 'Telal Al-Bidaya · Bilingual EN/AR Property ERP · Oman',
    headline: 'Bringing property contracts, rental records and invoicing into one business system.',
    summary:
      'Internal Muscat property ERP on FastAPI and SQLite WAL. It runs EN/AR RTL views, 3-decimal OMR rent ledgers, 5% Oman VAT tax invoices, and Puppeteer PDF contracts.',
    deliveredStack: ['EN/AR RTL ERP', 'SQLite WAL & FastAPI', '5% VAT TaxInvoice', 'Puppeteer PDF'],
    telemetryKpis: [
      { label: 'Database', value: 'SQLite WAL' },
      { label: 'Currency & Tax', value: '3-Dec OMR · 5% VAT' },
      { label: 'Contracts', value: 'EN/AR Puppeteer PDF' },
    ],
    pipelineStages: ['Building Registry', 'Lease & Rent State', 'EN/AR PDF Contracts', '5% VAT & Payouts'],
  },
  {
    id: 'al-ghawali-manpower',
    client: 'Al Ghawali Manpower Services',
    domain: 'alghawalimanpower.com',
    region: 'Oman',
    locationLabel: 'Muscat, Oman',
    sector: 'Housemaid & Staffing Agency',
    clientLogoFile: undefined,
    monogram: 'AG',
    featuredOnHome: true,
    serviceParam: 'web-application-development',
    goals: ['get-online', 'work-smarter'],
    mockupKind: 'manpower-crm',
    routeLabel: 'alghawalimanpower.com · Placement CRM + Search SEO',
    headline: 'Recruitment web portal, candidate placement CRM and bilingual search visibility in Muscat.',
    summary:
      'Staffing web portal pairing candidate vetting, sponsor selection, document and visa stage CRM workflows, and bilingual technical SEO in Muscat.',
    deliveredStack: ['Placement CRM', 'Candidate Portal', 'Technical SEO', 'Workflow Tracking'],
    telemetryKpis: [
      { label: 'Candidate Roster', value: 'Filtered Matching' },
      { label: 'Sponsor Flow', value: 'Contract + CRM' },
      { label: 'Discovery', value: 'Oman Search SEO' },
    ],
    pipelineStages: ['Candidate Vetting', 'Sponsor Selection', 'Document & Visa CRM', 'Placement Handover'],
  },
  {
    id: 'himalaya-security',
    client: 'Himalaya Security Services',
    domain: 'himalayasecurity.com',
    region: 'Pakistan',
    locationLabel: 'Pakistan',
    sector: 'Enterprise Security Services',
    clientLogoFile: 'himalaya-security.svg',
    monogram: 'HS',
    featuredOnHome: true,
    serviceParam: 'search-engine-optimization',
    goals: ['grow-online', 'work-smarter'],
    mockupKind: 'security-ops',
    routeLabel: 'himalayasecurity.com · Corporate Inquiry CRM + National SEO',
    headline: 'Corporate security web platform, guard deployment CRM and multi-city technical SEO.',
    summary:
      'Corporate security platform and SLA inquiry CRM routing guard deployment briefs across major cities in Pakistan, paired with multi-city commercial SEO.',
    deliveredStack: ['Lead & Dispatch CRM', 'Technical SEO', 'City Landing Hubs', 'Web Platform'],
    telemetryKpis: [
      { label: 'Coverage', value: 'Multi-City Hubs' },
      { label: 'Corporate Intake', value: 'SLA Lead CRM' },
      { label: 'Visibility', value: 'Full Search SEO' },
    ],
    pipelineStages: ['Corporate Quote', 'Site Risk Brief', 'Guard Roster CRM', 'Multi-City SEO'],
  },
  {
    id: 'think-on-trip',
    client: 'Think On Trip',
    domain: 'thinkontrip.com',
    region: 'Oman',
    locationLabel: 'Sultanate of Oman',
    sector: 'Travel & Visa Agency',
    clientLogoFile: undefined,
    monogram: 'TT',
    featuredOnHome: false,
    serviceParam: 'web-application-development',
    goals: ['get-online', 'work-smarter'],
    mockupKind: 'travel-visa',
    routeLabel: 'thinkontrip.com · Visa & Booking Pipeline CRM + SEO',
    headline: 'Travel booking and multi-entry visa portal with embassy stage CRM and destination SEO.',
    summary:
      'Travel and visa portal managing tourist and family visit visa documents, embassy stage CRM status, and destination search pages in Oman.',
    deliveredStack: ['Visa Pipeline CRM', 'Travel Portal', 'Technical SEO', 'Document Intake'],
    telemetryKpis: [
      { label: 'Visa Workflows', value: 'Doc Verification' },
      { label: 'Applicant Sync', value: 'Status CRM' },
      { label: 'Organic Funnel', value: 'Destination SEO' },
    ],
    pipelineStages: ['Package / Visa Select', 'Passport Upload', 'Embassy Stage CRM', 'Issued & Tracked'],
  },
  {
    id: 'opulique-oman',
    client: 'Opulique Oman',
    domain: 'opuliqueoman.com',
    region: 'Oman',
    locationLabel: 'Sultanate of Oman',
    sector: 'E-Commerce & Retail CRM',
    clientLogoFile: 'opulique.svg',
    monogram: 'OP',
    featuredOnHome: false,
    serviceParam: 'web-application-development',
    goals: ['get-online', 'grow-online'],
    mockupKind: 'ecommerce-crm',
    routeLabel: 'opuliqueoman.com · Storefront, Order CRM & Product SEO',
    headline: 'Mobile-first e-commerce storefront with order fulfillment CRM and Product schema SEO.',
    summary:
      'Oman retail storefront pairing fast mobile checkout, order fulfillment and repeat-buyer CRM workflows, Product schema, and catalog technical SEO.',
    deliveredStack: ['E-Commerce Store', 'Order & Buyer CRM', 'Product Schema SEO', 'Catalog Sync'],
    telemetryKpis: [
      { label: 'Catalog', value: 'Schema Indexed' },
      { label: 'Fulfillment', value: 'Order + Buyer CRM' },
      { label: 'Checkout', value: 'Mobile Optimized' },
    ],
    pipelineStages: ['Search Landing', 'Fast Cart & Checkout', 'Fulfillment CRM', 'Retention Loop'],
  },
];

// Four compact capability summaries displayed separately from the 3 published full case studies.
export const COMPACT_PORTFOLIO_PROJECTS: UpcomingPortfolioProject[] =
  UPCOMING_PORTFOLIO_PROJECTS.filter((project) =>
    ['al-ghawali-manpower', 'himalaya-security', 'think-on-trip', 'opulique-oman'].includes(project.id)
  );
