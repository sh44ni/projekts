# Positioning, Copy & Information Architecture Map

Source specification: [BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md](file:///a:/ZEESHAN/projekts/BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md) (§4.4.4, §5.1–§5.5)  
Status: `Wave 1 — Shared Catalog & IA Contract` (copy rollouts execute in Phases 3–4; `G1★` founder gates remain preserved)

---

## 1. Core Proposition & Discovery Buyer Goals (§0.1, §5.1, §5.3)

- **Primary Proposition (Preserved):** *"Grow your business. Simplify your work. Own your technology."*
- **Canonical Source of Truth:** `BUYER_GOALS` in [content/packages.ts](file:///a:/ZEESHAN/projekts/content/packages.ts), served via `getPublicCatalog()` in [lib/catalog-public.js](file:///a:/ZEESHAN/projekts/lib/catalog-public.js).

| Goal ID | Buyer Title | Primary Goal Summary | Primary Destination | Secondary Destination | CTA Label |
|---|---|---|---|---|---|
| `get-online` | Get online | Professional website development for small businesses that want to make a lasting first impression. | `/services/web-application-development` *(or `/services/business-website-development` if `G1★ #4` approved)* | `/pricing` | `Start online` |
| `grow-online` | Attract more customers | Our local SEO services and digital advertising help customers discover your business when they need you. | `/services/search-engine-optimization` | `/case-studies/glitz-and-glamour-studio` | `Explore growth` |
| `work-smarter` | Work smarter | From custom CRM development to business automation, we build systems that work the way your team does. | `/services/custom-software-development` | `/solutions` | `Simplify your work` |
| `own-more-spend-less` | Own more & spend less | Replace unnecessary subscriptions with custom business software that you own and control — while knowing exact ongoing hosting and third-party fees up front. | `/tools/custom-software-tco-calculator` | `/pricing` | `Compare ownership costs` |

---

## 2. Primary Copy Jargon Ban & Anti-Stuffing Rules (§5.1)

- **Primary Copy Jargon Ban:** Keep `architecture`, `RBAC`, `CRUD`, `CAPI`, `RAG`, `schema-checked`, `custody`, `stack`, `orchestration`, and `inspect builds` out of primary headlines, navigation, and buyer summaries. (Technical guides under `/blog/*` and lower progressive-disclosure engineering appendices retain accurate technical terminology.)
- **BANNED_PHRASES (`scripts/check-seo-quality.mjs`):** Never use `world-class`, `cutting-edge`, `seamless`, `robust`, `leverage`, `synergy`, `unlock`, `supercharge`, or unsubstantiated superlatives.
- **Anti-Stuffing Rule:** Never force exact-match keywords into button labels, navigation links, `alt` attributes (which must describe the visual subject), Probo chat replies, or case study headlines. Keep `metaDescription` (`140–155` chars) reader-focused.

---

## 3. Navigation & Footer Information Architecture (§5.2)

- **Desktop & Mobile Primary Nav (`5` destinations + differentiated CTA):**
  1. `Services` (`/services`) — accessible click/keyboard menu grouping the 10 capabilities under the 4 buyer goals (direct click navigates to `/services`; zero hover-only paths).
  2. `Solutions` (`/solutions`)
  3. `Our Work` (`/case-studies`)
  4. `Pricing` (`/pricing`)
  5. `Resources` — accessible disclosure linking `Guides` (`/blog`) and `Tools & Calculators` (`/tools`) (or compact direct links in mobile drawer; never orphan `/blog` or `/tools`).
  6. Primary CTA: **`Let's talk`** (`#contact` on `/`, `/contact` on subpages).
  7. `About` (`/about`) — linked in mobile drawer and `SiteFooter.jsx` Company column (or compact nav item if header width permits without wrapping at `1024px`).
- **Footer Columns (`SiteFooter.jsx`):** `Services`, `Solutions`, `Our Work`, `Pricing`, `Resources`, `Company / About`, `Contact`, `Legal` (`/privacy`, `/terms`).

---

## 4. Buyer-Facing Label Mapping for All 10 Existing Service Routes (§5.3)

All 10 `/services/[slug]` routes remain HTTP `200` and indexable. Defined in `CATALOG_SERVICES` ([content/packages.ts](file:///a:/ZEESHAN/projekts/content/packages.ts)):

| Slug | Buyer-Facing Title | Specialist Title | Primary Goals | `G0.5` Cluster ID |
|---|---|---|---|---|
| `custom-software-development` | Custom business systems & CRM | Custom software development | `work-smarter`, `own-more-spend-less` | `custom-software` |
| `web-application-development` | Online platforms & customer portals | Web application development | `get-online`, `work-smarter` | `custom-web-dev` |
| `mobile-app-development` | Apps for your customers & team | Mobile app development | `work-smarter`, `grow-online` | `mobile-apps` |
| `mvp-development` | Launch your business idea | MVP development for startups | `get-online`, `work-smarter` | `mvp-startups` |
| `ai-automation` | AI assistants & workflow automation | AI automation | `work-smarter` | `ai-automation` |
| `product-design` | Digital design & customer experience | Product design (UI/UX) | `get-online`, `grow-online` | `ux-design-wallet` |
| `search-engine-optimization` | Get found on Google (SEO) | Small business & local SEO services | `grow-online` | `seo-local-seo` |
| `paid-advertising` | Google & social media advertising | Paid Advertising — Google & Meta Ads | `grow-online` | `paid-advertising-ppc` |
| `apple-google-wallet-development` | Digital loyalty & membership cards | Apple & Google Wallet development | `own-more-spend-less`, `grow-online` | `ux-design-wallet` |
| `nextjs-seo-audit` | Fix your website's search performance | Next.js SEO audit & technical SEO | `grow-online` | `technical-nextjs-seo` |

---

## 5. Surgical Before/After Copy Diff Table (`v1.0` / Live Baseline → `v1.1` Target, §5.1.1)

| Surface | Before (`2026-12-02` Live / `v1.0` Draft) | Proposed `v1.1` Surgical Edit | Gate / Status |
|---|---|---|---|
| `/` Hero Subhead & `<title>` | Live `<title>`: `Custom Software Development & AI Automation Company` | `<title>` (`#11★`): `Custom Software, Websites & Local SEO \| Projekts Vision` (`55ch / 522px`). H1 preserved (`Grow your business. Simplify your work. Own your technology.` — `#3★`). Subhead: *"We help businesses attract more customers with professional websites, local SEO services and custom business software built around the way they work."* | `G1★ #11`, `G2★ #3` |
| `/services/custom-software-development` | Live H1: `Custom software development`; `<title>`: `Custom Software Development Company \| Projekts Vision` | `<title>`: `Custom Business Software Development \| Projekts Vision` (`54ch / 515px`). H1: `Custom business software that works the way you do.` Lead + small-business & CRM integration H2s. | `Proposed (G0.5/G1)` |
| `/services/web-application-development` | Live H1: `Web application development services`; `<title>`: `Web Application Development Services — Next.js & SQL` | `<title>`: `Custom Web & Web App Development Services \| Projekts` (`52ch / 520px`). H1: `Online platforms and custom web application development`. | `Proposed (G0.5/G1)` |
| `/services/business-website-development` | *(Provisional — does not exist)* | `<title>`: `Small Business Website Development \| Projekts Vision` (`52ch / 490px`). H1: `Professional website development for small businesses.` | `BLOCKED-OWNER (#4)` |
| `/services/search-engine-optimization` | Live H1: `Technical SEO services shipped in your codebase`; `<title>`: `Technical SEO Services — Code Fixes, Schema & GSC` | `<title>` (`#11★`): `Small Business & Local SEO Services \| Projekts Vision` (`53ch / 494px`). H1: `Local and small business SEO services.` Keep codebase/schema fixes in lower H2s. | `BLOCKED-OWNER (#11)` |
| `/services/nextjs-seo-audit` | Live H1: `Next.js SEO audit and code implementation`; `<title>`: `Next.js SEO Audit — App Router, SSR & Canonical Fixes` | `<title>`: `Next.js SEO Audit & Technical SEO Agency \| Projekts Vision` (`58ch / 542px`). Preserve H1; weave `technical SEO agency` into supporting intro. | `Proposed (G0.5/G1)` |
| `/services/mobile-app-development` | Live `<title>`: `Mobile App Development Services — iOS, Android & Expo` | `<title>`: `Custom Mobile App Development Services \| Projekts Vision` (`56ch / 532px`). H1: `Custom mobile app development for customers and teams`. | `Proposed (G0.5/G1)` |
| `/services/paid-advertising` | Live `<title>`: `Paid Advertising Services — Google, Meta & Server CAPI` | `<title>`: `PPC Management Services — Google & Meta \| Projekts Vision` (`57ch / 561px`). H1: `Google and Meta paid advertising management (PPC)`. | `Proposed (G0.5/G1)` |
| `/services/mvp-development` | Live `<title>`: `MVP Development for Startups — 6-Week Fixed Quotes` | `<title>`: `MVP & Startup Software Development \| Projekts Vision` (`52ch / 495px`). Preserve ~6-week fixed-scope lead; add `bespoke MVP development` naturally. | `Proposed (G0.5/G1)` |
| `/services/ai-automation` | Live `<title>`: `AI Workflow Automation Services — Human Guardrails` | `<title>`: `Business & AI Workflow Automation Services \| Projekts` (`53ch / 497px`). H1: `AI assistants and business workflow automation`. | `Needs G0.5 Vol Check` |
| Custom CRM Surface | Spread across `/services/custom-software-development` & `/solutions/spreadsheet-to-custom-crm` | Default: H2 `"Custom CRM development built around your business"` on `/solutions/spreadsheet-to-custom-crm`. Conditional `#12★`: `/solutions/custom-crm-development` (`53ch / 533px`). | `BLOCKED-OWNER (#12)` |

---

## 6. Route Decision Register Summary (§4.4.4 & [00b-keyword-url-matrix.json](file:///a:/ZEESHAN/projekts/docs/transformation/00b-keyword-url-matrix.json))

- **Preserve:** All `21` `/blog/*` guides, `4` `/about/team/*` pages, `2` `/tools/*` URLs (UI upgraded in place), `2` legal `noindex` pages (`/privacy`, `/terms`), and `4` `404` `published: false` case study drafts.
- **Improve Copy / Progressive Disclosure:** `/`, `/about`, `/services`, `/solutions`, `/pricing`, `/contact`, `/case-studies`, `3` published case studies (`glitz`, `rise-up`, `telal`), existing `/services/*`, and `13` `/solutions/*` blueprints.
- **Merge Candidates (R1 Safe Defaults):**
  - *Small Business Software* → merged into `/services/custom-software-development`.
  - *Local SEO + Small Business SEO* → unified on `/services/search-engine-optimization` (`#11★`).
  - *Custom CRM Development* → merged across `/services/custom-software-development` + `/solutions/spreadsheet-to-custom-crm` (unless `#12★` approves dedicated blueprint).
- **Provisional New Routes (`G1★` Gated):** See [provisional-routes/README.md](file:///a:/ZEESHAN/projekts/docs/transformation/provisional-routes/README.md).
- **Deferred Post-R1 (`R1.5 / R3`):** `/alternatives/[slug]` 2–3 page pilot (`#13★`).
