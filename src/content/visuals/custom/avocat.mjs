// Bespoke animated figures for the 2027 post "Logiciel avocat en Algérie" (what law-firm software does and how it is
// built). A week of the firm's calendar that fills up, a private assistant drawn inside the firm's walls, and a case
// file whose six parts are either inside the folder or scattered elsewhere.
//  coverArt():  the cover; five day columns holding the dates of one week, and a folder with its tab.
//  semaine():   reader-driven range (data-v, 20 to 120, step 20): the number of open cases. A week is five days, each
//               with a morning and an afternoon; a date is a bar, solid for a hearing, dashed for a deadline =
//               EVENTS[i], shown when shown(v) > i. Three counters = tally(v). Under the calendar, a paper diary open
//               at Tuesday morning: three ruled lines (LINES), and what no longer fits goes into the margin.
//  assistant(): reader-driven choice (data-choice): three questions put to the firm's private assistant. Inside the
//               walls: three shelves (case files, past drafts, templates), the shelves read = ACTIVE[q], a private
//               model, the answer with the passage cited, and the three steps draft / the lawyer corrects / validated.
//               Outside the walls: a public online assistant that receives nothing.
//  dossier():   reader-driven toggles (data-t-*): which of six parts sits in the case file. A part that is on is a
//               card inside the folder; one that is off is an object under the folder (a cardboard cover, a paper
//               diary, mailboxes, a memory, a clock, a notebook). Two totals per combination: parts in one place, and
//               places(state) to look in. The client's question is answered for whoever picks up only when the
//               calendar and the journal are both in the file = answered(state).
// Every number is a constructed example; no legal deadline and no fee is drawn anywhere. Coordinates are logical and
// mirrored for Arabic; glyphs are drawn around the mirrored point, never flipped. Animation is CSS only. A state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity
// written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './avocat-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#151923';
const DEEP = '#0D1017';
const EDGE = '#414A5E';
const MIST = '#B7C0D6';
const SKY = '#8AB8FF';
const WINE = '#F0788A';
const BRASS = '#E3B65B';
const SAGE = '#7BD8A6';
const LILAC = '#C7A9FF';
const PAPER = '#F4EDDD';
const SPINE = '#8B7B5E';
const INK = '#22201C';
const INK2 = '#5F584C';
const BLUEINK = '#2B3A67';
const REDINK = '#A8322B';
const GHOST = 'rgba(255,255,255,.4)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__avOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__avOver) globalThis.__avOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: BRASS });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── the week: dates typed by the lawyer ───────────────────────────────────
export const S_MIN = 20;
export const S_MAX = 120;
export const S_STEP = 20;
const S_DEF = 60;
export const SIZES = Array.from({ length: (S_MAX - S_MIN) / S_STEP + 1 }, (_, q) => S_MIN + q * S_STEP);
// constructed: every 20 open cases bring 6 dates into the week (4 hearings, 2 deadlines).
// [day 0..4 (Sunday to Thursday), half 0 = morning / 1 = afternoon, 'a' = hearing / 'e' = deadline]
export const PER = 6;
export const EVENTS = [
  [0, 0, 'a'], [2, 0, 'a'], [1, 1, 'e'], [3, 0, 'a'], [4, 1, 'e'], [1, 0, 'a'],
  [0, 0, 'a'], [2, 0, 'a'], [3, 1, 'e'], [4, 0, 'a'], [0, 1, 'e'], [2, 1, 'a'],
  [2, 0, 'a'], [1, 0, 'a'], [2, 1, 'e'], [3, 0, 'a'], [4, 0, 'e'], [0, 1, 'a'],
  [2, 0, 'a'], [4, 0, 'a'], [1, 1, 'e'], [0, 0, 'a'], [2, 0, 'e'], [3, 1, 'a'],
  [2, 0, 'a'], [1, 0, 'a'], [3, 0, 'e'], [3, 0, 'a'], [0, 1, 'e'], [4, 1, 'a'],
  [2, 0, 'a'], [0, 0, 'a'], [4, 1, 'e'], [1, 0, 'a'], [2, 1, 'e'], [3, 1, 'a'],
];
export const BUSY = 2; // Tuesday
export const LINES = 3; // constructed: lines of a paper diary for one half-day
export const shown = (v) => (v / S_STEP) * PER;
// n dates (a hearings, e deadlines); b = dates on Tuesday morning; clash = half-days holding two hearings or more;
// over = dates beyond the lines of the paper diary, over the week; full = mornings that overflow
export const tally = (v) => {
  const cells = Array.from({ length: 5 }, () => [0, 0]); const hear = Array.from({ length: 5 }, () => [0, 0]);
  let a = 0; let e = 0;
  EVENTS.slice(0, shown(v)).forEach(([d, h, k]) => { cells[d][h] += 1; if (k === 'a') { a += 1; hear[d][h] += 1; } else e += 1; });
  return { n: a + e, a, e, b: cells[BUSY][0], cells, clash: hear.flat().filter((x) => x >= 2).length,
    over: cells.flat().reduce((sum, x) => sum + Math.max(0, x - LINES), 0), full: cells.filter((x) => x[0] > LINES).length };
};
const BARW = 154; const BARH = 22;
// one date: a solid bar for a hearing, a dashed bar with a diamond for a deadline
const bar = (c, P, x, y, kind, k = 0, w = BARW) => (kind === 'a'
  ? rect(c, x, y, w, BARH, { fill: SKY, stroke: 'none', r: 6 }) + circle(c, x + 12, y + BARH / 2, 4, { fill: INK })
  : `<g class="${P}-mv" style="animation:${P}-blink 2.2s ease-in-out ${((k % 3) * 0.4).toFixed(1)}s infinite">${rect(c, x, y, w, BARH, { fill: tint(WINE, 0.2), stroke: WINE, sw: 2, r: 6, dash: '6 4' })}${poly(c, [[x + 12, y + 3], [x + 20, y + BARH / 2], [x + 12, y + BARH - 3], [x + 4, y + BARH / 2]], { fill: WINE })}</g>`);
