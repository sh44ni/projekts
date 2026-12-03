# PRODUCT.md — Projekts Vision

## 1. Product & Company Truth

- **Brand:** Projekts Vision (`https://projektsvision.com`, `info@projektsvision.com`)
- **Founded:** 2021
- **Senior Leads:** Zeeshan Khan, Christian Lavalle, Umar Farooq, Bilal Ahmed (operating across the Americas, Oman, and Pakistan)
- **Core Proposition:** We help businesses get online, attract more customers, simplify daily operations, and own the digital systems they depend on — without hourly billing or unnecessary monthly software fees.

## 2. Four Discovery Buyer Goals (`content/packages.ts`)

1. **`get-online` — Get online**
   Professional website development for small businesses that want to make a lasting first impression.
2. **`grow-online` — Attract more customers**
   Local SEO services, technical search fixes, and Google & Meta advertising that help customers discover your business when they need you.
3. **`work-smarter` — Work smarter**
   Custom CRM development, customer portals, booking workflows, mobile apps, and human-reviewed AI workflow automation built around the way your team works.
4. **`own-more-spend-less` — Own more & spend less**
   Consolidate overlapping monthly subscriptions into custom business software you own and control, with transparent ongoing hosting and third-party costs disclosed up front.

## 3. Commercial Packages & Pricing Governance (`content/packages.ts` & `lib/catalog-public.js`)

All UI surfaces and Probo Advisor read exclusively from `getPublicCatalog()` in `lib/catalog-public.js`. Draft starting prices remain stripped (`startingPriceMinor: null`, `startingPriceFormatted: null`) unless both `pkg.approvalStatus === 'approved'` and `PACKAGES_PRICING_APPROVED === 'true'`.

| Package ID | Name | Kind | Draft Reference | Truthful Unapproved Display |
|---|---|---|---|---|
| `business-launch` | Business Launch | `project` | `$1,500` (draft) | Written fixed quote (starting price pending founder approval) |
| `business-growth` | Business Growth | `project` | `$3,500` (draft) | Written fixed quote (starting price pending founder approval) |
| `custom-business-solutions` | Custom Business Solutions | `custom` | `Custom quote` (approved) | Written fixed quote tailored to scope |
| `monthly-partnership` | Monthly Digital Partnership | `monthly` | `From $500/mo` (draft, optional) | Written fixed quote (starting price pending founder approval) |

**Ownership & Ongoing-Cost Honesty:**
- Clients receive 100% source code, design files, and database ownership upon final payment.
- Custom software never implies `$0` ongoing operating cost. Cloud hosting, domain registration, payment-processing transaction rates, AI/SMS/API token usage, paid media ad spend, and store accounts (such as `$99/yr` Apple Developer membership) remain separate and are stated clearly up front.

## 4. Verified Evidence & Claim Governance (`content/claims.ts`)

Every public metric and case study claim must resolve to an `approved-public` record in `content/claims.ts`:

- **Glitz & Glamour Studio (`glitz-and-glamour-studio`, San Marcos, CA):**
  - 266 organic clicks and 11,851 search impressions (`Sep 1 – Nov 29, 2026`, reported `Dec 1, 2026`, `+77.7%` impressions / `+6.8%` clicks vs prior 90d).
  - `64/69` submitted sitemap URLs indexed (`Dec 1, 2026`) vs `7/45` (`May 7, 2026`, after Nov 28 URL consolidation).
  - `80/80` indexable pages passed single-H1 verification (`Nov 12, 2026`).
  - `7-stage (29-step)` EN/ES contract wizard, Kitty 2.0 AI booking concierge with staff takeover, Expo mobile app, and owned Apple & Google Wallet loyalty passes removing prior monthly third-party loyalty SaaS fees (while hosting and `$99/yr` Apple Developer membership remain).
- **Rise Up Roofing & Construction (`rise-up-construction`, California):**
  - `24,081` impressions and `68` clicks (`Sep 5 – Oct 8, 2026`, exported `Oct 11, 2026`).
  - `81` canonical sitemap URLs including `32` California city hubs.
  - FastAPI/PostgreSQL 16 CRM with 15 pipeline stages, 53 granular RBAC permissions, and Proposal Studio QA (`13` scenarios, `103` Letter PDF pages).
  - **Prohibited:** Never publish any unverified `$16,000` private job/lead figure.
- **Telal Al-Bidaya (`telal-al-bidaya`, Muscat, Oman):**
  - EN/AR RTL property management ERP, `0.001 OMR` ledgers, `5%` Oman VAT invoice calculation features, and bilingual Puppeteer contracts.
  - **Restricted:** Never link `telalalbidaya.cloud` or publish portal screenshots without written release.
- **Compact Portfolio Projects (`published: false` drafts):**
  - Al Ghawali Manpower Services, Himalaya Security Services, Think On Trip, Opulique Oman — capability summaries only; quantitative metrics remain unconfirmed.

## 5. Protected Assets & Probo Context Integration

- `components/HeroSection.jsx` and `lib/probo*.js` 3D hero stage files are protected and must not be degraded.
- Contextual triggers (`components/ui/ProboContextTrigger.jsx`) dispatch `pv:open-probo` with `{ contextType, contextId, promptHint }` so visitors can ask questions about any goal, package, case study, or TCO comparison without forced auto-opening modals.
