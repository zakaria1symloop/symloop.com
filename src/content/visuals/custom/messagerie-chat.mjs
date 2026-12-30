// Bespoke animated figures for the 2027 post "Créer une application de chat" (messaging: delivery, offline, groups, keys, tests).
// One daylight world: a depot, a road, a tunnel, a train, birds on wires, a market, two phones.
//  coverArt():    the cover; a depot sends "do not deliver 214" while the truck enters the tunnel.
//  trajet():      reader-driven choice (data-choice: moi, tunnel, fermee, ouverte, lue): where the message is, and its ticks.
//  rattrapage():  reader-driven range (data-v, 0 to 12): twelve numbered wagons, the ones already received and the ones asked for.
//  groupe():      reader-driven range (data-v, 0 to 5): one bird per delivery, two small squares per bird for the receipts.
//  cles():        reader-driven toggles (data-t-bout, -recherche, -historique, -archive): a sealed or a clear box, three stalls.
//  essais():      reader-driven choice (data-choice: six tests): the same test in a weekend chat and in a good chat.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, TR_OPT, TR_DEF, stage, RA, missing, GR, size, deliveries, receipts, trips,
  CL_OPT, CL_DEF, ES_OPT, ES_DEF,
} from './messagerie-chat-strings.mjs';

export const STRINGS = DRAWN;

const SKY = '#CDE8E5'; const HILL = '#A9D3B0'; const HILL2 = '#86BF98'; const SAND = '#F3E6C8'; const INK = '#12312F'; const TEAL = '#1F6F6B';
const TANG = '#FF8A3D'; const RED = '#D4452A'; const SUN = '#FFC845'; const BLUE = '#2F7FC1'; const PAPER = '#FFFBF1'; const ROAD = '#44544F';
const ROCK = '#8C7B66'; const ROCK2 = '#A8957C'; const FOG = '#C9C2B2'; const SOFT = '#51706C';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '\u2066' + x + '\u2069';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u2066\u2069\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: TANG });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
// toggles: a group is shown when one of the conditions holds, e.g. when([{ bout: 1 }, { archive: 0 }], …)
const toggler = (P, css, s0) => { let n = 0; return (conds, inner) => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}" opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };

