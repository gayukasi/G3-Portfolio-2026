import type { Metadata } from "next";
import SiteHeader from "../../SiteHeader";
import LazyVideo from "../../LazyVideo";
import { CaseFooter, AwsIcon, StorybookIcon, SparkleIcon } from "../_components";

/* Amazon Nova × Canva — laid out to match the Framer version (gayakasi.framer.website/work/canva-and-aws),
   set in the site's own type: Instrument Sans + JetBrains Mono. */

const A = "/work/canva";

export const metadata: Metadata = {
  title: "Amazon Nova × Canva — Gayathri Kasilingam",
  description:
    "Integrating Amazon Nova's Gen AI into Canva: designing AI-powered image editing. Showcased by Amazon at Canva Create 2025.",
};

const sans = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;
const quoteFont = { fontFamily: "var(--font-playfair), serif" } as React.CSSProperties;
const PURPLE = "#7d2ae7";
const DARK = "bg-[#161616] dot-grid";

/* ── icons (lucide-style strokes) ── */
const Svg = ({ children, className = "size-8" }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);
const AwardIcon = (p: { className?: string }) => (
  <Svg {...p}><circle cx="12" cy="8" r="6" /><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" /></Svg>
);
const MagicImageIcon = (p: { className?: string }) => (
  <Svg {...p}>
    <path d="M14 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-7" />
    <circle cx="11" cy="11" r="3" />
    <path d="M6.5 20a5 5 0 0 1 9 0" />
    <path d="M19 2v4M17 4h4" />
  </Svg>
);
const ChatIcon = (p: { className?: string }) => (
  <Svg {...p}>
    <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
    <path d="M8 11h.01M12 11h.01M16 11h.01" strokeWidth="2.6" />
  </Svg>
);
const FeatherIcon = (p: { className?: string }) => (
  <Svg {...p}><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" /><path d="M16 8 2 22M17.5 15H9" /></Svg>
);
const CloudUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden>
    <path d="M16 16l-4-4-4 4M12 12v9" /><path d="M20.4 18.4A5 5 0 0 0 18 9h-1.3A8 8 0 1 0 3 16.3" />
  </svg>
);

/* ── shared pieces ── */
function Video({ src, className = "", eager = false }: { src: string; className?: string; eager?: boolean }) {
  return eager ? (
    <video src={src} autoPlay muted loop playsInline className={`block h-auto w-full ${className}`} />
  ) : (
    <LazyVideo sources={[[src, "video/mp4"]]} className={`block h-auto w-full ${className}`} />
  );
}

// eslint-disable-next-line @next/next/no-img-element
const Img = (p: React.ImgHTMLAttributes<HTMLImageElement>) => <img loading="lazy" {...p} alt={p.alt ?? ""} />;

function Presented() {
  return (
    <div className="text-center">
      <p className="flex items-center justify-center gap-2.5 text-[18px] text-white md:text-[20px]" style={sans}>
        <AwardIcon className="size-7 text-white" />
        <span>
          App was presented at <b className="font-semibold">Canva Create 2025&rsquo;</b>
        </span>
      </p>
      <p className="mt-2 text-[14px] text-[#b0b0b0]" style={sans}>
        The app we created was showcased by Amazon in the Canva conference in LA, 2025&rsquo;
      </p>
      <Img
        src={`${A}/qXccHWAaEE45LmRPcCWcUCwkEk.png`}
        alt="Canva Create 2025 — Uncharted, Hollywood Park, Los Angeles"
        className="mx-auto mt-6 w-full max-w-[669px] rounded-2xl"
      />
    </div>
  );
}

function Colours() {
  return (
    <div className="text-center">
      <p className="text-[20px] text-white md:text-[24px]" style={sans}>
        Also, wanna see how it works with colours?
      </p>
      <div className="mx-auto mt-6 max-w-[808px] overflow-hidden rounded-2xl">
        <Video src={`${A}/lDVJ1v00fQCBYCF0azULYZhA1zo.mp4`} />
      </div>
    </div>
  );
}

