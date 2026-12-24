"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrandLogo, type LogoName } from "./ProcessFlow";

const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;
const CW = 1440;
const CH = 800;
const INK = "#1c1c1c";
const LINE = "#cfcfcf";
const BAR = "#e3e3e3";

/* ── Collaborators ── */
type Who = "me" | "pm" | "cto";
const PEOPLE: Record<Who, { name: string; color: string }> = {
  me: { name: "Gayathri", color: "#16a34a" },
  pm: { name: "PM", color: "#7c3aed" },
  cto: { name: "CTO", color: "#ea580c" },
};

/* ── Timeline ──
   Each beat: one person comments on one section → only that section changes.
   Comments 1–5 are the real resolved comments from the Mesh FigJam board (lightly trimmed).
   Coordinates are in the 1440×800 canvas. */
type Pt = [number, number];
type Rect = { x: number; y: number; w: number; h: number; label: string };
type Beat = { who: Who; say: string; sel: Rect; pos: Record<Who, Pt> };
const OFF: Pt = [1640, 400];
const BEATS: Beat[] = [
  {
    who: "pm", say: "Region → city / geo location",
    sel: { x: 266, y: 322, w: 180, h: 356, label: "Region" },
    pos: { pm: [360, 440], me: [520, 150], cto: [1000, 640] },
  },
  {
    who: "cto", say: "Name the tiers — standard / economy / premier",
    sel: { x: 596, y: 322, w: 90, h: 356, label: "Tier" },
    pos: { cto: [640, 470], pm: [400, 600], me: [520, 150] },
  },
  {
    who: "cto", say: "Column to show size of supplier — small / mid / large",
    sel: { x: 686, y: 322, w: 240, h: 356, label: "Columns" },
    pos: { cto: [780, 380], pm: [400, 600], me: [520, 150] },
  },
  {
    who: "pm", say: "Stats can be the first row, more prominent — “of my pools”",
    sel: { x: 845, y: 92, w: 559, h: 100, label: "Stats" },
    pos: { pm: [1010, 150], cto: [760, 560], me: [520, 150] },
  },
  {
    who: "me", say: "3 tabs — available, subscriptions, published",
    sel: { x: 266, y: 212, w: 1140, h: 52, label: "Nav" },
    pos: { me: [1290, 240], pm: [980, 600], cto: [700, 620] },
  },
  {
    who: "me", say: "Cards — pools are easier to scan & compare",
    sel: { x: 266, y: 278, w: 1124, h: 522, label: "Pool list" },
    pos: { me: [700, 520], pm: [1100, 700], cto: [1180, 250] },
  },
];
const APPROVE: Record<Who, Pt> = { me: [1250, 120], pm: [940, 420], cto: [620, 600] };
const IDLE: Record<Who, Pt> = { me: [520, 150], pm: [1300, 250], cto: [700, 620] };
const GONE: Record<Who, Pt> = { me: OFF, pm: OFF, cto: OFF };

// phases: 0 draw · 1..6 beats · 7 approve · 8 loading · 9 final
const P_APPROVE = 7, P_LOAD = 8, P_FINAL = 9;
const DUR = [3200, 4000, 4000, 4200, 4400, 4200, 4600, 2600, 3800, 6500];
const SEL_AT = 1100;
const APPLY_AT = 2500;

const LOADS: { logo: LogoName; t: string; s: string }[] = [
  { logo: "git", t: "Loading the codebase", s: "existing components & tokens" },
  { logo: "figma", t: "Figma MCP", s: "main UI style · 2–3 hi-fi screens" },
  { logo: "atlassian", t: "Atlassian MCP", s: "PRD & tickets" },
  { logo: "claude", t: "Claude Code", s: "building the screen against real APIs" },
];

