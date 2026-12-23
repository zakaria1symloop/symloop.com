// Bespoke animated figures for the 2027 "créer une plateforme en ligne en Algérie" pillar page.
//  coverArt(): the cover; four supply nodes and four demand nodes wired to a platform drawn as a stack of
//              six floors (accounts, two sides, payment, notifications, back office, moderation); packets
//              cross the stack in both directions while six type chips light in turn.
//  quelle():   "which platform". Six type cards, a shared core of six cells, then fourteen specific blocks.
//              The reader picks a type (data-choice): its blocks light up, solid accent for the first
//              version, dashed for later; the others dim; the two sides of that type are named in the core.
//              The JPG has no wrapper: every block lit, with the numbers of the types that use it.
//  cotes():    "the two sides". Two hundred seller dots fill column by column (range, data-v and --v);
//              visitors travel to a search point, then to "find" or to "leave empty-handed" in proportion
//              to the curve; a cursor runs on the curve across three zones. Constructed example.
//  webapp():   web first or app first. Two vertical six-month ladders climbed by a marker in parallel;
//              each rung is a card, each change shipped a small bar. Constructed example.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes are
// the finished state for the JPG (200 sellers, every block lit, every rung climbed).
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 16;
const TINT = 'rgba(242,181,68,0.08)';
const AMBER = 'rgba(242,181,68,0.16)';
const DARK = '#0b0b0b';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => n.toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.5))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-pulse,svg .${P}-flow{animation:none !important}svg .${P}-pt{display:none}.${P}-t{transition:none !important}}`;
const pulse = (P) => `@keyframes ${P}-pl{0%,100%{opacity:1}50%{opacity:.5}}.${P}-pulse{animation:${P}-pl 2.4s ease-in-out infinite}`;
const flow = (P) => `@keyframes ${P}-fl{to{stroke-dashoffset:-18}}.${P}-flow{animation:${P}-fl 1.2s linear infinite}`;
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1, cls = '') => `<line${cls ? ` class="${cls}"` : ''} x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
function footer(c, t, y) { return tx(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + tx(c, 80, y + 26, t.note, { size: 10, font: 'mono', fill: C.fg55 }); }

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'plc'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.4, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 176 + i * 70, l, { size: 60, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 292, t.subtitle, 96, 2, 25, { size: 17, fill: C.fg55 });
  // the six types, lit in turn
  t.types.forEach((ty, i) => {
    const x = 80 + i * 175; const a = 8 + i * 14;
    css.push(`@keyframes ${P}-ty${i}{0%,${a}%{opacity:0}${a + 2}%,${a + 12}%{opacity:1}${a + 15}%,100%{opacity:0}}`);
    s += rect(c, x, 348, 165, 30, { stroke: C.line2, fill: C.fill }) + `<g opacity="${i === 0 ? 1 : 0}" style="animation:${P}-ty${i} ${LOOP}s linear infinite">` + rect(c, x, 348, 165, 30, { stroke: C.accent, sw: 1.4, fill: AMBER }) + '</g>'
      + tx(c, x + 82.5, 368, ty, { size: 12, fill: C.fg, anchor: 'middle', weight: 400 });
  });
  // the platform: six floors
  const PX = 430; const PW = 340; const PY = 402; const FH = 35;
  t.core.forEach((l, i) => {
    const y = PY + i * FH;
    s += `<g style="animation:${show(css, P, `fl${i}`, 2 + (5 - i) * 3)}">` + rect(c, PX, y, PW, FH - 6, { stroke: i === 2 ? C.accent : C.line2, fill: i === 2 ? TINT : DARK }) + rect(c, PX + 10, y + 10, 9, 9, { stroke: 'none', fill: i === 2 ? C.accent : C.fg35 })
      + tx(c, PX + 32, y + 19, l, { size: 12.5, fill: C.fg }) + '</g>';
  });
  // both sides, wired to the stack, with packets
  s += tx(c, 130, 414, t.supplyLabel, { size: 11, font: 'mono', fill: C.accent, anchor: 'middle', letter: 1.5, upper: true });
  s += tx(c, 1070, 414, t.demandLabel, { size: 11, font: 'mono', fill: C.accent, anchor: 'middle', letter: 1.5, upper: true });
  [0, 1, 2, 3].forEach((k) => {
    const y = 446 + k * 46; const yc = PY + FH * 1.2 + k * FH;
    s += seg(c, 206, y, PX - 4, yc, C.line2, '3 6', 1, `${P}-flow`) + seg(c, PX + PW + 4, yc, 994, y, C.line2, '3 6', 1, `${P}-flow`);
    s += rect(c, 60, y - 15, 144, 30, { stroke: C.line2, fill: DARK, r: 15 }) + tx(c, 132, y + 5, t.supply[k], { size: 12, fill: C.fg70, anchor: 'middle' });
    s += rect(c, 996, y - 15, 144, 30, { stroke: C.line2, fill: DARK, r: 15 }) + tx(c, 1068, y + 5, t.demand[k], { size: 12, fill: C.fg70, anchor: 'middle' });
    const dx1 = f1((PX - 8 - 208) * sg); const dy1 = f1(yc - y); const dl = (-k * 1.3).toFixed(1);
    css.push(`@keyframes ${P}-s${k}{0%{transform:translate(0px,0px);opacity:0}10%{opacity:1}80%{transform:translate(${dx1}px,${dy1}px);opacity:1}90%,100%{transform:translate(${dx1}px,${dy1}px);opacity:0}}`);
    css.push(`@keyframes ${P}-d${k}{0%{transform:translate(0px,0px);opacity:0}10%{opacity:1}80%{transform:translate(${f1(-(PX - 8 - 208) * sg)}px,${dy1}px);opacity:1}90%,100%{transform:translate(${f1(-(PX - 8 - 208) * sg)}px,${dy1}px);opacity:0}}`);
    s += `<g class="${P}-pt" style="animation:${P}-s${k} 5.2s ease-in-out ${dl}s infinite">` + circle(c, 208, y, 4.5, { fill: C.accent }) + '</g>';
    s += `<g class="${P}-pt" style="animation:${P}-d${k} 5.2s ease-in-out ${dl}s infinite">` + circle(c, 992, y, 4.5, { fill: C.fg }) + '</g>';
  });
  s += text(c, 600, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: rtl ? 0 : 2 });
  css.push(flow(P));
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 1. which platform ─────────────────────────────────────────────────────
export const TYPES = ['market', 'resa', 'form', 'relation', 'saas', 'billet'];
const BLK = ['cat', 'liv', 'rev', 'avis', 'ver', 'geo', 'cal', 'acp', 'quota', 'qr', 'vid', 'quiz', 'abo', 'ten'];
// per type: 1 = first version, 2 = later
const USE = {
  market: { cat: 1, liv: 1, rev: 1, avis: 2, ver: 2 },
  resa: { cal: 1, acp: 1, rev: 2, avis: 2 },
  form: { vid: 1, quiz: 2, abo: 2 },
  relation: { geo: 1, ver: 1, avis: 1, cal: 2, rev: 2 },
  saas: { ten: 1, abo: 1 },
  billet: { qr: 1, quota: 1, acp: 2, rev: 2 },
};

