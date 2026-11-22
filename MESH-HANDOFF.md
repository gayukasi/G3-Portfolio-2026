# Mesh Case Study — Handoff / Context

> New Claude session (or a different account) picking this up: **read this first.** It carries the
> context that normally lives in account memory, so nothing is lost when switching accounts.
> After reading, say what you'll do next and keep going.

## What this is
Gayathri Kasilingam's portfolio (Next.js App Router + React + **Tailwind v4** + TypeScript), live at
**gayakasi.com** (Vercel, behind a password gate). Current focus: the **Mesh Marketplace case study**.

- **Repo:** `/Users/gayathrikasilingam/Documents/G3-Portfolio-2026`
- **Run dev:** `npx next dev --port 4280` → http://localhost:4280  (a dev server has also been running on **4300** from another chat — same files; either works). Custom `npm run dev` wrapper sometimes forces a different port, so prefer `npx next dev --port 4280`.
- **Password gate:** password `preview2026` (`src/middleware.ts` + `src/app/unlock/`). Re-enter after a server restart. Static assets 307-redirect without the cookie — that's normal; in-browser (with cookie) they serve fine.
- **Mesh page URL:** `/work/mesh`

## How to work with Gayathri (important)
- **Be brief. Lead with the action, no preamble/recap.** ADHD-friendly output style (load `i-have-adhd` skill if available).
- **Incremental — one change at a time.** Don't do big sweeping rewrites unasked; don't add bonus "improvements."
- **She drives design in Figma; you replicate / refine specific edits.** Treat Figma she shares as a **wireframe/reference, not pixel-perfect** — refine hierarchy, tighten copy, improve. She said so explicitly.
- **Never invent product details** (prices/tiers/metrics that don't exist). Ask.
- **Style target:** her old Framer site **https://gayakasi.framer.website** — light, centered, conversational section headers, big rounded image blocks, "Next project →" footer. She does **NOT** want dark theme sections anymore (one exception had been the CloudFest banner — now also light).

## Current Mesh page — section order (all LIGHT)
File: **`src/app/work/mesh/page.tsx`** (single file, server component).
1. **Hero** — full-bleed (edge-to-edge, no padding) `<MeshGlobe/>` banner + title (DM Sans, green accent on "Designing a GPU marketplace") + `0→1` pill + description.
2. **Meta + hosted.ai** — Role/Team/Timeline/Tools (Tools shows a **3-circle tool-logo stack** via `ToolStack` using `BrandLogo` from ProcessFlow) + hosted.ai world-map card.
3. **CloudFest banner** — full-bleed **light** (`bg-[#f6f6f6]`), logo (inverted to dark via `filter:brightness(0)`), big neutral stats, keynote image.
4. **Marketplace video** — `public/work/mesh/marketplace-intro.mp4` (autoplay/loop/muted), the slot below CloudFest.
5. **The Problem** — supplier/buyer `PersonaCard`s with 3D icons (racks/cloud avatars; downtrend/$-doc/magnifier + money-bag/clock/magnifier).
6. **The Challenges & Constraints** — 4 cards with 3D mono icons (calendar/crane/layers/megaphone).
7. **The Process** — `<ProcessFlow/>` = rich **vertical** animated flow (tool-logo row + pill, 01 Inputs → 02 FigJam → parallel Figma/Existing codebase → 03 Claude Code → 04 MVP), **scroll-reveal one by one**, spinning loop chips, empty "thumb" slots. Lives on a light `sect-light grid-paper` section.
8. **The Solution / Product** — intro + 3 staggered **GPU pool cards** (`PoolCard`, reuses `gpu_*.webp`) + **Buyers can / Suppliers can** card (custom inline-SVG icons via `CapIcon`).
9. **What I learned** — 4 lesson cards.
10. **The Outcome** — stats + thesis.
11. **CaseFooter** (from `../_components`) — Next project → Target.

Key components:
- `src/app/work/mesh/ProcessFlow.tsx` — client; exports `BrandLogo` + `LogoName`. Theme-aware (uses `var(--cs-fg)` so it works on light). Brand SVGs: atlassian, figjam, figma, github, claude, hostedai.
- `src/app/work/mesh/MeshGlobe.tsx` — the dotted GPU globe (now a **white/light** version). **The linked session `portfolio-gayakasi-co-2` edits this file — don't clobber it.**
- `src/app/SiteHeader.tsx` — shared nav, has a `light` prop (used as `<SiteHeader light/>`): G3 logo + About Me · Work · Copy Email (clipboard) · View Resume (opens a PDF résumé modal reading `/resume.pdf` + `/resume.txt`).

## Assets
`public/work/mesh/`:
- `icons/` — `3dicon-01..05.png` (magnifier, calendar, layers, crane, megaphone), `image-36..46.png` (chip, racks, $-doc, cloud, magnifier, money-bag, clock), `downtrend.svg` (recreated — Gayathri may replace with her exact file).
- `marketplace-intro.mp4`, `cloudfest-logo.png`, `cloudfest-keynote.png`, `hostedai-worldmap.png`, `hostedai-maplogo.png`, `tools-logos.png`, `gpu_h200.webp`, `b200-hero.webp`, `gpu_rtx6000.webp`, `aimesh_landing.png`, etc.
- **Icon source library:** `/Users/gayathrikasilingam/Downloads/Portfolio assets/Mesh/3d icons/` (and `/mono`).
- Fonts (in `src/app/layout.tsx`, next/font): DM Sans, Space Grotesk, JetBrains Mono, Inconsolata, Playfair Display, Instrument Sans/Serif, Onest.

## Figma — file & node ids (fileKey `YMjG122a0dsnTLoL52a05U`, file name "Archive")
Use the Figma MCP: `create_session({fileKey})` first, then `get_design_context` (design→code), `use_figma` (edit), `get_screenshot`.
- **Full updated case-study design (with 3D icons):** node **187:8764**
- Top of case study (hero/meta/cloudfest/problem): node **170:8151**
- Constraints section: **174:8622** · Solution section: **172:8353**
- Earlier native Figma builds in this file (not web): "Mesh — editable" page **163:2**, "Tier Modal" page **173:2**, "Process Diagram" page **177:2**, the light homepage hero on page "G3" **42:2 / 39:2**.
- To **push a web page → Figma**: temporarily add `<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async/>` to `layout.tsx` body, run `generate_figma_design({fileKey, nodeId})` to get a captureId, open `http://localhost:PORT/work/mesh#figmacapture=<id>&figmaendpoint=<...>&figmadelay=1500` in the browser, then poll. Remove the script after. (Note: captures create nested containers that are hard to edit in Figma — she prefers native `use_figma` builds for editability.)

## Empty slots she'll fill (leave them)
ProcessFlow per-stage "thumb" boxes, the Solution "screen recording" placeholder, constraint-card visuals (currently icons). The `downtrend.svg` is a stand-in for her real asset.

## Also in the repo (context, not this task)
- Homepage = `src/app/FigmaHome.tsx` (exact replica of a Figma homepage; fixed 1440 canvas, `zoom`-scaled; fixed sky video bg). Slides deck of this case study was pushed to Figma Slides file `jKrXhG5rRCJErykG5mc3BI`.
- There is an older full-project `HANDOFF.md` at the repo root with broader portfolio context.

---
*Last updated: 2026-11-18.*
