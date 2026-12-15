"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import captions from "../../../../public/work/packet_ai/compute-evolution/captions.json";

/* How the Packet GPU console's compute page evolved over six iterations.
   The video carries screens only; every word (title, step, what changed, why) is HTML read from
   captions.json and follows the video: step = floor(currentTime / secondsPerStep).
   If the video can't play, frames/0N.jpg is shown as a slide driven by the same step markers. */

const BASE = "/work/packet_ai/compute-evolution/";
const STEPS = captions.steps;
const N = STEPS.length;
const pad = (n: number) => String(n).padStart(2, "0");

const dm = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const mono = { fontFamily: "var(--font-jetbrains-mono), monospace" } as React.CSSProperties;

export default function ComputeEvolution() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay only while visible, and never when reduced motion is requested (the poster shows instead).
  useEffect(() => {
    const v = video.current;
    if (!v || failed) return;
    if (inView && !reduced) {
      v.play().catch((err: DOMException) => {
        if (err?.name === "NotSupportedError") setFailed(true);
      });
    } else {
      v.pause();
    }
  }, [inView, reduced, failed]);

  const onTime = useCallback(() => {
    const v = video.current;
    if (!v) return;
    setStep(Math.min(N - 1, Math.max(0, Math.floor(v.currentTime / captions.secondsPerStep))));
  }, []);

  const goTo = (i: number) => {
    setStep(i);
    const v = video.current;
    if (v && !failed) v.currentTime = STEPS[i].videoStart;
  };

  const toggle = () => {
    const v = video.current;
    if (!v || failed) return;
    if (v.paused) v.play().catch(() => setFailed(true));
    else v.pause();
  };

  const s = STEPS[step];

  return (
    <figure ref={root} className="my-10 md:-mx-[10%] md:w-[120%]" aria-label="How the compute page evolved over six iterations">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] md:items-start md:gap-8">
        {/* media — 16:10, rounded */}
        <div className="cs-border relative overflow-hidden rounded-2xl border bg-black" style={{ aspectRatio: "16 / 10" }}>
          {failed ? (
            STEPS.map((x, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={x.image}
                src={BASE + x.image}
                alt={`Compute page, step ${pad(i + 1)}: ${x.title}`}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                style={{ opacity: i === step ? 1 : 0 }}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))
          ) : (
            <video
              ref={video}
              className="absolute inset-0 h-full w-full object-cover"
              poster={BASE + captions.poster}
              muted
              loop
              playsInline
              preload={reduced ? "none" : "metadata"}
              onTimeUpdate={onTime}
              onSeeked={onTime}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              aria-label="The compute page across six iterations"
            >
              <source src={BASE + captions.video} type="video/mp4" onError={() => setFailed(true)} />
            </video>
          )}

          {!failed ? (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-black/75"
            >
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
              )}
            </button>
          ) : null}
        </div>

        {/* caption — real HTML from captions.json */}
        <div aria-live="polite" className="flex flex-col">
          <p className="cs-accent text-[12px] font-medium tracking-[0.12em]" style={mono}>
            {pad(step + 1)} / {pad(N)}
          </p>
          <h3 key={s.title} className="cs-fg mt-2 text-[22px] font-medium leading-[1.25] tracking-[-0.01em] md:text-[24px]" style={dm}>
            {s.title}
          </h3>
          <p className="cs-dim mt-5 text-[11px] uppercase tracking-[0.14em]" style={mono}>What changed</p>
          <ul className="mt-2 flex flex-col gap-2">
            {s.what.map((w) => (
              <li key={w} className="cs-soft flex gap-2.5 text-[14.5px] leading-[1.55]" style={dm}>
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden />
                {w}
              </li>
            ))}
          </ul>
          <p className="cs-dim mt-5 text-[11px] uppercase tracking-[0.14em]" style={mono}>Why</p>
          <p className="cs-soft mt-2 text-[14.5px] leading-[1.6]" style={dm}>{s.why}</p>
        </div>
      </div>

      {/* step markers */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6" role="tablist" aria-label="Iterations">
        {STEPS.map((x, i) => {
          const on = i === step;
          return (
            <button
              key={x.title}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => goTo(i)}
              className="group flex flex-col gap-1.5 rounded-lg px-1 py-1.5 text-left"
            >
              <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/10">
                <span className="absolute inset-0 rounded-full transition-opacity" style={{ background: "var(--accent)", opacity: on ? 1 : i < step ? 0.45 : 0 }} />
              </span>
              <span className={`truncate text-[11.5px] ${on ? "cs-fg" : "cs-dim group-hover:cs-muted"}`} style={dm}>
                <span style={mono}>{pad(i + 1)}</span> {x.title}
              </span>
            </button>
          );
        })}
      </div>
    </figure>
  );
}
