// Bespoke animated figures for the 2027 post "Application météo" (putting the weather inside a company's own application).
// One world: paper kites over a hill. Hand-made kites of tissue paper and split bamboo, long tails with bows, taut strings running down to wooden reels
// planted in the grass, a sky painted in flat bands like gouache, rounded hills, soft paper clouds, a windsock, wooden pegs, paper tags tied to the strings.
// A job is a kite. Done in the dry = a kite flying with its tail spread; caught by rain = a torn sail under a cloud; moved for nothing = a kite lying flat on
// the grass under the sun; rain avoided = a kite folded under a wooden shelter; a message = a paper tag on a string. States differ by their drawing, never by colour alone.
//  coverArt():   the cover; one big kite with a sun on its sail, and a small cloud that rains on an open roof.
//  fenetre():    reader-driven choice (data-choice): four screens for one Wednesday, and what happened on the hill.
//  seuil():      reader-driven range (data-v, chance of rain): 60 kites in nine columns, a bamboo pole, four results.
//  conditions(): reader-driven toggles (data-t-*): five kites and 20 pegs.
//  preavis():    reader-driven range (data-v, 1 to 6, a rank in the lead times): a string of hours and 24 jobs.
//  demandes():   reader-driven choice (data-choice): 50 reels, 12 sites, the service in its cloud, requests hour by hour.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a cream paper
// tag or a wooden board, never on a string, a tail, a cloud edge or a kite. Animation is CSS only. A reader-driven state only switches when the SVG sits inside
// the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, HEURES, DEBUT, FIN, PLUIE, LIMITE, CRENEAU, RISQUE, VUES, VUE_DEF, PARTIES, vue, PALIERS, SE, seuil as seuilOf,
  CONDITIONS, CON_DEF, TRAVAUX, ARRETS, annonce, conditions as conditionsOf, ETATS3, AVANCES, AV, TRAVAUX4, etatAlerte, preavis as preavisOf, TEL, SITES, PLANS, PLA_DEF, parHeure, demandes as demandesOf,
} from './cerfs-volants-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#232E5C'; const SOFT = '#474A5E'; const RUST = '#963810'; const LEAF = '#2A5A2C';
const CREAM = '#FCF5E3'; const CREAM2 = '#F1E3C0'; const EDGE = '#C9B27C'; const PERSI = '#E8703A'; const PERSI2 = '#F4A36F'; const GREEN = '#5E9A52'; const GREEN2 = '#8DBB76'; const GREEN3 = '#3E7338'; const INDIGO = '#3B4A8C'; const INDIGO2 = '#7C8AC0';
const BAM = '#C4943C'; const BAM2 = '#7E5A1E'; const WOOD = '#6B4423'; const WOOD2 = '#8F6136'; const WOOD3 = '#452A13'; const SKY = ['#A9D0E2', '#BCDBE8', '#CFE5EC', '#E1EDEA', '#F1EFDC']; const CLOUD = '#FFFFFF'; const CLOUD2 = '#9DB3C4'; const SUN = '#F2B53A'; const SHADE = '#5B7C8C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CREAM, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = CREAM, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-vole{animation:${P}-vole 3.2s ease-in-out infinite alternate}@keyframes ${P}-vole{0%{transform:translate(0,3px)}100%{transform:translate(0,-4px)}}.${P}-goutte{animation:${P}-goutte .7s linear infinite}@keyframes ${P}-goutte{0%{transform:translate(0,-7px);opacity:.3}50%{opacity:1}100%{transform:translate(0,7px);opacity:.3}}.${P}-file{animation:${P}-file 7s linear infinite}@keyframes ${P}-file{0%{transform:none}75%,100%{transform:translate(520px,-26px)}}.${P}-elif{animation:${P}-elif 7s linear infinite}@keyframes ${P}-elif{0%{transform:none}75%,100%{transform:translate(-520px,-26px)}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-monte{0%{opacity:.2;transform:translate(0,26px)}100%{opacity:1;transform:none}}@keyframes ${P}-tombe{0%{opacity:.2;transform:translate(0,-18px)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-vole,svg .${P}-goutte,svg .${P}-file,svg .${P}-elif,svg .${P}-pop,svg .${P}-monte,svg .${P}-tombe{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', monte: '.45s', tombe: '.35s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a kite rises, a torn sail drops, a number settles
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── paper, bamboo, grass ──────────────────────────────────────────────────
const SAIL = 'M0-34L23-8L0 26L-23-8Z';
// a sail in two papers on its bamboo cross, without the tail
const voile = (a, b) => shape(SAIL, a) + shape('M0-34L23-8L0 26Z', b) + line('M0-34V26M-23-8H23', BAM2, 2.2) + `<path d="${SAIL}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
const noeud = (x, y, r, col) => put(x, y, shape('M0 0L-8-5V5ZM0 0L8-5V5Z', col, ` stroke="${INK}" stroke-width="1"`), 1, r);
const queue = line('M0 26Q9 33 1 39T4 50', INK, 2) + noeud(5, 33, 20, PERSI) + noeud(0, 42, -15, INDIGO);
const CIELS = { soleil: disc(0, 0, 11, SUN, ` stroke="${RUST}" stroke-width="1.6"`) + line(span(0, 7).map((i) => { const a = (i * Math.PI) / 4; return `M${r1(Math.cos(a) * 14)} ${r1(Math.sin(a) * 14)}L${r1(Math.cos(a) * 19)} ${r1(Math.sin(a) * 19)}`; }).join(''), RUST, 2.4) };
const NUAGE = 'M-26 8Q-36 8-36-1Q-36-10-26-10Q-23-22-9-21Q2-29 13-20Q27-21 28-9Q37-8 36 0Q35 8 26 8Z';
const nuage = (fill = CLOUD) => shape(NUAGE, CLOUD2, ' transform="translate(2 4)" opacity=".55"') + shape(NUAGE, fill, ` stroke="${CLOUD2}" stroke-width="2"`);
const gouttes = (n, w, h = 12) => line(span(0, n - 1).map((i) => { const x = r1(-w / 2 + (i * w) / Math.max(1, n - 1)); return `M${x} ${i % 2 ? 5 : 0}l-3 ${h}`; }).join(''), INDIGO, 3);
const HERBE = line('M-32 36Q0 31 32 36M-26 35l-3-8M-20 34l1-9M20 34l2-9M27 35l4-7', GREEN3, 2.6);
// the four fates of a job day
const SEC = put(0, -3, voile(PERSI, PERSI2) + queue);
const PRIS = put(-2, -28, nuage('#DCE5EC') + put(0, 12, gouttes(5, 42, 9)), 0.78) + put(2, 20, shape('M0-26L21-4L8 6L13 10L0 24L-9 12L-3 7L-19-2L-8-12L-4-6Z', PERSI2, ` stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + line('M0-26V24M-22-4H21', BAM2, 2.6) + line('M0 24Q-8 28-14 24', INK, 2), 0.92, 24);
const RIEN = put(15, -24, CIELS.soleil, 0.72) + HERBE + put(0, 19, shape('M-30 4L-6-7L29 1L4 13Z', PERSI2, ` stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + shape('M-30 4L29 1L4 13Z', PERSI) + line('M-30 4L29 1M-6-7L4 13', BAM2, 2.2) + `<path d="M-30 4L-6-7L29 1L4 13Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`);
const EVITE = put(0, -30, gouttes(6, 52, 8)) + shape('M-35-8L0-22L35-8L32-1L0-14L-32-1Z', WOOD2, ` stroke="${WOOD3}" stroke-width="1.8" stroke-linejoin="round"`) + line('M-25-3V36M25-3V36', WOOD, 5) + line('M-32 37H32', GREEN3, 3) + put(0, 15, shape('M-5-20L6-20L4 18L-3 18Z', PERSI, ` stroke="${INK}" stroke-width="1.8"`) + line('M0-23V21', BAM2, 2.4) + line('M-8-6H9M-7 7H8', INDIGO, 3.4), 1, 14);
const MINI = { sec: SEC, pris: PRIS, rien: RIEN, evite: EVITE };
// a paper tag tied to a string by its hole, and the same tag on the ground, creased
const ETIQ = shape('M-9-13L0-20L9-13V16H-9Z', CREAM, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + disc(0, -12, 2.6, INK) + line('M-4-2H5M-4 5H5M-4 11H2', INK, 2);
const FROISSEE = shape('M-16 2L-7-7L2-3L12-9L17 2L8 9L-1 5L-11 10Z', CREAM2, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + line('M-7-7L-1 5M12-9L8 9', INK, 1.6);
// a wooden reel planted in the grass
const BOBINE = box(-2.5, 4, 5, 20, WOOD3) + box(-12, -9, 24, 5, WOOD, 2) + box(-12, 6, 24, 5, WOOD, 2) + box(-8, -4, 16, 10, CREAM2, 1) + line('M-8-1H8M-8 3H8', BAM2, 1.8);
const PIQUET = shape('M-6-30H6V20L0 34L-6 20Z', WOOD2, ` stroke="${WOOD3}" stroke-width="2" stroke-linejoin="round"`) + box(-8, -34, 16, 8, WOOD, 2);
// one small drawing for each condition
const SIGNE = {
  pluie: put(0, -5, nuage(), 0.62) + put(0, 6, gouttes(4, 26, 9)),
  rafale: box(-20, -20, 4, 40, BAM2, 1) + shape('M-16-17L18-10V4L-16 6Z', CREAM, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + shape('M-7-15.200L2-13.400V5L-7 5.500ZM10-11.600L18-10V4L10 4.500Z', PERSI),
  chaleur: put(0, 0, CIELS.soleil, 1.05),
  froid: line('M0-18V18M-16-9L16 9M16-9L-16 9M-5-15L0-10L5-15M-5 15L0 10L5 15M-16-3L-10-6L-11-13M16 3L10 6L11 13M16-3L10-6L11-13M-16 3L-10 6L-11 13', INDIGO, 3),
  sable: line('M-20-8Q-10-16 0-8T20-8M-20 2Q-10-6 0 2T20 2M-20 12Q-10 4 0 12T20 12', BAM2, 3.4) + [[-12, -17], [6, -16], [15, 17], [-6, 18]].map(([x, y]) => disc(x, y, 2, BAM2)).join(''),
};
const minis = (P, L) => L.map((k) => `<g id="${P}m-${k}">${MINI[k]}</g>`).join('');
const use = (id, x, y, k = 1) => (k === 1 ? `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>` : `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)}) scale(${k})"/>`);

// a sheet of cream paper with cut corners and two eyelets
const papier = (c, x, y, w, h, eye = true) => { const X = c.RX(x, w); const k = 18; const d = `M${r1(X + k)} ${r1(y)}H${r1(X + w - k)}L${r1(X + w)} ${r1(y + k)}V${r1(y + h - k)}L${r1(X + w - k)} ${r1(y + h)}H${r1(X + k)}L${r1(X)} ${r1(y + h - k)}V${r1(y + k)}Z`; return shape(d, SHADE, ' transform="translate(3 6)" opacity=".4"') + shape(d, CREAM, ` stroke="${EDGE}" stroke-width="2.4" stroke-linejoin="round"`) + (eye ? [X + 24, X + w - 24].map((q) => disc(q, y + 24, 7, CREAM2, ` stroke="${BAM2}" stroke-width="2.6"`)).join('') : ''); };
// a painted wooden board, two pegs
const planche = (c, x, y, w, h, clous = true) => { const X = c.RX(x, w); return box(X + 3, y + 5, w, h, SHADE, 8, ' opacity=".4"') + box(X, y, w, h, WOOD, 8) + box(X, y, w, 5, WOOD2, 3) + (clous ? [X + 18, X + w - 18].map((q) => disc(q, y + h / 2, 5, BAM)).join('') : ''); };
const petit = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 2, y + 3, w, h, SHADE, 5, ' opacity=".4"') + box(X, y, w, h, CREAM, 5, ` stroke="${EDGE}" stroke-width="2"`); };
const colline = (y, a, b, col) => shape(`M0 ${r1(y + 40)}Q${a} ${r1(y - 34)} ${b} ${r1(y + 20)}T1200 ${r1(y + 4)}V4000H0Z`, col);
const ciel = (H) => SKY.map((f, i) => (i ? shape(`M0 ${r1((H * i) / 5 + 8)}Q300 ${r1((H * i) / 5 - 16)} 620 ${r1((H * i) / 5 + 6)}T1200 ${r1((H * i) / 5 - 6)}V${H}H0Z`, f) : box(0, 0, 1200, H, f))).join('');

const Y0 = 92; const HT = 196; const YC = Y0 + HT + 24;
// every figure: the painted sky, the hills at the foot, and at the top a string on which a tag climbs towards a kite
const fil = (P, c) => { const m = c.rtl ? -1 : 1; const X = c.X; return line(`M${X(0)} 84L${X(1080)} 30`, INK, 2.4) + put(X(1116), 44, `<g class="${P}-vole">${put(0, 0, voile(PERSI, PERSI2), 1, 74 * m)}</g>`) + put(X(330), 62, `<g class="${P}-${c.rtl ? 'elif' : 'file'}">${put(0, 2, ETIQ, 1)}</g>`) + put(X(170), 34, nuage(), 0.9); };
const sheet = (P, c, H, t, defs = '', loin = '') => `${open(H, t.title, t.alt)}<defs>${defs}</defs>${ciel(H)}${loin}${loin ? '' : colline(H - 190, 320, 660, GREEN2)}${colline(H - 130, 220, 520, loin ? GREEN3 : GREEN)}${fil(P, c)}`;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return papier(c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 72, t.title, 1020, { size: 54, weight: 800 }) + mid(c, 600, Y0 + 122, a, 1090, { fill: SOFT, weight: 600 }) + mid(c, 600, Y0 + 168, b, 700, { fill: RUST }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend, one or two rows of [drawing centred on 0 0, half-width, word], then one sentence
const legH = (rows) => 62 + rows * 92;
const legend = (c, y, rows, foot) => { let s = papier(c, 40, y, 1120, legH(rows.length), false); rows.forEach((L, r) => { const W = L.map(([, h, w]) => 2 * h + 16 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(90, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && (gap < 30 || all > 1060)) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 56 + r * 92, d) + say(c, x + 2 * h + 16, y + 68 + r * 92, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + legH(rows.length) - 18, foot, 1090, { fill: SOFT, weight: 600 }); };
// results: paper tags hanging from a bamboo rail
const HR = 236;
const rail = (y) => box(40, y, 1120, 11, BAM, 5);
const fiche = (c, x, y, w, L) => line(`M${c.X(x + w / 2)} ${y + 6}V${y + 44}`, INK, 2.4) + papier(c, x, y + 30, w, HR - 30, false) + disc(c.X(x + w / 2), y + 44, 5.5, CREAM2, ` stroke="${BAM2}" stroke-width="2.4"`) + L.map((q, j) => mid(c, x + w / 2, y + 90 + j * 38, q, w - 24, { fill: SOFT, weight: 600, size: w < 300 ? 33 : 34 })).join('');
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = () => 76) => { const n = gets.length; const gap = n === 4 ? 16 : 20; const w = (1120 - gap * (n - 1)) / n; return rail(y) + gets.map((g, i) => { const x = 40 + i * (w + gap); return fiche(c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 210, show(v, i), { size: size(i, v), fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };
const nomPlanche = (c, on, keys, nom, y, size = 38) => planche(c, 40, y, 1120, 78) + keys.map((k) => on(k, mid(c, 600, y + 52, typeof nom === 'function' ? nom(k) : nom[k], 1040, { size, on: WOOD, fill: CREAM }))).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cv0'; const H = 670; const X = c.X; const m = rtl ? -1 : 1;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}${ciel(H)}${put(X(700), 78, nuage(), 1.5)}${put(X(1130), 300, nuage(), 1.1)}${colline(H - 190, 320, 660, GREEN2)}${colline(H - 110, 220, 520, GREEN)}`;
  // the string, the tail and the kite: a sun painted on the sail
  s += line(`M${X(900)} 196Q${X(770)} 400 ${X(700)} 606`, INK, 3) + put(X(700), 612, BOBINE, 1.9) + put(X(792), 388, ETIQ, 1.5, 14 * m);
  const big = shape('M0-170L118-40L0 150L-118-40Z', PERSI) + shape('M0-170L118-40L0 150Z', PERSI2) + shape('M0-170L118-40H0Z', '#F8CFA6') + line('M0-170V150M-118-40H118', BAM2, 7) + `<path d="M0-170L118-40L0 150L-118-40Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + put(0, -36, disc(0, 0, 24, CREAM) + CIELS.soleil, 2.2) + line('M0 150Q46 190 6 226T30 300', INK, 4) + put(24, 184, noeud(0, 0, 20, INDIGO), 3) + put(8, 228, noeud(0, 0, -20, GREEN3), 3) + put(28, 276, noeud(0, 0, 10, PERSI), 3);
  s += put(X(914), 196, `<g class="${P}-vole">${put(0, 0, big, 1, 14 * m)}</g>`);
  // the flat roof, open between two pegs, and one small cloud just above it
  const bx = X(1066); s += box(bx - 104, 540, 208, 130, CREAM2) + box(bx - 104, 540, 208, 130, 'none', 0, ` stroke="${INK}" stroke-width="3.4"`) + box(bx - 114, 524, 228, 20, WOOD2, 3, ` stroke="${WOOD3}" stroke-width="2.4"`) + box(bx - 46, 520, 92, 26, WOOD3, 2) + line(`M${bx - 46} 522l16 20M${bx - 20} 522l16 20M${bx + 6} 522l16 20M${bx + 30} 522l14 18`, BAM, 4) + [-76, 24].map((q) => box(bx + q, 578, 52, 58, INDIGO2, 2, ` stroke="${INK}" stroke-width="3"`)).join('');
  s += put(bx, 446, `<g class="${P}-goutte">${put(0, 22, gouttes(6, 62, 15), 1.5)}</g>` + nuage('#E3EAF0'), 1.25) + put(bx - 62, 512, PIQUET, 0.62) + put(bx + 62, 512, PIQUET, 0.62);
  s += papier(c, 40, 44, 590, 582) + say(c, 84, 126, t.eyebrow, 480, { size: 32, fill: SOFT }); const step = rtl ? 126 : 104;
  t.title.forEach((l, i) => { s += say(c, 80, (rtl ? 276 : 262) + i * step, l, 536, { size: t.titleSize, weight: 800 }); });
  s += say(c, 84, 476, t.subtitle[0], 510, { size: 40 }) + say(c, 84, 530, t.subtitle[1], 510, { size: 40, fill: RUST }) + say(c, 84, 592, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. one Wednesday, four screens ────────────────────────────────────────
// the emblem painted on a sail: a sun, a sun and its cloud, rain, the moon
const EMB = { soleil: CIELS.soleil, mi: put(-4, -4, CIELS.soleil) + put(8, 9, nuage(), 0.52), pluie: put(0, -4, nuage('#DCE5EC'), 0.62) + put(0, 6, gouttes(4, 26, 9)), lune: shape('M4-13A13 13 0 1 0 12 7A11 11 0 0 1 4-13Z', CREAM, ` stroke="${INK}" stroke-width="2"`) };
const emblemeH = (h) => (HEURES[h] >= LIMITE ? 'pluie' : HEURES[h] ? 'mi' : h < 6 || h > 19 ? 'lune' : 'soleil');
const affiche = (e, k) => shape('M0-44L36-4L0 42L-36-4Z', e === 'lune' ? INDIGO2 : e === 'pluie' ? '#B9CAD8' : CREAM2, ` stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) + line('M0-44V-22M0 20V42M-36-4H-24M24-4H36', BAM2, 2.4) + put(0, -3, EMB[e], 0.95) + (k ? line('M0 42Q10 50 2 57T5 70', INK, 2.2) + noeud(6, 50, 20, PERSI) + noeud(2, 61, -15, INDIGO) : '');
const FANION = line('M0 34V-34', BAM2, 5) + shape('M2-33L36-21L2-9Z', PERSI, ` stroke="${INK}" stroke-width="2" stroke-linejoin="round"`);
export function fenetre(t, rtl, k0 = VUE_DEF) {
  const c = ctx(rtl); const P = 'cv1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const yE = YC + 104; const hE = 400; const yD = yE + hE + 22; const yB = yD + 104; const hB = 420; const yX = yB + hB + 30; const yL = yX + HR + 28; const H = yL + legH(1) + 60;
  let s = sheet(P, c, H, t) + title(P, c, t) + nomPlanche(c, on, VUES, t.nom, YC);
  // the screen: a bamboo frame, open on the sky
  s += box(40, yE, 1120, hE, SKY[1], 6) + shape(`M40 ${yE + 300}Q340 ${yE + 262} 640 ${yE + 300}T1160 ${yE + 280}V${yE + hE}H40Z`, SKY[3]) + `<rect x="40" y="${yE}" width="1120" height="${hE}" rx="6" fill="none" stroke="${BAM2}" stroke-width="13"/><rect x="40" y="${yE}" width="1120" height="${hE}" rx="6" fill="none" stroke="${BAM}" stroke-width="7"/>`;
  s += on('jour', put(X(360), yE + 176, `<g class="${P}-vole">${affiche('mi', true)}</g>`, 2.9) + papier(c, 600, yE + 74, 440, 252, false) + [[t.jour[0], INK, 46], [t.jour[1], SOFT, 40]].map(([q, f, z], i) => mid(c, 820, yE + 142 + i * 62, q, 410, { size: z, fill: f })).join('') + num(c, 820, yE + 284, t.jour[2], { size: 64, fill: RUST }), ' data-ecran="1"');
  s += on('moments', PARTIES.map((q, i) => { const x = 226 + i * 374; return put(X(x), yE + 146, affiche(q.p >= LIMITE ? 'pluie' : 'soleil', true), 1.9) + petit(c, x - 140, yE + 292, 280, 86) + mid(c, x - 36, yE + 348, t.parties[i], 186, { size: 32 }) + num(c, x + 102, yE + 348, q.p, { size: 42, fill: q.p ? RUST : SOFT }); }).join(''), ` data-ecran="${PARTIES.length}"`);
  const cw = 1064 / 24; const xh = (h) => 68 + (h + 0.5) * cw;
  s += on('heures', petit(c, 62, yE + 22, 1076, 100) + mid(c, 600, yE + 58, t.hl, 600, { size: 32, weight: 600, fill: SOFT }) + span(0, 23).map((h) => num(c, xh(h), yE + 106, h, { size: 32, weight: 600 })).join('') + span(0, 23).map((h) => put(X(xh(h)), yE + 196, affiche(emblemeH(h), false), 0.62)).join('') + RISQUE.map((h) => put(X(xh(h)), yE + 148, shape('M-9-10H9L0 5Z', RUST))).join('') + petit(c, 62, yE + 262, 1076, 106) + HEURES.map((p, h) => num(c, xh(h), yE + 304, p, { size: 33, fill: p >= LIMITE ? RUST : SOFT, weight: p >= LIMITE ? 800 : 600 })).join('') + mid(c, 600, yE + 350, t.pl, 800, { size: 32, weight: 600, fill: SOFT }), ` data-ecran="${HEURES.length}"`);
  s += on('fenetre', petit(c, 180, yE + 18, 840, 56) + mid(c, 600, yE + 58, t.limite, 800, { size: 36, fill: RUST }) + CRENEAU.map((h, i) => { const x = 145 + i * 182; const r = RISQUE.includes(h); return put(X(x), yE + 168, affiche(emblemeH(h), false), 1.45) + (r ? put(X(x + 66), yE + 132, put(0, 0, FANION, 1)) : '') + petit(c, x - 80, yE + 250, 160, 122) + num(c, x, yE + 294, t.h(h), { size: 36, fill: SOFT, weight: 600 }) + num(c, x, yE + 354, `${HEURES[h]}${rtl || t.l === 'en' ? '' : '\u00a0'}%`, { size: 48, fill: r ? RUST : INK }); }).join(''), ` data-ecran="${CRENEAU.length}"`);
  // what the screen lets the person say
  s += planche(c, 40, yD, 1120, 78) + VUES.map((k) => on(k, mid(c, 600, yD + 52, t.dit[k], 1040, { on: WOOD, fill: CREAM, size: 38 }), ` data-dit="${k}"`)).join('');
  // what happened: a day from left to right, the hill, the roof between its two pegs, one hour of rain
  const xb = (h) => 40 + (h / 24) * 1120; const R = (a, b, y, h, f, e = '') => box(c.RX(xb(a), xb(b) - xb(a)), y, xb(b) - xb(a), h, f, 0, e);
  s += `<clipPath id="${P}B"><rect x="40" y="${yB}" width="1120" height="${hB}" rx="12"/></clipPath><g clip-path="url(#${P}B)">` + R(0, 24, yB, hB, SKY[2]) + R(0, 5, yB, hB, INDIGO) + R(5, 6.5, yB, hB, INDIGO2) + R(19, 20.5, yB, hB, INDIGO2) + R(20.5, 24, yB, hB, INDIGO) + put(X(xb(2.4)), yB + 160, EMB.lune, 2.4) + put(X(xb(22.4)), yB + 160, [[-20, -24], [18, 6], [-10, 26]].map(([x, y]) => disc(x, y, 3.4, CREAM)).join('')) + put(X(xb(7.8)), yB + 170, CIELS.soleil, 2) + put(X(xb(17)), yB + 170, CIELS.soleil, 2) + shape(`M40 ${yB + 340}Q400 ${yB + 282} 700 ${yB + 318}T1160 ${yB + 312}V${yB + hB}H40Z`, GREEN) + '</g>';
  s += R(DEBUT, FIN, yB + 264, 76, CREAM2, ` stroke="${INK}" stroke-width="2.6"`) + R(DEBUT - 0.25, FIN + 0.25, yB + 250, 16, WOOD2, ` stroke="${WOOD3}" stroke-width="2"`) + R(DEBUT + 0.35, FIN - 0.35, yB + 246, 22, WOOD3) + line(span(0, 8).map((i) => `M${r1(X(xb(DEBUT + 0.5 + i * 0.54)))} ${yB + 248}l10 17`).join(''), BAM, 4) + [0, 1, 2, 3].map((i) => box(X(xb(DEBUT + 0.75 + i * 1.32)) - 15, yB + 286, 30, 36, INDIGO2, 2, ` stroke="${INK}" stroke-width="2"`)).join('');
  s += put(X(xb((PLUIE[0] + PLUIE[1]) / 2)), yB + 156, `<g class="${P}-goutte">${put(0, 40, gouttes(5, 40, 20))}</g>` + nuage('#E3EAF0'), 1.18);
  s += [DEBUT, FIN].map((h, i) => put(X(xb(h)), yB + 226, PIQUET, 1) + petit(c, xb(h) - 62 + (i ? 12 : -12), yB + 352, 124, 52) + num(c, xb(h) + (i ? 12 : -12), yB + 390, t.peg[i], { size: 36 })).join('') + planche(c, 170, yB + 18, 860, 64) + mid(c, 600, yB + 62, t.fait, 790, { on: WOOD, fill: CREAM, size: 36 });
  s += tiles(c, P, on, yX, t.box, VUES, [(k) => vue(k).nommees, (k) => vue(k).cases, (k) => vue(k).chercher], [LEAF, INK, RUST], (v, i) => (i ? v : `${v}${t.sur}${RISQUE.length}`));
  return s + legend(c, yL, [[[affiche('soleil', false).replace('M0-44L', 'M0-44L'), 36, t.key[0]], [put(-14, 0, FANION), 24, t.key[1]], [box(-36, -6, 72, 20, WOOD2, 2, ` stroke="${WOOD3}" stroke-width="2"`) + box(-26, -10, 52, 24, WOOD3) + line('M-22-8l12 20M-6-8l12 20M10-8l12 20', BAM, 4), 38, t.key[2]]]], t.foot) + close(css, P);
}

// ── 2. sixty kites and a bamboo pole ──────────────────────────────────────
export function seuil(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'cv2'; const css = [base(P)]; const VS = span(SE.min, SE.max, SE.step); const on = maker(P, css, 'data-v', v0); const X = c.X; const yA = YC + 104; const ch = 92; const hA = 10 * ch + 24; const yX = yA + hA + 150; const yL = yX + HR + 28; const H = yL + legH(2) + 60; const cw = 1120 / 9; const xc = (i) => 40 + (i + 0.5) * cw;
  let s = sheet(P, c, H, t, minis(P, ['sec', 'pris', 'rien', 'evite']), colline(yA + hA - 40, 300, 640, GREEN2)) + title(P, c, t) + nomPlanche(c, on, VS, t.nom, YC);
  // the pole stands between the column that stays and the column that moves; the pale sheet covers the jobs that are moved
  VS.forEach((T) => { const x = 40 + (T / 10) * cw; s += on(T, box(c.RX(x, 1160 - x), yA, 1160 - x, hA, CREAM, 0, ' opacity=".5"') + line(`M${r1(X(x))} ${yA - 4}V${yA + hA}`, BAM2, 11) + line(`M${r1(X(x))} ${yA - 4}V${yA + hA}`, BAM, 6) + put(X(x), yA + 18, shape('M0-18L44-2L0 14Z', PERSI, ` stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"${rtl ? ' transform="scale(-1 1)"' : ''}`)), ` data-mat="${T}"`); });
  PALIERS.forEach(([p, n, r], i) => { const draw = (moved) => an(P, moved ? 'tombe' : 'monte', span(1, n).map((j) => use(`${P}m-${j <= r ? (moved ? 'evite' : 'pris') : moved ? 'rien' : 'sec'}`, X(xc(i)), yA + hA - 58 - (j - 1) * ch)).join('')); const d = (moved) => ` data-col="${p}:${moved ? 1 : 0}:${n}:${r}"`; s += on(VS.filter((T) => p < T), draw(false), d(false)) + on(VS.filter((T) => p >= T), draw(true), d(true)); });
  s += planche(c, 40, yA + hA, 1120, 122) + PALIERS.map(([p], i) => num(c, xc(i), yA + hA + 50, p, { on: WOOD, fill: CREAM, size: 42 })).join('') + mid(c, 600, yA + hA + 102, t.axe, 800, { on: WOOD, fill: CREAM, weight: 600 });
  s += tiles(c, P, on, yX, t.box, VS, [(T) => seuilOf(T).rien, (T) => seuilOf(T).pris, (T) => seuilOf(T).sec, (T) => seuilOf(T).evite], [INK, RUST, LEAF, INK]);
  const K = (z) => use(`${P}m-${z}`, 0, 0, 0.95); return s + legend(c, yL, [[[K('sec'), 26, t.key[0]], [K('pris'), 32, t.key[1]]], [[K('rien'), 32, t.key[2]], [K('evite'), 36, t.key[3]]]], t.foot) + close(css, P);
}

// ── 3. five kites, twenty pegs ────────────────────────────────────────────
const PIQ1 = put(0, 6, PIQUET) + put(0, -6, line('M-7-10Q0-4 7-10', INK, 2.4) + put(13, 10, ETIQ, 1.15, -12));
const PIQ0 = line('M-30 32Q0 27 30 32', GREEN3, 3) + put(0, 20, PIQUET, 0.95, 78) + line('M-20 4Q-10-6 0 4T20 2', INK, 2);
export function conditions(t, rtl, st0 = CON_DEF) {
  const c = ctx(rtl); const P = 'cv3'; const css = [base(P)]; const on = makerT(P, css, st0); const X = c.X; const yV = YC; const hV = 420; const yR = yV + hV + 24; const rh = 150; const hR = 5 * rh + 24; const yM = yR + hR + 24; const yX = yM + 106; const yL = yX + HR + 28; const H = yL + legH(1) + 60; const cw = 224; const x0 = 40;
  let s = sheet(P, c, H, t, `<g id="${P}m-a">${PIQ1}</g><g id="${P}m-b">${PIQ0}</g>${CONDITIONS.map((k) => `<g id="${P}s-${k}">${disc(0, 0, 25, CREAM, ` stroke="${EDGE}" stroke-width="2"`)}${put(0, 0, SIGNE[k], 0.82)}</g>`).join('')}`, colline(yV + 250, 300, 620, GREEN2)) + title(P, c, t);
  CONDITIONS.forEach((g, i) => { const x = X(x0 + (i + 0.5) * cw); const col = [INDIGO2, GREEN2, PERSI, '#B9CAD8', BAM][i]; const aile = shape('M0-78L58-16L0 62L-58-16Z', CREAM2) + shape('M0-78L58-16H0ZM0 62L-58-16H0Z', col) + `<path d="M0-78L58-16L0 62L-58-16Z" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + disc(0, -14, 30, CREAM, ` stroke="${INK}" stroke-width="2"`) + put(0, -14, SIGNE[g], 1);
    s += put(x, yV + 314, BOBINE, 1.5) + on({ [g]: true }, line(`M${x} ${yV + 298}Q${x + 22} ${yV + 220} ${x} ${yV + 156}`, INK, 2.8) + an(P, 'monte', `<g class="${P}-vole">${put(x, yV + 90, aile)}</g>` + put(x + 9, yV + 236, ETIQ, 1.2)), ` data-cv="${g}:1"`) + on({ [g]: false }, put(x, yV + 250, aile, 0.72, 82), ` data-cv="${g}:0"`);
    s += petit(c, x0 + i * cw + 6, yV + 350, cw - 12, 58) + mid(c, x0 + (i + 0.5) * cw, yV + 391, t.nom[g], cw - 24, { weight: 700 }); });
  // the field: a row for each kind of job, a peg for each stoppage, the cause drawn above it
  s += box(40 + 3, yR + 6, 1120, hR, SHADE, 14, ' opacity=".4"') + box(40, yR, 1120, hR, '#DCE8C4', 14, ` stroke="${GREEN3}" stroke-width="3"`);
  TRAVAUX.forEach((ty, r) => { const y = yR + 12 + r * rh; s += (r ? line(`M60 ${y}H1140`, GREEN2, 3) : '') + planche(c, 62, y + 42, 280, 64, false) + mid(c, 202, y + 85, t.travaux[ty], 236, { on: WOOD, fill: CREAM, size: rtl ? 32 : 34 });
    ARRETS.filter((a) => a.t === ty).forEach((a, j) => { const x = X(418 + j * 126); const two = a.causes.length > 1; s += a.causes.map((k, q) => use(`${P}s-${k}`, x + (two ? (q ? 27 : -27) : 0), y + 33)).join('') + on(a.causes.map((g) => ({ [g]: true })), an(P, 'pop', use(`${P}m-a`, x, y + 104)), ` data-arret="${a.i}:1"`) + on(Object.fromEntries(a.causes.map((g) => [g, false])), use(`${P}m-b`, x, y + 100), ` data-arret="${a.i}:0"`); }); });
  const Q = (st) => conditionsOf(st).cibles; s += planche(c, 40, yM, 1120, 78) + uniq(ETATS3, Q).map((v) => on(ETATS3.filter((st) => Q(st) === v), mid(c, 600, yM + 52, t.cible(v), 1040, { on: WOOD, fill: CREAM, size: 38 }), ` data-cible="${v}"`)).join('');
  s += tiles(c, P, on, yX, t.box, ETATS3, [(st) => conditionsOf(st).n, (st) => conditionsOf(st).arrets, (st) => conditionsOf(st).tous], [INK, LEAF, RUST], (v, i) => (i === 0 ? `${v}${t.sur}${CONDITIONS.length}` : i === 1 ? `${v}${t.sur}${ARRETS.length}` : v));
  return s + legend(c, yL, [[[put(0, 0, PIQ1, 0.95), 24, t.key[0]], [put(0, -12, PIQ0), 32, t.key[1]]]], t.foot) + close(css, P);
}

// ── 4. a string of hours, twenty-four jobs ────────────────────────────────
export function preavis(t, rtl, v0 = AV.def) {
  const c = ctx(rtl); const P = 'cv4'; const css = [base(P)]; const VS = span(AV.min, AV.max); const on = maker(P, css, 'data-v', v0); const X = c.X; const yT = YC + 104; const hT = 214; const yR = yT + hT + 24; const rh = 340; const yX = yR + 2 * rh + 58; const yL = yX + HR + 28; const H = yL + legH(1) + 60; const m = rtl ? -1 : 1;
  let s = sheet(P, c, H, t, minis(P, ['sec', 'pris', 'rien']) + `<g id="${P}m-tag">${ETIQ}</g><g id="${P}m-bob">${BOBINE}</g><g id="${P}m-fro">${FROISSEE}</g>`, colline(yR + rh - 64, 300, 640, GREEN2) + colline(yR + 2 * rh - 64, 260, 620, GREEN)) + title(P, c, t) + nomPlanche(c, on, VS, t.nom, YC);
  // the string of hours: 48 h before at one end, the job at the other
  const xt = (v) => 110 + (AV.max - v) * 162; s += line(`M${X(60)} ${yT + 128}Q${X(560)} ${yT + 150} ${X(1086)} ${yT + 108}`, INK, 3) + put(X(1090), yT + 84, voile(PERSI, PERSI2), 1.7, 60 * m) + petit(c, 1012, yT + 150, 148, 56) + mid(c, 1086, yT + 190, t.travail, 138);
  VS.forEach((v) => { const x = xt(v); const y = yT + 134 + (v === 1 ? -12 : v === 2 ? -4 : v === 6 ? -2 : 4); s += disc(X(x), y, 7, WOOD2, ` stroke="${WOOD3}" stroke-width="2"`) + petit(c, x - 56, yT + 158, 112, 54) + num(c, x, yT + 197, t.pas(AVANCES[v - 1]), { size: 36 }) + on(v, an(P, 'monte', put(X(x), y - 46, ETIQ, 2.3)), ` data-heure="${AVANCES[v - 1]}"`); });
  // each job: a reel, a string, a tag somewhere on it, and what the kite became
  TRAVAUX4.forEach((q) => { const x = X(40 + (q.i % 12 + 0.5) * (1120 / 12)); const y = yR + Math.floor(q.i / 12) * rh; s += use(`${P}m-bob`, x, y + 288); uniq(VS, (v) => etatAlerte(q, v)).forEach((e) => { const inner = e === 'utile' ? line(`M${r1(x)} ${y + 278}V${y + 88}`, INK, 2) + an(P, 'monte', use(`${P}m-sec`, x, y + 48) + use(`${P}m-tag`, x, y + 134)) : e === 'tard' ? line(`M${r1(x)} ${y + 278}V${y + 88}`, INK, 2, ' stroke-dasharray="9 7"') + use(`${P}m-pris`, x, y + 50) + an(P, 'tombe', use(`${P}m-tag`, x, y + 226)) : line(`M${r1(x)} ${y + 278}q-26-22-10-38t14-34`, INK, 2) + use(`${P}m-rien`, x, y + 158) + an(P, 'tombe', use(`${P}m-fro`, x, y + 250)); s += on(VS.filter((v) => etatAlerte(q, v) === e), inner, ` data-job="${q.i}:${e}"`); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => preavisOf(v).temps, (v) => preavisOf(v).contredites, (v) => preavisOf(v).utiles], [INK, RUST, LEAF]);
  const tag = put(38, 4, ETIQ, 1.05); return s + legend(c, yL, [[[put(-14, 0, use(`${P}m-sec`, 0, 0, 0.9) + tag), 42, t.key[0]], [put(-10, 0, use(`${P}m-pris`, 0, 0, 0.9) + put(40, 14, ETIQ, 1.05)), 46, t.key[1]], [put(-12, 0, use(`${P}m-rien`, 0, 0, 0.9) + put(44, 16, FROISSEE)), 50, t.key[2]]]], t.foot) + close(css, P);
}

// ── 5. fifty reels, twelve sites, one cloud ───────────────────────────────
export function demandes(t, rtl, k0 = PLA_DEF) {
  const c = ctx(rtl); const P = 'cv5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const yA = YC + 104; const hA = 760; const yB = yA + hA + 24; const hB = 346; const yX = yB + hB + 30; const yL = yX + HR + 28; const H = yL + 78 + 60;
  let s = sheet(P, c, H, t, `<g id="${P}m-bob">${BOBINE}</g><g id="${P}m-tag">${ETIQ}</g>`, colline(yA + 430, 320, 660, GREEN2) + colline(yA + 560, 260, 560, GREEN)) + title(P, c, t) + nomPlanche(c, on, PLANS, t.nom, YC);
  const tel = span(0, TEL - 1).map((i) => [84 + (i % 10) * 62, yA + 500 + Math.floor(i / 10) * 52]); const sit = span(0, SITES - 1).map((i) => [790 + (i % 4) * 106, yA + 498 + Math.floor(i / 4) * 92]); const nx = 600; const ny = yA + 118;
  const but = (x) => 600 + Math.max(-150, Math.min(150, (x - 600) * 0.34)); const fils = (L, col, w, e = '') => line(L.map(([x, y]) => `M${r1(X(x))} ${y - 12}L${r1(X(but(x)))} ${ny + 28}`).join(''), col, w, e); const sur = ([x, y], k) => [X(but(x) + (x - but(x)) * k), ny + 28 + (y - 40 - ny) * k];
  // the strings run behind the cloud, the reels and the cards
  const OU = tel.filter((_, i) => (i * 7) % 50 < 17); s += on('ouvrir', fils(OU, INK, 2) + an(P, 'monte', OU.map((q, i) => use(`${P}m-tag`, ...sur(q, 0.2 + ((i * 29) % 30) / 100))).join('')), ` data-fils="${OU.length}"`);
  s += on('heure', fils(tel, INK, 1.8) + an(P, 'monte', tel.slice(0, 10).map(([x]) => use(`${P}m-tag`, X(but(x) + (x - but(x)) * 0.62), yA + 330)).join('') + tel.slice(10, 20).map(([x]) => use(`${P}m-tag`, X(but(x + 31) + (x + 31 - but(x + 31)) * 0.5), yA + 288)).join('')), ` data-fils="${TEL}"`);
  const px = 700; const py = yA + 388; const poteau = box(X(px) - 9, py - 10, 18, 120, WOOD3) + planche(c, px - 110, py - 40, 220, 70) + mid(c, px, py + 8, t.serveur, 180, { on: WOOD, fill: CREAM, size: 36 });
  const DOU = span(0, SITES - 1).map((i) => `M${r1(X(px - 88 + i * 16))} ${py - 36}L${r1(X(560 + i * 9))} ${ny + 28}`).join(''); const versServ = line(`M${X(620)} ${yA + 482}Q${X(620)} ${py + 20} ${X(px - 106)} ${py + 6}`, BAM2, 5) + line(`M${X(900)} ${yA + 470}Q${X(900)} ${py + 20} ${X(px + 106)} ${py + 6}`, BAM2, 5);
  s += on('serveur', line(DOU, INK, 2.2) + versServ + an(P, 'monte', span(0, 5).map((i) => use(`${P}m-tag`, X(600 + i * 14 + ((i * 2) % 3) * 8), yA + 300 - i * 22)).join('')) + poteau, ` data-fils="${SITES}"`);
  s += on('perime', line(DOU, INK, 2.2, ' stroke-dasharray="4 10"') + versServ + an(P, 'monte', put(X(646), yA + 262, ETIQ, 1.5)) + poteau + put(X(px + 156), py - 6, disc(0, 0, 36, WOOD2, ` stroke="${WOOD3}" stroke-width="3"`) + disc(0, 0, 28, CREAM) + line('M0-16V0H13', INK, 4) + line('M0-26v5M0 21v5M-26 0h5M21 0h5', INK, 3)), ` data-fils="${SITES}"`);
  s += put(nx, ny, nuage(), 5.4) + petit(c, 430, ny - 50, 340, 70) + mid(c, 600, ny - 2, t.service, 320, { size: 38 });
  s += tel.map(([x, y]) => use(`${P}m-bob`, X(x), y)).join('') + sit.map(([x, y]) => put(X(x), y, voile(GREEN2, CREAM2), 1.05)).join('') + petit(c, 84, yA + 420, 250, 54) + mid(c, 209, yA + 459, t.tel, 236) + petit(c, 940, yA + 396, 200, 54) + mid(c, 1040, yA + 435, t.sites, 186);
  // requests, hour by hour: a pile of paper for each hour
  s += papier(c, 40, yB, 1120, hB, false) + mid(c, 600, yB + 48, t.bande, 900, { size: 38 }); const yb = yB + hB - 66; const cw = 1064 / 24; const xh = (h) => 68 + (h + 0.5) * cw; const kh = 2; s += box(62, yb, 1076, 6, BAM2, 3) + span(0, 23).map((h) => num(c, xh(h), yb + 44, h, { size: 32, weight: 600, fill: SOFT })).join('');
  PLANS.forEach((k) => { s += on(k, an(P, 'pop', parHeure(k).map((n, h) => (n ? box(X(xh(h)) - 16, yb - n * kh, 32, n * kh, k === 'heure' ? RUST : k === 'ouvrir' ? PERSI : GREEN, 1, ` stroke="${INK}" stroke-width="1.6"`) : '')).join('')), ` data-heures="${parHeure(k).join('-')}"`); });
  s += tiles(c, P, on, yX, t.box, PLANS, [(k) => demandesOf(k).jour, (k) => demandesOf(k).seconde, (k) => String(demandesOf(k).vue)], [INK, RUST, LEAF], (v, i) => (i < 2 ? v : v === 'null' ? t.vide : t.vue(v)), (i) => (i < 2 ? 76 : 44));
  return s + papier(c, 40, yL, 1120, 78, false) + put(X(120), yL + 42, ETIQ, 1.3) + mid(c, 620, yL + 51, t.foot, 900, { fill: SOFT, weight: 600 }) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const fenetreControls = choice('fenetre', VUES, VUE_DEF);
export const seuilControls = range('seuil', SE);
export const conditionsControls = (locale) => { const q = of(locale, 'conditions'); return { type: 'toggles', label: q.label, options: CONDITIONS.map((value) => ({ value, label: q.options[value], on: !!CON_DEF[value] })), readout: q.say }; };
export const preavisControls = range('preavis', AV);
export const demandesControls = choice('demandes', PLANS, PLA_DEF);
