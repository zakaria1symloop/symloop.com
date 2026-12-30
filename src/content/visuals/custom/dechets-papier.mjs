// Bespoke animated figures for the 2027 post "Logiciel de gestion des déchets" (every kilo has a name).
// One world: a cut-paper collage. Corrugated cardboard, bottle-green and clear-blue plastic film, brushed aluminium, pale paper
// labels, each piece cut a little crooked, with a lighter layer showing at its edge and a soft shadow under it. Kraft brown,
// ink navy, bottle green, light aqua, silver, one signal orange.
//  coverArt():  the cover; three strapped bales and a tag that swings, on the far side of the title.
//  bilan():     reader-driven choice (data-choice: what happened that day): a paper balance and the ledger of the day.
//  humidite():  reader-driven range (data-v, 5 to 30 %): one hundred tiles of cardboard and water, and the agreed rule.
//  balle():     reader-driven choice (data-choice: four bales): the threads that lead back to the incoming lots.
//  preuves():   reader-driven toggles (data-t-...: six means): a paper chain, proven links and links that rest on memory.
//  ecrans():    reader-driven choice (data-choice: who opens the app): a paper phone and ten pieces of information.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 31 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nb, BI_OPT, BI_DEF, MORNING, LOSS, DAY, toFind, found, gap, HU, LOT, REF, dry, kept, BA_OPT, BA_DEF, LOTS, FROM, baleKg, baleNo, PR_OPT, PR_DEF, STEP, provenCount, RO_OPT, RO_DEF, SEES, INFOS,
} from './dechets-papier-strings.mjs';

export const STRINGS = DRAWN;

const KRAFT = '#C99C68'; const KRAFTL = '#E6C79C'; const KRAFTD = '#8A5E37'; const NAVY = '#16233F'; const NAVY2 = '#22355C'; const NAVYL = '#3B5180'; const BOTTLE = '#1D7355'; const BOTTLEL = '#5FB795'; const AQUA = '#BFE6EE'; const BLUE = '#6FBAD0'; const SILVER = '#CDD3D8'; const STEEL = '#8C969F'; const ORANGE = '#FF6A1F'; const PAPER = '#F8F1E3'; const PAPER2 = '#E9DEC8'; const INK = '#14203A'; const SOFT = '#4C566B'; const RUST = '#B53F08';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const path = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${path(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${path(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and formulas keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, weight: 600, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
// a weight at the end of a line: in Arabic the number is read first, then its unit
const weigh = (c, x, y, n, unit, o) => (c.rtl ? one(c, x, y, unit, 90, { ...o, size: o.size * 0.8, anchor: 'end' }) + num(c, x - o.size * 1.2, y, n, { ...o, anchor: 'end' }) : num(c, x, y, `${n} ${unit}`, { ...o, anchor: 'end' }));
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const states = (opts, test) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1]))).filter(test);

