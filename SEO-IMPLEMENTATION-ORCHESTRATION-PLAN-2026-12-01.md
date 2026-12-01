# SEO Implementation Orchestration Plan — subagents, phases & verify gates (v1 · 1 Dec 2026)

> Implements [SEO-PERFECTION-SPEC-2026-12-01.md](SEO-PERFECTION-SPEC-2026-12-01.md) (referred to below as "the spec"; § numbers point into it).
> Mode: **local only. Nothing is deployed.** Every phase ends at a verified local build and a preview on `127.0.0.1:3100` for owner review. Deployment is a separate owner decision after GF.

---

## 1. Ground rules (apply to every agent)

1. **No deployment and no external side effects.**
   - No VPS commands, no `.local-seo/deploy-*.py`, no posting to directories or social, no emails.
   - Off-page work (Phase 6) produces drafts only.
2. **Protected data. Never read, write or copy:**
   - `data/crm.sqlite*`
   - `.env.local`
   - `projekts-seo-intellegence/credentials/`, plus any `.env` in client folders.
3. **Local servers only run in QA mode.**
   - Use `npm run preview:seo-release`: port 3100, QA sqlite, provider keys blanked.
   - Any agent starting its own server must set the same env: `CRM_DB_PATH=<its own temp sqlite>`, `CONTACT_WEBHOOK_URL=`, `RESEND_API_KEY=`, `OPENAI_API_KEY=`. Each uses its assigned port (§3).
4. **Client source folders are read-only evidence.**
   - Glitz: `A:\Glitz` (incl. `12NOVSEOREPORT/`, `code-seo-audit-2026-12-01/`, `Glitz 2.0/glitzandglamour/reports/`, `GlitzGlamours_FullAudit_GSC_SEMrush_May2026.docx`, `public/casestudy.html`) and `A:\PROJEKTS\Glitz HQ`.
   - Rise Up Roofing: `A:\Riseup Roofing Main Dir` (Riseup 2.0 / 3.0), `A:\riseup-crm`, `A:\riseuproofing`, `A:\Glitz\roofing\rise-up-next`.
   - Telal Al-Bidaya: `A:\PROJEKTS\telal\propertymanagement-v2`, `A:\work\Rawan\telal`.
   - Agents may read code, READMEs, reports and exports. They write nothing there.
5. **Content truth rules.** The owner granted content freedom.
   - Every number, feature, date or client claim on the site must trace to an **evidence pack** entry (§4, agent E), giving source path, date and exact figure.
   - Outdated metrics are replaced with the **newest dated source**, shown as "as of {date}".
   - When the site describes a feature differently from the client code, the code wins. Adjust and expand the copy to match it.
   - Never invent metrics, client quotes, testimonials, credentials or photos. Missing items are marked `BLOCKED-OWNER` (§9).
   - Fictional examples are allowed only as a supplement to a real example (spec §3.3).
6. **Smallest complete change** (user rule). No abstractions or options nobody asked for. Reuse the existing helpers (`lib/seo.js`, `content/*`, `SubpageLayout`, `AuthorByline`). Non-trivial new logic ships with an assert-based self-check.
7. **File ownership is exclusive within a phase** (§5). An agent that needs a change in someone else's file messages the coordinator instead of editing it.
8. **Every agent reports in this format:** files changed, commands run with their results, open issues, and anything `BLOCKED-OWNER`.

---

## 2. Agent roster

| ID | Role (subagent type, model) | Workspace | Owns | Phases |
|---|---|---|---|---|
| **CO** | Coordinator (main agent) | main | Sequencing, merges, gate runs, gate reports, owner checkpoints | all |
| **A** | Quality Gate Builder (`self`) | share (`agent/gates`) | `scripts/audit-live-seo.mjs`, `scripts/check-seo-quality.mjs`, `scripts/fixtures/seo-quality/*`, `package.json` scripts | 0, 1 (then maintenance) |
| **B** | Rendering & Payload Engineer (`self`) | share (`agent/render`) | `app/page.jsx`, `app/contact/page.jsx`, `components/sections/*`, `components/cards/ServicePreviewCards.jsx`, `app/globals.css`, `app/growth.css`, new route-level CSS | 1 |
| **C** | Metadata, Schema & Sitemap Engineer (`self`) | share (`agent/schema`) | `lib/seo.js`, `content/sitemap.ts`, `content/site.ts`, `app/robots.js`, new `app/**/opengraph-image.jsx`, `app/apple-icon.png`, `app/manifest.js`, schema calls in `app/tools/**`, `app/solutions/page.jsx` | 1, 4 |
| **D** | Templates & Internal-Link Engineer (`self`) | share (`agent/templates`) | `app/blog/[slug]/page.jsx`, `app/services/[slug]/page.jsx`, `app/case-studies/[slug]/page.jsx`, `app/solutions/[slug]/page.jsx`, `components/blog/*`, `components/shared/*` except `AuthorByline` | 1 |
| **E** | Client Evidence Researcher (`self`; read-only outside `.local-seo/evidence/`) | inherit | `.local-seo/evidence/<client>.md` | 0–1 (parallel), refresh in 3–4 |
| **F** | Information Architect (`self`) | share (`agent/ia`) | `content/redirects.json` (new), `next.config.mjs`, `content/posts.ts`, `content/expanded-guides-*.ts`, `content/guide-builder.ts`, `content/solutions.ts` → `content/solutions/*.ts` split, `content/posts/*.ts` (structure only), `SEO-SINGLE-LAUNCH-MANIFEST.json`, `scripts/check-seo-release.mjs`, `scripts/measure-seo-release.cjs` targets, `app/blog/page.jsx`, `app/solutions/page.jsx` (grouping) | 2 |
| **W1…Wn** | Content Writers (`self`, fanned out by `run_workflow`) | inherit, disjoint file sets | One page group each (§6 Phase 3 batches) | 3, 5 |
| **K** | Editor & Fact-checker (`self`, fresh context per batch) | inherit (read + rubric files only) | `.local-seo/rubric/<slug>.json`, `.local-seo/briefs/<slug>.md` review notes | 3, 4, 5 |
| **H** | E-E-A-T Engineer (`self`) | share (`agent/eeat`) | new `app/about/team/[slug]/page.jsx`, `content/portfolio.ts`, `components/shared/AuthorByline.jsx`, `app/about/page.jsx`, `content/case-studies.ts`, `app/case-studies/**` data wiring | 4 |
| **O** | Off-page Kit Writer (`self`) | inherit | `.local-seo/offpage/*` drafts, data-study page content file (Phase 6) | 6 |
| **V** | Independent Verifier (`self`, **fresh context every gate**, may not edit source) | inherit, read-only | `.local-seo/gates/G<n>-verifier.md` | every gate |
| **Q** | Visual QA (`browser`, Model `flash`) | browser sandbox | Screenshots + findings returned to CO | G1, G3, G4, GF |

