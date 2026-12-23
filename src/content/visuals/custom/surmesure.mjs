// Bespoke animated figures for the 2027 "entreprise de développement logiciel en Algérie" pillar page.
//  coverArt(): the cover; one process line crosses a framed piece of software, five loops of work leave
//              the frame and come back, each carrying a note; one loop is pulled inside and becomes a block.
//  semaine():  a working week (Sunday to Thursday). Fourteen notes fall on a desk, day by day, and pile up;
//              four drawers under the desk count them by kind. Constructed example.
//  heures():   reader-driven range (data-v, --v): minutes of re-typing per person and per day for six people
//              and 220 days. Six day bars fill, a shelf of 24 crates (110 hours each) fills, a pointer runs
//              on a ruler with three next steps. hours = minutes * 6 * 220 / 60. Constructed example.
//  trier():    reader-driven choice (data-choice): a rail junction; the workaround takes one of three tracks
//              and one station lights: buy, connect or build.
// Logical coordinates, mirrored in RTL. CSS-only animation; base attributes are the finished state (JPG).
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 18;
const TINT = 'rgba(242,181,68,0.08)';
const AMBER = 'rgba(242,181,68,0.16)';
const DARK = '#0b0b0b';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => n.toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + tx(c, 80, y + 26, t.note, { size: 10, font: 'mono', fill: C.fg55 });
// [['M', x, y], ['C', x1, y1, x2, y2, x, y], ['L', x, y]] in logical coordinates
const path = (c, cmds) => cmds.map(([k, ...p]) => k + ' ' + p.map((v, i) => f1(i % 2 ? v : c.X(v))).join(' ')).join(' ');
const stroke = (d, color, sw = 1.4, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}"${extra}/>`;
function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.6))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
// a short dash travelling along a path of pathLength 100; visible only while the animation runs
const run = (P) => `@keyframes ${P}-run{from{stroke-dashoffset:6}to{stroke-dashoffset:-94}}`;
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}svg .${P}-pt{display:none}.${P}-t{transition:none !important}}`;

// the four kinds of workaround, drawn in a 22 x 18 box
function kind(c, k, x, y, color = C.accent) {
  if (k === 'tab') return rect(c, x, y, 22, 18, { stroke: color, sw: 1.3 }) + seg(c, x, y + 6, x + 22, y + 6, color) + seg(c, x, y + 12, x + 22, y + 12, color) + seg(c, x + 8, y, x + 8, y + 18, color) + seg(c, x + 15, y, x + 15, y + 18, color);
  if (k === 'msg') return rect(c, x, y, 22, 13, { stroke: color, sw: 1.3, r: 5 }) + stroke(path(c, [['M', x + 5, y + 13], ['L', x + 5, y + 18], ['L', x + 11, y + 13]]), color, 1.3) + [6, 11, 16].map((d) => circle(c, x + d, y + 6.5, 1.3, { fill: color })).join('');
  if (k === 'dbl') return rect(c, x, y, 13, 12, { stroke: color, sw: 1.3 }) + rect(c, x + 9, y + 6, 13, 12, { stroke: color, sw: 1.3, fill: DARK }) + seg(c, x + 12, y + 10, x + 19, y + 10, color) + seg(c, x + 12, y + 14, x + 19, y + 14, color);
  return rect(c, x + 3, y, 16, 18, { stroke: color, sw: 1.3 }) + [5, 9, 13].map((d) => seg(c, x + 6, y + d, x + 16, y + d, color)).join('');
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'smc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 174 + i * 68, l, { size: 58, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 290, t.subtitle, 100, 2, 25, { size: 17, fill: C.fg55 });
  // the software: a frame crossed by one line of work
  const FX = 130; const FW = 940; const FY = 470; const FH = 130; const LY = 542;
  s += rect(c, FX, FY, FW, FH, { stroke: C.line2, sw: 1.4, fill: DARK }) + rect(c, FX, FY, FW, 22, { stroke: C.line2, fill: C.fill });
  [0, 1, 2].forEach((k) => { s += circle(c, FX + 16 + k * 14, FY + 11, 3.4, { fill: C.fg35 }); });
  s += tx(c, FX + 18, FY + FH - 14, t.frame, { size: 12, font: 'mono', fill: C.fg70 });
  s += seg(c, 60, LY, 1140, LY, C.fg35, '', 1.4);
  css.push(`@keyframes ${P}-on{0%,100%{opacity:1}}`);
  s += `<path class="${P}-pt" opacity="0" d="${path(c, [['M', 60, LY], ['L', 1140, LY]])}" fill="none" stroke="${C.fg}" stroke-width="3" pathLength="100" stroke-dasharray="3 97" style="animation:${P}-run 7s linear infinite,${P}-on 7s linear infinite"/>`;
  // five loops outside; the fourth is brought inside
  t.notes.forEach((n, i) => {
    const x = 240 + i * 180; const own = i === 3; const top = 366;
    const d = path(c, [['M', x - 46, LY], ['C', x - 84, 470, x - 100, top + 40, x - 40, top + 40], ['L', x + 40, top + 40], ['C', x + 100, top + 40, x + 84, 470, x + 46, LY]]);
    s += stroke(d, own ? C.accent : C.line2, own ? 1.8 : 1.2, ' stroke-dasharray="4 5"');
    s += `<path class="${P}-pt" opacity="0" d="${d}" fill="none" stroke="${C.accent}" stroke-width="3" pathLength="100" stroke-dasharray="6 94" style="animation:${P}-run 4.5s linear ${f1(-i * 0.9)}s infinite,${P}-on 4.5s linear infinite"/>`;
    s += `<g style="animation:${show(css, P, `n${i}`, 4 + i * 9)}">` + rect(c, x - 80, top - 8, 160, 48, { stroke: own ? C.accent : C.line2, fill: own ? '#1d160a' : DARK }) + kind(c, n.k, x - 66, top + 7, own ? C.accent : C.fg55) + tx(c, x - 34, top + 21, n.l, { size: 13, fill: C.fg }) + '</g>';
    s += circle(c, x - 46, LY, 4, { fill: own ? C.accent : C.fg55 }) + circle(c, x + 46, LY, 4, { fill: own ? C.accent : C.fg55 });
    if (own) s += `<g style="animation:${show(css, P, 'own', 58)}">` + rect(c, x - 40, LY - 24, 80, 48, { stroke: C.accent, sw: 2, fill: '#2a1f0c' }) + tx(c, x, LY + 5, t.built, { size: 13, fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
  });
  s += text(c, 600, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: rtl ? 0 : 2 });
  css.push(run(P));
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. a week of workarounds ──────────────────────────────────────────────
const KINDS = ['tab', 'dbl', 'msg', 'pap'];
const WEEK = [['tab', 'msg'], ['dbl', 'tab', 'msg'], ['pap', 'dbl'], ['tab', 'dbl', 'msg', 'tab'], ['dbl', 'pap', 'tab']];

export function semaine(t, rtl) {
  const c = ctx(rtl); const P = 'sms'; const css = []; const H = 664; const DESK = 376;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  let n = 0;
  WEEK.forEach((day, d) => {
    const x = 80 + d * 210;
    s += tx(c, x + 100, 132, t.days[d], { size: 13, fill: C.fg70, anchor: 'middle' }) + seg(c, x + 100, 142, x + 100, DESK, C.line, '2 6');
    day.forEach((k, i) => {
      const y = DESK - 56 - i * 56; const tilt = [-1.2, 0.9, -0.6, 1.3][(d + i) % 4]; const at = 4 + n * 5;
      css.push(`@keyframes ${P}-f${n}{0%,${f1(at - 4)}%{transform:translateY(-${y - 90}px);opacity:0}${f1(at - 3.4)}%{opacity:1}${f1(at)}%{transform:translateY(0px);opacity:1}${f1(at + 0.8)}%{transform:translateY(-5px)}${f1(at + 1.4)}%,100%{transform:translateY(0px);opacity:1}}`);
      s += `<g style="animation:${P}-f${n} ${LOOP}s ease-in infinite"><g transform="rotate(${tilt} ${f1(c.X(x + 100))} ${y + 26})">` + rect(c, x, y, 200, 52, { stroke: C.line2, fill: '#141414' }) + rect(c, x, y, 4, 52, { stroke: 'none', fill: C.accent }) + kind(c, k, x + 14, y + 17);
      const ls = wrap(t.week[d][i], 25).slice(0, 2);
      ls.forEach((l, m) => { s += tx(c, x + 46, y + 30 + (m - (ls.length - 1) / 2) * 15, l, { size: 11.5, fill: C.fg }); });
      s += '</g></g>';
      n += 1;
    });
  });
  // the desk and its four drawers
  s += rect(c, 56, DESK, 1088, 14, { stroke: C.fg55, fill: '#2b2b2b' }) + rect(c, 72, DESK + 14, 1056, 144, { stroke: C.line2, fill: C.fill });
  KINDS.forEach((k, i) => {
    const x = 88 + i * 260; const y = DESK + 28; const count = WEEK.flat().filter((v) => v === k).length;
    s += rect(c, x, y, 244, 116, { stroke: C.line2, fill: DARK }) + rect(c, x + 98, y + 8, 48, 5, { stroke: 'none', fill: C.fg35, r: 2 }) + kind(c, k, x + 16, y + 28, C.fg70) + tx(c, x + 50, y + 42, t.kinds[i], { size: 13, fill: C.fg, weight: 500 });
    s += `<g style="animation:${show(css, P, `d${i}`, 78 + i * 2.5)}">` + tx(c, x + 16, y + 96, num(c, count), { size: 38, font: 'serif', fill: C.accent });
    for (let m = 0; m < count; m += 1) s += rect(c, x + 62 + m * 30, y + 76, 22, 18, { stroke: 'none', fill: 'rgba(242,181,68,0.75)' });
    s += '</g>';
  });
  s += `<g style="animation:${show(css, P, 'tot', 89)}">` + rect(c, 80, 552, 1040, 40, { stroke: C.accent, fill: TINT }) + tx(c, 96, 577, t.total, { size: 13, fill: C.fg }) + '</g>';
  s += footer(c, t, 620);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. hours of re-typing in a year ───────────────────────────────────────
export const PEOPLE = 6;
export const DAYS = 220;
export const hours = (min) => (min * PEOPLE * DAYS) / 60; // 22 hours per minute: always a whole number
export const STEPS = Array.from({ length: 24 }, (_, i) => 5 + i * 5);
export const ZONE = (v) => (v < 30 ? 0 : v < 60 ? 1 : 2);
const SEP = { fr: ' ', en: ',', ar: '' };
const fmt = (n, loc) => (n < 1000 ? String(n) : `${Math.floor(n / 1000)}${SEP[loc] ?? ' '}${String(n % 1000).padStart(3, '0')}`);

export function heures(t, rtl) {
  const c = ctx(rtl); const P = 'smh'; const css = []; const H = 724; const sg = rtl ? -1 : 1;
  const hh = (v) => num(c, fmt(hours(v), t.loc));
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .25s,transform .25s}@keyframes ${P}-br{0%,100%{opacity:1}50%{opacity:.6}}`);
  // six people, one day each
  s += tx(c, 80, 128, t.dayLabel, { size: 11, font: 'mono', fill: C.fg55 });
  for (let p = 0; p < PEOPLE; p += 1) {
    const y = 148 + p * 38;
    s += circle(c, 94, y + 5, 6, { stroke: C.fg70, sw: 1.4 }) + stroke(path(c, [['M', 83, y + 24], ['C', 83, y + 10, 105, y + 10, 105, y + 24]]), C.fg70, 1.4);
    s += rect(c, 122, y + 2, 400, 20, { stroke: C.line2, fill: DARK });
    s += `<g class="${P}-t ${P}-bar"><g style="animation:${P}-br 3s ease-in-out ${f1(-p * 0.5)}s infinite">` + rect(c, 122, y + 2, 100, 20, { stroke: 'none', fill: C.accent }) + '</g></g>';
    for (let k = 1; k < 8; k += 1) s += seg(c, 122 + k * 50, y + 2, 122 + k * 50, y + 22, C.line);
  }
  css.push(`[data-v] .${P}-bar{transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;transform:scaleX(calc(var(--v) / 120))}`);
  s += tx(c, 122, 393, t.dayNote, { size: 11, fill: C.fg70 });
  // a year: twenty-four crates on three boards
  s += tx(c, 600, 128, t.yearLabel, { size: 11, font: 'mono', fill: C.fg55 });
  for (let r = 0; r < 3; r += 1) {
    const y = 302 - r * 78;
    s += rect(c, 684, y + 60, 436, 5, { stroke: 'none', fill: C.fg35 });
    s += tx(c, 672, y + 36, num(c, fmt((r + 1) * 880, t.loc)) + ' ' + t.h, { size: 11, font: 'mono', fill: C.fg55, anchor: 'end' });
    for (let k = 0; k < 8; k += 1) {
      const x = 688 + k * 54; const i = r * 8 + k;
      s += rect(c, x, y + 8, 48, 51, { stroke: C.line, dash: '3 4' });
      s += `<g class="${P}-t ${P}-c${i}">` + rect(c, x, y + 8, 48, 51, { stroke: C.accent, sw: 1.4, fill: AMBER }) + seg(c, x, y + 25, x + 48, y + 25, C.accent) + seg(c, x, y + 42, x + 48, y + 42, C.accent) + '</g>';
      css.push(`[data-v] .${P}-c${i}{opacity:clamp(0, calc(var(--v) / 5 - ${i}), 1)}`);
    }
  }
  s += seg(c, 600, 223, 1120, 223, C.fg, '6 4', 1.4) + seg(c, 600, 389, 630, 389, C.fg, '6 4', 1.4) + tx(c, 640, 393, t.full, { size: 11, fill: C.fg70 });
  // the calculation, one line per step of the slider
  s += rect(c, 80, 416, 1040, 90, { stroke: C.accent, fill: TINT }) + tx(c, 104, 446, t.calcLabel, { size: 11, font: 'mono', fill: C.accent });
  css.push(`[data-v] .${P}-n{opacity:0}`);
  STEPS.forEach((v) => {
    s += `<g class="${P}-n ${P}-n${v}" opacity="${v === 120 ? 1 : 0}">` + tx(c, 104, 480, t.calc(v), { size: 17, fill: C.fg }) + tx(c, 1096, 480, hh(v) + ' ' + t.hYear, { size: 40, font: 'serif', fill: C.accent, anchor: 'end' }) + '</g>';
    css.push(`[data-v="${v}"] .${P}-n.${P}-n${v}{opacity:1}`);
  });
  // the ruler and its three next steps
  const X = (v) => 100 + ((v - 5) * 1000) / 115; const Y = 548;
  css.push(`[data-v] .${P}-z{opacity:.35}`);
  [[5, 30], [30, 60], [60, 120]].forEach(([a, b], k) => {
    const w = X(b) - X(a);
    s += rect(c, X(a), Y, w, 12, { stroke: C.line2, fill: ['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.14)', AMBER][k] });
    s += `<g class="${P}-t ${P}-z ${P}-z${k}">` + seg(c, X(a), Y + 42, X(b) - 14, Y + 42, C.accent, '', 1.2) + lines(c, X(a), Y + 64, t.zones[k].name, 60, 1, 15, { size: 13, fill: C.fg, weight: 500 }) + lines(c, X(a), Y + 83, t.zones[k].sub, Math.floor(w / 6), 2, 15, { size: 11.5, fill: C.fg70 }) + '</g>';
  });
  [5, 30, 60, 90, 120].forEach((v) => { s += tx(c, X(v), Y + 30, num(c, v), { size: 10.5, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  s += `<g class="${P}-t ${P}-cur" transform="translate(${f1(1000 * sg)} 0)">` + stroke(path(c, [['M', 92, Y - 18], ['L', 108, Y - 18], ['L', 100, Y - 4], ['L', 92, Y - 18]]), C.accent, 1.6) + circle(c, 100, Y + 6, 6, { fill: C.accent }) + '</g>';
  STEPS.forEach((v) => css.push(`[data-v="${v}"] .${P}-cur{transform:translate(${f1((X(v) - 100) * sg)}px,0px)}[data-v="${v}"] .${P}-z.${P}-z${ZONE(v)}{opacity:1}`));
  s += footer(c, t, 676);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. sorting: buy, connect or build ─────────────────────────────────────
export const SORT = ['commun', 'liaison', 'metier'];

export function trier(t, rtl) {
  const c = ctx(rtl); const P = 'smt'; const css = []; const H = 660; const JY = 336;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 94, t.header, { size: 10, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .35s ease}[data-choice] .${P}-a{opacity:.3}[data-choice] .${P}-l{opacity:0}`);
  // the workaround and its three possible answers
  s += rect(c, 80, 176, 250, 320, { stroke: C.line2, fill: C.fill }) + tx(c, 98, 204, t.card, { size: 14, fill: C.fg, weight: 500 }) + lines(c, 98, 226, t.cardSub, 42, 2, 14, { size: 10.5, fill: C.fg70 });
  const track = (k) => { const cy = 288 + k * 78; const sy = 178 + k * 158; return path(c, [['M', 330, cy], ['C', 360, cy, 356, JY, 386, JY], ['L', 410, JY], ['C', 456, JY, 440, sy, 500, sy]]); };
  SORT.forEach((k, i) => { s += stroke(track(i), C.line2, 5) + stroke(track(i), '#000', 2.4); });
  SORT.forEach((k, i) => {
    const y = 110 + i * 158; const st = t.stations[i]; const ay = 256 + i * 78;
    s += `<g class="${P}-t ${P}-a ${P}-a${i}">` + rect(c, 96, ay, 218, 64, { stroke: C.line2, fill: DARK });
    const ls = wrap(t.asks[i], 33).slice(0, 2);
    ls.forEach((l, m) => { s += tx(c, 108, ay + 36 + (m - (ls.length - 1) / 2) * 17, l, { size: 12, fill: C.fg }); });
    s += '</g>';
    s += `<g class="${P}-t ${P}-l ${P}-l${i}">` + stroke(track(i), C.accent, 2.4) + rect(c, 95, ay - 1, 220, 66, { stroke: C.accent, sw: 2 }) + '</g>';
    s += `<path class="${P}-pt ${P}-p${i}" opacity="0" d="${track(i)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="5 95" style="animation:${P}-run 2.6s ease-in-out infinite"/>`;
    s += `<g class="${P}-t ${P}-a ${P}-a${i}">` + rect(c, 500, y, 620, 138, { stroke: C.line2, fill: DARK });
    // the drawing of each outcome
    if (i === 0) { s += seg(c, 518, y + 104, 634, y + 104, C.fg70, '', 3); [0, 1, 2].forEach((m) => { s += rect(c, 522 + m * 38, y + 66, 32, 36, { stroke: C.fg70, fill: m === 1 ? AMBER : 'none' }) + seg(c, 522 + m * 38, y + 78, 554 + m * 38, y + 78, C.fg70); }); s += stroke(path(c, (rtl ? [['M', 588, y + 46], ['L', 580, y + 54], ['L', 566, y + 36]] : [['M', 566, y + 46], ['L', 574, y + 54], ['L', 588, y + 36]])), C.accent, 2.2); }
    if (i === 1) { s += rect(c, 518, y + 48, 40, 44, { stroke: C.fg70, sw: 1.4 }) + rect(c, 594, y + 48, 40, 44, { stroke: C.fg70, sw: 1.4 }) + seg(c, 558, y + 62, 594, y + 62, C.accent, '', 2.4) + seg(c, 558, y + 78, 594, y + 78, C.accent, '', 2.4) + circle(c, 594, y + 62, 4, { fill: C.accent }) + circle(c, 558, y + 78, 4, { fill: C.accent }); }
    if (i === 2) { s += rect(c, 520, y + 78, 34, 30, { stroke: C.fg70 }) + rect(c, 596, y + 78, 34, 30, { stroke: C.fg70 }) + rect(c, 520, y + 44, 34, 30, { stroke: C.fg70 }) + stroke(path(c, [['M', 558, y + 108], ['L', 558, y + 44], ['L', 630, y + 44], ['L', 630, y + 74], ['L', 592, y + 74], ['L', 592, y + 108], ['L', 558, y + 108]]), C.accent, 2, ` style="animation:${P}-bd 3s ease-in-out infinite"`); }
    s += tx(c, 660, y + 38, st.verb, { size: 24, font: 'serif', fill: C.accent }) + tx(c, 1104, y + 36, st.type, { size: 11.5, fill: C.fg70, anchor: 'end' });
    s += lines(c, 660, y + 62, st.ex, 72, 2, 17, { size: 12, fill: C.fg70 }) + seg(c, 660, y + 94, 1104, y + 94, C.line) + lines(c, 660, y + 118, st.ask, 76, 1, 15, { size: 12.5, fill: C.fg }) + '</g>';
    s += `<g class="${P}-t ${P}-l ${P}-l${i}">` + rect(c, 499, y - 1, 622, 140, { stroke: C.accent, sw: 2, fill: TINT }) + '</g>';
    css.push(`[data-choice="${k}"] .${P}-a.${P}-a${i},[data-choice="${k}"] .${P}-l.${P}-l${i},[data-choice="${k}"] .${P}-p${i}{opacity:1}`);
  });
  s += circle(c, 398, JY, 11, { stroke: C.accent, sw: 2, fill: DARK });
  css.push(run(P), `@keyframes ${P}-bd{0%,100%{stroke-width:2}50%{stroke-width:3.6}}`);
  s += footer(c, t, 614);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    heures: { label: 'Minutes de ressaisie par personne et par jour', unit: (v) => `${v} min`,
      head: (v, h) => `Exemple construit : ${v} minutes de ressaisie par personne et par jour, pour 6 personnes et 220 jours, font ${h} heures par an ; `,
      tail: ["cherchez d'abord un réglage ou un export dans le logiciel que vous avez déjà.", 'prenez le contournement le plus long et vérifiez si les deux logiciels concernés peuvent être reliés.', 'écrivez le processus le plus lourd sur une page et faites préparer une première version pour lui seul.'] },
    trier: { label: 'Ce contournement est', options: ['courant dans tous les métiers', 'entre deux logiciels', 'propre à votre métier'], read: {
      commun: 'Acheter : si toutes les entreprises ont ce besoin, un logiciel existant le couvre déjà ; essayez-le avec vos vrais cas avant de le choisir.',
      liaison: "Relier : les deux logiciels font leur travail, il manque le passage entre eux ; demandez une liaison où la donnée n'est saisie qu'une fois.",
      metier: 'Construire : ce contournement porte votre façon de travailler ; faites-en un logiciel sur mesure, limité à ce processus.',
    } },
  },
  en: {
    heures: { label: 'Minutes of re-typing per person and per day', unit: (v) => `${v} min`,
      head: (v, h) => `Constructed example: ${v} minutes of re-typing per person and per day, for 6 people and 220 days, make ${h} hours a year; `,
      tail: ['look first for a setting or an export in the software you already have.', 'take the longest workaround and check whether the two programs involved can be connected.', 'write the heaviest process on one page and have a first version prepared for that process alone.'] },
    trier: { label: 'This workaround is', options: ['common to every trade', 'between two programs', 'specific to your business'], read: {
      commun: 'Buy: if every company has this need, existing software already covers it; try it on your real cases before choosing it.',
      liaison: 'Connect: both programs do their job and only the passage between them is missing; ask for a link where the data is entered only once.',
      metier: 'Build: this workaround carries your way of working; turn it into custom software, limited to this process.',
    } },
  },
  ar: {
    heures: { label: 'دقائق إعادة الإدخال لكل شخص في اليوم', unit: (v) => `${I(v)} د`,
      head: (v, h) => `مثال مركَّب: دقائق إعادة الإدخال لكل شخص في اليوم ${I(v)}، ومع ${I(6)} أشخاص و${I(220)} يوم عمل يبلغ عدد الساعات في السنة ${I(h)}؛ `,
      tail: ['ابحثوا أولاً عن إعداد أو تصدير في البرنامج الذي تملكونه.', 'خذوا أطول حل جانبي وتحققوا من إمكان ربط البرنامجين المعنيين.', 'اكتبوا أثقل عملية في صفحة واحدة واطلبوا تحضير نسخة أولى لها وحدها.'] },
    trier: { label: 'هذا الحل الجانبي', options: ['شائع في كل المهن', 'بين برنامجين', 'خاص بمهنتكم'], read: {
      commun: 'الشراء: إذا كانت كل المؤسسات تعرف هذه الحاجة فهناك برنامج جاهز يغطيها؛ جرّبوه على حالاتكم الحقيقية قبل اختياره.',
      liaison: 'الربط: كلا البرنامجين يؤدي عمله ولا ينقص إلا العبور بينهما؛ اطلبوا ربطاً تُدخَل فيه المعلومة مرة واحدة.',
      metier: 'البناء: هذا الحل الجانبي يحمل طريقتكم في العمل؛ حوّلوه إلى برنامج على المقاس يقتصر على هذه العملية.',
    } },
  },
};
export function heuresControls(locale = 'fr') {
  const loc = CTRL[locale] ? locale : 'fr'; const k = CTRL[loc].heures;
  return { type: 'range', label: k.label, min: 5, max: 120, step: 5, default: 30, format: (v) => k.unit(v), readout: (v) => k.head(Number(v), fmt(hours(Number(v)), loc)) + k.tail[ZONE(Number(v))] };
}
export function trierControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).trier;
  return { type: 'choice', label: k.label, options: SORT.map((value, i) => ({ value, label: k.options[i] })), default: 'metier', readout: (v) => k.read[v] || k.read.metier };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Entreprise de développement logiciel · Algérie · 2027', title: ['Sur mesure ou logiciel', 'existant : comment choisir'],
      subtitle: 'Notez pendant une semaine tout ce qui se fait à côté du logiciel, triez, puis faites construire un seul processus',
      frame: 'le logiciel que vous payez', built: 'construit',
      notes: [{ k: 'tab', l: 'tableur à côté' }, { k: 'msg', l: 'par message' }, { k: 'dbl', l: 'saisi deux fois' }, { k: 'tab', l: 'votre métier' }, { k: 'pap', l: 'sur papier' }],
    },
    semaine: {
      title: 'Une semaine de contournements sur un bureau',
      alt: "Exemple construit : cinq jours de travail dans une société de distribution. Dimanche : stock recopié dans un tableur, commande reçue par message. Lundi : bon de livraison retapé en facture, liste des retards tenue à part, remise validée par message. Mardi : tournée notée sur une feuille, client saisi deux fois. Mercredi : prix par client dans un fichier, export corrigé puis réimporté, stock demandé par message, rapport du jour refait dans un tableur. Jeudi : commandes retapées le soir, retours notés sur un carnet, objectifs suivis dans un fichier. Total : 14 contournements, dont 5 tableurs à côté, 4 ressaisies, 3 messages, 2 papiers.",
      header: 'Exemple construit · une société de distribution, du dimanche au jeudi', days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi'],
      week: [['Stock recopié dans un tableur', 'Commande reçue par message'], ['Bon de livraison retapé en facture', 'Liste des retards tenue à part', 'Remise validée par message'], ['Tournée notée sur une feuille', 'Client saisi deux fois'], ['Prix par client dans un fichier', 'Export corrigé puis réimporté', 'Stock demandé par message', 'Rapport du jour refait dans un tableur'], ['Commandes retapées le soir', 'Retours notés sur un carnet', 'Objectifs suivis dans un fichier']],
      kinds: ['Tableur à côté', 'Ressaisie', 'Message', 'Papier'], total: "14 contournements notés en cinq jours : aucun n'apparaît dans le logiciel, tous prennent du temps.",
      line1: "On note au moment où cela arrive, sans juger : c'est la liste qui décide, pas le souvenir.", note: 'Exemple construit · notes et nombres fictifs.',
    },
    heures: {
      loc: 'fr', title: 'La ressaisie, en heures par an', h: 'h', hYear: 'heures par an',
      alt: 'Exemple construit : 6 personnes, 220 jours de travail par an. Heures par an = minutes par personne et par jour × 6 × 220 ÷ 60. 5 minutes : 110 heures ; 30 minutes : 660 heures ; 60 minutes : 1 320 heures ; 80 minutes : 1 760 heures, soit 220 journées de 8 heures ; 120 minutes : 2 640 heures. Moins de 30 minutes : régler ; de 30 à 55 minutes : relier ; 60 minutes et plus : préparer une première version.',
      header: 'Exemple construit · 6 personnes, 220 jours · déplacez le curseur au-dessus de la figure',
      dayLabel: 'Six personnes, une journée de 8 heures', dayNote: 'En plein : la part de la journée passée à retaper.', yearLabel: 'Une année · une caisse = 110 heures', full: 'Cette ligne : 1 760 heures, soit 220 journées de 8 heures.',
      calcLabel: 'Le calcul', calc: (v) => `${v} min × 6 personnes × 220 jours ÷ 60`,
      zones: [{ name: 'Moins de 30 min : régler', sub: 'un réglage, un export' }, { name: 'De 30 à 55 min : relier', sub: 'le contournement le plus long' }, { name: '60 min et plus : préparer une première version', sub: 'un processus écrit sur une page, pour lui seul' }],
      line1: 'Le nombre ne dit pas quoi construire : il dit par quel processus commencer.', note: 'Exemple construit · remplacez 6 et 220 par vos propres nombres.',
    },
    trier: {
      title: 'Trier un contournement : acheter, relier ou construire',
      alt: 'Schéma de tri. Un contournement courant dans tous les métiers : acheter un logiciel existant. Un contournement entre deux logiciels : relier les deux. Un contournement propre à votre métier : construire un logiciel sur mesure limité à ce processus. Schéma de principe.',
      header: 'Schéma de principe · choisissez le type de contournement au-dessus de la figure', card: 'Un contournement de la liste', cardSub: 'Une seule question : à quoi sert-il ?',
      asks: ['Tous les métiers en ont besoin', 'Il fait passer une donnée entre deux logiciels', 'Il porte votre façon de travailler'],
      stations: [
        { verb: 'Acheter', type: 'courant dans tous les métiers', ex: 'Agenda, messagerie, demandes de congé, suivi simple des tâches, caisse ordinaire.', ask: "À faire : l'essayer avec dix de vos vrais cas." },
        { verb: 'Relier', type: 'entre deux logiciels', ex: 'Une commande du site recopiée au stock, un client créé deux fois, un export retravaillé.', ask: 'À faire : demander si chaque logiciel a une API ou un export.' },
        { verb: 'Construire', type: 'propre à votre métier', ex: 'Votre règle de prix, votre ordre de tournée, votre façon de contrôler ou de promettre un délai.', ask: 'À faire : écrire ce processus sur une page.' },
      ],
      line1: 'Les trois réponses cohabitent : on garde ce qui marche, on relie, et on ne construit que la partie qui vous distingue.', note: 'Schéma de principe · à appliquer ligne par ligne à votre inventaire.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Software development company · Algeria · 2027', title: ['Custom or existing', 'software: how to choose'],
      subtitle: 'For one week, write down everything done beside the software, sort it, then have a single process built',
      frame: 'the software you pay for', built: 'built',
      notes: [{ k: 'tab', l: 'side sheet' }, { k: 'msg', l: 'by message' }, { k: 'dbl', l: 'typed twice' }, { k: 'tab', l: 'your trade' }, { k: 'pap', l: 'on paper' }],
    },
    semaine: {
      title: 'A week of workarounds on one desk',
      alt: 'Constructed example: five working days in a distribution company. Sunday: stock copied into a spreadsheet, order received by message. Monday: delivery note retyped as an invoice, list of delays kept apart, discount approved by message. Tuesday: round written on a sheet, customer entered twice. Wednesday: prices per customer in a file, export fixed then re-imported, stock asked by message, daily report redone in a spreadsheet. Thursday: orders retyped in the evening, returns noted in a notebook, targets tracked in a file. Total: 14 workarounds: 5 side spreadsheets, 4 re-typings, 3 messages, 2 papers.',
      header: 'Constructed example · a distribution company, Sunday to Thursday', days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      week: [['Stock copied into a spreadsheet', 'Order received by message'], ['Delivery note retyped as an invoice', 'List of delays kept apart', 'Discount approved by message'], ['Round written on a sheet', 'Customer entered twice'], ['Prices per customer in a file', 'Export fixed, then re-imported', 'Stock asked by message', 'Daily report redone in a spreadsheet'], ['Orders retyped in the evening', 'Returns noted in a notebook', 'Targets tracked in a file']],
      kinds: ['Side spreadsheet', 'Re-typing', 'Message', 'Paper'], total: '14 workarounds noted in five days: none appears in the software, all of them take time.',
      line1: 'Note it when it happens, without judging: the list decides, not memory.', note: 'Constructed example · fictitious notes and numbers.',
    },
    heures: {
      loc: 'en', title: 'Re-typing, in hours per year', h: 'h', hYear: 'hours a year',
      alt: 'Constructed example: 6 people, 220 working days a year. Hours per year = minutes per person and per day × 6 × 220 ÷ 60. 5 minutes: 110 hours; 30 minutes: 660 hours; 60 minutes: 1,320 hours; 80 minutes: 1,760 hours, that is 220 eight-hour days; 120 minutes: 2,640 hours. Under 30 minutes: adjust; 30 to 55 minutes: connect; 60 minutes and more: prepare a first version.',
      header: 'Constructed example · 6 people, 220 days · move the slider above the figure',
      dayLabel: 'Six people, one eight-hour day', dayNote: 'Filled: the part of the day spent re-typing.', yearLabel: 'One year · one crate = 110 hours', full: 'This line: 1,760 hours, that is 220 eight-hour days.',
      calcLabel: 'The calculation', calc: (v) => `${v} min × 6 people × 220 days ÷ 60`,
      zones: [{ name: 'Under 30 min: adjust', sub: 'a setting, an export' }, { name: '30 to 55 min: connect', sub: 'the longest workaround' }, { name: '60 min and more: prepare a first version', sub: 'one process written on one page, for it alone' }],
      line1: 'The number does not say what to build: it says which process to start with.', note: 'Constructed example · replace 6 and 220 with your own numbers.',
    },
    trier: {
      title: 'Sorting a workaround: buy, connect or build',
      alt: 'Sorting diagram. A workaround common to every trade: buy existing software. A workaround between two programs: connect them. A workaround specific to your business: build custom software limited to this process. Principle diagram.',
      header: 'Principle diagram · choose the type of workaround above the figure', card: 'One workaround from the list', cardSub: 'A single question: what is it for?',
      asks: ['Every trade needs it', 'It passes data between two programs', 'It carries your way of working'],
      stations: [
        { verb: 'Buy', type: 'common to every trade', ex: 'Calendar, email, leave requests, simple task tracking, an ordinary till.', ask: 'To do: try it on ten of your real cases.' },
        { verb: 'Connect', type: 'between two programs', ex: 'A website order copied to stock, a customer created twice, an export reworked.', ask: 'To do: ask whether each program has an API or an export.' },
        { verb: 'Build', type: 'specific to your business', ex: 'Your pricing rule, your order of rounds, your way of checking or of promising a date.', ask: 'To do: write this process on one page.' },
      ],
      line1: 'The three answers live together: keep what works, connect, and build only the part that sets you apart.', note: 'Principle diagram · apply it line by line to your inventory.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'شركة تطوير برمجيات · الجزائر · 2027', title: ['على المقاس أم برنامج', 'جاهز: كيف تختارون'],
      subtitle: 'سجّلوا لمدة أسبوع كل ما يُنجز خارج البرنامج، وصنّفوه، ثم اطلبوا بناء عملية واحدة',
      frame: 'البرنامج الذي تدفعون مقابله', built: 'مبني',
      notes: [{ k: 'tab', l: 'جدول جانبي' }, { k: 'msg', l: 'عبر رسالة' }, { k: 'dbl', l: 'إدخال مرتين' }, { k: 'tab', l: 'مهنتكم' }, { k: 'pap', l: 'على الورق' }],
    },
    semaine: {
      title: 'أسبوع من الحلول الجانبية على مكتب واحد',
      alt: 'مثال مركَّب: خمسة أيام عمل في شركة توزيع. الأحد: مخزون يُنسخ في جدول، طلب يصل عبر رسالة. الاثنين: وصل تسليم يُعاد إدخاله فاتورةً، قائمة تأخيرات منفصلة، تخفيض يُقبل عبر رسالة. الثلاثاء: جولة مكتوبة على ورقة، زبون يُدخل مرتين. الأربعاء: أسعار كل زبون في ملف، تصدير يُصحَّح ثم يُستورد، سؤال عن المخزون عبر رسالة، تقرير اليوم يُعاد في جدول. الخميس: طلبات يُعاد إدخالها مساءً، مرتجعات في دفتر، أهداف تُتابَع في ملف. المجموع 14 حلاً جانبياً: 5 جداول جانبية، 4 عمليات إعادة إدخال، 3 رسائل، ورقتان.',
      header: 'مثال مركَّب · شركة توزيع، من الأحد إلى الخميس', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
      week: [['مخزون يُنسخ في جدول', 'طلب يصل عبر رسالة'], ['وصل تسليم يُعاد إدخاله فاتورةً', 'قائمة تأخيرات منفصلة', 'تخفيض يُقبل عبر رسالة'], ['جولة مكتوبة على ورقة', 'زبون يُدخل مرتين'], ['أسعار كل زبون في ملف', 'تصدير يُصحَّح ثم يُستورد', 'سؤال عن المخزون عبر رسالة', 'تقرير اليوم يُعاد في جدول'], ['طلبات يُعاد إدخالها مساءً', 'مرتجعات تُكتب في دفتر', 'أهداف تُتابَع في ملف']],
      kinds: ['جدول جانبي', 'إعادة إدخال', 'رسالة', 'ورق'], total: 'سُجّل ' + I(14) + ' حلاً جانبياً في خمسة أيام: لا يظهر أي منها في البرنامج، وكلها تأخذ وقتاً.',
      line1: 'نسجّل الأمر لحظة وقوعه ودون حكم عليه: القائمة هي التي تقرر، لا الذاكرة.', note: 'مثال مركَّب · الملاحظات والأرقام خيالية.',
    },
    heures: {
      loc: 'ar', title: 'إعادة الإدخال بالساعات في السنة', h: 'سا', hYear: 'ساعة في السنة',
      alt: 'مثال مركَّب: 6 أشخاص و220 يوم عمل في السنة. ساعات السنة = الدقائق لكل شخص في اليوم × 6 × 220 ÷ 60. 5 دقائق: 110 ساعات؛ 30 دقيقة: 660 ساعة؛ 60 دقيقة: 1320 ساعة؛ 80 دقيقة: 1760 ساعة أي 220 يوماً من 8 ساعات؛ 120 دقيقة: 2640 ساعة. أقل من 30 دقيقة: الضبط؛ من 30 إلى 55 دقيقة: الربط؛ 60 دقيقة فأكثر: تحضير نسخة أولى.',
      header: 'مثال مركَّب · ' + I(6) + ' أشخاص، ' + I(220) + ' يوم عمل · حرّكوا المؤشر فوق الشكل',
      dayLabel: 'ستة أشخاص، يوم من ثماني ساعات', dayNote: 'الجزء الملوّن: حصة اليوم التي تذهب في إعادة الإدخال.', yearLabel: 'سنة واحدة · كل صندوق = ' + I(110) + ' ساعات', full: 'هذا الخط: ' + I(1760) + ' ساعة، أي ' + I(220) + ' يوماً من ثماني ساعات.',
      calcLabel: 'الحساب', calc: (v) => `${I(v)} د × ${I(6)} أشخاص × ${I(220)} يوماً ÷ ${I(60)}`,
      zones: [{ name: 'أقل من ' + I(30) + ' دقيقة: الضبط', sub: 'إعداد أو تصدير' }, { name: 'من ' + I(30) + ' إلى ' + I(55) + ' دقيقة: الربط', sub: 'أطول حل جانبي' }, { name: I(60) + ' دقيقة فأكثر: تحضير نسخة أولى', sub: 'عملية مكتوبة في صفحة، لها وحدها' }],
      line1: 'الرقم لا يقول ماذا تبنون: يقول بأي عملية تبدؤون.', note: 'مثال مركَّب · ضعوا أرقامكم مكان ' + I(6) + ' و' + I(220) + '.',
    },
    trier: {
      title: 'تصنيف حل جانبي: شراء أم ربط أم بناء',
      alt: 'مخطط تصنيف. حل جانبي شائع في كل المهن: شراء برنامج جاهز. حل جانبي بين برنامجين: الربط بينهما. حل جانبي خاص بمهنتكم: بناء برنامج على المقاس يقتصر على هذه العملية. مخطط مبدئي.',
      header: 'مخطط مبدئي · اختاروا نوع الحل الجانبي فوق الشكل', card: 'حل جانبي من القائمة', cardSub: 'سؤال واحد: ما فائدته؟',
      asks: ['كل المهن تحتاج إليه', 'ينقل معلومة بين برنامجين', 'يحمل طريقتكم في العمل'],
      stations: [
        { verb: 'شراء', type: 'شائع في كل المهن', ex: 'الرزنامة، البريد، طلبات العطل، متابعة بسيطة للمهام، صندوق بيع عادي.', ask: 'ما يُفعل: تجربته على عشر من حالاتكم الحقيقية.' },
        { verb: 'ربط', type: 'بين برنامجين', ex: 'طلب من الموقع يُنسخ في المخزون، زبون يُنشأ مرتين، تصدير يُعاد العمل عليه.', ask: 'ما يُفعل: السؤال هل لكل برنامج واجهة ' + I('API') + ' أو تصدير.' },
        { verb: 'بناء', type: 'خاص بمهنتكم', ex: 'قاعدة التسعير عندكم، ترتيب الجولات، طريقتكم في المراقبة أو في الوعد بموعد.', ask: 'ما يُفعل: كتابة هذه العملية في صفحة واحدة.' },
      ],
      line1: 'الأجوبة الثلاثة تتعايش: نحتفظ بما يعمل، ونربط، ولا نبني إلا الجزء الذي يميّزكم.', note: 'مخطط مبدئي · يُطبَّق سطراً بسطر على قائمتكم.',
    },
  },
};
