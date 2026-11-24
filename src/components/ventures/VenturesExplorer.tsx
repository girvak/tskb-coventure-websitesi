"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Eyebrow, HeroBackdrop, heroRise } from "@/components/site/PageHero";
import { focusAreas, ventures, type FocusArea, type Founder, type Venture } from "@/content/ventures";

/* Claude Design: "Girisimler" — arama + filtre, ip (timeline) üzerinde sallanan kartlar,
   sağda yapışkan detay paneli (ekip fotoğrafı yelpazesi) ve fotoğraf lightbox'ı. */

type Filter = FocusArea | "Tümü";
type Shot = { src: string; founder: Founder };
type Lightbox = { list: Shot[]; i: number };
type Swing = { a: number; v: number; s: number; tx: number; ty: number; o: number };
type CardEl = HTMLDivElement & { _in?: 0 | 1 };

const FILTERS: Filter[] = ["Tümü", ...focusAreas];
const EASE = "cubic-bezier(.2,.7,.1,1)";
const FAN = [
  "rotate(-6deg) translateY(4px)",
  "rotate(4deg) translateY(-8px)",
  "rotate(-3deg) translateY(2px)",
  "rotate(6deg) translateY(-6px)",
  "rotate(-4deg) translateY(3px)",
];

const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toLocaleUpperCase("tr");
const areaLabel = (v: Venture) => v.focus.join(" · ").toLocaleUpperCase("tr");
const webLabel = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
/** Kaydırma sırasında kartlara "hover" sayılmasın diye */
const sinceScroll = (t: number) => performance.now() - t;
const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Her ziyarette girişimler rastgele sırayla gelsin. Statik HTML orijinal sırayla üretilir;
   tarayıcıda (hydration sonrası) sayfa yüklemesi başına bir kez karıştırılmış sıra kullanılır. */
let shuffled: Venture[] | null = null;
const getShuffled = () => {
  if (!shuffled) {
    const a = [...ventures];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    shuffled = a;
  }
  return shuffled;
};
const noSubscribe = () => () => {};

