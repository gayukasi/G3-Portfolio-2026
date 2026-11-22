"use client";

/**
 * MarketplaceShowcase — full-width 16:9 product slide (Figma 195:9933).
 * Built as a fixed 1920×1080 canvas, scaled to the section width.
 */
import { useLayoutEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans, Source_Code_Pro, Inter } from "next/font/google";
import LazyVideo from "../../LazyVideo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", preload: false });
const code = Source_Code_Pro({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], weight: ["400"], display: "swap", preload: false });

const S = "/work/mesh/showcase";
const W = 1920;
const H = 1080;

type Tier = "premium" | "basic" | "general";
type Gpu = "rtx" | "h200" | "b200";

const TIER: Record<Tier, { label: string; chipBg: string; chipText: string; price: string; icon: string }> = {
  premium: { label: "Premium", chipBg: "rgba(40,182,85,0.11)", chipText: "#28b655", price: "#28b655", icon: "chip-premium.svg" },
  basic: { label: "Basic", chipBg: "#e0e7ff", chipText: "#1d4ed8", price: "#305eff", icon: "chip-basic.svg" },
  general: { label: "General", chipBg: "#fef9c3", chipText: "#a16207", price: "#e59402", icon: "chip-general.svg" },
};

const GPU: Record<Gpu, { name: string; src: string; nameW: number; img: React.CSSProperties }> = {
  rtx: { name: "RTX Pro 6000", src: "gpu-rtx6000-sm.webp", nameW: 114, img: { left: 0.5, top: 16.5, width: 114, height: 85 } },
  h200: { name: "Nvidia H200", src: "gpu-h200-sm.webp", nameW: 96, img: { left: -8.5, top: 29.5, width: 132, height: 99 } },
  b200: { name: "Nvidia B200", src: "gpu-b200-sm.webp", nameW: 96, img: { left: -12, top: 16, width: 138, height: 138 } },
};

const ROWS: [Gpu, Tier, string][][] = [
  [["rtx", "premium", "Atlanta, US East"], ["h200", "basic", "Atlanta, US East"]],
  [["rtx", "general", "New York, US East"], ["b200", "basic", "Atlanta, US East"]],
  [["rtx", "premium", "Atlanta, US East"], ["rtx", "premium", "Atlanta, US East"]],
  [["b200", "basic", "Atlanta, US East"], ["b200", "basic", "Atlanta, US East"]],
];

/* eslint-disable @next/next/no-img-element */

function Ring({ size, lg }: { size: number; lg?: boolean }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <img loading="lazy" decoding="async" src={`${S}/${lg ? "ring-bg-lg" : "ring-bg"}.svg`} alt="" className="absolute left-0 top-0 block" />
      <img loading="lazy" decoding="async"
        src={`${S}/${lg ? "ring-line-lg" : "ring-line"}.svg`}
        alt=""
        className="absolute top-0 block"
        style={{ left: lg ? 12.746 : 8.872 }}
      />
    </div>
  );
}

