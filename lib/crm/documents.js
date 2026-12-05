import { getCrmDb } from "../crm-db.js";
import { calculateDocument } from "./money.js";
import {
  ensure,
  text,
  now,
  id,
  plain,
  transaction,
  version,
  activity,
  setting,
  dateOnly,
} from "./core.js";

export function today() {
  const zone = setting("business", {}).timezone || "Asia/Karachi";
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}
export function invoiceBalance(db, document) {
  const paidMinor = db
    .prepare(
      "SELECT COALESCE(SUM(a.amount_minor),0) AS n FROM crm_allocations a JOIN crm_payments p ON p.id=a.payment_id WHERE a.document_id=? AND p.reversed_at IS NULL AND a.released_at IS NULL",
    )
    .get(document.id).n;
  const creditMinor = db
    .prepare(
      "SELECT COALESCE(SUM(amount_minor),0) AS n FROM crm_credits WHERE document_id=?",
    )
    .get(document.id).n;
  const balanceMinor = document.total_minor - paidMinor - creditMinor;
  let displayStatus = document.status;
  if (document.status === "issued")
    displayStatus =
      balanceMinor === 0
        ? "paid"
        : document.due_date && document.due_date < today()
          ? "overdue"
          : paidMinor
            ? "part_paid"
            : "awaiting_payment";
  return { paidMinor, creditMinor, balanceMinor, displayStatus };
}
export function listDocuments(query = {}) {
  const db = getCrmDb(),
    kind = query.kind;
  ensure(
    ["proposal", "contract", "invoice"].includes(kind),
    "Invalid document type.",
  );
  const args = [kind],
    conditions = ["d.kind=?"];
  if (query.client_id) {
    conditions.push("d.client_id=?");
    args.push(query.client_id);
  }
  if (query.lead_id) {
    conditions.push("d.lead_id=?");
    args.push(Number(query.lead_id));
  }
  if (query.q) {
    conditions.push("(d.title LIKE ? OR d.number LIKE ? OR c.name LIKE ?)");
    const q = `%${text(query.q, 120)}%`;
    args.push(q, q, q);
  }
  const base = `WITH totals AS (
    SELECT d.id,d.kind,d.client_id,d.lead_id,d.title,d.number,d.status,d.status_date,d.currency,d.total_minor,d.due_date,d.created_at,d.version,c.name AS client_name,
      COALESCE((SELECT SUM(a.amount_minor) FROM crm_allocations a JOIN crm_payments p ON p.id=a.payment_id WHERE a.document_id=d.id AND a.released_at IS NULL AND p.reversed_at IS NULL),0) AS paidMinor,
      COALESCE((SELECT SUM(amount_minor) FROM crm_credits WHERE document_id=d.id),0) AS creditMinor
    FROM crm_documents d JOIN crm_clients c ON c.id=d.client_id WHERE ${conditions.join(" AND ")}
  ), balances AS (SELECT *,total_minor-paidMinor-creditMinor AS balanceMinor FROM totals), records AS (
    SELECT *,CASE WHEN status!='issued' THEN status WHEN balanceMinor=0 THEN 'paid' WHEN due_date<? THEN 'overdue' WHEN paidMinor>0 THEN 'part_paid' ELSE 'awaiting_payment' END AS displayStatus FROM balances
  )`;
  const status = query.status ? " WHERE displayStatus=?" : "",
    values = [...args, today(), ...(query.status ? [query.status] : [])];
  const offset = Math.max(0, Math.trunc(Number(query.offset) || 0)),
    limit = Math.min(100, Math.max(1, Math.trunc(Number(query.limit) || 50)));
  return {
    items: db
      .prepare(
        `${base} SELECT * FROM records${status} ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?`,
      )
      .all(...values, limit, offset)
      .map(plain),
    total: db
      .prepare(`${base} SELECT COUNT(*) AS n FROM records${status}`)
      .get(...values).n,
  };
}
export function documentDetails(documentId) {
  const db = getCrmDb(),
    row = plain(
      db.prepare("SELECT * FROM crm_documents WHERE id=?").get(documentId),
    );
  ensure(row, "Document not found.", 404);
  const payments = db
    .prepare(
      `SELECT p.*,COALESCE((SELECT SUM(a.amount_minor) FROM crm_allocations a WHERE a.payment_id=p.id AND a.released_at IS NULL),0) AS allocated_minor FROM crm_payments p WHERE p.client_id=? AND p.currency=? ORDER BY p.created_at DESC`,
    )
    .all(row.client_id, row.currency)
    .map(plain);
  return {
    ...row,
    content: JSON.parse(row.content_json),
    content_json: undefined,
    ...invoiceBalance(db, row),
    versions: db
      .prepare(
        "SELECT id,revision,actor_id,created_at FROM crm_document_versions WHERE document_id=? ORDER BY revision DESC",
      )
      .all(row.id)
      .map(plain),
    activities: db
      .prepare(
        "SELECT * FROM crm_activities WHERE document_id=? ORDER BY id DESC LIMIT 100",
      )
      .all(row.id)
      .map(plain),
    files: db
      .prepare(
        "SELECT id,name,mime,size,sha256,purpose,created_at FROM crm_files WHERE document_id=?",
      )
      .all(row.id)
      .map(plain),
    payments: row.kind === "invoice" ? payments : [],
    allocations:
      row.kind === "invoice"
        ? db
            .prepare(
              "SELECT a.*,p.reference,p.reversed_at FROM crm_allocations a JOIN crm_payments p ON p.id=a.payment_id WHERE a.document_id=?",
            )
            .all(row.id)
            .map(plain)
        : [],
    credits:
      row.kind === "invoice"
        ? db
            .prepare(
              "SELECT * FROM crm_credits WHERE document_id=? ORDER BY created_at",
            )
            .all(row.id)
            .map(plain)
        : [],
  };
}
function snapshot(input, client, old = null, kind) {
  const business = setting("business", {}),
    currency = input.currency || old?.currency;
  const template = input.template_id
    ? getCrmDb()
        .prepare(
          "SELECT * FROM crm_templates WHERE id=? AND archived_at IS NULL",
        )
        .get(input.template_id)
    : null;
  if (input.template_id)
    ensure(
      template && template.kind === kind,
      "Select a template for this document type.",
    );
  const previous = old ? JSON.parse(old.content_json) : {};
  const inputs = {
    lineItems: input.lineItems ?? previous.inputs?.lineItems,
    discount: String(input.discount ?? previous.inputs?.discount ?? "0"),
    taxRate: String(input.taxRate ?? previous.inputs?.taxRate ?? "0"),
  };
  const calculation = calculateDocument(
    inputs.lineItems,
    currency,
    inputs.discount,
    inputs.taxRate,
  );
  return {
    issuer: business,
    client: {
      id: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      billingAddress: client.billing_address,
    },
    inputs,
    calculation,
    scope: text(input.scope ?? previous.scope, 20000),
    terms: text(input.terms ?? template?.body ?? previous.terms, 30000),
    schedule: text(input.schedule ?? previous.schedule, 4000),
    milestones: text(input.milestones ?? previous.milestones, 4000),
    exclusions: text(input.exclusions ?? previous.exclusions, 4000),
    validUntil: dateOnly(input.valid_until ?? previous.validUntil),
    signerName: text(input.signer_name ?? previous.signerName, 160),
    signerEmail: text(input.signer_email ?? previous.signerEmail, 254),
    template: template
      ? { id: template.id, name: template.name, version: template.version }
      : previous.template || null,
  };
}
function recordVersion(db, document, actor) {
  db.prepare("INSERT INTO crm_document_versions VALUES(?,?,?,?,?,?)").run(
    id(),
    document.id,
    document.revision,
    JSON.stringify({
      id: document.id,
      title: document.title,
      currency: document.currency,
      due_date: document.due_date,
      content: JSON.parse(document.content_json),
    }),
    actor.id,
    now(),
  );
}
export function saveDocument(input, actor) {
  return transaction((db) => {
    const old = input.id
      ? db.prepare("SELECT * FROM crm_documents WHERE id=?").get(input.id)
      : null;
    if (input.id) {
      version(old, input.version);
      ensure(
        old.status === "draft",
        "Issued or reviewed documents are immutable. Create a revision draft.",
      );
    }
    if (old && input.currency && input.currency !== old.currency)
      ensure(
        Array.isArray(input.lineItems) && input.discount !== undefined,
        "Re-enter prices and discount when changing currency.",
      );
    const kind = old?.kind || input.kind;
    ensure(
      ["proposal", "contract", "invoice"].includes(kind),
      "Invalid document type.",
    );
    const source = input.source_id
      ? db
          .prepare("SELECT * FROM crm_documents WHERE id=?")
          .get(input.source_id)
      : old?.source_id
        ? db
            .prepare("SELECT * FROM crm_documents WHERE id=?")
            .get(old.source_id)
        : null;
    if (input.source_id) ensure(source, "Source document not found.", 404);
    if (source && !old)
      ensure(
        (kind === "contract" &&
          source.kind === "proposal" &&
          source.status === "accepted") ||
          (kind === "invoice" &&
            ((source.kind === "contract" && source.status === "signed") ||
              (source.kind === "proposal" && source.status === "accepted"))),
        "Use an accepted proposal or signed contract for this conversion.",
      );
    const clientId = old?.client_id || source?.client_id || input.client_id,
      client = db
        .prepare("SELECT * FROM crm_clients WHERE id=? AND archived_at IS NULL")
        .get(clientId);
    ensure(client, "Select an active client.");
    const leadId = old?.lead_id || source?.lead_id || input.lead_id || null;
    if (leadId) {
      const lead = db
        .prepare("SELECT client_id FROM leads WHERE id=?")
        .get(leadId);
      ensure(
        lead && lead.client_id === clientId,
        "Link the selected deal to this client first.",
      );
    }
    const copied = source && !old ? JSON.parse(source.content_json) : null;
    const sourceInput = copied
      ? {
          ...copied.inputs,
          scope: copied.scope,
          terms: copied.terms,
          schedule: copied.schedule,
          milestones: copied.milestones,
          exclusions: copied.exclusions,
          currency: source.currency,
        }
      : {};
    const content = snapshot({ ...sourceInput, ...input }, client, old, kind),
      documentId = old?.id || id(),
      title = text(
        input.title ||
          old?.title ||
          `${kind[0].toUpperCase() + kind.slice(1)} for ${client.name}`,
        180,
      ),
      dueDate = dateOnly(input.due_date ?? old?.due_date) || null;
    if (old)
      db.prepare(
        "UPDATE crm_documents SET title=?,currency=?,content_json=?,total_minor=?,due_date=?,revision=revision+1,version=version+1,updated_at=? WHERE id=?",
      ).run(
        title,
        content.calculation.currency,
        JSON.stringify(content),
        content.calculation.totalMinor,
        dueDate,
        now(),
        documentId,
      );
    else
      db.prepare(
        "INSERT INTO crm_documents(id,kind,client_id,lead_id,source_id,title,currency,content_json,total_minor,due_date,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
      ).run(
        documentId,
        kind,
        clientId,
        leadId,
        source?.id || null,
        title,
        content.calculation.currency,
        JSON.stringify(content),
        content.calculation.totalMinor,
        dueDate,
        now(),
        now(),
      );
    recordVersion(
      db,
      db.prepare("SELECT * FROM crm_documents WHERE id=?").get(documentId),
      actor,
    );
    activity(
      db,
      actor,
      old ? "document_edited" : "document_created",
      old ? "Saved a new draft revision." : `Created ${kind} draft.`,
      { documentId, clientId, leadId },
    );
    return documentDetails(documentId);
  });
}
export function numberDocument(db, kind) {
  const year = today().slice(0, 4),
    prefixes = { proposal: "P", contract: "C", invoice: "I", credit: "CN" };
  db.prepare(
    "INSERT INTO crm_sequences(kind,year,next_value) VALUES(?,?,1) ON CONFLICT DO NOTHING",
  ).run(kind, year);
  const sequence = db
    .prepare("SELECT next_value FROM crm_sequences WHERE kind=? AND year=?")
    .get(kind, year).next_value;
  db.prepare(
    "UPDATE crm_sequences SET next_value=next_value+1 WHERE kind=? AND year=?",
  ).run(kind, year);
  return `PV-${prefixes[kind]}-${year}-${String(sequence).padStart(5, "0")}`;
}
function reviewed(content, kind) {
  ensure(
    content.issuer.approved &&
      content.issuer.legalName &&
      content.issuer.address &&
      content.issuer.email,
    "Complete and approve business details in Settings, then save this draft.",
  );
  ensure(
    content.client.name && content.client.billingAddress,
    "Add the client billing address, then save this draft.",
  );
  if (kind !== "invoice")
    ensure(content.scope && content.terms, "Add the scope and reviewed terms.");
}
export function transitionDocument(input, actor) {
  return transaction((db) => {
    const doc = db
      .prepare("SELECT * FROM crm_documents WHERE id=?")
      .get(input.id);
    version(doc, input.version);
    const content = JSON.parse(doc.content_json);
    const rules =
      doc.kind === "proposal"
        ? {
            draft: ["ready"],
            ready: ["draft", "sent"],
            sent: ["accepted", "declined", "expired", "superseded"],
          }
        : doc.kind === "contract"
          ? {
              draft: ["ready"],
              ready: ["draft", "sent"],
              sent: ["signed", "declined", "expired"],
              signed: ["terminated"],
            }
          : { draft: ["issued"], issued: ["voided"] };
    ensure(
      rules[doc.status]?.includes(input.status),
      "This status change is not available.",
    );
    if (input.status === "ready" || input.status === "issued")
      reviewed(content, doc.kind);
    const eventDate = dateOnly(input.event_date || today(), true);
    ensure(
      eventDate <= today(),
      "An actual event cannot be dated in the future.",
    );
    if (["accepted", "signed"].includes(input.status) && content.validUntil)
      ensure(
        eventDate <= content.validUntil,
        "This event falls after the document expiry; use a revised agreement.",
      );
    let evidence = null;
    if (input.status === "signed") {
      evidence = db
        .prepare(
          "SELECT id FROM crm_files WHERE id=? AND document_id=? AND purpose='signature'",
        )
        .get(input.evidence_file_id || "", doc.id);
      ensure(
        evidence,
        "Attach the externally signed document before recording signing.",
      );
      ensure(
        text(input.signer_name, 160) &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(input.signer_email, 254)),
        "Record the signer name and email.",
      );
    }
    if (["voided", "terminated", "superseded"].includes(input.status))
      ensure(text(input.reason, 2000).length >= 3, "Record the reason.");
    if (input.status === "voided") {
      const balance = invoiceBalance(db, doc);
      ensure(
        balance.paidMinor === 0 && balance.creditMinor === 0,
        "Release/reverse recorded allocations before voiding. Credited invoices remain in history.",
      );
    }
    if (input.status === "issued")
      ensure(
        doc.due_date && doc.due_date >= eventDate,
        "Set a due date on or after the issue date.",
      );
    const number =
      doc.number ||
      (["sent", "issued"].includes(input.status)
        ? numberDocument(db, doc.kind)
        : null);
    db.prepare(
      "UPDATE crm_documents SET status=?,status_date=?,number=?,issued_at=COALESCE(issued_at,?),evidence_file_id=COALESCE(?,evidence_file_id),version=version+1,updated_at=? WHERE id=?",
    ).run(
      input.status,
      eventDate,
      number,
      ["sent", "issued"].includes(input.status) ? now() : null,
      evidence?.id || null,
      now(),
      doc.id,
    );
    activity(
      db,
      actor,
      "document_status",
      `${doc.status} → ${input.status}; event date ${eventDate}${input.status === "signed" ? `; recorded externally signed by ${text(input.signer_name, 160)} (${text(input.signer_email, 254)})` : ""}${input.reason ? "; " + text(input.reason, 2000) : ""}`,
      { documentId: doc.id, leadId: doc.lead_id, clientId: doc.client_id },
    );
    return documentDetails(doc.id);
  });
}
export function reviseDocument(input, actor) {
  return transaction((db) => {
    const old = db
      .prepare("SELECT * FROM crm_documents WHERE id=?")
      .get(input.id);
    version(old, input.version);
    ensure(old.status !== "draft", "Edit the existing draft.");
    if (old.kind === "invoice")
      ensure(
        old.status === "voided",
        "Void an unpaid invoice before creating its replacement. Use an explicit credit for a settled invoice.",
      );
    const documentId = id();
    db.prepare(
      "INSERT INTO crm_documents(id,kind,client_id,lead_id,source_id,title,currency,content_json,total_minor,due_date,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
    ).run(
      documentId,
      old.kind,
      old.client_id,
      old.lead_id,
      old.id,
      `${old.title} — revised`,
      old.currency,
      old.content_json,
      old.total_minor,
      old.due_date,
      now(),
      now(),
    );
    recordVersion(
      db,
      db.prepare("SELECT * FROM crm_documents WHERE id=?").get(documentId),
      actor,
    );
    activity(
      db,
      actor,
      "document_revision",
      `Created revision draft linked to ${old.number || old.id}.`,
      { documentId, clientId: old.client_id, leadId: old.lead_id },
    );
    return documentDetails(documentId);
  });
}
export function documentVersion(documentId, revision) {
  const row = getCrmDb()
    .prepare(
      "SELECT snapshot_json FROM crm_document_versions WHERE document_id=? AND revision=?",
    )
    .get(documentId, revision);
  ensure(row, "Revision not found.", 404);
  return JSON.parse(row.snapshot_json);
}
