import Link from "next/link";
import { faqs } from "@/content/faq";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/json-ld";

export const metadata = buildMetadata({ title: "Frequently asked questions", description: "Answers about FinoraFlow invoicing, expenses, currencies, taxes, reports and data security.", path: "/faq" });

export default function FaqPage() {
  return (
    <section className="container-page grid gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-16 xl:py-14">
      {/* Questions are visible on the page, so FAQ schema is valid here. */}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="lg:sticky lg:top-24 lg:self-start">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">Frequently asked questions</h1>
        <p className="mt-3 text-ink/75">Can’t find your answer? <Link href="/contact" className="underline">Contact us</Link> or visit the <Link href="/help-center" className="underline">Help Center</Link>.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {faqs.map((f) => <div key={f.q} className="card"><h2 className="!text-lg">{f.q}</h2><p>{f.a}</p></div>)}
      </div>
    </section>
  );
}
