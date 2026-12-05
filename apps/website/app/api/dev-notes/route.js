import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server.js';

const MAX_NOTES = 500;

function isDevAllowed() {
  return process.env.NODE_ENV === 'development';
}

function getNotesPaths() {
  // Use literal relative subpaths with turbopackIgnore so Next.js dev/build never traces data/crm.sqlite* or node_modules.
  const customDir = process.env.DEV_NOTES_DIR;
  const dir = customDir
    ? path.resolve(/*turbopackIgnore: true*/ customDir)
    : path.join(/*turbopackIgnore: true*/ process.cwd(), '.local-seo');
  return {
    dir,
    jsonPath: path.join(/*turbopackIgnore: true*/ dir, 'dev-review-notes.json'),
    mdPath: path.join(/*turbopackIgnore: true*/ dir, 'dev-review-notes.md'),
  };
}

function normalizePage(raw) {
  const s = typeof raw === 'string' ? raw.trim() : '/';
  if (!s) return '/';
  const cleaned = s.split('#')[0].slice(0, 300);
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

function formatMarkdownOverview(notes) {
  const grouped = new Map();
  for (const n of notes) {
    if (!grouped.has(n.page)) grouped.set(n.page, []);
    grouped.get(n.page).push(n);
  }

  const lines = [
    '# Site Review Notes Overview',
    '',
    `Generated: ${new Date().toISOString()} · Total notes: ${notes.length} across ${grouped.size} page(s)`,
    '',
  ];

  if (notes.length === 0) {
    lines.push('_No change notes recorded yet._');
    return `${lines.join('\n')}\n`;
  }

  for (const [page, list] of grouped.entries()) {
    lines.push(`## \`${page}\` (${list.length})`);
    lines.push('');
    for (const item of list) {
      const targetPart = item.target ? `**${item.target}** — ` : '';
      lines.push(`- ${targetPart}${item.text} _(${item.createdAt.slice(0, 16).replace('T', ' ')})_`);
    }
    lines.push('');
  }

  return `${lines.join('\n')}\n`;
}

function readNotesFile(jsonPath) {
  if (!fs.existsSync(jsonPath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    return Array.isArray(parsed?.notes) ? parsed.notes : [];
  } catch {
    return [];
  }
}

function writeNotesFiles(notes) {
  const { dir, jsonPath, mdPath } = getNotesPaths();
  fs.mkdirSync(dir, { recursive: true });
  const markdown = formatMarkdownOverview(notes);
  const payload = `${JSON.stringify({ updatedAt: new Date().toISOString(), notes }, null, 2)}\n`;
  const tmpJson = `${jsonPath}.${process.pid}.tmp`;
  const tmpMd = `${mdPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpJson, payload, 'utf8');
  fs.renameSync(tmpJson, jsonPath);
  fs.writeFileSync(tmpMd, markdown, 'utf8');
  fs.renameSync(tmpMd, mdPath);
  return { markdown };
}

export async function GET() {
  if (!isDevAllowed()) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  const { jsonPath } = getNotesPaths();
  const notes = readNotesFile(jsonPath);
  return NextResponse.json({ ok: true, notes, markdown: formatMarkdownOverview(notes) });
}

export async function POST(request) {
  if (!isDevAllowed()) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 4000) : '';
  if (!text) {
    return NextResponse.json({ ok: false, error: 'Please write a short change note.' }, { status: 400 });
  }

  const page = normalizePage(body?.page);
  const target = typeof body?.target === 'string' ? body.target.trim().slice(0, 200) : '';
  const note = {
    id: `dn_${crypto.randomUUID().slice(0, 12)}`,
    page,
    target,
    text,
    createdAt: new Date().toISOString(),
  };

  const { jsonPath } = getNotesPaths();
  // shortcut: local single-reviewer JSON store caps at 500 notes; switch to SQLite table if team concurrency is needed
  const next = [note, ...readNotesFile(jsonPath)].slice(0, MAX_NOTES);
  const { markdown } = writeNotesFiles(next);
  return NextResponse.json({ ok: true, note, notes: next, markdown });
}

export async function DELETE(request) {
  if (!isDevAllowed()) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const url = new URL(request.url);
  const id = (url.searchParams.get('id') || '').trim();
  const clearAll = url.searchParams.get('all') === '1';

  const { jsonPath } = getNotesPaths();
  const existing = readNotesFile(jsonPath);
  const next = clearAll ? [] : existing.filter((n) => n.id !== id);
  const { markdown } = writeNotesFiles(next);
  return NextResponse.json({ ok: true, notes: next, markdown });
}
