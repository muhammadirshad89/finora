import Link from "next/link";
import { articles, AUTHOR } from "@/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: "Guides: invoicing, expenses and business finance", description: "Practical guides on invoicing, expense management and small business finance from the FinoraFlow Editorial Team.", path: "/blog" });

export default function BlogIndex() {
  return (
    <section className="container-page py-8 sm:py-12 xl:py-14">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">Guides and articles</h1>
      <p className="mt-3 max-w-3xl text-ink/75">Practical, plain-language guidance for small business finance. See our <Link href="/editorial-policy" className="underline">Editorial Policy</Link>.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        {articles.map((a) => (
          <li key={a.slug} className="card flex flex-col">
            <p className="text-sm text-brand">{a.category}</p>
            <h2 className="!mb-0 mt-1 !text-lg"><Link href={`/blog/${a.slug}`} className="!text-ink !no-underline hover:!underline">{a.title}</Link></h2>
            <p className="!mt-2 flex-1 text-sm !text-ink/75">{a.description}</p>
            <p className="!mb-0 text-xs !text-ink/60">{AUTHOR} · Published {a.published}{a.updated ? ` · Updated ${a.updated}` : ""}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
