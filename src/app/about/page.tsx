import SiteHeader from "../SiteHeader";
import SiteFooter from "../SiteFooter";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";

/* handwritten accent for the closing line */
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], display: "swap" });

const A = "/about";
const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;

export const metadata: Metadata = {
  title: "Gayathri's Design magic ✨",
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
  { name: "Brut", src: "VYX3JOrjKDoUZky3RK7VlVOB6A.png", h: 24, href: "https://www.facebook.com/watch/?v=484220532554050&ref=sharing" },
  { name: "Femina", src: "sSBvMgcJ6138CQdvD5nuLFiLv3s.png", h: 15, href: "https://www.femina.in/trending/achievers/father-daughter-duo-designs-a-wheelchair-for-disabled-dog-182745.html" },
  { name: "The Times of India", src: "O2aQxUupcT55EFdq5w62R6RHxNw.png", h: 30, href: "https://timesofindia.indiatimes.com/city/coimbatore/pm-lauds-father-daughter-duo-for-helping-disabled-canine-friend/articleshow/79999372.cms" },
  { name: "News18", src: "lXAybM1Pt9nMYxtMMnLx4SoqkE.png", h: 22, href: "https://www.news18.com/news/buzz/tamil-nadu-father-daughter-duo-adopt-disabled-dog-with-two-legs-build-him-a-special-wheelchair-3128045.html" },
];

/* Brands, scattered across the card. x/y = logo centre (% of the card), h = logo height (px). */
const BRANDS = [
  { name: "Target", src: "/images/target-bullseye.png", x: 10, y: 18, h: 50 },
  { name: "Mr. Cooper", src: `/about/gj3RJUhbqUrr9ai0sOINhvilqHI.png`, x: 40, y: 13, h: 28 },
  { name: "AWS", src: `/about/Kb9Zn3DrtSQ3GUPC8vp4cSeOIJc.png`, x: 78, y: 18, h: 40 },
  { name: "Smartsheet", src: `/about/BN9PbIxofEojmDkOJXnWtecZHqA.png`, x: 22, y: 47, h: 50 },
  { name: "Canva", src: `/about/brand-canva.png`, x: 52, y: 40, h: 38 },
  { name: "hosted.ai", src: "/figma/hostedai-logo-white.svg", x: 80, y: 48, h: 24, invert: true },
  { name: "University of Washington", src: `/about/8pdizIwZblzly4JncUZAB9c09xM.png`, x: 84, y: 79, h: 46 },
];


