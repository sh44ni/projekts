import type { AudienceTab } from './types';

// CONFIRM: Verify audience-specific engagement offerings for startups, growing businesses, and enterprises.
export const AUDIENCE_TABS: AudienceTab[] = [
  {
    id: 'startups',
    label: 'Startups',
    keyword: 'MVP development for startups',
    headline:
      'Launch-ready MVPs, product design and early traction engineered on a codebase you will never have to throw away.',
    // CONFIRM: Confirm startup MVP scoping, SEO foundation, and early campaign handover practices.
    bullets: [
      'Scope the smallest web or mobile product loop that proves real user and revenue demand.',
      'Ship interactive Figma prototypes alongside fast, indexable pages built for organic discovery.',
      'Pair your release with conversion-tracked search or social test campaigns and clean handover.',
    ],
    serviceSlug: 'mvp-development',
    serviceLabel: 'Explore MVP development',
    caseStudyHref: '/case-studies',
    caseStudyLabel: 'View case studies',
  },
  {
    id: 'growing-businesses',
    label: 'Growing businesses',
    keyword: 'Custom software for growing businesses',
    headline:
      'Custom software, AI workflow automation and measurable acquisition for teams scaling operations and pipeline.',
    // CONFIRM: Confirm typical deliverables for growing SMB operations, SEO, and paid acquisition projects.
    bullets: [
      'Unify scattered spreadsheets, manual approvals and disconnected SaaS tools into one web or mobile platform.',
      'Automate repetitive document intake, routing and CRM updates with human-in-the-loop guardrails.',
      'Compound demand through technical SEO and high-intent Google & Meta campaigns wired to verified lead tracking.',
    ],
    serviceSlug: 'custom-software-development',
    serviceLabel: 'Explore custom software',
    caseStudyHref: '/case-studies',
    caseStudyLabel: 'View case studies',
  },
  {
    id: 'enterprises',
    label: 'Enterprises',
    keyword: 'Enterprise software development',
    headline:
      'Governed internal platforms, enterprise AI workflows and multi-channel search & paid attribution.',
    // CONFIRM: Confirm enterprise security, access-control, technical SEO governance, and attribution practices.
    bullets: [
      'Build internal portals and customer platforms with role-based access control and audit logs.',
      'Integrate cleanly with ERP, CRM, identity providers and schema-validated AI approval queues.',
      'Align large-scale technical SEO architecture and privacy-safe attribution across product and growth teams.',
    ],
    serviceSlug: 'ai-automation',
    serviceLabel: 'Explore AI automation',
    caseStudyHref: '/case-studies',
    caseStudyLabel: 'View case studies',
  },
];
