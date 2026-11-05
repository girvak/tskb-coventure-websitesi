import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, HeroBackdrop, heroRise } from "@/components/site/PageHero";
import { applyHref, applyTarget, nav } from "@/content/site";

/* 404 — tasarımda yok; sitenin hero dilinden türetildi (blob + nokta ızgarası,
   kırmızı eyebrow, yükselen giriş animasyonu). Ortadaki "0" odak alanı ikonlarındaki
   kırmızı halka gibi; çevresinde Girişimler sayfasındaki pin halkası gibi nabız atar. */

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  description: "Aradığınız sayfa bulunamadı.",
};

const pill =
  "flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3.5 text-[13px] font-bold tracking-[0.04em] transition-[background,color,border-color,gap] duration-300 hover:gap-3.5";

export default function NotFound() {
  const links = nav.filter((n) => n.ready && n.href !== "/");

  return (
    <section className="relative -mt-20 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-[clamp(60px,10vh,100px)] pt-[clamp(120px,16vh,160px)] text-center">
      <HeroBackdrop fadeHeight="h-[min(36vh,300px)]" />

      <Eyebrow center className="mb-6 text-brand-red" style={heroRise(0)}>
        Hata 404
      </Eyebrow>

      <div
        aria-hidden
        className="anim-rise relative flex items-center justify-center gap-[0.04em] text-[clamp(120px,20vw,260px)] font-extrabold leading-none tracking-[-0.06em] text-ink"
        style={heroRise(1)}
      >
        <span>4</span>
        <span className="relative mx-[0.02em] inline-flex size-[0.74em] items-center justify-center">
          <span className="anim-pin-ring absolute inset-0 rounded-full border-[0.03em] border-brand-red" />
          <span className="anim-floaty relative flex size-full items-center justify-center rounded-full border-[0.12em] border-brand-red bg-white shadow-[0_0.1em_0.3em_rgba(200,16,46,0.18)]">
            <span className="size-[0.16em] rounded-full bg-brand-red" />
          </span>
        </span>
        <span>4</span>
      </div>

      <h1
        className="anim-rise relative m-0 mt-[clamp(24px,4vh,40px)] text-balance text-[clamp(30px,3.6vw,48px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink"
        style={heroRise(2)}
      >
        Aradığınız sayfa <span className="text-brand-red">bulunamadı</span>
      </h1>
      <p
        className="anim-rise relative mx-auto mt-5 max-w-[520px] text-pretty text-[clamp(15px,1.25vw,17px)] leading-[1.7] text-[#4f4f4f]"
        style={heroRise(3)}
      >
        Sayfa taşınmış, adı değişmiş ya da hiç var olmamış olabilir. Aşağıdaki bağlantılarla
        yolunuza devam edebilirsiniz.
      </p>

      <div
        className="anim-rise relative mt-9 flex flex-wrap items-center justify-center gap-3"
        style={heroRise(4)}
      >
        <Link href="/" className={`${pill} bg-ink text-white hover:bg-brand-red`}>
          <span aria-hidden>←</span>Anasayfaya Dön
        </Link>
        <Link
          href={applyHref}
          {...applyTarget}
          className={`${pill} border border-ink/15 bg-white/80 text-ink hover:border-brand-red hover:text-brand-red`}
        >
          Programa Başvur<span aria-hidden>→</span>
        </Link>
      </div>

      <nav
        aria-label="Diğer sayfalar"
        className="anim-rise relative mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
        style={heroRise(5)}
      >
        <span className="text-[11px] font-bold tracking-[0.16em] text-subtle">YA DA GÖZ ATIN</span>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group relative font-semibold text-ink transition-colors duration-300 hover:text-brand-red"
          >
            {l.label}
            <span className="absolute -bottom-1 left-0 right-0 h-px origin-left scale-x-0 bg-brand-red transition-transform duration-500 ease-out-soft group-hover:scale-x-100" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
