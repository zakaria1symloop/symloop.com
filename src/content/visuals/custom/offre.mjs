// Bespoke figures for the post "Offre Symloop : −25 % sur tous nos services jusqu’au 23 janvier 2027".
//  coverArt():   "−25 %" large, the two dates (23 December 2026, 23 January 2027) joined by a line of 32 days that
//                draws itself, and the five kinds of work the offer covers.
//  calendrier(): reader-driven range (data-v, 0 to 39, one position per day from 23 December 2026 to 31 January
//                2027): the days on one line, the offer period in gold, a marker on the chosen day, and how many days
//                are left to use the offer (that day and 23 January included), or that the offer has ended.
//  recevez():    three things every client receives, drawn as simple line objects that appear in sequence: a written
//                scope, a demo every two weeks, the code in your company's name. Animated, no control.
// The only number about money is "25 %". Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// state only switches when the SVG sits inside the page wrapper ("div > svg"); on its own (the JPG) every group keeps
// the opacity written on it, and the animated groups show their final state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, DAYS, V_MIN, V_MAX, V_DEF, END, NEW_YEAR, left } from './offre-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#10151C';
const DEEP = '#05070B';
const EDGE = '#384452';
const MIST = '#C6CED8';
const STEEL = '#8F9BAA';
const TEAL = '#4FD1C5';
const LIME = '#A8E07E';
const GOLD = '#F2B544';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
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
// a line drawn from its start: the dash covers its length, the offset runs from the length to 0
const drawn = (P, name, len, a, b, T, keys) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{stroke-dashoffset:${len}}${b}%,100%{stroke-dashoffset:0}}`); return ` stroke-dasharray="${len}" class="${P}-mv" style="animation:${P}-${name} ${T}s ease-out infinite"`; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'oy0'; const H = 670; const T = 10;
  const keys = [`@keyframes ${P}-pulse{0%,100%{opacity:1}50%{opacity:.45}}`];
  let s = open(H, `${t.eyebrow} · ${t.big} ${t.title.join(' ')}`, t.alt) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  // "−25 %", large
  s += say(c, 72, 320, t.big, { size: 180, font: 'serif', fill: GOLD });
  t.title.forEach((l, i) => { s += say(c, 660, 236 + i * 60, l, { size: 46, font: 'serif', fill: C.fg }); });
  // the two dates, joined by 32 days
  s += rect(c, 80, 392, 1040, 178, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += one(c, 110, 440, t.from, 22, { size: 30, fill: C.fg, weight: 500 }) + one(c, 1090, 440, t.to, 22, { size: 30, fill: C.fg, weight: 500, anchor: 'end' });
  const DX = (k) => 124 + k * (952 / 31);
  s += seg(c, DX(0), 490, DX(31), 490, EDGE, 3);
  s += path(c, [[DX(0), 490], [DX(31), 490]], GOLD, 4, drawn(P, 'line', 960, 4, 60, T, keys));
  for (let k = 0; k <= 31; k += 1) s += circle(c, DX(k), 490, k === 0 || k === 31 ? 11 : 5, { fill: k === 0 || k === 31 ? GOLD : tint(GOLD, 0.7) });
  s += mv(P, `${P}-pulse 2.4s ease-in-out infinite`, circle(c, DX(31), 490, 19, { stroke: GOLD, sw: 2 }));
  s += one(c, 110, 544, t.fromSub, 22, { fill: C.fg55 }) + one(c, 1090, 544, t.toSub, 22, { fill: C.fg55, anchor: 'end' });
  s += put(c, 80, 626, t.services, 1040, 28, 1, 0, { fill: C.fg70 });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the day you write to us: days left to use the offer ────────────────
export function calendrier(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'oyc'; const H = 920;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-pulse{0%,100%{opacity:1}50%{opacity:.35}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const ALL = DAYS.map((_, i) => i);
  const DX = (i) => 118 + i * (964 / V_MAX);
  const Y = 420;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 336) + one(c, 104, 252, t.lineTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  // the two months, bracketed above the line
  [[0, NEW_YEAR - 1], [NEW_YEAR, V_MAX]].forEach(([a, b], k) => {
    s += mid(c, (DX(a) + DX(b)) / 2, 306, t.months[k], 10, { fill: C.fg55 });
    s += path(c, [[DX(a) - 6, 330], [DX(a) - 6, 322], [DX(b) + 6, 322], [DX(b) + 6, 330]], EDGE, 2);
  });
  // the offer period, then the days after it
  s += rect(c, DX(0) - 14, Y - 18, DX(END) - DX(0) + 28, 36, { fill: tint(GOLD, 0.1), stroke: tint(GOLD, 0.5), sw: 1.5, r: 18 });
  s += rect(c, DX(END + 1) - 14, Y - 18, DX(V_MAX) - DX(END + 1) + 28, 36, { fill: 'none', stroke: EDGE, sw: 1.5, r: 18, dash: '5 6' });
  // the days left from the chosen day to 23 January, per position
  ALL.filter((i) => i <= END).forEach((i) => { s += at([i], rect(c, DX(i) - 14, Y - 18, DX(END) - DX(i) + 28, 36, { fill: tint(GOLD, 0.32), stroke: GOLD, sw: 2, r: 18 }), ` data-day="${i}"`); });
  DAYS.forEach((_, i) => { s += i <= END ? circle(c, DX(i), Y, 6, { fill: GOLD }) : circle(c, DX(i), Y, 6, { fill: DEEP, stroke: STEEL, sw: 2 }); });
  // the chosen day: a marker and its date
  ALL.forEach((i) => {
    const col = i <= END ? GOLD : STEEL; const lx = Math.min(Math.max(DX(i), 150), 1050);
    s += at([i], seg(c, DX(i), 372, DX(i), Y - 16, col, 3) + circle(c, DX(i), Y, 13, { fill: 'none', stroke: col, sw: 3 })
      + mv(P, `${P}-pulse 1.8s ease-in-out infinite`, circle(c, DX(i), Y, 21, { stroke: col, sw: 2 }))
      + mid(c, lx, 362, t.short(DAYS[i]), 14, { fill: col, weight: 500 }));
  });
  // the ends and the last day of the offer, labelled below
  s += seg(c, DX(END), Y + 20, DX(END), 494, GOLD, 2, ' stroke-dasharray="4 5"');
  s += one(c, DX(0) - 14, 474, t.start, 16, { fill: C.fg70 }) + one(c, DX(V_MAX) + 14, 474, t.end, 16, { fill: C.fg70, anchor: 'end' });
  s += mid(c, DX(END) - 40, 522, t.last, 24, { fill: GOLD, weight: 500 });
  // what the chosen day leaves
  s += panel(c, 80, 566, 1040, 220) + seg(c, 330, 590, 330, 762, EDGE, 2);
  const big = (n, col) => say(c, 205, 712, fig(c, n), { size: 120, font: 'serif', fill: col, anchor: 'middle' });
  ALL.filter((i) => i < END).forEach((i) => { s += at([i], big(left(i), GOLD), ` data-days-left="${left(i)}"`); });
  s += at(ALL.filter((i) => i < END), one(c, 362, 656, t.leftLabel, 40, { size: 34, fill: C.fg, weight: 500 }) + one(c, 362, 712, t.leftSub, 44, { fill: C.fg55 }));
  s += at([END], big(1, GOLD) + one(c, 362, 656, t.lastLabel, 40, { size: 34, fill: GOLD, weight: 500 }) + one(c, 362, 712, t.lastSub, 44, { fill: C.fg55 }), ' data-days-left="1"');
  s += at(ALL.filter((i) => i > END), big(0, STEEL) + one(c, 362, 656, t.endLabel, 40, { size: 34, fill: STEEL, weight: 500 }) + one(c, 362, 712, t.endSub, 44, { fill: C.fg55 }), ' data-days-left="0"');
  s += foot(c, t, 786 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. what you receive: a written scope, a demo every two weeks, the code in your name ─
export function recevez(t, rtl) {
  const c = ctx(rtl); const P = 'oyr'; const H = 880; const T = 12;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const COL = [GOLD, TEAL, LIME];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  [80, 433, 786].forEach((x, j) => {
    const cx = x + 167; const col = COL[j]; const A = 4 + j * 30;
    let g = panel(c, x, 206, 334, 540);
    g += circle(c, x + 44, 252, 22, { fill: tint(col, 0.16), stroke: col, sw: 2 }) + mid(c, x + 44, 262, fig(c, j + 1), 1, { fill: col, weight: 500 });
    if (j === 0) {
      // a sheet titled "scope": its lines are written, then a seal
      g += path(c, [[cx - 82, 294], [cx + 52, 294], [cx + 82, 324], [cx + 82, 506], [cx - 82, 506], [cx - 82, 294]], MIST, 3);
      g += path(c, [[cx + 52, 294], [cx + 52, 324], [cx + 82, 324]], MIST, 2);
      g += mid(c, cx - 10, 342, t.doc, 12, { fill: C.fg, weight: 500 });
      [128, 104, 128, 86, 70].forEach((w, k) => { g += path(c, [[cx - 62, 380 + k * 24], [cx - 62 + w, 380 + k * 24]], STEEL, 3, drawn(P, `l${k}`, w, A + 2 + k * 2, A + 4 + k * 2, T, keys)); });
      g += mv(P, at('seal', A + 15), circle(c, cx + 56, 484, 26, { fill: tint(GOLD, 0.2), stroke: GOLD, sw: 3 }) + tick(c, cx + 56, 484, GOLD, 4, 0.9));
    } else if (j === 1) {
      // a screen with the software on it, and a demo dot every two weeks
      g += rect(c, cx - 104, 290, 208, 142, { fill: DEEP, stroke: MIST, sw: 3, r: 10 }) + seg(c, cx, 432, cx, 456, MIST, 3) + seg(c, cx - 40, 458, cx + 40, 458, MIST, 3);
      g += rect(c, cx - 92, 302, 184, 26, { fill: tint(TEAL, 0.14), stroke: 'none', r: 5 }) + mid(c, cx, 324, t.screen, 12, { size: 28, fill: TEAL, weight: 500 });
      [[cx - 86, 340, 80, 34], [cx + 4, 340, 82, 34], [cx - 86, 382, 172, 38]].forEach(([bx, by, bw, bh], k) => { g += mv(P, at(`b${k}`, A + 3 + k * 2), rect(c, bx, by, bw, bh, { fill: tint(TEAL, 0.25), stroke: TEAL, sw: 2, r: 5 })); });
      g += seg(c, cx - 112, 500, cx + 112, 500, EDGE, 3);
      [0, 1, 2, 3].forEach((k) => { const dx = cx - 96 + k * 64; g += circle(c, dx, 500, 9, { fill: DEEP, stroke: STEEL, sw: 2 }) + mv(P, at(`d${k}`, A + 10 + k * 3), circle(c, dx, 500, 9, { fill: TEAL })); });
    } else {
      // a code folder with a label in your company's name
      g += path(c, [[cx - 104, 300], [cx - 40, 300], [cx - 24, 318], [cx + 104, 318], [cx + 104, 440], [cx - 104, 440], [cx - 104, 300]], MIST, 3);
      g += say(c, cx, 398, '</>', { size: 52, font: 'serif', fill: LIME, anchor: 'middle' });
      g += mv(P, at('tag', A + 8), path(c, [[cx, 440], [cx, 462]], LIME, 3) + rect(c, cx - 128, 462, 256, 48, { fill: tint(LIME, 0.16), stroke: LIME, sw: 2, r: 24 }) + mid(c, cx, 495, t.tag, 16, { fill: LIME, weight: 500 }));
    }
    const [head, sub] = t.items[j];
    g += one(c, x + 24, 586, head, 19, { size: 30, fill: C.fg, weight: 500 }) + put(c, x + 24, 630, sub, 286, 28, 3, 38, { fill: C.fg70 });
    s += mv(P, at(`p${j}`, A), g, '', ` data-receive="${j + 1}"`);
  });
  s += foot(c, t, 746 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function calendrierControls(locale) {
  const t = words(locale).calendrier;
  return { type: 'range', label: t.label, min: V_MIN, max: V_MAX, step: 1, default: V_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
