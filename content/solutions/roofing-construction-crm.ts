import type { Solution } from './index';

export const roofingConstructionCrmSolution: Solution = {
  slug: 'roofing-construction-crm',
  title: 'Custom roofing CRM software from roof inspection to crew dispatch',
  seoTitle: 'Roofing CRM Software | Inspection to Crew Dispatch',
  metaDescription:
    'Custom roofing CRM software with a 5-macro, 15-stage Kanban pipeline, SLA timers, 53 RBAC permissions, and Proposal Studio PDFs. Request a fixed quote.',
  ogTitle: 'Custom Roofing CRM Software — 15-Stage Pipeline & PDF Studio',
  group: 'industry',
  intro:
    'Custom roofing CRM software links your roof inspections, photo checklists, versioned estimates, and crew dispatch on one owned database. You track each job across clear pipeline stages with response timers and role locks. Your team stops paying per-seat SaaS fees and stops losing field photos in text threads.',
  visual: {
    src: '/case-studies/riseup/pipeline-dec26.webp',
    alt: 'Rise Up Roofing CRM with 21 active deals from new leads to active jobs',
    caption: 'The office tracks 21 active deals worth over $150,000 in the current pipeline. The screen shows sample job details.',
    width: 2368,
    height: 1133,
  },
  service: 'custom-software-development',
  study: 'rise-up-construction',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  primaryKeyword: 'roofing CRM software',
  secondaryKeywords: [
    'custom roofing CRM',
    'construction CRM workflows',
    'roofing inspection and estimating software',
    'roofing crew dispatch software',
    'contractor pipeline management software',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-16',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  published: true,
  evidence: [
    {
      type: 'code',
      ref: 'A:\\Riseup Roofing Main Dir\\backend\\app\\core\\rbac_seed.py#L9-L78',
      note: '53 seeded RBAC permissions across 17 resource domains plus Owner, Administrator, and Warranty Issuer roles.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/riseup.md',
      note: '5-macro / 15-Kanban pipeline, 24h-168h SLA timers, 13-scenario / 103-page Proposal Studio PDF QA pass, and 68 clicks / 24,081 GSC impressions as of Oct 11, 2026.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/roofing-construction-crm-pipeline.svg',
      note: 'Workflow diagram covering the 5-macro / 15-Kanban roofing pipeline, Proposal Studio, and 53-permission RBAC boundary.',
    },
  ],
  workflow: [
    {
      title: 'Capture & Qualify',
      text: 'Route web leads into a 24-hour SLA queue, filter spam, and book roof visits without losing source data.',
    },
    {
      title: 'Inspect & Scope',
      text: 'Attach drone, thermal, and moisture photos to structured roof observations before estimating.',
    },
    {
      title: 'Propose & Sign',
      text: 'Generate multi-page Letter PDFs in Proposal Studio, lock sent versions, and collect e-signatures.',
    },
    {
      title: 'Dispatch & Warrant',
      text: 'Schedule crews, track permits and weather holds, and issue 30/10-year warranty certificates.',
    },
  ],
  questions: [
    'Which roof measurements and photo checks must exist before a rep can send an estimate?',
    'Who can edit square-footage cost baselines, override stage gates, or view company job margins?',
    'Do field inspectors work in a live mobile browser or need offline photo sync in weak signal zones?',
  ],
  risks: [
    [
      'Orphaned roof photos',
      'Tie every before-and-after photo to a job ID and checklist finding instead of an email thread.',
    ],
    [
      'Silent quote edits',
      'Freeze each sent proposal snapshot and require a new version when tear-off layers or add-ons change.',
    ],
    [
      'Margin leaks',
      'Restrict pricing formulas and cost catalogs with server-side RBAC roles.',
    ],
  ],
  example:
    'Illustrative record: job R-104 links inspection I-7 and estimate E-3 across revision 1 (sent) and revision 2 (scope updated for extra tear-off layers), keeping customer-viewed PDFs distinct from live drafts.',
  guides: [
    'how-much-does-custom-software-development-cost',
    'custom-software-vs-off-the-shelf-saas-tco-guide',
  ],
  sources: [
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Enforce role and object permissions on every server endpoint rather than hiding UI controls.',
    },
    {
      label: 'PostgreSQL 16 JSON Types Documentation',
      url: 'https://www.postgresql.org/docs/16/datatype-json.html',
      claim: 'Store structured add-on line items in indexed JSONB alongside typed relational columns.',
    },
    {
      label: 'OWASP Logging Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      claim: 'Record actor, timestamp, and target record transitions in an append-only audit trail.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Most contractors outgrow whiteboards when jobs split across three tools. Roof photos sit in group texts. Pricing formulas hide on one estimator’s laptop. Crew dates live in a separate calendar. Through our [custom software development](/services/custom-software-development) practice, we build owned roofing CRM software for every step from first call to final warranty.',
    },
    {
      type: 'h2',
      id: 'rise-up-roofing-pipeline',
      text: 'How does Rise Up Roofing run a 5-macro, 15-Kanban stage pipeline?',
    },
    {
      type: 'p',
      text: 'For [Rise Up Roofing & Construction](/case-studies/rise-up-construction) (`riseuprac.com`), we paired an **81-URL Next.js 16** site with a **React 19** CRM on **FastAPI + PostgreSQL 16**. Instead of four vague columns, roofing jobs move through **5 macro stages** and **15 granular Kanban stages**, matching peer builds in our [shipped software portfolio](/case-studies):',
    },
    {
      type: 'ul',
      items: [
        '**Macro 01 — Lead Gen (24h SLA):** Web inquiries pass Cloudflare Turnstile spam checks into `cold_lead` (while disqualified rows log under `closed_lost`). Reps claim leads via `leads.claim`, or managers route them with `leads.reassign`.',
        '**Macro 02 — Initial Contact (48h SLA):** Staff qualify roof type and urgency in `initial_call` before booking a field slot with `calendar.create_event`.',
        '**Macro 03 — Site Visit & Estimate (72h SLA):** Deals move across `inspection_scheduled`, `estimate_scheduled`, `inspection_completed`, `estimate_building`, and `estimate_sent` as field specs turn into priced scopes.',
        '**Macro 04 — Closing (48h SLA):** Reps work `follow_up`, `future_followup`, `contract_sent`, and `contract_signed` with `contracts.edit` and `contracts.void`.',
        '**Macro 05 — Completion & Follow-Up (168h SLA):** Teams run `active_jobs`, `closed_won`, and `completed`. Crews log permits, materials, crew leads, weather delays, and 6-month or 1-year check-ins before calling `warranties.issue`.',
      ],
    },
    {
      type: 'p',
      text: 'Each macro stage runs its own SLA clock (`24h`, `48h`, `72h`, `48h`, and `168h`). Deal cards show live `ok`, `warning`, and `breached` badges so slow follow-ups stand out fast. Organic Google Search generated **16 website leads in 90 days**. The office uses [one custom CRM workflow](/services/custom-software-development#custom-crm) to assign a first response and take each project through estimating and dispatch.',
    },
    {
      type: 'image',
      src: '/diagrams/roofing-construction-crm-pipeline.svg',
      alt: 'Roofing CRM software diagram with 5 macro stages, 15 Kanban stages, SLA timers, and 53 RBAC permissions',
      caption:
        'Shipped Rise Up Roofing CRM architecture: 5 macro stages, 15 Kanban stages, 24h-168h SLA timers, Proposal Studio PDFs, and 53 RBAC permissions.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'roofing-crm-data-model',
      text: 'Roofing CRM software data model: leads, inspections, estimates, and jobs',
    },
    {
      type: 'p',
      text: 'A durable roofing database keeps the site, client, inspection, estimate, contract, and job as separate linked rows. One owner may hold three buildings. One roof may need two visits after rain. One estimate often needs three price versions before signing. A single status dropdown cannot hold all of those facts at once.',
    },
    {
      type: 'p',
      text: 'In PostgreSQL 16, our `Estimate` table stores typed columns for `roof_squares`, `roof_pitch`, `stories`, `tearoff_layers`, `material_cost`, and `labor_cost`. It sets a `30%` default `margin_pct` (`server_default="30.00"`, clamped `5%–60%` in `calculator.py`) and computes 60-month payment options, while RBAC permissions (`estimator_settings.edit` and `finances.view`) lock cost baselines and hide company margins. Flexible `addons` sit in JSONB per [PostgreSQL 16 JSONB docs](https://www.postgresql.org/docs/16/datatype-json.html). Once signed, the `Job` table tracks `permit_status`, `material_status`, `crew_lead`, `crew_members`, `weather_delays`, and milestones.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative revision rule: separating drafts from sent quotes',
      text: 'Illustrative example: job R-104 links inspection I-7 (held open until flashing photos arrive) and estimate E-3. Revision 1 went to the homeowner. Revision 2 adds a second tear-off layer and waits for approval. Staff see both versions and the change note, so editing a draft never alters the PDF the client already opened.',
    },
    {
      type: 'h2',
      id: 'inspections-proposal-studio-portals',
      text: 'How do field roof inspections, Proposal Studio PDFs, and portals connect?',
    },
    {
      type: 'p',
      text: 'Estimators must know if roof proof is complete, not just if a tech tapped submit. Field checklists log **4K DJI drone** photos, **FLIR thermal** scans, and **Tramex moisture** readings next to roof life notes. When a valley photo is missing, the visit stays in an incomplete review queue instead of pushing guesswork into pricing.',
    },
    {
      type: 'p',
      text: 'To replace slow Word files, we built an AI and manual **Proposal Studio** using our [AI workflow automation](/services/ai-automation) guardrails. Reps build multi-option scopes from versioned catalogs, attach roof maps, and render print-exact Letter PDFs via Playwright. Before launch, the PDF engine passed **13 scenarios across 103 Letter pages** with zero overflow, backed by **145 backend tests and 44 frontend tests**.',
    },
    {
      type: 'image',
      src: '/case-studies/riseup/proposal-studio-editor.webp',
      alt: 'Rise Up Roofing Proposal Studio editor building multi-option scopes and Letter PDFs',
      caption:
        'Rise Up Roofing Proposal Studio editor generating versioned multi-option roof scopes and Playwright Letter PDFs verified across 13 scenarios and 103 pages.',
      width: 1200,
      height: 750,
    },
    {
      type: 'p',
      text: 'Homeowners never download an app. Token links—built on the same rules as our [customer self-service portals](/solutions/customer-self-service-portal)—let clients view photos at `/inspection/[id]` and accept quotes at `/proposal/[id]`. They then e-sign a **7-page digital contract** and save **30/10-year warranty certificates** at `/warranty/[id]`.',
    },
    {
      type: 'h2',
      id: 'rbac-permissions-sla-dispatch',
      text: '53 RBAC permissions, stage SLA timers, and crew dispatch locks',
    },
    {
      type: 'p',
      text: 'Contractors leak profit when everyone shares one admin login. Following the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), every API route checks role permissions on the server rather than just hiding buttons. In Rise Up’s `rbac_seed.py`, we seeded **53 granular RBAC permissions** across **17 resource domains** (`leads`, `clients`, `pipeline`, `estimates`, `contracts`, `jobs`, `calendar`, `tasks`, `inspections`, `finances`, `reports`, `warranties`, `estimator_settings`, `roles`, `users`, `settings`, and `activity`).',
    },
    {
      type: 'p',
      text: 'Three seeded roles—`Owner`, `Administrator`, and `Warranty Issuer`—ship with custom role scopes and signature rules. A rep can draft quotes (`estimates.create`) and send links (`estimates.send`). That same rep cannot alter cost baselines (`estimator_settings.edit`), read company net profit (`finances.view`), or skip stage rules (`pipeline.override_gate`). Every change logs to an employee audit trail (`activity.view`) per the [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).',
    },
    {
      type: 'h2',
      id: 'custom-roofing-crm-vs-saas',
      text: 'Custom roofing CRM software vs per-seat contractor SaaS',
    },
    {
      type: 'p',
      text: 'Tools like AccuLynx, JobNimbus, Roofr, and ServiceTitan fit small crews who match their preset boards. Once you add seasonal reps, sub-crews, custom financing math, or solar and ADU scopes, per-seat and per-report bills climb fast. Run your own seat count in our [24-month custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing per-seat roofing SaaS against owned custom roofing CRM software.',
      columns: ['Decision factor', 'Per-seat roofing SaaS', 'Custom roofing CRM software'],
      rows: [
        [
          'User & crew fees',
          'Monthly fee per rep, admin, and crew lead.',
          'Zero per-seat fees; add seasonal reps and crews free.',
        ],
        [
          'Pipeline & SLA gates',
          'Preset columns with limited stage locks.',
          '5-macro / 15-Kanban gates with 24h-168h SLA badges.',
        ],
        [
          'Proposal & PDF output',
          'Rigid vendor layouts or per-report fees.',
          'Owned Proposal Studio with tested Letter PDF parity.',
        ],
        [
          'Margin privacy',
          'Broad admin vs standard user toggles.',
          '53 server-checked RBAC permissions across 17 domains.',
        ],
        [
          'Web lead intake',
          'Paid webhook glue tools.',
          'Direct site API intake with Turnstile spam checks.',
        ],
        [
          'Code ownership',
          'Vendor lock-in; CSV-only exit.',
          '100% owned repo, PostgreSQL database, and S3 photos.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'rollout-phases-migration-pricing',
      text: 'Rollout phases, mobile field rules, and CRM migration',
    },
    {
      type: 'p',
      text: 'We scope field mobile needs clearly before coding. A fast mobile web form with live photo uploads costs far less than offline background sync for rural dead zones. If crews inspect roofs with zero cell signal, we add queued local uploads, retry keys, and conflict prompts as a clear scope item.',
    },
    {
      type: 'ol',
      items: [
        '**Phase 1 — Pipeline, RBAC & Import:** Launch PostgreSQL 16, the 15-stage Kanban board, 53 RBAC permissions, and dry-run imports from old sheets (see [spreadsheet to custom CRM](/solutions/spreadsheet-to-custom-crm)).',
        '**Phase 2 — Inspections & Proposal Studio:** Ship mobile roof checklists, versioned price catalogs, Letter PDF exports, `/proposal/[id]`, and 7-page digital contracts.',
        '**Phase 3 — Dispatch, Warranties & Search:** Connect crew calendars, coastal weather cards, `/warranty/[id]` portals, and [technical SEO](/services/search-engine-optimization) or [CRM lead qualification](/solutions/crm-lead-qualification-automation).',
      ],
    },
    {
      type: 'p',
      text: 'Every build uses [fixed project quotes](/pricing) tied to tested milestones and full code handover. For budget planning, read our [custom software development cost guide](/blog/how-much-does-custom-software-development-cost) and [custom software vs SaaS 24-month TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
    },
    {
      type: 'cta',
      title: 'Scope your roofing and construction CRM',
      text: 'Share your current inspection sheet, proposal PDF, and crew size. We will map a clean Phase 1 build under a written fixed quote.',
      ctaLabel: 'Request a roofing CRM quote',
      href: '/contact?service=custom-software-development&offer=custom-crm',
    },
  ],
  faqs: [
    {
      question: 'How long does it take to build custom roofing CRM software?',
      answer:
        'Phase 1—covering lead intake, the 15-stage Kanban board, roof photo checklists, and PDF quotes—usually ships in 6 to 10 weeks. Adding Proposal Studio AI, digital contracts, crew dispatch, and warranty portals takes 10 to 16 weeks total.',
    },
    {
      question: 'Can field inspectors upload drone and roof photos from a phone or tablet?',
      answer:
        'Yes. Inspectors open the mobile web screen on site, attach 4K drone, thermal, or moisture photos to the job, and flag missing items for the office. If crews work in zero-signal zones, we scope queued offline sync explicitly.',
    },
    {
      question: 'How do you stop sales reps from cutting prices or seeing company profit?',
      answer:
        'Backend routes enforce role checks on every call. Estimates default to a 30% margin_pct (server_default="30.00", clamped 5%–60% in calculator.py), while only Owners or Administrators hold estimator_settings.edit and finances.view permissions to alter cost baselines or view company margins.',
    },
    {
      question: 'What happens if a homeowner asks for changes after an estimate is sent?',
      answer:
        'Sent quotes lock as read-only snapshots. Adding tear-off layers, skylights, or solar work creates a new numbered version and logs who made the edit, keeping the original client PDF intact.',
    },
    {
      question: 'Can you move our job history out of AccuLynx, JobNimbus, or Excel?',
      answer:
        'Yes. We export your old CSVs and photo files, merge repeat owners in a staging dry-run, check open balances, and switch over during a short freeze window so crews never lose their schedule.',
    },
    {
      question: 'Do we pay monthly per-user fees after launch?',
      answer:
        'No. You own 100% of the FastAPI, React, and PostgreSQL code with zero per-seat fees. You only pay direct cloud hosting, S3 photo storage, email/SMS usage, and optional monthly care.',
    },
  ],
};
