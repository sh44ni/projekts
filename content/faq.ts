import type { FaqItem } from './types';

// CONFIRM: Review all 10 FAQ answers against Projekts Vision's commercial terms, IP assignment clauses, discovery workflow, SEO/paid-media practices, and post-launch support options.
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'combine-services',
    question: 'Which services can I combine?',
    answer:
      'You can engage us for a single capability—custom software, web or mobile apps, UI/UX design, AI automation, SEO or paid ads—or combine them into one roadmap so your product, landing pages and tracking ship together.',
  },
  {
    id: 'how-seo-begins',
    question: 'How does an SEO project begin?',
    answer:
      'We start with a technical and search-intent audit covering crawlability, index coverage, Core Web Vitals, schema and buyer queries, then deliver a prioritized roadmap of engineering fixes and page improvements.',
  },
  {
    id: 'google-and-meta-ads-management',
    question: 'Can you manage Google and Meta campaigns?',
    answer:
      'Yes. We plan and optimize Google Search and Meta (Facebook & Instagram) campaigns alongside dedicated landing flows and verified GA4, GTM and Conversions API tracking.',
  },
  {
    id: 'work-with-existing-website',
    question: 'Can you work with an existing website?',
    answer:
      'Yes. We regularly audit and upgrade existing web apps and marketing sites—adding new workflows, API or AI integrations, technical SEO fixes and high-converting landing pages without a full rebuild.',
  },
  {
    id: 'scope-and-pricing',
    question: 'How do we discuss scope and pricing?',
    answer:
      'We price new builds on a fixed project quote and ongoing SEO, ads, or support on a monthly contract—never hourly billing or timesheets. Exact pricing depends on scope and is fixed in a written quote (or monthly plan) before any work starts.',
  },
  {
    id: 'hourly-billing',
    question: 'Do you charge by the hour?',
    answer:
      'No. We never bill hourly, track timesheets, or work on open-ended time-and-materials. Every new build gets a fixed project quote agreed up front, and ongoing optimization runs on a predictable monthly contract.',
  },
  {
    id: 'custom-software-cost',
    question: 'How much does custom software or an MVP cost and how long does it take?',
    // CONFIRM: Confirm typical custom software / MVP scope phrasing after discovery.
    answer:
      'Every project is scoped to your workflow and fixed in a written quote (or monthly plan) before any work starts. Budget and timeline depend on user roles, external integrations, and compliance states—we isolate the core workflow that proves value first without cutting security or data integrity.',
  },
  {
    id: 'web-or-mobile-first',
    question: 'Should we build for web or mobile first?',
    answer:
      'Start with web for browser workflows, instant search/ad onboarding and rapid iteration. Start with mobile when you need push notifications, camera/location hardware or offline field access—or share one backend API across both.',
  },
  {
    id: 'ai-automation-day-to-day',
    question: 'How does AI automation help day to day without silent mistakes?',
    // CONFIRM: Confirm typical AI automation use cases and human-in-the-loop review practices.
    answer:
      'We automate document extraction, inquiry routing, grounded knowledge replies and tool syncing—enforcing strict schema validation and routing low-confidence actions to a human approval queue.',
  },
  {
    id: 'code-and-ip-ownership',
    question: 'Who owns the source code, designs and ad accounts?',
    // CONFIRM: Confirm exact IP transfer, repository, and ad account ownership terms in your standard client agreement.
    answer:
      'Upon final payment under our standard agreement, your company owns all custom source code, Figma designs and schemas, and retains full ownership of your Search Console, analytics, Google Ads and Meta accounts.',
  },
  {
    id: 'post-launch-support',
    question: 'How does support and iteration work after launch?',
    // CONFIRM: Confirm post-launch warranty/handover period and monthly contract terms.
    answer:
      'We handle production deployment, monitoring and team handover at launch, and offer fixed monthly contracts for ongoing product features, AI tuning, technical SEO and paid campaign management afterward.',
  },
  {
    id: 'mvp-timeline',
    question: 'How long does an MVP take to build and launch?',
    // CONFIRM: Confirm 6-week MVP target cadence applies to scoped single-loop web MVPs.
    answer:
      'A focused single-workflow web MVP is structured around a six-week sprint from discovery and clickable prototypes through staging and launch, while multi-role or iOS + Android platforms run in sequenced fixed milestones.',
  },
  {
    id: 'tech-stack',
    question: 'What technology stack do you build web and mobile software on?',
    answer:
      'Our core engineering stack pairs Next.js, React, and TypeScript with Python or Node.js APIs, PostgreSQL databases, Prisma ORM, and React Native / Expo for cross-platform iOS and Android applications.',
  },
  {
    id: 'nda-confidentiality',
    question: 'Will you sign an NDA before reviewing our internal workflows or pitch deck?',
    // CONFIRM: Confirm mutual NDA availability before technical scoping sessions.
    answer:
      'Yes. Mention confidentiality when reaching out and we execute a mutual NDA before reviewing proprietary documents, workflows, customer datasets, or architecture specs.',
  },
  {
    id: 'time-zone-collaboration',
    question: 'How do you collaborate across US, Oman, and Pakistan time zones?',
    // CONFIRM: Confirm live overlap hours across Americas, Oman, and Pakistan hubs.
    answer:
      'With leadership and engineering teams operating across the Americas, the Sultanate of Oman, and Pakistan, we schedule live overlap windows across time zones while shipping asynchronous staging updates with 1-business-day replies.',
  },
  {
    id: 'legacy-system-integration',
    question: 'Can custom software integrate with our existing ERP, accounting, or booking tools?',
    answer:
      'Yes. We connect cleanly via REST APIs, webhooks, PostgreSQL databases, or structured exports with validation and idempotent retries so new portals synchronize instead of adding duplicate data entry.',
  },
];
