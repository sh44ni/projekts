import type { ServiceItem } from '../types';

export const productDesignService: ServiceItem = {
  slug: 'product-design',
  title: 'Product design (UI/UX)',
  h1: 'Product design services for web & mobile software',
  seoTitle: 'Product Design Services — Dev-Ready Figma & UX Flows',
  ogTitle: 'Product Design Services: Flows, Edge States & Dev-Ready Figma',
  metaDescription:
    'Product design services delivering clickable Figma flows, 29-step edge-state wizards, and WCAG 2.2 UI tokens on a fixed quote. Request a design scope.',
  author: 'christian-lavalle',
  reviewedBy: 'zeeshan-khan',
  reviewerId: 'zeeshan-khan',
  primaryKeyword: 'product design services',
  secondaryKeywords: [
    'UI/UX design services',
    'Figma prototype design',
    'SaaS UX audit',
    'design system handoff',
    'accessible web app UI',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  sources: [
    {
      label: 'W3C Web Content Accessibility Guidelines (WCAG) 2.2',
      url: 'https://www.w3.org/TR/WCAG22/',
      claim: 'Contrast thresholds, keyboard focus visibility, and minimum 24 by 24 CSS pixel pointer targets.',
    },
    {
      label: 'Figma Learn: Guide to Variables in Figma',
      url: 'https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma',
      claim: 'Semantic color, spacing, and type tokens structured for 1:1 CSS variable mapping.',
    },
    {
      label: 'Apple Human Interface Guidelines: Accessibility',
      url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
      claim: 'Mobile touch targets of at least 44 by 44 points and clear visual hierarchy.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/contract-signing-wizard.webp',
      note: 'Shipped 7-stage / 29-step bilingual EN/ES contract wizard with 23 initial checkpoints for Glitz & Glamour Studio in San Marcos, CA.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/special-events-quiz.webp',
      note: 'Shipped 3-step Special Event Quote Micro-Quiz modal qualifying bridal and group event inquiries.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/riseup.md',
      note: '5-macro / 15-Kanban stage CRM workflow, SLA timers, and 13-scenario / 103-page Letter PDF Proposal Studio parity.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/telal.md',
      note: 'Bilingual English/Arabic RTL dashboard and 3-decimal OMR currency layout in Telal Al-Bidaya v2.',
    },
  ],
  pricingModel: 'project',
  shortLine:
    'User flows, clickable Figma prototypes, and clear UI token systems your engineers can build fast without guessing.',
  tags: ['UX flows', 'Figma prototypes', 'Design systems'],
  preview: 'design-canvas',
  previewCaption:
    'Illustrative design token board and clickable Figma states mapped 1:1 to CSS rules.',
  workbenchH2:
    'Product design services that cover every edge state before coding starts',
  painPointsHeading:
    'Signs your team needs product design services before the next sprint',
  whatWeBuildHeading: 'Product design services & Figma systems we build',
  useCasesHeading:
    'UI/UX workflows and edge states our product design services solve',
  heroScene: {
    src: '/services/product-design.webp',
    alt: 'Product design services desk with wireframe flows, color contrast swatches, and Figma token layout',
    contextLabel: 'Figma flows & UI token kits',
    caption: 'Clickable prototypes, token sets, and edge states built alongside full-stack engineers.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Product Systems Lead',
  proboTip:
    'We design loading, empty, error, and role-locked states up front so developers never guess mid-sprint.',
  contactScene: 'listen',
  intro:
    'Our product design services turn rough workflow notes into user flows, clickable Figma prototypes, and token-based UI kits your engineers can ship right away. We map empty, loading, error, mobile, and bilingual states under a fixed project quote with full Figma file ownership and zero hourly billing.',
  painPoints: [
    {
      title: 'Pretty mockups skip real edge cases',
      detail:
        'Most design files show five neat rows on a giant monitor. Developers are left to invent empty tables, error alerts, slow-load states, and mobile stacking mid-sprint.',
    },
    {
      title: 'Vague flows cause costly code rewrites',
      detail:
        'Finding a broken checkout step or confusing wizard after backend work begins costs far more than testing a clickable Figma flow with real users first.',
    },
    {
      title: 'One-off screens bloat your frontend CSS',
      detail:
        'Without shared type scales, spacing rules, and button states, every new screen drifts. Reviews drag out and simple UI updates take days.',
    },
    {
      title: 'Designers work far away from code constraints',
      detail:
        'Screens drawn in a vacuum ignore API limits, form rules, and bilingual text growth. Your team then wastes sprint time cutting scope to make layouts fit.',
    },
  ],
  whatWeBuild: [
    'Task flows, site maps, and role matrices that turn rough notes into clear user steps.',
    'Clickable desktop and mobile Figma prototypes you can test with buyers, staff, or investors.',
    'Token-based UI kits using [Figma Variables](https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma) for color, type, spacing, and focus rings.',
    'Targeted UX audits and screen fixes that cut form drop-offs in live web and mobile apps.',
  ],
  deliverables: [
    'End-to-end user flow diagrams showing branches, role locks, and error recovery paths.',
    'Clean Figma workspace built with Auto Layout, named layers, and interactive prototypes.',
    'UI token and component guide covering hover, focus, disabled, loading, and error states.',
    'Edge-state checklist for 1440px desktop, 390px mobile, keyboard input, and long text.',
  ],
  useCases: [
    {
      title: 'Multi-step mobile wizards & legal checkpoints',
      body:
        'Long forms fail on phones when users lose their place. We split dense agreements and onboarding tasks into clear steps with saved progress and plain error copy.',
      example:
        'Shipped for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA: a 7-stage (29-step) English and Spanish contract wizard across 31 clauses and 23 tap-to-initial checks—see [bilingual contract signing](/solutions/bilingual-contract-signing).',
    },
    {
      title: 'Dense operational CRMs & PDF print parity',
      body:
        'Staff boards need clear stage badges, fast filters, and role locks. Client quotes also need screen layouts that match exported PDF pages without cut-off tables.',
      example:
        'Built for Rise Up Roofing in California: a 5-macro, 15-Kanban stage CRM with 24h–168h SLA badges and a Proposal Studio verified across 13 scenarios and 103 Letter PDF pages.',
    },
    {
      title: 'Customer portals & empty-state guidance',
      body:
        'First-time portal users often face blank dashboards. We design empty states that point to the exact next task, clear upload checks, and safe status views.',
      example:
        'Pair clean UI flows directly with a scoped [customer self-service portal](/solutions/customer-self-service-portal) so buyers track records and files without calling support.',
    },
    {
      title: 'Bilingual & right-to-left (RTL) interfaces',
      body:
        'Spanish legal clauses run longer than English, and Arabic flips the full layout grid. We test real translated strings and currency rules before code starts.',
      example:
        'Shipped in Telal Al-Bidaya v2 in Muscat: full English and Arabic RTL switching, 3-decimal OMR rent ledgers, and 7-section contract forms.',
    },
  ],
  comparison: {
    title: 'Figma design system handoff vs static agency mockups',
    intro:
      'Clear UI specs cut build time because engineers never stop mid-sprint to ask how a button, table, or form behaves.',
    columns: ['Handoff layer', 'Static agency mockups', 'Projekts Vision Figma handoff'],
    rows: [
      [
        'Tokens & styles.',
        'Hard-coded hex values scattered across frames.',
        'Semantic surface, text, border, and spacing variables mapped 1:1 to CSS.',
      ],
      [
        'Component states.',
        'Default happy-path view only.',
        'Default, hover, focus-visible, loading, disabled, and inline error variants.',
      ],
      [
        'Viewport rules.',
        'One desktop width; mobile left to guesswork.',
        'Auto Layout rules tested at 1440px desktop and 390px mobile widths.',
      ],
      [
        'Data & edge states.',
        'Short placeholder words that never wrap.',
        'Empty lists, expired links, role locks, and real EN/ES or EN/AR text lengths.',
      ],
    ],
  },
  bodySections: [
    {
      id: 'ux-audit-existing-products',
      h2: 'When does a live web app need a UX audit instead of a redesign?',
      paragraphs: [
        'Run a focused UX audit when users abandon forms, misclick crowded mobile tables, or message support for routine actions while your underlying product works. Tracing live drop-offs produces ranked wireframe fixes that reduce friction in small low-risk deploys without pausing roadmaps for a full visual rebrand.',
        'We inspect live screen recordings or funnel steps alongside your current code constraints. You get clear before-and-after flows that our engineers—or your own staff—can ship in small, low-risk updates.',
      ],
      h3s: [
        {
          title: 'Form & checkout friction cuts',
          text: 'Trim redundant inputs, keep typed values safe when an error fires, and stop mobile keyboards from hiding the submit button.',
        },
        {
          title: 'Navigation & role clarity',
          text: 'Separate routine daily tasks from admin settings and destructive actions so new staff learn the interface in minutes.',
        },
      ],
    },
    {
      id: 'accessibility-and-engineering-sync',
      h2: 'How do WCAG 2.2 accessibility and engineer handoff prevent rework?',
      paragraphs: [
        'Every Figma file locks contrast ratios, visible focus rings, input labels, and touch targets (`24x24` CSS px per [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) and `44x44` pt per [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility)) alongside senior developer feasibility reviews. Catching API limits and bilingual RTL layout rules inside Figma prevents expensive backend rewrites mid-sprint.',
        'Because our designers sit beside the engineers who ship [startup MVP builds](/services/mvp-development), [web applications](/services/web-application-development), [mobile apps](/services/mobile-app-development), and [custom software](/services/custom-software-development), we validate every state early. Read our [product design discovery-to-UI guide](/blog/product-design-process-discovery-to-dev-ready-ui) and [startup design systems guide](/blog/design-systems-for-startups-when-to-build-one) for deeper examples.',
      ],
    },
    {
      id: 'scope-boundaries-and-acceptance',
      h2: 'How much do product design services cost and what is included?',
      paragraphs: [
        'Illustrative Phase 1 planning bands for UI/UX and product design run **$4,000–$12,000**, covering task flows, clickable desktop and 390px mobile Figma prototypes, edge states, and semantic design tokens—final pricing is a written fixed quote after scoping. Upon completion, your company owns 100% of the Figma files and exported assets.',
        'Before final handoff, we walk through the primary task with you using realistic records, a 390px mobile frame, keyboard tabbing, and a recoverable error state. Review how fixed quotes work on our [pricing page](/pricing) or send your notes via [contact](/contact?service=product-design).',
      ],
    },
  ],
  stack: [
    {
      name: 'Figma Auto Layout & Variables',
      why: 'Mirrors real CSS Flexbox and Grid rules so screens move cleanly into Next.js and React Native.',
    },
    {
      name: 'Semantic design tokens',
      why: 'Keeps type scales, contrast pairs, radii, and spacing consistent across web and mobile views.',
    },
    {
      name: 'Clickable task prototypes',
      why: 'Lets founders, staff, and buyers test the real workflow before you fund backend sprints.',
    },
    {
      name: 'Engineer feasibility checks',
      why: 'Senior developers review wireframes early to flag slow queries or tricky third-party API rules.',
    },
  ],
  timeline: [
    {
      label: 'Stage 01',
      title: 'Task flows & role rules',
      body: 'Map user goals, permissions, bilingual text needs, and edge cases in one clear diagram.',
    },
    {
      label: 'Stage 02',
      title: 'Low-noise wireframes',
      body: 'Lock screen hierarchy, navigation, and form steps with real copy—never fake Latin filler.',
    },
    {
      label: 'Stage 03',
      title: 'High-craft UI & prototype',
      body: 'Design desktop and mobile screens, empty/error states, and a clickable Figma prototype.',
    },
    {
      label: 'Stage 04',
      title: 'Tokens & developer handoff',
      body: 'Deliver clean Figma files, token tables, and a live walkthrough for your build team.',
    },
  ],
  costDrivers: {
    title: 'What shapes UI/UX & product design fixed quotes',
    status: 'Illustrative $4k–$12k band',
    steps: [
      {
        code: '01',
        title: 'Workflows & user roles',
        detail: 'Single buyer funnel vs multi-role customer, staff, and admin portals.',
      },
      {
        code: '02',
        title: 'States & localization',
        detail: 'Multi-step wizards, PDF print layouts, and EN/ES or EN/AR RTL parity.',
      },
      {
        code: '03',
        title: 'Component kit depth',
        detail: 'Lean MVP token sheet vs a full multi-product design system.',
      },
      {
        code: '04',
        title: 'Audit vs greenfield',
        detail: 'Targeted UX teardown of a live app vs designing a new product from zero.',
      },
    ],
  },
  processSummary: [
    'Map user tasks, permissions, and edge cases before drawing polished screens.',
    'Test layout and form steps fast with wireframes and real product copy.',
    'Build responsive Figma components, UI tokens, and clickable prototypes.',
    'Hand over full Figma ownership with an engineer walkthrough of every state.',
  ],
  proofPillarId: 'contract-wizard',
  proofScreens: ['contracts', 'special-events-quiz', 'wallet-pass', 'services-catalog'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: [
    'mvp-development',
    'web-application-development',
    'mobile-app-development',
    'custom-software-development',
  ],
  relatedPostSlugs: [
    'product-design-process-discovery-to-dev-ready-ui',
    'design-systems-for-startups-when-to-build-one',
    'web-app-vs-website-which-does-your-business-need',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do your product design services cost?',
      answer:
        'Illustrative Phase 1 planning bands run $4,000–$12,000 for UX audits, clickable Figma prototypes, and UI token kits under a written fixed quote after scoping—never hourly billing. Ongoing product design support can run on a flat monthly plan—see [fixed quotes and monthly plans](/pricing).',
    },
    {
      question: 'Can we hire you for Figma UI/UX design before committing to code?',
      answer:
        'Yes. Many teams commission standalone flows and a clickable Figma prototype first. You can test the workflow with users, pitch investors, or take the spec to any engineering team.',
    },
    {
      question: 'Do you design empty, loading, error, and permission states?',
      answer:
        'Yes. Every scope covers empty tables, loading skeletons, inline form errors, expired links, role locks, and 390px mobile views so developers never guess mid-sprint.',
    },
    {
      question: 'Who owns the Figma workspace and design tokens after delivery?',
      answer:
        'Your company owns 100% of the Figma files, components, variables, and exported assets upon final milestone payment under our agreement.',
    },
    {
      question: 'Can you work inside our current brand colors and logo?',
      answer:
        'Yes. We keep your existing logo and palette while tuning text contrast, type scales, and spacing so forms and dashboards meet WCAG 2.2 readability rules.',
    },
    {
      question: 'How do review rounds work under a fixed design quote?',
      answer:
        'We review structure at the wireframe milestone first and visual polish on the clickable Figma prototype second. Locking layout early keeps revisions fast and predictable.',
    },
    {
      question: 'Do you support bilingual English/Spanish or Arabic RTL product UI?',
      answer:
        'Yes. We have shipped English/Spanish mobile contract wizards for Glitz & Glamour Studio and English/Arabic RTL dashboards for Telal Al-Bidaya, testing real translated strings in Figma.',
    },
    {
      question: 'Can your engineers build the web or mobile app from the Figma kit?',
      answer:
        'Yes. Our developers review feasibility during the design phase, so moving into [web application development](/services/web-application-development) or [mobile app builds](/services/mobile-app-development) needs zero handoff translation.',
    },
  ],
  published: true,
};
