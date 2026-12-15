"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/* 02 · Deciphering the data model — the full v1 → v2 story, in three stages:
   0 V1       eight products typed by hand, one at a time (each re-picks 2 of 20 pools)
   1 Decipher every name splits into four facts and flows into one GPU data model
   2 V2       the category is entered once; card count × term × allocation becomes a grid
   Fixed 1200×600 canvas, scaled to fit. Names/prices are the real v1 entries. */

const CW = 1200;
const CH = 600;
const C = { count: "#E0A53A", model: "#A17AF5", alloc: "#2AD4C3", term: "#46B6E6" };
const sans = { fontFamily: "var(--font-instrument-sans), system-ui, sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace" } as React.CSSProperties;
const EASE = "cubic-bezier(.65,0,.25,1)";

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
/* v2 grid: rows 1× 2× 4× 8×, cols Hourly·Ded, Hourly·Dyn, Monthly·Ded, Monthly·Dyn */
const GRID: (string | null)[][] = [
  ["$4.80/hr", "$2.10/hr", "$3,504/mo", "$1,533/mo"],
  [null, null, null, null],
  [null, null, null, null],
  ["$38.40/hr", "$16.80/hr", "$28,032/mo", "$12,264/mo"],
];

/* layout */
const L = { x: 28, w: 410, h: 50, y0: 60, gap: 63 };
const M = { x: 512, y: 116, w: 350, h: 368 };
const M2 = { x: 28, y: 70 }; // where the data model sits in V2
const G = { x: 400, y: 70, w: 772, h: 470 };
const leftY = (i: number) => L.y0 + i * L.gap + L.h / 2;
const inY = (i: number) => M.y + 120 + i * 30;

const PHASES = ["V1 · typed by hand", "Deciphering", "V2 · entered once"];
const DUR = [7200, 6200, 9000];
const TICK = 50;

const card: React.CSSProperties = {
  background: "linear-gradient(180deg, #1d1f24 0%, #16171b 100%)",
  border: "1px solid rgba(255,255,255,0.07)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 18px 40px -20px rgba(0,0,0,0.8)",
};
const inner: React.CSSProperties = {
  background: "linear-gradient(180deg, #24262c 0%, #1c1d22 100%)",
  border: "1px solid rgba(255,255,255,0.08)",
};

function Chip() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b919c" strokeWidth="1.8" aria-hidden>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </svg>
  );
}

