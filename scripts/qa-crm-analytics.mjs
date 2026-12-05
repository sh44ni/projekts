import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("../.perf/tools/node_modules/playwright");

const PORT = 3108;
const ORIGIN = `http://localhost:${PORT}`;
const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const RESULTS_DIR = path.resolve(process.cwd(), ".perf/results");
const QA_DB_PATH = path.join(RESULTS_DIR, "qa-crm.sqlite");
const QA_ADMIN_PASSWORD = "qa-crm-secret-2026";

const COORDINATOR_ARTIFACT_DIR =
  "C:\\Users\\imzee\\.gemini\\antigravity\\brain\\e8d4da30-4dde-4059-be8b-abebc0d58964";
const SCREENSHOT_DIR =
  process.env.CRM_SCREENSHOT_DIR ||
  (fs.existsSync(COORDINATOR_ARTIFACT_DIR)
    ? COORDINATOR_ARTIFACT_DIR
    : RESULTS_DIR);

// gpt-5.4-mini pricing (USD per 1M tokens)
const PRICE_INPUT_PER_M = 0.75;
const PRICE_CACHED_INPUT_PER_M = 0.075;
const PRICE_OUTPUT_PER_M = 4.5;
const HARD_BUDGET_CAP_USD = 0.1;
const MAX_API_CALLS = 6;

const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

function cleanupSqliteFiles(basePath) {
  for (const suffix of ["", "-wal", "-shm"]) {
    const target = `${basePath}${suffix}`;
    if (fs.existsSync(target)) {
      try {
        fs.unlinkSync(target);
      } catch {
        // Ignore transient lock before retry
      }
    }
  }
}

