export interface ClientLogo {
  id: string;
  file: string;
  src: string;
  name: string;
  alt: string;
  width: number;
  height: number;
  treatment: 'white-ify' | 'white-native' | 'color-adaptive';
  restFilter: string;
  hoverFilter: string;
  caseStudySlug?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export type ServicePreviewKind =
  | 'architecture'
  | 'web'
  | 'phone'
  | 'roadmap'
  | 'flow'
  | 'design-canvas'
  | 'seo-discovery'
  | 'campaign-lab';

export interface ServiceHeroScene {
  src: string;
  alt: string;
  contextLabel: string;
  caption: string;
  width: number;
  height: number;
}

export interface ServicePainPoint {
  title: string;
  detail: string;
}

export interface ServiceBodySection {
  id?: string;
  h2: string;
  paragraphs: string[];
  h3s?: { title: string; text: string }[];
}

export interface ServiceComparison {
  title: string;
  intro?: string;
  columns: string[];
  rows: string[][];
}

export interface ServiceUseCase {
  title: string;
  body: string;
  example?: string;
}

export interface ServiceStackItem {
  name: string;
  why: string;
}

export interface ServiceTimelineStep {
  label: string;
  title: string;
  body: string;
}

export interface Evidence {
  type: 'screenshot' | 'metric' | 'code' | 'quote' | 'diagram' | 'data';
  ref: string;
  note: string;
}

export interface Source {
  label: string;
  url: string;
  claim?: string;
}

export interface SeoFields {
  author?: string;
  reviewedBy?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  searchIntent?: 'informational' | 'commercial' | 'transactional';
  lastReviewedAt?: string;
  sources?: Source[];
  evidence?: Evidence[];
  ogTitle?: string;
  review?: 'pending-sme' | 'approved';
  noIndex?: boolean;
  expectedTitle?: string;
  expectedH1?: string;
}

export interface LeaderProfile extends SeoFields {
  id: string;
  code: string;
  hub: string;
  name: string;
  role: string;
  specialty: string;
  stack: string[];
  bio: string;
  longBio: string;
  credentials: string[];
  photo?: string;
  yearsExperience?: number;
  sameAs: string[];
  seoTitle?: string;
  metaDescription?: string;
  updatedAt?: string;
  glyph: 'ops' | 'americas' | 'systems' | 'growth';
}

export interface ServiceItem extends SeoFields {
  slug: string;
  title: string;
  h1?: string;
  seoTitle?: string;
  metaDescription?: string;
  pricingModel?: 'project' | 'monthly' | 'project-plus-monthly';
  shortLine: string;
  tags: [string, string, string];
  preview: ServicePreviewKind;
  previewCaption?: string;
  workbenchH2?: string;
  whatWeBuildHeading?: string;
  painPointsHeading?: string;
  useCasesHeading?: string;
  heroScene?: ServiceHeroScene;
  proboRole?: string;
  proboTip?: string;
  contactScene?: 'software' | 'mobile' | 'seo' | 'ads' | 'listen';
  intro: string;
  whatWeBuild: string[];
  deliverables: string[];
  processSummary: string[];
  faqs: ServiceFaq[];
  painPoints?: ServicePainPoint[];
  bodySections?: ServiceBodySection[];
  comparison?: ServiceComparison;
  useCases?: ServiceUseCase[];
  stack?: ServiceStackItem[];
  timeline?: ServiceTimelineStep[];
  costDrivers?: {
    title: string;
    status: string;
    steps: BlogDiagramStep[];
  };
  portfolioIds?: string[];
  relatedServiceSlugs?: string[];
  relatedPostSlugs?: string[];
  proofPillarId?: string;
  proofMetrics?: CaseStudyMetric[];
  proofScreens?: string[];
  reviewerId?: string;
  updatedAt?: string;
  relatedCaseStudySlug?: string;
  published: boolean;
}

export interface CaseStudyMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  shortLabel?: string;
  delta?: string;
}

