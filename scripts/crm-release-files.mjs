import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
// Explicitly scoped to this release; unrelated projects and runtime data stay excluded.
export function crmSourceHash() {
  const files = [
    "app/layout.jsx",
    "components/analytics/GoogleTagManager.jsx",
    "lib/tag-manager.js",
    "lib/crm-db.js",
    "lib/crm-auth.js",
    "components/crm/ChatsView.jsx",
    "components/crm/AnalyticsView.jsx",
    "components/chat/ProboChatLoader.jsx",
    "package.json",
    "next.config.mjs",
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
    "app/crm",
    "app/api/crm",
  ])
    walk(folder);
  const hash = createHash("sha256");
  for (const file of files.sort()) {
    const bytes = fs.readFileSync(file);
    new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (bytes.toString("utf8").includes("\ufffd"))
      throw Error(`Invalid replacement character in ${file}`);
    hash.update(file.replaceAll("\\", "/"));
    hash.update("\0");
    hash.update(bytes);
  }
  return hash.digest("hex");
}
