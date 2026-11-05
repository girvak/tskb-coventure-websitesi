import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { BackToTop } from "@/components/site/BackToTop";
import { RevealObserver } from "@/components/site/RevealObserver";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ogImage, siteDescription, siteName, siteUrl } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Girişimler lightbox'ındaki el yazısı benzeri isim etiketi için
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  style: ["italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Sekmede: anasayfa "co-venture", diğer sayfalar "Girişimler | co-venture"
  title: {
    default: "co-venture",
    template: "%s | co-venture",
  },
  description: siteDescription,
  applicationName: "co-venture",
  keywords: [
    "TSKB",
    "co-venture",
    "Venture Builder",
    "Türkiye Girişimcilik Vakfı",
    "girişim",
    "startup",
    "iklim teknolojileri",
    "sağlık teknolojileri",
    "eğitim teknolojileri",
    "afet teknolojileri",
    "girişimcilik programı",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: "Türkiye Sınai Kalkınma Bankası",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName,
    title: "TSKB co-venture · Venture Builder",
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "TSKB co-venture · Venture Builder",
    description: siteDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Statik export için dosya olarak: public/manifest.webmanifest
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "co-venture" },
};

export const viewport: Viewport = {
  themeColor: "#C8102E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${jakarta.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-screen">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
