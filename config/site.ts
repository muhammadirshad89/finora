export const siteConfig = {
  name: "FinoraFlow",
  tagline: "Smart Finance. Simple Business.",
  description:
    "Create invoices, quotations and receipts, and run free finance calculators, with no account, no login and no payment. Everything works in your browser.",
  url: (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  credit: {
    line1: "Designed & Developed by Syyed Muhammad Irshad",
    line2: "Cell & WhatsApp: +923218100537",
  },
} as const;
