/**
 * Site genelindeki metinler — kaynak: Claude Design "TSKB co-venture v3".
 * Header, footer ve tüm sayfalar menü/rotaları buradan okur; yeni sayfa eklerken
 * önce `nav` listesine ekleyin.
 */

export type NavItem = { href: string; label: string; ready: boolean };

/** `ready: false` olan sayfalar henüz kodlanmadı; bağlantılar 404 yerine "#" olur. */
export const nav: NavItem[] = [
  { href: "/", label: "Anasayfa", ready: true },
  { href: "/girisimler", label: "Girişimler", ready: true },
  { href: "/basvuru-sureci", label: "Başvuru Süreci", ready: true },
  { href: "/biz-kimiz", label: "Biz Kimiz", ready: true },
];

/**
 * Sitenin yayındaki adresi — canonical, sitemap, robots ve Open Graph linkleri buradan üretilir.
 * Build sırasında NEXT_PUBLIC_SITE_URL ile değiştirilebilir. Özel alan adı bağlanınca güncelleyin.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://coventure.tskb.com.tr").replace(/\/$/, "");

export const siteName = "TSKB co-venture";
/** Sosyal medya paylaşım görseli (1200×630) */
export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "TSKB co-venture · Venture Builder — Bugünün hedeflerini yarının girişimlerine dönüştürüyoruz.",
};
export const siteDescription =
  "TSKB ve Türkiye Girişimcilik Vakfı'nın Venture Builder programı: iklim, sağlık, eğitim ve afet teknolojilerinde fikirden pazara kadar girişimlerle birlikte inşa ediyoruz.";

/** Menüde görünmeyen ama var olan sayfalar (linkTo bunları da hazır sayar) */
const hiddenRoutes = ["/basvur"];

/** Hazır olmayan bir rotaya giden bağlantıyı "#" olarak döndürür. */
export function linkTo(href: string): string {
  const path = href.split("#")[0] || "/";
  if (hiddenRoutes.includes(path)) return href;
  const item = nav.find((n) => n.href === path);
  return item && !item.ready ? "#" : href;
}

/**
 * /basvur sayfası.
 * - open: false → "yeni dönemde haber ver" formuna (notifyFormUrl) giden buton.
 * - open: true  → başvuru formuna (formUrl) giden buton.
 * Formlar sitenin dışında (Google Form / Typeform vb.); yeni sekmede açılır.
 */
export const application = {
  open: true,
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScmKb7Q0aBMXsIf2Ehow8xI_pA2a40flS_Xzesulg19yhk8nQ/viewform" as string | null,
  notifyFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScmKb7Q0aBMXsIf2Ehow8xI_pA2a40flS_Xzesulg19yhk8nQ/viewform" as string | null,
};

/**
 * "Programa Başvur" butonlarının hedefi: başvurular açıkken doğrudan başvuru formu
 * (yeni sekmede), kapalıyken /basvur sayfası ("yeni dönemi ilk siz duyun").
 */
export const applyHref = application.open && application.formUrl ? application.formUrl : "/basvur";
export const applyIsExternal = applyHref.startsWith("http");
export const applyTarget = applyIsExternal
  ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
  : {};

/** Program partnerleri — logoları ve kartları tıklanınca kurumların sitesine gider (yeni sekme) */
export const partners = {
  tskb: {
    name: "TSKB",
    fullName: "Türkiye Sınai Kalkınma Bankası",
    url: "https://www.tskb.com.tr",
    logo: { src: "/assets/logo-tskb.png", width: 358, height: 165 },
    logoT: { src: "/assets/logo-tskb-t.png", width: 358, height: 165 },
  },
  gv: {
    name: "Girişimcilik Vakfı",
    fullName: "Türkiye Girişimcilik Vakfı",
    url: "https://girisimcilikvakfi.org",
    logo: { src: "/assets/logo-gv.png", width: 727, height: 159 },
    logoT: { src: "/assets/logo-gv-t.png", width: 727, height: 159 },
  },
} as const;

export type PartnerKey = keyof typeof partners;

/** Dış bağlantılar için ortak öznitelikler */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const focusAreas = [
  { key: "iklim", label: "İklim" },
  { key: "saglik", label: "Sağlık" },
  { key: "egitim", label: "Eğitim" },
  { key: "afet", label: "Afet Teknolojileri" },
] as const;

export type FocusKey = (typeof focusAreas)[number]["key"];

