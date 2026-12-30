// Bespoke animated figures for the 2027 post "Logiciel traiteur en Algérie" (software for a catering business: the
// request and the quote with its versions, recipe sheets scaled by the confirmed guests, the capacity check of a busy
// Saturday, the backward schedule from the service hour, and the equipment that goes out and must come back).
//  coverArt():  the cover; round tables fill until the hall holds 280 guests and the quote V3 is accepted, and a van
//               comes back with its equipment counted line by line.
//  versions():  the request entered once, the quote in three versions side by side (a dish struck out, the guest count
//               changing), then the guest count over time with its cut-off date and a late change request. Animated.
//  convives():  reader-driven range (data-v, 80 to 480 guests in steps of 40): a recipe sheet per portion, the
//               production sheet that multiplies it, a hall plan of round tables of 10, and three counts.
//  samedi():    reader-driven choice (data-choice: un, deux, four, camion): a Saturday from 06:00 to midnight on four
//               resource lines (oven, van, two teams); a second event either fits or collides on the oven or the van.
//  retro():     a backward schedule in five columns (D-3 to the evening of the event); the cards appear from the
//               service back to D-3, and an arrow runs back in time. Animated.
//  retour():    reader-driven toggles (data-t-<item>): six lines of equipment, out and back; a line not ticked shows
//               what is missing; the count of complete lines, the pieces back out of 686 (one class per combination,
//               64 of them) and the missing items attached to the event.
// Every name, number, date, count, ratio and hour is a constructed example. No amount of money and no percentage.
// Coordinates are logical and mirrored for Arabic. Animation is CSS only. A state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it, and the
// animated groups show their final state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, GV, G_MIN, G_MAX, G_STEP, G_DEF, qty, SAT, S_DEF, ITEMS, I_ON, backOf, MISS } from './traiteur-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#10151C';
const DEEP = '#05070B';
const EDGE = '#384452';
const MIST = '#C6CED8';
const STEEL = '#8F9BAA';
const SKY = '#7DB8FF';
const TEAL = '#4FD1C5';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, col, sw = 2, dash = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const oval = (c, x, y, rx, ry, o = {}) => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${rx}" ry="${ry}" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 2}"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__ssOver (used by a check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__ssOver) globalThis.__ssOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__ssOver) globalThis.__ssOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__ssOver) globalThis.__ssOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mv = (P, anim, inner, extra = '', attrs = '') => `<g class="${P}-mv" style="${extra}animation:${anim}"${attrs}>${inner}</g>`;
const panel = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });

// ── pictograms of this post, centred on (x, y) ────────────────────────────
// a round table seen from above, with four chairs on the diagonals
const table = (c, x, y, r, col, fill) => [1, 3, 5, 7].map((k) => { const a = (k * Math.PI) / 4; return circle(c, x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7), r * 0.28, { fill: col }); }).join('') + circle(c, x, y, r, { fill, stroke: col, sw: 2 });
// a van: cargo box, cab, two wheels
const van = (c, x, y, col, k = 1) => rect(c, x - 56 * k, y - 34 * k, 72 * k, 46 * k, { fill: 'none', stroke: col, sw: 3, r: 5 })
  + path(c, [[x + 16 * k, y - 22 * k], [x + 38 * k, y - 22 * k], [x + 52 * k, y - 6 * k], [x + 52 * k, y + 12 * k], [x + 16 * k, y + 12 * k]], col, 3)
  + circle(c, x - 34 * k, y + 16 * k, 8 * k, { fill: DEEP, stroke: col, sw: 3 }) + circle(c, x + 32 * k, y + 16 * k, 8 * k, { fill: DEEP, stroke: col, sw: 3 });
