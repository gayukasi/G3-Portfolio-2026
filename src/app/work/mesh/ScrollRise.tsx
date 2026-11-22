"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Slides its children up by `distance` px as the page scrolls from 0 to `range` px.
 * At rest the cards sit below the globe (so the globe's GPU pool card is visible);
 * on scroll they rise over the globe. Desktop (lg+) only; respects reduced motion.
 */
export default function ScrollRise({ children, distance = 240, range = 320 }: { children: ReactNode; distance?: number; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mq.matches) {
        el.style.transform = "";
        return;
      }
      const p = Math.min(1, Math.max(0, window.scrollY / range));
      const eased = 1 - Math.pow(1 - p, 3);
      el.style.transform = `translate3d(0, ${(distance * (1 - eased)).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [distance, range]);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}
