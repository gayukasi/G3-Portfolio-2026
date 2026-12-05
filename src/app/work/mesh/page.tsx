import type { Metadata } from "next";
import { CaseFooter } from "../_components";
import SiteHeader from "../../SiteHeader";
import MeshSideNav from "./MeshSideNav";
import MeshGlobe from "./MeshGlobe";
import LazyVideo from "../../LazyVideo";
import ScrollRise from "./ScrollRise";
import MarketplaceShowcase from "./MarketplaceShowcase";
import ProcessFlow, { BrandLogo, type LogoName } from "./ProcessFlow";

const dm = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;
const inco = { fontFamily: "var(--font-inconsolata), monospace" } as React.CSSProperties;
const A = "/work/mesh";

export const metadata: Metadata = {
  title: "Mesh Marketplace — Gayathri Kasilingam",
  description: "Designing and shipping a two-sided B2B GPU marketplace from zero to revenue in 10 weeks.",
};

const META = [
  { k: "My role", v: "Sole Product Design · Frontend · QA · Research" },
  { k: "Team", v: "VP of Engineering, Product Manager, Reviewed by CTO" },
  { k: "Timeline", v: "Jan – Mar 2026", chip: "10 weeks" },
  { k: "Tools", v: "Figma MCP · FigJam · Claude Code · Git · Atlassian MCP", stack: true },
];

function ToolStack() {
  const tools: LogoName[] = ["figma", "figjam", "claude", "git", "atlassian"];
  return (
    <div className="mt-3 flex items-center">
      {tools.map((t, i) => (
        <span
          key={t}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          style={{ marginLeft: i === 0 ? 0 : -8, zIndex: 10 - i }}
        >
          <BrandLogo name={t} h={18} />
        </span>
      ))}
    </div>
  );
}

const LESSONS = [
  { n: "01", t: "System before detail", b: "Piece-by-piece prompting without the full picture of personas and flows made local solutions that clashed. Treat the first prompt like an architecture brief." },
  { n: "02", t: "Multi-persona is a systems problem", b: "The supplier / buyer split only surfaced once everything connected — it should have been a day-one constraint." },
  { n: "03", t: "Language precision matters", b: "“Inspiration” and “use as-is” mean different things to a model. Ask it what’s wrong with the prompt instead of retrying." },
  { n: "04", t: "Keeping up is a skill", b: "New capabilities dropped mid-project. Adapting your process in real time is now core design work." },
];

/* Line icons for the lessons (white stroke on a black tile) */
const LESSON_ICONS: Record<string, React.ReactNode> = {
  // system before detail → blueprint / layout
  "01": <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></>,
  // multi-persona → people
  "02": <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  // language precision → speech bubble with text
  "03": <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8" /><path d="M8 13h5" /></>,
  // keeping up → refresh / adapt
  "04": <><path d="M21 12a9 9 0 1 1-2.64-6.36" /><path d="M21 3v6h-6" /></>,
};

function MetaItem({ k, v, chip, stack }: { k: string; v: string; chip?: string; stack?: boolean }) {
  return (
    <div>
      <p style={mono} className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-black/50">{k}</p>
      <p style={grotesk} className="mt-2.5 text-[15px] font-medium leading-[1.5] text-[#16181d]">{v}</p>
      {chip ? (
        <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-black/70">
          {chip}
        </span>
      ) : null}
      {stack ? <ToolStack /> : null}
    </div>
  );
}

