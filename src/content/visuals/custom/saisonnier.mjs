// Bespoke animated figures for the 2027 post "Logiciel location saisonnière en Algérie" (a holiday rental and concierge
// tool where each property has one calendar shared by every channel, and where everything between two guests is a
// task: cleaning, keys, the guest's link, the check-out inventory and the owner's statement; and how it is built).
//  coverArt():   the cover; a strip of seven nights where a direct request is confirmed and a second request for the
//                same nights hits a blinking lock, a property card whose three tasks tick one by one before "ready",
//                and the guest's phone with the welcome booklet.
//  parcours():   seven stations on a snake-shaped track (enquiry, booking, preparation, arrival, stay, departure, owner
//                statement) with a dotted loop back to the start; each station lights up in turn while the record card
//                underneath shows what the booking holds at that moment. Same keyframes for both, so they stay in step.
//  calendrier(): reader-driven choice (data-choice): fourteen nights of one property in four lanes (calendar, direct
//                requests, platform side, cleaning); two requests for the same nights (the second refused by the lock),
//                a platform booking imported late through an iCal link (overlap flagged), or a same-day departure and
//                arrival (cleaning window flagged). Under it, what the software does, step by step.
//  rotation():   reader-driven range (data-v, 1 to 8 departures on the same day): three cleaning teams on a time grid
//                from 11:00 to 17:00, two hours per property, arrivals at 15:00; eight property tiles (ready / late /
//                no departure) and three counters. Counts = rtally(v).
//  arrivee():    the guest's link on a phone, four screens in turn (arrival instructions, welcome booklet, check-in
//                inventory with photos and an on-screen signature, a message answered from the booklet); on one side
//                the guest's four steps, on the other what the manager's log shows, entry by entry.
//  releve():     reader-driven toggles (data-t-*): six sections of an owner's monthly statement (nights booked,
//                bookings by channel, commission line, expenses with receipts, incidents, next month); the PDF preview
//                fills in or shows "hidden"; a count per number of sections (every combination of :not() selectors).
//                No amount of money anywhere: bars and "—" placeholders only.
// Every count, code, time and night is a constructed example. Coordinates are logical and mirrored for Arabic.
// Animation is CSS only. A state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own
// (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './saisonnier-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#10151C';
const DEEP = '#05070B';
const BODY = '#1A212A';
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
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;
const phone = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: BODY, stroke: STEEL, sw: 3, r: 30 }) + rect(c, x + 14, y + 18, w - 28, h - 36, { fill: DEEP, stroke: EDGE, sw: 2, r: 18 });
// a padlock centred on (x, y)
const lock = (c, x, y, col, k = 1) => path(c, [[x - 9 * k, y - 4 * k], ...arc(x, y - 4 * k, 9 * k, 180, 0, 10).slice(1), [x + 9 * k, y - 4 * k]], col, 3) + rect(c, x - 14 * k, y - 4 * k, 28 * k, 22 * k, { fill: col, stroke: 'none', r: 4 });
// a small camera centred on (x, y)
const camera = (c, x, y, col) => rect(c, x - 18, y - 10, 36, 24, { fill: 'none', stroke: col, sw: 3, r: 5 }) + rect(c, x - 8, y - 16, 16, 6, { fill: col, stroke: 'none', r: 2 }) + circle(c, x, y + 2, 7, { fill: 'none', stroke: col, sw: 3 });
// one window of a cycle of n states (state i visible from i/n to (i+1)/n), the first one wrapping round
const win = (i, n) => {
  const a = (i / n) * 100; const b = ((i + 1) / n) * 100;
  if (i === 0) return `0%,${(b - 0.8).toFixed(2)}%{opacity:1}${b.toFixed(2)}%,99.40%{opacity:0}100%{opacity:1}`;
  return `0%,${a.toFixed(2)}%{opacity:0}${(a + 0.8).toFixed(2)}%,${Math.min(99.4, b - 0.8).toFixed(2)}%{opacity:1}${Math.min(100, b).toFixed(2)}%,100%{opacity:0}`;
};
// from state i of n to the end of the cycle (a log that grows)
const from = (i, n) => {
  const a = (i / n) * 100;
  if (i === 0) return '0%,99.40%{opacity:1}100%{opacity:0}';
  return `0%,${a.toFixed(2)}%{opacity:0}${(a + 0.8).toFixed(2)}%,99.40%{opacity:1}100%{opacity:0}`;
};

