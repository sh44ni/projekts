import { withdrawSms } from "../../../../../../lib/crm/sms.js";
import nextServer from "next/server.js";
import {
  privateHandler,
  respond,
  authorize,
  authorizeDocument,
  jsonBody,
  privateHeaders,
} from "../../../../../../lib/crm/http.js";
import { ensure, once } from "../../../../../../lib/crm/core.js";
import * as leads from "../../../../../../lib/crm/leads.js";
import * as clients from "../../../../../../lib/crm/clients.js";
import * as documents from "../../../../../../lib/crm/documents.js";
import * as billing from "../../../../../../lib/crm/billing.js";
import * as workspace from "../../../../../../lib/crm/workspace.js";
import * as access from "../../../../../../lib/crm/access.js";
import {
  CRM_COOKIE_NAME,
  CRM_SESSION_MAX_AGE_SEC,
} from "../../../../../../lib/crm-auth.js";
import { getAnalyticsOverview, getCrmDb } from "../../../../../../lib/crm-db.js";
const { NextResponse } = nextServer;

export const GET = privateHandler(async (request, actor) => {
  const query = Object.fromEntries(new URL(request.url).searchParams),
    view = query.view || "meta";
  if (view === "meta") return respond(workspace.metadata(actor));
  if (view === "analytics-snapshot") {
    ensure(actor.role === "admin", "Administrator access required.", 403);
    return respond(getAnalyticsOverview({
      preset: query.preset === "30d" ? "30d" : "7d",
      bucket: "day",
      snapshot: true,
    }));
  }
  if (view === "accounts")
    return respond({
      status: "DIP",
      title: "Accounts",
      description: "Development in progress",
    });
  if (view === "search") return respond(workspace.search(query, actor));
  if (view === "board") {
    authorize(actor, "leads");
    return respond(leads.board(query, actor));
  }
  if (view === "lead") {
    authorize(actor, "leads");
    return respond(leads.leadDetails(query.id, actor));
  }
  if (view === "clients") {
    authorize(actor, "clients");
    return respond(clients.listClients(query));
  }
  if (view === "client") {
    authorize(actor, "clients");
    return respond(clients.clientDetails(query.id, actor, true));
  }
  if (view === "documents") {
    authorize(actor, `${query.kind}s`);
    return respond(documents.listDocuments(query));
  }
  if (view === "document") {
    authorizeDocument(actor, query.id);
    return respond(documents.documentDetails(query.id));
  }
  if (view === "revision") {
    authorizeDocument(actor, query.id);
    return respond(documents.documentVersion(query.id, Number(query.revision)));
  }
  if (view === "templates") {
    ensure(
      ["admin", "sales", "finance"].includes(actor.role),
      "Access denied.",
      403,
    );
    return respond(workspace.templates());
  }
  if (view === "settings") return respond(workspace.settings(actor));
  if (view === "summary") {
    authorize(actor, "reports");
    return respond(workspace.summary(actor));
  }
  ensure(false, "Workspace view not found.", 404);
});

const operations = {
  "sms.withdraw": ["settings", withdrawSms],
  "lead.create": ["leads", leads.createLead],
  "lead.save": ["leads", leads.saveLead],
  "lead.move": ["leads", leads.moveLead],
  "lead.archive": ["leads", leads.archiveLead],
  "client.save": ["clients", clients.saveClient],
  "client.fromLead": ["leads", clients.clientFromLead],
  "client.contact": ["clients", clients.addContact],
  "client.archive": ["clients", clients.archiveClient],
  "payment.record": ["invoices", billing.recordPayment],
  "payment.reverse": ["invoices", billing.reversePayment],
  "allocation.release": ["invoices", billing.releaseAllocation],
  "invoice.credit": ["invoices", billing.creditInvoice],
  "business.save": ["settings", workspace.saveBusiness],
  "owner.save": ["settings", workspace.saveOwner],
  "template.save": ["settings", workspace.saveTemplate],
  "view.save": ["leads", workspace.saveView],
  "user.create": ["settings", access.createUser],
  "user.update": ["settings", access.updateUser],
};
export const POST = privateHandler(async (request, actor) => {
  const body = await jsonBody(request),
    action = body.action,
    input = body.input || {};
  ensure(
    input && typeof input === "object" && !Array.isArray(input),
    "Invalid action details.",
  );
  if (action === "owner.bootstrap") {
    ensure(
      actor.legacy && actor.role === "admin",
      "Use the existing workspace sign-in to set up its first named owner.",
      403,
    );
    const user = once(actor, body.actionId, { action, input }, () =>
      access.createUser(input, actor, true),
    );
    const token = access.issueSession(user.id),
      response = respond(user);
    response.cookies.set(CRM_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: CRM_SESSION_MAX_AGE_SEC,
      secure:
        new URL(request.url).protocol === "https:" ||
        request.headers.get("x-forwarded-proto") === "https",
    });
    return response;
  }
  if (action === "legacy.disable" || action === "session.revoke") {
    authorize(actor, "settings", true);
    const result = once(actor, body.actionId, body, () => {
      if (action === "legacy.disable") access.disableLegacy(actor);
      else access.revokeById(input.id, actor);
      return { saved: true };
    });
    return respond(result);
  }
  if (
    action === "document.save" ||
    action === "document.transition" ||
    action === "document.revise"
  ) {
    if (input.id) authorizeDocument(actor, input.id, true);
    else authorize(actor, `${input.kind}s`, true);
    return respond(
      once(actor, body.actionId, { action, input }, () =>
        (action === "document.save"
          ? documents.saveDocument
          : action === "document.transition"
            ? documents.transitionDocument
            : documents.reviseDocument)(input, actor),
      ),
    );
  }
  if (action === "activity.note" || action === "task.save") {
    const target =
      action === "task.save" && input.id
        ? getCrmDb()
            .prepare("SELECT lead_id,client_id FROM crm_tasks WHERE id=?")
            .get(input.id)
        : input;
    ensure(target, "Follow-up not found.", 404);
    authorize(
      actor,
      target.client_id && !target.lead_id ? "clients" : "leads",
      true,
    );
    return respond(
      once(actor, body.actionId, { action, input }, () =>
        (action === "activity.note" ? leads.addNote : leads.saveTask)(
          input,
          actor,
        ),
      ),
    );
  }
  const operation = operations[action];
  ensure(operation, "Workspace action not found. Accounts remains DIP.", 404);
  authorize(actor, operation[0], true);
  return respond(
    once(actor, body.actionId, { action, input }, () =>
      operation[1](input, actor),
    ),
  );
});