export default function DataModelFlow() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.8);
  const [st, setSt] = useState({ p: 0, el: 0 });
  const [inView, setInView] = useState(false);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / CW));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setSt((x) => (x.el + TICK >= DUR[x.p] ? { p: (x.p + 1) % DUR.length, el: 0 } : { p: x.p, el: x.el + TICK }));
    }, TICK);
    return () => clearInterval(id);
  }, [inView]);

  const { p, el } = st;
  const typedAt = (i: number) => 300 + i * 780;
  const shown = (i: number) => p > 0 || el >= typedAt(i);
  const typedCount = p > 0 ? 8 : V1.filter((_, i) => el >= typedAt(i)).length;
  const colored = p >= 1 && (p > 1 || el >= 400);
  const linesOn = p === 1 && el >= 900;
  const modelOn = p >= 1 && (p > 1 || el >= 1500);
  const factOn = (k: number) => p > 1 || (p === 1 && el >= 2600 + k * 600);
  const v2 = p === 2;
  const cellAt = (r: number, c: number) => 1400 + (r === 0 ? 0 : 1600) + c * 260;
  const cellOn = (r: number, c: number) => v2 && el >= cellAt(r, c);
  const outcomesOn = v2 && el >= 4400;

  const inPaths = V1.map((_, i) => {
    const x1 = L.x + L.w, y1 = leftY(i), x2 = M.x, y2 = inY(i);
    return `M${x1} ${y1} C ${x1 + 60} ${y1}, ${x2 - 60} ${y2}, ${x2} ${y2}`;
  });

  return (
    <figure ref={root} className="my-9 md:-mx-[10%] md:w-[120%]">
      <style>{`
        @keyframes dm-flow { to { stroke-dashoffset: -24; } }
        .dm-line { animation: dm-flow 1.4s linear infinite; }
        @keyframes dm-type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        @keyframes dm-pop { from { opacity: 0; transform: translateY(6px) scale(.97); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .dm-line, .dm-anim { animation: none !important; } .dm-dot { display: none; } }
      `}</style>

      <div ref={stage} className="relative w-full overflow-hidden rounded-2xl" style={{ height: CH * s, background: "radial-gradient(120% 90% at 50% 40%, #15161a 0%, #0b0c0e 70%)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: CW, height: CH, transform: `scale(${s})` }}>
          {/* stage label */}
          <div className="absolute flex items-center gap-2.5" style={{ left: 28, top: 18 }}>
            <span key={p} className="dm-anim rounded-full px-3 py-1 text-[12px] font-semibold tracking-[0.08em]" style={{ ...mono, color: p === 2 ? "#0b0c0e" : "#c9c3f2", background: p === 2 ? C.model : "rgba(161,122,245,0.14)", border: "1px solid rgba(161,122,245,0.35)", animation: "dm-pop .35s ease both" }}>
              {["V1", "DECIPHER", "V2"][p]}
            </span>
            <span className="text-[13.5px] text-[#9aa0aa]" style={sans}>
              {["Every variant typed by hand, as its own product", "Each name is really four facts", "The GPU is entered once — each variant is a cell"][p]}
            </span>
          </div>

          {/* V1 tally — fills the empty right side while the names get typed */}
          <div className="absolute flex flex-col gap-5" style={{ left: 560, top: 190, opacity: p === 0 ? 1 : 0, transform: p === 0 ? "none" : "translateY(-8px)", transition: "opacity .5s, transform .5s" }}>
            {[
              { n: typedCount, t: "product names typed by hand" },
              { n: typedCount, t: "times “2 of 20 pools” re-picked" },
              { n: typedCount, t: "prices entered, one form each" },
            ].map((x) => (
              <div key={x.t} className="flex items-baseline gap-4">
                <span className="w-[86px] text-right text-[54px] font-medium leading-none tracking-[-0.03em] text-[#eef0f4]" style={sans}>{x.n}×</span>
                <span className="text-[17px] text-[#9aa0aa]" style={sans}>{x.t}</span>
              </div>
            ))}
          </div>

          {/* connectors (decipher) */}
          <svg className="absolute inset-0" width={CW} height={CH} aria-hidden style={{ opacity: linesOn ? 1 : 0, transition: "opacity .6s" }}>
            {inPaths.map((d, k) => (
              <g key={k}>
                <path d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeDasharray="5 7" className="dm-line" />
                {linesOn ? (
                  <circle className="dm-dot" r="3" fill="#c9c3f2" opacity="0.9">
                    <animateMotion dur={`${2.4 + (k % 3) * 0.3}s`} begin={`${(k * 0.31) % 2.4}s`} repeatCount="indefinite" path={d} />
                  </circle>
                ) : null}
              </g>
            ))}
          </svg>

          {/* left — eight hand-typed products */}
          {V1.map((r, i) =>
            shown(i) ? (
              <div
                key={i}
                className="absolute flex items-center gap-3 rounded-[12px] px-4"
                style={{
                  ...card, left: L.x, top: L.y0 + i * L.gap, width: L.w, height: L.h,
                  opacity: v2 ? 0 : 1, filter: v2 ? "blur(6px)" : "none", transform: v2 ? "translateX(-30px)" : "none",
                  transition: `opacity .6s ${EASE}, filter .6s, transform .6s ${EASE}`,
                }}
              >
                <Chip />
                <span className={`dm-anim min-w-0 flex-1 truncate ${colored ? "text-[14px]" : "text-[12.5px]"}`} style={{ ...(colored ? sans : mono), animation: p === 0 ? "dm-type .55s steps(24) both" : undefined }}>
                  {r.name.map(([t, k], j) => (
                    <span key={j} style={{ color: colored && k ? C[k] : colored ? "#6b7280" : "#d4d7de", transition: "color .5s" }}>{t}</span>
                  ))}
                </span>
                <span className="text-[12.5px] text-[#8b919c]" style={mono}>{r.price}</span>
              </div>
            ) : null,
          )}

          {/* the data model */}
          <div
            className="absolute rounded-[20px] p-6"
            style={{
              ...card, background: "linear-gradient(180deg, #23252b 0%, #191a1f 100%)",
              left: v2 ? M2.x : M.x, top: v2 ? M2.y : M.y, width: M.w, height: v2 ? G.h : M.h,
              opacity: modelOn ? 1 : 0, transform: modelOn ? "none" : "scale(.96)",
              boxShadow: v2 ? card.boxShadow : `${card.boxShadow}, 0 0 0 1px rgba(161,122,245,0.28), 0 0 40px -8px rgba(161,122,245,0.4)`,
              transition: `left .9s ${EASE}, top .9s ${EASE}, height .9s ${EASE}, opacity .6s, transform .6s, box-shadow .6s`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/packet-logo.png" alt="packet.ai" className="h-[22px] w-auto" />
            <p className="mt-4 text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#eef0f4]" style={sans}>{v2 ? "Category, entered once" : "Your GPU data model"}</p>

            <div className="mt-5 flex flex-col items-center justify-center rounded-[14px] px-4 py-5 text-center" style={{ ...inner, background: "linear-gradient(180deg, #2a2c33 0%, #212228 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c4c8d2" strokeWidth="1.6" strokeLinejoin="round" aria-hidden><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></svg>
              <p className="mt-2 text-[18px] leading-[1.3] text-[#e4e7ee]" style={sans}><span style={{ color: C.model }}>NVIDIA B200</span>, entered once</p>
              <p className="mt-1 text-[12px] text-[#8b919c]" style={mono}>180 GB · Blackwell · hai-b200</p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {([["Card count", C.count, "1× – 8×"], ["Allocation", C.alloc, "Ded · Dyn"], ["Term", C.term, "Hr · Mo"]] as const).map(([t, c, sub], k) => (
                <div key={t} className="flex flex-col items-center justify-center rounded-[12px] px-2 py-3.5 text-center" style={{ ...inner, opacity: factOn(k) ? 1 : 0.25, borderColor: factOn(k) && p === 1 ? `${c}66` : "rgba(255,255,255,0.08)", transition: "opacity .4s, border-color .4s" }}>
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px] text-[#e4e7ee]" style={sans}><span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{t}</span>
                  <span className="mt-1 text-[11px] text-[#8b919c]" style={mono}>{sub}</span>
                </div>
              ))}
            </div>

            {v2 ? (
              <div className="dm-anim mt-5 flex flex-col gap-2.5 text-[13px] text-[#b4b9c4]" style={{ ...sans, animation: "dm-pop .5s ease .6s both" }}>
                <span className="flex justify-between border-b border-white/[0.06] pb-2"><span className="text-[#8b919c]">pools</span><span style={mono}>2 of 20 fit</span></span>
                <span className="text-[12.5px] leading-[1.5] text-[#8b919c]">Pools are filtered by the service — picked once, not eight times.</span>
              </div>
            ) : null}
          </div>

          {/* V2 grid */}
          <div
            className="absolute rounded-[20px] p-6"
            style={{ ...card, left: G.x, top: G.y, width: G.w, height: G.h, opacity: v2 && el >= 700 ? 1 : 0, transform: v2 && el >= 700 ? "none" : "translateX(30px)", transition: `opacity .6s, transform .7s ${EASE}` }}
          >
            <p className="text-[14px] text-[#9aa0aa]" style={sans}>
              <span style={{ color: C.count }}>Card count</span> × <span style={{ color: C.term }}>term</span> × <span style={{ color: C.alloc }}>allocation</span>
            </p>
            <div className="mt-5 grid gap-2.5" style={{ gridTemplateColumns: "64px repeat(4, 1fr)" }}>
              <span />
              {["Hourly", "Monthly"].map((t) => (
                <span key={t} className="col-span-2 flex items-center justify-center gap-2 rounded-full py-2 text-[14px]" style={{ ...sans, color: C.term, background: "rgba(70,182,230,0.1)", border: "1px solid rgba(70,182,230,0.3)" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{t}
                </span>
              ))}
              <span />
              {["Dedicated", "Dynamic", "Dedicated", "Dynamic"].map((t, k) => (
                <span key={k} className="flex items-center justify-center rounded-full py-1.5 text-[13px]" style={{ ...sans, color: C.alloc, background: "rgba(42,212,195,0.08)", border: "1px solid rgba(42,212,195,0.28)" }}>{t}</span>
              ))}
              {GRID.map((row, r) => (
                <div key={r} className="contents">
                  <span className="flex items-center justify-center rounded-full text-[14px] font-semibold" style={{ ...sans, height: 46, color: row[0] ? "#0b0c0e" : "#6b7280", background: row[0] ? C.count : "transparent", border: row[0] ? "none" : "1px dashed rgba(255,255,255,0.15)" }}>{["1×", "2×", "4×", "8×"][r]}</span>
                  {row.map((v, c) => (
                    <span key={c} className="flex items-center justify-center rounded-[10px] text-[15px]" style={{ ...sans, height: 46, ...(v && cellOn(r, c) ? { ...inner, color: "#eef0f4" } : { border: "1px dashed rgba(255,255,255,0.12)", color: "transparent" }), transition: "all .4s" }}>
                      {v && cellOn(r, c) ? <span className="dm-anim" style={{ animation: "dm-pop .35s ease both" }}>{v}</span> : null}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* what it unlocks */}
            <div className="mt-6 flex flex-wrap gap-2.5" style={{ opacity: outcomesOn ? 1 : 0, transform: outcomesOn ? "none" : "translateY(6px)", transition: "opacity .5s, transform .5s" }}>
              {[
                { t: "Structure over strings", c: C.model },
                { t: "Two prices typed, not eight", c: C.count },
                { t: "Pools filtered · 2 of 20", c: C.alloc },
              ].map((x) => (
                <span key={x.t} className="flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] text-[#e4e7ee]" style={{ ...sans, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: x.c }} />{x.t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* scrubber */}
      <div className="mx-auto mt-4 flex max-w-[560px] items-stretch gap-1.5">
        {PHASES.map((l, i) => (
          <button key={l} type="button" onClick={() => setSt({ p: i, el: 0 })} className="group flex flex-1 flex-col gap-1.5 rounded-lg px-1 py-1 text-left" aria-label={`Show ${l}`}>
            <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/10">
              {i < p ? <span className="absolute inset-0 bg-[#a17af5]" /> : null}
              {i === p ? <span className="absolute inset-0 origin-left bg-[#a17af5]" style={{ transform: `scaleX(${el / DUR[p]})`, transition: `transform ${TICK}ms linear` }} /> : null}
            </span>
            <span className={`text-[11px] ${i === p ? "text-white" : "text-white/40 group-hover:text-white/70"}`} style={mono}>{l}</span>
          </button>
        ))}
      </div>
    </figure>
  );
}
