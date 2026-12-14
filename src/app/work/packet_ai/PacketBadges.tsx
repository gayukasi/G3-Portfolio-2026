"use client";

/* packet.ai foundation badges, in motion — a tilted diagonal strip that keeps drifting.
   Every badge is a real packet.ai UI element; colours come from the packet purple/sky system. */

type Ico = "users" | "cpu" | "star" | "dot" | "clock" | "down" | "tag" | "chip" | "spark" | "bolt" | "sliders" | "bell" | "globe" | "wallet";
const BADGES: { t: string; c: string; i: Ico }[] = [
  { t: "Dynamic", c: "#8a5cf0", i: "users" },
  { t: "72 free", c: "#22c55e", i: "dot" },
  { t: "Dedicated", c: "#46b6e6", i: "cpu" },
  { t: "Recommended", c: "#a78bfa", i: "star" },
  { t: "Sold out", c: "#f59e0b", i: "clock" },
  { t: "−46% vs Dedicated", c: "#2dd4bf", i: "down" },
  { t: "Under $3/hr", c: "#38bdf8", i: "tag" },
  { t: "Hopper", c: "#9ca3af", i: "chip" },
  { t: "Featured", c: "#ec4899", i: "spark" },
  { t: "Serverless", c: "#6366f1", i: "bolt" },
  { t: "Blackwell", c: "#9ca3af", i: "chip" },
  { t: "Fine-tuning", c: "#fb923c", i: "sliders" },
  { t: "Deploy when available", c: "#f59e0b", i: "bell" },
  { t: "Any region", c: "#46b6e6", i: "globe" },
  { t: "Billed hourly", c: "#8a5cf0", i: "wallet" },
];

function Icon({ i }: { i: Ico }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const d: Record<Ico, React.ReactNode> = {
    users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6" /></>,
    cpu: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
    star: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z" />,
    dot: <><circle cx="12" cy="12" r="4" fill="currentColor" /><circle cx="12" cy="12" r="8.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    down: <><path d="m3 7 6 6 4-4 8 8" /><path d="M14 17h7v-7" /></>,
    tag: <><path d="M20 12 12 20l-9-9V3h8Z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
    chip: <><rect x="4" y="4" width="16" height="16" rx="3" /><rect x="9" y="9" width="6" height="6" rx="1" /></>,
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />,
    sliders: <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4" />,
    bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" /><path d="M10 21h4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10h18M16 14.5h2" /></>,
  };
  return <svg width="22" height="22" viewBox="0 0 24 24" {...p} aria-hidden>{d[i]}</svg>;
}

function Badge({ t, c, i, delay = 0 }: { t: string; c: string; i: Ico; delay?: number }) {
  return (
    <span
      className="pb-badge inline-flex w-max items-center gap-3 rounded-[14px] px-5 py-3 text-[26px] font-medium tracking-[-0.01em]"
      style={{
        color: c,
        background: `color-mix(in srgb, ${c} 16%, #0b0a12)`,
        border: `1px solid color-mix(in srgb, ${c} 34%, transparent)`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.03) inset, 0 14px 30px -14px ${c}88, 0 0 32px -10px ${c}aa`,
        textShadow: `0 0 14px ${c}99`,
        fontFamily: "var(--font-instrument-sans), sans-serif",
        animationDelay: `${delay}s`,
      }}
    >
      <Icon i={i} />
      {t}
    </span>
  );
}

export default function PacketBadges() {
  const list = [...BADGES, ...BADGES]; // duplicated for a seamless loop
  return (
    <figure className="relative my-10 overflow-hidden rounded-2xl bg-[#07060d] md:-mx-[10%] md:w-[120%]" style={{ height: 420 }} aria-label="packet.ai foundation badges in motion">
      <style>{`
        @keyframes pb-drift { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -50%, 0); } }
        @keyframes pb-lift { 0%, 70%, 100% { transform: translateZ(0); filter: brightness(1); } 80%, 90% { transform: translateZ(28px) translateY(-6px); filter: brightness(1.35); } }
        .pb-track { animation: pb-drift 38s linear infinite; }
        .pb-badge { animation: pb-lift 7.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .pb-track, .pb-badge { animation: none; } }
      `}</style>

      {/* tilted plane */}
      <div className="absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%) rotateX(52deg) rotateZ(-38deg)", transformStyle: "preserve-3d", perspective: 1200 }}>
        <div className="pb-track flex flex-col items-start gap-5" style={{ transformStyle: "preserve-3d" }}>
          {list.map((b, n) => (
            <div key={n} style={{ marginLeft: (n % 3) * 18 }}>
              <Badge {...b} delay={(n % BADGES.length) * 0.5} />
            </div>
          ))}
        </div>
      </div>

      {/* fade edges into the section */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 35%, #07060d 85%)" }} />
    </figure>
  );
}
