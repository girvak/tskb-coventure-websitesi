# TSKB co-venture web sitesi

TSKB × Girişimcilik Vakfı Venture Builder programının sitesi. Next.js 16 ile yazıldı,
**statik olarak export edilip Cloudflare Workers üzerinde** yayınlanır.

## Geliştirme

```bash
npm install
npm run dev          # http://localhost:3000
```

## Cloudflare Workers

Site tamamen statiktir: `next build` tüm sayfaları `out/` klasörüne HTML olarak üretir,
Worker bu dosyaları "static assets" olarak sunar (`wrangler.jsonc`). Sunucu kodu yoktur.

```bash
npm run preview      # build + Workers çalışma ortamında yerel önizleme (wrangler dev)
npx wrangler login   # ilk seferde Cloudflare hesabına giriş
npm run deploy       # build + yayın (wrangler deploy)
```

- Bulunamayan sayfalarda `out/404.html` 404 koduyla döner.
- Önbellek ve güvenlik başlıkları: `public/_headers`.
- Statik export kısıtları: Server Actions, Request'e bağlı Route Handler'lar, `redirects` /
  `headers` ve Next görsel optimizasyonu kullanılamaz (görseller `public/` altında hazır boyutta).

## İçerik nerede?

| Ne | Dosya |
| --- | --- |
| Menü, metinler, partner linkleri, başvuru durumu | `src/content/site.ts` |
| Girişimler (27) ve kurucular | `src/content/ventures.ts` + `public/ventures/` |
| Renk ve font token'ları | `src/app/globals.css` |

**Başvuru dönemi:** `src/content/site.ts` → `application`
- `open: true` + `formUrl` → tüm "Programa Başvur" butonları doğrudan başvuru formunu (yeni sekme) açar.
- `open: false` → butonlar /basvur sayfasına gider, oradaki buton `notifyFormUrl` (haber ver formu) açar.

## SEO

- Site adresi: `src/content/site.ts` → `siteUrl` (ya da build sırasında `NEXT_PUBLIC_SITE_URL`).
  Canonical, `sitemap.xml`, `robots.txt` ve Open Graph linkleri buradan üretilir.
- Paylaşım görseli: `public/og.jpg` (1200×630). Sayfa başlık/açıklamaları: `src/lib/seo.ts` + her sayfanın `metadata`'sı.
- Anasayfada schema.org Organization / WebSite JSON-LD bulunur.
