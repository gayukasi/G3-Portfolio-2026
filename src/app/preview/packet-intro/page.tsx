import type { Metadata } from "next";
import PacketIntroPreview from "./PacketIntroPreview";

export const metadata: Metadata = { title: "Preview · Packet.ai intro animation", robots: { index: false } };

export default function Page() {
  return <PacketIntroPreview />;
}
