"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Modal, useDirty } from "./workspace/shared";
import { LEAD_SERVICE_OPTIONS } from "../../lib/probo-chat-knowledge";

const CHAT_FILTER_PILLS = [
  { id: "all", label: "All" },
  { id: "high_intent", label: "High Intent — Unconverted" },
  { id: "converted", label: "Converted" },
  { id: "scoping", label: "Scoping" },
  { id: "browsing", label: "Browsing" },
];

const SERVICE_LABEL_MAP = new Map(
  LEAD_SERVICE_OPTIONS.map((opt) => [opt.value, opt.label]),
);

function formatServiceLabel(slug) {
  if (!slug || slug === "other") return "General / Multi-service";
  return SERVICE_LABEL_MAP.get(slug) || slug;
}

function resolveVisitorTitle(session) {
  if (!session) return "Visitor";
  if (session.extracted_name) return session.extracted_name;
  if (session.extracted_email) return session.extracted_email;
  const raw = String(session.visitor_id || session.id || "");
  const shortId = raw.replace(/[^a-zA-Z0-9]/g, "").slice(-6) || "anon";
  return `Visitor #${shortId}`;
}

function resolveIntentPill(session) {
  const score = Number(session?.intent_score || 0);
  const status = session?.status || "browsing";
  if (status === "converted" || score >= 100 || session?.lead_id) {
    return {
      text: "100 · Lead Captured",
      className: "crm-pill crm-pill-emerald",
    };
  }
  if (status === "high_intent" || score >= 65) {
    return {
      text: `${Math.max(65, score)} · High Intent`,
      className: "crm-pill crm-pill-violet",
    };
  }
  if (status === "scoping" || score >= 25) {
    return {
      text: `${Math.max(25, score)} · Scoping`,
      className: "crm-pill crm-pill-sky",
    };
  }
  return {
    text: `${Math.max(10, score)} · Browsing`,
    className: "crm-pill",
  };
}

