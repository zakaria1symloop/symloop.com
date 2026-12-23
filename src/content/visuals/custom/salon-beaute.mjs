// Bespoke animated figures for the 2027 post "Logiciel salon de beauté et institut en Algérie" (the back office of one
// salon: the agenda by employee and by cabin with its lock, the client file read by role, the ticket of one visit, a
// ten-session package, and a bridal package handled as a small project).
//  coverArt(): the cover; three employees' columns fill with the bookings of one Saturday, and the counts of the agenda.
//  agenda():   reader-driven choice (data-choice: court, couleur, essai): one Saturday from 09:00 to 15:30 in four columns
//              (three employees and one cabin), each booking followed by its buffer; the request of Cliente A is placed,
//              or refused and moved, and the lock's answer is written below. A gold line sweeps the columns checked.
//  fiche():    the client file with a "seen by" column; the file is shown in turn to the manager, to one employee and to
//              the front desk, the fields each role may not read being masked. Animated.
//  ticket():   reader-driven toggles (data-t-<line>): a paper ticket with four possible lines (two services, one product,
//              one package session), the stock movements (sale at the counter, use in the cabin) and the counts.
//  forfait():  reader-driven range (data-v, 0 to 10): a card of ten sessions, the sessions used with their date, the
//              counters and the state (in progress, renewal proposed, finished).
//  mariee():   a bridal package: four steps on a line from the booking to the wedding day, and the wedding morning by
//              employee and cabin; a gold line runs along the steps and across the morning. Animated.
// Every client, employee, cabin, service, duration, time, date and count is a constructed example. No amount of money and
// no percentage. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity
// written on it; animated overlays carry opacity 0, so the JPG shows the resting state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, hm, BUF, DAY0, DAY1, COLS, BOOK, A_OPT, A_DEF, REQ, place, PK_N, PK_DATES, PK_DEF, pkState,
  T_KEYS, T_ON, T_LINE, tCount, F_ROWS, F_SEE, M_T0, M_T1, M_PLAN,
} from './salon-beaute-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#130F17';
const DEEP = '#08060B';
const EDGE = '#3B3242';
const PINK = '#F59AC2';
const PLUM = '#B892F5';
const SKY = '#8CC8FF';
const MINT = '#7FE0C2';
const CORAL = '#FF7A6B';
const GOLD = '#F2B544';
const SAND = '#EFE4D6';
const INK = '#231B29';
const INK2 = '#6A5E70';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' || o.font === 'serif' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__sbOver (used by a check script only)
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const over = (msg) => { if (globalThis.__sbOver) globalThis.__sbOver.push(msg); };
const fit = (c, str, width, size = 28) => { const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49))); if (room(str) > per) over(`${room(str)}>${per} | ${str}`); };
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max) over(`${rows.length}>${max} lines | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 28); return say(c, x, y, str, { size: 28, ...o }); };
const mid = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 28); return say(c, x, y, str, { size: 28, anchor: 'middle', ...o }); };
const end = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 28); return say(c, x, y, str, { size: 28, anchor: 'end', ...o }); };
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const panel = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 11 * k)} ${r1(y)} L ${r1(X - 3 * k)} ${r1(y + 9 * k)} L ${r1(X + 12 * k)} ${r1(y - 9 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
// a padlock: body and shackle, centred on (x, y)
const lock = (c, x, y, col, k = 1) => rect(c, x - 13 * k, y - 4 * k, 26 * k, 22 * k, { fill: tint(col, 0.25), stroke: col, sw: 2.5, r: 4 }) + `<path d="M ${r1(c.X(x - 8 * k))} ${r1(y - 4 * k)} L ${r1(c.X(x - 8 * k))} ${r1(y - 12 * k)} A ${r1(8 * k)} ${r1(8 * k)} 0 0 ${c.rtl ? 0 : 1} ${r1(c.X(x + 8 * k))} ${r1(y - 12 * k)} L ${r1(c.X(x + 8 * k))} ${r1(y - 4 * k)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`;
const hatch = (id, col) => `<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${col}" stroke-width="3" stroke-opacity="0.55"/></pattern>`;
const CCOL = { e1: PINK, e2: SKY, e3: PLUM, c1: PLUM };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'sb0'; const H = 670; const T = 10;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:.15}${a + 4}%,90%{opacity:1}97%,100%{opacity:.15}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 172 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 302 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // a Saturday in three columns
  s += panel(c, 80, 392, 560, 250) + one(c, 104, 432, t.agendaTitle, 500, { fill: C.fg, weight: 500 });
  const K = 128 / (DAY1 - DAY0); const GY = 494;
  ['e1', 'e2', 'e3'].forEach((k, i) => {
    const x = 104 + i * 180;
    s += one(c, x, 474, t.cols[i], 160, { fill: C.fg70 }) + rect(c, x, GY, 160, 128, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 6 });
    BOOK.filter((b) => b[1].includes(k)).forEach((b, j) => {
      const y = GY + (b[2] - DAY0) * K;
      s += `<g class="${P}-mv" style="animation:${at(`${k}${j}`, 8 + i * 14 + j * 6)}">${rect(c, x + 6, y + 1, 148, b[3] * K - 2, { fill: tint(CCOL[k], 0.5), stroke: CCOL[k], sw: 1.5, r: 3 })}${rect(c, x + 6, y + b[3] * K, 148, BUF * K, { fill: tint(CCOL[k], 0.14), stroke: 'none', r: 1 })}</g>`;
    });
  });
  // the counts
  s += panel(c, 670, 392, 450, 250) + one(c, 694, 432, t.countsTitle, 400, { fill: C.fg, weight: 500 });
  t.counts.forEach(([n, l], i) => {
    const y = 498 + i * 56;
    s += say(c, 694, y, n, { size: 44, font: 'serif', fill: i === 2 ? MINT : GOLD }) + one(c, 760, y - 6, l, 340, { fill: C.fg70 });
  });
  s += `<g class="${P}-mv" style="animation:${P}-lk 2.4s ease-in-out infinite">${lock(c, 1080, 600, MINT, 1)}</g>`;
  keys.push(`@keyframes ${P}-lk{0%,100%{opacity:1}50%{opacity:.4}}`);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the agenda of one Saturday, and the lock's answer ──────────────────
