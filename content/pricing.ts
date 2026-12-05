import type { FaqItem } from './types';

export type PricingModelId = 'project' | 'monthly' | 'project-plus-monthly';

export interface PricingModel {
  id: 'project' | 'monthly';
  title: string;
  badge: string;
  usedFor: string;
  howItWorks: string;
  billing: string;
  highlights: string[];
}

export const PRICING_CANONICAL_LONG =
  'You get written fixed project quotes for new software builds and flat monthly plans for ongoing SEO, ads, or care. We lock scope in writing before work starts.';

export const PRICING_CANONICAL_SHORT = 'Tailored to your scope';

export const PRICING_MODELS: PricingModel[] = [
  {
    id: 'project',
    title: 'Project-based (fixed quote)',
    badge: 'New builds & defined scopes',
    usedFor:
      'Custom software, web apps, mobile apps, six-week MVPs, UI/UX design, Next.js SEO audits, and initial AI or Wallet builds.',
    howItWorks:
      'We run a free scoping call, map your milestones in writing, and lock one fixed price before design or coding begins.',
    billing: 'Paid per completed milestone as defined in your written quote.',
    highlights: [
      'Full project price locked up front before work begins.',
      'Weekly staging links and clear milestone sign-off gates.',
      '100% source code, Figma, and database ownership at handover.',
    ],
  },
  {
    id: 'monthly',
    title: 'Monthly contract',
    badge: 'Ongoing growth & product care',
    usedFor:
      'Technical SEO, Google Ads and Meta Ads management, post-launch software care, feature updates, and AI workflow monitoring.',
    howItWorks:
      'One flat monthly fee covers an agreed recurring scope, prioritized engineering or search tasks, and clear monthly reporting.',
    billing: 'Billed monthly on a predictable flat rate with zero hourly overages.',
    highlights: [
      'Flat monthly fee with written deliverables and clear priorities.',
      'Direct execution by senior engineers and search leads.',
      'Monthly Search Console, conversion, and release reporting.',
    ],
  },
];

export const SERVICE_PRICING: Record<string, PricingModelId> = {
  'custom-software-development': 'project',
  'web-application-development': 'project',
  'mobile-app-development': 'project',
  'mvp-development': 'project',
  'product-design': 'project',
  'ai-automation': 'project-plus-monthly',
  'search-engine-optimization': 'monthly',
  'paid-advertising': 'monthly',
  'apple-google-wallet-development': 'project-plus-monthly',
  'nextjs-seo-audit': 'project',
};

export const PRICING_MODEL_COPY: Record<
  PricingModelId,
  { label: string; summary: string }
> = {
  project: {
    label: 'Project-based fixed quote',
    summary:
      'Priced per milestone in a written quote before coding starts. Zero hourly billing.',
  },
  monthly: {
    label: 'Monthly contract',
    summary:
      'Run on a flat monthly plan covering updates, reports, and priority fixes.',
  },
  'project-plus-monthly': {
    label: 'Fixed project build + optional monthly care',
    summary:
      'Initial build ships on a fixed quote. Ongoing tuning runs on an optional monthly plan.',
  },
};

export const NEVER_LIST: string[] = [
  'Hourly billing or per-hour rates.',
  'Timesheets or open-ended time-and-materials contracts.',
  'Surprise invoices or unapproved mid-project overages.',
  'Markups on your Google Ads, Meta Ads, cloud hosting, or card-processing fees.',
];

export const MONTHLY_PARTNERSHIP_BOUNDARIES = {
  included: [
    'Agreed monthly slice of website updates, bug fixes, and reliability checks.',
    'Technical and local SEO improvements shipped directly in your codebase.',
    'Google Ads and Meta Ads management inside your own ad accounts.',
    'Iterative software enhancements and AI workflow monitoring with monthly reporting.',
  ],
  billedDirectly: [
    'Paid media and ad spend paid directly to Google and Meta.',
    'Cloud hosting, domain renewals, and your $99/yr Apple Developer membership.',
    'AI, SMS, third-party software licenses, and card payment processing fees.',
  ],
};

export const PRICING_FAQS: FaqItem[] = [
  {
    id: 'hourly-billing',
    question: 'Do you charge by the hour?',
    answer:
      'No. We never charge hourly rates, log timesheets, or sell open-ended time-and-materials contracts. New builds use a fixed project quote, and ongoing work uses a flat monthly plan.',
  },
  {
    id: 'how-much-does-it-cost',
    question: 'What determines the price of a fixed quote or monthly plan?',
    answer:
      'Business Launch starts from $1,000 depending on initial scope, Business Growth starts from $3,500, and Monthly Digital Partnership care starts from $500/mo. Custom portals, CRMs, and apps receive a tailored written milestone quote within 1 business day.',
  },
  {
    id: 'what-fixed-price-includes',
    question: 'What does a fixed project quote include?',
    answer:
      'Every fixed quote lists exact features, staging milestones, automated tests on critical flows, live deployment, and 100% source code and Figma ownership upon final payment.',
  },
  {
    id: 'scope-changes',
    question: 'What happens if our scope changes mid-project?',
    answer:
      'If you want a new feature or API mid-build, we price it as a separate optional fixed add-on quote. You approve the cost before we build it, keeping your main budget safe.',
  },
  {
    id: 'switch-to-monthly',
    question: 'Can we start with a fixed build and add a monthly plan later?',
    answer:
      'Yes. Most teams launch their MVP, CRM, or Wallet pass build on a fixed quote first. Later, they add a flat monthly plan for new features, AI tuning, SEO, or paid ads.',
  },
  {
    id: 'ad-spend-billing',
    question: 'Who pays Google Ads and Meta Ads media spend?',
    answer:
      'You pay media spend directly to Google and Meta inside your own ad accounts. Our flat monthly fee covers campaign setup, landing pages, creative tests, and server-side tracking.',
  },
];
