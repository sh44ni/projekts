import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { crmSourceHash } from './crm-release-files.mjs';
const directory = 'apps/control/.next';
const stamp = JSON.parse(fs.readFileSync(`${directory}/crm-release-stamp.json`, 'utf8'));
assert.equal(stamp.sourceHash, crmSourceHash(), 'Control source changed after its build. Rebuild control.');
assert.equal(stamp.buildId, fs.readFileSync(`${directory}/BUILD_ID`, 'utf8').trim());
function scan(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) scan(file);
    else if (entry.name.endsWith('.nft.json')) {
      for (const value of JSON.parse(fs.readFileSync(file, 'utf8')).files) {
        const resolved = path.resolve(path.dirname(file), value);
        const parts = resolved.replaceAll('\\', '/').split('/');
        assert.ok(!parts.some(p => p === 'data' || p === '.local-seo' || p === 'crm-documents' || p.startsWith('.env') || /\.sqlite(?:-|$)/.test(p)), `Private runtime file in trace: ${file}`);
      }
    }
  }
}
scan(directory);
for (const script of ['check-crm-domain.mjs', 'check-sms-consent.mjs', 'check-crm-api.mjs', 'check-deployment-split.mjs']) {
  const result = spawnSync(process.execPath, [`scripts/${script}`], { stdio: 'inherit', windowsHide: true });
  assert.equal(result.status, 0, `${script} failed`);
}
console.log('Control source/build identity, private storage exclusion, domain, HTTP and split-transport gates passed.');
