// Local fictional-data preview only. Never connects to the production database or providers.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
const reuse = process.argv.includes("--reuse");
const folder = reuse
  ? path.resolve(
      JSON.parse(
        fs.readFileSync(".local-seo/crm-redesign/preview-latest.json", "utf8"),
      ).folder,
    )
  : path.resolve(`.local-seo/crm-redesign/preview-${Date.now()}`);
if (!folder.startsWith(path.resolve(".local-seo/crm-redesign") + path.sep))
  throw Error("Preview fixture must remain inside its isolated folder.");
fs.mkdirSync(folder, { recursive: true });
Object.assign(process.env, {
  CRM_DB_PATH: path.join(folder, "qa.sqlite"),
  CRM_DOCUMENTS_PATH: path.join(folder, "private"),
  CRM_ADMIN_PASSWORD: "Fictional preview migration password",
  CONTACT_WEBHOOK_URL: "",
  RESEND_API_KEY: "",
  OPENAI_API_KEY: "",
  NEXT_PUBLIC_APP_URL: "http://127.0.0.1:3200",
  SITE_NOINDEX: "1",
});
if (!reuse) {
  const access = await import("../lib/crm/access.js"),
    leads = await import("../lib/crm/leads.js"),
    clients = await import("../lib/crm/clients.js"),
    workspace = await import("../lib/crm/workspace.js"),
    docs = await import("../lib/crm/documents.js");
  const { recordAnalyticsBatch, upsertChatSession, appendChatMessage } = await import("../lib/crm-db.js");
  const dailyVisits = [4, 7, 5, 9, 8, 12, 15, 4];
  dailyVisits.forEach((visits, day) => {
    const hoursAgo = day === 7 ? 14 * 24 : (6 - day) * 24 + 4;
    const at = new Date(Date.now() - hoursAgo * 3600000).toISOString();
    for (let i = 0; i < visits; i++) {
      const id = `preview-${day}-${i}`;
      recordAnalyticsBatch({
        visitorId: id,
        sessionId: id,
        nowIso: at,
        sessionMeta: { channel: ["Organic Search", "Direct", "Referral", "Social", "Organic Search"][i % 5] },
        events: [{ type: "pageview", path: "/", createdAt: at }],
      });
    }
  });
  const chatSessionId = "preview-probo-warehouse";
  upsertChatSession({
    id: chatSessionId,
    pathname: "/solutions/spreadsheet-to-custom-crm",
    detectedService: "custom-software-development",
    extractedName: "Alex Reed",
    extractedRequirements: "A custom enquiry and quoting workspace with a searchable company directory.",
  });
  appendChatMessage({
    chatSessionId,
    role: "user",
    visibleContent: "Our teams track enquiries and quotes in separate spreadsheets. Can we bring both into one workspace?",
  });
  appendChatMessage({
    chatSessionId,
    role: "assistant",
    visibleContent: "Yes. I’d start with one enquiry pipeline and a shared company directory. Who needs to approve quotes today?",
  });
  const admin = access.createUser(
    {
      name: "QA Administrator",
      email: "admin@example.test",
      password: "Fictional workspace 2026",
    },
    {
      id: "legacy-admin",
      name: "Workspace administrator",
      role: "admin",
      legacy: true,
    },
    true,
  );
  for (const role of ["sales", "finance"])
    access.createUser(
      {
        name: `QA ${role}`,
        email: `${role}@example.test`,
        password: "Fictional workspace 2026",
        role,
      },
      admin,
    );
  workspace.saveBusiness(
    {
      legalName: "Fictional Preview Studio",
      address: "1 Preview Lane\nExample City",
      email: "studio@example.test",
      timezone: "Asia/Karachi",
      currency: "USD",
      approved: true,
      paymentInstructions: "Fictional preview instructions only.",
    },
    admin,
  );
  const names = [
    "Lumen Studio",
    "Northstar Labs",
    "Cedar & Co",
    "Orbit Finance",
    "Atlas Health",
    "Mosaic Retail",
    "Harbor Systems",
    "Nova Learning",
  ];
  for (let i = 0; i < names.length; i++) {
    let lead = leads.createLead(
      {
        name: ["Amina Shah", "Daniel Reed", "Sara Khan", "James Cole"][i % 4],
        email: `lead-${i}@example.test`,
        company: names[i],
        service_slug: [
          "web-application-development",
          "ai-automation",
          "product-design",
          "mvp-development",
        ][i % 4],
        brief: "Fictional enquiry prepared for local workspace QA.",
      },
      admin,
    );
    lead = leads.saveLead(
      {
        id: lead.id,
        version: lead.version,
        owner_id: i % 3 ? "owner-1" : "",
        currency: i % 3 ? "USD" : "OMR",
        amount: i % 3 ? "8500" : "2400.000",
        priority: i === 1 ? "hot" : "warm",
      },
      admin,
    );
    if (i % 6)
      lead = leads.moveLead(
        {
          id: lead.id,
          version: lead.version,
          stage: ["new", "contacted", "scoping", "proposal", "won", "lost"][
            i % 6
          ],
          reason: "Fictional QA closed deal",
        },
        admin,
      );
    if (i < 3) {
      let client = clients.clientFromLead(
        { lead_id: lead.id, version: lead.version },
        admin,
      );
      client = clients.saveClient(
        { ...client, billing_address: "1 Fictional Street\nExample City" },
        admin,
      );
      docs.saveDocument(
        {
          kind: "proposal",
          client_id: client.id,
          lead_id: lead.id,
          currency: lead.currency,
          lineItems: [
            {
              description: "Implementation",
              quantity: "1",
              unitPrice: i ? "8500" : "2400.000",
            },
          ],
          scope: "Fictional implementation scope for preview.",
          terms: "Fictional terms, for preview only.",
        },
        admin,
      );
    }
  }
}
const { closeCrmDb } = await import("../lib/crm-db.js");
closeCrmDb();
fs.writeFileSync(
  ".local-seo/crm-redesign/preview-latest.json",
  JSON.stringify(
    { folder, database: process.env.CRM_DB_PATH, url: "http://127.0.0.1:3200" },
    null,
    2,
  ),
);
console.log("Fictional CRM preview: http://127.0.0.1:3200/crm");
console.log(
  "QA accounts: admin@example.test / sales@example.test / finance@example.test; password: Fictional workspace 2026",
);
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start", "apps/control",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3200",
  ],
  { env: process.env, stdio: "inherit", windowsHide: true },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => {
    child.kill();
    process.exit(0);
  });
child.on("exit", (code) => process.exit(code || 0));
