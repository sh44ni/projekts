import type { BlogPost } from '../types';

export const designSystemsStartupsPost: BlogPost = {
  slug: 'design-systems-for-startups-when-to-build-one',
  title: 'Design Systems for Startups: When to Build One vs Stay Lean in V1',
  seoTitle: 'Design Systems for Startups: Lean V1 Tokens vs Full Kit',
  metaDescription:
    'Learn how design systems for startups scale from 12 V1 tokens and 6 primitives to multi-app kits without slowing MVP sprints. Inspect our decision rules.',
  ogTitle: 'Design Systems for Startups: Token Kits vs Premature Bloat',
  excerpt:
    'In design systems for startups, ship Version 1 with 12 semantic tokens and six core UI primitives in 48 hours—not a 90-part library. Upgrade to a full component system only after live user traction, parallel feature work, or a second mobile client.',
  category: 'Software & MVP',
  cluster: 'Product design',
  readingTime: '9 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'design systems for startups',
  secondaryKeywords: [
    'when to build a design system',
    'minimum viable design system',
    'Figma variables to CSS tokens',
    'startup UI kit vs design system',
    'lean V1 component library',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/diagrams/design-systems-for-startups-when-to-build-one-maturity.svg',
  ctaLabel: 'Scope a lean UI & token kit',
  relatedServiceSlug: 'product-design',
  relatedServiceSlugs: ['product-design', 'mvp-development', 'web-application-development'],
  relatedSolutionSlug: 'web-mobile-shared-backend',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'product-design',
  sources: [
    {
      label: 'Figma Learn — Guide to Variables in Figma',
      url: 'https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma',
      claim: 'Figma Variables store reusable color, number, string, and boolean tokens that map cleanly to frontend code.',
    },
    {
      label: 'W3C Design Tokens Community Group — Design Tokens Format Module',
      url: 'https://tr.designtokens.org/format/',
      claim: 'Standardized JSON design tokens let web CSS and native mobile platforms consume one shared visual vocabulary.',
    },
    {
      label: 'W3C — WCAG 2.2 Quick Reference',
      url: 'https://www.w3.org/WAI/WCAG22/quickref/',
      claim: 'Shared primitive controls can enforce 4.5:1 text contrast, visible keyboard focus rings, and 24 by 24 CSS pixel tap sizes once.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/design-systems-for-startups-when-to-build-one-maturity.svg',
      note: 'Three-tier startup UI maturity roadmap scaling from 12 V1 tokens and 6 primitives to domain modules and multi-surface sync.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/special-events-quiz.webp',
      note: 'Shipped 3-step Special Event Quote Micro-Quiz built from shared semantic tokens and form primitives in San Marcos, CA (Suite 101).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Next.js 16.1.1, Tailwind CSS ^4, and Expo ~54.0.0 (React Native 0.81.5) shared visual tokens across web, contract wizard, and mobile.',
    },
  ],
  takeaways: [
    'Before product-market fit, cap your UI kit at ~12 semantic tokens and six core controls so you never build a component graveyard.',
    'Promote a screen pattern into a shared React module only when real product routes use it at least three times.',
    'Share semantic token names across Next.js CSS and Expo mobile styles without forcing desktop web bars onto native phone views.',
  ],
  diagram: {
    title: 'Startup UI Maturity Tiers',
    status: 'Token-to-code scale',
    steps: [
      { code: '01', title: 'Tier 1: V1 Tokens', detail: 'Lock 12 semantic tokens and 6 core controls in 48 hours.' },
      { code: '02', title: 'Tier 2: Rule of Three', detail: 'Extract tables, wizards, and banners after 3 real uses.' },
      { code: '03', title: 'Tier 3: Multi-Surface', detail: 'Feed one token file into Next.js CSS and Expo mobile.' },
      { code: '04', title: 'Lean Governance', detail: 'Name one owner and delete dead variants during PR review.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Smart **design systems for startups** start with ~12 semantic tokens and six core UI primitives in Version 1, not a 90-part library. You get clean screens in two days, protect MVP speed, and build a larger kit only after live users prove your workflow.',
    },
    {
      type: 'p',
      text: 'Early teams fall into two opposite traps. Some skip shared tokens completely, leaving five grays, three button heights, and broken mobile padding across ten routes. Others pause coding for weeks to polish theme toggles and Storybook sites for features buyers drop after launch.',
    },
    {
      type: 'p',
      text: 'In our [product design services](/services/product-design) and [MVP development sprints](/services/mvp-development), we match UI scope strictly to your stage. Our sibling guide walks through the full [product design process](/blog/product-design-process-discovery-to-dev-ready-ui) from discovery to handoff. Here we cover exact timing thresholds and code boundaries for your component kit.',
    },
    {
      type: 'h2',
      id: 'three-maturity-tiers',
      text: 'Three maturity tiers in design systems for startups',
    },
    {
      type: 'p',
      text: 'A component kit is a delivery tool, not an art trophy. Match its size to your engineer count, your live route count, and whether you ship both web and mobile apps.',
    },
    {
      type: 'image',
      src: '/diagrams/design-systems-for-startups-when-to-build-one-maturity.svg',
      alt: 'Three-tier maturity chart of design systems for startups from V1 tokens to multi-app sync',
      caption: 'Tier 1 ships V1 with 12 tokens and 6 controls. Tier 2 extracts repeated domain modules. Tier 3 syncs web and mobile tokens.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Decision matrix for sizing your UI system by startup stage.',
      columns: ['Tier', 'Team & app footprint', 'What to build now', 'What to skip for later'],
      rows: [
        ['Tier 1: V1 Token Kit', '1–3 devs, 1 MVP web app, < 15 routes.', '12 semantic tokens + 6 core accessible primitives.', 'Docs sites, white-label themes, custom chart kits.'],
        ['Tier 2: Domain Kit', '3–8 devs, parallel PRs, 15–50 routes.', 'Shared wizards, filter bars, RBAC banners, data tables.', 'Cross-brand theme engines nobody pays for yet.'],
        ['Tier 3: Multi-Surface', 'Next.js web + iOS/Android app + bilingual UI.', 'W3C JSON or Figma Variables feeding CSS and Expo.', 'Forcing desktop web menus onto native mobile screens.'],
      ],
    },
    {
      type: 'h2',
      id: 'v1-token-kit-and-six-primitives',
      text: 'What goes into a 48-hour V1 token kit and six core primitives',
    },
    {
      type: 'p',
      text: 'Before product-market fit, your team can lock visual order in 48 hours. Name tokens by **role** rather than raw shade numbers. A raw list like `slate-100` to `slate-950` still leaves developers guessing which gray fits a card border versus helper text.',
    },
    {
      type: 'p',
      text: 'Set ~12 role tokens in [Figma Variables](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma). Cover page background, card surface, modal surface, border, primary text, muted text, brand action, success, warning, danger, radius, and focus ring. Then build six core reusable controls:',
    },
    {
      type: 'ol',
      items: [
        '**Button:** Primary, secondary, ghost, and danger styles with a loading lock so double clicks never fire twice.',
        '**Field input & select:** Paired with a visible `<label>`, helper note, and inline validation slot.',
        '**Surface card:** One consistent border, padding scale, and header slot for dashboards and settings.',
        '**Modal & mobile sheet:** Centered dialog at `1440px` that turns into a bottom sheet on `390px` phones.',
        '**Status badge:** Color-plus-text pills (`Draft`, `Pending`, `Paid`, `Overdue`, `Void`) that never rely on color alone.',
        '**Data row / table cell:** Clean text truncation, right-aligned numbers, and safe row action targets.',
      ],
    },
    {
      type: 'p',
      text: 'Bake [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) rules into those six controls once. Set `:focus-visible` keyboard rings, `4.5:1` text contrast, and `24×24 CSS px` minimum hit sizes so new screens pass baseline checks automatically.',
    },
    {
      type: 'h2',
      id: 'figma-to-css-and-ts',
      text: 'Mapping Figma Variables directly to CSS and TypeScript props',
    },
    {
      type: 'p',
      text: 'Systems break when Figma names a layer `Btn / Brand-2` while code uses `<Button kind="ctaBlue">`. Keep identical names across Figma, CSS variables, and TypeScript props, following the [W3C Design Tokens format](https://tr.designtokens.org/format/).',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'One semantic token map powering Next.js CSS variables and React variant props.',
      code: `// tokens.css matches Figma Variables 1:1.
// --surface-page, --surface-card, --text-primary, --action-primary.

// Button.tsx matches Figma Variant names 1:1.
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps {
  variant?: ButtonVariant;
  isLoading?: boolean;
  children: React.ReactNode;
}`,
    },
    {
      type: 'p',
      text: 'Notice how light that setup stays. You do not need a custom token compiler or private npm package in Month 1. One `tokens.css` file and six `.tsx` files inside `components/ui/` keep a small startup aligned.',
    },
    {
      type: 'h2',
      id: 'what-to-skip-pre-pmf',
      text: 'Four scope traps startups should skip before product-market fit',
    },
    {
      type: 'p',
      text: 'Protecting runway means cutting decorative scope without cutting code quality, as shown in our [MVP build guide](/blog/what-is-an-mvp-and-how-do-you-build-one). Defer these four items until paying users prove demand:',
    },
    {
      type: 'ul',
      items: [
        '**Public doc portals:** Updating external doc sites steals days from shipping when three devs share one repo.',
        '**White-label themes:** Partner palettes double contrast QA across every badge and state. Ship one crisp theme first.',
        '**Custom date pickers:** Style headless accessible primitives (like Radix UI) with your tokens instead of coding ARIA trees from scratch.',
        '**Early abstraction:** Follow the Rule of Three. Keep a special card local until three real routes need it.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-glitz-proof',
      text: 'Shipped proof: shared UI rules across Glitz web, quiz, and Expo',
    },
    {
      type: 'p',
      text: 'You can inspect staged token growth across our [client case studies](/case-studies), including [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, California (`935 W San Marcos Blvd, Suite 101`). Instead of pausing launch for a giant style book, our team built tokens around the revenue flows buyers use most.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/special-events-quiz.webp',
      alt: 'Glitz & Glamour Studio 3-step Special Event Quote Micro-Quiz built from shared UI tokens',
      caption: 'Glitz’s 3-step Special Event Quote Micro-Quiz shares the exact surface, badge, and input primitives used in booking and contracts.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Those primitives scaled across four live surfaces. First came the `Next.js 16.1.1` and Tailwind CSS `^4` storefront (`64 of 69` sitemap URLs indexed; `266 clicks` and `11,851 impressions` over 90 days as of Dec 1, 2026) and the 3-step Quote Micro-Quiz.',
    },
    {
      type: 'p',
      text: 'Next came the **7-stage section review (29 granular mobile steps) across 31 English/Spanish contract clauses and 23 tap-to-initial checkpoints**, plus the `Expo ~54.0.0` (`React Native 0.81.5`) app (`com.glitzandglamours.member`). Auto Layout buttons handled longer Spanish text cleanly, while native screens kept smooth OS gestures over our [shared backend for web and mobile](/solutions/web-mobile-shared-backend).',
    },
    {
      type: 'h2',
      id: 'signals-to-upgrade',
      text: 'Four engineering signals that justify a full component library',
    },
    {
      type: 'p',
      text: 'Upgrade from Tier 1 to Tier 2 or Tier 3 when your repo shows real friction, not because you raised funding:',
    },
    {
      type: 'ol',
      items: [
        '**Parallel PR collisions:** Two or more devs ship features in the same week and build competing modals, filters, or toasts.',
        '**Web and mobile drift:** Buyers moving across your [web application](/services/web-application-development), [customer self-service portal](/solutions/customer-self-service-portal), and [mobile app](/services/mobile-app-development) see mismatched statuses.',
        '**Repeated a11y bugs:** Reviews keep catching missing focus rings, low-contrast pills, or broken `390px` drawers.',
        '**Slow onboarding:** New hires ask which card or input is current because one-off CSS overrides clutter the repo.',
      ],
    },
    {
      type: 'h2',
      id: 'lightweight-governance',
      text: 'Lightweight governance to keep Figma and React in sync',
    },
    {
      type: 'p',
      text: 'Even a 20-part Tier 2 kit rots without an owner. Give one frontend lead or designer 30 minutes a week to check UI pull requests, delete dead Figma variants, and block raw hex codes in CSS.',
    },
    {
      type: 'p',
      text: 'Need help setting up a V1 token kit, auditing a messy UI, or syncing web and mobile components? Check our [fixed project quotes and monthly retainers](/pricing). Every engagement runs on a written fixed project quote with zero hourly billing and 100% ownership of your Figma files and code.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Figma Learn — Guide to Variables in Figma](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma) — Color, spacing, and boolean tokens for UI kits.',
        '[W3C Design Tokens Community Group — Design Tokens Format Module](https://tr.designtokens.org/format/) — Shared JSON token format across web and native apps.',
        '[W3C — WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) — Contrast, keyboard focus, and 24×24 CSS px target standards.',
      ],
    },
    {
      type: 'cta',
      title: 'Want clean startup UI tokens without weeks of Figma bloat?',
      text: 'Send us your current product screens or MVP scope. We will scope the right Tier 1 or Tier 2 kit under a fixed project quote within one business day.',
      ctaLabel: 'Scope your UI token kit',
      href: '/contact?service=product-design',
    },
  ],
  faqs: [
    {
      question: 'Should a pre-seed startup build a full design system before launching V1?',
      answer:
        'No. Spend two days setting up ~12 semantic tokens and six accessible controls (button, input, card, modal, badge, row). Put the rest of your budget into proving your core user flow.',
    },
    {
      question: 'How is a lean token kit different from a static Figma UI kit?',
      answer:
        'A static UI kit is just pictures in Figma. A lean token kit maps Figma Variables 1:1 to CSS custom properties and React props so code and design stay synced.',
    },
    {
      question: 'Can Next.js web and React Native / Expo share the same design system?',
      answer:
        'Yes, at the token and type layer. Share colors, spacing, type scale, and status labels, while keeping HTML/CSS on web and native gestures on iOS and Android.',
    },
    {
      question: 'How do you clean up an existing startup app that has inconsistent UI?',
      answer:
        'Add semantic CSS variables and build the six core primitives first. Swap old screens route-by-route during normal sprints instead of freezing feature work.',
    },
    {
      question: 'Who owns the Figma token library and React components you build?',
      answer:
        'Your company owns 100% of the Figma workspace, variable collections, and React component code upon final payment under a fixed project quote.',
    },
  ],
};
