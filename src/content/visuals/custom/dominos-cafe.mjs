// Bespoke animated figures for the 2027 post "Application de parrainage" (a program pays exactly what its rule says).
// One world: dominoes on a café table. Pale veined marble with a brass rim, ivory tiles with black pips, green lacquered trays, slates written in chalk, a brass
// plate, a glass of tea with mint seen from above, a folded newspaper that cannot be read, a stick of chalk. No face, no hand, nobody is drawn; no game for money.
// A customer = a tile with pips; a false account = a cracked tile with no pips; an invitation = two halves that touch by the same number of pips; a lost referrer =
// a gap between two tiles; a family = two tiles in one wooden stand; a reward = a brass band around a tile; a cap = a brass bar over the stacks.
// States differ by their drawing (crack, blank, band, hatching, dashed edge, gap), never by colour alone.
//  coverArt(): the cover; a chain of tiles on a round table, and a gap.
//  depart():   reader-driven choice (data-choice): four moments at which the reward leaves, on the same 412 registrations.
//  vagues():   reader-driven range (data-v, 1 to 5): a start and five waves, one pip per customer.
//  chemins():  reader-driven toggles (data-t-*): five gaps that close, and a hundred people invited.
//  plafond():  reader-driven range (data-v, 1 to 5 for a cap of 1, 2, 3, 5 or 10): sixty-one stacks under a brass bar.
//  tri():      reader-driven choice (data-choice): four rules, a tray of stopped accounts, a tray of those that pass, a slate of cases to read.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a slate, a card,
// a brass plate or a plain board, never on tiles, pips or the rim of the table. Animation is CSS only. A reader-driven state only switches when the SVG sits inside
// the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left, Latin words do not.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, MOMENTS, MOM_DEF, GR, GROUPES, paye, depart as departOf, INV, DEPART, VAGUES, vagues as vaguesOf, dec, VOIES, VOIE_N, VOIE_DEF, ETATS3, chemins as cheminsOf,
  PL, CAPS, PARRAINS, plafond as plafondOf, TRI, TRI_DEF, VRAIS, SCENE, N_VRAIS, N_PARRAINS, tri as triOf,
} from './dominos-cafe-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#1F1B17'; const SOFT = '#4C443B'; const PAPIER = '#FBF6E8'; const IVOIRE = '#F5ECD6'; const IVOIRE2 = '#CDBE9B'; const IVOIRE3 = '#8E7F5F';
const VERT = '#15493B'; const VERT1 = '#1F6150'; const VERT2 = '#0C2E25'; const LAITON = '#C99C45'; const LAITON1 = '#EFCB7E'; const LAITON2 = '#7A5819'; const AMBRE = '#8A3F0B'; const AMBRE1 = '#C46A1B'; const AMBRE2 = '#5E2A06';
const ARDOISE = '#252E2D'; const ARDOISE1 = '#394543'; const CRAIE = '#F6F3E9'; const CRAIE2 = '#F3CF86'; const NOYER = '#6A4427'; const NOYER2 = '#3E2614'; const NOYER1 = '#8F6340'; const MARBRE = '#DCDDD5'; const VEINE = '#B4BAB1'; const VEINE2 = '#C9B78F'; const SOL = '#1B2421'; const SOL1 = '#26322E'; const OMBRE = '#101613'; const MENTHE = '#3E8A4F';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PAPIER, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PAPIER, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const use = (id, x, y, k = 1, rot = 0) => (k === 1 && !rot ? `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>` : `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${Math.round(k * 1000) / 1000})`}"/>`);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-vapeur{animation:${P}-vapeur 4.2s ease-in-out infinite alternate}@keyframes ${P}-vapeur{0%{transform:rotate(-7deg)}100%{transform:rotate(9deg)}}.${P}-pousse{animation:${P}-pousse 2.8s ease-in-out infinite alternate}@keyframes ${P}-pousse{0%,35%{transform:translate(0,0) rotate(0deg)}100%{transform:translate(7px,-3px) rotate(3deg)}}.${P}-lueur{animation:${P}-lueur 2.4s ease-in-out infinite alternate}@keyframes ${P}-lueur{0%{opacity:.35}100%{opacity:.9}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-tombe{0%{opacity:0;transform:translate(0,-16px)}100%{opacity:1;transform:none}}@keyframes ${P}-glisse{0%{opacity:.1;transform:translate(0,-34px)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-vapeur,svg .${P}-pousse,svg .${P}-lueur,svg .${P}-pop,svg .${P}-tombe,svg .${P}-glisse{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', tombe: '.4s', glisse: '.45s' };
// d: seconds before it moves, so that a row falls one tile after the other
const an = (P, z, inner, d = 0) => `<g class="${P}-${z}"${d ? ` style="animation-delay:${Math.round(d * 100) / 100}s"` : ''}>${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a tile slides in, a row falls, a number settles
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── dominoes ──────────────────────────────────────────────────────────────
const PTS = { 0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const rond = (x, y, r) => `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0`;
const pips = (n, cy, u) => PTS[n].map(([x, y]) => rond(x * u * 0.27, cy + y * u * 0.27, u * 0.1)).join('');
// an upright tile centred on 0 0: a half is u by u, a on top, b below; o.fente draws a crack
const tuile = (a, b, u, o = {}) => { const e = u > 40 ? u * 0.05 : 1.6; const r = r1(u * 0.14); const p = pips(a, -u / 2, u) + pips(b, u / 2, u); return box(-u / 2 + e, -u + e * 1.8, u, 2 * u, OMBRE, r, ' opacity=".45"') + box(-u / 2, -u, u, 2 * u, o.fond || IVOIRE, r, ` stroke="${o.bord || IVOIRE3}" stroke-width="${r1(Math.max(1.4, u * 0.035))}"`) + line(`M${r1(-u * 0.36)} 0H${r1(u * 0.36)}`, IVOIRE3, r1(Math.max(1.4, u * 0.04))) + (u > 40 ? disc(0, 0, u * 0.055, LAITON, ` stroke="${LAITON2}" stroke-width="1.6"`) : '') + (p ? shape(p, INK) : '') + (o.fente ? line(`M${r1(u * 0.48)} ${r1(-u * 0.72)}L${r1(u * 0.12)} ${r1(-u * 0.36)}L${r1(u * 0.28)} ${r1(-u * 0.06)}L${r1(-u * 0.2)} ${r1(u * 0.34)}L${r1(-u * 0.04)} ${r1(u * 0.62)}L${r1(-u * 0.48)} ${r1(u * 0.78)}`, INK, r1(Math.max(1.8, u * 0.06))) : ''); };
const vide = (u, col = CRAIE, f = 'none') => `<rect x="${r1(-u / 2)}" y="${-u}" width="${u}" height="${2 * u}" rx="${r1(u * 0.14)}" fill="${f}" stroke="${col}" stroke-width="${r1(Math.max(2, u * 0.05))}" stroke-dasharray="${u > 40 ? '9 8' : '5 4'}"/>`;
// the brass band of a reward
const bague = (u) => box(-u / 2 - u * 0.06, -u * 0.19, u * 1.12, u * 0.38, LAITON, r1(u * 0.08), ` stroke="${LAITON2}" stroke-width="${r1(Math.max(1.4, u * 0.04))}"`) + line(`M${r1(-u * 0.5)} ${r1(-u * 0.06)}H${r1(u * 0.5)}`, LAITON1, r1(Math.max(1.2, u * 0.05)));
const hachures = (id, a, b, pas = 14) => `<pattern id="${id}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${pas}" height="${pas}" fill="${a}"/><rect width="${r1(pas * 0.36)}" height="${pas}" fill="${b}"/></pattern>`;
// lying tile: the first half towards the start of the line
const couche = (c, a, b, u, o) => `<g transform="rotate(${c.rtl ? 90 : -90})">${tuile(a, b, u, o)}</g>`;

// ── the table ─────────────────────────────────────────────────────────────
const THE = (P) => disc(4, 7, 50, OMBRE, ' opacity=".35"') + disc(0, 0, 50, PAPIER, ` stroke="${VERT1}" stroke-width="5"`) + `<circle r="41" fill="none" stroke="${LAITON}" stroke-width="2.4"/>` + disc(0, 0, 31, AMBRE1, ` stroke="${LAITON2}" stroke-width="4"`) + disc(0, 0, 25, AMBRE) + `<g class="${P}-vapeur">${shape('M-4 2C-22-8-20-20-4-20C4-14 4-6-4 2ZM-2 2C14-6 20 4 14 14C4 16-2 10-2 2Z', MENTHE, ` stroke="${VERT2}" stroke-width="2"`)}</g>` + line('M-20-14A25 25 0 0 1-4-24', CRAIE2, 3.4, ' opacity=".8"');
const JOURNAL = box(-83, -33, 174, 76, OMBRE, 3, ' opacity=".35"') + box(-87, -38, 174, 76, '#E9E5D8', 3, ` stroke="${IVOIRE3}" stroke-width="2.4"`) + box(-76, -27, 92, 12, SOFT, 2) + line(span(0, 4).map((i) => `M-76 ${-5 + i * 8}H${[14, 8, 15, 10, 2][i]}M28 ${-5 + i * 8}H${[76, 72, 77, 70, 75][i]}`).join(''), '#8C877A', 2.4) + box(28, -27, 48, 14, '#8C877A', 2) + line('M-87 0H-94M87 0H94', IVOIRE3, 0.1);
const CRAIE_ = box(-34, -6, 68, 13, CRAIE, 6, ` stroke="${IVOIRE2}" stroke-width="2.4"`);
// veins: long quiet curves, the same on every figure
const veines = (H) => { const L = []; span(0, 5).forEach((i) => { const x0 = -40 + i * 245; let d = `M${x0} 140q${i % 2 ? 60 : -40} 120 20 260`; for (let y = 400; y < H; y += 260) d += `t${[30, -24, 44, -36][(i + Math.round(y / 260)) % 4]} 260`; L.push(line(d, i % 3 === 1 ? VEINE2 : VEINE, i % 2 ? 3.4 : 2.2, ' opacity=".75"')); }); return L.join(''); };
const table = (P, c, H) => { const X = c.X; const arc = (y) => `M-10 ${y + 64}Q600 ${y - 60} 1210 ${y + 64}V${H + 10}H-10Z`; return box(0, 0, 1200, H, SOL) + line(span(0, 7).map((i) => `M${i * 180 - 60} 0L${i * 180 - 100} 120`).join(''), SOL1, 5) + shape(arc(10), OMBRE, ' opacity=".6"') + shape(arc(2), LAITON, ` stroke="${LAITON2}" stroke-width="4"`) + line('M-10 76Q600-50 1210 76', LAITON1, 3) + shape(arc(20), MARBRE, ` stroke="${LAITON2}" stroke-width="3"`) + veines(H)
  + put(X(150), 122, JOURNAL, 0.72, c.rtl ? 7 : -7) + put(X(292), 104, tuile(3, 5, 34), 1, c.rtl ? -28 : 28) + put(X(372), 92, `<g class="${P}-pousse">${tuile(2, 2, 34)}</g>`, 1, c.rtl ? 66 : -66) + put(X(600), 88, THE(P), 0.94) + put(X(786), 90, CRAIE_, 1, c.rtl ? 12 : -12) + put(X(900), 98, tuile(6, 4, 34), 1, c.rtl ? -78 : 78) + put(X(990), 104, tuile(0, 1, 34), 1, c.rtl ? 18 : -18) + put(X(1080), 116, tuile(4, 1, 34), 1, c.rtl ? -52 : 52); };
const sheet = (P, c, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${defs}</defs>${table(P, c, H)}`;

