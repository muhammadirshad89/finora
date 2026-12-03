import { describe, it, expect } from "vitest";
import { calculateInvoice } from "../lib/finance/invoice-totals";
import { nextBillingDate } from "../lib/finance/recurrence";

describe("calculateInvoice", () => {
  it("computes subtotal, discount, tax and total", () => {
    const r = calculateInvoice([{ quantity: 2, unitPrice: 50, discountPercent: 10, taxPercent: 20 }], "USD");
    expect(r.subtotal).toBe(100); expect(r.discountTotal).toBe(10);
    expect(r.taxTotal).toBe(18); expect(r.total).toBe(108);
  });
  it("respects zero-decimal currencies", () => {
    expect(calculateInvoice([{ quantity: 3, unitPrice: 1000, taxPercent: 10 }], "JPY").total).toBe(3300);
  });
  it("total equals sum of line gross values", () => {
    const r = calculateInvoice([{ quantity: 3, unitPrice: 0.1, taxPercent: 7.5 }, { quantity: 1, unitPrice: 9.99, taxPercent: 7.5 }], "USD");
    expect(r.total).toBeCloseTo(r.lines.reduce((s, l) => s + l.gross, 0), 2);
  });
  it("rejects invalid input", () => {
    expect(() => calculateInvoice([{ quantity: -1, unitPrice: 1 }], "USD")).toThrow();
    expect(() => calculateInvoice([{ quantity: 1, unitPrice: 1, taxPercent: 150 }], "USD")).toThrow();
  });
});

describe("nextBillingDate", () => {
  it("clamps month end", () => {
    expect(nextBillingDate("2025-01-31", "monthly")).toBe("2025-02-28");
    expect(nextBillingDate("2024-01-31", "monthly")).toBe("2024-02-29");
  });
  it("handles quarterly, yearly, weekly, custom", () => {
    expect(nextBillingDate("2025-11-30", "quarterly")).toBe("2026-02-28");
    expect(nextBillingDate("2024-02-29", "yearly")).toBe("2025-02-28");
    expect(nextBillingDate("2025-01-01", "weekly")).toBe("2025-01-08");
    expect(nextBillingDate("2025-01-01", "custom", 45)).toBe("2025-02-15");
  });
});
