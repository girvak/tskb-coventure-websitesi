"use client";

import type { ComponentProps } from "react";
import { useScrolled } from "./useScrolled";

const toTop: ComponentProps<"a">["onClick"] = (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

/** Footer'daki "Yukarı dön" bağlantısı */
export function ToTopLink({ className, children }: ComponentProps<"a">) {
  return (
    <a href="#" onClick={toTop} className={className}>
      {children}
    </a>
  );
}

/** Sağ altta sabit yuvarlak buton — kaydırma başlayınca görünür */
export function BackToTop() {
  const sc = useScrolled();
  return (
    <a
      href="#"
      onClick={toTop}
      aria-label="Yukarı dön"
      className="fixed bottom-5 right-5 z-20 flex size-11 items-center justify-center rounded-full bg-ink text-base text-white shadow-[0_10px_24px_rgba(17,17,17,0.2)] transition-[opacity,background,transform] duration-300 hover:-translate-y-[3px] hover:bg-brand-red"
      style={{ opacity: sc ? 1 : 0, pointerEvents: sc ? "auto" : "none" }}
    >
      ↑
    </a>
  );
}
