import { readFile } from "node:fs/promises";

const defaultReport = "/var/lib/projekts-telal-pulse/status.json";
const ids = ["website", "api", "pdf", "database", "storage"];
const states = ["working", "down", "setup"];

function timestamp(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function issue(item) {
  return item && ids.includes(item.id) && states.includes(item.status)
    && typeof item.message === "string" && item.message.length > 0 && item.message.length <= 200;
}

export async function readTelalPulse({ filename = process.env.TELAL_PULSE_STATUS_FILE || defaultReport, now = Date.now() } = {}) {
  let value;
  try {
    value = JSON.parse(await readFile(/* turbopackIgnore: true */ filename, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return { state: "waiting" };
    if (error instanceof SyntaxError) return { state: "unavailable" };
    throw error;
  }

  if (value?.version !== 1 || !timestamp(value.checkedAt)
      || !Number.isInteger(value.intervalMinutes) || value.intervalMinutes < 1 || value.intervalMinutes > 60
      || !Array.isArray(value.checks) || value.checks.length !== ids.length
      || !value.checks.every(issue) || new Set(value.checks.map((check) => check.id)).size !== ids.length
      || !Array.isArray(value.events)) {
    return { state: "unavailable" };
  }

  const checked = Date.parse(value.checkedAt);
  const age = now - checked;
  const stale = age > value.intervalMinutes * 60_000 * 2.5 || age < -60_000;
  return {
    state: stale ? "stale" : "current",
    appHost: typeof value.appHost === "string" && /^[a-z0-9.-]{1,253}$/i.test(value.appHost) ? value.appHost : null,
    checkedAt: value.checkedAt,
    intervalMinutes: value.intervalMinutes,
    checks: value.checks.map(({ id, status, message, downSince }) => ({
      id, status, message, downSince: timestamp(downSince) ? downSince : null,
    })),
    events: value.events.filter((item) => issue(item) && ["down", "working"].includes(item.status) && timestamp(item.at)).slice(0, 30)
      .map(({ id, status, message, at }) => ({ id, status, message, at })),
  };
}
