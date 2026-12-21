// Bespoke animated figures for the 2027 post "Logiciel gestion locative en Algérie" (what rental management software
// does and how it is built). A schedule that answers "paid until when?", the calendar of one rent, and the sheet an
// agency sends to an owner every month.
//  coverArt():    the cover; three rented units over twelve months and a line for today: one up to date, one paid in
//                 advance, one late.
//  echeancier():  reader-driven range (data-v, 4 to 24, step 4): the number of units under management. Each row is a
//                 unit over twelve months; its bar runs to the last month paid = UNITS[i]. Against the line for today
//                 (the 10th of month NOW) a unit is up to date, paid in advance, late, or without a tenant = statusOf(i).
//  loyer():       reader-driven choice (data-choice): one rent out of three cases (paid on time, paid six months in
//                 advance, late) along five dated leaves = DAYS. A leaf is acted on or skipped = ACTIVE; a strip of twelve
//                 months shows what the payment covers = COVERED and where the next due date lands = NEXT_DUE.
//  releve():      reader-driven toggles (data-t-*): the lines of an owner's monthly statement. The sheet fills in, the
//                 balance = balance(state) is drawn for each of the eight combinations of the three lines that carry an
//                 amount = AMOUNT, and a column shows where the collected units go.
// Every number is a constructed example; amounts are units with no currency. Coordinates are logical and mirrored for
// Arabic; glyphs are drawn around the mirrored point, never flipped. Animation is CSS only. A state only switches when
// the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it.
// No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './locative-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#13201B';
const EDGE = '#3B5549';
const MIST = '#B5C8BD';
const PAID = '#6FE3A1';
const AHEAD = '#7DC3FF';
const DUE = '#FFD166';
const LATE = '#FF8370';
const VOID = '#93A099';
const PAPER = '#F4EFE1';
const FOLD = '#D9D0B8';
const INK = '#1C2520';
const INK2 = '#566059';
const PLUS = '#1B7443';
const MINUS = '#B0362A';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const neg = (n) => String(n).replace('-', '−');
const signed = (n) => (n > 0 ? `+${n}` : neg(n));
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const poly = (c, pts, o = {}) => `<path d="${pts.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"/>`;
const tick = (X, y, k, col, w) => `<path d="M ${r1(X - 10 * k)} ${r1(y + k)} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// a paperclip, drawn around a point that is already mirrored
const clip = (X, y, col) => `<path d="M ${r1(X - 6)} ${r1(y - 8)} L ${r1(X - 6)} ${r1(y + 8)} A 6 6 0 0 0 ${r1(X + 6)} ${r1(y + 8)} L ${r1(X + 6)} ${r1(y - 12)} A 4 4 0 0 0 ${r1(X - 2)} ${r1(y - 12)} L ${r1(X - 2)} ${r1(y + 6)}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__lcOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__lcOver) globalThis.__lcOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: AHEAD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── the portfolio: until which month each unit is paid ────────────────────
// constructed: today is the 10th of month NOW, and a rent is due on the first day of its month. A number is the last
// month paid; { empty: m } is a unit whose tenant left at the end of month m - 1.
export const NOW = 7;
export const UNITS = [7, 12, 7, 5, 7, 9, 7, { empty: 5 }, 7, 6, 7, 7, 10, 7, 4, 7, 7, 12, 6, 7, { empty: 6 }, 7, 7, 9];
export const statusOf = (i) => { const u = UNITS[i]; if (typeof u === 'object') return 'empty'; return u > NOW ? 'ahead' : u < NOW ? 'late' : 'ok'; };
export const counts = (v) => { const n = { ok: 0, ahead: 0, late: 0, empty: 0 }; for (let i = 0; i < v; i += 1) n[statusOf(i)] += 1; return n; };
export const duesPerYear = (v) => v * 12;
export const lateMonths = (v) => UNITS.slice(0, v).reduce((s, u, i) => s + (statusOf(i) === 'late' ? NOW - u : 0), 0);
export const emptyMonths = (v) => UNITS.slice(0, v).reduce((s, u, i) => s + (statusOf(i) === 'empty' ? NOW - u.empty + 1 : 0), 0);
const UCOL = { ok: PAID, ahead: AHEAD, late: LATE, empty: VOID };
const UNAME = { ok: 'up-to-date', ahead: 'paid-in-advance', late: 'late', empty: 'no-tenant' };
// one unit as a bar over twelve months; bx = left edge of month 1, mw = width of a month
const strip = (c, P, i, bx, mw, y, h) => {
  const u = UNITS[i]; const st = statusOf(i);
  const span = (a, b, o) => (b < a ? '' : rect(c, bx + (a - 1) * mw + 2, y, (b - a + 1) * mw - 4, h, { r: h / 2, ...o }));
  const paidTo = st === 'empty' ? u.empty - 1 : Math.min(u, NOW);
  let g = span(1, paidTo, { fill: 'rgba(111,227,161,.3)', stroke: PAID, sw: 2 });
  if (st === 'ahead') g += `<g class="${P}-mv" style="animation:${P}-flow 1.6s linear infinite">${span(NOW + 1, u, { fill: 'rgba(125,195,255,.2)', stroke: AHEAD, sw: 3, dash: '10 8' })}</g>`;
  if (st === 'late') g += `<g class="${P}-mv" style="animation:${P}-blink ${u <= NOW - 2 ? '1.4' : '2.6'}s ease-in-out ${((i % 5) * 0.3).toFixed(1)}s infinite">${span(u + 1, NOW, { fill: LATE, stroke: LATE, sw: 2 })}</g>`;
  if (st === 'empty') g += span(u.empty, NOW, { fill: 'none', stroke: VOID, sw: 2, dash: '4 7' });
  const data = st === 'empty' ? ` data-empty-since-month="${u.empty}"` : ` data-paid-until-month="${u}"`;
  return `<g data-unit="${i + 1}" data-status="${UNAME[st]}"${data}>${g}</g>`;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'lcv'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: AHEAD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  s += say(c, 1120, 394, t.here, { size: 30, fill: PAID, anchor: 'end' });
  // three units over twelve months: up to date, paid in advance, late
  const BX = 250; const MW = 52; const PICK = [0, 1, 3]; const TX = BX + (NOW - 1) * MW + MW / 3;
  for (let m = 1; m < 12; m += 1) s += seg(c, BX + m * MW, 438, BX + m * MW, 616, 'rgba(255,255,255,.07)', 2);
  PICK.forEach((u, k) => {
    const y = 452 + k * 58;
    s += say(c, 80, y + 24, t.units[k], { size: 28, fill: C.fg, weight: 500 });
    s += rect(c, BX, y, 12 * MW, 26, { fill: 'none', stroke: 'rgba(255,255,255,.1)', sw: 2, r: 13 }) + strip(c, P, u, BX, MW, y, 26);
    s += say(c, 1120, y + 24, t.states[k], { size: 28, fill: UCOL[statusOf(u)], anchor: 'end' });
  });
  s += seg(c, TX, 436, TX, 626, DUE, 3) + say(c, TX, 424, t.today, { size: 28, fill: DUE, anchor: 'middle' });
  return s + `<style>@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-flow{to{stroke-dashoffset:${rtl ? 18 : -18}}}${calm(P)}</style></svg>`;
}

