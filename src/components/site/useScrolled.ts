"use client";

import { useEffect, useState } from "react";

/** Sayfa 12px'den fazla kaydırıldı mı? (header, yukarı-dön ve hero fare ikonu için) */
export function useScrolled(limit = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > limit);
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [limit]);
  return scrolled;
}
