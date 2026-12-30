// Bespoke animated figures for the 2027 post "Logiciel vétérinaire en Algérie" (software for a veterinary practice or
// clinic: the owner's and the animal's records, the visit written once, the diary, reminders set by the vet, stock by
// batch and expiry date, invoices and farm accounts, farm visits on a phone with no network).
//  coverArt(): the cover; a record card with a cat, a dog and a sheep, and three message bubbles of what the software
//              keeps.
//  fiches():   reader-driven range (data-v, 40 to 320, step 40): a wall of record cards, one card per animal followed
//              by the practice, forty cards per block. Four cards per block carry a mark for a reminder due this month
//              (answered, sent with no answer yet, forgotten) = SPLIT per block, an assumption of the drawing. Four
//              counters drawn as calendar pages = counts(v). A drawer of paper cards that holds up to DRAWER animals and
//              overflows beyond. A panel says what the drawer still tells at that size.
//  visite():   reader-driven choice (data-choice): three visits (a pet at the practice, a home visit, a farm round). A
//              scene for each, then four lanes (where the note is written, what leaves the stock, when the invoice
//              appears, when the reminder appears) on three moments (during the visit, back that evening, on the date
//              chosen by the vet or the practice).
//  circuit():  reader-driven toggles (data-t-*): the visit sheet in the middle and six places it feeds (the animal's
//              record, the stock, the invoice, the reminder, the owner's space, the dashboard). A place that is on gets
//              a running line from the sheet; a place that is off gets a cut line and says where it is typed again
//              later. Three places are on at the start, so the figure reads untouched.
// Nothing here is a measurement: no price, no currency, no interval, no rate, no dose, no treatment, no vaccination
// schedule, no named product, drug, device or brand, and nothing about what a law or an authority asks of a
// veterinarian. Coordinates are logical and mirrored for Arabic; shapes are drawn around the mirrored point, never
// flipped as a block. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './veterinaire-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11161C';
const DEEP = '#080B0E';
const EDGE = '#3E4854';
const MIST = '#B8C4D0';
const MILK = '#F1F5F8';
const MINT = '#5FE0B5';
const SKY = '#7FC8FF';
const CORAL = '#FF8C7A';
const AMBER = '#F2B544';
const LILAC = '#C6A8FF';
const PINK = '#FF9EC7';
const LIME = '#B5E86A';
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
const ell = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__vtOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__vtOver) globalThis.__vtOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// letters that take room on the line: direction marks and Arabic short-vowel signs take none
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
// one centred line of at most `chars` characters: reported when longer
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__vtOver) globalThis.__vtOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
// one line that starts at x and must hold in `chars` characters: reported when longer
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__vtOver) globalThis.__vtOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: SKY });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);

