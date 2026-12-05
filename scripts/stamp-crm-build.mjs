import fs from "node:fs";
import { crmSourceHash } from "./crm-release-files.mjs";
const stamp = {
  buildId: fs.readFileSync("apps/control/.next/BUILD_ID", "utf8").trim(),
  sourceHash: crmSourceHash(),
  builtAt: new Date().toISOString(),
};
fs.writeFileSync(
  "apps/control/.next/crm-release-stamp.json",
  JSON.stringify(stamp, null, 2),
);
console.log(`CRM build stamped: ${stamp.buildId}`);
