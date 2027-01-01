// Bespoke animated figures for the 2027 post "Application de mesure" (the path of a measurement, from the window to the workshop).
// One world: nested wooden dolls on a workshop shelf. Turned linden dolls of every size with a plain lacquer cap, a painted belt and leaves, dots or waves
// (no face), shelves with niches cut to size, pots of lacquer, a wooden ruler, wood shavings, string labels, a pencil, all on a deep teal workshop wall.
// A niche is a window, a doll is a blind. Made the right way = a doll standing in its niche; made sideways = a doll lying across it and sticking out; a square
// window = a round squat doll; a blind that jams = a doll stopped halfway with a shaving at its side; a number typed again = a closed doll, a label and a pencil;
// a number that travels = an open doll with a small one inside. States differ by their drawing, never by colour alone.
//  coverArt(): the cover; an upright niche, a doll lying across it, and its neighbours that fit.
//  notes():    reader-driven choice (data-choice): four ways to write a window, 34 niches.
//  erreur():   reader-driven range (data-v, -4 to 4): a doll and its true outline, a tiled floor, boxes.
//  outils():   reader-driven choice (data-choice): five lengths beside a 4.9 m ruler drawn at the same scale.
//  points():   reader-driven range (data-v, 1 to 5): a wavy niche with pencil marks, 34 niches.
//  frappe():   reader-driven toggles (data-t-*): five dolls, closed or open.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a plain board,
// a label or a painted plank, never on a doll, a niche, a string or a wood grain line. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, N1, LAPSUS, FENETRES, NOTES, NOTE_DEF, couche, question, note, ER, erreur as erreurOf, dec, signe, POSITION, TAILLES, OBJETS, OBJ_DEF,
  JEU, PO, MODELE, LARGEURS, commande, coince, points as pointsOf, PASSAGES, PAS_DEF, NOMBRES, ETATS5, passages, attendu,
} from './poupees-gigognes-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2E1A12'; const SOFT = '#574234'; const RUST = '#9C2A16'; const DEEP = '#124A4E';
const OFF = '#FBF4E4'; const PAPER = '#F6E6C4'; const LIN = '#EBD2A4'; const LIN2 = '#DDBB82'; const LIN3 = '#C0904F'; const WOOD = '#7A5126'; const WOOD2 = '#9A6A35'; const CREUX = '#6B4524'; const CREUX2 = '#54341A';
const MUR = '#1E5257'; const MUR2 = '#194649'; const OMBRE = '#0F3033'; const TOM = '#C73E2A'; const TEAL = '#1F7379'; const MUS = '#E0A12E'; const PLUM = '#7C3562'; const PLUM2 = '#5A2346';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = OFF, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = OFF, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-berce{animation:${P}-berce 2.6s ease-in-out infinite alternate}@keyframes ${P}-berce{0%{transform:rotate(-3deg)}100%{transform:rotate(3deg)}}.${P}-tourne{animation:${P}-tourne 3.4s ease-in-out infinite alternate}@keyframes ${P}-tourne{0%{transform:rotate(-4deg)}100%{transform:rotate(5deg)}}.${P}-copeau{animation:${P}-copeau 2.2s ease-in-out infinite alternate}@keyframes ${P}-copeau{0%{transform:rotate(-7deg)}100%{transform:rotate(9deg)}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-pose{0%{opacity:.2;transform:translate(0,-22px)}100%{opacity:1;transform:none}}@keyframes ${P}-verse{0%{opacity:.2;transform:rotate(-22deg)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-berce,svg .${P}-tourne,svg .${P}-copeau,svg .${P}-pop,svg .${P}-pose,svg .${P}-verse{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', pose: '.4s', verse: '.4s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a doll drops into place, a doll tips over, a number settles
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── turned dolls: 100 units high, standing on 0 0 ─────────────────────────
const CORPS = 'M-19 0C-33-5-34-42-21-55C-17-59-17-62-18-66C-22-88-11-100 0-100C11-100 22-88 18-66C17-62 17-59 21-55C34-42 33-5 19 0Z';
const TETE = 'M-17.400-61Q-17.400-63.500-18-66C-22-88-11-100 0-100C11-100 22-88 18-66Q17.400-63.500 17.400-61Q0-54-17.400-61Z';
const CEINT = 'M-30.400-36Q0-29 30.400-36L30.600-26Q0-19-30.600-26Z';
const feuille = (x, y, r, col, k = 1) => put(x, y, shape('M0 0Q6-8 0-16Q-6-8 0 0Z', col), k, r);
const MOTIF = {
  feuilles: (q) => line('M0-37V-52', q, 1.6) + feuille(0, -38, -52, q, 0.8) + feuille(0, -38, 52, q, 0.8) + feuille(0, -44, 0, q, 0.7) + [-16, 0, 16].map((x) => feuille(x, -6, 0, q, 0.72)).join(''),
  points: (q) => [[-14, -45], [0, -42], [14, -45], [-18, -13], [-6, -9], [6, -9], [18, -13]].map(([x, y]) => disc(x, y, 2.9, q)).join(''),
  vagues: (q) => line('M-19-44Q-14.500-50-10-44T0-44T10-44T19-44', q, 2.4) + line('M-25-15Q-19-21-12.500-15T0-15T12.500-15T25-15M-21-7Q-15.700-12-10.500-7T0-7T10.500-7T21-7', q, 2.4),
};
const LAQUE = [[TOM, MUS, 'feuilles', OFF], [TEAL, TOM, 'points', OFF], [MUS, PLUM, 'vagues', PLUM2], [PLUM, TEAL, 'feuilles', MUS]];
const LUISANT = line('M-25-40C-28-28-27-15-23-8M-13-86Q-15-79-13.500-72', OFF, 2.6, ' opacity=".55"');
const contour = (d, w = 2) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
const poupee = (i, w = 2) => { const [a, b, m, q] = LAQUE[i % 4]; return shape(CORPS, a) + shape(TETE, b) + shape(CEINT, b) + line('M-29.400-35.800Q0-29 29.400-35.800M-29.600-25.800Q0-19 29.600-25.800', INK, 1) + [-20, -10, 0, 10, 20].map((x) => disc(x, -27 - Math.abs(x) * 0.13, 1.7, OFF)).join('') + line('M-16.800-73.500Q0-67 16.800-73.500', OFF, 2.400) + line('M-12-89Q0-83.500 12-89', OFF, 1.800) + MOTIF[m](q) + LUISANT + contour(CORPS, w); };
// a squat round doll, 80 high and 84 wide; a low wide one, 40 high and 104 wide
const RONDE = 'M-26 0C-48-6-48-44-31-54C-25-58-24-60-24-62C-26-76-14-82 0-82C14-82 26-76 24-62C24-60 25-58 31-54C48-44 48-6 26 0Z';
const ronde = (i) => { const [a, b, , q] = LAQUE[i % 4]; return shape(RONDE, a) + shape('M-24-60C-26-76-14-82 0-82C14-82 26-76 24-60Q0-53-24-60Z', b) + shape('M-42-34Q0-25 42-34L42.500-22Q0-13-42.500-22Z', b) + [-28, -14, 0, 14, 28].map((x) => disc(x, -23.500 - Math.abs(x) * 0.13, 2.300, OFF)).join('') + [[-20, -43], [0, -39], [20, -43], [-18, -8], [0, -6], [18, -8]].map(([x, y]) => disc(x, y, 3, q)).join('') + contour(RONDE); };
const BASSE = 'M-38 0C-56-4-56-26-36-30C-27-32-24-33-20-35C-14-43 14-43 20-35C24-33 27-32 36-30C56-26 56-4 38 0Z';
const basse = (i) => { const [a, b, , q] = LAQUE[i % 4]; return shape(BASSE, a) + shape('M-21-34C-14-43 14-43 21-34Q0-29-21-34Z', b) + shape('M-50-20Q0-13 50-20L50.500-12Q0-5-50.500-12Z', b) + [-30, -15, 0, 15, 30].map((x) => disc(x, -12.500 - Math.abs(x) * 0.05, 2, OFF)).join('') + [-28, 28].map((x) => disc(x, -24, 2.600, q)).join('') + contour(BASSE); };
// the two halves of a doll, cut at the belt
const moitie = (i) => { const [a, b] = LAQUE[i % 4]; return [`<ellipse cx="0" cy="-34" rx="30.600" ry="6.500" fill="${CREUX2}" stroke="${INK}" stroke-width="1.6"/>`, shape('M-30.600-34Q0-21 30.600-34C33.500-22 33-5 19 0H-19C-33-5-33.500-22-30.600-34Z', a) + shape('M-30.600-34Q0-21 30.600-34L31.600-25Q0-12-31.600-25Z', b) + [-15, 0, 15].map((x) => disc(x, -8, 2.900, OFF)).join('') + contour('M-30.600-34Q0-21 30.600-34C33.500-22 33-5 19 0H-19C-33-5-33.500-22-30.600-34Z')]; };
const COUV = 'M-30.400 0C-31-12-27.500-19-21-25C-17-29-17-32-18-36C-22-58-11-70 0-70C11-70 22-58 18-36C17-32 17-29 21-25C27.500-19 31-12 30.400 0Q0 9-30.400 0Z';
const couvercle = (i) => { const [a, b, m, q] = LAQUE[i % 4]; return shape(COUV, a) + shape('M-17.400-31Q-17.400-33.500-18-36C-22-58-11-70 0-70C11-70 22-58 18-36Q17.400-33.500 17.400-31Q0-24-17.400-31Z', b) + (m === 'points' ? [-12, 0, 12].map((x) => disc(x, -12, 2.900, q)).join('') : feuille(0, -6, -45, q, 0.8) + feuille(0, -6, 45, q, 0.8) + feuille(0, -8, 0, q, 0.8)) + contour(COUV); };

// ── the workshop: labels, pencil, shavings, pots, ruler, niches, boards ────
const ETIQ = line('M0-20Q-6-32-16-34', INK, 1.800) + shape('M-9-13L0-21L9-13V17H-9Z', OFF, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + disc(0, -12, 2.400, INK);
const CRAYON = put(0, 0, shape('M0 0L-5-12H5Z', LIN, ` stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"`) + shape('M0 0L-2-4.800H2Z', INK) + box(-5, -62, 10, 50, MUS, 0, ` stroke="${INK}" stroke-width="1.6"`) + line('M-1.600-60V-14', LIN3, 1.400) + box(-5, -70, 10, 9, TOM, 2, ` stroke="${INK}" stroke-width="1.6"`));
const COPEAU = line('M0 0Q-12-3-11-13Q-9-22 1-20Q9-17 6-9Q2-4-3-8', WOOD, 5.400) + line('M0 0Q-12-3-11-13Q-9-22 1-20Q9-17 6-9Q2-4-3-8', LIN, 3);
const pot = (col) => shape('M-20-30H20L17 0H-17Z', OFF, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + `<ellipse cx="0" cy="-30" rx="20" ry="5.500" fill="${col}" stroke="${INK}" stroke-width="2"/>` + shape('M-16-29Q-14-10-11-14T-6-27Z', col);
const PINCEAU = line('M0 0L0-44', WOOD2, 5) + box(-4, -56, 8, 13, '#B9B2A2', 1) + shape('M-4-56Q-5-66 0-74Q5-66 4-56Z', INK);
const regle = (w, h, pas) => box(0, 0, w, h, LIN, 2, ` stroke="${INK}" stroke-width="2"`) + (pas > 3 ? line(span(1, Math.floor(w / pas)).filter((i) => i * pas < w - 3).map((i) => `M${r1(i * pas)} 0v${i % 5 ? h * 0.32 : h * 0.55}`).join(''), INK, 1.800) : '');
const use = (id, x, y, k = 1, rot = 0) => (k === 1 && !rot ? `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>` : `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}"/>`);
const niche = (x, y, w, h) => box(x - 4, y - 4, w + 8, h + 8, LIN3, 3) + box(x, y, w, h, CREUX, 1) + box(x, y, w, 6, CREUX2);

const board = (c, x, y, w, h, fill = PAPER, vis = true) => { const X = c.RX(x, w); return box(X + 4, y + 7, w, h, OMBRE, 6, ' opacity=".55"') + box(X, y, w, h, fill, 6, ` stroke="${LIN3}" stroke-width="3"`) + (vis ? [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].map(([a, b]) => disc(X + a, y + b, 4.500, WOOD2)).join('') : ''); };
const laque = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 3, y + 6, w, h, OMBRE, 10, ' opacity=".55"') + box(X, y, w, h, PLUM2, 10) + box(X + 7, y + 5, w - 14, 3, '#A4648B', 2); };
const petit = (c, x, y, w, h, fill = OFF) => { const X = c.RX(x, w); return box(X, y, w, h, fill, 5, ` stroke="${LIN3}" stroke-width="2"`); };
// a linden shelf unit: a pale back board and a thick edge at the foot
const meuble = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, h, OMBRE, 6, ' opacity=".55"') + box(X, y, w, h, LIN, 6, ` stroke="${WOOD}" stroke-width="4"`) + box(X - 8, y + h - 8, w + 16, 16, LIN3, 3, ` stroke="${WOOD}" stroke-width="2.4"`); };

const Y0 = 112; const HT = 196; const YC = Y0 + HT + 26;
// every figure: the wall, and at the top a shelf with a family of dolls, pots of lacquer, a ruler and a few shavings
const etagere = (P, c) => { const X = c.X; const S = [[1120, 0, 0.64], [1072, 1, 0.53], [1032, 2, 0.43], [999, 3, 0.35], [973, 0, 0.28]]; return box(28, 80, 1144, 14, LIN2, 3, ` stroke="${WOOD}" stroke-width="2.4"`) + box(28, 94, 1144, 5, OMBRE, 0, ' opacity=".5"') + S.map(([x, i, k], j) => put(X(x), 80, j === 1 ? `<g class="${P}-berce">${poupee(i)}</g>` : poupee(i), k)).join('') + put(X(90), 80, pot(TOM)) + put(X(142), 80, pot(TEAL)) + put(X(194), 80, pot(MUS)) + put(X(142), 50, PINCEAU, 0.6, c.rtl ? -14 : 14) + put(c.RX(300, 330), 62, regle(330, 17, 15)) + put(X(700), 78, `<g class="${P}-copeau">${COPEAU}</g>`, 1.100) + put(X(742), 78, COPEAU, 0.800, 20) + put(X(880), 78, CRAYON, 0.900, c.rtl ? 84 : -84); };
const mur = (H) => box(0, 0, 1200, H, MUR) + line(span(1, 7).map((i) => `M${i * 150} 0V${H}`).join(''), MUR2, 5);
const sheet = (P, c, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${defs}</defs>${mur(H)}${etagere(P, c)}`;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return board(c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 72, t.title, 1020, { size: 54, weight: 800, on: PAPER }) + mid(c, 600, Y0 + 122, a, 1080, { fill: SOFT, weight: 600, on: PAPER }) + mid(c, 600, Y0 + 168, b, 700, { fill: RUST, on: PAPER }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend, one or two rows of [drawing centred on 0 0, half-width, word], then one sentence
const legH = (rows) => 62 + rows * 96;
const legend = (c, y, rows, foot) => { let s = board(c, 40, y, 1120, legH(rows.length), PAPER, false); rows.forEach((L, r) => { const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(90, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && (gap < 30 || all > 1060)) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 58 + r * 96, d) + say(c, x + 2 * h + 18, y + 70 + r * 96, w, 560, { fill: SOFT, weight: 600, on: PAPER }); x += W[i] + gap; }); }); return s + mid(c, 600, y + legH(rows.length) - 18, foot, 1090, { fill: SOFT, weight: 600, on: PAPER }); };
// results: string labels hanging from a peg rail
const HR = 240;
const tringle = (y) => box(40, y, 1120, 14, LIN2, 4, ` stroke="${WOOD}" stroke-width="2"`);
const fiche = (c, x, y, w, L) => { const X = c.RX(x, w); const Y = y + 34; const h = HR - 34; const k = 34; const d = `M${r1(X + k)} ${Y}H${r1(X + w - k)}L${r1(X + w)} ${Y + k}V${Y + h}H${r1(X)}V${Y + k}Z`; return disc(X + w / 2, y + 7, 6, WOOD) + shape(d, OMBRE, ' transform="translate(3 6)" opacity=".5"') + shape(d, OFF, ` stroke="${LIN3}" stroke-width="3" stroke-linejoin="round"`) + line(`M${r1(X + w / 2)} ${y + 9}L${r1(X + w / 2 - 7)} ${Y + 15}M${r1(X + w / 2)} ${y + 9}L${r1(X + w / 2 + 7)} ${Y + 15}`, WOOD, 2.400) + disc(X + w / 2, Y + 17, 7, PAPER, ` stroke="${WOOD2}" stroke-width="2.6"`) + L.map((q, j) => mid(c, x + w / 2, y + 98 + j * 38, q, w - 20, { fill: SOFT, weight: 600, size: w < 300 ? 33 : 34 })).join(''); };
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = () => 74) => { const n = gets.length; const gap = n === 4 ? 16 : 20; const w = (1120 - gap * (n - 1)) / n; return tringle(y) + gets.map((g, i) => { const x = 40 + i * (w + gap); return fiche(c, x, y, w, labels[i]) + uniq(keys, g).map((v) => { const q = show(v, i); const z = { size: size(i, v), fill: cols[i] }; return on(keys.filter((k) => g(k) === v), an(P, 'pop', c.rtl && /[\u0600-\u06ff]/.test(q) ? mid(c, x + w / 2, y + 212, q, w - 24, { weight: 800, ...z }) : num(c, x + w / 2, y + 212, q, z)), ` data-b${i}="${String(v).replace('<', 'lt')}"`); }).join(''); }).join(''); };
const nomPlanche = (c, on, keys, nom, y, size = 38) => laque(c, 40, y, 1120, 78) + keys.map((k) => on(k, mid(c, 600, y + 53, typeof nom === 'function' ? nom(k) : nom[k], 1060, { size, on: PLUM2, fill: OFF }))).join('');
// a doll lying on its side, its middle on 0 0
const penchee = (c, inner, h, rot = 76) => put(0, 0, put(0, h / 2, inner), 1, c.rtl ? -rot : rot);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pg0'; const H = 670; const X = c.X;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}${mur(H)}`;
  // the shelf unit on the far side: one upright niche with a doll across it, two niches where the doll fits
  s += meuble(c, 690, 44, 486, 582);
  s += niche(c.RX(820, 216), 84, 216, 306) + box(c.RX(700, 466), 404, 466, 16, LIN3, 3, ` stroke="${WOOD}" stroke-width="2"`);
  s += put(X(928), 246, `<g class="${P}-berce">${penchee(c, put(0, 0, poupee(0, 1.6), 3.050), 305, 80)}</g>`);
  s += [[716, 0.94, 1], [1060, 0.94, 3]].map(([x, k, i]) => niche(c.RX(x, 84), 458, 84, 128) + put(X(x + 42), 586, poupee(i), k * 1.240)).join('') + niche(c.RX(864, 132), 454, 132, 132) + put(X(930), 586, ronde(2), 1.420);
  s += put(X(822), 612, `<g class="${P}-copeau">${COPEAU}</g>`, 1.300) + put(X(1036), 612, COPEAU, 1, 30);
  s += board(c, 40, 44, 616, 582) + say(c, 84, 126, t.eyebrow, 480, { size: 32, fill: SOFT, on: PAPER }); const step = rtl ? 126 : 104;
  t.title.forEach((l, i) => { s += say(c, 80, 262 + i * step, l, 560, { size: t.titleSize, weight: 800, on: PAPER }); });
  s += say(c, 84, 476, t.subtitle[0], 545, { size: 38, on: PAPER }) + say(c, 84, 530, t.subtitle[1], 545, { size: 38, fill: RUST, on: PAPER }) + say(c, 84, 592, 'symloop.com', 300, { size: 26, fill: SOFT, on: PAPER });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four ways to write a window, thirty-four niches ────────────────────
const question1 = (t) => shape('M-17-6L0-21L17-6V21H-17Z', OFF, ` stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) + t;
export function notes(t, rtl, k0 = NOTE_DEF) {
  const c = ctx(rtl); const P = 'pg1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const qm = rtl ? '؟' : '?';
  const yF = YC + 104; const hF = 348; const yA = yF + hF + 28; const rh = 214; const hB = 84 + 2 * rh + 14; const yB = yA + hB + 30; const yX = yB + hB + 34; const yL = yX + HR + 30; const H = yL + legH(2) + 44;
  const defs = [0, 1, 2, 3].map((i) => `<g id="${P}d${i}">${poupee(i)}</g>`).join('') + [0, 1, 2, 3].map((i) => `<g id="${P}r${i}">${ronde(i)}</g>`).join('') + `<g id="${P}b">${basse(1)}</g>`;
  let s = sheet(P, c, H, t, defs) + title(P, c, t) + nomPlanche(c, on, NOTES, t.nom, YC);
  // window 12: the niche, the blind that arrives, and what the sheet says
  s += meuble(c, 40, yF, 1120, hF); const nx = 210; const ny = yF + 48; s += niche(c.RX(nx - 77, 154), ny, 154, 224);
  const faux = NOTES.filter((k) => couche(k, FENETRES[LAPSUS - 1])); const bon = NOTES.filter((k) => !faux.includes(k));
  s += on(faux, put(X(nx), ny + 120, an(P, 'verse', penchee(c, use(`${P}d0`, 0, 0, 2.150), 215)))) + on(bon, put(X(nx), ny + 224, an(P, 'pose', use(`${P}d0`, 0, 0, 2.150))));
  s += on(['cases', 'photo'], line(`M${X(nx - 77)} ${ny - 20}H${X(nx + 77)}M${X(nx - 77)} ${ny - 29}v18M${X(nx + 77)} ${ny - 29}v18`, INK, 4) + line(`M${X(nx + 128)} ${ny}V${ny + 224}M${X(nx + 128) - 9} ${ny}h18M${X(nx + 128) - 9} ${ny + 224}h18`, INK, 4));
  s += mid(c, nx, yF + hF - 26, t.fen, 260, { on: LIN, size: 36 }) + petit(c, 372, yF + 20, 766, hF - 46) + mid(c, 755, yF + 66, rtl ? `${t.fen} ${t.sur}` : `${t.fen}, ${t.sur}`, 700, { fill: SOFT, weight: 600 });
  const pied = (k) => mid(c, 755, yF + 296, t.dit[k], 730, { fill: k === 'photo' ? DEEP : RUST, size: 36 });
  s += on('deux', num(c, 755, yF + 196, '1400 × 1200', { size: 92 }) + pied('deux'));
  s += on('phrase', [[394, t.p1, null], [764, t.p2, 1]].map(([x, p, z]) => petit(c, x, yF + 90, 352, 152, PAPER) + mid(c, x + 176, yF + 134, p, 320, { on: PAPER, fill: SOFT, weight: 600 }) + (z ? num(c, x + 176, yF + 206, '1400 × 1200', { on: PAPER, size: 52 }) : mid(c, x + 176, yF + 202, t.ordre, 326, { on: PAPER, size: 35 }))).join('') + pied('phrase'));
  const cases = (a, b) => [[394, t.larg, a], [764, t.haut, b]].map(([x, p, z]) => petit(c, x, yF + 90, 352, 152, PAPER) + mid(c, x + 176, yF + 134, p, 320, { on: PAPER, fill: SOFT }) + num(c, x + 176, yF + 214, z, { on: PAPER, size: 72 })).join('');
  s += on('cases', cases('1400', '1200') + pied('cases')) + on('photo', cases('1200', '1400') + pied('photo'));
  // the shelf of each person
  const rangee = (L, y0, x0) => L.map((f, j) => { const x = x0 + (j % 10) * 110 + 55; const y = y0 + Math.floor(j / 10) * rh + 52; const cx = X(x); const carre = f.forme === 'carre'; const bas = f.forme === 'bas'; const w = carre ? 74 : bas ? 98 : 60; const h = carre ? 74 : bas ? 42 : 98; const i = f.i % 4;
    let g = niche(cx - w / 2, y + 98 - h, w, h) + num(c, x, y + 136, f.i, { on: LIN, size: 32, weight: 700 }); const C = NOTES.filter((k) => couche(k, f)); const D = NOTES.filter((k) => !couche(k, f)); const Q = NOTES.filter((k) => question(k, f));
    if (carre) g += on(NOTES, use(`${P}r${i}`, cx, y + 98, 0.860), ` data-f="${f.i}:carre"`);
    else if (bas) g += on(D, use(`${P}b`, cx, y + 98, 0.880), ` data-f="${f.i}:droit"`);
    else g += on(C, put(cx, y + 50, an(P, 'verse', penchee(c, use(`${P}d${i}`, 0, 0, 0.900), 90))), ` data-f="${f.i}:couche"`) + on(D, an(P, 'pose', use(`${P}d${i}`, cx, y + 98, 0.900)), ` data-f="${f.i}:droit"`);
    return g + on(Q, an(P, 'pop', put(cx, y - 30 + (bas ? 56 : 0), question1(''), 1) + num(c, x, y - 18 + (bas ? 56 : 0), qm, { size: 32, fill: RUST })), ` data-q="${f.i}"`); }).join('');
  const A = FENETRES.filter((f) => f.qui === 'seconde'); const B = FENETRES.filter((f) => f.qui === 'premiere');
  s += meuble(c, 40, yA, 1120, hB) + mid(c, 600, yA + 52, t.seconde, 1040, { on: LIN, size: 38 }) + rangee(A, yA + 70, 50) + petit(c, 560, yA + 70 + rh + 50, 560, 104) + t.reste.map((q, j) => mid(c, 840, yA + 70 + rh + 92 + j * 42, q, 530, { fill: SOFT, weight: 600 })).join('');
  s += meuble(c, 40, yB, 1120, hB) + mid(c, 600, yB + 52, t.premiere, 1040, { on: LIN, size: 38 }) + rangee(B, yB + 70, 50);
  s += tiles(c, P, on, yX, t.box, NOTES, [(k) => note(k).couches, (k) => note(k).justes, (k) => note(k).questions], [RUST, DEEP, INK], (v, i) => (i === 2 ? `${v}` : `${v} / ${N1}`));
  const K = (id, k, y) => use(`${P}${id}`, 0, y, k); return s + legend(c, yL, [[[K('d1', 0.800, 40), 28, t.key[0]], [penchee(c, use(`${P}d1`, 0, 0, 0.800), 80, 80), 42, t.key[1]]], [[K('r2', 0.860, 36), 38, t.key[2]], [question1('') + num(c, rtl ? 1200 : 0, 13, qm, { size: 32, fill: RUST }), 18, t.key[3]]]], t.foot) + close(css, P);
}

// ── 3. a doll that grows, a floor, boxes ──────────────────────────────────
const CAISSE = box(-42, -58, 84, 58, LIN2, 3, ` stroke="${INK}" stroke-width="2.4"`) + line('M-42-39H42M-42-19H42', WOOD, 2) + box(-15, -46, 30, 30, TEAL, 2, ` stroke="${INK}" stroke-width="2"`) + shape('M0-43L12-31L0-19L-12-31Z', OFF);
const TROU = box(-42, -58, 84, 58, 'none', 3, ` stroke="${OFF}" stroke-width="3.4" stroke-dasharray="9 8"`);
const SURPLUS = CAISSE + put(4, -60, box(-46, -9, 92, 10, LIN, 2, ` stroke="${INK}" stroke-width="2.4"`), 1, -14) + shape('M26-98l8 13h16l-8 13 8 13h-16l-8 13-8-13H2l8-13-8-13h16Z', TOM, ` stroke="${INK}" stroke-width="2" transform="translate(8 -2) scale(.72)"`);
export function erreur(t, rtl, v0 = ER.def) {
  const c = ctx(rtl); const g = t.l; const P = 'pg2'; const css = [base(P)]; const VS = span(ER.min, ER.max); const on = maker(P, css, 'data-v', v0); const X = c.X;
  const yA = YC + 104; const hA = 540; const yB = yA + hA + 30; const hB = 372; const yX = yB + hB + 34; const yL = yX + HR + 30; const H = yL + legH(2) + 44;
  const defs = `<g id="${P}d">${poupee(0, 1.400)}</g><g id="${P}c">${CAISSE}</g><g id="${P}t">${TROU}</g><g id="${P}s">${SURPLUS}</g><g id="${P}x">${box(0, 0, 42, 42, OFF, 0, ` stroke="${WOOD}" stroke-width="1.6"`)}${shape('M21 5L37 21L21 37L5 21Z', TEAL)}${disc(21, 21, 5, MUS)}</g><g id="${P}y">${box(0, 0, 42, 42, LIN, 0, ` stroke="${WOOD}" stroke-width="1.6"`)}${shape('M0 0H14L0 14ZM42 42H28L42 28Z', TOM)}</g><g id="${P}f">${span(0, 7).map((r) => span(0, 11).map((q) => use(`${P}${(r + q) % 2 ? 'x' : 'y'}`, q * 42 - 252, r * 42 - 168)).join('')).join('')}</g>`;
  let s = sheet(P, c, H, t, defs) + title(P, c, t) + nomPlanche(c, on, VS, t.nom, YC);
  // the doll against its pencil outline; differences are drawn three times larger
  const dx = X(230); const dy = yA + hA - 40; s += meuble(c, 40, yA, 380, hA) + box(c.RX(62, 336), yA + 22, 336, hA - 52, CREUX, 3);
  VS.forEach((e) => { s += on(e, an(P, 'pop', use(`${P}d`, dx, dy, 3.900 * (1 + 0.030 * e))), ` data-e="${e}"`); });
  s += put(dx, dy, `<path d="${CORPS}" fill="none" stroke="${CREUX2}" stroke-width="3.2"/><path d="${CORPS}" fill="none" stroke="${OFF}" stroke-width="1.5" stroke-dasharray="4 3"/>`, 3.900);
  const fx = X(800); const fy = yA + 234; s += meuble(c, 440, yA, 720, hA) + box(c.RX(462, 676), yA + 22, 676, 424, CREUX, 3);
  VS.forEach((e) => { s += on(e, an(P, 'pop', use(`${P}f`, fx, fy, 1 + 0.030 * e))); });
  s += `<rect x="${fx - 252}" y="${fy - 168}" width="504" height="336" fill="none" stroke="${CREUX2}" stroke-width="10"/><rect x="${fx - 252}" y="${fy - 168}" width="504" height="336" fill="none" stroke="${OFF}" stroke-width="5" stroke-dasharray="14 10"/>`;
  VS.forEach((e) => { s += on(e, mid(c, 800, yA + 500, t.cotes(dec(g, erreurOf(e).l), dec(g, erreurOf(e).w)), 670, { on: LIN, size: 38 })); });
  // the boxes of tiles
  s += meuble(c, 40, yB, 1120, hB) + mid(c, 600, yB + 50, t.bo, 900, { on: LIN, size: 38 }); const juste = erreurOf(0).juste;
  span(1, 20).forEach((i) => { const x = X(60 + ((i - 1) % 10 + 0.5) * 108); const r = Math.floor((i - 1) / 10); const y = yB + 206 + r * 142; if (i % 10 === 1) s += box(c.RX(56, 1088), yB + 78 + r * 142, 1088, 130, CREUX, 3);
    const z = (e) => (i <= erreurOf(e).boites ? (i <= juste ? 'ok' : 'trop') : i <= juste ? 'manque' : ''); uniq(VS, z).filter(Boolean).forEach((q) => { s += on(VS.filter((e) => z(e) === q), an(P, 'pose', use(`${P}${{ ok: 'c', trop: 's', manque: 't' }[q]}`, x, y - 6)), ` data-boite="${i}:${q}"`); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(e) => dec(g, erreurOf(e).surface), (e) => `${signe(erreurOf(e).pct)}${dec(g, erreurOf(e).pct)}`, (e) => erreurOf(e).boites, (e) => `${signe(erreurOf(e).ecart)}${Math.abs(erreurOf(e).ecart)}`], [INK, RUST, INK, RUST], (v, i) => (i === 1 ? `${v}${g === 'fr' ? '\u00a0' : ''}%` : v), (i) => [60, 54, 74, 74][i]);
  return s + legend(c, yL, [[[line('M-34 0H34', CREUX2, 9) + line('M-34 0H34', OFF, 4.500, ' stroke-dasharray="10 9"'), 36, t.key[0]], [put(0, 24, CAISSE, 0.820), 36, t.key[1]]], [[box(-42, -32, 84, 64, CREUX, 3) + put(0, 24, TROU, 0.820), 42, t.key[2]], [put(0, 32, SURPLUS, 0.760), 40, t.key[3]]]], t.foot) + close(css, P);
}

// ── 2. five lengths, one ruler of 4.9 m ───────────────────────────────────
const RUBAN = box(-46, -44, 84, 84, TOM, 16, ` stroke="${INK}" stroke-width="3.4"`) + disc(-4, -2, 26, OFF, ` stroke="${INK}" stroke-width="3"`) + disc(-4, -2, 8, INK) + box(38, 20, 66, 15, MUS, 0, ` stroke="${INK}" stroke-width="2.6"`) + line('M52 20v7M64 20v10M76 20v7M88 20v10', INK, 2.400) + box(102, 16, 6, 26, INK);
const LASER = box(-34, -56, 62, 112, TEAL, 10, ` stroke="${INK}" stroke-width="3.4"`) + box(-24, -44, 42, 38, OFF, 3, ` stroke="${INK}" stroke-width="2.4"`) + line('M-18-32H12M-18-20H4', INK, 3) + disc(-3, 16, 12, TOM, ` stroke="${INK}" stroke-width="2.6"`) + [[-18, 42], [-3, 42], [12, 42]].map(([x, y]) => disc(x, y, 4, OFF)).join('') + line('M34-50H122', TOM, 4, ' stroke-dasharray="14 8"') + disc(126, -50, 7, TOM);
const PLAN = box(-44, -50, 88, 100, OFF, 2, ` stroke="${INK}" stroke-width="3"`) + line('M-30 32V-18H2V-36H30V32ZM-30 6H2V32', DEEP, 3.400);
const TEL = box(-34, -58, 68, 116, INK, 12) + box(-27, -46, 54, 88, '#CFE0D6', 3) + disc(0, 50, 4, OFF) + disc(0, -4, 20, 'none', ` stroke="${DEEP}" stroke-width="3" stroke-dasharray="6 5"`) + shape('M0 6C-12-8-10-22 0-22C10-22 12-8 0 6Z', TOM, ` stroke="${INK}" stroke-width="2"`) + disc(0, -12, 3.400, OFF);
const OUTIL = { plaque: put(-28, 0, RUBAN, 1.150), fenetre: put(-112, 0, LASER, 0.960) + put(82, 4, RUBAN, 0.960), piece: put(-44, 0, LASER, 1.150), facade: put(-100, 0, LASER, 0.960) + put(98, 0, PLAN, 1.050), terrain: put(0, 0, TEL, 1.250) };
export function outils(t, rtl, k0 = OBJ_DEF) {
  const c = ctx(rtl); const P = 'pg3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const yA = YC + 104; const HM = 660; const hA = HM + 140; const sol = yA + hA - 86; const yX = yA + hA + 36; const yL = yX + HR + 30; const H = yL + legH(1) + 44; const rang = { plaque: 2, fenetre: 1, piece: 0, facade: 3, terrain: 1 };
  let s = sheet(P, c, H, t, [0, 1, 2, 3].map((i) => `<g id="${P}d${i}">${poupee(i, 1.200)}</g>`).join('')) + title(P, c, t) + nomPlanche(c, on, OBJETS, t.nom, YC);
  s += meuble(c, 40, yA, 1120, hA) + box(c.RX(60, 640), yA + 22, 640, sol - yA - 22, CREUX, 3) + box(c.RX(52, 656), sol, 656, 14, LIN3, 2, ` stroke="${WOOD}" stroke-width="2"`) + mid(c, 620, sol + 60, t.regle, 160, { on: LIN, size: 40 });
  const loupe = (x, inner, cible) => line(`M${r1(x)} ${sol - 196}L${r1(cible)} ${sol - 22}`, LIN, 3, ' stroke-dasharray="7 7"') + disc(x, sol - 270, 74, CREUX2, ` stroke="${LIN2}" stroke-width="7"`) + inner + `<circle cx="${r1(cible)}" cy="${sol - 9}" r="20" fill="none" stroke="${OFF}" stroke-width="3.4"/>`;
  OBJETS.forEach((k) => { const px = HM / Math.max(POSITION, TAILLES[k]); const hd = TAILLES[k] * px; const hr = POSITION * px; const dx = X(k === 'piece' || k === 'facade' || k === 'terrain' ? 300 : 320); const rx = X(620); const i = rang[k];
    const baton = put(rx + 22, sol - hr, `<g transform="rotate(90)">${regle(hr, 44, hr / 49 > 3 ? hr / 49 : hr / 9)}</g>`);
    s += on(k, an(P, 'pose', use(`${P}d${i}`, dx, sol, hd / 100) + baton) + (k === 'plaque' ? loupe(dx, use(`${P}d${i}`, dx, sol - 216, 1.080), dx) : '') + (k === 'terrain' ? loupe(X(604), put(X(604) + 15, sol - 322, `<g transform="rotate(90)">${regle(104, 30, 10.400)}</g>`), rx) : ''), ` data-objet="${k}" data-rapport="${Math.round((hr / hd) * 1000) / 1000}"`); });
  s += petit(c, 724, yA + 110, 414, 470) + mid(c, 931, yA + 168, t.outil, 396, { fill: SOFT, weight: 600 }) + OBJETS.map((k) => on(k, an(P, 'pop', put(X(931), yA + 314, OUTIL[k])) + t.lignes[k].map((q, j, L) => mid(c, 931, yA + 476 + j * 52 - (L.length === 1 ? -26 : 0), q, 394, { size: 40 })).join(''))).join('');
  s += tiles(c, P, on, yX, t.box, OBJETS, [(k) => t.val[k], (k) => t.part(k)], [INK, RUST], (v) => v, () => (rtl ? 58 : 74));
  return s + legend(c, yL, [[[put(0, 40, poupee(1), 0.800), 28, t.key[0]], [put(-42, -12, regle(84, 24, 8.400)), 44, t.key[1]]]], t.foot) + close(css, P);
}

// ── 4. a wavy niche, thirty-four openings ─────────────────────────────────
const ORDRE = [1, 3, 0, 4, 2]; // from top to bottom: top, upper quarter, middle, lower quarter, bottom
export function points(t, rtl, v0 = PO.def) {
  const c = ctx(rtl); const P = 'pg4'; const css = [base(P)]; const VS = span(PO.min, PO.max); const on = maker(P, css, 'data-v', v0); const X = c.X; const M = LARGEURS[MODELE - 1];
  const yA = YC + 104; const hA = 664; const yB = yA + hA + 30; const rh = 176; const hB = 2 * rh + 30; const yX = yB + hB + 34; const yL = yX + HR + 30; const H = yL + legH(1) + 44;
  let s = sheet(P, c, H, t, [0, 1, 2, 3].map((i) => `<g id="${P}d${i}">${poupee(i)}</g>`).join('') + `<g id="${P}k">${COPEAU}</g>`) + title(P, c, t) + nomPlanche(c, on, VS, t.nom, YC);
  // the large niche: its sides follow the five widths of one opening, strongly exaggerated
  s += meuble(c, 40, yA, 1120, hA); const nx = X(262); const top = yA + 236; const pas = 88; const demi = (w) => 108 + (w - 1204) * 4; const L = ORDRE.map((j, r) => [demi(M[j]), top + 20 + r * pas]); const fond = top + 20 + 4 * pas + 20;
  const bord = (m) => L.map(([d, y], r) => (r ? `C${r1(nx + m * L[r - 1][0])} ${r1(L[r - 1][1] + pas / 2)} ${r1(nx + m * d)} ${r1(y - pas / 2)} ${r1(nx + m * d)} ${y}` : `L${r1(nx + m * d)} ${y}`)).join('');
  const envers = [...L].reverse().map(([d, y], r, Z) => (r ? `C${r1(nx - Z[r - 1][0])} ${r1(Z[r - 1][1] - pas / 2)} ${r1(nx - d)} ${r1(y + pas / 2)} ${r1(nx - d)} ${y}` : `L${r1(nx - d)} ${y}`)).join('');
  const trou = `M${r1(nx - L[0][0])} ${top}H${r1(nx + L[0][0])}${bord(1)}L${r1(nx + L[4][0])} ${fond}H${r1(nx - L[4][0])}${envers}Z`; s += shape(trou, CREUX, ` stroke="${LIN3}" stroke-width="9" stroke-linejoin="round"`) + shape(trou, CREUX);
  ORDRE.forEach((j, r) => { const [d, y] = L[r]; s += on(VS.filter((v) => v > j), line(`M${r1(nx - d - 30)} ${y}H${r1(nx - d - 4)}M${r1(nx + d + 4)} ${y}H${r1(nx + d + 30)}`, INK, 6) + line(`M${r1(nx - d + 5)} ${y}H${r1(nx + d - 5)}`, OFF, 3, ' stroke-dasharray="8 8"'), ` data-trait="${j}"`); });
  uniq(VS, (v) => commande(M, v)).forEach((q) => { const ks = VS.filter((v) => commande(M, v) === q); const k = (demi(q) * 2) / 66; const bad = coince(M, ks[0]); const yb = bad ? L[1][1] + 12 : fond; s += on(ks, an(P, 'pose', use(`${P}d0`, nx, yb, k)) + (bad ? [-1, 1].map((m) => put(nx + m * (demi(q) + 8), yb - 26, `<g class="${P}-copeau">${put(0, 0, `<use href="#${P}k"/>`, 1, m * 40)}</g>`, 1.500)).join('') : ''), ` data-modele="${bad ? 'coince' : 'va'}"`); });
  // the reading of each point, in the order of the drawing
  s += petit(c, 500, yA + 22, 638, hA - 52) + mid(c, 819, yA + 72, t.ouv, 600, { size: 38 });
  ORDRE.forEach((j, r) => { const y = yA + 142 + r * 64; s += (r ? '' : line(`M${X(530)} ${y - 42}H${X(1108)}`, LIN3, 2)) + say(c, 536, y, t.rang[j], 300, { fill: SOFT, weight: 600, size: 36 }) + on(VS.filter((v) => v > j), num(c, 1000, y, M[j], { size: 42 }), ` data-rang="${j}:1"`) + on(VS.filter((v) => v <= j), mid(c, 1000, y, t.non, 230, { fill: SOFT, weight: 600, size: 33 }), ` data-rang="${j}:0"`) + line(`M${X(530)} ${y + 20}H${X(1108)}`, LIN3, 2); });
  s += mid(c, 819, yA + 496, t.calc, 610, { fill: SOFT, weight: 600, size: 36 }) + uniq(VS, (v) => commande(M, v)).map((q) => { const ks = VS.filter((v) => commande(M, v) === q); const bad = coince(M, ks[0]); return on(ks, num(c, 819, yA + 554, `${q + JEU} − ${JEU} = ${q}`, { size: 48 }) + mid(c, 819, yA + 608, bad ? t.co : t.va, 560, { fill: bad ? RUST : DEEP, size: 38 }), ` data-calc="${q}"`); }).join('');
  // the other openings
  s += meuble(c, 40, yB, 1120, hB); const cw = 1092 / 17; LARGEURS.forEach((W, i) => { const x = X(54 + (i % 17 + 0.5) * cw); const y = yB + Math.floor(i / 17) * rh + 168; s += niche(x - 24, y - 84, 48, 84); uniq(VS, (v) => coince(W, v)).forEach((bad) => { s += on(VS.filter((v) => coince(W, v) === bad), an(P, 'pose', use(`${P}d${i % 4}`, x, y - (bad ? 48 : 0), 0.700)) + (bad ? use(`${P}k`, x - 14, y - 56, 0.900, -30) + use(`${P}k`, x + 20, y - 54, 0.800, 50) : ''), ` data-o="${i}:${bad ? 'coince' : 'va'}"`); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => pointsOf(v).coincent, (v) => pointsOf(v).passent, (v) => pointsOf(v).mesures], [RUST, DEEP, INK], (v, i) => (i < 2 ? `${v} / ${LARGEURS.length}` : v));
  const mini = (bad) => niche(-24, -44, 48, 84) + use(`${P}d1`, 0, bad ? -2 : 40, 0.700) + (bad ? use(`${P}k`, -14, -10, 0.900, -30) + use(`${P}k`, 20, -8, 0.800, 50) : ''); return s + legend(c, yL, [[[put(0, 6, mini(false), 0.660), 24, t.key[0]], [put(0, 6, mini(true), 0.660), 28, t.key[1]]]], t.foot) + close(css, P);
}

// ── 5. five dolls, closed or open ─────────────────────────────────────────
export function frappe(t, rtl, st0 = PAS_DEF) {
  const c = ctx(rtl); const P = 'pg5'; const css = [base(P)]; const on = makerT(P, css, st0); const X = c.X; const yA = YC; const hA = 744; const cw = 224; const yX = yA + hA + 36; const yL = yX + HR + 30; const H = yL + legH(1) + 44; const m = rtl ? -1 : 1;
  const ouverte = (i) => { const [dedans, devant] = moitie(i); return dedans + put(0, -10, poupee(i + 2, 2.600), 0.560) + devant; };
  let s = sheet(P, c, H, t) + title(P, c, t) + meuble(c, 40, yA, 1120, hA);
  PASSAGES.forEach((k, i) => { const x = 40 + (i + 0.5) * cw; const cx = X(x); const sol = yA + 592; s += petit(c, 40 + i * cw + 10, yA + 20, cw - 20, 152) + t.cols[k].map((q, j, L) => mid(c, x, yA + 107 + (j - (L.length - 1) / 2) * 44, q, cw - 26, { size: 32 })).join('') + box(cx - cw / 2 + 12, yA + 190, cw - 24, 402, CREUX, 4) + box(cx - cw / 2 + 4, sol, cw - 8, 12, LIN3, 2, ` stroke="${WOOD}" stroke-width="2"`);
    // open: the lid is lifted and the small doll travels inside; closed: a label rewritten by hand
    s += on({ [k]: true }, put(cx, sol, ouverte(i), 2.600) + put(cx + 18 * m, sol - 196, `<g class="${P}-tourne">${put(0, 0, couvercle(i), 2.360, 13 * m)}</g>`), ` data-pas="${k}:1"`);
    s += on({ [k]: false }, put(cx - 30 * m, sol, poupee(i), 2) + put(cx + 52 * m, sol - 66, line('M0-22Q-14-52-42-60', OFF, 3) + put(0, 0, shape('M-30-20L-8-44H8L30-20V58H-30Z', OFF, ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"`) + disc(0, -30, 5, INK) + line('M-18-6H12M-18 8H18', SOFT, 3.400) + line('M-22 1L20 2', RUST, 3.400) + line('M-18 30q5-9 9 0t9 0t9 0', INK, 3.400)), 0.960) + put(cx + 62 * m, sol - 34, `<g class="${P}-tourne">${put(0, 0, CRAYON, 1.450, 13 * m)}</g>`), ` data-pas="${k}:0"`);
    s += petit(c, 40 + i * cw + 10, yA + 618, cw - 20, 104) + [true, false].map((z) => on({ [k]: z }, an(P, 'pop', num(c, x, yA + 670, z ? 0 : NOMBRES, { size: 50, fill: z ? DEEP : RUST })), ` data-tape="${k}:${z ? 0 : NOMBRES}"`)).join('') + mid(c, x, yA + 708, t.tape, cw - 26, { fill: SOFT, weight: 600, size: 33 }); });
  const A = (v) => (v === 0 ? '0' : v === '<1' ? '< 1' : `≈ ${v}`);
  s += tiles(c, P, on, yX, t.box, ETATS5, [(st) => passages(st).tapes, (st) => attendu(st), (st) => passages(st).lieu], [INK, RUST, DEEP], (v, i) => (i === 1 ? A(v) : i === 2 ? t.lieu[v] : v), (i) => (i < 2 ? 74 : 46));
  const un = put(0, 38, ouverte(0), 0.680) + put(6 * m, -13, couvercle(0), 0.500); return s + legend(c, yL, [[[un, 28, t.key[0]], [put(-10, 38, poupee(1), 0.720) + put(24 * m, 30, CRAYON, 0.900, 20 * m), 46, t.key[1]]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const notesControls = choice('notes', NOTES, NOTE_DEF);
export const erreurControls = range('erreur', ER);
export const outilsControls = choice('outils', OBJETS, OBJ_DEF);
export const pointsControls = range('points', PO);
export const frappeControls = (locale) => { const q = of(locale, 'frappe'); return { type: 'toggles', label: q.label, options: PASSAGES.map((value) => ({ value, label: q.options[value], on: !!PAS_DEF[value] })), readout: q.say }; };
