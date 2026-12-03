import { currencyDecimals } from "../../config/currencies";

/** Screen/print formatting with the currency symbol, e.g. $1,234.50 */
export function money(amount: number, currency: string): string {
  try { return new Intl.NumberFormat("en", { style: "currency", currency }).format(amount); }
  catch { return `${currency} ${amount.toFixed(currencyDecimals(currency))}`; }
}
/** PDF formatting uses ISO codes (USD 1,234.50) because standard PDF fonts cannot draw every currency symbol. */
export function moneyPdf(amount: number, currency: string): string {
  const d = currencyDecimals(currency);
  return `${currency} ${new Intl.NumberFormat("en", { minimumFractionDigits: d, maximumFractionDigits: d }).format(amount)}`;
}
export function fmtDate(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
export const qtyFmt = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 4 }).format(n);
