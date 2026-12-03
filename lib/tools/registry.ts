export type Field = { key: string; label: string; def: string; type?: "number" | "text" | "select"; options?: { v: string; l: string }[]; help?: string };
export type Row = { label: string; value: string };
export type Calc = { fields: Field[]; compute: (v: Record<string, string>) => Row[] | string };

const n = (v: string) => (v.trim() === "" ? NaN : Number(v));
const fmt = (x: number) => new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x);
const pct = (x: number) => `${fmt(x)}%`;
const bad = (...xs: number[]) => xs.some((x) => !Number.isFinite(x));
const NEED = "Enter valid numbers in every field.";
const NONNEG = "Values must not be negative.";

const taxCalc = (name: string): Calc => ({
  fields: [
    { key: "amount", label: "Amount", def: "200", help: "Price before tax (add mode) or total including tax (remove mode)" },
    { key: "rate", label: `${name} rate (%)`, def: "8" },
    { key: "mode", label: "Mode", def: "add", type: "select", options: [{ v: "add", l: `Add ${name}` }, { v: "remove", l: `Remove ${name} from total` }] },
  ],
  compute: (v) => {
    const a = n(v.amount), r = n(v.rate);
    if (bad(a, r)) return NEED; if (a < 0 || r < 0) return NONNEG;
    if (v.mode === "remove") { const net = a / (1 + r / 100); return [{ label: "Amount before tax", value: fmt(net) }, { label: `${name} included`, value: fmt(a - net) }, { label: "Total including tax", value: fmt(a) }]; }
    const tax = a * (r / 100); return [{ label: "Amount before tax", value: fmt(a) }, { label: name, value: fmt(tax) }, { label: "Total including tax", value: fmt(a + tax) }];
  },
});

const perYear: Record<string, number> = { weekly: 52, monthly: 12, quarterly: 4, yearly: 1 };

