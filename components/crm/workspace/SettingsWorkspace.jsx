"use client";
import { useState } from "react";
import {
  useWorkspace,
  useData,
  useAction,
  useDirty,
  Modal,
  Field,
  PageHead,
  Tabs,
  ErrorBox,
  Loading,
  Activity,
  CurrencySelect,
  DateText,
  ConfirmAction,
} from "./shared";
function UserForm({ user, bootstrap = false, onClose }) {
  const [input, setInput] = useState(
      user
        ? { id: user.id, role: user.role, active: user.active, password: "" }
        : { name: "", email: "", role: "sales", password: "" },
    ),
    [dirty, setDirty] = useState(false),
    action = useAction();
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  return (
    <Modal
      title={
        bootstrap
          ? "Set up workspace owner"
          : user
            ? `Access · ${user.name}`
            : "Add named user"
      }
      onClose={onClose}
      dirty={dirty}
    >
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = await action.run(
            bootstrap
              ? "owner.bootstrap"
              : user
                ? "user.update"
                : "user.create",
            input,
          );
          if (result) {
            setDirty(false);
            if (bootstrap) location.assign("/crm/settings");
            else onClose();
          }
        }}
      >
        {!user && (
          <>
            <Field label="Full name">
              <input
                required
                autoComplete="name"
                value={input.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                autoComplete="username"
                value={input.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </Field>
          </>
        )}
        {!bootstrap && (
          <Field label="Role">
            <select
              value={input.role}
              onChange={(e) => update("role", e.target.value)}
            >
              <option value="admin">Admin · workspace and access</option>
              <option value="sales">Sales · deals and commercial scope</option>
              <option value="finance">Finance · billing and receipts</option>
            </select>
          </Field>
        )}
        <Field
          label={user ? "Reset password (leave blank to retain)" : "Password"}
          hint="12–128 characters. Share credentials through your own secure channel."
        >
          <input
            type="password"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required={!user}
            value={input.password}
            onChange={(e) => update("password", e.target.value)}
          />
        </Field>
        {user && (
          <label className="cw-check">
            <input
              type="checkbox"
              checked={input.active}
              onChange={(e) => update("active", e.target.checked)}
            />
            Active user
          </label>
        )}
        <p className="cw-muted">
          Role changes, password resets and deactivation revoke existing
          sessions. At least one active administrator is retained.
        </p>
        <ErrorBox error={action.error} />
        <button className="cw-primary" disabled={action.busy}>
          {bootstrap ? "Create owner and sign in" : "Save user"}
        </button>
      </form>
    </Modal>
  );
}
function BusinessForm({ business, onDirty }) {
  const [input, setInput] = useState({
      legalName: "",
      address: "",
      email: "",
      phone: "",
      registration: "",
      paymentInstructions: "",
      timezone: "Asia/Karachi",
      currency: "",
      approved: false,
      ...business,
    }),
    [dirty, setDirty] = useState(false),
    [saved, setSaved] = useState(false),
    action = useAction();
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setSaved(false);
    onDirty?.(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  return (
    <form
      className="cw-form cw-settings-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await action.run("business.save", input)) {
          setDirty(false);
          setSaved(true);
          onDirty?.(false);
        }
      }}
    >
      <h2>Business and document details</h2>
      <p className="cw-muted">
        Enter the actual issuing entity. Save drafts again after changing these
        details to refresh their party snapshot. Issued documents stay
        unchanged.
      </p>
      {[
        ["legalName", "Legal business name"],
        ["email", "Business email"],
        ["phone", "Business phone"],
        ["registration", "Registration / tax reference (optional)"],
      ].map(([key, label]) => (
        <Field key={key} label={label}>
          <input
            type={key === "email" ? "email" : "text"}
            value={input[key]}
            onChange={(e) => update(key, e.target.value)}
          />
        </Field>
      ))}
      <Field label="Legal address">
        <textarea
          value={input.address}
          onChange={(e) => update("address", e.target.value)}
        />
      </Field>
      <Field label="Payment instructions">
        <textarea
          rows={4}
          value={input.paymentInstructions}
          onChange={(e) => update("paymentInstructions", e.target.value)}
        />
      </Field>
      <div className="cw-grid-2">
        <Field
          label="Workspace timezone"
          hint="IANA zone, for example Asia/Karachi"
        >
          <input
            required
            value={input.timezone}
            onChange={(e) => update("timezone", e.target.value)}
          />
        </Field>
        <Field label="Default currency">
          <CurrencySelect
            value={input.currency}
            onChange={(v) => update("currency", v)}
          />
        </Field>
      </div>
      <label className="cw-check">
        <input
          type="checkbox"
          checked={input.approved}
          onChange={(e) => update("approved", e.target.checked)}
        />
        I reviewed and approve these issuing details for commercial documents.
      </label>
      <ErrorBox error={action.error} />
      {saved && <p role="status">Business details saved.</p>}
      <button className="cw-primary" disabled={action.busy}>
        Save business details
      </button>
    </form>
  );
}
function OwnerForm({ owner, users, onClose }) {
  const [input, setInput] = useState(
      owner || { name: "", user_id: "", active: true },
    ),
    action = useAction(),
    [dirty, setDirty] = useState(false);
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  return (
    <Modal
      title={owner ? "Configure owner" : "Add owner"}
      dirty={dirty}
      onClose={onClose}
    >
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (
            await action.run("owner.save", {
              ...input,
              active: Boolean(input.active),
            })
          )
            onClose();
        }}
      >
        <Field label="Owner label">
          <input
            required
            value={input.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </Field>
        <Field label="Named user">
          <select
            value={input.user_id || ""}
            onChange={(e) => update("user_id", e.target.value)}
          >
            <option value="">Unmapped historical owner</option>
            {users
              .filter((x) => x.active)
              .map((x) => (
                <option value={x.id} key={x.id}>
                  {x.name}
                </option>
              ))}
          </select>
        </Field>
        <label className="cw-check">
          <input
            type="checkbox"
            checked={Boolean(input.active)}
            onChange={(e) => update("active", e.target.checked)}
          />
          Available for assignment
        </label>
        <ErrorBox error={action.error} />
        <button className="cw-primary" disabled={action.busy}>
          Save owner
        </button>
      </form>
    </Modal>
  );
}
function TemplateForm({ template, onClose }) {
  const [input, setInput] = useState(
      template || { name: "", kind: "proposal", body: "" },
    ),
    [dirty, setDirty] = useState(false),
    [archiveReview, setArchiveReview] = useState(false),
    action = useAction();
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  return (
    <Modal
      title={template ? "Edit terms template" : "New terms template"}
      onClose={onClose}
      dirty={dirty}
    >
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await action.run("template.save", input)) onClose();
        }}
      >
        <Field label="Name">
          <input
            required
            value={input.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </Field>
        <Field label="Document type">
          <select
            disabled={Boolean(template)}
            value={input.kind}
            onChange={(e) => update("kind", e.target.value)}
          >
            {["proposal", "contract", "invoice"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field label="Template text">
          <textarea
            rows={12}
            required
            value={input.body}
            onChange={(e) => update("body", e.target.value)}
          />
        </Field>
        <p className="cw-muted">
          Review wording before applying it to a client document. Existing
          snapshots keep their applied template version.
        </p>
        <ErrorBox error={action.error} />
        <div className="cw-actions">
          <button className="cw-primary" disabled={action.busy}>
            Save template
          </button>
          {template && (
            <button
              type="button"
              disabled={action.busy}
              onClick={async () => {
                if (!archiveReview) {
                  setArchiveReview(true);
                  return;
                }
                if (
                  archiveReview &&
                  (await action.run("template.save", {
                    ...input,
                    archived: true,
                  }))
                )
                  onClose();
              }}
            >
              {archiveReview
                ? "Confirm archive · existing documents retain their text"
                : "Archive template"}
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
export default function SettingsWorkspace() {
  const { actor } = useWorkspace(),
    state = useData("settings"),
    [tab, setTab] = useState("Business"),
    [editing, setEditing] = useState(null),
    [disable, setDisable] = useState(false),
    [businessOpen, setBusinessOpen] = useState(false),
    [businessDirty, setBusinessDirty] = useState(false),
    action = useAction();
  const data = state.data;
  if (state.loading && !data) return <Loading />;
  if (state.error) return <ErrorBox error={state.error} />;
  if (!data) return null;
  if (actor.legacy)
    return (
      <>
        <PageHead
          title="Workspace owner setup"
          description="Named accounts identify who makes changes and support revocable access."
        />
        <section className="cw-dip-panel">
          <h2>
            {data.setupRequired
              ? "Create the first named owner"
              : "Your named workspace is ready"}
          </h2>
          <p>
            {data.setupRequired
              ? "Existing enquiry, chat and document data stays in place. Shared access remains available until a named administrator disables it."
              : "Sign out and use your named email and password. Shared-password access is read only."}
          </p>
          {data.setupRequired && (
            <button
              className="cw-primary"
              onClick={() => setEditing({ kind: "bootstrap" })}
            >
              Set up owner
            </button>
          )}
        </section>
        {editing && <UserForm bootstrap onClose={() => setEditing(null)} />}
      </>
    );
  return (
    <>
      <PageHead
        title="Settings"
        description="Business details, named access and workspace configuration"
      />
      <Tabs
        values={[
          "Business",
          "Users & sessions",
          "Owners",
          "Templates",
          "Audit",
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "Business" && (
        <section className="cw-settings-summary">
          <div className="cw-section-heading">
            <h2>Business and document details</h2>
            <button
              className="cw-primary"
              onClick={() => setBusinessOpen(true)}
            >
              Edit business details
            </button>
          </div>
          <p className="cw-muted">
            The issuing identity, document defaults and payment instructions for
            your workspace.
          </p>
          <dl className="cw-details">
            <dt>Issuing entity</dt>
            <dd>{data.business.legalName || "Not configured"}</dd>
            <dt>Business email</dt>
            <dd>{data.business.email || "Not configured"}</dd>
            <dt>Legal address</dt>
            <dd className="cw-prewrap">
              {data.business.address || "Not configured"}
            </dd>
            <dt>Timezone</dt>
            <dd>{data.business.timezone || "Asia/Karachi"}</dd>
            <dt>Currency</dt>
            <dd>{data.business.currency || "Not specified"}</dd>
            <dt>Approval</dt>
            <dd>
              {data.business.approved
                ? "Reviewed and approved"
                : "Review required before commercial issue"}
            </dd>
          </dl>
        </section>
      )}
      {businessOpen && (
        <Modal
          title="Business settings"
          dirty={businessDirty}
          onClose={() => {
            setBusinessOpen(false);
            setBusinessDirty(false);
          }}
        >
          <BusinessForm business={data.business} onDirty={setBusinessDirty} />
        </Modal>
      )}
      {tab === "Users & sessions" && (
        <section className="cw-section">
          <div className="cw-page-head">
            <h2>Named users</h2>
            <button onClick={() => setEditing({ kind: "user" })}>
              + Add user
            </button>
          </div>
          <div className="cw-table-wrap">
            <table className="cw-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Access</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      {user.role} · {user.active ? "active" : "inactive"}
                    </td>
                    <td>
                      <button
                        onClick={() =>
                          setEditing({ kind: "user", value: user })
                        }
                      >
                        Manage access
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Shared-password migration</h3>
          <p>
            {data.legacyEnabled
              ? "Shared sign-in is available for read-only access and first-owner setup."
              : "Shared-password sign-in is disabled."}
          </p>
          {data.legacyEnabled && (
            <button onClick={() => setDisable(true)}>
              Disable shared sign-in
            </button>
          )}
          <h3>Recent sessions</h3>
          <ul className="cw-record-list">
            {data.sessions.map((session) => (
              <li key={session.id}>
                <strong>{session.name}</strong>
                <span>
                  Started <DateText value={session.created_at} time /> · expires{" "}
                  <DateText value={session.expires_at} time />
                </span>
                {session.revoked_at ? (
                  <span>Revoked</span>
                ) : (
                  <button
                    disabled={action.busy}
                    onClick={() =>
                      action.run("session.revoke", { id: session.id })
                    }
                  >
                    Revoke session
                  </button>
                )}
              </li>
            ))}
          </ul>
          <ErrorBox error={action.error} />
        </section>
      )}
      {tab === "Owners" && (
        <section className="cw-section">
          <h2>Assignment directory</h2>
          <p className="cw-muted">
            Owner labels preserve historical assignments. Named users identify
            the person who performs an action.
          </p>
          <button onClick={() => setEditing({ kind: "owner" })}>
            + Add owner
          </button>
          <ul className="cw-record-list">
            {data.owners.map((owner) => (
              <li key={owner.id}>
                <strong>{owner.name}</strong>
                <span>
                  {data.users.find((x) => x.id === owner.user_id)?.name ||
                    "Unmapped"}{" "}
                  · {owner.active ? "active" : "inactive"}
                </span>
                <button
                  onClick={() => setEditing({ kind: "owner", value: owner })}
                >
                  Configure
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {tab === "Templates" && (
        <section className="cw-section">
          <h2>Terms templates</h2>
          <button onClick={() => setEditing({ kind: "template" })}>
            + New template
          </button>
          <ul className="cw-record-list">
            {data.templates.map((template) => (
              <li key={template.id}>
                <strong>{template.name}</strong>
                <span>
                  {template.kind} · v{template.version}
                </span>
                <button
                  onClick={() =>
                    setEditing({ kind: "template", value: template })
                  }
                >
                  Edit template
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {tab === "Audit" && (
        <section className="cw-section">
          <h2>Workspace audit</h2>
          <Activity items={data.audit} />
        </section>
      )}
      {editing?.kind === "user" && (
        <UserForm user={editing.value} onClose={() => setEditing(null)} />
      )}
      {editing?.kind === "owner" && (
        <OwnerForm
          owner={editing.value}
          users={data.users}
          onClose={() => setEditing(null)}
        />
      )}
      {editing?.kind === "template" && (
        <TemplateForm
          template={editing.value}
          onClose={() => setEditing(null)}
        />
      )}
      {disable && (
        <ConfirmAction
          title="Disable shared sign-in"
          description="Your named administrator session is working. This disables the old shared-password route; named users retain access."
          label="Disable shared sign-in"
          onClose={() => setDisable(false)}
          onSubmit={(action) => action.run("legacy.disable")}
        />
      )}
    </>
  );
}
