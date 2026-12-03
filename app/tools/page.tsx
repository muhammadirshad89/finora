import Link from "next/link";
import { FileText, FileCheck, Receipt } from "lucide-react";
import { tools } from "@/content/tools";
import { buildMetadata } from "@/lib/seo/metadata";
import { ToolIcon } from "@/components/tool-icons";

export const metadata = buildMetadata({ title: "Free business calculators and document tools", description: "Free invoice, quotation and receipt makers plus calculators for VAT, sales tax, discounts, margins, markup, break-even, loans, compound interest and rates. No sign-up.", path: "/tools" });

const docs = [
  { href: "/invoice-generator", name: "Invoice Generator", text: "Invoices with your logo, PDF download and printing.", Icon: FileText },
  { href: "/quotation-maker", name: "Quotation Maker", text: "Professional quotes and price estimates.", Icon: FileCheck },
  { href: "/receipt-maker", name: "Receipt Generator", text: "Payment receipts with method and amount.", Icon: Receipt },
];

export default function ToolsIndex() {
  return (
    <section className="container-page py-8 sm:py-12 xl:py-14">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">Free business tools</h1>
      <p className="mt-3 max-w-3xl text-ink/75">No account, no login and no payment. Your inputs stay in your browser.</p>
      <h2 className="mt-8 text-lg font-semibold">Document makers</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
        {docs.map(({ href, name, text, Icon }) => (
          <Link key={href} href={href} className="card flex items-start gap-4 border-brand/40 hover:bg-mist"><Icon size={28} className="mt-1 shrink-0 text-brand" aria-hidden="true" /><span><span className="block font-semibold text-ink">{name}</span><span className="block text-sm text-ink/70">{text}</span></span></Link>
        ))}
      </div>
      <h2 className="mt-10 text-lg font-semibold">Calculators</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 xl:gap-5">
        {tools.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card flex items-start gap-4 hover:border-brand"><ToolIcon slug={t.slug} size={24} className="mt-1 shrink-0 text-brand" /><span><span className="block font-semibold text-ink">{t.name}</span><span className="block text-sm text-ink/70">{t.description}</span></span></Link>
        ))}
      </div>
    </section>
  );
}
