import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DELETE, GET, POST } from '../apps/website/app/api/dev-notes/route.js';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pv-dev-notes-'));
const origEnv = process.env.NODE_ENV;
process.env.DEV_NOTES_DIR = tmpDir;

try {
  // 1. Production environment must return 404 on every verb
  process.env.NODE_ENV = 'production';
  assert.equal((await GET()).status, 404);
  assert.equal((await POST(new Request('http://127.0.0.1/api/dev-notes', { method: 'POST', body: '{}' }))).status, 404);
  assert.equal((await DELETE(new Request('http://127.0.0.1/api/dev-notes?all=1', { method: 'DELETE' }))).status, 404);

  // 2. Development CRUD + Markdown mirror check
  process.env.NODE_ENV = 'development';
  const createResp = await POST(
    new Request('http://127.0.0.1/api/dev-notes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ page: '/pricing', target: '#packages', text: 'Tighten spacing above cards.' }),
    })
  );
  assert.equal(createResp.status, 200);
  const created = await createResp.json();
  assert.equal(created.notes.length, 1);
  assert.equal(created.note.page, '/pricing');
  assert(created.markdown.includes('## `/pricing` (1)'));
  assert(fs.existsSync(path.join(tmpDir, 'dev-review-notes.md')));

  const listResp = await GET();
  assert.equal(listResp.status, 200);
  const listed = await listResp.json();
  assert.equal(listed.notes.length, 1);

  const delResp = await DELETE(
    new Request(`http://127.0.0.1/api/dev-notes?id=${encodeURIComponent(created.note.id)}`, { method: 'DELETE' })
  );
  assert.equal(delResp.status, 200);
  const afterDel = await delResp.json();
  assert.equal(afterDel.notes.length, 0);

  console.log('Dev review notes API checks passed (404 prod guard + dev CRUD + Markdown mirror).');
} finally {
  process.env.NODE_ENV = origEnv;
  delete process.env.DEV_NOTES_DIR;
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
