# Projekts Vision — SEO Perfection Spec (v1 · 1 Dec 2026)

> Scope: projektsvision.com (Next.js 16 App Router, content in `content/*.ts`, SEO helpers in `lib/seo.js`).
> Source: live crawl audit of all 86 sitemap URLs on 1 Dec 2026, plus a source-code review.
> Owner roles: **Eng** (code), **Content** (writers), **SME** (Zeeshan / Umar / Bilal review), **Growth** (off-page).

---

## 0. What "100% perfect" means here

Nobody can guarantee rankings. So "100%" means **every factor we control meets a measurable gate**:

1. `npm run check:seo-release` **and** the new `npm run check:seo-quality` (Phase 1.12) pass with **0 errors** on every release.
2. Every indexable page scores **≥ 90/100** on the content rubric (Phase 3.7).
3. Lighthouse (mobile, 5-run median, every template): **SEO 100, Accessibility 100, Best Practices 100, Performance ≥ 90**.
4. Field Core Web Vitals (CrUX / Search Console) pass at p75: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**.
5. Off-page and CTR KPIs are tracked monthly against the targets in Phases 5–7.

### Baseline → target

| Metric | Now (1 Dec 2026) | Target |
|---|---|---|
| Indexable URLs | 86 | ~66, all substantive (Phase 2) |
| Generated template guides (`buildGuide()`) | 34 (≈300-word bodies, "1 min read") | 0. Survivors are rewritten by hand |
| Hand-written flagship guides | 16 | 21 |
| Page pairs with >15% shared 5-grams | 182 | ≤ 5. **None above 20%** |
| Titles > 60 chars | ~45 | 0 |
| Meta descriptions > 160 chars | 14 (all Solutions) | 0 |
| Article schema `author` = Person | 0 / 51 | 100% |
| Homepage text inside streamed `<div hidden id="S:…">` | 39% | 0% |
| `/contact` text inside streamed hidden divs | 22% | 0% |
| Unique sitemap `lastmod` values | 1 (`2026-11-30` everywhere) | Real per-page dates |
| Template H2s per generated guide | 4 of 8 | 0 |
| Generic anchors ("Explore service", "Read article") | ~200 | 0 |
| Unique `og:image` | 12 across 86 pages | 1 per indexable page |
| Flesch Reading Ease (median) | 28 (`/about` = −1) | ≥ 45 commercial, ≥ 40 technical |
| Avg words / sentence (services, flagship) | 25–30 | ≤ 20 |
| Indexable pages with ≥ 1 real content image | ~35% | 100% |
| Inline `<style>` on service pages | 24 KB × 6 pages | 0 |
| Global CSS (decoded) | 131 KB | ≤ 80 KB |
| HTML compression | gzip only | Brotli + gzip fallback |
| Detailed case studies | 1 | 7 |
| Author / team pages | 0 | 4 |
| Organization `sameAs` | 0 | ≥ 5 real profiles |
| Referring domains | unknown | Baseline in Phase 0, then +30 relevant RDs in 6 months |

### Phase map

```mermaid
flowchart LR
  P0["P0 Baseline and instrumentation (week 1)"] --> P1["P1 Technical and HTML perfection (weeks 1-2)"]
  P0 --> P2["P2 Architecture and consolidation (weeks 2-3)"]
  P1 --> P3["P3 Content engineering (weeks 3-8)"]
  P2 --> P3
  P2 --> P4["P4 E-E-A-T and trust (weeks 3-6)"]
  P3 --> P5["P5 SERP CTR engineering (weeks 4-6)"]
  P4 --> P6["P6 Off-page authority (week 4 onward)"]
  P5 --> P7["P7 Measurement loop (ongoing)"]
  P6 --> P7
```

---

## Phase 0 — Baseline & instrumentation (week 1)

**Goal:** record where we start, so every later change can be measured and nothing valuable is deleted blindly.

| # | Task | Detail | Output |
|---|---|---|---|
| 0.1 | Google Search Console | Verify a **Domain** property (DNS) and submit `/sitemap.xml`. Export Performance (pages × queries, max date range), the Page indexing report and Links. | `.local-seo/baseline-2026-12/gsc-*.csv` |
| 0.2 | Bing Webmaster Tools | Import from GSC and submit the sitemap. Enable IndexNow: key file in `public/`, then ping changed URLs on deploy. | Verified property |
| 0.3 | Reusable live crawler | Commit the audit crawl as `scripts/audit-live-seo.mjs`. Per URL it records: status, title/desc length, H1 count, canonical, main-content words, text/HTML ratio, RSC %, hidden-stream %, H2 list, generic anchors, inbound internal links, images (alt, dims, format), og:image, JSON-LD types, Flesch score, and pairwise 5-gram Jaccard. | `.local-seo/crawl-YYYY-MM-DD.json` |
| 0.4 | Backlink baseline | Ahrefs Webmaster Tools (free for verified owners) or Semrush. Record referring domains, top linked pages and anchor mix. | `.local-seo/baseline-2026-12/links.csv` |
| 0.5 | Keyword map | For every URL that survives Phase 2, record primary query, 3–8 secondary queries, intent, current GSC impressions/clicks/position, and the top-3 competing URLs. | `.local-seo/keyword-map.json` (not shipped) |
| 0.6 | Conversion tracking | Confirm `lib/analytics.js` records `contact_submit` with the **landing page and referrer**, plus primary CTA clicks. Add only what is missing. | Organic → lead attribution |

**Exit criteria:** baseline files exist, and every URL in Phase 2's map has its impressions and backlink count recorded.

---

## Phase 1 — Technical & HTML perfection (weeks 1–2, Eng)

### 1.1 Render all content in document order (P0 bug)