export function agenda(t, rtl, v0 = A_DEF) {
  const c = ctx(rtl); const P = 'sba'; const H = 1370;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-glow{0%,100%{stroke-opacity:1}50%{stroke-opacity:.3}}`];
  A_OPT.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  const K = 1.6; const GY = 316; const CX = [176, 410, 644, 878]; const CW = 230;
  const Y = (m) => GY + (m - DAY0) * K;
  const ci = (k) => COLS.indexOf(k);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += `<defs>${hatch(`${P}-h`, C.fg55)}${hatch(`${P}-hm`, MINT)}${hatch(`${P}-hc`, CORAL)}</defs>`;
  s += panel(c, 80, 206, 1040, 760);
  t.cols.forEach(([n, sk], i) => { s += one(c, CX[i] + 6, 252, n, CW - 8, { fill: C.fg, weight: 500 }) + one(c, CX[i] + 6, 288, sk, CW - 8, { fill: C.fg55 }); });
  for (let m = DAY0; m <= DAY1; m += 60) {
    s += seg(c, 172, Y(m), 1108, Y(m), EDGE, 1.5, ' stroke-dasharray="4 7"') + say(c, 94, Y(m) + 10, c.rtl ? iso(hm(m)) : hm(m), { size: 28, fill: C.fg55 });
  }
  s += seg(c, 172, Y(DAY1), 1108, Y(DAY1), EDGE, 1.5);
  COLS.forEach((k, i) => { s += rect(c, CX[i], GY, CW, (DAY1 - DAY0) * K, { fill: 'none', stroke: EDGE, sw: 1.5, r: 6 }); });
  const block = (k, start, dur, l1, l2, col, extra = '') => {
    const x = CX[ci(k)] + 4; const y = Y(start); const h = dur * K;
    let g = rect(c, x, y + 1, CW - 8, h - 2, { fill: tint(col, 0.2), stroke: col, sw: 2.5, r: 8 }) + rect(c, x, y + h, CW - 8, BUF * K, { fill: `url(#${P}-${col === MINT ? 'hm' : 'h'})`, stroke: 'none', r: 2 });
    g += one(c, x + 12, y + 32, l1, CW - 24, { fill: col === MINT ? MINT : C.fg, weight: 500 });
    if (h >= 70) g += one(c, x + 12, y + 64, l2, CW - 24, { fill: C.fg70 });
    return extra ? `<g${extra}>${g}</g>` : g;
  };
  BOOK.forEach((b) => b[1].forEach((k) => { s += block(k, b[2], b[3], t.svc[b[4]], k === 'c1' ? t.emp(b[1][0]) : t.cli(b[5]), CCOL[k], ` data-booking="${b[0]}" data-col="${k}" data-from="${hm(b[2])}" data-to="${hm(b[2] + b[3])}" data-free="${hm(b[2] + b[3] + BUF)}"`); }));
  // the request of each option
  A_OPT.forEach((v) => {
    const p = place(v); const r = REQ[v]; let g = '';
    const sweep = (from, to, col) => {
      const d = r1((to - from) * K); const name = `${P}-sw-${v}`;
      css.push(`@keyframes ${name}{0%{opacity:0;transform:translateY(0)}8%{opacity:1}80%{opacity:1;transform:translateY(${d}px)}92%,100%{opacity:0;transform:translateY(${d}px)}}`);
      return p.cols.map((k) => mv(P, `${name} 3.6s ease-in-out infinite`, seg(c, CX[ci(k)] + 2, Y(from), CX[ci(k)] + CW - 2, Y(from), col, 4))).join('');
    };
    if (p.ok) {
      p.cols.forEach((k) => {
        g += block(k, p.start, r.dur, t.svc[r.svc], k === 'c1' ? t.emp(p.cols[0]) : t.cli('A'), MINT);
        g += `<g class="${P}-mv" style="animation:${P}-glow 1.8s ease-in-out infinite">${rect(c, CX[ci(k)] + 4, Y(p.start) + 1, CW - 8, r.dur * K - 2, { fill: 'none', stroke: MINT, sw: 4, r: 8 })}</g>`;
        g += lock(c, CX[ci(k)] + CW - 30, Y(p.start) + 30, MINT, 0.9);
      });
      g += sweep(p.start, p.free, GOLD);
    } else {
      p.cols.forEach((k) => {
        const x = CX[ci(k)] + 8; const y = Y(p.start); const h = (r.dur + BUF) * K;
        g += rect(c, x, y, CW - 16, h, { fill: tint(CORAL, 0.12), stroke: CORAL, sw: 3, r: 8, dash: '9 6' });
        g += rect(c, x + 14, Y(p.start) + 34, CW - 44, 44, { fill: DEEP, stroke: CORAL, sw: 2, r: 22 }) + mid(c, x + (CW - 16) / 2, Y(p.start) + 66, t.legend[1], CW - 56, { fill: CORAL, weight: 500 });
        g += block(k, p.prop.start, r.dur, t.svc[r.svc], t.cli('A'), MINT);
        g += `<g class="${P}-mv" style="animation:${P}-glow 1.8s ease-in-out infinite">${rect(c, CX[ci(k)] + 4, Y(p.prop.start) + 1, CW - 8, r.dur * K - 2, { fill: 'none', stroke: MINT, sw: 4, r: 8 })}</g>`;
        g += lock(c, CX[ci(k)] + CW - 30, Y(p.prop.start) + 30, MINT, 0.9);
      });
      g += sweep(p.start, p.until, CORAL);
    }
    s += when(v, g, ` data-option="${v}" data-ok="${p.ok}" data-at="${hm(p.ok ? p.start : p.prop.start)}" data-to="${hm(p.ok ? p.end : p.prop.end)}"`);
  });
  // legend
  const LX = [104, 420, 736];
  s += rect(c, LX[0], 984, 44, 26, { fill: `url(#${P}-h)`, stroke: EDGE, sw: 1.5, r: 3 }) + rect(c, LX[1], 984, 44, 26, { fill: tint(CORAL, 0.12), stroke: CORAL, sw: 2.5, r: 3, dash: '6 4' }) + rect(c, LX[2], 984, 44, 26, { fill: tint(MINT, 0.2), stroke: MINT, sw: 2.5, r: 3 });
  t.legend.forEach((l, i) => { s += one(c, LX[i] + 58, 1006, l, 250, { fill: C.fg70 }); });
  // the lock's answer
  s += panel(c, 80, 1030, 1040, 196);
  A_OPT.forEach((v) => {
    const p = place(v); const L = t.panel(v); const cols = [C.fg, C.fg70, p.ok ? MINT : CORAL, p.ok ? C.fg70 : MINT];
    s += when(v, L.map((l, i) => one(c, 104, 1074 + i * 44, l, i === 2 ? 940 : 1000, { fill: cols[i], weight: i === 0 || i >= 2 ? 500 : 300 })).join('') + lock(c, 1078, 1154, p.ok ? MINT : CORAL, 1.1));
  });
  s += foot(c, t, 1226 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the client file, read by role ──────────────────────────────────────
export function fiche(t, rtl) {
  const c = ctx(rtl); const P = 'sbc'; const H = 1370; const T = 12;
  const keys = [];
  // shown from a% to b% of the cycle
  const span = (name, a, b) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,${b}%{opacity:1}${b + 2}%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const PH = [[0, 31], [33, 64], [66, 97]];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 640);
  s += one(c, 104, 254, t.cardTitle, 460, { size: 32, fill: C.fg, weight: 500 }) + end(c, 1096, 254, t.since, 480, { fill: C.fg55 });
  // the three views
  t.views.forEach((l, j) => {
    const x = 104 + j * 336;
    s += rect(c, x, 282, 316, 52, { fill: DEEP, stroke: EDGE, sw: 2, r: 26 }) + mid(c, x + 158, 318, l, 290, { fill: C.fg70 });
    s += mv(P, span(`v${j}`, PH[j][0], PH[j][1]), rect(c, x, 282, 316, 52, { fill: tint(GOLD, 0.16), stroke: GOLD, sw: 2.5, r: 26 }) + mid(c, x + 158, 318, l, 290, { fill: GOLD, weight: 500 }));
  });
  s += end(c, 1096, 390, t.seeTitle, 250, { fill: C.fg55 }) + seg(c, 104, 406, 1096, 406, EDGE, 2);
  t.rows.forEach(([lab, val, who], i) => {
    const y = 450 + i * 66; const key = F_ROWS[i];
    s += one(c, 104, y, lab, 250, { fill: C.fg55 });
    s += one(c, 364, y, val, 466, { fill: key === 'formule' || key === 'note' ? PINK : C.fg, weight: 500 });
    s += end(c, 1096, y, who, 250, { fill: F_SEE[key].every(Boolean) ? MINT : GOLD });
    if (i < t.rows.length - 1) s += seg(c, 104, y + 26, 1096, y + 26, EDGE, 1, ' stroke-dasharray="3 6"');
    // masked in the views of the roles that may not read the field
    F_SEE[key].forEach((ok, j) => {
      if (ok) return;
      s += mv(P, span(`m${i}${j}`, PH[j][0], PH[j][1]), rect(c, 356, y - 34, 482, 48, { fill: '#2A2330', stroke: GOLD, sw: 1.5, r: 8, dash: '5 4' }) + mid(c, 597, y - 1, t.hidden, 440, { fill: GOLD, weight: 500 }));
    });
  });
  // the history
  s += panel(c, 80, 866, 1040, 194) + one(c, 104, 910, t.histTitle, 1000, { fill: C.fg, weight: 500 });
  t.hist.forEach((l, i) => { s += circle(c, 112, 948 + i * 42, 6, { fill: i === 2 ? PINK : C.fg55 }) + one(c, 132, 958 + i * 42, l, 960, { fill: i === 2 ? C.fg : C.fg70 }); });
  // the question at the chair
  s += panel(c, 80, 1080, 1040, 150);
  s += one(c, 104, 1124, t.ask, 1000, { fill: GOLD, weight: 500 }) + one(c, 104, 1166, t.answer, 1000, { fill: PINK, weight: 500 }) + one(c, 104, 1208, t.export, 1000, { fill: C.fg70 });
  s += mv(P, `${P}-pulse 2.6s ease-in-out infinite`, rect(c, 92, 1092, 1016, 126, { fill: 'none', stroke: GOLD, sw: 2, r: 12 }));
  keys.push(`@keyframes ${P}-pulse{0%,100%{opacity:0}50%{opacity:.8}}`);
  s += foot(c, t, 1230 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the ticket of one visit ────────────────────────────────────────────
export function ticket(t, rtl, on0 = T_ON) {
  const c = ctx(rtl); const P = 'sbt'; const H = 1330;
  const st0 = Object.fromEntries(T_KEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}`];
  const ON = (k, inner, extra = '') => { css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-on-${k}"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`; };
  const OFF = (k, inner) => { css.push(`div:not([data-t-${k}])>svg .${P}-off-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-off-${k}" opacity="${st0[k] ? 0 : 1}">${inner}</g>`; };
  // one class per value of each count, over the 16 combinations
  const combos = [];
  for (let m = 0; m < 1 << T_KEYS.length; m += 1) combos.push(T_KEYS.filter((_, i) => m & (1 << i)));
  const sel = (on) => `div${T_KEYS.map((k) => (on.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  const METRICS = ['lines', 'pay', 'pkg', 'move'];
  METRICS.forEach((mt) => {
    const by = new Map();
    combos.forEach((on) => { const n = tCount(on)[mt]; if (!by.has(n)) by.set(n, []); by.get(n).push(`${sel(on)} .${P}-${mt}${n}`); });
    by.forEach((sels) => css.push(`${sels.join(',')}{opacity:1}`));
  });
  const n0 = tCount(on0);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the paper ticket, with a torn edge
  const TX = 80; const TW = 500; const TB = 1000;
  let edge = `M ${r1(c.X(TX))} 206 L ${r1(c.X(TX + TW))} 206 L ${r1(c.X(TX + TW))} ${TB}`;
  for (let x = TX + TW; x > TX; x -= 25) edge += ` L ${r1(c.X(x - 12.5))} ${TB + 14} L ${r1(c.X(x - 25))} ${TB}`;
  s += `<path d="${edge} Z" fill="${SAND}" stroke="none"/>`;
  s += one(c, 112, 262, t.head[0], 440, { size: 34, fill: INK, weight: 600 }) + one(c, 112, 304, t.head[1], 440, { fill: INK2 });
  s += seg(c, 104, 334, 556, 334, INK2, 2, ' stroke-dasharray="6 6"');
  T_KEYS.forEach((k, i) => {
    const y = 388 + i * 96; const [l1, l2] = t.lines[k];
    s += OFF(k, rect(c, 104, y - 36, 452, 80, { fill: 'none', stroke: INK2, sw: 1.5, r: 8, dash: '5 6' }) + mid(c, 330, y + 14, t.empty, 400, { fill: INK2 }));
    s += ON(k, rect(c, 104, y - 36, 452, 80, { fill: tint(k === 'seance' ? PLUM : PINK, 0.22), stroke: INK, sw: 1.5, r: 8 }) + one(c, 122, y, l1, 420, { fill: INK, weight: 600 }) + one(c, 122, y + 34, l2, 420, { fill: k === 'seance' ? '#6B3FB0' : '#A0315E', weight: 500 }), ` data-line="${k}"`);
  });
  s += seg(c, 104, 774, 556, 774, INK2, 2, ' stroke-dasharray="6 6"');
  s += one(c, 112, 818, t.stateTitle, 440, { fill: INK, weight: 600 });
  t.states.forEach((l, i) => {
    const x = 112 + i * 170;
    s += rect(c, x, 836, 150, 46, { fill: i ? 'none' : tint(GOLD, 0.35), stroke: i ? INK2 : '#8A5A00', sw: 2, r: 23 }) + mid(c, x + 75, 869, l, 140, { fill: i ? INK2 : INK, weight: 500 });
  });
  s += mv(P, `${P}-blink 2s ease-in-out infinite`, rect(c, 112, 836, 150, 46, { fill: 'none', stroke: '#8A5A00', sw: 3, r: 23 }), '');
  s += one(c, 112, 928, t.methods, 440, { fill: INK }) + one(c, 112, 970, t.noAmount, 440, { fill: INK2 });
  // stock and package
  s += panel(c, 604, 206, 516, 794) + one(c, 628, 254, t.moveTitle, 460, { size: 30, fill: C.fg, weight: 500 });
  ['produit', 'couleur', 'seance'].forEach((k, i) => {
    const y = 318 + i * 220; const col = k === 'seance' ? PLUM : k === 'produit' ? GOLD : PINK;
    s += rect(c, 624, y - 34, 476, 190, { fill: DEEP, stroke: EDGE, sw: 2, r: 12 });
    const [a, b, w] = t.moves[k]; const [sa, sb] = t.still[k];
    s += ON(k, one(c, 648, y + 8, a, 430, { fill: C.fg, weight: 500 }) + say(c, 648, y + 84, b, { size: 56, font: 'serif', fill: col }) + one(c, 648, y + 130, w, 430, { fill: col, weight: 500 }), ` data-move="${k}"`);
    s += OFF(k, one(c, 648, y + 8, sa, 430, { fill: C.fg70 }) + say(c, 648, y + 84, sb, { size: 56, font: 'serif', fill: C.fg55 }) + one(c, 648, y + 130, t.noMove, 430, { fill: C.fg55 }));
  });
  // the counts
  s += panel(c, 80, 1030, 1040, 170);
  const CXS = [210, 470, 730, 990];
  [1, 2, 3].forEach((k) => { s += seg(c, 80 + k * 260, 1054, 80 + k * 260, 1176, EDGE, 2); });
  t.counts.forEach((l, k) => { s += mid(c, CXS[k], 1166, l, 236, { fill: C.fg55 }); });
  METRICS.forEach((mt, k) => {
    for (let n = 0; n <= T_KEYS.length; n += 1) {
      if (!combos.some((on) => tCount(on)[mt] === n)) continue;
      s += `<g class="${P}-f ${P}-hid ${P}-${mt}${n}" opacity="${n0[mt] === n ? 1 : 0}" data-${mt}="${n}">${say(c, CXS[k], 1116, fig(c, n), { size: 64, font: 'serif', fill: [C.fg, GOLD, PLUM, PINK][k], anchor: 'middle' })}</g>`;
    }
  });
  s += foot(c, t, 1200 + 58);
  return s + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. a ten-session package ──────────────────────────────────────────────
export function forfait(t, rtl, v0 = PK_DEF) {
  const c = ctx(rtl); const P = 'sbf'; const H = 1240;
  const VS = Array.from({ length: PK_N + 1 }, (_, i) => i);
  const css = [`.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-ring{0%,100%{stroke-opacity:1}50%{stroke-opacity:.2}}`];
  const group = (cls, vs, inner, extra = '') => { css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${cls}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${cls}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 560);
  s += one(c, 104, 254, t.cardTitle, 1000, { size: 30, fill: C.fg, weight: 500 }) + one(c, 104, 296, t.cardSub, 1000, { fill: C.fg55 });
  for (let k = 0; k < PK_N; k += 1) {
    const x = 200 + (k % 5) * 200; const y = k < 5 ? 400 : 616;
    const usedV = VS.filter((v) => v > k); const freeV = VS.filter((v) => v <= k);
    s += group(`${P}-e${k}`, freeV, circle(c, x, y, 52, { fill: DEEP, stroke: EDGE, sw: 3 }) + `<circle cx="${r1(c.X(x))}" cy="${y}" r="52" fill="none" stroke="${C.fg55}" stroke-width="2" stroke-dasharray="6 7"/>` + mid(c, x, y + 12, fig(c, k + 1), 80, { size: 36, fill: C.fg55 }) + mid(c, x, y + 94, t.date(PK_DATES[k]), 180, { fill: C.fg55 }) + mid(c, x, y + 128, t.planned, 180, { fill: C.fg55 }), ` data-slot="${k + 1}" data-state="planned"`);
    s += group(`${P}-u${k}`, usedV, circle(c, x, y, 52, { fill: tint(MINT, 0.22), stroke: MINT, sw: 3 }) + tick(c, x, y, MINT, 6, 1.4) + mid(c, x, y + 94, t.date(PK_DATES[k]), 180, { fill: C.fg, weight: 500 }), ` data-slot="${k + 1}" data-state="used"`);
    s += group(`${P}-l${k}`, [k + 1], `<g class="${P}-mv" style="animation:${P}-ring 1.6s ease-in-out infinite">${circle(c, x, y, 64, { fill: 'none', stroke: GOLD, sw: 4 })}</g>`);
  }
  // the counters
  s += panel(c, 80, 790, 1040, 262) + seg(c, 340, 814, 340, 1028, EDGE, 2) + seg(c, 600, 814, 600, 1028, EDGE, 2);
  s += mid(c, 210, 1008, t.used, 220, { fill: C.fg55 }) + mid(c, 470, 1008, t.left, 220, { fill: C.fg55 });
  VS.forEach((v) => {
    const st = pkState(v); const col = { zero: C.fg55, run: SKY, renew: GOLD, done: MINT }[st];
    let g = say(c, 210, 950, fig(c, v), { size: 96, font: 'serif', fill: MINT, anchor: 'middle' }) + say(c, 470, 950, fig(c, PK_N - v), { size: 96, font: 'serif', fill: PK_N - v <= 2 ? GOLD : C.fg, anchor: 'middle' });
    g += rect(c, 628, 826, 468, 56, { fill: tint(col, 0.16), stroke: col, sw: 2.5, r: 28 }) + mid(c, 862, 864, t.state[st], 440, { fill: col, weight: 500 });
    g += one(c, 628, 934, v ? t.last(PK_DATES[v - 1]) : t.noneUsed, 468, { fill: C.fg70 });
    g += one(c, 628, 978, v < PK_N ? t.next(PK_DATES[v]) : t.none, 468, { fill: v < PK_N ? C.fg : C.fg55 });
    s += group(`${P}-v${v}`, [v], g, ` data-used="${v}" data-left="${PK_N - v}" data-state="${st}"`);
  });
  s += one(c, 104, 1094, t.rule, 1000, { fill: C.fg55 });
  s += foot(c, t, 1152);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 5. a bridal package, from the booking to the wedding morning ──────────
export function mariee(t, rtl) {
  const c = ctx(rtl); const P = 'sbm'; const H = 1260; const T = 12;
  const keys = [];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the four steps
  s += panel(c, 80, 206, 1040, 350) + one(c, 104, 252, t.tlTitle, 1000, { size: 30, fill: C.fg, weight: 500 });
  const NX = [225, 475, 725, 975]; const LY = 362;
  s += seg(c, NX[0], LY, NX[3], LY, EDGE, 6);
  const len = NX[3] - NX[0];
  keys.push(`@keyframes ${P}-run{0%{stroke-dashoffset:${len}}60%,100%{stroke-dashoffset:0}}`);
  s += mv(P, `${P}-run ${T / 2}s ease-in-out infinite`, `<line x1="${r1(c.X(NX[0]))}" y1="${LY}" x2="${r1(c.X(NX[3]))}" y2="${LY}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="0"/>`);
  t.steps.forEach(([d, l, sub], i) => {
    const col = i === 3 ? PINK : i === 1 ? PLUM : MINT;
    s += mid(c, NX[i], 322, d, 240, { fill: C.fg70 }) + circle(c, NX[i], LY, 18, { fill: DEEP, stroke: col, sw: 5 }) + circle(c, NX[i], LY, 7, { fill: col });
    s += mid(c, NX[i], 418, l, 248, { fill: C.fg, weight: 500 }) + mid(c, NX[i], 456, sub, 240, { fill: col, weight: 500 });
  });
  s += put(c, 104, 520, t.created, 1000, 28, 1, 0, { fill: C.fg70 });
  // the wedding morning
  s += panel(c, 80, 580, 1040, 556) + one(c, 104, 626, t.dayTitle, 1000, { size: 30, fill: C.fg, weight: 500 });
  const X0 = 262; const XW = 848; const K = XW / (M_T1 - M_T0); const X = (m) => X0 + (m - M_T0) * K;
  const RY = (r) => 700 + r * 92;
  for (let m = M_T0; m <= M_T1; m += 60) {
    const a = m === M_T0 ? 'start' : m === M_T1 ? 'end' : 'middle';
    s += say(c, X(m), 676, c.rtl ? iso(hm(m)) : hm(m), { size: 28, fill: C.fg55, anchor: a }) + seg(c, X(m), 690, X(m), RY(3) + 80, EDGE, 1.5, ' stroke-dasharray="4 7"');
  }
  t.rows.forEach((l, r) => { s += one(c, 104, RY(r) + 48, l, 150, { fill: C.fg, weight: 500 }) + rect(c, X0, RY(r), XW, 76, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 8 }); });
  const COL = [SKY, PLUM, PINK, GOLD];
  M_PLAN.forEach(([r, start, dur, key, i]) => {
    const lab = key === 'guest' ? t.labels.guest(i) : t.labels[key];
    s += `<g data-row="${r}" data-from="${hm(start)}" data-to="${hm(start + dur)}">${rect(c, X(start) + 3, RY(r) + 6, dur * K - 6, 64, { fill: tint(COL[r], 0.26), stroke: COL[r], sw: 2.5, r: 8 })}${mid(c, X(start) + (dur * K) / 2, RY(r) + 48, lab, dur * K - 16, { fill: C.fg, weight: 500 })}</g>`;
  });
  const sweep = r1(XW);
  keys.push(`@keyframes ${P}-now{0%{opacity:0;transform:translateX(0)}6%{opacity:1}88%{opacity:1;transform:translateX(${c.rtl ? '-' : ''}${sweep}px)}96%,100%{opacity:0;transform:translateX(${c.rtl ? '-' : ''}${sweep}px)}}`);
  s += mv(P, `${P}-now ${T}s linear infinite`, seg(c, X0, 690, X0, RY(3) + 84, GOLD, 4));
  s += circle(c, 112, 1088, 7, { fill: GOLD }) + one(c, 132, 1098, t.blocked, 960, { fill: GOLD, weight: 500 });
  s += foot(c, t, 1136 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function agendaControls(locale) {
  const w = words(locale).agenda;
  return { type: 'choice', label: w.label, default: A_DEF, options: A_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function forfaitControls(locale) {
  const w = words(locale).forfait;
  return { type: 'range', label: w.label, min: 0, max: PK_N, step: 1, default: PK_DEF, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function ticketControls(locale) {
  const w = words(locale).ticket;
  return { type: 'toggles', label: w.label, options: T_KEYS.map((value, i) => ({ value, label: w.options[i], on: T_ON.includes(value) })), readout: (st) => w.say(st) };
}
export { T_LINE };