// a folder seen from the front: a tab, then the body
const folder = (c, x, y, w, h, tabW, col, fill) => poly(c, [[x, y + 40], [x, y + 8], [x + 8, y], [x + tabW, y], [x + tabW + 26, y + 40]], { fill, stroke: col, sw: 3 })
  + rect(c, x, y + 40, w, h, { fill, stroke: col, sw: 3, r: 12 });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'avc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: BRASS }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  s += say(c, 1120, 394, t.here, { size: 30, fill: SAGE, anchor: 'end' });
  // five days of one week, with the dates of the first 18 events
  const CW = 124; const stack = Array.from({ length: 5 }, () => 0);
  for (let d = 0; d < 5; d += 1) {
    s += say(c, 80 + d * CW + 55, 440, t.days[d], { size: 28, fill: d === BUSY ? BRASS : MIST, anchor: 'middle' });
    s += rect(c, 80 + d * CW, 456, 110, 174, { fill: PANEL, stroke: d === BUSY ? BRASS : EDGE, sw: 2, r: 10 });
  }
  EVENTS.slice(0, 18).forEach(([d, , k], i) => { s += bar(c, P, 80 + d * CW + 8, 466 + stack[d] * 32, k, i, 94); stack[d] += 1; });
  // the case file
  s += folder(c, 760, 430, 360, 160, 190, BRASS, PANEL);
  s += say(c, 786, 520, t.folder, { size: 30, fill: BRASS, weight: 500 });
  s += seg(c, 786, 548, 1094, 548, EDGE, 4) + seg(c, 786, 576, 1010, 576, EDGE, 4) + seg(c, 786, 604, 1060, 604, EDGE, 4);
  return s + `<style>@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.4}}${calm(P)}</style></svg>`;
}