- **Problem:** on `/` and `/contact`, Services, Process, Audiences, FAQ and Contact sections are streamed as `<div hidden id="S:n">` blocks **after `</main>`**, and inline JS moves them into place later. Google renders the JS and recovers. Non-rendering crawlers (GPTBot, ClaudeBot, PerplexityBot, most SEO tools) see 39% of the homepage as hidden text outside the main content, including the FAQ that the FAQPage schema describes.
- **Where:** the `<Suspense>` wrappers in `app/page.jsx` (≈ lines 340–366) and the equivalent on `app/contact/page.jsx`. The likely trigger is `dynamic(…, { ssr: false })` in `components/sections/ServicesSection.jsx:12`. In the App Router this bails out to client rendering at the nearest Suspense boundary.
- **Fix:**
  - Remove the page-level `<Suspense>` wrappers.
  - Wrap **only** the client-only visual (`ServiceVisualPreview`) in its own small `<Suspense>` inside `ServicesSection`, with a fixed-size fallback so there is no CLS.
  - Do the same for anything else that suspends.
- **Acceptance:**
  - Raw HTML of `/` and `/contact` contains **zero** `<div hidden id="S:`.
  - Every H2 and every FAQ answer appears before `</main>`.
  - Lighthouse mobile performance on `/` is no more than 3 points below the pre-change median.

### 1.2 Semantic structure & heading hygiene

- **Rule:** every H2 must be **topical**: it contains a term from the page's keyword set. The only non-topical H2s allowed are "Frequently asked questions" and "Sources".
- **Demote these boilerplate H2s** to `<aside aria-label="…">` with a styled `<p>` (or to H3 inside an aside):
  - `app/blog/[slug]/page.jsx`: "Related capability & shipped proof" (≈ l.397), "Continue reading" (≈ l.438), "Ready to put this into production?" (≈ l.467).
  - Guide body (`content/guide-builder.ts`, until it is retired in Phase 2): "Checks before relying on the workflow", "Primary references" → "Sources".
  - `app/services/[slug]/page.jsx`: related-capabilities, service-pricing, service-after-contact and service-cta headings (≈ l.692, 747, 762, 780).
  - `app/case-studies/[slug]/page.jsx`: cs-next and cs-cta headings (≈ l.569, 612). Untitled H2s at ≈ l.170, 511, 524 must get topical text or be demoted.
  - `app/solutions/[slug]/page.jsx`: "Relevant work and practical next steps", "Engineering references".
- Keep what already works: one `<main>`, one H1, no skipped levels, `<article>` around primary content on posts and case studies, `<nav aria-label="Breadcrumb">`, and `<time datetime>` for dates.
- **Acceptance:** `check:seo-quality` finds no blocked H2 phrase (Appendix C) and at most 2 allowlisted non-topical H2s per page.

### 1.3 Text-to-HTML & payload budgets

Text-to-HTML ratio is **not** a Google ranking factor. We budget it because the bytes affect crawl efficiency and Core Web Vitals, and because main content should dominate each page. About 52–65% of every page today is the Next.js RSC (flight) payload. That is inherent to the App Router, but it grows with client-component props.

| Template | HTML gzipped | Visible text ÷ HTML, excluding RSC | Main content ÷ all visible text | RSC share of HTML |
|---|---|---|---|---|
| Guide / case study | ≤ 30 KB | ≥ 30% | ≥ 70% | ≤ 60% |
| Service / solution | ≤ 40 KB | ≥ 25% | ≥ 65% | ≤ 60% |
| Home / hubs | ≤ 40 KB | ≥ 20% | ≥ 60% | ≤ 60% |

How to get there:

1. **Keep client components small (leaf islands).**
   - `ServicesSection`, `ProcessSection`, `AudiencesSection` and `FaqSection` are all `'use client'`. Render their static text in server components and keep only the interactive part client-side.
   - Pass client components only the fields they render, never whole content objects or arrays.
   - Rebuild `FaqSection` as a server component with native `<details>/<summary>`. It then needs no JS, its content is always in the HTML, and it is accessible by default.
2. **Inline SVG:** the homepage carries 9.9 KB of inline SVG. Move repeated decorative icons into one sprite (`<use href>`) or CSS backgrounds.
3. **Inline `style=""`:** there are ~3,900 across the site (~45 per page). Move static styles into CSS classes. Inline styles are allowed only for dynamic values set as CSS variables.

### 1.4 CSS & JavaScript

- **Inline CSS:** `components/cards/ServicePreviewCards.jsx:1099` renders `<style href="pv-mini-cards" precedence="default">`, which inlines 24 KB on 6 service pages. Move it into an imported stylesheet so it is cached once.
- **Global CSS:** reduce from 131 KB to ≤ 80 KB decoded.
  - Run Chrome Coverage on home, a service, a guide, a solution and a case study.
  - Delete dead selectors.
  - Move page-specific styles into route-level CSS imports.
  - Confirm `app/crm/crm.css` never ships to public pages.
- **JavaScript:** 584–738 KB decoded per page today, mostly the React/Next runtime. Budgets for guide pages: ≤ 550 KB decoded / ≤ 170 KB Brotli. The Probo chat and robot scene must load on idle or interaction only. Analytics stays deferred.
- **Gate:** the Lighthouse targets in §0, plus no long task > 50 ms during the first 3 s on a guide page (mid-tier mobile profile).

### 1.5 Server & delivery

- **Brotli:** enable it in nginx (`ngx_brotli`, `brotli on; brotli_comp_level 5;` with the text MIME types), keeping gzip as the fallback. Verify `content-encoding: br` on HTML, JS and CSS. Add the change to `ops/VPS-RELEASE.md`.
- **TTFB:** `/`, `/about`, `/contact`, `/pricing` and `/services` measured 600–830 ms against ~200 ms elsewhere. Investigate (cache HIT path, server work per request). Target ≤ 300 ms at p75. *Decision for the owner:* put a CDN (e.g. Cloudflare) in front for global edge caching.
- **Icons:** add `app/apple-icon.png` (180×180) and `app/manifest.js` using Next file conventions. Both 404 today.
- Optional: remove the `Host:` line from robots.txt. It is Yandex-only and harmless.

### 1.6 Metadata rules

