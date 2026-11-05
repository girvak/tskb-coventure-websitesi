"use client";

import { useId, useState } from "react";

/**
 * Numaralı akordeon — "Venture Builder Nedir?" ve "Farkımız" bölümlerinde ortak.
 * Aynı anda tek madde açık; ilk madde açık başlar.
 */
export function Accordion({
  items,
  size = "md",
}: {
  items: [string, string][];
  size?: "md" | "lg";
}) {
  const [open, setOpen] = useState(0);
  const base = useId();
  const lg = size === "lg";

  return (
    <div>
      {items.map(([title, body], i) => {
        const on = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={title} className={i ? "border-t border-ink/[0.08]" : ""}>
            <button
              type="button"
              aria-expanded={on}
              aria-controls={id}
              onClick={() => setOpen(on ? -1 : i)}
              className={`grid w-full cursor-pointer items-center gap-3.5 border-0 bg-transparent p-0 text-left font-[inherit] ${
                lg ? "grid-cols-[36px_minmax(0,1fr)_32px] py-[22px]" : "grid-cols-[32px_minmax(0,1fr)_32px] py-5"
              }`}
            >
              <span
                className="text-xs font-bold tracking-[0.06em] transition-colors duration-300"
                style={{ color: on ? "#C8102E" : "#9a9a9a" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`leading-[1.35] transition-colors duration-300 ${
                  lg ? "text-[clamp(15px,1.3vw,17px)] font-bold" : "text-[clamp(15px,1.25vw,17px)] font-semibold"
                }`}
                style={{ color: on ? "#C8102E" : "#111" }}
              >
                {title}
              </span>
              <span
                aria-hidden
                className="relative block size-8 rounded-full transition-[transform,background,color] duration-[450ms] ease-out-soft"
                style={{
                  background: on ? "#C8102E" : "rgba(17,17,17,0.05)",
                  color: on ? "#fff" : "#111",
                  transform: on ? "rotate(135deg)" : "none",
                }}
              >
                <span className="absolute left-1/2 top-1/2 -ml-1.5 -mt-[0.75px] h-[1.5px] w-3 rounded-[1px] bg-current" />
                <span className="absolute left-1/2 top-1/2 -ml-[0.75px] -mt-1.5 h-3 w-[1.5px] rounded-[1px] bg-current" />
              </span>
            </button>
            <div
              id={id}
              role="region"
              className="grid transition-[grid-template-rows] duration-500 ease-out-soft"
              style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div
                  className={`flex flex-col gap-3 text-muted transition-[opacity,transform] duration-500 ease-out-soft ${
                    lg ? "pb-[26px] pl-[50px] pr-[46px] text-[15px] leading-[1.75]" : "px-[46px] pb-6 text-sm leading-[1.7]"
                  }`}
                  style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(-6px)" }}
                >
                  {body.split("\n\n").map((para) => (
                    <p key={para} className="m-0">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
