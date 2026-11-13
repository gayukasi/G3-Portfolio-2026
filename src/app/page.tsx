import Image from "next/image";
import CardMarquee from "./CardMarquee";
import LightHero from "./LightHero";

/* ────────────────────────────────────────────────
   Data
──────────────────────────────────────────────── */

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Selected", href: "#selected" },
  { label: "Craft", href: "#craft" },
  { label: "About", href: "#about" },
];

const SELECTED = [
  {
    title: "Bringing Amazon Nova's Gen AI into Canva",
    client: "Amazon × Canva",
    category: "Gen AI · Tooling",
    img: "/work/canva/qXccHWAaEE45LmRPcCWcUCwkEk.png",
    href: "/work/canva-and-aws",
    tint: "#18191b",
  },
  {
    title: "A two-sided GPU marketplace, shipped in 10 weeks",
    client: "Mesh · hosted.ai",
    category: "Product Design · Design Eng",
    img: "/work/mesh/aimesh_landing.png",
    href: "/work/mesh",
    tint: "#16a34a",
  },
  {
    title: "Real photos, real trust — a UGC growth bet",
    client: "Target Australia",
    category: "Growth Design · Retail",
    img: "/images/target-project.jpg",
    href: "/work/target",
    tint: "#da2034",
  },
  {
    title: "Clearer service metrics for mortgage investors",
    client: "Mr. Cooper",
    category: "UX Design · Fintech",
    img: "/images/mrcooper-project.png",
    href: "https://gayathrikasi.webflow.io/p/mrcooper",
    tint: "#02b5d0",
  },
  {
    title: "13M+ views — reinventing a storytelling platform",
    client: "StoryBox Hub",
    category: "Product Design · EdTech",
    img: "/images/storybox-project.jpg",
    href: "https://gayathrikasi.webflow.io/p/storybox-hub",
    tint: "#e9b384",
  },
];

const CRAFT = [
  {
    name: "Everest Sign",
    field: "Gen AI · Vibe-coded",
    blurb:
      "A branded DocuSign clone built in 2 days with AI code tools — pushing the limits of today's emerging tooling.",
    img: "/images/docusign-project.png",
    href: "https://gayathrikasi.notion.site/Everest-Sign-E-Sign-Building-a-DocuSign-Clone-in-2-Days-220189cf374d80ab978ff3918329db7e?source=copy_link",
    tint: "#2b2f3a",
    tag: "2 days",
  },
  {
    name: "Health Insurance PoC",
    field: "Gen AI · Sales demo",
    blurb:
      "Personalised health-insurance recommendations — a working PoC shipped in a week with AI engineers, no front-end team.",
    img: "/images/health-insurance-project.png",
    href: "https://compareclub-poc.onrender.com/",
    tint: "#1f3a2e",
    tag: "1 week",
  },
];

/* ────────────────────────────────────────────────
   Primitives
──────────────────────────────────────────────── */

function Tag({ label }: { label: string }) {
  return (
    <span className="mono inline-block rounded-full border border-white/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white/55">
      {label}
    </span>
  );
}

function Dot() {
  return <span className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-90" />;
}

/* ────────────────────────────────────────────────
   Nav
──────────────────────────────────────────────── */

function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0c]/85 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-6">
          <a href="#top" className="flex items-center">
            <img
              src="/images/g3-logo.svg"
              alt="G3 — Gayathri Kasilingam"
              style={{ height: "30px", width: "auto" }}
            />
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className="rounded-md px-3 py-1.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/about"
            className="hidden text-[13px] text-white/60 transition-colors hover:text-white sm:inline"
          >
            about me
          </a>
          <a
            href="mailto:gayathrikasilingam@gmail.com"
            className="rounded-full border border-white/15 bg-white px-4 py-1.5 text-[13px] font-medium text-[#0b0b0c] transition-opacity hover:opacity-80"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ────────────────────────────────────────────────
   Hero