// a slate in its wooden frame, a green lacquered tray, a paper card, a brass plate
const ardoise = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 9, w, h, OMBRE, 12, ' opacity=".4"') + box(X, y, w, h, NOYER, 12, ` stroke="${NOYER2}" stroke-width="4"`) + line(`M${X + 12} ${y + 7}H${X + w - 12}`, NOYER1, 3) + box(X + 15, y + 15, w - 30, h - 30, ARDOISE, 4, ` stroke="${NOYER2}" stroke-width="3"`); };
const plateau = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 5, y + 9, w, h, OMBRE, 20, ' opacity=".4"') + box(X, y, w, h, VERT, 20, ` stroke="${LAITON}" stroke-width="7"`) + `<rect x="${r1(X + 9)}" y="${y + 9}" width="${r1(w - 18)}" height="${h - 18}" rx="13" fill="none" stroke="${VERT2}" stroke-width="5"/>`; };
const carte = (c, x, y, w, h, fill = PAPIER) => { const X = c.RX(x, w); return box(X + 4, y + 6, w, h, OMBRE, 8, ' opacity=".35"') + box(X, y, w, h, fill, 8, ` stroke="${IVOIRE2}" stroke-width="3"`); };
const plaque = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 4, y + 7, w, h, OMBRE, 12, ' opacity=".4"') + box(X, y, w, h, LAITON, 12, ` stroke="${LAITON2}" stroke-width="4"`) + line(`M${X + 14} ${y + 7}H${X + w - 14}`, LAITON1, 3) + [X + 24, X + w - 24].map((q) => disc(q, y + h / 2, 7, LAITON1, ` stroke="${LAITON2}" stroke-width="2.4"`) + line(`M${q - 4} ${y + h / 2 - 3}L${q + 4} ${y + h / 2 + 3}`, LAITON2, 2)).join(''); };

