import Image from "next/image";
import Link from "next/link";
import { external, focusAreas, linkTo, nav, partners } from "@/content/site";
import { ToTopLink } from "./BackToTop";

const colTitle = "mb-1 text-[11px] font-bold tracking-[0.16em] text-brand-red";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-brand-red bg-footer px-6 pb-7 pt-[clamp(64px,8vw,104px)] text-ink">
      <div className="pointer-events-none absolute -right-[200px] -top-[260px] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(200,16,46,0.12)_0%,rgba(200,16,46,0)_65%)] blur-[20px]" />
      <div className="relative mx-auto flex max-w-[1140px] flex-col gap-[clamp(48px,6vw,80px)]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2
            data-reveal
            className="m-0 max-w-[760px] text-balance text-[clamp(32px,4.4vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em]"
          >
            Bugünün hedeflerini yarının <span className="text-brand-red">girişimlerine</span>{" "}
            dönüştürelim.
          </h2>
          <Link
            data-reveal
            href="/basvuru-sureci"
            className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-6 py-3.5 text-[13px] font-bold tracking-[0.04em] text-white transition-[background,gap] duration-300 hover:gap-3.5 hover:bg-brand-red"
          >
            Başvuru Süreci<span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-10 border-t border-ink/10 pt-[clamp(32px,4vw,48px)]">
          <div className="flex flex-col gap-[18px]">
            <Image
              src="/assets/logo-coventure-trim.png"
              alt="TSKB co-venture"
              width={513}
              height={81}
              className="h-[33px] w-auto self-start"
            />
            <p className="m-0 max-w-[260px] text-sm leading-[1.7] text-muted">
              İklim, sağlık, eğitim ve afet teknolojilerinde etki odaklı girişimleri birlikte
              inşa ediyoruz.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className={colTitle}>SAYFALAR</span>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={linkTo(item.href)}
                className="text-[15px] text-[#333] transition-colors duration-[250ms] hover:text-brand-red"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className={colTitle}>ODAK ALANLARI</span>
            {focusAreas.map((f) => (
              <span key={f.key} className="text-[15px] text-[#333]">
                {f.label}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-[18px]">
            <span className="text-[11px] font-bold tracking-[0.16em] text-brand-red">
              PROGRAM PARTNERLERİ
            </span>
            {(["tskb", "gv"] as const).map((k) => {
              const p = partners[k];
              return (
                <a
                  key={k}
                  href={p.url}
                  {...external}
                  aria-label={`${p.fullName} web sitesi (yeni sekmede açılır)`}
                  className="self-start transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80"
                >
                  <Image
                    src={p.logoT.src}
                    alt={p.name}
                    width={p.logoT.width}
                    height={p.logoT.height}
                    className={`${k === "tskb" ? "h-[46px]" : "h-[34px]"} w-auto`}
                  />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-[22px] text-xs text-[#888]">
          <span>© 2026 TSKB co-venture. Tüm hakları saklıdır.</span>
          <ToTopLink className="flex items-center gap-2 font-semibold text-ink hover:text-brand-red">
            Yukarı dön <span aria-hidden>↑</span>
          </ToTopLink>
        </div>
      </div>
    </footer>
  );
}
