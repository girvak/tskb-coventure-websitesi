import type { CSSProperties, ReactNode } from "react";

/**
 * Alt sayfa hero'larının ortak parçaları (Girişimler, Başvuru Süreci, Biz Kimiz).
 * Tasarımda hepsi aynı: iki kırmızı bulanık "blob", nokta ızgarası, alta doğru beyaza geçiş
 * ve öğelerin 120ms + i·140ms arayla aşağıdan yükselişi.
 */

export const heroRise = (i: number): CSSProperties =>
  ({ animationDelay: `${120 + i * 140}ms`, animationDuration: "1s", "--rise": "28px" }) as CSSProperties;

export function HeroBackdrop({
  fadeHeight = "h-[min(36vh,300px)]",
  blobBottom = "bottom-[-40%]",
  dotsOverFade = false,
}: {
  fadeHeight?: string;
  blobBottom?: string;
  /** Başvuru Süreci'nde nokta ızgarası geçişin altında kalır */
  dotsOverFade?: boolean;
}) {
  const fade = (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 ${fadeHeight} bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_0%,rgba(255,255,255,0.75)_55%,#fff_100%)]`}
    />
  );
  return (
    <>
      <div className="blob blob-a left-[-12%] top-[-28%] size-[min(70vw,820px)] bg-[radial-gradient(circle,rgba(200,16,46,0.14)_0%,rgba(200,16,46,0)_65%)]" />
      <div
        className={`blob blob-b ${blobBottom} right-[-14%] size-[min(75vw,900px)] bg-[radial-gradient(circle,rgba(200,16,46,0.12)_0%,rgba(200,16,46,0)_65%)]`}
      />
      {dotsOverFade ? (
        <>
          <div className="dot-grid" />
          {fade}
        </>
      ) : (
        <>
          {fade}
          <div className="dot-grid" />
        </>
      )}
    </>
  );
}

/** Kırmızı çizgili üst başlık. `center` iki yanda çizgi, aksi halde solda tek çizgi */
export function Eyebrow({
  children,
  center = false,
  className = "",
  style,
}: {
  children: ReactNode;
  center?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`anim-rise relative flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] ${className}`}
      style={style}
    >
      <span className="h-0.5 w-7 bg-brand-red" />
      {children}
      {center ? <span className="h-0.5 w-7 bg-brand-red" /> : null}
    </span>
  );
}