/* An image bento tile that fills its cell, with an optional caption overlay. */
function BentoImg({
  src,
  title,
  sub,
  priority = false,
  className = "",
  children,
}: {
  src: string;
  title?: string;
  sub?: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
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
      {children}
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
              {/* the homepage's moving sky, seen through the letters: the sky video sits behind a
                  white layer with black text in screen blend, so only the letters reveal it.
                  Reduced motion: the video is hidden and the still poster shows instead. */}
              <span
                className="relative inline-block overflow-hidden align-baseline"
                style={{ isolation: "isolate", background: "url(/figma/sky-poster.jpg) 50% 12% / cover" }}
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden
                  poster="/figma/sky-poster.jpg"
                  className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
                  style={{ objectPosition: "50% 12%", filter: "brightness(0.9) saturate(1.1)" }}
                >
                  <source src="/figma/sky-720.webm" type="video/webm" />
                  <source src="/figma/sky-720.mp4" type="video/mp4" />
                </video>
                <span className="relative block bg-white text-black" style={{ mixBlendMode: "screen" }}>
                  வணக்கம்.
                </span>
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
                  <a
                    key={p.src}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} story (opens in a new tab)`}
                    className="opacity-55 grayscale transition hover:opacity-100 hover:grayscale-0"
                  >
                    <Image src={`${A}/${p.src}`} alt={p.name} width={200} height={p.h} unoptimized style={{ height: p.h, width: "auto" }} />
                  </a>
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
            >
              <Image src={`${A}/XvZCyIAc4DwdP2VB3M3lFdfVDo8.png`} alt="University of Washington" width={150} height={74} unoptimized className="absolute left-5 top-5 h-[40px] w-auto" />
              <Image src={`${A}/w7vQFq92J2KPZocnlpYH2S4nJQk.png`} alt="MHCI+D" width={64} height={64} unoptimized className="absolute bottom-5 right-5 h-[52px] w-[52px] rounded-md" />
            </BentoImg>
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
            <div className="relative h-[300px] overflow-hidden rounded-3xl bg-white outline outline-1 -outline-offset-1 outline-black/10 md:h-[320px]">
              {BRANDS.map((b) => (
                <Image
                  key={b.name}
                  src={b.src}
                  alt={b.name}
                  width={200}
                  height={b.h}
                  unoptimized
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-110"
                  style={{ left: `${b.x}%`, top: `${b.y}%`, height: b.h, width: "auto", ...(b.invert ? { filter: "invert(1)" } : {}) }}
                />
              ))}
              <div className="absolute bottom-6 left-6 max-w-[56%]">
                <p className="text-[18px] font-medium leading-[1.2] text-[#16181d]" style={grotesk}>brands I&apos;ve worked with</p>
                <p className="mt-1.5 text-[13px] text-[#55565d]">a wide range of skills across domains</p>
              </div>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-3xl bg-[#16181d] md:h-[320px]">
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

          {/* Row 3 — Veera (one card, two photos) + Republic Day */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.6fr_1fr]">
            <div className="relative grid h-[320px] grid-cols-[0.8fr_1.2fr] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-3xl outline outline-1 -outline-offset-1 outline-black/10 md:h-[340px]">
              <Image src={`${A}/ihiHs04paK34Br2oK6tEmA4do.png`} alt="Gayathri with her rescue dog Veera" width={600} height={1180} unoptimized className="h-full w-full object-cover" style={{ objectPosition: "50% 70%" }} />
              <Image src={`${A}/5lnQ0kdeTGuLZyYQ3UeIRfmJcuk.jpg`} alt="Veera on the beach in his wheelchair" width={1000} height={563} unoptimized className="h-full w-full object-cover" style={{ objectPosition: "50% 50%" }} />
              <div
                className="pointer-events-none absolute inset-y-0 left-[40%] right-0"
                style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.12) 30%, transparent 48%)" }}
              />
              <div className="absolute left-[40%] right-0 top-0 p-5">
                <p className="text-[12.5px] text-white/75">who rescued who?</p>
                <p className="mt-0.5 text-[17px] font-medium leading-[1.2] text-white" style={grotesk}>Rescue dog mom to Veera, my handicapped pup</p>
              </div>
            </div>
            <BentoImg
              src="yzYkUXEmjAjwkSSemlmhJSb9y4.png"
              title="Special Invitee — India's 75th Republic Day"
              sub="New Delhi · Jan '24 🇮🇳"
              className="h-[320px] md:h-[340px]"
            />
          </div>

        </div>
      </section>

      {/* ══ CLOSING + FOOTER — the photo stays pinned; the closing line, then the footer, scroll up over it ══ */}
      <section className="relative bg-black">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <Image
            src={`${A}/gSnzSMj8hGve8a7OL9CUSAnSEno.jpg`}
            alt=""
            width={1400}
            height={788}
            unoptimized
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/45 md:bg-transparent" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.1) 72%)" }}
          />
        </div>
        <div className="relative z-[1] -mt-[100svh]">
          <div className="mx-auto flex min-h-[100svh] max-w-[1100px] flex-col justify-center px-5 md:px-8">
            <p className="max-w-[400px] text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-white md:text-[28px]" style={grotesk}>
              All of these together make me the{" "}
              <del className="decoration-white/70 decoration-2 text-white/60">designer</del>{" "}
              <span className={`${caveat.className} mr-[0.1em] text-[1.45em] leading-none tracking-normal`}>human</span> I am.
            </p>
          </div>
          <SiteFooter tone="dark" />
        </div>
      </section>
    </div>
  );
}
