# Owner Decision Queue (`BLOCKED-OWNER` Items Requiring Founder Sign-Off)

**Date:** 2026-12-03
**Branch:** `feat/business-transformation-2026-12-03`
**Safe Policy:** Every decision marked `★` in `BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md` (§15) defaults safely in code so `R1` can launch cleanly without exposing unapproved prices, unapproved client claims, provisional routes, or R2/R3 advisor flags until you explicitly sign off.

---

## 1. All 13 Founder Decisions (`§15` Register)

| # | Decision Item | Safe Default Active Now | Exact Switch / Config Change When Approved | Target Release |
|---|---|---|---|---|
| **1** | Package starting prices (`\$1,000` Business Launch depending on initial scope, `\$3,500` Business Growth, `\$500/mo` Monthly Partnership), boundaries & support windows | **APPROVED & IMPLEMENTED (2026-12-03):** `approvalStatus: 'approved'` across [content/packages.ts](../../content/packages.ts); `From \$1,000`, `From \$3,500`, `Custom quote`, and `From \$500/mo` live on `/` & `/pricing` | Set `PACKAGES_PRICING_APPROVED=false` in env if an emergency rollback to quote-only display is ever needed | `R1` (`G5 ★` Resolved) |
| **2** | Homepage Art Direction (`A` Calm Editorial, `B` Product-Led, or `C` Proof-Led) | Merged Direction **A** enriched with Direction B's Wallet pass & CRM diagram into [app/page.jsx](../../app/page.jsx) per `V-Design`; all three `/explorations/{a,b,c}` stay `noindex` (`Disallow: /explorations`) | Review `/explorations/a`, `/explorations/b`, `/explorations/c` locally; keep Direction A or cherry-pick B/C adjustments before production build | `R1` (`G2 ★`) |
| **3** | Primary Hero `<h1>` confirmation (`Grow your business. Simplify your work. Own your technology.` vs `Technology built around your business.`) | Active H1 on `/`: `Grow your business. Simplify your work. Own your technology.` | If changing wording, update [app/page.jsx](../../app/page.jsx) and `expectedH1` under `'/'` in [content/page-meta.ts](../../content/page-meta.ts) | `R1` (`G2 ★`) |
| **4** | Optional new routes `/services/business-website-development` & `/solutions/software-subscription-replacement` | Deferred behind `G0.5`/`G1` cannibalization check (`<= 0.20` 5-gram Jaccard); existing 62-URL `SEO-SINGLE-LAUNCH-MANIFEST.json` preserved intact | Add content modules, register in `SEO-SINGLE-LAUNCH-MANIFEST.json` & [content/sitemap.ts](../../content/sitemap.ts), and re-run `check-seo-quality.mjs --profile=GF` | `R1.5` (`G1 ★`) |
| **5** | Client permissions for Glitz fee wording, Rise Up pipeline/metrics, Telal domain link (`telalalbidaya.cloud`), & 4 compact studies (`Al Ghawali`, `Himalaya Security`, `Think On Trip`, `Opulique Oman`) | All `4` compact studies remain `published: false` (`404`); `telalalbidaya.cloud` stays unlinked; private `\$16,000` Rise Up figure stays excluded | Update `permissionStatus: 'approved-public'` in [content/claims.ts](../../content/claims.ts), link domain or flip `published: true` in [content/case-studies.ts](../../content/case-studies.ts) + manifest if full pages are desired | `R1` (`G6 ★`) |
| **6** | Authorized client referral `utm_source` footer links | Allowlisted in `CLIENT_REFERRAL_ALLOWLIST` ([lib/probo-agent/schemas.js](../../lib/probo-agent/schemas.js)); Probo greets visitors neutrally without assuming they own the referring business | Add/remove approved client referral `utm_source` tokens in `CLIENT_REFERRAL_ALLOWLIST` before enabling R2 | `R2` (`G7 ★`) |
| **7** | Chat session TTL, consent/privacy wording, & transcript opt-in copy | Anonymous `cs_` / `pv_chat_auth` `HttpOnly` cookie separated from `leads`; zero unconsented writes; `chat_profiles` TTL supported | Set `CHAT_SESSION_TTL_DAYS` in env and review [app/privacy/page.jsx](../../app/privacy/page.jsx) wording | `R2` (`G8 ★`) |
| **8** | Paid campaign target market, vertical rollout order, & monthly ad spend budget | Single verified `noindex, follow` template live at `/lp/salon-booking-and-loyalty-software`; zero live ad spend or campaign API hooks enabled | Sign off budget/ad-account setup externally before enabling live Google/Meta clicks | `R1/R2` (`G9 ★`) |
| **9** | Enabling R3 live `analyze_website` & live external `lookup_software` | `PROBO_WEB_ANALYZER_ENABLED=false`; R2 uses curated static `vendor-reference.js` & local calculators only | After SSRF audit & token budget cap sign-off, set `PROBO_WEB_ANALYZER_ENABLED=true` on server | `R3` (`G8/G12 ★`) |
| **10** | Internal `/crm` commercial rubric & baseline KPIs (`\$10k + \$500/mo` internal target) | Recorded internally in CRM commercial metrics & `09-analytics-dictionary.md`; zero budget gates on public contact forms | Confirm internal qualification thresholds with sales/engineering leads after `G12` baseline window | `R1/R2` (`G12 ★`) |
| **11** | `/services/search-engine-optimization` pivot (`Local & Small Business SEO Services | Projekts Vision`) & `/` `<title>` (`Custom Software, Websites & Local SEO | Projekts Vision`) | Implemented cleanly on transformation branch (`62 -> 62` URLs, `0` regressions, `0` SEO errors/warnings) | Confirm keeping these updated Semrush-aligned titles, or revert those 2 fields if retaining legacy wording | `R1` (`G1 ★`) |
| **12** | Custom CRM target route choice (`spreadsheet-to-custom-crm` vs new `/solutions/custom-crm-development`) | Merged cleanly onto `/services/custom-software-development` + dedicated CRM section on `/solutions/spreadsheet-to-custom-crm` (zero new URL risk) | Add dedicated `/solutions/custom-crm-development` only if post-launch GSC data shows distinct split intent & `<= 0.20` Jaccard | `R1` (`G1 ★`) |
| **13** | Post-R1 SaaS displacement pilot (`Square Appointments/Loyalty`, `Fresha`, `JobNimbus`, max 3 pages) | Kept in research backlog ([00b-saas-displacement-backlog.md](00b-saas-displacement-backlog.md)); zero impact on `R1` | Conduct live US Semrush/SERP verification & client billing proof check before drafting pilot `/alternatives/*` or `/solutions/*` pages | `R1.5/R3` (`G0.5/G1 ★`) |

