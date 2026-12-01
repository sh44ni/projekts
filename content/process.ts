import type { ProcessStep } from './types';

// CONFIRM: Verify the 5-step delivery process, outcomes, and deliverables against Projekts Vision's actual software, AI automation, SEO, and paid growth workflow.
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    outcome:
      'We audit your workflows, product goals and growth bottlenecks before writing code or committing media spend.',
    deliverables: [
      'System, UX & technical SEO baseline audit',
      'User journeys, search-intent & funnel map',
      'Prioritized scope with clear milestones',
    ],
    proboExpression: 'curious',
  },
  {
    id: 'strategize',
    title: 'Strategize',
    outcome:
      'We align software architecture, interface flows and acquisition channels into one practical roadmap.',
    deliverables: [
      'Data schema, API & integration contracts',
      'Clickable wireframes & URL hierarchy',
      'Search & paid campaign measurement plan',
    ],
    proboExpression: 'thinking',
  },
  {
    id: 'create',
    title: 'Create',
    outcome:
      'We design and engineer web or mobile software, AI automations and conversion-ready pages in testable increments.',
    deliverables: [
      'Figma design system & interactive prototype',
      'Staging web, mobile & AI workflow builds',
      'Structured schema, landing pages & ad creative',
    ],
    proboExpression: 'happy',
  },
  {
    id: 'launch',
    title: 'Launch',
    outcome:
      'We deploy production systems, verify end-to-end attribution and take organic and paid growth live cleanly.',
    deliverables: [
      'Production release, monitoring & backups',
      'Verified GA4, GTM & Conversions API events',
      'Search Console indexing & campaign go-live',
    ],
    proboExpression: 'wave',
  },
  {
    id: 'improve',
    title: 'Improve',
    outcome:
      'We measure real user behavior, rankings and qualified pipeline to iterate on product features and growth.',
    deliverables: [
      'Product releases & AI workflow tuning',
      'Technical & on-page SEO iterations',
      'Creative rotation & conversion-rate tuning',
    ],
    proboExpression: 'happy',
  },
];
