import { DEFAULT_OWNERS } from "./definitions.js";

export function applyCrmMigrations(db) {
  applyWorkspaceMigrations(db);
  applyFifthMigration(db);
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=6").get()) return;
  db.exec("BEGIN IMMEDIATE");
  try {
    if (!db.prepare("SELECT version FROM crm_migrations WHERE version=6").get()) {
      db.exec(`
        CREATE TABLE crm_sms_events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          lead_id INTEGER REFERENCES leads(id), contact_id TEXT REFERENCES crm_contacts(id),
          recipient_email TEXT, phone TEXT,
          sender TEXT NOT NULL, purpose TEXT NOT NULL,
          status TEXT NOT NULL CHECK (status IN ('granted','not_granted','revoked')),
          created_at TEXT NOT NULL, source TEXT NOT NULL, page_url TEXT,
          wording TEXT, wording_version TEXT, submission_id TEXT UNIQUE,
          actor_id TEXT, actor_name TEXT, reason TEXT, provider_event_id TEXT UNIQUE,
          CHECK (status='not_granted' OR phone IS NOT NULL),
          CHECK (status!='granted' OR (lead_id IS NOT NULL AND recipient_email IS NOT NULL
            AND wording IS NOT NULL AND wording_version IS NOT NULL AND submission_id IS NOT NULL))
        );
        CREATE INDEX crm_sms_person ON crm_sms_events(lead_id,recipient_email,phone,id DESC);
        CREATE INDEX crm_sms_number ON crm_sms_events(phone,sender,purpose,id DESC);
        CREATE INDEX crm_sms_contact ON crm_sms_events(contact_id,id DESC);
        CREATE TRIGGER crm_sms_immutable_update BEFORE UPDATE ON crm_sms_events
          BEGIN SELECT RAISE(ABORT,'SMS evidence is append-only'); END;
        CREATE TRIGGER crm_sms_immutable_delete BEFORE DELETE ON crm_sms_events
          BEGIN SELECT RAISE(ABORT,'SMS evidence is append-only'); END;
      `);
      db.prepare("INSERT INTO crm_migrations VALUES(6,?)").run(new Date().toISOString());
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function applyFifthMigration(db) {
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=5").get()) return;
  db.exec("BEGIN IMMEDIATE");
  try {
    if (!db.prepare("SELECT version FROM crm_migrations WHERE version=5").get()) {
      for (const column of ["entry_path_at_submit", "offer_id", "attribution_basis", "first_human_reply_at",
        "first_qualified_at", "first_proposal_at", "first_won_at", "exclusion_reason", "notification_failed_at"]) {
        db.exec("ALTER TABLE leads ADD COLUMN " + column + " TEXT");
      }
      db.exec("CREATE INDEX leads_acquisition ON leads(session_id,attribution_basis)");
      db.prepare("INSERT INTO crm_migrations VALUES(5,?)").run(new Date().toISOString());
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function applyWorkspaceMigrations(db) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS crm_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)",
  );
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=1").get()) {
    applySecondMigration(db);
    return;
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    if (
      db.prepare("SELECT version FROM crm_migrations WHERE version=1").get()
    ) {
      db.exec("COMMIT");
      applySecondMigration(db);
      return;
    }
    const columns = new Set(
      db
        .prepare("PRAGMA table_info(leads)")
        .all()
        .map((x) => x.name),
    );
    for (const [name, type] of Object.entries({
      client_id: "TEXT",
      contact_id: "TEXT",
      currency: "TEXT",
      amount_minor: "INTEGER",
      owner_id: "TEXT",
      owner_user_id: "TEXT",
      sort_rank: "INTEGER",
      version: "INTEGER NOT NULL DEFAULT 1",
      archived_at: "TEXT",
      archived_by: "TEXT",
      lost_reason: "TEXT NOT NULL DEFAULT ''",
    })) {
      if (!columns.has(name))
        db.exec(`ALTER TABLE leads ADD COLUMN ${name} ${type}`);
    }
    db.exec(`
      CREATE TABLE crm_users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL CHECK(role IN ('admin','sales','finance')), password_hash TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL);
      CREATE TABLE crm_sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES crm_users(id), created_at TEXT NOT NULL, expires_at TEXT NOT NULL, revoked_at TEXT);
      CREATE INDEX crm_sessions_user ON crm_sessions(user_id);
      CREATE TABLE crm_owners (id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, user_id TEXT REFERENCES crm_users(id), active INTEGER NOT NULL DEFAULT 1);
      CREATE TABLE crm_settings (key TEXT PRIMARY KEY, value_json TEXT NOT NULL);
      CREATE TABLE crm_clients (id TEXT PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL DEFAULT 'company', email TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '', billing_address TEXT NOT NULL DEFAULT '', currency TEXT, notes TEXT NOT NULL DEFAULT '', version INTEGER NOT NULL DEFAULT 1, archived_at TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
      CREATE TABLE crm_contacts (id TEXT PRIMARY KEY, client_id TEXT NOT NULL REFERENCES crm_clients(id), name TEXT NOT NULL, email TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '', title TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL);
      CREATE INDEX crm_contacts_client ON crm_contacts(client_id);
      CREATE TABLE crm_activities (id INTEGER PRIMARY KEY AUTOINCREMENT, lead_id INTEGER REFERENCES leads(id), client_id TEXT REFERENCES crm_clients(id), document_id TEXT, actor_id TEXT, actor_name TEXT NOT NULL, kind TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE INDEX crm_activities_lead ON crm_activities(lead_id,id);
      CREATE INDEX crm_activities_client ON crm_activities(client_id,id);
      CREATE INDEX crm_activities_document ON crm_activities(document_id,id);
      CREATE TABLE crm_tasks (id TEXT PRIMARY KEY, lead_id INTEGER REFERENCES leads(id), client_id TEXT REFERENCES crm_clients(id), title TEXT NOT NULL, owner_id TEXT REFERENCES crm_owners(id), due_at TEXT NOT NULL, completed_at TEXT, version INTEGER NOT NULL DEFAULT 1, created_by TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE INDEX crm_tasks_due ON crm_tasks(completed_at,due_at,lead_id);
      CREATE TABLE crm_saved_views (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES crm_users(id), name TEXT NOT NULL, filters_json TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE TABLE crm_documents (id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN ('proposal','contract','invoice')), client_id TEXT NOT NULL REFERENCES crm_clients(id), lead_id INTEGER REFERENCES leads(id), source_id TEXT REFERENCES crm_documents(id), title TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'draft', currency TEXT NOT NULL, number TEXT UNIQUE, revision INTEGER NOT NULL DEFAULT 1, version INTEGER NOT NULL DEFAULT 1, content_json TEXT NOT NULL, total_minor INTEGER NOT NULL, due_date TEXT, issued_at TEXT, evidence_file_id TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
      CREATE INDEX crm_documents_client ON crm_documents(client_id,kind,created_at);
      CREATE INDEX crm_documents_lead ON crm_documents(lead_id,created_at);
      CREATE TABLE crm_document_versions (id TEXT PRIMARY KEY, document_id TEXT NOT NULL REFERENCES crm_documents(id), revision INTEGER NOT NULL, snapshot_json TEXT NOT NULL, actor_id TEXT NOT NULL, created_at TEXT NOT NULL, UNIQUE(document_id,revision));
      CREATE TABLE crm_templates (id TEXT PRIMARY KEY, kind TEXT NOT NULL, name TEXT NOT NULL, body TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1, archived_at TEXT);
      CREATE TABLE crm_sequences (kind TEXT NOT NULL, year TEXT NOT NULL, next_value INTEGER NOT NULL, PRIMARY KEY(kind,year));
      CREATE TABLE crm_payments (id TEXT PRIMARY KEY, client_id TEXT NOT NULL REFERENCES crm_clients(id), currency TEXT NOT NULL, amount_minor INTEGER NOT NULL CHECK(amount_minor>0), paid_date TEXT NOT NULL, method TEXT NOT NULL, reference TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', evidence_file_id TEXT, verified_by TEXT NOT NULL, reversed_at TEXT, reversal_reason TEXT, created_at TEXT NOT NULL);
      CREATE UNIQUE INDEX crm_payment_reference ON crm_payments(method,reference) WHERE reference!='';
      CREATE TABLE crm_allocations (id TEXT PRIMARY KEY, payment_id TEXT NOT NULL REFERENCES crm_payments(id), document_id TEXT NOT NULL REFERENCES crm_documents(id), amount_minor INTEGER NOT NULL CHECK(amount_minor>0), created_at TEXT NOT NULL);
      CREATE INDEX crm_allocations_document ON crm_allocations(document_id,payment_id);
      CREATE TABLE crm_files (id TEXT PRIMARY KEY, document_id TEXT NOT NULL REFERENCES crm_documents(id), name TEXT NOT NULL, mime TEXT NOT NULL, size INTEGER NOT NULL, sha256 TEXT NOT NULL, storage_name TEXT NOT NULL UNIQUE, purpose TEXT NOT NULL, actor_id TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE TABLE crm_action_receipts (key TEXT PRIMARY KEY, actor_id TEXT NOT NULL, fingerprint TEXT NOT NULL, result_json TEXT NOT NULL, created_at TEXT NOT NULL);
      UPDATE leads SET sort_rank=id*1024 WHERE sort_rank IS NULL;
      CREATE INDEX crm_leads_board ON leads(archived_at,status,sort_rank,id);
      CREATE INDEX crm_leads_client ON leads(client_id);
      CREATE TRIGGER crm_lead_insert_rank AFTER INSERT ON leads WHEN NEW.sort_rank IS NULL BEGIN
        UPDATE leads SET sort_rank=(SELECT COALESCE(MAX(sort_rank),0)+1024 FROM leads WHERE id!=NEW.id) WHERE id=NEW.id;
      END;
      INSERT INTO crm_activities(lead_id,actor_name,kind,body,created_at)
        SELECT id,'Legacy import','legacy_note',notes,strftime('%Y-%m-%dT%H:%M:%fZ','now') FROM leads WHERE notes!='';
    `);
    const names = new Set([
      ...DEFAULT_OWNERS,
      ...db
        .prepare("SELECT DISTINCT owner FROM leads WHERE owner!=''")
        .all()
        .map((x) => x.owner),
    ]);
    let sequence = 0;
    for (const name of names) {
      const id = `owner-${++sequence}`;
      db.prepare("INSERT INTO crm_owners(id,name) VALUES(?,?)").run(id, name);
      db.prepare("UPDATE leads SET owner_id=? WHERE owner=?").run(id, name);
    }
    db.prepare("INSERT INTO crm_migrations VALUES(1,?)").run(
      new Date().toISOString(),
    );
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  applySecondMigration(db);
}

function applySecondMigration(db) {
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=2").get()) {
    applyThirdMigration(db);
    return;
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    if (
      db.prepare("SELECT version FROM crm_migrations WHERE version=2").get()
    ) {
      db.exec("COMMIT");
      applyThirdMigration(db);
      return;
    }
    db.exec(`ALTER TABLE crm_documents ADD COLUMN status_date TEXT;
      CREATE TABLE crm_credits (id TEXT PRIMARY KEY, document_id TEXT NOT NULL REFERENCES crm_documents(id), number TEXT NOT NULL UNIQUE, amount_minor INTEGER NOT NULL CHECK(amount_minor>0), reason TEXT NOT NULL, actor_id TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE INDEX crm_credits_document ON crm_credits(document_id);
      CREATE TRIGGER crm_legacy_lead_version AFTER UPDATE ON leads WHEN NEW.version=OLD.version BEGIN
        UPDATE leads SET version=version+1 WHERE id=NEW.id;
      END;`);
    db.prepare("INSERT INTO crm_migrations VALUES(2,?)").run(
      new Date().toISOString(),
    );
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  applyThirdMigration(db);
}
function applyThirdMigration(db) {
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=3").get()) {
    applyFourthMigration(db);
    return;
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    if (
      db.prepare("SELECT version FROM crm_migrations WHERE version=3").get()
    ) {
      db.exec("COMMIT");
      applyFourthMigration(db);
      return;
    }
    db.exec(
      "ALTER TABLE crm_allocations ADD COLUMN released_at TEXT; ALTER TABLE crm_allocations ADD COLUMN release_reason TEXT;",
    );
    db.prepare("INSERT INTO crm_migrations VALUES(3,?)").run(
      new Date().toISOString(),
    );
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  applyFourthMigration(db);
}

function applyFourthMigration(db) {
  if (db.prepare("SELECT version FROM crm_migrations WHERE version=4").get())
    return;
  db.exec("BEGIN IMMEDIATE");
  try {
    if (
      db.prepare("SELECT version FROM crm_migrations WHERE version=4").get()
    ) {
      db.exec("COMMIT");
      return;
    }
    db.exec(`ALTER TABLE crm_contacts ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
      ALTER TABLE crm_contacts ADD COLUMN archived_at TEXT;
      CREATE INDEX crm_documents_list ON crm_documents(kind,created_at,id);
      CREATE INDEX crm_leads_owner_due ON leads(archived_at,owner_id,status);
      CREATE INDEX crm_tasks_owner ON crm_tasks(owner_id,completed_at,due_at);`);
    db.prepare("INSERT INTO crm_migrations VALUES(4,?)").run(
      new Date().toISOString(),
    );
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
