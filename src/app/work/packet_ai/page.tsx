import type { Metadata } from "next";
import NextCase from "../NextCase";
import type { CSSProperties, ReactNode } from "react";
import SiteHeader from "../../SiteHeader";
import ComputeEvolution from "./ComputeEvolution";
import DeployNuances from "./DeployNuances";
import ResearchBento from "./ResearchBento";
import { COMPETITORS } from "../../competitors";
import ContextFlow from "./ContextFlow";
import PacketBadges from "./PacketBadges";
import DataModelFlow from "./DataModelFlow";
import LazyVideo from "../../LazyVideo";
import { Section, Wide, H2, CaseFooter } from "../_components";
import { BrandLogo } from "../mesh/ProcessFlow";
import PacketSideNav from "./PacketSideNav";

/* Small black Vercel triangle, used in the tool stack and the feedback note. */
/* Teams the live prototype was shared with — lucide-style glyphs. */
const TEAMS = [
  { t: "Founders", icon: <><path d="M2 18h20" /><path d="m3 18 2-11 4.5 5L12 5l2.5 7L19 7l2 11" /></> },
  { t: "Marketing", icon: <><path d="m3 11 15-6v14L3 13z" /><path d="M7 13v5a2 2 0 0 0 4 0v-3.5" /></> },
  { t: "Sales", icon: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></> },
  { t: "QA", icon: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></> },
  { t: "Support", icon: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></> },
];

function VercelMark({ size = 13, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 22" fill={color} aria-hidden>
      <path d="M12 1 23 21H1z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Packet.ai — Token Factory — Gayathri Kasilingam",
  description:
    "Redesigning packet.ai (a hosted.ai project): single-click GPU deploy, and taming messy admin data into a self-serve inference product.",
};

const dm = { fontFamily: "var(--font-instrument-sans), sans-serif" } as CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as CSSProperties;
const PURPLE: CSSProperties = { ["--accent" as string]: "#6b5cf0" } as CSSProperties;

/* Overview cards — lightish grey gradient with a fine grain. */
const GREY_CARD: CSSProperties = { background: "linear-gradient(155deg, #2c2c33 0%, #1d1d23 55%, #17171c 100%)" };
const GRAIN: CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
};

const ROLES = ["Research", "Design", "Branding", "Front end", "Consumer products"];

/* Section 01 — each gap the old deploy flow left open, paired with what I rebuilt. */

/* Subtext under each section title — bigger and airier than the shared Lead. */
function Sub({ children }: { children: ReactNode }) {
  return (
    <p className="cs-soft text-pretty mt-5 text-[14px] font-normal leading-[1.7] md:mt-6 md:text-[15.5px]">{children}</p>
  );
}

/* Business-decision card — icon + title + text, with an optional product screenshot on top. */
function BizCard({
  title,
  why,
  icon,
  img,
  alt,
}: {
  title: string;
  why: string;
  icon: ReactNode;
  img?: string;
  alt?: string;
}) {
  return (
    <div className="cs-card cs-border flex flex-col overflow-hidden rounded-2xl border">
      {img ? (
        <div className="cs-border border-b bg-[#e9ebf0] p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt={alt} loading="lazy" decoding="async" className="h-auto w-full rounded-lg" />
        </div>
      ) : null}
      <div className="flex flex-col gap-3 p-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6b5cf0]/10">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b5cf0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {icon}
          </svg>
        </span>
        <p className="cs-fg text-[16px] font-semibold leading-tight" style={dm}>{title}</p>
        <p className="cs-muted text-[14px] leading-[1.6]">{why}</p>
      </div>
    </div>
  );
}

/* Looping, scroll-triggered recording with a caption — consistent with the case kit. */
function Vid({ src, caption, overlay }: { src: string; caption: string; overlay?: { label: string; items: string[] } }) {
  return (
    <figure className="my-12 md:-mx-[10%] md:w-[120%]">
      <div className="cs-border relative overflow-hidden rounded-2xl border bg-black">
        {overlay ? (
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl bg-black/70 px-3.5 py-2 text-[12px] leading-[1.4] text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur-md md:left-4 md:top-4 md:text-[13px]" style={dm}>
            <span className={`rounded-md px-1.5 py-[1px] text-[10.5px] font-semibold uppercase tracking-[0.08em] ${/after/i.test(overlay.label) ? "bg-[#22c55e]/90" : "bg-[#e5484d]/90"}`} style={mono}>{overlay.label}</span>
            {overlay.items.map((t, i) => (
              <span key={t} className="flex items-center gap-2.5">
                {i > 0 ? <span className="text-white/30" aria-hidden>|</span> : null}
                {t}
              </span>
            ))}
          </div>
        ) : null}
        <LazyVideo
          sources={[[src, "video/mp4"]]}
          controls
          className="h-auto w-full"
          aria-label={caption}
        />
      </div>
      <figcaption className="mono cs-dim mt-3 text-center text-[12px]" style={mono}>
        {caption}
      </figcaption>
    </figure>
  );
}

