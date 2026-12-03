import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { availableLocales } from "@/config/i18n";


/** Canonical + OG + Twitter metadata. `path` must start with "/". */
export function buildMetadata(opts: { title: string; description: string; path: string; noindex?: boolean; type?: "website" | "article" }): Metadata {
  const url = `${siteConfig.url}${opts.path === "/" ? "" : opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    // hreflang is emitted only for locales that have a genuinely translated page (currently English only).
    // Add a locale to availableLocales AND publish its translated URL before listing it here.
    alternates: { canonical: url, languages: { ...Object.fromEntries(availableLocales.map((l) => [l, url])), "x-default": url } },
    robots: opts.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title: opts.title, description: opts.description, url, siteName: siteConfig.name, type: opts.type ?? "website" },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}
