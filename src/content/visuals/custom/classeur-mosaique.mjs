// Bespoke animated figures for the 2027 post "Transformer un fichier Excel en application" (the file already is the specification).
// One world: zellige, the cut-tile mosaic. A sheet is a grid of coloured cells; tiles are cut and set so that the pattern
// means something. Cobalt, turquoise, saffron, brick and off-white plaster; eight-point stars set on their crosses, white joints.
//  coverArt(): the cover; the cells of a sheet, on one side, become stars and crosses on the other.
//  lecture():  reader-driven choice (data-choice: five details): a workbook in tiles, its meaning, and what it becomes.
//  tri():      reader-driven choice (data-choice: three sorts): six bookings, one glaze per client, wrong rows counted.
//  chaises():  reader-driven range (data-v, 20 to 240): two courtyards of 32 tiles, one tile for ten chairs.
//  besoins():  reader-driven toggles (data-t-...: seven needs): four columns of tiles, the first one with no gap.
//  roles():    reader-driven choice (data-choice: three people): twelve tiles and the screen each person receives.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, LE_OPT, LE_DEF, SPARE, BOOKED, TR_OPT, TR_DEF, ROWS, sorted, wrong, CH, left, promised, missing, accepted, BE_OPT, COVER, BE_DEF, COLS, RO_OPT, RO_DEF, SEES, seen, spared,
} from './classeur-mosaique-strings.mjs';

export const STRINGS = DRAWN;

