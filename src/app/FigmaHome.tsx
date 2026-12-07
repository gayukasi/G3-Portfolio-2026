"use client";

import React, { useEffect, useRef, useState } from "react";
import SiteHeader from "./SiteHeader";
import MeshGlobe from "./work/mesh/MeshGlobe";
import PacketIntro from "./PacketIntro";
import HoverGlow from "./HoverGlow";
import PacketModal, { openPacketModal } from "./PacketModal";

/* Exact replica of Figma "Gayathri Kasilingam — simplified" (node 133:2067).
   1440-wide canvas, zoom-scaled to fit the viewport (zoom keeps position:sticky working).
   Left About card stays pinned while the 3 project cards scroll on the right. */

const DESIGN_W = 1440;

const imgImage1 = "/figma/about-photo.webp";
const imgImage2 = "/figma/avatar-img2.webp";
const imgImage64 = "/figma/image64.webp";
const imgImage63 = "/figma/image63.webp";
const imgImage61 = "/figma/image61.webp";
const imgImage65 = "/figma/image65.webp";
const imgImage66 = "/figma/image66.webp";
const imgCardTarget = "/figma/card-hostedai.webp";
const imgHostedAiLogoHorisontalWhite = "/figma/hostedai-logo-white.webp";
const imgCardCanvaAws = "/figma/card-canva-bg.webp";
const imgPacketLogo = "/figma/packet-logo.png";
const imgImage3 = "/figma/canva-img3.png";
const imgImage4 = "/figma/canva-logo4.png";
const imgVideo = "/figma/canva-video.webp";
const imgImage5 = "/figma/target-logo5.webp";
const imgImage6 = "/figma/target-img6.webp";
const imgLetsChatFooter = "/figma/footer-bg.webp";
const imgVector = "/figma/v-copy1.svg";
const imgVector1 = "/figma/v-copy2.svg";
const imgVector2 = "/figma/v-file1.svg";
const imgVector3 = "/figma/v-file2.svg";
const imgVector4 = "/figma/v-file3.svg";
const imgVector5 = "/figma/v-file4.svg";

function SkyVideo() {
  return (
    <>
      {/* fetch the first frame early so the sky is painted before the video buffers */}
      <link rel="preload" as="image" href="/figma/sky-poster.jpg" fetchPriority="high" />
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/figma/sky-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* sharper 1440 cut for tablet/desktop; light 720 cut for phones */}
        <source src="/figma/sky.webm" type="video/webm" media="(min-width: 768px)" />
        <source src="/figma/sky.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/figma/sky-720.webm" type="video/webm" />
        <source src="/figma/sky-720.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.17)]" />
    </>
  );
}

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function ResumeViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;
  const copyForLLM = async () => {
    try {
      const t = await fetch("/resume.txt").then((r) => r.text());
      await navigator.clipboard.writeText(t);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex h-full max-h-[940px] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-black/10 px-5 py-3">
          <span className="font-sg text-[14px] font-medium text-[#1a2230]">Résumé — Gayathri Kasilingam</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyForLLM}
              className="font-sg inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-[13px] font-medium text-[#1a2230] transition hover:bg-black/5"
            >
              <CopyIcon />
              {copied ? "Copied!" : "Copy for LLM"}
            </button>
            <a
              href="/resume.pdf"
              download="Gayathri-Kasilingam-Resume.pdf"
              className="font-sg inline-flex items-center gap-2 rounded-full bg-[#1a2230] px-4 py-2 text-[13px] font-medium text-white transition hover:opacity-90"
            >
              <FileIcon />
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="ml-1 rounded-full p-2 text-[#1a2230]/60 transition hover:bg-black/5 hover:text-[#1a2230]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <iframe src="/resume.pdf#toolbar=0&navpanes=0" title="Résumé" className="h-full w-full flex-1 bg-neutral-100" />
      </div>
    </div>
  );
}

const MESH_GREEN = "#16a34a"; // mesh brand green

/* circle-arrow custom cursor (so hovering a project card signals "open") */
function arrowCursor(hex: string) {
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

function BrandTrio({ third = "atlassian" }: { third?: "atlassian" | "vercel" }) {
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

/* packet.ai card art — inline SVG (abstract "token factory" UI panels) so it
   can be animated later. Named groups/ids are the animation hooks. */
function PacketArt() {
  const dim = "#37425a";
  const codeRows: [number, number, string][] = [
    [0, 150, "#43506b"],
    [18, 210, dim],
    [36, 92, "#9b6ef3"],
    [54, 178, dim],
    [72, 120, dim],
    [90, 228, dim],
    [108, 70, "#46b6e6"],
    [126, 160, dim],
  ];
  const specCols = [24, 196];
  const specRows = [92, 146, 200];
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 941 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="pk-cta" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5cf0" />
          <stop offset="1" stopColor="#46b6e6" />
        </linearGradient>
        <linearGradient id="pk-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d1120" />
          <stop offset="1" stopColor="#070a12" />
        </linearGradient>
        <radialGradient id="pk-glow-p" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8a5cf0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8a5cf0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pk-glow-b" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#46b6e6" stopOpacity="0.4" />
          <stop offset="1" stopColor="#46b6e6" stopOpacity="0" />
        </radialGradient>
        <pattern id="pk-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.2" fill="#ffffff" fillOpacity="0.05" />
        </pattern>
      </defs>

      <rect width="941" height="520" fill="url(#pk-bg)" />
      <rect width="941" height="520" fill="url(#pk-dots)" />
      <ellipse id="pk-glow-a" cx="250" cy="150" rx="360" ry="300" fill="url(#pk-glow-p)" />
      <ellipse id="pk-glow-b" cx="470" cy="440" rx="440" ry="300" fill="url(#pk-glow-b)" />

      <g transform="rotate(-7 360 260)">
        {/* back: code / model panel */}
        <g id="pk-panel-code" transform="translate(338 44)">
          <rect width="372" height="214" rx="14" fill="#10151f" stroke="#242d3e" />
          <rect x="18" y="16" width="120" height="9" rx="4" fill="#2a3650" />
          <circle cx="352" cy="22" r="4" fill="#2ad4c3" />
          <rect x="0" y="40" width="372" height="1" fill="#1b2433" />
          <g transform="translate(18 58)">
            {codeRows.map(([y, w, fill], i) => (
              <rect key={i} x="0" y={y} width={w} height="8" rx="4" fill={fill} />
            ))}
          </g>
        </g>

        {/* front: deploy panel */}
        <g id="pk-panel-deploy" transform="translate(64 150)">
          <rect width="360" height="300" rx="16" fill="#141a26" stroke="#242d3e" />
          <rect x="0.5" y="0.5" width="359" height="1" fill="#ffffff" fillOpacity="0.06" />
          {/* brand tile */}
          <rect x="24" y="24" width="40" height="40" rx="11" fill="#8a5cf0" fillOpacity="0.14" />
          <circle cx="44" cy="44" r="10" fill="url(#pk-cta)" />
          <rect x="78" y="30" width="150" height="11" rx="5" fill="#3a4a66" />
          <rect x="78" y="50" width="92" height="8" rx="4" fill="#2a3650" />
          {/* spec grid */}
          {specCols.map((x) =>
            specRows.map((y) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="58" height="7" rx="3" fill="#2a3650" />
                <rect x={x} y={y + 13} width="96" height="11" rx="4" fill="#3f4d68" />
              </g>
            ))
          )}
          {/* gradient CTA */}
          <rect x="24" y="248" width="312" height="40" rx="10" fill="url(#pk-cta)" />
          <circle cx="150" cy="268" r="5" fill="#ffffff" fillOpacity="0.95" />
          <rect x="166" y="263" width="90" height="10" rx="5" fill="#ffffff" fillOpacity="0.9" />
        </g>

        {/* floating gradient chip */}
        <g id="pk-chip" transform="translate(300 352)">
          <rect width="128" height="34" rx="10" fill="#10151f" stroke="url(#pk-cta)" strokeOpacity="0.7" />
          <circle cx="18" cy="17" r="4" fill="#2ad4c3" />
          <rect x="32" y="12" width="78" height="9" rx="4" fill="#9b6ef3" />
        </g>
      </g>
    </svg>
  );
}

