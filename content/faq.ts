import type { FaqItem } from './types';

// CONFIRM: Review all 10 FAQ answers against Projekts Vision's commercial terms, IP assignment clauses, discovery workflow, SEO/paid-media practices, and post-launch support options.
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'combine-services',
    question: 'Which services can I combine?',
    answer:
      'You can hire us for one track—such as custom software, mobile apps, AI workflows, or SEO—or combine them. Shipping your app, landing pages, and tracking together keeps one team accountable.',
  },
  {
    id: 'how-seo-begins',
    question: 'How does an SEO project begin?',
    answer:
      'We start by auditing your live URLs, crawl status, Core Web Vitals, schema, and buyer queries. You get a ranked fix list before monthly execution begins.',
  },
  {
    id: 'google-and-meta-ads-management',
    question: 'Can you manage Google and Meta campaigns?',
    answer:
      'Yes. We run Google Search and Meta Ads alongside fast landing pages, GA4 events, and server-side Conversions API tracking.',
  },
  {
    id: 'work-with-existing-website',
    question: 'Can you work with an existing website?',
    answer:
      'Yes. We audit and upgrade live Next.js, React, and custom sites without forcing a full rebuild. We can add Wallet passes, AI tools, API sync, or SEO fixes directly to your codebase.',
  },
  {
    id: 'scope-and-pricing',
    question: 'How do we discuss scope and pricing?',
    answer:
      'New software builds use a written fixed project quote. Ongoing SEO, paid ads, and product care run on a flat monthly plan. We never bill by the hour.',
  },
  {
    id: 'hourly-billing',
    question: 'Do you charge by the hour?',
    answer:
      'No. We never charge hourly rates, log timesheets, or sell open-ended time-and-materials contracts. You approve one fixed project price or flat monthly fee before work starts.',
  },
  {
    id: 'custom-software-cost',
    question: 'How much does custom software or an MVP cost?',
    answer:
      'Every quote is written to match your user roles, external APIs, and data rules before coding starts. We isolate the leanest Phase 1 build that proves value without cutting security.',
  },
  {
    id: 'web-or-mobile-first',
    question: 'Should we build for web or mobile first?',
    answer:
      'Start on the web for fast browser access, search indexing, and rapid updates. Choose mobile or Wallet passes when you need lock-screen alerts, camera access, or offline use.',
  },
  {
    id: 'ai-automation-day-to-day',
    question: 'How do your AI workflows avoid silent mistakes?',
    answer:
      'We check every AI tool call against strict data schemas and keep business rules in code. Low-confidence cases route to a one-click staff takeover queue.',
  },
  {
    id: 'code-and-ip-ownership',
    question: 'Who owns the source code, designs and ad accounts?',
    answer:
      'Your company owns 100% of custom source code, Figma files, and database schemas upon final payment. You also keep direct ownership of Search Console, GA4, Google Ads, and Meta accounts.',
  },
  {
    id: 'post-launch-support',
    question: 'How does support work after launch?',
    answer:
      'We handle deployment, monitoring, and team training at launch. Afterward, you can run in-house or add a flat monthly plan for new features, AI tuning, SEO, and ads.',
  },
  {
    id: 'mvp-timeline',
    question: 'How long does an MVP take to launch?',
    answer:
      'A focused single-workflow web MVP ships in roughly six weeks from Figma prototype to live release. Larger multi-role or iOS and Android builds ship in staged milestones.',
  },
  {
    id: 'tech-stack',
    question: 'What technology stack do you build on?',
    answer:
      'We build with Next.js, React, TypeScript, Python FastAPI, Node.js, PostgreSQL, SQLite WAL, and Expo React Native, plus Apple PassKit and Google Wallet APIs.',
  },
  {
    id: 'nda-confidentiality',
    question: 'Will you sign an NDA before reviewing our brief?',
    answer:
      'Yes. Mention confidentiality in your note and we will sign a mutual NDA before you share internal spreadsheets, schemas, or product plans.',
  },
  {
    id: 'time-zone-collaboration',
    question: 'How do you work across US, Oman, and Pakistan time zones?',
    answer:
      'Our leads across the Americas, Oman, and Pakistan hold live overlap calls and post weekly staging demos. Every message gets a senior reply within 1 business day.',
  },
  {
    id: 'legacy-system-integration',
    question: 'Can custom software connect to our current CRM or POS?',
    answer:
      'Yes. We connect via REST APIs, signed webhooks, and SQL sync with retry guards so your staff stops typing the same customer record twice.',
  },
];
