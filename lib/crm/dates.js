import { ensure } from "./core.js";
export function localInstant(value, timeZone, occurrence = "") {
  ensure(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value || ""),
    "Choose a local date and time.",
  );
  const parts = value.match(/\d+/g).map(Number),
    target = Date.UTC(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const local = (instant) => {
    const p = Object.fromEntries(
      formatter.formatToParts(new Date(instant)).map((x) => [x.type, x.value]),
    );
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  };
  const offsets = new Set(
    [-86400000, 0, 86400000].map((delta) => {
      const p = local(target + delta)
        .match(/\d+/g)
        .map(Number);
      return Date.UTC(p[0], p[1] - 1, p[2], p[3], p[4]) - (target + delta);
    }),
  );
  const candidates = [...offsets]
    .map((offset) => target - offset)
    .filter((instant) => local(instant) === value)
    .sort((a, b) => a - b);
  ensure(
    candidates.length,
    "This local time does not exist in the workspace timezone. Choose another time.",
  );
  ensure(
    candidates.length === 1 || ["earlier", "later"].includes(occurrence),
    "This local time occurs twice. Choose the earlier or later occurrence.",
  );
  return new Date(
    occurrence === "later" ? candidates.at(-1) : candidates[0],
  ).toISOString();
}
