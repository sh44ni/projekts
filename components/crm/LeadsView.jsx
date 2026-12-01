'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { LEAD_SERVICE_OPTIONS } from '../../lib/probo-chat-knowledge';

const STAGE_OPTIONS = [
  { value: 'new', label: 'New', color: '#B9A6FF' },
  { value: 'contacted', label: 'Contacted', color: '#60A5FA' },
  { value: 'scoping', label: 'Scoping', color: '#FBBF24' },
  { value: 'proposal', label: 'Proposal', color: '#C084FC' },
  { value: 'won', label: 'Won', color: '#34D399' },
  { value: 'lost', label: 'Lost', color: '#F87171' },
];

const SOURCE_META = {
  contact_form: { label: 'Form', pillClass: 'crm-pill' },
  probo_chat_card: { label: 'AI Card', pillClass: 'crm-pill crm-pill-violet' },
  probo_chat_inline: { label: 'AI In-Chat', pillClass: 'crm-pill crm-pill-violet' },
  manual: { label: 'Manual', pillClass: 'crm-pill crm-pill-sky' },
};

const PRIORITY_META = {
  hot: { label: 'Hot', pillClass: 'crm-pill crm-pill-coral' },
  warm: { label: 'Warm', pillClass: 'crm-pill crm-pill-amber' },
  normal: { label: 'Normal', pillClass: 'crm-pill' },
};

const TEAM_OWNERS = [
  'Zeeshan Khan',
  'Christian Lavalle',
  'Umar Farooq',
  'Bilal Ahmed',
];

const SERVICE_LABEL_MAP = new Map(
  LEAD_SERVICE_OPTIONS.map((opt) => [opt.value, opt.label])
);

function formatServiceLabel(slug) {
  if (!slug) return 'Combined roadmap / Other';
  return SERVICE_LABEL_MAP.get(slug) || slug;
}

