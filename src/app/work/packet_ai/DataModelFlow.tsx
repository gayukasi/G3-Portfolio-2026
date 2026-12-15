"use client";

import { useLayoutEffect, useRef, useState } from "react";

/* 02 · Deciphering the data model — eight hand-typed products flow into one GPU data model,
   which then powers the console. Fixed 1200×600 canvas, scaled to fit. Names/prices are the real
   v1 entries from the admin panel. */

const CW = 1200;
const CH = 600;
const C = { count: "#E0A53A", model: "#A17AF5", alloc: "#2AD4C3", term: "#46B6E6" };
const sans = { fontFamily: "var(--font-instrument-sans), system-ui, sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace" } as React.CSSProperties;

type Tok = [string, keyof typeof C | null];
const V1: { name: Tok[]; price: string }[] = [
  { name: [["1 x", "count"], [" NVIDIA B200", "model"], [" - ", null], ["Dedicated", "alloc"], [" Hourly", "term"]], price: "$4.80/hr" },
  { name: [["1 x", "count"], [" NVIDIA B200", "model"], [" - ", null], ["Dynamic", "alloc"], [" Hourly", "term"]], price: "$2.10/hr" },
  { name: [["1 x", "count"], [" NVIDIA B200", "model"], [" - ", null], ["Dedicated", "alloc"], [" Monthly", "term"]], price: "$3,504/mo" },
  { name: [["1 x", "count"], [" NVIDIA B200", "model"], [" - ", null], ["Dynamic", "alloc"], [" Monthly", "term"]], price: "$1,533/mo" },
  { name: [["8 x", "count"], [" NVIDIA B200", "model"], [" - ", null], ["Dedicated", "alloc"], [" Hourly", "term"]], price: "$38.40/hr" },
  { name: [["8x", "count"], [" NVIDIA B200 ", "model"], ["Dynamic", "alloc"], [" hourly", "term"]], price: "$16.80/hr" },
  { name: [["NVIDIA B200 ", "model"], ["x8", "count"], [" - ", null], ["Dedicated", "alloc"], [" Monthly", "term"]], price: "$28,032/mo" },
  { name: [["8 x", "count"], [" B200", "model"], [" - ", null], ["Shared", "alloc"], [" Monthly", "term"]], price: "$12,264/mo" },
];

/* layout */
const L = { x: 28, w: 410, h: 50, y0: 28, gap: 68 };
const M = { x: 512, y: 116, w: 350, h: 368 };
const R = { x: 930, y: 196, w: 244, h: 232 };
const leftY = (i: number) => L.y0 + i * L.gap + L.h / 2;
const inY = (i: number) => M.y + 120 + i * 30;
const OUT = [0, 1, 2].map((k) => ({ from: M.y + 190 + k * 40, to: R.y + 44 + k * 72 }));

const dashes = "5 7";

function Chip() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b919c" strokeWidth="1.8" aria-hidden>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </svg>
  );
}

const card: React.CSSProperties = {
  background: "linear-gradient(180deg, #1d1f24 0%, #16171b 100%)",
  border: "1px solid rgba(255,255,255,0.07)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 18px 40px -20px rgba(0,0,0,0.8)",
};

