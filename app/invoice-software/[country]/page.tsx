import Link from "next/link";
import { notFound } from "next/navigation";
import { countries } from "@/content/countries";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() { return countries.map((c) => ({ country: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) return {};
  return buildMetadata({ title: `Invoice software for ${c.name}`, description: c.metaDescription, path: `/invoice-software/${c.slug}` });
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) return notFound();
  const sample = new Intl.NumberFormat(c.locale, { style: "currency", currency: c.currency }).format(1234567.89);
  const url = `${siteConfig.url}/invoice-software/${c.slug}`;
  return (
    <article className="container-page py-8 sm:py-12 xl:py-14">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: `Invoice software for ${c.name}`, item: url }] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: `Invoice software for ${c.name}` }]} />
      <h1 className="max-w-4xl font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">{c.headline}</h1>
      <p className="mt-4 max-w-4xl text-base text-ink/75 sm:text-lg">{c.overview}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-12">
        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:gap-6">
          <section className="card"><h2>Currency and number format</h2><p>The main currency is the {c.currencyName} ({c.currency}). As an example of local formatting, the sample amount 1,234,567.89 is written <strong>{sample}</strong> for this market. You can still invoice in any other supported currency; original amounts are always preserved.</p></section>
          <section className="card"><h2>Who uses invoicing tools here</h2><ul>{c.useCases.map((u) => <li key={u}>{u}</li>)}</ul></section>
          <section className="card md:col-span-2"><h2>An example</h2><p>{c.example}</p></section>
          <section className="card"><h2>Getting paid</h2><ul>{c.payments.map((u) => <li key={u}>{u}</li>)}</ul></section>
          <section className="card border-brand/40 bg-mist"><h2>Tax, compliance and limitations</h2><ul>{c.limits.map((u) => <li key={u}>{u}</li>)}</ul><p>FinoraFlow does not guarantee that an invoice meets every tax or legal requirement in {c.name}. Speak to a qualified local adviser.</p></section>
          <section className="md:col-span-2"><h2 className="mb-4 font-display text-2xl font-semibold">Frequently asked questions</h2>
            <div className="grid gap-5 md:grid-cols-2">{c.faqs.map((f) => <div key={f.q} className="card"><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>)}</div></section>
        </div>

        <aside aria-label="Quick links" className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card"><h2 className="!text-base">Quick facts</h2><dl className="space-y-2 text-sm"><div className="flex justify-between gap-4"><dt className="text-ink/60">Currency</dt><dd className="font-medium">{c.currency}</dd></div><div className="flex justify-between gap-4"><dt className="text-ink/60">Sample format</dt><dd className="break-words text-right font-medium">{sample}</dd></div><div className="flex justify-between gap-4"><dt className="text-ink/60">Interface language</dt><dd className="font-medium">English</dd></div></dl></div>
          <div className="card"><h2 className="!text-base">Useful tools and guides</h2>
            <ul className="!list-none !pl-0 text-sm"><li><Link href="/invoice-generator" className="inline-block py-1.5">Free invoice generator</Link></li>{c.tools.map((t) => <li key={t.href}><Link href={t.href} className="inline-block py-1.5">{t.label}</Link></li>)}<li><Link href="/features" className="inline-block py-1.5">All free features</Link></li></ul></div>
          <Link href="/invoice-generator" className="btn btn-primary w-full">Create a free invoice</Link>
        </aside>
      </div>
    </article>
  );
}
