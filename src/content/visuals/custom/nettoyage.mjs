// Bespoke animated figures for the 2027 post "Logiciel société de nettoyage en Algérie" (the cleaning specification area
// by area, the survey behind a quote, an agent absent at 06:00, the supervisor's inspection, the client's monthly report).
//  coverArt():   the cover; the floor plan of one site, its six areas ticked one after another, and three counts.
//  plan():       reader-driven range (data-v, 1 to 30, day of April 2027): the plan of one floor, six areas around a
//                corridor, each task lit on the days it is due; the month as a strip; the counts of the visit.
//  releve():     a building in section, surveyed from the ground up; the totals; the two versions of the quote. Animated.
//  absence():    reader-driven choice (data-choice: present, veille, sans): a dawn time axis from 05:30 to 09:30, the
//                planned and the real visit, the three possible replacements, and what the client sees.
//  inspection(): reader-driven toggles (data-t-<area>): six areas stamped "conforme" or "à reprendre", the redo tasks
//                created, the trend of four inspections, the counts and the signal.
//  rapport():    the client's month: the calendar of 21 visits, four pairs promised / done, and a monthly task followed
//                over six months. Animated.
// Every site, agent, area, task, surface, time, date and count is a constructed example. No amount of money and no
// percentage. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A reader-driven state only switches
// when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on
// it; animated overlays carry opacity 0, so the JPG shows the resting state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, hm, DAYS, day, ZONES, TASKS, isVisit, isDue, countOn, PLAN_DEF, ALL_DAYS, VISITS, weekday,
  FLOORS, SV, byType, AB_T0, AB_T1, AB_FROM, AB_LEN, AB_OPEN, AB_YES, AB_OPT, AB_DEF, abCase, AB_CAND,
  IN_PAST, IN_ON, inState, RP, WIN_MONTHS, WIN_MISS,
} from './nettoyage-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#0B1719';
const DEEP = '#061012';
const EDGE = '#2A464A';
const WALL = '#9FC4C6';
const AQUA = '#6FD6E8';
const MINT = '#8BE8B4';
const GOLD = '#F2B544';
const CORAL = '#FF8B73';
const LILAC = '#C3B2FF';
const FREQ = { v: MINT, w: AQUA, m: GOLD };

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__ntOver (used by a check script only)
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const over = (msg) => { if (globalThis.__ntOver) globalThis.__ntOver.push(msg); };
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49))); if (room(str) > per) over(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 28); return say(c, x, y, str, { size: 28, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 74, t.title, 1040, { size: 44, font: 'serif', fill: C.fg }) + one(c, 80, 124, t.header, 1040, { size: 30, fill: GOLD }) + one(c, 80, 178, t.lead, 1040, { fill: C.fg });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1040, { size: 32, fill: C.fg }) + one(c, 80, y + 46, t.foot, 1040, { size: 29, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const panel = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 6 });
// a tick keeps its shape in both directions
const tick = (c, x, y, col, k = 1, w = 5) => { const X = c.X(x); return `<path d="M ${r1(X - 11 * k)} ${r1(y)} L ${r1(X - 3 * k)} ${r1(y + 9 * k)} L ${r1(X + 12 * k)} ${r1(y - 9 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, k = 1, w = 5) => path(c, [[x - 9 * k, y - 9 * k], [x + 9 * k, y + 9 * k]], col, w) + path(c, [[x + 9 * k, y - 9 * k], [x - 9 * k, y + 9 * k]], col, w);
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:0}50%{opacity:.9}}`;
// the mark of a frequency: a disc (every visit), a square (weekly), a lozenge (monthly); hollow when the task is not due
const mark = (c, x, y, f, on = true, k = 1) => {
  const col = FREQ[f]; const st = on ? { fill: col, stroke: col, sw: 2 } : { fill: 'none', stroke: C.fg35, sw: 2 };
  if (f === 'v') return circle(c, x, y, 8 * k, st);
  if (f === 'w') return rect(c, x - 8 * k, y - 8 * k, 16 * k, 16 * k, st);
  return `<path d="M ${r1(c.X(x))} ${r1(y - 11 * k)} L ${r1(c.X(x + 11 * k))} ${r1(y)} L ${r1(c.X(x))} ${r1(y + 11 * k)} L ${r1(c.X(x - 11 * k))} ${r1(y)} Z" fill="${st.fill}" stroke="${st.stroke}" stroke-width="2"/>`;
};
const hatch = (id, col) => `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="${col}" stroke-width="2.5"/></pattern>`;

// a floor plan: outer wall, corridor, six rooms with a door each; k scales it, (ox, oy) places it
const RM = { acc: [0, 0, 380, 230], bur: [380, 0, 340, 230], reu: [720, 0, 280, 230], san: [0, 306, 300, 254], cui: [300, 306, 360, 254], esc: [660, 306, 340, 254] };
const DOOR = { acc: 300, bur: 640, reu: 920, san: 225, cui: 580, esc: 910 }; // where each door opens on the corridor
function walls(c, ox, oy, k) {
  const X = (x) => ox + x * k; const Y = (y) => oy + y * k; const w = Math.max(3, 7 * k); const d = 46 * k;
  let s = '';
  // outer wall, with the entrance on the corridor side
  s += path(c, [[X(0), Y(236)], [X(0), Y(0)], [X(1000), Y(0)], [X(1000), Y(560)], [X(0), Y(560)], [X(0), Y(300)]], WALL, w);
  s += seg(c, X(380), Y(0), X(380), Y(230), WALL, w) + seg(c, X(720), Y(0), X(720), Y(230), WALL, w) + seg(c, X(300), Y(306), X(300), Y(560), WALL, w) + seg(c, X(660), Y(306), X(660), Y(560), WALL, w);
  [[230, ['acc', 'bur', 'reu'], -1], [306, ['san', 'cui', 'esc'], 1]].forEach(([y, rs, dir]) => {
    let from = 0;
    rs.forEach((r) => {
      const x = DOOR[r];
      s += seg(c, X(from), Y(y), X(x), Y(y), WALL, w); from = x + 46;
      const sw = (dir < 0) !== c.rtl ? 1 : 0;
      s += seg(c, X(x), Y(y), X(x), Y(y) + dir * d, WALL, 2) + `<path d="M ${r1(c.X(X(x)))} ${r1(Y(y) + dir * d)} A ${r1(d)} ${r1(d)} 0 0 ${sw} ${r1(c.X(X(x) + d))} ${r1(Y(y))}" fill="none" stroke="${EDGE}" stroke-width="2" stroke-dasharray="4 5"/>`;
    });
    s += seg(c, X(from), Y(y), X(1000), Y(y), WALL, w);
  });
  return s;
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'nt0'; const H = 670; const T = 12; const keys = [];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += one(c, 80, 92, t.eyebrow, 700, { fill: GOLD }) + end(c, 1120, 92, 'symloop.com', 300, { fill: C.fg55 });
  t.title.forEach((l, i) => { s += one(c, 80, 196 + i * 74, l, 520, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += one(c, 80, 340 + i * 42, l, 530, { size: 30, fill: C.fg70 }); });
  s += seg(c, 80, 478, 560, 478, EDGE, 2);
  t.counts.forEach(([n, l], i) => { const x = 80 + [0, 130, 270][i]; s += say(c, x, 548, n, { size: 60, font: 'serif', fill: [AQUA, MINT, GOLD][i] }) + one(c, x, 594, l, 260, { fill: C.fg70 }); });
  // the plan
  const k = 0.5; const ox = 620; const oy = 180;
  s += rect(c, ox, oy, 500, 280, { fill: PANEL, stroke: 'none' });
  const order = ['acc', 'bur', 'reu', 'esc', 'cui', 'san'];
  order.forEach((z, i) => {
    const [x, y, w, h] = RM[z]; const a = 6 + i * 12; const n = `${P}-z${i}`;
    keys.push(`@keyframes ${n}{0%,${a}%{opacity:.12}${a + 5}%,92%{opacity:1}98%,100%{opacity:.12}}`);
    s += mv(P, `${n} ${T}s ease-out infinite`, rect(c, ox + x * k + 6, oy + y * k + 6, w * k - 12, h * k - 12, { fill: tint(MINT, 0.18), stroke: 'none', r: 2 }) + tick(c, ox + (x + w / 2) * k, oy + (y + h * 0.72) * k, MINT, 1.1, 5), '');
    s += mid(c, ox + (x + w / 2) * k, oy + (y + h * 0.36) * k + 6, t.zones[z], w * k + (z === 'reu' ? 26 : 0), { fill: C.fg, weight: 500 });
  });
  s += walls(c, ox, oy, k);
  const way = [[ox, oy + 134], [ox + 500, oy + 134]];
  keys.push(`@keyframes ${P}-w{to{stroke-dashoffset:-52}}`);
  s += `<g class="${P}-mv" style="animation:${P}-w 2.4s linear infinite;stroke-dashoffset:0">${`<line x1="${r1(c.X(way[0][0] + 14))}" y1="${way[0][1]}" x2="${r1(c.X(way[1][0] - 14))}" y2="${way[1][1]}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-dasharray="12 14"/>`}</g>`;
  // the inspection's ticks under the plan
  ZONES.forEach((z, i) => { const x = ox + i * 88; s += rect(c, x, 510, 60, 60, { fill: DEEP, stroke: i === 3 ? CORAL : MINT, sw: 3, r: 4 }) + (i === 3 ? `<path d="M ${r1(c.X(x + 30) + 12)} 530 A 16 16 0 1 0 ${r1(c.X(x + 30) + 16)} 546" fill="none" stroke="${CORAL}" stroke-width="5" stroke-linecap="round"/>` : tick(c, x + 30, 541, MINT, 1.1, 5)); });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the floor plan and the day of the month ────────────────────────────
export function plan(t, rtl, v0 = PLAN_DEF) {
  const c = ctx(rtl); const P = 'ntp'; const H = 1350; const css = [base(P)];
  const group = (cls, ds, inner, extra = '') => { css.push(`${ds.map((v) => `div[data-v="${v}"]>svg .${P}-${cls}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${cls}"${extra} opacity="${ds.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const ox = 100; const oy = 216;
  let s = top(c, t, H) + `<defs>${hatch(`${P}-h`, 'rgba(255,255,255,0.22)')}</defs>`;
  s += rect(c, ox, oy, 1000, 560, { fill: PANEL, stroke: 'none' });
  // steps drawn in the staircase
  for (let i = 0; i < 11; i += 1) s += seg(c, ox + 690 + i * 28, oy + 490, ox + 690 + i * 28, oy + 540, EDGE, 3);
  s += path(c, [[ox + 690, oy + 515], [ox + 970, oy + 515]], EDGE, 2);
  // weekly and monthly tasks light the frame of their room
  TASKS.forEach((k, i) => {
    if (k[2] === 'v') return;
    const [x, y, w, h] = RM[k[0]]; const ds = ALL_DAYS.filter((d) => isDue(k, d)); const col = FREQ[k[2]];
    s += group(`r${i}`, ds, rect(c, ox + x + 9, oy + y + 9, w - 18, h - 18, { fill: tint(col, 0.1), stroke: 'none', r: 3 }) + mv(P, `${P}-beat 2s ease-in-out infinite`, rect(c, ox + x + 9, oy + y + 9, w - 18, h - 18, { fill: 'none', stroke: col, sw: 4, r: 3 })));
  });
  // the agent's way along the corridor, on the days with a visit
  css.push(`@keyframes ${P}-w{to{stroke-dashoffset:-52}}`);
  s += group('way', VISITS, `<g class="${P}-mv" style="animation:${P}-w 2s linear infinite;stroke-dashoffset:0"><line x1="${r1(c.X(ox + 18))}" y1="${oy + 268}" x2="${r1(c.X(ox + 982))}" y2="${oy + 268}" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 14"/></g>`);
  s += walls(c, ox, oy, 1);
  ZONES.forEach((z) => {
    const [x, y, w] = RM[z]; const X = ox + x + 24; const Y = oy + y + 44;
    s += one(c, X, Y, t.zones[z], w - 40, { size: 32, fill: C.fg, weight: 500 });
    TASKS.map((k, i) => [k, i]).filter(([k]) => k[0] === z).forEach(([k, i], j) => {
      const ty = Y + 44 + j * 40; const ds = ALL_DAYS.filter((d) => isDue(k, d)); const off = ALL_DAYS.filter((d) => !isDue(k, d));
      s += group(`o${i}`, off, mark(c, X + 10, ty - 9, k[2], false) + one(c, X + 34, ty, t.task(k), w - 62, { fill: C.fg35 }), ` data-task="${k[0]}-${k[1]}" data-state="off"`);
      s += group(`d${i}`, ds, mark(c, X + 10, ty - 9, k[2], true) + one(c, X + 34, ty, t.task(k), w - 62, { fill: FREQ[k[2]], weight: 500 }), ` data-task="${k[0]}-${k[1]}" data-state="due"`);
    });
  });
  // legend
  const LX = [100, 370, 640, 900];
  t.legend.forEach((l, i) => { s += (i < 3 ? mark(c, LX[i] + 10, 813, 'vwm'[i], true) : rect(c, LX[3], 801, 24, 24, { fill: `url(#${P}-h)`, stroke: EDGE, sw: 2 })) + one(c, LX[i] + 36, 823, l, 214, { fill: C.fg70 }); });
  // the month as a strip
  const W1 = 1000 / DAYS;
  s += one(c, 100, 880, t.month, 1000, { fill: C.fg, weight: 500 });
  ALL_DAYS.forEach((d) => {
    const x = ox + (d - 1) * W1; const vis = isVisit(day(d)); const k = countOn(d);
    s += rect(c, x + 2, 900, W1 - 4, 58, { fill: vis ? DEEP : `url(#${P}-h)`, stroke: EDGE, sw: 1.5, r: 2 });
    if (k.w) s += mark(c, x + W1 / 2, 917, 'w', true, 0.7);
    if (k.m) s += mark(c, x + W1 / 2, 940, 'm', true, 0.8);
    s += group(`c${d}`, [d], rect(c, x - 1, 895, W1 + 2, 68, { fill: tint(C.fg, 0.14), stroke: C.fg, sw: 3, r: 3 }));
  });
  [1, 5, 10, 15, 20, 25, 30].forEach((d) => { s += mid(c, ox + (d - 0.5) * W1, 996, fig(c, d), 60, { fill: C.fg55 }); });
  // the counts of the chosen day
  s += panel(c, 80, 1020, 1040, 198);
  const CXS = [210, 470, 730, 990];
  [1, 2, 3].forEach((k) => { s += seg(c, 80 + k * 260, 1090, 80 + k * 260, 1204, EDGE, 2); });
  t.counts.forEach((l, k) => { s += mid(c, CXS[k], 1202, l, 236, { fill: k === 3 ? C.fg : C.fg55 }); });
  ALL_DAYS.forEach((d) => {
    const k = countOn(d); const note = t.note(d);
    let g = one(c, 104, 1062, t.dayTitle(d), 530, { size: 30, fill: isVisit(day(d)) ? C.fg : C.fg55, weight: 500 });
    if (note) g += end(c, 1096, 1062, note, 470, { fill: GOLD, weight: 500 });
    [k.v, k.w, k.m, k.all].forEach((n, i) => { g += say(c, CXS[i], 1158, fig(c, n), { size: 64, font: 'serif', fill: n ? [MINT, AQUA, GOLD, C.fg][i] : C.fg35, anchor: 'middle' }); });
    s += group(`n${d}`, [d], g, ` data-day="${d}" data-v="${k.v}" data-w="${k.w}" data-m="${k.m}" data-all="${k.all}"`);
  });
  return s + foot(c, t, 1274) + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the survey of a building, and its quote ────────────────────────────
export function releve(t, rtl) {
  const c = ctx(rtl); const P = 'ntr'; const H = 1240; const T = 10; const keys = [];
  let s = top(c, t, H);
  s += panel(c, 80, 206, 580, 680) + one(c, 104, 250, t.build, 500, { size: 30, fill: C.fg, weight: 500 });
  const G = 852; const FH = 132; const X0 = 110; const FC = { car: AQUA, moq: LILAC, par: GOLD };
  FLOORS.forEach(([id, m2, ty, z, w], i) => {
    const y = G - (i + 1) * FH; const wd = i === 3 ? 440 : 520; const miss = i === 3; const col = FC[ty];
    s += rect(c, X0, y, wd, FH, { fill: DEEP, stroke: miss ? CORAL : WALL, sw: 4, dash: miss ? '12 8' : '' });
    const gap = (wd - 40) / 10;
    for (let k = 0; k < w; k += 1) s += rect(c, X0 + 20 + k * gap + 4, y + 13, gap - 14, 26, { fill: tint(AQUA, 0.3), stroke: AQUA, sw: 1.5, r: 1 });
    s += rect(c, X0 + 3, y + FH - 11, wd - 6, 8, { fill: col, stroke: 'none' });
    s += one(c, X0 + 20, y + 76, t.levels[id], 270, { size: 30, fill: miss ? CORAL : C.fg, weight: 500 }) + end(c, X0 + wd - 20, y + 76, `${fig(c, m2)} ${t.totals[0][1]}`, 150, { size: 30, fill: C.fg, weight: 500 });
    s += one(c, X0 + 20, y + 110, t.meta(z, w), wd - 40, { fill: C.fg70 });
    const a = 8 + i * 16; const n = `${P}-f${i}`;
    keys.push(`@keyframes ${n}{0%,${a}%{opacity:0}${a + 4}%{opacity:1}${a + 16}%,100%{opacity:0}}`);
    s += mv(P, `${n} ${T}s ease-in-out infinite`, rect(c, X0 - 6, y + 2, wd + 12, FH - 4, { fill: tint(MINT, 0.12), stroke: MINT, sw: 4 }));
  });
  s += seg(c, 92, G + 4, 648, G + 4, WALL, 6);
  s += one(c, X0, G - 4 * FH - 18, t.missed, 440, { fill: CORAL, weight: 500 });
  // the survey
  s += panel(c, 684, 206, 436, 680) + one(c, 708, 250, t.phone, 396, { size: 30, fill: C.fg, weight: 500 });
  t.totals.forEach(([n, l], i) => { const y = 334 + i * 96; s += say(c, 708, y, n, { size: 66, font: 'serif', fill: [MINT, C.fg, C.fg][i] }) + one(c, 850, y - 4, l, 250, { size: 30, fill: C.fg70 }) + seg(c, 708, y + 26, 1096, y + 26, EDGE, 1.5); });
  s += one(c, 708, 606, t.byFloor, 396, { fill: C.fg55 });
  ['car', 'moq', 'par'].forEach((k, i) => {
    const y = 652 + i * 80; const w = byType(k) * 1.2;
    s += one(c, 708, y, t.types[k], 220, { fill: C.fg }) + end(c, 1096, y, fig(c, byType(k)), 100, { fill: FC[k], weight: 500 }) + rect(c, 708, y + 14, 384, 18, { fill: DEEP, stroke: EDGE, sw: 1.5 }) + rect(c, 708, y + 14, w, 18, { fill: FC[k], stroke: 'none' });
  });
  // the versions of the quote
  s += panel(c, 80, 910, 1040, 196) + one(c, 104, 954, t.quote, 900, { size: 30, fill: C.fg, weight: 500 });
  t.v.forEach(([v, l, st], i) => {
    const y = 1012 + i * 62; const col = i ? MINT : C.fg55;
    s += rect(c, 104, y - 34, 70, 46, { fill: tint(i ? MINT : CORAL, 0.12), stroke: i ? MINT : C.fg35, sw: 2, r: 4 }) + mid(c, 139, y - 1, v, 60, { fill: col, weight: 500 }) + one(c, 196, y, l, 620, { fill: i ? C.fg : C.fg55 }) + end(c, 1096, y, st, 260, { fill: col, weight: 500 });
  });
  keys.push(`@keyframes ${P}-ok{0%,70%{opacity:0}78%,94%{opacity:1}100%{opacity:0}}`);
  s += mv(P, `${P}-ok ${T}s ease-in-out infinite`, rect(c, 92, 1032, 1016, 60, { fill: 'none', stroke: MINT, sw: 3, r: 4 }));
  return s + foot(c, t, 1162) + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 3. an agent absent at 06:00 ───────────────────────────────────────────
export function absence(t, rtl, v0 = AB_DEF) {
  const c = ctx(rtl); const P = 'nta'; const H = 1310; const css = [base(P)];
  const when = (vs, inner, extra = '') => { const cls = `${P}-${vs.join('')}`; css.push(`${vs.map((v) => `div[data-choice="${v}"]>svg .${cls}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${cls}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const X0 = 112; const K = 976 / (AB_T1 - AB_T0); const X = (m) => X0 + (m - AB_T0) * K;
  let s = top(c, t, H);
  s += `<defs><linearGradient id="${P}-sky" x1="${rtl ? 1 : 0}" y1="0" x2="${rtl ? 0 : 1}" y2="0"><stop offset="0" stop-color="#0A1430"/><stop offset="0.45" stop-color="#3A3358"/><stop offset="0.8" stop-color="#8A5A55"/><stop offset="1" stop-color="#C98A4B"/></linearGradient></defs>`;
  s += rect(c, 80, 206, 1040, 444, { fill: PANEL, stroke: EDGE, sw: 2, r: 6 });
  // the dawn, with the sun as the "now" marker
  s += `<rect x="${r1(c.RX(X0, 976))}" y="548" width="976" height="40" fill="url(#${P}-sky)"/>`;
  [360, 420, 480, 540].forEach((m) => { s += seg(c, X(m), 276, X(m), 548, m === AB_OPEN ? GOLD : EDGE, m === AB_OPEN ? 4 : 1.5, m === AB_OPEN ? '' : ' stroke-dasharray="4 7"') + mid(c, X(m), 626, fig(c, hm(m)), 110, { fill: m === AB_OPEN ? GOLD : C.fg70 }); });
  s += mid(c, X(AB_OPEN), 262, t.open, 200, { fill: GOLD, weight: 500 });
  const go = r1(976 - 40); css.push(`@keyframes ${P}-sun{0%{opacity:0;transform:translateX(0)}6%{opacity:1}90%{opacity:1;transform:translateX(${rtl ? '-' : ''}${go}px)}97%,100%{opacity:0;transform:translateX(${rtl ? '-' : ''}${go}px)}}`);
  s += mv(P, `${P}-sun 9s linear infinite`, circle(c, X0 + 20, 568, 17, { fill: '#FFE3A3', stroke: GOLD, sw: 3 }));
  // the planned visit
  s += rect(c, X(AB_FROM), 312, AB_LEN * K, 62, { fill: 'none', stroke: C.fg70, sw: 3, r: 4, dash: '10 7' }) + mid(c, X(AB_FROM + AB_LEN / 2), 353, t.planned, 440, { fill: C.fg });
  AB_OPT.forEach((v) => {
    const k = abCase(v); const w = AB_LEN * K;
    let g = one(c, 104, 252, t.state[v], 720, { size: 30, fill: v === 'sans' ? CORAL : v === 'veille' ? GOLD : MINT, weight: 500 });
    g += rect(c, X(k.start), 392, w, 62, { fill: tint(MINT, 0.22), stroke: MINT, sw: 3, r: 4 }) + mid(c, X(k.start) + w / 2, 433, t.done(k.who), 440, { fill: MINT, weight: 500 });
    if (v === 'sans') {
      g += seg(c, X(k.alert), 296, X(k.alert), 548, CORAL, 4) + rect(c, X(k.alert) + 14, 476, 436, 52, { fill: DEEP, stroke: CORAL, sw: 2.5, r: 4 }) + one(c, X(k.alert) + 30, 511, t.alert, 430, { fill: CORAL, weight: 500 });
      g += mv(P, `${P}-beat 1.4s ease-in-out infinite`, circle(c, X(k.alert), 296, 14, { fill: CORAL }));
      g += path(c, [[X(AB_YES), 423], [X(k.start) - 6, 423]], GOLD, 5, ' stroke-dasharray="3 11"');
    } else g += one(c, X(AB_FROM) + 14, 511, v === 'present' ? t.noAlert : t.early, 700, { fill: C.fg70 });
    s += when([v], g, ` data-option="${v}" data-from="${hm(k.start)}" data-to="${hm(k.end)}"`);
  });
  // the possible replacements
  s += when(['present'], one(c, 80, 700, t.candTitle.present, 1040, { size: 30, fill: C.fg55, weight: 500 })) + when(['veille', 'sans'], one(c, 80, 700, t.candTitle.other, 1040, { size: 30, fill: C.fg, weight: 500 }));
  t.cand.forEach((p, i) => {
    const x = 80 + i * 352; const pick = i === 0;
    const card = (on) => {
      const col = !on ? EDGE : pick ? MINT : EDGE;
      let g = rect(c, x, 722, 336, 258, { fill: PANEL, stroke: col, sw: on && pick ? 4 : 2, r: 6 }) + circle(c, x + 40, 764, 14, { stroke: on ? C.fg : C.fg35, sw: 3 }) + `<path d="M ${r1(c.X(x + 20))} 800 A 20 20 0 0 ${rtl ? 0 : 1} ${r1(c.X(x + 60))} 800" fill="none" stroke="${on ? C.fg : C.fg35}" stroke-width="3"/>`;
      g += one(c, x + 78, 788, p.name, 230, { size: 30, fill: on ? C.fg : C.fg35, weight: 500 });
      p.rows.forEach(([ok, l], j) => { const y = 842 + j * 38; g += (ok ? tick : cross)(c, x + 34, y - 9, on ? (ok ? MINT : CORAL) : C.fg35, 0.8, 4) + one(c, x + 60, y, l, 266, { fill: on ? C.fg70 : C.fg35 }); });
      if (on) g += one(c, x + 60, 958, pick ? t.pick : t.other, 266, { fill: pick ? MINT : C.fg55, weight: 500 });
      return g;
    };
    s += when(['present'], card(false)) + when(['veille', 'sans'], card(true) + (pick ? mv(P, `${P}-beat 2.2s ease-in-out infinite`, rect(c, x - 6, 716, 348, 270, { fill: 'none', stroke: MINT, sw: 3, r: 8 })) : ''));
  });
  // the client's screen
  s += rect(c, 80, 996, 1040, 178, { fill: DEEP, stroke: AQUA, sw: 2.5, r: 22 }) + rect(c, 80, 996, 1040, 54, { fill: tint(AQUA, 0.14), stroke: 'none', r: 22 }) + one(c, 112, 1034, t.clientTitle, 900, { fill: AQUA, weight: 500 });
  AB_OPT.forEach((v) => { s += when([v], t.client[v].map((l, i) => one(c, 112, 1094 + i * 48, l, 976, { fill: i ? MINT : C.fg, weight: i ? 500 : 300 })).join('')); });
  return s + foot(c, t, 1234) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. the supervisor's inspection ────────────────────────────────────────
export function inspection(t, rtl, on0 = IN_ON) {
  const c = ctx(rtl); const P = 'nti'; const H = 1380; const css = [base(P)]; const N = ZONES.length;
  const ON = (k, inner, extra = '') => { css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-on-${k}"${extra} opacity="${on0.includes(k) ? 1 : 0}">${inner}</g>`; };
  const OFF = (k, inner) => { css.push(`div:not([data-t-${k}])>svg .${P}-off-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-off-${k}" opacity="${on0.includes(k) ? 0 : 1}">${inner}</g>`; };
  // one class per number of areas to redo, over the 64 combinations
  const by = Array.from({ length: N + 1 }, () => []);
  for (let m = 0; m < 1 << N; m += 1) { const on = ZONES.filter((_, i) => m & (1 << i)); by[on.length].push(`div${ZONES.map((k) => (on.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg .${P}-n${on.length}`); }
  by.forEach((l) => css.push(`${l.join(',')}{opacity:1}`));
  const num = (n, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-n${n}"${extra} opacity="${n === on0.length ? 1 : 0}">${inner}</g>`;
  // a rubber stamp, slightly turned
  const stamp = (x, y, str, col, deg) => `<g transform="rotate(${rtl ? -deg : deg} ${r1(c.X(x))} ${y})">${rect(c, x - 126, y - 30, 252, 60, { fill: tint(col, 0.1), stroke: col, sw: 4, r: 6 })}${rect(c, x - 118, y - 22, 236, 44, { fill: 'none', stroke: col, sw: 1.5, r: 3 })}${mid(c, x, y + 10, str, 232, { size: 30, fill: col, weight: 700 })}</g>`;
  let s = top(c, t, H);
  ZONES.forEach((z, i) => {
    const x = 80 + (i % 2) * 356; const y = 206 + Math.floor(i / 2) * 176; const deg = [-5, 4, -3, -6, 5, -4][i];
    s += panel(c, x, y, 340, 160) + one(c, x + 24, y + 46, t.zones[z], 300, { size: 32, fill: C.fg, weight: 500 });
    s += OFF(z, stamp(x + 170, y + 106, t.ok, MINT, deg)) + ON(z, rect(c, x, y, 340, 160, { fill: 'none', stroke: CORAL, sw: 4, r: 6 }) + stamp(x + 170, y + 106, t.redo, CORAL, deg), ` data-area="${z}"`);
  });
  // the redo tasks
  s += rect(c, 800, 206, 320, 512, { fill: DEEP, stroke: EDGE, sw: 2, r: 6 }) + one(c, 820, 250, t.taskTitle, 290, { size: 30, fill: C.fg, weight: 500 }) + one(c, 820, 290, t.taskSub, 290, { fill: C.fg55 }) + seg(c, 820, 310, 1100, 310, EDGE, 2);
  ZONES.forEach((z, i) => {
    const y = 358 + i * 62;
    s += OFF(z, seg(c, 872, y - 9, 1090, y - 9, EDGE, 2, ' stroke-dasharray="3 9"') + rect(c, 822, y - 26, 32, 32, { fill: 'none', stroke: EDGE, sw: 2, r: 3 }));
    s += ON(z, rect(c, 822, y - 26, 32, 32, { fill: tint(CORAL, 0.2), stroke: CORAL, sw: 3, r: 3 }) + one(c, 872, y, t.zones[z], 236, { fill: CORAL, weight: 500 }) + mv(P, `${P}-beat 1.8s ease-in-out infinite`, rect(c, 814, y - 34, 292, 48, { fill: 'none', stroke: CORAL, sw: 2, r: 4 })));
  });
  // the trend: four inspections, one brick per area
  s += panel(c, 80, 742, 1040, 280) + one(c, 104, 786, t.trend, 960, { size: 30, fill: C.fg, weight: 500 });
  const col = (i, ok, inner = '') => {
    const x = 116 + i * 250; let g = '';
    for (let k = 0; k < N; k += 1) g += rect(c, x + k * 34, 820, 28, 64, { fill: k < ok ? MINT : 'none', stroke: k < ok ? MINT : CORAL, sw: 2.5, r: 3 });
    return g + mid(c, x + 99, 938, c.rtl ? iso(`${ok} / ${N}`) : `${ok} / ${N}`, 200, { size: 40, font: 'serif', fill: ok < 5 ? CORAL : MINT }) + inner;
  };
  IN_PAST.forEach((ok, i) => { s += col(i, ok); });
  t.dates.forEach((d, i) => { s += mid(c, 215 + i * 250, 990, d, 200, { fill: i === 3 ? C.fg : C.fg55, weight: i === 3 ? 500 : 300 }); });
  for (let n = 0; n <= N; n += 1) {
    const k = inState(n);
    s += num(n, col(3, k.ok));
  }
  s += rect(c, 850, 804, 230, 204, { fill: 'none', stroke: GOLD, sw: 2, r: 4, dash: '6 6' });
  // the counts and the signal
  s += panel(c, 80, 1046, 1040, 216);
  const CXS = [253, 600, 947];
  [427, 773].forEach((x) => { s += seg(c, x, 1064, x, 1180, EDGE, 2); });
  t.counts.forEach((l, i) => { s += mid(c, CXS[i], 1174, l, 320, { fill: C.fg55 }); });
  for (let n = 0; n <= N; n += 1) {
    const k = inState(n);
    s += num(n, [k.ok, k.redo, k.redo].map((v, i) => say(c, CXS[i], 1126, fig(c, v), { size: 66, font: 'serif', fill: [MINT, v ? CORAL : C.fg35, v ? CORAL : C.fg35][i], anchor: 'middle' })).join('') + circle(c, 114, 1224, 9, { fill: k.signal ? CORAL : MINT }) + one(c, 136, 1234, k.signal ? t.signal : t.calm, 960, { fill: k.signal ? CORAL : MINT, weight: 500 }), ` data-ok="${k.ok}" data-redo="${k.redo}" data-signal="${k.signal}"`);
  }
  return s + foot(c, t, 1318) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. the client's month ─────────────────────────────────────────────────
export function rapport(t, rtl) {
  const c = ctx(rtl); const P = 'ntm'; const H = 1330; const T = 12; const keys = [];
  let s = top(c, t, H) + `<defs>${hatch(`${P}-h`, 'rgba(255,255,255,0.18)')}</defs>`;
  // the calendar, weeks starting on Sunday
  s += panel(c, 80, 206, 560, 686) + one(c, 104, 252, t.calTitle, 500, { size: 30, fill: C.fg, weight: 500 });
  const CW = 74; const X0 = 101; const Y0 = 316; const CH = 74;
  t.wd.forEach((l, i) => { s += mid(c, X0 + i * CW + CW / 2, 300, l, CW + 4, { fill: i > 4 ? C.fg35 : C.fg55 }); });
  const lead = weekday(day(1)); let order = 0;
  ALL_DAYS.forEach((d) => {
    const at = lead + d - 1; const x = X0 + (at % 7) * CW; const y = Y0 + Math.floor(at / 7) * CH; const vis = isVisit(day(d));
    const rep = RP.replaced.includes(d); const lock = d === RP.locked; const ins = RP.inspections.includes(d); const col = rep ? GOLD : lock ? CORAL : MINT;
    s += rect(c, x + 3, y + 3, CW - 6, CH - 6, { fill: vis ? tint(col, rep || lock ? 0.26 : 0.14) : `url(#${P}-h)`, stroke: vis ? col : EDGE, sw: vis ? 2 : 1, r: 4 }) + mid(c, x + CW / 2, y + 34, fig(c, d), CW, { fill: vis ? C.fg : C.fg35, weight: vis ? 500 : 300 });
    if (!vis) return;
    s += ins ? rect(c, x + CW / 2 - 16, y + 46, 32, 14, { fill: AQUA, stroke: 'none', r: 7 }) : tick(c, x + CW / 2, y + 53, col, 0.7, 4);
    const a = r1(4 + order * 4); order += 1;
    keys.push(`@keyframes ${P}-c${d}{0%,${a}%{opacity:0}${r1(Number(a) + 1)}%{opacity:1}${r1(Number(a) + 8)}%,100%{opacity:0}}`);
    s += mv(P, `${P}-c${d} ${T}s linear infinite`, rect(c, x + 1, y + 1, CW - 2, CH - 2, { fill: 'none', stroke: C.fg, sw: 4, r: 5 }));
  });
  t.legend.forEach((l, i) => {
    const y = 734 + i * 40; const col = [MINT, GOLD, CORAL, AQUA][i];
    s += (i < 3 ? rect(c, 106, y - 23, 28, 28, { fill: tint(col, 0.26), stroke: col, sw: 2, r: 4 }) : rect(c, 104, y - 16, 32, 14, { fill: col, stroke: 'none', r: 7 })) + one(c, 150, y, l, 480, { fill: C.fg70 });
  });
  // promised and done, four pairs
  const good = [RP.visits - RP.replaced.length, RP.tasks - RP.late, RP.zones - RP.redo, RP.closed]; const all = [RP.visits, RP.tasks, RP.zones, RP.anomalies]; const rest = [GOLD, GOLD, CORAL, C.fg35];
  t.rows.forEach(([l, n, sub], i) => {
    const y = 206 + i * 174; const bw = 412; const w = (bw * good[i]) / all[i];
    s += panel(c, 660, y, 460, 164) + end(c, 1096, y + 62, n, 140, { size: 56, font: 'serif', fill: [MINT, AQUA, C.fg, GOLD][i] }) + one(c, 684, y + 56, l, 290, { size: 30, fill: C.fg, weight: 500 }) + one(c, 684, y + 102, sub, 424, { fill: C.fg70 });
    s += rect(c, 684, y + 124, bw, 18, { fill: rest[i], stroke: 'none', r: 2 }) + rect(c, 684, y + 124, w - 3, 18, { fill: MINT, stroke: 'none', r: 2 });
  });
  // a monthly task over six months
  s += panel(c, 80, 916, 1040, 282) + one(c, 104, 962, t.winTitle, 1000, { size: 30, fill: C.fg, weight: 500 });
  WIN_MONTHS.forEach((_, i) => {
    const x = 104 + i * 167; const miss = i === WIN_MISS; const col = miss ? CORAL : MINT;
    s += rect(c, x, 984, 157, 142, { fill: tint(col, 0.1), stroke: col, sw: miss ? 3 : 2, r: 4, dash: miss ? '9 6' : '' }) + mid(c, x + 78, 1022, t.months[i], 150, { fill: C.fg70 }) + mid(c, x + 78, 1062, t.dates[i], 150, { fill: miss ? CORAL : C.fg, weight: 500 }) + mid(c, x + 78, 1106, miss ? t.caught : t.done, 150, { fill: miss ? GOLD : MINT, weight: 500 });
    if (miss) s += seg(c, x + 40, 1052, x + 116, 1052, CORAL, 3) + mv(P, `${P}-gap 2s ease-in-out infinite`, rect(c, x - 4, 980, 165, 150, { fill: 'none', stroke: GOLD, sw: 4, r: 6 }));
  });
  keys.push(`@keyframes ${P}-gap{0%,100%{opacity:0}50%{opacity:.9}}`);
  s += one(c, 104, 1172, t.winNote, 1000, { fill: GOLD });
  return s + foot(c, t, 1254) + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function planControls(locale) {
  const w = words(locale).plan;
  return { type: 'range', label: w.label, min: 1, max: DAYS, step: 1, default: PLAN_DEF, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function absenceControls(locale) {
  const w = words(locale).absence;
  return { type: 'choice', label: w.label, default: AB_DEF, options: AB_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function inspectionControls(locale) {
  const w = words(locale).inspection;
  return { type: 'toggles', label: w.label, options: ZONES.map((value, i) => ({ value, label: w.options[i], on: IN_ON.includes(value) })), readout: (st) => w.say(st) };
}
export { AB_CAND, SV };
