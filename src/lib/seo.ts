import type { Metadata } from "next";
import { ogImage, siteName } from "@/content/site";

/**
 * Alt sayfa metadata'sı: başlık, açıklama, canonical ve Open Graph / Twitter.
 * Next, openGraph nesnesini sayfa düzeyinde tamamen değiştirdiği için ortak alanlar burada tekrar verilir.
 */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const full = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "tr_TR", siteName, url: path, title: full, description, images: [ogImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [ogImage] },
  };
}
