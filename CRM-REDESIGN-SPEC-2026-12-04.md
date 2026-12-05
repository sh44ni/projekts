# Projekts CRM redesign specification

Date: 4 December 2026. Historical functional specification; implemented and subsequently deployed with user authorization. See `ops/DEPLOYMENT-2026-12-04-CRM.md`. Visual/navigation instructions below are superseded by `CRM-REDESIGN-V2-PLAN-2026-12-04.md`: original white/gray branding, no persistent sidebars, centered pop-ups throughout. The V2 visual redesign is not deployed.

Turn the existing CRM into a refined dark workspace for managing enquiries, clients and commercial documents. Make the lead board the daily starting point. Connect proposals, contracts and invoices to the same client and deal, with follow-ups and a readable history throughout.

Confirmed direction: **refined dark workspace**. **Accounts means the future accounting system and must remain DIP — Development in progress.** Client records belong in a separate Clients tab. The accounting placeholder must never imply that bookkeeping, bank reconciliation or financial reporting is operational.

## Current setup and changes needed

This baseline describes the current local application code, rather than a review of private production records.

| Existing behavior | Planned change |
| --- | --- |
| Three views: Analytics, Leads and AI Chat Inbox; Analytics opens first | Open the Leads board by default; give documents and clients their own routes |
| Leads already have table and basic Kanban views | Upgrade the existing board with accessible movement, ordering, follow-ups and accurate totals |
| Date comparison and chart-bucket controls sit above every view | Keep those controls inside Reports |
| Board columns and their values are calculated from a request capped at 250 leads | Return complete filtered aggregates and independently paginated column cards |
| Estimated values use a hardcoded dollar sign; the database has no lead currency field | Add explicit currencies and preserve unknown historical currencies without guessing |
| Team-owner lists are repeated in the Leads and Chats components | Use one configurable owner directory, with authenticated user identities for new audited actions |
| A large lead drawer mixes editing, attribution and transcripts | Use a concise summary with separate Activity, Documents and Details sections |
| Lead deletion removes the lead and detaches its chat | Use archiving for routine cleanup and preserve document, chat and submission-receipt relationships |
| Shared-password authentication has no individual actor identity | Introduce named sessions and appropriate permissions before enabling document approvals and financial mutations |
| No client, proposal, contract, invoice or accounting entities in the inspected CRM schema | Add the operational modules in stages; keep accounting unimplemented behind its DIP screen |

Preserve the existing public enquiry endpoints, retry receipts, chat conversion, consent records, advisor profiles, saved business reports, attribution and analytics history. A business/advisor report is not a commercial proposal and must retain its own meaning.

## Navigation and screen structure

Use one persistent left sidebar, one compact page header and one contextual toolbar. Avoid adding separate Dashboard, Tasks, Contacts and Payments tabs in the first release: their useful functions fit within the relevant lead, client or invoice screens.

| Tab | Purpose and first screen |
| --- | --- |
| **Leads** | Default board; Board/List switch; follow-ups and saved views |
| **Clients** | Companies or individual clients, their contacts and linked deals/documents |
| **Proposals** | Scope and quote drafts, revisions, acceptance and expiry |
| **Contracts** | Agreements, versions and evidence of external signing |
| **Invoices** | Billing documents, outstanding amounts and recorded payment allocations |
| **Accounts · DIP** | Accounting development-status page only |
| **Inbox** | Existing Probo chats, intent and conversion into linked leads |
| **Reports** | Existing attribution analytics plus clearly defined sales/billing summaries |

Put Settings and the user/session menu at the bottom of the sidebar. Group the first two tabs as Workspace, the next four as Commercial, and Inbox/Reports as Insights. Do not add a second row of global tabs above the workspace.

Planned routes: `/crm/leads`, `/crm/clients`, `/crm/proposals`, `/crm/contracts`, `/crm/invoices`, `/crm/accounts`, `/crm/inbox`, `/crm/reports` and `/crm/settings`. An authenticated `/crm` opens Leads. Unauthenticated visitors receive the sign-in screen without private data. Preserve existing lead/chat cross-links by translating them into the new routes.