function PersonaCard({ role, desc, avatar, foot, items }: { role: string; desc: string; avatar: string; foot: string; items: { icon: string; label: string }[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-black/10 bg-[#f4f4f4] p-6 md:p-8">
      {/* who — quiet label */}
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={`${A}/icons/${avatar}`} alt="" className="h-12 w-12 shrink-0 object-contain" />
        <div>
          <p style={mono} className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">{role}</p>
          <p className="mt-0.5 text-[13px] leading-[1.45] text-[#6b6c73]">{desc}</p>
        </div>
      </div>
      {/* the pain — headline */}
      <p style={grotesk} className="mt-6 flex-1 text-[19px] font-medium leading-[1.35] tracking-[-0.01em] text-[#16181d] md:text-[21px]">{foot}</p>
      {/* why — supporting points */}
      <div className="mt-7 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
        {items.map((it) => (
          <div key={it.label} className="flex flex-col items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="flex h-10 w-10 items-end justify-start">
              <img loading="lazy" decoding="async" src={`${A}/icons/${it.icon}`} alt="" className={`max-h-10 max-w-10 object-contain object-left-bottom ${it.icon.endsWith(".svg") ? "h-11 w-11 -mb-1 -ml-1" : ""}`} />
            </span>
            <span className="text-[13px] leading-[1.45] text-[#3a3b42]">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatIcon({ name }: { name: string }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: "text-white", "aria-hidden": true };
  if (name === "signups")
    return (<svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></svg>);
  if (name === "day1")
    return (<svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></svg>);
  return (<svg {...p}><path d="M22 7 13.5 15.5l-5-5L2 17" /><path d="M16 7h6v6" /></svg>);
}

const CONSTRAINTS = [
  { icon: "3dicon-02", title: "10 weeks", t: "From concept to design, build and testing." },
  { icon: "3dicon-04", title: "A team of four", t: "Lead engineer, PM, CTO — and me as the only designer, owning the product experience end to end." },
  { icon: "3dicon-03", title: "AI-native, mid-flight", t: "Our first fully AI-native project. Figma MCP landed mid-project and reshaped how we worked." },
  { icon: "3dicon-05", title: "Many stakeholders", t: "Partnering with marketing, business and sales teams in parallel." },
]

const POOLS = [
  { gpu: "Nvidia H100", tier: "Premium", tc: "#209144", tbg: "#e2ffeb", price: "$2.40/hr", pbg: "#28b655", flag: "🇩🇪", loc: "Frankfurt, EU Central", vgpu: "12 vGPUs available", util: "72% AVG UTIL", img: `${A}/gpu_h200-sm.webp` },
  { gpu: "Nvidia B200", tier: "Basic", tc: "#426eff", tbg: "#e1e8ff", price: "$3.00/hr", pbg: "#426eff", flag: "🇺🇸", loc: "Dallas, US East", vgpu: "4 vGPUs available", util: "40% AVG UTIL", img: `${A}/b200-hero-sm.webp` },
  { gpu: "Nvidia B200", tier: "Standard", tc: "#e59402", tbg: "#fff6e6", price: "$1.10/hr", pbg: "#e59402", flag: "🇸🇬", loc: "Singapore, APAC", vgpu: "8 vGPUs available", util: "58% AVG UTIL", img: `${A}/gpu_rtx6000-sm.webp` },
];

const CAPS: [string, { ic: string; label: string }[]][] = [
  ["Buyers can", [
    { ic: "layers", label: "Subscribe to GPU pools — a wide range of GPU types & locations" },
    { ic: "tag", label: "Set your retail pricing and resell under your own brand" },
    { ic: "usage", label: "Pay the wholesale price only when customers consume GPU" },
  ]],
  ["Suppliers can", [
    { ic: "upload", label: "Publish GPU pools to Mesh, get paid for Mesh consumption" },
    { ic: "channel", label: "Keep selling direct — Mesh is an extra revenue channel, not exclusive" },
    { ic: "coins", label: "Monetize spare GPU capacity with zero effort" },
  ]],
];

function CapIcon({ k }: { k: string }) {
  const a = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const map: Record<string, React.ReactNode> = {
    layers: (<><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>),
    tag: (<><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>),
    usage: (<path d="M22 12h-4l-3 9L9 3l-3 9H2" />),
    upload: (<><path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24" /><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /></>),
    channel: (<><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></>),
    coins: (<><circle cx="12" cy="12" r="10" /><path d="M15.5 8.5h-5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4h-5" /><path d="M12 6.5v1.5m0 8v1.5" /></>),
  };
  return <svg {...a} aria-hidden>{map[k]}</svg>;
}

function Toggle() {
  return (
    <span className="relative inline-block h-[14px] w-[24px] rounded-full bg-[#28b655]">
      <span className="absolute right-[2px] top-[2px] h-[10px] w-[10px] rounded-full bg-white" />
    </span>
  );
}

function PoolCard({ p }: { p: (typeof POOLS)[number] }) {
  return (
    <div className="flex w-[300px] max-w-full items-center gap-3 rounded-xl border border-black/5 bg-white p-3 shadow-[1px_2px_12px_rgba(34,34,34,0.07)]" style={dm}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" decoding="async" src={p.img} alt="" className="h-[62px] w-[72px] shrink-0 rounded-md bg-[#f5f5f5] object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-[12px] font-medium text-[#222]">{p.gpu}</span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-medium" style={{ background: p.tbg, color: p.tc }}>
              <span className="h-1 w-1 rounded-full" style={{ background: p.tc }} />
              {p.tier}
            </span>
          </div>
          <span className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium text-white" style={{ background: p.pbg }}>{p.price}</span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-[10px] text-[#616161]"><span>{p.flag}</span>{p.loc}</div>
        <div className="mt-1 flex items-center gap-2 text-[9px] text-[#616161]">
          <span className="rounded-full bg-[#f5f5f5] px-1.5 py-0.5">{p.vgpu}</span>
          <span>{p.util}</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[9px] text-[#808080]">Tier-1 Supplier, 99.99% uptime</span>
          <span className="flex items-center gap-1 text-[10px] text-[#616161]">Subscribe <Toggle /></span>
        </div>
      </div>
    </div>
  );
}

export default function MeshCase() {
  return (
    <div className="accent-green min-h-screen bg-white text-[#16181d]">
      <SiteHeader light hideLogo />
      <MeshSideNav />

      {/* content column — offset right of the constant left rail at xl+ */}
      <div className="xl:pl-[288px]">

      {/* ── Hero — globe banner (full-bleed) ── */}
      <section id="top" className="mesh-hero w-full">
        <div className="relative flex flex-col-reverse overflow-hidden bg-white md:block">
          <MeshGlobe />
          <div className="relative z-10 flex items-start pb-8 pt-8 md:absolute md:inset-0 md:pb-0 md:pt-24">
            <div className="mx-auto flex w-full max-w-[1100px] px-5 md:px-8">
              <div className="max-w-[680px]">
                <h1 style={dm} className="text-[30px] font-medium leading-[1.12] tracking-[-0.01em] text-[#1a1a1a] md:text-[48px] md:leading-[1.08]">
                  Could idle GPUs become someone else’s cloud?{" "}
                  <span className="text-[#16a34a]">Designing a GPU marketplace</span> from zero to revenue in 10 weeks
                </h1>
                <p style={inco} className="mt-6 inline-flex items-center rounded-full border border-[#d7d7d7] bg-[rgba(34,34,34,0.06)] px-3 py-2 text-[11px] whitespace-nowrap text-[#333] md:px-4 md:text-[13.5px]">
                  0&nbsp;<span className="font-bold text-[#16a34a]">→</span>&nbsp;1 • B2B Marketplace, AI Infra • MCP driven built
                </p>
                <p style={dm} className="mt-5 max-w-[400px] text-[15px] leading-[1.6] text-[#444]">
                  GPU Marketplace built for CloudFest 2026, making revenue right away with 300+ signups.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Meta + hosted.ai ── */}
{/* glass cards rise over the globe on scroll (globe pool card visible at rest) */}
      <section className="relative z-20 w-full pb-8 pt-6 lg:-mt-[24px] lg:pb-[40px] lg:pt-0">
        <ScrollRise distance={80} range={320}>
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
          <div className="rounded-2xl border border-white/60 bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_30px_-10px_rgba(16,24,40,0.18)] backdrop-blur-xl backdrop-saturate-150 p-6">
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {META.map((m) => <MetaItem key={m.k} {...m} />)}
            </div>
          </div>
          <div className="flex flex-col rounded-2xl border border-white/60 bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_30px_-10px_rgba(16,24,40,0.18)] backdrop-blur-xl backdrop-saturate-150 p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={`${A}/hostedai-worldmap-sm.webp`} alt="hosted.ai global network" className="h-[150px] w-full rounded-lg object-cover mix-blend-multiply" />
            <p style={dm} className="mt-4 text-[12px] font-medium leading-[1.35] text-black">
              Hosted.ai software to turn GPUs into high-margin AI cloud infrastructure (5× ROI)
            </p>
            <p style={dm} className="mt-2 text-[10.5px] leading-[1.4] text-black/60">
              Hosted.ai’s GPU-as-a-service uses virtualization / orchestration on GPUs for cloud service providers to make the best profits.
            </p>
          </div>
        </div>
        </div>
        </ScrollRise>
      </section>

      {/* ── Marketplace intro video ── */}
      <section className="mx-auto max-w-[1180px] px-5 pt-6 md:px-8">
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <LazyVideo
          className="w-full rounded-xl border border-black/10 shadow-[0px_8px_30px_rgba(0,0,0,0.08)]"
          controls
          poster={`${A}/marketplace-intro-poster.webp`}
          style={{ aspectRatio: "1920 / 1132" }}
          sources={[
            [`${A}/marketplace-intro-1440.webm`, "video/webm"],
            [`${A}/marketplace-intro-1440.mp4`, "video/mp4"],
          ]}
        />
      </section>

      {/* ── CloudFest banner (full-bleed, dark) ── */}
      <section id="impact" className="relative mt-12 w-full overflow-hidden bg-black text-white">
        {/* keynote photo — bleeds off the right edge, fades into black */}
        <div className="relative h-[220px] w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[42%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${A}/cloudfest-keynote.webp`} loading="lazy" alt="CEO Ditlev Bredahl giving the keynote at CloudFest 2026" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:bg-gradient-to-r md:from-black md:via-black/10 md:to-transparent" />
          <p style={mono} className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.1em] text-white/55">CloudFest 2026 · Keynote by CEO Ditlev Bredahl</p>
        </div>

        <div className="relative mx-auto flex max-w-[1100px] items-center px-5 py-12 md:min-h-[454px] md:px-8 md:py-16">
          <div className="w-full md:max-w-[56%]">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={`${A}/cloudfest-logo.png`} alt="CloudFest" className="h-11 w-auto shrink-0 self-start sm:self-auto" style={{ filter: "brightness(0) invert(1)" }} />
              <p style={dm} className="max-w-[340px] text-[18px] font-medium leading-[1.4] text-white">
                Our V1 hit the floor at the prestigious CloudFest conference in Germany.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                { icon: "signups", n: "350+", l: "sign-ups from GPU suppliers & buyers worldwide" },
                { icon: "day1", n: "Day 1", l: "revenue — idea to shipped product in a few months" },
                { icon: "trend", n: "$100k+", l: "in volume since — a new income stream for hosted.ai" },
              ].map((s) => (
                <div key={s.n}>
                  <span className="flex h-6 items-center">
                    <StatIcon name={s.icon} />
                  </span>
                  <p style={grotesk} className="mt-3 text-[30px] font-medium leading-none text-white">{s.n}</p>
                  <p className="mt-2 max-w-[180px] text-[12.5px] leading-[1.45] text-white/60">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The Problem ── */}
      <section id="problem" className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[640px] text-center">
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">The Problem</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#16181d] md:text-[34px]">
            One side’s GPUs sat idle. The other couldn’t afford to buy in.
          </h2>
          <p style={grotesk} className="mt-5 text-[19px] font-medium leading-[1.4] text-[#16181d] md:text-[21px]">
            Both of them needed something <span className="font-pf italic text-[#16a34a]">trusted</span> connecting them.
          </p>
          <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.7] text-[#55565d]">
            Suppliers owned GPUs but sat around 30–40% idle, with no way to sell that spare capacity outside their own
            customers. Buyers wanted to offer GPU-as-a-service but couldn’t justify $5M+ in capex or wait 6–12 months to
            procure hardware.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <PersonaCard
            role="The Supplier"
            desc="Service providers that already own GPU infrastructure"
            avatar="image-37.webp"
            foot="Significant GPU inventory sits idle — generating no revenue despite high capital costs."
            items={[
              { icon: "downtrend.svg", label: "Low utilization — racks sit ~60% idle" },
              { icon: "image-39-trim.webp", label: "No way to monetize spare capacity" },
              { icon: "image-42-trim.webp", label: "Orchestration & billing overhead" },
            ]}
          />
          <PersonaCard
            role="The Buyer"
            desc="Cloud providers (usually CPU-first) wanting to offer GPUs"
            avatar="image-41.webp"
            foot="Lose revenue and customers to hyperscalers or specialized GPU providers."
            items={[
              { icon: "image-43-trim.webp", label: "High CapEx — $5M+ up front" },
              { icon: "image-46-trim.webp", label: "6–12 months to procure hardware" },
              { icon: "image-42-trim.webp", label: "Orchestration & billing overhead" },
            ]}
          />
        </div>
      </section>

      {/* ── The Challenges & Constraints ── */}
      <section id="constraints" className="bg-[#f7f7f7] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[680px] text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={`${A}/icons/challenges-target.webp`} alt="" aria-hidden className="mx-auto mb-4 h-[45px] w-[45px] object-contain" />
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">The challenges &amp; constraints</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#16181d] md:text-[34px]">
            Lean team, short deadline, quickly changing AI-native flows.
          </h2>
          <p className="mt-4 text-[13px] text-[#2f3037]">Did I mention we had just joined and were getting used to the industry &amp; project?</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-2 gap-4 md:grid-cols-4">
          {CONSTRAINTS.map((c, i) => (
            <div key={i} className="flex flex-col rounded-[14px] border border-[#e6e6e6] bg-white p-5 shadow-[0px_6px_16px_rgba(0,0,0,0.05)]">
              <div className="flex h-[120px] items-center justify-center" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={`${A}/icons/${c.icon}.webp`} alt="" className="h-[84px] w-[84px] object-contain" />
              </div>
              <h3 style={grotesk} className="mt-4 text-[17px] font-medium leading-[1.25] tracking-[-0.01em] text-[#16181d]">{c.title}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#55565d]">{c.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── The Process (light, grid) ── */}
      <section id="process" className="sect-light grid-paper-tight border-y border-black/5 bg-[#fafafa] py-20 md:py-28">
        <div className="mx-auto max-w-[640px] px-5 text-center md:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={`${A}/icons/process-gears.webp`} alt="" aria-hidden className="mx-auto mb-6 h-[112px] w-[112px] object-contain" />
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">A glimpse of the process</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#16181d] md:text-[34px]">
            An AI-native pipeline.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.7] text-[#55565d]">
            Where we were figuring out the definition of AI-native — a lot of experimentation and getting our hands dirty.
          </p>
        </div>
        <ProcessFlow />
      </section>

      {/* ── Marketplace showcase (full-bleed) ── */}
      <MarketplaceShowcase />

      {/* ── The Solution / Product ── */}
      <section id="solution" className="bg-[#f5f2f2] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[640px] text-center">
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">The Solution</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#16181d] md:text-[34px]">
            A B2B wholesale marketplace.
          </h2>
          <p className="mt-4 text-[15px] text-[#2f3037]">On-demand GPU compute for buyers, FIFO procurement for suppliers.</p>
          <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.7] text-[#55565d]">
            hosted.ai sits in the middle — central pricing, prepaid deposits, real-time metering, and weekly settlement.
            The same capacity serves a supplier’s own customers and Mesh buyers at once, first come, first served.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-[1100px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              {POOLS.map((p, i) => (
                <div key={i} style={{ marginLeft: i * 22 }}>
                  <PoolCard p={p} />
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#e1e1e1] bg-white p-6">
              {CAPS.map(([title, items]) => (
                <div key={title} className="mb-7 last:mb-0">
                  <p style={dm} className="text-[14.5px] font-medium text-black">{title}</p>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {items.map((it) => (
                      <div key={it.label} className="flex flex-col gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]">
                          <CapIcon k={it.ic} />
                        </span>
                        <span className="text-[11.5px] leading-[1.45] text-black/70">{it.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── What I learned ── */}
      <section id="lessons" className="sect-light grid-paper border-y border-black/5 bg-[#fafafa]">
       <div className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[640px] text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={`${A}/icons/lessons-bulb.webp`} alt="" aria-hidden className="mx-auto mb-4 h-[45px] w-[45px] object-contain" />
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">Lessons learnt</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] text-[#16181d] md:text-[34px]">My Key Takeaways/Learnings</h2>
        </div>
        {/* 3×2 grid: photo spans the left column (1×2), lessons fill the right 2×2 */}
        <div className="mx-auto mt-10 grid max-w-[1080px] grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-black/10 md:row-span-2 md:min-h-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${A}/robot-sticker.webp`}
              alt="“Off to my user journey” robot sticker on my desk mat"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
            />
          </div>
          {LESSONS.map((l) => (
            <div key={l.t} className="rounded-2xl border border-black/10 bg-white/90 p-6 shadow-[0_6px_16px_rgba(0,0,0,0.04)] backdrop-blur-[2px]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16181d] text-white" aria-hidden>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {LESSON_ICONS[l.n]}
                </svg>
              </span>
              <h3 style={grotesk} className="mt-3 text-[20px] font-medium text-[#16181d]">{l.t}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#55565d]">{l.b}</p>
            </div>
          ))}
        </div>
       </div>
      </section>

      {/* ── Work with me (dark, photo bleeding in from the right like the CloudFest banner) ── */}
      <section id="contact" className="relative w-full overflow-hidden bg-[#0e0e10] text-white">
        <div className="relative h-[260px] w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[44%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/about-photo.webp"
            alt="Gayathri working at her laptop"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-[#0e0e10]/20 to-transparent md:bg-gradient-to-r md:from-[#0e0e10] md:via-[#0e0e10]/30 md:to-transparent" />
        </div>

        <div className="relative mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
          <div className="w-full md:max-w-[58%]">
            <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4ade80]">Work with me</p>
            <h2 style={grotesk} className="mt-4 text-[30px] font-medium leading-[1.15] text-white md:text-[42px]">
              Have a <span className="mr-[0.3em] text-[#4ade80]">0→1</span>idea? Let&rsquo;s get it{" "}
              <span className="font-pf font-medium italic tracking-[-0.02em]">live.</span>
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-white/65">
              I take products from a fuzzy brief to real users: research, design, frontend and QA in one tight loop.
              Fast to ship, with no shortcuts on quality.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  t: <>Ship in <span className="font-pf font-medium italic">weeks</span></>,
                  b: "Mesh went from a blank page to paying customers in 10 weeks.",
                  icon: <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />,
                },
                {
                  t: <>Quality <span className="font-pf font-medium italic">built in</span></>,
                  b: "One owner from research to QA, so nothing gets lost in handoff.",
                  icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
                },
                {
                  t: <><span className="font-pf font-medium italic">Live,</span> not just Figma</>,
                  b: "AI-assisted workflows turn designs into production code, fast.",
                  icon: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
                },
              ].map((s, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4ade80]/10 text-[#4ade80]">
                    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {s.icon}
                    </svg>
                  </span>
                  <h3 style={grotesk} className="mt-4 text-[17px] font-medium text-white">{s.t}</h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-white/60">{s.b}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="mailto:gayathrikasilingam@gmail.com"
                className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0e0e10] transition-colors hover:bg-[#4ade80]"
              >
                Let&rsquo;s build together →
              </a>
              <a
                href="https://www.linkedin.com/in/gayathrikasilingam/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
      </div>

      <CaseFooter
        next={{
          href: "/work/target",
          kicker: "TARGET RETAIL · Growth Design",
          title: "Could a few user-generated content photos boost trust, clicks, and revenue?",
        }}
      />
    </div>
  );
}
