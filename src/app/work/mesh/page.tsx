import type { Metadata } from "next";
import {
  CaseNav,
  Section,
  Tag,
  Prose,
  Wide,
  Kicker,
  H2,
  Lead,
  Body,
  Figure,
  BeforeAfter,
  CaseFooter,
} from "../_components";

const A = "/work/mesh";

export const metadata: Metadata = {
  title: "Mesh Marketplace — Gayathri Kasilingam",
  description:
    "Designing and shipping a two-sided GPU marketplace in 10 weeks with a 3-person team and an AI-native design-to-code workflow.",
};

const STATS = [
  { n: "10", unit: "weeks", label: "from kickoff to shipped v1 — on deadline" },
  { n: "82", unit: "", label: "sign-ups at the CloudFest 2026 debut" },
  { n: "368", unit: "", label: "leads scanned on the show floor" },
  { n: "1", unit: "month", label: "to first revenue — real settlements, not a demo" },
];

const META = [
  { k: "My role", v: "Product design · Frontend · QA", sub: "End-to-end: FigJam → Figma → shipped React" },
  { k: "Team", v: "3 people", sub: "Me, a product lead, a VP-level engineer" },
  { k: "Timeline", v: "Jan – Mar 2026", sub: "Hard deadline: CloudFest 2026" },
  { k: "Tools", v: "Figma · FigJam · Figma MCP", sub: "Claude Code · design tokens · React" },
];

const TIERS = [
  { name: "Dedicated", detail: "1:1 — no overcommit", pct: 100, price: "100% base" },
  { name: "Standard", detail: "2–3× shared", pct: 75, price: "75% base" },
  { name: "Economy", detail: "4×+ shared", pct: 50, price: "50% base" },
];

const TIMELINE = [
  { w: "W0", label: "Kickoff" },
  { w: "W1–4", label: "Domain + FigJam" },
  { w: "W4–5", label: "Figma system" },
  { w: "W5–9", label: "Build loop" },
  { w: "W10", label: "Ship · CloudFest" },
];

const FAILURES = [
  { title: "The API is the ground truth, not the spec", body: "When real endpoints returned different shapes than documented, generated code failed quietly. Feeding the actual API contract back in before the next session beat patching instances one by one." },
  { title: "Multi-persona complexity lives in the wiring", body: "Supplier and buyer flows were designed separately — correctly — but complexity surfaced once they were wired into one authenticated session: routing, auth, org context. It belonged in the day-one brief." },
  { title: "Treat the prompt as the bug", body: "“Use this as inspiration” and “use this as-is” mean different things to a model. When output was wrong, asking the agent to diagnose the miscommunication beat retrying the same request." },
];

const LESSONS = [
  { n: "01", title: "Give AI the system before the details", body: "Feed an agent features piece by piece and it builds local solutions that conflict when wired together. Treat the first prompt like an architecture brief and front-load the full system context." },
  { n: "02", title: "Multi-persona products are systems problems", body: "Two personas with different mental models don't create complexity in any single screen — it emerges in the wiring. Map it as an explicit constraint on day one, for humans and agents alike." },
  { n: "03", title: "Precision of language is a design skill now", body: "The difference between “inspiration” and “as-is” is the difference between two builds. When AI output is wrong, debug the prompt before the output." },
  { n: "04", title: "Adapting to tooling change is a competency", body: "Figma MCP went from one-directional to bidirectional mid-project; capabilities changed week to week. Re-shaping the process in real time as tools improve was part of shipping on schedule." },
];

const grotesk = { fontFamily: "var(--font-space-grotesk), sans-serif" };
const track = { backgroundColor: "color-mix(in srgb, var(--cs-fg) 9%, transparent)" };

/* ── Tool brand marks (ported from the v1 case study) ── */
type LogoName = "atlassian" | "figjam" | "figma" | "github" | "claude" | "hostedai";

