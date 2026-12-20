'use client';

import SmsConsent from '../shared/SmsConsent';
import { smsNumber, SMS_PHONE_ERROR } from '../../lib/sms-consent';
import { useEffect, useId, useRef, useState } from 'react';
import { PROBO_CONTACT_EMAIL } from '../../lib/probo-chat-knowledge';

export default function ProboReportModal({
  isOpen,
  reportId,
  chatSessionId,
  onClose,
  onHandoffSuccess,
  onTrackEvent,
}) {
  const titleId = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState(null);

  const [editTitle, setEditTitle] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editPriorities, setEditPriorities] = useState([]);
  const [newPriorityText, setNewPriorityText] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const [handoffOpen, setHandoffOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [shareReport, setShareReport] = useState(true);
  const [shareTranscript, setShareTranscript] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [handoffError, setHandoffError] = useState('');
  const [handoffDone, setHandoffDone] = useState(false);

  const closeBtnRef = useRef(null);
  const submissionIdRef = useRef('');

  useEffect(() => { setSmsConsent(false); }, [isOpen, reportId]);
  useEffect(() => {
    if (!isOpen || !reportId) return undefined;
    let active = true;
    setLoading(true);
    setError('');
    setSaveMessage('');
    setHandoffError('');

    fetch(`/api/chat/report?reportId=${encodeURIComponent(reportId)}`, {
      method: 'GET',
      credentials: 'same-origin',
    })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.ok) {
          throw new Error(json?.message || 'Could not load your report.');
        }
        if (!active) return;
        const rep = json.report;
        setReportData(rep);
        setEditTitle(rep.userEdits?.title || rep.report?.title || 'Business Opportunity Report');
        setEditNotes(rep.userEdits?.notes || '');
        const initialPriorities = Array.isArray(rep.userEdits?.priorities)
          ? rep.userEdits.priorities
          : Array.isArray(rep.report?.recommendations)
            ? rep.report.recommendations.map((r) => ({
                title: r.title,
                priority: r.priority || 'now',
              }))
            : [];
        setEditPriorities(initialPriorities);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || 'Could not load report.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, reportId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevFocus = document.activeElement;
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveEdits = async () => {
    if (!reportId || saving) return;
    setSaving(true);
    setSaveMessage('');
    setError('');

    try {
      const res = await fetch('/api/chat/report', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          reportId,
          userEdits: {
            title: editTitle,
            notes: editNotes,
            priorities: editPriorities,
          },
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) {
        throw new Error(json?.message || 'Could not save edits.');
      }
      setReportData(json.report);
      setSaveMessage('Saved');
    } catch (err) {
      setError(err?.message || 'Could not save edits.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddPriority = () => {
    const clean = newPriorityText.trim();
    if (!clean) return;
    setEditPriorities((prev) => [...prev.slice(0, 9), { title: clean, priority: 'now' }]);
    setNewPriorityText('');
    setSaveMessage('');
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  const handleHandoffSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setHandoffError('');

    if (smsConsent && !smsNumber(phone)) {
      setHandoffError(SMS_PHONE_ERROR);
      return;
    }

    if (!consentConfirmed) {
      setHandoffError('Please confirm consent before sending your details to our team.');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setHandoffError('Enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setHandoffError('Enter a valid work email address.');
      return;
    }

    const fingerprint = JSON.stringify([chatSessionId, reportId, trimmedName, trimmedEmail,
      phone.trim(), smsConsent, editNotes, shareReport, shareTranscript, marketingOptIn]);
    if (submissionIdRef.current?.fingerprint !== fingerprint) {
      submissionIdRef.current = {
        fingerprint,
        id: window.crypto?.randomUUID?.() || `rep-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/chat/handoff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          chatSessionId,
          reportId,
          submissionId: submissionIdRef.current.id,
          name: trimmedName,
          email: trimmedEmail,
          phone: phone.trim(),
          smsConsent,
          pagePath: window.location.pathname,
          brief: editNotes.trim() || reportData?.report?.summary || '',
          shareReport,
          shareTranscript,
          marketingOptIn,
          consentConfirmed: true,
          companyWebsite: honeypot,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) {
        throw new Error(json?.message || `Could not send inquiry — email ${PROBO_CONTACT_EMAIL}.`);
      }
      setHandoffDone(true);
      submissionIdRef.current = '';
      onTrackEvent?.('lead_submitted', { placement: 'report_modal', consentState: 'granted' });
      onHandoffSuccess?.(json);
    } catch (err) {
      setHandoffError(err?.message || `Could not send inquiry — email ${PROBO_CONTACT_EMAIL}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="probo-report-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="probo-report-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-probo-report-modal=""
      >
        <header className="probo-report-header">
          <div>
            <p className="probo-card-kicker">Editable Business Opportunity Report</p>
            <h3 id={titleId} className="probo-report-heading">
              {editTitle || 'Business Opportunity Report'}
            </h3>
          </div>
          <div className="probo-report-header-actions">
            <button
              type="button"
              className="probo-card-btn probo-card-btn--ghost"
              onClick={handlePrint}
            >
              Print / Save PDF
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="probo-chat-icon-btn"
              aria-label="Close report"
              onClick={onClose}
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 4L12 12M12 4L4 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className="probo-report-body">
          {loading ? <p className="probo-card-body">Loading your report…</p> : null}
          {error ? (
            <p role="alert" className="probo-lead-error">
              {error}
            </p>
          ) : null}

          {!loading && reportData ? (
            <>
              <p className="probo-report-disclaimer">
                {reportData.report?.estimateDisclaimer ||
                  'Non-binding planning estimate. Exact fixed-quote pricing is agreed in writing before work begins. No email required to edit or print.'}
              </p>

              <div className="probo-lead-field">
                <label htmlFor={`${titleId}-title`}>Report title</label>
                <input
                  id={`${titleId}-title`}
                  type="text"
                  className="probo-lead-input"
                  value={editTitle}
                  onChange={(e) => {
                    setEditTitle(e.target.value);
                    setSaveMessage('');
                  }}
                />
              </div>

              {reportData.report?.summary ? (
                <div className="probo-report-section">
                  <h4>Summary</h4>
                  <p className="probo-card-body">{reportData.report.summary}</p>
                </div>
              ) : null}

              <div className="probo-report-section">
                <h4>Priorities</h4>
                <ul className="probo-report-priorities">
                  {editPriorities.map((item, idx) => (
                    <li key={`${item.title}-${idx}`} className="probo-report-priority-row">
                      <input
                        type="text"
                        aria-label={`Priority ${idx + 1}`}
                        className="probo-lead-input probo-lead-input--compact"
                        value={typeof item === 'string' ? item : item.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEditPriorities((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? { title: val, priority: typeof p === 'string' ? 'now' : p.priority || 'now' }
                                : p
                            )
                          );
                          setSaveMessage('');
                        }}
                      />
                      <select
                        aria-label={`Priority timeframe ${idx + 1}`}
                        className="probo-lead-select probo-report-priority-select"
                        value={typeof item === 'string' ? 'now' : item.priority || 'now'}
                        onChange={(e) => {
                          const pr = e.target.value;
                          setEditPriorities((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? { title: typeof p === 'string' ? p : p.title, priority: pr }
                                : p
                            )
                          );
                          setSaveMessage('');
                        }}
                      >
                        <option value="now">Now</option>
                        <option value="next">Next</option>
                        <option value="later">Later</option>
                      </select>
                      <button
                        type="button"
                        className="probo-chat-icon-btn"
                        aria-label={`Remove priority ${idx + 1}`}
                        onClick={() => {
                          setEditPriorities((prev) => prev.filter((_, i) => i !== idx));
                          setSaveMessage('');
                        }}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="probo-report-add-row">
                  <input
                    type="text"
                    placeholder="Add a priority or goal…"
                    className="probo-lead-input probo-lead-input--compact"
                    value={newPriorityText}
                    onChange={(e) => setNewPriorityText(e.target.value)}
                  />
                  <button
                    type="button"
                    className="probo-card-btn probo-card-btn--ghost"
                    onClick={handleAddPriority}
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="probo-lead-field">
                <label htmlFor={`${titleId}-notes`}>Your notes &amp; constraints</label>
                <textarea
                  id={`${titleId}-notes`}
                  rows={3}
                  className="probo-lead-textarea"
                  placeholder="Add team size, tool details, or timing notes…"
                  value={editNotes}
                  onChange={(e) => {
                    setEditNotes(e.target.value);
                    setSaveMessage('');
                  }}
                />
              </div>

              <div className="probo-report-toolbar">
                <button
                  type="button"
                  className="probo-card-btn probo-card-btn--ghost"
                  disabled={saving}
                  onClick={handleSaveEdits}
                >
                  {saving ? 'Saving…' : saveMessage ? `✓ ${saveMessage}` : 'Save edits'}
                </button>

                <button
                  type="button"
                  className="probo-lead-submit"
                  onClick={() => {
                    setSmsConsent(false);
                    setHandoffOpen((v) => !v);
                    onTrackEvent?.('probo_handoff_started', { placement: 'report_modal' });
                  }}
                >
                  Send to Projekts Vision team
                </button>
              </div>

              {handoffOpen ? (
                <section className="probo-lead-sheet" aria-label="Send report to Projekts Vision team">
                  {handoffDone ? (
                    <p className="probo-lead-success-copy">
                      Sent with your selected sharing preferences — our team will reply from{' '}
                      {PROBO_CONTACT_EMAIL} within 1 business day.
                    </p>
                  ) : (
                    <form className="probo-lead-form" noValidate onSubmit={handleHandoffSubmit}>
                      <div className="probo-lead-grid">
                        <div className="probo-lead-field">
                          <label htmlFor={`${titleId}-name`}>Name</label>
                          <input
                            id={`${titleId}-name`}
                            type="text"
                            className="probo-lead-input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                        <div className="probo-lead-field">
                          <label htmlFor={`${titleId}-email`}>Work email</label>
                          <input
                            id={`${titleId}-email`}
                            type="email"
                            className="probo-lead-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="probo-lead-field">
                        <label htmlFor={`${titleId}-phone`}>Phone / WhatsApp (optional)</label>
                        <input
                          id={`${titleId}-phone`}
                          type="tel"
                          className="probo-lead-input probo-lead-input--compact"
                          value={phone}
                          maxLength={60}
                          autoComplete="tel"
                          onChange={(e) => { setSmsConsent(false); setPhone(e.target.value); }}
                        />
                      </div>
                      <SmsConsent checked={smsConsent} onChange={checked => {
                        setSmsConsent(checked);
                        if (!checked && handoffError === SMS_PHONE_ERROR) setHandoffError('');
                      }} />

                      <div className="probo-consent-group">
                        <label className="probo-consent-check">
                          <input
                            type="checkbox"
                            checked={shareReport}
                            onChange={(e) => setShareReport(e.target.checked)}
                          />
                          <span>Share my edited Business Opportunity Report</span>
                        </label>
                        <label className="probo-consent-check">
                          <input
                            type="checkbox"
                            checked={shareTranscript}
                            onChange={(e) => setShareTranscript(e.target.checked)}
                          />
                          <span>Share recent Probo chat transcript</span>
                        </label>
                        <label className="probo-consent-check">
                          <input
                            type="checkbox"
                            checked={marketingOptIn}
                            onChange={(e) => setMarketingOptIn(e.target.checked)}
                          />
                          <span>Optional: send occasional product/SEO updates</span>
                        </label>
                        <label className="probo-consent-check probo-consent-check--required">
                          <input
                            type="checkbox"
                            checked={consentConfirmed}
                            onChange={(e) => setConsentConfirmed(e.target.checked)}
                          />
                          <span>
                            I confirm sending my contact details and selected items to Projekts Vision.
                          </span>
                        </label>
                      </div>

                      <div className="probo-lead-honeypot" aria-hidden="true">
                        <input
                          type="text"
                          name="companyWebsite"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      {handoffError ? (
                        <p role="alert" className="probo-lead-error">
                          {handoffError}
                        </p>
                      ) : null}

                      <div className="probo-lead-actions">
                        <button type="submit" className="probo-lead-submit" disabled={submitting}>
                          {submitting ? 'Sending…' : 'Confirm & send'}
                        </button>
                      </div>
                    </form>
                  )}
                </section>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
