import type { ProcessStep } from './types';

// CONFIRM: Verify the 5-step delivery process, outcomes, and deliverables against Projekts Vision's actual software, AI automation, SEO, and paid growth workflow.
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    outcome:
      'We audit your workflows, user roles, and search baseline before writing code.',
    deliverables: [
      'Workflow, UX & SEO audit',
      'Role & search-intent map',
      'Written fixed milestone quote',
    ],
    proboExpression: 'curious',
  },
  {
    id: 'strategize',
    title: 'Strategize',
    outcome:
      'We lock data schemas, API contracts, wireframes, and URL structure up front.',
    deliverables: [
      'SQL schema & API contracts',
      'Clickable Figma flows & URLs',
      'GA4 & CAPI tracking plan',
    ],
    proboExpression: 'thinking',
  },
  {
    id: 'create',
    title: 'Create',
    outcome:
      'We build your web, mobile, Wallet, or AI system in weekly staging sprints.',
    deliverables: [
      'Design tokens & UI screens',
      'Weekly staging builds',
      'Schema & AI guardrail tests',
    ],
    proboExpression: 'happy',
  },
  {
    id: 'launch',
    title: 'Launch',
    outcome:
      'We deploy to production, verify tracking, and transfer full code custody.',
    deliverables: [
      'Zero-downtime release & backups',
      'Verified GA4 & Meta CAPI events',
      '100% repo, key & account handover',
    ],
    proboExpression: 'wave',
  },
  {
    id: 'improve',
    title: 'Improve',
    outcome:
      'We track Search Console data, conversions, and user feedback each month.',
    deliverables: [
      'Feature & AI prompt tuning',
      'Technical SEO & content updates',
      'Google & Meta Ads testing',
    ],
    proboExpression: 'happy',
  },
];
