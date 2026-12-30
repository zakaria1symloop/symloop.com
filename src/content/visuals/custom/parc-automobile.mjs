// Bespoke animated figures for the 2027 post "Logiciel de gestion de parc automobile en Algérie" (the administration
// of a company's vehicles: the dated items of each vehicle, the bookings of shared pool vehicles, the handover on a
// phone, the maintenance plan and the workshop visit with its downtime, and the real use of each vehicle).
//  coverArt():    the cover; a car park seen from above fills slot by slot (in service, booked, at the workshop), and
//                 a short list of dated items to watch appears line by line.
//  echeances():   reader-driven range (data-v, 0 to 120 days in steps of 10): twelve dated items of six vehicles, each
//                 on its own line with its date on a day axis; a gold line (the day viewed) and a gold band (the 30
//                 days after it) slide across the list, and each item turns valid, within 30 days or date passed.
//  reservation(): reader-driven choice (data-choice: libre, double, atelier): a vertical agenda of one Tuesday for two
//                 pool vehicles, the request in its own column, the phone screen with the lock's answer.
//  remise():      reader-driven toggles (data-t-<item>): the handover of one vehicle (odometer, gauge, four photos
//                 around a top view of the car, a damage mark, the signature) and the checklist that says whether the
//                 vehicle can leave (one class per combination, 32 of them, for the count).
//  atelier():     the maintenance plan by kilometre and by date (whichever first), the workshop visit through four
//                 states with a car moving along the track, the downtime counted in days, and the month in day squares.
//                 Animated.
//  usage():       ten vehicles over 22 working days, one square per day (used, at the workshop, not used), filled
//                 column by column behind a sweeping cursor; the days used out of the days available, and the three
//                 vehicles under the threshold outlined. Animated.
// Every registration, name, date, count, kilometre and hour is a constructed example. No amount of money and no
// percentage. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A state only switches when the
// SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it,
// and the animated groups show their final state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, DV, D_MIN, D_MAX, D_STEP, D_DEF, WINDOW, VEH, DOCS, statusOf, countsAt, R_OPT, R_DEF, BASE, REQ, CONF, hh, H_KEYS, H_ON, PLAN, VISIT_DAYS, DOWN, MONTH, DAYS, USE, IDLE_UNDER, dayPlan } from './parc-automobile-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#0F141A';
const DEEP = '#05070B';
const EDGE = '#36414E';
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
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' || o.font === 'serif' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, p, fill, stroke = 'none', w = 2) => `<path d="${pts(c, p)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed, or more characters than a slot holds, is reported to globalThis.__pkOver
// (used by a check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__pkOver) globalThis.__pkOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const check = (str, chars) => { if (room(str) > chars && globalThis.__pkOver) globalThis.__pkOver.push(`>${chars} chars | ${str}`); };
const mid = (c, x, y, str, chars, o = {}) => { check(str, chars); return say(c, x, y, str, { size: 28, anchor: 'middle', ...o }); };
const one = (c, x, y, str, chars, o = {}) => { check(str, chars); return say(c, x, y, str, { size: 28, ...o }); };
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mv = (P, anim, inner, extra = '', attrs = '') => `<g class="${P}-mv" style="${extra}animation:${anim}"${attrs}>${inner}</g>`;
const panel = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });

// ── pictograms of this post ───────────────────────────────────────────────
// a car seen from above, centred on (x, y); `len` along the car, `wid` across; horizontal cars face the reading
// direction (mirrored for Arabic), vertical cars face up
const carTop = (c, x, y, len, wid, col, fill, horiz = false) => {
  const P = (u, v) => (horiz ? [x + u, y + v] : [x + v, y - u]);
  const L = len / 2; const Wd = wid / 2;
  const body = horiz ? rect(c, x - L, y - Wd, len, wid, { fill, stroke: col, sw: 3, r: wid * 0.32 }) : rect(c, x - Wd, y - L, wid, len, { fill, stroke: col, sw: 3, r: wid * 0.32 });
  const wheel = (u, v) => { const [a, b] = P(u, v); return horiz ? rect(c, a - len * 0.09, b - 3, len * 0.18, 6, { fill: col, stroke: 'none', r: 3 }) : rect(c, a - 3, b - len * 0.09, 6, len * 0.18, { fill: col, stroke: 'none', r: 3 }); };
  const wheels = [[L * 0.58, -Wd - 2], [L * 0.58, Wd + 2], [-L * 0.58, -Wd - 2], [-L * 0.58, Wd + 2]].map(([u, v]) => wheel(u, v)).join('');
  const front = shape(c, [P(L * 0.42, -Wd * 0.72), P(L * 0.42, Wd * 0.72), P(L * 0.16, Wd * 0.6), P(L * 0.16, -Wd * 0.6)], tint(col, 0.45));
  const rear = shape(c, [P(-L * 0.5, -Wd * 0.62), P(-L * 0.5, Wd * 0.62), P(-L * 0.34, Wd * 0.55), P(-L * 0.34, -Wd * 0.55)], tint(col, 0.3));
  const roof = (() => { const [a, b] = P(L * 0.16, -Wd * 0.6); const [e, f] = P(-L * 0.34, Wd * 0.55); return path(c, [[a, b], [e, b], [e, f], [a, f], [a, b]], tint(col, 0.5), 1.5); })();
  return wheels + body + front + rear + roof;
};
// a padlock, closed, centred on (x, y)
const padlock = (c, x, y, col, k = 1) => `<path d="M ${r1(c.X(x - 15 * k))} ${r1(y - 6 * k)} L ${r1(c.X(x - 15 * k))} ${r1(y - 20 * k)} A ${r1(15 * k)} ${r1(15 * k)} 0 0 ${c.rtl ? 0 : 1} ${r1(c.X(x + 15 * k))} ${r1(y - 20 * k)} L ${r1(c.X(x + 15 * k))} ${r1(y - 6 * k)}" fill="none" stroke="${col}" stroke-width="${r1(5 * k)}" stroke-linecap="round"/>`
  + rect(c, x - 24 * k, y - 8 * k, 48 * k, 38 * k, { fill: col, stroke: 'none', r: 6 * k }) + circle(c, x, y + 8 * k, 5 * k, { fill: DEEP }) + seg(c, x, y + 10 * k, x, y + 20 * k, DEEP, 4 * k);
