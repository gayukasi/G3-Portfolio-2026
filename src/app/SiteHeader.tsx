"use client";

import Link from "next/link";
import { useState } from "react";

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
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
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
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
            <a href="/resume.pdf" download="Gayathri-Kasilingam-Resume.pdf" className="inline-flex items-center gap-2 rounded-full bg-[#1a2230] px-4 py-2 text-[13px] font-medium text-white transition hover:opacity-90">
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

/* Shared site header — matches the homepage nav (used on case-study pages too). */
export default function SiteHeader({ light = false, hideLogo = false }: { light?: boolean; hideLogo?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const bar = light ? "border-black/10 bg-white/85" : "border-white/10 bg-[#0b0b0c]/85";
  const link = light ? "text-black/60 hover:text-black" : "text-white/80 hover:text-white";
  const copyBtn = light
    ? "border border-black/15 text-[#1a2230] hover:bg-black/5"
    : "border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20";
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("gayathrikasilingam@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <>
      <header className={`sticky top-0 z-50 border-b backdrop-blur-md ${bar}`}>
        <nav className={`mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5 md:px-8 ${hideLogo ? "xl:max-w-none xl:justify-end xl:px-10" : ""}`}>
          <Link href="/" className={`flex items-center ${hideLogo ? "xl:hidden" : ""}`}>
            <img src={light ? "/images/g3-logo-dark.svg" : "/images/g3-logo.svg"} alt="G3 — Gayathri Kasilingam" style={{ height: 28, width: "auto" }} />
          </Link>
          <div className="flex items-center gap-2 md:gap-2.5">
            <Link href="/about" className={`hidden text-[13px] transition-colors sm:inline ${link}`}>
              About Me
            </Link>
            <Link href="/#work" className={`hidden text-[13px] transition-colors sm:inline ${link}`}>
              Work
            </Link>
            <button
              type="button"
              onClick={copyEmail}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition ${copyBtn}`}
            >
              <CopyIcon />
              {copied ? "Copied!" : "Copy Email"}
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#1a2230] transition hover:opacity-90"
            >
              <FileIcon />
              View Resume
            </button>
          </div>
        </nav>
      </header>
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