// ── paper, film and metal ─────────────────────────────────────────────────
// patterns, once per figure: corrugated board, brushed aluminium, the sheen of a plastic film
const DEFS = (P) => `<defs><pattern id="${P}-co" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M4 0V16" stroke="#7A4E28" stroke-opacity=".28" stroke-width="5"/><path d="M11 0V16" stroke="#fff" stroke-opacity=".20" stroke-width="3"/></pattern><pattern id="${P}-al" width="40" height="9" patternUnits="userSpaceOnUse"><path d="M0 2H40" stroke="#fff" stroke-opacity=".65" stroke-width="1.6"/><path d="M0 6.5H40" stroke="#5B6770" stroke-opacity=".25" stroke-width="1.4"/></pattern><pattern id="${P}-fi" width="74" height="74" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M12 0V74" stroke="#fff" stroke-opacity=".34" stroke-width="9"/><path d="M34 0V74" stroke="#fff" stroke-opacity=".18" stroke-width="4"/></pattern></defs>`;
// a steady little disorder, so that every piece looks cut by hand and never moves between two renders
const wob = (a, b, j) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 2 * j; };
const cutbox = (x, y, w, h, j = 3) => {
  const n = Math.max(1, Math.round(w / 190)); const m = Math.max(1, Math.round(h / 190)); const p = [];
  span(0, n - 1).forEach((i) => p.push([x + (w * i) / n, y])); span(0, m - 1).forEach((i) => p.push([x + w, y + (h * i) / m])); span(0, n - 1).forEach((i) => p.push([x + w - (w * i) / n, y + h])); span(0, m - 1).forEach((i) => p.push([x, y + h - (h * i) / m]));
  return p.map(([a, b]) => [a + wob(a, b, j), b + wob(b, a, j)]);
};
const move = (p, dx, dy) => p.map(([x, y]) => [x + dx, y + dy]);
const shade = (c, p, d = 1) => poly(c, move(p, 4 * d, 6 * d), '#000', 'none', 0, ' opacity=".26"') + poly(c, move(p, 9 * d, 13 * d), '#000', 'none', 0, ' opacity=".18"');
// one piece of paper: its shadow, the lighter layer at its edge, its face, and a texture when it has one
const piece = (c, p, fill, o = {}) => shade(c, p, o.d ?? 1) + (o.edge ? poly(c, move(p, -4, -4), o.edge) : '') + poly(c, p, fill, 'none', 0, o.alpha ? ` opacity="${o.alpha}"` : '') + (o.tex ? poly(c, p, `url(#${o.tex})`) : '');
const card = (c, x, y, w, h, fill, o = {}) => piece(c, cutbox(x, y, w, h, o.j ?? 3), fill, o);
const disc = (x, y, r, n = 22, j = 2) => span(0, n - 1).map((i) => { const a = (i * 2 * Math.PI) / n; return [x + Math.cos(a) * r + wob(i, r, j), y + Math.sin(a) * r + wob(r, i, j)]; });
const turn = (P, c, x, y, inner, anim, cls = '') => `<g class="${P}-mv${cls}" style="transform-origin:${r1(c.X(x))}px ${r1(y)}px;animation:${P}-${anim}">${inner}</g>`;
const blink = (P, inner, s = '2.6s') => `<g class="${P}-mv" style="animation:${P}-b ${s} ease-in-out infinite" opacity=".55">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-r{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}@keyframes ${P}-n{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes ${P}-d{to{stroke-dashoffset:-60}}`;
// a strapped bale: 'c' cardboard, 'p' PET, 'a' aluminium
const bale = (c, P, x, y, w, h, kind) => {
  let s = kind === 'c' ? card(c, x, y, w, h, KRAFT, { edge: KRAFTL, tex: `${P}-co` }) : kind === 'p' ? card(c, x, y, w, h, BOTTLE, { edge: '#A8DCC8' }) : card(c, x, y, w, h, STEEL, { edge: '#EDF1F4' });
  if (kind === 'c') s += span(1, Math.floor(h / 34)).map((i) => trail(c, span(0, Math.floor(w / 13)).map((q) => [x + 8 + q * ((w - 16) / Math.floor(w / 13)), y + i * (h / (Math.floor(h / 34) + 1)) + (q % 2 ? 4 : -4)]), KRAFTD, 3, ' opacity=".55"')).join('');
  if (kind === 'p') span(0, 11).forEach((i) => { const a = x + 12 + (i % 4) * ((w - 50) / 4) + wob(i, 3, 9); const b = y + 10 + Math.floor(i / 4) * ((h - 30) / 3); const q = (w - 20) / 4; const v = (h - 20) / 3; s += poly(c, [[a + q * 0.1, b + wob(i, 8, 6)], [a + q * 0.95, b + 4], [a + q * 0.8 + wob(i, 2, 8), b + v * 0.92], [a + 2, b + v * 0.75]], [AQUA, BOTTLEL, BLUE, '#DDF3F6'][i % 4], 'none', 0, ' opacity=".62"'); });
  if (kind === 'p') s += poly(c, cutbox(x, y, w, h), `url(#${P}-fi)`);
  if (kind === 'a') span(0, 11).forEach((i) => { const a = x + 8 + (i % 4) * ((w - 16) / 4); const b = y + 8 + Math.floor(i / 4) * ((h - 16) / 3); s += poly(c, cutbox(a + 2, b + 2, (w - 16) / 4 - 5, (h - 16) / 3 - 5, 4), ['#DDE2E6', SILVER, '#B7C0C7', '#C5CCD2'][(i * 7) % 4]); });
  if (kind === 'a') s += poly(c, cutbox(x, y, w, h), `url(#${P}-al)`);
  return s + [0.27, 0.73].map((f) => poly(c, [[x + w * f - 5, y - 5], [x + w * f + 5, y - 5], [x + w * f + 6, y + h + 4], [x + w * f - 4, y + h + 4]], NAVY) + poly(c, cutbox(x + w * f - 10, y + h * 0.42, 20, 15, 1), SILVER)).join('');
};
const KIND = { b118: 'c', b121: 'p', b124: 'a', b126: 'c' };
const drop = (c, x, y, s, col) => poly(c, [[x, y - s], ...span(0, 12).map((i) => { const a = -0.45 + (i * (Math.PI + 0.9)) / 12; return [x + Math.cos(a) * s * 0.62, y + s * 0.28 + Math.sin(a) * s * 0.62]; })], col);
const tick = (c, x, y, s, col, w = 7) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };

const top = (c, t, H, P) => open(H, t.title, t.alt) + DEFS(P) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 130, t.header, 1050, { size: 32, fill: KRAFTL });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 35, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const done = (c, t, y, css, P) => `${foot(c, t, y)}<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'dp0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + DEFS(P);
  s += rect(c, 0, 0, 1200, H, { fill: NAVY, stroke: 'none' });
  // two layers of paper on the far side, then the ground
  s += piece(c, [[812, -20], [1220, -20], [1220, 700], [758, 700], [790, 520], [770, 380], [806, 210], [788, 90]], NAVY2, { edge: NAVYL }) + piece(c, disc(1010, 318, 168, 30, 4), AQUA, { edge: '#EAF7FA' }) + poly(c, disc(1010, 318, 168, 30, 4), `url(#${P}-fi)`);
  s += piece(c, [[776, 596], [900, 584], [1040, 598], [1220, 586], [1220, 700], [766, 700]], KRAFTD, { edge: KRAFT });
  s += bale(c, P, 806, 436, 184, 160, 'c') + bale(c, P, 1008, 448, 164, 148, 'p') + bale(c, P, 892, 296, 176, 134, 'a');
  // the tag, tied to the top bale, swinging
  s += turn(P, c, 1010, 296, trail(c, [[1010, 296], [1034, 250], [1046, 222]], ORANGE, 6) + piece(c, [[1010, 196], [1046, 176], [1150, 184], [1146, 262], [1040, 256], [1006, 234]], ORANGE, { edge: '#FFC09A' }) + circle(c, 1036, 216, 9, { fill: NAVY, stroke: PAPER, sw: 3 }) + mid(c, 1096, 236, t.kilo, 100, { size: 42, fill: INK, weight: 700 }), 'r 4.6s ease-in-out infinite');
  s += blink(P, poly(c, [[1030, 470], [1052, 462], [1108, 574], [1084, 580]], '#fff', 'none', 0, ' opacity=".5"'), '4s');
  s += one(c, 60, 74, t.eyebrow, 640, { fill: KRAFTL, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: PAPER, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 226 + k * 130, l, 700, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += poly(c, [[62, 418], [310, 414], [308, 426], [62, 429]], ORANGE);
  s += one(c, 60, 506, t.subtitle[0], 680, { size: 43, fill: C.fg, weight: 400 }) + one(c, 60, 566, t.subtitle[1], 680, { size: 43, fill: BOTTLEL, weight: 600 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the paper balance ──────────────────────────────────────────────────
export function bilan(t, rtl, k0 = BI_DEF) {
  const c = ctx(rtl); const P = 'dpb'; const H = 1330; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H, P);
  const f = (n) => nb(t.l, n); const u = 0.054; const px = 600; const py = 712;
  s += card(c, 80, 166, 1040, 640, NAVY2, { edge: NAVYL, j: 4 }) + piece(c, [[80, 768], [330, 756], [620, 770], [900, 758], [1120, 768], [1120, 806], [80, 806]], KRAFTD, { d: 0.5 });
  s += mid(c, 320, 226, t.left, 420, { size: 38, font: 'serif', fill: KRAFTL }) + mid(c, 880, 226, t.right, 420, { size: 38, font: 'serif', fill: AQUA });
  const TINT = { morning: [KRAFTD, `${P}-co`], in: [KRAFT, `${P}-co`], out: [SILVER, `${P}-al`], yard: [BOTTLEL, `${P}-fi`], refuse: [PAPER2, ''], loss: [BLUE, ''] };
  const L0 = { morning: MORNING, loss: LOSS }; const val = (k, key) => L0[key] ?? DAY[k][key];
  BI_OPT.forEach((k) => {
    const g = gap(k); const sign = Math.sign(g); const dy = sign * (8 + (32 * Math.abs(g)) / 2800);
    const yl = py - 44 + dy; const yr = py - 44 - dy; let b = '';
    // the beam and its two trays
    b += piece(c, [[300, py - 12 + dy], [900, py - 12 - dy], [902, py + 12 - dy], [298, py + 12 + dy]], SILVER, { edge: '#fff', tex: `${P}-al`, d: 0.6 });
    [[320, yl], [880, yr]].forEach(([x, y]) => { b += seg(c, x, y + 8, x, y + 40, STEEL, 14) + piece(c, [[x - 158, y], [x + 158, y], [x + 136, y + 20], [x - 136, y + 20]], ORANGE, { d: 0.6, edge: '#FFB48C' }); });
    // the two stacks, at the same scale
    const stack = (x, y0, keys) => { let y = y0; keys.forEach((key) => { const v = val(k, key); if (!v) return; const h = Math.max(4, v * u); y -= h; const pts = h > 20 ? cutbox(x - 118, y, 236, h, 2.4) : [[x - 118, y], [x + 118, y], [x + 118, y + h], [x - 118, y + h]]; b += (h > 20 ? shade(c, pts, 0.5) : '') + poly(c, pts, TINT[key][0], INK, 1.5) + (TINT[key][1] ? poly(c, pts, `url(#${TINT[key][1]})`) : ''); }); return y; };
    const tl = stack(320, yl, ['morning', 'in']); const tr = stack(880, yr, ['out', 'yard', 'refuse', 'loss']);
    if (g) { const h = Math.max(12, Math.abs(g) * u); const [x, y] = g > 0 ? [880, tr] : [320, tl]; b += blink(P, `<path d="${path(c, [[x - 118, y - h - 2], [x + 118, y - h - 2], [x + 118, y - 2], [x - 118, y - 2]], true)}" fill="${ORANGE}" fill-opacity=".22" stroke="${ORANGE}" stroke-width="5" stroke-dasharray="14 9"/>`); }
    s += on(k, turn(P, c, px, py, b, 'n 5s ease-in-out infinite'), ` data-tilt="${sign}"`);
    // the verdict, in the middle
    const col = g === 0 ? BOTTLEL : ORANGE;
    s += on(k, piece(c, disc(px, 420, 122, 26, 3), PAPER, { edge: col }) + circle(c, px, 420, 106, { stroke: col, sw: 5 }) + mid(c, px, 382, g > 0 ? t.miss : g < 0 ? t.over : t.none, 190, { size: 34, fill: SOFT, weight: 600 }) + num(c, px, 446, f(Math.abs(g)), { size: 68, fill: g === 0 ? BOTTLE : RUST, anchor: 'middle', weight: 700 }) + mid(c, px, 488, t.kg, 90, { size: 34, fill: INK }), ` data-gap="${g}"`);
  });
  s += piece(c, [[px, py - 6], [px + 46, 792], [px - 46, 792]], PAPER, { edge: '#fff', d: 0.6 }) + circle(c, px, py, 17, { fill: ORANGE, stroke: PAPER, sw: 5 });
  // the ledger
  const cards = [[80, ['morning', 'in'], t.rowsL], [616, ['out', 'yard', 'refuse', 'loss'], t.rowsR]];
  cards.forEach(([x, keys, rows], side) => {
    s += card(c, x, 838, 504, 356, PAPER, { edge: side ? AQUA : KRAFTL });
    keys.forEach((key, i) => {
      const y = 896 + i * 60; const wrong = BI_OPT.filter((k) => val(k, key) !== val('rien', key)); const right = BI_OPT.filter((k) => !wrong.includes(k));
      s += poly(c, cutbox(x + 24, y - 26, 32, 32, 1.5), TINT[key][0], INK, 2) + (TINT[key][1] ? poly(c, cutbox(x + 24, y - 26, 32, 32, 1.5), `url(#${TINT[key][1]})`) : '');
      s += on(right, one(c, x + 74, y, rows[i], 270, { size: 35, fill: INK, weight: 500 }));
      if (wrong.length) s += on(wrong, poly(c, cutbox(x + 66, y - 40, 420, 54, 2), '#FFD9C2') + one(c, x + 74, y, rows[i], 270, { size: 35, fill: RUST, weight: 700 }), ` data-wrong="${key}"`);
      [...new Set(BI_OPT.map((k) => val(k, key)))].forEach((v) => { const ks = BI_OPT.filter((k) => val(k, key) === v); s += on(ks, num(c, x + 480, y + 1, f(v), { size: 40, fill: v === val('rien', key) ? INK : RUST, anchor: 'end', weight: 700 }), ` data-row="${key}:${v}"`); });
    });
    s += seg(c, x + 24, 1118, x + 480, 1118, INK, 3) + one(c, x + 26, 1168, t.total, 260, { size: 37, fill: INK, weight: 700 });
    const tot = side ? found : toFind; [...new Set(BI_OPT.map(tot))].forEach((v) => { s += on(BI_OPT.filter((k) => tot(k) === v), num(c, x + 480, 1170, f(v), { size: 48, fill: INK, anchor: 'end', weight: 700 }), ` data-total${side}="${v}"`); });
  });
  return s + done(c, t, 1254, css, P);
}

// ── 2. one hundred tiles of cardboard and water ───────────────────────────
export function humidite(t, rtl, v0 = HU.def) {
  const c = ctx(rtl); const P = 'dph'; const H = 1130; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); let s = top(c, t, H, P); const vals = span(HU.min, HU.max, HU.step);
  const kg = t.l === 'ar' ? 'كغ' : 'kg'; const x0 = 116; const y0 = 214; const q = 53;
  s += card(c, 80, 166, 600, 708, NAVY2, { edge: NAVYL, j: 4 });
  const tile = (i) => { const col = i % 10; const row = 9 - Math.floor(i / 10); return cutbox(x0 + col * q + 2, y0 + row * q + 2, q - 6, q - 6, 1.8); };
  span(0, 99).forEach((i) => { const p = tile(i); s += poly(c, move(p, 3, 5), '#000', 'none', 0, ' opacity=".3"') + poly(c, p, i % 3 ? KRAFT : '#D3AA79') + poly(c, p, `url(#${P}-co)`); });
  span(0, HU.max - 1).forEach((i) => { const p = tile(i); const list = vals.filter((v) => v > i); const g = poly(c, p, i < REF ? BLUE : AQUA, '#fff', 2) + poly(c, p, `url(#${P}-fi)`); s += show(list, g, ` data-water="${i + 1}"`); });
  // the agreed reference: a string stretched over the bottom row
  s += seg(c, 96, y0 + 9 * q - 2, 664, y0 + 9 * q - 2, ORANGE, 6, ' stroke-dasharray="16 11"');
  s += poly(c, cutbox(112, 772, 32, 32, 1.5), BLUE, '#fff', 2) + one(c, 158, 800, t.water, 90, { size: 34, fill: PAPER }) + poly(c, cutbox(262, 772, 32, 32, 1.5), KRAFT, '#fff', 2) + one(c, 308, 800, t.fibre, 160, { size: 34, fill: PAPER });
  s += one(c, 112, 850, t.tile, 292, { size: 33, fill: KRAFTL }) + one(c, 654, 850, t.ref, 260, { size: 33, fill: '#FFA675', anchor: 'end', weight: 600 });
  // the drop with the moisture
  s += card(c, 712, 166, 408, 172, PAPER, { edge: AQUA }) + turn(P, c, 790, 200, drop(c, 790, 250, 62, BLUE) + drop(c, 782, 262, 22, '#fff').replace('/>', ' opacity=".5"/>'), 'u 3.4s ease-in-out infinite');
  vals.forEach((v) => { s += show([v], num(c, 1088, 284, t.l === 'fr' ? `${v} %` : `${v}%`, { size: 92, fill: INK, anchor: 'end', weight: 700 }), ` data-h="${v}"`); });
  // three lines of the ledger, then the difference
  const row = (y, label, fill, ink) => card(c, 712, y, 408, 156, fill, { edge: '#fff' }) + one(c, 736, y + 50, label, 370, { size: 34, fill: ink, weight: 600 });
  s += row(366, t.gate, KRAFTL, INK) + weigh(c, 1096, 496, String(LOT), kg, { size: 54, fill: INK, weight: 700 });
  s += row(542, t.dry, KRAFT, INK) + row(718, t.kept, BOTTLEL, INK);
  vals.forEach((v) => { s += show([v], weigh(c, 1096, 672, String(dry(v)), kg, { size: 54, fill: INK, weight: 700 }) + weigh(c, 1096, 848, String(kept(v)), kg, { size: 54, fill: INK, weight: 700 }), ` data-dry="${dry(v)}" data-kept="${kept(v)}"`); });
  s += card(c, 80, 902, 1040, 104, PAPER, { edge: ORANGE });
  vals.forEach((v) => { const d = kept(v) - LOT; const sg = d < 0 ? '− ' : d > 0 ? '+ ' : ''; s += show([v], num(c, c.rtl ? 1096 : 108, 968, `${LOT} × (100 − ${v}) ÷ ${100 - REF} = ${kept(v)}`, { size: 40, fill: INK, weight: 600, anchor: c.rtl ? 'end' : 'start' }) + (c.rtl ? num(c, 216, 970, `${sg}${Math.abs(d)}`, { size: 50, fill: d < 0 ? RUST : BOTTLE, weight: 700 }) + one(c, 228 + (sg ? 46 : 0) + String(Math.abs(d)).length * 29, 970, kg, 80, { size: 40, fill: d < 0 ? RUST : BOTTLE, weight: 700 }) : num(c, 1096, 970, `${sg}${Math.abs(d)} ${kg}`, { size: 50, fill: d < 0 ? RUST : BOTTLE, anchor: 'end', weight: 700 })), ` data-diff="${d}"`); });
  s += one(c, c.rtl ? 108 : 700, 968, t.diff, 200, { size: 34, fill: SOFT, weight: 600 });
  return s + done(c, t, 1058, css, P);
}

// ── 3. a bale and the threads that lead back ──────────────────────────────
export function balle(t, rtl, k0 = BA_DEF) {
  const c = ctx(rtl); const P = 'dpl'; const H = 1384; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H, P);
  const w = 204; const X = (i) => 104 + i * 262; const by = 214; const bh = 168; const ly = (i) => 566 + (i % 4) * 146; const lx = (i) => 80 + Math.floor(i / 4) * 532;
  // the shelf
  s += card(c, 80, 166, 1040, 356, NAVY2, { edge: NAVYL, j: 4 }) + piece(c, [[88, 392], [1112, 388], [1112, 412], [88, 414]], KRAFTD, { edge: KRAFT, d: 0.6 });
  // the eight tags, each with its hole towards the bales
  LOTS.forEach((n, i) => {
    const x = lx(i); const y = ly(i); const used = BA_OPT.filter((b) => FROM[b][n]); const off = BA_OPT.filter((b) => !used.includes(b));
    const shape = [[x + 40, y], [x + 508, y + wob(i, 1, 3)], [x + 506, y + 126], [x + 38, y + 124], [x + 4, y + 88], [x + 2, y + 36]];
    const word = (a, b) => num(c, x + 66, y + 52, `L-${n}`, { size: 38, fill: a, weight: 700 }) + one(c, x + 164, y + 52, t.shop[i], 330, { size: 33, fill: a, weight: 600 }) + one(c, x + 66, y + 101, t.turn[i], 270, { size: 32, fill: b });
    s += on(off, poly(c, shape, '#1B2740', NAVYL, 3) + circle(c, x + 34, y + 62, 11, { fill: '#000', stroke: NAVYL, sw: 3 }) + word('#93A2BF', '#93A2BF'), ` data-off="${n}"`);
    s += on(used, piece(c, shape, PAPER, { edge: KRAFTL, d: 0.6 }) + circle(c, x + 34, y + 62, 12, { fill: NAVY, stroke: ORANGE, sw: 5 }) + word(INK, SOFT));
    used.forEach((b) => { s += on(b, one(c, x + 490, y + 104, t.kg, 60, { size: 32, fill: SOFT, anchor: 'end' }) + num(c, x + 440, y + 105, String(FROM[b][n]), { size: 46, fill: RUST, anchor: 'end', weight: 700 }), ` data-lot="${n}:${FROM[b][n]}"`); });
  });
  // the four bales and their labels
  BA_OPT.forEach((b, i) => {
    const x = X(i); const m = x + w / 2; const name = (a, z) => num(c, m, 456, baleNo(b), { size: 40, fill: a, anchor: 'middle', weight: 700 }) + mid(c, m, 498, t.mat[i], 230, { size: 33, fill: z });
    s += on(BA_OPT.filter((q) => q !== b), `<g opacity=".5">${bale(c, P, x, by + 6, w, bh, KIND[b])}</g>` + name('#C6D1E6', '#A9B7D3'));
    s += on(b, `<g class="${P}-mv" style="animation:${P}-u 4s ease-in-out infinite">${bale(c, P, x - 6, by - 14, w + 12, bh + 14, KIND[b])}</g>` + card(c, x - 18, 420, w + 36, 94, ORANGE, { edge: '#FFC09A', d: 0.6 }) + name(INK, INK), ` data-bale="${b}"`);
  });
  // the threads: from the label down the middle lane, then to each tag
  BA_OPT.forEach((b, i) => {
    const m = X(i) + w / 2; let g = '';
    Object.keys(FROM[b]).forEach((n) => { const j = n - 31; const hx = lx(j) + 34; const hy = ly(j) + 62; const lane = lx(j) - (j < 4 ? 26 : 12); g += trail(c, [[m, 514], [m, 540], [lane, 540], [lane, hy - 18], [lane + 10, hy], [hx - 12, hy]], ORANGE, 5) + trail(c, [[m, 514], [m, 540], [lane, 540], [lane, hy - 18], [lane + 10, hy], [hx - 12, hy]], '#fff', 3, ` stroke-dasharray="4 26" class="${P}-mv" style="animation:${P}-d 1.8s linear infinite"`); });
    s += on(b, g, ` data-thread="${Object.keys(FROM[b]).length}"`);
    s += on(b, card(c, 80, 1154, 1040, 96, PAPER, { edge: ORANGE }) + num(c, 600, 1220, `${Object.values(FROM[b]).join(' + ')} = ${baleKg(b)}`, { size: 52, fill: INK, anchor: 'middle', weight: 700 }) + one(c, 1092, 1218, t.kg, 80, { size: 40, fill: SOFT, anchor: 'end', weight: 600 }), ` data-sum="${baleKg(b)}"`);
  });
  return s + done(c, t, 1308, css, P);
}

// ── 4. a paper chain, one link per step ───────────────────────────────────
export function preuves(t, rtl, s0 = PR_DEF) {
  const c = ctx(rtl); const P = 'dpr'; const H = 1436; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H, P);
  // the six means, as paper chips
  const mark = [
    (x, y, k) => trail(c, [[x - 15, y - 26], [x + 15, y - 26], [x + 15, y + 26], [x - 15, y + 26], [x - 15, y - 26]], k, 5) + seg(c, x - 4, y + 16, x + 4, y + 16, k, 5),
    (x, y, k) => [[-22, -22], [4, -22], [-22, 4]].map(([a, b]) => trail(c, [[x + a, y + b], [x + a + 18, y + b], [x + a + 18, y + b + 18], [x + a, y + b + 18], [x + a, y + b]], k, 5)).join('') + circle(c, x + 10, y + 10, 5, { fill: k }) + circle(c, x + 21, y + 21, 5, { fill: k }),
    (x, y, k) => seg(c, x - 26, y - 20, x + 26, y - 20, k, 6) + trail(c, [[x - 20, y + 24], [x - 14, y - 8], [x + 14, y - 8], [x + 20, y + 24], [x - 20, y + 24]], k, 5) + seg(c, x, y + 12, x + 7, y, k, 4),
    (x, y, k) => trail(c, [[x - 27, y - 14], [x - 12, y - 14], [x - 7, y - 23], [x + 7, y - 23], [x + 12, y - 14], [x + 27, y - 14], [x + 27, y + 22], [x - 27, y + 22], [x - 27, y - 14]], k, 5) + circle(c, x, y + 3, 10, { stroke: k, sw: 5 }),
    (x, y, k) => trail(c, [[x - 26, y], [x - 10, y - 20], [x + 26, y - 20], [x + 26, y + 20], [x - 10, y + 20], [x - 26, y]], k, 5) + circle(c, x - 9, y, 4, { fill: k }),
    (x, y, k) => trail(c, [[x - 27, y + 24], [x - 27, y - 6], [x - 9, y - 20], [x - 9, y - 4], [x + 9, y - 20], [x + 9, y - 4], [x + 27, y - 20], [x + 27, y + 24], [x - 27, y + 24]], k, 5),
  ];
  PR_OPT.forEach((k, i) => {
    const x = 80 + (i % 3) * 354; const y = 166 + Math.floor(i / 3) * 108; const p = cutbox(x, y, 332, 88, 2.5);
    s += when([{ [k]: 0 }], poly(c, p, '#131C30', NAVYL, 3, ' stroke-dasharray="12 9"') + mark[i](x + 50, y + 44, '#7F90B3') + one(c, x + 94, y + 56, t.tool[i], 230, { size: 34, fill: '#A3B1CC' }), ` data-tool="${k}:0"`);
    s += when([{ [k]: 1 }], piece(c, p, ORANGE, { edge: '#FFC09A', d: 0.6 }) + mark[i](x + 50, y + 44, INK) + one(c, x + 94, y + 56, t.tool[i], 230, { size: 34, fill: INK, weight: 700 }), ` data-tool="${k}:1"`);
  });
  // the chain: links seen in turn from the front and from the side
  s += card(c, 80, 402, 1040, 762, NAVY2, { edge: NAVYL, j: 4 });
  const ring = (x, y, i, solid) => {
    const rx = i % 2 ? 44 : 68; const ry = 72; const oval = (a, b) => span(0, 27).map((q) => { const z = (q * 2 * Math.PI) / 28; return [x + Math.cos(z) * a, y + Math.sin(z) * b]; }); const d = `${path(c, oval(rx, ry), true)} ${path(c, oval(rx - 22, ry - 22), true)}`;
    if (!solid) return `<path d="${path(c, oval(rx - 11, ry - 11), true)}" fill="none" stroke="#8FA0C2" stroke-width="5" stroke-dasharray="9 12"/>`;
    const col = [KRAFT, BOTTLEL, SILVER][i % 3]; const tex = [`${P}-co`, `${P}-fi`, `${P}-al`][i % 3];
    return `<g transform="translate(6 10)" opacity=".34"><path d="${d}" fill="#000" fill-rule="evenodd"/></g><path d="${d}" fill="${col}" fill-rule="evenodd" stroke="${PAPER}" stroke-width="3"/><path d="${d}" fill="url(#${tex})" fill-rule="evenodd"/>`;
  };
  STEP.forEach((f, i) => {
    const y = 486 + i * 119; const yes = states(PR_OPT, (q) => f(q)); const no = states(PR_OPT, (q) => !f(q));
    s += when(no, ring(190, y, i, false) + one(c, 296, y - 6, t.step[i], 560, { size: 38, fill: '#B9C5DD', weight: 500 }) + one(c, 296, y + 40, t.need[i], 560, { size: 32, fill: '#93A2BF' }) + one(c, 1090, y + 10, t.no, 250, { size: 34, fill: '#FFB48C', anchor: 'end' }), ` data-step="${i}:0"`);
    s += when(yes, ring(190, y, i, true) + one(c, 296, y - 6, t.step[i], 560, { size: 38, fill: '#fff', weight: 700 }) + one(c, 296, y + 40, t.need[i], 560, { size: 32, fill: AQUA }) + card(c, 884, y - 34, 206, 66, PAPER, { edge: BOTTLEL, d: 0.6, j: 2 }) + mid(c, 1010, y + 11, t.yes, 150, { size: 35, fill: BOTTLE, weight: 700 }) + tick(c, 916, y, 15, BOTTLE, 7), ` data-step="${i}:1"`);
  });
  // the count
  s += card(c, 80, 1190, 1040, 110, PAPER, { edge: ORANGE });
  span(0, 6).forEach((n) => { const list = states(PR_OPT, (q) => provenCount(q) === n); if (list.length) s += when(list, num(c, 160, 1272, String(n), { size: 88, fill: n === 6 ? BOTTLE : RUST, anchor: 'middle', weight: 700 }), ` data-count="${n}"`); });
  s += one(c, 232, 1258, t.count, 830, { size: 42, fill: INK, weight: 600 });
  return s + done(c, t, 1360, css, P);
}

// ── 5. a paper phone and ten pieces of information ────────────────────────
export function ecrans(t, rtl, k0 = RO_DEF) {
  const c = ctx(rtl); const P = 'dpe'; const H = 1170; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H, P);
  const m = 300; const TINT = { commerce: AQUA, chauffeur: KRAFTL, cour: BOTTLEL, gerant: SILVER };
  // the four trades, a small collage above the phone
  const art = {
    commerce: () => card(c, 196, 214, 208, 116, PAPER, { edge: '#fff' }) + span(0, 5).map((i) => poly(c, [[186 + i * 38, 196], [224 + i * 38, 196], [224 + i * 38, 236], [205 + i * 38, 250], [186 + i * 38, 236]], i % 2 ? PAPER : ORANGE)).join('') + poly(c, cutbox(222, 266, 60, 64, 2), BLUE) + poly(c, cutbox(306, 262, 74, 44, 2), KRAFT),
    chauffeur: () => card(c, 176, 206, 156, 98, KRAFT, { edge: KRAFTL, tex: `${P}-co` }) + piece(c, [[338, 232], [392, 232], [422, 268], [422, 304], [338, 304]], ORANGE, { edge: '#FFC09A' }) + poly(c, [[352, 242], [386, 242], [406, 268], [352, 268]], AQUA) + [222, 380].map((x) => piece(c, disc(x, 306, 24, 18, 1), INK, { d: 0.5 }) + circle(c, x, 306, 9, { fill: SILVER })).join(''),
    cour: () => bale(c, P, 204, 222, 100, 104, 'c') + bale(c, P, 316, 240, 92, 86, 'p') + bale(c, P, 258, 182, 74, 40, 'a'),
    gerant: () => card(c, 188, 196, 224, 134, PAPER, { edge: '#fff' }) + [[216, 52, KRAFT], [266, 86, BOTTLEL], [316, 64, BLUE], [366, 26, ORANGE]].map(([x, h, col]) => poly(c, cutbox(x, 316 - h, 34, h, 1.5), col)).join('') + seg(c, 206, 317, 398, 317, INK, 4),
  };
  s += card(c, 80, 166, 440, 866, NAVY2, { edge: NAVYL, j: 4 }) + piece(c, cutbox(110, 356, 380, 640, 3), INK, { edge: SILVER });
  RO_OPT.forEach((k) => {
    s += on(k, art[k]() + poly(c, cutbox(130, 384, 340, 584, 2), TINT[k]) + mid(c, m, 446, t.who[k], 330, { size: 40, font: 'serif', fill: INK }) + seg(c, 160, 474, 440, 474, INK, 3) + card(c, 150, 504, 300, 264, PAPER, { edge: '#fff', d: 0.6 }) + t.screen[k].map((l, i) => mid(c, m, 566 + i * 62, l, 296, { size: 38, fill: INK, weight: i ? 500 : 700 })).join('') + turn(P, c, m, 850, card(c, 164, 812, 272, 88, ORANGE, { edge: '#FFC09A', d: 0.6 }) + mid(c, m, 869, t.act[k], 262, { size: 38, fill: INK, weight: 700 }), 'u 3.6s ease-in-out infinite'), ` data-screen="${k}"`);
  });
  // the ten slips
  span(0, INFOS - 1).forEach((i) => {
    const y = 166 + i * 73; const see = RO_OPT.filter((k) => SEES[k].includes(i)); const not = RO_OPT.filter((k) => !see.includes(k)); const p = cutbox(556 + (i % 2) * 8, y, 556, 62, 2.4);
    if (not.length) s += on(not, poly(c, p, '#131C30', NAVYL, 3, ' stroke-dasharray="12 9"') + one(c, 652, y + 43, t.info[i], 450, { size: 34, fill: '#8494B4' }) + seg(c, 594, y + 31, 622, y + 31, '#7F90B3', 6), ` data-hidden="${i}"`);
    s += on(see, piece(c, p, PAPER, { edge: i > 6 ? '#FFC09A' : KRAFTL, d: 0.5 }) + one(c, 652, y + 43, t.info[i], 450, { size: 34, fill: INK, weight: 600 }) + tick(c, 608, y + 30, 16, i > 6 ? ORANGE : BOTTLE, 8), ` data-seen="${i}"`);
  });
  // the two counts
  s += card(c, 556, 914, 268, 118, BOTTLEL, { edge: '#C9EBDD' }) + card(c, 846, 914, 268, 118, NAVY2, { edge: NAVYL }) + one(c, 672, 988, t.seen, 150, { size: 36, fill: INK, weight: 600 }) + one(c, 950, 988, t.hidden, 160, { size: 36, fill: '#C6D1E6' });
  [...new Set(RO_OPT.map((k) => SEES[k].length))].forEach((n) => { s += on(RO_OPT.filter((k) => SEES[k].length === n), num(c, 614, 1000, String(n), { size: n > 9 ? 66 : 78, fill: INK, anchor: 'middle', weight: 700 }) + num(c, 902, 1000, String(INFOS - n), { size: 78, fill: PAPER, anchor: 'middle', weight: 700 }), ` data-nseen="${n}" data-nhidden="${INFOS - n}"`); });
  return s + done(c, t, 1092, css, P);
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
export const bilanControls = (locale) => choice(words(locale).bilan, BI_OPT, BI_DEF);
export const balleControls = (locale) => choice(words(locale).balle, BA_OPT, BA_DEF);
export const ecransControls = (locale) => choice(words(locale).ecrans, RO_OPT, RO_DEF);
export function preuvesControls(locale) {
  const w = words(locale).preuves;
  return { type: 'toggles', label: w.label, options: PR_OPT.map((value, i) => ({ value, label: w.options[i], on: PR_DEF[value] })), readout: (v) => w.say(v) };
}
export function humiditeControls(locale) {
  const w = words(locale).humidite;
  return { type: 'range', label: w.label, min: HU.min, max: HU.max, step: HU.step, default: HU.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
