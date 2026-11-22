"use client";

import { useEffect, useRef } from "react";

/** Soft glow that follows the cursor inside its (relative) parent; fades in on hover. */
export default function HoverGlow({ color = "167,139,250", size = 420 }: { color?: string; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
      el.style.opacity = "1";
    };
    const leave = () => { el.style.opacity = "0"; };
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    return () => { parent.removeEventListener("pointermove", move); parent.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[5] rounded-[inherit] opacity-0 mix-blend-screen transition-opacity duration-300"
      style={{ background: `radial-gradient(${size}px circle at var(--gx, 50%) var(--gy, 50%), rgba(${color},0.28), rgba(${color},0.08) 40%, transparent 70%)` }}
    />
  );
}
