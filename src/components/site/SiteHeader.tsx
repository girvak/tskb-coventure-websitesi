"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { applyHref, applyTarget, linkTo, nav } from "@/content/site";
import { useScrolled } from "./useScrolled";

export function SiteHeader() {
  const pathname = usePathname();
  const sc = useScrolled();
  const [menu, setMenu] = useState(false);
  const solid = sc || menu;

  // Sayfa değişince mobil menüyü kapat
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
  }

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className="sticky top-0 z-30 h-20 transition-[background,box-shadow] duration-[450ms]"
      style={{
        background: solid ? "#fff" : "rgba(255,255,255,0)",
        boxShadow: solid ? "0 6px 24px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-brand-red transition-transform duration-[600ms] ease-out-soft"
        style={{ transform: sc ? "scaleX(1)" : "scaleX(0)" }}
      />
      <div className="relative flex h-full w-full items-center justify-between gap-[clamp(12px,2vw,24px)] px-[clamp(20px,5vw,64px)] min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Link href="/" className="flex justify-self-start" aria-label="TSKB co-venture — Anasayfa">
          <Image
            src="/assets/logo-coventure-trim.png"
            alt="TSKB co-venture"
            width={513}
            height={81}
            priority
            className="h-[clamp(24px,2.93vw,38px)] w-auto max-w-full"
          />
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden flex-wrap justify-center gap-[clamp(10px,2.2vw,30px)] whitespace-nowrap text-[clamp(12px,1.2vw,13px)] min-[900px]:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={linkTo(item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={isActive(item.href) ? "text-brand-red" : "text-ink hover:text-brand-red"}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 justify-self-end">
          <Link
            href={linkTo(applyHref)}
            {...applyTarget}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-[18px] py-2.5 text-xs font-semibold tracking-[0.04em] text-white transition-[background,gap] duration-300 hover:gap-3 hover:bg-brand-red"
          >
            <span className="hidden min-[480px]:inline">Programa Başvur</span>
            <span className="min-[480px]:hidden">Başvur</span>
            <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-controls="mobil-menu"
            aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
            className="relative flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-ink/5 text-ink min-[900px]:hidden"
          >
            <span
              className="absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-[450ms] ease-out-soft"
              style={{ transform: menu ? "rotate(45deg)" : "translateY(-4px)" }}
            />
            <span
              className="absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-[450ms] ease-out-soft"
              style={{ transform: menu ? "rotate(-45deg)" : "translateY(4px)" }}
            />
          </button>
        </div>
      </div>

      {/* Mobil menü (tasarımda yok — masaüstü dilinden türetildi) */}
      <div
        id="mobil-menu"
        hidden={!menu}
        className="absolute inset-x-0 top-full border-t-4 border-brand-red bg-white px-6 pb-7 pt-3 shadow-[0_24px_40px_rgba(17,17,17,0.08)] min-[900px]:hidden"
      >
        <nav aria-label="Mobil menü" className="flex flex-col">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={linkTo(item.href)}
              onClick={() => setMenu(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex items-center justify-between border-ink/[0.08] py-4 text-lg font-bold tracking-[-0.01em] ${
                i ? "border-t" : ""
              } ${isActive(item.href) ? "text-brand-red" : "text-ink"}`}
            >
              {item.label}
              <span className="text-xs font-bold tracking-[0.08em] text-[#aaa]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
