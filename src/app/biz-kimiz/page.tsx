import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Eyebrow, HeroBackdrop, heroRise } from "@/components/site/PageHero";
import { external, partners as partnerInfo, type PartnerKey } from "@/content/site";

/* Claude Design: "Biz Kimiz" */

export const metadata: Metadata = pageMetadata(
  "/biz-kimiz",
  "Biz Kimiz",
  "Türkiye Girişimcilik Vakfı ve TSKB: Venture Builder programının arkasındaki güçlü iş birliği.",
);


// 3. eleman: kart tıklanınca gidilecek kurum (yoksa tıklanmaz)
const reasons: [string, string, PartnerKey | null][] = [
  [
    "Güçlü Girişimcilik Topluluğu",
    "On binlerce genci destekleyen Girişimcilik Vakfı’nın topluluğu ve program tasarımı deneyimi.",
    "gv",
  ],
  [
    "Finansal ve Stratejik Güç",
    "Türkiye’nin ilk özel kalkınma ve yatırım bankası TSKB’nin yatırım ağı ve sektörel uzmanlığı.",
    "tskb",
  ],
  [
    "Uçtan Uca Destek",
    "Fikirden pazara, pazardan ölçeklenmeye kadar mentorluk, eğitim ve yatırım fırsatları.",
    null,
  ],
];

const partners = [
  {
    key: "gv" as PartnerKey,
    title: "Türkiye Girişimcilik Vakfı",
    quote:
      "Potansiyeli ve dünyayı değiştirecek fikirleri olan herkes, koşulları ne olursa olsun girişimci olma hakkına sahiptir.",
    logo: { src: "/assets/logo-gv-t.png", alt: "Girişimcilik Vakfı", w: 727, h: 159 },
    closing: "Bu vizyon, Venture Builder’ın temelini oluşturuyor.",
    about:
      "Girişimcilik Vakfı, Türkiye’de girişimcilik kültürünü yaygınlaştırmak, gençlere fırsat eşitliği sağlamak ve girişimci bakış açısıyla çözüm üretebilen bireyler yetiştirmek amacıyla kurulmuştur. Bugüne kadar Türkiye’nin dört bir yanından on binlerce genci, girişimcilik potansiyelleri doğrultusunda destekleyen vakıf, bu misyonu Venture Builder programı aracılığıyla bir adım öteye taşıyor.",
    roles: [
      "Özgün program tasarımı",
      "360° büyüme desteği",
      "Mentorluk & topluluk & görünürlük",
      "Etki odaklı girişimler için yol haritası",
    ],
  },
  {
    key: "tskb" as PartnerKey,
    title: "Türkiye Sınai Kalkınma Bankası",
    quote: "Gerçek etki; finansal destek kadar, düşünsel ve yapısal katkıyla da mümkündür.",
    logo: { src: "/assets/logo-tskb-t.png", alt: "TSKB", w: 358, h: 165 },
    closing: "Venture Builder programındaki varlığımız, bu anlayışın bir yansımasıdır.",
    about:
      "TSKB, Türkiye’nin ilk özel kalkınma ve yatırım bankası olarak, sürdürülebilirlik, kapsayıcılık ve iklim odağında uzun yıllardır etki yaratan projelere finansal ve stratejik destek sunmaktadır. Ekonomik büyümeyle birlikte toplumsal ve çevresel faydayı da önceliklendiren TSKB, bu birikimini Venture Builder programı ile girişimcilik ekosistemine taşıyor.",
    roles: [
      "İklim, sağlık, afet teknolojilerine odaklı çözümleri teşvik",
      "Finansal rehberlik, yatırım ağı, iş birliği fırsatları",
      "Uzman jüri & sektörel mentorluk",
      "Müşterilere ulaşım için ağını açar",
    ],
  },
];