function PoolCard({ gpu, tier, loc }: { gpu: Gpu; tier: Tier; loc: string }) {
  const g = GPU[gpu];
  const t = TIER[tier];
  return (
    <div className="flex h-[141px] w-[558px] shrink-0 items-center justify-center gap-[12px] overflow-hidden rounded-[7px] border border-[#f1f1f1] bg-white px-[11px] py-[10px]">
      <div className="relative h-[118px] w-[114px] shrink-0 overflow-hidden rounded-[8px] bg-[#f4f4f4]">
        <img src={`${S}/${g.src}`} loading="lazy" alt="" className="absolute max-w-none object-cover" style={g.img} />
      </div>
      <div className="flex w-[401px] shrink-0 flex-col items-end gap-[16px]">
        <div className="flex w-full flex-col items-start">
          <div className="flex w-full items-center justify-between">
            <div className="flex w-[157px] items-center gap-[4px]">
              <p className={`${jakarta.className} text-[16px] font-semibold leading-[24px] text-black`} style={{ width: g.nameW }}>
                {g.name}
              </p>
              <span
                className="flex w-[57px] items-center justify-center gap-[2.505px] rounded-full px-[5.011px] py-[2.505px]"
                style={{ background: t.chipBg }}
              >
                <img loading="lazy" decoding="async" src={`${S}/${t.icon}`} alt="" className="block" />
                <span className={`${jakarta.className} text-[7.516px] font-semibold leading-[10.022px]`} style={{ color: t.chipText }}>
                  {t.label}
                </span>
              </span>
            </div>
            <span
              className={`${code.className} flex h-[29px] w-[55px] items-center justify-center rounded-[4px] text-[12px] font-semibold tracking-[-0.36px] text-white`}
              style={{ background: t.price }}
            >
              $3/hr
            </span>
          </div>
          <div className={`${code.className} flex items-center gap-[3px] text-[#181818]`}>
            <span className="text-[14px] tracking-[-0.42px]">🇺🇸</span>
            <span className="w-[159px] text-[11px] tracking-[-0.33px]">{loc}</span>
          </div>
        </div>
        <div className={`${code.className} flex w-full flex-col items-start justify-center gap-[12px] text-[#181818]`}>
          <div className="flex items-center gap-[9px]">
            <Ring size={19.579} />
            <span className="text-[11px] tracking-[-0.33px]">40% AVG UTILIZATION</span>
          </div>
          <div className="flex w-full items-center gap-[96px]">
            <div className="flex w-[203px] items-start gap-[6px] whitespace-nowrap text-[10px] tracking-[-0.3px]">
              <span>Mid size Supplier, 99% uptime</span>
              <span className="font-bold">More info &gt;</span>
            </div>
            <div className="flex w-[102px] items-center gap-[5px]">
              <span className="text-[12px] font-bold tracking-[-0.36px]">Subscribe</span>
              <img loading="lazy" decoding="async" src={`${S}/toggle.svg`} alt="" className="block" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tab({ icon, label, count, active, dark }: { icon: string; label: string; count?: number; active?: boolean; dark?: boolean }) {
  return (
    <div
      className="flex items-center justify-center gap-[10px] rounded-[4px] px-[16px] py-[9px]"
      style={{ background: dark ? "#222" : active ? "#e5e7eb" : "#fff" }}
    >
      <img loading="lazy" decoding="async" src={`${S}/${icon}`} alt="" className="block" />
      <span className="text-[14px] font-semibold leading-[20px]" style={{ color: dark ? "#eef2ff" : "#1e1e1e" }}>
        {label}
      </span>
      {count != null && (
        <span className="flex size-[20px] items-center justify-center rounded-[3px] bg-[#d4d4d4] text-[12px] font-semibold leading-[16px] text-[#444]">
          {count}
        </span>
      )}
    </div>
  );
}

function Filter({ dot, label }: { dot?: string; label: string }) {
  return (
    <div className={`${inter.className} flex h-[32px] items-center justify-center gap-[6px] rounded-[6px] border border-[#e5e5e5] bg-white px-[12px] py-[6px] text-[12px] text-[#171717]`}>
      {dot && <img loading="lazy" decoding="async" src={`${S}/${dot}`} alt="" className="block" />}
      {label}
    </div>
  );
}

function DetailRow({ label, children, h, col }: { label: string; children: React.ReactNode; h: number; col?: boolean }) {
  return (
    <div
      className={`flex w-full rounded-[11.494px] border-[1.437px] border-[#dfdfdf] bg-white p-[22.988px] text-[17.241px] ${
        col ? "flex-col items-start justify-center gap-[11.494px]" : "items-center justify-center gap-[11.494px]"
      }`}
      style={{ height: h }}
    >
      <div className={`flex h-[34.482px] items-center ${col ? "w-full" : "min-w-px flex-1"}`}>
        <span className="whitespace-nowrap font-semibold text-[#222]">{label}</span>
      </div>
      {children}
    </div>
  );
}

function Canvas() {
  return (
    <div className={`${jakarta.className} relative bg-[#fafafa]`} style={{ width: W, height: H }}>
      <LazyVideo
        sources={[[`${S}/mesh-green-bg-720.mp4`, "video/mp4"]]}
        poster={`${S}/mesh-green-bg-poster.webp`}
        className="pointer-events-none absolute left-0 top-[-23px] h-[1126px] w-[2001px] max-w-none object-cover"
      />

      {/* Pools dashboard */}
      <div
        className="absolute left-[130px] top-[190px] flex w-[1167px] flex-col items-start gap-[13px] rounded-[12px] bg-[#fafafa] px-[16px] py-[26px]"
        style={{ filter: "drop-shadow(0px 8px 13.05px rgba(0,0,0,0.25))" }}
      >
        <div className="flex w-full items-center rounded-[8px] border border-[#f5f5f5] bg-white p-[8px]">
          <div className="flex w-[1122px] items-center justify-between">
            <div className="flex items-center gap-[8px]">
              <Tab icon="icon-available.svg" label="Available pools" active />
              <Tab icon="icon-mysubs.svg" label="My Subscriptions" count={12} />
              <Tab icon="icon-published.svg" label="Published Pools" count={36} />
            </div>
            <Tab icon="icon-manage.svg" label="Manage my pools" dark />
          </div>
        </div>

        <div className="flex items-center gap-[5px]">
          <Filter dot="dot-green.svg" label="Fast & dedicated" />
          <Filter dot="dot-orange.svg" label="Performance" />
          <Filter dot="dot-blue.svg" label="Efficient" />
          <Filter label="Near Me" />
          <div className="flex h-[32px] w-[141px] items-center gap-[16px] overflow-hidden rounded-[6px] border border-[#e5e5e5] bg-white px-[16px] py-[4px]">
            <span className="min-w-px flex-1 whitespace-nowrap text-[12px] leading-[20px] text-[#616161]">All GPU Models</span>
            <img loading="lazy" decoding="async" src={`${S}/chevron-down.svg`} alt="" className="block size-[16px]" />
          </div>
        </div>

        <div className="flex w-full flex-col gap-[9px]">
          {ROWS.map((row, i) => (
            <div key={i} className="flex w-full items-center gap-[10px]">
              {row.map(([gpu, tier, loc], j) => (
                <PoolCard key={j} gpu={gpu} tier={tier} loc={loc} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Pool detail panel */}
      <div
        className="absolute left-[1115px] top-[82px] flex h-[1022.972px] w-[727px] flex-col items-start justify-between rounded-[22.988px] bg-white p-[34.482px]"
        style={{ filter: "drop-shadow(-4px 15px 14.7px rgba(0,0,0,0.25))" }}
      >
        <div className="flex w-full flex-col gap-[18.678px]">
          <div className="flex w-full items-center justify-between">
            <p className="whitespace-nowrap text-[17.241px] text-[#525252]">
              My Pools /<span className="font-bold"> rtx6000-pool2</span>
            </p>
            <img loading="lazy" decoding="async" src={`${S}/close.svg`} alt="" className="block" />
          </div>

          <div className="flex w-full flex-col gap-[34.482px]">
            <div className="relative h-[189.652px] w-full overflow-hidden rounded-[11.494px] bg-[#f4f4f4]">
              <img loading="lazy" decoding="async" src={`${S}/gpu-b200-sm.webp`} alt="" className="absolute left-[229.88px] top-[25.86px] size-[198.273px] max-w-none object-cover" />
            </div>

            <div className="flex w-full flex-col gap-[17.241px]">
              <div className="flex items-center justify-center gap-[260.053px]">
                <div className="flex items-center gap-[17.241px]">
                  <p className="whitespace-nowrap text-[28.735px] font-bold text-[#222]">RTX Pro 6000</p>
                  <span className="flex w-[130.745px] items-center justify-center gap-[5.747px] rounded-full bg-[#e7f7ec] px-[11.494px] py-[5.747px]">
                    <img loading="lazy" decoding="async" src={`${S}/chip-premium-lg.svg`} alt="" className="block" />
                    <span className="text-[17.241px] font-semibold leading-[22.988px] text-[#128d39]">Premium</span>
                  </span>
                </div>
                <span
                  className={`${code.className} flex h-[41.666px] w-[79.022px] items-center justify-center rounded-[5.747px] bg-[#28b655] text-[17.241px] font-semibold tracking-[-0.5172px] text-white`}
                >
                  $3/hr
                </span>
              </div>
              <p className="w-full text-[18px] leading-[1.0022] text-[#616161]">
                Published pool is accessible &amp; can be used by direct &amp; marketplace subscribed users on a first come basis
              </p>
              <div className="flex w-full flex-col gap-[10px]">
                <DetailRow label="Tier" h={74.711}>
                  <p className="w-[426.717px] text-right text-[#222]">Basic Tier: Sharing ratio 2x | High Security | 20-60sec quantum</p>
                </DetailRow>
                <DetailRow label="Average utilization" h={57.47}>
                  <Ring size={28.13} lg />
                  <span className="whitespace-nowrap text-[#444]">44%</span>
                </DetailRow>
                <DetailRow label="Location" h={57.47}>
                  <span className="whitespace-nowrap text-[#444]">🇺🇸 Atlanta, US East</span>
                </DetailRow>
                <DetailRow label="About Supplier" h={100.573} col>
                  <span className="whitespace-nowrap text-[#444]">Mid Size Supplier | 99% SLA uptime | 10s Latency</span>
                </DetailRow>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-[198.273px] w-full flex-col items-start justify-end gap-[7.184px]">
          <div className="flex w-full flex-col items-start gap-[5.747px]">
            <p className="text-[17.241px] font-bold text-[#444]">Pool identifier name</p>
            <div className="flex h-[57.47px] w-full items-center rounded-[5.747px] border-[1.437px] border-[#dfdfdf] bg-white px-[22.988px] py-[15.804px]">
              <span className="text-[20.115px] text-[#222]">24 hours</span>
            </div>
          </div>
          <div className="flex h-[68.964px] w-[658.036px] items-center justify-center rounded-[11.494px] bg-[#262626] px-[22.988px] py-[21.551px]">
            <span className="whitespace-nowrap text-[20.115px] font-semibold text-white">Confirm Subscription</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarketplaceShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Mesh marketplace: available GPU pools and pool detail"
      className="relative w-full overflow-hidden bg-[#4caf50]"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
        aria-hidden
      >
        <Canvas />
      </div>
    </section>
  );
}
