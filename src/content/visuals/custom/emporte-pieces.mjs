// Bespoke animated figures for the 2027 post "Application d'orthophonie" (what an application does with a child's voice).
// One world: a baker's table seen from above. Walnut planks dusted with flour, rolled dough, copper cutters, a wooden rolling pin, a gingham cloth, a baking
// sheet, wire racks, jars with corks, wooden spoons, a berry-red ribbon. No face and no child is drawn.
// The word expected = the cutter; the word said = the biscuit, a whole star when « k » is said, a star with one point missing when « t » is said; the machine that
// writes the expected word = the cutter pressed on again, which hides the missing point; a recording to listen to = a biscuit on a wire rack; a place where the
// voice exists = a jar; a person who can listen = a spoon; noise = a cloud of flour. States differ by their drawing, never by colour alone.
//  coverArt(): the cover; a star that lost a point, and the copper cutter that has come down around it.
//  bravo():    reader-driven choice (data-choice): four ways to handle forty attempts.
//  ecoutes():  reader-driven range (data-v, 1 to 4): ten words, the recordings kept on small racks.
//  criteres(): reader-driven toggles (data-t-*): a baking sheet of 240 biscuits thinned by five criteria.
//  distance(): reader-driven range (data-v, 10 to 80): the cutter moves away from the dough along a ruler, flour between them.
//  bocaux():   reader-driven choice (data-choice): jars, spoons and ribbons for four circuits.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a plain board,
// a card or a plain ribbon, never on a biscuit, a cutter, a gingham line or flour. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, ESSAIS, SOIRS, QUI, QUI_DEF, bravo as bravoOf, envoye, qui, EC, gardes, touche, ecoutes as ecoutesOf, CATALOGUE, CRITERES, CRIT_DEF,
  ETATS3, rates, criteres as criteresOf, DI, PIECE, distance as distanceOf, dec, signe, CIRCUITS, CIR_DEF, CARTE, circuit,
} from './emporte-pieces-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2B1810'; const SOFT = '#5B4031'; const BERRY = '#8A1C3A'; const BERRY2 = '#64122A'; const BLEU = '#234E86'; const BLEU2 = '#6E93C4';
const CARTE_ = '#FDF8EC'; const ERABLE = '#F0DDB8'; const ERABLE2 = '#D9BC86'; const FARINE = '#FFFDF7'; const PATE = '#F1D6A0'; const PATE2 = '#D9A75C'; const DORE = '#B97A35';
const CUIVRE = '#C0693A'; const CUIVRE2 = '#F0B48A'; const CUIVRE3 = '#6E3116'; const NOYER = '#4B2D1C'; const NOYER2 = '#3A2114'; const NOYER3 = '#5E3A25'; const OMBRE = '#1E0F08'; const TOLE = '#565C66'; const TOLE2 = '#7F8691'; const TOLE3 = '#3E434B'; const FIL = '#D5D9DE'; const BOIS = '#C9924F'; const BOIS2 = '#95622C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CARTE_, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = CARTE_, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const use = (id, x, y, k = 1, rot = 0) => (k === 1 && !rot ? `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>` : `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}"/>`);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-derive{animation:${P}-derive 7s ease-in-out infinite alternate}@keyframes ${P}-derive{0%{transform:translate(-9px,3px)}100%{transform:translate(11px,-4px)}}.${P}-tourne{animation:${P}-tourne 3.2s ease-in-out infinite alternate}@keyframes ${P}-tourne{0%{transform:rotate(-5deg)}100%{transform:rotate(6deg)}}.${P}-descend{animation:${P}-descend 2.8s ease-in-out infinite alternate}@keyframes ${P}-descend{0%{transform:translate(0,-9px)}55%{transform:none}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-presse{0%{opacity:.2;transform:translate(0,-20px)}100%{opacity:1;transform:none}}@keyframes ${P}-glisse{0%{opacity:.2;transform:translate(-26px,0)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-derive,svg .${P}-tourne,svg .${P}-descend,svg .${P}-pop,svg .${P}-presse,svg .${P}-glisse{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', presse: '.4s', glisse: '.4s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a cutter comes down, a biscuit slides, a number settles
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── shapes cut in the dough, centred on 0 0, about 100 units across ───────
const polar = (r, a) => [r1(r * Math.cos((a * Math.PI) / 180)), r1(r * Math.sin((a * Math.PI) / 180))];
const branches = (from) => span(from, 9).map((i) => polar(i % 2 ? 25 : 52, -90 + i * 36));
const ETOILE = `M${branches(0).map((p) => p.join(' ')).join('L')}Z`;
// the top point is missing: a broken edge in its place
const CASSEE = `M${branches(1).map((p) => p.join(' ')).join('L')}L-9-15L-4-21L2-14L8-20Z`;
const POINTE = 'M-14.7-20.200L0-52L14.700-20.200';
const LUNE = 'M14-48C-22-50-46-26-46 2C-46 32-20 50 12 46C-10 38-20 22-20 0C-20-22-8-38 14-48Z';
const FEUILLE = 'M0-52C30-34 36 4 0 50C-36 4-30-34 0-52Z';
const POISSON = 'M-50 0C-30-32 8-32 26-6L48-26V26L26 6C8 32-30 32-50 0Z';
const GOUTTE = 'M0-52C10-28 36-10 36 14A36 36 0 0 1-36 14C-36-10-10-28 0-52Z';
const FORME = { k: ETOILE, s: LUNE, r: FEUILLE, l: POISSON, f: GOUTTE };
const bord = (w = 4) => ` stroke="${DORE}" stroke-width="${w}" stroke-linejoin="round"`;
const piqures = (L) => L.map(([x, y]) => disc(x, y, 2.600, PATE2)).join('');
const biscuit = (d, p = [[-9, 6], [9, 6], [0, 20], [0, -6]]) => shape(d, OMBRE, ' transform="translate(3 5)" opacity=".4"') + shape(d, PATE, bord()) + shape(d, FARINE, ' transform="scale(.66)" opacity=".38"') + piqures(p);
const CUTTER = (d) => line(d, CUIVRE3, 12) + line(d, CUIVRE, 8) + line(d, CUIVRE2, 2.400);
const VIDE = (d, col = FARINE, w = 3) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="7 6" stroke-linejoin="round"/>`;
// a paper flag on a stick: « bravo »
const FANION = line('M0 6V-38', BOIS2, 3.600) + shape('M1-38L32-29L1-18Z', BLEU, ` stroke="${CARTE_}" stroke-width="2" stroke-linejoin="round"`);
// a bow tied in berry ribbon
const NOEUD = shape('M0 0C-10-16-30-16-30-2C-30 12-10 12 0 0C10 12 30 12 30-2C30-16 10-16 0 0Z', BERRY, ` stroke="${BERRY2}" stroke-width="2.4" stroke-linejoin="round"`) + shape('M-3 3L-15 28L-5 24L0 31L2 5ZM3 3L16 27L6 24L1 31L-2 5Z', BERRY, ` stroke="${BERRY2}" stroke-width="2" stroke-linejoin="round"`) + disc(0, 0, 6, BERRY2);
const grille = (x, y, w, h, pas = 14) => box(x + 3, y + 5, w, h, OMBRE, 9, ' opacity=".45"') + line(span(1, Math.ceil(w / pas) - 1).map((i) => `M${r1(x + (i * w) / Math.ceil(w / pas))} ${y + 2}V${y + h - 2}`).join(''), FIL, 2.200) + line(`M${x + 2} ${y + h / 2}H${x + w - 2}`, FIL, 2.600) + box(x, y, w, h, 'none', 9, ` stroke="${FIL}" stroke-width="4.5"`);
const CUILLERE = oval(0, -52, 22, 30, BOIS, ` stroke="${BOIS2}" stroke-width="3"`) + oval(-1, -50, 13, 20, BOIS2, ' opacity=".45"') + box(-5.500, -23, 11, 92, BOIS, 5, ` stroke="${BOIS2}" stroke-width="3"`) + box(-4, -27, 8, 9, BOIS);
// a glass jar with a cork, and the recording inside it
const BOCAL = (P) => box(-52, -46, 104, 118, '#DCE9EA', 22, ` stroke="#8FA9AE" stroke-width="4"`) + box(-42, -52, 84, 12, '#C3D6D8', 5, ` stroke="#8FA9AE" stroke-width="3"`) + put(0, 18, biscuit(CASSEE), 0.780) + line('M-40-26V46', FARINE, 6, ' opacity=".8"') + `<g class="${P}-tourne">${shape('M-30-82H30L26-50H-26Z', BOIS, ` stroke="${BOIS2}" stroke-width="3" stroke-linejoin="round"`)}${disc(-12, -68, 2.600, BOIS2)}${disc(8, -62, 3, BOIS2)}${disc(14, -74, 2.200, BOIS2)}</g>`;

// ── the table ─────────────────────────────────────────────────────────────
const nuage = (x, y, k, o = 0.16) => [[0, 0, 150, 46], [-90, 22, 90, 30], [100, 16, 110, 34], [20, -26, 90, 28]].map(([a, b, w, h]) => oval(x + a * k, y + b * k, w * k, h * k, FARINE, ` opacity="${o}"`)).join('');
const grains = (x, y, k, n) => span(1, n).map((i) => disc(x + Math.cos(i * 2.4) * k * Math.sqrt(i) * 20, y + Math.sin(i * 2.4) * k * Math.sqrt(i) * 9, 1.400 + (i % 3) * 0.700, FARINE, ' opacity=".6"')).join('');
const table = (H) => box(0, 0, 1200, H, NOYER) + line(span(1, Math.floor(H / 190)).map((i) => `M0 ${i * 190}H1200`).join(''), NOYER2, 6) + line(span(0, Math.floor(H / 190)).map((i) => `M${(i * 377) % 900 + 60} ${i * 190 + 62}q120-14 240 0t240 4M${(i * 291) % 700 + 260} ${i * 190 + 132}q140 16 280 2`).join(''), NOYER3, 3);
// every figure: flour on the planks, a gingham cloth at the top with the rolling pin, four cutters and a spoon
const VICHY = (P) => `<pattern id="${P}v" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#F7F5EE"/><rect width="14" height="28" fill="${BLEU2}" opacity=".55"/><rect width="28" height="14" fill="${BLEU2}" opacity=".55"/></pattern>`;
const ROULEAU = box(-26, -7, 30, 14, BOIS2, 7) + box(262, -7, 30, 14, BOIS2, 7) + box(0, -17, 266, 34, BOIS, 9, ` stroke="${BOIS2}" stroke-width="3"`) + line('M14-9H250', ERABLE, 4, ' opacity=".7"');
const nappe = (P, c) => { const X = c.X; return box(0, 5, 1200, 92, OMBRE, 0, ' opacity=".5"') + `<rect x="0" y="0" width="1200" height="92" fill="url(#${P}v)"/>` + box(0, 86, 1200, 6, BLEU) + put(c.RX(84, 266), 46, ROULEAU) + [[470, ETOILE, 0.560, 8], [560, LUNE, 0.560, -6], [648, FEUILLE, 0.560, 12], [744, POISSON, 0.580, -4], [836, GOUTTE, 0.540, 6]].map(([x, d, k, r], i) => put(X(x), 46, i === 2 ? `<g class="${P}-tourne">${CUTTER(d)}</g>` : CUTTER(d), k, r)).join('') + put(X(1010), 46, CUILLERE, 0.860, c.rtl ? 84 : -84) + put(X(1140), 46, biscuit(ETOILE), 0.560, 10); };
const sheet = (P, c, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${VICHY(P)}${defs}</defs>${table(H)}<g class="${P}-derive">${nuage(c.X(150), 150, 1.1)}${nuage(c.X(1060), 330, 1.2)}${nuage(c.X(110), H * 0.46, 1.2)}${nuage(c.X(1090), H * 0.63, 1.1)}${nuage(c.X(300), H - 150, 1.3)}</g>${grains(c.X(30), 330, 1, 18)}${grains(c.X(1176), H * 0.5, 1, 18)}${nappe(P, c)}`;

// a maple pastry board, a plain recipe card, a plain berry ribbon
const planche = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, h, OMBRE, 24, ' opacity=".55"') + box(X, y, w, h, ERABLE, 24, ` stroke="${ERABLE2}" stroke-width="5"`); };
const carte = (c, x, y, w, h, fill = CARTE_) => { const X = c.RX(x, w); return box(X + 4, y + 6, w, h, OMBRE, 8, ' opacity=".5"') + box(X, y, w, h, fill, 8, ` stroke="${ERABLE2}" stroke-width="2.4"`); };
const ruban = (c, y, h = 78) => shape(`M30 ${y + 12}H1170L1146 ${y + h / 2 + 8}L1170 ${y + h + 4}H30L54 ${y + h / 2 + 8}Z`, BERRY2) + box(62, y, 1076, h, BERRY, 3);
const plaque = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, h, OMBRE, 22, ' opacity=".55"') + box(X, y, w, h, TOLE, 22, ` stroke="${TOLE2}" stroke-width="7"`) + box(X + 14, y + 14, w - 28, h - 28, 'none', 14, ` stroke="${TOLE3}" stroke-width="3"`); };

const Y0 = 118; const HT = 196; const YC = Y0 + HT + 30;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return planche(c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 74, t.title, 1040, { size: 54, weight: 800, on: ERABLE }) + mid(c, 600, Y0 + 124, a, 1060, { fill: SOFT, weight: 600, on: ERABLE }) + mid(c, 600, Y0 + 170, b, 700, { fill: BERRY, on: ERABLE }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const nomRuban = (c, on, L, y, size = 38) => ruban(c, y) + L.map(([k, w]) => on(k, mid(c, 600, y + 52, w, 1040, { size, on: BERRY, fill: CARTE_ }))).join('');
// legend, one or two rows of [drawing centred on 0 0, half-width, word], then one sentence
const legH = (rows) => 66 + rows * 100;
const legend = (c, y, rows, foot) => { let s = carte(c, 40, y, 1120, legH(rows.length), ERABLE); rows.forEach((L, r) => { const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(90, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && (gap < 30 || all > 1060)) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 60 + r * 100, d) + say(c, x + 2 * h + 18, y + 72 + r * 100, w, 620, { fill: SOFT, weight: 600, on: ERABLE }); x += W[i] + gap; }); }); return s + mid(c, 600, y + legH(rows.length) - 20, foot, 1090, { fill: SOFT, weight: 600, on: ERABLE }); };
// results: enamel dishes with a blue rim
const HR = 226;
const plat = (c, x, y, w, L) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, HR, OMBRE, 40, ' opacity=".55"') + box(X, y, w, HR, CARTE_, 40, ` stroke="${BLEU}" stroke-width="9"`) + L.map((q, j) => mid(c, x + w / 2, y + 58 + j * 42, q, w - 30, { fill: SOFT, weight: 600, size: 34 })).join(''); };
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = () => 78) => { const n = gets.length; const gap = 22; const w = (1120 - gap * (n - 1)) / n; return gets.map((g, i) => { const x = 40 + i * (w + gap); return plat(c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 186, show(v, i), { size: size(i, v), fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };
const dough = (P) => `<g id="${P}e">${biscuit(ETOILE)}</g><g id="${P}c">${biscuit(CASSEE)}</g><g id="${P}o">${CUTTER(ETOILE)}</g><g id="${P}f">${FANION}</g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ep0'; const H = 670; const X = c.X;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${VICHY(P)}</defs>${table(H)}`;
  s += `<rect x="${c.RX(1030, 170)}" y="0" width="170" height="${H}" fill="url(#${P}v)"/>` + box(c.RX(1030, 7), 0, 7, H, BLEU);
  s += `<g class="${P}-derive">${nuage(X(900), 330, 1.700, 0.2)}</g>${grains(X(900), 330, 2.200, 60)}`;
  // the star that lost its top point, and the copper cutter around the whole shape
  s += put(X(905), 346, biscuit(CASSEE, [[-9, 6], [9, 6], [0, 20], [0, -4], [-20, -8], [20, -8]]), 4.300) + put(X(905), 346, `<g class="${P}-descend">${line(ETOILE, CUIVRE3, 5.600) + line(ETOILE, CUIVRE, 3.800) + line(ETOILE, CUIVRE2, 1.100)}</g>`, 4.560);
  s += put(X(730), 92, CUTTER(LUNE), 0.800, -12) + put(X(1108), 96, biscuit(GOUTTE), 0.900, 14) + put(X(738), 590, biscuit(FEUILLE), 0.800, 24) + put(X(1104), 582, CUTTER(POISSON), 0.900, -8);
  s += planche(c, 40, 44, 600, 582) + say(c, 84, 126, t.eyebrow, 480, { size: 32, fill: SOFT, on: ERABLE }); const step = rtl ? 126 : 104;
  t.title.forEach((l, i) => { s += say(c, 80, 262 + i * step, l, 545, { size: t.titleSize, weight: 800, on: ERABLE }); });
  s += say(c, 84, 476, t.subtitle[0], 530, { size: 35, on: ERABLE }) + say(c, 84, 530, t.subtitle[1], 530, { size: 35, fill: BERRY, on: ERABLE }) + say(c, 84, 592, 'symloop.com', 300, { size: 26, fill: SOFT, on: ERABLE });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. forty attempts, four treatments ────────────────────────────────────
export function bravo(t, rtl, k0 = QUI_DEF) {
  const c = ctx(rtl); const P = 'ep1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X;
  const yF = YC + 112; const hF = 336; const yA = yF + hF + 30; const rh = 118; const hA = 4 * rh + 44; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(2) + 46;
  let s = sheet(P, c, H, t, dough(P)) + title(P, c, t) + nomRuban(c, on, QUI.map((k) => [k, t.nom[k]]), YC);
  // one attempt, close up: what is said, what the screen or the parent answers
  s += plaque(c, 40, yF, 336, hF); const bx = X(208); const by = yF + hF / 2 + 14;
  s += on(['tout', 'un'], grille(bx - 138, yF + 30, 276, hF - 60, 20)) + use(`${P}c`, bx, by, 2.350) + on('appli', an(P, 'presse', put(bx, by, line(ETOILE, CUIVRE3, 9) + line(ETOILE, CUIVRE, 6) + line(ETOILE, CUIVRE2, 1.800), 2.500))) + on('parent', put(bx, by, VIDE(POINTE, FARINE, 2), 2.350));
  s += carte(c, 400, yF, 760, hF) + mid(c, 780, yF + 84, t.dit, 720, { size: 42 }) + line(`M${X(460)} ${yF + 124}H${X(1100)}`, ERABLE2, 3);
  QUI.forEach((k) => { const q = k === 'appli' || k === 'parent' ? BERRY : BLEU; s += on(k, mid(c, 780, yF + 196, t.l2[k], 735, { size: 40 }) + mid(c, 780, yF + 272, t.l3[k], 735, { size: 40, fill: q })); });
  // forty biscuits: a column is a word, a row is an evening
  s += plaque(c, 40, yA, 1120, hA);
  span(1, 4).forEach((e) => { const y = yA + 22 + (e - 1) * rh; s += carte(c, 64, y + 28, 168, 64) + mid(c, 148, y + 72, t.soir(e), 160, { size: 33 }) + on(QUI.filter((k) => envoye(k, { s: e })), grille(c.RX(252, 884), y + 9, 884, rh - 18, 18), ` data-rack="${e}"`); });
  ESSAIS.forEach((q) => { const x = X(252 + (q.m + 0.5) * 88.4); const y = yA + 22 + (q.s - 1) * rh + rh / 2 + 3; s += use(`${P}${q.t ? 'c' : 'e'}`, x, y, 0.760); });
  s += on('appli', an(P, 'presse', ESSAIS.map((q) => use(`${P}o`, X(252 + (q.m + 0.5) * 88.4), yA + 22 + (q.s - 1) * rh + rh / 2 + 3, 0.780)).join('')));
  ESSAIS.forEach((q, i) => { const x = X(252 + (q.m + 0.5) * 88.4) + 8; const y = yA + 22 + (q.s - 1) * rh + rh / 2 + 12; s += on(QUI.filter((k) => bravoOf(k, q)), use(`${P}f`, x, y), ` data-f="${i}:${q.t ? 't' : 'k'}"`); });
  s += tiles(c, P, on, yX, t.box, QUI, [(k) => qui(k).faux, (k) => qui(k).ecoutes, (k) => qui(k).minutes], [BERRY, BLEU, INK]);
  const K = (id, k, y = 0) => put(0, y, `<use href="#${P}${id}"/>`, k); const rang1 = [[K('e', 0.720), 38, t.key[0]], [K('c', 0.720), 38, t.key[1]], [put(-10, 16, FANION), 18, t.key[2]]];
  return s + legend(c, yL, [rang1, [[K('c', 0.720) + K('o', 0.720), 40, t.key[3]], [grille(-44, -36, 88, 72, 14), 46, t.key[4]]]], t.foot) + close(css, P);
}

// ── 2. ten words, one to four recordings kept ─────────────────────────────
export function ecoutes(t, rtl, v0 = EC.def) {
  const c = ctx(rtl); const P = 'ep2'; const css = [base(P)]; const VS = span(EC.min, EC.max); const on = maker(P, css, 'data-v', v0); const X = c.X;
  const yA = YC + 112; const rh = 122; const hA = 92 + 5 * rh + 20; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(2) + 46; const pas = 80;
  let s = sheet(P, c, H, t, dough(P) + `<g id="${P}n">${NOEUD}</g><g id="${P}g">${grille(-37, -42, 74, 84, 18)}</g>`) + title(P, c, t) + nomRuban(c, on, VS.map((v) => [v, t.nom(v)]), YC);
  s += plaque(c, 40, yA, 1120, hA);
  [0, 1].forEach((col) => { const x0 = 58 + col * 548; s += carte(c, x0 + 2, yA + 24, 164, 62) + mid(c, x0 + 84, yA + 66, t.soir, 156, { size: 33 }) + span(1, 4).map((e) => carte(c, x0 + 174 + (e - 1) * pas + 12, yA + 24, 56, 62) + num(c, x0 + 174 + (e - 0.5) * pas, yA + 67, e, { size: 36 })).join(''); });
  SOIRS.forEach((L, m) => { const x0 = 58 + Math.floor(m / 5) * 548; const y = yA + 92 + (m % 5) * rh + rh / 2; s += carte(c, x0 + 2, y - 36, 164, 72) + mid(c, x0 + 84, y + 12, t.mots[m], 156, { size: rtl ? 36 : 32 });
    span(1, 4).forEach((e) => { const x = X(x0 + 174 + (e - 0.5) * pas); const G = VS.filter((v) => gardes(v).includes(e)); const q = L.includes(e) ? 't' : 'k'; s += on(VS.filter((v) => !G.includes(v)), put(x, y, VIDE(ETOILE, FIL, 3.400), 0.580), ` data-g="${m}-${e}:non"`) + on(G, use(`${P}g`, x, y) + an(P, 'glisse', use(`${P}${q === 't' ? 'c' : 'e'}`, x, y + 3, 0.700)), ` data-g="${m}-${e}:${q}"`); });
    s += on(VS.filter((v) => touche(L, v)), an(P, 'pop', use(`${P}n`, X(x0 + 520), y - 6, 0.740)), ` data-n="${m}"`); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => ecoutesOf(v).mots, (v) => ecoutesOf(v).enfant, (v) => ecoutesOf(v).minutes], [BERRY, BLEU, INK], (v, i) => (i === 0 ? `${v} / ${ecoutesOf(EC.min).sur}` : v));
  const mini = (id) => put(0, 0, `<use href="#${P}g"/>` + put(0, 3, `<use href="#${P}${id}"/>`, 0.700), 0.940);
  return s + legend(c, yL, [[[mini('e'), 36, t.key[0]], [mini('c'), 36, t.key[1]]], [[put(0, 0, VIDE(ETOILE, CUIVRE3, 3.400), 0.660), 36, t.key[2]], [put(0, -6, NOEUD, 0.900), 30, t.key[3]]]], t.foot) + close(css, P);
}

// ── 3. two hundred and forty biscuits, five criteria ──────────────────────
export function criteres(t, rtl, st0 = CRIT_DEF) {
  const c = ctx(rtl); const P = 'ep3'; const css = [base(P)]; const on = makerT(P, css, st0); const X = c.X;
  const yC = YC + 112; const hC = 196; const yA = yC + hC + 30; const rh = 54; const hA = 12 * rh + 48; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46;
  const petits = Object.entries(FORME).map(([k, d]) => `<g id="${P}${k}">${shape(d, PATE, ` stroke="${DORE}" stroke-width="6" stroke-linejoin="round"`)}${k === 'k' ? disc(0, 2, 7, CUIVRE) : ''}</g><path id="${P}x${k}" d="${d}" fill="none" stroke="${TOLE2}" stroke-width="5" stroke-dasharray="11 11" stroke-linejoin="round"/>`).join('');
  let s = sheet(P, c, H, t, petits) + title(P, c, t); const par = (n) => ETATS3.filter((st) => criteresOf(st).n === n); s += nomRuban(c, on, span(0, 5).map((n) => [par(n), t.nom(n)]), YC);
  // the five criteria: a cutter hanging on its card when ticked, an empty outline when not
  CRITERES.forEach((k, i) => { const w = 208; const x = 40 + i * 228; const cx = x + w / 2; s += carte(c, x, yC, w, hC) + t.cols[k].map((q, j) => mid(c, cx, yC + 46 + j * 42, q, w - 6, { size: 33 })).join('') + on({ [k]: true }, an(P, 'presse', put(X(cx), yC + 146, CUTTER([ETOILE, LUNE, FEUILLE, POISSON, GOUTTE][i]), 0.720)), ` data-c="${k}:1"`) + on({ [k]: false }, put(X(cx), yC + 146, VIDE([ETOILE, LUNE, FEUILLE, POISSON, GOUTTE][i], BOIS2, 3.400), 0.720), ` data-c="${k}:0"`); });
  // one group for each set of criteria a word fails: it stays while none of them is ticked
  s += plaque(c, 40, yA, 1120, hA); const pos = (i) => [X(60 + (i % 20 + 0.5) * 54), yA + 24 + (Math.floor(i / 20) + 0.5) * rh];
  uniq(CATALOGUE, (w) => rates(w).join()).forEach((z) => { const W = CATALOGUE.filter((w) => rates(w).join() === z); const L = z ? z.split(',') : []; const dessin = (pre) => W.map((w) => use(`${P}${pre}${w.son}`, ...pos(w.i), 0.450, ((w.i * 37) % 40) - 20)).join('');
    if (!L.length) s += `<g data-tous="${W.map((w) => w.i).join()}">${dessin('')}</g>`; else s += on(Object.fromEntries(L.map((k) => [k, false])), dessin(''), ` data-reste="${W.map((w) => w.i).join()}"`) + on(L.map((k) => ({ [k]: true })), dessin('x'), ` data-parti="${W.map((w) => w.i).join()}"`); });
  s += tiles(c, P, on, yX, t.box, ETATS3, [(st) => criteresOf(st).reste, (st) => criteresOf(st).ecartes, (st) => criteresOf(st).n], [BERRY, INK, BLEU], (v, i) => (i === 2 ? `${v} / 5` : v));
  const K = (id, k) => put(0, 0, `<use href="#${P}${id}"/>`, k); const vide = `<path d="${ETOILE}" fill="none" stroke="${TOLE3}" stroke-width="5" stroke-dasharray="11 11"/>`;
  return s + legend(c, yL, [[[K('k', 0.640), 34, t.key[0]], [put(-26, 0, K('s', 0.560)) + put(26, 0, K('f', 0.560)), 50, t.key[1]], [put(0, 0, vide, 0.640), 34, t.key[2]]]], t.foot) + close(css, P);
}

// ── 4. a ruler, a cutter that moves away, flour in between ────────────────
export function distance(t, rtl, v0 = DI.def) {
  const c = ctx(rtl); const g = t.l; const P = 'ep4'; const css = [base(P)]; const VS = span(DI.min, DI.max, DI.step); const on = maker(P, css, 'data-v', v0); const X = c.X;
  const yA = YC + 112; const hA = 356; const yB = yA + hA + 30; const hB = 262; const yM = yB + hB + 30; const hM = 190; const yX = yM + hM + 34; const yL = yX + HR + 34; const H = yL + 84 + 46; const px = (d) => 130 + d * 11.8; const ym = yA + 126;
  const bouffee = oval(0, 0, 46, 40, FARINE, ' opacity=".5"') + oval(-24, 18, 34, 28, FARINE, ' opacity=".45"') + oval(26, 14, 36, 30, FARINE, ' opacity=".45"') + oval(6, -24, 30, 24, FARINE, ' opacity=".4"');
  let s = sheet(P, c, H, t, dough(P) + `<g id="${P}b">${bouffee}</g><pattern id="${P}h" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="${FARINE}"/><rect width="7" height="18" fill="${TOLE2}"/></pattern>`) + title(P, c, t) + nomRuban(c, on, VS.map((v) => [v, t.nom(v)]), YC);
  s += plaque(c, 40, yA, 1120, hA) + use(`${P}c`, X(px(0)), ym, 1.150);
  // the received shape sits inside the cutter; the further away, the more flour lies on it
  VS.forEach((d) => { const q = distanceOf(d); const n = d / 10; const x = X(px(d)); const entre = span(1, n).filter((i) => i > 1 || n > 1).map((i) => { const u = px(0) + ((px(d) - px(0)) * i) / (n + 1); return use(`${P}b`, X(u), ym + 22 - (i % 2) * 34, 0.480 + 0.055 * n); }).join('');
    s += on(d, `<g class="${P}-derive">${entre}</g>` + put(x, ym, biscuit(CASSEE), 0.760) + span(1, n - 1).map((i) => disc(x + Math.cos(i * 2.400) * 6 * Math.sqrt(i) * 2, ym + 4 + Math.sin(i * 2.400) * 6 * Math.sqrt(i) * 2, 9, FARINE, ' opacity=".82"')).join('') + an(P, 'pop', put(x, ym, CUTTER(ETOILE), 0.960)), ` data-d="${d}"`) + on(d, shape(`M${r1(x - 14)} ${yA + 200}H${r1(x + 14)}L${r1(x)} ${yA + 222}Z`, CUIVRE2)); });
  s += box(c.RX(80, 1040), yA + 226, 1040, 104, ERABLE, 6, ` stroke="${BOIS2}" stroke-width="3"`) + line(span(0, 16).map((i) => `M${r1(X(px(i * 5)))} ${yA + 228}v${i % 2 ? 16 : 28}`).join(''), INK, 3.400) + [0, ...VS].map((d) => num(c, px(d), yA + 304, d, { size: 40, on: ERABLE })).join('');
  // two bars from zero: the voice received, and the room
  s += carte(c, 40, yB, 1120, hB); const bx = 250; const L = (v) => v * 9.600; const col = (x, w) => c.RX(x, w);
  s += say(c, 72, yB + 94, t.v, 170, { size: 40 }) + say(c, 72, yB + 204, t.p, 170, { size: 40 }) + box(col(bx, 2), yB + 24, 3, 220, INK);
  s += box(col(bx, L(PIECE)), yB + 156, L(PIECE), 72, `url(#${P}h)`, 0, ` stroke="${TOLE}" stroke-width="3"`) + num(c, 1040, yB + 207, `${PIECE.toFixed(1).replace('.', g === 'fr' ? ',' : '.')}`, { size: 50 });
  VS.forEach((d) => { const q = distanceOf(d); s += on(d, box(col(bx, L(q.voix)), yB + 46, L(q.voix), 72, PATE, 0, ` stroke="${DORE}" stroke-width="4"`) + num(c, 1040, yB + 97, dec(g, q.voix), { size: 50, fill: BERRY }), ` data-voix="${q.voix}"`); });
  s += line(`M${r1(X(bx + L(PIECE)))} ${yB + 24}V${yB + 244}`, BLEU, 4, ' stroke-dasharray="10 8"');
  // the sentence the parent reads
  s += planche(c, 40, yM, 1120, hM) + mid(c, 250, yM + 110, t.lit, 360, { size: 40, fill: SOFT, weight: 600, on: ERABLE }) + carte(c, 460, yM + 20, 676, hM - 40);
  uniq(VS, (d) => distanceOf(d).mot).forEach((m) => { s += on(VS.filter((d) => distanceOf(d).mot === m), an(P, 'pop', t.phrase[m].map((q, j) => mid(c, 798, yM + 80 + j * 54, q, 650, { size: 44, fill: m === 'bon' ? BLEU : BERRY })).join('')), ` data-mot="${m}"`); });
  s += tiles(c, P, on, yX, t.box, VS, [(d) => `${signe(distanceOf(d).c)}${dec(g, distanceOf(d).c)}`, (d) => dec(g, distanceOf(d).voix), (d) => dec(g, distanceOf(d).ecart)], [INK, BERRY, BLEU]);
  return s + carte(c, 40, yL, 1120, 84, ERABLE) + mid(c, 600, yL + 54, t.foot, 1100, { fill: SOFT, weight: 600, on: ERABLE, size: rtl ? 34 : 32 }) + close(css, P);
}

// ── 5. jars, spoons and ribbons ───────────────────────────────────────────
export function bocaux(t, rtl, k0 = CIR_DEF) {
  const c = ctx(rtl); const P = 'ep5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X;
  const yA = YC + 112; const rh = 300; const hA = 84 + 2 * rh + 16; const yB = yA + hA + 30; const hB = 360; const yX = yB + hB + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46;
  let s = sheet(P, c, H, t, `<g id="${P}j">${BOCAL(P)}</g><g id="${P}n">${NOEUD}</g><g id="${P}s">${CUILLERE}</g>`) + title(P, c, t) + nomRuban(c, on, CIRCUITS.map((k) => [k, t.nom[k]]), YC);
  // places: a row of three, or two rows of three
  s += planche(c, 40, yA, 1120, hA) + mid(c, 600, yA + 58, t.ou, 1040, { size: 40, on: ERABLE }) + planche(c, 40, yB, 1120, hB) + mid(c, 600, yB + 58, t.gens, 1040, { size: 40, on: ERABLE });
  CIRCUITS.forEach((k) => { const q = CARTE[k]; const n = q.lieux.length; const rows = Math.ceil(n / 3); let o = '';
    q.lieux.forEach((l, i) => { const r = Math.floor(i / 3); const m = Math.min(3, n - r * 3); const x = 600 + ((i % 3) - (m - 1) / 2) * 362; const un = rows === 1; const y = yA + 84 + (un ? 0 : r * rh); const k2 = un ? 2.150 : 1; const yj = un ? y + 230 : y + 108; o += `<g data-l="${l}">${an(P, 'pop', use(`${P}j`, X(x), yj, k2))}${q.demander.includes(l) ? `<g data-s="${l}">${use(`${P}n`, X(x), yj - 42 * k2, k2)}</g>` : ''}${t.lieu[l].map((w, j) => mid(c, x, (un ? y + 446 : y + 224) + j * (un ? 46 : 40), w, 356, { size: un && !rtl ? 38 : 34, on: ERABLE })).join('')}</g>`; });
    q.gens.forEach((p, i) => { const w = Math.min(290, 1080 / q.gens.length); const x = 600 + (i - (q.gens.length - 1) / 2) * w; o += `<g data-p="${p}">${an(P, 'glisse', use(`${P}s`, X(x), yB + 166))}${t.qui[p].map((z, j) => mid(c, x, yB + 286 + j * 42, z, w + 20, { size: 33, on: ERABLE })).join('')}</g>`; });
    s += on(k, o); });
  s += tiles(c, P, on, yX, t.box, CIRCUITS, [(k) => circuit(k).lieux, (k) => circuit(k).gens, (k) => circuit(k).demandes], [INK, BLEU, BERRY]);
  return s + legend(c, yL, [[[put(0, 4, `<use href="#${P}j"/>`, 0.460), 30, t.key[0]], [put(0, 2, CUILLERE, 0.560), 20, t.key[1]], [put(0, -6, NOEUD, 0.900), 30, t.key[2]]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const bravoControls = choice('bravo', QUI, QUI_DEF);
export const ecoutesControls = range('ecoutes', EC);
export const distanceControls = range('distance', DI);
export const bocauxControls = choice('bocaux', CIRCUITS, CIR_DEF);
export const criteresControls = (locale) => { const q = of(locale, 'criteres'); return { type: 'toggles', label: q.label, options: CRITERES.map((value) => ({ value, label: q.options[value], on: !!CRIT_DEF[value] })), readout: q.say }; };
