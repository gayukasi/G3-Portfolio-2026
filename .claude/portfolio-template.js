// G3-Portfolio-2026 — Figma template generator
// Structure from mistral.ai; Wanted items 1,3,4,5,8,9 from the brief.
// Palette values are PLACEHOLDERS — restyle globally via the variables.

const W = 1440;

// ---------- font loading with fallback ----------
const fontCache = {};
async function font(family, style) {
  const key = family + '|' + style;
  if (fontCache[key]) return fontCache[key];
  try {
    await figma.loadFontAsync({ family, style });
    fontCache[key] = { family, style };
  } catch (e) {
    await figma.loadFontAsync({ family: 'Inter', style: style === 'Bold' ? 'Bold' : 'Regular' });
    fontCache[key] = { family: 'Inter', style: style === 'Bold' ? 'Bold' : 'Regular' };
  }
  return fontCache[key];
}

const SANS = ['Space Grotesk', 'Medium'];
const SANS_B = ['Space Grotesk', 'Bold'];
const MONO = ['JetBrains Mono', 'Regular'];

// ---------- helpers ----------
function hex(h) {
  return {
    r: parseInt(h.slice(1, 3), 16) / 255,
    g: parseInt(h.slice(3, 5), 16) / 255,
    b: parseInt(h.slice(5, 7), 16) / 255,
  };
}
function fillVar(v) {
  const p = { type: 'SOLID', color: { r: 0, g: 0, b: 0 } };
  return figma.variables.setBoundVariableForPaint(p, 'color', v);
}
function paint(v) { return [fillVar(v)]; }

async function text(chars, fontSpec, sizeVar, colorVar, opts) {
  opts = opts || {};
  const f = await font(fontSpec[0], fontSpec[1]);
  const t = figma.createText();
  t.fontName = f;
  t.characters = chars;
  t.fills = paint(colorVar);
  t.setBoundVariable('fontSize', sizeVar);
  if (opts.letterSpacing != null) t.letterSpacing = { unit: 'PERCENT', value: opts.letterSpacing };
  if (opts.lineHeight != null) t.lineHeight = { unit: 'PERCENT', value: opts.lineHeight };
  if (opts.width) { t.textAutoResize = 'HEIGHT'; t.resize(opts.width, t.height); }
  if (opts.name) t.name = opts.name;
  return t;
}

function frame(name, mode, opts) {
  opts = opts || {};
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = mode;
  f.primaryAxisSizingMode = opts.primary || 'AUTO';
  f.counterAxisSizingMode = opts.counter || 'AUTO';
  f.itemSpacing = opts.gap != null ? opts.gap : 0;
  f.paddingLeft = f.paddingRight = opts.px != null ? opts.px : 0;
  f.paddingTop = f.paddingBottom = opts.py != null ? opts.py : 0;
  if (opts.align) f.counterAxisAlignItems = opts.align;
  if (opts.justify) f.primaryAxisAlignItems = opts.justify;
  if (opts.bg) f.fills = paint(opts.bg); else f.fills = [];
  if (opts.radius) f.cornerRadius = opts.radius;
  if (opts.clip != null) f.clipsContent = opts.clip;
  return f;
}

// ---------- 1. VARIABLES ----------
const palette = figma.variables.createVariableCollection('Palette');
const pMode = palette.modes[0].modeId;
const C = {};
[
  ['bg/base',      '#0B0B0D'],
  ['bg/raised',    '#141417'],
  ['text/primary', '#FAFAF4'],
  ['text/muted',   '#8A8A82'],
  ['accent',       '#FF5A1F'],
  ['border/subtle','#26262B'],
].forEach(function (row) {
  const v = figma.variables.createVariable(row[0], palette, 'COLOR');
  v.setValueForMode(pMode, hex(row[1]));
  C[row[0]] = v;
});

const scale = figma.variables.createVariableCollection('Type Scale');
const sMode = scale.modes[0].modeId;
const T = {};
[
  ['display', 128],
  ['h1',       72],
  ['h2',       44],
  ['body-lg',  20],
  ['body',     16],
  ['eyebrow',  12],
].forEach(function (row) {
  const v = figma.variables.createVariable(row[0], scale, 'FLOAT');
  v.setValueForMode(sMode, row[1]);
  T[row[0]] = v;
});

// ---------- 5. EYEBROW (mono uppercase letterspaced) ----------
async function eyebrow(label) {
  return await text(label.toUpperCase(), MONO, T['eyebrow'], C['text/muted'], {
    letterSpacing: 12, name: 'Eyebrow',
  });
}

