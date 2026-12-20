"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Icon from "./Icon";
import SmsConsentPanel from "./SmsConsentPanel";
import { PIPELINE_GROUPS, STAGES } from "../../../lib/crm/definitions";
import { fromMinor } from "../../../lib/crm/money";
import { LEAD_SERVICE_OPTIONS } from "../../../lib/probo-chat-knowledge";
import {
  useWorkspace,
  useData,
  useAction,
  requestData,
  useDirty,
  Modal,
  RecordDialog,
  Field,
  PageHead,
  Tabs,
  Money,
  Status,
  Badge,
  ErrorBox,
  Loading,
  Empty,
  Activity,
  DateText,
  CurrencySelect,
  ClientPicker,
  Followups,
  ConfirmAction,
} from "./shared";
export const serviceName = (value) =>
  LEAD_SERVICE_OPTIONS.find((x) => x.value === value)?.label ||
  value ||
  "General enquiry";
const filterKeys = [
  "recent",
  "owner",
  "due",
  "source",
  "service",
  "priority",
  "archived",
  "stageGroup",
];
function leadForm(row) {
  return {
    id: row.id,
    version: row.version,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    service_slug: row.service_slug,
    priority: row.priority,
    owner_id: row.owner_id || "",
    client_id: row.client_id || "",
    currency: row.currency || "",
    amount:
      row.amount_minor === null || !row.currency
        ? ""
        : fromMinor(row.amount_minor, row.currency),
    brief: row.brief,
    exclusion_reason: row.exclusion_reason || "",
  };
}
export function MoveDialog({ lead, onClose, onMove, columns }) {
  const action = useAction();
  const [stage, setStage] = useState(lead.requestedStage || lead.status),
    [before, setBefore] = useState(""),
    [reason, setReason] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <Modal title="Move lead" onClose={onClose}>
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          const moved = onMove
            ? await onMove(lead, stage, before || null, reason)
            : await action.run("lead.move", {
                id: lead.id,
                version: lead.version,
                stage,
                before_id: before || null,
                reason,
              });
          if (moved) onClose();
          else if (onMove)
            setError(
              "The move could not be saved. Close this dialog, review the board error and reload before retrying.",
            );
          setBusy(false);
        }}
      >
        <Field label="Stage">
          <select
            value={stage}
            onChange={(e) => {
              setStage(e.target.value);
              setBefore("");
            }}
          >
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Position">
          <select value={before} onChange={(e) => setBefore(e.target.value)}>
            <option value="">End of column</option>
            {columns
              ?.find((x) => x.id === stage)
              ?.items.filter((x) => x.id !== lead.id)
              .map((x) => (
                <option key={x.id} value={x.id}>
                  Before {x.name || x.email || `Lead ${x.id}`}
                </option>
              ))}
          </select>
        </Field>
        {stage === "lost" && (
          <Field label="Lost reason">
            <textarea
              required
              minLength={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Field>
        )}
        <div className="cw-form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <ErrorBox error={error || action.error} />
          <button className="cw-primary" disabled={busy}>
            {busy ? "Moving..." : "Move lead"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
export function NewLead({ onClose, onCreated }) {
  const action = useAction(),
    [input, setInput] = useState({
      name: "",
      email: "",
      phone: "",
      company: "",
      service_slug: "other",
    });
  const update = (key) => (e) =>
    setInput((x) => ({ ...x, [key]: e.target.value }));
  const dirty = Object.entries(input).some(
    ([k, v]) => k !== "service_slug" && v,
  );
  useDirty(dirty);
  return (
    <Modal title="Add lead" onClose={onClose} dirty={dirty}>
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = await action.run("lead.create", input);
          if (result) {
            onClose();
            onCreated(result.id);
          }
        }}
      >
        <Field label="Name">
          <input autoFocus value={input.name} onChange={update("name")} />
        </Field>
        <div className="cw-grid-2">
          <Field label="Email">
            <input
              type="email"
              value={input.email}
              onChange={update("email")}
            />
          </Field>
          <Field label="Phone">
            <input value={input.phone} onChange={update("phone")} />
          </Field>
        </div>
        <Field label="Company">
          <input value={input.company} onChange={update("company")} />
        </Field>
        <Field label="Service">
          <select value={input.service_slug} onChange={update("service_slug")}>
            {LEAD_SERVICE_OPTIONS.map((x) => (
              <option key={x.value} value={x.value}>
                {x.label}
              </option>
            ))}
          </select>
        </Field>
        <p className="cw-muted">
          Enter at least a name, email or phone. Add the rest in lead details.
        </p>
        <ErrorBox error={action.error} />
        <div className="cw-form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="cw-primary" disabled={action.busy}>
            {action.busy ? "Saving…" : "Create lead"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
export function LeadRecordDialog({ leadId, onClose, columns, onMove }) {
  const { data, error, loading } = useData("lead", { id: leadId }),
    { actor, meta, dirty: workspaceDirty } = useWorkspace();
  const [tab, setTab] = useState("Summary"),
    [editing, setEditing] = useState(false),
    [reset, setReset] = useState(false),
    [form, setForm] = useState(null),
    [dirty, setDirty] = useState(false),
    [note, setNote] = useState(""),
    [activityKind, setActivityKind] = useState("note"),
    [move, setMove] = useState(false),
    [archive, setArchive] = useState(false),
    action = useAction();
  useEffect(() => {
    if (data && !dirty) setForm(leadForm(data));
  }, [data?.id, data?.version, dirty]);
  useDirty(dirty || Boolean(note));
  const update = (key, value) => {
    setDirty(true);
    setForm((old) => ({ ...old, [key]: value }));
  };
  return (
    <RecordDialog
      title={data?.company || data?.name || data?.email || "Lead details"}
      onClose={onClose}
      dirty={dirty || Boolean(note) || workspaceDirty}
    >
      {loading && !data ? (
        <Loading />
      ) : error ? (
        <ErrorBox error={error} />
      ) : data && form ? (
        <>
          <div className="cw-record-strip">
            <Status value={data.status} />
            <span>Lead #{data.id}</span>
            <span>{data.owner || "Unassigned"}</span>
            {data.archived_at && <Badge tone="red">Archived</Badge>}
          </div>
          <Tabs
            values={["Summary", "Activity", "Documents", "Details"]}
            value={tab}
            onChange={(value) => setTab(value)}
          />
          <div className="cw-record-body">
            {tab === "Summary" && (
              <>
                {!editing ? (
                  <>
                    <div className="cw-record-identity">
                      <span className="cw-avatar">
                        {(data.company || data.name || "L")
                          .split(" ")
                          .map((x) => x[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <h2>{data.company || data.name || data.email}</h2>
                      <p>
                        {[data.name, data.email].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <div className="cw-record-value">
                      <span>Estimated opportunity</span>
                      <Money
                        value={data.amount_minor}
                        currency={data.currency}
                      />
                    </div>
                    <dl className="cw-details">
                      <dt>Owner</dt>
                      <dd>{data.owner || "Unassigned"}</dd>
                      <dt>Service</dt>
                      <dd>{serviceName(data.service_slug)}</dd>
                      <dt>Requested scope</dt><dd>{data.offer_id || "General inquiry"}</dd>
                      <dt>Acquisition</dt><dd>{data.attribution_basis ? data.channel + " · " + data.attribution_basis : "Unknown"}</dd>
                      <dt>Landing</dt><dd>{data.entry_path_at_submit || "Unknown"}</dd>
                      <dt>Submitted from</dt><dd>{data.page_path || "Unknown"} · {data.source}</dd>
                      <dt>Human reply</dt><dd>{data.first_human_reply_at || "Pending"}</dd>
                      <dt>First qualified</dt><dd>{data.first_qualified_at || "Pending review"}</dd>
                      {data.notification_failed_at && <><dt>Delivery failed</dt><dd>Check the follow-up task</dd></>}
                      {data.status === "lost" && (
                        <>
                          <dt>Lost reason</dt>
                          <dd>{data.lost_reason || "No reason recorded"}</dd>
                        </>
                      )}
                      <dt>Priority</dt>
                      <dd>
                        <Badge>{data.priority}</Badge>
                      </dd>
                      <dt>Phone</dt>
                      <dd>{data.phone || "Not specified"}</dd>
                      <dt>Client</dt>
                      <dd>{data.client_name || "No linked client"}</dd>
                    </dl>
                    <SmsConsentPanel key={data.id} sms={data.sms} />
                    {data.brief && (
                      <section className="cw-section">
                        <h3>Project brief</h3>
                        <p className="cw-prewrap">{data.brief}</p>
                      </section>
                    )}
                    <button
                      className="cw-primary"
                      disabled={actor.legacy}
                      onClick={() => setEditing(true)}
                    >
                      <Icon name="edit" />
                      Edit lead
                    </button>
                  </>
                ) : (
                  <form
                    className="cw-form"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const result = await action.run("lead.save", form);
                      if (result) {
                        setDirty(false);
                        setForm(leadForm(result));
                        setEditing(false);
                      }
                    }}
                  >
                    <div className="cw-grid-2">
                      <Field label="Name">
                        <input
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                        />
                      </Field>
                      <Field label="Company">
                        <input
                          value={form.company}
                          onChange={(e) => update("company", e.target.value)}
                        />
                      </Field>
                      <Field label="Email">
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                        />
                      </Field>
                      <Field label="Phone">
                        <input
                          value={form.phone}
                          onChange={(e) => update("phone", e.target.value)}
                        />
                      </Field>
                      <Field label="Service">
                        <select
                          value={form.service_slug}
                          onChange={(e) =>
                            update("service_slug", e.target.value)
                          }
                        >
                          {LEAD_SERVICE_OPTIONS.map((x) => (
                            <option key={x.value} value={x.value}>
                              {x.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Priority">
                        <select
                          value={form.priority}
                          onChange={(e) => update("priority", e.target.value)}
                        >
                          {["normal", "warm", "hot"].map((x) => (
                            <option key={x}>{x}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Owner">
                        <select
                          value={form.owner_id}
                          onChange={(e) => update("owner_id", e.target.value)}
                        >
                          <option value="">Unassigned</option>
                          {meta?.owners.map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Sales reporting">
                        <select value={form.exclusion_reason} onChange={e=>update("exclusion_reason",e.target.value)}>
                          <option value="">Include inquiry</option>
                          {["duplicate","test","spam","support","employment","vendor"].map(item=><option key={item} value={item}>Exclude · {item}</option>)}
                        </select>
                      </Field>
                      {!data.first_human_reply_at && <label><input type="checkbox" checked={!!form.confirm_reply} onChange={e=>update("confirm_reply",e.target.checked)} /> I sent the first personal reply</label>}
                      {!data.first_qualified_at && !form.exclusion_reason && <label><input type="checkbox" checked={!!form.confirm_qualified} onChange={e=>update("confirm_qualified",e.target.checked)} /> I confirmed a reachable buyer, a matching paid project and an agreed next step with a dated task</label>}
                      <Field label="Currency">
                        <CurrencySelect
                          value={form.currency}
                          onChange={(value) => {
                            setDirty(true);
                            setForm((old) => ({
                              ...old,
                              currency: value,
                              amount: "",
                            }));
                          }}
                        />
                      </Field>
                      <Field label="Estimated value">
                        <input
                          inputMode="decimal"
                          value={form.amount}
                          onChange={(e) => update("amount", e.target.value)}
                          placeholder="Not specified"
                        />
                      </Field>
                    </div>
                    <ClientPicker
                      value={form.client_id}
                      label={data.client_name}
                      onChange={(value) => update("client_id", value)}
                    />
                    <Field label="Brief">
                      <textarea
                        rows={4}
                        value={form.brief}
                        onChange={(e) => update("brief", e.target.value)}
                      />
                    </Field>
                    <ErrorBox error={action.error} />
                    <div className="cw-form-actions">
                      <button
                        type="button"
                        onClick={() => {
                          if (dirty) setReset(true);
                          else setEditing(false);
                        }}
                      >
                        Cancel editing
                      </button>
                      <button
                        className="cw-primary"
                        disabled={action.busy || actor.legacy || !dirty}
                      >
                        Save changes
                      </button>
                    </div>
                  </form>
                )}
                <div className="cw-record-actions">
                  <button
                    disabled={
                      actor.legacy || dirty || Boolean(data.archived_at)
                    }
                    onClick={() => setMove(true)}
                  >
                    Move lead
                  </button>
                  {!data.client_id && (
                    <button
                      disabled={actor.legacy || dirty || action.busy}
                      onClick={() =>
                        action.run("client.fromLead", {
                          lead_id: data.id,
                          version: data.version,
                        })
                      }
                    >
                      Create linked client
                    </button>
                  )}
                  {data.client_id && (
                    <Link href={`/crm/clients?client=${data.client_id}`}>
                      Open client
                    </Link>
                  )}
                  <button
                    disabled={actor.legacy || dirty}
                    onClick={() => setArchive(true)}
                  >
                    {data.archived_at ? "Restore" : "Archive"}
                  </button>
                </div>
                <Followups
                  tasks={data.tasks}
                  leadId={data.id}
                  clientId={data.client_id}
                />
              </>
            )}
            {tab === "Activity" && (
              <>
                <form
                  className="cw-form"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (
                      await action.run("activity.note", {
                        lead_id: data.id,
                        client_id: data.client_id,
                        body: note,
                        kind: activityKind,
                      })
                    )
                      setNote("");
                  }}
                >
                  <Field label="Activity type">
                    <select
                      value={activityKind}
                      onChange={(e) => setActivityKind(e.target.value)}
                    >
                      <option value="note">Note</option>
                      <option value="call">Call</option>
                      <option value="meeting">Meeting</option>
                    </select>
                  </Field>
                  <Field label="Activity details">
                    <textarea
                      required
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </Field>
                  <ErrorBox error={action.error} />
                  <button disabled={actor.legacy || action.busy}>
                    Save note
                  </button>
                </form>
                <Activity items={data.activities} />
              </>
            )}
            {tab === "Documents" && (
              <>
                <div className="cw-actions">
                  <Link
                    className="cw-button"
                    href={`/crm/proposals?new=1&lead=${data.id}&client=${data.client_id || ""}`}
                  >
                    Create proposal
                  </Link>
                </div>
                {!data.client_id && (
                  <p className="cw-muted">
                    Link a client before creating commercial documents.
                  </p>
                )}
                {data.documents.length ? (
                  <ul className="cw-record-list">
                    {data.documents.map((doc) => (
                      <li key={doc.id}>
                        <Link href={`/crm/${doc.kind}s?document=${doc.id}`}>
                          <strong>{doc.number || doc.title}</strong>
                          <span>
                            {doc.kind} · {doc.status}
                          </span>
                          <Money
                            value={doc.total_minor}
                            currency={doc.currency}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Empty title="No linked documents" />
                )}
              </>
            )}
            {tab === "Details" && (
              <>
                <dl className="cw-details">
                  <dt>Source</dt>
                  <dd>{data.source}</dd>
                  <dt>Entry page</dt>
                  <dd>{data.page_path}</dd>
                  <dt>Campaign</dt>
                  <dd>{data.utm_campaign || "—"}</dd>
                  <dt>Channel</dt>
                  <dd>{data.channel}</dd>
                  <dt>Country</dt>
                  <dd>{data.country || "—"}</dd>
                  <dt>Created</dt>
                  <dd>
                    <DateText value={data.created_at} time />
                  </dd>
                  <dt>Legacy estimate</dt>
                  <dd>
                    {data.estimated_value === null
                      ? "Not specified"
                      : `${data.estimated_value} · currency unconfirmed`}
                  </dd>
                </dl>
                {data.chat && (
                  <Link
                    className="cw-button"
                    href={`/crm/inbox?chat=${encodeURIComponent(data.chat.id)}`}
                  >
                    Open conversation
                  </Link>
                )}
                <h3>Consent records</h3>
                {data.consents.length ? (
                  data.consents.map((consent) => (
                    <p key={consent.id}>
                      Report: {consent.share_report ? "Shared" : "Not shared"} ·
                      Transcript:{" "}
                      {consent.share_transcript ? "Shared" : "Not shared"} ·{" "}
                      <DateText value={consent.consented_at} time />
                    </p>
                  ))
                ) : (
                  <p className="cw-muted">No advisor-sharing consent record.</p>
                )}
                <h3>Shared advisor reports</h3>
                {data.advisorReports.map((report) => (
                  <details key={report.id}>
                    <summary>Advisor report · version {report.version}</summary>
                    <pre className="cw-json">
                      {JSON.stringify(JSON.parse(report.report_json), null, 2)}
                    </pre>
                  </details>
                ))}
              </>
            )}
          </div>
          {reset && (
            <ConfirmAction
              title="Discard lead edits?"
              description="Your saved lead stays unchanged. Discard the unsaved draft to return to its overview."
              label="Discard changes"
              onClose={() => setReset(false)}
              onSubmit={async () => {
                setDirty(false);
                setForm(leadForm(data));
                setEditing(false);
                return { ok: true };
              }}
            />
          )}
          {move && (
            <MoveDialog
              lead={data}
              onClose={() => setMove(false)}
              onMove={onMove}
              columns={columns}
            />
          )}
          {archive && (
            <ConfirmAction
              title={data.archived_at ? "Restore lead" : "Archive lead"}
              description={
                data.archived_at
                  ? "Return this lead to the active workspace."
                  : "Hide this lead from the active board while retaining its history and linked records."
              }
              onClose={() => setArchive(false)}
              onSubmit={async (act) => {
                const result = await act.run("lead.archive", {
                  id: data.id,
                  version: data.version,
                  restore: Boolean(data.archived_at),
                });
                if (result) onClose();
                return result;
              }}
            />
          )}
        </>
      ) : null}
    </RecordDialog>
  );
}

function sumEstimates(columns) {
  const amounts = new Map();
  for (const column of columns)
    for (const { currency, amount_minor } of column.amounts)
      amounts.set(currency, (amounts.get(currency) || 0) + amount_minor);
  return [...amounts].sort(([a], [b]) => a.localeCompare(b));
}

function PipelineCard({ lead, canMove, moving, onOpen, onMove, onDrop }) {
  const title = lead.company || lead.client_name || lead.name || lead.email || `Lead ${lead.id}`;
  const contact = lead.name || lead.email;
  const overdue = lead.next_followup_at && new Date(lead.next_followup_at) < new Date();
  return (
    <article
      className={`cw-lead-card${moving ? " is-pending" : ""}`}
      draggable={canMove}
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(lead.id));
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={onDrop}
    >
      <button type="button" className="cw-card-open" onClick={() => onOpen(lead.id)}>
        <strong>{title}</strong>
        <span className="cw-card-service">{serviceName(lead.service_slug)}</span>
        {contact && contact !== title && <span className="cw-card-person">{contact}</span>}
        {lead.currency && lead.amount_minor !== null ? (
          <Money value={lead.amount_minor} currency={lead.currency} />
        ) : (
          <span className="cw-value-unset">
            {lead.estimated_value != null && !lead.currency ? "Currency unconfirmed" : "Estimate pending"}
          </span>
        )}
      </button>
      <footer>
        <span className="cw-card-owner">
          <span className="cw-avatar" aria-hidden="true">
            {lead.owner?.split(" ").map((word) => word[0]).slice(0, 2).join("") || "—"}
          </span>
          <span>{lead.owner || "Unassigned"}</span>
        </span>
        <button type="button" className="cw-icon" aria-label={`Move ${lead.name || title}`} disabled={!canMove} onClick={() => onMove(lead)}>
          <Icon name="more" />
        </button>
      </footer>
      {lead.status === "lost" ? (
        <p className="cw-card-followup">{lead.lost_reason || "No reason recorded"}</p>
      ) : lead.next_followup_at && (
        <p className={`cw-card-followup${overdue ? " cw-overdue" : ""}`}>
          <Icon name="clock" />
          <span>{overdue ? "Overdue · " : "Follow-up · "}<DateText value={lead.next_followup_at} time /></span>
        </p>
      )}
      {lead.priority === "hot" && <Badge tone="red">Hot</Badge>}
    </article>
  );
}

export default function LeadsBoard() {
  const params = useSearchParams(),
    router = useRouter(),
    { actor, meta, refreshKey } = useWorkspace();
  const [q, setQ] = useState(params.get("q") || ""),
    [debounced, setDebounced] = useState(params.get("q") || ""),
    [view, setView] = useState(params.get("view") || "board"),
    [columns, setColumns] = useState([]),
    [newOpen, setNewOpen] = useState(false),
    [move, setMove] = useState(null),
    [moreFilters, setMoreFilters] = useState(false),
    [filterDraft, setFilterDraft] = useState({}),
    [contactStage, setContactStage] = useState(""),
    [savedName, setSavedName] = useState(""),
    [saveViewOpen, setSaveViewOpen] = useState(false),
    [mobileStage, setMobileStage] = useState("new"),
    [moving, setMoving] = useState(null),
    [moreBusy, setMoreBusy] = useState(""),
    [loadError, setLoadError] = useState("");
  const action = useAction(),
    filters = Object.fromEntries(
      filterKeys.map((k) => [k, params.get(k) || ""]),
    ),
    key = JSON.stringify(filters) + debounced + refreshKey,
    scope = useRef(key);
  scope.current = key;
  const { data, error, loading } = useData("board", {
    ...filters,
    q: debounced,
  });
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(q);
      if ((params.get("q") || "") !== q) setFilters({ q });
    }, 220);
    return () => clearTimeout(timer);
  }, [q]);
  useEffect(() => {
    setQ(params.get("q") || "");
    setView(params.get("view") || "board");
  }, [params.get("q"), params.get("view")]);
  useEffect(() => {
    if (data) setColumns(data.columns);
  }, [data]);
  const setFilters = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) =>
      v ? next.set(k, v) : next.delete(k),
    );
    router.replace(`/crm/leads?${next}`, { scroll: false });
  };
  const openLead = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set("lead", id);
    else next.delete("lead");
    router.push(`/crm/leads?${next}`, { scroll: false });
  };
  const moveCard = async (lead, stage, beforeId = null, reason = "") => {
    if (moving) return false;
    if (stage === "lost" && !reason) {
      setMove(lead);
      return false;
    }
    const previous = columns,
      updated = columns.map((column) => ({
        ...column,
        items: column.items.filter((x) => x.id !== lead.id),
      }));
    const target = updated.find((x) => x.id === stage);
    if (target) {
      const index = beforeId
        ? target.items.findIndex((x) => x.id === Number(beforeId))
        : target.items.length;
      target.items.splice(Math.max(0, index), 0, { ...lead, status: stage });
    }
    setColumns(updated);
    setMoving(lead.id);
    const result = await action.run("lead.move", {
      id: lead.id,
      version: lead.version,
      stage,
      before_id: beforeId,
      reason,
    });
    if (!result) setColumns(previous);
    else
      setColumns((current) =>
        current.map((column) => ({
          ...column,
          items: column.items.map((item) =>
            item.id === result.id ? { ...item, ...result } : item,
          ),
        })),
      );
    setMoving(null);
    return Boolean(result);
  };
  const canMove = !actor.legacy && !loading && !moving && !filters.archived;
  const drop = (event, stages, beforeId = null) => {
    event.preventDefault();
    event.stopPropagation();
    if (!canMove) return;
    const id = event.dataTransfer.getData("text/plain");
    const lead = columns.flatMap((column) => column.items).find((item) => String(item.id) === id);
    if (!lead || lead.id === beforeId) return;
    const stage = stages.includes(lead.status) ? lead.status : stages[0];
    if (stage === "lost") setMove({ ...lead, requestedStage: stage });
    else moveCard(lead, stage, beforeId);
  };
  const loadMore = async (column) => {
    const requestKey = key;
    setMoreBusy(column.id);
    try {
      const result = await requestData("board", {
        ...filters,
        q: debounced,
        stage: column.id,
        cursor: column.cursor,
      });
      if (scope.current === requestKey)
        setColumns((current) =>
          current.map((c) =>
            c.id !== column.id
              ? c
              : {
                  ...result.columns[0],
                  items: [
                    ...new Map(
                      [...c.items, ...result.columns[0].items].map((x) => [
                        x.id,
                        x,
                      ]),
                    ).values(),
                  ],
                },
          ),
        );
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setMoreBusy("");
    }
  };
  const stageGroup = PIPELINE_GROUPS.find((group) => group.id === filters.stageGroup),
    lanes = (stageGroup ? [stageGroup] : PIPELINE_GROUPS.filter((group) => group.id !== "lost"))
      .map((group) => ({ ...group, columns: columns.filter((column) => group.stages.includes(column.id)) })),
    visible = lanes.flatMap((lane) => lane.columns),
    matchingCount = (data?.columns || []).reduce((total, column) => (
      (stageGroup ? stageGroup.stages.includes(column.id) : column.id !== "lost") ? total + column.count : total
    ), 0),
    activeStage = lanes.some((lane) => lane.id === mobileStage) ? mobileStage : lanes[0]?.id,
    allItems = visible.flatMap((column) => column.items),
    openColumns = (data?.columns || []).filter((column) => !["won", "lost"].includes(column.id)),
    openCount = openColumns.reduce((total, column) => total + column.count, 0),
    lost = columns.find((column) => column.id === "lost"),
    showLost = stageGroup?.id === "lost",
    legacy = actor.legacy;
  return (
    <>
      <PageHead
        title="Leads"
        description="Manage new enquiries, proposals and active jobs."
      >
        <a
          className="cw-button cw-export"
          aria-label="Export leads CSV"
          href={`/api/crm/leads/export?${new URLSearchParams({ ...filters, q: debounced })}`}
        >
          <Icon name="external" />
          <span>Export CSV</span>
        </a>
        <button
          disabled={legacy}
          className="cw-primary"
          onClick={() => setNewOpen(true)}
        >
          <Icon name="plus" /> Add lead
        </button>
      </PageHead>
      <div className="cw-board-stats">
        <span>
          <Icon name="leads" />
          <strong>{data ? openCount : "…"}</strong> {openCount === 1 ? "open lead" : "open leads"}
        </span>
        <div className="cw-pipeline-totals">
          {sumEstimates(openColumns).map(([currency, value]) => (
            <Money key={currency} currency={currency} value={value} />
          ))}
        </div>
      </div>
      <div className="cw-toolbar cw-leads-toolbar">
        <div className="cw-view-toggle">
          <button
            aria-pressed={view === "board"}
            onClick={() => {
              setView("board");
              setFilters({ view: "board" });
            }}
          >
            Board
          </button>
          <button
            aria-pressed={view === "list"}
            onClick={() => {
              setView("list");
              setFilters({ view: "list" });
            }}
          >
            List
          </button>
        </div>
        <label className="cw-search">
          <span className="cw-sr">Search leads</span>
          <input
            type="search"
            placeholder="Search leads…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label>
          <span className="cw-sr">Owner filter</span>
          <select
            aria-label="Owner filter"
            value={filters.owner}
            onChange={(e) => setFilters({ owner: e.target.value })}
          >
            <option value="">All owners</option>
            <option value="me">My leads</option>
            <option value="unassigned">Unassigned</option>
            {meta?.owners.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="cw-sr">Follow-up filter</span>
          <select
            aria-label="Follow-up filter"
            value={filters.due}
            onChange={(e) => setFilters({ due: e.target.value })}
          >
            <option value="">All follow-ups</option>
            <option value="today">Due today</option>
            <option value="overdue">Overdue</option>
          </select>
        </label>
        <button
          onClick={() => {
            setFilterDraft(filters);
            setMoreFilters(true);
          }}
          aria-expanded={moreFilters}
        >
          Filters
        </button>
        <button disabled={legacy} onClick={() => setSaveViewOpen(true)}>
          Save view
        </button>
      </div>
      {moreFilters && (
        <Modal title="Filter leads" onClose={() => setMoreFilters(false)}>
          <div className="cw-filter-panel">
            <Field label="Owner">
              <select
                value={filterDraft.owner}
                onChange={(e) =>
                  setFilterDraft((old) => ({ ...old, owner: e.target.value }))
                }
              >
                <option value="">All owners</option>
                <option value="me">My leads</option>
                <option value="unassigned">Unassigned</option>
                {meta?.owners.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Follow-up">
              <select
                value={filterDraft.due}
                onChange={(e) =>
                  setFilterDraft((old) => ({ ...old, due: e.target.value }))
                }
              >
                <option value="">All follow-ups</option>
                <option value="today">Due today</option>
                <option value="overdue">Overdue</option>
              </select>
            </Field>
            <Field label="Service">
              <select
                value={filterDraft.service}
                onChange={(e) =>
                  setFilterDraft((old) => ({ ...old, service: e.target.value }))
                }
              >
                <option value="">All services</option>
                {LEAD_SERVICE_OPTIONS.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Source">
              <select
                value={filterDraft.source}
                onChange={(e) =>
                  setFilterDraft((old) => ({ ...old, source: e.target.value }))
                }
              >
                <option value="">All sources</option>
                {[
                  "contact_form",
                  "probo_chat_card",
                  "probo_chat_inline",
                  "manual",
                ].map((x) => (
                  <option key={x} value={x}>
                    {x.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Priority">
              <select
                value={filterDraft.priority}
                onChange={(e) =>
                  setFilterDraft((old) => ({
                    ...old,
                    priority: e.target.value,
                  }))
                }
              >
                <option value="">All priorities</option>
                {["normal", "warm", "hot"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Records">
              <select
                value={filterDraft.archived}
                onChange={(e) =>
                  setFilterDraft((old) => ({
                    ...old,
                    archived: e.target.value,
                  }))
                }
              >
                <option value="">Active</option>
                <option value="true">Archived</option>
              </select>
            </Field>
            <div className="cw-form-actions">
              <button
                onClick={() =>
                  setFilterDraft(
                    Object.fromEntries(filterKeys.map((k) => [k, ""])),
                  )
                }
              >
                Clear filters
              </button>
              <button
                className="cw-primary"
                onClick={() => {
                  setFilters(filterDraft);
                  setMoreFilters(false);
                }}
              >
                Apply filters
              </button>
            </div>
          </div>
        </Modal>
      )}
      <div className="cw-board-summary">
        <select
          aria-label="Quick view"
          defaultValue=""
          onChange={(e) => {
            const mode = e.target.value;
            setQ("");
            setFilters({
              ...Object.fromEntries(filterKeys.map((k) => [k, ""])),
              q: "",
              ...(mode === "me" || mode === "unassigned"
                ? { owner: mode }
                : mode === "today" || mode === "overdue"
                  ? { due: mode }
                  : mode === "recent"
                    ? { recent: "true" }
                    : {}),
            });
          }}
        >
          <option value="">All leads</option>
          <option value="me">My leads</option>
          <option value="unassigned">Unassigned</option>
          <option value="today">Due today</option>
          <option value="overdue">Overdue</option>
          <option value="recent">Recent / last 7 days</option>
        </select>
        <select
          aria-label="Filter by pipeline group"
          value={filters.stageGroup}
          onChange={(e) => setFilters({ stageGroup: e.target.value })}
        >
          <option value="">All pipeline groups</option>
          {PIPELINE_GROUPS.map((group) => (
            <option key={group.id} value={group.id}>{group.label}</option>
          ))}
        </select>
        <span>{data ? matchingCount : "…"} matching leads</span>
        <button
          type="button"
          aria-pressed={showLost}
          onClick={() => setFilters({ stageGroup: showLost ? "" : "lost" })}
        >
          {showLost ? "Back to pipeline" : "Lost"}
          {!showLost && lost && <span className="cw-studio-count">{lost.count}</span>}
        </button>
        {meta?.savedViews.length > 0 && (
          <select
            aria-label="Apply saved view"
            defaultValue=""
            onChange={(e) => {
              const saved = meta.savedViews.find(
                (x) => x.id === e.target.value,
              );
              if (saved) {
                setQ(saved.filters.q || "");
                setFilters({
                  ...Object.fromEntries(filterKeys.map((k) => [k, ""])),
                  ...saved.filters,
                });
              }
            }}
          >
            <option value="">Saved views</option>
            {meta.savedViews.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        )}
      </div>
      <ErrorBox error={error || action.error || loadError} />
      {loading && !data ? (
        <Loading />
      ) : view === "board" ? (
        <>
          <label className="cw-mobile-stage">
            Stage
            <select
              aria-label="Pipeline stage"
              value={activeStage || ""}
              onChange={(event) => setMobileStage(event.target.value)}
            >
              {lanes.map((lane) => (
                <option key={lane.id} value={lane.id}>{lane.label}</option>
              ))}
            </select>
          </label>
          <div
            className="cw-board"
            style={{ "--cw-board-columns": lanes.length }}
            data-single={lanes.length === 1}
            aria-label="Lead board"
            aria-busy={loading}
          >
            {lanes.map((lane) => {
              const count = lane.columns.reduce((total, column) => total + column.count, 0);
              const unknown = lane.columns.reduce((total, column) => total + column.unknownCurrency, 0);
              return (
                <section
                  className={`cw-column cw-studio-glass${activeStage === lane.id ? " cw-column-mobile-active" : ""}`}
                  key={lane.id}
                  data-group={lane.id}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => drop(event, lane.stages)}
                >
                  <header>
                    <h2>{lane.label} <span className="cw-studio-count">{count}</span></h2>
                    <div className="cw-column-amounts">
                      {sumEstimates(lane.columns).map(([currency, value]) => (
                        <Money key={currency} value={value} currency={currency} />
                      ))}
                      {unknown > 0 && <small>{unknown} currency unconfirmed</small>}
                    </div>
                    {lane.id === "in-contact" && (
                      <div className="cw-lane-filters" role="group" aria-label="In Contact stages">
                        {lane.columns.map((column) => (
                          <button
                            type="button"
                            key={column.id}
                            aria-pressed={contactStage === column.id}
                            onClick={() => setContactStage((stage) => stage === column.id ? "" : column.id)}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={(event) => drop(event, [column.id])}
                          >
                            {column.label} <span>{column.count}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </header>
                  <div className="cw-cards">
                    {lane.columns.filter((column) => lane.id !== "in-contact" || !contactStage || column.id === contactStage).map((column) => (
                      <div
                        className="cw-lane-stage"
                        data-stage={column.id}
                        key={column.id}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => drop(event, [column.id])}
                      >
                        {lane.stages.length > 1 && (
                          <h3>{column.label} <span>{column.count}</span></h3>
                        )}
                        {column.items.map((lead) => (
                          <PipelineCard
                            key={lead.id}
                            lead={lead}
                            moving={moving === lead.id}
                            canMove={canMove}
                            onOpen={openLead}
                            onMove={setMove}
                            onDrop={(event) => drop(event, [column.id], lead.id)}
                          />
                        ))}
                        {!column.items.length && <p className="cw-column-empty">No leads in this stage.</p>}
                        {column.cursor && (
                          <button type="button" className="cw-load-more" disabled={Boolean(moreBusy)} onClick={() => loadMore(column)}>
                            {moreBusy === column.id ? "Loading…" : `Load more · ${column.count - column.items.length} remaining`}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <div className="cw-table-scroll">
          <table className="cw-table">
            <thead>
              <tr>
                <th>Lead / client</th>
                <th>Stage</th>
                <th>Owner</th>
                <th>Estimate</th>
                <th>Next follow-up</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {allItems.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <button
                        className="cw-text-button"
                        onClick={() => openLead(lead.id)}
                      >
                        {lead.name || lead.email || `Lead ${lead.id}`}
                      </button>
                      <small>{lead.client_name || lead.company}</small>
                    </td>
                    <td>
                      <Status value={lead.status} />
                    </td>
                    <td>{lead.owner || "Unassigned"}</td>
                    <td>
                      <Money
                        value={lead.amount_minor}
                        currency={lead.currency}
                      />
                    </td>
                    <td>
                      <DateText value={lead.next_followup_at} time />
                    </td>
                    <td>
                      <button
                        disabled={!canMove}
                        onClick={() => setMove(lead)}
                      >
                        Move
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          <div className="cw-actions">
            {visible
              .filter((c) => c.cursor)
              .map((c) => (
                <button
                  key={c.id}
                  disabled={Boolean(moreBusy)}
                  onClick={() => loadMore(c)}
                >
                  Load more {c.label.toLowerCase()}
                </button>
              ))}
          </div>
          {!allItems.length && <Empty title="No matching leads" />}
        </div>
      )}
      {newOpen && (
        <NewLead
          onClose={() => setNewOpen(false)}
          onCreated={(id) => setFilters({ lead: id })}
        />
      )}
      {move && (
        <MoveDialog
          lead={move}
          columns={columns}
          onMove={moveCard}
          onClose={() => setMove(null)}
        />
      )}
      {params.get("lead") && (
        <LeadRecordDialog
          key={params.get("lead")}
          leadId={params.get("lead")}
          onClose={() => openLead(null)}
          columns={columns}
          onMove={moveCard}
        />
      )}
      {saveViewOpen && (
        <Modal title="Save this view" onClose={() => setSaveViewOpen(false)}>
          <form
            className="cw-form"
            onSubmit={async (e) => {
              e.preventDefault();
              if (
                await action.run("view.save", {
                  name: savedName,
                  filters: { ...filters, q: debounced },
                })
              ) {
                setSaveViewOpen(false);
                setSavedName("");
              }
            }}
          >
            <Field label="View name">
              <input
                required
                value={savedName}
                onChange={(e) => setSavedName(e.target.value)}
              />
            </Field>
            <ErrorBox error={action.error} />
            <button className="cw-primary" disabled={action.busy}>
              Save view
            </button>
          </form>
        </Modal>
      )}
    </>
  );
}
