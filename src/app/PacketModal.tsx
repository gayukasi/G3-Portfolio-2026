"use client";

import posthog from "posthog-js";
import { useEffect, useState } from "react";

/* Quick-win Packet modal. Any element can open it with:
   window.dispatchEvent(new Event("open-packet-modal")) */
export const OPEN_PACKET_MODAL = "open-packet-modal";
export const openPacketModal = (e?: { preventDefault: () => void }) => {
  e?.preventDefault();
  posthog.capture("packet_modal_opened");
  window.dispatchEvent(new Event(OPEN_PACKET_MODAL));
};

const DEMO_URL = "https://packet-ui-refresh-demo.vercel.app/gayakasi-demo";

const COMPETITORS = [
  { name: "Together AI", domain: "together.ai" },
  { name: "Fireworks AI", domain: "fireworks.ai" },
  { name: "Baseten", domain: "baseten.co" },
  { name: "RunPod", domain: "runpod.io" },
  { name: "Nebius", domain: "nebius.com" },
];

export default function PacketModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_PACKET_MODAL, onOpen);
    return () => window.removeEventListener(OPEN_PACKET_MODAL, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-8"
      onClick={() => setOpen(false)}
    >
      <PacketCard onClose={() => setOpen(false)} />
    </div>
  );
}

/* The Packet case-study card. Rendered inside the homepage modal, and inline on /work/packet_ai
   so a shared link / new tab shows the same content and demo link. */
export function PacketCard({ onClose }: { onClose?: () => void }) {
  const inModal = Boolean(onClose);
  return (
      <div
        role={inModal ? "dialog" : undefined}
        aria-modal={inModal ? true : undefined}
        aria-labelledby="packet-modal-title"
        className={`relative flex w-full max-w-[1060px] flex-col overflow-y-auto overscroll-contain rounded-[24px] bg-white shadow-2xl sm:flex-row sm:overflow-hidden ${inModal ? "max-h-[92dvh]" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-[14px] top-[14px] z-20 rounded-full bg-black/30 p-2 text-white/85 backdrop-blur-md transition hover:bg-black/50 hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        )}

        {/* LEFT — brand hero */}
        <div className="relative flex shrink-0 flex-col overflow-hidden bg-[#3b3fb6] p-[36px] sm:w-[400px] sm:justify-between">
          <img alt="" src="/figma/packet-intro/clouds-base.webp" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,16,70,0.35)] via-[rgba(20,16,70,0.25)] to-[rgba(20,16,70,0.75)]" />
          <div className="relative flex flex-col items-start gap-[16px]">
            <img alt="packet.ai — a hosted.ai project" src="/figma/packet-logo.png" className="h-[28px] w-auto" />
            <h2 id="packet-modal-title" className="font-sg text-[27px] font-medium leading-[1.18] tracking-[-0.02em] text-white">
              Redesigning packet.ai, live and in progress
            </h2>
          </div>
          <div className="relative mt-[28px] flex flex-wrap items-center gap-[7px] sm:mt-0">
            {[
              { label: "Research", icon: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></> },
              { label: "Design", icon: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></> },
              { label: "Branding", icon: <><path d="M12 3l1.9 4.8L18.5 9.6l-4.6 1.8L12 16l-1.9-4.6L5.5 9.6l4.6-1.8Z" /></> },
              { label: "Front end", icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></> },
            ].map((r) => (
              <span key={r.label} className="flex h-[28px] items-center gap-[6px] rounded-full border border-white/20 bg-white/10 pl-[9px] pr-[12px] font-dm text-[12px] font-medium text-white backdrop-blur-md">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {r.icon}
                </svg>
                {r.label}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT — content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-1 flex-col gap-[30px] px-[38px] py-[34px] sm:overflow-y-auto">
            <section className="flex flex-col gap-[6px]">
              <h3 className="font-ic text-[11px] font-medium uppercase tracking-[0.12em] text-[#6b5cf0]">The problem</h3>
              <p className="font-dm text-[15px] leading-[1.6] text-[#1a2230]">
                packet.ai started as our CEO&rsquo;s weekend project, and it found real product-market fit. I was brought in to
                redesign it into a product that could grow with that demand.
              </p>
            </section>

            <section className="flex flex-col gap-[10px]">
              <h3 className="font-ic text-[11px] font-medium uppercase tracking-[0.12em] text-[#6b5cf0]">The focus &amp; wins</h3>
              <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-3">
                {[
                  {
                    title: "Redesigned for scale",
                    body: "MVP reshaped into a product built to scale.",
                    icon: (
                      <>
                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                        <polyline points="2 17 12 22 22 17" />
                        <polyline points="2 12 12 17 22 12" />
                      </>
                    ),
                  },
                  {
                    title: "Shipped the front end",
                    body: "Designed it, then built & shipped the UI myself.",
                    icon: (
                      <>
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </>
                    ),
                  },
                  {
                    title: "Single-click deploy",
                    body: "Token Factory flow: pick a model, deploy, done.",
                    icon: (
                      <>
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </>
                    ),
                  },
                ].map((w) => (
                  <div key={w.title} className="flex flex-col gap-[11px] rounded-[14px] border border-black/[0.08] bg-[#f7f7f9] p-[18px]">
                    <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[#6b5cf0]/10">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b5cf0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        {w.icon}
                      </svg>
                    </span>
                    <div className="flex flex-col gap-[3px]">
                      <p className="font-dm text-[14px] font-medium leading-[1.3] text-[#1a2230]">{w.title}</p>
                      <p className="font-dm text-[13px] leading-[1.5] text-[#1a2230]/70">{w.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-[10px]">
              <h3 className="font-ic text-[11px] font-medium uppercase tracking-[0.12em] text-[#6b5cf0]">Competitive research</h3>
              <div className="flex items-center gap-[12px]">
                <span className="flex items-center">
                  {COMPETITORS.map((c, i) => (
                    <img
                      key={c.name}
                      alt=""
                      src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=64`}
                      className={`size-[30px] rounded-full bg-white object-contain p-[3px] ring-1 ring-black/5 shadow-[0_2px_8px_rgba(26,34,48,0.30)] ${i === 0 ? "" : "-ml-[10px]"}`}
                      style={{ zIndex: COMPETITORS.length - i }}
                      loading="lazy"
                    />
                  ))}
                </span>
                <span className="font-dm text-[13px] leading-[1.5] text-[#1a2230]/70">
                  {COMPETITORS.map((c) => c.name).join(" · ")}
                </span>
              </div>
            </section>
          </div>

          {/* footer CTA */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-black/10 px-[38px] py-[20px]">
            <span className="flex h-[30px] items-center gap-[8px] rounded-full border border-black/10 bg-[#f7f7f9] px-[13px]">
              <span className="pulse-dot shrink-0" />
              <span className="font-dm text-[12.5px] font-medium leading-none text-[#1a2230]">Ongoing</span>
            </span>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => posthog.capture("packet_demo_clicked")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8a5cf0] to-[#46b6e6] px-5 py-2.5 font-dm text-[13.5px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(110,90,240,0.6)] transition hover:opacity-90"
            >
              View demo ↗
            </a>
          </div>
        </div>
      </div>
  );
}