function HostedAiCard() {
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

/* ───────────────── MOBILE HOME (< 768px) ─────────────────
   A layout of its own, not the desktop canvas shrunk: one column over the same
   fixed sky. Order: headline → project cards → about → writing → statement →
   contact. Reuses the desktop art (globe, packet scene, images). */

const glass: React.CSSProperties = {
  background: "linear-gradient(140deg, rgba(255,255,255,0.3), rgba(255,255,255,0.12))",
  backdropFilter: "blur(14px) saturate(1.6)",
  WebkitBackdropFilter: "blur(14px) saturate(1.6)",
  boxShadow: "0 18px 44px rgba(17,24,39,0.22)",
};

/* ── Craft: interaction + UI snippets shown after the project cards ──
   Full-bleed justified grid: each row's tiles share one height and fill the width edge to edge. */
type CraftItem = { kind: "video" | "image" | "youtube"; src: string; poster?: string; aspect: number; label: string };
const CRAFT_ROWS: CraftItem[][] = [
  [
    { kind: "video", src: "/images/craft/gpuaas-promise.mp4", poster: "/images/craft/gpuaas-promise-poster.jpg", aspect: 1466 / 1080, label: "GPUaaS · five-point promise" },
    { kind: "image", src: "/images/craft/sbh-home.webp", aspect: 1600 / 1060, label: "SBH · home" },
  ],
  [
    { kind: "youtube", src: "CHLQYNqfcDY", aspect: 16 / 9, label: "Doodling · relax & unwind" },
    { kind: "video", src: "/images/craft/bradman.mp4", poster: "/images/craft/bradman-poster.jpg", aspect: 810 / 1080, label: "Bradman" },
  ],
];
const CRAFT = CRAFT_ROWS.flat();

/** Runs `onChange(true/false)` as the element enters/leaves the viewport, so off-screen loops don't burn CPU/battery. */
function useInView<T extends Element>(onChange: (visible: boolean) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onChange);
  cb.current = onChange;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => cb.current(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function CraftVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useInView<HTMLVideoElement>((on) => (on ? ref.current?.play().catch(() => {}) : ref.current?.pause()));
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className="size-full object-cover" />;
}

/** Muted, looping, chrome-less YouTube embed; paused via the iframe API when off screen. */
function CraftYouTube({ id, label }: { id: string; label: string }) {
  const ref = useInView<HTMLIFrameElement>((on) =>
    ref.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: on ? "playVideo" : "pauseVideo", args: [] }), "*"),
  );
  const qs = `autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1`;
  return (
    <iframe
      ref={ref}
      title={label}
      src={`https://www.youtube-nocookie.com/embed/${id}?${qs}`}
      loading="lazy"
      allow="autoplay; encrypted-media; picture-in-picture"
      className="pointer-events-none size-full scale-[1.01] border-0"
    />
  );
}

/* ── Kimi K3 launch-modal redesign: two clips in a carousel ──
   Clip 1 plays as the section scrolls in, captions follow its playhead, then it slides to clip 2 and loops.
   Caption times are the clip's real frame boundaries (the GIF-to-MP4 conversion keeps them). */
type KimiSlide = { src: string; poster: string; alt: string; tab: string; captions: { t: number; text: string }[] };
const KIMI_SLIDES: KimiSlide[] = [
  {
    src: "/images/craft/kimi-k3-before-after.mp4",
    poster: "/images/craft/kimi-k3-before-after-poster.jpg",
    alt: "The old Kimi K3 announcement modal is replaced, after a prompt to Claude Code, by a redesigned launch modal with use cases and clear calls to action.",
    tab: "Before → after",
    captions: [
      { t: 0, text: "Before: one wall of text and a lone “Got it”" },
      { t: 2.6, text: "What I asked for" },
      { t: 7.05, text: "Claude builds it in the codebase" },
      { t: 8.85, text: "Home opens" },
      { t: 9.69, text: "After: a launch modal with a way in" },
    ],
  },
  {
    src: "/images/craft/kimi-k3-what-changed.mp4",
    poster: "/images/craft/kimi-k3-what-changed-poster.jpg",
    alt: "The redesigned Kimi K3 modal with seven numbered callouts explaining each design decision.",
    tab: "What changed",
    captions: [{ t: 0, text: "What changed: seven decisions in one modal" }],
  },
];

