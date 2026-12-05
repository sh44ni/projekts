import crypto from "node:crypto";
import { getCrmDb } from "../crm-db.js";
import {
  ensure,
  id,
  now,
  transaction,
  setting,
  setSetting,
  activity,
  text,
} from "./core.js";

const safeUser = (row) =>
  row
    ? {
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        active: Boolean(row.active),
        created_at: row.created_at,
        legacy: false,
      }
    : null;
const tokenHash = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");
function hashPassword(password) {
  ensure(
    typeof password === "string" &&
      password.length >= 12 &&
      password.length <= 128,
    "Use a password between 12 and 128 characters.",
  );
  const salt = crypto.randomBytes(16).toString("hex");
  return `scrypt:${salt}:${crypto.scryptSync(password, salt, 64).toString("hex")}`;
}
function checkPassword(password, hash) {
  if (typeof password !== "string" || password.length > 128) return false;
  const [, salt = "unknown-user-salt", stored = ""] = String(hash || "").split(
    ":",
  );
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(stored, "hex");
  return (
    expected.length === candidate.length &&
    crypto.timingSafeEqual(expected, candidate)
  );
}
export function legacyEnabled() {
  return setting("legacy_auth", { enabled: true }).enabled === true;
}
export function sessionActor(token, timestamp = Date.now()) {
  if (!/^s1\.[A-Za-z0-9_-]{43}$/.test(token || "")) return null;
  const row = getCrmDb()
    .prepare(
      `SELECT u.* FROM crm_sessions s JOIN crm_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.revoked_at IS NULL AND s.expires_at>? AND u.active=1`,
    )
    .get(tokenHash(token), new Date(timestamp).toISOString());
  return safeUser(row);
}
export function issueSession(userId) {
  const token = `s1.${crypto.randomBytes(32).toString("base64url")}`;
  getCrmDb()
    .prepare(
      "INSERT INTO crm_sessions(token_hash,user_id,created_at,expires_at) VALUES(?,?,?,?)",
    )
    .run(
      tokenHash(token),
      userId,
      now(),
      new Date(Date.now() + 7 * 86400000).toISOString(),
    );
  return token;
}
export function loginUser(email, password) {
  const user = getCrmDb()
    .prepare("SELECT * FROM crm_users WHERE email=? AND active=1")
    .get(text(email, 254).toLowerCase());
  if (!checkPassword(password, user?.password_hash) || !user) return null;
  return { token: issueSession(user.id), actor: safeUser(user) };
}
export function revokeSession(token) {
  if (token?.startsWith("s1."))
    getCrmDb()
      .prepare(
        "UPDATE crm_sessions SET revoked_at=? WHERE token_hash=? AND revoked_at IS NULL",
      )
      .run(now(), tokenHash(token));
}
export function users() {
  return getCrmDb()
    .prepare(
      "SELECT id,name,email,role,active,created_at FROM crm_users ORDER BY name",
    )
    .all()
    .map(safeUser);
}
export function createUser(input, actor, bootstrap = false) {
  ensure(actor?.role === "admin", "Administrator access required.", 403);
  return transaction((db) => {
    if (bootstrap)
      ensure(
        actor.legacy && !db.prepare("SELECT id FROM crm_users LIMIT 1").get(),
        "The workspace owner has already been set up.",
        409,
      );
    else ensure(!actor.legacy, "Set up a named owner first.", 409);
    const name = text(input.name, 100),
      email = text(input.email, 254).toLowerCase(),
      role = bootstrap ? "admin" : input.role;
    ensure(
      name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      "Enter a name and valid email.",
    );
    ensure(
      ["admin", "sales", "finance"].includes(role),
      "Choose a valid role.",
    );
    ensure(
      !db.prepare("SELECT id FROM crm_users WHERE email=?").get(email),
      "A user already has this email.",
      409,
    );
    const userId = id();
    db.prepare(
      "INSERT INTO crm_users(id,name,email,role,password_hash,created_at) VALUES(?,?,?,?,?,?)",
    ).run(userId, name, email, role, hashPassword(input.password), now());
    const owner = db
      .prepare("SELECT id FROM crm_owners WHERE name=?")
      .get(name);
    if (owner)
      db.prepare(
        "UPDATE crm_owners SET user_id=? WHERE id=? AND user_id IS NULL",
      ).run(userId, owner.id);
    else
      db.prepare("INSERT INTO crm_owners(id,name,user_id) VALUES(?,?,?)").run(
        id(),
        name,
        userId,
      );
    db.prepare(
      "UPDATE leads SET owner_user_id=? WHERE owner=? AND owner_user_id IS NULL",
    ).run(userId, name);
    activity(db, actor, "user_created", `Created ${name} (${role}).`);
    return safeUser(
      db.prepare("SELECT * FROM crm_users WHERE id=?").get(userId),
    );
  });
}
export function updateUser(input, actor) {
  ensure(
    actor.role === "admin" && !actor.legacy,
    "Named administrator access required.",
    403,
  );
  return transaction((db) => {
    const user = db.prepare("SELECT * FROM crm_users WHERE id=?").get(input.id);
    ensure(user, "User not found.", 404);
    const role = input.role ?? user.role,
      active =
        input.active === undefined
          ? user.active
          : Number(Boolean(input.active));
    ensure(["admin", "sales", "finance"].includes(role), "Invalid role.");
    if (user.role === "admin" && user.active && (!active || role !== "admin"))
      ensure(
        db
          .prepare(
            "SELECT count(*) AS n FROM crm_users WHERE role='admin' AND active=1",
          )
          .get().n > 1,
        "Keep at least one active administrator.",
      );
    const password = input.password
      ? hashPassword(input.password)
      : user.password_hash;
    db.prepare(
      "UPDATE crm_users SET role=?,active=?,password_hash=? WHERE id=?",
    ).run(role, active, password, user.id);
    if (!active || role !== user.role || input.password)
      db.prepare(
        "UPDATE crm_sessions SET revoked_at=? WHERE user_id=? AND revoked_at IS NULL",
      ).run(now(), user.id);
    activity(db, actor, "user_updated", `Updated access for ${user.name}.`);
    return safeUser(
      db.prepare("SELECT * FROM crm_users WHERE id=?").get(user.id),
    );
  });
}
export function disableLegacy(actor) {
  ensure(
    actor.role === "admin" && !actor.legacy,
    "Verify a named administrator session first.",
    403,
  );
  setSetting("legacy_auth", { enabled: false });
  activity(
    getCrmDb(),
    actor,
    "legacy_disabled",
    "Disabled shared-password sign-in.",
  );
}
export function sessionList(actor) {
  ensure(
    actor.role === "admin" && !actor.legacy,
    "Named administrator access required.",
    403,
  );
  return getCrmDb()
    .prepare(
      "SELECT s.token_hash AS id,s.created_at,s.expires_at,s.revoked_at,u.name FROM crm_sessions s JOIN crm_users u ON u.id=s.user_id ORDER BY s.created_at DESC LIMIT 100",
    )
    .all()
    .map((x) => ({ ...x }));
}
export function revokeById(sessionId, actor) {
  ensure(
    actor.role === "admin" && !actor.legacy,
    "Named administrator access required.",
    403,
  );
  getCrmDb()
    .prepare("UPDATE crm_sessions SET revoked_at=? WHERE token_hash=?")
    .run(now(), sessionId);
}
