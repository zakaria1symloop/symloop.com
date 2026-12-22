// Bespoke animated figures for the 2027 post "Logiciel carrosserie en Algérie" (a body and paint shop tool where a
// repair is a file that starts with photos and ends with photos, and how it is built).
//  coverArt():  the cover; a car seen from the side inside a camera viewfinder, a blinking damaged door, and a phone
//               that receives "car ready".
//  reception(): reader-driven toggles (data-t-*): a car seen from above (front up, never mirrored, so left stays left)
//               with five exterior zones, plus interior and dashboard. A ticked zone takes colour and a camera; an
//               unticked one stays dotted red. On the right, the reception record line by line; at the bottom, the
//               disputed scratch on the right side, settled or not depending on the "droite" toggle.
//  chiffrage(): reader-driven choice (data-choice): three damage cases on a side-view car; the estimate table (operation,
//               item, part origin, hours) and, for the front impact, a supplement v2 found after dismantling. Totals are
//               hours and a count of parts (= ctally); never money.
//  cabine():    reader-driven range (data-v, 1 to 8): cars ready for paint against four booth cycles a day (CYCLES); the
//               cars that get no cycle move to tomorrow's queue. Counters = ktally(v).
//  parcours():  eleven stages of a car through the shop on a snake-shaped plan, each lighting up in turn, a dotted
//               supplement loop from dismantling back to approval, arrival/departure photo frames, and three blocking
//               reasons.
//  suivi():     the customer's phone (message with a link, seven stages ticked one after another, photos), the "ready"
//               message, delivery with before/after photos and a signature, and four messages sent by the app.
// Every count, code, time and duration is a constructed example. Coordinates are logical and mirrored for Arabic,
// except the top view of the car, which is only moved. Animation is CSS only. A state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is
// under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './carrosserie-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11161D';
const DEEP = '#06080C';
const BODY = '#1B222B';
const EDGE = '#3A4654';
const MIST = '#C4CDD7';
const STEEL = '#8E9AA9';
const SKY = '#7DB8FF';
const TEAL = '#4FD1C5';
const SAND = '#E9C46A';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';
const OKC = '#6EE7A8';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// points on a circle (angles in degrees, 0 = to the right, 90 = up), drawn as a polyline so mirroring stays exact
const arc = (cx, cy, r, a0, a1, n = 28) => Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__crOver (used by a check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__crOver) globalThis.__crOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__crOver) globalThis.__crOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__crOver) globalThis.__crOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: TEAL });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;

// ── drawn things ──────────────────────────────────────────────────────────
// a car seen from the side, front to the right (+x), wheel arches on y - 14 k, about 404 k long and 150 k tall
const SIDE = [[-200, -14], [-202, -50], [-188, -64], [-125, -72], [-82, -120], [38, -124], [96, -78], [178, -66], [200, -46], [202, -14]];
const SIDE_BODY = [...SIDE, [169, -14], ...arc(125, -14, 44, 0, 180, 14), [-76, -14], ...arc(-120, -14, 44, 0, 180, 14), [-200, -14]];
const carSide = (c, x, y, k, o = {}) => {
  const P = (pp) => pp.map(([dx, dy]) => [x + dx * k, y + dy * k]); const st = o.stroke || STEEL;
  let s = poly(c, P(SIDE_BODY), { fill: o.fill || BODY, stroke: st, sw: o.sw || 3 });
  s += poly(c, P([[-110, -76], [-76, -112], [34, -115], [82, -79]]), { fill: DEEP, stroke: st, sw: 2 });
  s += seg(c, x - 18 * k, y - 116 * k, x - 18 * k, y - 20 * k, st, 2) + seg(c, x + 84 * k, y - 79 * k, x + 84 * k, y - 20 * k, st, 2);
  [-120, 125].forEach((wx) => { s += circle(c, x + wx * k, y - 10 * k, 34 * k, { fill: DEEP, stroke: st, sw: 3 }) + circle(c, x + wx * k, y - 10 * k, 13 * k, { fill: EDGE }); });
  return s;
};
// a car seen from above, front up, centred on cx, body from `y0` to y0 + 500
const carTop = (c, cx, y0) => {
  let s = '';
  [[cx - 124, y0 + 64], [cx + 104, y0 + 64], [cx - 124, y0 + 352], [cx + 104, y0 + 352]].forEach(([x, y]) => { s += rect(c, x, y, 20, 80, { fill: DEEP, stroke: STEEL, sw: 2, r: 6 }); });
  s += rect(c, cx - 132, y0 + 170, 24, 18, { fill: BODY, stroke: STEEL, sw: 2, r: 4 }) + rect(c, cx + 108, y0 + 170, 24, 18, { fill: BODY, stroke: STEEL, sw: 2, r: 4 });
  s += rect(c, cx - 110, y0, 220, 500, { fill: BODY, stroke: STEEL, sw: 3, r: 64 });
  s += path(c, [[cx - 90, y0 + 120], [cx, y0 + 108], [cx + 90, y0 + 120]], EDGE, 2);
  s += poly(c, [[cx - 88, y0 + 132], [cx + 88, y0 + 132], [cx + 72, y0 + 190], [cx - 72, y0 + 190]], { fill: DEEP, stroke: STEEL, sw: 2 });
  s += rect(c, cx - 72, y0 + 196, 144, 150, { fill: tint(STEEL, 0.14), stroke: EDGE, sw: 2, r: 12 });
  s += poly(c, [[cx - 72, y0 + 352], [cx + 72, y0 + 352], [cx + 86, y0 + 400], [cx - 86, y0 + 400]], { fill: DEEP, stroke: STEEL, sw: 2 });
  s += rect(c, cx - 86, y0 + 14, 40, 12, { fill: tint(SAND, 0.6), stroke: 'none', r: 4 }) + rect(c, cx + 46, y0 + 14, 40, 12, { fill: tint(SAND, 0.6), stroke: 'none', r: 4 });
  s += rect(c, cx - 86, y0 + 476, 40, 10, { fill: tint(ROSE, 0.6), stroke: 'none', r: 4 }) + rect(c, cx + 46, y0 + 476, 40, 10, { fill: tint(ROSE, 0.6), stroke: 'none', r: 4 });
  return s;
};
const camera = (c, x, y, col, k = 1, fill = DEEP) => rect(c, x - 22 * k, y - 12 * k, 44 * k, 30 * k, { fill, stroke: col, sw: 3, r: 5 }) + circle(c, x, y + 3 * k, 8 * k, { fill: 'none', stroke: col, sw: 3 }) + rect(c, x - 9 * k, y - 19 * k, 18 * k, 7 * k, { fill: col, stroke: 'none', r: 2 });
const seat = (c, x, y, col) => path(c, [[x - 14, y - 20], [x - 8, y + 8], [x + 16, y + 8], [x + 16, y + 18]], col, 4) + path(c, [[x - 14, y - 20], [x - 4, y - 20]], col, 4);
const gauge = (c, x, y, col) => path(c, arc(x, y + 10, 20, 180, 0, 12), col, 3) + seg(c, x, y + 10, x + 11, y - 4, col, 3) + circle(c, x, y + 10, 4, { fill: col });

