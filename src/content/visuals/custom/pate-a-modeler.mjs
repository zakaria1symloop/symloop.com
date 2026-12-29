// Bespoke animated figures for the 2027 post "Application éducative pour enfants" (the user cannot read, the buyer does not use it).
// One world: modelling clay on a school table. A pale speckled board, coloured clay (warm red, orange-yellow, leaf green, blue, violet,
// white): rolled sausages, flattened balls, letters formed from rolls, soft edges, finger dents, tool marks, one matt highlight and one
// soft shadow each. The child is a small figure of three balls with no face; the adult is a taller one. A ball is an activity; the clay
// door whose handle is too high for the small figure is the parental gate; a flattened ball is a mistake, ready to be rolled again.
//  coverArt():  the cover; the clay sits beside the title, never behind it.
//  lecteur():   reader-driven choice (data-choice, readers): twenty elements of an app, three counts, the first thing to change.
//  seance():    reader-driven range (data-v, minutes): two rolls of twelve activities, one cut by the tool, one finished.
//  porte():     reader-driven toggles (data-t-...: additions): the door, the tray, the pot, and what two pages say.
//  contenu():   reader-driven toggles (data-t-...: contents): three piles per part, three totals, one complete corner.
//  erreur():    reader-driven choice (data-choice, rules): four tiles, the twenty-four orders, three counts, one honest sentence.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: a shape or a word goes with it. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. Decoration is drawn before the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, mille, dec, LE, LE_DEF, ELEM, LN, EN, etat, lecteur as lecteurOf, SE, SUITE, CUM, seance as seanceOf,
  PO, PO_DEF, CAT, PN, PR, porte as porteOf, CO, CO_DEF, PARTS, COIN, TS, contenu as contenuOf, RE, RE_DEF, RP, erreur as erreurOf,
} from './pate-a-modeler-strings.mjs';

export const STRINGS = DRAWN;