> If git is not approved at G0, all `share` workspaces become `inherit`. Phase 1 workstreams then run **one at a time** (A → B → C → D) instead of in parallel. Only CO runs `next build`.

---

## 3. Infrastructure set-up (done by CO at G0)

| Item | Decision |
|---|---|
| Version control | The project is **not a git repo** today. With the owner's OK: `git init`, then commit the current tree as `baseline-2026-12-01` (the existing `.gitignore` already excludes `.env*`, `data/*.sqlite*`, `.local-seo/`, `node_modules/`, `.next/`, `projekts-seo-intellegence/`). Local only, **no remote**. Tag every gate pass as `gate-G<n>`. |
| Rollback | `git reset --hard gate-G<n-1>` for the phase being redone. Without git: copy `app components content lib scripts next.config.mjs package.json SEO-SINGLE-LAUNCH-MANIFEST.json` to `.backup/seo-G<n>-<date>/` before each phase. |
| Parallel workspaces | `share` worktrees, one per engineer branch (§2). Each worktree runs `npm ci` once (or a junction to the main `node_modules`). |
| Ports | 3100 = CO/V gate preview (`npm run preview:seo-release`). Engineers: A 3101, B 3102, C 3103, D 3104, F 3105, H 3106. |
| Build ownership | Engineers may build inside their own worktree. In the main workspace, only CO builds. Builds never run concurrently in one directory. |
| Merge order | CO merges branches in the order given per phase, rebuilds, and runs the gate on the merged tree. On conflicts CO sends the agent back with the conflict list; CO does not hand-resolve content. |
| Gate artefacts | `.local-seo/gates/G<n>-report.md` (CO) + `G<n>-verifier.md` (V) + `G<n>-visual/` (Q screenshots) + raw command logs. |

---

## 4. Gate protocol (identical for every gate)

```mermaid
flowchart LR
  W["Workstreams done, self-checks green"] --> M["CO merges and rebuilds"]
  M --> AUTO["Automated gate commands"]
  AUTO -->|fail| FIX["Back to owning agent, max 2 fix loops"]
  FIX --> M
  AUTO -->|pass| V["Independent Verifier, fresh context"]
  V -->|findings| FIX
  V -->|pass| Q["Visual QA (when listed)"]
  Q -->|regression| FIX
  Q -->|pass| R["CO writes gate report and tags gate"]
  R --> H{"Owner checkpoint?"}
  H -->|yes| OWN["Owner reviews preview and report"]
  H -->|no| NEXT["Next phase"]
  OWN --> NEXT
```

1. **Automated commands.** Every gate always runs the base set:
   `npm test` · `npm run test:seo` · `npm run build` · `npm run preview:seo-release` (background) · `npm run check:seo-release` · `npm run check:seo-quality -- --profile=<gate>`
   Each gate adds its own commands on top.
2. **Independent Verifier (V).**
   - Starts with no history. It receives only the spec sections for the gate, the gate's pass criteria, and the diff (`git diff gate-G<n-1>..HEAD --stat` plus the full diff).
   - It must: re-run the commands itself, re-crawl `127.0.0.1:3100` with `scripts/audit-live-seo.mjs`, check every pass criterion, and look for collateral damage (pages that changed but were not in scope).
   - Verdict is PASS, or FAIL with numbered findings.
3. **Fix loops.** At most **2** per finding, done by the owning agent. A third failure escalates to the owner with a short summary and options.
4. **Visual QA (Q).**
   - Widths 390 and 1440 on the gate's page list.
   - Checks: no layout breakage, no horizontal overflow, hero robot still renders and responds to a click, FAQ opens and closes, contact form visible.
   - Q returns screenshot paths and findings. CO checks them against the host facts.
5. **Gate report** (CO): commands and results, metrics table (before → after), V verdict, Q findings, open `BLOCKED-OWNER` items, then tag the gate.
6. **Owner checkpoint** where marked ★. The next phase starts only after the owner replies "approved" (or lists changes).

