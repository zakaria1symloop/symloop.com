// Bespoke animated figures for the 2027 post "Application pour apprendre l'anglais" (an application that asks for a sentence, not for a tap).
// One world: chunky hand knitting on its needles. A slate-blue knitted blanket, two pale wooden needles, balls of wool, a wicker basket, a tape measure, wooden
// buttons, pattern sheets, mittens, a hat, a scarf, jumpers on wooden wall pegs. No face and nobody is drawn.
// A question = a stitch; a lucky tap = a loose loop that hangs; an answer said aloud = a firm stitch; one minute of the evening = a ball of wool; a family of
// sentences = a knitted band; a call held to the end = a finished piece with its button; placement = a tape folded in two again and again; a learner who cannot
// hold a call yet = a jumper with one sleeve. States differ by their drawing (loop, dashes, hatching, missing sleeve), never by colour alone.
//  coverArt():  the cover; a very long scarf that leaves the picture, still on its needles.
//  hasard():    reader-driven choice (data-choice): four exercises on the same sixty questions.
//  pile():      reader-driven range (data-v, 4 to 20): a basket of ten balls, and forty knitted columns under it.
//  appels():    reader-driven toggles (data-t-*): eight pieces knitted band by band.
//  placement(): reader-driven range (data-v, 1 to 6): a tape of sixty-four marks folded in two.
//  lundi():     reader-driven choice (data-choice): twenty-four jumpers on their pegs.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a plain board, a
// card or a plain band, never on stitches, a needle or a ball of wool. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the
// page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left, Latin words do not.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, SCENE, EXO, EXO_DEF, exo, PI, SOIR_P, pile as pileOf, pileDe, horloge, FAM, FAM_DEF, APPELS, ETATS3, appels as appelsOf, PL, LECONS,
  placement as placementOf, RAP, RAP_DEF, CLASSE, vu, chiffre, rapport,
} from './tricot-laine-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2A211C'; const SOFT = '#574538'; const BRIQUE = '#8F2D1D'; const BRIQUE1 = '#B5452F'; const BRIQUE2 = '#6B1E12'; const SAPIN = '#1E4D3A'; const SAPIN1 = '#2F6B52'; const SAPIN2 = '#12352A';
const CARTE_ = '#FBF5E6'; const PIN = '#EED9B2'; const PIN2 = '#CFAE78'; const PIN3 = '#A57F49'; const LAINE = '#F3E6CB'; const LAINE2 = '#CDB78E'; const OCRE = '#DDA02F'; const OCRE2 = '#9A6710';
const ARDOISE = '#2C4763'; const ARDOISE1 = '#4E7092'; const ARDOISE2 = '#1D3148'; const FOND = '#3A566F'; const FOND1 = '#456480'; const FOND2 = '#2B4257'; const OMBRE = '#101C28'; const OSIER = '#B98648'; const OSIER2 = '#7C5526';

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
const KEYS = (P) => `.${P}-roule{animation:${P}-roule 4.6s ease-in-out infinite alternate}@keyframes ${P}-roule{0%{transform:rotate(-9deg)}100%{transform:rotate(10deg)}}.${P}-tourne{animation:${P}-tourne 3.2s ease-in-out infinite alternate}@keyframes ${P}-tourne{0%{transform:rotate(-4deg)}100%{transform:rotate(5deg)}}.${P}-clique{animation:${P}-clique 1.9s ease-in-out infinite alternate}@keyframes ${P}-clique{0%,40%{transform:rotate(-2.2deg)}70%,100%{transform:rotate(1.4deg)}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-presse{0%{opacity:.2;transform:translate(0,-18px)}100%{opacity:1;transform:none}}@keyframes ${P}-glisse{0%{opacity:.2;transform:translate(-26px,0)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-roule,svg .${P}-tourne,svg .${P}-clique,svg .${P}-pop,svg .${P}-presse,svg .${P}-glisse{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', presse: '.4s', glisse: '.4s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a stitch drops, a band slides in, a number settles
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── wool ──────────────────────────────────────────────────────────────────
// one stitch: two leaves that meet at the bottom, centred on x y
const maille = (x, y, w, h) => [-1, 1].map((k) => { const X = (a) => r1(x + k * a * w); const Y = (b) => r1(y + b * h); return `M${X(0.02)} ${Y(0.55)}C${X(0.28)} ${Y(0.38)} ${X(0.52)} ${Y(-0.2)} ${X(0.46)} ${Y(-0.58)}C${X(0.24)} ${Y(-0.54)} ${X(0.03)} ${Y(-0.06)} ${X(0.02)} ${Y(0.55)}Z`; }).join('');
// a knitted surface: cols by rows stitches repeated, f(column, row) gives the colour of the wool
const jersey = (id, cols, rows, f, fond, w = 24, h = 18) => { const G = {}; span(-1, rows).forEach((r) => span(0, cols - 1).forEach((q) => { const k = f(q, (r + rows) % rows); (G[k] ||= []).push(maille((q + 0.5) * w, (r + 0.5) * h, w, h * 1.5)); })); return `<pattern id="${id}" width="${cols * w}" height="${rows * h}" patternUnits="userSpaceOnUse"><rect width="${cols * w}" height="${rows * h}" fill="${fond}"/>${Object.entries(G).map(([k, L]) => `<path d="${L.join('')}" fill="${k}" stroke="${fond}" stroke-width="${w > 18 ? 1.4 : 0.9}"/>`).join('')}</pattern>`; };
const hachures = (id, a, b, pas = 16) => `<pattern id="${id}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${pas}" height="${pas}" fill="${a}"/><rect width="${r1(pas * 0.42)}" height="${pas}" fill="${b}"/></pattern>`;
const PELOTE = (a, b) => disc(3, 6, 42, OMBRE, ' opacity=".4"') + disc(0, 0, 41, a, ` stroke="${b}" stroke-width="3"`) + line('M-36-16C-14-34 20-34 37-12M-40 0C-16-20 22-20 41 2M-38 14C-14-6 20-6 38 17M-30 26C-8 10 14 10 28 30', b, 3.400) + line('M-20-35C-30-10-26 18-10 39M-6-40C-16-14-12 20 6 40', b, 3, ' opacity=".8"') + line('M-26-26C-10-36 10-37 24-29', LAINE, 2.600, ' opacity=".7"');
const AIGUILLE = (L) => box(0, -7, L, 14, PIN, 7, ` stroke="${PIN3}" stroke-width="2.6"`) + line(`M16-2H${L - 20}`, CARTE_, 2.600, ' opacity=".8"') + disc(0, 0, 15, BRIQUE1, ` stroke="${BRIQUE2}" stroke-width="3"`);
const BOUTON = disc(2, 4, 24, OMBRE, ' opacity=".4"') + disc(0, 0, 24, PIN2, ` stroke="${PIN3}" stroke-width="3.4"`) + `<circle r="16" fill="none" stroke="${PIN3}" stroke-width="2.4"/>` + [[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([x, y]) => disc(x, y, 2.600, INK)).join('') + line('M-5-5L5 5M5-5L-5 5', BRIQUE, 2.200);
const MOUFLE = 'M-30 54V14C-44 20-62 10-58-6C-55-18-42-16-36-8C-34-44-22-62 2-62C28-62 36-42 36-10V54Z';
const BONNET = 'M-62 44V22C-62-26-34-52 0-52C34-52 62-26 62 22V44Z';
const CHAUSSETTE = 'M-26-62H24V4C24 16 34 20 50 24C66 28 66 56 46 56H-4C-24 56-28 40-26 22Z';
// a loose loop that hangs, an empty place, a firm stitch (about 60 wide, 66 high)
const LACHE = line('M-16-30C-30 4-22 32 0 32C22 32 30 4 16-30M-16-30C-20-36-28-36-31-30M16-30C20-36 28-36 31-30', OCRE2, 11) + line('M-16-30C-30 4-22 32 0 32C22 32 30 4 16-30M-16-30C-20-36-28-36-31-30M16-30C20-36 28-36 31-30', OCRE, 7);
const VIDE = (col = LAINE) => `<path d="${maille(0, 0, 52, 52)}" fill="none" stroke="${col}" stroke-width="2.6" stroke-dasharray="6 6"/>`;
const PLEINE = `<path d="${maille(0, 0, 60, 60)}" fill="${LAINE}" stroke="${LAINE2}" stroke-width="3"/>` + line('M-22-26C-18-6-10 12-5 22M22-26C18-6 10 12 5 22', LAINE2, 2.800);

// ── the blanket, the shelf, the boards ────────────────────────────────────
const fondLaine = (P) => jersey(`${P}z`, 6, 6, (q, r) => ((q + 2 * r) % 6 === 0 && r % 3 === 0 ? FOND1 : FOND), FOND2, 40, 30);
const couverture = (P, H) => `<rect width="1200" height="${H}" fill="url(#${P}z)"/>`;
const etagere = (P, c) => { const X = c.X; return box(0, 0, 1200, 92, PIN2) + line('M0 20H1200M0 46H1200M0 70H1200', PIN3, 2, ' opacity=".5"') + box(0, 84, 1200, 10, PIN3) + put(c.RX(54, 250), 48, `<g class="${P}-clique">${AIGUILLE(250)}</g>`) + [[372, BRIQUE1, BRIQUE2], [470, OCRE, OCRE2], [568, SAPIN1, SAPIN2]].map(([x, a, b], i) => put(X(x), 44, i === 1 ? `<g class="${P}-roule">${PELOTE(a, b)}</g>` : PELOTE(a, b), 0.860)).join('') + put(X(676), 46, shape(MOUFLE, ARDOISE1, ` stroke="${ARDOISE2}" stroke-width="4"`) + box(-34, 34, 74, 20, LAINE, 6, ` stroke="${LAINE2}" stroke-width="3"`), 0.620, 8) + put(X(780), 48, shape(BONNET, BRIQUE1, ` stroke="${BRIQUE2}" stroke-width="4"`) + box(-66, 26, 132, 22, LAINE, 8, ` stroke="${LAINE2}" stroke-width="3"`) + disc(0, -56, 14, LAINE, ` stroke="${LAINE2}" stroke-width="3"`), 0.580) + [880, 946, 1012].map((x) => put(X(x), 46, BOUTON, 1.050)).join('') + put(X(1120), 46, PELOTE(LAINE, LAINE2), 0.860); };
const sheet = (P, c, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${fondLaine(P)}${jersey(`${P}b`, 2, 2, (q, r) => (r ? BRIQUE1 : LAINE), BRIQUE2, 16, 12)}${defs}</defs>${couverture(P, H)}${etagere(P, c)}`;

