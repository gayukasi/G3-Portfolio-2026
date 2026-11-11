import type { Metadata } from "next";
import CardMarquee from "../CardMarquee";

export const metadata: Metadata = {
  title: "G3 — light/serif concept",
};

const serif = { fontFamily: "var(--font-instrument-serif), Georgia, serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;

export default function AltHero() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#eef3f9] text-[#1a2230]">
      {/* ── Cloud background ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #dfeaf7 0%, #eef3f9 42%, #f6f4ee 100%)" }} />
        <div className="absolute -left-20 top-24 h-72 w-[42rem] rounded-full bg-white/80 blur-3xl" />
        <div className="absolute right-0 top-10 h-64 w-[34rem] rounded-full bg-white/70 blur-3xl" />
        <div className="absolute left-1/3 top-52 h-56 w-[30rem] rounded-full bg-white/60 blur-3xl" />
        <div className="absolute bottom-24 left-10 h-52 w-[38rem] rounded-full bg-white/50 blur-3xl" />
      </div>

      {/* ── Nav ── */}
      <header className="relative z-10 mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 md:px-8">
        <img src="/images/g3-logo-dark.svg" alt="G3" style={{ height: 30, width: "auto" }} />
        <a
          href="mailto:gayathrikasilingam@gmail.com"
          className="rounded-full bg-[#1a2230] px-4 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-80"
        >
          Contact
        </a>
      </header>

      {/* ── Hero text ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 md:px-8">
        <div className="max-w-[1000px]">
          <p className="mb-5 text-[11px] uppercase tracking-[0.22em] text-[#5a7a6e]" style={mono}>
            AI Product Designer
          </p>
          <h1 className="text-[40px] leading-[1.05] tracking-[-0.01em] text-[#1a2230] md:text-[76px]" style={serif}>
            I&apos;m globally shaped, endlessly curious, and wired to learn fast.{" "}
            <span className="text-[#1a2230]/40">Making me an ideal team asset in this evolving AI era.</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="pulse-dot" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#0d9488]" style={mono}>
                Currently
              </span>
            </span>
            <span className="text-[15px] text-[#1a2230]/75">
              Working in <span style={serif} className="italic text-[#0d9488]">GPU infrastructure</span> at hosted.ai
            </span>
          </div>

          <p className="mt-4 text-[13px] text-[#1a2230]/55 md:text-[14px]">
            Open to <span className="text-[#0d9488]">Product Design</span> roles in{" "}
            <span className="text-[#0d9488]">AI&nbsp;infrastructure</span>.
          </p>
        </div>
      </div>

      {/* ── Glimpse cards ── */}
      <div className="relative z-10 shrink-0 pb-10 pt-10 md:pb-12 md:pt-14">
        <CardMarquee light />
      </div>
    </main>
  );
}
