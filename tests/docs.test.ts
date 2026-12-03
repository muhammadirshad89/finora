import { describe, it, expect } from "vitest";
import { emptyDoc, docSchema, newId } from "../lib/docs/types";
import { computeTotals, safeTotals } from "../lib/docs/calc";
import { exportJson, parseImport } from "../lib/storage/backup";
import { buildPdf } from "../lib/docs/pdf";

const sample = () => { const d = emptyDoc("invoice"); d.currency = "EUR"; d.amountPaid = 100;
  d.items = [{ id: newId(), name: "Design", description: "", qty: 2, price: 50, discount: 10, tax: 20 }, { id: newId(), name: "Hosting", description: "", qty: 1, price: 25, discount: 0, tax: 0 }]; return d; };

describe("document totals", () => {
  it("computes subtotal, discount, tax, total and amount due", () => {
    const t = computeTotals(sample());
    expect(t.subtotal).toBe(125); expect(t.discountTotal).toBe(10); expect(t.taxTotal).toBe(18); expect(t.total).toBe(133); expect(t.amountDue).toBe(33);
  });
  it("reports invalid numbers instead of throwing", () => {
    const d = sample(); d.items[0].qty = -1; expect("error" in safeTotals(d)).toBe(true);
  });
});

describe("backup import/export", () => {
  it("round-trips valid documents", () => {
    const d = sample(); const json = exportJson([{ id: "a", type: "invoice", title: "t", updatedAt: 1, data: d }]);
    const r = parseImport(json); expect(r.ok).toBe(true); if (r.ok) expect(r.docs[0].data.items).toHaveLength(2);
  });
  it("rejects garbage, wrong files and tampered data", () => {
    expect(parseImport("not json").ok).toBe(false);
    expect(parseImport(JSON.stringify({ hello: 1 })).ok).toBe(false);
    const bad = JSON.parse(exportJson([{ id: "a", type: "invoice", title: "t", updatedAt: 1, data: sample() }])); bad.documents[0].data.logo = "javascript:alert(1)";
    expect(parseImport(JSON.stringify(bad)).ok).toBe(false);
  });
  it("schema bounds percentages", () => { const d = sample(); d.items[0].tax = 500; expect(docSchema.safeParse(d).success).toBe(false); });
});

describe("pdf", () => {
  it("builds an A4 PDF and paginates long documents", async () => {
    const d = sample(); d.items = Array.from({ length: 60 }, (_, i) => ({ id: newId(), name: `Item ${i}`, description: "", qty: 1, price: 10, discount: 0, tax: 0 }));
    const r = await buildPdf(d); expect(r.pages).toBeGreaterThan(1); expect(new TextDecoder().decode(r.bytes.slice(0, 5))).toBe("%PDF-");
  });
  it("warns instead of failing on non-Latin text", async () => {
    const d = sample(); d.customer.name = "علی"; const r = await buildPdf(d); expect(r.warnings.length).toBe(1);
  });
});