// ── 1. the schedule: each rent is paid until when ─────────────────────────
export const U_MIN = 4;
export const U_MAX = 24;
export const U_STEP = 4;
const U_DEF = 12;
export const SIZES = Array.from({ length: (U_MAX - U_MIN) / U_STEP + 1 }, (_, q) => U_MIN + q * U_STEP);

export function echeancier(t, rtl, v0 = U_DEF) {
  const c = ctx(rtl); const P = 'lce'; const H = 1650;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-flow{to{stroke-dashoffset:${rtl ? 18 : -18}}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.7)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const BX = 176; const MW = 78; const Y0 = 280; const RH = 40; const TX = BX + (NOW - 1) * MW + MW / 3;
  let s = top(c, t, H);
  SIZES.forEach((v) => { const n = counts(v); s += at([v], put(c, 80, 178, t.lead(v, n), 1040, 28, 1, 0, { fill: C.fg }), ` data-units="${v}" data-up-to-date="${n.ok}" data-paid-in-advance="${n.ahead}" data-late="${n.late}" data-no-tenant="${n.empty}" data-due-dates-per-year="${duesPerYear(v)}" data-months-of-rent-late="${lateMonths(v)}" data-months-without-tenant="${emptyMonths(v)}"`); });
  // twelve months, and one empty line per possible unit
  for (let m = 1; m <= 12; m += 1) s += say(c, BX + (m - 0.5) * MW, 258, fig(c, m), { size: 28, font: 'mono', fill: m === NOW ? DUE : MIST, anchor: 'middle' });
  for (let m = 1; m < 12; m += 1) s += seg(c, BX + m * MW, Y0, BX + m * MW, Y0 + U_MAX * RH, 'rgba(255,255,255,.06)', 2);
  for (let i = 0; i < U_MAX; i += 1) {
    s += say(c, 80, Y0 + i * RH + 30, fig(c, String(i + 1).padStart(2, '0')), { size: 28, font: 'mono', fill: 'rgba(255,255,255,.2)' });
    s += rect(c, BX, Y0 + i * RH + 9, 12 * MW, 22, { fill: 'none', stroke: 'rgba(255,255,255,.08)', sw: 2, r: 11 });
  }
  // four more units at each step
  for (let b = 0; b < U_MAX / U_STEP; b += 1) {
    let inner = '';
    for (let i = b * U_STEP; i < (b + 1) * U_STEP; i += 1) inner += say(c, 80, Y0 + i * RH + 30, fig(c, String(i + 1).padStart(2, '0')), { size: 28, font: 'mono', fill: UCOL[statusOf(i)] }) + strip(c, P, i, BX, MW, Y0 + i * RH + 9, 22);
    s += at(SIZES.filter((v) => v >= (b + 1) * U_STEP), inner);
  }
  // today
  s += say(c, TX, 218, t.today, { size: 28, fill: DUE, anchor: 'middle' });
  SIZES.forEach((v) => { s += at([v], seg(c, TX, 268, TX, Y0 + v * RH + 8, DUE, 3)); });
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2s ease-in-out infinite">${circle(c, TX, 270, 6, { fill: DUE })}</g>`;
  // four counts
  const KY = Y0 + U_MAX * RH + 44; const KX = [80, 340, 600, 860];
  ['ok', 'ahead', 'late', 'empty'].forEach((k, q) => {
    s += rect(c, KX[q], KY, 30, 30, { fill: k === 'late' ? LATE : k === 'empty' ? 'none' : tint(UCOL[k], 0.27), stroke: UCOL[k], sw: 2, r: 15, dash: k === 'empty' ? '4 6' : k === 'ahead' ? '8 6' : '' }) + put(c, KX[q], KY + 84, t.kinds[q], 250, 28, 1, 0, { fill: UCOL[k] });
    const by = new Map();
    SIZES.forEach((v) => { const n = counts(v)[k]; by.set(n, [...(by.get(n) || []), v]); });
    by.forEach((vs, n) => { s += at(vs, say(c, KX[q] + 46, KY + 36, fig(c, n), { size: 68, font: 'serif', fill: UCOL[k] })); });
  });
  SIZES.forEach((v) => { s += at([v], put(c, 80, KY + 142, t.dues(duesPerYear(v)), 1040, 28, 1, 0, { fill: MIST }) + put(c, 80, KY + 188, t.sums(lateMonths(v), emptyMonths(v)), 1040, 28, 1, 0, { fill: MIST })); });
  s += seg(c, 80, KY + 216, 1120, KY + 216, 'rgba(255,255,255,.1)', 2);
  s += foot(c, t, KY + 272);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one rent, five dated leaves ────────────────────────────────────────
export const CASES = ['atemps', 'avance', 'retard'];
const CASE_DEF = 'retard';
// constructed: days counted from the due date, and which leaves are acted on in each case
export const DAYS = [-5, 0, 3, 10, 20];
export const ACTIVE = { atemps: [1, 1, 0, 0, 0], avance: [1, 1, 0, 0, 0], retard: [1, 1, 1, 1, 1] };
// constructed: the rent of month DUE_MONTH; how many months the payment covers; the month of the next due date
export const DUE_MONTH = 4;
export const COVERED = { atemps: 1, avance: 6, retard: 0 };
export const NEXT_DUE = { atemps: 5, avance: 10, retard: 4 };
const KCOL = { atemps: PAID, avance: AHEAD, retard: LATE };

export function loyer(t, rtl, m0 = CASE_DEF) {
  const c = ctx(rtl); const P = 'lcl'; const css = []; const H = 1510;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-halo{0%,100%{opacity:0}10%,30%{opacity:1}45%{opacity:0}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`);
  CASES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (m, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-m-${m}"${extra} opacity="${m === m0 ? 1 : 0}">${inner}</g>`;
  CASES.forEach((m, i) => { s += when(m, put(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: KCOL[m] }), ` data-case="${m}" data-months-covered="${COVERED[m]}" data-next-due-month="${NEXT_DUE[m]}" data-handed-to-manager="${m === 'retard'}"`); });
  // twelve months: what is already paid, what this payment covers, where the next due date lands
  const CX = (k) => 80 + (k - 1) * 87;
  for (let k = 1; k <= 12; k += 1) s += rect(c, CX(k), 206, 79, 50, k < DUE_MONTH ? { fill: 'rgba(111,227,161,.14)', stroke: 'rgba(111,227,161,.5)', sw: 2, r: 10 } : { fill: 'none', stroke: EDGE, sw: 2, r: 10 });
  CASES.forEach((m) => {
    let inner = '';
    for (let k = DUE_MONTH; k < DUE_MONTH + COVERED[m]; k += 1) inner += rect(c, CX(k), 206, 79, 50, { fill: tint(KCOL[m], 0.33), stroke: KCOL[m], sw: 3, r: 10 });
    if (m === 'retard') inner += `<g class="${P}-mv" style="animation:${P}-blink 1.6s ease-in-out infinite">${rect(c, CX(DUE_MONTH), 206, 79, 50, { fill: LATE, stroke: LATE, sw: 3, r: 10 })}</g>`;
    else inner += rect(c, CX(NEXT_DUE[m]), 206, 79, 50, { fill: 'none', stroke: DUE, sw: 3, r: 10, dash: '8 7' });
    s += when(m, inner);
  });
  for (let k = 1; k <= 12; k += 1) s += say(c, CX(k) + 39.5, 241, fig(c, k), { size: 28, font: 'mono', fill: C.fg, anchor: 'middle' });
  CASES.forEach((m, i) => { s += when(m, put(c, 80, 302, t.strip[i], 1040, 28, 1, 0, { fill: C.fg70 })); });
  // five leaves of a calendar, top to bottom
  const RX = 140; const LY = (j) => 420 + j * 168;
  for (let j = 0; j < DAYS.length - 1; j += 1) s += seg(c, RX, LY(j) + 46, RX, LY(j + 1) - 46, EDGE, 4);
  CASES.forEach((m) => {
    let inner = '';
    for (let j = 0; j < DAYS.length - 1; j += 1) if (ACTIVE[m][j + 1]) inner += seg(c, RX, LY(j) + 46, RX, LY(j + 1) - 46, KCOL[m], 5, ` stroke-dasharray="10 12" class="${P}-mv" style="animation:${P}-run 1.4s linear infinite"`);
    s += when(m, inner);
  });
  DAYS.forEach((d, j) => {
    const y = LY(j);
    s += rect(c, 80, y - 46, 120, 92, { fill: PANEL, stroke: EDGE, sw: 3, r: 14 }) + rect(c, 80, y - 46, 120, 20, { fill: EDGE, stroke: 'none', r: 10 });
    s += `<g data-day-offset="${d}">${say(c, RX, y + 30, fig(c, d === 0 ? '0' : signed(d)), { size: 40, font: 'serif', fill: C.fg, anchor: 'middle' })}</g>`;
    CASES.forEach((m, i) => {
      const on = !!ACTIVE[m][j]; const col = KCOL[m]; const [head, body] = t.steps[i][j];
      let inner = '';
      if (on) {
        inner += rect(c, 80, y - 46, 120, 20, { fill: col, stroke: 'none', r: 10 });
        inner += `<g class="${P}-mv" style="animation:${P}-halo 6s linear ${(j * 1.1).toFixed(1)}s infinite">${rect(c, 72, y - 54, 136, 108, { fill: 'none', stroke: col, sw: 5, r: 18 })}</g>`;
        inner += rect(c, 232, y - 66, 888, 136, { fill: PANEL, stroke: col, sw: 3, r: 16 }) + rect(c, 232, y - 66, 12, 136, { fill: col, stroke: 'none', r: 6 });
        inner += put(c, 266, y - 22, head, 820, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, 266, y + 18, body, 820, 28, 2, 36, { fill: C.fg70 });
      } else {
        inner += rect(c, 232, y - 66, 888, 136, { fill: 'none', stroke: EDGE, sw: 2, r: 16, dash: '8 8' });
        inner += put(c, 266, y - 22, head, 820, 30, 1, 0, { fill: MIST }) + put(c, 266, y + 18, body, 820, 28, 2, 36, { fill: C.fg55 });
      }
      s += when(m, inner, ` data-case="${m}" data-day-offset="${d}" data-acted-on="${on}"`);
    });
  });
  // what the rental record says afterwards
  s += rect(c, 80, 1196, 1040, 170, { fill: PANEL, stroke: EDGE, sw: 2, r: 18 }) + say(c, 110, 1244, t.afterLabel, { size: 28, fill: MIST, weight: 500 });
  CASES.forEach((m, i) => { s += when(m, rect(c, 80, 1196, 12, 170, { fill: KCOL[m], stroke: 'none', r: 6 }) + put(c, 110, 1292, t.after[i], 980, 28, 2, 38, { fill: C.fg })); });
  s += foot(c, t, 1422);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the owner's statement: a sheet that fills in ───────────────────────
export const LINES = ['loyers', 'vacance', 'reparation', 'honoraires', 'versement'];
export const L_ON = ['loyers', 'honoraires', 'versement'];
// constructed, in units with no currency: the three lines that carry an amount
export const AMOUNT = { loyers: 180, reparation: -30, honoraires: -18 };
export const MONEY = Object.keys(AMOUNT);
export const balance = (st) => MONEY.reduce((sum, k) => sum + (st[k] ? AMOUNT[k] : 0), 0);
const COMBOS = [0, 1, 2, 3, 4, 5, 6, 7].map((b) => Object.fromEntries(MONEY.map((k, q) => [k, !!(b & (1 << q))])));
const comboKey = (st) => MONEY.map((k) => (st[k] ? 1 : 0)).join('');

export function releve(t, rtl, on0 = L_ON) {
  const c = ctx(rtl); const P = 'lcr'; const css = []; const H = 1250;
  const st0 = Object.fromEntries(LINES.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-run{to{stroke-dashoffset:-36}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}`);
  LINES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  COMBOS.forEach((cb) => css.push(`div${MONEY.map((k) => (cb[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg .${P}-c${comboKey(cb)}{opacity:1}`));
  css.push(`div[data-t-versement][data-t-loyers]>svg .${P}-pay{opacity:1}div[data-t-versement]:not([data-t-loyers])>svg .${P}-nopay{opacity:1}`);
  css.push(`div[data-t-loyers]>svg .${P}-col{opacity:1}div[data-t-loyers]>svg .${P}-nocol{opacity:0}`);
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-line="${k}" data-on-statement="1" opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-line="${k}" data-on-statement="0" opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  const combo = (cb, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-c${comboKey(cb)}"${extra} opacity="${comboKey(cb) === comboKey(st0) ? 1 : 0}">${inner}</g>`;
  const sway = (x, y) => `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center top;animation:${P}-sway 3s ease-in-out infinite">${clip(c.X(x), y, INK2)}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the sheet
  s += poly(c, [[80, 214], [756, 214], [800, 258], [800, 1090], [80, 1090]], { fill: PAPER }) + poly(c, [[756, 214], [800, 258], [756, 258]], { fill: FOLD });
  s += say(c, 112, 278, t.sheetHead, { size: 38, font: 'serif', fill: INK }) + say(c, 112, 320, t.sheetSub, { size: 28, fill: INK2 }) + seg(c, 112, 342, 768, 342, INK2, 2);
  const AMT = { loyers: signed(AMOUNT.loyers), vacance: t.days, reparation: signed(AMOUNT.reparation), honoraires: signed(AMOUNT.honoraires) };
  const ACOL = { loyers: PLUS, vacance: INK, reparation: MINUS, honoraires: MINUS };
  const lineOff = (i, y0) => rect(c, 104, y0 + 10, 672, 94, { fill: 'none', stroke: 'rgba(28,37,32,.32)', sw: 2, r: 12, dash: '8 8' }) + put(c, 128, y0 + 66, t.lines[i][0], 400, 28, 1, 0, { fill: 'rgba(28,37,32,.5)' }) + say(c, 752, y0 + 66, t.offLabel, { size: 28, fill: 'rgba(28,37,32,.5)', anchor: 'end' });
  LINES.slice(0, 4).forEach((k, i) => {
    const y0 = 356 + i * 118;
    s += on(k, put(c, 112, y0 + 46, t.lines[i][0], 440, 30, 1, 0, { fill: INK, weight: 500 }) + sway(124, y0 + 78) + put(c, 148, y0 + 88, t.lines[i][1], 610, 28, 1, 0, { fill: INK2 })
      + say(c, 768, y0 + 50, k === 'vacance' ? AMT[k] : fig(c, AMT[k]), { size: k === 'vacance' ? 32 : 42, font: 'serif', fill: ACOL[k], anchor: 'end' }) + seg(c, 112, y0 + 114, 768, y0 + 114, 'rgba(28,37,32,.16)', 2));
    s += off(k, lineOff(i, y0));
  });
  // the balance of the month, for each combination of the three lines that carry an amount
  s += rect(c, 80, 836, 720, 110, { fill: FOLD, stroke: 'none' }) + say(c, 112, 882, t.totalLabel, { size: 30, fill: INK, weight: 500 });
  COMBOS.forEach((cb) => {
    const b = balance(cb); const none = !MONEY.some((k) => cb[k]);
    s += combo(cb, `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2.4s ease-in-out infinite">${say(c, 768, 912, fig(c, neg(b)), { size: 56, font: 'serif', fill: b > 0 ? PLUS : b < 0 ? MINUS : INK2, anchor: 'end' })}</g>`
      + put(c, 112, 924, t.totalSub[none ? 2 : b > 0 ? 0 : 1], 470, 28, 1, 0, { fill: INK2 }), ` data-balance-units="${b}" data-rents="${cb.loyers}" data-repair="${cb.reparation}" data-agency-fee="${cb.honoraires}"`);
  });
  // the payout line
  const PY = 962;
  const payOn = (cls, proof, mark, show) => `<g class="${P}-f ${P}-hid ${cls}" data-line="versement" data-paid-out="${cls.endsWith('-pay')}" opacity="${show ? 1 : 0}">${put(c, 112, PY + 46, t.lines[4][0], 560, 30, 1, 0, { fill: INK, weight: 500 })}${sway(124, PY + 78)}${put(c, 148, PY + 88, proof, 610, 28, 1, 0, { fill: INK2 })}${mark}</g>`;
  s += payOn(`${P}-pay`, t.lines[4][1], tick(c.X(744), PY + 40, 1.5, PLUS, 6), st0.versement && st0.loyers);
  s += payOn(`${P}-nopay`, t.noPay, seg(c, 728, PY + 40, 762, PY + 40, INK2, 5), st0.versement && !st0.loyers);
  s += off('versement', lineOff(4, PY));
  // where the collected units go
  const GX = 868; const GW = 100; const GB = 930; const UP = 3; const FULL = AMOUNT.loyers * UP;
  s += `<g class="${P}-f ${P}-hid ${P}-col" opacity="${st0.loyers ? 1 : 0}">${put(c, 840, 256, t.colLabel, 280, 28, 3, 36, { fill: MIST })}</g>`;
  s += `<g class="${P}-f ${P}-sh ${P}-nocol" opacity="${st0.loyers ? 0 : 1}">${put(c, 840, 256, t.colNone, 280, 28, 3, 36, { fill: MIST })}${rect(c, GX, GB - FULL, GW, FULL, { fill: 'none', stroke: EDGE, sw: 3, r: 10, dash: '8 8' })}</g>`;
  COMBOS.filter((cb) => cb.loyers).forEach((cb) => {
    const parts = [[balance(cb), PAID], ...(cb.honoraires ? [[-AMOUNT.honoraires, DUE]] : []), ...(cb.reparation ? [[-AMOUNT.reparation, LATE]] : [])];
    let y = GB; let inner = '';
    parts.forEach(([n, col], q) => {
      const h = n * UP; y -= h;
      inner += rect(c, GX, y + 2, GW, h - 4, { fill: tint(col, 0.25), stroke: 'none', r: 8 });
      inner += `<g class="${P}-mv" style="animation:${P}-run ${(2 + q * 0.6).toFixed(1)}s linear infinite">${rect(c, GX, y + 2, GW, h - 4, { fill: 'none', stroke: col, sw: 3, r: 8, dash: '12 6' })}</g>`;
      inner += say(c, GX + GW + 22, y + h / 2 + 10, fig(c, n), { size: q ? 28 : 44, font: 'serif', fill: col });
    });
    s += combo(cb, inner);
  });
  [PAID, DUE, LATE].forEach((col, q) => { s += rect(c, 840, 968 + q * 42, 24, 24, { fill: tint(col, 0.25), stroke: col, sw: 3, r: 6 }) + put(c, 880, 990 + q * 42, t.legend[q], 240, 28, 1, 0, { fill: col }); });
  s += foot(c, t, 1158);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function echeancierControls(locale) {
  const t = words(locale).echeancier;
  return { type: 'range', label: t.label, min: U_MIN, max: U_MAX, step: U_STEP, default: U_DEF, format: (v) => t.format(v),
    readout: (v) => t.say(v, counts(v), duesPerYear(v), lateMonths(v), emptyMonths(v)) };
}
export function loyerControls(locale) {
  const t = words(locale).loyer;
  return { type: 'choice', label: t.label, default: CASE_DEF, options: CASES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[CASES.indexOf(m)] };
}
export function releveControls(locale) {
  const t = words(locale).releve;
  return { type: 'toggles', label: t.label, options: LINES.map((value, i) => ({ value, label: t.options[i], on: L_ON.includes(value) })),
    readout: (st) => (LINES.some((k) => st[k]) ? t.say(st, balance(st)) : t.none) };
}
