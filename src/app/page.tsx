import Image from "next/image";
import { Accordion } from "@/components/home/Accordion";
import { FocusAreas } from "@/components/home/FocusAreas";
import { HomeHero } from "@/components/home/HomeHero";
import { external, home, partners, siteDescription, siteName, siteUrl } from "@/content/site";

/* Claude Design: "TSKB co-venture v3" — Anasayfa */

const eyebrow =
  "flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-red";
const h2Big = "m-0 text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink";
const h2Mid =
  "m-0 text-balance text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink";
const lead = "m-0 max-w-[520px] text-pretty text-[clamp(15px,1.2vw,16px)] leading-[1.75] text-body";
const card = "rounded-2xl bg-white shadow-[0_24px_60px_rgba(17,17,17,0.08)]";

/** Arama motorları için yapılandırılmış veri (schema.org) */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: siteName,
      alternateName: "co-venture",
      url: siteUrl,
      logo: `${siteUrl}/icons/icon-512.png`,
      description: siteDescription,
      parentOrganization: [partners.tskb, partners.gv].map((p) => ({
        "@type": "Organization",
        name: p.fullName,
        url: p.url,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      inLanguage: "tr-TR",
      publisher: { "@id": `${siteUrl}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeHero />

      {/* Venture Builder Nedir? */}
      <section className="bg-surface px-6 py-[clamp(80px,11vw,140px)]">
        <div className="mx-auto grid max-w-[1140px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-[clamp(40px,6vw,88px)]">
          <div className="flex flex-col gap-6 pt-6">
            <span data-reveal className={eyebrow}>
              <span className="h-0.5 w-7 bg-brand-red" />
              {home.ventureBuilder.eyebrow}
            </span>
            <h2 data-reveal className={h2Big}>
              {home.ventureBuilder.title}
            </h2>
            <p data-reveal className={lead}>
              Venture Builder, bir girişimi fikirden pazara, pazardan ölçeklenmeye kadar adım adım
              inşa eden ve doğrudan destek veren bir yapı modelidir.{" "}
              <strong className="font-bold text-ink">Program Vizyonumuz</strong> ile Türkiye’nin
              sürdürülebilir gelecek hedeflerine katkı sunarak, iklim, sağlık, eğitim ve afet
              teknolojileri alanlarında sosyal etkisi yüksek, yatırım ve pazara hazır girişimleri
              birlikte inşa ediyoruz. Bu program ile girişimleri sadece desteklemekle kalmıyor,
              girişimi ve ekibi adım adım geliştiriyoruz.
            </p>
          </div>
          <div className="relative pb-11 pl-9">
            <div
              data-reveal
              data-fx="grow"
              className="absolute bottom-0 left-0 h-[200px] w-[78%] origin-bottom-left rounded-2xl bg-brand-red"
            />
            <div data-reveal className={`relative px-[clamp(20px,3vw,36px)] py-2.5 ${card}`}>
              <Accordion items={home.ventureBuilder.items} />
            </div>
          </div>
        </div>
      </section>

      {/* Program Partnerleri */}
      <section className="overflow-x-clip px-6 py-[clamp(80px,10vw,130px)] text-center">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-[clamp(48px,6vw,80px)]">
          <h2
            data-reveal
            className="m-0 text-[clamp(30px,3.4vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
          >
            Program Partnerleri
          </h2>
          <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[clamp(20px,5vw,64px)]">
            <a
              data-reveal
              data-fx="left"
              href={partners.tskb.url}
              {...external}
              aria-label={`${partners.tskb.fullName} web sitesi (yeni sekmede açılır)`}
              className="flex justify-center py-7 transition-transform duration-500 ease-out-soft hover:scale-105"
            >
              <Image
                src={partners.tskb.logo.src}
                alt="TSKB"
                width={partners.tskb.logo.width}
                height={partners.tskb.logo.height}
                className="h-[clamp(40px,5.4vw,66px)] w-auto max-w-full"
              />
            </a>
            <div className="flex flex-col items-center gap-3.5 self-stretch">
              <span data-reveal data-fx="growy" className="w-px flex-1 origin-bottom bg-ink/[0.14]" />
              <span data-reveal className="text-xl font-light leading-none text-brand-red">
                ×
              </span>
              <span data-reveal data-fx="growy" className="w-px flex-1 origin-top bg-ink/[0.14]" />
            </div>
            <a
              data-reveal
              data-fx="right"
              href={partners.gv.url}
              {...external}
              aria-label={`${partners.gv.fullName} web sitesi (yeni sekmede açılır)`}
              className="flex justify-center py-7 transition-transform duration-500 ease-out-soft hover:scale-105"
            >
              <Image
                src={partners.gv.logo.src}
                alt="Girişimcilik Vakfı"
                width={partners.gv.logo.width}
                height={partners.gv.logo.height}
                className="h-[clamp(38px,5vw,62px)] w-auto max-w-full"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Odak Alanları */}
      <section className="bg-surface px-6 py-[clamp(80px,10vw,130px)] text-center">
        <h2 data-reveal className={`${h2Mid} mb-[clamp(40px,5vw,64px)]`}>
          Odak Alanları
        </h2>
        <FocusAreas />
      </section>

      {/* Destek */}
      <section className="px-6 py-[clamp(80px,11vw,140px)]">
        <div className="mx-auto grid max-w-[1140px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-[clamp(40px,6vw,88px)]">
          <div className="relative pb-11 pr-9">
            <div
              data-reveal
              data-fx="grow"
              className="absolute bottom-0 right-0 h-[62%] w-[72%] origin-bottom-right rounded-2xl bg-brand-red"
            />
            <div
              data-reveal
              data-fx="wipe"
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f2f2f2] shadow-[0_24px_60px_rgba(17,17,17,0.1)]"
            >
              {home.support.image ? (
                <Image
                  src={home.support.image}
                  alt="TSKB co-venture programından bir kare"
                  fill
                  sizes="(min-width: 1140px) 520px, 90vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-sm text-subtle">
                  Program / ekip fotoğrafı
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-[26px]">
            <h2 data-reveal className={`${h2Big} text-balance`}>
              Peki Sizi Hangi Alanlarda <span className="text-brand-red">Destekliyoruz?</span>
            </h2>
            <p data-reveal className={lead}>
              {home.support.text}
            </p>
          </div>
        </div>
      </section>

      {/* Sizi Doğru Kişilerle Buluşturuyoruz */}
      <section className="overflow-hidden px-6 py-[clamp(80px,10vw,130px)] text-center">
        <h2 data-reveal className={`${h2Mid} mx-auto mb-[18px] max-w-[760px]`}>
          Sizi Doğru Kişilerle Buluşturuyoruz
        </h2>
        {/* Geniş ekran: basamaklı kartlar */}
        <div className="mx-auto mt-[clamp(32px,5vw,56px)] hidden max-w-[1100px] grid-cols-5 items-end gap-3.5 min-[720px]:grid">
          {home.people.map((p, i) => (
            <div
              key={p.icon}
              data-reveal
              className="group flex min-h-[clamp(200px,20vw,240px)] cursor-default flex-col items-start justify-between gap-6 rounded-[18px] border border-ink/[0.08] bg-white px-[18px] pb-6 pt-[22px] text-left shadow-[0_2px_10px_rgba(17,17,17,0.03)] transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-2 hover:border-brand-red/50 hover:shadow-[0_24px_50px_rgba(200,16,46,0.16)]"
              style={{ marginBottom: i * 28 }}
            >
              <div className="flex w-full items-start justify-between">
                <Image
                  src={`/assets/ic2-${p.icon}.png`}
                  alt=""
                  width={183}
                  height={183}
                  className="size-16 rounded-full transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110"
                />
                <span className="text-xs font-bold tracking-[0.08em] text-[#aaa] transition-colors duration-300 group-hover:text-brand-red">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-balance text-[clamp(14px,1.35vw,17px)] font-extrabold leading-[1.25] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-brand-red">
                  {p.label}
                </span>
                <span className="block h-0.5 w-10 origin-left scale-x-[0.35] rounded-sm bg-brand-red transition-transform duration-[550ms] ease-out-soft group-hover:scale-x-100" />
              </div>
            </div>
          ))}
        </div>
        {/* Dar ekran: liste */}
        <div className="mx-auto mt-8 flex max-w-[520px] flex-col gap-2.5 min-[720px]:hidden">
          {home.people.map((p) => (
            <div
              key={p.icon}
              data-reveal
              className="flex items-center gap-4 rounded-2xl border border-ink/[0.08] bg-white px-4 py-3 text-left"
            >
              <Image
                src={`/assets/ic2-${p.icon}.png`}
                alt=""
                width={183}
                height={183}
                className="size-[52px] rounded-full"
              />
              <span className="text-[15px] font-bold text-ink">{p.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Diğer Programlardan Farkımız Ne? */}
      <section className="bg-surface px-6 py-[clamp(80px,10vw,130px)]">
        <h2 data-reveal className={`${h2Mid} mx-auto mb-[clamp(40px,5vw,60px)] max-w-[760px] text-center`}>
          Diğer Programlardan <span className="text-brand-red">Farkımız</span> Ne?
        </h2>
        <div
          data-reveal
          className="mx-auto max-w-[860px] rounded-[18px] bg-white px-[clamp(20px,3.4vw,40px)] py-2 shadow-[0_24px_60px_rgba(17,17,17,0.07)]"
        >
          <Accordion items={home.difference} size="lg" />
        </div>
      </section>
    </>
  );
}
