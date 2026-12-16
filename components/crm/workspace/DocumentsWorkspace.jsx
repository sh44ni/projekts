"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Icon from "./Icon";
import { canAccess } from "../../../lib/crm/definitions";
import { calculateDocument, toMinor } from "../../../lib/crm/money";
import {
  useWorkspace,
  useData,
  useAction,
  useDirty,
  Modal,
  WorkspaceCanvas,
  RecordDialog,
  Field,
  PageHead,
  Tabs,
  Money,
  Status,
  ErrorBox,
  Loading,
  Empty,
  Activity,
  CurrencySelect,
  ClientPicker,
  DateText,
  ConfirmAction,
  ActionMenu,
} from "./shared";

function DocumentEditor({
  kind,
  document,
  source,
  clientId,
  leadId,
  onClose,
  onSaved,
}) {
  const { meta } = useWorkspace();
  const base = document?.content || source?.content;
  const [input, setInput] = useState(() => ({
    kind,
    id: document?.id,
    version: document?.version,
    source_id: source?.id,
    client_id: document?.client_id || source?.client_id || clientId || "",
    lead_id: document?.lead_id || source?.lead_id || leadId || "",
    title: document?.title || "",
    currency:
      document?.currency || source?.currency || meta?.defaultCurrency || "",
    lineItems: base?.inputs.lineItems || [
      { description: "", quantity: "1", unitPrice: "" },
    ],
    discount: base?.inputs.discount || "0",
    taxRate: base?.inputs.taxRate || "0",
    scope: base?.scope || "",
    terms: base?.terms || "",
    schedule: base?.schedule || "",
    milestones: base?.milestones || "",
    exclusions: base?.exclusions || "",
    valid_until: base?.validUntil || "",
    signer_name: base?.signerName || "",
    signer_email: base?.signerEmail || "",
    due_date: document?.due_date || "",
    template_id: "",
  }));
  const [dirty, setDirty] = useState(false),
    [settingsOpen, setSettingsOpen] = useState(false),
    [pendingCurrency, setPendingCurrency] = useState(""),
    action = useAction(),
    templates = useData("templates");
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  let calculation = null,
    calculationError = "";
  try {
    calculation = calculateDocument(
      input.lineItems,
      input.currency,
      input.discount,
      input.taxRate,
    );
  } catch (err) {
    calculationError = err.message;
  }
  const line = (index, key, value) =>
    update(
      "lineItems",
      input.lineItems.map((item, i) =>
        i === index ? { ...item, [key]: value } : item,
      ),
    );
  return (
    <WorkspaceCanvas
      title={document ? `Edit ${kind} draft` : `New ${kind}`}
      dirty={dirty}
      onClose={onClose}
    >
      <form
        className="cw-composer-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = await action.run("document.save", input);
          if (result) {
            setDirty(false);
            onSaved(result.id);
            onClose();
          }
        }}
      >
        <div className="cw-composer-toolbar">
          <span className="cw-muted">
            {dirty ? "Unsaved changes" : "Private draft"} ·{" "}
            {input.currency || "Choose currency"}
          </span>
          <button type="button" onClick={() => setSettingsOpen(true)}>
            <Icon name="settings" />
            Document settings
          </button>
          <button
            type="submit"
            className="cw-primary"
            disabled={action.busy || !calculation || !input.client_id}
          >
            <Icon name="save" />
            {action.busy ? "Saving…" : "Save draft"}
          </button>
        </div>
        <div className="cw-composer-content">
          {source && (
            <p className="cw-notice">
              Scope and pricing copied from {source.number || source.title}.
              Review this draft before using it.
            </p>
          )}
          {!input.client_id && (
            <p className="cw-notice">
              Choose a client in Document settings before saving this draft.
            </p>
          )}
          <ErrorBox error={action.error} />
          <article className="cw-editor-paper">
            <header className="cw-editor-parties">
              <div>
                <span className="cw-eyebrow">{kind.toUpperCase()}</span>
                <strong>
                  {document?.content?.issuer?.legalName ||
                    source?.content?.issuer?.legalName ||
                    "Issuing entity from workspace settings"}
                </strong>
                <p>Private draft · not sent</p>
              </div>
              <div>
                <span className="cw-eyebrow">CURRENCY</span>
                <strong>{input.currency || "Not selected"}</strong>
                <p>{input.due_date || input.valid_until || "Date not set"}</p>
              </div>
            </header>
            <Field label="Document title">
              <input
                value={input.title}
                maxLength={180}
                onChange={(e) => update("title", e.target.value)}
                placeholder={`${kind[0].toUpperCase() + kind.slice(1)} for the selected client`}
              />
            </Field>
            <Field label="Scope and deliverables">
              <textarea
                rows={4}
                value={input.scope}
                onChange={(e) => update("scope", e.target.value)}
                placeholder="Describe the outcome, deliverables and boundaries."
              />
            </Field>
            <section className="cw-editor-items">
              <div className="cw-section-heading">
                <h3>Line items</h3>
                <button
                  type="button"
                  className="cw-quiet"
                  disabled={input.lineItems.length >= 100}
                  onClick={() =>
                    update("lineItems", [
                      ...input.lineItems,
                      { description: "", quantity: "1", unitPrice: "" },
                    ])
                  }
                >
                  <Icon name="plus" />
                  Add item
                </button>
              </div>
              <div className="cw-line-heading">
                <span>Description</span>
                <span>Quantity</span>
                <span>Unit price</span>
                <span>Amount</span>
                <span />
              </div>
              {input.lineItems.map((item, i) => (
                <div className="cw-editor-line" key={i}>
                  <Field label={`Item ${i + 1} description`}>
                    <input
                      required
                      maxLength={500}
                      value={item.description}
                      onChange={(e) => line(i, "description", e.target.value)}
                      placeholder="Deliverable or service"
                    />
                  </Field>
                  <Field label={`Item ${i + 1} quantity`}>
                    <input
                      required
                      inputMode="decimal"
                      value={item.quantity}
                      onChange={(e) => line(i, "quantity", e.target.value)}
                    />
                  </Field>
                  <Field label={`Item ${i + 1} unit price`}>
                    <input
                      required
                      inputMode="decimal"
                      value={item.unitPrice}
                      onChange={(e) => line(i, "unitPrice", e.target.value)}
                    />
                  </Field>
                  <span className="cw-line-total">
                    {calculation?.lines[i] ? (
                      <Money
                        value={calculation.lines[i].totalMinor}
                        currency={input.currency}
                      />
                    ) : (
                      "—"
                    )}
                  </span>
                  <button
                    type="button"
                    className="cw-icon"
                    aria-label={`Remove item ${i + 1}`}
                    disabled={input.lineItems.length === 1}
                    onClick={() =>
                      update(
                        "lineItems",
                        input.lineItems.filter((_, n) => n !== i),
                      )
                    }
                  >
                    <Icon name="close" />
                  </button>
                </div>
              ))}
            </section>
            <div className="cw-editor-pricing">
              <div className="cw-grid-2">
                <Field label="Fixed discount">
                  <input
                    inputMode="decimal"
                    value={input.discount}
                    onChange={(e) => update("discount", e.target.value)}
                  />
                </Field>
                <Field label="Tax rate (%)">
                  <input
                    inputMode="decimal"
                    value={input.taxRate}
                    onChange={(e) => update("taxRate", e.target.value)}
                  />
                </Field>
              </div>
              {calculation ? (
                <dl className="cw-totals">
                  <dt>Subtotal</dt>
                  <dd>
                    <Money
                      value={calculation.subtotalMinor}
                      currency={input.currency}
                    />
                  </dd>
                  <dt>Discount</dt>
                  <dd>
                    <Money
                      value={calculation.discountMinor}
                      currency={input.currency}
                    />
                  </dd>
                  <dt>Tax</dt>
                  <dd>
                    <Money
                      value={calculation.taxMinor}
                      currency={input.currency}
                    />
                  </dd>
                  <dt>Total · {input.currency}</dt>
                  <dd>
                    <strong>
                      <Money
                        value={calculation.totalMinor}
                        currency={input.currency}
                      />
                    </strong>
                  </dd>
                </dl>
              ) : (
                <p className="cw-muted">{calculationError}</p>
              )}
            </div>
            <div className="cw-grid-2">
              <Field label="Schedule">
                <textarea
                  value={input.schedule}
                  onChange={(e) => update("schedule", e.target.value)}
                />
              </Field>
              <Field label="Payment milestones">
                <textarea
                  value={input.milestones}
                  onChange={(e) => update("milestones", e.target.value)}
                />
              </Field>
            </div>
            <Field label="Exclusions">
              <textarea
                value={input.exclusions}
                onChange={(e) => update("exclusions", e.target.value)}
              />
            </Field>
            <Field label="Reviewed terms">
              <textarea
                rows={7}
                value={input.terms}
                onChange={(e) => update("terms", e.target.value)}
              />
            </Field>
            <footer className="cw-editor-footnote">
              Drafts remain private. Sending, acceptance, signing and issuance
              are separately recorded actions.
            </footer>
          </article>
        </div>
      </form>
      {settingsOpen && (
        <Modal title="Document settings" onClose={() => setSettingsOpen(false)}>
          <div className="cw-form cw-dialog-body">
            {!document && !source && (
              <ClientPicker
                value={input.client_id}
                onChange={(v) => {
                  update("client_id", v);
                  update("lead_id", "");
                }}
              />
            )}
            <div className="cw-grid-2">
              <Field label="Currency">
                <CurrencySelect
                  required
                  value={input.currency}
                  onChange={(v) => {
                    if (v !== input.currency) setPendingCurrency(v);
                  }}
                />
              </Field>
              <Field label={kind === "invoice" ? "Due date" : "Valid until"}>
                <input
                  type="date"
                  value={
                    kind === "invoice" ? input.due_date : input.valid_until
                  }
                  onChange={(e) =>
                    update(
                      kind === "invoice" ? "due_date" : "valid_until",
                      e.target.value,
                    )
                  }
                />
              </Field>
            </div>
            <Field label="Apply terms template">
              <select
                value={input.template_id}
                onChange={(e) => {
                  const t = templates.data?.find(
                    (x) => x.id === e.target.value,
                  );
                  update("template_id", e.target.value);
                  if (t) update("terms", t.body);
                }}
              >
                <option value="">Custom terms</option>
                {templates.data
                  ?.filter((x) => x.kind === kind)
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name} · v{x.version}
                    </option>
                  ))}
              </select>
            </Field>
            {kind === "contract" && (
              <div className="cw-grid-2">
                <Field label="Intended signer name">
                  <input
                    value={input.signer_name}
                    onChange={(e) => update("signer_name", e.target.value)}
                  />
                </Field>
                <Field label="Intended signer email">
                  <input
                    type="email"
                    value={input.signer_email}
                    onChange={(e) => update("signer_email", e.target.value)}
                  />
                </Field>
              </div>
            )}
            <p className="cw-muted">
              These values form the saved draft. Issued document snapshots
              remain unchanged.
            </p>
            <div className="cw-form-actions">
              <button
                className="cw-primary"
                type="button"
                onClick={() => setSettingsOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}
      {pendingCurrency && (
        <Modal
          title="Change document currency?"
          onClose={() => setPendingCurrency("")}
        >
          <div className="cw-dialog-body">
            <p>
              Unit prices and the fixed discount will be cleared. Enter them
              again in {pendingCurrency}; this does not convert amounts.
            </p>
            <div className="cw-form-actions">
              <button onClick={() => setPendingCurrency("")}>
                Keep currency
              </button>
              <button
                className="cw-primary"
                onClick={() => {
                  update("currency", pendingCurrency);
                  update(
                    "lineItems",
                    input.lineItems.map((item) => ({ ...item, unitPrice: "" })),
                  );
                  update("discount", "0");
                  setPendingCurrency("");
                }}
              >
                Change currency
              </button>
            </div>
          </div>
        </Modal>
      )}
    </WorkspaceCanvas>
  );
}

