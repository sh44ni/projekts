# Projekts Vision — Business-First Website & Probo Advisor Grand Implementation Specification

> **Version:** v1.1 (Surgical Semrush SEO Integration — Planning Only, Zero Code Executed) · **Date:** 3 December 2026  
> **Target Origin:** `https://projektsvision.com` · **Codebase:** `a:\ZEESHAN\projekts` (Next.js `16.4.5`, React `19.3.1`, `three@0.187.0`, `gsap@3.15.1`, `node:sqlite`, OpenAI `/v1/responses`)  
> **Source Mandate:** Grounded in `projekts-vision-transformation-spec-v1.1.md`, reconciled against the deployed `2026-12-02` `GF` SEO release (`commit e38388c`, `SEO-IMPLEMENTATION-STATUS.md`), and surgically enriched with Semrush keyword gap intelligence (`keyword_gap_projektsvision.com (1).csv`).  
> **Status:** Planning specification only; zero website code edits, crawls, Playwright runs, or deployments have been executed under this revision. Founder-gated commercial numbers, art-direction selection, SEO route pivots, and client permissions remain isolated behind explicit gates (`★`).

---

## §0. Executive Mandate, Release Architecture & Ground Rules

### 0.0 Revision Changelog (`v1.0` → `v1.1`)
| Section | Amendment Summary | Reason |
|---|---|---|
| **Header & `§0.2–0.3`** | Bumped to `v1.1`; added `Phase 0.5 (Gate G0.5)` into `R1` flow; codified non-negotiable preservation of proposition, 3D hero, packages, and anti-stuffing rules | Integrates search demand intelligence without changing brand strategy, visual design, or `R1` release independence |
| **`§2.1–2.2` & `§3`** | Added `00b-keyword-url-matrix.json` and `00b-saas-displacement-backlog.md` to `S1`/`S2`; wired `Gate G0.5` into `R1` and kept unvalidated `/alternatives/*` out of `R1` critical path | Prevents premature route bloat or launch delays for unverified vendor comparison opportunities |
| **`§4.4 [NEW]`** | Inserted **Phase 0.5 — Pre-Copy Keyword Intelligence & SERP Gate (`Gate G0.5`)** with source/access audit, CSV noise exclusions, 12-cluster Keyword-to-URL matrix, pre-verified title pixel widths, and Route Decision Register | Grounds every copy edit and route decision in verified Semrush CSV rows, 4 US SERP checks (`2026-12-03`), and explicit unknown/missing disclosures |
| **`§5.1.1` & `§5.5`** | Added **Surgical Before/After Copy Diff Table** (13 surfaces) + anti-stuffing guardrails; extended `CatalogServiceMeta` with `primaryCluster?` and `relatedVendorIds?` | Enables targeted phrasing upgrades while preserving business-first tone and feeding validated IDs to Probo |
| **`§7`, `§8` & `§8.5 [NEW]`** | Refined `/` hub routing role, updated service/solution cluster boundaries, and added **SaaS Displacement Strategy** (Tier 1/2/3 brands, query-modifier rules, 10-point compliance checklist, `R1.5/R3` 2–3 page pilot) | Captures high-intent subscription replacement demand safely without doorway pages, trademark misuse, or `R1` slippage |
| **`§9.2`, `§10`, `§11–12`, `§13.3`, `§14`** | Aligned calculator TCO labels, case-study proof mapping + varied anchors, Probo vendor context without keyword injection, paid vs organic CPC separation, and post-launch GSC/QA gates + Planning Status Disclaimer | Ensures SEO supports calculators, case studies, Probo, and paid landing pages cohesively and safely |
| **`§15` & `§16 [NEW]`** | Expanded `BLOCKED-OWNER` register (`#11`–`#13`) and added **Prioritized Research Backlog & Master Gate Checklist** | Gives the founder explicit sign-off controls and tracks unverified seeds and missing GSC exports transparently |

### 0.1 Core Transformation Mandate & Preservation Contract
Reframe Projekts Vision from an engineering-jargon agency into a premium, approachable **digital business partner** for business owners who want to get online, attract customers, simplify everyday operations, reduce avoidable software subscriptions, and own their systems.

- **Primary Proposition (Preserved):** *"Grow your business. Simplify your work. Own your technology."*
- **Four Discovery Buyer Goals (Preserved):** `get-online` (*Get online*), `grow-online` (*Grow online*), `work-smarter` (*Work smarter*), `own-more-spend-less` (*Own more and spend less*).
- **Primary Conversion:** A useful business conversation leading to a qualified enquiry — never an engineering brief test.
- **Secondary Conversions:** Exploring real work, selecting a clear starting package or custom path, running a multi-subscription software savings check, and generating an optional personalized Probo Business Opportunity Report.
- **No-AI Usability Mandate:** Every visitor must be able to browse services, inspect proof, compare packages, calculate software savings, and contact the team without opening Probo.
- **Surgical SEO Preservation Contract:**
  1. Preserve the approved visual direction, 3D Probo hero animation, mascot, component architecture, page hierarchy, commercial packages, existing integrations, and Probo's friendly advisory role. Never redesign a section solely to accommodate keywords.
  2. Preserve existing indexable routes, specialist technical content, relevant search intent, and current `GF` SEO gains. Reuse suitable existing pages first; never change URLs, canonicals, titles, or H1s indiscriminately.
  3. Business-first language is mandatory: **no** keyword stuffing, awkward exact-match phrasing, artificial keyword density targets, fabricated claims, mass-generated pages, or repetition of near-identical phrases.
  4. Prefer targeted copy insertions over full rewrites. Any change that materially affects approved design, scope, release timing, or existing ranking intent (`#11`–`#13` in `§15`) requires explicit founder approval before implementation.

### 0.2 Three-Release Architecture (Strict Independent Delivery)
Do not block a commercially usable website behind advanced AI agent tooling, external web-analysis features, or unvalidated SaaS displacement pages. Phases `0–12` represent workstreams; Phases `9–12` execute as **release-specific gates** for every release.

```mermaid
flowchart LR
  R1["R1: Commercial Website (Phases 0 -> 0.5 -> 1 -> 2* -> 3 -> 4 -> 5* -> 6 + Direct Contact/Campaigns/Analytics + Gates 10-12)"] --> R2["R2: Probo Business Advisor (Phase 7 + Phase 8 Core Tools + Handoff + Gates 10-12)"]
  R2 --> R3["R3: Evidence-Led Intelligence (Optional Phase 8 URL Analyzer/Lookup + Validated Alternatives Pilot + Gates 10-12)"]
```

| Release | Scope & Phase Sequence | Feature Flags / Isolation | Exit Condition |
|---|---|---|---|
| **R1 — Commercial Website** | `Phase 0` → `0.5` → `1` → `2 ★` → `3` → `4` → `5 ★` → `6` → `Phase 9` (direct contact + campaign template + analytics) → `Phases 10–12` | `PACKAGES_PRICING_APPROVED=false` (default until `G5★`); existing Probo retained with R1 factual-sync & consent hotfix | Business-first site live, keyword-to-URL map verified (`G0.5`), verified proof & claim registry, direct contact working, existing Probo non-regressed, all 62+ SEO gates passing, founder sign-off |
| **R2 — Probo Business Advisor** | Reuses R1 `lib/catalog-public.js` & `lib/cost-models.mjs` → `Phase 7` → `Phase 8` (core tools, `ProboCard` v1, SQLite tables) → `Phase 9` (handoff/report analytics) → `Phases 10–12` | `NEXT_PUBLIC_PROBO_ADVISOR_V2` & `PROBO_ADVISOR_V2` (`false` in R1, `true` in R2 staging/prod) | Contextual advisor UI, deterministic cost/savings tools, case/package cards, editable printable report, consent-gated CRM handoff, 25-conversation eval passing |
| **R3 / R1.5 — Evidence-Led Intelligence & SaaS Pilot** | Optional `Phase 8` `analyze_website` + live `lookup_software` enrichment + validated 2–3 page `/alternatives/*` pilot (`§8.5`) + richer attribution → `Phases 10–12` | `PROBO_WEB_ANALYZER_ENABLED=false`; SaaS pilot behind `G0.5` SERP validation & `G1/G6★` sign-off | Each feature justified by observed R1/R2 demand, SERP overlap/evidence verification, SSRF/cost review, and independent authorization |

### 0.3 Non-Negotiable Technical & Operational Ground Rules
Inherited from `SEO-IMPLEMENTATION-ORCHESTRATION-PLAN-2026-12-01.md` and `projekts-vision-transformation-spec-v1.1.md`:
1. **Protected Data — Never Read, Copy, or Commit:** `data/crm.sqlite*`, `.env.local`, `projekts-seo-intellegence/credentials/`, and any `.env` inside client folders.
2. **Sandbox QA Mode for All Local Servers:** Every local test/preview server runs with isolated disposable SQLite (`CRM_DB_PATH=<temp-sqlite>`) and blanked external delivery keys (`CONTACT_WEBHOOK_URL=`, `RESEND_API_KEY=`, `OPENAI_API_KEY=` except controlled live-model evals). Baseline launcher is `npm run preview:seo-release` on `127.0.0.1:3100`.
3. **Read-Only Client Evidence Repos:** Client folders (`A:\Glitz`, `A:\PROJEKTS\Glitz HQ`, `A:\Riseup Roofing Main Dir`, `A:\riseup-crm`, `A:\riseuproofing`, `A:\Glitz\roofing\rise-up-next`, `A:\PROJEKTS\telal\propertymanagement-v2`, `A:\work\Rawan\telal`) and `.local-seo/evidence/*.md` are read-only sources.
4. **Protected Stack & Assets:** Preserve Next.js `16.4.5` App Router, React `19.3.1`, `three@0.187.0`, `gsap@3.15.1`, `node:sqlite` (`lib/crm-db.js`), OpenAI `/v1/responses` (`app/api/chat/route.js`), zero-dependency TypeScript/JS modules (do **not** add `zod`, Prisma, Postgres, or extra UI frameworks), and the existing VPS PM2/Nginx architecture (`ops/VPS-RELEASE.md`).
5. **Protected 3D Mascot & Hero:** Never replace `HeroSection.jsx`, `lib/probo.js`, `lib/probo-worker.js`, `lib/probo-render.worker.js`, `lib/three-probo-core.js`, `lib/three-probo-scenes.js`, or `#pv-brand-mark`.
6. **No Silent Scope Expansion or Production Deploys:** Never delete technical guides (`/blog/*`) or specialist services (`/services/*`) to simplify navigation, never invent client metrics or quotes, and never deploy to VPS without explicit founder authorization.

---

## §1. Repository Ground-Truth Baseline & 7 Critical Reconciliations

The deployed baseline (`commit e38388c`, `2026-12-02`) already ships **62 indexable URLs** (`9 core + 4 team + 10 service + 13 solution + 21 guide + 3 case-study + 2 tool`), **2 `noindex` legal pages** (`/privacy`, `/terms`), **4 `404` `excluded-standalone` draft case studies**, and **30 single-hop `308` redirects** (`content/redirects.json`), passing `scripts/check-seo-quality.mjs --profile=GF` with `0` errors / `0` warnings and `14/14` Lighthouse `100/100/100` (A11y/Best Practices/SEO).

Every implementation agent **must** account for the **7 repository reconciliations** below:

1. **P0 Landmine — Contact Form Honeypot Collision (`app/api/contact/route.js:99-108`):**
   - *Current Code:* `const honeypot = typeof body?.companyWebsite === 'string' ? body.companyWebsite.trim() : typeof body?.website === 'string' ? body.website.trim() : ''; if (honeypot.length > 0) return NextResponse.json({ ok: true }, { status: 200 });`
   - *Conflict:* Phase 9 requires an optional visitor **"Website"** field on the contact form. Sending `website` in the JSON payload today silently triggers the bot honeypot, returns fake HTTP `200 { ok: true }`, and **drops the real lead** without saving to SQLite.
   - *Mandatory Fix (R1 Phase 9):* Use `businessWebsite` exclusively for the real optional visitor URL input across `components/sections/ContactSection.jsx`, `app/api/contact/route.js`, and `leads.requirements_json`. Remove `body?.website` from the honeypot check and keep `companyWebsite` exclusively as the hidden `tabIndex={-1}` `aria-hidden="true"` trap. Add an integration assertion to `scripts/check-contact-api.mjs` confirming a request with `businessWebsite: "https://example.com"` creates a row in `leads`.

2. **P0 Landmine — Stale & Contradictory Facts Hardcoded in `lib/probo-chat-knowledge.js` (`:87, :100-104, :193, :221-233`):**
   - *Current Code:* While `content/*.ts` and `content/case-studies.ts` were verified and updated on Dec 1–2, 2026, `lib/probo-chat-knowledge.js` was left stale: it cites closed `"Vista, CA"` for Glitz, stale `"7 to 75 indexed URLs / 259 clicks / 10-phase wizard"` (verified: `64/69` submitted sitemap URLs, `266` clicks & `11,851` impressions over Sep 1–Nov 29, 2026 as of Dec 1, `7-Stage / 29-Step` wizard), stale `"4-stage CRM"` for Rise Up (verified: `5-macro / 15-Kanban` stage pipeline + `Proposal Studio`, live at `/case-studies/rise-up-construction`), wrong v1 Telal features (`"maintenance ticketing, tenant CRM, technical SEO"` — verified v2: FastAPI + SQLite WAL, EN/AR RTL, `0.001 OMR`, `5%` Oman VAT `TaxInvoice`, Puppeteer PDFs, live at `/case-studies/telal-al-bidaya`), and falsely states `"Six additional client projects remain compilation entries at /case-studies, with no standalone case pages"` (3 full case studies are live; 4 remain compact).
   - *Mandatory Fix (R1 Phase 1 hotfix, before R2):* Eliminate duplicated facts in `lib/probo-chat-knowledge.js` by reading verified descriptions, metrics, and case-study availability from the shared `lib/catalog-public.js` `[NEW]` module.

3. **P0 Landmine — Silent Unconsented Lead Creation in `app/api/chat/route.js` (`:604-629, :779-809`) & Turn-2 Sales Pressure (`lib/probo-chat-knowledge.js:248-266`):**
   - *Current Code:* `extractInlineLeadDetails()` (`app/api/chat/route.js:604-629`) and `[[CAPTURE:...]]` (`:779-809`) write `probo_chat_inline` leads into `leads` automatically whenever an email or phone pattern appears in chat, without presenting a summary or capturing explicit consent. `PROBO_SYSTEM_PROMPT` also pressures visitors for contact details on turn 2 (`Beat 2`).
   - *Mandatory Fix:*
     - In **R1** (before R2): Disable `extractInlineLeadDetails()` auto-lead insertion in `app/api/chat/route.js` so leads are only written when a visitor explicitly submits a visible handoff form (`probo_chat_card`), and update `PROBO_SYSTEM_PROMPT` to remove turn-2 pushiness and align with Spec §7.3.
     - In **R2**: Replace regex `[[LEAD:...]]` / `[[CAPTURE:...]]` tags with typed `handoffReview` cards and `submit_business_inquiry` requiring explicit user confirmation, separate report vs transcript consent checkboxes (`lead_consents` table), and idempotency keys.

4. **P1 Landmine — Hardcoded Legacy H1/Title/DOM Assertions in `scripts/check-hero.mjs` (`:21-31, :78-100`):**
   - *Current Code:* Asserts exact old regexes (`Custom software development and AI automation that run your business.`, `.pv-work-stage-tabs`, old service `<title>` strings).
   - *Mandatory Fix (R1 Phase 0/3):* Refactor `scripts/check-hero.mjs` into two distinct checks: (a) **Immutable Hero & Security Invariants** (`[data-hero]`, `[data-probo-mount]`, `[data-probo-btn]`, zero `<img>/<picture>/<video>` inside robot button, `waveHoldSec >= 1.8`, Three.js physical shader chunks, zero `sk-proj-` secret leaks, `info@projektsvision.com`, leadership order `Zeeshan Khan < Christian Lavalle < Umar Farooq < Bilal Ahmed`, zero `"North America"` restriction), and (b) **Catalog-Synced Copy Checks** validating `<title>` and `<h1>` against `content/page-meta.ts` rather than stale regex literals.