Each page gets its own filters. A contextual search field is visible; a keyboard shortcut can open a global search dialog. Store view/filter selections in the URL where useful, and use a selected lead ID to support a shareable drawer location and browser Back. Keep unsaved edits protected when navigating.

## Refined dark design

Use solid charcoal surfaces, restrained violet accents, thin neutral dividers and readable typography. Remove the CRM's decorative radial glows, heavy shadows, glass blur and repeated nested panels. Keep the Projekts identity while making records and actions easier to scan.

| Token or layout | Proposed value |
| --- | --- |
| Workspace background | `#0B0D12` |
| Main surface | `#12151C` |
| Raised surface | `#191D26` |
| Divider | `#262C38` |
| Primary text | `#F2F4F8` |
| Secondary text | `#A7AFBE` |
| Accent | `#A998F5`, with dark text on filled primary buttons |
| Sidebar | Approximately 216px; collapsible on small screens |
| Board columns | Approximately 264px, with horizontal scrolling inside the board |
| Lead drawer | Approximately 480px on desktop; full screen on mobile |
| Type and spacing | 14–15px body text, 22–24px page titles, 8px spacing grid, tabular numbers |

Verify contrast, focus visibility and touch targets in the implementation. Status must be expressed with text as well as color. Use one primary action per page, short labels and menus for secondary actions. Replace “Operator,” “Dossier” and “Executive Pipeline & Attribution Console” with “Sign in,” “Lead details” and “Workspace.”

Mobile uses a stage selector and a single-column card/list view rather than squeezing the desktop board onto the screen. Filters open in a sheet, the lead drawer becomes a full screen, and page-level horizontal overflow is prohibited.

## Leads board

### Columns and defaults

Preserve the six current stored stages:

**New → Contacted → Scoping → Proposal → Won / Lost**

Default to open leads: the first four columns. Show Won and Lost as collapsed summaries, with a Closed view or an Include closed toggle to expand them. Negotiation can remain within Proposal initially; a new stage is unnecessary for the first release and would otherwise require updating every status consumer.

Column headers show the complete filtered count and estimated value grouped by currency. Card loading is independent of those totals. Unknown values remain unknown, and an unset currency is excluded from currency totals with a visible count of affected leads.

### Card contents

Show the lead/client name, short deal title or service, estimated amount and currency when known, assigned owner, and next follow-up. A small source label is secondary. Use an overdue or unassigned indicator when it changes the next action. Keep full briefs, long notes and attribution details inside the drawer.

Clicking opens the drawer. Dragging moves the card; an accessible Move to action provides the same function without dragging. Remove the always-visible, full-width stage selector from every card. Support ordering within a column and a quick-add action that asks for only the minimum contact/deal details.

### Interaction rules

- Persist stage and position together, with an append-only activity entry.
- Use optimistic movement with a clear pending state. Restore the prior position if saving fails.
- Require a record version for updates. A stale move returns a conflict rather than overwriting another person's edit.
- Ask for a reason when marking a lead Lost. Reopening a closed lead preserves its history.
- Winning does not silently sign a contract, create an invoice or record payment. A signed agreement can suggest the next action; an operator confirms the deal outcome.
- Keep existing Won/Lost records valid even when they have no new document links.
- Use server-side owner, source, service, stage, priority, follow-up and archive filters. Unassigned filtering must work across all results, not only the downloaded subset.
- Offer saved views such as My leads, Unassigned, Follow-ups today, Overdue and Recently updated. These are filtered views of real records, not separate duplicated pipelines.

### Lead drawer

The default Summary shows contact details, client, service, stage, owner, amount/currency and the next action. Activity contains notes, calls/meeting records, stage changes and follow-ups. Documents contains linked proposals, contracts and invoices. Details contains source attribution, journey information, consent and linked advisor reports. Open a full transcript in Inbox instead of rendering it repeatedly inside the drawer.

