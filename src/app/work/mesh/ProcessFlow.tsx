"use client";

import { useEffect, useRef, useState } from "react";
import WireframeJam from "./WireframeJam";
import SystemJam from "./SystemJam";

const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const spin = { animation: "mc-spin 4s linear infinite" } as React.CSSProperties;

/* ── Brand marks (ported from the v1 case study) ── */
export type LogoName = "atlassian" | "figjam" | "figma" | "github" | "git" | "claude" | "hostedai";
export function BrandLogo({ name, h = 22 }: { name: LogoName; h?: number }) {
  switch (name) {
    case "atlassian":
      return (
        <svg viewBox="0 0 32 32" height={h} aria-hidden>
          <path fill="#2684FF" d="M9.9 14.6c-.4-.4-1-.3-1.2.2L2.6 26.9c-.3.5.1 1.1.7 1.1h8.6c.3 0 .5-.2.7-.4 1.8-3.8.7-9.6-2.7-13z" />
          <path fill="#0052CC" d="M15.4 3.5c-3.1 4.9-2.9 10.4-.9 14.5l4.1 8.3c.1.3.4.5.7.5h8.6c.6 0 1-.6.7-1.1L16.6 3.5c-.2-.6-.9-.6-1.2 0z" />
        </svg>
      );
    case "figjam":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src="/work/mesh/icons/figjam-logo.png" alt="" style={{ height: h, width: "auto" }} />;
    case "git":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src="/work/mesh/icons/git-logo.png" alt="" style={{ height: h, width: "auto" }} />;
    case "figma":
      return (
        <svg viewBox="0 0 38 57" height={h} aria-hidden>
          <path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19z" />
          <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" />
          <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" />
          <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5A9.5 9.5 0 0 1 0 47.5z" />
          <circle fill="#1abcfe" cx="28.5" cy="28.5" r="9.5" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" height={h} aria-hidden>
          <path className="cs-fg" fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" height={h} fill="#d97757" aria-hidden>
          <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
        </svg>
      );
    case "hostedai":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src="/figma/hostedai-logo-stacked-white.svg" alt="hosted.ai" style={{ height: h + 6, width: "auto", filter: "brightness(0)" }} />;
  }
}

/* ── Small line icons (feather-style) ── */
const ic = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Doc = () => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>);
const Spark = () => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></svg>);
const Users = () => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
const Code = () => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>);
const Plug = () => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden><path d="M12 22v-5M9 8V2M15 8V2M18 8H6a0 0 0 0 0 0 0v4a6 6 0 0 0 12 0V8z" /></svg>);
const Loop = ({ spinning = false }: { spinning?: boolean }) => (<svg width="15" height="15" viewBox="0 0 24 24" {...ic} aria-hidden style={spinning ? spin : undefined}><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>);

/* ── Chips ── */
function Chip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span
      className="cs-fg inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px]"
      style={{ border: "1px solid color-mix(in srgb, var(--cs-fg) 14%, transparent)", background: "color-mix(in srgb, var(--cs-fg) 5%, transparent)" }}
    >
      <span className="cs-accent flex">{icon}</span>
      {children}
    </span>
  );
}
function LoopChip({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium"
      style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 30%, transparent)", color: "var(--accent)" }}
    >
      <Loop spinning />
      {children}
    </span>
  );
}

function Thumb() {
  return (
    <div
      className="hidden h-[70px] w-[100px] shrink-0 items-center justify-center rounded-lg border border-dashed sm:flex"
      style={{ borderColor: "color-mix(in srgb, var(--cs-fg) 22%, transparent)" }}
      aria-hidden
    >
      <span className="mono text-[9px] uppercase tracking-[0.12em]" style={{ color: "color-mix(in srgb, var(--cs-fg) 38%, transparent)" }}>thumb</span>
    </div>
  );
}

