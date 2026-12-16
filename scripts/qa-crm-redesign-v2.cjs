// Headless interaction gate. Only an isolated loopback fixture is allowed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require(
  process.env.PLAYWRIGHT_MODULE_PATH ||
    "../.perf/tools/node_modules/playwright",
);
const base = process.env.CRM_PREVIEW_URL || "http://127.0.0.1:3200";
assert.ok(
  ["127.0.0.1", "localhost", "[::1]"].includes(new URL(base).hostname),
  "Never run fixture mutations against production.",
);
const output = path.resolve(".local-seo/crm-redesign-v2/implementation");
fs.mkdirSync(output, { recursive: true });
const checks = [],
  errors = [],
  unique = Date.now().toString(36);
async function main() {
  const mode = process.env.CRM_VISUAL_MODE || "development";
  let stamp = null;
  if (mode === "production") {
    stamp = JSON.parse(fs.readFileSync("apps/control/.next/crm-release-stamp.json", "utf8"));
    const { crmSourceHash } = await import("./crm-release-files.mjs");
    assert.equal(
      stamp.sourceHash,
      crmSourceHash(),
      "Rebuild changed CRM sources before visual release checks.",
    );
  }
  const browser = await chromium.launch({
    headless: true,
    ...(process.platform === "win32"
      ? {
          executablePath:
            "C:/Program Files/Google/Chrome/Application/chrome.exe",
        }
      : {}),
  });
  let debugPage;
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: "reduce",
    });
    await context.route("**/*", (route) =>
      ["127.0.0.1", "localhost", "[::1]"].includes(
        new URL(route.request().url()).hostname,
      )
        ? route.continue()
        : route.abort(),
    );
    const page = await context.newPage();
    debugPage = page;
    page.on("pageerror", (e) => errors.push(e.message));
    const open = () => page.locator("dialog[open]");
    const shot = (name) =>
      page.screenshot({
        path: path.join(output, name + ".png"),
        fullPage: true,
      });
    const check = (name) => {
      checks.push(name);
      console.log("PASS", name);
    };
    const read = async (view, id) => {
      const response = await context.request.get(
        `${base}/api/crm/workspace?view=${view}&id=${id}`,
      );
      assert.equal(response.ok(), true);
      return (await response.json()).result;
    };
    const eventually = async (fn, predicate) => {
      let result;
      for (let i = 0; i < 50; i++) {
        result = await fn();
        if (predicate(result)) return result;
        await page.waitForTimeout(100);
      }
      throw Error("State did not settle: " + JSON.stringify(result));
    };
    const login = async (role = "admin") => {
      await page.goto(base + "/crm", { waitUntil: "networkidle" });
      await page
        .getByRole("textbox", { name: "Email", exact: true })
        .fill(role + "@example.test");
      await page
        .getByRole("textbox", { name: "Password", exact: true })
        .fill("Fictional workspace 2026");
      await page.getByRole("button", { name: "Sign in", exact: true }).click();
      await page
        .getByRole("heading", {
          name: role === "finance" ? "Invoices" : "Studio overview",
          exact: true,
        })
        .waitFor();
      if (role !== "finance")
        await page.locator(".cw-studio-lane h3").first().waitFor();
    };
    const goto = async (section) => {
      await page.goto(base + "/crm/" + section, { waitUntil: "networkidle" });
      await page
        .getByRole("heading", {
          name: section === "overview" ? "Studio overview" : section[0].toUpperCase() + section.slice(1),
          exact: true,
        })
        .waitFor();
    };
    await login();
    assert.equal(
      await page.locator(".cw-sidebar,.crm-chats-sidebar").count(),
      0,
    );
    assert.deepEqual(
      await page
        .locator(".cw-brand polygon")
        .evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).fill)),
      ["rgb(244, 244, 248)", "rgb(169, 169, 188)"],
    );
    assert.equal(
      await page.locator('script[src*="googletagmanager"]').count(),
      0,
    );
    check("named sign-in, original brand and private tracking isolation");
    const dock = page.getByRole("navigation", { name: "CRM modules", exact: true });
    const pipeline = page.getByRole("region", { name: "Lead pipeline", exact: true });
    assert.equal(await dock.getByRole("link").count(), 11);
    assert.equal(await dock.getByRole("link", {name:"Services", exact:true}).count(), 1);
    assert.equal(await dock.getByRole("link", { name: "Overview" }).getAttribute("aria-current"), "page");
    assert.deepEqual(await pipeline.locator("h3").allTextContents(), ["New Leads", "In Contact", "Proposal", "Active Job"]);
    assert.equal(await page.getByRole("heading", { name: /follow-ups/i }).count(), 0);
    await pipeline.getByRole("region", { name: "Active Job" }).getByRole("button").first().click();
    await open().getByRole("button", { name: "Edit lead", exact: true }).waitFor();
    await page.keyboard.press("Escape");
    await page.waitForURL((url) => !url.searchParams.has("lead"));
    await pipeline.getByRole("button", { name: /^Lost/ }).click();
    await page.getByText("Fictional QA closed deal", { exact: true }).waitFor();
    await pipeline.getByRole("button", { name: /^Lost/ }).click();
    await pipeline.getByRole("link", { name: "In Contact", exact: true }).click();
    await page.waitForURL(/stageGroup=in-contact/);
    const contactLane = page.locator('.cw-column[data-group="in-contact"]');
    await contactLane.locator('[data-stage="scoping"]').waitFor();
    assert.equal(await page.locator(".cw-column").count(), 1);
    assert.deepEqual(await contactLane.locator("[data-stage]").evaluateAll((stages) => stages.map((stage) => stage.dataset.stage)), ["contacted", "scoping"]);
    await dock.getByRole("link", { name: "Overview" }).click();
    const range = page.getByRole("combobox", { name: "Website analytics period", exact: true });
    await range.selectOption("30d");
    await page.getByRole("region", { name: "Website analytics", exact: true }).getByText("Unique visitors").waitFor();
    await page.getByRole("link", { name: "Full analytics" }).click();
    await page.getByRole("tab", { name: "Website analytics", exact: true, selected: true }).waitFor();
    assert.equal(await page.getByLabel("Report date range").inputValue(), "30d");
    await dock.getByRole("link", { name: "Overview" }).click();
    await pipeline.getByRole("button", { name: /Add lead/ }).click();
    await open().getByRole("heading", { name: "Add lead", exact: true }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByText("Unique visitors", { exact: true }).waitFor();
    await shot("studio-overview");
    check("live dashboard, four pipeline lanes, Lost view, grouped drill-down and analytics navigation");

    await page.setViewportSize({ width: 720, height: 844 });
    const launcher = page.getByRole("button", {
      name: "Open workspace navigation",
      exact: true,
    });
    await launcher.click();
    await open().waitFor();
    assert.equal(await open().count(), 1);
    assert.equal(await open().getByRole("link").count(), 11);
    assert.equal(await open().getByRole("link", {name:"Services", exact:true}).count(), 1);
    const box = await open().boundingBox();
    assert.ok(Math.abs(box.x + box.width / 2 - 360) < 2);
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press("Tab");
      assert.equal(
        await open().evaluate((e) => e.contains(document.activeElement)),
        true,
      );
    }
    await shot("modules-desktop");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => !document.querySelector("dialog[open]"));
    assert.equal(
      await launcher.evaluate((e) => e === document.activeElement),
      true,
    );
    check(
      "centered module chooser, focus containment, Escape and focus return",
    );
    await page.setViewportSize({ width: 1440, height: 1000 });
    await dock.getByRole("link", { name: "Leads", exact: true }).click();
    await page.waitForURL(/\/crm\/leads$/);
    await page.locator('.cw-column[data-group="won"]').waitFor();
    assert.deepEqual(await page.locator(".cw-column").evaluateAll((lanes) => lanes.map((lane) => lane.dataset.group)), ["new", "in-contact", "proposal", "won"]);
    await page.getByRole("button", { name: /^Lost/ }).click();
    await page.getByText("Fictional QA closed deal", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Back to pipeline", exact: true }).click();
    const sample = (await read("board")).columns.find((stage) => stage.id === "new").items.find((lead) => lead.company === "Harbor Systems");
    const sampleCard = page.locator(".cw-lead-card").filter({ hasText: sample.company });
    await sampleCard.dragTo(contactLane.locator("header"));
    await eventually(() => read("lead", sample.id), (lead) => lead.status === "contacted");
    const draggableSample = page.locator('.cw-lead-card[draggable="true"]').filter({ hasText: sample.company });
    await draggableSample.dragTo(contactLane.getByRole("button", { name: /^Scoping/ }));
    const scoped = await eventually(() => read("lead", sample.id), (lead) => lead.status === "scoping");
    await draggableSample.dragTo(contactLane.locator("header h2"));
    const moved = await eventually(() => read("lead", sample.id), (lead) => lead.version > scoped.version);
    assert.equal(moved.status, "scoping");
    check("shared Leads lanes, Lost reason and Contacted/Scoping drag destinations");

    await page.getByRole("button", { name: "Add lead", exact: true }).click();
    await open()
      .getByLabel("Name", { exact: true })
      .fill("V2 QA Contact " + unique);
    const company = "V2 Aster " + unique;
    await open().getByLabel("Company", { exact: true }).fill(company);
    await open()
      .getByLabel("Email", { exact: true })
      .fill("qa-" + unique + "@example.test");
    await open()
      .getByRole("button", { name: "Create lead", exact: true })
      .click();
    await page.waitForURL(/lead=\d+/);
    const leadId = new URL(page.url()).searchParams.get("lead");
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .waitFor();
    assert.equal(
      await open().getByLabel("Company", { exact: true }).count(),
      0,
    );
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .click();
    const corrected = company + " corrected";
    await open().getByLabel("Company", { exact: true }).fill(corrected);
    await page.keyboard.press("Escape");
    await open()
      .getByRole("button", { name: "Keep editing", exact: true })
      .click();
    assert.equal(
      await open().getByLabel("Company", { exact: true }).inputValue(),
      corrected,
    );
    check("summary-first lead and dirty-close keeps the draft");

    let failSave = true;
    const actionIds = [];
    await page.route("**/api/crm/workspace", async (route) => {
      const request = route.request();
      let body;
      try {
        body = request.postDataJSON();
      } catch {}
      if (body?.action === "lead.save") {
        actionIds.push(body.actionId);
        if (failSave) {
          failSave = false;
          await route.fulfill({
            status: 409,
            contentType: "application/json",
            body: JSON.stringify({
              error: "QA stale update: review and retry.",
            }),
          });
          return;
        }
      }
      await route.continue();
    });
    await open()
      .getByRole("button", { name: "Save changes", exact: true })
      .click();
    await open()
      .getByRole("alert")
      .filter({ hasText: "QA stale update" })
      .waitFor();
    assert.equal(
      await open().getByLabel("Company", { exact: true }).inputValue(),
      corrected,
    );
    await open()
      .getByRole("button", { name: "Save changes", exact: true })
      .click();
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .waitFor();
    assert.equal(actionIds.length, 2);
    assert.equal(actionIds[0], actionIds[1]);
    assert.equal((await read("lead", leadId)).company, corrected);
    await page.unroute("**/api/crm/workspace");
    check("stale save preserves fields and safely reuses the retry key");

    await open()
      .getByRole("button", { name: "Schedule follow-up", exact: true })
      .click();
    await open()
      .getByLabel("Next action", { exact: true })
      .fill("QA confirm scope " + unique);
    await open()
      .getByRole("button", { name: "Move lead", exact: true })
      .click();
    await open().getByRole("button", { name: "Cancel", exact: true }).click();
    assert.equal(
      await open().getByLabel("Next action", { exact: true }).inputValue(),
      "QA confirm scope " + unique,
    );
    await open()
      .getByLabel(/^Due ·/)
      .fill("2026-12-20T10:30");
    await open()
      .getByRole("button", { name: "Add follow-up", exact: true })
      .click();
    await open()
      .locator(".cw-task-list")
      .filter({ hasText: "QA confirm scope " + unique })
      .waitFor();
    await open()
      .getByRole("button", { name: "Close dialog", exact: true })
      .click();
    await page.waitForFunction(() => !document.querySelector("dialog[open]"));
    await page.locator(".cw-card-open").filter({ hasText: corrected }).click();
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .click();
    await open()
      .getByLabel("Company", { exact: true })
      .fill(corrected + " unsaved");
    await page.goBack();
    await open()
      .getByRole("heading", { name: "Leave unsaved changes?", exact: true })
      .waitFor();
    await open()
      .getByRole("button", { name: "Keep editing", exact: true })
      .click();
    assert.equal(
      await open().getByLabel("Company", { exact: true }).inputValue(),
      corrected + " unsaved",
    );
    await page.keyboard.press("Escape");
    await open()
      .getByRole("button", { name: "Discard changes", exact: true })
      .click();
    check("follow-up save and browser Back preserve unsaved record edits");

    await goto("invoices");
    await page
      .getByRole("button", { name: "New invoice", exact: true })
      .click();
    await page.locator("[data-workspace-canvas]").waitFor();
    await page
      .getByRole("button", { name: "Document settings", exact: true })
      .click();
    const clientSelect = open().getByLabel("Client", { exact: true });
    await eventually(
      () => clientSelect.locator("option").count(),
      (count) => count > 1,
    );
    const clientValue = await clientSelect
      .locator("option")
      .nth(1)
      .getAttribute("value");
    await clientSelect.selectOption(clientValue);
    await open().getByLabel("Currency", { exact: true }).selectOption("USD");
    if (
      await open()
        .getByRole("heading", {
          name: "Change document currency?",
          exact: true,
        })
        .count()
    )
      await open()
        .getByRole("button", { name: "Change currency", exact: true })
        .click();
    await open().getByLabel("Due date", { exact: true }).fill("2026-12-20");
    await open().getByRole("button", { name: "Done", exact: true }).click();
    await page
      .getByLabel("Document title", { exact: true })
      .fill("V2 QA invoice " + unique);
    await page
      .getByLabel("Item 1 description", { exact: true })
      .fill("Fictional implementation");
    await page.getByLabel("Item 1 quantity", { exact: true }).fill("2");
    await page.getByLabel("Item 1 unit price", { exact: true }).fill("100");
    await page.getByLabel("Fixed discount", { exact: true }).fill("10");
    await page.getByLabel("Tax rate (%)", { exact: true }).fill("5");
    await page
      .getByLabel("Reviewed terms", { exact: true })
      .fill("Fictional terms reviewed for local testing.");
    await page
      .locator("[data-workspace-canvas]")
      .evaluate((el) => (el.scrollTop = 0));
    await shot("document-composer");
    await page
      .getByRole("button", { name: "Close editor", exact: true })
      .click();
    await open()
      .getByRole("button", { name: "Keep editing", exact: true })
      .click();
    assert.equal(
      await page.getByLabel("Item 1 unit price", { exact: true }).inputValue(),
      "100",
    );
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await page.waitForURL(/document=/);
    const documentId = new URL(page.url()).searchParams.get("document");
    await open()
      .getByRole("button", { name: "Mark issued", exact: true })
      .waitFor();
    assert.equal((await read("document", documentId)).total_minor, 19950);
    check(
      "full document canvas, settings popup, exact tax/discount and draft preservation",
    );

    await open()
      .getByRole("button", { name: "Mark issued", exact: true })
      .click();
    await open()
      .getByRole("button", { name: "Review change", exact: true })
      .click();
    assert.equal((await read("document", documentId)).status, "draft");
    await open()
      .getByRole("button", { name: "Confirm issued", exact: true })
      .click();
    await eventually(
      () => read("document", documentId),
      (doc) => doc.status === "issued",
    );
    await open().getByRole("tab", { name: "Billing", exact: true }).click();
    await open()
      .getByRole("button", { name: "Record receipt / allocate", exact: true })
      .click();
    await open()
      .getByLabel(/^Amount received/)
      .fill("50");
    const reference = "V2-RECEIPT-" + unique;
    await open()
      .getByLabel("Unique receipt reference", { exact: true })
      .fill(reference);
    await open()
      .getByRole("checkbox", {
        name: "I verified this receipt against the actual payment evidence.",
        exact: true,
      })
      .check();
    await open()
      .getByRole("button", { name: "Review receipt / allocation", exact: true })
      .click();
    assert.equal((await read("document", documentId)).paidMinor, 0);
    await shot("receipt-review");
    await open()
      .getByRole("button", {
        name: "Confirm receipt / allocation",
        exact: true,
      })
      .click();
    await eventually(
      () => read("document", documentId),
      (doc) => doc.paidMinor === 5000,
    );
    await open().getByText("More actions", { exact: true }).click();
    await open()
      .getByRole("button", { name: "Issue credit", exact: true })
      .click();
    await open()
      .getByLabel(/^Credit amount/)
      .fill("20");
    await open()
      .getByLabel("Reason", { exact: true })
      .fill("Fictional local QA adjustment");
    await open()
      .getByRole("button", { name: "Review credit adjustment", exact: true })
      .click();
    assert.equal((await read("document", documentId)).creditMinor, 0);
    await open()
      .getByRole("button", { name: "Confirm credit adjustment", exact: true })
      .click();
    let invoice = await eventually(
      () => read("document", documentId),
      (doc) => doc.creditMinor === 2000,
    );
    assert.equal(invoice.balanceMinor, 12950);
    check("issue, receipt and credit reviews do not mutate until confirmed");
    const receipt = open()
      .locator(".cw-record-list>li")
      .filter({ hasText: reference })
      .filter({ has: page.getByText("Receipt actions", { exact: true }) });
    await receipt.getByText("Receipt actions", { exact: true }).click();
    await receipt
      .getByRole("button", { name: "Reverse receipt record", exact: true })
      .click();
    await open()
      .getByLabel("Reason", { exact: true })
      .fill("Fictional local QA reversal");
    await open().getByRole("button", { name: "Confirm", exact: true }).click();
    invoice = await eventually(
      () => read("document", documentId),
      (doc) => doc.paidMinor === 0,
    );
    assert.equal(invoice.balanceMinor, 17950);
    assert.equal(invoice.creditMinor, 2000);
    check(
      "receipt reversal retains credit/history and recalculates the invoice",
    );
    await open()
      .getByRole("button", { name: "Close dialog", exact: true })
      .click();

    await goto("settings");
    await page
      .getByRole("button", { name: "Edit business details", exact: true })
      .click();
    const initial = await open()
      .getByLabel("Business phone", { exact: true })
      .inputValue();
    await open()
      .getByLabel("Business phone", { exact: true })
      .fill("QA unsaved phone");
    await page.keyboard.press("Escape");
    await open()
      .getByRole("button", { name: "Keep editing", exact: true })
      .click();
    assert.equal(
      await open().getByLabel("Business phone", { exact: true }).inputValue(),
      "QA unsaved phone",
    );
    await page.keyboard.press("Escape");
    await open()
      .getByRole("button", { name: "Discard changes", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Edit business details", exact: true })
      .click();
    assert.equal(
      await open().getByLabel("Business phone", { exact: true }).inputValue(),
      initial,
    );
    await page.keyboard.press("Escape");
    check("settings edit dialog preserves a draft and discards without saving");

    await goto("clients");
    await page.getByRole("button", { name: /Add client/ }).click();
    const clientName = "V2 Meridian " + unique;
    await open().getByLabel("Client name", { exact: true }).fill(clientName);
    await open()
      .getByLabel("Billing email", { exact: true })
      .fill("client-" + unique + "@example.test");
    await open()
      .getByLabel("Billing address", { exact: true })
      .fill("1 Fictional Avenue");
    await open()
      .getByLabel("Default document currency", { exact: true })
      .selectOption("USD");
    await open()
      .getByRole("button", { name: "Save client", exact: true })
      .click();
    await page.waitForURL(/client=/);
    const newClientId = new URL(page.url()).searchParams.get("client");
    await open().getByRole("group", { name: "Client sections" }).getByRole("button", { name: /^Contacts/ }).click();
    assert.equal(await open().getByRole("tab", { name: "Contacts", exact: true }).getAttribute("aria-selected"), "true");
    await open()
      .getByRole("button", { name: /Add contact/ })
      .click();
    await open()
      .getByLabel("Name", { exact: true })
      .fill("Fictional billing contact");
    await open()
      .getByLabel("Email", { exact: true })
      .fill("contact-" + unique + "@example.test");
    await open()
      .getByRole("button", { name: "Save contact", exact: true })
      .click();
    await open()
      .getByText("Fictional billing contact", { exact: true })
      .waitFor();
    await open()
      .getByRole("button", { name: "Edit contact", exact: true })
      .click();
    await open()
      .getByLabel("Role or title", { exact: true })
      .fill("Finance contact");
    await open()
      .getByRole("button", { name: "Save contact", exact: true })
      .click();
    assert.equal(
      (await read("client", newClientId)).contacts[0].title,
      "Finance contact",
    );
    await page.keyboard.press("Escape");
    check(
      "client creation and centered contact correction retain linked identity",
    );
    await goto("proposals");
    await page
      .getByRole("button", { name: "New proposal", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Document settings", exact: true })
      .click();
    await open()
      .getByLabel("Client", { exact: true })
      .selectOption(newClientId);
    await open().getByRole("button", { name: "Done", exact: true }).click();
    await page
      .getByLabel("Document title", { exact: true })
      .fill("V2 QA proposal " + unique);
    await page
      .getByLabel("Scope and deliverables", { exact: true })
      .fill("Fictional CRM implementation and handover.");
    await page
      .getByLabel("Reviewed terms", { exact: true })
      .fill("Fictional reviewed terms.");
    await page
      .getByLabel("Item 1 description", { exact: true })
      .fill("Fictional implementation");
    await page.getByLabel("Item 1 unit price", { exact: true }).fill("100");
    await page.setViewportSize({ width: 360, height: 844 });
    await page
      .locator("[data-workspace-canvas]")
      .evaluate((el) => (el.scrollTop = 0));
    await shot("document-composer-mobile");
    const canvasFit = await page
      .locator("[data-workspace-canvas]")
      .evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
    assert.ok(canvasFit.scroll <= canvasFit.width);
    await page
      .getByRole("button", { name: "Document settings", exact: true })
      .click();
    await shot("document-settings-mobile");
    const settingsBox = await open().boundingBox();
    assert.ok(settingsBox.x >= 0 && settingsBox.x + settingsBox.width <= 360);
    await open().getByRole("button", { name: "Done", exact: true }).click();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await page.waitForURL(/document=/);
    const proposalId = new URL(page.url()).searchParams.get("document");
    const transition = async (button, next) => {
      await open().getByRole("button", { name: button, exact: true }).click();
      await open()
        .getByRole("button", { name: "Review change", exact: true })
        .click();
      await open()
        .getByRole("button", { name: "Confirm " + next, exact: true })
        .click();
    };
    await transition("Mark ready", "ready");
    await transition("Record external sending", "sent");
    await transition("Mark accepted", "accepted");
    assert.equal((await read("document", proposalId)).status, "accepted");
    await open()
      .getByRole("button", { name: "Create contract draft", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Document settings", exact: true })
      .click();
    await open()
      .getByLabel("Intended signer name", { exact: true })
      .fill("Fictional Signer");
    await open()
      .getByLabel("Intended signer email", { exact: true })
      .fill("signer@example.test");
    await open().getByRole("button", { name: "Done", exact: true }).click();
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await page.waitForURL(/\/contracts\?document=/);
    const contractId = new URL(page.url()).searchParams.get("document");
    assert.equal((await read("document", contractId)).total_minor, 10000);
    assert.equal((await read("document", contractId)).source_id, proposalId);
    await transition("Mark ready", "ready");
    await transition("Record external sending", "sent");
    await open().getByRole("tab", { name: "Files", exact: true }).click();
    await open()
      .getByLabel("Purpose", { exact: true })
      .selectOption("signature");
    await open()
      .getByLabel("File", { exact: true })
      .setInputFiles({
        name: "fictional-signed.pdf",
        mimeType: "application/pdf",
        buffer: Buffer.from("%PDF-1.4\nFictional local QA evidence\n%%EOF"),
      });
    await open()
      .getByRole("button", { name: "Upload private file", exact: true })
      .click();
    const fileLink = open().getByRole("link", {
      name: "fictional-signed.pdf",
      exact: true,
    });
    await fileLink.waitFor();
    const filePath = await fileLink.getAttribute("href");
    assert.equal((await context.request.get(base + filePath)).status(), 200);
    await open().getByRole("tab", { name: "Overview", exact: true }).click();
    await open()
      .getByRole("button", { name: "Record external signing", exact: true })
      .click();
    const evidence = open().getByLabel("Externally signed copy", {
      exact: true,
    });
    const evidenceId = await evidence
      .locator("option")
      .nth(1)
      .getAttribute("value");
    await evidence.selectOption(evidenceId);
    await open()
      .getByRole("button", { name: "Review change", exact: true })
      .click();
    await open()
      .getByRole("button", { name: "Confirm signed", exact: true })
      .click();
    assert.equal((await read("document", contractId)).status, "signed");
    await open()
      .getByRole("button", { name: "Create invoice draft", exact: true })
      .click();
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await page.waitForURL(/\/invoices\?document=/);
    const converted = await read(
      "document",
      new URL(page.url()).searchParams.get("document"),
    );
    assert.equal(converted.source_id, contractId);
    assert.equal(converted.total_minor, 10000);
    assert.equal(converted.status, "draft");
    check(
      "proposal acceptance, contract conversion, protected signing evidence and invoice conversion",
    );
    await goto("reports");
    await page
      .getByRole("tab", { name: "Website analytics", exact: true })
      .click();
    await page
      .getByRole("combobox", { name: "Report date range", exact: true })
      .selectOption("7d");
    await page.waitForLoadState("networkidle");
    await shot("website-analytics");
    await page.setViewportSize({ width: 390, height: 844 });
    const analyticsFit = await page.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    assert.ok(analyticsFit.scroll <= analyticsFit.width);
    await shot("website-analytics-mobile");
    await page.setViewportSize({ width: 1440, height: 1000 });
    check("mobile document canvas/settings and contextual website analytics");

    const fits = [];
    for (const section of [
      "overview",
      "leads",
      "clients",
      "proposals",
      "contracts",
      "invoices",
      "inbox",
      "reports",
      "settings",
      "accounts",
    ]) {
      await goto(section);
      await shot(section + "-desktop");
      if (section === "accounts")
        assert.equal(
          await page
            .getByRole("heading", {
              name: "Accounting is being developed",
              exact: true,
            })
            .isVisible(),
          true,
        );
      for (const width of [1280, 1024, 720, 390, 360, 320]) {
        await page.setViewportSize({ width, height: 844 });
        const fit = await page.evaluate(() => ({
          viewport: innerWidth,
          document: document.documentElement.scrollWidth,
        }));
        assert.ok(
          fit.document <= fit.viewport,
          section + " overflows at " + width,
        );
        fits.push({ section, ...fit });
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await shot(section + "-mobile");
      await page.setViewportSize({ width: 1440, height: 1000 });
    }
    check("all ten modules fit desktop/tablet/mobile; Accounts stays DIP");
    await goto("inbox");
    const chats = page.locator(".crm-chat-session-card");
    if (await chats.count()) {
      await chats.first().click();
      await open()
        .getByText("AI Extracted Requirements", { exact: true })
        .waitFor();
      assert.equal(await open().count(), 1);
      await shot("conversation-popup");
      await page.keyboard.press("Escape");
    }
    await goto("leads");
    await page.locator(".cw-card-open").filter({ hasText: corrected }).click();
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .waitFor();
    await shot("lead-overview");
    await page.setViewportSize({ width: 390, height: 844 });
    await open()
      .getByRole("button", { name: "Edit lead", exact: true })
      .waitFor();
    await shot("lead-popup-mobile");
    const mobileBox = await open().boundingBox();
    assert.ok(mobileBox.x >= 0 && mobileBox.x + mobileBox.width <= 390);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Filters", exact: true }).click();
    await open()
      .getByLabel("Owner", { exact: true })
      .selectOption("unassigned");
    await open()
      .getByRole("button", { name: "Apply filters", exact: true })
      .click();
    await page.waitForURL(/owner=unassigned/);
    await page.reload({ waitUntil: "networkidle" });
    assert.ok(page.url().includes("owner=unassigned"));
    check("conversation/record popups and URL-persisted mobile filters");

    await goto("leads");
    const card = page.locator(".cw-lead-card").filter({ hasText: corrected });
    await card.getByRole("button", { name: /^Move / }).click();
    await open().getByLabel("Stage", { exact: true }).selectOption("lost");
    await open()
      .getByRole("button", { name: "Move lead", exact: true })
      .click();
    assert.notEqual((await read("lead", leadId)).status, "lost");
    await open()
      .getByLabel("Lost reason", { exact: true })
      .fill("Fictional QA loss reason");
    await open()
      .getByRole("button", { name: "Move lead", exact: true })
      .click();
    await eventually(
      () => read("lead", leadId),
      (lead) => lead.status === "lost",
    );
    await page.goto(`${base}/crm/leads?lead=${leadId}`, {
      waitUntil: "networkidle",
    });
    await open().getByRole("button", { name: "Archive", exact: true }).click();
    await open().getByRole("button", { name: "Confirm", exact: true }).click();
    await eventually(
      () => read("lead", leadId),
      (lead) => Boolean(lead.archived_at),
    );
    await page.goto(`${base}/crm/leads?lead=${leadId}`, {
      waitUntil: "networkidle",
    });
    await open().getByRole("button", { name: "Restore", exact: true }).click();
    await open().getByRole("button", { name: "Confirm", exact: true }).click();
    await eventually(
      () => read("lead", leadId),
      (lead) => !lead.archived_at,
    );
    check(
      "touch/keyboard move requires a Lost reason; archive and restore retain the record",
    );

    await goto("leads");
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.keyboard.press("Control+k");
    await open()
      .getByLabel("Search clients, leads and documents", { exact: true })
      .fill("V2 QA invoice " + unique);
    const resultLink = open().locator(`a[href*="document=${documentId}"]`);
    await resultLink.waitFor();
    await resultLink.click();
    await page.waitForURL(/document=/);
    await open().getByRole("tab", { name: "Billing", exact: true }).waitFor();
    await page.keyboard.press("Escape");
    await page.route("**/api/crm/workspace?*", (route) => {
      if (new URL(route.request().url()).searchParams.get("view") === "board")
        return route.fulfill({
          status: 503,
          contentType: "application/json",
          body: JSON.stringify({ error: "QA temporary load failure" }),
        });
      return route.continue();
    });
    await goto("leads");
    await page
      .getByRole("alert")
      .filter({ hasText: "QA temporary load failure" })
      .waitFor();
    await shot("load-error");
    await page.unroute("**/api/crm/workspace?*");
    await page
      .getByRole("button", { name: "Refresh workspace", exact: true })
      .click();
    await page.locator(".cw-column h2").first().waitFor();
    check(
      "global search opens the correct record and failed loads recover with Refresh",
    );

    for (const role of ["sales", "finance"]) {
      await context.clearCookies();
      await page.setViewportSize({ width: 1440, height: 1000 });
      await login(role);
      assert.equal(
        await dock
          .getByRole("link", { name: "Settings", exact: true })
          .count(),
        0,
      );
      if (role === "finance") {
        assert.equal(
          await dock
            .getByRole("link", { name: "Leads", exact: true })
            .count(),
          0,
        );
        assert.equal(await dock.getByRole("link", { name: "Overview", exact: true }).count(), 0);
      } else {
        assert.equal(await page.getByRole("heading", { name: "Website analytics", exact: true }).count(), 0);
      }
      await goto("accounts");
      const denied = await context.request.get(
        base + "/api/crm/workspace?view=settings",
      );
      assert.equal(denied.status(), 403);
    }
    check("Sales/Finance navigation and server permission gates");
    assert.deepEqual(errors, []);
    const result = {
      passed: true,
      headless: true,
      mode,
      buildId: stamp?.buildId || null,
      sourceHash: stamp?.sourceHash || null,
      url: base,
      checkedAt: new Date().toISOString(),
      checks,
      viewportFits: fits,
      pageErrors: errors,
      fixtureOnly: true,
      deployed: false,
    };
    fs.writeFileSync(
      path.join(output, "visual-gates.json"),
      JSON.stringify(result, null, 2),
    );
    console.log(result);
  } catch (error) {
    if (debugPage) {
      await debugPage
        .screenshot({ path: path.join(output, "failure.png"), fullPage: true })
        .catch(() => {});
      fs.writeFileSync(
        path.join(output, "failure-text.txt"),
        await debugPage
          .locator("body")
          .innerText()
          .catch(() => ""),
      );
    }
    throw error;
  } finally {
    await browser.close();
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
