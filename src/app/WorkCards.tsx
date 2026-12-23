"use client";

/* Work cards shared by the homepage and the end-of-case-study "Next" section,
   so both always look identical. */
import React from "react";
import MeshGlobe from "./work/mesh/MeshGlobe";
import PacketIntro from "./PacketIntro";
import HoverGlow from "./HoverGlow";

const imgHostedAiLogoHorisontalWhite = "/figma/hostedai-logo-white.webp";
const imgPacketLogo = "/figma/packet-logo.png";

export const MESH_GREEN = "#16a34a"; // mesh brand green

/* circle-arrow custom cursor (so hovering a project card signals "open") */
export function arrowCursor(hex: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><circle cx='16' cy='16' r='15' fill='${hex}'/><path d='M12 20L20 12M13.5 12h6.5v6.5' stroke='white' stroke-width='2.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 16 16, pointer`;
}

/* gradient-filled circle-arrow cursor (packet.ai brand: purple → blue) */
function gradientArrowCursor(from: string, to: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/></linearGradient></defs><circle cx='16' cy='16' r='15' fill='url(#g)'/><path d='M12 20L20 12M13.5 12h6.5v6.5' stroke='white' stroke-width='2.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 16 16, pointer`;
}

function BrandFigma() {
  return (
    <span className="flex size-[28px] items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
      <svg width="12" height="18" viewBox="0 0 38 57" aria-hidden>
        <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    </span>
  );
}

function BrandClaude() {
  return (
    <span className="flex size-[28px] items-center justify-center rounded-full border border-black/10 bg-[#f7f4ee] shadow-sm">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#d97757" aria-hidden>
        <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
      </svg>
    </span>
  );
}

function BrandAtlassian() {
  return (
    <span className="flex size-[28px] items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
        <path fill="#2684FF" d="M7.1 11.2c-.3-.3-.8-.3-1 .1L1.1 21.4c-.2.4.1.9.6.9h6.9c.3 0 .5-.2.6-.4 1.5-3 .6-7.6-2.1-10.7z" />
        <path fill="#0052CC" d="M11.2 1.3c-2.8 4.4-2.6 9.3-.8 12.9l3.4 6.7c.1.2.4.4.6.4h6.9c.5 0 .8-.5.6-.9L12.2 1.3c-.2-.4-.8-.4-1 0z" />
      </svg>
    </span>
  );
}

function BrandVercel() {
  return (
    <span className="flex size-[28px] items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="#000" aria-hidden>
        <path d="m12 1.608 12 20.784H0Z" />
      </svg>
    </span>
  );
}

export function BrandTrio({ third = "atlassian" }: { third?: "atlassian" | "vercel" }) {
  return (
    <span className="flex items-center">
      <BrandFigma />
      <span className="-ml-[9px]"><BrandClaude /></span>
      <span className="-ml-[9px]">{third === "vercel" ? <BrandVercel /> : <BrandAtlassian />}</span>
    </span>
  );
}

