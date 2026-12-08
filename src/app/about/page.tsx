import SiteHeader from "../SiteHeader";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const A = "/about";
const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;

export const metadata: Metadata = {
  title: "About — Gayathri Kasilingam",
  description:
    "About Gayathri Kasilingam (call me G3?) — Product Designer & Design Engineer bringing users, tech & businesses together. Masters in Design & HCI, ex-CS engineer, artist & doodler.",
};

const DESCRIPTORS = [
  { title: "Product Designer & Design Engineer", sub: "Bringing users, tech & businesses together." },
  { title: "Masters grad in Design & HCI", sub: "From the University of Washington — one of the most competitive programs." },
  { title: "Computer Science Engineer", sub: "Ex-engineer, which gives me a strong technical grasp." },
  { title: "Artist / Doodler", sub: "Helps me storytell & create impact via these mediums." },
];

/* Hero collage — 3 cols x 4 rows, fully packed (no holes):
   A B B / C B B / D E F / D E G */
const COLLAGE = [
  { src: "7ig0lpLKXDI4EvQ51WsUmNtm14.jpg", span: "" },
  { src: "j059s5L0kjxMFnpbGBgzr55f9VQ.jpg", span: "col-span-2 row-span-2" },
  { src: "VXcoVGSLvXDZ6p9Z35sGni15HU.jpg", span: "" },
  { src: "MtcouwvxSFXyaoBIyit9EO8sqbE.jpg", span: "row-span-2" },
  { src: "LVfiQuJnT4x21PIljsIsG1CqGU.jpg", span: "row-span-2" },
  { src: "ax4fMGSOv9loso3RAqpnK445IE.jpg", span: "" },
  { src: "YJyUrlB4P1PeDJE3xU777dx0sIQ.jpg", span: "", pos: "50% 62%" },
];

const PRESS = [
  { src: "/images/femina-logo.png", w: 90 },
  { src: "/images/featured-logo5.png", w: 104 },
  { src: "/images/featured-logo6.png", w: 78 },
];

const TOOLS = ["Claude Code", "Figma MCP", "Paper", "Penpot", "Figma", "Cursor"];

