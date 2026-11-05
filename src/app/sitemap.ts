import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/content/site";

// Statik export: build sırasında out/sitemap.xml olarak üretilir
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...nav.filter((n) => n.ready).map((n) => n.href), "/basvur"];
  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
