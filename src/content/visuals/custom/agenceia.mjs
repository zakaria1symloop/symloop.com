// Bespoke animated figures for the 2027 "agence IA en Algérie : choisir entre trois propositions" page.
//  coverArt(): the cover; three small grids of fifty cells, one per proposal, filling as the questions run.
//  essai():    the bake-off. The same fifty real questions are asked, in order, to three proposals for
//              the same customer-service assistant. Each cell is one question: right (light), wrong
//              (accent) or "I don't know" (outlined, with a question mark). Six questions (7, 15, 22, 31,
//              38, 46) have no answer in the documents. A: 31 right, 15 wrong, 4 IDK (4 invented on the
//              six). B: 36, 9, 5 (4 invented). C: 41, 2, 7 (none invented, the six said IDK).
//  donnees():  the path of one question in six steps (question, application, retrieval in the company's
//              documents, model, answer, log) and three ways to host them: all on your servers, the model
//              at a host in Europe, a vendor's public API. Accent cells run outside the company. A packet
//              travels along the path, then each option is highlighted in turn.
//  cout():     cost per request, in relative units, while a slider moves the monthly volume through
//              1 000, 5 000, 20 000 and 50 000 requests. API with whole documents: 10 u per request.
//              API with retrieved passages and a prompt cache: 3 u. Model on your servers: 40 000 u fixed
//              per month plus 0.5 u per request (40.5, 8.5, 2.5, 1.3 u). Crossover near 16 000 a month.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes
// are the finished state for the JPG (highlights and the travelling packet rest hidden).
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 14;
const TINT = 'rgba(242,181,68,0.06)';
const DARK = '#0b0b0b';
const MID = 'rgba(255,255,255,0.55)';
const DIM = 'rgba(255,255,255,0.32)';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => n.toFixed(1);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.5))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function flash(css, P, id, a, b) { css.push(`@keyframes ${P}-${id}{0%,${f1(a - 0.5)}%{opacity:0}${f1(a)}%,${f1(b)}%{opacity:1}${f1(b + 0.5)}%,100%{opacity:0}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function growY(css, P, id, at, dur) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{transform:scaleY(0)}${f1(at + dur)}%,100%{transform:scaleY(1)}}`); return `transform-box:fill-box;transform-origin:center bottom;animation:${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}}`;
const seg = (c, x1, y1, x2, y2, color, dash) => `<line x1="${c.X(x1)}" y1="${y1}" x2="${c.X(x2)}" y2="${y2}" stroke="${color}" stroke-width="1"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

function tiles(c, css, P, ky, ts, at0) {
  let s = '';
  ts.forEach((k, i) => { const x = 80 + i * 350; s += `<g style="animation:${show(css, P, `k${i}`, at0 + i * 2)}">` + rect(c, x, ky, 340, 58, { stroke: k.hot ? C.accent : C.line2, fill: k.hot ? TINT : C.fill }) + text(c, x + 12, ky + 23, k.big, { size: 13, font: 'mono', fill: k.hot ? C.accent : C.fg, weight: 500 }) + text(c, x + 12, ky + 40, k.l1, { size: 9.5, fill: C.fg70 }) + text(c, x + 12, ky + 52, k.l2, { size: 8.5, font: 'mono', fill: C.fg55 }) + '</g>'; });
  return s;
}
function footer(c, css, P, t, at) {
  const by = 466; const ky = 526;
  let s = `<g style="animation:${show(css, P, 'bn', at)}">` + rect(c, 80, by, 1040, 42, { stroke: C.line2, fill: C.fill }) + text(c, 96, by + 26, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += tiles(c, css, P, ky, t.tiles, at + 4);
  s += text(c, 80, ky + 86, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, ky + 106, t.line2, { size: 12.5, fill: C.fg }) + text(c, 80, ky + 128, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  return s;
}
function headPanel(c, css, P, t) {
  return `<g style="animation:${show(css, P, 'h', 2)}">` + rect(c, 80, 96, 1040, 30, { stroke: C.accent, fill: TINT }) + text(c, 92, 115, t.header, { size: 10, font: 'mono', fill: C.accent }) + '</g>'
    + `<g style="animation:${show(css, P, 'pa', 3)}">` + rect(c, 80, 144, 1040, 308, { stroke: C.fg35, fill: DARK }) + (t.chartTitle ? text(c, 96, 170, t.chartTitle, { size: 11, fill: C.fg, weight: 500 }) : '') + '</g>';
}
// legend items: { label, kind } with kind 'r' | 'w' | 'n' or a fill colour
function legend(c, items, xs, y) {
  return items.map((it, i) => {
    const x = xs[i];
    const sw = it.kind === 'n' ? rect(c, x + 0.5, y + 0.5, 10, 10, { stroke: C.fg70, fill: 'none' }) : rect(c, x, y, 11, 11, { stroke: 'none', fill: it.kind === 'w' ? C.accent : it.kind === 'r' ? MID : it.kind });
    return sw + text(c, x + 18, y + 10, it.label, { size: 9.5, fill: it.kind === 'w' || it.kind === C.accent ? C.accent : C.fg70 });
  }).join('');
}

// ── the fifty answers of each proposal ─────────────────────────────────────
const NO_ANSWER = [6, 14, 21, 30, 37, 45];            // questions whose answer is written nowhere
const PLAN = [
  { wrong: [2, 3, 8, 11, 17, 19, 24, 28, 33, 39, 47], idk: [26, 43], invented: [6, 14, 30, 37] },   // A
  { wrong: [3, 11, 19, 33, 41], idk: [9, 26, 40], invented: [6, 21, 30, 45] },                       // B
  { wrong: [11, 33], idk: [26], invented: [] },                                                       // C
];
export const RES = PLAN.map((p) => Array.from({ length: 50 }, (_, i) => (NO_ANSWER.includes(i) ? (p.invented.includes(i) ? 'w' : 'n') : p.wrong.includes(i) ? 'w' : p.idk.includes(i) ? 'n' : 'r')));
export const COUNTS = RES.map((r) => ({ r: r.filter((x) => x === 'r').length, w: r.filter((x) => x === 'w').length, n: r.filter((x) => x === 'n').length }));

function grid(c, anims, x0, y0, res, cell, gap) {
  let s = '';
  for (let b = 0; b < 10; b++) {
    let g = '';
    for (let i = b * 5; i < b * 5 + 5; i++) {
      const x = x0 + (i % 10) * (cell + gap); const y = y0 + Math.floor(i / 10) * (cell + gap); const r = res[i];
      if (r === 'r') g += rect(c, x, y, cell, cell, { stroke: 'none', fill: MID });
      else if (r === 'w') g += rect(c, x, y, cell, cell, { stroke: 'none', fill: C.accent });
      else g += rect(c, x + 0.5, y + 0.5, cell - 1, cell - 1, { stroke: C.fg70, fill: 'none' }) + text(c, x + cell / 2, y + cell * 0.72, '?', { size: Math.round(cell * 0.6), font: 'mono', fill: C.fg70, anchor: 'middle', weight: 500 });
    }
    s += `<g style="animation:${anims[b]}">${g}</g>`;
  }
  return s;
}

export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'iac'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += text(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 2.4, upper: true });
  t.title.forEach((l, i) => { s += text(c, 80, 184 + i * 72, l, { size: 62, font: 'serif', fill: C.fg }); });
  wrap(t.subtitle, 70).slice(0, 2).forEach((l, i) => { s += text(c, 80, 300 + i * 28, l, { size: 19, fill: C.fg55 }); });
  const anims = Array.from({ length: 10 }, (_, b) => show(css, P, `q${b}`, 6 + b * 6));
  RES.forEach((res, i) => {
    const x0 = 80 + i * 360;
    s += text(c, x0, 398, t.names[i], { size: 12, font: 'mono', fill: C.fg, letter: rtl ? 0 : 2, upper: true });
    s += grid(c, anims, x0, 414, res, 15, 4);
    s += `<g style="animation:${show(css, P, `t${i}`, 68 + i * 2)}">` + text(c, x0, 530, t.tallies[i], { size: 12, font: 'mono', fill: i === 2 ? C.fg : C.accent, weight: 500 }) + '</g>';
  });
  s += legend(c, [{ label: t.legend[0], kind: 'r' }, { label: t.legend[1], kind: 'w' }, { label: t.legend[2], kind: 'n' }], [80, 250, 420], 566);
  s += text(c, 600, 640, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: 2 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

export function essai(t, rtl) {
  const c = ctx(rtl); const P = 'ia1'; const css = []; const H = 686;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + headPanel(c, css, P, t);
  s += `<g style="animation:${show(css, P, 'lg', 4)}">` + legend(c, [{ label: t.legend[0], kind: 'r' }, { label: t.legend[1], kind: 'w' }, { label: t.legend[2], kind: 'n' }], [640, 790, 940], 160) + rect(c, 96, 182, 1008, 2, { stroke: 'none', fill: C.line2 }) + '</g>';
  // progress of the run, question 1 to 50
  css.push(`@keyframes ${P}-pg{0%,8%{transform:scaleX(0)}58%,100%{transform:scaleX(1)}}`);
  s += `<g style="transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-pg ${LOOP}s linear infinite">` + rect(c, 96, 182, 1008, 2, { stroke: 'none', fill: C.accent }) + '</g>';
  const anims = Array.from({ length: 10 }, (_, b) => show(css, P, `q${b}`, 9 + b * 5));
  RES.forEach((res, i) => {
    const x0 = 96 + i * 340;
    s += `<g style="animation:${show(css, P, `c${i}`, 5 + i)}">` + text(c, x0, 206, t.cols[i].name, { size: 12, fill: C.fg, weight: 500 }) + text(c, x0, 222, t.cols[i].sub, { size: 9.5, fill: C.fg55 }) + '</g>';
    s += grid(c, anims, x0, 236, res, 26, 6);
    s += `<g style="animation:${show(css, P, `t${i}`, 60 + i * 2)}">` + text(c, x0, 412, t.tally[i], { size: 10, font: 'mono', fill: C.fg70 }) + text(c, x0, 434, t.rate[i], { size: 13, fill: i === 2 ? C.fg : C.accent, weight: 500 }) + '</g>';
  });
  s += footer(c, css, P, t, 66);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// where each of the six steps runs, per option: 1 = outside the company
const OUT = [[0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 1]];

export function donnees(t, rtl) {
  const c = ctx(rtl); const P = 'ia2'; const css = []; const H = 686;
  const BX0 = 400; const BW = 106; const BG = 13.6; const bx = (k) => BX0 + k * (BW + BG); const cx = (k) => bx(k) + BW / 2;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + headPanel(c, css, P, t);
  s += `<g style="animation:${show(css, P, 'cl', 4)}">` + text(c, 96, 184, t.chainTitle, { size: 11.5, fill: C.fg, weight: 500 }) + text(c, 96, 201, t.chainSub, { size: 9, fill: C.fg55 }) + '</g>';
  t.steps.forEach(([label, sub], k) => {
    s += `<g style="animation:${show(css, P, `b${k}`, 4 + k)}">` + rect(c, bx(k), 156, BW, 62, { stroke: C.line2, fill: C.fill })
      + text(c, bx(k) + 10, 172, String(k + 1).padStart(2, '0'), { size: 8.5, font: 'mono', fill: C.fg35 })
      + text(c, bx(k) + 10, 190, label, { size: 12, fill: C.fg, weight: 500 })
      + text(c, bx(k) + 10, 207, sub, { size: 8.5, fill: C.fg55 });
    if (k < 5) {
      const y = 187; const tip = c.X(bx(k + 1) - 3); const d = rtl ? 1 : -1;
      s += seg(c, bx(k) + BW + 3, y, bx(k + 1) - 3, y, C.line2) + `<path d="M ${tip + d * 5} ${y - 3} L ${tip} ${y} L ${tip + d * 5} ${y + 3}" fill="none" stroke="${C.line2}"/>`;
    }
    s += '</g>';
    // the box lights up as the question passes through it
    s += `<g opacity="0" style="animation:${flash(css, P, `f${k}`, 6 + k * 5, 9 + k * 5)}">` + rect(c, bx(k), 156, BW, 62, { stroke: C.accent, fill: TINT, sw: 1.5 }) + '</g>';
  });
  // the travelling question
  s += seg(c, cx(0), 232, cx(5), 232, C.line2, '2 4');
  const step = (BW + BG) * (rtl ? -1 : 1);
  let kf = `@keyframes ${P}-pk{0%,6%{transform:translateX(0px)}`;
  for (let k = 1; k <= 5; k++) { const a = 6 + k * 5; kf += `${f1(a - 2)}%{transform:translateX(${f1((k - 1) * step)}px)}${f1(a)}%{transform:translateX(${f1(k * step)}px)}`; }
  css.push(kf + `100%{transform:translateX(${f1(5 * step)}px)}}`);
  s += `<g opacity="0" style="animation:${flash(css, P, 'po', 6, 33)}"><g style="animation:${P}-pk ${LOOP}s linear infinite">` + circle(c, cx(0), 232, 5, { fill: C.accent }) + '</g></g>';
  // three ways to host the six steps
  t.options.forEach((o, k) => {
    const y = 248 + k * 66;
    s += `<g class="${P}-o ${P}-o${k}">`;
    s += `<g style="animation:${show(css, P, `o${k}`, 34 + k * 2)}">` + text(c, 96, y + 19, o.name, { size: 11.5, fill: C.fg, weight: 500 }) + text(c, 96, y + 35, o.l1, { size: 9, fill: C.fg55 }) + text(c, 96, y + 49, o.l2, { size: 9, fill: C.fg55 });
    o.cells.forEach((cell, j) => {
      const out = OUT[k][j];
      s += rect(c, bx(j), y, BW, 58, { stroke: out ? C.accent : C.line2, fill: out ? TINT : C.fill });
      if (cell.length > 1) s += text(c, cx(j), y + 25, cell[0], { size: 10.5, fill: out ? C.accent : C.fg, anchor: 'middle', weight: 500 }) + text(c, cx(j), y + 41, cell[1], { size: 8.5, font: 'mono', fill: C.fg55, anchor: 'middle' });
      else s += text(c, cx(j), y + 33, cell[0], { size: 10.5, fill: out ? C.accent : C.fg70, anchor: 'middle' });
    });
    s += '</g></g>';
    s += `<g class="${P}-fl" opacity="0" style="animation:${flash(css, P, `r${k}`, 40 + k * 18, 56 + k * 18)}">` + rect(c, 88, y - 4, 1024, 66, { stroke: C.accent, sw: 1.5 }) + '</g>';
    // reader's choice: the chosen row keeps a steady outline (hidden in the JPG, which has no wrapper)
    s += `<g class="${P}-sel ${P}-sel${k}" opacity="0">` + rect(c, 88, y - 4, 1024, 66, { stroke: C.accent, sw: 2 }) + '</g>';
  });
  // Reader-driven state (Visual.jsx sets data-choice on the wrapper): the chosen option lights up, the others dim.
  css.push(`[data-choice] .${P}-fl{animation:none !important;opacity:0}[data-choice] .${P}-o{opacity:.28;transition:opacity .35s}`);
  MAP_VALUES.forEach((v, k) => css.push(`[data-choice="${v}"] .${P}-o${k}{opacity:1}[data-choice="${v}"] .${P}-sel${k}{opacity:1}`));
  s += footer(c, css, P, t, 36);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// cost per request in relative units, per monthly volume: [whole documents, passages + cache, own servers]
const GC = [252, 484, 716, 948];
const STOPS = [1000, 5000, 20000, 50000];
const MAP_VALUES = ['srv', 'eu', 'api'];
const VALUES = [[10, 3, 40.5], [10, 3, 8.5], [10, 3, 2.5], [10, 3, 1.3]];
const FILLS = [DIM, C.fg, C.accent];

export function cout(t, rtl) {
  const c = ctx(rtl); const P = 'ia3'; const css = []; const H = 686;
  const BASE = 404; const K = 3.6; const BW = 44;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + headPanel(c, css, P, t);
  s += `<g style="animation:${show(css, P, 'lg', 4)}">` + legend(c, t.legend.map((label, j) => ({ label, kind: FILLS[j] })), [470, 680, 890], 160) + '</g>';
  // the volume slider
  s += seg(c, 136, 208, 1064, 208, C.line2) + seg(c, 136, BASE, 1064, BASE, C.line2);
  GC.forEach((x, k) => { s += circle(c, x, 208, 3, { fill: C.fg35 }) + text(c, x, 230, t.stops[k], { size: 9.5, font: 'mono', fill: C.fg70, anchor: 'middle' }); });
  const sign = rtl ? -1 : 1;
  let kf = `@keyframes ${P}-kn{0%,4%{transform:translateX(${f1((GC[0] - GC[3]) * sign)}px)}`;
  for (let k = 1; k < 4; k++) { const a = 6 + k * 14; kf += `${f1(a - 2)}%{transform:translateX(${f1((GC[k - 1] - GC[3]) * sign)}px)}${f1(a)}%{transform:translateX(${f1((GC[k] - GC[3]) * sign)}px)}`; }
  css.push(kf + '100%{transform:translateX(0px)}}');
  s += `<g class="${P}-kn" style="animation:${P}-kn ${LOOP}s linear infinite">` + circle(c, GC[3], 208, 8, { fill: DARK, stroke: C.accent, sw: 2 }) + '</g>';
  // Reader-driven state (Visual.jsx sets --v, the monthly volume, on the wrapper): the knob follows the
  // volume along the piecewise scale of the track (1 000, 5 000, 20 000, 50 000, then 100 000 at its end),
  // and the volume group nearest to it stays lit while the others dim.
  const SEGS = [[1000, 4000, 232], [5000, 15000, 232], [20000, 30000, 232], [50000, 50000, 116]];
  const pos = SEGS.map(([a, span, px]) => `${px} * clamp(0, (var(--v) - ${a}) / ${span}, 1)`).join(' + ');
  const off = rtl ? `${GC[3] - GC[0]} - (${pos})` : `(${pos}) - ${GC[3] - GC[0]}`;
  css.push(`[data-v] .${P}-kn{animation:none !important;transform:translateX(calc((${off}) * 1px));transition:transform .2s}`);
  const REACH = [4000, 8000, 20000, 40000];
  GC.forEach((_, k) => { const st = STOPS[k]; css.push(`[data-v] .${P}-g${k}{opacity:clamp(.28, calc(1 - max(var(--v) - ${st}, ${st} - var(--v)) / ${REACH[k]}), 1);transition:opacity .2s}`); });
  VALUES.forEach((vals, k) => {
    s += `<g class="${P}-g ${P}-g${k}">`;
    vals.forEach((v, j) => {
      const h = v * K; const x = GC[k] - 76 + j * 54;
      s += `<g style="${growY(css, P, `g${k}${j}`, 7 + k * 14 + j * 0.6, 2)}">` + rect(c, x, BASE - h, BW, h, { stroke: 'none', fill: FILLS[j] }) + '</g>';
      s += `<g style="animation:${show(css, P, `v${k}${j}`, 10 + k * 14 + j * 0.6)}">` + text(c, x + BW / 2, BASE - h - 6, t.vals[k][j], { size: 9.5, font: 'mono', fill: j === 2 ? C.accent : C.fg, anchor: 'middle', weight: 500 }) + '</g>';
    });
    s += `<g style="animation:${show(css, P, `m${k}`, 11 + k * 14)}">` + text(c, GC[k], 424, t.totals[k], { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' }) + '</g>';
    s += '</g>';
  });
  s += footer(c, css, P, t, 62);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    map: { label: 'Où tourne le modèle', options: ['chez vous', 'en Europe', 'API publique'], read: {
      srv: 'Sur vos serveurs : la question ne sort pas de l’entreprise ; seule votre équipe peut la lire, dans votre journal.',
      eu: 'En Europe : la question et les passages retrouvés partent chez l’hébergeur ; votre équipe et l’hébergeur, selon le contrat à votre nom, peuvent les lire.',
      api: 'API publique : la question et les passages partent chez l’éditeur ; il peut les lire selon ses conditions, à demander par écrit (conservation, accès).',
    } },
    cpr: { label: 'Questions par mois', names: ['l’API avec documents entiers', 'l’API avec passages', 'le modèle sur vos serveurs'],
      line: (v, a, b, sv, per, best) => `Exemple construit : à ${v} questions par mois, l’API avec documents entiers coûte ${a} u, l’API avec passages ${b} u, le modèle sur vos serveurs ${sv} u (${per} u par question). ${best}`,
      best: (n) => `Le moins coûteux ici : ${n}.`, tie: 'L’API avec passages et vos serveurs se valent ici.' },
  },
  en: {
    map: { label: 'Where the model runs', options: ['on your servers', 'in Europe', 'public API'], read: {
      srv: 'On your servers: the question does not leave the company; only your team can read it, in your own log.',
      eu: 'In Europe: the question and the retrieved passages go to the host; your team and the host, under the contract in your name, can read them.',
      api: 'Public API: the question and the passages go to the vendor; it can read them under its own terms, to be asked in writing (retention, access).',
    } },
    cpr: { label: 'Questions per month', names: ['the API with whole documents', 'the API with passages', 'the model on your servers'],
      line: (v, a, b, sv, per, best) => `Constructed example: at ${v} questions a month, the API with whole documents costs ${a} u, the API with passages ${b} u, the model on your servers ${sv} u (${per} u per question). ${best}`,
      best: (n) => `Lowest cost here: ${n}.`, tie: 'The API with passages and your servers are level here.' },
  },
  ar: {
    map: { label: 'أين يعمل النموذج', options: ['لديكم', 'في أوروبا', 'واجهة برمجية عامة'], read: {
      srv: 'على خوادمكم: السؤال لا يخرج من المؤسسة؛ وفريقكم وحده يستطيع قراءته، في سجلكم.',
      eu: 'في أوروبا: السؤال والمقاطع المسترجَعة تذهب إلى المستضيف؛ ويستطيع قراءتها فريقكم والمستضيف، حسب العقد الذي باسمكم.',
      api: 'واجهة برمجية عامة: السؤال والمقاطع تذهب إلى المزوّد؛ ويستطيع قراءتها حسب شروطه، وهذا يُطلب كتابةً (مدة الحفظ، ومن يطّلع).',
    } },
    cpr: { label: 'الأسئلة في الشهر', names: ['الواجهة البرمجية بوثائق كاملة', 'الواجهة البرمجية بالمقاطع', 'النموذج على خوادمكم'],
      line: (v, a, b, sv, per, best) => `مثال مركَّب: عند ${v} سؤال في الشهر، تكلّف الواجهة البرمجية بوثائق كاملة ${a} وحدة، والواجهة البرمجية بالمقاطع ${b} وحدة، والنموذج على خوادمكم ${sv} وحدة (${per} وحدة للسؤال). ${best}`,
      best: (n) => `الأقل تكلفة هنا: ${n}.`, tie: 'الواجهة البرمجية بالمقاطع وخوادمكم متساويتان هنا.' },
  },
};
const fmtInt = (locale) => (n) => { const s = Math.round(n).toLocaleString('fr-FR').replace(/[  ]/g, ' '); return locale === 'en' ? Math.round(n).toLocaleString('en-US') : locale === 'ar' ? I(s) : s; };
const fmtDec = (locale) => (n) => { const s = (Math.round(n * 10) / 10).toString(); return locale === 'en' ? s : locale === 'ar' ? I(s.replace('.', ',')) : s.replace('.', ','); };

export function mapControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).map;
  return { type: 'choice', label: k.label, options: MAP_VALUES.map((value, i) => ({ value, label: k.options[i] })), default: 'srv', readout: (v) => k.read[v] || k.read.srv };
}
export function cprControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).cpr; const fi = fmtInt(locale); const fd = fmtDec(locale);
  return {
    type: 'range', label: k.label, min: 1000, max: 100000, step: 1000, default: 20000,
    format: (v) => (locale === 'en' ? Number(v).toLocaleString('en-US') : Number(v).toLocaleString('fr-FR').replace(/[  ]/g, ' ')),
    // same constructed model as the bars: 10 u and 3 u per request, or 40 000 u fixed + 0.5 u per request
    readout: (v) => {
      const a = 10 * v; const b = 3 * v; const sv = 40000 + 0.5 * v;
      const best = Math.abs(b - sv) < 1 ? k.tie : k.best(b < sv ? k.names[1] : k.names[2]);
      return k.line(fi(v), fi(a), fi(b), fi(sv), fd(sv / v), best);
    },
  };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Agence IA · Algérie · 2027', title: ['Trois propositions,', 'cinquante questions'],
      subtitle: 'Choisir une entreprise d’intelligence artificielle sur vos propres données : réponses fausses, lieu des données, coût par requête',
      names: ['Proposition A', 'Proposition B', 'Proposition C'], tallies: ['15 fausses sur 50', '9 fausses sur 50', '2 fausses sur 50'],
      legend: ['réponse juste', 'réponse fausse', '« je ne sais pas »'],
    },
    essai: {
      title: 'Trois propositions, cinquante questions',
      alt: 'Trois propositions pour le même assistant du service client, testées sur les mêmes cinquante questions réelles, posées dans l’ordre. Chaque case est une question : claire, la réponse est juste ; orange, elle est fausse ; marquée d’un point d’interrogation, l’assistant a répondu « je ne sais pas ». Proposition A : 31 justes, 15 fausses, 4 « je ne sais pas », 30 % de réponses fausses. Proposition B : 36 justes, 9 fausses, 5 « je ne sais pas », 18 %. Proposition C : 41 justes, 2 fausses, 7 « je ne sais pas », 4 %. Sur les six questions sans réponse écrite, A et B en inventent quatre chacune, C répond « je ne sais pas » aux six. Exemple construit.',
      header: 'Exemple construit · distributeur de pièces détachées, assistant du service client, 50 questions réelles',
      chartTitle: 'Les 50 questions, dans l’ordre, posées aux trois',
      legend: ['réponse juste', 'réponse fausse', '« je ne sais pas »'],
      cols: [
        { name: 'Proposition A', sub: 'démonstration générique, API publique' },
        { name: 'Proposition B', sub: 'plateforme d’assistant prête à l’emploi' },
        { name: 'Proposition C', sub: 'développement sur mesure, essai payant' },
      ],
      tally: ['31 justes · 15 fausses · 4 « je ne sais pas »', '36 justes · 9 fausses · 5 « je ne sais pas »', '41 justes · 2 fausses · 7 « je ne sais pas »'],
      rate: ['30 % de réponses fausses', '18 % de réponses fausses', '4 % de réponses fausses'],
      band: 'Six des cinquante questions n’ont pas de réponse dans les documents : la bonne réponse est « je ne sais pas », puis la question passe à une personne.',
      tiles: [
        { big: '50 questions réelles', l1: 'tirées des messages clients, réponse et page attendues', l2: '44 avec une réponse écrite, 6 sans' },
        { big: '4 réponses inventées', l1: 'A et B, chacune, sur les 6 questions sans réponse', l2: 'dites avec la même assurance que les justes' },
        { big: '4 % de réponses fausses', l1: 'C : 2 fausses, 7 « je ne sais pas » dont 6 justifiés', l2: 'seuil fixé avant l’essai : moins de 5 %', hot: true },
      ],
      line1: 'La démonstration de chaque agence était convaincante. Sur les questions de l’entreprise, l’écart se lit en une minute.',
      line2: 'Une réponse fausse dite avec assurance coûte plus qu’un « je ne sais pas » transmis à une personne.',
      note: 'Exemple construit · entreprise, propositions, questions et résultats fictifs.',
    },
    donnees: {
      title: 'Où vont vos données : le chemin d’une question',
      alt: 'Le chemin d’une question en six étapes : la question du client, l’application, la recherche dans les documents de l’entreprise, le modèle qui rédige la réponse, la réponse avec sa source, le journal. Trois façons de les héberger. Tout sur vos serveurs : rien ne sort de l’entreprise. Modèle chez un hébergeur en Europe : la question et les passages retrouvés partent vers le modèle, sous un contrat au nom de l’entreprise. API publique d’un éditeur : la question et les passages partent chez l’éditeur, et le journal existe aussi chez lui. Schéma de principe d’un exemple construit.',
      header: 'Exemple construit · la même question, trois façons d’héberger l’assistant',
      chainTitle: 'Le chemin d’une question', chainSub: 'six étapes, du client au journal',
      steps: [['Question', 'le client écrit'], ['Application', 'site ou appli'], ['Recherche', 'dans vos documents'], ['Modèle', 'rédige la réponse'], ['Réponse', 'avec la source'], ['Journal', 'tout est gardé']],
      options: [
        { name: 'Tout sur vos serveurs', l1: 'sort de l’entreprise : rien', l2: 'voit : votre équipe', cells: [['chez vous'], ['vos serveurs'], ['vos serveurs'], ['vos serveurs', 'modèle ouvert'], ['vos serveurs'], ['chez vous']] },
        { name: 'Modèle chez un hébergeur en Europe', l1: 'sort : la question et les passages retrouvés', l2: 'voit : votre équipe, l’hébergeur selon le contrat', cells: [['chez vous'], ['votre hébergeur'], ['votre hébergeur'], ['Europe', 'contrat à votre nom'], ['votre hébergeur'], ['chez vous']] },
        { name: 'API publique d’un éditeur', l1: 'sort : la question et les passages retrouvés', l2: 'voit : l’éditeur, selon ses conditions', cells: [['chez vous'], ['votre hébergeur'], ['votre hébergeur'], ['éditeur', 'question + passages'], ['votre hébergeur'], ['chez vous', 'et chez l’éditeur']] },
      ],
      band: 'Ce qui part avec la question dépend de la construction : le document entier, ou les seuls passages retrouvés. Demandez-le par écrit.',
      tiles: [
        { big: 'Sur vos serveurs', l1: 'rien ne sort ; une machine à prévoir et à exploiter', l2: 'modèles ouverts : Llama, Mistral, Qwen, Jais' },
        { big: 'En Europe', l1: 'question et passages vers un hébergeur sous contrat', l2: 'contrat, clés et comptes au nom de l’entreprise' },
        { big: 'API publique', l1: 'question et passages partent chez l’éditeur', l2: 'à demander par écrit : conservation, accès', hot: true },
      ],
      line1: 'Aucune option n’est bonne partout : un tarif public peut passer par une API, un dossier de client appelle souvent vos serveurs.',
      line2: 'Demandez à chaque proposition ce schéma rempli pour votre cas : le lieu de chaque étape, et qui y a accès.',
      note: 'Exemple construit · schéma de principe, pas un avis sur un fournisseur.',
    },
    cout: {
      title: 'Coût par mois : le même assistant, trois façons de le faire tourner',
      alt: 'Le coût de chaque requête, en unités relatives, quand le volume passe de 1 000 à 5 000, 20 000 puis 50 000 requêtes par mois. API avec le document entier envoyé à chaque question : 10 unités par requête à tout volume. API avec les seuls passages utiles et un cache : 3 unités. Modèle sur vos serveurs, avec une partie fixe de 40 000 unités par mois : 40,5 unités par requête à 1 000 requêtes, 8,5 à 5 000, 2,5 à 20 000, 1,3 à 50 000. Au-delà d’environ 16 000 requêtes par mois, vos serveurs coûtent le moins. Exemple construit, unités relatives.',
      header: 'Exemple construit · unités relatives (u), pas une monnaie ; le volume monte de 1 000 à 50 000 requêtes par mois',
      chartTitle: 'Coût par requête, en unités (u)',
      legend: ['API, documents entiers', 'API, passages et cache', 'modèle sur vos serveurs'],
      stops: ['1 000 requêtes / mois', '5 000 requêtes / mois', '20 000 requêtes / mois', '50 000 requêtes / mois'],
      vals: [['10 u', '3 u', '40,5 u'], ['10 u', '3 u', '8,5 u'], ['10 u', '3 u', '2,5 u'], ['10 u', '3 u', '1,3 u']],
      totals: ['mois : 10 000 · 3 000 · 40 500 u', 'mois : 50 000 · 15 000 · 42 500 u', 'mois : 200 000 · 60 000 · 50 000 u', 'mois : 500 000 · 150 000 · 65 000 u'],
      band: 'Les API se paient à la requête ; vos serveurs, surtout en partie fixe. Ici, au-delà d’environ 16 000 requêtes par mois, vos serveurs coûtent le moins.',
      tiles: [
        { big: '10 u par requête', l1: 'tout le document part avec chaque question', l2: 'le coût suit le volume, sans palier' },
        { big: '3 u par requête', l1: 'seuls les passages utiles partent, début en cache', l2: 'même jeu d’évaluation rejoué : même note' },
        { big: 'environ 16 000 / mois', l1: 'au-delà, le modèle sur vos serveurs coûte le moins', l2: 'partie fixe : machine, exploitation, mises à jour', hot: true },
      ],
      line1: 'Demandez le coût par requête et par document à votre volume, avant de signer, séparé du développement et de l’hébergement.',
      line2: 'Puis lisez-le chaque semaine : une question plus longue, un document de plus dans la recherche, et il bouge.',
      note: 'Exemple construit · unités relatives, volumes et coûts fictifs ; partie fixe des serveurs : 40 000 u par mois.',
    },
  },
  en: {
    cover: {
      eyebrow: 'AI agency · Algeria · 2027', title: ['Three proposals,', 'fifty questions'],
      subtitle: 'Choosing an artificial intelligence company on your own data: wrong answers, where the data goes, cost per request',
      names: ['Proposal A', 'Proposal B', 'Proposal C'], tallies: ['15 wrong out of 50', '9 wrong out of 50', '2 wrong out of 50'],
      legend: ['right answer', 'wrong answer', '“I don’t know”'],
    },
    essai: {
      title: 'Three proposals, fifty questions',
      alt: 'Three proposals for the same customer-service assistant, tested on the same fifty real questions, asked in order. Each cell is one question: light, the answer is right; orange, it is wrong; marked with a question mark, the assistant answered “I don’t know”. Proposal A: 31 right, 15 wrong, 4 “I don’t know”, 30% wrong answers. Proposal B: 36 right, 9 wrong, 5 “I don’t know”, 18%. Proposal C: 41 right, 2 wrong, 7 “I don’t know”, 4%. On the six questions with no written answer, A and B invent four each, C answers “I don’t know” to all six. Constructed example.',
      header: 'Constructed example · spare-parts distributor, customer-service assistant, 50 real questions',
      chartTitle: 'The 50 questions, in order, asked to all three',
      legend: ['right answer', 'wrong answer', '“I don’t know”'],
      cols: [
        { name: 'Proposal A', sub: 'generic demo, public API' },
        { name: 'Proposal B', sub: 'ready-made assistant platform' },
        { name: 'Proposal C', sub: 'custom development, paid trial' },
      ],
      tally: ['31 right · 15 wrong · 4 “I don’t know”', '36 right · 9 wrong · 5 “I don’t know”', '41 right · 2 wrong · 7 “I don’t know”'],
      rate: ['30% wrong answers', '18% wrong answers', '4% wrong answers'],
      band: 'Six of the fifty questions have no answer in the documents: the right answer is “I don’t know”, then the question goes to a person.',
      tiles: [
        { big: '50 real questions', l1: 'taken from customer messages, expected answer and page', l2: '44 with a written answer, 6 without' },
        { big: '4 invented answers', l1: 'A and B, each, on the 6 questions with no answer', l2: 'said with the same confidence as the right ones' },
        { big: '4% wrong answers', l1: 'C: 2 wrong, 7 “I don’t know”, 6 of them justified', l2: 'threshold set before the trial: under 5%', hot: true },
      ],
      line1: 'Each agency’s demo was convincing. On the company’s own questions, the gap reads in one minute.',
      line2: 'A wrong answer said with confidence costs more than an “I don’t know” handed to a person.',
      note: 'Constructed example · fictitious company, proposals, questions and results.',
    },
    donnees: {
      title: 'Where your data goes: the path of one question',
      alt: 'The path of one question in six steps: the customer’s question, the application, retrieval in the company’s documents, the model that writes the answer, the answer with its source, the log. Three ways to host them. All on your servers: nothing leaves the company. Model at a host in Europe: the question and the retrieved passages go to the model, under a contract in the company’s name. A vendor’s public API: the question and the passages go to the vendor, and the log also exists on its side. Principle diagram of a constructed example.',
      header: 'Constructed example · the same question, three ways to host the assistant',
      chainTitle: 'The path of one question', chainSub: 'six steps, from the customer to the log',
      steps: [['Question', 'the customer writes'], ['Application', 'site or app'], ['Retrieval', 'in your documents'], ['Model', 'writes the answer'], ['Answer', 'with the source'], ['Log', 'everything kept']],
      options: [
        { name: 'All on your servers', l1: 'leaves the company: nothing', l2: 'who sees it: your team', cells: [['on site'], ['your servers'], ['your servers'], ['your servers', 'open model'], ['your servers'], ['on site']] },
        { name: 'Model at a host in Europe', l1: 'leaves: the question and the retrieved passages', l2: 'who sees it: your team, the host under contract', cells: [['on site'], ['your host'], ['your host'], ['Europe', 'your contract'], ['your host'], ['on site']] },
        { name: 'A vendor’s public API', l1: 'leaves: the question and the retrieved passages', l2: 'who sees it: the vendor, under its own terms', cells: [['on site'], ['your host'], ['your host'], ['vendor', 'question + passages'], ['your host'], ['on site', 'and at the vendor']] },
      ],
      band: 'What leaves with the question depends on how it is built: the whole document, or only the retrieved passages. Ask for it in writing.',
      tiles: [
        { big: 'On your servers', l1: 'nothing leaves; a machine to provide and to run', l2: 'open models: Llama, Mistral, Qwen, Jais' },
        { big: 'In Europe', l1: 'question and passages to a host under contract', l2: 'contract, keys and accounts in the company’s name' },
        { big: 'Public API', l1: 'question and passages go to the vendor', l2: 'ask in writing: retention, access', hot: true },
      ],
      line1: 'No option is right everywhere: a public price list can go through an API, a customer file often calls for your servers.',
      line2: 'Ask each proposal for this diagram filled in for your case: where each step runs, and who has access to it.',
      note: 'Constructed example · principle diagram, not an opinion on any vendor.',
    },
    cout: {
      title: 'Cost per month: the same assistant, three ways to run it',
      alt: 'The cost of each request, in relative units, as the volume goes from 1,000 to 5,000, 20,000 then 50,000 requests a month. API with the whole document sent with each question: 10 units per request at any volume. API with only the useful passages and a cache: 3 units. Model on your servers, with a fixed part of 40,000 units a month: 40.5 units per request at 1,000 requests, 8.5 at 5,000, 2.5 at 20,000, 1.3 at 50,000. Above about 16,000 requests a month, your servers cost the least. Constructed example, relative units.',
      header: 'Constructed example · relative units (u), not a currency; the volume rises from 1,000 to 50,000 requests a month',
      chartTitle: 'Cost per request, in units (u)',
      legend: ['API, whole documents', 'API, passages and cache', 'model on your servers'],
      stops: ['1,000 requests / month', '5,000 requests / month', '20,000 requests / month', '50,000 requests / month'],
      vals: [['10 u', '3 u', '40.5 u'], ['10 u', '3 u', '8.5 u'], ['10 u', '3 u', '2.5 u'], ['10 u', '3 u', '1.3 u']],
      totals: ['month: 10,000 · 3,000 · 40,500 u', 'month: 50,000 · 15,000 · 42,500 u', 'month: 200,000 · 60,000 · 50,000 u', 'month: 500,000 · 150,000 · 65,000 u'],
      band: 'APIs are paid per request; your servers, mostly as a fixed part. Here, above about 16,000 requests a month, your servers cost the least.',
      tiles: [
        { big: '10 u per request', l1: 'the whole document goes with every question', l2: 'cost follows volume, with no step' },
        { big: '3 u per request', l1: 'only the useful passages go, the start cached', l2: 'same evaluation set replayed: same score' },
        { big: 'about 16,000 / month', l1: 'above it, the model on your servers costs the least', l2: 'fixed part: machine, operations, updates', hot: true },
      ],
      line1: 'Ask for the cost per request and per document at your volume, before signing, apart from development and hosting.',
      line2: 'Then read it every week: a longer question, one more document in retrieval, and it moves.',
      note: 'Constructed example · relative units, fictitious volumes and costs; fixed part of the servers: 40,000 u a month.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'وكالة ذكاء اصطناعي · الجزائر · 2027', title: ['ثلاثة عروض،', 'خمسون سؤالاً'],
      subtitle: 'اختيار شركة ذكاء اصطناعي على بياناتكم أنتم: الأجوبة الخاطئة، مكان البيانات، وتكلفة الطلب الواحد',
      names: ['العرض أ', 'العرض ب', 'العرض ج'], tallies: ['15 خاطئاً من 50', '9 خاطئة من 50', 'خطآن من 50'],
      legend: ['جواب صحيح', 'جواب خاطئ', '«لا أعرف»'],
    },
    essai: {
      title: 'ثلاثة عروض، خمسون سؤالاً',
      alt: 'ثلاثة عروض للمساعد نفسه في خدمة الزبائن، مجرَّبة على الأسئلة الحقيقية الخمسين نفسها، مطروحة بالترتيب. كل خانة سؤال: فاتحة، الجواب صحيح؛ برتقالية، الجواب خاطئ؛ وعليها علامة استفهام، أجاب المساعد «لا أعرف». العرض أ: 31 صحيحاً، 15 خاطئاً، 4 «لا أعرف»، أي 30 بالمئة من الأجوبة خاطئة. العرض ب: 36 صحيحاً، 9 خاطئة، 5 «لا أعرف»، 18 بالمئة. العرض ج: 41 صحيحاً، خطآن، 7 «لا أعرف»، 4 بالمئة. وعلى الأسئلة الستة التي لا جواب مكتوباً لها، يختلق العرضان أ وب أربعة أجوبة لكل منهما، ويجيب العرض ج «لا أعرف» عن الستة. مثال مركَّب.',
      header: 'مثال مركَّب · موزّع قطع غيار، مساعد خدمة الزبائن، 50 سؤالاً حقيقياً',
      chartTitle: 'الأسئلة الخمسون، بالترتيب، مطروحة على العروض الثلاثة',
      legend: ['جواب صحيح', 'جواب خاطئ', '«لا أعرف»'],
      cols: [
        { name: 'العرض أ', sub: 'عرض توضيحي عام، واجهة برمجية عامة' },
        { name: 'العرض ب', sub: 'منصة مساعد جاهزة للاستعمال' },
        { name: 'العرض ج', sub: 'تطوير على المقاس، تجربة مدفوعة' },
      ],
      tally: ['31 صحيحاً · 15 خاطئاً · 4 «لا أعرف»', '36 صحيحاً · 9 خاطئة · 5 «لا أعرف»', '41 صحيحاً · خطآن · 7 «لا أعرف»'],
      rate: ['أجوبة خاطئة: ' + I('30 %'), 'أجوبة خاطئة: ' + I('18 %'), 'أجوبة خاطئة: ' + I('4 %')],
      band: 'ستة من الأسئلة الخمسين لا جواب لها في الوثائق: الجواب الصحيح هو «لا أعرف»، ثم يُحال السؤال إلى شخص.',
      tiles: [
        { big: '50 سؤالاً حقيقياً', l1: 'من رسائل الزبائن، مع الجواب والصفحة المنتظرَين', l2: '44 لها جواب مكتوب، و6 بلا جواب' },
        { big: '4 أجوبة مختلَقة', l1: 'لكلٍّ من العرضين أ وب، على الأسئلة الستة بلا جواب', l2: 'تُقال بالثقة نفسها التي تُقال بها الصحيحة' },
        { big: 'أجوبة خاطئة: ' + I('4 %'), l1: 'العرض ج: خطآن، و7 «لا أعرف» منها 6 في محلها', l2: 'العتبة المحددة قبل التجربة: أقل من ' + I('5 %'), hot: true },
      ],
      line1: 'كان العرض التوضيحي لكل وكالة مقنعاً. أما على أسئلة المؤسسة، فالفارق يُقرأ في دقيقة.',
      line2: 'الجواب الخاطئ الذي يُقال بثقة يكلّف أكثر من «لا أعرف» يُحال إلى شخص.',
      note: 'مثال مركَّب · مؤسسة وعروض وأسئلة ونتائج خيالية.',
    },
    donnees: {
      title: 'إلى أين تذهب بياناتكم: مسار سؤال واحد',
      alt: 'مسار سؤال واحد في ست مراحل: سؤال الزبون، التطبيق، البحث في وثائق المؤسسة، النموذج الذي يحرّر الجواب، الجواب مع مصدره، والسجل. وثلاث طرق لاستضافتها. كل شيء على خوادمكم: لا شيء يخرج من المؤسسة. النموذج لدى مستضيف في أوروبا: السؤال والمقاطع المسترجَعة تذهب إلى النموذج، بعقد باسم المؤسسة. واجهة برمجية عامة لدى مزوّد: السؤال والمقاطع تذهب إلى المزوّد، والسجل موجود لديه أيضاً. مخطط مبدئي لمثال مركَّب.',
      header: 'مثال مركَّب · السؤال نفسه، وثلاث طرق لاستضافة المساعد',
      chainTitle: 'مسار سؤال واحد', chainSub: 'ست مراحل، من الزبون إلى السجل',
      steps: [['السؤال', 'يكتبه الزبون'], ['التطبيق', 'موقع أو تطبيق'], ['البحث', 'في وثائقكم'], ['النموذج', 'يحرّر الجواب'], ['الجواب', 'مع المصدر'], ['السجل', 'كل شيء محفوظ']],
      options: [
        { name: 'كل شيء على خوادمكم', l1: 'ما يخرج من المؤسسة: لا شيء', l2: 'من يرى: فريقكم', cells: [['لديكم'], ['خوادمكم'], ['خوادمكم'], ['خوادمكم', 'نموذج مفتوح'], ['خوادمكم'], ['لديكم']] },
        { name: 'النموذج لدى مستضيف في أوروبا', l1: 'ما يخرج: السؤال والمقاطع المسترجَعة', l2: 'من يرى: فريقكم، والمستضيف حسب العقد', cells: [['لديكم'], ['مستضيفكم'], ['مستضيفكم'], ['أوروبا', 'بعقد باسمكم'], ['مستضيفكم'], ['لديكم']] },
        { name: 'واجهة برمجية عامة لدى مزوّد', l1: 'ما يخرج: السؤال والمقاطع المسترجَعة', l2: 'من يرى: المزوّد، حسب شروطه', cells: [['لديكم'], ['مستضيفكم'], ['مستضيفكم'], ['المزوّد', 'السؤال والمقاطع'], ['مستضيفكم'], ['لديكم', 'ولدى المزوّد']] },
      ],
      band: 'ما يخرج مع السؤال يتوقف على طريقة البناء: الوثيقة كاملة، أو المقاطع المسترجَعة وحدها. اطلبوا ذلك كتابةً.',
      tiles: [
        { big: 'على خوادمكم', l1: 'لا شيء يخرج؛ وجهاز يجب توفيره وتشغيله', l2: 'نماذج مفتوحة: ' + I('Llama, Mistral, Qwen, Jais') },
        { big: 'في أوروبا', l1: 'السؤال والمقاطع إلى مستضيف بعقد', l2: 'العقد والمفاتيح والحسابات باسم المؤسسة' },
        { big: 'واجهة برمجية عامة', l1: 'السؤال والمقاطع تذهب إلى المزوّد', l2: 'يُطلب كتابةً: مدة الحفظ، ومن يطّلع', hot: true },
      ],
      line1: 'لا يوجد خيار صالح في كل الحالات: قائمة أسعار عامة قد تمر عبر واجهة برمجية، أما ملف زبون فيستدعي غالباً خوادمكم.',
      line2: 'اطلبوا من كل عرض هذا المخطط مملوءاً لحالتكم: مكان كل مرحلة، ومن يطّلع عليها.',
      note: 'مثال مركَّب · مخطط مبدئي، لا رأي في أي مزوّد.',
    },
    cout: {
      title: 'التكلفة في الشهر: المساعد نفسه، وثلاث طرق لتشغيله',
      alt: 'تكلفة الطلب الواحد، بوحدات نسبية، حين يرتفع الحجم من 1000 إلى 5000 ثم 20000 ثم 50000 طلب في الشهر. واجهة برمجية تُرسَل إليها الوثيقة كاملة مع كل سؤال: 10 وحدات للطلب مهما كان الحجم. واجهة برمجية تُرسَل إليها المقاطع المفيدة وحدها مع ذاكرة مؤقتة: 3 وحدات. نموذج على خوادمكم بجزء ثابت قدره 40000 وحدة في الشهر: 40,5 وحدة للطلب عند 1000 طلب، و8,5 عند 5000، و2,5 عند 20000، و1,3 عند 50000. وفوق نحو 16000 طلب في الشهر، تكون خوادمكم الأقل تكلفة. مثال مركَّب بوحدات نسبية.',
      header: 'مثال مركَّب · وحدات نسبية، لا عملة؛ الحجم يرتفع من ' + I('1 000') + ' إلى ' + I('50 000') + ' طلب في الشهر',
      chartTitle: 'تكلفة الطلب الواحد، بالوحدات',
      legend: ['واجهة برمجية، وثائق كاملة', 'واجهة برمجية، مقاطع وذاكرة مؤقتة', 'نموذج على خوادمكم'],
      stops: [I('1 000') + ' طلب / شهر', I('5 000') + ' طلب / شهر', I('20 000') + ' طلب / شهر', I('50 000') + ' طلب / شهر'],
      vals: [['10 وحدات', '3 وحدات', I('40,5') + ' وحدة'], ['10 وحدات', '3 وحدات', I('8,5') + ' وحدة'], ['10 وحدات', '3 وحدات', I('2,5') + ' وحدة'], ['10 وحدات', '3 وحدات', I('1,3') + ' وحدة']],
      totals: ['الشهر: ' + I('10 000 · 3 000 · 40 500') + ' وحدة', 'الشهر: ' + I('50 000 · 15 000 · 42 500') + ' وحدة', 'الشهر: ' + I('200 000 · 60 000 · 50 000') + ' وحدة', 'الشهر: ' + I('500 000 · 150 000 · 65 000') + ' وحدة'],
      band: 'الواجهات البرمجية تُدفع بالطلب، وخوادمكم في الغالب بجزء ثابت. وهنا، فوق نحو ' + I('16 000') + ' طلب في الشهر، تكون خوادمكم الأقل تكلفة.',
      tiles: [
        { big: '10 وحدات للطلب', l1: 'الوثيقة كاملة ترافق كل سؤال', l2: 'التكلفة تتبع الحجم، دون عتبة' },
        { big: '3 وحدات للطلب', l1: 'المقاطع المفيدة وحدها، وبداية الطلب محفوظة مؤقتاً', l2: 'مجموعة التقييم نفسها: النتيجة نفسها' },
        { big: 'نحو ' + I('16 000') + ' طلب / شهر', l1: 'فوقها، النموذج على خوادمكم هو الأقل تكلفة', l2: 'الجزء الثابت: الجهاز، التشغيل، التحديثات', hot: true },
      ],
      line1: 'اطلبوا تكلفة الطلب الواحد والوثيقة الواحدة عند حجمكم، قبل التوقيع، منفصلة عن التطوير والاستضافة.',
      line2: 'ثم اقرؤوها كل أسبوع: سؤال أطول، أو وثيقة إضافية في البحث، فتتحرك.',
      note: 'مثال مركَّب · وحدات نسبية، وأحجام وتكاليف خيالية؛ الجزء الثابت للخوادم: ' + I('40 000') + ' وحدة في الشهر.',
    },
  },
};