/* An image bento tile that fills its cell, with an optional caption overlay. */
function BentoImg({
  src,
  title,
  sub,
  priority = false,
  className = "",
}: {
  src: string;
  title?: string;
  sub?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl outline outline-1 -outline-offset-1 outline-black/10 ${className}`}
    >
      <Image
        src={`${A}/${src}`}
        alt={title ?? ""}
        width={900}
        height={900}
        unoptimized
        priority={priority}
        className="h-full w-full object-cover"
      />
      {title || sub ? (
        <>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.15) 52%, transparent 80%)" }}
          />
          <div className="absolute inset-x-0 bottom-0 p-5">
            {title ? (
              <p className="text-[17px] font-medium leading-[1.2] text-white" style={grotesk}>{title}</p>
            ) : null}
            {sub ? <p className="mt-1 text-[12.5px] leading-[1.45] text-white/75">{sub}</p> : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ ["--accent" as string]: "#0d9488" } as React.CSSProperties}
    >
      <SiteHeader mode="light" />

      {/* ══ INTRO (not bento) ══ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1100px] items-start gap-10 px-5 pb-14 pt-14 md:grid-cols-[1fr_0.85fr] md:gap-14 md:px-8 md:pb-20 md:pt-20">
          {/* Left — text */}
          <div>
            <h1
              className="text-[40px] font-medium leading-[1.02] tracking-[-0.03em] text-[#16181d] md:text-[56px]"
              style={grotesk}
            >
              Welcome.{" "}
              {/* the homepage's sky, clipped into the letters */}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "url(/figma/sky-poster.jpg)",
                  backgroundSize: "150% auto",
                  backgroundPosition: "38% 30%",
                  WebkitBackgroundClip: "text",
                  WebkitTextStroke: "0.5px rgba(30,70,150,0.35)",
                  filter: "drop-shadow(0 1px 1px rgba(15,45,110,0.22))",
                }}
              >
                வணக்கம்.
              </span>
            </h1>
            <p className="mt-4 text-[15px] text-[#55565d]">
              About Gayathri Kasilingam — call me <span className="font-medium text-[#16181d]">G3</span>?
            </p>

            <div className="my-8 h-px w-full bg-black/10" />

            <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
              {DESCRIPTORS.map((d) => (
                <div key={d.title}>
                  <p className="text-[15px] font-medium text-[#16181d]" style={grotesk}>{d.title}</p>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#55565d]">{d.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <span className="mono text-[10px] uppercase tracking-[0.2em] text-[#8b8c92]">Featured in</span>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
                {PRESS.map((p) => (
                  <Image
                    key={p.src}
                    src={p.src}
                    alt="Press logo"
                    width={p.w}
                    height={28}
                    style={{ width: p.w, height: "auto" }}
                    className="opacity-50 grayscale transition-opacity hover:opacity-90"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right — photo collage */}
          <div className="grid auto-rows-[92px] grid-cols-3 gap-3 md:auto-rows-[104px]">
            {COLLAGE.map((p, i) => (
              <div
                key={p.src}
                className={`overflow-hidden rounded-2xl outline outline-1 -outline-offset-1 outline-black/10 ${p.span}`}
              >
                <Image
                  src={`${A}/${p.src}`}
                  alt=""
                  width={600}
                  height={600}
                  unoptimized
                  priority={i < 3}
                  className="h-full w-full object-cover"
                  style={"pos" in p ? { objectPosition: p.pos } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ BENTO — the dense info block ══ */}
      <section className="bg-[#fafafa]">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-5 pb-20 pt-6 md:px-8 md:pb-28">
          {/* Row 1 — education / background / craft */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <BentoImg
              src="02u1E78Wis87zCuAJaxz4GfvLKw.png"
              title="Masters in HCI + Design"
              sub="Built a strong UX foundation that helps me thrive in this AI era."
              className="h-[360px] md:h-[420px]"
              priority
            />
            <BentoImg
              src="PsOXP61R5k6JwNqgGU0RM0eY1GI.png"
              title="Computer Science graduate"
              sub="Your engineer's biggest advocate — with a real technical grasp."
              className="h-[360px] md:h-[420px]"
            />
            <BentoImg
              src="BunSyKHbhGmFgKavSzvzc02xlIo.png"
              title="Art, visual design & doodling"
              sub="As a UXer, I tell impactful stories through these mediums."
              className="h-[360px] md:h-[420px]"
            />
          </div>

          {/* Row 2 — brands (light) + international (dark) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.15fr]">
            <div className="flex h-[280px] flex-col justify-between rounded-3xl bg-white p-6 outline outline-1 -outline-offset-1 outline-black/10 md:h-[300px]">
              <div>
                <p className="text-[18px] font-medium text-[#16181d]" style={grotesk}>brands I&apos;ve worked with</p>
                <p className="mt-1.5 text-[13px] text-[#55565d]">a wide range of skills across domains</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                {[
                  { src: "gj3RJUhbqUrr9ai0sOINhvilqHI.png", h: 22 },
                  { src: "Kb9Zn3DrtSQ3GUPC8vp4cSeOIJc.png", h: 34 },
                  { src: "BN9PbIxofEojmDkOJXnWtecZHqA.png", h: 34 },
                  { src: "8pdizIwZblzly4JncUZAB9c09xM.png", h: 40 },
                ].map((b) => (
                  <Image
                    key={b.src}
                    src={`${A}/${b.src}`}
                    alt="Brand"
                    width={120}
                    height={b.h}
                    unoptimized
                    style={{ height: b.h, width: "auto" }}
                    className="opacity-80 grayscale transition-opacity hover:opacity-100"
                  />
                ))}
              </div>
            </div>
            <div className="relative h-[280px] overflow-hidden rounded-3xl bg-[#16181d] md:h-[300px]">
              <Image
                src={`${A}/Q0UkT4da9DnaKpYnjRKeHNaeD4g.jpg`}
                alt=""
                width={1000}
                height={620}
                unoptimized
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(22,24,29,0.9) 0%, rgba(22,24,29,0.25) 55%, transparent 85%)" }}
              />
              <p className="absolute bottom-5 left-6 max-w-[280px] text-[19px] font-medium leading-[1.25] text-white" style={grotesk}>
                I bring international experiences into my design craft
              </p>
            </div>
          </div>

          {/* Row 3 — rescue dog composite + Republic Day */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.5fr_1fr]">
            <div className="grid grid-cols-2 gap-4">
              <BentoImg
                src="ihiHs04paK34Br2oK6tEmA4do.png"
                title="Rescue dog mom"
                sub="who rescued who?"
                className="h-[300px] md:h-[320px]"
              />
              <BentoImg
                src="yzYkUXEmjAjwkSSemlmhJSb9y4.png"
                title="my pet Veera"
                sub="my handicapped little fighter"
                className="h-[300px] md:h-[320px]"
              />
            </div>
            <BentoImg
              src="gSnzSMj8hGve8a7OL9CUSAnSEno.jpg"
              title="Special Invitee — India's 75th Republic Day"
              sub="New Delhi · Jan '24 🇮🇳"
              className="h-[300px] md:h-[320px]"
            />
          </div>

          {/* Row 4 — how I work (tools / writing) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex h-[220px] flex-col justify-between rounded-3xl bg-white p-6 outline outline-1 -outline-offset-1 outline-black/10">
              <p className="text-[16px] font-medium leading-[1.3] text-[#16181d]" style={grotesk}>
                However many tools come, I love experimenting.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TOOLS.map((t) => (
                  <span key={t} className="rounded-full border border-black/10 px-2.5 py-1 text-[11px] text-[#55565d]">{t}</span>
                ))}
              </div>
            </div>
            <div
              className="flex h-[220px] flex-col justify-between rounded-3xl p-6"
              style={{ background: "color-mix(in srgb, var(--accent) 9%, #ffffff)", outline: "1px solid color-mix(in srgb, var(--accent) 22%, transparent)", outlineOffset: "-1px" }}
            >
              <p className="text-[16px] font-medium leading-[1.3] text-[#16181d]" style={grotesk}>
                Most ideas still start on paper.
              </p>
              <a href="https://gayathrikasilingam.substack.com" target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium" style={{ color: "var(--accent)" }}>Read the Substack →</a>
            </div>
          </div>

          {/* Closing tile */}
          <div className="relative h-[380px] overflow-hidden rounded-3xl outline outline-1 -outline-offset-1 outline-black/10 md:h-[440px]">
            <Image
              src={`${A}/FrklBCfpD2fqTkxxnK1QT1fTM.png`}
              alt=""
              width={1400}
              height={882}
              unoptimized
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 45%, transparent 75%)" }}
            />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-7 md:p-10">
              <p className="max-w-[440px] text-[26px] font-medium leading-[1.25] tracking-[-0.02em] text-white md:text-[34px]" style={grotesk}>
                All of this together makes me the designer — and the human — I am.
              </p>
              <a href="mailto:gayathrikasilingam@gmail.com" className="mt-4 text-[13px] text-white/70 transition-colors hover:text-white">
                gayathrikasilingam@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0e0e10]">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-5 py-8 md:px-8">
          <div className="flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/gayathrikasilingam/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0e0e10]">LinkedIn →</a>
            <a href="https://docs.google.com/document/d/1dlznaTSf9RsZ2UHsXq9CVpISUCR7dwRYrii5sN3JdMU/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0e0e10]">Resume →</a>
            <Link href="/" className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0e0e10]">↑ Back to home</Link>
          </div>
          <p className="mono text-[10.5px] text-white/30">© 2026 Gayathri Kasilingam + her hazelnut lattes ☕</p>
        </div>
      </footer>
    </div>
  );
}
