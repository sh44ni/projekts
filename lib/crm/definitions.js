export const STAGES = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "scoping", label: "Scoping" },
  { id: "proposal", label: "Proposal" },
  { id: "won", label: "Won" },
  { id: "lost", label: "Lost" },
];
export const DEFAULT_OWNERS = [
  "Zeeshan Khan",
  "Christian Lavalle",
  "Umar Farooq",
  "Bilal Ahmed",
];
export const MODULES = [
  { id: "leads", label: "Leads", group: "Workspace" },
  { id: "clients", label: "Clients", group: "Workspace" },
  { id: "proposals", label: "Proposals", group: "Commercial" },
  { id: "contracts", label: "Contracts", group: "Commercial" },
  { id: "invoices", label: "Invoices", group: "Commercial" },
  { id: "accounts", label: "Accounts", group: "Commercial", badge: "DIP" },
  { id: "inbox", label: "Inbox", group: "Insights" },
  { id: "reports", label: "Reports", group: "Insights" },
  { id: "settings", label: "Settings", group: "Manage" },
];
export function canAccess(role, module, write = false) {
  if (role === "admin") return true;
  if (module === "accounts") return !write;
  if (role === "sales")
    return (
      [
        "leads",
        "clients",
        "proposals",
        "contracts",
        "inbox",
        "reports",
      ].includes(module) ||
      (!write && module === "invoices")
    );
  if (role === "finance")
    return (
      ["clients", "invoices", "reports"].includes(module) ||
      (!write && ["proposals", "contracts"].includes(module))
    );
  return false;
}
export function formatMoney(minor, currency) {
  if (minor === null || minor === undefined || !currency)
    return "Not specified";
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      currencyDisplay: "code",
    }).format(Number(minor) / 10 ** currencyScale(currency));
  } catch {
    return `${minor} ${currency}`;
  }
}
export function currencyScale(currency) {
  if (!/^[A-Z]{3}$/.test(currency || "")) throw Error("Choose a currency.");
  if (!Intl.supportedValuesOf("currency").includes(currency))
    throw Error("Unsupported currency.");
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
  }).resolvedOptions().maximumFractionDigits;
}
