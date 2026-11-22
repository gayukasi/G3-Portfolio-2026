"use client";

/**
 * MeshGlobe — looping GPU-mesh globe for the Mesh Marketplace case study.
 * A dotted globe shows only its rounded corner; the camera jumps between
 * regions, each popping the region tooltip + pool card (exported from Figma
 * as SVG). At the Singapore stop the Subscribe toggle plays a loading →
 * success-tick animation (spring values from the Motion Studies reference).
 *
 * Drop-in: no props. No runtime dependencies: the land dots are a precomputed
 * bitmask (landDots.ts) and the orthographic projection is done inline.
 * Card SVGs + GPU images live in /public/work/mesh/.
 */

import { useEffect, useRef } from "react";
import { LAND_MASK } from "./landDots";

const A = "/work/mesh";

type Region = {
  coords: [number, number];
  count: number;
  tip: string;
  card: string;
};

const REGIONS: Region[] = [
  { coords: [-96.8, 32.8], count: 1, tip: `${A}/cards/tooltip-dallas.min.svg`,    card: `${A}/cards/card-dallas.min.svg` },
  { coords: [8.68, 50.11], count: 3, tip: `${A}/cards/tooltip-frankfurt.min.svg`, card: `${A}/cards/card-frankfurt.min.svg` },
  { coords: [103.8, 1.35], count: 2, tip: `${A}/cards/tooltip-singapore.min.svg`, card: `${A}/cards/card-singapore.min.svg` },
];
const SINGAPORE = 2;

const RAD = Math.PI / 180;

/** Unit vectors [x, y, z] of every land dot, decoded once from the bitmask. */
let landCache: Float32Array | null = null;
function landVectors(): Float32Array {
  if (landCache) return landCache;
  const bin = atob(LAND_MASK);
  const out: number[] = [];
  let i = 0;
  for (let lat = -80; lat <= 82; lat += 1.0) {
    const lngStep = 1.05 / Math.max(Math.cos(lat * RAD), 0.22);
    const cp = Math.cos(lat * RAD), z = Math.sin(lat * RAD);
    for (let lng = -180; lng <= 180; lng += lngStep, i++) {
      if (bin.charCodeAt(i >> 3) & (1 << (i & 7))) out.push(Math.cos(lng * RAD) * cp, Math.sin(lng * RAD) * cp, z);
    }
  }
  return (landCache = new Float32Array(out));
}

