import type { BlogPost } from '../types';

export const productDesignProcessPost: BlogPost = {
  slug: 'product-design-process-discovery-to-dev-ready-ui',
  title: 'Product design process: turning rough workflow notes into dev-ready Figma UI',
  seoTitle: 'Product Design: Discovery to Dev-Ready UI | Projekts Vision',
  metaDescription:
    'Product design process from discovery to dev-ready Figma UI: task flows, edge-state specs, tokens, fixed project quotes, and engineering handoff.',
  excerpt:
    'Why pretty happy-path mockups stall engineering sprints—and how structured discovery, task flows, edge-state matrices, and tokenized Figma systems keep builds on budget.',
  category: 'Software & MVP',
  cluster: 'Product design',
  readingTime: '9 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-11-27',
  image: '/services/product-design.webp',
  ctaLabel: 'Book a UI/UX discovery sprint',
  published: true,
  relatedServiceSlug: 'product-design',
  relatedServiceSlugs: ['product-design', 'mvp-development', 'web-application-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'product-design',
  takeaways: [
    'Good product design retires ambiguity before code starts by locking task flows, desktop and mobile responsive rules, and every empty, loading, error, and permission state.',
    'Mapping tokenized Figma components alongside senior engineers eliminates mid-sprint guessing and prevents costly UI rewrites.',
    'UI/UX engagements are scoped under written fixed project quotes with full Figma file ownership and zero hourly billing.',
  ],
  diagram: {
    title: 'Discovery to Dev-Ready Figma Cadence',
    status: 'Design system loop',
    steps: [
      { code: '01', title: 'Task & Role Discovery', detail: 'Map real operator jobs, data constraints & edge rules' },
      { code: '02', title: 'Structural Wireframes', detail: 'Verify navigation, form flow & info hierarchy rapidly' },
      { code: '03', title: 'Tokenized UI & States', detail: 'Design 1440px/390px frames + empty, error & lock states' },
      { code: '04', title: 'Prototype & Handoff', detail: 'Click-test with stakeholders & sync 1:1 with engineers' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'info',
      title: 'Why happy-path mockups cost twice as much in engineering',
      text: 'A showcase gallery screen with five neat rows and clean placeholder text tells a developer almost nothing about production behavior. When empty states, mobile keyboard overlap, long bilingual labels, validation errors, and role permissions are skipped during design, engineers end up inventing UX decisions mid-sprint—or rebuilding completed screens weeks later.',
    },
    {
      type: 'p',
      text: 'Most software delays do not happen because engineers type slowly. They happen because teams jump into coding off vague descriptions or decorative mockups that collapse the moment a real customer enters messy data, loses connectivity, or taps an expired link on a small phone screen.',
    },
    {
      type: 'p',
      text: 'A disciplined **product design process** bridges rough operational notes and clean production code. Through our [product design services](/services/product-design), we pair UX architecture directly with the engineers building [MVP development sprints](/services/mvp-development), [web applications](/services/web-application-development), and [custom software platforms](/services/custom-software-development)—turning assumptions into clickable, edge-tested Figma systems before milestone coding begins.',
    },
    {
      type: 'h2',
      id: 'four-stage-product-design-workflow',
      text: 'The four stages from raw discovery notes to dev-ready Figma handoff',
    },
    {
      type: 'p',
      text: 'Skipping straight to colors and typography on day one locks flawed assumptions inside polished pixels. Separating structural decisions from visual craft keeps feedback fast and inexpensive.',
    },
    {
      type: 'ol',
      items: [
        '**Stage 1 — Task flow & boundary discovery:** Audit current spreadsheets, forms, or support threads to map every distinct user role, branching condition, and legal or payment constraint before drawing a single box.',
        '**Stage 2 — Low-fidelity structural wireframes:** Lock screen hierarchy, step counts, table columns, and mobile navigation patterns while edits take minutes rather than hours.',
        '**Stage 3 — High-fidelity components & edge-state matrices:** Apply semantic color, type, and spacing tokens across desktop and mobile viewports—explicitly designing empty, loading, inline error, expired-token, and permission-denied states.',
        '**Stage 4 — Clickable prototype & engineering feasibility sync:** Walk stakeholders through realistic copy and tasks while senior engineers review API, database, and accessibility readiness prior to build kickoff.',
      ],
    },
    {
      type: 'h2',
      id: 'what-makes-figma-truly-dev-ready',
      text: 'What separates decorative UI files from truly dev-ready Figma systems',
    },
    {
      type: 'p',
      text: 'Engineers do not need dramatic slide presentations; they need unambiguous specifications that translate directly into CSS custom properties, React components, and predictable server validation feedback.',
    },
    {
      type: 'table',
      caption: 'Decorative mockups vs dev-ready Figma systems delivered for engineering',
      columns: ['Design artifact', 'Decorative mockup (Causes rework)', 'Dev-ready Figma system (Ships cleanly)'],
      rows: [
        [
          'Typography & color',
          'Hardcoded hex values and arbitrary font sizes per frame',
          'Semantic surface, text, border, accent & heading ramp variables',
        ],
        [
          'Component states',
          'Default button and happy-path table rows only',
          'Default, hover, focus-visible, disabled, loading & error variants',
        ],
        [
          'Copy & localization',
          'Short placeholder labels that break when translated',
          'Real domain copy tested against longer English and Spanish text',
        ],
        [
          'Responsive breakpoints',
          'Desktop 1440px screens only; mobile left to developer guess',
          'Explicit 1440px desktop and 390px mobile stacking & tap specs',
        ],
        [
          'Failure & permission paths',
          'Omitted entirely from design file',
          'Empty states, inline field errors, expired tokens & role restrictions',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'edge-states-every-serious-product-must-design',
      text: 'Five unglamorous UI states that decide real product usability',
    },
    {
      type: 'p',
      text: 'Users rarely judge software when everything works smoothly. Trust is won or lost in the awkward moments—first login, slow networks, rejected inputs, and bilingual edge cases.',
    },
    {
      type: 'ul',
      items: [
        '**Zero-data empty states:** A brand-new branch account or customer dashboard with zero bookings should guide the exact first action clearly instead of displaying an unexplained blank grid.',
        '**Loading skeletons & double-submit protection:** Buttons processing payments, contract signatures, or file uploads need clear busy feedback and disabled lockouts so impatient taps never fire duplicate requests.',
        '**Inline validation without wiped forms:** If an applicant misses one required field or enters an invalid date, error copy should sit right beside the field while preserving everything else already typed.',
        '**Recoverable expired or voided states:** Time-sensitive links, booking tokens, and voided legal agreements must explain clearly what happened and how the user or staff member recovers safely.',
        '**Role-separated destructive actions:** Staff override toggles, archive controls, and permanent deletions need clear visual separation and confirmation prompts distinct from routine edits.',
      ],
    },
    {
      type: 'h2',
      id: 'real-ux-craft-in-production',
      text: 'How upfront UX architecture solved a complex bilingual contract flow',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/contract-signing-wizard.webp',
      alt: 'Glitz & Glamour Studio 10-phase bilingual Contract Signing Wizard mobile and web UX flow',
      caption:
        'Dev-ready UX in production: Glitz & Glamour Studio’s 10-phase English/Spanish Contract Wizard broke dense legal terms into 7 readable sections with 23 tap-to-initial checkpoints and automatic 50% retainer calculation.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'A real-world example sits inside our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio). Bridal and quinceanera clients previously received static offline PDF agreements in English, struggled to read tiny print on phones, and messaged staff repeatedly about 50% deposit rules. Treating that workflow as a structured UX problem—rather than slapping a signature box onto a long PDF—changed completion cleanly.',
    },
    {
      type: 'p',
      text: 'By breaking the agreement into a guided **10-phase bilingual wizard** across four templates (`GGS-SVC-001`, `002`, `001ES`, `002ES`), clients review seven clear sections in English or Spanish, confirm 23 tap-to-initial checkpoints cleanly on mobile, see exact server-verified 50% retainer splits before signing via canvas or six font styles, and generate archived PDFs in MinIO storage with recoverable `/void` state handling. The same UX rigor shaped Glitz’s 3-step Quote Micro-Quiz, native Apple and Google Wallet loyalty cards, and front-desk AI takeover controls (`isTakenOver`).',
    },
    {
      type: 'h2',
      id: 'ux-audits-for-existing-products',
      text: 'Using focused UX audits to fix live apps leaking conversions',
    },
    {
      type: 'p',
      text: 'Not every product needs a blank-slate redesign. When an existing SaaS dashboard, booking checkout, or operational portal already has active users—yet drop-offs cluster at specific steps or staff constantly answer basic support questions—a targeted **UX audit** is faster and far cheaper than starting over.',
    },
    {
      type: 'p',
      text: 'During an audit, we walk through every primary user loop on both desktop and mobile viewports, catalog form friction, confusing hierarchy, broken keyboard focus order, and missing feedback cues, and deliver prioritized wireframe fixes that engineering teams can ship immediately without disrupting live accounts. Pair that with clear scoping notes from our [MVP build guide](/blog/what-is-an-mvp-and-how-do-you-build-one) when refactoring early-stage software.',
    },
    {
      type: 'h2',
      id: 'accessibility-and-engineering-alignment',
      text: 'Building accessibility and engineering feasibility in from wireframe one',
    },
    {
      type: 'p',
      text: 'Accessibility fails when treated as a last-minute polish pass after components are already coded. Designing readable type scale, high text contrast, explicit input labels, visible focus indicators, and comfortable mobile touch targets inside Figma tokens makes semantic HTML natural for developers to ship. Meanwhile, having senior engineers inspect wireframes during design sprints prevents impossible table densities, slow nested filters, or unnecessary custom widgets.',
    },
    {
      type: 'p',
      text: 'Every dev-ready Figma file delivered from our sprint closes with four concrete handoff checks verified jointly by design and engineering:',
    },
    {
      type: 'ul',
      items: [
        '**Auto Layout parity with CSS Flexbox and Grid:** Frames mirror real container wrapping and min/max widths so responsive cards stack cleanly from 1440px desktops down to 390px phones without horizontal scrolling.',
        '**Consistent status and badge vocabulary:** Operational queues—whether inspection estimates, visa paperwork stages, or candidate placement pipelines—use uniform color and label rules across customer and staff screens.',
        '**Explicit keyboard and form error behavior:** Tab order, visible focus outlines, disabled states during async saves, and clear field-level validation copy are documented directly next to every form flow.',
        '**Data realism before visual polish:** Tables, dropdowns, and cards use realistic long client names, multi-line addresses, and edge-case totals so layouts never break during Week 1 staging reviews.',
      ],
    },
    {
      type: 'h2',
      id: 'pricing-ownership-and-preparation',
      text: 'Fixed product design pricing, Figma ownership, and how to prepare',
    },
    {
      type: 'p',
      text: 'Every engagement is scoped individually and fixed in a written project quote (or monthly plan for ongoing product iteration) before any work starts—with zero hourly billing or timesheets, as detailed on our [pricing policy page](/pricing). Upon completion, you hold complete ownership of the organized Figma workspace, component tokens, and clickable prototypes, whether our engineers build the next milestone or your internal developers take over.',
    },
    {
      type: 'p',
      text: 'To kick off fast, gather four lightweight inputs before discovery: your primary user stories, screenshots of spreadsheets or tools currently causing pain, any non-negotiable legal or pricing math, and the devices your team and buyers actually use on the job.',
    },
    {
      type: 'cta',
      title: 'Validate your user flows before writing production code',
      text: 'Share your rough notes or live product URL. We will outline a fixed-price UI/UX discovery or audit scope and deliver a written proposal within one business day.',
      ctaLabel: 'Request a product design scope',
      href: '/contact?service=product-design',
    },
  ],
  faqs: [
    {
      question: 'Can we hire Projekts Vision just for UI/UX design before committing to full development?',
      answer:
        'Yes. Many clients start with a standalone fixed-price product design sprint—receiving user flows, tokenized Figma components, edge-state specs, and a clickable prototype with full file ownership before deciding whether to build with us or an internal team.',
    },
    {
      question: 'How does product design save money on software engineering?',
      answer:
        'Testing workflows and validating edge states inside Figma takes hours instead of days of backend and frontend refactoring. Catching unclear steps, missing mobile layouts, or role conflicts upfront prevents expensive mid-build code rewrites.',
    },
    {
      question: 'Do we get full ownership of the Figma source files?',
      answer:
        'Yes. Once final milestone payment completes, all Figma workspaces, component libraries, variables, and prototype flows belong 100% to your company.',
    },
    {
      question: 'What is included in a standalone UX audit for an existing application?',
      answer:
        'We inspect your live user journeys across desktop and mobile, pinpoint drop-off friction, accessibility gaps, and missing error/empty states, and return prioritized wireframe recommendations ready for immediate implementation.',
    },
    {
      question: 'How much does a UI/UX product design engagement cost?',
      answer:
        'Every design engagement is scoped individually under a written fixed project quote agreed before work starts—with zero hourly billing. Final investment scales with flow count, role complexity, and design system depth.',
    },
  ],
};
