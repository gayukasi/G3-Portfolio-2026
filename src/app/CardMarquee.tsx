import React from "react";

/* Auto-scrolling strip of square "glimpse" cards, each with a CSS micro-animation.
   Theme-aware via CSS vars (--mc-accent, --mc-dim). Pure CSS, no JS.
   Swap any scene for a real prototype (img / video / iframe) later. */

function Card({ light, label, children }: { light: boolean; label: string; children: React.ReactNode }) {
  return (
    <div
      className={`relative flex aspect-square w-[clamp(260px,23vw,400px)] shrink-0 flex-col overflow-hidden rounded-2xl border ${
        light ? "border-black/10 bg-white" : "border-white/10 bg-[#141416]"
      }`}
    >
      <div className="flex flex-1 items-center justify-center">{children}</div>
      <span className={`mono absolute bottom-3 left-3.5 text-[9px] uppercase tracking-[0.16em] ${light ? "text-black/40" : "text-white/40"}`}>
        {label}
      </span>
    </div>
  );
}

const AC = "var(--mc-accent)";
const DIM = "var(--mc-dim)";

// 1 · prototyping — click ripple
const Ripple = () => (
  <span className="relative flex h-10 w-10 items-center justify-center">
    <span className="absolute inset-0 rounded-full mc-ripple" style={{ background: AC }} />
    <span className="absolute inset-0 rounded-full mc-ripple" style={{ background: AC, ["--delay" as string]: "1.1s" }} />
    <span className="h-2.5 w-2.5 rounded-full" style={{ background: AC }} />
  </span>
);

// 2 · impact — growing bars
const Bars = () => (
  <span className="flex h-12 items-end gap-1.5">
    {[0, 0.2, 0.4, 0.15].map((d, i) => (
      <span key={i} className="mc-bars w-2 rounded-sm" style={{ height: "100%", background: AC, ["--delay" as string]: `${d}s` }} />
    ))}
  </span>
);

// 3 · interaction — toggle
const Toggle = () => (
  <span className="relative flex h-6 w-12 items-center rounded-full border px-1" style={{ borderColor: DIM, background: DIM }}>
    <span className="mc-toggle h-4 w-4 rounded-full" style={{ background: AC }} />
  </span>
);

// 4 · systems — floating boxes
const Boxes = () => (
  <span className="relative block h-14 w-14">
    {[
      { l: "0%", t: "10%", s: 14, o: 1, d: "0s" },
      { l: "55%", t: "0%", s: 10, o: 0.6, d: "0.5s" },
      { l: "60%", t: "50%", s: 16, o: 0.85, d: "0.9s" },
      { l: "10%", t: "58%", s: 11, o: 0.45, d: "0.3s" },
    ].map((b, i) => (
      <span key={i} className="floatbox absolute rounded-[4px]" style={{ left: b.l, top: b.t, width: b.s, height: b.s, background: AC, opacity: b.o, ["--delay" as string]: b.d }} />
    ))}
  </span>
);

// 5 · design eng — code lines + caret
const Code = () => (
  <span className="flex flex-col gap-1.5 font-mono text-[9px]">
    <span className="flex gap-1"><i className="h-1.5 w-6 rounded-full" style={{ background: AC }} /><i className="h-1.5 w-8 rounded-full" style={{ background: DIM }} /></span>
    <span className="flex gap-1 pl-3"><i className="h-1.5 w-10 rounded-full" style={{ background: DIM }} /></span>
    <span className="flex items-center gap-1 pl-3"><i className="h-1.5 w-5 rounded-full" style={{ background: DIM }} /><i className="mc-caret h-3 w-[2px]" style={{ background: AC }} /></span>
  </span>
);

// 6 · visual — color swatch cycle
const Swatch = () => (
  <span className="flex gap-1.5">
    <span className="mc-swatch h-10 w-10 rounded-lg" />
    <span className="flex flex-col gap-1.5">
      <span className="h-[18px] w-10 rounded-md" style={{ background: DIM }} />
      <span className="h-[18px] w-10 rounded-md" style={{ background: DIM, opacity: 0.6 }} />
    </span>
  </span>
);

// 7 · ship & test — check draws
const Check = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={DIM} strokeWidth="1.5" />
    <path className="mc-check" d="M7 12.5l3.2 3.2L17 9" stroke={AC} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 8 · in motion — bouncing dots
const Dots = () => (
  <span className="flex items-center gap-1.5">
    {[0, 0.15, 0.3].map((d, i) => (
      <span key={i} className="mc-dot h-2.5 w-2.5 rounded-full" style={{ background: AC, ["--delay" as string]: `${d}s` }} />
    ))}
  </span>
);

const CARDS = [
  { label: "Prototype", scene: <Ripple /> },
  { label: "Impact", scene: <Bars /> },
  { label: "Interaction", scene: <Toggle /> },
  { label: "Systems", scene: <Boxes /> },
  { label: "Design Eng", scene: <Code /> },
  { label: "Visual", scene: <Swatch /> },
  { label: "Ship & Test", scene: <Check /> },
  { label: "In Motion", scene: <Dots /> },
];

export default function CardMarquee({ light = false }: { light?: boolean }) {
  const loop = [...CARDS, ...CARDS];
  const vars = {
    ["--mc-accent" as string]: light ? "#0d9488" : "#34d399",
    ["--mc-dim" as string]: light ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.2)",
  } as React.CSSProperties;
  return (
    <div
      className="marquee-wrap w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
      style={vars}
    >
      <div className="marquee-track flex gap-4 px-5">
        {loop.map((c, i) => (
          <Card key={i} light={light} label={c.label}>
            {c.scene}
          </Card>
        ))}
      </div>
    </div>
  );
}
