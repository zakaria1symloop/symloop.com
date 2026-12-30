// Bespoke animated figures for the 2027 post "Application de réalité augmentée" (will it fit?).
// One world: a furniture catalogue printed in the 1960s. Flat screen-print inks, colour fields, register marks, tapered legs.
// The idea that carries the subject: what is REAL in the room is solid ink; what is VIRTUAL is a second layer, mint, with halftone
// dots and a mesh outline. Well placed, the plates register; lost, they drift apart.
//  coverArt():   the cover; a virtual sofa under a real lamp, on the far side of the title.
//  mur():        reader-driven range (data-v, 160 to 280 cm): a room in elevation, a tape measure, a door seen twice.
//  doute():      reader-driven choice (data-choice: the doubt): a double page of the catalogue, plate and text.
//  sol():        reader-driven choice (data-choice: the floor): the room from above, anchor points, one table that holds or drifts.
//  tissus():     reader-driven range (data-v, 1 to 24): an exploded sofa, a swatch book, one dot of ink per file.
//  acheteurs():  reader-driven toggles (data-t-...: what is ready): a phone in a hand, four phones of four buyers.
// A state never relies on colour alone: each one has a sign or a word. Coordinates are logical and mirrored for Arabic; numbers are
// drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 32 px.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, MU, WALL, DOOR, DEPTH, HIGH, LOW, wall, through, DO_OPT, DO_DEF, TOOL, needAR, SO_OPT, SO_DEF, floor, TI, PIECES, files, AC_OPT, AC_DEF, BUYERS, view, decides, tally,
} from './ra-catalogue-strings.mjs';

export const STRINGS = DRAWN;

const PAPER = '#FBF1D9'; const CARD = '#FFFAEC'; const MUST = '#EDAE2C'; const MUSTD = '#C98A12'; const CORAL = '#E9543F'; const CORALD = '#B93426'; const PET = '#12606E'; const PETD = '#0B424E'; const PETL = '#4C97A0'; const INK = '#33201A'; const SOFT = '#6A4A3C'; const MINT = '#86DDC3'; const MINTD = '#1F8F7A'; const MINTL = '#C9F1E3'; const PINK = '#F6B9A6';

