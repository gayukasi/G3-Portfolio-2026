import React from "react";
import CardMarquee from "./CardMarquee";

const dm = { fontFamily: "var(--font-instrument-sans), system-ui, sans-serif" } as React.CSSProperties;
const serif = { fontFamily: "var(--font-playfair), Georgia, serif" } as React.CSSProperties;

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

/* Light / serif / cloud hero — white-on-sky direction (from Figma "simplified"). */
export default function LightHero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#17212f] text-white">
      {/* ── Photo background ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <img src="/images/hero-bg.jpg" alt="" className="h-full w-full object-cover" style={{ objectPosition: "35% 42%" }} />
        {/* flat darkening + top scrim so white nav/headline stay legible */}
        <div className="absolute inset-0" style={{ background: "rgba(14,20,30,0.30)" }} />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(14,20,30,0.50) 0%, rgba(14,20,30,0.12) 34%, rgba(14,20,30,0) 60%)" }}
        />
      </div>

      {/* ── Nav ── */}
      <header className="relative z-10 mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center">
          <img src="/images/g3-logo.svg" alt="G3" style={{ height: 30, width: "auto" }} />
        </a>
        <nav className="flex items-center gap-3 md:gap-4">
          <a href="/about" className="hidden text-[13px] text-white/80 transition-colors hover:text-white sm:inline">
            About Me
          </a>
          <a href="#work" className="hidden text-[13px] text-white/80 transition-colors hover:text-white sm:inline">
            Work
          </a>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <CopyIcon />
            Copy Email
          </button>
          <a
            href="/resume"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#1a2230] transition hover:opacity-90"
          >
            <FileIcon />
            View Resume
          </a>
        </nav>
      </header>

      {/* ── Hero text + cards ── */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-10 md:gap-12">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <div className="max-w-[1120px]" style={dm}>
            <h1 className="text-[30px] font-medium leading-[1.12] tracking-[-0.01em] text-white md:text-[50px]">
              An <span style={serif} className="font-normal italic">endlessly curious</span> builder shipping interfaces that looked{" "}
              <span style={serif} className="font-normal italic">cared&nbsp;for</span>, while embracing AI as a core creative partner.
            </h1>

            <p style={serif} className="mt-6 text-[15px] italic text-white/85 md:text-[16px]">
              Open for product design roles, 📍San&nbsp;Francisco
            </p>
          </div>
        </div>

        {/* Glimpse cards (placeholder strip — replaced by About + project columns next) */}
        <div className="shrink-0">
          <CardMarquee light />
        </div>
      </div>
    </section>
  );
}
