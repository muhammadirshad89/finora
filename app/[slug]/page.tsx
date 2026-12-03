import Link from "next/link";
import { notFound } from "next/navigation";
import { contentPages, getContentPage } from "@/content/pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig } from "@/config/site";
import { slugify } from "@/lib/slug";

export const dynamicParams = false;
export function generateStaticParams() { return contentPages.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) return {};
  return buildMetadata({ title: page.title, description: page.description, path: `/${page.slug}` });
}

export default async function ContentPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) return notFound();

  const body = (s: (typeof page.sections)[number]) => (
    <>
      {s.p?.map((t, i) => <p key={i}>{t}</p>)}
      {s.ul && <ul>{s.ul.map((li) => <li key={li}>{li}</li>)}</ul>}
    </>
  );

  return (
    <article className="container-page py-8 sm:py-12 xl:py-14">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: page.h1, item: `${siteConfig.url}/${page.slug}` }] }} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.h1 }]} />
      <h1 className="max-w-4xl font-display text-3xl font-semibold sm:text-4xl xl:text-5xl">{page.h1}</h1>
      <p className={`mt-4 max-w-4xl text-base sm:text-lg ${page.legal ? "rounded-md border border-line bg-mist p-4" : "text-ink/75"}`}>{page.intro}</p>

      {page.legal ? (
        /* Legal/long text: table of contents + readable column */
        <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-14">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-2 text-sm font-semibold">On this page</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:flex-col lg:gap-0">
              {page.sections.map((s) => <li key={s.h2}><a href={`#${slugify(s.h2)}`} className="inline-block py-1.5 text-ink/75 hover:text-ink">{s.h2}</a></li>)}
            </ul>
          </nav>
          <div className="prose-ff min-w-0 max-w-3xl">
            {page.sections.map((s) => <section key={s.h2} id={slugify(s.h2)} className="scroll-mt-24"><h2>{s.h2}</h2>{body(s)}</section>)}
          </div>
        </div>
      ) : (
        /* Marketing/product pages: card grid that uses the available width */
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {page.sections.map((s) => <section key={s.h2} className="card"><h2>{s.h2}</h2>{body(s)}</section>)}
        </div>
      )}

      {page.related && (
        <aside aria-label="Related" className="mt-10 rounded-lg border border-line bg-mist p-5 sm:p-6">
          <h2 className="font-semibold">Related</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2 xl:grid-cols-4">{page.related.map((r) => <li key={r.href}><Link href={r.href} className="inline-block py-1.5 text-brand underline">{r.label}</Link></li>)}</ul>
        </aside>
      )}
      {!page.legal && <div className="mt-8"><Link href="/invoice-generator" className="btn btn-primary w-full sm:w-auto">Create a free invoice</Link></div>}
    </article>
  );
}
