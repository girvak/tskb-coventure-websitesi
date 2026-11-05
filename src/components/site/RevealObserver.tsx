"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Tasarımdaki `data-reveal` kaydırma animasyonu — tüm sayfalar için tek yerde.
 *
 *   <h2 data-reveal>…</h2>                 → aşağıdan yükselerek belirir
 *   <div data-reveal data-fx="grow">       → kırmızı arka panel büyür
 *   data-fx = grow | growy | wipe | left | right | cardL | cardR
 *   Bir üst öğede data-stagger="110" → kardeş gecikmesi (varsayılan 90ms)
 *
 * İlk açılışta ekranda olan öğeler animasyonsuz görünür (tasarımdaki gibi).
 * Kardeş `data-reveal` öğeleri 90ms arayla sırayla gelir.
 */

type RevealEl = HTMLElement & { _done?: 1; _wait?: 1; _d?: number; _hold?: Animation };

const EASE = "cubic-bezier(.2,.7,.1,1)";
const FX: Record<string, Keyframe[]> = {
  grow: [{ transform: "scale(0.2,0)" }, { transform: "none" }],
  growy: [{ transform: "scaleY(0)" }, { transform: "none" }],
  wipe: [
    { clipPath: "inset(0 100% 0 0 round 16px)" },
    { clipPath: "inset(0 0 0 0 round 16px)" },
  ],
  left: [
    { opacity: 0, transform: "translateX(-48px)" },
    { opacity: 1, transform: "none" },
  ],
  right: [
    { opacity: 0, transform: "translateX(48px)" },
    { opacity: 1, transform: "none" },
  ],
  // Biz Kimiz: kırmızı kartlar yandan perde gibi açılarak gelir
  cardL: [
    { opacity: 0, transform: "translateX(-60px) scale(.96)", clipPath: "inset(0 100% 0 0 round 28px)" },
    { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0 round 28px)" },
  ],
  cardR: [
    { opacity: 0, transform: "translateX(60px) scale(.96)", clipPath: "inset(0 0 0 100% round 28px)" },
    { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0 round 28px)" },
  ],
};
const RISE: Keyframe[] = [
  { opacity: 0, transform: "translateY(32px)" },
  { opacity: 1, transform: "none" },
];

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const H = () => window.innerHeight || document.documentElement.clientHeight;

    const check = () =>
      document.querySelectorAll<RevealEl>("[data-reveal]").forEach((el) => {
        if (el._done) return;
        if (el._wait === undefined) {
          if (el.getBoundingClientRect().top < H() * 0.92) {
            el._done = 1;
            return;
          }
          el._wait = 1;
          // style özniteliğine dokunmadan gizle (WAAPI) → React hydration uyarısı oluşmaz
          el._hold = el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
          const sibs = el.parentElement
            ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"))
            : [];
          const stagger = Number(el.closest<HTMLElement>("[data-stagger]")?.dataset.stagger) || 90;
          el._d = sibs.indexOf(el) * stagger;
        }
        if (el.getBoundingClientRect().top > H() * 0.9) return;
        el._done = 1;
        el._hold?.cancel();
        const fx = el.dataset.fx;
        el.animate((fx && FX[fx]) || RISE, {
          duration: fx === "grow" ? 1100 : fx?.startsWith("card") ? 1200 : fx ? 1000 : 800,
          delay: fx === "grow" ? 250 : fx === "growy" ? 150 : fx?.startsWith("card") ? 0 : el._d,
          easing: EASE,
          fill: "backwards",
        });
      });

    document.addEventListener("scroll", check, { capture: true, passive: true });
    window.addEventListener("resize", check);
    const iv = setInterval(check, 400);
    check();
    return () => {
      document.removeEventListener("scroll", check, { capture: true });
      window.removeEventListener("resize", check);
      clearInterval(iv);
    };
  }, [pathname]);

  return null;
}