5. **P1 Landmine — Harmonizing Plain Business Language with `GF` SEO Quality Gates (`scripts/check-seo-release.mjs` & `scripts/check-seo-quality.mjs`):**
   - `scripts/check-seo-quality.mjs --profile=GF` enforces:
     - `WORD_MINIMUMS`: `service >= 1800`, `solution >= 1200`, `guide >= 1500`, `case-study >= 1500`, `tool >= 800`, `team >= 150`.
     - `PAYLOAD_BUDGETS`: `guide/case <= 30 KB` gzipped (`minTextExclRscPct: 30%`, `minMainOfTextPct: 70%`), `service/solution <= 40 KB` (`25% / 65%`), `default <= 40 KB` (`20% / 60%`), max RSC `<= 60%`, `0` streamed `<div hidden id="S:">` blocks.
     - `<title>` `<= 60 chars` AND `<= 580 px` (`estimateTitlePixelWidth`); `metaDescription` `140–155 chars`; unique `ogTitle` & `1200×630` PNG OG image.
     - `0` blocked H2 phrases, `0` generic anchors, `40–60` word direct `<p>` snippet under question-style H2s, Flesch `>= 45` commercial / `>= 40` technical, avg words/sentence `<= 20`, pairwise 5-gram Jaccard `<= 0.20`, and `assertSeoFields` (`content/validate.ts`: `author`, `reviewedBy`, `evidence >= 2`, `sources >= 2` on guides/pillars/team).
   - *Resolution:* Keep **progressive disclosure** on `/services/[slug]`, `/solutions/[slug]`, and `/case-studies/[slug]` — lead above the fold with plain business outcomes, customer/staff capabilities, and packages; keep deep technical architecture, schema notes, and engineering appendices in lower topical H2s so every word minimum, payload budget, and search ranking signal remains green.

6. **P1 Landmine — Mascot Cameo Sprawl vs Singleton WebGL Budget (`PROBO-AUDIT.md` & `components/shared/ProboCameo.jsx`):**
   - Hero 3D (`components/HeroSection.jsx`, `lib/probo.js`, `lib/probo-worker.js`) remains untouched. Secondary boxed cameos in `AudiencesSection.jsx` and `FaqSection.jsx` are removed/kept omitted per Spec §2.1.1 (*"avoid mascot repetition and decorative clutter"*), and `lib/probo-stage.js` keeps total live WebGL contexts `<= 2` sitewide.

