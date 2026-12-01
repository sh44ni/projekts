import type { BlogPost } from '../types';

export const mvpPost: BlogPost = {
  slug: 'what-is-an-mvp-and-how-do-you-build-one',
  title: 'What is an MVP—and how to ship one on a codebase you will not throw away',
  seoTitle: 'What Is an MVP & How to Build One | Projekts Vision',
  metaDescription:
    'What a minimum viable product is, MVP vs prototype vs PoC differences, the 6-week launch cadence, what to cut safely, and how to price a lean V1.',
  excerpt:
    'Cutting feature bloat without cutting engineering quality: how startups validate real demand in focused sprints while keeping clean schema foundations for Version 2.',
  category: 'Software & MVP',
  cluster: 'Custom software planning',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-11-27',
  image: '/services/mvp-development.webp',
  ctaLabel: 'Scope a lean Version 1 MVP',
  relatedServiceSlug: 'mvp-development',
  relatedServiceSlugs: ['mvp-development', 'product-design', 'web-application-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mvp-development',
  takeaways: [
    'An MVP isolates one testable revenue or workflow loop—neither a throwaway prototype nor an overloaded Version 1.',
    'Cut secondary roles, vanity settings, and multi-theme builders in V1—never cut auth boundaries or PostgreSQL data modeling.',
    'Every MVP is scoped individually under a written fixed project quote with zero hourly billing so runway stays protected.',
  ],
  diagram: {
    title: '6-Week MVP Architecture Slice',
    status: 'Founder delivery loop',
    steps: [
      { code: '01', title: 'Weeks 1–2 · Scope & UI', detail: 'Trim wish list & validate clickable Figma flow' },
      { code: '02', title: 'Weeks 3–4 · Core Loop', detail: 'Ship auth, primary workflow & clean database tables' },
      { code: '03', title: 'Week 5 · QA & Edge States', detail: 'Verify errors, mobile layouts & funnel events' },
      { code: '04', title: 'Week 6 · Live Launch', detail: 'Deploy cleanly & plan V2 from real user signals' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'tip',
      title: '40-word MVP definition',
      text: 'A Minimum Viable Product (MVP) is the smallest production-ready software slice capable of completing one real customer or operator job end to end—allowing your business to test genuine demand, willingness to pay, and workflow fit on clean, keepable architecture.',
    },
    {
      type: 'p',
      text: 'Founders rarely lose runway because they shipped slightly too small. They burn runway building Version 1 around six speculative admin personas, customizable dashboards, billing coupons, and dark-mode switches before verifying whether twenty strangers will pay once for the core service.',
    },
    {
      type: 'p',
      text: 'Equally dangerous is the opposite extreme: racing into brittle no-code hacks or undocumented spaghetti code under the illusion that "we will rewrite it properly after raising money." A focused engineering partner cuts **scope breadth**, not **code discipline**. Whether you partner with our [MVP development team](/services/mvp-development) directly or start with interactive wireframes via [product design services](/services/product-design), your first build should remain your production foundation two years later.',
    },
    {
      type: 'h2',
      id: 'mvp-vs-prototype-poc-mlp',
      text: 'MVP vs Proof of Concept vs Prototype vs MLP: choosing the right milestone',
    },
    {
      type: 'p',
      text: 'Many software quotes inflate simply because stakeholders use "MVP" when they only need a clickable sales prototype—or expect an enterprise-polished product inside a six-week timeline. Separating these four terms saves months of wasted work.',
    },
    {
      type: 'table',
      caption: 'Four validation artifacts compared by risk retired and reusability',
      columns: ['Artifact', 'Primary purpose', 'Live users?', 'Engineering kept in V2?', 'Typical investment model'],
      rows: [
        [
          'Proof of Concept (PoC)',
          'Verify whether an unknown API, AI extractor, or hardware constraint actually works',
          'No — internal test',
          'Spike logic only',
          'Small fixed project quote',
        ],
        [
          'Clickable Figma Prototype',
          'Validate comprehension with buyers and align non-technical stakeholders',
          'No — moderated tests',
          'Figma UI tokens reused directly',
          'Fixed design sprint quote',
        ],
        [
          'Minimum Viable Product (MVP)',
          'Prove real buyers complete the single core loop and pay/engage cleanly',
          'Yes — live customers',
          'Yes — normalized database & clean repo',
          'Fixed project quote by milestone',
        ],
        [
          'Minimum Lovable Product (MLP)',
          'Win crowded consumer categories where craft and delight drive retention',
          'Yes — broader rollout',
          'Yes — extended design system & flows',
          'Fixed V1 build + [monthly iteration](/pricing)',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'common-mvp-architectures',
      text: 'Four common MVP models we scope and build',
    },
    {
      type: 'ul',
      items: [
        '**Single-loop B2B workflow tool:** Replaces slow spreadsheets for one team action—such as inspection estimating, intake quoting, or lease tracking—built on clean relational tables.',
        '**Service & appointment marketplace:** Connects buyer booking or custom request quizzes to one streamlined operator dashboard instead of heavy automated payouts on day one.',
        '**Concierge-backed AI MVP:** Automates triage or extraction behind a simple interface while staff manually verify edge cases behind the scenes before automating full execution.',
        '**Cross-platform mobile companion MVP:** Ships public discovery on fast web pages while pairing iOS and Android users on React Native / Expo against one shared REST API.',
      ],
    },
    {
      type: 'h2',
      id: 'cut-vs-never-cut',
      text: 'What we cut in Version 1 vs what we never cut',
    },
    {
      type: 'p',
      text: 'Disciplined MVP engineering relies on ruthless boundary decisions. If an occasional admin chore happens twice a week during month one, handle it cleanly through a simple status trigger rather than engineering a self-serve workflow builder.',
    },
    {
      type: 'h3',
      id: 'mvp-what-gets-deferred',
      text: 'Deferred to Version 2 (Cut safely for launch)',
    },
    {
      type: 'ul',
      items: [
        'Multi-tier seat permissions and white-label custom branding themes',
        'Self-serve bulk CSV/Excel import wizards with custom column mapping',
        'Complex team analytics suites when raw PostgreSQL queries or light PageView tracking suffice',
        'Native mobile social OAuth buttons or secondary notification channels not core to retention',
      ],
    },
    {
      type: 'h3',
      id: 'mvp-never-cut',
      text: 'Protected in Version 1 (Never compromised)',
    },
    {
      type: 'ul',
      items: [
        'Session security, hashed credentials, and server-side ownership checks on every endpoint',
        'Normalized PostgreSQL foreign keys and migration history so data never corrupts',
        'Strict input schema validation and clear empty/loading/error UI feedback',
        'Server-rendered landing pages wired with canonical URLs and conversion telemetry for launch traffic',
      ],
    },
    {
      type: 'h2',
      id: 'six-week-mvp-week-by-week',
      text: 'Inside a focused six-week MVP execution cadence',
    },
    {
      type: 'p',
      text: 'Shipping a production MVP cleanly on a tight schedule demands clear weekly sign-off gates rather than disappearing into code for six weeks and revealing everything at the end. Here is how our fixed-scope sprints break down for focused single-loop web MVPs:',
    },
    {
      type: 'ol',
      items: [
        '**Weeks 1–2 — Scope freeze & clickable UI validation:** Audit existing notes, trim non-essential roles, map database relations in PostgreSQL, and deliver clickable desktop and mobile Figma screens covering real copy, empty states, and validation errors.',
        '**Weeks 3–4 — Core workflow engineering:** Implement server-side authentication, primary API endpoints, business state rules, and minimal staff oversight views—deployed continuously to a private staging link your team tests in the browser.',
        '**Week 5 — Edge-case hardening & telemetry:** Verify permission boundaries, mobile responsiveness, SEO metadata on public landing pages, and first-party funnel event logging across realistic user inputs.',
        '**Week 6 — Production launch & handover:** Deploy live under your owned domain and infrastructure, verify database backups, walk stakeholders through admin operations, and prioritize a realistic Version 2 backlog based on actual user behavior.',
      ],
    },
    {
      type: 'h2',
      id: 'glitz-mvp-evolution',
      text: 'Real architecture evolution: how Glitz scaled modularly without rewriting',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/storefront-hero.webp',
      alt: 'Glitz & Glamour Studio Next.js storefront launched cleanly on a unified database core',
      caption:
        'Glitz & Glamour Studio’s Next.js and PostgreSQL core (`glitzandglamourmvp`) scaled cleanly into Apple & Google Wallet stamps, a 10-phase contract wizard, and local SEO hubs.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      // CONFIRM: Confirm exact Glitz Phase 1 initial launch date and initial subset of features once approved.
      text: 'You can see why day-one schema hygiene matters inside our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio). Because the core platform (`glitzandglamourmvp`) established clean Next.js 16 server boundaries and normalized PostgreSQL models for customers, services, and bookings from the start, expanding later into automated Apple PassKit `.pkpass` cards, Google Wallet RS256 sync, a 10-phase English/Spanish Contract Signing Wizard, Kitty 2.0 vision AI concierge, and an Expo mobile app did not require throwing out earlier tables or rebuilding API routes.',
    },
    {
      type: 'h2',
      id: 'how-an-mvp-is-priced',
      text: 'What a startup MVP costs—and why hourly billing hurts early founders',
    },
    {
      type: 'p',
      text: 'Every MVP is scoped individually and locked in a written fixed project quote before any work starts—with zero hourly billing. Unlike hourly shops where ambiguous discovery stretches timelines and burns runway, our fixed project quotes map exact Week 1–6 deliverables to locked milestone payments. Once launched, you hold 100% repository ownership—meaning you can hire in-house developers directly or add a predictable [monthly contract](/pricing) only when active iteration demands it. Read more in our [software cost guide](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      type: 'h2',
      id: 'validating-after-launch',
      text: 'Measuring traction after Version 1 goes live',
    },
    {
      type: 'p',
      text: 'Treat launch day as the start of learning rather than the finish line. Measure completion rate across your core user loop first: how many real visitors start onboarding versus complete the paid or operational action, where drop-off clusters in server analytics, and what questions trigger manual support replies. Pair clean telemetry with targeted [search visibility](/services/search-engine-optimization) or focused acquisition tests only once core usability holds smoothly.',
    },
    {
      type: 'p',
      text: 'Every feature you delay until users prove demand saves both build budget and future code maintenance. Look closely at support tickets, incomplete form submissions, and repeated manual workarounds staff perform during month one—those signals tell you exactly which Phase 2 capability deserves investment next rather than building based on pre-launch guesses.',
    },
    {
      type: 'h2',
      id: 'non-technical-founder-prep',
      text: 'Checklist for non-technical founders starting Discovery',
    },
    {
      type: 'p',
      text: 'If this is your first software product, focus strictly on explaining the domain problem clearly rather than trying to write technical architecture tickets. Preparing four short notes before kickoff speeds up discovery significantly:',
    },
    {
      type: 'ul',
      items: [
        '**One primary user story:** Who opens the product, what annoying manual step are they doing today, and what single outcome makes them return next week.',
        '**Comparable products you tried:** What existing SaaS tools almost worked—and the exact bottleneck, fee structure, or rigid limitation that broke down for your audience.',
        '**Pricing hypothesis:** How users will pay (subscription, per-booking, deposit retainer, or internal productivity justification) so data models support billing early.',
        '**Your first 10 target customers:** Knowing how initial users will arrive (direct outreach, Google Search, Meta Ads, or partner referrals) shapes onboarding and landing priorities immediately.',
      ],
    },
    {
      type: 'p',
      text: 'Bringing real domain clarity—not wireframes—is the single best way non-technical founders keep engineering sprints fast, affordable, and focused. When our product designers and senior developers understand your real buyer triggers in week one, Version 1 ships without expensive mid-project pivots and leaves clean PostgreSQL foundations ready for Version 2, mobile extensions, and organic growth. Clear decision checkpoints at the end of every sprint ensure you never spend budget refining cosmetic settings before verifying real buyer retention.',
    },
    {
      type: 'cta',
      title: 'Turn rough founder notes into a clear V1 scope',
      text: 'Share your pitch or core customer job and receive a plain-English fixed quote separating launch essentials from Phase 2 ideas.',
      ctaLabel: 'Start scoping your MVP',
      href: '/contact?service=mvp-development',
    },
  ],
  faqs: [
    {
      question: 'How long does it take to ship a focused startup MVP?',
      answer:
        'Single-workflow web MVPs target a focused six-week sprint—from discovery and clickable Figma validation through staging builds and production rollout—while multi-role or mobile platforms ship in sequential fixed milestones.',
    },
    {
      question: 'Do I need technical specifications or wireframes before contacting you?',
      answer:
        'No. Rough notes, workflow descriptions, or a deck are plenty. We map the user loop, build clickable Figma screens, and agree on a written fixed project quote before writing production code.',
    },
    {
      question: 'Will we have to rewrite the codebase once users or funding scale?',
      answer:
        'No. We reduce launch breadth cleanly while building on typed APIs, relational PostgreSQL migrations, and role-safe authorization—the same core patterns used across larger systems.',
    },
    {
      question: 'How much does an MVP cost?',
      answer:
        'Every MVP is scoped individually based on workflow complexity, third-party APIs, and web vs mobile surface, locked in a written fixed project quote before work begins—with zero hourly billing.',
    },
    {
      question: 'Can you help run early SEO or landing tests alongside MVP launch?',
      answer:
        'Yes. We ship public MVP routes with server-rendered HTML, semantic H1 structure, and clean analytics hooks so early organic or paid traffic converts cleanly from day one.',
    },
  ],
  published: true,
};