export const home = {
  hero: {
    eyebrow: "Venture Builder Programı",
    rotating: ["Hedeflerini", "Fikirlerini", "Hayallerini"],
    description:
      "Venture Builder programı ile iki farklı başvuru döneminde, hem sıfırdan başlayan girişimlere yapı kazandırıyor, hem de ileri aşamadaki girişimcilerin mevcut ürünlerini etki ve yatırım odağıyla büyütüyoruz.",
    tracks: [
      {
        num: "01 — FİKİR AŞAMASI",
        label: "Fikir aşaması için başvur",
        href: applyHref,
      },
      {
        num: "02 — İLERİ AŞAMA",
        label: "İleri aşama girişim olarak başvur",
        href: applyHref,
      },
    ],
  },
  ventureBuilder: {
    eyebrow: "Hızlandırmadan Öte, Yapı Kurucu Bir Model",
    title: "Venture Builder Nedir?",
    items: [
      [
        "Fikirden Pazara Kadar Tüm Süreçte Destek Sağlar",
        "Fikir geliştirme, müşteri doğrulama, MVP üretimi, pazara giriş ve yatırım hazırlığını entegre bir şekilde yürütürüz.",
      ],
      [
        "Teknik ve Stratejik Mentorluk Sunar",
        "Uzmanlarla birebir çalışma imkânı sunar, sahadan alınan geri bildirimlerle hızlı yol almanızı sağlar.",
      ],
      [
        "Her Ekip İçin Özelleştirilmiş İçerikler Sağlar",
        "Kapsayıcı değil, kişiselleştirilmiş bir deneyim sunar. İhtiyaçlarınıza göre eğitim ve destek alırsınız.",
      ],
      [
        "Ortak Üretim Kültürüyle Uzun Vadeli Yol Arkadaşlığı Kurar",
        "Girişimi yalnız bırakmaz; onunla birlikte üretir, karar verir ve büyütür.",
      ],
    ] as [string, string][],
  },
  support: {
    // Program grup fotoğrafı (ACAN0134) — 4:3 alana ortadan kırpılarak yerleşir
    image: "/assets/destek-gorsel.webp" as string | null,
    text: "Program sonunda öne çıkan girişimlere, sadece finansal değil; iş modeli, pazarlama stratejisi ve topluluk etkisiyle harmanlanmış sürdürülebilir bir yatırım desteği sunuyoruz. Ürün-pazar uyumunu yakalayan girişimler için demo day ve yatırımcı eşleştirme süreçleriyle doğrudan yatırımcılarla buluşturuyoruz. Programı tamamladığınızda, büyümeye ve yatırım almaya hazır olacaksınız.",
  },
  people: [
    { icon: "mentor", label: "Alanında Uzman Mentorlar" },
    { icon: "kurumsal", label: "Kurumsal Partnerler" },
    { icon: "yatirimci", label: "Yatırımcılar" },
    { icon: "topluluk", label: "Topluluk ve Medya Temsilcileri" },
    { icon: "ekosistem", label: "Girişimcilik Ekosistemi Paydaşları" },
  ],
  // Açıklamada boş satır (\n\n) → ayrı paragraf
  difference: [
    [
      "0’dan MVP’ye, MVP’den pazara girişe kadar destek verir.",
      "Çoğu hızlandırma programı yalnızca MVP’si olan girişimleri kabul eder. Biz ise henüz fikir aşamasındaki ekipleri de dahil ederek ürün geliştirme sürecine adım adım eşlik ediyoruz.",
    ],
    [
      "İleri aşamadaki girişimciler için özelleştirilmiş onboarding sunar.",
      "İlk başvuru döneminde programa dahil olan girişimlerle çalışmalarımız sürerken, ikinci dönemde hazır ürünü olan ancak pivot etmek veya büyümek isteyen girişimler de programa dahil olur. Öz değerlendirme süreciyle girişimlerin özel ihtiyaçlarına göre içerikler tasarlıyoruz.",
    ],
    [
      "Gerçek problemlere çözüm geliştirmeyi önceler.",
      "İklim, eğitim, sağlık ve afet teknolojileri alanlarında sahada karşılığı olan, müşteriyle test edilebilen ve etkisi yüksek sorunlara çözüm üreten ekipleri seçiyoruz.",
    ],
    [
      "Satılabilir çözümlere odaklanır.",
      "Yalnızca problem-çözüm uyumu değil; pazar uyumu ve müşteriyle ürün arasındaki bağ da önceliğimiz. TSKB’nin kurumsal müşteri ağı, bu doğrulama sürecini destekliyor.",
    ],
    [
      "Program sonunda tüm girişimlerin yatırım alabilirlikleri desteklenir.",
      "Yalnızca içerik sunmakla kalmıyor; girişimlerin sürdürülebilirliği için yatırım hazırlığı, yatırımcı sunumları ve potansiyel fon yapılarıyla destekliyoruz.",
    ],
    [
      "12 ay süren uzun soluklu ve kademeli bir gelişim modeli sunar.",
      "Diğer programların çoğu 3-6 ay sürerken, Venture Builder modeli girişimlerin her aşamasını sağlam bir şekilde inşa edene kadar girişimi aşama aşama büyütüyor.",
    ],
    [
      "Program gerçek bir ortaklık kültürü yaratır.",
      "Sağlayıcı değil, kolaylaştırıcı değil, girişimlerin yapı ortağıyız.\n\nÇünkü her güçlü girişim, doğru yapı taşlarıyla kurulur. Venture Builder, girişimcilerin yanında duran değil, onlarla birlikte kuran bir model.",
    ],
  ] as [string, string][],
};
