import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ApplySteps } from "@/components/apply/ApplySteps";
import { Eyebrow, HeroBackdrop, heroRise } from "@/components/site/PageHero";
import Link from "next/link";
import { applyHref, applyTarget } from "@/content/site";

/* Claude Design: "Basvuru Sureci" */

export const metadata: Metadata = pageMetadata(
  "/basvuru-sureci",
  "Başvuru Süreci",
  "İklim, sağlık, eğitim ve afet teknolojilerinde çözüm üreten en az iki kişilik ekipleri Venture Builder yolculuğuna davet ediyoruz.",
);


const priorities = [
  ["smile", "Kadın Kurucusu Olan Girişimler", "Kadın kurucusu veya yöneticisi bulunan ekipler."],
  ["hard-hat", "Depremden Etkilenen Girişimler", "6 Şubat Kahramanmaraş depreminden etkilenen girişimciler."],
  ["timer", "Satılabilir Ürün/Servis Geliştirenler", "Satılabilir, müşterisi doğrulanmış çözümler sunan takımlar."],
] as const;

const serifAccent = "font-serif font-bold italic tracking-[-0.01em] text-brand-red";
const h2 = "m-0 text-center text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink";

export default function BasvuruSureciPage() {
  return (
    <div data-stagger="110">
      {/* Hero */}
      <section
        data-hero
        className="relative -mt-20 flex min-h-svh items-center overflow-hidden px-6 pb-[clamp(60px,10vh,100px)] pt-[clamp(110px,15vh,150px)]"
      >
        <HeroBackdrop fadeHeight="h-[min(30vh,240px)]" blobBottom="bottom-[-34%]" dotsOverFade />
        <div className="relative mx-auto grid w-full max-w-[1140px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-[clamp(32px,5vw,80px)]">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-ink" style={heroRise(0)}>
              Birlikte Etki Yaratın
            </Eyebrow>
            <h1
              className="anim-rise m-0 text-balance text-[clamp(40px,5.4vw,76px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-brand-red"
              style={heroRise(1)}
            >
              Çözüm Odaklı, Kararlı Ekipler Arıyoruz
            </h1>
            <p
              className="anim-rise m-0 max-w-[540px] text-pretty text-[clamp(15px,1.25vw,17px)] leading-[1.7] text-[#4f4f4f]"
              style={heroRise(2)}
            >
              İklim, sağlık, eğitim ve afet teknolojilerindeki kritik sorunlara çözüm üretmek isteyen{" "}
              <strong className="font-bold text-ink">en az iki kişilik</strong> ekipleri Venture
              Builder yolculuğuna davet ediyoruz. Fikir aşamasından ölçeklenmeye kadar mentorluk,
              eğitim ve yatırım fırsatlarıyla girişiminizin her adımında yanınızdayız.
            </p>
          </div>
          <div className="anim-rise relative flex justify-center" style={heroRise(3)}>
            <div className="absolute left-1/2 top-1/2 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff_45%,rgba(255,255,255,0)_70%)]" />
            <div className="relative aspect-[940/970] w-[min(100%,560px,66vh)]">
              <Image
                src="/assets/ill-basvuru-hero.webp"
                alt="Tablete birlikte bakan iki girişimci"
                fill
                priority
                sizes="(min-width: 900px) 560px, 90vw"
                className="anim-floaty object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Başvuru Adımları */}
      <section className="px-6 py-[clamp(80px,10vw,130px)]">
        <h2 data-reveal className={`${h2} mx-auto mb-[clamp(48px,6vw,80px)]`}>
          Başvuru <span className={serifAccent}>Adımları</span> Neler?
        </h2>
        <div className="mx-auto grid max-w-[1140px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-[clamp(32px,5vw,80px)]">
          <div data-reveal className="sticky top-[110px] flex justify-center">
            <div className="relative aspect-[1000/1015] w-[min(100%,500px,64vh)]">
              <Image
                src="/assets/ill-basvuru-adimlar.webp"
                alt="Kontrol listesi önünde çak yapan iki girişimci"
                fill
                sizes="(min-width: 900px) 500px, 90vw"
                className="anim-floaty object-contain"
                style={{ "--floaty": "4.2s" } as CSSProperties}
              />
            </div>
          </div>
          <ApplySteps />
        </div>
      </section>

      {/* Kimlere Öncelik Veriyoruz? */}
      <section className="bg-surface px-6 py-[clamp(80px,10vw,130px)]">
        <h2 data-reveal className={`${h2} mx-auto mb-[clamp(40px,5vw,64px)]`}>
          Kimlere <span className={serifAccent}>Öncelik</span> Veriyoruz?
        </h2>
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-[18px] min-[808px]:grid-cols-3">
          {priorities.map(([icon, title, body]) => (
            <div
              key={title}
              data-reveal
              className="group grid cursor-default grid-cols-[72px_minmax(0,1fr)] items-start gap-5 rounded-[18px] border border-ink/[0.06] bg-white p-7 shadow-[0_2px_10px_rgba(17,17,17,0.03)] transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-brand-red/50 hover:shadow-[0_24px_50px_rgba(200,16,46,0.14)]"
            >
              <div className="relative size-[72px] rounded-full bg-white shadow-[0_10px_26px_rgba(17,17,17,0.08)] transition-[background,transform] duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-[1.08] group-hover:bg-brand-red">
                <span
                  className="icon-mask absolute inset-[26%] text-ink transition-colors duration-[350ms] group-hover:text-white"
                  style={{ "--icon": `url(/assets/fx/${icon}.svg)` } as CSSProperties}
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[clamp(18px,1.5vw,21px)] font-extrabold leading-[1.25] tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-brand-red">
                  {title}
                </span>
                <span className="text-[15px] leading-[1.65] text-body">{body}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-[clamp(72px,9vw,120px)]">
        <div
          data-reveal
          className="relative mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-8 overflow-hidden rounded-3xl bg-ink p-[clamp(40px,6vw,72px)] text-white"
        >
          <div className="pointer-events-none absolute -right-[120px] -top-40 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.55)_0%,rgba(200,16,46,0)_65%)] blur-[10px]" />
          <div className="relative flex max-w-[620px] flex-col gap-3.5">
            <h2 className="m-0 text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              Ekibiniz hazır mı?
            </h2>
            <p className="m-0 text-base leading-[1.65] text-white/70">
              Başvurunuzu tamamlayın, Venture Builder yolculuğuna birlikte başlayalım.
            </p>
          </div>
          <Link
            id="basvuru"
            href={applyHref}
            {...applyTarget}
            className="relative flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-[13px] font-bold tracking-[0.04em] text-ink transition-[background,color,gap] duration-300 hover:gap-3.5 hover:bg-brand-red hover:text-white"
          >
            Programa Başvur<span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