// ── 1. the week of the firm ───────────────────────────────────────────────
export function semaine(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'avs';
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.4}}@keyframes ${P}-swing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const GY = 350; const LX = 250; const CW = 174; const MY = GY + 56; const MH = 7 * 30 + 16; const AY = MY + MH + 10; const AH = 3 * 30 + 16;
  const LEG = AY + AH + 46; const DY = LEG + 38; const DH = 290; const H = DY + DH + 84 + 46 + 40;
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = tally(v); s += at([v], put(c, 80, 178, t.lead(v, k), 1040, 28, 1, 0, { fill: C.fg }), ` data-open-cases="${v}" data-dates-this-week="${k.n}" data-hearings="${k.a}" data-deadlines="${k.e}" data-dates-on-tuesday-morning="${k.b}" data-half-days-with-two-hearings-or-more="${k.clash}" data-dates-beyond-the-lines-of-a-paper-diary="${k.over}"`); });
  // three counters
  const KX = [80, 430, 780]; const KCOL = [SKY, WINE, BRASS]; const KEY = ['a', 'e', 'b'];
  KEY.forEach((key, q) => {
    if (q < 2) s += bar(c, P, KX[q], 236, key, q, 60);
    else s += rect(c, KX[q], 228, 60, 38, { fill: 'none', stroke: BRASS, sw: 3, r: 8 });
    s += put(c, KX[q], 318, t.kinds[q], 320, 28, 1, 0, { fill: KCOL[q] });
    const by = new Map();
    SIZES.forEach((v) => { const n = tally(v)[key]; by.set(n, [...(by.get(n) || []), v]); });
    by.forEach((vs, n) => { s += at(vs, say(c, KX[q] + 80, 272, fig(c, n), { size: 64, font: 'serif', fill: KCOL[q] })); });
  });
  // the calendar: five days, a morning and an afternoon
  for (let d = 0; d < 5; d += 1) {
    const x = LX + d * CW;
    s += say(c, x + CW / 2, GY + 36, t.days[d], { size: 28, fill: d === BUSY ? BRASS : C.fg, anchor: 'middle', weight: d === BUSY ? 500 : 300 });
    s += rect(c, x + 4, MY, CW - 8, MH, { fill: PANEL, stroke: EDGE, sw: 2, r: 10 }) + rect(c, x + 4, AY, CW - 8, AH, { fill: PANEL, stroke: EDGE, sw: 2, r: 10 });
  }
  s += `<g class="${P}-mv" style="animation:${P}-beat 2.6s ease-in-out infinite">${rect(c, LX + BUSY * CW + 4, MY, CW - 8, MH, { fill: 'none', stroke: BRASS, sw: 4, r: 10 })}</g>`;
  s += put(c, 80, MY + 44, t.halves[0], 160, 28, 1, 0, { fill: MIST }) + put(c, 80, AY + 44, t.halves[1], 160, 28, 1, 0, { fill: MIST });
  const slot = Array.from({ length: 5 }, () => [0, 0]);
  EVENTS.forEach(([d, h, k], i) => {
    const x = LX + d * CW + 10; const y = (h ? AY : MY) + 8 + slot[d][h] * 30; slot[d][h] += 1;
    s += at(SIZES.filter((v) => shown(v) > i), bar(c, P, x, y, k, i), ` data-date="${i + 1}" data-kind="${k === 'a' ? 'hearing' : 'deadline'}" data-day="${d + 1}" data-half-day="${h ? 'afternoon' : 'morning'}"`);
  });
  // legend
  s += bar(c, P, 80, LEG - 20, 'a', 0, 60) + put(c, 156, LEG, t.legend[0], 250, 28, 1, 0, { fill: SKY });
  s += bar(c, P, 430, LEG - 20, 'e', 1, 60) + put(c, 506, LEG, t.legend[1], 250, 28, 1, 0, { fill: WINE });
  s += put(c, 720, LEG, t.legend[2], 400, 28, 1, 0, { fill: C.fg70 });
  // the paper diary, open at Tuesday morning
  s += rect(c, 80, DY, 400, DH, { fill: PAPER, stroke: 'none', r: 10 }) + rect(c, 486, DY, 634, DH, { fill: PAPER, stroke: 'none', r: 10 });
  s += rect(c, 476, DY - 6, 14, DH + 12, { fill: SPINE, stroke: 'none', r: 6 });
  const RX = c.X(483);
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:top center;animation:${P}-swing 3.4s ease-in-out infinite"><path d="M ${r1(RX - 8)} ${r1(DY + DH)} L ${r1(RX + 8)} ${r1(DY + DH)} L ${r1(RX + 8)} ${r1(DY + DH + 34)} L ${r1(RX)} ${r1(DY + DH + 24)} L ${r1(RX - 8)} ${r1(DY + DH + 34)} Z" fill="${WINE}"/></g>`;
  s += put(c, 104, DY + 46, t.diaryDay, 360, 28, 1, 0, { fill: INK, weight: 500 });
  const INKW = [300, 250, 280];
  for (let j = 0; j < LINES; j += 1) {
    const y = DY + 100 + j * 46;
    s += seg(c, 104, y, 456, y, INK2, 2);
    s += at(SIZES.filter((v) => tally(v).b > j), seg(c, 110, y - 14, 110 + INKW[j], y - 14, BLUEINK, 7));
  }
  for (let j = 0; j < 4; j += 1) s += at(SIZES.filter((v) => tally(v).b > LINES + j), seg(c, 112 + j * 84, DY + 228, 172 + j * 84, DY + 216, REDINK, 6));
  const byB = new Map();
  SIZES.forEach((v) => { const b = tally(v).b; byB.set(b, [...(byB.get(b) || []), v]); });
  s += at(SIZES.filter((v) => tally(v).b <= LINES), put(c, 104, DY + 268, t.fits, 360, 28, 1, 0, { fill: INK2 }));
  byB.forEach((vs, b) => { if (b > LINES) s += at(vs, put(c, 104, DY + 268, t.margin(b - LINES), 360, 28, 1, 0, { fill: REDINK, weight: 500 })); });
  s += put(c, 516, DY + 46, t.diaryLabel, 580, 28, 1, 0, { fill: INK2 });
  SIZES.forEach((v, q) => { const k = tally(v); s += at([v], put(c, 516, DY + 100, t.diary[q](k), 580, 30, 3, 42, { fill: INK, weight: 500 }) + put(c, 516, DY + 262, t.overLine(k.over), 580, 28, 1, 0, { fill: k.over ? REDINK : INK2 })); });
  s += foot(c, t, DY + DH + 84);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the private assistant, inside the firm's walls ─────────────────────
