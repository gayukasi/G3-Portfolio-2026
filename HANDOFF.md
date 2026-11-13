# G3 Portfolio — Handoff / Context

> Read this first if you're a new Claude session (or a different Claude account) picking up this project. It carries the context that normally lives in account memory, so nothing is lost when switching accounts.

## What this is
Gayathri Kasilingam's personal portfolio. **Next.js (App Router) + React + Tailwind + TypeScript.** Lives at **gayakasi.com** via Vercel, currently behind a password gate (pre-launch).

- **Run locally:** `npm run dev -- --port 4300` → http://localhost:4300
- **Password gate:** password is `preview2026` (gate = `src/middleware.ts` + `src/app/unlock/`). Fresh server restarts clear the unlock, so re-enter it.
- **Project dir:** `/Users/gayathrikasilingam/Documents/G3-Portfolio-2026`

## How to work with Gayathri (important)
- **Be brief. Lead with the action, no preamble/recap.** She uses an ADHD-friendly output style — load the `i-have-adhd` skill if available.
- **Incremental changes, one at a time.** She found big sweeping edits hard to steer. Default to the smallest change that satisfies the ask; don't add bonus "improvements"; ask before expanding scope.
- **She drives design in Figma, Claude replicates specific edits in code.** When she points at a Figma change, replicate exactly that.
- **Never invent product details** (options/prices/tiers/metrics that don't exist). Ask instead.
- **Launch target:** finish/launch before she moves to the US (~original plan Aug 2026; treat as "soon"). ~1 hr/day.

## Current design direction — DECIDED
**Light / serif / cloud hero.** (Replaced an earlier dark theme + a fullscreen scroll-expand video.)

The homepage hero (`src/app/LightHero.tsx`):
- **Cloud photo background** — `public/images/hero-bg.jpg` (Unsplash, free/commercial license). It's an `<img>` with a soft light scrim for text legibility. Layering gotcha: the bg wrapper must be `z-0` (NOT `-z-10`) or the section's bg color paints over it.
- **Headline font = Instrument Sans** (this is packet.ai's body font; their heading font "PacketDisplay" is proprietary/unusable). Serif accents = **Playfair Display** italic on two impactful phrases: *"globally shaped"* and *"AI era"*.
- Kicker "AI PRODUCT DESIGNER" (JetBrains Mono). Tagline: **"Open to Product Design roles in AI infrastructure."**
- **Glimpse card marquee** (`src/app/CardMarquee.tsx`): auto-scrolling strip of 8 square cards, each a CSS micro-animation (Prototype, Impact, Interaction, Systems, Design Eng, Visual, Ship & Test, In Motion). ~4 visible on desktop, pauses on hover, theme-aware via `light` prop. **Each card is meant to be swapped for a real prototype** (`<img>/<video>/<iframe>` inside the `<Card>`).

## Fonts (in `src/app/layout.tsx`, all next/font/google)
Space Grotesk · Instrument Serif · **Instrument Sans** · **Playfair Display** · JetBrains Mono. Each exposed as a CSS var (`--font-*`).

## Key files
| File | What |
|---|---|
| `src/app/page.tsx` | Homepage. `Home()` renders `<LightHero/>` + `IntroCards` + `SelectedWork` + `Statement` + `Craft` + `FeaturedIn` + `Contact`. (Old dark `Hero()`/`TopNav()` still defined but unused.) |
| `src/app/LightHero.tsx` | The light/serif/cloud hero (shared by `/` and `/alt`). |
| `src/app/CardMarquee.tsx` | The 8 glimpse cards + micro-animations. |
| `src/app/globals.css` | Keyframes: `marquee-x`, `mc-*` (card animations), `floatbox`, `flowdot`, `pulse-dot`. |
| `src/app/work/mesh|target|canva-and-aws/page.tsx` | Case studies (still **dark** themed). |
| `src/app/about/page.tsx` | About page (light; intro + bento + the "I code" Parley-style expanding cards in `src/app/CodeCards.tsx`). |
| `src/app/dark/page.tsx` | **Stashed dark homepage** (route `/dark`). |

## Stashes / backups
- **Dark homepage** preserved at: route `/dark`, AND git branch `backup/dark-homepage` (commit `4f7197b`).
- `/alt` route also renders the light hero (was the comparison route).

## Pending / next steps
1. **Light conversion of the rest of the homepage.** Only the hero is light — Projects/Craft/Contact below it are still dark (light→dark seam on scroll). Convert section by section.
2. **Case studies still dark** (mesh/target/canva). If homepage stays light, decide whether to convert their intros (else jarring on click).
3. **Mesh copy rewrite** — requested: tighten all copy, to-the-point/ADHD-friendly. Not done yet.
4. **Glimpse cards** — swap placeholder micro-animations for real prototype thumbnails/videos.
5. **Substack URL** on About page is still a placeholder (`#substack`).
6. **Deploy:** remove the password gate (`src/middleware.ts` + `src/app/unlock/`) and push to Vercel when ready.

## Figma files (for code↔design)
- **"G3 Portfolio — Homepage & Mesh"** — fileKey `d4F1uNtePnkXIuU4amTd7H`. Desktop captures of homepage (older dark), Mesh, Target, Canva case studies.
- **"Archive"** — fileKey `YMjG122a0dsnTLoL52a05U`, page **"G3"** (node `39-2`): the current light/serif/cloud homepage capture. Cloud bg = node named *"cloud-bg — right-click → Replace image"* (replaceable image fill).

### How to push code → Figma (capture method)
1. Temporarily add to `src/app/layout.tsx` `<body>`: `<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />`
2. Run dev server, unlock, set browser to 1440px wide, force-load lazy images.
3. Figma MCP `generate_figma_design` with the target `fileKey` and **no `nodeId`** → lands on a NEW page. Trigger `window.figma.captureForDesign({captureId, endpoint, selector:'body'})` in the page, then poll.
4. Remove the script afterward.

## Related repos / docs (work, not this portfolio)
- Packet v2 case study context: `/Users/gayathrikasilingam/Documents/packet-v2-case-study/CONTEXT.md` (confidential — no pricing/customer names/internal dates in anything public).

---
*Last updated: 2026-11-13.*
