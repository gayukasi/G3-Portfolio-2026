"use client";

/* packet.ai's design system, in motion — a tilted diagonal strip of real console components.
   Everything below is rebuilt 1:1 from packet-ui (src/ui + features/console/styles/tokens):
   colours, radii and the brand gradient are the console tokens. */

const T = {
  canvas: "#0a0e16",
  surface: "#10151f",
  card: "#141a26",
  elevated: "#1b2231",
  border: "#242d3e",
  borderStrong: "#38445c",
  text: "#eef1f8",
  muted: "#9aa4b8",
  faint: "#828b9e",
  accent: "rgb(138 92 240)",
  accentFill: "#7d4fe8",
  accentText: "#a17af5",
  blue: "rgb(70 182 230)",
  live: "rgb(42 212 195)",
  pending: "rgb(224 165 58)",
  danger: "rgb(242 98 107)",
  teal600: "#0d9488",
  gradient: "linear-gradient(90deg, rgb(138 92 240), rgb(70 182 230))",
};
const sans = { fontFamily: "var(--font-instrument-sans), system-ui, sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace" } as React.CSSProperties;

const glow = (hex: string, a = 0.5) => `0 14px 34px -12px ${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}, 0 0 28px -10px ${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

/* ── components ── */
const Btn = ({ bg, color, border, children, shadow }: { bg: string; color: string; border?: string; children: React.ReactNode; shadow?: string }) => (
  <span className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[22px] font-semibold" style={{ ...sans, background: bg, color, border: border ?? "1px solid transparent", boxShadow: shadow }}>
    {children}
  </span>
);
const Pill = ({ c, children, outline = false }: { c: string; children: React.ReactNode; outline?: boolean }) => (
  <span className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[20px] font-medium" style={{ ...sans, color: c, background: outline ? "transparent" : `color-mix(in srgb, ${c} 14%, ${T.card})`, border: `1px solid color-mix(in srgb, ${c} ${outline ? 55 : 30}%, transparent)` }}>
    {children}
  </span>
);
const Dot = ({ c, live = false }: { c: string; live?: boolean }) => (
  <span className="relative flex h-3 w-3">
    {live ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: c }} /> : null}
    <span className="relative inline-flex h-3 w-3 rounded-full" style={{ background: c }} />
  </span>
);
const Chevron = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>;

const ITEMS: { c: string; el: React.ReactNode }[] = [
  {
    c: "#8a5cf0",
    el: (
      <Btn bg={T.gradient} color="#fff" shadow={glow("#8a5cf0", 0.7)}>
        Deploy H200 <span aria-hidden>→</span>
      </Btn>
    ),
  },
  { c: "#2ad4c3", el: <Pill c={T.live}><Dot c={T.live} live />Running</Pill> },
  { c: "#7d4fe8", el: <Btn bg={T.accentFill} color="#fff" shadow={glow("#7d4fe8")}>Create</Btn> },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-center gap-3 rounded-[10px] px-5 py-3" style={{ background: `color-mix(in srgb, ${T.accent} 12%, ${T.card})`, border: `1px solid color-mix(in srgb, ${T.accent} 45%, transparent)` }}>
        <span className="text-[22px] font-semibold" style={{ ...sans, color: T.text }}>Dynamic</span>
        <span className="text-[13px] font-semibold tracking-[0.12em]" style={{ ...mono, color: T.accentText }}>RECOMMENDED</span>
      </span>
    ),
  },
  { c: "#2ad4c3", el: <span className="inline-flex items-center gap-2 text-[20px]" style={{ ...mono, color: T.live }}><Dot c={T.live} />72 free</span> },
  { c: "#0d9488", el: <Btn bg={T.teal600} color="#fff" shadow={glow("#0d9488")}>Top up</Btn> },
  { c: "#e0a53a", el: <Pill c={T.pending}><Dot c={T.pending} />Sold out · deploy when available</Pill> },
  {
    c: "#46b6e6",
    el: (
      <span className="inline-flex items-center gap-14 rounded-[10px] px-5 py-3 text-[20px]" style={{ ...sans, background: T.surface, border: `1px solid ${T.border}`, color: T.text }}>
        <span className="flex items-center gap-3"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>Any region</span>
        <span style={{ color: T.muted }}><Chevron /></span>
      </span>
    ),
  },
  { c: "#2ad4c3", el: <Pill c={T.live} outline>−46% vs Dedicated</Pill> },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-center gap-1 rounded-[10px] p-1" style={{ background: T.surface, border: `1px solid ${T.border}` }}>
        {["1×", "2×", "4×", "8×"].map((g, k) => (
          <span key={g} className="flex items-center gap-2 rounded-[8px] px-4 py-2 text-[19px]" style={{ ...mono, color: k === 2 ? T.text : T.muted, background: k === 2 ? T.elevated : "transparent", border: k === 2 ? `1px solid ${T.borderStrong}` : "1px solid transparent" }}>
            {g}<span className="h-2 w-2 rounded-full" style={{ background: T.live }} />
          </span>
        ))}
      </span>
    ),
  },
  { c: "#9aa4b8", el: <Btn bg={T.surface} color={T.text} border={`1px solid ${T.border}`}>Cancel</Btn> },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-baseline gap-1.5" style={sans}>
        <span className="text-[46px] font-medium leading-none tracking-[-0.02em]" style={{ color: T.text }}>$14.76</span>
        <span className="text-[18px]" style={{ ...mono, color: T.muted }}>/hr</span>
      </span>
    ),
  },
  { c: "#e0a53a", el: <Pill c={T.pending}><Dot c={T.pending} />Starting</Pill> },
  {
    c: "#46b6e6",
    el: (
      <span className="inline-flex rounded-[10px] p-1" style={{ background: T.surface, border: `1px solid ${T.border}` }}>
        <span className="rounded-[8px] px-5 py-2 text-[20px] font-semibold" style={{ ...sans, color: T.text, background: T.elevated }}>Dynamic</span>
        <span className="rounded-[8px] px-5 py-2 text-[20px]" style={{ ...sans, color: T.muted }}>Dedicated</span>
      </span>
    ),
  },
  { c: "#9aa4b8", el: <Btn bg="transparent" color={T.muted}>View logs</Btn> },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-center rounded-[10px] px-5 py-3 text-[20px]" style={{ ...mono, background: T.surface, border: `1px solid ${T.accent}`, boxShadow: "0 0 0 3px rgb(138 92 240 / 0.22)", color: T.text }}>
        h200-4x-dynamic<span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse" style={{ background: T.accentText }} />
      </span>
    ),
  },
  { c: "#f2626b", el: <Btn bg={T.surface} color={T.danger} border={`1px solid color-mix(in srgb, ${T.danger} 45%, ${T.border})`}>Delete volume</Btn> },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-center gap-2">
        {["#a78bfa", "#8a5cf0", "#7d4fe8", "#2ad4c3", "#46b6e6", "#e0a53a", "#f2626b", "#38445c"].map((s) => (
          <span key={s} className="h-11 w-11 rounded-[10px]" style={{ background: s, boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.15)" }} />
        ))}
      </span>
    ),
  },
  { c: "#f2626b", el: <Pill c={T.danger}><Dot c={T.danger} />Setup failed</Pill> },  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex w-[420px] items-center justify-between rounded-[12px] px-5 py-3.5" style={{ ...sans, background: T.card, border: `1px solid ${T.border}`, borderLeft: `3px solid ${T.accent}` }}>
        <span className="flex flex-col">
          <span className="flex items-center gap-2 text-[21px] font-medium" style={{ color: T.text }}>NVIDIA H200<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="10" fill="#6b7cf0" /><path d="m8 12.5 2.6 2.5L16 9.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <span className="text-[14px]" style={{ ...mono, color: T.muted }}>141 GB · Hopper</span>
        </span>
        <span className="flex flex-col items-end">
          <span className="text-[20px]" style={{ ...mono, color: T.text }}>$3.69<span style={{ color: T.muted }}>/hr</span></span>
          <span className="flex items-center gap-1.5 text-[14px]" style={{ ...mono, color: T.live }}><span className="h-2 w-2 rounded-full" style={{ background: T.live }} />22 free</span>
        </span>
      </span>
    ),
  },
  {
    c: "#8a5cf0",
    el: (
      <span className="inline-flex items-center gap-3 rounded-[12px] py-2 pl-4 pr-2" style={{ background: T.surface, border: `1px solid ${T.border}` }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2" aria-hidden><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18M16 14.5h2" /></svg>
        <span className="text-[21px] font-semibold" style={{ ...mono, color: T.text }}>$1,284.60</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full text-[20px] text-white" style={{ background: T.accentFill }}>+</span>
      </span>
    ),
  },
  {
    c: "#46b6e6",
    el: (
      <span className="inline-flex w-[400px] flex-col gap-3 rounded-[14px] px-5 py-4" style={{ ...sans, background: T.card, border: `1px solid ${T.border}` }}>
        <span className="flex items-center justify-between text-[19px]" style={{ color: T.text }}>
          <span className="font-semibold">Launching 8 × B200</span>
          <span className="text-[14px]" style={{ ...mono, color: T.muted }}>~2 min</span>
        </span>
        <span className="h-2 overflow-hidden rounded-full" style={{ background: T.elevated }}>
          <span className="block h-full w-[62%] rounded-full" style={{ background: T.gradient }} />
        </span>
      </span>
    ),
  },
];

export default function PacketBadges({ className = "my-10 md:-mx-[10%] md:w-[120%]" }: { className?: string }) {
  const list = [...ITEMS, ...ITEMS]; // duplicated for a seamless loop
  return (
    <figure className={`relative overflow-hidden rounded-2xl ${className}`} style={{ height: 440, background: T.canvas }} aria-label="packet.ai design system components in motion">
      <style>{`
        @keyframes pb-drift { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -50%, 0); } }
        .pb-track { animation: pb-drift 46s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .pb-track { animation: none; } }
      `}</style>
      {/* console grid dots */}
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgb(255 255 255 / 0.07) 1.2px, transparent 1.2px)", backgroundSize: "20px 20px" }} />

      {/* tilted plane */}
      <div className="absolute left-1/2 top-1/2" style={{ transform: "translate(-34%, -50%) rotateX(52deg) rotateZ(-38deg)", transformStyle: "preserve-3d" }}>
        <div className="pb-track flex flex-col items-start gap-6">
          {list.map((x, n) => (
            <div key={n} style={{ filter: `drop-shadow(0 12px 26px ${x.c}55)` }}>
              {x.el}
            </div>
          ))}
        </div>
      </div>

      {/* fade into the section */}
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at center, transparent 38%, ${T.canvas} 88%)` }} />
    </figure>
  );
}
