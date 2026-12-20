import { smsDetails } from "./sms-events.js";
import { getCrmDb, ALLOWED_SERVICE_SLUGS } from "../crm-db.js";
import { PIPELINE_GROUPS, STAGES, currencyScale } from "./definitions.js";
import { toMinor } from "./money.js";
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
import { setting } from "./core.js";
import { localInstant } from "./dates.js";

function filters(input, actor) {
  const clauses = [
      input.archived === "true"
        ? "l.archived_at IS NOT NULL"
        : "l.archived_at IS NULL",
    ],
    args = [];
  if (input.q) {
    const q = `%${text(input.q, 120).replace(/[!%_]/g, "!$&")}%`;
    clauses.push(
      "(l.name LIKE ? ESCAPE '!' OR l.email LIKE ? ESCAPE '!' OR l.company LIKE ? ESCAPE '!' OR l.brief LIKE ? ESCAPE '!')",
    );
    args.push(q, q, q, q);
  }
  for (const [key, column] of [
    ["service", "service_slug"],
    ["source", "source"],
    ["priority", "priority"],
  ])
    if (input[key]) {
      clauses.push(`l.${column}=?`);
      args.push(input[key]);
    }
  if (input.owner === "unassigned")
    clauses.push("(l.owner_id IS NULL AND l.owner='')");
  else if (input.owner === "me") {
    clauses.push("(l.owner_user_id=? OR l.owner=?)");
    args.push(actor.id, actor.name);
  } else if (input.owner) {
    clauses.push("l.owner_id=?");
    args.push(input.owner);
  }
  if (input.recent === "true") {
    clauses.push("l.created_at>=?");
    args.push(new Date(Date.now() - 7 * 86400000).toISOString());
  }
  if (input.stage) {
    ensure(
      STAGES.some((x) => x.id === input.stage),
      "Invalid stage.",
    );
    clauses.push("l.status=?");
    args.push(input.stage);
  }
  const group = PIPELINE_GROUPS.find((item) => item.id === input.stageGroup);
  if (input.stageGroup) {
    ensure(group, "Invalid pipeline group.");
    clauses.push(`l.status IN (${group.stages.map(() => "?").join(",")})`);
    args.push(...group.stages);
  }
  if (input.due === "overdue") {
    clauses.push(
      "EXISTS(SELECT 1 FROM crm_tasks t WHERE t.lead_id=l.id AND t.completed_at IS NULL AND t.due_at<?)",
    );
    args.push(now());
  } else if (input.due === "today") {
    const timezone = getCrmDb()
      .prepare("SELECT value_json FROM crm_settings WHERE key='business'")
      .get();
    const zone = timezone
      ? JSON.parse(timezone.value_json).timezone || "Asia/Karachi"
      : "Asia/Karachi";
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    // Compare local calendar dates through one registered server function.
    const db = getCrmDb();
    db.function("crm_local_date", (value) =>
      new Intl.DateTimeFormat("en-CA", {
        timeZone: zone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date(value)),
    );
    clauses.push(
      "EXISTS(SELECT 1 FROM crm_tasks t WHERE t.lead_id=l.id AND t.completed_at IS NULL AND crm_local_date(t.due_at)=?)",
    );
    args.push(today);
  }
  return { where: clauses.join(" AND "), args, stages: group?.stages };
}
const selectCards = `SELECT l.*, c.name AS client_name, (SELECT MIN(due_at) FROM crm_tasks t WHERE t.lead_id=l.id AND completed_at IS NULL) AS next_followup_at FROM leads l LEFT JOIN crm_clients c ON c.id=l.client_id`;
const card = (row) => {
  const {
    notes,
    requirements_json,
    referrer,
    visitor_id,
    session_id,
    ...safe
  } = row;
  return safe;
};
export function board(input, actor) {
  const db = getCrmDb(),
    query = filters(input, actor);
  const limit = Math.min(50, Math.max(1, Number(input.limit) || 20));
  let cursor = null;
  if (input.cursor) {
    try {
      cursor = JSON.parse(Buffer.from(input.cursor, "base64url"));
    } catch {
      throw Error("Invalid board cursor.");
    }
    ensure(
      Number.isSafeInteger(cursor.rank) && Number.isSafeInteger(cursor.id),
      "Invalid board cursor.",
    );
  }
  const totals = db
    .prepare(
      `SELECT l.status,l.currency,COUNT(*) AS count,COUNT(l.amount_minor) AS known_amounts,SUM(l.amount_minor) AS amount_minor,SUM(CASE WHEN l.currency IS NULL AND l.estimated_value IS NOT NULL THEN 1 ELSE 0 END) AS unknown_currency FROM leads l WHERE ${query.where} GROUP BY l.status,l.currency`,
    )
    .all(...query.args);
  const columns = STAGES.filter(
    (stage) =>
      (!input.stage || stage.id === input.stage) &&
      (!query.stages || query.stages.includes(stage.id)),
  ).map((stage) => {
    const cursorClause =
      cursor && input.stage
        ? " AND (l.sort_rank>? OR (l.sort_rank=? AND l.id>?))"
        : "";
    const extra =
      cursor && input.stage ? [cursor.rank, cursor.rank, cursor.id] : [];
    const rows = db
      .prepare(
        `${selectCards} WHERE ${query.where} AND l.status=?${cursorClause} ORDER BY l.sort_rank,l.id LIMIT ?`,
      )
      .all(...query.args, stage.id, ...extra, limit + 1);
    const items = rows.slice(0, limit),
      last = items.at(-1),
      buckets = totals.filter((x) => x.status === stage.id);
    return {
      ...stage,
      items: items.map(card),
      count: buckets.reduce((sum, x) => sum + x.count, 0),
      amounts: buckets
        .filter((x) => x.currency && x.known_amounts)
        .map((x) => ({ currency: x.currency, amount_minor: x.amount_minor })),
      unknownCurrency: buckets.reduce((sum, x) => sum + x.unknown_currency, 0),
      unspecifiedAmounts: buckets.reduce(
        (sum, x) => sum + x.count - x.known_amounts,
        0,
      ),
      cursor:
        rows.length > limit && last
          ? Buffer.from(
              JSON.stringify({ rank: last.sort_rank, id: last.id }),
            ).toString("base64url")
          : null,
    };
  });
  return { columns, total: totals.reduce((sum, x) => sum + x.count, 0) };
}
export function leadDetails(leadId, actor) {
  const db = getCrmDb(),
    lead = plain(
      db
        .prepare(
          "SELECT l.*,c.name AS client_name FROM leads l LEFT JOIN crm_clients c ON c.id=l.client_id WHERE l.id=?",
        )
        .get(leadId),
    );
  ensure(lead, "Lead not found.", 404);
  const chat = db
    .prepare(
      "SELECT id,status,intent_score FROM chat_sessions WHERE id=? OR lead_id=? ORDER BY updated_at DESC LIMIT 1",
    )
    .get(lead.chat_session_id || "", lead.id);
  return {
    ...lead,
    sms: smsDetails(db, lead, actor),
    chat: plain(chat),
    activities: db
      .prepare(
        "SELECT * FROM crm_activities WHERE lead_id=? ORDER BY id DESC LIMIT 150",
      )
      .all(lead.id)
      .map(plain),
    tasks: db
      .prepare(
        "SELECT t.*,o.name AS owner_name FROM crm_tasks t LEFT JOIN crm_owners o ON o.id=t.owner_id WHERE t.lead_id=? ORDER BY t.completed_at,t.due_at",
      )
      .all(lead.id)
      .map(plain),
    consents: db
      .prepare("SELECT * FROM lead_consents WHERE lead_id=?")
      .all(lead.id)
      .map(plain),
    advisorReports: db
      .prepare(
        "SELECT b.id,b.version,b.report_json,b.user_edits_json,b.created_at FROM business_reports b WHERE EXISTS(SELECT 1 FROM lead_consents c WHERE c.lead_id=? AND c.chat_session_id=b.chat_session_id AND c.share_report=1) ORDER BY b.created_at DESC",
      )
      .all(lead.id)
      .map(plain),
    documents: db
      .prepare(
        "SELECT id,kind,title,status,number,currency,total_minor FROM crm_documents WHERE lead_id=? ORDER BY created_at DESC",
      )
      .all(lead.id)
      .map(plain),
  };
}
export function createLead(input, actor) {
  return transaction((db) => {
    const name = text(input.name, 160),
      email = text(input.email, 254).toLowerCase(),
      phone = text(input.phone, 60);
    ensure(name || email || phone, "Enter a name, email or phone.");
    ensure(
      !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      "Invalid email.",
    );
    ensure(
      ALLOWED_SERVICE_SLUGS.has(input.service_slug || "other"),
      "Choose a valid service.",
    );
    const created = now();
    const result = db
      .prepare(
        "INSERT INTO leads(created_at,updated_at,name,email,phone,company,service_slug,source,brief) VALUES(?,?,?,?,?,?,?,?,?)",
      )
      .run(
        created,
        created,
        name,
        email,
        phone,
        text(input.company, 160),
        text(input.service_slug || "other", 80),
        "manual",
        text(input.brief, 5000),
      );
    const leadId = Number(result.lastInsertRowid);
    activity(db, actor, "lead_created", "Created lead.", { leadId });
    return leadDetails(leadId);
  });
}
export function saveLead(input, actor) {
  return transaction((db) => {
    const lead = db.prepare("SELECT * FROM leads WHERE id=?").get(input.id);
    version(lead, input.version);
    const allowed = [
      "name",
      "email",
      "phone",
      "company",
      "service_slug",
      "brief",
      "priority",
    ];
    const values = Object.fromEntries(
      allowed.map((key) => [
        key,
        input[key] === undefined
          ? lead[key]
          : text(input[key], key === "brief" ? 5000 : 254),
      ]),
    );
    if (input.service_slug !== undefined)
      ensure(
        ALLOWED_SERVICE_SLUGS.has(values.service_slug),
        "Choose a valid service.",
      );
    ensure(
      ["hot", "warm", "normal"].includes(values.priority),
      "Invalid priority.",
    );
    ensure(
      !values.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
      "Invalid email.",
    );
    let owner = null;
    if (input.owner_id) {
      owner = db
        .prepare("SELECT * FROM crm_owners WHERE id=? AND active=1")
        .get(input.owner_id);
      ensure(owner, "Owner is unavailable.");
    } else if (input.owner_id === undefined && lead.owner_id)
      owner = db
        .prepare("SELECT * FROM crm_owners WHERE id=?")
        .get(lead.owner_id);
    const currency =
      input.currency === undefined ? lead.currency : input.currency || null;
    if (currency) currencyScale(currency);
    const amount =
      input.amount === undefined
        ? lead.amount_minor
        : input.amount === "" || input.amount === null
          ? null
          : (ensure(currency, "Choose a currency for this estimate."),
            toMinor(input.amount, currency));
    if (
      input.currency !== undefined &&
      currency !== lead.currency &&
      input.amount === undefined
    )
      ensure(
        lead.amount_minor === null,
        "Re-enter the amount when changing its currency.",
      );
    const clientId =
      input.client_id === undefined ? lead.client_id : input.client_id || null;
    if (clientId)
      ensure(
        db
          .prepare(
            "SELECT id FROM crm_clients WHERE id=? AND archived_at IS NULL",
          )
          .get(clientId),
        "Client is unavailable.",
      );
    db.prepare(
      "UPDATE leads SET name=?,email=?,phone=?,company=?,service_slug=?,brief=?,priority=?,owner_id=?,owner_user_id=?,owner=?,currency=?,amount_minor=?,client_id=?,contact_id=?,updated_at=?,version=version+1 WHERE id=?",
    ).run(
      ...allowed.map((key) => values[key]),
      owner?.id || null,
      owner?.user_id || null,
      owner?.name || (input.owner_id === undefined ? lead.owner : ""),
      currency,
      amount,
      clientId,
      clientId === lead.client_id ? lead.contact_id : null,
      now(),
      lead.id,
    );
    if (owner?.id !== lead.owner_id && input.owner_id !== undefined) {
      db.prepare("UPDATE crm_tasks SET owner_id=?,version=version+1 WHERE lead_id=? AND created_by='intake' AND completed_at IS NULL").run(owner?.id || null,lead.id);
    }
    if (input.exclusion_reason !== undefined && (input.exclusion_reason || null) !== lead.exclusion_reason) {
      ensure(["","duplicate","test","spam","support","employment","vendor"].includes(input.exclusion_reason), "Unknown exclusion.");
      db.prepare("UPDATE leads SET exclusion_reason=? WHERE id=?").run(input.exclusion_reason || null,lead.id);
      activity(db, actor, "lead_review", input.exclusion_reason ? "Excluded · " + input.exclusion_reason : "Restored to reports", {leadId:lead.id});
    }
    if (input.confirm_reply === true && !lead.first_human_reply_at) {
      db.prepare("UPDATE leads SET first_human_reply_at=? WHERE id=?").run(now(),lead.id);
      db.prepare("UPDATE crm_tasks SET completed_at=?,version=version+1 WHERE lead_id=? AND created_by='intake' AND completed_at IS NULL").run(now(),lead.id);
      activity(db,actor,"lead_review","First human reply confirmed",{leadId:lead.id});
    }
    if (input.confirm_qualified === true && !lead.first_qualified_at) {
      ensure(owner && db.prepare("SELECT id FROM crm_tasks WHERE lead_id=? AND completed_at IS NULL AND owner_id=? AND created_by!='intake'").get(lead.id,owner.id),
        "Assign an owner and a dated next task to that owner before qualifying.");
      ensure(!input.exclusion_reason && (lead.first_human_reply_at || input.confirm_reply === true), "Record a human reply before qualifying.");
      db.prepare("UPDATE leads SET first_qualified_at=? WHERE id=?").run(now(),lead.id);
      activity(db,actor,"lead_review","Reachable buyer, relevant need, paid intent and agreed next step confirmed",{leadId:lead.id});
    }
    activity(db, actor, "lead_updated", "Updated lead details.", {
      leadId: lead.id,
      clientId,
    });
    return leadDetails(lead.id);
  });
}
export function moveLead(input, actor) {
  return transaction((db) => {
    const lead = db.prepare("SELECT * FROM leads WHERE id=?").get(input.id);
    version(lead, input.version);
    ensure(!lead.archived_at, "Restore this lead before moving it.");
    ensure(
      STAGES.some((x) => x.id === input.stage),
      "Invalid stage.",
    );
    if (input.stage === "lost")
      ensure(
        text(input.reason, 1000).length >= 3,
        "Enter the reason this deal was lost.",
      );
    const rows = db
      .prepare(
        "SELECT id,sort_rank,version FROM leads WHERE status=? AND archived_at IS NULL AND id!=? ORDER BY sort_rank,id",
      )
      .all(input.stage, lead.id);
    const index = input.before_id
      ? rows.findIndex((x) => x.id === Number(input.before_id))
      : rows.length;
    ensure(index >= 0, "The destination changed. Refresh the board.", 409);
    const previous = rows[index - 1]?.sort_rank || 0,
      next = rows[index]?.sort_rank;
    let rank =
      next === undefined ? previous + 1024 : Math.floor((previous + next) / 2);
    if (next !== undefined && next - previous < 2) {
      rows.splice(index, 0, { id: lead.id });
      rows.forEach((row, i) => {
        if (row.id !== lead.id)
          db.prepare(
            "UPDATE leads SET sort_rank=?,version=version+1 WHERE id=?",
          ).run((i + 1) * 1024, row.id);
      });
      rank = (index + 1) * 1024;
    }
    db.prepare(
      "UPDATE leads SET status=?,sort_rank=?,lost_reason=?,version=version+1,updated_at=?,first_proposal_at=CASE WHEN ?='proposal' THEN COALESCE(first_proposal_at,?) ELSE first_proposal_at END,first_won_at=CASE WHEN ?='won' THEN COALESCE(first_won_at,?) ELSE first_won_at END WHERE id=?",
    ).run(
      input.stage,
      rank,
      input.stage === "lost" ? text(input.reason, 1000) : lead.lost_reason,
      now(), input.stage, now(), input.stage, now(),
      lead.id,
    );
    activity(
      db,
      actor,
      "stage_changed",
      `${lead.status} → ${input.stage}${input.stage === "lost" ? ": " + text(input.reason, 1000) : ""}`,
      { leadId: lead.id, clientId: lead.client_id },
    );
    return leadDetails(lead.id);
  });
}
export function archiveLead(input, actor) {
  return transaction((db) => {
    const row = db.prepare("SELECT * FROM leads WHERE id=?").get(input.id);
    version(row, input.version);
    db.prepare(
      "UPDATE leads SET archived_at=?,archived_by=?,version=version+1,updated_at=? WHERE id=?",
    ).run(
      input.restore ? null : now(),
      input.restore ? null : actor.id,
      now(),
      row.id,
    );
    activity(
      db,
      actor,
      input.restore ? "restored" : "archived",
      input.restore ? "Restored lead." : "Archived lead.",
      { leadId: row.id },
    );
    return leadDetails(row.id);
  });
}
function validateLinks(db, input) {
  if (input.lead_id && input.client_id) {
    const linked = db
      .prepare("SELECT client_id FROM leads WHERE id=?")
      .get(input.lead_id);
    ensure(
      linked && linked.client_id === input.client_id,
      "The lead is not linked to this client.",
    );
  }
}
export function addNote(input, actor) {
  ensure(text(input.body, 10000), "Write a note.");
  return transaction((db) => {
    validateLinks(db, input);
    ensure(input.lead_id || input.client_id, "Select a lead or client.");
    if (input.lead_id)
      ensure(
        db.prepare("SELECT id FROM leads WHERE id=?").get(input.lead_id),
        "Lead not found.",
        404,
      );
    if (input.client_id)
      ensure(
        db
          .prepare("SELECT id FROM crm_clients WHERE id=?")
          .get(input.client_id),
        "Client not found.",
        404,
      );
    activity(
      db,
      actor,
      ["call", "meeting"].includes(input.kind) ? input.kind : "note",
      input.body,
      {
        leadId: input.lead_id,
        clientId: input.client_id,
      },
    );
    return { saved: true };
  });
}
export function saveTask(input, actor) {
  return transaction((db) => {
    if (input.id) {
      const task = db
        .prepare("SELECT * FROM crm_tasks WHERE id=?")
        .get(input.id);
      version(task, input.version);
      db.prepare(
        "UPDATE crm_tasks SET completed_at=?,version=version+1 WHERE id=?",
      ).run(input.complete ? now() : null, task.id);
      activity(
        db,
        actor,
        "followup_updated",
        `${input.complete ? "Completed" : "Reopened"}: ${task.title}`,
        { leadId: task.lead_id, clientId: task.client_id },
      );
      return { saved: true };
    }
    validateLinks(db, input);
    ensure(input.lead_id || input.client_id, "Select a lead or client.");
    const title = text(input.title, 200);
    ensure(title, "Enter a follow-up.");
    const due = new Date(
      input.due_local
        ? localInstant(
            input.due_local,
            setting("business", {}).timezone || "Asia/Karachi",
            input.occurrence,
          )
        : input.due_at,
    );
    ensure(!Number.isNaN(due.valueOf()), "Choose a due date and time.");
    if (input.lead_id)
      ensure(
        db.prepare("SELECT id FROM leads WHERE id=?").get(input.lead_id),
        "Lead not found.",
        404,
      );
    if (input.client_id)
      ensure(
        db
          .prepare("SELECT id FROM crm_clients WHERE id=?")
          .get(input.client_id),
        "Client not found.",
        404,
      );
    if (input.owner_id)
      ensure(
        db
          .prepare("SELECT id FROM crm_owners WHERE id=? AND active=1")
          .get(input.owner_id),
        "Owner is unavailable.",
      );
    const taskId = id();
    db.prepare(
      "INSERT INTO crm_tasks(id,lead_id,client_id,title,owner_id,due_at,created_by,created_at) VALUES(?,?,?,?,?,?,?,?)",
    ).run(
      taskId,
      input.lead_id || null,
      input.client_id || null,
      title,
      input.owner_id || null,
      due.toISOString(),
      actor.id,
      now(),
    );
    activity(db, actor, "followup_created", `Follow-up: ${title}`, {
      leadId: input.lead_id,
      clientId: input.client_id,
    });
    return { id: taskId };
  });
}

export function exportBoardCsv(input, actor) {
  const db = getCrmDb(),
    query = filters(input, actor);
  const columns = [
    "id",
    "name",
    "email",
    "phone",
    "company",
    "status",
    "service_slug",
    "owner",
    "currency",
    "amount_minor",
    "estimated_value",
    "source",
    "created_at",
    "updated_at",
  ];
  const rows = db
    .prepare(
      `SELECT ${columns.map((x) => `l.${x}`).join(",")} FROM leads l WHERE ${query.where} ORDER BY l.id`,
    )
    .all(...query.args);
  const cell = (value) => {
    let raw = String(value ?? "");
    if (/^[\s]*[=+@-]/.test(raw) || /^[\t\r\n]/.test(raw)) raw = `'${raw}`;
    return `"${raw.replaceAll('"', '""')}"`;
  };
  activity(
    db,
    actor,
    "leads_exported",
    `Exported ${rows.length} filtered leads.`,
  );
  return (
    "\ufeff" +
    [
      columns
        .map((x) =>
          x === "estimated_value" ? "legacy_estimate_currency_unconfirmed" : x,
        )
        .join(","),
      ...rows.map((row) => columns.map((x) => cell(row[x])).join(",")),
    ].join("\r\n")
  );
}
