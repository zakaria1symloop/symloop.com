// Bespoke animated figures for the 2027 post "Logiciel RFID" (the reader sees numbers, the software sees sheets).
// One world: a linocut print. Big flat shapes with slightly uneven ink edges, light carved out of them with a gouge (small
// strokes pointed at both ends), a few ridges of ink left behind where the lino was cleared, and the radio wave carved as
// concentric sea waves that travel and light up the pieces they touch. Prussian blue ink, chalk white, pale sea grey, one lemon
// ink for "read", one coral ink for "missing".
//  coverArt():  the cover; a trolley of linen and the waves of an antenna, on the far side of the title.
//  question():  reader-driven choice (data-choice: the question asked): four printed blocks, one of them inked.
//  autour():    reader-driven choice (data-choice: what surrounds the tags): 24 tags in three arcs around an antenna.
//  fenetre():   reader-driven range (data-v, 1 to 15 s): a stream of reads and the passages the software makes of it.
//  sac():       reader-driven choice (data-choice: what came back in the bag): a bag, a hand reader and three lists.
//  vie():       reader-driven toggles (data-t-...: five reading points): a ring around one sheet and seven questions.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 31 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, QU_OPT, QU_DEF, ANSWER, AU_OPT, AU_DEF, TAGS, LOST, NEXTROOM, seen, STREAM, FE, passages, verdict, SA_OPT, SA_DEF, EXPECTED, kindOf, BAG, absent, present, readCount, VI_OPT, VI_DEF, ASK, known,
} from './rfid-linogravure-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#0B2A47'; const PRUSS = '#123C63'; const NIGHT = '#071B2F'; const RIDGE = '#2C5E8A'; const CHALK = '#F4F1E6'; const SEA = '#B7C7CC'; const MIST = '#8FA9B8'; const CORAL = '#F2735F'; const RED = '#B3341F'; const LEMON = '#F6E04B';

const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? '0' : String(v); };
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, weight: 700, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const states = (opts, test) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1]))).filter(test);

