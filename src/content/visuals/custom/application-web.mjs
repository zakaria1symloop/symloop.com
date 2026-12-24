// Bespoke animated figures for the 2027 post "Créer une application web" (one truth for several people at the same moment).
// One world: the planning sheet of an equipment rental yard, drawn as a blueprint, with yellow machines pinned on it.
//  coverArt():   the cover; two trucks arrive for the same mini-excavator, two screens both say "free".
//  formes():     reader-driven toggles (data-t-google, -comptes, -terrain, -telephone): needs wired to a site, a web app, a mobile app.
//  roles():      reader-driven choice (data-choice: five people): the same machine, five screens on five devices.
//  double():     reader-driven choice (data-choice: meme, minute, chevauche, suite, coupe): two requests, one gate, one board.
//  lourd():      reader-driven range (data-v, 0 to 5): crates of 100 KB, and one square per second on three connections.
//  tranches():   reader-driven range (data-v, 1 to 6): the same number of boxes placed floor by floor, or bay by bay.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, FO_OPT, FO_DEF, form, combo, RO_OPT, RO_DEF, DO_OPT, DO_DEF, ASK_A, askB, outB, hourB, HOUR_A,
  LO, rows, weight, bits, secs, TA, usableLayers, usableSlices,
} from './application-web-strings.mjs';

export const STRINGS = DRAWN;

const BLUE = '#12407F'; const DEEP = '#0B2C5C'; const CHALK = '#EAF2FB'; const PALE = '#9CC3EA'; const YEL = '#FFC629'; const ORG = '#FF7A2F';
const RED = '#F0525A'; const GRN = '#3FC48F'; const INK = '#0A1D38'; const STEEL = '#5C7FAE';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '\u2066' + x + '\u2069';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u2066\u2069\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: YEL });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
// toggles: a group is shown when one of the conditions holds, e.g. when([{ comptes: 1 }, { google: 0 }], …)
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };

// ── shared drawings ───────────────────────────────────────────────────────
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const clock = (c, x, y, s, col) => circle(c, x, y, s, { stroke: col, sw: s * 0.24 }) + trail(c, [[x, y - s * 0.55], [x, y], [x + s * 0.4, y + s * 0.2]], col, s * 0.2);
// the blueprint: a blue sheet with a fine grid, a thin frame and four registration marks
function sheet(c, P, x, y, w, h) {
  return `<defs><pattern id="${P}-g" width="40" height="40" patternUnits="userSpaceOnUse" x="${x}" y="${y}"><path d="M 40 0 H 0 V 40" fill="none" stroke="rgba(234,242,251,0.09)" stroke-width="1.5"/></pattern></defs>`
    + box(c, x, y, w, h, BLUE, 6) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#${P}-g)"/>` + rect(c, x + 12, y + 12, w - 24, h - 24, { stroke: 'rgba(234,242,251,0.3)', sw: 2 })
    + [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].map(([a, b]) => seg(c, a - 9, b, a + 9, b, CHALK, 2) + seg(c, a, b - 9, a, b + 9, CHALK, 2)).join('');
}
// a mini-excavator looking towards the end side; (x, y) is the bottom left of its tracks, about 262 s wide and 178 s high
function digger(c, x, y, s, o = {}) {
  const p = (a, b) => [x + a * s, y - b * s]; const col = o.col || YEL; const dk = o.dark || INK; const gl = o.glass || CHALK;
  return box(c, x, y - 40 * s, 150 * s, 40 * s, dk, 20 * s) + [22, 57, 92, 127].map((d) => circle(c, x + d * s, y - 20 * s, 10 * s, { fill: STEEL })).join('')
    + box(c, x + 34 * s, y - 54 * s, 84 * s, 16 * s, STEEL, 3 * s)
    + trail(c, [p(112, 78), p(158, 158), p(214, 128)], col, 17 * s) + trail(c, [p(214, 128), p(226, 58)], col, 13 * s) + trail(c, [p(124, 96), p(160, 132)], CHALK, 6 * s) + trail(c, [p(170, 142), p(212, 112)], CHALK, 5 * s)
    + poly(c, [p(208, 62), p(244, 58), p(252, 30), p(230, 14), p(206, 28)], dk, dk, 4 * s) + [214, 226, 238].map((d) => seg(c, x + d * s, y - 22 * s, x + (d + 1) * s, y - 8 * s, STEEL, 5 * s)).join('')
    + poly(c, [p(0, 56), p(0, 92), p(14, 104), p(52, 104), p(52, 56)], col, col, 4 * s) + poly(c, [p(48, 56), p(48, 158), p(108, 158), p(122, 100), p(122, 56)], col, col, 4 * s) + poly(c, [p(60, 102), p(60, 146), p(100, 146), p(110, 102)], gl) + box(c, x + 40 * s, y - 170 * s, 78 * s, 10 * s, dk, 4 * s)
    + [66, 78, 90].map((d) => seg(c, x + 10 * s, y - d * s, x + 38 * s, y - d * s, dk, 3 * s)).join('') + circle(c, x + 158 * s, y - 158 * s, 6 * s, { fill: dk }) + circle(c, x + 214 * s, y - 128 * s, 6 * s, { fill: dk });
}
// an empty flatbed truck; it drives towards the end side (dir 1) or the start side (dir -1)
function flatbed(c, x, y, s, col, dir = 1) {
  const X = (a) => x + (dir > 0 ? a : 300 - a) * s; const b = (a, w, t, h, f, r = 4) => box(c, dir > 0 ? x + a * s : x + (300 - a - w) * s, y - t * s, w * s, h * s, f, r * s);
  return b(0, 206, 48, 14, col) + b(0, 296, 34, 10, INK) + [[30], [70], [244]].map(([a]) => circle(c, X(a), y - 18 * s, 18 * s, { fill: INK }) + circle(c, X(a), y - 18 * s, 7 * s, { fill: PALE })).join('')
    + poly(c, [[X(212), y - 34 * s], [X(212), y - 112 * s], [X(258), y - 112 * s], [X(290), y - 72 * s], [X(294), y - 34 * s]], col, col, 4 * s) + poly(c, [[X(228), y - 72 * s], [X(228), y - 100 * s], [X(254), y - 100 * s], [X(276), y - 72 * s]], INK);
}
const person = (c, x, y, s, col) => circle(c, x, y - 44 * s, 14 * s, { fill: col }) + `<path d="M ${r1(c.X(x) - 22 * s)} ${r1(y)} v ${r1(-6 * s)} a ${r1(22 * s)} ${r1(20 * s)} 0 0 1 ${r1(44 * s)} 0 v ${r1(6 * s)} Z" fill="${col}"/>`;
const wrench = (c, x, y, s, col) => trail(c, [[x - 24 * s, y + 24 * s], [x + 12 * s, y - 12 * s]], col, 11 * s) + `<path d="M ${r1(c.X(x + 12 * s))} ${r1(y - 34 * s)} a ${r1(17 * s)} ${r1(17 * s)} 0 1 ${c.rtl ? 0 : 1} ${r1((c.rtl ? -1 : 1) * 22 * s)} ${r1(22 * s)}" fill="none" stroke="${col}" stroke-width="${r1(10 * s)}" stroke-linecap="round"/>`;
const bars = (c, x, y, w, n, col, last = 0.6) => span(0, n - 1).map((i) => box(c, x, y + i * 24, i === n - 1 ? w * last : w, 10, col, 5)).join('');
const drum = (c, x, y, w, h, col, line) => `<path d="M ${r1(c.X(x) - w / 2)} ${y} v ${h} a ${w / 2} 20 0 0 0 ${w} 0 v ${-h} Z" fill="${col}"/><ellipse cx="${r1(c.X(x))}" cy="${y}" rx="${w / 2}" ry="20" fill="${col}" stroke="${line}" stroke-width="4"/><path d="M ${r1(c.X(x) - w / 2)} ${y} v ${h} a ${w / 2} 20 0 0 0 ${w} 0 v ${-h}" fill="none" stroke="${line}" stroke-width="4"/>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'aw0'; const H = 670; const css = KEYS(P);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + sheet(c, P, 0, 0, 1200, H);
  s += seg(c, 40, 610, 1160, 610, CHALK, 5) + span(0, 27).map((i) => seg(c, 60 + i * 40, 614, 42 + i * 40, 634, 'rgba(234,242,251,0.45)', 3)).join('');
  s += digger(c, 468, 606, 1.16);
  s += rect(c, 448, 392, 330, 222, { stroke: CHALK, sw: 3, dash: '10 10', r: 8 }) + mv(P, `${P}-b 2.4s ease-in-out infinite`, rect(c, 440, 384, 346, 238, { stroke: ORG, sw: 6, r: 14 }));
  s += flatbed(c, 74, 606, 1.12, PALE, 1) + flatbed(c, 804, 606, 1.12, ORG, -1);
  // the two screens which both say "free"
  [[118, 0, PALE], [900, 1, ORG]].forEach(([x, i, col]) => { s += box(c, x, 390, 212, 104, CHALK, 12) + box(c, x, 390, 212, 14, col, 6) + mid(c, x + 106, 440, t.branch[i], 200, { size: 32, fill: INK }) + mid(c, x + 106, 480, t.free, 200, { size: 36, fill: '#137A53', weight: 600 }); });
  s += one(c, 60, 78, t.eyebrow, 800, { fill: PALE, weight: 500 }) + one(c, 1140, 78, 'symloop.com', 240, { fill: PALE, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 178 + k * 98, l, 640, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, k) => { s += one(c, k ? 1140 : 60, 340, l, k ? 420 : 640, { size: 36, fill: k ? YEL : CHALK, anchor: k ? 'end' : 'start', weight: k ? 600 : 400 }); });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. four needs wired to three forms ────────────────────────────────────
export function formes(t, rtl, s0 = FO_DEF) {
  const c = ctx(rtl); const P = 'awf'; const H = 1190; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const ALL = span(0, 15).map((i) => Object.fromEntries(FO_OPT.map((o, j) => [o, (i >> j) & 1]))); const all = (f) => ALL.filter(f);
  s += sheet(c, P, 80, 166, 1040, 906);
  // the four needs
  const NW = 232; const nx = (i) => 108 + i * 251; const nm = (i) => nx(i) + NW / 2;
  FO_OPT.forEach((k, i) => {
    const words = (col) => t.need[k].map((l, j) => mid(c, nm(i), 232 + j * 40, l, 226, { size: 32, fill: col, weight: 600 })).join('');
    s += when([{ [k]: 0 }], rect(c, nx(i), 194, NW, 104, { stroke: STEEL, sw: 3, r: 10, dash: '9 9' }) + words(PALE));
    s += when([{ [k]: 1 }], box(c, nx(i), 194, NW, 104, YEL, 10) + words(INK) + circle(c, nm(i), 298, 11, { fill: CHALK }), ` data-need="${k}"`);
  });
  const FX = [262, 600, 938]; const wire = (p) => trail(c, p, YEL, 7) + `<g class="${P}-mv" style="animation:${P}-l 1.6s linear infinite">${trail(c, p, INK, 3, ' stroke-dasharray="4 20"')}</g>` + circle(c, p.at(-1)[0], p.at(-1)[1], 11, { fill: CHALK });
  s += when([{ google: 1 }], wire([[nm(0), 298], [nm(0), 350], [FX[0], 350], [FX[0], 404]])) + when([{ comptes: 1 }], wire([[nm(1), 298], [nm(1), 350], [560, 350], [560, 404]]));
  s += when([{ terrain: 1, telephone: 0 }], wire([[nm(2), 298], [nm(2), 350], [650, 350], [650, 404]])) + when([{ terrain: 1, telephone: 1 }], wire([[nm(2), 298], [nm(2), 350], [900, 350], [900, 404]]));
  s += when([{ telephone: 1 }], wire([[nm(3), 298], [nm(3), 404]]));
  // the three forms: a page, a window with two cursors, a phone
  const FY = 416; const draw = [
    (on) => box(c, FX[0] - 130, FY, 260, 200, on ? CHALK : 'none', 10, on ? CHALK : STEEL, 4, on ? '' : '10 10') + (on ? box(c, FX[0] - 130, FY, 260, 34, PALE, 10) + bars(c, FX[0] - 104, FY + 58, 126, 5, STEEL) + box(c, FX[0] + 42, FY + 56, 62, 62, YEL, 6) + circle(c, FX[0] + 62, FY + 148, 24, { stroke: ORG, sw: 8 }) + seg(c, FX[0] + 80, FY + 166, FX[0] + 102, FY + 186, ORG, 10) : bars(c, FX[0] - 90, FY + 74, 180, 4, STEEL)),
    (on) => box(c, FX[1] - 140, FY, 280, 200, on ? CHALK : 'none', 10, on ? CHALK : STEEL, 4, on ? '' : '10 10') + (on ? box(c, FX[1] - 140, FY, 280, 34, YEL, 10) + [0, 1, 2].map((i) => circle(c, FX[1] - 118 + i * 22, FY + 17, 6, { fill: INK })).join('') + digger(c, FX[1] - 86, FY + 180, 0.66) + [[-98, 60, ORG], [104, 66, BLUE]].map(([dx, dy, col]) => { const X = c.X(FX[1] + dx); return `<path d="M ${X} ${FY + dy} l 0 34 l 9 -8 l 7 15 l 8 -4 l -7 -14 l 12 -2 Z" fill="${col}"/>`; }).join('') : digger(c, FX[1] - 86, FY + 170, 0.66, { col: STEEL, dark: DEEP, glass: BLUE })),
    (on) => box(c, FX[2] - 62, FY - 4, 124, 208, on ? INK : 'none', 22, on ? INK : STEEL, 4, on ? '' : '10 10') + (on ? box(c, FX[2] - 50, FY + 14, 100, 168, CHALK, 10) + digger(c, FX[2] - 40, FY + 100, 0.32) + box(c, FX[2] - 36, FY + 122, 72, 34, ORG, 8) : digger(c, FX[2] - 36, FY + 124, 0.29, { col: STEEL, dark: DEEP, glass: BLUE })),
  ];
  ['S', 'W', 'M'].forEach((k, i) => {
    const lab = (col, col2) => mid(c, FX[i], 666, t.form[i][0], 330, { size: 35, font: 'serif', fill: col }) + mid(c, FX[i], 708, t.form[i][1], 320, { size: 32, fill: col2 });
    s += when(all((q) => form(q, k)), draw[i](1) + lab(C.fg, YEL), ` data-form="${k}"`) + when(all((q) => !form(q, k)), draw[i](0) + lab(PALE, STEEL === PALE ? CHALK : PALE));
  });
  // nothing asked: the plain page is suggested, no more
  s += when([{ google: 0, comptes: 0, terrain: 0, telephone: 0 }], rect(c, FX[0] - 146, FY - 16, 292, 232, { stroke: YEL, sw: 6, r: 18 }));
  // the local copy
  const pack = (x) => box(c, x - 118, 734, 236, 56, ORG, 10) + box(c, x - 26, 722, 52, 14, ORG, 6) + mid(c, x, 773, t.pack, 230, { size: 33, fill: INK, weight: 600 }) + mv(P, `${P}-b 2.2s ease-in-out infinite`, rect(c, x - 126, 726, 252, 72, { stroke: CHALK, sw: 4, r: 14 }));
  s += when([{ terrain: 1, telephone: 0 }], pack(FX[1]), ' data-pack="W"') + when([{ terrain: 1, telephone: 1 }], pack(FX[2]), ' data-pack="M"');
  // the database, shared by the forms that write in it
  const need = (q) => form(q, 'W') || form(q, 'M');
  const cable = (x, y0) => trail(c, [[x, y0], [x, 828], [600, 828], [600, 850]], PALE, 6);
  s += when(all((q) => form(q, 'S') && need(q)), cable(FX[0], 726)) + when(all((q) => form(q, 'W') && !(q.terrain && !q.telephone)), cable(FX[1], 726)) + when([{ terrain: 1, telephone: 0 }], cable(FX[1], 792)) + when([{ terrain: 0, telephone: 1 }], cable(FX[2], 726)) + when([{ terrain: 1, telephone: 1 }], cable(FX[2], 792));
  s += when(all(need), drum(c, 600, 870, 380, 48, CHALK, STEEL) + mid(c, 600, 920, t.base, 340, { size: 34, fill: INK, weight: 600 })) + when(all((q) => !need(q)), rect(c, 410, 858, 380, 76, { stroke: STEEL, sw: 3, r: 20, dash: '9 9' }));
  const COL = { O: PALE, S: CHALK, W: YEL, M: YEL, SW: GRN, SM: GRN, WM: GRN, SWM: ORG };
  Object.keys(t.v).forEach((k) => { s += when(all((q) => combo(q) === k), box(c, 110, 966, 980, 78, COL[k], 10) + mid(c, 600, 1018, t.v[k], 960, { size: 40, fill: INK, weight: 600 }), ` data-verdict="${k}"`); });
  return s + foot(c, t, 1126) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. one machine, five screens ──────────────────────────────────────────
export function roles(t, rtl, k0 = RO_DEF) {
  const c = ctx(rtl); const P = 'awr'; const H = 1210; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += sheet(c, P, 80, 166, 1040, 924);
  // the machine and its dimension lines
  s += one(c, 116, 232, t.kind, 300, { size: 38, font: 'serif', fill: C.fg }) + one(c, 116, 280, fig(c, 'MP-04'), 200, { size: 36, fill: YEL, weight: 600 });
  s += seg(c, 116, 640, 470, 640, CHALK, 4) + digger(c, 132, 638, 1.22) + seg(c, 132, 672, 452, 672, PALE, 2) + seg(c, 132, 662, 132, 682, PALE, 2) + seg(c, 452, 662, 452, 682, PALE, 2);
  // what each person puts on the machine
  s += on('comptoir', seg(c, 176, 372, 176, 470, CHALK, 3) + box(c, 128, 330, 104, 92, CHALK, 8) + box(c, 128, 330, 104, 24, ORG, 8) + [0, 1, 2, 3, 4, 5].map((i) => box(c, 140 + (i % 3) * 30, 366 + Math.floor(i / 3) * 26, 20, 16, i < 2 ? ORG : PALE, 3)).join(''));
  s += on('atelier', circle(c, 326, 446, 46, { stroke: ORG, sw: 7 }) + seg(c, 326, 400, 326, 360, ORG, 5) + wrench(c, 326, 330, 1, ORG) + mv(P, `${P}-b 1.8s ease-in-out infinite`, circle(c, 326, 446, 58, { stroke: YEL, sw: 5 })));
  s += on('chauffeur', box(c, 108, 640, 360, 18, ORG, 4) + [150, 200, 410].map((x) => circle(c, x, 676, 22, { fill: INK }) + circle(c, x, 676, 9, { fill: PALE })).join('') + `<path d="M ${c.X(180)} 420 c -44 -52 -34 -92 0 -92 c 34 0 44 40 0 92 Z" fill="${ORG}"/>` + circle(c, 180, 360, 12, { fill: CHALK }));
  s += on('gerant', [44, 72, 34, 88].map((h, i) => box(c, 126 + i * 34, 404 - h, 24, h, i === 3 ? YEL : PALE, 3)).join('') + seg(c, 118, 408, 262, 408, CHALK, 4));
  s += on('client', box(c, 128, 296, 84, 104, CHALK, 6) + bars(c, 142, 316, 56, 3, STEEL) + tick(c, 186, 384, 12, GRN, 7) + rect(c, 110, 412, 370, 240, { stroke: CHALK, sw: 4, r: 12, dash: '12 10' }));
  // the device of each person
  const DX = 800; const dev = { comptoir: [560, 0], gerant: [560, 0], atelier: [510, 1], chauffeur: [430, 2], client: [430, 2] };
  RO_OPT.forEach((k) => {
    const [w, kind] = dev[k]; const [head, lines, acts, no] = t.s[k]; const x = DX - w / 2; const y = 200; const h = 520; const pad = kind ? 22 : 14; const HD = { comptoir: YEL, atelier: ORG, chauffeur: PALE, gerant: GRN, client: CHALK }[k];
    let g = box(c, x, y, w, h, INK, kind === 2 ? 44 : 18) + box(c, x + pad, y + pad, w - pad * 2, h - pad * 2, CHALK, kind === 2 ? 26 : 8) + box(c, x + pad, y + pad, w - pad * 2, 80, HD, kind === 2 ? 26 : 8) + box(c, x + pad, y + pad + 50, w - pad * 2, 30, HD) + one(c, x + pad + 24, y + pad + 56, head, w - 90, { size: 40, font: 'serif', fill: INK });
    if (k === 'client') g += seg(c, x + pad, y + pad + 80, x + w - pad, y + pad + 80, STEEL, 3);
    if (!kind) g += poly(c, [[x - 24, y + h + 24], [x + 10, y + h - 4], [x + w - 10, y + h - 4], [x + w + 24, y + h + 24]], STEEL);
    lines.forEach((l, i) => { const ly = y + pad + 142 + i * 60; g += box(c, x + pad + 24, ly - 26, 10, 32, i === 0 ? ORG : STEEL, 3) + one(c, x + pad + 48, ly, l, w - pad * 2 - 56, { size: 33, fill: INK, weight: i ? 400 : 600 }); });
    const bw = (w - pad * 2 - 64) / 2; acts.forEach((a, i) => { const bx = x + pad + 22 + i * (bw + 20); g += box(c, bx, y + 372, bw, 74, i ? 'none' : BLUE, 12, BLUE, 4) + mid(c, bx + bw / 2, y + 421, a, bw, { size: 32, fill: i ? BLUE : CHALK, weight: 600 }); });
    s += on(k, g + mv(P, `${P}-b 2.2s ease-in-out infinite`, rect(c, x + pad + 14, y + 364, bw + 16, 90, { stroke: ORG, sw: 5, r: 18 })) + box(c, 116, 764, 968, 80, DEEP, 10, RED, 3) + cross(c, 160, 804, 13, RED, 7) + one(c, 200, 817, no, 860, { size: 38, fill: C.fg, weight: 500 }), ` data-role="${k}"`);
  });
  // the five people, all wired to the same machine file
  s += seg(c, 194, 886, 1006, 886, PALE, 4);
  RO_OPT.forEach((k, i) => { const x = 194 + i * 203; s += seg(c, x, 886, x, 912, PALE, 4) + on(RO_OPT.filter((o) => o !== k), person(c, x, 990, 1, STEEL) + mid(c, x, 1036, t.who[i], 200, { size: 32, fill: PALE })) + on(k, box(c, x - 96, 906, 192, 150, YEL, 12) + person(c, x, 990, 1.1, INK) + mid(c, x, 1036, t.who[i], 190, { size: 33, fill: INK, weight: 600 })); });
  return s + foot(c, t, 1146) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. two clicks, one gate, one board ────────────────────────────────────
export function double(t, rtl, k0 = DO_DEF) {
  const c = ctx(rtl); const P = 'awd'; const H = 1210; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += sheet(c, P, 80, 166, 1040, 924); const REF = DO_OPT.filter((k) => outB(k) === 'no');
  // two screens
  const SX = [112, 728]; const SW = 360; const screen = (i, hour, ask, res, col) => box(c, SX[i], 200, SW, 250, INK, 16) + box(c, SX[i] + 12, 212, SW - 24, 226, CHALK, 8) + box(c, SX[i] + 12, 212, SW - 24, 66, i ? ORG : YEL, 8) + one(c, SX[i] + 34, 257, t.branch[i], 160, { size: 36, font: 'serif', fill: INK }) + (hour ? one(c, SX[i] + SW - 34, 256, fig(c, hour), 150, { size: 32, fill: INK, anchor: 'end', weight: 600 }) : clock(c, SX[i] + SW - 54, 245, 19, INK)) + one(c, SX[i] + 34, 326, ask, 310, { size: 34, fill: INK }) + box(c, SX[i] + 28, 356, SW - 56, 66, col, 10) + mid(c, SX[i] + SW / 2, 401, res, 306, { size: 32, fill: INK, weight: 600 });
  s += screen(0, HOUR_A, t.askA, t.okA, GRN);
  DO_OPT.forEach((k) => { const o = outB(k); s += on(k, screen(1, hourB(k), t.ask[k], t.out[k], o === 'ok' ? GRN : o === 'no' ? RED : PALE)); });
  // the gate in the middle: one request at a time
  const flow = (a, b, col) => `<g class="${P}-mv" style="animation:${P}-l 1.3s linear infinite">${trail(c, [[a, 330], [b, 330]], col, 8, ' stroke-dasharray="4 20"')}</g>`;
  s += flow(486, 528, YEL) + drum(c, 600, 266, 124, 130, CHALK, STEEL) + mid(c, 600, 452, t.base, 220, { size: 34, fill: C.fg, weight: 600 }) + box(c, 562, 304, 76, 32, YEL, 5) + tick(c, 600, 320, 10, INK, 5);
  s += on(REF, flow(714, 676, ORG) + box(c, 562, 350, 76, 32, RED, 5) + cross(c, 600, 366, 8, INK, 5)) + on('suite', flow(714, 676, ORG) + box(c, 562, 350, 76, 32, ORG, 5) + tick(c, 600, 366, 10, INK, 5));
  s += on('coupe', cross(c, 696, 330, 13, RED, 8) + rect(c, 562, 350, 76, 32, { stroke: STEEL, sw: 3, r: 5, dash: '6 6' }));
  // the board: five days, two machines
  const BX = 266; const DW = 164; const BY = 500; const RH = 128;
  s += box(c, 112, BY, 976, 70, DEEP, 6) + t.days.map((d, i) => mid(c, BX + i * DW + DW / 2, BY + 47, d, DW, { size: 35, fill: CHALK, weight: 500 })).join('');
  s += [0, 1].map((r) => rect(c, 112, BY + 70 + r * RH, 976, RH, { stroke: STEEL, sw: 3 }) + digger(c, 142, BY + 152 + r * RH, 0.4) + mid(c, 190, BY + 187 + r * RH, fig(c, r ? 'MP-07' : 'MP-04'), 140, { size: 32, fill: C.fg, weight: 600 })).join('') + span(0, 4).map((i) => seg(c, BX + i * DW, BY + 70, BX + i * DW, BY + 70 + 2 * RH, STEEL, 2)).join('');
  const tag = (r, d, col, str, o = {}) => { const x = BX + d[0] * DW + 8; const w = (d[1] - d[0] + 1) * DW - 16; const y = BY + 84 + r * RH + (o.dy || 0); const h = o.h || 100; return rect(c, x, y, w, h, { fill: o.ghost ? (o.bg || 'none') : col, stroke: col, sw: 5, r: 8, dash: o.ghost ? '12 10' : '' }) + mid(c, x + w / 2, y + h / 2 + 12, str, w - 16, { size: 34, fill: o.ghost ? col : INK, weight: 600 }); };
  s += tag(0, ASK_A, YEL, '') + mid(c, BX + DW / 2 + 4, BY + 146, t.branch[0], 150, { size: 34, fill: INK, weight: 600 });
  REF.forEach((k) => { const d = askB(k); const x0 = BX + Math.max(d[0], 0) * DW + 14; const x1 = BX + (Math.min(d[1], 1) + 1) * DW - 14; const y0 = BY + 90; const y1 = BY + 178;
    s += on(k, (k === 'chevauche' ? tag(0, d, RED, '', { ghost: 1, dy: -6, h: 112 }) + mid(c, BX + 2.5 * DW, BY + 146, t.branch[1], 150, { size: 34, fill: RED, weight: 600 }) : tag(0, d, RED, '', { ghost: 1, dy: -6, h: 112 })) + cross(c, BX + (k === 'meme' ? 1.25 : k === 'minute' ? 1.72 : 1.5) * DW, y0 + 44, 18, RED, 9) + mv(P, `${P}-b 1.6s ease-in-out infinite`, rect(c, x0 - 16, y0 - 22, x1 - x0 + 32, y1 - y0 + 44, { stroke: CHALK, sw: 5, r: 14 })), ` data-refus="${k}"`); });
  s += on(REF.filter((k) => k !== 'chevauche'), tag(1, [0, 1], GRN, t.offer, { ghost: 1, bg: BLUE })) + on('chevauche', tag(1, [1, 2], GRN, t.offer, { ghost: 1, bg: BLUE })) + on('suite', tag(0, askB('suite'), ORG, t.branch[1]) + mid(c, BX + 0.5 * DW, BY + 146 + RH, t.free, 160, { size: 34, fill: PALE })) + on('coupe', tag(1, [0, 1], PALE, t.free, { ghost: 1, bg: BLUE }));
  s += on('coupe', tag(0, askB('coupe'), PALE, '', { ghost: 1, dy: -6, h: 112 }) + clock(c, BX + 2 * DW + 44, BY + 134, 26, PALE));
  // the sentence that matters in this case
  DO_OPT.forEach((k) => { const o = outB(k); const col = o === 'ok' ? GRN : o === 'no' ? YEL : PALE; s += on(k, box(c, 112, 866, 976, 92, col, 10) + mid(c, 600, 925, t.told[k], 960, { size: 40, fill: INK, weight: 600 }), ` data-moment="${k}"`); });
  // two trucks: the ones that leave with a machine
  s += flatbed(c, 150, 1070, 0.74, YEL, 1) + digger(c, 158, 1036, 0.38) + on('suite', flatbed(c, 760, 1070, 0.74, ORG, 1) + digger(c, 768, 1036, 0.38)) + on(REF, flatbed(c, 760, 1070, 0.74, ORG, 1) + `<g opacity="0.55">${digger(c, 768, 1036, 0.38, { col: GRN })}</g>`) + on('coupe', flatbed(c, 760, 1070, 0.74, STEEL, 1)) + seg(c, 112, 1072, 1088, 1072, CHALK, 3);
  return s + foot(c, t, 1146) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. crates to carry, seconds to wait ───────────────────────────────────
export function lourd(t, rtl, v0 = LO.def) {
  const c = ctx(rtl); const P = 'awl'; const H = 1210; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(LO.min, LO.max); let s = top(c, t, H); const f = nf[rtl ? 'ar' : t.kb === 'ko' ? 'fr' : 'en'];
  s += sheet(c, P, 80, 166, 1040, 924) + seg(c, 100, 516, 1100, 516, CHALK, 4);
  // the crates: ten to a row, one crate for 100 KB, and the machine that has to carry them
  s += digger(c, 112, 514, 1.05);
  vs.forEach((v, j) => { const a = j ? weight(j - 1) / 100 : 0; s += show(vs.filter((z) => z >= v), span(a, weight(v) / 100 - 1).map((i) => { const x = 408 + (i % 10) * 67; const y = 458 - Math.floor(i / 10) * 60; return box(c, x, y, 59, 54, [ORG, YEL, PALE, CHALK][Math.floor(i / 10)], 4) + seg(c, x + 8, y + 10, x + 51, y + 44, INK, 3); }).join(''), ` data-crates="${weight(v) / 100 - a}"`); });
  vs.forEach((v) => { s += show([v], one(c, 116, 244, `${f(weight(v))}`, 200, { size: 66, font: 'serif', fill: C.fg }).replace(/>([^<]*)<\/text>$/, (m, n) => `>${c.rtl ? iso(n + ' ' + t.kb) : n + ' ' + t.kb}</text>`) + one(c, 1084, 240, t.rows(f(rows(v))), 560, { size: 36, fill: YEL, anchor: 'end' }) + one(c, 116, 566, fig(c, `${f(weight(v))} × 8 = ${f(bits(v))}`), 500, { size: 38, fill: C.fg, weight: 600 }) + one(c, 1084, 566, t.kbit, 200, { size: 36, fill: PALE, anchor: 'end' }), ` data-kb="${weight(v)}"`); });
  // three connections, one square per second, 32 squares to a row
  const COL = [RED, YEL, GRN]; const Q = 30.2;
  LO.speed.forEach((sp, i) => {
    const y = [604, 768, 896][i]; const sq = (n) => [116 + (n % 32) * Q, y + 62 + Math.floor(n / 32) * 34];
    s += one(c, 116, y + 44, t.net[i], 400, { size: 36, font: 'serif', fill: C.fg }) + one(c, 560, y + 44, fig(c, `${f(sp)} kb/s`), 260, { size: 33, fill: PALE });
    s += span(0, i === 0 ? 63 : i === 1 ? 31 : 31).map((n) => { const [x, yy] = sq(n); return rect(c, x, yy, 25, 27, { stroke: 'rgba(156,195,234,0.28)', sw: 1.5, r: 3 }); }).join('');
    vs.forEach((v) => { const n = secs(v, i); const full = Math.floor(n); const part = n - full; let g = span(0, full - 1).map((k) => { const [x, yy] = sq(k); return box(c, x, yy, 25, 27, COL[i], 3); }).join(''); if (part > 0.001) { const [x, yy] = sq(full); g += box(c, x, yy, Math.max(4, 25 * part), 27, COL[i], 2); }
      s += show([v], g + one(c, 1084, y + 46, c.rtl ? `${iso(f(n))} ${t.unit}` : `${f(n)} ${t.unit}`, 180, { size: 46, font: 'serif', fill: COL[i], anchor: 'end' }), ` data-net="${i}" data-sec="${n}"`); });
    const run = `<g class="${P}-mv" style="animation:${P}-b ${[3.2, 1.8, 0.9][i]}s ease-in-out infinite" opacity="0">${rect(c, 113, y + 59, 31, 33, { stroke: CHALK, sw: 3, r: 5 })}</g>`; s += run;
  });
  s += box(c, 116, 1030, 30, 26, ORG, 4) + one(c, 162, 1055, t.key[0], 420, { size: 32, fill: CHALK }) + box(c, 600, 1030, 25, 27, YEL, 3) + one(c, 642, 1055, t.key[1], 440, { size: 32, fill: CHALK });
  return s + foot(c, t, 1148) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. floor by floor, or bay by bay ──────────────────────────────────────
export function tranches(t, rtl, v0 = TA.def) {
  const c = ctx(rtl); const P = 'awt'; const H = 1345; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(TA.min, TA.max); let s = top(c, t, H);
  s += sheet(c, P, 80, 166, 1040, 1056);
  const GX = [116, 636]; const BW = 74; const FH = 96; const Y0 = 640; const FC = [PALE, YEL, ORG];
  const cellAt = { 0: (n) => ({ fl: Math.floor((n - 1) / 2), bays: span(0, 2).map((i) => i + ((n - 1) % 2) * 3) }) };
  [0, 1].forEach((g) => {
    s += mid(c, GX[g] + 222, 236, t.name[g], 440, { size: 42, font: 'serif', fill: g ? YEL : CHALK });
    // the empty scaffold
    s += seg(c, GX[g] - 14, Y0, GX[g] + 458, Y0, CHALK, 5) + span(0, 6).map((i) => seg(c, GX[g] + i * BW, Y0, GX[g] + i * BW, Y0 - 3 * FH - 12, STEEL, 5)).join('') + span(1, 3).map((r) => seg(c, GX[g], Y0 - r * FH, GX[g] + 6 * BW, Y0 - r * FH, STEEL, 4)).join('');
    vs.forEach((n) => {
      const cells = g ? span(0, 2).map((fl) => [n - 1, fl]) : cellAt[0](n).bays.map((b) => [b, cellAt[0](n).fl]);
      const body = cells.map(([b, fl]) => { const x = GX[g] + b * BW + 7; const y = Y0 - (fl + 1) * FH + 7; return box(c, x, y, BW - 14, FH - 14, FC[fl], 5) + (fl === 0 ? bars(c, x + 9, y + 18, 42, 3, BLUE, 0.6) : fl === 1 ? tick(c, x + 30, y + 40, 15, INK, 7) : box(c, x + 10, y + 16, 40, 34, INK, 4) + box(c, x + 18, y + 60, 24, 8, INK, 3)); }).join('');
      s += show(vs.filter((v) => v >= n), body, ` data-cells="${g}:${cells.length}"`);
      s += show([n], mv(P, `${P}-b 1.8s ease-in-out infinite`, cells.map(([b, fl]) => rect(c, GX[g] + b * BW + 2, Y0 - (fl + 1) * FH + 2, BW - 4, FH - 4, { stroke: C.fg, sw: 5, r: 8 })).join('')));
    });
    // somebody stands on a bay that is complete: this job can be used
    const use = g ? usableSlices : usableLayers;
    span(1, 6).forEach((j) => {
      const yes = vs.filter((v) => use(v) >= j); const no = vs.filter((v) => use(v) < j); const x = GX[g] + (j - 1) * BW + BW / 2; const y = 766 + (j - 1) * 54;
      s += show(yes, `<g class="${P}-mv" style="animation:${P}-u ${1.8 + j * 0.15}s ease-in-out infinite">${person(c, x, Y0 - 3 * FH - 6, 0.9, GRN)}</g>` + circle(c, GX[g] + 16, y - 11, 19, { fill: GRN }) + tick(c, GX[g] + 16, y - 12, 9, INK, 5) + one(c, GX[g] + 52, y, t.jobs[j - 1], 420, { size: 35, fill: C.fg, weight: 500 }), ` data-use="${g}"`);
      s += show(no, circle(c, GX[g] + 16, y - 11, 17, { stroke: STEEL, sw: 4 }) + one(c, GX[g] + 52, y, t.jobs[j - 1], 420, { size: 35, fill: 'rgba(156,195,234,0.55)' }));
    });
    vs.forEach((v) => { const n = use(v); s += show([v], box(c, GX[g], 1072, 446, 66, n ? GRN : DEEP, 10, n ? GRN : RED, 4) + mid(c, GX[g] + 223, 1117, t.use(n), 440, { size: 35, fill: n ? INK : C.fg, weight: 600 })); });
  });
  s += seg(c, 600, 210, 600, 1140, 'rgba(234,242,251,0.35)', 3, ' stroke-dasharray="8 10"');
  // the three floors
  [0, 1, 2].forEach((i) => { s += box(c, 116 + i * 330, 662, 28, 28, FC[i], 5) + one(c, 156 + i * 330, 688, t.floor[i], 240, { size: 33, fill: CHALK }); });
  vs.forEach((v) => { s += show([v], one(c, 116, 1184, fig(c, `3 × ${v} = ${3 * v}`), 260, { size: 38, fill: YEL, weight: 600 }) + one(c, 380, 1184, t.laid, 700, { size: 34, fill: CHALK }), ` data-demo="${v}"`); });
  return s + foot(c, t, 1282) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const range = (w, Q) => ({ type: 'range', label: w.label, min: Q.min, max: Q.max, step: 1, default: Q.def, format: (v) => w.format(v), readout: (v) => w.say(v) });
export const rolesControls = (locale) => choice(words(locale).roles, RO_OPT, RO_DEF);
export const doubleControls = (locale) => choice(words(locale).double, DO_OPT, DO_DEF);
export const lourdControls = (locale) => range(words(locale).lourd, LO);
export const tranchesControls = (locale) => range(words(locale).tranches, TA);
export function formesControls(locale) {
  const w = words(locale).formes;
  return { type: 'toggles', label: w.label, options: FO_OPT.map((value, i) => ({ value, label: w.options[i], on: FO_DEF[value] })), readout: (v) => w.say(v) };
}
