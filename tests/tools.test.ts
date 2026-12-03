import { describe, it, expect } from "vitest";
import { registry } from "../lib/tools/registry";

const run = (slug: string, over: Record<string, string> = {}) => {
  const c = registry[slug];
  const v = Object.fromEntries(c.fields.map((f) => [f.key, f.def]));
  return c.compute({ ...v, ...over });
};
const get = (r: any, l: string) => (r as { label: string; value: string }[]).find((x) => x.label === l)?.value;

describe("calculators", () => {
  it("compute known examples", () => {
    let r: any;

r = run("vat-calculator");            expect(get(r,"Total including tax")).toBe("216.00");
r = run("vat-calculator",{mode:"remove",amount:"120",rate:"20"}); expect(get(r,"Amount before tax")).toBe("100.00");
r = run("profit-margin-calculator");  expect(get(r,"Profit margin")).toBe("33.33%"); expect(get(r,"Markup")).toBe("50.00%");
r = run("discount-calculator");       expect(get(r,"Final price")).toBe("60.00");
r = run("markup-calculator");         expect(get(r,"Selling price")).toBe("140.00"); expect(get(r,"Resulting margin")).toBe("28.57%");
r = run("break-even-calculator");     expect(get(r,"Break-even units (rounded up)")).toBe("250");
r = run("loan-payment-calculator");   expect(get(r,"Monthly payment")).toBe("396.02");
r = run("compound-interest-calculator",{p:"10000",r:"5",y:"10",n:"12",c:"0"}); expect(get(r,"Future value")).toBe("16,470.09");
r = run("invoice-tax-calculator");    expect(get(r,"Invoice total")).toBe("1,321.00");
r = run("freelance-project-rate-calculator"); expect(get(r,"Suggested project price")).toBe("2,550.00");
r = run("business-expense-calculator"); expect(get(r,"Total per month")).toBe("5,000.00");
r = run("profit-and-loss-calculator"); expect(get(r,"Net profit")).toBe("21,000.00");
r = run("hourly-rate-calculator");    expect(get(r,"Hourly rate needed")).toBe("71.74");
r = run("recurring-invoice-calculator"); expect(get(r,"Billed per year")).toBe("6,000.00");
r = run("invoice-number-generator");  expect(get(r,"This invoice number")).toBe("INV-2026-0042");
r = run("business-budget-calculator"); expect(get(r,"Remaining")).toBe("3,000.00");

  });
  it("return an error string, never NaN, for invalid input", () => {
    for (const slug of Object.keys(registry)) {
      const c = registry[slug];
      const out = c.compute(Object.fromEntries(c.fields.map((f) => [f.key, "abc"])));
      expect(typeof out).toBe("string");
    }
  });
});
