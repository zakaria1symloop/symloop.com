// Bespoke animated figures for the 2027 post "Logiciel hôpital et clinique en Algérie" (what a hospital information
// system does and how it is built). One file that grows along a stay, a bed map that outgrows a whiteboard, and a
// discharge invoice fed by pipes instead of paper slips.
//  coverArt():  the cover; the route of a stay (admission, ward, theatre, discharge), a wristband carrying the file
//               number, and a row of beds in four states.
//  dossier():   reader-driven choice (data-choice): four moments of a stay. A wristband moves along a route of four
//               stops; under it, one file is a stack of ten pages held by one spine. A page exists from the moment
//               FROM[i]; its tab names who wrote it = WRITERS[i]. A box compares the software (identity typed once)
//               with paper at the same moment = PAPER[m] (times copied, places holding sheets).
//  lits():      reader-driven range (data-v, 20 to 120, step 20): the number of beds. A ward is 20 beds on two rows;
//               each bed is free, occupied, leaving today or being cleaned = BEDS[i]. Four counters = counts(v), and a
//               whiteboard that says what it still knows at that size.
//  facture():   reader-driven toggles (data-t-*): which of six sources is charged to the stay automatically. A source
//               that is on runs through a pipe to the invoice screen; one that is off stops at a paper slip. The two
//               totals = billed(state) and TOTAL - billed(state) are drawn for each of the 64 combinations.
// Every number is a constructed example; invoice amounts are units with no currency. Coordinates are logical and
// mirrored for Arabic; glyphs are drawn around the mirrored point, never flipped. Animation is CSS only. A state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity
// written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './hopital-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#111C24';
const EDGE = '#39505F';
const MIST = '#B4C6D2';
const FREE = '#6FE3A1';
const BLUE = '#7DC3FF';
const AMBER = '#FFD166';
const CORAL = '#FF8370';
const VIOLET = '#C9A2FF';
const TEAL = '#5FD6D0';
const CREAM = '#F4EFE1';
const BOARD = '#F3F1EA';
const INK = '#1B242B';
const INK2 = '#55616B';
const REDINK = '#B0362A';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const poly = (c, pts, o = {}) => `<path d="${pts.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__hpOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__hpOver) globalThis.__hpOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: BLUE });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── the route of a stay: four stops and a wristband ───────────────────────
export const MOMENTS = ['admission', 'service', 'bloc', 'sortie'];
const MCOL = { admission: BLUE, service: FREE, bloc: CORAL, sortie: AMBER };
// a wristband: a strap, a label that carries the file number, and a clasp; (x, y) is the centre, already logical
const band = (c, x, y, label, col) => rect(c, x - 110, y - 9, 220, 18, { fill: tint(col, 0.25), stroke: col, sw: 2, r: 9 })
  + rect(c, x - 78, y - 22, 156, 44, { fill: CREAM, stroke: col, sw: 3, r: 10 }) + say(c, x, y + 10, label, { size: 28, font: 'mono', fill: INK, anchor: 'middle', weight: 500 })
  + circle(c, x - 96, y, 4, { fill: col }) + circle(c, x + 96, y, 4, { fill: col });

// ── beds ──────────────────────────────────────────────────────────────────
// constructed: six wards of 20 beds; f = free, o = occupied, s = leaving today, n = being cleaned
export const WARD = 20;
export const BEDS = ['ooofoosoooonoofoooso', 'ofooosoonoooofooooof', 'foosoofooooonosofooo', 'ooffooonoofoooosoofo', 'oooosooofoonoooosnoo', 'osoooofooooooonoofoo'].join('');
const BCOL = { f: FREE, o: MIST, s: AMBER, n: BLUE };
const BNAME = { f: 'free', o: 'occupied', s: 'leaving-today', n: 'being-cleaned' };
export const counts = (v) => { const n = { f: 0, o: 0, s: 0, n: 0 }; for (let i = 0; i < v; i += 1) n[BEDS[i]] += 1; return n; };
export const wardFree = (w) => { let f = 0; for (let i = w * WARD; i < (w + 1) * WARD; i += 1) if (BEDS[i] === 'f') f += 1; return f; };
// beds whose state changes during the day: those leaving and those being cleaned
export const changes = (v) => { const n = counts(v); return n.s + n.n; };
const BW = 68; const BH = 44;
// one bed seen from above: a frame, a pillow at the head, a blanket when somebody is in it
const bed = (c, P, x, y, st, k = 0) => {
  const col = BCOL[st]; let g = '';
  if (st === 'f') g = rect(c, x, y, BW, BH, { fill: tint(col, 0.1), stroke: col, sw: 3, r: 9 }) + rect(c, x + 7, y + 9, 14, BH - 18, { fill: 'none', stroke: col, sw: 2, r: 5 });
  if (st === 'o') g = rect(c, x, y, BW, BH, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 9 }) + rect(c, x + 7, y + 9, 14, BH - 18, { fill: col, stroke: 'none', r: 5 }) + rect(c, x + 27, y + 7, BW - 34, BH - 14, { fill: tint(col, 0.5), stroke: 'none', r: 6 });
  if (st === 's') g = `<g class="${P}-mv" style="animation:${P}-blink 1.8s ease-in-out ${((k % 4) * 0.3).toFixed(1)}s infinite">${rect(c, x, y, BW, BH, { fill: tint(col, 0.2), stroke: col, sw: 3, r: 9, dash: '7 5' })}${rect(c, x + 7, y + 9, 14, BH - 18, { fill: col, stroke: 'none', r: 5 })}${rect(c, x + 27, y + 7, BW - 34, BH - 14, { fill: tint(col, 0.55), stroke: 'none', r: 6 })}</g>`;
  if (st === 'n') g = rect(c, x, y, BW, BH, { fill: 'none', stroke: col, sw: 3, r: 9 }) + `<g class="${P}-mv" style="animation:${P}-run 1.2s linear infinite">${seg(c, x + 12, y + BH - 11, x + BW - 12, y + 11, col, 5, ' stroke-dasharray="6 9"')}</g>`;
  return `<g data-bed="${k + 1}" data-state="${BNAME[st]}">${g}</g>`;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'hpc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: BLUE }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  s += say(c, 1120, 394, t.here, { size: 30, fill: FREE, anchor: 'end' });
  // the route of a stay, and the wristband at the second stop
  const SX = [150, 450, 750, 1050]; const PY = 492;
  s += seg(c, SX[0], PY, SX[3], PY, EDGE, 4);
  s += `<g class="${P}-mv" style="animation:${P}-run 1.4s linear infinite">${seg(c, SX[0], PY, SX[1], PY, FREE, 5, ' stroke-dasharray="10 12"')}</g>`;
  MOMENTS.forEach((m, k) => {
    s += circle(c, SX[k], PY, 16, { fill: k <= 1 ? MCOL[m] : PANEL, stroke: k <= 1 ? MCOL[m] : EDGE, sw: 3 });
    s += say(c, SX[k], PY + 56, t.stations[k], { size: 28, fill: k <= 1 ? C.fg : MIST, anchor: 'middle' });
  });
  s += band(c, SX[1], PY - 52, t.token, FREE);
  // a row of beds
  const ROW = 'ofoosoonofoo';
  for (let i = 0; i < ROW.length; i += 1) s += bed(c, P, 126 + i * 80, 590, ROW[i], i);
  return s + `<style>@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-22}}${calm(P)}</style></svg>`;
}

// ── 1. one stay, one file: who adds what ──────────────────────────────────
const M_DEF = 'service';
// constructed: who writes each of the ten pages, and from which moment the page exists
export const WRITERS = ['adm', 'adm', 'med', 'med', 'inf', 'lab', 'blo', 'pha', 'med', 'fac'];
export const FROM = [0, 0, 1, 1, 1, 1, 2, 2, 3, 3];
export const pagesAt = (m) => FROM.filter((f) => f <= MOMENTS.indexOf(m)).length;
// constructed: on paper at the same moment, [times the identity has been written, places that hold sheets]
export const PAPER = { admission: [1, 1], service: [2, 3], bloc: [3, 5], sortie: [4, 6] };
const WCOL = { adm: BLUE, med: AMBER, inf: FREE, lab: VIOLET, blo: CORAL, pha: TEAL, fac: CREAM };

export function dossier(t, rtl, m0 = M_DEF) {
  const c = ctx(rtl); const P = 'hpd'; const css = []; const H = 1740;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-halo{0%,100%{opacity:.15}50%{opacity:1}}`);
  MOMENTS.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  // a group shown for the listed moments
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  MOMENTS.forEach((m, k) => { s += when([m], put(c, 80, 178, t.sent[k], 1040, 28, 1, 0, { fill: MCOL[m] }), ` data-moment="${m}" data-pages-in-file="${pagesAt(m)}" data-identity-typed-in-software="1" data-identity-written-on-paper="${PAPER[m][0]}" data-places-holding-paper="${PAPER[m][1]}"`); });
  // the route: four stops, and the wristband above the stop of the moment
  const SX = [150, 450, 750, 1050]; const PY = 280;
  s += seg(c, SX[0], PY, SX[3], PY, EDGE, 4);
  MOMENTS.forEach((m, k) => {
    let inner = '';
    if (k > 0) inner += `<g class="${P}-mv" style="animation:${P}-run 1.4s linear infinite">${seg(c, SX[0], PY, SX[k], PY, MCOL[m], 5, ' stroke-dasharray="10 12"')}</g>`;
    for (let j = 0; j <= k; j += 1) inner += circle(c, SX[j], PY, 18, { fill: MCOL[MOMENTS[j]], stroke: MCOL[MOMENTS[j]], sw: 3 });
    inner += `<g class="${P}-mv" style="animation:${P}-halo 2.4s ease-in-out infinite">${circle(c, SX[k], PY, 28, { fill: 'none', stroke: MCOL[m], sw: 3 })}</g>`;
    inner += band(c, SX[k], PY - 54, t.token, MCOL[m]);
    s += when([m], inner);
  });
  MOMENTS.forEach((m, k) => {
    s += circle(c, SX[k], PY, 18, { fill: 'none', stroke: EDGE, sw: 3 });
    s += when(MOMENTS.slice(0, k), say(c, SX[k], PY + 62, t.stations[k], { size: 28, fill: MIST, anchor: 'middle' }));
    s += when(MOMENTS.slice(k), say(c, SX[k], PY + 62, t.stations[k], { size: 28, fill: C.fg, anchor: 'middle', weight: 500 }));
  });
  // the file: a head, a spine, ten pages
  const FY = 372; const PY0 = 446; const PH = 96;
  s += rect(c, 80, FY, 1040, 60, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + say(c, 108, FY + 40, t.fileHead, { size: 30, fill: C.fg, weight: 500 });
  MOMENTS.forEach((m) => { s += when([m], say(c, 1096, FY + 40, t.count(pagesAt(m)), { size: 28, fill: MCOL[m], anchor: 'end' })); });
  s += rect(c, 80, PY0, 20, 10 * PH - 12, { fill: 'none', stroke: EDGE, sw: 2, r: 10 });
  MOMENTS.forEach((m) => { s += when([m], rect(c, 80, PY0, 20, pagesAt(m) * PH - 12, { fill: MCOL[m], stroke: 'none', r: 10 })); });
  t.pages.forEach(([head, body, who, where], i) => {
    const y = PY0 + i * PH; const col = WCOL[WRITERS[i]];
    const inMs = MOMENTS.filter((_, k) => k >= FROM[i]); const outMs = MOMENTS.filter((_, k) => k < FROM[i]);
    s += when(inMs, rect(c, 116, y, 1004, 84, { fill: PANEL, stroke: col, sw: 2, r: 12 }) + rect(c, 116, y, 12, 84, { fill: col, stroke: 'none', r: 6 })
      + put(c, 146, y + 36, head, 640, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, 146, y + 70, body, 660, 28, 1, 0, { fill: C.fg70 })
      + say(c, 1096, y + 36, who, { size: 28, fill: col, anchor: 'end', weight: 500 }) + say(c, 1096, y + 70, where, { size: 28, fill: MIST, anchor: 'end' }), ` data-page="${i + 1}" data-written-by="${WRITERS[i]}" data-in-file="1"`);
    s += when(outMs, rect(c, 116, y, 1004, 84, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '8 8' })
      + put(c, 146, y + 52, head, 640, 30, 1, 0, { fill: 'rgba(255,255,255,.38)' }) + say(c, 1096, y + 52, t.later, { size: 28, fill: 'rgba(255,255,255,.38)', anchor: 'end' }), ` data-page="${i + 1}" data-in-file="0"`);
  });
  // the same moment, in the software and on paper
  const BY = PY0 + 10 * PH + 20;
  s += rect(c, 80, BY, 510, 170, { fill: PANEL, stroke: FREE, sw: 2, r: 16 }) + say(c, 108, BY + 46, t.softLabel, { size: 28, fill: FREE, weight: 500 });
  s += rect(c, 610, BY, 510, 170, { fill: 'none', stroke: CORAL, sw: 2, r: 16, dash: '10 8' }) + say(c, 638, BY + 46, t.paperLabel, { size: 28, fill: CORAL, weight: 500 });
  MOMENTS.forEach((m) => {
    const a = t.soft(pagesAt(m)); const b = t.paper(PAPER[m][0], PAPER[m][1]);
    s += when([m], put(c, 108, BY + 96, a[0], 460, 30, 1, 0, { fill: C.fg }) + put(c, 108, BY + 140, a[1], 460, 30, 1, 0, { fill: C.fg })
      + put(c, 638, BY + 96, b[0], 460, 30, 1, 0, { fill: C.fg }) + put(c, 638, BY + 140, b[1], 460, 30, 1, 0, { fill: C.fg }));
  });
  s += foot(c, t, BY + 226);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the bed map, ward by ward ──────────────────────────────────────────
