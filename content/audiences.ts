import type { AudienceTab } from './types';

// CONFIRM: Verify audience-specific engagement offerings for startups, growing businesses, and enterprises.
export const AUDIENCE_TABS: AudienceTab[] = [
  {
    id: 'startups',
    label: 'Startups',
    keyword: 'MVP development for startups',
    headline:
      'Launch a focused six-week MVP on clean code you own from day one.',
    bullets: [
      'Scope the smallest web or mobile loop that proves real user demand.',
      'Test clickable Figma flows and ship fast pages ready for Google indexing.',
      'Wire GA4 and server-side ad tracking before your first launch spend.',
    ],
    serviceSlug: 'mvp-development',
    serviceLabel: 'Explore startup MVP development',
    caseStudyHref: '/case-studies',
    caseStudyLabel: 'Browse client case studies',
  },
  {
    id: 'growing-businesses',
    label: 'Growing businesses',
    keyword: 'Custom software for growing businesses',
    headline:
      'Replace scattered sheets and paid SaaS add-ons with one owned system.',
    bullets: [
      'Move booking, quoting, contracts, and billing into one web or mobile app.',
      'Automate intake and loyalty updates with AI tools and staff takeover.',
      'Grow inbound leads through technical SEO and tracked Google and Meta Ads.',
    ],
    serviceSlug: 'custom-software-development',
    serviceLabel: 'Explore custom software builds',
    caseStudyHref: '/case-studies/glitz-and-glamour-studio',
    caseStudyLabel: 'See the Glitz Studio case study',
  },
  {
    id: 'enterprises',
    label: 'Enterprises',
    keyword: 'Enterprise software development',
    headline:
      'Ship role-gated internal portals, ERP ledgers, and audited AI workflows.',
    bullets: [
      'Enforce strict role permissions, CSRF checks, and audit logs across teams.',
      'Sync ERP, CRM, PDF contract, and tax ledgers with retry-safe webhooks.',
      'Unify multi-city search architecture and privacy-safe lead attribution.',
    ],
    serviceSlug: 'ai-automation',
    serviceLabel: 'Explore guarded AI automation',
    caseStudyHref: '/case-studies',
    caseStudyLabel: 'Browse client case studies',
  },
];
