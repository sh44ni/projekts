import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
// Explicitly scoped to this release; unrelated projects and runtime data stay excluded.
export function crmSourceHash() {
  const files = [
    "apps/control/app/layout.jsx",
    "apps/control/public/workspace-studio.webp",
    "components/analytics/GoogleTagManager.jsx",
    "lib/tag-manager.js",
    "lib/crm-db.js",
    "lib/lead-context.js",
    "lib/sms-consent.js",
    "lib/analytics.js",
    "lib/crm-auth.js",
    "components/crm/ChatsView.jsx",
    "components/crm/AnalyticsView.jsx",
    "components/chat/ProboChatLoader.jsx",
    "package.json",
    "apps/control/next.config.mjs",
    "apps/control/package.json",
    "apps/control/proxy.js",
    "packages/contracts/site-api.js",
    "ops/ecosystem.config.js",
  ];
  const walk = (folder) => {
    for (const item of fs.readdirSync(folder, { withFileTypes: true })) {
      const file = path.join(folder, item.name);
      if (item.isDirectory()) walk(file);
      else if (/\.(js|jsx|css|mjs)$/.test(file)) files.push(file);
    }
  };
  for (const folder of [
    "lib/crm",
    "components/crm/workspace",
    "apps/control/app/crm",
    "apps/control/app/api",
  ])
    walk(folder);
  const hash = createHash("sha256");
  for (const file of files.sort()) {
    const bytes = fs.readFileSync(file);
    if (!file.endsWith(".webp")) {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      if (text.includes("\ufffd"))
        throw Error(`Invalid replacement character in ${file}`);
    }
    hash.update(file.replaceAll("\\", "/"));
    hash.update("\0");
    hash.update(bytes);
  }
  return hash.digest("hex");
}