// ── shared drawings ───────────────────────────────────────────────────────
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const clock = (c, x, y, s, col) => circle(c, x, y, s, { stroke: col, sw: s * 0.24 }) + trail(c, [[x, y - s * 0.55], [x, y], [x + s * 0.4, y + s * 0.2]], col, s * 0.2);
// the state of a message, as its sender sees it: clock, one tick, two ticks, two blue ticks
const mark = (c, x, y, k, col = INK) => (k === 0 ? clock(c, x, y, 17, SOFT) : k === 1 ? tick(c, x, y, 14, col, 6) : tick(c, x - 11, y, 14, k === 3 ? BLUE : col, 6) + tick(c, x + 11, y, 14, k === 3 ? BLUE : col, 6));
const talk = (c, x, y, w, h, fill, tail, r = 24) => box(c, x, y, w, h, fill, Math.min(r, h / 2)) + poly(c, [[tail - 16, y + h - 3], [tail + 16, y + h - 3], [tail - 4, y + h + 26]], fill);
function truck(c, x, y, s, col) { // (x, y) is the bottom left of the wheels; it drives towards the end side
  return box(c, x, y - 118 * s, 150 * s, 92 * s, col, 8 * s) + box(c, x + 14 * s, y - 100 * s, 122 * s, 12 * s, 'rgba(255,255,255,0.45)', 6 * s)
    + poly(c, [[x + 156 * s, y - 26 * s], [x + 156 * s, y - 92 * s], [x + 194 * s, y - 92 * s], [x + 216 * s, y - 58 * s], [x + 216 * s, y - 26 * s]], TEAL, TEAL, 4 * s) + poly(c, [[x + 168 * s, y - 60 * s], [x + 168 * s, y - 82 * s], [x + 190 * s, y - 82 * s], [x + 203 * s, y - 60 * s]], PAPER)
    + box(c, x, y - 30 * s, 218 * s, 12 * s, INK, 4 * s) + [38, 180].map((d) => circle(c, x + d * s, y - 16 * s, 20 * s, { fill: INK }) + circle(c, x + d * s, y - 16 * s, 8 * s, { fill: FOG })).join('');
}
function depot(c, x, y, s) { // a warehouse with a saw-tooth roof, (x, y) is its bottom left
  const w = 210 * s; const h = 120 * s; const z = [[x, y], [x, y - h]]; [0, 1, 2].forEach((i) => { z.push([x + (i * 70) * s, y - h - 38 * s], [x + (i + 1) * 70 * s, y - h]); }); z.push([x + w, y]);
  return poly(c, z, TANG, TANG, 4) + box(c, x + 22 * s, y - 78 * s, 76 * s, 78 * s, INK, 4) + [0, 1, 2].map((i) => seg(c, x + 28 * s, y - (62 - i * 20) * s, x + 92 * s, y - (62 - i * 20) * s, SOFT, 3 * s)).join('') + box(c, x + 122 * s, y - 80 * s, 66 * s, 38 * s, PAPER, 4) + seg(c, x + 155 * s, y - 80 * s, x + 155 * s, y - 42 * s, TANG, 4 * s);
}
const lock = (c, x, y, s, col, hole = PAPER) => `<path d="M ${r1(c.X(x) - s * 0.62)} ${r1(y)} v ${r1(-s * 0.55)} a ${r1(s * 0.62)} ${r1(s * 0.62)} 0 0 1 ${r1(s * 1.24)} 0 v ${r1(s * 0.55)}" fill="none" stroke="${col}" stroke-width="${r1(s * 0.3)}"/>` + box(c, x - s, y - s * 0.1, s * 2, s * 1.5, col, s * 0.28) + circle(c, x, y + s * 0.55, s * 0.24, { fill: hole });
const key = (c, x, y, s, col) => circle(c, x, y, s, { stroke: col, sw: s * 0.5 }) + seg(c, x + s * 1.2, y, x + s * 3.4, y, col, s * 0.5) + seg(c, x + s * 3.2, y, x + s * 3.2, y + s * 0.9, col, s * 0.5) + seg(c, x + s * 2.4, y, x + s * 2.4, y + s * 0.7, col, s * 0.5);
const land = (c, x, y, w, h, id) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28"/></clipPath></defs>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ch0'; const H = 670; const css = KEYS(P);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, SKY);
  s += circle(c, 1010, 176, 62, { fill: SUN }) + mv(P, `${P}-b 5s ease-in-out infinite`, circle(c, 1010, 176, 82, { stroke: SUN, sw: 6 }));
  s += `<path d="M 0 470 Q 220 380 470 452 T 900 430 T 1200 440 V 670 H 0 Z" fill="${HILL}"/><path d="M 0 530 Q 300 470 620 520 T 1200 500 V 670 H 0 Z" fill="${HILL2}"/>`;
  s += box(c, 0, 586, 1200, 84, ROAD) + span(0, 11).map((i) => box(c, 24 + i * 104, 624, 56, 8, SAND, 4)).join('');
  // the truck, then the rock that hides its cab
  s += truck(c, 712, 640, 1.06, PAPER) + poly(c, [[850, 670], [862, 470], [930, 372], [1010, 330], [1110, 300], [1200, 330], [1200, 670]], ROCK) + poly(c, [[1010, 330], [1110, 300], [1200, 330], [1200, 420], [1090, 380]], ROCK2) + `<path d="M ${c.X(872)} 670 V 540 Q ${c.X(872)} 452 ${c.X(960)} 452 Q ${c.X(1048)} 452 ${c.X(1048)} 540 V 670 Z" fill="${INK}" stroke="${ROCK2}" stroke-width="14"/>`;
  s += poly(c, [[868, 600], [868, 640], [946, 640], [946, 604], [924, 574], [868, 574]], TEAL) + poly(c, [[946, 612], [1030, 590], [1030, 640], [946, 626]], 'rgba(255,200,69,0.55)') + circle(c, 942, 618, 8, { fill: SUN });
  s += depot(c, 80, 588, 1.02);
  s += talk(c, 214, 398, 470, 82, PAPER, 262, 30) + one(c, 244, 451, t.ask, 350, { size: 36, fill: INK, weight: 600 }) + mark(c, 648, 442, 1, TEAL);
  s += mv(P, `${P}-b 2.6s ease-in-out infinite`, rect(c, 206, 390, 486, 98, { stroke: TANG, sw: 6, r: 38 }));
  // the thread that does not reach the tunnel
  s += `<g class="${P}-mv" style="animation:${P}-l 2s linear infinite">${trail(c, [[700, 438], [800, 424]], TEAL, 6, ' stroke-dasharray="4 20"')}</g>` + cross(c, 832, 420, 13, RED, 8);
  s += one(c, 80, 78, t.eyebrow, 800, { fill: TEAL, weight: 500 }) + one(c, 1130, 78, 'symloop.com', 240, { fill: SOFT, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 80, 178 + k * 92, l, 860, { size: t.titleSize, font: 'serif', fill: INK }); });
  t.subtitle.forEach((l, k) => { s += one(c, 80, 332 + k * 42, l, 620, { size: 33, fill: INK }); });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. where the message is ───────────────────────────────────────────────