/* ── Wireframe primitives (canvas px) ── */
function B({ x, y, w, h, d = 0, className = "", style, children }: { x: number; y: number; w?: number; h?: number; d?: number; className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
  return (
    <div className={`wf-b absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ["--d" as string]: d, ...style }}>
      {children}
    </div>
  );
}
function ImgPh({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden rounded-md border ${className}`} style={{ borderColor: LINE }}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" stroke={LINE} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke={LINE} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
const Ico = ({ s = 16 }: { s?: number }) => <span className="inline-block shrink-0 rounded-[4px] border-[1.5px]" style={{ width: s, height: s, borderColor: "#8a8a8a" }} />;
const Toggle = () => (
  <span className="relative inline-block h-[18px] w-[34px] rounded-full border-[1.5px] align-middle" style={{ borderColor: INK }}>
    <span className="absolute left-[2px] top-[2px] h-[11px] w-[11px] rounded-full" style={{ background: INK }} />
  </span>
);
function Ring({ v }: { v: number }) {
  const c = 2 * Math.PI * 7;
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <circle cx="9" cy="9" r="7" fill="none" stroke={BAR} strokeWidth="2.5" />
      <circle cx="9" cy="9" r="7" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray={`${(v / 100) * c} ${c}`} transform="rotate(-90 9 9)" strokeLinecap="round" />
    </svg>
  );
}
const Flag = () => <span className="inline-block h-2.5 w-3.5 shrink-0 rounded-[2px] border" style={{ borderColor: "#999" }} />;

/* morph wrapper — animates in on mount; give it a new key to re-morph */
function M({ children, d = 0, className = "" }: { children: React.ReactNode; d?: number; className?: string }) {
  return <div className={`wf-m ${className}`} style={{ animationDelay: `${d}ms` }}>{children}</div>;
}

/* ── Data (from the FigJam wireframes / final screen) ── */
const ROWS = [
  { code: "us-east1", tn: "1", r: "Atlanta, US East", g: "RTX Pro 6000", t: "Standard", ratio: "1x", sec: "High", sz: "Large", u: 22, p: "$5" },
  { code: "us-west1", tn: "2", r: "New York, US East", g: "Nvidia Tesla 4", t: "Economy", ratio: "2x", sec: "High", sz: "Mid", u: 33, p: "$4" },
  { code: "us-east2", tn: "3", r: "San Diego, US West", g: "RTX Pro 6000", t: "Premium", ratio: "4x", sec: "Low", sz: "Small", u: 99, p: "$3" },
  { code: "us-east1", tn: "1", r: "York, UK", g: "Nvidia B300", t: "Premium", ratio: "1x", sec: "High", sz: "Mid", u: 20, p: "$10" },
  { code: "uk-east1", tn: "3", r: "Cambridge, UK", g: "Nvidia Tesla 4", t: "Economy", ratio: "3x", sec: "High", sz: "Large", u: 30, p: "$3" },
  { code: "uk-east2", tn: "2", r: "Dubai, UAE", g: "RTX Pro 6000", t: "Standard", ratio: "2x", sec: "High", sz: "Small", u: 99, p: "$5" },
];
const CARDS = [
  { n: "Nvidia B200", b: "Basic", l: "Atlanta, US East" },
  { n: "Nvidia H200", b: "Basic", l: "Atlanta, US East" },
  { n: "RTX Pro 6000", b: "General", l: "New York, US East" },
  { n: "Nvidia B200", b: "Basic", l: "Atlanta, US East" },
  { n: "Nvidia B200", b: "Basic", l: "Dubai" },
  { n: "RTX Pro 6000", b: "Premium", l: "Atlanta, US East" },
  { n: "Nvidia B200", b: "Basic", l: "Atlanta, US East" },
  { n: "Nvidia B200", b: "Basic", l: "Atlanta, US East" },
];

type UI = { region: "code" | "city"; tier: "num" | "name"; cols: "ratio" | "supplier"; stats: "v1" | "v2"; nav: "button" | "tabs"; list: "table" | "cards" };
const MORPH_COLS = new Set(["ratio", "sec", "size"]);

function Wireframe({ ui }: { ui: UI }) {
  const cols =
    ui.cols === "ratio"
      ? [
          { id: "region", h: "Region", w: 180 }, { id: "gpu", h: "GPU type", w: 150 }, { id: "tier", h: "Tier", w: 90 },
          { id: "ratio", h: "Sharing ratio", w: 130 }, { id: "sec", h: "Security", w: 110 },
          { id: "util", h: "Avg utilization", w: 180 }, { id: "price", h: "Price/hr", w: 110 }, { id: "act", h: "", w: 174 },
        ]
      : [
          { id: "region", h: "Region", w: 180 }, { id: "gpu", h: "GPU type", w: 170 }, { id: "tier", h: "Tier", w: 130 },
          { id: "size", h: "Supplier size", w: 170 },
          { id: "util", h: "Avg utilization", w: 200 }, { id: "price", h: "Price/hr", w: 110 }, { id: "act", h: "Subscribe?", w: 164 },
        ];
  const grid = { display: "grid", gridTemplateColumns: cols.map((c) => `${c.w}px`).join(" "), borderColor: LINE } as React.CSSProperties;

  const side: [string, number, number, boolean?][] = [
    ["My Organization", 175, 0], ["My Admin Panels", 223, 0], ["Wallet", 271, 0],
    ["My Pools", 360, 0], ["Marketplace", 412, 0], ["Available Pools", 464, 1, true], ["My Subscriptions", 512, 1], ["Published Pools", 560, 1],
    ["Settings", 649, 0], ["Updates", 697, 0], ["Logout", 745, 0],
  ];

  const cell = (id: string, row: (typeof ROWS)[number], ri: number) => {
    switch (id) {
      case "region": return ui.region === "code" ? <M key="rc" d={ri * 50} className="flex items-center gap-2"><Flag />{row.code}</M> : <M key="rn" d={ri * 50} className="flex items-center gap-2"><Flag />{row.r}</M>;
      case "gpu": return <span className="text-[#555]">{row.g}</span>;
      case "tier": return ui.tier === "num" ? <M key="tn" d={ri * 50}>{row.tn}</M> : <M key="tw" d={ri * 50}>{row.t}</M>;
      case "ratio": return <b className="font-semibold">{row.ratio}</b>;
      case "sec": return <span className="text-[11px] text-[#777]">{row.sec}</span>;
      case "size": return <span>{row.sz}</span>;
      case "util":
        return (
          <span className="flex items-center gap-2">
            <span className="h-[10px] flex-1 overflow-hidden rounded-full" style={{ background: BAR }}><span className="block h-full rounded-full" style={{ width: `${row.u}%`, background: row.u > 90 ? "#555" : "#a3a3a3" }} /></span>
            <span className="w-9 text-right text-[11.5px] font-medium">{row.u}%</span>
          </span>
        );
      case "price": return <span className="font-medium">{row.p}</span>;
      case "act":
        return <span className="inline-block rounded-[5px] px-3 py-1.5 text-[11.5px] font-medium text-white" style={{ background: INK }}>Subscribe now</span>;
    }
  };

  return (
    <div className="absolute inset-0 bg-white text-[13px]" style={{ color: INK }}>
      {/* sidebar */}
      <B x={0} y={0} w={250} h={CH} d={0} className="border-r" style={{ borderColor: LINE }} />
      <B x={40} y={40} d={1} className="flex items-center gap-2.5">
        <span className="grid grid-cols-3 gap-[3px]">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="h-[4px] w-[4px] rounded-full" style={{ background: INK }} />)}</span>
        <span className="leading-none"><b className="text-[17px] font-semibold tracking-[-0.01em]">hosted·ai</b><br /><span className="text-[8.5px] font-semibold tracking-[0.14em]">MY ACCOUNT</span></span>
      </B>
      {([["SECTIONS", 128], ["MESH MARKETPLACE", 313], ["GENERAL", 602]] as [string, number][]).map(([t, y], i) => (
        <B key={t} x={40} y={y} d={2 + i} className="text-[9.5px] tracking-[0.12em] text-[#9a9a9a]">{t}</B>
      ))}
      {side.map(([t, y, indent, on], i) => (
        <B key={t} x={24} y={y - 20} w={212} h={40} d={2 + i * 0.35} className={`flex items-center gap-3 rounded-lg px-4 ${on ? "bg-[#ececec]" : ""}`}>
          <span className="flex items-center gap-3" style={{ marginLeft: indent ? 22 : 0 }}><Ico /><span className={on ? "font-medium" : "text-[#555]"}>{t}</span></span>
          {t === "Wallet" ? <span className="ml-auto font-medium">$4,090</span> : null}
        </B>
      ))}

      {/* header */}
      <B x={250} y={0} w={CW - 250} h={72} d={1} className="border-b" style={{ borderColor: LINE }} />
      <B x={1196} y={25} d={2}><Ico s={22} /></B>
      <B x={1252} y={20} d={2} className="flex items-center gap-3">
        <span className="h-8 w-8 rounded-full border-[1.5px]" style={{ borderColor: INK }} />
        <span className="leading-tight"><span className="block text-[12.5px] font-medium">Christopher</span><span className="block text-[10.5px] text-[#888]">Sub-admin</span></span>
      </B>

      {/* banner + stats */}
      <B x={268} y={92} w={564} h={100} d={4} className="flex items-center gap-4 overflow-hidden rounded-md border-[1.5px] pl-7" style={{ borderColor: INK }}>
        <span className="h-9 w-9 rotate-45 rounded-md border-[1.5px]" style={{ borderColor: INK }} />
        <span><span className="block text-[19px] font-medium">RTX Pro 6000</span><span className="block text-[12px] text-[#666]">starting from $2.5 per hour</span></span>
        <div className="ml-auto h-full w-[250px] border-l" style={{ borderColor: LINE }}><ImgPh className="rounded-none border-0" /></div>
      </B>
      <B x={845} y={92} w={559} h={100} d={5}>
        {ui.stats === "v1" ? (
          <M key="st1" className="flex h-full items-center gap-6 rounded-md bg-[#ececec] px-7 text-[#555]">
            <span className="flex items-baseline gap-1.5"><b className="text-[16px] font-medium text-[#333]">3</b><span className="text-[11px]">active subscriptions</span></span>
            <span className="flex items-baseline gap-1.5"><b className="text-[16px] font-medium text-[#333]">82%</b><span className="text-[11px]">avg utilization</span></span>
            <span className="flex items-baseline gap-1.5"><b className="text-[16px] font-medium text-[#333]">$28,450</b><span className="text-[11px]">total spend</span></span>
          </M>
        ) : (
          <M key="st2" className="flex h-full items-center gap-12 rounded-md border-[1.5px] px-14" >
            <span className="flex items-center gap-3"><b className="text-[24px] font-medium">82%</b><span className="text-[12px] leading-tight text-[#666]">average utilization<br />of my pools</span></span>
            <span className="flex items-center gap-3"><b className="text-[24px] font-medium">$12,080</b><span className="text-[12px] leading-tight text-[#666]">total lifetime<br />spend</span></span>
          </M>
        )}
      </B>

      {/* nav row */}
      <B x={266} y={212} w={1140} h={52} d={6}>
        {ui.nav === "button" ? (
          <M key="nav-btn" className="flex h-full items-center justify-between px-2">
            <span className="text-[20px] font-medium">Available GPU pools</span>
            <span className="rounded-md px-4 py-2.5 text-[12.5px] font-medium text-white" style={{ background: INK }}>View My Subscriptions (3)</span>
          </M>
        ) : (
          <M key="nav-tabs" className="flex h-full items-center rounded-lg border px-2">
            {([["Available pools", "", true], ["My Subscriptions", "12"], ["Published Pools", "36"]] as [string, string, boolean?][]).map(([t, n, on]) => (
              <span key={t} className={`mr-3 flex items-center gap-2 rounded-md px-4 py-2 ${on ? "bg-[#ececec] font-medium" : "text-[#444]"}`}>
                <Ico s={14} />{t}{n ? <span className="rounded border px-1.5 text-[10.5px]" style={{ borderColor: LINE }}>{n}</span> : null}
              </span>
            ))}
            <span className="ml-auto flex items-center gap-2 rounded-md px-4 py-2 text-[12.5px] font-medium text-white" style={{ background: INK }}><span className="h-3 w-3 rounded-sm border border-white/70" />Manage my pools</span>
          </M>
        )}
      </B>

      {/* filters */}
      <B x={266} y={278} w={1140} h={32} d={7}>
        {ui.list === "table" ? (
          <M key="f-dd" className="flex h-full items-center gap-2">
            {["Region", "GPU name", "Sharing ratio / Tier", "Price/hr"].map((t) => (
              <span key={t} className="flex h-full w-[150px] items-center justify-between rounded-md border px-3 text-[12px] text-[#444]" style={{ borderColor: "#9a9a9a" }}>{t}<span className="text-[9px]">▾</span></span>
            ))}
            <span className="ml-1 h-3.5 w-3.5 rounded-full border-[1.5px]" style={{ borderColor: INK }} />
          </M>
        ) : (
          <div key="f-chips" className="flex h-full items-center gap-2">
            {["Fast & dedicated", "Performance", "Efficient"].map((t, i) => (
              <M key={t} d={i * 90} className="flex h-full items-center gap-2 rounded-md border px-3 text-[12px]"><span className="h-[6px] w-[6px] rounded-full" style={{ background: INK }} />{t}</M>
            ))}
            <M d={270} className="flex h-full items-center rounded-md border px-3 text-[12px]">Near Me</M>
            <M d={360} className="flex h-full w-[140px] items-center justify-between rounded-md border px-3 text-[12px] text-[#777]">All GPU Models<span className="text-[9px]">▾</span></M>
          </div>
        )}
      </B>

      {/* pool list */}
      <B x={266} y={322} w={1124} h={CH - 322} d={8} className="overflow-hidden">
        {ui.list === "table" ? (
          <div key="table" className="overflow-hidden rounded-lg border" style={{ borderColor: LINE }}>
            <div style={grid} className="h-[44px] items-center border-b bg-[#fafafa] text-[12px] font-medium">
              {cols.map((c) => MORPH_COLS.has(c.id) ? <M key={c.id} className="truncate px-4">{c.h}</M> : <div key={c.id} className="truncate px-4">{c.h}</div>)}
            </div>
            {ROWS.map((row, ri) => (
              <div key={ri} style={grid} className="h-[52px] items-center border-b text-[12.5px] last:border-b-0">
                {cols.map((c) => MORPH_COLS.has(c.id)
                  ? <M key={c.id} d={ri * 50} className="truncate px-4">{cell(c.id, row, ri)}</M>
                  : <div key={c.id} className="truncate px-4">{cell(c.id, row, ri)}</div>)}
              </div>
            ))}
          </div>
        ) : (
          <div key="cards" className="grid grid-cols-2 gap-x-[11px] gap-y-[10px]">
            {CARDS.map((c, i) => (
              <M key={i} d={i * 80} className="flex h-[140px] gap-4 rounded-lg border p-[14px]">
                <div className="h-full w-[115px] shrink-0"><ImgPh /></div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <span className="flex items-center gap-2"><b className="text-[16px] font-medium">{c.n}</b><span className="rounded-full border px-2 text-[9.5px]" style={{ borderColor: LINE }}>{c.b}</span></span>
                    <span className="rounded-[5px] px-2.5 py-1.5 text-[11.5px] font-medium text-white" style={{ background: INK }}>$3/hr</span>
                  </div>
                  <span className="mt-0.5 flex items-center gap-2 text-[11.5px] text-[#555]" style={mono}><Flag />{c.l}</span>
                  <span className="mt-3 flex items-center gap-2 text-[10.5px] tracking-[0.04em]" style={mono}><Ring v={40} />40% AVG UTILIZATION</span>
                  <span className="mt-auto flex items-center justify-between text-[10.5px]" style={mono}>
                    <span className="text-[#555]">Mid size Supplier, 99% uptime <b>More info ›</b></span>
                    <span className="flex items-center gap-2 font-semibold">Subscribe <Toggle /></span>
                  </span>
                </div>
              </M>
            ))}
          </div>
        )}
      </B>
    </div>
  );
}