Create follow-ups with an owner, due date/time, description and completion state. A workspace timezone controls display; store timestamps in UTC. Treat document issue/due dates as business dates rather than shifting them through UTC conversions. Notes and history must identify the actor and time.

## Clients and linked records

A client can be a company or an individual, with multiple contacts and multiple deals. Preserve existing lead IDs; a lead remains the deal/opportunity record used by intake and chat integrations.

Client details contain Overview, Contacts, Deals, Documents and Activity. Store billing details and a default document currency where appropriate. Link a lead to an existing client or create one through an explicit action. Suggest likely duplicates using contact information, but never automatically merge records solely because company names match.

A repeat enquiry can become another deal under the same client. Link documents to both the client and originating lead when available. Preserve free-text company names and existing notes during migration until mappings are reviewed. Do not invent historical currencies, owners, note timestamps or company identities.

## Proposals and contracts

Build one reusable document workspace: list, editor, revision history, preview and export. Share typography, parties/contact fields, document numbering, sections, line items, currency handling and attachment controls. Keep proposal, contract and invoice status rules distinct.

| Document | Contents | Lifecycle |
| --- | --- | --- |
| Proposal | Client, originating deal, scope, deliverables, exclusions, schedule, price/options, milestones, validity and terms | Draft, Ready, Sent, Accepted, Declined, Expired, Superseded |
| Contract | Parties, accepted proposal revision, agreed scope, payment milestones, terms, signer details and signing evidence | Draft, Ready, Sent, Signed, Declined, Expired, Terminated |

Create a contract draft from an accepted proposal revision without retyping the scope or amounts. Review before issuing. Snapshot the parties, scope, pricing and template version so later client edits do not rewrite historical documents.

The first release supports PDF/print export, manually recording external sending, and attaching an externally signed copy. Label a manually recorded signed agreement accordingly, including its evidence, actor and date. Downloading a PDF does not mark it Sent or Signed. Proposal acceptance is separate from contract signing.

Provide configurable templates and business details. An approved legal entity, terms, signer and billing configuration are needed before using documents with clients; do not invent them. Template wording and signature-service selection are separate business decisions.

External email delivery, revocable document-share links and a signing-provider integration are later enhancements, enabled only after their real delivery/status/error behavior is implemented. Keep draft-only features clearly identified until then.

## Invoices and payment tracking

Invoices can originate from an agreed contract milestone, an accepted proposal, or a reviewed manual draft. Copy the appropriate snapshot and link the source. Creating a proposal or marking a lead Won must not issue a bill automatically.

The invoice list shows number, client, linked deal/contract, issue date, due date, currency, total, recorded payments and amount outstanding. Useful views are Draft, Awaiting payment, Part paid, Overdue, Paid and Voided. Derive overdue state from the due date and outstanding balance; do not mark an invoice overdue merely because it was created long ago.

Invoice details contain line items, configured taxes/discounts, payment instructions, receipts/allocations and document history. Assign issued invoice numbers atomically and never reuse a voided number. Preserve issued revisions; corrections need an explicit void/reissue or credit-adjustment workflow, with the reason retained.

Financial integrity requirements:

- Store document amounts using integer minor units and explicit currency precision. Use decimal-safe quantity calculations and one tested rounding policy.
- Calculate totals and balance on the server. Validate currency, quantity, discounts, taxes and payment allocations there.
- Never sum different currencies into an unlabeled total or invent exchange rates. Do not silently relabel historical dollar-formatted values as USD.
- Record payments with date, amount, currency, method, reference, verifier and optional evidence. Support partial payments and explicit allocations; prevent a receipt from being counted multiple times.
- Handle unapplied amounts explicitly. Prevent allocations above the available receipt or invoice balance. Reversing a mistaken payment preserves the history.
- An invoice is Paid only when its balance is settled by recorded valid allocations/adjustments, not when the PDF is generated or the Send action is clicked.
- Clearly label manually recorded receipts. They do not establish a verified bank balance or a completed accounting system.

