"use client";

/**
 * Template preview — the mistral.ai-structured portfolio template as a live
 * page so interactions can be evaluated before editing in Figma.
 * Section names and tokens mirror the Figma file 1:1 (see template.module.css).
 * All copy is bracketed placeholder text.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import s from "./template.module.css";

/* ── hooks ─────────────────────────────────────────────────────────────── */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0, startLeft = 0, moved = false;
    const down = (e: PointerEvent) => { startX = e.clientX; startLeft = el.scrollLeft; moved = false; setDragging(true); el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!el.hasPointerCapture(e.pointerId)) return; const dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = startLeft - dx; };
    const up = (e: PointerEvent) => { setDragging(false); if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId); if (moved) { const stop = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); }; el.addEventListener("click", stop, { capture: true, once: true }); } };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, []);
  return { ref, dragging };
}

/* ── primitives ─────────────────────────────────────────────────────────── */
function Reveal({ children, className = "", as: Tag = "div", stagger = false }: { children: ReactNode; className?: string; as?: "div" | "section" | "header" | "footer"; stagger?: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Tag ref={ref as never} className={`${stagger ? s.stagger : s.reveal} ${className}`} data-in={inView}>
      {children}
    </Tag>
  );
}
function Btn({ variant = "secondary", children, href = "#" }: { variant?: "primary" | "secondary" | "accent" | "dark" | "ghost"; children: ReactNode; href?: string }) {
  const cls = { primary: s.btnPrimary, secondary: "", accent: s.btnAccent, dark: s.btnDark, ghost: s.btnGhost }[variant];
  return (
    <a href={href} className={`${s.btn} ${cls}`} onClick={(e) => e.preventDefault()}>
      {children} <span className={s.arrow}>→</span>
    </a>
  );
}
const Tag = ({ children }: { children: ReactNode }) => <span className={s.tag}>{children}</span>;
const Eyebrow = ({ children }: { children: ReactNode }) => <p className={s.eyebrow}>{children}</p>;
const ImageSlot = ({ label, className = "" }: { label: string; className?: string }) => (
  <div className={`${s.imageSlot} ${className}`}><span>{label}</span></div>
);
function Arrows({ onPrev, onNext, prevDisabled, nextDisabled }: { onPrev: () => void; onNext: () => void; prevDisabled?: boolean; nextDisabled?: boolean }) {
  return (
    <div className={s.arrows}>
      <button className={s.iconBtn} onClick={onPrev} disabled={prevDisabled} aria-label="Previous">←</button>
      <button className={s.iconBtn} onClick={onNext} disabled={nextDisabled} aria-label="Next">→</button>
    </div>
  );
}

