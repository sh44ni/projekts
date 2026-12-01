import type { BlogPost } from '../types';

export const productDesignProcessPost: BlogPost = {
  slug: 'product-design-process-discovery-to-dev-ready-ui',
  title: 'Product Design Process: Turning Workflow Notes Into Dev-Ready Figma UI',
  seoTitle: 'Product Design Process: Discovery to Dev-Ready Figma UI',
  metaDescription:
    'Follow a practical product design process from task flows to dev-ready Figma UI, backed by a live 29-step bilingual wizard and edge-state checklist.',
  ogTitle: 'Product Design Process: Edge States, Flows & Dev-Ready Figma',
  excerpt:
    'A solid product design process moves through four gates: role and data discovery, low-fidelity task flows, six UI edge-state specs, and WCAG 2.2 Figma handoff. Defining permissions and failure states upfront stops mid-sprint code rewrites.',
  category: 'Software & MVP',
  cluster: 'Product design',
  readingTime: '9 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'christian-lavalle',
  reviewedBy: 'zeeshan-khan',
  editorId: 'christian-lavalle',
  primaryKeyword: 'product design process',
  secondaryKeywords: [
    'discovery to dev-ready Figma UI',
    'UI UX design handoff checklist',
    'product design edge states',
    'UX audit for web apps',
    'WCAG 2.2 accessible Figma specs',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/diagrams/product-design-process-discovery-to-dev-ready-ui-gates.svg',
  ctaLabel: 'Book a UI/UX discovery sprint',
  relatedServiceSlug: 'product-design',
  relatedServiceSlugs: ['product-design', 'mvp-development', 'web-application-development'],
  relatedSolutionSlug: 'customer-self-service-portal',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'product-design',
  sources: [
    {
      label: 'W3C — Web Content Accessibility Guidelines (WCAG) 2.2',
      url: 'https://www.w3.org/TR/WCAG22/',
      claim: 'WCAG 2.2 sets measurable contrast, focus appearance, error suggestion, and minimum 24 by 24 CSS pixel pointer target rules.',
    },
    {
      label: 'Apple Developer — Human Interface Guidelines: Accessibility',
      url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
      claim: 'Apple recommends minimum 44 by 44 point hit targets and clear visual hierarchy on touch screens.',
    },
    {
      label: 'Figma Learn — Guide to Dev Mode',
      url: 'https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode',
      claim: 'Figma Dev Mode links approved frames, variables, and layout measurements directly to CSS and component specs.',
    },
    {
      label: 'OWASP — Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Role and record permissions must be defined per action and enforced on the server rather than relying on hidden UI buttons.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/product-design-process-discovery-to-dev-ready-ui-gates.svg',
      note: 'Four-gate workflow diagram from actor/rule discovery and wireframes to six UI edge states and WCAG 2.2 Figma handoff.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/contract-signing-wizard.webp',
      note: 'Shipped 7-stage (29-step) bilingual EN/ES Contract Signing Wizard across 31 clauses and 23 tap-to-initial checkpoints in San Marcos, CA (Suite 101).',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Verified 5-macro / 15-Kanban stage CRM workflow with 24h–168h SLA status badges and 103 Playwright-verified Letter proposal PDF pages.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/telal.md',
      note: 'Verified v2 bilingual EN/AR RTL ERP UI on SQLite WAL with 3-decimal OMR currency formatting, 5% Oman VAT TaxInvoice views, and Puppeteer PDF contracts.',
    },
  ],
  takeaways: [
    'Map roles, record ownership, and server math in plain tables before you draw colors or shadows.',
    'Design six unglamorous UI states—empty, loading, inline error, expired link, permission lock, and mobile/print layout—before code starts.',
    'Hand off Auto Layout frames with WCAG 2.2 contrast and 24px CSS / 44pt touch specs under a fixed project quote.',
  ],
  diagram: {
    title: 'Four-Gate Dev-Ready UX Loop',
    status: 'Workflow to Figma',
    steps: [
      { code: '01', title: 'Roles & Data Rules', detail: 'Write actor permissions, record states, and pricing rules.' },
      { code: '02', title: 'Low-Fi Task Flows', detail: 'Test step counts, screen order, and real bilingual copy.' },
      { code: '03', title: 'Six Edge States', detail: 'Spec empty, loading, error, void, lock, and 390px frames.' },
      { code: '04', title: 'Figma Dev Handoff', detail: 'Verify WCAG 2.2 targets and sync 1:1 with engineers.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'A solid **product design process** moves rough business notes through four gates: role and data rules, low-fidelity task flows, six UI edge-state specs, and an accessible Figma handoff. Locking permissions, phone screens, and error states before coding stops mid-sprint guesswork and costly UI rewrites.',
    },
    {
      type: 'p',
      text: 'Software projects rarely slip because developers type too slowly. Sprints stall when teams code from pretty desktop mockups with five neat rows of fake text. Those files skip what happens when a phone loses signal, a link expires, or Spanish copy doubles a button label.',
    },
    {
      type: 'p',
      text: 'In our [product design services](/services/product-design), UX architects work right beside the engineers shipping [MVP development builds](/services/mvp-development) and [web applications](/services/web-application-development). This guide covers workflow discovery and handoff. If you are sizing your component kit instead, read our sibling guide on [design systems for startups](/blog/design-systems-for-startups-when-to-build-one).',
    },
    {
      type: 'h2',
      id: 'four-gates-overview',
      text: 'Four gates in a dev-ready product design process',
    },
    {
      type: 'p',
      text: 'Jumping straight into hex codes and shadows freezes bad workflow guesses inside expensive frames. Passing each feature through four sequential gates keeps early edits cheap and gives engineers clear build rules.',
    },
    {
      type: 'image',
      src: '/diagrams/product-design-process-discovery-to-dev-ready-ui-gates.svg',
      alt: 'Four-gate product design process diagram from role discovery to dev-ready Figma handoff',
      caption: 'Gate 1 locks rules. Gate 2 locks task order. Gate 3 covers six edge states. Gate 4 verifies WCAG 2.2 handoff.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'gate-1-roles-and-rules',
      text: 'Gate 1: role matrices and data rules before wireframes',
    },
    {
      type: 'p',
      text: 'Skip fictional personas about coffee habits. Business software succeeds or fails on record ownership, role limits, and calculation rules. Start by auditing the spreadsheets, PDFs, WhatsApp chats, or support tickets your staff use today.',
    },
    {
      type: 'p',
      text: 'Write one actor-and-record matrix before opening Figma. List every role—guest, customer, front-desk reviewer, manager, or warranty issuer. Mark which records each role can view, create, edit, or void. Per the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), hiding a button never secures an API, so pair UI states with server checks.',
    },
    {
      type: 'table',
      caption: 'Discovery artifacts vs decorative mockups before Sprint 1.',
      columns: ['Artifact', 'Happy-path mockup', 'Gate 1–3 spec'],
      rows: [
        ['User roles', 'Assumes one generic logged-in admin view.', 'Maps read, write, and override rules per role.'],
        ['Calculations', 'Shows static dollar numbers with no formula.', 'Names server math for deposits, VAT, or decimals.'],
        ['Record lifecycle', 'Shows only active or completed rows.', 'Maps draft, sent, pending, overdue, signed, and void.'],
        ['File uploads', 'Draws an upload icon with no limits.', 'Specs file types, size cap, private auth, and errors.'],
        ['Mobile layout', 'Leaves 390px phone stacking to developer guesswork.', 'Pairs 1440px desktop frames with 390px phone flows.'],
      ],
    },
    {
      type: 'h2',
      id: 'gate-2-task-flows',
      text: 'Gate 2: low-fidelity task flows and bilingual copy tests',
    },
    {
      type: 'p',
      text: 'Once rules are set, sketch grayscale wireframes focused on step order, screen density, and real domain text. Moving a field in a wireframe takes two minutes. Moving it after SQL tables and React forms exist takes days.',
    },
    {
      type: 'p',
      text: 'Paste real data into wireframes right away. Use long client names, street addresses, 3-decimal totals, and full legal clauses. Test Spanish (`ES`) or right-to-left Arabic (`dir="rtl"`) strings in Gate 2. That habit keeps buttons from clipping text on narrow phones.',
    },
    {
      type: 'h2',
      id: 'gate-3-six-edge-states',
      text: 'Gate 3: designing the six edge states that happy-path mockups miss',
    },
    {
      type: 'p',
      text: 'Users judge software during messy moments, not clean demos. Every core screen in your [customer self-service portal](/solutions/customer-self-service-portal) or internal CRM needs six explicit states drawn in Figma:',
    },
    {
      type: 'ol',
      items: [
        '**Zero-data empty state:** Explain why a new table is empty and show the single primary button to start.',
        '**Loading and double-tap lock:** Show skeletons on reads, and lock submit buttons during payments so double taps never fire twice.',
        '**Inline error without data loss:** Place clear error text beside the invalid field and keep every other input intact.',
        '**Expired or voided token state:** Explain when a signing link or OTP expires and give a safe recovery step.',
        '**Permission-denied vs missing state:** Show clear role-scope notices for staff, while serving clean 404 views on unknown public URLs.',
        '**Viewport and print parity:** Spec sticky bars at `390px`, and define exact page breaks when HTML views export to Letter PDFs.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-ux-proof',
      text: 'Shipped UX proof: 29-step mobile contracts, SLA boards, and RTL tables',
    },
    {
      type: 'p',
      text: 'You can inspect this workflow across our [client case studies](/case-studies). On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, California (`935 W San Marcos Blvd, Suite 101`), bridal and quinceanera buyers struggled to read dense English PDF agreements on phones.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/contract-signing-wizard.webp',
      alt: 'Glitz & Glamour Studio 7-stage, 29-step bilingual English and Spanish contract signing wizard',
      caption: 'Shipped UX in San Marcos, CA (Suite 101): a 7-stage review (29 mobile steps) across 31 clauses and 23 tap-to-initial checkpoints.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Our team designed a **7-stage section review (29 granular mobile steps) across 31 clauses and 23 tap-to-initial checkpoints**. It supports four active English and Spanish templates (`GGS-SVC-001`, `002`, `001ES`, `002ES`). Buyers see server-calculated retainer math, sign by touch or six script fonts, and archive PDFs to MinIO with `/void` recovery—see our [bilingual contract signing](/solutions/bilingual-contract-signing) page.',
    },
    {
      type: 'p',
      text: 'Rise Up Roofing & Construction in California needed similar state clarity. We built a **5-macro / 15-Kanban stage CRM pipeline** with 24h to 168h SLA status badges (`ok`, `warning`, `breached`) and 55+ role permissions. Its **Proposal Studio** passed Playwright checks across **13 scenarios and 103 Letter PDF pages** with zero overflow.',
    },
    {
      type: 'p',
      text: 'For Telal Al-Bidaya in Muscat, Oman, active v2 runs a **bilingual English/Arabic (`dir="rtl"`) property ERP** on SQLite WAL. The UI handles **3-decimal `OMR` (baisa) currency math** and **5% Oman VAT `TaxInvoice`** ledgers. It also renders **Puppeteer PDF contracts** that convert figures into Arabic legal words.',
    },
    {
      type: 'h2',
      id: 'gate-4-wcag-handoff',
      text: 'Gate 4: WCAG 2.2 checks and the Figma-to-code handoff packet',
    },
    {
      type: 'p',
      text: 'Accessibility fails when treated as a last-night rush. Bake [WCAG 2.2](https://www.w3.org/TR/WCAG22/) rules directly into Figma tokens. Keep at least `4.5:1` body text contrast and clear `:focus-visible` keyboard rings. Enforce `24×24 CSS px` minimum pointer targets, aiming for `44×44 pt` on touch screens per the [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/accessibility).',
    },
    {
      type: 'code',
      lang: 'md',
      caption: 'Pre-sprint handoff checklist attached to every approved Figma flow.',
      code: `# Gate 4 Figma Dev Mode Handoff Packet.
- Auto Layout matches CSS Flex/Grid at 1440px and 390px.
- Variables named by role (surface, text-muted, border, focus-ring).
- All 6 states drawn: default, empty, loading, error, void, locked.
- WCAG 2.2 AA contrast >= 4.5:1 and tap size >= 24px CSS (44pt touch).
- Inputs include visible labels, helper copy, and tab order.
- Engineer signed off on API fields, pagination, and PDF rules.`,
    },
    {
      type: 'p',
      text: 'Pairing [Figma Dev Mode](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode) with that checklist saves hours. Frontend engineers read exact spacing variables and variants without guessing or booking extra meetings.',
    },
    {
      type: 'h2',
      id: 'ux-audits-live-apps',
      text: 'Running a targeted UX audit on an existing live application',
    },
    {
      type: 'p',
      text: 'You do not need a blank-slate redesign when a live portal already serves paying users. If sign-ups drop on step three or staff fix form errors all day, a focused UX audit finds the bottleneck fast.',
    },
    {
      type: 'p',
      text: 'During an audit, we walk every core task on desktop and mobile screens. We log broken focus order, unclear labels, and missing error states, then deliver wireframe fixes your team can ship incrementally. Pair those updates with our [MVP build guide](/blog/what-is-an-mvp-and-how-do-you-build-one) and check our [written fixed project quotes](/pricing)—with zero hourly billing and 100% Figma ownership.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — Contrast, focus rings, target size minimum, and error recovery.',
        '[Apple Developer — Human Interface Guidelines: Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) — Touch hit targets (44×44 pt) and mobile legibility.',
        '[Figma Learn — Guide to Dev Mode](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode) — Inspecting variables, Auto Layout specs, and production frames.',
        '[OWASP — Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — Enforcing role and record access rules on the server.',
      ],
    },
    {
      type: 'cta',
      title: 'Ready to turn rough workflow notes into dev-ready Figma screens?',
      text: 'Share your spreadsheets, rough sketches, or live app URL. We will scope a fixed-price UI/UX sprint or UX audit within one business day.',
      ctaLabel: 'Request a product design quote',
      href: '/contact?service=product-design',
    },
  ],
  faqs: [
    {
      question: 'Can we commission only the product design process before hiring developers?',
      answer:
        'Yes. You can run a standalone fixed-price UI/UX sprint. You receive task flows, edge-state frames, tokenized components, and clickable Figma prototypes ready for any dev team.',
    },
    {
      question: 'How long should discovery take before wireframes begin?',
      answer:
        'For an MVP or internal portal, Gate 1 role and rule mapping takes three to five working days. That short step prevents weeks of database and UI rework.',
    },
    {
      question: 'Why do bilingual apps break standard UI mockups so often?',
      answer:
        'Spanish clauses often run 20% to 30% longer than English, and Arabic flips layout direction to right-to-left. Testing real translated strings in Auto Layout early stops clipped mobile buttons.',
    },
    {
      question: 'Who owns the Figma files and component tokens after handoff?',
      answer:
        'Your company owns 100% of the Figma source files, variable collections, and clickable prototypes once final milestone payment completes.',
    },
    {
      question: 'When is a UX audit better than a full product redesign?',
      answer:
        'Pick a UX audit when your live app works in production but leaks conversions on specific forms or mobile steps. Targeted wireframe fixes solve friction faster than starting over.',
    },
  ],
};
