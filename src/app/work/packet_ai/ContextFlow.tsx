"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/* Context — where packet.ai sits: hosted.ai's platform → five revenue streams → who buys it.
   Packet.ai is one of the buyers (retail, developers). Fixed 1200×420 canvas, scaled to fit. */

const CW = 1200;
const CH = 420;
const sans = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;
const ACCENT = "#a99cf7";

const STREAMS = [
  { t: "Tokens", u: "per M tokens", r: 13 },
  { t: "Virtual GPU", u: "fractional", r: 11 },
  { t: "On-demand GPU", u: "hourly–weekly", r: 9.5 },
  { t: "Short-term GPU", u: "daily–monthly", r: 8 },
  { t: "Offtake", u: "untouched", r: 6.5, dim: true },
];
const BUYERS = [
  { t: "Your direct customers", u: "", on: false },
  { t: "Packet.ai", u: "retail, developers", on: true },
  { t: "GPU Mesh", u: "other neoclouds", on: false },
  { t: "GPUaaS.com", u: "enterprise offtake", on: false },
];

const LOGO = { x: 2, y: 175, w: 236, h: 150 };
const S = { x: 400, y: 178, gap: 54, unitX: 610 };
const B = { x: 880, y: 192, gap: 56 };
const sy = (i: number) => S.y + i * S.gap;
const by = (i: number) => B.y + i * B.gap;

/* hosted.ai mark, as a dot matrix */
const MARK: [number, number, number][] = (() => {
  const cols = [
    [0, [3], 6], [1, [1, 2, 3, 4, 5], 7], [2, [0, 1, 2, 3, 4, 5, 6], 6], [3, [2, 3, 4], 5],
    [4, [3], 6], [5, [1, 2, 3, 4, 5], 8], [6, [0, 1, 2, 3, 4, 5, 6], 9], [7, [1, 2, 3, 4, 5], 8], [8, [3], 6],
  ] as [number, number[], number][];
  const out: [number, number, number][] = [];
  cols.forEach(([c, rows, r]) => rows.forEach((row) => out.push([c * 26 + 12, row * 21 + 10, r * (row === 3 ? 1.15 : 0.9)])));
  return out;
})();

export default function ContextFlow() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.8);
  const [shown, setShown] = useState(false);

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
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const lx = LOGO.x + LOGO.w + 8, ly = LOGO.y + LOGO.h / 2;
  const toStreams = STREAMS.map((_, i) => `M${lx} ${ly} C ${lx + 90} ${ly}, ${S.x - 100} ${sy(i)}, ${S.x - 22} ${sy(i)}`);
  const sxR = S.unitX + 112;
  const toBuyers: { d: string; hot: boolean }[] = [];
  STREAMS.forEach((st, i) => {
    if (st.dim) return;
    BUYERS.forEach((b, j) => {
      toBuyers.push({ d: `M${sxR} ${sy(i)} C ${sxR + 50} ${sy(i)}, ${B.x - 70} ${by(j)}, ${B.x - 18} ${by(j)}`, hot: b.on });
    });
  });

  const draw = (k: number, base = 0): React.CSSProperties => ({
    strokeDasharray: 600,
    strokeDashoffset: shown ? 0 : 600,
    transition: `stroke-dashoffset 1.4s cubic-bezier(.65,0,.25,1) ${base + k * 0.08}s`,
  });

  return (
    <div ref={root} className="mt-12 rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 md:p-8">
      <div ref={stage} className="relative w-full" style={{ height: CH * s }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: CW, height: CH, transform: `scale(${s})` }}>
          <svg className="absolute inset-0" width={CW} height={CH} aria-hidden>
            <defs>
              <linearGradient id="cf-g" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#8a5cf0" />
                <stop offset="1" stopColor="#46b6e6" />
              </linearGradient>
            </defs>
            {toStreams.map((d, k) => (
              <path key={`s${k}`} d={d} fill="none" stroke="url(#cf-g)" strokeWidth={STREAMS[k].dim ? 1 : 1.6} opacity={STREAMS[k].dim ? 0.25 : 0.9} style={draw(k)} />
            ))}
            {toBuyers.map((p, k) => (
              <path key={`b${k}`} d={p.d} fill="none" stroke={p.hot ? "url(#cf-g)" : "rgba(255,255,255,0.12)"} strokeWidth={p.hot ? 1.6 : 1} opacity={p.hot ? 0.95 : 1} style={draw(k, 0.6)} />
            ))}
          </svg>

          {/* column headings */}
          {[
            { x: LOGO.x, t: "hosted·ai platform", d: "Virtualisation, orchestration, monetisation, operations." },
            { x: S.x - 22, t: "Five revenue streams", d: "Dot size is revenue per GPU-hour." },
            { x: B.x - 12, t: "Who buys it", d: "hosted.ai’s $1bn demand network, and direct customers." },
          ].map((h) => (
            <div key={h.t} className="absolute max-w-[330px]" style={{ left: h.x, top: 20 }}>
              <p className="text-[24px] font-medium tracking-[-0.01em] text-white" style={sans}>{h.t}</p>
              <p className="mt-2 text-[17px] leading-[1.5] text-white/55" style={sans}>{h.d}</p>
            </div>
          ))}

          {/* hosted.ai mark */}
          <svg className="absolute" style={{ left: LOGO.x, top: LOGO.y }} width={LOGO.w} height={LOGO.h} aria-label="hosted.ai">
            {MARK.map(([x, y, r], k) => (
              <circle key={k} cx={x} cy={y} r={r} fill="#f3f1ff" style={{ opacity: shown ? 1 : 0, transition: `opacity .5s ease ${k * 0.012}s` }} />
            ))}
          </svg>

          {/* streams */}
          {STREAMS.map((st, i) => (
            <div key={st.t} className="absolute flex items-center" style={{ left: S.x - 22, top: sy(i) - 18, width: S.unitX - S.x + 134, height: 36, opacity: st.dim ? 0.35 : 1 }}>
              <span className="flex w-[30px] justify-center">
                <span className="rounded-full bg-[#f3f1ff]" style={{ width: st.r * 2, height: st.r * 2 }} />
              </span>
              <span className="ml-4 text-[22px] text-white" style={sans}>{st.t}</span>
              <span className="ml-auto whitespace-nowrap text-[15px] text-white/50" style={mono}>{st.u}</span>
            </div>
          ))}

          {/* buyers */}
          {BUYERS.map((b, j) => (
            <div key={b.t} className="absolute flex items-center gap-4" style={{ left: B.x - 12, top: by(j) - 18, width: 320, height: 36 }}>
              <span className="h-[18px] w-[18px] shrink-0 rounded-full" style={b.on ? { background: ACCENT, boxShadow: `0 0 0 4px ${ACCENT}33, 0 0 18px ${ACCENT}` } : { border: "2px solid rgba(255,255,255,0.35)" }} />
              <span className={`whitespace-nowrap text-[21px] ${b.on ? "text-white" : "text-white/40"}`} style={sans}>{b.t}</span>
              {b.u ? <span className={`ml-auto whitespace-nowrap text-[13.5px] ${b.on ? "text-white/70" : "text-white/30"}`} style={mono}>{b.u}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
