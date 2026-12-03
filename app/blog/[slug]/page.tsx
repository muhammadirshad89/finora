import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle, AUTHOR } from "@/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/json-ld";
import { AdSlot } from "@/components/ads/ad-slot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig } from "@/config/site";
import { slugify } from "@/lib/slug";

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = getArticle(slug); if (!a) return {};
  return buildMetadata({ title: a.title, description: a.description, path: `/blog/${a.slug}`, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = getArticle(slug); if (!a) return notFound();
  const url = `${siteConfig.url}/blog/${a.slug}`;
  const toc = [...a.sections.map((s) => s.h2), "Conclusion"];
  return (
    <div className="container-page py-8 sm:py-12 xl:py-14">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.published, dateModified: a.updated ?? a.published,
        author: { "@type": "Organization", name: AUTHOR }, publisher: { "@type": "Organization", name: siteConfig.name }, mainEntityOfPage: url }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/blog` }, { "@type": "ListItem", position: 3, name: a.title, item: url }] }} />

      <header className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides", href: "/blog" }, { label: a.category }]} />
        <h1 className="font-display text-3xl font-semibold leading-tight sm:text-4xl xl:text-5xl">{a.title}</h1>
        <p className="mt-3 text-sm text-ink/60">By <Link href="/editorial-policy" className="underline">{AUTHOR}</Link> · Published {a.published} · Last updated {a.updated ?? a.published}</p>
      </header>

      {/* Reading column + sticky side panel. Text width is capped for readability; the side panel uses the extra space. */}
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,52rem)_22rem] xl:justify-start xl:gap-16 2xl:gap-24">
        <article className="prose-ff min-w-0">
          <p className="text-lg">{a.intro}</p>
          {a.sections.map((s, i) => (
            <section key={s.h2} id={slugify(s.h2)} className="scroll-mt-24">
              <h2>{s.h2}</h2>
              {s.p?.map((t, k) => <p key={k}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((x) => <li key={x}>{x}</li>)}</ul>}
              {s.ol && <ol>{s.ol.map((x) => <li key={x}>{x}</li>)}</ol>}
              {s.h3?.map((h) => <div key={h.title}><h3>{h.title}</h3><p>{h.p}</p></div>)}
              {i === 1 && <AdSlot slot="article-in-content" />}
            </section>
          ))}
          <section id="conclusion" className="scroll-mt-24"><h2>Conclusion</h2><p>{a.conclusion}</p></section>
          {a.references.length > 0 && (<><h2>Further reading</h2><ul>{a.references.map((r) => <li key={r.url}><a href={r.url} rel="noopener noreferrer" target="_blank">{r.label}</a></li>)}</ul></>)}
          <p className="mt-8 text-xs text-ink/60">This article is educational and is not accounting, tax or legal advice. See our <Link href="/disclaimer">Disclaimer</Link>.</p>
        </article>

        <aside aria-label="Article sidebar" className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="In this guide" className="card hidden lg:block">
            <h2 className="!text-base">In this guide</h2>
            <ul className="!list-none !pl-0 text-sm">{toc.map((t) => <li key={t}><a href={`#${slugify(t)}`} className="inline-block py-1.5 !no-underline hover:!underline">{t}</a></li>)}</ul>
          </nav>
          <AdSlot slot="article-sidebar" />
          <div className="card">
            <h2 className="!text-base">Related</h2>
            <ul className="!list-none !pl-0 text-sm">{a.related.map((r) => <li key={r.href}><Link href={r.href} className="inline-block py-1.5">{r.label}</Link></li>)}</ul>
          </div>
          <Link href="/blog" className="btn btn-ghost w-full">All guides</Link>
        </aside>
      </div>
    </div>
  );
}