export const QUESTIONS = ['retrouver', 'resumer', 'rediger'];
const Q_DEF = 'retrouver';
const QCOL = { retrouver: SKY, resumer: SAGE, rediger: LILAC };
// the shelves read for each question: 0 = case files, 1 = documents already written, 2 = templates
export const ACTIVE = { retrouver: [1], resumer: [0], rediger: [2, 0] };

export function assistant(t, rtl, q0 = Q_DEF) {
  const c = ctx(rtl); const P = 'ava'; const css = []; const H = 1630;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-spin{to{transform:rotate(360deg)}}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes ${P}-beat{0%,100%{opacity:.45}50%{opacity:1}}`);
  QUESTIONS.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(q0) ? 1 : 0}">${inner}</g>` : '');
  const route = (p, col, dur) => `<path d="${pts(c, p)}" fill="none" stroke="${tint(col, 0.28)}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><g class="${P}-mv" style="animation:${P}-run ${dur}s linear infinite"><path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="12 10" stroke-linejoin="round"/></g>`;
  // the question
  s += rect(c, 80, 156, 1040, 152, { fill: PANEL, stroke: BRASS, sw: 2, r: 20 }) + poly(c, [[150, 308], [190, 308], [170, 334]], { fill: PANEL, stroke: BRASS, sw: 2 }) + seg(c, 153, 308, 187, 308, PANEL, 5);
  s += say(c, 108, 200, t.askLabel, { size: 28, fill: BRASS, weight: 500 });
  QUESTIONS.forEach((m, k) => { s += when([m], put(c, 108, 246, t.ask[k], 980, 30, 2, 40, { fill: C.fg }), ` data-question="${m}" data-shelves-read="${ACTIVE[m].map((j) => ['case-files', 'documents-already-written', 'templates'][j]).join(' ')}" data-model="private, inside the firm" data-passage-cited="1" data-validated-by="the lawyer" data-sent-outside-the-firm="0"`); });
  // the walls of the firm
  const WY = 356; const WH = 1004;
  s += rect(c, 80, WY, 1040, WH, { fill: DEEP, stroke: BRASS, sw: 5, r: 8 }) + rect(c, 92, WY + 12, 1016, WH - 24, { fill: 'none', stroke: tint(BRASS, 0.3), sw: 2, r: 4, dash: '18 8' });
  s += rect(c, 600, WY - 24, 420, 48, { fill: '#000000', stroke: BRASS, sw: 2, r: 10 }) + put(c, 624, WY + 10, t.walls, 380, 28, 1, 0, { fill: BRASS, weight: 500 });
  // three shelves
  const SX = [116, 446, 776]; const SW = 308; const SY = 414; const SH = 226; const HEI = [86, 100, 74, 96, 90, 104, 80, 92]; const PICK = 4;
  const spines = (j, col, a, lift) => HEI.map((h, i) => {
    const one = rect(c, SX[j] + 24 + i * 33, SY + 204 - h, 25, h, { fill: i === PICK && lift ? BRASS : tint(col, a), stroke: i === PICK && lift ? BRASS : col, sw: 2, r: 4 });
    return i === PICK && lift ? `<g class="${P}-mv" style="animation:${P}-bob 2.2s ease-in-out infinite">${one}</g>` : one;
  }).join('');
  t.shelves.forEach((label, j) => {
    const on = QUESTIONS.filter((m) => ACTIVE[m].includes(j)); const off = QUESTIONS.filter((m) => !ACTIVE[m].includes(j));
    s += rect(c, SX[j], SY, SW, SH, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 }) + seg(c, SX[j] + 14, SY + 206, SX[j] + SW - 14, SY + 206, EDGE, 4);
    s += when(off, put(c, SX[j] + 18, SY + 40, label, 280, 28, 2, 34, { fill: MIST }) + spines(j, MIST, 0.18, false));
    on.forEach((m) => {
      s += when([m], rect(c, SX[j], SY, SW, SH, { fill: 'none', stroke: QCOL[m], sw: 4, r: 12 }) + put(c, SX[j] + 18, SY + 40, label, 280, 28, 2, 34, { fill: C.fg, weight: 500 }) + spines(j, QCOL[m], 0.45, true)
        + route([[SX[j] + SW / 2, SY + SH + 2], [SX[j] + SW / 2, SY + SH + 34], [600, SY + SH + 34], [600, SY + SH + 62]], QCOL[m], 1.6), ` data-shelf="${['case-files', 'documents-already-written', 'templates'][j]}" data-read-for="${m}"`);
    });
  });
  // the private model
  const MY = 764; const MX = c.X(600);
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-spin 16s linear infinite"><circle cx="${r1(MX)}" cy="${MY}" r="74" fill="none" stroke="${LILAC}" stroke-width="2" stroke-dasharray="4 11"/></g>`;
  s += circle(c, 600, MY, 58, { fill: PANEL, stroke: LILAC, sw: 3 });
  s += `<path d="M ${r1(MX - 22)} ${MY + 16} L ${r1(MX)} ${MY - 22} L ${r1(MX + 22)} ${MY + 16} Z" fill="none" stroke="${LILAC}" stroke-width="3" stroke-linejoin="round"/><circle cx="${r1(MX - 22)}" cy="${MY + 16}" r="7" fill="${LILAC}"/><circle cx="${r1(MX)}" cy="${MY - 22}" r="7" fill="${LILAC}"/><circle cx="${r1(MX + 22)}" cy="${MY + 16}" r="7" fill="${LILAC}"/>`;
  s += say(c, 700, MY - 4, t.model[0], { size: 30, fill: C.fg, weight: 500 }) + say(c, 700, MY + 34, t.model[1], { size: 28, fill: C.fg70 });
  QUESTIONS.forEach((m, k) => { s += when([m], say(c, 500, MY + 10, t.verbs[k], { size: 28, fill: QCOL[m], anchor: 'end', weight: 500 }) + route([[600, MY + 60], [600, MY + 112]], QCOL[m], 1.2)); });
  // what the assistant returns, with the passage cited
  const AY = 880;
  s += rect(c, 116, AY, 968, 280, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + say(c, 144, AY + 44, t.answerLabel, { size: 28, fill: MIST });
  QUESTIONS.forEach((m, k) => {
    s += when([m], rect(c, 116, AY, 968, 280, { fill: 'none', stroke: QCOL[m], sw: 3, r: 16 }) + put(c, 144, AY + 92, t.answer[k], 910, 30, 2, 40, { fill: C.fg })
      + rect(c, 144, AY + 162, 912, 96, { fill: tint(BRASS, 0.09), stroke: BRASS, sw: 2, r: 10 }) + rect(c, 144, AY + 162, 12, 96, { fill: BRASS, stroke: 'none', r: 6 })
      + say(c, 176, AY + 200, t.citeLabel, { size: 28, fill: BRASS, weight: 500 }) + put(c, 176, AY + 240, t.cite[k], 860, 28, 1, 0, { fill: C.fg }));
  });
  // three steps: draft, the lawyer rereads and corrects, validated
  const VY = AY + 280 + 26; const VH = 72;
  s += rect(c, 116, VY, 220, VH, { fill: 'none', stroke: GHOST, sw: 2, r: 14, dash: '8 7' }) + put(c, 140, VY + 46, t.steps[0], 180, 28, 1, 0, { fill: C.fg70 });
  s += seg(c, 346, VY + VH / 2, 372, VY + VH / 2, BRASS, 4) + poly(c, [[370, VY + VH / 2 - 10], [384, VY + VH / 2], [370, VY + VH / 2 + 10]], { fill: BRASS });
  s += rect(c, 396, VY, 440, VH, { fill: tint(BRASS, 0.1), stroke: BRASS, sw: 3, r: 14 }) + `<g class="${P}-mv" style="animation:${P}-beat 2.4s ease-in-out infinite">${rect(c, 390, VY - 6, 452, VH + 12, { fill: 'none', stroke: BRASS, sw: 2, r: 18 })}</g>` + put(c, 420, VY + 46, t.steps[1], 404, 28, 1, 0, { fill: C.fg, weight: 500 });
  s += seg(c, 846, VY + VH / 2, 866, VY + VH / 2, SAGE, 4) + poly(c, [[864, VY + VH / 2 - 10], [878, VY + VH / 2], [864, VY + VH / 2 + 10]], { fill: SAGE });
  const CX = c.X(908);
  s += rect(c, 888, VY, 196, VH, { fill: tint(SAGE, 0.1), stroke: SAGE, sw: 3, r: 14 }) + `<path d="M ${r1(CX - 11)} ${VY + 37} L ${r1(CX - 3)} ${VY + 46} L ${r1(CX + 12)} ${VY + 27}" fill="none" stroke="${SAGE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + put(c, 930, VY + 46, t.steps[2], 160, 28, 1, 0, { fill: SAGE, weight: 500 });
  QUESTIONS.forEach((m, k) => { s += when([m], put(c, 116, VY + VH + 52, t.check[k], 968, 28, 1, 0, { fill: C.fg })); });
  // outside the walls
  const OY = WY + WH + 30;
  s += say(c, 80, OY + 52, t.out[0], { size: 30, fill: SAGE, weight: 500 });
  s += seg(c, 540, OY + 42, 686, OY + 42, GHOST, 4, ' stroke-dasharray="6 10"') + seg(c, 596, OY + 24, 632, OY + 60, WINE, 6) + seg(c, 596, OY + 60, 632, OY + 24, WINE, 6);
  s += rect(c, 700, OY, 420, 84, { fill: 'none', stroke: GHOST, sw: 2, r: 14, dash: '10 8' }) + put(c, 724, OY + 52, t.out[1], 380, 28, 1, 0, { fill: GHOST });
  s += foot(c, t, OY + 84 + 70);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the case file: six parts, inside or elsewhere ──────────────────────
export const ITEMS = ['parties', 'calendrier', 'documents', 'journal', 'temps', 'honoraires'];
export const D_ON = ['parties', 'calendrier', 'documents'];
export const inFile = (st) => ITEMS.filter((k) => st[k]).length;
// places to look in to know where the case stands: the file if it holds anything, plus one place per missing part
export const places = (st) => (ITEMS.length - inFile(st)) + (inFile(st) > 0 ? 1 : 0);
// the client's question has one answer for whoever picks up when the calendar and the journal are both in the file
export const answered = (st) => !!(st.calendrier && st.journal);
const COMBOS = Array.from({ length: 2 ** ITEMS.length }, (_, b) => Object.fromEntries(ITEMS.map((k, q) => [k, !!(b & (1 << q))])));
const ICOL = { parties: SKY, calendrier: BRASS, documents: SAGE, journal: LILAC, temps: '#6FD3E0', honoraires: '#FFB37A' };
// where a part lives when it is not in the file; (X, y) is the centre, already mirrored
const ICON = {
  parties: (X, y, col) => `<rect x="${r1(X - 26)}" y="${y - 32}" width="52" height="64" rx="5" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><line x1="${r1(X + 12)}" y1="${y - 32}" x2="${r1(X + 12)}" y2="${y + 32}" stroke="${col}" stroke-width="3"/><rect x="${r1(X - 18)}" y="${y - 20}" width="22" height="14" rx="2" fill="${col}"/>`,
  calendrier: (X, y, col) => `<rect x="${r1(X - 28)}" y="${y - 28}" width="56" height="58" rx="6" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><line x1="${r1(X - 28)}" y1="${y - 10}" x2="${r1(X + 28)}" y2="${y - 10}" stroke="${col}" stroke-width="3"/><circle cx="${r1(X - 12)}" cy="${y - 28}" r="5" fill="${col}"/><circle cx="${r1(X + 12)}" cy="${y - 28}" r="5" fill="${col}"/><rect x="${r1(X - 16)}" y="${y + 2}" width="12" height="12" fill="${col}"/><rect x="${r1(X + 4)}" y="${y + 2}" width="12" height="12" fill="${tint(col, 0.5)}"/>`,
  documents: (X, y, col) => `<rect x="${r1(X - 32)}" y="${y - 22}" width="64" height="44" rx="5" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><path d="M ${r1(X - 32)} ${y - 20} L ${r1(X)} ${y + 4} L ${r1(X + 32)} ${y - 20}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`,
  journal: (X, y, col) => `<circle cx="${r1(X)}" cy="${y - 12}" r="14" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><path d="M ${r1(X - 26)} ${y + 30} Q ${r1(X)} ${y - 8} ${r1(X + 26)} ${y + 30}" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><circle cx="${r1(X + 24)}" cy="${y - 26}" r="4" fill="${col}"/><circle cx="${r1(X + 34)}" cy="${y - 36}" r="3" fill="${col}"/>`,
  temps: (X, y, col) => `<circle cx="${r1(X)}" cy="${y}" r="30" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3" stroke-dasharray="7 6"/><line x1="${r1(X)}" y1="${y}" x2="${r1(X)}" y2="${y - 17}" stroke="${col}" stroke-width="4" stroke-linecap="round"/><line x1="${r1(X)}" y1="${y}" x2="${r1(X + 12)}" y2="${y + 7}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`,
  honoraires: (X, y, col) => `<rect x="${r1(X - 24)}" y="${y - 32}" width="48" height="64" rx="4" fill="${tint(col, 0.18)}" stroke="${col}" stroke-width="3"/><line x1="${r1(X - 10)}" y1="${y - 14}" x2="${r1(X + 14)}" y2="${y - 14}" stroke="${col}" stroke-width="3"/><line x1="${r1(X - 10)}" y1="${y}" x2="${r1(X + 14)}" y2="${y}" stroke="${col}" stroke-width="3"/><line x1="${r1(X - 10)}" y1="${y + 14}" x2="${r1(X + 6)}" y2="${y + 14}" stroke="${col}" stroke-width="3"/><circle cx="${r1(X - 24)}" cy="${y - 18}" r="4" fill="${col}"/><circle cx="${r1(X - 24)}" cy="${y}" r="4" fill="${col}"/><circle cx="${r1(X - 24)}" cy="${y + 18}" r="4" fill="${col}"/>`,
};

