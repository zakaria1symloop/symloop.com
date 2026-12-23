// Bespoke animated figures for the 2027 post "Logiciel centre de formation en Algérie" (software for a private
// training centre: enquiries in one list, sessions that open at a minimum and close when full, the timetable by room
// and by trainer with conflict checks, attendance that adds itself up, and the attestation generated from the data).
//  coverArt():   the cover; a room plan whose seats fill until the session turns "confirmed", a small timetable whose
//                sessions drop into their slots with no conflict, and an attestation whose QR code is read as valid.
//  demandes():   enquiries from the website, the phone and messages flow into one list for one session; each row has
//                its stage, then four bars say where the forty enquiries stand and an alert names those not called.
//                Animated, no control.
//  ouverture():  reader-driven range (data-v, 0 to 18 registrations): a room plan of 14 seats, a waiting list of four
//                places, a gauge with the minimum to open (8) and the seats (14), the session's state and what the
//                software does at that count.
//  planning():   reader-driven choice (data-choice: ok, salle, formateur, deplacee): a timetable of three rooms by
//                four slots; a room booked twice splits its cell, a trainer in two places turns both sessions red, a
//                moved session leaves a ghost behind; the verdict and three lines below.
//  presences():  reader-driven toggles (data-t-s1 ... data-t-s8): eight session tiles, present or absent; the count
//                n / 8, a bar of eight cells with the centre's rule at six, the hours, and whether the attestation can
//                be issued (every combination of :not() selectors, 256 of them, one class per count).
//  attestation(): the learner's record, line by line, passes into the attestation (name, course, dates, hours,
//                number, QR code, verification code); a phone reads the QR code and shows "valid". Animated.
// Every name, number, date, count and rule is a constructed example. No amount of money and no percentage anywhere.
// Coordinates are logical and mirrored for Arabic. Animation is CSS only. A state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it, and the
// animated groups show their final state. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, SEATS, MIN_OPEN, MAX_REG, SESSIONS, RULE, stOf } from './centre-formation-strings.mjs';

export const STRINGS = DRAWN;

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

// ── pictograms of this post, centred on (x, y), scaled by k ───────────────
// a seated learner: a round head over a rounded torso
const learner = (c, x, y, col, k = 1) => circle(c, x, y - 11 * k, 8 * k, { fill: col }) + rect(c, x - 14 * k, y + 1 * k, 28 * k, 17 * k, { fill: col, stroke: 'none', r: 8 * k });
// the website: a globe
const globe = (c, x, y, col) => circle(c, x, y, 17, { fill: 'none', stroke: col, sw: 3 }) + `<ellipse cx="${r1(c.X(x))}" cy="${y}" rx="7" ry="17" fill="none" stroke="${col}" stroke-width="2.5"/>` + seg(c, x - 17, y, x + 17, y, col, 2.5);
// the phone: a handset seen from the front
const handset = (c, x, y, col) => rect(c, x - 12, y - 20, 24, 40, { fill: 'none', stroke: col, sw: 3, r: 6 }) + seg(c, x - 4, y - 13, x + 4, y - 13, col, 2.5) + circle(c, x, y + 13, 2.5, { fill: col });
// a message: a speech bubble with three dots
const bubble = (c, x, y, col) => rect(c, x - 20, y - 16, 40, 26, { fill: 'none', stroke: col, sw: 3, r: 9 }) + path(c, [[x - 10, y + 10], [x - 14, y + 19], [x - 1, y + 10]], col, 3) + [-9, 0, 9].map((d) => circle(c, x + d, y - 3, 2.5, { fill: col })).join('');
// a clock, for enquiries waiting too long
const clock = (c, x, y, col) => circle(c, x, y, 17, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x, y, x, y - 10, col, 3) + seg(c, x, y, x + 8, y + 4, col, 3);
// an attestation: a sheet with lines and a ribbon seal
const sheet = (c, x, y, col, k = 1) => rect(c, x - 34 * k, y - 26 * k, 68 * k, 52 * k, { fill: 'none', stroke: col, sw: 3, r: 4 })
  + seg(c, x - 22 * k, y - 12 * k, x + 22 * k, y - 12 * k, col, 2.5) + seg(c, x - 22 * k, y - 2 * k, x + 8 * k, y - 2 * k, col, 2.5)
  + circle(c, x + 18 * k, y + 13 * k, 8 * k, { fill: col }) + path(c, [[x + 13 * k, y + 19 * k], [x + 11 * k, y + 32 * k]], col, 2.5) + path(c, [[x + 23 * k, y + 19 * k], [x + 25 * k, y + 32 * k]], col, 2.5);
