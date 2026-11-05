"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/* Başvuru adımları: kaydırdıkça dolan kırmızı çizgi; geçilen adımlar kırmızıya döner,
   o anki adım hafif büyür ve etrafında hale oluşur (tasarımla birebir). */

const STEPS = [
  [
    "file-pen-line",
    "Başvuru Formu",
    "Ekip bilgilerinizi, çözmek istediğiniz problemi, çözüm önerinizi ve motivasyonunuzu paylaşın.",
  ],
  [
    "search-check",
    "Ön Değerlendirme",
    "Uzman jürimiz, etki potansiyeli ve ekip yetkinliklerine göre başvuruları inceleyerek kısa listeyi oluşturur.",
  ],
  [
    "calendar-days",
    "Mülakatlar",
    "Kısa listeye kalan ekiplerle birebir çevrim-içi görüşmeler yaparak takım dinamikleri, teknik yeterlilik ve pazar vizyonunu derinlemesine değerlendiririz.",
  ],
  [
    "rocket",
    "Katılımcı Seçimi & Onboarding",
    "Programa kabul edilen ekipler açıklanır, onboarding oturumlarıyla ihtiyaçlarınıza özel yol haritası belirlenir ve resmi olarak serüven başlar.",
  ],
] as const;

export function ApplySteps() {
  const wrap = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(-1);
  const [prog, setProg] = useState(0);
  const [lineH, setLineH] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const on = () => {
      const w = wrap.current;
      if (!w) return;
      const mark = (window.innerHeight || 800) * 0.6;
      const r = w.getBoundingClientRect();
      const all = [...w.querySelectorAll<HTMLElement>("[data-step]")];
      const lh = all.at(-1)?.offsetTop ?? 0;
      setLineH(lh);
      setProg(Math.max(0, Math.min(1, (mark - r.top - 38) / Math.max(1, lh))));
      setAct(all.filter((el) => el.getBoundingClientRect().top + 38 < mark).length - 1);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    const iv = setInterval(on, 400);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      clearInterval(iv);
    };
  }, []);

  return (
    <div ref={wrap} className="relative">
      <span className="absolute left-[37px] top-[38px] w-0.5 rounded-sm bg-ink/10" style={{ height: lineH }} />
      <span
        className="absolute left-[37px] top-[38px] w-0.5 origin-top rounded-sm bg-brand-red transition-transform duration-[250ms] ease-linear"
        style={{ height: lineH, transform: `scaleY(${prog})` }}
      />
      <div className="relative flex flex-col gap-[clamp(36px,4vw,56px)]">
        {STEPS.map(([icon, title, body], i) => {
          const passed = i <= act;
          const cur = i === act;
          const hov = hover === i;
          const on = passed || hov;
          return (
            <div
              key={title}
              data-step
              data-reveal
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="grid cursor-default grid-cols-[76px_minmax(0,1fr)] items-start gap-6"
            >
              <div
                className="relative size-[76px] rounded-full border-2 transition-[background,border-color,box-shadow,transform] duration-[350ms] [transition-timing-function:ease,ease,ease,cubic-bezier(.3,1.5,.5,1)]"
                style={{
                  borderColor: on ? "#C8102E" : "rgba(200,16,46,0.35)",
                  background: on ? "#C8102E" : "#fff",
                  boxShadow: cur ? "0 0 0 8px rgba(200,16,46,0.12)" : "0 0 0 0 rgba(200,16,46,0)",
                  transform: hov || cur ? "scale(1.08)" : "none",
                }}
              >
                <span
                  className="icon-mask absolute inset-[24%] transition-[background] duration-[350ms]"
                  style={
                    {
                      "--icon": `url(/assets/fx/${icon}.svg)`,
                      color: on ? "#fff" : "#C8102E",
                    } as CSSProperties
                  }
                />
              </div>
              <div
                className="flex flex-col gap-2 pt-1.5 transition-opacity duration-[400ms]"
                style={{ opacity: on ? 1 : 0.55 }}
              >
                <span className="text-xs font-bold tracking-[0.12em] text-brand-red">
                  ADIM {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="text-[clamp(19px,1.7vw,23px)] font-extrabold tracking-[-0.02em] transition-colors duration-300"
                  style={{ color: cur || hov ? "#C8102E" : "#111" }}
                >
                  {title}
                </span>
                <span className="text-pretty text-[15px] leading-[1.7] text-body">{body}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
