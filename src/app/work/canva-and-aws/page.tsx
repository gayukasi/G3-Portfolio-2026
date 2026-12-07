import SiteHeader from "../../SiteHeader";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Section,
  Tag,
  Prose,
  Wide,
  Kicker,
  H2,
  Lead,
  Body,
  Figure,
  VideoBlock,
  Quote,
  BeforeAfter,
  Steps,
  CaseFooter,
  AwsIcon,
  StorybookIcon,
  SparkleIcon,
} from "../_components";

const A = "/work/canva";

export const metadata: Metadata = {
  title: "Amazon Nova × Canva — Gayathri Kasilingam",
  description:
    "Integrating Amazon Nova's Gen AI into Canva: designing AI-powered image editing. Showcased by Amazon at Canva Create 2025.",
};

const BEYOND = [
  {
    Icon: AwsIcon,
    text:
      "Ran prompts directly with AWS backend APIs to simulate and surface edge-case error scenarios, informing more resilient UX flows.",
  },
  {
    Icon: StorybookIcon,
    text:
      "Proactively shared reusable components, interaction guidelines, from a Storybook library to speed up development cycles.",
  },
  {
    Icon: SparkleIcon,
    text:
      "Conducted iterative testing with power users of generative AI image tools to uncover nuanced needs and validate design directions.",
  },
];

