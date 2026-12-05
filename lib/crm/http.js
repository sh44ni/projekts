import nextServer from "next/server.js";
import { CrmError, ensure } from "./core.js";
import { requireCrmAuth } from "../crm-auth.js";
import { canAccess } from "./definitions.js";
import { getCrmDb } from "../crm-db.js";
const { NextResponse } = nextServer;
export const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};
export const respond = (result) =>
  NextResponse.json({ ok: true, result }, { headers: privateHeaders });
export function authorize(actor, domain, write = false) {
  ensure(
    canAccess(actor.role, domain, write),
    "You do not have access to this action.",
    403,
  );
  if (write)
    ensure(
      !actor.legacy,
      "Set up and sign in as a named owner before making workspace changes.",
      409,
    );
}
export function authorizeDocument(actor, documentId, write = false) {
  const doc = getCrmDb()
    .prepare("SELECT kind FROM crm_documents WHERE id=?")
    .get(documentId);
  ensure(doc, "Document not found.", 404);
  authorize(actor, `${doc.kind}s`, write);
  return doc.kind;
}
export async function boundedBody(request, limit = 262144) {
  const declared = Number(request.headers.get("content-length") || 0);
  ensure(declared <= limit, "Request is too large.", 413);
  const reader = request.body?.getReader();
  if (!reader) return Buffer.alloc(0);
  const chunks = [];
  let size = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    size += part.value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new CrmError("Request is too large.", 413);
    }
    chunks.push(Buffer.from(part.value));
  }
  return Buffer.concat(chunks);
}
export async function jsonBody(request) {
  let input;
  try {
    input = JSON.parse((await boundedBody(request)).toString("utf8"));
  } catch (error) {
    if (error.status) throw error;
    throw new CrmError("Invalid JSON request.");
  }
  ensure(
    input && typeof input === "object" && !Array.isArray(input),
    "Expected an object.",
  );
  return input;
}
export function privateHandler(handler) {
  return async (request, context) => {
    try {
      const auth = requireCrmAuth(request);
      if (!auth.ok) {
        Object.entries(privateHeaders).forEach(([k, v]) =>
          auth.response.headers.set(k, v),
        );
        return auth.response;
      }
      return await handler(request, auth.actor, context);
    } catch (error) {
      const storage = /SQLITE|ERR_SQLITE|EACCES|ENOSPC|EROFS/.test(
        error.code || "",
      );
      const status =
        error.status || (error.code === "ENOENT" ? 404 : storage ? 503 : 400);
      return NextResponse.json(
        {
          ok: false,
          error: storage
            ? "Storage could not complete this change. Nothing was acknowledged as saved; please retry."
            : error.code === "ENOENT"
              ? "File unavailable."
              : error.message || "Unable to complete this request.",
        },
        { status, headers: privateHeaders },
      );
    }
  };
}
