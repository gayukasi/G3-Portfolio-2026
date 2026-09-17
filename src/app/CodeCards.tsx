"use client";

import { useState } from "react";

/* Parley-style expanding cards for the About page "I code" story.
   Hover (or tap) a card → it expands and reveals a floating mini-illustration
   plus the copy. Accent is the G3-logo blue. */

const BLUE = "#05BFF2";

// A scattered, gently-floating field of accent squares (the shared motif).
function FloatField() {
  const boxes = [
    { l: "18%", t: "20%", s: 26, o: 0.9, r: -6, d: 4.2, dl: 0 },
    { l: "58%", t: "14%", s: 18, o: 0.5, r: 8, d: 5.0, dl: 0.4 },
    { l: "72%", t: "34%", s: 30, o: 1, r: -3, d: 3.6, dl: 0.8 },
    { l: "34%", t: "42%", s: 16, o: 0.35, r: 10, d: 4.8, dl: 0.2 },
    { l: "50%", t: "56%", s: 24, o: 0.75, r: 4, d: 4.0, dl: 1.1 },
    { l: "20%", t: "62%", s: 20, o: 0.55, r: -8, d: 5.2, dl: 0.6 },
    { l: "78%", t: "62%", s: 15, o: 0.4, r: 6, d: 4.4, dl: 0.9 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {boxes.map((b, i) => (
        <span
          key={i}
          className="floatbox absolute rounded-[5px]"
          style={
            {
              left: b.l,
              top: b.t,
              width: b.s,
              height: b.s,
              background: BLUE,
              opacity: b.o,
              ["--r" as string]: `${b.r}deg`,
              ["--dur" as string]: `${b.d}s`,
              ["--delay" as string]: `${b.dl}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

// Small floating "UI chip" shown on the active card — themed per step.
function Chip({ step }: { step: number }) {
  const shell =
    "absolute left-6 top-6 w-[200px] rounded-xl bg-white p-3 shadow-[0_18px_40px_-12px_rgba(4,20,40,0.35)] ring-1 ring-black/[0.06]";
  const bar = (w: string, c = "#e7e5e0") => (
    <span className="block h-2 rounded-full" style={{ width: w, background: c }} />
  );
  const check = (label: string, done = true) => (
    <span className="flex items-center gap-2 text-[11px] text-[#33353b]">
      <span
        className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] text-[9px] text-white"
        style={{ background: done ? BLUE : "#d7d5cf" }}
      >
        {done ? "✓" : ""}
      </span>
      {label}
    </span>
  );

  if (step === 0)
    return (
      <div className={shell}>
        <span className="mono text-[9px] uppercase tracking-[0.16em] text-[#9a9a98]">design system</span>
        <div className="mt-2 flex gap-1.5">
          {[BLUE, "#0d9488", "#16181d", "#e7e5e0"].map((c) => (
            <span key={c} className="h-5 w-5 rounded-md" style={{ background: c }} />
          ))}
        </div>
        <div className="mt-2.5 flex flex-col gap-1.5">
          {bar("90%")}
          {bar("60%")}
          {bar("72%", BLUE)}
        </div>
      </div>
    );
  if (step === 1)
    return (
      <div className={`${shell} font-mono`}>
        <span className="mono text-[9px] uppercase tracking-[0.16em] text-[#9a9a98]">Card.tsx</span>
        <div className="mt-2 flex flex-col gap-1 text-[10px] leading-[1.5]">
          <span><span style={{ color: BLUE }}>const</span> <span className="text-[#16181d]">Card</span> = () =&gt; {"{"}</span>
          <span className="pl-3 text-[#7a7a78]">return &lt;<span style={{ color: "#0d9488" }}>section</span> /&gt;</span>
          <span>{"}"}</span>
        </div>
      </div>
    );
  if (step === 2)
    return (
      <div className={shell}>
        <span className="mono text-[9px] uppercase tracking-[0.16em] text-[#9a9a98]">deploy</span>
        <div className="mt-2.5 flex flex-col gap-1.5">
          {check("build passed")}
          {check("preview live")}
          {check("promoted to prod", false)}
        </div>
      </div>
    );
  return (
    <div className={shell}>
      <span className="mono text-[9px] uppercase tracking-[0.16em] text-[#9a9a98]">tests</span>
      <div className="mt-2.5 flex flex-col gap-1.5">
        {check("renders + a11y")}
        {check("interactions")}
        <span className="mt-0.5 text-[11px] font-semibold" style={{ color: BLUE }}>42 passing</span>
      </div>
    </div>
  );
}

const STEPS = [
  { n: "01", title: "Design it", desc: "From FigJam structure to Figma systems — I shape the vocabulary and the visual language before a single line of code." },
  { n: "02", title: "Code it", desc: "React, TypeScript, Tailwind. I build the real thing — production components, not just mockups to hand off." },
  { n: "03", title: "Ship it", desc: "Deployed, wired, and live. I take features across the finish line, not to a redline doc." },
  { n: "04", title: "Run the tests", desc: "I review, test, and correct — daily. Design judgment stays in the loop, in the code." },
];

export default function CodeCards() {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* section heading */}
      <div className="mb-5 flex items-end justify-between">
        <p className="text-[20px] font-semibold text-[#16181d] md:text-[24px]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
          I design it, code it, ship it — and <span style={{ color: BLUE }}>run the tests.</span>
        </p>
        <span className="mono hidden text-[10px] uppercase tracking-[0.14em] text-[#9a9a98] sm:block">
          hands-on in the frontend
        </span>
      </div>

      {/* desktop: horizontal accordion */}
      <div className="hidden h-[440px] gap-3 md:flex">
        {STEPS.map((s, i) => {
          const on = active === i;
          return (
            <button
              key={s.n}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={on}
              className="group relative overflow-hidden rounded-3xl text-left outline-none transition-[flex-grow] duration-500 ease-out"
              style={{
                flexGrow: on ? 2.6 : 1,
                flexBasis: 0,
                background: on ? "#ffffff" : "#efede7",
                boxShadow: on ? "0 24px 60px -24px rgba(4,20,40,0.28)" : "none",
                outline: on ? `1px solid ${BLUE}` : "1px solid rgba(0,0,0,0.06)",
                outlineOffset: -1,
              }}
            >
              <FloatField />
              {on ? <Chip step={i} /> : null}

              {/* big faded index (collapsed state) */}
              <span
                className="pointer-events-none absolute left-5 top-3 select-none text-[64px] font-semibold leading-none tracking-[-0.03em] transition-opacity duration-300"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif", color: "rgba(22,24,29,0.10)", opacity: on ? 0 : 1 }}
              >
                {s.n}
              </span>

              {/* bottom copy */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="mono text-[10px] tracking-[0.14em]" style={{ color: on ? BLUE : "#9a9a98" }}>
                  {s.n}
                </span>
                <h4 className="mt-1 text-[20px] font-semibold leading-[1.15] text-[#16181d] md:text-[22px]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                  {s.title}
                </h4>
                <p
                  className="mt-2 max-w-[340px] text-[13px] leading-[1.6] text-[#55565d] transition-all duration-300"
                  style={{ opacity: on ? 1 : 0, maxHeight: on ? 120 : 0 }}
                >
                  {s.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* mobile: stacked cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className="relative h-[200px] overflow-hidden rounded-3xl bg-white p-5"
            style={{ outline: "1px solid rgba(0,0,0,0.06)", outlineOffset: -1 }}
          >
            <FloatField />
            <Chip step={i} />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="mono text-[10px] tracking-[0.14em]" style={{ color: BLUE }}>{s.n}</span>
              <h4 className="mt-1 text-[19px] font-semibold text-[#16181d]" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>{s.title}</h4>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#55565d]">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