export const B_MIN = 20;
export const B_MAX = 120;
export const B_STEP = 20;
const B_DEF = 60;
export const SIZES = Array.from({ length: (B_MAX - B_MIN) / B_STEP + 1 }, (_, q) => B_MIN + q * B_STEP);
const KINDS = ['f', 'o', 's', 'n'];

export function lits(t, rtl, v0 = B_DEF) {
  const c = ctx(rtl); const P = 'hpl'; const H = 1640;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-write{0%,100%{transform:translate(0,0) rotate(0deg)}50%{transform:translate(-14px,-4px) rotate(-8deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const n = counts(v); s += at([v], put(c, 80, 178, t.lead(v, v / WARD, n), 1040, 28, 1, 0, { fill: C.fg }), ` data-beds="${v}" data-wards="${v / WARD}" data-free="${n.f}" data-occupied="${n.o}" data-leaving-today="${n.s}" data-being-cleaned="${n.n}" data-beds-changing-state-today="${changes(v)}"`); });
  // four counters, each with the bed it counts
  const KX = [80, 345, 610, 875];
  KINDS.forEach((k, q) => {
    s += bed(c, P, KX[q], 222, k, q) + put(c, KX[q], 318, t.kinds[q], 250, 28, 1, 0, { fill: BCOL[k] });
    const by = new Map();
    SIZES.forEach((v) => { const n = counts(v)[k]; by.set(n, [...(by.get(n) || []), v]); });
    by.forEach((vs, n) => { s += at(vs, say(c, KX[q] + 86, 268, fig(c, n), { size: 64, font: 'serif', fill: BCOL[k] })); });
  });
  // the map: one ward per band, twenty beds on two rows
  const WY0 = 356; const WP = 150; const BX = 320; const BP = 80;
  for (let w = 0; w < B_MAX / WARD; w += 1) {
    const y = WY0 + w * WP;
    s += seg(c, 80, y, 1120, y, 'rgba(255,255,255,.1)', 2);
    s += at(SIZES.filter((v) => v < (w + 1) * WARD), say(c, 80, y + 62, t.wards[w], { size: 30, fill: 'rgba(255,255,255,.28)' }));
    for (let i = 0; i < WARD; i += 1) s += rect(c, BX + (i % 10) * BP, y + 22 + Math.floor(i / 10) * 60, BW, BH, { fill: 'none', stroke: 'rgba(255,255,255,.09)', sw: 2, r: 9 });
    let inner = say(c, 80, y + 62, t.wards[w], { size: 30, fill: C.fg, weight: 500 }) + put(c, 80, y + 104, t.wardSub(wardFree(w)), 230, 28, 1, 0, { fill: FREE });
    for (let i = 0; i < WARD; i += 1) inner += bed(c, P, BX + (i % 10) * BP, y + 22 + Math.floor(i / 10) * 60, BEDS[w * WARD + i], w * WARD + i);
    s += at(SIZES.filter((v) => v >= (w + 1) * WARD), inner, ` data-ward="${w + 1}" data-free-beds="${wardFree(w)}"`);
  }
  // the whiteboard, at the same moment
  const OY = WY0 + 6 * WP + 24; const OH = 210;
  s += rect(c, 80, OY, 1040, OH, { fill: BOARD, stroke: '#8D99A3', sw: 8, r: 14 }) + rect(c, 440, OY + OH - 4, 320, 12, { fill: '#8D99A3', stroke: 'none', r: 6 });
  s += put(c, 116, OY + 50, t.boardLabel, 900, 28, 1, 0, { fill: INK2 });
  SIZES.forEach((v, q) => { s += at([v], put(c, 116, OY + 100, t.board[q], 960, 30, 2, 40, { fill: INK, weight: 500 }) + put(c, 116, OY + 184, t.changes(changes(v)), 960, 28, 1, 0, { fill: REDINK })); });
  // a marker that keeps writing
  const MX = c.X(1066); const MY = OY + 60;
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-write 2.6s ease-in-out infinite"><g transform="rotate(${rtl ? -38 : 38} ${r1(MX)} ${r1(MY)})"><rect x="${r1(MX - 8)}" y="${r1(MY - 34)}" width="16" height="56" rx="6" fill="${INK}"/><rect x="${r1(MX - 5)}" y="${r1(MY + 22)}" width="10" height="12" rx="3" fill="${REDINK}"/></g></g>`;
  s += foot(c, t, OY + OH + 60);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the discharge invoice: pipes or paper slips ────────────────────────
export const LINES = ['journees', 'actes', 'bloc', 'pharmacie', 'labo', 'imagerie'];
export const F_ON = ['journees', 'actes', 'bloc'];
// constructed, in units with no currency
export const UNITS = { journees: 40, actes: 25, bloc: 60, pharmacie: 18, labo: 9, imagerie: 12 };
export const TOTAL = LINES.reduce((sum, k) => sum + UNITS[k], 0);
export const billed = (st) => LINES.reduce((sum, k) => sum + (st[k] ? UNITS[k] : 0), 0);
const COMBOS = Array.from({ length: 2 ** LINES.length }, (_, b) => Object.fromEntries(LINES.map((k, q) => [k, !!(b & (1 << q))])));
const comboKey = (st) => LINES.map((k) => (st[k] ? 1 : 0)).join('');
const LCOL = { journees: BLUE, actes: AMBER, bloc: CORAL, pharmacie: TEAL, labo: VIOLET, imagerie: FREE };

export function facture(t, rtl, on0 = F_ON) {
  const c = ctx(rtl); const P = 'hpf'; const css = []; const H = 1350;
  const st0 = Object.fromEntries(LINES.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-36}}@keyframes ${P}-sway{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}`);
  LINES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  COMBOS.forEach((cb) => css.push(`div${LINES.map((k) => (cb[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg .${P}-c${comboKey(cb)}{opacity:1}`));
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-source="${k}" data-charged-automatically="1" data-units="${UNITS[k]}" opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-source="${k}" data-charged-automatically="0" data-units="${UNITS[k]}" opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // a paper slip, drawn around a point that is already mirrored
  const slip = (X, y) => `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-sway 3.2s ease-in-out infinite"><rect x="${r1(X - 30)}" y="${r1(y - 38)}" width="60" height="76" rx="5" fill="${CREAM}"/><line x1="${r1(X - 18)}" y1="${r1(y - 18)}" x2="${r1(X + 18)}" y2="${r1(y - 18)}" stroke="${INK2}" stroke-width="4" stroke-linecap="round"/><line x1="${r1(X - 18)}" y1="${r1(y)}" x2="${r1(X + 18)}" y2="${r1(y)}" stroke="${INK2}" stroke-width="4" stroke-linecap="round"/><line x1="${r1(X - 18)}" y1="${r1(y + 18)}" x2="${r1(X + 4)}" y2="${r1(y + 18)}" stroke="${REDINK}" stroke-width="4" stroke-linecap="round"/></g>`;
  const RY0 = 214; const RP = 126; const RH = 108;
  LINES.forEach((k, i) => {
    const y = RY0 + i * RP; const col = LCOL[k]; const my = y + RH / 2;
    // what the stay consumed
    s += rect(c, 80, y, 390, RH, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + rect(c, 80, y, 12, RH, { fill: col, stroke: 'none', r: 6 });
    s += put(c, 112, y + 46, t.lines[i][0], 350, 30, 1, 0, { fill: C.fg, weight: 500 }) + put(c, 112, y + 86, t.lines[i][1], 350, 28, 1, 0, { fill: C.fg70 });
    // charged automatically: a pipe that runs to the invoice
    s += on(k, seg(c, 470, my, 692, my, tint(col, 0.3), 12) + `<g class="${P}-mv" style="animation:${P}-run ${(1.1 + i * 0.15).toFixed(2)}s linear infinite">${seg(c, 476, my, 686, my, col, 5, ' stroke-dasharray="14 10"')}</g>`
      + poly(c, [[682, my - 13], [702, my], [682, my + 13]], { fill: col })
      + rect(c, 706, y, 414, RH, { fill: PANEL, stroke: col, sw: 3, r: 14 }) + put(c, 730, y + 64, t.onLabel, 250, 28, 1, 0, { fill: C.fg70 })
      + say(c, 1096, y + 72, fig(c, UNITS[k]), { size: 52, font: 'serif', fill: col, anchor: 'end' }));
    // not charged: the pipe stops at a paper slip
    s += off(k, seg(c, 470, my, 540, my, EDGE, 5, ' stroke-dasharray="6 10"') + slip(c.X(596), my)
      + rect(c, 706, y, 414, RH, { fill: 'none', stroke: CORAL, sw: 2, r: 14, dash: '10 8' }) + put(c, 730, y + 64, t.offLabel, 270, 28, 1, 0, { fill: CORAL })
      + say(c, 1096, y + 72, fig(c, UNITS[k]), { size: 52, font: 'serif', fill: tint(CORAL, 0.55), anchor: 'end' }));
  });
  // the two totals, for each combination
  const TY = RY0 + 6 * RP + 8;
  s += rect(c, 80, TY, 500, 170, { fill: PANEL, stroke: FREE, sw: 2, r: 16 }) + say(c, 108, TY + 46, t.billedLabel, { size: 28, fill: FREE, weight: 500 }) + put(c, 268, TY + 126, t.billedUnit, 300, 28, 1, 0, { fill: C.fg70 });
  s += rect(c, 600, TY, 520, 170, { fill: 'none', stroke: CORAL, sw: 2, r: 16, dash: '10 8' }) + say(c, 628, TY + 46, t.slipLabel, { size: 28, fill: CORAL, weight: 500 }) + put(c, 788, TY + 126, t.slipUnit, 310, 28, 1, 0, { fill: C.fg70 });
  COMBOS.forEach((cb) => {
    const b = billed(cb); const rest = TOTAL - b;
    s += `<g class="${P}-f ${P}-hid ${P}-c${comboKey(cb)}" data-units-invoiced="${b}" data-units-left-on-paper-slips="${rest}" opacity="${comboKey(cb) === comboKey(st0) ? 1 : 0}"><g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2.4s ease-in-out infinite">${say(c, 108, TY + 134, fig(c, b), { size: 72, font: 'serif', fill: b ? FREE : MIST })}</g>${say(c, 628, TY + 134, fig(c, rest), { size: 72, font: 'serif', fill: rest ? CORAL : MIST })}</g>`;
  });
  // the stay as one bar: what reaches the invoice, and what waits on a slip
  const GY = TY + 196; let gx = 80;
  LINES.forEach((k) => {
    const w = (1040 * UNITS[k]) / TOTAL;
    s += on(k, rect(c, gx + 2, GY, w - 4, 30, { fill: tint(LCOL[k], 0.45), stroke: LCOL[k], sw: 2, r: 8 }));
    s += off(k, rect(c, gx + 2, GY, w - 4, 30, { fill: 'none', stroke: CORAL, sw: 2, r: 8, dash: '6 6' }));
    gx += w;
  });
  s += foot(c, t, GY + 92);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function dossierControls(locale) {
  const t = words(locale).dossier;
  return { type: 'choice', label: t.label, default: M_DEF, options: MOMENTS.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[MOMENTS.indexOf(m)] };
}
export function litsControls(locale) {
  const t = words(locale).lits; const d = drawn(locale).lits;
  return { type: 'range', label: t.label, min: B_MIN, max: B_MAX, step: B_STEP, default: B_DEF, format: (v) => t.format(v),
    readout: (v) => t.say(v, v / WARD, counts(v), changes(v), d.board[SIZES.indexOf(v)]) };
}
export function factureControls(locale) {
  const t = words(locale).facture;
  return { type: 'toggles', label: t.label, options: LINES.map((value, i) => ({ value, label: t.options[i], on: F_ON.includes(value) })),
    readout: (st) => {
      const on = LINES.filter((k) => st[k]); const off = LINES.filter((k) => !st[k]);
      return on.length ? t.say(on.map((k) => t.names[k]), off.map((k) => t.names[k]), billed(st), TOTAL - billed(st)) : t.none;
    } };
}