// ── friendly animals, seen from the front and drawn around a point ────────
const cat = (c, x, y, col, k = 1) => {
  const ear = (s) => poly(c, [[x + s * 20 * k, y - 30 * k], [x + s * 17 * k, y - 56 * k], [x + s * 3 * k, y - 40 * k]], { fill: col });
  return `<path d="M ${r1(c.X(x + 22 * k))} ${r1(y + 40 * k)} Q ${r1(c.X(x + 56 * k))} ${r1(y + 34 * k)} ${r1(c.X(x + 44 * k))} ${r1(y - 2 * k)}" fill="none" stroke="${col}" stroke-width="${r1(7 * k)}" stroke-linecap="round"/>`
    + ell(c, x, y + 22 * k, 27 * k, 31 * k, col) + ear(-1) + ear(1) + circle(c, x, y - 24 * k, r1(23 * k), { fill: col })
    + circle(c, x - 8 * k, y - 27 * k, r1(3.2 * k), { fill: DEEP }) + circle(c, x + 8 * k, y - 27 * k, r1(3.2 * k), { fill: DEEP })
    + poly(c, [[x - 4 * k, y - 18 * k], [x + 4 * k, y - 18 * k], [x, y - 13 * k]], { fill: tint(DEEP, 0.7) });
};
const dog = (c, x, y, col, k = 1, wag = '') => {
  const tail = `<path d="M ${r1(c.X(x - 26 * k))} ${r1(y + 40 * k)} Q ${r1(c.X(x - 54 * k))} ${r1(y + 30 * k)} ${r1(c.X(x - 50 * k))} ${r1(y + 6 * k)}" fill="none" stroke="${col}" stroke-width="${r1(8 * k)}" stroke-linecap="round"/>`;
  return (wag ? `<g ${wag}>${tail}</g>` : tail) + ell(c, x, y + 24 * k, 31 * k, 33 * k, col)
    + circle(c, x, y - 22 * k, r1(25 * k), { fill: col }) + ell(c, x - 25 * k, y - 16 * k, 9 * k, 19 * k, tint(DEEP, 0.35)) + ell(c, x + 25 * k, y - 16 * k, 9 * k, 19 * k, tint(DEEP, 0.35))
    + ell(c, x, y - 11 * k, 13 * k, 10 * k, MILK) + circle(c, x, y - 15 * k, r1(4.5 * k), { fill: DEEP })
    + circle(c, x - 9 * k, y - 29 * k, r1(3.2 * k), { fill: DEEP }) + circle(c, x + 9 * k, y - 29 * k, r1(3.2 * k), { fill: DEEP });
};
const sheep = (c, x, y, col, k = 1) => {
  let g = seg(c, x - 10 * k, y + 22 * k, x - 10 * k, y + 42 * k, MIST, 6 * k) + seg(c, x + 10 * k, y + 22 * k, x + 10 * k, y + 42 * k, MIST, 6 * k);
  [[-20, 4, 17], [20, 4, 17], [0, -12, 19], [0, 14, 19], [-12, -4, 16], [12, -4, 16]].forEach(([dx, dy, r]) => { g += circle(c, x + dx * k, y + dy * k, r1(r * k), { fill: col }); });
  return g + ell(c, x - 15 * k, y - 10 * k, 9 * k, 4.5 * k, tint(DEEP, 0.75)) + ell(c, x + 15 * k, y - 10 * k, 9 * k, 4.5 * k, tint(DEEP, 0.75))
    + ell(c, x, y - 2 * k, 10 * k, 15 * k, tint(DEEP, 0.78)) + circle(c, x - 4 * k, y - 6 * k, r1(2.2 * k), { fill: MILK }) + circle(c, x + 4 * k, y - 6 * k, r1(2.2 * k), { fill: MILK });
};
// a calendar page: two rings, a coloured band, a number under it
const page = (c, x, y, w, h, col) => rect(c, x, y, w, h, { fill: tint(col, 0.08), stroke: col, sw: 3, r: 10 }) + rect(c, x, y, w, 26, { fill: col, stroke: 'none', r: 10 })
  + circle(c, x + w * 0.3, y + 4, 6, { fill: DEEP, stroke: col, sw: 3 }) + circle(c, x + w * 0.7, y + 4, 6, { fill: DEEP, stroke: col, sw: 3 });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'vtk'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: SKY }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the animal's record: a card with its tab, a cat, three lines and the next date set by the vet
  s += rect(c, 80, 392, 108, 22, { fill: SKY, stroke: 'none', r: 6 }) + rect(c, 80, 404, 250, 228, { fill: PANEL, stroke: SKY, sw: 3, r: 14 });
  s += cat(c, 148, 486, MIST, 0.9);
  [452, 486, 520].forEach((y, q) => { s += seg(c, 210, y, 300 - q * 18, y, tint(MILK, 0.5), 5); });
  s += rect(c, 100, 566, 210, 48, { fill: tint(LILAC, 0.14), stroke: LILAC, sw: 2, r: 24 }) + circle(c, 126, 590, 9, { fill: LILAC })
    + `<g class="${P}-mv" style="animation:${P}-beat 1.8s ease-in-out infinite">${circle(c, 126, 590, 16, { fill: 'none', stroke: LILAC, sw: 2 })}</g>` + one(c, 148, 600, t.cardDate, 11, { fill: LILAC, weight: 500 });
  // a dog and a sheep: the practice in town and the farm round
  s += dog(c, 418, 540, AMBER, 1.05, `class="${P}-mv" style="transform-box:fill-box;transform-origin:${rtl ? 'left' : 'right'} bottom;animation:${P}-wag 1.1s ease-in-out infinite"`);
  s += sheep(c, 540, 566, MILK, 1.05);
  // three message bubbles of what the software keeps, appearing one after the other
  const KC = [SKY, AMBER, MINT];
  t.chips.forEach((label, i) => {
    const y = 404 + i * 78;
    s += `<g class="${P}-mv" style="animation:${P}-in 6s ease-in-out ${(i * 0.6).toFixed(1)}s infinite">`
      + rect(c, 626, y, 494, 60, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 18 }) + poly(c, [[646, y + 60], [662, y + 60], [646, y + 76]], { fill: KC[i] })
      + circle(c, 656, y + 30, 8, { fill: KC[i] }) + one(c, 680, y + 40, label, 30, { fill: C.fg, weight: 500 }) + '</g>';
  });
  return s + `<style>@keyframes ${P}-beat{0%,100%{opacity:.2}50%{opacity:1}}@keyframes ${P}-wag{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}@keyframes ${P}-in{0%,8%{opacity:.35}18%,100%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. a wall of record cards ─────────────────────────────────────────────
export const A_MIN = 40;
export const A_MAX = 320;
export const A_STEP = 40;
const A_DEF = 120;
export const SIZES = Array.from({ length: (A_MAX - A_MIN) / A_STEP + 1 }, (_, q) => A_MIN + q * A_STEP);
export const PER_BLOCK = 40; // cards drawn in one block (two rows of twenty)
export const DRAWER = 80; // constructed: up to this many animals, one well-kept drawer of paper cards is enough
// constructed: the reminders due this month in one block of forty animals (an assumption of the drawing, not a
// measurement, not a normal value and not a target)
export const SPLIT = { answered: 2, sent: 1, forgotten: 1 };
const DUE = SPLIT.answered + SPLIT.sent + SPLIT.forgotten;
export const counts = (v) => { const k = v / PER_BLOCK; return { blocks: k, due: DUE * k, answered: SPLIT.answered * k, sent: SPLIT.sent * k, forgotten: SPLIT.forgotten * k, none: (PER_BLOCK - DUE) * k, easy: v <= DRAWER }; };
const MARK = ['answered', 'answered', 'sent', 'forgotten'];
const MCOL = { answered: MINT, sent: SKY, forgotten: CORAL, due: AMBER, none: MIST };
// where the four marked cards sit in a block (they move from block to block so the wall does not look ruled)
export const marksOf = (b) => {
  const taken = []; let p = (5 + b * 13) % PER_BLOCK;
  MARK.forEach((_, q) => { p = (p + [0, 17, 9, 11][q] + b * 3) % PER_BLOCK; while (taken.includes(p)) p = (p + 1) % PER_BLOCK; taken.push(p); });
  return taken;
};

export function fiches(t, rtl, v0 = A_DEF) {
  const c = ctx(rtl); const P = 'vtf'; const H = 1336;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.2}}@keyframes ${P}-pulse{0%,100%{opacity:.45}50%{opacity:1}}@keyframes ${P}-tilt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = counts(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-animals-followed="${v}" data-reminders-due-this-month="${k.due}" data-answered="${k.answered}" data-sent-no-answer-yet="${k.sent}" data-forgotten="${k.forgotten}" data-split-is-an-assumption-of-the-drawing="1"`); });
  // what the marks mean, named once
  ['answered', 'sent', 'forgotten', 'none'].forEach((st, q) => {
    const x = 80 + q * 262;
    s += rect(c, x, 210, 42, 24, st === 'none' ? { fill: tint(MIST, 0.07), stroke: MIST, sw: 1.5, r: 4 } : { fill: MCOL[st], stroke: 'none', r: 4 }) + one(c, x + 56, 232, t.states[q], 15, { fill: MCOL[st] });
  });
  // the wall: twenty cards a row, two rows a block
  const X0 = 80; const Y0 = 262; const CW = 42; const CH = 24; const PX = 52; const PY = 30;
  const cardAt = (b, j) => [X0 + (j % 20) * PX, Y0 + (2 * b + Math.floor(j / 20)) * PY];
  const outline = (x, y) => { const X = c.rtl ? 1200 - x - CW : x; return `M ${X} ${y} h ${CW} v ${CH} h ${-CW} Z `; };
  const nb = A_MAX / PER_BLOCK;
  for (let b = 0; b < nb; b += 1) {
    const marks = marksOf(b); let plain = ''; let lines = ''; let empty = ''; let marked = '';
    for (let j = 0; j < PER_BLOCK; j += 1) {
      const [x, y] = cardAt(b, j);
      empty += outline(x, y);
      const m = marks.indexOf(j);
      if (m < 0) { plain += outline(x, y); const X1 = c.X(x + 8); const X2 = c.X(x + 28); lines += `M ${r1(X1)} ${y + 15} L ${r1(X2)} ${y + 15} `; continue; }
      const st = MARK[m]; const card = rect(c, x, y, CW, CH, { fill: MCOL[st], stroke: 'none', r: 4 });
      if (st === 'answered') marked += card + tick(c, x + CW / 2, y + 12, DEEP, 3, 0.55);
      else if (st === 'sent') marked += `<g class="${P}-mv" style="animation:${P}-pulse ${(1.6 + (b % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${card}</g>`;
      else marked += `<g class="${P}-mv" style="animation:${P}-blink ${(1.2 + (b % 4) * 0.2).toFixed(1)}s ease-in-out infinite">${card}${cross(c, x + CW / 2, y + 12, DEEP, 5, 3)}</g>`;
    }
    s += at(SIZES.filter((v) => counts(v).blocks <= b), `<path d="${empty}" fill="none" stroke="${EDGE}" stroke-width="1.5" stroke-dasharray="4 5"/>`, ` data-block="${b + 1}" data-in-use="0"`);
    s += at(SIZES.filter((v) => counts(v).blocks > b), `<path d="${plain}" fill="${tint(MIST, 0.07)}" stroke="${MIST}" stroke-width="1.5"/><path d="${lines}" stroke="${tint(MIST, 0.55)}" stroke-width="3" stroke-linecap="round"/>${marked}`,
      ` data-block="${b + 1}" data-in-use="1" data-cards="${PER_BLOCK}" data-answered="${SPLIT.answered}" data-sent="${SPLIT.sent}" data-forgotten="${SPLIT.forgotten}"`);
  }
  // four counters, each drawn as a calendar page
  const CY = 784;
  ['due', 'answered', 'sent', 'forgotten'].forEach((st, j) => {
    const x = 80 + j * 212; const col = MCOL[st];
    s += page(c, x, CY, 150, 104, col);
    SIZES.forEach((v) => { s += at([v], say(c, x + 75, CY + 86, fig(c, counts(v)[st]), { size: 46, font: 'serif', fill: col, anchor: 'middle' })); });
    s += one(c, x, CY + 134, t.kinds[j], 14, { fill: col });
  });
  // the drawer of paper cards: it holds, then it overflows
  const drawer = (col) => rect(c, 956, CY + 40, 156, 64, { fill: DEEP, stroke: col, sw: 3, r: 6 }) + rect(c, 1010, CY + 64, 48, 12, { fill: col, stroke: 'none', r: 6 });
  const tops = [0, 1, 2, 3, 4].map((q) => rect(c, 968 + q * 27, CY + 22, 22, 20, { fill: tint(MILK, 0.2), stroke: MIST, sw: 1.5, r: 3 })).join('');
  s += at(SIZES.filter((v) => counts(v).easy), tops + drawer(MINT) + circle(c, 1100, CY + 12, 15, { fill: MINT }) + tick(c, 1100, CY + 12, DEEP, 4, 0.8) + mid(c, 1034, CY + 134, t.drawer(true), 14, { fill: MINT }), ' data-drawer-is-enough="1"');
  const spill = [[960, CY + 2, -18], [996, CY - 8, 8], [1036, CY + 4, -6], [1074, CY - 4, 14]].map(([x, y, a]) => `<rect x="${r1(c.rtl ? 1200 - x - 26 : x)}" y="${y}" width="26" height="40" rx="3" fill="${tint(MILK, 0.2)}" stroke="${MIST}" stroke-width="1.5" transform="rotate(${c.rtl ? -a : a} ${r1(c.X(x + 13))} ${y + 20})"/>`).join('');
  s += at(SIZES.filter((v) => !counts(v).easy), spill + drawer(CORAL)
    + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-tilt 2.4s ease-in-out infinite">${circle(c, 1106, CY + 6, 16, { fill: CORAL })}${seg(c, 1106, CY - 3, 1106, CY + 9, DEEP, 4)}${circle(c, 1106, CY + 16, 2.5, { fill: DEEP })}</g>`
    + mid(c, 1034, CY + 134, t.drawer(false), 14, { fill: CORAL }), ' data-drawer-is-enough="0"');
  // what the drawer of paper cards still tells at that size
  const TY = 952;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: SKY, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.drawerLabel, 980, 28, 1, 0, { fill: SKY, weight: 500 });
  SIZES.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.drawers[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(SIZES.filter((v) => counts(v).easy), put(c, 112, TY + 204, t.fit(true), 980, 28, 1, 0, { fill: MINT }));
  s += at(SIZES.filter((v) => !counts(v).easy), put(c, 112, TY + 204, t.fit(false), 980, 28, 1, 0, { fill: CORAL }));
  s += foot(c, t, TY + 236 + 60);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. three visits, four lanes ───────────────────────────────────────────
export const VISITS = ['cabinet', 'domicile', 'elevage'];
const V_DEF = 'cabinet';
const VCOL = { cabinet: SKY, domicile: LILAC, elevage: MINT };
// on which moments each lane lights up: 0 during the visit, 1 back that evening, 2 on the chosen date
export const SLOTS = {
  cabinet: [[0], [0], [0], [2]],
  domicile: [[0], [0, 1], [0], [2]],
  elevage: [[0, 1], [0, 1], [0, 2], [2]],
};

export function visite(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'vtv'; const css = []; const H = 1350;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-32}}@keyframes ${P}-beat{0%,100%{opacity:.3}50%{opacity:1}}@keyframes ${P}-drive{0%{transform:translateX(0)}100%{transform:translateX(${rtl ? -760 : 760}px)}}@keyframes ${P}-wag{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}`);
  VISITS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => `<g class="${P}-f ${P}-hid ${vs.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  const beat = (inner, d = 1.8) => `<g class="${P}-mv" style="animation:${P}-beat ${d}s ease-in-out infinite">${inner}</g>`;
  VISITS.forEach((v, k) => { s += when([v], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-visit="${v}"`); });
  // the scene of each visit
  const SY = 206; const SH = 262;
  s += rect(c, 80, SY, 1040, SH, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const paw = (x, y, col) => circle(c, x, y + 6, 11, { fill: col }) + [[-12, -8], [-4, -14], [4, -14], [12, -8]].map(([dx, dy]) => circle(c, x + dx, y + dy, 4.5, { fill: col })).join('');
  const phone = (x, y, col, offline) => rect(c, x, y, 64, 108, { fill: DEEP, stroke: col, sw: 3, r: 12 }) + [0, 1, 2, 3].map((q) => seg(c, x + 14, y + 26 + q * 18, x + 50 - (q % 2) * 12, y + 26 + q * 18, tint(col, 0.7), 4)).join('')
    + (offline ? [0, 1, 2].map((q) => seg(c, x + 84 + q * 12, y + 26, x + 84 + q * 12, y + 26 - 8 - q * 8, MIST, 5)).join('') + seg(c, x + 78, y + 30, x + 116, y - 12, CORAL, 4) : '');
  const car = (x, y, col) => rect(c, x, y + 20, 150, 46, { fill: col, stroke: 'none', r: 14 }) + poly(c, [[x + 30, y + 22], [x + 48, y - 4], [x + 104, y - 4], [x + 124, y + 22]], { fill: col })
    + poly(c, [[x + 54, y + 18], [x + 60, y + 4], [x + 98, y + 4], [x + 106, y + 18]], { fill: tint(DEEP, 0.55) }) + circle(c, x + 36, y + 68, 15, { fill: DEEP, stroke: MIST, sw: 4 }) + circle(c, x + 114, y + 68, 15, { fill: DEEP, stroke: MIST, sw: 4 });
  const barn = (x, y, col) => poly(c, [[x - 56, y], [x - 56, y - 62], [x, y - 100], [x + 56, y - 62], [x + 56, y]], { fill: tint(col, 0.12), stroke: col, sw: 3 })
    + rect(c, x - 18, y - 46, 36, 46, { fill: 'none', stroke: col, sw: 3, r: 2 }) + seg(c, x - 18, y - 46, x + 18, y, col, 2) + seg(c, x + 18, y - 46, x - 18, y, col, 2);
  // a pet at the practice: the building with its paw sign, the dog on the table, the desk
  let g = rect(c, 120, 262, 220, 176, { fill: tint(SKY, 0.08), stroke: SKY, sw: 3, r: 6 }) + seg(c, 108, 262, 352, 262, SKY, 5) + rect(c, 204, 366, 52, 72, { fill: DEEP, stroke: SKY, sw: 3, r: 4 })
    + circle(c, 230, 312, 28, { fill: DEEP, stroke: SKY, sw: 3 }) + paw(230, 314, SKY);
  g += rect(c, 470, 404, 300, 14, { fill: MIST, stroke: 'none', r: 4 }) + seg(c, 500, 418, 500, 448, MIST, 6) + seg(c, 740, 418, 740, 448, MIST, 6);
  g += dog(c, 620, 352, AMBER, 0.95, `class="${P}-mv" style="transform-box:fill-box;transform-origin:${rtl ? 'left' : 'right'} bottom;animation:${P}-wag 1.1s ease-in-out infinite"`);
  g += rect(c, 860, 286, 150, 98, { fill: DEEP, stroke: SKY, sw: 3, r: 8 }) + [0, 1, 2].map((q) => seg(c, 880, 312 + q * 22, 990 - q * 24, 312 + q * 22, tint(SKY, 0.7), 5)).join('') + seg(c, 935, 384, 935, 412, SKY, 5) + rect(c, 870, 412, 130, 14, { fill: SKY, stroke: 'none', r: 4 });
  g += rect(c, 1036, 300, 60, 126, { fill: 'none', stroke: AMBER, sw: 3, r: 4 }) + [0, 1, 2].map((q) => seg(c, 1036, 342 + q * 40, 1096, 342 + q * 40, AMBER, 2) + rect(c, 1046, 318 + q * 40, 14, 22, { fill: AMBER, stroke: 'none', r: 2 }) + rect(c, 1068, 322 + q * 40, 14, 18, { fill: tint(AMBER, 0.6), stroke: 'none', r: 2 })).join('');
  s += when(['cabinet'], g, ' data-scene="a-pet-at-the-practice"');
  // a home visit: the house with a cat at the window, the car with its bag, the note on the phone
  g = poly(c, [[110, 440], [110, 320], [230, 250], [350, 320], [350, 440]], { fill: tint(LILAC, 0.08), stroke: LILAC, sw: 3 }) + rect(c, 140, 330, 120, 96, { fill: DEEP, stroke: LILAC, sw: 3, r: 4 }) + cat(c, 200, 384, MIST, 0.62) + rect(c, 286, 366, 44, 74, { fill: DEEP, stroke: LILAC, sw: 3, r: 4 });
  g += car(440, 352, tint(LILAC, 0.85)) + rect(c, 660, 380, 96, 60, { fill: tint(AMBER, 0.15), stroke: AMBER, sw: 3, r: 8 }) + `<path d="M ${r1(c.X(686))} 380 Q ${r1(c.X(708))} 356 ${r1(c.X(730))} 380" fill="none" stroke="${AMBER}" stroke-width="4"/>` + seg(c, 696, 410, 720, 410, AMBER, 4) + seg(c, 708, 398, 708, 422, AMBER, 4);
  g += phone(830, 300, LILAC, false) + beat(circle(c, 862, 290, 8, { fill: LILAC })) + `<g class="${P}-mv" style="animation:${P}-run 1.4s linear infinite">${seg(c, 904, 354, 1080, 354, LILAC, 3, ' stroke-dasharray="6 8"')}</g>` + circle(c, 1086, 354, 12, { fill: LILAC });
  s += when(['domicile'], g, ' data-scene="a-home-visit"');
  // a farm round: three farms on the road, sheep, the car going from one to the next, no network on the way
  g = seg(c, 100, 430, 1100, 430, EDGE, 6) + seg(c, 100, 430, 1100, 430, MIST, 2, ' stroke-dasharray="14 16"');
  [200, 560, 920].forEach((x, q) => { g += barn(x, 410, MINT) + sheep(c, x + 88, 382, MILK, 0.55) + sheep(c, x + 128, 392, MILK, 0.5) + say(c, x, 270, fig(c, q + 1), { size: 30, anchor: 'middle', fill: MINT, weight: 500 }); });
  g += `<g class="${P}-mv" style="animation:${P}-drive 9s linear infinite">${car(70, 384, AMBER)}</g>`;
  g += phone(1000, 222, MINT, true);
  s += when(['elevage'], g, ' data-scene="a-farm-round" data-network="none-on-the-way"');
  // three moments, four lanes
  const CX = [520, 760, 1000]; const HY = 512;
  CX.forEach((x, q) => { s += mid(c, x, HY, t.moments[q], 18, { fill: C.fg70 }); });
  s += seg(c, 400, HY + 16, 1120, HY + 16, EDGE, 2);
  const RY = 544; const PITCH = 172;
  t.lanes.forEach((label, i) => {
    const y = RY + i * PITCH;
    s += put(c, 80, y + 36, label, 300, 28, 2, 36, { fill: C.fg, weight: 500 });
    s += seg(c, 410, y + 26, 1110, y + 26, tint(MIST, 0.25), 3);
    CX.forEach((x) => { s += circle(c, x, y + 26, 15, { fill: DEEP, stroke: EDGE, sw: 3 }); });
    VISITS.forEach((v, k) => {
      const sl = SLOTS[v][i]; const col = VCOL[v]; let lit = '';
      if (sl.length > 1) lit += `<g class="${P}-mv" style="animation:${P}-run 1.3s linear infinite">${seg(c, CX[sl[0]] + 18, y + 26, CX[sl[sl.length - 1]] - 18, y + 26, col, 5, ' stroke-dasharray="10 8"')}</g>`;
      sl.forEach((q, n) => { lit += n === sl.length - 1 ? beat(circle(c, CX[q], y + 26, 15, { fill: col })) + circle(c, CX[q], y + 26, 24, { fill: 'none', stroke: col, sw: 2 }) : circle(c, CX[q], y + 26, 15, { fill: col }); });
      lit += put(c, 410, y + 86, t.says[k][i], 710, 28, 2, 38, { fill: C.fg });
      s += when([v], lit, ` data-lane="${['where-the-note-is-written', 'what-leaves-the-stock', 'when-the-invoice-appears', 'when-the-reminder-appears'][i]}" data-moments="${sl.join(',')}"`);
    });
  });
  s += foot(c, t, RY + 4 * PITCH + 38);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the visit sheet and the six places it feeds ────────────────────────
export const FEEDS = ['fiche', 'stock', 'facture', 'rappel', 'espace', 'tableau'];
export const F_ON = ['fiche', 'stock', 'rappel'];
const FCOL = { fiche: SKY, stock: AMBER, facture: MINT, rappel: LILAC, espace: PINK, tableau: LIME };

export function circuit(t, rtl, on0 = F_ON) {
  const c = ctx(rtl); const P = 'vtc'; const css = []; const H = 1296;
  const st0 = Object.fromEntries(FEEDS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  const allOn = FEEDS.map((k) => `[data-t-${k}]`).join('');
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}div${allOn}>svg .${P}-all{opacity:1}div${allOn}>svg .${P}-notall{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-beat{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-sign{0%{stroke-dashoffset:220}60%,100%{stroke-dashoffset:0}}`);
  FEEDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-place="${k}" data-fed-by-the-visit="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-place="${k}" data-fed-by-the-visit="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  const every = FEEDS.every((k) => st0[k]);
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the visit sheet, written once
  const SX = 460; const SW = 280; const SY = 226; const SHH = 420;
  s += rect(c, SX, SY, SW, SHH, { fill: tint(MILK, 0.05), stroke: MILK, sw: 3, r: 14 }) + dog(c, SX + 46, SY + 66, AMBER, 0.62) + one(c, SX + 92, SY + 66, t.sheet, 13, { fill: C.fg, weight: 500 });
  t.fields.forEach((f, q) => {
    const y = SY + 128 + q * 52;
    s += one(c, SX + 24, y, f, 16, { fill: C.fg70 }) + seg(c, SX + 24, y + 14, SX + SW - 24, y + 14, tint(MIST, 0.25), 2);
  });
  s += `<path class="${P}-mv" d="M ${r1(c.X(SX + 40))} ${SY + SHH - 34} q ${c.rtl ? -20 : 20} -26 ${c.rtl ? -40 : 40} 0 t ${c.rtl ? -40 : 40} 0 t ${c.rtl ? -40 : 40} 0 t ${c.rtl ? -36 : 36} -6" fill="none" stroke="${SKY}" stroke-width="4" stroke-linecap="round" stroke-dasharray="220" style="animation:${P}-sign 3.2s ease-in-out infinite"/>`;
  // six places around it
  const BW = 300; const BH = 120; const BY = [226, 376, 526];
  const place = (i) => { const left = i < 3; const x = left ? 80 : 820; const y = BY[i % 3]; return { x, y, yc: y + BH / 2, left }; };
  FEEDS.forEach((k, i) => {
    const { x, y, yc, left } = place(i); const col = FCOL[k];
    const ax = left ? SX : SX + SW; const bx = left ? x + BW : x; const dir = left ? -1 : 1;
    const sy = SY + 92 + (i % 3) * 120;
    const head = poly(c, [[bx - dir * 14, yc - 9], [bx, yc], [bx - dir * 14, yc + 9]], { fill: col });
    const wire = `M ${r1(c.X(ax))} ${sy} C ${r1(c.X(ax + dir * 40))} ${sy} ${r1(c.X(bx - dir * 40))} ${yc} ${r1(c.X(bx - dir * 14))} ${yc}`;
    s += on(k, `<path class="${P}-mv" d="${wire}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="9 7" style="animation:${P}-run 1.2s linear infinite"/>` + head + circle(c, ax, sy, 7, { fill: col })
      + rect(c, x, y, BW, BH, { fill: tint(col, 0.1), stroke: col, sw: 3, r: 14 }) + rect(c, left ? x : x + BW - 10, y, 10, BH, { fill: col, stroke: 'none', r: 5 })
      + one(c, x + 28, y + 50, t.places[i], 19, { fill: C.fg, weight: 500 }) + one(c, x + 28, y + 94, t.fed[i], 20, { fill: col }));
    const mx = (ax + bx) / 2;
    s += off(k, `<path d="${wire}" fill="none" stroke="${EDGE}" stroke-width="3" stroke-dasharray="3 9"/>` + circle(c, mx, (sy + yc) / 2, 16, { fill: DEEP, stroke: CORAL, sw: 3 }) + cross(c, mx, (sy + yc) / 2, CORAL, 6, 3)
      + rect(c, x, y, BW, BH, { fill: 'none', stroke: MIST, sw: 2, r: 14, dash: '7 8' }) + one(c, x + 28, y + 50, t.places[i], 19, { fill: FAINT, weight: 500 }) + one(c, x + 28, y + 94, t.retyped[i], 20, { fill: CORAL }));
  });
  // what is written once, and what is typed a second time
  const TY = 690; const TH = 470;
  s += rect(c, 80, TY, 1040, TH, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, TH, { fill: SKY, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.panel, 980, 28, 1, 0, { fill: SKY, weight: 500 });
  FEEDS.forEach((k, i) => {
    const y = TY + 110 + i * 54;
    s += on(k, circle(c, 128, y - 9, 14, { fill: FCOL[k] }) + tick(c, 128, y - 9, DEEP, 3, 0.6) + put(c, 160, y, t.once[i], 950, 28, 1, 0, { fill: C.fg }));
    s += off(k, circle(c, 128, y - 9, 14, { fill: 'none', stroke: CORAL, sw: 3 }) + seg(c, 128, y - 9, 128, y - 17, CORAL, 3) + seg(c, 128, y - 9, 134, y - 5, CORAL, 3) + put(c, 160, y, t.twice[i], 950, 28, 1, 0, { fill: CORAL }));
  });
  const ly = TY + 110 + 6 * 54 + 14;
  s += `<g class="${P}-f ${P}-hid ${P}-all" data-everything-fed-by-the-visit="1" opacity="${every ? 1 : 0}">${put(c, 112, ly, t.allOn, 980, 28, 1, 0, { fill: MINT, weight: 500 })}</g>`;
  s += `<g class="${P}-f ${P}-sh ${P}-notall" data-everything-fed-by-the-visit="0" opacity="${every ? 0 : 1}">${put(c, 112, ly, t.notAll, 980, 28, 1, 0, { fill: C.fg70 })}</g>`;
  s += foot(c, t, TY + TH + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function fichesControls(locale) {
  const t = words(locale).fiches; const d = drawn(locale).fiches;
  return { type: 'range', label: t.label, min: A_MIN, max: A_MAX, step: A_STEP, default: A_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = counts(v); return t.say(v, k, d.drawers[SIZES.indexOf(v)], d.fit(k.easy)); } };
}
export function visiteControls(locale) {
  const t = words(locale).visite; const d = drawn(locale).visite;
  return { type: 'choice', label: t.label, default: V_DEF, options: VISITS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(VISITS.indexOf(v), d) };
}
export function circuitControls(locale) {
  const t = words(locale).circuit; const d = drawn(locale).circuit;
  return { type: 'toggles', label: t.label, options: FEEDS.map((value, i) => ({ value, label: t.options[i], on: F_ON.includes(value) })),
    readout: (st) => { const idx = FEEDS.map((_, i) => i); return t.say(idx.filter((i) => st[FEEDS[i]]), idx.filter((i) => !st[FEEDS[i]]), d); } };
}