### `check:seo-quality` profiles

Agent A builds a single script with profiles, so content-dependent rules only become blocking once the matching phase has run.

| Rule (spec §1.12) | G1 | G2 | G3 | G4 / G5 / GF |
|---|---|---|---|---|
| Title ≤ 60 chars, description 110–160, all unique | warn | warn | **error** | **error** |
| One H1, self-canonical, JSON-LD parses | **error** | **error** | **error** | **error** |
| No `<div hidden id="S:` | **error** | **error** | **error** | **error** |
| Blocked H2 phrases / generic anchors | **error** | **error** | **error** | **error** |
| `<img>` width/height; content images have alt | **error** | **error** | **error** | **error** |
| Article author is a Person; schema required props | **error** | **error** | **error** | **error** |
| Every sitemap entry has `<lastmod>` (`<=` today UTC, `>=` `datePublished` where known; never require dates to differ); sitemap URLs return 200 | **error** | **error** | **error** | **error** |
| Unique `og:image` per indexable page | **error** | **error** | **error** | **error** |
| HTML gzip and text/HTML budgets (§1.3) | warn | warn | **error** | **error** |
| No internal link to a redirect; 301 map resolves in one hop | — | **error** | **error** | **error** |
| Main-content word minimum per page type | warn | warn | **error** | **error** |
| Pairwise 5-gram Jaccard ≤ 0.20 | warn | warn | **error** | **error** |
| Inbound contextual links ≥ 3 (target 5) | warn | **error** | **error** | **error** |
| ≥ 2 `evidence` entries; ≥ 1 real content image | — | — | **error** | **error** |
| Flesch target, sentence length ≤ 20, banned phrases | warn | warn | warn (0 target) | warn (0 target) |

---

## 5. File-ownership matrix (conflict prevention)

- **Phase 1:** B, C and D have disjoint files (§2). `lib/seo.js` belongs to **C only**. D calls the new helpers C adds, so C merges before D.
  - Merge order: **A → C → B → D**.
- **Phase 2:** F alone edits structure. F's **first** task splits the two big shared files so Phase 3 writers can work in parallel without conflicts:
  - `content/solutions.ts` (34 KB) → `content/solutions/<slug>.ts` + a small index.
  - Each surviving generated guide → its own `content/posts/<slug>.ts`.
- **Phase 3:** each writer owns a disjoint list of `content/**/<slug>.ts` files plus its briefs. Homepage and About copy belong to W1 only. W1 may edit text in `components/sections/*` but not structure (B already set the structure in Phase 1).
- **Phase 4:** H owns the team, about and case-study files. C re-opens `lib/seo.js` only for Person/Organization `sameAs` wiring. H merges first, then C.

---

## 6. Phases, workstreams and gates

### G0 — Setup & baseline (CO, A, E) ★

**Entry:** owner says "go". Owner answers the git question (§3).

| Step | Who | Action | Done when |
|---|---|---|---|
| 0.1 | CO | git baseline (or `.backup` snapshot). Confirm `node -v` = 22.x and that `.perf/tools/node_modules/lighthouse` exists. | Tag `baseline-2026-12-01` exists |
| 0.2 | CO | Run the base command set on the **unchanged** tree. `check:seo-quality` does not exist yet, so skip it. | Unchanged tree passes `test`, `test:seo`, `build`, `check:seo-release` |
| 0.3 | A | Build `scripts/audit-live-seo.mjs` (spec §0.3; reuse the crawl logic from the audit). It accepts an origin argument (`https://projektsvision.com` or `http://127.0.0.1:3100`) and writes `.local-seo/crawl-<origin>-<date>.json`. | Self-test asserts pass on fixture HTML |
| 0.4 | CO | Baseline crawls of production **and** local. Lighthouse baseline: `npm run measure:seo-release` (5 runs per template, record medians). | Files exist in `.local-seo/` |
| 0.5 | E (parallel, runs on into Phase 1) | Build evidence packs `.local-seo/evidence/{glitz,riseup,telal}.md`. **Facts table:** claim · figure · date · source path · confidence. **Feature list from code:** modules, roles, integrations, stack versions. **Freshness:** which site claims are outdated and their replacement figures. **Mismatches:** site copy vs code. **Screenshot candidates:** existing images in client repos and what they show. **For the 4 clients without source folders** (AG Al Ghawali, Himalaya Security, ThinkOnTrip, Opulique): `.local-seo/evidence/others.md` holding only what `content/portfolio.ts` and `content/case-studies.ts` already state, marked `needs-owner-confirmation`. | Every pack has ≥ 15 sourced facts (others.md exempt) |
| 0.6 | Owner (async) | Phase-0 human items (spec §0.1, 0.2, 0.4): GSC export for projektsvision.com, Bing WMT, Ahrefs WMT links export → drop into `.local-seo/baseline-2026-12/`. | Needed by G2 ★ |

**Gate G0 passes when:**
- Baseline tag and both crawl files exist.
- The Lighthouse medians are recorded in `G0-report.md` as the comparison baseline.
- V confirms the baseline commands passed and no tracked file changed apart from the new scripts.

★ Owner sees the baseline report.

---

### G1 — Technical & HTML perfection (spec Phase 1) — parallel: A, B, C, D ★

