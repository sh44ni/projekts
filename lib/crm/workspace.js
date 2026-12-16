import { acquisitionReport, organicActivity } from "./acquisition.js";
import { getCrmDb } from "../crm-db.js";
import { currencyScale, canAccess } from "./definitions.js";
import {
  ensure,
  id,
  text,
  now,
  plain,
  setting,
  setSetting,
  transaction,
  activity,
} from "./core.js";
import { users, sessionList, legacyEnabled } from "./access.js";
import { billingSummary } from "./billing.js";
import { today } from "./documents.js";

export function metadata(actor) {
  const db = getCrmDb(),
    business = setting("business", {});
  return {
    actor,
    timezone: business.timezone || "Asia/Karachi",
    today: today(),
    defaultCurrency: business.currency || "",
    owners: db
      .prepare(
        "SELECT id,name,user_id,active FROM crm_owners WHERE active=1 ORDER BY name",
      )
      .all()
      .map(plain),
    savedViews: actor.legacy
      ? []
      : db
          .prepare(
            "SELECT id,name,filters_json FROM crm_saved_views WHERE user_id=? ORDER BY name",
          )
          .all(actor.id)
          .map((x) => ({
            id: x.id,
            name: x.name,
            filters: JSON.parse(x.filters_json),
          })),
    setupRequired: actor.legacy && users().length === 0,
  };
}
export function settings(actor) {
  ensure(actor.role === "admin", "Administrator access required.", 403);
  if (actor.legacy)
    return {
      setupRequired: users().length === 0,
      legacyEnabled: legacyEnabled(),
      users: [],
      sessions: [],
      business: {},
      owners: [],
      templates: [],
    };
  const db = getCrmDb();
  return {
    business: setting("business", {}),
    users: users(),
    sessions: sessionList(actor),
    legacyEnabled: legacyEnabled(),
    owners: db
      .prepare("SELECT * FROM crm_owners ORDER BY name")
      .all()
      .map(plain),
    templates: templates(),
    audit: db
      .prepare(
        "SELECT * FROM crm_activities WHERE lead_id IS NULL AND client_id IS NULL AND document_id IS NULL ORDER BY id DESC LIMIT 50",
      )
      .all()
      .map(plain),
  };
}
export function templates() {
  return getCrmDb()
    .prepare(
      "SELECT * FROM crm_templates WHERE archived_at IS NULL ORDER BY name",
    )
    .all()
    .map(plain);
}
export function saveBusiness(input, actor) {
  ensure(actor.role === "admin", "Administrator access required.", 403);
  const business = Object.fromEntries(
    [
      "legalName",
      "address",
      "email",
      "phone",
      "registration",
      "paymentInstructions",
    ].map((key) => [
      key,
      text(input[key], key === "paymentInstructions" ? 5000 : 2000),
    ]),
  );
  business.timezone = text(input.timezone || "Asia/Karachi", 100);
  try {
    new Intl.DateTimeFormat("en", { timeZone: business.timezone });
  } catch {
    throw Error("Choose a valid IANA timezone.");
  }
  business.currency = input.currency || "";
  if (business.currency) currencyScale(business.currency);
  ensure(
    !business.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email),
    "Invalid business email.",
  );
  business.approved = input.approved === true;
  if (business.approved)
    ensure(
      business.legalName && business.address && business.email,
      "Enter the legal name, address and business email before approving.",
    );
  return transaction((db) => {
    setSetting("business", business);
    activity(
      db,
      actor,
      "settings_updated",
      "Updated business and document settings.",
    );
    return business;
  });
}
export function saveOwner(input, actor) {
  return transaction((db) => {
    const row = input.id
      ? db.prepare("SELECT * FROM crm_owners WHERE id=?").get(input.id)
      : null;
    if (input.id) ensure(row, "Owner not found.", 404);
    const name = text(input.name, 120);
    ensure(name, "Enter an owner name.");
    ensure(
      !db
        .prepare("SELECT id FROM crm_owners WHERE name=? AND id!=?")
        .get(name, input.id || ""),
      "An owner already has this name.",
      409,
    );
    if (input.user_id)
      ensure(
        db
          .prepare("SELECT id FROM crm_users WHERE id=? AND active=1")
          .get(input.user_id),
        "Choose an active user.",
      );
    const ownerId = row?.id || id();
    if (row)
      db.prepare(
        "UPDATE crm_owners SET name=?,user_id=?,active=? WHERE id=?",
      ).run(
        name,
        input.user_id || null,
        input.active === false ? 0 : 1,
        ownerId,
      );
    else
      db.prepare("INSERT INTO crm_owners(id,name,user_id) VALUES(?,?,?)").run(
        ownerId,
        name,
        input.user_id || null,
      );
    db.prepare(
      "UPDATE leads SET owner=?,owner_user_id=?,version=version+1 WHERE owner_id=?",
    ).run(name, input.user_id || null, ownerId);
    activity(db, actor, "owner_updated", `Configured owner ${name}.`);
    return { id: ownerId };
  });
}
export function saveTemplate(input, actor) {
  return transaction((db) => {
    ensure(
      ["proposal", "contract", "invoice"].includes(input.kind),
      "Invalid template type.",
    );
    ensure(
      text(input.name, 120) && text(input.body, 30000),
      "Enter a template name and text.",
    );
    const templateId = input.id || id();
    if (input.id) {
      ensure(
        db.prepare("SELECT id FROM crm_templates WHERE id=?").get(input.id),
        "Template not found.",
        404,
      );
      db.prepare(
        "UPDATE crm_templates SET name=?,body=?,version=version+1,archived_at=? WHERE id=?",
      ).run(
        text(input.name, 120),
        text(input.body, 30000),
        input.archived ? now() : null,
        templateId,
      );
    } else
      db.prepare(
        "INSERT INTO crm_templates(id,kind,name,body) VALUES(?,?,?,?)",
      ).run(
        templateId,
        input.kind,
        text(input.name, 120),
        text(input.body, 30000),
      );
    activity(
      db,
      actor,
      "template_updated",
      `Updated template ${text(input.name, 120)}.`,
    );
    return { id: templateId };
  });
}
export function saveView(input, actor) {
  const filters = Object.fromEntries(
    [
      "q",
      "owner",
      "source",
      "service",
      "priority",
      "due",
      "stage",
      "archived",
      "sort",
      "recent",
    ]
      .filter((key) => typeof input.filters?.[key] === "string")
      .map((key) => [key, text(input.filters[key], 160)]),
  );
  ensure(text(input.name, 80), "Enter a view name.");
  const viewId = id();
  getCrmDb()
    .prepare("INSERT INTO crm_saved_views VALUES(?,?,?,?,?)")
    .run(
      viewId,
      actor.id,
      text(input.name, 80),
      JSON.stringify(filters),
      now(),
    );
  return { id: viewId };
}
export function summary(actor) {
  const db = getCrmDb();
  return {
    billing: billingSummary(),
    offerActivity: canAccess(actor.role, "leads") ? organicActivity(db) : [],
    organic: canAccess(actor.role, "leads") ? acquisitionReport(db) : [],
    stages: canAccess(actor.role, "leads")
      ? db
          .prepare(
            "SELECT status,COUNT(*) AS count FROM leads WHERE archived_at IS NULL GROUP BY status",
          )
          .all()
          .map(plain)
      : [],
    qualification:
      "Pipeline estimates, issued billing and manually verified receipts are separate measures.",
  };
}
export function search(query, actor) {
  const q = `%${text(query.q, 100)}%`;
  if (text(query.q).length < 2) return [];
  const db = getCrmDb(),
    results = [];
  if (canAccess(actor.role, "leads"))
    results.push(
      ...db
        .prepare(
          "SELECT id,name,company FROM leads WHERE archived_at IS NULL AND (name LIKE ? OR email LIKE ? OR company LIKE ?) ORDER BY updated_at DESC LIMIT 12",
        )
        .all(q, q, q)
        .map((x) => ({
          id: x.id,
          label: x.name || x.company || `Lead ${x.id}`,
          type: "Lead",
          href: `/crm/leads?lead=${x.id}`,
        })),
    );
  if (canAccess(actor.role, "clients"))
    results.push(
      ...db
        .prepare(
          "SELECT id,name FROM crm_clients WHERE archived_at IS NULL AND (name LIKE ? OR email LIKE ?) LIMIT 12",
        )
        .all(q, q)
        .map((x) => ({
          id: x.id,
          label: x.name,
          type: "Client",
          href: `/crm/clients?client=${x.id}`,
        })),
    );
  for (const kind of ["proposal", "contract", "invoice"])
    if (canAccess(actor.role, `${kind}s`))
      results.push(
        ...db
          .prepare(
            "SELECT id,title,number FROM crm_documents WHERE kind=? AND (title LIKE ? OR number LIKE ?) ORDER BY created_at DESC LIMIT 8",
          )
          .all(kind, q, q)
          .map((x) => ({
            id: x.id,
            label: `${x.number || "Draft"} · ${x.title}`,
            type: kind,
            href: `/crm/${kind}s?document=${x.id}`,
          })),
      );
  return results;
}
