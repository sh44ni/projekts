import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { crmSourceHash } from "./crm-release-files.mjs";
const stamp = JSON.parse(
  fs.readFileSync(".next/crm-release-stamp.json", "utf8"),
);
const traceFiles = [];
const findTraces = (folder) => {
  for (const item of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, item.name);
    if (item.isDirectory()) findTraces(file);
    else if (file.endsWith(".nft.json")) traceFiles.push(file);
  }
};
findTraces(".next/server");
if (fs.existsSync(".next/next-server.js.nft.json"))
  traceFiles.push(".next/next-server.js.nft.json");
for (const traceFile of traceFiles) {
  for (const entry of JSON.parse(fs.readFileSync(traceFile, "utf8")).files) {
    const resolved = path.resolve(path.dirname(traceFile), entry),
      relative = path.relative(process.cwd(), resolved).replaceAll("\\", "/");
    assert.ok(
      !/^(data|\.local-seo)\//.test(relative) &&
        !/^\.env/.test(relative) &&
        !/\.sqlite(?:-|$)/.test(relative) &&
        !/(^|\/)crm-documents\//.test(relative),
      `Persistent/private runtime file included in server trace: ${relative}`,
    );
  }
}
assert.equal(
  stamp.sourceHash,
  crmSourceHash(),
  "CRM source changed after the build. Rebuild before running release gates.",
);
assert.equal(stamp.buildId, fs.readFileSync(".next/BUILD_ID", "utf8").trim());
const checks = [
  "check-inline-text.mjs",
  "check-tag-manager.mjs",
  "check-hero.mjs",
  "check-probo-context.mjs",
  "check-probo-worker.mjs",
  "check-probo-stage-worker.mjs",
  "check-cost-models.mjs",
  "check-contact-idempotency.mjs",
  "check-content-model.mjs",
  "check-catalog.mjs",
  "check-crm-domain.mjs",
  "check-crm-api.mjs",
];
for (const script of checks) {
  const result = spawnSync(process.execPath, [`scripts/${script}`], {
    stdio: "inherit",
    windowsHide: true,
  });
  assert.equal(result.status, 0, `${script} failed`);
}
const api = JSON.parse(
  fs.readFileSync(".local-seo/crm-redesign/api-gates.json", "utf8"),
);
assert.equal(api.buildId, stamp.buildId);
assert.equal(api.passed, true);
assert.equal(api.publicQuality, true);
const result = {
  ...stamp,
  passed: true,
  checkedAt: new Date().toISOString(),
  automatedGroups: checks.length,
  httpChecks: api.checks,
  publicQuality: true,
  privateDataExcluded: true,
  deployment:
    "HOLD — local candidate only; requires completed browser review and production backup/path preflight.",
};
fs.writeFileSync(
  ".local-seo/crm-redesign/release-gates.json",
  JSON.stringify(result, null, 2),
);
console.log(result);
