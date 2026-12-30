// Bespoke animated figures for the 2027 post "Transformer un site web en application" (you change the pot, you keep the roots).
// One world: a plant nursery and its greenhouse. Bottle green, terracotta, cream, fresh leaf green and one sky accent; soil
// seen in section, labels on sticks, seed packets, a seed tray, phones drawn as plain generic outlines.
//  coverArt(): the cover; a plant stands in a phone, its roots run through the soil under the whole image.
//  voies():    reader-driven choice (data-choice: four ways): a plant in section, six leaves for six screens, four roots.
//  besoins():  reader-driven toggles (data-t-rappel, -calendrier, -play, -photo, -apple, -journee): seed packets and four steps.
//  verger():   reader-driven choice (data-choice: five moments): two phones in an orchard at dusk.
//  source():   reader-driven toggles (data-t-prix, -conseil, -partage): one tank or three copies above three pots.
//  semis():    reader-driven range (data-v, 0 to 60): a tray of a hundred cells.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, VO_OPT, VO_DEF, NEW, SCREENS, fresh, kept, BE_OPT, BE_MIN, BE_DEF, VE_OPT, VE_DEF, SO_OPT, SO_DEF, PLACES, SE, installs, passing,
} from './site-en-application-strings.mjs';

export const STRINGS = DRAWN;

const BOTTLE = '#0F3328'; const DEEP = '#071C15'; const MOSS = '#2C6049'; const SAGE = '#9FBFA9'; const CREAM = '#F6EDD8'; const PAPER = '#E3D3B0';
const TERRA = '#CF6A3F'; const BRICK = '#8E3D22'; const CLAY = '#F2A27C'; const LEAF = '#9ADB57'; const STEM = '#4E9A3C'; const SKY = '#86CDF2'; const SOIL = '#3B2418'; const LOAM = '#5A3826'; const INK = '#0B2119';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const clip = (c, id, x, y, w, h, r = 0) => `<clipPath id="${id}"><rect x="${c.RX(x, w)}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`;
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: LEAF });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
// a cubic curve: start, then triples of points
const curve = (c, p) => `M ${r1(c.X(p[0][0]))} ${r1(p[0][1])}${span(0, (p.length - 1) / 3 - 1).map((i) => ` C ${p.slice(1 + i * 3, 4 + i * 3).map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join(' ')}`).join('')}`;
const bez = (c, p, col, w, extra = '') => `<path d="${curve(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-l{to{stroke-dashoffset:-60}}@keyframes ${P}-n{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}@keyframes ${P}-d{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(64px);opacity:0}}`;
// sap or water running along a curve
const sap = (P, c, p, col, w, t = 2) => `<g class="${P}-mv" style="animation:${P}-l ${t}s linear infinite">${bez(c, p, col, w, ' stroke-dasharray="12 48"')}</g>`;
// something that sways around the point (x, y)
const sway = (P, c, x, y, inner, t = 5) => `<g class="${P}-mv" style="transform-origin:${r1(c.X(x))}px ${r1(y)}px;animation:${P}-n ${t}s ease-in-out infinite">${inner}</g>`;

// ── shared drawings ───────────────────────────────────────────────────────
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
// a leaf: from its stalk (x, y) to its tip, len long and w wide, k = 1 to the right, -1 to the left
const leafH = (c, x, y, len, w, k, fill, edge = 'none', ew = 0) => `<path d="${curve(c, [[x, y], [x + k * len * 0.12, y - w * 0.72], [x + k * len * 0.72, y - w * 0.62], [x + k * len, y], [x + k * len * 0.72, y + w * 0.62], [x + k * len * 0.12, y + w * 0.72], [x, y]])} Z" fill="${fill}" stroke="${edge}" stroke-width="${ew}"/>`;
// a small leaf set at an angle (degrees, 0 = to the right, 90 = up)
const leafA = (c, x, y, len, deg, fill, vein = '') => { const a = (deg * Math.PI) / 180; const p = (u, v) => [x + len * (u * Math.cos(a) + v * Math.sin(a)), y - len * (u * Math.sin(a) - v * Math.cos(a))]; return `<path d="${curve(c, [p(0, 0), p(0.2, -0.34), p(0.72, -0.3), p(1, 0), p(0.72, 0.3), p(0.2, 0.34), p(0, 0)])} Z" fill="${fill}"/>` + (vein ? seg(c, ...p(0.12, 0), ...p(0.8, 0), vein, Math.max(2, len / 26)) : ''); };
// a terracotta pot: (x, y) is the middle of its rim, s = 1 is 100 wide
const pot = (c, x, y, s, col = TERRA, rim = BRICK) => poly(c, [[x - 42 * s, y + 18 * s], [x + 42 * s, y + 18 * s], [x + 31 * s, y + 88 * s], [x - 31 * s, y + 88 * s]], col, col, 6 * s) + box(c, x - 52 * s, y, 104 * s, 24 * s, col, 6 * s) + box(c, x - 46 * s, y + 24 * s, 92 * s, 7 * s, rim, 2);
// a young plant whose stem leaves the ground at (x, y); h high; droop when thirsty
const plant = (c, x, y, h, col = LEAF, stem = STEM, thirsty = false) => (thirsty
  ? bez(c, [[x, y], [x, y - h * 0.5], [x + h * 0.02, y - h * 0.86], [x + h * 0.3, y - h * 0.7]], stem, h * 0.055) + leafA(c, x + h * 0.02, y - h * 0.44, h * 0.42, -58, col) + leafA(c, x, y - h * 0.34, h * 0.42, 236, col) + leafA(c, x + h * 0.27, y - h * 0.72, h * 0.4, -70, col)
  : bez(c, [[x, y], [x, y - h * 0.35], [x + h * 0.03, y - h * 0.6], [x, y - h * 0.72]], stem, h * 0.055) + leafA(c, x, y - h * 0.3, h * 0.46, 28, col, stem) + leafA(c, x, y - h * 0.38, h * 0.46, 152, col, stem) + leafA(c, x, y - h * 0.6, h * 0.42, 48, col, stem) + leafA(c, x, y - h * 0.64, h * 0.4, 128, col, stem) + leafA(c, x, y - h * 0.7, h * 0.36, 88, col, stem));
