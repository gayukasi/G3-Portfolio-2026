"use client";

import posthog from "posthog-js";
import { useEffect, useRef } from "react";

const MUSEUM = {
  href: "https://gpu-museum.vercel.app/",
  poster: "/experiments/gpu-museum-poster.webp",
  /* picked by how many device pixels the full-screen clip will cover */
  videos: [
    { w: 1280, src: "/experiments/gpu-museum-1280.mp4" },
    { w: 1920, src: "/experiments/gpu-museum-1920.mp4" },
    { w: 2560, src: "/experiments/gpu-museum-2560.mp4" },
  ],
  aspect: 1440 / 892,
  accent: "#c8a26b", // the museum's gold
};

/* circle-arrow cursor, same build as the work cards' (FigmaHome arrowCursor), a little larger for a full-screen target */
const CURSOR = (() => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><circle cx='22' cy='22' r='21' fill='${MUSEUM.accent}'/><path d='M16.5 27.5L27.5 16.5M18.5 16.5h9v9' stroke='white' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 22 22, pointer`;
})();

/* scroll runway, in viewport heights: the screen stays pinned for (RUNWAY - 1) */
const RUNWAY = 2.6;
/* share of the pinned scroll spent growing to full screen; the rest holds it there */
const GROW = 0.42;
/* starting height of the full-width band, as a share of the screen height */
const START = 0.6;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* Homepage "Experiments": its own black section. The clip starts as a full-width band, grows to fill the
   screen as you scroll, holds there for a while, then the title and button follow below it.
   Native scroll throughout (position: sticky), so nothing is hijacked. */
export default function ExperimentsSection() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const words = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current!, st = stage.current!, fr = frame.current!, v = video.current!, wd = words.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      raf = 0;
      const vw = st.clientWidth, vh = st.clientHeight;
      const phone = vw < 768;

      // frame box: the whole screen on desktop; full width at the video's own ratio on phones (portrait would crop it away)
      const boxH = phone ? vw / MUSEUM.aspect : vh;
      fr.style.top = `${phone ? (vh - boxH) / 2 : 0}px`;
      fr.style.height = `${boxH}px`;
      // phones: the clip sits mid-screen, so pull the words up to meet it instead of leaving a black gap
      wd.style.marginTop = phone ? `${-(vh - boxH) / 2}px` : "";

      // starting band: already edge to edge, just shorter; scrolling grows it to the full height
      const tb0 = (boxH * (1 - START)) / 2;

      const r = w.getBoundingClientRect();
      const p = reduce ? 1 : ease(clamp(-r.top / (vh * (RUNWAY - 1) * GROW)));
      const tb = mix(tb0, 0, p);
      fr.style.clipPath = `inset(${tb}px 0px ${tb}px 0px)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };

    // load + play only when near; pause when away
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) {
            const need = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2) * 0.85;
            v.src = (MUSEUM.videos.find((x) => x.w >= need) ?? MUSEUM.videos[MUSEUM.videos.length - 1]).src;
          }
          if (!reduce) v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(w);

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const track = (from: string) => () => posthog.capture("experiment_opened", { experiment: "gpu_museum", from });

  return (
    <section data-name="Experiments" className="relative z-[1] bg-[#0b0a09] text-white">
      {/* pinned runway: the clip grows to full screen, then holds */}
      <div ref={wrap} className="relative motion-reduce:!h-[100svh]" style={{ height: `${RUNWAY * 100}svh` }}>
        <div ref={stage} className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <a
            href={MUSEUM.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={track("video")}
            aria-label="Open the GPU museum, an interactive experience, in a new tab"
            ref={frame}
            className="absolute inset-x-0 top-0 block h-full bg-black will-change-[clip-path]"
            style={{ cursor: CURSOR }}
          >
            <video ref={video} poster={MUSEUM.poster} muted loop playsInline preload="none" aria-hidden className="size-full object-cover" />
          </a>
        </div>
      </div>

      {/* then the words, below the clip */}
      <div ref={words} className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] px-[20px] pb-[72px] pt-[40px] md:flex-row md:items-end md:justify-between md:gap-[48px] md:px-[clamp(24px,3.6vw,52px)] md:pb-[120px] md:pt-[64px]">
        <div className="flex max-w-[860px] flex-col gap-[12px] md:gap-[16px]">
          <h2 className="font-sg text-[30px] font-medium leading-[1.14] tracking-[-0.4px] md:text-[48px] md:leading-[1.08] md:tracking-[-0.8px]">
            What if shopping for GPU compute felt like wandering through a <span className="font-pf italic tracking-[-0.04em]" style={{ color: MUSEUM.accent }}>museum</span>?
          </h2>
          <p className="font-sg flex items-center gap-[10px] text-[19px] font-medium leading-[1.2] tracking-[-0.2px] text-white/50 md:gap-[12px] md:text-[29px] md:tracking-[-0.4px]">
            <Flask className="h-[1.6em] w-auto shrink-0 -translate-y-[0.12em] text-white/75" />
            One of my recent experiments
          </p>
        </div>
        <a
          href={MUSEUM.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={track("button")}
          className="font-dm group inline-flex shrink-0 items-center justify-between gap-[16px] self-stretch rounded-full bg-white py-[10px] pl-[26px] pr-[10px] text-[16px] font-medium text-[#1a2230] transition-transform hover:-translate-y-[2px] md:self-auto md:text-[17px]"
        >
          View interactive experience
          <span className="flex size-[44px] items-center justify-center rounded-full transition-transform group-hover:rotate-45" style={{ background: MUSEUM.accent }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}

/* lab flask with bubbles rising out of it: this one is an experiment, not a shipped product */
function Flask({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 30" fill="none" aria-hidden className={className}>
      <style>{`
        @keyframes flask-bubble { 0% { transform: translateY(0); opacity: 0 } 25% { opacity: 1 } 100% { transform: translateY(-7px); opacity: 0 } }
        .flask-b { animation: flask-bubble 2.4s ease-in infinite; transform-box: fill-box; }
        @media (prefers-reduced-motion: reduce) { .flask-b { animation: none; opacity: 1 } }
      `}</style>
      {/* bubbles above the mouth */}
      <circle className="flask-b" cx="11" cy="8" r="1.4" fill={MUSEUM.accent} />
      <circle className="flask-b" cx="14" cy="8" r="1" fill={MUSEUM.accent} style={{ animationDelay: "0.8s" }} />
      <circle className="flask-b" cx="12" cy="8" r="0.8" fill={MUSEUM.accent} style={{ animationDelay: "1.6s" }} />
      {/* liquid */}
      <path d="M7.2 21h9.6l3 5.2a1.4 1.4 0 0 1-1.2 2.1H5.4a1.4 1.4 0 0 1-1.2-2.1Z" fill={MUSEUM.accent} opacity="0.85" />
      <circle cx="10" cy="25" r="0.9" fill="#0b0a09" opacity="0.5" />
      <circle cx="14" cy="23.6" r="0.6" fill="#0b0a09" opacity="0.5" />
      {/* glass */}
      <path d="M9 10.5h6M10 10.5v6.2L4.2 26.2a1.4 1.4 0 0 0 1.2 2.1h13.2a1.4 1.4 0 0 0 1.2-2.1L14 16.7v-6.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