function StatusForm({ document, next, onClose }) {
  const { meta } = useWorkspace(),
    action = useAction(),
    [input, setInput] = useState({
      id: document.id,
      version: document.version,
      status: next,
      event_date: meta.today,
      reason: "",
      evidence_file_id: "",
      signer_name: document.content.signerName,
      signer_email: document.content.signerEmail,
    });
  const [reviewing, setReviewing] = useState(false),
    original = useRef(JSON.stringify(input));
  const dirty = JSON.stringify(input) !== original.current;
  useDirty(dirty);
  const update = (key, value) => setInput((old) => ({ ...old, [key]: value }));
  return (
    <Modal
      title={`Record ${next.replaceAll("_", " ")}`}
      onClose={onClose}
      dirty={dirty}
    >
      <form
        className="cw-form"
        onChangeCapture={() => setReviewing(false)}
        onSubmit={async (e) => {
          e.preventDefault();
          if (!reviewing) {
            setReviewing(true);
            return;
          }
          if (await action.run("document.transition", input)) onClose();
        }}
      >
        <p>
          {next === "sent"
            ? "Record that this document was sent externally. This action does not send an email."
            : next === "signed"
              ? "Record external signing with the signed copy attached below. This is a manual evidence record."
              : next === "issued"
                ? "Issue this reviewed invoice and assign its permanent number. It remains unpaid until receipts or credits settle its balance."
                : `Record the actual ${next} event. The document history retains this change.`}
        </p>
        <Field label="Actual event date">
          <input
            type="date"
            required
            max={meta.today}
            value={input.event_date}
            onChange={(e) => update("event_date", e.target.value)}
          />
        </Field>
        {["voided", "terminated", "superseded"].includes(next) && (
          <Field label="Reason">
            <textarea
              required
              minLength={3}
              value={input.reason}
              onChange={(e) => update("reason", e.target.value)}
            />
          </Field>
        )}
        {next === "signed" && (
          <>
            <Field label="Externally signed copy">
              <select
                required
                value={input.evidence_file_id}
                onChange={(e) => update("evidence_file_id", e.target.value)}
              >
                <option value="">Choose attached evidence</option>
                {document.files
                  .filter((x) => x.purpose === "signature")
                  .map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                    </option>
                  ))}
              </select>
            </Field>
            <Field label="Actual signer name">
              <input
                required
                value={input.signer_name}
                onChange={(e) => update("signer_name", e.target.value)}
              />
            </Field>
            <Field label="Actual signer email">
              <input
                required
                type="email"
                value={input.signer_email}
                onChange={(e) => update("signer_email", e.target.value)}
              />
            </Field>
            <small>
              Upload the signed PDF or image in Files before recording signing.
            </small>
          </>
        )}
        {reviewing && (
          <p className="cw-notice" role="status">
            Review: {document.number || document.title} ·{" "}
            <Money value={document.total_minor} currency={document.currency} />{" "}
            · {next.replaceAll("_", " ")} on {input.event_date}. This is a
            recorded document event; no email or signing request is sent.
          </p>
        )}
        <ErrorBox error={action.error} />
        <button className="cw-primary" disabled={action.busy}>
          {reviewing ? `Confirm ${next.replaceAll("_", " ")}` : "Review change"}
        </button>
      </form>
    </Modal>
  );
}

