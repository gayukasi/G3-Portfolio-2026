"use client";

import { useEffect, useState } from "react";

const sans = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;

/* Nav items — label + the section id they scroll to. */
const SECTIONS = [
  { id: "overview", label: "Overview & impact" },
  { id: "context", label: "Context" },
  { id: "deploy", n: "01", label: "One Click Deploy Flow" },
  { id: "data", n: "02", label: "Admin’s add new GPU flow" },
  { id: "branding", n: "03", label: "design.md & guidelines" },
  { id: "research", n: "04", label: "Research on Inference UI best practices" },
  { id: "business", n: "05", label: "Business driven micro-decisions" },
  { id: "learnings", label: "Learnings" },
];

const DEMO_URL = "https://packet-ui-refresh-demo.vercel.app/gayakasi-demo";

/* Compact, bottom-left scroll-spy nav for the packet.ai case study + a View Demo CTA. */
export default function PacketSideNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 160;
      let idx = 0;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Case study sections"
      className="fixed bottom-6 left-6 z-40 hidden w-[252px] flex-col rounded-2xl border border-white/10 bg-[#0d0c14]/85 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl 2xl:flex"
    >
      <ul className="flex flex-col">
        {SECTIONS.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(s.id)}
                aria-current={on ? "true" : undefined}
                style={sans}
                className={`flex w-full items-start gap-2 border-l-2 py-[7px] pl-3 text-left text-[12.5px] leading-[1.35] transition-colors ${
                  on ? "border-[#8f84f2] text-white" : "border-white/10 text-white/40 hover:text-white/70"
                }`}
              >
                {s.n ? (
                  <span className={`shrink-0 tabular-nums ${on ? "text-[#8f84f2]" : "text-white/30"}`}>{s.n}</span>
                ) : null}
                <span className={on ? "font-semibold" : "font-medium"}>{s.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <a
        href={DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={sans}
        className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8a5cf0] to-[#46b6e6] px-4 py-3 text-[14px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(138,92,240,0.6)] transition-transform hover:scale-[1.02]"
      >
        View Demo <span aria-hidden>→</span>
      </a>
    </nav>
  );
}