// a camera, centred on (x, y)
const camera = (c, x, y, col) => rect(c, x - 16, y - 10, 32, 22, { fill: 'none', stroke: col, sw: 2.5, r: 4 }) + rect(c, x - 7, y - 15, 14, 6, { fill: col, stroke: 'none', r: 2 }) + `<circle cx="${r1(c.X(x))}" cy="${r1(y + 1)}" r="6" fill="none" stroke="${col}" stroke-width="2.5"/>`;
// a diamond marker on a date line
const diamond = (c, x, y, r, fill, stroke = 'none') => shape(c, [[x, y - r], [x + r, y], [x, y + r], [x - r, y]], fill, stroke, 2);
// a wrench, centred on (x, y)
const wrench = (c, x, y, col) => seg(c, x - 12, y + 12, x + 5, y - 5, col, 6) + `<circle cx="${r1(c.X(x + 9))}" cy="${r1(y - 9)}" r="9" fill="none" stroke="${col}" stroke-width="4"/>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pk0'; const H = 670; const T = 10;
  const keys = [`@keyframes ${P}-pulse{0%,100%{opacity:1}50%{opacity:.45}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the car park, seen from above: in service, booked, at the workshop, one empty slot
  s += panel(c, 80, 392, 560, 250) + one(c, 104, 432, t.park, 22, { fill: C.fg, weight: 500 });
  s += rect(c, 412, 404, 204, 42, { fill: tint(CORAL, 0.16), stroke: CORAL, sw: 2, r: 21 }) + mid(c, 514, 434, t.workshop, 13, { fill: CORAL, weight: 500 });
  const ST = ['s', 's', 'r', 's', 'w', 's', 's', 'r', 's', 'w', 'e', 's'];
  const SC = { s: TEAL, r: SKY, w: CORAL };
  ST.forEach((k, i) => {
    const x = 146 + (i % 6) * 84; const y = 510 + Math.floor(i / 6) * 86;
    s += rect(c, x - 30, y - 38, 60, 76, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '5 5' });
    if (k === 'e') return;
    const car = carTop(c, x, y, 62, 32, SC[k], tint(SC[k], 0.18));
    s += mv(P, at(`c${i}`, 4 + i * 4), k === 'w' ? mv(P, `${P}-pulse 1.6s ease-in-out infinite`, car) : car);
  });
  // the dated items to watch
  s += panel(c, 670, 392, 450, 250) + one(c, 694, 432, t.watch, 18, { fill: C.fg, weight: 500 }) + padlock(c, 1084, 420, STEEL, 0.6);
  t.lines.forEach(([name, due, st], k) => {
    const y = 494 + k * 52; const col = st === 'late' ? ROSE : GOLD;
    s += mv(P, at(`l${k}`, 56 + k * 10), circle(c, 702, y - 9, 7, { fill: col }) + one(c, 722, y, name, 22, { fill: C.fg70 }) + say(c, 1096, y, due, { size: 28, fill: col, anchor: 'end', weight: 500 }));
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the dated items of six vehicles, seen from a day that moves ────────
export function echeances(t, rtl, v0 = D_DEF) {
  const c = ctx(rtl); const P = 'pke'; const H = 1280;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const SC = { ok: TEAL, soon: GOLD, late: ROSE };
  const LX = (d) => 520 + (d + 10) * 2;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += panel(c, 80, 206, 1040, 770) + one(c, 104, 252, t.boardTitle, 44, { size: 30, fill: C.fg, weight: 500 });
  DV.forEach((v) => { s += at([v], rect(c, 816, 222, 280, 44, { fill: tint(GOLD, 0.14), stroke: GOLD, sw: 2, r: 22 }) + mid(c, 956, 254, t.view(v), 18, { fill: GOLD, weight: 500 })); });
  s += one(c, 104, 298, t.cols[0], 8, { fill: C.fg55 }) + one(c, 232, 298, t.cols[1], 18, { fill: C.fg55 }) + one(c, 880, 298, t.cols[2], 12, { fill: C.fg55, anchor: 'end' }) + mid(c, 1000, 298, t.cols[3], 12, { fill: C.fg55 });
  // the rows: one pair per vehicle
  VEH.forEach((id, k) => {
    const y0 = 312 + k * 100;
    s += rect(c, 96, y0, 1008, 92, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, 112, y0 + 56, fig(c, id), 7, { fill: C.fg, weight: 500 });
  });
  DOCS.forEach(([k, item, d], j) => {
    const r = j % 2; const yb = 312 + k * 100 + 36 + r * 42; const ym = yb - 9; const x = LX(d);
    s += one(c, 232, yb, t.item[item], 20, { fill: C.fg70 }) + seg(c, 520, ym, 880, ym, EDGE, 2, ' stroke-dasharray="3 7"');
    s += diamond(c, x, ym, 11, DEEP, EDGE);
    const far = x > 720;
    s += say(c, far ? x - 18 : x + 18, yb, t.due(d), { size: 28, fill: C.fg70, anchor: far ? 'end' : 'start' });
    ['ok', 'soon', 'late'].forEach((st) => {
      const vs = DV.filter((v) => statusOf(d, v) === st);
      s += at(vs, diamond(c, x, ym, 11, SC[st]) + rect(c, 896, ym - 17, 208, 34, { fill: tint(SC[st], 0.16), stroke: SC[st], sw: 2, r: 17, dash: st === 'late' ? '6 4' : '' }) + mid(c, 1000, yb, t.st[st], 14, { fill: SC[st], weight: 500 }), ` data-item="${VEH[k]}-${item}" data-state="${st}"`);
    });
  });
  // the day viewed and the 30 days after it
  DV.forEach((v) => {
    const a = LX(v); const b = LX(v + WINDOW);
    s += at([v], rect(c, Math.min(a, b), 306, Math.abs(b - a), 612, { fill: tint(GOLD, 0.1), stroke: 'none', r: 0 }) + seg(c, a, 306, a, 922, GOLD, 3) + diamond(c, a, 306, 8, GOLD), ` data-day="${v}"`);
  });
  [0, 60, 120].forEach((d, k) => { const x = LX(d); s += seg(c, x, 924, x, 934, STEEL, 2) + mid(c, x, 962, t.axis[k], 12, { fill: C.fg55 }); });
  // three counts
  s += panel(c, 80, 1000, 1040, 150) + seg(c, 426, 1020, 426, 1130, EDGE, 2) + seg(c, 773, 1020, 773, 1130, EDGE, 2);
  const CXS = [253, 600, 947]; const CC = [TEAL, GOLD, ROSE];
  t.counts.forEach((l, k) => { s += mid(c, CXS[k], 1124, l, 22, { fill: C.fg55 }); });
  DV.forEach((v) => {
    const n = countsAt(v); const g = [n.ok, n.soon, n.late].map((x, k) => say(c, CXS[k], 1078, fig(c, x), { size: 56, font: 'serif', fill: CC[k], anchor: 'middle' })).join('');
    s += at([v], g, ` data-counts="${n.ok}-${n.soon}-${n.late}"`);
  });
  s += foot(c, t, 1150 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one Tuesday of two pool vehicles, and the lock ─────────────────────
export function reservation(t, rtl, v0 = R_DEF) {
  const c = ctx(rtl); const P = 'pkr'; const H = 1320;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-24}}@keyframes ${P}-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}`];
  R_OPT.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => { const a = [].concat(vs); return `<g class="${P}-f ${P}-hid ${a.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${a.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const COL = [[196, 160], [372, 140], [528, 160]];
  const HY = (h) => 330 + (h - 7) * 48;
  const block = (k, a, b, col, label, o = {}) => { const [x, w] = COL[k]; return rect(c, x + 4, HY(a) + 2, w - 8, HY(b) - HY(a) - 4, { fill: tint(col, o.a ?? 0.28), stroke: col, sw: 2, r: 8, dash: o.dash || '' }) + (label ? mid(c, x + w / 2, HY(a) + 36, label, 9, { fill: o.lc || C.fg, weight: 500 }) : ''); };
  const RC = { libre: LIME, double: ROSE, atelier: ROSE };
  let s = top(c, t, H);
  R_OPT.forEach((v) => { s += when(v, put(c, 80, 178, t.lead[v], 1040, 28, 1, 0, { fill: C.fg })); });
  // the agenda
  s += `<defs><pattern id="${P}-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="12" stroke="${CORAL}" stroke-width="4" stroke-opacity="0.45"/></pattern></defs>`;
  s += panel(c, 80, 206, 640, 734) + one(c, 104, 252, t.agendaTitle, 34, { size: 30, fill: C.fg, weight: 500 });
  COL.forEach(([x, w], k) => { s += rect(c, x, 316, w, 598, { fill: DEEP, stroke: EDGE, sw: 2, r: 10, dash: k === 1 ? '6 6' : '' }) + mid(c, x + w / 2, 302, t.cols[k], 9, { fill: k === 1 ? GOLD : C.fg, weight: 500 }); });
  t.hours.forEach((l, k) => { const y = HY(7 + k * 2); s += one(c, 104, y + 10, l, 5, { fill: C.fg55 }) + seg(c, 190, y, 700, y, EDGE, 1.5, ' stroke-dasharray="3 6"'); });
  BASE.forEach(([k, who, a, b, kind]) => {
    if (kind === 'atelier') { const [x, w] = COL[k]; s += rect(c, x + 4, HY(a) + 2, w - 8, HY(b) - HY(a) - 4, { fill: `url(#${P}-hatch)`, stroke: CORAL, sw: 2, r: 8 }) + wrench(c, x + w / 2, HY(a) + 76, CORAL) + mid(c, x + w / 2, HY(a) + 36, t.who[who], 9, { fill: CORAL, weight: 500 }); }
    else s += block(k, a, b, SKY, t.who[who]);
  });
  R_OPT.forEach((v) => {
    const [who, a, b] = REQ[v]; const col = RC[v]; const ym = (HY(a) + HY(b)) / 2;
    let g = mv(P, `${P}-run 1.1s linear infinite`, block(1, a, b, col, '', { a: 0.16, dash: '8 6' })) + mid(c, COL[1][0] + COL[1][1] / 2, HY(a) + 36, t.who[who], 9, { fill: col, weight: 500 });
    g += path(c, [[COL[1][0] - 2, ym], [COL[0][0] + COL[0][1] - 10, ym]], col, 3) + path(c, [[COL[0][0] + COL[0][1] + 2, ym - 9], [COL[0][0] + COL[0][1] - 10, ym], [COL[0][0] + COL[0][1] + 2, ym + 9]], col, 3);
    if (v === 'libre') g += block(0, a, b, LIME, t.who[who], { a: 0.3 });
    if (CONF[v]) {
      const [p, q] = CONF[v];
      g += mv(P, `${P}-blink 1.3s ease-in-out infinite`, rect(c, COL[0][0], HY(p), COL[1][0] + COL[1][1] - COL[0][0], HY(q) - HY(p), { fill: tint(ROSE, 0.16), stroke: ROSE, sw: 3, r: 6, dash: '7 5' }));
      g += block(2, a, b, GOLD, t.proposed, { a: 0.12, dash: '6 5', lc: GOLD });
    }
    s += when(v, g, ` data-request="${v}"`);
  });
  // the phone
  s += rect(c, 764, 222, 332, 700, { fill: PANEL, stroke: EDGE, sw: 3, r: 36 }) + rect(c, 890, 238, 80, 10, { fill: EDGE, stroke: 'none', r: 5 });
  s += one(c, 790, 304, t.phoneTitle, 20, { fill: C.fg, weight: 500 });
  t.fields.forEach((l, k) => { const y = 380 + k * 66; s += one(c, 790, y, l, 10, { fill: C.fg55 }) + seg(c, 790, y + 22, 1070, y + 22, EDGE, 1.5); });
  R_OPT.forEach((v) => {
    const [who, a, b] = REQ[v]; const col = RC[v]; const vals = [t.who[who], fig(c, 'VH-020'), fig(c, hh(a)), fig(c, hh(b))];
    let g = vals.map((x, k) => say(c, 1070, 380 + k * 66, x, { size: 28, fill: C.fg, anchor: 'end', weight: 500 })).join('');
    g += rect(c, 790, 640, 280, 52, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 26 }) + mid(c, 930, 675, t.answer[v], 18, { fill: col, weight: 500 });
    g += v === 'libre' ? padlock(c, 930, 762, LIME) : mv(P, `${P}-shake 1.8s ease-in-out infinite`, padlock(c, 930, 762, ROSE) + seg(c, 952, 728, 978, 754, ROSE, 5) + seg(c, 978, 728, 952, 754, ROSE, 5), 'transform-box:fill-box;');
    g += mid(c, 930, 846, t.next[v][0], 18, { fill: v === 'libre' ? C.fg70 : GOLD, weight: 500 }) + mid(c, 930, 888, t.next[v][1], 18, { fill: v === 'libre' ? LIME : GOLD, weight: 500 });
    s += when(v, g);
  });
  // what the lock says
  s += panel(c, 80, 964, 1040, 230) + one(c, 104, 1010, t.verdictTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  R_OPT.forEach((v) => {
    let g = '';
    t.lines[v].forEach((l, k) => { g += circle(c, 114, 1049 + k * 52, 7, { fill: k ? STEEL : RC[v] }) + one(c, 134, 1058 + k * 52, l, 70, { fill: k ? C.fg : RC[v], weight: k ? 300 : 500 }); });
    s += when(v, g);
  });
  s += foot(c, t, 1194 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the handover on a phone, before the vehicle leaves ─────────────────
export function remise(t, rtl, on0 = H_ON) {
  const c = ctx(rtl); const P = 'pkh'; const H = 1170;
  const st0 = Object.fromEntries(H_KEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.4}}@keyframes ${P}-sign{0%,10%{stroke-dashoffset:420}45%,100%{stroke-dashoffset:0}}`];
  const sel = (on, off) => `div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg`;
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`${sel(on, off)} .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  const buckets = H_KEYS.map(() => []).concat([[]]);
  for (let m = 0; m < 1 << H_KEYS.length; m += 1) {
    const on = H_KEYS.filter((_, i) => m & (1 << i)); const off = H_KEYS.filter((k) => !on.includes(k));
    buckets[on.length].push(`${sel(on, off)} .${P}-n${on.length}`);
  }
  buckets.forEach((sels) => css.push(`${sels.join(',')}{opacity:1}`));
  const count = (ns, inner, extra = '') => `<g class="${P}-f ${P}-hid ${ns.map((n) => `${P}-n${n}`).join(' ')}"${extra} opacity="${ns.includes(on0.length) ? 1 : 0}">${inner}</g>`;
  const ON = (k, inner, extra = '') => state([k], [], inner, extra);
  const OFF = (k, inner, extra = '') => state([], [k], inner, extra);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // left: the vehicle as it leaves
  s += panel(c, 80, 206, 620, 830);
  s += one(c, 104, 252, t.odoTitle, 12, { fill: C.fg55 }) + rect(c, 104, 266, 290, 64, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 });
  s += ON('km', say(c, 124, 310, t.odo, { size: 34, font: 'serif', fill: LIME }), ' data-item="km"') + OFF('km', say(c, 124, 310, t.odoOff, { size: 34, font: 'serif', fill: C.fg55 }));
  // the fuel gauge: a half dial, the needle at 3/4
  const GX = 530; const GY = 330; const GR = 58;
  const arcPt = (f) => [GX - GR * Math.cos(Math.PI * f), GY - GR * Math.sin(Math.PI * f)];
  s += one(c, 440, 252, t.gaugeTitle, 12, { fill: C.fg55 }) + path(c, [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map(arcPt), EDGE, 6);
  [0, 0.25, 0.5, 0.75, 1].forEach((f) => { const [a, b] = arcPt(f); const [p, q] = [GX - (GR - 14) * Math.cos(Math.PI * f), GY - (GR - 14) * Math.sin(Math.PI * f)]; s += seg(c, a, b, p, q, STEEL, 3); });
  s += ON('jauge', path(c, [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75].map(arcPt), GOLD, 6) + seg(c, GX, GY, GX - (GR - 10) * Math.cos(Math.PI * 0.75), GY - (GR - 10) * Math.sin(Math.PI * 0.75), GOLD, 5) + say(c, 610, 324, t.gauge, { size: 34, font: 'serif', fill: GOLD }), ' data-item="jauge"');
  s += circle(c, GX, GY, 7, { fill: STEEL });
  // the car seen from above, the four photos around it
  const CX = 390; const CY = 630;
  s += carTop(c, CX, CY, 290, 150, STEEL, tint(STEEL, 0.08));
  const sideWords = rtl ? [t.sides[0], t.sides[1], t.sides[3], t.sides[2]] : t.sides;
  [[CX, 420], [CX, 840], [180, CY], [600, CY]].forEach(([x, y], k) => {
    s += OFF('photos', rect(c, x - 60, y - 40, 120, 80, { fill: 'none', stroke: EDGE, sw: 2, r: 8, dash: '6 5' }) + camera(c, x, y - 8, C.fg55) + mid(c, x, y + 30, sideWords[k], 7, { size: 28, fill: C.fg55 }));
    s += ON('photos', rect(c, x - 60, y - 40, 120, 80, { fill: tint(LIME, 0.12), stroke: LIME, sw: 2.5, r: 8 }) + camera(c, x, y - 8, LIME) + mid(c, x, y + 30, sideWords[k], 7, { size: 28, fill: LIME, weight: 500 }) + circle(c, x + 50, y - 34, 13, { fill: LIME }) + tick(c, x + 50, y - 34, DEEP, 3, 0.5), ' data-item="photos"');
  });
  // a scratch already there, on the rear left door: noted on the drawing, or a question mark
  const DX = rtl ? CX + 52 : CX - 52; const DY = 712;
  s += OFF('dommages', mv(P, `${P}-blink 1.4s ease-in-out infinite`, `<circle cx="${r1(c.X(DX))}" cy="${DY}" r="20" fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="5 5"/>`) + mid(c, DX, DY + 10, '?', 2, { size: 30, fill: GOLD, weight: 500 }));
  s += ON('dommages', `<circle cx="${r1(c.X(DX))}" cy="${DY}" r="20" fill="${tint(ROSE, 0.25)}" stroke="${ROSE}" stroke-width="3"/>` + seg(c, DX - 9, DY - 9, DX + 9, DY + 9, ROSE, 4) + seg(c, DX + 9, DY - 9, DX - 9, DY + 9, ROSE, 4)
    + seg(c, rtl ? DX + 24 : DX - 24, DY + 12, rtl ? DX + 70 : DX - 70, DY + 52, ROSE, 2.5) + say(c, rtl ? DX + 76 : DX - 76, DY + 66, t.damage, { size: 28, fill: ROSE, weight: 500, anchor: 'end' }), ' data-item="dommages"');
  // the signature
  s += one(c, 104, 960, t.sign, 26, { fill: C.fg70 }) + seg(c, 470, 996, 680, 996, EDGE, 2);
  s += OFF('signature', mid(c, 575, 986, t.signOff, 10, { fill: C.fg55 }));
  s += ON('signature', mv(P, `${P}-sign 6s ease-out infinite`, `<path d="M ${r1(c.X(480))} 984 C ${r1(c.X(500))} 940 ${r1(c.X(520))} 1000 ${r1(c.X(540))} 968 S ${r1(c.X(580))} 940 ${r1(c.X(600))} 978 S ${r1(c.X(640))} 958 ${r1(c.X(668))} 966" fill="none" stroke="${LIME}" stroke-width="4" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="0"/>`), ' data-item="signature"');
  // right: the checklist
  s += panel(c, 724, 206, 396, 830) + one(c, 748, 252, t.listTitle, 20, { size: 30, fill: C.fg, weight: 500 });
  H_KEYS.forEach((k, i) => {
    const y0 = 280 + i * 104;
    s += rect(c, 740, y0, 364, 92, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + rect(c, 756, y0 + 28, 36, 36, { fill: 'none', stroke: STEEL, sw: 2.5, r: 6 }) + one(c, 808, y0 + 40, t.items[i], 20, { fill: C.fg, weight: 500 });
    s += ON(k, rect(c, 756, y0 + 28, 36, 36, { fill: LIME, stroke: 'none', r: 6 }) + tick(c, 774, y0 + 46, DEEP, 4, 0.8) + one(c, 808, y0 + 78, t.details[i], 20, { fill: LIME }));
    s += OFF(k, one(c, 808, y0 + 78, t.todo, 20, { fill: GOLD }));
  });
  for (let n = 0; n <= H_KEYS.length; n += 1) {
    const ok = n === H_KEYS.length; const col = ok ? LIME : ROSE;
    s += count([n], say(c, 922, 846, t.done(n), { size: 56, font: 'serif', fill: ok ? LIME : GOLD, anchor: 'middle' }) + rect(c, 748, 874, 348, 52, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 26 }) + mid(c, 922, 910, ok ? t.go : t.stop, 22, { fill: col, weight: 500 }), ` data-done="${n}"`);
  }
  s += put(c, 748, 980, t.offline, 340, 28, 2, 34, { fill: C.fg55 });
  s += foot(c, t, 1036 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the maintenance plan, the workshop visit, the days off the road ────
export function atelier(t, rtl) {
  const c = ctx(rtl); const P = 'pka'; const H = 1310; const T = 14;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const grow = (name, a, b) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{transform:scaleX(0)}${b}%,100%{transform:scaleX(1)}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  const origin = `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the plan: by kilometre and by date, whichever first
  s += panel(c, 80, 206, 1040, 340) + one(c, 104, 252, t.planTitle, 44, { size: 30, fill: C.fg, weight: 500 }) + wrench(c, 1084, 240, STEEL);
  const BW = 520;
  [[t.km, PLAN.since / PLAN.every, TEAL, (PLAN.every - PLAN.warn) / PLAN.every], [t.date, PLAN.elapsed / PLAN.months, LILAC, null]].forEach(([w, f, col, warn], k) => {
    const y = 294 + k * 106;
    s += one(c, 104, y + 24, w[0], 15, { fill: C.fg, weight: 500 }) + rect(c, 330, y, BW, 32, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 });
    s += mv(P, grow(`b${k}`, 2, 14), rect(c, 330, y, BW * f, 32, { fill: tint(col, 0.5), stroke: col, sw: 2, r: 8 }), origin);
    if (warn !== null) s += seg(c, 330 + BW * warn, y - 8, 330 + BW * warn, y + 40, GOLD, 3, ' stroke-dasharray="5 4"');
    s += one(c, 870, y + 24, w[1], 18, { fill: col, weight: 500 }) + one(c, 330, y + 68, w[2], 20, { fill: C.fg55 });
  });
  s += mv(P, at('first', 18), one(c, 104, 526, t.first, 64, { fill: GOLD, weight: 500 }));
  // the workshop visit, state by state
  s += panel(c, 80, 570, 1040, 380) + one(c, 104, 616, t.visitTitle, 44, { size: 30, fill: C.fg, weight: 500 });
  const NX = [200, 467, 733, 1000]; const NC = [GOLD, CORAL, SKY, LIME]; const NA = [24, 36, 50, 62];
  s += seg(c, NX[0], 690, NX[3], 690, EDGE, 4);
  s += mv(P, `${P}-run 1.2s linear infinite`, seg(c, NX[0], 690, NX[3], 690, GOLD, 2, ' stroke-dasharray="10 8"'));
  t.states.forEach(([name, date], k) => {
    s += circle(c, NX[k], 690, 22, { fill: DEEP, stroke: EDGE, sw: 3 });
    s += mv(P, at(`n${k}`, NA[k]), circle(c, NX[k], 690, 22, { fill: tint(NC[k], 0.3), stroke: NC[k], sw: 3 }) + circle(c, NX[k], 690, 8, { fill: NC[k] }) + mid(c, NX[k], 752, name, 12, { fill: NC[k], weight: 500 }), '', ` data-state="${k}"`);
    s += mid(c, NX[k], 790, date, 6, { fill: C.fg55 });
  });
  // the car moves along the track; its written position is the last state (the JPG shows it there)
  const step = (k) => (rtl ? -(NX[k] - NX[3]) : NX[k] - NX[3]);
  keys.push(`@keyframes ${P}-car{0%,${NA[0]}%{transform:translateX(${step(0)}px)}${NA[1]}%{transform:translateX(${step(1)}px)}${NA[2]}%{transform:translateX(${step(2)}px)}${NA[3]}%,100%{transform:translateX(0)}}`);
  s += mv(P, `${P}-car ${T}s ease-in-out infinite`, carTop(c, NX[3], 644, 68, 32, CORAL, tint(CORAL, 0.22), true));
  // the calendar of the visit: the days off the road
  VISIT_DAYS.forEach((d, i) => {
    const x = 200 + i * 92; const down = DOWN.includes(i);
    s += rect(c, x, 820, 84, 52, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 });
    if (down) s += mv(P, at(`d${i}`, 40 + DOWN.indexOf(i) * 4), rect(c, x, 820, 84, 52, { fill: tint(ROSE, 0.22), stroke: ROSE, sw: 2.5, r: 8 }));
    s += mid(c, x + 42, 856, fig(c, d), 5, { fill: down ? C.fg : C.fg55 });
  });
  s += mv(P, at('down', 54), one(c, 200, 924, t.down, 30, { size: 30, fill: ROSE, weight: 500 }));
  // the month: one square per day off the road
  s += panel(c, 80, 974, 1040, 210) + one(c, 104, 1020, t.monthTitle, 64, { size: 30, fill: C.fg, weight: 500 });
  MONTH.forEach(([id, n], k) => {
    const x = 104 + (k % 2) * 516; const y = 1090 + Math.floor(k / 2) * 62;
    let g = one(c, x, y, fig(c, id), 7, { fill: C.fg, weight: 500 });
    for (let i = 0; i < n; i += 1) g += rect(c, x + 120 + i * 40, y - 28, 30, 30, { fill: tint(ROSE, 0.4), stroke: ROSE, sw: 2, r: 5 });
    g += one(c, x + 130 + n * 40, y, t.day(n), 10, { fill: ROSE });
    s += mv(P, at(`m${k}`, 66 + k * 5), g);
  });
  s += foot(c, t, 1184 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the days each vehicle was used, and the ones that sit idle ─────────
export function usage(t, rtl) {
  const c = ctx(rtl); const P = 'pku'; const H = 1290; const T = 14;
  const keys = [];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 1.5}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const GX = 250; const PITCH = 30;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  s += `<defs><pattern id="${P}-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${CORAL}" stroke-width="4"/></pattern></defs>`;
  s += panel(c, 80, 206, 1040, 650) + one(c, 104, 252, t.gridTitle, 44, { size: 30, fill: C.fg, weight: 500 });
  // legend
  const LG = [[104, (x, y) => rect(c, x, y, 22, 26, { fill: TEAL, stroke: 'none', r: 4 })], [300, (x, y) => rect(c, x, y, 22, 26, { fill: `url(#${P}-hatch)`, stroke: CORAL, sw: 2, r: 4 })], [480, (x, y) => rect(c, x, y, 22, 26, { fill: 'none', stroke: EDGE, sw: 2, r: 4 })], [710, (x, y) => rect(c, x, y, 22, 26, { fill: 'none', stroke: ROSE, sw: 3, r: 4, dash: '5 4' })]];
  [...t.legend, t.idleTag].forEach((l, k) => { const [x, draw] = LG[k]; s += draw(x, 276) + one(c, x + 32, 298, l, k === 3 ? 24 : 12, { fill: C.fg70 }); });
  // the grid: rows are vehicles, columns are days
  const plans = USE.map((u, r) => dayPlan(u, r));
  USE.forEach(([id, used, wd], r) => {
    const y = 320 + r * 50; const idle = used < IDLE_UNDER;
    s += one(c, 104, y + 34, fig(c, id), 7, { fill: idle ? ROSE : C.fg, weight: 500 });
    for (let d = 0; d < DAYS; d += 1) s += rect(c, GX + d * PITCH, y + 6, 24, 34, { fill: 'none', stroke: EDGE, sw: 1.5, r: 4 });
    s += mv(P, at(`r${r}`, 70), say(c, 1096, y + 34, t.ratio(used, DAYS - wd), { size: 28, fill: idle ? ROSE : C.fg, anchor: 'end', weight: 500 }), '', ` data-vehicle="${id}" data-used="${used}" data-available="${DAYS - wd}"`);
    if (idle) s += mv(P, at(`i${r}`, 66), rect(c, 96, y + 1, 1008, 44, { fill: 'none', stroke: ROSE, sw: 3, r: 8, dash: '7 5' }), '', ' data-idle="1"');
  });
  for (let d = 0; d < DAYS; d += 1) {
    let g = '';
    plans.forEach((p, r) => {
      const y = 320 + r * 50;
      if (p[d] === 'u') g += rect(c, GX + d * PITCH, y + 6, 24, 34, { fill: TEAL, stroke: 'none', r: 4 });
      if (p[d] === 'w') g += rect(c, GX + d * PITCH, y + 6, 24, 34, { fill: `url(#${P}-hatch)`, stroke: CORAL, sw: 2, r: 4 });
    });
    s += mv(P, at(`d${d}`, 4 + d * 2.6), g, '', ` data-day="${d + 1}"`);
  }
  // the cursor sweeps the days; its written position is after the last day
  const sweep = DAYS * PITCH;
  keys.push(`@keyframes ${P}-cur{0%,4%{transform:translateX(${rtl ? sweep : -sweep}px);opacity:1}${(4 + DAYS * 2.6).toFixed(1)}%{transform:translateX(0);opacity:1}${(8 + DAYS * 2.6).toFixed(1)}%,100%{transform:translateX(0);opacity:0}}`);
  s += mv(P, `${P}-cur ${T}s linear infinite`, seg(c, GX + sweep - 3, 318, GX + sweep - 3, 822, GOLD, 3), 'opacity:0;');
  // the month, in counts
  s += panel(c, 80, 880, 1040, 280) + one(c, 104, 926, t.sumTitle, 30, { size: 30, fill: C.fg, weight: 500 }) + seg(c, 426, 950, 426, 1070, EDGE, 2) + seg(c, 773, 950, 773, 1070, EDGE, 2);
  const CXS = [253, 600, 947]; const CC = [TEAL, CORAL, ROSE];
  t.sums.forEach(([n, l], k) => { s += mv(P, at(`s${k}`, 72 + k * 4), say(c, CXS[k], 1012, n, { size: 48, font: 'serif', fill: CC[k], anchor: 'middle' }) + mid(c, CXS[k], 1056, l, 22, { fill: C.fg55 })); });
  s += one(c, 104, 1126, t.ask, 72, { fill: C.fg70 });
  s += foot(c, t, 1160 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function echeancesControls(locale) {
  const t = words(locale).echeances;
  return { type: 'range', label: t.label, min: D_MIN, max: D_MAX, step: D_STEP, default: D_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
export function reservationControls(locale) {
  const t = words(locale).reservation;
  return { type: 'choice', label: t.label, default: R_DEF, options: R_OPT.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function remiseControls(locale) {
  const t = words(locale).remise;
  return { type: 'toggles', label: t.label, options: H_KEYS.map((value, i) => ({ value, label: t.options[i], on: H_ON.includes(value) })), readout: (st) => t.say(st) };
}
