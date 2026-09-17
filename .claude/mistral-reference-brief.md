# Portfolio restructure — mistral.ai as structural reference

## Goal

Build a Figma template based on the *structure* of https://mistral.ai, which I'll edit in Figma.
You then read my edited Figma back via MCP and implement it in this Next.js portfolio.

## FIRST — verify Figma write access

Confirm you have `mcp__plugin_figma_figma__use_figma` and `create_new_file`.
A previous session only loaded the read-only tools (`mcp__Figma__get_*`, `mcp__figma__get_*`)
and could not create files. `~/.claude/settings.local.json` already allows `use_figma`.
If the write tools are still missing, say so immediately — don't work around it.

## Repo

`~/Documents/G3-Portfolio-2026` — live at gayakasi.com (Vercel, behind a password gate via `src/middleware.ts`).

- Next.js 16.2.7, React 19.2.4, Tailwind v4, TypeScript
- Fonts already wired: Space Grotesk (sans/heading), Instrument Serif (`.serif-accent`, italic), JetBrains Mono (`.mono`)
- Existing utilities in `globals.css`: `.dot-grid`, `.no-scrollbar`, `.sect-light`, `.accent-purple`
- Routes: `/`, `/about`, `/work/{canva-and-aws,mesh,target}`, `/unlock`
- Components: `CodeCards.tsx`, `VideoReel.tsx`, `work/_components.tsx`

⚠️ **Working tree is dirty on `main` with only one commit** ("Initial commit from Create Next App").
All real work is uncommitted and there's no restore point. Commit before large changes.

## What mistral.ai actually is (verified by inspection, 2026-09-09)

| Piece | Implementation |
|---|---|
| Framework | Astro, static, on Netlify |
| Scroll | **GSAP + ScrollTrigger**, heavily pinned sections |
| Hero visual | **Three.js** `<canvas>` — orange/red pixel-tile grid |
| Display font | ALTMistral (proprietary — unobtainable, substitute freely) |
| Body / mono | Inter + Space Mono (both free) |
| Palette | bg `#101013`, text `#FAFAF4`, single hot orange accent |
| Page height | 11,145px at 720px viewport ≈ **15 viewports** |

Page order: split hero (big animated type left / small statement right) → featured-news card →
horizontal customer-story rail → 5× pinned "headline + capability list" sections →
3-column deployment comparison → full-bleed closing CTA.

## Element menu — what to take

Fonts and creative direction are explicitly **not** a concern; I'll use my own.
Take the structure only.

**Wanted (high value, low effort):**
1. Letter-by-letter hero type reveal (chars animate individually)
3. Split hero — big type left, small statement right, baseline-aligned
4. Horizontal case-study rail — mono eyebrow + one-line claim + "Learn more" → maps 1:1 to my projects
5. Mono uppercase letterspaced eyebrow labels
8. Full-bleed closing CTA
9. Dark palette with one accent — the restraint is the point

**Skip:**
2. WebGL pixel-tile grid — their brand art; same technique w/ different motif is fine, but not a priority
6. Five pinned GSAP feature sections — right for a company with 5 products, wrong for a portfolio, and 15 viewports is far too long

**Maybe:**
7. 3-column comparison block — repurposable as skills / services / process

## Plan

1. Verify Figma write tools
2. Build the Figma template: frames for the wanted elements above, auto-layout, variables for the palette + type scale
3. I edit in Figma
4. You read it back (`get_design_context` / `get_variable_defs`) and implement in the repo

Work incrementally — one section at a time, not a wholesale rewrite. Don't invent
content, projects, or copy that doesn't exist; ask me instead.