**Workstream A — quality gate (merges first):**
- Build `scripts/check-seo-quality.mjs`: all rules from spec §1.12, with the profiles in §4. Localhost-only guard, same pattern as `check-seo-release.mjs`. Reads `SEO-SINGLE-LAUNCH-MANIFEST.json` for page types.
- Fixtures in `scripts/fixtures/seo-quality/`: one passing page and one page that breaks every rule. Self-test via `node scripts/check-seo-quality.mjs --self-test`.
- Add `check:seo-quality` to `package.json`.
- **Done when:**
  - The self-test passes.
  - Running against the baseline preview **fails** with the known issues (S: divs on `/` and `/contact`, blocked H2s, generic anchors, Organization author, identical lastmod, shared og:images). This proves it detects them.
  - The baseline error list is saved to `G1-baseline-errors.json`.

**Workstream B — rendering & payload (spec §1.1, 1.3, 1.4):**
1. **Suspense fix.**
   - Remove the page-level `<Suspense>` wrappers around Services, Process, Audiences, FAQ and Contact in `app/page.jsx` (≈ l.340–366), and the equivalent in `app/contact/page.jsx`.
   - Put `ServiceVisualPreview` (`dynamic(..., { ssr:false })`, `ServicesSection.jsx:12`) inside its own small `<Suspense>` with a fixed-size fallback.
   - Find any other suspending child and handle it the same way.
2. **Update the hero test.** `scripts/check-hero.mjs:143` asserts that the noscript CSS contains `div[hidden][id^="S:"]`. That noscript fallback can stay; it is harmless. Update the assertion only if the fallback CSS is removed.
3. **FAQ.** Make `FaqSection` a server component using `<details>/<summary>`, with the same visual design.
4. **Client props.** Trim props passed into `'use client'` sections to only the fields they render.
5. **Inline CSS.** Move the 24 KB `<style href="pv-mini-cards">` from `ServicePreviewCards.jsx:1099` into an imported stylesheet.
6. **Global CSS.** Use Chrome Coverage to delete dead selectors and route-split page-only styles. Target ≤ 80 KB decoded. If this risks visual regressions, stop at ≤ 100 KB and report.
7. **Inline SVG and styles.** Turn repeated inline SVG on the homepage into a sprite. Move static inline `style=""` on the home and service templates into classes.
- **Done when:**
  - Zero `S:` divs in raw `/` and `/contact` HTML.
  - Every H2 and FAQ answer appears before `</main>`.
  - Its own worktree build passes.

**Workstream C — metadata, schema, sitemap, icons (spec §1.5–1.8, 1.10):**
1. **`buildMetadata`** (`lib/seo.js`):
   - Append the brand only if the full title stays ≤ 60 characters.
   - Article OG: `type=article`, `published_time`, `modified_time`, `author`.
   - Per-route OG image instead of the `/probo-poster.png` default.
2. **`buildArticleSchema`:** resolve `post.author ?? post.editorId` from `LEADERSHIP_TEAM` into a Person with `@id` `https://projektsvision.com/about/team/{id}#person`, plus `worksFor` pointing at the org `@id`.
   - Team pages don't exist until G4. Until then the Person `url` points at `/about#{id}`, and C switches it at G4.
3. **`buildOrganizationSchema`:**
   - Read `sameAs` from a new `SITE.sameAs` array, empty until the owner provides URLs (`BLOCKED-OWNER`).
   - Add a 512×512 PNG logo `ImageObject`, generated from `public/brand-mark.svg` into `public/brand-logo-512.png`.
4. **New schema:** a `WebApplication` builder used by `app/tools/[slug]/page.jsx`, and `BreadcrumbList` on `/solutions` and `/tools`.
5. **Sitemap** (`content/sitemap.ts`): real `lastModified` everywhere. Add `updatedAt` to case studies, tools and static pages as dated constants. Add sitemap `images` for case-study screenshots.
6. **OG image routes:** `opengraph-image.jsx` (`next/og`) for `blog/[slug]`, `services/[slug]`, `solutions/[slug]`, `case-studies/[slug]` and `tools/[slug]`, at 1200×630.
7. **Icons:** `app/apple-icon.png` (180×180) and `app/manifest.js`.
8. **Brotli:** nginx is not touched (no deploy). Add the Brotli snippet and verification steps to `ops/VPS-RELEASE.md` as a **pending ops task**.
- **Done when:**
  - JSON-LD for one page per template passes a schema self-check: required properties per type, asserted in a fixture test.
  - Titles ≤ 60 characters for every page that already has a short enough base title. The rest are listed for Phase 3/5 rewrites.

**Workstream D — templates & links (spec §1.2, 1.9):**
1. **Demote boilerplate H2s** to `<aside aria-label>` with a styled `<p>`:
   - `app/blog/[slug]/page.jsx` ≈ l.397/438/467.
   - `app/services/[slug]/page.jsx` ≈ l.692/747/762/780.
   - `app/case-studies/[slug]/page.jsx` ≈ l.569/612. Give the untitled H2s at ≈ l.170/511/524 topical text or demote them.
   - `app/solutions/[slug]/page.jsx`: "Relevant work…", "Engineering references".
   - Guide-builder headings: "Checks before relying…" → topical; "Primary references" → "Sources".
