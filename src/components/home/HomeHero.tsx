"use client";

import Link from "next/link";
import { memo, useEffect, useRef, type CSSProperties } from "react";
import { external, home, linkTo } from "@/content/site";
import { useScrolled } from "@/components/site/useScrolled";

const { hero } = home;

/*
  Zamanlama (tasarımla birebir):
  kelimeler 120ms + i·85ms → başlık bitişi WEND
  eyebrow/açıklama/fare: WEND-200 + i·180 | sekmeler: WEND+700 + i·160
*/
const WORDS = 6;
const WEND = 120 + WORDS * 85 + 400;
const wd = (i: number): CSSProperties => ({ animationDelay: `${120 + i * 85}ms` });
const rise = (i: number, px = 24): CSSProperties =>
  ({ animationDelay: `${WEND - 200 + i * 180}ms`, "--rise": `${px}px` }) as CSSProperties;

export function HomeHero() {
  const sc = useScrolled();

  const scrollDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const s = document.querySelector<HTMLElement>("[data-hero]");
    window.scrollTo({
      top: s ? s.offsetTop + s.offsetHeight - 70 : window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      data-hero
      className="relative -mt-20 flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-[clamp(84px,12vh,120px)] pt-[clamp(96px,14vh,140px)] text-center"
    >
      <div className="blob blob-a left-[-12%] top-[-28%] size-[min(70vw,820px)] bg-[radial-gradient(circle,rgba(200,16,46,0.16)_0%,rgba(200,16,46,0)_65%)]" />
      <div className="blob blob-b bottom-[-34%] right-[-14%] size-[min(75vw,900px)] bg-[radial-gradient(circle,rgba(200,16,46,0.14)_0%,rgba(200,16,46,0)_65%)]" />
      <div className="blob blob-c left-[38%] top-[30%] size-[min(40vw,460px)] bg-[radial-gradient(circle,rgba(200,16,46,0.07)_0%,rgba(200,16,46,0)_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(38vh,320px)] bg-[linear-gradient(to_bottom,rgba(248,248,248,0)_0%,rgba(248,248,248,0.7)_55%,#f8f8f8_100%)]" />
      <div className="dot-grid" />

      {/* lang="en": "Builder" büyük harfe çevrilirken Türkçe "İ" olmasın */}
      <span
        lang="en"
        className="anim-rise relative mb-7 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-red"
        style={rise(0)}
      >
        <span className="h-0.5 w-7 bg-brand-red" />
        {hero.eyebrow}
        <span className="h-0.5 w-7 bg-brand-red" />
      </span>

      <h1 className="relative m-0 max-w-[1100px] text-balance text-[clamp(38px,5.6vw,80px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink">
        <span className="anim-word" style={wd(0)}>
          Bugünün
        </span>{" "}
        <span className="anim-word relative text-brand-red" style={wd(1)}>
          <Rotator />
        </span>
        <br />
        {["Yarının", "Girişimlerine", "Birlikte", "Dönüştürüyoruz!"].map((w, i) => (
          <span key={w}>
            <span className="anim-word" style={wd(i + 2)}>
              {w}
            </span>{" "}
          </span>
        ))}
      </h1>

      <p
        className="anim-rise relative mx-auto mt-[30px] max-w-[620px] text-pretty text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-[#4f4f4f]"
        style={rise(1)}
      >
        {hero.description}
      </p>

      <a
        href="#"
        onClick={scrollDown}
        aria-label="Aşağı kaydır"
        className="anim-rise absolute bottom-8 left-1/2 -ml-[13px] flex h-[42px] w-[26px] justify-center rounded-[14px] border-2 border-ink pt-[7px] transition-[opacity,border-color] duration-[400ms] hover:border-brand-red"
        style={{ ...rise(2), opacity: sc ? 0 : 1, pointerEvents: sc ? "none" : "auto" }}
      >
        <span className="anim-wheel h-[9px] w-1 rounded-sm bg-brand-red" />
      </a>

      {hero.tracks.map((t, i) => (
        <TrackTab key={t.num} {...t} side={i === 0 ? "left" : "right"} delay={WEND + 700 + i * 160} />
      ))}
    </section>
  );
}

function TrackTab({
  num,
  label,
  href,
  side,
  delay,
}: {
  num: string;
  label: string;
  href: string;
  side: "left" | "right";
  delay: number;
}) {
  const left = side === "left";
  return (
    <Link
      href={linkTo(href)}
      {...(href.startsWith("http") ? external : {})}
      className={`anim-rise group absolute bottom-[34px] flex max-w-[calc(50%-56px)] flex-col gap-2 text-ink ${
        left ? "left-[clamp(20px,5vw,64px)] items-start text-left" : "right-[clamp(20px,5vw,64px)] items-end text-right"
      }`}
      style={{ animationDelay: `${delay}ms`, "--rise": "16px" } as CSSProperties}
    >
      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#888] transition-colors duration-300 group-hover:text-brand-red">
        {num}
      </span>
      <span className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.01em] transition-colors duration-300 group-hover:text-brand-red">
        {label}
        <span className="inline-block transition-transform duration-[450ms] ease-out-soft group-hover:translate-x-[5px]">
          →
        </span>
      </span>
      <span className="relative block h-px w-full bg-ink/[0.18]">
        <span
          className={`absolute inset-0 scale-x-0 bg-brand-red transition-transform duration-[550ms] ease-out-soft group-hover:scale-x-100 ${
            left ? "origin-left" : "origin-right"
          }`}
        />
      </span>
    </Link>
  );
}

