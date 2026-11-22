"use client";

/**
 * PacketIntro — animated art for the home-page Packet.ai card (Figma 199:138).
 * A GPU-selection card emerges out of drifting clouds; a soft purple glow
 * then travels across it. Built on a 1935×1080 canvas scaled to cover the parent.
 * Animation starts when scrolled into view and respects prefers-reduced-motion.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Nunito_Sans, Geist_Mono } from "next/font/google";

const nunito = Nunito_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", preload: false });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["700"], display: "swap", preload: false });

const P = "/figma/packet-intro";
const W = 1935;
const H = 1080;

const SPECS: [string, string, string][] = [
  ["icon-vram.svg", "VRAM", "133GB"],
  ["icon-vcpu.svg", "vCPU", "48"],
  ["icon-ram.svg", "RAM", "400GB"],
  ["icon-disk.svg", "Local disk", "1000GB NVMe"],
  ["icon-storage.svg", "Storage", "None"],
  ["icon-regions.svg", "Regions", "San Jose"],
];

// Static radial tints from the Figma card fill (purple / cyan / teal corners).
const CARD_FILL = [
  "radial-gradient(58px 62px at 85.5px 74.6px, rgba(138,92,240,0.22), rgba(138,92,240,0) 62%)",
  "radial-gradient(52px 58px at 399.2px 63.9px, rgba(70,182,230,0.18), rgba(70,182,230,0) 62%)",
  "radial-gradient(57px 62px at 323.2px 511.4px, rgba(138,92,240,0.13), rgba(138,92,240,0) 64%)",
  "radial-gradient(44px 49px at 19px 490px, rgba(42,212,195,0.10), rgba(42,212,195,0) 64%)",
  "#141a26",
].join(", ");

/* eslint-disable @next/next/no-img-element */

function SelectionCard() {
  const fv = { fontVariationSettings: '"YTLC" 500, "wdth" 100' } as React.CSSProperties;
  return (
    <div
      className={`${nunito.className} pk-card absolute left-[1144px] top-[243px] flex h-[532.667px] w-[475.24px] flex-col items-start gap-[14.044px] overflow-hidden rounded-[8.426px] p-[22.471px]`}
      style={{
        background: CARD_FILL,
        boxShadow:
          "-7px -4px 81px 0px rgba(155,110,243,0.18), 0px 1.404px 2.809px 0px rgba(0,0,0,0.45), 0px 5.618px 19.662px 0px rgba(0,0,0,0.3), inset 0px 1.404px 0px 0px rgba(255,255,255,0.05)",
      }}
    >
      {/* travelling purple glow */}
      <div aria-hidden className="pk-glow pointer-events-none absolute left-0 top-0 h-[260px] w-[260px] rounded-full" />

      <div className="pk-item relative flex w-full items-center justify-between" style={{ ["--d" as string]: "0ms" }}>
        <p className="text-[14.044px] font-bold uppercase leading-[21.066px] tracking-[1.1235px] text-[#828b9e]" style={fv}>
          Your selection
        </p>
        <div className="flex items-center gap-[8.426px]">
          <span className="size-[9.831px] rounded-[4.915px] bg-[#2ad4c3]" />
          <p className="text-[15.449px] font-medium leading-[23.173px] text-[#2ad4c3]" style={fv}>
            2 GPU slots free
          </p>
        </div>
      </div>

      <div className="pk-item relative flex flex-col items-start" style={{ ["--d" as string]: "80ms" }}>
        <p className="flex h-[33.706px] items-center text-[22.471px] font-bold leading-[33.706px] text-[#eef1f8]" style={fv}>
          2 × NVIDIA A100
        </p>
        <p className="h-[28.088px] pt-[2.809px] text-[16.853px] leading-[25.279px] text-[#828b9e]" style={fv}>
          Ampere · Dynamic
        </p>
      </div>

      <dl
        className="pk-item relative grid w-full grid-cols-[206.71px_206.73px] grid-rows-[49.15px_49.15px_49.15px] gap-x-[16.853px] gap-y-[11.235px]"
        style={{ ["--d" as string]: "160ms" }}
      >
        {SPECS.map(([icon, term, val]) => (
          <div key={term} className="flex flex-col items-start gap-[2.809px]">
            <dt className="flex w-full items-center gap-[5.618px]">
              <img src={`${P}/${icon}`} alt="" className="block size-[15.449px]" />
              <span className="whitespace-nowrap text-[14.044px] uppercase leading-[21.066px] tracking-[0.5618px] text-[#828b9e]" style={fv}>
                {term}
              </span>
            </dt>
            <dd className="h-[25.279px] w-full overflow-hidden whitespace-nowrap text-[16.853px] font-medium leading-[25.279px] text-[#eef1f8]" style={fv}>
              {val}
            </dd>
          </div>
        ))}
      </dl>

      <div className="pk-item relative h-[1.404px] w-full bg-[#242d3e]" style={{ ["--d" as string]: "220ms" }} />

      <div className="pk-item relative h-[42.132px] w-full whitespace-nowrap" style={{ ["--d" as string]: "260ms" }}>
        <p className={`${geistMono.className} absolute left-0 top-[1.4px] text-[28.088px] font-bold leading-[42.132px] text-[#eef1f8]`}>$3.75</p>
        <p className="absolute left-[87.07px] top-[14.04px] text-[15.449px] leading-[23.173px] text-[#828b9e]" style={fv}>
          /hr
        </p>
      </div>

      <div className="pk-item relative flex w-full flex-1 flex-col items-start justify-end" style={{ ["--d" as string]: "320ms" }}>
        <div className="w-full pt-[11.235px]">
          <div className="flex h-[70.923px] w-[430.298px] items-center justify-center gap-[12.64px] rounded-[8.426px] bg-gradient-to-r from-[#8a5cf0] to-[#46b6e6] p-[19.662px]">
            <img src={`${P}/icon-rocket.svg`} alt="" className="block size-[22.471px]" />
            <p className="whitespace-nowrap text-center text-[21.066px] font-semibold leading-[31.599px] text-white" style={fv}>
              Review &amp; deploy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PacketIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [play, setPlay] = useState(false);

  // Cover-fit the 1935×1080 canvas inside the parent.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width) setScale(Math.max(r.width / W, r.height / H)); // measure before first paint (no blank flash)
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.max(width / W, height / H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start the reveal the first time the card scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={`pk-scene absolute inset-0 overflow-hidden ${play ? "pk-play" : ""}`}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
      >
        {/* back clouds — slow drift */}
        <div className="pk-clouds absolute inset-0">
          <img src={`${P}/clouds-base.webp`} alt="" className="absolute inset-0 size-full max-w-none object-cover" />
          {/* ascii "pixels" on their own layer so they can blow in the wind */}
          <div className="pk-pixels absolute inset-0">
            <img src={`${P}/cloud-pixels.webp`} alt="" className="absolute inset-0 size-full max-w-none object-cover" />
          </div>
          <div className="absolute left-[1723px] top-[867px] h-[83px] w-[81px] bg-gradient-to-b from-[#516fd1] to-[#4255cd]" />
        </div>

        <SelectionCard />

        {/* front mist — covers the card, then thins out so the card emerges */}
        <div className="pk-mist pointer-events-none absolute left-[960px] top-[90px] h-[840px] w-[860px]">
          <img
            src={`${P}/clouds-base.webp`}
            alt=""
            className="absolute max-w-none"
            style={{ left: -960, top: -90, width: W, height: H, objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}