2. **Anchors:** replace "Explore service" with `Explore {service.title}`. Remove generic "Read article" links; the card title becomes the link (`app/blog/[slug]` ≈ l.411/454, `components/blog/BlogDirectory.jsx:89`, `app/services/[slug]` ≈ l.735). Vary the `/pricing` anchor text by context. Add `rel="noopener"` to every `target="_blank"`.
3. **Contextual links:** add in-body links so the near-orphans reach ≥ 3 inbound (e.g. `/blog/apple-wallet-pass-updates-certificates`, `/blog/wallet-loyalty-measurement-retention`, `/tools/*`). Many of these get merged at G2, so do only the minimum here.
- **Done when:** the blocked-H2 and generic-anchor checks report 0 in its worktree.

**Gate G1 — automated (beyond the base set):**
- `check:seo-quality --profile=G1` reports **0 errors**. Warnings are recorded.
- `check:seo-release` reports 0 errors.
- `npm run measure:seo-release` (5 runs): every template keeps SEO, A11y and Best Practices at **100**. Mobile performance median is ≥ the G0 median − 3 on every template.
- Raw HTML checks for `/` and `/contact`: no `S:` divs; FAQ text before `</main>`.
- Crawl diff vs G0 (`audit-live-seo.mjs`):
  - og:image is unique per page.
  - Article authors are Persons.
  - lastmod values vary.
  - Inline `<style>` is gone from service pages.
  - Global CSS size is reported.

**Gate G1 — verifier (V):** checks every item in spec §1.1–1.10 against the diff and the crawl. Confirms no copy changed beyond headings and anchors, and confirms CRM/API routes are untouched.

**Gate G1 — visual (Q):** `/`, `/services/custom-software-development`, `/blog/how-much-does-custom-software-development-cost`, `/solutions/salon-loyalty-software`, `/case-studies/glitz-and-glamour-studio`, `/tools/custom-software-tco-calculator`, `/contact`, at 390 and 1440. Also check that the hero robot clicks and the FAQ toggles.

★ **Owner checkpoint:** review the preview, the G1 report and the BLOCKED-OWNER list.

---

### G2 — Architecture & consolidation (spec Phase 2) — F (+ E refresh) ★ before and after

**Entry ★:**
1. The owner has dropped GSC and links exports into `.local-seo/baseline-2026-12/`, **or** explicitly waived them.
2. CO produces `.local-seo/redirect-map-proposal.md`: the spec §2.3 map, adjusted so that any source URL with ≥ 100 impressions in 90 days or an external backlink is flagged "reconsider".
3. The **owner approves the map.** Nothing moves before this approval.

**Workstream F:**
1. **Split the shared files first** (structure only, zero copy changes):
   - `content/solutions.ts` → `content/solutions/<slug>.ts` + index.
   - Each surviving generated guide → `content/posts/<slug>.ts` (expand the `buildGuide` output into a literal object).
   - **Self-check:** the rendered HTML of every page is byte-identical before and after the split, excluding the build id. Prove it by crawling both and diffing the main-content text.
2. **Merge sources into survivors.**
   - Move each useful source section into its survivor as a block marked `draft: true` so Phase 3 rewrites it.
   - Delete the source entries from `content/expanded-guides-*.ts` and from the `posts.ts` imports.
   - Delete `/solutions/ai-appointment-booking`.
   - Retire `content/guide-builder.ts` when nothing imports it.
3. **Redirects.**
   - Create `content/redirects.json` as `[{ "source": "/blog/...", "destination": "/..." }]`.
   - `next.config.mjs` `redirects()` spreads it after the www rule, with `permanent: true`.
   - `scripts/check-seo-release.mjs` reads the same file: every source must return 301/308 permanent to its destination in one hop, and the destination must return 200.
4. **Internal links:** grep `app/ components/ content/ lib/` for every source slug and repoint to the destination. Target: zero links to redirecting URLs.
5. **Manifest and measurement:**
   - Update `SEO-SINGLE-LAUNCH-MANIFEST.json`: remove the sources, add `redirect` entries, set page types (pillar, deep-dive, solution, …) for `check:seo-quality` word bands.
   - Update the targets in `scripts/measure-seo-release.cjs`. The guide target `/blog/google-wallet-loyalty-class-object-architecture` gets merged, so replace it with `/blog/apple-wallet-vs-google-wallet-loyalty-implementation`.
   - Re-run the G0 Lighthouse for that template, to give a new comparison baseline.
6. **Hubs.**
   - Add a `cluster` field to posts. `/blog` groups by cluster with the pillar first, plus a placeholder intro marked `draft` for Phase 3.
   - `/solutions` groups by industry vs workflow.

**Gate G2 — automated:**
- Base set. `check:seo-quality --profile=G2` reports 0 errors.
- Redirect assertions: 100% of sources return a single-hop 301 to a final 200.
- The sitemap equals the manifest's indexable list exactly, with no redirect sources.
- Crawl: zero internal links to redirecting URLs. Zero internal 404s.
- Every page that existed at G1 and is not in the redirect map still returns 200 with the same canonical.

**Gate G2 — verifier:** compares the approved map with `content/redirects.json` line by line. Spot-checks 5 survivors to confirm the merged source material actually landed in them (no content silently dropped).

★ **Owner checkpoint** (light): review the redirect report and the new hub structure.

---

### G3 — Content engineering (spec Phase 3) — `run_workflow` fan-out: W × n → K → V ★

**Pipeline per page:**
`Brief → Draft → Editor/Fact-check (K) → fix (≤ 2 loops) → page-level check → rubric ≥ 90`

