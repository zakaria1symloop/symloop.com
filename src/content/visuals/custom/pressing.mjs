// Bespoke animated figures for the 2027 post "Logiciel pressing en Algérie" (an app that follows each garment from
// the counter to the rail and back to the right customer, and how it is built).
//  coverArt():  the cover; a rail of five shirts on hangers swinging gently, one with its rail place (B · 14), a
//               ticket with a QR code, and a phone that receives the "ready" message.
//  parcours():  reader-driven choice (data-choice): the seven steps of one item (received, sorted, cleaning, ironing,
//               checked, on the rail, handed over) on a U-shaped workshop circuit that ends at the counter. The chosen
//               step lights up with the path already covered and the item's tag above it; below, the item's record
//               (3 lines = rows[i]) and the customer's phone (7 progress dots, status, message or "no message").
//  gardes():    reader-driven toggles (data-t-*): five safeguards (tag per item, photo at drop-off, rail place, ready
//               message, count at transfers) and six Saturday scenes. A scene needs one or two safeguards (SCENES);
//               each card is avoided / partly avoided / back for every combination, drawn with :not() selectors.
//               At the bottom, the item's record in five boxes, filled or empty.
//  atelier():   reader-driven range (data-v, 1 to 6): drop-off points around one central workshop. Shops with a bag
//               of PER_POINT items, dotted roads, the workshop where bags are counted, and the workshop board (five
//               step columns, one block per point = DIST, a late item at ironing = LATE_AT). Counters = atally(v).
//  comptoir():  a drop-off in about a minute: a time bar in five parts (SEC), the counter tablet (phone number, six
//               big item buttons with counts, one defect with a photo, the due date from the workshop load), the
//               printed ticket with a QR code, and six tags appearing one after another.
//  domicile():  a pickup and delivery round: a map with four stops and a legend, the driver's phone at stop B (photo
//               of the bag, count, Confirm), the customer's phone with the message, and the bag's path in four steps.
// Every count, code, time and duration is a constructed example. Coordinates are logical and mirrored for Arabic;
// shapes are drawn around the mirrored point, never flipped as a block. Animation is CSS only. A state only switches
// when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written
// on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './pressing-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11161D';
const DEEP = '#06080C';
const BODY = '#1B222B';
const EDGE = '#3A4654';
const MIST = '#C4CDD7';
const STEEL = '#8E9AA9';
const PAPER = '#F4F0E8';
const SKY = '#7DB8FF';
const TEAL = '#4FD1C5';
const SAND = '#E9C46A';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';
const OKC = '#6EE7A8';
const FAINT = 'rgba(255,255,255,.34)';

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
// A text that needs more lines than allowed is reported to globalThis.__psOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__psOver) globalThis.__psOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__psOver) globalThis.__psOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__psOver) globalThis.__psOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: TEAL });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;

// ── small drawn things ─────────────────────────────────────────────────────
// a shirt, collar at (x, y), scale k (130 k tall, 128 k wide)
const SHIRT = [[-14, 0], [-44, 10], [-64, 48], [-46, 58], [-38, 42], [-38, 130], [38, 130], [38, 42], [46, 58], [64, 48], [44, 10], [14, 0], [0, 16]];
const shirt = (c, x, y, k, o) => poly(c, SHIRT.map(([dx, dy]) => [x + dx * k, y + dy * k]), o);
// a hanger whose shoulders sit on the shirt at (x, y); the hook curls 28 k above
const hanger = (c, x, y, k, col, w = 3) => path(c, [[x - 46 * k, y + 10 * k], [x, y - 6 * k], [x + 46 * k, y + 10 * k]], col, w)
  + path(c, [[x, y - 6 * k], [x, y - 16 * k], [x + 6 * k, y - 22 * k], [x + 1 * k, y - 28 * k], [x - 5 * k, y - 25 * k]], col, w);
// a garment tag with its hole
const tagIcon = (c, x, y, col, s = 1) => poly(c, [[x - 14 * s, y - 10 * s], [x, y - 24 * s], [x + 14 * s, y - 10 * s], [x + 14 * s, y + 22 * s], [x - 14 * s, y + 22 * s]], { stroke: col, sw: 3 })
  + circle(c, x, y - 10 * s, 4 * s, { fill: col }) + seg(c, x - 7 * s, y + 4 * s, x + 7 * s, y + 4 * s, col, 2) + seg(c, x - 7 * s, y + 13 * s, x + 7 * s, y + 13 * s, col, 2);
// a bag with a handle
const bag = (c, x, y, col, k = 1) => poly(c, [[x - 20 * k, y - 12 * k], [x + 20 * k, y - 12 * k], [x + 24 * k, y + 26 * k], [x - 24 * k, y + 26 * k]], { fill: tint(col, 0.2), stroke: col, sw: 3 }) + path(c, arc(x, y - 12 * k, 10 * k, 180, 0, 10), col, 3);
// a shop with a striped awning
const shop = (c, x, y, col) => rect(c, x - 34, y - 6, 68, 44, { fill: tint(col, 0.12), stroke: col, sw: 2, r: 2 })
  + [0, 1, 2, 3].map((i) => poly(c, [[x - 38 + i * 19, y - 24], [x - 19 + i * 19, y - 24], [x - 19 + i * 19, y - 6], [x - 38 + i * 19, y - 6]], { fill: i % 2 ? tint(col, 0.25) : col })).join('')
  + rect(c, x - 8, y + 12, 16, 26, { fill: DEEP, stroke: col, sw: 2, r: 1 });