export function trajet(t, rtl, k0 = TR_DEF) {
  const c = ctx(rtl); const P = 'cht'; const H = 1130; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const id = `${P}-c`;
  s += land(c, 80, 166, 1040, 520, id) + `<g clip-path="url(#${id})">` + box(c, 80, 166, 1040, 520, SKY) + `<path d="M 80 500 Q 340 410 620 490 T 1120 470 V 686 H 80 Z" fill="${HILL}"/>` + box(c, 80, 600, 1040, 86, ROAD) + span(0, 9).map((i) => box(c, 100 + i * 106, 640, 56, 8, SAND, 4)).join('');
  // depot, relay mast, truck
  s += depot(c, 118, 606, 0.96) + box(c, 552, 520, 96, 84, TEAL, 8) + [0, 1].map((i) => box(c, 568, 538 + i * 30, 64, 14, SKY, 7)).join('') + trail(c, [[572, 520], [600, 416], [628, 520]], INK, 6) + seg(c, 582, 484, 618, 484, INK, 5) + circle(c, 600, 410, 10, { fill: TANG });
  const still = TR_OPT.filter((k) => k !== 'tunnel');
  s += on(still, truck(c, 868, 656, 0.98, PAPER));
  s += on('tunnel', poly(c, [[782, 690], [800, 500], [870, 440], [960, 412], [1060, 420], [1130, 460], [1130, 690]], ROCK) + poly(c, [[870, 440], [960, 412], [1060, 420], [1130, 460], [1130, 520], [1000, 460]], ROCK2) + `<path d="M ${c.X(832)} 690 V 590 Q ${c.X(832)} 492 ${c.X(958)} 492 Q ${c.X(1084)} 492 ${c.X(1084)} 590 V 690 Z" fill="${INK}"/>` + `<g opacity="0.5">${truck(c, 850, 660, 0.9, FOG)}</g>` + circle(c, 1044, 630, 9, { fill: SUN }));
  // the two links
  const link = (a, b, y, col) => `<g class="${P}-mv" style="animation:${P}-l 1.4s linear infinite">${trail(c, [[a, y], [b, y]], col, 8, ' stroke-dasharray="4 20"')}</g>`;
  const cut = (x, y) => circle(c, x, y, 26, { fill: PAPER }) + cross(c, x, y, 11, RED, 7);
  s += on('moi', cut(423, 338)) + on(TR_OPT.slice(1), link(396, 450, 338, TEAL)) + on(['ouverte', 'lue'], link(750, 804, 338, TEAL)) + on(['tunnel', 'moi'], cut(777, 338)) + on('fermee', link(748, 760, 338, SOFT) + clock(c, 788, 338, 17, SOFT));
  s += '</g>';
  // three stops, and the message at the furthest one it has reached
  const X = [246, 600, 954]; const W = 268;
  X.forEach((x, i) => { s += box(c, x - W / 2, 190, W, 60, INK, 30) + mid(c, x, 231, t.stop[i], 270, { size: 34, fill: PAPER, weight: 500 }); });
  const card = (x, live) => box(c, x - W / 2, 280, W, 116, live ? TANG : 'rgba(255,251,241,0.65)', 22, live ? 'none' : SOFT, live ? 0 : 3, live ? '' : '10 10') + (live ? mid(c, x, 326, fig(c, 214), 200, { size: 46, font: 'serif', fill: INK }) + [0, 1].map((i) => box(c, x - 90 + i * 20, 346 + i * 20, 180 - i * 40, 9, 'rgba(18,49,47,0.55)', 4)).join('') : '');
  const at = (k) => (stage(k) === 0 ? 0 : stage(k) === 1 ? 1 : 2);
  X.forEach((x, i) => { const live = TR_OPT.filter((k) => at(k) === i); const past = TR_OPT.filter((k) => at(k) > i); const next = TR_OPT.filter((k) => at(k) < i && !(i === 2 && k === 'fermee')); s += on(live, card(x, true) + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, x - W / 2 - 8, 272, W + 16, 132, { stroke: PAPER, sw: 6, r: 29 }))) + (past.length ? on(past, box(c, x - W / 2, 280, W, 116, 'rgba(255,251,241,0.8)', 22) + tick(c, x, 338, 24, TEAL, 9)) : '') + (next.length ? on(next, card(x, false)) : ''); });
  s += on('fermee', box(c, 954 - W / 2, 298, W, 80, PAPER, 40) + `<path d="M ${c.X(858) - 20} 350 q 6 -8 6 -20 q 0 -18 14 -18 q 14 0 14 18 q 0 12 6 20 Z" fill="${RED}"/>` + circle(c, 858, 356, 5, { fill: RED }) + one(c, 892, 350, t.alert, 190, { size: 33, fill: INK, weight: 600 }));
  s += on('lue', `<path d="M ${c.X(1060) - 30} 398 q 30 -30 60 0 q -30 30 -60 0 Z" fill="${PAPER}" stroke="${BLUE}" stroke-width="5"/>` + circle(c, 1060, 398, 10, { fill: BLUE }));
  // what each of the two sees
  s += one(c, 80, 772, t.you, 250, { size: 38, font: 'serif', fill: C.fg }) + box(c, 330, 716, 790, 92, PAPER, 30) + one(c, 364, 773, t.msg, 420, { size: 38, fill: INK, weight: 600 }) + seg(c, 806, 738, 806, 786, FOG, 3);
  span(0, 3).forEach((k) => { s += on(TR_OPT.filter((o) => stage(o) === k), mark(c, 850, 762, k, TEAL) + one(c, 892, 774, t.word[k], 215, { size: 38, fill: k === 0 ? RED : k === 3 ? BLUE : INK, weight: 600 })); });
  s += one(c, 80, 898, t.he, 250, { size: 38, font: 'serif', fill: C.fg });
  TR_OPT.forEach((k) => { const ok = stage(k) >= 2; s += on(k, rect(c, 330, 842, 790, 92, { fill: ok ? TEAL : 'none', stroke: ok ? TEAL : k === 'fermee' ? TANG : 'rgba(255,255,255,0.35)', sw: 3, r: 30 }) + one(c, 364, 900, t.see[k], 740, { size: 38, fill: ok ? PAPER : C.fg, weight: 500 })); });
  return s + foot(c, t, 1034) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. twelve wagons ──────────────────────────────────────────────────────
