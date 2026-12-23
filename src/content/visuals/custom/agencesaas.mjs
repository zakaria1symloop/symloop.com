// Bespoke animated figures for the 2027 "agence de développement SaaS en Algérie" page.
//  coverArt(): the cover; three lanes over twelve months (agency, freelance, in-house team) and a
//              baton that leaves the agency lane and lands on the in-house lane.
//  qui():      "who builds your SaaS". Three starting situations, each drawn as a twelve-month stream:
//              the accent share is the code written by the agency, the white share the code written by
//              the founder's own people. A cursor runs month by month and the stream fills behind it;
//              milestones sit under each stream. The reader picks a situation (data-choice): that row
//              lights up with an outline, the two others dim. The JPG has no wrapper: all three rows lit.
//  blocs():    "beyond the screens". Three screens above a waterline (what a mock-up shows) and seven
//              blocks below it (accounts per customer company, subscriptions and invoices, back office,
//              updates without downtime, monitoring, backups, support). The reader ticks what the current
//              plan already includes (data-t-<key>); every block not ticked turns amber, dashed and
//              pulsing, "to add". The JPG shows the finished scope: all seven in.
//  passe():    the handover from the agency to an in-house team, fictitious months M1 to M12: two lanes,
//              a shared repository line between them, a baton that moves from the agency lane to the team
//              lane during the pair weeks, documentation chips, the monthly share of changes made by the
//              team (0 to 90 %) and four step cards.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes are
// the finished state for the JPG (cursor and selections rest hidden).
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 16;
const TINT = 'rgba(242,181,68,0.08)';
const AMBER = 'rgba(242,181,68,0.15)';
const DARK = '#0b0b0b';
const AG = 'rgba(242,181,68,0.86)';
const IN = 'rgba(255,255,255,0.80)';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => n.toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl && o.font === 'mono' ? { ...o, font: 'sans' } : o);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.5))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function flash(css, P, id, a, b) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, a - 0.5))}%{opacity:0}${f1(a)}%,${f1(b)}%{opacity:1}${f1(b + 0.5)}%,100%{opacity:0}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function rise(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{opacity:0;transform:translateY(16px)}${f1(at + 3)}%,100%{opacity:1;transform:translateY(0px)}}`); return `${P}-${id} ${LOOP}s ease-out infinite`; }
function growX(css, P, id, at, dur, rtl) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{transform:scaleX(0)}${f1(at + dur)}%,100%{transform:scaleX(1)}}`); return `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-${id} ${LOOP}s linear infinite`; }
function growY(css, P, id, at, dur) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{transform:scaleY(0)}${f1(at + dur)}%,100%{transform:scaleY(1)}}`); return `transform-box:fill-box;transform-origin:center bottom;animation:${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}svg .${P}-pulse,svg .${P}-wave{animation:none !important}}`;
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${y1}" x2="${f1(c.X(x2))}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const poly = (c, pts) => 'M ' + pts.map(([x, y]) => `${f1(c.X(x))} ${f1(y)}`).join(' L ') + ' Z';
const diamond = (c, x, y, r, fill) => { const X = c.X(x); return `<path d="M ${f1(X)} ${y - r} L ${f1(X + r)} ${y} L ${f1(X)} ${y + r} L ${f1(X - r)} ${y} Z" fill="${fill}"/>`; };
// tick and plus marks, drawn unmirrored so they read the same in RTL
const tick = (c, x, y) => { const X = c.X(x); return `<circle cx="${f1(X)}" cy="${y}" r="7" fill="${C.fg70}"/><path d="M ${f1(X - 3.4)} ${y} L ${f1(X - 0.8)} ${y + 2.8} L ${f1(X + 3.6)} ${y - 2.8}" fill="none" stroke="${DARK}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`; };
const plus = (c, x, y) => { const X = c.X(x); return `<circle cx="${f1(X)}" cy="${y}" r="7" fill="none" stroke="${C.accent}" stroke-width="1.4"/><path d="M ${f1(X - 3.5)} ${y} L ${f1(X + 3.5)} ${y} M ${f1(X)} ${y - 3.5} L ${f1(X)} ${y + 3.5}" stroke="${C.accent}" stroke-width="1.4"/>`; };

