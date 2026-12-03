import type { ProcessStep } from './types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'tell-us',
    title: 'Tell us about your business',
    outcome:
      'Share how customers find you today, where your team loses hours, and which monthly tools you already pay for.',
    deliverables: [
      'Plain-English business review',
      'Current workflow and tool check',
      'Honest keep-or-replace notes',
    ],
    proboExpression: 'curious',
  },
  {
    id: 'recommend',
    title: 'We recommend what makes sense',
    outcome:
      'We show you which affordable tools to keep, which overlapping subscriptions to cut, and a fixed written scope and price.',
    deliverables: [
      'Written milestone plan',
      'Clear fixed project quote',
      'Transparent ongoing cost breakdown',
    ],
    proboExpression: 'thinking',
  },
  {
    id: 'build-launch',
    title: 'We build and launch',
    outcome:
      'You review working previews at every milestone, migrate clean customer records, and walk through the system with your staff.',
    deliverables: [
      'Weekly working staging links',
      'Clean spreadsheet and data import',
      'Team walkthrough and full code ownership',
    ],
    proboExpression: 'happy',
  },
  {
    id: 'support-grow',
    title: 'We support you as you grow',
    outcome:
      'You own 100% of your website or custom system from day one, with optional monthly support for local SEO, ads, or new features.',
    deliverables: [
      '100% repository and account ownership',
      'Optional flat monthly care',
      'Local SEO, ads, and feature updates',
    ],
    proboExpression: 'wave',
  },
];