---

## 2. Release Promotion Flags & Staged Linux VPS Rollout (`ops/VPS-RELEASE.md`)

1. **R1 Recommended Initial Production Env (Feature-Isolated Safe Rollout):**
   - `PACKAGES_PRICING_APPROVED=true` (founder approved `From \$1,000`, `From \$3,500`, `From \$500/mo`; set `'false'` to suppress if needed)
   - `PROBO_ADVISOR_V2=false` and `NEXT_PUBLIC_PROBO_ADVISOR_V2=false`
   - `PROBO_WEB_ANALYZER_ENABLED=false`
2. **R2 Promotion Env (Once Decision `#6` & `#7` Approved and Live `OPENAI_API_KEY` Smoke-Tested on Staging):**
   - `PROBO_ADVISOR_V2=true` and `NEXT_PUBLIC_PROBO_ADVISOR_V2=true`
   - Keep `PROBO_WEB_ANALYZER_ENABLED=false` until `R3` sign-off (`#9`)
3. **Linux VPS Deployment Sequence (Do Not Touch `data/crm.sqlite*` During Code Rollback):**
   - Extract `.local-seo/release/projektsvision-source-*.zip` to `/var/www/projektsvision-releases/<release-id>` on Linux (`Node 22.18.0`).
   - Run `npm ci && npm run build && npm test && npm run test:seo` against isolated QA SQLite & blanked provider keys.
   - Verify spare-port Linux checks (`check:seo-release`, `check-seo-quality.mjs --profile=GF`, `check:contact-api`, `check-release-restart.cjs`) with `SITE_NOINDEX` unset for production.
   - Run `python3 ops/backup-crm.py` + `python scripts/check-sqlite-backup.py` before switching `PROJEKTS_RELEASE_DIR` in `ops/ecosystem.config.js`.
   - Monitor post-release health at `24–48h`, `7d`, `14d`, and `28d` against `sc-domain:projektsvision.com`.
