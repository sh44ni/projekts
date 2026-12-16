import type { Solution } from './index';

export const spreadsheetToCustomCrmSolution: Solution = {
  slug: 'spreadsheet-to-custom-crm',
  title: 'Spreadsheet to custom CRM migration with rehearsed cutover and audit trails',
  seoTitle: 'Spreadsheet to Custom CRM Migration | Zero Data Loss',
  metaDescription:
    'Move from a fragile spreadsheet to custom CRM software with staging dry-runs, row reconciliation, 53 RBAC rules, and audit trails. Get a fixed quote.',
  ogTitle: 'Spreadsheet to Custom CRM — Dry-Run Cutover & Audit Trails',
  group: 'workflow',
  intro:
    'A spreadsheet to custom CRM migration replaces fragile Excel and Google Sheets tabs with linked customer records, staff permissions, and clear change history. We map your live process, test imports safely before launch, and check every row count and money total before cutover. Your team keeps every record without broken formulas.',
  visual: {
    src: '/solutions/spreadsheet-to-custom-crm.webp',
    alt: 'Architectural model showing spreadsheet to custom CRM migration from sheet audit and dedupe queue to SQL tables and audit logs',
    caption:
      'Architectural blueprint for replacing fragile spreadsheets with normalized SQL tables, staging dry-run checks, server RBAC rules, and append-only audit logs.',
    width: 1200,
    height: 750,
  },
  service: 'custom-software-development',
  study: 'rise-up-construction',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  primaryKeyword: 'spreadsheet to custom CRM',
  secondaryKeywords: [
    'spreadsheet to CRM migration',
    'replace Excel with custom CRM',
    'migrate Google Sheets to custom CRM',
    'CRM audit trail and role permissions',
    'custom CRM data reconciliation',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-16',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  published: true,
  evidence: [
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing PostgreSQL 16 CRM schema across 15 Alembic migrations, 5-macro / 15-Kanban pipeline, 53 RBAC permissions, and activity.view audit log.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/telal.md',
      note: 'Telal Al-Bidaya v2 FastAPI + SQLite WAL ledger with collision-retried PRP-YYXXXX and INV-YYXXXX codes, soft-cancel audit rules, and SheetJS .xlsx exports.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/spreadsheet-to-custom-crm-migration.svg',
      note: 'Four-stage migration architecture from workbook inventory and deduplication quarantine to staging dry-runs, RBAC roles, and immutable audit logs.',
    },
  ],
  workflow: [
    {
      title: 'Audit Workbooks',
      text: 'Find master files and rep copies, then split raw inputs from lookup formulas.',
    },
    {
      title: 'Clean & Quarantine',
      text: 'Link verified repeat clients by ID and hold conflicting rows in a review queue.',
    },
    {
      title: 'Dry-Run in Staging',
      text: 'Test UTF-8 imports in staging and check row counts, margins, and open totals.',
    },
    {
      title: 'Freeze & Go Live',
      text: 'Lock old sheets read-only, check 20+ live rows, and set a clear rollback point.',
    },
  ],
  questions: [
    'Which sheet is the true master record when two staff copies disagree?',
    'Which columns are typed inputs versus VLOOKUP or margin math that belong on the server?',
    'Who approves quarantined duplicate rows and late edits made during cutover?',
  ],
  risks: [
    [
      'Silent row drops',
      'Keep every source row ID and export a review CSV for any rejected row.',
    ],
    [
      'Two live masters',
      'Freeze old workbooks read-only at a set cutover hour.',
    ],
    [
      'Hidden overrides',
      'Log actor, target ID, old and new values, and reason in an append-only table.',
    ],
  ],
  example:
    'Illustrative mapping: six sheet rows for one verified client become one client record linked to six jobs, while a seventh row with a conflicting phone number waits in the review queue.',
  guides: [
    'custom-software-vs-off-the-shelf-saas-tco-guide',
    'how-much-does-custom-software-development-cost',
    'how-to-choose-a-software-development-company-checklist',
  ],
  sources: [
    {
      label: 'OWASP Logging Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      claim: 'Log who changed what and when while stripping passwords, tokens, and private files.',
    },
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Check role scopes on the server for edits, pricing rules, and bulk exports.',
    },
    {
      label: 'PostgreSQL 16 Constraints Documentation',
      url: 'https://www.postgresql.org/docs/16/ddl-constraints.html',
      claim: 'Foreign keys and unique indexes block orphan rows and bad states in the database.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Spreadsheets feel fast when two people run ten jobs a week. They fall apart when five reps edit the same tab, someone drags a `VLOOKUP` off by one row, and last month’s sales total shifts overnight. In our [custom CRM development](/services/custom-software-development#custom-crm) work, we run a **spreadsheet to custom CRM** project as a tested cutover—never a blind CSV upload.',
    },
    {
      type: 'h2',
      id: 'signs-operations-outgrew-spreadsheets',
      text: '5 signs your team outgrew Excel and Google Sheets',
    },
    {
      type: 'ul',
      items: [
        '**Private copies everywhere:** Reps save local sheets on their laptops because the shared file lags or locks.',
        '**Broken price math:** One bad paste wipes out margin rules, VAT rates, or fee splits on live quotes.',
        '**All-or-nothing access:** Anyone who edits one phone cell can also copy your whole client list and net profit.',
        '**Erased change history:** Changing a cell from `Pending` to `Closed` hides who moved it, when, and why.',
        '**Double typing:** Staff copy the same client name and address across intake tabs, Word files, and invoices.',
      ],
    },
    {
      type: 'h2',
      id: 'production-patterns-rise-up-telal',
      text: 'How do we replace sheets in live builds like Rise Up and Telal?',
    },
    {
      type: 'p',
      text: 'We replace fragile spreadsheets by auditing active workbooks and deduplicating contacts in staging first. Flat sheet tabs then become linked SQL tables with server role locks and append-only audit logs. Across our [shipped software portfolio](/case-studies), live workflows run on [PostgreSQL 16 foreign keys](https://www.postgresql.org/docs/16/ddl-constraints.html) or SQLite WAL engines:',
    },
    {
      type: 'ul',
      items: [
        '**[Rise Up Roofing & Construction](/case-studies/rise-up-construction) (California):** Replaced loose lead tabs, photo folders, and quote sheets with **PostgreSQL 16** across **15 Alembic migrations**. The app runs a **5-macro / 15-Kanban stage** pipeline (`24h` to `168h` SLA clocks), **53 RBAC permissions**, and an employee audit log (`activity.view`). See our [roofing CRM software](/solutions/roofing-construction-crm) page.',
        '**[Telal Al-Bidaya v2](/case-studies/telal-al-bidaya) (Muscat, Oman):** Replaced flat unit and rent sheets with **FastAPI + SQLite WAL** and sequential IDs (`PRP-YYXXXX` for units to `INV-YYXXXX` for 5% VAT tax invoices). Voided rows require a typed `cancel_reason`, and **SheetJS (`.xlsx`)** exports hand clean period files to finance. See our [property management ERP](/solutions/property-management-erp) page.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/spreadsheet-to-custom-crm-migration.svg',
      alt: 'Spreadsheet to custom CRM pipeline showing sheet audit, dedupe queue, staging dry-run, and audit logs',
      caption:
        'Rehearsed 4-stage spreadsheet to custom CRM cutover: workbook audit, dedupe queue, staging balance checks, and append-only audit logs.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'four-stage-spreadsheet-crm-cutover',
      text: 'Spreadsheet to custom CRM migration: 4-stage cutover with zero data loss',
    },
    {
      type: 'p',
      text: 'An import script finishing without a crash does not prove your numbers survived. We pass every cutover through four clear gates:',
    },
    {
      type: 'ol',
      items: [
        '**Stage 01 — Audit Live Workbooks:** We watch daily staff run a real job across master files and rep copies. Raw inputs map to database columns. `VLOOKUP`, margin, and VAT formulas become unit-tested server code. Every row keeps its source file and row ID.',
        '**Stage 02 — Normalize & Quarantine:** Dates convert to ISO `YYYY-MM-DD`, phones get area codes, and full-name cells split cleanly. Doubtful duplicates never merge in the dark—they land in a review CSV.',
        '**Stage 03 — Staging Dry-Run:** We import a UTF-8 copy into an isolated staging database. With your ops lead, we check row counts, open deal totals, margin math, and tax sums line by line.',
        '**Stage 04 — Freeze & Go-Live:** At cutover, old sheets lock read-only, final delta rows load, and we spot-check **20+ live records** end to end. A named rollback point protects any new entries made after launch.',
      ],
    },
    {
      type: 'h2',
      id: 'deduplication-exception-queues-formulas',
      text: 'How do dedupe rules and exception queues stop bad merges?',
    },
    {
      type: 'p',
      text: 'In a flat grid, one client who booked six jobs shows up as six rows with small typos. Merging by last name alone wrecks accounts when two buyers share a surname. Importing each row as a new buyer splits one account into six fragments.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative dedupe rule: verified links vs review queue',
      text: 'Illustrative example: six rows share a verified email and street address for one buyer across six jobs. Our script creates 1 client linked to 6 jobs and saves all six source row IDs. A 7th row has a close name but a different phone number, so it waits in the exception CSV for your data owner to decide.',
    },
    {
      type: 'h2',
      id: 'rbac-audit-trails-reproducible-reports',
      text: 'Role locks, append-only audit logs, and clear KPI rules',
    },
    {
      type: 'p',
      text: 'Inside a real CRM, live tables and change logs do two distinct jobs. Live tables show who owns a deal today. A separate append-only log records each key move—saving `actor`, `target` ID, `before/after` values, `timestamp`, and `reason`. Staff cannot edit or wipe that log from normal screens.',
    },
    {
      type: 'p',
      text: 'Logging raw payloads blindly creates new risk. Per the [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) and [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), we strip passwords, tokens, API keys, and private files from logs. Bulk CSV and `.xlsx` export buttons stay locked to manager roles.',
    },
    {
      type: 'p',
      text: 'Clear report rules also end Monday-morning numbers fights. Every chart states its timezone, filter rule, and date field. Counting leads *added* in May differs from counting jobs *closed* in May. You pick which views query live rows and which lock as month-end snapshots.',
    },
    {
      type: 'h2',
      id: 'custom-crm-sales-service-process',
      text: 'Custom CRM systems built around your sales and service process',
    },
    {
      type: 'p',
      text: 'Moving off spreadsheets only pays off when the new CRM matches how your team sells and delivers work. Generic CRMs force field estimators, intake coordinators, and office billing teams into rigid sales-funnel stages that hide real handoffs. In a custom CRM development project, every stage, checklist, and approval gate follows your live operating steps.',
    },
    {
      type: 'ul',
      items: [
        '**Lead intake to quote handoff:** New enquiries, inspection photos, and service notes flow directly into estimating queues without retyping.',
        '**Department-specific permissions:** Sales reps see active leads and schedules, while managers control pricing margins, payouts, and bulk exports.',
        '**Connected delivery stages:** Once a quote is approved, the same client record carries into job dispatch, client updates, and final billing.',
      ],
    },
    {
      type: 'h2',
      id: 'custom-crm-vs-saas-vs-lowcode',
      text: 'Custom CRM vs per-seat SaaS vs Airtable grids',
    },
    {
      type: 'p',
      text: 'If ten reps run a simple sales funnel, HubSpot or Pipedrive is often your fastest pick. Once 25+ field, dispatch, and office staff run custom pricing math, per-seat SaaS bills and Airtable row caps hit a wall. Plug your team size into our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing spreadsheets, Airtable grids, and an owned custom CRM.',
      columns: ['Check', 'Excel / Google Sheets', 'Low-code grid (Airtable)', 'Owned custom CRM'],
      rows: [
        [
          'Data links',
          'Fragile VLOOKUPs break on sort.',
          'Soft links; strict row caps per base.',
          'SQL foreign keys and safe transactions.',
        ],
        [
          'Role locks',
          'Tab locks; easy to copy whole file.',
          'Paid per-editor seats; coarse locks.',
          '53+ server-checked RBAC permissions.',
        ],
        [
          'Audit trail',
          'Noisy cell history.',
          'Plan-capped history window.',
          'Permanent actor, value, and reason log.',
        ],
        [
          'Price & VAT math',
          'Editable cell formulas.',
          'Slow formula chains at scale.',
          'Tested backend code and locked baselines.',
        ],
        [
          'Seat fees',
          'Part of office suite.',
          'Tiered per-user monthly fees.',
          'No per-user seat fees; you own the code.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'We deliver every migration under [fixed project quotes](/pricing) with staging dry-runs built into sign-off. Once your core tables run cleanly, you can add [CRM lead qualification](/solutions/crm-lead-qualification-automation) without rewriting your schema. Next, read our [24-month custom software vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide), [custom software cost guide](/blog/how-much-does-custom-software-development-cost), and [15-point software buyer checklist](/blog/how-to-choose-a-software-development-company-checklist).',
    },
    {
      type: 'cta',
      title: 'Retire your fragile master spreadsheet safely',
      text: 'Send a scrubbed sample of your workbook and staff roles. We will map your SQL tables, dry-run plan, and fixed quote.',
      ctaLabel: 'Plan your CRM migration',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'How do you make sure zero rows get lost when moving off Excel or Sheets?',
      answer:
        'Every imported row saves its source tab and row number. Rows with missing fields or conflicting duplicate contacts never vanish—they land in a review CSV during staging dry-runs so you settle them before go-live.',
    },
    {
      question: 'Can our finance team still export CRM tables to Excel (.xlsx)?',
      answer:
        'Yes. Ending shared sheets as your live database does not mean losing Excel analysis. Role-gated SheetJS (.xlsx) and CSV buttons export clean, date-filtered files in one click.',
    },
    {
      question: 'What happens to new leads or orders that arrive during cutover?',
      answer:
        'We run cutover in your quietest hours, switch old sheets to read-only, load final delta rows, and check 20+ live records before opening logins—usually finishing in under two hours.',
    },
    {
      question: 'How do you move complex Excel margin, commission, or VAT formulas?',
      answer:
        'We pull each formula out of your tabs, write backend unit tests against real past quotes and invoices, and prove in staging that server outputs match your approved sheet totals.',
    },
    {
      question: 'Who can read the CRM audit trail or download our full client list?',
      answer:
        'Only roles granted audit and export permissions—such as Owner or Administrator—can view the change log or export bulk files. Sales and field staff see only their assigned stages.',
    },
    {
      question: 'How long does a spreadsheet to custom CRM build take?',
      answer:
        'Most teams ship their SQL schema, role matrix, Kanban and table views, and rehearsed data cutover in 6 to 10 weeks, adding extra automations or client portals in later phases.',
    },
  ],
};