function BrandLogo({ name }: { name: LogoName }) {
  const common = { "aria-hidden": true as const };
  switch (name) {
    case "atlassian":
      return (
        <svg viewBox="0 0 32 32" height="22" {...common}>
          <path fill="#2684FF" d="M9.9 14.6c-.4-.4-1-.3-1.2.2L2.6 26.9c-.3.5.1 1.1.7 1.1h8.6c.3 0 .5-.2.7-.4 1.8-3.8.7-9.6-2.7-13z" />
          <path fill="#0052CC" d="M15.4 3.5c-3.1 4.9-2.9 10.4-.9 14.5l4.1 8.3c.1.3.4.5.7.5h8.6c.6 0 1-.6.7-1.1L16.6 3.5c-.2-.6-.9-.6-1.2 0z" />
        </svg>
      );
    case "figjam":
      return (
        <svg viewBox="0 0 32 32" height="22" {...common}>
          <rect x="1.5" y="4" width="29" height="23" rx="4" fill="#faf9f7" stroke="#d6d3d1" strokeWidth="1.6" />
          <rect x="5.5" y="9" width="8.5" height="8.5" rx="1.5" fill="#ffc107" transform="rotate(-5 9.75 13.25)" />
          <rect x="13" y="13.5" width="8.5" height="8.5" rx="1.5" fill="#66d9a8" transform="rotate(4 17.25 17.75)" />
          <path fill="#a259ff" d="M22.5 7.5l2.3 10.2 2.6-3.1 4 .6z" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 38 57" height="24" {...common}>
          <path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19z" />
          <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" />
          <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" />
          <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5A9.5 9.5 0 0 1 0 47.5z" />
          <circle fill="#1abcfe" cx="28.5" cy="28.5" r="9.5" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" height="22" {...common}>
          <path fill="currentColor" className="cs-fg" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" height="22" {...common}>
          <g stroke="#d97757" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M12 2.5v19" />
            <path d="M3.8 7.25l16.4 9.5" />
            <path d="M20.2 7.25l-16.4 9.5" />
          </g>
        </svg>
      );
    case "hostedai":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/images/hostedai-icon.png" alt="" height="22" style={{ height: 22, width: "auto" }} />
      );
  }
}

/* ── Converging-pipeline primitives ── */
function PNode({
  n,
  title,
  sub,
  tag,
  accent = false,
  logo,
}: {
  n?: string;
  title: string;
  sub: string;
  tag?: string;
  accent?: boolean;
  logo?: LogoName;
}) {
  return (
    <div
      className="cs-card flex w-full shrink-0 flex-col rounded-xl border p-3.5 lg:w-[152px]"
      style={
        accent
          ? {
              borderColor: "color-mix(in srgb, var(--accent) 38%, transparent)",
              background: "color-mix(in srgb, var(--accent) 7%, transparent)",
            }
          : undefined
      }
    >
      <div className="flex items-center justify-between">
        {n ? <span className="mono cs-accent text-[10px]">{n}</span> : <span />}
        {logo ? (
          <span className="flex h-6 items-center">
            <BrandLogo name={logo} />
          </span>
        ) : null}
      </div>
      <h4 className="cs-fg mt-1 text-[13px] font-medium leading-tight" style={grotesk}>
        {title}
      </h4>
      <p className="cs-muted mt-1.5 flex-1 text-[11px] leading-[1.45]">{sub}</p>
      {tag ? (
        <span className="mono cs-dim mt-2.5 block text-[9px] uppercase tracking-[0.12em]">{tag}</span>
      ) : null}
    </div>
  );
}