export default function BizKimizPage() {
  return (
    <div data-stagger="110">
      {/* Hero — Bu Ağ Neden Güçlü? */}
      <section
        data-hero
        className="relative -mt-20 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-[clamp(60px,10vh,100px)] pt-[clamp(130px,18vh,170px)] text-center"
      >
        <HeroBackdrop fadeHeight="h-[min(40vh,340px)]" />
        <Eyebrow center className="mb-[26px] text-brand-red" style={heroRise(0)}>
          Biz Kimiz
        </Eyebrow>
        <h1
          className="anim-rise relative m-0 text-[clamp(42px,6vw,88px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-brand-red"
          style={heroRise(1)}
        >
          Bu Ağ Neden Güçlü?
        </h1>
        <p
          className="anim-rise relative mt-6 text-[clamp(18px,1.8vw,24px)] font-medium text-[#333]"
          style={heroRise(2)}
        >
          Bu Ağın Sizi Öne Taşımasının 3 Nedeni
        </p>
        <div className="relative mt-[clamp(40px,6vh,64px)] grid w-full max-w-[1100px] grid-cols-1 gap-[18px] text-left min-[808px]:grid-cols-3">
          {reasons.map(([title, body, link], i) => {
            const Tag = link ? "a" : "div";
            const linkProps = link
              ? {
                  href: partnerInfo[link].url,
                  ...external,
                  "aria-label": `${title} — ${partnerInfo[link].fullName} web sitesi (yeni sekmede açılır)`,
                }
              : {};
            return (
            <Tag
              key={title}
              {...linkProps}
              className="group anim-rise flex flex-col gap-3.5 rounded-[18px] border border-ink/[0.08] bg-white/85 px-[26px] pb-7 pt-[26px] shadow-[0_4px_18px_rgba(17,17,17,0.04)] backdrop-blur-[8px] transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-brand-red/50 hover:shadow-[0_24px_50px_rgba(200,16,46,0.14)]"
              style={heroRise(3 + i)}
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-red text-[13px] font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[clamp(18px,1.5vw,21px)] font-extrabold tracking-[-0.02em] text-ink">
                {title}
              </span>
              <span className="text-[15px] leading-[1.65] text-body">{body}</span>
              {link ? (
                <span className="mt-auto pt-1 text-[13px] font-bold text-brand-red transition-[letter-spacing] duration-300 group-hover:tracking-[0.02em]">
                  {partnerInfo[link].url.replace(/^https?:\/\/(www\.)?/, "")} ↗
                </span>
              ) : null}
            </Tag>
            );
          })}
        </div>
      </section>

      {/* Partnerler: GV (kart solda) ve TSKB (kart sağda) */}
      {partners.map((p, i) => {
        const cardLeft = i === 0;
        const card = (
          <a
            data-reveal
            data-fx={cardLeft ? "cardL" : "cardR"}
            href={partnerInfo[p.key].url}
            {...external}
            aria-label={`${p.title} web sitesi (yeni sekmede açılır)`}
            className="group relative flex flex-col gap-9 overflow-hidden rounded-[28px] bg-brand-red p-[clamp(32px,5vw,64px)] text-white shadow-[0_30px_70px_rgba(200,16,46,0.25)] transition-[transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_40px_80px_rgba(200,16,46,0.35)]"
          >
            <div
              className={`pointer-events-none absolute -top-40 size-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0)_65%)] ${
                cardLeft ? "-right-[140px]" : "-left-[140px]"
              }`}
            />
            <div className="relative flex flex-col gap-3">
              <span className="text-xs font-bold tracking-[0.16em] opacity-80">BİZ KİMİZ?</span>
              <p className="m-0 text-pretty text-[clamp(15px,1.2vw,16px)] leading-[1.75] text-white/95">
                {p.about}
              </p>
            </div>
            <div className="relative flex flex-col gap-3.5">
              <span className="text-xs font-bold tracking-[0.16em] opacity-80">PROGRAMDAKİ ROLÜMÜZ</span>
              <div className="flex flex-col gap-2.5">
                {p.roles.map((r) => (
                  <div key={r} data-reveal className="flex items-start gap-3 text-[15px] leading-normal text-white">
                    <span className="mt-px flex size-5 flex-none items-center justify-center rounded-full bg-white/[0.18] text-[11px]">
                      ✓
                    </span>
                    {r}
                  </div>
                ))}
              </div>
            </div>
            <span className="relative flex items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-xs font-bold tracking-[0.04em] text-brand-red transition-[gap] duration-300 group-hover:gap-3">
              {partnerInfo[p.key].url.replace(/^https?:\/\/(www\.)?/, "")}
              <span aria-hidden>↗</span>
            </span>
          </a>
        );
        const text = (
          <div className="flex flex-col gap-[26px]">
            <h2
              data-reveal
              className="m-0 text-balance text-[clamp(36px,4.4vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-brand-red"
            >
              {p.title}
            </h2>
            <figure data-reveal className="m-0 flex flex-col gap-[18px] border-l-2 border-brand-red pl-[22px]">
              <blockquote className="m-0 text-pretty p-0 font-serif text-[clamp(20px,1.8vw,25px)] font-semibold italic leading-[1.45] text-ink">
                “{p.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="h-px w-6 bg-subtle" />
                <a
                  href={partnerInfo[p.key].url}
                  {...external}
                  aria-label={`${p.title} web sitesi (yeni sekmede açılır)`}
                  className="transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80"
                >
                  <Image
                    src={p.logo.src}
                    alt={p.logo.alt}
                    width={p.logo.w}
                    height={p.logo.h}
                    className="h-[30px] w-auto"
                  />
                </a>
              </figcaption>
            </figure>
            <p data-reveal className="m-0 text-[clamp(16px,1.3vw,18px)] leading-[1.65] text-[#444]">
              {p.closing}
            </p>
          </div>
        );
        return (
          <section
            key={p.title}
            // Son bölüm (TSKB) footer ile aynı gri tonda; alt boşluk kısaltıldı ki arada boş şerit kalmasın
            className={`overflow-x-clip px-6 pt-[clamp(60px,8vw,110px)] ${
              cardLeft ? "pb-[clamp(60px,8vw,110px)]" : "bg-surface pb-[clamp(40px,4vw,60px)]"
            }`}
          >
            <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-[clamp(36px,6vw,88px)]">
              {cardLeft ? (
                <>
                  {card}
                  {text}
                </>
              ) : (
                <>
                  {text}
                  {card}
                </>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
