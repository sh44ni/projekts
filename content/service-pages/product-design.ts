import type { ServiceItem } from '../types';

export const productDesignService: ServiceItem = {
  slug: 'product-design',
  title: 'Product design (UI/UX)',
  h1: 'Product design & UI/UX services',
  seoTitle: 'UI/UX & Product Design Services | Projekts Vision',
  metaDescription:
    'UI/UX design services delivering user flows, interactive Figma prototypes, edge-state coverage, UX audits, and dev-ready design systems without guesswork.',
  pricingModel: 'project',
  shortLine:
    'User flows, interactive Figma prototypes and production design systems engineers can ship cleanly.',
  tags: ['UX flows', 'Figma prototypes', 'Design systems'],
  preview: 'design-canvas',
  previewCaption:
    'Design systems, clickable Figma prototypes, and edge-case UI states engineered to map 1:1 into production code.',
  workbenchH2: 'Every edge state designed upfront so engineers ship fast without guessing',
  painPointsHeading: 'Where skipping product design slows down engineering twice',
  whatWeBuildHeading: 'Product design & UI/UX deliverables we craft',
  useCasesHeading: 'Every real-world UI state covered before coding begins',
  heroScene: {
    src: '/services/product-design.webp',
    alt: 'Overhead studio shot of a matte-black product design desk with wireframe sketches, color swatches, and stylus',
    contextLabel: 'Design systems & clickable Figma flows',
    caption: 'High-craft interfaces, token libraries, and edge-case states mapped 1:1 to production code.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Product Systems Lead',
  proboTip: 'We design loading, empty, error, and permission states upfront so engineers never guess mid-sprint.',
  contactScene: 'listen',
  // CONFIRM: Confirm named lead product designer attribution and portfolio credits.
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-11-27',
  intro:
    'Pretty mockups fall apart the moment a real user hits an empty dashboard, an expired link, a mobile keyboard covering the submit button, or a bilingual legal clause. Our UI/UX design services map real user tasks, clickable Figma prototypes, complete edge states, and clean component systems alongside practicing engineers—scoped under a written fixed project quote tailored to your screens and flows, with full Figma ownership and zero hourly billing.',
  painPoints: [
    {
      title: 'Happy-path Dribbble screens ignore real product edge cases',
      detail:
        'Design files show five idealized rows and leave developers inventing error alerts, empty states, pagination, and mobile stacking mid-sprint.',
    },
    {
      title: 'Unclear flows force expensive mid-build code rewrites',
      detail:
        'Discovering a confusing checkout step or broken multi-step wizard after backend engineering has started costs three times more to fix than testing a Figma prototype first.',
    },
    {
      title: 'Inconsistent components slow every new screen release',
      detail:
        'Without shared typography, spacing tokens, and button variants, every page looks slightly different and front-end CSS bloats quickly.',
    },
    {
      title: 'Disjointed handoff breaks between designers and engineers',
      detail:
        'Designs created in isolation ignore data constraints, validation rules, or responsive wrapping—forcing compromises when shipped live.',
    },
  ],
  whatWeBuild: [
    'Task flows, information architecture, and onboarding maps turning messy notes into clear user journeys',
    'Interactive high-fidelity Figma prototypes across desktop and mobile viewports for stakeholder & investor validation',
    'Tokenized UI design systems with typography, color contrast rules, form controls, and responsive grids',
    'Focused UX audits and screen redesigns diagnosing drop-offs inside existing web and mobile software',
  ],
  // CONFIRM: Confirm standard design deliverables and Figma handover format.
  deliverables: [
    'User journey maps and end-to-end task flows highlighting branches, permissions, and failure paths',
    'Clickable Figma prototype organized into clean pages with named styles and auto-layout components',
    'Component & token library documenting typography, colors, spacing, hover/focus rings, and breakpoints',
    'Comprehensive edge-state specification (empty, loading, error, validation, and role-restricted UI)',
  ],
  useCases: [
    {
      title: 'Empty states that guide first-time action',
      body:
        'When a new account has zero bookings, contracts, or records, empty panels teach the exact next click instead of leaving users staring at blank tables.',
    },
    {
      title: 'Loading & optimistic feedback states',
      body:
        'Skeleton layouts, disabled double-submit protections, and subtle progress cues keep slow connections calm and predictable.',
    },
    {
      title: 'Inline validation & recovery states',
      body:
        'Expired contract links (`/void`), missing fields, and payment retries speak plainly without wiping everything the user already typed.',
      example:
        'Shipped across [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio): 10-phase EN/ES Contract Wizard, 3-step Quote Micro-Quiz, digital Wallet card, and catalog UX.',
    },
    {
      title: 'Role & permission boundaries',
      body:
        'Admin, staff coordinator, and customer views keep destructive actions protected and visually distinct from routine controls.',
    },
  ],
  comparison: {
    title: 'Design system handoff: what engineers receive from Figma',
    intro:
      'Clean UI design shortens frontend build schedules because every token and edge behavior is agreed before code starts.',
    columns: ['Figma deliverable', 'What is specified', 'How it speeds engineering'],
    rows: [
      ['Color & type tokens', 'Semantic surface, border, text, accent & heading ramp variables', 'Maps 1:1 to CSS custom properties with accessible contrast'],
      ['Interactive component variants', 'Default, hover, focus-visible, disabled, loading & error controls', 'Prevents duplicated one-off buttons and broken keyboard focus'],
      ['Responsive layout specs', 'Exact 1440px desktop and 390px mobile stacking & spacing behavior', 'Eliminates horizontal overflow and mobile clipping fixes'],
      ['Edge-state matrices', 'Empty lists, expired tokens, permission locks & bilingual text expansion', 'Zero mid-sprint pauses waiting on missing screens'],
    ],
  },
  bodySections: [
    {
      id: 'ux-audit-existing-products',
      h2: 'UX audits for live web & mobile products leaking conversions',
      // CONFIRM: Confirm typical turnaround timeframe for standalone UX audits.
      paragraphs: [
        'If you already run a live portal, SaaS dashboard, or checkout flow where users abandon forms halfway or repeatedly message support for help, you do not need a ground-up brand overhaul. A targeted **UX audit** traces step-by-step drop-offs, form clutter, mobile tap issues, and unclear hierarchy—delivering prioritized wireframe fixes your engineers (or ours) can ship immediately.',
      ],
    },
    {
      id: 'accessibility-and-engineering-sync',
      h2: 'Accessibility fundamentals & tight handoff into engineering',
      // CONFIRM: Confirm target WCAG conformance level committed across standard UI engagements.
      paragraphs: [
        'We design interfaces around readable type scale, high text contrast, clear focus outlines, descriptive form labels, and touch-friendly target spacing rather than treating accessibility as a late checkbox.',
        'Because our designers build inside the same team shipping [MVP development](/services/mvp-development), [web applications](/services/web-application-development), and [custom software](/services/custom-software-development), flows stay realistic to build on budget and schedule.',
      ],
    },
  ],
  stack: [
    {
      name: 'Figma components & Auto Layout',
      why: 'Mirrors real flexbox/grid constraints in CSS so responsive layouts translate cleanly to Next.js and React Native.',
    },
    {
      name: 'Semantic token variables',
      why: 'Single-source typography, color, radius, and spacing tokens ready for dark/light surfaces and rapid styling updates.',
    },
    {
      name: 'Interactive prototyping',
      why: 'Lets founders, staff, and early buyers click through real tasks before committing engineering milestones.',
    },
    {
      name: 'Engineering feasibility reviews',
      why: 'Senior developers review prototypes during design sprints to catch costly data or API assumptions early.',
    },
  ],
  timeline: [
    {
      label: 'Stage 01',
      title: 'Flow mapping & goals',
      body: 'Clarify primary user tasks, edge-case rules, bilingual or brand needs, and engineering constraints.',
    },
    {
      label: 'Stage 02',
      title: 'Structural wireframes',
      body: 'Validate screen hierarchy, navigation, and form simplification rapidly—before spending polish time on colors.',
    },
    {
      label: 'Stage 03',
      title: 'High-fidelity Figma & prototype',
      body: 'Build responsive desktop + mobile components, edge states, and a clickable flow covering real copy (no lorem ipsum).',
    },
    {
      label: 'Stage 04',
      title: 'Design system & code handoff',
      body: 'Walk engineers through tokens, responsive rules, and every validation/error state before or alongside development.',
    },
  ],
  costDrivers: {
    title: 'What shapes UI/UX & product design fixed quotes',
    status: 'Fixed project quote',
    steps: [
      { label: '01 · Screens', title: 'Core workflows & roles', meta: 'Single customer funnel vs customer + admin portal' },
      { label: '02 · States', title: 'Multi-step & bilingual UI', meta: 'Wizards, micro-quizzes, EN/ES localization fit' },
      { label: '03 · Tokens', title: 'Design system depth', meta: 'Lean MVP kit vs reusable multi-product library' },
      { label: '04 · Audit', title: 'Existing product fixes', meta: 'Standalone UX teardown vs greenfield build' },
    ],
  },
  processSummary: [
    'Align on user outcomes, business constraints, and every critical product journey upfront.',
    'Validate navigation and screen layout fast with structural wireframes and real text.',
    'Craft responsive high-fidelity components, edge states, and clickable Figma flows.',
    'Deliver organized Figma ownership and walk builders through every responsive and interactive rule.',
  ],
  proofPillarId: 'contract-wizard',
  proofScreens: ['contract-signing-wizard', 'special-events-quiz', 'loyalty-wallet-pass', 'services-catalog'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['mvp-development', 'web-application-development', 'mobile-app-development', 'custom-software-development'],
  relatedPostSlugs: [
    'product-design-process-discovery-to-dev-ready-ui',
    'design-systems-for-startups-when-to-build-one',
    'what-is-an-mvp-and-how-do-you-build-one',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do UI/UX & product design services cost?',
      answer:
        'Design sprints, UX audits, and component kits are delivered under a written fixed project quote tailored to your screens and flows—zero hourly billing—with optional ongoing iteration on a monthly contract. See our [pricing policy](/pricing).',
    },
    {
      question: 'Can we hire Projekts Vision for product design before committing to development?',
      // CONFIRM: Confirm whether standalone design/discovery engagements are offered.
      answer:
        'Yes. Starting with clickable Figma screens and edge-state specifications lets you validate ideas with users or investors and get a tight engineering quote before writing code.',
    },
    {
      question: 'Do you design empty, loading, error, and permission states or only happy paths?',
      answer:
        'We design all real software states: empty views, validation errors, loading indicators, permission restrictions, and 390px mobile stacking so builders never improvise mid-sprint.',
    },
    {
      question: 'Who owns the Figma files and design system once complete?',
      answer:
        'Upon final payment under our standard agreement, your company owns the full Figma workspace files, component library, and exported assets cleanly.',
    },
    {
      question: 'Can you work inside our existing brand guidelines and logo system?',
      answer:
        'Yes. We adapt existing typography, palettes, and voice cleanly for product usability—improving contrast and component hierarchy without forcing an unrequested rebrand.',
    },
    {
      question: 'How do feedback rounds and revisions work on a fixed design quote?',
      answer:
        'We review at structural wireframe stage first, then again on clickable high-fidelity screens, settling layout questions early so visual refinement stays smooth and predictable.',
    },
    {
      question: 'How long does a typical UI/UX design sprint take?',
      answer:
        'Focused MVP or UX audit scopes finish quickly in written milestones, while full multi-role web and mobile design systems scale with screen and state complexity.',
    },
    {
      question: 'Can your engineers build directly from the Figma system afterward?',
      answer:
        'Yes—our developers collaborate during the design sprint itself so you can continue straight into [web application](/services/web-application-development), [mobile](/services/mobile-app-development), or [MVP build](/services/mvp-development) seamlessly.',
    },
  ],
  published: true,
};
