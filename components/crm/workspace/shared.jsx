"use client";
import {
  cloneElement,
  isValidElement,
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import { formatMoney } from "../../../lib/crm/definitions";
export const WorkspaceContext = createContext(null);
export const useWorkspace = () => useContext(WorkspaceContext);
export async function requestData(view, query = {}, signal) {
  const params = new URLSearchParams({ view });
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") params.set(k, String(v));
  });
  const response = await fetch(`/api/crm/workspace?${params}`, {
    cache: "no-store",
    signal,
  });
  const body = await response.json();
  if (!response.ok) {
    const error = new Error(body.error || "Unable to load this record.");
    error.status = response.status;
    if (response.status === 401) location.assign("/crm");
    throw error;
  }
  return body.result;
}
export function useData(view, query = {}, enabled = true) {
  const { refreshKey } = useWorkspace() || { refreshKey: 0 },
    key = JSON.stringify(query);
  const [state, set] = useState({ data: null, loading: true, error: "" });
  useEffect(() => {
    if (!enabled) {
      set({ data: null, loading: false, error: "" });
      return;
    }
    const controller = new AbortController();
    set((old) => ({ ...old, loading: true, error: "" }));
    requestData(view, JSON.parse(key), controller.signal)
      .then((data) => set({ data, loading: false, error: "" }))
      .catch((error) => {
        if (error.name !== "AbortError")
          set({ data: null, loading: false, error: error.message });
      });
    return () => controller.abort();
  }, [view, key, enabled, refreshKey]);
  return state;
}
export function useAction() {
  const context = useWorkspace(),
    pending = useRef(null);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return {
    busy,
    error,
    clearError: () => setError(""),
    run: async (action, input = {}) => {
      if (busy) return null;
      const payload = JSON.stringify({ action, input });
      if (pending.current?.payload !== payload)
        pending.current = { payload, id: crypto.randomUUID() };
      setBusy(true);
      setError("");
      try {
        const response = await fetch("/api/crm/workspace", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, input, actionId: pending.current.id }),
        });
        const body = await response.json();
        if (!response.ok) {
          if (response.status === 401) location.assign("/crm");
          if (response.status === 409) context?.refresh();
          throw Error(body.error || "Could not save this change.");
        }
        pending.current = null;
        context?.refresh();
        return body.result;
      } catch (err) {
        setError(
          err.message ||
            "Connection failed. Retry to safely reuse this action.",
        );
        return null;
      } finally {
        setBusy(false);
      }
    },
  };
}
export function useDirty(dirty) {
  const context = useWorkspace(),
    source = useId(),
    setter = context?.setDirtySource;
  useLayoutEffect(() => {
    setter?.(source, Boolean(dirty));
    return () => setter?.(source, false);
  }, [dirty, source, setter]);
}
// Keep one visible dialog, preserving the underlying record and draft state.
const dialogStack = [];
function activateTopDialog() {
  const top = dialogStack.at(-1);
  for (const entry of dialogStack) {
    if (entry !== top && entry.element?.open) entry.element.close();
  }
  if (top?.element && !top.element.open && top.element.isConnected)
    top.element.showModal();
}
export function WorkspaceDialog({
  title,
  children,
  onClose,
  dirty = false,
  wide = false,
  className = "",
}) {
  const dialog = useRef(null),
    opener = useRef(null);
  const [host, setHost] = useState(null),
    [discard, setDiscard] = useState(false);
  const labelId = useId();
  const close = () => (dirty ? setDiscard(true) : onClose());
  useEffect(() => {
    setHost(document.querySelector("[data-crm-root]"));
  }, []);
  useEffect(() => {
    if (!host) return;
    const element = dialog.current;
    opener.current = document.activeElement;
    const entry = { element };
    dialogStack.push(entry);
    activateTopDialog();
    document.body.style.overflow = "hidden";
    return () => {
      const index = dialogStack.indexOf(entry);
      if (index >= 0) dialogStack.splice(index, 1);
      element.close();
      activateTopDialog();
      if (!dialogStack.length) document.body.style.overflow = "";
      requestAnimationFrame(() => {
        const target = opener.current;
        if (
          target?.isConnected &&
          (!dialogStack.length ||
            dialogStack.at(-1).element?.contains(target) ||
            dialogStack.at(-1).canvas?.contains(target))
        )
          target.focus({ preventScroll: true });
      });
    };
  }, [host]);
  useEffect(() => {
    if (discard) dialog.current?.querySelector("[data-keep-editing]")?.focus();
  }, [discard]);
  if (!host) return null;
  return createPortal(
    <dialog
      ref={dialog}
      className={`cw-dialog${wide ? " cw-dialog-wide" : ""} ${className}`}
      aria-labelledby={labelId}
      onKeyDown={(e) => {
        if (e.target.closest("dialog") !== e.currentTarget) return;
        if (e.key !== "Tab") return;
        const elements = [
          ...e.currentTarget.querySelectorAll(
            'button,a[href],input,select,textarea,summary,[tabindex="0"]',
          ),
        ].filter((el) => !el.disabled && el.getClientRects().length);
        const first = elements[0],
          last = elements.at(-1);
        if (!first) {
          e.preventDefault();
          return;
        }
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
      onClickCapture={(e) => {
        const button = e.target.closest("button");
        if (
          !discard &&
          dirty &&
          button?.textContent.trim() === "Cancel" &&
          button.closest("dialog") === e.currentTarget
        ) {
          e.preventDefault();
          e.stopPropagation();
          setDiscard(true);
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (discard) setDiscard(false);
        else close();
      }}
    >
      <header className="cw-dialog-head">
        <div>
          <span className="cw-eyebrow">PROJEKTS WORKSPACE</span>
          <h2 id={labelId}>{discard ? "Discard unsaved changes?" : title}</h2>
        </div>
        <button
          type="button"
          className="cw-icon"
          aria-label="Close dialog"
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </header>
      <div className="cw-dialog-content" hidden={discard}>
        {children}
      </div>
      {discard && (
        <div className="cw-dialog-body">
          <p>
            Your changes have not been saved. You can keep editing or discard
            this draft.
          </p>
          <div className="cw-form-actions">
            <button
              type="button"
              data-keep-editing
              onClick={() => setDiscard(false)}
            >
              Keep editing
            </button>
            <button type="button" className="cw-danger" onClick={onClose}>
              Discard changes
            </button>
          </div>
        </div>
      )}
    </dialog>,
    host,
  );
}
export const Modal = WorkspaceDialog;
export function RecordDialog(props) {
  return <WorkspaceDialog {...props} wide />;
}
export function WorkspaceCanvas({ title, children, dirty, onClose }) {
  const [host, setHost] = useState(null),
    [discard, setDiscard] = useState(false),
    canvas = useRef(null);
  useEffect(() => setHost(document.querySelector("[data-crm-root]")), []);
  useEffect(() => {
    if (!host) return;
    const opener = document.activeElement,
      entry = { canvas: canvas.current };
    dialogStack.push(entry);
    activateTopDialog();
    document.body.style.overflow = "hidden";
    const workspace = host.querySelector(".cw-workspace"),
      oldInert = workspace?.inert;
    if (workspace) workspace.inert = true;
    canvas.current.querySelector("button")?.focus();
    return () => {
      const i = dialogStack.indexOf(entry);
      if (i >= 0) dialogStack.splice(i, 1);
      if (workspace) workspace.inert = oldInert;
      activateTopDialog();
      if (!dialogStack.length) document.body.style.overflow = "";
      requestAnimationFrame(
        () => opener?.isConnected && opener.focus({ preventScroll: true }),
      );
    };
  }, [host]);
  if (!host) return null;
  return createPortal(
    <section
      ref={canvas}
      data-workspace-canvas
      className="cw-document-canvas"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onKeyDown={(e) => {
        if (document.querySelector("dialog[open]")) return;
        if (e.key === "Escape") {
          e.preventDefault();
          dirty ? setDiscard(true) : onClose();
          return;
        }
        if (e.key !== "Tab") return;
        const controls = [
          ...e.currentTarget.querySelectorAll(
            "button,a[href],input,textarea,select,summary",
          ),
        ].filter((el) => !el.disabled && el.getClientRects().length);
        if (e.shiftKey && document.activeElement === controls[0]) {
          e.preventDefault();
          controls.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === controls.at(-1)) {
          e.preventDefault();
          controls[0]?.focus();
        }
      }}
    >
      <header className="cw-canvas-head">
        <div>
          <span className="cw-eyebrow">PRIVATE DRAFT</span>
          <h2>{title}</h2>
        </div>
        <button
          type="button"
          onClick={() => (dirty ? setDiscard(true) : onClose())}
        >
          <Icon name="close" />
          Close editor
        </button>
      </header>
      {children}
      {discard && (
        <Modal title="Discard this draft?" onClose={() => setDiscard(false)}>
          <div className="cw-dialog-body">
            <p>Your changes have not been saved.</p>
            <div className="cw-form-actions">
              <button onClick={() => setDiscard(false)}>Keep editing</button>
              <button className="cw-danger" onClick={onClose}>
                Discard changes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>,
    host,
  );
}
export function ActionMenu({ children, label = "More actions" }) {
  return (
    <details className="cw-action-menu">
      <summary>
        <Icon name="more" />
        <span>{label}</span>
      </summary>
      <div
        onClick={(e) => {
          if (e.target.closest("button,a"))
            e.currentTarget.parentElement.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
export function Field({ label, children, hint, ...props }) {
  const id = useId();
  const control = isValidElement(children)
    ? cloneElement(children, {
        id: children.props.id || id,
        "aria-label":
          children.props["aria-label"] ||
          (typeof label === "string" ? label : undefined),
        ...(children.type === "input" &&
        ["date", "datetime-local"].includes(children.props.type)
          ? { onInput: children.props.onInput || children.props.onChange }
          : {}),
      })
    : children;
  return (
    <label
      htmlFor={isValidElement(children) ? children.props.id || id : undefined}
      className={`cw-field ${props.className || ""}`}
    >
      <span>{label}</span>
      {control}
      {hint && <small>{hint}</small>}
    </label>
  );
}
export const ErrorBox = ({ error }) =>
  error ? (
    <p className="cw-error" role="alert">
      {error}
    </p>
  ) : null;
export const Loading = ({ label = "Loading records…" }) => (
  <div className="cw-empty" role="status">
    {label}
  </div>
);
export const Empty = ({ title = "No records yet", children }) => (
  <div className="cw-empty">
    <strong>{title}</strong>
    {children && <p>{children}</p>}
  </div>
);
export const Badge = ({ children, tone = "" }) => (
  <span className={`cw-badge ${tone ? `cw-badge-${tone}` : ""}`}>
    {children}
  </span>
);
export function Status({ value }) {
  return (
    <Badge
      tone={
        ["won", "accepted", "signed", "paid"].includes(value)
          ? "green"
          : ["lost", "overdue", "voided", "declined"].includes(value)
            ? "red"
            : ["new", "draft"].includes(value)
              ? ""
              : "blue"
      }
    >
      {String(value || "").replaceAll("_", " ")}
    </Badge>
  );
}
export function Money({ value, currency }) {
  return <span className="cw-money">{formatMoney(value, currency)}</span>;
}
export function DateText({ value, time = false }) {
  const { meta } = useWorkspace() || {};
  if (!value) return <span>—</span>;
  return (
    <time dateTime={value}>
      {value.length === 10
        ? value
        : new Intl.DateTimeFormat("en", {
            timeZone: meta?.timezone || "Asia/Karachi",
            dateStyle: "medium",
            ...(time ? { timeStyle: "short" } : {}),
          }).format(new Date(value))}
    </time>
  );
}
export function PageHead({ title, description, children }) {
  return (
    <header className="cw-page-head">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      <div className="cw-actions">{children}</div>
    </header>
  );
}
export function Tabs({ values, value, onChange }) {
  const { dirty } = useWorkspace() || {};
  const [blocked, setBlocked] = useState(false);
  return (
    <>
      <div
        className="cw-tabs"
        role="tablist"
        aria-label="Record sections"
        onKeyDown={(e) => {
          const buttons = [...e.currentTarget.querySelectorAll('[role="tab"]')],
            index = buttons.indexOf(document.activeElement);
          let next = index;
          if (e.key === "ArrowRight") next = (index + 1) % buttons.length;
          else if (e.key === "ArrowLeft")
            next = (index + buttons.length - 1) % buttons.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = buttons.length - 1;
          else return;
          e.preventDefault();
          buttons[next].focus();
          buttons[next].click();
        }}
      >
        {values.map((tab) => (
          <button
            key={tab.id || tab}
            type="button"
            role="tab"
            tabIndex={value === (tab.id || tab) ? 0 : -1}
            aria-selected={value === (tab.id || tab)}
            onClick={() => (dirty ? setBlocked(true) : onChange(tab.id || tab))}
          >
            {tab.label || tab}
          </button>
        ))}
      </div>
      {blocked && (
        <Modal title="Finish your edits" onClose={() => setBlocked(false)}>
          <div className="cw-dialog-body">
            <p>
              Save or cancel your current edits before changing sections. Your
              draft is still here.
            </p>
            <button className="cw-primary" onClick={() => setBlocked(false)}>
              Keep editing
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export function Activity({ items = [] }) {
  return items.length ? (
    <ol className="cw-activity">
      {items.map((item) => (
        <li key={item.id}>
          <div>
            <strong>{item.actor_name}</strong>{" "}
            <DateText value={item.created_at} time />
          </div>
          <p>{item.body}</p>
          {item.kind === "legacy_note" && (
            <small>
              Imported note; its original author and note date were not
              recorded.
            </small>
          )}
        </li>
      ))}
    </ol>
  ) : (
    <Empty title="No activity yet" />
  );
}
export function ConfirmAction({
  title,
  description,
  children,
  label = "Confirm",
  onSubmit,
  onClose,
  reason = false,
}) {
  const [value, setValue] = useState(""),
    action = useAction();
  useDirty(Boolean(value));
  return (
    <Modal title={title} onClose={onClose} dirty={Boolean(value)}>
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = await onSubmit(action, value);
          if (result) onClose();
        }}
      >
        <p>{description}</p>
        {children}
        {reason && (
          <Field label="Reason">
            <textarea
              required
              minLength={3}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </Field>
        )}
        <ErrorBox error={action.error} />
        <div className="cw-form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="cw-primary" disabled={action.busy}>
            {action.busy ? "Saving…" : label}
          </button>
        </div>
      </form>
    </Modal>
  );
}
export const currencies = [
  "USD",
  "PKR",
  "OMR",
  "AED",
  "GBP",
  "EUR",
  "CAD",
  ...Intl.supportedValuesOf("currency").filter(
    (x) => !["USD", "PKR", "OMR", "AED", "GBP", "EUR", "CAD"].includes(x),
  ),
];
export function CurrencySelect({
  value,
  onChange,
  required = false,
  ...props
}) {
  return (
    <select
      {...props}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      required={required}
    >
      <option value="">Not specified</option>
      {currencies.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
export function ClientPicker({ value, label, onChange }) {
  const [query, setQuery] = useState("");
  const { data } = useData("clients", { q: query, limit: 50 });
  return (
    <div className="cw-client-picker">
      <label className="cw-field">
        <span>Find client</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search company or email"
        />
      </label>
      <label className="cw-field">
        <span>Client</span>
        <select
          aria-label="Client"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">No linked client</option>
          {value && !data?.items.some((x) => x.id === value) && (
            <option value={value}>{label || "Selected client"}</option>
          )}
          {data?.items.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
export function Followups({ tasks = [], leadId, clientId }) {
  const { meta, actor } = useWorkspace(),
    action = useAction(),
    [title, setTitle] = useState(""),
    [due, setDue] = useState(""),
    [owner, setOwner] = useState(""),
    [occurrence, setOccurrence] = useState(""),
    [adding, setAdding] = useState(false);
  useDirty(Boolean(title || due));
  return (
    <section className="cw-section">
      <div className="cw-section-heading">
        <h3>Next actions</h3>
        <button
          type="button"
          className="cw-quiet"
          disabled={actor.legacy}
          onClick={() => setAdding(!adding)}
        >
          <Icon name="plus" />
          {adding ? "Hide form" : "Schedule follow-up"}
        </button>
      </div>
      {tasks.length ? (
        <ul className="cw-task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  disabled={action.busy || actor.legacy}
                  checked={Boolean(task.completed_at)}
                  onChange={() =>
                    action.run("task.save", {
                      id: task.id,
                      version: task.version,
                      complete: !task.completed_at,
                      lead_id: leadId,
                      client_id: clientId,
                    })
                  }
                />
                <span>
                  {task.title}
                  <small>
                    <DateText value={task.due_at} time />
                    {task.owner_name && ` · ${task.owner_name}`}
                  </small>
                </span>
              </label>
            </li>
          ))}
        </ul>
      ) : (
        <p className="cw-muted">No follow-ups scheduled.</p>
      )}
      {adding && (
        <form
          className="cw-form cw-form-compact"
          onSubmit={async (e) => {
            e.preventDefault();
            if (
              await action.run("task.save", {
                title,
                due_local: new FormData(e.currentTarget).get("dueLocal") || due,
                occurrence,
                owner_id: owner,
                lead_id: leadId,
                client_id: clientId,
              })
            ) {
              setTitle("");
              setDue("");
              setAdding(false);
            }
          }}
        >
          <Field label="Next action">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Call to confirm the scope"
            />
          </Field>
          <div className="cw-grid-2">
            <Field label={`Due · ${meta?.timezone || "Asia/Karachi"}`}>
              <input
                type="datetime-local"
                name="dueLocal"
                onInput={(e) => setDue(e.currentTarget.value)}
                required
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
            </Field>
            <Field label="Assigned to">
              <select value={owner} onChange={(e) => setOwner(e.target.value)}>
                <option value="">Unassigned</option>
                {meta?.owners.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          {action.error.includes("occurs twice") && (
            <Field label="Daylight-saving occurrence">
              <select
                required
                value={occurrence}
                onChange={(e) => setOccurrence(e.target.value)}
              >
                <option value="">Choose occurrence</option>
                <option value="earlier">Earlier</option>
                <option value="later">Later</option>
              </select>
            </Field>
          )}
          <ErrorBox error={action.error} />
          <div className="cw-form-actions">
            <button
              type="button"
              onClick={() => {
                setTitle("");
                setDue("");
                setAdding(false);
              }}
            >
              Cancel follow-up
            </button>
            <button
              className="cw-primary"
              disabled={action.busy || actor.legacy}
            >
              Add follow-up
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