const RED = '#D9503F'; const YEL = '#F0AC35'; const GREEN = '#74A84A'; const BLUE = '#4A86C5'; const VIO = '#8F6BBC'; const WHITE = '#F4EEE1';
const TABLE = '#B4C4C1'; const BOARD = '#ECE6D9'; const PAPER = '#FFFDF6'; const INK = '#1E2E49'; const SOFT = '#43516B'; const LEAF = '#1D5630'; const RUST = '#8C2A1B';
const WOOD = '#C99A62'; const WOOD2 = '#96683A';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PAPER, ...q } = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PAPER, ...q } = { size: 40, weight: 800, fill: INK, ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const use = (id, x, y, k = 1) => `<use href="#${id}"${k === 1 ? ` x="${r1(x)}" y="${r1(y)}"` : ` transform="translate(${r1(x)} ${r1(y)}) scale(${k})"`}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st,svg .${P}-ro{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 100%}.${P}-ro{transform-box:fill-box;transform-origin:center}.${P}-mv{transform-box:fill-box;transform-origin:0 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a ball is pressed and rises, a letter rolls into place
const replay = (P, R, k, inner) => ['st', 'ro'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .5s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-st{0%{transform:scale(1.25,.5)}55%{transform:scale(.95,1.08)}100%{transform:none}}@keyframes ${P}-ro{0%{transform:translateX(-34px) rotate(-26deg)}70%{transform:translateX(4px) rotate(3deg)}100%{transform:none}}@keyframes ${P}-door{0%,60%,100%{transform:scaleX(1)}80%{transform:scaleX(.88)}}@keyframes ${P}-nod{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`;
const moves = (P, key, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${key} ${sec}s ease-in-out ${delay}s infinite"`;
const counts = (L, f) => [...new Set(L.map(f))];

// ── the clay ──────────────────────────────────────────────────────────────
const tone = (hex, f) => { const n = parseInt(hex.slice(1), 16); const m = (v) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); return `#${[n >> 16, (n >> 8) & 255, n & 255].map((v) => m(v).toString(16).padStart(2, '0')).join('')}`; };
const SPECK = [[14, 22, 2.2, 0], [58, 9, 1.4, 1], [97, 41, 1.8, 2], [33, 71, 1.5, 0], [131, 17, 1.6, 1], [156, 63, 2.3, 2], [74, 102, 1.4, 1], [18, 128, 1.9, 2], [118, 96, 1.5, 0], [146, 134, 1.7, 1], [52, 149, 2.1, 0], [96, 158, 1.3, 2]];
const defs = (P, extra = '') => `<defs><radialGradient id="${P}l" cx=".5" cy=".5" r=".62" fx=".34" fy=".26"><stop offset="0" stop-color="#FFF" stop-opacity=".42"/><stop offset=".4" stop-color="#FFF" stop-opacity=".06"/><stop offset=".72" stop-color="#1E1408" stop-opacity=".03"/><stop offset="1" stop-color="#1E1408" stop-opacity=".26"/></radialGradient><linearGradient id="${P}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF" stop-opacity=".34"/><stop offset=".3" stop-color="#FFF" stop-opacity=".04"/><stop offset=".7" stop-color="#1E1408" stop-opacity=".02"/><stop offset="1" stop-color="#1E1408" stop-opacity=".2"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E3BC88"/><stop offset=".5" stop-color="${WOOD}"/><stop offset="1" stop-color="${WOOD2}"/></linearGradient><pattern id="${P}p" width="170" height="170" patternUnits="userSpaceOnUse">${SPECK.map(([x, y, r, i]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#CFC4AC', '#BFC7C4', '#D9BFA6'][i]}"/>`).join('')}</pattern>${extra}</defs>`;
// a rounded slab whose sides are never quite straight
const wob = (n) => Math.sin(n * 12.9898) * 43758.5453 % 1;
const slabD = (x, y, w, h, r = 18, s = 1) => { const j = (i) => r1(wob(s + i) * Math.min(4, h * 0.05)); return `M${r1(x + r)} ${r1(y)}Q${r1(x + w / 2)} ${r1(y + j(1))} ${r1(x + w - r)} ${r1(y)}Q${r1(x + w + j(2))} ${r1(y)} ${r1(x + w)} ${r1(y + r)}Q${r1(x + w + j(3))} ${r1(y + h / 2)} ${r1(x + w)} ${r1(y + h - r)}Q${r1(x + w)} ${r1(y + h + j(4))} ${r1(x + w - r)} ${r1(y + h)}Q${r1(x + w / 2)} ${r1(y + h + j(5))} ${r1(x + r)} ${r1(y + h)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - r)}Q${r1(x + j(6))} ${r1(y + h / 2)} ${r1(x)} ${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Z`; };
const drop = (d, dx = 4, dy = 7) => `<path d="${d}" transform="translate(${dx} ${dy})" fill="#4A3B28" opacity=".16"/>`;
const clay = (P, d, col, v = 0, sh = 1) => (sh ? drop(d) : '') + shape(d, col) + shape(d, `url(#${P}${v ? 'v' : 'l'})`) + line(d, '#2A1C0E', 1.6, ' opacity=".16"');
const slab = (P, x, y, w, h, col, r = 18, s = 1, sh = 1) => clay(P, slabD(x, y, w, h, r, s), col, 1, sh);
// a ball that is not perfectly round, with its shadow on the board
const ballD = (x, y, a, b = a) => { const k = 0.5523; return `M${r1(x - a)} ${r1(y + b * 0.04)}C${r1(x - a)} ${r1(y - b * k * 1.04)} ${r1(x - a * k)} ${r1(y - b)} ${r1(x + a * 0.04)} ${r1(y - b)}C${r1(x + a * k)} ${r1(y - b)} ${r1(x + a * 0.98)} ${r1(y - b * k)} ${r1(x + a)} ${r1(y - b * 0.03)}C${r1(x + a)} ${r1(y + b * k)} ${r1(x + a * k * 1.03)} ${r1(y + b * 0.98)} ${r1(x)} ${r1(y + b)}C${r1(x - a * k)} ${r1(y + b)} ${r1(x - a * 0.98)} ${r1(y + b * k)} ${r1(x - a)} ${r1(y + b * 0.04)}Z`; };
const shade = (x, y, a, b = a * 0.24) => oval(x, y, a, b, '#4A3B28', ' opacity=".2"');
const ball = (P, x, y, a, col, b = a) => clay(P, ballD(x, y, a, b), col, 0, 0);
const dent = (x, y, a, b = a * 0.8) => oval(x, y, a, b, '#1E1408', ' opacity=".13"') + line(`M${r1(x - a * 0.7)} ${r1(y + b * 0.72)}Q${r1(x)} ${r1(y + b * 1.25)} ${r1(x + a * 0.7)} ${r1(y + b * 0.72)}`, '#FFF', 2, ' opacity=".5"');
// a sausage rolled by hand along a path: dark underside, colour, one matt highlight
const roll = (d, w, col, sh = 1) => (sh ? line(d, '#4A3B28', w, ' opacity=".16" transform="translate(4 7)"') : '') + line(d, tone(col, -0.24), w) + line(d, col, w * 0.84, ` transform="translate(${r1(-w * 0.04)} ${r1(-w * 0.07)})"`) + line(d, '#FFF', w * 0.17, ` opacity=".36" transform="translate(${r1(-w * 0.15)} ${r1(-w * 0.2)})"`);
// a paper label laid flat on the board; words are written on it
const paper = (x, y, w, h, r = 5) => box(x + 3, y + 5, w, h, '#4A3B28', r, ' opacity=".16"') + box(x, y, w, h, PAPER, r);
const pin = (P, x, y, col, r = 11) => ball(P, x, y, r, col, r * 0.94) + dent(x, y, r * 0.45);
const cardA = (P, x, y, w, h, col, s = 1) => slab(P, x, y, w, h, col, 20, s) + box(x + 11, y + 11, w - 22, h - 22, PAPER, 6);
// imprint left in the board when a piece is absent
const trace = (d) => shape(d, '#D8D0BE') + line(d, '#8D8068', 2.6, ' stroke-dasharray="7 7"');

// ── figures, door, hand, tools ────────────────────────────────────────────
// three balls, two rolled arms, no face; feet on 0 0
const person = (P, col, col2, k = 1, arms = 1) => at(0, 0, k, shade(4, 0, 44, 10) + (arms ? roll('M-22-86Q-50-92-58-112M22-86Q48-78 56-58', 13, col2, 0) : '') + ball(P, 0, -36, 40, col, 37) + ball(P, 0, -94, 28, col2, 27) + ball(P, 0, -140, 23, col, 23) + dent(-12, -30, 7));
const kid = (P, k = 1, arms = 1) => person(P, YEL, RED, k, arms);
const grown = (P, k = 1) => at(0, 0, k, shade(4, 0, 46, 10) + roll('M-24-128Q-54-120-60-88M24-128Q54-120 62-92', 15, VIO, 0) + ball(P, 0, -52, 42, BLUE, 54) + ball(P, 0, -132, 32, VIO, 38) + ball(P, 0, -194, 25, BLUE, 25) + dent(12, -44, 8));
// the parental gate: the handle sits higher than the small figure can reach; the panel opens a little
const door = (P, w, h, move = true) => slab(P, -w / 2 - 14, -h - 16, w + 28, h + 16, VIO, 20, 5) + box(-w / 2, -h, w, h, '#4B3F5E', 12) + `<g${move ? moves(P, 'door', 6) : ''}>${slab(P, -w / 2, -h, w, h, GREEN, 12, 8, 0)}${line(`M${r1(-w * 0.3)} ${r1(-h * 0.5)}V${r1(-h * 0.1)}H${r1(w * 0.3)}V${r1(-h * 0.5)}Z`, '#1E1408', 5, ' opacity=".2"')}${line(`M${r1(-w * 0.3 + 3)} ${r1(-h * 0.5 + 4)}V${r1(-h * 0.1 + 4)}H${r1(w * 0.3 + 3)}`, '#FFF', 2.4, ' opacity=".35"')}${ball(P, w * 0.28, -h * 0.82, w * 0.1, YEL)}</g>`;
// a clay hand with one finger pointing down at 0 0
const hand = (col = RED) => roll('M0-14V-74', 26, col) + roll('M-24-66Q-28-92-20-104M22-66V-98M44-72V-100', 24, col, 0) + shape('M-36-112Q-40-150 4-152T62-112Q62-86 40-84H-14Q-34-86-36-112Z', tone(col, -0.1)) + shape('M-32-116Q-34-146 4-147T56-114Q56-92 38-90H-12Q-30-92-32-116Z', col) + line('M-18-126Q0-138 24-134', '#FFF', 6, ' opacity=".3"');
const tool = (P) => drop('M-9-150Q-12-158 0-162Q12-158 9-150L7-26Q6-6 0 4Q-6-6-7-26Z') + shape('M-9-150Q-12-158 0-162Q12-158 9-150L7-26Q6-6 0 4Q-6-6-7-26Z', `url(#${P}w)`) + line('M-2-146L-2-40', '#7A5128', 1.6, ' opacity=".5"');
const pinRoll = (P) => drop('M-120-20H120V20H-120Z') + box(-168, -9, 60, 18, WOOD2, 9) + box(108, -9, 60, 18, WOOD2, 9) + box(-122, -24, 244, 48, `url(#${P}w)`, 12) + box(-122, -24, 244, 48, `url(#${P}v)`, 12) + line('M-104-8Q-20-14 60-8T108-10M-96 9Q0 4 98 10', '#7A5128', 1.8, ' opacity=".5"');
const cutter = (col) => line('M-34 0A34 30 0 1 0 34 0A34 30 0 1 0-34 0', '#4A3B28', 9, ' opacity=".16" transform="translate(4 7)"') + line('M-34 0A34 30 0 1 0 34 0A34 30 0 1 0-34 0', tone(col, -0.2), 9) + line('M-34-4A34 30 0 1 0 34-4A34 30 0 1 0-34-4', col, 6);
const starD = (x, y, r) => `M${span(0, 9).map((i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const q = i % 2 ? r * 0.48 : r; return `${r1(x + q * Math.cos(a))} ${r1(y + q * Math.sin(a))}`; }).join('L')}Z`;

// letters formed from rolls, in a box of 100 by 100; never mirrored
const GL = {
  a: ['M70 36V80M70 58A21 21 0 1 1 28 58A21 21 0 1 1 70 58'], b: ['M30 12V80M30 58A21 21 0 1 1 72 58A21 21 0 1 1 30 58'], m: ['M18 38V80M18 54Q22 36 36 38T50 56V80M50 54Q54 36 68 38T82 56V80'],
  o: ['M29 58A21 21 0 1 1 71 58A21 21 0 1 1 29 58'], u: ['M30 38V62Q30 80 48 79T70 60V38M70 60V80'], i: ['M50 40V80', [50, 18]], y: ['M28 38L50 76M72 38L42 100'], e: ['M30 58H70Q70 36 50 37T29 58T50 79Q62 80 69 72'], s: ['M66 44Q50 32 37 42T50 58T64 73T33 74'],
  ain: ['M66 26Q44 10 32 28Q28 46 60 46Q24 52 22 78Q24 104 72 96'], ba: ['M16 42Q12 72 50 72T86 42', [50, 98]], dal: ['M36 26Q74 44 70 72H28'], nun: ['M18 44Q14 86 50 86T82 40', [50, 36]],
  naam: ['M206 34V58Q206 66 196 66H166Q176 36 154 32T134 40Q138 58 166 66M166 66H92M92 66A17 17 0 1 0 60 62Q58 72 44 72Q34 74 34 110', [206, 6]],
};
const glyph = (P, k, w, col) => { const [d, dt] = GL[k]; return roll(d, w, col) + (dt ? shade(dt[0] + 3, dt[1] + 9, w * 0.55, w * 0.3) + ball(P, dt[0], dt[1], w * 0.62, col) : ''); };
// x is the left edge in the French drawing; in Arabic the piece moves to the mirrored place and keeps its own direction
const letter = (c, P, k, x, y, s, w, col, wide = 100) => at(c.rtl ? 1200 - x - wide * s : x, y, s, glyph(P, k, w, col));

// pictures pressed on the tiles
const PIC = {
  soleil: (P) => roll('M0-56V-46M0 46V56M-56 0H-46M46 0H56M-40-40L-33-33M33 33L40 40M-40 40L-33 33M33-33L40-40', 11, YEL, 0) + ball(P, 0, 0, 30, YEL),
  poisson: (P) => clay(P, 'M34 0L62-26Q56 0 62 26Z', RED, 0, 0) + ball(P, -6, 0, 44, RED, 30) + roll('M-4-20Q8 0-4 20', 5, tone(RED, -0.1), 0) + dent(-28, -6, 5),
  maison: (P) => slab(P, -36, -14, 72, 60, WHITE, 8, 3, 0) + clay(P, 'M-52-12L0-54L52-12Q50-6 44-8H-44Q-50-6-52-12Z', RED, 1, 0) + slab(P, -10, 12, 22, 34, GREEN, 6, 4, 0),
  fleur: (P) => roll('M0 6V56', 9, GREEN, 0) + [0, 1, 2, 3, 4].map((i) => ball(P, 26 * Math.sin((i * 2 * Math.PI) / 5), -16 - 26 * Math.cos((i * 2 * Math.PI) / 5), 17, VIO)).join('') + ball(P, 0, -16, 14, YEL),
};
// the six additions
const ADD = {
  lien: () => roll('M-8-16H-26A18 18 0 0 0-26 20H-8', 13, BLUE) + roll('M8-16H26A18 18 0 0 1 26 20H8', 13, VIO) + roll('M-14 2H14', 11, BLUE, 0),
  achat: (P) => roll('M-28-10Q-26-48 0-48T28-10', 9, VIO, 0) + clay(P, 'M-46-14Q0-20 46-14Q42 42 32 42H-32Q-42 42-46-14Z', YEL, 1) + line('M-34 4H34M-32 22H32M-16-10L-12 36M16-10L12 36', '#1E1408', 3, ' opacity=".22"'),
  pub: (P) => clay(P, 'M-40-14Q-16-14 30-44Q38-46 38-36V34Q38 44 30 42Q-16 14-40 14Q-48 0-40-14Z', RED) + roll('M-24 18L-16 44', 12, YEL, 0) + roll('M50-22L62-30M53 0H66M50 20L62 28', 6, YEL, 0),
  mesure: () => roll('M-32 36V10', 20, GREEN) + roll('M0 36V-16', 20, BLUE) + roll('M32 36V-38', 20, RED),
  lieu: (P) => shade(2, 46, 22, 6) + clay(P, 'M0 46Q-36 2-36-16A36 34 0 0 1 36-16Q36 2 0 46Z', RED, 0, 0) + ball(P, 0, -16, 13, WHITE),
  chat: (P) => clay(P, 'M-50-34Q-14-44 14-34Q24-10 14 4Q-6 8-20 8L-34 24L-34 6Q-46 6-50 2Q-56-16-50-34Z', BLUE) + clay(P, 'M-2 0Q28-8 50 0Q58 18 50 32Q46 36 40 36L40 50L24 38Q6 38-2 32Q-10 14-2 0Z', YEL),
};
const ADDSLOT = slabD(-62, -62, 124, 124, 26, 2);

// ── the page around the picture ───────────────────────────────────────────
const sheet = (P, H, t, extra) => open(H, t.title, t.alt) + defs(P, extra) + box(0, 0, 1200, H, TABLE) + box(12, 14, 1176, H - 24, '#8FA19D', 30) + box(12, 10, 1176, H - 26, BOARD, 30) + box(12, 10, 1176, H - 26, `url(#${P}p)`, 30);
const title = (c, P, t, size) => art(c, paper(56, 32, 1088, 138) + pin(P, 62, 38, RED) + pin(P, 1138, 38, BLUE)) + mid(c, 600, 92, t.title, 1040, { size: size || (c.rtl ? 54 : 52), weight: 800 }) + mid(c, 600, 146, t.header, 1070, { size: 35, weight: 600, fill: SOFT });
// a heading or a note on its own paper strip, as wide as its words
const strip = (c, y, str, o = {}) => { const { size = 38, fill = INK, weight = 700, x = 600 } = o; const w = Math.min(1120, room(str) * size * (c.rtl ? 0.47 : 0.54) + 56); return art(c, paper(x - w / 2, y - size - 6, w, size + 26)) + mid(c, x, y, str, w, { size, fill, weight }); };
const foot = (c, H, note) => strip(c, H - 52, note, { size: 34, weight: 600, fill: SOFT });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const tile = (c, P, x, y, w, h, label, col, s = 1, size = 34) => art(c, cardA(P, x, y, w, h, col, s)) + mid(c, x + w / 2, y + 54, label, w - 34, { size, fill: SOFT });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pm0'; const H = 670; const X = 690; const G = 566;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, PAPER);
  // the clay has its own side of the sheet; nothing is drawn behind the title
  let p = `<defs><clipPath id="${P}k">${box(X, 36, 480, 598, '#000', 30)}</clipPath></defs>` + box(X + 5, 46, 480, 598, '#4A3B28', 30, ' opacity=".2"') + `<g clip-path="url(#${P}k)">` + box(X, 36, 480, 598, BOARD) + box(X, 36, 480, 598, `url(#${P}p)`) + box(X, G + 6, 480, 80, TABLE);
  p += shade(1052, G + 4, 110, 12) + at(1048, G, 1, door(P, 156, 330)) + at(884, G + 2, 1.02, `<g${moves(P, 'nod', 3.4)}>${kid(P)}</g>`) + at(806, 338, 0.5, pinRoll(P)) + at(752, G - 6, 1, ball(P, 0, -22, 26, BLUE)) + shade(752, G + 2, 26, 6) + at(810, G + 34, 1, ball(P, 0, -10, 30, GREEN, 11) + dent(0, -12, 12, 4)) + at(732, G + 40, 1, ball(P, 0, -14, 17, RED)) + '</g>';
  s += art(c, p);
  s += letter(c, P, 'ain', 716, 66, 1.62, 21, RED) + letter(c, P, 'a', 886, 88, 1.32, 21, BLUE) + letter(c, P, 'ba', 1026, 66, 1.08, 21, VIO);
  s += say(c, 48, 98, t.eyebrow, 650, { size: 33, fill: SOFT });
  t.title.forEach((l, i) => { s += say(c, 44, (rtl ? 200 : 204) + i * (rtl ? 112 : 98), l, 640, { size: t.titleSize, weight: 800 }); });
  s += say(c, 48, 512, t.subtitle[0], 660, { size: 40 }) + say(c, 48, 566, t.subtitle[1], 660, { size: 40, fill: RUST }) + say(c, 48, 630, 'symloop.com', 300, { size: 32, fill: SOFT });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:0 50%}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. three readers, twenty elements ─────────────────────────────────────
export function lecteur(t, rtl, k0 = LE_DEF) {
  const c = ctx(rtl); const P = 'pm1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yL = 618; const RH = 76; const yK = yL + 10 * RH + 112; const y1 = yK + 36; const y2 = y1 + 186; const H = y2 + 150 + 116;
  const sym = `<g id="${P}s">${kid(P, 0.4)}</g><g id="${P}a">${at(-22, 0, 1, kid(P, 0.32, 0))}${at(20, 0, 1, grown(P, 0.3))}</g><g id="${P}r">${at(0, 0, 0.3, door(P, 130, 184, false))}</g>`;
  let s = sheet(P, H, t, sym);
  s += art(c, at(152, 520, 1.42, `<g${moves(P, 'nod', 3.6)}>${kid(P)}</g>`) + slab(P, 268, 214, 372, 312, WHITE, 30, 3) + line('M300 500Q440 510 606 498', '#1E1408', 3, ' opacity=".1"') + paper(676, 232, 474, 270) + pin(P, 682, 238, GREEN) + pin(P, 1144, 238, YEL));
  s += on('images', art(c, `<g class="${P}-st">${at(454, 366, 2.05, PIC.maison(P))}</g>`), ' data-planche="images"');
  s += on('mots', l === 'ar' ? `<g class="${P}-ro">${letter(c, P, 'naam', 330, 292, 1.1, 21, BLUE, 232)}</g>` : `<g class="${P}-ro">${(l === 'fr' ? [['o', 305], ['u', 398], ['i', 470]] : [['y', 300], ['e', 394], ['s', 478]]).map(([g, x], i) => letter(c, P, g, x, 282, 1.46, 20, [BLUE, RED, GREEN][i])).join('')}</g>`, ' data-planche="mots"');
  s += on('phrases', art(c, `<g class="${P}-ro">${[[302, 384], [406, 520], [542, 604]].map(([a, b], i) => roll(`M${a} 292H${b}`, 22, [BLUE, RED, GREEN][i])).join('')}${[[302, 420], [444, 604]].map(([a, b], i) => roll(`M${a} 366H${b}`, 22, [VIO, BLUE][i])).join('')}${[[302, 366], [390, 500]].map(([a, b], i) => roll(`M${a} 440H${b}`, 22, [YEL, RED][i])).join('')}</g>`), ' data-planche="phrases"');
  LE.forEach((k) => { s += on(k, say(c, 706, 320, LN[l][k], 446, { size: 44, weight: 800 }) + say(c, 706, 394, t.lit[k][0], 436, { size: 35, weight: 600, fill: SOFT }) + say(c, 706, 446, t.lit[k][1], 448, { size: 35, weight: 600, fill: SOFT }), ` data-lecteur="${k}"`); });
  s += title(c, P, t) + strip(c, yL - 30, t.who) + art(c, cardA(P, 40, yL, 1120, 10 * RH + 34, BLUE, 2) + line(span(1, 9).map((i) => `M70 ${yL + 17 + i * RH}H580M620 ${yL + 17 + i * RH}H1130`).join('') + `M600 ${yL + 28}V${yL + 10 * RH + 8}`, '#DCD6C8', 3));
  const sorte = { seul: 's', adulte: 'a', reserve: 'r' };
  ELEM.forEach((e, i) => { const x = i > 9 ? 612 : 58; const y = yL + 17 + (i % 10) * RH; const ic = (z) => art(c, `<g class="${P}-st">${use(P + sorte[z], x + 52, y + 66)}</g>`); s += say(c, x + 112, y + 51, EN[l][e.k], 420, { size: 36 }); ['seul', 'adulte', 'reserve'].forEach((z) => { const L = LE.filter((_, q) => etat(e, q) === z); if (L.length === 3) s += art(c, use(P + sorte[z], x + 52, y + 66)).replace('<', `<g data-${z}="${e.k}"><`).replace(/$/, '</g>'); else s += on(L, ic(z), ` data-${z}="${e.k}"`); }); });
  const KX = { fr: [206, 470, 818], en: [190, 500, 830], ar: [226, 530, 836] }[l]; s += art(c, paper(KX[0] - 60, yK - 56, (l === 'fr' ? 940 : l === 'en' ? 930 : 860), 78) + use(`${P}s`, KX[0] - 16, yK + 12) + use(`${P}a`, KX[1] - 24, yK + 12) + use(`${P}r`, KX[2] - 6, yK + 12)); t.key.forEach((w, i) => { s += say(c, KX[i] + (i ? 38 : 26), yK - 5, w, 290, { size: 34 }); });
  [['seul', LEAF, GREEN], ['adulte', RUST, YEL], ['reserve', INK, VIO]].forEach(([k, col, edge], i) => { const x = 40 + i * 380; s += tile(c, P, x, y1, 360, 166, t.box[i], edge, i + 3); counts(LE, (z) => lecteurOf(z)[k]).forEach((n) => { s += on(LE.filter((z) => lecteurOf(z)[k] === n), num(c, x + 180, y1 + 132, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += art(c, cardA(P, 40, y2, 1120, 138, RED, 6) + at(112, y2 + 118, 0.62, hand(YEL))) + mid(c, 630, y2 + 54, t.best, 900, { size: 34, fill: SOFT }); LE.forEach((k) => { const f = lecteurOf(k).premier; s += on(k, mid(c, 630, y2 + 106, t.change[f], 900, { size: 43, weight: 800 }), ` data-best="${f}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. two rolls of twelve activities ─────────────────────────────────────
export function seance(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'pm2'; const css = [base(P)]; const KS = span(SE.min, SE.max, SE.step); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const yA = 384; const HP = 496; const yB = yA + HP + 24; const yK = yB + HP + 74; const H = yK + 142; const X0 = 76; const U = 1048 / CUM[CUM.length - 1]; const X = (m) => X0 + m * U; const COL = [RED, YEL, GREEN, BLUE, VIO];
  let s = sheet(P, H, t); s += art(c, at(150, 366, 0.96, kid(P)) + at(1050, 368, 0.86, grown(P)) + paper(262, 196, 676, 160) + pin(P, 268, 202, GREEN) + pin(P, 932, 202, YEL)) + title(c, P, t);
  KS.forEach((m) => { s += on(m, num(c, 600, 280, m, { size: 88, anchor: 'middle', fill: RUST }) + mid(c, 600, 332, m <= 10 && t.minF ? t.minF : t.min, 640, { size: 35, fill: SOFT }), ` data-n="${m}"`); });
  const piece = (a, b, y, col, sd) => slab(P, X(a) + 2, y, (b - a) * U - 4, 74, col, Math.min(24, ((b - a) * U - 4) / 2), sd);
  [0, 1].forEach((app) => { const y = app ? yB : yA; const T = y + 142; s += art(c, cardA(P, 40, y, 1120, HP, app ? GREEN : RED, app + 2)) + say(c, 76, y + 66, t.app[app], 1000, { size: 42, weight: 800 });
    const done = (m, i) => i < (app ? seanceOf(m).b : seanceOf(m).a); const isCut = (m, i) => !app && seanceOf(m).coupe && i === seanceOf(m).a;
    SUITE.forEach((len, i) => { const a = CUM[i] - len; const b = CUM[i]; const col = COL[i % 5]; s += art(c, line(slabD(X(a) + 4, T + 2, len * U - 8, 70, 22, i), '#8D8068', 2.6, ' stroke-dasharray="7 7"')) + on(KS.filter((m) => done(m, i)), art(c, `<g class="${P}-st">${piece(a, b, T, col, i)}</g>`), ` data-fini${app}="${i}"`);
      const K = KS.filter((m) => isCut(m, i)); K.forEach((m) => { s += on(m, art(c, `<g class="${P}-st">${piece(a, m, T, col, i)}</g>` + `<g opacity=".5">${slab(P, X(m) + 9, T + 10, (b - m) * U - 12, 60, col, Math.min(18, ((b - m) * U - 12) / 2), i + 2, 0)}</g>`), ` data-cut="${i}"`); }); });
    // the wooden tool marks the end of the chosen time; it stands behind the numbers
    KS.forEach((m) => { s += on(m, art(c, at(X(m) + (app ? 0 : 3), T + 92, 0.8, tool(P)))); });
    SUITE.forEach((len, i) => { const x = X(CUM[i] - len / 2); s += art(c, box(x - 17, T + 17, 34, 40, PAPER, 14)) + num(c, x, T + 49, len, { size: 33, anchor: 'middle' }); });
    if (!app) KS.forEach((m) => { const q = seanceOf(m); s += on(m, mid(c, 600, y + 290, q.coupe ? t.cut(q.fait, q.sur) : t.nocut, 1040, { size: 38, fill: q.coupe ? RUST : LEAF }), ` data-fait="${q.fait}:${q.coupe ? q.sur : 0}"`); }); else counts(KS, (m) => m - seanceOf(m).useB).forEach((d) => { s += on(KS.filter((m) => m - seanceOf(m).useB === d), mid(c, 600, y + 290, t.reste(d), 1040, { size: 38, fill: LEAF }), ` data-reste="${d}"`); });
    s += art(c, line(`M76 ${y + 318}H1124M413 ${y + 338}V${y + HP - 30}M786 ${y + 338}V${y + HP - 30}`, '#DCD6C8', 3));
    [(q) => (app ? q.b : q.a), (q) => (app ? 0 : q.coupe), (q) => (app ? q.useB : q.useA)].forEach((f, j) => { const x = 226 + j * 374; counts(KS, (m) => f(seanceOf(m))).forEach((n) => { s += on(KS.filter((m) => f(seanceOf(m)) === n), num(c, x, y + 408, n, { size: 78, anchor: 'middle', fill: j === 1 ? (n ? RUST : LEAF) : INK }), ` data-${'fcu'[j]}${app}="${n}"`); }); s += mid(c, x, y + 456, t.col[j], 330, { size: 34, fill: SOFT }); }); });
  const KX = { fr: [270, 680], en: [250, 660], ar: [330, 660] }[l]; s += art(c, paper(KX[0] - 40, yK - 48, KX[1] - KX[0] + (l === 'ar' ? 250 : 380), 74) + slab(P, KX[0] - 14, yK - 34, 58, 44, BLUE, 18, 2) + line(slabD(KX[1] - 14, yK - 34, 58, 44, 18, 3), '#8D8068', 2.6, ' stroke-dasharray="7 7"')) + say(c, KX[0] + 60, yK, t.key[0], 330, { size: 34 }) + say(c, KX[1] + 60, yK, t.key[1], 280, { size: 34 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the door, the tray, the pot ────────────────────────────────────────
export function porte(t, rtl, s0 = PO_DEF) {
  const c = ctx(rtl); const P = 'pm3'; const css = [base(P)]; const Q = states(PO).map((q) => ({ q, r: porteOf(q) })); const on = toggler(P, css, s0, PO); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l; const Z = ['porte', 'cond', 'non'];
  const yD = 562; const yS = 660; const yC = 826; const RH = 188; const y1 = yC + 6 * RH + 10; const H = y1 + 170 + 116; const CX = (i) => 220 + i * 380;
  let s = sheet(P, H, t); let p = [0, 1, 2].map((i) => slab(P, 40 + i * 380, 210, 360, 530, [WHITE, '#F0D9A4', '#E9C2B8'][i], 28, i + 1)).join('');
  p += at(150, yD + 8, 1, door(P, 122, 236)) + at(316, yD + 10, 0.74, `<g${moves(P, 'nod', 3.4)}>${kid(P)}</g>`);
  // a tray with a rolled rim and a cutter; a pot that takes the clay back
  p += slab(P, 450, 346, 300, 214, YEL, 34, 3) + box(478, 374, 244, 158, '#C98527', 22, ' opacity=".5"') + at(536, 488, 0.9, cutter(BLUE)) + at(616, 418, 0.9, cutter(GREEN)) + roll('M690 402V506', 24, RED) + pin(P, 516, 410, VIO, 13) + pin(P, 638, 502, VIO, 10);
  p += shade(984, yD - 4, 112, 14) + clay(P, `M872 356H1088L1066 ${yD - 14}Q1062 ${yD} 1046 ${yD}H914Q898 ${yD} 894 ${yD - 14}Z`, BLUE, 1, 0) + oval(980, 356, 112, 26, tone(BLUE, -0.4)) + [[930, 352, 22, RED], [978, 346, 26, GREEN], [1024, 352, 22, VIO]].map(([x, y, r, k]) => ball(P, x, y, r, k)).join('') + line('M868 358Q980 402 1092 358', tone(BLUE, 0.2), 9);
  s += art(c, p) + title(c, P, t); t.zone.forEach((w, i) => { s += strip(c, 274, w, { x: CX(i), size: 38 }); });
  PO.forEach((k) => { const z = Z.indexOf(CAT[k]); const j = PO.filter((q) => CAT[q] === CAT[k]).indexOf(k); const x = CX(z) - 80 + j * 160; s += art(c, at(x, yS, 1, trace(ADDSLOT))) + on(when((v) => v.q[k]), art(c, `<g class="${P}-st">${at(x, yS, 1, slab(P, -62, -62, 124, 124, PAPER, 26, 2) + ADD[k](P))}</g>`), ` data-piece="${k}"`); });
  s += strip(c, yC - 28, t.who);
  PO.forEach((k, i) => { const y = yC + i * RH; s += art(c, cardA(P, 40, y, 1120, RH - 14, [WHITE, YEL, RED][Z.indexOf(CAT[k])], i + 1) + at(114, y + 84, 0.82, ADD[k](P))) + say(c, 186, y + 56, PN[l][k], 700, { size: 38, weight: 800 }) + say(c, 186, y + 102, PR[l][k][0], 940, { size: 34, weight: 600, fill: SOFT }) + say(c, 186, y + 144, PR[l][k][1], 940, { size: 34, weight: 600, fill: SOFT });
    s += on(when((z) => z.q[k]), say(c, 1128, y + 56, `✓ ${t.on}`, 240, { size: 34, fill: LEAF, anchor: 'end' }), ` data-on="${k}"`) + on(when((z) => !z.q[k]), say(c, 1128, y + 56, t.off, 240, { size: 34, fill: SOFT, anchor: 'end' }), ` data-off="${k}"`); });
  Z.forEach((k, i) => { const x = 40 + i * 380; s += tile(c, P, x, y1, 360, 166, t.box[i], [VIO, YEL, RED][i], i + 5); [0, 1, 2].forEach((n) => { s += on(when((z) => z.r[k].length === n), num(c, x + 180, y1 + 132, n, { size: 76, anchor: 'middle', fill: [INK, LEAF, RUST][i] }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. six parts, three piles each ────────────────────────────────────────
export function contenu(t, rtl, s0 = CO_DEF) {
  const c = ctx(rtl); const P = 'pm4'; const css = [base(P)]; const Q = states(CO).map((q) => ({ q, r: contenuOf(q) })); const on = toggler(P, css, s0, CO); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 292; const RH = 184; const yN = y0 + 6 * RH + 48; const y1 = yN + 38; const y2 = y1 + 186; const H = y2 + 170 + 116; const CX = [196, 492, 722]; const PER = [6, 3, 10]; const KZ = ['voix', 'dessins', 'relire'];
  const mini = [`<g id="${P}n0">${shade(1, 11, 11, 4)}${ball(P, 0, 0, 12.5, RED)}</g>`, `<g id="${P}n1">${slab(P, -11.5, -11.5, 23, 23, BLUE, 6, 2, 0)}</g>`, `<g id="${P}n2">${shade(1, 6, 13, 4)}${ball(P, 0, 0, 13.5, GREEN, 8.5)}</g>`].join('');
  let s = sheet(P, H, t, mini) + title(c, P, t);
  t.cols.forEach((w, i) => { const wd = room(w) * (c.rtl ? 19 : 18.5) + (c.rtl ? 82 : 72); s += art(c, paper(CX[i] - 14, 204, wd, 62) + use(`${P}n${i}`, CX[i] + 14, 236, 1.3)) + say(c, CX[i] + 42, 247, w, wd, { size: 35 }); });
  const icon = { arabe: () => letter(c, P, 'ain', 70, 0, 0.96, 19, RED), latin: () => letter(c, P, 'b', 68, 6, 1.02, 18, BLUE), nombres: () => at(c.rtl ? 1082 : 118, 62, 1, roll('M-22-26Q0-50 18-30T-4-2Q30 2 20 28T-24 30', 18, VIO)), mots: () => art(c, at(118, 62, 0.94, PIC.maison(P))), histoires: () => art(c, at(118, 64, 1, slab(P, -48, -34, 48, 70, YEL, 8, 1) + slab(P, 0, -34, 48, 70, YEL, 8, 4) + line('M-36-14H-12M-36 2H-12M-36 18H-20M12-14H36M12 2H36', '#1E1408', 5, ' opacity=".28"') + roll('M0-32V34', 7, RED, 0))), consignes: () => art(c, at(110, 62, 1, clay(P, 'M-34-14H-14L10-36Q16-38 16-30V30Q16 38 10 36L-14 14H-34Q-40 0-34-14Z', GREEN) + roll('M30-16Q38 0 30 16M44-28Q60 0 44 28', 8, YEL, 0))) };
  CO.forEach((k, i) => { const y = y0 + i * RH; const q = PARTS[k]; s += art(c, cardA(P, 40, y, 1120, RH - 14, [RED, BLUE, VIO, WHITE, YEL, GREEN][i], i + 2)) + `<g transform="translate(0 ${y + 26})">${icon[k]()}</g>` + say(c, 196, y + 54, TS[l][k], 620, { size: 38, weight: 800 });
    s += on(when((z) => !z.q[k]), say(c, 196, y + 120, t.off, 800, { size: 35, weight: 600, fill: SOFT }), ` data-off="${k}"`);
    s += on(when((z) => z.q[k]), KZ.map((f, j) => { const n = Math.ceil(q[f] / 10); const bx = CX[j] + [100, 76, 104][j]; return num(c, CX[j], y + 126, q[f], { size: 40 }) + art(c, `<g class="${P}-st">${span(0, n - 1).map((a) => use(`${P}n${j}`, bx + (a % PER[j]) * (j === 2 ? 31 : 30), y + (j === 2 ? 84 : 96) + Math.floor(a / PER[j]) * (j === 2 ? 26 : 32))).join('')}</g>`); }).join(''), ` data-part="${k}"`); });
  s += strip(c, yN, t.dix, { size: 34, weight: 600, fill: SOFT });
  KZ.forEach((k, i) => { const x = 40 + i * 380; s += tile(c, P, x, y1, 360, 166, t.box[i], [RED, BLUE, GREEN][i], i + 5); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 180, y1 + 132, mille(l, n), { size: 76, anchor: 'middle' }), ` data-b${i}="${n}"`); }); });
  s += art(c, cardA(P, 40, y2, 1120, 156, YEL, 9) + KZ.map((_, i) => use(`${P}n${i}`, 760 + i * 146, y2 + 44, 1.4)).join('')) + say(c, 76, y2 + 72, t.coin, 600, { size: 40, weight: 800 }) + say(c, 76, y2 + 120, t.coin2, 600, { size: 35, weight: 600, fill: SOFT }) + KZ.map((k, i) => num(c, 760 + i * 146, y2 + 122, COIN[k], { size: 58, anchor: 'middle', fill: LEAF })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. four tiles, twenty-four orders ─────────────────────────────────────
export function erreur(t, rtl, k0 = RE_DEF) {
  const c = ctx(rtl); const P = 'pm5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yT = 292; const yG = 706; const y1 = yG + 366 + 100; const y2 = y1 + 220; const H = y2 + 196 + 116; const TX = (i) => 175 + i * 283; const IM = ['soleil', 'poisson', 'maison', 'fleur'];
  // the longest path of each rule: what happens to the sun, the fish, the house (the right one) and the flower
  const PATH = { insister: ['1non', '2non', '4bonne', '3non'], une: ['1non', 'rien', 'rien', 'rien'], indice: ['1non', 'part', '3bonne', '2non'], revenir: ['1non', '2non', 'montre', 'rien'] };
  const sym = `<g id="${P}ok">${shade(3, 30, 32, 8)}${ball(P, 0, 0, 32, YEL, 31)}${shape(starD(0, 0, 17), '#8A5A12')}${shape(starD(1.5, 2.5, 17), '#FFF', ' opacity=".28"')}</g><g id="${P}no">${shade(3, 26, 36, 7)}${ball(P, 0, 18, 36, BLUE, 12)}${dent(-2, 16, 14, 4)}</g>`;
  let s = sheet(P, H, t, sym) + title(c, P, t) + strip(c, 238, t.pire, { size: 36 });
  IM.forEach((k, i) => { const x = TX(i); const d = slabD(x - 116, yT, 232, 210, 34, i + 2); const go = RE.filter((r) => PATH[r][i] !== 'part'); s += art(c, trace(d)) + on(go, art(c, clay(P, d, k === 'maison' ? '#CFE0B8' : WHITE, 1) + at(x, yT + 106, 1.36, PIC[k](P))), ` data-tuile="${k}"`);
    counts(RE, (r) => PATH[r][i]).forEach((v) => { const L = RE.filter((r) => PATH[r][i] === v); const n = v.match(/^\d/); const w = v.replace(/^\d/, ''); const col = w === 'non' ? RUST : w === 'bonne' || w === 'montre' ? LEAF : SOFT; const W = t.etape[w]; const g = n ? 24 : 0;
      s += on(L, (w === 'non' ? art(c, dent(x + 84, yT + 176, 20, 16)) : '') + art(c, paper(x - 116, yT + 230, 232, 66) + (n ? pin(P, x - 84, yT + 263, w === 'non' ? BLUE : YEL, 27) + oval(x - 84, yT + 263, 20, 20, PAPER) : '')) + (n ? num(c, x - 84, yT + 276, n[0], { size: 36, anchor: 'middle' }) : '') + mid(c, x + g, yT + 275, W, n ? 170 : 226, { size: 34, fill: col }), ` data-etape="${IM[i]}:${v}"`); }); });
  counts(RE, (r) => t.suite[r]).forEach((w, i) => { s += on(RE.filter((r) => t.suite[r] === w), strip(c, yT + 364, w, { size: 36, weight: 600, fill: SOFT }), ` data-suite="${i}"`); });
  s += strip(c, yG + 34, t.grid) + art(c, cardA(P, 40, yG + 60, 1120, 306, VIO, 3)); const GX = (i) => 104 + (i % 12) * 90.2; const GY = (i) => yG + 126 + Math.floor(i / 12) * 134;
  span(0, 23).forEach((i) => { counts(RE, (r) => { const o = erreurOf(r).L[i]; return `${o.p}:${+o.ok}`; }).forEach((v) => { const L = RE.filter((r) => { const o = erreurOf(r).L[i]; return `${o.p}:${+o.ok}` === v; }); const [p, ok] = v.split(':'); s += on(L, art(c, `<g class="${P}-st">${use(P + (+ok ? 'ok' : 'no'), GX(i), GY(i))}</g>`) + num(c, GX(i), GY(i) + 74, p, { size: 34, anchor: 'middle' }), ` data-ordre="${v}"`); }); });
  const yK = y1 - 34; const KX = { fr: [290, 700], en: [270, 720], ar: [350, 690] }[l]; s += art(c, paper(KX[0] - 52, yK - 46, KX[1] - KX[0] + (l === 'ar' ? 250 : 320), 72) + use(`${P}ok`, KX[0] - 10, yK - 12, 0.72) + use(`${P}no`, KX[1] - 6, yK - 20, 0.8)) + say(c, KX[0] + 26, yK, t.key[0], 350, { size: 34 }) + say(c, KX[1] + 36, yK, t.key[1], 260, { size: 34 });
  const V = [(r) => erreurOf(r).moyenne, (r) => erreurOf(r).hasard, (r) => erreurOf(r).revient];
  V.forEach((f, i) => { const x = 40 + i * 380; s += tile(c, P, x, y1, 360, 200, t.box[i], [YEL, RED, GREEN][i], i + 4, 33); counts(RE, f).forEach((n) => { s += on(RE.filter((r) => f(r) === n), num(c, x + 180, y1 + (i ? 126 : 142), dec(l, n), { size: i ? 72 : 80, anchor: 'middle', fill: [INK, RUST, LEAF][i] }), ` data-b${i}="${n}"`); }); if (i) s += mid(c, x + 180, y1 + 172, t.sur, 300, { size: 34, fill: SOFT }); });
  s += art(c, cardA(P, 40, y2, 1120, 184, BLUE, 7)) + mid(c, 600, y2 + 54, t.best, 1040, { size: 34, fill: SOFT }); RE.forEach((r) => { s += on(r, mid(c, 600, y2 + 106, RP[l][r][0], 1070, { size: 40, weight: 800 }) + mid(c, 600, y2 + 156, RP[l][r][1], 1070, { size: 38 }), ` data-dire="${r}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const lecteurControls = choice('lecteur', LE, LE_DEF);
export const seanceControls = range('seance', SE);
export const porteControls = toggles('porte', PO, PO_DEF);
export const contenuControls = toggles('contenu', CO, CO_DEF);
export const erreurControls = choice('erreur', RE, RE_DEF);
