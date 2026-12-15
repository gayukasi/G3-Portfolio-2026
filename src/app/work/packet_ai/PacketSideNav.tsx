"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RailCollapse, RailReopen } from "../rail";
import { BrandLogo } from "../mesh/ProcessFlow";

const sans = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;

/* Nav items — label + the section id they scroll to. */
const SECTIONS = [
  { id: "overview", label: "Overview & impact" },
  { id: "context", label: "Context & goals" },
  { id: "process", label: "Process: research & feedback" },
  { id: "deploy", n: "01", label: "One Click Deploy Flow" },
  { id: "data", n: "02", label: "Admin’s add new GPU flow" },
  { id: "branding", n: "03", label: "design.md" },
  { id: "business", n: "04", label: "Business driven micro-decisions" },
  { id: "learnings", label: "Learnings" },
];

const DEMO_URL = "https://packet-ui-refresh-demo.vercel.app/gayakasi-demo";
const ACCENT = "#8f84f2";

function VercelMark() {
  return <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M12 3 22 20H2Z" fill="#fff" /></svg>;
}

/* Constant left rail — the same pattern as the Mesh case study, in packet's dark/purple theme:
   case title, scroll-spy nav, a "what I did" summary and the demo link. */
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
    <>
    <RailReopen dark logo="/figma/g3-logo.svg" />
    <nav
      aria-label="Case study sections"
      className="rail-nav fixed left-0 top-0 z-[51] hidden h-screen w-[288px] flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-r border-white/[0.06] bg-[#0b0a12] px-9 pb-8 pt-0 shadow-[6px_0_24px_-12px_rgba(0,0,0,0.6)] xl:flex"
    >
      {/* G3 — top-left, aligned with the header row */}
      <Link href="/" aria-label="Home" className="flex h-[70px] shrink-0 items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/g3-logo.svg" alt="G3 — Gayathri Kasilingam" className="h-[34px] w-auto" />
      </Link>
      <RailCollapse dark />

      {/* packet.ai wordmark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figma/packet-logo.png" alt="packet.ai — a hosted.ai project" className="mt-8 h-[26px] w-auto self-start" />

      {/* case title */}
      <h2 style={sans} className="mt-4 max-w-[236px] text-[17px] font-semibold leading-[1.28] tracking-[-0.01em] text-white">
        Redesigning packet.ai into a self-serve inference product
      </h2>

      {/* scroll-spy nav */}
      <ul className="mt-6 flex flex-col">
        {SECTIONS.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(s.id)}
                aria-current={on ? "true" : undefined}
                style={{ ...sans, borderColor: on ? ACCENT : undefined }}
                className={`flex w-full items-start gap-2 border-l-2 py-[5px] pl-4 text-left text-[13px] leading-[1.35] transition-colors ${
                  on ? "text-white" : "border-white/10 text-white/45 hover:text-white/75"
                }`}
              >
                {s.n ? <span className="shrink-0 tabular-nums" style={{ color: on ? ACCENT : "rgba(255,255,255,0.3)" }}>{s.n}</span> : null}
                <span className={on ? "font-semibold" : "font-medium"}>{s.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* what I did */}
      <div className="mt-7 max-w-[236px]">
        <p style={mono} className="text-[12.5px] uppercase tracking-[0.1em] text-white">what i did</p>
        <div className="mt-3 h-px w-full bg-white/15" />
        <p style={sans} className="mt-3.5 text-[13.5px] font-medium leading-[19px] text-white/85">
          Research • Design • Branding • Front end
        </p>
        <span className="mt-3 inline-flex items-center gap-2 text-[13.5px] font-medium text-white/85" style={sans}>
          <span className="pulse-dot shrink-0" />
          Ongoing
        </span>
        <div className="mt-3.5 flex items-center">
          {[
            <BrandLogo key="figma" name="figma" h={16} />,
            <BrandLogo key="claude" name="claude" h={16} />,
            // eslint-disable-next-line @next/next/no-img-element
            <img key="mobbin" src="https://www.google.com/s2/favicons?domain=mobbin.com&sz=64" alt="" className="h-[17px] w-[17px] rounded-[4px] bg-white object-contain" loading="lazy" />,
            <span key="git" className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] bg-white"><BrandLogo name="git" h={13} /></span>,
            <VercelMark key="vercel" />,
          ].map((icon, i) => (
            <span
              key={i}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#17171f] shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
              style={{ marginLeft: i === 0 ? 0 : -9, zIndex: 10 - i }}
            >
              {icon}
            </span>
          ))}
        </div>
      </div>

      {/* demo */}
      <a
        href={DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={sans}
        className="mt-auto flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8a5cf0] to-[#46b6e6] px-4 py-3 text-[14px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(138,92,240,0.6)] transition-transform hover:scale-[1.02]"
      >
        View Demo <span aria-hidden>→</span>
      </a>
    </nav>
    </>
  );
}
