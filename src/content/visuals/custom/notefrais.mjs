// Bespoke animated figures for the 2027 post "Logiciel note de frais en Algérie" (what expense report software does
// and how the mobile app is built). A receipt read by the phone field by field, the route an expense takes between
// four desks, and the month-end pile that a spreadsheet stops holding.
//  coverArt():  the cover; a receipt with its torn edge, a phone framing it, and the three statuses the employee sees.
//  recu():      reader-driven toggles (data-t-*): which of six fields the phone fills from the photo. On the left a
//               photographed receipt inside a viewfinder; on the right the expense form on the phone. A field that is
//               on is a highlighted zone on the receipt (or a chip under it, for the two fields that are proposed
//               rather than read), a running link, and a filled row; one that is off is an empty dashed row "to type
//               by hand". A strip of six keys and two lines give readCount(state) and what is left to type.
//  parcours():  reader-driven choice (data-choice): three expenses. On the left the employee's phone (amount, a gauge
//               against the company's ceiling = RATIO[m], the receipt or its absence, the status displayed); on the
//               right a vertical rail of four desks. Each desk is done, a stop, or not reached yet = STATE[m][i];
//               a paper token rides the rail and rests where the expense stops. A box says what unblocks it.
//  pile():      reader-driven range (data-v, 5 to 30, step 5): employees who travel. A spike of receipt slips grows
//               (one slip per 10 receipts), one expense sheet per employee queues to be signed, and the accountant's
//               grid fills one cell per sheet retyped = tally(v). A panel says what the month-end spreadsheet still
//               holds at that size, and whether a receipt submitted twice is still seen by eye.
// Every number is a constructed example with no currency; no legal scale, rate or retention period is drawn.
// Coordinates are logical and mirrored for Arabic; glyphs are drawn around the mirrored point, never flipped.
// Animation is CSS only. A state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own
// (the JPG) every group keeps the opacity written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './notefrais-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#12181F';
const DEEP = '#0A0E13';
const EDGE = '#3C4858';
const MIST = '#AFBBCB';
const MINT = '#5FE0A8';
const AMBER = '#F5B94A';
const CORAL = '#FF8370';
const SKY = '#79B8FF';
const VIOLET = '#B7A1FF';
const TEAL = '#5CD6DE';
const PEACH = '#FFB37A';
const PAPER = '#F7F2E6';
const PAPER2 = '#E6DDC8';
const INK = '#24211C';
const INK2 = '#6B6456';
const FADE = '#C9C1AE';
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
// A text that needs more lines than allowed is reported to globalThis.__nfOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__nfOver) globalThis.__nfOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: MINT });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
// a paper slip with a torn (zigzag) bottom edge
const slip = (c, x, y, w, h, fill, teeth = 12) => {
  const p = [[x, y], [x + w, y]];
  for (let i = teeth; i >= 0; i -= 1) p.push([x + (w * i) / teeth, y + h - (i % 2 ? 10 : 0)]);
  return poly(c, p, { fill });
};
// a check mark around a mirrored centre
const tick = (c, x, y, col, w = 5) => { const X = c.X(x); return `<path d="M ${r1(X - 10)} ${y} L ${r1(X - 3)} ${y + 8} L ${r1(X + 11)} ${y - 8}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// a link drawn twice: a soft bed, then running dashes
const link = (c, P, p, col, dur) => `<path d="${pts(c, p)}" fill="none" stroke="${tint(col, 0.28)}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><g class="${P}-mv" style="animation:${P}-run ${dur}s linear infinite"><path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="12 10" stroke-linejoin="round"/></g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'nfc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: MINT }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the receipt, with its torn edge
  s += slip(c, 80, 392, 190, 240, PAPER, 8);
  s += seg(c, 104, 426, 246, 426, INK, 7) + seg(c, 104, 452, 200, 452, FADE, 5);
  for (let j = 0; j < 3; j += 1) s += seg(c, 104, 486 + j * 24, 190 - j * 18, 486 + j * 24, INK2, 4) + seg(c, 222, 486 + j * 24, 246, 486 + j * 24, INK2, 4);
  s += seg(c, 104, 562, 246, 562, INK2, 2, ' stroke-dasharray="5 5"');
  s += say(c, 104, 600, t.total, { size: 28, font: 'mono', fill: INK, weight: 600 });
  // the phone framing it
  s += rect(c, 330, 384, 190, 256, { fill: PANEL, stroke: EDGE, sw: 3, r: 28 });
  s += slip(c, 372, 420, 106, 150, PAPER, 6) + seg(c, 386, 446, 464, 446, INK, 5) + seg(c, 386, 470, 440, 470, INK2, 4) + seg(c, 386, 490, 452, 490, INK2, 4) + seg(c, 386, 526, 464, 526, INK, 6);
  [[356, 408, 1, 1], [494, 408, -1, 1], [356, 584, 1, -1], [494, 584, -1, -1]].forEach(([x, y, dx, dy]) => { s += seg(c, x, y, x + 22 * dx, y, MINT, 4) + seg(c, x, y, x, y + 22 * dy, MINT, 4); });
  s += `<g class="${P}-mv" style="animation:${P}-beat 2.4s ease-in-out infinite">${circle(c, 425, 612, 13, { fill: MINT })}</g>` + circle(c, 425, 612, 19, { stroke: MINT, sw: 2 });
  s += seg(c, 284, 512, 314, 512, MINT, 4) + poly(c, [[310, 502], [324, 512], [310, 522]], { fill: MINT });
  // the three statuses the employee sees
  s += say(c, 1120, 400, t.here, { size: 28, fill: C.fg70, anchor: 'end' });
  const KC = [SKY, AMBER, MINT];
  t.chips.forEach((label, i) => {
    const y = 424 + i * 72;
    s += rect(c, 600, y, 520, 58, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 29 }) + tick(c, 640, y + 29, KC[i]) + say(c, 676, y + 39, label, { size: 30, fill: C.fg, weight: 500 });
  });
  return s + `<style>@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. the receipt, read field by field ───────────────────────────────────
export const FIELDS = ['marchand', 'date', 'montant', 'paiement', 'categorie', 'mission'];
export const F_ON = ['marchand', 'date', 'montant'];
export const readCount = (st) => FIELDS.filter((k) => st[k]).length;
const COMBOS = Array.from({ length: 2 ** FIELDS.length }, (_, b) => Object.fromEntries(FIELDS.map((k, q) => [k, !!(b & (1 << q))])));
const FCOL = { marchand: SKY, date: AMBER, montant: MINT, paiement: TEAL, categorie: VIOLET, mission: PEACH };
// where a field comes from: a zone on the receipt [y, height], or one of the two chips under it (index)
const ZONE = { marchand: [308, 50], date: [406, 50], montant: [576, 52], paiement: [636, 50] };
const CHIP = { categorie: 0, mission: 1 };
const ROW_Y = 290; const ROW_P = 98; const ROW_H = 86;
const rowMid = (i) => ROW_Y + i * ROW_P + ROW_H / 2;
// the link from the source to its row on the form
const PATH = {
  marchand: [[462, 333], [624, 333]],
  date: [[462, 431], [624, 431]],
  montant: [[462, 601], [536, 601], [536, 529], [624, 529]],
  paiement: [[462, 661], [578, 661], [578, 627], [624, 627]],
  categorie: [[504, 834], [550, 834], [550, 725], [624, 725]],
  mission: [[504, 886], [590, 886], [590, 823], [624, 823]],
};

export function recu(t, rtl, on0 = F_ON) {
  const c = ctx(rtl); const P = 'nfr'; const css = []; const H = 1166;
  const st0 = Object.fromEntries(FIELDS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(476px)}}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-beat{0%,100%{opacity:.4}50%{opacity:1}}`);
  FIELDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const sel = (cb) => `div${FIELDS.map((k) => (cb[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  for (let n = 0; n <= FIELDS.length; n += 1) css.push(`${COMBOS.filter((cb) => readCount(cb) === n).map((cb) => `${sel(cb)} .${P}-n${n}`).join(',')}{opacity:1}`);
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-field="${k}" data-filled-by-the-phone="1" opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-field="${k}" data-filled-by-the-phone="0" opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the viewfinder and the receipt
  s += rect(c, 80, 214, 440, 706, { fill: DEEP, stroke: EDGE, sw: 2, r: 20 }) + put(c, 104, 258, t.shot, 400, 28, 1, 0, { fill: MIST });
  s += slip(c, 130, 290, 340, 500, PAPER, 14);
  FIELDS.forEach((k) => { if (ZONE[k]) s += on(k, rect(c, 138, ZONE[k][0], 324, ZONE[k][1], { fill: tint(FCOL[k], 0.3), stroke: FCOL[k], sw: 3, r: 8 })); });
  const R = t.receipt;
  s += say(c, 300, 342, R.merchant, { size: 28, font: 'mono', fill: INK, anchor: 'middle', weight: 600 });
  s += seg(c, 200, 372, 400, 372, FADE, 5) + seg(c, 230, 388, 370, 388, FADE, 5);
  s += say(c, 152, 440, R.date, { size: 28, font: 'mono', fill: INK });
  for (let j = 0; j < 3; j += 1) s += seg(c, 152, 482 + j * 28, 330 - j * 34, 482 + j * 28, INK2, 5) + seg(c, 400, 482 + j * 28, 448, 482 + j * 28, INK2, 5);
  s += seg(c, 152, 562, 448, 562, INK2, 2, ' stroke-dasharray="6 6"');
  s += say(c, 152, 613, R.total, { size: 30, font: 'mono', fill: INK, weight: 600 }) + say(c, 448, 613, R.amount, { size: 30, font: 'mono', fill: INK, anchor: 'end', weight: 600 });
  s += say(c, 152, 671, R.pay, { size: 28, font: 'mono', fill: INK });
  for (let b = 0; b < 21; b += 1) s += rect(c, 166 + b * 13, 706, b % 3 === 0 ? 7 : 4, 48, { fill: INK, stroke: 'none' });
  [[118, 278, 1, 1], [482, 278, -1, 1], [118, 802, 1, -1], [482, 802, -1, -1]].forEach(([x, y, dx, dy]) => { s += seg(c, x, y, x + 28 * dx, y, MINT, 4) + seg(c, x, y, x, y + 28 * dy, MINT, 4); });
  s += `<g class="${P}-mv" style="animation:${P}-scan 4.2s ease-in-out infinite">${seg(c, 130, 296, 470, 296, MINT, 3, ' opacity=".75"')}</g>`;
  // the two fields that are proposed, not read: a chip each, under the receipt
  Object.entries(CHIP).forEach(([k, j]) => {
    const y = 812 + j * 52;
    s += on(k, rect(c, 96, y, 408, 44, { fill: tint(FCOL[k], 0.16), stroke: FCOL[k], sw: 2, r: 22 }) + put(c, 118, y + 31, t.chips[j], 376, 28, 1, 0, { fill: C.fg }));
    s += off(k, rect(c, 96, y, 408, 44, { fill: 'none', stroke: GHOST, sw: 2, r: 22, dash: '8 7' }) + put(c, 118, y + 31, t.chipsOff[j], 376, 28, 1, 0, { fill: GHOST }));
  });
  // the form on the phone
  s += rect(c, 600, 214, 520, 706, { fill: PANEL, stroke: EDGE, sw: 3, r: 40 }) + put(c, 632, 262, t.form, 440, 28, 1, 0, { fill: MIST, weight: 500 });
  s += seg(c, 820, 896, 900, 896, EDGE, 6);
  FIELDS.forEach((k, i) => {
    const y = ROW_Y + i * ROW_P; const col = FCOL[k]; const [label, value, badge] = t.fields[i];
    s += on(k, link(c, P, PATH[k], col, 1.4 + (i % 3) * 0.3)
      + rect(c, 624, y, 472, ROW_H, { fill: tint(col, 0.1), stroke: col, sw: 2, r: 14 })
      + say(c, 644, y + 34, label, { size: 28, fill: col }) + say(c, 1076, y + 34, badge, { size: 28, fill: C.fg70, anchor: 'end' })
      + put(c, 644, y + 72, value, 430, 30, 1, 0, { fill: C.fg, weight: 500 }));
    s += off(k, rect(c, 624, y, 472, ROW_H, { fill: 'none', stroke: GHOST, sw: 2, r: 14, dash: '8 8' })
      + say(c, 644, y + 34, label, { size: 28, fill: GHOST }) + put(c, 644, y + 72, t.byHand, 430, 28, 1, 0, { fill: CORAL }));
  });
  // six keys: one per field, filled by the phone or left to type
  const KY = 950;
  FIELDS.forEach((k, i) => {
    const x = 80 + i * 66; const col = FCOL[k];
    s += on(k, rect(c, x, KY, 54, 54, { fill: tint(col, 0.25), stroke: col, sw: 3, r: 12 }) + tick(c, x + 27, KY + 27, col));
    s += off(k, `<g class="${P}-mv" style="animation:${P}-beat ${(2.2 + (i % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${rect(c, x, KY, 54, 54, { fill: 'none', stroke: CORAL, sw: 3, r: 12, dash: '6 5' })}${seg(c, x + 16, KY + 36, x + 38, KY + 36, CORAL, 4)}</g>`);
  });
  for (let n = 0; n <= FIELDS.length; n += 1) {
    const k = FIELDS.length - n;
    s += `<g class="${P}-f ${P}-hid ${P}-n${n}" data-fields-filled-by-the-phone="${n}" data-fields-to-type-by-hand="${k}" opacity="${readCount(st0) === n ? 1 : 0}">${put(c, 500, KY + 20, t.readLine(n), 620, 28, 1, 0, { fill: n ? MINT : MIST })}${put(c, 500, KY + 58, t.handLine(k), 620, 28, 1, 0, { fill: k ? CORAL : MINT })}</g>`;
  }
  s += foot(c, t, 1076);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. three expenses, three routes ───────────────────────────────────────