const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? '0' : String(v); };
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 33, o.weight || 400); return say(c, x, y, str, { size: 33, weight: 400, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, weight: 700, fill: INK, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { if (!conds.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── ink ───────────────────────────────────────────────────────────────────
const MUL = ' style="mix-blend-mode:multiply"';
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
const poly = (c, p, fill, extra = '') => `<path d="M${p.map((a) => pt(c, a)).join('L')}Z" fill="${fill}"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const rim = (c, x, y, w, h, col, sw = 3, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="none" stroke="${col}" stroke-width="${sw}"${extra}/>`;
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const ring = (c, x, y, r, col, sw = 3, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="none" stroke="${col}" stroke-width="${sw}"${extra}/>`;
const oval = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
const line = (c, pts, col, w = 4, extra = '') => `<path d="M${pts.map((a) => pt(c, a)).join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const curve = (c, a, q, b, col, w = 4, extra = '') => `<path d="M${pt(c, a)}Q${pt(c, q)} ${pt(c, b)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const plus = (c, x, y, s, col, w = 6) => many(c, [[[x - s, y], [x + s, y]], [[x, y - s], [x, y + s]]], col, w);
const mark = (c, x, y, ok, s = 26) => disc(c, x, y, s, ok ? MINTD : CORALD) + (ok ? tick(c, x, y, s * 0.46, CARD, 6) : cross(c, x, y, s * 0.36, CARD, 6));
// halftone screens, turned like the plates of a printer
const screen = (id, col, step, r, turn) => `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse" patternTransform="rotate(${turn})"><circle cx="${step / 2}" cy="${step / 2}" r="${r}" fill="${col}"/></pattern>`;
const defs = (P) => `<defs>${screen(`${P}-m`, MINTD, 11, 3.1, 30)}${screen(`${P}-c`, CORALD, 12, 3.4, 15)}${screen(`${P}-y`, MUSTD, 12, 3.4, 60)}${screen(`${P}-p`, PETD, 12, 3.4, 45)}${screen(`${P}-b`, INK, 13, 2.6, 20)}${screen(`${P}-w`, CARD, 14, 3, 35)}</defs>`;
const KEYS = (P) => `@keyframes ${P}-dr{0%,100%{transform:translate(0,0)}50%{transform:translate(9px,-7px)}}@keyframes ${P}-lost{0%,100%{transform:translate(-14px,8px)}50%{transform:translate(26px,-18px)}}@keyframes ${P}-sw{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}@keyframes ${P}-pl{0%,100%{opacity:.5}50%{opacity:1}}@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes ${P}-in{0%{transform:translate(-22px,14px)}60%,100%{transform:translate(0,0)}}`;
const mv = (P, anim, inner, style = '', extra = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}"${extra}>${inner}</g>`;
// the sheet of paper with its register marks and its band of inks
const reg = (c, x, y) => ring(c, x, y, 9, INK, 2) + many(c, [[[x - 15, y], [x + 15, y]], [[x, y - 15], [x, y + 15]]], INK, 2);
const sheet = (c, t, H, P, band, ink = PAPER, soft = PAPER) => open(H, t.title, t.alt) + defs(P) + box(c, 24, 20, 1152, H - 40, PAPER, 4) + box(c, 24, 20, 1152, 156, band, 4) + box(c, 24, 100, 1152, 76, band) + one(c, 70, 92, t.title, 1060, { size: 50, weight: 700, fill: ink }) + one(c, 70, 146, t.header, 1060, { size: 33, fill: soft });
const foot = (c, H, note) => one(c, 70, H - 52, note, 950, { size: 32, fill: SOFT }) + [MUST, CORAL, PET, MINT].map((k, i) => disc(c, 1012 + i * 26, H - 62, 16, k, MUL)).join('') + reg(c, 1138, H - 62);
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── furniture ─────────────────────────────────────────────────────────────
// a sofa seen from the front: x of its first side, y of the floor, width in cm, s = px per cm. Legs 8 cm, total height 80 cm.
const sofaParts = (x, y, w, s) => {
  const X = (cm) => x + cm * s; const Y = (cm) => y - cm * s; const a = 15; const n = w < 200 ? 2 : 3; const cw = (w - 2 * a) / n;
  return { X, Y, a, n, cw, W: w * s, legs: [[10, 5], [w - 10, w - 5]].map(([p, q]) => [[X(p) - 5 * s / 2, Y(9)], [X(p) + 5 * s / 2, Y(9)], [X(q) + 1.2 * s, Y(0)], [X(q) - 1.2 * s, Y(0)]]) };
};
const sofaFill = (c, x, y, w, s, col, dark) => { const q = sofaParts(x, y, w, s); return q.legs.map((p) => poly(c, p, dark)).join('') + box(c, q.X(4), q.Y(80), (w - 8) * s, 44 * s, col, 5 * s) + box(c, q.X(0), q.Y(60), q.a * s, 52 * s, col, 6 * s) + box(c, q.X(w - q.a), q.Y(60), q.a * s, 52 * s, col, 6 * s) + box(c, q.X(6), q.Y(42), (w - 12) * s, 34 * s, col, 2 * s); };
const sofaLine = (c, x, y, w, s, col, sw = 3) => { const q = sofaParts(x, y, w, s); return rim(c, q.X(0), q.Y(60), q.a * s, 52 * s, col, sw, 6 * s) + rim(c, q.X(w - q.a), q.Y(60), q.a * s, 52 * s, col, sw, 6 * s) + many(c, [[[q.X(q.a), q.Y(24)], [q.X(w - q.a), q.Y(24)]], [[q.X(q.a), q.Y(42)], [q.X(w - q.a), q.Y(42)]], [[q.X(q.a), q.Y(8)], [q.X(w - q.a), q.Y(8)]], ...span(1, q.n - 1).map((i) => [[q.X(q.a + i * q.cw), q.Y(24)], [q.X(q.a + i * q.cw), q.Y(78)]])], col, sw); };
// the mesh: what the phone really holds, triangles
const sofaMesh = (c, x, y, w, s, col, sw = 2) => { const q = sofaParts(x, y, w, s); const n = q.n * 2; const cw = (w - 2 * q.a) / n; const seg = []; span(0, n - 1).forEach((i) => { const a = q.a + i * cw; const up = i % 2 ? [[a, 42], [a + cw, 79]] : [[a, 79], [a + cw, 42]]; const lo = i % 2 ? [[a, 24], [a + cw, 42]] : [[a, 42], [a + cw, 24]]; [up, lo].forEach((p) => seg.push(p.map(([k, h]) => [q.X(k), q.Y(h)]))); }); seg.push([[q.X(q.a), q.Y(79)], [q.X(w - q.a), q.Y(79)]]); return many(c, seg, col, sw, ' opacity=".75"'); };
// the virtual sofa: flat mint, dots, mesh. off = how far the plates are apart
const ghostSofa = (c, P, x, y, w, s, off = 0) => { const d = off; return sofaFill(c, x - d, y + d * 0.5, w, s, MINT, MINTD) + sofaFill(c, x + d, y - d * 0.6, w, s, `url(#${P}-m)`, MINTD) + sofaMesh(c, x, y, w, s, PETD, 2) + sofaLine(c, x, y, w, s, PETD, 3); };
const lamp = (c, x, y0, y, s, col) => line(c, [[x, y0], [x, y]], INK, 4) + `<path d="M${pt(c, [x - 12 * s, y])}L${pt(c, [x + 12 * s, y])}Q${pt(c, [x + 26 * s, y + 38 * s])} ${pt(c, [x + 74 * s, y + 58 * s])}L${pt(c, [x - 74 * s, y + 58 * s])}Q${pt(c, [x - 26 * s, y + 38 * s])} ${pt(c, [x - 12 * s, y])}Z" fill="${col}"/>` + oval(c, x, y + 60 * s, 26 * s, 11 * s, CARD);
const plant = (c, x, y, s) => poly(c, [[x - 30 * s, y - 58 * s], [x + 30 * s, y - 58 * s], [x + 20 * s, y], [x - 20 * s, y]], CORAL) + [[-52, -176, -12], [-26, -226, -4], [10, -238, 4], [44, -190, 10], [62, -130, 16]].map(([a, b, d]) => `<path d="M${pt(c, [x + d * s, y - 58 * s])}Q${pt(c, [x + (a - 26) * s, y + (b + 70) * s])} ${pt(c, [x + a * s, y + b * s])}Q${pt(c, [x + (a + 26) * s, y + (b + 84) * s])} ${pt(c, [x + d * s, y - 58 * s])}Z" fill="${PET}"${MUL}/>`).join('');
const chair = (c, x, y, s, col, legs = INK) => many(c, [[[x - 46 * s, y - 34 * s], [x - 58 * s, y]], [[x + 46 * s, y - 34 * s], [x + 60 * s, y]]], legs, 7 * s) + `<path d="M${pt(c, [x - 66 * s, y - 150 * s])}Q${pt(c, [x, y - 178 * s])} ${pt(c, [x + 66 * s, y - 150 * s])}L${pt(c, [x + 56 * s, y - 70 * s])}L${pt(c, [x - 56 * s, y - 70 * s])}Z" fill="${col}"/>` + box(c, x - 74 * s, y - 82 * s, 148 * s, 46 * s, col, 16 * s) + many(c, [[[x - 56 * s, y - 72 * s], [x + 56 * s, y - 72 * s]]], INK, 3) + disc(c, x, y - 118 * s, 6 * s, INK);
const sideboard = (c, x, y, w, h, col) => many(c, [[[x + 26, y - 40], [x + 14, y]], [[x + w - 26, y - 40], [x + w - 14, y]]], INK, 8) + box(c, x, y - 40 - h, w, h, col, 3) + many(c, [1, 2].map((i) => [[x + (w * i) / 3, y - 40 - h + 8], [x + (w * i) / 3, y - 48]]), INK, 3) + [0, 1, 2].map((i) => disc(c, x + (w * (i + 0.5)) / 3, y - 40 - h / 2, 6, INK)).join('');
const picture = (c, x, y, w, h) => box(c, x, y, w, h, CARD) + `<path d="M${pt(c, [x + 14, y + h - 14])}Q${pt(c, [x + w * 0.42, y + h * 0.1])} ${pt(c, [x + w * 0.72, y + h - 14])}Z" fill="${CORAL}"/>` + disc(c, x + w * 0.66, y + h * 0.45, h * 0.24, PETL, MUL) + rim(c, x, y, w, h, INK, 4);
// a strip of tape measure with a mark every ten centimetres
const tape = (c, x, y, w, cm, h = 34) => box(c, x, y, w, h, CARD) + rim(c, x, y, w, h, INK, 3) + many(c, span(1, Math.floor(cm / 10) - (cm % 10 ? 0 : 1)).map((i) => [[x + (w * i * 10) / cm, y + 2], [x + (w * i * 10) / cm, y + (i % 5 ? h * 0.36 : h * 0.62)]]), INK, 2.5) + box(c, x + w - 8, y - 8, 8, h + 16, CORALD);
const reach = (c, a, b, y, col) => line(c, [[a, y], [b, y]], col, 4) + many(c, [[[a, y - 12], [a, y + 12]], [[b, y - 12], [b, y + 12]]], col, 4);
const clip = (c, id, x, y, w, h, inner) => `<clipPath id="${id}"><rect x="${r1(c.RX(x, w))}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ra0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P);
  s += box(c, 0, 0, 1200, H, PET) + box(c, 770, 0, 430, H, MUST) + box(c, 770, 540, 430, 130, CORAL) + box(c, 770, 540, 430, 130, `url(#${P}-c)`, 0, ' opacity=".55"');
  s += disc(c, 1000, 250, 150, PINK, MUL) + lamp(c, 1000, 0, 96, 1.35, CORAL);
  s += clip(c, `${P}-k`, 770, 0, 430, H, plant(c, 1136, 560, 1.15) + mv(P, 'dr 6s ease-in-out infinite', sofaFill(c, 806, 596, 190, 1.9, MINT, MINTD), '', '') + sofaFill(c, 814, 590, 190, 1.9, `url(#${P}-m)`, MINTD) + sofaMesh(c, 810, 594, 190, 1.9, PETD, 2.5) + sofaLine(c, 810, 594, 190, 1.9, PETD, 4) + tape(c, 810, 616, 361, 190, 30));
  s += one(c, 60, 78, t.eyebrow, 660, { size: 33, fill: MINT, weight: 600 }) + one(c, 60, 626, 'symloop.com', 300, { size: 33, fill: MINT, weight: 500 });
  t.title.forEach((l, k) => { s += one(c, 56, 232 + k * 134, l, 700, { size: t.titleSize, fill: PAPER, weight: 700 }); });
  s += box(c, 60, 408, 190, 14, CORAL) + box(c, 262, 408, 60, 14, MUST);
  s += one(c, 60, 496, t.subtitle[0], 690, { size: 46, fill: PAPER, weight: 600 }) + one(c, 60, 556, t.subtitle[1], 690, { size: 40, fill: MINTL, weight: 400 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the room in elevation ──────────────────────────────────────────────
export function mur(t, rtl, v0 = MU.def) {
  const c = ctx(rtl); const P = 'ram'; const H = 1650; const css = [base(P)]; const VS = span(MU.min, MU.max, MU.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, PET, PAPER, MINTL);
  const S = 2.72; const x0 = 112; const fy = 796; const xw = x0 + WALL * S; const dx = xw + 12; const dw = DOOR.w * S;
  s += box(c, 24, 176, 1152, 620, MUST) + box(c, 24, 176, x0 - 24, 620, CORAL) + box(c, 24, 176, x0 - 24, 620, `url(#${P}-c)`, 0, ' opacity=".5"') + box(c, 24, fy, 1152, 124, PETD);
  // the real things: solid ink
  s += disc(c, 470, 330, 118, PINK, MUL) + lamp(c, 470, 176, 250, 1.2, CORAL) + picture(c, 176, 300, 176, 132) + picture(c, 596, 286, 126, 160);
  s += box(c, xw, fy - DOOR.h * S - 14, dw + 24, DOOR.h * S + 14, INK) + box(c, dx, fy - DOOR.h * S, dw, DOOR.h * S, CORAL) + rim(c, dx + 24, fy - DOOR.h * S + 34, dw - 48, 190, CORALD, 5) + rim(c, dx + 24, fy - 270, dw - 48, 230, CORALD, 5) + disc(c, dx + 26, fy - 290, 10, MUST) + plant(c, 1086, fy + 4, 0.92);
  // the wall measured by the tape
  s += tape(c, x0, 506, WALL * S, WALL, 36) + box(c, x0 + 236, 452, 186, 48, CARD) + num(c, x0 + 326, 488, WALL, { size: 38, anchor: 'end' }) + one(c, x0 + 340, 488, t.cm, 90, { size: 34 });
  // the virtual sofa, one plate per width
  VS.forEach((v) => {
    const q = wall(v); const x = x0 + q.side * S; const bad = q.st === 'no'; const body = ghostSofa(c, P, x, fy + 6, v, S, bad ? 10 : 0);
    s += on([v], (bad ? mv(P, 'dr 3.2s ease-in-out infinite', body) : body) + reach(c, x, x + v * S, fy + 34, MINT) + (bad ? box(c, xw, fy - 80 * S, q.over * S, 80 * S, CORALD, 0, ' opacity=".55"') + line(c, [[xw, fy - 96 * S], [xw, fy + 20]], CARD, 5, ' stroke-dasharray="4 12"') : '')
      + num(c, x0 + (WALL * S) / 2 - 8, fy + 92, v, { size: 52, fill: MINT, anchor: 'end' }) + one(c, x0 + (WALL * S) / 2 + 12, fy + 90, t.cm, 90, { size: 38, fill: MINT }), ` data-w="${v}"`);
  });
  // what the numbers say
  const y1 = 942; s += box(c, 70, y1, 1060, 138, CARD) + rim(c, 70, y1, 1060, 138, INK, 3);
  s += ['ok', 'zero', 'no'].map((k) => on(VS.filter((v) => wall(v).st === k), box(c, 70, y1, 380, 138, k === 'no' ? CORAL : MINT) + mark(c, 122, y1 + 69, k !== 'no', 30) + one(c, 170, y1 + 82, t.st[k], 272, { size: 40, weight: 700 }), ` data-st="${k}"`)).join('');
  VS.forEach((v) => { const q = wall(v); const eq = q.st === 'no' ? `${v} − ${WALL} = ${q.over}` : `${WALL} − ${v} = ${q.rest}`; const val = q.st === 'no' ? q.over : q.side; s += on([v], num(c, 486, y1 + 60, eq, { size: 44 }) + num(c, 486, y1 + 114, val, { size: 38, fill: q.st === 'no' ? CORALD : PET }) + one(c, 486 + String(val).length * 23 + 12, y1 + 112, `${t.cm} ${q.st === 'no' ? t.over : t.each}`, 540, { size: 34, fill: SOFT }), ` data-eq="${eq}"`); });
  // the door, twice: the end of the sofa, lying on its back
  const y2 = 1112; const z = 3.5; const by = y2 + 400; s += box(c, 24, y2, 1152, 424, PET) + box(c, 24, by - 8, 1152, 32, PETD) + one(c, 70, y2 + 54, t.door, 1000, { size: 38, weight: 700, fill: PAPER });
  [HIGH, LOW].forEach((h, i) => {
    const cx = 246 + i * 540; const w = DOOR.w * z; const ok = through(h); const l = cx - w / 2;
    s += box(c, l - 14, y2 + 76, w + 28, 316, INK) + box(c, l, y2 + 76, w, 316, MUSTD) + box(c, l, y2 + 76, w, 316, MUST, 0, ' opacity=".8"');
    // the profile: across = height of the sofa, up = its depth
    const e = 8 - (h === LOW ? 8 : 0); const u = (h * z) / h; const a0 = ok ? cx - (h * z) / 2 : l - 1; const D = 0.94; const Q = (hh, d) => [a0 + (hh - (h === LOW ? 8 : 0)) * u, by - 8 - d * z * D];
    const prof = [Q(8, 0), Q(80, 0), Q(80, 16), Q(74, 22), Q(62, 24), Q(62, 82), Q(56, 90), Q(8, 90)];
    s += clip(c, `${P}-d${i}`, l - 30, y2 + 76, w + 60, 324, poly(c, prof, MINT) + poly(c, prof, `url(#${P}-m)`) + poly(c, prof, 'none', ` stroke="${PETD}" stroke-width="4" stroke-linejoin="round"`) + many(c, [[Q(42, 26), Q(42, 88)], [Q(24, 4), Q(24, 88)], [Q(42, 26), Q(24, 88)], [Q(62, 24), Q(24, 4)]], PETD, 2.5, ' opacity=".7"') + (e ? poly(c, [Q(8, 8), Q(8, 18), Q(0, 15), Q(0, 11)], PETD) + poly(c, [Q(8, 74), Q(8, 84), Q(0, 81), Q(0, 77)], PETD) : ''));
    if (!ok) s += box(c, l + w - 2, by - 8 - 22 * z * D, 16, 22 * z * D, CORAL) + cross(c, l + w + 8, by - 8 - 11 * z * D, 13, CARD, 6);
    const tx = cx + w / 2 + 28; s += one(c, tx, y2 + 128, t.legs[i], 220, { size: 34, fill: PAPER, weight: 600 }) + num(c, tx, y2 + 200, `${h} ${ok ? '<' : '>'} ${DOOR.w}`, { size: 46, fill: PAPER }) + mark(c, tx + 28, y2 + 256, ok, 28) + one(c, tx, y2 + 330, t.go[i], 220, { size: 34, fill: ok ? MINT : PINK, weight: 600 });
  });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. a double page of the catalogue ─────────────────────────────────────
const flat = (c, P, x, y) => { // an apartment drawn from above at an angle
  const g = (a, b, h = 0) => [x + (a - b) * 0.86, y + (a + b) * 0.44 - h]; const slab = (a, b, w, d, col, extra = '') => poly(c, [g(a, b), g(a + w, b), g(a + w, b + d), g(a, b + d)], col, extra);
  const wl = (a, b, a2, b2, col, h = 62) => poly(c, [g(a, b), g(a2, b2), g(a2, b2, h), g(a, b, h)], col);
  const cam = (a, b, i) => { const [p, q] = g(a, b); return oval(c, p, q, 34, 16, `url(#${P}-w)`) + mv(P, `up ${2.4 + i * 0.4}s ease-in-out infinite`, disc(c, p, q - 40, 20, MINT) + ring(c, p, q - 40, 20, INK, 4) + oval(c, p, q - 40, 20, 7, 'none', ` stroke="${INK}" stroke-width="3"`)); };
  return slab(-6, -6, 292, 292, INK) + slab(0, 0, 160, 150, MUST) + slab(160, 0, 120, 150, PINK) + slab(0, 150, 110, 130, PETL) + slab(110, 150, 170, 130, CARD) + wl(0, 0, 280, 0, CARD, 76) + wl(0, 0, 0, 280, '#EAD9B4', 76) + wl(160, 0, 160, 96, PETD) + wl(0, 150, 100, 150, CORAL) + wl(150, 150, 280, 150, CORAL) + wl(110, 190, 110, 280, PETD)
    + slab(24, 20, 90, 34, CORAL) + slab(190, 26, 66, 80, PET) + slab(24, 190, 56, 60, MUST) + slab(170, 200, 74, 44, MUST) + cam(80, 100, 0) + cam(224, 126, 1) + cam(190, 262, 2);
};
export function doute(t, rtl, k0 = DO_DEF) {
  const c = ctx(rtl); const P = 'rad'; const H = 1420; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, CORALD, PAPER, PAPER);
  const y0 = 206; const h0 = 900; const xl = 60; const wl = 530; const xr = 602; const wr = 538;
  s += box(c, 52, y0 + 8, 1096, h0 + 4, SOFT, 0, ' opacity=".35"') + box(c, xr, y0, wr, h0, CARD);
  const G = { taille: [MUST, PETD], style: [PINK, CORALD], options: [CORAL, CORALD], lieu: [PET, PETD], geste: [MUST, CORAL] };
  const plate = (k) => {
    const f = y0 + 660; let q = box(c, xl, y0, wl, h0, G[k][0]);
    if (k === 'taille') q += box(c, xl, f, wl, h0 - 660, PETD) + disc(c, 326, y0 + 230, 130, CORAL, MUL) + lamp(c, 326, y0, y0 + 96, 1.2, CORALD) + mv(P, 'in 1.4s ease-out', ghostSofa(c, P, 94, f + 34, 228, 2.02)) + tape(c, 94, f + 78, 461, 228, 40) + reach(c, 94, 555, f + 152, MINT) + num(c, 316, f + 208, 228, { size: 40, fill: MINT, anchor: 'end' }) + one(c, 330, f + 208, t.cm, 90, { size: 36, fill: MINT });
    if (k === 'style') q += box(c, xl, f, wl, h0 - 660, PET) + span(0, 5).map((i) => box(c, xl + i * 26, y0 + 34, 22, 640, i % 2 ? CORAL : MUST) + box(c, xl + wl - 22 - i * 26, y0 + 34, 22, 640, i % 2 ? CORAL : MUST)).join('') + box(c, xl, y0 + 22, wl, 16, INK) + box(c, 226, y0 + 110, 198, 300, CARD) + disc(c, 325, y0 + 230, 62, MUST) + many(c, [[[325, y0 + 110], [325, y0 + 410]], [[226, y0 + 260], [424, y0 + 260]]], INK, 6) + rim(c, 226, y0 + 110, 198, 300, INK, 7) + oval(c, 325, f + 74, 236, 44, CORAL) + oval(c, 325, f + 74, 180, 30, MUST) + ghostSofa(c, P, 128, f + 40, 210, 1.88) + chair(c, 158, f + 190, 1.04, MUST, CARD);
    if (k === 'options') q += box(c, xl, y0, wl, h0, `url(#${P}-c)`, 0, ' opacity=".45"') + mv(P, 'up 4s ease-in-out infinite', sofaFill(c, 140, y0 + 440, 200, 1.86, MINT, 'none') + sofaFill(c, 140, y0 + 440, 200, 1.86, `url(#${P}-m)`, 'none') + sofaLine(c, 140, y0 + 440, 200, 1.86, PETD, 4) + sofaMesh(c, 140, y0 + 440, 200, 1.86, PETD, 2)) + many(c, [[[170, y0 + 446], [170, y0 + 506]], [[482, y0 + 446], [482, y0 + 506]]], CARD, 4, ' stroke-dasharray="2 10"') + poly(c, [[152, y0 + 516], [188, y0 + 516], [172, y0 + 596], [160, y0 + 596]], INK) + poly(c, [[464, y0 + 516], [500, y0 + 516], [492, y0 + 596], [480, y0 + 596]], INK) + box(c, 268, y0 + 530, 116, 18, INK) + box(c, 276, y0 + 540, 10, 56, INK) + box(c, 366, y0 + 540, 10, 56, INK)
      + [[MUST, 'y'], [PET, 'p'], [PINK, 'c'], [CARD, 'b'], [PETL, 'p'], [MUSTD, 'b']].map(([col, d], i) => { const x = 96 + (i % 3) * 156; const y = y0 + 650 + Math.floor(i / 3) * 116; return box(c, x, y, 140, 96, col) + (i % 2 ? box(c, x, y, 140, 96, `url(#${P}-${d})`) : many(c, [1, 2, 3].map((j) => [[x + j * 35, y + 6], [x + j * 35, y + 90]]), INK, 3)) + rim(c, x, y, 140, 96, INK, i === 1 ? 9 : 3); }).join('') + mark(c, 396, y0 + 652, true, 24);
    if (k === 'lieu') q += box(c, xl, y0, wl, h0, `url(#${P}-p)`, 0, ' opacity=".6"') + disc(c, 326, y0 + 210, 150, MUST) + disc(c, 326, y0 + 210, 150, `url(#${P}-y)`) + flat(c, P, 326, y0 + 380) + many(c, [[[120, y0 + 800], [532, y0 + 800]]], MINT, 5) + poly(c, [[120, y0 + 784], [92, y0 + 800], [120, y0 + 816]], MINT) + poly(c, [[532, y0 + 784], [560, y0 + 800], [532, y0 + 816]], MINT) + ring(c, 326, y0 + 800, 40, MINT, 5) + disc(c, 326, y0 + 800, 14, MINT);
    if (k === 'geste') q += box(c, xl, y0 + 640, wl, 260, CORAL) + disc(c, 326, y0 + 330, 210, PINK, MUL) + box(c, 146, y0 + 250, 360, 400, PET) + box(c, 146, y0 + 250, 360, 400, `url(#${P}-p)`, 0, ' opacity=".6"') + box(c, 166, y0 + 270, 320, 110, PETL) + rim(c, 166, y0 + 270, 320, 110, INK, 4) + poly(c, [[146, y0 + 420], [506, y0 + 420], [556, y0 + 520], [100, y0 + 520]], MUSTD) + rim(c, 146, y0 + 250, 360, 400, INK, 5) + many(c, [[[100, y0 + 520], [556, y0 + 520]], [[176, y0 + 650], [164, y0 + 712]], [[476, y0 + 650], [490, y0 + 712]]], INK, 9) + disc(c, 326, y0 + 474, 11, INK) + curve(c, [416, y0 + 566], [470, y0 + 616], [446, y0 + 420], CARD, 0) + mv(P, 'up 2.2s ease-in-out infinite', line(c, [[326, y0 + 628], [326, y0 + 556]], CARD, 10) + poly(c, [[300, y0 + 562], [352, y0 + 562], [326, y0 + 526]], CARD)) + disc(c, 326, y0 + 800, 62, CARD) + poly(c, c.rtl ? [[348, y0 + 768], [348, y0 + 832], [294, y0 + 800]] : [[308, y0 + 768], [308, y0 + 832], [362, y0 + 800]], CORALD);
    return q;
  };
  DO_OPT.forEach((k, i) => {
    let q = plate(k) + one(c, xr + 40, y0 + 62, t.page, 160, { size: 32, fill: SOFT }) + num(c, xr + (c.rtl ? 142 : 124), y0 + 62, String(10 + i * 2 + 1), { size: 34, fill: SOFT });
    t.q[k].forEach((l, j) => { q += one(c, xr + 40, y0 + 152 + j * 62, l, 470, { size: 52, weight: 700 }); });
    q += box(c, xr, y0 + 254, wr, 200, TOOL[k] === 'ra' ? MINT : k === 'options' ? CORAL : k === 'lieu' ? PETL : MUST) + one(c, xr + 40, y0 + 304, t.tool, 450, { size: 33, weight: 500 });
    t.t[TOOL[k]].forEach((l, j) => { q += one(c, xr + 40, y0 + 362 + j * 58, l, 470, { size: 50, weight: 700 }); });
    q += one(c, xr + 40, y0 + 516, t.prep, 450, { size: 36, weight: 700, fill: CORALD });
    let y = y0 + 584; t.p[k].forEach((it, j) => { q += disc(c, xr + 62, y - 12, 25, INK) + num(c, xr + 62, y, j + 1, { size: 34, fill: CARD, anchor: 'middle' }); it.forEach((l, m) => { q += one(c, xr + 104, y + m * 42, l, 424, { size: 34 }); }); y += 42 * it.length + 34; });
    s += on(k, q, ` data-doubt="${k}"`);
  });
  s += box(c, xr - 12, y0, 12, h0, SOFT, 0, ' opacity=".45"') + box(c, xr, y0, 20, h0, SOFT, 0, ' opacity=".12"');
  // the index: five doubts, five tools
  const y1 = 1140; t.tabs.forEach((l, i) => { const k = DO_OPT[i]; const x = 60 + i * 218; const col = TOOL[k] === 'ra' ? MINT : k === 'options' ? CORAL : k === 'lieu' ? PETL : MUST; s += box(c, x, y1 + 22, 206, 76, col) + mid(c, x + 103, y1 + 72, l, 200, { size: 34, weight: 600 }) + on(k, rim(c, x, y1 + 22, 206, 76, INK, 7) + poly(c, [[x + 83, y1 + 18], [x + 123, y1 + 18], [x + 103, y1 - 8]].map(([a, b]) => [a, b]), INK)); });
  s += one(c, 70, y1 + 152, t.count, 1060, { size: 36, weight: 600 }).replace('<text', `<text data-ar="${needAR}"`);
  return s + foot(c, H, t.foot || (rtl ? 'مثال مركّب.' : t.l === 'fr' ? 'Exemple construit.' : 'Constructed example.')) + close(css, P);
}

// ── 3. the floor from above ───────────────────────────────────────────────
const kidney = (c, x, y, s, fill, extra = '') => `<path d="M${pt(c, [x - 150 * s, y + 10 * s])}C${pt(c, [x - 160 * s, y - 90 * s])} ${pt(c, [x - 60 * s, y - 110 * s])} ${pt(c, [x + 10 * s, y - 70 * s])}C${pt(c, [x + 70 * s, y - 40 * s])} ${pt(c, [x + 150 * s, y - 90 * s])} ${pt(c, [x + 165 * s, y])}C${pt(c, [x + 175 * s, y + 90 * s])} ${pt(c, [x + 60 * s, y + 100 * s])} ${pt(c, [x - 20 * s, y + 92 * s])}C${pt(c, [x - 90 * s, y + 88 * s])} ${pt(c, [x - 145 * s, y + 80 * s])} ${pt(c, [x - 150 * s, y + 10 * s])}Z" fill="${fill}"${extra}/>`;
const kidneyMesh = (c, x, y, s) => { const e = [[-150, 10], [-120, -76], [-40, -92], [40, -58], [130, -58], [165, 0], [120, 78], [20, 94], [-90, 84]].map(([a, b]) => [x + a * s, y + b * s]); const m = [[-70, 0], [20, 14], [95, 6]].map(([a, b]) => [x + a * s, y + b * s]); return many(c, [[e[0], m[0], e[1]], [e[2], m[0], m[1], m[2], e[5]], [e[3], m[1], e[2]], [e[3], m[2], e[4]], [e[6], m[2]], [e[7], m[1], e[8], m[0]], [e[7], m[2]]], PETD, 2.5, ' opacity=".8"') + kidney(c, x, y, s, 'none', ` stroke="${PETD}" stroke-width="4"`); };
const AROUND = [[350, 352], [452, 338], [548, 356], [640, 334], [738, 358], [836, 340], [340, 446], [836, 552], [346, 548], [842, 640], [350, 650], [396, 742], [494, 726], [588, 752], [684, 728], [778, 746], [846, 736], [420, 410], [320, 724], [830, 700], [452, 800], [736, 802], [404, 676], [788, 416], [322, 398], [640, 412]];
const spots = (k) => { const q = floor(k); const good = span(1, q.good).map((i) => (k === 'tapis' ? AROUND[i - 1] : [[372, 372], [806, 372], [600, 786], [330, 640], [560, 330], [838, 640], [250, 520], [440, 790], [740, 770]][i - 1])); return { good, wrong: span(1, q.wrong).map((i) => [958 + ((i - 1) % 3) * 62, 330 + Math.floor((i - 1) / 3) * 118 + (((i - 1) % 3) * 26)]) }; };
export function sol(t, rtl, k0 = SO_DEF) {
  const c = ctx(rtl); const P = 'ras'; const H = 1480; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, MUST, INK, INK);
  const y0 = 176; const h0 = 730; const inFrame = (x) => clip(c, `${P}-fr`, 24, y0, 1152, h0, x); let q = '';
  // four floors
  q += on('tapis', box(c, 24, y0, 1152, h0, PET) + many(c, span(1, 9).map((i) => [[24, y0 + i * 74], [1176, y0 + i * 74]]), PETD, 4) + box(c, 268, 276, 640, 540, CORAL) + box(c, 268, 276, 640, 540, `url(#${P}-c)`, 0, ' opacity=".5"') + rim(c, 292, 300, 592, 492, MUST, 10) + span(0, 11).map((i) => { const x = 366 + (i % 4) * 148; const y = 372 + Math.floor(i / 3.999) * 174; return poly(c, [[x, y - 52], [x + 52, y], [x, y + 52], [x - 52, y]], i % 2 ? MUST : PINK) + disc(c, x, y, 18, PETD); }).join(''), ' data-floor="tapis"');
  q += on(['carrelage', 'miroir'], box(c, 24, y0, 1152, h0, '#EFEDE4') + many(c, [...span(1, 7).map((i) => [[24 + i * 144, y0], [24 + i * 144, y0 + h0]]), ...span(1, 5).map((i) => [[24, y0 + i * 132], [1176, y0 + i * 132]])], '#DEDACB', 3));
  q += on('sombre', box(c, 24, y0, 1152, h0, '#2C2A33') + many(c, span(1, 9).map((i) => [[24, y0 + i * 74], [1176, y0 + i * 74]]), '#232028', 4) + box(c, 24, y0, 1152, h0, `url(#${P}-b)`));
  // the real furniture
  q += box(c, 150, y0 + 14, 420, 84, INK) + box(c, 150, y0 + 14, 420, 72, CORALD) + many(c, [[[290, y0 + 14], [290, y0 + 86]], [[430, y0 + 14], [430, y0 + 86]]], INK, 3) + disc(c, 500, y0 + 50, 24, MUST) + disc(c, 500, y0 + 50, 10, CARD);
  q += `<g transform="rotate(${rtl ? -18 : 18} ${c.X(166)} 780)">` + box(c, 80, 700, 172, 160, MUST, 44) + box(c, 108, 700, 116, 108, MUSTD, 26) + disc(c, 166, 752, 8, INK) + '</g>';
  q += span(0, 7).map((i) => { const a = (i * Math.PI) / 4; return `<path d="M${pt(c, [730, y0 + 62])}Q${pt(c, [730 + Math.cos(a - 0.4) * 46, y0 + 62 + Math.sin(a - 0.4) * 46])} ${pt(c, [730 + Math.cos(a) * 66, y0 + 62 + Math.sin(a) * 66])}Q${pt(c, [730 + Math.cos(a + 0.4) * 46, y0 + 62 + Math.sin(a + 0.4) * 46])} ${pt(c, [730, y0 + 62])}Z" fill="${PET}" stroke="${PETD}" stroke-width="2"/>`; }).join('') + disc(c, 730, y0 + 62, 14, CORAL);
  q += on('miroir', box(c, 926, y0, 250, h0, PETL) + many(c, [[[960, 860], [1130, 560]], [[1010, 880], [1160, 640]], [[960, 420], [1060, 240]]], CARD, 8, ' opacity=".55"') + box(c, 912, y0, 18, h0, INK) + `<g opacity=".5">${kidney(c, 1090, 556, 0.7, MINT)}</g>`);
  // what the phone sees: a cone from below
  q += mv(P, 'pl 3s ease-in-out infinite', poly(c, [[590, 900], [880, 300], [300, 300]], CARD, ' opacity=".16"'));
  // the anchor points, + useful, × false
  SO_OPT.forEach((k) => { const { good, wrong } = spots(k); const dark = k === 'carrelage' || k === 'miroir'; q += on(k, good.map(([x, y]) => disc(c, x, y, 21, dark ? MINTD : CARD) + plus(c, x, y, 11, dark ? CARD : MINTD, 6)).join('') + wrong.map(([x, y]) => disc(c, x, y, 21, CORALD) + cross(c, x, y, 9, CARD, 6)).join(''), ` data-points="${good.length}:${wrong.length}"`); });
  // the virtual table: held, or drifting
  const held = SO_OPT.filter((k) => floor(k).held); const lost = SO_OPT.filter((k) => !held.includes(k)); const X = 580; const Y = 560;
  q += on(held, oval(c, X + 8, Y + 26, 168, 92, INK, ' opacity=".35"') + kidney(c, X, Y, 1.1, MINT) + kidney(c, X, Y, 1.1, `url(#${P}-m)`) + kidneyMesh(c, X, Y, 1.1) + mark(c, X + 90, Y + 38, true, 34), ' data-held="1"');
  q += on(lost, kidney(c, X, Y, 1.1, 'none', ` stroke="${MINTD}" stroke-width="4" stroke-dasharray="6 14"`) + mv(P, 'lost 4.4s ease-in-out infinite', kidney(c, X - 34, Y + 26, 1.1, MINT, ' opacity=".9"')) + mv(P, 'dr 3.1s ease-in-out infinite', kidney(c, X + 40, Y - 34, 1.1, `url(#${P}-m)`)) + mv(P, 'lost 5.3s ease-in-out infinite reverse', kidneyMesh(c, X + 12, Y + 4, 1.1)) + mark(c, X + 176, Y - 112, false, 34), ' data-held="0"');
  // the phone, seen from above
  q += box(c, 520, 836, 140, 66, INK, 14) + box(c, 530, 844, 120, 34, MINT, 6);
  s += inFrame(q);
  // counts
  const y1 = 932; [[t.found, PETL, 214], [t.wrong, PINK, 214], [t.good, MINT, 214]].forEach(([l, col, w], i) => { const x = 70 + i * 266; s += box(c, x, y1, w, 156, col) + mid(c, x + w / 2, y1 + 46, l, w, { size: 34, weight: 600 }); if (i) s += num(c, x - 26, y1 + 94, i === 1 ? '−' : '=', { size: 48, anchor: 'middle' }); });
  s += each(on, SO_OPT, (k) => floor(k).found, (v) => num(c, 177, y1 + 126, v, { size: 74, anchor: 'middle' }), (v) => ` data-found="${v}"`) + each(on, SO_OPT, (k) => floor(k).wrong, (v) => num(c, 443, y1 + 126, v, { size: 74, anchor: 'middle' }), (v) => ` data-wrong="${v}"`) + each(on, SO_OPT, (k) => floor(k).good, (v) => num(c, 709, y1 + 126, v, { size: 74, anchor: 'middle' }), (v) => ` data-good="${v}"`);
  s += on(held, box(c, 868, y1, 262, 156, MINTD) + mid(c, 999, y1 + 64, t.held, 250, { size: 40, weight: 700, fill: CARD }) + mid(c, 999, y1 + 122, t.need, 256, { size: 33, fill: CARD })) + on(lost, box(c, 868, y1, 262, 156, CORALD) + mid(c, 999, y1 + 64, t.lost, 250, { size: 40, weight: 700, fill: CARD }) + mid(c, 999, y1 + 122, t.need, 256, { size: 33, fill: CARD }));
  // the sentence on the screen
  const y2 = 1124; s += box(c, 70, y2, 1060, 232, INK, 34) + box(c, 96, y2 + 24, 1008, 184, MINTL, 14) + one(c, 134, y2 + 70, t.app, 900, { size: 33, fill: MINTD, weight: 600 });
  SO_OPT.forEach((k) => { s += on(k, t.m[k].map((l, i) => one(c, 134, y2 + 126 + i * 54, l, 940, { size: 44, weight: 700 })).join('')); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. the exploded sofa and the swatch book ──────────────────────────────
const CLOTH = [MUST, PET, PINK, CARD, PETL, CORALD, MUSTD, '#7C8C3A']; const NET = ['b', 'w', 'c', 'y', 'p', 'w'];
export function tissus(t, rtl, v0 = TI.def) {
  const c = ctx(rtl); const P = 'rat'; const H = 1650; const css = [base(P)]; const VS = span(TI.min, TI.max, TI.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, INK, PAPER, PINK);
  s += box(c, 24, 176, 1152, 470, CORAL) + box(c, 24, 560, 1152, 86, CORALD);
  // the sofa pulled apart: back, cushions, arms, frame, legs
  const X = 80; const part = (x, y, w, h, r) => box(c, x, y, w, h, MINT, r) + box(c, x, y, w, h, `url(#${P}-m)`, r) + many(c, [[[x + 6, y + h - 6], [x + w - 6, y + 6]]], PETD, 2.5, ' opacity=".7"') + rim(c, x, y, w, h, PETD, 4, r);
  s += many(c, [[[X + 120, 250], [X + 120, 590]], [[X + 260, 250], [X + 260, 590]], [[X + 400, 250], [X + 400, 590]], [[X + 20, 440], [X + 500, 440]]], CARD, 4, ' stroke-dasharray="3 12"');
  s += mv(P, 'up 4.6s ease-in-out infinite', [0, 1, 2].map((i) => part(X + 56 + i * 140, 214, 128, 96, 18)).join('')) + mv(P, 'up 3.8s ease-in-out infinite', [0, 1, 2].map((i) => part(X + 56 + i * 140, 350, 128, 52, 16)).join('')) + part(X + 2, 330, 38, 150, 18) + part(X + 480, 330, 38, 150, 18) + part(X + 56, 452, 408, 46, 8) + [[X + 76, -8], [X + 444, 8]].map(([x, d]) => poly(c, [[x - 15, 540], [x + 15, 540], [x + d + 5, 612], [x + d - 5, 612]], INK)).join('');
  // the swatch book: n chips inked out of 24
  s += box(c, 652, 200, 484, 414, INK, 10) + box(c, 660, 208, 468, 398, PAPER, 6) + [0, 1, 2, 3].map((i) => ring(c, 656, 250 + i * 104, 14, CARD, 6)).join('');
  span(0, 23).forEach((i) => { const x = 690 + (i % 6) * 71; const y = 226 + Math.floor(i / 6) * 76; s += rim(c, x, y, 60, 62, SOFT, 2.5, 0, ' stroke-dasharray="4 7"') + on(VS.filter((v) => v > i), box(c, x, y, 60, 62, CLOTH[i % 8]) + (i % 3 === 1 ? '' : box(c, x, y, 60, 62, `url(#${P}-${NET[i % 6]})`)) + rim(c, x, y, 60, 62, INK, 3), ` data-chip="${i + 1}"`); });
  s += c.rtl ? one(c, 700, 584, t.book, 250, { size: 40, weight: 600 }) : on(VS.filter((v) => v > 1), one(c, 780, 584, t.book, 330, { size: 40, weight: 600 })) + on([1], one(c, 780, 584, t.book1, 330, { size: 40, weight: 600 }));
  VS.forEach((v) => { s += on([v], num(c, c.rtl ? 1040 : 762, 586, v, { size: 54, fill: CORALD, anchor: 'end' }), ` data-n="${v}"`); });
  // one dot per file: forty across
  const y1 = 676; const dx = 26.2; const gx = 90; const dots = (y, n) => `<path d="${span(0, n - 1).map((i) => `M${r1(c.X(gx + i * dx))} ${r1(y)}h0`).join('')}" stroke="${CORALD}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
  s += one(c, 70, y1 + 44, t.a, 640, { size: 38, weight: 700 }); VS.forEach((v) => { const f = files(v); s += on([v], num(c, 1130, y1 + 46, `${PIECES} × ${v} = ${f.each}`, { size: 46, fill: CORALD, anchor: 'end' }), ` data-each="${f.each}"`); });
  s += box(c, 70, y1 + 66, 1060, 24 * 14.6 + 14, PINK); span(1, 24).forEach((r) => { s += on(VS.filter((v) => v >= r), dots(y1 + 66 + r * 14.6 - 0.6, PIECES), ` data-row="${r}"`); });
  const y2 = y1 + 470; s += one(c, 70, y2 + 44, t.b, 640, { size: 38, weight: 700 }); VS.forEach((v) => { const f = files(v); s += on([v], num(c, 1130, y2 + 46, `${PIECES} + ${v} = ${f.split}`, { size: 46, fill: MINTD, anchor: 'end' }), ` data-split="${f.split}"`); });
  const gd = (y, i) => `<path d="M${r1(c.X(gx + i * dx))} ${y}h0" stroke="${MINTD}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  s += box(c, 70, y2 + 66, 1060, 66, MINTL) + span(0, PIECES - 1).map((i) => gd(y2 + 84, i)).join('') + span(0, 23).map((i) => on(VS.filter((v) => v > i), gd(y2 + 114, i))).join('');
  // what must be redone
  const y3 = y2 + 164; s += box(c, 70, y3, 1060, 214, CARD) + rim(c, 70, y3, 1060, 214, INK, 3) + one(c, 100, y3 + 50, t.redo, 700, { size: 36, weight: 700, fill: PET });
  t.r.forEach((l, i) => { const y = y3 + 112 + i * 66; s += one(c, 100, y, l, 520, { size: 36 }) + mid(c, 868, y, t.vs, 160, { size: 33, fill: SOFT }) + num(c, 1010, y + 2, 1, { size: 46, fill: MINTD }) + disc(c, 984, y - 12, 10, MINTD) + (i ? '' : num(c, 730, y + 2, PIECES, { size: 46, fill: CORALD, anchor: 'end' })); s += disc(c, 756, y - 12, 10, CORALD); });
  VS.forEach((v) => { s += on([v], num(c, 730, y3 + 180, v, { size: 46, fill: CORALD, anchor: 'end' }), ` data-redo="${v}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a phone in a hand, and four phones ─────────────────────────────────
const small = (c, P, id, x, y, w, h, k, t) => { // the screen of a phone
  let q = box(c, x, y, w, h, k === 'ra' ? MUST : k === 'td' ? PETL : k === 'photo' ? PINK : '#D9D2C2'); const m = x + w / 2; const s = (w * 0.84) / 228;
  if (k === 'ra') q += box(c, x, y + h * 0.72, w, h * 0.28, PETD) + lamp(c, m, y, y + h * 0.12, w / 260, CORAL) + ghostSofa(c, P, x + w * 0.08, y + h * 0.8, 228, s);
  if (k === 'td') q += oval(c, m, y + h * 0.68, w * 0.42, h * 0.09, 'none', ` stroke="${CARD}" stroke-width="4" stroke-dasharray="3 9"`) + ghostSofa(c, P, x + w * 0.08, y + h * 0.66, 228, s) + poly(c, [[x + w * 0.86, y + h * 0.7], [x + w * 0.98, y + h * 0.66], [x + w * 0.95, y + h * 0.76]], CARD);
  if (k === 'photo') q += box(c, x, y + h * 0.72, w, h * 0.28, CORALD) + sofaFill(c, x + w * 0.05, y + h * 0.78, 200, s * 0.86, PET, INK) + disc(c, x + w * 0.86, y + h * 0.42, w * 0.07, INK) + box(c, x + w * 0.78, y + h * 0.48, w * 0.16, h * 0.3, INK, w * 0.06);
  if (k === 'rien') q += ring(c, m, y + h * 0.45, w * 0.2, SOFT, 6, ' stroke-dasharray="8 12"') + cross(c, m, y + h * 0.45, w * 0.08, SOFT, 7);
  return clip(c, id, x, y, w, h, q);
};
export function acheteurs(t, rtl, s0 = AC_DEF) {
  const c = ctx(rtl); const P = 'raa'; const H = 1530; const css = [base(P)]; const ALL = states(AC_OPT); const on = toggler(P, css, s0); let s = sheet(c, t, H, P, PET, PAPER, MINTL);
  // a living room, and a hand
  s += box(c, 24, 176, 1152, 440, PINK) + box(c, 24, 540, 1152, 76, CORAL) + disc(c, 180, 330, 96, MUST, MUL) + lamp(c, 180, 176, 236, 1.05, CORALD) + chair(c, 170, 586, 1.18, PET) + sideboard(c, 486, 590, 170, 104, MUST);
  const px = 296; const py = 196; const pw = 216; const ph = 400; const arm = (p, w) => line(c, p, '#C97B52', w);
  s += arm([[430, 700], [470, 560], [500, 470]], 120) + arm([[320, 420], [500, 440]], 46) + arm([[322, 476], [500, 490]], 46) + arm([[330, 530], [500, 540]], 44);
  s += box(c, px, py, pw, ph, INK, 26) + ['ra', 'photo', 'rien'].map((k) => on(ALL.filter((q) => view(BUYERS[0], q) === k), small(c, P, `${P}-b${k}`, px + 14, py + 26, pw - 28, ph - 52, k, t))).join('');
  s += [[418], [474], [528]].map(([y], i) => line(c, [[px - 6, y], [px + 20 - i * 3, y + 3]], '#C97B52', 40)).join('') + line(c, [[px + pw + 26, 520], [px + pw - 2, 410], [px + pw - 26, 376]], '#C97B52', 44) + oval(c, px + pw - 28, 372, 12, 9, PAPER);
  // what is ready: four labels to tick
  s += box(c, 690, 200, 440, 388, CARD) + rim(c, 690, 200, 440, 388, INK, 3) + one(c, 720, 254, t.ready, 200, { size: 40, weight: 700, fill: PET });
  s += each(on, ALL, (q) => tally(q).ready, (v) => num(c, 1100, 256, `${v} / ${AC_OPT.length}`, { size: 42, anchor: 'end' }), (v) => ` data-ready="${v}"`);
  AC_OPT.forEach((k, i) => { const y = 320 + i * 72; s += rim(c, 720, y - 32, 42, 42, INK, 4) + on([{ [k]: 1 }], box(c, 720, y - 32, 42, 42, MINT) + rim(c, 720, y - 32, 42, 42, INK, 4) + tick(c, 741, y - 12, 13, INK, 7), ` data-on="${k}"`) + one(c, 784, y, t.items[i], 340, { size: 34 }); });
  // four buyers
  BUYERS.forEach((b, i) => {
    const x = 70 + (i % 2) * 538; const y = 644 + Math.floor(i / 2) * 296; const w = 522; const h = 280;
    s += box(c, x, y, w, h, [MUST, MUST, PETL, PETL][i]) + box(c, x + 24, y + 22, 132, 236, INK, 18);
    s += ['ra', 'td', 'photo', 'rien'].map((k) => on(ALL.filter((q) => view(b, q) === k), small(c, P, `${P}-s${i}${k}`, x + 34, y + 40, 112, 200, k, t) + one(c, x + 180, y + 166, t.v[k], 336, { size: 40, weight: 700 }), ` data-see="${i}:${k}"`)).join('');
    s += disc(c, x + 200, y + 44, 24, INK) + num(c, x + 200, y + 56, i + 1, { size: 34, fill: CARD, anchor: 'middle' }) + one(c, x + 236, y + 56, t.who[i][0], 282, { size: 33 }) + one(c, x + 236, y + 98, t.who[i][1], 282, { size: 33 });
    s += [0, 1].map((d) => on(ALL.filter((q) => Number(decides(b, q)) === d), mark(c, x + 204, y + 222, !!d, 25) + one(c, x + 242, y + 234, t.dec[d], 276, { size: 36, weight: 600 }), ` data-dec="${i}:${d}"`)).join('');
  });
  // two counts that do not say the same thing
  const y3 = 1246; [[t.n1, MINT, 'decide'], [t.n2, CORAL, 'home']].forEach(([l, col, k], i) => { const x = 70 + i * 538; s += box(c, x, y3, 522, 156, col) + one(c, x + 34, y3 + 54, l, 460, { size: 36, weight: 600 }) + one(c, x + 100, y3 + 126, t.of, 200, { size: 40 }) + each(on, ALL, (q) => tally(q)[k], (v) => num(c, x + 34, y3 + 130, v, { size: 74 }), (v) => ` data-${k}="${v}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

export const murControls = CONTROLS.mur; export const douteControls = CONTROLS.doute; export const solControls = CONTROLS.sol; export const tissusControls = CONTROLS.tissus; export const acheteursControls = CONTROLS.acheteurs;
