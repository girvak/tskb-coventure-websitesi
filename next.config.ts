import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
    Cloudflare Workers dağıtımı: site tamamen statik olarak `out/` klasörüne export edilir,
    Worker bu dosyaları "static assets" olarak sunar (wrangler.jsonc). Sunucu kodu yok.
    Not: Statik export'ta Server Actions, Route Handler (Request'e bağlı), redirects/headers
    ve varsayılan görsel optimizasyonu çalışmaz — headers için public/_headers kullanılır.
  */
  output: "export",
  images: {
    // Görseller zaten boyutlandırılmış webp/png; Workers'ta Next görsel sunucusu yok
    unoptimized: true,
  },
  // cacheComponents / partialPrefetching (PPR) statik export ile çalışmaz.
  // Tüm sayfalar build anında HTML'e dönüştüğü için bunlara gerek yok.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
