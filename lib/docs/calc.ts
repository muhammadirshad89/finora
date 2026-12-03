import { calculateInvoice, type InvoiceTotals } from "../finance/invoice-totals";
import type { DocData } from "./types";

export interface DocTotals extends InvoiceTotals { amountPaid: number; amountDue: number; error?: undefined }

/** Authoritative totals for any document type. Throws RangeError on invalid numbers (callers show a message). */
export function computeTotals(d: DocData): DocTotals {
  const t = calculateInvoice(d.items.map((i) => ({ quantity: i.qty, unitPrice: i.price, discountPercent: i.discount, taxPercent: i.tax })), d.currency);
  const paid = Math.min(Math.max(d.amountPaid || 0, 0), Number.MAX_SAFE_INTEGER);
  const due = Math.round((t.total - paid) * 1000) / 1000;
  return { ...t, amountPaid: paid, amountDue: due };
}

export function safeTotals(d: DocData): DocTotals | { error: string } {
  try { return computeTotals(d); } catch (e) { return { error: (e as Error).message } as { error: string }; }
}