// ---------- 3 + 1. SPLIT HERO, letter-by-letter reveal ----------
async function buildHero() {
  const sect = frame('01 — Split Hero', 'VERTICAL', {
    counter: 'FIXED', gap: 64, px: 80, py: 120, bg: C['bg/base'],
  });
  sect.resize(W, 900);
  sect.primaryAxisSizingMode = 'FIXED';

  const row = frame('Hero Row', 'HORIZONTAL', {
    counter: 'FIXED', gap: 80, align: 'MAX', // MAX ≈ baseline-aligned
  });
  row.layoutAlign = 'STRETCH';
  row.primaryAxisSizingMode = 'FIXED';
  row.counterAxisSizingMode = 'AUTO';

  // Left — each char its own node so they can stagger-animate
  const left = frame('Headline / chars', 'HORIZONTAL', { gap: 0 });
  const word = 'PORTFOLIO';
  for (const ch of word) {
    const t = await text(ch, SANS_B, T['display'], C['text/primary'], {
      lineHeight: 92, name: 'char ' + ch,
    });
    left.appendChild(t);
  }
  left.layoutGrow = 1;

  // Right — small statement, baseline-aligned to the big type
  const right = frame('Statement', 'VERTICAL', { gap: 16, counter: 'FIXED' });
  right.resize(340, 10);
  right.counterAxisSizingMode = 'FIXED';
  right.appendChild(await eyebrow('Design engineer'));
  right.appendChild(await text(
    'Replace with your one-line positioning statement.',
    SANS, T['body-lg'], C['text/muted'], { width: 340, lineHeight: 150 }
  ));

  row.appendChild(left);
  row.appendChild(right);
  sect.appendChild(row);
  return sect;
}

// ---------- 4. HORIZONTAL CASE-STUDY RAIL ----------
async function buildRail() {
  const sect = frame('02 — Case Study Rail', 'VERTICAL', {
    counter: 'FIXED', gap: 40, px: 80, py: 120, bg: C['bg/base'], clip: true,
  });
  sect.resize(W, 620);
  sect.primaryAxisSizingMode = 'FIXED';
  sect.appendChild(await eyebrow('Selected work'));

  const rail = frame('Rail / scroll-x', 'HORIZONTAL', { gap: 24 });
  rail.layoutAlign = 'STRETCH';

  // Real projects from the repo routes — no invented copy.
  const projects = ['Canva and AWS', 'Mesh', 'Target'];
  for (const name of projects) {
    const card = frame('Card — ' + name, 'VERTICAL', {
      counter: 'FIXED', gap: 20, px: 32, py: 32,
      bg: C['bg/raised'], radius: 4, justify: 'SPACE_BETWEEN',
    });
    card.resize(420, 360);
    card.primaryAxisSizingMode = 'FIXED';
    card.counterAxisSizingMode = 'FIXED';
    card.strokes = paint(C['border/subtle']);
    card.strokeWeight = 1;

    const top = frame('Top', 'VERTICAL', { gap: 20, counter: 'FIXED' });
    top.layoutAlign = 'STRETCH';
    top.appendChild(await eyebrow(name));
    top.appendChild(await text(
      'One-line claim — replace.',
      SANS, T['h2'], C['text/primary'], { width: 356, lineHeight: 115 }
    ));

    const link = await text('Learn more →', MONO, T['body'], C['accent']);
    card.appendChild(top);
    card.appendChild(link);
    rail.appendChild(card);
  }
  sect.appendChild(rail);
  return sect;
}

// ---------- 8. FULL-BLEED CLOSING CTA ----------
async function buildCTA() {
  const sect = frame('03 — Closing CTA', 'VERTICAL', {
    counter: 'FIXED', gap: 32, px: 80, py: 160,
    bg: C['bg/base'], align: 'CENTER', justify: 'CENTER',
  });
  sect.resize(W, 640);
  sect.primaryAxisSizingMode = 'FIXED';
  sect.appendChild(await eyebrow('Get in touch'));
  const h = await text('Let’s work together.', SANS_B, T['h1'], C['text/primary'], { lineHeight: 105 });
  h.textAlignHorizontal = 'CENTER';
  sect.appendChild(h);

  const btn = frame('CTA Button', 'HORIZONTAL', {
    gap: 8, px: 32, py: 18, bg: C['accent'], radius: 2, align: 'CENTER',
  });
  btn.appendChild(await text('Say hello', MONO, T['body'], C['bg/base'], { letterSpacing: 6 }));
  sect.appendChild(btn);
  return sect;
}

// ---------- ASSEMBLE ----------
const page = figma.currentPage;
page.name = 'Portfolio Template';
if (page.backgrounds) page.backgrounds = [{ type: 'SOLID', color: hex('#050506') }];

const root = frame('Portfolio — Template', 'VERTICAL', {
  counter: 'FIXED', gap: 0, bg: C['bg/base'],
});
root.resize(W, 10);
root.counterAxisSizingMode = 'FIXED';

const sections = [await buildHero(), await buildRail(), await buildCTA()];
for (const s of sections) { s.layoutAlign = 'STRETCH'; root.appendChild(s); }

page.appendChild(root);
root.x = 0; root.y = 0;
figma.viewport.scrollAndZoomIntoView([root]);

'Built: ' + sections.length + ' sections, ' +
Object.keys(C).length + ' palette vars, ' +
Object.keys(T).length + ' type vars';
