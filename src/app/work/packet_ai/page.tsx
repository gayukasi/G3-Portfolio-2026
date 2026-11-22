import type { Metadata } from "next";
import { CaseNav, Section, Kicker, CaseFooter } from "../_components";

export const metadata: Metadata = {
  title: "Packet.ai — Token Factory — Gayathri Kasilingam",
  description:
    "Designing the Token Factory for packet.ai, a hosted.ai project — self-serve GPU inference over one OpenAI-compatible API.",
};

export default function PacketCase() {
  return (
    <div className="accent-purple min-h-screen bg-[#07060d]">
      <CaseNav />

      <Section tone="dark" className="dot-grid">
        <div className="mx-auto flex min-h-[72vh] max-w-[860px] flex-col items-center justify-center px-5 py-24 text-center md:px-8">
          <Kicker>packet.ai · a hosted.ai project</Kicker>
          <h1
            className="mt-5 max-w-[780px] text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:text-[52px]"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Designing the{" "}
            <span style={{ fontFamily: "var(--font-instrument-serif), serif", fontStyle: "italic" }}>
              Token Factory
            </span>
          </h1>
          <p className="mt-6 max-w-[560px] text-[15px] leading-[1.6] text-white/60">
            Self-serve GPU inference — pick a model, run it serverless or on reserved
            capacity, over one OpenAI-compatible API.
          </p>
          <span className="mono mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/55">
            <span className="size-[6px] rounded-full bg-[#8a5cf0]" />
            Case study in progress
          </span>
        </div>
      </Section>

      <CaseFooter
        next={{
          href: "/work/mesh",
          kicker: "hosted.ai · Mesh",
          title: "Could idle GPUs become someone else's cloud? A GPU marketplace, zero to revenue in 10 weeks.",
        }}
      />
    </div>
  );
}