// a workshop with a saw-tooth roof
const factory = (c, x, y, col) => poly(c, [[x - 34, y + 24], [x - 34, y - 8], [x - 17, y - 22], [x - 17, y - 8], [x, y - 22], [x, y - 8], [x + 17, y - 22], [x + 17, y - 8], [x + 34, y - 22], [x + 34, y + 24]], { fill: tint(col, 0.15), stroke: col, sw: 3 });
// a delivery van
const van = (c, x, y, col) => rect(c, x - 36, y - 20, 50, 34, { fill: tint(col, 0.2), stroke: col, sw: 3, r: 4 }) + poly(c, [[x + 14, y - 12], [x + 28, y - 12], [x + 38, y], [x + 38, y + 14], [x + 14, y + 14]], { fill: tint(col, 0.2), stroke: col, sw: 3 })
  + circle(c, x - 22, y + 18, 7, { fill: DEEP, stroke: col, sw: 3 }) + circle(c, x + 24, y + 18, 7, { fill: DEEP, stroke: col, sw: 3 });
// a QR code, top-left corner at (x, y), side s; a fixed pattern, three finder squares
const qr = (c, x, y, s, col) => {
  const n = 9; const u = s / n; let g = rect(c, x - 4, y - 4, s + 8, s + 8, { fill: '#FFFFFF', stroke: 'none', r: 2 });
  const finder = (i, j) => rect(c, x + i * u, y + j * u, 3 * u, 3 * u, { fill: col, stroke: 'none' }) + rect(c, x + (i + 1) * u, y + (j + 1) * u, u, u, { fill: '#FFFFFF', stroke: 'none' });
  g += finder(0, 0) + finder(6, 0) + finder(0, 6);
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    const inFinder = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
    if (!inFinder && (i * 7 + j * 13 + i * j) % 5 < 2) g += rect(c, x + i * u, y + j * u, u, u, { fill: col, stroke: 'none' });
  }
  return g;
};

