export interface Article {
  slug: string; title: string; description: string; category: string; published: string; updated?: string;
  intro: string; sections: { h2: string; p?: string[]; ul?: string[]; ol?: string[]; h3?: { title: string; p: string }[] }[];
  conclusion: string; references: { label: string; url: string }[]; related: { href: string; label: string }[];
}

export const AUTHOR = "FinoraFlow Editorial Team";

export const articles: Article[] = [
  {
    slug: "how-to-create-a-professional-business-invoice", category: "Invoicing Guides", published: "2026-11-29",
    title: "How to Create a Professional Business Invoice",
    description: "A step-by-step guide to what an invoice should include, how to number and word it, and how to avoid the mistakes that delay payment.",
    intro: "An invoice is a request for payment, a record for your books and, in many countries, a legal document. A clear invoice gets paid faster and creates fewer questions. This guide walks through what to include and how to set it up so you can repeat it every time.",
    sections: [
      { h2: "What every invoice should contain", p: ["Requirements differ between countries, but most professional invoices share the same core elements."], ul: ["The word “Invoice” and a unique invoice number", "The issue date and the payment due date", "Your business name, address and contact details", "Your customer’s name and billing address", "A clear description of each product or service, with quantity and unit price", "Subtotal, any discounts, tax and the total, in a stated currency", "Payment instructions and terms"] },
      { h2: "Step by step", ol: ["Decide your numbering format, such as INV-2026-0001, and keep it sequential.", "Add your customer’s legal or trading name exactly as they use it.", "List each item on its own line. Specific descriptions (“Logo design, 3 concepts”) cause fewer disputes than vague ones (“Design work”).", "Apply discounts and tax per line where they differ, then check the total.", "Set a due date and state the payment terms, for example “Payment due within 14 days”.", "Add how to pay: bank details, payment link or other method.", "Send it promptly and keep a copy."] },
      { h2: "A worked example", p: ["A consultant bills a client for 10 hours at 90 and a fixed report fee of 300, with 20% tax on both lines. Hours: 10 × 90 = 900. Report: 300. Subtotal: 1,200. Tax at 20%: 240. Total: 1,440. Each of these numbers should appear on the invoice so the client can check the arithmetic."] },
      { h2: "Common mistakes", h3: [
        { title: "Missing or duplicated invoice numbers", p: "Gaps and duplicates make reconciliation harder and can raise questions with tax authorities in some countries." },
        { title: "No clear due date", p: "“Pay soon” is not a deadline. A specific date is easier for a customer’s accounts team to schedule." },
        { title: "Unclear currency", p: "If you work internationally, always state the currency, and avoid relying only on a symbol such as $, which is used by several currencies." }] },
      { h2: "Tax and legal requirements", p: ["Many countries require specific information on tax invoices, such as tax registration numbers. These rules change, so check with your tax authority or an accountant before relying on any template, including ours."] },
    ],
    conclusion: "A professional invoice is clear, complete and consistent. Build one template with sound numbering and payment terms, and reuse it. You can practise with the free invoice generator, which needs no account.",
    references: [{ label: "U.S. Internal Revenue Service: Small business and self-employed resources", url: "https://www.irs.gov/businesses/small-businesses-self-employed" }],
    related: [{ href: "/invoice-generator", label: "Free invoice generator" }, { href: "/tools/invoice-number-generator", label: "Invoice number generator" }, { href: "/online-invoice-software", label: "Online invoice generator" }],
  },
  {
    slug: "how-to-manage-business-expenses", category: "Expense Management", published: "2026-11-29",
    title: "How to Manage Business Expenses",
    description: "A practical system for recording, categorising and reviewing business expenses so your records are ready for budgeting and tax time.",
    intro: "Expenses are easy to lose track of: a subscription here, a taxi there, a receipt in a coat pocket. Good expense management is mostly about building a small habit and a simple structure. This guide shows one that works for freelancers and small businesses.",
    sections: [
      { h2: "Separate business and personal spending", p: ["Use a dedicated business account or card where possible. Mixed transactions take hours to untangle and make your records less reliable."] },
      { h2: "Choose a short list of categories", p: ["Too many categories slow you down. Start with six to ten that match how you think about the business, for example software, travel, office, marketing, professional services and other. Add more only when a category grows large enough to matter."] },
      { h2: "Record every expense with the same details", ul: ["Date", "Amount and currency", "Vendor", "Category", "Payment method", "A short description", "A photo or PDF of the receipt"] },
      { h2: "A weekly routine", ol: ["Pick a fixed time each week, for example Friday afternoon.", "Enter new expenses and attach receipts.", "Check anything uncategorised.", "Compare the week’s total with your budget."] },
      { h2: "Review monthly", p: ["At month end, total each category and compare it with the previous month. A subscription that crept up, or a category growing faster than revenue, is easy to spot when numbers are side by side."], h3: [
        { title: "Example", p: "If software costs rose from 150 to 320 in one month, the list of vendors in that category quickly shows which new tool caused it, and whether you still need it." }] },
      { h2: "Keep records for as long as required", p: ["How long you must keep financial records depends on your country and situation. Ask your accountant or check your tax authority’s guidance."] },
    ],
    conclusion: "Consistent details, a short category list and a weekly routine beat any complicated system. Try the business expense calculator to see your monthly overhead.",
    references: [{ label: "U.S. Internal Revenue Service: Small business and self-employed resources", url: "https://www.irs.gov/businesses/small-businesses-self-employed" }],
    related: [{ href: "/tools/business-expense-calculator", label: "Business expense calculator" }],
  },
  {
    slug: "how-recurring-invoices-work", category: "Invoicing Guides", published: "2026-11-29",
    title: "How Recurring Invoices Work",
    description: "What recurring invoices are, when to use them, how billing intervals and dates work, and what they do and do not automate.",
    intro: "If you bill the same customer for the same work on a regular schedule, creating each invoice by hand is wasted effort and a chance for mistakes. Recurring invoices turn that routine into a schedule. This guide explains how they work and what to watch for.",
    sections: [
      { h2: "What a recurring invoice is", p: ["A recurring invoice is a template plus a schedule. At each scheduled date, a new invoice is created from the template with a fresh invoice number and date. It is still a normal invoice that you send and track."] },
      { h2: "When to use them", ul: ["Monthly retainers for agencies and consultants", "Rent or equipment hire", "Maintenance and support contracts", "Membership or subscription-style services"] },
      { h2: "Billing intervals", p: ["Common intervals are weekly, monthly, quarterly and yearly. Some work needs a custom interval, such as every 45 days."], h3: [
        { title: "Month-end dates", p: "A schedule starting on 31 January cannot land on 31 February. Good systems move to the last day of the month, so the next date is 28 February (29 in a leap year)." },
        { title: "Annual totals", p: "Monthly billing is 12 invoices per year, quarterly 4, weekly 52. At 500 per month, a customer is billed 6,000 per year." }] },
      { h2: "What recurring invoices do not do", p: ["Creating an invoice on a schedule is not the same as collecting money. Unless a payment provider has been set up and your customer has authorised automatic payment, you still need to send the invoice and record the payment."] },
      { h2: "Good practice", ol: ["Agree the schedule and amount in writing with the customer.", "Review the template each year for price changes.", "Pause the schedule during breaks rather than deleting it.", "Cancel it when the contract ends and confirm the final invoice.", "Send reminders before and after due dates."] },
    ],
    conclusion: "Recurring invoices save time and make revenue more predictable, provided you keep the template current and know what is, and is not, automated. Use the recurring invoice calculator to estimate yearly billing.",
    references: [],
    related: [{ href: "/tools/recurring-invoice-calculator", label: "Recurring invoice calculator" }, { href: "/blog/how-to-create-a-professional-business-invoice", label: "How to create a professional invoice" }],
  },
];
import { moreArticles } from "./articles-more";
articles.push(...moreArticles);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
