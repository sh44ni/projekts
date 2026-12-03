# Non-PII 13-Event Analytics Dictionary (`Gate G9`, Spec §13.2)

First-party telemetry is collected via `lib/analytics.js` (`trackTransformationEvent`) and ingested through `POST /api/analytics/collect` into `analytics_sessions` and `analytics_events` (`lib/crm-db.js`).

---

## 1. Governance & Privacy Rules

1. **Zero PII in analytics or URLs:** Raw `email`, `phone`, `name`, `company`, `message`, `transcript`, `secret`, and `token` fields are **prohibited** in event payloads, `meta_json`, and query strings.
2. **Dual-layer strict allowlist:** Both client (`sanitizeAnalyticsMeta` in `lib/analytics.js`) and server (`app/api/analytics/collect/route.js`) strip every key outside the 12-key allowlist and drop any string matching an email pattern or containing query/hash parameters in `page`.
3. **Attribution preservation:** `getSessionAttribution()` in `lib/analytics.js` captures `gclid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`, `wbraid`, `gbraid`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and external `referrer` in `sessionStorage` (`pv_attr`) and rolls them up on `analytics_sessions` and `leads`.
4. **Session deduplication:** `trackTransformationEvent(eventType, meta, { dedupeKey })` supports per-session deduplication via `sessionStorage` (`pv_ev_dedupe_v1`) with an in-memory `Set` fallback.
5. **Compatibility:** `page_view` (stored as `pageview`), `INTENT_EVENT_TYPES`, and `SCOPED_EVENT_TYPES` in `lib/crm-db.js` remain intact alongside the 13 transformation events. `/crm` routes are excluded from collection.

---

## 2. Allowed `meta_json` Keys (Strict 12-Key Allowlist)

| Key | Type | Constraints | Purpose |
|---|---|---|---|
| `page` | `string` | Pathname only (`[?#]` stripped, `<= 160` chars) | Page route where the event occurred |
| `goalId` | `string` | `<= 120` chars (`get-online`, `grow-online`, `work-smarter`, `own-more-spend-less`) | Selected buyer goal ID |
| `serviceId` | `string` | `<= 120` chars (service slug) | Target service slug |
| `packageId` | `string` | `<= 120` chars (`business-launch`, `business-growth`, `custom-business-solutions`, `monthly-partnership`) | Viewed or clicked package ID |
| `caseId` | `string` | `<= 120` chars (case study slug) | Opened case study slug |
| `toolId` | `string` | `<= 120` chars (`wallet`, `tco`) | Calculator tool identifier |
| `referralSource` | `string` | `<= 120` chars | Approved referral or entry attribution label |
| `placement` | `string` | `<= 120` chars (e.g. `contact_form`, `pricing_card`, `home_goals`) | UI placement of trigger |
| `consentState` | `string` | `<= 120` chars (e.g. `report_only`, `report_and_transcript`, `declined`) | Advisor handoff consent flag (non-PII) |
| `horizonMonths` | `number` | Integer `1..120` | Calculator comparison horizon |
| `currency` | `string` | `<= 120` chars (`USD`, `GBP`, `EUR`, `OMR`, `PKR`) | Calculator display currency |
| `status` | `string` | `<= 120` chars (`ok`, `400`, `409`, `network_error`, etc.) | Non-PII outcome status |

---

## 3. Event Catalog (13 Transformation Events)

### R1 Events (8)

| Event Name | Release | Funnel Classification (`lib/crm-db.js`) | Recommended `meta` Keys | Trigger & Dedupe Guidance |
|---|---|---|---|---|
| `business_goal_selected` | R1 | `INTENT_EVENT_TYPES` | `page`, `goalId`, `serviceId`, `placement` | Fired when user selects a buyer goal tile or goal option |
| `package_viewed` | R1 | — | `page`, `packageId`, `placement` | Fired once per session when a package card enters view (`dedupeKey: package_viewed:<packageId>`) |
| `package_cta_clicked` | R1 | `INTENT_EVENT_TYPES` | `page`, `packageId`, `placement` | Fired on package CTA click |
| `case_study_opened` | R1 | — | `page`, `caseId`, `serviceId`, `placement` | Fired once when a case study page or detail opens |
| `calculator_started` | R1 | `INTENT_EVENT_TYPES` | `page`, `toolId`, `currency`, `horizonMonths` | Fired once per session on first calculator input change (`dedupeKey: calculator_started:<toolId>`) |
| `calculator_completed` | R1 | `SCOPED_EVENT_TYPES` | `page`, `toolId`, `currency`, `horizonMonths`, `status` | Fired when valid calculation results stabilize or example/handoff runs |
| `lead_submitted` | R1 | `INTENT_EVENT_TYPES`, `SCOPED_EVENT_TYPES`, `converted_lead = 1` | `page`, `goalId`, `serviceId`, `packageId`, `placement`, `status` | Fired **only** after server `POST /api/contact` or advisor handoff confirms `200 ok` |
| `lead_failed` | R1 | — | `page`, `goalId`, `serviceId`, `placement`, `status` | Fired when lead submission fails validation or receives server/network error |

### R2 Events (5)

| Event Name | Release | Funnel Classification (`lib/crm-db.js`) | Recommended `meta` Keys | Trigger & Dedupe Guidance |
|---|---|---|---|---|
| `probo_opened` | R2 | `INTENT_EVENT_TYPES`, `opened_chat = 1` | `page`, `goalId`, `serviceId`, `packageId`, `placement` | Fired when Probo advisor widget opens (`dedupeKey` per session/open) |
| `probo_discovery_completed` | R2 | `SCOPED_EVENT_TYPES`, `opened_chat = 1` | `page`, `goalId`, `serviceId`, `toolId` | Fired when Probo captures sufficient business discovery context |
| `probo_recommendation_clicked` | R2 | `INTENT_EVENT_TYPES` | `page`, `serviceId`, `packageId`, `caseId`, `placement` | Fired when visitor clicks a structured `ProboCard` v1 recommendation |
| `probo_report_generated` | R2 | `SCOPED_EVENT_TYPES`, `opened_chat = 1` | `page`, `goalId`, `serviceId`, `status` | Fired once when `generate_business_assessment` commits a `business_reports` row |
| `probo_handoff_started` | R2 | `INTENT_EVENT_TYPES`, `SCOPED_EVENT_TYPES`, `opened_chat = 1` | `page`, `goalId`, `serviceId`, `consentState` | Fired when visitor initiates human handoff review from Probo |

---

## 4. CRM Commercial Attribution & Unit Economics (`AnalyticsView.jsx`)

- **Qualified Leads:** Leads in `scoping`, `proposal`, or `won` status.
- **Signed Project Value:** Sum of `leads.estimated_value` for leads in `won` status.
- **AI Token Cost:** Estimated from stored `chat_messages.approx_tokens` (`$0.75 / 1M` input tokens, `$4.50 / 1M` output tokens for `gpt-5.4-mini`) divided by active `chat_sessions` (per conversation) and Probo-attributed qualified leads (`source IN ('probo_chat_card', 'probo_chat_inline')` or non-empty `chat_session_id` with `status IN ('scoping', 'proposal', 'won')`), with all ratios guarded against division by zero.