export function rattrapage(t, rtl, v0 = RA.def) {
  const c = ctx(rtl); const P = 'chr'; const H = 1190; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(RA.min, RA.max); let s = top(c, t, H); const id = `${P}-c`;
  s += land(c, 80, 166, 1040, 560, id) + `<g clip-path="url(#${id})">` + box(c, 80, 166, 1040, 560, SKY) + circle(c, 1040, 236, 40, { fill: SUN }) + `<path d="M 80 330 Q 360 250 640 320 T 1120 300 V 726 H 80 Z" fill="${HILL}"/><path d="M 80 560 Q 420 500 700 560 T 1120 540 V 726 H 80 Z" fill="${HILL2}"/>`;
  const rail = (y) => span(0, 21).map((i) => box(c, 86 + i * 48, y + 6, 26, 14, ROCK, 3)).join('') + box(c, 80, y, 1040, 7, INK);
  const U = 146; const X0 = 92; const Y = [424, 676];
  s += Y.map(rail).join('');
  // the engine, and the signal at the start of the second row
  s += box(c, X0 + 8, Y[0] - 62, 122, 42, RED, 8) + box(c, X0 + 74, Y[0] - 118, 56, 60, RED, 8) + box(c, X0 + 84, Y[0] - 106, 36, 28, PAPER, 5) + box(c, X0 + 26, Y[0] - 92, 18, 32, INK, 4) + [34, 74, 110].map((d) => circle(c, X0 + d, Y[0] - 16, 16, { fill: INK })).join('') + mv(P, `${P}-b 2.4s ease-in-out infinite`, circle(c, X0 + 35, Y[0] - 118, 15, { fill: PAPER }) + circle(c, X0 + 58, Y[0] - 142, 20, { fill: PAPER }));
  s += seg(c, X0 + 66, Y[1], X0 + 66, Y[1] - 130, INK, 9) + box(c, X0 + 34, Y[1] - 164, 64, 92, INK, 18) + show([RA.max], circle(c, X0 + 66, Y[1] - 98, 15, { fill: '#6FD08C' })) + show(vs.slice(0, -1), circle(c, X0 + 66, Y[1] - 138, 15, { fill: TANG }));
  span(1, RA.all).forEach((i) => {
    const x = X0 + (((i - 1) % 6) + 1) * U; const y = Y[i > 6 ? 1 : 0]; const w = U - 14;
    const wheels = (col) => [30, w - 30].map((d) => circle(c, x + d, y - 15, 15, { fill: col })).join('');
    s += show(vs.filter((v) => v >= i), seg(c, x - 14, y - 34, x, y - 34, INK, 7) + box(c, x, y - 108, w, 84, TEAL, 10) + wheels(INK) + mid(c, x + w / 2, y - 48, fig(c, i), w, { size: 52, font: 'serif', fill: PAPER }), ` data-got="${i}"`);
    s += show(vs.filter((v) => v < i), rect(c, x, y - 108, w, 84, { fill: 'rgba(255,251,241,0.5)', stroke: INK, sw: 3, r: 10, dash: '9 9' }) + mid(c, x + w / 2, y - 48, fig(c, i), w, { size: 52, font: 'serif', fill: RED }) + `<g class="${P}-mv" style="animation:${P}-u ${1.5 + (i % 3) * 0.3}s ease-in-out infinite">${box(c, x + 20, y - 172, w - 40, 48, TANG, 8)}${seg(c, x + 34, y - 156, x + w - 34, y - 156, INK, 4)}${seg(c, x + 34, y - 142, x + w - 52, y - 142, INK, 4)}</g>`, ` data-ask="${i}"`);
  });
  s += '</g>';
  // the exchange between the phone and the server
  s += box(c, 80, 756, 505, 128, PAPER, 26) + one(c, 112, 804, t.phone, 440, { size: 33, fill: SOFT }) + box(c, 615, 756, 505, 128, TANG, 26) + one(c, 647, 804, t.server, 440, { size: 33, fill: INK });
  vs.forEach((v) => { const m = missing(v); s += show([v], one(c, 112, 856, t.ask(v), 450, { size: 41, fill: INK, weight: 600 }) + one(c, 647, 856, t.give(v), 450, { size: 41, fill: INK, weight: 600 }) + one(c, 80, 980, fig(c, `${RA.all} − ${v} = ${m}`), 420, { size: 70, font: 'serif', fill: m ? TANG : '#6FD08C' }) + one(c, 520, 974, t.sum(m), 600, { size: 40, fill: C.fg }), ` data-miss="${m}"`); });
  s += box(c, 80, 1016, 34, 26, TEAL, 5) + one(c, 130, 1041, t.key[0], 380, { size: 33, fill: C.fg70 }) + box(c, 520, 1016, 34, 26, TANG, 5) + one(c, 570, 1041, t.key[1], 380, { size: 33, fill: C.fg70 });
  return s + foot(c, t, 1112) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. birds on wires ─────────────────────────────────────────────────────
export function groupe(t, rtl, v0 = GR.def) {
  const c = ctx(rtl); const P = 'chg'; const H = 1230; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(GR.min, GR.max); let s = top(c, t, H); const id = `${P}-c`;
  const COLS = 11; const X0 = 162; const DX = 88; const Y0 = 262; const DY = 62;
  s += land(c, 80, 166, 1040, 640, id) + `<g clip-path="url(#${id})">` + box(c, 80, 166, 1040, 640, SKY) + circle(c, 180, 214, 30, { fill: SUN }) + `<path d="M 80 760 Q 360 700 640 756 T 1120 740 V 806 H 80 Z" fill="${HILL}"/>`;
  s += [104, 1096].map((x) => box(c, x - 8, 200, 16, 606, ROCK, 4)).join('') + span(0, 8).map((r) => [104, 1096].map((x) => box(c, x - 18, Y0 + r * DY - 4, 36, 9, ROCK, 4)).join('') + `<path d="M 104 ${Y0 + r * DY} Q 600 ${Y0 + r * DY + 12} 1096 ${Y0 + r * DY}" fill="none" stroke="${INK}" stroke-width="3"/>`).join('');
  const dip = (x) => { const u = (x - 104) / 992; return 2 * u * (1 - u) * 12; };
  // a bird looks towards the end side; the two squares under the wire are its receipts
  const d = rtl ? -1 : 1; const COL = [TANG, RED, TEAL, '#C98A1B'];
  s += `<defs>${COL.map((col, i) => `<g id="${P}-o${i}"><path d="M ${-26 * d} -14 L ${-8 * d} -20 Q ${-6 * d} -38 ${10 * d} -38 Q ${22 * d} -38 ${22 * d} -26 Q ${22 * d} -4 ${2 * d} -3 Q ${-10 * d} -3 ${-14 * d} -10 Z" fill="${col}"/><path d="M ${21 * d} -31 L ${31 * d} -27 L ${21 * d} -23 Z" fill="${INK}"/><circle cx="${13 * d}" cy="-29" r="2.6" fill="${PAPER}"/><path d="M -2 -4 V 1 M 5 -4 V 1" stroke="${INK}" stroke-width="2"/></g>`).join('')}<g id="${P}-r"><rect x="${d > 0 ? -13 : 2}" y="5" width="11" height="11" rx="2" fill="${TEAL}"/><rect x="${d > 0 ? 2 : -13}" y="5" width="11" height="11" rx="2" fill="${BLUE}"/></g></defs>`;
  const spot = (i) => { const row = Math.floor(i / COLS); const x = X0 + (i % COLS) * DX; return [x, Y0 + row * DY + dip(x)]; };
  vs.forEach((v, j) => {
    const from = j ? deliveries(j - 1) : 0;
    s += show(vs.filter((z) => z >= v), span(from, deliveries(v) - 1).map((i) => { const [x, y] = spot(i); const g = `<use href="#${P}-o${(i * 3 + Math.floor(i / COLS)) % 4}" x="${r1(c.X(x))}" y="${r1(y)}"/>`; return (i % 7 === 2 ? `<g class="${P}-mv" style="animation:${P}-u ${1.8 + (i % 4) * 0.4}s ease-in-out infinite">${g}</g>` : g) + `<use href="#${P}-r" x="${r1(c.X(x))}" y="${r1(y)}"/>`; }).join(''));
  });
  s += '</g>';
  const X = [80, 372, 700]; const COLR = [C.fg, TANG, '#7FB8E6'];
  vs.forEach((v) => { s += show([v], [size(v), deliveries(v), receipts(v)].map((n, i) => one(c, X[i], 910, fig(c, n), 260, { size: 92, font: 'serif', fill: COLR[i] }) + one(c, X[i], 962, t.big[i](n), [270, 310, 420][i], { size: 37, fill: COLR[i] })).join('') + one(c, 80, 1030, t.total(trips(v)), 1040, { size: 38, fill: C.fg, weight: 500 }), ` data-n="${size(v)}"`); });
  s += `<use href="#${P}-o0" x="${c.X(104)}" y="1096"/>` + one(c, 146, 1092, t.key[0], 290, { size: 33, fill: C.fg70 }) + box(c, 480, 1068, 26, 26, TEAL, 5) + one(c, 520, 1092, t.key[1], 200, { size: 33, fill: C.fg70 }) + box(c, 760, 1068, 26, 26, BLUE, 5) + one(c, 800, 1092, t.key[2], 200, { size: 33, fill: C.fg70 });
  return s + foot(c, t, 1158) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. a box and three market stalls ──────────────────────────────────────
export function cles(t, rtl, s0 = CL_DEF) {
  const c = ctx(rtl); const P = 'chk'; const H = 1360; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  s += box(c, 80, 166, 1040, 392, SKY, 28) + box(c, 80, 452, 1040, 106, SAND, 28) + box(c, 80, 452, 1040, 40, SAND);
  // the road, protected in both cases
  s += seg(c, 270, 372, 930, 372, INK, 5) + `<g class="${P}-mv" style="animation:${P}-l 1.8s linear infinite">${trail(c, [[270, 372], [930, 372]], TANG, 7, ' stroke-dasharray="4 20"')}</g>` + lock(c, 346, 362, 19, TEAL) + lock(c, 854, 362, 19, TEAL);
  // two phones
  [[190, 0], [1010, 1]].forEach(([x, i]) => { s += box(c, x - 74, 196, 148, 250, INK, 24) + box(c, x - 60, 220, 120, 196, PAPER, 10) + [0, 1].map((k) => box(c, x - 44 + k * 14, 240 + k * 36, 74, 22, k ? FOG : TANG, 11)).join('') + mid(c, x, 510, t.side[i], 220, { size: 34, fill: INK, weight: 600 }); s += when([{ bout: 1 }], key(c, x - 26, 354, 17, RED)) + when([{ bout: 0 }], box(c, x - 44, 326, 88, 46, 'none', 12, FOG, 4, '8 8')); });
  // the box on the server's counter: clear, or sealed
  s += box(c, 480, 392, 240, 30, TEAL, 8) + box(c, 500, 422, 200, 30, TEAL, 0);
  s += when([{ bout: 0 }], rect(c, 505, 214, 190, 178, { fill: 'rgba(255,251,241,0.72)', stroke: TEAL, sw: 6, r: 12 }) + box(c, 528, 246, 144, 60, TANG, 20) + mid(c, 600, 290, fig(c, 214), 140, { size: 42, font: 'serif', fill: INK }) + [0, 1].map((i) => box(c, 540, 324 + i * 24, i ? 80 : 120, 10, SOFT, 5)).join('') + `<path d="M ${c.X(712) - 34} 226 q 34 -36 68 0 q -34 36 -68 0 Z" fill="${PAPER}" stroke="${RED}" stroke-width="6"/>` + circle(c, 712, 226, 11, { fill: RED }));
  s += when([{ bout: 1 }], box(c, 505, 214, 190, 178, INK, 12) + [0, 1].map((i) => box(c, 505, 244 + i * 100, 190, 16, SOFT, 0)).join('') + lock(c, 600, 300, 34, SUN, INK) + mv(P, `${P}-b 2.6s ease-in-out infinite`, rect(c, 496, 205, 208, 196, { stroke: SUN, sw: 5, r: 18 })));
  [0, 1].forEach((b) => { s += when([{ bout: b }], mid(c, 600, 510, t.server[b], 560, { size: 34, fill: b ? INK : RED, weight: 600 })); });
  s += one(c, 130, 604, t.transit, 960, { size: 33, fill: C.fg70 }) + lock(c, 98, 592, 13, TANG, '#000');
  // three stalls
  const SX = (i) => 80 + i * 355; const SW = 330; const Y = 640; const COL = { oui: '#4FA96A', cle: SUN, non: RED }; const AW = [TANG, TEAL, BLUE];
  CL_OPT.slice(1).forEach((k, i) => {
    const x = SX(i); const m = x + SW / 2;
    s += box(c, x + 12, Y + 60, SW - 24, 420, SAND, 10);
    // the awning, one stripe out of two
    s += span(0, 5).map((j) => { const w = SW / 6; const X = c.RX(x + j * w, w); return `<path d="M ${r1(X)} ${Y} h ${w} v 62 a ${w / 2} 24 0 0 1 ${-w} 0 Z" fill="${j % 2 ? PAPER : AW[i]}"/>`; }).join('');
    s += mid(c, m, Y + 142, t.stall[k][0], 300, { size: 39, font: 'serif', fill: INK }) + mid(c, m, Y + 186, t.stall[k][1], 300, { size: 32, fill: INK });
    // closed: a shutter
    const base0 = Y + 210;
    s += when([{ [k]: 0 }], box(c, x + 34, base0, SW - 68, 222, FOG, 8) + span(1, 6).map((j) => seg(c, x + 40, base0 + j * 31, x + SW - 40, base0 + j * 31, '#A79F8D', 4)).join('') + box(c, x + 48, base0 + 80, SW - 96, 58, PAPER, 10) + mid(c, m, base0 + 120, t.state.off, 236, { size: 33, fill: SOFT, weight: 600 }));
    const face = (a) => box(c, x + 34, base0, SW - 68, 222, INK, 8) + box(c, x + 34, base0, SW - 68, 92, COL[a], 8) + mid(c, m + (a === 'cle' ? 26 : 14), base0 + 62, t.state[a], 200, { size: a === 'cle' ? 42 : 46, font: 'serif', fill: a === 'non' ? PAPER : INK }) + (a === 'non' ? cross(c, x + 72, base0 + 47, 13, PAPER, 7) : a === 'oui' ? tick(c, x + 72, base0 + 47, 15, INK, 7) : key(c, x + 56, base0 + 44, 8, INK)) + t.why[k][a].map((l, j) => mid(c, m, base0 + 142 + j * 44, l, 256, { size: 32, fill: PAPER })).join('');
    const hard = k === 'historique' ? 'cle' : 'non';
    s += when([{ [k]: 1, bout: 0 }], face('oui')) + when([{ [k]: 1, bout: 1 }], face(hard));
    s += box(c, x, Y + 446, SW, 34, AW[i], 8);
  });
  // the verdict
  const VY = 1152; const V = { lit: [[{ bout: 0, recherche: 1 }, { bout: 0, historique: 1 }, { bout: 0, archive: 1 }], '#4FA96A', INK], inutile: [[{ bout: 0, recherche: 0, historique: 0, archive: 0 }], FOG, INK], choix: [[{ bout: 1, recherche: 1 }, { bout: 1, archive: 1 }], RED, PAPER], cle: [[{ bout: 1, recherche: 0, historique: 1, archive: 0 }], SUN, INK], net: [[{ bout: 1, recherche: 0, historique: 0, archive: 0 }], TEAL, PAPER] };
  Object.entries(V).forEach(([k, [q, bg, fg]]) => { s += when(q, box(c, 80, VY, 1040, 76, bg, 38) + mid(c, 600, VY + 51, t.v[k], 980, { size: 40, fill: fg, weight: 600 })); });
  return s + foot(c, t, 1288) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. the same test in two chats ─────────────────────────────────────────
export function essais(t, rtl, k0 = ES_DEF) {
  const c = ctx(rtl); const P = 'che'; const H = 1190; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += box(c, 80, 166, 1040, 868, SAND, 28) + `<path d="M 80 760 Q 340 700 620 764 T 1120 740 V 1006 Q 1120 1034 1092 1034 H 108 Q 80 1034 80 1006 Z" fill="${HILL}"/>`;
  const PX = [110, 620]; const PW = 470; const Y = 196; const SC = [FOG, SKY];
  PX.forEach((x, i) => { s += box(c, x, Y, PW, 690, INK, 44) + box(c, x + 18, Y + 18, PW - 36, 654, SC[i], 28) + box(c, x + 18, Y + 18, PW - 36, 84, i ? TEAL : ROCK, 28) + box(c, x + 18, Y + 66, PW - 36, 36, i ? TEAL : ROCK) + mid(c, x + PW / 2, Y + 72, t.name[i], 420, { size: 38, fill: PAPER, weight: 600 }) + box(c, x + 36, Y + 602, PW - 72, 52, PAPER, 26) + box(c, x + 60, Y + 616, 4, 24, SOFT, 2); });
  // bubbles: mine sit on the end side, the other person's on the start side
  const BW = 382; const mine = (i, y, str, st, o = {}) => { const x = PX[i] + PW - 34 - BW; return box(c, x, y, BW, 104, o.ghost ? 'none' : i ? TANG : '#F2B98A', 24, o.ghost ? RED : 'none', o.ghost ? 4 : 0, o.ghost ? '10 9' : '') + one(c, x + 24, y + 45, str, BW - 40, { size: 32, fill: o.ghost ? RED : INK, weight: 600 }) + (st === null ? '' : typeof st === 'number' ? mark(c, x + BW - 48, y + 77, st, TEAL) : '') + (o.note ? one(c, x + 24, y + 87, o.note, BW - 110, { size: 31, fill: o.ghost ? RED : INK }) : ''); };
  const other = (i, y, str, o = {}) => { const x = PX[i] + 34; return box(c, x, y, BW, 104, PAPER, 24) + one(c, x + 24, y + 45, str, BW - 40, { size: 32, fill: o.col || INK, weight: 600 }) + (o.note ? one(c, x + 24, y + 87, o.note, BW - 60, { size: 31, fill: SOFT }) : ''); };
  const pulse = (x, y, w, h, col) => mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, x, y, w, h, { stroke: col, sw: 6, r: 32 }));
  const m0 = (i) => PX[i] + PW / 2; const NO = (n) => `${t.no} ${fig(c, n)}`;
  const scene = {
    avion: mine(0, 322, t.a, 1) + mine(0, 440, t.a, 1, { note: t.twice }) + mine(0, 558, t.b, null, { ghost: 1, note: t.lost }) + pulse(PX[0] + PW - 42 - BW, 432, BW + 16, 120, RED) + mine(1, 322, t.a, 2, { note: NO(31) }) + mine(1, 440, t.b, 2, { note: NO(32) }),
    tuee: mine(0, 440, t.a, null, { ghost: 1, note: t.empty }) + cross(c, m0(0), 640, 26, RED, 10) + mine(1, 322, t.a, 0, { note: t.wait }) + trail(c, [[m0(1), 446], [m0(1), 496]], TEAL, 8) + trail(c, [[m0(1) - 14, 482], [m0(1), 498], [m0(1) + 14, 482]], TEAL, 8) + mine(1, 520, t.a, 2, { note: t.gone }) + pulse(PX[1] + PW - 42 - BW, 512, BW + 16, 120, TEAL),
    horloge: other(0, 346, t.r, { note: t.t[1], col: RED }) + mine(0, 486, t.q, 2, { note: t.t[0] }) + pulse(PX[0] + 26, 338, BW + 16, 120, RED) + mine(1, 346, t.q, 3, { note: NO(31) }) + other(1, 486, t.r, { note: NO(32) }),
    file: [0, 1, 2].map((r) => box(c, PX[0] + 40 + (r % 2) * 90, 330 + r * 92, 300, 70, 'rgba(18,49,47,0.13)', 22)).join('') + circle(c, m0(0), 480, 54, { stroke: PAPER, sw: 14 }) + `<path d="M ${c.X(m0(0))} 426 a 54 54 0 0 1 54 54" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>` + mid(c, m0(0), 668, t.spin, 400, { size: 37, fill: RED, weight: 600 }) + box(c, PX[1] + 60, 314, PW - 120, 60, TEAL, 30) + mid(c, m0(1), 355, t.more, 340, { size: 33, fill: PAPER }) + [0, 1, 2].map((r) => box(c, r === 1 ? PX[1] + PW - 34 - 300 : PX[1] + 34, 398 + r * 88, 300, 70, r === 1 ? TANG : PAPER, 22) + box(c, (r === 1 ? PX[1] + PW - 34 - 300 : PX[1] + 34) + 24, 418 + r * 88, 220, 10, SOFT, 5) + box(c, (r === 1 ? PX[1] + PW - 34 - 300 : PX[1] + 34) + 24, 440 + r * 88, 150, 10, SOFT, 5)).join('') + mid(c, m0(1), 706, t.first, 400, { size: 37, fill: INK, weight: 600 }),
    bloque: box(c, PX[0] + 34, 314, PW - 68, 66, RED, 20) + mid(c, m0(0), 358, t.alert, 380, { size: 35, fill: PAPER, weight: 600 }) + other(0, 440, t.bad, { col: RED }) + pulse(PX[0] + 26, 432, BW + 16, 120, RED) + circle(c, m0(1), 470, 70, { stroke: TEAL, sw: 14 }) + seg(c, m0(1) - 48, 518, m0(1) + 48, 422, TEAL, 14) + mid(c, m0(1), 620, t.quiet, 400, { size: 38, fill: INK, weight: 600 }),
    arabe: [0, 1].map((i) => { const w = PW - 68; const x = PX[i] + 34; const X = c.RX(x, w); const st = (fs) => `font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:${fs}px;font-weight:600;`; return box(c, x, 366, w, 214, PAPER, 26) + t.mixed.map((l, j) => `<text x="${i ? X + w - 26 : X + 26}" y="${434 + j * 58}" style="${st(33)}" fill="${i ? INK : RED}" text-anchor="start" direction="${i ? 'rtl' : 'ltr'}">${l}</text>`).join('') + (i ? tick(c, x + w - 56, 550, 14, TEAL, 6) + tick(c, x + w - 34, 550, 14, TEAL, 6) : ''); }).join('') + pulse(PX[0] + 26, 358, PW - 52, 230, RED),
  };
  ES_OPT.forEach((k) => { s += on(k, scene[k] + [0, 1].map((i) => box(c, PX[i], 914, PW, 88, i ? TEAL : RED, 26) + mid(c, PX[i] + PW / 2, 970, t.out[k][i], 450, { size: 37, fill: PAPER, weight: 600 })).join(''), ` data-test="${k}"`); });
  return s + foot(c, t, 1100) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const range = (w, Q) => ({ type: 'range', label: w.label, min: Q.min, max: Q.max, step: 1, default: Q.def, format: (v) => w.format(v), readout: (v) => w.say(v) });
export const trajetControls = (locale) => choice(words(locale).trajet, TR_OPT, TR_DEF);
export const rattrapageControls = (locale) => range(words(locale).rattrapage, RA);
export const groupeControls = (locale) => range(words(locale).groupe, GR);
export const essaisControls = (locale) => choice(words(locale).essais, ES_OPT, ES_DEF);
export function clesControls(locale) {
  const w = words(locale).cles;
  return { type: 'toggles', label: w.label, options: CL_OPT.map((value, i) => ({ value, label: w.options[i], on: CL_DEF[value] })), readout: (v) => w.say(v) };
}