function Node({
  n, logo, title, sub, tag, accent, children, thumb = true,
}: {
  n?: string; logo?: LogoName; title: string; sub: string; tag?: string;
  accent?: boolean; children?: React.ReactNode; thumb?: boolean;
}) {
  return (
    <div
      className="cs-card w-full rounded-2xl border p-5"
      style={accent ? { borderColor: "color-mix(in srgb, var(--accent) 38%, transparent)", background: "color-mix(in srgb, var(--accent) 7%, transparent)" } : undefined}
    >
      <div className="flex items-start gap-4">
        {logo ? <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/95 ring-1 ring-black/5">{<BrandLogo name={logo} h={18} />}</span> : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {n ? <span className="mono cs-accent text-[11px]">{n}</span> : null}
            <h4 className="cs-fg text-[17px] font-medium" style={grotesk}>{title}</h4>
          </div>
          <p className="cs-muted mt-1 text-[13.5px] leading-[1.5]">{sub}</p>
          {children ? <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div> : null}
          {tag ? <span className="mono cs-dim mt-3 block text-[9.5px] uppercase tracking-[0.14em]">{tag}</span> : null}
        </div>
        {thumb ? <Thumb /> : null}
      </div>
    </div>
  );
}

function Arrow() {
  return <div className="cs-accent my-2 flex justify-center text-[18px] leading-none opacity-70" aria-hidden>↓</div>;
}

export default function ProcessFlow() {
  const [vis, setVis] = useState<number[]>([]);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { const i = Number((e.target as HTMLElement).dataset.i); setVis((v) => (v.includes(i) ? v : [...v, i])); io.unobserve(e.target); }
      }),
      { threshold: 0.3, rootMargin: "0px 0px -12% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const rows: React.ReactNode[] = [
    /* tool chain */
    <div key="tc" className="flex flex-col items-center gap-5">
      <div className="flex items-center justify-center">
        {(["atlassian", "figjam", "figma", "git", "claude", "hostedai"] as LogoName[]).map((lg, i, a) => (
          <div key={lg} className="flex items-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/5 sm:h-14 sm:w-14 sm:rounded-2xl">
              <BrandLogo name={lg} h={22} />
            </span>
            {i < a.length - 1 ? (
              <span className="flex items-center gap-[3px] px-1 sm:gap-[6px] sm:px-3.5" aria-hidden>
                {[0, 1, 2].map((d) => <span key={d} className={`flow-dot h-[4px] w-[4px] rounded-full sm:h-[5px] sm:w-[5px] ${d === 2 ? "hidden sm:block" : ""}`} style={{ background: "var(--accent)", ["--delay" as string]: `${d * 0.18}s` }} />)}
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2.5 rounded-full px-4 py-2" style={{ background: "color-mix(in srgb, var(--accent) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 26%, transparent)" }}>
        <span className="pulse-dot" />
        <span className="cs-fg text-[13px] font-medium">50+ screens shipped</span>
        <span className="cs-dim">·</span>
        <span className="mono cs-muted text-[10px] uppercase tracking-[0.14em]">~90% shared components</span>
      </div>
    </div>,

    <Node key="in" n="01" logo="atlassian" title="The inputs" sub="Where the project started — vision, a rough build, and research." tag="week 0" thumb={false}>
      <Chip icon={<Doc />}>CEO’s PRD doc</Chip>
      <Chip icon={<Spark />}>Vibe-coded low-fi prototype</Chip>
      <Chip icon={<Users />}>Research · me & PM</Chip>
    </Node>,

    <div key="fj">
      <Node n="02" logo="figjam" title="FigJam wireframes" sub="Every product & UX decision on one shared board — rough first, then iterated live with the PM & CTO until it was ready for hi-fi." thumb={false}>
        <LoopChip>reviewed &amp; iterated · PM &amp; CTO</LoopChip>
      </Node>
      <WireframeJam />
    </div>,

    /* parallel pair */
    <div key="par">
      <p className="mono cs-dim mb-3 text-center text-[10px] uppercase tracking-[0.18em]">in parallel</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Node logo="figma" title="Figma — main UI style" sub="2–3 hi-fi screens carry the design language." tag="new language" accent thumb={false}>
          <Chip icon={<Spark />}>design system</Chip>
        </Node>
        <Node logo="git" title="Existing codebase" sub="Proven components lifted from code we already had." tag="reused as-is" accent thumb={false}>
          <Chip icon={<Code />}>&lt;/&gt; existing UI</Chip>
        </Node>
      </div>
    </div>,

    <div key="cc">
      <Node n="03" logo="claude" title="Design system → every screen" sub="Components pulled out of the final screen and the existing codebase, then reused to build the rest — straight into code with Claude Code, against real APIs." tag="weeks 5–9" thumb={false}>
        <Chip icon={<Plug />}>Figma MCP</Chip>
        <Chip icon={<Plug />}>Atlassian MCP</Chip>
        <Chip icon={<Code />}>existing code</Chip>
      </Node>
      <SystemJam />
    </div>,

    <Node key="mvp" n="04" logo="hostedai" title="MVP product" sub="Debuted at CloudFest 2026 — then kept improving." tag="week 10 · shipped">
      <LoopChip>test · review · iterate</LoopChip>
    </Node>,
  ];

  return (
    <div className="mx-auto mt-12 max-w-[640px] px-5 md:px-8">
      {rows.map((row, i) => (
        <div key={i}>
          <div
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className={`transition-all duration-[650ms] ease-out ${vis.includes(i) ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          >
            {row}
          </div>
          {i < rows.length - 1 ? <Arrow /> : null}
        </div>
      ))}
    </div>
  );
}