async function waitForServer(url, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for production server at ${url}`);
}

function killServerTree(child) {
  if (!child || !child.pid) return;
  try {
    child.kill();
  } catch {
    // ignore
  }
  if (process.platform === "win32") {
    try {
      execFileSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
    } catch {
      // Process already exited
    }
  }
}

function checkNoNonFiniteInJson(value, trail = "overview") {
  if (typeof value === "number") {
    assert(Number.isFinite(value), `Non-finite number at ${trail}: ${value}`);
    return;
  }
  if (typeof value === "string") {
    assert(
      !/\bNaN\b|\bInfinity\b/.test(value),
      `NaN/Infinity string token at ${trail}: ${value}`,
    );
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) =>
      checkNoNonFiniteInJson(item, `${trail}[${idx}]`),
    );
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      checkNoNonFiniteInJson(v, `${trail}.${k}`);
    }
  }
}

async function seedHistoricalMultiPeriodTelemetry(baseNowMs) {
  process.env.CRM_DB_PATH = QA_DB_PATH;
  const crmDb = await import("../lib/crm-db.js");

  const routes = [
    "/",
    "/services/custom-software-development",
    "/services/mvp-development",
    "/services/ai-automation",
    "/case-studies/glitz-and-glamour-studio",
    "/about",
  ];

  // 1. Seed Previous 7D Period (7.3 to 13.7 days ago): 18 sessions across Organic/Direct/Referral + 1 lead + 2 chats
  const prevChannels = [
    { referrer: "https://www.google.com/", utmSource: "", utmMedium: "" }, // Organic Search
    { referrer: "", utmSource: "", utmMedium: "" }, // Direct
    {
      referrer: "https://clutch.co/profile/projekts-vision",
      utmSource: "clutch",
      utmMedium: "referral",
    }, // Referral
  ];

  for (let i = 0; i < 18; i++) {
    const daysAgo = 7.4 + (i % 7) * 0.88 + (i % 3) * 0.09;
    const tsIso = new Date(
      baseNowMs - Math.round(daysAgo * DAY_MS),
    ).toISOString();
    const ch = prevChannels[i % prevChannels.length];
    const entry = routes[i % routes.length];
    const secondPath = routes[(i + 2) % routes.length];
    const isEngaged = i % 3 !== 0;
    const scrollPct = isEngaged ? (i % 2 === 0 ? 75 : 50) : 25;

    const events = [
      {
        event_type: "pageview",
        path: entry,
        scroll_pct: scrollPct,
        duration_ms: isEngaged ? 42000 + (i % 5) * 9000 : 6000,
        created_at: tsIso,
      },
    ];
    if (isEngaged && i % 2 === 0) {
      events.push({
        event_type: "pageview",
        path: secondPath,
        scroll_pct: 75,
        duration_ms: 28000,
        created_at: new Date(Date.parse(tsIso) + 35000).toISOString(),
      });
    }
    if (i < 5) {
      events.push({
        event_type: "cta_click",
        path: entry,
        scroll_pct: 75,
        duration_ms: 5000,
        created_at: new Date(Date.parse(tsIso) + 50000).toISOString(),
      });
    }

    crmDb.recordAnalyticsBatch({
      visitorId: `v_prev_${i + 1}`,
      sessionId: `s_prev_${i + 1}`,
      nowIso: tsIso,
      sessionMeta: {
        startedAt: tsIso,
        entryPath: entry,
        referrer: ch.referrer,
        utmSource: ch.utmSource,
        utmMedium: ch.utmMedium,
        deviceType: i % 4 === 0 ? "mobile" : "desktop",
        deviceTier: i % 5 === 0 ? "mid" : "high",
        os: i % 4 === 0 ? "iOS" : "Windows",
        browser: i % 4 === 0 ? "Safari" : "Chrome",
        country: i % 3 === 0 ? "OM" : i % 3 === 1 ? "Americas" : "PK",
        timezone:
          i % 3 === 0
            ? "Asia/Muscat"
            : i % 3 === 1
              ? "America/New_York"
              : "Asia/Karachi",
      },
      events,
    });
  }

  const prevLeadIso = new Date(
    baseNowMs - Math.round(10.2 * DAY_MS),
  ).toISOString();
  crmDb.createOrUpdateLead({
    createdAt: prevLeadIso,
    visitorId: "v_prev_1",
    sessionId: "s_prev_1",
    source: "contact_form",
    status: "contacted",
    priority: "warm",
    owner: "Christian Lavalle",
    estimatedValue: 18500,
    name: "Marcus Vance",
    email: "marcus@pacificfreight.io",
    company: "Pacific Freight Ops",
    serviceSlug: "custom-software-development",
    brief: "Dispatch & customs document portal for West Coast warehousing.",
    pagePath: "/services/custom-software-development",
    referrer: "https://www.google.com/",
    country: "Americas",
  });

  for (let c = 0; c < 2; c++) {
    const chatIso = new Date(
      baseNowMs - Math.round((9.1 + c * 2.2) * DAY_MS),
    ).toISOString();
    const cid = `cs_prev_${c + 1}`;
    crmDb.upsertChatSession({
      id: cid,
      visitorId: `v_prev_${c + 2}`,
      sessionId: `s_prev_${c + 2}`,
      startedAt: chatIso,
      updatedAt: chatIso,
      pathname: "/services/mvp-development",
      detectedService: "mvp-development",
      deviceType: "desktop",
      country: "Americas",
    });
    crmDb.appendChatMessage({
      chatSessionId: cid,
      role: "user",
      visibleContent: "How quickly can you scope a B2B SaaS MVP?",
      createdAt: chatIso,
    });
    crmDb.appendChatMessage({
      chatSessionId: cid,
      role: "assistant",
      visibleContent:
        "Focused MVPs typically ship in ~6 weeks on PostgreSQL and Next.js.",
      latencyMs: 840,
      approxTokens: 48,
      createdAt: new Date(Date.parse(chatIso) + 1200).toISOString(),
    });
  }

  // 2. Seed Current 7D Historical Window (0.35 to 6.6 days ago): 29 sessions across all 7 days
  // (+ 3 live HTTP /api/analytics/collect sessions right after server boot = 32 pre-Playwright sessions)
  const currProfiles = [
    {
      referrer: "https://www.google.com/",
      utmSource: "google",
      utmMedium: "organic",
      utmCampaign: "",
      tz: "Asia/Muscat",
      country: "OM",
      deviceType: "desktop",
      deviceTier: "high",
      os: "macOS",
      browser: "Chrome",
    },
    {
      referrer: "https://www.google.com/",
      utmSource: "google",
      utmMedium: "cpc",
      utmCampaign: "mvp-q4",
      hasClickId: true,
      tz: "America/New_York",
      country: "Americas",
      deviceType: "desktop",
      deviceTier: "high",
      os: "Windows",
      browser: "Chrome",
    },
    {
      referrer: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      tz: "Asia/Karachi",
      country: "PK",
      deviceType: "mobile",
      deviceTier: "low",
      os: "Android",
      browser: "Chrome",
    },
    {
      referrer: "https://www.linkedin.com/",
      utmSource: "linkedin",
      utmMedium: "social",
      utmCampaign: "founder-case-study",
      tz: "Asia/Muscat",
      country: "OM",
      deviceType: "mobile",
      deviceTier: "mid",
      os: "iOS",
      browser: "Safari",
    },
    {
      referrer: "https://github.com/",
      utmSource: "partner-newsletter",
      utmMedium: "referral",
      utmCampaign: "q4-architecture",
      tz: "Europe/London",
      country: "GB",
      deviceType: "tablet",
      deviceTier: "mid",
      os: "iOS",
      browser: "Safari",
    },
  ];

  const scrollMilestones = [50, 75, 100, 75, 50, 25];

  for (let i = 0; i < 29; i++) {
    const dayBucket = i % 7; // spreads across days 0..6
    const hoursJitter = (i * 3.7) % 18;
    const ageMs = Math.round(
      dayBucket * 0.92 * DAY_MS + (hoursJitter + 2) * HOUR_MS,
    );
    const tsIso = new Date(baseNowMs - ageMs).toISOString();
    const prof = currProfiles[i % currProfiles.length];
    const entry = routes[i % routes.length];
    const nextRoute = routes[(i + 1) % routes.length];
    const scroll = scrollMilestones[i % scrollMilestones.length];

    const events = [
      {
        event_type: "pageview",
        path: entry,
        scroll_pct: scroll,
        duration_ms: scroll >= 50 ? 54000 + (i % 6) * 11000 : 7500,
        created_at: tsIso,
      },
      {
        event_type: "scroll_depth",
        path: entry,
        scroll_pct: scroll,
        duration_ms: 8000,
        created_at: new Date(Date.parse(tsIso) + 14000).toISOString(),
      },
    ];

    if (i % 2 === 0) {
      events.push({
        event_type: "pageview",
        path: nextRoute,
        scroll_pct: 75,
        duration_ms: 36000,
        created_at: new Date(Date.parse(tsIso) + 42000).toISOString(),
      });
    }
    if (i % 3 === 0) {
      events.push({
        event_type: "cta_click",
        path: entry,
        scroll_pct: scroll,
        duration_ms: 4000,
        created_at: new Date(Date.parse(tsIso) + 60000).toISOString(),
      });
    }
    if (i % 5 === 0) {
      events.push({
        event_type: "brief_typed",
        path: "/",
        scroll_pct: 100,
        duration_ms: 12000,
        created_at: new Date(Date.parse(tsIso) + 75000).toISOString(),
      });
    }

    crmDb.recordAnalyticsBatch({
      visitorId: `v_curr_${i + 1}`,
      sessionId: `s_curr_${i + 1}`,
      nowIso: tsIso,
      sessionMeta: {
        startedAt: tsIso,
        entryPath: entry,
        referrer: prof.referrer,
        utmSource: prof.utmSource,
        utmMedium: prof.utmMedium,
        utmCampaign: prof.utmCampaign,
        hasClickId: Boolean(prof.hasClickId),
        deviceType: prof.deviceType,
        deviceTier: prof.deviceTier,
        os: prof.os,
        browser: prof.browser,
        country: prof.country,
        timezone: prof.tz,
      },
      events,
    });
  }

  // Seed 1 unconverted High-Intent chat session (2 days ago) so AI Chat Inbox shows both Converted & High Intent
  const hiChatIso = new Date(
    baseNowMs - Math.round(1.8 * DAY_MS),
  ).toISOString();
  crmDb.upsertChatSession({
    id: "cs_curr_high_intent",
    visitorId: "v_curr_2",
    sessionId: "s_curr_2",
    startedAt: hiChatIso,
    updatedAt: hiChatIso,
    pathname: "/services/ai-automation",
    detectedService: "ai-automation",
    extractedRequirements:
      "Automated vendor invoice extraction into PostgreSQL with finance Slack sign-off.",
    deviceType: "desktop",
    country: "Americas",
    utmSource: "google",
  });
  crmDb.appendChatMessage({
    chatSessionId: "cs_curr_high_intent",
    role: "user",
    visibleContent:
      "We process 600 vendor PDFs weekly and want human approval before ERP posting.",
    createdAt: hiChatIso,
  });
  crmDb.appendChatMessage({
    chatSessionId: "cs_curr_high_intent",
    role: "assistant",
    visibleContent:
      "We build schema-validated extraction queues with confidence thresholds and Slack approval checkpoints before Postgres/ERP writes.",
    rawTag:
      "[[LEAD:ai-automation|600 weekly vendor PDFs with human approval before ERP posting]]",
    latencyMs: 920,
    approxTokens: 74,
    createdAt: new Date(Date.parse(hiChatIso) + 1400).toISOString(),
  });

  crmDb.closeCrmDb();
}

async function main() {
  fs.mkdirSync(RESULTS_DIR, { recursive: true });
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  cleanupSqliteFiles(QA_DB_PATH);

  if (
    fs.existsSync(".env.local") &&
    typeof process.loadEnvFile === "function"
  ) {
    process.loadEnvFile(".env.local");
  }
  const secretKey = (process.env.OPENAI_API_KEY || "").trim();
  assert(
    secretKey.length >= 20,
    "OPENAI_API_KEY must be present in .env.local for live consultative QA",
  );
  const secretProbe = secretKey.slice(0, 18);

  const knowledge = await import("../lib/probo-chat-knowledge.js");
  const sysPrompt = String(knowledge.PROBO_SYSTEM_PROMPT || "");
  assert(
    sysPrompt.length >= 4096,
    "Expected PROBO_SYSTEM_PROMPT >= 4096 chars for automatic caching",
  );

  const budget = {
    calls: 0,
    estInputTokens: 0,
    estCachedTokens: 0,
    estOutputTokens: 0,
    conservativeMaxUsd: 0,
    expectedActualUsd: 0,
    ledger: [],
  };

  function recordChatSpend(label, inputChars, outputChars) {
    budget.calls += 1;
    const conservativeIn =
      Math.ceil((sysPrompt.length + inputChars) / 3.5) + 24;
    const conservativeOut = Math.ceil(outputChars / 3.5) + 12;
    const worstCaseUsd =
      (conservativeIn * PRICE_INPUT_PER_M) / 1e6 +
      (conservativeOut * PRICE_OUTPUT_PER_M) / 1e6;

    const sysTokens = Math.ceil(sysPrompt.length / 4);
    const msgTokens = Math.ceil(inputChars / 4) + 20;
    const outTokens = Math.ceil(outputChars / 4) + 8;
    const cachedTokens = budget.calls > 1 && sysTokens >= 1024 ? sysTokens : 0;
    const uncachedTokens = sysTokens - cachedTokens + msgTokens;
    const expectedUsd =
      (uncachedTokens * PRICE_INPUT_PER_M) / 1e6 +
      (cachedTokens * PRICE_CACHED_INPUT_PER_M) / 1e6 +
      (outTokens * PRICE_OUTPUT_PER_M) / 1e6;

    budget.estInputTokens += sysTokens + msgTokens;
    budget.estCachedTokens += cachedTokens;
    budget.estOutputTokens += outTokens;
    budget.conservativeMaxUsd += worstCaseUsd;
    budget.expectedActualUsd += expectedUsd;
    budget.ledger.push({
      call: budget.calls,
      label,
      inTokens: sysTokens + msgTokens,
      cachedTokens,
      outTokens,
      expectedUsd: Number(expectedUsd.toFixed(6)),
      worstCaseUsd: Number(worstCaseUsd.toFixed(6)),
    });

    assert(
      budget.conservativeMaxUsd <= HARD_BUDGET_CAP_USD,
      `QA BUDGET CAP EXCEEDED: $${budget.conservativeMaxUsd.toFixed(5)} > $${HARD_BUDGET_CAP_USD}`,
    );
    assert(
      budget.calls <= MAX_API_CALLS,
      `Exceeded MAX_API_CALLS (${MAX_API_CALLS})`,
    );
  }

  console.log(
    "[1/6] Seeding 14-day multi-period comparative telemetry into isolated QA SQLite...",
  );
  const baseNowMs = Date.now();
  await seedHistoricalMultiPeriodTelemetry(baseNowMs);

  console.log(
    `[2/6] Spawning production Next.js server on ${ORIGIN} with isolated CRM_DB_PATH...`,
  );
  const serverProc = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "apps/control", "-p", String(PORT)],
    {
      cwd: process.cwd(),
      env: {
        ...process.env,
        NODE_ENV: "production",
        CRM_DB_PATH: QA_DB_PATH,
        CRM_ADMIN_PASSWORD: QA_ADMIN_PASSWORD,
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  let serverLogs = "";
  serverProc.stdout.on("data", (d) => {
    serverLogs += d.toString();
  });
  serverProc.stderr.on("data", (d) => {
    serverLogs += d.toString();
  });

  let browser = null;

  try {
    await waitForServer(`${ORIGIN}/robots.txt`);

    // =========================================================================
    // 1. Auth & SEO Isolation Checks
    // =========================================================================
    console.log(
      "[3/6] Verifying Auth & SEO Isolation + Live /api/analytics/collect & Overview Math...",
    );
    const robotsRes = await fetch(`${ORIGIN}/robots.txt`);
    assert.equal(robotsRes.status, 200, "Expected GET /robots.txt 200");
    const robotsTxt = await robotsRes.text();
    assert(
      /Disallow:\s*\/crm(\s|$)/m.test(robotsTxt),
      `robots.txt missing Disallow: /crm:\n${robotsTxt}`,
    );

    const publicHomeRes = await fetch(`${ORIGIN}/`);
    assert.equal(publicHomeRes.status, 200, "Expected GET / 200");
    const publicHomeHtml = await publicHomeRes.text();
    assert(
      !publicHomeHtml.includes(".crm-shell"),
      "Public / HTML must not inline CRM styles",
    );

    for (const ep of [
      "/api/crm/overview",
      "/api/crm/leads",
      "/api/crm/chats",
      "/api/crm/leads/export",
    ]) {
      const unauth = await fetch(`${ORIGIN}${ep}`);
      assert.equal(
        unauth.status,
        401,
        `Unauthenticated GET ${ep} must return 401, got ${unauth.status}`,
      );
    }

    const wrongAuthRes = await fetch(`${ORIGIN}/api/crm/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: "wrong-password-attempt" }),
    });
    assert.equal(
      wrongAuthRes.status,
      401,
      `Wrong password must return 401, got ${wrongAuthRes.status}`,
    );

    const rightAuthRes = await fetch(`${ORIGIN}/api/crm/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: QA_ADMIN_PASSWORD }),
    });
    assert.equal(
      rightAuthRes.status,
      200,
      `Right password must return 200, got ${rightAuthRes.status}`,
    );
    const setCookieHeader = rightAuthRes.headers.get("set-cookie") || "";
    assert(
      setCookieHeader.includes("pv_crm_session=") &&
        /HttpOnly/i.test(setCookieHeader),
      `Expected HttpOnly pv_crm_session Set-Cookie, got: ${setCookieHeader}`,
    );
    const sessionCookie = setCookieHeader.split(";")[0].trim();

    // Send 3 live HTTP beacons to /api/analytics/collect across Muscat, Karachi, New York & low/mid/high tiers
    const liveBeacons = [
      {
        ua: "Mozilla/5.0 (Linux; Android 13; Infinix X6831) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
        visitorId: "v_curr_30",
        sessionId: "s_curr_30",
        sessionMeta: {
          entryPath: "/",
          referrer: "https://www.google.com/",
          utmSource: "google",
          utmMedium: "cpc",
          utmCampaign: "mvp-q4",
          hasClickId: true,
          deviceType: "mobile",
          deviceTier: "low",
          timezone: "Asia/Karachi",
          screenW: 360,
        },
        events: [
          {
            event_type: "pageview",
            path: "/",
            scroll_pct: 50,
            duration_ms: 48000,
          },
          {
            event_type: "scroll_depth",
            path: "/",
            scroll_pct: 50,
            duration_ms: 6000,
          },
        ],
      },
      {
        ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
        visitorId: "v_curr_31",
        sessionId: "s_curr_31",
        sessionMeta: {
          entryPath: "/services/custom-software-development",
          referrer: "https://www.google.com.om/",
          deviceType: "mobile",
          deviceTier: "mid",
          timezone: "Asia/Muscat",
          screenW: 390,
        },
        events: [
          {
            event_type: "pageview",
            path: "/services/custom-software-development",
            scroll_pct: 75,
            duration_ms: 62000,
          },
          {
            event_type: "cta_click",
            path: "/services/custom-software-development",
            scroll_pct: 75,
            duration_ms: 5000,
          },
        ],
      },
      {
        ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        visitorId: "v_curr_32",
        sessionId: "s_curr_32",
        sessionMeta: {
          entryPath: "/case-studies/glitz-and-glamour-studio",
          referrer: "https://x.com/",
          utmSource: "x",
          utmMedium: "social",
          deviceType: "desktop",
          deviceTier: "high",
          timezone: "America/New_York",
          screenW: 1440,
        },
        events: [
          {
            event_type: "pageview",
            path: "/case-studies/glitz-and-glamour-studio",
            scroll_pct: 100,
            duration_ms: 91000,
          },
        ],
      },
    ];

    for (const b of liveBeacons) {
      const cRes = await fetch(`${ORIGIN}/api/analytics/collect`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": b.ua,
        },
        body: JSON.stringify({
          visitorId: b.visitorId,
          sessionId: b.sessionId,
          sessionMeta: b.sessionMeta,
          events: b.events,
        }),
      });
      assert.equal(cRes.status, 200, "Expected /api/analytics/collect 200");
      const cJson = await cRes.json();
      assert.equal(cJson.ok, true, "Expected /api/analytics/collect ok: true");
      assert(cJson.insertedEvents >= 1, "Expected insertedEvents >= 1");
    }

    // Verify Lighthouse & /crm beacons are skipped cleanly
    const botRes = await fetch(`${ORIGIN}/api/analytics/collect`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 Chrome-Lighthouse",
      },
      body: JSON.stringify({
        visitorId: "v_bot",
        sessionId: "s_bot",
        events: [{ path: "/" }],
      }),
    });
    const botJson = await botRes.json();
    assert.equal(
      botJson.skipped,
      true,
      "Expected Chrome-Lighthouse UA to be skipped",
    );

    const crmPathRes = await fetch(`${ORIGIN}/api/analytics/collect`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        visitorId: "v_op",
        sessionId: "s_op",
        sessionMeta: { entryPath: "/crm" },
        events: [{ path: "/crm" }],
      }),
    });
    const crmPathJson = await crmPathRes.json();
    assert.equal(
      crmPathJson.skipped,
      true,
      "Expected /crm self-telemetry to be skipped",
    );

    // Verify exact Comparative Analytics Overview Math (32 current sessions vs 18 previous sessions)
    const ovBeforeRes = await fetch(
      `${ORIGIN}/api/crm/overview?preset=7d&compare=prev_period`,
      {
        headers: { Cookie: sessionCookie },
      },
    );
    assert.equal(ovBeforeRes.status, 200, "Expected GET /api/crm/overview 200");
    const ovBefore = await ovBeforeRes.json();
    assert.equal(ovBefore.ok, true, "Expected overview.ok === true");
    checkNoNonFiniteInJson(ovBefore);

    assert.equal(
      ovBefore.kpis.sessions.previous,
      18,
      `Expected 18 previous sessions, got ${ovBefore.kpis.sessions.previous}`,
    );
    assert.equal(
      ovBefore.kpis.sessions.current,
      32,
      `Expected 32 current sessions, got ${ovBefore.kpis.sessions.current}`,
    );
    assert.equal(
      ovBefore.kpis.sessions.deltaPct,
      77.8,
      `Expected +77.8% session delta, got ${ovBefore.kpis.sessions.deltaPct}`,
    );
    assert.equal(
      ovBefore.kpis.leads.previous,
      1,
      `Expected 1 previous lead, got ${ovBefore.kpis.leads.previous}`,
    );
    assert.equal(ovBefore.funnel.length, 5, "Expected 5 funnel stages");
    assert.equal(ovBefore.channels.length, 5, "Expected 5 canonical channels");
    assert.equal(
      ovBefore.heatmap.length,
      168,
      "Expected 168 (7x24) heatmap slots",
    );
    assert(
      ovBefore.campaigns.some(
        (c) =>
          c.campaign === "mvp-q4" &&
          c.source === "google" &&
          c.medium === "cpc",
      ),
      "Expected Paid Ads campaign utm_campaign=mvp-q4 in overview.campaigns",
    );
    for (const countryCode of ["OM", "PK", "Americas"]) {
      assert(
        ovBefore.devices.countries.some(
          (c) => c.key === countryCode && c.count >= 1,
        ),
        `Expected country ${countryCode} in overview.devices.countries`,
      );
    }
    for (const tierKey of ["low", "mid", "high"]) {
      assert(
        ovBefore.devices.tiers.some((t) => t.key === tierKey && t.count >= 1),
        `Expected hardware tier ${tierKey} in overview.devices.tiers`,
      );
    }

    // =========================================================================
    // 2. Real Playwright Visitor Attribution + #contact Submission + Consultative AI Lead Capture
    // =========================================================================
    console.log(
      "[4/6] Running real Playwright UTM #contact visitor + Live gpt-5.4-mini 3-Beat Consultative Lead Capture...",
    );
    browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
    });

    // 2A. Real Visitor on /?utm_source=google&utm_medium=cpc&utm_campaign=spring-mvp submitting #contact
    {
      const visitorCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const vPage = await visitorCtx.newPage();
      const vErrors = [];
      vPage.on("pageerror", (err) => vErrors.push(err.message));

      const beaconPromise = vPage.waitForResponse(
        (res) =>
          res.url().includes("/api/analytics/collect") &&
          res.request().method() === "POST",
        { timeout: 10000 },
      );

      await vPage.goto(
        `${ORIGIN}/?intro=0&utm_source=google&utm_medium=cpc&utm_campaign=spring-mvp`,
        { waitUntil: "domcontentloaded" },
      );
      const beaconRes = await beaconPromise;
      assert.equal(
        beaconRes.status(),
        200,
        "Expected real browser AnalyticsTracker initial beacon 200",
      );

      await vPage.locator("#contact").scrollIntoViewIfNeeded();
      await vPage.fill("#contact-name", "Nadia Al-Harthy");
      await vPage.fill("#contact-email", "nadia@springlogistics.com");
      await vPage.selectOption("#contact-project-type", "mvp-development");
      await vPage.fill("#contact-phone", "+968 9123 4567");
      await vPage.fill(
        "#contact-message",
        "Need a 6-week B2B fleet dispatch MVP with driver check-ins and customer ETA links.",
      );

      const contactSubPromise = vPage.waitForResponse(
        (res) =>
          res.url().endsWith("/api/contact") &&
          res.request().method() === "POST",
        { timeout: 15000 },
      );
      await vPage.click('#contact button[type="submit"]');
      const contactSubRes = await contactSubPromise;
      assert.equal(
        contactSubRes.status(),
        200,
        "Expected #contact POST /api/contact 200",
      );
      const contactSubJson = await contactSubRes.json();
      assert.equal(
        contactSubJson.ok,
        true,
        "Expected #contact response ok: true",
      );
      assert(
        Number(contactSubJson.leadId) >= 1,
        "Expected leadId from POST /api/contact",
      );

      await vPage.waitForSelector(".pv-contact-success", { timeout: 5000 });
      assert.deepEqual(
        vErrors,
        [],
        `Visitor page errors: ${vErrors.join("; ")}`,
      );
      await visitorCtx.close();
    }

    // 2B. Live gpt-5.4-mini Consultative 3-Beat In-Chat Lead Capture (Tariq Al-Said)
    let tariqLead = null;
    {
      const chatCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const cPage = await chatCtx.newPage();
      const cErrors = [];
      cPage.on("pageerror", (err) => cErrors.push(`pageerror: ${err.message}`));
      cPage.on("console", (msg) => {
        if (msg.type() === "error")
          cErrors.push(`console.error: ${msg.text()}`);
      });

      await cPage.goto(`${ORIGIN}/?intro=0`, { waitUntil: "domcontentloaded" });
      const toggle = cPage.locator("[data-probo-chat-toggle]");
      await toggle.waitFor({ state: "visible", timeout: 10000 });
      await toggle.click();

      const panel = cPage.locator("[data-probo-chat-panel]");
      await panel.waitFor({ state: "visible", timeout: 5000 });

      // Attach strict MutationObserver asserting raw [[LEAD and [[CAPTURE NEVER flash in visible text
      await cPage.evaluate(() => {
        window.__rawTagFlashLog = [];
        const target = document.querySelector("[data-probo-chat-panel]");
        if (!target) return;
        const inspect = () => {
          const txt = target.innerText || "";
          if (txt.includes("[[LEAD") || txt.includes("[[CAPTURE")) {
            window.__rawTagFlashLog.push(txt.slice(-180));
          }
        };
        const obs = new MutationObserver(inspect);
        obs.observe(target, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        window.__rawTagObserver = obs;
      });

      const composer = panel.locator(".probo-chat-composer textarea");

      // Turn 1
      const turn1Prompt =
        "We run a property management firm in Oman and need custom tenant billing + maintenance software";
      const turn1ResPromise = cPage.waitForResponse(
        (res) =>
          res.url().endsWith("/api/chat") && res.request().method() === "POST",
        { timeout: 25000 },
      );
      await composer.fill(turn1Prompt);
      await composer.press("Enter");

      const turn1Res = await turn1ResPromise;
      assert.equal(
        turn1Res.status(),
        200,
        `Turn 1 /api/chat returned ${turn1Res.status()}`,
      );
      const turn1RawBody = await turn1Res.text();
      recordChatSpend(
        "Consultative Turn 1 (Oman Property Software)",
        turn1Prompt.length + 40,
        turn1RawBody.length,
      );
      assert(
        !turn1RawBody.includes(secretProbe) &&
          !turn1RawBody.includes("sk-proj-"),
        "Secret leak check failed on Turn 1",
      );
      assert(
        !turn1RawBody.includes("Project inquiry via Probo chat"),
        "Turn 1 hit offline fallback instead of live gpt-5.4-mini",
      );

      await cPage.waitForFunction(
        () => {
          try {
            const saved = JSON.parse(
              sessionStorage.getItem("pv_probo_chat_v1") || "{}",
            );
            const assistants = (saved.messages || []).filter(
              (m) => m.role === "assistant",
            );
            return assistants.length >= 1 && assistants[0].content.length > 35;
          } catch {
            return false;
          }
        },
        { timeout: 25000 },
      );

      const turn1Saved = await cPage.evaluate(() =>
        JSON.parse(sessionStorage.getItem("pv_probo_chat_v1") || "{}"),
      );
      const turn1AssistantText =
        turn1Saved.messages.find((m) => m.role === "assistant")?.content || "";
      assert(
        /telal|oman|lease|tenant|billing|maintenance|unit|property|portal|software/i.test(
          turn1AssistantText,
        ),
        `Turn 1 did not respond concretely to Oman property software inquiry: ${turn1AssistantText}`,
      );
      assert(
        /\?|how many|which|what|units|workflow|timeline|integrations|accounting|email|whatsapp/i.test(
          turn1AssistantText,
        ),
        `Turn 1 did not ask scoping/requirement discovery question(s): ${turn1AssistantText}`,
      );

      // Turn 2 — Visitor shares scoping answers + inline contact details WITHOUT opening any form!
      const turn2Prompt =
        "Around 350 units across 8 buildings, need WhatsApp/email lease reminders and accounting export in ~8 weeks. My name is Tariq Al-Said, send the scope to tariq@omanestates.om or +968 9455 1122";
      const turn2ResPromise = cPage.waitForResponse(
        (res) =>
          res.url().endsWith("/api/chat") && res.request().method() === "POST",
        { timeout: 25000 },
      );
      await composer.fill(turn2Prompt);
      await composer.press("Enter");

      const turn2Res = await turn2ResPromise;
      assert.equal(
        turn2Res.status(),
        200,
        `Turn 2 /api/chat returned ${turn2Res.status()}`,
      );
      const turn2RawBody = await turn2Res.text();
      recordChatSpend(
        "Consultative Turn 2 (Inline Lead Capture)",
        turn1Prompt.length +
          turn1AssistantText.length +
          turn2Prompt.length +
          60,
        turn2RawBody.length,
      );
      assert(
        !turn2RawBody.includes(secretProbe) &&
          !turn2RawBody.includes("sk-proj-"),
        "Secret leak check failed on Turn 2",
      );

      await cPage.waitForFunction(
        () => {
          try {
            const saved = JSON.parse(
              sessionStorage.getItem("pv_probo_chat_v1") || "{}",
            );
            const assistants = (saved.messages || []).filter(
              (m) => m.role === "assistant",
            );
            return assistants.length >= 2 && assistants[1].content.length > 25;
          } catch {
            return false;
          }
        },
        { timeout: 25000 },
      );
      await cPage.waitForTimeout(300);

      const flashLogs = await cPage.evaluate(
        () => window.__rawTagFlashLog || [],
      );
      const finalPanelText = await panel.innerText();
      assert.equal(
        flashLogs.length,
        0,
        `Raw [[LEAD or [[CAPTURE tag flashed during streaming: ${JSON.stringify(flashLogs)}`,
      );
      assert(
        !finalPanelText.includes("[[LEAD") &&
          !finalPanelText.includes("[[CAPTURE"),
        "Raw control tag remained visible in chat panel!",
      );
      assert.deepEqual(
        cErrors,
        [],
        `Chat browser errors: ${cErrors.join("; ")}`,
      );
      await chatCtx.close();

      // Verify Tariq's lead was automatically captured in SQLite via GET /api/crm/leads & GET /api/crm/chats/[id]
      const leadsRes = await fetch(`${ORIGIN}/api/crm/leads`, {
        headers: { Cookie: sessionCookie },
      });
      assert.equal(leadsRes.status, 200, "Expected GET /api/crm/leads 200");
      const leadsData = await leadsRes.json();
      assert.equal(leadsData.ok, true);

      tariqLead = (leadsData.items || []).find(
        (l) => l.email === "tariq@omanestates.om",
      );
      assert(
        tariqLead,
        "Expected Tariq Al-Said (tariq@omanestates.om) auto-captured in /api/crm/leads!",
      );
      assert.equal(
        tariqLead.source,
        "probo_chat_inline",
        `Expected Tariq lead source === 'probo_chat_inline', got ${tariqLead.source}`,
      );
      assert(
        /tariq/i.test(tariqLead.name || ""),
        `Expected Tariq's name extracted on lead, got "${tariqLead.name}"`,
      );
      assert(
        String(tariqLead.phone || "").includes("9455"),
        `Expected Tariq's Oman WhatsApp/phone extracted, got "${tariqLead.phone}"`,
      );
      assert(
        tariqLead.chat_session_id,
        "Expected linked chat_session_id on Tariq lead",
      );

      const nadiaLead = (leadsData.items || []).find(
        (l) => l.email === "nadia@springlogistics.com",
      );
      assert(
        nadiaLead,
        "Expected Nadia (#contact form) lead in /api/crm/leads",
      );
      assert.equal(nadiaLead.source, "contact_form");
      assert.equal(nadiaLead.utm_campaign, "spring-mvp");
      assert.equal(nadiaLead.channel, "Paid Ads");

      const chatDetailRes = await fetch(
        `${ORIGIN}/api/crm/chats/${encodeURIComponent(tariqLead.chat_session_id)}`,
        { headers: { Cookie: sessionCookie } },
      );
      assert.equal(
        chatDetailRes.status,
        200,
        "Expected GET /api/crm/chats/[id] 200",
      );
      const chatDetail = await chatDetailRes.json();
      assert.equal(chatDetail.ok, true);
      assert.equal(
        chatDetail.session.status,
        "converted",
        "Expected Tariq chat session status === converted",
      );
      assert.equal(
        chatDetail.messages.length,
        4,
        `Expected 4 messages in Tariq transcript, got ${chatDetail.messages.length}`,
      );
      assert(
        !chatDetail.messages.some(
          (m) =>
            m.visible_content.includes("[[LEAD") ||
            m.visible_content.includes("[[CAPTURE"),
        ),
        "Stored visible_content in chat_messages must have control tags stripped",
      );
    }

    // =========================================================================
    // 3. Executive /crm UI & SVG Graphs Verification (Desktop 1440x900)
    // =========================================================================
    console.log(
      "[5/6] Auditing /crm Executive Workspace on Desktop (1440x900)...",
    );
    const analyticsShotPath = path.join(
      SCREENSHOT_DIR,
      "crm-analytics-desktop.png",
    );
    const leadsShotPath = path.join(SCREENSHOT_DIR, "crm-leads-desktop.png");
    const chatsShotPath = path.join(SCREENSHOT_DIR, "crm-chats-desktop.png");
    const mobileShotPath = path.join(SCREENSHOT_DIR, "crm-mobile-390x844.png");

    {
      const crmCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const crmPage = await crmCtx.newPage();
      const crmErrors = [];
      crmPage.on("pageerror", (err) =>
        crmErrors.push(`pageerror: ${err.message}`),
      );
      crmPage.on("console", (msg) => {
        if (msg.type() === "error")
          crmErrors.push(`console.error: ${msg.text()}`);
      });

      await crmPage.goto(`${ORIGIN}/crm`, { waitUntil: "domcontentloaded" });
      const loginGate = crmPage.locator("[data-crm-login]");
      await loginGate.waitFor({ state: "visible", timeout: 10000 });

      // Verify public Probo launcher is hidden on /crm
      const proboVisibleOnCrm = await crmPage
        .locator("[data-probo-chat-toggle]")
        .isVisible()
        .catch(() => false);
      assert.equal(
        proboVisibleOnCrm,
        false,
        "Public Probo chat launcher must be hidden on /crm",
      );

      await crmPage.fill("#crm-admin-password", QA_ADMIN_PASSWORD);
      const initialOverviewWait = crmPage.waitForResponse(
        (res) =>
          res.url().includes("/api/crm/overview") && res.status() === 200,
        { timeout: 15000 },
      );
      await crmPage.click('[data-crm-login] button[type="submit"]');
      await crmPage
        .locator("[data-crm-shell]")
        .waitFor({ state: "visible", timeout: 10000 });
      await initialOverviewWait;

      // Switch presets: 7d -> 30d -> 24h -> 7d, and compare: prev_year -> prev_period
      for (const presetId of ["7d", "30d", "24h", "7d"]) {
        const waitOv = crmPage.waitForResponse(
          (res) =>
            res.url().includes("/api/crm/overview") &&
            res.url().includes(`preset=${presetId}`) &&
            res.status() === 200,
          { timeout: 10000 },
        );
        await crmPage.click(`[data-crm-preset="${presetId}"]`);
        await waitOv;
      }

      for (const cmpMode of ["prev_year", "prev_period"]) {
        const waitCmp = crmPage.waitForResponse(
          (res) =>
            res.url().includes("/api/crm/overview") &&
            res.url().includes(`compare=${cmpMode}`) &&
            res.status() === 200,
          { timeout: 10000 },
        );
        await crmPage.selectOption("[data-crm-compare-select]", cmpMode);
        await waitCmp;
      }
      await crmPage.waitForTimeout(250);

      // Assert all 7 analytics sections + SVG charts have non-zero bounding boxes
      const analyticsSelectors = [
        "[data-crm-analytics]",
        "[data-crm-kpis]",
        "[data-crm-timeseries] svg.crm-timeseries-svg",
        "[data-crm-funnel]",
        "[data-crm-channels]",
        "[data-crm-pages]",
        "[data-crm-devices] svg.crm-donut-svg",
        "[data-crm-heatmap]",
      ];
      for (const sel of analyticsSelectors) {
        const loc = crmPage.locator(sel).first();
        await loc.waitFor({ state: "visible", timeout: 5000 });
        const box = await loc.boundingBox();
        assert(
          box && box.width > 20 && box.height > 20,
          `Expected non-zero bounding box for ${sel}, got ${JSON.stringify(box)}`,
        );
      }

      const analyticsText = await crmPage.evaluate(
        () => document.body.innerText || "",
      );
      assert(
        !/\bNaN\b|\bInfinity\b|\bundefined\b/.test(analyticsText),
        `Detected NaN/Infinity/undefined in /crm Analytics text!`,
      );

      // Hover [data-crm-timeseries] svg to trigger interactive crosshair & tooltip
      const tsSvg = crmPage
        .locator("[data-crm-timeseries] svg.crm-timeseries-svg")
        .first();
      await tsSvg.scrollIntoViewIfNeeded();
      const tsBox = await tsSvg.boundingBox();
      await crmPage.mouse.move(
        tsBox.x + tsBox.width * 0.58,
        tsBox.y + tsBox.height * 0.45,
      );
      const tsTooltip = crmPage.locator("[data-crm-timeseries] .crm-tooltip");
      await tsTooltip.waitFor({ state: "visible", timeout: 5000 });
      const tipBox = await tsTooltip.boundingBox();
      assert(
        tipBox && tipBox.width > 80 && tipBox.height > 40,
        "Expected interactive timeseries tooltip bounds",
      );

      // Scroll back to top of Analytics so KPIs + Period Picker + Dual-Period Line Chart (with active hover tooltip) frame cleanly
      await crmPage.evaluate(() => window.scrollTo(0, 0));
      const tsBoxTop = await tsSvg.boundingBox();
      await crmPage.mouse.move(
        tsBoxTop.x + tsBoxTop.width * 0.62,
        tsBoxTop.y + tsBoxTop.height * 0.45,
      );
      await tsTooltip.waitFor({ state: "visible", timeout: 5000 });
      await crmPage.screenshot({ path: analyticsShotPath });

      // Switch to Leads Pipeline tab ([data-crm-leads])
      const waitLeadsList = crmPage.waitForResponse(
        (res) => res.url().includes("/api/crm/leads") && res.status() === 200,
        { timeout: 10000 },
      );
      await crmPage.click('[data-crm-tab="leads"]');
      await crmPage
        .locator("[data-crm-leads]")
        .waitFor({ state: "visible", timeout: 5000 });
      await waitLeadsList;

      const leadsTableText = await crmPage
        .locator("[data-crm-leads]")
        .innerText();
      assert(
        leadsTableText.includes("tariq@omanestates.om"),
        "Leads table missing Tariq inline AI lead",
      );
      assert(
        leadsTableText.includes("nadia@springlogistics.com"),
        "Leads table missing Nadia #contact form lead",
      );
      assert(
        !/\bNaN\b|\bInfinity\b|\bundefined\b/.test(leadsTableText),
        "Invalid token in Leads tab",
      );

      // Switch Table <-> Kanban
      await crmPage
        .getByRole("button", { name: "Kanban", exact: true })
        .click();
      const kanbanBoard = crmPage.locator(".crm-kanban-board");
      await kanbanBoard.waitFor({ state: "visible", timeout: 5000 });
      assert.equal(
        await crmPage.locator(".crm-kanban-col").count(),
        6,
        "Expected 6 Kanban stage columns",
      );

      await crmPage.getByRole("button", { name: "Table", exact: true }).click();
      await crmPage
        .locator(".crm-leads-table")
        .waitFor({ state: "visible", timeout: 5000 });

      // Click Tariq's lead row to open [data-crm-lead-drawer]
      const waitDossier = crmPage.waitForResponse(
        (res) =>
          res.url().includes(`/api/crm/leads/${tariqLead.id}`) &&
          res.status() === 200,
        { timeout: 10000 },
      );
      await crmPage
        .locator(".crm-leads-table tbody tr", {
          hasText: "tariq@omanestates.om",
        })
        .click();
      const drawer = crmPage.locator("[data-crm-lead-drawer]");
      await drawer.waitFor({ state: "visible", timeout: 5000 });
      await waitDossier;

      // Update status to 'scoping' & owner to 'Zeeshan Khan'
      await drawer.locator("#dossier-status").selectOption("scoping");
      await drawer.locator("#dossier-owner").selectOption("Zeeshan Khan");

      const waitPatch = crmPage.waitForResponse(
        (res) =>
          res.url().includes(`/api/crm/leads/${tariqLead.id}`) &&
          res.request().method() === "PATCH" &&
          res.status() === 200,
        { timeout: 10000 },
      );
      await drawer.getByRole("button", { name: "Save Changes" }).click();
      await waitPatch;
      await drawer
        .locator(".crm-ok-box", { hasText: "Saved lead dossier." })
        .waitFor({ state: "visible", timeout: 5000 });

      // Verify linked AI chat transcript renders inside the drawer
      const drawerText = await drawer.innerText();
      assert(
        drawerText.includes("Linked Probo AI Transcript (4 messages)"),
        `Expected 4-message linked AI transcript inside lead drawer, got:\n${drawerText.slice(0, 500)}`,
      );
      assert(
        drawerText.includes("350 units across 8 buildings"),
        "Expected Tariq message inside lead drawer transcript",
      );

      await crmPage.screenshot({ path: leadsShotPath });

      // Verify GET /api/crm/leads/export returns valid CSV with both leads + updated scoping/owner
      const csvRes = await fetch(`${ORIGIN}/api/crm/leads/export`, {
        headers: { Cookie: sessionCookie },
      });
      assert.equal(
        csvRes.status,
        200,
        "Expected GET /api/crm/leads/export 200",
      );
      assert(
        (csvRes.headers.get("content-type") || "").includes("text/csv"),
        "Expected text/csv content-type on leads export",
      );
      const csvText = await csvRes.text();
      assert(
        csvText.includes("tariq@omanestates.om"),
        "CSV export missing tariq@omanestates.om",
      );
      assert(
        csvText.includes("nadia@springlogistics.com"),
        "CSV export missing nadia@springlogistics.com",
      );
      assert(
        csvText.includes("probo_chat_inline"),
        "CSV export missing probo_chat_inline",
      );
      assert(
        csvText.includes("Zeeshan Khan") && csvText.includes("scoping"),
        "CSV export missing updated owner/stage",
      );

      // Jump directly from Lead Drawer -> AI Chat Inbox via "Open in AI Chat Inbox" button!
      const waitChatDetail = crmPage.waitForResponse(
        (res) =>
          res
            .url()
            .includes(
              `/api/crm/chats/${encodeURIComponent(tariqLead.chat_session_id)}`,
            ) && res.status() === 200,
        { timeout: 10000 },
      );
      await drawer
        .getByRole("button", { name: "Open in AI Chat Inbox" })
        .first()
        .click();
      await crmPage
        .locator("[data-crm-chats]")
        .waitFor({ state: "visible", timeout: 5000 });
      await waitChatDetail;
      await crmPage.waitForTimeout(250);

      const chatsPaneText = await crmPage
        .locator("[data-crm-chats]")
        .innerText();
      assert(
        chatsPaneText.includes("100 · Lead Captured") &&
          chatsPaneText.includes("Converted"),
        "AI Chat Inbox missing Converted / 100 · Lead Captured status",
      );
      assert(
        chatsPaneText.includes(`Linked to Lead #${tariqLead.id} (scoping)`),
        "AI Chat Inbox missing Linked to Lead #(scoping) badge",
      );
      assert(
        chatsPaneText.includes("AI Extracted Requirements") &&
          chatsPaneText.includes("350 units across 8 buildings"),
        "AI Chat Inbox missing extracted requirements or full message thread",
      );
      assert.equal(
        await crmPage
          .locator("[data-crm-chats] .crm-thread .crm-msg-row")
          .count(),
        4,
        "Expected all 4 transcript messages rendered in AI Chat Inbox thread",
      );
      assert(
        !/\bNaN\b|\bInfinity\b|\bundefined\b/.test(chatsPaneText),
        "Invalid token in Chats tab",
      );

      await crmPage.screenshot({ path: chatsShotPath });

      assert.deepEqual(
        crmErrors,
        [],
        `Desktop /crm browser errors:\n${crmErrors.join("\n")}`,
      );
      await crmCtx.close();
    }

    // =========================================================================
    // 4. Mobile /crm Verification (390x844)
    // =========================================================================
    console.log(
      "[6/6] Auditing /crm Mobile Layout & Zero Horizontal Overflow (390x844)...",
    );
    const mobileOverflowReport = {};
    {
      const mobCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      });
      const mobPage = await mobCtx.newPage();
      const mobErrors = [];
      mobPage.on("pageerror", (err) =>
        mobErrors.push(`mobile pageerror: ${err.message}`),
      );
      mobPage.on("console", (msg) => {
        if (msg.type() === "error")
          mobErrors.push(`mobile console.error: ${msg.text()}`);
      });

      await mobPage.goto(`${ORIGIN}/crm`, { waitUntil: "domcontentloaded" });
      await mobPage
        .locator("[data-crm-login]")
        .waitFor({ state: "visible", timeout: 10000 });
      const loginScrollW = await mobPage.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert(
        loginScrollW <= 390,
        `Mobile login overflow: scrollWidth=${loginScrollW} > 390`,
      );

      await mobPage.fill("#crm-admin-password", QA_ADMIN_PASSWORD);
      const waitMobOv = mobPage.waitForResponse(
        (res) =>
          res.url().includes("/api/crm/overview") && res.status() === 200,
        { timeout: 15000 },
      );
      await mobPage.click('[data-crm-login] button[type="submit"]');
      await mobPage
        .locator("[data-crm-shell]")
        .waitFor({ state: "visible", timeout: 10000 });
      await waitMobOv;

      // Switch to 7D on mobile and capture crisp mobile screenshot
      const waitMob7d = mobPage.waitForResponse(
        (res) => res.url().includes("preset=7d") && res.status() === 200,
        { timeout: 10000 },
      );
      await mobPage.click('[data-crm-preset="7d"]');
      await waitMob7d;
      await mobPage.waitForTimeout(250);

      mobileOverflowReport.analyticsScrollWidth = await mobPage.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert(
        mobileOverflowReport.analyticsScrollWidth <= 390,
        `Mobile Analytics tab overflow: scrollWidth=${mobileOverflowReport.analyticsScrollWidth} > 390`,
      );
      await mobPage.screenshot({ path: mobileShotPath });

      // Leads tab overflow check
      await mobPage.click('[data-crm-tab="leads"]');
      await mobPage
        .locator("[data-crm-leads]")
        .waitFor({ state: "visible", timeout: 5000 });
      await mobPage.waitForTimeout(250);
      mobileOverflowReport.leadsScrollWidth = await mobPage.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert(
        mobileOverflowReport.leadsScrollWidth <= 390,
        `Mobile Leads tab overflow: scrollWidth=${mobileOverflowReport.leadsScrollWidth} > 390`,
      );

      // Chats tab overflow check
      await mobPage.click('[data-crm-tab="chats"]');
      await mobPage
        .locator("[data-crm-chats]")
        .waitFor({ state: "visible", timeout: 5000 });
      await mobPage.waitForTimeout(250);
      mobileOverflowReport.chatsScrollWidth = await mobPage.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert(
        mobileOverflowReport.chatsScrollWidth <= 390,
        `Mobile Chats tab overflow: scrollWidth=${mobileOverflowReport.chatsScrollWidth} > 390`,
      );

      assert.deepEqual(
        mobErrors,
        [],
        `Mobile /crm browser errors:\n${mobErrors.join("\n")}`,
      );
      await mobCtx.close();
    }

    const summary = {
      timestamp: new Date().toISOString(),
      authAndSeo: {
        robotsDisallowCrm: true,
        unauthApi401: true,
        wrongPassword401: true,
        sessionHttpOnlyCookie: true,
      },
      comparativeAnalytics: {
        previous7dSessions: ovBefore.kpis.sessions.previous,
        current7dSeededSessions: ovBefore.kpis.sessions.current,
        sessionDeltaPct: ovBefore.kpis.sessions.deltaPct,
        funnelStages: ovBefore.funnel.length,
        channels: ovBefore.channels.length,
        heatmapSlots: ovBefore.heatmap.length,
      },
      consultativeLeadCapture: {
        capturedEmail: tariqLead.email,
        capturedName: tariqLead.name,
        capturedPhone: tariqLead.phone,
        source: tariqLead.source,
        chatSessionId: tariqLead.chat_session_id,
        rawBracketFlashCount: 0,
      },
      mobileViewport390x844: mobileOverflowReport,
      screenshots: {
        analyticsDesktop: analyticsShotPath,
        leadsDesktop: leadsShotPath,
        chatsDesktop: chatsShotPath,
        mobile390x844: mobileShotPath,
      },
      budget: {
        model: process.env.OPENAI_CHAT_MODEL || "gpt-5.4-mini",
        hardCapUsd: HARD_BUDGET_CAP_USD,
        totalApiCalls: budget.calls,
        estInputTokens: budget.estInputTokens,
        estCachedTokens: budget.estCachedTokens,
        estOutputTokens: budget.estOutputTokens,
        expectedActualUsd: Number(budget.expectedActualUsd.toFixed(5)),
        conservativeMaxUsd: Number(budget.conservativeMaxUsd.toFixed(5)),
        ledger: budget.ledger,
      },
    };

    const summaryPath = path.join(RESULTS_DIR, "crm-analytics-qa.json");
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
    console.log(
      "\n=== CRM, COMPARATIVE ANALYTICS & CONSULTATIVE AI QA PASSED ===",
    );
    console.log(
      `OpenAI Calls: ${summary.budget.totalApiCalls} | Expected Spend: $${summary.budget.expectedActualUsd} (Conservative Max: $${summary.budget.conservativeMaxUsd} / Cap: $0.10)`,
    );
    console.log(
      `Mobile 390x844 scrollWidths:`,
      JSON.stringify(mobileOverflowReport),
    );
    console.log(`Summary written to ${summaryPath}`);
  } catch (err) {
    console.error("\n=== CRM & ANALYTICS QA FAILED ===");
    console.error(err);
    if (serverLogs) {
      console.error("\n--- Recent Server Logs ---\n" + serverLogs.slice(-2500));
    }
    process.exitCode = 1;
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    killServerTree(serverProc);
    await new Promise((r) => setTimeout(r, 400));
    cleanupSqliteFiles(QA_DB_PATH);
  }
}

main();