──────────────────────────────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden pt-14 md:pt-20">
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 md:px-8">
        {/* Hero — bio headline (wide statement) */}
        <div className="flex max-w-[1120px] flex-col justify-center">
          <p className="mono mb-5 text-[11px] uppercase tracking-[0.22em] text-emerald-300/80">
            AI Product Designer
          </p>
          <h1
            className="text-[34px] font-medium leading-[1.08] tracking-[-0.02em] text-white md:text-[62px]"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            I&apos;m globally shaped, endlessly curious, and wired to learn fast.{" "}
            <span className="text-white/45">
              Making me an ideal team asset in this evolving AI era.
            </span>
          </h1>

          {/* Currently status — anchored to content (desktop) */}
          <div className="mt-8 hidden flex-wrap items-center gap-x-3 gap-y-2 md:flex">
            <span className="flex items-center gap-2">
              <span className="pulse-dot" />
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-emerald-300/90">
                Currently
              </span>
            </span>
            <span className="text-[15px] text-white/85">
              Working in <span className="serif-accent text-emerald-200">GPU infrastructure</span> at
            </span>
            <img
              src="/images/hostedai-logo-white.svg"
              alt="hosted.ai"
              style={{ height: "15px", width: "auto", opacity: 0.9 }}
            />
          </div>

          <p className="mt-4 text-[13px] text-white/55 md:text-[14px]">
            Open to <span className="text-emerald-300">Product Design</span> roles in{" "}
            <span className="text-emerald-300">AI&nbsp;infrastructure</span>.
          </p>
        </div>

        {/* Currently status — mobile */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 md:hidden">
          <span className="flex items-center gap-2">
            <span className="pulse-dot" />
            <span className="mono text-[10px] uppercase tracking-[0.18em] text-emerald-300/90">
              Currently
            </span>
          </span>
          <span className="text-[14px] text-white/85">
            Working in <span className="serif-accent text-emerald-200">GPU infrastructure</span> at
          </span>
          <img
            src="/images/hostedai-logo-white.svg"
            alt="hosted.ai"
            style={{ height: "14px", width: "auto", opacity: 0.9 }}
          />
        </div>

      </div>

      {/* Glimpse cards — auto-scrolling strip of larger square tiles (~4 in view) */}
      <div className="relative z-10 shrink-0 pb-10 pt-10 md:pb-12 md:pt-14">
        <CardMarquee />
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Intro cards — featured work + about (after the reel)
──────────────────────────────────────────────── */

function IntroCards() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pt-6 md:px-8 md:pt-10">
      {/* Featured + About grid */}
      <div id="work" className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1fr_1.6fr]">
        {/* Featured card */}
        <a
          href={SELECTED[0].href}
          className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl md:order-2 md:min-h-[520px]"
        >
          {/* Banner image */}
          <Image
            src="/work/canva/HpZGO21qctEc2lFKVRL2Uculd0.png"
            alt="The Amazon Nova app showcased at the Canva Apps Marketplace, powered by AWS"
            width={2439}
            height={1334}
            unoptimized
            priority
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {/* Legibility scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8">
            <div className="flex items-start justify-between">
              <span className="mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                Featured Work / {SELECTED[0].category}
              </span>
              <span className="mono text-[11px] text-white/60 transition-transform group-hover:translate-x-1">
                view →
              </span>
            </div>

            <div className="mt-auto">
              <h3
                className="text-[30px] font-semibold leading-[1.05] tracking-[-0.02em] text-white md:text-[42px]"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Amazon Nova <span className="serif-accent text-white/80">into</span> Canva
              </h3>
              <p className="mt-2.5 max-w-[440px] text-[12.5px] leading-[1.6] text-white/70">
                A Canva app for Amazon&apos;s Gen AI platform — generate images from prompts,
                replace objects, and create variations directly in the editor.
              </p>
            </div>
          </div>
        </a>

        {/* About sidebar card */}
        <div
          id="about"
          className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111113] md:order-1"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <span className="text-[13px] font-medium">About Gayathri</span>
            <span className="mono text-[11px] text-white/35">01 / 02</span>
          </div>

          <div className="flex flex-col gap-4 p-5">
            <p className="text-[13px] leading-[1.65] text-white/60">
              I&apos;m globally shaped, endlessly curious, and wired to learn fast —{" "}
              <span className="text-white">
                a Product &amp; Visual Designer building for this evolving AI era.
              </span>
            </p>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/contact-photo.jpg"
                alt="Gayathri Kasilingam"
                width={520}
                height={360}
                className="h-40 w-full object-cover object-center md:h-44"
                priority
              />
            </div>
          </div>

          {/* Glimpses tile row — dog / tools / writing / companies (swap letters for real logos) */}
          <a
            href="/about"
            className="group flex items-center gap-3 border-t border-white/10 px-5 py-4 transition-colors hover:bg-white/[0.03]"
          >
            <div className="flex flex-shrink-0 -space-x-2.5">
              <span className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#111113]">
                <Image
                  src="/about/ihiHs04paK34Br2oK6tEmA4do.png"
                  alt="Gayathri's rescue dog"
                  width={64}
                  height={64}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d97757] text-[11px] font-bold text-white ring-2 ring-[#111113]">
                C
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f4f5] text-[11px] font-bold text-[#111113] ring-2 ring-[#111113]">
                P
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff6719] text-[11px] font-bold text-white ring-2 ring-[#111113]">
                S
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-[#0b0b0c] ring-2 ring-[#111113]">
                +5
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <span className="mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                Glimpses of me
              </span>
              <p className="truncate text-[13px] text-white/80">
                Dog mom · tools I love · my writing · more
              </p>
            </div>
            <span className="mono text-[11px] text-white/40 transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>

          {/* Insight row */}
          <a
            href={CRAFT[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4 transition-colors hover:bg-white/[0.03]"
          >
            <div className="min-w-0">
              <span className="mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                Insight · Jul 2026
              </span>
              <p className="truncate text-[13px] text-white/80">
                Building a DocuSign clone in 2 days
              </p>
            </div>
            <span className="mono text-[11px] text-white/40 transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Selected work carousel
──────────────────────────────────────────────── */

function SelectedWork() {
  return (
    <section id="selected" className="mt-6 bg-[#141416] py-10 md:mt-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        {/* Header row */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5 text-[13px]">
            <span className="flex items-center gap-2 text-white">
              <Dot /> Selected
              <sup className="mono text-[10px] text-white/50">04</sup>
            </span>
            <span className="text-white/40">Archive</span>
            <span className="text-white/40">
              Craft <sup className="mono text-[10px] text-white/30">02</sup>
            </span>
          </div>
        </div>

        {/* Horizontal cards */}
        <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:px-0">
          {SELECTED.map((p) => (
            <a
              key={p.client}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-[280px] shrink-0 snap-start flex-col md:w-[320px]"
            >
              <div className="flex min-h-[92px] flex-col gap-1.5">
                <h3
                  className="text-[18px] font-medium leading-[1.25] tracking-[-0.01em]"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {p.title}
                </h3>
                <span className="text-[13px] text-white/55">{p.client}</span>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl" style={{ backgroundColor: p.tint }}>
                <Image
                  src={p.img}
                  alt={p.client}
                  width={640}
                  height={440}
                  unoptimized
                  className="h-[210px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:h-[240px]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                  {p.category}
                </span>
                <span className="mono text-[11px] text-white/45 transition-transform group-hover:translate-x-1">
                  view →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Statement
──────────────────────────────────────────────── */

function Statement() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[820px] text-center">
        <p
          className="text-[28px] font-medium leading-[1.25] tracking-[-0.015em] md:text-[44px]"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          Partnering with <span className="serif-accent">ambitious</span> teams to build{" "}
          <span className="serif-accent">human</span> digital experiences in the age of
          prompting.
        </p>
        <a
          href="#craft"
          className="mono mt-8 inline-block text-[12px] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white"
        >
          Explore craft ↓
        </a>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Craft list (AI experiments)
──────────────────────────────────────────────── */

function Craft() {
  return (
    <section id="craft" className="mx-auto max-w-[1400px] px-5 pb-8 md:px-8">
      <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
        <span className="text-[15px]">✨</span>
        <span className="text-[14px] font-medium">Design + AI</span>
        <span className="text-[13px] text-white/40">— noteworthy explorations</span>
      </div>

      <div className="flex flex-col">
        {CRAFT.map((c, i) => (
          <a
            key={c.name}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-1 items-center gap-5 border-t border-white/10 py-6 md:grid-cols-[300px_1fr] md:py-7"
            style={i === CRAFT.length - 1 ? { borderBottom: "1px solid rgba(255,255,255,0.1)" } : undefined}
          >
            {/* Left: label */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-8 w-8 shrink-0 rounded-md"
                  style={{ backgroundColor: c.tint }}
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[15px] font-medium">{c.name}</span>
                  <span className="mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                    {c.field}
                  </span>
                </div>
              </div>
              <p className="max-w-[280px] text-[12.5px] leading-[1.6] text-white/50">
                {c.blurb}
              </p>
            </div>

            {/* Right: image strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 overflow-hidden rounded-xl">
                <Image
                  src={c.img}
                  alt={c.name}
                  width={640}
                  height={320}
                  className="h-[150px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:h-[180px]"
                />
              </div>
              <div
                className="flex flex-col justify-between rounded-xl p-4"
                style={{ backgroundColor: c.tint }}
              >
                <Tag label={c.tag} />
                <span className="mono text-[11px] text-white/60 transition-transform group-hover:translate-x-1">
                  view →
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Featured in
──────────────────────────────────────────────── */

function FeaturedIn() {
  const logos = [
    { src: "/images/femina-logo.png", alt: "Femina", w: 86 },
    { src: "/images/featured-logo5.png", alt: "The Times of India", w: 104 },
    { src: "/images/featured-logo6.png", alt: "News18", w: 78 },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-10 md:px-8">
      <p className="mono mb-6 text-[10px] uppercase tracking-[0.2em] text-white/30">
        Featured in
      </p>
      <div className="flex flex-wrap items-center gap-10">
        {logos.map((l) => (
          <Image
            key={l.alt}
            src={l.src}
            alt={l.alt}
            width={l.w}
            height={24}
            style={{ width: l.w, height: "auto" }}
            className="opacity-30 grayscale invert transition-opacity hover:opacity-60"
          />
        ))}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   Contact + Footer
──────────────────────────────────────────────── */

function Contact() {
  return (
    <footer className="mt-6 border-t border-white/10 bg-[#141416]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-[1fr_1.2fr]">
        <div className="max-h-[300px] overflow-hidden md:max-h-none">
          <Image
            src="/images/contact-photo.jpg"
            alt="Gayathri Kasilingam"
            width={720}
            height={540}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-4 px-6 py-12 md:px-12">
          <h2
            className="text-[32px] font-medium tracking-[-0.02em] md:text-[44px]"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Let&apos;s <span className="serif-accent">chat</span>.
          </h2>
          <p className="max-w-[320px] text-[13px] leading-[1.7] text-white/55">
            Let&apos;s talk about Design, Art, Music — or just drop in to say Hi! 👋
          </p>
          <a
            href="mailto:gayathrikasilingam@gmail.com"
            className="text-[13px] text-white/60 transition-colors hover:text-white"
          >
            gayathrikasilingam@gmail.com
          </a>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/gayathrikasilingam/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#141416]"
            >
              LinkedIn →
            </a>
            <a
              href="https://docs.google.com/document/d/1dlznaTSf9RsZ2UHsXq9CVpISUCR7dwRYrii5sN3JdMU/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#141416]"
            >
              Resume →
            </a>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-6 py-5 md:px-8">
        <span className="text-[15px] font-medium tracking-[0.2em]">G. KASILINGAM</span>
        <p className="mono text-[10.5px] text-white/30">
          © 2026 Gayathri Kasilingam + her hazelnut lattes ☕
        </p>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────
   Page
──────────────────────────────────────────────── */

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0b0c]">
      <LightHero />
      <IntroCards />
      <SelectedWork />
      <Statement />
      <Craft />
      <FeaturedIn />
      <Contact />
    </div>
  );
}