function Files({ document, writable }) {
  const { refresh } = useWorkspace(),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [selected, setSelected] = useState(false);
  useDirty(selected);
  return (
    <section className="cw-section">
      <h3>Protected files</h3>
      <p className="cw-muted">
        PDF, PNG or JPEG, up to 10 MB. Downloads require workspace access.
      </p>
      {document.files.length ? (
        <ul className="cw-record-list">
          {document.files.map((file) => (
            <li key={file.id}>
              <a href={`/api/crm/files?id=${file.id}`}>{file.name}</a>
              <span>
                {file.purpose} · {Math.ceil(file.size / 1024)} KB
              </span>
              <DateText value={file.created_at} time />
            </li>
          ))}
        </ul>
      ) : (
        <Empty title="No attachments" />
      )}
      {writable && (
        <form
          className="cw-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget,
              body = new FormData(form);
            body.set("documentId", document.id);
            setBusy(true);
            setError("");
            try {
              const response = await fetch("/api/crm/files", {
                method: "POST",
                body,
              });
              const result = await response.json();
              if (!response.ok) throw Error(result.error || "Upload failed.");
              form.reset();
              setSelected(false);
              refresh();
            } catch (err) {
              setError(err.message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <Field label="Purpose">
            <select name="purpose">
              <option value="attachment">Attachment</option>
              <option value="signature">Externally signed copy</option>
              <option value="receipt">Payment evidence</option>
            </select>
          </Field>
          <Field label="File">
            <input
              type="file"
              required
              name="file"
              onChange={(e) => setSelected(Boolean(e.target.files?.length))}
              accept="application/pdf,image/png,image/jpeg"
            />
          </Field>
          <ErrorBox error={error} />
          <button disabled={busy}>
            {busy ? "Uploading…" : "Upload private file"}
          </button>
        </form>
      )}
    </section>
  );
}

function PaymentForm({ document, onClose }) {
  const { meta } = useWorkspace(),
    action = useAction(),
    [input, setInput] = useState({
      document_id: document.id,
      version: document.version,
      amount: "",
      paid_date: meta.today,
      method: "bank",
      reference: "",
      note: "",
      verified: false,
      payment_id: "",
      evidence_file_id: "",
    });
  const [allocate, setAllocate] = useState(""),
    [explicit, setExplicit] = useState(false),
    [reviewing, setReviewing] = useState(false);
  const dirty = Boolean(
    input.amount ||
      input.reference ||
      input.payment_id ||
      input.note ||
      input.evidence_file_id ||
      input.verified ||
      input.method !== "bank" ||
      input.paid_date !== meta.today ||
      explicit ||
      allocate,
  );
  useDirty(dirty);
  const update = (key, value) => setInput((old) => ({ ...old, [key]: value }));
  const available = document.payments.filter(
    (p) => !p.reversed_at && p.amount_minor > p.allocated_minor,
  );
  let impact = null;
  try {
    const selected = available.find((p) => p.id === input.payment_id);
    const funds = selected
      ? selected.amount_minor - selected.allocated_minor
      : toMinor(input.amount, document.currency);
    const applied = explicit
      ? allocate
        ? toMinor(allocate, document.currency)
        : 0
      : Math.min(funds, document.balanceMinor);
    if (applied <= funds && applied <= document.balanceMinor)
      impact = {
        funds,
        applied,
        remaining: document.balanceMinor - applied,
        unapplied: funds - applied,
      };
  } catch {}
  return (
    <Modal title="Record receipt / allocate" onClose={onClose} dirty={dirty}>
      <form
        className="cw-form"
        onChangeCapture={() => setReviewing(false)}
        onSubmit={async (e) => {
          e.preventDefault();
          if (!reviewing) {
            setReviewing(true);
            return;
          }
          if (
            await action.run("payment.record", {
              ...input,
              ...(explicit ? { allocate_amount: allocate } : {}),
            })
          )
            onClose();
        }}
      >
        <p>
          Manually record a verified receipt in {document.currency}. Available
          funds are allocated up to the invoice balance; the remainder stays
          unapplied.
        </p>
        <Field label="Receipt">
          <select
            value={input.payment_id}
            onChange={(e) => update("payment_id", e.target.value)}
          >
            <option value="">New verified receipt</option>
            {available.map((p) => (
              <option key={p.id} value={p.id}>
                {p.reference} · {document.currency}{" "}
                {(p.amount_minor - p.allocated_minor) /
                  10 **
                    new Intl.NumberFormat("en", {
                      style: "currency",
                      currency: document.currency,
                    }).resolvedOptions().maximumFractionDigits}{" "}
                available
              </option>
            ))}
          </select>
        </Field>
        {!input.payment_id && (
          <>
            <Field label={`Amount received · ${document.currency}`}>
              <input
                required
                inputMode="decimal"
                value={input.amount}
                onChange={(e) => update("amount", e.target.value)}
              />
            </Field>
            <div className="cw-grid-2">
              <Field label="Date received">
                <input
                  required
                  type="date"
                  max={meta.today}
                  value={input.paid_date}
                  onChange={(e) => update("paid_date", e.target.value)}
                />
              </Field>
              <Field label="Method">
                <select
                  value={input.method}
                  onChange={(e) => update("method", e.target.value)}
                >
                  {["bank", "cash", "card", "other"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Unique receipt reference">
              <input
                required
                minLength={3}
                value={input.reference}
                onChange={(e) => update("reference", e.target.value)}
              />
            </Field>
            <Field label="Evidence (optional)">
              <select
                value={input.evidence_file_id}
                onChange={(e) => update("evidence_file_id", e.target.value)}
              >
                <option value="">No attachment</option>
                {document.files.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Receipt note">
              <textarea
                value={input.note}
                onChange={(e) => update("note", e.target.value)}
              />
            </Field>
            <label className="cw-check">
              <input
                type="checkbox"
                required
                checked={input.verified}
                onChange={(e) => update("verified", e.target.checked)}
              />
              I verified this receipt against the actual payment evidence.
            </label>
          </>
        )}
        <label className="cw-check">
          <input
            type="checkbox"
            checked={explicit}
            onChange={(e) => setExplicit(e.target.checked)}
          />
          Choose an explicit allocation
        </label>
        {explicit && (
          <Field label="Amount to allocate (blank leaves all funds unapplied)">
            <input
              inputMode="decimal"
              value={allocate}
              onChange={(e) => setAllocate(e.target.value)}
            />
          </Field>
        )}
        {impact && (
          <dl className="cw-totals">
            <dt>Allocation to this invoice</dt>
            <dd>
              <Money value={impact.applied} currency={document.currency} />
            </dd>
            <dt>Funds left unapplied</dt>
            <dd>
              <Money value={impact.unapplied} currency={document.currency} />
            </dd>
            <dt>Invoice remaining</dt>
            <dd>
              <Money value={impact.remaining} currency={document.currency} />
            </dd>
          </dl>
        )}
        {reviewing && (
          <p className="cw-notice" role="status">
            Review the receipt reference, evidence and allocation above. Confirm
            to record it. This performs no bank transaction.
          </p>
        )}
        <ErrorBox error={action.error} />
        <button className="cw-primary" disabled={action.busy || !impact}>
          {reviewing
            ? "Confirm receipt / allocation"
            : "Review receipt / allocation"}
        </button>
      </form>
    </Modal>
  );
}

function CreditForm({ document, onClose }) {
  const action = useAction(),
    [amount, setAmount] = useState(""),
    [reason, setReason] = useState(""),
    [reviewing, setReviewing] = useState(false);
  let creditMinor = null;
  try {
    creditMinor = toMinor(amount, document.currency);
  } catch {}
  useDirty(Boolean(amount || reason));
  return (
    <Modal
      title="Issue credit adjustment"
      onClose={onClose}
      dirty={Boolean(amount || reason)}
    >
      <form
        className="cw-form"
        onChangeCapture={() => setReviewing(false)}
        onSubmit={async (e) => {
          e.preventDefault();
          if (!reviewing) {
            setReviewing(true);
            return;
          }
          if (
            await action.run("invoice.credit", {
              id: document.id,
              version: document.version,
              amount,
              reason,
            })
          )
            onClose();
        }}
      >
        <p>
          Reduce the outstanding amount with a numbered, retained credit.
          Release an allocation first when a payment needs to become unapplied.
          This action does not refund a bank payment.
        </p>
        <Field label={`Credit amount · ${document.currency}`}>
          <input
            required
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
        <Field label="Reason">
          <textarea
            required
            minLength={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Field>
        {creditMinor !== null && creditMinor <= document.balanceMinor && (
          <dl className="cw-totals">
            <dt>Credit adjustment</dt>
            <dd>
              <Money value={creditMinor} currency={document.currency} />
            </dd>
            <dt>Outstanding after credit</dt>
            <dd>
              <Money
                value={document.balanceMinor - creditMinor}
                currency={document.currency}
              />
            </dd>
          </dl>
        )}
        {reviewing && (
          <p className="cw-notice" role="status">
            Confirm this numbered credit and its reason. The adjustment remains
            in the document history and performs no refund.
          </p>
        )}
        <ErrorBox error={action.error} />
        <button
          className="cw-primary"
          disabled={
            action.busy ||
            creditMinor === null ||
            creditMinor <= 0 ||
            creditMinor > document.balanceMinor
          }
        >
          {reviewing ? "Confirm credit adjustment" : "Review credit adjustment"}
        </button>
      </form>
    </Modal>
  );
}

function Billing({ document, writable }) {
  const [payment, setPayment] = useState(false),
    [credit, setCredit] = useState(false),
    [correction, setCorrection] = useState(null);
  return (
    <>
      <dl className="cw-totals">
        <dt>Issued total</dt>
        <dd>
          <Money value={document.total_minor} currency={document.currency} />
        </dd>
        <dt>Recorded allocations</dt>
        <dd>
          <Money value={document.paidMinor} currency={document.currency} />
        </dd>
        <dt>Credits</dt>
        <dd>
          <Money value={document.creditMinor} currency={document.currency} />
        </dd>
        <dt>Outstanding</dt>
        <dd>
          <strong>
            <Money value={document.balanceMinor} currency={document.currency} />
          </strong>
        </dd>
      </dl>
      <p className="cw-muted">
        Operational billing records. Receipts are manually verified; Accounts
        remains DIP.
      </p>
      {writable && document.status === "issued" && (
        <div className="cw-actions">
          <button className="cw-primary" onClick={() => setPayment(true)}>
            Record receipt / allocate
          </button>
          <ActionMenu>
            <button onClick={() => setCredit(true)}>Issue credit</button>
          </ActionMenu>
        </div>
      )}
      <h3>Client receipts · {document.currency}</h3>
      {document.payments.length ? (
        <ul className="cw-record-list">
          {document.payments.map((p) => (
            <li key={p.id}>
              <strong>
                {p.reference} {p.reversed_at && <Status value="reversed" />}
              </strong>
              <span>
                <Money value={p.amount_minor} currency={p.currency} /> ·{" "}
                {p.method} · {p.paid_date}
              </span>
              <span>
                Unapplied:{" "}
                <Money
                  value={p.reversed_at ? 0 : p.amount_minor - p.allocated_minor}
                  currency={p.currency}
                />
              </span>
              {writable && !p.reversed_at && (
                <ActionMenu label="Receipt actions">
                  <button
                    onClick={() =>
                      setCorrection({
                        title: "Reverse receipt record",
                        action: "payment.reverse",
                        input: { payment_id: p.id },
                        amount: p.amount_minor,
                        impact: document.allocations
                          .filter(
                            (a) =>
                              a.payment_id === p.id &&
                              !a.released_at &&
                              !a.reversed_at,
                          )
                          .reduce((n, a) => n + a.amount_minor, 0),
                        allAllocations: p.allocated_minor,
                      })
                    }
                  >
                    Reverse receipt record
                  </button>
                </ActionMenu>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Empty title="No receipts recorded" />
      )}
      <h3>Invoice allocation history</h3>
      <ul className="cw-record-list">
        {document.allocations.map((a) => (
          <li key={a.id}>
            <strong>{a.reference}</strong>
            <Money value={a.amount_minor} currency={document.currency} />
            <span>
              {a.released_at
                ? `Released: ${a.release_reason}`
                : a.reversed_at
                  ? "Receipt reversed"
                  : "Active allocation"}
            </span>
            {writable && !a.released_at && !a.reversed_at && (
              <ActionMenu label="Allocation actions">
                <button
                  onClick={() =>
                    setCorrection({
                      title: "Release allocation",
                      action: "allocation.release",
                      input: { allocation_id: a.id, version: document.version },
                      amount: a.amount_minor,
                      impact: a.amount_minor,
                    })
                  }
                >
                  Release allocation
                </button>
              </ActionMenu>
            )}
          </li>
        ))}
      </ul>
      <h3>Credits</h3>
      <ul className="cw-record-list">
        {document.credits.map((c) => (
          <li key={c.id}>
            <strong>{c.number}</strong>
            <Money value={c.amount_minor} currency={document.currency} />
            <span>{c.reason}</span>
          </li>
        ))}
      </ul>
      {payment && (
        <PaymentForm document={document} onClose={() => setPayment(false)} />
      )}
      {credit && (
        <CreditForm document={document} onClose={() => setCredit(false)} />
      )}
      {correction && (
        <ConfirmAction
          title={correction.title}
          description="This correction preserves the original history. Reversing a receipt affects every invoice allocated to it and performs no bank transaction."
          reason
          onClose={() => setCorrection(null)}
          onSubmit={(action, reason) =>
            action.run(correction.action, { ...correction.input, reason })
          }
        >
          <dl className="cw-totals">
            <dt>Affected amount</dt>
            <dd>
              <Money value={correction.amount} currency={document.currency} />
            </dd>
            {correction.allAllocations !== undefined && (
              <>
                <dt>Allocations across invoices released</dt>
                <dd>
                  <Money
                    value={correction.allAllocations}
                    currency={document.currency}
                  />
                </dd>
              </>
            )}
            <dt>This invoice outstanding after correction</dt>
            <dd>
              <Money
                value={document.balanceMinor + correction.impact}
                currency={document.currency}
              />
            </dd>
          </dl>
        </ConfirmAction>
      )}
    </>
  );
}

const nextStatuses = (doc) =>
  doc.kind === "proposal"
    ? {
        draft: ["ready"],
        ready: ["sent", "draft"],
        sent: ["accepted", "declined", "expired", "superseded"],
      }[doc.status] || []
    : doc.kind === "contract"
      ? {
          draft: ["ready"],
          ready: ["sent", "draft"],
          sent: ["signed", "declined", "expired"],
          signed: ["terminated"],
        }[doc.status] || []
      : { draft: ["issued"], issued: ["voided"] }[doc.status] || [];
function DocumentRecordDialog({ documentId, kind, onClose, onSelect }) {
  const router = useRouter();
  const { actor, dirty } = useWorkspace(),
    state = useData("document", { id: documentId }),
    action = useAction(),
    [tab, setTab] = useState("Overview"),
    [editing, setEditing] = useState(false),
    [transition, setTransition] = useState(""),
    [conversion, setConversion] = useState("");
  const doc = state.data,
    writable = !actor.legacy && canAccess(actor.role, `${kind}s`, true);
  return (
    <RecordDialog
      title={doc?.number || doc?.title || "Document"}
      onClose={onClose}
      dirty={dirty}
    >
      {!doc && state.loading ? (
        <Loading />
      ) : state.error ? (
        <ErrorBox error={state.error} />
      ) : (
        doc && (
          <>
            <div className="cw-record-strip">
              <Status value={doc.displayStatus} />
              <span>
                {doc.kind} · revision {doc.revision}
              </span>
              <Money value={doc.total_minor} currency={doc.currency} />
            </div>
            <Tabs
              values={[
                "Overview",
                ...(doc.kind === "invoice" ? ["Billing"] : []),
                "Files",
                "History",
              ]}
              value={tab}
              onChange={setTab}
            />
            <div className="cw-record-body">
              {tab === "Overview" && (
                <>
                  <h2>{doc.title}</h2>
                  <div className="cw-record-actions">
                    {writable && doc.status === "draft" && (
                      <button onClick={() => setEditing(true)}>
                        Edit draft
                      </button>
                    )}
                    <a
                      className="cw-button"
                      href={`/crm/print/${doc.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preview / print PDF
                    </a>
                    {writable &&
                      nextStatuses(doc)
                        .slice(0, 1)
                        .map((next) => (
                          <button
                            className="cw-primary"
                            key={next}
                            onClick={() => setTransition(next)}
                          >
                            {next === "sent"
                              ? "Record external sending"
                              : next === "signed"
                                ? "Record external signing"
                                : `Mark ${next}`}
                          </button>
                        ))}
                    {writable && nextStatuses(doc).length > 1 && (
                      <ActionMenu label="Other statuses">
                        {nextStatuses(doc)
                          .slice(1)
                          .map((next) => (
                            <button
                              key={next}
                              onClick={() => setTransition(next)}
                            >
                              {next === "sent"
                                ? "Record external sending"
                                : next === "signed"
                                  ? "Record external signing"
                                  : `Mark ${next}`}
                            </button>
                          ))}
                      </ActionMenu>
                    )}
                    {writable &&
                      doc.status !== "draft" &&
                      (kind !== "invoice" || doc.status === "voided") && (
                        <button
                          disabled={action.busy}
                          onClick={async () => {
                            const result = await action.run("document.revise", {
                              id: doc.id,
                              version: doc.version,
                            });
                            if (result) onSelect(result.id);
                          }}
                        >
                          Create revision draft
                        </button>
                      )}
                    {doc.kind === "proposal" &&
                      doc.status === "accepted" &&
                      canAccess(actor.role, "contracts", true) &&
                      !actor.legacy && (
                        <button onClick={() => setConversion("contract")}>
                          Create contract draft
                        </button>
                      )}
                    {((doc.kind === "proposal" && doc.status === "accepted") ||
                      (doc.kind === "contract" && doc.status === "signed")) &&
                      canAccess(actor.role, "invoices", true) &&
                      !actor.legacy && (
                        <button onClick={() => setConversion("invoice")}>
                          Create invoice draft
                        </button>
                      )}
                  </div>
                  <ErrorBox error={action.error} />
                  <dl className="cw-details">
                    <dt>Client</dt>
                    <dd>
                      <Link href={`/crm/clients?client=${doc.client_id}`}>
                        {doc.content.client.name}
                      </Link>
                    </dd>
                    {doc.lead_id && canAccess(actor.role, "leads") && (
                      <>
                        <dt>Deal</dt>
                        <dd>
                          <Link href={`/crm/leads?lead=${doc.lead_id}`}>
                            Lead #{doc.lead_id}
                          </Link>
                        </dd>
                      </>
                    )}
                    <dt>Billing address snapshot</dt>
                    <dd className="cw-prewrap">
                      {doc.content.client.billingAddress || "Not specified"}
                    </dd>
                    <dt>Issuer snapshot</dt>
                    <dd>
                      {doc.content.issuer.legalName ||
                        "Business details required"}
                    </dd>
                    <dt>Actual status date</dt>
                    <dd>{doc.status_date || "—"}</dd>
                    <dt>{kind === "invoice" ? "Due date" : "Valid until"}</dt>
                    <dd>{doc.due_date || doc.content.validUntil || "—"}</dd>
                    {doc.source_id && (
                      <>
                        <dt>Source</dt>
                        <dd>
                          <a
                            href={`/crm/print/${doc.source_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View original document
                          </a>
                        </dd>
                      </>
                    )}
                  </dl>
                  <section className="cw-section">
                    <h3>Pricing</h3>
                    <ul className="cw-record-list">
                      {doc.content.calculation.lines.map((item, i) => (
                        <li key={i}>
                          <strong>{item.description}</strong>
                          <span>
                            Quantity {item.quantity} ×{" "}
                            <Money
                              value={item.unitMinor}
                              currency={doc.currency}
                            />
                          </span>
                          <Money
                            value={item.totalMinor}
                            currency={doc.currency}
                          />
                        </li>
                      ))}
                    </ul>
                    <dl className="cw-totals">
                      <dt>Subtotal</dt>
                      <dd>
                        <Money
                          value={doc.content.calculation.subtotalMinor}
                          currency={doc.currency}
                        />
                      </dd>
                      <dt>Discount</dt>
                      <dd>
                        <Money
                          value={doc.content.calculation.discountMinor}
                          currency={doc.currency}
                        />
                      </dd>
                      <dt>Tax · {doc.content.calculation.taxRate}%</dt>
                      <dd>
                        <Money
                          value={doc.content.calculation.taxMinor}
                          currency={doc.currency}
                        />
                      </dd>
                      <dt>Total</dt>
                      <dd>
                        <strong>
                          <Money
                            value={doc.total_minor}
                            currency={doc.currency}
                          />
                        </strong>
                      </dd>
                    </dl>
                  </section>
                  {[
                    ["scope", "Scope and deliverables"],
                    ["schedule", "Schedule"],
                    ["milestones", "Payment milestones"],
                    ["exclusions", "Exclusions"],
                    ["terms", "Terms"],
                  ].map(
                    ([key, label]) =>
                      doc.content[key] && (
                        <section className="cw-section" key={key}>
                          <h3>{label}</h3>
                          <p className="cw-prewrap">{doc.content[key]}</p>
                        </section>
                      ),
                  )}
                </>
              )}
              {tab === "Billing" && (
                <Billing document={doc} writable={writable} />
              )}
              {tab === "Files" && <Files document={doc} writable={writable} />}
              {tab === "History" && (
                <>
                  <h3>Immutable draft snapshots</h3>
                  <ul className="cw-record-list">
                    {doc.versions.map((v) => (
                      <li key={v.id}>
                        <a
                          href={`/crm/print/${doc.id}?revision=${v.revision}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Draft snapshot {v.revision}
                        </a>
                        <DateText value={v.created_at} time />
                      </li>
                    ))}
                  </ul>
                  <h3>Activity</h3>
                  <Activity items={doc.activities} />
                </>
              )}
            </div>
            {editing && (
              <DocumentEditor
                document={doc}
                kind={kind}
                onClose={() => setEditing(false)}
                onSaved={() => {}}
              />
            )}
            {transition && (
              <StatusForm
                document={doc}
                next={transition}
                onClose={() => setTransition("")}
              />
            )}
            {conversion && (
              <DocumentEditor
                kind={conversion}
                source={doc}
                onClose={() => setConversion("")}
                onSaved={(id) =>
                  router.push(`/crm/${conversion}s?document=${id}`)
                }
              />
            )}
          </>
        )
      )}
    </RecordDialog>
  );
}

export default function DocumentsWorkspace({ kind }) {
  const { actor, dirty } = useWorkspace(),
    params = useSearchParams(),
    router = useRouter();
  const [q, setQ] = useState(""),
    [status, setStatus] = useState(""),
    [offset, setOffset] = useState(0),
    [create, setCreate] = useState(false),
    [summaryCurrency, setSummaryCurrency] = useState("");
  const summary = useData("summary", {}, kind === "invoice");
  const billingCurrencies = summary.data?.billing?.currencies || [];
  const billing =
    billingCurrencies.find((x) => x.currency === summaryCurrency) ||
    billingCurrencies[0];
  const state = useData("documents", {
    kind,
    q,
    status,
    offset,
    client_id: params.get("client") || "",
  });
  useEffect(() => {
    setOffset(0);
  }, [q, status]);
  useEffect(() => {
    if (params.get("new") === "1") setCreate(true);
  }, [params]);
  const select = (id, force = false) => {
    const p = new URLSearchParams(params);
    p.delete("new");
    if (id) p.set("document", id);
    else p.delete("document");
    router.push(`/crm/${kind}s?${p}`, { scroll: false });
  };
  const statuses =
    kind === "invoice"
      ? ["draft", "awaiting_payment", "part_paid", "overdue", "paid", "voided"]
      : kind === "proposal"
        ? [
            "draft",
            "ready",
            "sent",
            "accepted",
            "declined",
            "expired",
            "superseded",
          ]
        : [
            "draft",
            "ready",
            "sent",
            "signed",
            "declined",
            "expired",
            "terminated",
          ];
  return (
    <>
      <PageHead
        title={`${kind[0].toUpperCase() + kind.slice(1)}s`}
        description={{
          proposal: "Build project scopes, track revisions and record client decisions.",
          contract: "Review agreements and record signatures.",
          invoice: "Track outstanding amounts, credits and recorded payments.",
        }[kind]}
      >
        <button
          className="cw-primary"
          disabled={actor.legacy || !canAccess(actor.role, `${kind}s`, true)}
          onClick={() => setCreate(true)}
        >
          <Icon name="plus" />
          New {kind}
        </button>
      </PageHead>
      {kind === "invoice" && billing && (
        <>
          <div className="cw-billing-caption">
            <span>Workspace totals · all issued invoices</span>
            <label>
              Summary currency{" "}
              <select
                aria-label="Billing summary currency"
                value={billing.currency}
                onChange={(e) => setSummaryCurrency(e.target.value)}
              >
                {billingCurrencies.map((row) => (
                  <option key={row.currency}>{row.currency}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="cw-metric-grid cw-billing-metrics">
            <article>
              <span>Outstanding · {billing.currency}</span>
              <strong>
                <Money
                  value={billing.outstandingMinor}
                  currency={billing.currency}
                />
              </strong>
              <small>After recorded allocations and credits</small>
            </article>
            <article>
              <span>Recorded allocations · {billing.currency}</span>
              <strong>
                <Money
                  value={billing.allocatedMinor}
                  currency={billing.currency}
                />
              </strong>
              <small>Manually verified receipt records</small>
            </article>
            <article>
              <span>Needs attention · {billing.currency}</span>
              <strong>{billing.overdueCount}</strong>
              <small>Overdue invoices</small>
            </article>
          </div>
        </>
      )}
      <div className="cw-toolbar">
        <input
          aria-label={`Search ${kind}s`}
          type="search"
          placeholder="Search title, number or client"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          aria-label="Document status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          {statuses.map((x) => (
            <option key={x} value={x}>
              {x.replaceAll("_", " ")}
            </option>
          ))}
        </select>
        <span className="cw-muted">{state.data?.total ?? "…"} records</span>
      </div>
      <ErrorBox error={state.error} />
      {state.loading && !state.data ? (
        <Loading />
      ) : state.data?.items.length ? (
        <div className="cw-table-wrap">
          <table className="cw-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Client</th>
                <th>Status</th>
                <th>Total</th>
                {kind === "invoice" && (
                  <>
                    <th>Recorded allocations</th>
                    <th>Outstanding</th>
                    <th>Due</th>
                  </>
                )}
                <th>Event date</th>
              </tr>
            </thead>
            <tbody>
              {state.data.items.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <button
                      className="cw-text-button cw-directory-entry"
                      onClick={() => select(doc.id)}
                    >
                      <span className="cw-directory-icon"><Icon name={`${kind}s`} /></span>
                      <span className="cw-directory-label">
                        <strong>{doc.title}</strong>
                        <small>{doc.number || "Draft"}</small>
                      </span>
                    </button>
                  </td>
                  <td>{doc.client_name}</td>
                  <td>
                    <Status value={doc.displayStatus} />
                  </td>
                  <td>
                    <Money value={doc.total_minor} currency={doc.currency} />
                  </td>
                  {kind === "invoice" && (
                    <>
                      <td>
                        <Money value={doc.paidMinor} currency={doc.currency} />
                      </td>
                      <td>
                        <Money
                          value={doc.balanceMinor}
                          currency={doc.currency}
                        />
                      </td>
                      <td>{doc.due_date || "—"}</td>
                    </>
                  )}
                  <td>{doc.status_date || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cw-pagination">
            <button
              disabled={!offset}
              onClick={() => setOffset((x) => Math.max(0, x - 50))}
            >
              Previous
            </button>
            <span>
              {offset + 1}–{Math.min(offset + 50, state.data.total)} of{" "}
              {state.data.total}
            </span>
            <button
              disabled={offset + 50 >= state.data.total}
              onClick={() => setOffset((x) => x + 50)}
            >
              Next
            </button>
          </div>
        </div>
      ) : (
        <Empty title={`No matching ${kind}s`}>
          Create a private draft and review it before issue.
        </Empty>
      )}
      {create && (
        <DocumentEditor
          kind={kind}
          clientId={params.get("client")}
          leadId={params.get("lead")}
          onClose={() => setCreate(false)}
          onSaved={(id) => {
            const p = new URLSearchParams();
            p.set("document", id);
            router.push(`/crm/${kind}s?${p}`, { scroll: false });
          }}
        />
      )}
      {params.get("document") && (
        <DocumentRecordDialog
          key={params.get("document")}
          kind={kind}
          documentId={params.get("document")}
          onClose={() => select(null, true)}
          onSelect={select}
        />
      )}
    </>
  );
}