// the eleven stage pictograms, centred on (x, y)
const SICON = {
  reception: (c, x, y, col) => camera(c, x, y, col),
  chiffrage: (c, x, y, col) => rect(c, x - 18, y - 24, 36, 48, { fill: 'none', stroke: col, sw: 3, r: 4 }) + [-10, 0, 10].map((d) => seg(c, x - 9, y + d, x + 9, y + d, col, 3)).join(''),
  accord: (c, x, y, col) => rect(c, x - 22, y - 22, 44, 44, { fill: 'none', stroke: col, sw: 3, r: 8 }) + tick(c, x, y, col, 4, 0.9),
  pieces: (c, x, y, col) => rect(c, x - 22, y - 12, 44, 34, { fill: 'none', stroke: col, sw: 3, r: 3 }) + poly(c, [[x - 22, y - 12], [x - 14, y - 24], [x + 14, y - 24], [x + 22, y - 12]], { stroke: col, sw: 3 }) + seg(c, x, y - 12, x, y + 4, col, 3),
  demontage: (c, x, y, col) => rect(c, x - 28, y - 10, 20, 30, { fill: 'none', stroke: col, sw: 3, r: 3 }) + rect(c, x + 8, y - 10, 20, 30, { fill: 'none', stroke: col, sw: 3, r: 3 })
    + poly(c, [[x - 26, y - 22], [x - 14, y - 29], [x - 14, y - 15]], { fill: col }) + poly(c, [[x + 26, y - 22], [x + 14, y - 29], [x + 14, y - 15]], { fill: col }) + seg(c, x - 14, y - 22, x + 14, y - 22, col, 2, ' stroke-dasharray="3 4"'),
  tolerie: (c, x, y, col) => seg(c, x - 18, y + 22, x + 4, y - 2, col, 6) + poly(c, [[x - 6, y - 20], [x + 20, y + 6], [x + 28, y - 2], [x + 2, y - 28]], { fill: col }),
  preparation: (c, x, y, col) => rect(c, x - 24, y - 2, 48, 20, { fill: 'none', stroke: col, sw: 3, r: 4 }) + rect(c, x - 10, y - 14, 20, 12, { fill: col, stroke: 'none', r: 3 }) + [-18, 0, 18].map((d) => circle(c, x + d, y + 28, 3, { fill: col })).join(''),
  peinture: (c, x, y, col) => rect(c, x - 24, y - 16, 30, 18, { fill: 'none', stroke: col, sw: 3, r: 4 }) + seg(c, x - 14, y + 2, x - 18, y + 22, col, 5) + seg(c, x + 6, y - 7, x + 14, y - 7, col, 4) + [[22, -16], [26, -7], [22, 2]].map(([dx, dy]) => circle(c, x + dx, y + dy, 3, { fill: col })).join(''),
  remontage: (c, x, y, col) => poly(c, arc(x, y, 20, 30, 390, 6).slice(0, 6), { stroke: col, sw: 3 }) + circle(c, x, y, 8, { fill: 'none', stroke: col, sw: 3 }),
  controle: (c, x, y, col) => circle(c, x - 6, y - 6, 16, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x + 6, y + 6, x + 20, y + 20, col, 5),
  livraison: (c, x, y, col) => camera(c, x, y, col),
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'crk0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: TEAL }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the viewfinder around the car
  const corner = (x, y, dx, dy) => path(c, [[x + dx * 40, y], [x, y], [x, y + dy * 40]], MIST, 4);
  s += mv(P, `${P}-frame 3.2s ease-in-out infinite`, corner(96, 396, 1, 1) + corner(700, 396, -1, 1) + corner(96, 648, 1, -1) + corner(700, 648, -1, -1));
  s += one(c, 120, 440, t.frame, 14, { fill: GOLD, weight: 500 });
  s += carSide(c, 400, 604, 1.3);
  s += mv(P, `${P}-blink 1.8s ease-in-out infinite`, circle(c, 400 + 34 * 1.3, 604 - 52 * 1.3, 28, { fill: tint(ROSE, 0.25), stroke: ROSE, sw: 4 }));
  s += mv(P, `${P}-flash 3.2s ease-out infinite`, rect(c, 96, 396, 604, 252, { fill: '#FFFFFF', stroke: 'none', r: 4 }), 'opacity:0;');
  // the phone that receives "car ready"
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 720, 520, 884, 520, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, 900, 380, 210, 268, { fill: BODY, stroke: STEEL, sw: 3, r: 30 }) + rect(c, 914, 398, 182, 236, { fill: DEEP, stroke: EDGE, sw: 2, r: 18 });
  s += mid(c, 1005, 440, t.file, 8, { fill: C.fg, weight: 500 });
  [0, 1, 2, 3, 4].forEach((j) => { s += circle(c, 941 + j * 32, 470, 9, { fill: LIME }); });
  s += mv(P, `${P}-pop 4s ease-out infinite`, rect(c, 922, 494, 166, 96, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 14 }) + t.ready.map((l, i) => mid(c, 1005, 532 + i * 36, l, 8, { fill: C.fg })).join(''), 'transform-box:fill-box;transform-origin:center;');
  s += circle(c, 1005, 612, 16, { fill: LIME }) + tick(c, 1005, 612, DEEP, 4, 0.8);
  return s + `<style>@keyframes ${P}-frame{0%,100%{opacity:1}50%{opacity:.45}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-flash{0%,78%{opacity:0}82%{opacity:.35}92%,100%{opacity:0}}@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-pop{0%{transform:scale(.85);opacity:0}15%,100%{transform:scale(1);opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. reception: one photo per zone ─────────────────────────────────────
export const ZONES = ['avant', 'arriere', 'gauche', 'droite', 'toit', 'interieur', 'tableau'];
export const Z_ON = ['avant', 'arriere', 'gauche'];
const ZCOL = { avant: SKY, arriere: LILAC, gauche: TEAL, droite: CORAL, toit: SAND, interieur: LIME, tableau: GOLD };
// exterior zones on the top view (logical x around 340, never mirrored): [x, y, w, h, r], camera [x, y], label [x, y]
const ZSHAPE = {
  avant: [[232, 304, 216, 118, 40], [340, 360], [340, 284]],
  arriere: [[232, 706, 216, 90, 36], [340, 752], [340, 842]],
  gauche: [[212, 432, 28, 262, 10], [150, 520], [150, 576]],
  droite: [[440, 432, 28, 262, 10], [530, 520], [530, 576]],
  toit: [[268, 496, 144, 150, 12], [340, 534], [340, 600]],
};

export function reception(t, rtl, on0 = Z_ON) {
  const c = ctx(rtl); const P = 'crr'; const H = 1390;
  const st0 = Object.fromEntries(ZONES.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-flash{0%,84%{opacity:0}88%{opacity:.55}96%,100%{opacity:0}}`];
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the car, seen from above: moved to its side of the page for Arabic, never mirrored
  s += rect(c, 80, 206, 520, 834, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const CX = c.X(340); const N = { ...c, X: (x) => CX + (x - 340), RX: (x) => CX + (x - 340) };
  s += carTop(N, 340, 300);
  Object.entries(ZSHAPE).forEach(([k, [[x, y, w, h, r], [ix, iy], [lx, ly]]], q) => {
    const col = ZCOL[k]; const i = ZONES.indexOf(k);
    s += state([k], [], rect(N, x, y, w, h, { fill: tint(col, 0.42), stroke: col, sw: 3, r }) + mv(P, `${P}-flash 6s ease-out ${(q * 0.9).toFixed(1)}s infinite`, rect(N, x, y, w, h, { fill: '#FFFFFF', stroke: 'none', r }), 'opacity:0;')
      + camera(N, ix, iy, col, 0.9) + mid(N, lx, ly, t.names[i], 9, { fill: col, weight: 500 }), ` data-zone="${k}" data-photo="1"`);
    s += state([], [k], mv(P, `${P}-blink 1.6s ease-in-out infinite`, rect(N, x, y, w, h, { fill: 'none', stroke: ROSE, sw: 3, r, dash: '7 6' })) + mid(N, lx, ly, t.names[i], 9, { fill: ROSE }), ` data-zone="${k}" data-photo="0"`);
  });
  // interior and dashboard, under the car
  [['interieur', 878, seat], ['tableau', 950, gauge]].forEach(([k, y, ic]) => {
    const col = ZCOL[k]; const i = ZONES.indexOf(k);
    s += state([k], [], rect(c, 100, y, 480, 60, { fill: tint(col, 0.14), stroke: col, sw: 2, r: 12 }) + ic(c, 136, y + 28, col) + one(c, 176, y + 40, t.names[i], 18, { fill: col, weight: 500 }) + camera(c, 540, y + 30, col, 0.8), ` data-zone="${k}" data-photo="1"`);
    s += state([], [k], rect(c, 100, y, 480, 60, { fill: 'none', stroke: ROSE, sw: 2, r: 12, dash: '7 6' }) + ic(c, 136, y + 28, tint(ROSE, 0.7)) + one(c, 176, y + 40, t.names[i], 18, { fill: ROSE }), ` data-zone="${k}" data-photo="0"`);
  });
  // the reception record
  s += rect(c, 630, 206, 490, 834, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 654, 254, t.ficheTitle, 32, { fill: C.fg, weight: 500 });
  ZONES.forEach((k, i) => {
    const y0 = 284 + i * 100; const col = ZCOL[k];
    s += state([k], [], circle(c, 668, y0 + 36, 16, { fill: col }) + tick(c, 668, y0 + 36, DEEP, 3, 0.6) + one(c, 698, y0 + 30, t.names[i], 26, { fill: C.fg, weight: 500 }) + one(c, 698, y0 + 70, t.zoneOn[i], 29, { fill: col }));
    s += state([], [k], circle(c, 668, y0 + 36, 15, { fill: 'none', stroke: ROSE, sw: 3 }) + cross(c, 668, y0 + 36, ROSE, 5, 3) + one(c, 698, y0 + 30, t.names[i], 26, { fill: C.fg55, weight: 500 }) + one(c, 698, y0 + 70, t.zoneOff[i], 29, { fill: ROSE }));
  });
  s += one(c, 654, 1012, t.sign, 32, { fill: C.fg55 });
  // the scene at pickup
  const DY = 1070;
  s += rect(c, 80, DY, 1040, 170, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + put(c, 104, DY + 46, t.dispute, 1000, 30, 1, 0, { fill: C.fg, weight: 500 });
  s += state(['droite'], [], circle(c, 124, DY + 100, 18, { fill: OKC }) + tick(c, 124, DY + 100, DEEP, 4, 0.7) + put(c, 156, DY + 110, t.disputeOn, 940, 28, 2, 36, { fill: OKC }), ' data-dispute="settled"');
  s += state([], ['droite'], mv(P, `${P}-blink 1.6s ease-in-out infinite`, circle(c, 124, DY + 100, 18, { fill: ROSE }) + cross(c, 124, DY + 100, DEEP, 6, 4)) + put(c, 156, DY + 110, t.disputeOff, 940, 28, 2, 36, { fill: ROSE }), ' data-dispute="open"');
  s += foot(c, t, DY + 170 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the estimate, line by line ─────────────────────────────────────────
export const CASES = ['parechoc', 'portiere', 'chocavant'];
const C_DEF = 'chocavant';
// constructed: [operation, item, hours or null (materials, recorded at mixing), part origin if a part is ordered]
export const LINES = {
  parechoc: [['reparer', 'pcAr', 1.0], ['peindre', 'pcAr', 2.0], ['produits', 'peinture', null]],
  portiere: [['demonter', 'garniture', 0.8], ['reparer', 'porte', 2.5], ['peindre', 'porte', 2.5], ['peindre', 'aile', 1.0], ['produits', 'peinture', null]],
  chocavant: [['remplacer', 'pcAv', 0.8, 'adaptable'], ['remplacer', 'calandre', 0.3, 'adaptable'], ['remplacer', 'phare', 0.5, 'origine'], ['peindre', 'pcAv', 2.0], ['produits', 'peinture', null]],
};
// constructed: the supplement v2, found after dismantling
export const SUPP = { chocavant: [['remplacer', 'absorbeur', 0.4, 'origine'], ['reparer', 'traverse', 1.5]] };
export const ctally = (k) => {
  const all = [...LINES[k], ...(SUPP[k] || [])];
  const tol = all.filter(([op, , h]) => op !== 'peindre' && h != null).reduce((a, [, , h]) => a + h, 0);
  const pei = all.filter(([op]) => op === 'peindre').reduce((a, [, , h]) => a + h, 0);
  return { lines: all.length, tol: Math.round(tol * 10) / 10, pei: Math.round(pei * 10) / 10, parts: all.filter((l) => l[3]).length };
};
const OPC = { remplacer: SKY, reparer: TEAL, peindre: GOLD, demonter: LILAC, produits: SAND };
// where the damage sits on the side-view car (car units), and the hidden part found behind it
const SPOT = { parechoc: [-194, -40], portiere: [34, -52], chocavant: [196, -40] };

export function chiffrage(t, rtl, v0 = C_DEF) {
  const c = ctx(rtl); const P = 'crc'; const H = 1400;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-in{0%{opacity:0;transform:translateY(10px)}100%{opacity:1;transform:translateY(0)}}`];
  CASES.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H);
  CASES.forEach((v, k) => { s += when(v, put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg })); });
  // the car and where it is damaged
  s += rect(c, 80, 206, 520, 334, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + carSide(c, 340, 440, 1);
  CASES.forEach((v, k) => {
    const [dx, dy] = SPOT[v];
    let g = mv(P, `${P}-blink 1.6s ease-in-out infinite`, circle(c, 340 + dx, 440 + dy, 30, { fill: tint(ROSE, 0.22), stroke: ROSE, sw: 4 }));
    if (SUPP[v]) g += rect(c, 340 + 140, 440 - 74, 48, 58, { fill: 'none', stroke: CORAL, sw: 3, r: 6, dash: '6 5' }) + mid(c, 340 + 164, 440 - 92, t.hidden, 9, { fill: CORAL });
    g += mid(c, 340, 518, t.caseNames[k], 30, { fill: C.fg, weight: 500 });
    s += when(v, g, ` data-case="${v}"`);
  });
  // the estimate card
  s += rect(c, 630, 206, 490, 334, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 654, 252, t.cardTitle, 32, { fill: C.fg, weight: 500 });
  CASES.forEach((v, k) => {
    s += when(v, t.cards[k].map(([a, b], i) => one(c, 654, 300 + i * 80, a, 32, { fill: C.fg55 }) + one(c, 654, 338 + i * 80, b, 32, { fill: i === 2 && SUPP[v] ? CORAL : TEAL, weight: 500 })).join(''));
  });
  // the estimate table
  const TY = 580;
  t.cols.forEach((h, j) => { s += say(c, [100, 320, 800, 1100][j], TY, h, { size: 28, fill: C.fg55, anchor: j === 3 ? 'end' : 'start' }); });
  s += seg(c, 80, TY + 14, 1120, TY + 14, EDGE, 2);
  const row = ([op, item, hrs, origin], y0) => {
    const col = OPC[op];
    let g = rect(c, 100, y0, 200, 50, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 10 }) + mid(c, 200, y0 + 35, t.ops[op], 13, { fill: col, weight: 500 }) + one(c, 320, y0 + 35, t.items[item], 33, { fill: C.fg });
    if (origin) g += rect(c, 790, y0 + 4, 170, 42, { fill: 'none', stroke: STEEL, sw: 2, r: 21 }) + mid(c, 875, y0 + 34, t.origins[origin], 11, { fill: MIST });
    g += say(c, 1100, y0 + 35, hrs == null ? t.byMix : t.h(hrs), { size: 28, anchor: 'end', fill: hrs == null ? C.fg55 : C.fg, weight: 500 });
    return g;
  };
  CASES.forEach((v) => {
    let g = ''; let i = 0;
    LINES[v].forEach((l) => { g += row(l, TY + 30 + i * 64); i += 1; });
    if (SUPP[v]) {
      const y0 = TY + 30 + i * 64; i += 1;
      g += mv(P, `${P}-in .8s ease-out both`, rect(c, 80, y0, 1040, 50, { fill: tint(CORAL, 0.1), stroke: CORAL, sw: 2, r: 10, dash: '8 6' }) + put(c, 104, y0 + 35, t.supp, 1000, 28, 1, 0, { fill: CORAL, weight: 500 }));
      SUPP[v].forEach((l) => { g += row(l, TY + 30 + i * 64); i += 1; });
    }
    s += when(v, g, ` data-estimate="${v}" data-lines="${ctally(v).lines}"`);
  });
  // totals: hours and a count of parts, never money
  const KY = 1130;
  [['tol', TEAL], ['pei', GOLD], ['parts', SKY]].forEach(([key, col], j) => {
    const x = 80 + j * 360;
    s += rect(c, x, KY, 320, 120, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 });
    CASES.forEach((v) => { const k = ctally(v); s += when(v, say(c, x + 160, KY + 62, key === 'parts' ? fig(c, k.parts) : t.h(k[key]), { size: 46, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x + 160, KY + 102, t.kinds[j], 20, { fill: col });
  });
  s += foot(c, t, KY + 120 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the paint booth: the bottleneck ────────────────────────────────────
export const K_MIN = 1;
export const K_MAX = 8;
const K_DEF = 6;
// constructed: four booth cycles a day (preparation in the booth, paint, drying), a shop setting
export const CYCLES = 4;
export const CARS = Array.from({ length: K_MAX - K_MIN + 1 }, (_, q) => K_MIN + q);
export const ktally = (v) => ({ today: Math.min(v, CYCLES), tomorrow: Math.max(0, v - CYCLES), free: Math.max(0, CYCLES - v) });
const KCOL = [SKY, CORAL, TEAL, LILAC, SAND, LIME, GOLD, ROSE];

export function cabine(t, rtl, v0 = K_DEF) {
  const c = ctx(rtl); const P = 'crb'; const H = 1490;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-sweep{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const above = (i) => CARS.filter((w) => w > i);
  let s = top(c, t, H);
  CARS.forEach((v) => { const k = ktally(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-ready="${v}" data-today="${k.today}" data-tomorrow="${k.tomorrow}" data-free="${k.free}" data-constructed-example="1"`); });
  // cars ready for paint
  s += rect(c, 80, 206, 1040, 200, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 250, t.readyTitle, 62, { fill: C.fg, weight: 500 });
  const place = (x, y, i) => rect(c, x, y, 116, 124, { fill: tint(KCOL[i], 0.1), stroke: KCOL[i], sw: 2, r: 10 }) + carSide(c, x + 58, y + 62, 0.24, { stroke: KCOL[i] }) + mid(c, x + 58, y + 108, t.car(i + 1), 7, { fill: C.fg, weight: 500 });
  CARS.forEach((v, i) => {
    const x = 100 + i * 128;
    s += rect(c, x, 268, 116, 124, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '6 6' });
    s += at(above(i), place(x, 268, i), ` data-car="${i + 1}"`);
  });
  // the booth today
  s += rect(c, 80, 430, 1040, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 474, t.boothTitle, 62, { fill: C.fg, weight: 500 });
  for (let i = 0; i < CYCLES; i += 1) {
    const x = 100 + i * 255;
    s += rect(c, x, 496, 235, 210, { fill: DEEP, stroke: EDGE, sw: 2, r: 12 });
    let g = rect(c, x, 496, 235, 210, { fill: tint(KCOL[i], 0.1), stroke: KCOL[i], sw: 2, r: 12 }) + carSide(c, x + 117, 612, 0.4, { stroke: KCOL[i] }) + mid(c, x + 117, 660, t.car(i + 1), 7, { fill: C.fg, weight: 500 });
    const bx = x + 20; const bw = 195;
    g += rect(c, bx, 676, bw * 0.3, 14, { fill: tint(SAND, 0.5), stroke: 'none', r: 4 }) + rect(c, bx + bw * 0.3, 676, bw * 0.45, 14, { fill: tint(GOLD, 0.55), stroke: 'none', r: 4 }) + rect(c, bx + bw * 0.75, 676, bw * 0.25, 14, { fill: tint(LILAC, 0.5), stroke: 'none', r: 4 });
    g += mv(P, `${P}-sweep 6s linear ${(i * 0.7).toFixed(1)}s infinite`, rect(c, bx, 676, bw, 14, { fill: 'rgba(255,255,255,.55)', stroke: 'none', r: 4 }), `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;`);
    s += at(above(i), g, ` data-cycle="${i + 1}" data-busy="1"`);
    s += at(CARS.filter((w) => w <= i), mid(c, x + 117, 620, t.free, 10, { fill: C.fg55 }), ` data-cycle="${i + 1}" data-busy="0"`);
    s += one(c, x + 18, 536, t.slots[i], 8, { fill: C.fg, weight: 500 });
  }
  s += put(c, 104, 742, t.legend, 1000, 28, 1, 0, { fill: C.fg55 });
  // tomorrow morning's queue
  s += rect(c, 80, 790, 1040, 180, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 834, t.tomorrowTitle, 62, { fill: C.fg, weight: 500 });
  CARS.forEach((v, i) => { if (i >= CYCLES) s += at(above(i), mv(P, `${P}-blink 2.4s ease-in-out infinite`, place(100 + (i - CYCLES) * 128, 846, i)), ` data-car="${i + 1}" data-waits="1"`); });
  s += at(CARS.filter((w) => w <= CYCLES), put(c, 104, 914, t.none, 1000, 28, 1, 0, { fill: C.fg55 }));
  // three counters
  const KY = 1000;
  [['today', LIME], ['tomorrow', ROSE], ['free', SAND]].forEach(([key, col], j) => {
    const x = 80 + j * 360;
    s += rect(c, x, KY, 320, 130, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 });
    CARS.forEach((v) => { s += at([v], say(c, x + 160, KY + 66, fig(c, ktally(v)[key]), { size: 52, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x + 160, KY + 110, t.kinds[j], 20, { fill: col });
  });
  // what the workshop manager knows this morning
  const TY = KY + 156;
  s += rect(c, 80, TY, 1040, 190, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 190, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.memLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  CARS.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.mems[q], 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, TY + 190 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. a car's path through the shop ──────────────────────────────────────
export const STAGES = ['reception', 'chiffrage', 'accord', 'pieces', 'demontage', 'tolerie', 'preparation', 'peinture', 'remontage', 'controle', 'livraison'];
const PHOTO_AT = [0, 4, 10];
const SPOS = [[190, 330], [430, 330], [670, 330], [910, 330], [910, 560], [670, 560], [430, 560], [190, 560], [190, 790], [430, 790], [670, 790]];
const SROUTE = [SPOS[0], SPOS[1], SPOS[2], SPOS[3], [1050, 330], [1050, 560], SPOS[4], SPOS[5], SPOS[6], SPOS[7], [110, 560], [110, 790], SPOS[8], SPOS[9], SPOS[10]];
const STC = [SKY, SAND, OKC, LILAC, CORAL, TEAL, SAND, GOLD, LILAC, SKY, LIME];

export function parcours(t, rtl) {
  const c = ctx(rtl); const P = 'crp'; const H = 1260; const N = STAGES.length; const T = N * 2;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-48}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.25}}`];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += rect(c, 80, 206, 1040, 720, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + path(c, SROUTE, EDGE, 6);
  s += mv(P, `${P}-run 1.6s linear infinite`, path(c, SROUTE, tint(GOLD, 0.7), 4, ' stroke-dasharray="14 10"'));
  // the supplement loop: dismantling back to approval
  s += path(c, [[878, 526], [704, 364]], CORAL, 3, ' stroke-dasharray="8 7"') + poly(c, [[704, 364], [724, 368], [712, 382]], { fill: CORAL });
  s += say(c, 650, 474, t.supp, { size: 28, anchor: 'end', fill: CORAL, weight: 500 });
  STAGES.forEach((k, i) => {
    const [x, y] = SPOS[i]; const col = STC[i];
    s += circle(c, x, y, 44, { fill: DEEP, stroke: EDGE, sw: 3 }) + SICON[k](c, x, y, tint(MIST, 0.6)) + mid(c, x, y + 82, t.stages[i], 14, { fill: C.fg70 });
    if (PHOTO_AT.includes(i)) s += circle(c, x + 42, y - 42, 24, { fill: GOLD }) + camera(c, x + 42, y - 43, DEEP, 0.62, GOLD);
    // each stage lights up in turn: its own keyframes, so the cycle stays in step
    const a = ((i * 2) / T) * 100; const b = (((i + 1) * 2) / T) * 100;
    keys.push(`@keyframes ${P}-l${i}{0%,${Math.max(0, a - 0.01).toFixed(2)}%{opacity:0}${a.toFixed(2)}%,${(b - 0.5).toFixed(2)}%{opacity:1}${b.toFixed(2)}%,100%{opacity:0}}`);
    s += `<g class="${P}-mv" style="animation:${P}-l${i} ${T}s linear infinite" opacity="${i === 7 ? 1 : 0}">${circle(c, x, y, 44, { fill: tint(col, 0.18), stroke: col, sw: 4 }) + circle(c, x, y, 58, { fill: 'none', stroke: col, sw: 3 }) + SICON[k](c, x, y, col)}</g>`;
  });
  // arrival and departure photos
  [[800, ROSE], [960, LIME]].forEach(([x, col], j) => {
    s += rect(c, x, 720, 140, 110, { fill: DEEP, stroke: col, sw: 2, r: 8 }) + carSide(c, x + 70, 790, 0.28);
    s += j ? circle(c, x + 116, 744, 14, { fill: LIME }) + tick(c, x + 116, 744, DEEP, 3, 0.5) : circle(c, x + 70 + 34 * 0.28, 790 - 52 * 0.28, 12, { fill: tint(ROSE, 0.3), stroke: ROSE, sw: 3 });
    s += mid(c, x + 70, 866, t.frames[j], 9, { fill: col });
  });
  // why a car is blocked
  const BY = 950;
  s += rect(c, 80, BY, 1040, 160, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, BY + 46, t.blockTitle, 60, { fill: C.fg, weight: 500 });
  t.blocks.forEach((b, j) => {
    const x = 104 + j * 340;
    s += rect(c, x, BY + 72, 320, 64, { fill: tint(ROSE, 0.08), stroke: ROSE, sw: 2, r: 32 }) + mv(P, `${P}-blink 1.6s ease-in-out ${(j * 0.5).toFixed(1)}s infinite`, circle(c, x + 32, BY + 104, 10, { fill: ROSE })) + one(c, x + 56, BY + 114, b, 18, { fill: C.fg });
  });
  s += foot(c, t, BY + 160 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the customer's tracking link ───────────────────────────────────────
const TCOL = [SKY, OKC, LILAC, TEAL, GOLD, SKY, LIME];
export function suivi(t, rtl) {
  const c = ctx(rtl); const P = 'crs'; const H = 1370; const D = 16;
  const keys = [`@keyframes ${P}-pop{0%,58%{opacity:0;transform:scale(.92)}63%,94%{opacity:1;transform:scale(1)}98%,100%{opacity:0}}@keyframes ${P}-run{to{stroke-dashoffset:-42}}`];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the customer's phone
  s += rect(c, 80, 206, 380, 820, { fill: BODY, stroke: STEEL, sw: 3, r: 40 }) + rect(c, 98, 226, 344, 780, { fill: DEEP, stroke: EDGE, sw: 2, r: 26 });
  s += one(c, 122, 278, t.phoneTitle, 22, { fill: C.fg, weight: 500 });
  s += rect(c, 116, 296, 308, 200, { fill: tint(TEAL, 0.14), stroke: TEAL, sw: 2, r: 16 }) + put(c, 136, 334, t.sms, 270, 28, 5, 32, { fill: C.fg });
  s += seg(c, 140, 534, 140, 894, EDGE, 3);
  t.steps.forEach((l, i) => {
    const y = 544 + i * 60; const col = TCOL[i];
    s += circle(c, 140, y - 10, 14, { fill: DEEP, stroke: EDGE, sw: 3 }) + one(c, 172, y, l, 19, { fill: C.fg55 });
    const a = 4 + i * 7;
    keys.push(`@keyframes ${P}-d${i}{0%,${a}%{opacity:0}${a + 3}%,94%{opacity:1}98%,100%{opacity:0}}`);
    s += `<g class="${P}-mv" style="animation:${P}-d${i} ${D}s ease-out infinite" opacity="${i < 5 ? 1 : 0}">${circle(c, 140, y - 10, 15, { fill: col }) + tick(c, 140, y - 10, DEEP, 3, 0.55) + one(c, 172, y, l, 19, { fill: C.fg })}</g>`;
  });
  s += one(c, 122, 942, t.photos, 18, { fill: C.fg70 });
  [0, 1, 2].forEach((j) => { const x = 122 + j * 104; s += rect(c, x, 954, 92, 44, { fill: tint(STEEL, 0.12), stroke: EDGE, sw: 2, r: 6 }) + carSide(c, x + 46, 988, 0.16); });
  // the "ready" message
  s += rect(c, 490, 206, 630, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 514, 252, t.readyTitle, 40, { fill: C.fg55 });
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 462, 380, 486, 380, LIME, 4, ' stroke-dasharray="8 6"'));
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-pop ${D}s ease-out infinite">${rect(c, 514, 276, 582, 120, { fill: tint(LIME, 0.14), stroke: LIME, sw: 2, r: 18 }) + put(c, 540, 324, t.ready, 530, 28, 2, 38, { fill: C.fg })}</g>`;
  s += carSide(c, 620, 500, 0.42) + rect(c, 760, 458, 200, 52, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 26 }) + mid(c, 860, 494, t.steps[6], 12, { fill: LIME, weight: 500 });
  // delivery, before and after
  s += rect(c, 490, 566, 630, 460, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 514, 612, t.deliveryTitle, 40, { fill: C.fg, weight: 500 });
  [[514, ROSE, t.before], [821, LIME, t.after]].forEach(([x, col, lab], j) => {
    s += rect(c, x, 640, 285, 250, { fill: DEEP, stroke: col, sw: 2, r: 10 }) + carSide(c, x + 142, 800, 0.6);
    s += j ? circle(c, x + 252, 672, 18, { fill: LIME }) + tick(c, x + 252, 672, DEEP, 4, 0.7) : circle(c, x + 142 + 34 * 0.6, 800 - 52 * 0.6, 18, { fill: tint(ROSE, 0.3), stroke: ROSE, sw: 3 });
    s += mid(c, x + 142, 868, lab, 9, { fill: col, weight: 500 });
  });
  s += one(c, 514, 940, t.sign, 40, { fill: C.fg70 }) + path(c, [[520, 984], [548, 962], [566, 990], [592, 960], [612, 986], [650, 972], [700, 978]], MIST, 3);
  // four messages sent by the app
  const KC = [TEAL, CORAL, LIME, GOLD];
  t.chain.forEach(([a, b], i) => {
    const x = 80 + i * 265; const col = KC[i];
    s += rect(c, x, 1060, 245, 160, { fill: tint(col, 0.08), stroke: col, sw: 2, r: 14 }) + circle(c, x + 36, 1106, 20, { fill: col }) + say(c, x + 36, 1116, fig(c, i + 1), { size: 28, anchor: 'middle', fill: DEEP, weight: 600 })
      + one(c, x + 66, 1117, a, 12, { fill: col, weight: 500 }) + put(c, x + 24, 1170, b, 210, 28, 2, 34, { fill: C.fg70 });
  });
  s += foot(c, t, 1220 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function receptionControls(locale) {
  const t = words(locale).reception;
  return { type: 'toggles', label: t.label, options: ZONES.map((value, i) => ({ value, label: t.options[i], on: Z_ON.includes(value) })), readout: (st) => t.say(st, ZONES) };
}
export function chiffrageControls(locale) {
  const t = words(locale).chiffrage;
  return { type: 'choice', label: t.label, default: C_DEF, options: CASES.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(CASES.indexOf(v), v, LINES[v], SUPP[v] || [], ctally(v)) };
}
export function cabineControls(locale) {
  const t = words(locale).cabine; const d = drawn(locale).cabine;
  return { type: 'range', label: t.label, min: K_MIN, max: K_MAX, step: 1, default: K_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, ktally(v), d.mems[CARS.indexOf(v)]) };
}
