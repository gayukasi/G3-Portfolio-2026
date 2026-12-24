import type { Metadata } from "next";
import NextCase from "../NextCase";
import Link from "next/link";
import SiteHeader from "../../SiteHeader";
import MeshSideNav from "./MeshSideNav";
import MeshGlobe from "./MeshGlobe";
import LazyVideo from "../../LazyVideo";
import ScrollRise from "./ScrollRise";
import MarketplaceShowcase from "./MarketplaceShowcase";
import ProcessFlow from "./ProcessFlow";
import ToolStack from "./ToolStack";
import HostingerLogo from "./HostingerLogo";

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
  { k: "Timeline", v: "Jan – Mar 2026", chip: "10 weeks", customer: true },
  { k: "Tools", v: "Figma MCP · FigJam · Claude Code · Git · Atlassian MCP", stack: true },
];

const LESSONS = [
  { n: "01", t: "I prompted in pieces, and the pieces clashed", b: "Without the full picture of personas and flows, every local fix fought the next one. Now the first prompt is an architecture brief." },
  { n: "02", t: "Two sides should have been a day-one constraint", b: "The supplier / buyer split only surfaced once everything connected. It's a systems problem, not a screen problem." },
  { n: "03", t: "The model took my words literally", b: "“Inspiration” and “use as-is” mean different things to a model. Asking what's wrong with the prompt beat retrying it." },
  { n: "04", t: "The tools changed mid-project, so I did too", b: "Figma MCP landed halfway through. Adapting my process in real time became core design work." },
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

function HostingerLink({ h, className = "" }: { h: number; className?: string }) {
  return (
    <a
      href="https://www.hostinger.com/in/gpu-hosting"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hostinger GPU hosting (opens in a new tab)"
      className={`group/host inline-flex items-center gap-2 ${className}`}
    >
      <HostingerLogo h={h} />
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 transition-[opacity,transform] duration-150 group-hover/host:-translate-y-0.5 group-hover/host:translate-x-0.5 group-hover/host:opacity-100">
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </a>
  );
}

function MetaItem({ k, v, chip, stack, customer }: { k: string; v: string; chip?: string; stack?: boolean; customer?: boolean }) {
  return (
    <div>
      <p style={mono} className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-black/50">{k}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <p style={grotesk} className="text-[15px] font-medium leading-[1.5] text-[#16181d]">{v}</p>
        {chip ? (
          <span style={grotesk} className="inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 bg-black/[0.04] px-2.5 text-[12.5px] font-medium leading-none text-black/70">
            <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {chip}
          </span>
        ) : null}
      </div>
      {customer ? (
        <div className="mt-6 sm:mt-10">
          <p style={mono} className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-black/50">Notable customer</p>
          <HostingerLink h={28} className="mt-3 text-[#16181d]" />
        </div>
      ) : null}
      {stack ? <ToolStack tools={["figma", "figjam", "claude", "git", "atlassian"]} className="mt-3" /> : null}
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
          <p style={grotesk} className="text-[18px] font-semibold leading-none tracking-[-0.01em] text-[#16181d] md:text-[20px]">{role}</p>
          <p className="mt-1 text-[13px] leading-[1.45] text-[#6b6c73]">{desc}</p>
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
            <span className="text-[13px] leading-[1.45] text-[#3a3b42] [text-wrap:balance]">{it.label}</span>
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
  { icon: "3dicon-04", title: "A team of four", t: "VP of Engineering, PM, CTO — and me as the only designer, owning the product experience end to end." },
  { icon: "3dicon-03", title: "AI-native, mid-flight", t: "Our first fully AI-native project. Figma MCP landed mid-project and reshaped how we worked." },
  { icon: "3dicon-05", title: "Many stakeholders", t: "Partnering with marketing, business and sales teams in parallel." },
]

export default function MeshCase() {
  return (
    <div className="accent-green min-h-screen bg-white text-[#16181d]">
      <SiteHeader light hideLogo />
      <MeshSideNav />

      {/* content column — offset right of the constant left rail at xl+ */}
      <div className="rail-pad overflow-x-clip">

      {/* ── Hero — globe banner (full-bleed) ── */}
      <section id="top" className="mesh-hero w-full">
        <div className="relative flex flex-col-reverse overflow-hidden bg-white md:block">
          <MeshGlobe />
          <div className="relative z-10 flex items-start pb-8 pt-8 md:absolute md:inset-0 md:pb-0 md:pt-24">
            <div className="mx-auto flex w-full max-w-[1100px] px-5 md:px-8">
              <div className="max-w-[500px] lg:max-w-[560px]">
                <h1 style={dm} className="text-[19px] font-medium leading-[1.15] tracking-[-0.01em] text-[#1a1a1a] md:text-[32px] md:leading-[1.1] lg:text-[35px]">
                  Could idle GPUs become someone else’s cloud?{" "}
                  <span className="text-[#16a34a]">Designing a GPU marketplace</span> from zero to revenue in 10 weeks
                </h1>
                <p style={inco} className="mt-6 inline-flex items-center rounded-full border border-[#d7d7d7] bg-[rgba(34,34,34,0.06)] px-3 py-2 text-[11px] whitespace-nowrap text-[#333] md:px-4 md:text-[13.5px]">
                  0&nbsp;<span className="font-bold text-[#16a34a]">→</span>&nbsp;1 • B2B Marketplace, AI Infra • MCP-driven build
                </p>
                <p style={dm} className="mt-5 max-w-[400px] text-[15px] leading-[1.6] text-[#444]">
                  I was the only designer on a team of four. Ten weeks later, V1 was live at CloudFest 2026 and earning from day one.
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
          <a
            href="https://hosted.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-white/60 bg-white/20 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_30px_-10px_rgba(16,24,40,0.18)] backdrop-blur-xl backdrop-saturate-150 transition duration-200 hover:-translate-y-0.5 hover:border-white/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-12px_rgba(16,24,40,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a]/50"
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={`${A}/hostedai-worldmap-sm.webp`} alt="hosted.ai global network" className="h-[150px] w-full rounded-lg object-cover mix-blend-multiply" />
              <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-full bg-[#0e0e10] px-[25px] py-[13px] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/hostedai-logo-white.svg?v=2" alt="hosted.ai" className="h-[25px] w-auto" />
              </span>
            </div>
            <p style={dm} className="mt-4 text-[12px] font-medium leading-[1.35] text-black">
              Hosted.ai software to turn GPUs into high-margin AI cloud infrastructure (5× ROI)
            </p>
            <p style={dm} className="mt-2 text-[10.5px] leading-[1.4] text-black/60">
              Hosted.ai’s GPU-as-a-service uses virtualization / orchestration on GPUs for cloud service providers to make the best profits.
            </p>
            <span style={mono} className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#16a34a] opacity-70 transition-opacity group-hover:opacity-100">
              Visit hosted.ai
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
            </span>
          </a>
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
          poster={`${A}/marketplace-hero-poster.webp`}
          style={{ aspectRatio: "1920 / 1132" }}
          sources={[
            [`${A}/marketplace-hero.webm`, "video/webm"],
            [`${A}/marketplace-hero.mp4`, "video/mp4"],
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
                Ten weeks in, V1 was live on the floor at CloudFest in Germany.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                { icon: "signups", n: "350+", l: "sign-ups from GPU suppliers & buyers worldwide" },
                { icon: "day1", n: "Day 1", l: "revenue — idea to shipped product in a few months" },
                { icon: "trend", n: "$100k+", l: "in volume in the past quarter alone — a new income stream for hosted.ai" },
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
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-10">
              <p style={mono} className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/50">Notable customer</p>
              <HostingerLink h={28} className="text-white" />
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
              { icon: "downtrend.svg", label: "Low utilization — racks sit 30–40% idle" },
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
            Four people, ten weeks, and a way of working that was still being invented.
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
            We figured out “AI-native” by doing it.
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
            Put hosted.ai in the middle, and both sides get what they were missing.
          </h2>
          <p className="mt-4 text-[15px] text-[#2f3037]">A B2B wholesale marketplace: on-demand GPU compute for buyers, FIFO procurement for suppliers.</p>
          <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.7] text-[#55565d]">
            hosted.ai sits in the middle — central pricing, prepaid deposits, real-time metering, and weekly settlement.
            The same capacity serves a supplier’s own customers and Mesh buyers at once, first come, first served.
          </p>
        </div>

        {/* for buyers — lead-in to the walkthrough */}
        <div className="mx-auto mt-14 max-w-[1100px]">
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">For buyers</p>
          <h3 style={grotesk} className="mt-3 max-w-[620px] text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[24px]">
            On-demand GPU, instead of $5M+ in capex and a 6–12 month wait.
          </h3>
        </div>
        {/* live marketplace walkthrough — the browse / procurement view */}
        <div className="mx-auto mt-6 max-w-[1100px]">
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <LazyVideo
            className="w-full rounded-xl border border-black/10 shadow-[0px_8px_30px_rgba(0,0,0,0.08)]"
            controls
            poster={`${A}/marketplace-list-poster.webp`}
            style={{ aspectRatio: "1920 / 1132" }}
            sources={[
              [`${A}/marketplace-list.webm`, "video/webm"],
              [`${A}/marketplace-list.mp4`, "video/mp4"],
            ]}
          />
        </div>

        {/* for suppliers — the other half of the marketplace (text-only until a supplier-side clip exists) */}
        <div className="mx-auto mt-16 max-w-[1100px]">
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">For suppliers</p>
          <h3 style={grotesk} className="mt-3 max-w-[620px] text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[24px]">
            Idle racks start earning, without giving up their own customers.
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                t: "Publish a pool",
                b: "List spare GPU capacity on Mesh and get paid when buyers consume it.",
                icon: <><path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24" /><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /></>,
              },
              {
                t: "Keep selling direct",
                b: "Mesh is an extra revenue channel, not an exclusive one. The same capacity serves both, first come, first served.",
                icon: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></>,
              },
              {
                t: "Settled weekly",
                b: "Central pricing and real-time metering, with payouts settled every week.",
                icon: <><circle cx="12" cy="12" r="10" /><path d="M15.5 8.5h-5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4h-5" /><path d="M12 6.5v1.5m0 8v1.5" /></>,
              },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-black/[0.09] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_14px_34px_-10px_rgba(16,24,40,0.18)]">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
                </span>
                <h4 style={grotesk} className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[19px]">{s.t}</h4>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#55565d]">{s.b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── product-detail trailer: tiers · supplier trust · grace period ── */}
        <div className="mx-auto mt-16 max-w-[1100px]">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* LEFT — tiers (tall card: animation fills top, copy below) */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.09] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05),0_14px_34px_-10px_rgba(16,24,40,0.18)]">
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <LazyVideo
                className="block w-full"
                poster={`${A}/tier-modal-poster.webp`}
                style={{ aspectRatio: "920 / 636" }}
                sources={[
                  [`${A}/tier-modal.webm`, "video/webm"],
                  [`${A}/tier-modal.mp4`, "video/mp4"],
                ]}
              />
              <div className="flex flex-1 flex-col justify-center border-t border-black/[0.06] p-6 md:p-7">
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z" /><path d="m3 12 9 4.5L21 12" /><path d="m3 17 9 4.5L21 17" /></svg>
                </span>
                <h4 style={grotesk} className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[19px]">
                  “Tier 1, 2, 3” told buyers nothing. Premium, Standard and Agile do.
                </h4>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#55565d]">
                  Premium, Standard, and Agile each name the sharing ratio and what the tier optimizes for — security, balance, or
                  raw performance — so the price-vs-performance trade-off is clear before anyone commits.
                </p>
              </div>
            </div>

            {/* RIGHT — supplier trust + grace period (animation beside copy) */}
            <div className="flex flex-col gap-5">
              {/* supplier transparency */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-black/[0.09] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05),0_14px_34px_-10px_rgba(16,24,40,0.18)] sm:flex-row">
                <div className="flex w-full items-center justify-center overflow-hidden sm:w-[65%]" style={{ background: "linear-gradient(#eef1f7, #e9edf2)" }}>
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                  <LazyVideo
                    className="block h-auto w-full"
                    poster={`${A}/supplier-hover-poster.webp`}
                    style={{ aspectRatio: "660 / 360", transform: "scale(1.6)", transformOrigin: "60% 22%" }}
                    sources={[
                      [`${A}/supplier-hover.webm`, "video/webm"],
                      [`${A}/supplier-hover.mp4`, "video/mp4"],
                    ]}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
                  </span>
                  <h4 style={grotesk} className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[19px]">
                    Buyers’ biggest fear: is this supplier trustworthy?
                  </h4>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#55565d]">
                    So every pool shows verified identity, SLA-backed uptime, and 24/7 monitoring, enough to make an informed
                    choice at a vital moment.
                  </p>
                </div>
              </div>

              {/* grace period / edge cases */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-black/[0.09] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05),0_14px_34px_-10px_rgba(16,24,40,0.18)] sm:flex-row">
                <div className="flex w-full items-center justify-center overflow-hidden p-5 sm:w-[65%] md:p-6" style={{ background: "linear-gradient(#eef1f7, #e9edf2)" }}>
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                  <LazyVideo
                    className="block h-auto w-full rounded-lg bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)]"
                    poster={`${A}/expiring-soon-poster.webp`}
                    style={{ aspectRatio: "1600 / 710" }}
                    sources={[
                      [`${A}/expiring-soon.webm`, "video/webm"],
                      [`${A}/expiring-soon.mp4`, "video/mp4"],
                    ]}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  </span>
                  <h4 style={grotesk} className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[19px]">
                    What happens when a supplier pulls a pool?
                  </h4>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#55565d]">
                    Nothing breaks overnight. A 14-day countdown gives buyers time to move their workloads, without blocking the
                    supplier.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* short-trailer note */}
          <div className="mt-9 flex justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#16a34a]/25 bg-[#16a34a]/[0.06] px-5 py-2.5 text-center text-[13.5px] font-medium leading-snug text-[#15803d]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden><path d="m6 4 14 8-14 8V4Z" /></svg>
              A short trailer — I’d love to walk through the full details live in a portfolio presentation.
            </span>
          </div>
        </div>
      </section>

      {/* ── What I learned (centered header, same pattern as the other sections) ── */}
      <section id="lessons" className="border-t border-black/5 bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[640px] text-center">
          <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#16a34a]">Learnings</p>
          <h2 style={grotesk} className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#16181d] md:text-[34px]">
            Things I learned along the way.
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-[760px] divide-y divide-black/10">
          {LESSONS.map((l) => (
            <div key={l.t} className="py-7 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#16a34a]" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {LESSON_ICONS[l.n]}
                  </svg>
                </span>
                <h3 style={grotesk} className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16181d] md:text-[19px]">{l.t}</h3>
              </div>
              <p className="mt-2.5 pl-12 text-[14px] leading-[1.6] text-[#55565d]">{l.b}</p>
            </div>
          ))}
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
            <p style={mono} className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-white/50">Work with me</p>
            <h2 style={grotesk} className="mt-4 text-[20px] font-medium leading-[1.3] text-white">
              Have a <span className="mr-[0.3em]">0→1</span> idea? Let&rsquo;s build it together.
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-white/65">
              I take products from a fuzzy brief to real users: research, design, frontend and QA in one tight loop.
              Fast to ship, with no shortcuts on quality.
            </p>

            <div className="mt-10 max-w-[560px] divide-y divide-white/10">
              {[
                {
                  t: <>Ship in weeks</>,
                  b: "Mesh went from a blank page to paying customers in 10 weeks.",
                  icon: <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />,
                },
                {
                  t: <>Quality built in</>,
                  b: "One owner from research to QA, so nothing gets lost in handoff.",
                  icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
                },
                {
                  t: <>Live, not just Figma</>,
                  b: "AI-assisted workflows turn designs into production code, fast.",
                  icon: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
                },
              ].map((s, i) => (
                <div key={i} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 text-white" aria-hidden>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {s.icon}
                      </svg>
                    </span>
                    <h3 style={grotesk} className="text-[19px] font-medium text-white">{s.t}</h3>
                  </div>
                  <p className="mt-2 pl-8 text-[14px] leading-[1.6] text-white/60">{s.b}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="mailto:gayathrikasilingam@gmail.com"
                className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0e0e10] transition-colors hover:bg-white/90"
              >
                Let&rsquo;s talk →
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

      <NextCase to="packet" />

      {/* just a way back home */}
      <footer className="border-t border-white/10 bg-[#0e0e10] py-10">
        <div className="mx-auto flex max-w-[1100px] justify-center px-5 md:px-8">
          <Link
            href="/"
            aria-label="Back to home"
            title="Back to home"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0e0e10]"
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
          </Link>
        </div>
      </footer>
      </div>
    </div>
  );
}