1. **Brief** (writer): fill in `.local-seo/briefs/<slug>.md` from spec Appendix D. Do a SERP review of the top 10 for the primary keyword with `search_web` (format, depth, gaps). Pull facts only from the evidence packs.
2. **Draft** (writer):
   - Rewrite the page's content file to its blueprint (spec §3.2) and the writing standards (§3.3).
   - Remove all `draft: true` blocks by integrating them.
   - Fill the new fields: `author`, `reviewedBy`, `primaryKeyword`, `secondaryKeywords`, `searchIntent`, `sources`, `evidence`, `lastReviewedAt`, `ogTitle`.
   - Add `review: 'pending-sme'` for owner sign-off.
   - Write the title and description to the spec §5.1/5.2 formulas.
   - Add ≥ 1 real content image with `figure`/`figcaption`: an existing site screenshot, or a client-repo screenshot named in the evidence pack, copied into `public/` with a slug name and dimensions. Use a diagram if no screenshot exists.
3. **Editor/Fact-check (K)**, fresh context:
   - Every number, feature and date must match an evidence-pack row (source path cited).
   - No invented quotes.
   - Banned phrases (Appendix C) = 0.
   - Flesch and sentence-length targets met.
   - Word band met.
   - Run `node scripts/check-seo-quality.mjs --profile=G3 --only=<path>` against the writer's local server or the CO preview.
   - Score the rubric (spec §3.7) into `.local-seo/rubric/<slug>.json` with a one-line justification per criterion.
   - Return PASS, or FAIL with fixes.

**Content model first** (writer W0, before the batches):
- Add the spec §3.1 fields to `content/types.ts`.
- Add build-time validation: throw for a published item missing a required field.
- Validation is enforced only for pages that have a non-null `primaryKeyword`, so un-migrated pages still build. At G3 exit every indexable page has one.

**Batches** (each row is one writer; rows in the same stage run in parallel, stages run in order):

| Stage | Writer | Pages (owned files) |
|---|---|---|
| 3a | W1 | Homepage copy (`components/sections/*` text, `content/faq.ts`, `content/audiences.ts`, `content/process.ts`), `/about` copy (`app/about/page.jsx` text, `content/portfolio.ts` bios — rewrite the agency-speak) |
| 3a | W2 | Services: custom-software, web-application, mobile-app, mvp, ai-automation (`content/service-pages/*.ts`, `content/service-enrichment.ts` entries for those) |
| 3a | W3 | Services: product-design, search-engine-optimization, paid-advertising, nextjs-seo-audit (→ ≥ 1,800 words), apple-google-wallet-development (→ ≥ 1,800 words; absorbs wallet cost guide) |
| 3b | W4 | Wallet/salon niche: `/solutions/salon-loyalty-software` (flagship), Wallet pillar, the 3 Wallet deep-dives (`content/posts/*`) |
| 3b | W5 | Solutions: custom-booking-platform (absorbs 3 booking guides + AI booking), crm-lead-qualification-automation, bilingual-contract-signing, web-mobile-shared-backend |
| 3b | W6 | Solutions: roofing (Rise Up evidence), property-management-erp (Telal evidence), spreadsheet-to-custom-crm, customer-self-service-portal |
| 3b | W7 | Solutions: recruitment, travel, security, ecommerce. Uses `others.md` only, so client specifics stay at the level already on the site; deeper claims are `BLOCKED-OWNER` |
| 3c | W8 | Flagship guides 1–4: custom-software cost, mobile app cost, MVP, custom vs SaaS TCO (absorbs saas-integration) |
| 3c | W9 | Flagship guides 5–8: choose a dev company (absorbs case-study evidence checklist), web app vs website, Next.js vs WordPress, programmatic local SEO |
| 3c | W10 | Flagship guides 9–12: AI chatbot pillar (absorbs 3 chatbot guides), AI guardrails, Google vs Meta Ads, CAPI attribution |
| 3c | W11 | Flagship guides 13–16: Flutter vs RN, product design process, design systems, Wallet loyalty cards (pillar handled by W4 — W11 does only the other 3 + Next.js troubleshooting survivor) |
| 3c | W12 | Website-migration checklist (≥ 1,500 words), the 2 tool pages (methodology, worked example, FAQ), `/blog` and `/solutions` hub intros, `/case-studies` hub copy |

**Metric freshness:**
- The Glitz numbers on the site (GSC as of 9 and 12 Nov 2026) must be checked against `A:\Glitz\12NOVSEOREPORT\*.zip` and `A:\Glitz\code-seo-audit-2026-12-01\*`. Use the newest figure with "as of {date}".
- Do the same for Rise Up and Telal features against their code.

**Gate G3 — automated:**
- Base set. `check:seo-quality --profile=G3` reports **0 errors** on all indexable pages:
  - Titles and descriptions within limits.
  - Word bands met.
  - Jaccard ≤ 0.20.
  - ≥ 2 evidence entries and ≥ 1 real image per page.
  - Budgets met.
  - Banned phrases and readability warnings reported, with a target of 0.
- Every `.local-seo/rubric/*.json` scores ≥ 90 and covers 100% of indexable pages.
- Lighthouse vs the G1/G2 baseline: SEO/A11y/BP stay at 100; mobile performance ≥ baseline − 3.

**Gate G3 — verifier:**
- Samples 10 pages at random plus all 7 solution pages with client names.
- Traces every numeric claim back to its evidence source file **by opening the source**, not just the pack.
- Any untraceable claim fails the gate.

