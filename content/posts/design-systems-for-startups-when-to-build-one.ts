import type { BlogPost } from '../types';

export const designSystemsStartupsPost: BlogPost = {
  slug: 'design-systems-for-startups-when-to-build-one',
  title: 'Design systems for startups: when to build one vs stay lean in V1',
  seoTitle: 'Startup Design Systems: When to Build | Projekts Vision',
  metaDescription:
    'When startups need a full design system vs lean UI tokens: avoid premature Figma bloat, cover real edge states early, and hand off clean code to engineers.',
  excerpt:
    'Why early-stage teams stall either by over-engineering massive Figma libraries too soon or by shipping inconsistent UI without shared tokens—and how to hit the practical middle ground.',
  category: 'Software & MVP',
  cluster: 'Product design',
  readingTime: '8 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-11-27',
  image: '/services/product-design.webp',
  ctaLabel: 'Scope a lean UI & token system',
  relatedServiceSlug: 'product-design',
  relatedServiceSlugs: ['product-design', 'mvp-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'product-design',
  takeaways: [
    'Early startups do not need a 90-component enterprise design system; they need semantic color, typography, and spacing tokens paired with core interactive primitives.',
    'Covering real software states—empty, loading, inline errors, expired links, and 390px mobile stacking—prevents far more rework than polishing decorative variants.',
    'Design sprints and token kits are scoped under a written fixed project quote with zero hourly billing and full Figma ownership.',
  ],
  diagram: {
    title: 'Startup UI Maturity Progression',
    status: 'Design-to-code fit',
    steps: [
      { code: '01', title: 'Lean Token Kit', detail: 'Lock surface, type, radius, focus rings & core form controls' },
      { code: '02', title: 'Edge-State Matrix', detail: 'Design empty, loading, error, void & mobile states upfront' },
      { code: '03', title: 'Domain Patterns', detail: 'Promote repeated wizards, queues & cards into shared modules' },
      { code: '04', title: 'Multi-Surface Sync', detail: 'Align web portals & mobile apps around one source of truth' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'tip',
      title: 'The startup design system rule of thumb',
      text: 'Build semantic design tokens and six core UI primitives before writing Version 1 frontend code. Wait to build a full documented multi-product component library until your core customer workflow is live, tested with real users, and expanding across multiple teams or platforms.',
    },
    {
      type: 'p',
      text: 'Early-stage founders and product leads usually make one of two expensive mistakes with interface architecture. The first group skips system thinking altogether: every new screen introduces slightly different button heights, ad-hoc gray hex codes, custom modal widths, and missing mobile spacing. Three months after launch, adding one settings drawer feels slow because engineers spend half their energy guessing how controls should behave.',
    },
    {
      type: 'p',
      text: 'The second group swings too far the other way. Before validating whether twenty real customers will complete their core workflow, they commission weeks of exhaustive Figma documentation—every theoretical badge permutation, dark/light theme toggle, micro-illustration guideline, and documentation site—while real product engineering waits on the sidelines. Through our [product design services](/services/product-design) and [MVP development sprints](/services/mvp-development), we solve this tension with a right-sized **Minimum Viable Design System**.',
    },
    {
      type: 'h2',
      id: 'three-stages-of-startup-ui-maturity',
      text: 'The three stages of startup design system maturity',
    },
    {
      type: 'p',
      text: 'A design system is an engineering multiplier, not an art trophy. Its scope should match how many surfaces your team ships and how stable your domain flows are today. Treating a six-week MVP like an established multi-squad platform creates process drag; treating a scaling web-plus-mobile product like an unstyled prototype creates visual debt.',
    },
    {
      type: 'table',
      caption: 'Matching design system depth to product stage and engineering reality',
      columns: ['Stage', 'Product & team context', 'What lives in Figma & CSS', 'What stays intentionally out of scope', 'Biggest risk if mistimed'],
      rows: [
        [
          'Stage 1: Lean Token Kit',
          'Pre-launch MVP or single-portal V1',
          'Semantic color/type/spacing tokens + buttons, inputs, modals, cards, badges',
          'Custom theming engines, Storybook docs sites, unused dashboard widgets',
          'Spending sprint weeks polishing components for flows users later drop',
        ],
        [
          'Stage 2: Domain Component System',
          'Post-launch product adding roles, wizards & admin queues',
          'Reusable data tables, multi-step forms, permission banners, status pills & edge matrices',
          'Cross-brand white-labeling unless explicitly sold to enterprise buyers',
          'Duplicated front-end CSS and inconsistent validation across new routes',
        ],
        [
          'Stage 3: Multi-Surface System',
          'Web platform + iOS/Android app + marketing hubs',
          'Shared token definitions mapped across Next.js CSS variables and React Native / Expo UI',
          'Pixel-forcing identical native vs web chrome where platform conventions differ',
          'Drifting UX where mobile clients lag behind web workflows and rules',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'minimum-viable-design-system',
      text: 'What belongs in a Minimum Viable Design System on day one',
    },
    {
      type: 'p',
      text: 'When scoping an MVP or focused internal operations portal, you can establish clean design consistency in days rather than months by concentrating on four practical building blocks that engineers consume directly.',
    },
    {
      type: 'h3',
      id: 'semantic-tokens-first',
      text: '1. Semantic tokens instead of raw palette sprawl',
    },
    {
      type: 'p',
      text: 'Raw hex lists like `gray-100` through `gray-900` leave developers guessing which shade fits a card border versus an inactive input. Naming tokens by **job**—surface, elevated surface, border, primary text, muted text, accent, danger, and focus ring—lets engineers build new views accurately without messaging a designer for every border color.',
    },
    {
      type: 'code',
      lang: 'css',
      caption: 'Semantic CSS custom properties mapped 1:1 from Figma variables into Next.js',
      code: `:root {
  --surface: #0b0d12;
  --surface-elevated: #141821;
  --border-subtle: rgba(255, 255, 255, 0.12);
  --text-primary: #f4f6fb;
  --text-muted: #a4adbf;
  --accent: #3b82f6;
  --danger: #ef4444;
  --radius-card: 14px;
  --focus-ring: 0 0 0 2px #0b0d12, 0 0 0 4px #3b82f6;
}`,
    },
    {
      type: 'h3',
      id: 'six-core-primitives',
      text: '2. Six high-leverage interactive primitives',
    },
    {
      type: 'p',
      text: 'Many startup screens reuse a small set of building blocks: buttons (primary, secondary, destructive, loading), text inputs and selects (with labels, helper text, and inline errors), cards/panels, modals or mobile drawers, status tags, and responsive table/list rows. Defining keyboard focus states, disabled states, and tap spacing on those six primitives reduces repeated visual inconsistencies and makes accessibility review more consistent.',
    },
    {
      type: 'h3',
      id: 'all-real-software-states',
      text: '3. Every real software state—not just the happy path',
    },
    {
      type: 'p',
      text: 'Pitch-deck mockups always show five neat rows of sample data. Real software starts with zero rows, encounters slow cellular connections, expires tokens, and runs on 390px phone screens where virtual keyboards cover bottom submit bars. Specifying empty states, skeleton loaders, inline validation recovery, and role-restricted views upfront saves engineers from inventing awkward fallback UI mid-sprint.',
    },
    {
      type: 'h3',
      id: 'single-responsive-grid',
      text: '4. Explicit 1440px desktop and 390px mobile stacking rules',
    },
    {
      type: 'p',
      text: 'Using Figma Auto Layout configured to mirror CSS Flexbox and Grid keeps desktop and mobile specs honest. Instead of drawing every possible tablet breakpoint, pair a 1440px desktop frame with a 390px mobile frame on critical views so horizontal overflow, truncated headings, and cramped tap targets are caught before code review.',
    },
    {
      type: 'h2',
      id: 'what-to-defer-until-after-pmf',
      text: 'What startups should deliberately skip until post-launch traction',
    },
    {
      type: 'p',
      text: 'Protecting launch speed means drawing a hard line between essentials that prevent rework and polish work that only pays off at scale. As explored in our guide on [how to ship a keepable MVP](/blog/what-is-an-mvp-and-how-do-you-build-one), cut scope breadth rather than structural cleanliness:',
    },
    {
      type: 'ul',
      items: [
        '**Multi-theme white-labeling:** Designing simultaneous light, dark, and partner-branded palettes doubles QA time across contrast and states before you know if customers care.',
        '**Heavy standalone documentation portals:** While an early team ships weekly iterations, living Figma component pages paired with shared React/TypeScript components outperform static external docs that go stale within a month.',
        '**Bespoke charting or calendar widgets:** Unless data visualization is your core product differentiator, adopt well-tested standard primitives and save custom design craft for your primary conversion or workflow loop.',
        '**Exhaustive speculative variants:** Do not design six sizes of avatars or twelve notification toast styles until an actual user story requires more than two.',
      ],
    },
    {
      type: 'h2',
      id: 'glitz-production-design-system-lessons',
      text: 'Production lessons: bilingual wizards, Wallet passes & mobile alignment',
    },
    {
      type: 'p',
      text: 'You can see practical design-system discipline inside our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio). Rather than building an isolated art library before launching, product design centered on the high-stakes workflows where visual clarity directly affected revenue and staff time: a bilingual English/Spanish 10-phase Contract Signing Wizard, a 3-step Quote Micro-Quiz, a centralized service catalog, and synchronized digital loyalty cards.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/contract-signing-wizard.webp',
      alt: 'Glitz & Glamour Studio 10-phase bilingual Contract Signing Wizard computing deposit splits',
      caption:
        'Design rules in live production: Glitz’s 10-phase EN/ES Contract Wizard handles longer Spanish labels, 23 tap-to-initial checkpoints, 50% retainer summaries, and recoverable `/void` states from unified UI primitives.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Two real-world constraints shaped those components immediately. First, bilingual EN/ES copy expands button and clause lengths—meaning rigid fixed-width buttons would have clipped Spanish text on mobile. Second, customers moved across the Next.js 16 storefront, web `/card`, native Apple Wallet / Google Wallet passes, and the Expo React Native (`0.81.5`) member client (`com.glitzandglamours.member`). Keeping typography scale, status terminology, and error recovery consistent across those surfaces mattered far more than maintaining decorative style guides.',
    },
    {
      type: 'h2',
      id: 'when-it-is-time-to-formalize',
      text: 'Four signals it is time to graduate into a full design system',
    },
    {
      type: 'p',
      text: 'How do you know your startup has outgrown a lean Version 1 token kit and earned a formal component library? Look for concrete operational friction rather than calendar age:',
    },
    {
      type: 'ol',
      items: [
        '**Multiple features ship in parallel:** Two or more engineers or squads build separate workflows simultaneously and keep re-implementing slightly different filter bars, drawers, and confirmation modals.',
        '**Customer web and mobile diverge:** Your [web application](/services/web-application-development) and [mobile app](/services/mobile-app-development) share backend APIs, yet customers notice mismatched statuses, formatting, or validation behavior.',
        '**Accessibility or conversion audits fail consistently:** Headings skip levels, focus rings disappear on dark cards, or form error states require manual patching across dozens of routes.',
        '**Onboarding new developers takes too long:** New hires ask which CSS classes or modal patterns are canonical because legacy overrides outnumber reusable components.',
      ],
    },
    {
      type: 'h2',
      id: 'figma-to-engineering-handoff',
      text: 'Keeping Figma and production code aligned without extra meetings',
    },
    {
      type: 'p',
      text: 'Design systems fail most often at the handoff gap—when designers name layers arbitrarily in Figma while engineers invent completely different prop names in TypeScript. Closing that gap takes lightweight shared conventions from week one:',
    },
    {
      type: 'ul',
      items: [
        '**Match variant names to component props:** If a button supports `primary`, `secondary`, and `ghost` in Figma, use those exact union values in React.',
        '**Design with real copy and edge lengths:** Test actual customer names, long service titles, currency totals, and bilingual phrasing inside Figma frames before sign-off.',
        '**Involve senior engineers during wireframes:** Having the builder who owns PostgreSQL schemas and API limits review interactive flows early catches impossible filters or slow queries before high-fidelity polish begins.',
        '**Audit live staging against Figma before release:** Check keyboard navigation, contrast, loading spinners, and 390px mobile screens in a real browser rather than trusting static PNG exports.',
      ],
    },
    {
      type: 'h2',
      id: 'pricing-and-scoping-ui-systems',
      text: 'How design systems and UX audits are scoped at Projekts Vision',
    },
    {
      type: 'p',
      text: 'Whether you need a targeted UX audit of an existing portal, a clickable Figma prototype for a new MVP, or a tokenized component system ready for engineering, we scope the engagement individually under a written fixed project quote agreed before work begins. We never bill hourly or track open-ended timesheets—see our [pricing policy](/pricing) or review [custom software scoping factors](/blog/how-much-does-custom-software-development-cost). Upon final payment, your company owns the complete Figma workspace, token definitions, and production UI repository.',
    },
    {
      type: 'cta',
      title: 'Need clean UI flows without premature design bloat?',
      text: 'Share your product stage or messy wireframes. We will recommend either a lean V1 token kit or a full component system under a fixed project quote.',
      ctaLabel: 'Review product design scope',
      href: '/contact?service=product-design',
    },
  ],
  faqs: [
    {
      question: 'Should a pre-launch startup build a full design system before its MVP?',
      answer:
        'No. Start with a lean semantic token kit (colors, typography, spacing, focus rings) and six core primitives (buttons, inputs, modals, cards, badges, tables) plus real empty, loading, and error states. Expand into a full multi-surface component library once your core customer workflow proves traction.',
    },
    {
      question: 'What is the difference between a UI kit and a production design system?',
      answer:
        'A UI kit is a collection of static visual components in Figma. A production design system pairs those Figma components and semantic tokens 1:1 with reusable frontend code, accessibility rules, responsive breakpoints, and documented interaction states.',
    },
    {
      question: 'Can you audit and clean up an existing inconsistent product UI?',
      answer:
        'Yes. A focused UX and UI audit identifies drop-off friction, broken mobile stacking, missing edge states, and duplicated styles—delivering prioritized Figma fixes and tokenized components your engineers or our team can roll out incrementally.',
    },
    {
      question: 'How much does a startup design system or Figma prototype cost?',
      answer:
        'Focused UX audits, MVP flows, and lean token kits are scoped individually under a written fixed project quote tailored to screen count and state complexity—with zero hourly billing and full Figma ownership.',
    },
    {
      question: 'Who owns the Figma files and component code once delivered?',
      answer:
        'Upon final payment under our standard agreement, your company owns 100% of the Figma workspace, token definitions, and frontend component repositories.',
    },
  ],
  published: true,
};