function ArrowGlyph({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/* ↗ beside a title that fills into a coloured circle on card hover.
   `arrowColor` = colour of the default glyph, `fill` = hover circle colour. */
function TitleArrow({ fill = MESH_GREEN, arrowColor = "#1a2230" }: { fill?: string; arrowColor?: string }) {
  return (
    <span className="relative ml-[8px] inline-flex size-[28px] shrink-0 translate-y-[6px] items-center justify-center">
      <span
        className="absolute text-[20px] leading-none transition-all duration-200 group-hover:scale-50 group-hover:opacity-0"
        style={{ color: arrowColor }}
      >
        ↗
      </span>
      <span
        className="flex size-[28px] scale-50 items-center justify-center rounded-full opacity-0 shadow-sm transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
        style={{ background: fill }}
      >
        <ArrowGlyph color="white" />
      </span>
    </span>
  );
}

export function HostedAiCard() {
  return (
    <a
      href="/work/mesh"
      className="group relative block h-[520px] w-full shrink-0 overflow-clip rounded-[16px]"
      style={{ cursor: arrowCursor(MESH_GREEN) }}
      data-name="Card · hosted.ai"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[16px]">
        <MeshGlobe />
      </div>
      <div className="absolute left-0 top-0 h-full w-[960px]">
        <div className="absolute left-[40px] top-[32px] flex w-[483px] flex-col items-start gap-[19px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[22px]">
            <div className="relative h-[32.926px] w-[137px] shrink-0">
              <img alt="" className="absolute inset-0 size-full max-w-none object-cover" style={{ filter: "brightness(0) saturate(100%)" }} src={imgHostedAiLogoHorisontalWhite} />
            </div>
            <span
              className="font-dm block min-w-full text-[24px] font-medium leading-[30.24px] text-[#1a2230]"
              style={{ fontVariationSettings: '"opsz" 14' }}
            >
              {`Could `}
              <span className="font-pf font-medium italic tracking-[-0.02em]">idle GPUs</span>
              {` become someone else’s cloud? Designing a `}
              <span className="transition-colors duration-200 group-hover:text-[#16a34a]">GPU marketplace</span>
              {` from `}
              <span className="font-pf font-medium italic tracking-[-0.02em]">zero to revenue</span>
              {` in 10 weeks`}
            </span>
          </div>
          <div className="flex items-center gap-[14px]">
            <div className="flex h-[32px] shrink-0 items-center rounded-[14px] border border-[rgba(0,0,0,0.12)] bg-[rgba(0,0,0,0.04)] px-[15px] pb-[7px] pt-[8px]">
              <p className="font-ic shrink-0 text-center text-[14px] font-medium leading-[0] text-[#1a2230] whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>
                <span className="leading-[16.8px]">{`0 `}</span>
                <span className="font-ic font-bold leading-[16.8px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`→ `}</span>
                <span className="leading-[16.8px]">{`1 • B2B Marketplace, AI Infra`}</span>
              </p>
            </div>
            <BrandTrio />
          </div>
          <div className="flex h-[50px] w-[343px] shrink-0 flex-col items-start">
            <p className="font-dm w-[343px] shrink-0 text-[14px] font-normal leading-[17.64px] tracking-[0.28px] text-[#5c5c5c]" style={{ fontVariationSettings: '"opsz" 14' }}>GPU Marketplace built for CloudFest 2026, making revenue right away with 350+ signups.</p>
          </div>
        </div>
      </div>
    </a>
  );
}

export function PacketCard() {
  return (
    <a
      href="/work/packet_ai"
      aria-label="Open Packet.ai case study"
      className="group relative block h-[520px] w-full shrink-0 overflow-clip rounded-[16px]"
      style={{ cursor: gradientArrowCursor("#8a5cf0", "#46b6e6") }}
      data-name="Card · Packet.ai"
    >
      <PacketIntro />
      <HoverGlow />
      {/* info — top-left (like the hosted.ai card) */}
      <div className="absolute left-[40px] top-[60px] flex w-[468px] flex-col items-start gap-[18px] text-left">
        <img loading="lazy" decoding="async" alt="packet.ai — a hosted.ai project" src={imgPacketLogo} className="h-[32px] w-auto" />
        <p className="font-dm text-[24px] font-medium leading-[30.24px] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>
          {`Designing `}
          <span>GPU compute</span>
          {` you can `}
          <span>deploy, before your</span>{" "}
          <span>coffee</span>
          {` cools.`}
        </p>
        <div className="flex h-[32px] items-center rounded-[14px] border border-white/15 bg-white/[0.07] px-[15px] backdrop-blur-sm">
          <p className="font-ic text-[13px] font-medium leading-[16.8px] text-white/90 whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>SHIPPED BY ME · DEVELOPER TOOLS · RESEARCH</p>
        </div>
        <p className="font-dm w-[360px] text-[13px] font-normal leading-[19px] tracking-[0.28px] text-[rgba(255,255,255,0.72)]" style={{ fontVariationSettings: '"opsz" 14' }}>packet.ai — a hosted.ai project. Pick a model, run it serverless or on reserved GPUs, over one OpenAI‑compatible API.</p>
        <BrandTrio third="vercel" />
      </div>
      {/* top-right: live status */}
      <div className="absolute right-[28px] top-[28px] flex h-[30px] items-center gap-[8px] rounded-full border border-white/20 bg-black/25 px-[12px] backdrop-blur-md">
        <span className="pulse-dot shrink-0" />
        <span className="font-dm text-[12px] font-medium leading-none text-white" style={{ fontVariationSettings: '"opsz" 14' }}>Live &amp; ongoing</span>
      </div>
      {/* bottom-left: built by hosted.ai */}
      <div className="absolute bottom-[36px] left-[40px] flex flex-col items-start gap-[8px]">
        <p className="font-dm text-[12px] leading-[16px] text-[rgba(255,255,255,0.72)]" style={{ fontVariationSettings: '"opsz" 14' }}>
          Neocloud built by
        </p>
        <img loading="lazy" decoding="async" alt="hosted.ai" src="/figma/hostedai-logo-white.svg?v=2" className="h-[24px] w-auto" />
      </div>
    </a>
  );
}

export function MPill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`font-ic inline-flex max-w-full items-center rounded-[12px] border px-[12px] py-[7px] text-[11.5px] font-medium leading-[14px] ${
        dark ? "border-white/15 bg-white/[0.08] text-white/90" : "border-black/[0.12] bg-black/[0.04] text-[#1a2230]"
      }`}
    >
      {children}
    </span>
  );
}