**Gate G3 — visual (Q):** one page of each type at 390 and 1440.

★ **Owner/SME checkpoint:** the owner reviews the preview pages flagged `review: 'pending-sme'` and approves or comments. Approved pages switch to `review: 'approved'`.

---

### G4 — E-E-A-T & trust (spec Phase 4) — H, C, W (case studies), K ★

**Workstream H:**
1. **Team pages:**
   - Extend `LEADERSHIP_TEAM` in `content/portfolio.ts` with `photo`, `longBio`, `credentials`, `yearsExperience`, `sameAs`.
   - Build the new route `app/about/team/[slug]/page.jsx` (Blueprint G). It auto-lists the person's articles via `author`/`editorId`, and carries Person JSON-LD.
   - Photos and LinkedIn URLs are `BLOCKED-OWNER`. Until they arrive, the pages render without a photo, `sameAs` stays empty, and the gate records them as owner-pending rather than failed.
2. **Bylines:** `AuthorByline` shows "Written by · Reviewed by · Updated" linking to team pages, on posts, services, solutions and case studies.
3. **Case studies** (Blueprint E; writer + K):
   - **Rise Up Roofing** and **Telal Al-Bidaya:** full studies from the evidence packs.
   - **Glitz:** refresh to the latest metrics.
   - The other 4 (AG Al Ghawali, Himalaya, ThinkOnTrip, Opulique): drafts with `published: false` until the owner confirms client permission and metrics. Their standalone routes stay 404 until published.
4. **`/about`:** add the editorial-policy section (how guides are researched, reviewed and updated; AI-assistance disclosure) and office details where the owner confirms them.

**Workstream C:** switch the Person `url`/`@id` to the team pages. Wire Organization `sameAs` from `SITE.sameAs`. Add case-study `about`/`mentions`.

**Gate G4 — automated:**
- Base set + `check:seo-quality --profile=G4` reports 0 errors.
- The new team and case-study pages are in the manifest and sitemap.
- Every Article and case study has a Person author whose `url` returns 200.
- Unpublished case studies return 404 and are absent from the sitemap.

**Gate G4 — verifier:** every case-study metric traces to source files. No testimonial or quote exists without owner-provided text.

**Gate G4 — visual (Q):** team page, both new case studies, the refreshed Glitz case study, `/about`.

★ **Owner checkpoint:** permissions, photos, LinkedIn URLs and `sameAs` list (§9).

---

### G5 — SERP CTR (spec Phase 5) — W (titles pass) + K

- **Consistency pass:**
  - Every indexable page's title follows the §5.1 formula for its type, ≤ 60 characters, Title Case, unique.
  - Descriptions are 140–155 characters, following the §5.2 formula.
  - `ogTitle` is set.
  - Snippet formatting: a 40–60 word answer under question-style H2s, a real `<table>` with `<th>` for comparisons, `<ol>` for steps.
- Create `.local-seo/ctr-tests.md`, a template for the monthly 28-day before/after log (spec §5.5).
- **Gate G5:**
  - `check:seo-quality --profile=G5` reports 0 errors.
  - K samples 15 titles and descriptions for formula conformance and accuracy, with 0 findings.
  - V confirms no title or description duplicates or truncates, using a pixel-width estimate ≤ 580 px with an average-width table in the script.

---

### G6 — Off-page kit (spec Phase 6) — O (+ W for the data study) ★

**Drafts only. Nothing is posted, submitted or emailed.**
- `.local-seo/offpage/profiles.md`: copy for LinkedIn, Clutch, GoodFirms, DesignRush, Sortlist, Crunchbase and the GitHub org. Consistent name, email and description. No unverifiable claims.
- `.local-seo/offpage/client-credit.html`: the footer credit snippet per client, linking to that client's case study with brand anchor text. Includes a consent-request email draft.
- **Data study:** a "Wallet loyalty benchmark" page built from Glitz evidence. Real figures only; anything missing is marked `BLOCKED-OWNER`. It is a new guide page with charts as SVG/HTML tables, goes through K and the rubric, and is added to the manifest.
- **Embeddable calculators:** an embed snippet + instructions section on both tool pages.
- **Outreach:** `.local-seo/offpage/pitches.md` holds 5 PR/expert-sourcing pitch templates, 6 guest-post outlines, a YouTube demo script list (6) and a community answer guide.
- **Gate G6:** base set + `check:seo-quality --profile=G6` 0 errors including the new data-study page. K signs off that every pitch claim is traceable.

★ **Owner** executes the outreach.

---

### G7 — Measurement loop (spec Phase 7) — A + CO

- `scripts/audit-live-seo.mjs --compare <old.json> <new.json>` prints a diff of regressions (status, canonical, titles, words, links, schema).
- `.local-seo/reports/TEMPLATE.md`: the KPI report from spec §7 (indexed ratio, clicks/CTR by template, keyword-map positions, organic leads, referring domains, CWV, gate status).
- **Optional:** suggest the owner set up `/schedule` for a monthly crawl + report reminder.
- **Gate G7:** the compare mode correctly flags an injected regression in a fixture (self-test), and the report template is populated once from the local crawl.

---

### GF — Final release-candidate gate ★

