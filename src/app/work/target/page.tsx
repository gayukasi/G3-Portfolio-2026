import SiteHeader from "../../SiteHeader";
import type { Metadata } from "next";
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
  CaseFooter,
} from "../_components";

const A = "/work/target";

export const metadata: Metadata = {
  title: "Target Australia — Growth Design — Gayathri Kasilingam",
  description:
    "Pixels, proof, profit. Target's experiment-led revenue growth — a UGC experiment that lifted revenue per visitor by 3.2% in the test group.",
};

export default function TargetCase() {
  return (
    <div className="accent-red min-h-screen bg-white">
      <SiteHeader mode="light" />

      {/* ── Hero (light, dotted) ── */}
      <Section tone="light" className="dot-grid-light border-b border-black/5">
        <div className="mx-auto max-w-[860px] px-5 pb-14 pt-16 text-center md:px-8 md:pb-20 md:pt-24">
          <h1
            className="cs-fg mx-auto max-w-[780px] text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[48px]"
            style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
          >
            Pixels, Proof, Profit.
            <br />
            <span className="cs-accent">Target&apos;s</span> Experiment-led Revenue Growth.
          </h1>
          <p className="cs-soft mx-auto mt-6 max-w-[560px] text-[15px] leading-[1.7]">
            In a high-stakes retail environment, I designed tests that moved the needle. My role?
            Finding, designing, and validating UX changes that boosted real revenue.
          </p>
          <div className="cs-border mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border bg-white px-5 py-2.5 shadow-sm">
            <Tag>Growth Design</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>A/B Tests</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>E-commerce</Tag>
            <span className="cs-accent opacity-60">•</span>
            <Tag>Data-Driven UX</Tag>
          </div>
        </div>
      </Section>

      {/* ── Intro video + My role + Approach (light) ── */}
      <Section tone="light">
        <div className="py-12 md:py-16">
          <Wide>
            <VideoBlock src={`${A}/LcXj14wjlhCNXwm5vRNRstIapWY.mp4`} />
          </Wide>

          <div className="mt-14 md:mt-20">
            <Prose>
              <Kicker>My role</Kicker>
              <div className="flex flex-col gap-4">
                <Body>
                  As a Growth &amp; Product Design Consultant at Target Retail Australia, I was
                  embedded within core product teams to lead data-driven design experiments that
                  directly influenced revenue-critical journeys.
                </Body>
                <Body>
                  My role was to identify high-impact opportunities, test relentlessly, and optimize
                  for maximum ROI per pixel.
                </Body>
              </div>
            </Prose>
          </div>

          <div className="mt-14 md:mt-20">
            <Prose>
              <H2>My approach: lean, fast, and business-centric</H2>
              <div className="mt-5">
                <Body>
                  We embraced a core philosophy: Lean UX. This meant building only what we needed to
                  test, moving fast, and validating early. Failure wasn&apos;t a setback; it was
                  feedback that propelled us forward. Every experiment was designed with clear
                  business goals, ensuring direct alignment with our revenue objectives.
                </Body>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Lean UX: build only what you need to test.",
                  "Move fast, validate early: failure is feedback.",
                  "Wear the PM hat: prioritize business goals too.",
                  "At scale, every pixel is profit.",
                ].map((t) => (
                  <div key={t} className="cs-card cs-fg rounded-xl border p-4 text-[14px] leading-[1.55]">
                    {t}
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Body>
                  When you&apos;re serving over 12 million users and generating billions in revenue,
                  even a 1% uplift isn&apos;t a minor win — it&apos;s millions saved or earned. 💸
                </Body>
              </div>
            </Prose>
            <Wide className="mt-8">
              <VideoBlock
                src={`${A}/VUeZ01fRrEeqYxHBy4x98HDp29o.mp4`}
                caption="AI-generated video using Google's Veo"
              />
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── Experiment One (light-2) ── */}
      <Section tone="light-2">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>Experiment One</Kicker>
            <H2>
              Could a few user-generated content photos/videos boost trust, clicks, and revenue?
            </H2>
            <div className="mt-5">
              <Lead>
                Customers doubt perfection. By showcasing real user photos instead of studio shots,
                we grounded expectations — and trust soared.
              </Lead>
            </div>
          </Prose>
          <Wide className="mt-8">
            <Figure
              src={`${A}/Zglm8Im3TuzgaJK5oQCbwSahf8.jpg`}
              alt="UGC on product display pages"
              width={1400}
              height={900}
            />
          </Wide>
          <Prose className="mt-8">
            <Body>
              One of our primary hypotheses centered on User Generated Content (UGC). We knew
              customers often doubt perfection; studio-shot photos, while polished, lacked
              authenticity. By showcasing real user photos on Product Display Pages (PDPs), we aimed
              to ground expectations, build trust, and overcome purchasing hesitation.
            </Body>
          </Prose>
        </div>
      </Section>

      {/* ── TL;DR + Challenge + Bypassing (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <div
              className="rounded-2xl border p-6 md:p-7"
              style={{
                borderColor: "color-mix(in srgb, var(--accent) 28%, transparent)",
                background: "color-mix(in srgb, var(--accent) 5%, transparent)",
              }}
            >
              <span className="mono cs-accent text-[11px] uppercase tracking-[0.18em]">
                TL;DR 💡
              </span>
              <div className="cs-muted mt-4 flex flex-col gap-3 text-[14.5px] leading-[1.7]">
                <p>
                  We wanted to include Instagram/Twitter posts related to the product on the display
                  page to gain more user trust. But early on, we hit a roadblock with the API we needed for
                  this.
                </p>
                <p>
                  A strict &apos;lean UX&apos; mindset forced me to prove value with static photos
                  without the API.
                </p>
                <p className="cs-fg">
                  That decision led directly to our{" "}
                  <span className="cs-accent font-medium">+3.2% revenue per visitor in the test group.</span>
                </p>
              </div>
            </div>
          </Prose>

          <div className="mt-14 md:mt-20">
            <Prose>
              <H2>The challenge: authenticity meets unexpected technical hurdles</H2>
              <div className="mt-5 flex flex-col gap-4">
                <Body>
                  We recognized that while polished studio shots conveyed product quality, they often
                  lacked the authenticity that builds genuine user trust. Our hypothesis was simple:
                  could integrating User Generated Content (UGC) directly onto Product Display Pages
                  (PDPs) create a stronger sense of relatability, overcome purchase hesitation, and
                  directly impact conversion rates?
                </Body>
                <Body>
                  An API roadblock presented a significant technical hurdle, threatening to delay our
                  experiment and impact our timelines.
                </Body>
              </div>
            </Prose>
            <Wide className="mt-8">
              <Figure
                src={`${A}/wVYKM3AYXEK7OAvI61s89m9r8w.png`}
                alt="Researching industry best practices"
                width={1400}
                height={900}
                caption="Researched industry best practices & the main 'why' behind doing this."
              />
            </Wide>
          </div>

          <div className="mt-14 md:mt-20">
            <Prose>
              <H2>My approach: bypassing roadblocks with resourceful lean design</H2>
            </Prose>
            <Wide className="mt-8">
              <Figure
                src={`${A}/FfJrvEmGzlkle6DD2WoZVgh3rw.jpg`}
                alt="Game plan — static photos with usernames"
                width={1400}
                height={900}
                caption="Our game plan: use static photos with usernames, just enough to run the experiment."
              />
            </Wide>
          </div>
        </div>
      </Section>

      {/* ── Results (light-2) ── */}
      <Section tone="light-2">
        <div className="py-16 md:py-24">
          <Prose>
            <Kicker>The Results</Kicker>
            <H2>+3.2% revenue per visitor — validating our ingenuity</H2>
            <div className="cs-card mt-6 rounded-2xl border p-8 text-center">
              <p
                className="cs-accent text-[56px] font-medium leading-none tracking-[-0.03em] md:text-[72px]"
                style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
              >
                +3.2%
              </p>
              <p className="cs-muted mt-3 text-[13px]">revenue per visitor in the test group, in three weeks</p>
            </div>
            <div className="mt-6">
              <Body>
                The impact was undeniable. In just three weeks, our UGC experiment lifted
                revenue per visitor in the test group by 3.2%. This wasn&apos;t just a number; it was a
                clear signal that prompted our investment decision, greenlighting a full-feature
                rollout the very next month.
              </Body>
            </div>
          </Prose>
        </div>
      </Section>

      {/* ── Looking forward (light) ── */}
      <Section tone="light">
        <div className="py-16 md:py-24">
          <Prose>
            <H2>Looking forward: scaling for continuous growth</H2>
          </Prose>
          <Wide className="mt-8">
            <VideoBlock
              src={`${A}/LcXj14wjlhCNXwm5vRNRstIapWY.mp4`}
              caption="Visualization of how this would look in the full rolled-out version"
            />
          </Wide>
          <Prose className="mt-8">
            <div className="mt-2">
              <Body>
                Building on this success, we&apos;ve outlined key next steps to further optimize and
                scale the impact of UGC:
              </Body>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {[
                {
                  t: "Curating selected UGCs",
                  d: "Implementing a robust curation process to feature the most impactful and relevant content, further amplifying trust and conversion rates.",
                },
                {
                  t: "Content creator recognition",
                  d: "Exploring avenues to recognize and reward content creators, fostering a vibrant community and encouraging more high-quality submissions.",
                },
                {
                  t: "Automatic video-play experimentation",
                  d: "Piloting automatic video play for select UGC to capture user attention more effectively and provide richer product context.",
                },
              ].map((s) => (
                <div key={s.t} className="cs-card rounded-xl border p-5">
                  <p className="cs-fg text-[15px] font-medium">{s.t}</p>
                  <p className="cs-muted mt-2 text-[14px] leading-[1.7]">{s.d}</p>
                </div>
              ))}
            </div>
          </Prose>
        </div>
      </Section>

      <CaseFooter
        next={{
          href: "/work/mesh",
          kicker: "Mesh · hosted.ai · Product Design",
          title: "Designing and shipping a two-sided GPU marketplace in 10 weeks.",
        }}
      />
    </div>
  );
}
