// =============================================================================
// G3 Portfolio 2026 — Figma template generator (structure of mistral.ai)
// -----------------------------------------------------------------------------
// HOW TO RUN (pick one):
//   A) Figma desktop → Plugins → Development → "Scripter" (community plugin,
//      free) → paste this whole file → Run.  Takes ~10 s.
//   B) Via MCP `use_figma` once the Figma plugin server is authorised — the
//      code is plain Plugin API and runs unchanged.
//
// WHAT IT BUILDS
//   Page "01 Foundations"  — colour swatches + type specimens, all bound to vars
//   Page "02 Components"   — every reusable piece from mistral.ai as components
//   Page "03 Home · 1440"  — the full home page assembled from instances, in
//                            mistral.ai section order
//   Variables:
//     Palette (Dark / Light modes)  — colour/*
//     Type                          — type/* sizes (FLOAT), font/* families (STRING)
//     Space                         — space/*, radius/*, size/*
//
// All copy is bracketed placeholder text. Palette values are placeholders
// seeded from the current site (bg #0B0B0C, accent #34D399). Restyle globally
// by editing the variables.
//
// Measured from mistral.ai @1440: header 48 · page margin 40 · content 1360 ·
// hero split 1040/400 · statement 32/40 · eyebrow mono 13 uppercase · tag mono
// 11 uppercase pad 4×8 r4 · h1 56/60 ls -1% · h2 44/52 · case card 1044×480
// r8 · product tile 400×200 · button h48 pad 8×16 r6 · CTA section 1440×380 ·
// footer columns 311.
// =============================================================================
(async () => {
  const PAGE_W = 1440, MARGIN = 40, CONTENT_W = PAGE_W - MARGIN * 2; // 1360

  // ---------------------------------------------------------------- fonts ---
  async function loadFont(family, style) {
    try { await figma.loadFontAsync({ family, style }); return { family, style }; }
    catch (e) {
      const fb = { family: 'Inter', style: /Bold|Medium|Semi/.test(style) ? 'Semi Bold' : /Italic/.test(style) ? 'Italic' : 'Regular' };
      try { await figma.loadFontAsync(fb); return fb; }
      catch (e2) { await figma.loadFontAsync({ family: 'Inter', style: 'Regular' }); return { family: 'Inter', style: 'Regular' }; }
    }
  }
  const F = {
    heading: await loadFont('Space Grotesk', 'Medium'),
    body:    await loadFont('Space Grotesk', 'Regular'),
    serif:   await loadFont('Instrument Serif', 'Italic'),
    mono:    await loadFont('JetBrains Mono', 'Regular'),
  };

  // ------------------------------------------------------------ variables ---
  const hex = (h, a = 1) => ({
    r: parseInt(h.slice(1, 3), 16) / 255,
    g: parseInt(h.slice(3, 5), 16) / 255,
    b: parseInt(h.slice(5, 7), 16) / 255, a,
  });

  const palette = figma.variables.createVariableCollection('Palette');
  const DARK = palette.modes[0].modeId;
  palette.renameMode(DARK, 'Dark');
  let LIGHT = null;
  try { LIGHT = palette.addMode('Light'); } catch (e) { /* single-mode plan */ }

  function colorVar(name, dark, light) {
    const v = figma.variables.createVariable(name, palette, 'COLOR');
    v.setValueForMode(DARK, hex(dark));
    if (LIGHT) v.setValueForMode(LIGHT, hex(light || dark));
    return v;
  }
  const C = {
    bg:        colorVar('colour/bg',           '#0B0B0C', '#FFFFFF'),
    surface:   colorVar('colour/surface',      '#141416', '#F7F7F7'),
    elevated:  colorVar('colour/elevated',     '#1A1A1E', '#EDEDEF'),
    border:    colorVar('colour/border',       '#26262B', '#E2E2E6'),
    fg:        colorVar('colour/fg',           '#FFFFFF', '#16181D'),
    fgSoft:    colorVar('colour/fg-soft',      '#BDBDC4', '#2F3037'),
    fgMuted:   colorVar('colour/fg-muted',     '#6D6D78', '#55565D'),
    accent:    colorVar('colour/accent',       '#34D399', '#059669'),
    onAccent:  colorVar('colour/on-accent',    '#0B0B0C', '#FFFFFF'),
    btnLightBg:colorVar('colour/button-light-bg', '#F1F1F3', '#16181D'),
    btnLightFg:colorVar('colour/button-light-fg', '#1A1A1E', '#FFFFFF'),
  };

  const typeCol = figma.variables.createVariableCollection('Type');
  const TM = typeCol.modes[0].modeId; typeCol.renameMode(TM, 'Desktop');
  function floatVar(col, mode, name, value) {
    const v = figma.variables.createVariable(name, col, 'FLOAT'); v.setValueForMode(mode, value); return v;
  }
  function stringVar(col, mode, name, value) {
    const v = figma.variables.createVariable(name, col, 'STRING'); v.setValueForMode(mode, value); return v;
  }
  const T = {
    display: floatVar(typeCol, TM, 'type/display', 120),
    h1:      floatVar(typeCol, TM, 'type/h1', 56),
    h2:      floatVar(typeCol, TM, 'type/h2', 44),
    h3:      floatVar(typeCol, TM, 'type/h3', 32),
    h4:      floatVar(typeCol, TM, 'type/h4', 24),
    body:    floatVar(typeCol, TM, 'type/body', 16),
    small:   floatVar(typeCol, TM, 'type/small', 14),
    eyebrow: floatVar(typeCol, TM, 'type/eyebrow', 13),
    tag:     floatVar(typeCol, TM, 'type/tag', 11),
  };
  const FV = {
    heading: stringVar(typeCol, TM, 'font/heading', F.heading.family),
    body:    stringVar(typeCol, TM, 'font/body',    F.body.family),
    serif:   stringVar(typeCol, TM, 'font/serif',   F.serif.family),
    mono:    stringVar(typeCol, TM, 'font/mono',    F.mono.family),
  };

  const spaceCol = figma.variables.createVariableCollection('Space');
  const SM = spaceCol.modes[0].modeId; spaceCol.renameMode(SM, 'Desktop');
  const S = {
    s1: floatVar(spaceCol, SM, 'space/1', 4),
    s2: floatVar(spaceCol, SM, 'space/2', 8),
    s3: floatVar(spaceCol, SM, 'space/3', 12),
    s4: floatVar(spaceCol, SM, 'space/4', 16),
    s5: floatVar(spaceCol, SM, 'space/5', 24),
    s6: floatVar(spaceCol, SM, 'space/6', 32),
    s7: floatVar(spaceCol, SM, 'space/7', 40),
    s8: floatVar(spaceCol, SM, 'space/8', 64),
    s9: floatVar(spaceCol, SM, 'space/9', 96),
    s10:floatVar(spaceCol, SM, 'space/10', 120),
    rSm:floatVar(spaceCol, SM, 'radius/sm', 4),
    rMd:floatVar(spaceCol, SM, 'radius/md', 6),
    rLg:floatVar(spaceCol, SM, 'radius/lg', 8),
    navH:floatVar(spaceCol, SM, 'size/nav-height', 48),
    btnH:floatVar(spaceCol, SM, 'size/button-height', 48),
    margin:floatVar(spaceCol, SM, 'size/page-margin', 40),
  };

  // -------------------------------------------------------------- helpers ---
  function bind(node, field, v) {
    try { node.setBoundVariable(field, v); }
    catch (e) { try { node.setBoundVariable(field, v.id); } catch (e2) {} }
  }
  function solid(v, opacity = 1) {
    return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity }, 'color', v);
  }
  function setPad(f, t, r, b, l) {
    const set = (field, val) => {
      if (val == null) return;
      if (typeof val === 'number') f[field] = val; else { f[field] = 0; bind(f, field, val); }
    };
    set('paddingTop', t); set('paddingRight', r ?? t); set('paddingBottom', b ?? t); set('paddingLeft', l ?? r ?? t);
  }
  function setGap(f, g) {
    if (typeof g === 'number') f.itemSpacing = g; else bind(f, 'itemSpacing', g);
  }
  function setRadius(f, r) {
    if (typeof r === 'number') { f.cornerRadius = r; return; }
    for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) bind(f, k, r);
  }
  // frame(name, {dir:'row'|'col', gap, pad:[t,r,b,l], fill, fillOpacity, stroke, radius, align, justify, clip, wrap})
  function frame(name, o = {}) {
    const f = figma.createFrame();
    f.name = name;
    f.layoutMode = o.dir === 'row' ? 'HORIZONTAL' : o.dir === 'col' ? 'VERTICAL' : 'NONE';
    if (f.layoutMode !== 'NONE') { f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; }
    f.fills = o.fill ? [solid(o.fill, o.fillOpacity ?? 1)] : [];
    if (o.stroke) { f.strokes = [solid(o.stroke)]; f.strokeWeight = 1; f.strokeAlign = 'INSIDE'; }
    if (o.gap != null) setGap(f, o.gap);
    if (o.pad) setPad(f, ...o.pad);
    if (o.radius) setRadius(f, o.radius);
    if (o.align) f.counterAxisAlignItems = o.align;       // MIN CENTER MAX BASELINE
    if (o.justify) f.primaryAxisAlignItems = o.justify;   // MIN CENTER MAX SPACE_BETWEEN
    if (o.wrap) { f.layoutWrap = 'WRAP'; if (o.rowGap != null) f.counterAxisSpacing = o.rowGap; }
    f.clipsContent = !!o.clip;
    return f;
  }
  // add child then size it: w/h = number | 'fill' | 'hug'
  function add(parent, child, w, h) {
    parent.appendChild(child);
    if (w === 'fill') child.layoutSizingHorizontal = 'FILL';
    else if (w === 'hug') child.layoutSizingHorizontal = 'HUG';
    else if (typeof w === 'number') { child.resize(w, child.height); child.layoutSizingHorizontal = 'FIXED'; }
    if (h === 'fill') child.layoutSizingVertical = 'FILL';
    else if (h === 'hug') child.layoutSizingVertical = 'HUG';
    else if (typeof h === 'number') { child.resize(child.width, h); child.layoutSizingVertical = 'FIXED'; }
    return child;
  }
  // full-width child of `home` with a fixed height
  function fixH(node, h) {
    node.resize(node.width, h);
    node.layoutSizingVertical = 'FIXED';
    node.layoutSizingHorizontal = 'FILL';
    return node;
  }
  function fixed(node, w, h) {
    node.resize(w, h);
    if (node.layoutMode && node.layoutMode !== 'NONE') { node.primaryAxisSizingMode = 'FIXED'; node.counterAxisSizingMode = 'FIXED'; }
    return node;
  }

  // type roles: {font, size, family, lh (multiplier), ls (%), upper}
  const R = {
    display:{ font: F.heading, size: T.display, family: FV.heading, lh: 0.95, ls: -2 },
    h1:     { font: F.heading, size: T.h1, family: FV.heading, lh: 1.07, ls: -1 },
    h2:     { font: F.heading, size: T.h2, family: FV.heading, lh: 1.18, ls: -1 },
    h3:     { font: F.heading, size: T.h3, family: FV.heading, lh: 1.25 },
    h4:     { font: F.heading, size: T.h4, family: FV.heading, lh: 1.3 },
    body:   { font: F.body,    size: T.body, family: FV.body, lh: 1.5 },
    bodyMed:{ font: F.heading, size: T.body, family: FV.heading, lh: 1.5 },
    small:  { font: F.body,    size: T.small, family: FV.body, lh: 1.45 },
    eyebrow:{ font: F.mono,    size: T.eyebrow, family: FV.mono, lh: 1.5, ls: 8, upper: true },
    tag:    { font: F.mono,    size: T.tag, family: FV.mono, lh: 1.45, ls: 6, upper: true },
    mono:   { font: F.mono,    size: T.small, family: FV.mono, lh: 1.5 },
    serif:  { font: F.serif,   size: T.h1, family: FV.serif, lh: 1.07 },
  };
  function text(chars, role, colour, o = {}) {
    const t = figma.createText();
    t.fontName = role.font;
    t.characters = chars;
    t.fills = [solid(colour, o.opacity ?? 1)];
    bind(t, 'fontSize', role.size);
    bind(t, 'fontFamily', role.family);
    t.lineHeight = { unit: 'PERCENT', value: Math.round(role.lh * 100) };
    if (role.ls) t.letterSpacing = { unit: 'PERCENT', value: role.ls };
    if (role.upper) t.textCase = 'UPPER';
    if (o.center) t.textAlignHorizontal = 'CENTER';
    t.name = o.name || chars.slice(0, 32);
    if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, t.height); }
    return t;
  }
  function setText(root, layerName, chars) {
    const n = root.findOne(n => n.type === 'TEXT' && n.name === layerName);
    if (n) n.characters = chars;
    return n;
  }
  function imagePlaceholder(name, w, h, label) {
    const f = frame(name, { dir: 'col', fill: C.surface, stroke: C.border, align: 'CENTER', justify: 'CENTER', clip: true });
    fixed(f, w, h);
    // diagonal cross so it reads as an image slot
    const line = (x1, y1, x2, y2) => {
      const l = figma.createLine(); l.strokes = [solid(C.border)]; l.strokeWeight = 1;
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      l.resize(len, 0); l.rotation = -Math.atan2(dy, dx) * 180 / Math.PI;
      f.appendChild(l); l.layoutPositioning = 'ABSOLUTE'; l.x = x1; l.y = y1; l.name = 'diagonal';
    };
    line(0, 0, w, h); line(0, h, w, 0);
    const t = text(label || `IMAGE ${w}×${h}`, R.tag, C.fgMuted, { name: 'Image label' });
    f.appendChild(t);
    return f;
  }

  // ---------------------------------------------------------------- pages ---
  async function page(name) {
    const p = figma.createPage(); p.name = name;
    if (p.loadAsync) { try { await p.loadAsync(); } catch (e) {} }
    return p;
  }
  const pFound = await page('01 Foundations');
  const pComp  = await page('02 Components');
  const pHome  = await page('03 Home · 1440');

  // =========================================================== COMPONENTS ===
  let cy = 0;
  function place(node, label) {
    pComp.appendChild(node); node.x = 0; node.y = cy; cy += node.height + 96;
    if (label) node.name = label;
    return node;
  }
  function toComponent(frameNode, name) {
    if (figma.createComponentFromNode) {
      const c = figma.createComponentFromNode(frameNode);
      c.name = name; return c;
    }
    return legacyToComponent(frameNode, name);
  }
  function legacyToComponent(frameNode, name) {
    const c = figma.createComponent();
    c.name = name;
    c.layoutMode = frameNode.layoutMode;
    if (c.layoutMode !== 'NONE') {
      c.primaryAxisSizingMode = frameNode.primaryAxisSizingMode; c.counterAxisSizingMode = frameNode.counterAxisSizingMode;
      c.itemSpacing = frameNode.itemSpacing; c.paddingTop = frameNode.paddingTop; c.paddingRight = frameNode.paddingRight;
      c.paddingBottom = frameNode.paddingBottom; c.paddingLeft = frameNode.paddingLeft;
      c.primaryAxisAlignItems = frameNode.primaryAxisAlignItems; c.counterAxisAlignItems = frameNode.counterAxisAlignItems;
      c.layoutWrap = frameNode.layoutWrap; if (frameNode.layoutWrap === 'WRAP') c.counterAxisSpacing = frameNode.counterAxisSpacing;
    }
    c.fills = frameNode.fills; c.strokes = frameNode.strokes; c.strokeWeight = frameNode.strokeWeight;
    c.cornerRadius = frameNode.cornerRadius; c.clipsContent = frameNode.clipsContent;
    // carry over variable bindings on layout/colour fields
    const bv = frameNode.boundVariables || {};
    for (const k of Object.keys(bv)) {
      if (k === 'fills' || k === 'strokes') continue;
      const ref = bv[k]; const id = Array.isArray(ref) ? null : ref && ref.id;
      if (id) { const v = figma.variables.getVariableById ? figma.variables.getVariableById(id) : null; if (v) bind(c, k, v); }
    }
    c.resizeWithoutConstraints(frameNode.width, frameNode.height);
    for (const ch of [...frameNode.children]) c.appendChild(ch);
    // restore fill sizing on children (appendChild resets it)
    frameNode.remove();
    return c;
  }

  // --- Button (variants) ---------------------------------------------------
  function buttonFrame(variant, label) {
    const spec = {
      Primary:   { bg: C.btnLightBg, fg: C.btnLightFg, op: 1 },
      Secondary: { bg: C.fg, fg: C.fg, op: 0.06 },
      Accent:    { bg: C.accent, fg: C.onAccent, op: 1 },
      Dark:      { bg: C.bg, fg: C.fg, op: 1 },
      Ghost:     { bg: null, fg: C.fg, op: 1 },
    }[variant];
    const b = frame(`Variant=${variant}`, { dir: 'row', gap: S.s2, pad: [S.s2, S.s4, S.s2, S.s4], radius: S.rMd, align: 'CENTER', justify: 'CENTER' });
    if (spec.bg) b.fills = [solid(spec.bg, spec.op)];
    b.counterAxisSizingMode = 'FIXED'; b.resize(b.width, 48); bind(b, 'height', S.btnH);
    if (variant === 'Ghost') { b.paddingLeft = 0; b.paddingRight = 0; }
    b.appendChild(text(label, R.bodyMed, spec.fg, { name: 'Label' }));
    b.appendChild(text('→', R.bodyMed, spec.fg, { name: 'Arrow' }));
    return b;
  }
  const btnVariants = ['Primary', 'Secondary', 'Accent', 'Dark', 'Ghost'].map(v => toComponent(buttonFrame(v, v === 'Ghost' ? 'Learn more' : 'Button'), `Variant=${v}`));
  btnVariants.forEach(c => pComp.appendChild(c));
  const Button = figma.combineAsVariants(btnVariants, pComp);
  Button.name = 'Button';
  try {
    Button.layoutMode = 'HORIZONTAL'; Button.itemSpacing = 24;
    Button.paddingTop = Button.paddingBottom = Button.paddingLeft = Button.paddingRight = 24;
    Button.primaryAxisSizingMode = 'AUTO'; Button.counterAxisSizingMode = 'AUTO';
  } catch (e) {}
  place(Button);
  const BTN = Object.fromEntries(btnVariants.map(c => [c.name.split('=')[1], c]));
  function button(variant, label) { const i = BTN[variant].createInstance(); setText(i, 'Label', label); i.name = `Button / ${variant}`; return i; }

  // --- Tag (mono 11 uppercase, pad 4×8, r4) --------------------------------
  const tagF = frame('Tag', { dir: 'row', pad: [S.s1, S.s2, S.s1, S.s2], radius: S.rSm, fill: C.elevated, align: 'CENTER' });
  tagF.appendChild(text('Category', R.tag, C.fg, { name: 'Label' }));
  const Tag = place(toComponent(tagF, 'Tag'));
  function tag(label) { const i = Tag.createInstance(); setText(i, 'Label', label); return i; }

  // --- Eyebrow (mono 13 uppercase, muted) ----------------------------------
  const eyeF = frame('Eyebrow', { dir: 'row' });
  eyeF.appendChild(text('Eyebrow label', R.eyebrow, C.fgMuted, { name: 'Label' }));
  const Eyebrow = place(toComponent(eyeF, 'Eyebrow'));
  function eyebrow(label, colour) { const i = Eyebrow.createInstance(); const t = setText(i, 'Label', label); if (colour && t) t.fills = [solid(colour)]; return i; }

  // --- Nav item (16 medium, pad 0×16, h48) ---------------------------------
  const navF = frame('Nav item', { dir: 'row', pad: [0, S.s4, 0, S.s4], align: 'CENTER', gap: S.s1 });
  navF.counterAxisSizingMode = 'FIXED'; navF.resize(navF.width, 48); bind(navF, 'height', S.navH);
  navF.appendChild(text('Item', R.bodyMed, C.fg, { name: 'Label' }));
  const NavItem = place(toComponent(navF, 'Nav item'));
  function navItem(label) { const i = NavItem.createInstance(); setText(i, 'Label', label); return i; }

  // --- Logo placeholder (112×31) -------------------------------------------
  const logoF = frame('Logo', { dir: 'row', stroke: C.border, align: 'CENTER', justify: 'CENTER', radius: S.rSm });
  fixed(logoF, 112, 31);
  logoF.appendChild(text('LOGO', R.tag, C.fgMuted, { name: 'Label' }));
  const Logo = place(toComponent(logoF, 'Logo placeholder'));

  // --- Icon button (arrow, 40×40 circle) -----------------------------------
  const arrowF = frame('Icon button', { dir: 'row', stroke: C.border, align: 'CENTER', justify: 'CENTER' });
  fixed(arrowF, 40, 40); arrowF.cornerRadius = 20;
  arrowF.appendChild(text('→', R.bodyMed, C.fg, { name: 'Glyph' }));
  const IconButton = place(toComponent(arrowF, 'Icon button'));
  function iconButton(glyph) { const i = IconButton.createInstance(); setText(i, 'Glyph', glyph); return i; }
  function arrowsRow() {
    const r = frame('Carousel arrows', { dir: 'row', gap: S.s2 });
    r.appendChild(iconButton('←')); r.appendChild(iconButton('→')); return r;
  }

  // --- News row (featured-news list item: thumb 64×48, title, arrow) -------
  const newsF = frame('News row', { dir: 'row', gap: S.s4, pad: [S.s2, S.s2, S.s2, S.s2], align: 'CENTER', radius: S.rMd });
  fixed(newsF, 352, 64); newsF.primaryAxisSizingMode = 'FIXED'; newsF.counterAxisSizingMode = 'AUTO';
  add(newsF, imagePlaceholder('Thumbnail', 64, 48, ''), 64, 48);
  add(newsF, text('[Featured item title, one or two lines]', R.small, C.fg, { name: 'Title', w: 200 }), 'fill', 'hug');
  add(newsF, text('→', R.bodyMed, C.fgMuted, { name: 'Arrow' }), 'hug', 'hug');
  const NewsRow = place(toComponent(newsF, 'News row'));
  function newsRow(title) { const i = NewsRow.createInstance(); setText(i, 'Title', title); return i; }

  // --- Case-study card (1044×480, r8): tag · logo · h3 · Learn more | image
  const caseF = frame('Case card', { dir: 'row', fill: C.surface, stroke: C.border, radius: S.rLg, clip: true });
  fixed(caseF, 1044, 480);
  const caseLeft = frame('Copy', { dir: 'col', pad: [S.s6, S.s6, S.s6, S.s6], gap: S.s5, justify: 'SPACE_BETWEEN' });
  add(caseF, caseLeft, 522, 'fill');
  const caseTop = frame('Top', { dir: 'col', gap: S.s5 });
  add(caseLeft, caseTop, 'fill', 'hug');
  caseTop.appendChild(tag('Project 01'));
  caseTop.appendChild(Logo.createInstance());
  add(caseTop, text('[One-line claim about the project outcome.]', R.h3, C.fg, { name: 'Title', w: 458 }), 'fill', 'hug');
  caseLeft.appendChild(button('Ghost', 'Learn more'));
  add(caseF, imagePlaceholder('Showcase image', 522, 480, 'SHOWCASE 522×480'), 'fill', 'fill');
  const CaseCard = place(toComponent(caseF, 'Case-study card'));
  function caseCard(tagLabel, title) {
    const i = CaseCard.createInstance();
    setText(i, 'Title', title); const tg = i.findOne(n => n.name === 'Tag' || n.name.startsWith('Tag')); if (tg) setText(tg, 'Label', tagLabel);
    return i;
  }

  // --- Product tile (400×200, accent bg) -----------------------------------
  const tileF = frame('Product tile', { dir: 'col', fill: C.accent, pad: [S.s5, S.s5, S.s5, S.s5], justify: 'SPACE_BETWEEN' });
  fixed(tileF, 400, 200);
  tileF.appendChild(text('[Name]', R.h4, C.onAccent, { name: 'Name' }));
  add(tileF, text('[One-line description of this thing.]', R.body, C.onAccent, { name: 'Description', w: 352 }), 'fill', 'hug');
  const ProductTile = place(toComponent(tileF, 'Product tile'));
  function productTile(name, desc) { const i = ProductTile.createInstance(); setText(i, 'Name', name); setText(i, 'Description', desc); return i; }

  // --- Feature section (the pinned "headline + capability list" block) -----
  const featF = frame('Feature block', { dir: 'col', gap: S.s7 });
  fixed(featF, CONTENT_W, 10); featF.primaryAxisSizingMode = 'AUTO'; featF.counterAxisSizingMode = 'FIXED';
  const featHead = frame('Head', { dir: 'row', justify: 'SPACE_BETWEEN', align: 'MIN' });
  add(featF, featHead, 'fill', 'hug');
  add(featHead, text('[Feature headline.]', R.h2, C.fg, { name: 'Headline', w: 720 }), 720, 'hug');
  featHead.appendChild(button('Secondary', 'Discover'));
  add(featF, text('[Two-line supporting description for this feature block.]', R.body, C.fgSoft, { name: 'Description', w: 640 }), 640, 'hug');
  const caps = frame('Capabilities', { dir: 'row', gap: S.s2, wrap: true, rowGap: 8 });
  add(featF, caps, 'fill', 'hug');
  ['Capability one', 'Capability two', 'Capability three', 'Capability four', 'Capability five'].forEach(c => caps.appendChild(tag(c)));
  const FeatureBlock = place(toComponent(featF, 'Feature block'));

  // --- Service card (339 wide, pad 24) -------------------------------------
  const svcF = frame('Service card', { dir: 'col', gap: S.s3, pad: [S.s5, S.s5, S.s5, S.s5], stroke: C.border, radius: S.rLg });
  fixed(svcF, 322, 10); svcF.primaryAxisSizingMode = 'AUTO'; svcF.counterAxisSizingMode = 'FIXED';
  add(svcF, text('[Service title.]', R.h4, C.fg, { name: 'Title', w: 274 }), 'fill', 'hug');
  add(svcF, text('[Short description of the service or skill.]', R.body, C.fgMuted, { name: 'Description', w: 274 }), 'fill', 'hug');
  const ServiceCard = place(toComponent(svcF, 'Service card'));
  function serviceCard(t, d) { const i = ServiceCard.createInstance(); setText(i, 'Title', t); setText(i, 'Description', d); return i; }

  // --- Comparison column (3-col deployment block) ---------------------------
  const colF = frame('Comparison column', { dir: 'col', gap: S.s5 });
  fixed(colF, 437, 10); colF.primaryAxisSizingMode = 'AUTO'; colF.counterAxisSizingMode = 'FIXED';
  const rule = figma.createRectangle(); rule.resize(437, 1); rule.fills = [solid(C.border)]; rule.name = 'Rule';
  add(colF, rule, 'fill', 1);
  add(colF, text('[Column title.]', R.h3, C.fg, { name: 'Title', w: 437 }), 'fill', 'hug');
  add(colF, text('[Paragraph explaining this option in two or three lines.]', R.body, C.fgSoft, { name: 'Description', w: 437 }), 'fill', 'hug');
  const CompareColumn = place(toComponent(colF, 'Comparison column'));
  function compareColumn(t, d) { const i = CompareColumn.createInstance(); setText(i, 'Title', t); setText(i, 'Description', d); return i; }

  // --- Footer column (311 wide) --------------------------------------------
  const fcolF = frame('Footer column', { dir: 'col', gap: S.s5 });
  fixed(fcolF, 311, 10); fcolF.primaryAxisSizingMode = 'AUTO'; fcolF.counterAxisSizingMode = 'FIXED';
  fcolF.appendChild(text('Heading', R.body, C.fgMuted, { name: 'Heading' }));
  const links = frame('Links', { dir: 'col', gap: S.s5 });
  add(fcolF, links, 'fill', 'hug');
  ['Link one', 'Link two', 'Link three', 'Link four'].forEach((l, i) => links.appendChild(text(l, R.body, C.fg, { name: `Link ${i + 1}` })));
  const FooterColumn = place(toComponent(fcolF, 'Footer column'));
  function footerColumn(h, items) {
    const i = FooterColumn.createInstance(); setText(i, 'Heading', h);
    items.forEach((l, k) => setText(i, `Link ${k + 1}`, l)); return i;
  }

  // --- Hero letter-by-letter line ------------------------------------------
  function heroLine(str, name) {
    const row = frame(name, { dir: 'row', gap: 0, align: 'BASELINE' });
    for (const ch of str) {
      const t = text(ch === ' ' ? ' ' : ch, R.display, C.fg, { name: ch === ' ' ? 'space' : `char · ${ch}` });
      row.appendChild(t);
    }
    return row;
  }

  // --- Pixel-tile art placeholder (hero visual, 1040×370) -------------------
  function pixelArt(w, h) {
    const f = frame('Hero visual · pixel grid (placeholder)', { fill: C.bg, clip: true });
    fixed(f, w, h);
    const cell = 74, cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const ops = [1, 0.8, 0.6, 0.35, 0, 0];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const op = ops[Math.floor(rnd() * ops.length)]; if (op === 0) continue;
      const sq = figma.createRectangle(); sq.resize(cell, cell); sq.x = c * cell; sq.y = r * cell;
      sq.fills = [solid(C.accent, op)]; sq.name = `tile ${r}-${c}`; f.appendChild(sq);
    }
    return f;
  }

  // ============================================================= HOME PAGE ===
  const home = frame('Home · Desktop 1440', { dir: 'col', fill: C.bg });
  pHome.appendChild(home);
  fixed(home, PAGE_W, 100); home.primaryAxisSizingMode = 'AUTO'; home.counterAxisSizingMode = 'FIXED';

  function section(name, o = {}) {
    const s = frame(name, Object.assign({ dir: 'col', fill: o.fill }, o));
    add(home, s, 'fill', 'hug');
    return s;
  }

  // 1 — Header (48 tall, logo + 7 nav items | Start building ▾ · Contact sales →)
  const header = section('01 Header', { dir: 'row', justify: 'SPACE_BETWEEN', align: 'CENTER', pad: [0, S.s4, 0, S.s4] });
  fixH(header, 48); bind(header, 'height', S.navH);
  const navLeft = frame('Left', { dir: 'row', gap: 0, align: 'CENTER' });
  header.appendChild(navLeft);
  const mark = figma.createRectangle(); mark.resize(24, 24); mark.fills = [solid(C.accent)]; mark.name = 'Logo mark'; mark.cornerRadius = 4;
  const markWrap = frame('Logo', { dir: 'row', pad: [0, S.s4, 0, S.s2] }); markWrap.appendChild(mark); navLeft.appendChild(markWrap);
  ['Work', 'About', 'Writing', 'Craft', 'Contact'].forEach(l => navLeft.appendChild(navItem(l)));
  const navRight = frame('Right', { dir: 'row', gap: S.s2, align: 'CENTER' });
  header.appendChild(navRight);
  navRight.appendChild(button('Secondary', 'Résumé'));
  navRight.appendChild(button('Primary', 'Get in touch'));

  // 2 — Split hero (1040 | 400): letter-by-letter display type + visual | statement + featured news
  const hero = section('02 Hero · split', { dir: 'row', gap: 0 });
  fixH(hero, 852);
  const heroL = frame('Left · 1040', { dir: 'col', justify: 'SPACE_BETWEEN', pad: [S.s8, 0, 0, S.margin] });
  add(hero, heroL, 1040, 'fill');
  const heroType = frame('Display type · letter-by-letter', { dir: 'col', gap: 0 });
  add(heroL, heroType, 'hug', 'hug');
  heroType.appendChild(heroLine('[Headline one.]', 'Line 1'));
  heroType.appendChild(heroLine('[Headline two.]', 'Line 2'));
  add(heroL, pixelArt(1040, 370), 'fill', 370);
  const heroR = frame('Right · 400', { dir: 'col', justify: 'SPACE_BETWEEN', pad: [S.s8, S.s7, S.s7, S.s5], fill: C.surface });
  add(hero, heroR, 'fill', 'fill');
  const stmtWrap = frame('Statement', { dir: 'col', justify: 'MAX' });
  add(heroR, stmtWrap, 'fill', 400);
  add(stmtWrap, text('[Three-line statement about who you are and what you build, baseline-aligned with the display type.]', R.h3, C.fg, { name: 'Statement', w: 336 }), 'fill', 'hug');
  const news = frame('Featured', { dir: 'col', gap: S.s4 });
  add(heroR, news, 'fill', 'hug');
  news.appendChild(eyebrow('Featured'));
  const newsList = frame('List', { dir: 'col', gap: 0 });
  add(news, newsList, 'fill', 'hug');
  ['[Featured item one]', '[Featured item two]', '[Featured item three]', '[Featured item four]'].forEach(t => add(newsList, newsRow(t), 'fill', 'hug'));
  const newsArrows = frame('Arrows', { dir: 'row', justify: 'MAX' }); add(news, newsArrows, 'fill', 'hug'); newsArrows.appendChild(arrowsRow());

  // 3 — Logo marquee (12 logos, gap 64, clipped)
  const marquee = section('03 Logo marquee', { dir: 'row', gap: S.s8, pad: [S.s7, S.s7, S.s7, S.s7], align: 'CENTER', clip: true });
  for (let i = 0; i < 12; i++) marquee.appendChild(Logo.createInstance());

  // 4 — Horizontal case-study rail (cards 1044×480, gap 24) → maps 1:1 to /work/*
  const rail = section('04 Case-study rail', { dir: 'col', gap: S.s5, pad: [S.s9, S.margin, S.s9, S.margin], clip: true });
  const railRow = frame('Cards · horizontal scroll', { dir: 'row', gap: S.s5 });
  add(rail, railRow, 'hug', 'hug');
  [['Project 01', '[Canva × AWS — one-line claim.]'], ['Project 02', '[Mesh — one-line claim.]'], ['Project 03', '[Target — one-line claim.]']]
    .forEach(([t, h]) => railRow.appendChild(caseCard(t, h)));
  const railArrows = frame('Arrows', { dir: 'row', justify: 'MAX' }); add(rail, railArrows, 'fill', 'hug'); railArrows.appendChild(arrowsRow());

  // 5 — "Do it all" heading + 3×2 product tile grid (400×200)
  const grid = section('05 Product grid', { dir: 'col', gap: S.s5, pad: [S.s10, S.margin, S.s10, S.margin], align: 'CENTER' });
  grid.appendChild(text('[Section heading.]', R.h1, C.fg, { name: 'Heading', center: true }));
  const tiles = frame('Tiles · 3 columns', { dir: 'row', gap: S.s5, wrap: true, rowGap: 24, justify: 'CENTER' });
  add(grid, tiles, 1248, 'hug');
  for (let i = 1; i <= 6; i++) tiles.appendChild(productTile(`[Tile ${i}]`, '[One-line description.]'));

  // 6 — Feature block (mistral has 5 pinned; one instance here — duplicate as needed)
  const feat = section('06 Feature block (×1 — duplicate if wanted)', { dir: 'col', pad: [S.s10, S.margin, S.s10, S.margin] });
  add(feat, FeatureBlock.createInstance(), 'fill', 'hug');

  // 7 — Services: heading + sub + button, 4 cards, arrows
  const svc = section('07 Services', { dir: 'col', gap: S.s8, pad: [S.s10, S.margin, S.s10, S.margin] });
  const svcHead = frame('Head', { dir: 'row', justify: 'SPACE_BETWEEN', align: 'MAX' });
  add(svc, svcHead, 'fill', 'hug');
  const svcCopy = frame('Copy', { dir: 'col', gap: S.s4 }); add(svcHead, svcCopy, 900, 'hug');
  add(svcCopy, text('[Services heading.]', R.h1, C.fg, { name: 'Heading', w: 900 }), 'fill', 'hug');
  add(svcCopy, text('[One-line supporting sentence.]', R.body, C.fgSoft, { name: 'Sub', w: 560 }), 560, 'hug');
  svcHead.appendChild(button('Secondary', 'All services'));
  const svcRow = frame('Cards', { dir: 'row', gap: S.s5 }); add(svc, svcRow, 'fill', 'hug');
  for (let i = 1; i <= 4; i++) add(svcRow, serviceCard(`[Service ${i}.]`, '[Short description.]'), 'fill', 'hug');
  const svcArrows = frame('Arrows', { dir: 'row', justify: 'MAX' }); add(svc, svcArrows, 'fill', 'hug'); svcArrows.appendChild(arrowsRow());

  // 8 — 3-column comparison (eyebrow + sub centred, then 3 columns)
  const cmp = section('08 Comparison · 3 columns', { dir: 'col', gap: S.s8, pad: [S.s10, S.margin, S.s10, S.margin], align: 'CENTER' });
  const cmpHead = frame('Head', { dir: 'col', gap: S.s4, align: 'CENTER' }); add(cmp, cmpHead, 1024, 'hug');
  cmpHead.appendChild(eyebrow('[Eyebrow for this block]', C.fg));
  add(cmpHead, text('[One-sentence framing of the three options below.]', R.h3, C.fg, { name: 'Sub', w: 1024, center: true }), 'fill', 'hug');
  const cmpRow = frame('Columns', { dir: 'row', gap: S.s5 }); add(cmp, cmpRow, 'fill', 'hug');
  ['[Option one.]', '[Option two.]', '[Option three.]'].forEach(t => add(cmpRow, compareColumn(t, '[Paragraph.]'), 'fill', 'hug'));

  // 9 — Full-bleed closing CTA (1440×380, accent)
  const cta = section('09 Closing CTA · full-bleed', { dir: 'col', justify: 'SPACE_BETWEEN', pad: [S.s9, S.margin, S.s7, S.margin], fill: C.accent });
  fixH(cta, 380);
  cta.appendChild(eyebrow('[Closing eyebrow]', C.onAccent));
  const ctaRow = frame('Row', { dir: 'row', justify: 'SPACE_BETWEEN', align: 'MAX' }); add(cta, ctaRow, 'fill', 'hug');
  add(ctaRow, text('[Closing statement in one or two lines.]', R.h1, C.onAccent, { name: 'Statement', w: 720 }), 720, 'hug');
  const ctaRight = frame('Actions', { dir: 'row', gap: S.s3, align: 'MAX' }); ctaRow.appendChild(ctaRight);
  ctaRight.appendChild(imagePlaceholder('Illustration', 160, 160, 'ART 160'));
  ctaRight.appendChild(button('Dark', 'Primary action'));
  ctaRight.appendChild(button('Primary', 'Secondary action'));

  // 10 — Footer (4 columns · social · copyright · language)
  const footer = section('10 Footer', { dir: 'col', gap: S.s8, pad: [S.s8, S.s5, S.s6, S.s5] });
  const fCols = frame('Columns', { dir: 'row', gap: S.s5 }); add(footer, fCols, 'fill', 'hug');
  add(fCols, footerColumn('Work', ['Canva × AWS', 'Mesh', 'Target', 'All work']), 'fill', 'hug');
  add(fCols, footerColumn('About', ['About', 'Résumé', 'Now', 'Contact']), 'fill', 'hug');
  add(fCols, footerColumn('Elsewhere', ['LinkedIn', 'GitHub', 'X', 'Email']), 'fill', 'hug');
  add(fCols, footerColumn('Legal', ['Privacy', 'Colophon', '—', '—']), 'fill', 'hug');
  const fBottom = frame('Bottom row', { dir: 'row', justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(footer, fBottom, 'fill', 'hug');
  const social = frame('Social', { dir: 'row', gap: S.s3 }); fBottom.appendChild(social);
  for (let i = 0; i < 5; i++) { const s = figma.createEllipse(); s.resize(24, 24); s.strokes = [solid(C.border)]; s.strokeWeight = 1; s.fills = []; s.name = `Social ${i + 1}`; social.appendChild(s); }
  fBottom.appendChild(text('© 2026 [Name]', R.small, C.fgMuted, { name: 'Copyright' }));
  fBottom.appendChild(button('Ghost', 'English'));

  // =========================================================== FOUNDATIONS ===
  const found = frame('Foundations', { dir: 'col', gap: S.s8, pad: [S.s8, S.s8, S.s8, S.s8], fill: C.bg });
  pFound.appendChild(found);
  found.appendChild(text('Colour', R.h2, C.fg));
  const swatches = frame('Swatches', { dir: 'row', gap: S.s4, wrap: true, rowGap: 16 }); add(found, swatches, 1200, 'hug');
  for (const [k, v] of Object.entries(C)) {
    const sw = frame(v.name, { dir: 'col', gap: S.s2, justify: 'MAX', pad: [S.s2, S.s2, S.s2, S.s2], fill: v, stroke: C.border, radius: S.rMd });
    fixed(sw, 180, 110);
    const lightFill = ['fg', 'fgSoft', 'accent', 'btnLightBg'].includes(k);
    sw.appendChild(text(v.name.replace('colour/', ''), R.tag, lightFill ? C.bg : C.fg));
    swatches.appendChild(sw);
  }
  found.appendChild(text('Type scale', R.h2, C.fg));
  const spec = frame('Specimens', { dir: 'col', gap: S.s5 }); add(found, spec, 1200, 'hug');
  for (const [k, role] of Object.entries(R)) {
    const row = frame(k, { dir: 'row', gap: S.s6, align: 'BASELINE' }); add(spec, row, 'fill', 'hug');
    add(row, text(role.size.name, R.mono, C.fgMuted, { w: 160 }), 160, 'hug');
    add(row, text(k === 'display' ? 'Display' : `The quick brown fox — ${k}`, role, C.fg), 'fill', 'hug');
  }
  found.appendChild(text('Spacing', R.h2, C.fg));
  const sp = frame('Space', { dir: 'row', gap: S.s4, align: 'MAX' }); add(found, sp, 'hug', 'hug');
  for (const k of ['s1','s2','s3','s4','s5','s6','s7','s8','s9','s10']) {
    const col = frame(S[k].name, { dir: 'col', gap: S.s2, align: 'CENTER' }); sp.appendChild(col);
    const bar = figma.createRectangle(); bar.fills = [solid(C.accent)]; bar.resize(24, 4); col.appendChild(bar);
    bind(bar, 'height', S[k]);
    col.appendChild(text(S[k].name.replace('space/', ''), R.tag, C.fgMuted));
  }

  // -------------------------------------------------------------- finish ---
  const setPage = figma.setCurrentPageAsync ? p => figma.setCurrentPageAsync(p) : p => { figma.currentPage = p; };
  await setPage(pHome);
  figma.viewport.scrollAndZoomIntoView([home]);
  figma.notify('Portfolio template built: 3 pages, 3 variable collections, 12 components.');
})();
