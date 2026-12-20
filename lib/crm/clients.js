import { smsDetails } from "./sms-events.js";
import { getCrmDb } from "../crm-db.js";
import { currencyScale } from "./definitions.js";
import {
  ensure,
  text,
  now,
  id,
  plain,
  transaction,
  version,
  activity,
} from "./core.js";
export function listClients(query = {}) {
  const q = `%${text(query.q, 120)}%`,
    limit = Math.min(100, Math.max(1, Number(query.limit) || 50)),
    offset = Math.max(0, Number(query.offset) || 0);
  const where = `${query.archived === "true" ? "archived_at IS NOT NULL" : "archived_at IS NULL"} AND (name LIKE ? OR email LIKE ?)`;
  const db = getCrmDb();
  return {
    items: db
      .prepare(
        `SELECT id,name,kind,email,phone,currency,version,archived_at FROM crm_clients WHERE ${where} ORDER BY name,id LIMIT ? OFFSET ?`,
      )
      .all(q, q, limit, offset)
      .map(plain),
    total: db
      .prepare(`SELECT count(*) AS n FROM crm_clients WHERE ${where}`)
      .get(q, q).n,
  };
}
export function clientDetails(clientId, actor, includeSms = false) {
  const db = getCrmDb(),
    client = plain(
      db.prepare("SELECT * FROM crm_clients WHERE id=?").get(clientId),
    );
  ensure(client, "Client not found.", 404);
  if (actor.role === "finance") client.notes = "";
  return {
    ...client,
    contacts: db
      .prepare(
        "SELECT * FROM crm_contacts WHERE client_id=? ORDER BY archived_at,name",
      )
      .all(clientId)
      .map(person => includeSms
        ? { ...person, sms: smsDetails(db, person, actor, "contact") }
        : plain(person)),
    deals: db
      .prepare(
        "SELECT id,name,service_slug,status,currency,amount_minor,archived_at FROM leads WHERE client_id=? ORDER BY created_at DESC",
      )
      .all(clientId)
      .map(plain),
    documents: db
      .prepare(
        "SELECT id,kind,title,number,status,currency,total_minor FROM crm_documents WHERE client_id=? ORDER BY created_at DESC",
      )
      .all(clientId)
      .map(plain),
    activities: db
      .prepare(
        "SELECT * FROM crm_activities WHERE client_id=? AND (?!='finance' OR (lead_id IS NULL AND kind NOT IN ('note','legacy_note'))) ORDER BY id DESC LIMIT 100",
      )
      .all(clientId, actor.role)
      .map(plain),
    tasks: db
      .prepare(
        "SELECT * FROM crm_tasks WHERE client_id=? AND (?!='finance' OR lead_id IS NULL) ORDER BY completed_at,due_at",
      )
      .all(clientId, actor.role)
      .map(plain),
  };
}
export function saveClient(input, actor) {
  return transaction((db) => {
    const row = input.id
      ? db.prepare("SELECT * FROM crm_clients WHERE id=?").get(input.id)
      : null;
    if (input.id) version(row, input.version);
    const name = text(input.name, 160);
    ensure(name, "Enter the client name.");
    const kind = input.kind || "company";
    ensure(["company", "individual"].includes(kind), "Invalid client type.");
    const email = text(input.email, 254).toLowerCase();
    ensure(
      !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      "Enter a valid email.",
    );
    const currency = input.currency || null;
    if (currency) currencyScale(currency);
    const clientId = row?.id || id(),
      values = [
        name,
        kind,
        email,
        text(input.phone, 60),
        text(input.billing_address, 2000),
        currency,
        actor.role === "finance" && row ? row.notes : text(input.notes, 5000),
        now(),
      ];
    if (row)
      db.prepare(
        "UPDATE crm_clients SET name=?,kind=?,email=?,phone=?,billing_address=?,currency=?,notes=?,updated_at=?,version=version+1 WHERE id=?",
      ).run(...values, clientId);
    else
      db.prepare(
        "INSERT INTO crm_clients(name,kind,email,phone,billing_address,currency,notes,updated_at,id,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)",
      ).run(...values, clientId, now());
    activity(
      db,
      actor,
      row ? "client_updated" : "client_created",
      `${row ? "Updated" : "Created"} client ${name}.`,
      { clientId },
    );
    return clientDetails(clientId, actor);
  });
}
export function clientFromLead(input, actor) {
  return transaction((db) => {
    const lead = db
      .prepare("SELECT * FROM leads WHERE id=?")
      .get(input.lead_id);
    version(lead, input.version);
    if (lead.client_id) return clientDetails(lead.client_id, actor);
    const client = saveClient(
      {
        name: lead.company || lead.name || lead.email,
        kind: lead.company ? "company" : "individual",
        email: lead.email,
        phone: lead.phone,
        currency: lead.currency,
      },
      actor,
    );
    const contactId = id();
    db.prepare(
      "INSERT INTO crm_contacts(id,client_id,name,email,phone,created_at) VALUES(?,?,?,?,?,?)",
    ).run(
      contactId,
      client.id,
      lead.name || lead.email || "Primary contact",
      lead.email,
      lead.phone,
      now(),
    );
    db.prepare(
      "UPDATE leads SET client_id=?,contact_id=?,version=version+1,updated_at=? WHERE id=?",
    ).run(client.id, contactId, now(), lead.id);
    activity(db, actor, "client_linked", `Linked client ${client.name}.`, {
      leadId: lead.id,
      clientId: client.id,
    });
    return clientDetails(client.id, actor);
  });
}
export function addContact(input, actor) {
  return transaction((db) => {
    const client = db
      .prepare("SELECT * FROM crm_clients WHERE id=?")
      .get(input.client_id);
    ensure(client, "Client not found.", 404);
    const old = input.id
      ? db
          .prepare("SELECT * FROM crm_contacts WHERE id=? AND client_id=?")
          .get(input.id, input.client_id)
      : null;
    if (input.id) version(old, input.version);
    const name = text(input.name, 160),
      email = text(input.email, 254).toLowerCase();
    ensure(name, "Enter a contact name.");
    ensure(
      !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      "Invalid contact email.",
    );
    const duplicate = db
      .prepare(
        "SELECT id FROM crm_contacts WHERE client_id=? AND id!=? AND archived_at IS NULL AND ((?!='' AND email=?) OR (name=? AND phone=?))",
      )
      .get(
        client.id,
        input.id || "",
        email,
        email,
        name,
        text(input.phone, 60),
      );
    ensure(!duplicate, "This contact already exists for the client.", 409);
    if (old)
      db.prepare(
        "UPDATE crm_contacts SET name=?,email=?,phone=?,title=?,archived_at=?,version=version+1 WHERE id=?",
      ).run(
        name,
        email,
        text(input.phone, 60),
        text(input.title, 100),
        input.archived ? now() : null,
        old.id,
      );
    else
      db.prepare(
        "INSERT INTO crm_contacts(id,client_id,name,email,phone,title,created_at) VALUES(?,?,?,?,?,?,?)",
      ).run(
        id(),
        client.id,
        name,
        email,
        text(input.phone, 60),
        text(input.title, 100),
        now(),
      );
    db.prepare(
      "UPDATE crm_clients SET version=version+1,updated_at=? WHERE id=?",
    ).run(now(), client.id);
    activity(
      db,
      actor,
      old ? "contact_updated" : "contact_added",
      `${input.archived ? "Archived" : old ? "Updated" : "Added"} contact ${name}.`,
      { clientId: client.id },
    );
    return clientDetails(client.id, actor);
  });
}
export function archiveClient(input, actor) {
  return transaction((db) => {
    const row = db
      .prepare("SELECT * FROM crm_clients WHERE id=?")
      .get(input.id);
    version(row, input.version);
    db.prepare(
      "UPDATE crm_clients SET archived_at=?,updated_at=?,version=version+1 WHERE id=?",
    ).run(input.restore ? null : now(), now(), row.id);
    activity(
      db,
      actor,
      input.restore ? "client_restored" : "client_archived",
      input.restore ? "Restored client." : "Archived client.",
      { clientId: row.id },
    );
    return clientDetails(row.id, actor);
  });
}
