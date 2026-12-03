import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Every page is public and indexable. There are no accounts or private areas.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${siteConfig.url}/sitemap.xml` };
}