export const CASES = ['conforme', 'plafond', 'sansrecu'];
const K_DEF = 'conforme';
const KCOL = { conforme: MINT, plafond: AMBER, sansrecu: CORAL };
// what each of the four desks is for each expense: done, a stop, or not reached yet
export const STATE = { conforme: ['done', 'done', 'done', 'done'], plafond: ['done', 'stop', 'wait', 'wait'], sansrecu: ['stop', 'wait', 'wait', 'wait'] };
export const stopAt = (m) => STATE[m].indexOf('stop');
// constructed: amount against the ceiling the company set (1 = at the ceiling)
export const RATIO = { conforme: 1850 / 2000, plafond: 2600 / 2000, sansrecu: 900 / 1500 };
const oct = (c, x, y, R, col) => {
  const X = c.X(x);
  const p = Array.from({ length: 8 }, (_, k) => { const a = Math.PI / 8 + (k * Math.PI) / 4; return `${r1(X + R * Math.cos(a))} ${r1(y + R * Math.sin(a))}`; });
  return `<path d="M ${p.join(' L ')} Z" fill="${col}"/><rect x="${r1(X - 12)}" y="${y - 4}" width="24" height="8" rx="2" fill="${DEEP}"/>`;
};
const token = (c, x, y) => rect(c, x - 14, y - 19, 28, 38, { fill: PAPER, stroke: 'none', r: 3 }) + seg(c, x - 7, y - 8, x + 7, y - 8, INK2, 3) + seg(c, x - 7, y, x + 3, y, INK2, 3) + seg(c, x - 7, y + 8, x + 7, y + 8, INK, 4);

