import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { contentPages } from "@/content/pages";
import { articles } from "@/content/articles";
import { tools } from "@/content/tools";
import { countries } from "@/content/countries";

// hreflang alternates are added only when a locale has a real translated page (config/i18n.ts availableLocales).
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const fixed = ["/", "/faq", "/about", "/contact", "/blog", "/tools", "/invoice-generator", "/quotation-maker", "/receipt-maker"];
  return [
    ...fixed.map((p) => ({ url: u(p === "/" ? "" : p) })),
    ...contentPages.map((p) => ({ url: u(`/${p.slug}`) })),
    ...tools.map((t) => ({ url: u(`/tools/${t.slug}`) })),
    ...countries.map((c) => ({ url: u(`/invoice-software/${c.slug}`) })),
    ...articles.map((a) => ({ url: u(`/blog/${a.slug}`), lastModified: a.updated ?? a.published })),
  ];
}
