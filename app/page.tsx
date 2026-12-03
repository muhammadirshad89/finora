import Link from "next/link";
import { ArrowRight, Calculator, Check, Download, FileCheck, FileText, Globe, LayoutGrid, Lock, PenLine, Printer, Receipt, ShieldCheck, Smartphone, Upload, Wallet, Zap, CircleHelp } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/json-ld";
import { ToolIcon } from "@/components/tool-icons";
import { DocumentView } from "@/components/docs/document-view";
import { ScaledPage } from "@/components/docs/scaled-page";
import { sampleInvoice } from "@/content/sample-doc";
import { siteConfig } from "@/config/site";
import { faqs } from "@/content/faq";
import { tools } from "@/content/tools";

export const metadata = buildMetadata({
  title: "FinoraFlow: Free Invoice, Quotation & Receipt Maker (No Login)",
  description: "Create professional invoices, quotations and receipts free. Upload your logo, download a PDF or print. No account, no login, no payment. Plus free finance calculators.",
  path: "/",
});

const mainTools = [
  { href: "/invoice-generator", Icon: FileText, name: "Invoice Generator", text: "Create professional invoices with your business logo, customer details, items, tax and totals.", badge: "PDF Download & Print", cta: "Create Invoice" },
  { href: "/quotation-maker", Icon: FileCheck, name: "Quotation Maker", text: "Prepare professional quotations and price estimates for your customers.", badge: "Custom Templates", cta: "Create Quotation" },
  { href: "/receipt-maker", Icon: Receipt, name: "Receipt Generator", text: "Create payment receipts with business details and payment information.", badge: "Download & Print", cta: "Create Receipt" },
  { href: "/tools", Icon: Calculator, name: "Free Financial Calculators", text: "Calculate VAT, tax, discounts, profit margins, markup and more.", badge: "Instant Results", cta: "Explore Calculators" },
];
const popular = ["vat-calculator", "sales-tax-calculator", "discount-calculator", "profit-margin-calculator", "markup-calculator", "break-even-calculator", "freelance-project-rate-calculator", "hourly-rate-calculator", "compound-interest-calculator", "loan-payment-calculator", "currency-conversion-calculator"]
  .map((s) => tools.find((t) => t.slug === s)!);
const why = [
  { Icon: Lock, t: "No account required", p: "Open a tool and start. Nothing to register." },
  { Icon: ShieldCheck, t: "No login required", p: "No passwords, no email verification." },
  { Icon: Wallet, t: "Completely free tools", p: "No paid plans and no payment details." },
  { Icon: Upload, t: "Business logo upload", p: "Your logo appears in the preview, PDF and print." },
  { Icon: FileText, t: "Professional PDF documents", p: "A4 invoices, quotations and receipts in five templates." },
  { Icon: Printer, t: "Instant printing", p: "Print directly with only the document on the page." },
  { Icon: Zap, t: "Browser-based processing", p: "Calculations and PDFs are made on your device." },
  { Icon: Globe, t: "Privacy-friendly approach", p: "Your details and logo are not uploaded to a server." },
  { Icon: Smartphone, t: "Mobile-friendly experience", p: "Works on phones, tablets and desktops." },
];