export function quelle(t, rtl) {
  const c = ctx(rtl); const P = 'plq'; const css = []; const H = 700;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  // six type cards
  t.types.forEach((ty, i) => {
    const x = 80 + i * 175;
    s += rect(c, x, 110, 165, 60, { stroke: C.line2, fill: DARK });
    s += `<g class="${P}-t ${P}-tc ${P}-tc${i}" opacity="0">` + rect(c, x - 1, 109, 167, 62, { stroke: C.accent, sw: 2, fill: AMBER }) + seg(c, x + 82.5, 172, x + 82.5, 206, C.accent, '5 4', 2, `${P}-flow`) + '</g>';
    s += seg(c, x + 82.5, 170, x + 82.5, 206, C.line);
    s += tx(c, x + 12, 130, ty.name, { size: 13, fill: C.fg, weight: 500 }) + tx(c, x + 153, 130, String(i + 1).padStart(2, '0'), { size: 9, font: 'mono', fill: C.accent, anchor: 'end' });
    s += lines(c, x + 12, 147, ty.sub, 26, 2, 13, { size: 10, fill: C.fg55 });
  });
  // the shared core
  s += rect(c, 80, 206, 1040, 124, { stroke: C.line2, fill: C.fill });
  s += tx(c, 92, 224, t.coreLabel, { size: 9.5, font: 'mono', fill: C.accent, letter: 1.2, upper: true });
  t.core.forEach((k, i) => {
    const x = 92 + i * 170.4;
    s += `<g style="animation:${show(css, P, `co${i}`, 2 + i * 2)}">` + rect(c, x, 234, 162, 62, { stroke: C.fg35, fill: DARK }) + tx(c, x + 10, 254, k.name, { size: 12, fill: C.fg, weight: 500 }) + lines(c, x + 10, 271, k.sub, 27, 2, 13, { size: 9.5, fill: C.fg55 }) + '</g>';
  });
  s += `<g class="${P}-t ${P}-sg">` + tx(c, 92, 318, t.sidesAll, { size: 11, fill: C.fg70 }) + '</g>';
  t.types.forEach((ty, i) => { s += `<g class="${P}-t ${P}-sd ${P}-sd${i}" opacity="0">` + tx(c, 92, 318, ty.sides, { size: 11, fill: C.accent, weight: 400 }) + '</g>'; });
  // the specific blocks
  s += tx(c, 80, 358, t.blockLabel, { size: 9.5, font: 'mono', fill: C.fg55, letter: 1.2, upper: true });
  BLK.forEach((k, b) => {
    const x = 80 + (b % 7) * 150; const y = 370 + Math.floor(b / 7) * 102; const d = t.blocks[k];
    const nums = TYPES.map((ty, i) => (USE[ty][k] ? String(i + 1).padStart(2, '0') : null)).filter(Boolean).join(' · ');
    s += `<g class="${P}-t ${P}-b ${P}-b${b}"><g style="animation:${show(css, P, `bl${b}`, 14 + b * 1.6)}">`;
    s += rect(c, x, y, 140, 92, { stroke: C.line2, fill: DARK });
    s += lines(c, x + 9, y + 18, d.name, 21, 2, 14, { size: 11, fill: C.fg, weight: 500 }) + lines(c, x + 9, y + 47, d.sub, 25, 2, 12, { size: 9, fill: C.fg55 });
    s += `<g class="${P}-ch">` + text(c, x + 9, y + 81, rtl ? I(nums) : nums, { size: 9, font: 'mono', fill: C.accent }) + '</g></g></g>';
    s += `<g class="${P}-t ${P}-v ${P}-v${b}" opacity="0"><g class="${P}-pulse">` + rect(c, x, y, 140, 92, { stroke: C.accent, sw: 2, fill: TINT }) + '</g>' + rect(c, x + 8, y + 71, 74, 14, { stroke: 'none', fill: C.accent }) + tx(c, x + 45, y + 81.5, t.v1, { size: 9, fill: DARK, anchor: 'middle', weight: 500 }) + '</g>';
    s += `<g class="${P}-t ${P}-l ${P}-l${b}" opacity="0">` + rect(c, x, y, 140, 92, { stroke: C.fg55, sw: 1.2, dash: '5 4' }) + rect(c, x + 8, y + 71, 60, 14, { stroke: C.fg55, dash: '3 2' }) + tx(c, x + 38, y + 81.5, t.later, { size: 9, fill: C.fg70, anchor: 'middle' }) + '</g>';
  });
  // Reader-driven state (Visual.jsx sets data-choice on the wrapper).
  css.push(`.${P}-t{transition:opacity .35s ease}[data-choice] .${P}-b{opacity:.2}[data-choice] .${P}-ch,[data-choice] .${P}-sg{opacity:0}`);
  TYPES.forEach((ty, i) => {
    const w = `[data-choice="${ty}"] .${P}-`;
    css.push(`${w}tc${i},${w}sd${i}{opacity:1}`);
    BLK.forEach((k, b) => { const u = USE[ty][k]; if (u) css.push(`${w}b${b},${w}${u === 1 ? 'v' : 'l'}${b}{opacity:1}`); });
  });
  s += rect(c, 80, 580, 1040, 40, { stroke: C.line2, fill: C.fill }) + tx(c, 96, 605, t.band, { size: 11.5, fill: C.fg });
  s += footer(c, t, 648);
  css.push(pulse(P), flow(P));
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 2. the two sides ──────────────────────────────────────────────────────
// Constructed model, not a measurement: share of 100 visitors who find what they came for.
export const found = (v) => Math.round((100 * v * v) / (v * v + 3600));
const ZONE = (v) => (v < 40 ? 0 : v < 80 ? 1 : 2);
export const STEPS = Array.from({ length: 21 }, (_, i) => i * 10);

export function cotes(t, rtl) {
  const c = ctx(rtl); const P = 'plk'; const css = []; const H = 720; const sg = rtl ? -1 : 1;
  const F0 = found(200);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + `<g class="${P}-root">`;
  s += tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  // supply: two hundred dots, ten per column
  s += tx(c, 80, 126, t.supplyLabel, { size: 10, font: 'mono', fill: C.fg55, letter: 1, upper: true });
  for (let k = 0; k < 20; k += 1) {
    const x = 90 + k * 17; let ring = ''; let full = '';
    for (let r = 0; r < 10; r += 1) { const y = 148 + r * 17; ring += circle(c, x, y, 4.8, { stroke: C.line2 }); full += circle(c, x, y, 4.8, { fill: C.accent }); }
    s += ring + `<g class="${P}-t ${P}-g${k}">${full}</g>`;
    css.push(`[data-v] .${P}-g${k}{opacity:clamp(0, calc(var(--v) / 10 - ${k}), 1)}`);
  }
  [[4, '40'], [8, '80']].forEach(([k, l]) => { const x = 90 + k * 17 - 8.5; s += seg(c, x, 138, x, 312, C.fg35, '3 4') + tx(c, x, 328, l, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  s += lines(c, 80, 350, t.dotNote, 66, 2, 14, { size: 10.5, fill: C.fg55 });
  // demand: a hundred visitors, a search point, two exits
  s += tx(c, 480, 126, t.demandLabel, { size: 10, font: 'mono', fill: C.fg55, letter: 1, upper: true });
  s += seg(c, 504, 226, 636, 226, C.fg35, '3 4') + seg(c, 668, 218, 756, 178, C.accent, '3 4') + seg(c, 668, 234, 756, 284, C.fg35, '3 4');
  s += circle(c, 490, 226, 14, { stroke: C.fg55, fill: DARK }) + tx(c, 490, 230, '100', { size: 9.5, font: 'mono', fill: C.fg, anchor: 'middle' });
  s += tx(c, 490, 262, t.visitors, { size: 10, fill: C.fg55, anchor: 'middle' });
  s += circle(c, 652, 226, 16, { stroke: C.fg, sw: 1.4, fill: DARK }) + circle(c, 650, 224, 5.5, { stroke: C.fg, sw: 1.6 }) + seg(c, 654, 228, 659, 233, C.fg, '', 1.8) + tx(c, 652, 264, t.search, { size: 10, fill: C.fg55, anchor: 'middle' });
  const box = (y, name, cls, pct, color, dash) => rect(c, 760, y, 360, 70, { stroke: color, fill: dash ? 'none' : TINT, dash }) + tx(c, 776, y + 26, name, { size: 13, fill: C.fg, weight: 500 })
    + rect(c, 776, y + 42, 328, 10, { stroke: 'none', fill: 'rgba(255,255,255,0.08)' })
    + `<g class="${P}-t ${cls}" transform="translate(${c.X(776)} 0) scale(${pct / 100} 1) translate(${-c.X(776)} 0)">` + rect(c, 776, y + 42, 328, 10, { stroke: 'none', fill: color }) + '</g>';
  s += box(142, t.find, `${P}-bf`, F0, C.accent, '') + box(250, t.leave, `${P}-bl`, 100 - F0, 'rgba(255,255,255,0.55)', '5 4');
  const O = `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;`;
  css.push(`[data-v] .${P}-bf{${O}transform:scaleX(calc(var(--f) / 100))}[data-v] .${P}-bl{${O}transform:scaleX(calc((100 - var(--f)) / 100))}.${P}-t{transition:opacity .25s,transform .25s}`);
  css.push(`@keyframes ${P}-kf{0%{transform:translate(0px,0px);opacity:0}6%{opacity:1}52%{transform:translate(${162 * sg}px,0px);opacity:1}86%{transform:translate(${266 * sg}px,-48px);opacity:1}94%,100%{transform:translate(${284 * sg}px,-52px);opacity:0}}`);
  css.push(`@keyframes ${P}-kl{0%{transform:translate(0px,0px);opacity:0}6%{opacity:1}52%{transform:translate(${162 * sg}px,0px);opacity:1}86%{transform:translate(${266 * sg}px,58px);opacity:1}94%,100%{transform:translate(${284 * sg}px,64px);opacity:0}}`);
  // ten travellers; how many take the "find" exit follows --n
  for (let j = 0; j < 10; j += 1) {
    const dl = (-((j * 7) % 10) * 0.5).toFixed(1);
    s += `<g class="${P}-pt ${P}-pf${j}" opacity="0"><g style="animation:${P}-kf 5s linear ${dl}s infinite">` + circle(c, 490, 226, 5, { fill: C.accent }) + '</g></g>';
    s += `<g class="${P}-pt ${P}-pl${j}" opacity="0"><g style="animation:${P}-kl 5s linear ${dl}s infinite">` + circle(c, 490, 226, 5, { fill: C.fg55 }) + '</g></g>';
    css.push(`.${P}-pf${j}{opacity:clamp(0, calc(var(--n) - ${j}), 1)}.${P}-pl${j}{opacity:clamp(0, calc(${j + 1} - var(--n)), 1)}`);
  }
  css.push(`.${P}-root{--n:${Math.round(F0 / 10)};--f:${F0}}`);
  // the curve and its three zones
  const X = (v) => 150 + v * 4.85; const Y = (p) => 560 - p * 1.4;
  s += tx(c, 80, 402, t.chartLabel, { size: 10, font: 'mono', fill: C.fg55, letter: 1, upper: true });
  [[0, 40], [40, 80], [80, 200]].forEach(([a, b], k) => { s += rect(c, X(a), Y(100), X(b) - X(a), 140, { stroke: C.line, fill: k === 2 ? TINT : k === 1 ? 'rgba(255,255,255,0.05)' : 'none' }); });
  [0, 50, 100].forEach((p) => { s += seg(c, 144, Y(p), 150, Y(p), C.fg35) + tx(c, 138, Y(p) + 4, rtl ? I(`${p} %`) : `${p} %`, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'end' }); });
  [0, 40, 80, 120, 160, 200].forEach((v) => { s += tx(c, X(v), 577, String(v), { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  const pts = []; for (let v = 0; v <= 200; v += 5) pts.push(`${f1(c.X(X(v)))},${f1(Y((100 * v * v) / (v * v + 3600)))}`);
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.fg}" stroke-width="2"/>`;
  const DX = (v) => (X(v) - X(0)) * sg; const DY = (v) => Y((100 * v * v) / (v * v + 3600)) - Y(0);
  s += `<g class="${P}-t ${P}-cur" transform="translate(${f1(DX(200))} 0)">` + seg(c, X(0), Y(100), X(0), Y(0), C.accent, '4 3', 1.4) + '</g>';
  s += `<g class="${P}-t ${P}-dot" transform="translate(${f1(DX(200))} ${f1(DY(200))})">` + `<g class="${P}-pulse">` + circle(c, X(0), Y(0), 11, { fill: AMBER }) + '</g>' + circle(c, X(0), Y(0), 5.5, { fill: C.accent }) + '</g>';
  // the three situations
  t.zones.forEach((z, k) => {
    const x = 80 + k * 350;
    s += rect(c, x, 592, 340, 54, { stroke: C.line2, fill: DARK });
    s += `<g class="${P}-t ${P}-zo ${P}-zo${k}" opacity="${k === 2 ? 1 : 0}">` + rect(c, x, 592, 340, 54, { stroke: C.accent, sw: 2, fill: AMBER }) + '</g>';
    s += tx(c, x + 14, 613, z.name, { size: 12.5, fill: C.fg, weight: 500 }) + tx(c, x + 14, 633, z.sub, { size: 10.5, fill: C.fg70 });
  });
  s += footer(c, t, 674) + '</g>';
  css.push(`[data-v] .${P}-zo{opacity:0}`);
  STEPS.forEach((v) => {
    const w = `[data-v="${v}"] .${P}-`; const f = found(v);
    css.push(`${w}root{--n:${Math.round(f / 10)};--f:${f}}${w}cur{transform:translate(${f1(DX(v))}px,0px)}${w}dot{transform:translate(${f1(DX(v))}px,${f1(DY(v))}px)}${w}zo${ZONE(v)}{opacity:1}`);
  });
  css.push(pulse(P));
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 3. web first or app first ─────────────────────────────────────────────
const SHIPPED = [[0, 0, 2, 4, 4, 4], [0, 0, 0, 0, 1, 2]]; // changes shipped per month (constructed example)
const FIRST = [2, 4]; // rung where the first real users arrive

export function webapp(t, rtl) {
  const c = ctx(rtl); const P = 'plw'; const css = []; const H = 720;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  const Y = (i) => 196 + i * 66; const at = (i) => 4 + i * 13;
  t.lanes.forEach((ln, k) => {
    const x0 = 80 + k * 540; const LX = x0 + 20;
    // a browser frame or a phone
    if (k === 0) s += rect(c, x0, 112, 40, 30, { stroke: C.accent, sw: 1.4, r: 3 }) + rect(c, x0, 112, 40, 8, { stroke: 'none', fill: C.accent });
    else s += rect(c, x0 + 9, 108, 22, 38, { stroke: C.fg70, sw: 1.4, r: 4 }) + rect(c, x0 + 16, 139, 8, 2, { stroke: 'none', fill: C.fg70 });
    s += tx(c, x0 + 56, 125, ln.name, { size: 16, fill: C.fg, weight: 500 }) + tx(c, x0 + 56, 143, ln.sub, { size: 10.5, fill: C.fg55 });
    s += seg(c, LX, Y(0), LX, Y(5), C.line2, '', 2);
    s += tx(c, x0 + 500, 158, t.shipLabel, { size: 9, font: 'mono', fill: C.fg55, anchor: 'end' });
    ln.rungs.forEach((r, i) => {
      const y = Y(i); const first = FIRST[k] === i;
      s += circle(c, LX, y, 14, { stroke: C.line2, fill: DARK }) + tx(c, LX, y + 4, t.months[i], { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' });
      s += `<g style="animation:${show(css, P, `r${k}${i}`, at(i) + 1)}">` + circle(c, LX, y, 14, { stroke: first ? C.accent : C.fg55, sw: first ? 2 : 1.2, fill: first ? AMBER : 'none' });
      s += rect(c, x0 + 46, y - 27, 454, 54, { stroke: first ? C.accent : C.line2, fill: first ? TINT : DARK, sw: first ? 1.6 : 1 });
      const ls = wrap(r, 58).slice(0, 2);
      ls.forEach((l, m) => { s += tx(c, x0 + 60, y + 4 + (m - (ls.length - 1) / 2) * 17, l, { size: 12, fill: first ? C.fg : C.fg70 }); });
      for (let m = 0; m < SHIPPED[k][i]; m += 1) s += rect(c, x0 + 480 - m * 9, y - 8, 5, 16, { stroke: 'none', fill: k === 0 ? C.accent : C.fg70 });
      s += '</g>';
    });
    css.push(`@keyframes ${P}-m${k}{0%,${at(0)}%{transform:translateY(0px);opacity:1}${[1, 2, 3, 4, 5].map((i) => `${at(i) - 4}%{transform:translateY(${(i - 1) * 66}px)}${at(i)}%{transform:translateY(${i * 66}px);opacity:1}`).join('')}92%{transform:translateY(330px);opacity:1}96%,100%{transform:translateY(330px);opacity:0}}`);
    s += `<g opacity="0" style="animation:${P}-m${k} ${LOOP}s ease-in-out infinite">` + circle(c, LX, Y(0), 18, { stroke: C.accent, sw: 2 }) + '</g>';
    s += `<g style="animation:${show(css, P, `sm${k}`, 78)}">` + rect(c, x0, 572, 500, 52, { stroke: k === 0 ? C.accent : C.line2, fill: C.fill }) + tx(c, x0 + 14, 593, ln.sum[0], { size: 12, fill: C.fg, weight: 500 }) + tx(c, x0 + 14, 612, ln.sum[1], { size: 11, fill: C.fg70 }) + '</g>';
  });
  s += footer(c, t, 658);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    quelle: { label: 'Votre plateforme', options: ['marketplace', 'réservation', 'formation', 'mise en relation', 'SaaS', 'billetterie'], read: {
      market: "Marketplace : construisez d'abord une seule catégorie avec le catalogue multi-vendeurs, la commande livrée par wilaya et la commission notée au back office, puis lisez « Après Jumia, créer une marketplace en Algérie ».",
      resa: "Réservation : construisez d'abord un calendrier de disponibilités fiable pour un seul type d'offre, avec l'acompte et les règles d'annulation, puis lisez « Créer l'équivalent de Booking en Algérie ».",
      form: "Formation : construisez d'abord un seul cours complet, payé puis ouvert en vidéos protégées avec le suivi de chaque élève, puis lisez « Comment créer une plateforme de formation en ligne en Algérie ».",
      relation: "Mise en relation : construisez d'abord un seul métier dans une seule ville, avec des prestataires vérifiés, la demande envoyée dans leur zone et l'avis après l'intervention, puis lisez « Comment créer une plateforme de mise en relation en Algérie ».",
      saas: "SaaS : construisez d'abord un seul processus métier pour un seul type de client, avec un espace séparé par entreprise et l'abonnement, puis lisez « Agence de développement SaaS en Algérie ».",
      billet: "Billetterie : construisez d'abord un seul événement de bout en bout, quotas par catégorie, billet QR et contrôle à la porte même hors ligne, puis lisez « Créer une plateforme de billetterie en ligne en Algérie ».",
    } },
    cotes: { label: 'Vendeurs ou prestataires au lancement',
      zero: "Exemple construit : sans aucun vendeur au lancement, les 100 visiteurs cherchent, ne trouvent rien et repartent.",
      head: (v, f) => `Exemple construit : avec ${v} vendeurs ou prestataires au lancement, sur 100 visiteurs, ${f} trouvent et ${100 - f} repartent sans rien ; `,
      tail: ["la plateforme paraît vide, n'ouvrez pas encore aux acheteurs.", 'vous êtes au seuil : continuez à recruter dans la même ville et la même catégorie avant de faire de la publicité.', "les commandes arrivent et l'offre a une raison de rester : vous pouvez préparer la ville ou la catégorie suivante."] },
  },
  en: {
    quelle: { label: 'Your platform', options: ['marketplace', 'booking', 'training', 'matching', 'SaaS', 'ticketing'], read: {
      market: 'Marketplace: first build a single category with the multi-seller catalogue, orders delivered by wilaya and the commission recorded in the back office, then read “After Jumia, creating a marketplace in Algeria”.',
      resa: 'Booking: first build a reliable availability calendar for a single type of offer, with the deposit and the cancellation rules, then read “Creating the equivalent of Booking in Algeria”.',
      form: 'Training: first build one complete course, paid for and then opened as protected videos with progress for every learner, then read “How to create an online training platform in Algeria”.',
      relation: 'Matching: first build a single trade in a single city, with verified providers, requests sent to their area and a review after the job, then read “How to create a matching platform in Algeria”.',
      saas: 'SaaS: first build one business process for one type of customer, with a separate space per company and the subscription, then read “SaaS development agency in Algeria”.',
      billet: 'Ticketing: first build one event end to end, quotas per ticket category, a QR ticket and a door check that works offline, then read “Creating an online ticketing platform in Algeria”.',
    } },
    cotes: { label: 'Sellers or providers at launch',
      zero: 'Constructed example: with no seller at launch, the 100 visitors search, find nothing and leave.',
      head: (v, f) => `Constructed example: with ${v} sellers or providers at launch, out of 100 visitors, ${f} find something and ${100 - f} leave empty-handed; `,
      tail: ['the platform looks empty, so do not open to buyers yet.', 'you are at the threshold: keep recruiting in the same city and the same category before advertising.', 'orders arrive and the supply has a reason to stay: you can prepare the next city or category.'] },
  },
  ar: {
    quelle: { label: 'منصتكم', options: ['متجر متعدد البائعين', 'حجز', 'تكوين', 'ربط بمقدّمي الخدمات', I('SaaS'), 'تذاكر'], read: {
      market: 'المتجر متعدد البائعين: ابنوا أولاً فئة واحدة مع كتالوج متعدد البائعين، وطلبات تُسلَّم حسب الولاية، وعمولة مسجَّلة في لوحة الإدارة، ثم اقرؤوا «بعد جوميا: إنشاء متجر متعدد البائعين في الجزائر».',
      resa: 'الحجز: ابنوا أولاً تقويم توفّر موثوقاً لنوع واحد من العروض، مع العربون وقواعد الإلغاء، ثم اقرؤوا «إنشاء منصة مثل Booking في الجزائر».',
      form: 'التكوين: ابنوا أولاً دورة واحدة كاملة تُدفع ثم تُفتح بفيديوهات محمية مع متابعة كل متعلّم، ثم اقرؤوا «كيف تنشئون منصة تكوين عبر الإنترنت في الجزائر».',
      relation: 'الربط بمقدّمي الخدمات: ابنوا أولاً مهنة واحدة في مدينة واحدة، بمقدّمي خدمات جرى التحقق منهم، وطلب يُرسَل إلى من هم في المنطقة، وتقييم بعد الخدمة، ثم اقرؤوا «كيف تنشئون منصة ربط بمقدّمي الخدمات في الجزائر».',
      saas: 'منصة ' + I('SaaS') + ': ابنوا أولاً عملية مهنية واحدة لنوع واحد من الزبائن، مع فضاء منفصل لكل مؤسسة والاشتراك، ثم اقرؤوا «وكالة تطوير ' + I('SaaS') + ' في الجزائر».',
      billet: 'التذاكر: ابنوا أولاً فعالية واحدة من البداية إلى النهاية، بحصص لكل فئة، وتذكرة ' + I('QR') + '، ومراقبة عند الباب تعمل حتى دون اتصال، ثم اقرؤوا «إنشاء منصة تذاكر عبر الإنترنت في الجزائر».',
    } },
    cotes: { label: 'البائعون أو مقدّمو الخدمات عند الإطلاق',
      zero: 'مثال مركَّب: دون أي بائع عند الإطلاق، يبحث الزوار الـ' + I('100') + ' فلا يجدون شيئاً ويغادرون.',
      head: (v, f) => `مثال مركَّب: عدد البائعين أو مقدّمي الخدمات عند الإطلاق ${I(v)}، ومن بين ${I(100)} زائر يجد ${I(f)} ما يبحثون عنه ويغادر ${I(100 - f)} دون شيء؛ `,
      tail: ['تبدو المنصة فارغة، فلا تفتحوها للمشترين بعدُ.', 'أنتم عند العتبة: واصلوا استقطاب العرض في المدينة نفسها والفئة نفسها قبل الإعلان.', 'تصل الطلبات ويجد العرض سبباً للبقاء: يمكنكم تحضير المدينة أو الفئة التالية.'] },
  },
};

export function quelleControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).quelle;
  return { type: 'choice', label: k.label, options: TYPES.map((value, i) => ({ value, label: k.options[i] })), default: 'market', readout: (v) => k.read[v] || k.read.market };
}
export function cotesControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).cotes;
  return { type: 'range', label: k.label, min: 0, max: 200, step: 10, default: 30, format: (v) => String(v), readout: (v) => (Number(v) === 0 ? k.zero : k.head(Number(v), found(Number(v))) + k.tail[ZONE(Number(v))]) };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Créer une plateforme en ligne · Algérie · 2027', title: ['Créer une plateforme :', 'par où commencer ?'],
      subtitle: 'Ce que toutes les plateformes partagent, ce que chaque type ajoute, quoi construire en premier et comment remplir les deux côtés',
      types: ['Marketplace', 'Réservation', 'Formation', 'Mise en relation', 'SaaS', 'Billetterie'],
      core: ['Comptes et rôles', 'Offre et demande', 'Paiement CIB, Edahabia, à la livraison', 'Notifications', 'Back office', 'Modération'],
      supplyLabel: "l'offre", demandLabel: 'la demande', supply: ['vendeurs', 'hôtels', 'formateurs', 'artisans'], demand: ['acheteurs', 'voyageurs', 'élèves', 'ménages'],
    },
    quelle: {
      title: "Quelle plateforme : le socle commun, et les blocs de chaque type",
      alt: "Six types de plateformes : 1 marketplace, 2 réservation, 3 formation, 4 mise en relation, 5 SaaS, 6 billetterie. Toutes partagent un socle de six éléments : comptes et rôles, offre et demande, paiement (CIB, Edahabia, à la livraison), notifications, back office, modération. Blocs propres. Marketplace : catalogue multi-vendeurs, livraison et suivi, commissions et reversements en première version ; avis et vérification ensuite. Réservation : calendrier et acompte en première version ; reversements et avis ensuite. Formation : vidéos protégées et suivi en première version ; quiz et abonnements ensuite. Mise en relation : zones, vérification et avis en première version ; calendrier et reversements ensuite. SaaS : espaces par entreprise cliente et abonnements en première version. Billetterie : billets QR et quotas en première version ; annulation et reversements ensuite. Schéma de principe.",
      header: 'Schéma de principe · choisissez votre type au-dessus de la figure',
      types: [
        { name: 'Marketplace', sub: 'plusieurs vendeurs, une seule boutique', sides: 'Offre : les vendeurs · Demande : les acheteurs' },
        { name: 'Réservation', sub: 'hôtels, créneaux, locations', sides: 'Offre : hôtels, salles, loueurs · Demande : ceux qui réservent' },
        { name: 'Formation', sub: 'cours en ligne, e-learning', sides: 'Offre : les formateurs, ou votre école · Demande : les élèves' },
        { name: 'Mise en relation', sub: 'artisans, services à domicile', sides: 'Offre : artisans et prestataires · Demande : les ménages et les entreprises' },
        { name: 'SaaS', sub: 'logiciel vendu par abonnement', sides: 'Un seul côté à remplir : les entreprises clientes, l\'offre, c\'est votre logiciel' },
        { name: 'Billetterie', sub: 'événements, billets QR', sides: 'Offre : les organisateurs · Demande : les spectateurs' },
      ],
      coreLabel: 'le socle commun à toutes les plateformes',
      core: [
        { name: 'Comptes et rôles', sub: 'client, vendeur, modérateur, administrateur' }, { name: 'Offre et demande', sub: 'deux côtés, deux parcours différents' }, { name: 'Paiement', sub: 'CIB, Edahabia, à la livraison' },
        { name: 'Notifications', sub: 'SMS, e-mail, téléphone' }, { name: 'Back office', sub: 'commandes, litiges, chiffres du jour' }, { name: 'Modération', sub: 'annonces, avis, signalements' },
      ],
      sidesAll: 'Deux côtés à servir, celui qui offre et celui qui demande ; chaque type les nomme à sa façon',
      blockLabel: 'les blocs propres à chaque type, avec le numéro des types qui les utilisent',
      blocks: {
        cat: { name: 'Catalogue multi-vendeurs', sub: 'fiches, catégories, recherche' }, liv: { name: 'Livraison et suivi', sub: 'par wilaya, statut, retours' }, rev: { name: 'Commissions, reversements', sub: 'votre part, la part du vendeur' }, avis: { name: 'Avis et notes', sub: 'après chaque commande' },
        ver: { name: "Vérification de l'offre", sub: 'contrôle, badge vérifié' }, geo: { name: 'Zones et proximité', sub: 'wilaya, commune, distance' }, cal: { name: 'Calendrier, disponibilités', sub: 'chambres, créneaux' },
        acp: { name: 'Acompte et annulation', sub: 'règles écrites, remboursement' }, quota: { name: 'Catégories et quotas', sub: 'places par type de billet' }, qr: { name: 'Billets QR et contrôle', sub: 'à la porte, même hors ligne' }, vid: { name: 'Vidéos protégées, suivi', sub: 'accès payé, progression' },
        quiz: { name: 'Quiz et certificats', sub: 'évaluation, attestation' }, abo: { name: 'Abonnements, factures', sub: 'mensuel, annuel, relances' }, ten: { name: 'Espace par entreprise', sub: 'données séparées, équipes' },
      },
      v1: '1re version', later: 'ensuite',
      band: 'Le socle ne change pas ; ce qui fait votre plateforme, c\'est le choix des blocs propres et leur ordre de construction.',
      line1: 'Une première version sert un seul usage de bout en bout ; le reste attend les premiers utilisateurs.',
      note: 'Schéma de principe · à ajuster à votre périmètre écrit.',
    },
    cotes: {
      title: 'Les deux côtés : à partir de quand une plateforme tourne',
      alt: "Exemple construit. À gauche, jusqu'à 200 vendeurs ou prestataires inscrits au lancement. Au centre, 100 visiteurs cherchent ; à droite, ceux qui trouvent et ceux qui repartent sans rien. Une courbe montre la part qui trouve : 0 vendeur 0 %, 20 vendeurs 10 %, 40 vendeurs 31 %, 60 vendeurs 50 %, 80 vendeurs 64 %, 120 vendeurs 80 %, 200 vendeurs 92 %. Trois situations : moins de 40, la plateforme paraît vide ; de 40 à 79, le seuil ; à partir de 80, les commandes arrivent. Chiffres fictifs.",
      header: 'Exemple construit, chiffres fictifs · déplacez le curseur au-dessus de la figure',
      supplyLabel: "l'offre inscrite au lancement", dotNote: 'Un point : un vendeur ou un prestataire, dans une seule ville et une seule catégorie.',
      demandLabel: 'la demande : 100 visiteurs', visitors: 'visiteurs', search: 'recherche', find: 'trouvent et peuvent commander', leave: 'repartent sans rien',
      chartLabel: "part des visiteurs qui trouvent, selon le nombre de vendeurs (exemple construit)",
      zones: [{ name: 'Moins de 40 : vide', sub: 'les visiteurs ne reviennent pas' }, { name: 'De 40 à 79 : le seuil', sub: 'recruter encore, même ville, même catégorie' }, { name: '80 et plus : ça tourne', sub: "les commandes arrivent, l'offre reste" }],
      line1: "Remplir l'offre d'abord, dans un périmètre étroit, avant d'ouvrir la porte aux acheteurs.", note: 'Exemple construit · chiffres fictifs, le seuil réel dépend de la ville et de la catégorie.',
    },
    webapp: {
      title: "Web d'abord ou application d'abord : les six premiers mois",
      alt: "Exemple construit sur six mois. Web d'abord : mois 1 périmètre et maquettes, mois 2 plateforme web sur téléphone et ordinateur, mois 3 mise en ligne et premiers utilisateurs, mois 4 corrections chaque semaine, mois 5 paiement en ligne et début de l'application sur le même serveur, mois 6 application pour le côté qui s'en sert chaque jour ; 14 changements livrés. Application d'abord : mois 1 périmètre et maquettes, mois 2 application et serveur, mois 3 suite, tests et back office, mois 4 envoi aux magasins d'applications, mois 5 premiers utilisateurs après installation, mois 6 nouvelles versions ; 3 changements livrés.",
      header: 'Exemple construit · deux lancements de la même plateforme, mois par mois', shipLabel: 'une barre : un changement livré', months: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
      lanes: [
        { name: "Le web d'abord", sub: "un lien qui s'ouvre sur tous les téléphones", rungs: ['Périmètre écrit, maquettes du parcours principal', 'Plateforme web, téléphone et ordinateur', 'Mise en ligne : premiers utilisateurs, par un lien', 'Corrections chaque semaine, selon les usages', 'Paiement en ligne ; application sur le même serveur', "Application pour le côté qui s'en sert chaque jour"], sum: ['Premiers utilisateurs : mois 3', "14 changements livrés d'après les retours, en six mois"] },
        { name: "L'application d'abord", sub: 'à installer avant de voir quoi que ce soit', rungs: ['Périmètre écrit, maquettes des écrans', 'Application Android et iPhone, serveur', 'Suite du développement, tests, back office web', "Envoi aux magasins d'applications, publication", 'Premiers utilisateurs, une fois installée', 'Chaque correction : une nouvelle version'], sum: ['Premiers utilisateurs : mois 5', "3 changements livrés d'après les retours, en six mois"] },
      ],
      line1: "L'application d'abord se justifie quand l'usage se passe dehors : prestataire en déplacement, contrôle à la porte, hors ligne.", note: 'Exemple construit · mois et nombres fictifs, le calendrier réel dépend du périmètre.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Creating an online platform · Algeria · 2027', title: ['Creating a platform:', 'where do you start?'],
      subtitle: 'What every platform shares, what each type adds, what to build first and how to fill both sides',
      types: ['Marketplace', 'Booking', 'Training', 'Matching', 'SaaS', 'Ticketing'],
      core: ['Accounts and roles', 'Supply and demand', 'CIB, Edahabia, cash on delivery', 'Notifications', 'Back office', 'Moderation'],
      supplyLabel: 'supply', demandLabel: 'demand', supply: ['sellers', 'hotels', 'trainers', 'craftsmen'], demand: ['buyers', 'travellers', 'learners', 'households'],
    },
    quelle: {
      title: 'Which platform: the shared core, and the blocks of each type',
      alt: 'Six types of platform: 1 marketplace, 2 booking, 3 training, 4 matching, 5 SaaS, 6 ticketing. All share a core of six elements: accounts and roles, supply and demand, payment (CIB, Edahabia, cash on delivery), notifications, back office, moderation. Specific blocks. Marketplace: multi-seller catalogue, delivery and tracking, commissions and payouts in the first version; reviews and verification later. Booking: calendar and deposit first; payouts and reviews later. Training: protected videos and progress first; quizzes and subscriptions later. Matching: areas, verification and reviews first; calendar and payouts later. SaaS: spaces per customer company and subscriptions first. Ticketing: QR tickets and quotas first; cancellation and payouts later. Principle diagram.',
      header: 'Principle diagram · choose your type above the figure',
      types: [
        { name: 'Marketplace', sub: 'several sellers, one shop', sides: 'Supply: the sellers · Demand: the buyers' },
        { name: 'Booking', sub: 'hotels, time slots, rentals', sides: 'Supply: hotels, venues, rental firms · Demand: people who book' },
        { name: 'Training', sub: 'online courses, e-learning', sides: 'Supply: the trainers, or your school · Demand: the learners' },
        { name: 'Matching', sub: 'craftsmen, home services', sides: 'Supply: craftsmen and providers · Demand: households and companies' },
        { name: 'SaaS', sub: 'software sold by subscription', sides: 'A single side to fill: the customer companies; the supply is your software' },
        { name: 'Ticketing', sub: 'events, QR tickets', sides: 'Supply: the organisers · Demand: the audience' },
      ],
      coreLabel: 'the core shared by every platform',
      core: [
        { name: 'Accounts and roles', sub: 'customer, seller, moderator, administrator' }, { name: 'Supply and demand', sub: 'two sides, two different journeys' }, { name: 'Payment', sub: 'CIB, Edahabia, cash on delivery' },
        { name: 'Notifications', sub: 'SMS, email, phone' }, { name: 'Back office', sub: 'orders, disputes, figures of the day' }, { name: 'Moderation', sub: 'listings, reviews, reports' },
      ],
      sidesAll: 'Two sides to serve, the one that offers and the one that asks; each type names them in its own way',
      blockLabel: 'the blocks specific to each type, with the number of the types that use them',
      blocks: {
        cat: { name: 'Multi-seller catalogue', sub: 'listings, categories, search' }, liv: { name: 'Delivery and tracking', sub: 'by wilaya, status, returns' }, rev: { name: 'Commissions and payouts', sub: 'your share, the seller’s share' }, avis: { name: 'Reviews and ratings', sub: 'after every order' },
        ver: { name: 'Supply verification', sub: 'checks, verified badge' }, geo: { name: 'Areas and proximity', sub: 'wilaya, town, distance' }, cal: { name: 'Calendar, availability', sub: 'rooms, time slots' },
        acp: { name: 'Deposit, cancellation', sub: 'written rules, refunds' }, quota: { name: 'Categories and quotas', sub: 'seats per ticket type' }, qr: { name: 'QR tickets, checking', sub: 'at the door, even offline' }, vid: { name: 'Protected videos, progress', sub: 'paid access, tracking' },
        quiz: { name: 'Quizzes, certificates', sub: 'assessment, attestation' }, abo: { name: 'Subscriptions, invoices', sub: 'monthly, yearly, reminders' }, ten: { name: 'Space per company', sub: 'separate data, teams' },
      },
      v1: 'first version', later: 'later',
      band: 'The core does not change; what makes your platform is the choice of specific blocks and the order you build them in.',
      line1: 'A first version serves a single use from end to end; the rest waits for the first users.', note: 'Principle diagram · adjust to your written scope.',
    },
    cotes: {
      title: 'The two sides: when a platform starts to run',
      alt: 'Constructed example. On the left, up to 200 sellers or providers registered at launch. In the middle, 100 visitors search; on the right, those who find and those who leave empty-handed. A curve shows the share who find: 0 sellers 0%, 20 sellers 10%, 40 sellers 31%, 60 sellers 50%, 80 sellers 64%, 120 sellers 80%, 200 sellers 92%. Three situations: under 40, the platform looks empty; from 40 to 79, the threshold; from 80 up, orders arrive. Fictitious numbers.',
      header: 'Constructed example, fictitious numbers · move the slider above the figure',
      supplyLabel: 'supply registered at launch', dotNote: 'One dot: one seller or provider, in a single city and a single category.',
      demandLabel: 'demand: 100 visitors', visitors: 'visitors', search: 'search', find: 'find and can order', leave: 'leave empty-handed',
      chartLabel: 'share of visitors who find, by number of sellers (constructed example)',
      zones: [{ name: 'Under 40: empty', sub: 'visitors do not come back' }, { name: '40 to 79: the threshold', sub: 'keep recruiting, same city, same category' }, { name: '80 and above: it runs', sub: 'orders arrive, the supply stays' }],
      line1: 'Fill the supply first, in a narrow scope, before opening the door to buyers.', note: 'Constructed example · fictitious numbers, the real threshold depends on the city and the category.',
    },
    webapp: {
      title: 'Web first or app first: the first six months',
      alt: 'Constructed example over six months. Web first: month 1 scope and mock-ups, month 2 web platform on phone and computer, month 3 go-live and first users, month 4 fixes every week, month 5 online payment and start of the app on the same server, month 6 app for the side that uses it every day; 14 changes shipped. App first: month 1 scope and mock-ups, month 2 app and server, month 3 further work, tests and back office, month 4 submission to the app stores, month 5 first users after installing, month 6 new versions; 3 changes shipped.',
      header: 'Constructed example · two launches of the same platform, month by month', shipLabel: 'one bar: one change shipped', months: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
      lanes: [
        { name: 'Web first', sub: 'a link that opens on every phone', rungs: ['Written scope, mock-ups of the main journey', 'Web platform, phone and computer', 'Go-live: first users, through a link', 'Fixes every week, based on real use', 'Online payment; app on the same server', 'App for the side that uses it every day'], sum: ['First users: month 3', '14 changes shipped from feedback, in six months'] },
        { name: 'App first', sub: 'to install before seeing anything', rungs: ['Written scope, mock-ups of the screens', 'Android and iPhone app, server', 'Further development, tests, web back office', 'Submission to the app stores, publication', 'First users, once installed', 'Every fix: a new version'], sum: ['First users: month 5', '3 changes shipped from feedback, in six months'] },
      ],
      line1: 'App first makes sense when the use happens outdoors: a provider on the move, checking at the door, offline.', note: 'Constructed example · fictitious months and numbers, the real calendar depends on the scope.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'إنشاء منصة إلكترونية · الجزائر · ' + I('2027'), title: ['إنشاء منصة إلكترونية:', 'من أين تبدؤون؟'],
      subtitle: 'ما تشترك فيه كل المنصات، وما يضيفه كل نوع، وما يُبنى أولاً، وكيف يُملأ الجانبان',
      types: ['متجر متعدد البائعين', 'حجز', 'تكوين', 'ربط بالخدمات', I('SaaS'), 'تذاكر'],
      core: ['الحسابات والأدوار', 'العرض والطلب', 'الدفع: ' + I('CIB') + '، الذهبية، عند التسليم', 'الإشعارات', 'لوحة الإدارة', 'الإشراف'],
      supplyLabel: 'العرض', demandLabel: 'الطلب', supply: ['بائعون', 'فنادق', 'مكوّنون', 'حرفيون'], demand: ['مشترون', 'مسافرون', 'متعلّمون', 'عائلات'],
    },
    quelle: {
      title: 'أي منصة: الأساس المشترك، وكتل كل نوع',
      alt: 'ستة أنواع من المنصات: 1 متجر متعدد البائعين، 2 حجز، 3 تكوين، 4 ربط بمقدّمي الخدمات، 5 SaaS، 6 تذاكر. تشترك كلها في أساس من ستة عناصر: الحسابات والأدوار، العرض والطلب، الدفع (CIB، الذهبية، عند التسليم)، الإشعارات، لوحة الإدارة، الإشراف. الكتل الخاصة. المتجر: كتالوج متعدد البائعين، والتوصيل والتتبع، والعمولات والتحويلات في النسخة الأولى؛ ثم التقييمات والتحقق. الحجز: التقويم والعربون أولاً؛ ثم التحويلات والتقييمات. التكوين: فيديوهات محمية ومتابعة أولاً؛ ثم الاختبارات والاشتراكات. الربط: المناطق والتحقق والتقييمات أولاً؛ ثم التقويم والتحويلات. SaaS: فضاء لكل مؤسسة والاشتراكات أولاً. التذاكر: تذاكر QR والحصص أولاً؛ ثم الإلغاء والتحويلات. مخطط مبدئي.',
      header: 'مخطط مبدئي · اختاروا نوع منصتكم فوق الشكل',
      types: [
        { name: 'متجر متعدد البائعين', sub: 'عدة بائعين، واجهة واحدة', sides: 'العرض: البائعون · الطلب: المشترون' },
        { name: 'حجز', sub: 'فنادق، مواعيد، كراء', sides: 'العرض: الفنادق والقاعات ووكالات الكراء · الطلب: من يحجزون' },
        { name: 'تكوين', sub: 'دروس عبر الإنترنت', sides: 'العرض: المكوّنون أو مدرستكم · الطلب: المتعلّمون' },
        { name: 'ربط بالخدمات', sub: 'حرفيون، خدمات منزلية', sides: 'العرض: الحرفيون ومقدّمو الخدمات · الطلب: العائلات والمؤسسات' },
        { name: I('SaaS'), sub: 'برنامج يُباع بالاشتراك', sides: 'جانب واحد يُملأ: المؤسسات الزبونة؛ أما العرض فهو برنامجكم' },
        { name: 'تذاكر', sub: 'فعاليات، تذاكر ' + I('QR'), sides: 'العرض: المنظّمون · الطلب: الجمهور' },
      ],
      coreLabel: 'الأساس المشترك بين كل المنصات',
      core: [
        { name: 'الحسابات والأدوار', sub: 'زبون، بائع، مشرف، مدير' }, { name: 'العرض والطلب', sub: 'جانبان ومساران مختلفان' }, { name: 'الدفع', sub: I('CIB') + '، الذهبية، عند التسليم' },
        { name: 'الإشعارات', sub: 'رسائل قصيرة، بريد، هاتف' }, { name: 'لوحة الإدارة', sub: 'الطلبات، النزاعات، أرقام اليوم' }, { name: 'الإشراف', sub: 'الإعلانات، التقييمات، البلاغات' },
      ],
      sidesAll: 'جانبان يجب خدمتهما، من يعرض ومن يطلب؛ وكل نوع يسمّيهما بطريقته',
      blockLabel: 'الكتل الخاصة بكل نوع، مع أرقام الأنواع التي تستعملها',
      blocks: {
        cat: { name: 'كتالوج متعدد البائعين', sub: 'بطاقات، فئات، بحث' }, liv: { name: 'التوصيل والتتبع', sub: 'حسب الولاية، الحالة، الإرجاع' }, rev: { name: 'العمولات والتحويلات', sub: 'حصتكم وحصة البائع' }, avis: { name: 'الآراء والتقييمات', sub: 'بعد كل طلب' },
        ver: { name: 'التحقق من العرض', sub: 'مراقبة، شارة موثّق' }, geo: { name: 'المناطق والقرب', sub: 'ولاية، بلدية، مسافة' }, cal: { name: 'التقويم والتوفّر', sub: 'غرف، مواعيد' },
        acp: { name: 'العربون والإلغاء', sub: 'قواعد مكتوبة، استرداد' }, quota: { name: 'الفئات والحصص', sub: 'مقاعد لكل نوع تذكرة' }, qr: { name: 'تذاكر ' + I('QR') + ' ومراقبتها', sub: 'عند الباب، حتى دون اتصال' }, vid: { name: 'فيديوهات محمية ومتابعة', sub: 'وصول مدفوع، تقدّم' },
        quiz: { name: 'اختبارات وشهادات', sub: 'تقييم، إفادة' }, abo: { name: 'اشتراكات وفواتير', sub: 'شهري، سنوي، تذكير' }, ten: { name: 'فضاء لكل مؤسسة', sub: 'بيانات منفصلة، فرق' },
      },
      v1: 'نسخة أولى', later: 'لاحقاً',
      band: 'الأساس لا يتغيّر؛ وما يصنع منصتكم هو اختيار الكتل الخاصة وترتيب بنائها.',
      line1: 'النسخة الأولى تخدم استعمالاً واحداً من البداية إلى النهاية؛ والباقي ينتظر المستخدمين الأوائل.', note: 'مخطط مبدئي · يُضبط حسب نطاقكم المكتوب.',
    },
    cotes: {
      title: 'الجانبان: متى تبدأ المنصة في العمل',
      alt: 'مثال مركَّب. على جانب، حتى 200 بائع أو مقدّم خدمة مسجَّل عند الإطلاق. وفي الوسط، يبحث 100 زائر؛ وعلى الجانب الآخر، من يجدون ومن يغادرون دون شيء. منحنى يبيّن نسبة من يجدون: 0 بائع 0 %، 20 بائعاً 10 %، 40 بائعاً 31 %، 60 بائعاً 50 %، 80 بائعاً 64 %، 120 بائعاً 80 %، 200 بائع 92 %. ثلاث حالات: أقل من 40 تبدو المنصة فارغة؛ من 40 إلى 79 العتبة؛ من 80 فأكثر تصل الطلبات. أرقام خيالية.',
      header: 'مثال مركَّب، أرقام خيالية · حرّكوا المؤشر فوق الشكل',
      supplyLabel: 'العرض المسجَّل عند الإطلاق', dotNote: 'كل نقطة: بائع أو مقدّم خدمة، في مدينة واحدة وفئة واحدة.',
      demandLabel: 'الطلب: ' + I('100') + ' زائر', visitors: 'زوار', search: 'بحث', find: 'يجدون ويمكنهم الطلب', leave: 'يغادرون دون شيء',
      chartLabel: 'نسبة الزوار الذين يجدون، حسب عدد البائعين (مثال مركَّب)',
      zones: [{ name: 'أقل من ' + I('40') + ': فارغة', sub: 'الزوار لا يعودون' }, { name: 'من ' + I('40') + ' إلى ' + I('79') + ': العتبة', sub: 'واصلوا الاستقطاب، المدينة نفسها والفئة نفسها' }, { name: I('80') + ' فأكثر: تعمل', sub: 'تصل الطلبات ويبقى العرض' }],
      line1: 'املؤوا العرض أولاً، في نطاق ضيق، قبل فتح الباب للمشترين.', note: 'مثال مركَّب · أرقام خيالية، والعتبة الحقيقية تتوقف على المدينة والفئة.',
    },
    webapp: {
      title: 'الويب أولاً أم التطبيق أولاً: الأشهر الستة الأولى',
      alt: 'مثال مركَّب على ستة أشهر. الويب أولاً: الشهر 1 النطاق والنماذج، الشهر 2 منصة ويب للهاتف والحاسوب، الشهر 3 الإطلاق والمستخدمون الأوائل، الشهر 4 تصحيحات كل أسبوع، الشهر 5 الدفع الإلكتروني وبداية التطبيق على الخادم نفسه، الشهر 6 تطبيق للجانب الذي يستعمله يومياً؛ 14 تغييراً مسلَّماً. التطبيق أولاً: الشهر 1 النطاق والنماذج، الشهر 2 التطبيق والخادم، الشهر 3 متابعة التطوير والاختبار ولوحة الإدارة، الشهر 4 الإرسال إلى متاجر التطبيقات، الشهر 5 المستخدمون الأوائل بعد التثبيت، الشهر 6 نسخ جديدة؛ 3 تغييرات مسلَّمة.',
      header: 'مثال مركَّب · إطلاقان للمنصة نفسها، شهراً بشهر', shipLabel: 'كل شريط: تغيير مسلَّم', months: [I('1'), I('2'), I('3'), I('4'), I('5'), I('6')],
      lanes: [
        { name: 'الويب أولاً', sub: 'رابط يُفتح على كل الهواتف', rungs: ['نطاق مكتوب، ونماذج المسار الرئيسي', 'منصة ويب للهاتف والحاسوب', 'الإطلاق: المستخدمون الأوائل عبر رابط', 'تصحيحات كل أسبوع حسب الاستعمال', 'الدفع الإلكتروني؛ وتطبيق على الخادم نفسه', 'تطبيق للجانب الذي يستعمله كل يوم'], sum: ['المستخدمون الأوائل: الشهر ' + I('3'), I('14') + ' تغييراً مسلَّماً بناءً على الملاحظات، في ستة أشهر'] },
        { name: 'التطبيق أولاً', sub: 'يجب تثبيته قبل رؤية أي شيء', rungs: ['نطاق مكتوب، ونماذج الشاشات', 'تطبيق ' + I('Android') + ' و' + I('iPhone') + '، وخادم', 'متابعة التطوير، اختبارات، ولوحة إدارة', 'الإرسال إلى متاجر التطبيقات ثم النشر', 'المستخدمون الأوائل، بعد التثبيت', 'كل تصحيح: نسخة جديدة'], sum: ['المستخدمون الأوائل: الشهر ' + I('5'), I('3') + ' تغييرات مسلَّمة بناءً على الملاحظات، في ستة أشهر'] },
      ],
      line1: 'التطبيق أولاً له مبرّره حين يكون الاستعمال في الميدان: مقدّم خدمة متنقّل، أو مراقبة عند الباب، أو دون اتصال.', note: 'مثال مركَّب · أشهر وأرقام خيالية، والرزنامة الحقيقية تتوقف على النطاق.',
    },
  },
};