/* Two-column "label | content" rows used for My Role, Went beyond and Key learnings. */
function SplitRow({ title, accent = false, children }: { title: string; accent?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[286px_1fr] md:gap-0">
      <h2
        className="max-w-[240px] text-[24px] font-semibold leading-[1.25] md:text-[28px]"
        style={{ ...sans, color: accent ? PURPLE : "#343434" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

function Quote({ children, who, pill }: { children: React.ReactNode; who: string; pill: "purple" | "black" | "gradient" }) {
  const bg =
    pill === "purple" ? { background: PURPLE } : pill === "black" ? { background: "#000" } : { background: "linear-gradient(90deg,#2aa5d9,#7d2ae7)" };
  return (
    <>
      <div className="flex gap-3">
        <span className="-mt-3 h-10 shrink-0 text-[64px] leading-none" style={{ ...quoteFont, color: "#6420ff" }} aria-hidden>
          &ldquo;
        </span>
        <p className="text-[15px] font-medium leading-[1.4] text-[#636363] md:text-[16px]" style={sans}>
          {children}
        </p>
      </div>
      <span className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[15px] font-semibold text-white" style={{ ...sans, ...bg }}>
        {who}
      </span>
    </>
  );
}

/* Grey before/after panel. */
function Panel({ label, after = false, top = false, children }: { label: string; after?: boolean; top?: boolean; children: React.ReactNode }) {
  const tag = (
    <p className={`text-center text-[14px] ${after ? "font-medium text-black" : "text-[#636363]"}`} style={sans}>
      {after ? "⭐ " : ""}
      {label}
    </p>
  );
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-[#e9e9e9] p-3 md:p-4">
      {top ? tag : null}
      <div className="flex flex-1 items-start justify-center">{children}</div>
      {top ? null : tag}
    </div>
  );
}

/* Mini Canva-style app panels (HTML, not screenshots), for the refine + verbiage cards. */
const canva = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
function MiniCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full rounded-lg bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)]" style={canva}>
      <p className="border-b border-black/10 px-3 py-2.5 text-[11px] font-medium text-[#0e1318]">{title}</p>
      <div className="flex flex-col gap-2 p-2.5">{children}</div>
    </div>
  );
}
function Thumb({ src }: { src: string }) {
  return (
    <span className="relative inline-block">
      <Img src={src} className="size-[30px] rounded-md object-cover" />
      <span className="absolute -right-1 -top-1 flex size-3 items-center justify-center rounded-full bg-[#5a5a5a] text-[7px] leading-none text-white">×</span>
    </span>
  );
}
const Uploads = () => (
  <span className="flex items-center justify-center gap-1.5 rounded-md border border-black/15 py-1.5 text-[11px] font-medium text-[#0e1318]">
    <CloudUpIcon /> Choose from uploads
  </span>
);
function Loading({ text }: { text: string }) {
  return (
    <div className="w-full rounded-lg bg-white p-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.12)]" style={canva}>
      <p className="text-[11px] text-[#0e1318]">{text}</p>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <span className="aspect-square rounded bg-[#ececec]" />
        <span className="aspect-square rounded bg-[#ececec]" />
      </div>
    </div>
  );
}