Keep tax/registration settings configurable and unset until the business provides them. No country-specific compliance or bank integration is assumed in this redesign.

## Accounts development state

Keep a visible **Accounts · DIP** sidebar entry. Its page contains the Accounts heading, the expanded status “Development in progress,” and a short explanation that invoicing/payment tracking is available separately.

The page may list the future scope: chart of accounts, ledger, expenses, bank reconciliation and financial reporting. It must contain no fabricated balances, working-looking charts, journal forms, bank-connection controls or accounting API writes. Do not build ledger tables or post invoices into accounting behind the placeholder. Every release phase below keeps Accounts in DIP.

## Data and application architecture

Retain Next.js and the existing SQLite deployment initially. Introduce explicit, versioned migrations and smaller server-only domain modules instead of continuing to expand one CRM database file. Use the installed Next.js guides for nested layouts, asynchronous request APIs, route handlers and authorization boundaries when implementation begins.

| Domain | Planned records |
| --- | --- |
| Existing leads | Add nullable client/contact links, currency, canonical amount representation, next-action summary, ordering/version fields and archive metadata |
| Clients | Clients, contacts and their relationships |
| Work | Follow-up tasks, append-only activities, stage history and saved views |
| Access | Named users, owner mapping, revocable sessions and role permissions |
| Documents | Document headers, immutable versions, line items, templates, numbering and protected file metadata |
| Billing | Payment records, allocations and explicit correction/reversal records |
| Accounting | None while Accounts is DIP |

Keep existing monetary values for compatibility until their currency and conversion are reviewed; do not destructively convert floating-point lead estimates into invoice amounts. Index board queries by archive state, stage and ordering, with appropriate owner/follow-up indexes. Aggregate full filtered totals in SQL and fetch a bounded first page per column. Rebalance ordering transactionally when necessary.

Preserve the current public intake APIs and submission-ID idempotency. Add authenticated CRM endpoints for board moves, activities, tasks, clients and document lifecycles. Creation/conversion/issuance actions need idempotency keys. Repeated clicks or callbacks must not create duplicate contracts, invoice numbers or payment allocations.

An authenticated CRM layout provides the shared shell. Private data access and every mutation enforce authorization on the server and return minimal fields. Use no-store behavior for private responses, keep CRM routes out of sitemaps, and preserve noindex metadata. Load charts and document editors only when their modules are opened; the Leads view must not fetch the full analytics overview. CRM styles and libraries must remain isolated from public website routes.

Replace large components with focused shell, board, drawer, task, client and document components. Centralize stage definitions, owner options, currency formatting, filters and validation. Keep the current chat/advisor/consent features linked through the new shell rather than rebuilding them or deleting their history.

## Access and protected documents

Use named users before audited document approvals and financial actions are enabled. Start with Admin, Sales and Finance roles. Map current owner labels separately from authenticated actors: being assigned a lead does not establish who performed an action. Keep the current admin access path available until the replacement sign-in/session migration is verified.

Admin manages users, templates and settings; Sales manages authorized clients/deals and commercial drafts; Finance manages invoices, payments and billing details. Enforce permissions on reads, updates, exports and downloads. Add revocable sessions, appropriate expiry, logout and request-origin protections. Remove the production hardcoded-password fallback as part of the access migration.

Store contracts, invoice attachments and signed evidence outside `public/` and the existing public uploads alias. Use a configured persistent private-document directory alongside the persistent CRM data. Downloads require authorization, opaque file identifiers, safe filenames, type/size validation and an activity record. No future share-link feature may expose internal notes, chats or unrelated client documents.

## Phased implementation