/* Tight, numbered takeaway list — max five, skim-first. */
/* Clean section marker — number + sentence-case label. No tiny-caps overline. */
function SectionTag({ n, label }: { n?: string; label: string }) {
  return (
    <div className="mb-5 flex items-center gap-2.5" style={dm}>
      {n ? (
        <span className="cs-accent text-[15px] font-semibold">{n}</span>
      ) : (
        <span className="cs-accent h-1.5 w-1.5 rounded-full bg-current" />
      )}
      <span className="cs-muted text-[15px] font-medium">{label}</span>
    </div>
  );
}

/* Divided icon list — icon tile + title + supporting line, separated by hairlines. */
function IconList({ items }: { items: { t: string; d: string; icon: ReactNode }[] }) {
  return (
    <div className="flex flex-col">
      {items.map((it, i) => (
        <div key={it.t} className={`flex gap-4 py-6 ${i === 0 ? "pt-0" : "cs-border border-t"}`}>
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-[#6b5cf0]/12">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8f84f2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {it.icon}
            </svg>
          </span>
          <div className="flex-1">
            <p className="cs-fg text-[16px] font-semibold leading-tight" style={dm}>{it.t}</p>
            <p className="cs-muted mt-2 text-[14px] leading-[1.6]">{it.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Takeaways as cards, not bullets — bold point + supporting line. */
function Cards({ items, stack = false }: { items: { t: string; d: string }[]; stack?: boolean }) {
  return (
    <div className={stack ? "flex flex-col gap-3" : "mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"}>
      {items.map((c) => (
        <div key={c.t} className="cs-card cs-border flex flex-col rounded-xl border p-5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8f84f2]" />
            <p className="text-[15px] font-semibold leading-[1.3] text-white" style={dm}>{c.t}</p>
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.55] text-white/55" style={dm}>{c.d}</p>
        </div>
      ))}
    </div>
  );
}

/* The live demo the case study keeps pointing to. */
const DEMO_URL = "https://packet-ui-refresh-demo.vercel.app/gayakasi-demo";

/* Primary CTA — "View Demo" with the home-page arrow that swaps out on hover. */
function DemoButton({
  label = "View Demo",
  size = "md",
  className = "",
}: {
  label?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const pad = size === "lg" ? "py-3 pl-6 pr-3 text-[16px]" : "py-2.5 pl-5 pr-2.5 text-[14.5px]";
  const circle = size === "lg" ? "size-8" : "size-7";
  const Arrow = ({ cls }: { cls: string }) => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`absolute ${cls}`} aria-hidden>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={dm}
      className={`group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8a5cf0] to-[#46b6e6] font-semibold text-white shadow-[0_12px_34px_-10px_rgba(138,92,240,0.7)] transition-transform duration-200 hover:scale-[1.03] ${pad} ${className}`}
    >
      {label}
      <span className={`relative flex ${circle} items-center justify-center overflow-hidden rounded-full bg-white/20`}>
        <Arrow cls="transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
        <Arrow cls="-translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </a>
  );
}

export default function PacketCase() {
  return (
    <div className="accent-purple min-h-screen bg-[#07060d]" style={PURPLE}>
      <SiteHeader mode="overlay" hideLogo />
      <PacketSideNav />

      {/* content column — offset right of the constant left rail at xl+ */}
      <div className="rail-pad">

      {/* ── Hero — packet sky ── */}
      <header className="relative overflow-hidden bg-[#3b3fb6]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src="/figma/packet-intro/clouds-base.webp" className="absolute inset-0 size-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(20,16,70,0.35) 0%, rgba(20,16,70,0.55) 55%, rgba(7,6,13,0.96) 100%)" }}
        />
        <div className="relative mx-auto w-full max-w-[1000px] px-5 pb-10 pt-28 md:px-8 md:pb-14 md:pt-36">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="packet.ai — a hosted.ai project" src="/figma/packet-logo.png" className="h-[30px] w-auto" />
          <h1
            className="mt-6 max-w-[760px] text-balance text-[30px] font-medium leading-[1.14] tracking-[-0.02em] text-white md:text-[46px]"
            style={dm}
          >
            Redesigning packet.ai into a self-serve inference product.
          </h1>
          <p className="mt-5 max-w-[620px] text-[15px] leading-[1.7] text-white/75 md:text-[16px]">
            A CEO&rsquo;s weekend project that found real product-market fit. I was brought in to turn it into something
            that could scale &mdash; starting with the two flows that hurt most: deploying a model, and feeding the data behind it.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-[7px]">
            <span className="flex h-[28px] items-center gap-[7px] rounded-full border border-white/20 bg-black/25 px-[11px] backdrop-blur-md">
              <span className="pulse-dot shrink-0" />
              <span className="text-[12px] font-medium leading-none text-white" style={dm}>Ongoing</span>
            </span>
            {ROLES.map((r) => (
              <span key={r} className="flex h-[28px] items-center rounded-full border border-white/20 bg-white/10 px-[12px] text-[12px] font-medium text-white backdrop-blur-md" style={dm}>
                {r}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Meta + hosted.ai context ── */}
      <section id="overview" className="relative z-20 scroll-mt-24 bg-[#07060d]">
        <div className="mx-auto max-w-[1000px] px-5 pb-4 pt-6 md:px-8 md:pt-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-7" style={GREY_CARD}>
              <span className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay" style={GRAIN} aria-hidden />
              <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                {[
                  { k: "My role", v: "Research · Design · Branding · Front end" },
                  { k: "Team", v: "2 backend engineers, 1 PM, 1 business owner, 1 QA — and me, design & front end" },
                  { k: "Timeline", v: "Ongoing", live: true },
                ].map((m) => (
                  <div key={m.k}>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9d92f5]" style={mono}>{m.k}</p>
                    <p className="mt-2 flex items-center gap-2 text-[14.5px] font-medium leading-[1.5] text-white/90" style={dm}>
                      {"live" in m && m.live ? <span className="pulse-dot shrink-0" /> : null}
                      {m.v}
                    </p>
                    {m.k === "Timeline" ? (
                      <div className="mt-5">
                        <DemoButton />
                      </div>
                    ) : null}
                  </div>
                ))}
                {/* Tools — icon stack + names */}
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9d92f5]" style={mono}>Tools</p>
                  <div className="mt-3 flex items-center">
                    {[
                      <BrandLogo key="figma" name="figma" h={16} />,
                      <BrandLogo key="claude" name="claude" h={16} />,
                      // eslint-disable-next-line @next/next/no-img-element
                      <span key="mobbin" className="flex h-[17px] w-[17px] items-center justify-center overflow-hidden rounded-[5px] bg-white"><img src="https://www.google.com/s2/favicons?domain=mobbin.com&sz=64" alt="" className="h-full w-full object-contain" loading="lazy" /></span>,
                      <span key="git" className="flex h-[18px] w-[18px] items-center justify-center overflow-hidden rounded-[5px] bg-white"><BrandLogo name="git" h={13} /></span>,
                      <VercelMark key="vercel" size={13} color="#fff" />,
                    ].map((icon, i) => (
                      <span
                        key={i}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#17171f] shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                        style={{ marginLeft: i === 0 ? 0 : -8, zIndex: 10 - i }}
                      >
                        {icon}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[13px] leading-[1.5] text-white/70" style={dm}>
                    Figma MCP · Claude Code · Mobbin MCP · Git MCP · Vercel
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" style={GREY_CARD}>
              <span className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay" style={GRAIN} aria-hidden />
              {/* map — transparent white dots, on the same borderless card as the meta block */}
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src="/work/mesh/hostedai-worldmap-dots-white.webp" alt="hosted.ai global network" className="h-[140px] w-full object-contain opacity-80" />
                <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-full bg-white px-[22px] py-[12px] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] ring-1 ring-black/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma/hostedai-logo-white.svg?v=2" alt="hosted.ai" className="h-[22px] w-auto" style={{ filter: "brightness(0)" }} />
                </span>
              </div>
              <p className="mt-4 text-[12.5px] font-medium leading-[1.4] text-white" style={dm}>
                hosted.ai builds neoclouds. packet.ai tests what users can do with them.
              </p>
              <p className="mt-2 text-[11px] leading-[1.45] text-white/55" style={dm}>
                hosted.ai turns GPUs into high-margin AI cloud infrastructure for providers. packet.ai is the self-serve
                layer on top — where we test what end users can actually build.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ── Hero walkthrough video — framed on a wallpaper, Screen Studio style ── */}
      <Section tone="dark">
        <Wide className="pb-10 pt-4 md:pb-16 md:pt-6">
          <div
            className="overflow-hidden rounded-[20px] bg-[#1a1740] bg-cover bg-center p-[4.5%] shadow-[0_40px_120px_-40px_rgba(70,60,220,0.5)] md:-mx-[8%] md:w-[116%]"
            style={{ backgroundImage: "url(/work/packet_ai/hero-wallpaper.webp)" }}
          >
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the live packet.ai demo"
              className="group relative block overflow-hidden rounded-[12px] ring-1 ring-black/15 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)]"
            >
              <LazyVideo
                sources={[["/work/packet_ai/hero-intro.mp4", "video/mp4"]]}
                poster="/work/packet_ai/hero-intro-poster.webp"
                className="block h-auto w-full"
                aria-label="packet.ai walkthrough — signing in and deploying a GPU"
              />
            </a>
          </div>
          <div className="mt-6 flex justify-center">
            <DemoButton size="lg" />
          </div>
        </Wide>
      </Section>

      {/* ── Context / the problem ── */}
      <div id="context" className="scroll-mt-24" aria-hidden />
      <Section tone="dark" className="relative !bg-[#0b0a1a]">
        {/* packet sky — held in place while you scroll through Context + Goals, gone after */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/figma/packet-intro/clouds-base.webp" className="absolute inset-0 size-full object-cover" loading="lazy" decoding="async" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,16,70,0.5) 0%, rgba(20,16,70,0.6) 100%)" }} />
          </div>
        </div>
        {/* soft fade in from the section above and out into Key problems */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40" style={{ background: "linear-gradient(180deg, #07060d, transparent)" }} aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64" style={{ background: "linear-gradient(0deg, #111111 0%, rgba(17,17,17,0.85) 30%, transparent 100%)" }} aria-hidden />
        <Wide className="relative pb-16 pt-24 md:pt-32">
          <SectionTag label="Context" />
          <H2>Real traction, with a real credibility problem.</H2>
          <Sub>
            A CEO&rsquo;s weekend project with genuine product-market fit &mdash; but it still looked like an internal
            tool. My job: make it feel like a product people trust with real GPU spend.
          </Sub>
          <ContextFlow />
        </Wide>
        <Wide className="relative pb-24 pt-4 md:pb-32">
          <div id="goals" className="scroll-mt-24" aria-hidden />
          <SectionTag label="Goals" />
          <H2>Three goals, set before any pixels.</H2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Make the money transparent",
                d: "Price is why people pick packet. Show exactly what you’ll pay before you deploy, what you’re spending while it runs — and never a surprise after.",
                icon: <><path d="M12 2v20" /><path d="M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
              },
              {
                n: "02",
                t: "Learn from the best inference UIs",
                d: "Study how leading inference and token-factory products handle models, keys and usage — keep the patterns that work, avoid the traps that cost users.",
                icon: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
              },
              {
                n: "03",
                t: "Give packet a brand people remember",
                d: "A clear, distinctive identity so packet reads as its own product — not another templated GPU dashboard — and sticks in people’s minds.",
                icon: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z" />,
              },
            ].map((g) => (
              <div
                key={g.n}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_20px_50px_-24px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150"
              >
                {/* grain */}
                <span
                  className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
                  style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }}
                  aria-hidden
                />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.12] text-white ring-1 ring-white/20" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{g.icon}</svg>
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums text-white/70" style={mono}>{g.n}</span>
                </div>
                <p className="relative mt-5 text-[17px] font-semibold leading-[1.3] text-white" style={dm}>{g.t}</p>
                <p className="relative mt-2.5 text-[14px] leading-[1.6] text-white/70" style={dm}>{g.d}</p>
              </div>
            ))}
          </div>
        </Wide>
      </Section>

      {/* ── Process: research & feedback ── */}
      <div id="process" className="scroll-mt-24" aria-hidden />
      <Section tone="dark" className="!bg-[#111111]">
        <Wide className="pb-16 pt-12 md:pb-24 md:pt-16">
          <SectionTag label="Process" />
          <H2>Research up front, feedback all the way through.</H2>
          <Sub>
            Not a long process &mdash; two habits that ran alongside the build: learning from the products people
            already use, and putting a real build in front of the team early and often.
          </Sub>

          {/* Research */}
          <h3 className="mt-12 text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[22px]" style={dm}>
            Competitive research
          </h3>
          <p className="cs-soft mt-2 text-[14px] leading-[1.7] md:text-[15.5px]">
            Serverless inference is crowded. I went through the main players &mdash; what felt effortless, what
            didn&rsquo;t, and where they quietly cost users money.
          </p>
          {/* the five players studied */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="flex items-center">
              {COMPETITORS.map((c, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={c.name}
                  alt=""
                  src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=64`}
                  className={`size-[36px] rounded-full bg-white object-contain p-[4px] ring-1 ring-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.5)] ${i === 0 ? "" : "-ml-[10px]"}`}
                  style={{ zIndex: COMPETITORS.length - i }}
                  loading="lazy"
                />
              ))}
            </span>
            <span className="cs-soft text-[14px] leading-[1.5] md:text-[15px]" style={dm}>
              {COMPETITORS.map((c) => c.name).join(" · ")}
            </span>
          </div>
          <ResearchBento />

          {/* Feedback */}
          <h3 className="mt-20 text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[22px]" style={dm}>
            A live prototype for feedback
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            {/* tilted browser — the live demo, on Vercel */}
            <div className="cs-card relative min-h-[260px] overflow-hidden rounded-2xl border p-6 md:min-h-[280px]">
              <p className="relative z-10 text-[16px] font-semibold leading-tight text-white" style={dm}>Hosted on Vercel, with mock data</p>
              <div
                className="absolute left-[8%] top-[124px] w-[118%] rounded-xl border border-white/12 bg-[#0d0c14] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
                style={{ transform: "perspective(1400px) rotateX(14deg) rotateY(-16deg) rotateZ(-5deg)", transformOrigin: "top left" }}
                aria-hidden
              >
                <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-2.5">
                  <span className="flex gap-1.5">
                    <i className="size-2.5 rounded-full bg-[#f2626b]/80" />
                    <i className="size-2.5 rounded-full bg-[#e0a53a]/80" />
                    <i className="size-2.5 rounded-full bg-[#2ad4c3]/80" />
                  </span>
                  <span className="flex flex-1 items-center gap-2 rounded-md bg-white/[0.06] px-3 py-1 text-[11.5px] text-white/70" style={mono}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                    packet-demo.vercel.app
                  </span>
                </div>
                <div className="flex gap-3 p-4">
                  <div className="flex w-[22%] flex-col gap-2">
                    {[70, 55, 80, 50, 65, 60, 45].map((w, i) => (
                      <i key={i} className={`h-2 rounded ${i === 1 ? "bg-[#8a5cf0]/70" : "bg-white/10"}`} style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <div className="grid flex-1 grid-cols-3 gap-2">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div key={i} className={`h-12 rounded-md border ${i === 0 ? "border-[#8a5cf0]/60 bg-[#8a5cf0]/10" : "border-white/[0.07] bg-white/[0.03]"}`} />
                    ))}
                  </div>
                </div>
              </div>
              {/* Vercel badge, sitting on the browser */}
              <span className="absolute left-[calc(8%-14px)] top-[74px] z-10 flex size-12 items-center justify-center rounded-full border border-white/15 bg-black shadow-[0_10px_30px_-6px_rgba(0,0,0,0.9)]">
                <VercelMark size={20} color="#fff" />
              </span>
            </div>

            {/* who it was shared with */}
            <div className="cs-card relative flex flex-col gap-4 rounded-2xl border p-6">
              <span className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8a5cf0] to-[#46b6e6] text-white shadow-[0_8px_24px_-8px_rgba(138,92,240,0.7)]" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /></svg>
              </span>
              <p className="mono text-[11px] uppercase tracking-[0.14em] text-[#9d92f5]" style={mono}>Shared with, in parallel</p>
              <div className="flex flex-wrap gap-2 pr-12">
                {TEAMS.map((r) => (
                  <span key={r.t} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-2.5 pr-3.5 text-[13px] text-white/85" style={dm}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b4a9ff]" aria-hidden>{r.icon}</svg>
                    {r.t}
                  </span>
                ))}
              </div>
              <p className="cs-muted text-[13.5px] leading-[1.6]">
                Each team saw the same live product and flagged what mattered to them &mdash; pricing, messaging,
                edge cases, support questions.
              </p>
            </div>
          </div>

          {/* Design, build, ship — merged PRs as proof the work shipped */}
          <h3 className="mt-20 text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[22px]" style={dm}>
            Design, build, ship
          </h3>
          <p className="cs-soft mt-2 text-[14px] leading-[1.7] md:text-[15.5px]">
            Not just mockups &mdash; I shipped the work myself: feature branches, reviews, and merged PRs into the
            real packet.ai console.
          </p>
          <figure className="mt-6 md:-mx-[6%] md:w-[112%]">
            <div className="cs-border overflow-hidden rounded-2xl border bg-[#eef0f3] p-2 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/work/packet_ai/ship-prs.webp"
                alt="Merged pull requests in the packet-ui repo, authored by Gayathri"
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl"
              />
            </div>
            <figcaption className="mono cs-dim mt-3 text-center text-[12px]" style={mono}>
              Merged pull requests in packet-ui — design, build and ship in one loop
            </figcaption>
          </figure>
        </Wide>
      </Section>

      {/* ── Key problems & solutions — intro to the numbered sections ── */}
      <Section tone="dark" className="grid-paper-tight !bg-[#222222]">
        <Wide className="py-14 md:py-20">
          <h2
            className="cs-fg text-[26px] font-semibold tracking-[-0.02em] md:text-[32px]"
            style={dm}
          >
            Key problems &amp; solutions
          </h2>
        </Wide>
      </Section>

      {/* ── 01 · Single-click deploy ── */}
      <div id="deploy" className="scroll-mt-24" aria-hidden />
      <Section tone="dark" className="grid-paper-tight !bg-[#222222]">
        <Wide className="py-24 md:py-36">
          <SectionTag n="01" label="One Click Deploy Flow" />
          <H2>Deploying a model took too long, and too many decisions.</H2>
          <Sub>
            The old flow made you decide at every step. I cut it to one scroll-friendly path with sensible defaults
            &mdash; the common case is one decision, not ten.
          </Sub>
          <Vid
            src="/work/packet_ai/old-deploy-flow.mp4"
            caption="Before — the old packet.ai deploy flow"
            overlay={{ label: "Before", items: ["5 step flow", "un-skimmable / explorable", "no option to queue up for sold ones"] }}
          />

          {/* how the compute page got here — six iterations */}
          <h3 className="mt-20 text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[26px]" style={dm}>
            Six iterations to one page
          </h3>
          <p className="cs-soft mt-3 text-[15.5px] leading-[1.7]">
            How the compute page evolved &mdash; what changed at each step, and why.
          </p>
          <ComputeEvolution />

          <Vid
            src="/work/packet_ai/new-deploy-flow.mp4"
            caption="After — the new single-click deploy flow"
            overlay={{ label: "After", items: ["No scroll", "One click view"] }}
          />

          {/* the nuances, one at a time */}
          <h3 className="mt-20 text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[26px]" style={dm}>
            Good design lies in the details
          </h3>
          <p className="cs-soft mt-3 text-[15.5px] leading-[1.7]">
            The small deploy-flow choices that make the one-click path actually feel effortless.
          </p>
          <DeployNuances />

          {/* the result — the one number that matters */}
          <div className="mt-16 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#17171a] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] md:mt-20 md:p-9">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#9d92f5]" style={mono}>
              The result
            </p>
            <p className="mt-4 max-w-[640px] text-balance text-[22px] font-medium leading-[1.3] tracking-[-0.01em] text-white md:text-[27px]" style={dm}>
              Time to a running instance dropped ~80% &mdash; five clicks down to one.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-10 gap-y-5">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[34px] font-semibold tracking-[-0.02em] text-white md:text-[40px]" style={dm}>5</span>
                  <span className="text-white/35" aria-hidden>&rarr;</span>
                  <span className="text-[34px] font-semibold tracking-[-0.02em] text-[#8f84f2] md:text-[40px]" style={dm}>1</span>
                </div>
                <p className="cs-soft mt-1.5 text-[13px]">clicks to deploy</p>
              </div>
              <div>
                <div className="text-[34px] font-semibold tracking-[-0.02em] text-[#8f84f2] md:text-[40px]" style={dm}>~80%</div>
                <p className="cs-soft mt-1.5 text-[13px]">fewer steps to first instance</p>
              </div>
            </div>
          </div>
        </Wide>
      </Section>

      {/* ── 02 · The messy data behind it ── */}
      <div id="data" className="scroll-mt-24" aria-hidden />
      <Section tone="dark" className="grid-paper-tight !bg-[#222222]">
        <Wide className="py-24 md:py-36">
          <SectionTag n="02" label="Admin’s add new GPU flow" />
          <H2>One GPU, typed in eight times.</H2>
          <Sub>
            Every variant of a GPU was its own product with a hand-typed name &mdash; one B200 meant eight separate
            forms. I restructured it so the GPU is entered once, and each variant becomes a cell in a grid.
          </Sub>

          {/* 1 · Before — the real admin flow */}
          <Vid
            src="/work/packet_ai/admin-add-products.mp4"
            caption="Before — the real admin flow: a product entered by hand, per variant"
            overlay={{ label: "Before", items: ["every variant its own product", "hand-typed names", "one B200 = eight forms"] }}
          />

          {/* 2 · Deciphering the data model */}
          <h3 className="mt-20 text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[26px]" style={dm}>
            Deciphering the data model
          </h3>
          <p className="cs-soft mt-3 text-[15.5px] leading-[1.7]">
            Under the eight forms there were really just four facts: card count, model, allocation and term.
          </p>
          {/* eight hand-typed products → one GPU data model → what it unlocks */}
          <DataModelFlow />
          <div className="-mt-3 mb-9 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11.5px]" style={mono}>
              {[
                { c: "#E0A53A", t: "Card count" },
                { c: "#8A5CF0", t: "Model" },
                { c: "#2AD4C3", t: "Allocation" },
                { c: "#46B6E6", t: "Term" },
              ].map((k) => (
                <span key={k.t} className="cs-muted flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: k.c }} />
                  {k.t}
                </span>
              ))}
            </div>



          {/* 3 · The solution — the new add-GPU flow */}
          <h3 className="mt-20 text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[26px]" style={dm}>
            The solution
          </h3>
          <p className="cs-soft mt-3 text-[15.5px] leading-[1.7]">
            One GPU, entered once &mdash; every variant becomes a cell in a grid, not its own form.
          </p>
          <Vid
            src="/work/packet_ai/new-admin-flow.mp4"
            caption="After — the new add-GPU flow: the GPU entered once, variants as a grid"
            overlay={{ label: "After", items: ["GPU entered once", "variants as a grid"] }}
          />

        </Wide>
      </Section>

      {/* ── 03 · Branding, 0→1 ── */}
      <div id="branding" className="scroll-mt-24" aria-hidden />
      <Section tone="dark" className="grid-paper-tight !bg-[#222222]">
        <Wide className="py-24 md:py-36">
          <SectionTag n="03" label="design.md" />
          <H2>A design.md that sets non-designers up for success.</H2>
          <Sub>
            A fast AI build looks generic and untrustworthy. Branding was how packet earned credibility &mdash; a real
            product, not a templated dashboard.
          </Sub>
          {/* animation (60%) + the three points beside it */}
          <div className="my-10 grid grid-cols-1 items-center gap-5 md:-mx-[10%] md:w-[120%] md:grid-cols-[60%_1fr]">
            <PacketBadges className="" />
            <IconList
              items={[
                {
                  t: "A real foundation",
                  d: "design.md defines colour, type and voice — so every screen, and every AI-assisted build, stays on-brand.",
                  icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></>,
                },
                {
                  t: "Mobile-friendly first",
                  d: "Built to hold up on the go, not just on desktop.",
                  icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
                },
                {
                  t: "Its own identity",
                  d: "The purple/sky system you see here — not a generic dashboard look.",
                  icon: <path d="m12 3 2.3 5.6 5.7.5-4.3 3.8 1.3 5.6L12 21.2 7 18.1l1.3-5.6-4.3-3.8 5.7-.5Z" />,
                },
              ]}
            />
          </div>
        </Wide>
      </Section>

      {/* ── 04 · Business decisions ── */}
      <div id="business" className="scroll-mt-24" aria-hidden />
      <Section tone="light" className="grid-paper-tight">
        <Wide className="py-24 md:py-36">
          <SectionTag n="04" label="Business driven micro-decisions" />
          <H2>The layout carries business decisions, not just pixels.</H2>
          <Sub>
            A lot of the design choices were really business choices in disguise &mdash; where things sit, what&rsquo;s on
            by default, and who gets room in the product.
          </Sub>

          {/* Row 1 — the two decisions with product evidence */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              {
                title: "Positioning Serverless models first",
                why: "Nav reordered to push inference up — the main revenue stream leads.",
                img: "/work/packet_ai/biz-nav.webp",
                alt: "Left nav with Serverless (Token Factory) at the top of the Launch section",
                icon: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
              },
              {
                title: "Dynamic mode by default",
                why: "Dynamic default, so idle GPU capacity earns instead of sitting.",
                img: "/work/packet_ai/biz-dynamic-v2.webp",
                alt: "Onboarding card framing Dynamic as the recommended way to run, next to Dedicated",
                icon: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
              },
            ].map((d) => (
              <BizCard key={d.title} {...d} />
            ))}
          </div>

          {/* Row 2 — points 3 & 4, side by side */}
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              {
                title: "Room for marketing",
                why: "It's B2C — reserved product space for growth.",
                icon: <><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
              },
              {
                title: "Educate & build trust in dynamic GPUs",
                why: "Made dynamic-GPU pricing legible — understanding is what builds trust to switch.",
                icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
              },
            ].map((d) => (
              <BizCard key={d.title} {...d} />
            ))}
          </div>
        </Wide>
      </Section>

      {/* ── Learnings ── */}
      <div id="learnings" className="scroll-mt-24" aria-hidden />
      <Section tone="dark">
        <Wide className="py-24 md:py-36">
          <SectionTag label="Learnings" />
          <H2>Things I learned along the way.</H2>
          <div className="mt-8 max-w-[760px]">
            <IconList
              items={[
                {
                  t: "Designing for scale vs. immediate wins",
                  d: "Constantly learning between designing for scale & systems and delivering immediate, big wins.",
                  icon: <><path d="M12 3v18" /><path d="m7 7-4 7h8Z" /><path d="m17 7-4 7h8Z" /><path d="M7 7h10" /></>,
                },
                {
                  t: "Asserting my position",
                  d: "Changing leadership and a new style — and learning to assert my position within it.",
                  icon: <><path d="M4 22V4" /><path d="M4 4h12l-2.5 4L16 12H4" /></>,
                },
                {
                  t: "Experimenting with agentic workflows",
                  d: "Running agentic workflows on real screens — not toy demos — to move faster through design and build.",
                  icon: <><rect x="4" y="4" width="16" height="12" rx="2" /><path d="M8 20h8" /><path d="M12 16v4" /><circle cx="12" cy="10" r="2.2" /></>,
                },
              ]}
            />
          </div>
        </Wide>
      </Section>

      {/* ── Closing CTA — one more push to the live demo ── */}
      <Section tone="dark" className="!bg-black bg-[linear-gradient(to_bottom,#000000_0%,#0b0b0d_70%,#131316_100%)]">
        <Wide className="py-24 text-center md:py-32">
          <h2 className="cs-fg text-balance text-[26px] font-semibold tracking-[-0.02em] md:text-[34px]" style={dm}>
            The work speaks best live.
          </h2>
          <p className="cs-muted mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.6]">
            Click through the real prototype — sign in with one tap, deploy a GPU, and poke around.
          </p>
          <div className="mt-8 flex justify-center">
            <DemoButton size="lg" />
          </div>
        </Wide>
      </Section>

      {/* ── Work with me (dark, photo bleeding in from the right) ── */}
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
            <h2 style={dm} className="mt-4 text-[22px] font-semibold leading-[1.3] text-white md:text-[26px]">
              Have a <span className="mr-[0.3em]">0→1</span> idea? Let&rsquo;s build it together.
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.6] text-white/65">
              I take products from a fuzzy brief to real users &mdash; research, design, frontend and QA in one tight
              loop. Fast to ship, with no shortcuts on quality.
            </p>

            <div className="mt-10 max-w-[560px] divide-y divide-white/10">
              {[
                {
                  t: "Ship in weeks",
                  b: "From a blank page to a real, shipping product — fast.",
                  icon: <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />,
                },
                {
                  t: "Quality built in",
                  b: "One owner from research to QA, so nothing gets lost in handoff.",
                  icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
                },
                {
                  t: "Live, not just Figma",
                  b: "AI-assisted workflows turn designs into production code, fast.",
                  icon: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
                },
              ].map((s, i) => (
                <div key={i} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0 text-[#b4a9ff]" aria-hidden>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {s.icon}
                      </svg>
                    </span>
                    <h3 style={dm} className="text-[18px] font-semibold text-white md:text-[19px]">{s.t}</h3>
                  </div>
                  <p className="mt-2 pl-8 text-[14px] leading-[1.6] text-white/60">{s.b}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="mailto:gayathrikasilingam@gmail.com"
                style={dm}
                className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#0e0e10] transition-colors hover:bg-white/90"
              >
                Let&rsquo;s talk →
              </a>
              <a
                href="https://www.linkedin.com/in/gayathrikasilingam/"
                target="_blank"
                rel="noopener noreferrer"
                style={dm}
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

      <NextCase to="mesh" />

      {/* just a way back home */}
      <footer className="border-t border-white/10 bg-[#0e0e10] py-10">
        <div className="mx-auto flex max-w-[1100px] justify-center px-5 md:px-8">
          <a
            href="/"
            aria-label="Back to home"
            title="Back to home"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0e0e10]"
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
          </a>
        </div>
      </footer>
      </div>
    </div>
  );
}