/* ── page ── */
export default function CanvaCase() {
  return (
    <div className="min-h-screen bg-[#161616]">
      <SiteHeader mode="dark" />

      {/* ── Hero + showcase (dark) ── */}
      <section className={`${DARK} px-5 pb-24 pt-14 md:pt-20`}>
        <div className="mx-auto max-w-[936px] text-center">
          <Img src={`${A}/OjpodVBAoAUpR0M1SE1zDyLkCSY.png`} alt="AWS × Canva" className="mx-auto h-auto w-[200px]" loading="eager" />
          <h1 className="mx-auto mt-6 max-w-[820px] text-[28px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[36px]" style={sans}>
            Integrating Amazon Nova&rsquo;s Gen AI into Canva: Designing AI-Powered Image Editing
          </h1>
          <p className="mx-auto mt-6 max-w-[780px] text-[14px] leading-[1.35] text-[#bcbcbc]" style={sans}>
            Creating a Canva app for AWS Nova ( Amazon&apos;s Gen AI platform ) into Canva &ndash; to help users apply GenAI
            effects to images directly: like Generate images from prompts, replace an object, create variations etc
          </p>
          <span className="mt-11 inline-block whitespace-nowrap rounded-full bg-[#2a2a2a] px-4 py-2 text-[11px] uppercase text-white sm:text-[14px] md:text-[16px]" style={mono}>
            Gen AI &nbsp;• Tooling • Prompt Engineering
          </span>
          <div className="mt-14 overflow-hidden rounded-2xl">
            <Video src={`${A}/ZS4hZtNfD8aI0bexQdADzkVZlT4.mp4`} eager />
          </div>
        </div>

        <div className="mx-auto mt-28 max-w-[936px]">
          <Presented />
        </div>

        {/* refined PoC */}
        <div className="mx-auto mt-32 max-w-[700px] text-center">
          <MagicImageIcon className="mx-auto size-8 text-white" />
          <h2 className="mt-4 text-[24px] font-medium leading-[1.25] text-white md:text-[28px]" style={sans}>
            I refined an early, AWS team built prototype into a functional product experience
          </h2>
          <p className="mt-6 text-[16px] leading-[1.25] text-[#bcbcbc] md:text-[18px]" style={sans}>
            Refined a non-user-friendly PoC for internal deployment inside Canva. Applied design best practices and
            Canva&rsquo;s system to elevate the experience.
          </p>
        </div>
        <Img
          src={`${A}/HpZGO21qctEc2lFKVRL2Uculd0.png`}
          alt="The app at the Canva Apps Marketplace booth, powered by AWS — “The best AI app on Canva”"
          className="mx-auto mt-14 w-full max-w-[610px]"
        />

        <div className="mx-auto mt-28 max-w-[936px]">
          <Colours />
        </div>
      </section>

      {/* ── My role + how I went beyond (white) ── */}
      <section className="bg-white px-5 py-24 md:py-32">
        <div className="mx-auto flex max-w-[888px] flex-col gap-16">
          <SplitRow title="My Role">
            <div className="text-[16px] leading-[1.3] text-[#343434] md:text-[18px]" style={sans}>
              <p>Evaluated and enhanced the UX of a rough PoC for Canva.</p>
              <p>Delivered a cleaner, more intuitive UI aligned with Canva&rsquo;s design system.</p>
            </div>
          </SplitRow>
          <SplitRow title="And, how I went beyond" accent>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-[45px]">
              {[
                { Icon: AwsIcon, t: "Ran prompts directly with AWS backend APIs to simulate and surface edge-case error scenarios, informing more resilient UX flows." },
                { Icon: StorybookIcon, t: "Proactively shared reusable components, interaction guidelines, from Storybook library to speed up development cycles." },
                { Icon: SparkleIcon, t: "Conducted iterative testing with power users of generative AI image tools to uncover nuanced needs and validate design directions." },
              ].map(({ Icon, t }) => (
                <div key={t} className="flex flex-col gap-4">
                  <span style={{ color: PURPLE }}><Icon className="h-9 w-9" /></span>
                  <p className="text-[14px] leading-[1.3] text-[#636363]" style={sans}>{t}</p>
                </div>
              ))}
            </div>
          </SplitRow>
        </div>
      </section>

      {/* ── Existing PoC → issues → observations (off-white) ── */}
      <section className="bg-[#f9f9f9] px-5 py-24 md:py-32">
        <div className="mx-auto max-w-[687px]">
          <h2 className="text-[24px] font-semibold text-[#343434] md:text-[28px]" style={sans}>Existing Proof of concept&hellip;</h2>
          <div className="mt-6 overflow-hidden rounded-2xl">
            <Video src={`${A}/KbanuTXoQPnEa2nbcZagIlPeec.mp4`} />
          </div>
        </div>

        <h2 className="mt-28 text-center text-[24px] font-semibold text-[#343434] md:text-[28px]" style={sans}>
          had many basic to severe UX &amp; UI issues&hellip;
        </h2>
        <div className="mx-auto mt-10 max-w-[744px] bg-[#ebebeb]">
          <Img
            src={`${A}/g0tFhaV23D6Pc6HM0VYDD4dAiI.png`}
            alt="The PoC, annotated: irrelevant responses, tiny image thumbnail, selected image/colours hidden"
            className="w-full"
          />
        </div>

        <h2 className="mt-28 text-center text-[24px] font-semibold text-[#343434] md:text-[28px]" style={sans}>
          &hellip; which then led to some Initial observations 💡
        </h2>
        <Img
          src={`${A}/GejpaeqbpAYstS23eaE9AECu1Y.png`}
          alt="Research on Gen AI chat best practices, rough sketches, loading-state sketches and user-flow sketches"
          className="mx-auto mt-10 w-full max-w-[1154px]"
        />
      </section>

      {/* ── Initial iterations (dark) ── */}
      <section className={`${DARK} px-5 py-24 md:py-32`}>
        <div className="mx-auto grid max-w-[868px] items-center gap-10 md:grid-cols-[190px_1fr] md:gap-[87px]">
          <div>
            <MagicImageIcon className="size-8 text-white" />
            <h2 className="mt-4 text-[24px] font-medium leading-[1.25] text-white md:text-[28px]" style={sans}>Initial Iterations</h2>
            <p className="mt-6 text-[16px] leading-[1.3] text-[#bcbcbc] md:text-[18px]" style={sans}>
              The Iteration 1 was done and later ran with engineers, extensive Gen AI for image users, and with the
              official Canva team as well
            </p>
          </div>
          <Img src={`${A}/b0YCEal0hXWycsdJ5AwDLeAHDyk.png`} alt="Iteration 1: drag & drop to add to design, add an image states, loading" className="w-full" />
        </div>
      </section>

      {/* ── Feedback-driven enhancements (light) ── */}
      <section className="bg-[#f5f5f5] px-5 py-24 md:py-32">
        <h2 className="flex items-center justify-center gap-4 text-center text-[24px] font-semibold text-[#343434] md:text-[28px]" style={sans}>
          <span style={{ color: PURPLE }}><ChatIcon className="size-10 shrink-0" /></span>
          <span>Feedback-Driven Design Enhancements</span>
        </h2>

        <div className="mx-auto mt-14 flex max-w-[930px] flex-col gap-6">
          {[
            {
              title: "User would likely want to replace selected image too",
              quote: "“I want to replace my current image with new image, especially when I use remove bg type functions\"",
              before: { src: `${A}/gxhugzIDzblkaSSC4Yr0jzjCapA.jpg`, alt: "Before: a single Add to design button" },
              after: { src: `${A}/63XHnCDqth8cT07mS4K5eFUZM6w.jpg`, alt: "After: Add as New Image, or Replace Selected Image" },
            },
            {
              title: "Continue chat with generated image",
              quote: "\"I might also want to keep on editing on it till I am happy with the generated image\"",
              before: { src: `${A}/ji1aPo7ApFs3GPoc3xrTu6Xjo.png`, alt: "Before: generated image with Add to design" },
              after: { src: `${A}/j7h2esm84Y2ycHxrOcjsSplnBA.png`, alt: "After: Use as reference image, Add as New Image, Replace Selected Image" },
            },
          ].map((c) => (
            <article key={c.title} className="grid items-center gap-6 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:grid-cols-[1fr_524px] md:p-4 md:pl-8">
              <div className="flex flex-col py-4">
                <h3 className="mb-10 text-[22px] font-semibold leading-[1.3] text-black md:text-[24px]" style={sans}>{c.title}</h3>
                <Quote who="💬 Avid Gen AI user" pill="purple">{c.quote}</Quote>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Panel label="before"><Img src={c.before.src} alt={c.before.alt} className="w-full max-w-[214px]" /></Panel>
                <Panel label="after" after><Img src={c.after.src} alt={c.after.alt} className="w-full max-w-[214px]" /></Panel>
              </div>
            </article>
          ))}

          <div className="grid gap-3 md:grid-cols-2">
            {/* refine adding image */}
            <article className="flex flex-col rounded-2xl bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:p-2.5">
              <h3 className="px-2.5 pb-6 pt-5 text-[22px] font-semibold leading-[1.3] text-black md:text-[24px]" style={sans}>
                Refine &lsquo;adding image&rsquo; into AI chat interaction
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <Panel label="before" top>
                  <MiniCard title="Add an image">
                    <div className="flex gap-1.5 pt-1"><Thumb src={`${A}/FkGDS34cD6h2t2AtmR0eWrBrHY.png`} /><Thumb src={`${A}/TpMw4XPHNSCSIa4wCXfeLymTU8.png`} /></div>
                    <span className="flex items-center justify-center gap-1 rounded-md py-1.5 text-[11px] font-medium text-white" style={{ background: PURPLE }}>+ Add selected image</span>
                    <Uploads />
                  </MiniCard>
                </Panel>
                <Panel label="after" after top>
                  <MiniCard title="Add reference image">
                    <div className="pt-1"><Thumb src={`${A}/RoJ4QIMXsB7vR7mTZD8tCOsfR4.jpg`} /></div>
                    <p className="pt-2 text-center text-[10px] text-[#0e1318]">Select an image in the canvas, or</p>
                    <Uploads />
                  </MiniCard>
                </Panel>
              </div>
              <div className="flex flex-col px-2.5 pb-4 pt-10">
                <Quote who="Sr. Designer  💬" pill="black">
                  &quot;Users might want to add images from the canvas to the AI chat in min. clicks part of the workflow, refine it a bit &quot;
                </Quote>
              </div>
            </article>

            {/* verbiage */}
            <article className="flex flex-col rounded-2xl bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:p-2.5">
              <h3 className="px-2.5 pb-6 pt-5 text-[22px] font-semibold leading-[1.3] text-black md:text-[24px]" style={sans}>
                Enhanced &amp; refined
                <br />
                verbiage
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <Panel label="before" top><Loading text="✨ Using AI magic..." /></Panel>
                <Panel label="after" after top><Loading text="✨ using AI glow up…" /></Panel>
              </div>
              <div className="flex flex-col px-2.5 pb-4 pt-10">
                <Quote who="Canva team  💬" pill="gradient">
                  &quot;Need to be careful with verbiage, let me help you out, lets replace &ldquo;...&rdquo; with &ldquo;...&rdquo;
                  <br />
                  like use &lsquo;magic&rsquo; only in native apps&quot;
                </Quote>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Edge cases + prompt engineering (dark) ── */}
      <section className={`${DARK} px-5 py-24 md:py-32`}>
        <div className="mx-auto grid max-w-[1012px] items-start gap-12 md:grid-cols-[326px_1fr] md:gap-[86px]">
          <div>
            <MagicImageIcon className="size-8 text-white" />
            <h2 className="mt-4 text-[24px] font-medium leading-[1.25] text-white md:text-[28px]" style={sans}>
              Edge case scenarios / Errors
            </h2>
            <span className="mt-5 inline-block whitespace-nowrap rounded-full bg-[#3a3a3a] px-4 py-2 text-[14px] text-white" style={mono}>
              Biggest challenge with AI, uff.
            </span>
            <p className="mt-5 text-[12px] leading-[1.3] text-[#bcbcbc]" style={sans}>
              Making sure we gracefully fail when things go wrong and help the user to bounce back as fast as they can
            </p>
            <ol className="mt-8 flex flex-col gap-3">
              {["Tell what went wrong", "Tell what they can do to rectify it", "Understand what the model is capable of identifying as an error or wrong prompt"].map((t, i) => (
                <li key={t} className="flex items-center gap-3 text-[16px] leading-[1.3] text-white" style={sans}>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-[#eaeaea]" style={{ background: PURPLE }}>
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-4">
              <Img src={`${A}/QwMVcZ5bLk8zkrTTD2uWx5azbIo.png`} alt="Error: multiple images attached — choose which one to edit" className="w-full rounded-2xl" />
              <Img src={`${A}/dnE6HCwvA0TQ4XQ1VBYVsbiqU.png`} alt="Error: no image attached — upload the corresponding image" className="w-full rounded-2xl" />
            </div>
            <p className="mt-10 text-center text-[15px] text-white md:text-[16px]" style={sans}>
              Help Users Recognize, Diagnose, and Recover from Errors
            </p>
            <p className="text-center text-[15px] text-[#a8a8a8] md:text-[16px]" style={sans}>eg. Failing to attach image / attaching many images</p>
          </div>
        </div>

        {/* prompt engineering */}
        <div className="mx-auto mt-28 grid max-w-[1078px] items-center gap-10 rounded-[40px] bg-gradient-to-b from-[#454545] to-[#383838] px-8 py-16 md:grid-cols-[260px_1fr] md:gap-16 md:px-[136px] md:py-[120px]">
          <div>
            <FeatherIcon className="size-8 text-white" />
            <h2 className="mt-4 text-[24px] font-medium leading-[1.25] text-white md:text-[28px]" style={sans}>
              Little bit of Prompt engineering
            </h2>
            <p className="mt-6 text-[16px] leading-[1.3] text-[#bcbcbc] md:text-[18px]" style={sans}>
              While decoding edge case scenarios we had to play with the AI models directly to understand how it reacts
              to different prompts, to nudge user behaviour appropriately.
            </p>
          </div>
          <Img src={`${A}/5o1NYfPTYctXU7wHBtYLujm14.png`} alt="Testing prompts against the models: gibberish input, replace the car with a bike, API logs" className="w-full" />
        </div>
      </section>

      {/* ── Key learnings (white) ── */}
      <section className="bg-white px-5 py-24 md:py-32">
        <div className="mx-auto max-w-[888px]">
          <SplitRow title="Key learnings & takeaways" accent>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-[45px]">
              {[
                "It taught me how to be versatile and adaptable to new technologies and how to partner with tech and product teams to understand the nuances of emerging technologies.",
                "This project proved as a testament to my fast learning abilities and how I thrive in new creative environments. To put the user first in spite of whatever comes.",
                "Taught me a lot about how to work alongside LLM models, examples of how they behave, and to understand its core more efficiently.",
              ].map((t) => (
                <p key={t} className="text-[14px] leading-[1.3] text-[#636363]" style={sans}>{t}</p>
              ))}
            </div>
          </SplitRow>
        </div>
      </section>

      {/* ── Full prototype (dark) ── */}
      <section className={`${DARK} px-5 py-24 md:py-28`}>
        <div className="mx-auto max-w-[936px]">
          <p className="text-center text-[20px] text-white md:text-[24px]" style={sans}>View full Prototype</p>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <Video src={`${A}/ZS4hZtNfD8aI0bexQdADzkVZlT4.mp4`} />
          </div>
          <div className="mt-28"><Presented /></div>
          <div className="mt-28"><Colours /></div>
        </div>
      </section>

      <CaseFooter
        next={{
          href: "/work/target",
          kicker: "Target Retail · Growth Design",
          title: "Could a few user-generated content photos/videos boost trust, clicks, and revenue?",
        }}
      />
    </div>
  );
}
