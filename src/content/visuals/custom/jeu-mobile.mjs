// Bespoke animated figures for the 2027 post "Créer un jeu mobile" (from grey shapes to the stores).
//  coverArt():  the cover; a phone held sideways, the same scene grey on one half and dressed on the other.
//  habillage(): the scene drawn twice at the same positions, grey shapes then a night city, one character running the same
//               path in both; three versions of the prototype and who plays again. Animated.
//  saut():      reader-driven range (data-v, 0 to 300 ms): the delay between the finger and the jump; the flight, the
//               obstacle cleared or hit, the two heights.
//  moteur():    reader-driven choice (data-choice: action, plateau, quiz, duel): a phone showing the game and the six parts
//               plugged into it, needed, optional or not needed.
//  niveaux():   reader-driven choice (data-choice: mur, plat, regle): ten steps of difficulty, one dot per player who stops.
//  triche():    reader-driven toggles (data-t-unique, data-t-rejeu, data-t-rythme): four results go down through three gates
//               to a podium.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 29 px.
import { C, ctx, text, rect, circle, open, dots } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, TEST, JUMP, JUMP_VS, JUMP_LAST, arc, jumpState, KIND, KIND_OPT, KIND_DEF, PARTS,
  LV, LV_OPT, LV_DEF, LV_START, lost, worst, endOf, CH_OPT, CH_COMBOS, chKey, board,
} from './jeu-mobile-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#11131F';
const DEEP = '#090A12';
const EDGE = '#343A57';
const GREY = '#6F748C';
const PALE = '#A9AEC4';
const MINT = '#7FE0C2';
const SKY = '#93B7FF';
const PINK = '#F2A0C6';
const GOLD = '#F2B544';
const CORAL = '#FF8B73';
const CREAM = '#F6EBD6';
const INK = '#10121C';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, dash = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__jmOver (used by a check script only)
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__jmOver) globalThis.__jmOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 30); return say(c, x, y, str, { size: 30, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 76, t.title, 1040, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 128, t.header, 1040, { size: 31, fill: GOLD }) + one(c, 80, 180, t.lead, 1040, { size: 31, fill: C.fg });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1040, { size: 33, fill: C.fg }) + one(c, 80, y + 48, t.foot, 1040, { size: 30, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const panel = (c, x, y, w, h, o = {}) => rect(c, x, y, w, h, { fill: NIGHT, stroke: EDGE, sw: 2, r: 14, ...o });
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;

// the character: its front foot is at x, its feet at y. Plain block, or cat.
const block = (c, x, y, col = PALE) => rect(c, x - 44, y - 46, 44, 46, { fill: col, stroke: 'none', r: 4 });
const cat = (c, x, y, col = CREAM) => {
  const d = c.rtl ? -1 : 1; const X = (v) => r1(c.X(x + v));
  return `<path d="M ${X(-42)} ${y - 18} q ${-16 * d} -6 ${-12 * d} -30" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`
    + `<ellipse cx="${X(-28)}" cy="${y - 19}" rx="19" ry="12" fill="${col}"/>` + circle(c, x - 10, y - 32, 13, { fill: col })
    + poly(c, [[x - 21, y - 38], [x - 19, y - 56], [x - 9, y - 43]], col) + poly(c, [[x - 9, y - 43], [x - 1, y - 55], [x + 1, y - 37]], col)
    + [-42, -34, -20, -12].map((v) => seg(c, x + v, y - 12, x + v, y - 3, col, 6)).join('') + circle(c, x - 5, y - 33, 2.6, { fill: INK });
};
const star = (c, x, y, r, col) => poly(c, Array.from({ length: 10 }, (_, i) => { const a = (Math.PI * i) / 5 - Math.PI / 2; const k = i % 2 ? r * 0.45 : r; return [x + k * Math.cos(a), y + k * Math.sin(a)]; }), col);

// ── the scene of terraces, used by the cover and by the first figure ──────
const ROOFS = [[0, 220, 104], [312, 186, 156], [586, 178, 92], [846, 194, 148]]; // x, width, height
const HOPS = [[190, 360], [470, 640], [738, 900]]; // the front foot leaves at, lands at
const roofAt = (i) => ROOFS[i][2];
const hopY = (i, k) => { const a = roofAt(i); const b = roofAt(i + 1); return a + (b - a) * k + 4 * 78 * k * (1 - k); };
const PRIZES = HOPS.map(([a, b], i) => [(a + b) / 2 - 18, hopY(i, 0.5) + 28]);
function terraces(c, x, y, k, dressed) {
  // x: left of the scene, y: its ground line, k: scale
  return ROOFS.map(([rx, w, h], i) => {
    const X0 = x + rx * k; const W0 = w * k; const Y0 = y - h * k;
    if (!dressed) return rect(c, X0, Y0, W0, h * k, { fill: '#3A3F55', stroke: GREY, sw: 2, r: 0 });
    const wall = ['#2B4A78', '#6A3F6B', '#2F6B6A', '#7A4B3A'][i];
    let s = rect(c, X0, Y0, W0, h * k, { fill: wall, stroke: 'none' }) + rect(c, X0 - 5 * k, Y0, W0 + 10 * k, 11 * k, { fill: CREAM, stroke: 'none', r: 2 });
    const n = Math.floor((w - 30) / 44); const rows = h > 120 ? 2 : 1;
    for (let r = 0; r < rows; r += 1) for (let j = 0; j < n; j += 1) {
      const on = (i * 3 + j * 2 + r) % 3 !== 0;
      s += rect(c, X0 + (22 + j * 44) * k, Y0 + (32 + r * 52) * k, 22 * k, 32 * k, { fill: on ? GOLD : INK, stroke: 'none', r: 10 * k });
    }
    return s;
  }).join('');
}
const linen = (c, x1, y1, x2, y2) => {
  const at = (k) => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k + 34 * k * (1 - k)];
  return trail(c, [0, 0.25, 0.5, 0.75, 1].map(at), PALE, 2) + [[0.2, PINK], [0.42, CREAM], [0.64, SKY]].map(([k, col]) => { const [a, b] = at(k); return rect(c, a, b, 20, 26, { fill: col, stroke: 'none', r: 2 }); }).join('');
};
function sceneOf(c, x, y, k, dressed) {
  let s = terraces(c, x, y, k, dressed);
  PRIZES.forEach(([px, h]) => { s += dressed ? star(c, x + px * k, y - h * k, 17 * k, GOLD) : circle(c, x + px * k, y - h * k, 13 * k, { fill: 'none', stroke: PALE, sw: 3 }); });
  return s;
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'jm0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += one(c, 80, 92, t.eyebrow, 640, { fill: GOLD }) + end(c, 1120, 92, 'symloop.com', 300, { fill: C.fg55 });
  t.title.forEach((l, i) => { s += one(c, 80, 232 + i * 96, l, 500, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += one(c, 80, 412 + i * 46, l, 470, { size: 32, fill: C.fg70 }); });
  // the phone, held sideways
  const X0 = 560; const Y0 = 176; const PW = 560; const PH = 330; const M = X0 + PW / 2; const G = Y0 + PH - 14;
  s += rect(c, X0 - 26, Y0 - 14, PW + 52, PH + 28, { fill: '#1A1D2E', stroke: PALE, sw: 3, r: 38 });
  const half = (id, x) => `<clipPath id="${id}"><rect x="${r1(c.RX(x, PW / 2))}" y="${Y0}" width="${PW / 2}" height="${PH}"/></clipPath>`;
  s += `<defs>${half(`${P}-a`, X0)}${half(`${P}-b`, M)}</defs>`;
  const k = 0.54; const roof = [[-10, 128, 88], [172, 190, 128], [402, 170, 96]];
  const hop = (q) => [X0 + 120 + 220 * q, G - (88 + 40 * q + 4 * 92 * q * (1 - q))];
  const draw = (d) => {
    let g = rect(c, X0, Y0, PW, PH, { fill: d ? '#171B3D' : '#20222E', stroke: 'none' });
    if (d) g += circle(c, X0 + 486, Y0 + 62, 30, { fill: CREAM }) + circle(c, X0 + 474, Y0 + 54, 27, { fill: '#171B3D' }) + [[330, 40], [380, 96], [430, 34], [300, 88]].map(([a, b]) => circle(c, X0 + a, Y0 + b, 2.6, { fill: CREAM })).join('');
    roof.forEach(([rx, w, h], i) => {
      const x = X0 + rx; const y = G - h;
      g += rect(c, x, y, w, h + 14, { fill: d ? ['#2B4A78', '#6A3F6B', '#2F6B6A'][i] : '#3A3F55', stroke: d ? 'none' : GREY, sw: 2 });
      if (d) { g += rect(c, x - 4, y, w + 8, 9, { fill: CREAM, stroke: 'none', r: 2 }); for (let j = 0; j < Math.floor((w - 20) / 38); j += 1) for (let r = 0; r < 2; r += 1) g += rect(c, x + 18 + j * 38, y + 26 + r * 42, 18, 26, { fill: (i + j + r) % 3 ? GOLD : INK, stroke: 'none', r: 8 }); }
    });
    const prize = [[250, 250], [470, 168]];
    prize.forEach(([a, b]) => { g += d ? star(c, X0 + a + 60, G - b, 17, GOLD) : circle(c, X0 + a - 150, G - b + 40, 12, { stroke: PALE, sw: 3 }); });
    return g;
  };
  s += `<g clip-path="url(#${P}-a)">${draw(false)}${trail(c, [0, 0.12, 0.24, 0.36, 0.48].map(hop), PALE, 3, '3 9')}</g>`;
  s += `<g clip-path="url(#${P}-b)">${draw(true)}</g>`;
  const [ax, ay] = hop(0.16); const [bx, by] = hop(0.86);
  s += block(c, ax, ay) + cat(c, bx + 40, by - 6) + seg(c, M, Y0, M, Y0 + PH, GOLD, 5);
  s += mid(c, X0 + PW / 4, 572, t.left, 270, { size: 32, fill: PALE }) + mid(c, X0 + (3 * PW) / 4, 572, t.right, 270, { size: 32, fill: GOLD });
  const css = `@keyframes ${P}-g{0%,100%{opacity:0}50%{opacity:.8}}`;
  s += mv(P, `${P}-g 3s ease-in-out infinite`, seg(c, M, Y0, M, Y0 + PH, CREAM, 9));
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. the same game, before and after the art ────────────────────────────
export function habillage(t, rtl) {
  const c = ctx(rtl); const P = 'jmh'; const H = 1392; const sg = rtl ? -1 : 1;
  const FX = 80; const FW = 1040; const FH = 372; const Y1 = 206; const Y2 = 598;
  // one path for both frames: run on a roof, hop, run, hop
  const pts = []; const add = (x, h) => pts.push([x, h]);
  add(70, roofAt(0));
  HOPS.forEach(([a, b], i) => { for (let q = 0; q <= 8; q += 1) add(a + ((b - a) * q) / 8, hopY(i, q / 8)); });
  add(1010, roofAt(3));
  const X9 = 70; const LEN = 1010 - X9; const H0 = roofAt(0);
  const frames = pts.map(([x, h]) => `${r1(4 + ((x - X9) / LEN) * 84)}%{transform:translate(${r1(sg * (x - X9))}px,${r1(H0 - h)}px);opacity:1}`).join('');
  const lx = r1(sg * LEN); const ly = r1(H0 - roofAt(3));
  const css = `@keyframes ${P}-go{0%{transform:translate(0,0);opacity:0}${frames}94%{transform:translate(${lx}px,${ly}px);opacity:1}100%{transform:translate(${lx}px,${ly}px);opacity:0}}`;
  let s = top(c, t, H) + `<defs><linearGradient id="${P}-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141736"/><stop offset="1" stop-color="#3A2C5E"/></linearGradient><clipPath id="${P}-c"><rect x="${FX}" y="0" width="${FW}" height="${H}"/></clipPath></defs>`;
  const path = (y) => trail(c, pts.map(([x, h]) => [FX + x - 20, y + FH - h - 22]), tint(PALE, 0.5), 3, '2 11');
  // grey
  s += rect(c, FX, Y1, FW, FH, { fill: '#1E202B', stroke: EDGE, sw: 2 }) + `<g clip-path="url(#${P}-c)">${sceneOf(c, FX, Y1 + FH, 1, false)}</g>` + path(Y1);
  s += block(c, FX + X9, Y1 + FH - H0) + one(c, FX + 24, Y1 + 46, t.up, 640, { size: 32, fill: PALE, weight: 500 });
  // dressed
  s += rect(c, FX, Y2, FW, FH, { fill: `url(#${P}-n)`, stroke: EDGE, sw: 2 }) + circle(c, FX + 940, Y2 + 74, 36, { fill: CREAM }) + circle(c, FX + 926, Y2 + 64, 32, { fill: '#1A1A3E' });
  s += [[60, 96], [170, 140], [300, 92], [420, 74], [560, 108], [690, 62], [780, 128], [860, 44]].map(([a, b]) => circle(c, FX + a, Y2 + b, 2.8, { fill: CREAM })).join('');
  s += poly(c, [[0, 60], [90, 128], [190, 84], [330, 160], [520, 96], [700, 170], [860, 110], [1040, 150], [1040, 0], [0, 0]].map(([a, b]) => [FX + a, Y2 + FH - b]), '#241F48');
  s += linen(c, FX + 220, Y2 + FH - 92, FX + 312, Y2 + FH - 118) + linen(c, FX + 764, Y2 + FH - 70, FX + 846, Y2 + FH - 96);
  s += `<g clip-path="url(#${P}-c)">${sceneOf(c, FX, Y2 + FH, 1, true)}</g>` + cat(c, FX + X9, Y2 + FH - H0) + one(c, FX + 24, Y2 + 46, t.down, 640, { size: 32, fill: GOLD, weight: 500 });
  s += mv(P, `${P}-go 8s linear infinite`, block(c, FX + X9, Y1 + FH - H0, GOLD)) + mv(P, `${P}-go 8s linear infinite`, cat(c, FX + X9, Y2 + FH - H0, GOLD));
  // three versions, eight people each
  const Y3 = 992; s += panel(c, 80, Y3, 1040, 266) + one(c, 104, Y3 + 48, t.ask, 990, { size: 32, fill: C.fg, weight: 500 });
  TEST.again.forEach((n, i) => {
    const x = 104 + i * 340; const last = i === TEST.again.length - 1; const col = last ? MINT : PALE;
    s += one(c, x, Y3 + 106, t.ver(i + 1), 150, { fill: col, weight: 500 }) + end(c, x + 300, Y3 + 106, t.res(n), 150, { fill: col, weight: 500 });
    for (let j = 0; j < TEST.people; j += 1) { const on = j < n; const px = x + 16 + j * 38; s += circle(c, px, Y3 + 140, 9, { fill: on ? col : 'none', stroke: on ? col : GREY, sw: 2.5 }) + `<path d="M ${r1(c.X(px - 13))} ${Y3 + 176} q 0 -20 ${13 * sg} -20 q ${13 * sg} 0 ${13 * sg} 20 Z" fill="${on ? col : 'none'}" stroke="${on ? col : GREY}" stroke-width="2.5"/>`; }
    s += one(c, x, Y3 + 226, t.what[i], 310, { fill: C.fg70 });
    if (i) s += seg(c, x - 24, Y3 + 82, x - 24, Y3 + 236, EDGE, 2);
  });
  return s + foot(c, t, 1314) + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 2. the finger, the delay and the jump ─────────────────────────────────
export function saut(t, rtl, v0 = JUMP.def) {
  const c = ctx(rtl); const P = 'jms'; const H = 1262; const css = [base(P)]; const sg = rtl ? -1 : 1;
  const K = 2.8; const G = 626; const OX = 640; const X = (u) => OX + u * K; // u: pixels of the game from the middle of the obstacle
  const touch = -JUMP.before; const edge = -JUMP.obW / 2;
  const group = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H) + `<defs><clipPath id="${P}-c"><rect x="82" y="208" width="1036" height="466" rx="14"/></clipPath></defs>` + panel(c, 80, 206, 1040, 470);
  // ground, obstacle, the place of the finger
  s += rect(c, 82, G, 1036, 48, { fill: '#23283F', stroke: 'none' }) + seg(c, 82, G, 1118, G, SKY, 4);
  s += rect(c, X(edge), G - JUMP.obH * K, JUMP.obW * K, JUMP.obH * K, { fill: tint(CORAL, 0.25), stroke: CORAL, sw: 4, r: 6 }) + seg(c, X(edge) + 8, G - 8, X(-edge) - 8, G - JUMP.obH * K + 8, CORAL, 3) + seg(c, X(edge) + 8, G - JUMP.obH * K + 8, X(-edge) - 8, G - 8, CORAL, 3);
  s += seg(c, X(touch), 272, X(touch), G, GOLD, 3, ' stroke-dasharray="4 10"') + circle(c, X(touch), 292, 13, { fill: GOLD }) + circle(c, X(touch), 292, 24, { stroke: GOLD, sw: 3 }) + one(c, X(touch) + 38, 268, t.touch, 220, { size: 32, fill: GOLD, weight: 500 });
  css.push(`@keyframes ${P}-tap{0%,26%{opacity:0}30%{opacity:1}40%,100%{opacity:0}}`);
  const T = 4.6; const START = 110; const LAST = 1086; const pc = (x) => ((x - START) / (LAST - START)) * 82; const tapAt = pc(X(touch));
  css.push(`@keyframes ${P}-tap2{0%,${r1(tapAt - 2)}%{opacity:0}${r1(tapAt)}%{opacity:1}${r1(tapAt + 12)}%,100%{opacity:0}}`);
  s += mv(P, `${P}-tap2 ${T}s linear infinite`, circle(c, X(touch), 292, 34, { stroke: GOLD, sw: 6 }));
  JUMP_VS.forEach((v) => {
    const k = jumpState(v); const col = k.ok ? MINT : CORAL; const from = touch + k.run; const stop = k.ok ? from + JUMP.length : edge;
    const flown = Math.max(0, stop - from); const n = 12; const line = []; for (let i = 0; i <= n; i += 1) { const u = (flown * i) / n; line.push([X(from + u), G - arc(u) * K]); }
    let g = seg(c, X(touch), G + 24, X(Math.min(from, stop)), G + 24, GOLD, 8);
    if (flown > 0) g += trail(c, line.map(([a, b]) => [a - 22, b - 23]), col, 4, '3 11');
    // poses along the flight
    (k.ok ? [0.2, 0.5, 0.8].filter((q) => Math.abs(flown * q - k.u) > 26) : flown > 60 ? [0.5] : []).forEach((q) => { g += `<g opacity="0.32">${cat(c, X(from + flown * q), G - arc(flown * q) * K, col)}</g>`; });
    g += cat(c, X(k.ok ? edge : stop), G - (k.ok ? arc(k.u) : flown ? arc(flown) : 0) * K, col);
    if (!k.ok) { const hy = G - arc(flown) * K - 24; g += [[-34, -34], [-44, -6], [-14, -46]].map(([a, b]) => seg(c, X(edge) + a * 0.5, hy + b * 0.5 - 22, X(edge) + a, hy + b - 26, GOLD, 4)).join(''); }
    // the runner of this state
    const name = `${P}-r${v}`; const stops = []; const put = (x, y, o = 1) => stops.push(`${r1(4 + pc(x))}%{transform:translate(${r1(sg * (x - START))}px,${r1(y - G)}px);opacity:${o}}`);
    put(START, G); if (flown > 0) line.forEach(([a, b]) => put(a, b)); else put(X(stop), G);
    if (k.ok) put(LAST, G); else { const p = 4 + pc(X(stop)); const xe = X(stop) - 26; stops.push(`${r1(p + 5)}%{transform:translate(${r1(sg * (xe - START))}px,0px);opacity:1}`, `${r1(p + 24)}%{transform:translate(${r1(sg * (xe - START))}px,0px);opacity:1}`, `${r1(p + 30)}%{transform:translate(${r1(sg * (xe - START))}px,0px);opacity:0}`); }
    const ex = r1(sg * ((k.ok ? LAST : X(stop) - 26) - START));
    css.push(`@keyframes ${name}{0%{transform:translate(0,0);opacity:0}${stops.join('')}${k.ok ? `92%{transform:translate(${ex}px,0px);opacity:0}` : ''}100%{transform:translate(${ex}px,0px);opacity:0}}`);
    css.push(`div[data-v="${v}"]>svg .${P}-run${v}{animation:${name} ${T}s linear infinite}`);
    g += `<g clip-path="url(#${P}-c)"><g class="${P}-mv ${P}-run${v}" opacity="0">${cat(c, START, G, CREAM)}</g></g>`;
    g += end(c, 1096, 256, k.ok ? t.pass : t.hit, 260, { size: 40, fill: col, weight: 500 });
    s += group(v, g, ` data-feet="${k.feet}" data-ok="${k.ok}"`);
  });
  // the ruler: from the finger to the jump
  const RY = 700; const RX = 118; const RW = 964; const at = (v) => RX + (v / JUMP.max) * RW; const lim = at(JUMP_LAST + JUMP.step / 2);
  s += panel(c, 80, RY, 1040, 172) + one(c, 104, RY + 46, t.scale, 640, { size: 31, fill: C.fg, weight: 500 });
  s += rect(c, RX, RY + 78, lim - RX, 26, { fill: tint(MINT, 0.32), stroke: 'none' }) + rect(c, lim, RY + 78, RX + RW - lim, 26, { fill: tint(CORAL, 0.32), stroke: 'none' });
  JUMP_VS.forEach((v) => { s += seg(c, at(v), RY + 72, at(v), RY + 110, v % 100 ? EDGE : PALE, v % 100 ? 2 : 3); if (v % 100 === 0) s += say(c, at(v), RY + 148, fig(c, v), { size: 30, fill: C.fg70, anchor: 'middle' }); });
  JUMP_VS.forEach((v) => { const col = jumpState(v).ok ? MINT : CORAL; s += group(v, rect(c, RX, RY + 84, at(v) - RX, 14, { fill: GOLD, stroke: 'none' }) + circle(c, at(v), RY + 91, 17, { fill: col, stroke: NIGHT, sw: 5 }) + end(c, 1096, RY + 48, rtl ? `${iso(v)} ملّي ثانية` : `${v} ms`, 300, { size: 40, font: 'serif', fill: col })); });
  // the two heights
  const BY = 892; const S = 7.4; const BX = 500;
  s += panel(c, 80, BY, 1040, 214) + one(c, 104, BY + 56, t.feet, 400, { size: 29, fill: C.fg }) + one(c, 104, BY + 118, t.ob, 400, { size: 29, fill: C.fg });
  s += rect(c, BX + 34, BY + 90, JUMP.obH * S * 0.62, 40, { fill: tint(CORAL, 0.55), stroke: 'none', r: 4 }) + one(c, BX + 50 + JUMP.obH * S * 0.62, BY + 121, t.px(JUMP.obH), 160, { fill: CORAL, weight: 500 }) + seg(c, BX + 34 + JUMP.obH * S * 0.62, BY + 22, BX + 34 + JUMP.obH * S * 0.62, BY + 138, CORAL, 3, ' stroke-dasharray="4 8"');
  JUMP_VS.forEach((v) => { const k = jumpState(v); const col = k.ok ? MINT : CORAL; const w = k.feet * S * 0.62; s += group(v, rect(c, BX + 34, BY + 28, Math.max(w, 3), 40, { fill: col, stroke: 'none', r: 4 }) + one(c, BX + 50 + Math.max(w, k.feet < 50 ? JUMP.obH * S * 0.62 : w), BY + 59, t.px(k.feet), 160, { fill: col, weight: 500 }) + one(c, 104, BY + 184, t.state(v), 560, { size: 32, fill: col, weight: 500 }) + end(c, 1096, BY + 184, t.run(v), 440, { size: 29, fill: GOLD })); });
  return s + foot(c, t, 1166) + `<style>${[...new Set(css)].filter((x) => !x.includes(`${P}-tap{`)).join('')}${calm(P)}</style></svg>`;
}

// ── 3. the kind of game and its parts ─────────────────────────────────────
const LIT = [GREY, GOLD, MINT];
const ICON = {
  engine: (c, x, y, col) => circle(c, x, y, 13, { stroke: col, sw: 5 }) + Array.from({ length: 8 }, (_, i) => { const a = (Math.PI * i) / 4; return seg(c, x + 18 * Math.cos(a), y + 18 * Math.sin(a), x + 24 * Math.cos(a), y + 24 * Math.sin(a), col, 6); }).join(''),
  app: (c, x, y, col) => rect(c, x - 14, y - 24, 28, 48, { stroke: col, sw: 4, r: 6 }) + seg(c, x - 4, y + 16, x + 4, y + 16, col, 4),
  web: (c, x, y, col) => rect(c, x - 25, y - 20, 50, 40, { stroke: col, sw: 4, r: 5 }) + seg(c, x - 25, y - 8, x + 25, y - 8, col, 4) + circle(c, x - 17, y - 14, 2, { fill: col }),
  content: (c, x, y, col) => [-15, 0, 15].map((d, i) => rect(c, x - 24, y + d - 5, [48, 36, 42][i], 9, { fill: col, stroke: 'none', r: 3 })).join(''),
  server: (c, x, y, col) => [-13, 13].map((d) => rect(c, x - 24, y + d - 10, 48, 20, { stroke: col, sw: 4, r: 4 }) + circle(c, x - 14, y + d, 3, { fill: col })).join(''),
  live: (c, x, y, col) => trail(c, [[x - 26, y], [x - 12, y], [x - 5, y - 20], [x + 6, y + 18], [x + 13, y], [x + 26, y]], col, 5),
};
export function moteur(t, rtl, k0 = KIND_DEF) {
  const c = ctx(rtl); const P = 'jmm'; const H = 1196; const css = [base(P)];
  const only = (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  const PX = 452; const PW = 296; const PY = 216; const PH = 606; const BW = 310; const BH = 182; const slot = (i) => ({ x: i < 3 ? 80 : 810, y: 216 + (i % 3) * 212, left: i < 3 });
  const order = ['engine', 'app', 'web', 'content', 'server', 'live'];
  order.forEach((p, i) => {
    const b = slot(i); const cy = b.y + BH / 2; const wx1 = b.left ? b.x + BW : PX + PW; const wx2 = b.left ? PX : b.x;
    s += panel(c, b.x, b.y, BW, BH, { stroke: EDGE });
    KIND_OPT.forEach((k) => {
      const v = KIND[k][p]; const col = LIT[v];
      s += only(k, seg(c, wx1, cy, wx2, cy, v ? col : EDGE, v === 2 ? 8 : 4, v === 2 ? '' : ' stroke-dasharray="3 10"')
        + rect(c, b.x, b.y, BW, BH, { fill: v === 2 ? tint(MINT, 0.12) : 'none', stroke: v ? col : EDGE, sw: v === 2 ? 4 : 3, r: 14, dash: v === 1 ? '10 8' : '' })
        + ICON[p](c, b.x + 44, b.y + 48, col) + one(c, b.x + 86, b.y + 59, t.parts[p][0], 216, { size: 33, fill: v ? C.fg : C.fg55, weight: 500 })
        + one(c, b.x + 22, b.y + 112, t.parts[p][1], 276, { size: 29, fill: v ? C.fg70 : C.fg35 }) + one(c, b.x + 22, b.y + 156, t.st[v], 276, { fill: v ? col : GREY, weight: 500 }), ` data-part="${p}" data-level="${v}"`);
    });
  });
  // the phone
  s += rect(c, PX, PY, PW, PH, { fill: '#1A1D2E', stroke: PALE, sw: 3, r: 38 }) + rect(c, PX + 16, PY + 22, PW - 32, PH - 44, { fill: DEEP, stroke: 'none', r: 22 });
  const X0 = PX + 16; const Y0 = PY + 22; const W0 = PW - 32; const H0 = PH - 44;
  css.push(`@keyframes ${P}-up{0%,100%{transform:translateY(0)}45%{transform:translateY(-46px)}}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-sl{0%,100%{transform:translateX(0)}50%{transform:translateX(${rtl ? -56 : 56}px)}}`);
  const live = (anim, inner) => `<g class="${P}-mv" style="animation:${anim}">${inner}</g>`;
  const scene = {
    action: rect(c, X0, Y0 + 420, W0, H0 - 420, { fill: '#23283F', stroke: 'none', r: 0 }) + seg(c, X0, Y0 + 420, X0 + W0, Y0 + 420, SKY, 5)
      + rect(c, X0 + 160, Y0 + 356, 60, 64, { fill: tint(CORAL, 0.3), stroke: CORAL, sw: 4, r: 5 }) + [[70, 190], [132, 150], [194, 190]].map(([a, b]) => star(c, X0 + a, Y0 + b, 17, GOLD)).join('') + live(`${P}-up 1.6s ease-in-out infinite`, cat(c, X0 + 104, Y0 + 418)) + [[24, 60, 70], [130, 90, 90]].map(([a, b, w]) => rect(c, X0 + a, Y0 + b, w, 14, { fill: tint(PALE, 0.25), stroke: 'none', r: 7 })).join(''),
    plateau: (() => { let g = ''; const q = 46; const gx = X0 + 17; const gy = Y0 + 150; for (let i = 0; i < 5; i += 1) for (let j = 0; j < 5; j += 1) g += rect(c, gx + i * q, gy + j * q, q, q, { fill: (i + j) % 2 ? '#2A2F4A' : '#4A5178', stroke: 'none' });
      [[0, 0], [2, 0], [4, 0], [1, 1], [3, 1]].forEach(([a, b]) => { g += circle(c, gx + a * q + 23, gy + b * q + 23, 15, { fill: CORAL }); }); [[0, 4], [2, 4], [4, 4], [1, 3]].forEach(([a, b]) => { g += circle(c, gx + a * q + 23, gy + b * q + 23, 15, { fill: CREAM }); });
      g += live(`${P}-bl 1.8s ease-in-out infinite`, circle(c, gx + 3 * q + 23, gy + 3 * q + 23, 15, { fill: CREAM }) + circle(c, gx + 3 * q + 23, gy + 3 * q + 23, 21, { stroke: GOLD, sw: 4 }));
      return g + circle(c, X0 + 46, Y0 + 88, 22, { fill: CORAL }) + rect(c, X0 + 82, Y0 + 80, 120, 16, { fill: tint(PALE, 0.35), stroke: 'none', r: 8 }) + circle(c, X0 + 46, Y0 + 450, 22, { fill: CREAM }) + rect(c, X0 + 82, Y0 + 442, 90, 16, { fill: GOLD, stroke: 'none', r: 8 }); })(),
    quiz: rect(c, X0 + 20, Y0 + 60, W0 - 40, 130, { fill: '#2A2F4A', stroke: 'none', r: 14 }) + [[44, 92, 170], [44, 124, 130], [44, 156, 80]].map(([a, b, w]) => rect(c, X0 + a, Y0 + b, w, 14, { fill: PALE, stroke: 'none', r: 7 })).join('')
      + [0, 1, 2, 3].map((i) => rect(c, X0 + 20, Y0 + 230 + i * 74, W0 - 40, 56, { fill: i === 2 ? tint(MINT, 0.3) : 'none', stroke: i === 2 ? MINT : GREY, sw: 3, r: 28 }) + circle(c, X0 + 50, Y0 + 258 + i * 74, 10, { fill: i === 2 ? MINT : 'none', stroke: i === 2 ? MINT : GREY, sw: 3 }) + rect(c, X0 + 76, Y0 + 251 + i * 74, [110, 80, 120, 94][i], 14, { fill: i === 2 ? MINT : GREY, stroke: 'none', r: 7 })).join('') + live(`${P}-bl 2s ease-in-out infinite`, rect(c, X0 + 14, Y0 + 372, W0 - 28, 68, { stroke: MINT, sw: 4, r: 34 })),
    duel: rect(c, X0, Y0, W0, H0 / 2, { fill: tint(SKY, 0.16), stroke: 'none', r: 22 }) + rect(c, X0, Y0 + H0 / 2, W0, H0 / 2, { fill: tint(PINK, 0.16), stroke: 'none', r: 22 }) + seg(c, X0, Y0 + H0 / 2, X0 + W0, Y0 + H0 / 2, CREAM, 4, ' stroke-dasharray="12 12"') + circle(c, X0 + W0 / 2, Y0 + H0 / 2, 46, { stroke: tint(CREAM, 0.5), sw: 3 })
      + live(`${P}-sl 1.9s ease-in-out infinite`, rect(c, X0 + 60, Y0 + 46, 90, 22, { fill: SKY, stroke: 'none', r: 11 })) + live(`${P}-sl 2.3s ease-in-out infinite`, rect(c, X0 + 110, Y0 + H0 - 68, 90, 22, { fill: PINK, stroke: 'none', r: 11 })) + trail(c, [[X0 + 110, Y0 + 90], [X0 + 180, Y0 + 220], [X0 + 150, Y0 + 330]], tint(CREAM, 0.6), 3, '3 10') + circle(c, X0 + 150, Y0 + 344, 15, { fill: CREAM }),
  };
  KIND_OPT.forEach((k) => { s += only(k, scene[k]); });
  s += panel(c, 80, 862, 1040, 128); KIND_OPT.forEach((k) => {
    s += only(k, mid(c, 600, 912, t.sum[k], 1000, { size: 35, fill: MINT, weight: 500 }) + PARTS.map((p, i) => { const v = KIND[k][p]; return circle(c, 600 + (i - 2.5) * 46, 954, 12, { fill: v === 2 ? MINT : 'none', stroke: LIT[v], sw: 3 }); }).join(''));
  });
  // key
  const KX = [80, 420, 700]; [2, 1, 0].forEach((v, i) => { s += circle(c, KX[i] + 14, 1032, 11, { fill: v === 2 ? MINT : 'none', stroke: LIT[v], sw: 3 }) + one(c, KX[i] + 38, 1042, t.st[v], 280, { fill: LIT[v] === GREY ? PALE : LIT[v] }); });
  return s + foot(c, t, 1100) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. ten levels, one hundred players ────────────────────────────────────
export function niveaux(t, rtl, k0 = LV_DEF) {
  const c = ctx(rtl); const P = 'jmn'; const H = 1350; const css = [base(P)];
  const only = (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
  const X0 = 100; const CW = 100; const B = 540; const U = 24; const COL = { mur: CORAL, plat: PALE, regle: MINT };
  let s = top(c, t, H) + panel(c, 80, 206, 1040, 690);
  s += one(c, 104, 250, t.hard, 300, { fill: C.fg70 }) + seg(c, 100, B, 1100, B, EDGE, 3);
  css.push(`@keyframes ${P}-dr{0%{opacity:0;transform:translateY(-46px)}12%,82%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(0)}}`);
  for (let i = 0; i < 10; i += 1) s += mid(c, X0 + i * CW + 50, B + 40, fig(c, i + 1), 80, { fill: C.fg });
  LV_OPT.forEach((k) => {
    const col = COL[k]; let g = ''; const L = lost(k); const w = worst(k).level - 1;
    LV[k].hard.forEach((h, i) => { const x = X0 + i * CW; const bad = k === 'mur' && i === w; g += rect(c, x + 5, B - h * U, CW - 10, h * U, { fill: tint(bad ? CORAL : SKY, bad ? 0.75 : 0.24 + h * 0.035), stroke: bad ? CORAL : SKY, sw: 3, r: 5 }); });
    // the player climbing
    const ups = LV[k].hard.map((h, i) => [X0 + i * CW + 72, B - h * U]);
    g += cat(c, ups[0][0], ups[0][1] - 1, CREAM);
    // one dot per player who stops at the level
    L.forEach((n, i) => {
      const x = X0 + i * CW + 18; let d = ''; const bad = k === 'mur' && i === w;
      for (let j = 0; j < n; j += 1) d += circle(c, x + (j % 5) * 16, B + 66 + Math.floor(j / 5) * 16, 6.4, { fill: bad ? CORAL : GOLD });
      g += `<g opacity="0.9" data-lost="${n}">${d}</g>` + mv(P, `${P}-dr 5s ease-out ${r1(i * 0.16)}s infinite`, d);
      g += mid(c, x + 32, 862, rtl ? iso(`−${n}`) : `−${n}`, 90, { size: 33, fill: bad ? CORAL : GOLD, weight: 500 });
    });
    s += only(k, g);
  });
  // who is still there
  const Y = 916; s += panel(c, 80, Y, 1040, 306) + one(c, 104, Y + 58, t.left, 640, { size: 33, fill: C.fg, weight: 500 }) + one(c, 104, Y + 104, t.on, 640, { fill: C.fg70 });
  LV_OPT.forEach((k) => {
    const n = endOf(k); const col = COL[k]; let g = end(c, 1096, Y + 98, fig(c, n), 200, { size: 92, font: 'serif', fill: col });
    for (let j = 0; j < LV_START; j += 1) g += circle(c, 114 + (j % 34) * 29.4, Y + 146 + Math.floor(j / 34) * 34, 10, { fill: j < n ? col : 'none', stroke: j < n ? col : EDGE, sw: 2.5 });
    g += one(c, 104, Y + 276, t.state[k], 990, { size: 34, fill: col, weight: 500 });
    s += only(k, g, ` data-left="${n}"`);
  });
  return s + foot(c, t, 1270) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. who decides the score ──────────────────────────────────────────────
export function triche(t, rtl, s0 = { unique: false, rejeu: false, rythme: false }) {
  const c = ctx(rtl); const P = 'jmt'; const H = 1432; const css = [base(P)];
  const sel = (o, on) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`);
  const when = (o, on, inner) => { css.push(`div${sel(o, on)}>svg .${P}-${o}${on ? 1 : 0}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${o}${on ? 1 : 0}" opacity="${!!s0[o] === on ? 1 : 0}">${inner}</g>`; };
  const CX = [210, 470, 730, 990]; const COL = [MINT, SKY, CORAL, PINK];
  let s = top(c, t, H);
  css.push(`@keyframes ${P}-fl{to{stroke-dashoffset:-44}}`);
  const flow = (x, y1, y2, col, w = 5) => seg(c, x, y1, x, y2, tint(col, 0.35), w) + `<g class="${P}-mv" style="animation:${P}-fl 1.3s linear infinite" stroke-dasharray="10 34">${seg(c, x, y1, x, y2, col, w)}</g>`;
  const cross = (x, y, col) => circle(c, x, y, 19, { fill: DEEP, stroke: col, sw: 4 }) + seg(c, x - 7, y - 7, x + 7, y + 7, col, 5) + seg(c, x + 7, y - 7, x - 7, y + 7, col, 5);
  // the four senders
  CX.forEach((x, i) => { s += panel(c, x - 122, 212, 244, 196, { stroke: COL[i], sw: 3, r: 26 }) + mid(c, x, 262, t.who(i + 1), 230, { size: 33, fill: COL[i], weight: 500 }) + mid(c, x, 312, t.sent[i][0], 232, { size: 29, fill: C.fg }) + mid(c, x, 372, t.sent[i][1], 232, { size: 40, font: 'serif', fill: C.fg }); });
  // the three gates and the lanes between them
  const GY = [472, 612, 752]; const GH = 80; const B0 = 408; const PT = 936;
  const lanes = (i, y1, y2, n = 1) => (n === 3 ? [-18, 0, 18].map((d) => flow(CX[i] + d, y1, y2, COL[i])).join('') : flow(CX[i], y1, y2, COL[i]));
  s += lanes(0, B0, GY[0]) + lanes(1, B0, GY[0], 3) + lanes(2, B0, GY[0]) + lanes(3, B0, GY[0]);
  [[GY[0] + GH, GY[1]], [GY[1] + GH, GY[2]], [GY[2] + GH, PT]].forEach(([a, b], g) => {
    s += lanes(0, a, b) + when('unique', false, lanes(1, a, b, 3)) + when('unique', true, lanes(1, a, b));
    s += g === 0 ? lanes(2, a, b) : when('rejeu', false, lanes(2, a, b));
    s += g < 2 ? lanes(3, a, b) : when('rythme', false, lanes(3, a, b));
  });
  CH_OPT.forEach((o, g) => {
    const y = GY[g];
    s += rect(c, 80, y, 1040, GH, { fill: DEEP, stroke: 'none', r: 14 });
    s += when(o, false, rect(c, 80, y, 1040, GH, { stroke: GREY, sw: 3, r: 14, dash: '10 9' }) + one(c, 108, y + 51, t.gate[o], 700, { size: 34, fill: PALE }) + end(c, 1092, y + 51, t.off, 220, { fill: PALE }));
    s += when(o, true, rect(c, 80, y, 1040, GH, { fill: tint(MINT, 0.2), stroke: MINT, sw: 4, r: 14 }) + one(c, 108, y + 51, t.gate[o], 700, { size: 34, fill: MINT, weight: 500 }) + end(c, 1092, y + 51, t.on, 220, { fill: MINT, weight: 500 }));
  });
  s += when('unique', true, [-24, 24].map((d) => cross(CX[1] + d * 1.6, GY[0] - 26, SKY)).join('')) + when('rejeu', true, cross(CX[2], GY[1] - 26, CORAL)) + when('rythme', true, cross(CX[3], GY[2] - 26, PINK));
  // the podium, one drawing for each of the eight states
  const BY = 1290; const RH = [0, 236, 178, 120, 62]; s += seg(c, 80, BY, 1120, BY, PALE, 4) + mid(c, 338, 898, t.podium, 190, { size: 30, fill: C.fg70 });
  CH_COMBOS.forEach((m) => {
    const key = chKey(m); const b = board(m); const on = CH_OPT.every((o) => !!s0[o] === m[o]);
    css.push(`div${CH_OPT.map((o) => sel(o, m[o])).join('')}>svg .${P}-b${key}{opacity:1}`);
    let g = '';
    b.forEach((x, i) => {
      if (!x.rank) { g += rect(c, CX[i] - 112, BY - 74, 224, 60, { stroke: GREY, sw: 3, r: 10, dash: '8 8' }) + mid(c, CX[i], BY - 34, t.no[i], 210, { fill: PALE }); return; }
      const h = RH[x.rank]; g += rect(c, CX[i] - 112, BY - h, 224, h, { fill: tint(COL[i], x.rank === 1 ? 0.55 : 0.26), stroke: COL[i], sw: 3, r: 6 }) + mid(c, CX[i], BY - h + 44, t.rank[x.rank], 200, { size: 36, fill: C.fg, weight: 500 }) + mid(c, CX[i], BY - h - 16, t.n(x.score), 230, { size: 40, font: 'serif', fill: COL[i] });
    });
    s += `<g class="${P}-f ${P}-hid ${P}-b${key}" opacity="${on ? 1 : 0}" data-board="${b.map((x) => `${x.rank}:${x.score ?? '-'}`).join(' ')}">${g}</g>`;
  });
  return s + foot(c, t, 1350) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function sautControls(locale) {
  const w = words(locale).saut;
  return { type: 'range', label: w.label, min: JUMP.min, max: JUMP.max, step: JUMP.step, default: JUMP.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function moteurControls(locale) {
  const w = words(locale).moteur;
  return { type: 'choice', label: w.label, default: KIND_DEF, options: KIND_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function niveauxControls(locale) {
  const w = words(locale).niveaux;
  return { type: 'choice', label: w.label, default: LV_DEF, options: LV_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function tricheControls(locale) {
  const w = words(locale).triche;
  return { type: 'toggles', label: w.label, options: CH_OPT.map((value, i) => ({ value, label: w.options[i], on: false })), readout: (v) => w.say(v) };
}
