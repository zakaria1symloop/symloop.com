// Bespoke animated figures for the 2027 post "Logiciel HSE" (safety and environment in the field).
//  coverArt(): the cover; a phone with three large buttons, and the same oil on the floor, seen then checked.
//  mois():     reader-driven range (data-v, 1 to 6): reports rise, open dangers fall; the month's box, the warnings still
//              on the floor and the "days without an accident" sign.
//  actions():  reader-driven toggles (data-t-resp, -date, -preuve, -verif): twenty actions run down a pipe, each open joint
//              leaks into its bucket, what is left reaches the basin.
//  risque():   reader-driven choice (data-choice: rien, panneau, garde, sol): a five by five grid where the marker moves,
//              beside the edge of a mezzanine drawn with each measure.
//  ronde():    the plan of a workshop, a round passing through eight points, the same oil seen twice, the reading times.
//  carte():    reader-driven choice (data-choice: camion, hauteur, poncer): one person and the card of what was handed over.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 29 px.
import { C, ctx, text, rect, circle, open, dots } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, MO, openAt, boardDays, AC, AC_OPT, AC_DEF, AC_COMBOS, acKey, closed,
  RK, RK_OPT, RK_DEF, LIMIT, score, level, RD, lasts, EQ, CARD, TASK, TASK_OPT, TASK_DEF, need, good,
} from './hse-strings.mjs';

export const STRINGS = DRAWN;

