// Bespoke animated figures for the 2027 post "Créer une application iPhone" (most of the application lives outside the application).
// One world: a couture workshop at night, aubergine cloth, ivory fabric, gold thread, pins, a dress form with a velvet
// jacket, and one iPhone drawn as a plain generic outline (no logo, no real application icon).
//  coverArt(): the cover; a gold thread runs from the spool to the dress form, the phone shows the fitting without being opened.
//  annee():    reader-driven choice (data-choice: five moments): the dress grows on its form, the phone changes with it.
//  fils():     reader-driven toggles (data-t-robe, -essayage, -solde, -promo, -collection): five spools, a pair of scissors.
//  ruban():    reader-driven range (data-v, 0 to 6): three ribbons hang from a rail, a pin slides down the measuring tape.
//  portes():   reader-driven choice (data-choice: five doors): the street of the workshop, and a label sewn under it.
//  tambours(): reader-driven toggles (data-t-tout, -choix, -camera, -visage, -suivi): two embroidery hoops.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, AN_OPT, AN_DEF, FI_OPT, FI_DEF, ADS, mood, sent, onTime, RU, opens, leftDays, PO_OPT, PO_DEF, TA_OPT, TA_DEF, TA, seen,
} from './application-iphone-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#1B0B1A'; const AUB = '#2C1229'; const PLUM = '#4A1F45'; const MAUVE = '#7A4A74'; const LILAC = '#CDB3C9'; const IVORY = '#F8F0E2'; const LINEN = '#DCCBB2';
const GOLD = '#E9B44C'; const TEAL = '#4FCDB9'; const DEEP = '#0F5B52'; const ROSE = '#FF8FA8'; const WINE = '#8C1D40'; const VELVET = '#6B1236'; const WOOD = '#B98A5A';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a cubic curve: start, then triples of points
const bez = (c, p, col, w, extra = '') => `<path d="M ${r1(c.X(p[0][0]))} ${r1(p[0][1])}${span(0, (p.length - 1) / 3 - 1).map((i) => ` C ${p.slice(1 + i * 3, 4 + i * 3).map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join(' ')}`).join('')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: GOLD });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes ${P}-s{0%{transform:translateY(0)}50%{transform:translateY(150px)}100%{transform:translateY(0)}}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const every = (opts) => span(0, (1 << opts.length) - 1).map((b) => Object.fromEntries(opts.map((o, i) => [o, !!(b & (1 << i))])));
const clip = (c, id, x, y, w, h, r = 0) => `<clipPath id="${id}"><rect x="${c.RX(x, w)}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`;

