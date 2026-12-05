import type { Solution } from './index';

export const securityWorkforceDispatchSolution: Solution = {
  slug: 'security-workforce-dispatch',
  title: 'Custom security workforce dispatch and guard roster CRM',
  seoTitle: 'Security Workforce Dispatch Software | Guard & SLA CRM',
  metaDescription:
    'Build custom security workforce dispatch software for multi-city site quotes, 4-stage guard shift checks, and RBAC audit logs. Get a fixed quote.',
  ogTitle: 'Custom Security Workforce Dispatch & Corporate Guard CRM',
  group: 'industry',
  intro:
    'Custom security workforce dispatch software connects corporate guard quotes, site risk briefs, shift overlap checks, and post rosters in one role-locked CRM. Sales quotes stay off active boards until a supervisor locks cleared guards, letting you cut per-guard SaaS fees and shield private HR files.',
  visual: {
    src: '/solutions/security-workforce-dispatch.webp',
    alt: 'Architectural capability model for security workforce dispatch separating quotes from committed guard rosters',
    caption:
      'Architectural capability model illustrating SLA quote intake, site risk briefs, shift-overlap roster gates, and NIST-aligned HR data locks.',
    width: 1200,
    height: 750,
  },
  service: 'custom-software-development',
  study: 'himalaya-security',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  primaryKeyword: 'security workforce dispatch',
  secondaryKeywords: [
    'guard deployment CRM software',
    'security guard roster and scheduling software',
    'corporate security inquiry CRM',
    'security post assignment workflow',
    'custom security operations software',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  published: true,
  evidence: [
    {
      type: 'data',
      ref: 'content/portfolio.ts#L193-L216',
      note: 'Himalaya Security Services (himalayasecurity.com, Pakistan) shipped scope: corporate security web platform, SLA inquiry and guard roster CRM, and multi-city landing hub SEO per .local-seo/evidence/others.md.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/security-workforce-dispatch-workflow.svg',
      note: 'Architecture diagram mapping corporate quote SLA intake, site risk briefs, supervisor shift-overlap gates, guard roster CRM, and NIST RBAC boundaries.',
    },
    {
      type: 'data',
      ref: 'docs/merge-sources/security-workforce-dispatch.json',
      note: 'Merged specification separating commercial proposals from committed post assignments, enforcing shift interval checks, and scoping personnel data by role.',
    },
  ],
  workflow: [
    {
      title: 'Log Inquiry',
      text: 'Route city guard requests into an SLA queue with site hours and buyer contacts.',
    },
    {
      title: 'Check Site Risk',
      text: 'Record post counts, armed clearance rules, and shift hours before quoting start dates.',
    },
    {
      title: 'Lock Roster',
      text: 'Assign vetted guards only after checking shift overlaps, licenses, and rest gaps.',
    },
    {
      title: 'Audit Relief Swaps',
      text: 'Log relief changes, gap notes, and overrides with the staff name and reason.',
    },
  ],
  questions: [
    'Which firearm, license, or rest-hour checks must pass before a supervisor locks a post?',
    'What guard details may a site client view versus what stays private to HR?',
    'Do you need a clean inquiry and roster CRM first, or patrol check-ins and payroll exports too?',
  ],
  risks: [
    [
      'Unbacked start dates',
      'Keep quotes in Proposal state until a supervisor locks real guard headcount.',
    ],
    [
      'Double-booked guards',
      'Check shift start and end times plus rest hours on every roster save.',
    ],
    [
      'Exposed staff files',
      'Keep national IDs, home addresses, and pay rates behind server HR locks.',
    ],
  ],
  example:
    'Illustrative Site S-18: a corporate quote waits in review until a zone supervisor locks cleared guards, keeping sales drafts off the live dispatch board.',
  guides: [
    'how-much-does-custom-software-development-cost',
    'how-to-choose-a-software-development-company-checklist',
  ],
  sources: [
    {
      label: 'NIST Role-Based Access Control Project',
      url: 'https://csrc.nist.gov/projects/role-based-access-control',
      claim: 'Separate coordinator, shift supervisor, corporate client, and HR duties through explicit role hierarchies.',
    },
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Enforce server-side access checks on every site brief and officer record endpoint.',
    },
    {
      label: 'OWASP Logging Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      claim: 'Record operator identity, timestamp, and reason on every roster commitment or emergency shift override.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Guard firms lose control when B2B quote requests sit in email while shift rosters live on wallboards or Excel tabs. Sales reps promise Monday posts without checking if armed guards are free. Night leads rush to fill unlogged sick calls. Through our [custom software development](/services/custom-software-development) team, we build owned inquiry and roster CRMs that tie corporate quotes to checked guard shifts.',
    },
    {
      type: 'h2',
      id: 'himalaya-security-pakistan-scope',
      text: 'How does Himalaya Security run corporate inquiry and guard roster workflows?',
    },
    {
      type: 'p',
      text: 'For **Himalaya Security Services** (**himalayasecurity.com**) in Pakistan, we built a corporate security web platform and SLA inquiry and guard roster CRM paired with multi-city commercial SEO. You can check the shipped overview in our [project portfolio compilation](/case-studies). Rather than dropping B2B guard leads into a plain inbox, the platform links search intake to supervisor review.',
    },
    {
      type: 'ol',
      items: [
        '**Stage 01 — Corporate Quote (SLA Intake):** City landing hubs send bank, plant, and office guard inquiries into an SLA queue with site address, shift hours, and named buyer contact.',
        '**Stage 02 — Site Risk Brief:** Desk coordinators log post count, armed or unarmed clearance rules, and site notes before pricing.',
        '**Stage 03 — Guard Roster CRM:** Zone supervisors match vetted officers to approved posts and set start dates.',
        '**Stage 04 — Multi-City Commercial SEO:** Fast city landing hubs capture B2B guard searches across Pakistan and feed qualified briefs into stage one.',
      ],
    },
    {
      type: 'p',
      text: 'Scope honesty matters in workforce tools. For Himalaya Security, we shipped the corporate web platform, multi-city SEO hubs, and the inquiry and guard roster CRM—not a payroll tax engine or live GPS tour app. Search Console before-and-after exports, internal SLA counts, screenshots, and a client quote wait on written owner sign-off.',
    },
    {
      type: 'image',
      src: '/diagrams/security-workforce-dispatch-workflow.svg',
      alt: 'Security workforce dispatch workflow from corporate quote intake to supervisor shift gate and guard roster CRM',
      caption:
        'Security workforce dispatch flow: multi-city SLA quote intake, site risk brief, shift-overlap gate, and NIST RBAC locks.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'quotes-vs-committed-assignments',
      text: 'Why must security workforce dispatch separate quotes from active posts?',
    },
    {
      type: 'p',
      text: 'Security workforce dispatch must separate sales quotes from active posts so unstaffed deals never appear on the live guard roster. In contract security, a signed quote without vetted officers causes a missed post on day one. Dispatchers only activate a site after a supervisor locks named guards to every shift.',
    },
    {
      type: 'p',
      text: 'We track four clear states: **Inquiry**, **Proposal**, **Assignment**, and **Change Requested**. Sales coordinators run **Inquiry** and **Proposal**. Only a supervisor with roster rights can move a site to **Assignment** after locking named guards to every shift slot. When a client asks to add a night gate or change shift hours, the site flips to **Change Requested** so capacity is checked again.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative Site S-18: stopping unstaffed coverage promises',
      text: 'Illustrative example: Site request S-18 asks for four 12-hour gate posts starting Monday. Sales sends a priced Proposal, keeping S-18 off the live dispatch board. A zone supervisor checks the roster, finds three armed guards ready and one Wednesday relief gap, and holds Assignment until slot four is filled. Dispatch never mistakes a sales quote for staffed coverage.',
    },
    {
      type: 'h2',
      id: 'shift-overlap-clearances-audit-logs',
      text: 'How do shift checks and override logs stop uncovered posts?',
    },
    {
      type: 'p',
      text: 'Spreadsheet rosters hide double bookings. A clerk edits one row and books the same guard onto a warehouse day shift in one zone and a bank night shift across town two hours later. Fatigue spikes, gates sit empty, and nobody knows who changed the sheet.',
    },
    {
      type: 'p',
      text: 'A database roster checks three rules on every save: **shift time overlap** across all branches, **minimum rest hours** between shifts, and **valid post clearances** (weapon license date, site induction, or guard tier). If a last-minute sick call forces an overtime relief swap, a manager override needs a reason code and writes an append-only row per the [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).',
    },
    {
      type: 'table',
      caption: 'Commitment stages and supervisor gates in a guard dispatch CRM.',
      columns: ['Stage', 'Plain meaning', 'Gate required to advance'],
      rows: [
        [
          'Inquiry',
          'Corporate request logged from a city hub or phone call.',
          'Coordinator checks site address, shift hours, and contact.',
        ],
        [
          'Proposal',
          'Site risk brief and rate quote sent to the buyer.',
          'Buyer sign-off plus supervisor headcount check.',
        ],
        [
          'Assignment',
          'Named guards locked to post hours on the live roster.',
          'Zero shift overlaps, valid licenses, and supervisor lock.',
        ],
        [
          'Change Requested',
          'Relief swap, post count edit, or hour shift opened.',
          'Fresh capacity check and logged operator reason.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'rbac-privacy-clients-supervisors-hr',
      text: 'How do role locks shield private guard HR records?',
    },
    {
      type: 'p',
      text: 'Role locks shield private guard HR records by checking user permissions on the server before returning any officer fields. Officer profiles store national IDs, home addresses, weapon license serials, next-of-kin phones, and pay rates. Sales reps and facility buyers see only assigned post coverage, never raw personnel files.',
    },
    {
      type: 'p',
      text: 'We model roles on the [NIST Role-Based Access Control standard](https://csrc.nist.gov/projects/role-based-access-control) and check every API call on the server per the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). Coordinators view quotes and city headcount totals, while zone supervisors view post rosters and relief phones for their area. Site clients—when given portal access—see only assigned guard names, badge IDs, and shift hours for their own building, while full HR files stay locked to HR admins.',
    },
    {
      type: 'h2',
      id: 'custom-dispatch-crm-vs-per-guard-saas',
      text: 'Custom security workforce dispatch vs per-guard SaaS',
    },
    {
      type: 'p',
      text: 'Tools like TrackTik, WinTeam, Belfry, and GuardsPro fit small teams that want a ready mobile tour app for 30 guards. Once your force grows to 300, 800, or 1,500 officers on tight contract margins, monthly per-guard bills climb fast—often for features your branches do not use. Check your guard count in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing per-guard SaaS suites against owned security workforce dispatch software.',
      columns: ['Choice factor', 'Per-guard SaaS suites', 'Custom security workforce dispatch'],
      rows: [
        [
          'Guard license fees',
          'Monthly charge per active officer or supervisor.',
          'Zero per-guard fees; scale from 50 to 2,000+ guards flat.',
        ],
        [
          'Quote-to-roster flow',
          'Weak B2B quote intake; separate web forms.',
          'Joined SLA quote queue, site risk brief, and post roster.',
        ],
        [
          'HR record privacy',
          'Broad admin toggles that over-share staff data.',
          'Server NIST RBAC across HR, dispatch, sales, and client.',
        ],
        [
          'City SEO hubs',
          'No multi-city B2B search pages included.',
          'Fast city and sector pages wired straight to intake.',
        ],
        [
          'Scope control',
          'Bundled tiers forcing unready field add-ons.',
          'Ship inquiry and roster CRM first; add modules when ready.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'honest-module-boundaries-rollout',
      text: 'How do you phase inquiry CRM, incident logs, GPS, and payroll?',
    },
    {
      type: 'p',
      text: 'Start by shipping the B2B inquiry CRM and conflict-checked shift roster in Phase 1. Add mobile relief swaps and daily incident logs in Phase 2. Connect city SEO hubs, QR check-ins, and payroll exports in Phase 3 so dispatchers get working tools fast without buying field hardware too early.',
    },
    {
      type: 'ol',
      items: [
        '**Phase 1 — Corporate Inquiry CRM & Roster Engine:** Ship SLA lead routing (see [CRM lead qualification automation](/solutions/crm-lead-qualification-automation)), site risk briefs, shift overlap checks, RBAC roles, and clean imports via [spreadsheet to custom CRM migration](/solutions/spreadsheet-to-custom-crm).',
        '**Phase 2 — Relief Swaps & Incident Logs:** Add mobile supervisor swap approvals, daily site incident logs, license expiry alerts, and client coverage summaries.',
        '**Phase 3 — City SEO Hubs, Check-Ins & Payroll Export:** Pair [technical search engine optimization](/services/search-engine-optimization) city hubs (see our [programmatic local SEO checklist](/blog/programmatic-local-seo-nextjs-technical-checklist)) with optional QR clock-ins or verified timesheet CSV exports.',
      ],
    },
    {
      type: 'p',
      text: 'Every phase runs on [fixed project quotes](/pricing) with written test gates and full code ownership. Before choosing a build partner, read our [custom software cost guide](/blog/how-much-does-custom-software-development-cost) and [15-point software company checklist](/blog/how-to-choose-a-software-development-company-checklist).',
    },
    {
      type: 'cta',
      title: 'Scope your security inquiry and dispatch CRM',
      text: 'Send us your branch list, current guard roster sheet, and B2B quote steps. We will map a clean Phase 1 release under a fixed quote.',
      ctaLabel: 'Request a security CRM quote',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'How long does it take to build custom security workforce dispatch software?',
      answer:
        'Phase 1—covering corporate quote intake, site risk briefs, overlap-checked guard rosters, and role locks—usually ships in 6 to 10 weeks. Adding mobile relief swaps, daily incident logs, and payroll timesheet exports takes 10 to 15 weeks in total.',
    },
    {
      question: 'Does an inquiry and roster CRM automatically include live GPS tracking or payroll?',
      answer:
        'No, and we define that line clearly up front. Phase 1 covers corporate quote SLAs, site risk briefs, shift conflict checks, and committed guard rosters. Geofenced clock-ins, NFC tour scans, and payroll rules are scoped as separate Phase 2 or Phase 3 add-ons when your teams want them.',
    },
    {
      question: 'How does the system stop double-booked shifts or expired guard licenses?',
      answer:
        'Before saving any post slot, the server checks that the officer holds an unexpired clearance for that site, has zero overlapping shifts across any branch, and meets your rest-hour gap. Emergency overrides require manager rights and a saved reason.',
    },
    {
      question: 'Can corporate facility buyers view post coverage without reading private HR files?',
      answer:
        'Yes. Client views are locked on the server to that buyer’s own sites and return only approved post schedules, badge IDs, and shift notes. Home addresses, national IDs, and pay rates never leave HR-only routes.',
    },
    {
      question: 'Can multi-city security landing pages feed leads straight into the CRM?',
      answer:
        'Yes. City and sector pages—such as bank, plant, or office guard hubs—post structured site briefs right into the SLA queue, tagging the source city and routing to the matching zone coordinator.',
    },
    {
      question: 'Do we pay monthly per-guard fees as our headcount grows?',
      answer:
        'No. You own 100% of the code and database with zero per-guard or per-branch license fees. Whether you roster 80 guards or 2,000, you pay only direct cloud hosting, message usage, and optional care.',
    },
  ],
};
