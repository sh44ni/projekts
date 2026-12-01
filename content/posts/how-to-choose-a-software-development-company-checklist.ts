import type { BlogPost } from '../types';

export const chooseSoftwareCompanyPost: BlogPost = {
  slug: 'how-to-choose-a-software-development-company-checklist',
  title: 'How to choose a software development company: 15-point buyer checklist',
  seoTitle: 'How to Choose a Software Dev Company | Projekts Vision',
  metaDescription:
    'A practical 15-point checklist to vet software development companies on code ownership, fixed quotes vs hourly billing, live proof, and handover.',
  excerpt:
    'Fifteen concrete questions across pricing contracts, repository ownership, technical architecture, and verified case studies to vet any custom software partner before signing.',
  category: 'Software & MVP',
  cluster: 'Custom software planning',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-11-27',
  image: '/services/custom-software-development.webp',
  ctaLabel: 'Request a fixed-quote scope review',
  relatedServiceSlug: 'custom-software-development',
  relatedServiceSlugs: ['custom-software-development', 'mvp-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'custom-software-development',
  takeaways: [
    'Verify source code, database schema, Figma files, and cloud account ownership in writing before paying a deposit—never lease code through an agency account.',
    'Prefer milestone-tied fixed project quotes (and optional monthly care contracts) over open-ended hourly billing that rewards slow delivery.',
    'Inspect shipped case studies for real engineering specifics—idempotency, role permissions, honest backlog limits—rather than polished generic mockups.',
  ],
  diagram: {
    title: 'Four-Gate Software Partner Vetting Flow',
    status: 'Buyer checklist',
    steps: [
      { code: '01', title: 'Commercial & IP Terms', detail: 'Fixed quote vs hourly, 100% repo & cloud ownership' },
      { code: '02', title: 'Architecture & Guardrails', detail: 'Server validation, idempotency, roles & automated tests' },
      { code: '03', title: 'Verified Live Proof', detail: 'Inspect real shipped systems & honest scope limits' },
      { code: '04', title: 'Clean Handover Plan', detail: 'Runbooks, staging gates & optional monthly support' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'warn',
      title: 'Why agency pitch decks rarely match Month 3 reality',
      text: 'Almost every software vendor promises clean code, agile communication, and on-time launches during the sales call. Differences only surface three months later when requirements clarify, estimates double under hourly billing, or you discover your codebase sits trapped inside vendor-owned accounts.',
    },
    {
      type: 'p',
      text: 'Choosing a partner for [custom software development](/services/custom-software-development) or [startup MVP development](/services/mvp-development) is one of the highest-leverage decisions an operator or founder makes. Pick a disciplined team and your internal bottlenecks turn into reliable owned assets. Pick an undisciplined shop and you spend six months paying for brittle screens you eventually have to rewrite.',
    },
    {
      type: 'p',
      text: 'Use this 15-point checklist during vendor discovery calls to cut past generic agency buzzwords and verify commercial fairness, architectural rigor, and real production proof before signing any agreement.',
    },
    {
      type: 'h2',
      id: 'commercial-and-ip-ownership-checklist',
      text: 'Part 1: Commercial terms, pricing & IP ownership (Points 1–5)',
    },
    {
      type: 'ol',
      items: [
        '**1. Written fixed project quotes vs open-ended hourly billing:** Ask clearly how estimation risk is shared. Hourly timesheets reward slow discovery and shift every technical surprise onto your invoice. Look for vendors offering written **fixed project quotes** tied to concrete milestones for new builds (at Projekts Vision, every new build uses a written fixed project quote with zero hourly billing), and predictable **monthly contracts** only for ongoing post-launch iteration, SEO, or ads.',
        '**2. 100% source repository and IP custody from day one:** Confirm commits land inside Git repositories owned by your company organization—not hidden inside a vendor account until final invoice.',
        '**3. Client-owned cloud, domain, and store accounts:** Your PostgreSQL database, hosting, object storage, Apple Developer, Google Play, and ad accounts must be registered under your company’s billing and admin custody.',
        '**4. Clear written rules for mid-project scope changes:** Good teams never tell you "sure, we’ll figure out the hours later." Any valuable new feature discovered mid-build should receive its own small, isolated fixed-quote add-on for your explicit approval before coding.',
        '**5. Zero proprietary runtime lock-in:** Verify the software runs on standard open frameworks (such as Next.js, PostgreSQL, or React Native / Expo) that any competent senior engineer can take over cleanly without licensing proprietary agency middleware.',
      ],
    },
    {
      type: 'h2',
      id: 'technical-architecture-and-quality-checklist',
      text: 'Part 2: Architecture, security & reliability (Points 6–10)',
    },
    {
      type: 'p',
      text: 'Even non-technical buyers can expose weak engineering practices quickly by asking how a vendor protects money calculations, permissions, and failure recovery. Review how pricing drivers map to real engineering surfaces in our [custom software cost guide](/blog/how-much-does-custom-software-development-cost), then check items six through ten:',
    },
    {
      type: 'ol',
      items: [
        '**6. Server-side validation & transactional integrity:** Ask where pricing splits, deposit math, or booking slot locks execute. Correct teams validate schemas on the server (Zod/Pydantic) and wrap state updates inside atomic database transactions with idempotency guards.',
        '**7. Role-based authorization enforced on every API route:** Hiding a button in the UI is not security. Confirm every read and write endpoint verifies user role and tenant ownership on the server.',
        '**8. Automated checks on critical money and state paths:** You do not need 100% test theater on simple labels, yet financial totals, contract signing states, and webhook handlers must carry automated tests before production releases.',
        '**9. Audit trails and recoverable document storage:** For contracts, estimates, or compliance logs, ask how revisions, voided records, and immutable PDFs are archived rather than overwritten in place.',
        '**10. Built-in public search & analytics hygiene (when customer-facing):** If the system includes public service pages or booking funnels, confirm server-rendered HTML, single-H1 discipline, and clean conversion tracking are engineered upfront rather than bolted on later.',
      ],
    },
    {
      type: 'h2',
      id: 'vendor-vetting-scorecard-table',
      text: 'Quick vendor scorecard: green flags vs red flags',
    },
    {
      type: 'table',
      caption: 'Side-by-side signals when comparing software development companies',
      columns: ['Evaluation area', 'Strong engineering partner (Green flag)', 'Risky agency pattern (Red flag)'],
      rows: [
        ['Billing model', 'Fixed project quote by milestone + optional monthly care', 'Hourly time-and-materials estimates that balloon silently'],
        ['Code & cloud custody', 'Your Git repo, your cloud accounts, full handover', 'Code withheld or deployed on agency-controlled servers'],
        ['Portfolio proof', 'Shows real architecture, database logic & honest trade-offs', 'Only Dribbble shots, generic templates, or unverifiable claims'],
        ['Discovery honesty', 'Tells you plainly when off-the-shelf SaaS is cheaper', 'Pushes maximum custom scope regardless of business stage'],
        ['AI & automation claims', 'Explains Zod validation, rate caps & human takeover flags', 'Promises "autonomous AI agents" with zero error handling'],
      ],
    },
    {
      type: 'h2',
      id: 'proof-and-communication-checklist',
      text: 'Part 3: Portfolio proof, communication & handover (Points 11–15)',
    },
    {
      type: 'ol',
      items: [
        '**11. Inspect real production architecture—and look for honest limits:** Anyone can claim "200% growth" in a slide deck. Serious engineers share exact architecture, verifiable logs, and open backlog trade-offs transparently.',
        '**12. Direct communication with senior builders:** Check whether you speak directly with the architects designing your PostgreSQL schema and API contracts—or only through layers of non-technical account managers.',
        '**13. Willingness to cut Phase 1 bloat (and tell you not to build):** The right MVP or custom software partner actively trims unnecessary dashboards in Version 1 so you validate the core operational loop first.',
        '**14. Staging review links at every milestone:** Never wait until final week to touch the product. Require live staging URLs where your team tests real workflows with sample data after each milestone.',
        '**15. Documented handover and optional post-launch support:** Confirm you receive environment runbooks and architecture notes so you are free to run solo—while knowing you can tap an optional [monthly contract](/pricing) for continuous enhancements whenever helpful.',
      ],
    },
    {
      type: 'h2',
      id: 'verifying-proof-glitz-example',
      text: 'What honest production proof looks like: inspecting Glitz & Glamour Studio',
    },
    {
      type: 'p',
      text: 'When reviewing our own shipped work on [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), notice how specific engineering proof and explicit transparency sit side by side:',
    },
    {
      type: 'ul',
      items: [
        '**Concrete unified architecture:** One owned Next.js 16 + PostgreSQL + MinIO platform alongside an Expo React Native (`0.81.5`) member app replaced recurring loyalty SaaS fees and scattered offline PDFs.',
        '**Verifiable workflow mechanics:** Automated Apple PassKit (`.pkpass` + APNs) and Google Wallet (`RS256`) loyalty stamps run behind an idempotent `stampAwarded` check; a 10-phase EN/ES contract wizard computes 50% retainers and captures 23 tap-to-initial marks; Kitty 2.0 vision AI inspects up to 4 inspo photos across 10 booking tools with instant salon staff takeover (`isTakenOver`).',
        '**Matched-window Search Console verification:** Instead of cherry-picking raw totals across unequal windows, search growth is normalized per day—climbing from 1.15 clicks/day (46d) to 2.82 clicks/day (92d, 2.4x daily lift), expanding indexed sitemap URLs from 7 to 75, and passing 80/80 single-H1 checks.',
        '**Explicit guardrail & backlog honesty:** Verification notes openly call out an Aug 17 mobile LCP baseline still under optimization and exclude dormant utilities from claimed live automation.',
      ],
    },
    {
      type: 'h2',
      id: 'five-questions-for-your-discovery-call',
      text: 'Five direct questions to ask on every vendor discovery call',
    },
    {
      type: 'p',
      text: 'Before ending your first scoping call with any agency or engineering firm, ask these five plain-English questions directly and pay close attention to whether answers stay concrete or turn evasive:',
    },
    {
      type: 'ol',
      items: [
        '**"If we decide not to continue after launch, can our next engineer clone the repo and run everything cleanly without you?"** (Tests true IP and infrastructure independence—look for clean Git custody, environment variable documentation, and standard database migrations.)',
        '**"What part of our wish list would you cut from Phase 1 to ship safely faster?"** (Separates pragmatic product builders from scope padders who say yes to every dashboard idea.)',
        '**"How do you prevent double-submissions, broken webhooks, or unauthorized record access?"** (Reveals real backend maturity immediately through transaction locks, idempotency keys, and server-side role checks.)',
        '**"Show me one production system you shipped—what broke or stayed on the backlog after launch?"** (Exposes marketing fluff versus real operational engineering with verifiable logs.)',
        '**"Is this quoted as a fixed milestone price with zero hourly billing, and how are scope additions handled?"** (Protects your budget before day one by isolating add-ons into explicit written quotes.)',
      ],
    },
    {
      type: 'p',
      text: 'Ready to test those exact five questions on a live scope conversation? Explore our [pricing policy](/pricing) (written fixed project quotes for new builds, monthly contracts for ongoing care and growth, and zero hourly billing) or send your current workflow bottlenecks for a written milestone breakdown within one business day.',
    },
    {
      type: 'cta',
      title: 'Put our team through this 15-point checklist',
      text: 'Bring your spreadsheet bottlenecks, MVP goals, or legacy software headaches. We will respond with an honest fixed-quote milestone scope.',
      ctaLabel: 'Request your fixed-quote scope',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'Why are fixed project quotes safer than hourly billing for custom software?',
      answer:
        'Hourly billing shifts estimation mistakes onto your budget whenever tasks take longer than expected. A written fixed project quote locks deliverables, milestones, and total price upfront—with zero hourly timesheets.',
    },
    {
      question: 'How do I verify I actually own the software a company builds for me?',
      answer:
        'Confirm in your agreement that commits live inside your company’s Git repository, cloud hosting and databases sit under your billing accounts, and full IP transfers cleanly upon milestone payment.',
    },
    {
      question: 'How can a non-technical buyer evaluate code quality before hiring?',
      answer:
        'Ask how the vendor protects financial math on the server, handles retries with idempotency, enforces role permissions, and tests critical workflows—plus ask to inspect a real shipped case study including its known trade-offs.',
    },
    {
      question: 'Can we start with a fixed project build and add a monthly contract later?',
      answer:
        'Yes. Most clients launch Phase 1 under a fixed project quote, take full repo ownership, and optionally add a predictable monthly contract later for ongoing features, technical SEO, or paid ad attribution.',
    },
    {
      question: 'What is the minimum budget to start scoping or building custom software?',
      answer:
        'Every engagement is scoped individually under a written fixed project quote agreed before engineering begins—with zero hourly billing—whether you need a focused single-workflow module, technical audit, or multi-milestone platform.',
    },
  ],
  published: true,
};
