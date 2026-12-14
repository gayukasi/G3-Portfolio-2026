"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { useEffect, useState } from "react";

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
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
      posthog.capture("resume_copied_for_llm", { source: "header" });
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      posthog.logger.warn("resume copy for LLM failed", { source: "header" });
    }
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-8" onClick={onClose}>
      <div className="flex h-full max-h-[940px] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 border-b border-black/10 px-5 py-3">
          <span className="text-[14px] font-medium text-[#1a2230]">Résumé — Gayathri Kasilingam</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={copyForLLM} className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-[13px] font-medium text-[#1a2230] transition hover:bg-black/5">
              <CopyIcon />
              {copied ? "Copied!" : "Copy for LLM"}
            </button>
            <a href="/resume.pdf" download="Gayathri-Kasilingam-Resume.pdf" onClick={() => posthog.capture("resume_downloaded", { source: "header" })} className="inline-flex items-center gap-2 rounded-full bg-[#1a2230] px-4 py-2 text-[13px] font-medium text-white transition hover:opacity-90">
              <FileIcon />
              Download
            </a>
            <button type="button" onClick={onClose} aria-label="Close" className="ml-1 rounded-full p-2 text-[#1a2230]/60 transition hover:bg-black/5 hover:text-[#1a2230]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </div>
        <iframe src="/resume.pdf#toolbar=0&navpanes=0" title="Résumé" className="h-full w-full flex-1 bg-neutral-100" />
      </div>
    </div>
  );
}

/* The one site header (G3 logo · About Me · Work · copy email · LinkedIn · View Resume), used on every page.
   mode="overlay" — homepage: fixed and transparent over the sky, frosted once scrolled, white frosted
                    with dark text while it sits over a section marked data-surface="light".
   mode="light"   — white bar, dark text (light case studies, About).
   mode="dark"    — dark bar, white text (dark case studies). */
type Mode = "overlay" | "light" | "dark";

export default function SiteHeader({ mode, light = false, hideLogo = false }: { mode?: Mode; light?: boolean; hideLogo?: boolean }) {
  const m: Mode = mode ?? (light ? "light" : "dark");
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    if (m !== "overlay") return;
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setOnLight(
        [...document.querySelectorAll<HTMLElement>('[data-surface="light"]')].some((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.top < 68 && r.bottom > 0;
        }),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [m]);

  const tone: "light" | "dark" = m === "light" || (m === "overlay" && onLight) ? "light" : "dark";
  const bar =
    m === "overlay"
      ? `fixed inset-x-0 top-0 border-y ${
          onLight
            ? "border-black/[0.08] bg-white/70 backdrop-blur-2xl backdrop-saturate-150"
            : scrolled
            ? "border-white/15 bg-[rgba(40,46,58,0.28)] backdrop-blur-2xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        }`
      : m === "light"
      ? "sticky top-0 border-b border-black/[0.08] bg-white/80 backdrop-blur-2xl backdrop-saturate-150"
      : "sticky top-0 border-b border-white/10 bg-[#0b0b0c]/80 backdrop-blur-2xl backdrop-saturate-150";
  const link = tone === "light" ? "text-[#1a2230]/70 hover:text-[#1a2230]" : "text-white/85 hover:text-white";
  const pill =
    tone === "light"
      ? "border-black/15 bg-black/[0.04] text-[#1a2230] hover:bg-black/[0.08]"
      : "border-white/50 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25";
  const cta = tone === "light" ? "bg-[#1a2230] text-white" : "bg-white text-[#1a2230]";
  // in-page anchors only on the homepage; everywhere else link back to it
  const onHome = pathname === "/";
  const home = onHome ? "#top" : "/";
  const work = onHome ? "#work" : "/#work";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("gayathrikasilingam@gmail.com");
      posthog.capture("email_copied", { location: "header" });
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  // phones can't show a PDF inside the modal's iframe — hand it to the native viewer instead
  const openResume = () => {
    const native = window.matchMedia("(max-width: 767px)").matches;
    posthog.capture("resume_opened", { source: "header", native_viewer: native });
    if (native) window.open("/resume.pdf", "_blank", "noopener");
    else setResumeOpen(true);
  };

  return (
    <>
      <header className={`z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${bar}`}>
        <div className={`mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-[20px] md:px-[40px] ${hideLogo ? "xl:justify-end" : ""}`}>
          <Link href={home} aria-label="Home" className={`flex items-center ${hideLogo ? "xl:hidden" : ""}`}>
            <img alt="G3 — Gayathri Kasilingam" src={tone === "light" ? "/images/g3-logo-dark.svg" : "/figma/g3-logo.svg"} className="h-[36px] w-auto" />
          </Link>
          <nav className="flex items-center gap-[8px] sm:gap-[12px]">
            <Link href="/about" className={`font-sg mr-[2px] hidden text-[15px] transition-colors sm:inline ${link}`}>
              About Me
            </Link>
            <Link href={work} className={`font-sg mr-[6px] hidden text-[15px] transition-colors sm:inline ${link}`}>
              Work
            </Link>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email"
              className={`group font-sg inline-flex h-[44px] items-center overflow-hidden rounded-full border px-[13px] text-[15px] font-medium transition-all ${pill}`}
            >
              <MailIcon />
              <span
                className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                  copied ? "ml-[9px] max-w-[120px] opacity-100" : "ml-0 max-w-0 opacity-0 group-hover:ml-[9px] group-hover:max-w-[120px] group-hover:opacity-100"
                }`}
              >
                {copied ? "Copied!" : "Copy Email"}
              </span>
            </button>
            <a
              href="https://www.linkedin.com/in/gayathrikasilingam/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`group font-sg inline-flex h-[44px] items-center overflow-hidden rounded-full border px-[13px] text-[15px] font-medium transition-all ${pill}`}
            >
              <LinkedInIcon />
              <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-[9px] group-hover:max-w-[120px] group-hover:opacity-100">
                LinkedIn
              </span>
            </a>
            <button
              type="button"
              onClick={openResume}
              className={`font-sg inline-flex h-[44px] items-center gap-[9px] rounded-full px-[16px] text-[15px] font-medium transition hover:opacity-90 sm:px-[22px] ${cta}`}
            >
              <FileIcon />
              <span><span className="hidden sm:inline">View </span>Resume</span>
            </button>
          </nav>
        </div>
      </header>
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