/* ── Cursor (unscaled overlay) ── */
function CursorArrow({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden style={{ filter: "drop-shadow(0 1px 1.5px rgba(0,0,0,.25))" }}>
      <path d="M3 2.5 20.5 10l-7.6 2.2L9.6 20 3 2.5Z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function Cursor({ who, at, say, scale }: { who: Who; at: Pt; say?: string; scale: number }) {
  const p = PEOPLE[who];
  const hidden = at[0] > CW;
  const flip = at[0] > CW * 0.6;
  return (
    <div
      className="pointer-events-none absolute z-30"
      style={{
        left: Math.min(at[0], CW + 40) * scale, top: at[1] * scale, opacity: hidden ? 0 : 1,
        transition: "left 1.1s cubic-bezier(.65,0,.25,1), top 1.1s cubic-bezier(.65,0,.25,1), opacity .5s",
      }}
    >
      <CursorArrow color={p.color} />
      <div className={`absolute top-[16px] flex flex-col gap-1 ${flip ? "right-[10px] items-end" : "left-[12px] items-start"}`}>
        <span className="whitespace-nowrap rounded-[5px] px-1.5 py-[2px] text-[10.5px] font-semibold text-white shadow-sm" style={{ background: p.color }}>{p.name}</span>
        <span
          className="hidden w-max max-w-[240px] rounded-xl bg-white px-3 py-2 text-[12.5px] leading-[1.35] text-[#16181d] shadow-[0_8px_24px_-8px_rgba(0,0,0,.35)] sm:block"
          style={{
            border: `1.5px solid ${p.color}`,
            borderTopLeftRadius: flip ? 12 : 3, borderTopRightRadius: flip ? 3 : 12,
            opacity: say ? 1 : 0, transform: say ? "none" : "translateY(-4px) scale(.96)",
            transformOrigin: flip ? "top right" : "top left", transition: "opacity .35s ease, transform .35s ease",
          }}
        >
          {say ?? " "}
        </span>
      </div>
    </div>
  );
}

export default function WireframeJam() {
  const [p, setP] = useState(0);
  const [sel, setSel] = useState(false);
  const [applied, setApplied] = useState(false);
  const [load, setLoad] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(0.8);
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

  function go(n: number) {
    setSel(false);
    setApplied(false);
    setLoad(0);
    if (n === 0) setCycle((c) => c + 1);
    setP(n);
  }

  useEffect(() => {
    if (!inView) return;
    const ts: ReturnType<typeof setTimeout>[] = [];
    if (p >= 1 && p <= BEATS.length) {
      ts.push(setTimeout(() => setSel(true), SEL_AT));
      ts.push(setTimeout(() => setApplied(true), APPLY_AT));
    }
    if (p === P_APPROVE) ts.push(setTimeout(() => setSel(true), 900));
    if (p === P_LOAD) LOADS.forEach((_, i) => ts.push(setTimeout(() => setLoad(i + 1), 450 + i * 780)));
    ts.push(setTimeout(() => go((p + 1) % DUR.length), DUR[p]));
    return () => ts.forEach(clearTimeout);
  }, [p, inView]);

  const has = (b: number) => b < p || (b === p && applied);
  const ui: UI = {
    region: has(1) ? "city" : "code",
    tier: has(2) ? "name" : "num",
    cols: has(3) ? "supplier" : "ratio",
    stats: has(4) ? "v2" : "v1",
    nav: has(5) ? "tabs" : "button",
    list: has(6) ? "cards" : "table",
  };

  const beat = p >= 1 && p <= BEATS.length ? BEATS[p - 1] : null;
  const pos: Record<Who, Pt> = beat ? beat.pos : p === P_APPROVE ? APPROVE : p === 0 && inView ? IDLE : GONE;
  const sayFor = (w: Who) =>
    beat && sel && beat.who === w ? beat.say
      : p === P_APPROVE && sel ? ({ me: "Approved ✓ — to hi-fi", pm: "✓", cto: "Ship it" } as Record<Who, string>)[w]
      : undefined;

  const ver = p === 0 ? "V1" : p <= 4 ? "V2" : p <= P_APPROVE ? "V3" : "Final";
  const verTag = p === 0 ? "rough wireframe" : p <= P_APPROVE ? "iterating with PM & CTO" : p === P_LOAD ? "building…" : "hi-fi · shipped";
  const marks = [{ l: "V1", at: 0 }, { l: "V2", at: 1 }, { l: "V3", at: 5 }, { l: "Final", at: P_LOAD }];
  const activeMark = p >= P_LOAD ? 3 : p >= 5 ? 2 : p >= 1 ? 1 : 0;
  const isFinal = p === P_FINAL;

  return (
    <div ref={root} className="relative left-1/2 mt-6 w-[calc(100vw-var(--rail,0px))] -translate-x-1/2 px-3 sm:px-6 lg:px-10">
      <style>{`
        @keyframes wf-in { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
        @keyframes wf-morph { 0% { opacity: 0; filter: blur(6px); clip-path: inset(-10px 100% -10px -10px); } 100% { opacity: 1; filter: blur(0); clip-path: inset(-10px -10px -10px -10px); } }
        @keyframes wf-reveal { 0% { opacity: 0; filter: blur(14px) saturate(0); transform: scale(1.035); } 60% { opacity: 1; } 100% { opacity: 1; filter: blur(0) saturate(1); transform: scale(1); } }
        @keyframes wf-scan { from { left: -2%; opacity: 1; } 85% { opacity: 1; } to { left: 102%; opacity: 0; } }
        @keyframes wf-sel { from { opacity: 0; transform: scale(1.015); } to { opacity: 1; transform: scale(1); } }
        @keyframes wf-pop { from { opacity: 0; transform: translateY(8px) scale(.97); } to { opacity: 1; transform: none; } }
        @keyframes wf-spin { to { transform: rotate(360deg); } }
        @keyframes wf-seg { from { transform: scaleX(var(--from)); } to { transform: scaleX(var(--to)); } }
        .wf-drawing .wf-b { animation: wf-in .7s cubic-bezier(.65,0,.25,1) both; animation-delay: calc(var(--d) * 110ms); }
        .wf-m { animation: wf-morph .75s cubic-bezier(.65,0,.25,1) both; border-color: ${LINE}; }
        @media (prefers-reduced-motion: reduce) { .wf-b, .wf-m { animation: none !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1080px] md:w-[75%]">
        <div
          className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#f4f4f2] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]"
          style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        >
          {/* FigJam top bar */}
          <div className="flex items-center justify-between border-b border-black/[0.06] bg-white/90 px-3 py-2 backdrop-blur sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/mesh/icons/figjam-logo.png" alt="" className="h-4 w-auto" />
              <span className="truncate text-[12px] text-[#55565d]">Mesh — Playground <span className="text-[#b0b1b6]">/</span> <span className="text-[#16181d]">Available GPU pools</span></span>
            </div>
            <div className="flex items-center">
              {(["me", "pm", "cto"] as Who[]).map((w, i) => (
                <span key={w} className="flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-semibold text-white ring-2 ring-white" style={{ background: PEOPLE[w].color, marginLeft: i ? -6 : 0 }} title={PEOPLE[w].name}>
                  {w === "me" ? "G" : PEOPLE[w].name}
                </span>
              ))}
            </div>
          </div>

          <div className="px-3 pb-4 pt-3 sm:px-8 sm:pb-8 sm:pt-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-[#7b7c82]" style={mono}>
              <span>Available pools</span>
              <span key={ver} className="rounded px-1.5 py-[1px] text-white" style={{ background: ver === "Final" ? "#16a34a" : "#16181d", animation: "wf-pop .35s ease both" }}>{ver}</span>
              <span className="text-[#a3a4a9]">· {verTag}</span>
            </div>

            {/* stage */}
            <div ref={stage} className="relative w-full" style={{ height: CH * scale }}>
              <div className="absolute inset-0 overflow-hidden rounded-md bg-white shadow-[0_1px_0_rgba(0,0,0,0.06),0_14px_40px_-16px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.07]">
                {/* scaled 1440×800 canvas */}
                <div
                  key={cycle}
                  className="wf-drawing absolute left-0 top-0 origin-top-left"
                  style={{
                    width: CW, height: CH, transform: `scale(${scale})`,
                    filter: p === P_LOAD ? "blur(3px)" : "none", opacity: p === P_LOAD ? 0.45 : 1, transition: "filter .6s, opacity .6s",
                  }}
                >
                  {!isFinal ? <Wireframe ui={ui} /> : null}

                  {/* Figma-style selection */}
                  {beat && sel ? (
                    <div key={`sel-${p}`} className="pointer-events-none absolute z-10" style={{ left: beat.sel.x - 4, top: beat.sel.y - 4, width: beat.sel.w + 8, height: beat.sel.h + 8, border: `2px solid ${PEOPLE[beat.who].color}`, background: `${PEOPLE[beat.who].color}0d`, animation: "wf-sel .3s ease both" }}>
                      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b2], i) => (
                        <span key={i} className="absolute h-[9px] w-[9px] border-2 bg-white" style={{ borderColor: PEOPLE[beat.who].color, left: a ? "auto" : -5.5, right: a ? -5.5 : "auto", top: b2 ? "auto" : -5.5, bottom: b2 ? -5.5 : "auto" }} />
                      ))}
                      <span className="absolute -top-[26px] left-[-2px] rounded-t-[4px] px-2 py-[3px] text-[12px] font-medium text-white" style={{ background: PEOPLE[beat.who].color }}>{beat.sel.label}</span>
                    </div>
                  ) : null}

                </div>

                {/* final hi-fi — rendered unscaled at 3× so it stays sharp */}
                {isFinal ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/work/mesh/wireframes/hifi@3x.webp" alt="Available pools — final hi-fi screen" decoding="async" className="absolute inset-0 z-10 h-full w-full" style={{ animation: "wf-reveal 1.5s cubic-bezier(.2,.7,.2,1) both" }} />
                    <span className="pointer-events-none absolute inset-y-0 z-10 w-[3px]" style={{ background: "#22c55e", boxShadow: "0 0 30px 8px rgba(34,197,94,.45)", animation: "wf-scan 1.3s cubic-bezier(.65,0,.25,1) both" }} />
                  </>
                ) : null}
                {/* preload so the reveal is instant */}
                {p >= P_APPROVE && !isFinal ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/work/mesh/wireframes/hifi@3x.webp" alt="" aria-hidden className="pointer-events-none absolute h-px w-px opacity-0" />
                ) : null}

                {/* loading sequence */}
                {p === P_LOAD ? (
                  <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="w-[min(420px,86%)] rounded-2xl border border-black/[0.08] bg-white/95 p-4 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)] backdrop-blur sm:p-6" style={{ animation: "wf-pop .4s ease both" }}>
                      <p className="mb-3 text-[10.5px] uppercase tracking-[0.16em] text-[#16a34a] sm:mb-4" style={mono}>Wireframe → product</p>
                      <div className="flex flex-col gap-2 sm:gap-3">
                        {LOADS.map((l, i) => {
                          const done = load > i;
                          const active = load === i;
                          return (
                            <div key={l.t} className="flex items-center gap-3" style={{ opacity: load >= i ? 1 : 0.35, transition: "opacity .3s" }}>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-black/[0.07]"><BrandLogo name={l.logo} h={16} /></span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[13px] font-medium text-[#16181d]">{l.t}</span>
                                <span className="hidden truncate text-[11.5px] text-[#7b7c82] sm:block">{l.s}</span>
                              </span>
                              {done ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden style={{ animation: "wf-pop .25s ease both" }}><circle cx="12" cy="12" r="11" fill="#16a34a" /><path d="m7 12.5 3.2 3L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                              ) : active ? (
                                <span className="h-[16px] w-[16px] rounded-full border-2 border-[#16a34a]/25 border-t-[#16a34a]" style={{ animation: "wf-spin .7s linear infinite" }} />
                              ) : <span className="h-[16px] w-[16px]" />}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* cursors (unscaled so labels stay readable) */}
              <div className="pointer-events-none absolute inset-0">
                {(["cto", "pm", "me"] as Who[]).map((w) => <Cursor key={w} who={w} at={pos[w]} say={sayFor(w)} scale={scale} />)}
              </div>
            </div>
          </div>
        </div>

        {/* scrubber */}
        <p style={mono} className="mx-auto mt-4 max-w-[520px] px-1 text-[10px] uppercase tracking-[0.12em] text-[#a3a4a9]">Tap a version to jump →</p>
        <div className="mx-auto mt-1.5 flex max-w-[520px] items-stretch gap-1.5">
          {marks.map((m, i) => {
            const end = i < marks.length - 1 ? marks[i + 1].at : DUR.length;
            const total = DUR.slice(m.at, end).reduce((a, b) => a + b, 0);
            const elapsed = DUR.slice(m.at, Math.max(m.at, p)).reduce((a, b) => a + b, 0);
            return (
              <button key={m.l} onClick={() => go(m.at)} className="group flex flex-1 cursor-pointer flex-col gap-1.5 rounded-lg px-1 py-1.5 text-left transition-colors hover:bg-black/[0.05]" aria-label={`Show ${m.l}`}>
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-black/10">
                  {i < activeMark ? <span className="absolute inset-0 bg-[#16a34a]" /> : null}
                  {i === activeMark ? (
                    <span
                      key={`${p}-${inView}`}
                      className="absolute inset-0 origin-left bg-[#16a34a]"
                      style={{ transform: `scaleX(${elapsed / total})`, animation: inView ? `wf-seg ${DUR[p]}ms linear both` : undefined, ["--from" as string]: elapsed / total, ["--to" as string]: (elapsed + DUR[p]) / total }}
                    />
                  ) : null}
                </span>
                <span className={`text-[11px] ${i === activeMark ? "text-[#16181d]" : "text-[#9a9ba0] group-hover:text-[#55565d]"}`} style={mono}>{m.l}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
