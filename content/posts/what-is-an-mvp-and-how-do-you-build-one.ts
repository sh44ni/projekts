import type { BlogPost } from '../types';

export const mvpPost: BlogPost = {
  slug: 'what-is-an-mvp-and-how-do-you-build-one',
  title: 'What Is an MVP—and How Do You Build One Without a Rewrite?',
  seoTitle: 'What Is an MVP: How to Ship V1 on Keepable Code',
  metaDescription:
    'Learn what is an MVP, how it differs from a prototype, what to cut in Version 1, and how to ship a keepable codebase in 6 weeks. Scope your V1 build.',
  ogTitle: 'What Is an MVP & How to Ship One on Keepable Code',
  excerpt:
    'A Minimum Viable Product (MVP) is the smallest live software release that completes one real customer or operator job end to end. See how to cut Version 1 bloat while keeping clean database and auth foundations for Version 2.',
  category: 'Software & MVP',
  cluster: 'Custom software planning',
  readingTime: '6 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'what is an MVP',
  secondaryKeywords: [
    'how to build an MVP',
    'minimum viable product vs prototype',
    '6 week startup MVP development',
    'MVP scope checklist for founders',
    'production ready MVP architecture',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/blog/covers/mvp-web-app-slicing.webp',
  ctaLabel: 'Scope a lean Version 1 MVP',
  relatedServiceSlug: 'mvp-development',
  relatedServiceSlugs: ['mvp-development', 'product-design', 'web-application-development'],
  relatedSolutionSlug: 'customer-self-service-portal',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mvp-development',
  sources: [
    {
      label: 'OWASP Application Security Verification Standard (ASVS)',
      url: 'https://owasp.org/www-project-application-security-verification-standard/',
      claim: 'Even a narrow Version 1 product handling real users must enforce server-side authentication, session controls, and record-level access checks.',
    },
    {
      label: 'W3C Privacy Principles — Data Minimization',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Collecting only the personal fields required for the active user task cuts onboarding drop-off and narrows compliance risk.',
    },
    {
      label: 'Next.js App Router Documentation',
      url: 'https://nextjs.org/docs/app',
      claim: 'Server-rendered routes pair fast indexable discovery pages with authenticated product workflows in a single TypeScript codebase.',
    },
    {
      label: 'WCAG 2.2 Quick Reference (W3C WAI)',
      url: 'https://www.w3.org/WAI/WCAG22/quickref/',
      claim: 'Clear form labels, keyboard focus states, and accessible error messages prevent early conversion losses across devices.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/what-is-an-mvp-and-how-do-you-build-one-slice.svg',
      note: 'Six-week MVP vertical-slice blueprint separating Version 1 auth, schema, and error states from deferred Version 2 wish-list features.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio platform (glitzandglamourmvp, Next.js 16.1.1 + Prisma ^6.4.0 + PostgreSQL) expanding into Wallet passes, 7-stage contracts, Kitty 2.0 AI, and 64/69 indexed URLs as of Dec 1, 2026.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/storefront-hero.webp',
      note: 'Production Glitz & Glamour Studio San Marcos storefront running on the normalized Version 1 PostgreSQL database core.',
    },
  ],
  takeaways: [
    'An MVP ships one complete, testable buyer or operator workflow—neither a fake prototype nor a bloated Version 1.',
    'Cut secondary roles, theme builders, and CSV wizards in V1, but never cut server access checks or database keys.',
    'Every MVP at Projekts Vision runs on a written fixed project quote by milestone with zero hourly billing.',
  ],
  diagram: {
    title: '6-Week MVP Vertical Slice',
    status: 'Founder delivery loop',
    steps: [
      { code: '01', title: 'Weeks 1–2 · Scope & UI', detail: 'Freeze one user loop and test clickable Figma screens.' },
      { code: '02', title: 'Weeks 3–4 · Core Build', detail: 'Ship auth, server checks, and clean PostgreSQL tables.' },
      { code: '03', title: 'Week 5 · Edge States', detail: 'Verify empty, error, mobile, and funnel event states.' },
      { code: '04', title: 'Week 6 · Live Cutover', detail: 'Deploy on your domain and rank V2 ideas from live use.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Understanding **what is an MVP** starts with one clear rule: a Minimum Viable Product is the smallest live software release that completes one real customer or operator job end to end. Unlike a throwaway prototype, a sound MVP tests real demand and payment on clean, secure database foundations you keep for Version 2.',
    },
    {
      type: 'p',
      text: 'Founders rarely fail because Version 1 was too small. They burn cash building six admin roles, chart builders, and dark-mode switches before proving twenty strangers will pay once. Rushing into brittle no-code glue is just as risky when real payments and access rules arrive. In our [MVP development](/services/mvp-development) and [product design](/services/product-design) sprints, we cut **feature breadth**, never **engineering safety**.',
    },
    {
      type: 'h2',
      id: 'mvp-vs-prototype-poc-mlp',
      text: 'What Is an MVP vs a Proof of Concept, Prototype, or MLP?',
    },
    {
      type: 'p',
      text: 'A Proof of Concept tests one hard technical risk internally, while a clickable Figma prototype tests user flow without backend code. An MVP runs one real paid workflow for live users, and an MLP adds polish in crowded markets. Separating these four milestones protects your Version 1 budget.',
    },
    {
      type: 'table',
      caption: 'Comparing four early product milestones by risk retired, live users, and code reuse.',
      columns: ['Milestone', 'Core question answered', 'Live users?', 'Kept in Version 2?', 'Engagement model'],
      rows: [
        [
          'Proof of Concept (PoC).',
          'Can a tricky API, parser, or hardware rule work at all?',
          'No — internal test.',
          'Core logic only.',
          'Small fixed quote.',
        ],
        [
          'Clickable Figma prototype.',
          'Do buyers grasp the flow before we write backend code?',
          'No — user interviews.',
          'UI tokens & screens kept.',
          'Fixed design sprint quote.',
        ],
        [
          'Minimum Viable Product (MVP).',
          'Will real users finish the primary job and pay or return?',
          'Yes — live traffic.',
          'Yes — clean repo & DB.',
          'Phased fixed project quote.',
        ],
        [
          'Minimum Lovable Product (MLP).',
          'Can craft and speed beat incumbents in a crowded market?',
          'Yes — wider rollout.',
          'Yes — full V1 foundation.',
          'Fixed build + [monthly plans](/pricing).',
        ],
      ],
    },
    {
      type: 'image',
      src: '/diagrams/what-is-an-mvp-and-how-do-you-build-one-slice.svg',
      alt: 'Diagram explaining what is an MVP as an end-to-end vertical slice versus a throwaway prototype',
      caption:
        'A keepable 6-week MVP ships one complete vertical slice with real auth, relational tables, and error states while deferring wish-list extras to Version 2.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'common-mvp-architectures',
      text: 'Four Practical MVP Patterns for Startups and Operators',
    },
    {
      type: 'p',
      text: 'Most successful first releases fit one of four focused shapes rather than inventing a sprawling platform from scratch:',
    },
    {
      type: 'ul',
      items: [
        '**Single-loop B2B app:** Replaces spreadsheets for one high-value job—such as inspection quoting or lease tracking—on a clean [web application](/services/web-application-development) database.',
        '**Scoped booking or portal:** Connects scheduling, deposits, or file uploads (like a [customer self-service portal](/solutions/customer-self-service-portal) or [custom booking platform](/solutions/custom-booking-platform)) to a lean staff queue.',
        '**Human-checked AI concierge:** Lets AI draft answers or parse forms while staff review key writes and keep a one-click takeover switch.',
        '**Web-first + Wallet or Expo:** Ships SSR web checkout first, adding Wallet passes or an Expo app on the same API once retention holds.',
      ],
    },
    {
      type: 'h2',
      id: 'cut-vs-never-cut',
      text: 'What to Cut in Version 1 vs Security Foundations to Keep',
    },
    {
      type: 'p',
      text: 'Smart scoping means saying "not yet" to every panel that does not help your first fifty users finish the main job. If an admin exception happens twice a week in month one, give staff a clean status override button rather than building a self-serve rule engine.',
    },
    {
      type: 'h3',
      id: 'mvp-what-gets-deferred',
      text: 'Defer safely to Version 2',
    },
    {
      type: 'ul',
      items: [
        'Custom role-builder matrices and white-label tenant theme pickers.',
        'Self-serve CSV import wizards with drag-and-drop column mapping.',
        'Custom BI chart suites when SQL views or clean funnel events answer the question.',
        'Secondary social OAuth logins or extra notification channels not needed for day-one sign-in (review our [startup design systems guide](/blog/design-systems-for-startups-when-to-build-one) for UI token boundaries).',
      ],
    },
    {
      type: 'h3',
      id: 'mvp-never-cut',
      text: 'Protect in Version 1 without exception',
    },
    {
      type: 'ul',
      items: [
        '**Server-side auth and row ownership:** Per the [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/), every API endpoint must check session validity and record ownership on the server.',
        '**Normalized database keys and migrations:** Foreign keys, unique constraints, and versioned SQL migrations keep early production records clean so Version 2 never needs a data rescue.',
        '**Lean intake fields:** Per [W3C data minimization principles](https://www.w3.org/TR/privacy-principles/#data-minimization), ask only for the fields needed to finish the immediate task.',
        '**Accessible forms and SSR discovery:** Per the [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/) and [Next.js App Router docs](https://nextjs.org/docs/app), ship labeled inputs, keyboard focus, and crawlable server HTML from day one.',
      ],
    },
    {
      type: 'h2',
      id: 'six-week-mvp-week-by-week',
      text: 'Step-by-Step: A Six-Week MVP Build and Release Cadence',
    },
    {
      type: 'p',
      text: 'Shipping a reliable MVP on a tight calendar takes weekly sign-off gates rather than vanishing into code for a month. Following our [product design discovery-to-UI process](/blog/product-design-process-discovery-to-dev-ready-ui) keeps Weeks 1–2 crisp. Here is how a focused six-week single-workflow web MVP runs:',
    },
    {
      type: 'ol',
      items: [
        '**Weeks 1–2 — Scope freeze and Figma UI:** Cut non-core roles, lock PostgreSQL relations, and test clickable screens with error states.',
        '**Weeks 3–4 — Core API and workflow:** Ship auth, server checks, the main transaction loop, and a lean staff view on staging.',
        '**Week 5 — Edge-case QA and telemetry:** Test cross-user access blocks, retry safety, mobile keyboards, canonicals, and funnel events.',
        '**Week 6 — Live cutover and handover:** Launch on your domain and cloud accounts, verify backups, and rank Version 2 from live use.',
      ],
    },
    {
      type: 'h2',
      id: 'release-gates-and-error-states',
      text: 'Release Gates, Error States, and Validation Metrics',
    },
    {
      type: 'p',
      text: 'The fastest way to spot a brittle prototype disguised as an MVP is to unplug Wi-Fi, submit an empty form, or request another user’s record ID. A production MVP defines explicit UI and API states for **empty**, **pending**, **forbidden (HTTP 403)**, and **conflict (HTTP 409)** responses before launch.',
    },
    {
      type: 'code',
      lang: 'typescript',
      caption: 'Minimal server-side ownership and idempotency check required before an MVP route mutates live records.',
      code: `// Verify session, tenant row ownership, and duplicate submits.
export async function authorizeMvpMutation(userId: string, id: string) {
  const row = await db.bookingRequest.findUnique({ where: { id } });
  // Reject missing or unauthorized record IDs immediately.
  if (!row) return { status: 404, error: 'NOT_FOUND' };
  if (row.customerId !== userId) return { status: 403, error: 'FORBIDDEN' };
  // Return safe replay result on duplicate clicks.
  return { status: 200, replay: row.status === 'COMMITTED', row };
}`,
    },
    {
      type: 'p',
      text: 'Once live, judge traction by **behavior**, not compliments. Measure what share of visitors start vs finish the core task, how many return in week two without manual nudges, and which repeated support questions point to the highest-value Version 2 feature. Pair clean funnel tracking with steady [search engine optimization](/services/search-engine-optimization) once your core loop converts.',
    },
    {
      type: 'h2',
      id: 'glitz-mvp-evolution',
      text: 'Shipped Architecture Proof: Scaling Glitz Without a Rewrite',
    },
    {
      type: 'p',
      text: 'Our [shipped client case studies](/case-studies) show why clean Version 1 database design pays off long after launch day.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/storefront-hero.webp',
      alt: 'Glitz & Glamour Studio San Marcos Next.js storefront built on keepable MVP database tables',
      caption:
        'Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA) grew from its core Next.js and PostgreSQL repo into Wallet passes, AI chat, and bilingual contracts without a rewrite.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'In our build for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA (Suite 101), the core repo (glitzandglamourmvp) started on Next.js 16.1.1 and Prisma ^6.4.0 + PostgreSQL. Clean tables for members, 28 salon services, and bookings made later modules simple to attach. The team added Apple and Google Wallet auto-stamping (!booking.stampAwarded), a 7-stage / 29-step EN/ES contract wizard with 23 initials, and Kitty 2.0 AI chat without rewriting Version 1 tables.',
    },
    {
      type: 'p',
      text: 'Even inside the Expo ~54.0.0 member app, shipping iOS Apple Sign-In and email OTP first—while keeping native Google Sign-In marked "Coming Soon"—protected sprint focus. As of Dec 1, 2026, Glitz holds 64 of 69 sitemap URLs indexed in Search Console, earning 266 clicks and 11,851 impressions over 90 days.',
    },
    {
      type: 'h2',
      id: 'how-an-mvp-is-priced',
      text: 'How Startup MVPs Are Priced and Scoped Safely',
    },
    {
      type: 'p',
      text: 'Hourly billing hurts early founders worst because open discovery eats into launch capital before a single customer logs in. We scope every MVP individually under a **written fixed project quote** tied to clear milestones—with zero hourly billing and 100% repository and database custody upon final payment. See what drives milestone quotes in our [custom software development cost guide](/blog/how-much-does-custom-software-development-cost), compare SaaS vs owned math in our [24-month TCO decision guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide), or test your numbers in the [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'p',
      text: 'Before your kickoff call, jot down four short founder notes—no wireframes needed:',
    },
    {
      type: 'ul',
      items: [
        '**One primary user job:** Who logs in, what manual pain they face today, and what finished output makes them come back.',
        '**Tools that almost worked:** Which spreadsheets or off-the-shelf SaaS apps you tried and the exact rule or fee that broke.',
        '**Revenue or savings model:** Whether users pay per booking, deposit, subscription, or internal time saved.',
        '**First 10 real users:** How your initial cohort will find the product (direct outreach, local search, referrals, or paid ads).',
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
        '[OWASP Application Security Verification Standard (ASVS)](https://owasp.org/www-project-application-security-verification-standard/) — Baseline authentication, session, and server access controls for live applications.',
        '[W3C Privacy Principles — Data Minimization](https://www.w3.org/TR/privacy-principles/#data-minimization) — Designing lean Version 1 forms that collect only task-essential fields.',
        '[Next.js App Router Documentation](https://nextjs.org/docs/app) — Server-rendered HTML and route handlers for combined marketing and product builds.',
        '[WCAG 2.2 Quick Reference (W3C WAI)](https://www.w3.org/WAI/WCAG22/quickref/) — Accessible form labels, contrast, keyboard focus, and validation feedback.',
      ],
    },
    {
      type: 'cta',
      title: 'Turn rough workflow notes into a fixed Version 1 MVP scope',
      text: 'Share your pitch deck or core user loop. Within 1 business day, we return a plain-English fixed project quote separating V1 must-haves from V2 extras.',
      ctaLabel: 'Start scoping your MVP',
      href: '/contact?service=mvp-development',
    },
  ],
  faqs: [
    {
      question: 'What is an MVP in software development?',
      answer:
        'An MVP (Minimum Viable Product) is the smallest live, production-safe version of a software product that lets real users complete one core job end to end so you can validate demand and willingness to pay.',
    },
    {
      question: 'How is an MVP different from a clickable Figma prototype?',
      answer:
        'A Figma prototype tests screen comprehension in interviews without saving real data. An MVP runs live authentication, server permissions, and database transactions with real customers.',
    },
    {
      question: 'How long does it take to build a focused startup MVP?',
      answer:
        'Single-workflow web MVPs typically ship in a focused six-week cadence—covering scope freeze, clickable Figma screens, backend build, edge-case QA, and live domain launch—while multi-role or mobile scopes run in phased milestones.',
    },
    {
      question: 'Will we need to throw away and rewrite our MVP code after raising funds?',
      answer:
        'No. We keep Version 1 fast by trimming secondary features, while writing typed Next.js or FastAPI routes, normalized PostgreSQL schemas, and server-side access checks you keep in Version 2.',
    },
    {
      question: 'Do I need technical specs or wireframes before requesting an MVP quote?',
      answer:
        'No. Plain workflow notes or a sample sheet are enough. We map the user loop, build clickable Figma screens, and lock a written fixed project quote with zero hourly billing and 100% repo custody.',
    },
  ],
};
