"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RailCollapse, RailReopen } from "../rail";
import { BrandLogo, type LogoName } from "./ProcessFlow";

const sans = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;

/* Nav items — label + the section id they scroll to (matches Figma node 331:859). */
const SECTIONS = [
  { id: "top", label: "overview" },
  { id: "impact", label: "impact & Cloudfest 2026’" },
  { id: "problem", label: "what are we solving" },
  { id: "constraints", label: "challenges & constraints" },
  { id: "process", label: "my AI-native process" },
  { id: "solution", label: "solution" },
  { id: "lessons", label: "learnings" },
];

const STEP = 29; // row height (20px) + gap (9px)
const TOOLS: LogoName[] = ["claude", "figma", "atlassian", "figjam", "git"];
const TOOL_LABEL: Partial<Record<LogoName, string>> = {
  figma: "Figma MCP",
  figjam: "FigJam",
  claude: "Claude Code",
  git: "Git",
  atlassian: "Atlassian MCP",
};

/* Constant left rail — case title, scroll-spy nav, and a "what I did" summary. */
export default function MeshSideNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140; // just under the sticky header
      let idx = 0;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) idx = i;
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
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
    <RailReopen logo="/images/g3-logo-dark.svg" />
    <nav
      aria-label="Case study sections"
      className="rail-nav fixed left-0 top-0 z-[51] hidden h-screen w-[288px] flex-col overflow-y-auto border-r border-black/[0.06] bg-white px-9 pb-10 pt-0 shadow-[6px_0_24px_-12px_rgba(16,24,40,0.18)] xl:flex"
    >
      {/* G3 — top-left, aligned with the header row */}
      <Link href="/" aria-label="Home" className="flex h-16 shrink-0 items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/g3-logo-dark.svg" alt="G3 — Gayathri Kasilingam" className="h-7 w-auto" />
      </Link>
      <RailCollapse />

      {/* hosted.ai wordmark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/figma/hostedai-logo-white.svg"
        alt="hosted.ai"
        className="mt-[84px] h-[26px] w-auto self-start"
        style={{ filter: "brightness(0)" }}
      />

      {/* case title */}
      <h2
        style={sans}
        className="mt-6 max-w-[236px] text-[18px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#16181d]"
      >
        Designing a GPU marketplace from zero to revenue in 10 weeks
      </h2>

      {/* scroll-spy nav */}
      <div className="relative mt-8 pl-7">
        {/* track + moving green indicator */}
        <span className="pointer-events-none absolute left-0 top-[2px] w-[1.5px] bg-[#e4e4e4]" style={{ height: SECTIONS.length * STEP - 9 }} />
        <span
          className="pointer-events-none absolute left-0 w-[2px] rounded-full bg-[#16a34a] transition-[top] duration-300 ease-out"
          style={{ top: active * STEP + 2, height: 16 }}
        />
        <ul className="flex flex-col gap-[9px]">
          {SECTIONS.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={on ? "true" : undefined}
                  style={sans}
                  className={`block text-left text-[14px] leading-[20px] transition-colors ${
                    on ? "font-semibold text-[#16a34a]" : "font-medium text-[#16181d] hover:text-black/60"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* what I did */}
      <div className="mt-10 max-w-[236px]">
        <p style={mono} className="text-[12.5px] uppercase tracking-[0.1em] text-black">
          what i did
        </p>
        <div className="mt-3 h-px w-full bg-black/15" />
        <p style={sans} className="mt-[18px] text-[14px] font-medium leading-[20px] text-[#16181d]">
          0 → 1 • B2B Marketplace, AI Infra MCP-driven build • Shipped by me
        </p>
        <div className="mt-[18px] flex items-center">
          {TOOLS.map((t, i) => (
            <span
              key={t}
              title={TOOL_LABEL[t]}
              aria-label={TOOL_LABEL[t]}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-transform hover:z-20 hover:-translate-y-0.5"
              style={{ marginLeft: i === 0 ? 0 : -9, zIndex: 10 - i }}
            >
              <BrandLogo name={t} h={18} />
            </span>
          ))}
        </div>
      </div>
    </nav>
    </>
  );
}