export interface CaseStudyShowcaseScreen {
  id: string;
  label: string;
  route?: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudyQuote {
  text: string;
  author: string;
  role?: string;
}

export interface CaseStudyVisualNode {
  code: string;
  title: string;
  meta: string;
}

export interface CaseStudyHeroVisual {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  captionTitle?: string;
  status?: string;
  nodes?: CaseStudyVisualNode[];
}

export interface CaseStudyPillar {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  highlights: string[];
  guardrailNote?: string;
}

export interface CaseStudyGalleryShot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudy extends SeoFields {
  slug: string;
  kind?: 'full' | 'snapshot';
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  headline: string;
  cardHeadline?: string;
  cardSummary?: string;
  industry?: string;
  location?: string;
  engagementStart?: string;
  duration?: string;
  team?: string[];
  client: string;
  clientLogoFile?: string;
  domain?: string;
  services: string[];
  tags: string[];
  problem: string;
  approach: string;
  result: string;
  metrics: CaseStudyMetric[];
  stack: string[];
  heroVisual?: CaseStudyHeroVisual;
  showcaseScreens?: CaseStudyShowcaseScreen[];
  pillars?: CaseStudyPillar[];
  gallery?: CaseStudyGalleryShot[];
  beforeDayCopy?: {
    title: string;
    paragraphs: string[];
  };
  saasComparison?: {
    title: string;
    columns: string[];
    rows: string[][];
  };
  nextStepsBacklog?: string[];
  idealFor?: string[];
  faqs?: ServiceFaq[];
  ctaTitle?: string;
  ctaDescription?: string;
  verificationNotes?: string[];
  quote?: CaseStudyQuote;
  featured?: boolean;
  sample?: boolean;
  published: boolean;
}

export interface ProcessStep {
  id: string;
  title: string;
  outcome: string;
  deliverables: string[];
  proboExpression: 'curious' | 'thinking' | 'happy' | 'wave';
}

export interface AudienceTab {
  id: 'startups' | 'growing-businesses' | 'enterprises';
  label: string;
  keyword: string;
  headline: string;
  bullets: [string, string, string];
  serviceSlug: string;
  serviceLabel: string;
  caseStudyHref: string;
  caseStudyLabel: string;
}

export type BlogCategory = 'Software & MVP' | 'Mobile & AI' | 'SEO & Ads';
export type BlogCluster =
  | 'Wallet loyalty'
  | 'Booking & AI'
  | 'Custom software planning'
  | 'Mobile'
  | 'SEO & Ads'
  | 'Product design';

export interface BlogDiagramStep {
  code: string;
  title: string;
  detail: string;
}

export type BlogBlock =
  | string
  | { type: 'h2' | 'h3'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; caption?: string; columns: string[]; rows: string[][] }
  | { type: 'code'; lang?: string; caption?: string; code: string }
  | { type: 'callout'; tone?: 'info' | 'warn' | 'tip'; title?: string; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string; width?: number; height?: number }
  | { type: 'faq'; items: ServiceFaq[] }
  | { type: 'cta'; title: string; text: string; ctaLabel: string; href: string };

export interface BlogPost extends SeoFields {
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  excerpt: string;
  category?: BlogCategory;
  cluster?: BlogCluster;
  guideAudience?: 'business' | 'technical';
  isPillar?: boolean;
  readingTime: string;
  publishedAt?: string;
  updatedAt?: string;
  editorId?: string;
  relatedSolutionSlug?: string;
  image?: string;
  ctaLabel?: string;
  published: boolean;
  relatedServiceSlug?: string;
  relatedServiceSlugs?: string[];
  relatedCaseStudySlug?: string;
  proboScene?: string;
  takeaways?: string[];
  faqs?: ServiceFaq[];
  diagram?: {
    title: string;
    status: string;
    steps: BlogDiagramStep[];
  };
  body: BlogBlock[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  name: string;
  legalName?: string;
  domain: string;
  url: string;
  email: string;
  phone: string;
  phoneE164: string;
  tagline: string;
  description: string;
}

export type BuyerGoalId = 'get-online' | 'grow-online' | 'work-smarter' | 'own-more-spend-less';

export interface BuyerGoal {
  id: BuyerGoalId;
  title: string;
  summary: string;
  primaryHref: string;
  secondaryHref: string;
  ctaLabel: string;
}

export interface CatalogServiceMeta {
  id: string;
  route: string;
  goals: BuyerGoalId[];
  buyerTitle: string;
  buyerSummary: string;
  specialistTitle: string;
  primaryCluster?: string;
  relatedVendorIds?: string[];
  deliverables: string[];
  exclusions: string[];
  relevantIndustries: string[];
  approvedClaimIds: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CommercialPackage {
  id: 'business-launch' | 'business-growth' | 'custom-business-solutions' | 'monthly-partnership';
  name: string;
  kind: 'project' | 'custom' | 'monthly';
  currency: 'USD';
  startingPriceMinor: number | null;
  billingUnit: 'project' | 'month' | 'custom';
  approvalStatus: 'draft' | 'approved';
  bestFit: string;
  inclusions: string[];
  boundaries: string[];
  exclusions: string[];
  eligibility: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PublicCommercialPackage extends CommercialPackage {
  startingPriceFormatted: string | null;
  pricingDisplayPolicy: string;
}

export interface ClaimRecord {
  claimId: string;
  clientId: string;
  statement: string;
  status: 'verified-internal' | 'published-awaiting-export' | 'illustrative' | 'prohibited';
  sourceRef: string;
  dateWindow: string;
  metricDefinition: string;
  owner: string;
  permissionStatus: 'approved-public' | 'restricted-internal' | 'unconfirmed';
  lastReviewedAt: string;
}

export interface PublicSanitizedCatalog {
  goals: BuyerGoal[];
  services: CatalogServiceMeta[];
  packages: PublicCommercialPackage[];
  claims: ClaimRecord[];
}
