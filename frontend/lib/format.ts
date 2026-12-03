const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** "₹4,499" from paise — the dashboard never does money arithmetic in floats. */
export function formatPaise(paise: number): string {
  return INR.format(Math.round(paise) / 100);
}

/**
 * "4499", "4,499" or "4499.50" → paise, or null when the input is not a usable
 * amount. Prices are stored as whole paise, so the value is rounded once here.
 */
export function rupeesToPaise(value: string): number | null {
  const cleaned = value.replace(/[₹,\s]/g, "");
  if (!cleaned) return null;

  const rupees = Number(cleaned);
  if (!Number.isFinite(rupees) || rupees < 0) return null;

  return Math.round(rupees * 100);
}

/**
 * 449900 → "4499" for a rupees input prefilled from stored paise.
 */
export function paiseToRupeesInput(paise: number): string {
  return String(Math.round(paise) / 100);
}

/**
 * Admin timestamps are shown in store time (IST) and formatted on the server,
 * so a server in UTC and a browser in IST cannot disagree during hydration.
 */
export function formatStoreTime(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}