// "not allowed": a ring with a bar
const noEntry = (c, x, y, col, r = 22) => circle(c, x, y, r, { fill: DEEP, stroke: col, sw: 4 }) + seg(c, x - r * 0.68, y + r * 0.68, x + r * 0.68, y - r * 0.68, col, 4);
// an absence: a cross
const cross = (c, x, y, col, k = 1) => seg(c, x - 12 * k, y - 12 * k, x + 12 * k, y + 12 * k, col, 4) + seg(c, x - 12 * k, y + 12 * k, x + 12 * k, y - 12 * k, col, 4);
// a QR code drawn from a fixed pattern: three finder squares and data modules (not a real code)
const qr = (c, x, y, size, col) => {
  const N = 11; const m = size / N; let s = rect(c, x - 6, y - 6, size + 12, size + 12, { fill: '#FFFFFF', stroke: 'none', r: 4 });
  const finder = (i, j) => rect(c, x + i * m, y + j * m, 3 * m, 3 * m, { fill: 'none', stroke: DEEP, sw: m * 0.8 }) + rect(c, x + (i + 1) * m, y + (j + 1) * m, m, m, { fill: DEEP, stroke: 'none' });
  const inF = (i, j) => (i < 4 && j < 4) || (i > N - 5 && j < 4) || (i < 4 && j > N - 5);
  for (let i = 0; i < N; i += 1) for (let j = 0; j < N; j += 1) if (!inF(i, j) && (i * 7 + j * 11 + i * j * 3) % 5 < 2) s += rect(c, x + i * m, y + j * m, m, m, { fill: DEEP, stroke: 'none' });
  return s + finder(0.4, 0.4) + finder(N - 3.4, 0.4) + finder(0.4, N - 3.4) + (col ? rect(c, x - 6, y - 6, size + 12, size + 12, { fill: 'none', stroke: col, sw: 3, r: 4 }) : '');
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cf0'; const H = 670; const T = 10;
  const keys = [`@keyframes ${P}-scan{0%,100%{transform:translateY(0);opacity:.9}50%{transform:translateY(84px);opacity:.9}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  const span = (name, a, b) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,${b}%{opacity:1}${b + 2}%,100%{opacity:0}}`); return `${P}-${name} ${T}s ease-out infinite`; };
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // a room plan: seats fill until the session is confirmed
  s += rect(c, 80, 392, 370, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 432, t.session, 20, { fill: C.fg, weight: 500 });
  for (let i = 0; i < SEATS; i += 1) {
    const x = 104 + (i % 7) * 48; const y = 452 + Math.floor(i / 7) * 54;
    s += rect(c, x, y, 40, 44, { fill: 'none', stroke: EDGE, sw: 2, r: 8, dash: '4 4' });
    if (i < 9) s += mv(P, at(`s${i}`, 6 + i * 6), rect(c, x, y, 40, 44, { fill: tint(TEAL, 0.22), stroke: TEAL, sw: 2, r: 8 }) + learner(c, x + 20, y + 22, TEAL, 0.62));
  }
  s += mv(P, span('w', 4, 46), rect(c, 104, 576, 322, 46, { fill: tint(SKY, 0.14), stroke: SKY, sw: 2, r: 23 }) + mid(c, 265, 609, t.wait, 22, { fill: SKY, weight: 500 }), '', ' opacity="0"');
  s += mv(P, at('ok', 50), rect(c, 104, 576, 322, 46, { fill: tint(TEAL, 0.16), stroke: TEAL, sw: 2, r: 23 }) + mid(c, 265, 609, t.open, 22, { fill: TEAL, weight: 500 }));
  // a small timetable: sessions drop into free slots
  s += rect(c, 480, 392, 350, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 504, 432, t.plan, 20, { fill: C.fg, weight: 500 });
  const BL = [[0, 0, SKY], [0, 2, LIME], [1, 0, LILAC], [1, 2, SKY], [2, 1, TEAL]];
  [0, 1, 2].forEach((r) => {
    const y = 452 + r * 48;
    s += mid(c, 516, y + 31, fig(c, t.rooms[r]), 1, { fill: C.fg55 });
    [0, 1, 2].forEach((j) => { s += rect(c, 544 + j * 92, y, 82, 38, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '4 4' }); });
  });
  BL.forEach(([r, j, col], k) => { s += mv(P, at(`b${k}`, 12 + k * 9), rect(c, 544 + j * 92, 452 + r * 48, 82, 38, { fill: tint(col, 0.3), stroke: col, sw: 2, r: 6 })); });
  s += mv(P, at('nc', 62), circle(c, 516, 618, 13, { fill: LIME }) + tick(c, 516, 618, DEEP, 3, 0.5) + one(c, 540, 628, t.ok, 18, { fill: LIME }));
  // the attestation, read as valid
  s += rect(c, 860, 392, 260, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 884, 432, t.att, 14, { fill: C.fg, weight: 500 });
  s += rect(c, 884, 458, 100, 150, { fill: DEEP, stroke: GOLD, sw: 2, r: 4 }) + [482, 506, 530, 554].map((y, k) => seg(c, 898, y, k % 2 ? 950 : 970, y, tint(MIST, 0.5), 3)).join('') + circle(c, 958, 584, 10, { fill: GOLD });
  s += qr(c, 1006, 468, 84, null);
  s += `<g class="${P}-mv" opacity="0" style="animation:${P}-scan 2.4s ease-in-out infinite">${seg(c, 1000, 466, 1096, 466, GOLD, 3)}</g>`;
  s += mv(P, at('v', 72), rect(c, 1000, 576, 96, 46, { fill: tint(LIME, 0.18), stroke: LIME, sw: 2, r: 23 }) + mid(c, 1048, 609, t.valid, 6, { fill: LIME, weight: 500 }));
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. every enquiry in one list ──────────────────────────────────────────
const STAGE_COL = [ROSE, SKY, GOLD, TEAL];
export function demandes(t, rtl) {
  const c = ctx(rtl); const P = 'cfd'; const H = 1140; const T = 14;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-30}}`, `@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.4}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // where the enquiries come from
  const ICON = [globe, handset, bubble]; const SC = [SKY, LILAC, CORAL];
  s += rect(c, 80, 206, 320, 356, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 250, t.srcTitle, 20, { fill: C.fg, weight: 500 });
  t.sources.forEach(([name, n], k) => {
    const y = 272 + k * 94; const col = SC[k];
    s += rect(c, 100, y, 280, 80, { fill: DEEP, stroke: tint(col, 0.6), sw: 2, r: 12 }) + ICON[k](c, 132, y + 40, col) + one(c, 166, y + 50, name, 9, { fill: C.fg })
      + say(c, 362, y + 56, fig(c, n), { size: 44, font: 'serif', fill: col, anchor: 'end' });
    s += mv(P, `${P}-run 1.3s linear infinite`, path(c, [[382, y + 40], [420, y + 40], [420, 384], [452, 384]], col, 3, ' stroke-dasharray="8 7"'));
  });
  s += path(c, [[442, 374], [454, 384], [442, 394]], GOLD, 3);
  // the one list for the session
  s += rect(c, 460, 206, 660, 356, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 484, 250, t.listTitle, 40, { size: 30, fill: C.fg, weight: 500 }) + one(c, 484, 288, t.listSub, 44, { fill: C.fg55 });
  t.rows.forEach(([name, src, st], k) => {
    const y = 306 + k * 50; const col = STAGE_COL[st];
    let g = rect(c, 484, y, 612, 46, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, 504, y + 33, name, 12, { fill: C.fg }) + one(c, 680, y + 33, src, 11, { fill: C.fg55 });
    const chip = rect(c, 856, y + 5, 230, 36, { fill: tint(col, 0.18), stroke: col, sw: 2, r: 18 }) + mid(c, 971, y + 32, t.stages[st], 16, { fill: col, weight: 500 });
    g += st === 0 ? mv(P, `${P}-blink 1.4s ease-in-out infinite`, chip) : chip;
    s += mv(P, at(`r${k}`, 8 + k * 6), g, '', ` data-stage="${st}"`);
  });
  // where the forty enquiries stand
  s += rect(c, 80, 586, 1040, 316, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 632, t.funnelTitle, 40, { size: 30, fill: C.fg, weight: 500 });
  const FC = [SKY, GOLD, LILAC, TEAL]; const max = t.funnel[0][1];
  t.funnel.forEach(([label, n], k) => {
    const y = 662 + k * 58; const w = (n / max) * 600; const col = FC[k];
    s += one(c, 104, y + 32, label, 22, { fill: C.fg70 }) + rect(c, 420, y, 600, 44, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 });
    s += mv(P, at(`f${k}`, 42 + k * 6), rect(c, 420, y, w, 44, { fill: tint(col, 0.3), stroke: col, sw: 2, r: 10 }) + say(c, 420 + w + 16, y + 34, fig(c, n), { size: 34, font: 'serif', fill: col }), '', ` data-count="${n}"`);
  });
  // the alert on enquiries not called
  s += mv(P, at('al', 70), mv(P, `${P}-blink 1.6s ease-in-out infinite`, rect(c, 80, 926, 1040, 76, { fill: tint(ROSE, 0.1), stroke: ROSE, sw: 2, r: 38 })) + clock(c, 126, 964, ROSE) + one(c, 164, 974, t.alert, 68, { fill: ROSE, weight: 500 }));
  s += foot(c, t, 1002 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. a session opens at a minimum, closes when full ─────────────────────
const O_DEF = 6;
export const OV = Array.from({ length: MAX_REG + 1 }, (_, i) => i);
const ST_COL = [SKY, TEAL, GOLD, LILAC];
export function ouverture(t, rtl, v0 = O_DEF) {
  const c = ctx(rtl); const P = 'cfo'; const H = 1130;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the session, its state, its seats and its waiting list
  s += rect(c, 80, 206, 1040, 430, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 256, t.session, 34, { size: 30, fill: C.fg, weight: 500 });
  [0, 1, 2, 3].forEach((k) => { s += at(OV.filter((v) => stOf(v) === k), rect(c, 836, 224, 260, 46, { fill: tint(ST_COL[k], 0.16), stroke: ST_COL[k], sw: 2, r: 23 }) + mid(c, 966, 257, t.states[k], 18, { fill: ST_COL[k], weight: 500 }), ` data-state="${k}"`); });
  for (let i = 0; i < SEATS; i += 1) {
    const x = 104 + (i % 7) * 92; const y = 292 + Math.floor(i / 7) * 92;
    s += rect(c, x, y, 76, 76, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + mid(c, x + 38, y + 48, fig(c, i + 1), 2, { fill: C.fg55 });
    [0, 1, 2, 3].forEach((k) => {
      const col = ST_COL[k];
      s += at(OV.filter((v) => v > i && stOf(v) === k), rect(c, x, y, 76, 76, { fill: PANEL, stroke: 'none', r: 12 }) + rect(c, x, y, 76, 76, { fill: tint(col, 0.2), stroke: col, sw: 2, r: 12 }) + learner(c, x + 38, y + 38, col), ` data-seat="${i + 1}"`);
    });
  }
  s += one(c, 790, 312, t.waitTitle, 22, { fill: C.fg, weight: 500 });
  for (let j = 0; j < MAX_REG - SEATS; j += 1) {
    const x = 790 + (j % 2) * 160; const y = 332 + Math.floor(j / 2) * 66;
    s += rect(c, x, y, 146, 54, { fill: 'none', stroke: EDGE, sw: 2, r: 27, dash: '6 6' }) + mid(c, x + 73, y + 37, t.slot(j), 8, { fill: C.fg55 });
    s += at(OV.filter((v) => v > SEATS + j), rect(c, x, y, 146, 54, { fill: PANEL, stroke: 'none', r: 27 }) + rect(c, x, y, 146, 54, { fill: tint(LILAC, 0.22), stroke: LILAC, sw: 2, r: 27 }) + mid(c, x + 73, y + 37, t.slot(j), 8, { fill: LILAC, weight: 500 }), ` data-waiting="${j + 1}"`);
  }
  // the gauge: 0 to 18, the minimum and the seats
  const G0 = 104; const G1 = 1096; const GY = 498; const u = (G1 - G0) / MAX_REG; const GX = (n) => G0 + n * u;
  s += rect(c, G0, GY, G1 - G0, 36, { fill: DEEP, stroke: EDGE, sw: 2, r: 18 });
  OV.forEach((v) => { if (v) { const col = ST_COL[stOf(v)]; s += at([v], rect(c, G0, GY, v * u, 36, { fill: tint(col, 0.35), stroke: col, sw: 2, r: 18 })); } });
  s += seg(c, GX(MIN_OPEN), GY - 14, GX(MIN_OPEN), GY + 50, GOLD, 4) + seg(c, GX(SEATS), GY - 14, GX(SEATS), GY + 50, TEAL, 4);
  s += one(c, G0, 598, t.marks[0], 2, { fill: C.fg55 }) + mid(c, GX(MIN_OPEN), 598, t.marks[1], 18, { fill: GOLD, weight: 500 }) + mid(c, GX(SEATS), 598, t.marks[2], 14, { fill: TEAL, weight: 500 }) + say(c, G1, 598, t.marks[3], { size: 28, fill: C.fg55, anchor: 'end' });
  // what the software does at this count
  s += rect(c, 80, 660, 1040, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 706, t.actTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  s += seg(c, 310, 744, 310, 960, EDGE, 2);
  OV.forEach((v) => {
    const col = ST_COL[stOf(v)];
    let g = say(c, 200, 840, fig(c, v), { size: 80, font: 'serif', fill: col, anchor: 'middle' }) + mid(c, 200, 892, t.unit, 12, { fill: C.fg55 });
    t.act(v).forEach((l, k) => { g += one(c, 340, 792 + k * 64, l, 55, { fill: k ? C.fg : col, weight: k ? 300 : 500 }); });
    s += at([v], g, ` data-registered="${v}" data-constructed-example="1"`);
  });
  s += foot(c, t, 990 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the timetable by room, with its conflicts ──────────────────────────
export const PS = ['ok', 'salle', 'formateur', 'deplacee'];
const P_DEF = 'salle';
const P_COL = { ok: LIME, salle: ROSE, formateur: ROSE, deplacee: GOLD };
export function planning(t, rtl, v0 = P_DEF) {
  const c = ctx(rtl); const P = 'cfp'; const H = 1190;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-32}}`];
  PS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => { const a = [].concat(vs); return `<g class="${P}-f ${P}-hid ${a.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${a.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const blink = (inner) => mv(P, `${P}-blink 1.4s ease-in-out infinite`, inner);
  let s = top(c, t, H);
  PS.forEach((v) => { s += when(v, put(c, 80, 178, t.lead[v], 1040, 28, 1, 0, { fill: C.fg })); });
  // the grid: three rooms by four slots
  const CX = (j) => 278 + j * 208; const RY = (r) => 326 + r * 126; const BW = 200; const BH = 112;
  s += rect(c, 80, 206, 1040, 520, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 254, t.day, 40, { size: 30, fill: C.fg, weight: 500 });
  t.slots.forEach((l, j) => { s += mid(c, CX(j) + BW / 2, 304, l, 5, { fill: C.fg55 }); });
  t.rooms.forEach((l, r) => {
    s += one(c, 104, RY(r) + 66, l, 11, { fill: C.fg, weight: 500 });
    t.slots.forEach((_, j) => { s += rect(c, CX(j), RY(r), BW, BH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }); });
  });
  const block = (r, j, [course, who], col, o = {}) => rect(c, CX(j), RY(r), BW, BH, { fill: PANEL, stroke: 'none', r: 12 })
    + rect(c, CX(j), RY(r), BW, BH, { fill: tint(col, o.ghost ? 0.04 : 0.16), stroke: o.edge || col, sw: o.sw || 2, r: 12, dash: o.ghost ? '6 6' : '' })
    + one(c, CX(j) + 14, RY(r) + 46, course, 13, { fill: o.ghost ? C.fg55 : C.fg, weight: 500 }) + one(c, CX(j) + 14, RY(r) + 88, who, 13, { fill: o.whoCol || C.fg70, weight: o.whoCol ? 500 : 300 });
  const B = t.blocks;
  s += block(0, 2, B.a2, LIME) + block(1, 0, B.b0, LILAC) + block(2, 1, B.c1, TEAL) + block(2, 3, B.c3, CORAL);
  s += when(['ok', 'salle', 'deplacee'], block(0, 0, B.a0, SKY));
  s += when(['ok', 'formateur'], block(1, 2, B.b2, SKY));
  // same room, same time: the cell splits in two, room C is suggested
  const xs = CX(2); const ys = RY(1);
  s += when('salle', rect(c, xs, ys, BW, BH, { fill: PANEL, stroke: 'none', r: 12 }) + rect(c, xs, ys, BW, 52, { fill: tint(SKY, 0.16), stroke: SKY, sw: 2, r: 10 }) + one(c, xs + 16, ys + 36, B.b2[0], 13, { fill: C.fg, weight: 500 })
    + blink(rect(c, xs, ys + 60, BW, 52, { fill: tint(ROSE, 0.18), stroke: ROSE, sw: 3, r: 10, dash: '7 5' }) + one(c, xs + 16, ys + 96, B.extraSalle, 13, { fill: ROSE, weight: 500 }))
    + rect(c, xs - 6, ys - 6, BW + 12, BH + 12, { fill: 'none', stroke: ROSE, sw: 3, r: 16 })
    + rect(c, CX(2), RY(2), BW, BH, { fill: tint(GOLD, 0.1), stroke: GOLD, sw: 3, r: 12 }) + one(c, CX(2) + 16, RY(2) + 46, t.free, 13, { fill: GOLD, weight: 500 }) + one(c, CX(2) + 16, RY(2) + 88, t.proposed, 13, { fill: GOLD }), ' data-conflict="room"');
  // a trainer in two places: both sessions turn red, joined on the side
  s += when('formateur', block(0, 0, [B.a0[0], t.twice], SKY, { edge: ROSE, sw: 3, whoCol: ROSE }) + blink(block(2, 0, [B.extraForm[0], t.twice], ROSE, { edge: ROSE, sw: 3, whoCol: ROSE }))
    + path(c, [[CX(0) - 4, RY(0) + 56], [256, RY(0) + 56], [256, RY(2) + 56], [CX(0) - 4, RY(2) + 56]], ROSE, 3, ' stroke-dasharray="6 6"') + circle(c, 256, RY(1) + 56, 7, { fill: ROSE }), ' data-conflict="trainer"');
  // a session moved: a ghost stays behind, the new slot is outlined in gold
  s += when('deplacee', block(1, 2, [B.b2[0], t.was], STEEL, { ghost: true, edge: STEEL })
    + mv(P, `${P}-run 1.2s linear infinite`, path(c, [[CX(2) + 98, RY(1) - 7], [CX(3) + 98, RY(1) - 7]], GOLD, 3, ' stroke-dasharray="10 6"')) + path(c, [[CX(3) + 86, RY(1) - 15], [CX(3) + 98, RY(1) - 7], [CX(3) + 86, RY(1) + 1]], GOLD, 3)
    + block(1, 3, B.b2, GOLD, { edge: GOLD, sw: 3 }), ' data-moved="14:00-16:00"');
  // what the software says
  s += rect(c, 80, 750, 1040, 300, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 796, t.verdictTitle, 30, { size: 30, fill: C.fg, weight: 500 });
  PS.forEach((v) => {
    const col = P_COL[v];
    let g = rect(c, 836, 768, 260, 46, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 23 }) + mid(c, 966, 801, t.verdict[v], 18, { fill: col, weight: 500 });
    t.lines[v].forEach((l, k) => { g += circle(c, 114, 857 + k * 62, 7, { fill: k ? STEEL : col }) + one(c, 134, 866 + k * 62, l, 70, { fill: k ? C.fg : col, weight: k ? 300 : 500 }); });
    s += when(v, g);
  });
  s += foot(c, t, 1050 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. attendance, and the centre's rule for the attestation ─────────────
export const KEYS = SESSIONS.map((_, i) => `s${i + 1}`);
export const K_ON = ['s1', 's2', 's3', 's5', 's6'];
export function presences(t, rtl, on0 = K_ON) {
  const c = ctx(rtl); const P = 'cfr'; const H = 1150;
  const st0 = Object.fromEntries(KEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  // one class per count: every combination of the eight sessions, sorted by how many are ticked
  const buckets = KEYS.map(() => []).concat([[]]);
  for (let m = 0; m < 1 << KEYS.length; m += 1) {
    const on = KEYS.filter((_, i) => m & (1 << i)); const off = KEYS.filter((k) => !on.includes(k));
    buckets[on.length].push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${P}-n${on.length}`);
  }
  buckets.forEach((sels) => css.push(`${sels.join(',')}{opacity:1}`));
  const count = (ns, inner, extra = '') => `<g class="${P}-f ${P}-hid ${ns.map((n) => `${P}-n${n}`).join(' ')}"${extra} opacity="${ns.includes(on0.length) ? 1 : 0}">${inner}</g>`;
  const ALL = KEYS.map((_, i) => i).concat([KEYS.length]);
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the learner
  s += rect(c, 80, 206, 1040, 84, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + learner(c, 120, 250, TEAL, 1.1) + one(c, 156, 260, t.learner, 44, { size: 30, fill: C.fg, weight: 500 });
  s += say(c, 1096, 260, t.ended, { size: 28, fill: C.fg55, anchor: 'end' });
  // eight session tiles
  const TY = 314; const TW = 124; const TH = 186;
  KEYS.forEach((key, i) => {
    const x = 80 + i * 130; const cx = x + TW / 2;
    s += rect(c, x, TY, TW, TH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + mid(c, cx, TY + 42, t.tile(i), 6, { fill: C.fg70, weight: 500 }) + mid(c, cx, TY + 82, fig(c, SESSIONS[i]), 5, { fill: C.fg55 });
    s += state([], [key], cross(c, cx, TY + 122, ROSE) + mid(c, cx, TY + 168, t.absent, 8, { fill: ROSE }), ` data-session="${key}" data-present="0"`);
    s += state([key], [], rect(c, x, TY, TW, TH, { fill: tint(TEAL, 0.14), stroke: TEAL, sw: 2, r: 12 }) + mid(c, cx, TY + 42, t.tile(i), 6, { fill: C.fg, weight: 500 }) + mid(c, cx, TY + 82, fig(c, SESSIONS[i]), 5, { fill: C.fg70 })
      + circle(c, cx, TY + 122, 20, { fill: LIME }) + tick(c, cx, TY + 122, DEEP, 4, 0.75) + mid(c, cx, TY + 168, t.present, 8, { fill: TEAL, weight: 500 }), ` data-session="${key}" data-present="1"`);
  });
  // the count, the bar of eight cells and the centre's rule
  s += rect(c, 80, 524, 1040, 240, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + seg(c, 320, 548, 320, 740, EDGE, 2);
  ALL.forEach((n) => { s += count([n], say(c, 200, 640, c.rtl ? `${iso(n)} من ${iso(8)}` : `${n} / 8`, { size: c.rtl ? 56 : 64, font: c.rtl ? 'sans' : 'serif', fill: n >= RULE ? LIME : GOLD, anchor: 'middle' }), ` data-attended="${n}"`); });
  s += mid(c, 200, 700, t.countLabel, 15, { fill: C.fg55 });
  const BX = (j) => 352 + j * 93;
  KEYS.forEach((_, j) => {
    s += rect(c, BX(j), 560, 85, 60, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 });
    s += count(ALL.filter((n) => n > j), rect(c, BX(j), 560, 85, 60, { fill: tint(j < RULE ? TEAL : LIME, 0.4), stroke: j < RULE ? TEAL : LIME, sw: 2, r: 8 }));
  });
  const RX0 = BX(RULE) - 4;
  s += seg(c, RX0, 546, RX0, 634, GOLD, 4) + mid(c, RX0, 670, t.ruleMark, 20, { fill: GOLD, weight: 500 });
  ALL.forEach((n) => { s += count([n], one(c, 352, 734, t.hours(n), 40, { fill: C.fg })); });
  // the decision for the attestation
  s += rect(c, 80, 788, 1040, 220, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + sheet(c, 160, 892, tint(MIST, 0.35), 1.3);
  ALL.forEach((n) => {
    const ok = n >= RULE; const lines = ok ? t.yes(n) : t.no(n); const col = ok ? LIME : ROSE;
    let g = ok ? sheet(c, 160, 892, LIME, 1.3) : noEntry(c, 198, 930, ROSE, 20);
    lines.forEach((l, k) => { g += one(c, 250, 852 + k * 58, l, 61, { fill: k ? C.fg : col, weight: k ? 300 : 500 }); });
    s += count([n], g, ` data-attestation="${ok ? 'yes' : 'no'}"`);
  });
  s += foot(c, t, 1008 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the attestation comes from the record ──────────────────────────────
export function attestation(t, rtl) {
  const c = ctx(rtl); const P = 'cfa'; const H = 1270; const T = 14;
  const keys = [`@keyframes ${P}-scan{0%,100%{transform:translateY(0);opacity:.9}50%{transform:translateY(116px);opacity:.9}}`, `@keyframes ${P}-run{to{stroke-dashoffset:-28}}`];
  const at = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,94%{opacity:1}97%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  const glow = (name, a) => { keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 2}%,${a + 9}%{opacity:1}${a + 12}%,100%{opacity:0}}`); return `${P}-${name} ${T}s linear infinite`; };
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the learner's record
  s += rect(c, 80, 206, 470, 570, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 252, t.fileTitle, 28, { size: 30, fill: C.fg, weight: 500 });
  t.fields.forEach(([label, value], k) => {
    const y = 278 + k * 86;
    s += rect(c, 96, y, 438, 78, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + one(c, 112, y + 32, label, 30, { fill: C.fg55 }) + one(c, 112, y + 66, value, 30, { fill: C.fg, weight: 500 });
    if (k === 0) s += circle(c, 506, y + 56, 13, { fill: LIME }) + tick(c, 506, y + 56, DEEP, 3, 0.5);
    s += mv(P, glow(`g${k}`, 6 + k * 10), rect(c, 96, y, 438, 78, { fill: 'none', stroke: GOLD, sw: 3, r: 10 }));
    s += mv(P, glow(`a${k}`, 7 + k * 10), mv(P, `${P}-run 1s linear infinite`, path(c, [[540, y + 39], [586, y + 39]], GOLD, 3, ' stroke-dasharray="7 7"')));
  });
  s += circle(c, 114, 742, 13, { fill: LIME }) + tick(c, 114, 742, DEEP, 3, 0.5) + one(c, 140, 752, t.rule, 28, { fill: LIME, weight: 500 });
  // the attestation, field by field
  const DX = 855;
  s += rect(c, 590, 206, 530, 570, { fill: DEEP, stroke: GOLD, sw: 3, r: 6 }) + rect(c, 604, 220, 502, 542, { fill: 'none', stroke: tint(GOLD, 0.45), sw: 1.5, r: 4 });
  s += say(c, DX, 284, t.docTitle, { size: 40, font: 'serif', fill: GOLD, anchor: 'middle' });
  const D = t.doc;
  s += mv(P, at('d0', 10), mid(c, DX, 336, D[0], 30, { fill: C.fg55 }) + say(c, DX, 390, D[1], { size: 44, font: 'serif', fill: C.fg, anchor: 'middle' }));
  s += mv(P, at('d1', 20), mid(c, DX, 438, D[2], 30, { fill: C.fg55 }) + mid(c, DX, 484, D[3], 24, { size: 34, fill: C.fg, weight: 500 }));
  s += mv(P, at('d2', 30), mid(c, DX, 532, D[4], 34, { fill: C.fg70 }));
  s += mv(P, at('d3', 54), mid(c, DX, 576, D[5], 30, { fill: C.fg55 }) + qr(c, 630, 614, 116, null)
    + one(c, 774, 646, t.codeLabel, 23, { fill: C.fg55 }) + one(c, 774, 692, t.code, 14, { size: 34, font: 'mono', fill: GOLD, weight: 600 }) + one(c, 774, 736, t.issued, 23, { fill: C.fg70 }));
  s += `<g class="${P}-mv" opacity="0" style="animation:${P}-scan 2.6s ease-in-out infinite">${seg(c, 622, 612, 754, 612, GOLD, 3)}</g>`;
  // a phone reads the QR code
  s += rect(c, 80, 800, 1040, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += rect(c, 112, 826, 140, 278, { fill: DEEP, stroke: STEEL, sw: 3, r: 24 }) + seg(c, 162, 842, 202, 842, STEEL, 4) + rect(c, 124, 858, 116, 222, { fill: PANEL, stroke: 'none', r: 10 });
  s += mv(P, at('ph', 66), circle(c, 182, 930, 28, { fill: LIME }) + tick(c, 182, 930, DEEP, 5, 1) + [988, 1014, 1040].map((y, k) => rect(c, 140, y, k === 1 ? 64 : 84, 10, { fill: tint(MIST, 0.5), stroke: 'none', r: 5 })).join(''));
  s += one(c, 290, 852, t.scanTitle, 58, { fill: C.fg70 });
  s += mv(P, at('res', 70), rect(c, 290, 876, 806, 172, { fill: tint(LIME, 0.08), stroke: LIME, sw: 2, r: 14 }) + one(c, 316, 928, t.result[0], 36, { size: 32, fill: LIME, weight: 600 })
    + one(c, 316, 978, t.result[1], 56, { fill: C.fg }) + one(c, 316, 1024, t.result[2], 56, { fill: C.fg70 }), '', ' data-verification="valid"');
  s += circle(c, 300, 1083, 7, { fill: ROSE }) + one(c, 320, 1092, t.unknown, 56, { fill: C.fg55 });
  s += foot(c, t, 1130 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function ouvertureControls(locale) {
  const t = words(locale).ouverture;
  return { type: 'range', label: t.label, min: 0, max: MAX_REG, step: 1, default: O_DEF, format: (v) => t.format(v), readout: (v) => t.say(v) };
}
export function planningControls(locale) {
  const t = words(locale).planning;
  return { type: 'choice', label: t.label, default: P_DEF, options: PS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function presencesControls(locale) {
  const t = words(locale).presences;
  return { type: 'toggles', label: t.label, options: KEYS.map((value, i) => ({ value, label: t.options[i], on: K_ON.includes(value) })), readout: (st) => t.say(st, KEYS) };
}
