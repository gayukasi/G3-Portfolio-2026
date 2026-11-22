"use client";

import { useState } from "react";
import PacketIntro from "../../PacketIntro";

/* Review page for the Packet.ai card animation before it goes on the home page. */
export default function PacketIntroPreview() {
  const [run, setRun] = useState(0);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0b0b0c] p-8">
      <p className="font-sg text-[13px] uppercase tracking-[0.14em] text-white/50">Preview · Packet.ai card animation</p>
      <div className="relative h-[520px] w-[941px] max-w-full overflow-hidden rounded-[16px]">
        <PacketIntro key={run} />
      </div>
      <button
        onClick={() => setRun((n) => n + 1)}
        className="rounded-full border border-white/20 px-5 py-2 text-[14px] text-white transition-colors hover:bg-white hover:text-black"
      >
        ↻ Replay
      </button>
    </main>
  );
}
