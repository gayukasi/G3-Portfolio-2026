import React from "react";
import CardMarquee from "./CardMarquee";

const serif = { fontFamily: "var(--font-playfair), Georgia, serif" } as React.CSSProperties;
const sans = { fontFamily: "var(--font-instrument-sans), system-ui, sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;

/* Light / serif / cloud hero — the chosen homepage direction. */
export default function LightHero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#dfeaf7] text-[#1a2230]">
      {/* ── Photo background (Unsplash, free license) ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <img src="/images/hero-bg.jpg" alt="" className="h-full w-full object-cover" style={{ objectPosition: "35% 42%" }} />
        {/* light scrim — keeps dark text legible, fades to light for the cards */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(247,249,252,0.12) 0%, rgba(247,249,252,0) 38%, rgba(247,246,241,0.30) 72%, rgba(247,246,241,0.60) 100%)" }}
        />
      </div>

      {/* ── Nav ── */}
      <header className="relative z-10 mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center">
          <img src="/images/g3-logo-dark.svg" alt="G3" style={{ height: 30, width: "auto" }} />
        </a>
        <div className="flex items-center gap-5">
          <a href="/about" className="hidden text-[13px] text-[#1a2230]/60 transition-colors hover:text-[#1a2230] sm:inline">
            about me
          </a>
          <a
            href="mailto:gayathrikasilingam@gmail.com"
            className="rounded-full bg-[#1a2230] px-4 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-80"
          >
            Contact
          </a>
        </div>
      </header>

      {/* ── Hero text + cards, centered together ── */}
      <div className="relative z-10 flex flex-1 flex-col justify-center gap-10 md:gap-12">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
          <div className="max-w-[760px]" style={sans}>
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#5a7a6e]" style={mono}>
              AI Product Designer
            </p>
            <h1 className="text-[28px] font-medium leading-[1.1] tracking-[-0.01em] text-[#1a2230] md:text-[50px]">
              I&apos;m <span style={serif} className="font-normal italic">globally shaped</span>, endlessly curious, and wired to learn fast.{" "}
              <span className="text-[#1a2230]/40">
                Making me an ideal team asset in this evolving{" "}
                <span style={serif} className="font-normal italic text-[#1a2230]/70">AI era</span>.
              </span>
            </h1>

            <p className="mt-6 text-[13px] text-[#1a2230]/55 md:text-[14px]">
              Open to <span className="text-[#0d9488]">Product Design</span> roles in{" "}
              <span className="text-[#0d9488]">AI&nbsp;infrastructure</span>.
            </p>
          </div>
        </div>

        {/* Glimpse cards */}
        <div className="shrink-0">
          <CardMarquee light />
        </div>
      </div>
    </section>
  );
}
