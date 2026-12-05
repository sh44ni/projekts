import { randomUUID, createHash } from "node:crypto";
import { getCrmDb, withCrmTransaction } from "../crm-db.js";
export class CrmError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
export const ensure = (condition, message, status = 400) => {
  if (!condition) throw new CrmError(message, status);
};
export const id = () => randomUUID();
export const now = () => new Date().toISOString();
export const text = (value, max = 500) =>
  String(value ?? "")
    .trim()
    .slice(0, max);
export const plain = (row) => (row ? { ...row } : null);
// Share nesting state with public intake and legacy chat conversion. Root writes
// reserve SQLite's writer lock before reading; nested work uses savepoints.
export function transaction(fn) {
  return withCrmTransaction(fn);
}

export function activity(db, actor, kind, body, links = {}) {
  db.prepare(
    "INSERT INTO crm_activities(lead_id,client_id,document_id,actor_id,actor_name,kind,body,created_at) VALUES(?,?,?,?,?,?,?,?)",
  ).run(
    links.leadId || null,
    links.clientId || null,
    links.documentId || null,
    actor?.id || null,
    actor?.name || "System",
    kind,
    text(body, 10000),
    now(),
  );
}
export function setting(key, fallback = {}) {
  const row = getCrmDb()
    .prepare("SELECT value_json FROM crm_settings WHERE key=?")
    .get(key);
  return row ? JSON.parse(row.value_json) : fallback;
}
export function setSetting(key, value) {
  getCrmDb()
    .prepare(
      "INSERT INTO crm_settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json",
    )
    .run(key, JSON.stringify(value));
}
export function version(row, expected) {
  ensure(row, "Record not found.", 404);
  ensure(
    Number.isInteger(expected) && row.version === expected,
    "This record changed. Reload it before saving.",
    409,
  );
}
export function dateOnly(value, required = false) {
  const s = text(value, 10);
  if (!s && !required) return "";
  ensure(
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
      !Number.isNaN(Date.parse(s)) &&
      new Date(s).toISOString().slice(0, 10) === s,
    "Enter a valid date.",
  );
  return s;
}
export function once(actor, key, payload, operation) {
  ensure(
    typeof key === "string" && /^[A-Za-z0-9_-]{8,128}$/.test(key),
    "A valid action identifier is required.",
  );
  const stable = (value) =>
    Array.isArray(value)
      ? value.map(stable)
      : value && typeof value === "object"
        ? Object.fromEntries(
            Object.keys(value)
              .sort()
              .map((k) => [k, stable(value[k])]),
          )
        : value;
  const fingerprint = createHash("sha256")
    .update(JSON.stringify(stable(payload)))
    .digest("hex");
  return transaction((db) => {
    const previous = db
      .prepare("SELECT * FROM crm_action_receipts WHERE key=?")
      .get(key);
    if (previous) {
      ensure(
        previous.actor_id === actor.id && previous.fingerprint === fingerprint,
        "Action identifier was already used for different details.",
        409,
      );
      return JSON.parse(previous.result_json);
    }
    const result = operation(db);
    db.prepare("INSERT INTO crm_action_receipts VALUES(?,?,?,?,?)").run(
      key,
      actor.id,
      fingerprint,
      JSON.stringify(result),
      now(),
    );
    return result;
  });
}
