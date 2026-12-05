import {
  privateHandler,
  authorizeDocument,
  boundedBody,
  privateHeaders,
} from "../../../../../../lib/crm/http.js";
import { ensure } from "../../../../../../lib/crm/core.js";
import {
  fileRecord,
  uploadFile,
  downloadFile,
} from "../../../../../../lib/crm/files.js";

export const GET = privateHandler(async (request, actor) => {
  const file = fileRecord(new URL(request.url).searchParams.get("id"));
  authorizeDocument(actor, file.document_id);
  return new Response(downloadFile(file, actor), {
    headers: {
      ...privateHeaders,
      "Content-Type": file.mime,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(file.name)}`,
      "X-Content-Type-Options": "nosniff",
    },
  });
});
export const POST = privateHandler(async (request, actor) => {
  const bytes = await boundedBody(request, 10 * 1024 * 1024 + 65536);
  const form = await new Response(bytes, {
    headers: { "Content-Type": request.headers.get("content-type") || "" },
  }).formData();
  const documentId = form.get("documentId"),
    purpose = form.get("purpose") || "attachment",
    file = form.get("file");
  authorizeDocument(actor, documentId, true);
  ensure(file && typeof file.arrayBuffer === "function", "Choose a file.");
  const result = uploadFile(
    documentId,
    purpose,
    file,
    Buffer.from(await file.arrayBuffer()),
    actor,
  );
  return Response.json({ ok: true, result }, { headers: privateHeaders });
});
