export type Interval = "weekly" | "monthly" | "quarterly" | "yearly" | "custom";

/** Add a billing interval to an ISO date (YYYY-MM-DD), clamping month-end (Jan 31 + 1 month = Feb 28/29). */
export function nextBillingDate(iso: string, interval: Interval, customDays = 0): string {
  const [y, m, d] = iso.split("-").map(Number);
  const addMonths = (n: number) => {
    const total = m - 1 + n;
    const ny = y + Math.floor(total / 12);
    const nm = ((total % 12) + 12) % 12;
    const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
    return new Date(Date.UTC(ny, nm, Math.min(d, last)));
  };
  const addDays = (n: number) => new Date(Date.UTC(y, m - 1, d + n));
  let r: Date;
  switch (interval) {
    case "weekly": r = addDays(7); break;
    case "monthly": r = addMonths(1); break;
    case "quarterly": r = addMonths(3); break;
    case "yearly": r = addMonths(12); break;
    case "custom":
      if (!Number.isInteger(customDays) || customDays < 1) throw new RangeError("customDays must be a positive integer");
      r = addDays(customDays); break;
  }
  return r.toISOString().slice(0, 10);
}
