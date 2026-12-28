import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

/** Menüdeki sayfalar sitenin herkese açık sayfalarının tamamıdır. */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.nav.map(({ href }) => ({ url: new URL(href, siteUrl).href }));
}
