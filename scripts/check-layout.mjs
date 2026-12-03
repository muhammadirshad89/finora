// Responsive layout check against a RUNNING site (npm run build && npm start, or npm run dev).
// Usage:  npx playwright install chromium && BASE_URL=http://localhost:3000 npm run check:layout
// Fails (exit 1) if any page scrolls horizontally or has elements that spill outside the viewport.
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const VIEWPORTS = [[360, 800], [390, 844], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]];
const ROUTES = ["/", "/features", "/about", "/contact", "/faq", "/help-center", "/terms", "/accessibility", "/blog",
  "/blog/how-to-create-a-professional-business-invoice", "/tools", "/tools/vat-calculator", "/tools/loan-payment-calculator",
  "/tools/currency-conversion-calculator", "/invoice-generator", "/quotation-maker", "/receipt-maker",
  "/invoice-software/us", "/invoice-software/germany", "/invoice-software/pakistan", "/this-page-does-not-exist"];

const browser = await chromium.launch();
let failures = 0, checks = 0;
for (const [w, h] of VIEWPORTS) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
  for (const route of ROUTES) {
    checks++;
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const spill = [];
      document.querySelectorAll("body *").forEach((el) => {
        if (getComputedStyle(el).position === "fixed") return;
        const b = el.getBoundingClientRect();
        if (b.width > 0 && (b.right > vw + 1 || b.left < -1)) {
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) return;
          spill.push(el.tagName.toLowerCase() + "." + String(el.className).slice(0, 40));
        }
      });
      return { vw, sw: document.documentElement.scrollWidth, spill: [...new Set(spill)].slice(0, 5) };
    });
    if (r.sw > r.vw || r.spill.length) { failures++; console.log(`FAIL ${w}x${h} ${route} scrollWidth=${r.sw} viewport=${r.vw} ${r.spill.join(", ")}`); }
  }
}
await browser.close();
console.log(`${checks} checks, ${failures} failing`);
process.exit(failures ? 1 : 0);
