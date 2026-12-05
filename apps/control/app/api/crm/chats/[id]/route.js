import nextServer from "next/server.js";
import { requireCrmAuth } from "../../../../../../../lib/crm-auth.js";
import {
  createOrUpdateLead,
  getChatSessionById,
  getLeadById,
} from "../../../../../../../lib/crm-db.js";
import {
  once,
  transaction,
  ensure,
  activity,
} from "../../../../../../../lib/crm/core.js";
import { getCrmDb } from "../../../../../../../lib/crm-db.js";

const { NextResponse } = nextServer;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

function buildTranscriptSummary(messages = []) {
  if (!Array.isArray(messages) || messages.length === 0) return "";
  return messages
    .filter(
      (m) =>
        m && typeof m.visible_content === "string" && m.visible_content.trim(),
    )
    .slice(-12)
    .map((m) => {
      const speaker = m.role === "assistant" ? "Probo" : "Visitor";
      const snippet = m.visible_content
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 280);
      return `${speaker}: ${snippet}`;
    })
    .join("\n");
}

export async function GET(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set("Cache-Control", "no-store");
    return auth.response;
  }

  const params = await context?.params;
  const id = typeof params?.id === "string" ? params.id.trim() : "";
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid chat session ID." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const result = getChatSessionById(id);
    if (!result) {
      return NextResponse.json(
        { ok: false, error: "Chat session not found." },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json(
      { ok: true, ...result },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to load chat session." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}

export async function POST(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set("Cache-Control", "no-store");
    return auth.response;
  }
  if (auth.actor.legacy)
    return NextResponse.json(
      { ok: false, error: "Set up a named owner before making changes." },
      { status: 409, headers: NO_STORE_HEADERS },
    );

  const params = await context?.params;
  const id = typeof params?.id === "string" ? params.id.trim() : "";
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid chat session ID." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  let body = {};
  const rawText = await request.text();
  if (rawText.trim()) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json(
          { ok: false, error: "Invalid JSON request payload." },
          { status: 400, headers: NO_STORE_HEADERS },
        );
      }
      body = parsed;
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request payload." },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }
  }

  try {
    const existing = getChatSessionById(id);
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Chat session not found." },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }

    const { session, messages } = existing;

    const name =
      (typeof body.name === "string" && body.name.trim()) ||
      session.extracted_name ||
      "";
    const email =
      (typeof body.email === "string" && body.email.trim()) ||
      session.extracted_email ||
      "";
    const phone =
      (typeof body.phone === "string" && body.phone.trim()) ||
      session.extracted_phone ||
      "";
    const company = typeof body.company === "string" ? body.company.trim() : "";

    const rawService = body.serviceSlug ?? body.service_slug ?? body.service;
    const serviceSlug =
      (typeof rawService === "string" && rawService.trim()) ||
      session.detected_service ||
      "other";

    const reqSummary = (session.extracted_requirements || "").trim();
    const transcriptSummary = buildTranscriptSummary(messages);
    const autoBrief = [
      reqSummary,
      transcriptSummary ? `Transcript summary:\n${transcriptSummary}` : "",
    ]
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 5000);

    const overrideBrief =
      typeof (body.brief ?? body.requirements) === "string"
        ? (body.brief ?? body.requirements).trim()
        : "";
    const brief = overrideBrief || autoBrief;

    const owner =
      typeof body.owner === "string" ? body.owner.trim() : undefined;
    const priority =
      typeof body.priority === "string" && body.priority.trim()
        ? body.priority.trim()
        : undefined;

    const result = once(auth.actor, body.actionId, { chatId: id, body }, () =>
      transaction((db) => {
        if (owner)
          ensure(
            db
              .prepare("SELECT id FROM crm_owners WHERE name=? AND active=1")
              .get(owner),
            "Choose a configured owner.",
          );
        const createdLead = createOrUpdateLead({
          source: "probo_chat_inline",
          chatSessionId: id,
          visitorId: session.visitor_id,
          sessionId: session.analytics_session_id,
          pagePath: session.last_path || session.entry_path || "/",
          country: session.country,
          utmSource: session.utm_source,
          deviceType: session.device_type,
          name,
          email,
          phone,
          company,
          serviceSlug,
          brief,
          owner,
          priority,
        });

        activity(
          getCrmDb(),
          auth.actor,
          "chat_converted",
          `Linked conversation ${id} to this lead.`,
          { leadId: createdLead.id },
        );
        const directory = owner
          ? db
              .prepare("SELECT id,user_id FROM crm_owners WHERE name=?")
              .get(owner)
          : null;
        if (directory)
          db.prepare(
            "UPDATE leads SET owner_id=?,owner_user_id=? WHERE id=?",
          ).run(directory.id, directory.user_id, createdLead.id);
        return {
          lead: getLeadById(createdLead.id) || createdLead,
          chat: getChatSessionById(id),
        };
      }),
    );
    const { lead, chat } = result;

    return NextResponse.json(
      { ok: true, lead, chat },
      { status: existing.lead ? 200 : 201, headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.status
          ? error.message
          : "Failed to convert chat session to lead.",
      },
      { status: error.status || 500, headers: NO_STORE_HEADERS },
    );
  }
}