// a round little tree
const tree = (c, x, y, s, col, trunk = LOAM) => box(c, x - 6 * s, y - 60 * s, 12 * s, 60 * s, trunk, 3) + circle(c, x, y - 92 * s, 44 * s, { fill: col }) + circle(c, x - 34 * s, y - 72 * s, 28 * s, { fill: col }) + circle(c, x + 34 * s, y - 72 * s, 28 * s, { fill: col });
// a drop, its tip at (x, y)
const drop = (c, x, y, s, col = SKY) => `<path d="M ${r1(c.X(x))} ${r1(y)} q ${14 * s} ${18 * s} ${14 * s} ${27 * s} a ${14 * s} ${14 * s} 0 0 1 ${-28 * s} 0 q 0 ${-9 * s} ${14 * s} ${-27 * s} Z" fill="${col}"/>`;
// a phone as a plain outline
const phone = (c, x, y, w, h, scr, edge = CREAM, r = 44, sw = 10) => box(c, x, y, w, h, scr, r, edge, sw);
// earth with a few stones
const earth = (c, x, y, w, h, seed = 3) => box(c, x, y, w, h, SOIL) + box(c, x, y, w, 16, LOAM) + span(0, Math.floor(w / 62)).map((i) => { const a = (i * 137 * seed) % w; const b = 34 + ((i * 89 * seed) % Math.max(20, h - 50)); return circle(c, x + 10 + (a % (w - 20)), y + b, 3 + (i % 4), { fill: 'rgba(242,162,124,0.22)' }); }).join('');
// the frame of a greenhouse
const glass = (c, x, y, w, h, col, sw = 6, n = 4) => { const e = h * 0.36; return poly(c, [[x, y + h], [x, y + e], [x + w / 2, y], [x + w, y + e], [x + w, y + h]], 'rgba(134,205,242,0.08)', col, sw) + seg(c, x, y + e, x + w, y + e, col, sw) + span(1, n - 1).map((i) => { const a = x + (w * i) / n; const ty = y + e * Math.abs((2 * i) / n - 1); return seg(c, a, ty, a, y + h, col, sw * 0.55); }).join(''); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'sa0'; const H = 670; const css = KEYS(P); const G = 520;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, BOTTLE);
  s += glass(c, 650, 232, 520, 300, MOSS, 7, 6);
  s += earth(c, 0, G, 1200, H - G, 5);
  // roots from the plant, under the whole image
  const X = 900;
  const R = [[[X, G + 8], [860, 600], [700, 560], [560, 600], [430, 636], [250, 590], [90, 620]], [[X, G + 8], [890, 610], [800, 640], [690, 652]], [[X, G + 8], [940, 590], [1040, 590], [1180, 640]], [[X, G + 8], [900, 600], [960, 640], [930, 668]]];
  R.forEach((p, i) => { s += bez(c, p, i ? '#B98563' : PAPER, i ? 7 : 11) + sap(P, c, p, i ? CREAM : LEAF, i ? 4 : 6, 3 + i * 0.5); });
  t.root.forEach((w, i) => { const x = [150, 366, 582][i]; const wd = 184; s += box(c, x - wd / 2, 566 + (i % 2) * 10, wd, 56, CREAM, 10) + mid(c, x, 605 + (i % 2) * 10, w, wd - 14, { size: 33, fill: INK, weight: 600 }); });
  // the phone has become the pot: the plant grows through it
  s += phone(c, X - 92, 250, 184, 280, DEEP, CREAM, 34, 9);
  s += box(c, X - 87, G - 14, 174, 20, LOAM, 0) + sway(P, c, X, G, bez(c, [[X, G], [X, 440], [X + 8, 380], [X, 322]], STEM, 13) + [[470, 112, 24], [452, 112, 156], [398, 116, 36], [384, 112, 146], [340, 96, 62], [336, 92, 118]].map(([y, l, a], i) => leafA(c, X, y, l, a, i % 3 === 1 ? '#7CC544' : LEAF, STEM)).join(''));
  // the old pot, empty, set aside
  s += pot(c, 690, G - 87, 0.98) + pot(c, 1102, G - 71, 0.8, CLAY, TERRA);
  s += one(c, 60, 74, t.eyebrow, 800, { fill: LEAF, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: CREAM, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 176 + k * 92, l, 900, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += one(c, 60, 348, t.subtitle[0], 560, { size: 40, fill: C.fg, weight: 400 }) + one(c, 60, 402, t.subtitle[1], 560, { size: 40, fill: CLAY, weight: 600 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. four ways, the same roots ──────────────────────────────────────────
export function voies(t, rtl, k0 = VO_DEF) {
  const c = ctx(rtl); const P = 'sav'; const H = 1462; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const G = 756; const X = 600;
  s += box(c, 80, 166, 1040, 604, BOTTLE, 22) + box(c, 80, G, 1040, 224, SOIL) + earth(c, 80, G, 1040, 168);
  // the roots, always there
  const rx = [208, 468, 732, 992];
  rx.forEach((x, i) => { const p = [[X, G + 4], [X + (x - X) * 0.1, G + 70], [x, G + 20], [x, G + 100]]; s += bez(c, p, PAPER, 12) + sap(P, c, p.slice().reverse(), LEAF, 6, 1.8 + i * 0.2) + box(c, x - 104, G + 88, 208, 66, CREAM, 12) + mid(c, x, G + 133, t.root[i], 192, { size: 36, fill: INK, weight: 600 }); });
  s += mid(c, X, G + 200, t.under, 1000, { size: 32, fill: CLAY });
  // what is around the plant: a browser, a crate, a phone, a phone in full light
  const fx = 336; const fw = 528; const fy = 196; const fh = G - fy;
  const bar = (x, y, w, col, ink) => box(c, x, y, w, 46, col, 14) + [0, 1, 2].map((i) => circle(c, x + 28 + i * 28, y + 23, 8, { fill: ink })).join('') + box(c, x + 130, y + 11, w - 160, 24, ink, 12);
  const wear = {
    raccourci: box(c, fx, fy, fw, fh, DEEP, 18, SAGE, 6) + bar(fx + 3, fy + 3, fw - 6, SAGE, DEEP),
    boite: box(c, fx - 34, fy - 12, fw + 68, fh + 12, BRICK, 6) + box(c, fx - 34, fy - 12, fw + 68, 34, TERRA, 4) + [0, 1].map((i) => box(c, i ? fx + fw + 4 : fx - 34, fy - 12, 30, fh + 12, TERRA, 4) + [0.12, 0.5, 0.9].map((k) => circle(c, (i ? fx + fw + 4 : fx - 34) + 15, fy + k * fh, 5, { fill: BRICK })).join('')).join('') + box(c, fx + 10, fy + 34, fw - 20, fh - 34, DEEP, 10, SAGE, 5) + bar(fx + 13, fy + 37, fw - 26, SAGE, DEEP),
    mixte: phone(c, fx, fy, fw, fh + 18, DEEP, CREAM, 58, 12) + box(c, X - 52, fy + 20, 104, 16, CREAM, 8),
    vraie: phone(c, fx, fy, fw, fh + 18, '#14503B', LEAF, 58, 12) + box(c, X - 52, fy + 20, 104, 16, LEAF, 8) + mv(P, `${P}-b 2.6s ease-in-out infinite`, rect(c, fx - 12, fy - 12, fw + 24, fh + 24, { stroke: LEAF, sw: 4, r: 68 })),
  };
  VO_OPT.forEach((k) => { s += on(k, wear[k], ` data-wear="${k}"`); });
  s += box(c, 330, G - 1, 540, 30, SOIL) + box(c, 300, G - 1, 600, 17, LOAM);
  s += bez(c, [[X, G + 4], [X, 640], [X + 6, 440], [X, 300]], STEM, 20);
  // six leaves, six screens
  t.leaf.forEach((w, i) => {
    const k = i % 2 ? 1 : -1; const y = 346 + Math.floor(i / 2) * 146; const isNew = VO_OPT.filter((o) => NEW[o].includes(i)); const isOld = VO_OPT.filter((o) => !NEW[o].includes(i)); const m = X + k * 126;
    const lf = (fill, ink, wt) => bez(c, [[X, y + 40], [X + k * 6, y + 20], [X + k * 10, y + 4], [X + k * 20, y]], STEM, 9) + leafH(c, X + k * 14, y, 232, 104, k, fill) + mid(c, m, y + 11, w, 176, { size: 33, fill: ink, weight: wt });
    s += on(isOld, lf(PAPER, INK, 500), ` data-leaf="${i}:0"`) + on(isNew, sway(P, c, X, y + 20, lf(LEAF, INK, 700), 4 + (i % 3)), ` data-leaf="${i}:1"`);
  });
  // two counts, on sticks planted in the soil
  [[186, PAPER, kept, 'kept'], [1014, LEAF, fresh, 'new']].forEach(([x, col, f, nm], i) => {
    s += box(c, x - 7, 420, 14, G - 410, PAPER, 3) + box(c, x - 88, 214, 176, 220, col, 14) + t.count[i].map((l, j) => mid(c, x, 372 + j * 38, l, 168, { size: 32, fill: INK, weight: 500 })).join('');
    [0, 2, 4, 6].forEach((n) => { const q = VO_OPT.filter((o) => f(o) === n); if (q.length) s += on(q, num(c, x, 318, String(n), { size: 104, fill: INK, anchor: 'middle', font: 'serif' }), ` data-${nm}="${n}"`); });
  });
  // the shortcut is an icon on the home screen
  s += on('raccourci', box(c, 924, 560, 132, 132, TERRA, 32) + leafA(c, 960, 656, 84, 50, CREAM, TERRA) + trail(c, [[1040, 536], [1072, 536], [1072, 568]], CREAM, 7) + seg(c, 1072, 536, 1036, 572, CREAM, 7), ' data-icon="1"');
  // the label under the soil
  s += box(c, 80, 1000, 1040, 342, CREAM, 14);
  [0, 1, 2].forEach((r) => { const y = 1006 + r * 112; if (r) s += seg(c, 112, y, 1088, y, PAPER, 3); s += one(c, 116, y + 66, t.row[r], 280, { size: 38, font: 'serif', fill: BRICK }); });
  VO_OPT.forEach((k) => { s += on(k, [0, 1, 2].map((r) => t.cell[k][r].map((l, j) => one(c, 420, 1050 + r * 112 + j * 44, l, 670, { size: 37, fill: INK, weight: 500 })).join('')).join(''), ` data-cells="${k}"`); });
  return s + foot(c, t, 1396) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. seed packets and four steps ────────────────────────────────────────
export function besoins(t, rtl, s0 = BE_DEF) {
  const c = ctx(rtl); const P = 'sab'; const H = 1292; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H); const G = 1010;
  s += box(c, 80, 166, 1040, G - 150, BOTTLE, 22);
  // six packets
  BE_OPT.forEach((k, i) => {
    const x = 104 + (i % 3) * 336; const y = 190 + Math.floor(i / 3) * 176; const w = 320; const h = 158;
    s += when([{ [k]: 0 }], box(c, x, y, w, h, DEEP, 12, MOSS, 4, '14 10') + circle(c, x + 50, y + 80, 31, { stroke: MOSS, sw: 4 }) + num(c, x + 50, y + 95, String(BE_MIN[k]), { size: 42, fill: SAGE, anchor: 'middle', font: 'serif' }) + t.need[i].map((l, j) => one(c, x + 96, y + 70 + j * 42, l, 222, { size: 33, fill: SAGE })).join(''), ` data-need="${k}:0"`);
    s += when([{ [k]: 1 }], box(c, x, y, w, h, CREAM, 12) + poly(c, span(0, 16).map((z) => [x + 8 + (z * (w - 16)) / 16, y + (z % 2 ? 0 : 12)]).concat([[x + w - 8, y + 26], [x + 8, y + 26]]), TERRA) + circle(c, x + 50, y + 88, 33, { fill: BRICK }) + num(c, x + 50, y + 103, String(BE_MIN[k]), { size: 44, fill: CREAM, anchor: 'middle', font: 'serif' }) + t.need[i].map((l, j) => one(c, x + 96, y + 80 + j * 42, l, 222, { size: 33, fill: INK, weight: 600 })).join(''), ` data-need="${k}:1"`);
  });
  // the conditions of each answer
  const above = (n) => Object.fromEntries(BE_OPT.filter((k) => BE_MIN[k] > n).map((k) => [k, 0]));
  const is = (n) => (n === 1 ? [above(1)] : BE_OPT.filter((k) => BE_MIN[k] === n).map((k) => ({ ...above(n), [k]: 1 })));
  // four steps, a plant on each
  [1, 2, 3, 4].forEach((n, i) => {
    const x = 100 + i * 250; const h = 116 + i * 58; const y = G - h; const m = x + 125; const rest = [1, 2, 3, 4].filter((z) => z !== n).flatMap(is); const ph = 52 + i * 14; const py = y - 58;
    const block = (lit) => box(c, x, y, 250, h, lit ? TERRA : '#19473A', 0) + box(c, x, y, 250, 14, lit ? CLAY : MOSS, 0) + mid(c, m, G - 58, t.step[i], 236, { size: 33, fill: lit ? '#fff' : SAGE, weight: lit ? 700 : 400 }) + num(c, m, G - 14, String(n), { size: 40, fill: lit ? '#fff' : SAGE, anchor: 'middle', font: 'serif' });
    s += when(rest, block(false) + pot(c, m, py, 0.64, MOSS, BOTTLE) + plant(c, m, py + 4, ph, MOSS, '#19473A')) + when(is(n), block(true) + pot(c, m, py, 0.64, CLAY, BRICK) + sway(P, c, m, py, plant(c, m, py + 4, ph + 18), 4) + mv(P, `${P}-b 2.2s ease-in-out infinite`, rect(c, x + 5, y + 5, 240, h - 10, { stroke: CREAM, sw: 5, r: 4 })), ` data-step="${n}"`);
  });
  s += box(c, 80, G, 1040, 26, LOAM);
  // the answer
  s += box(c, 80, 1058, 1040, 108, CREAM, 14) + one(c, 112, 1124, t.max, 400, { size: 36, fill: INK });
  [1, 2, 3, 4].forEach((n) => { s += when(is(n), num(c, 556, 1138, String(n), { size: 74, fill: BRICK, anchor: 'middle', font: 'serif' }) + one(c, 612, 1125, t.res[n - 1], 496, { size: 36, fill: INK, weight: 700 }), ` data-answer="${n}"`); });
  return s + foot(c, t, 1218) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. two phones in the orchard ──────────────────────────────────────────
export function verger(t, rtl, k0 = VE_DEF) {
  const c = ctx(rtl); const P = 'sao'; const H = 1254; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const u = t.ui;
  s += `<defs>${clip(c, `${P}-p`, 80, 166, 1040, 790, 22)}</defs><g clip-path="url(#${P}-p)">` + box(c, 80, 166, 1040, 790, '#1B4A5C') + circle(c, 600, 640, 210, { fill: 'rgba(242,162,124,0.32)' }) + circle(c, 600, 640, 130, { fill: 'rgba(242,162,124,0.45)' }) + poly(c, [[80, 690], [420, 640], [800, 676], [1120, 632], [1120, 960], [80, 960]], '#123F31') + span(0, 8).map((i) => tree(c, 110 + i * 124, 740 + (i % 2) * 20, 0.8, i % 2 ? '#1D5A42' : '#246B4C', '#0B2A20')).join('') + poly(c, [[80, 790], [1120, 760], [1120, 960], [80, 960]], BOTTLE) + tree(c, 600, 930, 1.3, '#3B8A4E') + '</g>';
  const W0 = 336; const H0 = 640; const Y = 262; const PX = [140, 724];
  s += mid(c, PX[0] + W0 / 2, 226, t.box, 460, { size: 40, font: 'serif', fill: CLAY }) + mid(c, PX[1] + W0 / 2, 226, t.app, 460, { size: 40, font: 'serif', fill: LEAF });
  PX.forEach((x, i) => { s += phone(c, x, Y, W0, H0, CREAM, i ? LEAF : CLAY, 46, 12); });
  const A = PX[0]; const B = PX[1]; const am = A + W0 / 2; const bm = B + W0 / 2; const iw = W0 - 40;
  const btn = (m, y, w, col, str, ink) => box(c, m - w / 2, y, w, 66, col, 14) + mid(c, m, y + 45, str, w - 16, { size: 34, fill: ink, weight: 600 });
  const bars = (x, y, col) => [0, 1, 2].map((i) => seg(c, x, y + i * 12, x + 34, y + i * 12, col, 6)).join('');
  const field = (x, y, str) => box(c, x + 24, y, W0 - 48, 74, '#fff', 10, PAPER, 4) + one(c, x + 44, y + 49, str, W0 - 90, { size: 32, fill: '#6B7F74' });
  const headA = (str) => box(c, B + 6, Y + 6, W0 - 12, 104, BOTTLE, 40) + box(c, B + 6, Y + 60, W0 - 12, 50, BOTTLE) + mid(c, bm, Y + 74, str, W0 - 30, { size: 34, fill: CREAM, weight: 600 });
  const row = (y, str, ic, lit = false) => box(c, B + 20, y, iw, 92, lit ? LEAF : '#fff', 14, lit ? LEAF : PAPER, 3) + ic(B + 64, y + 46) + one(c, B + 112, y + 57, str, 206, { size: 34, fill: INK, weight: lit ? 700 : 500 });
  const icD = (x, y) => drop(c, x, y - 22, 1, '#2C8FC4'); const icC = (x, y) => seg(c, x - 18, y + 16, x + 14, y - 18, BRICK, 7) + seg(c, x + 18, y + 16, x - 14, y - 18, BRICK, 7) + circle(c, x - 18, y + 20, 7, { stroke: BRICK, sw: 5 }) + circle(c, x + 18, y + 20, 7, { stroke: BRICK, sw: 5 }); const icF = (x, y) => [0, 60, 120].map((a) => { const r = (a * Math.PI) / 180; return seg(c, x - 22 * Math.cos(r), y - 22 * Math.sin(r), x + 22 * Math.cos(r), y + 22 * Math.sin(r), '#2C8FC4', 6); }).join(''); const icT = (x, y) => tree(c, x, y + 32, 0.5, STEM);
  const week = (extra) => headA(u.week) + row(Y + 136, u.task[0], icD, true) + row(Y + 246, u.task[1], icC) + box(c, B + 20, Y + 356, iw, 122, '#fff', 14, PAPER, 3) + icF(B + 64, Y + 417) + one(c, B + 112, Y + 408, u.task[2], 206, { size: 34, fill: INK, weight: 500 }) + one(c, B + 112, Y + 450, u.task[3], 206, { size: 34, fill: INK, weight: 500 }) + extra;
  const scr = {
    ouverture: [
      box(c, A + 6, Y + 6, W0 - 12, 104, TERRA, 40) + box(c, A + 6, Y + 60, W0 - 12, 50, TERRA) + bars(A + 34, Y + 56, CREAM) + one(c, A + 88, Y + 80, u.menu, 200, { size: 34, fill: '#fff', weight: 600 }) + box(c, A + 6, Y + 116, W0 - 12, 78, PAPER) + bars(A + 34, Y + 143, BRICK) + one(c, A + 88, Y + 167, u.menu, 200, { size: 34, fill: BRICK, weight: 600 }) + pot(c, am, Y + 330, 1.25) + plant(c, am, Y + 334, 104, STEM, BRICK) + mid(c, am, Y + 500, u.logo, 300, { size: 38, font: 'serif', fill: BRICK }) + mid(c, am, Y + 556, u.home, 300, { size: 33, fill: '#6B7F74' }) + mv(P, `${P}-b 1.6s ease-in-out infinite`, rect(c, A + 20, Y + 34, W0 - 40, 168, { stroke: BRICK, sw: 6, r: 14 })),
      week(btn(bm, Y + 512, iw, BOTTLE, u.list, CREAM))],
    reseau: [
      box(c, A + 6, Y + 6, W0 - 12, H0 - 12, '#fff', 40) + [40, 72, 104].map((r, i) => `<path d="M ${r1(c.X(am) - r)} ${Y + 300 - r * 0.45} A ${r * 1.25} ${r * 1.25} 0 0 1 ${r1(c.X(am) + r)} ${Y + 300 - r * 0.45}" fill="none" stroke="${['#C9D3CC', '#D8DFDA', '#E5EAE6'][i]}" stroke-width="15" stroke-linecap="round"/>`).join('') + circle(c, am, Y + 316, 15, { fill: '#C9D3CC' }) + cross(c, am + 74, Y + 330, 20, TERRA, 10) + mid(c, am, Y + 430, u.blank, 300, { size: 36, fill: BRICK, weight: 600 }) + mv(P, `${P}-b 1.4s ease-in-out infinite`, circle(c, am, Y + 500, 13, { fill: '#C9D3CC' })),
      week(tick(c, B + 44, Y + 540, 13, STEM, 7) + one(c, B + 70, Y + 551, u.kept, 256, { size: 30, fill: '#3F5A4C', weight: 600 }))],
    retour: [
      box(c, A + 6, Y + 6, W0 - 12, H0 - 12, DEEP, 40) + span(0, 11).map((i) => box(c, A + 42 + (i % 3) * 92, Y + 70 + Math.floor(i / 3) * 96, 66, 66, i === 4 ? TERRA : '#1E4437', 17)).join('') + mid(c, am, Y + 520, u.closed, 300, { size: 44, font: 'serif', fill: CLAY }) + mv(P, `${P}-b 1.6s ease-in-out infinite`, rect(c, A + 124, Y + 156, 86, 86, { stroke: CLAY, sw: 6, r: 24 })) + leafA(c, A + 152, Y + 214, 42, 50, CREAM),
      headA(u.list) + [0, 1, 2].map((i) => row(Y + 136 + i * 110, u.tree[i], icT, i === 1)).join('') + box(c, B + 20, Y + 500, iw, 78, BOTTLE, 14) + trail(c, [[B + 66, Y + 520], [B + 46, Y + 539], [B + 66, Y + 558]], LEAF, 8) + mid(c, bm + 14, Y + 551, u.back, 190, { size: 36, fill: CREAM, weight: 600 })],
    connexion: [
      mid(c, am, Y + 112, u.login, 304, { size: 38, font: 'serif', fill: BRICK }) + field(A, Y + 166, u.mail) + field(A, Y + 262, u.pass) + btn(am, Y + 366, W0 - 48, TERRA, u.login, '#fff') + box(c, am - 26, Y + 494, 52, 42, BRICK, 8) + `<path d="M ${r1(c.X(am) - 17)} ${Y + 494} v -14 a 17 17 0 0 1 34 0 v 14" fill="none" stroke="${BRICK}" stroke-width="8"/>` + mv(P, `${P}-b 1.1s steps(2) infinite`, seg(c, A + 40, Y + 180, A + 40, Y + 226, BRICK, 4)),
      headA(u.hello) + tree(c, bm, Y + 400, 2, STEM) + mid(c, bm, Y + 458, u.booked[0], 300, { size: 38, font: 'serif', fill: INK }) + box(c, bm - 118, Y + 490, 236, 66, LEAF, 33) + mid(c, bm, Y + 534, u.booked[1], 220, { size: 34, fill: INK, weight: 700 })],
    lien: [
      box(c, A + 6, Y + 6, W0 - 12, 104, TERRA, 40) + box(c, A + 6, Y + 60, W0 - 12, 50, TERRA) + mid(c, am, Y + 78, u.home, 300, { size: 34, fill: '#fff', weight: 600 }) + span(0, 5).map((i) => box(c, A + 26 + (i % 2) * 146, Y + 136 + Math.floor(i / 2) * 150, 134, 134, '#fff', 12, PAPER, 4) + tree(c, A + 93 + (i % 2) * 146, Y + 252 + Math.floor(i / 2) * 150, 0.68, ['#8FB79B', '#A9C7A4', '#86AE93'][i % 3], '#B99A7C')).join('') + mv(P, `${P}-b 1.6s ease-in-out infinite`, text(c, am, Y + 372, '?', { size: 150, fill: BRICK, anchor: 'middle', font: 'serif' })),
      headA(u.sheet) + tree(c, bm, Y + 420, 2.05, STEM) + btn(bm, Y + 476, iw, TERRA, u.see, '#fff') + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, bm - iw / 2 - 5, Y + 471, iw + 10, 76, { stroke: BRICK, sw: 5, r: 18 }))],
  };
  VE_OPT.forEach((k) => { s += on(k, scr[k][0], ` data-boite="${k}"`) + on(k, scr[k][1], ` data-app="${k}"`); });
  // what happened, on two wooden labels
  s += box(c, 80, 982, 508, 142, CREAM, 14) + box(c, 612, 982, 508, 142, CREAM, 14) + box(c, 80, 982, 14, 142, TERRA, 4) + box(c, 612, 982, 14, 142, STEM, 4);
  VE_OPT.forEach((k) => { s += on(k, [0, 1].map((i) => t.say[k][i].map((l, j) => one(c, [118, 650][i], 1042 + j * 48, l, 456, { size: 38, fill: INK, weight: 500 })).join('')).join(''), ` data-say="${k}"`); });
  return s + foot(c, t, 1182) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. one tank, or three copies ──────────────────────────────────────────
export function source(t, rtl, s0 = SO_DEF) {
  const c = ctx(rtl); const P = 'sas'; const H = 1196; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H); const cx = [256, 600, 944];
  s += box(c, 80, 166, 1040, 786, BOTTLE, 22) + glass(c, 100, 176, 1000, 760, '#1A4738', 6, 6) + box(c, 80, 646, 1040, 18, LOAM);
  // the water: one tank and three pipes, or three small cans
  const tank = (x, y, w, h, str, big) => box(c, x - w / 2, y, w, h, '#1D5B77', 14, SKY, 5) + box(c, x - w / 2 + 8, y + h * 0.36, w - 16, h * 0.64 - 8, '#2F86AE', 10) + mid(c, x, y + h * 0.36 + (big ? 56 : 48), str, w - 20, { size: big ? 40 : 34, fill: '#fff', weight: 700 });
  const pipe = cx.map((x) => [[600, 326], [600, 372], [x, 340], [x, 420]]);
  s += when([{ partage: 1 }], pipe.map((p, i) => bez(c, p, '#1D5B77', 20) + bez(c, p, SKY, 9) + sap(P, c, p, '#fff', 5, 1.4 + i * 0.1)).join('') + tank(600, 196, 440, 134, t.tank, true) + cx.map((x) => mv(P, `${P}-d 1.5s ease-in infinite`, drop(c, x, 424, 0.9))).join(''), ' data-shared="1"');
  s += when([{ partage: 0 }], cx.map((x) => tank(x, 236, 214, 116, t.copy, false) + box(c, x - 8, 352, 16, 26, SKY, 4)).join(''), ' data-shared="0"');
  // three pots
  cx.forEach((x, i) => {
    const late = i ? [{ partage: 0, prix: 1 }, { partage: 0, prix: 0, conseil: 1 }] : []; const well = i ? [{ partage: 1 }, { partage: 0, prix: 0, conseil: 0 }] : [{ partage: 1 }, { partage: 0 }];
    s += when(well, sway(P, c, x, 562, plant(c, x, 566, 148), 4 + i * 0.6), ` data-plant="${i}:1"`) + (late.length ? when(late, plant(c, x, 566, 136, '#A99A5B', '#7E7340', true), ` data-plant="${i}:0"`) : '') + pot(c, x, 554, 1.04);
    // the label on its stick
    s += box(c, x - 158, 684, 316, 244, CREAM, 14) + mid(c, x, 736, t.place[i], 300, { size: 40, font: 'serif', fill: BRICK }) + seg(c, x - 130, 758, x + 130, 758, PAPER, 4);
    ['prix', 'conseil'].forEach((k, j) => {
      const y = 812 + j * 72; const neu = i ? [{ [k]: 1, partage: 1 }] : [{ [k]: 1 }]; const old = i ? [{ [k]: 1, partage: 0 }] : [];
      const line = (st, col, ic) => one(c, x - 150, y, t.item[j], 126, { size: 34, fill: INK, weight: 500 }) + ic + one(c, x + 14, y, st, 138, { size: 33, fill: col, weight: 700 });
      s += when(neu, line(t.neu, '#2F7A2A', tick(c, x - 6, y - 11, 11, '#2F7A2A', 7)), ` data-info="${i}:${k}:new"`) + (old.length ? when(old, line(t.old, '#B0431E', cross(c, x - 6, y - 11, 10, '#B0431E', 7)), ` data-info="${i}:${k}:old"`) : '') + when([{ [k]: 0 }], line(t.same, '#5F7268', circle(c, x - 6, y - 11, 6, { fill: '#5F7268' })), ` data-info="${i}:${k}:same"`);
    });
  });
  // the count
  s += box(c, 80, 974, 1040, 96, CREAM, 14) + one(c, 118, 1036, t.write, 340, { size: 40, font: 'serif', fill: BRICK });
  [0, 1, 2].forEach((n) => [1, PLACES].forEach((m) => { const q = (n === 0 ? [{ prix: 0, conseil: 0 }] : n === 2 ? [{ prix: 1, conseil: 1 }] : [{ prix: 1, conseil: 0 }, { prix: 0, conseil: 1 }]).map((z) => ({ ...z, partage: m === 1 ? 1 : 0 })); s += when(q, num(c, 690, 1042, `${n} × ${m} = ${n * m}`, { size: 60, fill: INK, anchor: 'middle', font: 'serif' }), ` data-writes="${n * m}"`); }));
  if (t.times) s += one(c, 860, 1038, t.times, 220, { size: 38, fill: INK });
  return s + foot(c, t, 1128) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. a hundred cells ────────────────────────────────────────────────────
export function semis(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'sah'; const H = 1010; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); let s = top(c, t, H); const vals = span(SE.min, SE.max, SE.step); const D = 66; const X0 = 104; const Y0 = 190;
  s += box(c, 80, 166, 708, 708, BRICK, 22) + box(c, 92, 178, 684, 684, TERRA, 14);
  const cell = (k) => [X0 + (k % 10) * D, Y0 + Math.floor(k / 10) * D];
  s += span(0, 99).map((k) => { const [x, y] = cell(k); return box(c, x + 3, y + 3, D - 6, D - 6, SOIL, 8); }).join('');
  const seed = (x, y) => `<ellipse cx="${r1(c.X(x + 33))}" cy="${y + 36}" rx="6" ry="9" fill="${PAPER}"/>`;
  const sprout = (x, y) => seg(c, x + 33, y + 54, x + 33, y + 32, LEAF, 5) + leafA(c, x + 33, y + 34, 24, 30, LEAF) + leafA(c, x + 33, y + 34, 24, 150, LEAF);
  const potted = (x, y) => box(c, x + 3, y + 3, D - 6, D - 6, CREAM, 8) + poly(c, [[x + 19, y + 40], [x + 47, y + 40], [x + 43, y + 58], [x + 23, y + 58]], TERRA, TERRA, 3) + leafA(c, x + 33, y + 38, 27, 40, STEM) + leafA(c, x + 33, y + 38, 27, 140, STEM) + leafA(c, x + 33, y + 38, 27, 90, STEM);
  // blocks of five cells move together: seed, sprout, pot
  span(0, 19).forEach((b) => {
    const ks = span(b * 5, b * 5 + 4); const put = (f) => ks.map((k) => f(...cell(k))).join('');
    s += show(vals.filter((r) => b * 5 >= r), put(seed), ` data-cells="seed"`) + show(vals.filter((r) => b * 5 < r && b * 5 >= installs(r)), put(sprout), ` data-cells="back"`) + show(vals.filter((r) => b * 5 < installs(r)), put(potted), ` data-cells="app"`);
  });
  // three counts
  const S = [[LEAF, (r) => r, sprout, 'back'], [CREAM, installs, potted, 'app'], [PAPER, passing, seed, 'pass']];
  S.forEach(([col, f, ic, nm], i) => {
    const y = 166 + i * 240; s += box(c, 812, y, 308, 228, i === 1 ? BOTTLE : DEEP, 18, i === 1 ? LEAF : MOSS, i === 1 ? 5 : 3) + box(c, 1032, y + 26, 66, 66, SOIL, 8) + ic(1032, y + 26) + t.stat[i].map((l, j) => one(c, 834, y + 152 + j * 40, l, 276, { size: 33, fill: CREAM, weight: 500 })).join('');
    vals.forEach((r) => { s += show([r], num(c, 834, y + 102, String(f(r)), { size: 94, fill: col, font: 'serif' }), ` data-${nm}="${f(r)}"`); });
  });
  return s + foot(c, t, 930) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const toggles = (w, opts, def) => ({ type: 'toggles', label: w.label, options: opts.map((value, i) => ({ value, label: w.options[i], on: def[value] })), readout: (v) => w.say(v) });
export const voiesControls = (locale) => choice(words(locale).voies, VO_OPT, VO_DEF);
export const besoinsControls = (locale) => toggles(words(locale).besoins, BE_OPT, BE_DEF);
export const vergerControls = (locale) => choice(words(locale).verger, VE_OPT, VE_DEF);
export const sourceControls = (locale) => toggles(words(locale).source, SO_OPT, SO_DEF);
export function semisControls(locale) {
  const w = words(locale).semis;
  return { type: 'range', label: w.label, min: SE.min, max: SE.max, step: SE.step, default: SE.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
