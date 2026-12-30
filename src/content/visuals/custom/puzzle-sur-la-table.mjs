// Bespoke animated figures for the 2027 post "Application GPS hors ligne" (building an app whose map works without a network).
// One world: a children's landscape jigsaw puzzle of the 1950s, printed on thick grey cardboard and seen from above on a table covered with felt:
// dunes, a rocky plateau, a palm grove, a dry valley, a well, in soft offset inks. A piece in place is an area of the map that was saved; the bare
// table is a map that is missing; large grey pieces, face down, are a coarse map; a small wooden pawn is the walker; a thread and pins are the trace;
// the lid of the box is the bag. No brand, no real place.
//  coverArt(): the cover; the puzzle lies beside the title, never behind it.
//  niveaux():  reader-driven range (data-v, zoom level): one square cut into more and more pieces.
//  formes():   reader-driven choice (data-choice, shape): 150 pieces, the holes, the route and the detour.
//  points():   reader-driven range (data-v, step): thread and pins on a path of 12.0 km.
//  alertes():  reader-driven choice (data-choice, rule): the band around the path, the pawn, the bells.
//  sac():      reader-driven toggles (data-t-*): five large pieces in the lid, ten questions.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a
// card, never on the puzzle. No state relies on colour alone. Animation is CSS only. A reader-driven state only switches when the SVG sits inside
// the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic the cards run from right to left; the picture
// of a map is never mirrored: north stays up, east stays on the right.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, ZO, niveau as niveauOf, NX, NY, CASE, ROUTE, DETOUR, FERME, SORTIES, HOTEL, FORMES, FORMES_DEF, PIECES, forme as formeOf, ROUTE_KM, DETOUR_KM,
  SENTIER, MARCHE4, MESURE, PAS3, PT, releve, points as pointsOf, FOURCHE, CAP, EGARE, REGLES, REGLES_DEF, SEUIL, regle as regleOf, SAC, SAC_DEF, DEMANDES, ETATS5, POIDS, repond, sac as sacOf,
  dec, km, moins, metres, poids,
} from './puzzle-sur-la-table-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2E2A24'; const SOFT = '#574F45'; const BRICK = '#9A3E28'; const OLIVE = '#4C5A24'; const SLATE = '#36566A';
const CARD = '#FBF5E6'; const CARD2 = '#EFE6CF'; const GREY = '#C9C4B7'; const GREY2 = '#B3AD9F'; const EDGE = '#857E70'; const FELT = '#6E8E8B'; const FELT2 = '#587775'; const FELT3 = '#7D9B97';
const SAND = '#E2BE82'; const SAND2 = '#EFD6A4'; const SAND3 = '#C99A5B'; const ROCK = '#B9694A'; const ROCK2 = '#CF8A68'; const ROCK3 = '#8A4630'; const LEAF = '#7F8F48'; const LEAF2 = '#5F6E33'; const SKY = '#A9C0C9'; const SKY2 = '#7F9DAA'; const THREAD = '#A8321F'; const WOOD = '#D9A868'; const WOOD2 = '#A9743C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const AR = /[\u0600-\u06ff]/;
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CARD, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = CARD, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-pop,svg .${P}-slide,svg .${P}-walk,svg .${P}-ring,svg .${P}-taut,svg .${P}-hover{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-pop{transform-box:fill-box;transform-origin:50% 50%}`;
const KEYS = (P) => `.${P}-ring{transform-box:fill-box;transform-origin:50% 0;animation:${P}-ring 1.4s ease-in-out infinite alternate}@keyframes ${P}-ring{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}.${P}-hover{animation:${P}-hover 2.6s ease-in-out infinite alternate}@keyframes ${P}-hover{0%{transform:none}100%{transform:translate(-6px,-9px)}}@keyframes ${P}-slide{0%{transform:translate(16px,-14px);opacity:.2}100%{transform:none;opacity:1}}@keyframes ${P}-walk{0%{transform:translate(-18px,6px)}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.9)}100%{opacity:1;transform:none}}@keyframes ${P}-taut{0%{transform:translate(0,7px);opacity:.3}60%{transform:translate(0,-2px);opacity:1}100%{transform:none}}`;
const an = (P, z, inner, delay = 0) => `<g class="${P}-${z}"${delay ? ` style="animation-delay:${r1(delay)}s"` : ''}>${inner}</g>`;
const TIME = { slide: '.45s', pop: '.3s', walk: '.5s', taut: '.4s' };
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a piece slides into place, the pawn advances, the thread tightens
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── the cut: one edge with one knob, used for every piece ─────────────────
// along the edge u goes from 0 to 1, v is the side the knob comes out; the two pieces that share an edge use the same points
const KNOB = [[0, 0], [0.16, -0.035], [0.37, -0.05], [0.4, 0.02], [0.425, 0.075], [0.335, 0.095], [0.335, 0.165], [0.335, 0.24], [0.415, 0.27], [0.5, 0.27], [0.585, 0.27], [0.665, 0.24], [0.665, 0.165], [0.665, 0.095], [0.575, 0.075], [0.6, 0.02], [0.63, -0.05], [0.84, -0.035], [1, 0]];
const hash = (i, j, k) => (((i * 7 + j * 13 + k * 5 + ((i * j) % 5) * 3) % 7) % 2 ? 1 : -1);
// points of the edge that starts at the grid node (i, j): k = 0 goes east, k = 1 goes south; flat on the border of the puzzle
const arete = (g, i, j, k) => { const x = g.x + i * g.w; const y = g.y + j * g.h; const plat = k ? i === 0 || i === g.nx : j === 0 || j === g.ny; const v = plat ? 0 : hash(i, j, k); const m = Math.min(g.w, g.h); const L = plat ? [[0, 0], [1, 0]] : KNOB; return L.map(([a, b]) => (k ? [x + b * v * m, y + a * g.h] : [x + a * g.w, y + b * v * m]).map((q) => (m < 60 ? Math.round(q * 10) / 10 : Math.round(q)))); };
// relative moves, so that equal knobs are written with equal words
const suite = (L) => { const d = (a, b) => `${r1(b[0] - a[0])} ${r1(b[1] - a[1])}`; if (L.length === 2) return `l${d(L[0], L[1])}`; let s = 'c'; for (let q = 1; q < L.length; q += 3) s += `${q > 1 ? ' ' : ''}${d(L[q - 1], L[q])} ${d(L[q - 1], L[q + 1])} ${d(L[q - 1], L[q + 2])}`; return s; };
const grille = (x, y, w, h, nx, ny) => ({ x, y, w: w / nx, h: h / ny, nx, ny });
const coupes = (g) => { let s = ''; const f = (i, j, k) => { const L = arete(g, i, j, k); s += `M${L[0][0]} ${L[0][1]}${suite(L)}`; }; span(1, g.ny - 1).forEach((j) => span(0, g.nx - 1).forEach((i) => f(i, j, 0))); span(1, g.nx - 1).forEach((i) => span(0, g.ny - 1).forEach((j) => f(i, j, 1))); return s; };
const piece = (g, i, j) => { const a = arete(g, i, j, 0); const b = arete(g, i + 1, j, 1); const c = arete(g, i, j + 1, 0).reverse(); const d = arete(g, i, j, 1).reverse(); return `M${a[0][0]} ${a[0][1]}${suite(a)}${suite(b)}${suite(c)}${suite(d)}z`; };
const traits = (d, k = 1) => line(d, CARD, 1.6 * k, ` transform="translate(${1.4 * k} ${1.6 * k})" opacity=".5"`) + line(d, '#4A3A28', 1.9 * k, ' opacity=".78"');

// ── the printed picture, 1080 by 720, in offset inks ──────────────────────
const DUNE = (x, y, k) => put(x, y, shape('M-34 10Q-22-18 4-20Q28-18 38 8Q18-8 2-5Q-16-4-34 10Z', SAND2) + shape('M-34 10Q-16-4 2-5Q18-8 38 8Q16 7 2 7Q-14 7-34 10Z', SAND3), k);
const PALM = (x, y, k) => put(x, y, oval(7, 15, 13, 4, SAND3) + line('M0 14Q3 2-1-10', ROCK3, 4) + shape('M-1-11Q-14-24-24-12Q-13-16-1-9ZM-1-11Q-8-28-20-27Q-9-23-1-9ZM-1-11Q4-28 17-26Q8-21 1-9ZM-1-11Q14-22 23-9Q12-14 0-8ZM-1-10Q-17-10-17 2Q-11-7 0-8ZM0-10Q15-8 14 4Q9-6-1-8Z', LEAF) + line('M-1-10L-14-15M-1-10L13-16M-1-10L-1-20', LEAF2, 1.6), k);
const WELL = (k = 1) => `<g${k === 1 ? '' : ` transform="scale(${k})"`}>${oval(3, 5, 17, 13, SAND3) + disc(0, 0, 14, ROCK3) + disc(0, 0, 11, GREY) + disc(0, 0, 7.5, SLATE) + line('M-4-2Q0-5 4-2', SKY, 1.8) + line('M-12 0H-9M12 0H9M0-12V-9M0 12V9M-8-8L-6.5-6.5M8-8L6.5-6.5M-8 8L-6.5 6.5M8 8L6.5 6.5', ROCK3, 1.6)}</g>`;
const PLATEAU = 'M40 60L150 34L250 52L330 40L372 96L352 168L404 214L372 286L282 300L226 270L150 300L74 262L88 196L32 150Z';
const LAND = () => { const q = rnd(1953); let s = box(0, 0, 1080, 720, SAND);
  s += shape('M0 470Q120 430 240 470T470 470T700 520T900 470T1080 500V720H0Z', SAND2, ' opacity=".7"') + shape('M560 0Q640 90 780 80T1080 150V0Z', SAND2, ' opacity=".7"');
  // the dry valley
  s += line('M470-10Q440 90 500 180T470 350T560 500T520 740', SKY2, 40, ' opacity=".55"') + line('M470-10Q440 90 500 180T470 350T560 500T520 740', SKY, 30) + line('M462 30Q452 100 498 176M476 300Q462 360 508 420M548 520Q560 560 542 640', CARD, 3, ' stroke-dasharray="14 12" opacity=".8"');
  // the rocky plateau, its foot in shadow
  s += put(8, 14, shape(PLATEAU, ROCK3)) + shape(PLATEAU, ROCK2) + shape('M96 92L176 72L262 92L318 84L330 122L300 164L340 214L322 250L262 252L214 228L150 250L120 226L130 176L86 140Z', ROCK) + line('M150 34L176 72M330 40L318 84M372 96L330 122M404 214L340 214M282 300L262 252M150 300L150 250M74 262L120 226M32 150L86 140', ROCK3, 2.4) + line('M160 120l34 12l-10 26M236 130l22 20l30-6M190 196l30-8l18 18M270 200l24 14', ROCK3, 2.4);
  // a small rocky ridge in the south-east
  s += put(740, 560, shape('M0 60L40 10L90 34L130-6L190 30L250 8L290 62L200 84L90 80Z', ROCK3, ' transform="translate(6 9)"') + shape('M0 60L40 10L90 34L130-6L190 30L250 8L290 62L200 84L90 80Z', ROCK2) + line('M40 10L62 58M130-6L128 62M190 30L176 66M250 8L232 60', ROCK3, 2.4));
  // dunes
  [[640, 190], [724, 150], [808, 200], [900, 160], [990, 210], [690, 262], [790, 290], [880, 262], [972, 300], [1040, 262], [744, 372], [846, 366], [940, 392], [1030, 368], [70, 560], [150, 604], [60, 664], [190, 680], [270, 640], [330, 700], [980, 70], [880, 60], [420, 620], [660, 660]].forEach(([x, y]) => { s += DUNE(x + q() * 14 - 7, y + q() * 14 - 7, r1(0.95 + q() * 0.4)); });
  // the palm grove and its well
  s += oval(250, 440, 120, 56, LEAF, ' opacity=".45"') + [[170, 420, 1.1], [214, 398, 1.2], [262, 410, 1.1], [310, 402, 1.1], [336, 440, 1], [190, 464, 1.2], [240, 482, 1.2], [296, 476, 1.2]].map((a) => PALM(...a)).join('') + put(252, 442, WELL(1.1)) + [[610, 470, 0.9], [642, 486, 1], [596, 506, 0.9], [586, 90, 0.9], [616, 74, 1]].map((a) => PALM(...a)).join('');
  // a few stones
  s += span(0, 26).map(() => { const x = r1(q() * 1060 + 10); const y = r1(q() * 700 + 10); return `M${x} ${y}l5-6l7 3l1 6z`; }).join('').replace(/^(.*)$/, (d) => shape(d, ROCK3, ' opacity=".55"'));
  return s; };
const dessin = (P) => `<pattern id="${P}T" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2" cy="2" r="1.25" fill="#7A4B2A" opacity=".16"/></pattern><pattern id="${P}F" width="46" height="46" patternUnits="userSpaceOnUse">${line('M3 8l7 3M22 4l4 7M36 14l8-3M12 24l3 8M28 27l8 2M4 40l8-2M22 40l5-6M40 34l3 7', FELT3, 1.8) + line('M14 12l5-4M30 18l3 6M6 30l5 3M34 42l7-3M20 20l-5 1', FELT2, 1.8)}</pattern><g id="${P}L">${LAND()}</g>`;
const encre = (P) => `<use href="#${P}L"/>${box(0, 0, 1080, 720, `url(#${P}T)`)}`;

// ── table, cards, legend ──────────────────────────────────────────────────
const table = (P, H) => box(0, 0, 1200, H, FELT) + box(0, 0, 1200, H, `url(#${P}F)`);
// a card cut in the same grey cardboard: a thickness below, a face on top
const board = (c, x, y, w, h, fill = CARD) => { const X = c.RX(x, w); return box(X + 7, y + 9, w, h, '#3F5856', 8, ' opacity=".5"') + box(X, y + 5, w, h, EDGE, 8) + box(X, y, w, h, fill, 8); };
const sheet = (P, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${dessin(P)}${defs}</defs>${table(P, H)}`;
const title = (c, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 40, 1120, 202) + (c.rtl ? mid(c, 600, 110, t.title, 1040, { size: size || 56, weight: 800 }) : mid(c, 600, 112, t.title, 1060, { size: size || 62, weight: 400, font: 'serif' })) + mid(c, 600, 166, a, 1090, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 216, b, 700, { size: 34, fill: BRICK }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const F = foot ? [].concat(foot) : []; const per = Math.ceil(items.length / rows); const H = (items.length ? 22 + rows * 70 : 22) + F.length * 50 + (F.length ? 6 : 0); let s = board(c, 40, y, 1120, H); if (items.length) span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 28) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 46 + q * 70, d) + say(c, x + 2 * h + 18, y + 58 + q * 70, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); const y1 = y + (items.length ? 22 + rows * 70 : 14); return s + F.map((w, i) => mid(c, 600, y1 + 32 + i * 50, w, 1090, { fill: i ? BRICK : SOFT, weight: 600 })).join(''); };
const LEG = (rows, foot = 1) => (rows ? 22 + rows * 70 : 22) + foot * 50 + (foot ? 6 : 0);
// result cards, a label of two lines
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = 76) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; return gets.map((g, i) => { const x = 40 + i * (w + 20); return board(c, x, y, w, 212) + [].concat(labels[i]).map((q, j) => mid(c, x + w / 2, y + 48 + j * 42, q, w - 16, { fill: SOFT, weight: 600 })).join('') + uniq(keys, g).map((v) => { const z = show(v, i); return on(keys.filter((k) => g(k) === v), an(P, 'pop', unite(c, x + w / 2, y + 182, z, size, cols[i], w - 20)), ` data-b${i}="${v}"`); }).join(''); }).join(''); };
// a number and its unit, placed side by side in the reading direction with a visible gap
const unite = (c, x, y, z, size, fill, w) => { const [n, u] = Array.isArray(z) ? z : [String(z), '']; const a = room(n) * size * 0.56; const us = Math.round(size * 0.55); const b = u ? room(u) * us * (c.rtl ? 0.47 : 0.53) + 20 : 0; if (globalThis.__optOver && a + b > w) globalThis.__optOver.push(`${Math.round(a + b)}>${Math.round(w)} | ${n} ${u}`); if (!u) return num(c, x, y, n, { size, fill }); const x0 = x - (a + b) / 2; return num(c, x0 + a / 2, y, n, { size, fill }) + mid(c, x0 + a + 20 + (b - 20) / 2, y, u, b + 10, { size: us, fill, weight: 700 }); };

// ── small wooden and metal things ─────────────────────────────────────────
const PION = (k = 1) => `<g${k === 1 ? '' : ` transform="scale(${k})"`}>${oval(7, 8, 24, 15, '#2C3B3A', ' opacity=".35"') + oval(0, 4, 22, 15, SLATE) + oval(0, 1, 22, 15, SKY2) + oval(0, 0, 15, 10, WOOD2) + shape('M-11-2Q-9-22-6-30H6Q9-22 11-2Q0 6-11-2Z', WOOD) + shape('M3-30H6Q9-22 11-2Q7 1 3 2Q6-14 3-30Z', WOOD2) + disc(0, -38, 13, WOOD2) + disc(-1.5, -39.5, 11.5, WOOD) + disc(-5, -43, 3.6, SAND2)}</g>`;
const EPINGLE = (r = 7) => line(`M0 0L${r1(r * 0.9)} ${r1(r * 1.5)}`, '#3B3128', 2, ' opacity=".5"') + disc(0, 0, r, '#5E1A10') + disc(-0.6, -0.8, r - 1.2, THREAD) + disc(-r * 0.3, -r * 0.36, r * 0.28, '#F1C6B4');
const MAISON = put(0, 0, shape('M-24 20V-6L0-26L24-6V20Z', INK, ' transform="translate(4 5)" opacity=".35"') + shape('M-22 20V-6H22V20Z', CARD) + shape('M-28-4L0-28L28-4Z', ROCK3) + box(-6, 2, 12, 18, SLATE) + `<path d="M-22 20V-5M22-5V20M-22 20H22" stroke="${INK}" stroke-width="2.6" fill="none"/>`);
const BARRE = line('M-20-12V20M20-12V20', INK, 6) + box(-28, -14, 56, 18, INK, 3) + box(-25.5, -11.5, 51, 13, CARD, 2) + shape('M-20 1.5L-10-11.5H-1L-11 1.5ZM4 1.5L14-11.5H23L13 1.5Z', THREAD);
const CLOCHE = (P) => `<g class="${P}-ring">${line('M0-18V-22', INK, 5) + shape('M-15 10Q-12 4-11-6Q-9-18 0-18Q9-18 11-6Q12 4 15 10Z', INK) + shape('M-11 7Q-9 2-8-6Q-7-15 0-15Q7-15 8-6Q9 2 11 7Z', WOOD) + disc(0, 13, 4.6, INK)}</g>`;
const fil = (d, w = 5) => line(d, '#3B2A20', w + 3, ' transform="translate(3 4)" opacity=".4"') + line(d, '#5E1A10', w + 1.6) + line(d, THREAD, w) + line(d, '#D98A74', w * 0.34, ' stroke-dasharray="3 7"');
const perles = (d, w = 9) => line(d, INK, 3) + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round" stroke-dasharray="0.1 19"/><path d="${d}" fill="none" stroke="${CARD}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0.1 19"/>`;
const chemin = (L, f, pas = 1) => { const Q = L.filter((_, i) => i % pas === 0 || i === L.length - 1).map(f); return `M${Q.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`; };
// a hole in the puzzle: the table, with the shadow of the cardboard on the upper left side
const trou = (id, d) => `<defs><path id="${id}" d="${d}"/><clipPath id="${id}c"><use href="#${id}"/></clipPath></defs><g clip-path="url(#${id}c)"><use href="#${id}" fill="#46605E" stroke="#46605E" stroke-width="2"/><use href="#${id}" fill="${FELT}" x="6" y="8"/><use href="#${id}" fill="url(#${id.slice(0, 3)}F)" x="6" y="8"/></g><use href="#${id}" fill="none" stroke="${EDGE}" stroke-width="4" transform="translate(-1 -1)" opacity=".8"/><use href="#${id}" fill="none" stroke="${CARD2}" stroke-width="1.6" opacity=".9"/>`;

// the outline of a set of pieces, chained into closed loops: an edge shared by two pieces of the set is left out
const contour = (g, S) => { const has = (i, j) => S.has(`${i},${j}`); const E = new Map(); const add = (a, b, L) => { const k = a.join(); E.set(k, [...(E.get(k) || []), [b.join(), L]]); };
  cases(g).filter((q) => S.has(q)).forEach((q) => { const [i, j] = q.split(',').map(Number); if (!has(i, j - 1)) add([i, j], [i + 1, j], arete(g, i, j, 0)); if (!has(i + 1, j)) add([i + 1, j], [i + 1, j + 1], arete(g, i + 1, j, 1)); if (!has(i, j + 1)) add([i + 1, j + 1], [i, j + 1], arete(g, i, j + 1, 0).reverse()); if (!has(i - 1, j)) add([i, j + 1], [i, j], arete(g, i, j, 1).reverse()); });
  let s = ''; while (E.size) { const debut = E.keys().next().value; let k = debut; do { const L = E.get(k); const [suivant, pts] = L.shift(); if (!L.length) E.delete(k); if (k === debut) s += `M${pts[0][0]} ${pts[0][1]}`; s += suite(pts); k = suivant; } while (k !== debut && E.has(k)); s += 'z'; } return s; };
const cases = (g) => span(0, g.nx - 1).flatMap((i) => span(0, g.ny - 1).map((j) => `${i},${j}`));
// the picture lying on the table, with the thickness of the cardboard on its lower right side
const image = (P, x, y, w, h, extra = '') => box(x + 10, y + 13, w, h, '#33494A', 5, ' opacity=".5"') + box(x + 2, y + 6, w, h, EDGE, 4) + `<clipPath id="${P}I"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="4"/></clipPath><g clip-path="url(#${P}I)">${extra || put(x, y, encre(P))}</g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pz0'; const H = 670; const X = rtl ? 44 : 664; const g = grille(X, 96, 492, 492, 4, 4); const vides = new Set(['1,1', '2,1', '1,2', '2,2', '3,2']);
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${dessin(P)}</defs>${table(P, H)}`;
  s += image(P, X, 96, 492, 492, put(X - 60, 60, encre(P), 0.94)) + traits(coupes(g), 1.3) + trou(`${P}V`, contour(g, vides));
  // the piece that is about to be placed
  const d = piece(g, 3, 2); s += `<g class="${P}-hover"><g transform="translate(18 -50) rotate(9 ${r1(g.x + 3.5 * g.w)} ${r1(g.y + 2.5 * g.h)})"><path d="${d}" fill="#22302F" opacity=".35" transform="translate(16 26)"/><path d="${d}" fill="${EDGE}" transform="translate(2 6)"/><clipPath id="${P}O"><path d="${d}"/></clipPath><g clip-path="url(#${P}O)">${put(X - 60, 60, encre(P), 0.94)}</g>${line(d, CARD, 1.6, ' opacity=".7"')}</g></g>`;
  const px = g.x + 1.86 * g.w; const py = g.y + 2.02 * g.h; s += disc(px, py + 4, 78, 'none', ` stroke="${CARD}" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"`) + put(px, py, PION(1.9));
  s += board(c, 40, 40, 584, 588) + say(c, 78, 116, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 126 : t.titleSize > 90 ? 112 : 96;
  t.title.forEach((l, i) => { s += say(c, 74, (rtl ? 250 : 246) + i * step, l, 540, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 78, 472, t.subtitle[0], 520, { size: 38 }) + say(c, 78, 526, t.subtitle[1], 520, { size: 38, fill: BRICK }) + say(c, 78, 596, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. one square, cut again at every level ───────────────────────────────
export function niveaux(t, rtl, v0 = ZO.def) {
  const c = ctx(rtl); const P = 'pz1'; const css = [base(P)]; const VS = span(ZO.min, ZO.max); const on = maker(P, css, 'data-v', v0); const y0 = 268; const yS = y0 + 134; const S = 620; const X = c.RX(40, S); const yX = yS + S + 34; const yL = yX + 212 + 28; const H = yL + LEG(0, 2) + 46;
  // very small pieces: the same 4 by 4 cut repeated, knobs included
  const motif = (() => { let d = ''; const f = (i, j, k) => { const v = hash(i % 4, (j % 4) + 1, k); const L = KNOB.map(([a, b]) => (k ? [i * 60 + b * v * 60, (j + a) * 60] : [(i + a) * 60, j * 60 + b * v * 60]).map(r1)); d += `M${L[0][0]} ${L[0][1]}${suite(L)}`; }; span(0, 4).forEach((q) => span(0, 3).forEach((r) => { f(r, q, 0); f(q, r, 1); })); return d; })();
  const pat = (n) => { const k = S / n / 60; return `<pattern id="${P}m${n}" width="240" height="240" patternUnits="userSpaceOnUse" patternTransform="translate(${X} ${yS}) scale(${k.toFixed(4)})"><path d="${motif}" fill="none" stroke="#4A3A28" stroke-width="${r1(1.5 / k)}"/></pattern>`; };
  const g16 = grille(0, 0, S, S, 16, 16); const bouts = [[0, 1], [0, -1], [1, 1], [1, -1]].map(([k, v]) => `<path id="${P}e${k}${v > 0 ? 'p' : 'm'}" d="M0 0${suite(KNOB.map(([a, b]) => (k ? [b * v * g16.w, a * g16.h] : [a * g16.w, b * v * g16.w]).map(r1)))}"/>`).join('');
  const seize = () => { let s = ''; const f = (i, j, k) => { s += `<use href="#${P}e${k}${hash(i, j, k) > 0 ? 'p' : 'm'}" x="${r1(i * g16.w)}" y="${r1(j * g16.h)}"/>`; }; span(1, 15).forEach((q) => span(0, 15).forEach((r) => { f(r, q, 0); f(q, r, 1); })); return put(X, yS, `<g fill="none" stroke="#4A3A28" stroke-width="1.7">${s}</g>`); };
  let s = sheet(P, H, t, bouts + pat(32) + pat(64)) + title(c, t);
  s += board(c, 40, y0, S, 112) + mid(c, 350, y0 + 46, t.un, S - 24); VS.forEach((v) => { s += on(v, v === ZO.min ? mid(c, 350, y0 + 94, t.entier, S - 24, { fill: SOFT, size: 38 }) : unite2(c, 350, y0 + 94, t.coupe, niveauOf(v).dans, 38), ` data-dans="${niveauOf(v).dans}"`); });
  s += image(P, X, yS, S, S, put(X - 60, yS - 26, encre(P), 0.93));
  VS.forEach((v) => { const n = 2 ** (v - ZO.min); s += on(v, n === 1 ? box(X + 2, yS + 2, S - 4, S - 4, 'none', 4, ` stroke="#4A3A28" stroke-width="3"`) : an(P, 'pop', n <= 8 ? traits(coupes(grille(X, yS, S, S, n, n)), n < 4 ? 1.8 : 1.3) : n === 16 ? seize() : box(X, yS, S, S, `url(#${P}m${n})`)), ` data-coupe="${n}"`); });
  // the same place, in one large piece: something is added at every level
  const L = 344; const xP = c.RX(690, 470) + 18; const cote = (i, j, k, v) => { const x = xP + i * L; const y = yS + 4 + j * L; return KNOB.map(([a, b]) => (k ? [x + b * v * L, y + a * L] : [x + a * L, y + b * v * L]).map(Math.round)); };
  const d = (() => { const a = cote(0, 0, 0, 1); const b = cote(1, 0, 1, 1); const e = cote(0, 1, 0, 1).reverse(); const f = cote(0, 0, 1, 1).reverse(); return `M${a[0][0]} ${a[0][1]}${suite(a)}${suite(b)}${suite(e)}${suite(f)}z`; })();
  s += board(c, 690, y0, 470, 112) + mid(c, 925, y0 + 46, t.pres, 450) + mid(c, 925, y0 + 94, t.dessin, 450, { fill: SOFT, weight: 600 });
  s += shape(d, '#33494A', ' transform="translate(10 14)" opacity=".5"') + shape(d, EDGE, ' transform="translate(2 6)"') + `<clipPath id="${P}G"><path d="${d}"/></clipPath>`;
  const couche = { 10: box(-20, -20, 480, 480, SAND) + shape('M-20 250Q120 190 240 260T460 240V480H-20Z', SAND2), 11: line('M-20 330Q110 300 180 220T440 70', CARD, 15) + line('M-20 330Q110 300 180 220T440 70', ROCK3, 4), 12: shape('M-20-20H190L176 40L120 66L132 120L60 150L-20 138Z', ROCK3, ' transform="translate(5 9)"') + shape('M-20-20H190L176 40L120 66L132 120L60 150L-20 138Z', ROCK2) + line('M176 40L150 10M120 66L96 24M132 120L88 92M60 150L44 100', ROCK3, 2.6), 13: oval(296, 270, 84, 40, LEAF, ' opacity=".5"') + [[250, 262, 1.3], [300, 244, 1.4], [344, 268, 1.3], [280, 300, 1.4]].map((a) => PALM(...a)).join(''), 14: line('M180 220Q220 250 236 300T300 460M180 220Q150 180 160 130', ROCK3, 3.4, ' stroke-dasharray="11 9"') + DUNE(70, 250, 1.3) + DUNE(140, 380, 1.3), 15: put(222, 320, WELL(1.35)) + line('M20 190q50-16 90 4t80-10M30 214q50-16 86 4M236 150q40-26 90-14t80-16M256 176q36-22 76-12t84-18', SAND3, 2.6), 16: put(330, 170, MAISON, 1.05) + line('M330 192Q300 214 222 300', ROCK3, 3, ' stroke-dasharray="4 7"') + 'M90 300l6-7l8 4l1 7zM120 326l6-7l8 4l1 7zM58 330l6-7l8 4l1 7zM360 340l6-7l8 4l1 7zM390 316l6-7l8 4l1 7zM270 190l6-7l8 4l1 7z'.replace(/^(.*)$/, (q) => shape(q, ROCK3)) };
  s += `<g clip-path="url(#${P}G)">${put(xP, yS + 4, VS.map((z) => (z === 10 ? couche[z] : on(VS.filter((v) => v >= z), an(P, 'pop', couche[z]), ` data-detail="${z}"`))).join('') + box(-20, -20, 480, 480, `url(#${P}T)`))}</g>${line(d, CARD, 1.6, ' opacity=".7"')}`;
  s += board(c, 690, yS + 470, 470, 150); VS.forEach((v) => { s += on(v, an(P, 'pop', unite2(c, 925, yS + 570, t.niv, v, 72)), ` data-niveau="${v}"`); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => niveauOf(v).n, (v) => niveauOf(v).total, (v) => metres(t.l, v), (v) => poids(t.l, v)], [INK, INK, SLATE, BRICK], (z, i) => (i === 3 ? [z, t.mo] : z), 58);
  return s + legend(c, yL, [], t.foot) + close(css, P);
}
// a word, then a number, in the reading direction
function unite2(c, x, y, w, n, size) { const a = room(w) * size * (c.rtl ? 0.47 : 0.53); const b = String(n).length * size * 0.56; const x0 = x - (a + b + size * 0.45) / 2; return mid(c, x0 + a / 2, y, w, a + 14, { size, weight: 700, fill: SOFT }) + num(c, x0 + a + size * 0.45 + b / 2, y, n, { size }); }

// ── 2. four shapes, 150 pieces ────────────────────────────────────────────
export function formes(t, rtl, k0 = FORMES_DEF) {
  const c = ctx(rtl); const P = 'pz2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const yP = y0 + 92; const X = 60; const g = grille(X, yP, 1080, 720, NX, NY); const yX = yP + 720 + 36; const yL = yX + 212 + 28; const H = yL + LEG(2, 0) + 46; const f = ([x, y]) => [X + x * (1080 / (NX * CASE)), yP + y * (720 / (NY * CASE))];
  let s = sheet(P, H, t) + title(c, t) + board(c, 40, y0, 1120, 66); FORMES.forEach((k) => { s += on(k, mid(c, 600, y0 + 46, t.nom[k], 1080, { size: 36 })); });
  s += image(P, X, yP, 1080, 720) + traits(coupes(g));
  const tout = cases(g); const gros = grille(X, yP, 1080, 720, 3, 2);
  FORMES.forEach((k) => { const S = PIECES[k]; const vide = new Set(tout.filter((q) => !S.has(q))); const u = contour(g, vide);
    s += on(k, (k === 'complet' ? `<clipPath id="${P}c"><path d="${u}"/></clipPath>${shape(u, GREY)}<g clip-path="url(#${P}c)">${line(coupes(gros), '#5E574A', 3) + line(coupes(gros), CARD, 2, ' transform="translate(2.4 2.6)" opacity=".7"') + line('M120 420l60-24M320 940l70 12M820 1010l64-26M930 420l56 20M560 420l60-16M660 900l50 20', GREY2, 5)}</g>${line(u, EDGE, 4, ' transform="translate(1.6 2.4)"')}` : trou(`${P}h${FORMES.indexOf(k)}`, u)), ` data-forme="${k}:${S.size}:${vide.size}"`); });
  // exits, route, detour
  s += on('complet', SORTIES.map((L) => { const d = chemin(L, f, 3); return line(d, INK, 9) + line(d, CARD, 4.6); }).join('') + SORTIES.map((L) => { const [a, b] = [f(L[L.length - 6]), f(L[L.length - 1])]; const h = Math.hypot(b[0] - a[0], b[1] - a[1]); const [ux, uy] = [(b[0] - a[0]) / h, (b[1] - a[1]) / h]; const p = [b[0] - ux * 8, b[1] - uy * 8]; return shape(`M${r1(p[0])} ${r1(p[1])}L${r1(p[0] - ux * 30 - uy * 17)} ${r1(p[1] - uy * 30 + ux * 17)}L${r1(p[0] - ux * 30 + uy * 17)} ${r1(p[1] - uy * 30 - ux * 17)}Z`, CARD, ` stroke="${INK}" stroke-width="4"`); }).join(''), ' data-sorties="2"');
  s += perles(chemin(DETOUR, f, 2)) + an(P, 'taut', fil(chemin(ROUTE, f, 3), 6)) + put(...f(FERME), BARRE, 0.9) + put(...f(HOTEL), MAISON, 1.25) + put(...f(ROUTE[ROUTE.length - 1]), EPINGLE(11));
  s += tiles(c, P, on, yX, t.box, FORMES, [(k) => formeOf(k).route, (k) => formeOf(k).detour, (k) => formeOf(k).pieces], [BRICK, SLATE, INK], (v, i) => (i === 2 ? v : `${km(t.l, v)}${t.sur}${i ? DETOUR_KM : ROUTE_KM}`), 64);
  const mini = (fill, extra) => shape(petite, EDGE, ' transform="translate(2 4)"') + shape(petite, fill) + extra;
  return s + legend(c, yL, [[mini(SAND, line('M-14 6q8-10 16-2t14-6', ROCK3, 3)), 26, t.key[0]], [shape(petite, FELT) + line(petite, INK, 3, ' stroke-dasharray="6 5"'), 26, t.key[1]], [mini(GREY, line('M-8-4l12-4M-4 10l14-2', EDGE, 3)), 26, t.key[2]], [put(0, 4, MAISON, 0.9), 26, t.key[3]], [put(0, 0, BARRE, 0.8), 24, t.key[4]], [fil('M-28 4Q-8-10 6 0T28-4', 6), 32, t.key[5]], [perles('M-28 4Q-8-10 6 0T28-4'), 32, t.key[6]], [line('M-28 0H28', INK, 9) + line('M-28 0H28', CARD, 4.6), 32, t.key[7]]], '', 2) + close(css, P);
}
const petite = (() => { const q = (k, i, j, v) => { const L = 34; return KNOB.map(([a, b]) => (k ? [-17 + i * L + b * v * L, -17 + (j + a) * L] : [-17 + (i + a) * L, -17 + j * L + b * v * L]).map(r1)); }; const a = q(0, 0, 0, 1); const b = q(1, 1, 0, 1); const e = q(0, 0, 1, 1).reverse(); const f = q(1, 0, 0, 1).reverse(); return `M${a[0][0]} ${a[0][1]}${suite(a)}${suite(b)}${suite(e)}${suite(f)}z`; })();

// ── 3. thread and pins on a path of 12.0 km ───────────────────────────────
export function points(t, rtl, v0 = PT.def) {
  const c = ctx(rtl); const P = 'pz3'; const css = [base(P)]; const VS = span(PT.min, PT.max); const on = maker(P, css, 'data-v', v0); const y0 = 268; const hP = 640; const X = 60; const yZ = y0 + hP + 36; const hZ = 340; const yX = yZ + hZ + 28; const yL = yX + 212 + 28; const H = yL + LEG(1) + 46; const xs = SENTIER.map((p) => p[0]); const ys = SENTIER.map((p) => p[1]); const [a0, a1, b0, b1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; const k = Math.min(990 / (a1 - a0), (hP - 84) / (b1 - b0)); const f = ([x, y]) => [X + 540 + (x - (a0 + a1) / 2) * k, y0 + hP / 2 + (y - (b0 + b1) / 2) * k];
  let s = sheet(P, H, t) + title(c, t) + image(P, X, y0, 1080, hP) + traits(coupes(grille(X, y0, 1080, hP, 10, 6)));
  const vrai = chemin(SENTIER, f, 24); s += line(vrai, CARD, 13, ' opacity=".92"') + line(vrai, INK, 3.4, ' stroke-dasharray="2 9"');
  const ouvert = (L) => chemin(L, f); s += on([1, 2, 3, 4], fil(chemin(MESURE, f, 30), 3.4)); s += on(4, `<path d="${releve(60).map((p) => { const [x, y] = f(p); return `M${r1(x)} ${r1(y)}h0`; }).join('')}" fill="none" stroke="#5E1A10" stroke-width="9" stroke-linecap="round"/>`);
  [5, 6].forEach((v) => { const L = releve(PAS3[v - 1]); s += on(v, an(P, 'taut', fil(ouvert(L), 4.6)) + L.map((p) => put(...f(p), EPINGLE(v === 5 ? 8 : 11))).join(''), ` data-epingles="${v}:${L.length}"`); });
  // 200 m of the path, straightened on the page: metres to pixels
  const s0 = 5300; const s1 = 5500; const p0 = SENTIER[s0]; const p1 = SENTIER[s1]; const h = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); const [ux, uy] = [(p1[0] - p0[0]) / h, (p1[1] - p0[1]) / h]; const kz = 1040 / h; const zx = c.RX(60, 1080); const yc = yZ + 72 + (hZ - 92) / 2; const mil = SENTIER.slice(s0, s1).map((p) => (p[0] - p0[0]) * -uy + (p[1] - p0[1]) * ux); const m0 = (Math.min(...mil) + Math.max(...mil)) / 2; const kv = Math.min(kz, 118 / Math.max(...mil.map((q) => Math.abs(q - m0)))); const ke = Math.min(kz, kv); const z = (p) => { const x = p[0] - p0[0]; const y = p[1] - p0[1]; return [zx + 20 + (x * ux + y * uy) * kz, yc + (x * -uy + y * ux - m0) * ke]; };
  s += board(c, 40, yZ, 1120, hZ) + mid(c, 600, yZ + 48, t.pres, 1060, { fill: SOFT, weight: 600 }) + box(zx, yZ + 70, 1080, hZ - 90, SAND2, 4) + `<clipPath id="${P}Z"><rect x="${zx}" y="${yZ + 70}" width="1080" height="${hZ - 90}" rx="4"/></clipPath>`;
  const loupe = chemin(SENTIER.slice(s0 - 40, s1 + 41), z, 4); let q = line(loupe, CARD, 30) + line(loupe, INK, 4, ' stroke-dasharray="2 12"');
  VS.forEach((v) => { const pas = PAS3[v - 1]; const i0 = Math.max(0, Math.floor((s0 - 30) / pas) * pas); const L = span(i0, Math.min(MESURE.length - 1, Math.max(s1 + 30, i0 + 2 * pas)), pas).map((i) => MESURE[i]); const d = chemin(L, z); const r = [4, 6, 9, 11, 12, 12][v - 1]; const n = span(s0, s1).filter((i) => i % pas === 0).length;
    q += on(v, fil(d, v < 3 ? 3 : 4.6) + (v < 3 ? `<path d="${L.map((p) => { const [x, y] = z(p); return `M${r1(x)} ${r1(y)}h0`; }).join('')}" fill="none" stroke="#5E1A10" stroke-width="${2 * r}" stroke-linecap="round"/>` : L.map((p) => put(...z(p), an(P, 'pop', EPINGLE(r)))).join('')), ` data-loupe="${v}:${n}"`); });
  s += `<g clip-path="url(#${P}Z)">${q}</g>`;
  s += tiles(c, P, on, yX, t.box, VS, [(v) => pointsOf(v).n, (v) => pointsOf(v).km, (v) => pointsOf(v).ecart], [INK, SLATE, BRICK], (x, i) => (i === 0 ? x : [i === 1 ? dec(t.l, x) : moins(t.l, x), t.km]), t.l === 'ar' ? 62 : 72);
  return s + legend(c, yL, [[line('M-28 0H28', INK, 17) + line('M-28 0H28', CARD, 14) + line('M-26 0H28', INK, 3.4, ' stroke-dasharray="2 9"'), 34, t.key[0]], [fil('M-28 4L-8-6L10 5L28-3', 5), 32, t.key[1]], [EPINGLE(11), 14, t.key[2]]], t.foot) + close(css, P);
}

// ── 4. the band, the pawn, the bells ──────────────────────────────────────
export function alertes(t, rtl, k0 = REGLES_DEF) {
  const c = ctx(rtl); const P = 'pz4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const yP = y0 + 92; const hP = 690; const X = 60; const yB = yP + hP + 36; const yX = yB + 158 + 28; const yL = yX + 212 + 28; const H = yL + LEG(2) + 46; const E = 2.8; const ANCRE = [440, 104]; const F0 = SENTIER[FOURCHE]; const f = ([x, y]) => [X + ANCRE[0] + (x - F0[0]) * E, yP + ANCRE[1] + (y - F0[1]) * E];
  let s = sheet(P, H, t) + title(c, t) + board(c, 40, y0, 1120, 66); REGLES.forEach((k) => { s += on(k, mid(c, 600, y0 + 46, t.nom[k], 1080, { size: 36 })); });
  s += image(P, X, yP, 1080, hP, put(X - 560, yP - 420, encre(P), 1.55)); const g = grille(X, yP, 1080, hP, 5, 3); s += traits(coupes(g), 1.7);
  const bon = chemin(SENTIER.slice(FOURCHE - 420, FOURCHE + 520), f, 6); const faux = `M${f(F0).map(r1).join(' ')}L${f([F0[0] + CAP[0] * 420, F0[1] + CAP[1] * 420]).map(r1).join(' ')}`; let q = '';
  REGLES.forEach((k, i) => { const w = 2 * SEUIL[k] * E; q += on(k, `<mask id="${P}m${i}" maskUnits="userSpaceOnUse" x="${X}" y="${yP}" width="1080" height="${hP}">${line(bon, '#fff', w + 7) + line(bon, '#000', w)}</mask>${line(bon, CARD, w, ' opacity=".42" style="stroke-linecap:butt"')}<g mask="url(#${P}m${i})">${box(X, yP, 1080, hP, INK)}</g>`, ` data-bande="${k}:${SEUIL[k]}"`); });
  q += line(faux, ROCK3, 13) + line(faux, SAND2, 8, ' stroke-dasharray="16 12"') + line(bon, INK, 17) + line(bon, CARD, 13) + line(bon, INK, 3.4, ' stroke-dasharray="2 11"');
  const avant = MARCHE4.filter((e) => e.s >= FOURCHE - 170 && e.s < FOURCHE).map(({ p }) => { const [x, y] = f(p); return put(x, y, EPINGLE(6)); }).join(''); q += avant;
  REGLES.forEach((k) => { const m = regleOf(k).metres; const L = EGARE.filter((e) => e.m <= m); const [x, y] = f(L[L.length - 1].p); q += on(k, L.map((e, i) => { const [a, b] = f(e.p); return disc(a, b, e.r * E, 'none', ` stroke="${INK}" stroke-width="1.8" stroke-dasharray="4 4"`) + (i < L.length - 1 ? put(a, b, EPINGLE(k === 'trois' && i >= L.length - 3 ? 10 : 7)) : ''); }).join('') + an(P, 'walk', put(x, y, PION(1.35))) + put(x + 58, y - 62, disc(3, 5, 34, INK, ' opacity=".35"') + disc(0, 0, 34, CARD, ` stroke="${INK}" stroke-width="3"`) + `<g transform="translate(0 3) scale(1.15)">${CLOCHE(P)}</g>`), ` data-pion="${k}:${m}"`); });
  s += `<g clip-path="url(#${P}I)">${q}</g>`;
  s += board(c, 40, yB, 1120, 158) + mid(c, 600, yB + 48, t.rang, 1060, { fill: SOFT, weight: 600 });
  uniq(REGLES, (k) => regleOf(k).fausses).forEach((n) => { s += on(REGLES.filter((k) => regleOf(k).fausses === n), n ? span(0, n - 1).map((i) => put(600 + (i - (n - 1) / 2) * 60, yB + 108, CLOCHE(P), 1.25)).join('') : mid(c, 600, yB + 118, t.zero, 400, { size: 40, fill: OLIVE }), ` data-cloches="${n}"`); });
  s += tiles(c, P, on, yX, t.box, REGLES, [(k) => regleOf(k).fausses, (k) => regleOf(k).metres], [BRICK, INK], (v, i) => (i ? [String(v), t.m] : v), 76);
  return s + legend(c, yL, [[box(-30, -18, 60, 36, INK, 3) + box(-30, -14, 60, 28, '#F1DDB4', 1), 32, t.key[0]], [disc(0, 0, 18, 'none', ` stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"`) + EPINGLE(8), 20, t.key[1]], [put(0, 2, CLOCHE(P), 1.2), 20, t.key[2]], [line('M-28 0H28', ROCK3, 13) + line('M-28 0H28', SAND2, 8, ' stroke-dasharray="16 12"'), 34, t.key[3]]], t.foot, 2) + close(css, P);
}

// ── 5. the lid of the box ─────────────────────────────────────────────────
export function sac(t, rtl, st0 = SAC_DEF) {
  const c = ctx(rtl); const P = 'pz5'; const css = [base(P)]; const on = makerT(P, css, st0); const y0 = 268; const hB = 330; const yN = y0 + hB + 22; const yQ = yN + 160 + 22; const yX = yQ + 68 + 5 * 76 + 14; const yL = yX + 212 + 28; const H = yL + LEG(1) + 46; const g = grille(88, y0 + 62, 1024, 206, 5, 1);
  let s = sheet(P, H, t) + title(c, t);
  // the lid seen from above: four folded sides and a bottom in shadow
  s += box(50, y0 + 14, 1120, hB, '#33494A', 10, ' opacity=".5"') + box(40, y0, 1120, hB, GREY, 8) + box(40, y0, 1120, hB, 'none', 8, ` stroke="${EDGE}" stroke-width="3"`) + shape(`M40 ${y0}l30 30M1160 ${y0}l-30 30M40 ${y0 + hB}l30-30M1160 ${y0 + hB}l-30-30`, 'none', ` stroke="${EDGE}" stroke-width="3"`) + box(70, y0 + 30, 1060, hB - 60, '#9C9686', 3) + box(80, y0 + 42, 1050, hB - 72, GREY2, 2);
  const w = g.w; const dess = { carte: box(-60, -10, 340, 240, SAND) + put(-30, -190, `<use href="#${P}L"/>`, 0.62) + line('M-20 150Q60 160 104 96T250 40', CARD, 11) + line('M-20 150Q60 160 104 96T250 40', ROCK3, 3.6, ' stroke-dasharray="9 7"'),
    relief: box(-60, -10, 340, 240, SAND) + shape('M-40 206Q10 176 34 128Q56 78 96 84Q126 88 140 60Q160 24 196 52Q226 80 280 70V230H-40Z', SAND3) + shape('M0 216Q40 180 58 140Q72 106 100 112Q134 116 150 88Q166 58 188 78Q206 104 280 104V230H0Z', ROCK2) + shape('M46 216Q70 178 80 152Q92 134 108 140Q140 142 158 116Q172 98 184 112Q200 136 280 138V230H46Z', ROCK) + line('M-40 206Q10 176 34 128Q56 78 96 84Q126 88 140 60Q160 24 196 52Q226 80 280 70M0 216Q40 180 58 140Q72 106 100 112Q134 116 150 88Q166 58 188 78Q206 104 280 104M46 216Q70 178 80 152Q92 134 108 140Q140 142 158 116Q172 98 184 112Q200 136 280 138M-40 160Q-6 140 10 96Q34 44 90 50Q112 50 126 26Q150-4 200 14Q230 36 280 34M96 216Q112 184 134 172Q158 162 176 150Q210 170 280 170', CARD, 5) + line('M-40 206Q10 176 34 128Q56 78 96 84Q126 88 140 60Q160 24 196 52Q226 80 280 70M0 216Q40 180 58 140Q72 106 100 112Q134 116 150 88Q166 58 188 78Q206 104 280 104M46 216Q70 178 80 152Q92 134 108 140Q140 142 158 116Q172 98 184 112Q200 136 280 138M-40 160Q-6 140 10 96Q34 44 90 50Q112 50 126 26Q150-4 200 14Q230 36 280 34M96 216Q112 184 134 172Q158 162 176 150Q210 170 280 170', ROCK3, 2),
    eau: box(-60, -10, 340, 240, SAND) + oval(104, 120, 86, 52, LEAF, ' opacity=".45"') + PALM(58, 86, 1.7) + PALM(156, 92, 1.6) + put(106, 138, WELL(2.4)),
    itineraire: box(-60, -10, 340, 240, SAND2) + fil('M-10 168Q50 180 74 120T150 84T228 40', 6) + line('M74 120Q90 170 130 196', INK, 9) + line('M74 120Q90 170 130 196', CARD, 4.6) + shape('M124 176L146 204L112 202Z', CARD, ` stroke="${INK}" stroke-width="3.4"`) + put(74, 120, EPINGLE(10)) + put(150, 84, EPINGLE(10)) + put(28, 172, EPINGLE(10)),
    fiche: box(-60, -10, 340, 240, SKY) + box(48, 34, 118, 146, INK, 4, ' opacity=".3"') + box(42, 28, 118, 146, CARD, 4) + line('M58 88H144M58 108H132M58 128H144M58 148H118', SOFT, 4.6) + box(82, 18, 38, 20, ROCK3, 4) + shape('M62 52q-4 12 10 22q12 8 20 2l-5-9q-6 2-9-1q-4-3-3-9l8-4l-4-9q-12-2-17 8Z', THREAD) };
  SAC.forEach((k, i) => { const col = c.rtl ? 4 - i : i; const x = g.x + col * w; const d = piece(g, col, 0);
    s += on({ [k]: false }, shape(d, '#A7A191') + line(d, INK, 3.4, ' stroke-dasharray="10 9"'), ` data-absent="${k}"`);
    s += on({ [k]: true }, an(P, 'slide', shape(d, '#4B463B', ' transform="translate(7 10)" opacity=".45"') + shape(d, EDGE, ' transform="translate(1 5)"') + `<clipPath id="${P}k${i}"><path d="${d}"/></clipPath><g clip-path="url(#${P}k${i})">${put(x, g.y, dess[k]) + box(x - 70, g.y, 340, 210, `url(#${P}T)`)}</g>` + line(d, '#4A3A28', 2.4, ' opacity=".8"')), ` data-piece="${k}"`);
    const xc = 88 + (i + 0.5) * w; s += board(c, xc - 100, yN, 200, 150) + t.noms[i].map((q, j) => mid(c, xc, yN + 42 + j * 38, q, 196, { size: 32 })).join('') + taille(c, xc, yN + 130, dec(t.l, POIDS[k]), t.court, 190); });
  s += board(c, 40, yQ, 1120, 54) + mid(c, 600, yQ + 39, t.tq, 1080, { fill: SOFT, weight: 600 }); const OK = line('M-13 1L-3 12L16-13', OLIVE, 7); const NO = [-12, 0, 12].map((q) => disc(q, 0, 3.8, SOFT)).join('');
  DEMANDES.forEach((need, i) => { const x = 40 + Math.floor(i / 5) * 570; const y = yQ + 72 + (i % 5) * 76; s += board(c, x, y, 550, 60) + say(c, x + 74, y + 42, t.questions[i], 466) + on(Object.fromEntries(need.map((k) => [k, true])), at(c, x + 40, y + 30, an(P, 'pop', OK)), ` data-rep="${i}:1"`) + on(need.map((k) => ({ [k]: false })), at(c, x + 40, y + 30, NO), ` data-rep="${i}:0"`); });
  const w3 = 360; [[(st) => sacOf(st).n, OLIVE], [(st) => sacOf(st).ok, BRICK], [(st) => sacOf(st).mo, SLATE]].forEach(([get, col], i) => { const x = 40 + i * (w3 + 20); s += board(c, x, yX, w3, 212) + t.box[i].map((q, j) => mid(c, x + w3 / 2, yX + 48 + j * 42, q, w3 - 16, { fill: SOFT, weight: 600 })).join(''); uniq(ETATS5, get).forEach((v) => { s += on(ETATS5.filter((st) => get(st) === v), an(P, 'pop', unite(c, x + w3 / 2, yX + 182, i === 2 ? [v ? dec(t.l, v) : '0', t.mo] : `${v}${t.sur}${i ? DEMANDES.length : SAC.length}`, i === 2 && c.rtl ? 60 : 72, col, w3 - 16)), ` data-b${i}="${v}"`); }); });
  return s + legend(c, yL, [[OK, 18, t.key[0]], [NO, 18, t.key[1]]], t.foot) + close(css, P);
}
function taille(c, x, y, n, u, w) { const a = n.length * 32 * 0.56; const b = room(u) * 32 * (c.rtl ? 0.5 : 0.55); over(`${n} ${u}`, w, 32 * 0.55); const x0 = x - (a + b + 14) / 2; return num(c, x0 + a / 2, y, n, { size: 32, fill: SLATE }) + mid(c, x0 + a + 14 + b / 2, y, u, b + 12, { size: 32, fill: SLATE }); }

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const niveauxControls = range('niveaux', ZO);
export const formesControls = choice('formes', FORMES, FORMES_DEF);
export const pointsControls = range('points', PT);
export const alertesControls = choice('alertes', REGLES, REGLES_DEF);
export const sacControls = (locale) => { const q = of(locale, 'sac'); return { type: 'toggles', label: q.label, options: SAC.map((value) => ({ value, label: q.options[value], on: !!SAC_DEF[value] })), readout: q.say }; };
