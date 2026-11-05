"use client";

import { useEffect, useRef, useState } from "react";
import { focusAreas, type FocusKey } from "@/content/site";

/** Kart üzerine gelince sağ alttan yükselen ikon/ışık parçacıkları — alan başına ikon seti */
const FX_ICONS: Record<FocusKey, string[]> = {
  iklim: ["leaf", "sun", "wind"],
  saglik: ["heart", "activity", "cross"],
  egitim: ["book-open", "graduation-cap", "pencil"],
  afet: ["life-buoy", "siren", "shield-check"],
};

export function FocusAreas() {
  const [hover, setHover] = useState<FocusKey | null>(null);
  const fx = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const stop = () => clearInterval(fx.current);

  useEffect(() => {
    Object.values(FX_ICONS)
      .flat()
      .forEach((n) => {
        const i = new Image();
        i.src = `/assets/fx/${n}.svg`;
      });
    return stop;
  }, []);

  const start = (k: FocusKey, card: HTMLElement) => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = card.querySelector<HTMLElement>("[data-fxlayer]");
    const icon = card.querySelector<HTMLElement>("[data-fxicon]");
    if (!layer) return;
    const R = (a: number, b: number) => a + Math.random() * (b - a);
    const W = () => card.offsetWidth;
    const H = () => card.offsetHeight;
    const vec = () => {
      const a = ((100 + Math.random() * 42) * Math.PI) / 180;
      const d = Math.min(W(), H()) * (0.5 + Math.random() * 0.4);
      return [Math.cos(a) * d, -Math.sin(a) * d];
    };
    const add = (el: HTMLElement, kf: Keyframe[], opt: KeyframeAnimationOptions) => {
      layer.appendChild(el);
      el.animate(kf, opt).onfinish = () => el.remove();
    };
    const orb = () => {
      const d = document.createElement("div");
      const s = R(18, 70);
      d.style.cssText = `position:absolute;border-radius:50%;width:${s}px;height:${s}px;left:${W() - s / 2 - R(14, 40)}px;top:${H() - s / 2 - R(6, 24)}px;background:radial-gradient(circle at 38% 36%,#ff6a80 0%,#C8102E 40%,rgba(200,16,46,0) 70%);filter:blur(${R(1, 8)}px);`;
      const [vx, vy] = vec();
      add(
        d,
        [
          { transform: "translate(0,0) scale(.4)", opacity: 0 },
          { opacity: R(0.35, 0.7), offset: 0.2 },
          { transform: `translate(${vx}px,${vy}px) scale(1.15)`, opacity: 0 },
        ],
        { duration: R(2200, 3600), easing: "cubic-bezier(.2,.6,.4,1)" },
      );
    };
    const mini = () => {
      const d = document.createElement("div");
      const s = R(20, 30);
      d.style.cssText = `position:absolute;border-radius:50%;width:${s}px;height:${s}px;left:${W() - s - R(14, 34)}px;top:${H() - s - R(10, 26)}px;background:#C8102E;box-shadow:0 6px 14px rgba(200,16,46,.3);`;
      const set = FX_ICONS[k];
      const url = `url(/assets/fx/${set[Math.floor(Math.random() * set.length)]}.svg)`;
      const im = document.createElement("span");
      im.style.cssText = `position:absolute;inset:22%;background:#fff;-webkit-mask:${url} center/contain no-repeat;mask:${url} center/contain no-repeat;`;
      d.appendChild(im);
      const [vx, vy] = vec();
      const rot = R(-40, 40);
      add(
        d,
        [
          { transform: "translate(0,0) scale(.3) rotate(0)", opacity: 0 },
          {
            transform: `translate(${vx * 0.35}px,${vy * 0.35}px) scale(1) rotate(${rot * 0.4}deg)`,
            opacity: 1,
            offset: 0.3,
          },
          { transform: `translate(${vx}px,${vy}px) scale(1.1) rotate(${rot}deg)`, opacity: 0 },
        ],
        { duration: R(2400, 3400), easing: "cubic-bezier(.2,.6,.4,1)" },
      );
    };
    const ring = () => {
      if (!icon) return;
      const r = icon.getBoundingClientRect();
      const c = card.getBoundingClientRect();
      const d = document.createElement("div");
      d.style.cssText = `position:absolute;border-radius:50%;width:72px;height:72px;left:${r.left - c.left}px;top:${r.top - c.top}px;border:2px solid #C8102E;`;
      add(d, [{ transform: "scale(1)", opacity: 0.6 }, { transform: "scale(5)", opacity: 0 }], {
        duration: 1600,
        easing: "cubic-bezier(.2,.7,.3,1)",
      });
    };
    const plan = [ring, orb, mini, orb, mini];
    for (let i = 0; i < 5; i++) setTimeout(() => plan[i % plan.length](), i * 90);
    let i = 0;
    fx.current = setInterval(() => plan[i++ % plan.length](), 260);
  };

  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-[18px] min-[468px]:grid-cols-2 min-[902px]:grid-cols-4">
      {focusAreas.map(({ key, label }, i) => {
        const on = hover === key;
        return (
          <div
            key={key}
            data-reveal
            onMouseEnter={(e) => {
              setHover(key);
              start(key, e.currentTarget);
            }}
            onMouseLeave={() => {
              setHover(null);
              stop();
            }}
            className="relative isolate flex min-h-[clamp(240px,24vw,300px)] cursor-default flex-col justify-between gap-7 overflow-hidden rounded-[18px] border bg-white p-[26px] text-left transition-[transform,box-shadow,border-color] duration-500 ease-out-soft"
            style={{
              borderColor: on ? "rgba(200,16,46,0.5)" : "rgba(17,17,17,0.08)",
              boxShadow: on ? "0 24px 50px rgba(200,16,46,0.16)" : "0 2px 10px rgba(17,17,17,0.03)",
              transform: on ? "translateY(-6px)" : "none",
            }}
          >
            <div data-fxlayer className="pointer-events-none absolute inset-0 -z-10" />
            <div className="flex items-start justify-between">
              <div
                data-fxicon
                className="relative size-[72px] rounded-full border-[6px] border-brand-red transition-[background,transform] duration-[600ms] ease-spring"
                style={{
                  background: on ? "#fff" : "#C8102E",
                  transform: on ? "scale(1.08) rotate(-6deg)" : "none",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- küçük ikon, çift katman çapraz geçiş */}
                <img
                  src={`/assets/glyph-${key}-w.png`}
                  alt=""
                  className="absolute -inset-1.5 size-[72px] max-w-none transition-opacity duration-[350ms]"
                  style={{ opacity: on ? 0 : 1 }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/assets/glyph-${key}-k.png`}
                  alt=""
                  className="absolute -inset-1.5 size-[72px] max-w-none transition-opacity duration-[350ms]"
                  style={{ opacity: on ? 1 : 0 }}
                />
              </div>
              <span
                className="text-xs font-bold tracking-[0.08em] transition-colors duration-300"
                style={{ color: on ? "#C8102E" : "#aaa" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <span
                className="text-[clamp(20px,1.8vw,24px)] font-extrabold leading-[1.15] tracking-[-0.02em] transition-colors duration-[350ms]"
                style={{ color: on ? "#C8102E" : "#111" }}
              >
                {label}
              </span>
              <span
                className="block h-0.5 w-12 origin-left rounded-sm bg-brand-red transition-transform duration-[550ms] ease-out-soft"
                style={{ transform: on ? "scaleX(1)" : "scaleX(0.35)" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
