import Link from "next/link";
import { DocumentEditor } from "./editor";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { generators } from "@/content/generators";
import { siteConfig } from "@/config/site";
import type { DocType } from "@/lib/docs/types";

export function GeneratorPage({ type }: { type: DocType }) {
  const g = generators[type];
  const url = `${siteConfig.url}${g.path}`;
  return (
    <article className="container-page py-6 sm:py-8 xl:py-10">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: `FinoraFlow ${g.name}`, url, applicationCategory: "BusinessApplication", operatingSystem: "Any (web browser)", description: g.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: g.name, item: url }] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="no-print">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: g.name }]} />
        <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">{g.h1}</h1>
        <p className="mt-3 max-w-3xl text-base text-ink/75 sm:text-lg">{g.intro}</p>
      </div>
      <div className="mt-6"><DocumentEditor type={type} /></div>

      <div className="no-print mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        <section className="card"><h2>What to include</h2><ul>{g.include.map((i) => <li key={i}>{i}</li>)}</ul></section>
        <section className="card"><h2>How it works</h2><ol className="my-3 list-decimal space-y-2 pl-5 text-ink/85">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol></section>
        <section className="card bg-mist"><h2>Your privacy</h2><p>Everything runs in your browser. Your details, logo and documents are not uploaded and there is no account. Saved drafts live only on this device. See the <Link href="/privacy">Privacy Policy</Link>.</p></section>
        {g.tips.map((t) => <section key={t.h} className="card"><h2 className="!text-lg">{t.h}</h2><p>{t.p}</p></section>)}
      </div>
      <section className="no-print mt-8" aria-labelledby="faq-h">
        <h2 id="faq-h" className="mb-4 font-display text-2xl font-semibold">Frequently asked questions</h2>
        <div className="grid gap-5 md:grid-cols-2">{g.faqs.map((f) => <div key={f.q} className="card"><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>)}</div>
      </section>
      <aside className="no-print mt-8 rounded-lg border border-line bg-mist p-5" aria-label="Related">
        <h2 className="font-semibold">Related tools and guides</h2>
        <ul className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2 xl:grid-cols-3">{g.related.map((r) => <li key={r.href}><Link href={r.href} className="inline-block py-1.5 text-brand underline">{r.label}</Link></li>)}</ul>
        <p className="mt-3 text-xs text-ink/60">Documents are provided as a convenience and are not legal, tax or accounting advice.</p>
      </aside>
    </article>
  );
}
