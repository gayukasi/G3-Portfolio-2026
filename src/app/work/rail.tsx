"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

/* Collapsible case-study side rail (Mesh + Packet).
   State lives on <html data-rail="closed"> so plain CSS (globals.css: .rail-nav / .rail-pad / .rail-reopen)
   moves the rail and the page padding together; the choice is remembered in localStorage. */

const KEY = "case-rail";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-rail"] });
  return () => mo.disconnect();
}
const getOpen = () => document.documentElement.dataset.rail !== "closed";

function setOpen(open: boolean) {
  if (open) delete document.documentElement.dataset.rail;
  else document.documentElement.dataset.rail = "closed";
  try {
    localStorage.setItem(KEY, open ? "open" : "closed");
  } catch {}
}

export function useRailOpen() {
  const open = useSyncExternalStore(subscribe, getOpen, () => true);
  // restore the saved choice; clear it when leaving the case study
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "closed") {
        // restore without the slide-out animation on page load
        const html = document.documentElement;
        html.dataset.railInstant = "";
        html.dataset.rail = "closed";
        requestAnimationFrame(() => requestAnimationFrame(() => delete html.dataset.railInstant));
      }
    } catch {}
    return () => {
      delete document.documentElement.dataset.rail;
    };
  }, []);
  return open;
}

const Chevrons = ({ dir }: { dir: "in" | "out" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {dir === "in" ? <><path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" /></> : <><path d="m6 17 5-5-5-5" /><path d="m13 17 5-5-5-5" /></>}
  </svg>
);

/* Inward arrow, top-right of the rail. */
export function RailCollapse({ dark = false }: { dark?: boolean }) {
  const open = useRailOpen();
  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      aria-label="Collapse side menu"
      aria-expanded={open}
      title="Collapse menu"
      className={`absolute right-4 top-[17px] flex size-9 items-center justify-center rounded-full border transition-colors ${
        dark ? "border-white/10 text-white/55 hover:bg-white/[0.06] hover:text-white" : "border-black/10 text-black/50 hover:bg-black/[0.04] hover:text-black"
      }`}
    >
      <Chevrons dir="in" />
    </button>
  );
}

/* Shown (xl+, collapsed only): home logo + outward arrow to bring the rail back. */
export function RailReopen({ dark = false, logo }: { dark?: boolean; logo: string }) {
  const open = useRailOpen();
  return (
    <div className="rail-reopen fixed left-5 top-[14px] z-[52] hidden items-center gap-1.5 md:left-10" aria-hidden={open}>
      <Link href="/" aria-label="Home" tabIndex={open ? -1 : 0} className="flex h-10 items-center pr-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="G3 — Gayathri Kasilingam" className="h-[32px] w-auto" />
      </Link>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open side menu"
        aria-expanded={open}
        tabIndex={open ? -1 : 0}
        title="Open menu"
        className={`flex size-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
          dark ? "border-white/15 bg-black/40 text-white/75 hover:text-white" : "border-black/10 bg-white/70 text-black/60 hover:text-black"
        }`}
      >
        <Chevrons dir="out" />
      </button>
    </div>
  );
}