export default function HomePage() {
  const sample = sampleInvoice("modern");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, description: siteConfig.description }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: siteConfig.name, url: siteConfig.url, applicationCategory: "BusinessApplication", operatingSystem: "Any (web browser)", description: "Free browser-based invoice, quotation and receipt generators and finance calculators.", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />

      {/* B. Hero */}
      <section className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-20 xl:py-12">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl xl:text-6xl">Create Professional Invoices &amp; Business Documents — Completely Free</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/75 xl:text-xl">Create invoices, quotations, receipts and financial calculations instantly. No account, no login, no payment and no complicated setup.</p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <Link href="/invoice-generator" className="btn btn-primary w-full sm:w-auto"><FileText size={18} className="mr-2" aria-hidden="true" />Create Free Invoice</Link>
            <Link href="/tools" className="btn btn-ghost w-full sm:w-auto">Explore All Free Tools <ArrowRight size={16} className="ml-2" aria-hidden="true" /></Link>
          </div>
          <ul className="mt-6 grid max-w-xl grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium">
            {["100% Free", "No Registration", "Instant PDF Download", "Print Anytime"].map((t) => <li key={t} className="flex items-center gap-2"><Check size={16} className="shrink-0 text-ledger" aria-hidden="true" />{t}</li>)}
          </ul>
        </div>
        <figure aria-label="Sample invoice created with FinoraFlow (illustration)" className="min-w-0">
          <div className="relative mx-auto max-h-[520px] max-w-xl overflow-hidden rounded-xl border border-line bg-mist p-3 shadow-xl sm:p-4">
            <ScaledPage><DocumentView data={sample} /></ScaledPage>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-mist to-transparent" />
          </div>
          <figcaption className="mx-auto mt-3 max-w-xl text-xs text-ink/60">A sample invoice with fictional data, made with the same templates you can use.</figcaption>
        </figure>
      </section>

      {/* C. Main tool cards */}
      <section aria-labelledby="main-tools" className="border-y border-line bg-mist py-10 sm:py-14">
        <div className="container-page">
          <h2 id="main-tools" className="max-w-3xl font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">Everything You Need to Manage Your Business Documents</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {mainTools.map(({ href, Icon, name, text, badge, cta }) => (
              <Link key={href} href={href} className="group flex min-w-0 flex-col rounded-xl border border-line bg-paper p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg focus-visible:-translate-y-0.5">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand"><Icon size={36} aria-hidden="true" /></span>
                <span className="mt-5 font-display text-xl font-semibold">{name}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-ink/75">{text}</span>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-ledger/10 px-3 py-1 text-xs font-semibold text-ledger"><Check size={14} aria-hidden="true" />{badge}</span>
                <span className="btn btn-primary mt-5 w-full group-hover:bg-navy-700">{cta}<ArrowRight size={16} className="ml-2" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. Popular tools */}
      <section aria-labelledby="popular" className="container-page py-10 sm:py-14">
        <h2 id="popular" className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">Popular free calculators</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
          {popular.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} className="card flex items-start gap-4 hover:border-brand">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"><ToolIcon slug={t.slug} size={22} /></span>
              <span className="min-w-0"><span className="block font-semibold text-ink">{t.name}</span><span className="mt-1 block text-sm text-ink/70">{t.description}</span></span>
            </Link>
          ))}
          <Link href="/tools" className="card flex items-center justify-center gap-2 border-dashed font-semibold hover:border-brand">View all tools <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* E. How it works */}
      <section aria-labelledby="how" className="border-y border-line bg-mist py-10 sm:py-14">
        <div className="container-page">
          <h2 id="how" className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3 xl:gap-6">
            {[{ Icon: LayoutGrid, t: "Choose your tool", p: "Pick the invoice, quotation or receipt maker, or a calculator." }, { Icon: PenLine, t: "Enter your information", p: "Add your details, logo and items. Totals update as you type." }, { Icon: Download, t: "Download your PDF or print", p: "Get an A4 PDF or print the document straight from your browser." }].map(({ Icon, t, p }, i) => (
              <li key={t} className="card"><span className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white"><Icon size={22} aria-hidden="true" /></span><span className="text-sm font-semibold text-brand">Step {i + 1}</span></span><h3 className="mt-4 text-lg font-semibold">{t}</h3><p className="mt-1 text-sm text-ink/70">{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* F. Why choose */}
      <section aria-labelledby="why" className="container-page py-10 sm:py-14">
        <h2 id="why" className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">Why choose FinoraFlow?</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          {why.map(({ Icon, t, p }) => (
            <li key={t} className="flex gap-4 rounded-lg border border-line p-5"><Icon size={24} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /><span><span className="block font-semibold">{t}</span><span className="mt-1 block text-sm text-ink/70">{p}</span></span></li>
          ))}
        </ul>
      </section>

      {/* G. Invoice preview */}
      <section aria-labelledby="preview" className="border-y border-line bg-mist py-10 sm:py-14">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 xl:gap-20">
          <div>
            <h2 id="preview" className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">Documents that look professional</h2>
            <p className="mt-4 max-w-xl text-ink/75">Choose from five templates, add your logo and get clean A4 documents with aligned tables, clear totals and a tidy footer. Long invoices continue neatly onto extra pages.</p>
            <ul className="mt-5 space-y-2 text-sm">{["Modern Professional, Minimal Clean, Corporate, Elegant, Simple Classic", "Your logo keeps its proportions", "27 currencies"].map((t) => <li key={t} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-ledger" aria-hidden="true" />{t}</li>)}</ul>
            <Link href="/invoice-generator" className="btn btn-primary mt-7 w-full sm:w-auto">Create Your Invoice Free</Link>
          </div>
          <div className="min-w-0"><div className="mx-auto max-w-xl rounded-xl border border-line bg-paper p-3 shadow-lg sm:p-4"><ScaledPage><DocumentView data={sampleInvoice("corporate")} /></ScaledPage></div><p className="mx-auto mt-2 max-w-xl text-xs text-ink/60">Sample with fictional data.</p></div>
        </div>
      </section>

      {/* H. FAQ */}
      <section aria-labelledby="faq" className="container-page grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-16">
        <div><h2 id="faq" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl xl:text-4xl"><CircleHelp size={32} className="shrink-0 text-brand" aria-hidden="true" />Frequently asked questions</h2><p className="mt-3 text-ink/70">Short answers about privacy, logos, PDFs and saving your work.</p><Link href="/faq" className="mt-3 inline-flex min-h-[44px] items-center text-brand underline">See the full FAQ</Link></div>
        <div className="divide-y divide-line">{faqs.slice(0, 8).map((f) => <details key={f.q} className="py-3"><summary className="flex min-h-[44px] cursor-pointer items-center font-medium">{f.q}</summary><p className="mt-1 pb-2 text-ink/75">{f.a}</p></details>)}</div>
      </section>

      <section className="bg-navy py-14 text-center text-white sm:py-20">
        <div className="container-page"><h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold xl:text-4xl">Open it. Create it. Download it. No login.</h2><p className="mt-3 text-white/80">Free invoices, quotations and receipts in your browser.</p><Link href="/invoice-generator" className="btn mt-6 bg-white text-navy hover:bg-mist">Create Free Invoice</Link></div>
      </section>
    </>
  );
}
