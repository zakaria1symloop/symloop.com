// Bespoke animated figures for the 2027 post "Logiciel courtier assurance en Algérie" (software for an insurance
// brokerage office: one client record with every contract at every insurer, the renewal dates and their reminders,
// premium receipts and their states, the insurer's statement reconciled line by line, and the claim file).
//  coverArt():     the cover; a client card whose four contracts at four insurers appear one by one, a renewal date
//                  with three reminders that ring in turn, and a premium receipt stamped issued, collected, passed on.
//  portefeuille(): three spellings of the same client (spreadsheet, notebook, phone) are circled, matched on the same
//                  phone number and merged into one client record; four contract cards then file under it, each
//                  with its insurer, policy number, renewal date and state. Animated, no control.
//  echeances():    reader-driven range (data-v, 0 to 6 = D-60, D-45, D-30, D-15, D-7, D0, D+5): a timeline to the
//                  renewal date with six numbered reminders, a cursor for today, the list of reminders turning from
//                  "planned" to "done", the contract's state and the last line of the log.
//  quittance():    reader-driven choice (data-choice: issued, collected, passed on, late): three columns (client,
//                  office, insurer) with the receipt in the column where it is, two arrows (payment, passing on), the
//                  chain of states with the late branch, and what the software does.
//  bordereau():    the insurer's statement and the office's list, seven lines each, linked by policy and receipt
//                  number whatever their order; three differences light up, then the month's four counters.
//  sinistre():     reader-driven toggles (data-t-*): six documents of a motor claim file; a ring in six parts fills,
//                  the count shows n / 6, and sending to the insurer is blocked until the file is complete (every
//                  combination of :not() selectors, as in the owner's statement of the holiday rental post).
// Every name, number, date, delay and count is a constructed example. No amount of money and no percentage anywhere.
// Coordinates are logical and mirrored for Arabic. Animation is CSS only. A state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it, and the
// animated groups show their final state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, DAYS } from './courtage-strings.mjs';

