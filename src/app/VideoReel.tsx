"use client";

import { useEffect, useRef, useState } from "react";

/* Scroll-driven reel: the video starts contained (rounded) and grows to
   full-bleed fullscreen as you scroll into the section, then holds.
   Swap the placeholder block for a <video> when the real reel is ready. */
export default function VideoReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // 0 → 1 scroll progress

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-el.getBoundingClientRect().top, 0), total);
      setP(total > 0 ? scrolled / total : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Ease the growth so it finishes (fills the screen) before the pin releases.
  const t = Math.min(p / 0.72, 1);
  const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const width = 64 + eased * 36; // 64vw → 100vw
  const height = 66 + eased * 34; // 66vh → 100vh
  const radius = 28 * (1 - eased); // 28px → 0
  const border = 0.1 * (1 - eased); // fade the hairline border out

  return (
    <section ref={sectionRef} id="reel" className="relative h-[220vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          className="relative overflow-hidden bg-[#111113]"
          style={{
            width: `${width}vw`,
            height: `${height}vh`,
            borderRadius: `${radius}px`,
            boxShadow: `inset 0 0 0 1px rgba(255,255,255,${border})`,
          }}
        >
          {/* TODO: swap this placeholder for the real reel:
              <video src="/videos/reel.mp4" autoPlay muted loop playsInline
                     className="absolute inset-0 h-full w-full object-cover" /> */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 60% 25%, rgba(52,211,153,0.10), transparent 60%)",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
              <span className="ml-1 inline-block border-y-[9px] border-l-[15px] border-y-transparent border-l-white/80" />
            </span>
            <span className="mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Interaction reel · dropping soon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