export function VenturesExplorer() {
  const [filter, setFilter] = useState<Filter>("Tümü");
  const [q, setQ] = useState("");
  const [qFocus, setQFocus] = useState(false);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [prog, setProg] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [lb, setLb] = useState<Lightbox | null>(null);
  const order = useSyncExternalStore(noSubscribe, getShuffled, () => ventures);

  const list = useMemo(() => {
    const needle = q.trim().toLocaleLowerCase("tr");
    return order.filter(
      (v) =>
        (filter === "Tümü" || v.focus.includes(filter)) &&
        (!needle || v.name.toLocaleLowerCase("tr").includes(needle)),
    );
  }, [filter, q, order]);
  const act = Math.min(active, Math.max(0, list.length - 1));
  const current = list[act];

  const ropeRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(CardEl | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const live = useRef({ hover, act, scT: 0, lastY: undefined as number | undefined });
  useEffect(() => {
    live.current.hover = hover;
    live.current.act = act;
  }, [hover, act]);

  /* ---- kaydırma: ip dolumu, aktif girişim, dar/geniş düzen ---- */
  useEffect(() => {
    let raf = 0;
    const onSc = () => {
      setNarrow((document.documentElement.clientWidth || 1200) < 900);
      const rope = ropeRef.current;
      const vh = window.innerHeight || 800;
      if (rope) {
        const r = rope.getBoundingClientRect();
        setProg(Math.max(0, Math.min(1, (vh * 0.65 - r.top) / Math.max(1, r.height))));
      }
      const L = live.current;
      const scrolling = L.lastY !== undefined && L.lastY !== window.scrollY;
      L.lastY = window.scrollY;
      if (scrolling) {
        L.scT = performance.now();
        if (L.hover != null) setHover(null);
      }
      if (L.hover == null || scrolling) {
        let best = 0;
        itemRefs.current.forEach((el, i) => {
          if (el && el.getBoundingClientRect().top < vh * 0.5) best = i;
        });
        setActive(best);
      }
    };
    const handler = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        onSc();
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", onSc);
    const iv = setInterval(onSc, 400);
    onSc();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", onSc);
      clearInterval(iv);
    };
  }, []);

  /* ---- ipteki kartların sarkaç fiziği + fareyle 3B eğim ---- */
  const swing = useRef<Swing[]>([]);
  useEffect(() => {
    swing.current = [];
    cardRefs.current.forEach((el) => el && (el._in = 0));
  }, [filter, q]);

  useEffect(() => {
    const still = reduceMotion();
    let ly = window.scrollY;
    let vel = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;
    const pm = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("pointermove", pm, { passive: true });
    const tick = () => {
      const y = window.scrollY;
      const dy = y - ly;
      ly = y;
      vel += (Math.max(-40, Math.min(40, dy)) - vel) * 0.2;
      const t = performance.now() / 1000;
      const vh = window.innerHeight || 800;
      const { act, hover: hovI } = live.current;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vis = r.top < vh && r.bottom > 0;
        const a = (swing.current[i] ||= { a: 0, v: 0, s: 1, tx: 0, ty: 0, o: 1 });
        if (!el._in && vis && r.top < vh * 0.92) {
          el._in = 1;
          if (!still) Object.assign(a, { a: 22, v: 0, o: 0, s: 0.9 });
        }
        if (!el._in) {
          el.style.opacity = "0";
          return;
        }
        const hov = hovI === i;
        const focus = hov || (hovI == null && act === i);
        const target = still
          ? 0
          : focus
            ? 0
            : 5 + Math.sin(t * 1.1 + i * 0.9) * 0.5 + Math.max(-6, Math.min(6, vel * -0.25));
        a.v += (target - a.a) * 0.035;
        a.v *= 0.88;
        a.a += a.v;
        a.s += ((focus ? 1.035 : 0.975) - a.s) * 0.08;
        a.o += ((focus ? 1 : 0.6) - a.o) * 0.08;
        let rx = 0;
        let ry = 0;
        if (hov && r.width && !still) {
          ry = ((mx - r.left) / r.width - 0.5) * 8;
          rx = -((my - r.top) / r.height - 0.5) * 6;
        }
        a.tx += (rx - a.tx) * 0.1;
        a.ty += (ry - a.ty) * 0.1;
        el.style.opacity = a.o.toFixed(3);
        el.style.transform = `perspective(900px) rotate(${a.a.toFixed(2)}deg) rotateX(${a.tx.toFixed(2)}deg) rotateY(${a.ty.toFixed(2)}deg) scale(${a.s.toFixed(3)})`;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", pm);
    };
  }, []);

  /* ---- aktif girişim değişince panel içeriği akarak gelir, fotoğraflar yelpaze gibi açılır ---- */
  const lastAct = useRef(0);
  useEffect(() => {
    const p = panelRef.current;
    if (!p || reduceMotion()) return;
    const dir = lastAct.current <= act ? 1 : -1;
    lastAct.current = act;
    p.animate(
      [
        { transform: `translateY(${dir * 10}px) scale(.985)`, boxShadow: "0 10px 30px rgba(17,17,17,0.04)" },
        { transform: "none", boxShadow: "0 30px 70px rgba(17,17,17,0.08)" },
      ],
      { duration: 600, easing: EASE },
    );
    p.querySelectorAll("[data-pl]").forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: `translateY(${dir * 18}px)`, filter: "blur(6px)" },
          { opacity: 1, transform: "none", filter: "blur(0)" },
        ],
        { duration: 650, delay: 60 + i * 70, easing: EASE, fill: "backwards" },
      ),
    );
    const fan = [...p.querySelectorAll<HTMLElement>("[data-pop]")];
    const mid = (fan.length - 1) / 2;
    fan.forEach((el, i) => {
      const dx = (mid - i) * el.offsetWidth * 0.68;
      el.animate(
        [
          { opacity: 0, translate: `${dx}px 30px`, rotate: `${(i - mid) * -8}deg`, scale: "0.75" },
          { opacity: 1, translate: `${dx}px 0px`, rotate: "0deg", scale: "0.92", offset: 0.35 },
          { opacity: 1, translate: "0px 0px", rotate: "0deg", scale: "1" },
        ],
        {
          duration: 900,
          delay: 260 + Math.abs(i - mid) * 70,
          easing: "cubic-bezier(.3,1.35,.5,1)",
          fill: "backwards",
        },
      );
    });
    p.querySelector("[data-count]")?.animate(
      [
        { opacity: 0, transform: `translateY(${dir * 8}px)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: 450, easing: EASE },
    );
  }, [act, filter, q, narrow]);

  /* ---- lightbox ---- */
  const lbFrom = useRef<DOMRect | null>(null);
  const lbDir = useRef(1);
  const closing = useRef(false);
  const prevLb = useRef<Lightbox | null>(null);

  const openLb = (v: Venture, founder: Founder, from: HTMLElement) => {
    const shots: Shot[] = v.founders.filter((f) => f.photo).map((f) => ({ src: f.photo!, founder: f }));
    const i = shots.findIndex((s) => s.founder === founder);
    if (i < 0) return;
    lbFrom.current = from.getBoundingClientRect();
    setLb({ list: shots, i });
  };

  const lbStep = useCallback((d: number) => {
    lbDir.current = d;
    setLb((cur) =>
      cur && cur.list.length > 1 ? { ...cur, i: (cur.i + d + cur.list.length) % cur.list.length } : cur,
    );
  }, []);

  const flip = (c: HTMLElement) => {
    const f = lbFrom.current;
    const r = c.getBoundingClientRect();
    return {
      dx: f ? f.left + f.width / 2 - (r.left + r.width / 2) : 0,
      dy: f ? f.top + f.height / 2 - (r.top + r.height / 2) : 40,
      sc: f ? f.width / r.width : 0.6,
    };
  };

  const lbHide = useCallback(() => {
    if (closing.current) return;
    const c = document.querySelector<HTMLElement>("[data-lbcard]");
    if (!c || reduceMotion()) return setLb(null);
    closing.current = true;
    const pc = document.querySelector<HTMLElement>("[data-lbperson]");
    const bg = document.querySelector<HTMLElement>("[data-lb]");
    const { dx, dy, sc } = flip(c);
    const ease = "cubic-bezier(.6,0,.4,1)";
    pc?.animate(
      [
        { transform: "rotate(1.5deg)", opacity: 1 },
        { transform: "translateX(-30px) rotate(-6deg)", opacity: 0 },
      ],
      { duration: 300, easing: ease, fill: "forwards" },
    );
    bg?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 80, easing: "ease-in", fill: "forwards" });
    c.animate(
      [
        { transform: "rotate(-2deg)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(${sc}) rotate(-6deg)`, opacity: 0.85 },
      ],
      { duration: 560, easing: ease, fill: "forwards" },
    ).onfinish = () => {
      closing.current = false;
      setLb(null);
    };
  }, []);

  useEffect(() => {
    const pl = prevLb.current;
    prevLb.current = lb;
    if (!lb || reduceMotion()) return;
    const c = document.querySelector<HTMLElement>("[data-lbcard]");
    const pc = document.querySelector<HTMLElement>("[data-lbperson]");
    const bg = document.querySelector<HTMLElement>("[data-lb]");
    if (!c) return;
    if (!pl) {
      const { dx, dy, sc } = flip(c);
      bg?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
      c.animate(
        [
          { transform: `translate(${dx}px,${dy}px) scale(${sc}) rotate(-8deg)`, opacity: 0.6 },
          { transform: "rotate(-2deg)", opacity: 1 },
        ],
        { duration: 720, easing: "cubic-bezier(.25,1.2,.4,1)" },
      );
      pc?.animate(
        [
          { transform: "translateX(-40px) rotate(-6deg)", opacity: 0 },
          { transform: "rotate(1.5deg)", opacity: 1 },
        ],
        { duration: 700, delay: 220, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "backwards" },
      );
    } else if (pl.i !== lb.i) {
      const d = lbDir.current;
      pc?.animate(
        [
          { transform: "translateY(10px) rotate(1.5deg)", opacity: 0 },
          { transform: "rotate(1.5deg)", opacity: 1 },
        ],
        { duration: 450, delay: 120, easing: EASE, fill: "backwards" },
      );
      c.animate(
        [
          { transform: `translateX(${d * 40}px) rotate(${d * 4}deg)`, opacity: 0 },
          { transform: "rotate(-2deg)", opacity: 1 },
        ],
        { duration: 450, easing: EASE },
      );
    }
  }, [lb]);

  useEffect(() => {
    if (!lb) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") lbHide();
      if (e.key === "ArrowRight") lbStep(1);
      if (e.key === "ArrowLeft") lbStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [lb, lbHide, lbStep]);

  /* ---- etkileşim ---- */
  const enter = (i: number) => {
    if (sinceScroll(live.current.scT) < 350) return;
    setHover(i);
    setActive(i);
  };
  const pick = (f: Filter) => {
    setFilter(f);
    setActive(0);
    setHover(null);
  };

  const shot = lb?.list[lb.i];

  return (
    <>
      {/* Hero */}
      <section
        data-hero
        className="relative -mt-20 flex min-h-[72vh] flex-col items-center justify-center overflow-hidden px-6 pb-[clamp(48px,8vh,80px)] pt-[clamp(130px,18vh,170px)] text-center"
      >
        <HeroBackdrop />

        <Eyebrow center className="mb-[26px] text-brand-red" style={heroRise(0)}>
          Girişimler
        </Eyebrow>
        <h1
          className="anim-rise relative m-0 max-w-[980px] text-balance text-[clamp(40px,5.6vw,82px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
          style={heroRise(1)}
        >
          Birlikte İnşa Ettiğimiz <span className="text-brand-red">Girişimler</span>
        </h1>
        <p
          className="anim-rise relative mx-auto mt-6 max-w-[600px] text-pretty text-[clamp(15px,1.3vw,18px)] leading-[1.65] text-[#4f4f4f]"
          style={heroRise(2)}
        >
          İklim, sağlık, eğitim ve afet teknolojilerinde çözüm üreten {ventures.length} girişimi
          tanıyın.
        </p>
        <div
          className="anim-rise relative mt-9 flex w-[min(100%,460px)] items-center gap-2.5 rounded-full border bg-white py-1.5 pl-[18px] pr-1.5 shadow-[0_10px_30px_rgba(17,17,17,0.06)] transition-[border-color] duration-[250ms]"
          style={{ ...heroRise(3), borderColor: qFocus ? "#C8102E" : "rgba(17,17,17,0.12)" }}
        >
          <span
            aria-hidden
            className="icon-mask size-4 flex-none text-subtle"
            style={{ "--icon": "url(/assets/fx/search.svg)" } as CSSProperties}
          />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
              setHover(null);
            }}
            onFocus={() => setQFocus(true)}
            onBlur={() => setQFocus(false)}
            placeholder="Girişim adıyla ara…"
            aria-label="Girişim adıyla ara"
            className="min-w-0 flex-1 border-0 bg-transparent py-2 font-[inherit] text-[15px] text-ink outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {q ? (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setActive(0);
              }}
              aria-label="Aramayı temizle"
              className="flex size-8 cursor-pointer items-center justify-center rounded-full border-0 bg-ink/[0.06] text-sm text-body"
            >
              ✕
            </button>
          ) : null}
        </div>
        <div
          className="anim-rise relative mt-4 flex flex-wrap justify-center gap-2"
          style={heroRise(4)}
          role="group"
          aria-label="Odak alanına göre filtrele"
        >
          {FILTERS.map((f) => {
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => pick(f)}
                className="cursor-pointer rounded-full border px-[18px] py-2.5 font-[inherit] text-[13px] font-semibold transition-[background,color,border-color] duration-[250ms]"
                style={{
                  background: on ? "#111" : "rgba(255,255,255,0.8)",
                  color: on ? "#fff" : "#111",
                  borderColor: on ? "#111" : "rgba(17,17,17,0.12)",
                }}
              >
                {f}
              </button>
            );
          })}
        </div>
      </section>

      {/* İp + panel */}
      <section className="px-6 pb-[clamp(90px,10vw,140px)] pt-6">
        <div
          className="mx-auto grid max-w-[1180px] items-start gap-[clamp(32px,5vw,72px)]"
          style={{ gridTemplateColumns: narrow ? "minmax(0,1fr)" : "minmax(0,1fr) minmax(0,1fr)" }}
        >
          <div ref={ropeRef} className="relative pb-6 pt-2">
            <span className="absolute bottom-0 left-7 top-0 w-[3px] rounded-[3px] bg-[repeating-linear-gradient(to_bottom,#d6d6d6_0_6px,#cfcfcf_6px_12px)]" />
            <span
              className="absolute bottom-0 left-7 top-0 w-[3px] origin-top rounded-[3px] bg-[repeating-linear-gradient(to_bottom,#111_0_6px,#333_6px_12px)]"
              style={{ transform: `scaleY(${prog})` }}
            />
            <span className="absolute -top-2 left-[21px] size-[17px] rounded-full bg-ink" />
            <div className="relative flex flex-col gap-[clamp(44px,5vw,64px)]">
              {list.map((v, i) => {
                const on = hover === i;
                const isA = act === i;
                const lit = on || isA;
                return (
                  <div
                    key={v.slug}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className="relative pl-[84px]"
                  >
                    {isA ? (
                      <span className="anim-pin-ring absolute left-[19px] top-[9px] z-[1] size-[21px] rounded-full border-2 border-brand-red" />
                    ) : null}
                    <span
                      className="absolute left-[21px] top-[11px] z-[2] size-[17px] rounded-full border-[3px] border-white shadow-[0_0_0_1px_rgba(17,17,17,0.15)] transition-[background] duration-300"
                      style={{ background: lit ? "#C8102E" : "#111" }}
                    />
                    <span className="absolute left-[34px] top-[19px] h-0.5 w-[51px] bg-ink" />
                    <div
                      ref={(el) => {
                        cardRefs.current[i] = el;
                      }}
                      onMouseEnter={() => enter(i)}
                      onMouseLeave={() => hover === i && setHover(null)}
                      onClick={() => enter(i)}
                      className="relative w-[min(100%,400px)] cursor-pointer rounded-2xl border bg-white px-3 pb-[18px] pt-3 transition-[box-shadow,border-color] duration-[400ms]"
                      style={{
                        transformOrigin: "0px 20px",
                        borderColor: lit ? "rgba(200,16,46,0.5)" : "rgba(17,17,17,0.08)",
                        boxShadow: on ? "0 30px 60px rgba(200,16,46,0.18)" : "0 14px 34px rgba(17,17,17,0.08)",
                      }}
                    >
                      <span className="absolute -left-[7px] top-[13px] size-3.5 rounded-full bg-ink" />
                      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[10px] bg-[#f7f7f7]">
                        <span className="text-[34px] font-extrabold tracking-[-0.03em] text-[#d2d2d2]">
                          {initials(v.name)}
                        </span>
                        <div className="absolute inset-[14%] bg-[#f7f7f7]">
                          <Image
                            src={v.logo.src}
                            alt={`${v.name} logosu`}
                            fill
                            sizes="300px"
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3 px-1.5 pt-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] font-bold tracking-[0.14em] text-brand-red">
                            {areaLabel(v)}
                          </span>
                          <span className="text-[clamp(18px,1.6vw,22px)] font-extrabold tracking-[-0.02em] text-ink">
                            {v.name}
                          </span>
                        </div>
                        <span
                          aria-hidden
                          className="flex size-9 flex-none items-center justify-center rounded-full text-[15px] transition-[background,color] duration-300"
                          style={{
                            background: lit ? "#C8102E" : "rgba(17,17,17,0.05)",
                            color: lit ? "#fff" : "#111",
                          }}
                        >
                          →
                        </span>
                      </div>
                      {narrow && isA ? (
                        <div className="flex flex-col gap-2 px-1.5 pt-3">
                          <span className="text-sm leading-[1.6] text-body">{v.summary}</span>
                          {v.website ? (
                            <a
                              href={v.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[13px] font-bold text-brand-red hover:text-brand-red-hover"
                            >
                              {webLabel(v.website)} ↗
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
              {list.length === 0 ? (
                <div className="flex flex-col gap-2 py-10 pl-[84px]">
                  <span className="text-xl font-extrabold text-ink">Sonuç bulunamadı</span>
                  <span className="text-[15px] text-muted">“{q}” ile eşleşen bir girişim yok.</span>
                </div>
              ) : null}
            </div>
          </div>

          {!narrow ? (
            <div className="sticky top-[110px]">
              {current ? (
                <Panel
                  key={current.slug + "-panel"}
                  ref={panelRef}
                  v={current}
                  count={`${pad(act + 1)} / ${pad(list.length)}`}
                  onOpen={openLb}
                />
              ) : null}
              <span className="mt-4 block text-center text-xs text-subtle">
                Detaylar için ipteki bir girişimin üzerine gelin
              </span>
            </div>
          ) : null}
        </div>
      </section>

      {/* Lightbox */}
      {lb && shot && current ? (
        <div
          data-lb
          onClick={lbHide}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.name} ekip fotoğrafı`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/55 p-6 backdrop-blur-[6px]"
        >
          <div className="flex max-w-[min(94vw,860px)] flex-wrap items-center justify-center gap-[clamp(20px,3vw,36px)]">
            <div
              data-lbcard
              onClick={(e) => e.stopPropagation()}
              className="relative z-[1] w-[min(78vw,440px)] rotate-[-2deg] rounded-lg bg-white px-3.5 pt-3.5 shadow-[0_40px_90px_rgba(0,0,0,0.35)]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[3px] bg-[#f2f2f2]">
                <Image
                  src={shot.src}
                  alt={`${shot.founder.name} — ${current.name}`}
                  fill
                  sizes="440px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-1 pb-[18px] pt-4">
                <span className="font-serif text-xl font-semibold italic text-ink">{current.name}</span>
                <span className="text-xs font-bold tracking-[0.08em] text-[#aaa]">
                  {lb.i + 1} / {lb.list.length}
                </span>
              </div>
              {lb.list.length > 1 ? (
                <>
                  <LbArrow side="left" onClick={() => lbStep(-1)} />
                  <LbArrow side="right" onClick={() => lbStep(1)} />
                </>
              ) : null}
            </div>
            <div
              data-lbperson
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-[min(78vw,300px)] rotate-[1.5deg] flex-col gap-4 rounded-[18px] bg-white px-[26px] pb-6 pt-7 shadow-[0_30px_70px_rgba(0,0,0,0.3)]"
            >
              <span className="absolute -top-2.5 left-1/2 -ml-7 h-5 w-14 rounded-md bg-brand-red opacity-90" />
              <span className="text-[11px] font-bold tracking-[0.16em] text-brand-red">EKİP ÜYESİ</span>
              <div className="flex flex-col gap-1.5">
                <span className="text-[clamp(22px,2vw,26px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink">
                  {shot.founder.name}
                </span>
                {shot.founder.role ? (
                  <span className="text-[15px] text-muted">{shot.founder.role}</span>
                ) : null}
              </div>
              <div className="h-px bg-ink/[0.08]" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-semibold text-ink">{current.name}</span>
                {shot.founder.linkedin ? (
                  <a
                    href={shot.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-[#0A66C2] px-3.5 py-[9px] text-xs font-bold text-white transition-transform duration-[250ms] hover:-translate-y-0.5"
                  >
                    <span
                      aria-hidden
                      className="icon-mask size-3.5 text-white"
                      style={{ "--icon": "url(/assets/fx/linkedin.svg)" } as CSSProperties}
                    />
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function LbArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === "left" ? "Önceki" : "Sonraki"}
      className={`absolute top-[45%] flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-base text-ink shadow-[0_8px_20px_rgba(0,0,0,0.2)] ${
        side === "left" ? "-left-14" : "-right-14"
      }`}
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}

function Panel({
  v,
  count,
  onOpen,
  ref,
}: {
  v: Venture;
  count: string;
  onOpen: (v: Venture, f: Founder, from: HTMLElement) => void;
  ref: React.Ref<HTMLDivElement>;
}) {
  const n = v.founders.length;
  // tasarım formülü: kartlar %6 üst üste biner; tek kişilik ekiplerde de kart dev olmasın
  const fw = `${((100 + 6 * (Math.max(n, 2) - 1)) / Math.max(n, 2)).toFixed(2)}%`;

  return (
    <div
      ref={ref}
      className="relative flex flex-col gap-[22px] rounded-3xl border border-ink/[0.08] bg-white p-[clamp(28px,3vw,40px)] shadow-[0_30px_70px_rgba(17,17,17,0.08)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-red/[0.08] px-3.5 py-[7px] text-xs font-bold tracking-[0.08em] text-brand-red">
            {areaLabel(v)}
          </span>
          {v.website ? (
            <a
              href={v.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-[7px] text-xs font-semibold tracking-[0.03em] text-white transition-[background] duration-300 hover:bg-brand-red"
            >
              Web sitesi ↗
            </a>
          ) : null}
        </div>
        <span data-count className="text-xs font-bold tracking-[0.08em] text-[#aaa]">
          {count}
        </span>
      </div>
      <h2
        data-pl
        className="m-0 text-[clamp(32px,3.4vw,48px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink"
      >
        {v.name}
      </h2>
      <p data-pl className="m-0 text-pretty text-base leading-[1.7] text-body">
        {v.summary}
      </p>
      {n > 0 ? (
        <div className="flex flex-col gap-3.5">
          <span className="text-[11px] font-bold tracking-[0.12em] text-subtle">EKİPTEN KARELER</span>
          <div className="flex justify-center px-2.5 pb-2.5 pt-3.5">
            {v.founders.map((f, i) => (
              <div
                key={f.name}
                data-pop
                onClick={(e) => f.photo && onOpen(v, f, e.currentTarget)}
                className={`group relative flex-none rounded-md bg-white px-[7px] pb-5 pt-[7px] shadow-[0_12px_28px_rgba(17,17,17,0.16)] transition-transform duration-[450ms] ease-out-soft hover:z-[9] hover:[transform:rotate(0deg)_translateY(-14px)_scale(1.1)]! ${
                  f.photo ? "cursor-pointer" : ""
                }`}
                style={{
                  width: fw,
                  marginLeft: i ? "-6%" : 0,
                  zIndex: i,
                  transform: FAN[i % FAN.length],
                }}
                title={f.photo ? `${f.name} — büyüt` : f.name}
              >
                <div className="relative aspect-square overflow-hidden rounded-[3px] bg-[#f2f2f2]">
                  {f.photo ? (
                    <>
                      <Image src={f.photo} alt={f.name} fill sizes="(max-width: 900px) 50vw, 280px" className="object-cover" />
                      <span className="absolute inset-0 z-[2] flex items-center justify-center bg-ink/25 opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100">
                        <span className="flex size-[30px] scale-[.6] items-center justify-center rounded-full bg-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition-transform duration-[350ms] ease-spring group-hover:scale-100">
                          <span
                            className="icon-mask size-[15px] text-brand-red"
                            style={{ "--icon": "url(/assets/fx/maximize-2.svg)" } as CSSProperties}
                          />
                        </span>
                      </span>
                    </>
                  ) : (
                    <span className="flex size-full items-center justify-center text-2xl font-extrabold text-[#d2d2d2]">
                      {initials(f.name)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
