'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import AnalyticsView from './AnalyticsView';
import LeadsView from './LeadsView';
import ChatsView from './ChatsView';

const PRESET_OPTIONS = [
  { id: '24h', label: 'Today vs Yesterday' },
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: '90d', label: '90D' },
  { id: 'mtd', label: 'MTD' },
  { id: 'custom', label: 'Custom' },
];

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function toDateInputString(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return d.toISOString().slice(0, 10);
}

function formatShortDate(iso, includeYear = false) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const d = new Date(ts);
  const base = `${SHORT_MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
  return includeYear ? `${base}, ${d.getUTCFullYear()}` : base;
}

function formatComparisonSubtitle(range) {
  if (!range?.from || !range?.to) return 'Loading active window...';
  const showYear =
    range.compare === 'prev_year' ||
    new Date(range.from).getUTCFullYear() !== new Date(range.compareFrom || range.from).getUTCFullYear();
  const curPart = `${formatShortDate(range.from, showYear)} – ${formatShortDate(range.to, showYear)}`;
  if (!range.compareFrom || !range.compareTo) return curPart;
  const prevPart = `${formatShortDate(range.compareFrom, showYear)} – ${formatShortDate(range.compareTo, showYear)}`;
  return `${curPart} vs ${prevPart}`;
}

function ProjektsMark() {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true" focusable="false">
      <polygon
        points="46,12 92,38.5 92,90 50,114.5 50,92.5 74,78.5 74,49.5 27,22.5"
        fill="#F4F4F8"
      />
      <polygon points="8,64 28.5,52 47,62.5 26.5,74.5 26.5,118 8,107.5" fill="#A9A9BC" />
    </svg>
  );
}

export default function CrmApp({ initialAuthed = false }) {
  const [authed, setAuthed] = useState(Boolean(initialAuthed));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('analytics');
  const [preset, setPreset] = useState('30d');
  const [compare, setCompare] = useState('prev_period');
  const [bucket, setBucket] = useState('auto');
  const [customFrom, setCustomFrom] = useState(() => toDateInputString(-13));
  const [customTo, setCustomTo] = useState(() => toDateInputString(0));

  const [overview, setOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(Boolean(initialAuthed));
  const [overviewError, setOverviewError] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);

  const [leadCounts, setLeadCounts] = useState({ new: 0, all: 0 });
  const [chatCounts, setChatCounts] = useState({ high_intent: 0, all: 0 });

  const [focusLeadId, setFocusLeadId] = useState(null);
  const [focusChatId, setFocusChatId] = useState(null);

  const handleUnauthorized = useCallback(() => {
    setAuthed(false);
    setOverview(null);
  }, []);

  const fetchOverview = useCallback(
    async (signal) => {
      if (!authed) return;
      setOverviewLoading(true);
      setOverviewError('');

      try {
        const params = new URLSearchParams();
        params.set('preset', preset);
        params.set('compare', compare);
        if (bucket && bucket !== 'auto') {
          params.set('bucket', bucket);
        }
        if (preset === 'custom') {
          if (customFrom) params.set('from', customFrom);
          if (customTo) params.set('to', customTo);
        }
        const tzOffsetMin = -new Date().getTimezoneOffset();
        params.set('tzOffsetMin', String(tzOffsetMin));

        const res = await fetch(`/api/crm/overview?${params.toString()}`, {
          method: 'GET',
          cache: 'no-store',
          signal,
        });

        if (res.status === 401) {
          handleUnauthorized();
          return;
        }

        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) {
          throw new Error(data?.error || 'Unable to load comparative analytics overview.');
        }

        setOverview(data);
        if (data.leadCounts) {
          setLeadCounts((prev) => ({ ...prev, ...data.leadCounts }));
        }
        if (data.chatCounts) {
          setChatCounts((prev) => ({ ...prev, ...data.chatCounts }));
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setOverviewError(err?.message || 'Network error while loading CRM overview.');
      } finally {
        setOverviewLoading(false);
      }
    },
    [authed, preset, compare, bucket, customFrom, customTo, handleUnauthorized]
  );

  useEffect(() => {
    if (!authed) return undefined;
    const ctrl = new AbortController();
    fetchOverview(ctrl.signal);
    return () => ctrl.abort();
  }, [authed, fetchOverview, refreshTick]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const trimmed = password.trim();
    if (!trimmed) {
      setLoginError('Enter your admin password to unlock the workspace.');
      return;
    }

    setLoginBusy(true);
    setLoginError('');

    try {
      const res = await fetch('/api/crm/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 429) {
        setLoginError(
          data?.error || 'Too many failed login attempts. Wait 15 minutes before trying again.'
        );
        setLoginBusy(false);
        return;
      }

      if (res.status === 401 || !res.ok || !data?.ok) {
        setLoginError(
          data?.error || 'Invalid password. Verify your admin credentials and try again.'
        );
        setLoginBusy(false);
        return;
      }

      setPassword('');
      setShowPassword(false);
      setLoginBusy(false);
      setAuthed(true);
    } catch {
      setLoginError('Connection error while verifying credentials. Try again.');
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/crm/auth', { method: 'DELETE' });
    } catch {
      // Clear local state regardless
    }
    setAuthed(false);
    setOverview(null);
    setPassword('');
  };

  const handleGlobalRefresh = () => {
    setRefreshTick((t) => t + 1);
  };

  const handleOpenLeadFromChat = useCallback((leadId) => {
    if (!leadId) return;
    setFocusLeadId(Number(leadId));
    setActiveTab('leads');
  }, []);

  const handleOpenChatFromLead = useCallback((chatSessionId) => {
    if (!chatSessionId) return;
    setFocusChatId(String(chatSessionId));
    setActiveTab('chats');
  }, []);

  const windowSubtitle = useMemo(
    () => formatComparisonSubtitle(overview?.range),
    [overview?.range]
  );

  if (!authed) {
    return (
      <div data-crm-root="">
        <main className="crm-login-stage" data-crm-login="">
          <section className="crm-login-card" aria-labelledby="crm-login-title">
            <div className="crm-brand-row">
              <div className="crm-brand-mark">
                <ProjektsMark />
              </div>
              <div className="crm-brand-text">
                <p className="crm-brand-title">Projekts Vision · Internal CRM &amp; Analytics</p>
                <span className="crm-brand-sub">Executive Pipeline &amp; Attribution Console</span>
              </div>
            </div>

            <h1 id="crm-login-title" className="crm-login-heading">
              Operator Sign In
            </h1>
            <p className="crm-login-copy">
              Enter your workspace password to inspect comparative funnel telemetry, inbound deals,
              and Probo AI transcripts.
            </p>

            <form className="crm-login-form" onSubmit={handleLoginSubmit} noValidate>
              <div className="crm-field">
                <label className="crm-label" htmlFor="crm-admin-password">
                  Admin Password
                </label>
                <div className="crm-password-wrap">
                  <input
                    id="crm-admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    autoFocus
                    className="crm-input"
                    placeholder="Enter workspace password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    aria-invalid={Boolean(loginError)}
                  />
                  <button
                    type="button"
                    className="crm-password-toggle"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {loginError ? (
                <div className="crm-error-box" role="alert">
                  {loginError}
                </div>
              ) : null}

              <button
                type="submit"
                className="crm-btn crm-btn-primary"
                disabled={loginBusy}
              >
                {loginBusy ? 'Signing in...' : 'Unlock Workspace'}
              </button>
            </form>

            <div className="crm-login-footer">
              <span>Protected session (7-day cookie)</span>
              <a className="crm-link-subtle" href="/">
                <span>Return to site</span>
              </a>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const newLeadsCount = Number(leadCounts?.new || 0);
  const totalLeadsCount = Number(leadCounts?.all || 0);
  const highIntentChatsCount = Number(chatCounts?.high_intent || 0);
  const totalChatsCount = Number(chatCounts?.all || 0);

  return (
    <div data-crm-root="">
      <div className="crm-shell" data-crm-shell="">
        {/* Primary Executive Topbar */}
        <header className="crm-topbar">
          <div className="crm-topbar-inner">
            <div className="crm-topbar-left">
              <div className="crm-topbar-brand">
                <ProjektsMark />
                <span className="crm-topbar-title">Projekts Vision</span>
                <span className="crm-topbar-divider" aria-hidden="true">
                  ·
                </span>
                <span className="crm-topbar-tag">Internal CRM &amp; Analytics</span>
              </div>

              <nav className="crm-workspace-tabs" aria-label="CRM Workspace Views">
                <button
                  type="button"
                  data-crm-tab="analytics"
                  aria-current={activeTab === 'analytics' ? 'page' : undefined}
                  className={`crm-workspace-tab ${activeTab === 'analytics' ? 'is-active' : ''}`.trim()}
                  onClick={() => setActiveTab('analytics')}
                >
                  <span>Analytics &amp; Funnel</span>
                </button>

                <button
                  type="button"
                  data-crm-tab="leads"
                  aria-current={activeTab === 'leads' ? 'page' : undefined}
                  className={`crm-workspace-tab ${activeTab === 'leads' ? 'is-active' : ''}`.trim()}
                  onClick={() => setActiveTab('leads')}
                >
                  <span>Leads Pipeline</span>
                  <span
                    className={`crm-tab-count ${newLeadsCount > 0 ? 'has-highlight' : ''}`.trim()}
                    title={`${newLeadsCount} new of ${totalLeadsCount} total leads`}
                  >
                    {newLeadsCount} / {totalLeadsCount}
                  </span>
                </button>

                <button
                  type="button"
                  data-crm-tab="chats"
                  aria-current={activeTab === 'chats' ? 'page' : undefined}
                  className={`crm-workspace-tab ${activeTab === 'chats' ? 'is-active' : ''}`.trim()}
                  onClick={() => setActiveTab('chats')}
                >
                  <span>AI Chat Inbox</span>
                  <span
                    className={`crm-tab-count ${highIntentChatsCount > 0 ? 'has-highlight' : ''}`.trim()}
                    title={`${highIntentChatsCount} high-intent unconverted of ${totalChatsCount} total chats`}
                  >
                    {highIntentChatsCount} / {totalChatsCount}
                  </span>
                </button>
              </nav>
            </div>

            <div className="crm-topbar-actions">
              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={handleGlobalRefresh}
                disabled={overviewLoading}
                aria-label="Refresh workspace data"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2.5V5.5H10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{overviewLoading ? 'Syncing' : 'Refresh'}</span>
              </button>

              <a
                className="crm-btn crm-btn-sm"
                href="/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View Live Site</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10L10 4M10 4H5.2M10 4V8.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <button
                type="button"
                className="crm-btn crm-btn-sm"
                onClick={handleLogout}
              >
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Global Comparable-Period Selector Bar */}
        <section
          className="crm-period-bar"
          data-crm-period-bar=""
          aria-label="Comparable period controls"
        >
          <div className="crm-period-inner">
            <div className="crm-period-controls">
              <div className="crm-preset-group" role="group" aria-label="Date range preset">
                {PRESET_OPTIONS.map((opt) => {
                  const selected = preset === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-crm-preset={opt.id}
                      aria-pressed={selected}
                      className={`crm-preset-btn ${selected ? 'is-active' : ''}`.trim()}
                      onClick={() => setPreset(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {preset === 'custom' ? (
                <div className="crm-custom-dates">
                  <input
                    type="date"
                    aria-label="Start date"
                    className="crm-date-input"
                    value={customFrom}
                    max={customTo || undefined}
                    onChange={(e) => setCustomFrom(e.target.value)}
                  />
                  <span className="crm-muted">to</span>
                  <input
                    type="date"
                    aria-label="End date"
                    className="crm-date-input"
                    value={customTo}
                    min={customFrom || undefined}
                    onChange={(e) => setCustomTo(e.target.value)}
                  />
                </div>
              ) : null}

              <select
                aria-label="Comparison period mode"
                data-crm-compare-select=""
                className="crm-inline-select"
                value={compare}
                onChange={(e) => setCompare(e.target.value)}
              >
                <option value="prev_period">vs Previous Period</option>
                <option value="prev_year">vs Previous Year</option>
              </select>

              <select
                aria-label="Chart bucket granularity"
                data-crm-bucket-select=""
                className="crm-inline-select"
                value={bucket}
                onChange={(e) => setBucket(e.target.value)}
              >
                <option value="auto">Bucket: Auto</option>
                <option value="hour">Bucket: Hour</option>
                <option value="day">Bucket: Day</option>
                <option value="week">Bucket: Week</option>
              </select>
            </div>

            <div className="crm-period-summary">
              <span className="crm-period-window">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="3"
                    width="12"
                    height="11"
                    rx="2"
                    stroke="#B9A6FF"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5 1.75V4M11 1.75V4M2 6.5H14"
                    stroke="#B9A6FF"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{windowSubtitle}</span>
              </span>
            </div>
          </div>
        </section>

        {/* Main Workspace Surface */}
        <main className="crm-main">
          {activeTab === 'analytics' ? (
            <AnalyticsView
              overview={overview}
              loading={overviewLoading}
              error={overviewError}
              onRefresh={handleGlobalRefresh}
              onOpenLeadsFilter={() => setActiveTab('leads')}
              onOpenChatsFilter={() => setActiveTab('chats')}
            />
          ) : null}

          {activeTab === 'leads' ? (
            <LeadsView
              refreshTick={refreshTick}
              focusLeadId={focusLeadId}
              onClearFocusLead={() => setFocusLeadId(null)}
              onOpenChatSession={handleOpenChatFromLead}
              onCountsChange={setLeadCounts}
              onUnauthorized={handleUnauthorized}
            />
          ) : null}

          {activeTab === 'chats' ? (
            <ChatsView
              refreshTick={refreshTick}
              focusChatId={focusChatId}
              onClearFocusChat={() => setFocusChatId(null)}
              onOpenLead={handleOpenLeadFromChat}
              onCountsChange={setChatCounts}
              onUnauthorized={handleUnauthorized}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