// a pale wooden board, a plain paper card, a plain woven band, a dark plate
const planche = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, h, OMBRE, 16, ' opacity=".45"') + box(X, y, w, h, PIN, 16, ` stroke="${PIN2}" stroke-width="5"`); };
const carte = (c, x, y, w, h, fill = CARTE_) => { const X = c.RX(x, w); return box(X + 4, y + 6, w, h, OMBRE, 8, ' opacity=".4"') + box(X, y, w, h, fill, 8, ` stroke="${PIN2}" stroke-width="2.4"`); };
const ruban = (c, y, h = 78) => box(44, y + 6, 1112, h, OMBRE, 0, ' opacity=".4"') + box(40, y, 1120, h, BRIQUE, 0) + line(`M52 ${y + 8}H1148M52 ${y + h - 8}H1148`, OCRE, 3, ' stroke-dasharray="12 9"');
const plaque = (c, x, y, w, h, fill = SAPIN2) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, h, OMBRE, 14, ' opacity=".45"') + box(X, y, w, h, fill, 14, ` stroke="${PIN2}" stroke-width="6"`); };

const Y0 = 118; const HT = 196; const YC = Y0 + HT + 30;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return planche(c, 40, Y0, 1120, HT) + [66, 1134].map((x) => put(x, Y0 + HT - 30, BOUTON, 0.620)).join('') + mid(c, 600, Y0 + 74, t.title, 1040, { size: 54, weight: 800, on: PIN }) + mid(c, 600, Y0 + 124, a, 1070, { fill: SOFT, weight: 600, on: PIN }) + mid(c, 600, Y0 + 170, b, 700, { fill: BRIQUE, on: PIN }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const nomRuban = (c, on, L, y, size = 38) => ruban(c, y) + L.map(([k, w]) => on(k, mid(c, 600, y + 52, w, 1040, { size, on: BRIQUE, fill: CARTE_ }))).join('');
// legend: [drawing centred on 0 0, half-width, word], then one sentence
const legH = (rows) => 66 + rows * 100;
const legend = (c, y, rows, foot) => { let s = carte(c, 40, y, 1120, legH(rows.length), PIN); rows.forEach((L, r) => { const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(90, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && (gap < 30 || all > 1060)) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 60 + r * 100, d) + say(c, x + 2 * h + 18, y + 72 + r * 100, w, 620, { fill: SOFT, weight: 600, on: PIN }); x += W[i] + gap; }); }); return s + mid(c, 600, y + legH(rows.length) - 20, foot, 1090, { fill: SOFT, weight: 600, on: PIN }); };
// results: paper labels with a knitted edge
const HR = 226;
const etiquette = (P, c, x, y, w, L) => { const X = c.RX(x, w); return box(X + 5, y + 8, w, HR, OMBRE, 18, ' opacity=".4"') + `<rect x="${r1(X + 9)}" y="${y + 9}" width="${r1(w - 18)}" height="${HR - 18}" rx="12" fill="${CARTE_}" stroke="url(#${P}b)" stroke-width="18"/>` + L.map((q, j) => mid(c, x + w / 2, y + 60 + j * 42, q, w - 46, { fill: SOFT, weight: 600, size: 34 })).join(''); };
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = () => 76) => { const n = gets.length; const gap = 22; const w = (1120 - gap * (n - 1)) / n; return gets.map((g, i) => { const x = 40 + i * (w + gap); return etiquette(P, c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 186, show(v, i), { size: size(i, v), fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tl0'; const H = 670; const X = c.X;
  const rayures = jersey(`${P}e`, 1, 18, (q, r) => (r < 6 ? BRIQUE1 : r < 9 ? LAINE : r < 15 ? OCRE : LAINE), BRIQUE2, 31, 23);
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${fondLaine(P)}${rayures}</defs>${couverture(P, H)}`;
  // the scarf on its needles: it goes down and leaves the picture
  s += box(X(905) - 148, 132, 310, 560, OMBRE, 0, ' opacity=".45"') + put(X(905) - 155, 124, `<rect width="310" height="560" fill="url(#${P}e)" stroke="${BRIQUE2}" stroke-width="4"/>`);
  s += put(X(905) - 236, 112, `<g class="${P}-clique">${AIGUILLE(470)}</g>`) + line(span(0, 9).map((i) => `M${r1(X(905) - 140 + i * 31)} 130C${r1(X(905) - 154 + i * 31)} 96 ${r1(X(905) - 126 + i * 31)} 96 ${r1(X(905) - 140 + i * 31)} 130`).join(''), BRIQUE2, 11) + line(span(0, 9).map((i) => `M${r1(X(905) - 140 + i * 31)} 130C${r1(X(905) - 154 + i * 31)} 96 ${r1(X(905) - 126 + i * 31)} 96 ${r1(X(905) - 140 + i * 31)} 130`).join(''), BRIQUE1, 7);
  s += put(X(1128), 548, `<g class="${P}-roule">${PELOTE(OCRE, OCRE2)}</g>`, 1.500) + put(X(1126), 300, BOUTON, 1.250) + put(X(1126), 378, BOUTON, 1.250) + put(X(694), 590, PELOTE(SAPIN1, SAPIN2), 0.860) + put(X(1118), 62, BOUTON, 0.900);
  s += planche(c, 40, 44, 600, 582) + say(c, 84, 122, t.eyebrow, 480, { size: 32, fill: SOFT, on: PIN }); const n = t.title.length; const step = n === 3 ? 84 : rtl ? 124 : 102;
  t.title.forEach((l, i) => { s += say(c, 80, (n === 3 ? 222 : rtl ? 258 : 252) + i * step, l, 548, { size: t.titleSize, weight: 800, on: PIN }); });
  s += say(c, 84, 480, t.subtitle[0], 530, { size: 35, on: PIN }) + say(c, 84, 532, t.subtitle[1], 530, { size: 35, fill: BRIQUE, on: PIN }) + say(c, 84, 592, 'symloop.com', 300, { size: 26, fill: SOFT, on: PIN });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. sixty questions, four exercises ────────────────────────────────────
// pictures of the exercise, 100 units wide
const COLIS = shape('M-38-16L0-32L38-16V26L0 42L-38 26Z', OCRE, ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"`) + line('M-38-16L0 0L38-16M0 0V42M-19-24L19-8V4', INK, 4);
const TASSE = shape('M-30-20H22V14C22 32-30 32-30 14Z', ARDOISE1, ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"`) + line('M22-10C42-12 42 12 21 12M-16-32C-20-38-12-40-16-46M2-32C-2-38 6-40 2-46', INK, 4);
const CLE = `<circle cx="-20" r="18" fill="${OCRE}" stroke="${INK}" stroke-width="4"/>` + disc(-20, 0, 6, CARTE_, ` stroke="${INK}" stroke-width="3"`) + line('M-2 0H40V14M26 0V12', INK, 7);
const HORLOGE = disc(0, 0, 34, LAINE, ` stroke="${INK}" stroke-width="5"`) + line('M0 0V-22M0 0L14 9', INK, 5);
const image = (x, y, w, d, k) => box(x - w / 2, y - w / 2, w, w, CARTE_, 10, ` stroke="${PIN3}" stroke-width="4"`) + put(x, y, d, k);
const ORDRE = (i) => (i * 23 + 11) % 60;
export function hasard(t, rtl, k0 = EXO_DEF) {
  const c = ctx(rtl); const P = 'tl1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X;
  const yF = YC + 112; const hF = 336; const yA = yF + hF + 30; const rh = 92; const hA = 74 + 4 * rh + 24; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46;
  let s = sheet(P, c, H, t, `<g id="${P}l">${LACHE}</g><g id="${P}v">${VIDE()}</g><g id="${P}p">${PLEINE}</g>`) + title(P, c, t) + nomRuban(c, on, EXO.map((k) => [k, t.nom[k]]), YC);
  s += plaque(c, 40, yF, 336, hF, PIN); const bx = X(208); const by = yF + hF / 2;
  s += on('deux', an(P, 'pop', image(bx - 74, by, 134, COLIS, 1.250) + image(bx + 74, by, 134, TASSE, 1.250))) + on('quatre', an(P, 'pop', [[-70, -70, COLIS], [70, -70, TASSE], [-70, 70, CLE], [70, 70, HORLOGE]].map(([a, b, d]) => image(bx + a, by + b, 126, d, 1.150)).join('')));
  s += on('ecrire', an(P, 'pop', image(bx, by - 52, 150, COLIS, 1.400) + box(bx - 128, by + 54, 256, 72, CARTE_, 8, ` stroke="${PIN3}" stroke-width="4"`) + line(span(0, 5).map((i) => `M${r1(bx - 108 + i * 38)} ${by + 106}h26`).join(''), INK, 5)));
  s += on('dire', an(P, 'pop', box(bx - 134, by - 104, 268, 208, CARTE_, 12, ` stroke="${PIN3}" stroke-width="4"`) + line([14, 34, 58, 30, 70, 46, 22, 54, 26, 12].map((h, i) => `M${r1(bx - 104 + i * 23)} ${by - 18 - h}V${by - 18 + h}`).join(''), SAPIN, 9) + disc(bx, by + 78, 13, BRIQUE)));
  s += carte(c, 400, yF, 760, hF) + line(`M${X(460)} ${yF + 124}H${X(1100)}`, PIN2, 3);
  EXO.forEach((k) => { s += on(k, mid(c, 780, yF + 84, t.l1[k], 725, { size: 42 }) + mid(c, 780, yF + 196, t.l2[k], 725, { size: 40 }) + mid(c, 780, yF + 272, t.l3[k], 725, { size: 40, fill: k === 'dire' ? SAPIN : BRIQUE })); });
  // sixty stitches under a needle
  s += plaque(c, 40, yA, 1120, hA) + put(c.RX(70, 1060), yA + 42, AIGUILLE(1060));
  const dessin = (k, i) => (exo(k).voix ? 'p' : ORDRE(i) < exo(k).hasard ? 'l' : 'v');
  span(0, SCENE.questions - 1).forEach((i) => { const x = X(76 + (i % 15 + 0.5) * 70); const y = yA + 74 + (Math.floor(i / 15) + 0.5) * rh; ['l', 'v', 'p'].forEach((d) => { s += on(EXO.filter((k) => dessin(k, i) === d), d === 'v' ? use(`${P}v`, x, y) : an(P, d === 'l' ? 'presse' : 'glisse', use(`${P}${d}`, x, y, d === 'l' ? 0.880 : 1.160)), ` data-m="${i}:${d}"`); }); });
  s += tiles(c, P, on, yX, t.box, EXO, [(k) => exo(k).hasard, (k) => exo(k).voix, (k) => exo(k).minutes], [BRIQUE, SAPIN, INK]);
  return s + legend(c, yL, [[LACHE, VIDE(), PLEINE].map((d, i) => [box(-34, -38, 68, 76, SAPIN2, 8) + put(0, 2, d, 0.860), 34, t.key[i]])], t.foot) + close(css, P);
}

// ── 2. a basket of ten minutes, and forty evenings ────────────────────────
const VERRE = (P) => `<pattern id="${P}o" width="36" height="24" patternUnits="userSpaceOnUse"><rect width="36" height="24" fill="${OSIER2}"/><rect x="1" y="2" width="22" height="8" rx="4" fill="${OSIER}"/><rect x="-17" y="14" width="22" height="8" rx="4" fill="${OSIER}"/><rect x="19" y="14" width="22" height="8" rx="4" fill="${OSIER}"/></pattern>`;
const TROP = (P) => disc(3, 6, 42, OMBRE, ' opacity=".4"') + disc(0, 0, 41, `url(#${P}h)`, ` stroke="${BRIQUE2}" stroke-width="5"`) + line('M30 28C46 38 56 24 68 34', BRIQUE2, 5);
export function pile(t, rtl, v0 = PI.def) {
  const c = ctx(rtl); const P = 'tl2'; const css = [base(P)]; const VS = span(PI.min, PI.max, PI.step); const on = maker(P, css, 'data-v', v0); const X = c.X;
  const yA = YC + 112; const hA = 440; const yB = yA + hA + 30; const hB = 392; const yX = yB + hB + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46; const max = SCENE.minutes;
  let s = sheet(P, c, H, t, VERRE(P) + hachures(`${P}h`, LAINE, BRIQUE1) + jersey(`${P}g`, 1, 2, (q, r) => (r ? SAPIN1 : SAPIN), SAPIN2, 20, 15) + [['r', BRIQUE1, BRIQUE2], ['g', SAPIN1, SAPIN2], ['o', OCRE, OCRE2]].map(([k, a, b]) => `<g id="${P}p${k}">${PELOTE(a, b)}</g>`).join('') + `<g id="${P}t">${TROP(P)}</g>`) + title(P, c, t) + nomRuban(c, on, VS.map((v) => [v, t.nom(v)]), YC);
  // the basket holds ten balls, the others roll beside it
  s += planche(c, 40, yA, 1120, hA) + mid(c, 600, yA + 62, t.soir40, 1000, { size: 40, on: PIN }); const yb = yA + hA - 40;
  s += oval(600, yb + 4, 300, 18, PIN3, ' opacity=".6"') + line(`M336 ${yb - 200}C330 ${yb - 330} 870 ${yb - 330} 864 ${yb - 200}`, OSIER2, 20) + line(`M336 ${yb - 200}C330 ${yb - 330} 870 ${yb - 330} 864 ${yb - 200}`, OSIER, 11) + shape(`M330 ${yb - 200}H870L842 ${yb}H358Z`, `url(#${P}o)`, ` stroke="${OSIER2}" stroke-width="6" stroke-linejoin="round"`) + shape(`M352 ${yb - 186}H848L826 ${yb - 34}H374Z`, OSIER2);
  span(0, max - 1).forEach((i) => { const x = X(600 + (i % 5 - 2) * 86); const y = yb - 76 - Math.floor(i / 5) * 78; s += on(VS.filter((v) => pileDe(v).m40 > i), an(P, 'presse', use(`${P}p${'rgo'[(i + Math.floor(i / 5)) % 3]}`, x, y, i < 5 ? 0.980 : 1)), ` data-in="${i}"`); });
  s += shape(`M362 ${yb - 46}H838L832 ${yb}H368Z`, `url(#${P}o)`, ` stroke="${OSIER2}" stroke-width="5" stroke-linejoin="round"`);
  const place = (j) => { const q = Math.floor(j / 2); const d = j % 2 ? 1 : -1; const [a, b] = [[306, 0], [390, 0], [474, 0], [348, 1], [432, 1]][q]; return [600 + d * (a + 4), yb - 40 - b * 74]; };
  span(0, max - 1).forEach((j) => { const [x, y] = place(j); s += on(VS.filter((v) => pileDe(v).trop > j), an(P, 'glisse', use(`${P}t`, X(x), y, 0.960)), ` data-out="${j}"`); });
  // forty evenings, one knitted column each
  s += carte(c, 40, yB, 1120, hB) + mid(c, 600, yB + 54, t.courbe, 1080, { size: 36 }); const y0 = yB + 318; const px = 10.5; const x0 = 186; const pas = 23.4; const Yd = y0 - max * px;
  VS.forEach((v) => { const L = span(1, SOIR_P).map((e) => pileOf(v, e).min); const col = (e, a, b) => `M${r1(X(x0 + (e - 1) * pas + 2))} ${r1(y0 - a * px)}h${rtl ? -19.4 : 19.4}V${r1(y0 - b * px)}h${rtl ? 19.4 : -19.4}Z`; const bas = L.map((m, i) => col(i + 1, 0, Math.min(m, max))).join(''); const haut = L.map((m, i) => (m > max ? col(i + 1, max, m) : '')).join(''); s += on(v, an(P, 'pop', shape(bas, `url(#${P}g)`, ` stroke="${SAPIN2}" stroke-width="2"`) + (haut ? shape(haut, `url(#${P}h)`, ` stroke="${BRIQUE2}" stroke-width="2.4"`) : '')), ` data-courbe="${L.map((m) => r1(m)).join()}"`); });
  s += line(`M${X(x0 - 8)} ${y0}H${X(x0 + 40 * pas + 8)}`, INK, 3) + line(`M${X(x0 - 8)} ${Yd}H${X(x0 + 40 * pas + 8)}`, BRIQUE, 4, ' stroke-dasharray="12 8"') + mid(c, 110, Yd + 12, t.dix, 130, { fill: BRIQUE, size: rtl ? 32 : 34 }) + say(c, x0, yB + 366, t.un, 300, { fill: SOFT }) + say(c, x0 + 40 * pas, yB + 366, t.qua, 300, { fill: SOFT, anchor: 'end' });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => pileDe(v).rev, (v) => horloge(pileDe(v).s1), (v) => pileDe(v).m40], [ARDOISE, SAPIN, BRIQUE]);
  return s + legend(c, yL, [[[put(0, -2, PELOTE(SAPIN1, SAPIN2), 0.760), 32, t.key[0]], [put(0, -2, `<use href="#${P}t"/>`, 0.760), 42, t.key[1]]]], t.foot) + close(css, P);
}

// ── 3. eight pieces, six bands ────────────────────────────────────────────
const MOTIF = {
  salut: (id) => jersey(id, 1, 1, () => LAINE, LAINE2, 20, 15),
  repeter: (id) => jersey(id, 1, 3, (q, r) => (r === 2 ? LAINE : BRIQUE1), BRIQUE2, 20, 15),
  epeler: (id) => jersey(id, 2, 2, (q, r) => ((q + r) % 2 ? OCRE : ARDOISE1), ARDOISE2, 20, 15),
  absent: (id) => jersey(id, 2, 1, (q) => (q ? LAINE : ARDOISE), ARDOISE2, 20, 15),
  message: (id) => jersey(id, 3, 3, (q, r) => ((q + r) % 3 ? SAPIN1 : LAINE), SAPIN2, 20, 15),
  transfert: (id) => jersey(id, 3, 2, (q, r) => (r === 0 && q === 1 ? BRIQUE1 : OCRE), OCRE2, 20, 15),
};
// shapes about 200 wide and 220 high
const OUVRAGE = [
  'M-52 104V30C-76 40-104 22-98-6C-92-26-70-22-60-10C-58-72-38-104 4-104C46-104 62-70 62-14V104Z', // mitten
  'M-98 84V44C-98-36-56-78 0-78C56-78 98-36 98 44V84Z', // hat
  'M-50-106H40V6C40 24 56 32 78 38C108 46 108 104 70 104H-12C-46 104-52 78-50 44Z', // sock
  'M-44-108H44V108H-44Z', // scarf
  'M-34-96L-60-84L-104 20L-74 34L-54-10V104H54V-10L74 34L104 20L60-84L34-96C18-74-18-74-34-96Z', // jumper
  'M-22-104H22L104 90C60 110-60 110-104 90Z', // poncho
  'M-62-100H-14L0-50L14-100H62L70 104H-70Z', // waistcoat
  'M-34-106L-64-92L-96 30L-66 40L-50-20L-72 106H72L50-20L66 40L96 30L64-92L34-106C18-86-18-86-34-106Z', // long jumper
];
export function appels(t, rtl, st0 = FAM_DEF) {
  const c = ctx(rtl); const P = 'tl3'; const css = [base(P)]; const on = makerT(P, css, st0); const X = c.X;
  const yC = YC + 112; const hC = 132; const yA = yC + 2 * hC + 20 + 30; const rh = 372; const hA = 2 * rh + 20; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46;
  let s = sheet(P, c, H, t, FAM.map((f) => MOTIF[f](`${P}m${f}`)).join('') + OUVRAGE.map((d, i) => `<clipPath id="${P}c${i}"><path d="${d}"/></clipPath><path id="${P}d${i}" d="${d}"/>`).join('') + `<g id="${P}bt">${BOUTON}</g>`) + title(P, c, t); const par = (n) => ETATS3.filter((st) => appelsOf(st).n === n); s += nomRuban(c, on, span(0, 6).map((n) => [par(n), t.nom(n)]), YC);
  FAM.forEach((f, i) => { const w = 360; const x = 40 + (i % 3) * 380; const y = yC + Math.floor(i / 3) * (hC + 20); s += carte(c, x, y, w, hC) + t.fam[f].map((q, j) => say(c, x + 128, y + 56 + j * 46, q, 231, { size: 36 })).join(''); const bx = c.RX(x + 18, 92); s += on({ [f]: true }, an(P, 'glisse', box(bx, y + 20, 92, 92, `url(#${P}m${f})`, 8, ` stroke="${INK}" stroke-width="3"`)), ` data-c="${f}:1"`) + on({ [f]: false }, box(bx, y + 20, 92, 92, CARTE_, 8, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="9 8"`), ` data-c="${f}:0"`); });
  s += plaque(c, 40, yA, 1120, hA, PIN);
  APPELS.forEach((a, i) => { const cx = 40 + (i % 4 + 0.5) * 280; const y = yA + 20 + Math.floor(i / 4) * rh + 126; const n = a.faut.length; const h = 216 / n; let o = `<use href="#${P}d${i}" fill="${CARTE_}" stroke="${SOFT}" stroke-width="5" stroke-dasharray="10 9" stroke-linejoin="round"/>`;
    o += `<g clip-path="url(#${P}c${i})">${a.faut.map((f, j) => { const y1 = 108 - (j + 1) * h; return on({ [f]: true }, `<rect x="-108" y="${r1(y1)}" width="216" height="${r1(h)}" fill="url(#${P}m${f})"/>` + line(`M-108 ${r1(y1)}H108`, INK, 2.400, ' opacity=".55"'), ` data-bande="${i}:${f}:1"`) + on({ [f]: false }, line(`M-108 ${r1(y1)}H108`, SOFT, 3, ' stroke-dasharray="7 8"'), ` data-bande="${i}:${f}:0"`); }).join('')}</g>`;
    const tout = Object.fromEntries(a.faut.map((f) => [f, true])); o += on(tout, `<use href="#${P}d${i}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + an(P, 'pop', `<use href="#${P}bt" transform="translate(${rtl ? -88 : 88} -82) scale(1.25)"/>`), ` data-tenu="${i}"`);
    s += put(X(cx), y, o); t.app[i].forEach((q, j) => { s += mid(c, cx, y + 156 + j * 42, q, 268, { size: 34, on: PIN }); }); });
  s += tiles(c, P, on, yX, t.box, ETATS3, [(st) => appelsOf(st).tenus, (st) => appelsOf(st).phrases, (st) => appelsOf(st).n], [BRIQUE, INK, ARDOISE], (v, i) => (i === 0 ? `${v} / ${APPELS.length}` : i === 2 ? `${v} / ${FAM.length}` : v));
  return s + legend(c, yL, [[[put(0, 0, box(-34, -28, 68, 56, `url(#${P}mrepeter)`, 6, ` stroke="${INK}" stroke-width="3"`)), 36, t.key[0]], [put(0, 0, box(-34, -28, 68, 56, CARTE_, 6, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="8 7"`)), 36, t.key[1]], [put(0, 0, BOUTON), 26, t.key[2]]]], t.foot) + close(css, P);
}

// ── 4. a tape of sixty-four marks ─────────────────────────────────────────
export function placement(t, rtl, v0 = PL.def) {
  const c = ctx(rtl); const P = 'tl4'; const css = [base(P)]; const VS = span(PL.min, PL.max); const on = maker(P, css, 'data-v', v0); const X = c.X;
  const yA = YC + 112; const rh = 104; const hA = 7 * rh + 40; const yM = yA + hA + 30; const hM = 120; const yX = yM + hM + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46; const x0 = 286; const u = 11.5; const ht = 54;
  let s = sheet(P, c, H, t, hachures(`${P}h`, PIN, PIN2)) + title(P, c, t) + nomRuban(c, on, VS.map((v) => [v, t.nom(v)]), YC);
  s += planche(c, 40, yA, 1120, hA); const Y = (k) => yA + 20 + k * rh + rh / 2;
  // the tape between lessons a and b, k folds under it
  const ruban4 = (a, b, k, y) => { const w = (b - a + 1) * u; const x = c.RX(x0 + (a - 1) * u, w); const plis = span(1, k).map((i) => box(x + (rtl ? -1 : 1) * 0, y - ht / 2 + ht - 3 + i * 4, w, 5, i % 2 ? OCRE2 : OCRE, 2)).join(''); return box(x + 3, y - ht / 2 + 6, w, ht + k * 4, OMBRE, 3, ' opacity=".35"') + plis + box(x, y - ht / 2, w, ht, OCRE, 3, ` stroke="${OCRE2}" stroke-width="3"`) + line(span(0, b - a + 1).map((i) => { const g = a - 1 + i; return `M${r1(X(x0 + g * u))} ${y - ht / 2 + 3}v${g % 8 === 0 ? 32 : g % 4 === 0 ? 22 : 13}`; }).join(''), INK, 2.400); };
  s += say(c, 72, Y(0) + 13, t.depart, 200, { size: 36, on: PIN }) + ruban4(1, LECONS, 0, Y(0)) + num(c, 1092, Y(0) + 15, LECONS, { size: 46, on: PIN });
  VS.forEach((k) => { const q = placementOf(k); const av = k === 1 ? { a: 1, b: LECONS } : placementOf(k - 1); const y = Y(k); const [pa, pb] = q.a === av.a ? [q.b + 1, av.b] : [av.a, q.a - 1]; const pw = (pb - pa + 1) * u; const faits = VS.filter((v) => v >= k); const cut = q.a === av.a ? q.b : q.a - 1;
    s += say(c, 72, y + 13, t.q(k), 200, { size: 36, on: PIN, fill: SOFT, weight: 600 });
    s += on(faits, box(c.RX(x0 + (pa - 1) * u, pw), y - ht / 2, pw, ht, `url(#${P}h)`, 3, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="9 8"`) + an(P, 'glisse', ruban4(q.a, q.b, k, y)) + line(`M${r1(X(x0 + cut * u))} ${y - ht / 2 - 12}V${y + ht / 2 + 12}`, BRIQUE, 4), ` data-reste="${k}:${q.a}-${q.b}"`) + on(faits, num(c, 1092, y + 15, q.reste, { size: 46, on: PIN, fill: BRIQUE })); });
  s += carte(c, 40, yM, 1120, hM) + mid(c, 250, yM + 74, t.reste, 380, { size: 40, fill: SOFT, weight: 600 }) + VS.map((v) => on(v, an(P, 'pop', mid(c, 790, yM + 75, t.inter(placementOf(v)), 690, { size: 46, fill: BRIQUE })), ` data-inter="${placementOf(v).a}-${placementOf(v).b}"`)).join('');
  s += tiles(c, P, on, yX, t.box, VS, [(v) => v, (v) => placementOf(v).reste, (v) => placementOf(v).ecartes], [ARDOISE, BRIQUE, INK]);
  const bout = (f, e) => box(-44, -24, 88, 48, f, 3, e);
  return s + legend(c, yL, [[[put(0, 0, bout(OCRE, ` stroke="${OCRE2}" stroke-width="3"`) + line(span(0, 7).map((i) => `M${-38 + i * 11}-22v${i % 4 ? 13 : 24}`).join(''), INK, 2.400)), 46, t.key[0]], [put(0, 0, bout(`url(#${P}h)`, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="9 8"`)), 46, t.key[1]]]], t.foot) + close(css, P);
}

// ── 5. twenty-four jumpers ────────────────────────────────────────────────
const PULL = 'M-20-50L-34-44L-60 12L-42 20L-31-6V50H31V-6L42 20L60 12L34-44L20-50C11-38-11-38-20-50Z';
const PULL1 = 'M-20-50L-34-44L-60 12L-42 20L-31-6V50H31V-6C24-18 24-34 34-44L20-50C11-38-11-38-20-50Z';
const MANCHE = 'M34-44L60 12L42 20L31-6C24-18 24-34 34-44Z';
export function lundi(t, rtl, k0 = RAP_DEF) {
  const c = ctx(rtl); const P = 'tl5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X;
  const yA = YC + 112; const rh = 236; const hA = 84 + 4 * rh + 10; const yX = yA + hA + 34; const yL = yX + HR + 34; const H = yL + legH(1) + 46;
  const laines = [[BRIQUE1, BRIQUE2], [SAPIN1, SAPIN2], [ARDOISE1, ARDOISE2], [OCRE, OCRE2]]; const pull = (i, d) => shape(d, OMBRE, ' transform="translate(3 5)" opacity=".35"') + shape(d, `url(#${P}w${i})`, ` stroke="${laines[i][1]}" stroke-width="3" stroke-linejoin="round"`) + line('M-31 42H31', LAINE, 5, ' opacity=".8"');
  const TAG = line('M0 0C10-10 18-4 22 4', INK, 3) + shape('M14 8L30-2L62 22L44 46L12 22Z', CARTE_, ` stroke="${BRIQUE}" stroke-width="4.500" stroke-linejoin="round"`) + disc(26, 12, 4, INK) + line('M33 26L45 34', BRIQUE, 4);
  let s = sheet(P, c, H, t, laines.map(([a, b], i) => jersey(`${P}w${i}`, 1, 2, (q, r) => (r ? a : a), b, 13, 10)).join('') + laines.map((_, i) => `<g id="${P}e${i}">${pull(i, PULL)}</g><g id="${P}n${i}">${pull(i, PULL1)}${shape(MANCHE, 'none', ` stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"`)}</g>`).join('') + `<g id="${P}t">${TAG}</g>`) + title(P, c, t) + nomRuban(c, on, RAP.map((k) => [k, t.nom[k]]), YC);
  s += planche(c, 40, yA, 1120, hA); RAP.forEach((k) => { s += on(k, mid(c, 600, yA + 58, t.sous[k], 1060, { size: 38, on: PIN })); });
  span(0, 3).forEach((r) => { s += box(64, yA + 92 + r * rh, 1072, 18, PIN2, 4, ` stroke="${PIN3}" stroke-width="3"`); });
  CLASSE.forEach((e, i) => { const cx = 40 + (i % 6 + 0.5) * 186.6; const y = yA + 92 + Math.floor(i / 6) * rh; const q = (i + Math.floor(i / 6)) % 4; s += `<g data-e="${i}:${e.non ? 'non' : 'oui'}">${put(X(cx), y + 9, disc(0, 0, 12, PIN3, ` stroke="${INK}" stroke-width="3"`))}${use(`${P}${e.non ? 'n' : 'e'}${q}`, X(cx), y + 78, 1.250)}</g>` + on(RAP.filter((k) => vu(k, e)), an(P, 'presse', use(`${P}t`, X(cx) + 12, y + 62, 1.120)), ` data-vu="${i}"`) + carte(c, cx - 50, y + 156, 100, 54); uniq(RAP, (k) => chiffre(k, e)).forEach((v) => { s += on(RAP.filter((k) => chiffre(k, e) === v), num(c, cx, y + 196, v, { size: 38 }), ` data-n="${i}:${v}"`); }); });
  s += tiles(c, P, on, yX, t.box, RAP, [(k) => rapport(k).ouvrir, (k) => rapport(k).minutes, (k) => rapport(k).trouves], [INK, ARDOISE, BRIQUE], (v, i) => (i === 2 ? `${v} / ${rapport('un').sur}` : v));
  return s + legend(c, yL, [[[put(0, 0, `<use href="#${P}e1"/>`, 0.720), 44, t.key[0]], [put(0, 0, `<use href="#${P}n1"/>`, 0.720), 44, t.key[1]], [put(-34, -20, TAG), 34, t.key[2]]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const hasardControls = choice('hasard', EXO, EXO_DEF);
export const pileControls = range('pile', PI);
export const placementControls = range('placement', PL);
export const lundiControls = choice('lundi', RAP, RAP_DEF);
export const appelsControls = (locale) => { const q = of(locale, 'appels'); return { type: 'toggles', label: q.label, options: FAM.map((value) => ({ value, label: q.options[value], on: !!FAM_DEF[value] })), readout: q.say }; };
