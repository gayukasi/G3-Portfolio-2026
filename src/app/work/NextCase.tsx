import { HostedAiCard, PacketCard, MeshCardMobile, PacketCardMobile } from "../WorkCards";

/* End-of-case-study cross-link: hands the reader the "other half" of the work.
   Packet = craft & shipped UI, Mesh = process & decisions. */
const CASES = {
  mesh: {
    href: "/work/mesh",
    name: "Mesh Marketplace",
    lens: "Process & decisions",
    lead: "Curious how I get there?",
    body: "Mesh shows the full process — research, wireframes, design system to screens.",
    accent: "#16a34a",
  },
  packet: {
    href: "/work/packet_ai",
    name: "packet.ai",
    lens: "Craft & shipped UI",
    lead: "Want to see the polish?",
    body: "Packet is the craft side — interactions, UI details, shipped product.",
    accent: "#9b6ef3",
  },
} as const;

export default function NextCase({ to }: { to: keyof typeof CASES }) {
  const c = CASES[to];
  return (
    <section className="border-t border-white/10 bg-[#0e0e10] px-5 py-14 md:px-8 md:py-20">
      <div className="mx-auto flex max-w-[941px] flex-col gap-6">
        <div className="flex flex-col gap-3">
          <span className="font-jb inline-flex items-center gap-2 text-[11px] uppercase tracking-[1.4px] text-white/50">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.accent }} />
            Next case study
          </span>
          <p className="font-sg max-w-[720px] text-[22px] font-medium leading-[1.3] text-white md:text-[28px]">
            {c.lead} <span className="text-white/55">{c.body}</span>
          </p>
        </div>
        {/* the same card as on the homepage */}
        <div className="hidden lg:block">{to === "mesh" ? <HostedAiCard /> : <PacketCard />}</div>
        <div className="mx-auto w-full max-w-[480px] lg:hidden">{to === "mesh" ? <MeshCardMobile /> : <PacketCardMobile />}</div>
      </div>
    </section>
  );
}