const COBALT = '#2348B0'; const NIGHT = '#0F1D4D'; const TURQ = '#1B9C97'; const AQUA = '#93E0D6'; const SAFFRON = '#F4B835'; const BRICK = '#B8432C'; const PLASTER = '#F5EEDF'; const SAND = '#DDD0B7'; const INK = '#14204A'; const ORANGE = '#E8793A'; const OLIVE = '#71913F'; const PLUM = '#7C4C93'; const SLATE = '#56749A'; const MIST = '#AEBBE0';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const path = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${path(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${path(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and formulas keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: SAFFRON });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-g{0%,70%,100%{opacity:0}85%{opacity:.55}}@keyframes ${P}-s{0%,55%{transform:rotate(0)}80%,100%{transform:rotate(45deg)}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}`;

// ── tiles ─────────────────────────────────────────────────────────────────
// the slight difference of tone between two tiles of one batch
const tone = (hex, seed) => { const d = [0, 9, -8, 5, -13, 13, -4][Math.abs(seed) % 7]; return `#${[1, 3, 5].map((i) => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + d)).toString(16).padStart(2, '0')).join('')}`; };
// one square or oblong tile with its glaze
const tile = (c, x, y, w, h, col, seed = 0, r = 4) => box(c, x, y, w, h, tone(col, seed), r) + poly(c, [[x + 5, y + 5], [x + Math.min(w * 0.5, 46), y + 5], [x + 5, y + Math.min(h * 0.6, 34)]], 'rgba(255,255,255,0.16)');
// an eight-point star: tips on the axes and the diagonals, two crossed squares
const starPts = (x, y, r) => span(0, 15).map((i) => { const a = (i * Math.PI) / 8; const q = i % 2 ? r * 0.7654 : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; });
const star = (c, x, y, r, fill, edge = 'none', w = 0) => poly(c, starPts(x, y, r), fill, edge, w);
const octo = (c, x, y, r, fill) => poly(c, span(0, 7).map((i) => { const a = ((i + 0.5) * Math.PI) / 4; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), fill);
// one square of the classic pattern: a star, and the quarter crosses around it
const zel = (c, x, y, p, ground, st, heart, seed = 0) => box(c, x, y, p, p, tone(ground, seed + 2)) + star(c, x + p / 2, y + p / 2, p / 2, tone(st, seed), PLASTER, 3.5) + star(c, x + p / 2, y + p / 2, p * 0.25, tone(heart, seed + 1), PLASTER, 2.5) + octo(c, x + p / 2, y + p / 2, p * 0.085, PLASTER);
const frieze = (c, x, y, n, p, seed = 0) => span(0, n - 1).map((i) => zel(c, x + i * p, y, p, i % 2 ? COBALT : TURQ, i % 2 ? SAFFRON : PLASTER, i % 2 ? BRICK : COBALT, i + seed)).join('');
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
// a star that turns by an eighth, like a tile being set
const turning = (P, c, x, y, r, fill, t = 6) => `<g class="${P}-mv" style="transform-origin:${r1(c.X(x))}px ${r1(y)}px;animation:${P}-s ${t}s ease-in-out infinite alternate">${star(c, x, y, r, fill, PLASTER, 3)}</g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cm0'; const H = 670; const css = KEYS(P); const p = 76; const Y0 = H - 3 * p;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, NIGHT);
  // the sheet: headings, rows, a yellow row, a formula
  s += box(c, 0, Y0 - 6, 7 * p, 3 * p + 6, PLASTER);
  const cell = (k, r, n, col) => tile(c, k * p + 3, Y0 + r * p + 3, n * p - 6, p - 6, col, k + r * 3, 2);
  s += [['A', 1, 3], ['B', 4, 1], ['C', 5, 2]].map(([w, k, n]) => cell(k, 0, n, SAND) + num(c, (k + n / 2) * p, Y0 + 51, w, { size: 36, fill: INK, anchor: 'middle', weight: 600 })).join('') + cell(0, 0, 1, SAND);
  [1, 2].forEach((r) => { const col = r === 1 ? SAFFRON : '#FFFFFF'; s += cell(0, r, 1, SAND) + num(c, p / 2, Y0 + r * p + 51, String(r), { size: 34, fill: INK, anchor: 'middle' }) + cell(1, r, 3, col) + mid(c, 2.5 * p, Y0 + r * p + 50, t.cell[r - 1], 210, { size: 34, fill: INK, weight: 500 }) + cell(4, r, 1, col) + num(c, 4.5 * p, Y0 + r * p + 50, r === 1 ? '30' : '12', { size: 34, fill: INK, anchor: 'middle' }) + cell(5, r, 2, col) + num(c, 6 * p, Y0 + r * p + 50, `=B${r}+2`, { size: 34, fill: INK, anchor: 'middle', weight: 600 }); });
  // the mosaic: the same grid, cut into stars and crosses, climbing on the far side
  const G = [[TURQ, PLASTER, COBALT], [COBALT, SAFFRON, BRICK], [BRICK, PLASTER, TURQ], [COBALT, AQUA, SAFFRON]];
  span(7, 15).forEach((k) => { const up = Math.max(0, k - 11); span(-up, 2).forEach((r) => { const q = G[(k + (r + 8) * 3) % 4]; const x = k * p; const y = Y0 + r * p; s += zel(c, x, y, p, q[0], q[1], q[2], k + r * 5 + 20); if ((k * 3 + r + 9) % 5 === 0) s += mv(P, `${P}-g ${4 + ((k + r + 8) % 4)}s ease-in-out ${(k % 3) * 0.7}s infinite`, box(c, x, y, p, p, '#fff')); }); });
  s += one(c, 60, 74, t.eyebrow, 830, { fill: SAFFRON, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: PLASTER, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 172 + k * 90, l, 870, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += one(c, 60, 340, t.subtitle[0], 780, { size: 40, fill: C.fg, weight: 400 }) + one(c, 60, 394, t.subtitle[1], 780, { size: 40, fill: AQUA, weight: 600 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. five details of a workbook ─────────────────────────────────────────
export function lecture(t, rtl, k0 = LE_DEF) {
  const c = ctx(rtl); const P = 'cml'; const H = 1352; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const u = t.ui;
  // the workbook
  s += box(c, 80, 166, 1040, 566, PLASTER, 16);
  const X = [100, 156, 446, 692, 900]; const Wd = [50, 284, 240, 180, 200]; const Y = (r) => 186 + r * 78; const hh = 72;
  s += tile(c, X[0], Y(0), Wd[0], hh, SAND, 1) + t.cols.map((w, i) => tile(c, X[i + 1], Y(0), Wd[i + 1], hh, SAND, i) + mid(c, X[i + 1] + Wd[i + 1] / 2, Y(0) + 47, w, Wd[i + 1] - 10, { size: 33, fill: INK, weight: 600 })).join('');
  const tint = [SAFFRON, ORANGE, '#FFFFFF', SAFFRON]; // the same statuses as in tri()
  BOOKED.forEach((b, r) => {
    const y = Y(r + 1); const col = tint[r];
    s += tile(c, X[0], y, Wd[0], hh, SAND, r) + num(c, X[0] + 25, y + 48, String(r + 2), { size: 32, fill: INK, anchor: 'middle' }) + span(1, 4).map((i) => tile(c, X[i], y, Wd[i], hh, col, i + r * 2)).join('');
    s += one(c, X[1] + 22, y + 48, `${t.client} ${'ABCD'[r]}`, 250, { size: 35, fill: INK, weight: 500 }) + one(c, X[2] + 22, y + 48, t.day[r], 210, { size: 35, fill: INK }) + num(c, X[3] + Wd[3] / 2, y + 48, String(b), { size: 36, fill: INK, anchor: 'middle' }) + num(c, X[4] + Wd[4] / 2, y + 48, r === 2 ? `=C4+${SPARE}` : String(b + SPARE), { size: 36, fill: INK, anchor: 'middle', weight: r === 2 ? 700 : 300 });
  });
  // the hidden column is only a thin double line
  s += seg(c, 881, Y(0), 881, Y(4) + hh, SLATE, 4) + seg(c, 891, Y(0), 891, Y(4) + hh, SLATE, 4);
  // the sheet tabs and the button
  const tabW = [212, 172, 192, 128]; const tabX = tabW.map((_, i) => 100 + tabW.slice(0, i).reduce((a, b) => a + b + 8, 0));
  t.tabs.forEach((w, i) => { s += box(c, tabX[i], 636, tabW[i], 72, i ? SAND : COBALT, 8) + mid(c, tabX[i] + tabW[i] / 2, 683, w, tabW[i] - 10, { size: 31, fill: i ? INK : '#fff', weight: i ? 400 : 600 }); });
  s += box(c, 838, 632, 262, 80, '#8E95A6', 8, '#6B7285', 4) + mid(c, 969, 682, t.button, 250, { size: 30, fill: '#fff', weight: 600 });
  // what is being read
  const spot = { jaune: [X[1] - 6, Y(1) - 6, 956, hh + 12], colonne: [866, Y(0) - 8, 40, 5 * 78 + 8], plus2: [X[4] - 6, Y(3) - 6, Wd[4] + 12, hh + 12], bouton: [830, 624, 278, 96], feuil3: [tabX[3] - 6, 630, tabW[3] + 12, 84] };
  const at = { jaune: [X[1], Y(1)], colonne: [886, Y(4) + hh], plus2: [X[4] + Wd[4], Y(3)], bouton: [1106, 630], feuil3: [tabX[3], 632] };
  LE_OPT.forEach((k) => { const [x, y, w, h] = spot[k]; s += on(k, rect(c, x, y, w, h, { stroke: BRICK, sw: 8, r: 10 }) + mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, x - 7, y - 7, w + 14, h + 14, { stroke: TURQ, sw: 5, r: 14 })) + turning(P, c, at[k][0], at[k][1], 24, SAFFRON, 3), ` data-spot="${k}"`); });
  // a frieze between the file and the app
  s += frieze(c, 80, 752, 20, 52);
  // the meaning, in plaster; the app, in cobalt
  s += box(c, 80, 824, 506, 424, PLASTER, 14) + one(c, 112, 888, t.file, 450, { size: 40, font: 'serif', fill: BRICK }) + box(c, 606, 824, 514, 424, NIGHT, 14, COBALT, 5) + one(c, 638, 888, t.app, 450, { size: 40, font: 'serif', fill: SAFFRON });
  const mx = 863; const bw = 450; const bx = mx - bw / 2;
  const chip = (y, h, col, str, ink, o = {}) => box(c, bx, y, bw, h, col, 12) + mid(c, mx, y + h / 2 + 13, str, bw - 24, { size: 37, fill: ink, weight: 600, ...o });
  const ui = {
    jaune: chip(926, 92, SAFFRON, u.status, INK, { size: 42 }) + mid(c, mx, 1070, u.by, bw, { size: 36, fill: '#fff', weight: 500 }) + seg(c, bx + 20, 1104, bx + bw - 20, 1104, COBALT, 4) + mid(c, mx, 1160, u.prev, bw, { size: 34, fill: MIST }),
    colonne: [[u.boss, u.sees, TURQ, 1], [u.driver, u.none, '#2A3768', 0]].map(([a, b, col, ok], i) => box(c, bx, 926 + i * 146, bw, 128, col, 12) + one(c, bx + 24, 978 + i * 146, a, 330, { size: 36, fill: '#fff', weight: 700 }) + one(c, bx + 24, 1026 + i * 146, b, 360, { size: 35, fill: '#fff' }) + (ok ? tick(c, bx + 404, 990, 18, '#fff', 8) : cross(c, bx + 404, 1136, 15, ORANGE, 8))).join(''),
    plus2: mid(c, mx, 962, u.spare, bw, { size: 38, fill: '#fff', weight: 600 }) + [[-1, SLATE], [1, TURQ]].map(([d, col]) => box(c, mx + d * 142 - 44, 1000, 88, 88, col, 12) + seg(c, mx + d * 142 - 18, 1044, mx + d * 142 + 18, 1044, '#fff', 8) + (d > 0 ? seg(c, mx + 142, 1026, mx + 142, 1062, '#fff', 8) : '')).join('') + box(c, mx - 72, 992, 144, 104, PLASTER, 12) + num(c, mx, 1071, String(SPARE), { size: 78, fill: INK, anchor: 'middle', font: 'serif' }) + mid(c, mx, 1164, u.since, bw, { size: 34, fill: MIST }),
    bouton: chip(920, 78, TURQ, u.close, '#fff') + box(c, bx, 1016, bw, 204, PLASTER, 12) + u.ask.map((l, i) => mid(c, mx, 1060 + i * 42, l, bw - 16, { size: 34, fill: INK })).join('') + [[u.yes, COBALT, '#fff'], [u.no, SAND, INK]].map(([w, col, ink], i) => box(c, bx + 24 + i * 206, 1132, 196, 68, col, 10) + mid(c, bx + 122 + i * 206, 1178, w, 180, { size: 36, fill: ink, weight: 600 })).join(''),
    feuil3: mid(c, mx, 964, u.tent, bw, { size: 38, fill: '#fff', weight: 600 }) + u.days.map((d, i) => tile(c, bx + i * 152, 1000, 146, 110, i === 1 ? SAFFRON : TURQ, i, 8) + mid(c, bx + 73 + i * 152, 1067, d, 142, { size: 30, fill: i === 1 ? INK : '#fff', weight: 600 })).join('') + mid(c, mx, 1176, u.block, bw, { size: 35, fill: MIST }),
  };
  LE_OPT.forEach((k) => { s += on(k, t.mean[k].map((l, i) => one(c, 112, 958 + i * 62, l, 460, { size: 39, fill: INK, weight: 500 })).join(''), ` data-mean="${k}"`) + on(k, ui[k], ` data-ui="${k}"`); });
  return s + foot(c, t, 1290) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. six bookings, three sorts ──────────────────────────────────────────
export function tri(t, rtl, k0 = TR_DEF) {
  const c = ctx(rtl); const P = 'cmt'; const H = 1130; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  const glaze = { A: COBALT, B: TURQ, C: BRICK, D: OLIVE, E: PLUM, F: SLATE }; const stc = { jaune: SAFFRON, orange: ORANGE, '': '#EDE4D0' };
  const X = [104, 382, 632, 792]; const Wd = [270, 242, 152, 232]; const Y = (r) => 250 + r * 90; const hh = 82;
  s += box(c, 80, 166, 1040, 640, PLASTER, 16) + t.cols.map((w, i) => mid(c, X[i] + Wd[i] / 2, 222, w, Wd[i], { size: 34, fill: INK, weight: 600 })).join('');
  TR_OPT.forEach((k) => {
    let g = '';
    sorted(k).forEach(({ row, date }, r) => {
      const y = Y(r); const col = glaze[row.id]; const ok = row.id === date.id; const app = k === 'app'; const seed = row.day * 2;
      if (app) g += box(c, X[0], y, X[3] + Wd[3] - X[0], hh, col, 12) + poly(c, [[X[0] + 8, y + 6], [X[0] + 60, y + 6], [X[0] + 8, y + 44]], 'rgba(255,255,255,0.16)') + box(c, X[3] + 6, y + 10, Wd[3] - 16, hh - 20, stc[row.st], 10) + mid(c, X[3] + 114, y + 52, t.st[row.st], 212, { size: 30, fill: INK, weight: 600 });
      else g += tile(c, X[0], y, Wd[0], hh, col, seed) + tile(c, X[1], y, Wd[1], hh, glaze[date.id], date.day * 2) + tile(c, X[2], y, Wd[2], hh, col, seed + 1) + tile(c, X[3], y, Wd[3], hh, stc[row.st], seed);
      if (!ok) g += mv(P, `${P}-b 1.7s ease-in-out ${r * 0.2}s infinite`, rect(c, X[1] - 1, y - 1, Wd[1] + 2, hh + 2, { stroke: '#fff', sw: 7, r: 6 }));
      g += one(c, X[0] + 24, y + 54, `${t.client} ${row.id}`, 240, { size: 38, fill: '#fff', weight: 600 }) + mid(c, X[1] + Wd[1] / 2, y + 54, t.days[date.day], 232, { size: 38, fill: '#fff', weight: 600 }) + num(c, X[2] + Wd[2] / 2, y + 54, String(row.chairs), { size: 40, fill: '#fff', anchor: 'middle', weight: 600 });
      g += circle(c, 1070, y + hh / 2, 32, { fill: ok ? TURQ : BRICK }) + (ok ? tick(c, 1070, y + hh / 2, 14, '#fff', 7) : cross(c, 1070, y + hh / 2, 11, '#fff', 7));
    });
    const w = wrong(k);
    g += box(c, 80, 830, 1040, 190, NIGHT, 16, w ? BRICK : TURQ, 6) + one(c, 118, 902, t.wrong, 420, { size: 42, font: 'serif', fill: '#fff' }) + num(c, 640, 922, String(w), { size: 100, fill: w ? ORANGE : AQUA, anchor: 'middle', font: 'serif' }) + one(c, 700, 904, t.of, 240, { size: 40, fill: '#fff' }) + one(c, 118, 984, t.verdict[k], 860, { size: 38, fill: w ? ORANGE : AQUA, weight: 500 }) + star(c, 1040, 908, 46, w ? BRICK : TURQ, PLASTER, 4) + (w ? cross(c, 1040, 908, 13, '#fff', 7) : tick(c, 1040, 908, 16, '#fff', 7));
    s += on(k, g, ` data-sort="${k}" data-wrong="${w}"`);
  });
  return s + foot(c, t, 1066) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. two courtyards of 32 tiles ─────────────────────────────────────────
export function chaises(t, rtl, v0 = CH.def) {
  const c = ctx(rtl); const P = 'cmc'; const H = 1216; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); let s = top(c, t, H); const vals = span(CH.min, CH.max, CH.step); const D = 56; const N = CH.stock / CH.tile; const F0 = CH.first / CH.tile;
  const PX = [80, 612]; const pw = 508; const CX = PX.map((x) => x + (pw - 8 * D) / 2); const CY = 262;
  PX.forEach((x, i) => { s += box(c, x, 166, pw, 942, i ? NIGHT : '#33201C', 18, i ? TURQ : BRICK, 5) + mid(c, x + pw / 2, 226, i ? t.app : t.file, pw - 30, { size: 40, font: 'serif', fill: i ? AQUA : '#F3B29C' }) + box(c, CX[i] - 14, CY - 14, 8 * D + 28, 4 * D + 28, PLASTER, 8); });
  const pos = (i, k) => [CX[i] + (k % 8) * D, CY + Math.floor(k / 8) * D];
  const spill = (k) => [CX[0] + (k % 8) * D, CY + 4 * D + 74 + Math.floor(k / 8) * D];
  const laid = (x, y, col, st, k) => tile(c, x + 2, y + 2, D - 4, D - 4, col, k, 3) + star(c, x + D / 2, y + D / 2, D * 0.33, st);
  const bare = (x, y) => box(c, x + 3, y + 3, D - 6, D - 6, '#E9DFC9', 3, '#C9B994', 2, '6 6');
  [0, 1].forEach((i) => { s += span(0, N - 1).map((k) => (k < F0 ? laid(...pos(i, k), COBALT, AQUA, k) : bare(...pos(i, k)))).join(''); });
  // the second request, two tiles at a time
  const pairs = span(0, CH.max / CH.step - 1);
  pairs.forEach((b) => {
    const ks = [b * 2, b * 2 + 1]; const v = vals.filter((n) => n / CH.tile > b * 2); const inside = b * 2 < N - F0;
    s += show(v, ks.map((k) => (inside ? laid(...pos(0, F0 + k), SAFFRON, BRICK, k) : laid(...spill(k - (N - F0)), BRICK, SAFFRON, k))).join(''), ` data-file="${inside ? 'in' : 'out'}"`);
    if (inside) s += show(v.filter(accepted), ks.map((k) => laid(...pos(1, F0 + k), SAFFRON, BRICK, k)).join(''), ' data-app="in"');
  });
  const over = vals.filter((n) => missing(n) > 0); const good = vals.filter((n) => !missing(n));
  s += show(over, mid(c, PX[0] + pw / 2, CY + 4 * D + 56, t.outside, pw - 40, { size: 33, fill: '#F3B29C', weight: 600 }) + mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, CX[0] - 8, CY + 4 * D + 68, 8 * D + 16, 2 * D + 12, { stroke: ORANGE, sw: 5, r: 8 })), ' data-over="1"');
  s += show(vals.filter((n) => !accepted(n)), mv(P, `${P}-b 2.2s ease-in-out infinite`, span(0, N - F0 - 1).map((k) => { const [x, y] = pos(1, F0 + k); return rect(c, x + 3, y + 3, D - 6, D - 6, { stroke: TURQ, sw: 5, r: 3 }); }).join('')) + mid(c, PX[1] + pw / 2, CY + 4 * D + 56, `${t.free} : ${left}`.replace(' :', c.rtl || t.free === 'still free' ? ':' : ' :'), pw - 40, { size: 34, fill: AQUA, weight: 600 }), ' data-free="1"');
  // the legend
  [[COBALT, AQUA, () => t.first], [SAFFRON, BRICK, null]].forEach(([a, b, f], j) => { const y = CY + 4 * D + 88 + j * 64; s += laid(PX[1] + 26, y, a, b, j); if (f) s += one(c, PX[1] + 96, y + 39, f(), 400, { size: 34, fill: '#fff' }); else vals.forEach((n) => { s += show([n], one(c, PX[1] + 96, y + 39, `${t.second} : ${n}`.replace(' :', c.rtl || t.second === 'second request' ? ':' : ' :'), 400, { size: 34, fill: '#fff' }), ` data-ask="${n}"`); }); });
  // the counts
  PX.forEach((x, i) => { s += box(c, x + 24, 722, pw - 48, 362, i ? '#142B63' : '#4A2A22', 12); });
  const b = PX[1] + pw / 2;
  s += one(c, PX[0] + 48, 908, t.prom, 420, { size: 34, fill: '#fff' });
  vals.forEach((n) => {
    s += show([n], num(c, PX[0] + 48, 846, String(promised(n)), { size: 108, fill: SAFFRON, font: 'serif' }) + num(c, PX[0] + 250, 846, rtl ? `${CH.stock} /` : `/ ${CH.stock}`, { size: 54, fill: '#fff' }), ` data-promised="${promised(n)}"`);
    s += missing(n) ? show([n], one(c, PX[0] + 48, 1020, t.miss, 230, { size: 38, fill: '#F3B29C', weight: 600 }) + num(c, PX[0] + 370, 1036, String(missing(n)), { size: 100, fill: ORANGE, font: 'serif', anchor: 'middle' }), ` data-missing="${missing(n)}"`) : '';
    s += accepted(n) ? show([n], num(c, b + 92, 1040, String(left - n), { size: 104, fill: AQUA, font: 'serif', anchor: 'middle' }), ` data-rest="${left - n}"`) : '';
  });
  s += show(good, one(c, PX[0] + 48, 1018, t.fits, 420, { size: 38, fill: SAFFRON, weight: 600 }), ' data-fits="1"');
  s += show(vals.filter(accepted), star(c, PX[1] + 104, 824, 54, TURQ, PLASTER, 4) + tick(c, PX[1] + 104, 824, 20, '#fff', 9) + one(c, PX[1] + 184, 846, t.yes, 280, { size: 74, fill: AQUA, font: 'serif' }) + one(c, PX[1] + 48, 1018, t.stay, 250, { size: 38, fill: '#fff' }), ' data-answer="yes"');
  s += show(vals.filter((n) => !accepted(n)), star(c, PX[1] + 104, 824, 54, BRICK, PLASTER, 4) + cross(c, PX[1] + 104, 824, 16, '#fff', 9) + one(c, PX[1] + 184, 846, t.no, 280, { size: 74, fill: '#F3B29C', font: 'serif' }) + one(c, PX[1] + 48, 1018, t.only, 250, { size: 38, fill: '#fff' }) + num(c, b + 92, 1040, String(left), { size: 104, fill: AQUA, font: 'serif', anchor: 'middle' }), ` data-answer="no" data-left="${left}"`);
  return s + foot(c, t, 1150) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. four columns of tiles, the first one with no gap ───────────────────
export function besoins(t, rtl, s0 = BE_DEF) {
  const c = ctx(rtl); const P = 'cmb'; const H = 1312; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const X0 = 560; const cw = 138; const Y = (r) => 316 + r * 92; const hh = 84; const cx = (w) => X0 + w * cw;
  s += box(c, 80, 166, 1040, 804, PLASTER, 16);
  // the conditions of each answer, in as few cases as possible
  const is = (n) => ({ 1: [{ telephone: 0, droits: 0, horsligne: 0, dernieres: 0, lien: 0 }], 2: ['telephone', 'droits', 'horsligne'].map((k) => ({ [k]: 1, dernieres: 0, lien: 0 })), 3: [{ dernieres: 1, horsligne: 0, lien: 0 }], 4: [{ lien: 1 }, { dernieres: 1, horsligne: 1 }] }[n]);
  // headings
  [1, 2, 3, 4].forEach((n, w) => {
    const x = cx(w); const head = (lit) => box(c, x + 4, 180, cw - 8, 126, lit ? BRICK : SAND, 8) + num(c, x + cw / 2, 220, String(n), { size: 38, fill: lit ? '#fff' : INK, anchor: 'middle', font: 'serif' }) + t.way[w].map((l, i) => mid(c, x + cw / 2, 257 + i * 35, l, cw - 6, { size: 30, fill: lit ? '#fff' : INK, weight: lit ? 700 : 500 })).join('');
    const rest = [1, 2, 3, 4].filter((z) => z !== n).flatMap(is);
    s += when(rest, head(false)) + when(is(n), box(c, x, 176, cw, 788, SAFFRON, 12) + head(true), ` data-col="${n}"`);
  });
  // the tiles
  const piece = (v, x, y, lit, seed) => {
    const w = cw - 14; const h = hh; const mx = x + cw / 2; const my = y + h / 2; const a = x + 7;
    if (v === 2) return tile(c, a, y, w, h, lit ? COBALT : '#C7CEE2', seed) + star(c, mx, my, 34, lit ? AQUA : '#DDE1EC', PLASTER, 3) + star(c, mx, my, 16, lit ? BRICK : '#C7CEE2', PLASTER, 2);
    if (v === 1) return box(c, a, y, w, h, '#EBE2CE', 4, lit ? ORANGE : '#CDBF9F', 4, '12 9') + poly(c, [[a, y + h], [a, y], [a + w * 0.42, y], [a + w * 0.2, y + h]], lit ? COBALT : '#C7CEE2') + num(c, mx + 18, my + 17, '?', { size: 50, fill: lit ? BRICK : '#A8997A', anchor: 'middle', weight: 700 });
    return box(c, a, y, w, h, '#EBE2CE', 4, lit ? BRICK : '#CDBF9F', lit ? 5 : 4, '12 9') + (lit ? cross(c, mx, my, 12, BRICK, 6) : '');
  };
  BE_OPT.forEach((k, r) => {
    const y = Y(r);
    [0, 1].forEach((lit) => {
      s += when([{ [k]: lit }], box(c, 96, y, 452, hh, lit ? NIGHT : '#EBE2CE', 8) + (lit ? star(c, 134, y + hh / 2, 25, SAFFRON) + tick(c, 134, y + hh / 2, 10, INK, 5) : star(c, 134, y + hh / 2, 22, 'none', '#B9A982', 4)) + one(c, 174, y + 53, t.need[r], 370, { size: 30, fill: lit ? '#fff' : '#6F6549', weight: lit ? 600 : 400 }) + COVER[k].map((v, w) => piece(v, cx(w), y, lit, r * 3 + w)).join(''), ` data-need="${k}:${lit}"`);
    });
  });
  // the legend
  [[2, t.full, 96], [1, t.half, 440], [0, t.hole, 784]].forEach(([v, w, x]) => { s += piece(v, x - 7, 988, 1, 1) + one(c, x + 142, 1041, w, 200, { size: 33, fill: C.fg }); });
  // the answer
  s += box(c, 80, 1096, 1040, 122, NIGHT, 14, SAFFRON, 5) + one(c, 112, 1170, t.first, 440, { size: 35, fill: '#fff' });
  [1, 2, 3, 4].forEach((n) => { s += when(is(n), num(c, 604, 1186, String(n), { size: 84, fill: SAFFRON, anchor: 'middle', font: 'serif' }) + one(c, 660, 1170, t.res[n - 1], 440, { size: 37, fill: '#fff', weight: 700 }), ` data-answer="${n}"`); });
  return s + foot(c, t, 1256) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. twelve columns, three screens ──────────────────────────────────────
export function roles(t, rtl, k0 = RO_DEF) {
  const c = ctx(rtl); const P = 'cmr'; const H = 1304; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  const glaze = [SLATE, COBALT, TURQ, BRICK, OLIVE, PLUM, COBALT, SLATE, '#A8740F', BRICK, SLATE, TURQ]; const hue = (k) => glaze[COLS.indexOf(k)];
  // the twelve columns of the file
  s += box(c, 80, 166, 1040, 322, PLASTER, 16);
  COLS.forEach((k, i) => {
    const x = 96 + (i % 4) * 254; const y = 182 + Math.floor(i / 4) * 98; const w = 246; const h = 90; const inn = RO_OPT.filter((o) => SEES[o].includes(k)); const out = RO_OPT.filter((o) => !SEES[o].includes(k));
    if (out.length) s += on(out, box(c, x, y, w, h, '#EBE2CE', 4, '#CDBF9F', 3, '10 8') + mid(c, x + w / 2, y + 57, t.col[k], w - 16, { size: 35, fill: '#857A5C' }), ` data-column="${k}:0"`);
    if (inn.length) s += on(inn, tile(c, x, y, w, h, hue(k), i) + star(c, x + 32, y + h / 2, 17, SAFFRON, PLASTER, 2) + mid(c, x + w / 2 + 20, y + 57, t.col[k], w - 62, { size: 35, fill: '#fff', weight: 700 }), ` data-column="${k}:1"`);
  });
  s += frieze(c, 80, 506, 20, 52, 3);
  // the count, on two plaster panels
  s += box(c, 80, 590, 286, 296, COBALT, 14) + box(c, 80, 906, 286, 296, '#26304F', 14);
  t.seen.forEach((l, i) => { s += mid(c, 223, 800 + i * 44, l, 270, { size: 36, fill: '#fff' }); }); t.spared.forEach((l, i) => { s += mid(c, 223, 1116 + i * 44, l, 270, { size: 36, fill: MIST }); });
  RO_OPT.forEach((k) => { s += on(k, num(c, 223, 738, String(seen(k)), { size: 138, fill: SAFFRON, anchor: 'middle', font: 'serif' }) + num(c, 223, 1054, String(spared(k)), { size: 138, fill: AQUA, anchor: 'middle', font: 'serif' }), ` data-seen="${seen(k)}" data-spared="${spared(k)}"`); });
  // the screen each one receives
  const field = (k, x, y, w, h, stack) => box(c, x, y, w, h, '#fff', 10, SAND, 3) + box(c, x, y, 14, h, hue(k), 4) + (stack ? one(c, x + 32, y + 42, t.col[k], w - 40, { size: 31, fill: '#5C6687' }) + one(c, x + 32, y + h - 20, t.val[k], w - 40, { size: 38, fill: INK, weight: 700 }) : one(c, x + 32, y + h / 2 + 11, t.col[k], w * 0.5 - 30, { size: 31, fill: '#5C6687' }) + one(c, x + w * 0.5, y + h / 2 + 12, t.val[k], w * 0.5 - 8, { size: 34, fill: INK, weight: 700 }));
  const cx = 753; const scr = {
    reservation: box(c, 396, 590, 714, 536, PLASTER, 22, MIST, 10) + box(c, cx - 50, 1130, 100, 44, MIST) + box(c, cx - 140, 1172, 280, 28, MIST, 10) + box(c, 401, 595, 704, 80, NIGHT, 16) + mid(c, cx, 649, t.ask.reservation, 660, { size: 42, font: 'serif', fill: SAFFRON }) + SEES.reservation.map((k, i) => (i < 3 ? field(k, 418 + i * 226, 692, 218, 120, true) : field(k, 418 + ((i - 3) % 2) * 339, 828 + Math.floor((i - 3) / 2) * 136, 331, 122, true))).join(''),
    chauffeur: box(c, 526, 584, 454, 624, PLASTER, 46, MIST, 11) + box(c, 532, 590, 442, 92, NIGHT, 40) + box(c, 532, 640, 442, 42, NIGHT) + mid(c, cx, 654, t.ask.chauffeur, 420, { size: 40, font: 'serif', fill: SAFFRON }) + SEES.chauffeur.map((k, i) => field(k, 546, 694 + i * 80, 414, 73, false)).join(''),
    gerant: box(c, 396, 604, 714, 574, PLASTER, 34, MIST, 14) + box(c, 410, 618, 686, 88, NIGHT, 20) + mid(c, cx, 677, t.ask.gerant, 660, { size: 42, font: 'serif', fill: SAFFRON }) + SEES.gerant.map((k, i) => { const x = 424 + (i % 2) * 334; const y = 722 + Math.floor(i / 2) * 218; return box(c, x, y, 324, 206, hue(k), 12) + star(c, x + 272, y + 50, 28, SAFFRON, PLASTER, 3) + one(c, x + 26, y + 60, t.col[k], 220, { size: 36, fill: '#fff' }) + one(c, x + 26, y + 158, t.val[k], 292, { size: t.val[k].length > 6 ? 46 : 78, fill: '#fff', font: 'serif' }); }).join(''),
  };
  RO_OPT.forEach((k) => { s += on(k, scr[k], ` data-screen="${k}"`); });
  return s + foot(c, t, 1244) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
export const lectureControls = (locale) => choice(words(locale).lecture, LE_OPT, LE_DEF);
export const triControls = (locale) => choice(words(locale).tri, TR_OPT, TR_DEF);
export const rolesControls = (locale) => choice(words(locale).roles, RO_OPT, RO_DEF);
export function chaisesControls(locale) {
  const w = words(locale).chaises;
  return { type: 'range', label: w.label, min: CH.min, max: CH.max, step: CH.step, default: CH.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function besoinsControls(locale) {
  const w = words(locale).besoins;
  return { type: 'toggles', label: w.label, options: BE_OPT.map((value, i) => ({ value, label: w.options[i], on: BE_DEF[value] })), readout: (v) => w.say(v) };
}
