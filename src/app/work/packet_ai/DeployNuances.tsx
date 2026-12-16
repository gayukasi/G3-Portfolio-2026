"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Feature carousel for "01 One Click Deploy Flow":
   left 30% — the features, one active at a time (auto-advancing, clickable)
   right 70% — a clean screenshot of the real deploy screen, crossfading per feature.
   No annotations — the screens speak for themselves. */

const ITEMS: { title: string; note: string; img: string; alt: string; icon: ReactNode }[] = [
  {
    title: "See every GPU at once",
    note: "Five or six GPU types on screen together — skim and compare without scrolling.",
    img: "/work/packet_ai/deploy-01-browse.webp",
    alt: "packet.ai deploy screen listing many GPU types with live pricing",
    icon: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  },
  {
    title: "Narrow by region and workload",
    note: "Filter by region and by the app you plan to run, so the list already fits the job.",
    img: "/work/packet_ai/deploy-02-filter.webp",
    alt: "Deploy screen filtered to the Amsterdam region",
    icon: <path d="M22 3H2l8 9.46V19l4 2v-8.54z" />,
  },
  {
    title: "Sold out isn’t a dead end",
    note: "Green means available now; amber means deploy the moment it frees up, or get notified.",
    img: "/work/packet_ai/deploy-03-available.webp",
    alt: "Deploy screen showing deploy-when-available and notify-when-available on a sold-out GPU",
    icon: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
  },
  {
    title: "One click, straight to running",
    note: "See the price, hit deploy once, and land right on your running instance.",
    img: "/work/packet_ai/deploy-04-launch.webp",
    alt: "Single-click deploy launching a GPU instance",
    icon: <><path d="m9 9 5 12 1.8-5.2L21 14Z" /><path d="M7.2 2.2 8 5.1" /><path d="m5.1 8-2.9-.8" /><path d="M14 4.1 12 6" /><path d="m6 12-1.9 2" /></>,
  },
];
const STEP_MS = 4800;
const ACCENT = "#8f84f2";

export default function DeployNuances() {
  const [i, setI] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % ITEMS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [i, inView, paused]);

  return (
    <div
      ref={root}
      className="relative my-12 grid grid-cols-1 gap-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#17171a] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:-mx-[16%] md:w-[132%] md:grid-cols-[244px_1fr] md:gap-6 md:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`@keyframes dn-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      {/* left — features */}
      <div className="relative z-10 flex flex-col gap-1.5 md:justify-center">
        {ITEMS.map((x, n) => {
          const on = n === i;
          return (
            <button
              key={x.title}
              type="button"
              onClick={() => setI(n)}
              className={`relative overflow-hidden rounded-xl border px-4 py-4 text-left transition-colors ${on ? "border-white/10 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" : "border-transparent hover:bg-white/[0.04]"}`}
              aria-pressed={on}
            >
              <span className="flex items-start gap-3">
                <span className={`mt-px flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors ${on ? "bg-[#6b5cf0]/25" : "bg-white/[0.06]"}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={on ? "#b4a9ff" : "#ffffff55"} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{x.icon}</svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[14px] font-medium leading-[1.35] transition-colors ${on ? "text-white" : "text-white/50"}`}>{x.title}</span>
                  <span
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                    style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-2 block text-[12.5px] leading-[1.55] text-white/60">{x.note}</span>
                      <span className="relative mt-3.5 block h-[3px] overflow-hidden rounded-full bg-white/[0.12]">
                        <span
                          key={`${n}-${on}-${inView}-${paused}`}
                          className="absolute inset-0 origin-left rounded-full"
                          style={{ background: ACCENT, animation: on && inView && !paused ? `dn-fill ${STEP_MS}ms linear both` : undefined, transform: on && inView && !paused ? undefined : "scaleX(0)" }}
                        />
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* right — clean deploy screenshot, crossfading on the active feature */}
      <div
        className="relative z-10 self-start overflow-hidden rounded-xl bg-[#0d0c14] ring-1 ring-white/10"
        style={{ aspectRatio: "1600 / 883" }}
      >
        {ITEMS.map((x, n) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={x.img}
            src={x.img}
            alt={x.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-out"
            style={{ opacity: n === i ? 1 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}
