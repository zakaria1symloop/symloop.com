// Bespoke animated figures for the 2027 post "Application reconnaissance plante" (building an app that names a plant or a leaf problem from a photo).
// One world: a botanist's herbarium of the late 19th century. Heavy grey-cream sheets, pressed and dried plants in faded greens and browns, gummed
// paper strips, printed labels with a double ruled frame, a specimen number, a stamp, cloth folders, a cabinet, a magnifying glass.
// A name that is known = a label filled in and a strip glued; a wrong name = a label pinned askew with an ink cross; "I do not know" = a label left
// blank with its ruled line; a photo to take again = a sheet turned over. States differ by their drawing, never by colour alone.
//  coverArt(): the cover; the fig leaf of the scene, labelled as something else, beside the title.
//  seuil():  reader-driven range (data-v): a drawer of 100 small sheets, from the lowest score to the highest.
//  photo():  reader-driven choice (data-choice): the same tomato plant as four habits see it, and 40 results.
//  test():   reader-driven choice (data-choice): two cloth folders, training and test, 120 plants.
//  lieu():   reader-driven choice (data-choice): the day of 30 photos, the phone, the waiting folder, the cabinet of the server.
//  liste():  reader-driven toggles (data-t-*): a tray of 24 surprising sheets.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a
// label or on plain paper, never on a plant, a vein or a strip. Animation is CSS only. A reader-driven state only switches when the SVG sits inside
// the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PHOTOS1, SEUILS, SE, SCENE, seuil as seuilOf, seuilNom, HABITUDES, HAB_DEF, TABLE2, habitude, FERMES, PAR_FERME, DECOUPES, DEC_DEF, decoupe,
  JOUR, LIEUX, LIEU_DEF, lieu as lieuOf, REPONSES, REP_DEF, SURPRISES, NS, reponses, ETATS5, dec,
} from './herbier-botaniste-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#33291F'; const SOFT = '#5A4C3C'; const BRICK = '#8E3B2C'; const BOTTLE = '#2F4A3A'; const SLATE = '#3F5468';
const PAPER = '#D3D0C2'; const SHEET = '#E8E5DA'; const LABEL = '#F4F2EA'; const EDGE = '#A39D8B'; const FIBRE = '#BDB8A6'; const SHADE = '#8C8674';
const OLIVE = '#757C4B'; const OLIVE2 = '#8D915F'; const GREEN = '#56694A'; const TAN = '#9A8350'; const BROWN = '#6E5735'; const VEIN = '#D6CFAE'; const CLOTH = '#5B7186'; const CLOTH2 = '#48596C'; const WOOD = '#8B6F4C'; const WOOD2 = '#6B5236'; const SKIN = '#B98D68';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = LABEL, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = LABEL, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const KEYS = (P) => `.${P}-glass{animation:${P}-glass 3.2s ease-in-out infinite alternate}@keyframes ${P}-glass{0%{transform:none}100%{transform:translate(-9px,-7px)}}@keyframes ${P}-slide{0%{transform:translate(14px,-10px);opacity:.2}100%{transform:none;opacity:1}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-glue{0%{opacity:0;transform:scaleX(.2)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-slide,svg .${P}-pop,svg .${P}-glue,svg .${P}-glass{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-glue{transform-box:fill-box;transform-origin:0 50%}`;
const TIME = { slide: '.4s', pop: '.3s', glue: '.45s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a sheet slides into place, a strip is glued
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── leaves: each points up, its stalk starts near (0, 60), about 110 units high ──
const miroir = (L) => { const p = ([x, y]) => `${r1(x)} ${r1(y)}`; const g = [...L].reverse().map(([x, y]) => [-x, y]); return [p, g]; };
// an outline given by the points of its right half, joined by straight teeth or by soft curves
const dents = (L) => { const [p, g] = miroir(L); return `M${[...L, ...g.slice(1)].map(p).join('L')}Z`; };
const doux = (L) => { const [, g] = miroir(L); const A = [...L, ...g.slice(1, -1)]; const n = A.length; let s = `M${A[0].map(r1).join(' ')}`; for (let i = 0; i < n; i += 1) { const [a, b, c, d] = [A[(i + n - 1) % n], A[i], A[(i + 1) % n], A[(i + 2) % n]]; s += `C${[[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6], c].map((q) => q.map(r1).join(' ')).join(' ')}`; } return `${s}Z`; };
// an oval blade with n teeth on each side
const ovale = (W, H, n, dent) => dents([[0, H], ...span(1, n * 2).map((i) => { const t = i / (n * 2 + 1); const w = W * Math.sin(Math.PI * t ** 0.82); return [Math.max(1.2, w + (i % 2 ? dent : -dent * 0.2)), H - 2 * H * t - (i % 2 ? dent * 0.6 : 0)]; }), [0, -H]]);
const nervures = (H, W, n) => span(1, n).map((i) => { const y = H - (2 * H * i) / (n + 1.4); const w = W * Math.sin(Math.PI * (i / (n + 1)) ** 0.8) * 0.82; return `M0 ${r1(y)}Q${r1(w * 0.5)} ${r1(y - 5)} ${r1(w)} ${r1(y - H * 0.26)}M0 ${r1(y)}Q${r1(-w * 0.5)} ${r1(y - 5)} ${r1(-w)} ${r1(y - H * 0.26)}`; }).join('');
const folio = (d, veins, col, stalk = 'M0 34Q2 48-2 62', dark = BROWN) => line(stalk, dark, 3.4) + shape(d, col, ` stroke="${dark}" stroke-width="1.6" stroke-linejoin="round"`) + line(veins, VEIN, 1.7);
const VIGNE = dents([[0, 32], [6, 42], [16, 40], [23, 49], [31, 41], [43, 39], [41, 29], [51, 23], [43, 15], [53, 9], [51, 1], [62, -8], [51, -13], [51, -24], [40, -21], [36, -31], [23, -19], [29, -32], [22, -36], [23, -46], [13, -47], [9, -55], [0, -64]]);
const VIGNE_V = 'M0 32V-56M0 32Q24 14 54-6M0 32Q-24 14-54-6M0 32Q16 36 36 38M0 32Q-16 36-36 38M0 4L17-28M0 4L-17-28M0-18L14-40M0-18L-14-40M24 14L42 24M24 14L38-16M-24 14L-42 24M-24 14L-38-16';
const FIGUE = doux([[0, 34], [9, 43], [21, 48], [33, 43], [38, 33], [33, 24], [23, 18], [34, 18], [48, 14], [59, 3], [60, -10], [51, -18], [38, -15], [24, -5], [14, 4], [15, -8], [21, -22], [24, -38], [18, -52], [8, -61], [0, -64]]);
const FIGUE_V = 'M0 34V-56M0 34Q18 14 52-7M0 34Q-18 14-52-7M0 34Q14 32 30 37M0 34Q-14 32-30 37M0-6L15-26M0-6L-15-26M0-24L17-42M0-24L-17-42M24 13L46 8M24 13L38-9M-24 13L-46 8M-24 13L-38-9M0 12L9 4M0 12L-9 4';
const FOLIOLE = doux([[0, 30], [7, 27], [8, 20], [18, 18], [19, 10], [13, 5], [22, 0], [21, -9], [12, -11], [15, -20], [8, -26], [0, -40]]);
const foliole = (x, y, k, rot, col) => put(x, y, shape(FOLIOLE, col, ` stroke="${BROWN}" stroke-width="1.8" stroke-linejoin="round"`) + line('M0 28V-28M0 17L13 11M0 17L-13 11M0 4L15-4M0 4L-15-4M0-10L9-19M0-10L-9-19', VEIN, 1.5), k, rot);
const TOMATE = (col = GREEN, dos = BROWN) => line('M0 66Q5 26 0-24M2 44L-17 41M2 42L18 38M1 18L-18 12M1 15L18 8M0-6l-12-3M0-9l12-5M2 31l-9-1M2 29l9-3M1 4l-9-3M1 1l9-4', dos, 2.8) + [[-9, 30, -80], [13, 25, 74], [-10, 0, -72], [12, -5, 68]].map(([x, y, a]) => foliole(x, y, 0.24, a, col)).join('') + foliole(-35, 36, 0.66, -82, col) + foliole(36, 32, 0.66, 78, col) + foliole(-39, 4, 0.8, -70, col) + foliole(39, -2, 0.8, 66, col) + foliole(-24, -22, 0.6, -46, col) + foliole(24, -27, 0.6, 42, col) + foliole(0, -45, 0.72, 0, col);
const LANCE = 'M0 46C-8 30-12 8-10-14C-8-34-4-46 0-54C4-46 8-34 10-14C12 8 8 30 0 46Z';
const RAMEAU = (col = OLIVE2) => line('M0 64Q3 10 0-44', BROWN, 3) + [[-16, 34, -58], [16, 26, 56], [-17, 6, -52], [17, -2, 50], [-14, -24, -42], [14, -30, 40], [0, -52, 0]].map(([x, y, a]) => put(x, y, shape(LANCE, col, ` stroke="${BROWN}" stroke-width="3"`) + line('M0 44V-46', VEIN, 3.4), 0.4, a)).join('');
const POIVRON = (col = GREEN) => folio(doux([[0, 46], [14, 36], [26, 14], [27, -8], [18, -34], [6, -54], [0, -62]]), `M0 46V-56${nervures(48, 27, 5)}`, col, 'M0 44Q2 54-1 66');
const HARICOT = (col = OLIVE) => { const f = (x, y, a) => put(x, y, shape(doux([[0, 30], [14, 24], [22, 6], [15, -14], [0, -32]]), col, ` stroke="${BROWN}" stroke-width="1.8"`) + line('M0 30V-26M0 16L14 6M0 16L-14 6M0 2L13-9M0 2L-13-9', VEIN, 1.7), 1, a); return line('M0 64V6M0 26L-22 20M0 26L22 20', BROWN, 3) + f(-36, 10, -52) + f(36, 10, 52) + f(0, -26, 0); };
const ROQUETTE = (col = OLIVE2) => folio(doux([[0, 56], [4, 44], [18, 46], [20, 38], [6, 30], [5, 22], [24, 22], [27, 12], [8, 6], [7, -2], [27, -6], [28, -20], [15, -24], [20, -38], [12, -54], [0, -62]]), 'M0 56V-54M0 40L14 41M0 40L-14 41M0 18L20 17M0 18L-20 17M0-8L21-13M0-8L-21-13M0-30L12-42M0-30L-12-42', col, 'M0 54V68');
const ORTIE = (col = GREEN) => folio(ovale(30, 48, 9, 4.4), `M0 48V-44${nervures(46, 30, 5)}`, col, 'M0 46V66');
const CHENE = (col = TAN) => folio(doux([[0, 46], [8, 38], [18, 34], [16, 24], [8, 18], [24, 14], [30, 4], [22, -5], [12, -8], [27, -16], [28, -28], [18, -34], [11, -36], [14, -48], [6, -58], [0, -60]]), 'M0 46V-54M0 32L14 28M0 32L-14 28M0 14L24 5M0 14L-24 5M0-12L22-24M0-12L-22-24M0-36L9-48M0-36L-9-48', col, 'M0 44V66');
const TREFLE = (col = OLIVE) => { const f = (x, y, a) => put(x, y, shape('M0 26C-20 18-28-6-18-20C-12-28-4-26 0-20C4-26 12-28 18-20C28-6 20 18 0 26Z', col, ` stroke="${BROWN}" stroke-width="1.8"`) + line('M0 24V-16M-13-6Q0-16 13-6', VEIN, 2), 1, a); return line('M0 64Q4 34 0 10', BROWN, 3) + f(-27, 6, -74) + f(27, 6, 74) + f(0, -22, 0); };
const PALME = (col = OLIVE2) => line('M0 66Q4 10 0-56', BROWN, 3.4) + span(0, 9).map((i) => { const y = 34 - i * 9.4; const L = 44 - Math.abs(i - 3) * 3.6; return shape(`M1 ${r1(y)}Q${r1(L * 0.5)} ${r1(y - 14)} ${r1(L)} ${r1(y - 24)}Q${r1(L * 0.6)} ${r1(y - 8)} 1 ${r1(y + 4)}ZM-1 ${r1(y)}Q${r1(-L * 0.5)} ${r1(y - 14)} ${r1(-L)} ${r1(y - 24)}Q${r1(-L * 0.6)} ${r1(y - 8)}-1 ${r1(y + 4)}Z`, col, ` stroke="${BROWN}" stroke-width=".9"`); }).join('');
const HERBE = (col = TAN) => line('M0 64V20', BROWN, 3) + shape('M-3 60Q-30 10-44-34Q-22 4 0 50Z', col) + shape('M-2 58Q-10-10-2-62Q6-10 4 58Z', OLIVE2) + shape('M3 60Q26 14 46-20Q20 8 0 48Z', col) + line('M-2 56Q-26 12-40-26M0 54Q-4-10-1-52M3 56Q24 16 41-14', VEIN, 1.6);
const LEAF = { vigne: () => folio(VIGNE, VIGNE_V, OLIVE, 'M0 32Q4 48-1 64'), figue: () => folio(FIGUE, FIGUE_V, GREEN, 'M0 34Q5 50 1 66'), tomate: TOMATE, olive: RAMEAU, poivron: POIVRON, haricot: HARICOT };
const QUATRE = ['vigne', 'tomate', 'olive', 'poivron']; const CINQ = [...QUATRE, 'figue'];

// ── paper, labels, strips ─────────────────────────────────────────────────
const papier = (P) => { const q = rnd(77); return `<pattern id="${P}F" width="150" height="150" patternUnits="userSpaceOnUse">${line(span(0, 17).map(() => { const x = r1(q() * 140); const y = r1(q() * 140); return `M${x} ${y}q${r1(q() * 9 - 4)} ${r1(q() * 9 - 4)} ${r1(q() * 13 - 4)} ${r1(q() * 11 - 5)}`; }).join(''), FIBRE, 1.3) + line(span(0, 6).map(() => { const x = r1(q() * 140); const y = r1(q() * 140); return `M${x} ${y}q4 3 ${r1(q() * 10)} ${r1(q() * 8)}`; }).join(''), LABEL, 1.4)}</pattern><pattern id="${P}C" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 2.2H9M0 6.7H9" stroke="${CLOTH2}" stroke-width="1.3" opacity=".7"/><path d="M2.2 0V9M6.7 0V9" stroke="#7489A0" stroke-width="1" opacity=".55"/></pattern>`; };
const fond = (P, H) => box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}F)`) + `<rect x="14" y="14" width="1172" height="${H - 28}" fill="none" stroke="${SHADE}" stroke-width="2.4"/><rect x="21" y="21" width="1158" height="${H - 42}" fill="none" stroke="${SHADE}" stroke-width="1"/>`;
// a printed label: a double ruled frame, on paper glued to the sheet
const etiq = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 4, y + 6, w, h, SHADE, 2, ' opacity=".55"') + box(X, y, w, h, LABEL, 2) + `<rect x="${r1(X + 7)}" y="${r1(y + 7)}" width="${r1(w - 14)}" height="${r1(h - 14)}" fill="none" stroke="${INK}" stroke-width="2.2"/><rect x="${r1(X + 12)}" y="${r1(y + 12)}" width="${r1(w - 24)}" height="${r1(h - 24)}" fill="none" stroke="${INK}" stroke-width=".9"/>`; };
// a plain slip of paper, without a frame
const fiche = (c, x, y, w, h, fill = LABEL) => { const X = c.RX(x, w); return box(X + 3, y + 5, w, h, SHADE, 2, ' opacity=".5"') + box(X, y, w, h, fill, 2) + box(X, y, w, h, 'none', 2, ` stroke="${EDGE}" stroke-width="1.4"`); };
const planche = (x, y, w, h, fill = SHEET) => box(x + 5, y + 7, w, h, SHADE, 1, ' opacity=".55"') + box(x, y, w, h, fill, 1, ` stroke="${EDGE}" stroke-width="1.6"`);
const bande = (x, y, w, rot, h = 11) => put(x, y, box(-w / 2 + 1.5, -h / 2 + 2.5, w, h, INK, 0, ' opacity=".28"') + box(-w / 2, -h / 2, w, h, LABEL, 0, ` stroke="${EDGE}" stroke-width="1.2"`), 1, rot);
const croix = (r, w) => line(`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`, BRICK, w);
const tampon = (r, w = 3.4) => `<circle r="${r}" fill="none" stroke="${BRICK}" stroke-width="${w}"/><circle r="${r - w * 1.6}" fill="none" stroke="${BRICK}" stroke-width="${r1(w * 0.4)}"/>`;
const plume = (x, y, w, s = 1) => { const n = Math.max(2, Math.round(w / (9 * s))); const k = w / n; let d = `M${r1(x)} ${r1(y)}`; for (let i = 0; i < n; i += 1) d += `q${r1(k * 0.25)} ${r1((i % 3 ? -7 : -11) * s)} ${r1(k * 0.5)} 0t${r1(k * 0.5)} 0`; return d; };
const sheet = (P, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${papier(P)}${defs}</defs>${fond(P, H)}`;
const title = (c, t, size) => { const [a, b] = t.header.split(' · '); return etiq(c, 40, 40, 1120, 206) + (c.rtl ? mid(c, 600, 112, t.title, 1040, { size: size || 56, weight: 800 }) : mid(c, 600, 114, t.title, 1060, { size: size || 62, weight: 400, font: 'serif' })) + mid(c, 600, 168, a, 1080, { fill: SOFT, weight: 600 }) + mid(c, 600, 217, b, 700, { fill: BRICK }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a drawing used several times (a leaflet, a hand) is written once and called again
const leger = (P, svg) => { const N = new Map(); for (const [m] of svg.matchAll(/<path d="[^"]{90,}"[^>]*\/>/g)) N.set(m, (N.get(m) || 0) + 1); let defs = ''; let out = svg; let i = 0; [...N].filter(([, n]) => n > 1).forEach(([m]) => { i += 1; const id = `${P}u${i}`; out = out.split(m).join(`<use href="#${id}"/>`); defs += m.replace('<path ', `<path id="${id}" `); }); return out.replace('<defs>', `<defs>${defs}`); };
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); const H = LEG(rows, foot ? 1 : 0); let s = etiq(c, 40, y, 1120, H); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1050 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 28) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 54 + q * 74, d) + say(c, x + 2 * h + 18, y + 66 + q * 74, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + (foot ? mid(c, 600, y + 38 + rows * 74 + 22, foot, 1080, { fill: SOFT, weight: 600 }) : ''); };
const LEG = (rows, foot = 1) => 34 + rows * 74 + (foot ? 52 : 0);
// result labels: two lines, then a large number
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = 76) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; return gets.map((g, i) => { const x = 40 + i * (w + 20); return etiq(c, x, y, w, 214) + labels[i].map((q, j) => mid(c, x + w / 2, y + 54 + j * 40, q, w - 34, { fill: SOFT, weight: 600 })).join('') + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 180, show(v, i), { size, fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };

// ── the small sheet, in its four states: 100 by 58, drawn around its centre ──
const MINI = (P) => CINQ.map((k, i) => { const f = put(-26, 1, LEAF[k](), 0.4, -8); const p = planche(-49, -28, 98, 56); return `<g id="${P}b${i}">${p}${f}${bande(-26, 18, 26, -8, 6)}${box(2, -17, 42, 34, LABEL, 0, ` stroke="${INK}" stroke-width="1.8"`)}${line(`${plume(8, -3, 30, 0.7)}${plume(8, 9, 22, 0.6)}`, INK, 2.4)}</g><g id="${P}f${i}">${p}${f}${put(22, 0, box(-21, -17, 42, 34, LABEL, 0, ` stroke="${INK}" stroke-width="1.8"`) + croix(11, 5.4), 1, -17)}</g><g id="${P}t${i}">${p}<g opacity=".62">${f}</g>${box(2, -17, 42, 34, LABEL, 0, ` stroke="${INK}" stroke-width="1.8"`)}${line('M8 7H38', SHADE, 2.4)}</g>`; }).join('') + `<g id="${P}r">${planche(-49, -28, 98, 56, '#C6C0AE')}${line('M-42-20L42 20M-42 20L42-20', EDGE, 1.6)}${shape('M49 2V28H20Z', SHEET, ` stroke="${INK}" stroke-width="2"`)}${line('M-8 7A13 13 0 1 1 8 9M8 9L16 5M8 9L7 0', INK, 3.4)}</g>`;
const use = (id, x, y) => `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>`;
const mini = (P, s, i, x, y) => use(s === 'r' ? `${P}r` : `${P}${s}${i}`, x, y);
const LOUPE = (r) => put(0, 0, line(`M${r1(r * 0.74)} ${r1(r * 0.74)}L${r1(r * 1.9)} ${r1(r * 1.9)}`, WOOD2, r * 0.3) + line(`M${r1(r * 1.1)} ${r1(r * 1.04)}L${r1(r * 1.84)} ${r1(r * 1.78)}`, WOOD, r * 0.12) + disc(0, 0, r, '#DDE4E2', ' opacity=".38"') + `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="${r1(r * 0.17)}"/><circle r="${r1(r * 0.98)}" fill="none" stroke="#B49A62" stroke-width="${r1(r * 0.09)}"/>` + line(`M${r1(-r * 0.6)} ${r1(-r * 0.32)}Q${r1(-r * 0.42)} ${r1(-r * 0.64)} ${r1(-r * 0.08)} ${r1(-r * 0.7)}`, '#FFFFFF', r * 0.07, ' opacity=".8"'));

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'hb0'; const H = 670; const X = rtl ? 52 : 684;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${papier(P)}</defs>${fond(P, H)}`;
  s += put(X + 232, 335, planche(-222, -288, 452, 576, '#D9D5C7'), 1, rtl ? -3 : 3) + planche(X, 44, 464, 576) + box(X, 44, 464, 576, `url(#${P}F)`, 0, ' opacity=".55"');
  s += put(X + 226, 254, `<g opacity=".25" transform="translate(5 7)">${shape(FIGUE, INK)}</g>${LEAF.figue()}`, 3.05, -5) + bande(X + 238, 424, 96, -4, 22) + bande(X + 226, 140, 74, 6, 20) + bande(X + 112, 236, 64, 70, 18) + bande(X + 344, 224, 64, -72, 18);
  // the label pinned askew: a name, a score, and a cross beside them
  const n = put(X + 240, 540, box(-196 + 5, -52 + 7, 392, 104, INK, 0, ' opacity=".25"') + box(-196, -52, 392, 104, LABEL) + `<rect x="-189" y="-45" width="378" height="90" fill="none" stroke="${INK}" stroke-width="2"/>`, 1, -5);
  const T = (x, y, str, o) => { const { fill, size } = o; ink(fill, LABEL, str); return text({ X: (z) => z, A: (a) => a, dir: rtl && /[\u0600-\u06ff]/.test(str) ? 'rtl' : 'ltr' }, x, y, str, { size, fill, weight: 800, anchor: 'middle' }); };
  s += n + put(X + 240, 540, T(rtl ? 98 : -98, 17, t.nom, { size: 54, fill: INK }) + T(rtl ? -52 : 40, 17, t.score, { size: 46, fill: SOFT }) + put(rtl ? -150 : 150, 0, croix(20, 9)) + disc(0, -45, 7, BRICK) + disc(-2, -47, 2.4, '#E7B7A8'), 1, -5);
  s += `<g class="${P}-glass">${put(rtl ? X + 372 : X + 366, 330, LOUPE(54))}</g>`;
  s += etiq(c, 40, 44, 600, 576) + say(c, 82, 124, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 122 : t.titleSize > 90 ? 100 : 92;
  t.title.forEach((l, i) => { s += say(c, 78, (rtl ? 262 : 232) + i * step, l, 550, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 82, 490, t.subtitle[0], 520, { size: 38 }) + say(c, 82, 540, t.subtitle[1], 520, { size: 38, fill: BRICK }) + say(c, 82, 594, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the drawer of 100 small sheets ─────────────────────────────────────
export function seuil(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'hb1'; const css = [base(P)]; const VS = span(SE.min, SE.max); const on = maker(P, css, 'data-v', v0); const y0 = 272; const yT = y0 + 84; const cw = 107; const ch = 66; const hT = 10 * ch + 54; const yX = yT + hT + 34; const yL = yX + 214 + 28; const H = yL + LEG(2) + 46;
  let s = sheet(P, H, t, MINI(P)) + title(c, t) + fiche(c, 40, y0, 330, 62) + mid(c, 205, y0 + 43, t.bas, 316, { fill: SOFT, weight: 600 }) + fiche(c, 830, y0, 330, 62) + mid(c, 995, y0 + 43, t.haut, 316, { fill: SOFT, weight: 600 }) + etiq(c, 400, y0 - 6, 400, 74);
  VS.forEach((v) => { s += on(v, mid(c, 600, y0 + 43, seuilNom(t.l, v).replace(' %', '\u00a0%'), 370, { fill: BRICK }), ` data-seuil="${SEUILS[v - 1]}"`); });
  // the drawer: a wooden edge, a paper bottom
  s += box(44, yT + 8, 1120, hT, SHADE, 4, ' opacity=".6"') + box(40, yT, 1120, hT, WOOD, 4) + line(`M52 ${yT + 7}H1148M52 ${yT + hT - 7}H1148`, WOOD2, 2) + box(58, yT + 16, 1084, hT - 32, '#C9C4B3', 1, ` stroke="${WOOD2}" stroke-width="3"`);
  const iS = PHOTOS1.findIndex((p) => p.k === 'h' && p.s === SCENE); const g = (p) => (p.i === iS ? 4 : p.i % 4);
  const pos = (i) => [c.X(65 + cw / 2 + (i % 10) * cw), yT + 27 + ch / 2 + Math.floor(i / 10) * ch];
  SEUILS.forEach((a, k) => { const b = SEUILS[k + 1] ?? 101; const L = PHOTOS1.map((p, i) => ({ ...p, i })).filter((p) => p.s >= a && p.s < b); const n = L.filter((p) => p.k === 'b').length;
    s += on(VS.filter((v) => v <= k + 1), L.map((p) => mini(P, p.k === 'b' ? 'b' : 'f', g(p), ...pos(p.i))).join(''), ` data-montre="${n}:${L.length - n}"`) + on(VS.filter((v) => v > k + 1), an(P, 'pop', L.map((p) => mini(P, 't', g(p), ...pos(p.i))).join('')), ` data-tait="${L.length}"`); });
  s += put(...pos(iS), `<rect x="-55" y="-33" width="110" height="66" rx="16" fill="none" stroke="${BRICK}" stroke-width="5"/>`);
  s += tiles(c, P, on, yX, t.box, VS, [(v) => seuilOf(v).bons, (v) => seuilOf(v).faux, (v) => seuilOf(v).tait], [BOTTLE, BRICK, SLATE]);
  return leger(P, s + legend(c, yL, [[use(`${P}b0`, 0, 0), 50, t.key[0]], [use(`${P}f0`, 0, 0), 50, t.key[1]], [use(`${P}t0`, 0, 0), 50, t.key[2]], [`<rect x="-46" y="-26" width="92" height="52" rx="14" fill="none" stroke="${BRICK}" stroke-width="5"/>`, 48, t.key[3]]], t.foot, 2) + close(css, P));
}

// ── 2. the same tomato plant, four habits ─────────────────────────────────
const PLANT = (k = 1) => put(0, 0, line('M0 120Q-4 40 2-120', BROWN, 6) + line('M14 124V-134', WOOD2, 5) + [[-34, 70, -64], [36, 48, 62], [-38, 10, -56], [38, -20, 54], [-32, -60, -44], [30, -88, 40], [0, -128, 0]].map(([x, y, a]) => put(x, y, TOMATE(), 0.62, a)).join('') + [[-16, 34], [20, 8], [-12, -26]].map(([x, y]) => disc(x, y, 9, BRICK) + line(`M${x - 5} ${y - 8}l5 3l5-3`, GREEN, 3)).join(''), k);
const DOIGTS = `${shape('M-40 260Q-52 190-44 150Q-42 114-20 84Q-4 66 8 78Q16 90 2 108Q-6 122-2 190V260Z', SKIN, ` stroke="${BROWN}" stroke-width="2.4"`)}${shape('M96 260V200Q88 140 50 112Q28 98 20 82Q26 68 44 76Q86 92 118 134Q134 170 136 260Z', SKIN, ` stroke="${BROWN}" stroke-width="2.4"`)}${line('M-14 88Q-6 82 2 86M28 84Q34 80 42 84', BROWN, 2)}`;
export function photo(t, rtl, k0 = HAB_DEF) {
  const c = ctx(rtl); const P = 'hb2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 272; const yP = y0 + 92; const hP = 620; const yX = yP + hP + 34; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46; const X = c.RX(40, 540);
  let s = sheet(P, H, t, MINI(P)) + title(c, t) + etiq(c, 40, y0 - 4, 1120, 74); HABITUDES.forEach((k) => { s += on(k, mid(c, 600, y0 + 45, t.nom[k], 1080, { size: 36 })); });
  // the photo print, white border, corners held by strips
  s += planche(X, yP, 540, hP, LABEL) + mid(c, 310, yP + hP - 22, t.vu, 500, { fill: SOFT, weight: 600 }) + `<clipPath id="${P}I"><rect x="${X + 22}" y="${yP + 22}" width="496" height="${hP - 90}"/></clipPath>`; const cx = X + 270; const cy = yP + 22 + (hP - 90) / 2; const fw = 496; const fh = hP - 90; const F = (fill) => box(X + 22, yP + 22, fw, fh, fill);
  const loin = F('#C3C9BE') + box(X + 22, cy + 96, fw, 200, '#A8977A') + line(`M${X + 22} ${cy + 96}H${X + 518}`, BROWN, 2) + [[-206, 60, 0.34, 'o'], [-150, 70, 0.4, 't'], [-96, 84, 0.3, 'h'], [104, 80, 0.34, 'h'], [150, 66, 0.42, 't'], [206, 62, 0.34, 'o']].map(([x, y, k, z]) => put(cx + x, cy + y, z === 't' ? PLANT(0.9) : z === 'o' ? RAMEAU() : HERBE(), z === 't' ? k : k * 2.2)).join('') + put(cx, cy + 52, PLANT(), 0.62) + line(span(0, 16).map((i) => `M${X + 34 + i * 29} ${cy + 150 + ((i * 37) % 90)}l7-5l8 5`).join(''), BROWN, 2.4);
  const ciel = F('#E9ECE6') + disc(cx + 128, cy - 150, 54, '#FFFFFF') + line(span(0, 11).map((i) => { const a = (i * Math.PI) / 6; return `M${r1(cx + 128 + 70 * Math.cos(a))} ${r1(cy - 150 + 70 * Math.sin(a))}L${r1(cx + 128 + 96 * Math.cos(a))} ${r1(cy - 150 + 96 * Math.sin(a))}`; }).join(''), '#FFFFFF', 7) + `<g style="filter:none">${put(cx - 10, cy - 24, TOMATE('#3F443A', '#2C2A24').replace(new RegExp(VEIN, 'g'), '#4A4F44'), 2.35, 4)}</g>` + put(cx - 26, cy + 26, DOIGTS, 1.08);
  const plat = F('#C9CCC6') + box(X + 58, yP + 52, fw - 72, fh - 60, '#DADCD6', 2, ` stroke="${EDGE}" stroke-width="2"`) + put(cx + 6, cy + 12, `<g opacity=".22">${TOMATE(INK, INK).replace(new RegExp(VEIN, 'g'), INK)}</g>`, 3.45) + put(cx, cy, TOMATE(), 3.45) + line(`M${X + 74} ${yP + fh - 34}h180${span(0, 9).map((i) => `M${X + 74 + i * 20} ${yP + fh - 34}v${i % 5 ? -8 : -14}`).join('')}`, INK, 3);
  const cadre = (x, y, w, h, inner, id) => box(x + 4, y + 6, w, h, INK, 0, ' opacity=".3"') + box(x, y, w, h, LABEL) + `<clipPath id="${P}${id}"><rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}"/></clipPath><g clip-path="url(#${P}${id})">${box(x + 9, y + 9, w - 18, h - 18, '#CFD2CB')}${inner}</g>`;
  const trois = F('#A9A491') + cadre(X + 40, yP + 40, 224, 260, put(X + 152, yP + 168, TOMATE(), 1.62), 'J') + cadre(X + 276, yP + 40, 224, 260, put(X + 388, yP + 168, TOMATE('#A9AD84', BROWN).replace(new RegExp(VEIN, 'g'), BROWN), 1.62), 'K') + cadre(X + 120, yP + 312, 300, 226, box(X + 129, yP + 486, 282, 60, '#A8977A') + put(X + 270, yP + 428, PLANT(), 0.66) + put(X + 180, yP + 470, HERBE(), 0.6) + put(X + 364, yP + 470, RAMEAU(), 0.6), 'L');
  s += `<g clip-path="url(#${P}I)">${[['loin', loin], ['ciel', ciel], ['plat', plat], ['trois', trois]].map(([k, z]) => on(k, z, ` data-vue="${k}"`)).join('')}</g>` + box(X + 22, yP + 22, fw, fh, 'none', 0, ` stroke="${INK}" stroke-width="2"`) + bande(X + 8, yP + 8, 74, -45, 20) + bande(X + 532, yP + 8, 74, 45, 20);
  // the 40 results, 5 by 8
  const X2 = c.RX(620, 540); s += planche(X2, yP, 540, hP, '#DDD9CB') + fiche(c, 636, yP + hP - 64, 508, 54) + mid(c, 890, yP + hP - 25, t.les, 480, { fill: SOFT, weight: 600 });
  HABITUDES.forEach((k) => { const q = habitude(k); s += on(k, an(P, 'slide', [...TABLE2[k]].map((z, i) => mini(P, z, i % 4, c.X(682 + (i % 5) * 104), yP + 44 + Math.floor(i / 5) * 66.5)).join('')), ` data-res="${q.bons}:${q.faux}:${q.refaire}"`); });
  s += tiles(c, P, on, yX, t.box, HABITUDES, [(k) => habitude(k).bons, (k) => habitude(k).faux, (k) => habitude(k).refaire], [BOTTLE, BRICK, SLATE]);
  return leger(P, s + legend(c, yL, [[use(`${P}b1`, 0, 0), 50, t.key[0]], [use(`${P}f1`, 0, 0), 50, t.key[1]], [use(`${P}r`, 0, 0), 50, t.key[2]]], t.foot) + close(css, P));
}

// ── 3. two cloth folders ──────────────────────────────────────────────────
export function test(t, rtl, k0 = DEC_DEF) {
  const c = ctx(rtl); const P = 'hb3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 272; const yP = y0 + 92; const hP = 720; const yX = yP + hP + 34; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  const petit = QUATRE.map((k, i) => `<g id="${P}p${i}">${put(0, 0, LEAF[k](), 0.235)}</g>`).join('') + `<g id="${P}d">${QUATRE.length ? tampon(16.5, 3) : ''}</g><g id="${P}n">${line('M-6 0H6', '#A7A08C', 3)}</g>`;
  let s = sheet(P, H, t, petit) + title(c, t) + etiq(c, 40, y0 - 4, 1120, 74); DECOUPES.forEach((k) => { s += on(k, mid(c, 600, y0 + 45, t.nom[k], 1080, { size: 36 })); });
  [0, 1].forEach((j) => { const x0 = 40 + j * 570; const X = c.RX(x0, 550);
    s += box(X + 6, yP + 9, 550, hP, SHADE, 5, ' opacity=".6"') + box(X, yP, 550, hP, CLOTH, 5) + box(X, yP, 550, hP, `url(#${P}C)`, 5) + line(`M${X + 9} ${yP + 9}H${X + 541}V${yP + hP - 9}H${X + 9}Z`, CLOTH2, 2, ' stroke-dasharray="7 6"') + line(`M${X + 275} ${yP - 1}V${yP + 26}M${X + 275} ${yP + hP - 26}V${yP + hP + 1}`, LABEL, 9);
    s += box(X + 20, yP + 92, 510, hP - 112, SHEET, 1, ` stroke="${CLOTH2}" stroke-width="2"`);
    s += fiche(c, x0 + 20, yP + 18, 510, 60); DECOUPES.forEach((k) => { const q = decoupe(k); const n = j ? q.photosT : q.photosA; s += j || k === 'nouvelle' || k === 'hasard' ? on(j ? (k === 'hasard' ? DECOUPES : []) : k === 'nouvelle' ? k : DECOUPES.filter((z) => z !== 'nouvelle'), entete(c, x0 + 275, yP + 60, t.dossiers[j], n, t.photos), ` data-n${j}="${n}"`) : ''; });
    span(0, FERMES).forEach((f) => { const bx = x0 + 32 + (f % 2) * 248; const by = yP + 102 + Math.floor(f / 2) * 150; const lx = bx + 22; s += num(c, lx, by + 78, 'ABCDEFG'[f], { on: SHEET, fill: f === FERMES ? BRICK : SOFT }); if (f === FERMES) s += fiche(c, x0 + 306, by + 16, 212, 100) + t.neuve.map((q, i) => mid(c, x0 + 412, by + 57 + i * 40, q, 200, { fill: BRICK })).join(''); });
    DECOUPES.forEach((k) => { const q = decoupe(k); const moi = j ? q.testees : q.apprises; const autre = j ? q.apprises : q.testees; let z = '';
      span(0, (FERMES + 1) * PAR_FERME - 1).forEach((p) => { const f = Math.floor(p / PAR_FERME); const i = p % PAR_FERME; const x = c.X(x0 + 32 + (f % 2) * 248 + 62 + (i % 5) * 38); const y = yP + 102 + Math.floor(f / 2) * 150 + 17 + Math.floor(i / 5) * 34.5; if (moi.has(p)) z += use(`${P}p${f % 4}`, x, y) + (autre.has(p) ? use(`${P}d`, x, y) : ''); else z += use(`${P}n`, x, y); });
      s += on(k, an(P, 'pop', z), ` data-dossier="${j}:${moi.size}:${[...moi].filter((p) => autre.has(p)).length}"`); }); });
  s += tiles(c, P, on, yX, t.box, DECOUPES, [(k) => decoupe(k).annonce, (k) => decoupe(k).rencontre, (k) => decoupe(k).ecart, (k) => decoupe(k).communes], [BOTTLE, SLATE, BRICK, INK]);
  return leger(P, s + legend(c, yL, [[put(0, 0, use(`${P}p0`, 0, 0), 1.3), 20, t.key[0]], [put(0, 0, use(`${P}p0`, 0, 0) + use(`${P}d`, 0, 0), 1.3), 24, t.key[1]], [use(`${P}n`, 0, 0), 14, t.key[2]]], t.foot) + close(css, P));
}
// the name of a folder, a visible gap, then the number of photos
function entete(c, x, y, nom, n, mot) { const k = 34 * (c.rtl ? 0.47 : 0.53); const a = room(nom) * k; const b = String(n).length * 34 * 0.56; const d = room(mot) * k; const g = 14; const all = a + 34 + b + g + d; over(`${nom} ${n} ${mot}`, 500, all / room(`${nom} ${n} ${mot}`)); const x0 = x - all / 2; return mid(c, x0 + a / 2, y, nom, a + 12) + num(c, x0 + a + 34 + b / 2, y, n, { fill: BRICK }) + mid(c, x0 + a + 34 + b + g + d / 2, y, mot, d + 12, { fill: SOFT, weight: 600 }); }

// ── 4. the day of 30 photos, three pieces of furniture ────────────────────
const RESEAU = (ok) => span(0, 2).map((i) => box(-12 + i * 9, 6 - (6 + i * 6), 6.4, 6 + i * 6, ok ? BOTTLE : 'none', 0, ok ? '' : ` stroke="${BRICK}" stroke-width="1.8"`)).join('') + (ok ? '' : line('M-15 9L16-13', BRICK, 4));
export function lieu(t, rtl, k0 = LIEU_DEF) {
  const c = ctx(rtl); const P = 'hb4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 272; const yJ = y0 + 92; const hJ = 268; const yP = yJ + hJ + 30; const hP = 560; const yX = yP + hP + 34; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  const defs = QUATRE.map((k, i) => `<g id="${P}s${i}">${planche(-27, -31, 54, 62)}${put(0, -2, LEAF[k](), 0.38)}</g>`).join('') + `<g id="${P}v"><rect x="-25" y="-29" width="50" height="58" fill="none" stroke="${SHADE}" stroke-width="2" stroke-dasharray="5 5"/></g><g id="${P}y">${RESEAU(true)}</g><g id="${P}z">${RESEAU(false)}</g><g id="${P}q">${box(-15, -11, 30, 22, LABEL, 0, ` stroke="${INK}" stroke-width="2"`)}${line('M-9 5H9', INK, 2.2, ' stroke-dasharray="3 4"')}</g>`;
  let s = sheet(P, H, t, defs) + title(c, t) + etiq(c, 40, y0 - 4, 1120, 74); LIEUX.forEach((k) => { s += on(k, mid(c, 600, y0 + 45, t.nom[k], 1080, { size: 36 })); });
  s += planche(40, yJ, 1120, hJ, SHEET) + mid(c, 600, yJ + 44, t.jour, 1060, { on: SHEET, fill: SOFT, weight: 600 });
  JOUR.forEach((p) => { const x = c.X(86 + (p.i % 15) * 73.4); const y = yJ + 90 + Math.floor(p.i / 15) * 102; s += use(`${P}s${p.i % 4}`, x, y) + use(`${P}${p.reseau ? 'y' : 'z'}`, x - 14, y + 42) + (p.doute ? use(`${P}q`, x + 16, y + 34) : ''); });
  const w = 356; const slot = (z, i) => [c.X(40 + z * 382 + w / 2 - 115 + (i % 5) * 57.5), yP + 124 + Math.floor(i / 5) * 70];
  [0, 1, 2].forEach((z) => { const x0 = 40 + z * 382; const X = c.RX(x0, w);
    if (z === 0) s += box(X + 6, yP + 8, w, hP, SHADE, 34, ' opacity=".6"') + box(X, yP, w, hP, INK, 34) + box(X + 16, yP + 74, w - 32, hP - 126, SHEET, 6) + disc(X + w / 2, yP + hP - 26, 15, 'none', ` stroke="${EDGE}" stroke-width="3"`);
    if (z === 1) s += box(X + 6, yP + 8, w, hP, SHADE, 4, ' opacity=".6"') + box(X, yP, w, hP, CLOTH, 4) + box(X, yP, w, hP, `url(#${P}C)`, 4) + box(X + 16, yP + 74, w - 32, hP - 126, SHEET, 1) + line(`M${X} ${yP + hP - 26}H${X + w}`, LABEL, 9) + shape(`M${X + w / 2} ${yP + hP - 26}q-34-20-40 0q6 18 40 0q34-20 40 0q-6 18-40 0Z`, LABEL, ` stroke="${CLOTH2}" stroke-width="2.4"`) + line(`M${X + w / 2} ${yP + hP - 26}l-16 20M${X + w / 2} ${yP + hP - 26}l16 20`, LABEL, 6);
    if (z === 2) s += box(X + 6, yP + 8, w, hP, SHADE, 4, ' opacity=".6"') + box(X, yP, w, hP, WOOD, 4) + box(X + 7, yP + 7, w - 14, hP - 14, 'none', 2, ` stroke="${WOOD2}" stroke-width="2.6"`) + box(X + 16, yP + 74, w - 32, hP - 126, SHEET, 1, ` stroke="${WOOD2}" stroke-width="3"`) + line(`M${X + 20} ${yP + hP - 44}H${X + w - 20}`, WOOD2, 2.4) + [0.3, 0.7].map((q) => disc(X + w * q, yP + hP - 25, 8, '#C8AE78', ` stroke="${WOOD2}" stroke-width="2.4"`)).join('');
    s += fiche(c, x0 + 54, yP + 14, w - 108, 52) + mid(c, x0 + w / 2, yP + 51, t.zones[z], w - 118) + JOUR.map((p) => use(`${P}v`, ...slot(z, p.i))).join('');
    uniq(LIEUX, (k) => lieuOf(k)[['tel', 'route', 'serv'][z]].join()).filter(Boolean).forEach((v) => { const L = v.split(',').map(Number); s += on(LIEUX.filter((k) => lieuOf(k)[['tel', 'route', 'serv'][z]].join() === v), an(P, 'slide', L.map((i) => use(`${P}s${i % 4}`, ...slot(z, i))).join('')), ` data-zone="${z}:${L.length}"`); }); });
  s += tiles(c, P, on, yX, t.box, LIEUX, [(k) => lieuOf(k).place, (k) => lieuOf(k).attente, (k) => lieuOf(k).mo, (k) => lieuOf(k).sorties], [BOTTLE, SLATE, INK, BRICK], (v, i) => (i === 2 && v ? dec(t.l, v) : v));
  return leger(P, s + legend(c, yL, [[put(2, 2, RESEAU(true), 1.6), 24, t.key[0]], [put(2, 2, RESEAU(false), 1.6), 26, t.key[1]], [use(`${P}q`, 0, 0), 18, t.key[2]]], t.foot) + close(css, P));
}

// ── 5. the tray of 24 surprises ───────────────────────────────────────────
const fantome = (inner, col) => inner.replace(/(fill|stroke)="#[0-9A-Fa-f]{6}"/g, (m, a) => `${a}="${col}"`);
const VUES = {
  saine: () => [POIVRON() + span(0, 13).map((i) => disc(-16 + ((i * 23) % 34), -40 + ((i * 31) % 74), 2.2, SHEET)).join(''), LEAF.vigne() + [[-20, 10], [14, -14], [24, 16], [-8, -30], [4, 22]].map(([x, y]) => shape(`M${x} ${y - 9}q8 10 0 15q-8-5 0-15Z`, '#C7D6DC', ` stroke="${SLATE}" stroke-width="1.6"`)).join(''), put(0, 26, HARICOT('#A9B07A'), 0.6), POIVRON() + shape('M0 46C14 36 28 14 27-8C26-34 6-54 0-62Z', INK, ' opacity=".38"'), LEAF.vigne() + shape('M30-34L6 4L22 2L14 22L64 4L58-24Z', SHEET, ` stroke="${BROWN}" stroke-width="1.6"`), put(0, 0, TOMATE()) + [[-30, 18, 7], [-22, 26, 4], [12, -34, 7], [22, -26, 4], [36, 14, 6]].map(([x, y, r]) => shape(`M${x - r} ${y}q${r * 0.3} ${-r} ${r} ${-r * 0.8}q${r * 1.3}-1 ${r * 0.9} ${r}q${r * 0.2} ${r * 0.8}-${r} ${r * 0.7}q-${r}-1-${r * 0.9}-${r * 0.9}Z`, WOOD2)).join('')],
  autre: () => [LEAF.figue(), ROQUETTE(), HERBE(), ORTIE(), CHENE(), TREFLE(), PALME()],
  objet: () => [shape('M-26 62V20Q-44 6-46-8Q-40-16-32-8L-20 6V-40Q-18-50-10-40V-8V-52Q-6-62 2-52V-10V-48Q8-58 14-46V-6V-36Q20-44 26-34V18Q26 34 18 42V62Z', SKIN, ` stroke="${BROWN}" stroke-width="2.6" stroke-linejoin="round"`), shape('M-56 50Q-50 14-26 18Q-14-10 8 6Q30-6 38 20Q56 24 58 50Z', '#8A7050', ` stroke="${BROWN}" stroke-width="2.4"`) + line('M-34 38l8-6l8 5M-6 26l9-6l8 6M20 40l8-6l9 5M-12 46l6-4l7 4', WOOD2, 3), box(-54, -52, 108, 108, '#D5D1C2') + `<g opacity=".55">${put(4, 6, fantome(PALME(), '#7C786B'), 0.95, 24)}</g>`, line('M0-58Q-12-46 0-34', INK, 2.6) + shape('M-26-18L0-38L26-18V52H-26Z', LABEL, ` stroke="${INK}" stroke-width="2.6"`) + `<circle cx="0" cy="-22" r="5" fill="${SHEET}" stroke="${INK}" stroke-width="2.2"/>` + line(`${plume(-15, 6, 30, 0.9)}${plume(-15, 24, 24, 0.8)}M-15 40H12`, SOFT, 2.6)],
  refaire: () => [[[-10, 4], [0, 0], [10, -4]].map(([x, y]) => `<g opacity=".34">${put(x, y, LEAF.vigne(), 0.88)}</g>`).join(''), box(-56, -54, 112, 114, '#2E2B27') + `<g opacity=".5">${put(0, 0, fantome(HARICOT(), '#6A665C'), 0.8)}</g>`, box(-56, -54, 112, 114, '#CBD0C6') + box(-56, 34, 112, 26, '#A8977A') + put(0, 24, POIVRON(), 0.2), box(-56, -54, 112, 114, '#F6F6F0') + line('M0 0L-52-50M0 0L52-50M0 0V-54M0 0L-56-4M0 0L56-4', '#D9D7C6', 5) + fantome(POIVRON(), '#26231E'), put(-12, 0, ORTIE()) + shape('M60-54V60H-6Q-22 26 8-4Q28-26 24-54Z', '#A5714F', ` stroke="${BROWN}" stroke-width="2"`)],
  technicien: () => [POIVRON(OLIVE2) + [[-10, 14], [-16, -6], [-6, -26]].map(([x, y]) => disc(x, y, 6, BROWN) + disc(x, y, 2.6, VEIN)).join('') + line('M8 26q6-6 12-2M8 8q7-7 14-2M8-12q6-6 12-2M6-30q5-5 9-1', LABEL, 4), put(-20, 6, LEAF.vigne(), 0.8, -12) + put(24, 0, LEAF.figue(), 0.8, 12)],
};
export function liste(t, rtl, st0 = REP_DEF) {
  const c = ctx(rtl); const P = 'hb5'; const css = [base(P)]; const on = makerT(P, css, st0); const y0 = 272; const hR = 290; const hP = 4 * hR + 44; const yX = y0 + hP + 34; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46; const cw = 154;
  let s = sheet(P, H, t) + title(c, t) + box(44, y0 + 8, 1120, hP, SHADE, 4, ' opacity=".6"') + box(40, y0, 1120, hP, WOOD, 4) + box(56, y0 + 16, 1088, hP - 32, '#C9C4B3', 1, ` stroke="${WOOD2}" stroke-width="3"`);
  // group: row, first column, columns covered by its heading
  const LIEU5 = { saine: [0, 0, 7], autre: [1, 0, 7], objet: [2, 0, 3.8], technicien: [2, 3.8, 3.2], refaire: [3, 0, 7] }; const V5 = Object.fromEntries(REPONSES.map((k) => [k, VUES[k]()]));
  REPONSES.forEach((k) => { const [r, col, n] = LIEU5[k]; const y = y0 + 26 + r * hR; const x = 61 + col * cw; const N = SURPRISES[k]; const W = n * cw; const L = span(0, N - 1).map((i) => (k === 'technicien' ? x + W / 2 + (i - 0.5) * cw : x + (k === 'objet' ? 73 + i * 146 : cw / 2 + i * cw))); const yc = y + 172;
    s += fiche(c, x + 5, y + 2, W - 10, 58) + say(c, x + 72, y + 43, t.nom[k], W - 82, { size: k === 'technicien' ? 32 : 34 }) + on({ [k]: true }, at(c, x + 38, y + 30, line('M-15 1L-4 13L17-13', BOTTLE, 7))) + on({ [k]: false }, at(c, x + 38, y + 30, `<rect x="-14" y="-14" width="28" height="28" fill="none" stroke="${SOFT}" stroke-width="3.4"/>`));
    s += L.map((q, i) => { const X = c.X(q); return planche(X - 70, yc - 98, 140, 206) + put(X, yc - 30, V5[k][i], 0.98); }).join('');
    s += on({ [k]: true }, L.map((q) => { const X = c.X(q); return an(P, 'glue', bande(X, yc + 24, 52, -5, 12)) + box(X - 52, yc + 48, 104, 48, LABEL, 0, ` stroke="${INK}" stroke-width="2.2"`) + line(`${plume(X - 42, yc + 69, 80, 1)}${plume(X - 42, yc + 86, 56, 0.8)}`, INK, 2.8); }).join(''), ` data-classe="${k}:${N}"`);
    s += on({ [k]: false }, L.map((q) => put(c.X(q), yc + 70, box(-52 + 3, -24 + 4, 104, 48, INK, 0, ' opacity=".25"') + box(-52, -24, 104, 48, LABEL, 0, ` stroke="${INK}" stroke-width="2.2"`) + croix(14, 7) + line('M-42 12H-24M24 12H42', SHADE, 2.4), 1, -11)).join(''), ` data-faux="${k}:${N}"`); });
  const w3 = 360; [[(st) => reponses(st).n, BOTTLE, REPONSES.length], [(st) => reponses(st).faux, BRICK, NS], [(st) => reponses(st).ok, SLATE, NS]].forEach(([get, col, sur], i) => { const x = 40 + i * (w3 + 20); s += etiq(c, x, yX, w3, 214) + t.box[i].map((q, j) => mid(c, x + w3 / 2, yX + 54 + j * 40, q, w3 - 34, { fill: SOFT, weight: 600 })).join(''); uniq(ETATS5, get).forEach((v) => { s += on(ETATS5.filter((st) => get(st) === v), an(P, 'pop', num(c, x + w3 / 2, yX + 180, `${v}${t.sur}${sur}`, { size: 72, fill: col })), ` data-b${i}="${v}"`); }); });
  const cle = (ok) => (ok ? box(-34, -20, 68, 40, LABEL, 0, ` stroke="${INK}" stroke-width="2.2"`) + line(`${plume(-25, -3, 50, 0.8)}${plume(-25, 12, 34, 0.7)}`, INK, 2.6) : put(0, 0, box(-34, -20, 68, 40, LABEL, 0, ` stroke="${INK}" stroke-width="2.2"`) + croix(12, 6), 1, -12));
  return leger(P, s + legend(c, yL, [[cle(true), 36, t.key[0]], [cle(false), 38, t.key[1]]], t.foot) + close(css, P));
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const seuilControls = (locale) => { const q = of(locale, 'seuil'); return { type: 'range', label: q.label, min: SE.min, max: SE.max, step: SE.step, default: SE.def, format: q.format, readout: q.say }; };
export const photoControls = choice('photo', HABITUDES, HAB_DEF);
export const testControls = choice('test', DECOUPES, DEC_DEF);
export const lieuControls = choice('lieu', LIEUX, LIEU_DEF);
export const listeControls = (locale) => { const q = of(locale, 'liste'); return { type: 'toggles', label: q.label, options: REPONSES.map((value) => ({ value, label: q.options[value], on: !!REP_DEF[value] })), readout: q.say }; };