function formatRelativeTime(iso) {
  if (!iso) return "—";
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return "—";
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days}d ago`;
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatDateTime(iso) {
  if (!iso) return "—";
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return "—";
  return new Date(ts).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatLatency(ms) {
  const n = Number(ms || 0);
  if (!Number.isFinite(n) || n <= 0) return null;
  if (n < 1000) return `${Math.round(n)}ms`;
  return `${(n / 1000).toFixed(2)}s`;
}

export default function ChatsView({
  refreshTick = 0,
  owners = [],
  readOnly = false,
  focusChatId = null,
  onClearFocusChat,
  onSelectChat,
  onCloseChat,
  onOpenLead,
  onCountsChange,
  onUnauthorized,
}) {
  const pendingConversion = useRef(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [sessions, setSessions] = useState([]);
  const [countsByStatus, setCountsByStatus] = useState({
    browsing: 0,
    scoping: 0,
    high_intent: 0,
    converted: 0,
    all: 0,
  });
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState("");

  const [selectedId, setSelectedId] = useState("");
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  const [showConvertForm, setShowConvertForm] = useState(false);
  const [convertForm, setConvertForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceSlug: "other",
    priority: "hot",
    owner: "",
    brief: "",
  });
  const [converting, setConverting] = useState(false);
  const [convertError, setConvertError] = useState("");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 220);
    return () => window.clearTimeout(id);
  }, [searchInput]);

  useEffect(() => {
    if (focusChatId) {
      setStatusFilter("all");
      setSelectedId(String(focusChatId));
      setMobileDetailOpen(true);
      onClearFocusChat?.();
    }
  }, [focusChatId, onClearFocusChat]);

  const loadSessions = useCallback(
    async (signal) => {
      setListLoading(true);
      setListError("");
      try {
        const params = new URLSearchParams();
        if (statusFilter !== "all") params.set("status", statusFilter);
        if (debouncedSearch) params.set("search", debouncedSearch);
        params.set("limit", "120");

        const res = await fetch(`/api/crm/chats?${params.toString()}`, {
          cache: "no-store",
          signal,
        });
        if (res.status === 401) {
          onUnauthorized?.();
          return;
        }
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || "Unable to load AI chat sessions.");
        }

        const items = Array.isArray(data.items) ? data.items : [];
        setSessions(items);
        if (data.countsByStatus) {
          setCountsByStatus(data.countsByStatus);
          if (statusFilter === "all" && !debouncedSearch) {
            onCountsChange?.(data.countsByStatus);
          }
        }

        setSelectedId((prev) => {
          if (prev && items.some((it) => it.id === prev)) return prev;
          return prev;
        });
      } catch (err) {
        if (err?.name === "AbortError") return;
        setListError(err?.message || "Failed to load chat inbox.");
      } finally {
        setListLoading(false);
      }
    },
    [statusFilter, debouncedSearch, onCountsChange, onUnauthorized],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    loadSessions(ctrl.signal);
    return () => ctrl.abort();
  }, [loadSessions, refreshTick]);

  const populateConvertDefaults = useCallback((sessionObj) => {
    if (!sessionObj) return;
    setConvertForm({
      name: sessionObj.extracted_name || "",
      email: sessionObj.extracted_email || "",
      phone: sessionObj.extracted_phone || "",
      serviceSlug: sessionObj.detected_service || "other",
      priority: Number(sessionObj.intent_score || 0) >= 65 ? "hot" : "warm",
      owner: "",
      brief: sessionObj.extracted_requirements || "",
    });
  }, []);

  const loadChatDetail = useCallback(
    async (chatId, signal) => {
      if (!chatId) {
        setDetail(null);
        return;
      }
      setDetailLoading(true);
      setDetailError("");
      setConvertError("");
      try {
        const res = await fetch(
          `/api/crm/chats/${encodeURIComponent(chatId)}`,
          {
            cache: "no-store",
            signal,
          },
        );
        if (res.status === 401) {
          onUnauthorized?.();
          return;
        }
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok || !data.session) {
          throw new Error(data?.error || "Failed to inspect chat transcript.");
        }
        setDetail(data);
        populateConvertDefaults(data.session);
        setShowConvertForm(false);
      } catch (err) {
        if (err?.name === "AbortError") return;
        setDetailError(err?.message || "Unable to load chat transcript.");
      } finally {
        setDetailLoading(false);
      }
    },
    [populateConvertDefaults, onUnauthorized],
  );

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return undefined;
    }
    const ctrl = new AbortController();
    loadChatDetail(selectedId, ctrl.signal);
    return () => ctrl.abort();
  }, [selectedId, loadChatDetail, refreshTick]);

  const handleConvertChat = async (e) => {
    e.preventDefault();
    if (!selectedId) return;
    setConverting(true);
    setConvertError("");
    try {
      const payload = JSON.stringify({ selectedId, convertForm });
      if (pendingConversion.current?.payload !== payload)
        pendingConversion.current = { payload, id: crypto.randomUUID() };
      const res = await fetch(
        `/api/crm/chats/${encodeURIComponent(selectedId)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...convertForm,
            actionId: pendingConversion.current.id,
          }),
        },
      );
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(
          data?.error || "Failed to convert chat session into a lead.",
        );
      }
      if (data.chat) {
        setDetail(data.chat);
      } else if (data.lead) {
        setDetail((prev) => (prev ? { ...prev, lead: data.lead } : prev));
      }
      pendingConversion.current = null;
      setShowConvertForm(false);
      loadSessions();
    } catch (err) {
      setConvertError(err?.message || "Could not convert chat to lead.");
    } finally {
      setConverting(false);
    }
  };

  useDirty(showConvertForm);
  const activeSession = detail?.session || null;
  const activeMessages = Array.isArray(detail?.messages) ? detail.messages : [];
  const linkedLead = detail?.lead || null;

  return (
    <section
      className="crm-chats-wrap"
      data-crm-chats=""
      aria-label="AI Chat Inbox"
    >
      <div className="cw-inbox-list">
        {/* Left Pane: Filter Pills + Search + Session Cards */}
        <div aria-label="Chat session list">
          <div className="cw-inbox-toolbar">
            <div
              className="crm-search-box"
              style={{ maxWidth: "none", flex: "0 0 auto" }}
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle
                  cx="7"
                  cy="7"
                  r="4.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M10.7 10.7L14 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                className="crm-input"
                aria-label="Search AI chat transcripts"
                placeholder="Search visitor, email, service, message..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            <div
              className="crm-chat-filter-pills"
              role="group"
              aria-label="Filter chats by intent"
            >
              {CHAT_FILTER_PILLS.map((pill) => {
                const count = countsByStatus[pill.id] ?? 0;
                const active = statusFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    className={`crm-stage-pill ${active ? "is-active" : ""}`.trim()}
                    style={{
                      minHeight: "30px",
                      padding: "0 10px",
                      fontSize: "0.75rem",
                    }}
                    onClick={() => setStatusFilter(pill.id)}
                  >
                    <span>{pill.label}</span>
                    <span className="crm-tabular crm-muted">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {listError ? (
            <div className="crm-error-box" role="alert">
              {listError}
            </div>
          ) : null}

          <div className="cw-inbox-cards">
            {listLoading && sessions.length === 0 ? (
              <div className="crm-empty-state">Loading conversations...</div>
            ) : sessions.length === 0 ? (
              <div className="crm-empty-state">
                <p className="crm-empty-title">No chat sessions match</p>
                <span>
                  Probo visitor conversations and extracted scopes appear here
                  live.
                </span>
              </div>
            ) : (
              sessions.map((s) => {
                const intent = resolveIntentPill(s);
                const totalTurns =
                  Number(s.user_turns || 0) + Number(s.assistant_turns || 0);
                const selected = s.id === selectedId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`crm-chat-session-card ${selected ? "is-selected" : ""}`.trim()}
                    onClick={() => {
                      onSelectChat?.(s.id);
                      setSelectedId(s.id);
                      setMobileDetailOpen(true);
                    }}
                  >
                    <div className="crm-chat-card-top">
                      <span className="crm-chat-visitor">
                        {resolveVisitorTitle(s)}
                      </span>
                      <span
                        className="crm-tabular crm-muted"
                        style={{ fontSize: "0.71875rem" }}
                      >
                        {formatRelativeTime(s.updated_at || s.started_at)}
                      </span>
                    </div>

                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}
                    >
                      <span className={intent.className}>{intent.text}</span>
                      <span className="crm-pill">
                        {formatServiceLabel(s.detected_service)}
                      </span>
                    </div>

                    {s.last_message_preview || s.extracted_requirements ? (
                      <p className="crm-chat-preview">
                        {s.extracted_requirements || s.last_message_preview}
                      </p>
                    ) : null}

                    <div
                      className="crm-muted crm-tabular"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "8px",
                        fontSize: "0.71875rem",
                      }}
                    >
                      <span>
                        {totalTurns} msgs ({s.user_turns || 0} user)
                      </span>
                      <span>
                        {[s.device_type || "desktop", s.country]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Pane: AI Extracted Requirements Header + Full Transcript */}
        {selectedId && (
          <Modal
            wide
            title={resolveVisitorTitle(activeSession) || "Conversation"}
            dirty={showConvertForm}
            onClose={() => {
              setSelectedId("");
              setShowConvertForm(false);
              onCloseChat?.();
            }}
          >
            <div className="crm-chat-detail-pane" aria-live="polite">
              {!selectedId ? (
                <div className="crm-empty-state" style={{ flex: 1 }}>
                  <p className="crm-empty-title">
                    Select a conversation to inspect
                  </p>
                  <span>
                    Choose any Probo chat session from the inbox to review
                    extracted requirements, attribution, and full message
                    telemetry.
                  </span>
                </div>
              ) : detailLoading && !activeSession ? (
                <div className="crm-empty-state" style={{ flex: 1 }}>
                  <p className="crm-empty-title">Loading transcript...</p>
                </div>
              ) : detailError && !activeSession ? (
                <div className="crm-empty-state" style={{ flex: 1 }}>
                  <div className="crm-error-box" role="alert">
                    {detailError}
                  </div>
                </div>
              ) : activeSession ? (
                <>
                  <div className="crm-chat-inspector-head">
                    <div className="crm-chat-head-top">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "5px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <button
                            type="button"
                            className="crm-btn crm-btn-sm crm-mobile-back"
                            onClick={() => setMobileDetailOpen(false)}
                          >
                            Back to list
                          </button>
                          <h2 className="crm-drawer-title">
                            {resolveVisitorTitle(activeSession)}
                          </h2>
                          <span
                            className={
                              resolveIntentPill(activeSession).className
                            }
                          >
                            {resolveIntentPill(activeSession).text}
                          </span>
                          <span className="crm-pill crm-pill-violet">
                            {formatServiceLabel(activeSession.detected_service)}
                          </span>
                        </div>

                        <div className="crm-drawer-sub crm-tabular">
                          Session {activeSession.id} · Started{" "}
                          {formatDateTime(activeSession.started_at)}
                        </div>
                      </div>

                      {/* Linked Lead Badge OR Convert Chat to Lead Action */}
                      <div>
                        {linkedLead ? (
                          <button
                            type="button"
                            className="crm-btn crm-btn-emerald"
                            onClick={() => onOpenLead?.(linkedLead.id)}
                          >
                            <span>
                              Linked to Lead #{linkedLead.id} (
                              {linkedLead.status || "new"})
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="crm-btn crm-btn-primary"
                            disabled={readOnly}
                            onClick={() => setShowConvertForm((v) => !v)}
                          >
                            <span>
                              {showConvertForm
                                ? "Hide Lead Form"
                                : "Convert Chat to Lead"}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Extracted Requirements Summary */}
                    <div className="crm-requirements-box">
                      <strong
                        style={{
                          display: "block",
                          marginBottom: "4px",
                          color: "#EFE6FF",
                        }}
                      >
                        AI Extracted Requirements
                      </strong>
                      <span>
                        {activeSession.extracted_requirements ||
                          "No structured project summary extracted yet — review conversation messages below or convert manually."}
                      </span>
                    </div>

                    {/* Attribution & Extracted Signals Grid */}
                    <div className="crm-attr-grid">
                      <div className="crm-attr-item">
                        <span className="crm-attr-label">
                          Extracted Contact Signals
                        </span>
                        <span className="crm-attr-val">
                          {[
                            activeSession.extracted_name,
                            activeSession.extracted_email,
                            activeSession.extracted_phone,
                          ]
                            .filter(Boolean)
                            .join(" · ") ||
                            "Anonymous visitor (no email/phone shared in chat)"}
                        </span>
                      </div>

                      <div className="crm-attr-item">
                        <span className="crm-attr-label">
                          Route Path &amp; Attribution
                        </span>
                        <span className="crm-attr-val">
                          {activeSession.entry_path || "/"} →{" "}
                          {activeSession.last_path || "/"} ·{" "}
                          {[
                            activeSession.device_type || "desktop",
                            activeSession.country || "Unknown country",
                            activeSession.utm_source
                              ? `utm: ${activeSession.utm_source}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </div>
                    </div>

                    {/* Quick Convert Chat to Lead Form */}
                    {!linkedLead && showConvertForm ? (
                      <form
                        className="crm-convert-panel"
                        onSubmit={handleConvertChat}
                      >
                        <h3 className="crm-section-heading">
                          Convert Transcript into Pipeline Lead
                        </h3>

                        {convertError ? (
                          <div className="crm-error-box" role="alert">
                            {convertError}
                          </div>
                        ) : null}

                        <div className="crm-form-grid">
                          <div className="crm-field">
                            <label className="crm-label" htmlFor="conv-name">
                              Visitor Name
                            </label>
                            <input
                              id="conv-name"
                              type="text"
                              className="crm-input"
                              placeholder="Optional if anonymous"
                              value={convertForm.name}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  name: e.target.value,
                                }))
                              }
                            />
                          </div>

                          <div className="crm-field">
                            <label className="crm-label" htmlFor="conv-email">
                              Email
                            </label>
                            <input
                              id="conv-email"
                              type="email"
                              className="crm-input"
                              placeholder="visitor@company.com"
                              value={convertForm.email}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  email: e.target.value,
                                }))
                              }
                            />
                          </div>

                          <div className="crm-field">
                            <label className="crm-label" htmlFor="conv-phone">
                              Phone
                            </label>
                            <input
                              id="conv-phone"
                              type="tel"
                              className="crm-input"
                              placeholder="+1 ..."
                              value={convertForm.phone}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  phone: e.target.value,
                                }))
                              }
                            />
                          </div>

                          <div className="crm-field">
                            <label className="crm-label" htmlFor="conv-service">
                              Detected Service
                            </label>
                            <select
                              id="conv-service"
                              className="crm-select"
                              value={convertForm.serviceSlug}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  serviceSlug: e.target.value,
                                }))
                              }
                            >
                              {LEAD_SERVICE_OPTIONS.map((svc) => (
                                <option key={svc.value} value={svc.value}>
                                  {svc.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="crm-field">
                            <label
                              className="crm-label"
                              htmlFor="conv-priority"
                            >
                              Priority
                            </label>
                            <select
                              id="conv-priority"
                              className="crm-select"
                              value={convertForm.priority}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  priority: e.target.value,
                                }))
                              }
                            >
                              <option value="hot">Hot</option>
                              <option value="warm">Warm</option>
                              <option value="normal">Normal</option>
                            </select>
                          </div>

                          <div className="crm-field">
                            <label className="crm-label" htmlFor="conv-owner">
                              Assign Owner
                            </label>
                            <select
                              id="conv-owner"
                              className="crm-select"
                              value={convertForm.owner}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  owner: e.target.value,
                                }))
                              }
                            >
                              <option value="">Unassigned</option>
                              {owners.map((ownerName) => (
                                <option key={ownerName} value={ownerName}>
                                  {ownerName}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="crm-field crm-form-full">
                            <label className="crm-label" htmlFor="conv-brief">
                              Scoped Brief (Transcript summary appended
                              automatically if left concise)
                            </label>
                            <textarea
                              id="conv-brief"
                              rows={2}
                              className="crm-textarea"
                              value={convertForm.brief}
                              onChange={(e) =>
                                setConvertForm((f) => ({
                                  ...f,
                                  brief: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "8px",
                          }}
                        >
                          <button
                            type="button"
                            className="crm-btn crm-btn-sm"
                            onClick={() => setShowConvertForm(false)}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="crm-btn crm-btn-sm crm-btn-primary"
                            disabled={converting || readOnly}
                          >
                            {converting
                              ? "Converting..."
                              : "Create Linked Lead"}
                          </button>
                        </div>
                      </form>
                    ) : null}
                  </div>

                  {/* Full Message Thread */}
                  <div className="crm-thread">
                    {activeMessages.length === 0 ? (
                      <div className="crm-empty-state">
                        No messages recorded in this session yet.
                      </div>
                    ) : (
                      activeMessages.map((msg) => {
                        const isAssistant = msg.role === "assistant";
                        const latencyLabel = formatLatency(msg.latency_ms);
                        const tokens = Number(msg.approx_tokens || 0);
                        return (
                          <div
                            key={msg.id}
                            className={`crm-msg-row ${isAssistant ? "is-assistant" : "is-user"}`}
                          >
                            <div className="crm-msg-meta">
                              <strong>
                                {isAssistant ? "Probo" : "Visitor"}
                              </strong>
                              <span>{formatDateTime(msg.created_at)}</span>
                              {isAssistant && (latencyLabel || tokens > 0) ? (
                                <span
                                  className="crm-pill"
                                  style={{
                                    padding: "1px 7px",
                                    fontSize: "0.6875rem",
                                  }}
                                >
                                  {[
                                    latencyLabel,
                                    tokens > 0 ? `~${tokens} tok` : null,
                                  ]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </span>
                              ) : null}
                            </div>

                            <div className="crm-msg-bubble">
                              {msg.visible_content}
                            </div>

                            {msg.raw_tag ? (
                              <span
                                className="crm-raw-tag-pill"
                                title="Stripped Probo control tag"
                              >
                                {msg.raw_tag}
                              </span>
                            ) : null}
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              ) : null}
            </div>
          </Modal>
        )}
      </div>
    </section>
  );
}
