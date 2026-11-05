import type { MetadataRoute } from "next";

/* Ana ekrana ekle / PWA bilgileri. İkonlar src/app/icon.svg'den üretildi (public/icons). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TSKB co-venture",
    short_name: "co-venture",
    description:
      "İklim, sağlık, eğitim ve afet teknolojilerinde etki odaklı girişimleri birlikte inşa ediyoruz.",
    lang: "tr",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#C8102E",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
