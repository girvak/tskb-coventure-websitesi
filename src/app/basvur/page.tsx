import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Eyebrow, HeroBackdrop, heroRise } from "@/components/site/PageHero";
import { application, external } from "@/content/site";

/* "Programa Başvur" butonlarının hedefi.
   Ortalanmış hero (Biz Kimiz / Girişimler gibi) + tek bir kart: iki adım kesikli çizgiyle
   bağlı, altta forma giden buton. Kartın arkasında anasayfadaki gibi kırmızı panel.
   Formun kendisi sitenin dışında (application.notifyFormUrl / formUrl). */

export const metadata: Metadata = pageMetadata(
  "/basvur",
  "Başvur",
  "TSKB co-venture Venture Builder programına başvurun: kısa başvuru formunu doldurun, ekibimiz değerlendirip sizinle iletişime geçsin.",
);


const closedSteps = [
  ["file-pen-line", "Kısa formu doldurun", "Adınız, e-postanız ve birkaç cümleyle ekibiniz. Bir dakikanızı almaz."],
  ["calendar-days", "Başvurular açılınca haber verelim", "Yeni dönem başladığı gün size e-posta gönderelim, ilk başvuranlardan siz olun."],
] as const;

const openSteps = [
  ["file-pen-line", "Başvuru formunu doldurun", "Ekibinizi, çözmek istediğiniz problemi ve motivasyonunuzu anlatın."],
  ["search-check", "Değerlendirme ve mülakat", "Kısa listeye kalan ekiplerle birebir görüşüp yola birlikte çıkıyoruz."],
] as const;

const accent = "font-serif font-bold italic tracking-[-0.01em] text-brand-red";

export default function BasvurPage() {
  const open = application.open;
  const href = (open ? application.formUrl : application.notifyFormUrl) ?? "#";
  const steps = open ? openSteps : closedSteps;

  return (
    <section
      data-hero
      className="relative -mt-20 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-[clamp(72px,12vh,120px)] pt-[clamp(120px,17vh,170px)] text-center"
    >
      <HeroBackdrop fadeHeight="h-[min(40vh,340px)]" />

      <Eyebrow center className="mb-[26px] text-brand-red" style={heroRise(0)}>
        {open ? "Başvurular Açık" : "Yeni Dönem"}
      </Eyebrow>

      <h1
        className="anim-rise relative m-0 max-w-[900px] text-balance text-[clamp(40px,5.6vw,82px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
        style={heroRise(1)}
      >
        {open ? (
          <>
            Ekibinizle Yola <span className={accent}>Çıkmaya</span> Hazır mısınız?
          </>
        ) : (
          <>
            Yeni Dönemi <span className={accent}>İlk</span> Siz Duyun
          </>
        )}
      </h1>

      <p
        className="anim-rise relative mx-auto mt-6 max-w-[620px] text-pretty text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-[#4f4f4f]"
        style={heroRise(2)}
      >
        {open ? (
          <>
            İklim, sağlık, eğitim ve afet teknolojilerinde çözüm üreten{" "}
            <strong className="font-bold text-ink">en az iki kişilik</strong> ekipleri bekliyoruz.
          </>
        ) : (
          <>
            Şu anda bu dönemin ekipleriyle birlikte çalışıyoruz. Bir sonraki dönemde yer almak
            istiyorsanız kısa formu doldurun; <strong className="font-bold text-ink">başvurular açıldığı gün</strong>{" "}
            size haber verelim.
          </>
        )}
      </p>

      {/* Kart: iki adım + buton */}
      <div className="anim-rise relative mt-[clamp(40px,6vh,64px)] w-full max-w-[880px]" style={heroRise(3)}>
        <div className="absolute -bottom-5 -right-5 h-[64%] w-[70%] rounded-[28px] bg-brand-red max-sm:hidden" />
        <div className="relative rounded-[28px] border border-ink/[0.06] bg-white px-[clamp(16px,4vw,56px)] pb-[clamp(28px,4vw,44px)] pt-[clamp(32px,4.5vw,52px)] shadow-[0_30px_70px_rgba(17,17,17,0.1)]">
          <ol className="relative m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 sm:gap-[clamp(32px,6vw,80px)]">
            {/* adımları bağlayan kesikli çizgi (masaüstü) */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-[calc(25%+44px)] right-[calc(25%+44px)] top-8 hidden border-t-2 border-dashed border-brand-red/35 sm:block"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-8 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 text-base leading-none text-brand-red sm:block"
            >
              →
            </span>
            {steps.map(([icon, title, body], i) => (
              <li key={title} className="flex flex-col items-center gap-3">
                <span
                  className={`relative flex size-16 items-center justify-center rounded-full border-2 border-brand-red ${
                    i === 0 ? "bg-brand-red shadow-[0_0_0_8px_rgba(200,16,46,0.12)]" : "bg-white"
                  }`}
                >
                  <span
                    className={`icon-mask size-7 ${i === 0 ? "text-white" : "text-brand-red"}`}
                    style={{ "--icon": `url(/assets/fx/${icon}.svg)` } as CSSProperties}
                  />
                </span>
                <span className="mt-1 text-[11px] font-bold tracking-[0.14em] text-brand-red">
                  ADIM {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-balance text-[clamp(18px,1.6vw,21px)] font-extrabold leading-[1.25] tracking-[-0.02em] text-ink">
                  {title}
                </span>
                <span className="max-w-[300px] text-pretty text-[15px] leading-[1.65] text-body">{body}</span>
              </li>
            ))}
          </ol>

          <div className="mt-[clamp(28px,4vw,40px)] flex flex-col items-center gap-4 border-t border-ink/[0.08] pt-[clamp(24px,3.5vw,36px)]">
            <a
              href={href}
              {...(href !== "#" ? external : {})}
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-4 text-center text-[13px] font-bold tracking-normal text-white sm:gap-2.5 sm:px-8 sm:text-sm sm:tracking-[0.04em] shadow-[0_14px_30px_rgba(17,17,17,0.18)] transition-[background,gap,box-shadow] duration-300 hover:gap-3.5 hover:bg-brand-red hover:shadow-[0_14px_30px_rgba(200,16,46,0.3)]"
            >
              {open ? "Başvuru Formunu Doldur" : "Haberdar Olmak İçin Formu Doldur"}
              <span aria-hidden>↗</span>
            </a>
            <span className="text-[13px] text-muted">
              Programı daha yakından tanımak için{" "}
              <Link href="/basvuru-sureci" className="font-semibold text-brand-red hover:text-brand-red-hover">
                başvuru sürecine
              </Link>{" "}
              göz atın.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