/** White dotted-grid surface: the sky ends where the AI Slop section begins. */
const DOT_GRID: React.CSSProperties = {
  backgroundColor: "#ffffff",
  backgroundImage: "radial-gradient(rgba(26,34,48,0.16) 1px, transparent 1.2px)",
  backgroundSize: "22px 22px",
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduced(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return reduced;
}

const captionAt = (s: KimiSlide, t: number) => s.captions.reduce((i, c, j) => (t >= c.t ? j : i), 0);
const fadeIn = (el: HTMLElement | null) => {
  el?.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
};

function KimiShowcase({ compact = false, title }: { compact?: boolean; title?: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const [cap, setCap] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const active = useRef(0);

  const play = (i: number) => {
    active.current = i;
    vids.current.forEach((v, j) => {
      if (!v) return;
      if (j === i) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
    bars.current.forEach((b, j) => b && (b.style.transform = `scaleX(${j < i ? 1 : 0})`));
    setSlide(i);
    setCap(0);
  };

  // Scrolling in restarts from clip 1; scrolling out pauses.
  useEffect(() => {
    if (reduced) return;
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play(0) : vids.current.forEach((v) => v?.pause())), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // Follow the playhead: caption index + tab progress bar (rAF for smoothness, timeupdate as a fallback when rAF is throttled).
  const sync = () => {
    const i = active.current;
    const v = vids.current[i];
    if (!v || !v.duration) return;
    setCap(captionAt(KIMI_SLIDES[i], v.currentTime));
    const b = bars.current[i];
    if (b) b.style.transform = `scaleX(${v.currentTime / v.duration})`;
  };
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      sync();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // Desktop: the clip takes the right 75% and is sized from the window height so it fits one screen below the 68px nav.
  const [clipW, setClipW] = useState(954);
  useEffect(() => {
    if (compact) return;
    const fit = () => {
      const z = Math.min(1, window.innerWidth / 1440); // matches the page's design zoom
      const availH = (window.innerHeight - 68 - 56) / z;
      setClipW(Math.round(Math.max(640, Math.min(954, availH * 1.6))));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [compact]);
  const pad = compact ? "px-[20px]" : "";

  if (reduced) {
    // Static version: both clips stacked, user-started, every caption visible.
    return (
      <div className="flex flex-col gap-[32px]" data-name="Kimi K3 showcase (reduced motion)">
        {title}
        {KIMI_SLIDES.map((s) => (
          <figure key={s.src} className="m-0">
            <video src={s.src} poster={s.poster} aria-label={s.alt} controls muted playsInline preload="metadata" className="block aspect-[16/10] w-full bg-black" />
            <figcaption className={`${pad} pt-[16px]`}>
              <ol className="font-sg flex flex-col gap-[6px] text-[15px] leading-[1.45] text-[#1a2230]/85">
                {s.captions.map((c) => <li key={c.text}>{c.text}</li>)}
              </ol>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const s = KIMI_SLIDES[slide];
  const clip = (
    <div
      className={`relative overflow-hidden bg-black ${compact ? "" : "rounded-[12px] shadow-[0_24px_60px_-20px_rgba(17,24,39,0.35)] ring-1 ring-black/10"}`}
      style={compact ? undefined : { width: clipW }}
    >
      <div className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.61,.36,1)]" style={{ transform: `translateX(-${slide * 100}%)` }}>
        {KIMI_SLIDES.map((k, i) => (
          <video
            key={k.src}
            ref={(el) => { vids.current[i] = el; }}
            src={k.src}
            poster={k.poster}
            aria-label={k.alt}
            aria-hidden={i !== slide}
            muted
            playsInline
            preload="metadata"
            onTimeUpdate={sync}
            onEnded={() => play((i + 1) % KIMI_SLIDES.length)}
            className="block aspect-[16/10] w-full shrink-0 object-cover"
          />
        ))}
      </div>
    </div>
  );
  const caption = (
    <p aria-live="polite" className={`font-sg text-[#1a2230] ${compact ? "min-h-[48px] text-[17px] leading-[1.4]" : "text-[22px] leading-[1.35] tracking-[-0.2px]"}`}>
      <span key={`${slide}-${cap}`} ref={fadeIn} className="inline-block">{s.captions[cap].text}</span>
    </p>
  );
  const bar = (i: number) => (
    <span className="h-[2px] w-full overflow-hidden rounded-full bg-[#1a2230]/15">
      <span ref={(el) => { bars.current[i] = el; }} className="block h-full w-full origin-left scale-x-0 bg-[#1a2230]" />
    </span>
  );
  const tabClass = (i: number) =>
    `font-jb flex flex-col gap-[8px] whitespace-nowrap text-left text-[10px] uppercase leading-[15px] tracking-[1.6px] transition-colors ${
      i === slide ? "text-[#1a2230]" : "text-[#1a2230]/45 hover:text-[#1a2230]/75"
    }`;

  if (compact) {
    // Mobile: clip, then caption, then tabs — stacked, captions below the clip.
    return (
      <div ref={wrap} data-name="Kimi K3 showcase">
        {clip}
        <div className="flex flex-col gap-[14px] px-[20px] pt-[18px]">
          {caption}
          <div className="flex gap-[18px]" role="tablist" aria-label="Kimi K3 clips">
            {KIMI_SLIDES.map((k, i) => (
              <button key={k.src} type="button" role="tab" aria-selected={i === slide} onClick={() => play(i)} className={`${tabClass(i)} min-w-0 flex-1`}>
                <span>{String(i + 1).padStart(2, "0")} · {k.tab}</span>
                {bar(i)}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Desktop: 25 / 75 split — title, sections and subtitles on the left; the clip on the right.
  return (
    <div ref={wrap} className="flex items-stretch gap-[48px]" data-name="Kimi K3 showcase">
      <div className="flex w-[25%] shrink-0 flex-col justify-between py-[4px]">
        {title}
        <div className="flex flex-col gap-[26px]" role="tablist" aria-label="Kimi K3 clips">
          {KIMI_SLIDES.map((k, i) => (
            <div key={k.src} className="flex flex-col gap-[14px]">
              <button type="button" role="tab" aria-selected={i === slide} onClick={() => play(i)} className={tabClass(i)}>
                <span>{String(i + 1).padStart(2, "0")} · {k.tab}</span>
                {bar(i)}
              </button>
              {i === slide && caption}
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 justify-end">{clip}</div>
    </div>
  );
}

function CraftTitle({ className = "" }: { className?: string }) {
  return (
    <h2 className={`font-sg font-medium text-[#1a2230] ${className}`}>
      AI <span className="font-pf italic tracking-[-0.055em]">Slop</span> to AI <span className="font-pf italic tracking-[-0.055em]">Slaps</span>
    </h2>
  );
}

function CraftBlurb({ className = "" }: { className?: string }) {
  return (
    <p className={`font-dm text-[15px] leading-[1.55] text-[#5c5c5c] ${className}`} style={{ fontVariationSettings: '"opsz" 14' }}>
      I use AI-assisted workflows to de-slop-ify user experiences, in visual craft and usability, so they drive value and preserve trust and originality
      without compromising on speed or efficiency.
    </p>
  );
}

function CraftTile({ item, className = "", style }: { item: CraftItem; className?: string; style?: React.CSSProperties }) {
  return (
    <figure className={`group relative m-0 overflow-hidden bg-black ${className}`} style={style}>
      {item.kind === "video" ? (
        <CraftVideo src={item.src} poster={item.poster} />
      ) : item.kind === "youtube" ? (
        <CraftYouTube id={item.src} label={item.label} />
      ) : (
        <img loading="lazy" decoding="async" alt={item.label} src={item.src} className="size-full object-cover" />
      )}
      <figcaption className="font-jb pointer-events-none absolute bottom-[14px] left-[14px] rounded-full bg-black/45 px-[10px] py-[5px] text-[10px] uppercase leading-none tracking-[1.2px] text-white/85 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
        {item.label}
      </figcaption>
    </figure>
  );
}

/* Compact version of the About page's "Design it / Code it / Ship it / Run the tests" strip. */
const MAKE_STEPS = ["Design it", "Code it", "Ship it", "Run the tests"];
function MakeStrip({ className = "" }: { className?: string }) {
  return (
    <ol className={`flex flex-wrap items-center gap-[6px] ${className}`} aria-label="How I work">
      {MAKE_STEPS.map((t, i) => (
        <li key={t} className="flex items-center gap-[6px]">
          <span className="font-jb flex h-[28px] items-center gap-[7px] rounded-full border border-white/30 bg-white/10 px-[11px] text-[11px] uppercase tracking-[1.2px] text-white/90 backdrop-blur-sm">
            <span className="text-white/55">{String(i + 1).padStart(2, "0")}</span>
            {t}
          </span>
          {i < MAKE_STEPS.length - 1 && <span aria-hidden className="text-[11px] text-white/50">→</span>}
        </li>
      ))}
    </ol>
  );
}

function MPill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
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

function MAvatar({ src, className = "", imgClass = "size-full object-cover" }: { src: string; className?: string; imgClass?: string }) {
  return (
    <span className={`flex size-[34px] shrink-0 items-center justify-center overflow-hidden rounded-full ${className}`}>
      <img alt="" src={src} className={imgClass} />
    </span>
  );
}

function MobileHome({ onResume }: { onResume: () => void }) {
  return (
    <div className="relative z-10 px-[16px] pb-0 pt-[92px] text-white">
      {/* ── Hero ── */}
      <section className="px-[4px]">
        <div className="flex items-center drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          <MAvatar src={imgImage2} />
          <MAvatar src={imgImage65} className="-ml-[10px] bg-white" imgClass="size-[21px] object-cover" />
          <MAvatar src={imgImage66} className="-ml-[10px] bg-[#2a1a49]" />
          <MAvatar src={imgImage63} className="-ml-[10px] bg-[#2a1a49]" />
        </div>
        <h1 className="font-dm mt-[16px] text-[clamp(29px,8.4vw,38px)] font-medium leading-[1.14] tracking-[-0.01em]" style={{ fontVariationSettings: '"opsz" 14' }}>
          An <span className="font-pf text-[1.08em] font-normal italic tracking-[-0.04em]">endlessly curious</span> builder shipping interfaces that look{" "}
          <span className="font-pf text-[1.08em] font-normal italic tracking-[-0.04em]">cared for,</span> while embracing AI as a core creative partner.
        </h1>
        <div className="mt-[20px] flex items-start gap-[10px] pl-[2px]">
          <span className="pulse-dot mt-[4px] shrink-0" />
          <p className="font-jb text-[12.5px] leading-[1.5] tracking-[0.8px] text-white/90">Open for <span className="uppercase">AI-native product builder / designer roles</span>, <span className="whitespace-nowrap">📍 San Francisco</span></p>
        </div>
        <MakeStrip className="mt-[16px]" />
      </section>

      {/* ── Work ── */}
      <section id="work-m" className="mt-[40px] flex flex-col gap-[16px]">
        {/* hosted.ai · Mesh */}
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

        {/* packet.ai */}
        <a href="/work/packet_ai" onClick={openPacketModal} aria-label="Open Packet.ai case study" className="relative block overflow-hidden rounded-[16px] bg-[#3b3fb6]" data-name="Card · Packet.ai (mobile)">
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

        {/* Canva × AWS */}
        <a href="/work/canva-and-aws" aria-label="Open Canva × AWS case study" className="relative block overflow-hidden rounded-[16px] bg-[#16161a]" data-name="Card · Canva AWS (mobile)">
          <div aria-hidden className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
          <div className="relative flex flex-col items-start gap-[14px] px-[20px] pt-[24px]">
            <img alt="AWS × Canva" loading="lazy" decoding="async" src={imgImage4} className="h-[40px] w-auto" />
            <h2 className="font-dm text-[21px] font-medium leading-[1.24] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>Integrating Amazon Nova’s Gen AI into Canva: Designing AI-Powered Image Editing</h2>
            <MPill dark>GEN AI • TOOLING • PROMPT ENGINEERING</MPill>
            <p className="font-dm text-[13.5px] leading-[1.45] text-[#bcbcbc]">{`A Canva app for Amazon Nova’s gen-AI image tools, designed around unpredictable output: errors people can recognise and recover from, generated images they can keep editing, and flows tested with power users of gen-AI image tools.`}</p>
          </div>
          <div className="relative ml-[20px] mt-[22px] h-[210px] overflow-hidden rounded-tl-[12px]">
            <img alt="" loading="lazy" decoding="async" src={imgVideo} className="absolute left-0 top-0 h-[260px] w-auto max-w-none" />
          </div>
        </a>

        {/* Target */}
        <a href="/work/target" aria-label="Open Target Australia case study" className="relative block overflow-hidden rounded-[16px] bg-white text-black" data-name="Card · Target (mobile)">
          <div className="flex flex-col items-start gap-[12px] px-[20px] pt-[24px]">
            <div className="flex items-center gap-[12px]">
              <img alt="" loading="lazy" decoding="async" src={imgImage5} className="size-[40px] object-cover" />
              <p className="font-dm text-[14px] font-bold tracking-[0.02em] text-[#da2034]">TARGET AUSTRALIA</p>
            </div>
            <h2 className="font-dm text-[21px] font-medium leading-[1.24]" style={{ fontVariationSettings: '"opsz" 14' }}>Could a few user‑generated content photos/videos boost trust, clicks, and revenue?</h2>
            <span className="font-ic inline-flex max-w-full items-center rounded-[12px] bg-white px-[12px] py-[7px] text-[11.5px] font-medium leading-[14px] text-black shadow-[3px_3px_10px_rgba(0,0,0,0.18)]">GROWTH DESIGN • A/B TESTS • DATA-DRIVEN UX</span>
            <p className="font-dm text-[13.5px] leading-[1.45] text-[#5c5c5c]">Customers doubt perfection. By showcasing real user photos instead of studio shots, we grounded expectations: +3.2% revenue per visitor in the test group, in three weeks.</p>
          </div>
          <div className="relative ml-[20px] mt-[20px] h-[220px] overflow-hidden">
            <img alt="" loading="lazy" decoding="async" src={imgImage6} className="absolute left-0 top-0 h-[270px] w-auto max-w-none" />
          </div>
        </a>
      </section>

      {/* ── Craft: interactions & UI details (stacked) ── */}
      <section className="-mx-[16px] mt-[56px] pt-[64px]" style={DOT_GRID} data-name="Craft (mobile)" data-surface="light">
        <CraftTitle className="px-[20px] text-center text-[30px] leading-[1.2] tracking-[-0.4px]" />
        <CraftBlurb className="px-[24px] pb-[24px] pt-[12px] text-center text-[14px]" />
        <div className="pb-[32px]"><KimiShowcase compact /></div>
        <div className="flex flex-col">
          {CRAFT.map((c) => (
            <CraftTile key={c.src} item={c} className="w-full" style={{ aspectRatio: `${c.aspect}` }} />
          ))}
        </div>
      </section>

      {/* ── About + writing ── */}
      <section className="mt-[16px] flex flex-col gap-[16px]">
        <div className="overflow-hidden rounded-[16px]" style={glass} data-name="Card · about Gayathri (mobile)">
          <p className="font-pf border-b border-white/[0.18] px-[20px] py-[14px] text-[20px] italic leading-[1.1] tracking-[-0.055em] text-white/75">about Gayathri</p>
          <div className="px-[20px] pb-[20px] pt-[14px]">
            <p className="font-sg text-[14px] leading-[1.6] text-white/75">
              I&apos;m globally shaped, endlessly curious, and wired to learn fast — <span className="text-white">a Product Designer &amp; Design Engineer building for this evolving AI era.</span>
            </p>
            <img alt="Gayathri working at her laptop" loading="lazy" decoding="async" src={imgImage1} className="mt-[14px] aspect-[332/176] w-full object-cover" />
          </div>
          <a href="/about" aria-label="Glimpses of me: go to About" className="block border-t border-white/[0.18] px-[20px] pb-[18px] pt-[12px] active:bg-white/[0.07]">
            <p className="font-jb text-[10px] uppercase leading-[15px] tracking-[1.4px] text-white/55">Glimpses of me</p>
            <div className="mt-[10px] flex items-center gap-[12px]">
              <div className="flex shrink-0 items-center">
                <MAvatar src={imgImage2} />
                <MAvatar src={imgImage64} className="-ml-[12px] bg-black" />
                <MAvatar src={imgImage63} className="-ml-[12px] bg-[#2a1a49]" />
                <span className="font-sg -ml-[12px] flex size-[34px] items-center justify-center rounded-full bg-black text-[11px] font-bold text-white ring-2 ring-[#111113]">+5</span>
              </div>
              <p className="font-sg min-w-0 flex-1 text-[13px] leading-[1.45] text-white/70">Dog mom · AI workflow opinions &amp; icks · my writing ...</p>
              <span className="font-jb shrink-0 text-[13px] text-white/55">→</span>
            </div>
          </a>
        </div>

        <a href="https://gayathrikasilingam.substack.com/p/fellow-designer-who-ships-ill-make" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[16px]" style={glass} data-name="Card · substack (mobile)">
          <img alt="" loading="lazy" decoding="async" src={imgImage61} className="aspect-[374/176] w-full object-cover" />
          <div className="flex items-start justify-between gap-[12px] px-[20px] py-[16px]">
            <div className="flex flex-col gap-[6px]">
              <p className="font-jb text-[10px] uppercase leading-[15px] tracking-[1.4px] text-white/55">substack · Jul 2026</p>
              <p className="font-sg text-[14px] leading-[1.4] text-white">skill.md for design walkthrough documentation</p>
            </div>
            <span className="font-jb mt-[2px] shrink-0 text-[13px] text-white/55">→</span>
          </div>
        </a>
      </section>

      {/* ── Let's chat ── */}
      <footer className="relative -mx-[16px] border-t border-white/10 bg-gradient-to-b from-[rgba(6,9,16,0.32)] via-[rgba(6,9,16,0.55)] to-[rgba(6,9,16,0.85)] px-[24px] pt-[64px]" data-name="Let's chat (mobile footer)">
        <p className="font-sg text-[40px] font-medium leading-[1.1] tracking-[-0.02em]">
          Let&apos;s <span className="font-pf italic tracking-[-0.055em]">chat</span>.
        </p>
        <p className="font-sg mt-[16px] max-w-[320px] text-[14px] leading-[1.6] text-white/60">Let&apos;s talk about Design, Art, Music — or just drop in to say Hi! 👋</p>
        <a href="mailto:gayathrikasilingam@gmail.com" className="font-sg mt-[18px] inline-block text-[14px] text-white/75 underline decoration-white/25 underline-offset-4">gayathrikasilingam@gmail.com</a>
        <div className="mt-[22px] flex gap-[10px]">
          <a href="https://www.linkedin.com/in/gayathrikasilingam/" target="_blank" rel="noopener noreferrer" className="font-sg inline-flex h-[44px] items-center rounded-full border border-white/25 px-[18px] text-[14px] font-medium">LinkedIn →</a>
          <button type="button" onClick={onResume} className="font-sg inline-flex h-[44px] items-center rounded-full border border-white/25 px-[18px] text-[14px] font-medium">Resume →</button>
        </div>
        <div className="-mx-[24px] mt-[64px] flex flex-col gap-[6px] border-t border-white/10 px-[24px] py-[20px]">
          <p className="font-sg text-[14px] font-medium tracking-[3px]">G. KASILINGAM</p>
          <p className="font-jb text-[10.5px] text-white/35">© 2026 Gayathri Kasilingam + her hazelnut lattes ☕</p>
        </div>
      </footer>
    </div>
  );
}

export default function FigmaHome() {
  const outer = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const update = () => {
      const w = outer.current?.clientWidth ?? window.innerWidth;
      setZoom(Math.min(1, w / DESIGN_W));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Below 768px a dedicated mobile layout replaces the scaled desktop canvas.
  // null = not measured yet (SSR / first paint): both trees render and CSS shows the right one.
  const [mobile, setMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const [resumeOpen, setResumeOpen] = useState(false);
  // phones can't show a PDF inside the modal's iframe — hand it to the native viewer instead
  const openResume = () => {
    if (window.matchMedia("(max-width: 767px)").matches) window.open("/resume.pdf", "_blank", "noopener");
    else setResumeOpen(true);
  };

  return (
    <div ref={outer} style={{ width: "100%", overflowX: "clip", background: "transparent" }}>
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
      {/* Fixed full-viewport sky — 100vh, stays put while the page scrolls over it */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <SkyVideo />
      </div>

      {/* ───────────────── FIXED NAV (shared SiteHeader) ───────────────── */}
      <SiteHeader mode="overlay" />

      {/* phones: dedicated layout */}
      {mobile !== false && (
        <div className="md:hidden">
          <MobileHome onResume={openResume} />
        </div>
      )}

      {/* tablet / desktop: the 1440 canvas, zoom-scaled */}
      {mobile !== true && (
      <div style={{ width: DESIGN_W, zoom }} className="relative z-10 hidden md:block">
        {/* ───────────────── HERO (nav + headline over the fixed sky) ───────────────── */}
        <div className="relative h-[453px] w-[1440px]">
          {/* nav + logo now live in the fixed <FixedNav> bar above */}

          {/* avatar stack */}
          <div className="absolute left-[54px] top-[115px] flex w-[114px] items-center gap-[10px] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
            <div className="relative size-[35.84px] shrink-0 overflow-clip rounded-[18790372px] bg-[#2a1a49]">
              <p className="font-sg absolute left-[14px] top-[8.4px] text-[12.32px] font-bold leading-[18.48px] text-[#cdcdcd] whitespace-nowrap">P</p>
              <div className="absolute left-[-1.12px] top-[-0.28px] size-[38.08px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage63} /></div>
            </div>
            <div className="absolute left-0 top-[0.35px] size-[35.84px] overflow-clip rounded-[18790372px] bg-[rgba(255,255,255,0)]"><div className="absolute left-0 top-0 size-[35.84px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage2} /></div></div>
            <div className="absolute left-[22.4px] top-[0.07px] size-[35.84px] overflow-clip rounded-[18790372px] bg-white"><div className="absolute left-[6.6px] top-[7.93px] size-[22px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage65} /></div></div>
            <div className="absolute left-[50.4px] top-[0.07px] size-[35.84px] overflow-clip rounded-[18790372px] bg-[#2a1a49]">
              <p className="font-sg absolute left-[14px] top-[8.4px] text-[12.32px] font-bold leading-[18.48px] text-[#cdcdcd] whitespace-nowrap">P</p>
              <div className="absolute left-[-1.12px] top-[-0.28px] size-[38.08px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage66} /></div>
            </div>
            <div className="absolute left-[72px] top-0 size-[35.84px] overflow-clip rounded-[18790372px] bg-[#2a1a49]">
              <p className="font-sg absolute left-[14px] top-[8.4px] text-[12.32px] font-bold leading-[18.48px] text-[#cdcdcd] whitespace-nowrap">P</p>
              <div className="absolute left-[-1.12px] top-[-0.28px] size-[38.08px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage63} /></div>
            </div>
          </div>

          {/* headline */}
          <div className="font-dm absolute left-[52px] top-[158px] w-[1081px] text-white" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="mb-0 whitespace-nowrap">
              <span className="font-dm font-medium leading-[55px] text-[50px]" style={{ fontVariationSettings: '"opsz" 14' }}>An</span>
              <span className="font-dm font-medium leading-[55px] text-[55px]" style={{ fontVariationSettings: '"opsz" 14' }}>{` `}</span>
              <span className="font-pf font-normal italic leading-[55px] text-[55px] tracking-[-3px]" style={{ fontVariationSettings: '"opsz" 12, "wdth" 100' }}>endlessly curious</span>
              <span className="font-dm font-medium leading-[55px] text-[50px]" style={{ fontVariationSettings: '"opsz" 14' }}>{` builder shipping `}</span>
            </p>
            <p className="mb-0 whitespace-nowrap">
              <span className="font-dm font-medium leading-[55px] text-[50px]" style={{ fontVariationSettings: '"opsz" 14' }}>{`interfaces that look `}</span>
              <span className="font-pf font-normal italic leading-[55px] text-[55px] text-white tracking-[-3px]" style={{ fontVariationSettings: '"opsz" 12, "wdth" 100' }}>cared for</span>
              <span className="font-pf font-medium leading-[55px] text-[55px] tracking-[-3px]" style={{ fontVariationSettings: '"opsz" 12, "wdth" 100' }}>,</span>
            </p>
            <p className="font-dm leading-[55px] text-[50px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>while embracing AI as a core creative partner.</p>
          </div>

          {/* tagline */}
          <div className="absolute left-[53px] top-[356px] flex items-center gap-[14px] pl-[6px] drop-shadow-[0px_2px_4px_rgba(0,0,0,0.3)]">
            <span className="pulse-dot shrink-0" />
            <p className="font-jb text-[12.5px] font-normal leading-none tracking-[0.9px] text-white/90 whitespace-nowrap">Open for <span className="uppercase">AI-native product builder / designer roles</span>, <span className="whitespace-nowrap">📍 San Francisco</span></p>
          </div>
          <MakeStrip className="absolute left-[56px] top-[388px]" />
        </div>

        {/* ───────────────── WORK: sticky About (left) + scrolling cards (right) ───────────────── */}
        <div className="relative z-[1] mx-auto flex w-[1336px] items-start gap-[21px] pb-[64px]" style={{ marginLeft: 52 }}>
          {/* LEFT — sticky About card */}
          <div className="sticky top-[96px] flex w-[374px] shrink-0 flex-col gap-[21px] self-start">
            <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
              <filter id="glass-refract" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.007 0.009" numOctaves="2" seed="7" result="noise" />
                <feGaussianBlur in="noise" stdDeviation="1.4" result="blurNoise" />
                <feDisplacementMap in="SourceGraphic" in2="blurNoise" scale="72" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </svg>
            <div
              className="relative h-[436px] w-[374px] overflow-clip rounded-[16px]"
              style={{
                background: "linear-gradient(140deg, rgba(255,255,255,0.3), rgba(255,255,255,0.12))",
                backdropFilter: "url(#glass-refract) blur(2px) saturate(1.6)",
                WebkitBackdropFilter: "blur(10px) saturate(1.6)",
                boxShadow: "0 22px 54px rgba(17,24,39,0.22)",
              }}
              data-name="Card · about Gayathri"
            >
              <div className="absolute left-0 top-[-1px] h-[52px] w-[506px] border-b border-[rgba(255,255,255,0.18)] border-solid">
                <p className="font-pf absolute left-[20px] top-[15px] text-[20px] font-normal italic leading-[0] tracking-[-0.055em] text-[rgba(255,255,255,0.72)] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 12, "wdth" 100' }}>
                  <span className="font-pf font-light leading-[21.45px]" style={{ fontVariationSettings: '"opsz" 12, "wdth" 100' }}>about</span>
                  <span className="leading-[21.45px]">{` Gayathri`}</span>
                </p>
              </div>
              <p className="font-sg absolute left-[20px] top-[59px] w-[332px] text-[13px] font-normal leading-[0] text-[rgba(255,255,255,0.72)]">
                <span className="leading-[21.45px]">{`I'm globally shaped, endlessly curious, and wired to learn fast — `}</span>
                <span className="leading-[21.45px] text-white">{`a Product Designer & Design Engineer building for this evolving AI era.`}</span>
              </p>
              <div className="absolute left-[20px] top-[140px] h-[176px] w-[332px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage1} /></div>
              <div className="absolute left-0 top-[336px] h-[67.5px] w-[505.688px] border-t border-[rgba(255,255,255,0.18)] border-solid">
                <div className="absolute left-[19px] top-[33px] contents">
                  <div className="absolute left-[19px] top-[34px] flex size-[35.84px] items-center gap-[10px]">
                    <div className="absolute left-0 top-[0.35px] size-[35.84px] overflow-clip rounded-[18790372px] bg-[rgba(255,255,255,0)]"><div className="absolute left-0 top-0 size-[35.84px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage2} /></div></div>
                    <div className="absolute left-[22.4px] top-[0.07px] size-[35.84px] overflow-clip rounded-[18790372px] bg-black">
                      <p className="font-sg absolute left-[14px] top-[8.4px] text-[12.32px] font-bold leading-[18.48px] text-white whitespace-nowrap">S</p>
                      <div className="absolute left-0 top-[1.96px] size-[33.6px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage64} /></div>
                    </div>
                    <div className="absolute left-[50.4px] top-[0.07px] size-[35.84px] overflow-clip rounded-[18790372px] bg-[#2a1a49]">
                      <p className="font-sg absolute left-[14px] top-[8.4px] text-[12.32px] font-bold leading-[18.48px] text-[#cdcdcd] whitespace-nowrap">P</p>
                      <div className="absolute left-[-1.12px] top-[-0.28px] size-[38.08px]"><img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage63} /></div>
                    </div>
                  </div>
                  <div className="absolute left-[95px] top-[35px] size-[35.84px] overflow-clip rounded-[18790372px] bg-black shadow-[0px_0px_0px_2.24px_#111113]">
                    <p className="font-sg absolute left-[10.64px] top-[9.52px] text-[11.2px] font-bold leading-[16.8px] text-white whitespace-nowrap">+5</p>
                  </div>
                </div>
                <p className="font-sg absolute left-[143px] top-[31px] w-[188px] text-[13px] font-normal leading-[19.5px] text-[rgba(255,255,255,0.7)]">{`Dog mom · AI workflow opinions & icks · my writing ...`}</p>
                <p className="font-jb absolute left-[478.69px] top-[24.75px] text-[11px] font-normal leading-[16.5px] text-[rgba(255,255,255,0.4)] whitespace-nowrap">→</p>
              </div>
              <p className="font-jb absolute left-[20px] top-[347px] text-[10px] font-normal uppercase leading-[15px] tracking-[1.4px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">Glimpses of me</p>
              {/* Whole "Glimpses of me" strip links to the About page */}
              <a
                href="/about"
                aria-label="Glimpses of me: go to About"
                className="absolute inset-x-0 bottom-0 top-[336px] z-10 transition-colors hover:bg-white/[0.07]"
              />
            </div>
            {/* Substack — its own card, full-width thumbnail */}
            <a
              href="https://gayathrikasilingam.substack.com/p/fellow-designer-who-ships-ill-make"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-[374px] overflow-clip rounded-[16px]"
              style={{
                background: "linear-gradient(140deg, rgba(255,255,255,0.3), rgba(255,255,255,0.12))",
                backdropFilter: "url(#glass-refract) blur(2px) saturate(1.6)",
                WebkitBackdropFilter: "blur(10px) saturate(1.6)",
                boxShadow: "0 22px 54px rgba(17,24,39,0.22)",
              }}
              data-name="Card · substack"
            >
              <div className="h-[176px] w-full overflow-hidden">
                <img loading="lazy" decoding="async" alt="" src={imgImage61} className="size-full object-cover" />
              </div>
              <div className="flex items-start justify-between gap-[12px] px-[20px] py-[18px]">
                <div className="flex flex-col gap-[8px]">
                  <p className="font-jb text-[10px] font-normal uppercase leading-[15px] tracking-[1.4px] text-[rgba(255,255,255,0.55)]">substack · Jul 2026</p>
                  <p className="font-sg text-[14px] font-normal leading-[19.5px] text-white">skill.md for design walkthrough documentation</p>
                </div>
                <span className="font-jb mt-[2px] shrink-0 text-[13px] text-[rgba(255,255,255,0.55)] transition-transform group-hover:translate-x-[2px]">→</span>
              </div>
            </a>
          </div>

          {/* RIGHT — 3 scrolling project cards */}
          <div className="flex w-[941px] flex-col gap-[21px]">
            {/* Card · hosted.ai */}
            <HostedAiCard />

            {/* Card · Packet.ai (Token Factory) */}
            <a
              href="/work/packet_ai"
              onClick={openPacketModal}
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

            {/* Card · Canva AWS */}
            <div className="group relative h-[520px] w-full shrink-0 overflow-clip rounded-[16px]" data-name="Card · Canva AWS">
              <a href="/work/canva-and-aws" aria-label="Open Canva × AWS case study" className="absolute inset-0 z-30" style={{ cursor: arrowCursor("#7d2ae7") }} />
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[16px]">
                <img loading="lazy" decoding="async" alt="" className="absolute size-full max-w-none rounded-[16px] object-cover" src={imgCardCanvaAws} />
                <div className="absolute inset-0 rounded-[16px] bg-gradient-to-t from-black via-[rgba(0,0,0,0.45)] to-[rgba(0,0,0,0.1)]" />
              </div>
              <p className="font-jb absolute left-[32.31px] top-[32px] text-[11px] font-normal uppercase leading-[16.5px] tracking-[1.76px] text-[rgba(255,255,255,0.7)] whitespace-nowrap">Featured Work / Gen AI · Tooling</p>
              <p className="font-jb absolute left-[720.31px] top-[32px] text-[11px] font-normal leading-[16.5px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">view →</p>
              <p className="font-sg absolute left-[32.31px] top-[49px] text-[0px] font-medium leading-[0] tracking-[-0.84px] text-white whitespace-nowrap">
                <span className="leading-[44.1px] text-[42px]">{`Amazon Nova `}</span>
                <span className="font-pf italic leading-[44.1px] text-[42px] tracking-[-0.055em] text-[rgba(255,255,255,0.8)]">into</span>
                <span className="leading-[44.1px] text-[42px]">{` Canva`}</span>
              </p>
              <p className="font-sg absolute left-[32.31px] top-[104px] w-[440px] text-[12.5px] font-normal leading-[20px] text-[rgba(255,255,255,0.7)]">{`A Canva app for Amazon's Gen AI platform — generate images from prompts, replace objects, and create variations directly in the editor.`}</p>
              <div className="absolute left-[-7.69px] top-[-55px] h-[630px] w-[960px]">
                <div className="absolute left-0 top-0 h-[630px] w-[960px]"><img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage3} /></div>
                <div className="absolute left-[50px] top-[76.64px] flex h-[476.703px] w-[1075px] items-center gap-[64px] overflow-clip">
                  <div className="flex h-[476.703px] w-[351px] shrink-0 flex-col items-start gap-[26px] py-[40px]">
                    <div className="relative h-[54px] w-[200px] shrink-0"><img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-contain" src={imgImage4} /></div>
                    <p className="font-dm w-[339px] shrink-0 text-[24px] font-medium leading-[30.24px] text-white" style={{ fontVariationSettings: '"opsz" 14' }}>{`Integrating Amazon Nova’s Gen AI into Canva: Designing AI-Powered Image Editing`}</p>
                    <div className="flex h-[31.797px] w-[296px] shrink-0 items-center rounded-[23px] bg-[rgba(192,192,192,0.15)] px-[15px] pb-[7px] pt-[8px] shadow-[6px_4px_14.4px_0px_rgba(0,0,0,0.25)]">
                      <p className="font-ic shrink-0 text-center text-[14px] font-medium leading-[16.8px] text-white whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>{`GEN AI  • TOOLING • PROMPT ENGINEERING`}</p>
                    </div>
                    <div className="flex w-[343px] shrink-0 flex-col items-start">
                      <p className="font-dm w-[344px] shrink-0 text-[14px] font-normal leading-[17.64px] tracking-[0.28px] text-[#bcbcbc]" style={{ fontVariationSettings: '"opsz" 14' }}>{`A Canva app for Amazon Nova’s gen-AI image tools, designed around unpredictable output: errors people can recognise and recover from, generated images they can keep editing, and flows tested with power users of gen-AI image tools.`}</p>
                    </div>
                  </div>
                  <div className="relative h-[385.875px] w-[660px] shrink-0 rounded-[12px]"><img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none rounded-[12px] object-cover" src={imgVideo} /></div>
                </div>
              </div>
            </div>

            {/* Card · Target */}
            <div className="group relative h-[520px] w-full shrink-0 overflow-clip rounded-[16px]" data-name="Card · Target">
              <a href="/work/target" aria-label="Open Target Australia case study" className="absolute inset-0 z-30" style={{ cursor: arrowCursor("#da2034") }} />
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[16px]">
                <img loading="lazy" decoding="async" alt="" className="absolute size-full max-w-none rounded-[16px] object-cover" src={imgCardCanvaAws} />
                <div className="absolute inset-0 rounded-[16px] bg-gradient-to-t from-black via-[rgba(0,0,0,0.45)] to-[rgba(0,0,0,0.1)]" />
              </div>
              <div className="absolute left-[-8.69px] top-[-90px] h-[722.25px] w-[960px] bg-white">
                <div className="absolute left-[50px] top-[78px] flex h-[566.234px] w-[1070px] items-center gap-[18px] overflow-clip">
                  <div className="flex h-[566.234px] w-[352px] shrink-0 flex-col items-start gap-[19px] py-[83px]">
                    <div className="relative h-[54.344px] w-[53px] shrink-0"><img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage5} /></div>
                    <div className="flex w-[339px] shrink-0 flex-col items-start">
                      <p className="font-dm shrink-0 text-[16px] font-bold leading-[20.16px] text-[#da2034] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>TARGET AUSTRALIA</p>
                    </div>
                    <div className="flex w-[339px] shrink-0 flex-col items-start">
                      <p className="font-dm w-[339px] shrink-0 text-[24px] font-medium leading-[30.24px] text-black" style={{ fontVariationSettings: '"opsz" 14' }}>Could a few user‑generated content photos/videos boost trust, clicks, and revenue?</p>
                    </div>
                    <div className="flex h-[31.797px] w-[331px] shrink-0 items-center rounded-[14px] bg-white px-[15px] pb-[7px] pt-[8px] drop-shadow-[6px_4px_7.2px_rgba(0,0,0,0.25)]">
                      <p className="font-ic shrink-0 text-center text-[14px] font-medium leading-[16.8px] text-black whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>{`GROWTH DESIGN  • A/B TESTS • DATA-DRIVEN UX`}</p>
                    </div>
                    <div className="flex h-[50px] w-[343px] shrink-0 flex-col items-start">
                      <p className="font-dm w-[343px] shrink-0 text-[14px] font-normal leading-[17.64px] tracking-[0.28px] text-[#5c5c5c]" style={{ fontVariationSettings: '"opsz" 14' }}>Customers doubt perfection. By showcasing real user photos instead of studio shots, we grounded expectations: +3.2% revenue per visitor in the test group, in three weeks.</p>
                    </div>
                  </div>
                  <div className="relative h-[434px] w-[700px] shrink-0"><img loading="lazy" decoding="async" alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgImage6} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ───────────────── Craft: interactions & UI details (full-bleed, no gaps) ───────────────── */}
        <div className="relative z-[1] w-[1440px] pb-[80px] pt-[120px]" data-name="Craft" data-surface="light">
          {/* surface runs past the 1440 design width so wider screens get white edge to edge (outer wrapper clips overflow-x) */}
          <div aria-hidden className="absolute inset-y-0 -left-[2000px] -right-[2000px] -z-10" style={DOT_GRID} />
          <div className="mx-auto w-[1336px] pb-[64px]">
            <KimiShowcase
              title={
                <div className="flex flex-col gap-[18px]">
                  <CraftTitle className="text-left text-[44px] leading-[1.12] tracking-[-0.66px]" />
                  <CraftBlurb className="max-w-[320px]" />
                </div>
              }
            />
          </div>
          {CRAFT_ROWS.map((row, i) => (
            <div key={i} className="flex w-full">
              {row.map((c) => (
                <CraftTile key={c.src} item={c} className="min-w-0" style={{ flex: `${c.aspect} 1 0`, aspectRatio: `${c.aspect}` }} />
              ))}
            </div>
          ))}
        </div>

        {/* ───────────────── Footer "Let's chat" ───────────────── */}
        <div className="relative h-[679px] w-[1440px]" data-name="Let's chat (footer)">
          {/* sky shows through; dark gradient keeps the text legible */}
          <div className="absolute inset-y-0 left-0 -right-[2000px] bg-gradient-to-b from-[rgba(6,9,16,0.32)] via-[rgba(6,9,16,0.55)] to-[rgba(6,9,16,0.85)]" />
          <div className="absolute left-0 top-[24px] h-[655px] w-[1440px] border-t border-[rgba(255,255,255,0.1)] border-solid">
            <p className="font-sg absolute left-[704.36px] top-[126.13px] text-[0px] font-medium leading-[0] tracking-[-0.88px] text-white whitespace-nowrap">
              <span className="leading-[66px] text-[44px]">{`Let's `}</span>
              <span className="font-pf italic leading-[66px] text-[44px] tracking-[-0.055em]">chat</span>
              <span className="leading-[66px] text-[44px]">.</span>
            </p>
            <p className="font-sg absolute left-[704.36px] top-[208.13px] w-[320px] text-[13px] font-normal leading-[22.1px] text-[rgba(255,255,255,0.55)]">{`Let's talk about Design, Art, Music — or just drop in to say Hi! 👋`}</p>
            <p className="font-sg absolute left-[704.36px] top-[269.13px] text-[13px] font-normal leading-[19.5px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">gayathrikasilingam@gmail.com</p>
            <div className="absolute left-[704.36px] top-[313.13px] h-[38px] w-[101px] rounded-[16777200px] border border-[rgba(255,255,255,0.2)] border-solid">
              <p className="font-sg absolute left-[16px] top-[8px] text-[13px] font-medium leading-[19.5px] text-white whitespace-nowrap">LinkedIn →</p>
            </div>
            <div className="absolute left-[817.36px] top-[313.13px] h-[38px] w-[98px] rounded-[16777200px] border border-[rgba(255,255,255,0.2)] border-solid">
              <p className="font-sg absolute left-[16px] top-[8px] text-[13px] font-medium leading-[19.5px] text-white whitespace-nowrap">Resume →</p>
            </div>
            <div className="absolute left-0 top-[477.27px] h-[64px] w-[1440px] border-t border-[rgba(255,255,255,0.1)] border-solid whitespace-nowrap">
              <p className="font-sg absolute left-[32px] top-[20px] text-[15px] font-medium leading-[22.5px] tracking-[3px] text-white">G. KASILINGAM</p>
              <p className="font-jb absolute left-[1089px] top-[23.5px] text-[10.5px] font-normal leading-[15.75px] text-[rgba(255,255,255,0.3)]">© 2026 Gayathri Kasilingam + her hazelnut lattes ☕</p>
            </div>
          </div>
        </div>
      </div>
      )}
      <PacketModal />
    </div>
  );
}
