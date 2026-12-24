"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrandLogo } from "./ProcessFlow";

/* Design system → screens.
   0 Extract  — components pulled out of the final Available pools screen (Figma)
   1 Build    — Claude Code + MCP pulls the rest from the existing codebase
   2 Apply    — the same components assemble the other screens
   3 Iterate  — test · review · iterate → 50+ screens */

const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;
const CW = 1440;
const CH = 800;
const FIG = "#7c3aed";
const CODE = "#16a34a";
const S = { x: 24, y: 24, w: 1080, k: 0.75 }; // big screen (P0/P1)
const TILES = [
  { x: 24, y: 24 }, { x: 574, y: 24 }, { x: 24, y: 338 }, { x: 574, y: 338 },
];
const TW = 530;
const TK = TW / CW;

type R = [number, number, number, number];
type Comp = { name: string; src: "fig" | "code"; r?: R; uses: number };
// r = rect on the 1440×800 Available pools screen. uses = how many of the 4 screens shown use it.
const COMPS: Comp[] = [
  { name: "Banner", src: "fig", r: [268, 92, 564, 100], uses: 4 },
  { name: "Stat card", src: "fig", r: [845, 92, 559, 100], uses: 3 },
  { name: "Tabs", src: "fig", r: [266, 212, 1140, 52], uses: 4 },
  { name: "Filter chip", src: "fig", r: [266, 279, 560, 31], uses: 1 },
  { name: "Pool card", src: "fig", r: [266, 323, 557, 140], uses: 1 },
  { name: "TierBadge", src: "fig", r: [504, 342, 62, 18], uses: 4 },
  { name: "Price badge", src: "fig", r: [751, 336, 58, 30], uses: 1 },
  { name: "Toggle", src: "fig", r: [770, 430, 40, 22], uses: 2 },
  { name: "Side menu", src: "code", r: [0, 0, 252, 800], uses: 4 },
  { name: "Nav bar", src: "code", r: [252, 0, 1188, 74], uses: 4 },
  { name: "Table", src: "code", uses: 3 },
  { name: "Tokens", src: "code", uses: 4 },
];
const FIG_COMPS = COMPS.filter((c) => c.src === "fig");
const CODE_COMPS = COMPS.filter((c) => c.src === "code");
const EXTRACT_AT = (i: number) => 500 + i * 650;
const CODE_AT = [4800, 4800, 5300, 5300];

const PROMPT =
  "Implement this design from Figma. Go through /Hostedai-user-ui and use that as the code base reference. Take tokens, components, UI elements wherever you find relevant — especially the side menu, nav bar, tables. Use MCP, give me front-end code, and run it in my localhost.";
const LINES: { at: number; t: string; s: string }[] = [
  { at: 4200, t: "Figma MCP", s: "get_design_context · Available pools" },
  { at: 4800, t: "hostedai-user-ui", s: "side menu · nav bar · tables · tokens" },
  { at: 5400, t: "Atlassian MCP", s: "PRD & tickets" },
  { at: 6000, t: "localhost", s: "running ✓" },
];

const SCREENS = [
  { src: "/work/mesh/wireframes/hifi@3x.webp", name: "Available pools", tags: ["Pool card", "TierBadge", "Toggle"] },
  { src: "/work/mesh/screens/subs.webp", name: "My Subscriptions", tags: ["Table", "TierBadge", "Stat card"] },
  { src: "/work/mesh/screens/pub.webp", name: "Published Pools", tags: ["Table", "Tabs", "TierBadge"] },
  { src: "/work/mesh/screens/mypools.webp", name: "My Pools", tags: ["Table", "Toggle", "Banner"] },
];
const TILE_AT = [0, 900, 1500, 2100];

// Plays Extract → Build, then holds on the Build frame. (Apply/Iterate kept below but not shown.)
const PHASES = ["Extract", "Build"];
const DUR = [7400, 7200, 6400, 7000];
const TICK = 50;

