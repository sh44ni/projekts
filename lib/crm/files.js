import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { getCrmDb } from "../crm-db.js";
import { ensure, id, now, transaction, activity, text } from "./core.js";
const TYPES = {
  "application/pdf": "pdf",
  "image/png": "png",
  "image/jpeg": "jpg",
};
function directory() {
  const database = process.env.CRM_DB_PATH
    ? path.resolve(process.env.CRM_DB_PATH)
    : path.resolve("data/crm.sqlite");
  const root = path.resolve(
    /* turbopackIgnore: true */ process.env.CRM_DOCUMENTS_PATH ||
      path.join(path.dirname(database), "crm-documents"),
  );
  const publicRoot = path.resolve("public");
  ensure(
    root !== publicRoot && !root.startsWith(publicRoot + path.sep),
    "Private documents cannot be stored in public.",
    503,
  );
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const real = fs.realpathSync(root),
    realPublic = fs.existsSync(publicRoot)
      ? fs.realpathSync(publicRoot)
      : publicRoot;
  ensure(
    real !== realPublic && !real.startsWith(realPublic + path.sep),
    "Document storage must remain private.",
    503,
  );
  return real;
}
export function fileRecord(fileId) {
  const row = getCrmDb()
    .prepare("SELECT * FROM crm_files WHERE id=?")
    .get(fileId);
  ensure(row, "File not found.", 404);
  return { ...row };
}
export function uploadFile(documentId, purpose, file, bytes, actor) {
  ensure(
    ["signature", "receipt", "attachment"].includes(purpose),
    "Invalid file purpose.",
  );
  ensure(
    bytes.length > 8 && bytes.length <= 10 * 1024 * 1024,
    "Upload a file between 9 bytes and 10 MB.",
    413,
  );
  ensure(TYPES[file.type], "Use a PDF, PNG or JPEG.");
  const signature =
    file.type === "application/pdf"
      ? bytes.subarray(0, 5).toString() === "%PDF-"
      : file.type === "image/png"
        ? bytes
            .subarray(0, 8)
            .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
        : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  ensure(signature, "The file contents do not match its type.");
  const db = getCrmDb();
  ensure(
    db.prepare("SELECT id FROM crm_documents WHERE id=?").get(documentId),
    "Document not found.",
    404,
  );
  const hash = createHash("sha256").update(bytes).digest("hex"),
    existing = db
      .prepare(
        "SELECT id FROM crm_files WHERE document_id=? AND purpose=? AND sha256=?",
      )
      .get(documentId, purpose, hash);
  if (existing) return { id: existing.id, reused: true };
  const fileId = id(),
    storageName = `${fileId}.${TYPES[file.type]}`,
    location = path.join(/* turbopackIgnore: true */ directory(), storageName);
  const handle = fs.openSync(/* turbopackIgnore: true */ location, "wx", 0o600);
  try {
    fs.writeFileSync(handle, bytes);
    fs.fsyncSync(handle);
  } finally {
    fs.closeSync(handle);
  }
  try {
    return transaction((connection) => {
      const name = text(
        path.posix
          .basename(String(file.name || "document").replaceAll("\\", "/"))
          .replace(/[\u0000-\u001f"<>]/g, "_"),
        160,
      );
      connection
        .prepare("INSERT INTO crm_files VALUES(?,?,?,?,?,?,?,?,?,?)")
        .run(
          fileId,
          documentId,
          name,
          file.type,
          bytes.length,
          hash,
          storageName,
          purpose,
          actor.id,
          now(),
        );
      activity(
        connection,
        actor,
        "file_uploaded",
        `Attached ${name} (${purpose}); SHA-256 ${hash}.`,
        { documentId },
      );
      return { id: fileId };
    });
  } catch (error) {
    fs.unlinkSync(/* turbopackIgnore: true */ location);
    throw error;
  }
}
export function downloadFile(file, actor) {
  ensure(
    /^[0-9a-f-]{36}\.(pdf|png|jpg)$/.test(file.storage_name),
    "Invalid storage identifier.",
    404,
  );
  const location = path.join(directory(), file.storage_name);
  ensure(!fs.lstatSync(location).isSymbolicLink(), "Invalid file.", 404);
  const bytes = fs.readFileSync(location);
  ensure(
    createHash("sha256").update(bytes).digest("hex") === file.sha256,
    "File integrity check failed.",
    503,
  );
  activity(getCrmDb(), actor, "file_downloaded", `Downloaded ${file.name}.`, {
    documentId: file.document_id,
  });
  return bytes;
}