const SLATE = '#101917';
const DEEP = '#0A100F';
const EDGE = '#33443F';
const STEEL = '#71857E';
const PALE = '#AFC0BA';
const LIME = '#C6E267';
const SAFETY = '#FF9142';
const RED = '#FF6A55';
const GOLD = '#F2B544';
const PAPER = '#F3EDDC';
const WATER = '#7CC4E8';
const INK = '#141B19';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, dash = '', extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${extra}/>`;
const oval = (c, x, y, rx, ry, fill, stroke = 'none', w = 0) => `<ellipse cx="${r1(c.X(x))}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__hseOver (used by a check script only)
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__hseOver) globalThis.__hseOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 30); return say(c, x, y, str, { size: 30, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 76, t.title, 1040, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 128, t.header, 1040, { size: 31, fill: GOLD }) + one(c, 80, 180, t.lead, 1040, { size: 31, fill: C.fg });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1040, { size: 33, fill: C.fg }) + one(c, 80, y + 48, t.foot, 1040, { size: 30, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-go{transition:none !important}}`;
const panel = (c, x, y, w, h, o = {}) => rect(c, x, y, w, h, { fill: SLATE, stroke: EDGE, sw: 2, r: 12, ...o });
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;

// the warning triangle, centred on x, y; h is its half height
const warn = (c, x, y, h, col, solid = true) => poly(c, [[x, y - h], [x + h * 1.12, y + h * 0.86], [x - h * 1.12, y + h * 0.86]], solid ? col : 'none', col, solid ? h * 0.2 : 3)
  + (solid ? seg(c, x, y - h * 0.3, x, y + h * 0.22, INK, h * 0.24) + circle(c, x, y + h * 0.58, h * 0.13, { fill: INK }) : '');
// a tick keeps its shape in Arabic
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
// a small standing person with a helmet, feet at x, y
const person = (c, x, y, h, body, hat = GOLD) => {
  const k = h / 100;
  return rect(c, x - 13 * k, y - 34 * k, 11 * k, 34 * k, { fill: '#5B6E68', stroke: 'none', r: 4 * k }) + rect(c, x + 2 * k, y - 34 * k, 11 * k, 34 * k, { fill: '#5B6E68', stroke: 'none', r: 4 * k })
    + rect(c, x - 16 * k, y - 72 * k, 32 * k, 42 * k, { fill: body, stroke: 'none', r: 9 * k }) + circle(c, x, y - 82 * k, 10 * k, { fill: PAPER })
    + `<path d="M ${r1(c.X(x) - 13 * k)} ${r1(y - 85 * k)} a ${r1(13 * k)} ${r1(13 * k)} 0 0 1 ${r1(26 * k)} 0 Z" fill="${hat}"/>` + seg(c, x - 15 * k, y - 85 * k, x + 15 * k, y - 85 * k, hat, 4 * k);
};
const crate = (c, x, y, w, h) => rect(c, x, y - h, w, h, { fill: '#8A6A42', stroke: '#C79A5E', sw: 3 }) + seg(c, x + w / 3, y - h, x + w / 3, y, '#C79A5E', 2) + seg(c, x + (2 * w) / 3, y - h, x + (2 * w) / 3, y, '#C79A5E', 2);
const oil = (c, x, y, k = 1, col = '#2A2140') => oval(c, x, y, 46 * k, 15 * k, col, '#8E7BC4', 2) + oval(c, x + 30 * k, y + 9 * k, 24 * k, 9 * k, col, '#8E7BC4', 2) + oval(c, x - 12 * k, y - 4 * k, 14 * k, 4 * k, 'rgba(255,255,255,0.18)');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'hs0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += one(c, 80, 92, t.eyebrow, 700, { fill: GOLD }) + end(c, 1120, 92, 'symloop.com', 300, { fill: C.fg55 });
  t.title.forEach((l, i) => { s += one(c, 80, 232 + i * 104, l, 520, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += one(c, 80, 430 + i * 46, l, 470, { size: 32, fill: C.fg70 }); });
  // the floor, twice: seen, then checked
  const tile = (y, col, label) => { let g = poly(c, [[850, y], [1120, y], [1120, y + 178], [806, y + 178]], SLATE, EDGE, 2); [0.33, 0.66].forEach((q) => { g += seg(c, 850 + 270 * q, y, 806 + 314 * q, y + 178, EDGE, 2); }); return g + seg(c, 828, y + 89, 1120, y + 89, EDGE, 2) + end(c, 1106, y + 38, label, 250, { fill: col, weight: 500 }); };
  s += tile(172, SAFETY, t.seen) + oil(c, 960, 312, 1.35) + warn(c, 962, 262, 30, GOLD);
  s += tile(412, LIME, t.fixed) + circle(c, 962, 516, 40, { fill: tint(LIME, 0.16), stroke: LIME, sw: 4 }) + tick(c, 962, 516, 18, LIME, 7);
  s += trail(c, [[985, 362], [985, 400]], PALE, 4, '2 10');
  // the phone
  const X = 566; const Y = 132; const W0 = 250; const H0 = 486;
  s += rect(c, X, Y, W0, H0, { fill: DEEP, stroke: PAPER, sw: 4, r: 34 }) + mid(c, X + W0 / 2, Y + 62, t.screen, 220, { size: 36, fill: C.fg, weight: 500 });
  t.steps.forEach((l, i) => {
    const y = Y + 92 + i * 124; const col = [GOLD, PAPER, SAFETY][i]; const ix = X + 58; const iy = y + 54;
    s += rect(c, X + 20, y, W0 - 40, 108, { fill: i === 2 ? SAFETY : tint(col, 0.12), stroke: col, sw: 3, r: 18 });
    const ink = i === 2 ? INK : col;
    if (i === 0) s += rect(c, ix - 21, iy - 14, 42, 31, { stroke: ink, sw: 4, r: 6 }) + circle(c, ix, iy + 2, 8, { stroke: ink, sw: 4 }) + seg(c, ix - 8, iy - 19, ix + 8, iy - 19, ink, 5);
    if (i === 1) s += `<path d="M ${r1(c.X(ix))} ${iy + 22} C ${r1(c.X(ix) - 30)} ${iy - 8} ${r1(c.X(ix) - 14)} ${iy - 24} ${r1(c.X(ix))} ${iy - 24} C ${r1(c.X(ix) + 14)} ${iy - 24} ${r1(c.X(ix) + 30)} ${iy - 8} ${r1(c.X(ix))} ${iy + 22} Z" fill="none" stroke="${ink}" stroke-width="4"/>` + circle(c, ix, iy - 6, 5, { fill: ink });
    if (i === 2) s += trail(c, [[ix - 18, iy], [ix + 18, iy]], ink, 6) + trail(c, [[ix + 5, iy - 13], [ix + 18, iy], [ix + 5, iy + 13]], ink, 6);
    s += one(c, X + 98, y + 65, l, 125, { size: 33, fill: i === 2 ? INK : C.fg, weight: 500 });
  });
  const css = `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:.75}}`;
  s += mv(P, `${P}-b 2.8s ease-in-out infinite`, rect(c, X + 14, Y + 92 + 248 - 6, W0 - 28, 120, { stroke: PAPER, sw: 4, r: 22 })) + mv(P, `${P}-b 2.8s ease-in-out 1.4s infinite`, circle(c, 962, 516, 50, { stroke: LIME, sw: 5 }));
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. more reports, fewer open dangers ───────────────────────────────────
export function mois(t, rtl, v0 = MO.def) {
  const c = ctx(rtl); const P = 'hsm'; const H = 1408; const css = [base(P)]; const ms = span(MO.min, MO.max);
  const at = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  // the two lines
  const X = (m) => 190 + (m - 1) * 164; const Y = (n) => 590 - n * 10; const G = MO.got; const O = ms.map(openAt);
  s += panel(c, 80, 206, 1040, 458);
  s += circle(c, 116, 246, 9, { fill: LIME }) + one(c, 138, 256, t.got, 400, { fill: LIME, weight: 500 }) + rect(c, 607, 238, 17, 17, { fill: SAFETY, stroke: 'none' }) + one(c, 640, 256, t.left, 440, { fill: SAFETY, weight: 500 });
  [0, 10, 20].forEach((n) => { s += seg(c, 120, Y(n), 1080, Y(n), EDGE, 2, n ? ' stroke-dasharray="2 9"' : ''); });
  ms.forEach((m) => { s += mid(c, X(m), 636, fig(c, m), 80, { fill: C.fg70 }); });
  s += trail(c, ms.map((m) => [X(m), Y(O[m - 1])]), tint(SAFETY, 0.5), 5) + trail(c, ms.map((m) => [X(m), Y(G[m - 1])]), tint(LIME, 0.5), 5);
  ms.forEach((m) => { s += rect(c, X(m) - 7, Y(O[m - 1]) - 7, 14, 14, { fill: SLATE, stroke: SAFETY, sw: 3 }) + circle(c, X(m), Y(G[m - 1]), 8, { fill: SLATE, stroke: LIME, sw: 3 }); });
  // the box of the month, the warnings still on the floor
  const BY = 686; s += panel(c, 80, BY, 508, 396) + panel(c, 612, BY, 508, 396) + one(c, 106, BY + 50, t.box, 360, { size: 33, fill: C.fg, weight: 500 }) + one(c, 638, BY + 50, t.floor, 360, { size: 33, fill: C.fg, weight: 500 });
  const LW = 6; const slip = (i) => ({ x: 112 + (i % LW) * 76, y: BY + 108 + Math.floor(i / LW) * 68, a: [-5, 3, -2, 5, -4, 2, 4][i % 7] });
  const FW = 7; const spot = (i) => [660 + (i % FW) * 68, BY + 138 + Math.floor(i / FW) * 64];
  for (let i = 0; i < 28; i += 1) { const [x, y] = spot(i); s += warn(c, x, y, 19, EDGE, false); }
  css.push(`@keyframes ${P}-in{0%{opacity:0;transform:translateY(-26px)}100%{opacity:1;transform:translateY(0)}}@keyframes ${P}-bl{0%,100%{opacity:0}50%{opacity:.9}}`);
  // the sign at the entrance, under its number
  s += panel(c, 80, 1104, 1040, 176) + rect(c, 104, 1122, 332, 140, { fill: PAPER, stroke: STEEL, sw: 5, r: 8 }) + [[122, 1140], [418, 1140], [122, 1244], [418, 1244]].map(([x, y]) => circle(c, x, y, 4, { fill: STEEL })).join('') + mid(c, 270, 1246, t.sign, 330, { size: 29, fill: INK, weight: 500 })
    + t.signNote.map((l, i) => one(c, 474, 1184 + i * 48, l, 620, { size: 33, fill: i ? GOLD : C.fg })).join('');
  ms.forEach((m) => {
    const g = G[m - 1]; const o = O[m - 1]; let q = '';
    q += seg(c, X(m), 286, X(m), 594, tint(PAPER, 0.35), 3, ' stroke-dasharray="3 9"');
    q += rect(c, X(m) - 14, Y(o) - 14, 28, 28, { fill: SAFETY, stroke: SLATE, sw: 4 }) + circle(c, X(m), Y(g), 15, { fill: LIME, stroke: SLATE, sw: 4 });
    const over = g > o; q += mid(c, X(m) + 46, Y(o) + (over ? 36 : -14), fig(c, o), 80, { size: 42, font: 'serif', fill: SAFETY }) + mid(c, X(m) + 46, Y(g) + (over ? -14 : 36), fig(c, g), 80, { size: 42, font: 'serif', fill: LIME });
    q += end(c, 562, BY + 58, fig(c, g), 90, { size: 56, font: 'serif', fill: LIME }) + end(c, 1094, BY + 58, fig(c, o), 90, { size: 56, font: 'serif', fill: SAFETY });
    for (let i = 0; i < g; i += 1) { const { x, y, a } = slip(i); q += `<g transform="rotate(${a} ${r1(c.X(x + 30))} ${y + 24})">${rect(c, x, y, 60, 48, { fill: PAPER, stroke: 'none', r: 3 })}${circle(c, x + 30, y + 7, 5, { fill: LIME, stroke: INK, sw: 1.5 })}${seg(c, x + 10, y + 22, x + 50, y + 22, '#8D968F', 4)}${seg(c, x + 10, y + 34, x + 38, y + 34, '#8D968F', 4)}</g>`; }
    for (let i = 0; i < o; i += 1) { const [x, y] = spot(i); q += warn(c, x, y, 19, SAFETY); }
    q += mid(c, 270, 1204, fig(c, boardDays(m)), 240, { size: 88, font: 'serif', fill: INK });
    s += at(m, q, ` data-got="${g}" data-open="${o}"`);
  });
  s += mv(P, `${P}-bl 2.6s ease-in-out infinite`, rect(c, 104, 1122, 332, 140, { stroke: GOLD, sw: 6, r: 8 }));
  return s + foot(c, t, 1332) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. the pipe, its four joints and its leaks ────────────────────────────
export function actions(t, rtl, s0 = AC_DEF) {
  const c = ctx(rtl); const P = 'hsa'; const H = 1420; const css = [base(P)]; const COL = { resp: RED, date: SAFETY, preuve: GOLD, verif: '#E7A6D4' };
  const sel = (o, on) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`);
  const when = (o, on, inner) => { css.push(`div${sel(o, on)}>svg .${P}-${o}${on ? 1 : 0}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${o}${on ? 1 : 0}" opacity="${!!s0[o] === on ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  const A = [180, 462]; const B = [1050, 690]; const y = (x) => A[1] + ((x - A[0]) * (B[1] - A[1])) / (B[0] - A[0]);
  const JX = { resp: 316, date: 506, preuve: 696, verif: 886 }; const FL = 960;
  // tank with the twenty decided actions
  s += rect(c, 80, 214, 200, 168, { fill: tint(WATER, 0.1), stroke: PALE, sw: 5, r: 10 }) + one(c, 304, 256, t.decided, 330, { size: 36, fill: WATER, weight: 500 });
  for (let i = 0; i < AC.total; i += 1) s += circle(c, 112 + (i % 5) * 34, 246 + Math.floor(i / 5) * 34, 12, { fill: WATER });
  // the pipe
  const line = [[180, 382], A, B, [1050, 766]];
  s += trail(c, line, PALE, 50) + trail(c, line, DEEP, 38) + trail(c, line, tint(WATER, 0.5), 22);
  css.push(`@keyframes ${P}-fl{to{stroke-dashoffset:-64}}@keyframes ${P}-dr{0%{opacity:0;transform:translateY(0)}12%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translateY(170px)}}`);
  s += `<g class="${P}-mv" style="animation:${P}-fl 1.7s linear infinite" stroke-dasharray="2 30">${trail(c, line, WATER, 14)}</g>`;
  // floor, basin
  s += seg(c, 80, FL, 1120, FL, STEEL, 5);
  const BX = 978; s += rect(c, BX, 776, 142, 180, { fill: tint(LIME, 0.08), stroke: LIME, sw: 5, r: 8 });
  AC_OPT.forEach((o) => {
    const x = JX[o]; const yy = y(x); const n = AC.leak[o]; const col = COL[o]; const slope = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI * (rtl ? -1 : 1);
    const collar = (k, fill) => `<g transform="rotate(${r1(slope)} ${r1(c.X(x))} ${r1(yy)})">${rect(c, x - 22, yy - 38, 18, 76, { fill, stroke: INK, sw: 2, r: 4 })}${rect(c, x + 4, yy - 38, 18, 76, { fill, stroke: INK, sw: 2, r: 4 })}${k ? [-28, 28].map((d) => rect(c, x - 28, yy + d - 5, 56, 10, { fill: PAPER, stroke: INK, sw: 1.5, r: 3 })).join('') : ''}</g>`;
    s += mid(c, x + 14, yy - 60, t.joint[o], 200, { size: 32, fill: C.fg, weight: 500 });
    // bucket
    const bw = 132; const by = FL - 96; s += poly(c, [[x - bw / 2, by], [x + bw / 2, by], [x + bw / 2 - 14, FL - 3], [x - bw / 2 + 14, FL - 3]], SLATE, STEEL, 4);
    s += when(o, true, collar(true, LIME));
    let leak = collar(false, col) + seg(c, x, yy + 40, x, yy + 62, col, 8);
    for (let i = 0; i < n; i += 1) leak += circle(c, x - 38 + (i % 4) * 25.5, FL - 18 - Math.floor(i / 4) * 27, 11, { fill: col });
    leak += mid(c, x, by - 16, rtl ? iso(`−${n}`) : `−${n}`, 120, { size: 40, font: 'serif', fill: col });
    s += when(o, false, leak);
    [0, 0.7].forEach((d) => { s += when(o, false, mv(P, `${P}-dr 1.5s ease-in ${d}s infinite`, circle(c, x + (d ? 9 : -7), yy + 58, 9, { fill: col }))); });
  });
  // one drawing of the basin and of the total for each of the sixteen states
  const LY = 994; s += panel(c, 80, LY, 1040, 296);
  AC_COMBOS.forEach((m) => {
    const key = acKey(m); const n = closed(m); const on = AC_OPT.every((o) => !!s0[o] === m[o]);
    css.push(`div${AC_OPT.map((o) => sel(o, m[o])).join('')}>svg .${P}-b${key}{opacity:1}`); let g = '';
    for (let i = 0; i < n; i += 1) g += circle(c, BX + 23 + (i % 4) * 32, FL - 24 - Math.floor(i / 4) * 32, 13, { fill: LIME });
    g += one(c, 112, LY + 124, fig(c, n), 200, { size: 130, font: 'serif', fill: LIME });
    s += `<g class="${P}-f ${P}-hid ${P}-b${key}" opacity="${on ? 1 : 0}" data-closed="${n}">${g}</g>`;
  });
  s += one(c, 112, LY + 192, t.done, 340, { size: 32, fill: LIME, weight: 500 }) + one(c, 112, LY + 234, t.on, 330, { fill: C.fg }) + one(c, 112, LY + 274, t.running, 340, { size: 29, fill: C.fg70 }) + seg(c, 466, LY + 28, 466, LY + 268, EDGE, 3);
  AC_OPT.forEach((o, i) => {
    const yy = LY + 62 + i * 62; const col = COL[o];
    s += when(o, true, circle(c, 512, yy - 10, 18, { fill: tint(LIME, 0.18), stroke: LIME, sw: 3 }) + tick(c, 512, yy - 10, 8, LIME, 4) + one(c, 550, yy, t.ok(t.joint[o]), 540, { size: 32, fill: LIME }));
    s += when(o, false, mid(c, 512, yy, fig(c, AC.leak[o]), 60, { size: 42, font: 'serif', fill: col }) + one(c, 550, yy, t.list[o], 550, { size: 32, fill: C.fg }));
  });
  return s + foot(c, t, 1346) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. the risk grid and the edge of the mezzanine ────────────────────────
export function risque(t, rtl, k0 = RK_DEF) {
  const c = ctx(rtl); const P = 'hsr'; const H = 1236; const css = [base(P)]; const sg = rtl ? -1 : 1; const LC = { act: RED, reduce: GOLD, watch: LIME };
  const only = (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
  const S = 94; const X0 = 128; const Y0 = 262; const cx = (p) => X0 + (p - 0.5) * S; const cy = (g) => Y0 + (5.5 - g) * S;
  let s = top(c, t, H) + one(c, 80, 240, t.g, 260, { size: 31, fill: PALE });
  for (let p = 1; p <= 5; p += 1) for (let g = 1; g <= 5; g += 1) { const n = p * g; const col = LC[level(n)]; s += rect(c, cx(p) - S / 2 + 3, cy(g) - S / 2 + 3, S - 6, S - 6, { fill: tint(col, 0.2), stroke: tint(col, 0.55), sw: 2, r: 8 }) + mid(c, cx(p), cy(g) + 11, fig(c, n), 80, { fill: tint(col, 0.95) }); }
  for (let i = 1; i <= 5; i += 1) s += mid(c, 100, cy(i) + 11, fig(c, i), 50, { fill: C.fg70 }) + mid(c, cx(i), Y0 + 5 * S + 38, fig(c, i), 50, { fill: C.fg70 });
  s += mid(c, X0 + 2.5 * S, Y0 + 5 * S + 82, t.p, 400, { size: 31, fill: PALE });
  // where each measure takes the marker
  const from = RK.rien; const move = (k) => [sg * (RK[k].p - from.p) * S, (from.g - RK[k].g) * S];
  RK_OPT.forEach((k) => {
    if (k !== 'rien') s += only(k, trail(c, [[cx(from.p), cy(from.g)], [cx(RK[k].p), cy(RK[k].g)]], PAPER, 5, '2 13') + circle(c, cx(from.p), cy(from.g), 38, { stroke: PAPER, sw: 4 }));
    const [dx, dy] = move(k); css.push(`div[data-choice="${k}"]>svg .${P}-go{transform:translate(${dx}px,${dy}px)}`);
  });
  const [ix, iy] = move(k0);
  css.push(`.${P}-go{transition:transform .9s cubic-bezier(.3,.8,.3,1)}`);
  s += `<g class="${P}-go" transform="translate(${ix} ${iy})">${circle(c, cx(from.p), cy(from.g), 37, { fill: PAPER, stroke: INK, sw: 4 })}</g>`;
  RK_OPT.forEach((k) => { s += only(k, mid(c, cx(RK[k].p), cy(RK[k].g) + 13, fig(c, score(k)), 80, { size: 38, fill: INK, weight: 500 }), ` data-score="${score(k)}"`); });
  // the mezzanine
  const PX = 640; const PY = 212; const PW = 480; const PH = 606; const GR = 760; const SL = 512; const ED = 900;
  s += panel(c, PX, PY, PW, PH) + rect(c, PX + 2, GR, PW - 4, 56, { fill: '#26332F', stroke: 'none' }) + seg(c, PX + 2, GR, PX + PW - 2, GR, PALE, 4);
  s += rect(c, PX + 2, SL, ED - PX, 24, { fill: STEEL, stroke: 'none' }) + rect(c, PX + 60, SL + 24, 16, GR - SL - 24, { fill: '#4A5C56', stroke: 'none' }) + rect(c, ED - 40, SL + 24, 16, GR - SL - 24, { fill: '#4A5C56', stroke: 'none' });
  const edge = (col) => seg(c, ED + 2, SL - 6, ED + 2, SL + 30, col, 8); const drop = (col) => trail(c, [[ED + 34, SL - 10], [ED + 34, GR - 24]], col, 5, '3 14') + trail(c, [[ED + 20, GR - 42], [ED + 34, GR - 22], [ED + 48, GR - 42]], col, 5);
  css.push(`@keyframes ${P}-p{0%,100%{opacity:0}50%{opacity:.9}}`);
  const pulse = (inner) => mv(P, `${P}-p 1.9s ease-in-out infinite`, inner);
  const atEdge = crate(c, ED - 94, SL, 80, 62) + person(c, ED - 138, SL, 176, SAFETY);
  const post = seg(c, ED - 208, SL, ED - 208, SL - 98, PALE, 7) + warn(c, ED - 208, SL - 122, 36, GOLD);
  const rail = [ED - 6, ED - 106, ED - 206].map((x) => seg(c, x, SL, x, SL - 104, LIME, 8)).join('') + seg(c, ED - 252, SL - 102, ED - 6, SL - 102, LIME, 9) + seg(c, ED - 252, SL - 54, ED - 6, SL - 54, LIME, 7);
  const shut = rail + seg(c, ED - 252, SL, ED - 252, SL - 102, LIME, 8);
  const lift = (x) => rect(c, x, GR - 96, 74, 66, { fill: GOLD, stroke: INK, sw: 2, r: 8 }) + rect(c, x + 18, GR - 142, 48, 50, { stroke: GOLD, sw: 6, r: 5 }) + circle(c, x + 18, GR - 18, 17, { fill: INK, stroke: PALE, sw: 5 }) + circle(c, x + 60, GR - 18, 17, { fill: INK, stroke: PALE, sw: 5 }) + seg(c, x - 8, GR - 150, x - 8, GR - 6, PALE, 7) + seg(c, x - 52, GR - 8, x - 8, GR - 8, PALE, 7);
  const scene = {
    rien: edge(RED) + drop(RED) + atEdge + pulse(edge(PAPER) + drop(PAPER)),
    panneau: edge(RED) + drop(RED) + post + atEdge + pulse(edge(PAPER) + drop(PAPER)),
    garde: atEdge + rail + edge(LIME),
    sol: shut + edge(LIME) + crate(c, 700, GR, 80, 62) + person(c, 830, GR, 176, SAFETY) + lift(1006) + pulse(seg(c, 890, GR + 30, 1090, GR + 30, SAFETY, 6, ' stroke-dasharray="16 14"')) + seg(c, 890, GR + 30, 1090, GR + 30, tint(SAFETY, 0.5), 6, ' stroke-dasharray="16 14"'),
  };
  RK_OPT.forEach((k) => { s += only(k, scene[k] + one(c, PX + 26, PY + 52, t.now[k], 430, { size: 36, fill: C.fg, weight: 500 })); });
  // the result, and the four scores side by side
  const RY = 850; s += panel(c, 80, RY, 1040, 256) + seg(c, 640, RY + 26, 640, RY + 230, EDGE, 3);
  RK_OPT.forEach((k) => {
    const col = LC[level(score(k))]; s += only(k, one(c, 108, RY + 92, t.sum(k), 500, { size: 72, font: 'serif', fill: col }) + one(c, 108, RY + 150, t.lv[level(score(k))], 510, { size: 38, fill: col, weight: 500 }));
  });
  s += [['act', `${LIMIT.act}–25`], ['reduce', `${LIMIT.reduce}–${LIMIT.act - 1}`], ['watch', `1–${LIMIT.reduce - 1}`]].map(([l, n], i) => rect(c, 108 + i * 172, RY + 190, 24, 24, { fill: LC[l], stroke: 'none', r: 4 }) + one(c, 144 + i * 172, RY + 212, rtl ? iso(n) : n, 110, { fill: C.fg70 })).join('');
  RK_OPT.forEach((k, i) => {
    const yy = RY + 34 + i * 52; const n = score(k); const col = LC[level(n)];
    s += rect(c, 960, yy, 100, 30, { fill: tint(PALE, 0.08), stroke: 'none', r: 4 }) + rect(c, 960, yy, n * 5, 30, { fill: tint(col, 0.5), stroke: 'none', r: 4 }) + one(c, 672, yy + 26, t.now[k], 280, { fill: C.fg70 }) + end(c, 1100, yy + 26, fig(c, n), 40, { fill: C.fg70 });
    s += only(k, rect(c, 660, yy - 7, 448, 44, { stroke: PAPER, sw: 3, r: 8 }) + rect(c, 960, yy, n * 5, 30, { fill: col, stroke: 'none', r: 4 }));
  });
  return s + foot(c, t, 1160) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. the plan of the workshop and the round ─────────────────────────────
export function ronde(t, rtl) {
  const c = ctx(rtl); const P = 'hsp'; const H = 1430; const sg = rtl ? -1 : 1; const BLUE = '#8FC7E6'; const css = []; const AY = 528;
  const Z = [[80, 206, 260, 260], [340, 206, 300, 260], [640, 206, 240, 260], [880, 206, 240, 260], [840, 590, 280, 260], [520, 590, 320, 260], [80, 590, 440, 260], [80, 466, 1040, 124]];
  const PT = [[210, 420], [490, 420], [760, 420], [1000, 420], [980, 636], [680, 636], [300, 636], [140, AY]];
  let s = top(c, t, H);
  s += rect(c, 80, 206, 1040, 644, { fill: '#0C1B22', stroke: 'none' });
  for (let x = 120; x < 1120; x += 40) s += seg(c, x, 208, x, 848, 'rgba(143,199,230,0.07)', 1); for (let y = 246; y < 850; y += 40) s += seg(c, 82, y, 1118, y, 'rgba(143,199,230,0.07)', 1);
  // walls, with a door on the aisle for every room
  s += rect(c, 80, 206, 1040, 644, { stroke: BLUE, sw: 7 }) + [340, 640, 880].map((x) => seg(c, x, 206, x, 466, BLUE, 5)).join('') + [840, 520].map((x) => seg(c, x, 590, x, 850, BLUE, 5)).join('');
  Z.slice(0, 7).forEach(([x, y, w, h], i) => { const wy = i < 4 ? 466 : 590; const px = PT[i][0]; s += seg(c, x, wy, px - 42, wy, BLUE, 5) + seg(c, px + 42, wy, x + w, wy, BLUE, 5); });
  s += seg(c, 80, 500, 80, 556, '#0C1B22', 9);
  // what stands in each room
  const d = tint(BLUE, 0.55);
  s += rect(c, 108, 290, 116, 64, { stroke: d, sw: 4, r: 4 }) + rect(c, 228, 302, 40, 52, { stroke: d, sw: 4, r: 6 }) + circle(c, 138, 360, 11, { stroke: d, sw: 4 }) + circle(c, 246, 360, 11, { stroke: d, sw: 4 });
  s += [0, 1, 2].map((i) => rect(c, 372 + i * 84, 288, 62, 84, { stroke: d, sw: 4 }) + seg(c, 372 + i * 84, 316, 434 + i * 84, 316, d, 3) + seg(c, 372 + i * 84, 344, 434 + i * 84, 344, d, 3)).join('');
  s += [0, 1, 2].map((i) => circle(c, 694 + i * 62, 332, 26, { stroke: d, sw: 4 }) + circle(c, 694 + i * 62, 332, 8, { fill: d })).join('');
  s += rect(c, 960, 286, 82, 92, { stroke: d, sw: 4, r: 4 }) + trail(c, [[1008, 296], [988, 334], [1012, 334], [994, 368]], GOLD, 5);
  s += rect(c, 1062, 700, 50, 92, { fill: tint(LIME, 0.16), stroke: LIME, sw: 4 }) + trail(c, [[960, 746], [1040, 746]], LIME, 6) + trail(c, [[1020, 728], [1040, 746], [1020, 764]], LIME, 6);
  s += rect(c, 716, 706, 96, 62, { stroke: d, sw: 4, r: 28 }) + circle(c, 744, 738, 13, { stroke: d, sw: 4 }) + seg(c, 734, 768, 734, 784, d, 4) + seg(c, 794, 768, 794, 784, d, 4);
  s += [0, 1].map((i) => rect(c, 120 + i * 190, 706, 150, 76, { stroke: d, sw: 4, r: 4 }) + circle(c, 160 + i * 190, 744, 17, { stroke: d, sw: 4 }) + seg(c, 188 + i * 190, 744, 252 + i * 190, 744, d, 4)).join('');
  s += oil(c, 616, 752, 1.05);
  t.zone.forEach((z, i) => { const [x, y, w] = Z[i]; s += i === 7 ? one(c, 300, AY - 20, z, 170, { fill: BLUE, weight: 500 }) : one(c, x + 20, i < 4 ? y + 46 : 828, z, w - 30, { fill: C.fg, weight: 500 }); });
  // the route: into each room and back to the aisle
  const route = [[96, AY]]; PT.slice(0, 7).forEach(([x, y]) => route.push([x, AY], [x, y], [x, AY])); route.push([140, AY]);
  s += trail(c, route, tint(PAPER, 0.4), 4, '3 13');
  const cum = [0]; for (let i = 1; i < route.length; i += 1) cum.push(cum[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
  const LEN = cum[cum.length - 1]; const pc = (q) => 3 + (q / LEN) * 87; const T = 15;
  const at = PT.map((_, i) => (i < 7 ? pc(cum[2 + i * 3]) : pc(LEN)));
  css.push(`@keyframes ${P}-w{0%{transform:translate(0,0);opacity:0}${route.map(([x, y], i) => `${r1(pc(cum[i]))}%{transform:translate(${r1(sg * (x - route[0][0]))}px,${r1(y - AY)}px);opacity:1}`).join('')}95%{transform:translate(${r1(sg * (140 - route[0][0]))}px,0);opacity:1}100%{transform:translate(${r1(sg * (140 - route[0][0]))}px,0);opacity:0}}`);
  Z.forEach(([x, y, w, h], i) => {
    css.push(`@keyframes ${P}-z${i}{0%,${r1(at[i] - 0.6)}%{opacity:0}${r1(at[i] + 0.8)}%,95%{opacity:1}100%{opacity:0}}`);
    s += mv(P, `${P}-z${i} ${T}s linear infinite`, rect(c, x + 4, y + 4, w - 8, h - 8, { fill: tint(i === 5 ? SAFETY : LIME, 0.13), stroke: 'none' }));
  });
  PT.forEach(([x, y], i) => { const col = i === 5 ? SAFETY : LIME; const [px, py] = i < 4 ? [x + 44, y] : i < 7 ? [x + 44, y] : [x, y]; s += circle(c, px, py, 22, { fill: DEEP, stroke: col, sw: 4 }) + mid(c, px, py + 11, fig(c, i + 1), 44, { fill: col, weight: 500 }); });
  s += warn(c, 580, 704, 30, SAFETY) + warn(c, 650, 704, 30, SAFETY);
  css.push(`@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`);
  s += mv(P, `${P}-b 2s ease-in-out infinite`, oval(c, 616, 754, 74, 32, 'none', SAFETY, 5));
  s += mv(P, `${P}-w ${T}s linear infinite`, circle(c, 96, AY, 20, { fill: GOLD, stroke: INK, sw: 4 }) + circle(c, 96, AY, 9, { fill: PAPER }));
  // when each point was read
  const RY = 874; const RX = 300; const RW = 640; const mx = (m) => RX + (m / 40) * RW;
  s += panel(c, 80, RY, 1040, 424) + one(c, 104, RY + 50, t.when, 990, { size: 32, fill: C.fg, weight: 500 });
  const rows = [[t.mon, RD.a, RY + 116], [t.thu, RD.b, RY + 196]];
  rows.forEach(([l, r, y]) => {
    s += one(c, 104, y + 11, l, 180, { size: 32, fill: C.fg }) + seg(c, RX, y, mx(40), y, EDGE, 4) + end(c, 1096, y + 11, t.min(lasts(r)), 130, { size: 34, fill: LIME, weight: 500 });
    r.forEach((m, i) => { s += i === RD.danger - 1 ? warn(c, mx(m), y - 2, 22, SAFETY) : circle(c, mx(m), y, 13, { fill: LIME, stroke: SLATE, sw: 3 }); });
  });
  const y3 = RY + 276; s += one(c, 104, y3 + 11, t.desk, 190, { size: 32, fill: C.fg }) + seg(c, RX, y3, mx(40), y3, EDGE, 4) + end(c, 1096, y3 + 11, t.min(RD.desk), 130, { size: 34, fill: RED, weight: 500 });
  for (let i = 0; i < RD.points; i += 1) s += circle(c, mx(0) + (i % 2) * 16, y3 - 24 + Math.floor(i / 2) * 16, 8, { fill: RED, stroke: SLATE, sw: 2 });
  s += seg(c, mx(RD.a[5]), rows[0][2] + 24, mx(RD.b[5]), rows[1][2] - 28, SAFETY, 4);
  [0, 10, 20, 30, 40].forEach((m) => { s += mid(c, mx(m), RY + 340, fig(c, m), 70, { fill: C.fg55 }); });
  s += warn(c, 124, RY + 382, 16, SAFETY) + one(c, 154, RY + 394, t.twice, 940, { size: 31, fill: SAFETY });
  return s + foot(c, t, 1354) + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 5. one person and the card of what was handed over ────────────────────
// each item is drawn once in grey, and again in colour when the planned work asks for it
const WEAR = {
  casque: (c, col) => `<path d="M ${r1(c.X(240) - 62)} 316 a 62 66 0 0 1 124 0 Z" fill="${col}"/>` + rect(c, 166, 310, 148, 15, { fill: col, stroke: 'none', r: 7 }) + rect(c, 233, 252, 14, 56, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 5 }),
  lunettes: (c, col) => rect(c, 198, 334, 37, 24, { fill: tint('#FFFFFF', 0.35), stroke: col, sw: 6, r: 8 }) + rect(c, 245, 334, 37, 24, { fill: tint('#FFFFFF', 0.35), stroke: col, sw: 6, r: 8 }) + seg(c, 235, 344, 245, 344, col, 5),
  antibruit: (c, col) => rect(c, 170, 328, 22, 44, { fill: col, stroke: INK, sw: 2, r: 9 }) + rect(c, 288, 328, 22, 44, { fill: col, stroke: INK, sw: 2, r: 9 }),
  masque: (c, col) => `<path d="M ${r1(c.X(240) - 30)} 366 q 30 -12 60 0 l -6 28 q -24 14 -48 0 Z" fill="${col}" stroke="${INK}" stroke-width="2"/>`,
  gilet: (c, col) => poly(c, [[182, 428], [216, 418], [240, 470], [264, 418], [298, 428], [306, 618], [174, 618]], col, INK, 2) + rect(c, 175, 530, 130, 16, { fill: PAPER, stroke: 'none' }) + rect(c, 175, 574, 130, 16, { fill: PAPER, stroke: 'none' }) + seg(c, 240, 470, 240, 618, INK, 3),
  harnais: (c, col) => seg(c, 204, 422, 276, 600, col, 11) + seg(c, 276, 422, 204, 600, col, 11) + seg(c, 178, 604, 302, 604, col, 13) + trail(c, [[184, 612], [192, 672], [230, 640]], col, 9) + trail(c, [[296, 612], [288, 672], [250, 640]], col, 9) + circle(c, 240, 511, 13, { fill: INK, stroke: col, sw: 6 }),
  gants: (c, col) => [[130, 606], [350, 606]].map(([x, y]) => rect(c, x - 21, y - 8, 42, 46, { fill: col, stroke: INK, sw: 2, r: 14 }) + rect(c, x - 19, y - 22, 38, 16, { fill: col, stroke: INK, sw: 2, r: 4 })).join(''),
  chaussures: (c, col) => [[168, 802], [248, 802]].map(([x, y]) => rect(c, x, y, 64, 34, { fill: col, stroke: INK, sw: 2, r: 12 }) + rect(c, x + 8, y - 18, 48, 26, { fill: col, stroke: INK, sw: 2, r: 5 })).join(''),
};
const PIN = { casque: [240, 262], lunettes: [240, 346], antibruit: [299, 350], masque: [240, 384], gilet: [240, 560], gants: [350, 616], harnais: [240, 511], chaussures: [280, 818] };
const LAYER = ['antibruit', 'casque', 'lunettes', 'masque', 'gilet', 'harnais', 'gants', 'chaussures'];
export function carte(t, rtl, k0 = TASK_DEF) {
  const c = ctx(rtl); const P = 'hsc'; const H = 1376; const css = [base(P)]; const ST = { ok: LIME, past: SAFETY, none: RED };
  const only = (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  // the person, on a plain card
  s += panel(c, 80, 210, 320, 740) + oval(c, 240, 842, 118, 14, 'rgba(0,0,0,0.45)');
  const bodyOf = rect(c, 186, 600, 48, 204, { fill: '#34504A', stroke: 'none', r: 8 }) + rect(c, 246, 600, 48, 204, { fill: '#34504A', stroke: 'none', r: 8 }) + rect(c, 174, 412, 132, 210, { fill: '#3F6158', stroke: 'none', r: 24 }) + trail(c, [[190, 436], [146, 520], [131, 596]], '#3F6158', 34) + trail(c, [[290, 436], [334, 520], [349, 596]], '#3F6158', 34) + rect(c, 224, 386, 32, 36, { fill: '#CFA98A', stroke: 'none' }) + circle(c, 240, 346, 56, { fill: '#DDB898' }) + circle(c, 130, 616, 17, { fill: '#DDB898' }) + circle(c, 350, 616, 17, { fill: '#DDB898' });
  s += bodyOf + seg(c, 226, 380, 254, 380, '#8A5F45', 4) + circle(c, 218, 346, 5, { fill: INK }) + circle(c, 262, 346, 5, { fill: INK });
  css.push(`@keyframes ${P}-p{0%,100%{opacity:0}50%{opacity:1}}`);
  TASK_OPT.forEach((k) => {
    let g = '';
    LAYER.forEach((e) => { if (TASK[k].includes(e)) { const st = CARD[e].st; g += st === 'none' ? `<g opacity="0.45">${WEAR[e](c, RED)}</g>` : WEAR[e](c, st === 'past' ? SAFETY : e === 'gilet' ? '#E8F05A' : e === 'casque' ? GOLD : e === 'chaussures' ? '#B98A5A' : e === 'gants' ? '#6FB7D8' : LIME); } });
    TASK[k].filter((e) => CARD[e].st !== 'ok').forEach((e) => { const [x, y] = PIN[e]; g += circle(c, x, y, 52, { stroke: ST[CARD[e].st], sw: 5 }) + mv(P, `${P}-p 1.8s ease-in-out infinite`, circle(c, x, y, 63, { stroke: ST[CARD[e].st], sw: 5 })); });
    s += only(k, g);
  });
  // the card
  const X = 424; const W0 = 696; const RY = 336; const RH = 66;
  s += rect(c, X, 210, W0, 740, { fill: PAPER, stroke: 'none', r: 12 }) + one(c, X + 26, 260, t.who, 640, { size: 34, fill: INK, weight: 500 });
  const CX = [X + 26, X + 252, X + 352, X + 480]; t.col.forEach((l, i) => { s += one(c, CX[i], 312, l, [220, 96, 124, 150][i], { size: 29, fill: '#5A655F' }); });
  TASK_OPT.forEach((k) => { s += only(k, TASK[k].map((e) => { const st = CARD[e].st; return rect(c, X + 10, RY + EQ.indexOf(e) * RH + 3, W0 - 20, RH - 6, { fill: st === 'ok' ? '#DCE8A8' : st === 'past' ? '#FFD3AE' : '#FFC6BC', stroke: 'none', r: 8 }); }).join('')); });
  EQ.forEach((e, i) => {
    const y = RY + i * RH; const v = CARD[e]; const by = y + 43; const n = (x) => (rtl ? iso(x) : x);
    s += seg(c, X + 20, y, X + W0 - 20, y, 'rgba(20,27,25,0.18)', 2) + one(c, CX[0], by, t.eq[e], 222, { size: 31, fill: INK, weight: 500 });
    if (v.st === 'none') s += one(c, CX[1], by, t.never, 330, { fill: '#A32A18', weight: 500 });
    else s += one(c, CX[1], by, v.size ? n(v.size) : '—', 80, { fill: INK }) + one(c, CX[2], by, n(v.given), 110, { fill: INK }) + one(c, CX[3], by, n(v.change), 110, { fill: v.st === 'past' ? '#A34A06' : INK, weight: v.st === 'past' ? 500 : 300 });
    const sx = X + W0 - 48; const sy = y + 33;
    s += v.st === 'ok' ? circle(c, sx, sy, 18, { fill: '#5E7A12' }) + tick(c, sx, sy, 8, PAPER, 5) : circle(c, sx, sy, 18, { fill: v.st === 'past' ? '#C65A0B' : '#B93420' }) + seg(c, sx, sy - 8, sx, sy + 2, PAPER, 5) + circle(c, sx, sy + 9, 3, { fill: PAPER });
  });
  // the signature, drawn once
  const gx = c.X(X + W0 - 186); css.push(`@keyframes ${P}-s{0%{stroke-dashoffset:420}45%,100%{stroke-dashoffset:0}}`);
  s += `<path class="${P}-mv" style="animation:${P}-s 5s ease-in-out infinite" d="M ${r1(gx - 80)} 928 q 16 -44 28 -10 q 6 18 20 -10 q 10 -22 18 6 q 8 20 26 -8 q 14 -18 22 4 q 10 14 40 -8" fill="none" stroke="#22508C" stroke-width="4" stroke-linecap="round" stroke-dasharray="420"/>` + seg(c, X + 20, RY + 8 * RH - 2, X + W0 - 20, RY + 8 * RH - 2, 'rgba(20,27,25,0.18)', 2) + one(c, X + 26, 918, t.signed, 380, { size: 31, fill: INK });
  // the answer
  const AY = 974; s += panel(c, 80, AY, 1040, 246);
  TASK_OPT.forEach((k) => {
    const a = need(k); const b = good(k); const bad = TASK[k].find((e) => CARD[e].st !== 'ok'); const col = bad ? ST[CARD[bad].st] : LIME; let g = '';
    TASK[k].forEach((e, i) => { const st = CARD[e].st; const x = 600 + (i - (a - 1) / 2) * 204; g += mid(c, x, AY + 146, t.eq[e], 200, { fill: st === 'ok' ? C.fg : ST[st] }) + circle(c, x, AY + 70, 34, { fill: tint(ST[st], 0.2), stroke: ST[st], sw: 5 }) + (st === 'ok' ? tick(c, x, AY + 70, 14, LIME, 7) : seg(c, x, AY + 54, x, AY + 74, ST[st], 8) + circle(c, x, AY + 88, 5, { fill: ST[st] })); });
    g += one(c, 108, AY + 212, t.res(k), 500, { size: 34, fill: C.fg, weight: 500 }) + end(c, 1092, AY + 212, t.st[k], 480, { size: 32, fill: col, weight: 500 });
    s += only(k, g, ` data-need="${a}" data-good="${b}"`);
  });
  return s + foot(c, t, 1292) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function moisControls(locale) {
  const w = words(locale).mois;
  return { type: 'range', label: w.label, min: MO.min, max: MO.max, step: 1, default: MO.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function actionsControls(locale) {
  const w = words(locale).actions;
  return { type: 'toggles', label: w.label, options: AC_OPT.map((value, i) => ({ value, label: w.options[i], on: AC_DEF[value] })), readout: (v) => w.say(v) };
}
export function risqueControls(locale) {
  const w = words(locale).risque;
  return { type: 'choice', label: w.label, default: RK_DEF, options: RK_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function carteControls(locale) {
  const w = words(locale).carte;
  return { type: 'choice', label: w.label, default: TASK_DEF, options: TASK_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
