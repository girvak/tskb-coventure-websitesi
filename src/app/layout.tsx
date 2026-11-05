import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { BackToTop } from "@/components/site/BackToTop";
import { RevealObserver } from "@/components/site/RevealObserver";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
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
  // Sekmede: anasayfa "co-venture", diğer sayfalar "Girişimler | co-venture"
  title: {
    default: "co-venture",
    template: "%s | co-venture",
  },
  applicationName: "co-venture",
  // Statik export için dosya olarak: public/manifest.webmanifest
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "co-venture" },
  description:
    "Bugünün hedeflerini yarının girişimlerine birlikte dönüştürüyoruz. İklim, sağlık, eğitim ve afet teknolojilerinde Venture Builder programı.",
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