// the seven station pictograms, centred on (x, y)
const ICON = {
  demande: (c, x, y, col) => rect(c, x - 22, y - 20, 44, 30, { fill: 'none', stroke: col, sw: 3, r: 7 }) + path(c, [[x - 10, y + 10], [x - 16, y + 22], [x - 1, y + 10]], col, 3) + [-9, 0, 9].map((d) => circle(c, x + d, y - 5, 2.6, { fill: col })).join(''),
  resa: (c, x, y, col) => rect(c, x - 22, y - 18, 44, 40, { fill: 'none', stroke: col, sw: 3, r: 5 }) + seg(c, x - 22, y - 6, x + 22, y - 6, col, 3) + seg(c, x - 10, y - 24, x - 10, y - 14, col, 3) + seg(c, x + 10, y - 24, x + 10, y - 14, col, 3) + tick(c, x, y + 8, col, 3, 0.6),
  prep: (c, x, y, col) => rect(c, x - 16, y - 22, 32, 44, { fill: 'none', stroke: col, sw: 3, r: 4 }) + [-8, 2, 12].map((d) => seg(c, x - 7, y + d, x + 9, y + d, col, 3) + circle(c, x - 11, y + d, 1.8, { fill: col })).join(''),
  arrivee: (c, x, y, col) => circle(c, x - 10, y, 10, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x, y, x + 22, y, col, 3) + seg(c, x + 15, y, x + 15, y + 8, col, 3) + seg(c, x + 22, y, x + 22, y + 9, col, 3),
  sejour: (c, x, y, col) => path(c, [[x - 24, y], [x, y - 22], [x + 24, y]], col, 3) + rect(c, x - 16, y - 2, 32, 24, { fill: 'none', stroke: col, sw: 3, r: 3 }) + rect(c, x - 5, y + 8, 10, 14, { fill: col, stroke: 'none', r: 2 }),
  depart: (c, x, y, col) => rect(c, x - 20, y - 22, 22, 44, { fill: 'none', stroke: col, sw: 3, r: 3 }) + seg(c, x - 2, y, x + 22, y, col, 3) + path(c, [[x + 14, y - 8], [x + 22, y], [x + 14, y + 8]], col, 3),
  releve: (c, x, y, col) => rect(c, x - 16, y - 22, 32, 44, { fill: 'none', stroke: col, sw: 3, r: 4 }) + seg(c, x - 8, y + 12, x - 8, y + 2, col, 4) + seg(c, x, y + 12, x, y - 8, col, 4) + seg(c, x + 8, y + 12, x + 8, y - 2, col, 4),
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ss0'; const H = 670; const T = 9;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`];
  const at = (name, a) => keys.push(`@keyframes ${P}-${name}{0%,${a}%{opacity:0}${a + 3}%,92%{opacity:1}97%,100%{opacity:0}}`);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // seven nights; a direct request is confirmed, a second one for the same nights meets the lock
  const cx = (i) => 80 + i * 58;
  s += rect(c, 80, 384, 150, 44, { fill: tint(TEAL, 0.12), stroke: TEAL, sw: 2, r: 22 }) + mid(c, 155, 415, t.direct, 9, { fill: TEAL, weight: 500 });
  s += rect(c, 290, 384, 196, 44, { fill: tint(LILAC, 0.12), stroke: LILAC, sw: 2, r: 22 }) + mid(c, 388, 415, t.platform, 12, { fill: LILAC, weight: 500 });
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 160, 434, 250, 466, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 384, 434, 352, 466, LILAC, 4, ' stroke-dasharray="8 6"'));
  for (let i = 0; i < 7; i += 1) {
    s += rect(c, cx(i), 470, 52, 60, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 });
    if (i >= 2 && i <= 4) { at(`n${i}`, 8 + (i - 2) * 6); s += mv(P, `${P}-n${i} ${T}s ease-out infinite`, rect(c, cx(i), 470, 52, 60, { fill: tint(TEAL, 0.3), stroke: TEAL, sw: 2, r: 8 })); }
    s += mid(c, cx(i) + 26, 510, fig(c, 9 + i), 2, { fill: C.fg70 });
  }
  at('lk', 34);
  s += mv(P, `${P}-lk ${T}s ease-out infinite`, `<g class="${P}-mv" style="animation:${P}-blink 1.2s ease-in-out infinite">${circle(c, 352, 454, 20, { fill: DEEP, stroke: ROSE, sw: 3 }) + lock(c, 352, 454, ROSE, 0.55)}</g>`);
  s += one(c, 80, 580, t.ok, 26, { fill: TEAL }) + mv(P, `${P}-lk ${T}s ease-out infinite`, one(c, 80, 620, t.refused, 26, { fill: ROSE }));
  // the property: three tasks, then "ready"
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 494, 500, 524, 500, GOLD, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, 530, 396, 320, 254, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 554, 438, t.card, 18, { fill: C.fg, weight: 500 });
  t.tasks.forEach((l, k) => {
    const y = 490 + k * 44;
    s += circle(c, 566, y - 9, 14, { fill: 'none', stroke: EDGE, sw: 3 }) + one(c, 592, y, l, 15, { fill: C.fg70 });
    at(`t${k}`, 44 + k * 10);
    s += mv(P, `${P}-t${k} ${T}s ease-out infinite`, circle(c, 566, y - 9, 14, { fill: LIME }) + tick(c, 566, y - 9, DEEP, 3, 0.5));
  });
  at('rd', 76);
  s += rect(c, 554, 592, 272, 44, { fill: 'none', stroke: EDGE, sw: 2, r: 22, dash: '6 6' }) + mv(P, `${P}-rd ${T}s ease-out infinite`, rect(c, 554, 592, 272, 44, { fill: tint(LIME, 0.2), stroke: LIME, sw: 2, r: 22 }) + mid(c, 690, 623, t.ready, 16, { fill: LIME, weight: 500 }));
  // the guest's phone
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 856, 520, 878, 520, GOLD, 4, ' stroke-dasharray="8 6"'));
  s += phone(c, 884, 384, 226, 270) + mid(c, 997, 440, t.phone, 11, { fill: C.fg, weight: 500 });
  t.items.forEach((l, k) => {
    const y = 494 + k * 46;
    s += rect(c, 912, y - 24, 30, 30, { fill: tint([GOLD, SKY, LIME][k], 0.2), stroke: [GOLD, SKY, LIME][k], sw: 2, r: 7 }) + one(c, 954, y, l, 9, { fill: C.fg70 });
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. from enquiry to the owner's statement ──────────────────────────────
export const STEPS = ['demande', 'resa', 'prep', 'arrivee', 'sejour', 'depart', 'releve'];
const STC = [SKY, TEAL, LIME, GOLD, LILAC, CORAL, MIST];
const NODE = [[200, 310], [440, 310], [680, 310], [920, 310], [920, 490], [680, 490], [440, 490]];
const STILL_P = 1; // the station shown in the JPG and with reduced motion

export function parcours(t, rtl) {
  const c = ctx(rtl); const P = 'ssp'; const H = 1150; const N = STEPS.length; const T = 21;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-48}}`];
  for (let i = 0; i < N; i += 1) keys.push(`@keyframes ${P}-w${i}{${win(i, N)}}`);
  const on = (i, inner) => `<g class="${P}-mv" style="animation:${P}-w${i} ${T}s linear infinite" opacity="${i === STILL_P ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the track: four stations across, down, three back, and a loop to the start
  s += rect(c, 80, 206, 1040, 400, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const track = [[200, 310], [1040, 310], [1040, 490], [440, 490]];
  s += path(c, track, EDGE, 6) + mv(P, `${P}-run 1.6s linear infinite`, path(c, track, tint(GOLD, 0.7), 4, ' stroke-dasharray="14 10"'));
  s += path(c, [[402, 490], [120, 490], [120, 310], [162, 310]], tint(MIST, 0.4), 3, ' stroke-dasharray="3 10"');
  s += put(c, 150, 400, t.loop, 230, 28, 2, 36, { fill: C.fg55 });
  STEPS.forEach((k, i) => {
    const [x, y] = NODE[i]; const col = STC[i]; const ly = y < 400 ? y - 60 : y + 76;
    s += circle(c, x, y, 38, { fill: DEEP, stroke: EDGE, sw: 3 }) + ICON[k](c, x, y, tint(MIST, 0.6)) + mid(c, x, ly, t.stages[i], 15, { fill: C.fg70, weight: 500 });
    s += on(i, circle(c, x, y, 38, { fill: tint(col, 0.2), stroke: col, sw: 4 }) + circle(c, x, y, 50, { fill: 'none', stroke: col, sw: 3 }) + ICON[k](c, x, y, col) + mid(c, x, ly, t.stages[i], 15, { fill: col, weight: 500 }));
  });
  // what the booking record holds at each station
  s += rect(c, 80, 630, 1040, 390, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  t.cards.forEach((card, i) => {
    const col = STC[i];
    let g = rect(c, 80, 630, 12, 390, { fill: col, stroke: 'none', r: 6 }) + one(c, 116, 684, card.title, 58, { size: 30, fill: C.fg, weight: 500 });
    card.rows.forEach(([a, b], k) => {
      const y = 748 + k * 54;
      g += circle(c, 126, y - 9, 6, { fill: col }) + one(c, 146, y, a, 24, { fill: C.fg55 }) + one(c, 520, y, b, 40, { fill: C.fg });
    });
    g += rect(c, 116, 952, 820, 50, { fill: tint(col, 0.14), stroke: col, sw: 2, r: 25 }) + mid(c, 526, 986, card.badge, 54, { fill: col, weight: 500 });
    s += on(i, g);
  });
  s += foot(c, t, 1020 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one property's calendar, fed by every channel ──────────────────────
export const SITS = ['double', 'import', 'rotation'];
const S_DEF = 'double';
const X0 = 300; const CW = 56;
const colX = (n) => X0 + (n - 1) * CW;
const LANES = { cal: [286, 76], direct: [392, 60], plat: [476, 60], menage: [560, 60] };

export function calendrier(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'ssc'; const H = 1130;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-in{0%,25%{opacity:0}35%,100%{opacity:1}}`];
  SITS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  const bar = (lane, a, b, col, label, o = {}) => {
    const [y, h] = LANES[lane]; const x = colX(a) + 3; const w = (b - a + 1) * CW - 6;
    return (o.solid ? rect(c, x, y + 5, w, h - 10, { fill: PANEL, stroke: 'none', r: 8 }) : '')
      + rect(c, x, y + 5, w, h - 10, { fill: o.hollow ? 'none' : tint(col, 0.24), stroke: col, sw: o.sw || 2, r: 8, dash: o.dash || '' })
      + (label ? mid(c, x + w / 2 + (o.shift || 0), y + h / 2 + 10, label, Math.floor(w / 15), { fill: o.lc || C.fg, weight: 500 }) : '');
  };
  const chore = (n, col) => { const [y] = LANES.menage; return rect(c, colX(n) + 6, y + 8, CW - 12, 44, { fill: tint(col, 0.22), stroke: col, sw: 2, r: 8 }) + tick(c, colX(n) + CW / 2, y + 30, col, 3, 0.6); };
  let s = top(c, t, H);
  SITS.forEach((v, k) => { s += when(v, put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg })); });
  // the grid: fourteen nights, four lanes
  s += rect(c, 80, 206, 1040, 470, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += one(c, 104, 262, t.nights, 12, { fill: C.fg55 });
  for (let n = 1; n <= 14; n += 1) {
    s += mid(c, colX(n) + CW / 2, 262, fig(c, n), 2, { fill: C.fg55 });
    s += rect(c, colX(n), 280, CW, 346, { fill: 'none', stroke: tint(MIST, 0.08), sw: 1 });
  }
  Object.entries(LANES).forEach(([k, [y, h]]) => { s += one(c, 104, y + h / 2 + 10, t.lanes[k], 12, { fill: k === 'cal' ? C.fg : C.fg70, weight: k === 'cal' ? 500 : 300 }); });
  s += seg(c, 104, 376, 1090, 376, EDGE, 2);
  // bookings already in the calendar, and the cleaning after each departure
  s += bar('cal', 1, 3, SKY, 'R-12') + bar('cal', 7, 9, LILAC, 'R-15') + chore(4, TEAL) + chore(10, TEAL);
  s += one(c, 104, 652, t.legend, 66, { fill: C.fg55 });
  // two requests for the same nights
  s += when('double', bar('direct', 11, 13, TEAL, fig(c, '10:02'))
    + mv(P, `${P}-in 5s ease-out infinite`, bar('cal', 11, 13, TEAL, 'R-21', { solid: true }) + chore(14, TEAL))
    + mv(P, `${P}-blink 1.4s ease-in-out infinite`, bar('plat', 12, 14, ROSE, fig(c, '10:03'), { hollow: true, dash: '7 6', sw: 3, lc: ROSE, shift: 18 }))
    + lock(c, colX(12) + 26, LANES.plat[0] + 30, ROSE, 0.62), ' data-situation="double" data-confirmed="R-21 nights 11-13" data-refused="nights 12-14"');
  // a platform booking imported late
  s += when('import', bar('plat', 4, 6, LILAC, `iCal ${fig(c, '10:40')}`, { dash: '7 6' })
    + bar('direct', 5, 6, GOLD, fig(c, '10:20'))
    + bar('cal', 5, 6, GOLD, 'R-22', { solid: true }) + bar('cal', 4, 6, LILAC, '', { hollow: true, dash: '7 6', sw: 3 })
    + mv(P, `${P}-blink 1.2s ease-in-out infinite`, rect(c, colX(5) - 2, LANES.cal[0] - 2, 2 * CW + 4, LANES.cal[1] + 4, { fill: 'none', stroke: ROSE, sw: 4, r: 10 })), ' data-situation="import" data-overlap="nights 5-6"');
  // a departure and an arrival on the same day
  s += when('rotation', bar('direct', 10, 12, TEAL, fig(c, '09:15'))
    + bar('cal', 10, 12, TEAL, 'R-23', { solid: true }) + chore(13, TEAL) + chore(10, GOLD)
    + seg(c, colX(10), 280, colX(10), 626, GOLD, 4, ' stroke-dasharray="8 6"')
    + mv(P, `${P}-blink 1.4s ease-in-out infinite`, rect(c, colX(10) + 1, LANES.menage[0] + 2, CW - 2, 56, { fill: 'none', stroke: GOLD, sw: 4, r: 11 })), ' data-situation="rotation" data-day="10" data-window="11:00-15:00"');
  // what the software does
  const BY = 700;
  s += rect(c, 80, BY, 1040, 300, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, BY + 46, t.doTitle, 60, { fill: C.fg, weight: 500 });
  const STEPC = { double: [TEAL, ROSE, GOLD], import: [LILAC, GOLD, ROSE], rotation: [CORAL, LIME, GOLD] };
  SITS.forEach((v) => {
    let g = '';
    t.steps[v].forEach(([badge, txt], i) => {
      const y = BY + 76 + i * 72; const col = STEPC[v][i];
      g += rect(c, 104, y, 150, 52, { fill: tint(col, 0.14), stroke: col, sw: 2, r: 26 }) + mid(c, 179, y + 36, /\d/.test(badge) ? fig(c, badge) : badge, 9, { fill: col, weight: 500 }) + put(c, 276, y + 36, txt, 820, 28, 1, 0, { fill: C.fg });
    });
    s += when(v, g);
  });
  s += foot(c, t, BY + 300 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the day of rotations: departures against cleaning teams ────────────
export const TEAMS = 3;
export const CAP = 6; // two properties per team between 11:00 and 15:00 (constructed: two hours each)
export const DEP_MAX = 8;
const R_DEF = 7;
export const VS = Array.from({ length: DEP_MAX }, (_, i) => i + 1);
export const rtally = (v) => ({ dep: v, ready: Math.min(v, CAP), late: Math.max(0, v - CAP) });
const HX = (h) => 300 + (h - 11) * 130;
const DONE = ['13:00', '15:00', '17:00'];

export function rotation(t, rtl, v0 = R_DEF) {
  const c = ctx(rtl); const P = 'ssr'; const H = 1290;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  VS.forEach((v) => { const k = rtally(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-departures="${v}" data-ready="${k.ready}" data-late="${k.late}" data-constructed-example="1"`); });
  // the time grid
  s += rect(c, 80, 206, 1040, 420, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 250, t.gridTitle, 62, { fill: C.fg, weight: 500 });
  for (let h = 11; h <= 17; h += 1) s += mid(c, HX(h), 296, fig(c, `${h}:00`), 5, { fill: C.fg55 }) + seg(c, HX(h), 306, HX(h), 584, tint(MIST, 0.1), 1);
  for (let k = 0; k < TEAMS; k += 1) {
    const y = 316 + k * 90;
    s += one(c, 104, y + 48, t.team(k + 1), 12, { fill: C.fg70 }) + rect(c, HX(11), y, HX(17) - HX(11), 76, { fill: 'none', stroke: tint(MIST, 0.12), sw: 1, r: 10, dash: '4 6' });
  }
  s += rect(c, HX(15), 306, HX(17) - HX(15), 278, { fill: tint(ROSE, 0.05), stroke: 'none' });
  for (let j = 0; j < DEP_MAX; j += 1) {
    const team = j % TEAMS; const slot = Math.floor(j / TEAMS); const late = slot >= 2; const col = late ? ROSE : TEAL;
    const x = HX(11 + 2 * slot) + 5; const y = 316 + team * 90 + 5;
    s += at(VS.filter((v) => v > j), rect(c, x, y, 250, 66, { fill: tint(col, 0.2), stroke: col, sw: 2, r: 10 }) + one(c, x + 18, y + 44, t.job(j + 1, late), 16, { fill: late ? ROSE : C.fg, weight: 500 }), ` data-property="L${j + 1}" data-team="${team + 1}" data-done="${DONE[slot]}"`);
  }
  s += seg(c, HX(15), 300, HX(15), 590, GOLD, 3, ' stroke-dasharray="8 6"') + mid(c, HX(15), 614, t.arrivals, 20, { fill: GOLD, weight: 500 });
  // the eight properties of the day
  s += rect(c, 80, 650, 1040, 230, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 694, t.tilesTitle, 62, { fill: C.fg, weight: 500 });
  for (let i = 0; i < DEP_MAX; i += 1) {
    const x = 100 + i * 127; const y = 714; const slot = Math.floor(i / TEAMS); const late = slot >= 2; const col = late ? ROSE : TEAL;
    s += rect(c, x, y, 117, 146, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' });
    s += at(VS.filter((v) => v <= i), mid(c, x + 58, y + 92, '—', 1, { fill: C.fg35 }));
    s += at(VS.filter((v) => v > i), rect(c, x, y, 117, 146, { fill: tint(col, 0.16), stroke: col, sw: 2, r: 12 }) + mid(c, x + 58, y + 88, late ? t.late : t.ready, 8, { fill: col, weight: 500 }) + mid(c, x + 58, y + 126, fig(c, DONE[slot]), 5, { fill: C.fg70 }));
    s += mid(c, x + 58, y + 42, fig(c, `L${i + 1}`), 3, { fill: C.fg, weight: 500 });
  }
  // three counters and what the manager reads
  const KY = 904;
  s += rect(c, 80, KY, 1040, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const KC = [MIST, TEAL, ROSE]; const KK = ['dep', 'ready', 'late'];
  KK.forEach((key, j) => {
    const x = 104 + j * 336; const y = KY + 20; const col = KC[j];
    s += rect(c, x, y, 316, 140, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 });
    VS.forEach((v) => { s += at([v], say(c, x + 158, y + 78, fig(c, rtally(v)[key]), { size: 56, font: 'serif', fill: col, anchor: 'middle' })); });
    if (key === 'late') s += at(VS.filter((v) => rtally(v).late > 0), mv(P, `${P}-blink 1.6s ease-in-out infinite`, rect(c, x - 7, y - 7, 330, 154, { fill: 'none', stroke: ROSE, sw: 4, r: 18 })));
    s += mid(c, x + 158, y + 120, t.kinds[j], 20, { fill: col });
  });
  VS.forEach((v) => { s += at([v], put(c, 104, KY + 214, t.mem(rtally(v)), 1000, 30, 1, 0, { fill: C.fg })); });
  s += foot(c, t, KY + 250 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the guest's link: four screens ─────────────────────────────────────
const SCOL = [SKY, GOLD, LIME, LILAC];
const STILL_A = 2;

export function arrivee(t, rtl) {
  const c = ctx(rtl); const P = 'ssa'; const H = 1100; const N = 4; const T = 16;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}`];
  for (let i = 0; i < N; i += 1) keys.push(`@keyframes ${P}-w${i}{${win(i, N)}}@keyframes ${P}-l${i}{${from(i, N)}}`);
  const on = (i, inner) => `<g class="${P}-mv" style="animation:${P}-w${i} ${T}s linear infinite" opacity="${i === STILL_A ? 1 : 0}">${inner}</g>`;
  const logged = (i, inner) => `<g class="${P}-mv" style="animation:${P}-l${i} ${T}s linear infinite" opacity="${i <= STILL_A ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the guest's side: four steps
  s += one(c, 80, 252, t.guestTitle, 20, { size: 30, fill: C.fg, weight: 500 });
  t.steps.forEach((l, i) => {
    const y = 300 + i * 160; const col = SCOL[i];
    s += rect(c, 80, y, 320, 130, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + circle(c, 122, y + 46, 22, { fill: 'none', stroke: EDGE, sw: 3 }) + mid(c, 122, y + 56, fig(c, i + 1), 1, { fill: C.fg55 }) + put(c, 160, y + 56, l, 220, 28, 2, 36, { fill: C.fg70 });
    s += on(i, rect(c, 80, y, 320, 130, { fill: tint(col, 0.12), stroke: col, sw: 3, r: 14 }) + circle(c, 122, y + 46, 22, { fill: col }) + mid(c, 122, y + 56, fig(c, i + 1), 1, { fill: DEEP, weight: 600 }) + put(c, 160, y + 56, l, 220, 28, 2, 36, { fill: C.fg }));
  });
  // the phone
  s += phone(c, 430, 206, 340, 760);
  const SX = 600;
  {
    // 0. arrival instructions
    const p = t.instr; let g = mid(c, SX, 292, p.title, 17, { size: 30, fill: SKY, weight: 500 });
    p.rows.forEach((l, k) => { const y = 370 + k * 76; g += circle(c, 474, y - 9, 8, { fill: SKY }) + one(c, 494, y, l, 17, { fill: C.fg }); });
    g += rect(c, 462, 676, 276, 236, { fill: BODY, stroke: EDGE, sw: 2, r: 12 });
    [720, 770, 820, 870].forEach((y) => { g += seg(c, 462, y, 738, y, tint(MIST, 0.12), 2); });
    [520, 600, 680].forEach((x) => { g += seg(c, x, 676, x, 912, tint(MIST, 0.12), 2); });
    g += path(c, [[478, 900], [560, 820], [640, 812], [690, 760]], tint(SKY, 0.8), 6) + circle(c, 690, 748, 16, { fill: SKY }) + circle(c, 690, 748, 6, { fill: DEEP });
    s += on(0, g);
  }
  {
    // 1. welcome booklet
    const p = t.book; let g = mid(c, SX, 292, p.title, 17, { size: 30, fill: GOLD, weight: 500 });
    const tiles = [[458, 330], [606, 330], [458, 506], [606, 506]];
    const ic = [
      (x, y) => path(c, arc(x, y + 14, 30, 140, 40, 10), GOLD, 4) + path(c, arc(x, y + 14, 18, 135, 45, 8), GOLD, 4) + circle(c, x, y + 14, 5, { fill: GOLD }),
      (x, y) => [-12, 0, 12].map((d) => circle(c, x - 18, y + d, 3, { fill: GOLD }) + seg(c, x - 8, y + d, x + 22, y + d, GOLD, 4)).join(''),
      (x, y) => rect(c, x - 22, y - 22, 44, 48, { fill: 'none', stroke: GOLD, sw: 3, r: 6 }) + circle(c, x, y + 6, 13, { fill: 'none', stroke: GOLD, sw: 3 }) + seg(c, x - 14, y - 12, x - 6, y - 12, GOLD, 3),
      (x, y) => rect(c, x - 14, y - 24, 28, 50, { fill: 'none', stroke: GOLD, sw: 3, r: 6 }) + seg(c, x - 5, y + 18, x + 5, y + 18, GOLD, 3),
    ];
    tiles.forEach(([x, y], k) => { g += rect(c, x, y, 136, 160, { fill: tint(GOLD, 0.08), stroke: GOLD, sw: 2, r: 14 }) + ic[k](x + 68, y + 62) + mid(c, x + 68, y + 136, p.tiles[k], 9, { fill: C.fg }); });
    g += put(c, 466, 726, p.note, 268, 28, 4, 38, { fill: C.fg70 });
    s += on(1, g);
  }
  {
    // 2. check-in inventory: photos and a signature
    const p = t.inv; let g = mid(c, SX, 292, p.title, 17, { size: 30, fill: LIME, weight: 500 });
    for (let k = 0; k < 6; k += 1) {
      const x = 462 + (k % 3) * 94; const y = 326 + Math.floor(k / 3) * 100;
      g += rect(c, x, y, 84, 88, { fill: BODY, stroke: EDGE, sw: 2, r: 10 }) + camera(c, x + 42, y + 44, tint(MIST, 0.5));
      const a = 52 + k * 2;
      keys.push(`@keyframes ${P}-k${k}{0%,${a}%{opacity:0}${a + 1}%,100%{opacity:1}}`);
      g += mv(P, `${P}-k${k} ${T}s linear infinite`, circle(c, x + 66, y + 18, 13, { fill: LIME }) + tick(c, x + 66, y + 18, DEEP, 3, 0.45));
    }
    g += one(c, 462, 564, p.photos, 18, { fill: C.fg70 });
    g += rect(c, 462, 590, 276, 170, { fill: BODY, stroke: EDGE, sw: 2, r: 12 }) + seg(c, 486, 724, 714, 724, tint(MIST, 0.3), 2);
    const sig = [[494, 700], [520, 650], [540, 700], [566, 640], [586, 706], [612, 662], [640, 690], [670, 650], [700, 688]];
    const L = 640;
    keys.push(`@keyframes ${P}-sig{0%,62%{stroke-dashoffset:${L}}72%,100%{stroke-dashoffset:0}}`);
    g += `<path class="${P}-mv" d="${pts(c, sig)}" fill="none" stroke="${LIME}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${L} ${L}" style="animation:${P}-sig ${T}s linear infinite"/>`;
    g += one(c, 462, 806, p.signed, 18, { fill: C.fg });
    g += rect(c, 462, 836, 276, 58, { fill: tint(LIME, 0.2), stroke: LIME, sw: 2, r: 29 }) + mid(c, SX, 875, p.send, 16, { fill: LIME, weight: 500 });
    s += on(2, g);
  }
  {
    // 3. a message at midnight, answered from the booklet
    const p = t.msg; let g = mid(c, SX, 292, p.title, 17, { size: 30, fill: LILAC, weight: 500 });
    g += rect(c, 534, 334, 204, 64, { fill: tint(LILAC, 0.22), stroke: LILAC, sw: 2, r: 18 }) + mid(c, 636, 376, p.ask, 12, { fill: C.fg }) + one(c, 534, 432, fig(c, '00:10'), 5, { fill: C.fg55 });
    g += rect(c, 462, 456, 256, 200, { fill: BODY, stroke: EDGE, sw: 2, r: 18 }) + put(c, 482, 500, p.answer, 222, 28, 4, 38, { fill: C.fg });
    g += rect(c, 462, 676, 256, 50, { fill: 'none', stroke: GOLD, sw: 2, r: 25, dash: '6 5' }) + mid(c, 590, 710, p.tag, 16, { fill: GOLD });
    g += rect(c, 594, 760, 144, 60, { fill: tint(LILAC, 0.22), stroke: LILAC, sw: 2, r: 18 }) + mid(c, 666, 800, p.thanks, 8, { fill: C.fg });
    s += on(3, g);
  }
  // what the manager's log shows
  s += one(c, 800, 252, t.mgrTitle, 20, { size: 30, fill: C.fg, weight: 500 });
  t.log.forEach(([time, l], i) => {
    const y = 300 + i * 160;
    s += rect(c, 800, y, 320, 130, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '6 6' });
    s += logged(i, rect(c, 800, y, 320, 130, { fill: PANEL, stroke: SCOL[i], sw: 2, r: 14 }) + one(c, 824, y + 42, /\d/.test(time) && !/[⁦]/.test(time) ? fig(c, time) : time, 14, { fill: SCOL[i], weight: 500 }) + put(c, 824, y + 82, l, 276, 28, 2, 34, { fill: C.fg }));
  });
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 404, 586, 428, 586, GOLD, 4, ' stroke-dasharray="8 6"') + seg(c, 772, 586, 796, 586, GOLD, 4, ' stroke-dasharray="8 6"'));
  s += foot(c, t, 966 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the owner's monthly statement ──────────────────────────────────────
// constructed: one property, one month; counts of nights and bookings only, never an amount of money
export const RITEMS = ['nuits', 'canaux', 'commission', 'depenses', 'incidents', 'avenir'];
export const R_ON = ['nuits', 'canaux', 'commission', 'depenses'];
const RCOL = { nuits: TEAL, canaux: SKY, commission: GOLD, depenses: LIME, incidents: CORAL, avenir: LILAC };
const BOOKED = [1, 2, 3, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 20, 21, 25, 26, 27]; // 18 nights of 30
const NEXT = [2, 3, 4, 9, 10, 11, 12, 20, 21]; // 9 nights already booked next month

export function releve(t, rtl, on0 = R_ON) {
  const c = ctx(rtl); const P = 'ssl'; const H = 1160;
  const st0 = Object.fromEntries(RITEMS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  for (let n = 0; n <= RITEMS.length; n += 1) {
    const sels = [];
    for (let m = 0; m < 1 << RITEMS.length; m += 1) {
      const on = RITEMS.filter((_, i) => m & (1 << i));
      if (on.length !== n) continue;
      const off = RITEMS.filter((k) => !on.includes(k));
      sels.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${P}-n${n}`);
    }
    css.push(`${sels.join(',')}{opacity:1}`);
  }
  const count = (n, inner) => `<g class="${P}-f ${P}-hid ${P}-n${n}" data-sections="${n}" opacity="${n === on0.length ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the sections the owner receives
  s += rect(c, 80, 206, 360, 820, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + put(c, 104, 254, t.leftTitle, 312, 30, 2, 40, { fill: C.fg, weight: 500 });
  RITEMS.forEach((key, i) => {
    const y = 372 + i * 92; const col = RCOL[key];
    s += circle(c, 122, y - 9, 17, { fill: 'none', stroke: EDGE, sw: 3 }) + state([key], [], circle(c, 122, y - 9, 17, { fill: col }) + tick(c, 122, y - 9, DEEP, 3, 0.6));
    s += one(c, 152, y, t.items[i], 18, { fill: C.fg70 });
  });
  for (let n = 0; n <= RITEMS.length; n += 1) s += count(n, say(c, 260, 946, fig(c, `${n} / 6`), { size: 64, font: 'serif', fill: GOLD, anchor: 'middle' }));
  s += mid(c, 260, 994, t.countLabel, 20, { fill: C.fg55 });
  // the statement, as a PDF page
  s += rect(c, 470, 206, 650, 820, { fill: DEEP, stroke: MIST, sw: 2, r: 10 });
  s += one(c, 498, 256, t.docTitle, 30, { size: 30, fill: C.fg, weight: 500 }) + one(c, 498, 294, t.docSub, 38, { fill: C.fg55 });
  s += rect(c, 1016, 228, 80, 44, { fill: tint(CORAL, 0.16), stroke: CORAL, sw: 2, r: 8 }) + mid(c, 1056, 260, fig(c, 'PDF'), 3, { fill: CORAL, weight: 600 });
  s += seg(c, 494, 314, 1096, 314, EDGE, 2);
  const strip = (y, set, col) => Array.from({ length: 30 }, (_, k) => rect(c, 514 + k * 18.4, y, 15, 24, { fill: set.includes(k + 1) ? col : 'none', stroke: set.includes(k + 1) ? col : EDGE, sw: 1.5, r: 3 })).join('');
  const dash = (y) => say(c, 1076, y, '—', { size: 30, fill: C.fg55, anchor: 'end' });
  const body = {
    nuits: (y) => strip(y + 50, BOOKED, TEAL),
    canaux: (y) => rect(c, 514, y + 50, 236, 24, { fill: SKY, stroke: 'none', r: 4 }) + rect(c, 754, y + 50, 156, 24, { fill: LILAC, stroke: 'none', r: 4 }) + rect(c, 914, y + 50, 156, 24, { fill: CORAL, stroke: 'none', r: 4 }),
    commission: (y) => rect(c, 514, y + 50, 420, 24, { fill: tint(GOLD, 0.25), stroke: 'none', r: 4 }) + dash(y + 74),
    depenses: (y) => [0, 1, 2].map((k) => { const x = 514 + k * 70; return rect(c, x, y + 46, 44, 32, { fill: 'none', stroke: LIME, sw: 2, r: 4 }) + seg(c, x + 8, y + 58, x + 36, y + 58, LIME, 2) + seg(c, x + 8, y + 68, x + 28, y + 68, LIME, 2); }).join('') + dash(y + 74),
    incidents: (y) => camera(c, 536, y + 62, CORAL) + one(c, 572, y + 74, t.incNote, 34, { fill: C.fg70 }),
    avenir: (y) => strip(y + 50, NEXT, LILAC),
  };
  RITEMS.forEach((key, i) => {
    const y = 330 + i * 100; const col = RCOL[key];
    s += state([], [key], rect(c, 494, y, 602, 88, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '6 6' }) + one(c, 514, y + 54, t.hidden, 40, { fill: C.fg35 }), ` data-section="${key}" data-shown="0"`);
    s += state([key], [], rect(c, 494, y, 602, 88, { fill: tint(col, 0.06), stroke: col, sw: 2, r: 10 }) + one(c, 514, y + 36, t.sec[key], 40, { fill: C.fg, weight: 500 }) + body[key](y), ` data-section="${key}" data-shown="1"`);
  });
  s += seg(c, 494, 940, 1096, 940, EDGE, 2) + one(c, 498, 980, t.balance, 40, { fill: C.fg, weight: 500 }) + one(c, 498, 1012, t.gen, 42, { fill: C.fg55 });
  s += foot(c, t, 1026 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function calendrierControls(locale) {
  const t = words(locale).calendrier;
  return { type: 'choice', label: t.label, default: S_DEF, options: SITS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function rotationControls(locale) {
  const t = words(locale).rotation; const d = drawn(locale).rotation;
  return { type: 'range', label: t.label, min: 1, max: DEP_MAX, step: 1, default: R_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, rtally(v), d.mem(rtally(v))) };
}
export function releveControls(locale) {
  const t = words(locale).releve;
  return { type: 'toggles', label: t.label, options: RITEMS.map((value, i) => ({ value, label: t.options[i], on: R_ON.includes(value) })), readout: (st) => t.say(st, RITEMS) };
}