export default function MeshGlobe({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const $ = (sel: string) => root.querySelector(sel) as HTMLElement | null;
    const tipEl = $(".mg-tip");
    const panelEl = $(".mg-panel");
    const tipImg = $(".mg-tip img") as HTMLImageElement | null;
    const cardImg = $(".mg-card-img") as HTMLImageElement | null;
    const subCover = $(".mg-sub-cover");
    const subSpin = $(".mg-sub-spin");
    const subCheck = $(".mg-sub-check");
    const subPath = $(".mg-sub-tick");

    let cancelled = false;
    let raf = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    let W = 0, H = 0, dpr = 1, scale = 0, cx = 0, cy = 0;
    let ANCHOR: [number, number] = [0, 0];
    let rotation: [number, number] = [96.8, -20];
    let land: Float32Array = new Float32Array(0);
    let ready = false, visible = true;

    // Orthographic projection, same convention as d3.geoOrthographic().rotate([λ, φ]):
    // returns [screenX, screenY, depth]; depth > 0 means the front hemisphere.
    function project(coords: [number, number], rot: [number, number] = rotation): [number, number, number] {
      const l = (coords[0] + rot[0]) * RAD, p = coords[1] * RAD;
      const cp = Math.cos(p), x = Math.cos(l) * cp, y = Math.sin(l) * cp, z = Math.sin(p);
      const c = Math.cos(rot[1] * RAD), s = Math.sin(rot[1] * RAD);
      return [cx + scale * y, cy - scale * (z * c + x * s), x * c - z * s];
    }

    function resize() {
      const r = root!.getBoundingClientRect();
      W = r.width; H = r.height;
      root!.classList.toggle("mg-compact", W < 560);   // phone-width banner
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = H * 1.35;
      cx = W * 1.14; cy = H * 1.34;
      ANCHOR = [W * 0.66, H * 0.52];
    }

    function solveRotation(coords: [number, number], anchor: [number, number]): [number, number] {
      const err = (rot: [number, number]) => {
        const p = project(coords, rot);
        const dx = p[0] - anchor[0], dy = p[1] - anchor[1];
        return dx * dx + dy * dy;
      };
      let best: [number, number] = [-coords[0], -coords[1]], bestE = err(best);
      for (let dl = -70; dl <= 70; dl += 14)
        for (let df = -50; df <= 50; df += 12) {
          const s: [number, number] = [-coords[0] + dl, -coords[1] + df];
          const e = err(s);
          if (e < bestE) { bestE = e; best = s; }
        }
      let step = 10;
      for (let it = 0; it < 60; it++) {
        let improved = false;
        for (const c of [[best[0] + step, best[1]], [best[0] - step, best[1]], [best[0], best[1] + step], [best[0], best[1] - step]] as [number, number][]) {
          c[1] = Math.max(-89, Math.min(89, c[1]));
          const e = err(c);
          if (e < bestE) { bestE = e; best = c; improved = true; }
        }
        if (!improved) step *= 0.5;
        if (step < 0.05) break;
      }
      return best;
    }

    // ---- Subscribe → loading → success springs (from Motion Studies tokens) ----
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mk = (k: number, c: number) => ({ x: 0, v: 0, t: 0, k, c: reduce ? 2 * Math.sqrt(k) : c });
    const SUB = { P: mk(300, 28), G: mk(200, 30), K: mk(120, 20), POP: mk(520, 16) }; // spinner / green / tick / pop
    let subRot = 0;
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const sstep = (s: { x: number; v: number; t: number; k: number; c: number }, dt: number) => {
      const a = -s.k * (s.x - s.t) - s.c * s.v; s.v += a * dt; s.x += s.v * dt;
    };
    function resetSub() { SUB.P.t = SUB.G.t = SUB.K.t = SUB.POP.t = 0; }

    let activeIdx = 0;
    let pulse = 0;

    function draw() {
      if (cancelled) return;
      if (!visible) { raf = 0; return; }   // paused while scrolled out of view
      ctx!.clearRect(0, 0, W, H);

      // solid light sphere (B&W)
      const sg = ctx!.createRadialGradient(cx, cy, scale * 0.3, cx, cy, scale);
      sg.addColorStop(0, "#ffffff"); sg.addColorStop(0.75, "#f7f8f9");
      sg.addColorStop(0.96, "#eef0f2"); sg.addColorStop(1, "#e4e7ea");
      ctx!.beginPath(); ctx!.arc(cx, cy, scale, 0, Math.PI * 2); ctx!.fillStyle = sg; ctx!.fill();
      ctx!.save();
      ctx!.beginPath(); ctx!.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx!.lineWidth = 1.5; ctx!.strokeStyle = "rgba(0,0,0,0.10)";
      ctx!.shadowColor = "rgba(0,0,0,0.10)"; ctx!.shadowBlur = 12; ctx!.stroke();
      ctx!.restore();

      // land dots (front hemisphere, tapering toward the limb) — one batched path
      const MIN_DEPTH = Math.sin(0.07);
      const cl = Math.cos(rotation[0] * RAD), sl = Math.sin(rotation[0] * RAD);
      const cph = Math.cos(rotation[1] * RAD), sph = Math.sin(rotation[1] * RAD);
      ctx!.fillStyle = "rgba(30,30,30,0.9)";
      ctx!.beginPath();
      for (let i = 0; i < land.length; i += 3) {
        const x = land[i] * cl - land[i + 1] * sl, z = land[i + 2];
        const depth = x * cph - z * sph;
        if (depth < MIN_DEPTH) continue;
        const px = cx + scale * (land[i] * sl + land[i + 1] * cl);
        const py = cy - scale * (z * cph + x * sph);
        if (px < -6 || px > W + 6 || py < -6 || py > H + 6) continue;
        const r = 2.2 * (0.6 + 0.4 * depth);
        ctx!.moveTo(px + r, py); ctx!.arc(px, py, r, 0, Math.PI * 2);
      }
      ctx!.fill();

      // pool markers (monochrome)
      pulse += 0.045;
      REGIONS.forEach((reg, idx) => {
        const p = project(reg.coords);
        if (p[2] < MIN_DEPTH) return;
        const active = idx === activeIdx;
        if (active) {
          const pr = 12 + (Math.sin(pulse) * 0.5 + 0.5) * 16;
          ctx!.beginPath(); ctx!.arc(p[0], p[1], pr, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(0,0,0,${(0.14 * (1 - (pr - 12) / 16)).toFixed(3)})`; ctx!.fill();
        }
        const g = ctx!.createRadialGradient(p[0], p[1], 0, p[0], p[1], 18);
        g.addColorStop(0, "rgba(0,0,0,0.20)"); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx!.beginPath(); ctx!.arc(p[0], p[1], 18, 0, Math.PI * 2); ctx!.fillStyle = g; ctx!.fill();
        const rad = active ? 11 : 8;
        ctx!.beginPath(); ctx!.arc(p[0], p[1], rad, 0, Math.PI * 2); ctx!.fillStyle = "#1a1a1a"; ctx!.fill();
        ctx!.lineWidth = 2; ctx!.strokeStyle = "#ffffff"; ctx!.stroke();
        ctx!.fillStyle = "#fff"; ctx!.font = `700 ${active ? 12 : 10}px "Plus Jakarta Sans", sans-serif`;
        ctx!.textAlign = "center"; ctx!.textBaseline = "middle";
        ctx!.fillText(String(reg.count), p[0], p[1] + 0.5);
      });

      // advance + render the subscribe animation
      subRot += 9;
      for (let k = 0; k < 2; k++) { sstep(SUB.P, 1 / 120); sstep(SUB.G, 1 / 120); sstep(SUB.K, 1 / 120); sstep(SUB.POP, 1 / 120); }
      if (subCover && subSpin && subCheck && subPath) {
        const cover = clamp(Math.max(SUB.P.x, SUB.G.x, SUB.K.x), 0, 1);
        subCover.style.opacity = cover.toFixed(3);
        subSpin.style.opacity = clamp(SUB.P.x, 0, 1).toFixed(3);
        subSpin.style.transform = `rotate(${subRot % 360}deg) scale(${(0.6 + 0.4 * clamp(SUB.P.x, 0, 1.2)).toFixed(3)})`;
        const gv = clamp(SUB.G.x, 0, 1);
        subCheck.style.opacity = gv.toFixed(3);
        subCheck.style.transform = `scale(${((0.6 + 0.4 * gv) * (1 + 0.16 * clamp(SUB.POP.x, 0, 1))).toFixed(3)})`;
        (subPath as unknown as SVGElement).style.strokeDashoffset = (24 * (1 - clamp(SUB.K.x, 0, 1))).toFixed(2);
      }

      raf = requestAnimationFrame(draw);
    }

    function fill(reg: Region) {
      if (tipImg) tipImg.src = reg.tip;
      if (cardImg) cardImg.src = reg.card;
    }
    function placeTooltip(reg: Region) {
      const p = project(reg.coords);
      if (!tipEl) return;
      tipEl.style.left = `${p[0] + 28}px`;   // sit to the RIGHT of the pin (clear of the title)
      tipEl.style.top = `${p[1] - 128}px`;
    }

    function animateRotation(target: [number, number], dur: number) {
      return new Promise<void>((resolve) => {
        const start = rotation.slice() as [number, number];
        let dl = target[0] - start[0];
        while (dl > 180) dl -= 360; while (dl < -180) dl += 360;
        const dp = target[1] - start[1];
        const t0 = performance.now();
        const step = (now: number) => {
          if (cancelled) return resolve();
          const t = Math.min(1, (now - t0) / dur);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          rotation = [start[0] + dl * e, start[1] + dp * e];
          if (t < 1) requestAnimationFrame(step); else resolve();
        };
        requestAnimationFrame(step);
      });
    }

    async function runCycle() {
      while (!cancelled) {
        for (let i = 0; i < REGIONS.length; i++) {
          if (cancelled) return;
          const reg = REGIONS[i];
          activeIdx = i;
          tipEl?.classList.remove("mg-show");
          panelEl?.classList.remove("mg-show");
          resetSub();
          await animateRotation(solveRotation(reg.coords, ANCHOR), 1700);
          if (cancelled) return;
          await wait(250);
          fill(reg);
          placeTooltip(reg);
          tipEl?.classList.add("mg-show");
          await wait(900);
          panelEl?.classList.add("mg-show");
          if (i === SINGAPORE) {
            await wait(800);            // settle, then "click" Subscribe
            SUB.P.t = 1;                // loading
            await wait(1250);
            SUB.P.t = 0; SUB.G.t = 1; SUB.K.t = 1; SUB.POP.x = 1; SUB.POP.t = 0; // success + pop
            await wait(1800);           // hold on the tick
          } else {
            await wait(3100);
          }
          tipEl?.classList.remove("mg-show");
          panelEl?.classList.remove("mg-show");
          resetSub();
          await wait(500);
        }
      }
    }

    land = landVectors();
    resize();
    ready = true;

    // warm the card/tooltip art so each stop pops in fully drawn
    REGIONS.forEach((r) => { new Image().src = r.tip; new Image().src = r.card; });

    const ro = new ResizeObserver(() => resize());
    ro.observe(root);
    // only burn frames while the globe is actually on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && ready && !raf && !cancelled) raf = requestAnimationFrame(draw);
    });
    io.observe(root);
    raf = requestAnimationFrame(draw);
    runCycle();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className={`mesh-globe${className ? ` ${className}` : ""}`}>
      <style>{CSS}</style>
      <canvas ref={canvasRef} className="mg-canvas" />

      {/* Region tooltip (Figma SVG) */}
      <div className="mg-tip"><img alt="" /></div>

      {/* Pool card (Figma SVG) + Singapore subscribe animation overlay */}
      <div className="mg-panel">
        <div className="mg-card-wrap">
          <img className="mg-card-img" alt="GPU pool card" />
          {/* overlay sits exactly over the card's Subscribe toggle (viewBox 556×182, toggle at 487,120,32×20) */}
          <div className="mg-sub" aria-hidden>
            <div className="mg-sub-cover" />
            <div className="mg-sub-spin" />
            <svg className="mg-sub-check" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="11" fill="#22c55e" />
              <path className="mg-sub-tick" d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

const CSS = `
.mesh-globe{
  position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:16px;
  background:radial-gradient(130% 130% at 72% 30%, #ffffff 0%, #f6f7f8 68%, #eceef0 100%);
  isolation:isolate;
}
.mesh-globe::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(17,17,17,0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(17,17,17,0.045) 1px, transparent 1px);
  background-size:26px 26px;
  -webkit-mask-image:radial-gradient(130% 120% at 60% 45%, #000 50%, transparent 92%);
          mask-image:radial-gradient(130% 120% at 60% 45%, #000 50%, transparent 92%);
}
.mesh-globe *{box-sizing:border-box;}
.mesh-globe .mg-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:2;}

.mesh-globe .mg-tip{position:absolute;z-index:8;width:250px;opacity:0;pointer-events:none;
  transform:translate(0,10px);transition:opacity .35s ease, transform .4s cubic-bezier(.2,.8,.2,1);}
.mesh-globe .mg-tip.mg-show{opacity:1;transform:translate(0,0);}
.mesh-globe .mg-tip img{width:100%;height:auto;display:block;}

.mesh-globe .mg-panel{position:absolute;z-index:7;left:3%;bottom:5%;width:clamp(440px,60%,560px);
  opacity:0;pointer-events:none;transform:translateY(26px);
  transition:opacity .35s ease, transform .4s cubic-bezier(.2,.8,.2,1);}
.mesh-globe .mg-panel.mg-show{opacity:1;transform:translateY(0);}
.mesh-globe .mg-card-wrap{position:relative;width:100%;}
.mesh-globe .mg-card-img{width:100%;height:auto;display:block;}

/* Subscribe animation overlay — positioned over the card's toggle */
.mesh-globe .mg-sub{position:absolute;left:87.4%;top:65.4%;width:6.12%;height:12.09%;
  display:flex;align-items:center;justify-content:center;pointer-events:none;}
.mesh-globe .mg-sub-cover{position:absolute;inset:-18% -8%;background:#fff;border-radius:7px;opacity:0;}
.mesh-globe .mg-sub-spin,.mesh-globe .mg-sub-check{position:absolute;height:98%;aspect-ratio:1;opacity:0;}
.mesh-globe .mg-sub-spin{border-radius:50%;
  background:conic-gradient(from 0deg, rgba(0,0,0,0) 0 10%, #1a1a1a 85%, rgba(0,0,0,0) 85%);
  -webkit-mask:radial-gradient(circle closest-side,transparent 62%,#000 66%);
          mask:radial-gradient(circle closest-side,transparent 62%,#000 66%);}
.mesh-globe .mg-sub-check{overflow:visible;}
.mesh-globe .mg-sub-tick{stroke-dasharray:24;stroke-dashoffset:24;}

/* phone-width banner: taller crop, card fits the width, no floating tooltip */
.mesh-globe.mg-compact{aspect-ratio:4/3;}
.mesh-globe.mg-compact .mg-panel{left:4%;bottom:5%;width:92%;}
.mesh-globe.mg-compact .mg-tip{display:none;}

@media (prefers-reduced-motion: reduce){
  .mesh-globe .mg-tip,.mesh-globe .mg-panel{transition:opacity .2s ease;}
}
`;
