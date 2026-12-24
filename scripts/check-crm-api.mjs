// Owns an isolated loopback-only production server. Outgoing delivery/providers are disabled.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import net from "node:net";
import { randomUUID } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
const root = fs.mkdtempSync(path.join(os.tmpdir(), "projekts-crm-api-")),
  port = 3201,
  base = `http://127.0.0.1:${port}`;
await new Promise((resolve, reject) => {
  const probe = net.createServer();
  probe.once("error", reject);
  probe.listen(port, "127.0.0.1", () => probe.close(resolve));
});
const env = {
  ...process.env,
  CRM_DB_PATH: path.join(root, "api.sqlite"),
  CRM_DOCUMENTS_PATH: path.join(root, "private"),
  TELAL_PULSE_STATUS_FILE: path.join(root, "telal-pulse.json"),
  CRM_ADMIN_PASSWORD: "Isolated API setup password",
  CONTACT_WEBHOOK_URL: "",
  RESEND_API_KEY: "",
  OPENAI_API_KEY: "",
  NEXT_PUBLIC_APP_URL: base,
  CRM_APP_ORIGIN: base,
  LEGACY_SITE_HOSTS: '',
  SITE_NOINDEX: "1",
};
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "apps/control",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  { env, stdio: ["ignore", "pipe", "pipe"], windowsHide: true },
);
let output = "";
child.stdout.on("data", (b) => (output += b));
child.stderr.on("data", (b) => (output += b));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let checks = 0;
async function call(
  route,
  { cookie = "", method = "GET", body, headers = {}, raw = false } = {},
) {
  const response = await fetch(base + route, {
    method,
    headers: {
      ...(cookie ? { cookie } : {}),
      ...(body ? { "content-type": "application/json" } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  return {
    response,
    status: response.status,
    body: raw ? await response.text() : await response.json(),
  };
}
const expected = (result, status) => {
  assert.equal(result.status, status, JSON.stringify(result.body));
  checks++;
  return result;
};
const cookieOf = (result) =>
  result.response.headers.get("set-cookie").split(";")[0];
async function action(
  cookie,
  action,
  input,
  actionId = randomUUID(),
  status = 200,
) {
  return expected(
    await call("/api/crm/workspace", {
      cookie,
      method: "POST",
      body: { action, input, actionId },
    }),
    status,
  );
}
try {
  for (let n = 0; n < 100; n++) {
    if (child.exitCode !== null) throw Error(output);
    try {
      if ((await fetch(base + "/api/crm/auth")).ok) break;
    } catch {}
    await wait(200);
    if (n === 99) throw Error("Preview did not start.");
  }
  expected(await call("/api/crm/workspace?view=board"), 401);
  expected(await call("/api/crm/workspace?view=analytics-snapshot"), 401);
  expected(await call("/api/crm/leads/export"), 401);
  expected(await call("/api/crm/telal-pulse"), 401);
  const html = await call("/crm/leads", { raw: true });
  expected(html, 200);
  assert.match(html.body, /Sign in/);
  assert.match(html.body, /noindex/);
  assert.doesNotMatch(html.body, /SELECT|password_hash/);
  expected(
    await call("/api/crm/auth", {
      method: "POST",
      body: { password: env.CRM_ADMIN_PASSWORD },
      headers: { origin: "https://untrusted.example" },
    }),
    403,
  );
  const legacy = cookieOf(
    expected(
      await call("/api/crm/auth", {
        method: "POST",
        body: { password: env.CRM_ADMIN_PASSWORD },
        headers: { origin: base },
      }),
      200,
    ),
  );
  await action(
    legacy,
    "lead.create",
    { name: "Blocked legacy write" },
    randomUUID(),
    409,
  );
  const setup = await action(legacy, "owner.bootstrap", {
    name: "API QA Admin",
    email: "api-admin@example.test",
    password: "Fictional API admin password",
  });
  const admin = cookieOf(setup);
  const pulse = (cookie = admin) => call("/api/crm/telal-pulse", { cookie });
  assert.equal(expected(await pulse(), 200).body.state, "waiting");
  const pulseTime = new Date();
  const pulseFixture = {
    version: 1,
    checkedAt: pulseTime.toISOString(),
    intervalMinutes: 5,
    appHost: "system.telal.example",
    checks: ["website", "api", "pdf", "database", "storage"].map((id) => ({
      id,
      status: id === "pdf" ? "down" : "working",
      message: id === "pdf" ? "The PDF service could not be reached." : "Working.",
      downSince: id === "pdf" ? pulseTime.toISOString() : null,
    })),
    events: [],
  };
  fs.writeFileSync(env.TELAL_PULSE_STATUS_FILE, JSON.stringify(pulseFixture));
  const currentPulse = expected(await pulse(), 200);
  assert.equal(currentPulse.body.state, "current");
  assert.equal(currentPulse.body.checks.find(({ id }) => id === "pdf").message, "The PDF service could not be reached.");
  assert.match(currentPulse.response.headers.get("cache-control"), /no-store/);
  const servicesPage = expected(await call("/crm/services", { cookie: admin, raw: true }), 200);
  assert.match(servicesPage.body, /\/crm\/services/);
  fs.writeFileSync(env.TELAL_PULSE_STATUS_FILE, JSON.stringify({ ...pulseFixture, checkedAt: new Date(pulseTime.valueOf() - 20 * 60_000).toISOString() }));
  assert.equal(expected(await pulse(), 200).body.state, "stale");
  const meta = expected(
    await call("/api/crm/workspace?view=meta", { cookie: admin }),
    200,
  );
  assert.equal(meta.body.result.actor.legacy, false);
  assert.match(meta.response.headers.get("cache-control"), /no-store/);
  assert.match(meta.response.headers.get("x-robots-tag"), /noindex/);
  await action(admin, "user.create", {
    name: "API QA Sales",
    email: "api-sales@example.test",
    role: "sales",
    password: "Fictional API sales password",
  });
  const financeUser = (
    await action(admin, "user.create", {
      name: "API QA Finance",
      email: "api-finance@example.test",
      role: "finance",
      password: "Fictional API finance password",
    })
  ).body.result;
  const sales = cookieOf(
    expected(
      await call("/api/crm/auth", {
        method: "POST",
        body: {
          email: "api-sales@example.test",
          password: "Fictional API sales password",
        },
      }),
      200,
    ),
  );
  const finance = cookieOf(
    expected(
      await call("/api/crm/auth", {
        method: "POST",
        body: {
          email: "api-finance@example.test",
          password: "Fictional API finance password",
        },
      }),
      200,
    ),
  );
  expected(
    await call("/api/crm/workspace?view=settings", { cookie: sales }),
    403,
  );
  expected(await call("/api/crm/overview", { cookie: sales }), 403);
  expected(await pulse(sales), 200);
  expected(await pulse(finance), 200);
  for (const cookie of [sales, finance]) {
    expected(await call("/api/crm/workspace?view=analytics-snapshot", { cookie }), 403);
  }
  expected(
    await call("/api/crm/workspace?view=board", { cookie: finance }),
    403,
  );
  expected(await call("/api/crm/chats", { cookie: finance }), 403);
  expected(await call("/api/crm/leads/export", { cookie: finance }), 403);
  await action(
    admin,
    "lead.create",
    { name: "Cross-site blocked" },
    randomUUID(),
    200,
  );
  expected(
    await call("/api/crm/workspace", {
      cookie: admin,
      method: "POST",
      headers: { origin: "https://untrusted.example" },
      body: {
        action: "lead.create",
        input: { name: "No" },
        actionId: randomUUID(),
      },
    }),
    403,
  );
  expected(
    await call("/api/crm/workspace", {
      cookie: admin,
      method: "POST",
      body: {
        action: "lead.create",
        input: { name: "x".repeat(270000) },
        actionId: randomUUID(),
      },
    }),
    413,
  );
  const chatDb = new DatabaseSync(env.CRM_DB_PATH);
  const chatStamp = new Date().toISOString();
  chatDb
    .prepare(
      "INSERT INTO chat_sessions(id,started_at,updated_at,extracted_name,extracted_email,detected_service) VALUES(?,?,?,?,?,?)",
    )
    .run(
      "api-qa-chat",
      chatStamp,
      chatStamp,
      "Chat QA",
      "chat-api@example.test",
      "ai-automation",
    );
  chatDb
    .prepare(
      "INSERT INTO chat_messages(chat_session_id,created_at,role,visible_content) VALUES(?,?,?,?)",
    )
    .run(
      "api-qa-chat",
      chatStamp,
      "user",
      "Fictional transcript for conversion QA",
    );
  chatDb.close();
  expected(await call("/api/crm/chats/api-qa-chat", { cookie: sales }), 200);
  const chatAction = randomUUID(),
    chatBody = {
      name: "Chat QA",
      email: "chat-api@example.test",
      owner: "Zeeshan Khan",
      actionId: chatAction,
    };
  const converted = expected(
    await call("/api/crm/chats/api-qa-chat", {
      cookie: sales,
      method: "POST",
      body: chatBody,
    }),
    201,
  );
  const convertedAgain = expected(
    await call("/api/crm/chats/api-qa-chat", {
      cookie: sales,
      method: "POST",
      body: chatBody,
    }),
    200,
  );
  assert.equal(converted.body.lead.id, convertedAgain.body.lead.id);
  assert.ok(converted.body.lead.owner_id);
  const key = randomUUID(),
    payload = {
      name: "API workflow",
      email: "api-workflow@example.test",
      company: "Fictional API Client",
      phone: "+14155550133",
    };
  const first = (await action(sales, "lead.create", payload, key)).body.result,
    retry = (await action(sales, "lead.create", payload, key)).body.result;
  assert.equal(first.id, retry.id);
  await action(
    sales,
    "lead.create",
    { ...payload, name: "Different" },
    key,
    409,
  );
  let lead = (
    await action(sales, "lead.save", {
      id: first.id,
      version: first.version,
      currency: "OMR",
      amount: "12.345",
    })
  ).body.result;
  assert.equal(lead.amount_minor, 12345);
  await action(
    sales,
    "lead.move",
    { id: lead.id, version: first.version, stage: "contacted" },
    randomUUID(),
    409,
  );
  lead = (
    await action(sales, "lead.move", {
      id: lead.id,
      version: lead.version,
      stage: "scoping",
    })
  ).body.result;
  const contactBoard = expected(
    await call("/api/crm/workspace?view=board&stageGroup=in-contact", { cookie: sales }),
    200,
  ).body.result;
  assert.deepEqual(contactBoard.columns.map(({ id }) => id), ["contacted", "scoping"]);
  assert.ok(contactBoard.columns[1].items.some(({ id }) => id === lead.id));
  assert.equal(contactBoard.total, contactBoard.columns.reduce((sum, column) => sum + column.count, 0));
  let client = (
    await action(sales, "client.fromLead", {
      lead_id: lead.id,
      version: lead.version,
    })
  ).body.result;
  const readSms = async cookie => expected(await call("/api/crm/workspace?view=lead&id="+lead.id,{cookie}),200).body.result.sms;
  const clientSms = async cookie => expected(await call("/api/crm/workspace?view=client&id="+client.id,{cookie}),200).body.result.contacts[0].sms;
  assert.equal((await readSms(sales)).events, undefined);
  assert.equal(await clientSms(finance), undefined);
  const initial = await readSms(admin);
  assert.equal(initial.status, "unknown");
  assert.deepEqual(initial.events, []);
  const withdrawal = {...initial.target, source:"email", reason:"Fictional request #17"};
  await action(sales, "sms.withdraw", withdrawal, randomUUID(), 403);
  await action(finance, "sms.withdraw", withdrawal, randomUUID(), 403);
  await action(admin, "sms.withdraw", {...withdrawal, reason:""}, randomUUID(), 400);
  const withdrawalId = randomUUID();
  await action(admin, "sms.withdraw", withdrawal, withdrawalId);
  await action(admin, "sms.withdraw", withdrawal, withdrawalId);
  const withdrawn = await readSms(admin);
  assert.equal(withdrawn.events.length,1);
  assert.equal(withdrawn.events[0].reason,withdrawal.reason);
  assert.ok(withdrawn.events[0].actor_id);
  assert.equal((await clientSms(sales)).status,"revoked");
  await action(admin, "sms.grant", withdrawal, randomUUID(), 404);
  client = (
    await action(finance, "client.save", {
      ...client,
      billing_address: "API fixture address",
      currency: "OMR",
    })
  ).body.result;
  await action(admin, "business.save", {
    legalName: "Fictional API Issuer",
    address: "API fixture issuer",
    email: "issuer@example.test",
    timezone: "Asia/Karachi",
    approved: true,
  });
  await action(
    sales,
    "document.save",
    { kind: "invoice", client_id: client.id, currency: "OMR" },
    randomUUID(),
    403,
  );
  let proposal = (
    await action(sales, "document.save", {
      kind: "proposal",
      client_id: client.id,
      lead_id: lead.id,
      currency: "OMR",
      lineItems: [
        { description: "QA delivery", quantity: "2", unitPrice: "12.345" },
      ],
      scope: "Agreed scope",
      terms: "Reviewed QA terms",
    })
  ).body.result;
  proposal = (
    await action(sales, "document.transition", {
      id: proposal.id,
      version: proposal.version,
      status: "ready",
    })
  ).body.result;
  proposal = (
    await action(sales, "document.transition", {
      id: proposal.id,
      version: proposal.version,
      status: "sent",
    })
  ).body.result;
  proposal = (
    await action(sales, "document.transition", {
      id: proposal.id,
      version: proposal.version,
      status: "accepted",
    })
  ).body.result;
  const issueDate = meta.body.result.today;
  let invoice = (
    await action(finance, "document.save", {
      kind: "invoice",
      source_id: proposal.id,
      due_date: issueDate,
    })
  ).body.result;
  assert.equal(invoice.total_minor, 24690);
  const issueKey = randomUUID(),
    issuePayload = {
      id: invoice.id,
      version: invoice.version,
      status: "issued",
    };
  invoice = (
    await action(finance, "document.transition", issuePayload, issueKey)
  ).body.result;
  assert.equal(
    (await action(finance, "document.transition", issuePayload, issueKey)).body
      .result.number,
    invoice.number,
  );
  const paymentKey = randomUUID(),
    paymentInput = {
      document_id: invoice.id,
      version: invoice.version,
      amount: "10.000",
      paid_date: issueDate,
      method: "bank",
      reference: "API-QA-RECEIPT",
      verified: true,
    };
  invoice = (await action(finance, "payment.record", paymentInput, paymentKey))
    .body.result;
  const paymentRetry = (
    await action(finance, "payment.record", paymentInput, paymentKey)
  ).body.result;
  assert.equal(paymentRetry.paidMinor, 10000);
  assert.equal(invoice.balanceMinor, 14690);
  const form = new FormData();
  form.set("documentId", invoice.id);
  form.set("purpose", "receipt");
  form.set(
    "file",
    new Blob(["%PDF-1.4\nQA attachment\n%%EOF"], { type: "application/pdf" }),
    "qa-receipt.pdf",
  );
  const upload = await fetch(base + "/api/crm/files", {
    method: "POST",
    headers: { cookie: finance },
    body: form,
  });
  assert.equal(upload.status, 200);
  const file = (await upload.json()).result;
  expected(await call(`/api/crm/files?id=${file.id}`), 401);
  const download = expected(
    await call(`/api/crm/files?id=${file.id}`, { cookie: finance, raw: true }),
    200,
  );
  assert.match(download.body, /%PDF-/);
  assert.match(
    download.response.headers.get("content-disposition"),
    /attachment/,
  );
  assert.equal(
    download.response.headers.get("x-content-type-options"),
    "nosniff",
  );
  const deniedForm = new FormData();
  deniedForm.set("documentId", invoice.id);
  deniedForm.set(
    "file",
    new Blob(["%PDF-1.4\nDenied attachment"], { type: "application/pdf" }),
    "denied.pdf",
  );
  assert.equal(
    (
      await fetch(base + "/api/crm/files", {
        method: "POST",
        headers: { cookie: sales },
        body: deniedForm,
      })
    ).status,
    403,
  );
  expected(
    await call(`/crm/print/${invoice.id}`, { cookie: finance, raw: true }),
    200,
  );
  const unauthPrint = await call(`/crm/print/${invoice.id}`, { raw: true });
  assert.doesNotMatch(unauthPrint.body, /API-QA-RECEIPT|Fictional API Issuer/);
  const csv = expected(
    await call("/api/crm/leads/export?q=API%20workflow", {
      cookie: sales,
      raw: true,
    }),
    200,
  );
  assert.match(csv.body, /currency,amount_minor/);
  assert.match(csv.body, /OMR/);
  assert.match(csv.body, /legacy_estimate_currency_unconfirmed/);
  expected(
    await call("/api/crm/workspace?view=accounts", { cookie: finance }),
    200,
  );
  await action(admin, "accounts.post", {}, randomUUID(), 404);
  const intake = {
    submissionId: randomUUID(),
    name: "Public API regression",
    email: "public-api@example.test",
    phone: "+14155550199",
    projectType: "nextjs-seo-audit",
    message: "Isolated CRM release regression",
    visitorId: "api-qa",
    sessionId: "api-qa",
    pagePath: "/contact",
  };
  const pair = await Promise.all([
    call("/api/contact", { method: "POST", body: intake }),
    call("/api/contact", { method: "POST", body: intake }),
  ]);
  pair.forEach((r) => expected(r, 200));
  assert.equal(pair[0].body.leadId, pair[1].body.leadId);
  expected(await call("/api/analytics/collect", {
    method: "POST",
    body: {
      visitorId: "crm-api-pipeline-visitor",
      sessionId: "crm-api-pipeline-session",
      events: [{ type: "pageview", path: "/" }],
    },
  }), 200);
  const snapshot = expected(await call("/api/crm/workspace?view=analytics-snapshot&preset=30d", { cookie: admin }), 200);
  assert.match(snapshot.response.headers.get("cache-control"), /no-store/);
  assert.equal(snapshot.body.result.range.preset, "30d");
  assert.ok(snapshot.body.result.visitors >= 1);
  assert.equal(snapshot.body.result.trend.length, 30);
  assert.equal(snapshot.body.result.formLeads, 1);
  assert.ok(snapshot.body.result.channels.some((channel) => channel.name === "Direct" && channel.sessions > 0));
  expected(
    await call("/api/contact", {
      method: "POST",
      body: { ...intake, message: "Changed" },
    }),
    409,
  );
  const sql = new DatabaseSync(env.CRM_DB_PATH, { readOnly: true });
  assert.equal(
    sql.prepare("SELECT COUNT(*) n FROM leads WHERE email=?").get(intake.email)
      .n,
    1,
  );
  assert.equal(sql.prepare("SELECT COUNT(*) n FROM crm_payments").get().n, 1);
  assert.equal(
    sql.prepare("SELECT COUNT(*) n FROM crm_allocations").get().n,
    1,
  );
  sql.close();
  await action(admin, "user.update", { id: financeUser.id, active: false });
  expected(
    await call("/api/crm/workspace?view=meta", { cookie: finance }),
    401,
  );
  await action(admin, "legacy.disable", {});
  expected(await call("/api/crm/workspace?view=meta", { cookie: legacy }), 401);
  expected(
    await call("/api/crm/auth", { cookie: sales, method: "DELETE" }),
    200,
  );
  expected(await call("/api/crm/workspace?view=meta", { cookie: sales }), 401);
  // Public routes are verified against the separate website application.
  expected(await call('/api/health'), 200);
  expected(await call('/services', { raw: true }), 404);
  const result = {
    passed: true,
    publicQuality: 'separate website gate',
    checks,
    buildId: fs.readFileSync("apps/control/.next/BUILD_ID", "utf8").trim(),
    providers: "disabled",
    isolatedDatabase: env.CRM_DB_PATH,
    checkedAt: new Date().toISOString(),
  };
  fs.mkdirSync(".local-seo/crm-redesign", { recursive: true });
  fs.writeFileSync(
    ".local-seo/crm-redesign/api-gates.json",
    JSON.stringify(result, null, 2),
  );
  console.log(result);
} catch (error) {
  console.error(output.slice(-3000));
  throw error;
} finally {
  child.kill();
  await Promise.race([new Promise((r) => child.once("exit", r)), wait(4000)]);
}