export default function DataModelFlow() {
  const stage = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.8);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / CW));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inPaths = V1.map((_, i) => {
    const x1 = L.x + L.w, y1 = leftY(i), x2 = M.x, y2 = inY(i);
    return `M${x1} ${y1} C ${x1 + 60} ${y1}, ${x2 - 60} ${y2}, ${x2} ${y2}`;
  });
  const outPaths = OUT.map(({ from, to }) => {
    const x1 = M.x + M.w, x2 = R.x;
    return `M${x1} ${from} C ${x1 + 40} ${from}, ${x2 - 40} ${to}, ${x2} ${to}`;
  });

  return (
    <figure className="my-9 md:-mx-[10%] md:w-[120%]">
      <style>{`
        @keyframes dm-flow { to { stroke-dashoffset: -24; } }
        .dm-line { animation: dm-flow 1.4s linear infinite; }
        @keyframes dm-pulse { 0%, 100% { box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 0 0 0 rgba(161,122,245,0); } 50% { box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px rgba(161,122,245,0.35), 0 0 34px -6px rgba(161,122,245,0.45); } }
        @keyframes dm-row { 0%, 100% { border-color: rgba(255,255,255,0.07); } 12%, 22% { border-color: rgba(255,255,255,0.22); } }
        @media (prefers-reduced-motion: reduce) { .dm-line, .dm-anim { animation: none !important; } .dm-dot { display: none; } }
      `}</style>
      <div ref={stage} className="relative w-full overflow-hidden rounded-2xl" style={{ height: CH * s, background: "radial-gradient(120% 90% at 50% 40%, #15161a 0%, #0b0c0e 70%)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: CW, height: CH, transform: `scale(${s})` }}>
          {/* connectors */}
          <svg className="absolute inset-0" width={CW} height={CH} aria-hidden>
            {[...inPaths, ...outPaths].map((d, k) => (
              <g key={k}>
                <path d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeDasharray={dashes} className="dm-line" />
                <circle className="dm-dot" r="3" fill={k < inPaths.length ? "#c9c3f2" : "#9fe3f5"} opacity="0.9">
                  <animateMotion dur={`${2.6 + (k % 3) * 0.3}s`} begin={`${(k * 0.37) % 2.6}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* left — eight hand-typed products */}
          {V1.map((r, i) => (
            <div key={i} className="dm-anim absolute flex items-center gap-3 rounded-[12px] px-4" style={{ ...card, left: L.x, top: L.y0 + i * L.gap, width: L.w, height: L.h, animation: `dm-row 6.4s ease-in-out ${i * 0.8}s infinite` }}>
              <Chip />
              <span className="min-w-0 flex-1 truncate text-[14px]" style={sans}>
                {r.name.map(([t, k], j) => (
                  <span key={j} style={{ color: k ? C[k] : "#6b7280" }}>{t}</span>
                ))}
              </span>
              <span className="text-[12.5px] text-[#8b919c]" style={mono}>{r.price}</span>
            </div>
          ))}

          {/* centre — the data model */}
          <div className="dm-anim absolute rounded-[20px] p-6" style={{ ...card, left: M.x, top: M.y, width: M.w, height: M.h, background: "linear-gradient(180deg, #23252b 0%, #191a1f 100%)", animation: "dm-pulse 4s ease-in-out infinite" }}>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/packet-logo.png" alt="packet.ai" className="h-[22px] w-auto" />
            </div>
            <p className="mt-4 text-[30px] font-medium leading-[1.1] tracking-[-0.02em] text-[#eef0f4]" style={sans}>Your GPU data model</p>

            <div className="mt-6 flex flex-col items-center justify-center rounded-[14px] px-4 py-5 text-center" style={{ background: "linear-gradient(180deg, #2a2c33 0%, #212228 100%)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c4c8d2" strokeWidth="1.6" strokeLinejoin="round" aria-hidden><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></svg>
              <p className="mt-2 text-[18px] leading-[1.3] text-[#e4e7ee]" style={sans}>
                <span style={{ color: C.model }}>NVIDIA B200</span>, entered once
              </p>
              <p className="mt-1 text-[12px] text-[#8b919c]" style={mono}>180 GB · Blackwell · hai-b200</p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {([["Card count", C.count, "1× – 8×"], ["Allocation", C.alloc, "Ded · Dyn"], ["Term", C.term, "Hr · Mo"]] as const).map(([t, c, sub]) => (
                <div key={t} className="flex flex-col items-center justify-center rounded-[12px] px-2 py-3.5 text-center" style={{ background: "linear-gradient(180deg, #24262c 0%, #1c1d22 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px] text-[#e4e7ee]" style={sans}><span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{t}</span>
                  <span className="mt-1 text-[11px] text-[#8b919c]" style={mono}>{sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* right — what it unlocks */}
          <p className="absolute text-[15px] text-[#9aa0aa]" style={{ ...sans, left: R.x, top: R.y - 34 }}>Put the data to work</p>
          <div className="absolute flex flex-col justify-around rounded-[18px] px-5 py-3" style={{ ...card, left: R.x, top: R.y, width: R.w, height: R.h }}>
            {[
              { t: "Structure over strings", c: C.model, d: <path d="M4 6h16M4 12h10M4 18h6" /> },
              { t: "Two prices, not eight", c: C.count, d: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3 10h18" /></> },
              { t: "Pools filtered · 2 of 20", c: C.alloc, d: <path d="M3 5h18l-7 8v6l-4-2v-4Z" /> },
            ].map((x) => (
              <div key={x.t} className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={x.c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{x.d}</svg>
                <span className="text-[15px] text-[#e4e7ee]" style={sans}>{x.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
