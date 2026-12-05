# CRM redesign implementation and verification

Latest work: the separately requested **V2 visual redesign is implemented locally and is not deployed**. See [V2 implementation and verification](CRM-REDESIGN-V2-IMPLEMENTATION-2026-12-04.md). The report below describes the earlier functional release that was deployed on 4 December.

Date: 4 December 2026. Status: **deployed and verified following subsequent user authorization**. See [production deployment evidence](ops/DEPLOYMENT-2026-12-04-CRM.md). The separately requested [V2 visual redesign](CRM-REDESIGN-V2-PLAN-2026-12-04.md) is a local plan/concept and is not deployed.

The remainder of this report records the original local implementation and its checks before the later deployment. Its original build IDs describe those historical local checks; the active Linux build is recorded in the deployment report.

Final production build: `sRDYEGyRksvyqkvs1sVTx`.
CRM source hash: `2acc168f403093bda05bd2cf612ce7305c224d7cf65e9fc4849de999bc6eb995`.

Accounts remains **DIP — Development in progress**. No accounting ledger, balances, bank actions or posting endpoints were created. This work made no SSH, PM2, Nginx or production-data changes. The SEO intelligence folder was excluded from the work.

## Delivered behavior

The CRM now opens on a refined dark lead board. Persistent navigation separates Leads, Clients, Proposals, Contracts, Invoices, Accounts DIP, Inbox, Reports and administrator Settings. Finance opens on Invoices. Analytics period controls stay within Reports; public Probo rendering is skipped on CRM routes.

The board keeps the original six stages, adds ordering and accessible movement, requires Lost reasons, paginates each column independently and calculates complete filtered counts and currency totals. Historical estimates retain their unknown currencies. Leads have shareable drawers, activity, follow-ups, explicit client links, consent/report details, reversible archive/restore and a currency-aware CSV export with spreadsheet-formula protection. My/Unassigned/Today/Overdue/Recent filters and personal saved views are available.

Clients hold billing details, contacts and linked deals/documents. Contacts can be corrected, archived and restored. Possible duplicate clients are suggested; explicit association preserves existing lead IDs and free-text history.

One document workspace supports proposal, contract and invoice drafts, line items, fixed discounts, tax, reviewed terms/templates, revisions, party/pricing snapshots, history, protected files and printable PDF views. Accepted proposals create correctly priced contract or invoice drafts; signed contracts can create invoice drafts. Sending and signing are explicitly recorded external events. Signing requires a protected signed-copy attachment and signer details. Printed snapshots do not change status.

Issued invoices receive atomic permanent numbers. Manually verified receipts support partial/final allocations and unapplied funds. Duplicate references and action retries cannot duplicate payments or allocations. Release/reversal and credit workflows preserve their history. Billing summaries keep currencies separate. They are operational billing records, not a bank balance or general ledger.

Named Admin/Sales/Finance sessions enforce permissions on the server. Shared-password access remains read only until a verified named administrator disables it. Passwords are hashed, named sessions are revocable, and the hardcoded shared-password fallback is removed. Private uploads use opaque IDs, bounded PDF/PNG/JPEG validation, protected downloads, integrity hashes and storage outside public assets.

Four additive migrations preserve public enquiry retry receipts, chat IDs/transcripts, advisor reports, consents and source history. Legacy notes retain their text and are labelled imported without inventing original authors or timestamps. New and legacy intake writes share one transaction coordinator. SQLite uses full synchronous commits for financial mutations.

## Automated gates

`npm run build` and `npm run check:crm-release` passed on the final build above.

| Gate | Result |
| --- | --- |
| Existing website/hero/text/Probo worker checks | Passed |
| Existing cost, enquiry idempotency, content and catalog tests | Passed |
| CRM domain regression groups | 14 passed |
| Production-server HTTP assertions | 57 passed |
| G5 public SEO quality crawl | 62 pages; 0 errors, 0 warnings |
| Source/build stamp | Matched |
| Server dependency traces | Private/runtime data excluded |
| Full release checker | 11 script groups passed |

The domain fixtures include 321 board leads, 1,005 additional document records, independent USD/OMR/JPY calculations, rounding and invalid inputs, DST gaps/repeated times, stale updates, client/contact corrections, immutable revisions, signing evidence, receipt retries, allocations, credits and reversals. A verified online backup and old-code-on-migrated-schema rehearsal retain post-upgrade enquiry receipts and new intake.

HTTP gates run their own loopback production server with a fresh temporary database. Email, webhooks and OpenAI are disabled. They cover named-owner bootstrap, role restrictions, rejected cross-origin and oversized writes, retry-safe issuance/payment, protected uploads/downloads, named-session revocation, shared-access removal, Inbox conversion and public contact deduplication/conflicts.

The release checker rejects changes to CRM source after the build and inspects server traces to prevent bundling the runtime database, `.local-seo` fixtures, private files or root environment files.

## Browser verification

The full workflow was exercised using fictional data on production build `w7hQwG0aAfD3dgQsa6R7h`. The final packaging-only change was then rebuilt as `sRDYEGyRksvyqkvs1sVTx`, the complete automated gate was repeated, and browser smoke checks reconfirmed sign-in, persisted board state, invoice/payment records, linked Inbox conversion, Accounts DIP and logout. No application UI/domain code changed between those two builds.

Observed outcomes:

- Admin, Sales and Finance navigation/sign-in matched permissions. Finance started on Invoices; Sales invoice creation was disabled.
- A drag moved a lead to the first position in Contacted, and the ordering/count survived reload. The Move form also saved a stage change.
- Browser Back returned from a shareable lead drawer to the board. Unsaved-close protection retained an edit when cancelled. Two-tab stale saving was rejected with a visible conflict message.
- A follow-up saved for 10:00 in Asia/Karachi and appeared at the same local time on the lead and board.
- An Inbox transcript converted into one linked lead with a configured owner. Its transcript, attribution and contact details remained accessible.
- Explicit client creation copied the lead contact; contact editing and linked deals worked. Saved personal views and global search returned the expected lead/client.
- Accepted proposal pricing/scope copied into a contract draft and into an invoice draft. Conversion navigated to the new invoice with the chosen due date.
- An OMR 2,400.000 invoice became part paid after OMR 1,000.000, then paid with zero outstanding after another OMR 1,400.000. Its printable view retained the party/pricing snapshot.
- Reports and its date controls, administrator user/session settings and the Accounts DIP page rendered correctly.
- At 390 × 844, the board used a single-stage selector, readable filters and mobile navigation. Document width was 380px: no page-level horizontal overflow. Desktop layout and document preview were inspected.
- Final browser checks recorded no console errors.

Browser-discovered date submission, conversion navigation and mobile filter issues were fixed and rechecked. The extended HTTP gate caught and verified the fix for nested legacy chat conversion transactions. The final package audit found and removed the runtime SQLite file from Next's dependency trace.

## Release handoff

Detailed activation and rollback requirements are in `CRM-REDESIGN-RELEASE-CHECKLIST.md`. Machine-readable evidence is in `.local-seo/crm-redesign/{release-gates,api-gates,seo-quality,browser-gates}.json` and `.next/crm-release-stamp.json`.

The implementation is a local candidate. Production activation still requires a fresh host/path inspection, an online production backup and rehearsal, and real named-owner/business/template configuration. Never copy the fictional preview database/settings into production. Keep the current persistent database and private files during an ordinary code rollback.

Use `npm run preview:crm` to review a new fictional local workspace. Preview processes opened for this audit were stopped after testing. No deployment was performed.
