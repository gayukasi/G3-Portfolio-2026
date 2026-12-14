"use client";

import { useEffect, useRef, useState } from "react";

/* Feature carousel for "01 One Click Deploy Flow":
   left 30% — the nuances, one active at a time (auto-advancing, clickable)
   right 70% — the new deploy screen, zoomed + highlighted on what the active nuance is about.
   Rects are [x, y, w, h] in the 1200×791 frame (deploy-overview.webp is 1920×1266, same ratio). */

const FW = 1200;
const FH = 791;
type R = [number, number, number, number];
const ITEMS: { title: string; before: string; rects: R[]; zoom: number }[] = [
  {
    title: "Collapsed 4–5 steps into one scroll-friendly flow",
    before: "You clicked through a 4–5 step process just to deploy a model.",
    rects: [[262, 118, 870, 590]],
    zoom: 1,
  },
  {
    title: "Pick the GPU first — choose on-demand vs monthly in context",
    before: "You had to commit to on-demand or monthly before you could even see what was available.",
    rects: [[264, 284, 292, 358], [580, 232, 550, 62]],
    zoom: 1.25,
  },
  {
    title: "Filter GPUs by region and by the app you want to run",
    before: "No way to narrow the list by region or by the workload you had in mind.",
    rects: [[264, 176, 292, 74], [580, 176, 550, 44]],
    zoom: 1.6,
  },
  {
    title: "Sold-out GPUs: deploy the moment it’s back, or notify me",
    before: "A sold-out GPU was a dead end — no way to queue up or get notified.",
    rects: [[266, 498, 288, 94]],
    zoom: 1.9,
  },
  {
    title: "Request a new GPU when it isn’t on the shelf",
    before: "No path to ask for hardware that wasn’t already listed.",
    rects: [[266, 652, 288, 46]],
    zoom: 1.9,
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

  const it = ITEMS[i];
  // zoom around the centre of the highlighted area
  const xs = it.rects.flatMap(([x, , w]) => [x, x + w]);
  const ys = it.rects.flatMap(([, y, , h]) => [y, y + h]);
  const cx = ((Math.min(...xs) + Math.max(...xs)) / 2 / FW) * 100;
  const cy = ((Math.min(...ys) + Math.max(...ys)) / 2 / FH) * 100;

  return (
    <div
      ref={root}
      className="my-10 grid grid-cols-1 gap-4 rounded-2xl bg-white/[0.04] p-3 md:-mx-[10%] md:w-[120%] md:grid-cols-[30%_1fr] md:p-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`@keyframes dn-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      {/* left — nuances */}
      <div className="flex flex-col gap-2">
        {ITEMS.map((x, n) => {
          const on = n === i;
          return (
            <button
              key={x.title}
              type="button"
              onClick={() => setI(n)}
              className={`relative overflow-hidden rounded-xl px-4 py-3.5 text-left transition-colors ${on ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"}`}
              aria-pressed={on}
            >
              <span className={`block text-[14px] font-medium leading-[1.35] transition-colors ${on ? "text-white" : "text-white/45"}`}>{x.title}</span>
              <span
                className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
              >
                <span className="overflow-hidden">
                  <span className="mt-1.5 block text-[12.5px] leading-[1.5] text-white/50">
                    <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em]" style={{ color: ACCENT, fontFamily: "var(--font-jetbrains-mono), monospace" }}>Before</span>
                    {x.before}
                  </span>
                </span>
              </span>
              {on ? (
                <span className="absolute inset-x-4 bottom-1.5 h-[2px] overflow-hidden rounded-full bg-white/10">
                  <span
                    key={`${i}-${inView}-${paused}`}
                    className="absolute inset-0 origin-left rounded-full"
                    style={{ background: ACCENT, animation: inView && !paused ? `dn-fill ${STEP_MS}ms linear both` : undefined, transform: inView && !paused ? undefined : "scaleX(0)" }}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* right — the new deploy screen, zoomed on the active nuance */}
      <div className="relative self-start overflow-hidden rounded-xl bg-[#0d0c14]" style={{ aspectRatio: `${FW} / ${FH}` }}>
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${it.zoom})`,
            transformOrigin: `${cx}% ${cy}%`,
            transition: "transform .9s cubic-bezier(.65,0,.25,1), transform-origin .9s cubic-bezier(.65,0,.25,1)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/work/packet_ai/deploy-overview.webp" alt="packet.ai — the new single-page deploy screen" className="absolute inset-0 h-full w-full" loading="lazy" decoding="async" />
          {it.rects.map(([x, y, w, h], k) => (
            <span
              key={`${i}-${k}`}
              className="pointer-events-none absolute rounded-lg"
              style={{
                left: `${(x / FW) * 100}%`, top: `${(y / FH) * 100}%`, width: `${(w / FW) * 100}%`, height: `${(h / FH) * 100}%`,
                border: `2px solid ${ACCENT}`,
                boxShadow: `0 0 0 4px ${ACCENT}33, 0 0 30px ${ACCENT}55`,
                animation: "dn-in .5s ease both",
              }}
            />
          ))}
        </div>
        <style>{`@keyframes dn-in { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: none; } }`}</style>
      </div>
    </div>
  );
}