export const registry: Record<string, Calc> = {
  "invoice-number-generator": {
    fields: [
      { key: "prefix", label: "Prefix", def: "INV-", type: "text" },
      { key: "year", label: "Year (optional)", def: "2026", type: "text" },
      { key: "seq", label: "Sequence number", def: "42" },
      { key: "digits", label: "Digits", def: "4" },
    ],
    compute: (v) => {
      const s = n(v.seq), d = n(v.digits);
      if (bad(s, d) || !Number.isInteger(s) || !Number.isInteger(d) || s < 0 || d < 1 || d > 10) return "Sequence must be a whole number, and digits a whole number from 1 to 10.";
      const pre = v.prefix.replace(/[^\w\-/.]/g, "");
      const yr = v.year.trim() ? `${v.year.trim().replace(/[^\w]/g, "")}-` : "";
      const mk = (x: number) => `${pre}${yr}${String(x).padStart(d, "0")}`;
      return [{ label: "This invoice number", value: mk(s) }, { label: "Next invoice number", value: mk(s + 1) }, { label: "Following", value: mk(s + 2) }];
    },
  },
  "sales-tax-calculator": taxCalc("Sales tax"),
  "vat-calculator": taxCalc("VAT"),
  "profit-margin-calculator": {
    fields: [{ key: "rev", label: "Revenue (selling price)", def: "150" }, { key: "cost", label: "Cost", def: "100" }],
    compute: (v) => {
      const r = n(v.rev), c = n(v.cost);
      if (bad(r, c)) return NEED; if (r <= 0) return "Revenue must be greater than zero."; if (c < 0) return NONNEG;
      const p = r - c;
      return [{ label: "Profit", value: fmt(p) }, { label: "Profit margin", value: pct((p / r) * 100) }, { label: "Markup", value: c > 0 ? pct((p / c) * 100) : "n/a (cost is zero)" }];
    },
  },
  "discount-calculator": {
    fields: [{ key: "price", label: "Original price", def: "80" }, { key: "disc", label: "Discount (%)", def: "25" }],
    compute: (v) => {
      const p = n(v.price), d = n(v.disc);
      if (bad(p, d)) return NEED; if (p < 0 || d < 0 || d > 100) return "Price must not be negative and the discount must be between 0 and 100.";
      return [{ label: "You save", value: fmt(p * d / 100) }, { label: "Final price", value: fmt(p * (1 - d / 100)) }];
    },
  },
  "business-expense-calculator": {
    fields: [{ key: "rent", label: "Rent / premises (monthly)", def: "1200" }, { key: "pay", label: "Payroll / contractors (monthly)", def: "3000" }, { key: "soft", label: "Software & tools (monthly)", def: "150" }, { key: "mkt", label: "Marketing (monthly)", def: "400" }, { key: "oth", label: "Other (monthly)", def: "250" }],
    compute: (v) => {
      const xs = [v.rent, v.pay, v.soft, v.mkt, v.oth].map(n);
      if (bad(...xs)) return NEED; if (xs.some((x) => x < 0)) return NONNEG;
      const m = xs.reduce((a, b) => a + b, 0);
      return [{ label: "Total per month", value: fmt(m) }, { label: "Total per year", value: fmt(m * 12) }, { label: "Per day (365)", value: fmt((m * 12) / 365) }];
    },
  },
  "profit-and-loss-calculator": {
    fields: [{ key: "rev", label: "Revenue", def: "100000" }, { key: "cogs", label: "Cost of goods sold", def: "40000" }, { key: "opex", label: "Operating expenses", def: "35000" }, { key: "oth", label: "Other income", def: "1000" }, { key: "tax", label: "Taxes and interest", def: "5000" }],
    compute: (v) => {
      const [rev, cogs, opex, oth, tax] = [v.rev, v.cogs, v.opex, v.oth, v.tax].map(n);
      if (bad(rev, cogs, opex, oth, tax)) return NEED; if ([rev, cogs, opex, oth, tax].some((x) => x < 0)) return NONNEG;
      const gp = rev - cogs, op = gp - opex, net = op + oth - tax;
      return [{ label: "Gross profit", value: fmt(gp) }, { label: "Operating profit", value: fmt(op) }, { label: "Net profit", value: fmt(net) }, { label: "Net margin", value: rev > 0 ? pct((net / rev) * 100) : "n/a" }];
    },
  },
  "hourly-rate-calculator": {
    fields: [{ key: "inc", label: "Target annual income (after expenses and tax)", def: "60000" }, { key: "exp", label: "Annual business expenses", def: "6000" }, { key: "hrs", label: "Billable hours per week", def: "25" }, { key: "wks", label: "Weeks worked per year", def: "46" }, { key: "tax", label: "Tax set-aside (%)", def: "20" }],
    compute: (v) => {
      const [inc, exp, hrs, wks, tax] = [v.inc, v.exp, v.hrs, v.wks, v.tax].map(n);
      if (bad(inc, exp, hrs, wks, tax)) return NEED; if (inc < 0 || exp < 0) return NONNEG;
      if (hrs <= 0 || wks <= 0 || wks > 52 || tax < 0 || tax >= 100) return "Hours and weeks must be above zero (weeks up to 52) and tax set-aside must be below 100%.";
      const revenueNeeded = (inc + exp) / (1 - tax / 100);
      const hours = hrs * wks;
      return [{ label: "Revenue needed per year", value: fmt(revenueNeeded) }, { label: "Billable hours per year", value: String(hours) }, { label: "Hourly rate needed", value: fmt(revenueNeeded / hours) }];
    },
  },
  "business-budget-calculator": {
    fields: [{ key: "inc", label: "Expected monthly income", def: "10000" }, { key: "fix", label: "Fixed costs (monthly)", def: "4000" }, { key: "var", label: "Variable costs (% of income)", def: "20" }, { key: "sav", label: "Savings goal (% of income)", def: "10" }],
    compute: (v) => {
      const [inc, fix, vr, sv] = [v.inc, v.fix, v.var, v.sav].map(n);
      if (bad(inc, fix, vr, sv)) return NEED; if (inc < 0 || fix < 0 || vr < 0 || sv < 0 || vr + sv > 100) return "Values must not be negative, and variable costs plus savings cannot exceed 100%.";
      const varC = inc * vr / 100, sav = inc * sv / 100, left = inc - fix - varC - sav;
      return [{ label: "Variable costs", value: fmt(varC) }, { label: "Savings", value: fmt(sav) }, { label: left >= 0 ? "Remaining" : "Shortfall", value: fmt(Math.abs(left)) }];
    },
  },
  "recurring-invoice-calculator": {
    fields: [{ key: "amt", label: "Amount per invoice", def: "500" }, { key: "int", label: "Interval", def: "monthly", type: "select", options: [{ v: "weekly", l: "Weekly" }, { v: "monthly", l: "Monthly" }, { v: "quarterly", l: "Quarterly" }, { v: "yearly", l: "Yearly" }, { v: "custom", l: "Custom (days)" }] }, { key: "days", label: "Custom interval in days (if custom)", def: "45" }],
    compute: (v) => {
      const a = n(v.amt); if (bad(a)) return NEED; if (a < 0) return NONNEG;
      let per = perYear[v.int];
      if (v.int === "custom") { const d = n(v.days); if (bad(d) || d < 1) return "Custom interval must be at least 1 day."; per = 365 / d; }
      return [{ label: "Invoices per year", value: Number.isInteger(per) ? String(per) : per.toFixed(2) }, { label: "Billed per year", value: fmt(a * per) }, { label: "Average per month", value: fmt((a * per) / 12) }];
    },
  },
  "currency-conversion-calculator": {
    fields: [{ key: "amt", label: "Amount", def: "1000" }, { key: "from", label: "From currency", def: "USD", type: "text" }, { key: "to", label: "To currency", def: "EUR", type: "text" }, { key: "rate", label: "Exchange rate you entered (1 from = ? to)", def: "0.92", help: "Use a rate from a source you trust and note its date. This tool does not fetch rates." }],
    compute: (v) => {
      const a = n(v.amt), r = n(v.rate); if (bad(a, r)) return NEED; if (a < 0 || r <= 0) return "Amount must not be negative and the rate must be above zero.";
      const f = v.from.trim().toUpperCase() || "FROM", t = v.to.trim().toUpperCase() || "TO";
      return [{ label: `${fmt(a)} ${f} at rate ${r}`, value: `${fmt(a * r)} ${t}` }, { label: "Inverse rate", value: `1 ${t} = ${(1 / r).toFixed(6)} ${f}` }, { label: "Rate source", value: "Entered by you (not verified)" }];
    },
  },
  "invoice-tax-calculator": {
    fields: [{ key: "sub", label: "Invoice subtotal", def: "1200" }, { key: "disc", label: "Discount (%)", def: "10" }, { key: "tax", label: "Tax rate (%)", def: "20" }, { key: "ship", label: "Shipping or other untaxed charges", def: "25" }],
    compute: (v) => {
      const [sub, disc, tax, ship] = [v.sub, v.disc, v.tax, v.ship].map(n);
      if (bad(sub, disc, tax, ship)) return NEED; if (sub < 0 || ship < 0 || disc < 0 || disc > 100 || tax < 0 || tax > 100) return "Amounts must not be negative, and percentages must be between 0 and 100.";
      const d = sub * disc / 100, taxable = sub - d, t = taxable * tax / 100;
      return [{ label: "Discount", value: fmt(d) }, { label: "Taxable amount", value: fmt(taxable) }, { label: "Tax", value: fmt(t) }, { label: "Invoice total", value: fmt(taxable + t + ship) }];
    },
  },
  "markup-calculator": {
    fields: [{ key: "cost", label: "Cost", def: "100" }, { key: "mk", label: "Markup (%)", def: "40" }],
    compute: (v) => {
      const c = n(v.cost), m = n(v.mk); if (bad(c, m)) return NEED; if (c < 0 || m < 0) return NONNEG;
      const price = c * (1 + m / 100), profit = price - c;
      return [{ label: "Selling price", value: fmt(price) }, { label: "Profit", value: fmt(profit) }, { label: "Resulting margin", value: pct(price > 0 ? (profit / price) * 100 : 0) }];
    },
  },
  "freelance-project-rate-calculator": {
    fields: [{ key: "hrs", label: "Estimated hours", def: "40" }, { key: "rate", label: "Your hourly rate", def: "50" }, { key: "buf", label: "Buffer for revisions and scope creep (%)", def: "20" }, { key: "exp", label: "Project expenses to pass on", def: "150" }],
    compute: (v) => {
      const [h, r, b, e] = [v.hrs, v.rate, v.buf, v.exp].map(n); if (bad(h, r, b, e)) return NEED; if (h <= 0 || r < 0 || b < 0 || e < 0) return "Hours must be above zero and other values must not be negative.";
      const hours = h * (1 + b / 100), labour = hours * r;
      return [{ label: "Hours including buffer", value: fmt(hours) }, { label: "Labour", value: fmt(labour) }, { label: "Suggested project price", value: fmt(labour + e) }, { label: "Effective rate on estimated hours", value: fmt((labour + e) / h) }];
    },
  },
  "break-even-calculator": {
    fields: [{ key: "fix", label: "Fixed costs per period", def: "5000" }, { key: "price", label: "Price per unit", def: "50" }, { key: "var", label: "Variable cost per unit", def: "30" }],
    compute: (v) => {
      const [f, p, c] = [v.fix, v.price, v.var].map(n); if (bad(f, p, c)) return NEED; if (f < 0 || p <= 0 || c < 0) return "Fixed costs and variable cost must not be negative, and price must be above zero.";
      if (p <= c) return "Price must be higher than the variable cost per unit, otherwise you can never break even.";
      const units = f / (p - c);
      return [{ label: "Contribution per unit", value: fmt(p - c) }, { label: "Break-even units (rounded up)", value: String(Math.ceil(units)) }, { label: "Break-even revenue", value: fmt(Math.ceil(units) * p) }];
    },
  },
  "loan-payment-calculator": {
    fields: [{ key: "amt", label: "Loan amount", def: "20000" }, { key: "rate", label: "Annual interest rate (%)", def: "7" }, { key: "yrs", label: "Term (years)", def: "5" }],
    compute: (v) => {
      const [a, r, y] = [v.amt, v.rate, v.yrs].map(n); if (bad(a, r, y)) return NEED; if (a <= 0 || r < 0 || y <= 0 || y > 50) return "Amount and term must be above zero (term up to 50 years) and the rate must not be negative.";
      const N = Math.round(y * 12), i = r / 100 / 12;
      const pay = i === 0 ? a / N : (a * i) / (1 - Math.pow(1 + i, -N));
      return [{ label: "Monthly payment", value: fmt(pay) }, { label: "Total repaid", value: fmt(pay * N) }, { label: "Total interest", value: fmt(pay * N - a) }];
    },
  },
  "compound-interest-calculator": {
    fields: [{ key: "p", label: "Starting amount", def: "10000" }, { key: "r", label: "Annual interest rate (%)", def: "5" }, { key: "y", label: "Years", def: "10" }, { key: "n", label: "Compounding periods per year", def: "12" }, { key: "c", label: "Contribution per period", def: "0" }],
    compute: (v) => {
      const [P, r, y, m, c] = [v.p, v.r, v.y, v.n, v.c].map(n); if (bad(P, r, y, m, c)) return NEED;
      if (P < 0 || r < 0 || y <= 0 || y > 100 || !Number.isInteger(m) || m < 1 || m > 365 || c < 0) return "Values must not be negative; years must be 1 to 100 and periods per year a whole number from 1 to 365.";
      const i = r / 100 / m, N = Math.round(y * m);
      const growth = Math.pow(1 + i, N);
      const fv = P * growth + (i === 0 ? c * N : c * ((growth - 1) / i));
      const paidIn = P + c * N;
      return [{ label: "Future value", value: fmt(fv) }, { label: "Total paid in", value: fmt(paidIn) }, { label: "Interest earned", value: fmt(fv - paidIn) }];
    },
  },
};
