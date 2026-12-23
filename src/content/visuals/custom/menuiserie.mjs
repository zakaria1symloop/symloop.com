// Bespoke animated figures for the 2027 post "Logiciel menuiserie aluminium et PVC en Algérie" (an aluminium or PVC
// joinery workshop: the measurement on a phone and the quote built frame by frame, the cutting sheet of one frame, the
// bar optimisation across an order, the workshop stages of one frame, and the fitting week with its snag list).
//  coverArt():    the cover; a sliding window draws itself stroke by stroke, and three bars fill with the cuts of one
//                 order, the offcut kept for the rack shown last.
//  releve():      the measurement of one opening on a phone (fields filled one by one, kept offline, then sent), the
//                 quote built opening by opening with a schematic of each frame, version 1 then version 2, and the
//                 client's acceptance stamped last. Animated.
//  coulissant():  reader-driven range (data-v, 1 000 to 2 400 mm in steps of 100): a two-sash sliding window redrawn at
//                 the width chosen, and its cutting sheet (each length = a dimension minus a deduction of the example).
//  debit():       reader-driven choice (data-choice: chassis, commande): the same sixteen cuts on bars of 6 000 mm,
//                 frame by frame or the whole order together, with the offcuts kept in the rack or lost, and the counts.
//  etapes():      reader-driven toggles (data-t-<stage>): six workshop stations in a row, the frame that builds up layer
//                 by layer (pieces, machining, assembly, glass, check stamp, QR label), its label and "ready to fit"
//                 (one class per combination, 64 of them, for the count).
//  pose():        the fitting week of two teams on four sites, a conflict flagged on Monday morning and the move that
//                 fixes it, the fitting report of one site and its three snag items. Animated.
// Every client, site, team, opening, dimension, deduction, time and count is a constructed example. No amount of money
// and no percentage. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity
// written on it; animated groups that only show at the start carry opacity 0, so the JPG shows the final state.
// No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, fmt, WV, W_MIN, W_MAX, W_STEP, W_DEF, HT, RULES, lens, BAR, KERF, KEEP_MIN, FRAMES, BARS, D_OPT, D_DEF, summary, S_KEYS, S_ON, PLAN, CONFLICT, MOVED } from './menuiserie-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#0F141A';
const DEEP = '#05070B';
const EDGE = '#36414E';
const ALU = '#B8C2CC';
const GLASS = '#8FD3FF';
const TEAL = '#4FD1C5';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';
const SKY = '#7DB8FF';
const PAPER = '#EDE8DC';
const STEEL_LINE = '#8F9BAA';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' || o.font === 'serif' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, p, fill, stroke = 'none', w = 2) => `<path d="${pts(c, p)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed, or more characters than a slot holds, is reported to globalThis.__mnOver
// (used by a check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__mnOver) globalThis.__mnOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const check = (str, chars) => { if (room(str) > chars && globalThis.__mnOver) globalThis.__mnOver.push(`>${chars} chars | ${str}`); };
const mid = (c, x, y, str, chars, o = {}) => { check(str, chars); return say(c, x, y, str, { size: 28, anchor: 'middle', ...o }); };
const one = (c, x, y, str, chars, o = {}) => { check(str, chars); return say(c, x, y, str, { size: 28, ...o }); };
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mv = (P, anim, inner, extra = '', attrs = '') => `<g class="${P}-mv" style="${extra}animation:${anim}"${attrs}>${inner}</g>`;
const panel = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });

// ── pictograms of this post ───────────────────────────────────────────────
// an arrow along x, from a to b, at height y (mirrored for Arabic by c.X)
const arrowX = (c, a, b, y, col, w = 4) => { const d = b > a ? -12 : 12; return seg(c, a, y, b, y, col, w) + path(c, [[b + d, y - 9], [b, y], [b + d, y + 9]], col, w); };
// a two-sash sliding window, outer box (x, y, w, h)
const slider = (c, x, y, w, h, col, k = 1) => {
  const m = x + w / 2; const g = 8 * k;
  let s = rect(c, x, y, w, h, { fill: DEEP, stroke: col, sw: 5 * k, r: 2 });
  s += rect(c, m - g, y + g, w / 2 - g + 2, h - 2 * g, { fill: tint(GLASS, 0.14), stroke: col, sw: 3 * k, r: 2 });
  s += rect(c, x + g, y + g, w / 2 - g + 2, h - 2 * g, { fill: tint(GLASS, 0.2), stroke: col, sw: 3 * k, r: 2 });
  const ay = y + h / 2; const len = Math.min(w / 5, 60 * k);
  return s + arrowX(c, x + w / 4 - len / 2, x + w / 4 + len / 2, ay, GLASS, 3 * k) + arrowX(c, x + (3 * w) / 4 + len / 2, x + (3 * w) / 4 - len / 2, ay, GLASS, 3 * k);
};
// a casement sash with the opening triangle: apex on the hinge side (`hinge` = 'start' or 'end' of the reading line)
const casement = (c, x, y, w, h, col, hinge = 'end') => {
  const hx = hinge === 'end' ? x + w : x; const ox = hinge === 'end' ? x : x + w;
  return rect(c, x, y, w, h, { fill: tint(GLASS, 0.16), stroke: col, sw: 3, r: 2 }) + path(c, [[ox, y], [hx, y + h / 2], [ox, y + h]], tint(GLASS, 0.9), 2, ' stroke-dasharray="6 5"');
};
// a QR-like square of modules, deterministic
const qr = (c, x, y, size, col) => {
  const n = 9; const u = size / n; let s = rect(c, x, y, size, size, { fill: PAPER, stroke: 'none', r: 3 });
  const eye = (i, j) => rect(c, x + i * u, y + j * u, 3 * u, 3 * u, { fill: 'none', stroke: col, sw: u * 0.8, r: 1 });
  s += eye(0, 0) + eye(6, 0) + eye(0, 6);
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    const corner = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
    if (!corner && ((i * 7 + j * 11 + i * j) % 3 === 0)) s += rect(c, x + i * u + 0.5, y + j * u + 0.5, u - 1, u - 1, { fill: col, stroke: 'none', r: 0 });
  }
  return s;
};
const FCOL = [TEAL, SKY, LILAC, CORAL];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'mn0'; const H = 670; const T = 10;
  const keys = [`@keyframes ${P}-draw{0%,4%{stroke-dashoffset:900}38%,100%{stroke-dashoffset:0}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the window, drawn stroke by stroke
  s += panel(c, 80, 392, 560, 250);
  const fx = 112; const fy = 420; const fw = 240; const fh = 180;
  s += mv(P, at('glass', 30), slider(c, fx, fy, fw, fh, ALU));
  s += mv(P, `${P}-draw ${T}s ease-in-out infinite`, `<path d="${pts(c, [[fx, fy], [fx + fw, fy], [fx + fw, fy + fh], [fx, fy + fh]])} Z" fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="900" stroke-dashoffset="0"/>`);
  s += one(c, 384, 448, t.frameTitle, 16, { fill: GOLD, weight: 500 });
  t.frameLines.forEach((l, k) => { s += mv(P, at(`fl${k}`, 36 + k * 6), one(c, 384, 500 + k * 46, l, 16, { fill: k === 2 ? C.fg : C.fg70, weight: k === 2 ? 500 : 300 })); });
  // the bars of one order
  s += panel(c, 670, 392, 450, 250) + one(c, 694, 432, t.barsTitle, 28, { fill: C.fg, weight: 500 });
  const k = 402 / BAR;
  BARS.commande.forEach((bar, r) => {
    const y = 452 + r * 38; let x = 694; let g = rect(c, 694, y, 402, 26, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 3 });
    bar.forEach(([f, p]) => { g += rect(c, x, y, p * k, 26, { fill: tint(FCOL[f], 0.6), stroke: FCOL[f], sw: 1.5, r: 2 }); x += (p + KERF) * k; });
    const o = BAR - (x - 694) / k;
    if (o >= KEEP_MIN) g += rect(c, x, y, o * k, 26, { fill: 'none', stroke: LIME, sw: 2.5, r: 2, dash: '5 4' });
    s += mv(P, at(`b${r}`, 48 + r * 8), g);
  });
  s += mv(P, at('bl', 74), one(c, 694, 584, t.barsLine, 28, { fill: C.fg70 })) + mv(P, at('kl', 80), one(c, 694, 624, t.keepLine, 28, { fill: LIME, weight: 500 }));
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the measurement on a phone, and the quote built frame by frame ────
export function releve(t, rtl) {
  const c = ctx(rtl); const P = 'mnr'; const H = 1366; const T = 16;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const early = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:1}${a + 2}%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the phone
  s += rect(c, 80, 206, 380, 840, { fill: PANEL, stroke: EDGE, sw: 3, r: 40 }) + rect(c, 230, 222, 80, 10, { fill: EDGE, stroke: 'none', r: 5 });
  s += one(c, 106, 290, t.phoneTitle, 23, { fill: C.fg, weight: 500 });
  s += mv(P, early('off', 44), rect(c, 106, 316, 328, 44, { fill: tint(GOLD, 0.14), stroke: GOLD, sw: 2, r: 22 }) + mid(c, 270, 348, t.offline, 22, { fill: GOLD, weight: 500 }), '', ' opacity="0"');
  s += mv(P, at('sent', 44), rect(c, 106, 316, 328, 44, { fill: tint(LIME, 0.14), stroke: LIME, sw: 2, r: 22 }) + mid(c, 270, 348, t.sent, 22, { fill: LIME, weight: 500 }));
  t.fields.forEach(([lab, val], i) => {
    const y = 410 + i * 86;
    s += one(c, 106, y, lab, 23, { fill: C.fg55 }) + seg(c, 106, y + 56, 434, y + 56, EDGE, 1.5);
    s += mv(P, at(`v${i}`, 4 + i * 5), one(c, 106, y + 38, val, 23, { fill: C.fg, weight: 500 }));
  });
  // from the phone to the quote
  s += mv(P, at('arrow', 46), arrowX(c, 468, 502, 640, GOLD, 4));
  // the quote, opening by opening
  s += panel(c, 510, 206, 610, 840) + one(c, 534, 256, t.quoteTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  t.tabs.forEach((l, k) => {
    const x = 534 + k * 216;
    s += rect(c, x, 280, 200, 44, { fill: 'none', stroke: EDGE, sw: 2, r: 8 }) + mid(c, x + 100, 312, l, 12, { fill: C.fg55 });
    const on = rect(c, x, 280, 200, 44, { fill: tint(GOLD, 0.16), stroke: GOLD, sw: 2, r: 8 }) + mid(c, x + 100, 312, l, 12, { fill: GOLD, weight: 500 });
    s += k === 0 ? mv(P, early('t0', 70), on, '', ' opacity="0"') : mv(P, at('t1', 70), on);
  });
  const mini = [
    (x, y) => slider(c, x, y + 30, 120, 90, ALU, 0.6),
    (x, y) => rect(c, x + 25, y + 5, 70, 140, { fill: DEEP, stroke: ALU, sw: 3, r: 2 }) + rect(c, x + 31, y + 11, 58, 28, { fill: tint(GLASS, 0.2), stroke: ALU, sw: 2, r: 1 }) + mid(c, x + 60, y + 35, 'F', 2, { fill: C.fg55 }) + casement(c, x + 31, y + 45, 58, 94, ALU, 'end'),
    (x, y) => rect(c, x + 20, y + 2, 80, 146, { fill: DEEP, stroke: ALU, sw: 3, r: 2 }) + casement(c, x + 25, y + 7, 34, 136, ALU, 'start') + casement(c, x + 61, y + 7, 34, 136, ALU, 'end'),
  ];
  t.lines.forEach(([name, dims, more], i) => {
    const y0 = 344 + i * 204;
    let g = rect(c, 526, y0, 578, 190, { fill: DEEP, stroke: i === 1 ? GOLD : EDGE, sw: 2, r: 10 }) + mini[i](542, y0 + 20);
    g += one(c, 684, y0 + 50, name, 29, { fill: C.fg, weight: 500 }) + one(c, 684, y0 + 142, more, 29, { fill: i === 1 ? GOLD : C.fg70 });
    if (i < 2) g += one(c, 684, y0 + 96, dims, 29, { fill: C.fg70 });
    s += mv(P, at(`l${i}`, 50 + i * 6), g);
    if (i === 2) {
      s += mv(P, early('o3a', 70), one(c, 684, y0 + 96, dims, 29, { fill: C.fg70 }), '', ' opacity="0"');
      s += mv(P, at('o3b', 70), one(c, 684, y0 + 96, t.changed, 16, { fill: GOLD, weight: 500 }) + say(c, 1090, y0 + 96, t.was, { size: 28, fill: C.fg55, anchor: 'end' }));
    }
  });
  s += mv(P, at('ok', 82), rect(c, 534, 966, 562, 56, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2.5, r: 28 }) + tick(c, 572, 994, LIME, 4, 0.9) + mid(c, 830, 1004, t.accepted, 34, { fill: LIME, weight: 500 }));
  // what the quote keeps
  s += panel(c, 80, 1066, 1040, 160);
  t.notes.forEach((l, k) => { s += circle(c, 112, 1102 + k * 46, 7, { fill: [GOLD, GOLD, LIME][k] }) + one(c, 132, 1112 + k * 46, l, 68, { fill: C.fg }); });
  s += foot(c, t, 1226 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one sliding window, redrawn at the width chosen ────────────────────
export function coulissant(t, rtl, v0 = W_DEF) {
  const c = ctx(rtl); const P = 'mnc'; const H = 1350;
  const css = [`.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`];
  WV.forEach((v) => css.push(`div[data-v="${v}"]>svg .${P}-v${v}{opacity:1}`));
  const at = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  const K = 0.2; const CX = 400; const Y0 = 340; const FH = (HT - 10) * K;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 460) + one(c, 104, 252, t.drawTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  WV.forEach((v) => {
    const fw = (v - 10) * K; const x0 = CX - fw / 2; const xr = x0 + fw;
    let g = seg(c, x0, 316, xr, 316, GOLD, 2) + seg(c, x0, 306, x0, 326, GOLD, 2) + seg(c, xr, 306, xr, 326, GOLD, 2) + mid(c, CX, 300, t.dorm(v - 10), 10, { fill: GOLD, weight: 500 });
    g += slider(c, x0, Y0, fw, FH, ALU);
    g += seg(c, xr + 24, Y0, xr + 24, Y0 + FH, STEEL_LINE, 2) + seg(c, xr + 14, Y0, xr + 34, Y0, STEEL_LINE, 2) + seg(c, xr + 14, Y0 + FH, xr + 34, Y0 + FH, STEEL_LINE, 2);
    g += one(c, xr + 40, Y0 + FH / 2 + 10, t.dorm(HT - 10), 8, { fill: C.fg70 });
    g += mid(c, CX, 628, t.tableau(v), 26, { fill: C.fg, weight: 500 });
    s += at(v, g, ` data-width="${v}"`);
  });
  s += rect(c, 830, 280, 266, 320, { fill: DEEP, stroke: EDGE, sw: 2, r: 10, dash: '6 5' }) + put(c, 848, 324, t.boxTitle, 230, 28, 2, 36, { fill: GOLD, weight: 500 }) + put(c, 848, 412, t.box, 230, 28, 5, 36, { fill: C.fg70 });
  // the cutting sheet
  s += panel(c, 80, 690, 1040, 520);
  WV.forEach((v) => { s += at(v, one(c, 104, 736, t.sheetTitle(v), 40, { size: 30, fill: C.fg, weight: 500 })); });
  const CXS = [104, 452, 540];
  t.cols.forEach((l, k) => { s += k < 3 ? one(c, CXS[k], 786, l, 10, { fill: C.fg55 }) : say(c, 1096, 786, l, { size: 28, fill: C.fg55, anchor: 'end' }); });
  s += seg(c, 104, 806, 1096, 806, EDGE, 2);
  RULES.forEach((r, i) => {
    const y = 846 + i * 56; const varies = r[2] === 'L';
    s += one(c, 104, y, t.pieces[i], 23, { fill: i > 3 ? GLASS : C.fg }) + one(c, 452, y, t.qty(r[1]), 4, { fill: C.fg70 }) + one(c, 540, y, t.rules[i], 12, { fill: C.fg70 }) + seg(c, 104, y + 18, 1096, y + 18, EDGE, 1, ' stroke-dasharray="3 6"');
    WV.forEach((v) => { s += at(v, say(c, 1096, y, t.mm(lens(v)[r[0]]), { size: 28, fill: varies ? GOLD : C.fg, anchor: 'end', weight: 500 }), ` data-piece="${r[0]}" data-mm="${lens(v)[r[0]]}"`); });
  });
  WV.forEach((v) => { s += at(v, one(c, 104, 1184, t.total(v), 24, { size: 30, fill: GOLD, weight: 500 }) + say(c, 1096, 1184, t.glass(v), { size: 28, fill: GLASS, anchor: 'end', weight: 500 })); check(t.glass(v), 30); });
  s += foot(c, t, 1210 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the same cuts on bars, frame by frame or the whole order ───────────
export function debit(t, rtl, v0 = D_DEF) {
  const c = ctx(rtl); const P = 'mnd'; const H = 1270;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-18}}`];
  D_OPT.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  const BX = 240; const BW = 840; const K = BW / BAR;
  let s = top(c, t, H);
  D_OPT.forEach((v) => { s += when(v, put(c, 80, 178, t.lead[v], 1040, 28, 1, 0, { fill: C.fg })); });
  s += `<defs><pattern id="${P}-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${ROSE}" stroke-width="3" stroke-opacity="0.6"/></pattern></defs>`;
  s += panel(c, 80, 206, 1040, 690) + one(c, 104, 252, t.boardTitle, 44, { size: 30, fill: C.fg, weight: 500 });
  t.legend.forEach((l, k) => { const x = 104 + (k % 2) * 516; const y = 300 + Math.floor(k / 2) * 44; s += rect(c, x, y - 22, 26, 26, { fill: tint(FCOL[k], 0.6), stroke: FCOL[k], sw: 2, r: 4 }) + one(c, x + 38, y, l, 32, { fill: C.fg70 }); });
  D_OPT.forEach((v) => {
    const sm = summary(v); let g = '';
    for (let r = 0; r < 4; r += 1) {
      const y = 380 + r * 120; const bar = BARS[v][r];
      g += one(c, 104, y + 34, t.bar(r + 1), 9, { fill: bar ? C.fg : C.fg55, weight: 500 });
      if (!bar) { g += rect(c, BX, y, BW, 48, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '8 6' }) + mid(c, BX + BW / 2, y + 34, t.unused, 24, { fill: C.fg55 }); continue; }
      g += rect(c, BX, y, BW, 48, { fill: DEEP, stroke: EDGE, sw: 2, r: 6 });
      let x = BX;
      bar.forEach(([f, p]) => {
        const w = p * K;
        g += rect(c, x, y, w, 48, { fill: tint(FCOL[f], 0.5), stroke: FCOL[f], sw: 2, r: 3 });
        if (w >= 70) g += mid(c, x + w / 2, y + 34, t.num(p), 5, { fill: C.fg, weight: 500 });
        x += (p + KERF) * K;
      });
      const o = sm.offs[r]; const kept = o >= KEEP_MIN; const ow = o * K;
      g += rect(c, x, y, Math.max(ow, 3), 48, { fill: kept ? tint(LIME, 0.12) : `url(#${P}-hatch)`, stroke: kept ? LIME : ROSE, sw: 2.5, r: 3, dash: kept ? '7 5' : '' });
      g += one(c, BX, y + 86, kept ? t.kept(o, sm.cells[r]) : t.lost(o), 40, { fill: kept ? LIME : ROSE, weight: 500 });
    }
    s += when(v, g, ` data-option="${v}" data-bars="${sm.bars}" data-offcuts="${sm.offs.join('-')}"`);
  });
  // the counts
  s += panel(c, 80, 920, 1040, 210) + seg(c, 340, 944, 340, 1066, EDGE, 2) + seg(c, 600, 944, 600, 1066, EDGE, 2) + seg(c, 860, 944, 860, 1066, EDGE, 2);
  const CXS = [210, 470, 730, 990];
  t.counts.forEach((l, k) => { s += mid(c, CXS[k], 1046, l, 16, { fill: C.fg55 }); });
  D_OPT.forEach((v) => {
    const sm = summary(v); const vals = [sm.bars, sm.cuts, sm.kept.length, fmt(sm.total)]; const cols = [v === 'commande' ? LIME : GOLD, C.fg, LIME, v === 'commande' ? LIME : ROSE];
    s += when(v, vals.map((x, k) => say(c, CXS[k], 1000, fig(c, x), { size: 56, font: 'serif', fill: cols[k], anchor: 'middle' })).join(''), ` data-counts="${vals.join('|')}"`);
  });
  s += one(c, 104, 1100, t.same, 72, { fill: C.fg70 });
  s += foot(c, t, 1130 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. one frame through six workshop stages ──────────────────────────────
export function etapes(t, rtl, on0 = S_ON) {
  const c = ctx(rtl); const P = 'mne'; const H = 1140;
  const st0 = Object.fromEntries(S_KEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-pulse{0%,100%{opacity:1}50%{opacity:.5}}`];
  const sel = (on, off) => `div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg`;
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`${sel(on, off)} .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  const buckets = S_KEYS.map(() => []).concat([[]]);
  for (let m = 0; m < 1 << S_KEYS.length; m += 1) {
    const on = S_KEYS.filter((_, i) => m & (1 << i)); const off = S_KEYS.filter((k) => !on.includes(k));
    buckets[on.length].push(`${sel(on, off)} .${P}-n${on.length}`);
  }
  buckets.forEach((sels) => css.push(`${sels.join(',')}{opacity:1}`));
  const count = (n, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-n${n}"${extra} opacity="${n === on0.length ? 1 : 0}">${inner}</g>`;
  const ON = (k, inner, extra = '') => state([k], [], inner, extra);
  const OFF = (k, inner, extra = '') => state([], [k], inner, extra);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the six stations
  s += panel(c, 80, 206, 1040, 210);
  S_KEYS.forEach((k, i) => {
    const x = 98 + i * 170;
    if (i) s += seg(c, x - 14, 311, x, 311, EDGE, 3);
    s += OFF(k, rect(c, x, 226, 156, 170, { fill: DEEP, stroke: EDGE, sw: 2, r: 12, dash: '6 5' }) + circle(c, x + 30, 262, 20, { fill: 'none', stroke: EDGE, sw: 2 }) + mid(c, x + 30, 272, fig(c, i + 1), 1, { fill: C.fg55 }) + one(c, x + 14, 322, t.stages[i], 9, { fill: C.fg70 }) + one(c, x + 14, 370, t.todo, 9, { fill: GOLD }));
    s += ON(k, rect(c, x, 226, 156, 170, { fill: tint(LIME, 0.12), stroke: LIME, sw: 2.5, r: 12 }) + circle(c, x + 30, 262, 20, { fill: LIME }) + tick(c, x + 30, 262, DEEP, 4, 0.75) + one(c, x + 14, 322, t.stages[i], 9, { fill: C.fg, weight: 500 }) + one(c, x + 14, 370, t.times[i], 9, { fill: LIME }), ` data-stage="${k}"`);
  });
  // the frame, layer by layer: 800 × 1 200 mm drawn 300 × 450
  s += panel(c, 80, 440, 620, 560);
  const X0 = 240; const Y0 = 490; const FW = 300; const FHt = 450; const TH = 24; const EX = 14;
  const bars = (e) => [rect(c, X0, Y0 - e, FW, TH, { fill: tint(ALU, 0.35), stroke: ALU, sw: 2, r: 2 }), rect(c, X0, Y0 + FHt - TH + e, FW, TH, { fill: tint(ALU, 0.35), stroke: ALU, sw: 2, r: 2 }), rect(c, X0 - e, Y0 + TH + (e ? 6 : 0), TH, FHt - 2 * TH - (e ? 12 : 0), { fill: tint(ALU, 0.35), stroke: ALU, sw: 2, r: 2 }), rect(c, X0 + FW - TH + e, Y0 + TH + (e ? 6 : 0), TH, FHt - 2 * TH - (e ? 12 : 0), { fill: tint(ALU, 0.35), stroke: ALU, sw: 2, r: 2 })].join('');
  s += state([], ['coupe', 'assemblage'], rect(c, X0, Y0, FW, FHt, { fill: 'none', stroke: EDGE, sw: 3, r: 2, dash: '10 8' }) + mid(c, X0 + FW / 2, Y0 + FHt / 2 + 10, t.stock, 18, { fill: C.fg55 }));
  s += state(['coupe'], ['assemblage'], bars(EX), ' data-layer="pieces"');
  s += ON('assemblage', bars(0) + [[X0, Y0], [X0 + FW, Y0], [X0, Y0 + FHt], [X0 + FW, Y0 + FHt]].map(([x, y]) => seg(c, x, y, x + (x === X0 ? TH : -TH), y + (y === Y0 ? TH : -TH), ALU, 2)).join('')
    + rect(c, X0 + 40, Y0 + 40, FW - 80, FHt - 80, { fill: 'none', stroke: ALU, sw: 10, r: 2 }) + rect(c, X0 + FW - 62, Y0 + FHt / 2 - 30, 12, 60, { fill: ALU, stroke: 'none', r: 4 }), ' data-layer="assembled"');
  const slots = (dy, dx) => [0.25, 0.5, 0.75].map((f) => rect(c, X0 + FW * f - 14, Y0 + FHt - TH / 2 - 4 + dy, 28, 8, { fill: DEEP, stroke: GOLD, sw: 1.5, r: 3 })).join('') + [-14, 14].map((d) => circle(c, X0 + FW - TH / 2 + dx, Y0 + FHt / 2 + d, 4, { fill: DEEP, stroke: GOLD, sw: 1.5 })).join('');
  s += state(['usinage', 'assemblage'], [], slots(0, 0), ' data-layer="machined"') + state(['usinage'], ['assemblage'], slots(EX, EX));
  s += ON('vitrage', rect(c, X0 + 52, Y0 + 52, FW - 104, FHt - 104, { fill: tint(GLASS, 0.3), stroke: GLASS, sw: 2, r: 2 }) + seg(c, X0 + 80, Y0 + 150, X0 + 150, Y0 + 80, tint(GLASS, 0.9), 3) + seg(c, X0 + 80, Y0 + 200, X0 + 200, Y0 + 80, tint(GLASS, 0.6), 3), ' data-layer="glass"');
  s += ON('controle', circle(c, X0 + FW + 62, Y0 + 60, 36, { fill: tint(LIME, 0.2), stroke: LIME, sw: 3 }) + mid(c, X0 + FW + 62, Y0 + 70, t.ok, 3, { fill: LIME, weight: 500 }), ' data-layer="check"');
  s += ON('emballage', qr(c, X0 + 14, Y0 + FHt - 120, 96, DEEP) + rect(c, X0 + 14, Y0 + FHt - 120, 96, 96, { fill: 'none', stroke: GOLD, sw: 2, r: 3 }), ' data-layer="label"');
  // the label and the answer
  s += panel(c, 724, 440, 396, 560) + one(c, 748, 486, t.labelTitle, 20, { fill: C.fg55 });
  s += rect(c, 748, 506, 348, 250, { fill: PAPER, stroke: 'none', r: 8 }) + qr(c, 768, 522, 84, DEEP);
  t.labelLines.forEach((l, k) => { s += k ? one(c, 768, 650 + (k - 1) * 42, l, 22, { fill: DEEP, weight: 400 }) : one(c, 872, 574, l, 15, { size: 30, fill: DEEP, weight: 600 }); });
  for (let n = 0; n <= S_KEYS.length; n += 1) {
    const ok = n === S_KEYS.length; const col = ok ? LIME : ROSE;
    s += count(n, say(c, 922, 850, t.done(n), { size: 56, font: 'serif', fill: ok ? LIME : GOLD, anchor: 'middle' }) + rect(c, 748, 884, 348, 52, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 26 }) + mid(c, 922, 920, ok ? t.go : t.stop, 22, { fill: col, weight: 500 }), ` data-done="${n}"`);
  }
  s += foot(c, t, 1000 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the fitting week, a conflict, and what is left to fit ──────────────
export function pose(t, rtl) {
  const c = ctx(rtl); const P = 'mnp'; const H = 1370; const T = 16;
  const keys = [`@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const early = (name, a, b = 0) => { keys.push(`@keyframes ${P}-${name}{0%${b ? `,${b}%` : ''}{opacity:${b ? 0 : 1}}${b ? `${b + 2}%,` : ''}${a}%{opacity:1}${a + 2}%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const SC = { A: TEAL, B: SKY, C: LIME, D: LILAC };
  const letter = (k) => t.sites[['A', 'B', 'C', 'D'].indexOf(k)][0];
  const SW = 82.6; const SX = (i) => 270 + i * SW; const RY = (r) => 364 + r * 92;
  const block = (r, k, a, b, o = {}) => rect(c, SX(a) + 4, RY(r) + 6, (b - a + 1) * SW - 8, 64, { fill: tint(o.col || SC[k], 0.28), stroke: o.col || SC[k], sw: 2.5, r: 8, dash: o.dash || '' }) + mid(c, SX(a) + ((b - a + 1) * SW) / 2, RY(r) + 49, letter(k), 2, { size: 32, fill: o.col || SC[k], weight: 500 });
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 600) + one(c, 104, 252, t.gridTitle, 44, { size: 30, fill: C.fg, weight: 500 });
  t.days.forEach((d, k) => { s += mid(c, SX(2 * k) + SW, 300, d, 11, { fill: C.fg, weight: 500 }); if (k) s += seg(c, SX(2 * k), 280, SX(2 * k), 548, EDGE, 2); });
  for (let i = 0; i < 10; i += 1) s += mid(c, SX(i) + SW / 2, 340, t.hours[i % 2], 5, { fill: C.fg55 });
  t.teams.forEach((l, r) => {
    s += one(c, 104, RY(r) + 48, l, 11, { fill: C.fg, weight: 500 });
    for (let i = 0; i < 10; i += 1) s += rect(c, SX(i) + 2, RY(r) + 2, SW - 4, 72, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 6 });
  });
  PLAN.forEach(([r, k, a, b]) => { s += block(r, k, a, b); });
  // the conflict: shown at the start, then moved; the JPG shows the state after the move
  s += mv(P, early('cf', 42), mv(P, `${P}-blink 1.2s ease-in-out infinite`, block(CONFLICT[0], CONFLICT[1], CONFLICT[2], CONFLICT[3], { col: ROSE, dash: '7 5' }) + rect(c, SX(2) - 2, RY(0) - 4, SW + 4, 176, { fill: 'none', stroke: ROSE, sw: 3, r: 10, dash: '8 6' })), '', ' opacity="0"');
  s += mv(P, at('mv', 44), block(MOVED[0], MOVED[1], MOVED[2], MOVED[3]));
  t.sites.forEach(([k, l], i) => { const x = 104 + (i % 2) * 516; const y = 602 + Math.floor(i / 2) * 44; const col = SC[['A', 'B', 'C', 'D'][i]]; s += rect(c, x, y - 22, 26, 26, { fill: tint(col, 0.4), stroke: col, sw: 2, r: 4 }) + one(c, x + 38, y, `${k} · ${l}`, 32, { fill: C.fg70 }); });
  t.alerts.forEach((l, k) => { s += circle(c, 112, 688 + k * 44, 7, { fill: k ? GOLD : ROSE }) + one(c, 132, 698 + k * 44, l, 68, { fill: k ? GOLD : ROSE, weight: 500 }); });
  s += mv(P, early('pr', 44, 20), circle(c, 112, 776, 7, { fill: GOLD }) + one(c, 132, 786, t.propose, 68, { fill: GOLD, weight: 500 }), '', ' opacity="0"');
  s += mv(P, at('fx', 44), circle(c, 112, 776, 7, { fill: LIME }) + tick(c, 112, 776, DEEP, 2, 0.4) + one(c, 132, 786, t.fixed, 68, { fill: LIME, weight: 500 }));
  // the fitting report of site B
  s += panel(c, 80, 830, 500, 400) + one(c, 104, 876, t.reportTitle, 32, { size: 30, fill: C.fg, weight: 500 });
  t.report.forEach(([l, v], i) => {
    const y = 940 + i * 66; const col = i === 1 ? ROSE : i === 0 ? LIME : C.fg;
    s += mv(P, at(`r${i}`, 50 + i * 3), one(c, 104, y, l, 18, { fill: C.fg70 }) + say(c, 556, y, v, { size: 28, fill: col, anchor: 'end', weight: 500 }) + seg(c, 104, y + 22, 556, y + 22, EDGE, 1.5));
    check(v, 9);
  });
  s += mv(P, at('sig', 62), `<path d="M ${r1(c.X(130))} 1196 C ${r1(c.X(160))} 1160 ${r1(c.X(190))} 1210 ${r1(c.X(220))} 1182 S ${r1(c.X(270))} 1160 ${r1(c.X(300))} 1192" fill="none" stroke="${LIME}" stroke-width="3.5" stroke-linecap="round"/>`);
  // the snag list
  s += panel(c, 604, 830, 516, 400) + one(c, 628, 876, t.snagTitle, 32, { size: 30, fill: C.fg, weight: 500 });
  t.snags.forEach((l, i) => {
    const y0 = 900 + i * 76;
    s += mv(P, at(`s${i}`, 66 + i * 3), rect(c, 620, y0, 484, 64, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, 640, y0 + 42, l, 21, { fill: C.fg, weight: 500 }));
    s += mv(P, early(`so${i}`, 80, 66 + i * 3), rect(c, 944, y0 + 12, 144, 40, { fill: tint(ROSE, 0.16), stroke: ROSE, sw: 2, r: 20 }) + mid(c, 1016, y0 + 42, t.open, 10, { fill: ROSE, weight: 500 }), '', ' opacity="0"');
    s += mv(P, at(`sp${i}`, 80), rect(c, 944, y0 + 12, 144, 40, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 20 }) + mid(c, 1016, y0 + 42, t.planned, 10, { fill: LIME, weight: 500 }));
  });
  s += mv(P, at('sw', 82), one(c, 628, 1158, t.snagWhen, 34, { fill: LIME, weight: 500 })) + one(c, 628, 1202, t.snagClose, 34, { fill: GOLD });
  s += foot(c, t, 1230 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function coulissantControls(locale) {
  const t = words(locale).coulissant;
  return { type: 'range', label: t.label, min: W_MIN, max: W_MAX, step: W_STEP, default: W_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
export function debitControls(locale) {
  const t = words(locale).debit;
  return { type: 'choice', label: t.label, default: D_DEF, options: D_OPT.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(v) };
}
export function etapesControls(locale) {
  const t = words(locale).etapes;
  return { type: 'toggles', label: t.label, options: S_KEYS.map((value, i) => ({ value, label: t.options[i], on: S_ON.includes(value) })), readout: (st) => t.say(st) };
}
export { FRAMES };
