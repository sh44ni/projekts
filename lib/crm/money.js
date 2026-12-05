import { currencyScale } from "./definitions.js";

export function decimal(value, places, label = "Amount") {
  const raw = String(value ?? "").trim();
  if (!/^\d+(?:\.\d+)?$/.test(raw) || raw.length > 24)
    throw Error(`${label} must be a nonnegative decimal.`);
  const [whole, part = ""] = raw.split(".");
  if (part.length > places)
    throw Error(`${label} allows at most ${places} decimal places.`);
  const result =
    BigInt(whole) * 10n ** BigInt(places) +
    BigInt(part.padEnd(places, "0") || 0);
  if (result > BigInt(Number.MAX_SAFE_INTEGER))
    throw Error(`${label} is too large.`);
  return Number(result);
}
export function toMinor(value, currency) {
  return decimal(value, currencyScale(currency));
}
export function fromMinor(value, currency) {
  const scale = currencyScale(currency),
    unit = 10n ** BigInt(scale),
    amount = BigInt(value);
  return `${amount / unit}${scale ? "." + (amount % unit).toString().padStart(scale, "0") : ""}`;
}
const halfUp = (value, divisor) => (value + divisor / 2n) / divisor;
export function calculateDocument(
  items,
  currency,
  discount = "0",
  taxRate = "0",
) {
  const scale = currencyScale(currency);
  if (!Array.isArray(items) || !items.length || items.length > 100)
    throw Error("Add between 1 and 100 line items.");
  const lines = items.map((item) => {
    const description = String(item.description || "").trim();
    if (!description || description.length > 500)
      throw Error("Each item needs a description of at most 500 characters.");
    const quantity = decimal(item.quantity ?? "1", 4, "Quantity");
    if (!quantity) throw Error("Quantity must be greater than zero.");
    const unitMinor = decimal(item.unitPrice, scale, "Unit price");
    const total = halfUp(BigInt(quantity) * BigInt(unitMinor), 10000n);
    if (total > BigInt(Number.MAX_SAFE_INTEGER))
      throw Error("Line total is too large.");
    return {
      description,
      quantity: String(item.quantity ?? "1"),
      unitMinor,
      totalMinor: Number(total),
    };
  });
  const subtotal = lines.reduce(
    (sum, item) => sum + BigInt(item.totalMinor),
    0n,
  );
  const discountMinor = BigInt(decimal(discount, scale, "Discount"));
  if (discountMinor > subtotal) throw Error("Discount exceeds the subtotal.");
  const rate = decimal(taxRate, 4, "Tax rate");
  if (rate > 1000000) throw Error("Tax rate cannot exceed 100%.");
  const tax = halfUp((subtotal - discountMinor) * BigInt(rate), 1000000n);
  const total = subtotal - discountMinor + tax;
  if (total > BigInt(Number.MAX_SAFE_INTEGER))
    throw Error("Document total is too large.");
  return {
    currency,
    lines,
    subtotalMinor: Number(subtotal),
    discountMinor: Number(discountMinor),
    taxRate: String(taxRate),
    taxMinor: Number(tax),
    totalMinor: Number(total),
  };
}
