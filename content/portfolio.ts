export const FOUNDED_YEAR = 2021;

export interface OperatingHub {
  region: string;
  summary: string;
}

export const OPERATING_HUBS: OperatingHub[] = [
  {
    region: 'Americas',
    summary:
      'Commercial strategy, custom platforms, construction & service CRMs, and local search growth across all of America.',
  },
  {
    region: 'Sultanate of Oman',
    summary:
      'Property management ERPs, luxury e-commerce, manpower staffing software, and travel/visa platforms with full SEO & CRM since 2021.',
  },
  {
    region: 'Pakistan',
    summary:
      'Core full-stack Python/Node.js/PostgreSQL engineering hub and enterprise security & operations platforms with national SEO.',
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
    bio: 'Leads global delivery operations, full-stack Python and Next.js architecture, and PostgreSQL data models from initial scope through production handover.',
    glyph: 'ops',
  },
  {
    id: 'christian-lavalle',
    code: '02',
    hub: 'Americas',
    name: 'Christian Lavalle',
    role: 'CEO USA',
    specialty: 'Client Strategy & Operations Across All of America',
    stack: ['Americas Operations', 'Commercial Scoping', 'Client Strategy', 'Delivery Governance'],
    bio: 'Directs client partnerships, commercial scoping, and executive delivery alignment for organizations across all of America.',
    glyph: 'americas',
  },
  {
    id: 'umar-farooq',
    code: '03',
    hub: 'Pakistan Engineering Hub',
    name: 'Umar Farooq',
    role: 'Co-Founder & CEO Pakistan',
    specialty: 'Full-Stack Systems · Node.js, PostgreSQL & Custom CRMs',
    stack: ['Node.js', 'PostgreSQL', 'Distributed APIs', 'CRM Engines'],
    bio: 'Heads Pakistan operations and full-stack Node.js + PostgreSQL backend engineering for multi-role CRMs, portals, and third-party integrations.',
    glyph: 'systems',
  },
  {
    id: 'bilal-ahmed',
    code: '04',
    hub: 'Search, Paid & AI Lab',
    name: 'Bilal Ahmed',
    role: 'SEO, Digital Marketing & AI Automations',
    specialty: 'Technical SEO, Paid Acquisition & AI Workflow Systems',
    stack: ['Technical SEO', 'Google & Meta Ads', 'AI Automations', 'CRM Attribution'],
    bio: 'Leads search-intent architecture, technical SEO audits, conversion-tracked Google & Meta campaigns, and human-in-the-loop AI workflow automations.',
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
    routeLabel: 'riseuprac.com · Field Inspection CRM + Local SEO',
    headline: 'Inspection-to-estimate construction CRM, dispatch workflows & regional search architecture.',
    summary:
      'Custom roofing and general construction platform unifying site inspection intake, itemized estimate pipelines, crew scheduling CRM, and high-intent local SEO.',
    deliveredStack: ['Custom CRM', 'Technical SEO', 'Estimate Pipeline', 'Next.js & PostgreSQL'],
    telemetryKpis: [
      { label: 'Estimate Pipeline', value: '4-Stage CRM' },
      { label: 'Field Intake', value: 'Photo + Scope' },
      { label: 'Acquisition', value: 'Full Local SEO' },
    ],
    pipelineStages: ['Site Lead Intake', 'Roof Scope & Estimate', 'Crew Dispatch', 'GSC Attribution'],
  },
  {
    id: 'telal-al-bidaya',
    client: 'Telal Al-Bidaya',
    domain: undefined,
    region: 'Oman',
    locationLabel: 'Sultanate of Oman',
    sector: 'Property Management Software',
    clientLogoFile: 'telalalbidaya.svg',
    monogram: 'TB',
    featuredOnHome: true,
    serviceParam: 'custom-software-development',
    mockupKind: 'property-erp',
    routeLabel: 'Telal Al-Bidaya · Property ERP & Tenant CRM · Oman',
    headline: 'Multi-unit property management software, lease billing ledger & maintenance CRM.',
    summary:
      'Bespoke real-estate operations platform built for Oman property management—tracking unit occupancy, automated lease renewals, maintenance tickets, tenant CRM, and search visibility.',
    deliveredStack: ['Property ERP', 'Tenant & Lease CRM', 'PostgreSQL', 'Technical SEO'],
    telemetryKpis: [
      { label: 'Unit Ledger', value: 'Live Occupancy' },
      { label: 'Lease Cycles', value: 'Automated Alerts' },
      { label: 'Operations', value: 'CRM + Tickets' },
    ],
    pipelineStages: ['Unit Inventory', 'Lease & Billing', 'Maintenance Queue', 'Owner Reporting'],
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
    headline: 'Recruitment portal, candidate placement CRM & bilingual search acquisition in Muscat.',
    summary:
      'Custom staffing and domestic workforce platform pairing searchable candidate profiles, sponsor contract & visa stage tracking CRM, and full Oman technical SEO.',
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
    headline: 'Corporate security platform, guard deployment inquiry CRM & multi-city search engine optimization.',
    summary:
      'Digital operations presence and lead routing CRM for private and executive security services across major cities in Pakistan, engineered with full technical and commercial SEO.',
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
    headline: 'Travel booking & multi-entry visa assistance platform with document workflow CRM and full SEO.',
    summary:
      'Custom travel agency platform managing tourist and family visit visa documentation, itinerary inquiries, automated applicant status CRM, and destination search SEO.',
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
    headline: 'High-speed e-commerce storefront integrated with order fulfillment CRM and catalog SEO.',
    summary:
      'Bespoke Oman e-commerce experience combining mobile-first checkout, inventory and repeat-buyer CRM workflows, structured Product schema, and full technical SEO.',
    deliveredStack: ['E-Commerce Store', 'Order & Buyer CRM', 'Product Schema SEO', 'Catalog Sync'],
    telemetryKpis: [
      { label: 'Catalog', value: 'Schema Indexed' },
      { label: 'Fulfillment', value: 'Order + Buyer CRM' },
      { label: 'Checkout', value: 'Mobile Optimized' },
    ],
    pipelineStages: ['Search Landing', 'Fast Cart & Checkout', 'Fulfillment CRM', 'Retention Loop'],
  },
];