// the seven step pictograms, centred on (x, y)
const SICON = {
  recu: (c, x, y, col) => tagIcon(c, x, y, col),
  tri: (c, x, y, col) => [-22, 0, 22].map((d) => rect(c, x + d - 9, y + 2, 18, 22, { fill: 'none', stroke: col, sw: 3, r: 3 })).join('') + seg(c, x, y - 26, x, y - 10, col, 3) + poly(c, [[x - 7, y - 13], [x, y - 4], [x + 7, y - 13]], { fill: col }),
  nettoyage: (c, x, y, col) => rect(c, x - 24, y - 26, 48, 52, { fill: 'none', stroke: col, sw: 3, r: 6 }) + circle(c, x, y + 5, 14, { fill: 'none', stroke: col, sw: 3 }) + circle(c, x - 13, y - 17, 3, { fill: col }) + seg(c, x + 2, y - 17, x + 15, y - 17, col, 3),
  repassage: (c, x, y, col) => poly(c, [[x - 30, y + 12], [x + 30, y + 12], [x + 30, y + 2], [x + 14, y - 10], [x - 18, y - 10]], { stroke: col, sw: 3 }) + path(c, [[x - 8, y - 10], [x - 4, y - 22], [x + 14, y - 22], [x + 18, y - 10]], col, 3)
    + [-14, 0, 14].map((d) => circle(c, x + d, y + 22, 2.5, { fill: col })).join(''),
  controle: (c, x, y, col) => circle(c, x - 6, y - 6, 16, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x + 6, y + 6, x + 20, y + 20, col, 5) + tick(c, x - 6, y - 7, col, 3, 0.6),
  rail: (c, x, y, col) => seg(c, x - 30, y - 24, x + 30, y - 24, col, 4) + seg(c, x, y - 24, x, y - 14, col, 3) + path(c, [[x - 24, y + 4], [x, y - 14], [x + 24, y + 4], [x - 24, y + 4]], col, 3) + rect(c, x - 16, y + 4, 32, 20, { fill: 'none', stroke: col, sw: 2, r: 2 }),
  remis: (c, x, y, col) => rect(c, x - 20, y - 8, 40, 32, { fill: 'none', stroke: col, sw: 3, r: 4 }) + path(c, arc(x, y - 8, 11, 180, 0, 10), col, 3),
};
// the five safeguard pictograms
const GICON = {
  etiquette: (c, x, y, col) => tagIcon(c, x, y, col),
  photo: (c, x, y, col) => rect(c, x - 22, y - 12, 44, 30, { fill: 'none', stroke: col, sw: 3, r: 5 }) + circle(c, x, y + 3, 9, { fill: 'none', stroke: col, sw: 3 }) + rect(c, x - 9, y - 19, 18, 7, { fill: col, stroke: 'none', r: 2 }),
  rail: (c, x, y, col) => SICON.rail(c, x, y, col),
  message: (c, x, y, col) => rect(c, x - 22, y - 18, 44, 30, { fill: 'none', stroke: col, sw: 3, r: 8 }) + poly(c, [[x - 12, y + 12], [x - 18, y + 22], [x - 2, y + 12]], { fill: col }) + [-9, 0, 9].map((d) => circle(c, x + d, y - 3, 3, { fill: col })).join(''),
  comptage: (c, x, y, col) => SICON.remis(c, x, y, col) + tick(c, x + 1, y + 8, col, 3, 0.6),
};
// the six scene pictograms
const SCICON = {
  chemise: (c, x, y, col) => shirt(c, x, y - 26, 0.4, { stroke: col, sw: 3, dash: '5 4' }),
  tache: (c, x, y, col) => shirt(c, x, y - 26, 0.4, { fill: tint(col, 0.15), stroke: col, sw: 3 }) + circle(c, x + 6, y + 4, 6, { fill: ROSE }),
  attente: (c, x, y, col) => circle(c, x, y, 22, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x, y, x, y - 14, col, 3) + seg(c, x, y, x + 10, y + 6, col, 3),
  jeudi: (c, x, y, col) => rect(c, x - 22, y - 18, 44, 40, { fill: 'none', stroke: col, sw: 3, r: 4 }) + rect(c, x - 22, y - 18, 44, 10, { fill: col, stroke: 'none', r: 3 })
    + [0, 1, 2].map((i) => [0, 1].map((j) => rect(c, x - 15 + i * 11, y - 2 + j * 11, 7, 7, { fill: i === 2 && j === 1 ? ROSE : col, stroke: 'none' })).join('')).join(''),
  oublies: (c, x, y, col) => seg(c, x - 30, y - 20, x + 30, y - 20, col, 3) + [-20, -7, 6, 19].map((d) => seg(c, x + d, y - 20, x + d, y + 20, col, 5)).join(''),
  hotel: (c, x, y, col) => [0, 1, 2].map((i) => rect(c, x - 24, y + 8 - i * 14, 48, 12, { fill: tint(col, 0.2), stroke: col, sw: 2, r: 3 })).join(''),
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'psk'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: TEAL }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the rail and five shirts on hangers
  s += seg(c, 80, 404, 640, 404, STEEL, 6) + seg(c, 86, 404, 86, 640, EDGE, 4) + seg(c, 634, 404, 634, 640, EDGE, 4);
  const GC = [SKY, PAPER, CORAL, LIME, LILAC]; const k = 0.62; const y = 421;
  [140, 245, 350, 455, 560].forEach((x, i) => {
    const inner = hanger(c, x, y, k, MIST, 3) + shirt(c, x, y, k, { fill: tint(GC[i], 0.22), stroke: GC[i], sw: 2.5 }) + rect(c, x + 10, y + 64, 14, 18, { fill: PAPER, stroke: 'none', r: 2 });
    s += `<g class="${P}-mv" style="transform-origin:${r1(c.X(x))}px 404px;animation:${P}-swing ${(3 + i * 0.4).toFixed(1)}s ease-in-out infinite">${inner}</g>`;
  });
  // the rail place of the fourth shirt
  s += seg(c, 455, 506, 455, 524, LIME, 2, ' stroke-dasharray="4 4"');
  s += mv(P, `${P}-blink 2.4s ease-in-out infinite`, rect(c, 395, 526, 120, 48, { fill: tint(LIME, 0.15), stroke: LIME, sw: 2, r: 10 }) + mid(c, 455, 560, t.tag, 8, { fill: LIME, weight: 500 }));
  // the ticket with its QR code
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 650, 520, 680, 520, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, 690, 396, 190, 244, { fill: PAPER, stroke: 'none', r: 6 });
  t.ticket.forEach((l, i) => { s += one(c, 708, 438 + i * 40, l, 11, { fill: DEEP, weight: i ? 400 : 600 }); });
  s += qr(c, 712, 544, 80, DEEP);
  // the phone that receives "ready"
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 888, 520, 912, 520, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, 920, 386, 200, 262, { fill: BODY, stroke: STEEL, sw: 3, r: 30 }) + rect(c, 934, 404, 172, 226, { fill: DEEP, stroke: EDGE, sw: 2, r: 18 });
  s += mv(P, `${P}-pop 4s ease-out infinite`, rect(c, 940, 424, 160, 96, { fill: tint(TEAL, 0.16), stroke: TEAL, sw: 2, r: 14 }) + t.ready.map((l, i) => mid(c, 1020, 462 + i * 36, l, 9, { fill: C.fg })).join(''), 'transform-box:fill-box;transform-origin:center;');
  s += circle(c, 1020, 576, 30, { fill: LIME }) + tick(c, 1020, 576, DEEP, 6, 1.2);
  return s + `<style>@keyframes ${P}-swing{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.45}}@keyframes ${P}-pop{0%{transform:scale(.85);opacity:0}15%,100%{transform:scale(1);opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. one item, seven steps, two screens ─────────────────────────────────
export const STEPS = ['recu', 'tri', 'nettoyage', 'repassage', 'controle', 'rail', 'remis'];
const P_DEF = 'repassage';
const SCOL = { recu: SKY, tri: SAND, nettoyage: TEAL, repassage: CORAL, controle: LILAC, rail: LIME, remis: GOLD };
const POS = [[190, 340], [430, 340], [670, 340], [910, 340], [910, 556], [670, 556], [430, 556]];
const ROUTE = [POS[0], POS[1], POS[2], POS[3], [1040, 340], [1040, 556], POS[4], POS[5], POS[6], [190, 556]];
const upTo = (k) => ROUTE.slice(0, k <= 3 ? k + 1 : k + 3);

export function parcours(t, rtl, v0 = P_DEF) {
  const c = ctx(rtl); const P = 'psp'; const H = 1440;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-48}}@keyframes ${P}-beat{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`];
  STEPS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}div[data-choice="${v}"]>svg .${P}-b-${v}{opacity:0}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H);
  STEPS.forEach((v, k) => { s += when(v, put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-step="${v}"`); });
  // the workshop floor: a U-shaped circuit that ends at the counter
  s += rect(c, 80, 206, 1040, 450, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + path(c, ROUTE, EDGE, 6);
  STEPS.forEach((v, k) => { if (k > 0) s += when(v, mv(P, `${P}-run 1.4s linear infinite`, path(c, upTo(k), SCOL[v], 6, ' stroke-dasharray="14 10"'))); });
  const [kx, ky] = ROUTE[ROUTE.length - 1];
  s += path(c, arc(kx, ky + 2, 24, 180, 0, 12), STEEL, 3) + circle(c, kx, ky - 36, 13, { fill: 'none', stroke: STEEL, sw: 3 }) + rect(c, kx - 58, ky - 2, 116, 40, { fill: BODY, stroke: STEEL, sw: 2, r: 6 }) + mid(c, kx, ky + 82, t.counter, 10, { fill: C.fg55 });
  STEPS.forEach((v, i) => {
    const [x, y] = POS[i];
    s += circle(c, x, y, 44, { fill: DEEP, stroke: EDGE, sw: 3 }) + SICON[v](c, x, y, tint(MIST, 0.55))
      + `<g class="${P}-f ${P}-sh ${P}-b-${v}" opacity="${v === v0 ? 0 : 1}">${mid(c, x, y + 82, t.stations[i], 10, { fill: C.fg55 })}</g>`;
  });
  STEPS.forEach((v, k) => {
    const col = SCOL[v]; const [x, y] = POS[k];
    let g = circle(c, x, y, 44, { fill: DEEP, stroke: col, sw: 4 }) + SICON[v](c, x, y, col) + mv(P, `${P}-beat 1.8s ease-in-out infinite`, circle(c, x, y, 56, { fill: 'none', stroke: col, sw: 3 }));
    g += mid(c, x, y + 82, t.stations[k], 10, { fill: col, weight: 500 });
    g += mv(P, `${P}-bob 2.4s ease-in-out infinite`, rect(c, x - 64, y - 120, 128, 46, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 10 }) + mid(c, x, y - 87, t.tag, 8, { fill: col, weight: 500 }) + seg(c, x, y - 74, x, y - 60, col, 2));
    s += when(v, g, ` data-station="${v}"`);
  });
  // the item's record
  const CY = 686;
  s += rect(c, 80, CY, 580, 400, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, CY, 580, 68, { fill: tint(SKY, 0.1), stroke: 'none', r: 16 });
  s += tagIcon(c, 114, CY + 36, SKY, 0.8) + one(c, 146, CY + 46, t.cardTitle, 34, { fill: C.fg, weight: 500 });
  STEPS.forEach((v, k) => {
    let g = '';
    t.rows[k].forEach(([a, b], i) => { const y = CY + 118 + i * 96; g += one(c, 108, y, a, 36, { fill: C.fg55 }) + one(c, 108, y + 40, b, 36, { fill: SCOL[v], weight: 500 }); });
    s += when(v, g, ` data-record="${v}"`);
  });
  // the customer's phone
  const PX = 700; const PY = CY - 10; const PW = 420; const PH = 420;
  s += rect(c, PX, PY, PW, PH, { fill: BODY, stroke: STEEL, sw: 3, r: 40 }) + rect(c, PX + 18, PY + 22, PW - 36, PH - 44, { fill: DEEP, stroke: EDGE, sw: 2, r: 26 });
  s += one(c, PX + 44, PY + 72, t.phoneTitle, 22, { fill: C.fg, weight: 500 });
  STEPS.forEach((v, i) => { s += circle(c, PX + 60 + i * 50, PY + 110, 10, { fill: EDGE }); });
  STEPS.forEach((v, k) => {
    const col = SCOL[v]; const msg = k === 0 || k >= 5; let g = '';
    for (let i = 0; i <= k; i += 1) g += circle(c, PX + 60 + i * 50, PY + 110, 10, { fill: col });
    g += mv(P, `${P}-beat 1.6s ease-in-out infinite`, circle(c, PX + 60 + k * 50, PY + 110, 17, { fill: 'none', stroke: col, sw: 3 }));
    g += one(c, PX + 44, PY + 164, t.status[k], 22, { fill: col, weight: 500 });
    g += rect(c, PX + 40, PY + 190, PW - 80, 196, { fill: msg ? tint(col, 0.14) : 'none', stroke: msg ? col : EDGE, sw: 2, r: 16, dash: msg ? '' : '6 6' }) + put(c, PX + 62, PY + 234, t.bubble[k], PW - 124, 28, 5, 34, { fill: msg ? C.fg : C.fg55 });
    s += when(v, g, ` data-customer-sees="${v}" data-message-sent="${msg ? 1 : 0}"`);
  });
  // what the app keeps
  const KY = CY + 430;
  s += rect(c, 80, KY, 1040, 190, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, KY, 12, 190, { fill: TEAL, stroke: 'none', r: 6 }) + put(c, 112, KY + 50, t.keepLabel, 980, 28, 1, 0, { fill: TEAL, weight: 500 });
  STEPS.forEach((v, k) => { s += when(v, put(c, 112, KY + 104, t.keep[k], 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, KY + 190 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. five safeguards and six Saturday scenes ────────────────────────────
export const GUARDS = ['etiquette', 'photo', 'rail', 'message', 'comptage'];
export const G_ON = ['etiquette', 'photo', 'rail'];
// each scene and the safeguards it needs to be fully avoided
export const SCENES = [['chemise', ['etiquette', 'comptage']], ['tache', ['photo']], ['attente', ['rail']], ['jeudi', ['etiquette', 'message']], ['oublies', ['message']], ['hotel', ['comptage']]];
const GCOL = { etiquette: SKY, photo: CORAL, rail: LIME, message: TEAL, comptage: SAND };
const STC = { ok: OKC, part: SAND, ko: ROSE };

export function gardes(t, rtl, on0 = G_ON) {
  const c = ctx(rtl); const P = 'psg'; const H = 1270;
  const st0 = Object.fromEntries(GUARDS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}`];
  const names = new Map();
  // a group shown when every key in `on` is switched on and every key in `off` is switched off
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // five switches
  GUARDS.forEach((k, i) => {
    const x = 80 + i * 211; const y = 206; const col = GCOL[k];
    s += state([k], [], rect(c, x, y, 196, 110, { fill: tint(col, 0.12), stroke: col, sw: 2, r: 14 }) + one(c, x + 18, y + 40, t.names[i], 11, { fill: col, weight: 500 }) + GICON[k](c, x + 46, y + 78, col)
      + rect(c, x + 110, y + 64, 60, 28, { fill: col, stroke: 'none', r: 14 }) + circle(c, x + 156, y + 78, 10, { fill: DEEP }), ` data-safeguard="${k}" data-on="1"`);
    s += state([], [k], rect(c, x, y, 196, 110, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '6 6' }) + one(c, x + 18, y + 40, t.names[i], 11, { fill: C.fg55 }) + GICON[k](c, x + 46, y + 78, FAINT)
      + rect(c, x + 110, y + 64, 60, 28, { fill: EDGE, stroke: 'none', r: 14 }) + circle(c, x + 124, y + 78, 10, { fill: MIST }), ` data-safeguard="${k}" data-on="0"`);
  });
  // six scenes, two columns
  const badge = (x, y, kind) => circle(c, x, y, 20, { fill: STC[kind] }) + (kind === 'ok' ? tick(c, x, y, DEEP, 4, 0.8) : kind === 'ko' ? cross(c, x, y, DEEP, 7, 4) : seg(c, x - 9, y, x + 9, y, DEEP, 4));
  SCENES.forEach(([key, need], i) => {
    const x = 80 + (i % 2) * 530; const y = 346 + Math.floor(i / 2) * 170; const w = t.scenes[key];
    s += rect(c, x, y, 510, 156, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + circle(c, x + 52, y + 74, 38, { fill: DEEP, stroke: EDGE, sw: 2 }) + SCICON[key](c, x + 52, y + 74, MIST) + one(c, x + 106, y + 50, w.name, 24, { fill: C.fg, weight: 500 });
    const line = (txt, kind) => (kind === 'ko' ? mv(P, `${P}-blink 1.6s ease-in-out infinite`, badge(x + 474, y + 40, kind)) : badge(x + 474, y + 40, kind)) + put(c, x + 106, y + 96, txt, 380, 28, 2, 36, { fill: STC[kind] });
    const tag = (st) => ` data-scene="${key}" data-state="${st}"`;
    if (need.length === 1) {
      s += state(need, [], line(w.on, 'ok'), tag('avoided')) + state([], need, line(w.off, 'ko'), tag('back'));
    } else {
      const [a, b] = need;
      s += state([a, b], [], line(w.both, 'ok'), tag('avoided')) + state([a], [b], line(w.a, 'part'), tag('partly')) + state([b], [a], line(w.b, 'part'), tag('partly')) + state([], [a, b], line(w.none, 'ko'), tag('back'));
    }
  });
  // the item's record, box by box
  const FY = 872;
  s += rect(c, 80, FY, 1040, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, FY + 48, t.ficheTitle, 66, { fill: C.fg, weight: 500 });
  GUARDS.forEach((k, i) => {
    const x = 100 + i * 204; const y = FY + 76; const col = GCOL[k];
    s += state([k], [], rect(c, x, y, 188, 150, { fill: tint(col, 0.12), stroke: col, sw: 2, r: 12 }) + GICON[k](c, x + 94, y + 56, col) + mid(c, x + 94, y + 124, t.zonesOn[i], 12, { fill: col, weight: 500 }));
    s += state([], [k], rect(c, x, y, 188, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + GICON[k](c, x + 94, y + 56, FAINT) + mid(c, x + 94, y + 124, t.zonesOff[i], 12, { fill: ROSE }));
  });
  s += foot(c, t, FY + 250 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. several drop-off points, one workshop ──────────────────────────────
export const A_MIN = 1;
export const A_MAX = 6;
const A_DEF = 3;
export const POINTS = Array.from({ length: A_MAX - A_MIN + 1 }, (_, q) => A_MIN + q);
// constructed: 40 items per point per day, one bag out and one bag back, each bag counted when it leaves and arrives
export const PER_POINT = 40;
// constructed: where one point's 40 items sit on the workshop board this morning (received, cleaning, ironing,
// checked, on rail), and which points have one late item at ironing
export const DIST = [6, 12, 10, 4, 8];
export const LATE_AT = [0, 1, 0, 0, 1, 0];
export const atally = (v) => {
  let late = 0;
  for (let i = 0; i < v; i += 1) late += LATE_AT[i];
  return { items: PER_POINT * v, bags: 2 * v, counts: 4 * v, late };
};
const PCOL = [SKY, CORAL, TEAL, LILAC, SAND, LIME];

export function atelier(t, rtl, v0 = A_DEF) {
  const c = ctx(rtl); const P = 'psa'; const H = 1530;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-32}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.2}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  POINTS.forEach((v) => { const k = atally(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-points="${v}" data-items-a-day="${k.items}" data-bags-a-day="${k.bags}" data-bag-counts="${k.counts}" data-constructed-example="1"`); });
  // drop-off points, each with its bag of items
  POINTS.forEach((v, i) => {
    const x = 80 + i * 176; const y = 206; const col = PCOL[i];
    s += at(POINTS.filter((w) => w <= i), rect(c, x, y, 160, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }), ` data-point="${i + 1}" data-in-use="0"`);
    s += at(POINTS.filter((w) => w > i), rect(c, x, y, 160, 150, { fill: PANEL, stroke: col, sw: 2, r: 12 }) + one(c, x + 14, y + 38, t.point(i + 1), 9, { fill: col, weight: 500 })
      + shop(c, x + 50, y + 96, col) + bag(c, x + 122, y + 84, col, 0.9) + mid(c, x + 122, y + 138, fig(c, PER_POINT), 4, { fill: C.fg }), ` data-point="${i + 1}" data-in-use="1"`);
    s += at(POINTS.filter((w) => w > i), mv(P, `${P}-run 1.4s linear infinite`, seg(c, x + 80, 360, 600 + (i - 2.5) * 60, 444, col, 3, ' stroke-dasharray="8 8"')));
  });
  // the central workshop
  s += rect(c, 80, 446, 1040, 92, { fill: PANEL, stroke: STEEL, sw: 2, r: 14 }) + factory(c, 134, 494, STEEL) + one(c, 190, 503, t.workshop, 64, { fill: C.fg });
  // the workshop board: one column per step, one block per point
  const BY = 566; const BASE = BY + 420;
  s += rect(c, 80, BY, 1040, 440, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, BY + 46, t.boardTitle, 40, { fill: C.fg, weight: 500 });
  s += mv(P, `${P}-blink 1.2s ease-in-out infinite`, circle(c, 900, BY + 36, 10, { fill: ROSE })) + one(c, 922, BY + 46, t.late, 12, { fill: ROSE });
  DIST.forEach((n, j) => {
    const x = 100 + j * 204;
    s += mid(c, x + 94, BY + 96, t.steps[j], 12, { fill: C.fg70 }) + seg(c, x, BASE + 4, x + 188, BASE + 4, EDGE, 2);
    POINTS.forEach((v, i) => {
      const y = BASE - (i + 1) * 44; const col = PCOL[i];
      let g = rect(c, x + 8, y, 172, 38, { fill: tint(col, 0.8), stroke: 'none', r: 6 }) + mid(c, x + 94, y + 29, fig(c, n), 4, { fill: DEEP, weight: 500 });
      if (LATE_AT[i] && j === 2) g += mv(P, `${P}-blink 1.2s ease-in-out infinite`, rect(c, x + 4, y - 4, 180, 46, { fill: 'none', stroke: ROSE, sw: 4, r: 8 }));
      s += at(POINTS.filter((w) => w > i), g, ` data-point="${i + 1}" data-step="${j}" data-items="${n}"${LATE_AT[i] && j === 2 ? ' data-late="1"' : ''}`);
    });
    POINTS.forEach((v) => { s += at([v], mid(c, x + 94, BASE - v * 44 - 16, fig(c, n * v), 6, { fill: C.fg, weight: 500, size: 30 })); });
  });
  // three counters
  const KY = 1030;
  [['items', C.fg], ['bags', TEAL], ['counts', SAND]].forEach(([key, col], j) => {
    const x = 80 + j * 360;
    s += rect(c, x, KY, 320, 140, { fill: tint(col === C.fg ? '#FFFFFF' : col, 0.07), stroke: col, sw: 2, r: 14 });
    POINTS.forEach((v) => { s += at([v], say(c, x + 160, KY + 70, fig(c, atally(v)[key]), { size: 52, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x + 160, KY + 118, t.kinds[j], 20, { fill: col });
  });
  // what the owner knows this morning, without counting bags
  const TY = KY + 166;
  s += rect(c, 80, TY, 1040, 190, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 190, { fill: SAND, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.memLabel, 980, 28, 1, 0, { fill: SAND, weight: 500 });
  POINTS.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.mems[q], 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, TY + 190 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the drop-off at the counter, in under a minute ─────────────────────
// constructed: seconds spent on each part of one drop-off (phone, items, defects and photo, due date, ticket)
export const SEC = [10, 14, 12, 12, 12];
const PHC = [SKY, CORAL, ROSE, SAND, TEAL];
export function comptoir(t, rtl) {
  const c = ctx(rtl); const P = 'psc'; const H = 1190;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the minute, in five parts that fill one after another
  const u = 1040 / SEC.reduce((a, b) => a + b, 0); let x0 = 80;
  SEC.forEach((sec, i) => {
    const w = sec * u - 4; const col = PHC[i];
    s += rect(c, x0, 214, w, 50, { fill: tint(col, 0.1), stroke: col, sw: 2, r: 8 });
    s += `<g class="${P}-mv" style="animation:${P}-fill 10s linear ${(i * 1.6).toFixed(1)}s infinite both">${rect(c, x0, 214, w, 50, { fill: tint(col, 0.55), stroke: 'none', r: 8 })}</g>`;
    s += mid(c, x0 + w / 2, 249, t.secs[i], 6, { fill: C.fg, weight: 500 }) + one(c, x0 + 6, 302, t.phases[i], Math.floor((w - 8) / 14), { fill: col });
    x0 += sec * u;
  });
  // the counter tablet
  s += rect(c, 80, 336, 620, 600, { fill: BODY, stroke: STEEL, sw: 3, r: 30 }) + rect(c, 100, 356, 580, 560, { fill: DEEP, stroke: EDGE, sw: 2, r: 16 });
  s += one(c, 124, 402, t.phoneLabel, 12, { fill: C.fg55 }) + rect(c, 124, 416, 532, 58, { fill: tint(SKY, 0.1), stroke: SKY, sw: 2, r: 10 }) + one(c, 144, 455, t.phoneValue, 36, { fill: C.fg });
  t.items.forEach(([name, n], i) => {
    const bx = 124 + (i % 3) * 180; const by = 494 + Math.floor(i / 3) * 104; const on = n > 0;
    const btn = rect(c, bx, by, 172, 92, { fill: on ? tint(CORAL, 0.14) : PANEL, stroke: on ? CORAL : EDGE, sw: 2, r: 14 }) + one(c, bx + 16, by + 38, name, 9, { fill: on ? C.fg : C.fg55, weight: 500 })
      + circle(c, bx + 142, by + 64, 18, { fill: on ? CORAL : EDGE }) + mid(c, bx + 142, by + 74, fig(c, n), 2, { fill: DEEP, weight: 600 });
    s += on ? mv(P, `${P}-tap 10s ease-in-out ${(1.6 + i * 0.25).toFixed(2)}s infinite`, btn, 'transform-box:fill-box;transform-origin:center;') : btn;
  });
  s += rect(c, 124, 712, 532, 74, { fill: tint(ROSE, 0.1), stroke: ROSE, sw: 2, r: 12 }) + shirt(c, 160, 727, 0.34, { fill: tint(MIST, 0.2), stroke: MIST, sw: 2 }) + circle(c, 155, 740, 5, { fill: ROSE })
    + one(c, 196, 759, t.defect, 26, { fill: C.fg }) + GICON.photo(c, 620, 749, ROSE);
  s += one(c, 124, 842, t.due, 24, { fill: SAND, weight: 500 }) + one(c, 124, 884, t.dueNote, 24, { fill: C.fg55 });
  [50, 66, 58, 30, 44].forEach((h, i) => { s += rect(c, 520 + i * 28, 896 - h, 18, h, { fill: i === 3 ? SAND : EDGE, stroke: 'none', r: 3 }); });
  // the printer and the ticket
  s += rect(c, 730, 336, 390, 92, { fill: BODY, stroke: STEEL, sw: 3, r: 18 }) + rect(c, 750, 408, 350, 10, { fill: DEEP, stroke: 'none', r: 4 }) + circle(c, 1090, 366, 7, { fill: TEAL });
  let tk = rect(c, 756, 414, 338, 520, { fill: PAPER, stroke: 'none', r: 8 }) + one(c, 776, 462, t.ticket[0], 19, { fill: DEEP, weight: 600, size: 30 }) + seg(c, 776, 482, 1074, 482, tint(DEEP, 0.35), 2);
  t.ticket.slice(1, 6).forEach((l, i) => { tk += one(c, 776, 526 + i * 42, l, 21, { fill: DEEP }); });
  tk += rect(c, 768, 722, 314, 48, { fill: tint(SAND, 0.45), stroke: 'none', r: 6 }) + one(c, 780, 756, t.ticket[6], 21, { fill: DEEP, weight: 600 });
  tk += qr(c, 780, 794, 112, DEEP) + one(c, 916, 860, t.qrNote, 12, { fill: DEEP });
  s += `<g class="${P}-mv" style="animation:${P}-feed 10s ease-out 6.4s infinite both">${tk}</g>`;
  // six tags, one per item
  for (let i = 0; i < 6; i += 1) {
    const x = 80 + i * 176;
    const tg = poly(c, [[x, 972], [x + 20, 958], [x + 160, 958], [x + 160, 1036], [x + 20, 1036], [x, 1022]], { fill: PAPER }) + circle(c, x + 22, 997, 6, { fill: DEEP }) + mid(c, x + 94, 1008, fig(c, `4821-${i + 1}`), 8, { fill: DEEP, weight: 500 });
    s += `<g class="${P}-mv" style="animation:${P}-tag 10s ease-out ${(7.4 + i * 0.25).toFixed(2)}s infinite both">${tg}</g>`;
  }
  s += foot(c, t, 1036 + 64);
  return s + `<style>@keyframes ${P}-fill{0%{opacity:.08}12%,80%{opacity:1}92%,100%{opacity:.08}}@keyframes ${P}-tap{0%,2%,6%,100%{transform:scale(1)}4%{transform:scale(.94)}}@keyframes ${P}-feed{0%{transform:translateY(-90px);opacity:0}8%{opacity:1}20%,85%{transform:translateY(0);opacity:1}95%,100%{opacity:0}}@keyframes ${P}-tag{0%{opacity:0;transform:translateY(12px)}6%,80%{opacity:1;transform:translateY(0)}92%,100%{opacity:0}}${calm(P)}</style></svg>`;
}

// ── 5. pickup and delivery at home ────────────────────────────────────────
const STOPS = [[180, 320], [420, 300], [440, 470], [250, 470]];
const SPC = [SAND, SAND, LIME, LIME];
export function domicile(t, rtl) {
  const c = ctx(rtl); const P = 'psd'; const H = 1130;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the map of the round
  s += rect(c, 80, 206, 440, 600, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 250, t.mapTitle, 28, { fill: C.fg, weight: 500 });
  [300, 390, 480, 570].forEach((y) => { s += seg(c, 96, y, 504, y, tint(STEEL, 0.12), 10); });
  [170, 290, 410].forEach((x) => { s += seg(c, x, 270, x, 630, tint(STEEL, 0.12), 10); });
  const W0 = [150, 600];
  s += mv(P, `${P}-run 1.6s linear infinite`, path(c, [W0, ...STOPS, W0], GOLD, 4, ' stroke-dasharray="12 9"'));
  s += factory(c, W0[0], W0[1], STEEL) + one(c, 196, 612, t.workshop, 9, { fill: C.fg70 }) + mv(P, `${P}-bob 2s ease-in-out infinite`, van(c, 380, 604, GOLD));
  STOPS.forEach(([x, y], i) => { s += circle(c, x, y, 24, { fill: SPC[i], stroke: DEEP, sw: 3 }) + say(c, x, y + 10, t.stops[i][0], { size: 28, anchor: 'middle', fill: DEEP, weight: 600 }); });
  s += seg(c, 100, 648, 500, 648, EDGE, 2);
  t.stops.forEach(([a, b, sl], i) => { s += circle(c, 116, 674 + i * 34, 9, { fill: SPC[i] }) + one(c, 136, 684 + i * 34, `${a} ${b}${c.rtl ? "،" : ","} ${sl}`, 26, { fill: C.fg70 }); });
  // the driver's phone at stop B
  const DX = 550;
  s += rect(c, DX, 206, 280, 600, { fill: BODY, stroke: STEEL, sw: 3, r: 34 }) + rect(c, DX + 16, 226, 248, 560, { fill: DEEP, stroke: EDGE, sw: 2, r: 22 });
  s += one(c, DX + 36, 280, t.driverTitle, 13, { fill: C.fg, weight: 500, size: 30 }) + one(c, DX + 36, 322, t.kind, 14, { fill: SAND }) + one(c, DX + 36, 360, t.slot, 14, { fill: C.fg55 });
  s += rect(c, DX + 36, 384, 208, 160, { fill: tint(STEEL, 0.12), stroke: EDGE, sw: 2, r: 10 }) + bag(c, DX + 140, 476, SAND, 1.6);
  s += mv(P, `${P}-flash 5s ease-out infinite`, rect(c, DX + 36, 384, 208, 160, { fill: '#FFFFFF', stroke: 'none', r: 10 }), 'opacity:0;');
  s += one(c, DX + 36, 580, t.photoCap, 14, { fill: C.fg70 });
  s += rect(c, DX + 36, 604, 208, 64, { fill: tint(SAND, 0.12), stroke: SAND, sw: 2, r: 12 }) + mid(c, DX + 140, 646, t.count, 13, { fill: SAND, weight: 500 });
  s += mv(P, `${P}-press 5s ease-in-out infinite`, rect(c, DX + 36, 690, 208, 70, { fill: TEAL, stroke: 'none', r: 14 }) + mid(c, DX + 140, 735, t.button, 12, { fill: DEEP, weight: 600 }), 'transform-box:fill-box;transform-origin:center;');
  // the customer's phone
  const CX = 860;
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 834, 470, 856, 470, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, CX, 206, 260, 600, { fill: BODY, stroke: STEEL, sw: 3, r: 34 }) + rect(c, CX + 16, 226, 228, 560, { fill: DEEP, stroke: EDGE, sw: 2, r: 22 });
  s += one(c, CX + 36, 280, t.clientTitle, 13, { fill: C.fg, weight: 500 });
  s += mv(P, `${P}-pop 5s ease-out infinite`, rect(c, CX + 30, 304, 200, 270, { fill: tint(TEAL, 0.14), stroke: TEAL, sw: 2, r: 16 }) + put(c, CX + 46, 344, t.clientMsg, 168, 28, 7, 34, { fill: C.fg }), 'transform-box:fill-box;transform-origin:center;');
  s += rect(c, CX + 30, 590, 200, 104, { fill: tint(STEEL, 0.12), stroke: EDGE, sw: 2, r: 10 }) + bag(c, CX + 130, 638, SAND, 1);
  s += rect(c, CX + 30, 712, 200, 60, { fill: 'none', stroke: TEAL, sw: 2, r: 12 }) + mid(c, CX + 130, 751, t.track, 13, { fill: TEAL });
  // the bag's path
  const KC = [SAND, TEAL, LIME, GOLD];
  t.chain.forEach(([a, b], i) => {
    const x = 80 + i * 265; const col = KC[i];
    s += rect(c, x, 836, 245, 150, { fill: tint(col, 0.08), stroke: col, sw: 2, r: 14 }) + circle(c, x + 36, 882, 20, { fill: col }) + say(c, x + 36, 892, fig(c, i + 1), { size: 28, anchor: 'middle', fill: DEEP, weight: 600 })
      + one(c, x + 66, 893, a, 12, { fill: col, weight: 500 }) + one(c, x + 24, 950, b, 15, { fill: C.fg70 });
    if (i < 3) s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, x + 249, 911, x + 262, 911, col, 3, ' stroke-dasharray="4 4"'));
  });
  s += foot(c, t, 986 + 58);
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-42}}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes ${P}-flash{0%,60%{opacity:0}64%{opacity:.7}72%,100%{opacity:0}}@keyframes ${P}-press{0%,70%,100%{transform:scale(1)}78%{transform:scale(.94)}}@keyframes ${P}-pop{0%,64%{transform:scale(.9);opacity:.2}74%,100%{transform:scale(1);opacity:1}}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function parcoursControls(locale) {
  const t = words(locale).parcours; const d = drawn(locale).parcours;
  return { type: 'choice', label: t.label, default: P_DEF, options: STEPS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(STEPS.indexOf(v), d) };
}
export function gardesControls(locale) {
  const t = words(locale).gardes;
  return { type: 'toggles', label: t.label, options: GUARDS.map((value, i) => ({ value, label: t.options[i], on: G_ON.includes(value) })), readout: (st) => t.say(st, SCENES) };
}
export function atelierControls(locale) {
  const t = words(locale).atelier; const d = drawn(locale).atelier;
  return { type: 'range', label: t.label, min: A_MIN, max: A_MAX, step: 1, default: A_DEF, format: (v) => t.format(v),
    readout: (v) => t.say(v, atally(v), d.mems[POINTS.indexOf(v)]) };
}
