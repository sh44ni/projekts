'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import './dev-review-notes.css';

const STORAGE_KEY = 'pv_dev_review_notes_v1';

function buildLocalMarkdown(notes) {
  const grouped = new Map();
  for (const n of notes) {
    if (!grouped.has(n.page)) grouped.set(n.page, []);
    grouped.get(n.page).push(n);
  }
  const lines = ['# Site Review Notes Overview', '', `Total notes: ${notes.length} across ${grouped.size} page(s)`, ''];
  for (const [page, items] of grouped.entries()) {
    lines.push(`## \`${page}\` (${items.length})`, '');
    for (const item of items) {
      lines.push(`- ${item.target ? `**${item.target}** — ` : ''}${item.text}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

function describeElement(el) {
  if (!el || !(el instanceof Element)) return '';
  const section = el.closest('section[id], header, footer, article');
  const secId = section?.getAttribute('id') ? `#${section.getAttribute('id')}` : '';
  const label = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const tag = el.tagName.toLowerCase();
  return [secId || tag, label ? `"${label}"` : ''].filter(Boolean).join(' · ').slice(0, 120);
}

export default function DevReviewNotes() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('add');
  const [notes, setNotes] = useState([]);
  const [markdown, setMarkdown] = useState('');
  const [target, setTarget] = useState('');
  const [text, setText] = useState('');
  const [picking, setPicking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/dev-notes')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.ok) return;
        setNotes(data.notes || []);
        setMarkdown(data.markdown || '');
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.notes || []));
        } catch {}
      })
      .catch(() => {
        try {
          const cached = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
          if (!cancelled && Array.isArray(cached)) {
            setNotes(cached);
            setMarkdown(buildLocalMarkdown(cached));
          }
        } catch {}
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPicking(false);
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!picking) return;
    const onClickCapture = (e) => {
      if (e.target instanceof Element && e.target.closest('.pv-dev-notes-root')) return;
      e.preventDefault();
      e.stopPropagation();
      setTarget(describeElement(e.target));
      setPicking(false);
      setOpen(true);
      setStatusMsg('Captured section/element on page.');
    };
    document.addEventListener('click', onClickCapture, true);
    return () => document.removeEventListener('click', onClickCapture, true);
  }, [picking]);

  const currentPageNotes = notes.filter((n) => n.page === pathname);
  const groupedEntries = Array.from(
    notes.reduce((map, n) => {
      if (!map.has(n.page)) map.set(n.page, []);
      map.get(n.page).push(n);
      return map;
    }, new Map()).entries()
  );

  async function saveNote(e) {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || saving) return;
    setSaving(true);
    setStatusMsg('');
    try {
      const resp = await fetch('/api/dev-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, target: target.trim(), text: trimmed }),
      });
      const data = await resp.json();
      if (resp.ok && data?.ok) {
        setNotes(data.notes || []);
        setMarkdown(data.markdown || '');
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.notes || []));
        } catch {}
        setText('');
        setTarget('');
        setStatusMsg('Saved to .local-seo/dev-review-notes.md');
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteNote(id) {
    const resp = await fetch(`/api/dev-notes?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    const data = await resp.json().catch(() => null);
    if (resp.ok && data?.ok) {
      setNotes(data.notes || []);
      setMarkdown(data.markdown || '');
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.notes || []));
      } catch {}
    }
  }

  async function copyOverview() {
    const md = markdown || buildLocalMarkdown(notes);
    try {
      await navigator.clipboard.writeText(md);
      setStatusMsg('Copied full Markdown overview to clipboard.');
    } catch {
      setStatusMsg('Read .local-seo/dev-review-notes.md directly.');
    }
  }

  function downloadMarkdown() {
    const md = markdown || buildLocalMarkdown(notes);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projekts-review-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <aside className="pv-dev-notes-root" aria-label="Developer Review Notes">
      {!open ? (
        <button
          type="button"
          className="pv-dev-notes-pill"
          onClick={() => setOpen(true)}
          title="Open Review Notes (Alt+N)"
        >
          <span>{picking ? 'Click any element on page…' : 'Review Notes'}</span>
          <span className="pv-dev-notes-count">{notes.length}</span>
        </button>
      ) : (
        <div className="pv-dev-notes-panel" role="dialog" aria-label="Change Review Notes">
          <div className="pv-dev-notes-head">
            <h2 className="pv-dev-notes-title">Review Notes (Dev Only)</h2>
            <button
              type="button"
              className="pv-dev-notes-close"
              aria-label="Close Review Notes"
              onClick={() => {
                setPicking(false);
                setOpen(false);
              }}
            >
              ×
            </button>
          </div>

          <div className="pv-dev-notes-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'add'}
              className={`pv-dev-notes-tab${tab === 'add' ? ' is-active' : ''}`}
              onClick={() => setTab('add')}
            >
              Add Note ({currentPageNotes.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'overview'}
              className={`pv-dev-notes-tab${tab === 'overview' ? ' is-active' : ''}`}
              onClick={() => setTab('overview')}
            >
              Overview ({notes.length})
            </button>
          </div>

          <div className="pv-dev-notes-body">
            {tab === 'add' ? (
              <>
                <p className="pv-dev-notes-route">
                  Page: <code>{pathname}</code>
                </p>

                <form className="pv-dev-notes-list" onSubmit={saveNote}>
                  <div className="pv-dev-notes-row">
                    <input
                      type="text"
                      className="pv-dev-notes-input"
                      placeholder="Section or element (optional)"
                      aria-label="Section or element"
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                    />
                    <button
                      type="button"
                      className={`pv-dev-notes-btn${picking ? ' pv-dev-notes-btn--picking' : ''}`}
                      onClick={() => {
                        setPicking((v) => !v);
                        setStatusMsg(picking ? '' : 'Click any section or button on the page…');
                      }}
                    >
                      {picking ? 'Cancel pick' : 'Pick on page'}
                    </button>
                  </div>

                  <textarea
                    className="pv-dev-notes-textarea"
                    placeholder="Note a change for this page… (Ctrl+Enter to save)"
                    aria-label="Change note"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') saveNote(e);
                    }}
                  />

                  <div className="pv-dev-notes-row">
                    <button
                      type="submit"
                      className="pv-dev-notes-btn pv-dev-notes-btn--primary"
                      disabled={saving || !text.trim()}
                    >
                      {saving ? 'Saving…' : 'Save note'}
                    </button>
                    <button
                      type="button"
                      className="pv-dev-notes-btn"
                      onClick={() => setTab('overview')}
                    >
                      View all ({notes.length})
                    </button>
                  </div>
                </form>

                {statusMsg ? <p className="pv-dev-notes-status">{statusMsg}</p> : null}

                {currentPageNotes.length > 0 ? (
                  <div className="pv-dev-notes-list">
                    {currentPageNotes.map((n) => (
                      <div key={n.id} className="pv-dev-notes-item">
                        <div className="pv-dev-notes-item-head">
                          <span>{n.target || 'General page note'}</span>
                          <button
                            type="button"
                            className="pv-dev-notes-del"
                            onClick={() => deleteNote(n.id)}
                          >
                            Delete
                          </button>
                        </div>
                        <span>{n.text}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            ) : (
              <>
                <div className="pv-dev-notes-row">
                  <button type="button" className="pv-dev-notes-btn pv-dev-notes-btn--primary" onClick={copyOverview}>
                    Copy Markdown
                  </button>
                  <button type="button" className="pv-dev-notes-btn" onClick={downloadMarkdown}>
                    Download .md
                  </button>
                </div>
                {statusMsg ? <p className="pv-dev-notes-status">{statusMsg}</p> : null}
                <p className="pv-dev-notes-route">
                  Saved to <code>.local-seo/dev-review-notes.md</code> ({notes.length} total)
                </p>

                {groupedEntries.length === 0 ? (
                  <p className="pv-dev-notes-route">No notes saved yet. Add one while browsing any route.</p>
                ) : (
                  <div className="pv-dev-notes-list">
                    {groupedEntries.map(([page, items]) => (
                      <div key={page}>
                        <a href={page} className="pv-dev-notes-group-title">
                          {page} ({items.length})
                        </a>
                        <div className="pv-dev-notes-list">
                          {items.map((n) => (
                            <div key={n.id} className="pv-dev-notes-item">
                              <div className="pv-dev-notes-item-head">
                                <span>{n.target || 'Page note'}</span>
                                <button
                                  type="button"
                                  className="pv-dev-notes-del"
                                  onClick={() => deleteNote(n.id)}
                                >
                                  Delete
                                </button>
                              </div>
                              <span>{n.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