function formatMoney(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return '—';
  return `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

function formatRelativeTime(iso) {
  if (!iso) return '—';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '—';
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days}d ago`;
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatDateTime(iso) {
  if (!iso) return '—';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '—';
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function cleanWaDigits(phone) {
  if (typeof phone !== 'string') return '';
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 ? digits : '';
}

const EMPTY_NEW_LEAD = {
  name: '',
  email: '',
  phone: '',
  company: '',
  serviceSlug: 'custom-software-development',
  status: 'new',
  priority: 'warm',
  owner: '',
  estimatedValue: '',
  brief: '',
  notes: '',
};

export default function LeadsView({
  refreshTick = 0,
  focusLeadId = null,
  onClearFocusLead,
  onOpenChatSession,
  onCountsChange,
  onUnauthorized,
}) {
  const [viewMode, setViewMode] = useState('table');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');

  const [leads, setLeads] = useState([]);
  const [countsByStatus, setCountsByStatus] = useState({
    new: 0,
    contacted: 0,
    scoping: 0,
    proposal: 0,
    won: 0,
    lost: 0,
    all: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Slide-over Lead Dossier Drawer state
  const [drawerLeadId, setDrawerLeadId] = useState(null);
  const [drawerData, setDrawerData] = useState(null);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [drawerError, setDrawerError] = useState('');
  const [drawerForm, setDrawerForm] = useState(null);
  const [savingDrawer, setSavingDrawer] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // + New Lead Modal state
  const [showNewModal, setShowNewModal] = useState(false);
  const [newForm, setNewForm] = useState(EMPTY_NEW_LEAD);
  const [creatingLead, setCreatingLead] = useState(false);
  const [newLeadError, setNewLeadError] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 220);
    return () => window.clearTimeout(id);
  }, [searchInput]);

  const buildFilterQuery = useCallback(
    (includeStatus = true) => {
      const params = new URLSearchParams();
      if (includeStatus && stageFilter !== 'all') params.set('status', stageFilter);
      if (sourceFilter !== 'all') params.set('source', sourceFilter);
      if (serviceFilter !== 'all') params.set('service', serviceFilter);
      if (ownerFilter !== 'all' && ownerFilter !== 'unassigned') {
        params.set('owner', ownerFilter);
      }
      if (debouncedSearch) params.set('search', debouncedSearch);
      params.set('limit', '250');
      return params;
    },
    [stageFilter, sourceFilter, serviceFilter, ownerFilter, debouncedSearch]
  );

  const loadLeads = useCallback(
    async (signal) => {
      setLoading(true);
      setError('');
      try {
        const params = buildFilterQuery(true);
        const res = await fetch(`/api/crm/leads?${params.toString()}`, {
          cache: 'no-store',
          signal,
        });
        if (res.status === 401) {
          onUnauthorized?.();
          return;
        }
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || 'Failed to load leads pipeline.');
        }

        const rawItems = Array.isArray(data.items) ? data.items : [];
        const filteredItems =
          ownerFilter === 'unassigned'
            ? rawItems.filter((item) => !item.owner || !item.owner.trim())
            : rawItems;

        setLeads(filteredItems);
        if (data.countsByStatus) {
          setCountsByStatus(data.countsByStatus);
          if (
            stageFilter === 'all' &&
            sourceFilter === 'all' &&
            serviceFilter === 'all' &&
            ownerFilter === 'all' &&
            !debouncedSearch
          ) {
            onCountsChange?.(data.countsByStatus);
          }
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setError(err?.message || 'Unable to load leads.');
      } finally {
        setLoading(false);
      }
    },
    [
      buildFilterQuery,
      ownerFilter,
      stageFilter,
      sourceFilter,
      serviceFilter,
      debouncedSearch,
      onCountsChange,
      onUnauthorized,
    ]
  );

  useEffect(() => {
    const ctrl = new AbortController();
    loadLeads(ctrl.signal);
    return () => ctrl.abort();
  }, [loadLeads, refreshTick]);

  const populateDrawerForm = useCallback((leadObj) => {
    if (!leadObj) return;
    setDrawerForm({
      status: leadObj.status || 'new',
      priority: leadObj.priority || 'warm',
      owner: leadObj.owner || '',
      estimated_value:
        leadObj.estimated_value !== null && leadObj.estimated_value !== undefined
          ? String(leadObj.estimated_value)
          : '',
      name: leadObj.name || '',
      email: leadObj.email || '',
      phone: leadObj.phone || '',
      company: leadObj.company || '',
      service_slug: leadObj.service_slug || 'other',
      brief: leadObj.brief || '',
      notes: leadObj.notes || '',
    });
  }, []);

  const openLeadDrawer = useCallback(
    async (leadId) => {
      if (!leadId) return;
      const numericId = Number(leadId);
      setDrawerLeadId(numericId);
      setDrawerError('');
      setSaveNotice('');
      setConfirmDelete(false);

      const preview = leads.find((l) => Number(l.id) === numericId) || null;
      if (preview) {
        setDrawerData(preview);
        populateDrawerForm(preview);
      } else {
        setDrawerData(null);
        setDrawerForm(null);
      }

      setDrawerLoading(true);
      try {
        const res = await fetch(`/api/crm/leads/${numericId}`, { cache: 'no-store' });
        if (res.status === 401) {
          onUnauthorized?.();
          return;
        }
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok || !data.lead) {
          throw new Error(data?.error || 'Lead dossier could not be loaded.');
        }
        setDrawerData(data.lead);
        populateDrawerForm(data.lead);
      } catch (err) {
        setDrawerError(err?.message || 'Failed to load full lead dossier.');
      } finally {
        setDrawerLoading(false);
      }
    },
    [leads, populateDrawerForm, onUnauthorized]
  );

  useEffect(() => {
    if (focusLeadId) {
      openLeadDrawer(focusLeadId);
      onClearFocusLead?.();
    }
  }, [focusLeadId, openLeadDrawer, onClearFocusLead]);

  useEffect(() => {
    if (!drawerLeadId && !showNewModal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showNewModal) {
          setShowNewModal(false);
        } else if (drawerLeadId) {
          setDrawerLeadId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerLeadId, showNewModal]);

  const refreshGlobalLeadCounts = useCallback(async () => {
    try {
      const res = await fetch('/api/crm/leads?limit=1', { cache: 'no-store' });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.countsByStatus) {
        onCountsChange?.(data.countsByStatus);
      }
    } catch {
      // Ignore background badge count error
    }
  }, [onCountsChange]);

  const handleInlineStageChange = async (leadId, nextStatus) => {
    const prevLeads = leads;
    setLeads((curr) =>
      curr.map((item) => (item.id === leadId ? { ...item, status: nextStatus } : item))
    );
    if (drawerLeadId === leadId && drawerForm) {
      setDrawerForm((f) => ({ ...f, status: nextStatus }));
    }

    try {
      const res = await fetch(`/api/crm/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Update failed');
      }
      loadLeads();
      refreshGlobalLeadCounts();
    } catch {
      setLeads(prevLeads);
    }
  };

  const handleSaveDrawer = async (e) => {
    e.preventDefault();
    if (!drawerLeadId || !drawerForm) return;
    setSavingDrawer(true);
    setDrawerError('');
    setSaveNotice('');

    try {
      const payload = {
        ...drawerForm,
        estimated_value:
          drawerForm.estimated_value === '' ? null : Number(drawerForm.estimated_value),
      };
      const res = await fetch(`/api/crm/leads/${drawerLeadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok || !data.lead) {
        throw new Error(data?.error || 'Unable to save changes.');
      }
      setDrawerData(data.lead);
      populateDrawerForm(data.lead);
      setSaveNotice('Saved lead dossier.');
      loadLeads();
      refreshGlobalLeadCounts();
    } catch (err) {
      setDrawerError(err?.message || 'Error saving lead.');
    } finally {
      setSavingDrawer(false);
    }
  };

  const handleDeleteLead = async () => {
    if (!drawerLeadId) return;
    setDeleting(true);
    setDrawerError('');
    try {
      const res = await fetch(`/api/crm/leads/${drawerLeadId}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Unable to delete lead.');
      }
      setDrawerLeadId(null);
      setDrawerData(null);
      setConfirmDelete(false);
      loadLeads();
      refreshGlobalLeadCounts();
    } catch (err) {
      setDrawerError(err?.message || 'Failed to delete lead.');
    } finally {
      setDeleting(false);
    }
  };

  const handleCreateLead = async (e) => {
    e.preventDefault();
    if (!newForm.name.trim() && !newForm.email.trim() && !newForm.phone.trim()) {
      setNewLeadError('Provide at least a name, email, or phone number.');
      return;
    }

    setCreatingLead(true);
    setNewLeadError('');
    try {
      const payload = {
        ...newForm,
        estimatedValue:
          newForm.estimatedValue === '' ? null : Number(newForm.estimatedValue),
      };
      const res = await fetch('/api/crm/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not create lead.');
      }
      setShowNewModal(false);
      setNewForm(EMPTY_NEW_LEAD);
      loadLeads();
      refreshGlobalLeadCounts();
      if (data.lead?.id) {
        openLeadDrawer(data.lead.id);
      }
    } catch (err) {
      setNewLeadError(err?.message || 'Failed to create manual lead.');
    } finally {
      setCreatingLead(false);
    }
  };

  const handleExportCsv = () => {
    const params = buildFilterQuery(true);
    params.delete('limit');
    const qs = params.toString();
    const url = qs ? `/api/crm/leads/export?${qs}` : '/api/crm/leads/export';
    window.location.assign(url);
  };

  const kanbanColumns = useMemo(() => {
    return STAGE_OPTIONS.map((stage) => {
      const items = leads.filter((l) => l.status === stage.value);
      const totalVal = items.reduce(
        (sum, item) => sum + (Number.isFinite(Number(item.estimated_value)) ? Number(item.estimated_value) : 0),
        0
      );
      return {
        ...stage,
        items,
        totalVal,
      };
    });
  }, [leads]);

  const activeEmail = drawerForm?.email?.trim() || drawerData?.email || '';
  const activePhone = drawerForm?.phone?.trim() || drawerData?.phone || '';
  const waDigits = cleanWaDigits(activePhone);
  const linkedChatId = drawerData?.chat_session_id || drawerData?.chatSession?.id || '';
  const chatMessages = Array.isArray(drawerData?.chatMessages) ? drawerData.chatMessages : [];
  const sessionEvents = Array.isArray(drawerData?.sessionEvents) ? drawerData.sessionEvents : [];
  const analyticsSession = drawerData?.analyticsSession || null;

  return (
    <section className="crm-leads-wrap" data-crm-leads="" aria-label="Leads pipeline">
      {/* Toolbar Card */}
      <div className="crm-toolbar-card">
        <div className="crm-toolbar-top">
          <div className="crm-search-box">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.5" />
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
              aria-label="Search leads"
              placeholder="Search name, email, phone, company, brief..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>

          <div className="crm-toolbar-actions">
            <div className="crm-view-toggle" role="group" aria-label="Pipeline display layout">
              <button
                type="button"
                className={`crm-view-btn ${viewMode === 'table' ? 'is-active' : ''}`.trim()}
                aria-pressed={viewMode === 'table'}
                onClick={() => setViewMode('table')}
              >
                Table
              </button>
              <button
                type="button"
                className={`crm-view-btn ${viewMode === 'kanban' ? 'is-active' : ''}`.trim()}
                aria-pressed={viewMode === 'kanban'}
                onClick={() => setViewMode('kanban')}
              >
                Kanban
              </button>
            </div>

            <button
              type="button"
              className="crm-btn"
              onClick={handleExportCsv}
            >
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              className="crm-btn crm-btn-primary"
              onClick={() => {
                setNewLeadError('');
                setShowNewModal(true);
              }}
            >
              <span>+ New Lead</span>
            </button>
          </div>
        </div>

        {/* Stage Strip */}
        <div className="crm-stage-strip" role="group" aria-label="Filter by deal stage">
          <button
            type="button"
            className={`crm-stage-pill ${stageFilter === 'all' ? 'is-active' : ''}`.trim()}
            onClick={() => setStageFilter('all')}
          >
            <span>All</span>
            <span className="crm-tabular crm-muted">{countsByStatus.all || 0}</span>
          </button>
          {STAGE_OPTIONS.map((st) => (
            <button
              key={st.value}
              type="button"
              className={`crm-stage-pill ${stageFilter === st.value ? 'is-active' : ''}`.trim()}
              onClick={() => setStageFilter(st.value)}
            >
              <span
                className="crm-stage-dot"
                style={{ backgroundColor: st.color }}
                aria-hidden="true"
              />
              <span>{st.label}</span>
              <span className="crm-tabular crm-muted">
                {countsByStatus[st.value] || 0}
              </span>
            </button>
          ))}
        </div>

        {/* 4-Dropdown Filter Grid */}
        <div className="crm-filters-row">
          <select
            aria-label="Stage filter"
            className="crm-select"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
          >
            <option value="all">Stage: All</option>
            {STAGE_OPTIONS.map((st) => (
              <option key={st.value} value={st.value}>
                Stage: {st.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Source filter"
            className="crm-select"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
          >
            <option value="all">Source: All</option>
            <option value="contact_form">Source: Form</option>
            <option value="probo_chat_card">Source: AI Card</option>
            <option value="probo_chat_inline">Source: AI In-Chat</option>
            <option value="manual">Source: Manual</option>
          </select>

          <select
            aria-label="Service filter"
            className="crm-select"
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
          >
            <option value="all">Service: All</option>
            {LEAD_SERVICE_OPTIONS.map((svc) => (
              <option key={svc.value} value={svc.value}>
                {svc.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Owner filter"
            className="crm-select"
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
          >
            <option value="all">Owner: All</option>
            {TEAM_OWNERS.map((ownerName) => (
              <option key={ownerName} value={ownerName}>
                {ownerName}
              </option>
            ))}
            <option value="unassigned">Unassigned</option>
          </select>
        </div>
      </div>

      {error ? (
        <div className="crm-error-box" role="alert">
          {error}
        </div>
      ) : null}

      {/* Table View */}
      {viewMode === 'table' ? (
        <div className="crm-card" style={{ padding: 0, overflow: 'hidden' }}>
          {loading && leads.length === 0 ? (
            <div className="crm-empty-state">
              <p className="crm-empty-title">Loading leads pipeline...</p>
            </div>
          ) : leads.length === 0 ? (
            <div className="crm-empty-state">
              <p className="crm-empty-title">No matching leads found</p>
              <span>
                Inbound contact submissions, Probo AI scope captures, and manual deals appear here.
              </span>
            </div>
          ) : (
            <div className="crm-table-wrap">
              <table className="crm-table crm-leads-table">
                <thead>
                  <tr>
                    <th scope="col">Lead / Company</th>
                    <th scope="col">Stage</th>
                    <th scope="col">Priority</th>
                    <th scope="col">Source</th>
                    <th scope="col">Service</th>
                    <th scope="col">Owner</th>
                    <th scope="col" className="is-num">
                      Est. Value
                    </th>
                    <th scope="col" className="is-num">
                      Created
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => {
                    const srcMeta = SOURCE_META[lead.source] || SOURCE_META.contact_form;
                    const prioMeta = PRIORITY_META[lead.priority] || PRIORITY_META.warm;
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => openLeadDrawer(lead.id)}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openLeadDrawer(lead.id);
                          }
                        }}
                      >
                        <td>
                          <div className="crm-lead-primary">
                            <span className="crm-lead-name">
                              {lead.name || lead.email || lead.phone || `Lead #${lead.id}`}
                            </span>
                            <span className="crm-lead-meta">
                              {[lead.company, lead.email, lead.phone]
                                .filter(Boolean)
                                .join(' · ') || 'No contact details'}
                            </span>
                          </div>
                        </td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <select
                            aria-label={`Stage for ${lead.name || `Lead #${lead.id}`}`}
                            className="crm-status-select"
                            value={lead.status || 'new'}
                            onChange={(e) => handleInlineStageChange(lead.id, e.target.value)}
                          >
                            {STAGE_OPTIONS.map((st) => (
                              <option key={st.value} value={st.value}>
                                {st.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <span className={prioMeta.pillClass}>{prioMeta.label}</span>
                        </td>
                        <td>
                          <span className={srcMeta.pillClass}>{srcMeta.label}</span>
                        </td>
                        <td>
                          <span className="crm-pill">
                            {formatServiceLabel(lead.service_slug)}
                          </span>
                        </td>
                        <td>
                          {lead.owner ? (
                            <span className="crm-pill crm-pill-violet">{lead.owner}</span>
                          ) : (
                            <span className="crm-muted">Unassigned</span>
                          )}
                        </td>
                        <td className="is-num crm-tabular">
                          {formatMoney(lead.estimated_value)}
                        </td>
                        <td className="is-num crm-tabular crm-muted" title={formatDateTime(lead.created_at)}>
                          {formatRelativeTime(lead.created_at)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        /* Kanban View */
        <div className="crm-kanban-board" role="region" aria-label="Kanban pipeline stages">
          {kanbanColumns.map((col) => (
            <div key={col.value} className="crm-kanban-col">
              <div className="crm-kanban-head">
                <span className="crm-kanban-title">
                  <span
                    className="crm-stage-dot"
                    style={{ backgroundColor: col.color }}
                    aria-hidden="true"
                  />
                  <span>{col.label}</span>
                  <span className="crm-pill">{col.items.length}</span>
                </span>
                {col.totalVal > 0 ? (
                  <span className="crm-tabular crm-muted" style={{ fontSize: '0.75rem' }}>
                    {formatMoney(col.totalVal)}
                  </span>
                ) : null}
              </div>

              <div className="crm-kanban-cards">
                {col.items.map((lead) => {
                  const srcMeta = SOURCE_META[lead.source] || SOURCE_META.contact_form;
                  const prioMeta = PRIORITY_META[lead.priority] || PRIORITY_META.warm;
                  return (
                    <article
                      key={lead.id}
                      className="crm-deal-card"
                      onClick={() => openLeadDrawer(lead.id)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openLeadDrawer(lead.id);
                        }
                      }}
                    >
                      <div className="crm-deal-top">
                        <div>
                          <div className="crm-lead-name">
                            {lead.name || lead.email || `Lead #${lead.id}`}
                          </div>
                          {lead.company ? (
                            <div className="crm-lead-meta">{lead.company}</div>
                          ) : null}
                        </div>
                        <span className={prioMeta.pillClass}>{prioMeta.label}</span>
                      </div>

                      <div className="crm-deal-badges">
                        <span className={srcMeta.pillClass}>{srcMeta.label}</span>
                        <span className="crm-pill">
                          {formatServiceLabel(lead.service_slug)}
                        </span>
                      </div>

                      {lead.brief ? <p className="crm-deal-brief">{lead.brief}</p> : null}

                      <div
                        onClick={(e) => e.stopPropagation()}
                        style={{ marginTop: '2px' }}
                      >
                        <select
                          aria-label={`Move ${lead.name || `Lead #${lead.id}`} to stage`}
                          className="crm-status-select"
                          style={{ width: '100%' }}
                          value={lead.status || 'new'}
                          onChange={(e) => handleInlineStageChange(lead.id, e.target.value)}
                        >
                          {STAGE_OPTIONS.map((st) => (
                            <option key={st.value} value={st.value}>
                              Stage: {st.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="crm-deal-foot">
                        <span>{lead.owner || 'Unassigned'}</span>
                        <span className="crm-tabular">
                          {lead.estimated_value ? `${formatMoney(lead.estimated_value)} · ` : ''}
                          {formatRelativeTime(lead.created_at)}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-Over Lead Dossier Drawer */}
      {drawerLeadId ? (
        <div
          className="crm-overlay-backdrop"
          onClick={() => setDrawerLeadId(null)}
        >
          <aside
            className="crm-drawer"
            data-crm-lead-drawer=""
            role="dialog"
            aria-modal="true"
            aria-labelledby="crm-dossier-heading"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="crm-drawer-header">
              <div>
                <h2 id="crm-dossier-heading" className="crm-drawer-title">
                  {drawerData?.name || drawerData?.email || `Lead #${drawerLeadId}`}
                </h2>
                <p className="crm-drawer-sub crm-tabular">
                  Lead #{drawerLeadId} · Created {formatDateTime(drawerData?.created_at)}
                </p>
              </div>
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={() => setDrawerLeadId(null)}
              >
                Close
              </button>
            </div>

            <div className="crm-drawer-body">
              {/* Direct Contact Actions */}
              {activeEmail || activePhone || linkedChatId ? (
                <div className="crm-drawer-actions-bar">
                  {activeEmail ? (
                    <a className="crm-btn crm-btn-sm crm-btn-violet" href={`mailto:${activeEmail}`}>
                      Email {activeEmail}
                    </a>
                  ) : null}
                  {activePhone ? (
                    <a className="crm-btn crm-btn-sm" href={`tel:${activePhone}`}>
                      Call {activePhone}
                    </a>
                  ) : null}
                  {waDigits ? (
                    <a
                      className="crm-btn crm-btn-sm crm-btn-emerald"
                      href={`https://wa.me/${waDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  ) : null}
                  {linkedChatId && onOpenChatSession ? (
                    <button
                      type="button"
                      className="crm-btn crm-btn-sm crm-btn-violet"
                      onClick={() => {
                        setDrawerLeadId(null);
                        onOpenChatSession(linkedChatId);
                      }}
                    >
                      Open in AI Chat Inbox
                    </button>
                  ) : null}
                </div>
              ) : null}

              {drawerError ? (
                <div className="crm-error-box" role="alert">
                  {drawerError}
                </div>
              ) : null}

              {saveNotice ? (
                <div className="crm-ok-box" role="status">
                  {saveNotice}
                </div>
              ) : null}

              {/* Editable Dossier Form */}
              {drawerForm ? (
                <form
                  id="crm-dossier-form"
                  className="crm-dossier-section"
                  onSubmit={handleSaveDrawer}
                >
                  <h3 className="crm-section-heading">Deal Stage &amp; Contact Profile</h3>

                  <div className="crm-form-grid">
                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-status">
                        Pipeline Stage
                      </label>
                      <select
                        id="dossier-status"
                        className="crm-select"
                        value={drawerForm.status}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, status: e.target.value }))
                        }
                      >
                        {STAGE_OPTIONS.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-priority">
                        Priority
                      </label>
                      <select
                        id="dossier-priority"
                        className="crm-select"
                        value={drawerForm.priority}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, priority: e.target.value }))
                        }
                      >
                        <option value="hot">Hot</option>
                        <option value="warm">Warm</option>
                        <option value="normal">Normal</option>
                      </select>
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-owner">
                        Deal Owner
                      </label>
                      <select
                        id="dossier-owner"
                        className="crm-select"
                        value={drawerForm.owner}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, owner: e.target.value }))
                        }
                      >
                        <option value="">Unassigned</option>
                        {TEAM_OWNERS.map((ownerName) => (
                          <option key={ownerName} value={ownerName}>
                            {ownerName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-value">
                        Estimated Value (USD)
                      </label>
                      <input
                        id="dossier-value"
                        type="number"
                        min="0"
                        step="100"
                        className="crm-input crm-tabular"
                        placeholder="e.g. 18000"
                        value={drawerForm.estimated_value}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, estimated_value: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-name">
                        Contact Name
                      </label>
                      <input
                        id="dossier-name"
                        type="text"
                        className="crm-input"
                        value={drawerForm.name}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, name: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-company">
                        Company
                      </label>
                      <input
                        id="dossier-company"
                        type="text"
                        className="crm-input"
                        value={drawerForm.company}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, company: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-email">
                        Email
                      </label>
                      <input
                        id="dossier-email"
                        type="email"
                        className="crm-input"
                        value={drawerForm.email}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, email: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field">
                      <label className="crm-label" htmlFor="dossier-phone">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="dossier-phone"
                        type="tel"
                        className="crm-input"
                        value={drawerForm.phone}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, phone: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field crm-form-full">
                      <label className="crm-label" htmlFor="dossier-service">
                        Service Line
                      </label>
                      <select
                        id="dossier-service"
                        className="crm-select"
                        value={drawerForm.service_slug}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, service_slug: e.target.value }))
                        }
                      >
                        {LEAD_SERVICE_OPTIONS.map((svc) => (
                          <option key={svc.value} value={svc.value}>
                            {svc.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="crm-field crm-form-full">
                      <label className="crm-label" htmlFor="dossier-brief">
                        Project Brief &amp; Scoped Requirements
                      </label>
                      <textarea
                        id="dossier-brief"
                        rows={4}
                        className="crm-textarea"
                        value={drawerForm.brief}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, brief: e.target.value }))
                        }
                      />
                    </div>

                    <div className="crm-field crm-form-full">
                      <label className="crm-label" htmlFor="dossier-notes">
                        Internal Operator Notes
                      </label>
                      <textarea
                        id="dossier-notes"
                        rows={3}
                        className="crm-textarea"
                        placeholder="Discovery call takeaways, architecture notes, next milestone..."
                        value={drawerForm.notes}
                        onChange={(e) =>
                          setDrawerForm((f) => ({ ...f, notes: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                </form>
              ) : drawerLoading ? (
                <div className="crm-empty-state">Loading dossier...</div>
              ) : null}

              {/* Attribution & Visitor Journey Card */}
              <div className="crm-dossier-section">
                <h3 className="crm-section-heading">Attribution &amp; Session Journey</h3>

                <div className="crm-attr-grid">
                  <div className="crm-attr-item">
                    <span className="crm-attr-label">Entry / Conversion Route</span>
                    <span className="crm-attr-val">
                      {analyticsSession?.entry_path || drawerData?.page_path || '/'}
                      {drawerData?.page_path &&
                      analyticsSession?.entry_path &&
                      drawerData.page_path !== analyticsSession.entry_path
                        ? ` → ${drawerData.page_path}`
                        : ''}
                    </span>
                  </div>

                  <div className="crm-attr-item">
                    <span className="crm-attr-label">Acquisition Channel</span>
                    <span className="crm-attr-val">
                      {drawerData?.channel || analyticsSession?.channel || 'Direct'}
                    </span>
                  </div>

                  <div className="crm-attr-item">
                    <span className="crm-attr-label">UTM Source / Medium / Campaign</span>
                    <span className="crm-attr-val">
                      {[
                        drawerData?.utm_source || analyticsSession?.utm_source,
                        drawerData?.utm_medium || analyticsSession?.utm_medium,
                        drawerData?.utm_campaign || analyticsSession?.utm_campaign,
                      ]
                        .filter(Boolean)
                        .join(' / ') || 'None (Organic / Direct)'}
                    </span>
                  </div>

                  <div className="crm-attr-item">
                    <span className="crm-attr-label">Device, Tier &amp; Country</span>
                    <span className="crm-attr-val">
                      {[
                        drawerData?.device_type || analyticsSession?.device_type || 'desktop',
                        `${drawerData?.device_tier || analyticsSession?.device_tier || 'high'} tier`,
                        drawerData?.country || analyticsSession?.country || 'Unknown region',
                      ].join(' · ')}
                    </span>
                  </div>
                </div>

                {sessionEvents.length > 0 ? (
                  <div>
                    <div
                      className="crm-muted"
                      style={{ fontSize: '0.78125rem', marginBottom: '8px' }}
                    >
                      Recorded Session Timeline ({sessionEvents.length} events)
                    </div>
                    <div className="crm-timeline">
                      {sessionEvents.map((ev) => (
                        <div key={ev.id} className="crm-timeline-row">
                          <span>
                            <strong>{ev.event_type}</strong> on <code>{ev.path}</code>
                            {ev.scroll_pct > 0 ? ` · ${ev.scroll_pct}% scroll` : ''}
                          </span>
                          <span className="crm-tabular crm-muted">
                            {formatDateTime(ev.created_at)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Linked AI Chat Transcript Section */}
              {chatMessages.length > 0 ? (
                <div className="crm-dossier-section">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                    }}
                  >
                    <h3 className="crm-section-heading">
                      Linked Probo AI Transcript ({chatMessages.length} messages)
                    </h3>
                    {linkedChatId && onOpenChatSession ? (
                      <button
                        type="button"
                        className="crm-btn crm-btn-sm crm-btn-violet"
                        onClick={() => {
                          setDrawerLeadId(null);
                          onOpenChatSession(linkedChatId);
                        }}
                      >
                        Open in AI Chat Inbox
                      </button>
                    ) : null}
                  </div>

                  <div
                    className="crm-thread"
                    style={{ padding: '6px 0 0', maxHeight: '360px' }}
                  >
                    {chatMessages.map((msg) => {
                      const isAssistant = msg.role === 'assistant';
                      return (
                        <div
                          key={msg.id}
                          className={`crm-msg-row ${isAssistant ? 'is-assistant' : 'is-user'}`}
                        >
                          <div className="crm-msg-meta">
                            <span>{isAssistant ? 'Probo AI' : 'Visitor'}</span>
                            <span>·</span>
                            <span>{formatDateTime(msg.created_at)}</span>
                          </div>
                          <div className="crm-msg-bubble">{msg.visible_content}</div>
                          {msg.raw_tag ? (
                            <span className="crm-raw-tag-pill">{msg.raw_tag}</span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="crm-drawer-footer">
              <div>
                {!confirmDelete ? (
                  <button
                    type="button"
                    className="crm-btn crm-btn-sm crm-btn-danger"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete Lead
                  </button>
                ) : (
                  <div style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="crm-btn crm-btn-sm crm-btn-danger"
                      disabled={deleting}
                      onClick={handleDeleteLead}
                    >
                      {deleting ? 'Deleting...' : 'Confirm Delete'}
                    </button>
                    <button
                      type="button"
                      className="crm-btn crm-btn-sm"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: 'inline-flex', gap: '8px' }}>
                <button
                  type="button"
                  className="crm-btn"
                  onClick={() => setDrawerLeadId(null)}
                >
                  Close
                </button>
                <button
                  type="submit"
                  form="crm-dossier-form"
                  className="crm-btn crm-btn-primary"
                  disabled={savingDrawer || !drawerForm}
                >
                  {savingDrawer ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {/* + New Lead Modal */}
      {showNewModal ? (
        <div
          className="crm-modal-backdrop"
          onClick={() => setShowNewModal(false)}
        >
          <div
            className="crm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crm-new-lead-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="crm-drawer-header">
              <div>
                <h2 id="crm-new-lead-title" className="crm-drawer-title">
                  Create Manual Lead
                </h2>
                <p className="crm-drawer-sub">
                  Log a direct referral, executive intro, or outbound deal into the pipeline.
                </p>
              </div>
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={() => setShowNewModal(false)}
              >
                Close
              </button>
            </div>

            <form
              id="crm-create-lead-form"
              className="crm-drawer-body"
              onSubmit={handleCreateLead}
            >
              {newLeadError ? (
                <div className="crm-error-box" role="alert">
                  {newLeadError}
                </div>
              ) : null}

              <div className="crm-form-grid">
                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-name">
                    Contact Name
                  </label>
                  <input
                    id="new-lead-name"
                    type="text"
                    autoFocus
                    className="crm-input"
                    placeholder="Alex Rivera"
                    value={newForm.name}
                    onChange={(e) => setNewForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-company">
                    Company
                  </label>
                  <input
                    id="new-lead-company"
                    type="text"
                    className="crm-input"
                    placeholder="Acme Corp"
                    value={newForm.company}
                    onChange={(e) => setNewForm((f) => ({ ...f, company: e.target.value }))}
                  />
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-email">
                    Email
                  </label>
                  <input
                    id="new-lead-email"
                    type="email"
                    className="crm-input"
                    placeholder="alex@company.com"
                    value={newForm.email}
                    onChange={(e) => setNewForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-phone">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="new-lead-phone"
                    type="tel"
                    className="crm-input"
                    placeholder="+1 555 234 5678"
                    value={newForm.phone}
                    onChange={(e) => setNewForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>

                <div className="crm-field crm-form-full">
                  <label className="crm-label" htmlFor="new-lead-service">
                    Service Line
                  </label>
                  <select
                    id="new-lead-service"
                    className="crm-select"
                    value={newForm.serviceSlug}
                    onChange={(e) =>
                      setNewForm((f) => ({ ...f, serviceSlug: e.target.value }))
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
                  <label className="crm-label" htmlFor="new-lead-status">
                    Initial Stage
                  </label>
                  <select
                    id="new-lead-status"
                    className="crm-select"
                    value={newForm.status}
                    onChange={(e) => setNewForm((f) => ({ ...f, status: e.target.value }))}
                  >
                    {STAGE_OPTIONS.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-priority">
                    Priority
                  </label>
                  <select
                    id="new-lead-priority"
                    className="crm-select"
                    value={newForm.priority}
                    onChange={(e) => setNewForm((f) => ({ ...f, priority: e.target.value }))}
                  >
                    <option value="hot">Hot</option>
                    <option value="warm">Warm</option>
                    <option value="normal">Normal</option>
                  </select>
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-owner">
                    Assign Owner
                  </label>
                  <select
                    id="new-lead-owner"
                    className="crm-select"
                    value={newForm.owner}
                    onChange={(e) => setNewForm((f) => ({ ...f, owner: e.target.value }))}
                  >
                    <option value="">Unassigned</option>
                    {TEAM_OWNERS.map((ownerName) => (
                      <option key={ownerName} value={ownerName}>
                        {ownerName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="crm-field">
                  <label className="crm-label" htmlFor="new-lead-value">
                    Estimated Value (USD)
                  </label>
                  <input
                    id="new-lead-value"
                    type="number"
                    min="0"
                    step="100"
                    className="crm-input crm-tabular"
                    placeholder="e.g. 25000"
                    value={newForm.estimatedValue}
                    onChange={(e) =>
                      setNewForm((f) => ({ ...f, estimatedValue: e.target.value }))
                    }
                  />
                </div>

                <div className="crm-field crm-form-full">
                  <label className="crm-label" htmlFor="new-lead-brief">
                    Project Scope / Brief
                  </label>
                  <textarea
                    id="new-lead-brief"
                    rows={3}
                    className="crm-textarea"
                    placeholder="Core workflow, target launch window, or growth goals..."
                    value={newForm.brief}
                    onChange={(e) => setNewForm((f) => ({ ...f, brief: e.target.value }))}
                  />
                </div>
              </div>
            </form>

            <div className="crm-drawer-footer">
              <span className="crm-muted" style={{ fontSize: '0.78125rem' }}>
                Source tagged as Manual
              </span>
              <div style={{ display: 'inline-flex', gap: '8px' }}>
                <button
                  type="button"
                  className="crm-btn"
                  onClick={() => setShowNewModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="crm-create-lead-form"
                  className="crm-btn crm-btn-primary"
                  disabled={creatingLead}
                >
                  {creatingLead ? 'Creating...' : 'Create Lead'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