- **Titles** (`buildMetadata`, `lib/seo.js` ≈ l.30):
  - Append ` | Projekts Vision` only if the result is ≤ 60 characters. Otherwise ship the bare title.
  - The primary keyword goes in the first 40 characters.
  - Use Title Case on every template; today the generated pages use sentence case.
- **Descriptions:** 120–155 characters, written by hand. No automatic `slice()` with "…" as `guide-builder.ts` does now. Formula: *problem/intent + concrete proof or differentiator + action verb*.
- **OG for articles:** `og:type=article`, `article:published_time`, `article:modified_time` and `article:author` (link to the team page).
- **Acceptance:** `check:seo-quality` errors on any title > 60, any description outside 110–160, or any duplicate.

### 1.7 Structured data (one connected `@id` graph)

- **Article author bug:** `buildArticleSchema` (`lib/seo.js:210`) reads `post.author`, but posts set `editorId`, so the author is always the Organization. Resolve `post.author ?? post.editorId` into a **Person**:
  `{ "@type": "Person", "@id": "https://projektsvision.com/about/team/{id}#person", "name", "jobTitle", "url", "image", "sameAs": [...], "worksFor": { "@id": "https://projektsvision.com/#organization" } }`.
  Add `reviewedBy` where it applies (use `WebPage.reviewedBy` on service pages).
- **Organization** (`buildOrganizationSchema`):
  - Add `sameAs` (LinkedIn company, Clutch, GitHub, Crunchbase, YouTube — real URLs only).
  - Add `logo` as a 512×512 PNG `ImageObject` (keep the SVG for UI).
  - Add a `PostalAddress` per real, publishable office, and `contactPoint.telephone` if one exists.
- **Article:** `image` must be page-specific and ≥ 1200 px wide (from 1.10). `dateModified` changes only on material edits.
- **Service:** `provider` → org `@id`, `serviceType`, `areaServed`. No `offers` unless prices are published.
- **Tools:** add a `WebApplication` builder (`applicationCategory: "BusinessApplication"`, `operatingSystem: "Any"`, `offers.price: 0`) to `app/tools/[slug]/page.jsx`.
- **Hubs:** add `BreadcrumbList` to `/solutions` and `/tools`.
- **Case studies:** Article with `about` (client Organization with `url`) and `mentions` (technologies).
- **FAQPage:** only where the FAQ is visible. Since Aug 2023 Google shows FAQ rich results only for authoritative government and health sites. Keep the markup for semantics and AI answers, but don't expect stars.
- **Never** mark up self-serving `Review` / `AggregateRating`. It is ineligible and risks a manual action.
- **Gate:** Rich Results Test and validator.schema.org show 0 errors on one URL per template.

### 1.8 Sitemap & indexing

- `content/sitemap.ts`:
  - Every sitemap entry MUST have `lastModified` (`<lastmod>`).
  - Every `<lastmod>` MUST be `<=` today's UTC date (`YYYY-MM-DD`) and `>=` the page's JSON-LD `datePublished` where known.
  - NEVER require `lastmod` dates to differ across pages.
  - Add `updatedAt` to case studies, tools and the static pages (a per-page constant you bump when the page is edited).
  - `updatedAt` changes only on material content edits, never on a rebuild.