const Y0 = 178; const HT = 206; const YC = Y0 + HT + 28;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return ardoise(c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 80, t.title, 1040, { size: 54, weight: 800, on: ARDOISE, fill: CRAIE }) + mid(c, 600, Y0 + 130, a, 1070, { fill: CRAIE, weight: 600, on: ARDOISE }) + mid(c, 600, Y0 + 176, b, 700, { fill: CRAIE2, on: ARDOISE }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const nomPlaque = (c, on, L, y, size = 38) => plaque(c, 40, y, 1120, 78) + L.map(([k, w]) => on(k, mid(c, 600, y + 52, w, 1040, { size, on: LAITON }))).join('');
// legend: [drawing centred on 0 0, half-width, word], then one sentence
const legH = (rows) => 70 + rows * 100;
const fondT = (d) => box(-34, -38, 68, 76, VERT, 8) + d;
const legend = (c, y, rows, foot) => { let s = carte(c, 40, y, 1120, legH(rows.length)); rows.forEach((L, r) => { const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(90, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && (gap < 30 || all > 1060)) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 62 + r * 100, d) + say(c, x + 2 * h + 18, y + 74 + r * 100, w, 620, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + legH(rows.length) - 20, foot, 1090, { fill: SOFT, weight: 600 }); };
// results: three large tiles lying side by side, the words on the first half, the number on the second
const HR = 250;
const grande = (c, x, y, w, L) => { const X = c.RX(x, w); return box(X + 6, y + 10, w, HR, OMBRE, 24, ' opacity=".4"') + box(X, y, w, HR, IVOIRE2, 24, ` stroke="${IVOIRE3}" stroke-width="3"`) + box(X + 4, y + 3, w - 8, HR - 13, IVOIRE, 21) + line(`M${r1(X + 26)} ${y + 120}H${r1(X + w - 26)}`, IVOIRE3, 4) + disc(X + w / 2, y + 120, 9, LAITON, ` stroke="${LAITON2}" stroke-width="2.4"`) + L.map((q, j) => mid(c, x + w / 2, y + 50 + j * 42, q, w - 34, { fill: SOFT, weight: 600, size: 34, on: IVOIRE })).join(''); };
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = () => 82) => { const n = gets.length; const gap = 22; const w = (1120 - gap * (n - 1)) / n; return gets.map((g, i) => { const x = 40 + i * (w + gap); return grande(c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 207, show(v, i), { size: size(i, v), fill: cols[i], on: IVOIRE })), ` data-b${i}="${v}"`)).join(''); }).join(''); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'dm0'; const H = 670; const X = c.X; const m = rtl ? -1 : 1;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}${box(0, 0, 1200, H, SOL)}${line(span(0, 8).map((i) => `M${i * 170 - 60} 0L${i * 170 - 220} 670`).join(''), SOL1, 6)}`;
  s += disc(X(930) + 8, 352, 372, OMBRE, ' opacity=".6"') + disc(X(930), 340, 370, LAITON, ` stroke="${LAITON2}" stroke-width="5"`) + `<circle cx="${X(930)}" cy="340" r="360" fill="none" stroke="${LAITON1}" stroke-width="4"/>` + disc(X(930), 340, 346, MARBRE, ` stroke="${LAITON2}" stroke-width="4"`);
  s += line(`M${X(690)} 120C${X(780)} 220 ${X(740)} 330 ${X(850)} 420S${X(930)} 610 ${X(1010)} 660M${X(1010)} 20C${X(1000)} 130 ${X(1100)} 190 ${X(1090)} 320S${X(1180)} 480 ${X(1170)} 560`, VEINE, 3.4, ' opacity=".8"') + line(`M${X(840)} 40C${X(880)} 160 ${X(960)} 230 ${X(940)} 340S${X(1040)} 520 ${X(1030)} 600`, VEINE2, 2.6, ' opacity=".8"');
  // the chain: halves that touch have the same number of pips; then a gap, and a tile that looks for its place
  const T = (x, y, a, b, r, k = '') => put(X(x), y, k ? `<g class="${P}-${k}">${tuile(a, b, 74)}</g>` : tuile(a, b, 74), 1, r * m);
  s += T(760, 200, 5, 3, -90) + T(911, 200, 3, 6, -90) + T(1025, 237, 6, 2, 0) + T(1025, 388, 2, 4, 0) + put(X(912), 425, vide(74, LAITON2), 1, 90) + T(762, 434, 1, 5, -78, 'pousse');
  s += put(X(1128), 150, THE(P), 1.24) + put(X(880), 590, CRAIE_, 1.1, -18 * m) + put(X(1124), 560, tuile(0, 0, 60, { fente: true }), 1, 32 * m);
  s += ardoise(c, 40, 44, 590, 582) + say(c, 90, 126, t.eyebrow, 480, { size: 32, fill: CRAIE2, on: ARDOISE }); const n = t.title.length; const step = rtl ? 126 : 104;
  t.title.forEach((l, i) => { s += say(c, 88, (rtl ? 250 : 246) + i * step, l, 530, { size: t.titleSize, weight: 800, on: ARDOISE, fill: CRAIE }); });
  s += say(c, 90, 474 + (n - 2), t.subtitle[0], 525, { size: 33, on: ARDOISE, fill: CRAIE }) + say(c, 90, 526, t.subtitle[1], 525, { size: 33, on: ARDOISE, fill: CRAIE2 }) + say(c, 90, 586, 'symloop.com', 300, { size: 26, fill: CRAIE, on: ARDOISE });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four hundred and twelve registrations ──────────────────────────────
const FACE = { rien: [0, 0], passee: [1, 0, { fente: true }], une: [1, 1], deux: [2, 2] };
export function depart(t, rtl, k0 = MOM_DEF) {
  const c = ctx(rtl); const P = 'dm1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const u = 24;
  const yF = YC + 108; const hF = 330; const yA = yF + hF + 28; const COL = 32; const rh = 60; const rows = Math.ceil(SCENE.inscrits / COL); const hA = rows * rh + 44; const yX = yA + hA + 32; const yL = yX + HR + 32; const H = yL + legH(2) + 46;
  let s = sheet(P, c, H, t, GR.map((g) => `<g id="${P}${g}">${tuile(FACE[g][0], FACE[g][1], u, FACE[g][2])}</g>`).join('') + `<g id="${P}b">${bague(u)}</g>`) + title(P, c, t) + nomPlaque(c, on, MOMENTS.map((k) => [k, t.nom[k]]), YC);
  // the road of an order: each tile starts with the number of pips on which the one before it ends, and the brass band shows where the reward leaves
  s += ardoise(c, 40, yF, 1120, hF);
  MOMENTS.forEach((k, i) => { const x = 180 + i * 280; if (i) s += line(`M${X(x - 194)} ${yF + 112}H${X(x - 86)}`, CRAIE, 4, ' stroke-dasharray="3 12"'); s += put(X(x), yF + 112, couche(c, i, i + 1, 74)) + on(k, an(P, 'glisse', put(X(x), yF + 112, `<g transform="rotate(90)">${bague(74)}</g>`))); t.pas[i].forEach((q, j) => { const L = t.pas[i].filter(Boolean).length; if (q) s += mid(c, x, yF + (L === 1 ? 244 : 224) + j * 42, q, 268, { size: 36, on: ARDOISE, fill: CRAIE }); }); });
  s += plateau(c, 40, yA, 1120, hA); let n = 0;
  GR.forEach((g) => { const L = span(n, n + GROUPES[g] - 1).map((i) => [X(56 + (i % COL + 0.5) * 34), yA + 22 + (Math.floor(i / COL) + 0.5) * rh]); n += GROUPES[g]; s += `<g data-groupe="${g}:${L.length}">${L.map(([x, y]) => use(`${P}${g}`, x, y)).join('')}</g>` + on(MOMENTS.filter((k) => paye(k, g)), an(P, 'tombe', L.map(([x, y]) => use(`${P}b`, x, y)).join('')), ` data-bagues="${g}:${L.length}"`); });
  s += tiles(c, P, on, yX, t.box, MOMENTS, [(k) => departOf(k).donnees, (k) => departOf(k).sans, (k) => departOf(k).attente], [INK, AMBRE, VERT]);
  const ic = (g, b) => fondT(tuile(FACE[g][0], FACE[g][1], 30, FACE[g][2]) + (b ? bague(30) : ''));
  return s + legend(c, yL, [[[ic('rien'), 34, t.key[0][0]], [ic('passee'), 34, t.key[0][1]]], [[ic('une'), 34, t.key[1][0]], [ic('deux'), 34, t.key[1][1]], [ic('deux', true), 34, t.key[1][2]]]], t.foot) + close(css, P);
}

// ── 2. a start and five waves ─────────────────────────────────────────────
const DIX = span(1, 10).map((n) => [Math.min(n, 5), Math.max(0, n - 5)]);
export function vagues(t, rtl, v0 = INV.def) {
  const c = ctx(rtl); const P = 'dm2'; const css = [base(P)]; const VS = span(INV.min, INV.max); const on = maker(P, css, 'data-v', v0); const X = c.X; const u = 56;
  const yA = YC + 108; const rh = 142; const hA = (VAGUES + 1) * rh + 40; const yX = yA + hA + 32; const yL = yX + HR + 32; const H = yL + legH(1) + 46; const x0 = 290;
  let s = sheet(P, c, H, t, DIX.map(([a, b], i) => `<g id="${P}n${i + 1}">${tuile(a, b, u)}</g>`).join('') + `<g id="${P}v">${vide(u)}</g>`) + title(P, c, t) + nomPlaque(c, on, VS.map((v) => [v, t.nom(v)]), YC) + plateau(c, 40, yA, 1120, hA);
  const Y = (i) => yA + 20 + (i + 0.5) * rh;
  span(0, VAGUES).forEach((i) => { const y = Y(i); if (i) s += line(`M${X(70)} ${y - rh / 2}H${X(1130)}`, VERT2, 4); s += say(c, 74, y + 13, t.rang(i), 180, { size: 38, on: VERT, fill: CRAIE });
    const val = (v) => vaguesOf(v).L[i]; uniq(VS, val).forEach((n) => { const ks = VS.filter((v) => val(v) === n); const L = []; for (let r = n; r > 0; r -= 10) L.push(Math.min(10, r)); const d = L.length ? L.map((q, j) => an(P, 'tombe', use(`${P}n${q}`, X(x0 + j * 68), y), (i ? 0.06 * i : 0) + 0.03 * j)).join('') : use(`${P}v`, X(x0), y);
      s += on(ks, d, ` data-vague="${i}:${n}"`) + on(ks, num(c, 1062, y + 18, n, { size: 52, on: VERT, fill: i ? CRAIE : CRAIE2 })); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => vaguesOf(v).total, (v) => vaguesOf(v).derniere, (v) => vaguesOf(v).k], [INK, AMBRE, VERT], (v, i) => (i === 2 ? dec(t.virgule, v) : v));
  const ic = (d) => fondT(d);
  return s + legend(c, yL, [[[ic(tuile(5, 5, 32)), 34, t.key[0][0]], [ic(tuile(1, 0, 32)), 34, t.key[0][1]], [ic(vide(30)), 34, t.key[0][2]]]], t.foot) + close(css, P);
}

// ── 3. five gaps that close ───────────────────────────────────────────────
export function chemins(t, rtl, st0 = VOIE_DEF) {
  const c = ctx(rtl); const P = 'dm3'; const css = [base(P)]; const on = makerT(P, css, st0); const X = c.X; const u = 62;
  const yA = YC + 108; const rh = 128; const hA = 5 * rh + 36; const yB = yA + hA + 28; const hB = 92 + 4 * 66 + 24; const yX = yB + hB + 32; const yL = yX + HR + 32; const H = yL + legH(1) + 46;
  let s = sheet(P, c, H, t, VOIES.map((f, i) => `<g id="${P}m${i + 1}">${tuile(i + 1, i + 1, 27)}</g>`).join('') + `<g id="${P}v">${vide(25)}</g>`) + title(P, c, t); const par = (n) => ETATS3.filter((st) => cheminsOf(st).n === n); s += nomPlaque(c, on, span(0, 5).map((n) => [par(n), t.nom(n)]), YC) + plateau(c, 40, yA, 1120, hA);
  VOIES.forEach((f, i) => { const y = yA + 18 + (i + 0.5) * rh; const k = i + 1; if (i) s += line(`M${X(70)} ${y - rh / 2}H${X(1130)}`, VERT2, 4);
    s += say(c, 74, y - 8, t.voie[f][0], 440, { size: 38, on: VERT, fill: CRAIE }) + say(c, 74, y + 36, t.voie[f][1], 440, { size: 34, weight: 600, on: VERT, fill: CRAIE2 });
    s += put(X(600), y, couche(c, (k + 2) % 7, k, u)) + put(X(600 + 4 * u + 8), y, couche(c, k, (k + 4) % 7, u));
    s += on({ [f]: true }, an(P, 'glisse', put(X(600 + 2 * u + 4), y, couche(c, k, k, u))), ` data-joint="${f}:1"`) + on({ [f]: false }, put(X(600 + 2 * u + 4), y, `<g transform="rotate(90)">${vide(u - 12, CRAIE2)}</g>`), ` data-joint="${f}:0"`);
    s += on({ [f]: true }, num(c, 1052, y + 18, VOIE_N[f], { size: 52, on: VERT, fill: CRAIE })) + on({ [f]: false }, num(c, 1052, y + 18, 0, { size: 52, on: VERT, fill: CRAIE2 })); });
  s += plateau(c, 40, yB, 1120, hB) + mid(c, 600, yB + 62, t.cent, 900, { size: 38, on: VERT, fill: CRAIE }); let n = 0;
  VOIES.forEach((f, i) => { const L = span(n, n + VOIE_N[f] - 1).map((q) => [X(64 + (q % 25 + 0.5) * 42.9), yB + 90 + (Math.floor(q / 25) + 0.5) * 66]); n += VOIE_N[f]; s += on({ [f]: true }, an(P, 'tombe', L.map(([x, y]) => use(`${P}m${i + 1}`, x, y)).join('')), ` data-invites="${f}:1:${L.length}"`) + on({ [f]: false }, L.map(([x, y]) => use(`${P}v`, x, y)).join(''), ` data-invites="${f}:0:${L.length}"`); });
  s += tiles(c, P, on, yX, t.box, ETATS3, [(st) => cheminsOf(st).gardes, (st) => cheminsOf(st).perdus, (st) => cheminsOf(st).n], [VERT, AMBRE, INK], (v, i) => (i === 2 ? `${v} / ${VOIES.length}` : v));
  const duo = (d) => box(-62, -38, 124, 76, VERT, 8) + d; const q = (x, d) => `<g transform="translate(${x} 0) rotate(90)">${d}</g>`;
  return s + legend(c, yL, [[[duo(q(-27, tuile(3, 2, 26)) + q(27, tuile(4, 3, 26))), 62, t.key[0][0]], [duo(q(-34, tuile(3, 2, 20)) + q(0, vide(13, CRAIE2)) + q(36, tuile(4, 3, 20))), 62, t.key[0][1]]]], t.foot) + close(css, P);
}

// ── 4. sixty-one stacks under a bar ───────────────────────────────────────
const PILE = { 1: [1, 0], 2: [1, 1], 3: [2, 1], 7: [6, 1] };
export function plafond(t, rtl, v0 = PL.def) {
  const c = ctx(rtl); const P = 'dm4'; const css = [base(P)]; const VS = span(PL.min, PL.max); const on = maker(P, css, 'data-v', v0); const X = c.X; const u = 20; const ph = 26;
  const yA = YC + 108; const hA = 268; const yB = yA + hA + 28; const hB = 452; const yX = yB + hB + 32; const yL = yX + HR + 32; const H = yL + legH(1) + 46;
  let s = sheet(P, c, H, t, hachures(`${P}h`, VERT, '#5B9785', 10) + PARRAINS.map(([k]) => `<g id="${P}t${k}"><g transform="rotate(90)">${tuile(PILE[k][0], PILE[k][1], u)}${bague(u)}</g></g>`).join('') + `<g id="${P}x"><g transform="rotate(90)">${vide(u - 1, CRAIE, `url(#${P}h)`)}</g></g>`) + title(P, c, t) + nomPlaque(c, on, VS.map((v) => [v, t.nom(v)]), YC);
  const socle = (x, y, w) => box(c.RX(x, w), y, w, 14, NOYER, 5, ` stroke="${NOYER2}" stroke-width="3"`);
  // forty referrers with one customer each, on two stands
  s += plateau(c, 40, yA, 1120, hA) + mid(c, 600, yA + 62, t.r1, 1040, { size: 38, on: VERT, fill: CRAIE });
  span(0, 1).forEach((r) => { const y = yA + 118 + r * 76; s += socle(70, y + 14, 1060); span(0, 19).forEach((i) => { s += use(`${P}t1`, X(70 + (i + 0.5) * 53), y); }); });
  s += plateau(c, 40, yB, 1120, hB) + mid(c, 600, yB + 62, t.r2, 1060, { size: 36, on: VERT, fill: CRAIE });
  const yS = yB + hB - 48; const piles = PARRAINS.filter(([k]) => k > 1).flatMap(([k, n]) => Array(n).fill(k)); const px = (i) => 82 + (i + 0.5) * 49.5; const py = (j) => yS - (j - 0.5) * ph + 1;
  s += socle(70, yS + 2, 1060); piles.forEach((k, i) => { s += use(`${P}t${k}`, X(px(i)), py(1) - 2); });
  span(2, 7).forEach((j) => { const L = piles.map((k, i) => [k, i]).filter(([k]) => k >= j); const oui = VS.filter((v) => CAPS[v - 1] >= j); const non = VS.filter((v) => CAPS[v - 1] < j); s += on(oui, an(P, 'tombe', L.map(([k, i]) => use(`${P}t${k}`, X(px(i)), py(j) - 2)).join(''), 0.04 * j), ` data-tuiles="${j}:1:${L.length}"`) + on(non, L.map(([, i]) => use(`${P}x`, X(px(i)), py(j) - 2)).join(''), ` data-tuiles="${j}:0:${L.length}"`); });
  VS.forEach((v) => { const y = py(CAPS[v - 1]) - 2 - ph / 2; s += on(v, an(P, 'glisse', box(64, y - 5, 1072, 9, LAITON1, 4, ` stroke="${LAITON2}" stroke-width="2.4"`) + [64, 1136].map((x) => disc(x, y, 11, LAITON, ` stroke="${LAITON2}" stroke-width="3"`)).join('')), ` data-barre="${CAPS[v - 1]}"`); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => plafondOf(v).donnees, (v) => plafondOf(v).arretes, (v) => plafondOf(v).faux], [INK, AMBRE, VERT]);
  const ic = (d) => box(-44, -30, 88, 60, VERT, 8) + d;
  return s + legend(c, yL, [[[ic(`<g transform="rotate(90)">${tuile(2, 1, 32)}${bague(32)}</g>`), 44, t.key[0][0]], [ic(`<g transform="rotate(90)">${vide(30, CRAIE, `url(#${P}h)`)}</g>`), 44, t.key[0][1]], [ic(box(-32, -5, 64, 9, LAITON1, 4, ` stroke="${LAITON2}" stroke-width="2.4"`) + [-32, 32].map((x) => disc(x, 0, 10, LAITON, ` stroke="${LAITON2}" stroke-width="3"`)).join('')), 44, t.key[0][2]]]], t.foot) + close(css, P);
}

// ── 5. two trays and a slate ──────────────────────────────────────────────
const FACES5 = [[1, 2], [3, 1], [2, 4], [5, 1], [4, 3], [6, 2]];
export function tri(t, rtl, k0 = TRI_DEF) {
  const c = ctx(rtl); const P = 'dm5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const X = c.X; const u = 27; const COL = 22; const pw = 48.6; const rh = 74;
  const yA = YC + 108; const hA = 92 + 3 * rh + 22; const yB = yA + hA + 28; const hB = 92 + 5 * rh + 22; const yC = yB + hB + 28; const hC = 138; const yX = yC + hC + 32; const yL = yX + HR + 32; const H = yL + legH(2) + 46;
  // two narrow tiles in one wooden stand; with a small telephone when the family shares it
  const famille = (tel) => box(-22, 18, 44, 16, NOYER, 4, ` stroke="${NOYER2}" stroke-width="2.4"`) + put(-10.500, -4, tuile(2, 1, 19)) + put(10.500, -4, tuile(1, 2, 19)) + (tel ? box(-9, 3, 18, 31, INK, 4, ` stroke="${LAITON1}" stroke-width="2.4"`) + box(-5, 8, 10, 17, CRAIE2, 1.5) : '');
  let s = sheet(P, c, H, t, `<g id="${P}f">${tuile(0, 0, u, { fente: true })}</g>` + FACES5.map(([a, b], i) => `<g id="${P}v${i}">${tuile(a, b, u)}</g>`).join('') + `<g id="${P}a">${famille(false)}</g><g id="${P}p">${famille(true)}</g>`) + title(P, c, t) + nomPlaque(c, on, TRI.map((k) => [k, t.nom[k]]), YC);
  s += plateau(c, 40, yA, 1120, hA) + plateau(c, 40, yB, 1120, hB) + ardoise(c, 40, yC, 1120, hC);
  const rangee = (L, y0) => L.map(([id, n]) => [id, n]).flatMap(([id, n]) => Array(n).fill(id)).map((id, i) => use(`${P}${id === 'seul' ? `v${i % 6}` : id}`, X(65.400 + (i % COL + 0.5) * pw), y0 + (Math.floor(i / COL) + 0.5) * rh)).join('');
  TRI.forEach((k) => { const q = triOf(k); const reste = (z) => VRAIS[z] - (q.refus[z] || 0) - (q.lire[z] || 0);
    s += on(k, mid(c, 600, yA + 62, t.non(k), 1050, { size: 38, on: VERT, fill: CRAIE }) + an(P, 'tombe', rangee([['f', q.arretes], ['a', q.refus.adresse || 0], ['p', q.refus.telephone || 0]], yA + 88)), ` data-non="f${q.arretes} a${q.refus.adresse || 0} p${q.refus.telephone || 0}"`);
    s += on(k, mid(c, 600, yB + 62, t.oui(k), 1050, { size: 38, on: VERT, fill: CRAIE }) + rangee([['f', q.passe], ['a', reste('adresse')], ['p', reste('telephone')], ['seul', reste('seul')]], yB + 88), ` data-oui="f${q.passe} a${reste('adresse')} p${reste('telephone')} v${reste('seul')}"`);
    s += on(k, say(c, 86, yC + 84, t.lire(k), 430, { size: 42, on: ARDOISE, fill: CRAIE }) + (q.aLire ? an(P, 'glisse', [...Array(q.lire.adresse).fill('a'), ...Array(q.lire.telephone).fill('p')].map((id, i) => use(`${P}${id}`, X(600 + i * 78), yC + 70, 1.28)).join('')) : line(`M${X(600)} ${yC + 70}H${X(1080)}`, ARDOISE1, 5, ' stroke-dasharray="16 14"')), ` data-lire="a${q.lire.adresse || 0} p${q.lire.telephone || 0}"`); });
  s += tiles(c, P, on, yX, t.box, TRI, [(k) => triOf(k).arretes, (k) => triOf(k).refuses, (k) => triOf(k).aLire], [VERT, AMBRE, INK], (v, i) => (i === 0 ? `${v} / ${SCENE.faux}` : i === 1 ? `${v} / ${N_VRAIS}` : v), (i) => (i === 2 ? 82 : 70));
  return s + legend(c, yL, [[[fondT(tuile(0, 0, 30, { fente: true })), 34, t.key[0][0]], [fondT(tuile(3, 1, 30)), 34, t.key[0][1]]], [[fondT(put(0, 0, famille(false), 1.2)), 34, t.key[1][0]], [fondT(put(0, 0, famille(true), 1.2)), 34, t.key[1][1]]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const departControls = choice('depart', MOMENTS, MOM_DEF);
export const vaguesControls = range('vagues', INV);
export const plafondControls = range('plafond', PL);
export const triControls = choice('tri', TRI, TRI_DEF);
export const cheminsControls = (locale) => { const q = of(locale, 'chemins'); return { type: 'toggles', label: q.label, options: VOIES.map((value) => ({ value, label: q.options[value], on: !!VOIE_DEF[value] })), readout: q.say }; };
