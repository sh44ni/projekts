// Isolated regression gates. Never reads .env or the production database.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { DatabaseSync, backup } from "node:sqlite";
const root = fs.mkdtempSync(path.join(os.tmpdir(), "projekts-crm-gates-"));
process.env.CRM_DB_PATH = path.join(root, "upgrade.sqlite");
process.env.CRM_DOCUMENTS_PATH = path.join(root, "private");
process.env.CRM_ADMIN_PASSWORD = "Isolated migration password only";
const source = fs.readFileSync("lib/crm-db.js", "utf8");
const legacySchema = source.match(/const SCHEMA_SQL = `([\s\S]*?)`;/)[1];
const old = new DatabaseSync(process.env.CRM_DB_PATH);
old.exec(legacySchema);
const stamp = "2026-01-02T12:00:00.000Z";
old
  .prepare(
    "INSERT INTO leads(id,created_at,updated_at,name,email,company,owner,estimated_value,notes,chat_session_id) VALUES(?,?,?,?,?,?,?,?,?,?)",
  )
  .run(
    77,
    stamp,
    stamp,
    "Legacy lead",
    "legacy@example.test",
    "Legacy client",
    "Historical owner",
    123.45,
    "Original legacy note",
    "legacy-chat",
  );
old
  .prepare(
    "INSERT INTO chat_sessions(id,started_at,updated_at,lead_id) VALUES(?,?,?,?)",
  )
  .run("legacy-chat", stamp, stamp, 77);
old
  .prepare(
    "INSERT INTO chat_messages(chat_session_id,created_at,role,visible_content) VALUES(?,?,?,?)",
  )
  .run("legacy-chat", stamp, "user", "Preserve this transcript.");
old
  .prepare(
    "INSERT INTO business_reports(id,chat_session_id,report_json,created_at,updated_at) VALUES(?,?,?,?,?)",
  )
  .run(
    "legacy-report",
    "legacy-chat",
    '{"overview":"Consented report"}',
    stamp,
    stamp,
  );
old
  .prepare(
    "INSERT INTO lead_consents(lead_id,chat_session_id,submission_id,share_report,privacy_version,consented_at) VALUES(?,?,?,?,?,?)",
  )
  .run(77, "legacy-chat", "legacy-consent", 1, "qa-v1", stamp);
old.exec(
  "CREATE TABLE contact_submission_receipts(submission_id TEXT PRIMARY KEY,fingerprint TEXT NOT NULL,lead_id INTEGER NOT NULL,created_at TEXT NOT NULL)",
);
old
  .prepare("INSERT INTO contact_submission_receipts VALUES(?,?,?,?)")
  .run("legacy-receipt", "unchanged", 77, stamp);
old.close();
const legacyBackup = path.join(root, "before.sqlite");
fs.copyFileSync(process.env.CRM_DB_PATH, legacyBackup);
const dbModule = await import("../lib/crm-db.js"),
  { getCrmDb, closeCrmDb, createContactLeadOnce } = dbModule;
const leads = await import("../lib/crm/leads.js"),
  clients = await import("../lib/crm/clients.js"),
  docs = await import("../lib/crm/documents.js"),
  bill = await import("../lib/crm/billing.js"),
  access = await import("../lib/crm/access.js"),
  core = await import("../lib/crm/core.js"),
  money = await import("../lib/crm/money.js"),
  files = await import("../lib/crm/files.js"),
  workspace = await import("../lib/crm/workspace.js");
const { applyCrmMigrations } = await import("../lib/crm/schema.js"),
  { localInstant } = await import("../lib/crm/dates.js"),
  { canAccess } = await import("../lib/crm/definitions.js");
const db = getCrmDb(),
  gates = [];