7. **P1 Landmine — Calculator Backwards Compatibility & OMR Precision (`lib/cost-models.mjs`, `components/tools/CostCalculator.jsx`, `content/tools.ts`):**
   - `content/tools.ts` embeds `#calculator` iframes and documents `compareCosts()`, `EXAMPLE_TCO`, and `EXAMPLE_WALLET` tested by `scripts/check-cost-models.mjs`.
   - *Mandatory Fix (R1 Phase 5):* Preserve `compareCosts()`, `EXAMPLE_TCO`, and `EXAMPLE_WALLET` exports intact while adding `calculateSubscriptionSavings(input)` using integer minor-unit arithmetic (`100` for `USD/GBP/EUR/PKR`, `1000` baisa for `OMR` matching Telal's 3-decimal standard).

---

## §2. Multi-Agent Orchestration, Worktree Topology & Gate Protocol

### 2.1 Agent Roster & Exclusive File Ownership
Parallel work uses isolated git worktrees (`share` mode) on separate preview ports so `next build` and file edits never collide.

| ID | Role | Workspace / Port | Exclusive File Ownership | Active Phases |
|---|---|---|---|---|
| **CO** | Lead Coordinator | `main` (`3100`) | Integration merges, `next build`, `docs/transformation/*`, gate tags (`r1-g*`, `r2-g*`), `SEO-SINGLE-LAUNCH-MANIFEST.json` final sync | All |
| **S1** | Repo, SEO & Route Inventory | `share` (`3101`) | `docs/transformation/00-route-inventory.json`, `docs/transformation/00b-keyword-url-matrix.json`, `scripts/check-hero.mjs`, `scripts/check-seo-quality.mjs`, `scripts/check-seo-release.mjs`, `content/redirects.json`, `content/sitemap.ts` | 0, 0.5, 1, 10 |
| **S2** | Positioning, Copy & Catalog | `share` (`3102`) | `content/types.ts`, `content/packages.ts` `[NEW]`, `content/claims.ts` `[NEW]`, `lib/catalog-public.js` `[NEW]`, `scripts/check-catalog.mjs` `[NEW]`, `content/page-meta.ts`, `content/pricing.ts`, `content/faq.ts`, `docs/transformation/01-copy-and-ia-map.md`, `docs/transformation/00b-saas-displacement-backlog.md` | 0.5, 1, 3, 5 |
| **S3** | Visual System & Art Direction | `share` (`3103`) | `PRODUCT.md` `[NEW]`, `DESIGN.md` `[NEW]`, `app/globals.css`, `app/home.css`, `app/growth.css`, `app/_explorations/[variant]/page.jsx` `[NEW, local-only]`, reusable UI primitives in `components/shared/*` & `components/ui/*` `[NEW]` | 2 |
| **S4** | Frontend Pages & Calculators | `share` (`3104`) | `app/page.jsx`, `components/shared/PrimaryLinks.jsx`, `components/shared/SubpageHeader.jsx`, `components/sections/*`, `app/services/**`, `app/solutions/**`, `app/pricing/page.jsx`, `app/blog/page.jsx`, `app/tools/**`, `app/about/page.jsx`, `app/contact/page.jsx`, `app/lp/[slug]/page.jsx` `[NEW]`, `lib/cost-models.mjs`, `components/tools/CostCalculator.jsx`, `scripts/check-cost-models.mjs` | 3, 4, 5, 9 |
| **S5** | Case Studies & Evidence | `share` (`3105`) | `content/case-studies.ts`, `content/portfolio.ts`, `app/case-studies/**`, `components/case-studies/*`, `components/work/*`, `docs/transformation/06-claim-registry.json` | 6 |
| **S6** | Probo Advisor, CRM & Security | `share` (`3106`) | `lib/probo-chat-knowledge.js`, `components/chat/*`, `app/api/chat/route.js`, `lib/probo-agent/*` `[NEW]`, `app/api/contact/route.js`, `lib/analytics.js`, `app/api/analytics/collect/route.js`, `lib/crm-db.js`, `components/crm/*`, `scripts/eval-probo-advisor.mjs` `[NEW]`, `scripts/check-contact-api.mjs` | 1 (hotfix), 7, 8, 9, 11 |
| **V** | Independent Verifier | `inherit` (read-only) | `docs/transformation/gates/G<n>-verifier.md` (fresh context; never edits product code) | Every gate |
| **Q** | Visual & Browser QA | `browser` / Playwright | `scripts/visual-qa.mjs`, `.local-seo/visual-qa/*` screenshots at `360, 390, 768, 1024, 1440, 1920` px | G0, G2, G3, G4, G7, G11 |

### 2.2 Quality Skill & Documentation Conventions
- **Impeccable Design Workflow (Phase 2 & UI Gates):** Run `impeccable context` once per UI phase; capture durable product/design truth in `PRODUCT.md` and `DESIGN.md` during Phase 2; run `impeccable detect --json <changed targets>` after UI edits at Gates `G2`, `G3`, `G4`, `G7`, and `G11`.
- **Ponytail Minimal-Diff Discipline:** Reuse `Container`, `Section`, `Reveal`, `SubpageLayout`, `InlineText`, `lib/seo.js`, `lib/cost-models.mjs`, and `lib/crm-db.js`. Every new non-trivial helper ships with an assert-based script in `scripts/`.
- **`docs/transformation/` Artifact Directory `[NEW]`:**
  - `release-matrix.md` — release-by-phase applicability, flags, deferred items, and gate sign-offs.
  - `00-route-inventory.json` & `00-baseline-report.md` — reconciled route manifest, protected assets, baseline crawl/CWV/Playwright results.
  - `00b-keyword-url-matrix.json` & `00b-saas-displacement-backlog.md` — verified Semrush keyword-to-URL mapping, excluded terms, SERP findings, and prioritized vendor research backlog.
  - `01-copy-and-ia-map.md` — buyer goal mappings, navigation tree, surgical before/after diffs, jargon substitutions, route decisions.
  - `02-art-direction-comparison.md` — A/B/C exploration screenshots, scoring matrix, founder choice.
  - `05-package-economics.md` — package margins, boundaries, qualification rubric, calculator assumptions.
  - `06-claim-registry.json` — claim verification ledger & client publication permissions.
  - `08-probo-eval-report.json` — 25-conversation rubric scores, security/SSRF checks, token cost per session.
  - `09-analytics-dictionary.md` — event catalog, CRM metrics, baseline & post-launch cadence.
  - `gates/G0..G12-report.md` & `gates/G<n>-verifier.md` — committed pass/fail evidence per gate (including `G0.5`).

---

## §3. Release-by-Phase Applicability Matrix (`R1` vs `R2` vs `R3`)

| Phase | R1 — Commercial Website | R2 — Probo Business Advisor | R3 / R1.5 — Evidence-Led Intelligence & SaaS Pilot |
|---|---|---|---|
| **0. Discovery & Baseline** | Full 68-route + 30-redirect manifest, `360..1920` Playwright baselines, `measure:seo-release`, `check-hero.mjs` split | Snapshot R1 baseline + current chat/CRM latency & error baseline | Snapshot R2 conversation transcripts & demand logs |
| **0.5 Keyword & SERP Intelligence (`G0.5`)** | Semrush CSV verification (`keyword_gap_projektsvision.com (1).csv`), US SERP overlap checks, 12-cluster URL matrix, `G0.5` pass before copy edits | Validate advisor service/vendor ID alignments; zero keyword injection in replies | Research unverified SaaS alternatives & automation seeds prior to pilot expansion |
| **1. Positioning, IA & Shared Catalog** | Buyer goals, nav/footer IA, surgical copy diff, `content/packages.ts` (draft), `content/claims.ts`, `lib/catalog-public.js`, R1 Probo knowledge/consent hotfix, provisional-route intent check `★` | Extend `lib/catalog-public.js` with structured Probo pitch & `relatedVendorIds` | Add optional external intelligence metadata fields |
| **2. Visual Language & Components** | `PRODUCT.md`/`DESIGN.md`, semantic CSS tokens, 3-way homepage exploration `★`, component gallery, retire redundant FAQ/Audience cameos | Add `ProboCard` v1 primitives, expanded report modal/drawer, mobile `100dvh` sheet | Add URL-analysis evidence badges & attribution charts |
| **3. Homepage Transformation** | All 11 sections (`Hero`..`Final CTA + Resources`), preserved 3D Probo & resource links; hub framing only | Contextual Probo goal triggers wired to `ProboChatWidget` | Optional dynamic social proof / attribution experiments |
| **4. Services, Solutions, Resources, About** | 4-goal `/services` hub, progressive-disclosure details, SEO-aligned `<title>`/`<h1>`, audited `/solutions`, `/blog` Business vs Technical filter, `/tools`, `/about`, footer | Contextual Probo openings per service/solution/tool route | Validated 2–3 page SaaS displacement pilot (`§8.5`) & cross-links |
| **5. Packages & Cost Calculators** | 3-tier package layout (prices disabled until `PACKAGES_PRICING_APPROVED=true` `★`), multi-row `calculateSubscriptionSavings()` | `calculate_software_costs` & `calculate_potential_savings` shared engine + `costComparison` card | Richer PDF/report export & vendor fee benchmark updates |
| **6. Case Studies & Evidence** | Claim registry, 12-section template, cluster proof mapping (Glitz/Rise Up/Telal) & 4 compact projects (`published: false` preserved) `★` | `find_case_studies` tool & `caseStudy` card pulling verified snippets | Add newly cleared client studies (`BLOCKED-OWNER` resolved) |
| **7. Probo Advisor UX** | **Deferred** (R1 keeps existing widget with R1 factual-sync & no-auto-lead hotfix) | Subtitle, plain starters, 8 entry surfaces, same-site persistence, mobile `visualViewport`, 6 acceptance fixtures | Multi-step report refinement & guided audit follow-up UX |
| **8. Probo Backend, Tools & Security** | **Deferred** (R1 disables silent regex auto-capture only) | `/v1/responses` tool loop, 10 core tools, `ProboCard` union, SQLite `chat_profiles`/`business_reports`/`lead_consents`, printable report | Gated `analyze_website` (SSRF-hardened), live `lookup_software`, advanced PDF design `★` |
| **9. Contact, Campaigns & Analytics** | Fix `website` honeypot collision (`businessWebsite`), business-goal form, 13-event dictionary (direct/UI events), 1st validated `/lp/[slug]` template (`noindex`) | Wire `probo_*` funnel events, consent-gated Probo handoff, attribution persistence | Offline qualified-lead / closed-deal feedback sync (`gclid`/`fbclid` with consent) |
| **10. SEO & Performance Preservation** | Crawl diff vs `GF`, `62+` indexable 200s, `0` hidden streams, CWV `< 10%` regression | Lazy-load advisor v2 bundle, zero initial-load LLM call, CWV check | Re-verify bundle & latency impact of R3/pilot features |
| **11. Independent QA & Visual Sign-Off** | Cross-viewport Playwright `360..1920`, keyboard/zoom/a11y, existing Probo non-regression | Full 15-scenario matrix + 25-conversation advisor evaluation (`0` P0, `>= 90%` pass) | Live SSRF/injection red-team + cost-cap stress tests |
| **12. Staged VPS Rollout** | `package-vps-release.py`, Linux build, SQLite online backup, PM2 cutover `★` | Enable `PROBO_ADVISOR_V2=true` after staged smoke & rollback rehearsal `★` | Enable `PROBO_WEB_ANALYZER_ENABLED=true` or SaaS pilot per approved increment `★` |

---

## §4. Phase 0 & Phase 0.5 — Discovery, Baseline & Keyword Intelligence (`Gates G0` & `G0.5`)

### 4.1 Reconciled Route Inventory Baseline (`docs/transformation/00-route-inventory.json`)
Start from `SEO-SINGLE-LAUNCH-MANIFEST.json` (`68` entries) + `content/redirects.json` (`30` `308` rules) + operational/API routes:

| Category | Count | Current Status | Indexable | Proposed Treatment |
|---|---|---|---|---|
| Core & Hub Pages (`/`, `/about`, `/services`, `/pricing`, `/contact`, `/solutions`, `/tools`, `/case-studies`, `/blog`) | `9` | `200` | `Yes` | `restructure` (`/`, `/services`, `/pricing`, `/case-studies`, `/contact`); `improve-intro` (`/solutions`, `/blog`, `/tools`, `/about`) |
| Team Profile Pages (`/about/team/{zeeshan-khan,christian-lavalle,umar-farooq,bilal-ahmed}`) | `4` | `200` | `Yes` | `preserve` (`photo` / `sameAs` remain `BLOCKED-OWNER`) |
| Service Detail Pages (`/services/[slug]`) | `10` | `200` | `Yes` | `restructure` (progressive disclosure: business outcome top, technical specs bottom) |
| Solution Blueprint Pages (`/solutions/[slug]`) | `13` | `200` | `Yes` | `improve-intro` + claim audit against `.local-seo/evidence/*` |
| Flagship Guides (`/blog/[slug]`) | `21` | `200` | `Yes` | `preserve` (100% URL/content/author integrity) |
| Published Case Studies (`glitz-and-glamour-studio`, `rise-up-construction`, `telal-al-bidaya`) | `3` | `200` | `Yes` | `restructure` (12-section editorial template + claim registry) |
| Draft Case Studies (`al-ghawali-manpower`, `himalaya-security`, `think-on-trip`, `opulique-oman`) | `4` | `404` | `No` | `preserve` at `published: false` until written client sign-off (`BLOCKED-OWNER`) |
| Cost Calculators (`/tools/custom-software-tco-calculator`, `/tools/wallet-loyalty-cost-calculator`) | `2` | `200` | `Yes` | `restructure` interactive widget (`CostCalculator.jsx`), preserve `#calculator` embed & prose SEO |
| Legal Pages (`/privacy`, `/terms`) | `2` | `200` | `No` | `preserve` (`noindex`; update privacy copy in R2 for chat retention/consent) |
| Provisional / Deferred Routes (`/services/business-website-development`, `/solutions/software-subscription-replacement`, `/solutions/custom-crm-development`, `/lp/[slug]`, `/alternatives/[slug]`) | `0–5` | `—` | `G1 ★` / `noindex` (`/lp/*`) | `propose-new-gated` (`R1` routes require `G0.5` + `G1★`; `/alternatives/*` deferred to `R1.5/R3` pilot) |
| Operational & API Routes (`/api/chat`, `/api/contact`, `/api/analytics/collect`, `/api/crm/**`, `/crm`, `/clients/[file]`, `/brand-logo-512.png`, `/sitemap.xml`, `/robots.txt`) | `—` | `200/401/405` | `No` | `preserve` core endpoints; harden `/api/contact` (`R1`) and `/api/chat` (`R1` hotfix + `R2` v2) |

### 4.2 Protected Asset Registry
No Phase 1–12 edit may replace, degrade, or introduce regressions in:
- `components/HeroSection.jsx`, `lib/probo.js`, `lib/probo-hero.js`, `lib/probo-worker.js`, `lib/probo-render.worker.js`, `lib/probo-scenes.js`, `lib/probo-stage.js`, `lib/probo-stage-worker.js`, `lib/probo-stage-render.worker.js`, `lib/three-probo-core.js`, `lib/three-probo-scenes.js`
- `public/probo-avatar.webp` (`< 40 KB`), `public/probo-hero-mobile.webp`, `public/probo-poster.png` (OG/JSON-LD only), `public/fonts/outfit-latin.woff2`
- SVG brand mark `#pv-brand-mark` (`app/page.jsx`, `components/shared/SubpageHeader.jsx`)

### 4.3 Baseline Capture & Gate G0 Verification
Extend `scripts/visual-qa.mjs` to support viewports `360×800`, `390×844`, `768×1024`, `1024×768`, `1440×900`, and `1920×1080`, capturing `?intro=0` settled screenshots plus a separate real-motion hero animation sequence, keyboard tab order, console/network errors, and Probo closed/open/streaming/error states.

**Gate G0 Exit Commands (`PLANNED — NOT EXECUTED`):**
```bash
npm run build && npm test && npm run test:seo
npm run preview:seo-release   # in background on 127.0.0.1:3100
npm run check:seo-release
node scripts/check-seo-quality.mjs --profile=GF
npm run measure:seo-release
node scripts/visual-qa.mjs --baseline
```
**Pass Criterion:** Zero new failures on unchanged tree; `00-route-inventory.json`, `00-baseline-report.md`, and `360..1920` baseline screenshots committed to `docs/transformation/`.

---

### 4.4 Phase 0.5 — Pre-Copy Keyword Intelligence & SERP Gate (`Gate G0.5`) `[NEW]`

Executes immediately after `Gate G0` and **before** finalizing Phase 1 copy edits, navigation/IA labels, or creating any new commercial route.

#### 4.4.1 Source Audit & Access Limitations (Inspected `2026-12-03`)
| Source | Coverage & File Facts | Limitations / Unknowns (Never Fabricate) |
|---|---|---|
| **Primary Semrush Gap Export:** `c:\Users\imzee\Downloads\keyword_gap_projektsvision.com (1).csv` | `10,000` rows (`827,352` bytes, `mtime: 2026-12-03T01:29:34Z`). Competitors: `sphereinc.com/...`, `americaneagle.com`, `buildableworks.com`, `binary-studio.com`. `projektsvision.com` rank = `0` across all `10,000` rows. | Contains **no** embedded geography or export-date column (US English is intended market, not asserted as CSV metadata); contains **no** Personal KD (`PKD%`); several `Intent` cells are blank (`""`). |
| **Earlier Semrush Gap Export:** `c:\Users\imzee\Downloads\keyword_gap_projektsvision.com.csv` | `10,000` rows (`841,754` bytes, `mtime: 2026-11-07T14:14:03Z`). Competitors: `mubbits.com`, `appicoders.com`, `marceldigital.com`, `tekrevol.com`. | Used solely as secondary cross-reference (`csv(0)-2026-11-07`) when a term is absent from `(1).csv` (`custom software development`, `ai automation services`). |
| **Live Site Baseline:** `.local-seo/crawl-projektsvision.com-2026-12-02-live.json` & `.local-seo/ctr-tests.md` | Verified `62` live indexable `200` pages, titles, H1s, meta descriptions, word counts. | `Pre-28d` GSC metrics in `.local-seo/ctr-tests.md` remain `_Pending GSC_`. |
| **US SERP Overlap Checks (`2026-12-03`):** | Inspected 4 representative US query pairs: (1) `local SEO services for small business` vs `SEO services for small business`; (2) `custom CRM development` vs `custom CRM builder`; (3) `website developers for small business` vs `custom web development services`; (4) `Square Appointments alternatives` & `JobNimbus alternatives`. | Live Google US SERPs for all remaining unverified clusters/SaaS brands were not fetched; marked `provisional` until `G0.5` live check. |
| **Unavailable Inputs (Disclosed):** | Google Search Console (`sc-domain:projektsvision.com`) query/page export; live Semrush Keyword Magic/Overview API access. | Missing metrics stay `unknown` (`pasted-seed` retains founder-supplied Vol/KD with `Intent: unknown, CPC: unknown`; unresearched terms stay `unverified`). |

#### 4.4.2 Keyword Filtering Rules & Excluded CSV Noise
Filter strictly for services Projekts Vision delivers and plausible buyers. **Exclude:**
1. **Competitor / Third-Party Navigational Leakage (`csv(1)`):** `american eagle careers` (`12,100`), `ae.com` (`6,600`), `american eagle.com` (`8,100`), `americaneagle.com` (`2,400`), `shopify` (`1,220,000`), `wordpress` (`450,000`), `bigcommerce` (`74,000`), `thoroughbred diesel kentucky` (`18,100`), `huron gastro` (`5,400`), `village of bellwood` (`5,400`), `algolia` (`8,100`).
2. **Job / Hiring Queries:** `full stack developer` (`6,600`), `american eagle hiring` (`2,400`).
3. **Pure Informational Dev/News Queries (no commercial fit):** `what is a sitemap` (`74,000`), `what is metadata` (`33,100`), `http status codes` (`18,100`), `ga4 news` (`12,100`), `ssrf` (`3,600`), `devops automation services` (`480`).
4. **Unsubstantiated Local-Office / City Proximity Queries:** `website design company near me` (`2,900`), `app development orlando fl` (`2,400`), `business web design dc` (`2,400`), `chicago web designers for small businesses` (`880`). *(Note: offering **Local SEO services** to US small businesses remotely **is** valid and evidenced by Glitz & Rise Up.)*
5. **Un-Evidenced Regulated Verticals:** `custom healthcare software development` (`2,900`, `csv(1)` — excluded unless verified healthcare client compliance proof exists).
6. **Product / Low-Code / Free-Tool Intent Mismatches:** `custom crm builder` (`110`, `KD 10`, `\$25.13`) skews toward low-code SaaS products (Retool, Bubble, Appsmith) rather than bespoke CRM development; broad `[brand] alternatives` (`Square Appointments alternatives`, `JobNimbus alternatives`) skews toward SaaS directory roundups (G2, Software Advice, Cal.com) unless qualified by `vs custom software` or `without per user fees`.

#### 4.4.3 Master Keyword-to-URL & Copy Placement Matrix (12 Clusters)
*(Singular/plural variants sharing SERP intent are merged under one primary route — volumes are **never** summed. Every proposed `<title>` below has been pre-checked to `<= 60` chars AND `<= 580 px` under `estimateTitlePixelWidth` in `scripts/check-seo-quality.mjs`.)*

| # | Cluster & Primary Candidate (`Vol / KD% / Intent / CPC` · Source) | Merged Secondary Candidates | Existing Rank / US SERP Evidence (`2026-12-03`) | Primary Destination URL & Competing URL Remediation | Goal & Proof IDs | Proposed `<title>` (`ch / px`) & Copy Placement | Priority / Release / Status | Rationale |
|---|---|---|---|---|---|---|---|---|
| **1** | **Custom software + Small business software** `custom business software development` (`720 / 20 / I / \$60.14` · `csv(1)`) | `custom business software` (`590 / 15 / I / \$29.91`), `custom software development agency` (`1,900 / 32 / C / \$31.37`), `custom software services` (`880 / 31 / I / \$27.36`), `custom software integration services` (`140 / 1 / C / \$0`), `b2b custom software development` (`110 / 0 / C,I / \$0`), `custom software development for small business` (`170 / 7 / C,I / \$0`), `custom software for small business` (`170 / 11 / I / \$17.33`), `custom software development` (`9,900 / 50 / C / \$26.05` · `csv(0)-2026-11-07`) | Rank `0` in `csv(1)`; GSC `unknown`. US SERPs group small-business & B2B custom software agency buyers under capability-led service pages (`buildableworks` #1, `sphereinc` #31). | **`/services/custom-software-development`** *(existing)*. Merge small-business cluster here (do **not** split). Keep `/blog/how-much-does-custom-software-development-cost` for cost research intent. | `work-smarter`, `own-more-spend-less` · Glitz, Rise Up, Telal | `<title>`: `Custom Business Software Development \| Projekts Vision` (`54ch / 515px`). H1: `Custom business software that works the way you do.` Lead + small-business & integration H2s. CTA: `Discuss your workflow`. | `P1` · `R1` · `Proposed (G0.5/G1)` | High commercial fit (`\$60.14` CPC), achievable KD (`7–20`), zero cannibalization with cost guide. |
| **2** | **CRM** `custom crm development` (`880 / 36 / I / \$18.47` · `csv(1)`) | `custom crm software development` (`480 / 32 / I / \$0`), `custom crm system` (`390 / 36 / I / \$23.84`), `bespoke crm development` (`90 / 8 / I / \$0`). *Exclude/qualify:* `custom crm builder` (`110 / 10 / I / \$25.13`) | Rank `0` in `csv(1)`; GSC `unknown`. US SERP check (`2026-12-03`) shows `custom CRM development` returns bespoke agency pages vs `custom CRM builder` returning Retool/Bubble SaaS. | **Default R1:** Merge into **`/services/custom-software-development`** (CRM section) + **`/solutions/spreadsheet-to-custom-crm`** + **`/solutions/roofing-construction-crm`**. **Conditional `G1★`:** `/solutions/custom-crm-development` if distinct 1,200w+ blueprint passes `<= 0.20` Jaccard check. | `work-smarter`, `own-more-spend-less` · Rise Up (15-stage CRM), Al Ghawali | Conditional `/solutions/custom-crm-development` `<title>`: `Custom CRM Development \| Tailored Sales & Ops Systems` (`53ch / 533px`). H1: `Custom CRM development built around your business.` CTA: `Let's talk`. | `P1` · `R1 (merge) / G1★ (new)` | Rise Up proves CRM delivery; avoids low-code builder intent mismatch and protects existing `/solutions/spreadsheet-to-custom-crm`. |
| **3** | **Web applications & custom web dev** `custom web development services` (`2,900 / 6 / I / \$11.74` · `csv(1)`) | `custom web development company` (`1,900 / 27 / C / \$19.71`), `custom web development solutions` (`320 / 12 / C / \$0`), `web application development services` (`2,400 / 30 / I / \$14.94`), `web application development company` (`2,400 / 42 / C / \$22.04`) | Rank `0` in `csv(1)`; GSC `unknown`. US SERP check (`2026-12-03`) shows bespoke portal/app engineering pages (`americaneagle` #24–25) vs SMB site packages. | **`/services/web-application-development`** *(existing)*. Differentiate clearly from SMB brochure sites (Cluster 4) and `/blog/web-app-vs-website-which-does-your-business-need`. | `get-online`, `work-smarter` · Glitz storefront + booking portal | `<title>`: `Custom Web & Web App Development Services \| Projekts` (`52ch / 520px`). H1: `Online platforms and custom web application development`. Lead + customer portal/booking H2s. CTA: `Start a conversation`. | `P1` · `R1` · `Proposed (G0.5/G1)` | Exceptional `2,900` vol at KD `6` in `csv(1)`; aligns directly with existing route. |
| **4** | **Business websites** `website developers for small business` (`1,000 / 43 / unknown / unknown` · `pasted-seed`) | `website design and seo company` (`880 / 35 / C / \$12.96` · `csv(1)`), `website development for small business` (`390 / 60` · `pasted-seed`), `website development for small businesses` (`260 / 62` · `pasted-seed`), `best website developers for small business` (`110 / 38` · `pasted-seed`), `website development company` (`8,100 / 43 / C / \$15.98` · `csv(1)` long-term secondary) | Absent from `csv(1)` except `website design and seo company` (rank `0`). US SERP check (`2026-12-03`) shows turnkey SMB packages, pricing transparency & basic SEO vs complex web apps. | **`/services/business-website-development`** *(proposed new `G1 ★`)*. If deferred at `G1`, map temporarily to `/` + `/pricing` (`Business Launch` / `Business Growth`) + `/services/web-application-development`. | `get-online` · Glitz, Rise Up public sites, `Business Launch` package | `<title>`: `Small Business Website Development \| Projekts Vision` (`52ch / 490px`). H1: `Professional website development for small businesses.` Intro + packages link. CTA: `Start online`. | `P1` · `R1-G1★` · `BLOCKED-OWNER (#4)` | Justified by distinct SMB package SERP intent & R1 `Business Launch` (`\$1,500` draft) offer; zero overlap with portals if `<= 0.20` Jaccard verified. |
| **5** | **SEO & Local SEO (Unified)** `seo services for small business` (`3,600 / 31 / C,I / \$27.17` · `csv(1)`) & `local seo services for small business` (`1,900 / 39 / unknown / unknown` · `pasted-seed`) | `small business seo services` (`5,400 / 43 / C / \$35.09` · `csv(1)`), `seo service for small business` (`1,600 / 33 / C / \$38.12`), `search engine optimization services for small business` (`1,900 / 39 / C,I / \$35.09`), `local seo services for small businesses` (`320 / 39 / blank / \$21.17` · `csv(1)`), `best local seo services for small businesses` (`90 / 38 / C / \$9.87`), `seo services` (`49,500 / 52 / C / \$16.35`), `local seo services` (`27,100 / 45 / blank / \$18.81`) | Rank `0` in `csv(1)`; GSC `unknown`. US SERP check (`2026-12-03`) shows map/GBP emphasis for `local SEO` vs broader site growth for `small business SEO`, but keeping one unified page in R1 prevents cannibalizing `/services/search-engine-optimization`. | **`/services/search-engine-optimization`** *(existing — unified; do **not** create separate local SEO page in R1)*. Retain `/services/nextjs-seo-audit` for specialist code audits and `/blog/programmatic-local-seo-nextjs-technical-checklist` for dev guides. | `grow-online` · Glitz (`266` clicks, `11,851` impr, `64/69` URLs Dec 1), Rise Up (`24,081` impr Oct 11) | `<title>`: `Small Business & Local SEO Services \| Projekts Vision` (`53ch / 494px`). H1: `Local and small business SEO services`. Supporting H2s for Google Business/local visibility + sitewide technical SEO. CTA: `Let's talk`. | `P1` · `R1-G1★` · `BLOCKED-OWNER (#11)` | Pivots generic Technical SEO wording toward higher-intent SMB/Local SEO (`KD 31–43`) while keeping technical proof intact; requires founder approval (`#11`) due to H1/title shift. |
| **6** | **Technical & Next.js SEO** `technical seo agency` (`3,600 / 21 / C,I / \$19.01` · `csv(1)`) | `next.js seo audit`, `nextjs seo`, `check nextjs page indexability` (`unverified` in `csv(1)`) | Rank `0` in `csv(1)`; GSC `unknown`. Live page already targets `Next.js SEO audit`. | **`/services/nextjs-seo-audit`** *(existing)*. Retain specialist Next.js App Router audit intent; add `technical SEO agency` naturally without overclaiming enterprise audit suites beyond actual capability. | `grow-online` · `projektsvision.com` `GF` crawl + Glitz `80/80` single-H1 | `<title>`: `Next.js SEO Audit & Technical SEO Agency \| Projekts Vision` (`58ch / 542px`). Preserve existing H1 `Next.js SEO audit and code implementation`. | `P2` · `R1` · `Proposed (G0.5/G1)` | Captures `KD 21` agency query cleanly via existing specialist page without touching `/services/search-engine-optimization`. |
| **7** | **Mobile apps** `custom mobile app development` (`1,900 / 31 / I / \$27.83` · `csv(1)`) | `custom mobile app development services` (`1,900 / 32 / I / \$14.19`), `custom mobile application development` (`1,300 / 27 / I / \$21.79`), `cross platform mobile app development services` (`880 / 28 / I / \$19.64`), `cross-platform mobile app development services` (`390 / 21 / I / \$9.26`). *Secondary:* `mobile app development` (`33,100 / 20 / I` — mixed research) | Rank `0` in `csv(1)`; GSC `unknown`. Keep `/blog/flutter-vs-react-native-which-should-you-choose` & `/blog/how-much-does-it-cost-to-build-a-mobile-app` for informational research. | **`/services/mobile-app-development`** *(existing)*. | `work-smarter`, `grow-online` · Glitz Expo app + Apple/Google Wallet companion | `<title>`: `Custom Mobile App Development Services \| Projekts Vision` (`56ch / 532px`). H1: `Custom mobile app development for customers and teams`. Cross-platform & Wallet H2s. | `P1` · `R1` · `Proposed (G0.5/G1)` | Directly matches actual Expo/Flutter + shared-backend delivery capability. |
| **8** | **Paid advertising (PPC)** `ppc management services` (`8,100 / 33 / blank / \$38.99` · `csv(1)`) | `ppc company` (`3,600 / 20 / I / \$24.80`), `ppc management` (`8,100 / 36 / I / \$29.49`), `ppc services` (`6,600 / 34 / I / \$29.03`), `search engine marketing services` (`2,400 / 24 / I / \$0`), `paid search management` (`1,000 / 27 / I / \$45.28`) | Rank `0` in `csv(1)`; GSC `unknown`. Keep `/blog/google-ads-meta-capi-server-side-attribution` & `/blog/google-ads-vs-meta-ads-for-service-businesses` for tracking guides. | **`/services/paid-advertising`** *(existing)*. Preserve explicit Google Ads + Meta Ads + server-side tracking distinctions. | `grow-online` · CAPI/GA4 architecture & landing flows | `<title>`: `PPC Management Services — Google & Meta \| Projekts Vision` (`57ch / 561px`). H1: `Google and Meta paid advertising management (PPC)`. | `P1` · `R1` · `Proposed (G0.5/G1)` | High commercial search volume (`8,100` / `KD 33`) aligning with existing route. |
| **9** | **MVP & startups** `bespoke mvp development company` (`590 / 11 / I / \$35.48` · `csv(1)`) | `custom software development for startups` (`590 / 3 / I / \$0` · `csv(1)`), `custom startup software development` (`110 / 8 / I / \$0` · `csv(1)`), `mvp development company` (`1,900 / 27 / I / \$43.44` · `csv(0)-2026-11-07`) | Rank `0` in `csv(1)`; GSC `unknown`. Preserve existing `/blog/what-is-an-mvp-and-how-do-you-build-one`. | **`/services/mvp-development`** *(existing)*. | `get-online`, `work-smarter` · ~6-week fixed-scope MVP model | `<title>`: `MVP & Startup Software Development \| Projekts Vision` (`52ch / 495px`). H1: `MVP development for startups: launch your business idea`. | `P2` · `R1` · `Proposed (G0.5/G1)` | Very low KD (`3–11`) in `csv(1)` with strong buyer alignment. |
| **10** | **AI & business automation** `ai automation services` (`1,900 / 33 / blank / \$15.21` · `csv(0)-2026-11-07`) & `hire chatbot developers` (`320 / 10 / I / \$0` · `csv(1)`) | `ai chatbot customer service` (`1,300 / 43 / I / \$39.18` · `csv(1)`), `ai automation agency` (`3,600 / 47 / I / \$8.34` · `csv(0)`). *`unverified` backlog:* `business automation services`, `AI automation for small business`, `workflow automation services`, `business process automation services`, `custom AI chatbot development` | `business automation services` & SMB variants absent from both CSVs (`unverified`). Keep `/blog/ai-workflow-automation-human-in-the-loop-guardrails` & `/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy`. | **`/services/ai-automation`** *(existing)*. Do not claim unverified metrics; verify SMB automation demand in `G0.5` live Semrush check. | `work-smarter` · Glitz Kitty 2.0 + Rise Up Proposal Studio (human-reviewed) | `<title>`: `Business & AI Workflow Automation Services \| Projekts` (`53ch / 497px`). H1: `AI assistants and business workflow automation`. | `P1` · `R1` · `Needs G0.5 Vol Check` | Preserves human-in-the-loop USP while shifting headline phrasing from dev-centric to business outcomes. |
| **11** | **Software ownership & TCO** `custom software vs SaaS` (`unverified`) | `reduce software costs`, `reduce SaaS costs`, `software subscription alternatives`, `custom software cost calculator`, `software total cost of ownership`, `self hosted business software`, `one time payment business software` (all `unverified` in CSVs) | All terms absent from both CSVs (`unverified`). Qualify `self hosted` / `one time payment` so readers never infer `$0` ongoing hosting/API fees. | **`/tools/custom-software-tco-calculator`** + **`/blog/custom-software-vs-off-the-shelf-saas-tco-guide`** + conditional **`/solutions/software-subscription-replacement`** (`G1★`). | `own-more-spend-less` · Glitz loyalty SaaS replacement + `lib/cost-models.mjs` | Tool `<title>` preserved (`53ch / 522px`); replacement `<title>`: `Software Subscription Alternatives \| Own Your Systems` (`53ch / 496px`). | `P1` · `R1 / G1★` · `Needs G0.5 Vol Check` | Core differentiator for Projekts Vision; zero duplicate calculators created. |
| **12** | **UX design & Wallet loyalty** *(existing specialist tracks)* | `ui ux design`, `apple wallet loyalty`, `google wallet loyalty`, `salon loyalty software` (`unverified` in `csv(1)`) | Preserved from `2026-12-02` `GF` release. | **`/services/product-design`**, **`/services/apple-google-wallet-development`**, **`/solutions/salon-loyalty-software`**, **`/tools/wallet-loyalty-cost-calculator`**. | `get-online`, `own-more-spend-less` · Glitz Wallet passes | Keep existing `GF`-verified titles & H1s; refine intro copy only where needed for business clarity. | `P2` · `R1` · `Preserve GF` | Protects shipped `GF` pages where live work already exists. |

#### 4.4.4 Route Decision Register (`preserve` / `improve` / `merge-candidate` / `proposed-new ★` / `defer`)
- **Preserve (`27` pages + `2` legal + `4` `404` drafts):** All `21` `/blog/*` flagship guides, `4` `/about/team/*` pages, `/tools/*` URLs (upgrading calculator UI in-place), `/privacy`, `/terms`, and the `4` unpublished case study drafts.
- **Improve Copy / Progressive Disclosure (`29` pages):** `/` (brand/goal hub only — never stuffed to rank for every service), `/about`, `/services`, `/solutions`, `/pricing`, `/contact`, `/case-studies`, `/case-studies/{glitz,rise-up,telal}`, `8` existing `/services/*` pages (excluding explicit SEO pivot below), and `13` `/solutions/*` blueprints.
- **Merge Candidate (No Separate Route in R1):**
  - *Small Business Software* (`170 / 7`) → merged into `/services/custom-software-development` (Cluster 1).
  - *Local SEO Services* (`1,900 / 39`) + *Small Business SEO* (`3,600 / 31`) → unified on `/services/search-engine-optimization` (Cluster 5; requires founder sign-off `#11` for `<title>`/`<h1>` shift away from pure Technical SEO). Split only in a future release if post-launch GSC data proves SERP split and cannibalization is avoided.
  - *Custom CRM Development* (`880 / 36`) → merged into `/services/custom-software-development` + `/solutions/spreadsheet-to-custom-crm` by default, with conditional `/solutions/custom-crm-development` gated to `G1 ★` (`#12`).
- **Proposed New (`G1 ★` Gated):**
  - `/services/business-website-development` (Cluster 4 — justified by SMB package SERPs & R1 `Business Launch` offer; requires `<= 0.20` 5-gram Jaccard vs existing web routes).
  - `/solutions/software-subscription-replacement` (Cluster 11 — keep/integrate/replace hub; requires `<= 0.20` 5-gram Jaccard vs `/solutions/spreadsheet-to-custom-crm` and TCO guide).
  - `/lp/[slug]` (`noindex, follow`, excluded from `sitemap.ts`, R1 paid campaign template).
- **Defer to Post-R1 (`R1.5 / R3`):** All `/alternatives/[slug]` vendor pages (`§8.5`) — start only with a 2–3 page pilot (`Square Appointments/Loyalty`, `Fresha`, `JobNimbus`) **after** R1 launch and live `G0.5` SERP/volume validation.

#### 4.4.5 Gate G0.5 Pass Criteria (`PLANNED — NOT EXECUTED`)
1. Every cluster in `00b-keyword-url-matrix.json` has one justified primary URL or explicit research backlog entry, with zero unverified metrics disguised as CSV facts and zero summed variant volumes.
2. Zero unresolved competing primary targets (`max` pairwise 5-gram Jaccard `<= 0.20` verified for any proposed new route before `G1` creation).
3. Representative US SERPs checked for unverified high-priority clusters (`AI automation`, `software ownership/TCO`, and pilot `SaaS alternatives`).
4. Founder signs off `#4`, `#11`, `#12`, and `#13` (`§15`) or keeps the safe merged defaults active for `R1`.

---

## §5. Phase 1 — Positioning, Navigation, Route Decisions & Shared Catalog (`Gate G1`)

### 5.1 Copy Tone, Jargon Policy & Surgical Copy Integration Contract
- **Four Discovery Buyer Goals** (`BuyerGoalId`):
  1. `get-online`: **Get online** (websites, presence, customer trust)
  2. `grow-online`: **Attract more customers** (Google visibility, local search, paid ads, repeat loyalty)
  3. `work-smarter`: **Work smarter** (custom workflows, bookings, contracts, AI assistants, automation)
  4. `own-more-spend-less`: **Own more & spend less** (consolidating overlapping SaaS tools into systems you own)
- **Primary Copy Jargon Ban:** Keep `architecture`, `RBAC`, `CRUD`, `CAPI`, `RAG`, `schema-checked`, `custody`, `stack`, `orchestration`, and `inspect builds` out of primary headlines, navigation, and buyer summaries. (Technical guides and lower progressive-disclosure engineering appendices retain accurate technical terminology.) Also enforce `BANNED_PHRASES` in `scripts/check-seo-quality.mjs:66-83` (`world-class`, `cutting-edge`, `seamless`, `robust`, `leverage`, `synergy`, `unlock`, `supercharge`, etc.).
- **Anti-Stuffing Rule:** Never force exact-match keywords into button labels, navigation links, `alt` attributes (which must describe the actual image), Probo chat replies, or case study headlines. Keep `metaDescription` (`140–155` chars) reader-focused rather than keyword lists.

#### 5.1.1 Surgical Before/After Copy Diff Table (`v1.0` / Live Baseline → `v1.1` SEO-Informed Copy)
*(Targeted insertions only; every approved H1/design boundary preserved; mobile wrapping verified at `360px`/`390px` in `G2`/`G3`.)*

| Surface | Before (`2026-12-02` Live / `v1.0` Draft) | Proposed `v1.1` Surgical Edit | Cluster & Placement | Comprehension + Search Rationale |
|---|---|---|---|---|
| **`/` Hero Subhead & `<title>` (`#11 ★`)** | Live `<title>`: `Custom Software Development & AI Automation Company`; `v1.0` subhead: *"We help businesses get online, attract customers and build digital systems that work the way they do."* | `<title>` (`#11★`): `Custom Software, Websites & Local SEO \| Projekts Vision` (`55ch / 522px`). Keep H1 `Grow your business. Simplify your work. Own your technology.` Subhead: *"We help businesses attract more customers with professional websites, local SEO services and custom business software built around the way they work."* | Brand Hub (`/` `<title>` + hero subhead) | Explains core offering in plain words to nontechnical owners while linking naturally to primary services without keyword-stuffing `/` H1. |
| **`/` Goal 1 (`Get online`)** | `v1.0`: `Get online (websites, presence, customer trust)` | *"Professional website development for small businesses that want to make a lasting first impression."* | Cluster 4 · Goal tile 1 summary | Connects buyer goal directly to Cluster 4 landing experience while staying clear and conversational. |
| **`/` Goal 2 (`Grow online`)** | `v1.0`: `Attract more customers (Google visibility, local search, paid ads, repeat loyalty)` | *"Our local SEO services and digital advertising help customers discover your business when they need you."* | Clusters 5 & 8 · Goal tile 2 summary | Uses natural `local SEO services` phrasing aligned to Cluster 5 without ranking promises. |
| **`/` Goal 3 (`Work smarter`)** | `v1.0`: `Work smarter (custom workflows, bookings, contracts, AI assistants, automation)` | *"From custom CRM development to business automation, we build systems that work the way your team does."* | Clusters 1, 2 & 10 · Goal tile 3 summary | Bridges CRM & automation clusters smoothly in plain English. |
| **`/` Goal 4 (`Own more`) & Ownership Section** | `v1.0` H2: `Your business shouldn't depend on a dozen subscriptions.` | Goal 4: *"Replace unnecessary subscriptions with custom business software that you own and control — while knowing exact ongoing hosting and third-party fees up front."* Section 6 H2: *"What if you could own the software your business depends on?"* | Cluster 11 · Goal tile 4 & `#ownership` H2 | Introduces `custom business software` naturally and qualifies ongoing costs honestly in adjacent copy. |
| **`/services/custom-software-development`** | Live H1: `Custom software development`; `<title>`: `Custom Software Development Company \| Projekts Vision` | `<title>`: `Custom Business Software Development \| Projekts Vision` (`54ch / 515px`). H1: `Custom business software that works the way you do.` Lead + H2s covering small business software, integrations, and custom CRM workflows. | Cluster 1 (`720 / 20`, `\$60.14` CPC) | Shifts from generic vendor label to high-intent SMB/B2B buyer phrasing without losing technical depth below the fold. |
| **`/services/web-application-development`** | Live H1: `Web application development services`; `<title>`: `Web Application Development Services — Next.js & SQL` | `<title>`: `Custom Web & Web App Development Services \| Projekts` (`52ch / 520px`). H1: `Online platforms and custom web application development`. Lead explains portals, bookings, and operational dashboards before stack details. | Cluster 3 (`2,900 / 6`) | Targets low-KD `custom web development services` (`2,900 / 6`) while keeping portal/app distinction clear. |
| **`/services/business-website-development` (`#4 ★`)** | *(Does not exist yet)* | `<title>`: `Small Business Website Development \| Projekts Vision` (`52ch / 490px`). H1: `Professional website development for small businesses.` Focuses on trust, enquiries, speed, and basic SEO setup. | Cluster 4 (`1,000 / 43` seed; `880 / 35` `csv(1)`) | Captures SMB website buyers distinct from web-app engineering buyers if approved at `G1★`. |
| **`/services/search-engine-optimization` (`#11 ★`)** | Live H1: `Technical SEO services shipped in your codebase`; `<title>`: `Technical SEO Services — Code Fixes, Schema & GSC` | `<title>` (`#11★`): `Small Business & Local SEO Services \| Projekts Vision` (`53ch / 494px`). H1: `Local and small business SEO services.` Lead: *"Be the business customers find when they search for the services you offer."* Keep codebase/schema fixes in lower H2s; zero ranking promises. | Cluster 5 (`3,600 / 31`, `5,400 / 43`, `1,900 / 39`) | Moves technical-only SEO copy to unified SMB + Local SEO buyer intent while `/services/nextjs-seo-audit` holds specialist technical intent. |
| **`/services/nextjs-seo-audit`** | Live H1: `Next.js SEO audit and code implementation`; `<title>`: `Next.js SEO Audit — App Router, SSR & Canonical Fixes` | `<title>`: `Next.js SEO Audit & Technical SEO Agency \| Projekts Vision` (`58ch / 542px`). Keep existing H1; weave `technical SEO agency` naturally into supporting intro for code-level SSR/indexability audits. | Cluster 6 (`3,600 / 21`) | Captures `technical SEO agency` without inflating beyond real Next.js/technical audit scope. |
| **`/services/mobile-app-development`** | Live `<title>`: `Mobile App Development Services — iOS, Android & Expo` | `<title>`: `Custom Mobile App Development Services \| Projekts Vision` (`56ch / 532px`). H1: `Custom mobile app development for customers and teams`. | Cluster 7 (`1,900 / 31`) | Aligns title with custom/cross-platform mobile app buyer intent (`KD 28–31`). |
| **`/services/paid-advertising`** | Live `<title>`: `Paid Advertising Services — Google, Meta & Server CAPI` | `<title>`: `PPC Management Services — Google & Meta \| Projekts Vision` (`57ch / 561px`). H1: `Google and Meta paid advertising management (PPC)`. | Cluster 8 (`8,100 / 33`) | Connects high-demand `PPC management services` term with real Google/Meta + server tracking capabilities. |
| **`/services/mvp-development`** | Live `<title>`: `MVP Development for Startups — 6-Week Fixed Quotes` | `<title>`: `MVP & Startup Software Development \| Projekts Vision` (`52ch / 495px`). Preserve ~6-week fixed-scope startup MVP lead and add `bespoke MVP development` context naturally. | Cluster 9 (`590 / 3–11`) | Matches `bespoke MVP` & `startup software` variants without breaking existing positioning. |
| **`/services/ai-automation`** | Live `<title>`: `AI Workflow Automation Services — Human Guardrails` | `<title>`: `Business & AI Workflow Automation Services \| Projekts` (`53ch / 497px`). H1: `AI assistants and business workflow automation`. | Cluster 10 (`1,900 / 33` `csv(0)`) | Balances everyday business workflow automation with real human-in-the-loop guardrails. |
| **Custom CRM Surface (`#12 ★`)** | Spread across `/services/custom-software-development` & `/solutions/spreadsheet-to-custom-crm` | Add H2 `"Custom CRM development built around your business"` on `/solutions/spreadsheet-to-custom-crm` (default) OR dedicated `/solutions/custom-crm-development` (`53ch / 533px`, `G1★`) focusing on lead follow-up, customer records & operations. | Cluster 2 (`880 / 36`) | Captures bespoke CRM agency intent (`\$18.47` CPC) cleanly without low-code builder confusion. |

### 5.2 Navigation & Footer Architecture
Update `components/shared/PrimaryLinks.jsx`, `app/page.jsx`, `components/shared/SubpageHeader.jsx`, and `components/sections/SiteFooter.jsx`:

- **Desktop & Mobile Primary Nav (`5` destinations + differentiated CTA):**
  1. `Services` (`/services`) — optional accessible click/keyboard menu grouping the 10 capabilities under the 4 buyer goals (no hover-only paths; direct click goes to `/services`).
  2. `Solutions` (`/solutions`)
  3. `Our Work` (`/case-studies`)
  4. `Pricing` (`/pricing`)
  5. `Resources` — accessible disclosure linking `Guides` (`/blog`) and `Tools & Calculators` (`/tools`) (or compact direct links on mobile drawer; never orphan `/blog` or `/tools`).
  6. Primary CTA: **`Let's talk`** (`#contact` on `/`, `/contact` on subpages).
  7. `About` (`/about`): Accessible in mobile drawer and `SiteFooter.jsx` Company column (or compact nav item if header width permits without wrapping at `1024px`).

### 5.3 Buyer-Facing Label Mapping for All 10 Existing Service Routes
All 10 `/services/[slug]` URLs remain `200` and indexable:

| Slug | Buyer-Facing Label | Specialist Subtitle / Detail Label | Primary Goals |
|---|---|---|---|
| `custom-software-development` | Custom business systems & CRM | Custom software development | `work-smarter`, `own-more-spend-less` |
| `web-application-development` | Online platforms & customer portals | Web application development | `get-online`, `work-smarter` |
| `mobile-app-development` | Apps for your customers & team | Mobile app development | `work-smarter`, `grow-online` |
| `mvp-development` | Launch your business idea | MVP development for startups | `get-online` |
| `ai-automation` | AI assistants & workflow automation | AI automation | `work-smarter` |
| `product-design` | Digital design & customer experience | Product design (UI/UX) | `get-online`, `grow-online` |
| `search-engine-optimization` | Get found on Google (SEO) | Small business & local SEO services | `grow-online` |
| `paid-advertising` | Google & social media advertising | Paid Advertising — Google & Meta Ads | `grow-online` |
| `apple-google-wallet-development` | Digital loyalty & membership cards | Apple & Google Wallet development | `own-more-spend-less`, `grow-online` |
| `nextjs-seo-audit` | Fix your website's search performance | Next.js SEO audit & technical SEO | `grow-online` |

### 5.4 Cannibalization Check for Provisional Routes (`Gate G1 ★`)
Before creating any provisional route (`#4` or `#12` in `§15`), S1 and S2 must verify `<= 0.20` pairwise 5-gram Jaccard similarity (`scripts/check-seo-quality.mjs`) and distinct search intent:
1. **`/services/business-website-development` (provisional):** Compare against `/services/web-application-development`, `/blog/web-app-vs-website-which-does-your-business-need`, and `/blog/nextjs-vs-wordpress-for-business-sites-portals`. Only create if targeting SMB turnkey websites (`>= 1,800` words, `<= 0.20` overlap).
2. **`/solutions/software-subscription-replacement` (provisional):** Compare against `/solutions/spreadsheet-to-custom-crm`, `/blog/custom-software-vs-off-the-shelf-saas-tco-guide`, and `/tools/custom-software-tco-calculator` (`>= 1,200` words, `<= 0.20` overlap).
3. **`/solutions/custom-crm-development` (conditional `#12`):** Only create if distinct bespoke CRM workflow content (`>= 1,200` words, `<= 0.20` overlap vs `/solutions/spreadsheet-to-custom-crm` and `/services/custom-software-development`) is approved; otherwise merge into existing pages.

### 5.5 Shared Typed Content Catalog (`content/packages.ts`, `content/claims.ts`, `lib/catalog-public.js`)
Extend `content/types.ts` (zero external runtime validator dependencies — match `content/validate.ts` erasable-TS pattern):

```ts
export type BuyerGoalId = 'get-online' | 'grow-online' | 'work-smarter' | 'own-more-spend-less';

export interface CatalogServiceMeta {
  id: string;                 // matches service slug
  route: string;              // '/services/' + slug
  goals: BuyerGoalId[];
  buyerTitle: string;
  buyerSummary: string;
  specialistTitle: string;
  primaryCluster?: string;    // G0.5 cluster ID (e.g., 'custom-software', 'local-seo')
  relatedVendorIds?: string[]; // allowlisted SaaS vendor IDs for Probo context (never stuffed in copy)
  deliverables: string[];
  exclusions: string[];
  relevantIndustries: string[];
  approvedClaimIds: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CommercialPackage {
  id: 'business-launch' | 'business-growth' | 'custom-business-solutions' | 'monthly-partnership';
  name: string;
  kind: 'project' | 'custom' | 'monthly';
  currency: 'USD';
  startingPriceMinor: number | null; // integer cents (e.g., 150000 = $1,500) or null for custom quote
  billingUnit: 'project' | 'month' | 'custom';
  approvalStatus: 'draft' | 'approved'; // MUST be 'approved' before UI or Probo displays any price!
  bestFit: string;
  inclusions: string[];
  boundaries: string[];
  exclusions: string[];
  eligibility: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ClaimRecord {
  claimId: string;
  clientId: string;
  statement: string;
  status: 'verified-internal' | 'published-awaiting-export' | 'illustrative' | 'prohibited';
  sourceRef: string;
  dateWindow: string;
  metricDefinition: string;
  owner: string;
  permissionStatus: 'approved-public' | 'restricted-internal' | 'unconfirmed';
  lastReviewedAt: string; // YYYY-MM-DD
}
```

- **`lib/catalog-public.js` `[NEW]`:** Exports `getPublicCatalog()` which reads `SERVICES`, `PACKAGES`, `CASE_STUDIES`, and `CLAIMS`, **strips** `startingPriceMinor` whenever `pkg.approvalStatus !== 'approved' || process.env.PACKAGES_PRICING_APPROVED !== 'true'`, and **excludes** any claim with `status === 'prohibited'` or `permissionStatus !== 'approved-public'`. Both UI components and Probo read exclusively from `getPublicCatalog()`.
- **`scripts/check-catalog.mjs` `[NEW]`:** Wired into `npm run test:seo`. Verifies unique IDs, valid routes in `SEO-SINGLE-LAUNCH-MANIFEST.json`, all `approvedClaimIds` exist, zero unapproved prices leak from `getPublicCatalog()` when `PACKAGES_PRICING_APPROVED` is unset, and `lib/probo-chat-knowledge.js` contains zero contradictory claims.

---

## §6. Phase 2 — Visual Language, Component Library & 3-Way Art Direction (`Gate G2 ★`)

### 6.1 Token Audit & Semantic Extensions (`app/globals.css`)
Preserve the incumbent dark/pearl/lavender aesthetic (`--bg: #050507`, `--surface: #0c0c11`, `--text: #F4F4F8`, `--muted: #9A9AAE`, `--lavender: #A9A9BC`, `--lavender-hi: #EFE6FF`, `--halo: #B9A6FF`, `--max-w: 1300px`, `Outfit` `woff2`), keeping total decoded global CSS `<= 80 KB` (currently `58.4 KiB`). Add semantic CSS variables in `:root`:
- `--surface-raised: #13131b`, `--border-subtle: rgba(255,255,255,0.08)`, `--border-strong: rgba(255,255,255,0.18)`
- `--text-secondary: #C6C6D6` (`>= 4.5:1` WCAG 2.2 AA contrast on `--bg` and `--surface`)
- `--status-success: #34D399`, `--status-warning: #FBBF24`, `--status-error: #F87171` (always paired with text/icon labels, never color alone)
- `--measure-body: 68ch`, `--touch-min: 44px`, `--gutter-desktop: 32px`, `--gutter-mobile: 20px`

### 6.2 Mandatory 3-Way Homepage Exploration (`Phase 2.1.1`)
Before editing production `app/page.jsx`, S3 builds three genuinely distinct desktop (`1440px`) and mobile (`390px`) homepage prototypes in `app/_explorations/[variant]/page.jsx` `[NEW, excluded from sitemap.ts and robots.txt]` using **real final-length copy**, **approved Glitz/Rise Up imagery**, and the **unchanged `HeroSection.jsx` 3D Probo scene**:

| Direction | Visual Concept & Hierarchy | Best Strength | Tradeoff to Review |
|---|---|---|---|
| **A — Premium Editorial / Business Consultancy** | Calm typographic authority, generous dark negative space, asymmetric two-column story splits, understated proof strips | Highest executive trust for `\$10k+` custom systems; minimal visual noise | Less immediate visual software demonstration above mid-fold |
| **B — Product-Led Visual Storytelling** | Interactive workflow previews showing customer & staff journeys, clear before/after operational flows, restrained UI showcases | Fastest nontechnical grasp of *"what does custom software look like?"* | Higher risk of density if mobile spacing is not tightly controlled |
| **C — Proof-Led Digital Partner** | Real business outcomes (Glitz, Rise Up, Telal) + subscription consolidation comparison elevated immediately after hero | Strongest immediate ROI & credibility framing for skeptical buyers | Must avoid feeling like a SaaS landing template or metric wall |

Along with the 3 homepage prototypes, build **one representative case study** (`/case-studies/glitz-and-glamour-studio`) and **one representative pricing** composition in the candidate style. Capture Playwright screenshots (`390px` & `1440px`), run `impeccable detect --json`, write `docs/transformation/02-art-direction-comparison.md`, and **pause at Gate G2 ★ for founder selection** before starting Phase 3.

### 6.3 Reusable Component Library & Motion Discipline
Isolate and document (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`, `empty` states; keyboard controls; `44px` touch targets; long-label wrapping) for all 21 primitives:
`SiteHeader`, `MobileDrawer`, `SectionIntro`, `ActionButton` (primary/secondary/text), `BusinessGoalTiles`, `ServiceGroupPanel`, `ClientProofStrip`, `CaseStudyFeature`, `CaseStudyCompactCard`, `MetricCard` (with date/source), `PackageCard`, `PackageComparison`, `OwnershipComparison`, `ToolTeaser`, `SavingsSummary`, `ProcessSteps`, `FaqAccordion` (server `<details>/<summary>`), `ProboContextTrigger`, `ContactForm`, `AccessibleDialog`, and `ProboCard` (R2).

- **Motion Rules:** Simple UI state transitions `120–220ms`; zero hover layout shifts; zero scroll hijacking; full `prefers-reduced-motion: reduce` support; freeze nonessential CSS transitions via `?intro=0` for Playwright visual diffs while retaining a separate real-motion hero check.
- **Mascot Discipline:** Remove boxed decorative cameos from `AudiencesSection` and `FaqSection` so Probo appears only where purposeful (Hero 3D, Services/Process/Contact stage if beneficial, and chat launcher).

---

## §7. Phase 3 — Homepage Transformation (`Gate G3`)

Refactor `app/page.jsx` and `app/home.css` into the **11-section business-first sequence** (preserving server-order HTML with **zero** `<div hidden id="S:">` boundaries). **Homepage Role:** `/` introduces the overall brand proposition and routes visitors cleanly to mapped service, solution, calculator, and work pages — never force `/` to rank for every service term.

| # | Section | Target Headline / Copy Contract | Acceptance & SEO Preservation |
|---|---|---|---|
| **1** | **Hero** (`HeroSection.jsx` 3D untouched) | Eyebrow: `Your digital business partner.` H1: `Grow your business. Simplify your work. Own your technology.` (Alt if wrapping fails at `360px`/`390px`: `Technology built around your business.`). Subhead (`v1.1`): *"We help businesses attract more customers with professional websites, local SEO services and custom business software built around the way they work."* CTAs: `Let's talk about your business` (`#contact`) & `See our work` (`#work`). | 10-second nontechnical comprehension; hero 3D renders and responds to click; mobile text wrap verified; `check-hero.mjs` passes |
| **2** | **Trust Strip** (`ClientsStrip.jsx`) | Real approved client logos (`Glitz & Glamour Studio`, `Rise Up Roofing`, `Telal Al-Bidaya`, `Al Ghawali`, `Himalaya Security`, `Think On Trip`, `Opulique Oman`) + verified operational facts (`Founded 2021 · Americas, Oman & Pakistan`). | Zero fabricated badges; zero raw framework badges (`Next.js`/`Prisma` icons removed from top strip) |
| **3** | **Business Goals** (`#goals`) | H2: `What would you like to improve?` — 4 clickable goal tiles (`Get online`, `Grow online`, `Work smarter`, `Own more & spend less`) using `§5.1.1` copy, linking to mapped service/solution destinations + optional `Ask Probo` trigger. | Zero auto-opening chat modal; keyboard accessible; varied descriptive anchors |
| **4** | **Featured Work** (`#work`) | H2: `Real businesses. Real solutions.` — Spotlight **Glitz & Glamour Studio** & **Rise Up Roofing** with dated verified metrics, approved screenshots/diagrams, and links to `/case-studies/*`. | Every metric matches `content/claims.ts`; mobile stacks cleanly |
| **5** | **Grouped Services** (`#services`) | H2: `Everything your business needs to move forward` — 4 concise goal-aligned groups linking to `/services` and all 10 service routes (replacing 10 long technical panels). | All 10 `/services/[slug]` routes remain crawlable in initial HTML |
| **6** | **Ownership & Costs** (`#ownership`) | H2 (`v1.1`): `What if you could own the software your business depends on?` — Plain explanation of when to keep, integrate, or replace fragmented SaaS subscriptions, honestly noting unavoidable hosting/domain/payment fees; links `/tools/custom-software-tco-calculator` and Probo. | Zero false `\$0 forever` claims |
| **7** | **Packages** (`#packages`) | H2: `A clear place to start` — Renders `Business Launch`, `Business Growth`, and `Custom Business Solutions` from `getPublicCatalog()`, linking `/pricing`. | Shows truthful fixed-quote mode while `approvalStatus !== 'approved'` |
| **8** | **How We Work** (`#process`) | H2: `How we work together` — 4 steps: `Tell us about your business` → `We recommend what makes sense` → `We build and launch` → `We support you as you grow`. | Plain language; fixed milestones & full ownership explained without API jargon |
| **9** | **Ongoing Partnership** | H2: `One team that understands your business` — Optional monthly support (`website care`, `SEO`, `ads`, `improvements`), clearly separating third-party ad spend, hosting, and API usage fees. | Matches `content/packages.ts` & `/pricing` |
| **10** | **FAQ** (`FaqSection.jsx`) | Server `<details>/<summary>` + `FAQPage` JSON-LD answering price, ownership, keeping existing tools, ongoing costs, migration, and timelines. | Zero ranking guarantees; accessible keyboard toggle |
| **11** | **Final CTA & Resources** (`#contact`) | H2: `Tell us where you want your business to go.` — Direct business-first `ContactSection`, plain `info@projektsvision.com` email, optional Probo button, plus compact **Resources & Guides** strip preserving internal crawl links to flagship `/blog/*` guides. | Zero forced chatbot; `check-seo-release.mjs` zero orphan links |

---

## §8. Phase 4 — Services, Solutions, Resources, Company Pages & SaaS Displacement (`Gate G4`)

### 8.1 Core Service & Solution Pages
- **Services Hub (`app/services/page.jsx`):** Reorganize around the **4 buyer goals** with a concise `"Not sure what you need?"` contextual Probo trigger. Keep server-rendered links to all 10 `/services/[slug]` pages (`check-seo-release.mjs:50-53`).
- **Service Detail Pages (`app/services/[slug]/page.jsx` + `content/service-pages/*.ts`):** Enforce progressive disclosure aligned to `§4.4.3` cluster ownership:
  1. Search-intent `<h1>` + plain buyer benefit lead (`40–60w` direct answer preserved for question H2s)
  2. Everyday business problems solved & what you receive (plain deliverables + explicit exclusions)
  3. Approved proof snippet & relevant case study
  4. Commercial model (linked to `content/packages.ts` / `/pricing`) & FAQ
  5. *Technical Architecture & Methodology* lower section (preserving `>= 1,800` words, topical H2s, and specialist developer value on `nextjs-seo-audit` & `apple-google-wallet-development`).
- **Solutions Hub & Blueprints (`app/solutions/page.jsx` & `content/solutions/*.ts`):** Ground industry pages in everyday workflows (salons: appointments/loyalty/contracts; contractors: enquiries/estimates/jobs; staffing: candidate placement/documents; property: leases/payments/contracts; retail: orders/inventory/loyalty). Audit every claim against `.local-seo/evidence/*`; never imply an unbuilt deployment exists.
- **Proposed Software Subscription Replacement Page (`/solutions/software-subscription-replacement`, `G1 ★`):** Honest *Keep vs Integrate vs Replace* guide covering booking, CRM, loyalty, contracts, proposals, forms, scheduling, and portals. Use Square as a concrete example of keeping payment processing rails while evaluating paid booking/loyalty add-ons; cover migration, data export, downtime, `\$99/yr` Apple certs, compliance, and hosting; link both `/tools/*` calculators and Probo cost review.
- **About, Guides, Tools & Footer:**
  - `app/about/page.jsx`: Focus on how the team understands business operations and supports owners long-term; preserve verified founding year (`2021`), 4 leads (`ZK, CL, UF, BA`), and `/about/team/[slug]` links.
  - `app/blog/page.jsx`: Add accessible **Business Guides** vs **Technical Guides** category tabs/sections without changing a single `/blog/[slug]` URL.
  - `app/tools/page.jsx`: Plain-language description of what question each calculator answers.
  - `SiteFooter.jsx`: Clean columns (`Services`, `Solutions`, `Our Work`, `Pricing`, `Resources`, `Company/About`, `Contact`, `Legal`) eliminating duplicate keyword links while keeping every indexable hub reachable.

### 8.5 SaaS Displacement Strategy — Research First, Selective Post-R1 Pilot `[NEW]`
This is a **complementary acquisition channel** under the software ownership/solutions/resources strategy — **not** a primary navigation item and **not** an `R1` launch blocker.

1. **Prioritized Vendor Research Tiers (Unknown Demand/KD Until `G0.5` Research Runs):**
   - **Tier 1 (Highest priority, tied to existing proof/verticals):** `Square Appointments`, `Square Loyalty`, `Fresha`, `Vagaro` (salon/booking/loyalty); `JobNimbus`, `AccuLynx`, `Roofr` (roofing/contractor CRM & estimates); `HubSpot`, `GoHighLevel` (CRM/automation).
   - **Tier 2 (Next):** `Shopify`, `Square Online`, `Salesforce`, `Zoho CRM`, `Pipedrive`, `Jobber`, `Housecall Pro`, `ServiceTitan`, `PandaDoc`, `DocuSign`, `AppFolio`, `Buildium`, `Intercom`, `Zendesk`, `Zapier`, `Make`, `Airtable`.
   - **Tier 3 (Only if capability & evidence support it):** `Booksy`, `Mindbody`, `GlossGenius`, `Phorest`, `Buildertrend`, `CompanyCam`, `DoorLoop`, recruitment/HR platforms.
2. **Query Modifiers & SERP Qualification:**
   - Research `[brand] alternatives`, `[brand] alternatives for small business`, `[brand] alternatives without monthly fees`, `[brand] alternatives without subscription`, `[brand] self hosted alternative`, `[brand] vs custom software`, `[brand] migration services`, `custom alternative to [brand]`, `[brand] alternatives without per user fees`, and `[brand] replacement`.
   - *SERP Reality Check (`2026-12-03`):* Broad `[brand] alternatives` (`Square Appointments alternatives`, `JobNimbus alternatives`) are dominated by SaaS-to-SaaS review roundups (G2, Software Advice, Cal.com). Broad `self hosted` / `free` terms favor ready-made open-source apps. Only target custom-build comparison queries (`vs custom software`, `without per user fees`, `custom alternative`) or publish educational comparison pages where `G0.5` confirms buyer fit.
3. **Mandatory 10-Point Vendor Comparison Page Contract (`/alternatives/[slug]` or `/solutions/*`):**
   1. Accurate workflow comparison (what the business actually needs day to day)
   2. Honest *Keep vs Integrate vs Replace* matrix (explicitly state when **keeping the vendor is the better choice**)
   3. Verified, dated regional pricing/fees (`unknown` or omitted if unverified — never guess)
   4. Upfront build + ongoing ownership costs (cloud hosting, `$99/yr` Apple Developer cert, maintenance, AI/SMS usage)
   5. Migration, data export constraints, downtime & staff training requirements
   6. Payment processing & regulatory/compliance boundaries (explicitly separate card-processing transaction rails from software subscriptions)
   7. Approved internal project evidence only (never imply a client migrated off a vendor unless documented in `content/claims.ts`)
   8. Embedded/linked shared TCO `CostCalculator` (no duplicate calculator)
   9. Optional contextual Probo CTA
   10. **Strict IP & Editorial Guardrails:** Zero trademark/logo misuse without permission review, zero vendor disparagement, zero fabricated feature parity, and zero claims of `\$0` ongoing operation.
4. **Pilot Execution Rule:** Launch **at most 2–3 pilot pages** (`Square Appointments / Square Loyalty`, `Fresha`, and `JobNimbus`) in **`R1.5 / R3`** only after `R1` is live and `G0.5` research + evidence checks pass. Zero mass-generated vendor or city doorway pages.

---

## §9. Phase 5 — Commercial Packages & Multi-Subscription Savings Calculator (`Gate G5 ★`)

### 9.1 Package Model (`content/packages.ts` & `app/pricing/page.jsx`)
Use **two starting-price packages + one custom quote** + **optional monthly digital partnership**, backed by `approvalStatus: 'draft'`:

| Package | Proposed Starting Point (`draft`) | Best Fit | Core Deliverables | Proposed Boundaries (`draft`) | Default Exclusions |
|---|---|---|---|---|---|
| **Business Launch** | `\$1,500 / project` | Establish a credible online presence | Responsive website, agreed pages, enquiry form, basic search & analytics setup, launch & handover | Up to 5 core pages, 1 form, 2 design revision rounds, 30 days defect support | Hosting/domain, copywriting beyond scope, paid ads, ongoing SEO, custom booking/CRM |
| **Business Growth** | `\$3,500 / project` | Improve lead generation & enquiry handling | Website/redesign, service/location pages, stronger SEO foundation, lead capture + 1 simple CRM integration, conversion tracking | Up to 10 core pages, 1 lead pipeline or CRM sync, 2 revision rounds, 60 days defect support | Full custom CRM, unlimited pages/content, ad spend, continuous monthly SEO, complex ERPs |
| **Custom Business Solutions** | `Custom quote` | Complex workflows & owned systems | Discovery, custom portals/CRMs/apps, Wallet loyalty, bilingual contracts, automation & data migration | Written milestones, deliverables & acceptance criteria per fixed quote | Unagreed features, third-party vendor fees, perpetual maintenance |
| **Monthly Digital Partnership** | `From \$500 / month` (optional) | Ongoing growth & product care | Agreed monthly slice of website care, SEO, ads management, improvements, or automation monitoring | Explicit monthly scope & priority queue (zero "unlimited" claims) | Media/ad spend, cloud hosting, AI/API token fees, third-party licenses, payment fees |

- **Positioning Guardrails:** Entry packages are starting paths, not cheap-agency identity; custom systems and substantial case studies sit alongside them with equal prominence (supporting the founder's internal `\$10k + \$500/mo` planning target without gating or pressuring visitors). On mobile, stack all 3 package cards vertically (no horizontal scroll for core comparison).

### 9.2 Multi-Subscription Savings Calculator Upgrade (`lib/cost-models.mjs` & `components/tools/CostCalculator.jsx`)
Preserve existing `compareCosts()`, `EXAMPLE_TCO`, and `EXAMPLE_WALLET` exports unchanged for existing embeds, and add `calculateSubscriptionSavings(input)` using **integer minor-unit arithmetic** (`scale = currency === 'OMR' ? 1000 : 100` to avoid floating-point drift). Align tool labels naturally with *software cost* and *software total cost of ownership (TCO)* — **do not** create duplicate calculators for SEO.

```ts
// Nominal same-currency contract (no tax/inflation unless entered; annual normalized as Math.round(annualMinor / 12) or explicit annual timing flag)
existing_total(t) = existing_setup_remaining + sum(existing_monthly[i]) * t
custom_total(t)   = build + migration + training + (retained_monthly + custom_monthly) * t
net_savings(t)    = existing_total(t) - custom_total(t)
// Break-even for constant monthly recurring delta (existing_replaced_monthly - custom_monthly > 0):
breakEvenMonth    = upfrontGap <= 0 ? 1 : (monthlySavings > 0 ? Math.ceil(upfrontGap / monthlySavings) : null)
```

- **UI & Edge-Case Requirements:**
  - Editable subscription rows (`name`, `billingCycle: 'monthly' | 'annual'`, `baseFee`, `seats`, `perSeatFee`, `knownMonthlyTotal`, `usageFee`, `status: 'replace' | 'keep' | 'unknown'`, `isPaymentProcessing: boolean`).
  - **Never treat `unknown` as `$0` saved:** Display an explicit `"Incomplete estimate — X tools marked unknown"` warning banner and exclude `unknown` rows from claimed savings.
  - **Payment Processing Separation:** Keep `isPaymentProcessing` fees isolated so card-processing fees are not falsely counted as "software savings."
  - Horizons `12 / 24 / 36 / 60` months; zero email gate; clearly labeled `"Illustrative example"`; validated state handoff to Probo via React context / `sessionStorage` (never PII in URL query strings).
  - **Mandatory Unit Test Fixture (`scripts/check-cost-models.mjs`):** `\$500/mo` replaced + `\$5,000` build + `\$150/mo` ongoing custom = `\$7,600` net savings at 36 months and `15`-month break-even; plus positive, negative, zero-upfront, equal-cost, partial-replacement, OMR 3-decimal (`0.001`), overflow, and invalid-input cases.

---

## §10. Phase 6 — Evidence-First Case Study Editorial Transformation (`Gate G6`)

### 10.1 Claim Registry, Cluster Proof Mapping & Link Hygiene (`content/claims.ts`)
Every metric, capability claim, and quote in `content/case-studies.ts`, `app/page.jsx`, `/lp/*`, `/alternatives/*`, and Probo must resolve to a `ClaimRecord` in `content/claims.ts`:
- **Proof Priority:** (1) Verified bookings/qualified enquiries → (2) Attributable jobs/revenue (with written permission) → (3) Removed subscription fees (verified against billing) → (4) Measured staff time saved → (5) Workflow/UX improvements → (6) Search visibility & technical coverage. Never conflate GSC impressions with leads or clicks with closed customers.
- **Cluster-to-Proof Mapping:**
  - **Glitz & Glamour Studio:** Appointments, Apple/Google Wallet loyalty, salon management, bilingual contracts, and local SEO (Clusters 3, 4, 5, 7, 10, 12).
  - **Rise Up Roofing & Construction:** Contractor CRM, enquiries, estimates/Proposal Studio, and local service coverage (Clusters 1, 2, 5, 8).
  - **Telal Al-Bidaya:** Property contracts, bilingual workflows, OMR/VAT ledgers, and owned records (Clusters 1, 2, 11).
- **Honesty & Internal-Link Rules:** Never invent named-vendor migrations (e.g., do not claim Rise Up replaced JobNimbus unless backed by verified evidence). Cross-link case studies to relevant service/comparison pages using **varied, descriptive editorial anchors** — never repeated exact-match anchor text.

### 10.2 Shared 12-Section Editorial Structure (`app/case-studies/[slug]/page.jsx`)
1. Client identity, industry, location & plain-language outcome `<h1>`
2. 1-paragraph summary of what changed and why it matters
3. At-a-glance card (problem, delivered solutions, live status, approved link)
4. `2–4` dated, sourced evidence cards (omit missing metrics)
5. **Before:** everyday operational friction supported by evidence
6. **What we built:** modules framed around what customers and staff can do
7. **How it works together:** simple customer/staff workflow diagram (`public/diagrams/*.svg`)
8. **Business impact:** measured search/coverage outcomes strictly separated from qualitative enablement
9. **Ownership & cost implications:** distinguish removed third-party SaaS fees from ongoing hosting/cert costs (`\$99/yr` Apple Developer, cloud)
10. **Visual gallery:** redacted public/dummy-data screenshots with accessible keyboard gallery & captions
11. **Technical implementation & methodology appendix:** preserves `>= 1,500` words, code/stack depth, `Person` author/reviewer metadata, and schema
12. **Relevant services & CTAs:** `"Let's talk about your business"` + contextual Probo entry

### 10.3 Case Study & Hub Rewrite Rules
- **Glitz & Glamour Studio (`/case-studies/glitz-and-glamour-studio`):**
  - Proposed H1: *"Helping a salon attract, book and retain customers with one custom platform."*
  - San Marcos Suite 101 only (`0` Vista mentions). Cite `266` clicks & `11,851` impressions (`Sep 1–Nov 29, 2026`, reported `Dec 1`, `+77.7%` impr / `+6.8%` clicks vs prior matched 90d window); `64/69` submitted URLs indexed `Dec 1` vs `7/45` `May 7` (explicitly state different denominators); `80/80` single-H1 crawl `Nov 12`; `7-Stage (29-Step)` EN/ES bridal wizard. Reframe loyalty savings as removing prior third-party loyalty SaaS fees, noting hosting & Apple cert costs remain (not `\$0` total operating cost). Zero invented booking/revenue totals.
- **Rise Up Roofing & Construction (`/case-studies/rise-up-construction`):**
  - Proposed H1: *"Connecting customer enquiries, roofing estimates and job management in one system."*
  - Describe 15 stages as an organized enquiry-to-job pipeline rather than a technical headline; clearly separate deployed live features from tested/planned Proposal Studio items; cite `24,081` impressions & `68` clicks (`Oct 11, 2026` — verify exact click window in `.local-seo/evidence/riseup.md`), `81` canonical URLs & `32` city hubs as coverage facts; move `53` RBAC permissions & `103` Letter PDF parity to engineering appendix; **prohibit** publishing any privately discussed `\$16,000` job/lead figure without written permission and source records.
- **Telal Al-Bidaya (`/case-studies/telal-al-bidaya`):**
  - Proposed H1: *"Bringing property contracts, rental records and invoicing into one business system."*
  - Focus on EN/AR RTL staff workflows, 5-section rental & 7-section sale contracts, rent ledgers, `0.001 OMR` precision, and `5%` VAT calculation framed as implemented software features (not independent tax compliance assurance). Use sanitized diagrams only; zero real tenant IDs, leases, or invoices; keep `telalalbidaya.cloud` unlinked unless `BLOCKED-OWNER` cleared.
- **Portfolio Hub (`/case-studies`):**
  - Display **3** full case studies + **4** distinct compact project summaries (`Al Ghawali Manpower Services`, `Himalaya Security Services`, `Think On Trip`, `Opulique Oman` using Spec §6.6 headlines) — never double-counting full studies in portfolio totals. Keep the 4 compact slugs at `published: false` (`404` + `noindex`). Render all 7 items in initial SSR HTML with accessible industry/need filters + empty-state reset.

---

## §11. Phase 7 — Probo Business Advisor UX & Conversation Experience (`Gate G7`, R2)

- **Widget Identity & Framing (`components/chat/ProboChatWidget.jsx`, `components/chat/probo-chat.css`):**
  - Preserve existing Probo avatar (`public/probo-avatar.webp`) and dark obsidian/violet visual identity.
  - Subtitle: `"Your digital business advisor"`; Composer placeholder: `"Tell me about your business…"`; Header action: **`"Talk to our team"`** (opens review/consent handoff drawer, never silent submission).
  - Default Greeting: *"Hi! I'm Probo 👋 I can help you find ways to grow your business, simplify your work or spend less on software. What kind of business do you run?"*
  - Default Starter Chips (3–5, never mandatory): `Get my business online`, `Attract more customers`, `Reduce software costs`, `Simplify everyday work`, `Explore what you've built`.
- **8 Contextual Entry Surfaces & Navigation Persistence:**
  - Single persistent session across same-site Next.js route changes; `pageContext` updates quietly without resetting transcript, auto-opening the widget, or triggering LLM calls on navigation. Passes validated `serviceId` / `relatedVendorIds` from `lib/catalog-public.js`.
  - Supports contextual openings for Homepage/Launcher, Package card (`packageId`), Case study (`caseId`), Calculator state (only if visitor clicks `"Review my software costs with Probo"`), SEO/Ads service, CRM/Automation service, Contact page, and allowlisted Client Referral (`utm_source` matched against approved client allowlist; **never** assumes visitor owns the referring client's business).
- **Accessibility & Mobile Keyboard Engineering:**
  - Desktop: `420–460px` floating panel, non-modal (no focus trap), expandable width when viewing a generated Business Opportunity Report.
  - Mobile (`<= 768px`): `role="dialog"` `aria-modal="true"` sheet using `100dvh` + `window.visualViewport` height binding so composer stays pinned above virtual keyboard, Escape/close focus return, `aria-live="polite"` announcing completed turns (not streaming tokens), user-scroll lock + `"Jump to latest"` button, draft preservation on network failure, cancel (`AbortController`), and retry.
- **Advisor System Prompt v2 & 6 Acceptance Fixtures (Spec §7.5 A–F):**
  - Warm, concise (`1–3` short paragraphs), natural conversational language — **never** inject SEO search phrases into Probo replies for ranking. Answers direct questions immediately before asking `1` follow-up, recommends keeping/integrating tools when `\$20/mo` SaaS works well, distinguishes `user_reported` costs from dated `vendor_reference` facts, never invents prices/audits/rankings, and honors declined consent without losing helpfulness.

---

## §12. Phase 8 — Probo Agent Tools, Structured Cards, SQLite & Security (`Gate G8`, R2 + Optional R3)

### 12.1 Server Architecture (`app/api/chat/route.js` + `lib/probo-agent/` `[NEW]`)
Reuse OpenAI `/v1/responses` (`gpt-5.4-mini`, `store: false`, `UPSTREAM_TIMEOUT_MS = 20000`) inside a bounded server-side tool loop (`MAX_TOOL_ITERATIONS = 3`, `MAX_TOOL_CALLS_PER_TURN = 4`). Feature-flagged via `PROBO_ADVISOR_V2=true` so R1 production remains untouched until Gate G8 passes.

```text
Browser (ProboChatWidget)
  └─ POST /api/chat { message, pageContext, advisorSessionToken }
       ├─ Validate unpredictable session token (HttpOnly cookie / HMAC-bound token)
       ├─ Rate limit (per-IP & per-session) + input length checks
       ├─ Load sanitized catalog (lib/catalog-public.js) & session profile (crm-db.js)
       ├─ OpenAI /v1/responses bounded tool-call loop (server-enforced authorization)
       │    ├─ Core R2 tools (catalog, calculator engine, profile, report, consent handoff)
       │    └─ Optional R3 gated tools (SSRF-hardened analyze_website)
       └─ Stream typed NDJSON/SSE events: text_delta | card (ProboCard v1) | done | error
```

### 12.2 Tool Registry (Code-Enforced Contracts)
| Tool | Release | Inputs | Guardrail & Behavior |
|---|---|---|---|
| `get_business_services` | R2 | `goal?`, `industry?`, `query?` | Reads `lib/catalog-public.js`; returns approved buyer labels, deliverables, exclusions, links |
| `get_packages` | R2 | `goal?`, `packageId?` | Reads `lib/catalog-public.js`; returns `draft` quote policy if unapproved, never hardcodes prices |
| `find_case_studies` | R2 | `industry?`, `need?` | Reads `content/claims.ts` + `case-studies.ts`; omits `prohibited` / unapproved items |
| `lookup_software` | R2 / R3 | `vendor`, `product`, `region?` | R2 reads curated dated vendor reference JSON; returns `unknown` if unavailable (never guesses live pricing) |
| `calculate_software_costs` | R2 | `subscriptions[]`, `horizonMonths`, `currency` | Calls `lib/cost-models.mjs` directly; LLM never computes totals or break-even |
| `calculate_potential_savings` | R2 | `subscriptions[]`, `build`, `migration`, `training`, `customMonthly`, `horizonMonths` | Same `lib/cost-models.mjs` engine as `/tools/*`; flags `unknown` rows & keeps payment fees separate |
| `update_business_profile` | R2 | `patch` (allowlisted fields only) | Rejects passwords, API keys, PII dumps; preserves `user_reported` vs `tool_computed` provenance |
| `generate_business_assessment` | R2 | `chatSessionId`, `recommendations[]` | Persists versioned structured report (`business_reports` table) distinguishing estimates vs binding quote |
| `navigate_to_resource` | R2 | `resourceId` | Resolves strictly against allowlisted site routes; renders clickable link/card, never auto-redirects |
| `submit_business_inquiry` | R2 | `contact`, `reportId?`, `consentToken`, `shareReport`, `shareTranscript`, `idempotencyKey` | Validates explicit `consentToken` & `submissionId` idempotency; writes `leads` + `lead_consents`; never returns success before DB commit |
| `analyze_website` | **R3 Gated** | `url`, `explicitUserRequest: true` | Behind `PROBO_WEB_ANALYZER_ENABLED=true`. Strict `http(s):`, DNS+IPv4/IPv6 private/loopback/metadata (`169.254.0.0/16`, `10.0.0.0/8`, `127.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `::1`, `fc00::/7`, `fe80::/10`) block on initial & max-3 redirects, `256 KB` cap, `5s` timeout, zero auth headers, untrusted-data prompt boundary |

### 12.3 Typed `ProboCard` v1 Union & Additive SQLite Migrations (`lib/crm-db.js`)
- **Card Discriminated Union (`schemaVersion: 1`):** `caseStudy` (`caseId`), `package` (`packageId`), `costComparison` (`calculationId`), `roadmap` (`reportId`), `resource` (`resourceId`), `handoffReview` (`reportId`). Server resolves IDs against `lib/catalog-public.js` or visitor-scoped DB rows; client renders max `2` cards per normal reply with accessible text fallbacks.
- **Additive SQLite Tables (`CREATE TABLE IF NOT EXISTS` in `lib/crm-db.js`):**
  1. `chat_profiles`: `chat_session_id TEXT PRIMARY KEY`, `session_secret_hash TEXT NOT NULL` (24-byte `crypto.randomBytes` secret stored in `HttpOnly; SameSite=Lax` cookie preventing cross-session enumeration!), `profile_json TEXT NOT NULL`, `updated_at TEXT`, `expires_at TEXT` (TTL enforced per founder privacy decision).
  2. `business_reports`: `id TEXT PRIMARY KEY`, `chat_session_id TEXT NOT NULL`, `version INTEGER NOT NULL`, `report_json TEXT NOT NULL`, `user_edits_json TEXT NOT NULL DEFAULT '{}'`, `created_at TEXT`, `updated_at TEXT`. Powers editable review and clean `@media print` / accessible report view with zero email gate.
  3. `lead_consents`: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `lead_id INTEGER NOT NULL`, `chat_session_id TEXT NOT NULL`, `submission_id TEXT UNIQUE NOT NULL`, `share_report INTEGER NOT NULL DEFAULT 0`, `share_transcript INTEGER NOT NULL DEFAULT 0`, `marketing_opt_in INTEGER NOT NULL DEFAULT 0`, `privacy_version TEXT NOT NULL`, `consented_at TEXT NOT NULL`.

---

## §13. Phase 9 — Contact Refactor, Campaign Landing System & Analytics (`Gate G9`)

### 13.1 Business-First Direct Contact (`components/sections/ContactSection.jsx`, `app/contact/page.jsx`, `app/api/contact/route.js`)
- **Form Fields:** `name` (required), `email` (required), `company` (*"Business name"*, optional), `businessWebsite` (*"Website URL"*, optional — **never** `website` due to honeypot history!), `goal` (*"What would you like to improve?"* — business-goal options mapped to `ALLOWED_SERVICE_SLUGS` + `requirements_json` so `/crm` `LeadsView.jsx` requires zero breaking changes), `message` (optional free text), `phone` (optional), plus hidden `companyWebsite` honeypot.
- Preserve direct `mailto:info@projektsvision.com`, inline accessible error summaries, focus management on validation error, double-click idempotency (`submissionId`), and draft preservation on server failure.

### 13.2 Non-PII 13-Event Analytics Dictionary (`lib/analytics.js`, `app/api/analytics/collect/route.js`)
Instrument each event **once** with deduplication keys and strict non-PII `meta_json` allowlist (`page`, `goalId`, `serviceId`, `packageId`, `caseId`, `toolId`, `referralSource`, `placement`, `consentState`), preserving `INTENT_EVENT_TYPES` and `SCOPED_EVENT_TYPES` compatibility in `lib/crm-db.js`:
- **R1 Events:** `business_goal_selected`, `package_viewed`, `package_cta_clicked`, `case_study_opened`, `calculator_started`, `calculator_completed`, `lead_submitted` (server-confirmed), `lead_failed`.
- **R2 Events:** `probo_opened`, `probo_discovery_completed`, `probo_recommendation_clicked`, `probo_report_generated`, `probo_handoff_started`.
- **Prohibited in Analytics & URLs:** Raw email, phone, free-text briefs, chat transcripts, or visitor company names.

### 13.3 Reusable Campaign Landing Template, Paid vs Organic Separation & CRM Reporting (`R1`)
- **Paid vs Organic Separation:** Semrush `Volume`/`KD%` informs organic content, **not** paid-ad ROI. Observed high US CPCs in `csv(1)` (`\$60.14` `custom business software development`, `\$45.28` `paid search management`, `\$38.99` `ppc management services`, `\$35.09` `small business seo services`) prove paid campaigns require separate ad-group intent validation, negative-keyword hygiene, CPC/CAC math, and conversion tracking before any ad spend. **Zero authorization to launch ads or spend budget is granted here.**
- **Template & Indexing Rules:** Build reusable `components/campaigns/CampaignLanding.jsx` `[NEW]` for the 5 candidate verticals (*Salon software*, *Roofing software*, *Custom CRM*, *Software consolidation*, *Business automation*). Route paid ads to upgraded `/solutions/*` pages where intent matches cleanly; any ad-only variant under `/lp/[slug]` `[NEW]` emits `<meta name="robots" content="noindex, follow">` (`robots: { index: false, follow: true }`), stays excluded from `content/sitemap.ts`, returns HTTP `200` for ad review, and preserves `gclid`/`fbclid`/`msclkid`/`utm_*` attribution in `lib/analytics.js`. Validate **1** representative page end-to-end before cloning.
- **CRM Commercial View (`components/crm/AnalyticsView.jsx` & `LeadsView.jsx`):** Add lightweight qualified-lead disposition, signed project/retainer tracking (using existing `leads.estimated_value`), and AI token cost per conversation / per Probo-attributed qualified lead (guarded against division by zero).

---

## §14. Phases 10, 11 & 12 — SEO/CWV Preservation, Independent QA & Staged Rollout (`Gates G10–G12`)

> **Execution Status Note (`2026-12-03`):** Local candidate verification across `G0` through `G11` and local `G12` packaging/backup/restart rehearsals are complete on branch `feat/business-transformation-2026-12-03` (see [G10-G11-G12-report.md](docs/transformation/gates/G10-G11-G12-report.md), [G10-G11-G12-verifier.md](docs/transformation/gates/G10-G11-G12-verifier.md), and [OWNER-DECISION-QUEUE.md](docs/transformation/OWNER-DECISION-QUEUE.md)). Production VPS build, PM2/Nginx cutover, live OpenAI API calls, and owner-gated `★` switches remain `BLOCKED-OWNER`.

### 14.1 Phase 10 — SEO & Core Web Vitals Verification (`Gate G10`)
- Run matched live crawl comparison + raw vs rendered DOM parity checks:
  ```bash
  node scripts/audit-live-seo.mjs http://127.0.0.1:3100 --out .local-seo/crawl-candidate.json
  node scripts/audit-live-seo.mjs --compare .local-seo/crawl-127.0.0.1-3100-GF.json .local-seo/crawl-candidate.json
  npm run check:seo-release
  node scripts/check-seo-quality.mjs --profile=GF
  npm run measure:seo-release
  ```
- **Thresholds:** `0` lost indexable URLs; `0` `<div hidden id="S:">`; `0` errors in `check-seo-quality.mjs --profile=GF`; raw HTML and rendered DOM match on `<h1>`, `<title>`, canonical, internal links, and schema; staging `SITE_NOINDEX` isolation verified; CWV targets (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`); investigate any lab timing or transfer increase `> 10%`; zero LLM calls on initial load; primary browsing and `/api/contact` remain fully functional if `/api/chat` or `/api/analytics/collect` fails.

### 14.2 Phase 11 — Independent QA, Visual Inspection & 25-Conversation Eval (`Gate G11`)
- **Automated + Manual Matrix:** Run Playwright across `360, 390, 768, 1024, 1440, 1920` px (`Chromium`, plus `Firefox` and `WebKit` where installed — explicitly record any unavailable browser engine), portrait/landscape, `200%` zoom reflow, keyboard-only navigation, `prefers-reduced-motion: reduce`, slow network throttling, and all 15 scenarios in Spec §11.1. Check text wrapping on every modified heading/CTA so SEO additions cause zero overflow or clipping.
- **R2 Advisor Evaluation Suite (`scripts/eval-probo-advisor.mjs` `[NEW]`):**
  - Deterministic mocked stream/tool fault tests (UI errors, network drops, cancel/retry, double-click idempotency, cross-session cookie rejection).
  - Controlled synthetic 25-conversation evaluation covering all 6 industry archetypes, direct pricing, `\$20/mo` keep-SaaS advice, unverified-metric refusal, indirect/direct prompt injection, SSRF URL rejection (R3), and declined handoff consent.
  - **Exit Bar:** `0` critical P0 failures (fabricated pricing/metrics, privacy leak, unauthorized lead write, unsafe fetch) and `>= 90%` pass rate on non-critical conversational criteria.
- **Release Severity Bar:** `0` P0, `0` P1, `0` primary-journey P2 defects; run `impeccable detect --json` on all modified UI files and inspect native-resolution screenshots with Independent Verifier (`V`).

### 14.3 Phase 12 — Staged VPS Rollout, Rollback & Post-Launch Monitoring (`Gate G12 ★`)
Follow `ops/VPS-RELEASE.md` for each independent release (`R1`, `R2`, `R3`):
1. Tag release candidate (`r1-candidate-YYYY-MM-DD`, `r2-candidate-YYYY-MM-DD`); build archive via `python scripts/package-vps-release.py`.
2. Extract to `/var/www/projektsvision-releases/<release-id>` on Linux (`Node 22.18.0`); run `npm ci && npm run build && npm test && npm run test:seo` against isolated QA SQLite & blanked provider keys.
3. Run `npm run check:seo-release`, `node scripts/check-seo-quality.mjs --profile=GF`, `npm run check:contact-api`, and `node scripts/check-release-restart.cjs` against the Linux spare-port server; confirm `SITE_NOINDEX` is unset in final production build.
4. Execute live SQLite online backup (`python3 ops/backup-crm.py` + `python scripts/check-sqlite-backup.py`) and preserve the union of `.next/static` and `/probo/*-worker.*.js`.
5. Switch `PROJEKTS_RELEASE_DIR` via `ops/ecosystem.config.js` only after founder authorization; verify live smoke checks, sitemap, robots, and feature flags.
6. **Rollback:** Revert `PROJEKTS_RELEASE_DIR` to previous release (or toggle `PROBO_ADVISOR_V2=false` / `PACKAGES_PRICING_APPROVED=false` for instant flag rollback). **Never** overwrite live `data/crm.sqlite` during a code rollback.
7. **Post-Release Cadence (`24–48h`, `7d`, `14d`, `28d`):** Monitor server health immediately; compare matched GSC query/page impressions & clicks (`sc-domain:projektsvision.com`), calculator completions, qualified enquiries, and optional Probo handoffs using existing `/crm` analytics. Record low-volume statistical uncertainty and avoid attributing changes solely to keyword edits; never invent conversion targets without founder baseline review.

---

## §15. Appendix A — Founder Approval Decision Register (`BLOCKED-OWNER` Sign-Off)

| # | Decision Item | Safe Default Until Approved | Config / Catalog Switch When Approved | Blocking Gate |
|---|---|---|---|---|
| **1** | Package starting prices (`\$1,500` Launch, `\$3,500` Growth, `\$500/mo` Partnership), boundaries & support windows | `approvalStatus: 'draft'`; `PACKAGES_PRICING_APPROVED=false`; displays truthful fixed-quote copy | Flip `approvalStatus: 'approved'` in `content/packages.ts` & set env flag `true` | `Gate G5 ★` (`R1`) |
| **2** | Chosen Homepage Art Direction (`A` Editorial, `B` Product-Led, or `C` Proof-Led) | Prototypes stay in non-indexed local `_explorations/` preview | Merge winning layout into `app/page.jsx` & `app/home.css` | `Gate G2 ★` (`R1`) |
| **3** | Primary Hero H1 (`Grow your business. Simplify your work. Own your technology.` vs `Technology built around your business.`) | Test both at `360..1920` px in Phase 2 prototypes | Commit approved string in `app/page.jsx` & `content/page-meta.ts` | `Gate G2 ★` (`R1`) |
| **4** | Creation of `/services/business-website-development` & `/solutions/software-subscription-replacement` | Deferred behind `G0.5`/`G1` cannibalization & `<= 0.20` 5-gram Jaccard check | Add to `SEO-SINGLE-LAUNCH-MANIFEST.json`, `content/sitemap.ts`, and content modules | `Gate G1 ★` (`R1`) |
| **5** | Client permissions for Glitz loyalty fee wording, Rise Up pipeline/stats, Telal domain link, & 4 compact studies (`published: false`) | Keep `4` drafts at `404`; gate `telalalbidaya.cloud`; prohibit private `\$16k` Rise Up figure | Update `permissionStatus: 'approved-public'` in `content/claims.ts` & `published: true` | `Gate G6 ★` (`R1`) |
| **6** | Authorized client referral `utm_source` footer links | Accept direct/organic traffic normally; allowlist only pre-approved slugs | Add approved client slugs to referral allowlist in `lib/probo-chat-knowledge.js` | `Gate G7 ★` (`R2`) |
| **7** | Chat session TTL, consent/privacy wording, and transcript opt-in copy | Anonymous `cs_` session separated from `leads`; zero unconsented lead writes | Configure `CHAT_SESSION_TTL_DAYS` & update `app/privacy/page.jsx` | `Gate G8 ★` (`R2`) |
| **8** | Paid campaign target market, vertical rollout order, & monthly ad spend budget | Reusable `/lp/[slug]` (`noindex`) template verified with synthetic events only | Authorize live ad spend & Google/Meta account linking externally | `Gate G9 ★` (`R1/R2`) |
| **9** | Enabling R3 live `analyze_website` & external `lookup_software` | `PROBO_WEB_ANALYZER_ENABLED=false` (R2 uses curated static vendor data & local calculators) | Enable flag after SSRF test pass & provider cost-cap approval | `Gate G8/G12 ★` (`R3`) |
| **10** | Internal qualification rubric & baseline-informed conversion KPIs (`\$10k + \$500/mo` internal target) | Recorded as internal `/crm` rubric; zero budget gates on visitor forms | Update founder targets in `docs/transformation/09-analytics-dictionary.md` | `Gate G12 ★` (`R1/R2`) |
| **11** | `/services/search-engine-optimization` pivot (`Small Business & Local SEO Services`) & `/` `<title>` update (`Custom Software, Websites & Local SEO \| Projekts Vision`) | Preserve `2026-12-02` `GF` titles/H1s in codebase until approved | Update `content/service-pages/search-engine-optimization.ts`, `app/page.jsx`, `content/page-meta.ts`, `scripts/check-hero.mjs` | `Gate G1 ★` (`R1`) |
| **12** | Custom CRM route choice: merge into existing `/services/custom-software-development` + `/solutions/spreadsheet-to-custom-crm` vs new `/solutions/custom-crm-development` | Keep merged on existing routes (zero new URL risk) | Add `/solutions/custom-crm-development` only if `<= 0.20` Jaccard passes | `Gate G1 ★` (`R1`) |
| **13** | Post-R1 SaaS displacement pilot (`Square Appointments/Loyalty`, `Fresha`, `JobNimbus` — max 3 pages) | Deferred to `R1.5 / R3` research backlog; zero impact on `R1` | Approve pilot slugs after `G0.5` live Semrush/SERP validation & proof review | `Gate G0.5 / G1 ★` (`R1.5/R3`) |

---

## §16. Appendix B — Prioritized Research Backlog & Master Gate Checklist `[NEW]`

### 16.1 Unverified Keywords & SaaS Displacement Research Backlog
| Priority | Research Workstream | Specific Unverified Terms / Brands | Required Evidence & Dependency | Target Release |
|---|---|---|---|---|
| **P1** | **US GSC Query/Page Baseline** | All live queries, impressions, clicks, positions for `sc-domain:projektsvision.com` | Founder/admin export from Google Search Console (currently missing locally) | `Gate G0.5` (`R1`) |
| **P1** | **AI & Business Automation Seed Validation** | `business automation services`, `AI automation for small business`, `workflow automation services`, `business process automation services`, `custom AI chatbot development` | Live US Semrush Keyword Overview + SERP intent check (`absent` from CSVs) | `Gate G0.5` (`R1`) |
| **P1** | **Software Ownership & TCO Seed Validation** | `custom software vs SaaS`, `reduce software costs`, `reduce SaaS costs`, `software subscription alternatives`, `custom software cost calculator`, `software total cost of ownership`, `self hosted business software`, `one time payment business software` | Live US Semrush + SERP check separating open-source download intent from custom-build buyers | `Gate G0.5` (`R1`) |
| **P1** | **Small Business Website & Local SEO Seed Check** | Verify CPC/Intent for `website developers for small business` (`1,000 / 43`), `website development for small business` (`390 / 60`), `local seo services for small business` (`1,900 / 39`), `best local SEO services for small business` (`70 / 28`) | Live Semrush API / Keyword Magic export (currently `pasted-seed` only) | `Gate G0.5` (`R1`) |
| **P2** | **Tier 1 SaaS Displacement Pilot** | `Square Appointments`, `Square Loyalty`, `Fresha`, `Vagaro`, `JobNimbus`, `AccuLynx`, `Roofr`, `HubSpot`, `GoHighLevel` across `[brand] vs custom software`, `custom alternative to [brand]`, `[brand] alternatives without per user fees`, `[brand] migration` | Live Semrush volume/KD + US SERP review + verified Glitz/Rise Up/CRM evidence + dated vendor pricing (`§8.5`) | `R1.5 / R3` Pilot (`#13 ★`) |
| **P3** | **Tier 2 & Tier 3 SaaS Research** | `Shopify`, `Square Online`, `Salesforce`, `Zoho CRM`, `Pipedrive`, `Jobber`, `Housecall Pro`, `ServiceTitan`, `PandaDoc`, `DocuSign`, `AppFolio`, `Buildium`, `Intercom`, `Zendesk`, `Zapier`, `Make`, `Airtable`, `Booksy`, `Mindbody`, `GlossGenius`, `Phorest`, `Buildertrend`, `CompanyCam`, `DoorLoop` | Justified only after Tier 1 pilot proves organic/enquiry ROI and real project proof exists | `R3+` Backlog |

### 16.2 Master Gate Checklist (`Local Branch Verified; Owner & VPS Sign-Off Queued`)
| Gate | Scope | Primary Owner | Blocking Decision / Missing Input | Status |
|---|---|---|---|---|
| **G0** | Route inventory, `360..1920` Playwright baseline, Lighthouse baseline, `check-hero.mjs` split | `CO`, `S1`, `Q` | None (`00-route-inventory.json`, `30/30` baseline visual QA) | `PASS (fc918dd)` |
| **G0.5** | Verified Semrush CSV/SERP keyword-to-URL matrix, excluded noise log, route merge/split rationale | `S1`, `S2` | GSC export (`sc-domain:projektsvision.com`) & live `P1` Semrush seeds queued post-R1 | `PASS (local CSV/seeds; P1 backlog logged)` |
| **G1 ★** | Copy diff, nav/footer IA, `content/packages.ts`/`claims.ts`/`catalog-public.js`, R1 Probo hotfix, provisional route checks | `S2`, `S1`, `S6` | Founder decisions `#4`, `#11`, `#12` (`OWNER-DECISION-QUEUE.md`) | `PASS (local safe defaults; #4/#11/#12 ★)` |
| **G2 ★** | `PRODUCT.md`/`DESIGN.md`, semantic CSS tokens, 3 homepage explorations (`A/B/C`), primitives, `impeccable detect` | `S3`, `Q` | Founder art-direction & Hero H1 confirmation (`#2`, `#3`) | `PASS (V-Design Conditional Pass; #2/#3 ★)` |
| **G3** | 11-section Homepage transformation, preserved 3D hero & crawlable resource links | `S4`, `S2` | None locally (`019f2d4`; confirmed with `G2 ★` direction) | `PASS (019f2d4)` |
| **G4** | Services hub/details progressive disclosure, Solutions audit, `/blog` filters, `/tools`, `/about`, footer | `S4`, `S2` | Route decisions (`#4`, `#11`, `#12`) documented | `PASS (c577786)` |
| **G5 ★** | 3-tier package cards + multi-subscription integer-math `CostCalculator` + `check-cost-models.mjs` | `S4`, `S2` | Founder price/boundary sign-off (`#1`: `PACKAGES_PRICING_APPROVED=false`) | `PASS (local safe default; #1 ★)` |
| **G6 ★** | `content/claims.ts`, Glitz/Rise Up/Telal rewrites, 4 compact projects (`published: false` preserved) | `S5` | Client publication clearances (`#5`) | `PASS (local safe default; #5 ★)` |
| **G7 ★** | `R2` Probo Advisor UX, 8 entry surfaces, mobile `visualViewport`, 6 fixtures (`A–F`) | `S6`, `Q` | Client referral allowlist confirmation (`#6`) & `NEXT_PUBLIC_PROBO_ADVISOR_V2` | `PASS (feature-flagged off; #6 ★)` |
| **G8 ★** | `R2` tool loop, `ProboCard` v1, SQLite migrations, consent gate; optional `R3` SSRF-hardened `analyze_website` | `S6`, `V` | Privacy/TTL (`#7`), `PROBO_ADVISOR_V2`, `R3` flag (`#9`), live OpenAI test | `PASS (25/25 offline eval; #7/#9 ★)` |
| **G9 ★** | Contact `businessWebsite` fix, 13-event non-PII analytics, `/lp/[slug]` `noindex` template, CRM commercial view | `S6`, `S4` | Paid market/budget approval (`#8`) | `PASS (e3f3975; #8 ★)` |
| **G10** | Crawl diff vs `GF`, raw vs rendered DOM parity, `check-seo-quality --profile=GF`, CWV verification | `S1`, `V` | None locally (`62 -> 62` URLs, `0` regressions, `0` err/warn) | `PASS` |
| **G11** | Multi-viewport Playwright (`360..1920`), `320px` reflow, reduced motion, 5 interactive flows, `25`-scenario eval | `Q`, `V`, `S6` | Chromium + offline mock only (Firefox/WebKit & live OpenAI not run locally) | `PASS (102/102 visual; 5/5 flows; V-Final Conditional Pass)` |
| **G12 ★** | `package-vps-release.py`, restart drill, SQLite backup check, Linux VPS build & PM2 cutover | `CO`, `V` | Final founder rollout authorization (`#10` & Linux VPS deployment) | `CONDITIONAL — BLOCKED-OWNER (local pkg/restart/backup PASS; zero prod touch)` |
