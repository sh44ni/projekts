"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Icon from "./Icon";
import SmsConsentPanel from "./SmsConsentPanel";
import { canAccess } from "../../../lib/crm/definitions";
import {
  useWorkspace,
  useData,
  useAction,
  useDirty,
  Modal,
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
  Followups,
  ConfirmAction,
} from "./shared";

function clientInitials(name) {
  return (name.match(/[\p{L}\p{N}]+/gu) || []).slice(0, 2).map((word) => word[0]).join("");
}

function ClientForm({ client, onClose, onSaved }) {
  const { actor } = useWorkspace(),
    [input, setInput] = useState(
      client
        ? { ...client }
        : {
            name: "",
            kind: "company",
            email: "",
            phone: "",
            billing_address: "",
            currency: "",
            notes: "",
          },
    ),
    [dirty, setDirty] = useState(false),
    action = useAction();
  useDirty(dirty);
  const update = (key, value) => {
    setDirty(true);
    setInput((old) => ({ ...old, [key]: value }));
  };
  const matches = useData(
    "clients",
    { q: input.email || input.name, limit: 5 },
    Boolean(input.email || input.name),
  );
  return (
    <Modal
      title={client ? "Edit client" : "Add client"}
      onClose={onClose}
      dirty={dirty}
    >
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = await action.run("client.save", input);
          if (result) {
            onClose();
            onSaved(result.id);
          }
        }}
      >
        <Field label="Client name">
          <input
            autoFocus
            required
            value={input.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </Field>
        <Field label="Type">
          <select
            value={input.kind}
            onChange={(e) => update("kind", e.target.value)}
          >
            <option value="company">Company</option>
            <option value="individual">Individual</option>
          </select>
        </Field>
        <div className="cw-grid-2">
          <Field label="Billing email">
            <input
              type="email"
              value={input.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </Field>
          <Field label="Phone">
            <input
              value={input.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Billing address">
          <textarea
            value={input.billing_address}
            onChange={(e) => update("billing_address", e.target.value)}
          />
        </Field>
        <Field label="Default document currency">
          <CurrencySelect
            value={input.currency}
            onChange={(v) => update("currency", v)}
          />
        </Field>
        {actor.role !== "finance" && (
          <Field label="Internal notes">
            <textarea
              value={input.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </Field>
        )}
        {matches.data?.items.some((x) => x.id !== client?.id) && (
          <aside className="cw-notice">
            Check these possible existing clients before creating another
            record:{" "}
            {matches.data.items
              .filter((x) => x.id !== client?.id)
              .map((x) => x.name)
              .join(", ")}
            .
          </aside>
        )}
        <ErrorBox error={action.error} />
        <div className="cw-form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="cw-primary" disabled={action.busy}>
            {action.busy ? "Saving…" : "Save client"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
function ContactForm({ clientId, contact, onClose }) {
  const [input, setInput] = useState(
      contact || { name: "", email: "", phone: "", title: "" },
    ),
    action = useAction(),
    [dirty, setDirty] = useState(false);
  useDirty(dirty);
  return (
    <Modal
      title={contact ? "Edit contact" : "Add contact"}
      onClose={onClose}
      dirty={dirty}
    >
      <form
        className="cw-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (
            await action.run("client.contact", {
              ...input,
              client_id: clientId,
            })
          )
            onClose();
        }}
      >
        {[
          ["name", "Name"],
          ["email", "Email"],
          ["phone", "Phone"],
          ["title", "Role or title"],
        ].map(([key, label]) => (
          <Field key={key} label={label}>
            <input
              required={key === "name"}
              type={key === "email" ? "email" : "text"}
              value={input[key]}
              onChange={(e) => {
                setDirty(true);
                setInput((old) => ({ ...old, [key]: e.target.value }));
              }}
            />
          </Field>
        ))}
        <ErrorBox error={action.error} />
        <button className="cw-primary" disabled={action.busy}>
          Save contact
        </button>
        {contact && (
          <button
            type="button"
            disabled={action.busy}
            onClick={async () => {
              if (
                await action.run("client.contact", {
                  ...input,
                  client_id: clientId,
                  archived: !contact.archived_at,
                })
              )
                onClose();
            }}
          >
            {contact.archived_at ? "Restore contact" : "Archive contact"}
          </button>
        )}
      </form>
    </Modal>
  );
}
function ClientRecordDialog({ clientId, onClose }) {
  const { actor, dirty } = useWorkspace(),
    state = useData("client", { id: clientId }),
    action = useAction();
  const [tab, setTab] = useState("Overview"),
    [editing, setEditing] = useState(false),
    [contact, setContact] = useState(false),
    [archive, setArchive] = useState(false),
    [note, setNote] = useState("");
  useDirty(Boolean(note));
  const client = state.data,
    writable = !actor.legacy && canAccess(actor.role, "clients", true);
  return (
    <RecordDialog
      title={client?.name || "Client details"}
      onClose={onClose}
      dirty={dirty}
    >
      {state.loading && !client ? (
        <Loading />
      ) : state.error ? (
        <ErrorBox error={state.error} />
      ) : (
        client && (
          <>
            <div className="cw-record-strip">
              <span>{client.kind}</span>
              <span>{client.email}</span>
              {client.archived_at && <Status value="archived" />}
            </div>
            <Tabs
              values={[
                "Overview",
                "Contacts",
                "Deals",
                "Documents",
                "Activity",
              ]}
              value={tab}
              onChange={setTab}
            />
            <div className="cw-record-body">
              {tab === "Overview" && (
                <>
                  <div className="cw-record-identity">
                    <span className="cw-avatar" aria-hidden="true">
                      {clientInitials(client.name)}
                    </span>
                    <h2>{client.name}</h2>
                    <p>
                      {client.kind === "company" ? "Company" : "Individual"} ·{" "}
                      {client.email || "No billing email"}
                    </p>
                  </div>
                  <div className="cw-client-sections" role="group" aria-label="Client sections">
                    {[
                      { name: "Contacts", icon: "clients", count: client.contacts.length },
                      { name: "Deals", icon: "leads", count: client.deals.length },
                      { name: "Documents", icon: "proposals", count: client.documents.length },
                    ].map(({ name, icon, count }) => (
                      <button type="button" key={name} onClick={() => setTab(name)}>
                        <Icon name={icon} /> <span>{name}</span> <strong>{count}</strong>
                      </button>
                    ))}
                  </div>
                  <div className="cw-record-actions">
                    <button
                      disabled={!writable}
                      onClick={() => setEditing(true)}
                    >
                      Edit client
                    </button>
                    <button
                      disabled={!writable}
                      onClick={() => setArchive(true)}
                    >
                      {client.archived_at ? "Restore" : "Archive"}
                    </button>
                  </div>
                  <dl className="cw-details">
                    <dt>Billing email</dt>
                    <dd>{client.email || "—"}</dd>
                    <dt>Phone</dt>
                    <dd>{client.phone || "—"}</dd>
                    <dt>Billing address</dt>
                    <dd className="cw-prewrap">
                      {client.billing_address || "Not specified"}
                    </dd>
                    <dt>Default currency</dt>
                    <dd>{client.currency || "Not specified"}</dd>
                    {actor.role !== "finance" && (
                      <>
                        <dt>Internal notes</dt>
                        <dd>{client.notes || "—"}</dd>
                      </>
                    )}
                  </dl>
                  {client.contacts.map(person => (
                    <SmsConsentPanel key={person.id} sms={person.sms} name={person.name} />
                  ))}
                  {client.contacts.length === 0 && actor.role !== "finance" && !actor.legacy && (
                    <p className="cw-muted">SMS consent unknown · No linked contact.</p>
                  )}
                  <Followups tasks={client.tasks} clientId={client.id} />
                </>
              )}
              {tab === "Contacts" && (
                <>
                  <button disabled={!writable} onClick={() => setContact(true)}>
                    <Icon name="plus" />
                    Add contact
                  </button>
                  {client.contacts.length ? (
                    <ul className="cw-record-list">
                      {client.contacts.map((person) => (
                        <li key={person.id}>
                          <strong>{person.name}</strong>
                          <span>{person.title}</span>
                          <span>{person.email}</span>
                          <span>{person.phone}</span>
                          {person.archived_at && <Status value="archived" />}
                          <button
                            disabled={!writable}
                            onClick={() => setContact(person)}
                          >
                            Edit contact
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty title="No contacts yet" />
                  )}
                </>
              )}
              {tab === "Deals" &&
                (client.deals.length ? (
                  <ul className="cw-record-list">
                    {client.deals.map((deal) => (
                      <li key={deal.id}>
                        {canAccess(actor.role, "leads") ? (
                          <Link href={`/crm/leads?lead=${deal.id}`}>
                            {deal.name || `Deal #${deal.id}`}
                          </Link>
                        ) : (
                          <strong>{deal.name || `Deal #${deal.id}`}</strong>
                        )}
                        <Status value={deal.status} />
                        <Money
                          value={deal.amount_minor}
                          currency={deal.currency}
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Empty title="No linked deals" />
                ))}
              {tab === "Documents" && (
                <>
                  <div className="cw-actions">
                    {["proposal", "contract", "invoice"]
                      .filter((kind) => canAccess(actor.role, `${kind}s`, true))
                      .map((kind) => (
                        <Link
                          key={kind}
                          className="cw-button"
                          href={`/crm/${kind}s?new=1&client=${client.id}`}
                        >
                          Create {kind}
                        </Link>
                      ))}
                  </div>
                  {client.documents.length ? (
                    <ul className="cw-record-list">
                      {client.documents.map((doc) => (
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
                    <Empty title="No documents yet" />
                  )}
                </>
              )}
              {tab === "Activity" && (
                <>
                  {actor.role !== "finance" && (
                    <form
                      className="cw-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (
                          await action.run("activity.note", {
                            client_id: client.id,
                            body: note,
                          })
                        )
                          setNote("");
                      }}
                    >
                      <Field label="Add client note">
                        <textarea
                          required
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                        />
                      </Field>
                      <ErrorBox error={action.error} />
                      <button disabled={!writable || action.busy}>
                        Save note
                      </button>
                    </form>
                  )}
                  <Activity items={client.activities} />
                </>
              )}
            </div>
            {editing && (
              <ClientForm
                client={client}
                onClose={() => setEditing(false)}
                onSaved={() => {}}
              />
            )}
            {contact && (
              <ContactForm
                contact={contact === true ? null : contact}
                clientId={client.id}
                onClose={() => setContact(false)}
              />
            )}
            {archive && (
              <ConfirmAction
                title={client.archived_at ? "Restore client" : "Archive client"}
                description="Linked deals, contacts and documents remain in history."
                onClose={() => setArchive(false)}
                onSubmit={async (act) => {
                  const result = await act.run("client.archive", {
                    id: client.id,
                    version: client.version,
                    restore: Boolean(client.archived_at),
                  });
                  if (result) onClose();
                  return result;
                }}
              />
            )}
          </>
        )
      )}
    </RecordDialog>
  );
}
export default function ClientsWorkspace() {
  const params = useSearchParams(),
    router = useRouter(),
    { actor } = useWorkspace();
  const [q, setQ] = useState(""),
    [archived, setArchived] = useState(false),
    [offset, setOffset] = useState(0),
    [create, setCreate] = useState(false);
  const state = useData("clients", {
      q,
      archived: archived ? "true" : "",
      offset,
    }),
    writable = !actor.legacy && canAccess(actor.role, "clients", true);
  useEffect(() => setOffset(0), [q, archived]);
  const select = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set("client", id);
    else next.delete("client");
    router.push(`/crm/clients?${next}`, { scroll: false });
  };
  return (
    <>
      <PageHead
        title="Clients"
        description="Company details, contacts and linked work."
      >
        <button
          className="cw-primary"
          disabled={!writable}
          onClick={() => setCreate(true)}
        >
          <Icon name="plus" />
          Add client
        </button>
      </PageHead>
      <div className="cw-toolbar">
        <label className="cw-search">
          <span className="cw-sr">Search clients</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search clients or email…"
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={archived}
            onChange={(e) => setArchived(e.target.checked)}
          />{" "}
          Archived clients
        </label>
        <span className="cw-muted">{state.data?.total ?? "…"} clients</span>
      </div>
      <ErrorBox error={state.error} />
      {state.loading && !state.data ? (
        <Loading />
      ) : state.data?.items.length ? (
        <div className="cw-table-scroll">
          <table className="cw-table cw-client-directory">
            <thead>
              <tr>
                <th>Client</th>
                <th>Billing contact</th>
                <th>Currency</th>
              </tr>
            </thead>
            <tbody>
              {state.data.items.map((client) => (
                <tr key={client.id}>
                  <td>
                    <button
                      className="cw-text-button cw-directory-entry"
                      onClick={() => select(client.id)}
                    >
                      <span className="cw-directory-icon" aria-hidden="true">{clientInitials(client.name)}</span>
                      <span className="cw-directory-label">
                        <strong>{client.name}</strong>
                        <small>{client.kind === "company" ? "Company" : "Individual"}</small>
                      </span>
                    </button>
                  </td>
                  <td>
                    {client.email || client.phone || "—"}
                    {client.email && client.phone && <small>{client.phone}</small>}
                  </td>
                  <td>{client.currency || "Not specified"}</td>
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
        <Empty title="No matching clients">
          Create a client here or link one from a lead.
        </Empty>
      )}
      {create && (
        <ClientForm
          onClose={() => setCreate(false)}
          onSaved={select}
        />
      )}
      {params.get("client") && (
        <ClientRecordDialog
          key={params.get("client")}
          clientId={params.get("client")}
          onClose={() => select(null)}
        />
      )}
    </>
  );
}
