import fs from "node:fs";
import { crmSourceHash } from "./crm-release-files.mjs";
const stamp = {
  buildId: fs.readFileSync(".next/BUILD_ID", "utf8").trim(),
  sourceHash: crmSourceHash(),
  builtAt: new Date().toISOString(),
};
fs.writeFileSync(
  ".next/crm-release-stamp.json",
  JSON.stringify(stamp, null, 2),
);
console.log(`CRM build stamped: ${stamp.buildId}`);