export function PacketCardMobile() {
  return (
    <a href="/work/packet_ai" aria-label="Open Packet.ai case study" className="relative block overflow-hidden rounded-[16px] bg-[#3b3fb6]" data-name="Card · Packet.ai (mobile)">
      <img alt="" loading="lazy" decoding="async" src="/figma/packet-intro/clouds-base.webp" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,16,70,0.45)] via-[rgba(20,16,70,0.15)] to-transparent" />
      <div className="relative flex flex-col items-start gap-[14px] px-[20px] pt-[22px]">
        <div className="flex w-full items-center justify-between gap-[10px]">
          <img alt="packet.ai — a hosted.ai project" loading="lazy" decoding="async" src={imgPacketLogo} className="h-[28px] w-auto" />
          <span className="flex h-[28px] items-center gap-[7px] rounded-full border border-white/20 bg-black/25 px-[11px] backdrop-blur-md">
            <span className="pulse-dot shrink-0" />
            <span className="font-dm text-[11.5px] font-medium leading-none text-white">Live &amp; ongoing</span>
          </span>
        </div>
        <h2 className="font-dm text-[21px] font-medium leading-[1.24] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>Designing GPU compute you can deploy, before your coffee cools.</h2>
        <MPill dark>SHIPPED BY ME · DEVELOPER TOOLS · RESEARCH</MPill>
        <p className="font-dm text-[13.5px] leading-[1.45] text-white/75">packet.ai — a hosted.ai project. Pick a model, run it serverless or on reserved GPUs, over one OpenAI‑compatible API.</p>
        <div className="flex w-full items-center justify-between">
          <BrandTrio third="vercel" />
          <span className="flex items-center gap-[8px]">
            <span className="font-dm text-[11.5px] text-white/70">Neocloud built by</span>
            <img alt="hosted.ai" loading="lazy" decoding="async" src="/figma/hostedai-logo-white.svg?v=2" className="h-[18px] w-auto" />
          </span>
        </div>
      </div>
      {/* the animated selection-card scene, cropped to its right half */}
      <div
        className="relative mt-[10px] h-[300px] w-full overflow-hidden"
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 56px)", maskImage: "linear-gradient(to bottom, transparent, #000 56px)" }}
      >
        <div className="absolute bottom-0 right-[-14px] top-0 aspect-[1935/1080]">
          <PacketIntro />
        </div>
      </div>
    </a>
  );
}

export function MeshCardMobile() {
  return (
    <a href="/work/mesh" className="block overflow-hidden rounded-[16px] bg-[#f9fafa] text-[#1a2230]" data-name="Card · hosted.ai (mobile)">
      <div className="flex flex-col items-start gap-[14px] px-[20px] pb-[18px] pt-[22px]">
        <img alt="hosted.ai" src={imgHostedAiLogoHorisontalWhite} className="h-[26px] w-auto" style={{ filter: "brightness(0) saturate(100%)" }} />
        <h2 className="font-dm text-[21px] font-medium leading-[1.24]" style={{ fontVariationSettings: '"opsz" 14' }}>
          Could <span className="font-pf font-medium italic tracking-[-0.02em]">idle GPUs</span> become someone else’s cloud? Designing a{" "}
          <span className="text-[#16a34a]">GPU marketplace</span> from <span className="font-pf font-medium italic tracking-[-0.02em]">zero to revenue</span> in 10 weeks
        </h2>
        <div className="flex flex-wrap items-center gap-[10px]">
          <MPill>0 <b className="mx-[5px]">→</b> 1 • B2B Marketplace, AI Infra</MPill>
          <BrandTrio />
        </div>
        <p className="font-dm text-[14px] leading-[1.45] text-[#5c5c5c]">GPU Marketplace built for CloudFest 2026, making revenue right away with 350+ signups.</p>
        <span className="font-dm text-[14px] font-medium text-[#16a34a]">Read case study ↗</span>
      </div>
      <MeshGlobe />
    </a>
  );
}
