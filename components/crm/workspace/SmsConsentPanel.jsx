"use client";

import { useState } from "react";
import { DateText, ErrorBox, Field, useAction } from "./shared";

const sources = {
  contact_form: "Website inquiry", probo_chat_card: "Probo handoff", probo_report: "Probo report",
  sms_stop: "SMS STOP", email: "Email", phone: "Phone", customer_service: "Customer service",
};

const labels = {
  granted: "Granted",
  not_granted: "Not granted",
  unknown: "Unknown or undocumented",
  revoked: "Revoked",
};

export default function SmsConsentPanel({ sms, name }) {
  const action = useAction();
  const [recording, setRecording] = useState(false);
  if (!sms) return null;
  return (
    <section className="cw-section" style={{ overflowWrap: "anywhere" }}>
      <h3>SMS consent{name && " · " + name}</h3>
      <p><strong>{labels[sms.status]}</strong> · {sms.phone || "No valid SMS number"}</p>
      {sms.grantedAt && <p>Opted in <DateText value={sms.grantedAt} time /> · {sources[sms.source]} · {sms.version}</p>}
      {sms.revokedAt && <p>Opted out <DateText value={sms.revokedAt} time /> · {sources[sms.revokedVia]}</p>}
      <p className="cw-muted">Inquiry and client projects only. SMS sending is disabled.</p>
      {sms.events?.length > 0 && (
        <details>
          <summary>Review consent history ({sms.events.length})</summary>
          {sms.events.map(event => (
            <article key={event.id} className="cw-section">
              <strong>#{event.id} · {labels[event.status]} · {sources[event.source]}</strong>
              <p>{event.created_at} · {event.phone || "No valid SMS number"}{event.recipient_email && " · " + event.recipient_email}</p>
              <p>{event.sender} · {event.purpose === "inquiry_and_client_projects" ? "Inquiry and client projects" : event.purpose}</p>
              {event.wording && <p>{event.page_url || "Page unavailable"} · {event.wording_version}<br />{event.wording}</p>}
              {event.actor_name && <p>{event.actor_name} · {event.reason}</p>}
            </article>
          ))}
        </details>
      )}
      {sms.target && sms.phone && sms.status !== "revoked" && (recording ? (
        <form className="cw-form" onSubmit={async event => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const result = await action.run("sms.withdraw", {
            ...sms.target, source: fields.get("source"), reason: fields.get("reason"),
          });
          if (result) setRecording(false);
        }}>
          <p>This will suppress texts to {sms.phone} across all records.</p>
          <Field label="Request channel">
            <select name="source" required defaultValue="">
              <option value="">Choose a channel</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="customer_service">Other customer service request</option>
            </select>
          </Field>
          <Field label="Documented request or support reference">
            <textarea name="reason" maxLength={500} required />
          </Field>
          <ErrorBox error={action.error} />
          <div className="cw-form-actions">
            <button type="button" onClick={() => setRecording(false)}>Cancel</button>
            <button className="cw-primary" disabled={action.busy}>Confirm withdrawal</button>
          </div>
        </form>
      ) : <button type="button" onClick={() => setRecording(true)}>Record SMS withdrawal</button>)}
    </section>
  );
}
