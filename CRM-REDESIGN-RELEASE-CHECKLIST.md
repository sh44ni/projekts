# CRM redesign release gates

## V2 visual redesign

The V2 implementation is local and has not been deployed. Its final evidence is recorded in `CRM-REDESIGN-V2-IMPLEMENTATION-2026-12-04.md`.

The visual gate is `npm run check:crm-visual`, using headless Playwright and a loopback-only fictional fixture. Run `npm run preview:crm` after the production build, then set `CRM_VISUAL_MODE=production` in the check process. On Windows PowerShell: `$env:CRM_VISUAL_MODE='production'; npm run check:crm-visual`. The script uses `PLAYWRIGHT_MODULE_PATH` if supplied, otherwise the existing `.perf/tools/node_modules/playwright`; Chrome must be available on the test machine. It rejects non-loopback targets and checks the current source/build stamp in production mode.

Require all three on the same candidate: production build, full CRM release gate, and production-mode headless visual gate. Match build ID/source hash between `.next/crm-release-stamp.json`, `.local-seo/crm-redesign/release-gates.json`, and `.local-seo/crm-redesign-v2/implementation/visual-gates.json`. A development preview pass alone does not satisfy the visual release gate.

Before activation, repeat the inactive Linux build/runtime gate and current production backup, persistent-path and rollback preflight. Preserve the isolated website PM2 process and all unrelated VPS services. The previous production backup does not replace a fresh backup for this candidate.

## Original functional release

The original release candidate was subsequently deployed following explicit user authorization; see `ops/DEPLOYMENT-2026-12-04-CRM.md`. This checklist remains the gate for future releases. The separately planned V2 visual redesign is not deployed. Accounts remains **DIP — Development in progress**; no ledger, bank connection, accounting balances or journal writes are enabled.

## Implemented scope

- Refined dark workspace with Leads, Clients, Proposals, Contracts, Invoices, Accounts DIP, Inbox, Reports and Settings.
- Six-stage board, per-column pagination, full filtered aggregates, explicit currency estimates, keyboard/touch move controls, ordering, Lost reasons, saved views, follow-ups, reversible archiving and linked activity.
- Explicit client links, contacts, billing details, duplicate suggestions, contact corrections and archive/restore.
- Proposal/contract/invoice drafts, reviewed transitions, immutable snapshots, revision drafts, templates, source conversion, private print/PDF views and externally signed-copy evidence.
- Atomic document numbers, exact decimal calculations, receipt verification, partial/final allocations, unapplied funds, release/reversal history and numbered credits.
- Named Admin/Sales/Finance users, revocable sessions, read-only shared-password migration access, origin checks, bounded workspace requests and private document storage.
- Existing Inbox and attribution analytics retained in their own sections. Currency-unknown legacy pipeline values are excluded from commercial totals.

External sending/signing is recorded manually. PDF output uses the browser's Print / Save as PDF workflow. No email delivery or signing-provider integration is represented as operational.

## Local gates

Run from the repository root:

```text
npm run build
npm run check:crm-release
npm run preview:crm
```

The build stamps the CRM source hash and build ID in `.next/crm-release-stamp.json`. The release checker refuses a changed source/build pairing and runs the existing website tests, SEO/content tests, CRM domain tests and isolated HTTP tests. HTTP tests own their loopback server, use a fresh temporary database, disable OpenAI/email/webhook providers, and crawl all public routes with the G5 quality profile. They never target the VPS or the normal workspace database.

Evidence is written to `.local-seo/crm-redesign/release-gates.json`, `api-gates.json` and `seo-quality.json`. Temporary SQLite fixture directories are retained for inspection. Never package fixture data or QA credentials for production. The neighbouring SEO intelligence project remains excluded.

The domain gates cover additive migration, intake receipts, consent/report/chat links, unknown legacy currencies, more than 250 board records, more than 1,000 documents, rounding examples, DST gaps/repeated times, stale versions, idempotency, signing evidence, partial/final receipts, overpayments, credits, reversals, online backups and old-code compatibility after migration.

### Browser gate

Use the fictional preview and verify the following on the same stamped build:

1. Named sign-in; Leads is the starting view; Finance starts at Invoices. Check Sales cannot create invoices and Finance cannot access Leads/Inbox/Settings.
2. Move/order and reload; Lost reason; stale edit/failure behavior; board and list; My/Unassigned/Today/Overdue/Recent and saved filters.
3. Open a shareable lead drawer; Browser Back returns to the board; unsaved edits prompt on close or navigation. Follow-up local time survives save/reload.
4. Client/contact links and corrections, archive/restore and retained history.
5. Accepted proposal copies scope/pricing into a reviewed contract draft; external signing requires an attached signed copy; invoice conversion opens the new draft.
6. Issue an invoice, record partial/final receipts and verify outstanding/paid status. Inspect corrections, immutable history and protected downloads.
7. Printable pages show the correct party/pricing snapshots and dates; printing changes no status.
8. At 390px and desktop, inspect navigation, filters, drawers, focus, keyboard controls and page overflow. Leads must not request analytics or load the public chat renderer.
9. Inbox conversion, Reports controls and Settings work. Accounts contains only its DIP explanation and planned scope.

Browser evidence is recorded separately in `CRM-REDESIGN-IMPLEMENTATION-REPORT.md`. A passing automated suite does not replace this review.

## Production activation gate — remains on hold

Before any later authorized deployment:

1. Inspect the current website PM2 process, Node version, port, Nginx configuration, release path and persistent storage. Use the running deployment's actual paths. Touch only this website; preserve other VPS applications.
2. Take an online SQLite backup using `ops/backup-crm.py`, verify it, and rehearse the migrations on that copy. Preserve all lead/chat IDs, enquiry receipts, consent/report links and attribution. Back up private files and their metadata together after briefly holding CRM document writes so the pair is consistent.
3. Retain `/var/www/projektsvision` as the existing persistent-data anchor. The template uses `/var/www/projektsvision/data/crm.sqlite` and `/var/www/projektsvision/data/crm-documents`; verify these against the live configuration. Private files must stay outside every Nginx public/upload alias, with restricted ownership/permissions and a persistent backup policy.
4. Build the inactive release, verify its source/build stamp, and repeat the release checks using isolated data. Keep provider credentials, real data and private documents outside the release archive and build output.
5. Verify the existing shared admin password is configured in the process environment. There is no hardcoded fallback. Bootstrap the first real named owner through first-time setup, verify named sign-in, add real roles and map owner labels. Disable shared sign-in only after named access is confirmed.
6. Enter and approve actual issuing entity, legal address, currency, timezone, terms and payment instructions. Fictional preview settings never transfer to production. Existing draft snapshots must be saved again after configuration changes.
7. Activate only the website process after all gates pass. Verify public enquiries/deduplication, chat links, CRM sign-in, private files, noindex, Accounts DIP and website/static assets. Retain the prior code release and assets for rollback.

An ordinary rollback switches code while retaining the **current** persistent database and private files. Do not restore an old database over new enquiries or financial records. Additive-schema compatibility has an isolated rehearsal; repeat it against the actual production backup before activation. A data restore is a separate recovery procedure requiring a maintenance window and reconciliation of records created since the snapshot.

Do not run a new and old process with mismatched database/private-file paths. Never remove the persistent anchor during release cleanup. No deployment commands are executed by the local gate scripts.