export function dossier(t, rtl, on0 = D_ON) {
  const c = ctx(rtl); const P = 'avd'; const css = [];
  const st0 = Object.fromEntries(ITEMS.map((k) => [k, on0.includes(k)]));
  const FY = 344; const CH = 118; const CP = 132; const BODY = 3 * CP + 22; const EY = FY + 40 + BODY + 34; const PH = 110; const PP = 124; const TY = EY + 50 + 3 * PP + 6; const H = TY + 130 + 56 + 46 + 40;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(6deg)}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}`);
  ITEMS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const sel = (cb) => `div${ITEMS.map((k) => (cb[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  for (let n = 0; n <= ITEMS.length; n += 1) css.push(`${COMBOS.filter((cb) => inFile(cb) === n).map((cb) => `${sel(cb)} .${P}-n${n}`).join(',')}{opacity:1}`);
  css.push(`div[data-t-calendrier][data-t-journal]>svg .${P}-yes{opacity:1}div[data-t-calendrier][data-t-journal]>svg .${P}-no{opacity:0}`);
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-part="${k}" data-in-the-case-file="1" opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-part="${k}" data-in-the-case-file="0" opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the client's question
  s += rect(c, 80, 206, 1040, 112, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + put(c, 108, 252, t.call, 980, 30, 1, 0, { fill: C.fg, weight: 500 });
  s += `<g class="${P}-f ${P}-hid ${P}-yes" data-same-answer-whoever-picks-up="1" opacity="${answered(st0) ? 1 : 0}">${put(c, 108, 296, t.answerYes, 980, 28, 1, 0, { fill: SAGE })}</g>`;
  s += `<g class="${P}-f ${P}-sh ${P}-no" data-same-answer-whoever-picks-up="0" opacity="${answered(st0) ? 0 : 1}">${put(c, 108, 296, t.answerNo, 980, 28, 1, 0, { fill: WINE })}</g>`;
  // the folder and its six cards
  s += folder(c, 80, FY, 1040, BODY, 330, BRASS, DEEP) + put(c, 104, FY + 32, t.folder, 300, 28, 1, 0, { fill: BRASS, weight: 500 });
  for (let n = 0; n <= ITEMS.length; n += 1) s += `<g class="${P}-f ${P}-hid ${P}-n${n}" data-parts-in-the-case-file="${n}" data-places-to-look-in="${n ? ITEMS.length - n + 1 : ITEMS.length}" opacity="${inFile(st0) === n ? 1 : 0}">${say(c, 1096, FY + 30, t.count(n), { size: 28, fill: n ? SAGE : MIST, anchor: 'end' })}</g>`;
  ITEMS.forEach((k, i) => {
    const x = 100 + (i % 2) * 510; const y = FY + 58 + Math.floor(i / 2) * CP; const col = ICOL[k]; const [head, body] = t.items[i];
    s += on(k, rect(c, x, y, 490, CH, { fill: PANEL, stroke: col, sw: 2, r: 12 }) + rect(c, x, y, 12, CH, { fill: col, stroke: 'none', r: 6 })
      + put(c, x + 30, y + 48, head, 440, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, x + 30, y + 92, body, 440, 28, 1, 0, { fill: C.fg70 }));
    s += off(k, rect(c, x, y, 490, CH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '8 8' })
      + put(c, x + 30, y + 48, head, 440, 30, 1, 0, { fill: GHOST }) + put(c, x + 30, y + 92, t.missing, 440, 28, 1, 0, { fill: WINE }));
  });
  // elsewhere: where each missing part lives
  s += put(c, 80, EY + 26, t.elseLabel, 1040, 28, 1, 0, { fill: WINE, weight: 500 });
  ITEMS.forEach((k, i) => {
    const x = 80 + (i % 2) * 530; const y = EY + 50 + Math.floor(i / 2) * PP; const col = ICOL[k]; const [head, , where] = t.items[i]; const X = c.X(x + 62);
    s += off(k, rect(c, x, y, 510, PH, { fill: tint(WINE, 0.06), stroke: WINE, sw: 2, r: 14, dash: '10 8' })
      + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-sway ${(2.8 + (i % 3) * 0.5).toFixed(1)}s ease-in-out infinite">${ICON[k](X, y + PH / 2, col)}</g>`
      + put(c, x + 126, y + 46, head, 372, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, x + 126, y + 88, where, 372, 28, 1, 0, { fill: WINE }));
    s += on(k, rect(c, x, y, 510, PH, { fill: 'none', stroke: 'rgba(255,255,255,.1)', sw: 2, r: 14 }) + put(c, x + 126, y + 68, t.filed, 372, 28, 1, 0, { fill: 'rgba(255,255,255,.3)' }));
  });
  // two totals, for each combination
  s += rect(c, 80, TY, 1040, 130, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + seg(c, 600, TY + 18, 600, TY + 112, EDGE, 2);
  s += put(c, 200, TY + 58, t.inLabel[0], 380, 28, 1, 0, { fill: C.fg70 }) + put(c, 200, TY + 98, t.inLabel[1], 380, 28, 1, 0, { fill: C.fg70 });
  s += put(c, 720, TY + 58, t.placesLabel[0], 380, 28, 1, 0, { fill: C.fg70 }) + put(c, 720, TY + 98, t.placesLabel[1], 380, 28, 1, 0, { fill: C.fg70 });
  for (let n = 0; n <= ITEMS.length; n += 1) {
    const m = n ? ITEMS.length - n + 1 : ITEMS.length;
    s += `<g class="${P}-f ${P}-hid ${P}-n${n}" opacity="${inFile(st0) === n ? 1 : 0}"><g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2.4s ease-in-out infinite">${say(c, 112, TY + 92, fig(c, n), { size: 72, font: 'serif', fill: n ? SAGE : MIST })}</g>${say(c, 632, TY + 92, fig(c, m), { size: 72, font: 'serif', fill: m > 1 ? WINE : SAGE })}</g>`;
  }
  s += foot(c, t, TY + 130 + 56);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function semaineControls(locale) {
  const t = words(locale).semaine; const d = drawn(locale).semaine;
  return { type: 'range', label: t.label, min: S_MIN, max: S_MAX, step: S_STEP, default: S_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = tally(v); return t.say(v, k, d.diary[SIZES.indexOf(v)](k)); } };
}
export function assistantControls(locale) {
  const t = words(locale).assistant;
  return { type: 'choice', label: t.label, default: Q_DEF, options: QUESTIONS.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[QUESTIONS.indexOf(m)] };
}
export function dossierControls(locale) {
  const t = words(locale).dossier;
  return { type: 'toggles', label: t.label, options: ITEMS.map((value, i) => ({ value, label: t.options[i], on: D_ON.includes(value) })),
    readout: (st) => {
      const on = ITEMS.filter((k) => st[k]); const off = ITEMS.filter((k) => !st[k]);
      return on.length ? t.say(on.map((k) => t.names[k]), off.map((k) => t.where[k]), on.length, places(st), answered(st)) : t.none;
    } };
}
