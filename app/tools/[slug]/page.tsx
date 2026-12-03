import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, getTool } from "@/content/tools";
import { buildMetadata } from "@/lib/seo/metadata";
import { CalculatorRunner } from "@/components/tools/calculator-runner";
import { AdSlot } from "@/components/ads/ad-slot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolIcon } from "@/components/tool-icons";

export const dynamicParams = false;
export function generateStaticParams() { return tools.map((t) => ({ slug: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = getTool(slug); if (!t) return {};
  return buildMetadata({ title: `${t.title} (free online tool)`, description: t.description, path: `/tools/${t.slug}` });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = getTool(slug); if (!t) return notFound();
  return (
    <article className="container-page py-8 sm:py-12 xl:py-14">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: t.name }]} />
      <h1 className="flex max-w-4xl items-center gap-3 font-display text-3xl font-semibold sm:text-4xl xl:text-5xl"><ToolIcon slug={t.slug} size={36} className="shrink-0 text-brand" />{t.title}</h1>
      <p className="mt-3 max-w-3xl text-base text-ink/75 sm:text-lg">{t.description}</p>

      {/* Calculator on the left (sticky on large screens), explanation on the right */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:gap-14">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start"><CalculatorRunner slug={t.slug} /></div>
        <div className="prose-ff min-w-0 max-w-2xl">
          <h2 className="!mt-0">How it works</h2>
          {t.explain.map((e) => <p key={e}>{e}</p>)}
          <h2>Example</h2>
          <p>{t.example}</p>
          <AdSlot slot="tool-below-result" />
          <h2>Keep in mind</h2>
          <p>Results are estimates based on the numbers you enter. Tax and accounting rules vary by country, so confirm important figures with a qualified professional. This tool does not give financial, tax or legal advice.</p>
          <h2>Related</h2>
          <ul>{t.related.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}<li><Link href="/tools">All free tools</Link></li></ul>
        </div>
      </div>
    </article>
  );
}