/**
 * "Hedeflerini → Fikirlerini → Hayallerini" — harf harf 3B dönüş, alt çizgi süre çubuğu.
 * memo: üst bileşen yeniden render olduğunda WAAPI'nin yazdığı stillere dokunulmasın.
 */
const Rotator = memo(function Rotator({ every = 2600 }: { every?: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const uline = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = box.current;
    const ul = uline.current;
    if (!root || !ul) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = "cubic-bezier(.2,.7,.1,1)";
    const rots = [...root.querySelectorAll<HTMLElement>("[data-rot]")];
    const letters = rots.map((r) => [...r.querySelectorAll<HTMLElement>("span")]);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const clean = (el: Element) =>
      el.getAnimations().forEach((a) => {
        try {
          a.commitStyles();
        } catch {}
        a.cancel();
      });
    // Kutu her zaman o anki kelime kadar geniş olur → "Bugünün ___" satırı ortada kalır,
    // kısa kelimelerde araya boşluk girmez. Genişlik değişimi yumuşak geçişle olur.
    const fit = (r: HTMLElement) => {
      const cs = getComputedStyle(root);
      const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      root.style.width = `${r.offsetWidth + pad}px`;
    };
    fit(rots[0]);
    requestAnimationFrame(() => {
      root.style.transition = "width .5s cubic-bezier(.7,0,.3,1)";
    });

    if (reduce) {
      ul.style.transform = "scaleX(1)";
      return;
    }

    ul.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: 800,
      delay: WEND,
      easing: ease,
      fill: "forwards",
    });

    let ri = 0;
    const progress = () => {
      clean(ul);
      ul.style.transformOrigin = "left";
      const a = ul.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
        duration: every,
        easing: "linear",
        fill: "forwards",
      });
      a.onfinish = () => later(swap, 120);
    };
    const swap = () => {
      const cur = letters[ri];
      ri = (ri + 1) % letters.length;
      const nxt = letters[ri];
      // Yeni kelime daha uzunsa kutu hemen açılır (harfler kesilmesin), kısaysa eskisi çıkınca daralır
      if (rots[ri].offsetWidth > root.clientWidth) fit(rots[ri]);
      else later(() => fit(rots[ri]), 380);
      clean(ul);
      ul.style.transformOrigin = "right";
      ul.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], {
        duration: 380,
        easing: "cubic-bezier(.7,0,.3,1)",
        fill: "forwards",
      });
      cur.forEach((l, i) => {
        clean(l);
        l.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateY(-0.5em) rotateX(90deg)" },
          ],
          { duration: 420, delay: i * 28, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" },
        );
      });
      nxt.forEach((l, i) => {
        clean(l);
        l.animate(
          [
            { opacity: 0, transform: "translateY(0.5em) rotateX(-90deg)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 620, delay: 260 + i * 38, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "forwards" },
        );
      });
      later(progress, 260 + nxt.length * 38 + 500);
    };
    later(swap, WEND + 800 + every);

    const onResize = () => fit(rots[ri]);
    window.addEventListener("resize", onResize);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", onResize);
      [ul, ...letters.flat()].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    };
  }, [every]);

  return (
    <>
      <span
        ref={box}
        className="-mx-[0.04em] -mb-[0.14em] inline-grid overflow-hidden px-[0.04em] pb-[0.14em]"
      >
        {hero.rotating.map((word, wi) => (
          <span
            key={word}
            data-rot
            aria-hidden={wi > 0}
            className="justify-self-start whitespace-nowrap [grid-area:1/1]"
            style={{ perspective: "600px" }}
          >
            {[...word].map((ch, ci) => (
              <span
                key={ci}
                className="inline-block"
                style={{ transformOrigin: "50% 50% -0.3em", opacity: wi ? 0 : 1 }}
              >
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span
        ref={uline}
        className="absolute bottom-[0.02em] left-[0.04em] right-[0.04em] h-[0.08em] origin-left scale-x-0 rounded-sm bg-brand-red"
      />
    </>
  );
});