1. Fresh `npm ci` → base set → `check:seo-quality --profile=GF` → `npm run measure:seo-release` (5 runs).
2. V does a full fresh-context review against **spec Appendix A** (Definition of Done). Each checkbox is DONE, or BLOCKED-OWNER with what's missing.
3. Q does a full visual pass: every page type plus the 5 highest-value pages at 390, 768 and 1440.
4. CO writes `SEO-IMPLEMENTATION-STATUS.md`: every gate report linked, before/after metrics (spec §0 table, filled), open owner items, and the deploy-readiness checklist (Brotli ops step, redirects, rollback tag).
5. ★ **Owner decides on deployment** (out of scope for this plan; the existing VPS release process applies).

---

## 7. Run order & parallelism

```mermaid
flowchart TD
  G0["G0 Setup and baseline"] --> A1["A quality gate tooling"]
  G0 --> E1["E evidence packs (parallel)"]
  A1 --> P1["B, C, D parallel workstreams"]
  P1 --> G1["G1 gate + owner review"]
  G1 --> MAP["Redirect map approval"]
  MAP --> F2["F split, merge, redirects"]
  F2 --> G2["G2 gate"]
  E1 --> W0["W0 content model"]
  G2 --> W0
  W0 --> S3a["Stage 3a: W1-W3"]
  S3a --> S3b["Stage 3b: W4-W7"]
  S3b --> S3c["Stage 3c: W8-W12"]
  S3c --> G3["G3 gate + SME review"]
  G3 --> H4["H team, bylines, case studies"]
  H4 --> G4["G4 gate + owner inputs"]
  G4 --> G5["G5 CTR pass"]
  G5 --> G6["G6 off-page kit"]
  G6 --> G7["G7 measurement"]
  G7 --> GF["GF final gate + deploy decision"]
```

- **Max concurrency:** 4 engineers in G1, and 4–5 writers per Phase 3 stage, each followed by a K editor.
- **Phase 3 uses `run_workflow`:** one pipeline per writer (`brief → draft → K review → fix ≤ 2 → page check`), stages in sequence. The script aggregates rubric JSON and fails the stage if any page scores < 90 after 2 loops.

---

## 8. Subagent prompt template (CO fills one per agent)

```
ROLE: <role title>
GOAL: <one sentence>
SPEC: SEO-PERFECTION-SPEC-2026-12-01.md §<sections>; this plan §<sections>
YOU OWN (may edit): <exact file list>
DO NOT EDIT: everything else. Never touch data/crm.sqlite*, .env*, credentials, client folders (read-only).
CONTEXT FACTS: <line refs, current values, evidence pack paths>
TASKS: <numbered, from this plan>
SELF-CHECK BEFORE REPORTING: <commands + expected output>, port <31xx>, QA env vars set
DONE WHEN: <criteria copied from this plan>
NEVER: deploy, push, post externally, invent metrics/quotes/photos, add dependencies for a few lines
REPORT: files changed · commands + results · open issues · BLOCKED-OWNER items
```

**Verifier (V) prompt addition:**
"You did not write this code. Assume it is wrong until proven otherwise. Re-run every command yourself. Report PASS only if every criterion is met, with evidence for each."

---

## 9. Owner inputs (and what each blocks)

| Input | Blocks | Fallback if not provided |
|---|---|---|
| OK to `git init` (local, no remote) | G0 parallel worktrees | Sequential workstreams + `.backup` snapshots |
| GSC + Bing + Ahrefs exports for projektsvision.com | G2 entry | Owner may waive; the default map is used |
| Approval of the redirect map | G2 start | Phase 2 does not start |
| SME sign-off on rewritten pages | G3 exit | Pages stay `pending-sme` |
| Real team photos, credentials, LinkedIn URLs | G4 team-page completeness | Pages ship without photo/`sameAs` and are marked owner-pending |
| Client permission + metrics + quotes for AG Al Ghawali, Himalaya, ThinkOnTrip, Opulique | G4 publication of 4 case studies | Kept as unpublished drafts |
| Organization profile URLs (`sameAs`) | G4 schema completeness | Empty array, marked owner-pending |
| Price-range publication decision | Service/solution pricing sections | "How quotes work" without figures |
| CDN decision, Brotli rollout on the VPS | Post-GF deploy | Documented as a pending ops task |
| AI-crawler policy | robots.txt | Keep the current allow-all |

---

## 10. Definition of done for this plan

- All gates G0–G7 and GF are tagged, with CO + V reports in `.local-seo/gates/`.
- `check:seo-release` and `check:seo-quality --profile=GF` report 0 errors. The Lighthouse gates pass.
- Spec Appendix A is fully DONE apart from items explicitly marked BLOCKED-OWNER with a named input.
- Nothing has been deployed. The owner holds the deploy decision.

## 11. Risks specific to orchestration

- **Parallel edit conflicts.** Mitigated by the ownership matrix (§5), F's file split before Phase 3, and CO-only merges.
- **AI-written content drifting from the facts.** Mitigated by evidence packs, K fact-checks per page, and V tracing claims to the original source files.
- **Scaled-content risk recurring** (many pages rewritten by agents in one batch). Mitigated by Jaccard ≤ 0.20, per-page SERP briefs, the information-gain requirement, and SME sign-off before any deploy.
- **Performance regressions from rendering changes.** Lighthouse is compared at every gate against the previous gate's medians.
- **Client data exposure.** Client folders are read-only, credentials and `.env` are never read, and evidence packs hold figures only, never secrets or personal data.
- **Long-running work.** Each phase is resumable from its gate tag. The owner can use `/goal` for an unattended multi-phase run once G1 is approved.