// ── shared drawings ───────────────────────────────────────────────────────
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
// aubergine cloth with a faint weave and a basted hem
const cloth = (c, x, y, w, h, col = AUB, r = 24) => box(c, x, y, w, h, col, r) + box(c, x + 14, y + 14, w - 28, h - 28, 'none', Math.max(4, r - 8), 'rgba(233,180,76,0.32)', 3, '14 12');
const bothSides = (p, x, y, s) => { const a = p.map(([dx, dy]) => [x + dx * s, y + dy * s]); return a.concat(p.slice().reverse().map(([dx, dy]) => [x - dx * s, y + dy * s])); };
// the dress form: (x, y) is the top of the neck, about 560 s high
const form = (c, x, y, s, body = LINEN) => box(c, x - 6 * s, y + 370 * s, 12 * s, 168 * s, WOOD, 4 * s) + poly(c, [[x - 74 * s, y + 552 * s], [x, y + 520 * s], [x + 74 * s, y + 552 * s]], WOOD, WOOD, 10 * s) + box(c, x - 21 * s, y - 18 * s, 42 * s, 22 * s, WOOD, 8 * s) + poly(c, bothSides([[20, 0], [24, 38], [92, 66], [104, 96], [86, 186], [58, 264], [92, 344], [84, 384]], x, y, s), body, body, 10 * s);
const JACKET = [[30, 44], [104, 66], [96, 186], [66, 268], [122, 350], [10, 372], [8, 180]];
const SLEEVE = [[98, 66], [128, 84], [170, 316], [122, 332], [96, 160]];
const SKIRT = [[62, 270], [118, 360], [176, 540], [0, 560], [0, 270]];
const side = (c, p, x, y, s, k, fill, st, w, extra = '') => poly(c, p.map(([a, b]) => [x + k * a * s, y + b * s]), fill, st, w, extra);
// the outfit, from paper pattern (0) to finished (4)
function outfit(c, x, y, s, stage) {
  const pair = (p, fill, st, w, extra) => side(c, p, x, y, s, 1, fill, st, w, extra) + side(c, p, x, y, s, -1, fill, st, w, extra);
  const dash = ` stroke-dasharray="${r1(12 * s)} ${r1(10 * s)}"`;
  if (stage === 0) return pair(SKIRT, 'none', GOLD, 4 * s, dash) + pair(SLEEVE, 'none', GOLD, 4 * s, dash) + pair(JACKET, 'rgba(248,240,226,0.35)', GOLD, 4 * s, dash);
  let g = '';
  if (stage >= 2) g += pair(SKIRT, IVORY, IVORY, 8 * s) + [[-0.72, 1], [-0.34, 1], [0.34, 1], [0.72, 1]].map(([k]) => seg(c, x + k * 66 * s, y + 380 * s, x + k * 164 * s, y + 536 * s, LINEN, 4 * s)).join('');
  else g += pair(SKIRT, 'none', GOLD, 4 * s, dash);
  g += stage >= 2 ? pair(SLEEVE, VELVET, VELVET, 8 * s) : pair(SLEEVE, 'none', GOLD, 4 * s, dash);
  g += pair(JACKET, WINE, WINE, 8 * s) + seg(c, x, y + 176 * s, x, y + 366 * s, NIGHT, 4 * s);
  if (stage === 2) g += [[96, 100], [84, 220], [104, 320], [150, 240]].map(([a, b]) => [1, -1].map((k) => seg(c, x + k * a * s - 14 * s, y + b * s, x + k * a * s + 14 * s, y + b * s - 8 * s, IVORY, 3 * s) + circle(c, x + k * a * s + 16 * s, y + b * s - 9 * s, 6 * s, { fill: TEAL })).join('')).join('');
  if (stage >= 3) g += [1, -1].map((k) => span(0, 6).map((i) => { const yy = y + (196 + i * 25) * s; const xx = x + k * 20 * s; return circle(c, xx, yy, 5.5 * s, { fill: GOLD }) + bez(c, [[xx + k * 6 * s, yy], [xx + k * 34 * s, yy - 16 * s], [xx + k * 34 * s, yy + 16 * s], [xx + k * 16 * s, yy + 8 * s]], GOLD, 3.6 * s); }).join('') + trail(c, [[x + k * 30 * s, y + 50 * s], [x + k * 8 * s, y + 180 * s], [x + k * 10 * s, y + 364 * s], [x + k * 118 * s, y + 344 * s]], GOLD, 5 * s) + trail(c, [[x + k * 122 * s, y + 318 * s], [x + k * 167 * s, y + 302 * s]], GOLD, 9 * s) + [[62, 104], [78, 130], [56, 148]].map(([a, b]) => circle(c, x + k * a * s, y + b * s, 5.5 * s, { fill: GOLD })).join('')).join('');
  if (stage >= 4) g += trail(c, bothSides([[174, 530], [90, 545], [0, 550]], x, y, s).slice(0, 6), GOLD, 7 * s);
  return g;
}
const mannequin = (c, x, y, s, stage) => form(c, x, y, s) + outfit(c, x, y, s, stage);
// a spool of thread seen from the side, (x, y) is its middle
const spool = (c, x, y, s, col, wood = WOOD) => box(c, x - 34 * s, y - 36 * s, 68 * s, 14 * s, wood, 5 * s) + box(c, x - 34 * s, y + 22 * s, 68 * s, 14 * s, wood, 5 * s) + box(c, x - 25 * s, y - 24 * s, 50 * s, 48 * s, col, 6 * s) + [-12, 0, 12].map((d) => seg(c, x - 22 * s, y + (d + 3) * s, x + 22 * s, y + (d - 3) * s, 'rgba(27,11,26,0.35)', 3 * s)).join('');
// an iPhone as a plain outline: screen is x+14, y+14, w-28, h-28; a pill at the top
const phone = (c, x, y, w, h, scr, o = {}) => { const k = w / 340; return box(c, x - 5 * k, y + h * 0.2, 7 * k, h * 0.09, o.edge || LILAC, 3) + box(c, x + w - 2 * k, y + h * 0.25, 7 * k, h * 0.14, o.edge || LILAC, 3) + box(c, x, y, w, h, NIGHT, 58 * k, o.edge || LILAC, 6 * k) + box(c, x + 14 * k, y + 14 * k, w - 28 * k, h - 28 * k, scr, 46 * k) + (o.pill === false ? '' : box(c, x + w / 2 - 46 * k, y + 30 * k, 92 * k, 26 * k, NIGHT, 13 * k)); };
const bell = (c, x, y, s, col) => `<path d="M ${r1(c.X(x) - 22 * s)} ${r1(y + 12 * s)} q ${7 * s} ${-6 * s} ${7 * s} ${-24 * s} a ${15 * s} ${15 * s} 0 0 1 ${30 * s} 0 q 0 ${18 * s} ${7 * s} ${24 * s} Z" fill="${col}"/>` + circle(c, x, y + 19 * s, 6 * s, { fill: col });
const lock = (c, x, y, s, col, shut = true) => box(c, x - 15 * s, y - 4 * s, 30 * s, 24 * s, col, 5 * s) + `<path d="M ${r1(c.X(x) - 9 * s)} ${r1(y - 4 * s)} v ${-8 * s} a ${9 * s} ${9 * s} 0 0 1 ${18 * s} 0${shut ? ` v ${8 * s}` : ''}" fill="none" stroke="${col}" stroke-width="${5 * s}" stroke-linecap="round"/>`;
// a head and shoulders
const head = (c, x, y, s, col, hair = NIGHT) => `<path d="M ${r1(c.X(x) - 26 * s)} ${r1(y + 46 * s)} a ${26 * s} ${26 * s} 0 0 1 ${52 * s} 0 Z" fill="${col}"/>` + circle(c, x, y - 3 * s, 18 * s, { fill: hair }) + circle(c, x, y + 1 * s, 14 * s, { fill: LINEN });
// a measuring tape, horizontal, with its ticks
const tapeH = (c, x, y, w, h, step = 26) => box(c, x, y, w, h, GOLD, 6) + span(1, Math.floor(w / step) - 1).map((i) => seg(c, x + i * step, y + 4, x + i * step, y + (i % 5 ? h * 0.36 : h * 0.6), NIGHT, 3)).join('');
const pin = (c, x, y, len, col) => seg(c, x, y, x, y + len, IVORY, 4) + circle(c, x, y, 11, { fill: col });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ip0'; const H = 670; const css = KEYS(P);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, AUB) + poly(c, [[946, 0], [1200, 0], [1200, H], [820, H]], PLUM);
  s += span(0, 3).map((i) => seg(c, 988 + i * 60, 104, 892 + i * 84, H, 'rgba(27,11,26,0.20)', 7)).join('');
  // the measuring tape along the bottom edge
  s += tapeH(c, -10, 612, 1220, 58, 30);
  s += mannequin(c, 1010, 118, 0.93, 4);
  // the phone, never opened, says when the fitting is
  const X = 606; const Y = 356; const W0 = 244; const H0 = 360; const m = X + W0 / 2;
  s += `<g class="${P}-mv" style="animation:${P}-u 5s ease-in-out infinite">${phone(c, X, Y, W0, H0, PLUM)}${num(c, m, Y + 118, '14:20', { size: 62, fill: IVORY, anchor: 'middle', font: 'serif' })}${box(c, X + 20, Y + 142, W0 - 40, 98, IVORY, 16)}${mid(c, m, Y + 183, t.note[0], 200, { size: 31, fill: NIGHT, weight: 600 })}${mid(c, m, Y + 222, t.note[1], 204, { size: 30, fill: DEEP, weight: 600 })}</g>`;
  s += tapeH(c, -10, 612, 1220, 58, 30);
  // the gold thread, from the spool to the needle in the jacket
  const thr = [[118, 540], [230, 640], [330, 470], [450, 560], [520, 610], [560, 520], [604, 500]];
  s += spool(c, 104, 540, 1.25, GOLD) + bez(c, thr, GOLD, 5) + `<g class="${P}-mv" style="animation:${P}-l 2.2s linear infinite">${bez(c, thr, IVORY, 3, ' stroke-dasharray="10 38"')}</g>` + bez(c, [[852, 480], [904, 440], [900, 366], [942, 352]], GOLD, 5) + seg(c, 934, 356, 986, 330, IVORY, 6);
  s += one(c, 60, 74, t.eyebrow, 760, { fill: GOLD, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: IVORY, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 176 + k * 92, l, 830, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += one(c, 60, 342, t.subtitle[0], 560, { size: 38, fill: C.fg, weight: 400 }) + one(c, 60, 392, t.subtitle[1], 560, { size: 38, fill: GOLD, weight: 600 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. a bride's year, the application closed ─────────────────────────────
export function annee(t, rtl, k0 = AN_DEF) {
  const c = ctx(rtl); const P = 'ipa'; const H = 1300; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const u = t.ui;
  s += cloth(c, 80, 166, 1040, 744) + poly(c, [[96, 780], [1104, 780], [1104, 896], [96, 896]], PLUM);
  // the dress grows on its form, month after month
  AN_OPT.forEach((k, i) => { s += on(k, mannequin(c, 330, 226, 1.16, i), ` data-stage="${i}"`); });
  // the thread from the needle to the phone
  const thr = [[470, 470], [540, 560], [600, 380], [668, 430]]; s += bez(c, thr, GOLD, 5) + `<g class="${P}-mv" style="animation:${P}-l 1.8s linear infinite">${bez(c, thr, IVORY, 3, ' stroke-dasharray="10 38"')}</g>`;
  // the phone
  const X = 676; const Y = 188; const W0 = 344; const H0 = 700; const sx = X + 14; const sy = Y + 14; const sw = W0 - 28; const sh = H0 - 28; const m = X + W0 / 2;
  s += phone(c, X, Y, W0, H0, PLUM, { pill: false }) + `<defs>${clip(c, `${P}-sc`, sx, sy, sw, sh, 46)}</defs>`;
  const wall = box(c, sx, sy, sw, sh, '#5A2A54') + poly(c, [[sx, sy + 420], [sx + sw, sy + 250], [sx + sw, sy + sh], [sx, sy + sh]], '#6E3A67');
  const clock = (d) => mid(c, m, sy + 96, d, sw - 10, { size: 31, fill: LILAC }) + num(c, m, sy + 190, u.time, { size: 96, fill: IVORY, anchor: 'middle', font: 'serif' });
  const scr = (k, inner) => on(k, `<g clip-path="url(#${P}-sc)">${inner}</g>${box(c, m - 46, Y + 30, 92, 26, NIGHT, 13)}`, ` data-screen="${k}"`);
  const pill = (y, w, col, str, ink) => box(c, m - w / 2, y, w, 62, col, 31) + mid(c, m, y + 42, str, w - 20, { size: 32, fill: ink, weight: 600 });
  s += scr('lien', box(c, sx, sy, sw, sh, IVORY) + box(c, sx, sy, sw, 132, LINEN) + mid(c, m, sy + 104, u.shop, sw - 20, { size: 34, fill: NIGHT, weight: 600 }) + box(c, sx + 20, sy + 160, sw - 40, 372, '#fff', 26, LINEN, 4) + mannequin(c, m, sy + 188, 0.44, 4) + mid(c, m, sy + 506, u.msg, sw - 54, { size: 31, fill: NIGHT }) + pill(sy + 566, sw - 52, DEEP, u.open, IVORY) + mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, sx + 18, sy + 558, sw - 36, 78, { stroke: TEAL, sw: 6, r: 39 })));
  s += scr('etape', wall + clock(u.date) + box(c, sx + 16, sy + 366, sw - 32, 176, IVORY, 26) + circle(c, sx + 52, sy + 406, 18, { fill: WINE }) + one(c, sx + 82, sy + 417, u.shop, 200, { size: 31, fill: MAUVE, weight: 600 }) + u.push.map((l, i) => one(c, sx + 36, sy + 468 + i * 44, l, sw - 60, { size: 32, fill: NIGHT, weight: i ? 600 : 400 })).join('') + lock(c, m, sy + 620, 1.2, IVORY) + mv(P, `${P}-b 2.2s ease-in-out infinite`, rect(c, sx + 9, sy + 359, sw - 18, 190, { stroke: GOLD, sw: 6, r: 30 })));
  s += scr('widget', wall + box(c, sx + 22, sy + 78, sw - 44, 330, IVORY, 34) + mid(c, m, sy + 134, u.fit, sw - 60, { size: 34, fill: MAUVE, weight: 600 }) + num(c, m, sy + 292, '12', { size: 170, fill: WINE, anchor: 'middle', font: 'serif' }) + mid(c, m, sy + 356, u.days, sw - 60, { size: 38, fill: NIGHT, weight: 600 }) + span(0, 7).map((i) => box(c, sx + 24 + (i % 4) * 70, sy + 440 + Math.floor(i / 4) * 96, 58, 58, [MAUVE, LILAC, MAUVE, LINEN, LILAC, MAUVE, LINEN, MAUVE][i], 15)).join('') + mv(P, `${P}-b 2.6s ease-in-out infinite`, rect(c, sx + 14, sy + 70, sw - 28, 346, { stroke: GOLD, sw: 6, r: 40 })));
  const F = m; const FY = sy + 300; const corner = (dx, dy) => trail(c, [[F + dx * 104, FY + dy * 62], [F + dx * 104, FY + dy * 104], [F + dx * 62, FY + dy * 104]], TEAL, 9);
  s += scr('photos', box(c, sx, sy, sw, sh, '#31142D') + span(0, 8).map((i) => { const a = sx + 14 + (i % 3) * 98; const b = sy + 70 + Math.floor(i / 3) * 196; return box(c, a, b, 90, 186, [MAUVE, '#94647F', '#6E3A67'][(i * 2) % 3], 14) + circle(c, a + 45, b + 62, 26, { fill: 'rgba(220,203,178,0.28)' }) + box(c, a + 16, b + 92, 58, 80, 'rgba(220,203,178,0.18)', 20); }).join('') + box(c, m - 134, sy + 166, 268, 430, NIGHT, 34) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => corner(a, b)).join('') + circle(c, F, FY - 6, 58, { fill: '#5E3A2A' }) + circle(c, F, FY + 4, 45, { fill: LINEN }) + circle(c, F - 16, FY, 5, { fill: NIGHT }) + circle(c, F + 16, FY, 5, { fill: NIGHT }) + `<path d="M ${r1(c.X(F) - 14)} ${FY + 20} q 14 12 28 0" fill="none" stroke="${NIGHT}" stroke-width="5" stroke-linecap="round"/>` + u.look.map((l, i) => mid(c, m, sy + 452 + i * 40, l, 250, { size: 32, fill: IVORY })).join('') + box(c, m - 62, sy + 514, 124, 58, TEAL, 29) + mid(c, m, sy + 555, u.yes, 110, { size: 36, fill: NIGHT, weight: 600 }) + mv(P, `${P}-s 3s ease-in-out infinite`, seg(c, F - 96, FY - 78, F + 96, FY - 78, TEAL, 5), ''));
  s += scr('activite', wall + clock(u.dday) + box(c, sx + 12, sy + 376, sw - 24, 258, NIGHT, 32) + mid(c, m, sy + 428, u.arrive, sw - 40, { size: 32, fill: IVORY, weight: 600 }) + num(c, m, sy + 512, u.at, { size: 72, fill: GOLD, anchor: 'middle', font: 'serif' }) + seg(c, sx + 44, sy + 556, sx + sw - 44, sy + 556, MAUVE, 10) + seg(c, sx + 44, sy + 556, sx + 190, sy + 556, TEAL, 10) + circle(c, sx + 190, sy + 556, 15, { fill: IVORY }) + mv(P, `${P}-b 1.6s ease-in-out infinite`, circle(c, sx + 190, sy + 556, 26, { stroke: TEAL, sw: 5 })) + mid(c, m, sy + 612, u.door, sw - 40, { size: 31, fill: LILAC }));
  // the year on a measuring tape
  s += tapeH(c, 80, 936, 1040, 62);
  AN_OPT.forEach((k, i) => { const x = 180 + i * 210; s += on(AN_OPT.filter((o) => o !== k), circle(c, x, 936, 9, { fill: LILAC }) + mid(c, x, 1040, t.month[i], 200, { size: 32, fill: LILAC })) + on(k, pin(c, x, 912, 56, ROSE) + circle(c, x, 912, 16, { fill: ROSE }) + mid(c, x, 1040, t.month[i], 200, { size: 36, fill: ROSE, weight: 600 }), ` data-month="${i}"`); });
  // the sentence sewn on a strip of ivory
  s += box(c, 80, 1066, 1040, 126, IVORY, 12) + box(c, 92, 1078, 1016, 102, 'none', 8, WINE, 2.5, '12 10');
  AN_OPT.forEach((k) => { s += on(k, one(c, 118, 1140, t.place[k], 290, { size: 34, font: 'serif', fill: WINE }) + t.what[k].map((l, i) => one(c, 440, 1120 + i * 44, l, 640, { size: 35, fill: NIGHT, weight: 500 })).join(''), ` data-note="${k}"`); });
  return s + foot(c, t, 1240) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. five threads to the phone ──────────────────────────────────────────
export function fils(t, rtl, s0 = FI_DEF) {
  const c = ctx(rtl); const P = 'ipf'; const H = 1172; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const all = every(FI_OPT); const of = (m) => all.filter((q) => mood(q) === m); const adsOf = (m) => every(ADS).filter((q) => mood(q) === m);
  s += cloth(c, 80, 166, 1040, 744);
  const X = 806; const Y = 210; const W0 = 270; const H0 = 560; const m = X + W0 / 2; const sy = (i) => 252 + i * 144;
  // the threads, one for each message; they end on the edge of the phone
  FI_OPT.forEach((k, i) => {
    const ad = ADS.includes(k); const col = ad ? ROSE : TEAL; const y = sy(i); const y2 = 330 + i * 80; const p = [[168, y], [560, y - 10], [640, y2], [X, y2]];
    s += when([{ [k]: 0 }], spool(c, 150, y, 1.15, MAUVE) + t.label[i].map((l, j) => one(c, 214, y - 8 + j * 40, l, 200, { size: 34, fill: '#A9879F' })).join(''), ` data-thread="${k}:0"`);
    s += when([{ [k]: 1 }], spool(c, 150, y, 1.15, col) + box(c, 200, y - 46, 200, 92, NIGHT, 14) + t.label[i].map((l, j) => one(c, 214, y - 8 + j * 40, l, 186, { size: 34, fill: col, weight: 600 })).join(''), ` data-thread="${k}:1"`);
    adsOf('sonne').concat(adsOf('silence')).forEach((q, j) => { if (q[k] === false || j > 2) return; const loud = mood(q) === 'sonne'; s += when([{ ...q, [k]: 1 }], bez(c, [[404, y], [580, y], [620, y2], [X, y2]], col, 6, loud ? '' : ' stroke-dasharray="4 14"') + (loud ? `<g class="${P}-mv" style="animation:${P}-l 1.2s linear infinite">${bez(c, [[404, y], [580, y], [620, y2], [X, y2]], IVORY, 3, ' stroke-dasharray="10 38"')}</g>` : ''), ` data-line="${loud ? 'loud' : 'soft'}"`); });
    s += when([{ promo: 1, collection: 1, [k]: 1 }], trail(c, [[404, y], [478, y], [520, y + 18 + (i % 2) * 22]], col, 6) + trail(c, [[X, y2], [X - 44, y2], [X - 70, y2 + 20]], col, 6), ' data-line="cut"');
    void p;
  });
  // the phone and what it has become
  s += phone(c, X, Y, W0, H0, PLUM);
  const face = { vide: bell(c, m, 420, 2.7, MAUVE), sonne: bell(c, m, 420, 2.7, GOLD) + [1, -1].map((k) => bez(c, [[m + k * 78, 372], [m + k * 100, 400], [m + k * 100, 436], [m + k * 78, 462]], GOLD, 7)).join('') + mv(P, `${P}-b 1.1s ease-in-out infinite`, circle(c, m, 420, 108, { stroke: GOLD, sw: 5 })), silence: bell(c, m, 420, 2.7, LILAC) + seg(c, m - 74, 486, m + 74, 346, ROSE, 13), coupe: bell(c, m, 420, 2.7, '#3A1A36') + cross(c, m, 418, 66, ROSE, 13) };
  Object.keys(face).forEach((k) => { const q = k === 'vide' ? all.filter((z) => !sent(z)) : k === 'sonne' ? of('sonne').filter((z) => sent(z)) : adsOf(k); s += when(q, face[k] + mid(c, m, 584, t.state[k][0], 236, { size: 36, fill: { sonne: GOLD, vide: LILAC }[k] || ROSE, weight: 600 }) + mid(c, X + W0 / 2, 812, t.state[k][1], 330, { size: 33, fill: IVORY }), ` data-mood="${k}"`); });
  // the scissors close on the threads at the second advertisement
  const sc = (shut) => { const x = 612; const y = 640; const a = shut ? 0.1 : 0.42; const L = 168; const R = 92; return [1, -1].map((k) => seg(c, x, y, x + k * Math.sin(a) * L, y - Math.cos(a) * L, shut ? ROSE : LILAC, 15) + seg(c, x, y, x - k * Math.sin(a + 0.25) * R, y + Math.cos(a + 0.25) * R, shut ? ROSE : LILAC, 13) + circle(c, x - k * Math.sin(a + 0.25) * (R + 32), y + Math.cos(a + 0.25) * (R + 32), 30, { stroke: shut ? ROSE : LILAC, sw: 13 })).join('') + circle(c, x, y, 9, { fill: NIGHT }); };
  s += when(of('sonne').concat(of('silence')).map(({ promo, collection }) => ({ promo, collection })).filter((q, i, a) => a.findIndex((z) => z.promo === q.promo && z.collection === q.collection) === i), sc(false), ' data-cut="0"') + when([{ promo: 1, collection: 1 }], sc(true), ' data-cut="1"');
  // two counts
  s += box(c, 80, 932, 508, 116, IVORY, 14) + box(c, 612, 932, 508, 116, IVORY, 14);
  span(0, 5).forEach((n) => { const q = all.filter((z) => sent(z) === n); s += when(q, num(c, 158, 1016, String(n), { size: 78, fill: NIGHT, anchor: 'middle', font: 'serif' }), ` data-sent="${n}"`); });
  span(0, 3).forEach((n) => { const q = all.filter((z) => onTime(z) === n); s += when(q, num(c, 690, 1016, String(n), { size: 78, fill: n ? DEEP : WINE, anchor: 'middle', font: 'serif' }), ` data-time="${n}"`); });
  s += one(c, 224, 1004, t.sent, 340, { size: 38, fill: NIGHT, weight: 500 }) + one(c, 752, 1004, t.seen, 350, { size: 38, fill: NIGHT, weight: 500 });
  return s + foot(c, t, 1108) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. three ribbons, one wedding ─────────────────────────────────────────
export function ruban(t, rtl, v0 = RU.def) {
  const c = ctx(rtl); const P = 'ipr'; const H = 1306; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const idx = span(0, RU.days.length - 1); let s = top(c, t, H);
  const Y0 = 304; const PX = 5.4; const yd = (d) => Y0 + d * PX; const RX0 = [452, 660, 868]; const RW = 172; const cols = [ROSE, GOLD, TEAL];
  s += cloth(c, 80, 166, 1040, 1010);
  // the rail and its three hooks
  s += box(c, 380, 252, 706, 18, WOOD, 9) + RX0.map((x) => seg(c, x + RW / 2, 262, x + RW / 2, 296, LILAC, 6)).join('');
  // the measuring tape, vertical, from day 0 to day 120
  s += box(c, 230, Y0 - 24, 96, 120 * PX + 60, GOLD, 8) + span(0, 24).map((i) => { const y = yd(i * 5); return seg(c, 236, y, i % 6 ? 250 : 262, y, NIGHT, 4); }).join('') + [0, 30, 60, 90, 120].map((d) => num(c, 294, yd(d) + 11, String(d), { size: 30, fill: NIGHT, anchor: 'middle', weight: 600 })).join('');
  // the ribbons
  const L = [RU.free, RU.flight, 132];
  RX0.forEach((x, i) => {
    const y2 = yd(L[i]); const v = i === 2 ? '' : poly(c, [[x, y2 - 2], [x + RW, y2 - 2], [x + RW, y2 + 26], [x + RW / 2, y2 + 4], [x, y2 + 26]], cols[i]);
    s += box(c, x, 296, RW, y2 - 296, cols[i], 5) + v + box(c, x + 14, 304, 5, Math.max(8, y2 - 312), 'rgba(27,11,26,0.25)', 2) + box(c, x + RW - 19, 304, 5, Math.max(8, y2 - 312), 'rgba(27,11,26,0.25)', 2);
  });
  s += t.name[1].map((l, j) => mid(c, RX0[1] + 86, 400 + j * 42, l, 150, { size: 38, fill: NIGHT, weight: 600 })).join('') + t.name[2].map((l, j) => mid(c, RX0[2] + 86, 400 + j * 42, l, 150, { size: 38, fill: NIGHT, weight: 600 })).join('') + t.name[0].map((l, j) => mid(c, RX0[0] + 86, 444 + j * 42, l, 190, { size: 36, fill: ROSE, weight: 600 })).join('');
  // the days with nothing, before the wedding
  s += box(c, RX0[1], yd(92) + 20, RW, 30 * PX - 34, 'none', 8, ROSE, 4, '10 10') + t.gap.map((l, j) => mid(c, RX0[1] + 86, yd(106) + 14 + j * 38, l, 168, { size: 33, fill: ROSE, weight: 600 })).join('');
  // the wedding
  s += circle(c, 128, yd(120) - 14, 18, { stroke: GOLD, sw: 6 }) + circle(c, 154, yd(120) - 14, 18, { stroke: IVORY, sw: 6 }) + mid(c, 158, yd(120) - 52, t.wed, 142, { size: 32, fill: IVORY, weight: 600 });
  // the pin and its line
  idx.forEach((i) => { const d = RU.days[i]; const y = yd(d); const tag = d === 120 ? y + 32 : Math.max(330, y);
    s += show([i], seg(c, 200, y, 1096, y, IVORY, 4, ' stroke-dasharray="3 12"') + (d === 120 ? '' : box(c, 86, tag - 58, 122, 104, IVORY, 12) + mid(c, 147, tag - 20, t.day, 116, { size: 31, fill: NIGHT }) + num(c, 147, tag + 30, String(d), { size: 48, fill: WINE, anchor: 'middle', font: 'serif' })) + circle(c, 220, y, 13, { fill: ROSE }) + mv(P, `${P}-b 1.8s ease-in-out infinite`, circle(c, 220, y, 23, { stroke: ROSE, sw: 5 })), ` data-pin="${d}"`); });
  // three phones under the ribbons
  RX0.forEach((x, i) => { const lim = [RU.free, RU.flight, Infinity][i]; const m = x + RW / 2; const yes = idx.filter((k) => opens(RU.days[k], lim)); const no = idx.filter((k) => !opens(RU.days[k], lim)); const badge = (ok) => box(c, x - 12, 1046, RW + 24, 104, ok ? IVORY : NIGHT, 16, ok ? cols[i] : ROSE, 4) + (ok ? tick(c, x + 24, 1098, 15, DEEP, 8) : cross(c, x + 24, 1098, 13, ROSE, 8)) + one(c, x + 52, 1110, ok ? t.open : t.closed, 128, { size: 36, fill: ok ? NIGHT : ROSE, weight: 600 });
    s += show(yes, badge(true), ` data-ribbon="${i}:1"`) + show(no, badge(false), ` data-ribbon="${i}:0"`); void m; });
  // what TestFlight still has
  s += [0, 1, 2].map((i) => mid(c, RX0[i] + 86, 236, t.limit[i], 208, { size: i === 2 ? 30 : 34, fill: cols[i], weight: 600 })).join('');
  idx.forEach((i) => { const f = leftDays(RU.days[i], RU.flight); s += show([i], num(c, RX0[1] + 86, 590, String(f), { size: 82, fill: f ? NIGHT : WINE, anchor: 'middle', font: 'serif' }) + num(c, RX0[1] + 86, 634, `${RU.flight} − ${Math.min(RU.days[i], RU.flight)}`, { size: 34, fill: NIGHT, anchor: 'middle', weight: 600 }), ` data-left="${f}"`); });
  return s + foot(c, t, 1236) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. the street of the workshop ─────────────────────────────────────────
export function portes(t, rtl, k0 = PO_DEF) {
  const c = ctx(rtl); const P = 'ipp'; const H = 1230; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  s += `<defs>${clip(c, `${P}-f`, 80, 166, 1040, 500, 20)}</defs><g clip-path="url(#${P}-f)">` + box(c, 80, 166, 1040, 500, PLUM) + span(0, 6).map((r) => span(0, 11).map((k) => box(c, 60 + k * 96 + (r % 2) * 48, 176 + r * 52, 88, 44, 'rgba(27,11,26,0.16)', 3)).join('')).join('') + box(c, 80, 622, 1040, 60, NIGHT) + '</g>';
  const cx = (i) => 184 + i * 208; const D = 160;
  PO_OPT.forEach((k, i) => {
    const x = cx(i); const others = PO_OPT.filter((o) => o !== k);
    const frame = (lit) => { const inn = lit ? '#FFE2A3' : '#2A1027'; const wood = lit ? GOLD : MAUVE; const ink = lit ? WINE : '#5B3355';
      if (k === 'public') return box(c, x - 94, 330, 188, 292, wood, 6) + box(c, x - 82, 342, 164, 268, inn, 3) + (lit ? mannequin(c, x, 372, 0.4, 4) : poly(c, [[x - 30, 400], [x + 30, 400], [x + 56, 580], [x - 56, 580]], '#40203B')) + span(0, 5).map((z) => poly(c, [[x - 88 + z * 29.4, 300], [x - 58.6 + z * 29.4, 300], [x - 63.6 + z * 32, 350], [x - 95.6 + z * 32, 350]], z % 2 ? (lit ? IVORY : MAUVE) : (lit ? WINE : '#3A1A36'))).join('');
      if (k === 'lien') return box(c, x - 62, 330, 124, 292, wood, 6) + box(c, x - 50, 342, 100, 280, inn, 3) + circle(c, x + 32, 484, 8, { fill: ink }) + [0, 1].map((z) => `<rect x="${r1(c.X(x) - 26 + z * 24)}" y="${402 + z * 14}" width="36" height="22" rx="11" fill="none" stroke="${ink}" stroke-width="7" transform="rotate(${c.rtl ? 30 : -30} ${r1(c.X(x))} 420)"/>`).join('');
      if (k === 'surmesure') return box(c, x - 74, 330, 148, 292, wood, 6) + box(c, x - 62, 342, 124, 280, inn, 3) + seg(c, x, 346, x, 618, wood, 6) + box(c, x - 44, 380, 88, 58, ink, 6) + box(c, x - 32, 394, 26, 30, inn, 2) + box(c, x + 6, 394, 26, 30, inn, 2) + circle(c, x - 14, 500, 6, { fill: ink }) + circle(c, x + 14, 500, 6, { fill: ink });
      if (k === 'testflight') return box(c, x - 80, 330, 160, 292, wood, 6) + box(c, x - 68, 342, 136, 280, inn, 3) + span(0, 6).map((z) => box(c, x - 66 + z * 19.4, 350, 17, lit && z > 3 ? 60 : 268, z % 2 ? ink : (lit ? '#B5365D' : '#4A2545'), 7)).join('') + (lit ? head(c, x + 38, 500, 1, WINE) + box(c, x + 12, 548, 52, 74, WINE, 6) : '');
      return box(c, x - 84, 402, 168, 150, wood, 10) + box(c, x - 72, 414, 144, 126, inn, 5) + box(c, x - 72, 414, 144, 26, ink, 5) + [0, 1, 2].map((z) => circle(c, x - 56 + z * 18, 427, 5, { fill: inn })).join('') + (lit ? mannequin(c, x, 452, 0.145, 4) : box(c, x - 40, 462, 80, 12, ink, 6) + box(c, x - 40, 486, 56, 12, ink, 6)) + box(c, x - 8, 552, 16, 70, wood); };
    s += on(others, frame(false) + box(c, x - 97, 184, 194, 96, '#33152F', 10) + t.sign[i].map((l, j) => mid(c, x, 224 + j * 40, l, 186, { size: 32, fill: LILAC })).join('')) + on(k, frame(true) + box(c, x - 97, 180, 194, 102, IVORY, 10, GOLD, 5) + t.sign[i].map((l, j) => mid(c, x, 222 + j * 42, l, 186, { size: 33, fill: WINE, weight: 600 })).join('') + mv(P, `${P}-b 2.4s ease-in-out infinite`, rect(c, x - 102, 175, 204, 112, { stroke: TEAL, sw: 5, r: 14 })) + poly(c, [[x - 70, 622], [x + 70, 622], [x + D * 0.62, 666], [x - D * 0.62, 666]], 'rgba(255,226,163,0.55)'), ` data-door="${k}"`);
    // who comes in, on the pavement
    const who = { public: [[-74, ROSE], [-37, TEAL], [0, GOLD], [37, LILAC], [74, IVORY]], lien: [[-24, ROSE], [24, TEAL]], surmesure: [[-44, TEAL], [0, TEAL], [44, TEAL]], testflight: [[-44, ROSE], [0, GOLD]], web: [[-48, ROSE], [0, LILAC], [48, TEAL]] }[k];
    s += on(k, who.map(([d, col], z) => head(c, x + d, 616, 0.98, col, z % 2 ? '#5E3A2A' : NIGHT)).join(''), ` data-who="${who.length}"`);
  });
  // the label sewn under the street
  s += box(c, 80, 706, 1040, 406, IVORY, 14) + box(c, 96, 722, 1008, 374, 'none', 8, WINE, 3, '14 12');
  [0, 1, 2].forEach((r) => { const y = 744 + r * 122; if (r) s += seg(c, 120, y - 12, 1080, y - 12, LINEN, 3); s += one(c, 124, y + 62, t.row[r], 270, { size: 40, font: 'serif', fill: WINE }); });
  PO_OPT.forEach((k) => { s += on(k, [0, 1, 2].map((r) => t.cell[k][r].map((l, j) => one(c, 420, 784 + r * 122 + j * 46, l, 660, { size: 38, fill: NIGHT, weight: 500 })).join('')).join(''), ` data-cells="${k}"`); });
  return s + foot(c, t, 1166) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. two embroidery hoops ───────────────────────────────────────────────
export function tambours(t, rtl, s0 = TA_DEF) {
  const c = ctx(rtl); const P = 'ipt'; const H = 1160; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  s += cloth(c, 80, 166, 1040, 862);
  const hoop = (x, y, r, fab) => circle(c, x, y, r, { fill: fab }) + circle(c, x, y, r, { stroke: WOOD, sw: 20 }) + circle(c, x, y, r - 13, { stroke: 'rgba(27,11,26,0.30)', sw: 4 }) + box(c, x - 20, y - r - 34, 40, 30, GOLD, 6) + seg(c, x - 34, y - r - 19, x + 34, y - r - 19, LILAC, 8);
  const A = [344, 512, 226]; const B = [878, 512, 200];
  s += hoop(...A, IVORY) + hoop(...B, IVORY);
  s += mid(c, A[0], 222, t.left, 500, { size: 38, font: 'serif', fill: GOLD }) + mid(c, B[0], 222, t.right, 480, { size: 38, font: 'serif', fill: GOLD });
  // twelve photos: three show the fitting, nine are her private life
  const mine = [1, 6, 8]; const GX = (i) => A[0] - 123 + (i % 4) * 82; const GY = (i) => 428 + Math.floor(i / 4) * 84;
  const photo = (x, y, i, k = 1) => { const f = mine.includes(i); const w = 76 * k; let g = box(c, x - w / 2, y - w / 2, w, w, f ? AUB : [LILAC, '#9CC9C0', '#E7C08B', '#D9A0AE'][i % 4], 9 * k); g += f ? mannequin(c, x, y - 25 * k, 0.105 * k, 4) : i % 3 === 0 ? circle(c, x, y - 4 * k, 15 * k, { fill: IVORY }) + box(c, x - 22 * k, y + 14 * k, 44 * k, 18 * k, IVORY, 9 * k) : i % 3 === 1 ? poly(c, [[x - 32 * k, y + 28 * k], [x - 6 * k, y - 14 * k], [x + 10 * k, y + 8 * k], [x + 18 * k, y - 2 * k], [x + 32 * k, y + 28 * k]], IVORY) : circle(c, x - 12 * k, y, 13 * k, { fill: IVORY }) + circle(c, x + 14 * k, y + 4 * k, 13 * k, { fill: IVORY }); return g; };
  s += span(0, TA.photos - 1).map((i) => photo(GX(i), GY(i), i, 0.92)).join('');
  // what is asked, seen on the first hoop
  s += when([{ tout: 1 }], circle(c, A[0], A[1], A[2], { stroke: ROSE, sw: 20 }) + mv(P, `${P}-b 2s ease-in-out infinite`, circle(c, A[0], A[1], A[2], { stroke: IVORY, sw: 6 })), ' data-ask="tout"');
  s += when([{ choix: 1 }], mine.map((i) => rect(c, GX(i) - 38, GY(i) - 38, 76, 76, { stroke: TEAL, sw: 8, r: 12 }) + circle(c, GX(i) + 32, GY(i) - 32, 15, { fill: DEEP }) + tick(c, GX(i) + 32, GY(i) - 33, 8, IVORY, 4)).join(''), ' data-ask="choix"');
  // the thread between the two hoops
  const thr = [[A[0] + 236, 512], [A[0] + 276, 440], [B[0] - 250, 584], [B[0] - 210, 512]]; const some = (n) => every(['tout', 'choix', 'camera']).filter((q) => (seen(q) > 0) === n);
  s += when(some(true), bez(c, thr, GOLD, 7) + `<g class="${P}-mv" style="animation:${P}-l 1.2s linear infinite">${bez(c, thr, IVORY, 3, ' stroke-dasharray="8 16"')}</g>`, ' data-flow="1"');
  // the second hoop: 12, 3 or 0 photos, and one more from the camera
  const small = (list, k, cols, gx, gy, x0, y0) => list.map((i, n) => photo(x0 + (n % cols) * gx, y0 + Math.floor(n / cols) * gy, i, k)).join('');
  s += when([{ tout: 1 }], small(span(0, 11), 0.76, 4, 66, 66, B[0] - 99, 400), ' data-seen="12"') + when([{ tout: 0, choix: 1 }], small(mine, 1.1, 3, 96, 96, B[0] - 96, 466), ' data-seen="3"') + when([{ tout: 0, choix: 0 }], mid(c, B[0], 482, t.none, 300, { size: 46, font: 'serif', fill: MAUVE }), ' data-seen="0"');
  s += when([{ camera: 1 }], box(c, B[0] - 34, 584, 68, 50, WINE, 10) + box(c, B[0] - 14, 574, 28, 14, WINE, 4) + circle(c, B[0], 610, 17, { fill: IVORY }) + circle(c, B[0], 610, 9, { fill: WINE }) + num(c, B[0] + 48, 624, '+ 1', { size: 40, fill: WINE, weight: 600 }), ' data-fresh="1"');
  // the count under the hoops
  [[{ tout: 1 }, 12], [{ tout: 0, choix: 1 }, 3], [{ tout: 0, choix: 0 }, 0]].forEach(([q, n]) => [0, 1].forEach((k) => { s += when([{ ...q, camera: k }], num(c, B[0] - 56, 798, `${n} + ${k} = ${n + k}`, { size: 56, fill: IVORY, anchor: 'middle', font: 'serif' }), ` data-total="${n + k}"`); }));
  s += one(c, B[0] + 98, 796, t.photos, 120, { size: 34, fill: LILAC }) + num(c, A[0], 804, '12', { size: 62, fill: IVORY, anchor: 'middle', font: 'serif' });
  // two answers without a photo
  const card = (x, q, col, a, b, ic, attr) => when([q], box(c, x, 836, 488, 160, NIGHT, 16, col, 4) + ic + one(c, x + 132, 906, a, 350, { size: 38, fill: col, weight: 600 }) + one(c, x + 132, 956, b, 356, { size: 33, fill: IVORY }), attr);
  const fx = 176; const fy = 918; const fc = (col) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => trail(c, [[fx + a * 40, fy + b * 22], [fx + a * 40, fy + b * 40], [fx + a * 22, fy + b * 40]], col, 6)).join('') + circle(c, fx, fy, 24, { fill: LINEN }) + circle(c, fx - 9, fy - 3, 3.5, { fill: NIGHT }) + circle(c, fx + 9, fy - 3, 3.5, { fill: NIGHT });
  s += card(104, { visage: 1 }, TEAL, t.face[0], t.ans[0], fc(TEAL), ' data-face="1"') + card(104, { visage: 0 }, LILAC, t.face[1], t.ans[1], span(0, 8).map((i) => circle(c, 151 + (i % 3) * 25, 894 + Math.floor(i / 3) * 25, 8, { fill: LILAC })).join(''), ' data-face="0"');
  const eye = (col) => `<path d="M ${r1(c.X(684) - 40)} 918 q 40 -44 80 0 q -40 44 -80 0 Z" fill="none" stroke="${col}" stroke-width="6"/>` + circle(c, 684, 918, 13, { fill: col });
  s += card(608, { suivi: 1 }, ROSE, t.track[0], t.trk[0], eye(ROSE), ' data-track="1"') + card(608, { suivi: 0 }, TEAL, t.track[1], t.trk[1], eye(TEAL) + seg(c, 648, 954, 720, 882, TEAL, 7), ' data-track="0"');
  return s + foot(c, t, 1092) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const toggles = (w, opts, def) => ({ type: 'toggles', label: w.label, options: opts.map((value, i) => ({ value, label: w.options[i], on: def[value] })), readout: (v) => w.say(v) });
export const anneeControls = (locale) => choice(words(locale).annee, AN_OPT, AN_DEF);
export const portesControls = (locale) => choice(words(locale).portes, PO_OPT, PO_DEF);
export const filsControls = (locale) => toggles(words(locale).fils, FI_OPT, FI_DEF);
export const tamboursControls = (locale) => toggles(words(locale).tambours, TA_OPT, TA_DEF);
export function rubanControls(locale) {
  const w = words(locale).ruban;
  return { type: 'range', label: w.label, min: 0, max: RU.days.length - 1, step: 1, default: RU.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