// ── the gouge and the ink ─────────────────────────────────────────────────
// a steady little disorder, so that every cut looks made by hand and never moves between two renders
const wob = (a, b, j) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 2 * j; };
const dOf = (c, p) => `M${p.map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join('L')}Z`;
// an inked shape: its edges are cut in short strokes, so the line is a little uneven
const rough = (p, step = 46, j = 2.2) => p.flatMap(([x, y], i) => { const [u, v] = p[(i + 1) % p.length]; const n = Math.max(1, Math.round(Math.hypot(u - x, v - y) / step)); return span(0, n - 1).map((k) => [x + ((u - x) * k) / n + wob(x + k, y, j), y + ((v - y) * k) / n + wob(y, x + k, j)]); });
const block = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const ink = (c, p, fill, extra = '') => `<path d="${dOf(c, p)}" fill="${fill}"${extra}/>`;
const slab = (c, x, y, w, h, fill, j = 2.2, extra = '') => ink(c, rough(block(x, y, w, h), 46, j), fill, extra);
const disc = (x, y, r, n = 26, j = 2) => span(0, n - 1).map((i) => { const a = (i * 2 * Math.PI) / n; return [x + Math.cos(a) * r + wob(i, r, j), y + Math.sin(a) * r + wob(r, i, j)]; });
// one gouge mark, pointed at both ends
const cut = (c, x1, y1, x2, y2, w) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1; const nx = (-(y2 - y1) / L) * w; const ny = ((x2 - x1) / L) * w; const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2; return `M${r1(c.X(x1))} ${r1(y1)}Q${r1(c.X(mx + nx))} ${r1(my + ny)} ${r1(c.X(x2))} ${r1(y2)}Q${r1(c.X(mx - nx))} ${r1(my - ny)} ${r1(c.X(x1))} ${r1(y1)}Z`; };
const cuts = (c, list, fill, extra = '') => (list.length ? `<path d="${list.map((l) => cut(c, ...l)).join('')}" fill="${fill}"${extra}/>` : '');
// rows of gouge marks inside a box: hatching
const hatch = (x, y, w, h, gap = 14, len = 60, th = 3) => { const out = []; for (let b = y + gap / 2; b < y + h; b += gap) { let a = x + Math.abs(wob(b, x, len * 0.4)); while (a < x + w - 12) { const e = Math.min(x + w, a + len * (0.75 + wob(a, b, 0.3))); out.push([a, b + wob(a, b, 1.4), e, b + wob(b, e, 1.4), th]); a = e + 9 + wob(b, a, 4); } } return out; };
const hatchV = (x, y, w, h, gap = 14, len = 60, th = 3) => hatch(y, x, h, w, gap, len, th).map(([a, b, d, e, t]) => [b, a, e, d, t]);
// the ridges of ink that stay on a cleared ground
const chatter = (c, x, y, w, h, n, col, seed = 1, op = 0.5) => cuts(c, span(1, n).map((i) => { const a = x + (wob(i, seed, 0.5) + 0.5) * (w - 70) + 10; const b = y + (wob(seed, i, 0.5) + 0.5) * (h - 20) + 10; const g = wob(i, i + seed, 0.5); const l = 18 + Math.abs(wob(i, 3, 26)); return [a, b, a + Math.cos(g) * l, b + Math.sin(g) * l, 2.4]; }), col, ` opacity="${op}"`);
// one carved wave: thick and thin strokes along an arc; angles in degrees, 0 to the right, 90 up
const wave = (c, cx, cy, r, a0, a1, th, fill, extra = '') => {
  const at = (a, q) => [cx + Math.cos((a * Math.PI) / 180) * q, cy - Math.sin((a * Math.PI) / 180) * q]; const list = []; let a = a0 + Math.abs(wob(r, a0, 3));
  while (a < a1 - 2) { const len = ((150 + wob(a, r, 60)) / r) * 57.3; const e = a1 - a < len * 1.35 ? a1 : a + len; const T = [0, 0.14, 0.3, 0.5, 0.7, 0.86, 1]; const up = T.map((t) => at(a + (e - a) * t, r + Math.sin(Math.PI * t) ** 0.7 * th * 0.62)); const down = T.slice(1, 6).reverse().map((t) => at(a + (e - a) * t, r - Math.sin(Math.PI * t) ** 0.7 * th * 0.38)); list.push(dOf(c, [...up, ...down])); a = e + (9 / r) * 57.3; }
  return `<path d="${list.join('')}" fill="${fill}"${extra}/>`;
};
const roll = (P, i, inner, s = 3.6, gap = 0.4) => `<g class="${P}-mv" style="animation:${P}-w ${s}s ease-in-out ${r1(i * gap - s)}s infinite" opacity=".9">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-w{0%,60%,100%{opacity:.28}22%{opacity:1}}@keyframes ${P}-g{0%,60%,100%{opacity:.72}22%{opacity:1}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`;
const glow = (P, i, inner, s = 3.6, gap = 0.4) => `<g class="${P}-mv" style="animation:${P}-g ${s}s ease-in-out ${r1(i * gap - s)}s infinite">${inner}</g>`;
const drift = (P, inner, s = 5) => `<g class="${P}-mv" style="animation:${P}-u ${s}s ease-in-out infinite">${inner}</g>`;
const tick = (c, x, y, s, col) => { const d = c.rtl ? -1 : 1; return cuts(c, [[x - d * s * 1.05, y - s * 0.1, x - d * s * 0.2, y + s * 0.8, 6], [x - d * s * 0.3, y + s * 0.85, x + d * s * 1.1, y - s * 0.9, 7]], col); };
// a folded piece of linen: 0 sheet, 1 towel, 2 tablecloth
const linen = (c, x, y, w, h, kind, face, line) => slab(c, x, y, w, h, face, 1.8) + cuts(c, kind === 0 ? [[x + 6, y + h * 0.3, x + w - 5, y + h * 0.27, 3], [x + 14, y + h * 0.56, x + w - 8, y + h * 0.58, 3], [x + 6, y + h * 0.82, x + w * 0.7, y + h * 0.8, 3]]
  : kind === 1 ? [[x + w * 0.2, y + 6, x + w * 0.21, y + h - 5, 3.4], [x + w * 0.32, y + 5, x + w * 0.31, y + h - 6, 3.4], ...span(0, 3).map((i) => [x + w * 0.46, y + h * (0.2 + i * 0.2), x + w - 8, y + h * (0.21 + i * 0.2), 1.8])]
    : [[x + w * 0.5, y + 7, x + 8, y + h * 0.5, 2.6], [x + w * 0.5, y + 7, x + w - 8, y + h * 0.5, 2.6], [x + 8, y + h * 0.5, x + w * 0.5, y + h - 6, 2.6], [x + w - 8, y + h * 0.5, x + w * 0.5, y + h - 6, 2.6], [x + w * 0.4, y + h * 0.5, x + w * 0.6, y + h * 0.5, 4]], line);
const hole = (c, x, y, w, h, col = CORAL) => `<path d="${dOf(c, rough(block(x + 3, y + 3, w - 6, h - 6), 60, 1.2))}" fill="${NIGHT}" stroke="${col}" stroke-width="5" stroke-dasharray="13 8"/>`;
// a trolley seen from the side, with its pile of linen
const trolley = (c, x, y, w, h, body = CHALK, line = INK) => { const t = y + h * 0.52; const s = h * 0.13; return span(0, 2).map((i) => slab(c, x + w * (0.12 + i * 0.05), y + h * 0.5 - (i + 1) * (h * 0.15), w * (0.76 - i * 0.1), h * 0.135, body, 1.4)).join('') + slab(c, x + w * 0.04, t, w * 0.92, h * 0.3, body, 1.6) + cuts(c, span(1, 6).map((i) => [x + w * (0.04 + i * 0.131), t + 5, x + w * (0.04 + i * 0.131), t + h * 0.27, 3]), line) + [0.2, 0.8].map((f) => ink(c, disc(x + w * f, y + h - s, s, 14, 1), body) + circle(c, x + w * f, y + h - s, s * 0.35, { fill: line })).join(''); };