export default function CanvaCase() {
  return (
    <div className="accent-purple min-h-screen bg-[#0b0b0c]">
      <SiteHeader mode="dark" />

      {/* ── Hero (dark) ── */}
      <Section tone="dark" className="dot-grid border-b border-white/5">
        <div className="mx-auto max-w-[860px] px-5 pb-14 pt-16 text-center md:px-8 md:pb-20 md:pt-24">
          <div className="mb-8 flex justify-center">
            <Image
              src={`${A}/OjpodVBAoAUpR0M1SE1zDyLkCSY.png`}
              alt="AWS × Canva"
              width={801}
              height={214}
              unoptimized
              priority
              className="h-auto w-[220px] md:w-[260px]"
            />
          </div>
          <h1
            className="mx-auto max-w-[760px] text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-white md:text-[48px]"
            style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
          >
            Integrating Amazon Nova&apos;s Gen AI into Canva: Designing{" "}
            <span className="serif-accent cs-accent">AI-Powered</span> Image Editing
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-[14.5px] leading-[1.7] text-white/55">
            Creating a Canva app for AWS Nova (Amazon&apos;s Gen AI platform) — to help users
            apply GenAI effects to images directly: like generate images from prompts, replace an
            object, create variations etc.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5">
            <Tag>Gen AI</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>Tooling</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>Prompt Engineering</Tag>
          </div>
        </div>
      </Section>

      {/* ── Dark media montage: prototype → Canva Create → refined ── */}
      <Section tone="dark" className="dot-grid">
        <div className="py-12 md:py-16">
          <Wide>
            <VideoBlock
              src={`${A}/ZS4hZtNfD8aI0bexQdADzkVZlT4.mp4`}
              caption="View full prototype"
            />
          </Wide>
          <Prose className="mt-6 text-center">
            <p
              className="text-[18px] font-medium text-white md:text-[20px]"
              style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
            >
              App was presented at Canva Create 2025
            </p>
            <p className="mt-2 text-[14px] leading-[1.7] text-white/50">
              The app we created was showcased by Amazon in the Canva conference in LA, 2025
            </p>
          </Prose>
          <Wide className="mt-8">
            <Figure
              src={`${A}/qXccHWAaEE45LmRPcCWcUCwkEk.png`}
              alt="App showcased at Canva Create 2025"
              width={2676}
              height={1272}
            />
          </Wide>

          <div className="mt-14 md:mt-20">
            <Prose>
              <H2>
                I refined an early, AWS-team-built prototype into a functional product experience
              </H2>
              <div className="mt-5">
                <Body>
                  Refined a non-user-friendly PoC for internal deployment inside Canva. Applied
                  design best practices and Canva&apos;s system to elevate the experience.
                </Body>
              </div>
            </Prose>
            <Wide className="mt-8">
              <Figure
                src={`${A}/HpZGO21qctEc2lFKVRL2Uculd0.png`}
                alt="Refined product experience"
                width={2439}
                height={1334}
              />
            </Wide>
            <Prose className="mt-8 text-center">
              <p className="text-[15px] text-white/60">
                Also, wanna see how it works with colours?
              </p>
            </Prose>
            <Wide className="mt-4">
              <VideoBlock src={`${A}/lDVJ1v00fQCBYCF0azULYZhA1zo.mp4`} />
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── My Role + how I went beyond (LIGHT) ── */}
      <Section tone="light">
        <div className="mx-auto max-w-[720px] px-5 py-16 md:px-8 md:py-24">
          {/* My Role */}
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-[150px_1fr]">
            <h2
              className="cs-fg text-[24px] font-medium tracking-[-0.02em] md:text-[28px]"
              style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
            >
              My Role
            </h2>
            <div className="flex flex-col gap-3">
              <p className="cs-soft text-pretty text-[15.5px] leading-[1.7]">
                Evaluated and enhanced the UX of a rough PoC for Canva.
              </p>
              <p className="cs-soft text-pretty text-[15.5px] leading-[1.7]">
                Delivered a cleaner, more intuitive UI aligned with Canva&apos;s design system.
              </p>
            </div>
          </div>

          {/* And, how I went beyond */}
          <div className="mt-14 grid gap-x-8 gap-y-6 md:mt-16 md:grid-cols-[150px_1fr]">
            <h2
              className="cs-accent text-balance text-[24px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[28px]"
              style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
            >
              And, how I went beyond
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
              {BEYOND.map(({ Icon, text }, i) => (
                <div key={i} className="flex flex-col gap-3.5">
                  <Icon className="cs-accent h-7 w-7" />
                  <p className="cs-muted text-pretty text-[13.5px] leading-[1.65]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Existing PoC + issues + observations + iterations (LIGHT) ── */}
      <Section tone="light-2">
        <div className="py-16 md:py-24">
          <Prose>
            <H2>Existing Proof of Concept…</H2>
          </Prose>
          <Wide className="mt-6">
            <VideoBlock src={`${A}/KbanuTXoQPnEa2nbcZagIlPeec.mp4`} />
          </Wide>
          <Prose className="mt-6">
            <Lead>…had many basic to severe UX &amp; UI issues…</Lead>
          </Prose>
          <Wide className="mt-6">
            <Figure
              src={`${A}/g0tFhaV23D6Pc6HM0VYDD4dAiI.png`}
              alt="UX and UI issues in the existing PoC"
              width={1572}
              height={1523}
            />
          </Wide>
          <Prose className="mt-8">
            <Lead>… which then led to some initial observations 💡</Lead>
          </Prose>
          <Wide className="mt-6 flex flex-col gap-4">
            <Figure
              src={`${A}/GejpaeqbpAYstS23eaE9AECu1Y.png`}
              alt="Initial observations"
              width={1200}
              height={897}
            />
            <Figure
              src={`${A}/HPLlP5Wd3RQpjAPZ5BTgnXwQgg.png`}
              alt="Initial observations continued"
              width={1920}
              height={1080}
            />
          </Wide>

          <div className="mt-16 md:mt-20">
            <Prose>
              <Kicker>Initial Iterations</Kicker>
              <Body>
                The first iteration was done and later run with engineers, extensive
                Gen-AI-for-image users, and with the official Canva team as well.
              </Body>
            </Prose>
            <Wide className="mt-6">
              <Figure
                src={`${A}/b0YCEal0hXWycsdJ5AwDLeAHDyk.png`}
                alt="Iteration 1"
                width={813}
                height={642}
              />
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── Feedback-driven enhancements (LIGHT) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>Feedback-Driven Design Enhancements</Kicker>
            <H2>Turning real user &amp; team feedback into interaction changes</H2>

            <div className="mt-8">
              <p className="cs-fg mb-3 text-[15px] font-medium">
                User would likely want to replace the selected image too
              </p>
              <Quote author="Avid Gen AI user">
                I want to replace my current image with a new image, especially when I use
                remove-bg type functions.
              </Quote>
            </div>
          </Prose>
          <Wide className="mt-4">
            <BeforeAfter
              before={{
                src: `${A}/gxhugzIDzblkaSSC4Yr0jzjCapA.jpg`,
                alt: "Before — replace image flow",
                width: 1100,
                height: 1062,
              }}
              after={{
                src: `${A}/63XHnCDqth8cT07mS4K5eFUZM6w.jpg`,
                alt: "After — replace image flow",
                width: 1100,
                height: 1045,
              }}
              bg="#f0f0f0"
            />
            <Figure
              src={`${A}/RoJ4QIMXsB7vR7mTZD8tCOsfR4.jpg`}
              alt="Replace image interaction in context"
              width={4096}
              height={3072}
            />
          </Wide>

          <Prose className="mt-12">
            <p className="cs-fg mb-3 text-[15px] font-medium">
              Continue chat with the generated image
            </p>
            <Quote author="Avid Gen AI user">
              I might also want to keep editing on it till I am happy with the generated image.
            </Quote>
          </Prose>
          <Wide className="mt-4">
            <BeforeAfter
              before={{
                src: `${A}/ji1aPo7ApFs3GPoc3xrTu6Xjo.png`,
                alt: "Before — continue chat",
                width: 512,
                height: 534,
              }}
              after={{
                src: `${A}/j7h2esm84Y2ycHxrOcjsSplnBA.png`,
                alt: "After — continue chat",
                width: 512,
                height: 539,
              }}
              bg="#f0f0f0"
            />
          </Wide>

          <Prose className="mt-12">
            <p className="cs-fg mb-3 text-[15px] font-medium">
              Refine &apos;adding image&apos; into the AI chat interaction
            </p>
            <Quote author="Sr. Designer">
              Users might want to add images from the canvas to the AI chat in minimum clicks as
              part of the workflow — refine it a bit.
            </Quote>
          </Prose>
          <Wide className="mt-4 flex flex-col gap-4">
            <Figure
              src={`${A}/FkGDS34cD6h2t2AtmR0eWrBrHY.png`}
              alt="Refined add-image interaction"
              width={3538}
              height={2362}
            />
            <Figure
              src={`${A}/TpMw4XPHNSCSIa4wCXfeLymTU8.png`}
              alt="Add-image interaction detail"
              width={2425}
              height={3622}
            />
          </Wide>

          <Prose className="mt-12">
            <p className="cs-fg mb-3 text-[15px] font-medium">Enhanced &amp; refined verbiage</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="cs-card rounded-xl border p-4">
                <span className="mono cs-dim text-[11px] uppercase tracking-[0.14em]">Before</span>
                <p className="cs-fg mt-2 text-[15px]">✨ Using AI magic...</p>
              </div>
              <div
                className="rounded-xl border p-4"
                style={{
                  borderColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
                  background: "color-mix(in srgb, var(--accent) 6%, transparent)",
                }}
              >
                <span className="mono cs-accent text-[11px] uppercase tracking-[0.14em]">
                  ⭐ After
                </span>
                <p className="cs-fg mt-2 text-[15px]">✨ Using AI glow up…</p>
              </div>
            </div>
            <div className="mt-4">
              <Quote author="Canva team">
                Need to be careful with verbiage — let me help you out. Let&apos;s replace
                &quot;…&quot; with &quot;…&quot;, like use &apos;magic&apos; only in native apps.
              </Quote>
            </div>
          </Prose>
        </div>
      </Section>

      {/* ── Edge cases / Errors + prompt engineering (DARK) ── */}
      <Section tone="dark" className="dot-grid">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>Edge case scenarios / Errors</Kicker>
            <H2>Biggest challenge with AI, uff.</H2>
            <div className="mt-5">
              <Body>
                Making sure we gracefully fail when things go wrong — and help the user bounce back
                as fast as they can.
              </Body>
            </div>
            <Steps
              items={[
                { n: "1", text: "Tell what went wrong." },
                { n: "2", text: "Tell what they can do to rectify it." },
                {
                  n: "3",
                  text:
                    "Understand what the model is capable of identifying as an error or wrong prompt.",
                },
              ]}
            />
          </Prose>
          <Wide className="mt-6 flex flex-col gap-4">
            <Figure
              src={`${A}/QwMVcZ5bLk8zkrTTD2uWx5azbIo.png`}
              alt="Error handling design"
              width={836}
              height={916}
            />
            <Figure
              src={`${A}/dnE6HCwvA0TQ4XQ1VBYVsbiqU.png`}
              alt="Error handling design detail"
              width={548}
              height={616}
            />
          </Wide>
          <Prose className="mt-8">
            <p className="cs-fg text-[15px] font-medium">
              Help users recognize, diagnose, and recover from errors
            </p>
            <p className="cs-muted mt-2 text-[14px]">
              e.g. failing to attach an image / attaching too many images.
            </p>
          </Prose>

          <div className="mt-16 md:mt-20">
            <Prose>
              <Kicker>Little bit of Prompt Engineering</Kicker>
              <Body>
                While decoding edge-case scenarios we had to play with the AI models directly to
                understand how they react to different prompts — to nudge user behaviour
                appropriately.
              </Body>
            </Prose>
            <Wide className="mt-6">
              <Figure
                src={`${A}/5o1NYfPTYctXU7wHBtYLujm14.png`}
                alt="Prompt engineering exploration"
                width={1548}
                height={794}
              />
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── Key learnings (LIGHT) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>Key learnings &amp; takeaways</Kicker>
            <div className="flex flex-col gap-4">
              <Body>
                It taught me how to be versatile and adaptable to new technologies, and how to
                partner with tech and product teams to understand the nuances of emerging
                technologies.
              </Body>
              <Body>
                This project proved a testament to my fast learning abilities and how I thrive in
                new creative environments — to put the user first in spite of whatever comes.
              </Body>
              <Body>
                It taught me a lot about how to work alongside LLM models, examples of how they
                behave, and how to understand their core more efficiently.
              </Body>
            </div>
          </Prose>
        </div>
      </Section>

      <CaseFooter
        next={{
          href: "/work/target",
          kicker: "Target Retail · Growth Design",
          title:
            "Could a few user-generated content photos/videos boost trust, clicks, and revenue?",
        }}
      />
    </div>
  );
}