export const STRINGS = DRAWN;
export { DAYS };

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
const shape = (c, p, fill, col, w = 3) => `<path d="${pts(c, p)} Z" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
const arc = (cx, cy, r, a0, a1, n = 16) => Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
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
const DASH = ' stroke-dasharray="8 6"';

// ── pictograms, centred on (x, y), scaled by k ────────────────────────────
const person = (c, x, y, col, k = 1) => circle(c, x, y - 10 * k, 9 * k, { fill: 'none', stroke: col, sw: 3 }) + path(c, arc(x, y + 17 * k, 16 * k, 180, 0, 12), col, 3);
const office = (c, x, y, col, k = 1) => rect(c, x - 20 * k, y - 24 * k, 40 * k, 48 * k, { fill: 'none', stroke: col, sw: 3, r: 3 })
  + [0, 1, 2].map((r) => [0, 1].map((q) => rect(c, x - 11 * k + q * 14 * k, y - 16 * k + r * 12 * k, 8 * k, 6 * k, { fill: col, stroke: 'none', r: 1 })).join('')).join('');
const insurer = (c, x, y, col, k = 1) => path(c, [[x - 26 * k, y - 10 * k], [x, y - 26 * k], [x + 26 * k, y - 10 * k], [x - 26 * k, y - 10 * k]], col, 3)
  + [-16, 0, 16].map((d) => seg(c, x + d * k, y - 4 * k, x + d * k, y + 16 * k, col, 3)).join('') + seg(c, x - 28 * k, y + 22 * k, x + 28 * k, y + 22 * k, col, 3);
const bell = (c, x, y, col, k = 1) => path(c, [[x - 14 * k, y + 10 * k], [x - 14 * k, y - 2 * k], ...arc(x, y - 2 * k, 14 * k, 180, 0, 10).slice(1), [x + 14 * k, y + 10 * k]], col, 3)
  + seg(c, x - 19 * k, y + 10 * k, x + 19 * k, y + 10 * k, col, 3) + circle(c, x, y + 17 * k, 3.5 * k, { fill: col });
const padlock = (c, x, y, col, k = 1) => path(c, [[x - 8 * k, y - 2 * k], [x - 8 * k, y - 9 * k], ...arc(x, y - 9 * k, 8 * k, 180, 0, 8).slice(1), [x + 8 * k, y - 2 * k]], col, 3)
  + rect(c, x - 13 * k, y - 2 * k, 26 * k, 20 * k, { fill: col, stroke: 'none', r: 3 });
const page = (c, x, y, col) => shape(c, [[x - 16, y - 22], [x + 6, y - 22], [x + 16, y - 12], [x + 16, y + 22], [x - 16, y + 22]], 'none', col) + path(c, [[x + 6, y - 22], [x + 6, y - 12], [x + 16, y - 12]], col, 2);
const card = (c, x, y, col) => rect(c, x - 24, y - 17, 48, 34, { fill: 'none', stroke: col, sw: 3, r: 6 });
const DICON = {
  declaration: (c, x, y, col) => page(c, x, y, col) + seg(c, x - 9, y - 8, x + 4, y - 8, col, 3) + seg(c, x - 9, y, x + 9, y, col, 3) + path(c, [[x - 10, y + 13], [x - 4, y + 7], [x + 2, y + 15], [x + 9, y + 9]], col, 2.5),
  constat: (c, x, y, col) => page(c, x, y, col) + rect(c, x - 11, y - 6, 9, 14, { fill: col, stroke: 'none', r: 2 }) + rect(c, x + 2, y - 2, 9, 14, { fill: 'none', stroke: col, sw: 2, r: 2 }) + seg(c, x - 9, y + 15, x + 9, y + 15, col, 2),
  photos: (c, x, y, col) => rect(c, x - 22, y - 14, 44, 32, { fill: 'none', stroke: col, sw: 3, r: 6 }) + circle(c, x, y + 2, 9, { fill: 'none', stroke: col, sw: 3 }) + rect(c, x + 8, y - 21, 10, 6, { fill: col, stroke: 'none', r: 2 }),
  permis: (c, x, y, col) => card(c, x, y, col) + circle(c, x - 11, y - 4, 5, { fill: col }) + path(c, arc(x - 11, y + 10, 8, 180, 0, 8), col, 2.5) + seg(c, x + 3, y - 5, x + 16, y - 5, col, 2.5) + seg(c, x + 3, y + 4, x + 13, y + 4, col, 2.5),
  carte: (c, x, y, col) => card(c, x, y, col) + path(c, [[x - 14, y + 5], [x - 14, y - 1], [x - 8, y - 8], [x + 8, y - 8], [x + 14, y - 1], [x + 14, y + 5], [x - 14, y + 5]], col, 2.5) + circle(c, x - 8, y + 8, 3, { fill: col }) + circle(c, x + 8, y + 8, 3, { fill: col }),
  devis: (c, x, y, col) => page(c, x, y, col) + [-8, 0, 8].map((d) => seg(c, x - 9, y + d, x + 9, y + d, col, 2.5)).join('') + seg(c, x - 9, y + 15, x + 9, y + 15, col, 5),
};
// a receipt with a torn (zigzag) bottom edge
const receipt = (c, x, y, w, h, col) => {
  const n = 10; const zz = Array.from({ length: n + 1 }, (_, i) => [x + w - (i * w) / n, y + h - (i % 2 ? 12 : 0)]);
  return shape(c, [[x, y], [x + w, y], ...zz], DEEP, col);
};

// ── cover ─────────────────────────────────────────────────────────────────
const CIE = [GOLD, SKY, LILAC, TEAL];
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ct0'; const H = 670; const T = 10;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the client and four contracts at four insurers
  s += rect(c, 80, 392, 370, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + person(c, 112, 428, TEAL, 0.8) + one(c, 140, 438, t.client, 18, { fill: C.fg, weight: 500 });
  t.rows.forEach(([L, txt], k) => {
    const y = 490 + k * 44; const col = CIE[k];
    s += mv(P, at(`r${k}`, 4 + k * 6), rect(c, 104, y - 28, 40, 36, { fill: tint(col, 0.2), stroke: col, sw: 2, r: 8 }) + mid(c, 124, y - 1, fig(c, L), 1, { fill: col, weight: 600 }) + one(c, 160, y, txt, 18, { fill: C.fg70 }));
  });
  // the renewal date and its reminders
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 454, 516, 476, 516, GOLD, 4, DASH));
  s += rect(c, 480, 392, 350, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 504, 438, t.due, 20, { fill: C.fg, weight: 500 });
  const TX = [524, 617, 710, 800];
  s += seg(c, 510, 540, 806, 540, EDGE, 4);
  TX.forEach((x, k) => {
    s += circle(c, x, 540, 9, { fill: DEEP, stroke: STEEL, sw: 3 }) + mid(c, x, 588, t.ticks[k], 4, { fill: k === 3 ? ROSE : C.fg55 });
    if (k < 3) s += mv(P, at(`b${k}`, 26 + k * 12), circle(c, x, 540, 9, { fill: GOLD }) + bell(c, x, 494, GOLD));
  });
  s += circle(c, 800, 540, 16, { fill: 'none', stroke: ROSE, sw: 3 });
  s += mv(P, at('sent', 64), one(c, 504, 630, t.sent, 22, { fill: GOLD }));
  // the premium receipt and its three stamps
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 834, 516, 856, 516, GOLD, 4, DASH));
  s += rect(c, 860, 392, 260, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 880, 438, t.receipt, 17, { fill: C.fg, weight: 500 });
  t.stamps.forEach((l, k) => {
    const y = 500 + k * 50;
    s += circle(c, 900, y - 9, 16, { fill: 'none', stroke: EDGE, sw: 3 }) + one(c, 930, y, l, 12, { fill: C.fg55 });
    s += mv(P, at(`q${k}`, 40 + k * 12), circle(c, 900, y - 9, 16, { fill: LIME }) + tick(c, 900, y - 9, DEEP, 3, 0.55) + one(c, 930, y, l, 12, { fill: LIME }));
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. one client, one record, every contract ─────────────────────────────
export function portefeuille(t, rtl) {
  const c = ctx(rtl); const P = 'ctp'; const H = 1120; const T = 14;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const dim = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:1}${a + 3}%,94%{opacity:.4}97%,100%{opacity:1}}`); return `${P}-${name} ${T}s linear infinite`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // three entries of the same client, made in three places
  s += one(c, 80, 252, t.srcTitle, 24, { size: 30, fill: C.fg, weight: 500 });
  t.sources.forEach(([name, from], k) => {
    const y = 278 + k * 84;
    s += mv(P, dim(`d${k}`, 44), rect(c, 80, y, 380, 68, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 }) + one(c, 102, y + 44, `${name} · ${from}`, 26, { fill: C.fg70 }));
    s += mv(P, at(`m${k}`, 12 + k * 7), rect(c, 80, y, 380, 68, { fill: 'none', stroke: GOLD, sw: 3, r: 12 }));
  });
  s += mv(P, at('tag', 34), rect(c, 80, 534, 380, 50, { fill: tint(GOLD, 0.16), stroke: GOLD, sw: 2, r: 25 }) + mid(c, 270, 568, t.match, 26, { fill: GOLD, weight: 500 }));
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 470, 410, 512, 410, GOLD, 4, DASH)) + path(c, [[504, 400], [516, 410], [504, 420]], GOLD, 4);
  // the merged client record
  s += rect(c, 530, 236, 590, 348, { fill: 'none', stroke: EDGE, sw: 2, r: 16, dash: '6 6' });
  let g = rect(c, 530, 236, 590, 348, { fill: tint(TEAL, 0.07), stroke: TEAL, sw: 3, r: 16 }) + person(c, 574, 284, TEAL) + one(c, 606, 296, t.mergedTitle, 30, { size: 30, fill: TEAL, weight: 500 });
  t.mergedRows.forEach((l, k) => { const y = 362 + k * 56; g += circle(c, 564, y - 9, 6, { fill: TEAL }) + one(c, 584, y, l, 37, { fill: C.fg, weight: k ? 300 : 500 }); });
  s += mv(P, at('mg', 42), g, '', ' data-client="C-0412"');
  // its four contracts, one per insurer
  s += mv(P, at('bus', 48), seg(c, 825, 584, 825, 612, STEEL, 3));
  t.contracts.forEach((k, i) => {
    const x = 80 + i * 265; const cx = x + 122; const col = CIE[i]; const hot = k.hot ? GOLD : TEAL;
    let h = path(c, [[825, 612], [cx, 612], [cx, 640]], STEEL, 3);
    h += rect(c, x, 640, 245, 262, { fill: PANEL, stroke: col, sw: 2, r: 14 })
      + rect(c, x + 16, 656, 104, 42, { fill: tint(col, 0.2), stroke: col, sw: 2, r: 10 }) + mid(c, x + 68, 686, k.cie, 6, { fill: col, weight: 600 })
      + one(c, x + 20, 750, k.branch, 13, { size: 32, fill: C.fg, weight: 500 })
      + one(c, x + 20, 796, k.pol, 16, { fill: C.fg70 })
      + one(c, x + 20, 838, k.due, 16, { fill: k.hot ? GOLD : C.fg70 })
      + rect(c, x + 16, 852, 213, 38, { fill: tint(hot, 0.16), stroke: hot, sw: 2, r: 19 }) + mid(c, x + 122, 880, k.state, 14, { fill: hot, weight: 500 });
    s += mv(P, at(`c${i}`, 50 + i * 7), h);
  });
  s += mv(P, at('nx', 80), rect(c, 80, 926, 1040, 60, { fill: tint(GOLD, 0.1), stroke: GOLD, sw: 2, r: 30 }) + bell(c, 116, 952, GOLD, 0.8) + one(c, 148, 967, t.next, 68, { fill: GOLD, weight: 500 }));
  s += foot(c, t, 1044);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. reminders before the renewal date ──────────────────────────────────
