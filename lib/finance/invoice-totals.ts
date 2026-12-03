import { fromMinor, toMinor } from "./money";

export interface LineInput {
  quantity: number;
  unitPrice: number;
  /** Percentage discount on the line, 0-100. */
  discountPercent?: number;
  /** Tax rate percentage, 0-100. */
  taxPercent?: number;
}

export interface InvoiceTotals {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  total: number;
  lines: { net: number; discount: number; tax: number; gross: number }[];
}

/**
 * Server-side authoritative calculation. Works in integer minor units per line so
 * totals always equal the sum of displayed line values. Tax is exclusive (added on top).
 * This is a calculation helper, not tax advice.
 */
export function calculateInvoice(lines: LineInput[], currency: string): InvoiceTotals {
  let subtotal = 0, discountTotal = 0, taxTotal = 0;
  const out = lines.map((l) => {
    if (!(l.quantity >= 0) || !(l.unitPrice >= 0)) throw new RangeError("Quantity and unit price must be non-negative numbers");
    const d = l.discountPercent ?? 0, t = l.taxPercent ?? 0;
    if (d < 0 || d > 100 || t < 0 || t > 100) throw new RangeError("Percentages must be between 0 and 100");
    const gross = Math.round(l.quantity * toMinor(l.unitPrice, currency) * 1e6) / 1e6;
    const grossMinor = Math.round(gross);
    const discount = Math.round((grossMinor * d) / 100);
    const net = grossMinor - discount;
    const tax = Math.round((net * t) / 100);
    subtotal += grossMinor; discountTotal += discount; taxTotal += tax;
    return { net, discount, tax, gross: net + tax };
  });
  const total = subtotal - discountTotal + taxTotal;
  const f = (m: number) => fromMinor(m, currency);
  return {
    subtotal: f(subtotal), discountTotal: f(discountTotal), taxTotal: f(taxTotal), total: f(total),
    lines: out.map((x) => ({ net: f(x.net), discount: f(x.discount), tax: f(x.tax), gross: f(x.gross) })),
  };
}
