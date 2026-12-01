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

export interface LeaderProfile {
  id: string;
  code: string;
  hub: string;
  name: string;
  role: string;
  specialty: string;
  stack: string[];
  bio: string;
  glyph: 'ops' | 'americas' | 'systems' | 'growth';
}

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
    glyph: 'growth',
  },
];

export const LEADER_IDS = LEADERSHIP_TEAM.map((l) => l.id);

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
    mockupKind: 'construction',
    routeLabel: 'riseuprac.com · 15-Stage CRM + Proposal Studio + Local SEO',
    headline: '5-macro / 15-Kanban stage roofing CRM, AI Proposal Studio & 81-URL local SEO.',
    summary:
      'Roofing platform uniting a 5-macro / 15-Kanban stage FastAPI CRM, AI Proposal Studio PDFs, crew dispatch, and local SEO (68 clicks and 24,081 impressions as of Oct 11, 2026).',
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
    mockupKind: 'property-erp',
    routeLabel: 'Telal Al-Bidaya · Bilingual EN/AR Property ERP · Oman',
    headline: 'Bilingual EN/AR RTL property ERP, 5% VAT tax invoices & Puppeteer PDF contracts.',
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
    mockupKind: 'manpower-crm',
    routeLabel: 'alghawalimanpower.com · Placement CRM + Search SEO',
    headline: 'Recruitment portal, candidate placement CRM & bilingual search visibility in Muscat.',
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
    mockupKind: 'security-ops',
    routeLabel: 'himalayasecurity.com · Corporate Inquiry CRM + National SEO',
    headline: 'Corporate security web platform, guard deployment CRM & multi-city technical SEO.',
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
    mockupKind: 'travel-visa',
    routeLabel: 'thinkontrip.com · Visa & Booking Pipeline CRM + SEO',
    headline: 'Travel booking & multi-entry visa portal with embassy stage CRM and destination SEO.',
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
