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
  'Every engagement is scoped to your workflow—fixed project quotes for new builds and monthly contracts for ongoing growth or support, locked in writing before any work starts.';

export const PRICING_CANONICAL_SHORT = 'Tailored to your scope';

export const PRICING_MODELS: PricingModel[] = [
  {
    id: 'project',
    title: 'Project-based (fixed quote)',
    badge: 'New builds & defined scopes',
    usedFor:
      'Custom software, web applications, mobile apps, startup MVPs, UI/UX product design, AI automation builds, and custom websites or landing pages.',
    howItWorks:
      'Discovery call to lock requirements -> written scope broken into clear milestones -> one fixed price agreed before engineering or design starts.',
    billing: 'Paid per milestone as defined in the written proposal.',
    highlights: [
      'Total project price agreed up front before work begins',
      'Written milestone deliverables and staging review checkpoints',
      'Full source code, schema, and design ownership upon final payment',
    ],
  },
  {
    id: 'monthly',
    title: 'Monthly contract',
    badge: 'Ongoing growth & product care',
    usedFor:
      'Technical SEO, Google Ads and Meta Ads management, post-launch maintenance and support, ongoing feature iterations, and AI workflow monitoring.',
    howItWorks:
      'Fixed monthly fee covering an agreed recurring scope, prioritized engineering or growth deliverables, and regular performance reporting.',
    billing: 'Billed monthly against an agreed recurring scope.',
    highlights: [
      'Predictable monthly fee with clear deliverables and priorities',
      'Direct senior execution across code, search architecture, and ad tracking',
      'Regular Search Console, conversion, or engineering progress reporting',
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
      'Scoped around milestones in a written proposal before work starts, with zero hourly billing or timesheets.',
  },
  monthly: {
    label: 'Monthly contract',
    summary:
      'Delivered on a fixed monthly contract covering ongoing execution, reporting, and priority updates—never billed by the hour.',
  },
  'project-plus-monthly': {
    label: 'Fixed project build + optional monthly care',
    summary:
      'Initial workflow build and guardrails are priced as a fixed project quote; ongoing monitoring, tuning, and expansion run on an optional monthly contract.',
  },
};

export const NEVER_LIST: string[] = [
  'Hourly billing or per-hour rates',
  'Timesheets or open-ended time-and-materials contracts',
  'Surprise invoices or unapproved mid-project overages',
];

export const PRICING_FAQS: FaqItem[] = [
  {
    id: 'hourly-billing',
    question: 'Do you charge by the hour?',
    answer:
      'No. We never bill hourly, track timesheets, or run open-ended time-and-materials contracts. New builds use a fixed project quote agreed before work starts, and ongoing work runs on a monthly contract.',
  },
  {
    id: 'how-much-does-it-cost',
    question: 'How much does a project or monthly contract cost?',
    answer:
      'Every quote is tailored to your scope and fixed in a written proposal (or monthly plan) before any work starts—never billed by the hour. Cost is driven by user roles, external integrations, compliance states, and target platforms, and we send a written milestone scope within 1 business day of discovery.',
  },
  {
    id: 'what-fixed-price-includes',
    question: 'What does a fixed project quote include?',
    answer:
      'Every fixed project quote lists the exact deliverables, milestone schedule, staging review cadence, automated checks on critical paths, production deployment, and full source code and design ownership upon completion.',
  },
  {
    id: 'scope-changes',
    question: 'What happens if our requirements change mid-project?',
    answer:
      'If you decide to add a new feature or integration after the initial quote is approved, we scope that addition separately as a fixed add-on quote for your approval before building it—never as unapproved hourly billing.',
  },
  {
    id: 'switch-to-monthly',
    question: 'Can we start with a fixed project and move to a monthly contract later?',
    answer:
      'Yes. Most clients launch with a fixed-quote MVP, web platform, or integration build and then transition into a monthly contract for continuous feature delivery, AI monitoring, technical SEO, or Google and Meta Ads management.',
  },
  {
    id: 'ad-spend-billing',
    question: 'Who pays Google Ads and Meta Ads media spend?',
    // CONFIRM: Confirm ad spend is always billed directly by Google/Meta to the client's own ad account.
    answer:
      'Your company pays media spend directly inside your own Google Ads and Meta Business Manager accounts. Our monthly contract covers strategy, campaign management, landing optimization, and verified conversion tracking.',
  },
];