function footer(c, t, y) {
  return tx(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + (t.line2 ? tx(c, 80, y + 20, t.line2, { size: 12.5, fill: C.fg }) : '') + tx(c, 80, y + (t.line2 ? 46 : 26), t.note, { size: 10, font: 'mono', fill: C.fg55 });
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'asc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 2.4, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 184 + i * 72, l, { size: 62, font: 'serif', fill: C.fg }); });
  wrap(t.subtitle, 70).slice(0, 2).forEach((l, i) => { s += tx(c, 80, 300 + i * 28, l, { size: 19, fill: C.fg55 }); });
  const X0 = 340; const X1 = 1110; const mw = (X1 - X0) / 12; const xm = (k) => X0 + k * mw;
  s += tx(c, X0, 392, t.m1, { size: 10, font: 'mono', fill: C.fg55 }) + tx(c, X1, 392, t.m12, { size: 10, font: 'mono', fill: C.fg55, anchor: 'end' });
  for (let k = 0; k <= 12; k++) s += seg(c, xm(k), 400, xm(k), 406, C.fg35);
  const LY = [436, 494, 552];
  t.lanes.forEach((l, i) => {
    const y = LY[i];
    s += tx(c, 80, y + 2, l, { size: 12, font: 'mono', fill: i === 1 ? C.fg70 : C.fg, letter: rtl ? 0 : 2, upper: true });
    s += tx(c, 80, y + 20, t.subs[i], { size: 11, fill: C.fg35 });
    s += seg(c, X0, y, X1, y, C.line);
  });
  // agency builds, then supports
  s += `<g style="${growX(css, P, 'a', 6, 34, rtl)}">` + rect(c, xm(0), LY[0] - 6, xm(9) - xm(0), 12, { stroke: 'none', fill: AG }) + '</g>';
  s += `<g style="animation:${show(css, P, 'ad', 40)}">` + rect(c, xm(9), LY[0] - 6, xm(12) - xm(9), 12, { stroke: C.accent, dash: '4 3', fill: 'none' }) + '</g>';
  // freelance: a prototype, then one closed work package
  s += `<g style="${growX(css, P, 'f', 6, 10, rtl)}">` + rect(c, xm(0), LY[1] - 4, xm(3) - xm(0), 8, { stroke: 'none', fill: C.fg55 }) + '</g>';
  s += `<g style="animation:${show(css, P, 'fl', 24)}">` + rect(c, xm(4), LY[1] - 4, xm(6) - xm(4), 8, { stroke: C.fg55, dash: '3 3', fill: 'none' }) + '</g>';
  // in-house team arrives, then carries the product
  s += `<g style="${growX(css, P, 'i', 26, 36, rtl)}">` + rect(c, xm(6), LY[2] - 6, xm(12) - xm(6), 12, { stroke: 'none', fill: IN }) + '</g>';
  // the hand-over link and the baton
  s += `<g style="animation:${show(css, P, 'lk', 42)}"><path d="M ${f1(c.X(xm(8)))} ${LY[0] + 8} C ${f1(c.X(xm(8.6)))} ${LY[0] + 60}, ${f1(c.X(xm(8.6)))} ${LY[2] - 60}, ${f1(c.X(xm(9.2)))} ${LY[2] - 8}" fill="none" stroke="${C.accent}" stroke-width="1" stroke-dasharray="3 4"/></g>`;
  const p0 = [xm(0) + 10, LY[0]]; const p1 = [xm(8), LY[0]]; const p2 = [xm(9.2), LY[2]]; const p3 = [xm(12) - 10, LY[2]];
  const sg = rtl ? -1 : 1; const tr = (p) => `translate(${f1((p[0] - p3[0]) * sg)}px,${f1(p[1] - p3[1])}px)`;
  css.push(`@keyframes ${P}-bt{0%,6%{transform:${tr(p0)}}40%{transform:${tr(p1)}}50%{transform:${tr(p2)}}64%,100%{transform:translate(0px,0px)}}`);
  s += `<g style="animation:${P}-bt ${LOOP}s ease-in-out infinite">` + circle(c, p3[0], p3[1], 9, { fill: C.accent, stroke: DARK, sw: 2.5 }) + '</g>';
  s += text(c, 600, 640, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: rtl ? 0 : 2 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 1. who builds your SaaS ───────────────────────────────────────────────
export const QUI = ['solo', 'partiel', 'equipe'];
// share of the code written by the founder's own people, month by month (constructed example)
const SHARE = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0.1, 0.1, 0.1, 0.1, 0.1, 0.15, 0.3, 0.5, 0.62, 0.78, 0.86, 0.9],
  [0.65, 0.6, 0.6, 0.6, 0.65, 0.75, 0.95, 1, 1, 1, 1, 1],
];
const MARKS = [[3, 5, 11], [3, 6, 8, 9], [0, 4, 6]];

export function qui(t, rtl) {
  const c = ctx(rtl); const P = 'asq'; const css = []; const H = 712;
  const X0 = 372; const X1 = 1104; const mw = (X1 - X0) / 12; const xm = (k) => X0 + k * mw; const cm = (k) => X0 + (k + 0.5) * mw;
  const at = (m) => 8 + m * 4;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += rect(c, 690, 113, 11, 11, { stroke: 'none', fill: AG }) + tx(c, 708, 123, t.legend[0], { size: 9.5, fill: C.fg70 });
  s += rect(c, 900, 113, 11, 11, { stroke: 'none', fill: IN }) + tx(c, 918, 123, t.legend[1], { size: 9.5, fill: C.fg70 });
  // the twelve months, and a demo every two weeks
  s += tx(c, 96, 153, t.ruler, { size: 9, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  t.months.forEach((m, k) => { s += tx(c, cm(k), 153, m, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  for (let k = 0; k <= 12; k++) s += seg(c, xm(k), 159, xm(k), 164, C.fg35);
  s += tx(c, 96, 178, t.demo, { size: 9, font: 'mono', fill: C.fg55 });
  for (let j = 0; j < 24; j++) s += `<g style="animation:${show(css, P, `d${j}`, at(j / 2) + 1)}">` + circle(c, X0 + (j + 0.5) * ((X1 - X0) / 24), 175, 2.2, { fill: C.fg55 }) + '</g>';
  const RY = [194, 336, 478]; const RH = 130;
  t.rows.forEach((r, k) => {
    const y0 = RY[k]; const top = y0 + 16; const h = 62;
    s += `<g class="${P}-r ${P}-r${k}">`;
    s += rect(c, 80, y0, 1040, RH, { stroke: C.line, fill: 'none' });
    s += tx(c, 96, y0 + 26, r.name, { size: 13.5, fill: C.fg, weight: 500 });
    s += tx(c, 96, y0 + 46, r.setup, { size: 11, fill: C.accent, weight: 500 });
    wrap(r.sub, 46).slice(0, 2).forEach((l, i) => { s += tx(c, 96, y0 + 64 + i * 14, l, { size: 9.5, fill: C.fg55 }); });
    s += tx(c, 96, y0 + 104, r.know, { size: 9, font: 'mono', fill: C.fg70 });
    const v = (b) => (b === 0 ? SHARE[k][0] : b === 12 ? SHARE[k][11] : (SHARE[k][b - 1] + SHARE[k][b]) / 2);
    for (let m = 0; m < 12; m++) {
      const xa = xm(m); const xb = xm(m + 1) + (m < 11 ? 0.6 : 0); const ya = top + (1 - v(m)) * h; const yb = top + (1 - v(m + 1)) * h;
      let g = '';
      if (v(m) < 1 || v(m + 1) < 1) g += `<path d="${poly(c, [[xa, top], [xb, top], [xb, yb], [xa, ya]])}" fill="${AG}"/>`;
      if (v(m) > 0 || v(m + 1) > 0) g += `<path d="${poly(c, [[xa, ya], [xb, yb], [xb, top + h], [xa, top + h]])}" fill="${IN}"/>`;
      if (m > 0) g += seg(c, xa, top, xa, top + h, 'rgba(0,0,0,0.35)');
      s += `<g style="animation:${show(css, P, `s${k}-${m}`, at(m))}">${g}</g>`;
    }
    MARKS[k].forEach((m, i) => {
      const x = cm(m); const ly = y0 + 106 + (i % 2) * 14;
      s += `<g style="animation:${show(css, P, `m${k}-${i}`, at(m) + 2)}">` + seg(c, x, top + h, x, y0 + 86, C.fg35) + diamond(c, x, y0 + 90, 4, C.fg)
        + tx(c, x, ly, r.marks[i], { size: 9, font: 'mono', fill: C.fg70, anchor: 'middle' }) + '</g>';
    });
    s += '</g>';
    s += `<g class="${P}-sel ${P}-sel${k}" opacity="0">` + rect(c, 78, y0 - 2, 1044, RH + 4, { stroke: C.accent, sw: 2 })
      + rect(c, 96, y0 + 113, 8, 8, { stroke: 'none', fill: C.accent }) + tx(c, 110, y0 + 121, t.selTag, { size: 9, font: 'mono', fill: C.accent, weight: 500 }) + '</g>';
  });
  // the month cursor
  const travel = (X1 - X0) * (rtl ? -1 : 1);
  css.push(`@keyframes ${P}-cur{0%,${f1(at(0))}%{transform:translateX(0px)}${f1(at(12))}%,100%{transform:translateX(${f1(travel)}px)}}`);
  s += `<g opacity="0" style="animation:${flash(css, P, 'cv', at(0), at(12))}"><g style="animation:${P}-cur ${LOOP}s linear infinite">` + seg(c, X0, 160, X0, 608, C.accent, '', 1.5) + '</g></g>';
  // Reader-driven state (Visual.jsx sets data-choice on the wrapper): the chosen row lights up, the others dim.
  css.push(`[data-choice] .${P}-r{opacity:.26;transition:opacity .35s}.${P}-sel{transition:opacity .35s}`);
  QUI.forEach((v, k) => css.push(`[data-choice="${v}"] .${P}-r${k}{opacity:1}[data-choice="${v}"] .${P}-sel${k}{opacity:1}`));
  s += footer(c, t, 640);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 2. beyond the screens ─────────────────────────────────────────────────
// Toggle keys, in block order; Visual.jsx writes data-t-<key> on the wrapper.
export const BLOCS = ['comptes', 'abos', 'admin', 'maj', 'surv', 'sauv', 'support'];

function screens(c, css, P, t) {
  let s = '';
  // phone
  s += `<g style="animation:${show(css, P, 'sc0', 3)}">` + rect(c, 200, 142, 64, 104, { stroke: C.line2, fill: DARK, r: 9 }) + rect(c, 222, 148, 20, 3, { stroke: 'none', fill: C.fg35 })
    + rect(c, 210, 162, 44, 22, { stroke: 'none', fill: 'rgba(255,255,255,0.08)' }) + rect(c, 210, 190, 44, 6, { stroke: 'none', fill: C.fg35 }) + rect(c, 210, 201, 32, 6, { stroke: 'none', fill: 'rgba(255,255,255,0.16)' })
    + rect(c, 210, 222, 44, 12, { stroke: 'none', fill: C.accent, r: 2 }) + '</g>';
  // web application
  let w = rect(c, 330, 142, 380, 104, { stroke: C.line2, fill: DARK, r: 3 }) + rect(c, 330, 142, 380, 14, { stroke: 'none', fill: 'rgba(255,255,255,0.06)' });
  [0, 1, 2].forEach((i) => { w += circle(c, 340 + i * 9, 149, 2.2, { fill: C.fg35 }); });
  w += rect(c, 330, 156, 64, 90, { stroke: 'none', fill: 'rgba(255,255,255,0.035)' });
  [0, 1, 2, 3].forEach((i) => { w += rect(c, 340, 166 + i * 14, 44, 5, { stroke: 'none', fill: i === 0 ? C.accent : 'rgba(255,255,255,0.16)' }); });
  [0, 1, 2].forEach((i) => { w += rect(c, 406 + i * 100, 166, 90, 30, { stroke: C.line, fill: 'rgba(255,255,255,0.04)' }) + rect(c, 414 + i * 100, 175, 40, 5, { stroke: 'none', fill: C.fg35 }) + rect(c, 414 + i * 100, 185, 60, 5, { stroke: 'none', fill: 'rgba(255,255,255,0.14)' }); });
  [22, 30, 18, 36, 28, 40, 26, 34].forEach((hh, i) => { w += rect(c, 412 + i * 34, 238 - hh, 18, hh, { stroke: 'none', fill: i === 5 ? C.accent : 'rgba(255,255,255,0.18)' }); });
  s += `<g style="animation:${show(css, P, 'sc1', 4)}">${w}</g>`;
  // public site and sign-up
  s += `<g style="animation:${show(css, P, 'sc2', 5)}">` + rect(c, 776, 142, 300, 104, { stroke: C.line2, fill: DARK, r: 3 }) + rect(c, 776, 142, 300, 14, { stroke: 'none', fill: 'rgba(255,255,255,0.06)' })
    + rect(c, 796, 170, 150, 10, { stroke: 'none', fill: C.fg55 }) + rect(c, 796, 187, 110, 10, { stroke: 'none', fill: C.fg35 }) + rect(c, 796, 206, 180, 5, { stroke: 'none', fill: 'rgba(255,255,255,0.14)' })
    + rect(c, 796, 222, 70, 14, { stroke: 'none', fill: C.accent, r: 2 }) + rect(c, 980, 166, 76, 70, { stroke: C.line, fill: 'rgba(255,255,255,0.04)' }) + '</g>';
  [[232, t.screens[0]], [520, t.screens[1]], [926, t.screens[2]]].forEach(([x, l]) => { s += tx(c, x, 263, l, { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  return s;
}

export function blocs(t, rtl) {
  const c = ctx(rtl); const P = 'asb'; const css = []; const H = 676;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += tx(c, 80, 126, t.above, { size: 9.5, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  s += screens(c, css, P, t);
  // the waterline
  const WY = 284;
  s += rect(c, 0, WY, 1200, 248, { stroke: 'none', fill: 'rgba(255,255,255,0.022)' });
  let d = `M -40 ${WY}`; for (let x = -40; x < 1280; x += 40) d += ' q 10 -5 20 0 t 20 0';
  css.push(`@keyframes ${P}-wv{from{transform:translateX(0px)}to{transform:translateX(-40px)}}.${P}-wave{animation:${P}-wv 5s linear infinite}`);
  s += `<path class="${P}-wave" d="${d}" fill="none" stroke="${C.fg35}" stroke-width="1.2"/>`;
  s += tx(c, 1120, 276, t.lineAbove, { size: 9, font: 'mono', fill: C.fg55, anchor: 'end' });
  s += tx(c, 1120, 304, t.below, { size: 9, font: 'mono', fill: C.accent, anchor: 'end', weight: 500 });
  // the seven blocks
  const BW = 245; const BH = 92; const G = 20;
  const pos = BLOCS.map((_, i) => (i < 4 ? [80 + i * (BW + G), 318] : [80 + (1040 - (3 * BW + 2 * G)) / 2 + (i - 4) * (BW + G), 426]));
  t.blocks.forEach((b, i) => {
    const [x, y] = pos[i]; const key = BLOCS[i];
    s += `<g style="animation:${rise(css, P, `b${i}`, 9 + i * 5)}">`;
    s += `<g class="${P}-have ${P}-have-${key}">` + rect(c, x, y, BW, BH, { stroke: C.fg35, fill: C.fill }) + tick(c, x + BW - 18, y + 18)
      + tx(c, x + BW - 32, y + 21, t.have, { size: 8.5, font: 'mono', fill: C.fg70, anchor: 'end' }) + '</g>';
    s += `<g class="${P}-miss ${P}-miss-${key}" opacity="0"><g class="${P}-pulse">` + rect(c, x, y, BW, BH, { stroke: C.accent, sw: 1.5, dash: '5 3', fill: AMBER }) + '</g>'
      + plus(c, x + BW - 18, y + 18) + tx(c, x + BW - 32, y + 21, t.miss, { size: 8.5, font: 'mono', fill: C.accent, anchor: 'end', weight: 500 }) + '</g>';
    s += tx(c, x + 14, y + 21, String(i + 1).padStart(2, '0'), { size: 8.5, font: 'mono', fill: C.fg35 });
    s += tx(c, x + 14, y + 44, b.name, { size: 13, fill: C.fg, weight: 500 });
    wrap(b.sub, 44).slice(0, 2).forEach((l, k) => { s += tx(c, x + 14, y + 63 + k * 14, l, { size: 9.5, fill: C.fg55 }); });
    s += '</g>';
  });
  // Reader-driven state: inside the page wrapper every block starts "to add"; each ticked key restores it.
  // The JPG has no wrapper, so it keeps the finished scope (all seven in).
  const W0 = 'div[role="img"] > svg';
  css.push(`.${P}-have,.${P}-miss{transition:opacity .35s ease}${W0} .${P}-have{opacity:0}${W0} .${P}-miss{opacity:1}`);
  BLOCS.forEach((k) => css.push(`div[role="img"][data-t-${k}] > svg .${P}-have-${k}{opacity:1}div[role="img"][data-t-${k}] > svg .${P}-miss-${k}{opacity:0}`));
  css.push(`@keyframes ${P}-pl{0%,100%{opacity:1}50%{opacity:.4}}.${P}-pulse{animation:${P}-pl 2.4s ease-in-out infinite}@media (prefers-reduced-motion: reduce){.${P}-have,.${P}-miss{transition:none}}`);
  s += `<g style="animation:${show(css, P, 'bn', 46)}">` + rect(c, 80, 540, 1040, 40, { stroke: C.line2, fill: C.fill }) + tx(c, 96, 565, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += footer(c, t, 608);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 3. the handover ───────────────────────────────────────────────────────
const SHARE_IN = [0, 0, 0, 0, 0, 0, 5, 20, 45, 70, 85, 90];
const DOCS_AT = [0, 2, 5, 7];

export function passe(t, rtl) {
  const c = ctx(rtl); const P = 'asp'; const css = []; const H = 700;
  const X0 = 300; const X1 = 1104; const mw = (X1 - X0) / 12; const xm = (k) => X0 + k * mw; const cm = (k) => X0 + (k + 0.5) * mw;
  const at = (m) => 6 + m * (56 / 12);
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += tx(c, 80, 136, t.ruler, { size: 9, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  t.months.forEach((m, k) => { s += tx(c, cm(k), 136, m, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  for (let k = 0; k <= 12; k++) s += seg(c, xm(k), 142, xm(k), 147, C.fg35);
  const LA = 164; const LB = 252; const LH = 32;
  const bar = (from, to, y, kind, label, id) => {
    const st = { a: { fill: AG, stroke: 'none', tc: DARK }, ah: { fill: 'rgba(242,181,68,0.38)', stroke: 'none', tc: C.fg }, ad: { fill: 'none', stroke: C.accent, dash: '4 3', tc: C.accent },
      wl: { fill: 'rgba(255,255,255,0.16)', stroke: 'none', tc: C.fg }, wh: { fill: 'rgba(255,255,255,0.42)', stroke: 'none', tc: C.fg }, ws: { fill: IN, stroke: 'none', tc: DARK } }[kind];
    return `<g style="${growX(css, P, id, at(from), Math.max(1.5, (to - from) * (56 / 12) - 0.5), rtl)}">` + rect(c, xm(from) + 1, y + 1, xm(to) - xm(from) - 2, LH - 2, { fill: st.fill, stroke: st.stroke, dash: st.dash || '' })
      + tx(c, xm(from) + 8, y + 20, label, { size: 9.5, fill: st.tc, weight: 500 }) + '</g>';
  };
  s += tx(c, 80, LA + 14, t.laneA, { size: 13, fill: C.fg, weight: 500 }) + tx(c, 80, LA + 29, t.laneASub, { size: 9.5, fill: C.fg55 });
  s += rect(c, X0, LA, X1 - X0, LH, { stroke: C.line, fill: 'none' });
  s += bar(0, 7, LA, 'a', t.segA[0], 'a0') + bar(7, 9, LA, 'ah', t.segA[1], 'a1') + bar(9, 12, LA, 'ad', t.segA[2], 'a2');
  s += tx(c, 80, LB + 14, t.laneB, { size: 13, fill: C.fg, weight: 500 }) + tx(c, 80, LB + 29, t.laneBSub, { size: 9.5, fill: C.fg55 });
  s += rect(c, X0, LB, X1 - X0, LH, { stroke: C.line, fill: 'none' });
  s += bar(6, 7, LB, 'wl', t.segB[0], 'b0') + bar(7, 9, LB, 'wh', t.segB[1], 'b1') + bar(9, 12, LB, 'ws', t.segB[2], 'b2');
  // the shared repository, in the founder's name from day one
  const RY = 225;
  s += tx(c, 80, RY + 3, t.repo, { size: 9, font: 'mono', fill: C.fg55 });
  s += seg(c, X0, RY, X1, RY, C.fg35);
  s += circle(c, xm(0) + 5, RY, 4, { fill: C.accent }) + tx(c, xm(0) + 14, RY - 6, t.repoNodes[0], { size: 8.5, font: 'mono', fill: C.accent });
  s += `<g style="animation:${show(css, P, 'rn', at(6))}">` + circle(c, xm(6) + 5, RY, 4, { fill: C.fg }) + tx(c, xm(6) + 14, RY - 6, t.repoNodes[1], { size: 8.5, font: 'mono', fill: C.fg70 }) + '</g>';
  // the baton
  const p0 = [xm(0) + 14, LA + LH / 2]; const p1 = [xm(7.5), LA + LH / 2]; const p2 = [xm(9), LB + LH / 2]; const p3 = [xm(12) - 14, LB + LH / 2];
  s += `<g style="animation:${show(css, P, 'lk', at(7.5))}"><path d="M ${f1(c.X(p1[0]))} ${p1[1] + 8} C ${f1(c.X(p1[0] + 30))} ${RY}, ${f1(c.X(p2[0] - 30))} ${RY}, ${f1(c.X(p2[0]))} ${p2[1] - 8}" fill="none" stroke="${C.accent}" stroke-width="1.2" stroke-dasharray="3 3"/></g>`;
  const sg = rtl ? -1 : 1; const tr = (p) => `translate(${f1((p[0] - p3[0]) * sg)}px,${f1(p[1] - p3[1])}px)`;
  css.push(`@keyframes ${P}-bt{0%,${f1(at(0))}%{transform:${tr(p0)}}${f1(at(7.5))}%{transform:${tr(p1)}}${f1(at(9))}%{transform:${tr(p2)}}${f1(at(12))}%,100%{transform:translate(0px,0px)}}`);
  s += `<g style="animation:${P}-bt ${LOOP}s ease-in-out infinite">` + circle(c, p3[0], p3[1], 8, { fill: C.accent, stroke: DARK, sw: 2.5 }) + '</g>';
  // documentation, written as the months go
  const DY = 300;
  s += tx(c, 80, DY + 16, t.docRow, { size: 12.5, fill: C.fg, weight: 500 }) + tx(c, 80, DY + 31, t.docSub, { size: 9.5, fill: C.fg55 });
  s += seg(c, X0, DY + 17, X1, DY + 17, C.line);
  DOCS_AT.forEach((m, i) => {
    s += `<g style="animation:${show(css, P, `dc${i}`, at(m) + 0.5)}">` + rect(c, xm(m) + 2, DY, 2 * mw - 6, 34, { stroke: C.fg35, fill: DARK })
      + rect(c, xm(m) + 10, DY + 9, 10, 14, { stroke: C.fg55, fill: 'none' }) + seg(c, xm(m) + 12, DY + 14, xm(m) + 18, DY + 14, C.fg55) + seg(c, xm(m) + 12, DY + 18, xm(m) + 18, DY + 18, C.fg55)
      + tx(c, xm(m) + 27, DY + 21, t.docs[i], { size: 9.5, fill: C.fg70 }) + '</g>';
  });
  // share of the changes made by the in-house team
  const BY = 488; const BH = 100;
  s += tx(c, 80, 382, t.barsRow, { size: 12.5, fill: C.fg, weight: 500 });
  t.barsSub.forEach((l, i) => { s += tx(c, 80, 398 + i * 14, l, { size: 9.5, fill: C.fg55 }); });
  s += seg(c, X0, BY, X1, BY, C.line2);
  SHARE_IN.forEach((v, m) => {
    const h = (v / 100) * BH;
    if (v > 0) s += `<g style="${growY(css, P, `g${m}`, at(m) + 1, 2)}">` + rect(c, cm(m) - 15, BY - h, 30, h, { stroke: 'none', fill: m >= 9 ? IN : 'rgba(255,255,255,0.45)' }) + '</g>';
    if (v > 0) s += `<g style="animation:${show(css, P, `gv${m}`, at(m) + 2.5)}">` + tx(c, cm(m), BY - h - 6, t.pct(v), { size: 9.5, font: 'mono', fill: m === 9 ? C.accent : C.fg70, anchor: 'middle', weight: 500 }) + '</g>';
  });
  // the four steps
  const CW = (1040 - 3 * 16) / 4; const CY = 510; const CAT = [at(0) + 1, at(6), at(7), at(9)];
  t.cards.forEach((k, i) => {
    const x = 80 + i * (CW + 16); const hot = i === 3;
    s += `<g style="animation:${show(css, P, `c${i}`, CAT[i])}">` + rect(c, x, CY, CW, 86, { stroke: hot ? C.accent : C.line2, fill: hot ? TINT : C.fill })
      + tx(c, x + 14, CY + 20, k.n, { size: 9, font: 'mono', fill: hot ? C.accent : C.fg35 })
      + tx(c, x + 14, CY + 40, k.title, { size: 12, fill: hot ? C.accent : C.fg, weight: 500 })
      + tx(c, x + 14, CY + 58, k.l1, { size: 9.5, fill: C.fg70 }) + tx(c, x + 14, CY + 74, k.l2, { size: 9, font: 'mono', fill: C.fg55 }) + '</g>';
  });
  // the month cursor
  const travel = (X1 - X0) * (rtl ? -1 : 1);
  css.push(`@keyframes ${P}-cur{0%,${f1(at(0))}%{transform:translateX(0px)}${f1(at(12))}%,100%{transform:translateX(${f1(travel)}px)}}`);
  s += `<g opacity="0" style="animation:${flash(css, P, 'cv', at(0), at(12))}"><g style="animation:${P}-cur ${LOOP}s linear infinite">` + seg(c, X0, 142, X0, BY, C.accent, '', 1.2) + '</g></g>';
  s += footer(c, t, 628);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    qui: { label: 'Votre situation', options: ['fondateur sans associé technique', 'associé technique à temps partiel', 'entreprise avec une équipe informatique'], read: {
      solo: "Étape suivante : écrire avec une agence le périmètre d'une première version pour un seul segment de clients, avec le dépôt de code et les comptes cloud ouverts à votre nom dès la première semaine.",
      partiel: "Étape suivante : confier la première version à une agence pendant que votre associé relit chaque démo et le code, puis ouvrir le recrutement d'un premier développeur vers le sixième mois pour une passation en binôme.",
      equipe: "Étape suivante : garder le cœur du produit dans votre équipe et confier à une agence un lot fermé, par exemple les abonnements et le back-office, livré avec ses tests et sa documentation dans votre dépôt.",
    } },
    blocs: { label: 'Votre plan inclut déjà', short: ['comptes par entreprise', 'abonnements et factures', 'back-office', 'mises à jour sans coupure', 'surveillance', 'sauvegardes', 'support'],
      names: ['les comptes par entreprise cliente et leurs rôles', 'les abonnements et les factures', "le back-office d'administration", 'les mises à jour sans coupure', 'la surveillance des erreurs et des pannes', 'les sauvegardes avec une restauration essayée', 'le support avec un délai de réponse écrit'],
      sep: ', ', and: ' et ', and2: ' et ',
      all: "Les sept blocs sont dans votre plan : demandez maintenant à l'agence comment chacun sera vérifié à la livraison, par exemple une restauration de sauvegarde faite devant vous.",
      some: (n, list) => (n === 0 ? `Votre plan ne couvre encore aucun des sept blocs ; à ajouter au périmètre écrit : ${list}.` : `Votre plan couvre ${n} ${n === 1 ? 'bloc' : 'blocs'} sur 7 ; à ajouter au périmètre écrit : ${list}.`) },
  },
  en: {
    qui: { label: 'Your situation', options: ['founder with no technical partner', 'part-time technical partner', 'company with an IT team'], read: {
      solo: 'Next step: write with an agency the scope of a first version for a single customer segment, with the code repository and the cloud accounts opened in your name from the first week.',
      partiel: 'Next step: hand the first version to an agency while your partner reviews every demo and the code, then open the hiring of a first developer around the sixth month for a handover in pairs.',
      equipe: 'Next step: keep the core of the product in your team and give an agency one closed work package, for instance subscriptions and the back office, delivered with its tests and documentation in your repository.',
    } },
    blocs: { label: 'Your plan already includes', short: ['accounts per company', 'subscriptions and invoices', 'back office', 'updates without downtime', 'monitoring', 'backups', 'support'],
      names: ['accounts per customer company and their roles', 'subscriptions and invoices', 'the admin back office', 'updates without downtime', 'monitoring of errors and outages', 'backups with a tested restore', 'support with a written response time'],
      sep: ', ', and: ', and ', and2: ' and ',
      all: 'All seven blocks are in your plan: now ask the agency how each one will be checked at delivery, for instance a backup restore done in front of you.',
      some: (n, list) => (n === 0 ? `Your plan covers none of the seven blocks yet; add to the written scope: ${list}.` : `Your plan covers ${n} of the 7 blocks; add to the written scope: ${list}.`) },
  },
  ar: {
    qui: { label: 'وضعكم', options: ['مؤسِّس دون شريك تقني', 'شريك تقني بدوام جزئي', 'مؤسسة لديها فريق معلوماتية'], read: {
      solo: 'الخطوة التالية: كتابة نطاق نسخة أولى لشريحة واحدة من الزبائن مع وكالة، على أن يُفتح مستودع الكود والحسابات السحابية باسمكم منذ الأسبوع الأول.',
      partiel: 'الخطوة التالية: إسناد النسخة الأولى إلى وكالة بينما يراجع شريككم كل عرض والكود، ثم فتح توظيف أول مطوّر في الشهر السادس تقريباً من أجل تسليم بالعمل الثنائي.',
      equipe: 'الخطوة التالية: إبقاء قلب المنتج لدى فريقكم وإسناد حزمة عمل مغلقة إلى وكالة، كالاشتراكات والمكتب الخلفي مثلاً، تُسلَّم مع اختباراتها وتوثيقها في مستودعكم.',
    } },
    blocs: { label: 'مخططكم يتضمن مسبقاً', short: ['حسابات لكل مؤسسة', 'الاشتراكات والفواتير', 'المكتب الخلفي', 'تحديثات دون انقطاع', 'المراقبة', 'النسخ الاحتياطية', 'الدعم'],
      names: ['الحسابات لكل مؤسسة زبونة وأدوارها', 'الاشتراكات والفواتير', 'المكتب الخلفي للإدارة', 'التحديثات دون انقطاع', 'مراقبة الأخطاء والأعطال', 'النسخ الاحتياطية مع استرجاع مُجرَّب', 'الدعم بمهلة رد مكتوبة'],
      sep: '، ', and: ' و', and2: ' و',
      all: 'الكتل السبع كلها في مخططكم: اسألوا الوكالة الآن كيف ستُفحص كل واحدة عند التسليم، كاسترجاع نسخة احتياطية أمامكم مثلاً.',
      some: (n, list) => (n === 0 ? `لا يغطي مخططكم بعدُ أياً من الكتل السبع؛ أضيفوا إلى النطاق المكتوب: ${list}.` : `يغطي مخططكم ${I(String(n))} من أصل ${I('7')} كتل؛ أضيفوا إلى النطاق المكتوب: ${list}.`) },
  },
};

export function quiControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).qui;
  return { type: 'choice', label: k.label, options: QUI.map((value, i) => ({ value, label: k.options[i] })), default: 'solo', readout: (v) => k.read[v] || k.read.solo };
}
export function blocsControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).blocs;
  return {
    type: 'toggles', label: k.label,
    options: BLOCS.map((value, i) => ({ value, label: k.short[i], on: i < 2 })),
    readout: (state) => {
      const missing = BLOCS.map((v, i) => (state && state[v] ? null : k.names[i])).filter(Boolean);
      if (!missing.length) return k.all;
      const list = missing.length === 1 ? missing[0] : missing.length === 2 ? missing.join(k.and2) : missing.slice(0, -1).join(k.sep) + k.and + missing[missing.length - 1];
      return k.some(BLOCS.length - missing.length, list);
    },
  };
}

const MONTHS = (pre) => Array.from({ length: 12 }, (_, i) => pre + (i + 1));

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Agence de développement SaaS · Algérie · 2027', title: ['Qui construit', 'votre SaaS ?'],
      subtitle: 'Agence, freelance ou équipe interne : le bon choix selon votre situation, et la passation vers votre propre équipe',
      lanes: ['Agence', 'Freelance', 'Équipe interne'], subs: ['construit la première version', 'un prototype ou un lot', 'reprend le produit'], m1: 'M1', m12: 'M12',
    },
    qui: {
      title: 'Qui construit votre SaaS : trois situations, douze mois',
      alt: "Trois situations de départ pour le même SaaS, sur les douze mois qui suivent la signature. Pour chacune, une bande montre, mois par mois, la part du code écrite par l'agence (orange) et par l'équipe du fondateur (blanc). Fondateur sans associé technique : l'agence écrit tout le code pendant douze mois ; première version en ligne au quatrième mois, premiers abonnés au sixième, question du recrutement au douzième. Associé technique à temps partiel : l'agence construit, l'associé relit ; un premier développeur arrive au septième mois, binôme au neuvième, passation au dixième, et l'équipe écrit 90 % du code au douzième. Entreprise avec une équipe informatique : l'équipe garde le cœur du produit, l'agence prend un lot fermé du premier au cinquième mois, repris par l'équipe au septième. Une démo a lieu toutes les deux semaines. Exemple construit.",
      header: 'Exemple construit · le même SaaS, trois situations de départ, les douze mois qui suivent la signature',
      legend: ["l'agence écrit le code", 'votre équipe écrit le code'],
      ruler: 'mois', months: MONTHS('M'), demo: 'une démo toutes les deux semaines',
      rows: [
        { name: 'Fondateur sans associé technique', setup: 'Agence pour la première version', sub: 'vous tenez les priorités et assistez à chaque démo, toutes les deux semaines', know: 'connaissance : documentation et dépôt à votre nom', marks: ['V1 en ligne', '1ers abonnés', 'recruter ?'] },
        { name: 'Associé technique à temps partiel', setup: 'Agence, puis une première recrue', sub: "l'associé relit le code et les démos ; un premier développeur arrive au 7e mois", know: 'connaissance : passe à la recrue, en binôme', marks: ['V1 en ligne', '1re recrue', 'binôme', 'passation'] },
        { name: 'Entreprise avec une équipe informatique', setup: 'Équipe interne et agence pour un lot', sub: "le cœur reste chez vous ; l'agence livre un lot fermé, testé et documenté", know: 'connaissance : reste dans votre équipe', marks: ['lot confié', 'lot livré', 'lot repris'] },
      ],
      selTag: 'votre situation',
      line1: "La vraie question n'est pas « agence ou équipe », mais « qui écrit le code ce mois-ci, et qui le comprendra dans un an ».",
      line2: 'Dans les trois cas, le dépôt de code et les comptes cloud sont à votre nom dès la première semaine.',
      note: 'Exemple construit · situations, mois et parts de travail fictifs.',
    },
    blocs: {
      title: "Au-delà des écrans : ce qu'un SaaS doit faire tourner",
      alt: "Au-dessus d'une ligne d'eau, trois écrans que montre une maquette : l'application mobile, l'application web du client, le site et l'inscription. En dessous, sept blocs qu'un SaaS doit aussi construire et faire tourner : comptes par entreprise cliente et rôles ; abonnements et factures ; back-office d'administration ; mises à jour sans coupure ; surveillance des erreurs et des pannes ; sauvegardes avec une restauration essayée ; support avec un délai de réponse écrit. Le lecteur coche ce que son plan contient déjà ; les blocs manquants passent en orange, marqués « à ajouter ». Exemple construit.",
      header: "Exemple construit · ce que montre une maquette, et les sept blocs qu'un SaaS demande en dessous",
      above: 'ce que la maquette montre', screens: ['application mobile', 'application web du client', 'site et inscription'],
      lineAbove: 'partie visible : les écrans', below: "partie à écrire au périmètre : ce qui fait tourner l'abonnement",
      blocks: [
        { name: 'Comptes par entreprise cliente', sub: 'chaque client ne voit que ses données ; rôles : propriétaire, gestionnaire, employé' },
        { name: 'Abonnements et factures', sub: "plans, période d'essai, renouvellement, relance, une facture à chaque échéance" },
        { name: "Back-office d'administration", sub: 'vos équipes ouvrent un compte, changent un plan, aident un client' },
        { name: 'Mises à jour sans coupure', sub: 'une version publiée sans déconnecter personne, retour arrière prêt' },
        { name: 'Surveillance', sub: "erreurs, lenteurs et pannes signalées avant l'appel du client" },
        { name: 'Sauvegardes', sub: 'une copie chaque nuit, hors du serveur, et une restauration essayée' },
        { name: 'Support', sub: "un canal, un délai de réponse écrit, l'historique de chaque demande" },
      ],
      have: 'dans le périmètre', miss: 'à ajouter',
      band: "Un devis qui ne parle que d'écrans chiffre la partie visible ; les sept blocs se décident dans le périmètre écrit, avant le premier client.",
      line1: 'Chaque bloc peut commencer petit : un back-office simple, une alerte par e-mail, une sauvegarde par nuit restaurée une fois.',
      line2: "Minimal ne veut pas dire absent : ajoutés après le lancement, ces blocs se construisent pendant que les clients attendent.",
      note: 'Exemple construit · schéma de principe, sans prix ni durée.',
    },
    passe: {
      title: "La passation : de l'agence à votre équipe",
      alt: "Exemple construit, mois fictifs M1 à M12. Ligne de l'agence : elle construit et documente du premier au septième mois, travaille en binôme aux huitième et neuvième, puis reste en appui du dixième au douzième. Ligne de votre équipe : un premier développeur arrive au septième mois et lit le code, travaille en binôme aux huitième et neuvième, puis publie les versions à partir du dixième. Entre les deux, un dépôt partagé créé au nom du fondateur dès le premier mois, où l'équipe est invitée au septième. La documentation se complète : README et schéma au premier mois, décisions écrites au troisième, mise en ligne pas à pas au sixième, restauration essayée au huitième. La part des changements faits par votre équipe passe de 0 % à 5 % au septième mois, 20 %, 45 %, 70 % au dixième, 85 % puis 90 % au douzième.",
      header: 'Exemple construit · mois fictifs ; un premier développeur rejoint le projet au 7e mois',
      ruler: 'mois', months: MONTHS('M'),
      laneA: 'Agence', laneASub: 'construit, puis accompagne', segA: ['construit et documente', 'binôme', 'en appui'],
      laneB: 'Votre équipe', laneBSub: 'arrive, apprend, publie', segB: ['lit le code', 'binôme', 'publie les versions'],
      repo: 'dépôt partagé', repoNodes: ['créé à votre nom', 'équipe invitée'],
      docRow: 'Documentation', docSub: 'écrite au fil des mois', docs: ['README et schéma', 'décisions écrites', 'mise en ligne pas à pas', 'restauration essayée'],
      barsRow: 'Part des changements', barsSub: ['faits par votre équipe,', 'mois par mois'], pct: (v) => `${v} %`,
      cards: [
        { n: '01', title: 'Documentation dès le 1er mois', l1: 'installer, lancer, publier, restaurer', l2: 'vérifiée à chaque démo' },
        { n: '02', title: 'Un seul dépôt, à votre nom', l1: "l'agence y travaille depuis le 1er jour", l2: 'votre équipe invitée au 7e mois' },
        { n: '03', title: 'Deux mois en binôme', l1: 'chaque tâche faite à deux', l2: 'la recrue tient le clavier' },
        { n: '04', title: 'Une version par votre équipe', l1: "au 10e mois ; l'agence relit seulement", l2: 'puis reste en appui, sur appel' },
      ],
      line1: "La passation est réussie quand votre équipe publie une version, corrige un incident et restaure une sauvegarde sans appeler l'agence.",
      note: 'Exemple construit · mois, parts et étapes fictifs.',
    },
  },
  en: {
    cover: {
      eyebrow: 'SaaS development agency · Algeria · 2027', title: ['Who builds', 'your SaaS?'],
      subtitle: 'Agency, freelancer or in-house team: the right choice for your situation, and the handover to your own team',
      lanes: ['Agency', 'Freelancer', 'In-house team'], subs: ['builds the first version', 'a prototype or one package', 'takes over the product'], m1: 'M1', m12: 'M12',
    },
    qui: {
      title: 'Who builds your SaaS: three situations, twelve months',
      alt: 'Three starting situations for the same SaaS, over the twelve months after signing. For each, a band shows, month by month, the share of the code written by the agency (orange) and by the founder’s own team (white). Founder with no technical partner: the agency writes all the code for twelve months; first version live in month four, first subscribers in month six, the hiring question in month twelve. Part-time technical partner: the agency builds, the partner reviews; a first developer arrives in month seven, pairing in month nine, handover in month ten, and the team writes 90% of the code by month twelve. Company with an IT team: the team keeps the core of the product, the agency takes one closed package from month one to month five, taken back by the team in month seven. A demo takes place every two weeks. Constructed example.',
      header: 'Constructed example · the same SaaS, three starting situations, the twelve months after signing',
      legend: ['the agency writes the code', 'your team writes the code'],
      ruler: 'month', months: MONTHS('M'), demo: 'a demo every two weeks',
      rows: [
        { name: 'Founder with no technical partner', setup: 'An agency for the first version', sub: 'you hold the priorities and attend every demo, every two weeks', know: 'knowledge: documentation and repository in your name', marks: ['V1 live', '1st subscribers', 'hire?'] },
        { name: 'Part-time technical partner', setup: 'An agency, then a first hire', sub: 'the partner reviews the code and the demos; a first developer arrives in month 7', know: 'knowledge: passes to the hire, in pairs', marks: ['V1 live', '1st hire', 'pairing', 'handover'] },
        { name: 'Company with an IT team', setup: 'In-house team, agency for one package', sub: 'the core stays with you; the agency delivers a closed, tested, documented package', know: 'knowledge: stays in your team', marks: ['package given', 'delivered', 'taken back'] },
      ],
      selTag: 'your situation',
      line1: 'The real question is not “agency or team” but “who writes the code this month, and who will understand it in a year”.',
      line2: 'In all three cases, the code repository and the cloud accounts are in your name from the first week.',
      note: 'Constructed example · fictitious situations, months and shares of work.',
    },
    blocs: {
      title: 'Beyond the screens: what a SaaS has to keep running',
      alt: 'Above a waterline, three screens a mock-up shows: the mobile app, the customer’s web application, the website and sign-up. Below it, seven blocks a SaaS must also build and keep running: accounts per customer company and roles; subscriptions and invoices; an admin back office; updates without downtime; monitoring of errors and outages; backups with a tested restore; support with a written response time. The reader ticks what the plan already contains; missing blocks turn orange, marked “to add”. Constructed example.',
      header: 'Constructed example · what a mock-up shows, and the seven blocks a SaaS needs underneath',
      above: 'what the mock-up shows', screens: ['mobile app', 'customer web application', 'website and sign-up'],
      lineAbove: 'the visible part: the screens', below: 'the part to write into the scope: what keeps the subscription running',
      blocks: [
        { name: 'Accounts per customer company', sub: 'each customer sees only its own data; roles: owner, manager, employee' },
        { name: 'Subscriptions and invoices', sub: 'plans, trial period, renewal, reminders, an invoice at every due date' },
        { name: 'Admin back office', sub: 'your staff open an account, change a plan, help a customer' },
        { name: 'Updates without downtime', sub: 'a release published without logging anyone out, rollback ready' },
        { name: 'Monitoring', sub: 'errors, slowness and outages reported before the customer calls' },
        { name: 'Backups', sub: 'a copy every night, off the server, and a tested restore' },
        { name: 'Support', sub: 'one channel, a written response time, the history of every request' },
      ],
      have: 'in the scope', miss: 'to add',
      band: 'A quote that only talks about screens prices the visible part; the seven blocks are decided in the written scope, before the first customer.',
      line1: 'Each block can start small: a simple back office, an alert by e-mail, one nightly backup restored once.',
      line2: 'Minimal does not mean missing: added after launch, these blocks get built while customers wait.',
      note: 'Constructed example · principle diagram, no price and no duration.',
    },
    passe: {
      title: 'The handover: from the agency to your team',
      alt: 'Constructed example, fictitious months M1 to M12. Agency lane: it builds and documents from month one to month seven, works in pairs in months eight and nine, then stays in support from month ten to twelve. Your team lane: a first developer arrives in month seven and reads the code, works in pairs in months eight and nine, then publishes the releases from month ten. Between the two, a shared repository created in the founder’s name from month one, where the team is invited in month seven. Documentation grows: README and diagram in month one, written decisions in month three, step-by-step release in month six, tested restore in month eight. The share of changes made by your team goes from 0% to 5% in month seven, 20%, 45%, 70% in month ten, 85% then 90% in month twelve.',
      header: 'Constructed example · fictitious months; a first developer joins the project in month 7',
      ruler: 'month', months: MONTHS('M'),
      laneA: 'Agency', laneASub: 'builds, then supports', segA: ['builds and documents', 'pairing', 'in support'],
      laneB: 'Your team', laneBSub: 'arrives, learns, publishes', segB: ['reads code', 'pairing', 'publishes the releases'],
      repo: 'shared repository', repoNodes: ['created in your name', 'team invited'],
      docRow: 'Documentation', docSub: 'written as the months go', docs: ['README and diagram', 'decisions written', 'release step by step', 'restore tested'],
      barsRow: 'Share of the changes', barsSub: ['made by your team,', 'month by month'], pct: (v) => `${v}%`,
      cards: [
        { n: '01', title: 'Documentation from month 1', l1: 'install, run, release, restore', l2: 'checked at every demo' },
        { n: '02', title: 'One repository, in your name', l1: 'the agency works in it from day one', l2: 'your team invited in month 7' },
        { n: '03', title: 'Two months in pairs', l1: 'every task done by two people', l2: 'the new hire holds the keyboard' },
        { n: '04', title: 'A release by your team', l1: 'in month 10; the agency only reviews', l2: 'then stays in support, on call' },
      ],
      line1: 'The handover has worked when your team publishes a release, fixes an incident and restores a backup without calling the agency.',
      note: 'Constructed example · fictitious months, shares and steps.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'وكالة تطوير SaaS · الجزائر · 2027', title: ['من يبني', 'منصتكم SaaS؟'],
      subtitle: 'وكالة أم مستقل أم فريق داخلي: الاختيار المناسب لوضعكم، والتسليم إلى فريقكم الخاص',
      lanes: ['الوكالة', 'المستقل', 'الفريق الداخلي'], subs: ['تبني النسخة الأولى', 'نموذج أولي أو حزمة', 'يتسلّم المنتج'], m1: 'الشهر ' + I('1'), m12: 'الشهر ' + I('12'),
    },
    qui: {
      title: 'من يبني منصتكم SaaS: ثلاث حالات، اثنا عشر شهراً',
      alt: 'ثلاث حالات انطلاق لمنصة SaaS نفسها، على مدى الأشهر الاثني عشر التي تلي التوقيع. لكل حالة شريط يبيّن، شهراً بشهر، حصة الكود التي تكتبها الوكالة (بالبرتقالي) وحصة فريق المؤسِّس (بالأبيض). مؤسِّس دون شريك تقني: تكتب الوكالة كل الكود طوال اثني عشر شهراً؛ النسخة الأولى متاحة في الشهر الرابع، وأول المشتركين في السادس، وسؤال التوظيف في الثاني عشر. شريك تقني بدوام جزئي: الوكالة تبني والشريك يراجع؛ يصل أول مطوّر في الشهر السابع، والعمل الثنائي في التاسع، والتسليم في العاشر، ويكتب الفريق 90 بالمئة من الكود في الثاني عشر. مؤسسة لديها فريق معلوماتية: يحتفظ الفريق بقلب المنتج، وتتولى الوكالة حزمة مغلقة من الشهر الأول إلى الخامس، يستلمها الفريق في السابع. وهناك عرض كل أسبوعين. مثال مركَّب.',
      header: 'مثال مركَّب · منصة SaaS نفسها، ثلاث حالات انطلاق، والأشهر الاثنا عشر التي تلي التوقيع',
      legend: ['الوكالة تكتب الكود', 'فريقكم يكتب الكود'],
      ruler: 'الشهر', months: Array.from({ length: 12 }, (_, i) => I(String(i + 1))), demo: 'عرض كل أسبوعين',
      rows: [
        { name: 'مؤسِّس دون شريك تقني', setup: 'وكالة للنسخة الأولى', sub: 'تمسكون بالأولويات وتحضرون كل عرض، كل أسبوعين', know: 'المعرفة: التوثيق والمستودع باسمكم', marks: ['النسخة الأولى', 'أول المشتركين', 'التوظيف؟'] },
        { name: 'شريك تقني بدوام جزئي', setup: 'وكالة، ثم أول توظيف', sub: 'يراجع الشريك الكود والعروض؛ ويصل أول مطوّر في الشهر السابع', know: 'المعرفة: تنتقل إلى المطوّر الجديد بالعمل الثنائي', marks: ['النسخة الأولى', 'أول توظيف', 'عمل ثنائي', 'التسليم'] },
        { name: 'مؤسسة لديها فريق معلوماتية', setup: 'فريق داخلي ووكالة لحزمة واحدة', sub: 'القلب يبقى عندكم؛ والوكالة تسلّم حزمة مغلقة مختبَرة وموثّقة', know: 'المعرفة: تبقى في فريقكم', marks: ['إسناد الحزمة', 'تسليمها', 'استلامها'] },
      ],
      selTag: 'وضعكم',
      line1: 'السؤال الحقيقي ليس «وكالة أم فريق»، بل «من يكتب الكود هذا الشهر، ومن سيفهمه بعد سنة».',
      line2: 'في الحالات الثلاث، مستودع الكود والحسابات السحابية باسمكم منذ الأسبوع الأول.',
      note: 'مثال مركَّب · حالات وأشهر وحصص عمل خيالية.',
    },
    blocs: {
      title: 'ما وراء الشاشات: ما يجب أن تُشغّله منصة SaaS',
      alt: 'فوق خط الماء، ثلاث شاشات يُظهرها النموذج: تطبيق الهاتف، وتطبيق الويب للزبون، والموقع والتسجيل. وتحته سبع كتل يجب أن تبنيها منصة SaaS وتشغّلها أيضاً: حسابات لكل مؤسسة زبونة وأدوارها؛ الاشتراكات والفواتير؛ مكتب خلفي للإدارة؛ تحديثات دون انقطاع؛ مراقبة الأخطاء والأعطال؛ نسخ احتياطية مع استرجاع مُجرَّب؛ ودعم بمهلة رد مكتوبة. يؤشّر القارئ على ما يتضمنه مخططه مسبقاً؛ والكتل الناقصة تصبح برتقالية مع عبارة «للإضافة». مثال مركَّب.',
      header: 'مثال مركَّب · ما يُظهره النموذج، والكتل السبع التي تحتاجها منصة SaaS تحته',
      above: 'ما يُظهره النموذج', screens: ['تطبيق الهاتف', 'تطبيق الويب للزبون', 'الموقع والتسجيل'],
      lineAbove: 'الجزء الظاهر: الشاشات', below: 'الجزء الذي يُكتب في النطاق: ما يُشغّل الاشتراك',
      blocks: [
        { name: 'حسابات لكل مؤسسة زبونة', sub: 'كل زبون لا يرى إلا بياناته؛ الأدوار: المالك، المسيّر، الموظف' },
        { name: 'الاشتراكات والفواتير', sub: 'الباقات، فترة التجربة، التجديد، التذكير، وفاتورة عند كل استحقاق' },
        { name: 'المكتب الخلفي للإدارة', sub: 'فرقكم تفتح حساباً، تغيّر باقة، وتساعد زبوناً' },
        { name: 'تحديثات دون انقطاع', sub: 'نسخة تُنشر دون فصل أي مستخدم، مع إمكانية الرجوع جاهزة' },
        { name: 'المراقبة', sub: 'الأخطاء والبطء والأعطال تُبلَّغ قبل أن يتصل الزبون' },
        { name: 'النسخ الاحتياطية', sub: 'نسخة كل ليلة خارج الخادم، واسترجاع مُجرَّب' },
        { name: 'الدعم', sub: 'قناة واحدة، مهلة رد مكتوبة، وسجل لكل طلب' },
      ],
      have: 'ضمن النطاق', miss: 'للإضافة',
      band: 'عرض السعر الذي لا يتحدث إلا عن الشاشات يقدّر الجزء الظاهر؛ أما الكتل السبع فتُحسم في النطاق المكتوب، قبل أول زبون.',
      line1: 'كل كتلة يمكن أن تبدأ صغيرة: مكتب خلفي بسيط، تنبيه بالبريد، ونسخة احتياطية كل ليلة تُسترجَع مرة.',
      line2: 'الحد الأدنى لا يعني الغياب: إذا أُضيفت بعد الإطلاق، تُبنى هذه الكتل والزبائن ينتظرون.',
      note: 'مثال مركَّب · مخطط مبدئي، دون سعر ولا مدة.',
    },
    passe: {
      title: 'التسليم: من الوكالة إلى فريقكم',
      alt: 'مثال مركَّب، أشهر خيالية من 1 إلى 12. مسار الوكالة: تبني وتوثّق من الشهر الأول إلى السابع، وتعمل بشكل ثنائي في الثامن والتاسع، ثم تبقى للمساندة من العاشر إلى الثاني عشر. مسار فريقكم: يصل أول مطوّر في الشهر السابع ويقرأ الكود، ويعمل بشكل ثنائي في الثامن والتاسع، ثم ينشر النسخ ابتداءً من العاشر. وبينهما مستودع مشترك أُنشئ باسم المؤسِّس منذ الشهر الأول، ويُدعى إليه الفريق في السابع. ويكتمل التوثيق: ملف README ومخطط في الشهر الأول، قرارات مكتوبة في الثالث، النشر خطوة بخطوة في السادس، واسترجاع مُجرَّب في الثامن. وترتفع حصة التغييرات التي يقوم بها فريقكم من 0 إلى 5 بالمئة في الشهر السابع، ثم 20 و45 و70 بالمئة في العاشر، ثم 85 و90 بالمئة في الثاني عشر.',
      header: 'مثال مركَّب · أشهر خيالية؛ ينضم أول مطوّر إلى المشروع في الشهر السابع',
      ruler: 'الشهر', months: Array.from({ length: 12 }, (_, i) => I(String(i + 1))),
      laneA: 'الوكالة', laneASub: 'تبني، ثم ترافق', segA: ['تبني وتوثّق', 'عمل ثنائي', 'مساندة'],
      laneB: 'فريقكم', laneBSub: 'يصل، يتعلم، ينشر', segB: ['يقرأ الكود', 'عمل ثنائي', 'ينشر النسخ'],
      repo: 'مستودع مشترك', repoNodes: ['أُنشئ باسمكم', 'دعوة الفريق'],
      docRow: 'التوثيق', docSub: 'يُكتب على مر الأشهر', docs: [I('README') + ' ومخطط', 'قرارات مكتوبة', 'النشر خطوة بخطوة', 'استرجاع مُجرَّب'],
      barsRow: 'حصة التغييرات', barsSub: ['التي يقوم بها فريقكم،', 'شهراً بشهر'], pct: (v) => I(`${v} %`),
      cards: [
        { n: '01', title: 'التوثيق منذ الشهر الأول', l1: 'التثبيت، التشغيل، النشر، الاسترجاع', l2: 'يُراجَع في كل عرض' },
        { n: '02', title: 'مستودع واحد، باسمكم', l1: 'تعمل فيه الوكالة منذ اليوم الأول', l2: 'ويُدعى فريقكم في الشهر السابع' },
        { n: '03', title: 'شهران من العمل الثنائي', l1: 'كل مهمة تُنجز بشخصين', l2: 'والمطوّر الجديد يمسك لوحة المفاتيح' },
        { n: '04', title: 'نسخة ينشرها فريقكم', l1: 'في الشهر العاشر؛ والوكالة تراجع فقط', l2: 'ثم تبقى للمساندة عند الطلب' },
      ],
      line1: 'ينجح التسليم حين ينشر فريقكم نسخة، ويصلح عطلاً، ويسترجع نسخة احتياطية دون الاتصال بالوكالة.',
      note: 'مثال مركَّب · أشهر وحصص ومراحل خيالية.',
    },
  },
};