// an oven: a box with a window and three knobs
const oven = (c, x, y, col) => rect(c, x - 20, y - 18, 40, 36, { fill: 'none', stroke: col, sw: 3, r: 4 }) + rect(c, x - 13, y - 6, 26, 17, { fill: 'none', stroke: col, sw: 2, r: 2 }) + [-10, 0, 10].map((d) => circle(c, x + d, y - 12, 2, { fill: col })).join('');
// a team: two people side by side
const people = (c, x, y, col) => [-10, 10].map((d) => circle(c, x + d, y - 9, 6, { fill: col }) + rect(c, x + d - 9, y, 18, 14, { fill: col, stroke: 'none', r: 6 })).join('');
// equipment: plates, a glass, a chafing dish, a tray, a tablecloth, an insulated box
const plates = (c, x, y, col) => [8, 0, -8].map((d) => oval(c, x, y + d, 20, 6, { fill: DEEP, stroke: col, sw: 2.5 })).join('');
const glass = (c, x, y, col) => path(c, [[x - 11, y - 17], [x + 11, y - 17], [x + 6, y + 1], [x - 6, y + 1], [x - 11, y - 17]], col, 2.5) + seg(c, x, y + 1, x, y + 13, col, 2.5) + seg(c, x - 8, y + 15, x + 8, y + 15, col, 2.5);
const chafing = (c, x, y, col) => `<path d="M ${r1(c.X(x - 20))} ${y + 2} Q ${r1(c.X(x))} ${y - 28} ${r1(c.X(x + 20))} ${y + 2}" fill="none" stroke="${col}" stroke-width="2.5"/>`
  + seg(c, x - 24, y + 4, x + 24, y + 4, col, 3) + seg(c, x - 16, y + 4, x - 20, y + 16, col, 2.5) + seg(c, x + 16, y + 4, x + 20, y + 16, col, 2.5) + circle(c, x, y - 15, 3, { fill: col });