/* ── 02 hero: letter-by-letter ──────────────────────────────────────────── */
function Line({ text, offset, playKey }: { text: string; offset: number; playKey: number }) {
  return (
    <span className={s.line} key={playKey} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={`${playKey}-${i}`} className={s.char} data-space={ch === " "} style={{ ["--d" as string]: offset + i }} aria-hidden>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

const TILE_OPS = [1, 0.8, 0.6, 0.35, 0, 0];
function tiles() {
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  return Array.from({ length: 70 }, (_, i) => ({ i, o: TILE_OPS[Math.floor(rnd() * TILE_OPS.length)] }));
}
const TILES = tiles();

/* ── page ──────────────────────────────────────────────────────────────── */
const NEWS = ["[Featured item one]", "[Featured item two]", "[Featured item three]", "[Featured item four]"];
const CASES = [
  { tag: "Project 01", title: "[Canva × AWS — one-line claim.]", href: "/work/canva-and-aws" },
  { tag: "Project 02", title: "[Mesh — one-line claim.]", href: "/work/mesh" },
  { tag: "Project 03", title: "[Target — one-line claim.]", href: "/work/target" },
];
const FOOT = [
  ["Work", ["Canva × AWS", "Mesh", "Target", "All work"]],
  ["About", ["About", "Résumé", "Now", "Contact"]],
  ["Elsewhere", ["LinkedIn", "GitHub", "X", "Email"]],
  ["Legal", ["Privacy", "Colophon"]],
] as const;

export default function Template() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [play, setPlay] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const { ref: railRef, dragging: railDragging } = useDragScroll<HTMLDivElement>();
  const svc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollBy = useCallback((el: HTMLElement | null, dir: 1 | -1) => {
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 400) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  return (
    <div className={s.root} data-theme={theme}>
      {/* 01 Header */}
      <header className={s.header} data-scrolled={scrolled}>
        <nav className={s.navLeft}>
          <span className={s.logoMark} aria-label="Logo" />
          {["Work", "About", "Contact", "[Item]", "[Item]"].map((l, i) => <a key={i} href="#" className={s.navItem} onClick={(e) => e.preventDefault()}>{l}</a>)}
        </nav>
        <div className={s.navRight}>
          <Btn variant="secondary">Résumé</Btn>
          <Btn variant="primary">Get in touch</Btn>
        </div>
      </header>

      {/* 02 Hero · split 1040/400 */}
      <section className={s.hero}>
        <div className={s.heroLeft}>
          <h1 className={s.display}>
            <Line text="[Headline one.]" offset={0} playKey={play} />
            <Line text="[Headline two.]" offset={15} playKey={play} />
          </h1>
          <div className={s.heroArt} aria-hidden>
            <div className={s.tiles}>
              {TILES.map(({ i, o }) => o ? <span key={i} className={s.tile} style={{ ["--o" as string]: o }} /> : <span key={i} />)}
            </div>
          </div>
        </div>
        <div className={s.heroRight}>
          <div className={s.statement}>
            <p className={s.h3}>[Three-line statement about who you are and what you build, baseline-aligned with the display type.]</p>
          </div>
          <div className={s.news}>
            <Eyebrow>Featured</Eyebrow>
            <div className={s.newsList}>
              {NEWS.map((t, i) => (
                <a key={i} href="#" className={s.newsRow} data-active={i === active} onClick={(e) => { e.preventDefault(); setActive(i); }}>
                  <ImageSlot label="" className={s.thumb} />
                  <span className={s.title}>{t}</span>
                  <span className={s.arrow}>→</span>
                </a>
              ))}
            </div>
            <Arrows onPrev={() => setActive((a) => (a + NEWS.length - 1) % NEWS.length)} onNext={() => setActive((a) => (a + 1) % NEWS.length)} />
          </div>
        </div>
      </section>

      {/* 03 Logo marquee */}
      <div className={s.marquee} aria-hidden>
        <div className={s.marqueeTrack}>
          {Array.from({ length: 24 }, (_, i) => <span key={i} className={s.logo}>LOGO</span>)}
        </div>
      </div>

      {/* 04 Case-study rail */}
      <Reveal as="section" className={s.rail}>
        <div ref={railRef} className={s.railTrack} data-dragging={railDragging}>
          {CASES.map((c) => (
            <a key={c.href} href={c.href} className={s.caseCard} onClick={(e) => e.preventDefault()}>
              <div className={s.caseCopy}>
                <div className={s.caseTop}>
                  <Tag>{c.tag}</Tag>
                  <span className={s.logo}>LOGO</span>
                  <h3 className={s.h3}>{c.title}</h3>
                </div>
                <span className={`${s.btn} ${s.btnGhost}`}>Learn more <span className={s.arrow}>→</span></span>
              </div>
              <ImageSlot label="Showcase 522×480" className={s.caseImg} />
            </a>
          ))}
        </div>
        <div className={s.railArrows}><Arrows onPrev={() => scrollBy(railRef.current, -1)} onNext={() => scrollBy(railRef.current, 1)} /></div>
      </Reveal>

      {/* 05 Product grid */}
      <Reveal as="section" className={`${s.section} ${s.gridSec}`}>
        <h2 className={s.h1}>[Section heading.]</h2>
        <Reveal stagger className={s.tilesGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <a key={i} href="#" className={s.productTile} style={{ ["--i" as string]: i }} onClick={(e) => e.preventDefault()}>
              <span className={s.h4}>[Tile {i + 1}]</span>
              <span>[One-line description.]</span>
            </a>
          ))}
        </Reveal>
      </Reveal>

      {/* 06 Feature block (×1 — duplicate if wanted) */}
      <Reveal as="section" className={`${s.section} ${s.feature}`}>
        <div className={s.featureHead}>
          <h2 className={s.h2}>[Feature headline.]</h2>
          <Btn variant="secondary">Discover</Btn>
        </div>
        <p className={s.soft} style={{ maxWidth: 640 }}>[Two-line supporting description for this feature block.]</p>
        <Reveal stagger className={s.caps}>
          {["Capability one", "Capability two", "Capability three", "Capability four", "Capability five"].map((c, i) => <span key={c} className={s.tag} style={{ ["--i" as string]: i }}>{c}</span>)}
        </Reveal>
      </Reveal>

      {/* 07 Services */}
      <Reveal as="section" className={`${s.section} ${s.services}`}>
        <div className={s.svcHead}>
          <div className={s.svcCopy}>
            <h2 className={s.h1}>[Services heading.]</h2>
            <p className={s.soft}>[One-line supporting sentence.]</p>
          </div>
          <Btn variant="secondary">All services</Btn>
        </div>
        <div ref={svc} className={s.svcTrack}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={s.svcCard}>
              <h3 className={s.h4}>[Service {i}.]</h3>
              <p className={s.muted}>[Short description.]</p>
            </div>
          ))}
        </div>
        <Arrows onPrev={() => scrollBy(svc.current, -1)} onNext={() => scrollBy(svc.current, 1)} />
      </Reveal>

      {/* 08 Comparison · 3 columns */}
      <Reveal as="section" className={`${s.section} ${s.compare}`}>
        <div className={s.cmpHead}>
          <p className={s.eyebrow} style={{ color: "var(--fg)" }}>[Eyebrow for this block]</p>
          <p className={s.h3}>[One-sentence framing of the three options below.]</p>
        </div>
        <Reveal stagger className={s.cmpCols}>
          {["[Option one.]", "[Option two.]", "[Option three.]"].map((t, i) => (
            <div key={t} className={s.cmpCol} style={{ ["--i" as string]: i }}>
              <h3 className={s.h3}>{t}</h3>
              <p className={s.soft}>[Paragraph explaining this option in two or three lines.]</p>
            </div>
          ))}
        </Reveal>
      </Reveal>

      {/* 09 Closing CTA · full-bleed */}
      <section className={s.cta}>
        <Eyebrow>[Closing eyebrow]</Eyebrow>
        <div className={s.ctaRow}>
          <h2 className={s.h1}>[Closing statement in one or two lines.]</h2>
          <div className={s.ctaActions}>
            <ImageSlot label="Art 160" className={s.ctaArt} />
            <Btn variant="dark">Primary action</Btn>
            <Btn variant="primary">Secondary action</Btn>
          </div>
        </div>
      </section>

      {/* 10 Footer */}
      <footer className={s.footer}>
        <div className={s.footCols}>
          {FOOT.map(([h, links]) => (
            <div key={h} className={s.footCol}>
              <p className={s.muted}>{h}</p>
              <ul>{links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className={s.footBottom}>
          <div className={s.social}>{Array.from({ length: 5 }, (_, i) => <span key={i} />)}</div>
          <span className={s.muted} style={{ fontSize: "var(--t-small)" }}>© 2026 [Name]</span>
          <Btn variant="ghost">English</Btn>
        </div>
      </footer>

      {/* preview-only toolbar */}
      <div className={s.toolbar} role="toolbar" aria-label="Preview controls">
        <button onClick={() => setPlay((p) => p + 1)}>replay hero</button>
        <button onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}>{theme === "dark" ? "light mode" : "dark mode"}</button>
      </div>
    </div>
  );
}
