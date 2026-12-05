import type { BlogPost } from '../types';

export const chooseSoftwareCompanyPost: BlogPost = {
  slug: 'how-to-choose-a-software-development-company-checklist',
  title: 'How to Choose a Software Development Company: 15-Point Checklist',
  seoTitle: 'How to Choose a Software Development Company: 15 Checks',
  metaDescription:
    'Learn how to choose a software development company using 15 checks on fixed quotes, Git ownership, case study math, and server security. Vet vendors now.',
  ogTitle: 'How to Choose a Software Development Company: 15 Buyer Checks',
  excerpt:
    'Knowing how to choose a software development company comes down to verifying four baselines before you sign. Require written fixed-milestone quotes, Day-1 Git and cloud ownership, server-side security rules, and shipped case studies backed by real measurement dates, normalized daily rates, and clear denominators.',
  category: 'Software & MVP',
  cluster: 'Custom software planning',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'how to choose a software development company',
  secondaryKeywords: [
    'software development company checklist',
    'how to evaluate a software agency case study',
    'custom software vendor vetting questions',
    'fixed quote vs hourly software agency',
    'code and cloud IP ownership checklist',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  published: true,
  image: '/pricing/scope-milestone-plate.webp',
  ctaLabel: 'Request a fixed-quote scope review',
  relatedServiceSlug: 'custom-software-development',
  relatedServiceSlugs: ['custom-software-development', 'mvp-development'],
  relatedSolutionSlug: 'spreadsheet-to-custom-crm',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'custom-software-development',
  sources: [
    {
      label: 'OWASP Cheat Sheet Series — Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Access control must be enforced on the server on every request rather than relying on hidden client UI controls.',
    },
    {
      label: 'Google Search Console Help — Performance Report Metric Definitions',
      url: 'https://support.google.com/webmasters/answer/7042828?hl=en',
      claim: 'Search Console clicks, impressions, CTR, and average position depend on the exact date range and property filter selected.',
    },
    {
      label: 'U.S. Copyright Office — Circular 30: Works Made for Hire',
      url: 'https://www.copyright.gov/circs/circ30.pdf',
      claim: 'Independent contractor software code is not automatically owned by the buyer without an explicit written IP assignment clause.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/how-to-choose-a-software-development-company-checklist-gates.svg',
      note: 'Four-gate buyer vetting flow covering commercial IP custody, server security checks, case-study denominator audits, and staging handover.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio case evidence (266 clicks and 11,851 impressions over 90 days as of Dec 1, 2026; 64 of 69 sitemap URLs indexed; explicit LCP and tracking caveats).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Verified Rise Up Roofing & Construction architecture (81 canonical Next.js URLs; 5-macro / 15-Kanban CRM pipeline; 53 RBAC permissions across 17 domains).',
    },
  ],
  takeaways: [
    'Lock source code, database schemas, Figma files, and cloud accounts under your own company login from Day 1.',
    'Prefer milestone-based fixed project quotes over open-ended hourly billing that penalizes you for slow estimation.',
    'Audit vendor case studies for exact delivered scope, normalized daily rates, sitemap denominators, and honest backlog limits.',
  ],
  diagram: {
    title: 'Four-Gate Software Partner Vetting Flow',
    status: 'Buyer checklist',
    steps: [
      { code: '01', title: 'Commercial & IP Terms', detail: 'Fixed quote vs hourly, plus Day-1 repo and cloud custody.' },
      { code: '02', title: 'Server & Security Rigor', detail: 'Schema checks, idempotency locks, and server RBAC.' },
      { code: '03', title: 'Case Study Math Audit', detail: 'Verify delivered scope, daily rates, and denominators.' },
      { code: '04', title: 'Staging & Handover', detail: 'Milestone test links, runbooks, and optional care plans.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Knowing **how to choose a software development company** comes down to verifying four things before you pay a deposit: written fixed-milestone pricing, Day-1 Git and cloud ownership, server-enforced security rules, and case studies backed by real dates and denominators. Ignore polished pitch decks until a vendor proves those four baselines in writing.',
    },
    {
      type: 'p',
      text: 'Almost every agency promises clean code and on-time delivery during the first sales call. Trouble shows up in Month 3 when vague specs double an hourly bill, or when your database sits locked inside the vendor’s cloud account. That risk hits whether you hire for [custom software development](/services/custom-software-development), lean [MVP development](/services/mvp-development), or a [spreadsheet-to-custom-CRM](/solutions/spreadsheet-to-custom-crm) build. Use the 15 checks below to test any vendor before signing.',
    },
    {
      type: 'image',
      src: '/diagrams/how-to-choose-a-software-development-company-checklist-gates.svg',
      alt: 'Four-gate diagram showing how to choose a software development company across IP, security, proof, and handover',
      caption:
        'Run every vendor through four gates: commercial IP terms, server security rigor, denominator-checked case proof, and clean handover.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'commercial-and-ip-ownership-checklist',
      text: 'How to choose a software development company on commercial & IP terms (Points 1–5)',
    },
    {
      type: 'p',
      text: 'Start with contract math and custody. Per [U.S. Copyright Office Circular 30](https://www.copyright.gov/circs/circ30.pdf), software written by an external agency does not automatically belong to your company as a work made for hire. Your contract must assign intellectual property explicitly in writing.',
    },
    {
      type: 'ol',
      items: [
        '**1. Written fixed project quotes over open-ended hourly billing.** Hourly timesheets reward slow discovery and push every surprise onto your invoice. Demand written **fixed project quotes** tied to clear milestones for new builds (at Projekts Vision, every build uses a fixed quote with zero hourly billing). Use monthly plans only for post-launch care, SEO, or ads.',
        '**2. Day-1 Git repository custody.** Engineers should push code directly into a GitHub or GitLab organization owned by your business from Week 1, not after final payment.',
        '**3. Client-billed cloud, domain, and app store accounts.** Keep your PostgreSQL database, cloud host, S3 storage, Apple Developer account, and Google Play console under your own admin login and card.',
        '**4. Written change-order rules for mid-build ideas.** Good teams never say "we will add the hours later." Mid-build feature requests should get a separate fixed quote for your sign-off before coding starts.',
        '**5. Standard open stack with zero agency lock-in.** Pick mainstream tools like Next.js, TypeScript, Python FastAPI, PostgreSQL, or Expo React Native. Avoid private agency frameworks that outside senior developers cannot run.',
      ],
    },
    {
      type: 'h2',
      id: 'technical-architecture-and-quality-checklist',
      text: 'Vetting backend architecture, permissions, and failure recovery (Points 6–10)',
    },
    {
      type: 'p',
      text: 'You do not need to read source code to spot weak engineering. Ask how the team protects money math, user roles, and network retries. Check how these layers affect scope in our [custom software cost breakdown](/blog/how-much-does-custom-software-development-cost), and compare build vs rent math in our [24-month custom vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
    },
    {
      type: 'ol',
      items: [
        '**6. Server-side validation and atomic database locks.** Ask where pricing totals, tax rates, and booking slot locks run. Strong teams validate payloads on the server with Zod or Pydantic and wrap multi-step writes inside database transactions with idempotency keys.',
        '**7. Role checks enforced on every API route.** Per the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), hiding a button in React never secures an app. Every read and write endpoint must verify the caller’s role and record ownership on the server.',
        '**8. Automated tests on money, state, and webhook paths.** Skip vanity test coverage on static labels. Require automated tests on pricing math, contract state changes, and payment or loyalty webhooks.',
        '**9. Soft-cancel ledgers and immutable PDF archives.** Ask how cancelled invoices and signed PDFs are stored. Financial records should keep a reason log rather than vanishing via hard deletes.',
        '**10. Built-in technical SEO and clean analytics.** If buyers find you on Google, single-H1 HTML templates, canonical tags, and server-rendered pages should ship on Day 1 rather than as a paid patch.',
      ],
    },
    {
      type: 'h2',
      id: 'vendor-vetting-scorecard-table',
      text: 'Vendor scorecard: strong engineering teams vs risky agency traps',
    },
    {
      type: 'table',
      caption: 'Side-by-side signals to score software vendors during discovery calls.',
      columns: ['Vetting area', 'Strong engineering partner (Green flag)', 'Risky agency pattern (Red flag)'],
      rows: [
        ['Billing model', 'Fixed quote by milestone + optional monthly care.', 'Open hourly estimates that double mid-project.'],
        ['Code & cloud custody', 'Your Git org and your cloud accounts from Day 1.', 'Code held on agency servers until final invoice.'],
        ['Build-vs-buy honesty', 'Tells you plainly when off-the-shelf SaaS is cheaper.', 'Pitches custom code for standard payroll or email.'],
        ['Case study evidence', 'Cites exact dates, denominators, and open caveats.', 'Shows Dribbble mockups or unverified "% growth" claims.'],
        ['AI & automation safety', 'Uses schema checks, rate caps, and human takeover.', 'Promises unchecked AI agents writing to live tables.'],
      ],
    },
    {
      type: 'h2',
      id: 'how-to-audit-agency-case-studies',
      text: 'How to audit a software agency case study without getting fooled',
    },
    {
      type: 'p',
      text: 'A client logo or slick screenshot proves very little on its own. When you review [software case studies](/case-studies), check three hard details: what the vendor actually built, how the time window was measured, and what limits remain open.',
    },
    {
      type: 'ul',
      items: [
        '**Separate vendor work from inherited systems.** Ask which modules the agency designed, coded, and deployed versus what already existed. A stack badge list is context, not proof of ownership.',
        '**Check permissions and screenshot honesty.** Live screenshots should match real shipped screens with client approval. Sample or seeded views must be clearly labelled.',
        '**Read the denominator and date window.** Per [Google Search Console metric definitions](https://support.google.com/webmasters/answer/7042828?hl=en), raw click and impression totals depend on the date range. Comparing 90 days post-launch against a 30-day baseline inflates totals 3x even when daily traffic is flat.',
      ],
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Illustrative math check: always normalize unequal time windows',
      text: 'Illustrative example: suppose an agency shows a baseline of 100 visits over 20 days and a "post-launch" total of 300 visits over 60 days. The raw total tripled, yet both windows average 5 visits per day—zero daily lift.',
    },
    {
      type: 'table',
      caption: 'Illustrative comparison showing why buyers must divide raw totals by days.',
      columns: ['Window (Illustrative)', 'Raw total / days', 'Daily average', 'Real takeaway'],
      rows: [
        ['Baseline window', '100 visits / 20 days', '5.0 visits / day', 'Starting daily run-rate.'],
        ['Later window', '300 visits / 60 days', '5.0 visits / day', '3x longer window, 0% daily gain.'],
        ['Honest audit rule', 'Divide totals by days', 'Compare matched windows', 'Ask about ads or seasonal shifts too.'],
      ],
    },
    {
      type: 'h2',
      id: 'verifying-proof-glitz-and-riseup',
      text: 'What honest production proof looks like on Glitz & Rise Up',
    },
    {
      type: 'p',
      text: 'When you inspect our published [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) and our [roofing and construction CRM](/solutions/roofing-construction-crm) work for Rise Up Roofing & Construction, notice how exact scope, denominators, and caveats sit side by side:',
    },
    {
      type: 'image',
      src: '/case-studies/riseup/rbac-permissions-matrix.webp',
      alt: 'Rise Up Roofing & Construction RBAC permissions matrix governing 53 server-enforced access controls across 17 CRM domains',
      caption:
        'Server-enforced RBAC permissions matrix from the Rise Up Roofing & Construction CRM build: 53 role permissions across 17 operational domains.',
      width: 1200,
      height: 750,
    },
    {
      type: 'ul',
      items: [
        '**Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA).** One owned Next.js 16.1.1, PostgreSQL, and MinIO platform plus an Expo ~54.0.0 (React Native 0.81.5) app runs studio booking and loyalty. Apple PassKit and Google Wallet stamps fire behind an idempotent !booking.stampAwarded guard alongside Kitty 2.0 vision AI chat with staff takeover. Clients also sign through a 7-stage (29-step) EN/ES contract wizard with 23 tap-to-initial checkpoints.',
        '**Matched-window Glitz Search Console proof.** Over 90 days (Sep 1 – Nov 29, 2026, audited Dec 1, 2026), Glitz logged **266 clicks** (2.96/day) and **11,851 impressions** (131.7/day), up +77.7% in impressions over the prior 90 days. **64 of 69** current sitemap URLs are indexed across 7 /service-areas/[city] hubs and 5 /special-events/[slug] pages. We also log open notes on an Aug 17 7.0s mobile LCP baseline and analytics timer caveats.',
        '**Rise Up Roofing & Construction (riseuprac.com).** Pairs an **81-URL** canonical Next.js 16.3.3 site (**68 clicks** and **24,081 impressions** in 34 days as of Oct 11, 2026) with a FastAPI and React 19 CRM. Staff run **5 macro stages**, **15 Kanban stages**, **53 RBAC permissions**, and an AI + Playwright Proposal Studio.',
      ],
    },
    {
      type: 'h2',
      id: 'communication-staging-and-handover-checklist',
      text: 'Communication, staging links, and clean handover (Points 11–15)',
    },
    {
      type: 'ol',
      items: [
        '**11. Direct calls with the builders.** Speak directly with the architects writing your database schema and API routes, not only non-technical sales reps.',
        '**12. Pushback against Phase 1 bloat.** Strong product teams cut nice-to-have dashboards from Version 1 so your core revenue workflow launches sooner. Run your numbers in our [custom software TCO calculator](/tools/custom-software-tco-calculator) before expanding scope.',
        '**13. Live staging URLs at every milestone.** Never wait until launch week to click through the app. Test real forms, permissions, and mobile screens on a private staging link after each milestone.',
        '**14. Environment, backup, and deploy runbooks.** Require a clean README covering environment variable keys, database migrations, backup restores, and one-command deploys.',
        '**15. Optional post-launch support without lock-in.** After handover, your internal hires can run solo, or you can keep the team on [fixed quotes and monthly plans](/pricing) for new features. Browse more planning guides on our [insights hub](/blog).',
      ],
    },
    {
      type: 'h2',
      id: 'five-questions-for-your-discovery-call',
      text: 'Five direct questions for your first vendor discovery call',
    },
    {
      type: 'p',
      text: 'Ask these five short questions on every intro call and listen for concrete answers:',
    },
    {
      type: 'ol',
      items: [
        '**"If we part ways after Phase 1, can our next engineer clone our Git repo and boot the stack in one hour?"**',
        '**"Which feature on our wish list would you cut first so we launch safely?"**',
        '**"How do your API routes block double charges, duplicate webhooks, and cross-user data leaks?"**',
        '**"Walk me through one shipped project—what were the exact measurement dates, and what stayed on the backlog?"**',
        '**"Will you lock this into a written fixed project quote with zero hourly billing?"**',
      ],
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[OWASP Cheat Sheet Series — Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Server-side role and record access enforcement.',
        '[Google Search Console Help — Performance Report Metric Definitions](https://support.google.com/webmasters/answer/7042828?hl=en) — Clicks, impressions, and date-window rules.',
        '[U.S. Copyright Office — Circular 30: Works Made for Hire](https://www.copyright.gov/circs/circ30.pdf) — Written IP assignment requirements for contractor code.',
      ],
    },
    {
      type: 'cta',
      title: 'Put our engineers through all 15 checks',
      text: 'Send your workflow notes or spreadsheet bottlenecks. We will reply within one business day with honest build-vs-buy feedback and a written fixed milestone quote.',
      ctaLabel: 'Request your fixed-quote scope',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'Why are fixed project quotes safer than hourly billing when hiring a software company?',
      answer:
        'Hourly billing shifts every estimation mistake onto your invoice when tasks take longer than planned. A written fixed project quote locks deliverables, milestones, and total price upfront with zero hourly timesheets.',
    },
    {
      question: 'How do I make sure my company owns 100% of the source code and IP?',
      answer:
        'Put an explicit written IP assignment clause in your contract and keep commits inside your company Git organization from Day 1. Host databases and cloud servers under your own billing login.',
    },
    {
      question: 'How do I spot misleading metrics in a software agency case study?',
      answer:
        'Check exact date windows and denominators. Divide raw clicks or visits by days, separate organic search from paid spend, and look for honest notes on open limits.',
    },
    {
      question: 'How can a non-technical founder verify code quality before signing?',
      answer:
        'Ask how the team validates server inputs and blocks duplicate webhook runs with idempotency keys. Confirm role checks run on every API route and milestones ship to staging.',
    },
    {
      question: 'Should we pay for a small discovery sprint or jump straight into a full build?',
      answer:
        'If your workflows and roles are already clear, a phased fixed-quote build starting with one core workflow works well. If legacy data or multi-department rules are tangled, a short fixed-fee scoping phase maps schemas safely first.',
    },
  ],
};