const tray = (c, x, y, col) => oval(c, x, y, 22, 9, { stroke: col, sw: 2.5 }) + oval(c, x, y, 15, 5, { stroke: col, sw: 1.5 }) + seg(c, x - 27, y, x - 22, y, col, 3) + seg(c, x + 22, y, x + 27, y, col, 3);
const cloth = (c, x, y, col) => rect(c, x - 18, y - 13, 36, 26, { fill: 'none', stroke: col, sw: 2.5, r: 2 }) + path(c, [[x - 18, y + 4], [x - 4, y + 13]], col, 2) + path(c, [[x + 4, y - 13], [x + 18, y - 4]], col, 2);
const box = (c, x, y, col) => rect(c, x - 18, y - 8, 36, 22, { fill: 'none', stroke: col, sw: 2.5, r: 3 }) + rect(c, x - 21, y - 15, 42, 7, { fill: col, stroke: 'none', r: 2 }) + seg(c, x - 6, y + 3, x + 6, y + 3, col, 2.5);
const ICONS = [plates, glass, chafing, tray, cloth, box];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tr0'; const H = 670; const T = 10;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the hall fills: 28 round tables of 10, then the quote V3 is accepted
  s += panel(c, 80, 392, 560, 250) + one(c, 104, 432, t.hall, 26, { fill: C.fg, weight: 500 });
  for (let i = 0; i < 28; i += 1) {
    const x = 130 + (i % 7) * 70; const y = 486 + Math.floor(i / 7) * 42;
    s += ring(c, x, y, 13, EDGE, 2, '4 4');
    s += mv(P, at(`t${i}`, 4 + i * 2), table(c, x, y, 13, TEAL, tint(TEAL, 0.25)));
  }
  s += mv(P, at('ok', 64), rect(c, 450, 404, 166, 42, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 21 }) + mid(c, 533, 434, t.quote, 11, { fill: LIME, weight: 500 }));
  // the equipment comes back, counted line by line
  s += panel(c, 670, 392, 450, 250) + one(c, 694, 432, t.back, 18, { fill: C.fg, weight: 500 }) + van(c, 1046, 428, STEEL, 0.62);
  t.lines.forEach(([name, n], k) => {
    const y = 494 + k * 52;
    s += one(c, 694, y, name, 15, { fill: C.fg70 }) + say(c, 1040, y, n, { size: 28, fill: C.fg, anchor: 'end' });
    s += mv(P, at(`l${k}`, 30 + k * 12), circle(c, 1078, y - 9, 13, { fill: LIME }) + tick(c, 1078, y - 9, DEEP, 3, 0.5));
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the request, the quote and its versions, the guest count ──────────
export function versions(t, rtl) {
  const c = ctx(rtl); const P = 'trv'; const H = 1180; const T = 14;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}`, `@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.4}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the request, entered once
  s += panel(c, 80, 206, 390, 478) + one(c, 104, 252, t.reqTitle, 20, { size: 30, fill: C.fg, weight: 500 });
  t.req.forEach(([label, value], k) => {
    const y = 276 + k * 64;
    s += rect(c, 96, y, 358, 56, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, 112, y + 38, label, 10, { fill: C.fg55 })
      + say(c, 438, y + 38, value, { size: 28, fill: k === 4 ? GOLD : C.fg, anchor: 'end', weight: 500 });
  });
  s += path(c, [[476, 430], [492, 444], [476, 458]], GOLD, 3);
  // the quote, version by version
  s += panel(c, 500, 206, 620, 478) + one(c, 524, 252, t.verTitle, 34, { size: 30, fill: C.fg, weight: 500 });
  t.vers.forEach(([head, guests, state], j) => {
    const x = 516 + j * 200; const last = j === 2; const col = last ? LIME : STEEL;
    let g = rect(c, x, 272, 188, 392, { fill: DEEP, stroke: last ? LIME : EDGE, sw: last ? 3 : 2, r: 12 })
      + one(c, x + 14, 312, head, 12, { fill: C.fg, weight: 500 }) + one(c, x + 14, 352, guests, 13, { fill: j === 1 ? CORAL : GOLD, weight: 500 })
      + seg(c, x + 14, 372, x + 174, 372, EDGE, 2);
    t.menu.forEach((m, k) => {
      if (last && k === 4) return;
      const y = 414 + k * 44; const struck = j === 1 && k === 4;
      g += one(c, x + 14, y, m, 12, { fill: struck ? C.fg55 : C.fg70 });
      if (struck) g += mv(P, `${P}-blink 1.6s ease-in-out infinite`, seg(c, x + 10, y - 9, x + 112, y - 9, ROSE, 3));
    });
    g += rect(c, x + 14, 608, 160, 40, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 20 }) + mid(c, x + 94, 637, state, 10, { fill: col, weight: 500 });
    s += mv(P, at(`v${j}`, 6 + j * 12), g, '', ` data-version="${j + 1}"`);
  });
  // the guest count over time, its cut-off date and a late change
  s += panel(c, 80, 708, 1040, 342) + one(c, 104, 754, t.countTitle, 42, { size: 30, fill: C.fg, weight: 500 });
  const DX = (d) => 130 + d * 23.5; const GY = (n) => 960 - (n - 260) * 2.4; const D = [0, 7, 17, 33, 40];
  s += seg(c, DX(0), 950, DX(40), 950, EDGE, 2);
  D.forEach((d, k) => { s += seg(c, DX(d), 944, DX(d), 956, EDGE, 2) + mid(c, DX(d), 990, t.dates[k], 5, { fill: k === 3 ? GOLD : C.fg55 }); });
  s += mv(P, at('c0', 46), path(c, [[DX(0), GY(300)], [DX(7), GY(300)]], TEAL, 4) + circle(c, DX(0), GY(300), 7, { fill: TEAL }) + mid(c, (DX(0) + DX(7)) / 2, GY(300) - 16, fig(c, 300), 3, { fill: TEAL, weight: 500 }));
  s += mv(P, at('c1', 52), path(c, [[DX(7), GY(300)], [DX(7), GY(320)], [DX(17), GY(320)]], CORAL, 4) + circle(c, DX(7), GY(320), 7, { fill: CORAL }) + mid(c, (DX(7) + DX(17)) / 2, GY(320) - 16, fig(c, 320), 3, { fill: CORAL, weight: 500 }));
  s += mv(P, at('c2', 58), path(c, [[DX(17), GY(320)], [DX(17), GY(280)], [DX(40), GY(280)]], LIME, 4) + circle(c, DX(17), GY(280), 7, { fill: LIME }) + circle(c, DX(40), GY(280), 9, { fill: GOLD }) + mid(c, (DX(17) + DX(33)) / 2, GY(280) - 16, fig(c, 280), 3, { fill: LIME, weight: 500 }));
  s += mv(P, at('lim', 66), seg(c, DX(33), 792, DX(33), 950, GOLD, 3, ' stroke-dasharray="8 6"') + mid(c, DX(33), 782, t.limit, 12, { fill: GOLD, weight: 500 }));
  s += mv(P, at('br', 74), mv(P, `${P}-run 1.2s linear infinite`, path(c, [[DX(37), GY(280)], [DX(37), GY(292)], [DX(40), GY(292)]], ROSE, 3, ' stroke-dasharray="7 7"')) + circle(c, DX(37), GY(292), 6, { fill: ROSE }) + mid(c, DX(37), GY(292) - 14, t.plus, 3, { fill: ROSE, weight: 500 })
    + one(c, 104, 1032, t.after, 72, { fill: ROSE }), '', ' data-change-request="1"');
  s += foot(c, t, 1050 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. recipe sheets scaled by the confirmed guests ───────────────────────
export function convives(t, rtl, v0 = G_DEF) {
  const c = ctx(rtl); const P = 'trc'; const H = 1230;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const RC = [GOLD, CORAL, LILAC];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the recipe sheet, per portion
  s += panel(c, 80, 206, 440, 360) + one(c, 104, 252, t.ficheTitle, 26, { size: 30, fill: C.fg, weight: 500 }) + one(c, 104, 290, t.ficheSub, 28, { fill: C.fg55 });
  t.rows.forEach(([name, per], k) => {
    const y = 312 + k * 80;
    s += rect(c, 96, y, 408, 68, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + circle(c, 122, y + 34, 9, { fill: RC[k] }) + one(c, 144, y + 44, name, 12, { fill: C.fg })
      + say(c, 488, y + 44, per, { size: 30, fill: RC[k], anchor: 'end', weight: 500 });
  });
  s += say(c, 560, 420, '×', { size: 64, font: 'serif', fill: GOLD, anchor: 'middle' });
  // the production sheet: the same lines, multiplied
  s += panel(c, 600, 206, 520, 360) + one(c, 624, 252, t.bonTitle, 32, { size: 30, fill: C.fg, weight: 500 });
  GV.forEach((v) => {
    const q = qty(v); const out = t.out(q);
    let g = one(c, 624, 290, t.portions(v), 34, { fill: GOLD, weight: 500 });
    out.forEach((o, k) => { const y = 312 + k * 80; g += say(c, 1096, y + 30, o, { size: 34, font: 'serif', fill: RC[k], anchor: 'end' }) + rect(c, 624, y + 44, (472 * v) / G_MAX, 20, { fill: tint(RC[k], 0.4), stroke: RC[k], sw: 2, r: 8 }); });
    s += at([v], g, ` data-guests="${v}" data-constructed-example="1"`);
  });
  t.rows.forEach(([name], k) => { const y = 312 + k * 80; s += one(c, 624, y + 30, name, 12, { fill: C.fg70 }) + rect(c, 624, y + 44, 472, 20, { fill: 'none', stroke: EDGE, sw: 2, r: 8 }); });
  // the hall: one round table for 10 guests, up to 48
  s += panel(c, 80, 590, 1040, 330) + one(c, 104, 636, t.hallTitle, 50, { size: 30, fill: C.fg, weight: 500 });
  for (let i = 0; i < G_MAX / 10; i += 1) {
    const x = 146 + (i % 12) * 76; const y = 690 + Math.floor(i / 12) * 62;
    s += ring(c, x, y, 19, EDGE, 2, '5 5');
    s += at(GV.filter((v) => v / 10 > i), table(c, x, y, 19, TEAL, tint(TEAL, 0.25)), ` data-table="${i + 1}"`);
  }
  // three counts
  s += panel(c, 80, 944, 1040, 150) + seg(c, 426, 964, 426, 1074, EDGE, 2) + seg(c, 773, 964, 773, 1074, EDGE, 2);
  const CXS = [253, 600, 947]; const CC = [TEAL, SKY, LIME];
  t.counts(qty(G_DEF)).forEach(([, label], k) => { s += mid(c, CXS[k], 1066, label, 22, { fill: C.fg55 }); });
  GV.forEach((v) => {
    let g = '';
    t.counts(qty(v)).forEach(([n], k) => { g += say(c, CXS[k], 1022, fig(c, n), { size: 56, font: 'serif', fill: CC[k], anchor: 'middle' }); });
    s += at([v], g);
  });
  s += foot(c, t, 1094 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. a busy Saturday: the capacity check on the oven, the van, the teams ─
const E1 = [[0, 10, 15], [1, 16, 18], [2, 17, 24]];
const E2 = { deux: [[0, 7, 10], [1, 10.5, 14], [3, 11, 15]], four: [[0, 12, 16], [1, 18.5, 20], [3, 18, 24]], camion: [[0, 6, 10], [1, 16.5, 18.5], [3, 17, 23]] };
const CLASH = { four: [0, 12, 15], camion: [1, 16.5, 18] };
const S_COL = { un: LIME, deux: LIME, four: ROSE, camion: ROSE };
export function samedi(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'trs'; const H = 1210;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}`];
  SAT.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => { const a = [].concat(vs); return `<g class="${P}-f ${P}-hid ${a.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${a.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const blink = (inner) => mv(P, `${P}-blink 1.4s ease-in-out infinite`, inner);
  let s = top(c, t, H);
  SAT.forEach((v) => { s += when(v, put(c, 80, 178, t.lead[v], 1040, 28, 1, 0, { fill: C.fg })); });
  s += panel(c, 80, 206, 1040, 560) + one(c, 104, 252, t.day, 30, { size: 30, fill: C.fg, weight: 500 });
  SAT.forEach((v) => { s += when(v, rect(c, 816, 222, 280, 46, { fill: tint(S_COL[v], 0.16), stroke: S_COL[v], sw: 2, r: 23 }) + mid(c, 956, 255, t.verdict[v], 18, { fill: S_COL[v], weight: 500 })); });
  // the hours, 06:00 to midnight
  const HX = (h) => 330 + (h - 6) * (740 / 18); const LY = (k) => 316 + k * 94;
  t.hours.forEach((l, k) => { const x = HX(6 + k * 3); s += mid(c, x, 298, l, 5, { fill: C.fg55 }) + seg(c, x, 308, x, 688, EDGE, 1.5, ' stroke-dasharray="3 6"'); });
  // four resource lines
  const LI = [oven, (cc, x, y, col) => van(cc, x, y, col, 0.5), people, people];
  t.lanes.forEach((l, k) => { s += rect(c, 96, LY(k), 1000, 86, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + LI[k](c, 134, LY(k) + 43, STEEL) + one(c, 170, LY(k) + 53, l, 11, { fill: C.fg, weight: 500 }); });
  const bar = (k, a, b, col, low) => rect(c, HX(a), LY(k) + (low ? 46 : 8), HX(b) - HX(a), 32, { fill: tint(col, 0.32), stroke: col, sw: 2, r: 8 });
  E1.forEach(([k, a, b]) => { s += bar(k, a, b, TEAL, false); });
  Object.entries(E2).forEach(([v, list]) => { s += when(v, list.map(([k, a, b]) => bar(k, a, b, SKY, true)).join(''), ` data-second="${v}"`); });
  Object.entries(CLASH).forEach(([v, [k, a, b]]) => { s += when(v, blink(rect(c, HX(a), LY(k) + 2, HX(b) - HX(a), 82, { fill: tint(ROSE, 0.2), stroke: ROSE, sw: 3, r: 8, dash: '7 5' })), ` data-conflict="${k ? 'van' : 'oven'}"`); });
  // legend
  s += circle(c, 112, 727, 9, { fill: TEAL }) + one(c, 130, 737, t.e1, 32, { fill: C.fg70 });
  Object.keys(E2).forEach((v) => { s += when(v, circle(c, 612, 727, 9, { fill: SKY }) + one(c, 630, 737, t.e2[v], 32, { fill: C.fg70 })); });
  // what the check says
  s += panel(c, 80, 790, 1040, 290) + one(c, 104, 836, t.verdictTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  SAT.forEach((v) => {
    const col = S_COL[v]; let g = '';
    t.lines[v].forEach((l, k) => { g += circle(c, 114, 897 + k * 62, 7, { fill: k ? STEEL : col }) + one(c, 134, 906 + k * 62, l, 70, { fill: k ? C.fg : col, weight: k ? 300 : 500 }); });
    s += when(v, g);
  });
  s += foot(c, t, 1080 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the backward schedule, counted from the service hour ───────────────
export function retro(t, rtl) {
  const c = ctx(rtl); const P = 'trr'; const H = 1150; const T = 14;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-30}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const KC = [SKY, LILAC, CORAL, TEAL, GOLD];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 560) + one(c, 104, 252, t.boardTitle, 42, { size: 30, fill: C.fg, weight: 500 });
  t.cols.forEach(([day, sub], j) => {
    const x = 96 + j * 205; const cx = x + 98; const col = KC[j]; const last = j === 4;
    s += rect(c, x, 272, 196, 380, { fill: DEEP, stroke: last ? GOLD : EDGE, sw: last ? 3 : 2, r: 12 });
    s += say(c, cx, 314, day, { size: 34, font: 'serif', fill: last ? GOLD : C.fg, anchor: 'middle' }) + mid(c, cx, 348, sub, 14, { fill: C.fg55 });
    t.tasks[j].forEach(([task, detail], k) => {
      const y = 364 + k * 94;
      s += mv(P, at(`k${j}${k}`, 6 + (4 - j) * 12 + (2 - k) * 3), rect(c, x + 8, y, 180, 82, { fill: tint(col, 0.14), stroke: col, sw: 2, r: 10 })
        + one(c, x + 20, y + 34, task, 13, { fill: C.fg, weight: 500 }) + one(c, x + 20, y + 68, detail, 13, { fill: last && k === 2 ? GOLD : C.fg70 }), '', ` data-day="${j}"`);
    });
  });
  s += mv(P, `${P}-run 1.2s linear infinite`, path(c, [[1096, 690], [118, 690]], GOLD, 3, ' stroke-dasharray="12 8"')) + path(c, [[132, 678], [116, 690], [132, 702]], GOLD, 3);
  s += one(c, 104, 742, t.arrow, 72, { fill: C.fg70 });
  // what the software does
  s += panel(c, 80, 790, 1040, 230) + one(c, 104, 836, t.doTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  t.does.forEach((l, k) => { s += circle(c, 114, 884 + k * 52, 7, { fill: k ? STEEL : GOLD }) + one(c, 134, 893 + k * 52, l, 70, { fill: C.fg }); });
  s += foot(c, t, 1020 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the equipment that goes out and must come back ────────────────────
export const IKEYS = ITEMS.map(([k]) => k);
export function retour(t, rtl, on0 = I_ON) {
  const c = ctx(rtl); const P = 'trt'; const H = 1220;
  const st0 = Object.fromEntries(IKEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`];
  const sel = (on, off) => `div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg`;
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`${sel(on, off)} .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  // one class per count of complete lines, and one per combination for the pieces back
  const buckets = IKEYS.map(() => []).concat([[]]);
  const combos = [];
  for (let m = 0; m < 1 << IKEYS.length; m += 1) {
    const on = IKEYS.filter((_, i) => m & (1 << i)); const off = IKEYS.filter((k) => !on.includes(k));
    buckets[on.length].push(`${sel(on, off)} .${P}-n${on.length}`);
    combos.push([on, off]);
  }
  buckets.forEach((sels) => css.push(`${sels.join(',')}{opacity:1}`));
  const count = (ns, inner, extra = '') => `<g class="${P}-f ${P}-hid ${ns.map((n) => `${P}-n${n}`).join(' ')}"${extra} opacity="${ns.includes(on0.length) ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the six lines: out, back, gap
  s += panel(c, 80, 206, 1040, 560) + one(c, 104, 252, t.boardTitle, 44, { size: 30, fill: C.fg, weight: 500 }) + say(c, 1096, 252, t.backDate, { size: 28, fill: C.fg55, anchor: 'end' });
  [104, 640, 800, 990].forEach((x, k) => { s += k ? mid(c, x, 300, t.cols[k], 8, { fill: C.fg55 }) : one(c, x, 300, t.cols[k], 10, { fill: C.fg55 }); });
  ITEMS.forEach(([key, sent, back], k) => {
    const y = 318 + k * 72;
    s += rect(c, 96, y, 1008, 64, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + ICONS[k](c, 136, y + 32, STEEL) + one(c, 176, y + 43, t.names[k], 16, { fill: C.fg }) + mid(c, 640, y + 43, fig(c, sent), 4, { fill: C.fg70 });
    s += state([key], [], mid(c, 800, y + 43, fig(c, sent), 4, { fill: LIME, weight: 500 }) + rect(c, 910, y + 12, 160, 40, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 20 }) + mid(c, 990, y + 41, t.ok, 9, { fill: LIME, weight: 500 }), ` data-item="${key}" data-complete="1"`);
    s += state([], [key], mid(c, 800, y + 43, fig(c, back), 4, { fill: ROSE, weight: 500 }) + rect(c, 910, y + 12, 160, 40, { fill: tint(ROSE, 0.14), stroke: ROSE, sw: 2, r: 20, dash: '6 4' }) + mid(c, 990, y + 41, fig(c, `−${sent - back}`), 5, { fill: ROSE, weight: 500 }), ` data-item="${key}" data-complete="0"`);
  });
  // the summary: complete lines, pieces back, what is missing
  s += panel(c, 80, 790, 1040, 300) + seg(c, 330, 810, 330, 1070, EDGE, 2);
  IKEYS.map((_, i) => i).concat([IKEYS.length]).forEach((n) => {
    s += count([n], say(c, 205, 902, c.rtl ? `${iso(n)} من ${iso(6)}` : `${n} / 6`, { size: c.rtl ? 56 : 64, font: c.rtl ? 'sans' : 'serif', fill: n === 6 ? LIME : GOLD, anchor: 'middle' }), ` data-complete-lines="${n}"`);
    s += count([n], one(c, 360, 1062, n === 6 ? t.closed : t.open, 52, { fill: n === 6 ? LIME : ROSE, weight: 500 }));
  });
  s += mid(c, 205, 952, t.linesLabel, 16, { fill: C.fg55 });
  combos.forEach(([on]) => { const st = Object.fromEntries(IKEYS.map((k) => [k, on.includes(k)])); s += state(on, IKEYS.filter((k) => !on.includes(k)), one(c, 360, 850, t.pieces(backOf(st)), 40, { fill: C.fg, weight: 500 })); });
  s += one(c, 360, 900, t.missTitle, 10, { fill: C.fg55 });
  ITEMS.forEach(([key, sent, back], i) => {
    const x = 360 + (i % 3) * 248; const y = 916 + Math.floor(i / 3) * 56;
    s += rect(c, x, y, 236, 44, { fill: 'none', stroke: EDGE, sw: 1.5, r: 22, dash: '4 6' });
    s += state([], [key], rect(c, x, y, 236, 44, { fill: tint(ROSE, 0.14), stroke: ROSE, sw: 2, r: 22 }) + mid(c, x + 118, y + 32, t.miss(key, sent - back), 18, { fill: ROSE, weight: 500 }), ` data-missing="${key}"`);
  });
  s += foot(c, t, 1090 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function convivesControls(locale) {
  const t = words(locale).convives;
  return { type: 'range', label: t.label, min: G_MIN, max: G_MAX, step: G_STEP, default: G_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
export function samediControls(locale) {
  const t = words(locale).samedi;
  return { type: 'choice', label: t.label, default: S_DEF, options: SAT.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function retourControls(locale) {
  const t = words(locale).retour;
  return { type: 'toggles', label: t.label, options: IKEYS.map((value, i) => ({ value, label: t.options[i], on: I_ON.includes(value) })), readout: (st) => t.say(st) };
}
export { MISS };