const PINS: { tile: number; x: number; y: number; who: string; c: string; at: number }[] = [
  { tile: 1, x: 0.62, y: 0.55, who: "PM", c: "#7c3aed", at: 600 },
  { tile: 2, x: 0.4, y: 0.62, who: "CTO", c: "#ea580c", at: 1100 },
  { tile: 3, x: 0.78, y: 0.5, who: "G", c: "#16a34a", at: 1600 },
  { tile: 0, x: 0.3, y: 0.7, who: "PM", c: "#7c3aed", at: 2100 },
];

function Diamond({ c }: { c: string }) {
  return <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M6 1 11 6 6 11 1 6Z" fill="none" stroke={c} strokeWidth="1.6" /></svg>;
}
function CodeIco({ c }: { c: string }) {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>;
}

export default function SystemJam() {
  const [st, setSt] = useState({ p: 0, el: 0 });
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(0.75);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / CW));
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
      setSt((s) => {
        if (s.el + TICK < DUR[s.p]) return { p: s.p, el: s.el + TICK };
        return s.p < PHASES.length - 1 ? { p: s.p + 1, el: 0 } : s; // hold on the last frame
      });
    }, TICK);
    return () => clearInterval(id);
  }, [inView]);

  const { p, el } = st;
  const big = p <= 1;

  // what's in the library so far
  const figShown = (i: number) => p > 0 || el >= EXTRACT_AT(i);
  const codeShown = (i: number) => p > 1 || (p === 1 && el >= CODE_AT[i]);
  const showUses = p >= 2 && (p > 2 || el >= 3000);
  const currentFig = p === 0 ? FIG_COMPS.reduce((last, _, i) => (el >= EXTRACT_AT(i) ? i : last), -1) : -1;
  const extractedCount = FIG_COMPS.filter((_, i) => figShown(i)).length;

  const typed = p === 1 ? Math.max(0, Math.min(PROMPT.length, Math.floor((el - 300) / 14))) : 0;
  const count = p === 3 ? Math.round(4 + Math.min(1, Math.max(0, (el - 800) / 2500)) * 46) : 4;

  const tileRect = (i: number) => {
    if (i === 0 && big) return { x: S.x, y: S.y, w: S.w, k: S.k };
    return { ...TILES[i], w: TW, k: TK };
  };

  return (
    <div ref={root} className="relative left-1/2 mt-6 w-[calc(100vw-var(--rail,0px))] -translate-x-1/2 px-3 sm:px-6 lg:px-10">
      <style>{`
        @keyframes sj-pop { from { opacity: 0; transform: translateY(6px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes sj-in { from { opacity: 0; transform: scale(.94); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        @keyframes sj-blink { 50% { opacity: 0; } }
        @keyframes sj-spin { to { transform: rotate(360deg); } }
        @keyframes sj-seg { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>

      <div className="mx-auto w-full max-w-[1080px] md:w-[75%]">
        <div
          className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#f4f4f2] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]"
          style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        >
          {/* top bar */}
          <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/90 px-3 py-2 backdrop-blur sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <BrandLogo name="figma" h={14} />
              <span className="truncate text-[12px] text-[#55565d]">Mesh Marketplace <span className="text-[#b0b1b6]">/</span> <span className="text-[#16181d]">Library</span></span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#7b7c82]" style={mono}>
              <span className="hidden sm:inline">Figma</span><span className="text-[#c0c1c5]">⇄</span>
              <BrandLogo name="claude" h={14} /><span className="hidden sm:inline">Claude Code</span>
            </div>
          </div>

          <div className="px-3 pb-4 pt-3 sm:px-8 sm:pb-8 sm:pt-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-[#7b7c82]" style={mono}>
              <span>Design system</span>
              <span key={p} className="rounded px-1.5 py-[1px] text-white" style={{ background: p === 3 ? CODE : "#16181d", animation: "sj-pop .35s ease both" }}>{PHASES[p]}</span>
              <span className="text-[#a3a4a9]">· {["components from the final screen", "Claude Code + MCP → codebase", "same components, new screens", "test · review · iterate"][p]}</span>
            </div>

            <div ref={stage} className="relative w-full" style={{ height: CH * scale }}>
              <div className="absolute inset-0 overflow-hidden rounded-md bg-[#fbfbfa] ring-1 ring-black/[0.07]">
                <div className="absolute left-0 top-0 origin-top-left" style={{ width: CW, height: CH, transform: `scale(${scale})` }}>

                  {/* screens */}
                  {SCREENS.map((sc, i) => {
                    const r = tileRect(i);
                    const visible = i === 0 || (!big && el >= TILE_AT[i]) || p === 3;
                    if (!visible) return null;
                    return (
                      <div
                        key={sc.name}
                        className="absolute overflow-hidden rounded-[10px] bg-white shadow-[0_12px_34px_-14px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08]"
                        style={{
                          left: r.x, top: r.y, width: r.w, height: (r.w * CH) / CW,
                          transition: "left .9s cubic-bezier(.65,0,.25,1), top .9s cubic-bezier(.65,0,.25,1), width .9s cubic-bezier(.65,0,.25,1), height .9s cubic-bezier(.65,0,.25,1)",
                          animation: i > 0 ? "sj-in .6s cubic-bezier(.2,.7,.2,1) both" : undefined,
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={sc.src} alt={`${sc.name} screen`} className="h-full w-full" style={{ opacity: p === 1 ? 0.35 : 1, transition: "opacity .6s" }} />

                        {/* P0/P1 highlights (only on the big Available pools screen) */}
                        {i === 0 && big ? COMPS.map((c) => {
                          if (!c.r) return null;
                          const fi = FIG_COMPS.indexOf(c);
                          const ci = CODE_COMPS.indexOf(c);
                          const on = c.src === "fig" ? figShown(fi) && p === 0 : codeShown(ci) && p === 1;
                          if (!on) return null;
                          const col = c.src === "fig" ? FIG : CODE;
                          const active = c.src === "code" || fi === currentFig;
                          return (
                            <div key={c.name} className="pointer-events-none absolute" style={{
                              left: c.r[0] * S.k - 3, top: c.r[1] * S.k - 3, width: c.r[2] * S.k + 6, height: c.r[3] * S.k + 6,
                              border: `2px solid ${col}`, background: active ? `${col}14` : "transparent", opacity: active ? 1 : 0.4,
                              borderRadius: 4, transition: "opacity .4s, background .4s", animation: "sj-in .35s ease both",
                            }}>
                              {active ? (
                                <span className={`absolute flex items-center gap-1 whitespace-nowrap px-1.5 py-[3px] text-[12px] font-medium text-white ${c.r[1] < 30 ? "bottom-[6px] right-[6px] rounded-[4px]" : "left-[-2px] top-[-24px] rounded-t-[4px]"}`} style={{ background: col }}>
                                  {c.src === "fig" ? "◇" : "</>"} {c.name}
                                </span>
                              ) : null}
                            </div>
                          );
                        }) : null}

                        {/* P2/P3 component tags */}
                        {!big && el >= TILE_AT[i] + 400 || p === 3 ? (
                          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
                            {sc.tags.map((t, j) => (
                              <span key={t} className="rounded-full bg-white/95 px-2 py-[2px] text-[10.5px] font-medium shadow-sm ring-1" style={{ color: COMPS.find((c) => c.name === t)?.src === "code" ? CODE : FIG, ["--tw-ring-color" as string]: "rgba(0,0,0,.08)", animation: `sj-pop .3s ease ${j * 90}ms both` }}>
                                {COMPS.find((c) => c.name === t)?.src === "code" ? "</>" : "◇"} {t}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        {!big ? (
                          <span className="absolute right-2 top-2 rounded bg-black/75 px-1.5 py-[2px] text-[10px] text-white" style={mono}>{sc.name}</span>
                        ) : null}

                        {/* P3 review pins */}
                        {p === 3 ? PINS.filter((pn) => pn.tile === i && el >= pn.at).map((pn, j) => (
                          <span key={j} className="absolute flex h-6 w-6 items-center justify-center rounded-full rounded-bl-none text-[9px] font-semibold text-white shadow-md ring-2 ring-white" style={{ left: `${pn.x * 100}%`, top: `${pn.y * 100}%`, background: pn.c, animation: "sj-pop .3s ease both" }}>{pn.who}</span>
                        )) : null}
                      </div>
                    );
                  })}

                  {/* P0/P1 caption under the big screen */}
                  {big ? (
                    <div className="absolute flex items-center gap-4" style={{ left: S.x, top: S.y + 600 + 26, width: S.w }}>
                      {p === 0 ? (
                        <>
                          <span className="text-[20px] font-medium text-[#16181d]">Pulling components out of the final screen</span>
                          <span className="ml-auto text-[15px] text-[#7b7c82]" style={mono}>{extractedCount} / {FIG_COMPS.length}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-[20px] font-medium text-[#16181d]">…and reusing what already existed in code</span>
                          <span className="ml-auto text-[15px]" style={{ ...mono, color: CODE }}>hostedai-user-ui</span>
                        </>
                      )}
                    </div>
                  ) : null}

                  {/* P1 Claude Code terminal */}
                  {p === 1 ? (
                    <div className="absolute overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]" style={{ left: 300, top: 120, width: 760, animation: "sj-pop .4s ease both" }}>
                      <div className="flex items-center gap-2 border-b border-black/[0.06] px-5 py-3">
                        <BrandLogo name="claude" h={16} />
                        <span className="text-[14px] font-medium text-[#16181d]">Claude Code</span>
                        <span className="ml-auto flex gap-1.5">{[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-black/10" />)}</span>
                      </div>
                      <div className="px-5 py-4 text-[14.5px] leading-[1.6] text-[#16181d]" style={mono}>
                        <p><span style={{ color: "#d97757" }}>❯ </span>{PROMPT.slice(0, typed)}{typed < PROMPT.length ? <span className="inline-block h-[15px] w-[8px] translate-y-[2px] bg-[#16181d]" style={{ animation: "sj-blink 1s step-end infinite" }} /> : null}</p>
                        <div className="mt-3 flex flex-col gap-1.5">
                          {LINES.map((l) => el >= l.at ? (
                            <p key={l.t} className="flex items-center gap-2 text-[13.5px]" style={{ animation: "sj-pop .3s ease both" }}>
                              <span style={{ color: CODE }}>⏺</span><b className="font-semibold">{l.t}</b><span className="text-[#7b7c82]">{l.s}</span>
                            </p>
                          ) : null)}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {/* P2 caption */}
                  {p === 2 ? (
                    <div className="absolute flex items-center gap-4" style={{ left: 24, top: 672, width: 1080, animation: "sj-pop .4s ease both" }}>
                      <span className="text-[20px] font-medium text-[#16181d]">Same components, assembled into the next screens</span>
                      <span className="ml-auto text-[15px] text-[#7b7c82]" style={mono}>{SCREENS.filter((_, i) => i === 0 || el >= TILE_AT[i]).length} screens · 12 components</span>
                    </div>
                  ) : null}

                  {/* P3 iterate strip */}
                  {p === 3 ? (
                    <div className="absolute flex items-center gap-8 rounded-xl border border-black/[0.07] bg-white px-7 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.3)]" style={{ left: 24, top: 656, width: 1080, height: 120, animation: "sj-pop .4s ease both" }}>
                      <span className="flex items-center gap-3 rounded-full px-5 py-2.5 text-[16px] font-medium" style={{ background: `${CODE}14`, color: CODE, border: `1px solid ${CODE}40` }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "sj-spin 3s linear infinite" }} aria-hidden><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>
                        test · review · iterate
                      </span>
                      <span className="flex items-baseline gap-3">
                        <b className="text-[52px] font-medium leading-none tracking-[-0.02em] text-[#16181d]">{count >= 50 ? "50+" : count}</b>
                        <span className="text-[16px] text-[#55565d]">screens shipped</span>
                      </span>
                      <span className="ml-auto flex items-baseline gap-3">
                        <b className="text-[34px] font-medium leading-none text-[#16181d]">~90%</b>
                        <span className="text-[16px] text-[#55565d]">shared components</span>
                      </span>
                    </div>
                  ) : null}

                  {/* library panel */}
                  <div className="absolute flex flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_14px_40px_-20px_rgba(0,0,0,0.3)]" style={{ left: 1128, top: 24, width: 288, height: 752 }}>
                    <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-4">
                      <span className="text-[16px] font-semibold text-[#16181d]">Components</span>
                      <span className="text-[13px] text-[#7b7c82]" style={mono}>{FIG_COMPS.filter((_, i) => figShown(i)).length + CODE_COMPS.filter((_, i) => codeShown(i)).length}</span>
                    </div>
                    <div className="flex-1 overflow-hidden px-3 py-3">
                      <p className="px-2 pb-2 text-[11px] uppercase tracking-[0.14em]" style={{ ...mono, color: FIG }}>From Figma</p>
                      {FIG_COMPS.map((c, i) => figShown(i) ? (
                        <div key={c.name} className="flex items-center gap-3 rounded-lg px-2 py-[7px] text-[15px] text-[#16181d]" style={{ background: i === currentFig ? `${FIG}12` : "transparent", animation: "sj-pop .3s ease both", transition: "background .3s" }}>
                          <Diamond c={FIG} />{c.name}
                          {showUses ? <span className="ml-auto text-[12.5px] text-[#7b7c82]" style={{ ...mono, animation: "sj-pop .3s ease both" }}>×{c.uses}</span> : null}
                        </div>
                      ) : null)}
                      <p className="mt-4 px-2 pb-2 text-[11px] uppercase tracking-[0.14em]" style={{ ...mono, color: CODE, opacity: p >= 1 ? 1 : 0.35 }}>From codebase</p>
                      {CODE_COMPS.map((c, i) => codeShown(i) ? (
                        <div key={c.name} className="flex items-center gap-3 rounded-lg px-2 py-[7px] text-[15px] text-[#16181d]" style={{ animation: "sj-pop .3s ease both" }}>
                          <CodeIco c={CODE} />{c.name}
                          {showUses ? <span className="ml-auto text-[12.5px] text-[#7b7c82]" style={{ ...mono, animation: "sj-pop .3s ease both" }}>×{c.uses}</span> : null}
                        </div>
                      ) : null)}
                      {p < 1 ? <p className="px-2 text-[13px] text-[#a3a4a9]">side menu, nav bar, tables…</p> : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scrubber */}
        <div className="mx-auto mt-4 flex max-w-[520px] items-stretch gap-1.5">
          {PHASES.map((l, i) => (
            <button key={l} onClick={() => setSt({ p: i, el: 0 })} className="group flex flex-1 flex-col gap-1.5 rounded-lg px-1 py-1 text-left" aria-label={`Show ${l}`}>
              <span className="relative block h-[3px] overflow-hidden rounded-full bg-black/10">
                {i < p ? <span className="absolute inset-0 bg-[#16a34a]" /> : null}
                {i === p ? <span className="absolute inset-0 origin-left bg-[#16a34a]" style={{ transform: `scaleX(${el / DUR[p]})`, transition: `transform ${TICK}ms linear` }} /> : null}
              </span>
              <span className={`text-[11px] ${i === p ? "text-[#16181d]" : "text-[#9a9ba0] group-hover:text-[#55565d]"}`} style={mono}>{l}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
