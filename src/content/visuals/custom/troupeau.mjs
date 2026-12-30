// Bespoke animated figures for the 2027 post "Logiciel gestion de troupeau en Algérie" (herd management software and
// its mobile app: one record per animal, events entered in the shed, breeding calendar, health journal, milk, count).
//  coverArt(): the cover; a large ear tag, a small herd seen from above coloured by status, and three lines of what
//              the software holds.
//  etable():   reader-driven range (data-v, 20 to 160, step 20): a shed seen from above, a feed alley in the middle and
//              four pens on each side, twenty animals per pen. Each animal is a simple shape coloured by its status
//              (birth due this month, late at a step, care reminder noted, nothing to do today) = SPLIT per pen, an
//              assumption of the drawing. Four counters drawn as ear tags = herd(v). A notebook that holds up to EASY
//              animals and overflows beyond. A panel says what the notebook and memory still hold at that size.
//  geste():    reader-driven choice (data-choice): one event entered on the phone (a birth, a treatment noted, a
//              weighing, a sale). An ear tag, then three big buttons (read the tag, choose the event, confirm), then
//              the four places the event reaches along a central line: the animal's record, the calendar, the herd
//              count, the owner's view, each with its own small drawing that changes with the event.
//  colonnes(): reader-driven toggles (data-t-*): two animals that look alike, and six lines (milk, feed by group,
//              births, health journal, weight, movements). A line that is on gives each animal its own cell with a
//              different number of squares; a line that is off is one grey band across both, naming what stays an
//              average. Three lines are on at the start, so the figure reads untouched.
// Nothing here is a measurement: no price, no currency, no yield, no interval, no weight, no rate, no treatment, no
// named product or device, and nothing about what a law or an authority asks of a farm. Squares are units invented
// for the drawing. Coordinates are logical and mirrored for Arabic; shapes are drawn around the mirrored point, never
// flipped as a block. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './troupeau-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#15130E';
const DEEP = '#0A0907';
const EDGE = '#4B463A';
const MIST = '#C2BAA8';
const MILK = '#F5EFE2';
const GRASS = '#8EDB6E';
const STRAW = '#F3C24F';
const CLAY = '#FF8A66';
const WATER = '#74C7F5';
const FAINT = 'rgba(255,255,255,.34)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__trOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__trOver) globalThis.__trOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// letters that take room on the line: direction marks and Arabic short-vowel signs take none
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
// one centred line of at most `chars` characters: reported when longer
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__trOver) globalThis.__trOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
// one line that starts at x and must hold in `chars` characters: reported when longer
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__trOver) globalThis.__trOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: STRAW });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };

// ── shapes of this post ───────────────────────────────────────────────────
// an ear tag: a neck with its hole, and the plate that carries the number
const earTag = (c, x, y, w, h, col, a = 0.12, sw = 3) => {
  const p = [[x + w * 0.34, y], [x + w * 0.66, y], [x + w * 0.66, y + h * 0.22], [x + w, y + h * 0.36], [x + w, y + h], [x, y + h], [x, y + h * 0.36], [x + w * 0.34, y + h * 0.22]];
  return poly(c, p, { fill: tint(col, a), stroke: col, sw }) + circle(c, x + w / 2, y + h * 0.11, Math.max(4, w * 0.05), { fill: DEEP, stroke: col, sw: 2 });
};
// an animal seen from above: a body, and a head turned towards the feed alley
const STATES = ['due', 'late', 'care', 'calm'];
const BCOL = { due: STRAW, late: CLAY, care: WATER, calm: MIST, born: GRASS };
const beast = (c, x, y, st, up, k = 1, ghost = false) => {
  const X = r1(c.X(x)); const col = BCOL[st];
  const skin = ghost ? `fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="4 4"` : st === 'calm' ? `fill="${tint(col, 0.12)}" stroke="${col}" stroke-width="2"` : `fill="${col}"`;
  return `<ellipse cx="${X}" cy="${r1(y)}" rx="${r1(10 * k)}" ry="${r1(14 * k)}" ${skin}/><circle cx="${X}" cy="${r1(y + (up ? -19 : 19) * k)}" r="${r1(6 * k)}" ${skin}/>`;
};
// an animal seen from the side, drawn around a point: it looks towards the start of the line in both directions
const cow = (c, x, y, col) => {
  const X = c.X(x); const s = c.rtl ? -1 : 1; const at = (dx) => r1(X + dx * s);
  let g = '';
  [-52, -30, 30, 52].forEach((dx) => { g += `<line x1="${at(dx)}" y1="${y + 30}" x2="${at(dx)}" y2="${y + 72}" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`; });
  g += `<path d="M ${at(74)} ${y - 22} Q ${at(100)} ${y - 14} ${at(94)} ${y + 22}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  g += `<rect x="${r1(X - 76)}" y="${y - 40}" width="152" height="80" rx="36" fill="${col}"/>`;
  g += `<ellipse cx="${at(-18)}" cy="${y - 8}" rx="24" ry="15" fill="${tint(DEEP, 0.3)}"/><ellipse cx="${at(36)}" cy="${y + 12}" rx="17" ry="11" fill="${tint(DEEP, 0.3)}"/>`;
  g += `<ellipse cx="${at(-78)}" cy="${y - 52}" rx="15" ry="8" fill="${col}"/>`;
  g += `<rect x="${r1(X - 98 * s - 30)}" y="${y - 50}" width="60" height="50" rx="20" fill="${col}"/>`;
  g += `<circle cx="${at(-106)}" cy="${y - 30}" r="4" fill="${DEEP}"/>`;
  g += `<rect x="${r1(X - 78 * s - 6)}" y="${y - 50}" width="12" height="15" rx="3" fill="${STRAW}" stroke="${DEEP}" stroke-width="2"/>`;
  return g;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'trc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: STRAW }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the ear tag: the number everything hangs on
  s += earTag(c, 80, 384, 170, 244, STRAW, 0.14, 4) + say(c, 165, 566, fig(c, t.tagNo), { size: 50, font: 'serif', anchor: 'middle', fill: STRAW });
  // a small herd seen from above, each animal in the colour of what it is waiting for
  const HERD = ['calm', 'due', 'calm', 'calm', 'calm', 'late', 'calm', 'calm', 'calm', 'calm', 'care', 'calm', 'due', 'calm', 'calm', 'calm', 'calm', 'calm', 'due', 'calm'];
  HERD.forEach((st, i) => {
    const one1 = beast(c, 312 + (i % 5) * 52, 432 + Math.floor(i / 5) * 56, st, true);
    s += st === 'due' ? `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + (i % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${one1}</g>` : one1;
  });
  // three lines of what the software holds, along one thread
  const KC = [STRAW, GRASS, WATER];
  s += `<g class="${P}-mv" style="animation:${P}-run 1.8s linear infinite">${seg(c, 622, 432, 622, 592, MIST, 3, ' stroke-dasharray="5 9"')}</g>`;
  t.chips.forEach((label, i) => {
    const y = 432 + i * 80;
    s += circle(c, 622, y, 15, { fill: DEEP, stroke: KC[i], sw: 4 }) + circle(c, 622, y, 6, { fill: KC[i] }) + one(c, 656, y + 10, label, 33, { fill: C.fg, weight: 500 });
  });
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. the shed seen from above ───────────────────────────────────────────
export const H_MIN = 20;
export const H_MAX = 160;
export const H_STEP = 20;
const H_DEF = 80;
export const HERDS = Array.from({ length: (H_MAX - H_MIN) / H_STEP + 1 }, (_, q) => H_MIN + q * H_STEP);
export const PER_PEN = 20; // animals drawn in one pen
export const EASY = 40; // constructed: up to this many animals, one well-kept notebook is enough
// constructed: what the twenty animals of one pen are waiting for (an assumption of the drawing, not a measurement)
export const SPLIT = { due: 3, late: 2, care: 1, calm: 14 };
export const herd = (v) => { const pens = v / PER_PEN; return { pens, due: SPLIT.due * pens, late: SPLIT.late * pens, care: SPLIT.care * pens, calm: SPLIT.calm * pens, easy: v <= EASY }; };
// the twenty statuses of a pen, then spread in it so that colours mix
const BASE = STATES.flatMap((st) => Array.from({ length: SPLIT[st] }, () => st));
const statusAt = (p, j) => BASE[(j * 7 + p * 3) % PER_PEN];

export function etable(t, rtl, v0 = H_DEF) {
  const c = ctx(rtl); const P = 'tre'; const H = 1250;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-tilt{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  HERDS.forEach((v) => { const k = herd(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-animals-in-the-shed="${v}" data-births-due-this-month="${k.due}" data-late-at-a-step="${k.late}" data-care-reminders="${k.care}" data-nothing-to-do-today="${k.calm}" data-split-is-an-assumption-of-the-drawing="1"`); });
  // the four statuses, named once
  STATES.forEach((st, q) => { const x = 80 + q * 262; s += beast(c, x + 14, 228, st, true) + one(c, x + 40, 238, t.states[q], 16, { fill: BCOL[st] }); });
  // the shed: a feed alley in the middle, four pens on each side
  const TOPY = 272; const PENH = 192; const ALLEY = 44; const BOTY = TOPY + PENH + ALLEY;
  s += rect(c, 80, TOPY + PENH, 1032, ALLEY, { fill: tint(STRAW, 0.07), stroke: 'none' }) + seg(c, 80, TOPY + PENH, 1112, TOPY + PENH, EDGE, 2) + seg(c, 80, BOTY, 1112, BOTY, EDGE, 2)
    + mid(c, 596, TOPY + PENH + 32, t.alley, 30, { fill: tint(STRAW, 0.75) });
  for (let p = 0; p < H_MAX / PER_PEN; p += 1) {
    const up = p % 2 === 1; const px = 80 + Math.floor(p / 2) * 260; const py = up ? BOTY : TOPY;
    s += at(HERDS.filter((v) => herd(v).pens <= p), rect(c, px, py, 252, PENH, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '6 10' }), ` data-pen="${p + 1}" data-occupied="0"`);
    let still = ''; let waiting = '';
    for (let j = 0; j < PER_PEN; j += 1) {
      const st = statusAt(p, j); const one1 = beast(c, px + 30 + (j % 5) * 48, py + (up ? 32 : 22) + Math.floor(j / 5) * 46, st, up);
      if (st === 'due') waiting += one1; else still += one1;
    }
    const pen = rect(c, px, py, 252, PENH, { fill: tint(MILK, 0.03), stroke: MIST, sw: 2, r: 10 }) + still + `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + (p % 4) * 0.3).toFixed(1)}s ease-in-out infinite">${waiting}</g>`;
    s += at(HERDS.filter((v) => herd(v).pens > p), pen, ` data-pen="${p + 1}" data-occupied="1" data-animals="${PER_PEN}" data-births-due="${SPLIT.due}" data-late="${SPLIT.late}" data-care-reminders="${SPLIT.care}" data-nothing-to-do="${SPLIT.calm}"`);
  }
  // four counters, each drawn as an ear tag
  const CY = 714;
  STATES.forEach((st, j) => {
    const x = 80 + j * 212; const col = BCOL[st];
    s += earTag(c, x, CY, 150, 100, col, 0.1, 3);
    HERDS.forEach((v) => { s += at([v], say(c, x + 75, CY + 88, fig(c, herd(v)[st]), { size: 50, font: 'serif', fill: col, anchor: 'middle' })); });
    s += one(c, x, CY + 134, t.kinds[j], 15, { fill: col });
  });
  // the notebook: it holds, then it overflows
  const book = (x, y, col) => rect(c, x, y, 52, 72, { fill: DEEP, stroke: col, sw: 3, r: 4 }) + rect(c, x + 52, y, 52, 72, { fill: DEEP, stroke: col, sw: 3, r: 4 })
    + [0, 1, 2].map((q) => seg(c, x + 10, y + 18 + q * 18, x + 42, y + 18 + q * 18, col, 3) + seg(c, x + 62, y + 18 + q * 18, x + 94, y + 18 + q * 18, col, 3)).join('');
  s += at(HERDS.filter((v) => herd(v).easy), book(966, CY + 14, GRASS) + circle(c, 1070, CY + 14, 15, { fill: GRASS }) + tick(c, 1070, CY + 14, DEEP, 4, 0.8) + mid(c, 1018, CY + 134, t.book(true), 15, { fill: GRASS }), ' data-notebook-is-enough="1"');
  s += at(HERDS.filter((v) => !herd(v).easy), seg(c, 958, CY + 30, 940, CY + 8, MIST, 3) + seg(c, 1078, CY + 44, 1100, CY + 24, MIST, 3) + seg(c, 1004, CY + 92, 992, CY + 108, MIST, 3) + book(966, CY + 14, CLAY)
    + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-tilt 2.6s ease-in-out infinite">${circle(c, 1070, CY + 14, 17, { fill: CLAY })}${seg(c, 1070, CY + 5, 1070, CY + 17, DEEP, 4)}${circle(c, 1070, CY + 24, 2.5, { fill: DEEP })}</g>`
    + mid(c, 1018, CY + 134, t.book(false), 15, { fill: CLAY }), ' data-notebook-is-enough="0"');
  // what the notebook and memory still hold at that size
  const TY = 870;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: STRAW, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.bookLabel, 980, 28, 1, 0, { fill: STRAW, weight: 500 });
  HERDS.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.books[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(HERDS.filter((v) => herd(v).easy), put(c, 112, TY + 204, t.fit(true), 980, 28, 1, 0, { fill: GRASS }));
  s += at(HERDS.filter((v) => !herd(v).easy), put(c, 112, TY + 204, t.fit(false), 980, 28, 1, 0, { fill: CLAY }));
  s += foot(c, t, TY + 236 + 60);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one event entered, four places up to date ──────────────────────────
export const EVENTS = ['naissance', 'soin', 'pesee', 'vente'];
const E_DEF = 'naissance';
const ECOL = { naissance: GRASS, soin: WATER, pesee: STRAW, vente: CLAY };
const COUNT_SIGN = ['+1', '=', '=', '−1'];

export function geste(t, rtl, e0 = E_DEF) {
  const c = ctx(rtl); const P = 'trg'; const css = []; const H = 1216;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-32}}@keyframes ${P}-beat{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-tap{0%,100%{transform:scale(.7);opacity:.35}50%{transform:scale(1.15);opacity:1}}`);
  EVENTS.forEach((e) => css.push(`div[data-choice="${e}"]>svg .${P}-e-${e}{opacity:1}`));
  const when = (es, inner, extra = '') => (es.length ? `<g class="${P}-f ${P}-hid ${es.map((e) => `${P}-e-${e}`).join(' ')}"${extra} opacity="${es.includes(e0) ? 1 : 0}">${inner}</g>` : '');
  const beat = (inner, d = 1.8) => `<g class="${P}-mv" style="animation:${P}-beat ${d}s ease-in-out infinite">${inner}</g>`;
  EVENTS.forEach((e, k) => { s += when([e], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-event="${e}"`); });
  // the ear tag that is read first
  s += earTag(c, 80, 206, 150, 190, STRAW, 0.14, 4) + say(c, 155, 352, fig(c, t.tagNo), { size: 40, font: 'serif', anchor: 'middle', fill: STRAW });
  s += `<g class="${P}-mv" style="animation:${P}-run 1.4s linear infinite">${seg(c, 238, 301, 284, 301, STRAW, 3, ' stroke-dasharray="6 8"')}</g>`;
  // three big buttons: read the tag, choose the event, confirm
  const SX = (k) => 290 + k * 282; const SY = 206; const SW = 264; const SH = 190;
  const tapDot = (k) => `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-tap 2.4s ease-in-out ${(-2.4 + k * 0.8).toFixed(1)}s infinite">${circle(c, SX(k) + SW - 36, SY + 38, 13, { fill: 'none', stroke: MILK, sw: 4 })}${circle(c, SX(k) + SW - 36, SY + 38, 5, { fill: MILK })}</g>`;
  const badge = (k, col) => circle(c, SX(k) + 38, SY + 38, 21, { fill: col }) + say(c, SX(k) + 38, SY + 48, fig(c, k + 1), { size: 28, anchor: 'middle', fill: DEEP, weight: 500 });
  // 1. read the tag (the same for every event)
  s += rect(c, SX(0), SY, SW, SH, { fill: PANEL, stroke: STRAW, sw: 3, r: 24 }) + badge(0, STRAW) + one(c, SX(0) + 20, SY + 104, t.s1, 16, { fill: C.fg, weight: 500 }) + tapDot(0);
  [0, 1, 2, 3, 4, 5, 6].forEach((q) => { s += seg(c, SX(0) + 24 + q * 14, SY + 132, SX(0) + 24 + q * 14, SY + 166, STRAW, q % 3 === 0 ? 6 : 3); });
  s += poly(c, [[SX(0) + SW + 4, SY + 85], [SX(0) + SW + 14, SY + 95], [SX(0) + SW + 4, SY + 105]], { fill: MIST }) + poly(c, [[SX(1) + SW + 4, SY + 85], [SX(1) + SW + 14, SY + 95], [SX(1) + SW + 4, SY + 105]], { fill: MIST });
  EVENTS.forEach((e, k) => {
    const col = ECOL[e];
    // 2. choose the event
    s += when([e], rect(c, SX(1), SY, SW, SH, { fill: tint(col, 0.16), stroke: col, sw: 4, r: 24 }) + badge(1, col) + one(c, SX(1) + 20, SY + 104, t.s2[k], 16, { fill: col, weight: 500 })
      + seg(c, SX(1) + 22, SY + 150, SX(1) + SW - 22, SY + 150, col, 5), ` data-step="2" data-chosen-event="${e}"`);
    // 3. enter the essentials, then confirm
    s += when([e], rect(c, SX(2), SY, SW, SH, { fill: PANEL, stroke: col, sw: 3, r: 24 }) + badge(2, col) + one(c, SX(2) + 20, SY + 104, t.s3[k], 17, { fill: C.fg, weight: 500 })
      + rect(c, SX(2) + 20, SY + 126, SW - 40, 48, { fill: col, stroke: 'none', r: 24 }) + mid(c, SX(2) + SW / 2, SY + 160, t.ok, 12, { fill: DEEP, weight: 500 }), ` data-step="3" data-confirmed-by-a-person="1"`);
  });
  s += tapDot(1) + tapDot(2);
  // the line the event follows to the four places
  const BX = 600; const PY = [436, 756]; const PH = 300; const PW = 490; const PXL = [80, 630];
  EVENTS.forEach((e) => {
    s += when([e], `<g class="${P}-mv" style="animation:${P}-run 1.2s linear infinite">${seg(c, BX, SY + SH + 6, BX, PY[1] + PH / 2, ECOL[e], 4, ' stroke-dasharray="8 8"')}</g>`
      + PY.map((y) => seg(c, BX - 26, y + PH / 2, BX + 26, y + PH / 2, ECOL[e], 4) + poly(c, [[BX - 18, y + PH / 2 - 9], [BX - 30, y + PH / 2], [BX - 18, y + PH / 2 + 9]], { fill: ECOL[e] }) + poly(c, [[BX + 18, y + PH / 2 - 9], [BX + 30, y + PH / 2], [BX + 18, y + PH / 2 + 9]], { fill: ECOL[e] })).join(''));
  });
  // the small sign of each place, drawn around a point
  const sign = (kind, x, y) => {
    if (kind === 0) return earTag(c, x - 20, y - 27, 40, 54, MIST, 0.1, 3);
    if (kind === 1) return rect(c, x - 24, y - 20, 48, 44, { fill: 'none', stroke: MIST, sw: 3, r: 6 }) + seg(c, x - 24, y - 6, x + 24, y - 6, MIST, 3) + seg(c, x - 12, y - 27, x - 12, y - 15, MIST, 3) + seg(c, x + 12, y - 27, x + 12, y - 15, MIST, 3);
    if (kind === 2) return circle(c, x - 14, y + 10, 10, { fill: 'none', stroke: MIST, sw: 3 }) + circle(c, x + 14, y + 10, 10, { fill: 'none', stroke: MIST, sw: 3 }) + circle(c, x, y - 14, 10, { fill: 'none', stroke: MIST, sw: 3 });
    return rect(c, x - 17, y - 28, 34, 56, { fill: 'none', stroke: MIST, sw: 3, r: 8 }) + seg(c, x - 6, y + 18, x + 6, y + 18, MIST, 3);
  };
  // what each place draws for each event
  const strip = (place, k, x, y) => {
    const col = ECOL[EVENTS[k]]; let g = '';
    if (place === 0) {
      if (k === 0) return earTag(c, x + 30, y - 28, 44, 58, MIST, 0.1, 3) + seg(c, x + 82, y + 6, x + 150, y + 6, GRASS, 3, ' stroke-dasharray="5 7"') + beat(earTag(c, x + 158, y - 20, 36, 48, GRASS, 0.25, 3));
      if (k === 2) return path(c, [[x + 30, y + 22], [x + 120, y + 10], [x + 210, y + 2], [x + 300, y - 12], [x + 400, y - 22]], MIST, 3) + [[30, 22], [120, 10], [210, 2], [300, -12]].map(([dx, dy]) => circle(c, x + dx, y + dy, 6, { fill: MIST })).join('') + beat(circle(c, x + 400, y - 22, 11, { fill: col }));
      g += seg(c, x + 30, y, x + 440, y, EDGE, 3) + [60, 150, 240].map((dx) => circle(c, x + dx, y, 7, { fill: MIST })).join('');
      if (k === 1) return g + beat(circle(c, x + 340, y, 12, { fill: col })) + circle(c, x + 340, y, 20, { fill: 'none', stroke: col, sw: 2 });
      return g + circle(c, x + 340, y, 9, { fill: col }) + seg(c, x + 400, y - 24, x + 400, y + 24, col, 7);
    }
    if (place === 1) {
      const lit = [2, 7, 5][k];
      for (let q = 0; q < 10; q += 1) {
        const cx = x + 30 + q * 43;
        if (k === 3) g += rect(c, cx, y - 18, 36, 36, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '4 5' });
        else if (q === lit) g += k === 0 ? rect(c, cx, y - 18, 36, 36, { fill: tint(col, 0.25), stroke: col, sw: 3, r: 6 }) + tick(c, cx + 18, y, col, 4, 0.7) : beat(rect(c, cx, y - 18, 36, 36, { fill: col, stroke: col, sw: 3, r: 6 }));
        else g += rect(c, cx, y - 18, 36, 36, { fill: 'none', stroke: EDGE, sw: 2, r: 6 });
      }
      return k === 3 ? g + seg(c, x + 24, y, x + 460, y, col, 4) : g;
    }
    if (place === 2) {
      for (let q = 0; q < 7; q += 1) g += beast(c, x + 44 + q * 40, y + 4, 'calm', true, 0.9);
      if (k === 0) g += beast(c, x + 324, y + 4, 'calm', true, 0.9) + beat(beast(c, x + 364, y + 8, 'born', true, 0.7));
      else if (k === 3) g += beast(c, x + 324, y + 4, 'late', true, 0.9, true);
      else g += beast(c, x + 324, y + 4, 'calm', true, 0.9);
      return g + say(c, x + 432, y + 18, fig(c, COUNT_SIGN[k]), { size: 46, font: 'serif', anchor: 'middle', fill: col });
    }
    for (let q = 0; q < 4; q += 1) {
      const cx = x + 30 + q * 108;
      g += q === k ? rect(c, cx, y - 24, 96, 48, { fill: tint(col, 0.22), stroke: col, sw: 3, r: 10 }) + seg(c, cx + 16, y, cx + 60, y, col, 5) + beat(circle(c, cx + 96, y - 24, 10, { fill: col }), 1.4)
        : rect(c, cx, y - 24, 96, 48, { fill: 'none', stroke: EDGE, sw: 2, r: 10 }) + seg(c, cx + 16, y, cx + 48, y, EDGE, 4);
    }
    return g;
  };
  [0, 1, 2, 3].forEach((place) => {
    const x = PXL[place % 2]; const y = PY[Math.floor(place / 2)];
    s += rect(c, x, y, PW, PH, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + sign(place, x + 50, y + 52) + one(c, x + 94, y + 62, t.places[place], 24, { fill: C.fg, weight: 500 });
    EVENTS.forEach((e, k) => {
      s += when([e], rect(c, x, y, PW, 10, { fill: ECOL[e], stroke: 'none', r: 5 }) + put(c, x + 22, y + 122, t.shows[place][k], PW - 44, 28, 3, 40, { fill: C.fg }) + strip(place, k, x, y + 256), ` data-place="${['the-animals-record', 'the-calendar', 'the-herd-count', 'the-owners-view'][place]}" data-event="${e}"`);
    });
  });
  s += foot(c, t, PY[1] + PH + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. two animals, six lines ─────────────────────────────────────────────
export const LINES = ['lait', 'aliment', 'naissances', 'soins', 'poids', 'mouvements'];
export const L_ON = ['naissances', 'soins', 'mouvements'];
// constructed: the squares drawn for each animal on each line (units of the drawing, neither litres nor kilos)
export const SQ_A = [5, 4, 2, 1, 4, 1];
export const SQ_B = [2, 3, 0, 3, 2, 2];

export function colonnes(t, rtl, on0 = L_ON) {
  const c = ctx(rtl); const P = 'trl'; const css = []; const H = 1182;
  const st0 = Object.fromEntries(LINES.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-34}}@keyframes ${P}-beat{0%,100%{opacity:1}50%{opacity:.35}}`);
  LINES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-line="${k}" data-recorded-per-animal="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-line="${k}" data-recorded-per-animal="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // what the two ways of writing look like
  s += rect(c, 80, 262, 30, 30, { fill: WATER, stroke: 'none', r: 6 }) + one(c, 124, 288, t.legOn, 19, { fill: C.fg70 });
  s += rect(c, 80, 322, 30, 30, { fill: 'none', stroke: MIST, sw: 2, r: 6, dash: '5 5' }) + one(c, 124, 348, t.legOff, 19, { fill: C.fg70 });
  // the two animals: they look alike
  const AX = 420; const BX = 780; const CW = 340;
  [[AX, WATER, 0], [BX, STRAW, 1]].forEach(([x, col, q]) => {
    s += cow(c, x + 138, 292, MILK) + earTag(c, x + 244, 236, 84, 112, col, 0.14, 3) + say(c, x + 286, 334, fig(c, t.tags[q]), { size: 28, font: 'serif', anchor: 'middle', fill: col, weight: 500 });
  });
  s += seg(c, 80, 400, 1120, 400, EDGE, 2);
  const RY = 424; const PITCH = 102; const RH = 86;
  const squares = (x, y, n, col, i) => {
    if (!n) return rect(c, x + 22, y + 21, 44, 44, { fill: 'none', stroke: CLAY, sw: 3, r: 8, dash: '6 6' });
    let g = '';
    for (let q = 0; q < n; q += 1) {
      const sq = rect(c, x + 22 + q * 58, y + 21, 44, 44, { fill: col, stroke: 'none', r: 8 });
      g += q === n - 1 ? `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + (i % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${sq}</g>` : sq;
    }
    return g;
  };
  LINES.forEach((k, i) => {
    const y = RY + i * PITCH;
    s += on(k, rect(c, 80, y, 320, RH, { fill: PANEL, stroke: GRASS, sw: 2, r: 12 }) + rect(c, 80, y, 10, RH, { fill: GRASS, stroke: 'none', r: 5 }) + one(c, 108, y + 53, t.rows[i], 21, { fill: C.fg, weight: 500 }));
    s += off(k, rect(c, 80, y, 320, RH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 10' }) + one(c, 108, y + 53, t.rows[i], 21, { fill: FAINT }));
    s += on(k, rect(c, AX, y, CW, RH, { fill: DEEP, stroke: WATER, sw: 2, r: 12 }) + squares(AX, y, SQ_A[i], WATER, i), ` data-animal="${t.tags[0]}" data-squares="${SQ_A[i]}" data-squares-are-units-of-the-drawing="1"`);
    s += on(k, rect(c, BX, y, CW, RH, { fill: DEEP, stroke: STRAW, sw: 2, r: 12 }) + squares(BX, y, SQ_B[i], STRAW, i + 1), ` data-animal="${t.tags[1]}" data-squares="${SQ_B[i]}" data-squares-are-units-of-the-drawing="1"`);
    s += off(k, `<g class="${P}-mv" style="animation:${P}-run ${(1.6 + (i % 3) * 0.3).toFixed(1)}s linear infinite">${rect(c, AX, y, 700, RH, { fill: tint(MIST, 0.05), stroke: MIST, sw: 2, r: 12, dash: '9 8' })}</g>` + mid(c, 770, y + 53, t.flat[i], 46, { fill: MIST }), ' data-one-figure-for-the-whole-herd="1"');
  });
  s += foot(c, t, RY + 5 * PITCH + RH + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function etableControls(locale) {
  const t = words(locale).etable; const d = drawn(locale).etable;
  return { type: 'range', label: t.label, min: H_MIN, max: H_MAX, step: H_STEP, default: H_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = herd(v); return t.say(v, k, d.books[HERDS.indexOf(v)], d.fit(k.easy)); } };
}
export function gesteControls(locale) {
  const t = words(locale).geste; const d = drawn(locale).geste;
  return { type: 'choice', label: t.label, default: E_DEF, options: EVENTS.map((value, i) => ({ value, label: t.options[i] })), readout: (e) => t.say(EVENTS.indexOf(e), d) };
}
export function colonnesControls(locale) {
  const t = words(locale).colonnes;
  return { type: 'toggles', label: t.label, options: LINES.map((value, i) => ({ value, label: t.options[i], on: L_ON.includes(value) })),
    readout: (st) => { const idx = LINES.map((_, i) => i); return t.say(idx.filter((i) => st[LINES[i]]), idx.filter((i) => !st[LINES[i]]), t); } };
}