export function parcours(t, rtl, m0 = K_DEF) {
  const c = ctx(rtl); const P = 'nfp'; const css = []; const H = 1300;
  const SY = 214; const SP = 196; const SH = 176; const RX = 506; const mid = (i) => SY + i * SP + SH / 2;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-beat{0%,100%{opacity:.4}50%{opacity:1}}@keyframes ${P}-ride{0%,8%{transform:translateY(-${3 * SP}px)}70%,100%{transform:translateY(0)}}`);
  CASES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  CASES.forEach((m, k) => { s += when([m], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: KCOL[m] }), ` data-expense="${m}" data-amount-against-the-ceiling="${RATIO[m].toFixed(2)}" data-stops-at="${stopAt(m) < 0 ? 'nowhere' : ['employee', 'manager', 'finance', 'payback'][stopAt(m)]}"`); });
  // the employee's phone
  s += rect(c, 80, SY, 360, 764, { fill: PANEL, stroke: EDGE, sw: 3, r: 40 }) + put(c, 104, 262, t.phoneTitle, 312, 28, 1, 0, { fill: MIST });
  s += put(c, 104, 742 + 26, t.statusLabel, 312, 28, 1, 0, { fill: MIST });
  s += rect(c, 104, 448, 312, 20, { fill: EDGE, stroke: 'none', r: 10 });
  CASES.forEach((m, k) => {
    const col = KCOL[m]; const over = RATIO[m] > 1; const w = Math.round(312 * Math.min(1, 0.7 * RATIO[m]));
    let g = put(c, 104, 312, t.cat[k], 312, 30, 1, 0, { fill: C.fg, weight: 500 }) + say(c, 104, 386, t.amount[k], { size: 60, font: 'serif', fill: C.fg });
    g += put(c, 104, 432, t.cap[k], 312, 28, 1, 0, { fill: C.fg70 });
    g += rect(c, 104, 448, w, 20, { fill: over ? AMBER : MINT, stroke: 'none', r: 10 });
    g += put(c, 104, 512, t.gauge[k], 312, 28, 1, 0, { fill: over ? AMBER : MINT });
    // the receipt, or its absence
    if (m === 'sansrecu') {
      g += rect(c, 104, 540, 312, 176, { fill: tint(CORAL, 0.07), stroke: CORAL, sw: 2, r: 14, dash: '10 8' });
      g += `<g class="${P}-mv" style="animation:${P}-beat 2.2s ease-in-out infinite">${rect(c, 124, 558, 92, 140, { fill: 'none', stroke: CORAL, sw: 3, r: 6, dash: '7 6' })}${say(c, 170, 648, '?', { size: 60, font: 'serif', fill: CORAL, anchor: 'middle' })}</g>`;
      g += put(c, 236, 618, t.thumb[k], 176, 28, 2, 36, { fill: CORAL, weight: 500 });
    } else {
      g += rect(c, 104, 540, 312, 176, { fill: DEEP, stroke: EDGE, sw: 2, r: 14 }) + slip(c, 124, 556, 92, 146, PAPER, 6);
      g += seg(c, 136, 578, 204, 578, INK, 5) + seg(c, 136, 600, 186, 600, INK2, 4) + seg(c, 136, 620, 196, 620, INK2, 4) + seg(c, 136, 658, 204, 658, INK, 6);
      g += put(c, 236, 618, t.thumb[k], 176, 28, 2, 36, { fill: C.fg });
    }
    // the status the employee sees
    g += rect(c, 104, 786, 312, 150, { fill: tint(col, 0.12), stroke: col, sw: 3, r: 18 }) + put(c, 126, 838, t.status[k], 272, 30, 3, 40, { fill: C.fg, weight: 500 });
    s += when([m], g);
  });
  s += seg(c, 327, 440, 327, 476, C.fg, 4);
  // the rail and its four desks
  for (let i = 0; i < 3; i += 1) {
    const done = CASES.filter((m) => STATE[m][i + 1] !== 'wait'); const idle = CASES.filter((m) => STATE[m][i + 1] === 'wait');
    s += when(idle, seg(c, RX, mid(i), RX, mid(i + 1), GHOST, 4, ' stroke-dasharray="4 12"'));
    done.forEach((m) => { s += when([m], link(c, P, [[RX, mid(i)], [RX, mid(i + 1)]], STATE[m][i + 1] === 'stop' ? KCOL[m] : MINT, 1.3)); });
  }
  t.stations.forEach((name, i) => {
    const y = SY + i * SP;
    const by = { done: CASES.filter((m) => STATE[m][i] === 'done'), stop: CASES.filter((m) => STATE[m][i] === 'stop'), wait: CASES.filter((m) => STATE[m][i] === 'wait') };
    s += when(by.wait, rect(c, 560, y, 560, SH, { fill: 'none', stroke: EDGE, sw: 2, r: 16, dash: '9 8' }) + circle(c, RX, mid(i), 18, { fill: DEEP, stroke: GHOST, sw: 3 })
      + put(c, 584, y + 48, name, 512, 30, 1, 0, { fill: GHOST, weight: 500 }) + put(c, 584, y + 94, t.wait, 512, 28, 2, 36, { fill: GHOST }), ` data-desk="${i + 1}" data-state="not-reached"`);
    by.done.forEach((m) => {
      s += when([m], rect(c, 560, y, 560, SH, { fill: PANEL, stroke: MINT, sw: 2, r: 16 }) + rect(c, 560, y, 12, SH, { fill: MINT, stroke: 'none', r: 6 }) + circle(c, RX, mid(i), 18, { fill: MINT }) + tick(c, RX, mid(i), DEEP, 4)
        + put(c, 584, y + 48, name, 512, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, 584, y + 94, t.steps[m][i], 548, 28, 3, 36, { fill: C.fg70 }), ` data-desk="${i + 1}" data-state="done" data-expense="${m}"`);
    });
    by.stop.forEach((m) => {
      const col = KCOL[m];
      s += when([m], rect(c, 560, y, 560, SH, { fill: tint(col, 0.09), stroke: col, sw: 4, r: 16 }) + `<g class="${P}-mv" style="animation:${P}-beat 2.4s ease-in-out infinite">${rect(c, 553, y - 7, 574, SH + 14, { fill: 'none', stroke: col, sw: 2, r: 22 })}</g>` + oct(c, RX, mid(i), 27, col)
        + put(c, 584, y + 48, name, 512, 30, 1, 0, { fill: col, weight: 500 }) + put(c, 584, y + 94, t.steps[m][i], 548, 28, 3, 36, { fill: C.fg }), ` data-desk="${i + 1}" data-state="stop" data-expense="${m}"`);
    });
  });
  // the paper token: it rides the rail to payback, or rests where the expense stops
  s += when(['conforme'], `<g class="${P}-mv" style="animation:${P}-ride 6s ease-in-out infinite">${token(c, 468, mid(3))}</g>`);
  s += when(['plafond'], `<g class="${P}-mv" style="animation:${P}-beat 1.8s ease-in-out infinite">${token(c, 468, mid(1))}</g>`);
  s += when(['sansrecu'], `<g class="${P}-mv" style="animation:${P}-beat 1.8s ease-in-out infinite">${token(c, 468, mid(0))}</g>`);
  // what unblocks it
  const UY = 1004;
  s += rect(c, 80, UY, 1040, 146, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  CASES.forEach((m, k) => { s += when([m], rect(c, 80, UY, 12, 146, { fill: KCOL[m], stroke: 'none', r: 6 }) + put(c, 112, UY + 46, t.unblockLabel[k], 980, 28, 1, 0, { fill: KCOL[m], weight: 500 }) + put(c, 112, UY + 90, t.unblock[k], 980, 28, 2, 38, { fill: C.fg })); });
  s += foot(c, t, UY + 146 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the month-end pile ─────────────────────────────────────────────────
export const V_MIN = 5;
export const V_MAX = 30;
export const V_STEP = 5;
const V_DEF = 15;
export const SIZES = Array.from({ length: (V_MAX - V_MIN) / V_STEP + 1 }, (_, q) => V_MIN + q * V_STEP);
export const PER = 8; // constructed: receipts brought back by one travelling employee in a month
export const EYE = 10; // constructed: up to this many employees, a receipt submitted twice is still seen by eye
// r receipts in the month; one sheet per employee; each line typed by the employee, then retyped by the accountant
export const tally = (v) => ({ r: v * PER, sheets: v, typed: v * PER * 2, slips: (v * PER) / 10, eye: v <= EYE });
const JIT = [0, 10, -8, 14, -12, 6, -4, 12, -14, 4, 8, -10, 2, -6, 14, -2, 10, -12, 6, -8, 12, 0, -10, 8];

export function pile(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'nfs'; const H = 1188;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.15}}@keyframes ${P}-sway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = tally(v); s += at([v], put(c, 80, 178, t.lead(v, k), 1040, 28, 1, 0, { fill: C.fg }), ` data-employees-who-travel="${v}" data-receipts-in-the-month="${k.r}" data-expense-sheets-to-sign="${k.sheets}" data-entries-typed-by-hand="${k.typed}" data-a-receipt-submitted-twice-is-seen-by-eye="${k.eye ? 1 : 0}"`); });
  // the pile, on its spike
  SIZES.forEach((v) => { s += at([v], say(c, 80, 284, fig(c, tally(v).r), { size: 64, font: 'serif', fill: AMBER })); });
  s += put(c, 212, 250, t.rLabel[0], 250, 28, 1, 0, { fill: AMBER }) + put(c, 212, 286, t.rLabel[1], 250, 28, 1, 0, { fill: C.fg70 });
  const BY = 760;
  s += seg(c, 250, 322, 250, BY, GHOST, 3) + circle(c, 250, 322, 5, { fill: GHOST }) + rect(c, 196, BY, 108, 12, { fill: EDGE, stroke: 'none', r: 6 }) + seg(c, 80, BY + 12, 420, BY + 12, EDGE, 4);
  let stack = '';
  for (let i = 0; i < 24; i += 1) {
    const y = BY - 17 * (i + 1); const j = JIT[i]; const faded = i % 4 === 1;
    stack += at(SIZES.filter((v) => tally(v).slips > i), rect(c, 135 + j, y, 230, 14, { fill: i % 3 === 2 ? PAPER2 : PAPER, stroke: 'none', r: 2 }) + seg(c, 150 + j, y + 7, 150 + j + 50 + ((i * 37) % 90), y + 7, faded ? FADE : INK2, 3) + seg(c, 320 + j, y + 7, 350 + j, y + 7, faded ? FADE : INK, 3), ` data-slip="${i + 1}" data-receipts="${(i + 1) * 10}"${faded ? ' data-thermal-paper="faded"' : ''}`);
  }
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:bottom center;animation:${P}-sway 5s ease-in-out infinite">${stack}</g>`;
  s += seg(c, 432, 560, 458, 560, MIST, 4) + poly(c, [[454, 549], [470, 560], [454, 571]], { fill: MIST });
  // one expense sheet per employee, waiting to be signed
  SIZES.forEach((v) => { s += at([v], say(c, 494, 284, fig(c, v), { size: 64, font: 'serif', fill: SKY })); });
  s += put(c, 600, 250, t.vLabel[0], 500, 28, 1, 0, { fill: SKY }) + put(c, 600, 286, t.vLabel[1], 500, 28, 1, 0, { fill: C.fg70 });
  for (let i = 0; i < V_MAX; i += 1) {
    const x = 494 + (i % 10) * 62; const y = 316 + Math.floor(i / 10) * 74;
    s += at(SIZES.filter((v) => v > i), rect(c, x, y, 46, 60, { fill: PAPER, stroke: 'none', r: 4 }) + seg(c, x + 8, y + 14, x + 38, y + 14, INK, 3) + seg(c, x + 8, y + 26, x + 32, y + 26, INK2, 3) + seg(c, x + 8, y + 36, x + 36, y + 36, INK2, 3) + seg(c, x + 22, y + 50, x + 38, y + 50, SKY, 3), ` data-expense-sheet="${i + 1}"`);
  }
  // the accountant's screen: one cell per sheet retyped
  s += rect(c, 480, 556, 640, 204, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  for (let i = 0; i < V_MAX; i += 1) {
    const x = 504 + (i % 6) * 52; const y = 578 + Math.floor(i / 6) * 33;
    s += rect(c, x, y, 48, 29, { fill: 'none', stroke: EDGE, sw: 2, r: 3 });
    s += at(SIZES.filter((v) => v > i), rect(c, x, y, 48, 29, { fill: tint(CORAL, 0.3), stroke: CORAL, sw: 2, r: 3 }) + seg(c, x + 8, y + 15, x + 34, y + 15, C.fg, 3));
    if (SIZES.includes(i)) s += at([i], `<g class="${P}-mv" style="animation:${P}-blink 1.1s steps(1) infinite">${rect(c, x, y, 48, 29, { fill: 'none', stroke: C.fg, sw: 3, r: 3 })}</g>`);
  }
  SIZES.forEach((v) => { s += at([v], say(c, 840, 660, fig(c, tally(v).typed), { size: 60, font: 'serif', fill: CORAL })); });
  s += put(c, 840, 706, t.hLabel, 262, 28, 2, 36, { fill: C.fg70 });
  // what the month-end spreadsheet still holds
  const TY = 800;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: MINT, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.sheetLabel, 980, 28, 1, 0, { fill: MINT, weight: 500 });
  SIZES.forEach((v, q) => { const k = tally(v); s += at([v], put(c, 112, TY + 104, t.sheet[q](k), 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(SIZES.filter((v) => tally(v).eye), put(c, 112, TY + 204, t.dup(true), 980, 28, 1, 0, { fill: MINT }));
  s += at(SIZES.filter((v) => !tally(v).eye), put(c, 112, TY + 204, t.dup(false), 980, 28, 1, 0, { fill: CORAL }));
  s += foot(c, t, TY + 236 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function recuControls(locale) {
  const t = words(locale).recu;
  return { type: 'toggles', label: t.label, options: FIELDS.map((value, i) => ({ value, label: t.options[i], on: F_ON.includes(value) })),
    readout: (st) => {
      const on = FIELDS.filter((k) => st[k]); const off = FIELDS.filter((k) => !st[k]);
      return on.length ? t.say(on.map((k) => t.names[k]), off.map((k) => t.plain[k]), on.length, off.length) : t.none;
    } };
}
export function parcoursControls(locale) {
  const t = words(locale).parcours;
  return { type: 'choice', label: t.label, default: K_DEF, options: CASES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[CASES.indexOf(m)] };
}
export function pileControls(locale) {
  const t = words(locale).pile; const d = drawn(locale).pile;
  return { type: 'range', label: t.label, min: V_MIN, max: V_MAX, step: V_STEP, default: V_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = tally(v); return t.say(v, k, d.sheet[SIZES.indexOf(v)](k), d.dup(k.eye)); } };
}
