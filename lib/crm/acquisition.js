import { randomUUID } from "node:crypto";
import { publicPath, validOffer, offers } from "../lead-context.js";

export function assignIntake(db, leadId, input, service, session, inferred, now) {
  const offer = validOffer(input.offerId, service);
  const entry = publicPath(session?.entry_path) || publicPath(input.entryPath);
  const basis = inferred ? "inferred" : entry && session ? "session" :
    entry && input.sessionId ? "submission" : "unknown";
  const routing = {
    "nextjs-audit": process.env.CRM_AUDIT_OWNER,
    "booking-system": process.env.CRM_BOOKING_OWNER,
    "custom-crm": process.env.CRM_SOFTWARE_OWNER,
  };
  const owner = db.prepare("SELECT * FROM crm_owners WHERE active=1 AND name IN (?,?) ORDER BY name=? DESC LIMIT 1")
    .get(routing[offer] || "", process.env.CRM_INTAKE_OWNER || "Zeeshan Khan", routing[offer] || "");
  db.prepare(`UPDATE leads SET entry_path_at_submit=?, offer_id=?, attribution_basis=?,
    owner_id=?, owner_user_id=?, owner=? WHERE id=?`).run(
    entry, offer || null, basis, owner?.id || null, owner?.user_id || null, owner?.name || "", leadId);
  const due = new Date(now);
  do { due.setUTCDate(due.getUTCDate()+1); } while ([0,6].includes(due.getUTCDay()));
  db.prepare(`INSERT INTO crm_tasks(id,lead_id,title,owner_id,due_at,created_by,created_at)
    VALUES(?,?,?,?,?,'intake',?)`).run(randomUUID(),leadId,
    "Reply to inquiry · " + (offers[offer]?.label || service), owner?.id || null,due.toISOString(),now);
}

// An exact late match may fill missing evidence. Never replace the original landing.
export function reconcileIntake(db, sessionId) {
  const s = db.prepare("SELECT * FROM analytics_sessions WHERE session_id=?").get(sessionId);
  if (!s || !publicPath(s.entry_path)) return;
  const related = db.prepare(`SELECT * FROM leads WHERE session_id=? AND attribution_basis IN ('unknown','submission')`).all(sessionId);
  let matched = false;
  for (const lead of related) {
    if (lead.visitor_id && s.visitor_id && lead.visitor_id !== s.visitor_id) continue;
    matched = true;
    const channel = lead.channel === "Paid Ads" || s.channel === "Paid Ads" ? "Paid Ads" :
      lead.channel === "Direct" ? s.channel : lead.channel;
    db.prepare(`UPDATE leads SET entry_path_at_submit=COALESCE(entry_path_at_submit,?), attribution_basis='session',
      channel=?,referrer=COALESCE(NULLIF(referrer,''),?) WHERE id=?`).run(s.entry_path,channel,s.referrer,lead.id);
  }
  if (matched) db.prepare("UPDATE analytics_sessions SET converted_lead=1 WHERE session_id=?").run(sessionId);
}

export function acquisitionReport(db) {
  return db.prepare(`SELECT COALESCE(offer_id,service_slug) AS offer, entry_path_at_submit AS landing,
    COUNT(*) AS inquiries, COUNT(first_human_reply_at) AS replied, COUNT(first_qualified_at) AS qualified,
    COUNT(first_proposal_at) AS proposals, COUNT(first_won_at) AS won,
    SUM(source='probo_chat_card') AS advisor, SUM(status='lost') AS lost,
    SUM(status NOT IN ('lost','won')) AS open,
    SUM(CASE WHEN referrer LIKE 'https://www.google.%' OR referrer='https://google.com' OR lower(utm_source)='google' THEN 1 ELSE 0 END) AS google
    FROM leads WHERE archived_at IS NULL AND exclusion_reason IS NULL AND channel='Organic Search'
      AND attribution_basis IN ('session','submission') AND entry_path_at_submit IS NOT NULL
      AND source IN ('contact_form','probo_chat_card') AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')
    GROUP BY 1,2 ORDER BY qualified DESC, inquiries DESC`).all();
}

// Use the same 90-day cutoff as acquisitionReport. Events never create inquiries.
export function organicActivity(db) {
  const results = db.prepare(`WITH tagged AS (
    SELECT e.session_id, e.event_type, e.path,
      CASE WHEN json_valid(e.meta_json) THEN json_extract(e.meta_json,'$.offerId') END AS offer
    FROM analytics_events e JOIN analytics_sessions s ON e.session_id=s.session_id AND e.visitor_id=s.visitor_id
    WHERE s.channel='Organic Search' AND COALESCE(s.utm_source,'') <> 'projekts_qa'
      AND s.started_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-90 days')
      AND e.event_type IN ('pageview','cta_click','contact_focus','probo_handoff_started','lead_failed')
    )
    SELECT offer,
      COUNT(DISTINCT CASE WHEN event_type='pageview' THEN session_id END) AS views,
      COUNT(DISTINCT CASE WHEN event_type='cta_click' THEN session_id END) AS actions,
      COUNT(DISTINCT CASE WHEN event_type='contact_focus' THEN session_id END) AS forms,
      COUNT(DISTINCT CASE WHEN event_type='probo_handoff_started' THEN session_id END) AS handoffs,
      SUM(event_type='lead_failed') AS failures,
      COUNT(DISTINCT CASE WHEN event_type='lead_failed' THEN session_id END) AS affected
    FROM tagged WHERE offer IS NOT NULL GROUP BY offer`).all();
  return Object.entries(offers).map(([id,info])=>({
    offer:id, label:info.label, views:0, actions:0, forms:0, handoffs:0, failures:0, affected:0,
    ...results.find(row=>row.offer===id)
  }));
}