const check = (name, fn) => {
  fn();
  gates.push(name);
  console.log(`PASS ${name}`);
};
const {trustedCrmRequest}=await import('../lib/crm-auth.js');
check('Loopback origin aliases retain protocol/port checks and reject cross-site requests',()=>{
 const request=(origin,headers={})=>new Request('http://localhost:3201/api/crm/workspace',{method:'POST',headers:{origin,...headers}});
 assert.equal(trustedCrmRequest(request('http://127.0.0.1:3201')),true);
 assert.equal(trustedCrmRequest(request('http://[::1]:3201')),true);
 assert.equal(trustedCrmRequest(request('http://localhost:3202')),false);
 assert.equal(trustedCrmRequest(request('https://localhost:3201')),false);
 assert.equal(trustedCrmRequest(request('https://untrusted.example')),false);
 assert.equal(trustedCrmRequest(request('http://localhost:3201',{'sec-fetch-site':'cross-site'})),false);
});
let actor, lead, client, proposal, contract, invoice;
try {
  check(
    "Additive migration preserves IDs, intake receipts, transcripts, consents and advisor reports",
    () => {
      assert.equal(
        db.prepare("SELECT COUNT(*) n FROM crm_migrations").get().n,
        6,
      );
      applyCrmMigrations(db);
      assert.equal(
        db.prepare("SELECT COUNT(*) n FROM crm_migrations").get().n,
        6,
      );
      const l = leads.leadDetails(77);
      assert.equal(l.currency, null);
      assert.equal(l.amount_minor, null);
      assert.equal(l.estimated_value, 123.45);
      assert.equal(l.owner, "Historical owner");
      assert.equal(l.chat.id, "legacy-chat");
      assert.equal(l.consents.length, 1);
      assert.equal(l.advisorReports.length, 1);
      assert.equal(
        l.activities.filter((x) => x.kind === "legacy_note").length,
        1,
      );
      assert.equal(l.activities[0].actor_name, "Legacy import");
      assert.equal(
        db.prepare("SELECT visible_content FROM chat_messages").get()
          .visible_content,
        "Preserve this transcript.",
      );
      assert.equal(
        createContactLeadOnce({}, "legacy-receipt", "unchanged").lead.id,
        77,
      );
      assert.equal(
        db.prepare("PRAGMA integrity_check").get().integrity_check,
        "ok",
      );
    },
  );
  check(
    "Named owner, password hashing, last-admin protection and revocable opaque sessions",
    () => {
      actor = access.createUser(
        {
          name: "QA Administrator",
          email: "admin@example.test",
          password: "Fictional admin password 2026",
        },
        {
          id: "legacy-admin",
          name: "Workspace administrator",
          role: "admin",
          legacy: true,
        },
        true,
      );
      assert.throws(
        () =>
          access.createUser(
            { name: "Again" },
            { role: "admin", legacy: true },
            true,
          ),
        /already/,
      );
      assert.equal(access.loginUser(actor.email, "wrong"), null);
      const login = access.loginUser(
        actor.email,
        "Fictional admin password 2026",
      );
      assert.equal(access.sessionActor(login.token).id, actor.id);
      assert.notEqual(
        db.prepare("SELECT token_hash FROM crm_sessions").get().token_hash,
        login.token,
      );
      access.revokeSession(login.token);
      assert.equal(access.sessionActor(login.token), null);
      assert.throws(
        () => access.updateUser({ id: actor.id, role: "sales" }, actor),
        /administrator/,
      );
      const sales = access.createUser(
        {
          name: "QA Sales",
          email: "sales@example.test",
          role: "sales",
          password: "Fictional sales password",
        },
        actor,
      );
      const session = access.issueSession(sales.id);
      access.updateUser({ id: sales.id, active: false }, actor);
      assert.equal(access.sessionActor(session), null);
      assert.equal(canAccess("sales", "invoices", true), false);
      assert.equal(canAccess("sales", "invoices"), true);
      assert.equal(canAccess("finance", "leads"), false);
      assert.equal(canAccess("finance", "contracts", true), false);
      assert.equal(canAccess("finance", "invoices", true), true);
    },
  );
  check(
    "Independent decimal, quantity, discount and currency-precision examples",
    () => {
      const calc = (price, quantity, currency, discount = "0", tax = "0") =>
        money.calculateDocument(
          [{ description: "Fixture", unitPrice: price, quantity }],
          currency,
          discount,
          tax,
        );
      assert.equal(calc("0.01", "0.5", "USD").totalMinor, 1);
      assert.equal(calc("19.99", "3", "USD", "4.97", "7.5").totalMinor, 5913);
      assert.equal(calc("100", "1.25", "USD", "0", "5").totalMinor, 13125);
      assert.equal(calc("1.001", "2.5", "OMR").totalMinor, 2503);
      assert.equal(calc("5", "0.5", "JPY").totalMinor, 3);
      assert.equal(
        money.fromMinor(9007199254740991, "USD"),
        "90071992547409.91",
      );
      assert.throws(() => calc("1.001", "1", "USD"), /decimal/);
      assert.throws(() => calc("1", "0", "USD"), /greater/);
      assert.throws(() => calc("1", "1", "USD", "2"), /subtotal/);
      assert.throws(() => calc("1", "1", "USD", "0", "101"), /100/);
      assert.throws(() => calc("1", "1", "BOGUS"), /currency/i);
    },
  );
  check(
    "Timezone conversion rejects DST gaps and makes repeated times explicit",
    () => {
      assert.equal(
        localInstant("2026-12-04T16:00", "Asia/Karachi"),
        "2026-12-04T11:00:00.000Z",
      );
      assert.throws(
        () => localInstant("2026-03-08T02:30", "America/New_York"),
        /does not exist/,
      );
      assert.throws(
        () => localInstant("2026-11-01T01:30", "America/New_York"),
        /occurs twice/,
      );
      assert.equal(
        localInstant("2026-11-01T01:30", "America/New_York", "later"),
        "2026-11-01T06:30:00.000Z",
      );
      assert.throws(
        () => localInstant("2026-02-31T12:00", "Asia/Karachi"),
        /does not exist/,
      );
    },
  );
  check(
    "Full aggregates and cursor pagination include more than 250 leads and separate currencies",
    () => {
      core.transaction((connection) => {
        const insert = connection.prepare(
          "INSERT INTO leads(created_at,updated_at,name,source,currency,amount_minor) VALUES(?,?,?,?,?,?)",
        );
        for (let i = 0; i < 321; i++)
          insert.run(
            stamp,
            stamp,
            `Board QA ${i}`,
            "manual",
            i % 2 ? "OMR" : "USD",
            i % 2 ? 1000 : 100,
          );
      });
      const first = leads.board({ q: "Board QA", limit: 17 }, actor);
      assert.equal(first.total, 321);
      assert.equal(first.columns[0].count, 321);
      assert.deepEqual(
        first.columns[0].amounts
          .map((x) => [x.currency, x.amount_minor])
          .sort(),
        [
          ["OMR", 160000],
          ["USD", 16100],
        ],
      );
      const ids = [];
      let column = first.columns[0];
      while (true) {
        ids.push(...column.items.map((x) => x.id));
        if (!column.cursor) break;
        column = leads.board(
          { q: "Board QA", stage: "new", cursor: column.cursor, limit: 17 },
          actor,
        ).columns[0];
      }
      assert.equal(ids.length, 321);
      assert.equal(new Set(ids).size, 321);
      assert.equal("notes" in column.items[0], false);
      lead = leads.createLead(
        {
          name: "Release workflow QA",
          email: "workflow@example.test",
          company: "Fictional QA company",
        },
        actor,
      );
      const oldVersion = lead.version;
      lead = leads.moveLead(
        { id: lead.id, version: lead.version, stage: "contacted" },
        actor,
      );
      assert.throws(
        () =>
          leads.saveLead(
            { id: lead.id, version: oldVersion, name: "Stale" },
            actor,
          ),
        (e) => e.status === 409,
      );
      assert.throws(
        () =>
          leads.moveLead(
            { id: lead.id, version: lead.version, stage: "lost" },
            actor,
          ),
        /reason/,
      );
      lead = leads.moveLead(
        {
          id: lead.id,
          version: lead.version,
          stage: "lost",
          reason: "Fixture declined",
        },
        actor,
      );
      assert.equal(lead.lost_reason, "Fixture declined");
      lead = leads.moveLead(
        { id: lead.id, version: lead.version, stage: "scoping" },
        actor,
      );
      lead = leads.saveLead(
        { id: lead.id, version: lead.version, currency: "USD", amount: "100" },
        actor,
      );
      assert.equal(lead.amount_minor, 10000);
      lead = leads.archiveLead({ id: lead.id, version: lead.version }, actor);
      assert.equal(leads.board({ q: "Release workflow QA" }, actor).total, 0);
      lead = leads.archiveLead(
        { id: lead.id, version: lead.version, restore: true },
        actor,
      );
      assert.equal(lead.id, ids.at(-1) + 1);
    },
  );
  check(
    "Explicit client association, contact corrections and follow-up completion preserve links",
    () => {
      client = clients.clientFromLead(
        { lead_id: lead.id, version: lead.version },
        actor,
      );
      lead = leads.leadDetails(lead.id);
      assert.equal(lead.client_id, client.id);
      assert.equal(client.contacts.length, 1);
      client = clients.saveClient(
        {
          ...client,
          billing_address: "1 Fixture Lane\nTest City",
          currency: "USD",
        },
        actor,
      );
      const c = client.contacts[0];
      client = clients.addContact(
        { ...c, title: "Operations", client_id: client.id },
        actor,
      );
      assert.equal(client.contacts[0].title, "Operations");
      assert.throws(
        () =>
          clients.addContact(
            { name: "Another name", email: c.email, client_id: client.id },
            actor,
          ),
        /already exists/,
      );
      const task = leads.saveTask(
        {
          lead_id: lead.id,
          client_id: client.id,
          title: "Fixture follow-up",
          due_local: "2026-01-03T12:00",
        },
        actor,
      );
      const t = leads.leadDetails(lead.id).tasks.find((x) => x.id === task.id);
      assert.equal(t.due_at, "2026-01-03T07:00:00.000Z");
      leads.saveTask({ id: t.id, version: t.version, complete: true }, actor);
      assert.ok(
        leads.leadDetails(lead.id).tasks.find((x) => x.id === t.id)
          .completed_at,
      );
      workspace.saveBusiness(
        {
          legalName: "Fictional QA Entity",
          address: "Fixture address",
          email: "issuer@example.test",
          timezone: "Asia/Karachi",
          currency: "USD",
          approved: true,
        },
        actor,
      );
    },
  );
  check(
    "Action receipts prevent duplicates and reject changed-payload retries",
    () => {
      const conversion = core.once(
        actor,
        "nested-intake-fixture",
        { name: "Nested QA" },
        () =>
          dbModule.createOrUpdateLead({
            name: "Nested QA",
            email: "nested@example.test",
            source: "manual",
          }),
      );
      assert.ok(conversion.id);
      assert.equal(
        db
          .prepare("SELECT COUNT(*) n FROM leads WHERE email=?")
          .get("nested@example.test").n,
        1,
      );
      const payload = { value: 1 };
      let n = 0;
      const result = core.once(actor, "fixture-action-1", payload, () => ({
        n: ++n,
      }));
      assert.deepEqual(
        core.once(actor, "fixture-action-1", payload, () => ({ n: ++n })),
        result,
      );
      assert.equal(n, 1);
      assert.throws(
        () => core.once(actor, "fixture-action-1", { value: 2 }, () => ({})),
        (e) => e.status === 409,
      );
    },
  );
  check(
    "Accepted proposal transfers agreed snapshot; signing requires protected evidence",
    () => {
      proposal = docs.saveDocument(
        {
          kind: "proposal",
          client_id: client.id,
          lead_id: lead.id,
          currency: "USD",
          lineItems: [
            {
              description: "Agreed implementation",
              quantity: "1.25",
              unitPrice: "100",
            },
          ],
          taxRate: "5",
          scope: "Fixture deliverables",
          terms: "Fixture reviewed terms",
        },
        actor,
      );
      const snapshot = docs.documentVersion(proposal.id, 1);
      proposal = docs.transitionDocument(
        { id: proposal.id, version: proposal.version, status: "ready" },
        actor,
      );
      proposal = docs.transitionDocument(
        { id: proposal.id, version: proposal.version, status: "sent" },
        actor,
      );
      const number = proposal.number;
      assert.throws(
        () =>
          docs.saveDocument(
            {
              id: proposal.id,
              version: proposal.version,
              title: "Rewrite issued",
            },
            actor,
          ),
        /immutable/,
      );
      proposal = docs.transitionDocument(
        { id: proposal.id, version: proposal.version, status: "accepted" },
        actor,
      );
      assert.equal(proposal.number, number);
      contract = docs.saveDocument(
        { kind: "contract", source_id: proposal.id },
        actor,
      );
      assert.equal(contract.total_minor, 13125);
      assert.equal(contract.content.scope, proposal.content.scope);
      assert.equal(contract.content.client.name, client.name);
      client = clients.saveClient(
        {
          ...clients.clientDetails(client.id, actor),
          name: "Renamed later client",
        },
        actor,
      );
      assert.equal(
        docs.documentDetails(proposal.id).content.client.name,
        "Fictional QA company",
      );
      assert.deepEqual(docs.documentVersion(proposal.id, 1), snapshot);
      contract = docs.transitionDocument(
        { id: contract.id, version: contract.version, status: "ready" },
        actor,
      );
      contract = docs.transitionDocument(
        { id: contract.id, version: contract.version, status: "sent" },
        actor,
      );
      assert.throws(
        () =>
          docs.transitionDocument(
            {
              id: contract.id,
              version: contract.version,
              status: "signed",
              signer_name: "QA",
              signer_email: "qa@example.test",
            },
            actor,
          ),
        /Attach/,
      );
      const bytes = Buffer.from("%PDF-1.4\nFixture signing evidence\n%%EOF");
      const file = files.uploadFile(
        contract.id,
        "signature",
        { name: "../../signed.pdf", type: "application/pdf" },
        bytes,
        actor,
      );
      assert.equal(files.fileRecord(file.id).name, "signed.pdf");
      assert.equal(
        files.uploadFile(
          contract.id,
          "signature",
          { name: "again.pdf", type: "application/pdf" },
          bytes,
          actor,
        ).id,
        file.id,
      );
      assert.deepEqual(
        files.downloadFile(files.fileRecord(file.id), actor),
        bytes,
      );
      assert.throws(
        () =>
          files.uploadFile(
            contract.id,
            "signature",
            { name: "x.pdf", type: "application/pdf" },
            Buffer.from("not a valid PDF"),
            actor,
          ),
        /contents/,
      );
      contract = docs.transitionDocument(
        {
          id: contract.id,
          version: contract.version,
          status: "signed",
          signer_name: "QA Signer",
          signer_email: "qa@example.test",
          evidence_file_id: file.id,
        },
        actor,
      );
      assert.equal(contract.status, "signed");
      invoice = docs.saveDocument(
        { kind: "invoice", source_id: contract.id, due_date: docs.today() },
        actor,
      );
      assert.equal(invoice.total_minor, 13125);
      invoice = docs.transitionDocument(
        { id: invoice.id, version: invoice.version, status: "issued" },
        actor,
      );
      assert.match(invoice.number, /PV-I-/);
      assert.equal(invoice.displayStatus, "awaiting_payment");
    },
  );
  check(
    "Partial/final settlement, unapplied funds, duplicate references, release, credits and reversals reconcile",
    () => {
      invoice = bill.recordPayment(
        {
          document_id: invoice.id,
          version: invoice.version,
          amount: "50",
          paid_date: docs.today(),
          method: "bank",
          reference: "QA-PARTIAL",
          verified: true,
        },
        actor,
      );
      assert.equal(invoice.paidMinor, 5000);
      assert.equal(invoice.balanceMinor, 8125);
      assert.equal(invoice.displayStatus, "part_paid");
      assert.throws(
        () =>
          bill.recordPayment(
            {
              document_id: invoice.id,
              version: invoice.version,
              amount: "50",
              paid_date: docs.today(),
              method: "bank",
              reference: "qa-partial",
              verified: true,
            },
            actor,
          ),
        (e) => e.status === 409,
      );
      invoice = bill.recordPayment(
        {
          document_id: invoice.id,
          version: invoice.version,
          amount: "100",
          paid_date: docs.today(),
          method: "bank",
          reference: "QA-FINAL",
          verified: true,
        },
        actor,
      );
      assert.equal(invoice.balanceMinor, 0);
      assert.equal(invoice.displayStatus, "paid");
      const receipt = invoice.payments.find((x) => x.reference === "QA-FINAL");
      assert.equal(receipt.amount_minor - receipt.allocated_minor, 1875);
      assert.throws(
        () =>
          docs.transitionDocument(
            {
              id: invoice.id,
              version: invoice.version,
              status: "voided",
              reason: "Cannot void paid",
            },
            actor,
          ),
        /Release/,
      );
      const allocation = invoice.allocations.find(
        (x) => x.payment_id === receipt.id,
      );
      invoice = bill.releaseAllocation(
        {
          allocation_id: allocation.id,
          version: invoice.version,
          reason: "Fixture correction",
        },
        actor,
      );
      assert.equal(invoice.balanceMinor, 8125);
      assert.ok(
        db
          .prepare("SELECT released_at FROM crm_allocations WHERE id=?")
          .get(allocation.id).released_at,
      );
      invoice = bill.creditInvoice(
        {
          id: invoice.id,
          version: invoice.version,
          amount: "10",
          reason: "Fixture scope reduction",
        },
        actor,
      );
      assert.equal(invoice.balanceMinor, 7125);
      assert.equal(invoice.creditMinor, 1000);
      assert.equal(invoice.credits.length, 1);
      invoice = bill.recordPayment(
        {
          document_id: invoice.id,
          version: invoice.version,
          payment_id: receipt.id,
          allocate_amount: "71.25",
        },
        actor,
      );
      assert.equal(invoice.balanceMinor, 0);
      bill.reversePayment(
        { payment_id: receipt.id, reason: "Fixture reversal" },
        actor,
      );
      invoice = docs.documentDetails(invoice.id);
      assert.equal(invoice.balanceMinor, 7125);
      assert.ok(invoice.payments.find((x) => x.id === receipt.id).reversed_at);
      assert.equal(invoice.allocations.length, 3);
    },
  );
  check(
    "Document counts and filters remain accurate beyond 1,000 records",
    () => {
      const row = db
        .prepare("SELECT * FROM crm_documents WHERE id=?")
        .get(proposal.id);
      core.transaction((connection) => {
        const insert = connection.prepare(
          "INSERT INTO crm_documents(id,kind,client_id,title,status,currency,content_json,total_minor,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)",
        );
        for (let i = 0; i < 1005; i++)
          insert.run(
            `large-list-${i}`,
            "proposal",
            client.id,
            `Bulk QA ${i}`,
            "draft",
            "USD",
            row.content_json,
            row.total_minor,
            stamp,
            stamp,
          );
      });
      const page = docs.listDocuments({
        kind: "proposal",
        q: "Bulk QA",
        offset: 1000,
        limit: 50,
      });
      assert.equal(page.total, 1005);
      assert.equal(page.items.length, 5);
      assert.equal(
        docs.listDocuments({ kind: "invoice", status: "part_paid" }).total,
        1,
      );
    },
  );
  check(
    "Accounts remains DIP without ledger tables or fabricated accounting",
    () => {
      const tables = db
        .prepare("SELECT name FROM sqlite_master WHERE type='table'")
        .all()
        .map((x) => x.name);
      assert.equal(
        tables.some((x) => /ledger|journal|bank_account/.test(x)),
        false,
      );
      assert.ok(
        workspace.summary(actor).billing.currencies.every((x) => x.currency),
      );
    },
  );
  await backup(db, path.join(root, "verified-online-backup.sqlite"));
  check(
    "Online backup integrity and code-rollback compatibility with preserved post-upgrade intake",
    () => {
      const copy = new DatabaseSync(
        path.join(root, "verified-online-backup.sqlite"),
      );
      assert.equal(
        copy.prepare("PRAGMA integrity_check").get().integrity_check,
        "ok",
      );
      assert.equal(
        copy.prepare("SELECT id FROM leads WHERE id=77").get().id,
        77,
      );
      copy.close();
    },
  );
  closeCrmDb();
  const oldCode = source
    .replaceAll("from './", "from '" + pathToFileURL(path.resolve("lib")).href + "/")
    .replace(/import \{ applyCrmMigrations \} from '[^']+';/, "")
    .replace("if (input.intake) assignIntake(db,leadId,input,serviceSlug,linkedSession,inferred && !!linkedSession,now);", "")
    .replace("  applyCrmMigrations(db);", "");
  const oldFile = path.join(root, "legacy-crm-db.mjs");
  fs.writeFileSync(oldFile, oldCode);
  const oldModule = await import(pathToFileURL(oldFile));
  check(
    "Old code can read migrated database and preserve new enquiry receipts during rollback",
    () => {
      assert.equal(oldModule.getLeadById(77).name, "Legacy lead");
      const fresh = oldModule.createContactLeadOnce(
        {
          name: "Rollback QA",
          email: "rollback@example.test",
          projectType: "other",
        },
        "rollback-receipt",
        "rollback-fingerprint",
      );
      assert.ok(fresh.lead.id);
      assert.equal(
        oldModule.createContactLeadOnce({}, "legacy-receipt", "unchanged").lead
          .id,
        77,
      );
      oldModule.closeCrmDb();
      assert.ok(
        getCrmDb()
          .prepare("SELECT sort_rank FROM leads WHERE id=?")
          .get(fresh.lead.id).sort_rank,
      );
    },
  );
  access.disableLegacy(actor);
  check(
    "Shared sign-in can be explicitly disabled after named access is verified",
    () => assert.equal(access.legacyEnabled(), false),
  );
  console.log(
    `CRM domain gates passed: ${gates.length}. Isolated evidence: ${root}`,
  );
} finally {
  closeCrmDb();
}