const E_DEF = 2;
export const EV = DAYS.map((_, i) => i);
const DX = (d) => 150 + ((d + 60) / 65) * 900;
const RC = [LILAC, SKY, TEAL, GOLD, ROSE, CORAL];
const stOf = (v) => (v === 0 ? 0 : v < 5 ? 1 : 2);

export function echeances(t, rtl, v0 = E_DEF) {
  const c = ctx(rtl); const P = 'cte'; const H = 1250;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  EV.forEach((v) => { s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-day="${DAYS[v]}" data-reminders-done="${v}" data-constructed-example="1"`); });
  // the contract, its state and its timeline
  s += rect(c, 80, 206, 1040, 350, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 256, t.contract, 54, { fill: C.fg, weight: 500 });
  const SC = [TEAL, GOLD, ROSE];
  [0, 1, 2].forEach((k) => { s += at(EV.filter((v) => stOf(v) === k), rect(c, 900, 224, 196, 46, { fill: tint(SC[k], 0.16), stroke: SC[k], sw: 2, r: 23 }) + mid(c, 998, 257, t.states[k], 13, { fill: SC[k], weight: 500 })); });
  const AY = 420;
  s += seg(c, DX(-60), AY, DX(5), AY, EDGE, 6);
  EV.forEach((v) => {
    const x = DX(DAYS[v]); const anchor = v === 0 ? 'start' : v === EV.length - 1 ? 'end' : 'middle';
    s += at([v], (v ? seg(c, DX(-60), AY, x, AY, GOLD, 6) : '') + seg(c, x, 312, x, AY + 14, GOLD, 3, ' stroke-dasharray="6 5"') + say(c, x, 300, t.today, { size: 28, fill: GOLD, weight: 500, anchor }));
  });
  DAYS.forEach((d, i) => { s += circle(c, DX(d), AY, 7, { fill: DEEP, stroke: d === 0 ? ROSE : STEEL, sw: 3 }) + mid(c, DX(d), 468, t.ticks[i], 4, { fill: d === 0 ? ROSE : C.fg55, weight: d === 0 ? 500 : 300 }); });
  s += circle(c, DX(0), AY, 15, { fill: 'none', stroke: ROSE, sw: 3 });
  for (let k = 0; k < 6; k += 1) {
    const x = DX(DAYS[k + 1]); const col = RC[k];
    s += seg(c, x, 376, x, AY - 10, tint(MIST, 0.3), 2) + circle(c, x, 350, 26, { fill: DEEP, stroke: EDGE, sw: 3 }) + mid(c, x, 360, fig(c, k + 1), 1, { fill: C.fg55 });
    s += at(EV.filter((v) => v > k), circle(c, x, 350, 26, { fill: tint(col, 0.25), stroke: col, sw: 3 }) + mid(c, x, 360, fig(c, k + 1), 1, { fill: col, weight: 600 }));
  }
  EV.forEach((v) => { s += at([v], one(c, 104, 528, t.progress(v), 70, { fill: C.fg })); });
  // the reminders of this contract
  s += rect(c, 80, 580, 1040, 430, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 630, t.rulesTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  t.rules.forEach((r, k) => {
    const y = 692 + k * 56; const col = RC[k];
    s += circle(c, 122, y - 9, 18, { fill: 'none', stroke: EDGE, sw: 3 }) + mid(c, 122, y + 1, fig(c, k + 1), 1, { fill: C.fg55 }) + one(c, 156, y, r, 55, { fill: C.fg70 });
    s += at(EV.filter((v) => v <= k), rect(c, 940, y - 36, 156, 42, { fill: 'none', stroke: EDGE, sw: 2, r: 21, dash: '5 5' }) + mid(c, 1018, y - 6, t.pending, 10, { fill: C.fg55 }));
    s += at(EV.filter((v) => v > k), circle(c, 122, y - 9, 18, { fill: col }) + mid(c, 122, y + 1, fig(c, k + 1), 1, { fill: DEEP, weight: 600 }) + one(c, 156, y, r, 55, { fill: C.fg })
      + rect(c, 940, y - 36, 156, 42, { fill: tint(col, 0.18), stroke: col, sw: 2, r: 21 }) + mid(c, 1018, y - 6, t.done, 10, { fill: col, weight: 500 }), ` data-reminder="${k + 1}"`);
  });
  // the last line of the log
  s += rect(c, 80, 1034, 1040, 96, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 104, 1058, 160, 48, { fill: tint(GOLD, 0.14), stroke: GOLD, sw: 2, r: 24 }) + mid(c, 184, 1091, t.logTag, 10, { fill: GOLD, weight: 500 });
  EV.forEach((v) => { s += at([v], one(c, 288, 1091, t.log[v], 59, { fill: C.fg })); });
  s += foot(c, t, 1130 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. where is the premium receipt? ──────────────────────────────────────
export const QS = ['emise', 'encaissee', 'reversee', 'retard'];
const Q_DEF = 'encaissee';
const QWHERE = { emise: 1, encaissee: 1, reversee: 2, retard: 1 };
const QCOL = { emise: SKY, encaissee: TEAL, reversee: LILAC, retard: ROSE };

export function quittance(t, rtl, v0 = Q_DEF) {
  const c = ctx(rtl); const P = 'ctq'; const H = 1130;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-36}}`];
  QS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => { const a = [].concat(vs); return `<g class="${P}-f ${P}-hid ${a.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${a.includes(v0) ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  QS.forEach((v) => { s += when(v, put(c, 80, 178, t.lead[v], 1040, 28, 1, 0, { fill: C.fg })); });
  // three columns: the client, the office, the insurer
  const LX = [80, 450, 820]; const ICON = [person, office, insurer];
  LX.forEach((x, i) => {
    s += rect(c, x, 206, 300, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, x + 24, 256, t.lanes[i], 16, { size: 30, fill: C.fg, weight: 500 });
    s += when(QS.filter((v) => QWHERE[v] !== i), ICON[i](c, x + 150, 386, tint(MIST, 0.4), 2.2));
    QS.forEach((v) => { s += when(v, one(c, x + 24, 514, t.status[v][i], 18, { fill: QWHERE[v] === i ? QCOL[v] : C.fg70, weight: QWHERE[v] === i ? 500 : 300 })); });
  });
  // the receipt, in the column where it is
  QS.forEach((v) => {
    const x = LX[QWHERE[v]] + 20; const col = QCOL[v];
    const stamp = rect(c, x + 14, 350, 232, 50, { fill: tint(col, 0.18), stroke: col, sw: 3, r: 8 }) + mid(c, x + 130, 385, t.stamp[v], 16, { fill: col, weight: 600 });
    const g = receipt(c, x, 286, 260, 180, col) + mid(c, x + 130, 330, fig(c, t.token), 8, { size: 30, fill: C.fg, weight: 600 })
      + (v === 'retard' ? mv(P, `${P}-blink 1.4s ease-in-out infinite`, stamp) : stamp) + mid(c, x + 130, 440, t.sub[v], 17, { fill: C.fg70 });
    s += when(v, g, ` data-receipt="Q-2207" data-state="${v}"`);
  });
  // the payment and the passing on, as two arrows under the columns
  const curve = (x1, x2) => `M ${r1(c.X(x1))} 542 Q ${r1(c.X((x1 + x2) / 2))} 612 ${r1(c.X(x2))} 542`;
  const head = (x, col) => path(c, [[x - 10, 560], [x, 543], [x + 10, 560]], col, 3);
  [[230, 600], [600, 970]].forEach(([a, b], k) => {
    const lit = k === 0 ? ['encaissee', 'reversee'] : ['reversee']; const col = k === 0 ? TEAL : LILAC;
    s += `<path d="${curve(a, b)}" fill="none" stroke="${EDGE}" stroke-width="3" stroke-dasharray="6 8"/>` + head(b, EDGE) + when(QS.filter((v) => !lit.includes(v)), mid(c, (a + b) / 2, 614, t.arcs[k], 14, { fill: C.fg70 }));
    s += when(lit, `<path class="${P}-mv" d="${curve(a, b)}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="12 6" style="animation:${P}-run 1.2s linear infinite"/>` + head(b, col) + mid(c, (a + b) / 2, 614, t.arcs[k], 14, { fill: col, weight: 500 }));
  });
  // the chain of states, and what the software does
  const BY = 660; const NX = [104, 360, 616, 872]; const NY = 730; const NW = 210; const NH = 52; const LY = 840;
  s += rect(c, 80, BY, 1040, 350, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, BY + 44, t.chainTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  for (let k = 0; k < 3; k += 1) s += seg(c, NX[k] + NW + 6, NY + 26, NX[k + 1] - 10, NY + 26, STEEL, 3) + path(c, [[NX[k + 1] - 18, NY + 18], [NX[k + 1] - 9, NY + 26], [NX[k + 1] - 18, NY + 34]], STEEL, 3);
  t.nodes.forEach((l, k) => { s += rect(c, NX[k], NY, NW, NH, { fill: DEEP, stroke: EDGE, sw: 2, r: 26 }) + mid(c, NX[k] + 105, NY + 36, l, 14, { fill: C.fg55 }); });
  s += seg(c, 209, NY + NH + 4, 209, LY - 8, tint(ROSE, 0.6), 3, ' stroke-dasharray="6 6"') + path(c, [[201, LY - 16], [209, LY - 7], [217, LY - 16]], tint(ROSE, 0.6), 3);
  s += path(c, [[NW + 104, LY + 26], [344, LY + 26], [344, 800], [465, 800], [465, NY + NH + 8]], tint(TEAL, 0.5), 3, ' stroke-dasharray="6 6"');
  s += rect(c, 104, LY, NW, NH, { fill: DEEP, stroke: tint(ROSE, 0.5), sw: 2, r: 26 }) + mid(c, 209, LY + 36, t.late, 14, { fill: tint(ROSE, 0.7) });
  s += rect(c, 380, 822, 716, 168, { fill: tint(GOLD, 0.05), stroke: tint(GOLD, 0.6), sw: 2, r: 14 }) + one(c, 404, 862, t.nextTitle, 30, { fill: GOLD, weight: 500 });
  const CUR = { emise: 0, encaissee: 1, reversee: 2 };
  const PAST = { emise: [], encaissee: [0], reversee: [0, 1], retard: [0] };
  QS.forEach((v) => {
    const col = QCOL[v];
    let g = PAST[v].map((k) => rect(c, NX[k], NY, NW, NH, { fill: DEEP, stroke: 'none', r: 26 }) + rect(c, NX[k], NY, NW, NH, { fill: tint(LIME, 0.12), stroke: LIME, sw: 2, r: 26 }) + mid(c, NX[k] + 105, NY + 36, t.nodes[k], 14, { fill: LIME })).join('');
    g += v === 'retard'
      ? rect(c, 104, LY, NW, NH, { fill: DEEP, stroke: 'none', r: 26 }) + mv(P, `${P}-blink 1.4s ease-in-out infinite`, rect(c, 104, LY, NW, NH, { fill: tint(ROSE, 0.25), stroke: ROSE, sw: 3, r: 26 }) + mid(c, 209, LY + 36, t.late, 14, { fill: ROSE, weight: 600 }))
      : rect(c, NX[CUR[v]], NY, NW, NH, { fill: DEEP, stroke: 'none', r: 26 }) + rect(c, NX[CUR[v]], NY, NW, NH, { fill: tint(col, 0.25), stroke: col, sw: 3, r: 26 }) + mid(c, NX[CUR[v]] + 105, NY + 36, t.nodes[CUR[v]], 14, { fill: col, weight: 600 });
    t.next[v].forEach((l, k) => { const y = 912 + k * 48; g += circle(c, 414, y - 9, 7, { fill: col }) + one(c, 434, y, l, 48, { fill: C.fg }); });
    s += when(v, g);
  });
  s += foot(c, t, 1010 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the insurer's statement, line by line ──────────────────────────────
// constructed: seven lines on each side, in a different order; counts for the whole month in BCOUNT
const BL = [['A-77310', 'Q-2207'], ['A-80122', 'Q-2210'], ['A-80540', 'Q-2214'], ['A-81003', 'Q-2219'], ['A-81277', 'Q-2221'], ['A-81950', 'Q-2230'], ['A-82004', 'Q-2233']];
const BR = [['A-77310', 'Q-2207'], ['A-80122', 'Q-2210'], ['A-81277', 'Q-2221'], ['A-80540', 'Q-2214'], ['A-81600', 'Q-2226'], ['A-81950', 'Q-2230'], ['A-82004', 'Q-2233']];
const PAIRS = [[0, 0, 'ok'], [1, 1, 'ok'], [2, 3, 'ok'], [4, 2, 'ok'], [6, 6, 'ok'], [5, 5, 'diff']];
export const BCOUNT = [202, 1, 9, 2]; // 202 + 1 + 9 = 212 lines on the statement; 202 + 1 + 2 = 205 at the office

export function bordereau(t, rtl) {
  const c = ctx(rtl); const P = 'ctb'; const H = 1380; const T = 16;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  keys.push(`@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}`);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  const LX0 = 104; const RX0 = 696; const CW = 400; const RH = 58; const RY = (k) => 296 + k * 76;
  s += rect(c, 80, 206, 1040, 630, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += one(c, LX0, 262, t.leftTitle, 26, { size: 30, fill: C.fg, weight: 500 }) + one(c, RX0, 262, t.rightTitle, 26, { size: 30, fill: C.fg, weight: 500 });
  const row = (x, k, [pol, q], o = {}) => rect(c, x, RY(k), CW, RH, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, x + 18, RY(k) + 39, fig(c, `${pol} · ${q}`), 17, { fill: C.fg70, ...o });
  const tag = (x, k, col) => rect(c, x + 242, RY(k) + 9, 148, 40, { fill: tint(col, 0.18), stroke: col, sw: 2, r: 20 }) + mid(c, x + 316, RY(k) + 38, t.tag, 10, { fill: col, weight: 500 });
  BL.forEach((r, k) => { s += row(LX0, k, r); });
  BR.forEach((r, k) => { s += row(RX0, k, r); });
  PAIRS.forEach(([l, r, kind], i) => {
    const col = kind === 'ok' ? TEAL : CORAL; const y1 = RY(l) + RH / 2; const y2 = RY(r) + RH / 2;
    let g = seg(c, LX0 + CW, y1, RX0, y2, col, 3) + circle(c, LX0 + CW, y1, 6, { fill: col }) + circle(c, RX0, y2, 6, { fill: col })
      + rect(c, LX0, RY(l), CW, RH, { fill: 'none', stroke: col, sw: kind === 'ok' ? 2 : 3, r: 10 }) + rect(c, RX0, RY(r), CW, RH, { fill: 'none', stroke: col, sw: kind === 'ok' ? 2 : 3, r: 10 });
    if (kind === 'diff') g += tag(LX0, l, CORAL) + tag(RX0, r, CORAL);
    s += mv(P, at(`p${i}`, kind === 'ok' ? 6 + i * 7 : 56), g, '', ` data-pair="${BL[l][1]}" data-match="${kind}"`);
  });
  s += mv(P, at('xl', 44), `<g class="${P}-mv" style="animation:${P}-blink 1.6s ease-in-out infinite">${rect(c, LX0, RY(3), CW, RH, { fill: 'none', stroke: ROSE, sw: 3, r: 10 })}</g>` + tag(LX0, 3, ROSE), '', ' data-only="statement" data-receipt="Q-2219"');
  s += mv(P, at('xr', 50), `<g class="${P}-mv" style="animation:${P}-blink 1.6s ease-in-out infinite">${rect(c, RX0, RY(4), CW, RH, { fill: 'none', stroke: ROSE, sw: 3, r: 10 })}</g>` + tag(RX0, 4, ROSE), '', ' data-only="office" data-receipt="Q-2226"');
  // the differences, one by one
  const EY = 860; const EC = [ROSE, ROSE, CORAL];
  s += rect(c, 80, EY, 1040, 212, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, EY + 46, t.excTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  t.exc.forEach((l, k) => { const y = EY + 100 + k * 46; s += circle(c, 122, y - 9, 9, { fill: 'none', stroke: EDGE, sw: 2 }) + mv(P, at(`e${k}`, 64 + k * 5), circle(c, 122, y - 9, 9, { fill: EC[k] }) + one(c, 146, y, l, 68, { fill: C.fg })); });
  // the month's counters
  const KY = 1096; const KC = [TEAL, CORAL, ROSE, LILAC];
  t.kinds.forEach((l, k) => {
    const x = 80 + k * 265; const col = KC[k];
    s += rect(c, x, KY, 245, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '6 6' });
    s += mv(P, at(`k${k}`, 80 + k * 3), rect(c, x, KY, 245, 150, { fill: tint(col, 0.08), stroke: col, sw: 2, r: 14 }) + say(c, x + 122, KY + 80, fig(c, BCOUNT[k]), { size: 56, font: 'serif', fill: col, anchor: 'middle' }) + mid(c, x + 122, KY + 126, l, 15, { fill: col }));
  });
  s += foot(c, t, KY + 150 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the claim file ─────────────────────────────────────────────────────
export const DOCS = ['declaration', 'constat', 'photos', 'permis', 'carte', 'devis'];
export const D_ON = ['declaration', 'constat', 'photos', 'permis'];
const DCOL = { declaration: SKY, constat: GOLD, photos: LILAC, permis: TEAL, carte: CORAL, devis: LIME };

export function sinistre(t, rtl, on0 = D_ON) {
  const c = ctx(rtl); const P = 'cts'; const H = 1130;
  const st0 = Object.fromEntries(DOCS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  for (let n = 0; n <= DOCS.length; n += 1) {
    const sels = [];
    for (let m = 0; m < 1 << DOCS.length; m += 1) {
      const on = DOCS.filter((_, i) => m & (1 << i));
      if (on.length !== n) continue;
      const off = DOCS.filter((k) => !on.includes(k));
      sels.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${P}-n${n}`);
    }
    css.push(`${sels.join(',')}{opacity:1}`);
  }
  const count = (ns, inner, extra = '') => `<g class="${P}-f ${P}-hid ${ns.map((n) => `${P}-n${n}`).join(' ')}"${extra} opacity="${ns.includes(on0.length) ? 1 : 0}">${inner}</g>`;
  const PART = [0, 1, 2, 3, 4, 5];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the folder and its six documents
  s += rect(c, 80, 206, 580, 640, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 254, t.folderTitle, 36, { size: 30, fill: C.fg, weight: 500 }) + one(c, 104, 294, t.folderSub, 40, { fill: C.fg55 });
  DOCS.forEach((key, i) => {
    const x = 104 + (i % 2) * 282; const y = 322 + Math.floor(i / 2) * 174; const col = DCOL[key]; const TW = 262; const TH = 158;
    const label = (fill) => put(c, x + 76, y + 52, t.docs[i], 172, 28, 2, 32, { fill, weight: 500 });
    s += rect(c, x, y, TW, TH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + DICON[key](c, x + 40, y + 50, tint(MIST, 0.45)) + label(C.fg70);
    s += state([], [key], one(c, x + 20, y + 136, t.missing, 16, { fill: ROSE }), ` data-doc="${key}" data-received="0"`);
    s += state([key], [], rect(c, x, y, TW, TH, { fill: tint(col, 0.12), stroke: col, sw: 2, r: 12 }) + DICON[key](c, x + 40, y + 50, col) + label(C.fg)
      + circle(c, x + TW - 28, y + TH - 32, 15, { fill: LIME }) + tick(c, x + TW - 28, y + TH - 32, DEEP, 3, 0.5) + one(c, x + 20, y + 136, t.got[i], 14, { fill: LIME }), ` data-doc="${key}" data-received="1"`);
  });
  // the ring of six parts and the steps of the file
  const RX = 905; const RY0 = 392; const RR = 112;
  const arcSeg = (i, col) => `<path d="${pts(c, arc(RX, RY0, RR, 90 - i * 60 - 4, 90 - (i + 1) * 60 + 4, 14))}" fill="none" stroke="${col}" stroke-width="24" stroke-linecap="butt"/>`;
  s += rect(c, 690, 206, 430, 640, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  DOCS.forEach((key, i) => { s += arcSeg(i, EDGE) + state([key], [], arcSeg(i, DCOL[key])); });
  for (let n = 0; n <= DOCS.length; n += 1) s += count([n], say(c, RX, RY0 + 20, fig(c, `${n} / 6`), { size: 56, font: 'serif', fill: n === 6 ? LIME : GOLD, anchor: 'middle' }), ` data-documents="${n}"`);
  s += mid(c, RX, 556, t.ringLabel, 20, { fill: C.fg55 });
  const SX = 714;
  const stepRow = (y, col, label, filled) => circle(c, SX + 14, y - 9, 13, filled ? { fill: col } : { fill: 'none', stroke: col, sw: 3 }) + one(c, SX + 40, y, label, 25, { fill: filled ? C.fg : C.fg70 });
  s += stepRow(612, LIME, t.steps.declared, true);
  s += count([6], stepRow(670, LIME, t.steps.full, true)) + count(PART, stepRow(670, GOLD, t.steps.part, false));
  s += count([6], stepRow(728, TEAL, t.steps.ready, true)) + count(PART, stepRow(728, ROSE, t.steps.blocked, false) + padlock(c, 1078, 718, ROSE, 0.7));
  s += stepRow(786, STEEL, t.steps.later, false);
  // the next step
  const NY2 = 870;
  s += rect(c, 80, NY2, 1040, 136, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += count(PART, one(c, 104, NY2 + 54, t.next.part[0], 72, { fill: ROSE, weight: 500 }) + one(c, 104, NY2 + 102, t.next.part[1], 72, { fill: C.fg70 }));
  s += count([6], one(c, 104, NY2 + 54, t.next.full[0], 72, { fill: LIME, weight: 500 }) + one(c, 104, NY2 + 102, t.next.full[1], 72, { fill: C.fg70 }));
  s += foot(c, t, NY2 + 136 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function echeancesControls(locale) {
  const t = words(locale).echeances;
  return { type: 'range', label: t.label, min: 0, max: EV.length - 1, step: 1, default: E_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
export function quittanceControls(locale) {
  const t = words(locale).quittance;
  return { type: 'choice', label: t.label, default: Q_DEF, options: QS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function sinistreControls(locale) {
  const t = words(locale).sinistre;
  return { type: 'toggles', label: t.label, options: DOCS.map((value, i) => ({ value, label: t.options[i], on: D_ON.includes(value) })), readout: (st) => t.say(st, DOCS) };
}