/* Animated tool chain — logos in tiles, dots streaming between them, live pill. */
function DotTrack() {
  return (
    <span className="flex shrink-0 items-center gap-[7px] px-2.5 sm:px-4" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="flow-dot h-[5px] w-[5px] rounded-full"
          style={{ background: "var(--accent)", ["--delay" as string]: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

function ToolChain() {
  const tools: { logo: LogoName; label: string }[] = [
    { logo: "atlassian", label: "Atlassian" },
    { logo: "figjam", label: "FigJam" },
    { logo: "figma", label: "Figma" },
    { logo: "claude", label: "Claude Code" },
    { logo: "hostedai", label: "my.hosted.ai" },
  ];
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center justify-center">
        {tools.map((t, i) => (
          <div key={t.label} className="flex items-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/5 sm:h-[64px] sm:w-[64px]"
              title={t.label}
            >
              <BrandLogo name={t.logo} />
            </span>
            {i < tools.length - 1 ? <DotTrack /> : null}
          </div>
        ))}
      </div>
      <div
        className="flex items-center gap-2.5 rounded-full px-4 py-2"
        style={{ background: "color-mix(in srgb, var(--accent) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 26%, transparent)" }}
      >
        <span className="pulse-dot" />
        <span className="cs-fg text-[13px] font-medium">50+ screens shipped</span>
        <span className="cs-dim">·</span>
        <span className="mono cs-muted text-[10px] uppercase tracking-[0.14em]">~90% shared components</span>
      </div>
    </div>
  );
}

function FlowArrow({ down = false }: { down?: boolean }) {
  return (
    <span
      className="cs-accent shrink-0 select-none self-center text-[16px] leading-none opacity-70"
      aria-hidden
    >
      {down ? "↓" : "→"}
    </span>
  );
}

/* A fork ("<" from one node into two tracks) or merge (two tracks into one). */
function ForkMerge({ dir }: { dir: "fork" | "merge" }) {
  const c = "color-mix(in srgb, var(--accent) 45%, transparent)";
  const single = dir === "fork" ? { left: 0 } : { right: 0 };
  const pair = dir === "fork" ? { right: 0 } : { left: 0 };
  return (
    <div className="relative w-7 shrink-0 self-stretch" aria-hidden>
      <span className="absolute bottom-[22%] left-1/2 top-[22%] w-px" style={{ backgroundColor: c }} />
      <span className="absolute top-1/2 h-px w-1/2" style={{ ...single, backgroundColor: c }} />
      <span className="absolute top-[22%] h-px w-1/2" style={{ ...pair, backgroundColor: c }} />
      <span className="absolute bottom-[22%] h-px w-1/2" style={{ ...pair, backgroundColor: c }} />
    </div>
  );
}

export default function MeshCase() {
  return (
    <div className="accent-green min-h-screen bg-[#0b0b0c]">
      <CaseNav />

      {/* ── Hero (dark, dotted) — impact first ── */}
      <Section tone="dark" className="dot-grid border-b border-white/5">
        <div className="mx-auto max-w-[980px] px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
          <p className="mono mb-4 text-center text-[11px] uppercase tracking-[0.2em] text-white/45">
            Product Designer &amp; Design Engineer · hosted.ai
          </p>
          <h1
            className="mx-auto max-w-[760px] text-center text-[38px] font-semibold leading-[1.05] tracking-[-0.03em] text-white md:text-[60px]"
            style={grotesk}
          >
            Mesh <span className="cs-accent">Marketplace</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[600px] text-center text-[15px] leading-[1.7] text-white/55">
            Designing and shipping a two-sided GPU marketplace in 10 weeks — with a 3-person team
            and an AI-native design-to-code workflow.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Tag>Product Design</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>Frontend</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>Design Systems</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>AI-native workflow</Tag>
          </div>

          {/* Stat cards */}
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="cs-card rounded-2xl border p-5 md:p-6">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="cs-accent text-[40px] font-semibold leading-none tracking-[-0.03em] md:text-[52px]"
                    style={grotesk}
                  >
                    {s.n}
                  </span>
                  {s.unit ? <span className="cs-accent text-[15px] font-medium">{s.unit}</span> : null}
                </div>
                <p className="cs-muted mt-3 text-[12px] leading-[1.5]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Overview (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>01 — Overview</Kicker>
            <Lead>
              Mesh lets service providers sell idle GPU capacity to other service providers, with
              hosted.ai handling pricing, metering, and settlement in the middle. I owned product
              design end to end and worked hands-on in the frontend — it shipped on deadline, and
              was generating revenue in its first month.
            </Lead>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                "Turned the CEO's rough three-portal prototype into one platform product suppliers, buyers, and admins all navigate from the same shell.",
                "Designed exactly 3 Figma artifacts — a token-based design system, a nav shell, and one key screen — and they held up across every screen in the product.",
                "Shipped v1 in 10 weeks. At the CloudFest 2026 debut: 82 sign-ups, 368 scanned leads, and revenue in the first month.",
              ].map((t, i) => (
                <div key={i} className="cs-card rounded-xl border p-4 text-[13px] leading-[1.6] cs-muted">
                  {t}
                </div>
              ))}
            </div>
            <div className="cs-border mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {META.map((m) => (
                <div key={m.k}>
                  <span className="mono cs-dim text-[10px] uppercase tracking-[0.14em]">{m.k}</span>
                  <p className="cs-fg mt-1.5 text-[14px] font-medium">{m.v}</p>
                  <p className="cs-muted mt-1 text-[12.5px] leading-[1.5]">{m.sub}</p>
                </div>
              ))}
            </div>
          </Prose>
          <Wide className="mt-10">
            <Figure src={`${A}/aimesh_landing.png`} alt="Mesh Marketplace landing" width={1600} height={1000} priority />
          </Wide>
        </div>
      </Section>

      {/* ── The Problem (light-2) ── */}
      <Section tone="light-2">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>02 — The Problem</Kicker>
            <H2>Idle GPUs on one side. A capital wall on the other.</H2>
            <p className="cs-soft mt-5 text-[16px] leading-[1.6]">
              hosted.ai sits between two providers with the opposite problem.
            </p>
          </Prose>

          {/* Persona cards — skimmable */}
          <Wide className="mt-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { role: "Supplier", stat: "30–40% idle", head: "Owns the racks", line: "Wants to monetize spare capacity — without ever crowding out their own customers." },
                { role: "Buyer", stat: "$5M+ · 6–12 mo", head: "Can't afford the racks", line: "Wants to resell GPU-as-a-service — without the capex or the procurement wait." },
              ].map((p) => (
                <div
                  key={p.role}
                  className="cs-card flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="mono cs-accent text-[11px] uppercase tracking-[0.14em]">{p.role}</span>
                    <span className="mono cs-dim text-[12px]">{p.stat}</span>
                  </div>
                  <h3 className="cs-fg mt-4 text-[20px] font-medium" style={grotesk}>{p.head}</h3>
                  <p className="cs-muted mt-2 text-[14px] leading-[1.6]">{p.line}</p>
                </div>
              ))}
            </div>
          </Wide>

          {/* Mechanism — one line, not a paragraph */}
          <Prose className="mt-6">
            <div
              className="rounded-2xl border p-5"
              style={{
                borderColor: "color-mix(in srgb, var(--accent) 25%, transparent)",
                background: "color-mix(in srgb, var(--accent) 5%, transparent)",
              }}
            >
              <p className="cs-fg text-[14.5px] leading-[1.6]">
                GPUs are never pre-allocated. A pool serves its owner&apos;s customers and Mesh buyers
                at once — suppliers earn only on capacity that would&apos;ve sat dark.
              </p>
            </div>
          </Prose>

          {/* Punch line */}
          <Prose className="mt-14 text-center">
            <p
              className="cs-fg text-[24px] font-medium leading-[1.3] tracking-[-0.01em] md:text-[30px]"
              style={grotesk}
            >
              The hard part wasn&apos;t screens — it was <span className="cs-accent">vocabulary</span>.
            </p>
            <p className="cs-muted mx-auto mt-3 max-w-[440px] text-[14px] leading-[1.6]">
              Suppliers think in sharing ratios. Buyers think in price. One base price → three tiers,
              so both sides read the same thing.
            </p>
          </Prose>

          {/* Tier bars */}
          <Prose className="mt-8">
            <div className="cs-card rounded-2xl border p-6 md:p-7">
              <span className="mono cs-dim text-[10px] uppercase tracking-[0.14em]">
                One base price → three tiers
              </span>
              <div className="mt-5 flex flex-col gap-4">
                {TIERS.map((t) => (
                  <div key={t.name}>
                    <div className="flex items-baseline justify-between text-[13px]">
                      <span className="cs-fg font-medium">
                        {t.name} <span className="cs-muted font-normal">· {t.detail}</span>
                      </span>
                      <span className="mono cs-accent">{t.price}</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={track}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${t.pct}%`, backgroundColor: "var(--accent)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Prose>
        </div>
      </Section>

      {/* ── The Challenge (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>03 — The Challenge</Kicker>
            <H2>A fixed date, a rough prototype, and three people.</H2>
            <div className="mt-5">
              <Body>
                The deadline was not negotiable: Mesh had to debut at CloudFest 2026, ten weeks from
                kickoff. The team was three — me on design, frontend, and testing; a product lead; and
                a VP-level engineer who knew the platform&apos;s backend cold. No second designer, no
                QA team.
              </Body>
            </div>
          </Prose>

          {/* Timeline */}
          <Prose className="mt-8">
            <div className="cs-card rounded-2xl border p-6 md:p-8">
              <span className="mono cs-dim text-[10px] uppercase tracking-[0.14em]">
                Ten weeks, no slack · Jan → Mar 2026
              </span>
              <div className="relative mt-6 flex justify-between">
                <div className="absolute left-2 right-2 top-[6px] h-px" style={track} />
                {TIMELINE.map((t) => (
                  <div key={t.w} className="relative flex flex-1 flex-col items-center gap-2 text-center">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                    <span className="mono cs-accent text-[11px]">{t.w}</span>
                    <span className="cs-muted text-[11px] leading-tight">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Prose>

          <Prose className="mt-10">
            <Body>
              Our starting point was a working prototype the CEO had built to communicate the vision —
              real data shapes, real flows, split across three entirely separate portals for supplier,
              buyer, and admin, each with its own login and navigation.
            </Body>
          </Prose>
          <Wide className="mt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { src: "aimesh_supplier_dashboard.png", cap: "Prototype — supplier portal" },
                { src: "aimesh_buyer_dashboard.png", cap: "Prototype — buyer portal" },
                { src: "aimesh_admin_overview.png", cap: "Prototype — admin portal" },
              ].map((s) => (
                <Figure key={s.src} src={`${A}/${s.src}`} alt={s.cap} width={1200} height={780} caption={s.cap} />
              ))}
            </div>
          </Wide>
          <Prose className="mt-8">
            <Body>
              My first structural call was to reject the three-portal architecture. Most Mesh users
              already live inside the existing platform managing pools and organizations; many are
              both supplier and buyer. Mesh became a section of that platform with role-aware
              navigation — one codebase, one design system, one mental model. With ten weeks and
              three people, there was only time to build one product, done right.
            </Body>
          </Prose>
        </div>
      </Section>

      {/* ── The Process — centerpiece (dark) ── */}
      <Section tone="dark" className="dot-grid">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>04 — The Process</Kicker>
            <H2>Ten weeks doesn&apos;t survive a handoff process.</H2>
            <div className="mt-5">
              <Body>
                A conventional flow — research, wireframe everything, hi-fi every screen, hand off,
                build, QA — doesn&apos;t fit in ten weeks with one designer who is also the frontend
                engineer. So we restructured around what an AI coding agent is actually good at:
                multiplying a well-specified system, not interpreting fifty ambiguous mockups.
              </Body>
            </div>
          </Prose>

          {/* Animated tool chain — the flow at a glance */}
          <div className="mt-12">
            <ToolChain />
          </div>

          {/* Converging pipeline — the centerpiece */}
          <Wide className="mt-12">
            <div className="cs-card rounded-2xl border p-5 md:p-7">
              {/* Desktop: PRDs → FigJam → fork into two tracks → merge at MCP → shipped */}
              <div className="hidden items-stretch justify-center gap-2 lg:flex">
                <PNode n="01" title="Atlassian PRDs" sub="The CEO's vision + a working prototype — the inputs." tag="Week 0" logo="atlassian" />
                <FlowArrow />
                <PNode n="02" title="FigJam" sub="Every product & UX decision, one shared board." tag="Weeks 1–4" logo="figjam" />
                <ForkMerge dir="fork" />
                <div className="flex flex-col justify-between gap-3 self-stretch py-1">
                  <PNode title="Figma" sub="2–3 hi-fi screens carrying the design language." tag="new language" accent logo="figma" />
                  <span className="mono cs-dim self-center text-[9px] uppercase tracking-[0.14em]">in parallel</span>
                  <PNode title="Existing codebase" sub="Proven components lifted from code we already had." tag="reused as-is" accent logo="github" />
                </div>
                <ForkMerge dir="merge" />
                <PNode n="03" title="Figma MCP" sub="Reuse what exists; generate only what's new." tag="Weeks 5–9" logo="claude" />
                <FlowArrow />
                <PNode n="04" title="Shipped" sub="50+ screens · ~90% shared components." tag="Week 10" logo="hostedai" />
              </div>

              {/* Mobile / tablet: vertical, tracks side-by-side */}
              <div className="flex flex-col items-stretch gap-2.5 lg:hidden">
                <PNode n="01" title="Atlassian PRDs" sub="The CEO's vision + a working prototype — the inputs." tag="Week 0" logo="atlassian" />
                <FlowArrow down />
                <PNode n="02" title="FigJam" sub="Every product & UX decision, one shared board." tag="Weeks 1–4" logo="figjam" />
                <span className="mono cs-dim self-center text-[9px] uppercase tracking-[0.14em]">↓ splits into two parallel tracks</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <PNode title="Figma" sub="2–3 hi-fi screens carrying the design language." tag="new language" accent logo="figma" />
                  <PNode title="Existing codebase" sub="Proven components lifted from code we already had." tag="reused as-is" accent logo="github" />
                </div>
                <span className="mono cs-dim self-center text-[9px] uppercase tracking-[0.14em]">↓ merged via Figma MCP</span>
                <PNode n="03" title="Figma MCP" sub="Reuse what exists; generate only what's new." tag="Weeks 5–9" logo="claude" />
                <FlowArrow down />
                <PNode n="04" title="Shipped" sub="50+ screens · ~90% shared components." tag="Week 10" logo="hostedai" />
              </div>

              {/* Daily review loop */}
              <div
                className="mt-5 flex items-center justify-center gap-2.5 rounded-xl border py-3"
                style={{ borderColor: "color-mix(in srgb, var(--accent) 25%, transparent)" }}
              >
                <span className="pulse-dot" />
                <span className="cs-soft text-[12.5px]">
                  Across the build weeks — <span className="cs-fg font-medium">I review, test &amp; correct, daily</span>
                </span>
              </div>
            </div>
          </Wide>

          {/* Conventional vs instead */}
          <Wide className="mt-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cs-card rounded-2xl border p-6">
                <span className="mono cs-dim text-[10px] uppercase tracking-[0.14em]">A typical 10-week build</span>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] leading-[1.5] text-white/50">
                  {["Research & requirements", "Wireframe every flow", "Hi-fi mockups for every screen", "Handoff, redlines, clarification cycles", "Engineering builds; design QA at the end"].map((t) => (
                    <li key={t} className="flex gap-2.5"><span className="cs-dim">—</span>{t}</li>
                  ))}
                </ul>
                <p className="cs-dim mt-4 text-[12px] italic">Every screen passes through the designer twice. The timeline dies at step 3.</p>
              </div>
              <div className="cs-card rounded-2xl border p-6" style={{ borderColor: "color-mix(in srgb, var(--accent) 30%, transparent)" }}>
                <span className="mono cs-accent text-[10px] uppercase tracking-[0.14em]">What we did instead</span>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] leading-[1.5] text-white/70">
                  {["Work out the domain model in FigJam — iterate on structure, not pixels", "Design 3 artifacts in Figma: system, nav shell, one key screen", "Ground the agent with an architecture brief", "Claude Code scales the system via Figma MCP; I review, test, correct", "Design judgment moves into the loop — every day, in the code"].map((t) => (
                    <li key={t} className="flex gap-2.5"><span className="cs-accent">→</span>{t}</li>
                  ))}
                </ul>
                <p className="cs-soft mt-4 text-[12px] italic">Design effort goes where inference fails: vocabulary, structure, and the system. The agent handles multiplication.</p>
              </div>
            </div>
          </Wide>
        </div>
      </Section>

      {/* ── Process detail — Steps (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          {/* Step 1 */}
          <Prose>
            <Kicker>Step 1 · Weeks 1–4</Kicker>
            <H2>Work out the domain in FigJam, before any pixels</H2>
            <div className="mt-5 flex flex-col gap-4">
              <Body>
                It didn&apos;t start in a design tool. FigJam is where the three of us turned the
                CEO&apos;s PRDs and prototype into structure — every product, business, and user-flow
                question argued out on one shared board, so that later, in Figma and in code, the only
                open question left was the UI itself.
              </Body>
              <Body>
                The board runs rows per feature area, columns moving v1 → v2 left to right. The most
                valuable design decisions live in the diff between columns:
              </Body>
            </div>
          </Prose>

          <Wide className="mt-8">
            <BeforeAfter
              before={{ src: `${A}/figjam_pools_v1.png`, alt: "My Pools v1", width: 1200, height: 780 }}
              after={{ src: `${A}/figjam_pools_v2.png`, alt: "My Pools v2", width: 1200, height: 780 }}
              bg="#f0f0f0"
            />
          </Wide>
          <Prose className="mt-4">
            <p className="cs-fg text-[14px] font-medium">My Pools: raw fractions → Tier vocabulary</p>
            <p className="cs-muted mt-1.5 text-[13.5px] leading-[1.65]">
              v1 exposed infrastructure notation (&quot;1/2x&quot;, &quot;4/6x&quot;) and an unexplained
              eligibility &quot;No.&quot; v2 renamed the column to Tier with plain labels, cut the
              over-technical columns, and turned the lock into a toggle with a tooltip stating exactly
              why. One vocabulary across both personas — an explained &quot;no&quot; reads as a rule, not a bug.
            </p>
          </Prose>

          <Wide className="mt-10">
            <BeforeAfter
              before={{ src: `${A}/figjam_marketplace_v1.png`, alt: "Marketplace v1", width: 1200, height: 780 }}
              after={{ src: `${A}/figjam_marketplace_v2.png`, alt: "Marketplace v2", width: 1200, height: 780 }}
              bg="#f0f0f0"
            />
          </Wide>
          <Prose className="mt-4">
            <p className="cs-fg text-[14px] font-medium">Marketplace: enough to order → enough to decide</p>
            <p className="cs-muted mt-1.5 text-[13.5px] leading-[1.65]">
              v1 listed region, GPU, tier, price. v2 added supplier size and live utilization %,
              visible before subscribing — because in a first-come-first-served model, a pool at 99%
              utilization is listed but practically unavailable. Utilization turns &quot;does this
              exist?&quot; into &quot;is this available for me?&quot;
            </p>
          </Prose>

          {/* Step 2 */}
          <div className="mt-16 md:mt-20">
            <Prose>
              <Kicker>Step 2 · Weeks 4–5</Kicker>
              <H2>Design exactly three things in Figma</H2>
              <div className="mt-5">
                <Body>
                  Only three artifacts were ever designed in high fidelity — deliberately. An agent
                  working from a token-based system and one fully-resolved reference screen produces
                  consistent output; an agent working from fifty mockups produces fifty
                  interpretations. Standard components were lifted from the existing codebase as-is;
                  only the genuinely new pieces were generated from Figma via MCP.
                </Body>
              </div>
            </Prose>
            <Wide className="mt-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { src: "figma_base_frame.png", cap: "1 · The nav shell — Mesh as a platform feature" },
                  { src: "figma_design_system.png", cap: "2 · The design system — tokens, tiers, components" },
                  { src: "figma_key_screen.png", cap: "3 · The key screen — Available Pools, fully resolved" },
                ].map((s) => (
                  <Figure key={s.src} src={`${A}/${s.src}`} alt={s.cap} width={1200} height={820} caption={s.cap} />
                ))}
              </div>
            </Wide>

            {/* Dot grid: 3 artifacts -> 50+ screens */}
            <Prose className="mt-8">
              <div className="cs-card rounded-2xl border p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="mono cs-accent text-[10px] uppercase tracking-[0.14em]">3 artifacts</span>
                  <span className="mono cs-dim text-[10px] uppercase tracking-[0.14em]">50+ shipped screens</span>
                </div>
                <div className="mt-5 grid grid-cols-9 gap-1.5 sm:grid-cols-[repeat(13,minmax(0,1fr))]">
                  {Array.from({ length: 53 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-[3px]"
                      style={{
                        backgroundColor: i < 3 ? "var(--accent)" : "color-mix(in srgb, var(--cs-fg) 12%, transparent)",
                      }}
                    />
                  ))}
                </div>
                <p className="cs-muted mt-4 text-[12.5px] leading-[1.6]">
                  Every gray square is a screen that shipped on the tokens, components, and patterns of
                  the three green ones — without its own mockup. Roughly 90% of the product assembled
                  from that shared set.
                </p>
              </div>
            </Prose>
          </div>

          {/* Step 3 */}
          <div className="mt-16 md:mt-20">
            <Prose>
              <Kicker>Step 3 · Before the build</Kicker>
              <H2>Ground the agent with an architecture brief</H2>
              <div className="mt-5">
                <Body>
                  Before any product code existed, our VP engineer wrote an architecture brief —
                  effectively onboarding for a very fast, very literal new teammate. It mapped how the
                  platform fits together and pointed at an existing product as the canonical pattern to
                  imitate.
                </Body>
              </div>
              <div
                className="mt-6 rounded-2xl border p-6"
                style={{
                  borderColor: "color-mix(in srgb, var(--accent) 28%, transparent)",
                  background: "color-mix(in srgb, var(--accent) 5%, transparent)",
                }}
              >
                <p className="cs-fg text-[15px] font-medium" style={grotesk}>
                  One rule carried outsized design weight: never hardcode a color.
                </p>
                <p className="cs-muted mt-2 text-[13.5px] leading-[1.65]">
                  Everything comes from design tokens, with every tier and status mapped to a token.
                  That discipline made visual drift structurally impossible — which is why the whole
                  product looks like it was designed by one hand.
                </p>
              </div>
            </Prose>
          </div>

          {/* Step 4 */}
          <div className="mt-16 md:mt-20">
            <Prose>
              <Kicker>Step 4 · Weeks 5–9</Kicker>
              <H2>Build in the loop — and fix what breaks</H2>
              <div className="mt-5">
                <Body>
                  I worked inside the build daily: reviewing generated code, testing flows, correcting
                  course. I wasn&apos;t reviewing screens in mockups — I was reviewing them in the
                  running product, applying design judgment at the moment problems appeared, not weeks
                  later in a QA pass. Three failures shaped how I now work with AI tooling:
                </Body>
              </div>
            </Prose>
            <Wide className="mt-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {FAILURES.map((f) => (
                  <div key={f.title} className="cs-card rounded-2xl border p-5">
                    <h4 className="cs-fg text-[14.5px] font-medium leading-snug" style={grotesk}>{f.title}</h4>
                    <p className="cs-muted mt-2 text-[13px] leading-[1.6]">{f.body}</p>
                  </div>
                ))}
              </div>
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── The Outcome (dark) ── */}
      <Section tone="dark" className="dot-grid">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>05 — The Outcome</Kicker>
            <H2>Shipped on deadline. Earning within months.</H2>
          </Prose>
          <Wide className="mt-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { big: "v1", label: "Shipped March 2026 — 10 weeks from kickoff, on the immovable date." },
                { big: "82 · 368", label: "Sign-ups and scanned leads at the CloudFest 2026 debut in Germany." },
                { big: "Month 1", label: "Revenue in the first month — real suppliers, real buyers, real settlements." },
              ].map((o) => (
                <div key={o.big} className="cs-card rounded-2xl border p-6">
                  <p className="cs-accent text-[30px] font-semibold tracking-[-0.02em]" style={grotesk}>{o.big}</p>
                  <p className="cs-muted mt-3 text-[13px] leading-[1.6]">{o.label}</p>
                </div>
              ))}
            </div>
          </Wide>
          <Wide className="mt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Figure src={`${A}/aimesh_supplier_pools.png`} alt="Supplier pool management" width={1200} height={780} />
              <Figure src={`${A}/aimesh_buyer_search.png`} alt="Buyer marketplace search" width={1200} height={780} />
            </div>
          </Wide>
        </div>
      </Section>

      {/* ── Lessons (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>06 — Lessons</Kicker>
            <H2>What I&apos;d bring to the next team.</H2>
          </Prose>
          <Wide className="mt-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LESSONS.map((l) => (
                <div key={l.n} className="cs-card rounded-2xl border p-6">
                  <span className="mono cs-accent text-[11px]">Lesson {l.n}</span>
                  <h3 className="cs-fg mt-2 text-[17px] font-medium leading-snug" style={grotesk}>{l.title}</h3>
                  <p className="cs-muted mt-2 text-[13.5px] leading-[1.65]">{l.body}</p>
                </div>
              ))}
            </div>
          </Wide>
        </div>
      </Section>

      <CaseFooter
        next={{
          href: "/work/canva-and-aws",
          kicker: "Amazon Nova × Canva · Gen AI",
          title: "Integrating Amazon Nova's Gen AI into Canva: designing AI-powered image editing.",
        }}
      />
    </div>
  );
}