| Phase | Deliverables | Completion gate |
| --- | --- | --- |
| **0 — Foundation** | Isolated fixtures; versioned migrations; shared stage/owner definitions; money and date rules; access/session migration; private document-storage design | Existing intake, retry receipts, chats, advisor reports and CRM access survive an upgrade/rollback rehearsal; permission and money/date tests pass |
| **1 — Shell and lead board** | Refined dark sidebar/header; Leads as default; Board/List; accurate totals; per-column loading; move/order actions; concise drawer; Accounts DIP screen | Stage/order persist after reload; keyboard/touch movement works; conflicts/failures restore the board; more than 250 leads are represented correctly |
| **2 — Clients and follow-ups** | Client/contact links; repeat deals; activity history; tasks; owner configuration; saved views; archiving | Client association needs no duplicate typing; follow-up views are accurate; legacy notes/source/consent/history remain accessible |
| **3 — Proposals and contracts** | Shared document workspace; templates; revisions; scope/pricing transfer; PDF/print export; externally signed-copy evidence | An accepted proposal produces the correct reviewed contract draft; issued snapshots remain unchanged; status/evidence are explicit; unauthorized downloads fail |
| **4 — Invoices and receipts** | Milestone/manual drafts; numbering; outstanding/overdue views; payment allocations; partial settlement; explicit corrections | Independent total/rounding examples pass; issuance and payment retries do not duplicate records; document and receipt histories reconcile |
| **5 — Cleanup and release** | Inbox/Reports fit the new shell; local analytics controls; small bundles; accessibility/responsive QA; migration backups; site-only VPS release | Complete enquiry-to-document workflow passes with fixtures; production state is preserved; public SEO routes/forms remain healthy; Accounts stays DIP |

Build and review these phases locally, then prepare a complete release candidate for one production activation. Add email automation, external client portals, signing providers, project delivery and the accounting system as separately scoped later work rather than empty operational tabs.

## Migration and release acceptance

Use a verified online SQLite backup and rehearse on a copy before touching production. Add tables and nullable fields first. Preserve lead/chat IDs and all receipt/consent/report links. Keep legacy owner names and values until their mappings are reviewed. Import existing notes as legacy notes without fabricated original authors or note dates. Routine cleanup archives records; it does not delete live enquiries or transcripts.

Keep the configured production database, existing uploads, provider credentials and private-document storage outside disposable release output. The original `/var/www/projektsvision` directory was retained as a persistent-data anchor during the prior release; verify the current host paths before a new deployment and do not remove that directory during release cleanup.

Use an isolated database and disable outgoing providers during QA. Recheck the current PM2/Nginx baseline before activation. Limit any future production change to this website, preserve old static assets and retain a tested code rollback. Do not replace a live database with an old snapshot during an ordinary code rollback. The neighbouring SEO intelligence project remains excluded.

The final acceptance scenario is: a website/chat enquiry appears once; an operator assigns it and schedules a follow-up; the lead links to a client; a proposal revision becomes an accepted commercial scope; a contract records actual signing evidence; an invoice records partial and final settlement correctly; the history remains navigable throughout. Accounts remains visibly DIP. Also verify archive/reopen, duplicate contacts, stale edits, failed saves, revoked sessions, unauthorized exports/downloads, mixed currencies and document corrections.

## Implementation references

- `components/crm/CrmApp.jsx`: current shell, analytics-first default and global period controls.
- `components/crm/LeadsView.jsx`: table/board, six stages, 250-record request, loaded-subset column totals, currency formatting and drawer.
- `components/crm/ChatsView.jsx` and `AnalyticsView.jsx`: existing workflows to retain.
- `lib/crm-db.js`: current tables, public-intake retry behavior, owner/value fields, chat/advisor/consent relationships and aggregation.
- `lib/crm-auth.js` and `app/api/crm/`: existing authentication and CRUD boundaries.
- `app/crm/page.jsx` and `crm.css`: request-dependent sign-in, noindex metadata and CRM styling.
- Installed Next.js guides: `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md`, `15-route-handlers.md`, and `02-guides/data-security.md`.
