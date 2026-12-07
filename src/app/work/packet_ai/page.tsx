import SiteHeader from "../../SiteHeader";
import type { Metadata } from "next";
import { Section, CaseFooter } from "../_components";
import { PacketCard } from "../../PacketModal";

export const metadata: Metadata = {
  title: "Packet.ai — Token Factory — Gayathri Kasilingam",
  description:
    "Designing the Token Factory for packet.ai, a hosted.ai project — self-serve GPU inference over one OpenAI-compatible API.",
};

export default function PacketCase() {
  return (
    <div className="accent-purple min-h-screen bg-[#07060d]">
      <SiteHeader mode="dark" />

      {/* Same content as the homepage modal, so direct links / new tabs land on the real thing. */}
      <Section tone="dark" className="dot-grid">
        <div className="mx-auto flex min-h-[72vh] max-w-[1100px] items-center justify-center px-5 py-16 md:px-8">
          <PacketCard />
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
