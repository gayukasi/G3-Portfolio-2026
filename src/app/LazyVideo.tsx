"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "autoPlay" | "preload"> & {
  /** [src, mime] pairs, best format first. */
  sources: [string, string][];
};

/**
 * Looping muted video that downloads nothing until it is about to scroll into
 * view (the poster shows meanwhile), then plays, and pauses again off-screen.
 * Use instead of <video autoPlay> for anything below the first screen.
 */
export default function LazyVideo({ sources, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "150px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video ref={ref} muted loop playsInline preload="none" {...rest}>
      {sources.map(([src, type]) => (
        <source key={src} src={src} type={type} />
      ))}
    </video>
  );
}
