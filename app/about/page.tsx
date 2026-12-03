import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({ title: "About FinoraFlow", description: "What FinoraFlow does, who it serves and how to contact us.", path: "/about" });

export default function AboutPage() {
  return (
    <article className="container-page py-8 sm:py-12 xl:py-14">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">About FinoraFlow</h1>
      <p className="mt-4 max-w-4xl text-base text-ink/75 sm:text-lg">FinoraFlow is a free toolkit for creating invoices, quotations and receipts, and for quick finance calculations. It is designed for freelancers, agencies, consultants, startups and small businesses that work with customers in more than one country. There is no account, no login and no database.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        <section className="card"><h2>What it does</h2><ul><li>Invoice, quotation and receipt generators with logo upload, five templates, PDF download and printing</li><li>17 free calculators</li><li>Guides on invoicing, cash flow and bookkeeping</li></ul></section>
        <section className="card"><h2>Our purpose</h2><p>Many small businesses fight with software just to send one invoice. We want document and finance tools that open instantly, respect your privacy, are honest about their limits and work in any country, at no cost.</p></section>
        <section className="card"><h2>Our audience</h2><p>Businesses in North America, Europe, the Middle East, Asia, Africa, Australia and beyond. The site is currently in English, with a structure ready for more languages.</p></section>
        <section className="card"><h2>Privacy first</h2><p>Your documents are created in your browser and are not uploaded.</p></section>
        <section className="card"><h2>How we stay free</h2><p>Public guide and tool pages may show advertising when configured and with your consent. See the <Link href="/advertising-disclosure">Advertising Disclosure</Link> and <Link href="/editorial-policy">Editorial Policy</Link>.</p></section>
        <section className="card"><h2>Contact</h2><p>Use the <Link href="/contact">contact page</Link> to reach us. See the <Link href="/features">features</Link> and the <Link href="/help-center">Help Center</Link>.</p></section>
        <section className="card bg-mist"><h2>Website credits</h2><p>{siteConfig.credit.line1}</p><p className="!mt-0">{siteConfig.credit.line2}</p></section>
      </div>
    </article>
  );
}