- Add `images` to sitemap entries for case-study and guide screenshots (supported by Next's sitemap API).
- After each deploy, ping IndexNow with changed URLs and use GSC URL Inspection for new or merged pages.

### 1.9 Internal links & anchors

- **Replace generic anchors:**
  - `app/blog/[slug]/page.jsx` ≈ l.411 "Explore service" → `Explore {service.title}`.
  - ≈ l.454 "Read article": make the card **title** the link and remove the extra generic link.
  - `components/blog/BlogDirectory.jsx:89` and `app/services/[slug]/page.jsx:735`: same treatment.
- **Vary `/pricing` anchors.** It is linked 80 times as "pricing policy". Use context instead: "fixed project quotes", "monthly SEO and ads plans".
- **Link rules (enforced by `check:seo-quality`):**
  - Every indexable page has **≥ 5 contextual inbound links** from in-body content (not nav or footer). Fewer than 3 is an error.
  - Every guide links to its pillar, its service and its solution. Every pillar links to all of its children.
  - No internal link may point at a redirecting URL.
- **External links:** cite primary sources inline, at the claim (Apple PassKit docs, Google Wallet API docs, Google Search Central, OWASP). Add `rel="noopener"` on every `target="_blank"`.

### 1.10 Images & social cards

- **Every indexable page has ≥ 1 real content image:** a screenshot, diagram or chart.
  - Wrap it in `<figure>` + `<figcaption>`.
  - Alt text is descriptive (≤ 125 characters), not keyword-stuffed.
  - Use a slug filename and explicit `width`/`height`.
  - Serve WebP/AVIF.
  - The LCP image gets `fetchpriority="high"`; the rest load lazily.
- The decorative Probo fallback keeps `alt=""` and does not count as a content image.
- **Per-page OG images:**
  - Add `opengraph-image.jsx` (built-in `next/og` `ImageResponse`, no new dependency) to `blog/[slug]`, `services/[slug]`, `solutions/[slug]`, `case-studies/[slug]` and `tools/[slug]`.
  - Size 1200×630, with the title, page-type label and brand mark.
  - Stop defaulting to `/probo-poster.png` on those routes.

### 1.11 AI / answer-engine readiness

- All content must be in raw HTML in reading order (1.1 covers this). All key facts belong in text, not only in images or canvas.
- robots.txt allows all crawlers today. *Owner decision:* stay open to `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot` and `Google-Extended` (recommended for referral visibility).
- `llms.txt`: skip. There is no proven effect.

### 1.12 Automated quality gate — `scripts/check-seo-quality.mjs`

Runs against the local preview, the same way as `scripts/check-seo-release.mjs` (localhost only), using `SEO-SINGLE-LAUNCH-MANIFEST.json`. Add `"check:seo-quality"` to `package.json` and make it a release step.

**Errors (block release):**
- Title > 60 characters, or duplicated. Description outside 110–160, or duplicated.
- H1 count ≠ 1. Canonical is not self-referencing. JSON-LD fails to parse.
- Any `<div hidden id="S:` present.
- A blocked H2 phrase (Appendix C), or more than 2 non-topical H2s.
- Main-content words below the template minimum (Phase 3.2).
- Any pair of indexable pages with 5-gram Jaccard > 0.20 (main content only).
- An `<img>` missing `width`/`height`. A content image with empty alt.
- Generic anchor text (Appendix C).
- Inbound contextual links < 3. Any internal link to a redirecting URL.
- Duplicate `og:image` across indexable pages.
- Article `author` is not a Person, or the required properties per schema type are missing.
- Any sitemap entry missing `<lastmod>`, any `<lastmod>` after today's UTC date (`YYYY-MM-DD`) or before the page's JSON-LD `datePublished` (where known), or any non-200 URL in the sitemap (never require `lastmod` dates to differ across pages).
- HTML gzipped size or text/HTML ratio over the §1.3 budget.

**Warnings:** Flesch below target, average sentence > 20 words, banned-phrase hits (Appendix C), pages without an `evidence` entry.

**Phase 1 exit:** `check:seo-release` and `check:seo-quality` both report 0 errors. Lighthouse gates pass. Production is re-verified with `scripts/audit-live-seo.mjs`.

---

## Phase 2 — Architecture & consolidation (weeks 2–3, Eng + Content + SME)

### 2.1 Principles

1. **One URL per search intent.** Commercial intent goes to a service or solution page. Informational intent goes to a guide.
2. **Merge before noindex, noindex before delete.** Every merge is a 301 to the survivor, and its useful content moves to the survivor.
3. **The survivor keeps its existing URL.** Never rename surviving URLs.
4. **Data overrides defaults.** Any source URL with **≥ 100 impressions in 90 days or ≥ 1 external backlink** (Phase 0) is re-reviewed before merging.

### 2.2 Target architecture

```mermaid
flowchart TD
  H["Home"] --> S["Services hub (10)"]
  H --> SO["Solutions hub (13)"]
  H --> G["Guides hub (21, clustered)"]
  H --> C["Case studies hub (7)"]
  H --> T["Tools (2)"]
  H --> A["About and team (4 people)"]
  S --> SO
  SO --> C
  G --> S
  G --> SO
  C --> S
  A --> G
```

### 2.3 Consolidation map (default — confirm with Phase 0 data)

**Real clients exist for every vertical** (`content/portfolio.ts`): Glitz & Glamour (salon), Rise Up Roofing (roofing, CA), Telal Al-Bidaya (property ERP, Oman), AG Al Ghawali (staffing, Muscat), Himalaya Security (security, Pakistan), ThinkOnTrip (travel & visa, Oman), Opulique (e-commerce CRM, Oman). Each vertical solution page becomes a real commercial page backed by its own client proof.

**A. Wallet & loyalty cluster**

| Source URL (`/blog/…`) | Action | Survivor |
|---|---|---|
| `apple-google-wallet-loyalty-cards-for-business` | **Pillar**: keep and expand | — |
| `wallet-loyalty-measurement-retention` | Merge + 301 | Pillar above |
| `apple-wallet-vs-google-wallet-loyalty-implementation` | **Keep**: becomes the technical deep-dive, with code | — |
| `google-wallet-loyalty-class-object-architecture` | Merge + 301 | `apple-wallet-vs-google-wallet-loyalty-implementation` |
| `apple-wallet-pass-updates-certificates` | Merge + 301 | `apple-wallet-vs-google-wallet-loyalty-implementation` |
| `wallet-passes-vs-loyalty-app` | **Keep** and deepen | — |
| `mobile-companion-app-vs-wallet-only-launch` | Merge + 301 | `wallet-passes-vs-loyalty-app` |
| `automatic-loyalty-stamps-after-appointment-completion` | **Keep**: stamping + redemption engineering | — |
| `loyalty-redemption-duplicate-event-prevention` | Merge + 301 | `automatic-loyalty-stamps-after-appointment-completion` |
| `wallet-loyalty-system-development-cost` | Merge + 301 | `/services/apple-google-wallet-development` (cost section) |

**B. Booking & AI cluster**

| Source | Action | Survivor |
|---|---|---|
| `/blog/ai-chatbot-for-bookings-lead-qualification-build-vs-buy` | **Pillar**: keep | — |
| `/blog/booking-chatbot-human-takeover-workflow` | Merge + 301 | AI chatbot pillar |
| `/blog/booking-chatbot-privacy-retention-design` | Merge + 301 | AI chatbot pillar |
| `/blog/ai-appointment-booking-calendar-integrations` | Merge + 301 | AI chatbot pillar |
| `/blog/booking-double-booking-prevention` | Merge + 301 | `/solutions/custom-booking-platform` |
| `/blog/booking-platform-development-cost` | Merge + 301 | `/solutions/custom-booking-platform` |
| `/blog/booking-software-ownership-total-cost` | Merge + 301 | `/solutions/custom-booking-platform` |
| `/solutions/ai-appointment-booking` | Merge + 301 | `/solutions/custom-booking-platform` |
| `/blog/ai-lead-qualification-rules-staff-review` | Merge + 301 | `/solutions/crm-lead-qualification-automation` |
| `/solutions/salon-loyalty-software` | **Upgrade to flagship niche landing page** (Glitz proof) | — |

**C. Vertical solutions (each guide twin merges into its solution page)**

| Guide (`/blog/…`) → 301 | Survivor solution | Real proof to add |
|---|---|---|
| `roofing-crm-requirements-inspection-to-estimate` | `/solutions/roofing-construction-crm` | Rise Up Roofing |
| `property-erp-lease-billing-maintenance-requirements` | `/solutions/property-management-erp` | Telal Al-Bidaya |
| `recruitment-portal-candidate-placement-workflow` | `/solutions/recruitment-agency-portal` | AG Al Ghawali |
| `travel-agency-document-approval-workflow` | `/solutions/travel-document-workflow` | ThinkOnTrip |
| `security-workforce-dispatch-crm-workflow` | `/solutions/security-workforce-dispatch` | Himalaya Security |
| `bilingual-contract-signing-workflow` | `/solutions/bilingual-contract-signing` | Glitz (EN/ES contract wizard) |
| `ecommerce-order-management-integration-planning` | `/solutions/ecommerce-order-management` | Opulique |
| `customer-portal-requirements-permissions-documents`, `customer-portal-integration-cost-phases` | `/solutions/customer-self-service-portal` | Best-fit client |
| `spreadsheet-to-crm-migration-checklist`, `custom-crm-reporting-audit-trail-requirements` | `/solutions/spreadsheet-to-custom-crm` | Rise Up / Telal |
| `shared-web-mobile-backend-architecture` | `/solutions/web-mobile-shared-backend` | Glitz (web + Expo app) |

**D. SEO / Next.js cluster**

| Source (`/blog/…`) | Action | Survivor |
|---|---|---|
| `check-nextjs-page-indexability` | **Keep**: becomes "Next.js SEO troubleshooting" deep-dive | — |
| `nextjs-canonical-sitemap-troubleshooting` | Merge + 301 | `check-nextjs-page-indexability` |
| `nextjs-rendering-search-troubleshooting-example` | Merge + 301 | `check-nextjs-page-indexability` |
| `website-migration-url-preservation-checklist` | **Keep** and deepen to ≥ 1,500 words | — |

**E. Planning cluster**

| Source (`/blog/…`) | Action | Survivor |
|---|---|---|
| `saas-integration-vs-custom-replacement-example` | Merge + 301 | `/blog/custom-software-vs-off-the-shelf-saas-tco-guide` |
| `software-agency-case-study-evidence-checklist` | Merge + 301 | `/blog/how-to-choose-a-software-development-company-checklist` |

Any generated guide not listed above follows the same rule: merge into the closest pillar, solution or service.

**Resulting inventory:**

| Family | Pages |
|---|---|
| Core | 9 |
| Services | 10 |
| Solutions | 13 |
| Guides | 21 (16 flagship + 5 survivors) |
| Case studies | 7 |
| Tools | 2 |
| Team | 4 |
| **Total** | **≈ 66** |
| Permanent redirects | ≈ 30 |

### 2.4 Implementation

- **Redirects:** add the 301/308 permanent redirect map to `next.config.mjs` `redirects()` (`permanent: true`) after the www rule. Keep it forever. Each old URL must reach its final URL in **one hop**.
- **Code changes:**
  - Remove merged entries from `content/expanded-guides-*.ts` and `content/posts.ts`.
  - Rewrite survivors as hand-authored files in `content/posts/`.
  - Retire `content/guide-builder.ts` once nothing imports it. This also removes its regex categories and fixed reading times.
- **Release tooling:** update `SEO-SINGLE-LAUNCH-MANIFEST.json`, then add the redirect assertions and new negative routes to `scripts/check-seo-release.mjs`.
- **Internal links:** rewrite every internal link to the final URL. There must be zero links to redirecting URLs.
- **Case studies:** add the 6 new studies (Phase 4.3). Remove their `excluded-standalone` status only after each passes Blueprint E.
- **`/blog` hub:** group by cluster (Wallet loyalty, Booking & AI, Custom software planning, Mobile, SEO & Ads, Product design). Each group has a 120–250 word intro and lists its pillar first.
- **`/solutions` hub:** group by industry vs workflow.

**Exit criteria:**
- Every old URL returns a 301/308 permanent redirect in one hop to a 200.
- The sitemap lists only final URLs.
- `check:seo-release` and `check:seo-quality` report 0 errors.
- GSC "Page with redirect" grows by the expected count.

---

## Phase 3 — Content engineering (weeks 3–8, Content + SME)

### 3.1 Content model (`content/types.ts`)

Add the following to `BlogPost`, the solution type and the case-study type. Validate them at build time: throw on any missing required field for a published item.

| Field | Type | Required |
|---|---|---|
| `author` | leader id (`zeeshan-khan` …) | Yes |
| `reviewedBy` | leader id | Yes for services, solutions and pillars |
| `primaryKeyword` / `secondaryKeywords` | string / string[] | Yes |
| `searchIntent` | `'informational' \| 'commercial' \| 'transactional'` | Yes |
| `publishedAt`, `updatedAt`, `lastReviewedAt` | ISO date | Yes |
| `sources` | `{ label, url, claim }[]` | ≥ 2 for guides |
| `evidence` | `{ type: 'screenshot' \| 'metric' \| 'code' \| 'quote' \| 'diagram' \| 'data', ref, note }[]` | ≥ 2 per indexable page |
| `ogTitle` | string (may be punchier than the title) | No |

### 3.2 Page-type blueprints

| Type | Main-content words | Required elements |
|---|---|---|
| **A. Service** | 1,800–2,800 | H1 = primary keyword. Above the fold: who it's for, the outcome, one proof metric with a client logo, CTA. Then: pain points, what we build (screenshots), process & timeline, how pricing works (typical ranges if approved), ≥ 2 linked case studies with metrics, stack, alternatives / build-vs-buy table, 6–10 real buyer FAQs, author + reviewer, sources. `nextjs-seo-audit` (1,382) and `apple-google-wallet-development` (1,418) need expanding. |
| **B. Solution / vertical** | 1,200–2,000 | Real client mini-case (problem → build → result with numbers and a screenshot), workflow diagram, features mapped to industry pains, integrations, compliance and data notes, typical phases & timeline, 5–8 FAQs, CTA. Jaccard ≤ 0.20 against sibling solutions. No shared template sentences. |
| **C. Pillar guide** | 2,500–4,000 | 40–60 word answer box first, table of contents, an original framework or table, ≥ 3 original visuals, ≥ 1 real client example with numbers, FAQ, links to every child page, quarterly review. |
| **D. Deep-dive guide** | 1,500–2,500 | Step-by-step, real code/config, real error messages and edge cases, a diagram, sources from primary docs. |
| **E. Case study** | 1,500–3,000 | Client name, logo and written permission. Industry, location, dates, team. Challenge. Solution with ≥ 4 screenshots. Before/after metrics with source and date (e.g. a GSC screenshot). Named client quote. Stack. What we'd do next. CTA. |
| **F. Tool** | 800–1,500 around the tool | Methodology, assumptions, worked example, how to read the result, FAQ, `WebApplication` schema. The methodology must be readable without JS. |
| **G. Team page** | 150–400 | Real photo, bio, years of experience, credentials, projects led (linked), articles written (auto-listed), `sameAs`. |
| **H. Homepage** | 1,000–1,500 | Everything in raw HTML in order (Phase 1.1). Proof above the fold. Short sentences. |

### 3.3 Writing standards

1. **Answer first.** The first 1–2 sentences answer the query, in 40–60 words. This is the format featured snippets and AI Overviews quote.
2. **Information gain is mandatory.** Each page includes at least one thing the current top-10 results lack: original data, a real client number, real screenshots, code, an original framework, or an expert quote. Record it in `evidence`.
3. **Readability:**
   - Flesch ≥ 45 on commercial pages, ≥ 40 on technical ones.
   - Average sentence ≤ 20 words. Paragraphs ≤ 4 sentences.
   - Active voice; address the reader as "you".
4. **Specificity.** Use numbers with units, dates and sources. No unverifiable superlatives.
5. **Banned agency-speak** (Appendix C), e.g. "executive leadership international engineering command", "active corridors", "unified mandate", "zero junior handoffs", "across all of America".
6. **Mockup honesty.** Invented UI metrics ("99.98% uptime", "Order #4821 synced · 42ms") are either replaced with real sourced values or turned into number-free placeholders.
7. **Fictional examples** are allowed only as a supplement to a real example, never instead of one.
8. **Primary-source citations** for every factual claim about Apple, Google, Meta or legal topics, placed at the claim.
9. **Keyword placement:**
   - The primary keyword appears in the title, H1, first 100 words, at least one H2, the URL, the meta description and one image's alt text.
   - Use synonyms naturally. Density is not a target.
10. **Dates.** Show "Updated {date}" only after a material change.

### 3.4 Rewrite priority queue

1. Homepage + `/about`: trust and readability (`/about` currently scores −1).
2. 10 service pages: readability ≤ 20 words per sentence, proof blocks, FAQ quality.
3. Wallet / salon niche: `/solutions/salon-loyalty-software`, the Wallet pillar, the 3 Wallet deep-dives, `/services/apple-google-wallet-development`.
4. 13 solution pages with real client mini-cases (Blueprint B).
5. 16 flagship guides: add evidence, visuals and readability fixes; absorb merged content.
6. SEO cluster survivors (2) and tools (2).

### 3.5 Editorial workflow (per page)

`Brief (Appendix D) → SERP review of the top 10 (format, depth, gaps) → Draft → SME technical review (named reviewer) → Fact-check against sources → check:seo-quality → Publish → IndexNow + GSC Inspect → Review at 28 days`

### 3.6 Refresh cadence

| Page type | Review interval |
|---|---|
| Pillars | Quarterly |
| Services / solutions | Every 6 months |
| Other guides | Every 6–12 months |

**Decay trigger:** clicks down ≥ 30% (28 days vs the previous 28) or average position down ≥ 3 → refresh within 2 weeks.

### 3.7 Content scoring rubric (gate: ≥ 90/100)

| Criterion | Points |
|---|---|
| Search-intent match (format and depth match the SERP) | 15 |
| Answer-first summary | 10 |
| Information gain (original data, real example, code) | 20 |
| Evidence & visuals (real screenshots, diagrams) | 10 |
| E-E-A-T (named author + reviewer, sources, dates) | 10 |
| Readability (Flesch, sentence length, scannability) | 10 |
| Internal linking (pillar, service, solution, ≥ 5 inbound) | 10 |
| On-page SEO (title, description, H1, H2s, alt, schema) | 10 |
| Conversion (relevant CTA, proof near the CTA) | 5 |

---

## Phase 4 — E-E-A-T & trust (weeks 3–6, parallel with Phase 3)

1. **Team pages:** new route `app/about/team/[slug]/page.jsx` built from `LEADERSHIP_TEAM` (`content/portfolio.ts`).
   - Extend each profile with `photo`, `longBio`, `credentials[]`, `yearsExperience`, `sameAs[]` (LinkedIn etc.).
   - Each page auto-lists that person's articles and projects, and carries Person JSON-LD with the `@id` used in 1.7.
   - Link from `components/shared/AuthorByline.jsx` and `/about`.
   - Use **real photos** and LinkedIn profiles that link back to the site.
2. **Bylines everywhere:** "Written by X · Reviewed by Y · Updated {date}" on posts, services, solutions and case studies, each name linked to its team page.
3. **Six new case studies** (Blueprint E): Rise Up Roofing, Telal Al-Bidaya, AG Al Ghawali, Himalaya Security, ThinkOnTrip, Opulique.
   - Prerequisites: written client permission, metrics (GSC, leads, bookings, hours saved), screenshots and a named quote.
   - Link each from its vertical solution page and its service page.
4. **`/about` rewrite:**
   - Founding story, real offices (addresses if publishable), team, how we work, client logos with links.
   - An **editorial policy** section: how guides are researched, reviewed and updated, plus AI-assistance disclosure.
5. **Third-party proof:**
   - Clutch: ≥ 5 verified reviews in 6 months. Plus GoodFirms.
   - Google Business Profile reviews where a real staffed office exists.
   - On-site testimonials: name, role, company, photo, and a link to the original review.
6. **Entity consistency:** identical name, email and address everywhere. Organization `sameAs` lists every real profile. Crunchbase profile. The brand must be distinguishable from "ProjectVision" PM software (Phase 5.7).

---

## Phase 5 — SERP CTR & click engineering (weeks 4–6)

### 5.1 Title formulas (≤ 60 characters)

| Type | Formula | Example |
|---|---|---|
| Service | `{Primary Keyword} — {Differentiator}` | "Custom Software Development — Fixed Quotes, Your Code" |
| Solution | `{Industry} {Software Type} \| {Outcome}` | "Roofing CRM Software \| Inspection to Estimate" |
| Pillar / guide | `{Question or Topic}: {Specific Payoff}` | "Apple Wallet Loyalty Cards: Costs, Setup and Results" |
| Case study | `{Client}: {Result} with {Solution}` | "Glitz & Glamour: 10× Indexed Pages with Owned Booking" |
| Tool | `{Tool Name} (Free) — {What It Answers}` | "Custom Software TCO Calculator (Free) — 24-Month Cost" |

### 5.2 Description formula

`{Intent restated} + {proof/number} + {what you get on the page} + {verb}`, 140–155 characters.

### 5.3 Eligible SERP features

| Feature | How |
|---|---|
| Breadcrumbs | BreadcrumbList on every page |
| Article enhancements | Person author, page-specific image |
| Organization logo / knowledge panel | 1.7 + Phase 4.6 |
| Image results | Real content images from 1.10 |
| Video results | YouTube demos with `VideoObject` (Phase 6.8) |

FAQ rich results are not expected (see 1.7).

### 5.4 Snippet targeting

- 40–60 word definition paragraphs directly under question-style H2s.
- Real HTML `<table>` with `<th>` for comparisons.
- `<ol>` for procedures.

### 5.5 CTR testing loop

Each month:
1. In GSC, find queries ranking at positions 3–15 with CTR below the site's median for that position band.
2. Rewrite title and description on up to 10 pages per batch.
3. Compare 28 days before vs 28 days after. Keep the winners and log results in `.local-seo/ctr-tests.md`.

### 5.6 Social and referral CTR

- Per-page OG images (1.10) and punchier `ogTitle`.
- Validate with the LinkedIn Post Inspector and the X card preview.

### 5.7 Brand SERP

The query "Projekts Vision" should show, on page one: the site with sitelinks, LinkedIn, Clutch, GBP and YouTube. Monitor it monthly.

---

## Phase 6 — Off-page authority & clicks from outside (week 4 → ongoing, Growth)

| # | Workstream | Actions | Target (6 months) |
|---|---|---|---|
| 6.1 | Foundations | LinkedIn company page + 4 personal profiles. Clutch, GoodFirms, DesignRush, Sortlist, Crunchbase, GitHub org. GBP + Bing Places only for real staffed offices. P@SHA (Pakistan) and Oman chamber listings. Consistent NAP, all linking to the site. | All live in month 1 |
| 6.2 | Client credits | With consent, a small "Built by Projekts Vision" credit on the 7 client sites. It links to **that client's case study** with brand anchor text, not sitewide exact-match keywords. | 5–7 links |
| 6.3 | Linkable assets | (a) **Wallet loyalty benchmark**: anonymised Glitz data on pass installs, return visits and redemptions. Publish as a data study with charts, then pitch salon/beauty trade media and martech blogs. (b) **Open-source repo**: e.g. a Wallet stamp webhook example, or the Next.js SEO checker script. (c) **Embeddable calculators** (TCO, Wallet cost) with an embed snippet. (d) **Next.js SEO checklist** download. | 1 data study, 1 repo, 2 embeds |
| 6.4 | Expert sourcing / digital PR | Qwoted, Featured.com, Help a B2B Writer, Source of Sources. Zeeshan and Bilal answer ~3 relevant requests a week. | 3+ press mentions |
| 6.5 | Guest content & podcasts | 2 guest articles a month on relevant dev, martech or salon-business sites. Syndicate to DEV.to / Hashnode with `rel=canonical` to the original. Pitch Next.js, Expo and salon-software podcasts. | 8–10 placements |
| 6.6 | Community | Value-first answers on r/nextjs, r/SaaS, r/smallbusiness, Stack Overflow (PassKit / Google Wallet tags) and IndieHackers. Link only when it directly answers the question. | Steady referral traffic |
| 6.7 | Partnerships | Wallet/PassKit tool vendors, booking-platform integrators, agencies needing dev capacity: integration pages and co-marketing. | 2–3 partner links |
| 6.8 | Video | YouTube demos (Wallet stamp flow, AI booking concierge, CRM walkthroughs), embedded on the matching pages with `VideoObject`. | 6 videos |

**Never:** paid links, PBNs, mass link exchanges, or exact-match anchor campaigns (Google spam policies). Disavow only in response to a manual action.

**KPIs:**
- +30 relevant referring domains (DR ≥ 20).
- ≥ 5 Clutch reviews.
- ≥ 3 PR mentions.
- Referral sessions ≥ 10% of organic sessions.

---

## Phase 7 — Measurement & iteration (ongoing)

### KPIs

| KPI | Source | Target |
|---|---|---|
| Indexed ÷ submitted | GSC Page indexing | ≥ 95% |
| Impressions, clicks, CTR by template | GSC | MoM growth; CTR ≥ position-band median |
| Keyword-map positions | Rank tracker / GSC | Top 10 for ≥ 50% of niche (Wallet/salon/vertical) terms in 6 months |
| Organic leads | `contact_submit` with organic landing page | Tracked monthly; the true north |
| Referring domains | Ahrefs WMT | +5 per month |
| CWV pass rate | GSC Core Web Vitals | 100% of URLs "Good" |
| Quality gate | `check:seo-quality` | 0 errors every release |

### Cadence

| Interval | Activities |
|---|---|
| Weekly | GSC anomalies, new 404s/5xx, indexing drops, new backlinks |
| Monthly | `scripts/audit-live-seo.mjs` crawl diff, KPI report (`.local-seo/reports/YYYY-MM.md`), CTR test batch, decay refreshes |
| Quarterly | Pillar refresh, keyword-map re-plan, backlink audit, re-run this spec's baseline table |

---

## Appendix A — Definition of Done ("100%")

- [ ] `check:seo-release` and `check:seo-quality` report 0 errors.
- [ ] No streamed hidden content on any page; all text sits in `<main>` in reading order.
- [ ] Every title ≤ 60 characters and every description 110–160, all unique.
- [ ] Every H2 is topical (or is an allowlisted FAQ/Sources heading); no generic anchors.
- [ ] Every indexable page meets its blueprint word band and has ≥ 2 `evidence` items and ≥ 1 real image.
- [ ] No page pair above 0.20 Jaccard.
- [ ] Every article/case study has a Person author with a team page. Organization has `sameAs`. JSON-LD validates.
- [ ] Every sitemap entry carries a valid `lastmod` (`<=` today's UTC date `YYYY-MM-DD` and `>=` JSON-LD `datePublished` where known; never required to differ across pages) and only final URLs. All 301/308 permanent redirects resolve in one hop.
- [ ] Per-page OG images. Brotli on. Inline CSS removed. Global CSS ≤ 80 KB.
- [ ] Lighthouse gates pass on every template. Field CWV "Good".
- [ ] 7 case studies live with client permission. 4 team pages live.
- [ ] Every indexable page scores ≥ 90 on the content rubric.
- [ ] Off-page foundations (6.1) live. KPIs reporting monthly.

## Appendix B — File change index

| Phase | Files |
|---|---|
| 1.1 | `app/page.jsx`, `app/contact/page.jsx`, `components/sections/ServicesSection.jsx` (+ any suspending child) |
| 1.2 / 1.9 | `app/blog/[slug]/page.jsx`, `app/services/[slug]/page.jsx`, `app/case-studies/[slug]/page.jsx`, `app/solutions/[slug]/page.jsx`, `components/blog/BlogDirectory.jsx`, `content/guide-builder.ts` |
| 1.3 / 1.4 | `components/sections/*Section.jsx` (server/client split, `<details>` FAQ), `components/cards/ServicePreviewCards.jsx:1099`, `app/globals.css`, `app/growth.css` |
| 1.5 | nginx config + `ops/VPS-RELEASE.md`, new `app/apple-icon.png`, new `app/manifest.js` |
| 1.6 / 1.7 | `lib/seo.js` (`buildMetadata` title rule and article OG, `buildArticleSchema` Person author, `buildOrganizationSchema` sameAs/logo, new WebApplication builder), `app/tools/[slug]/page.jsx`, `app/solutions/page.jsx`, `app/tools/page.jsx` |
| 1.8 | `content/sitemap.ts`, `content/case-studies.ts`, `content/tools.ts` |
| 1.10 | new `opengraph-image.jsx` under `app/blog/[slug]`, `app/services/[slug]`, `app/solutions/[slug]`, `app/case-studies/[slug]`, `app/tools/[slug]` |
| 1.12 / 0.3 | new `scripts/check-seo-quality.mjs`, new `scripts/audit-live-seo.mjs`, `package.json` scripts |
| 2 | `next.config.mjs` (301 map), `content/posts.ts`, `content/expanded-guides-*.ts` (retire), `content/posts/*.ts`, `content/solutions.ts`, `SEO-SINGLE-LAUNCH-MANIFEST.json`, `scripts/check-seo-release.mjs`, `app/blog/page.jsx`, `app/solutions/page.jsx` |
| 3 | `content/types.ts` (model + build-time validation), all content files |
| 4 | new `app/about/team/[slug]/page.jsx`, `content/portfolio.ts`, `components/shared/AuthorByline.jsx`, `app/about/page.jsx`, `content/case-studies.ts` |

## Appendix C — Blocklists for `check:seo-quality`

- **Blocked H2 phrases:** "Continue reading", "Ready to put this into production?", "Related capability & shipped proof", "Checks before relying on the workflow", "Primary references", "Relevant work and practical next steps", "Engineering references", "An illustrative workflow", "Exceptions belong in the scope".
- **Generic anchors (error):** "explore service", "read article", "read more", "learn more", "click here", "explore", "view", "details", "inspect build".
- **Banned phrases (warning):** "executive leadership", "engineering command", "active corridors", "unified mandate", "zero junior handoffs", "across all of America", "engineered around", "world-class", "cutting-edge", "seamless", "robust", "leverage", "synergy", "in today's fast-paced", "unlock", "supercharge".

## Appendix D — Content brief template

```
URL (final):                     Page type (A–H):
Primary keyword:                 Secondary keywords:
Search intent:                   Target word band:
Top-10 SERP notes (format, avg depth, what they all miss):
Information gain we add (data / client example / code / visuals):
Evidence items (≥2) and where they come from:
Outline (H2s must be topical):
Internal links in (≥5 sources) / out (pillar, service, solution, case study):
Sources to cite (primary docs):
Author:            Reviewer:            Due:
Title (≤60):       Description (120–155):       OG title:
```

## Appendix E — Risks and dependencies

- **Consolidation dip.** Merging ~30 URLs can cause 2–6 weeks of ranking and impression volatility. 301s pass nearly all signals, so expect a net gain from fewer, stronger pages. Ship Phase 2 in one release, not piecemeal.
- **Removing Suspense** may shift homepage lab performance. Measure before and after (1.1 acceptance).
- **Case studies need written client permission** and real metrics. Without them, solution pages cannot reach Blueprint B.
- **Owner decisions:** CDN in front of nginx, whether to publish price ranges, AI-crawler policy, which offices qualify for GBP.
- **Team pages need real photos and LinkedIn URLs** from each person.
- **Off-page results lag 3–6 months.** Content and technical work only compound once authority grows.
- This spec does not guarantee rankings. It guarantees every controllable factor is at its best measurable level.