const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 130, t.header, 1050, { size: 32, fill: SEA });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 35, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const done = (c, t, y, css, P) => `${foot(c, t, y)}<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'rl0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' '));
  s += rect(c, 0, 0, 1200, H, { fill: INK, stroke: 'none' });
  // the sea on the ground, the antenna on the far edge, the waves, the trolley
  s += ink(c, rough([[790, 588], [1215, 574], [1215, 690], [776, 690]], 50, 4), PRUSS) + cuts(c, hatch(800, 598, 400, 72, 17, 78, 4), RIDGE);
  s += slab(c, 1150, 128, 60, 250, CHALK, 2.4) + cuts(c, hatchV(1160, 138, 44, 230, 15, 70, 3), INK);
  s += span(0, 6).map((i) => roll(P, i, wave(c, 1156, 250, 34 + i * 50, 166, 262, 9, i % 3 === 1 ? LEMON : SEA))).join('');
  const kind = [0, 1, 0, 2, 0]; const lit = [1, 3];
  s += kind.map((k, i) => { const x = 836 + (i % 2) * 10; const y = 262 + i * 40; const g = linen(c, x, y, 232 - (i % 2) * 16, 37, k, lit.includes(i) ? LEMON : CHALK, INK); return lit.includes(i) ? glow(P, i, g) : g; }).join('');
  s += slab(c, 800, 464, 316, 96, CHALK, 2.6) + cuts(c, hatchV(812, 472, 294, 80, 23, 60, 4.5), INK) + slab(c, 784, 452, 348, 18, SEA, 1.8);
  s += [858, 1058].map((x) => ink(c, disc(x, 590, 30, 18, 1.5), CHALK) + circle(c, x, 590, 11, { fill: INK })).join('') + slab(c, 1112, 372, 16, 92, CHALK, 1.4);
  s += one(c, 60, 74, t.eyebrow, 640, { fill: SEA, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: CHALK, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 222 + k * 142, l, 700, { size: t.titleSize, font: 'serif', fill: CHALK }); });
  s += cuts(c, [[60, 422, 300, 418, 9], [312, 419, 372, 420, 7]], LEMON);
  s += one(c, 60, 506, t.subtitle[0], 690, { size: 43, fill: CHALK, weight: 400 }) + one(c, 60, 566, t.subtitle[1], 690, { size: 43, fill: LEMON, weight: 600 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four printed blocks, one of them inked ─────────────────────────────
export function question(t, rtl, k0 = QU_DEF) {
  const c = ctx(rtl); const P = 'rlq'; const H = 1206; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += slab(c, 80, 166, 1040, 96, LEMON, 3);
  QU_OPT.forEach((k) => { s += on(k, mid(c, 600, 229, t.ask[k], 1000, { size: 42, font: 'serif', fill: INK, weight: 600 }), ` data-ask="${k}"`); });
  // the four pictures, drawn once in each pair of inks
  const art = [
    (x, y, a) => cuts(c, [6, 10, 5, 13, 6, 9, 5, 14, 7, 5, 11, 6, 9, 5].reduce((o, w, i) => { const u = o.u + w; o.l.push([x - 130 + u, y - 66 + (i % 5 === 0 ? 0 : 3), x - 130 + u, y + 66 + wob(i, 1, 4), w]); o.u = u + w + 5; return o; }, { u: 0, l: [] }).l, a),
    (x, y, a, z) => [[-70, -70], [22, -70], [-70, 22]].map(([u, v]) => slab(c, x + u, y + v, 48, 48, a, 1.4) + slab(c, x + u + 11, y + v + 11, 26, 26, z, 0.8) + slab(c, x + u + 18, y + v + 18, 12, 12, a, 0.5)).join('') + [[-8, -66], [-8, -38], [-8, -8], [24, -8], [54, -8], [-66, -8], [-38, -8], [24, 24], [52, 30], [36, 52], [8, 50], [60, 56], [-6, 24]].map(([u, v]) => slab(c, x + u, y + v, 15, 15, a, 0.9)).join(''),
    (x, y, a, z) => slab(c, x - 104, y - 74, 84, 148, a, 1.8) + slab(c, x - 94, y - 60, 64, 108, z, 1.2) + cuts(c, [[x - 74, y + 61, x - 50, y + 61, 4]], z) + slab(c, x + 66, y - 34, 56, 68, a, 1.4) + cuts(c, [[x + 78, y - 12, x + 110, y - 12, 4], [x + 78, y + 8, x + 110, y + 8, 4]], z) + span(0, 1).map((i) => roll(P, i, wave(c, x - 18, y, 34 + i * 26, -48, 48, 5, a))).join(''),
    (x, y, a, z) => slab(c, x - 150, y - 74, 30, 148, a, 1.6) + cuts(c, hatchV(x - 146, y - 68, 24, 136, 11, 50, 2.2), z) + span(0, 3).map((i) => roll(P, i, wave(c, x - 120, y, 42 + i * 34, -42, 42, 5.5, a))).join('') + span(0, 3).map((i) => linen(c, x + 34 + (i % 2) * 8, y - 62 + i * 33, 112 - (i % 2) * 12, 30, i % 3, a, z)).join(''),
  ];
  span(0, 3).forEach((i) => {
    const x = 80 + (i % 2) * 530; const y = 288 + Math.floor(i / 2) * 318; const w = 510; const h = 298; const yes = QU_OPT.filter((k) => ANSWER[k] === i); const no = QU_OPT.filter((k) => ANSWER[k] !== i);
    const words = (a, b) => mid(c, x + w / 2, y + 226, t.card[i], 460, { size: 44, font: 'serif', fill: a, weight: 600 }) + mid(c, x + w / 2, y + 272, t.trait[i], 480, { size: 33, fill: b });
    s += on(no, slab(c, x, y, w, h, NIGHT, 3) + chatter(c, x + 14, y + 12, w - 40, 160, 9, RIDGE, i + 2, 0.6) + `<g opacity=".8">${art[i](x + w / 2, y + 96, '#5C7F9A', NIGHT)}</g>` + words('#C3D2DB', '#A3B7C3'), ` data-off="${i}"`);
    s += on(yes, slab(c, x - 4, y - 4, w + 8, h + 8, LEMON, 3) + slab(c, x + 10, y + 10, w - 20, h - 20, CHALK, 2.4) + chatter(c, x + 20, y + 18, w - 60, 150, 10, SEA, i + 5, 0.8) + art[i](x + w / 2, y + 96, INK, CHALK) + words(INK, '#2B4B66'), ` data-card="${i}"`);
  });
  s += slab(c, 80, 932, 1040, 140, CHALK, 3);
  QU_OPT.forEach((k) => { s += on(k, one(c, 116, 991, t.why[k][0], 980, { size: 38, fill: INK, weight: 600 }) + one(c, 116, 1044, t.why[k][1], 980, { size: 36, fill: '#2B4B66' })); });
  return s + done(c, t, 1130, css, P);
}

// ── 2. twenty-four tags around an antenna ─────────────────────────────────
export function autour(t, rtl, k0 = AU_DEF) {
  const c = ctx(rtl); const P = 'rla'; const H = 1330; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  const cx = 600; const cy = 892; const at = (r, a) => [cx + Math.cos((a * Math.PI) / 180) * r, cy - Math.sin((a * Math.PI) / 180) * r];
  s += slab(c, 80, 166, 1040, 766, INK, 3.4) + chatter(c, 90, 180, 180, 140, 7, RIDGE, 7, 0.6) + chatter(c, 920, 180, 180, 140, 7, RIDGE, 9, 0.6);
  const rows = [[6, 238], [8, 352], [10, 466]]; const w = 86; const h = 58;
  // the waves: they stop at the wall, except when the power is too high
  s += span(0, 5).map((i) => roll(P, i, wave(c, cx, cy, 84 + i * 77, 14, 166, 6.5, i % 2 ? MIST : SEA))).join('');
  s += on('fort', span(6, 7).map((i) => roll(P, i, wave(c, cx, cy, 84 + i * 77, 38, 142, 6.5, CORAL))).join(''));
  // the wall and the room behind it
  s += wave(c, cx, cy, 536, 36, 144, 9, CHALK) + mid(c, cx, 214, t.next, 420, { size: 34, fill: SEA });
  span(0, 5).forEach((i) => { const [x, y] = at(598, 132 - i * 16.8); s += on(AU_OPT.filter((k) => k !== 'fort'), linen(c, x - 41, y - 27, 82, 54, i % 3, PRUSS, RIDGE)) + on('fort', slab(c, x - 48, y - 34, 96, 68, CORAL, 1.8) + linen(c, x - 41, y - 27, 82, 54, i % 3, LEMON, INK), ` data-next="${i}"`); });
  // the 24 pieces, each read or missed
  let id = 0;
  rows.forEach(([n, r], q) => span(0, n - 1).forEach((i) => {
    const [x, y] = at(r, 162 - (i * 144) / (n - 1)); const me = id; id += 1; const lost = AU_OPT.filter((k) => LOST[k].includes(me)); const ok = AU_OPT.filter((k) => !lost.includes(k)); const a = x - w / 2; const b = y - h / 2;
    s += on(ok, glow(P, q * 1.5, linen(c, a, b, w, h, me % 3, LEMON, INK)), ` data-tag="${me}"`);
    lost.forEach((k) => {
      const why = { mouille: () => hole(c, a, b, w, h) + ink(c, [[x, y - 20], [x + 11, y + 1], [x + 9, y + 13], [x, y + 19], [x - 9, y + 13], [x - 11, y + 1]], SEA) + cuts(c, [[a + 8, y + 12, a + 26, y + 12, 3], [a + w - 26, y - 8, a + w - 8, y - 8, 3]], SEA), metal: () => hole(c, a, b, w, h) + cuts(c, span(0, 3).map((g) => [a + 16 + g * 18, b - 9, a + 16 + g * 18, b + h + 9, 7]), CHALK), pile: () => slab(c, a + 15, b - 12, w, h, SEA, 1.4) + slab(c, a + 7, b - 5, w, h, MIST, 1.4) + hole(c, a - 2, b + 3, w, h) }[k];
      s += on(k, why(), ` data-lost="${me}"`);
    });
  }));
  s += slab(c, 540, 846, 120, 80, CHALK, 2.4) + cuts(c, hatch(548, 852, 104, 66, 13, 50, 3), INK);
  // three counters, one gesture
  [[80, LEMON, t.read, (k) => seen(k)], [434, CORAL, t.miss, (k) => TAGS - seen(k)], [788, SEA, t.extra, (k) => NEXTROOM[k]]].forEach(([x, col, label, f], j) => {
    s += slab(c, x, 956, 332, 118, col, 2.6) + one(c, x + 146, 1029, label, 176, { size: 38, fill: INK, weight: 600 });
    [...new Set(AU_OPT.map(f))].forEach((v) => { s += on(AU_OPT.filter((k) => f(k) === v), num(c, x + 74, 1043, String(v), { size: 80, fill: INK, anchor: 'middle' }), ` data-n${j}="${v}"`); });
  });
  s += slab(c, 80, 1098, 1040, 92, CHALK, 2.8);
  AU_OPT.forEach((k) => { s += on(k, one(c, 112, 1156, t.fix[k], 980, { size: 37, fill: INK, weight: 600 })); });
  return s + done(c, t, 1254, css, P);
}

// ── 3. a stream of reads and its full stops ───────────────────────────────
export function fenetre(t, rtl, v0 = FE.def) {
  const c = ctx(rtl); const P = 'rlf'; const H = 1258; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); let s = top(c, t, H); const vals = span(FE.min, FE.max, FE.step);
  const u = 14.8; const X = (q) => 124 + q * u;
  s += slab(c, 80, 166, 1040, 420, INK, 3.4) + cuts(c, hatch(92, 408, 1016, 44, 15, 84, 4), RIDGE);
  // the four real trolleys, the reads under them, their seconds
  STREAM.forEach((g, i) => {
    const m = (X(g[0]) + X(g.at(-1))) / 2; s += drift(P, trolley(c, m - 62, 188, 124, 122), 4 + i * 0.6) + num(c, m, 278, String(i + 1), { size: 31, fill: INK, anchor: 'middle' }).replace('<text', `<rect x="${r1(c.X(m) - 15)}" y="253" width="30" height="32" fill="${CHALK}"/><text`);
    g.forEach((q, k) => { s += glow(P, k + i, cuts(c, [[X(q), 322, X(q) + wob(q, 1, 2), 432, 11]], LEMON), 2.4, 0.3).replace('<g ', `<g data-read="${q}" `); });
    s += num(c, m, 500, (rtl ? [...g].reverse() : g).join(' '), { size: 32, fill: LEMON, anchor: 'middle', weight: 600 }).replace('style="', 'style="word-spacing:7px;');
  });
  s += mid(c, 600, 556, t.sec, 960, { size: 33, fill: SEA });
  // the passages counted by the software, for each length of silence
  s += slab(c, 80, 610, 1040, 208, CHALK, 3) + one(c, 112, 664, t.count, 700, { size: 36, fill: INK, weight: 600 }) + chatter(c, 520, 626, 580, 40, 8, SEA, 4, 0.9);
  vals.forEach((v) => { const col = verdict(v) ? CORAL : LEMON; s += show([v], passages(v).map((g) => slab(c, X(g[0]) - 7, 694, X(g.at(-1)) - X(g[0]) + 14, 92, INK, 1.4) + slab(c, X(g[0]) - 2, 700, X(g.at(-1)) - X(g[0]) + 4, 80, col, 1).replace('<path', '<path data-pass="1"')).join(''), ` data-window="${v}"`); });
  // the ruler: the silence we accept, at the scale of the stream
  s += slab(c, 80, 842, 1040, 100, PRUSS, 2.8) + one(c, 112, 904, t.win, 330, { size: 37, fill: CHALK, weight: 600 });
  vals.forEach((v) => { s += show([v], num(c, 520, 906, String(v), { size: 50, fill: LEMON, anchor: 'end' }) + one(c, 536, 906, t.unit, 40, { size: 40, fill: LEMON, weight: 600 }) + slab(c, 610, 880, v * u, 24, LEMON, 1.2) + cuts(c, [[610, 864, 610, 920, 5], [610 + v * u, 864, 610 + v * u, 920, 5]], CHALK), ` data-ruler="${v}"`); });
  // the count and the verdict
  [1, 0, -1].forEach((k, j) => { const L = vals.filter((v) => verdict(v) === k); s += show(L, slab(c, 80, 966, 1040, 160, k ? CORAL : LEMON, 3) + one(c, 262, 1098, t.v[j], 840, { size: 36, fill: INK, weight: 600 }), ` data-verdict="${k}"`); });
  [...new Set(vals.map((v) => passages(v).length))].forEach((n) => { s += show(vals.filter((v) => passages(v).length === n), num(c, 166, 1084, String(n), { size: 104, fill: INK, anchor: 'middle' }), ` data-count="${n}"`); });
  s += one(c, 262, 1036, t.passages, 420, { size: 40, fill: INK, weight: 700 }) + one(c, 1096, 1036, t.real, 400, { size: 35, fill: INK, anchor: 'end' });
  return s + done(c, t, 1184, css, P);
}

// ── 4. the bag that comes back ────────────────────────────────────────────
export function sac(t, rtl, k0 = SA_DEF) {
  const c = ctx(rtl); const P = 'rls'; const H = 1386; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += slab(c, 80, 166, 1040, 670, CHALK, 3.4) + chatter(c, 800, 190, 300, 620, 16, SEA, 3, 0.9) + chatter(c, 90, 180, 200, 90, 6, SEA, 5, 0.9);
  // the bag: a neck tied with a cord, a wide body, folds cut with the gouge
  s += ink(c, rough([[330, 184], [396, 204], [448, 186], [506, 206], [566, 184], [540, 256], [690, 288], [776, 360], [806, 520], [796, 690], [738, 806], [168, 806], [106, 700], [96, 520], [124, 360], [206, 288], [356, 256]], 40, 3.4), INK);
  s += cuts(c, [[352, 262, 548, 258, 9], [360, 278, 540, 274, 5], [372, 196, 392, 250, 4], [420, 200, 430, 250, 4], [470, 200, 462, 250, 4], [520, 200, 504, 250, 4], [150, 380, 122, 560, 5], [136, 590, 144, 720, 5], [752, 372, 784, 540, 5], [776, 580, 764, 712, 5], [240, 296, 178, 340, 4], [656, 296, 722, 340, 4]], CHALK);
  s += span(0, 9).map((i) => { const r = i < 3 ? 54 + i * 44 : 200 + (i - 3) * 92; const a = i < 3 ? 28 : (Math.asin(186 / r) * 180) / Math.PI; return roll(P, i, wave(c, 962, 520, r, 180 - Math.min(28, a), 180 + Math.min(28, a), i < 3 ? 9 : 7, i < 3 ? INK : RIDGE)); }).join('');
  // the hand reader and what its screen says
  s += drift(P, ink(c, rough([[930, 416], [1062, 436], [1066, 588], [934, 606]], 40, 2), INK) + cuts(c, hatchV(944, 432, 108, 158, 17, 60, 3.4), CHALK) + ink(c, rough([[1040, 560], [1084, 552], [1100, 740], [1046, 752]], 40, 2), INK) + cuts(c, [[1060, 600, 1068, 720, 3.6], [1076, 592, 1084, 716, 3.6]], CHALK));
  s += slab(c, 850, 192, 246, 150, LEMON, 2.4) + mid(c, 973, 326, t.read, 220, { size: 36, fill: INK, weight: 600 });
  [...new Set(SA_OPT.map(readCount))].forEach((n) => { s += on(SA_OPT.filter((k) => readCount(k) === n), num(c, 973, 282, String(n), { size: 88, fill: INK, anchor: 'middle' }), ` data-reads="${n}"`); });
  s += num(c, 886, 800, String(EXPECTED), { size: 50, fill: INK, anchor: 'middle' }) + one(c, 926, 798, t.expected, 180, { size: 34, fill: INK, weight: 500 });
  // the pieces
  const w = 88; const h = 74; const pos = (i) => [166 + (i % 6) * 96, 322 + Math.floor(i / 6) * 86];
  span(0, EXPECTED - 1).forEach((i) => {
    const [x, y] = pos(i); const gone = SA_OPT.filter((k) => BAG[k].gone.includes(i)); const mute = SA_OPT.filter((k) => BAG[k].mute.includes(i)); const ok = SA_OPT.filter((k) => !gone.includes(k) && !mute.includes(k));
    s += on(ok, glow(P, 9 - (i % 6), linen(c, x, y, w, h, kindOf(i), LEMON, INK)), ` data-in="${i}"`) + on(gone, hole(c, x, y, w, h), ` data-gone="${i}"`) + on(mute, linen(c, x, y, w, h, kindOf(i), MIST, INK) + cuts(c, [[x + 14, y + 10, x + w - 14, y + h - 10, 8], [x + w - 14, y + 10, x + 14, y + h - 10, 8]], RED), ` data-mute="${i}"`);
  });
  [0, 1].forEach((j) => { const x = 354 + j * 100; const y = 684; s += on(SA_OPT.filter((k) => BAG[k].extra > j), glow(P, 7, slab(c, x, y, 90, 92, SEA, 1.8) + slab(c, x + 8, y + 8, 74, 76, LEMON, 1.4) + ink(c, disc(x + 45, y + 46, 25, 5, 0), INK) + circle(c, x + 45, y + 46, 9, { fill: LEMON })), ` data-alien="${j}"`); });
  // three lists
  const rows = [[LEMON, t.here, present, (k) => t.names(k, 'here')], [CORAL, t.gone, (k) => absent(k).length, (k) => t.names(k, 'gone')], [SEA, t.alien, (k) => BAG[k].extra, (k) => (BAG[k].extra ? t.other : t.none)]];
  rows.forEach(([col, label, f, g], j) => {
    const y = 862 + j * 98; s += slab(c, 80, y, 1040, 84, col, 2.4) + one(c, 196, y + 55, label, 270, { size: 37, fill: INK, weight: 700 });
    [...new Set(SA_OPT.map(f))].forEach((v) => { s += on(SA_OPT.filter((k) => f(k) === v), num(c, 136, y + 62, String(v), { size: 60, fill: INK, anchor: 'middle' }), ` data-l${j}="${v}"`); });
    [...new Set(SA_OPT.map(g))].forEach((v) => { s += on(SA_OPT.filter((k) => g(k) === v), one(c, 1092, y + 54, v, 600, { size: 33, fill: INK, anchor: 'end', weight: 500 })); });
  });
  s += slab(c, 80, 1162, 1040, 92, CHALK, 2.8);
  SA_OPT.forEach((k) => { s += on(k, one(c, 116, 1221, t.say[k], 980, { size: 40, font: 'serif', fill: INK, weight: 600 }), ` data-say="${k}"`); });
  return s + done(c, t, 1310, css, P);
}

// ── 5. a ring of reading points around one sheet ──────────────────────────
export function vie(t, rtl, s0 = VI_DEF) {
  const c = ctx(rtl); const P = 'rlv'; const H = 1526; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const cx = 600; const cy = 518; const R = 226; const A = [90, 18, -54, -126, -198]; const at = (a, r = R) => [cx + Math.cos((a * Math.PI) / 180) * r, cy - Math.sin((a * Math.PI) / 180) * r];
  s += slab(c, 80, 166, 1040, 644, INK, 3.4) + chatter(c, 96, 180, 300, 110, 7, RIDGE, 2, 0.7) + chatter(c, 800, 180, 300, 110, 7, RIDGE, 6, 0.7);
  // the road between two points: written when both ends are read, broken when one is not
  VI_OPT.forEach((k, i) => {
    const n = VI_OPT[(i + 1) % 5]; const hi = A[i] - 18; const lo = A[i] - 54; const yes = [{ [k]: 1, [n]: 1 }]; const no = [{ [k]: 0 }, { [n]: 0 }];
    s += when(yes, roll(P, i, wave(c, cx, cy, R, lo, hi, 9, LEMON), 3, 0.5) + wave(c, cx, cy, R - 22, lo + 2, hi - 2, 4, MIST), ` data-road="${i}"`) + when(no, cuts(c, span(0, 4).map((q) => { const a = lo + ((hi - lo) * (q + 0.2)) / 5; return [...at(a), ...at(a + 5), 6]; }), CORAL), ` data-gap="${i}"`);
  });
  s += drift(P, linen(c, cx - 104, cy - 66, 208, 118, 0, CHALK, INK), 5) + num(c, cx, cy + 100, 'D-0417', { size: 38, fill: CHALK, anchor: 'middle' });
  const art = [
    (x, y, k, z) => slab(c, x - 26, y - 34, 52, 66, k, 1.2) + slab(c, x - 16, y - 24, 32, 56, z, 0.8) + cuts(c, [[x - 10, y + 2, x + 24, y + 2, 5], [x + 10, y - 9, x + 25, y + 2, 4], [x + 10, y + 13, x + 25, y + 2, 4]], k),
    (x, y, k, z) => slab(c, x - 24, y - 34, 48, 68, k, 1.2) + [[-14, -24], [4, -24], [-14, -4], [4, -4]].map(([u, v]) => slab(c, x + u, y + v, 11, 12, z, 0.4)).join('') + slab(c, x - 7, y + 16, 14, 18, z, 0.4),
    (x, y, k, z) => ink(c, [[x - 12, y - 32], [x + 12, y - 32], [x + 8, y - 18], [x + 28, y + 2], [x + 24, y + 32], [x - 24, y + 32], [x - 28, y + 2], [x - 8, y - 18]], k) + cuts(c, [[x - 12, y - 18, x + 12, y - 18, 4], [x - 14, y + 2, x - 12, y + 26, 3], [x + 12, y, x + 12, y + 26, 3]], z),
    (x, y, k, z) => slab(c, x - 32, y - 32, 64, 64, k, 1.2) + ink(c, disc(x, y + 3, 21, 18, 0.6), z) + cuts(c, [[x - 15, y + 4, x + 15, y + 3, 6], [x - 26, y - 25, x - 8, y - 25, 3]], k),
    (x, y, k, z) => cuts(c, [[x - 28, y + 28, x + 24, y - 26, 5]], k) + ink(c, disc(x + 23, y - 23, 8, 10, 0.4), k) + circle(c, x + 23, y - 23, 3.4, { fill: z }) + cuts(c, [[x + 22, y - 14, x + 8, y + 20, 3.4], [x + 8, y + 20, x + 32, y + 28, 3.4]], k),
  ];
  VI_OPT.forEach((k, i) => {
    const [x, y] = at(A[i]); const put = (a, w0) => (i === 0 ? mid(c, x, y - 80, t.point[0].join(' '), 400, { size: 35, fill: a, weight: w0 }) : t.point[i].map((l, q) => one(c, i < 3 ? x + 80 : x - 80, y - 4 + q * 40, l, i < 3 ? 1110 - x - 80 : x - 170, { size: 35, fill: a, weight: w0, anchor: i < 3 ? 'start' : 'end' })).join(''));
    s += when([{ [k]: 0 }], `<path d="${dOf(c, disc(x, y, 58, 26, 1.4))}" fill="${NIGHT}" stroke="${MIST}" stroke-width="4" stroke-dasharray="12 9"/>` + art[i](x, y, '#6E8DA3', NIGHT) + put('#A9BECB', 400), ` data-point="${k}:0"`);
    s += when([{ [k]: 1 }], ink(c, disc(x, y, 64, 26, 1.8), LEMON) + art[i](x, y, INK, LEMON) + put(CHALK, 700), ` data-point="${k}:1"`);
  });
  // seven questions
  s += slab(c, 80, 834, 1040, 448, CHALK, 3);
  ASK.forEach((f, i) => {
    const y = 886 + i * 60; const yes = states(VI_OPT, (q) => f(q)); const no = states(VI_OPT, (q) => !f(q));
    s += when(yes, slab(c, 104, y - 34, 44, 44, LEMON, 1.2) + tick(c, 126, y - 12, 14, INK) + one(c, 172, y, t.ask[i], 700, { size: 37, fill: INK, weight: 600 }) + one(c, 1090, y, t.yes, 170, { size: 34, fill: INK, anchor: 'end', weight: 600 }), ` data-ask="${i}:1"`);
    s += when(no, `<path d="${dOf(c, rough(block(106, y - 32, 40, 40), 40, 1))}" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="9 6"/>` + one(c, 172, y, t.ask[i], 700, { size: 37, fill: '#4A6377' }) + one(c, 1090, y, t.no, 170, { size: 34, fill: RED, anchor: 'end', weight: 600 }), ` data-ask="${i}:0"`);
    if (i < 6) s += cuts(c, [[172, y + 20, 1090, y + 19, 1.6]], SEA);
  });
  s += slab(c, 80, 1304, 1040, 98, LEMON, 2.8);
  span(0, 7).forEach((n) => { const list = states(VI_OPT, (q) => known(q) === n); if (list.length) s += when(list, num(c, 150, 1378, String(n), { size: 78, fill: INK, anchor: 'middle' }), ` data-count="${n}"`); });
  s += one(c, 218, 1366, t.count, 860, { size: 40, fill: INK, weight: 600 });
  return s + done(c, t, 1454, css, P);
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
export const questionControls = (locale) => choice(words(locale).question, QU_OPT, QU_DEF);
export const autourControls = (locale) => choice(words(locale).autour, AU_OPT, AU_DEF);
export const sacControls = (locale) => choice(words(locale).sac, SA_OPT, SA_DEF);
export function vieControls(locale) {
  const w = words(locale).vie;
  return { type: 'toggles', label: w.label, options: VI_OPT.map((value, i) => ({ value, label: w.options[i], on: VI_DEF[value] })), readout: (v) => w.say(v) };
}
export function fenetreControls(locale) {
  const w = words(locale).fenetre;
  return { type: 'range', label: w.label, min: FE.min, max: FE.max, step: FE.step, default: FE.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
