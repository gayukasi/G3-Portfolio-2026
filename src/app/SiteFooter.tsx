"use client";

import posthog from "posthog-js";
import { useState } from "react";

const EMAIL = "gayathrikasilingam@gmail.com";

const DOT_GRID: React.CSSProperties = {
  backgroundColor: "#ffffff",
  backgroundImage: "radial-gradient(rgba(26,34,48,0.16) 1px, transparent 1.2px)",
  backgroundSize: "22px 22px",
};

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

/* Shared site footer: G3 logo, label/value pairs, link row, on the white dotted surface.
   variant "canvas"  — homepage desktop (inside the 1440 zoom canvas, background bleeds past it)
   variant "compact" — homepage phone layout (sits inside the 16px page gutter)
   variant "page"    — regular responsive pages (About) */
export default function SiteFooter({
  onResume,
  variant = "page",
  tone = "light",
}: {
  onResume?: () => void;
  variant?: "canvas" | "compact" | "page";
  /* "dark": white text, no dotted surface — for sitting over a dark photo */
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      posthog.capture("email_copied", { location: "footer" });
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const compact = variant === "compact";
  const canvas = variant === "canvas";

  const dark = tone === "dark";
  const ink = dark ? "text-white" : "text-[#1a2230]";
  const label = `font-dm ${dark ? "text-white/55" : "text-[#1a2230]/50"} ${compact ? "text-[15px]" : canvas ? "text-[17px]" : "text-[15px] md:text-[17px]"}`;
  const value = `font-dm font-medium ${ink} ${
    compact ? "text-[18px] leading-[1.35]" : canvas ? "text-[21px] leading-[1.4]" : "text-[18px] leading-[1.35] md:text-[21px] md:leading-[1.4]"
  }`;
  const ext = `font-dm inline-flex items-center gap-[4px] font-medium ${ink} transition-opacity hover:opacity-60`;

  const outer = compact
    ? "-mx-[16px] px-[20px] pb-[32px] pt-[72px]"
    : canvas
      ? "w-[1440px] pb-[44px] pt-[120px]"
      : "px-5 pb-[32px] pt-[72px] md:px-8 md:pb-[44px] md:pt-[110px]";
  const inner = compact ? "" : canvas ? "mx-auto w-[1336px]" : "mx-auto max-w-[1100px]";
  const bottomRow = compact
    ? "mt-[64px] flex-col-reverse gap-[18px] pt-[20px] text-[15px]"
    : canvas
      ? "mt-[120px] items-center justify-between pt-[24px] text-[17px]"
      : "mt-[64px] flex-col-reverse gap-[18px] pt-[20px] text-[15px] md:mt-[110px] md:flex-row md:items-center md:justify-between md:pt-[24px] md:text-[17px]";

  return (
    <footer data-surface={dark ? undefined : "light"} data-name="Footer" className={`relative z-[1] ${outer}`}>
      {!dark && <div aria-hidden className={`absolute inset-y-0 -z-10 ${canvas ? "-left-[2000px] -right-[2000px]" : "inset-x-0"}`} style={DOT_GRID} />}
      <div className={inner} style={canvas ? { marginLeft: 52 } : undefined}>
        <a href="/" aria-label="G3 — Gayathri Kasilingam, home" className="inline-block transition-opacity hover:opacity-70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark ? "/figma/g3-logo.svg" : "/images/g3-logo-dark.svg"} alt="G3" className={compact ? "h-[34px] w-auto" : canvas ? "h-[48px] w-auto" : "h-[34px] w-auto md:h-[44px]"} />
        </a>
        <dl
          className={`flex flex-col ${compact ? "mt-[36px] gap-[26px]" : canvas ? "mt-[56px] gap-[34px]" : "mt-[36px] gap-[26px] md:mt-[52px] md:gap-[34px]"}`}
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          <div className="flex flex-col gap-[6px]">
            <dt className={label}>Gayathri is open to</dt>
            <dd className={value}>AI-native product designer &amp; builder roles</dd>
          </div>
          <div className="flex flex-col gap-[6px]">
            <dt className={label}>She&apos;s based in</dt>
            <dd className={value}>San Francisco Bay Area</dd>
          </div>
          <div className="flex flex-col gap-[6px]">
            <dt className={label}>Get in touch</dt>
            <dd className={`${value} flex items-center gap-[10px]`}>
              <a href={`mailto:${EMAIL}`} className="break-all transition-opacity hover:opacity-60">{EMAIL}</a>
              <button type="button" onClick={copy} aria-label="Copy email" className={`inline-flex items-center gap-[6px] rounded-md p-[4px] transition ${dark ? "text-white/60 hover:bg-white/10 hover:text-white" : "text-[#1a2230]/60 hover:bg-black/5 hover:text-[#1a2230]"}`}>
                <CopyIcon />
                {copied && <span className="font-dm text-[13px] font-normal">Copied</span>}
              </button>
            </dd>
          </div>
        </dl>
        <div className={`flex border-t ${dark ? "border-white/15" : "border-black/[0.08]"} ${bottomRow}`}>
          <p className={`font-dm ${dark ? "text-white/70" : "text-[#1a2230]/70"}`}>© 2026 Gayathri Kasilingam + her hazelnut lattes ☕</p>
          <nav className={`flex flex-wrap ${compact ? "gap-x-[22px] gap-y-[10px]" : canvas ? "gap-[48px]" : "gap-x-[22px] gap-y-[10px] md:gap-[48px]"}`}>
            <a href="https://www.linkedin.com/in/gayathrikasilingam/" target="_blank" rel="noopener noreferrer" className={ext}>LinkedIn <span aria-hidden>↗</span></a>
            <a href="https://gayathrikasilingam.substack.com/" target="_blank" rel="noopener noreferrer" className={ext}>Substack <span aria-hidden>↗</span></a>
            {onResume ? (
              <button type="button" onClick={onResume} className={ext}>Resume <span aria-hidden>↗</span></button>
            ) : (
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => posthog.capture("resume_opened", { source: "footer", native_viewer: true })} className={ext}>Resume <span aria-hidden>↗</span></a>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}
