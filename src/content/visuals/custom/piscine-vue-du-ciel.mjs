// Bespoke animated figures for the 2027 post "Agenda partagé en entreprise" (building a shared calendar app).
// One world: a swimming pool seen from above, a flat screen-printed summer poster: turquoise water in three flat tones, white ripples, pale tiles,
// red and white lane ropes, a warm deck. A lane is a person (or a room, a car, a Tuesday); a swimmer is an hour that is taken; a shape under the
// water is an hour that is taken but not seen; a life ring is a slot; a flag is a mistake or the first one; a folded cover hides who swims and
// shows that the lane is taken; two poolside clocks; two basins linked by a channel. No brand, no lettering used as decoration.
//  coverArt():   the cover; the pool lies beside the title, never behind it.
//  creneaux():   reader-driven choice (data-choice, way): four pools, five lanes, eight hours.
//  horloges():   reader-driven range (data-v, month): two clocks and one lane for each Tuesday.
//  besoins():    reader-driven toggles (data-t-*): six lanes, 45 hours, the ropes that are stretched.
//  niveaux():    reader-driven choice (data-choice, level): six lanes under a cover, eight questions.
//  liens():      reader-driven choice (data-choice, link): two basins, twelve floats.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on a
// white tile, never on the water. No state relies on colour alone. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic the order runs from right to left;
// no letter and no clock is mirrored; hours keep their left-to-right order.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, hh, H1, J1, WAYS, WAYS_DEF, SLOTS1, etat, voit, propose, libre, creneaux as creneauxOf, GENS, MO, MARDIS, mois as moisOf,
  S3, BES, ETATS3, pris, gene, reste, NIV, NIV_DEF, QUEST, PRIVE, repond, expose, niveau as niveauOf, CHG, LIENS, LIENS_DEF, connu, hm, lien as lienOf,
} from './piscine-vue-du-ciel-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#10323C'; const SOFT = '#365560'; const PETROL = '#0F4C5C'; const TEAL = '#0B5E66'; const BRICK = '#A23A24';
const LABEL = '#FBF8EE'; const TILE2 = '#E3EFEA'; const DECK = '#EAD7AC'; const DECK2 = '#F3E6C6'; const DECK3 = '#DDC48F';
const WATER = '#56BBBD'; const WATER2 = '#7ED0CC'; const WATER3 = '#36A0A8'; const FOAM = '#D8F1ED'; const CALM = '#B9E6E0'; const DEEP = '#2A8590'; const RED = '#C04A32'; const SKIN = '#C08A5A';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const AR = /[\u0600-\u06ff]/;
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = LABEL, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and hours keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = LABEL, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
// a drawing placed at x; face = 1 turns it towards the reading direction
const at = (c, x, y, inner, k = 1, face = 0) => { const m = face && c.rtl ? -k : k; return `<g transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 && m === 1 ? '' : ` scale(${m}${m === k ? '' : ` ${k}`})`}">${inner}</g>`; };
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const use = (id, x = 0, y = 0, extra = '') => `<use href="#${id}"${x || y ? ` x="${r1(x)}" y="${r1(y)}"` : ''}${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-pop,svg .${P}-nod,svg .${P}-swim,svg .${P}-rise,svg .${P}-rip,svg .${P}-turn{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-pop{transform-box:fill-box;transform-origin:50% 50%}.${P}-turn{transform-box:fill-box;transform-origin:50% 100%}`;
const KEYS = (P) => `.${P}-rip{animation:${P}-rip 3.6s ease-in-out infinite alternate}@keyframes ${P}-rip{0%{transform:translate(-5px,0)}100%{transform:translate(5px,3px)}}.${P}-nod{transform-box:fill-box;transform-origin:0 100%;animation:${P}-nod 1.8s ease-in-out infinite alternate}@keyframes ${P}-nod{0%{transform:skewY(-4deg)}100%{transform:skewY(6deg)}}@keyframes ${P}-swim{0%{transform:translateX(-14px);opacity:.3}100%{transform:none;opacity:1}}@keyframes ${P}-rise{0%{transform:translateY(-16px);opacity:0}100%{transform:none;opacity:1}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.9)}100%{opacity:1;transform:none}}@keyframes ${P}-turn{0%{transform:rotate(-24deg)}100%{transform:none}}`;
const an = (P, z, inner, delay = 0) => `<g class="${P}-${z}"${delay ? ` style="animation-delay:${r1(delay)}s"` : ''}>${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { swim: '.5s', pop: '.3s', rise: '.4s', turn: '.45s' };
// when a group appears, what it holds moves once: a swimmer advances a little, a ring drops on the edge
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { need: true or false }, needs left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };
const uniq = (L, f) => [...new Set(L.map(f))];
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

// ── flat inks: swimmers, rings, flags, ropes ──────────────────────────────
// a swimmer seen from above, no face, heading to the right; about 66 wide
const SWIM = (cap = LABEL, stripe = '') => line('M-36-8q6-5 10 0M-40 1q6-5 10 0M-36 10q6-5 10 0', FOAM, 3) + shape('M-10-6L-32-8Q-36-6-32-3L-10-1ZM-10 1L-31 3Q-35 6-31 8L-10 6Z', SKIN) + shape('M4-7Q14-17 29-14Q34-12 30-9Q19-10 11-2ZM2 6Q-4 17-15 16Q-19 14-15 11Q-8 10-6 3Z', SKIN) + shape('M10-9Q14 0 10 9Q-2 11-14 7Q-17 0-14-7Q-2-11 10-9Z', PETROL) + disc(16, 0, 8, cap) + (stripe ? line('M12-6.6V6.6M18-7V7', stripe, 3) : line('M10 0H22', TILE2, 2.4));
// the same person under the water: one flat shape and three bubbles
const UNDER = shape('M-12-6L-32-8Q-36-5-32-3L-14 0L-31 3Q-35 6-31 8L-12 6Q-4 9-14 11Q-18 14-14 16Q-3 17 3 8L10 8A8 8 0 1 0 12-7Q20-10 30-9Q34-12 29-14Q14-17 5-9Q-4-9-12-6Z', DEEP) + disc(30, 6, 3.2, FOAM) + disc(36, 0, 2.2, FOAM) + disc(35, 9, 1.8, FOAM);
const RING = (r = 16) => disc(0, 0, r, 'none', ` stroke="${PETROL}" stroke-width="${r1(r * 0.78)}"`) + disc(0, 0, r, 'none', ` stroke="${LABEL}" stroke-width="${r1(r * 0.52)}"`) + disc(0, 0, r, 'none', ` stroke="${RED}" stroke-width="${r1(r * 0.52)}" stroke-dasharray="${r1(r * 0.785)} ${r1(r * 0.785)}"`);
const FLAG = (P) => line('M-12 20V-22', PETROL, 4) + `<g class="${P}-nod">${shape('M-10-22Q4-27 18-20L10-12L18-3Q4-9-10-4Z', RED)}</g>` + line('M-19 21H-5', PETROL, 5);
const COIL = disc(0, 0, 20, 'none', ` stroke="${LABEL}" stroke-width="8"`) + disc(0, 0, 20, 'none', ` stroke="${RED}" stroke-width="8" stroke-dasharray="10 11"`) + disc(0, 0, 10, 'none', ` stroke="${LABEL}" stroke-width="7"`) + disc(0, 0, 10, 'none', ` stroke="${RED}" stroke-width="7" stroke-dasharray="8 8"`);
const BUOY = disc(0, 0, 17, PETROL) + disc(0, 0, 13, LABEL) + disc(0, 0, 6, RED);
const HOLE = disc(0, 0, 16, 'none', ` stroke="${LABEL}" stroke-width="4" stroke-dasharray="6 6"`);
const SPLASH = shape('M0-26L6-12L20-20L14-5L28 0L14 6L20 20L6 13L0 27L-6 13L-20 20L-14 6L-28 0L-14-5L-20-20L-6-12Z', LABEL);
const rope = (x, y, w, k = 7) => line(`M${r1(x)} ${r1(y)}H${r1(x + w)}`, LABEL, k) + `<path d="M${r1(x)} ${r1(y)}H${r1(x + w)}" fill="none" stroke="${RED}" stroke-width="${k}" stroke-dasharray="14 16"/>`;
const defs = (P) => `<defs><pattern id="${P}K" width="80" height="80" patternUnits="userSpaceOnUse">${line('M0 0H80M0 0V80', DECK2, 4)}</pattern><pattern id="${P}V" width="230" height="150" patternUnits="userSpaceOnUse">${(() => { const q = rnd(2027); return span(1, 5).map((i) => { const x = 20 + q() * 160; const y = i * 27 - 10 + q() * 8; const l = 26 + q() * 30; return shape(`M${r1(x)} ${r1(y)}q${r1(l / 4)} -7 ${r1(l / 2)} 0t${r1(l / 2)} 0q${r1(-l / 4)} 9 ${r1(-l / 2)} 4t${r1(-l / 2)} -4Z`, WATER2); }).join('') + span(1, 4).map((i) => { const x = 15 + q() * 170; const y = i * 34 - 12 + q() * 10; return line(`M${r1(x)} ${r1(y)}q6-6 12 0t12 0t12 0`, FOAM, 2.6); }).join(''); })()}</pattern><g id="${P}S">${SWIM()}</g><g id="${P}U">${UNDER}</g><g id="${P}R">${RING()}</g><g id="${P}B">${BUOY}</g></defs>`;

// ── the deck, the tiles, the water ────────────────────────────────────────
// a white tile printed slightly out of register
const board = (c, x, y, w, h, fill = LABEL, shade = PETROL) => { const X = c.RX(x, w); return box(X + 5, y + 5, w, h, shade, 5) + box(X, y, w, h, fill, 5); };
const deck = (P, H) => { const q = rnd(77); return box(0, 0, 1200, H, DECK) + box(0, 0, 1200, H, `url(#${P}K)`) + span(1, Math.round(H / 170)).map((i) => { const x = q() * 1100; const y = i * 165 + q() * 60; const w = 60 + q() * 90; return shape(`M${r1(x)} ${r1(y)}q${r1(w * 0.3)} -20 ${r1(w * 0.6)} -4q${r1(w * 0.5)} 4 ${r1(w * 0.3)} 18q${r1(-w * 0.4)} 18 ${r1(-w * 0.7)} 6q${r1(-w * 0.4)} -4 ${r1(-w * 0.2)} -20Z`, DECK3, ' opacity=".55"'); }).join('') + `<rect x="13" y="13" width="1174" height="${H - 26}" fill="none" stroke="${LABEL}" stroke-width="14"/><rect x="13" y="13" width="1174" height="${H - 26}" fill="none" stroke="${PETROL}" stroke-width="14" stroke-dasharray="14 14"/>`; };
const water = (c, P, x, y, w, h, fill = WATER) => { const X = c.RX(x, w); return box(X, y, w, h, fill) + `<g class="${P}-rip">${box(X, y, w, h, `url(#${P}V)`)}</g>`; };
const edge = (c, x, y, w, h, k = 12) => { const X = c.RX(x, w); return `<rect x="${r1(X)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="none" stroke="${LABEL}" stroke-width="${k}" rx="4"/><rect x="${r1(X)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="none" stroke="${PETROL}" stroke-width="2.4"/>`; };
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + deck(P, H);
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 40, 1120, 202) + (c.rtl ? mid(c, 600, 110, t.title, 1040, { size: size || 56, weight: 800 }) : mid(c, 600, 112, t.title, 1060, { size: size || 62, weight: 400, font: 'serif' })) + mid(c, 600, 166, a, 1080, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 216, b, 700, { size: 34, fill: BRICK }) + at(c, 112, 206, RING(15)) + at(c, 1088, 206, RING(15)); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]; a drawing that needs water stands on a small blue tile
const wet = (inner, w = 40, h = 24) => box(-w, -h, 2 * w, 2 * h, WATER, 5) + inner;
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); const H = 26 + rows * 76 + (foot ? 54 : 0); let s = board(c, 40, y, 1120, H); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 28) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 50 + q * 76, d, 1, 1) + say(c, x + 2 * h + 18, y + 62 + q * 76, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + (foot ? mid(c, 600, y + rows * 76 + 52, foot, 1080, { fill: SOFT, weight: 600 }) : ''); };
const LEG = (rows, foot = 1) => 26 + rows * 76 + (foot ? 54 : 0);
// result tiles; a label may take two lines
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = 80) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; const two = Array.isArray(labels[0]); const h = two ? 218 : 176; return gets.map((g, i) => { const x = 40 + i * (w + 20); return board(c, x, y, w, h) + [].concat(labels[i]).map((q, j) => mid(c, x + w / 2, y + 50 + j * 42, q, w - 20, { fill: SOFT, weight: 600 })).join('') + uniq(keys, g).map((v) => { const z = String(show(v, i)); return on(keys.filter((k) => g(k) === v), an(P, 'pop', AR.test(z) ? mid(c, x + w / 2, y + h - 34, z, w - 20, { size: 66, weight: 800, fill: cols[i] }) : num(c, x + w / 2, y + h - 30, z, { size, fill: cols[i] })), ` data-b${i}="${v}"`); }).join(''); }).join(''); };
const TILE = (two) => (two ? 218 : 176);

// ── poolside clocks: never mirrored ───────────────────────────────────────
const hand = (a, l, w, col, extra = '') => { const q = ((a - 90) * Math.PI) / 180; return line(`M0 0L${r1(Math.cos(q) * l)} ${r1(Math.sin(q) * l)}`, col, w, extra); };
const FACE = (r) => disc(6, 6, r, PETROL) + disc(0, 0, r, PETROL) + disc(0, 0, r * 0.87, LABEL) + span(0, 11).map((i) => { const q = (i * Math.PI) / 6; const a = r * (i % 3 ? 0.76 : 0.7); return line(`M${r1(Math.cos(q) * a)} ${r1(Math.sin(q) * a)}L${r1(Math.cos(q) * r * 0.81)} ${r1(Math.sin(q) * r * 0.81)}`, INK, i % 3 ? 3.4 : 7); }).join('');
const HANDS = (h, r) => hand(0, r * 0.62, r * 0.05, INK) + hand(h * 30, r * 0.44, r * 0.09, RED) + disc(0, 0, r * 0.07, INK);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pv0'; const H = 670; const lat = ctx(false);
  let m = water(lat, P, 676, 214, 462, 380);
  span(1, 3).forEach((i) => { m += rope(682, 214 + i * 95, 450, 9); });
  const S = (x, y, k, inner, d) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${P}-swim"${d ? ` style="animation-delay:${d}s"` : ''}>${inner}</g></g>`;
  m += S(1010, 262, 1.5, SWIM(LABEL)) + S(790, 356, 1.5, SWIM(RED, LABEL), 0.15) + `<g transform="translate(980 452) scale(1.5)">${UNDER}</g>`;
  // the folded cover: a lane that is taken, and nobody can see by whom
  m += box(858, 512, 158, 78, PETROL, 3) + span(0, 4).map((i) => box(852 + i * 32, 506, 24, 78, i % 2 ? WATER2 : LABEL, 2)).join('');
  m += edge(lat, 676, 214, 462, 380, 14) + span(0, 3).map((i) => box(644, 240 + i * 95, 24, 44, PETROL, 3) + box(640, 236 + i * 95, 24, 44, LABEL, 3)).join('');
  m += `<g transform="translate(1084 118)">${RING(34)}</g>`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + deck(P, H) + (c.rtl ? `<g transform="translate(1200 0) scale(-1 1)">${m}</g>` : m);
  s += `<g transform="translate(${c.X(752)} 118)">${FACE(72)}${HANDS(10, 72)}</g><g transform="translate(${c.X(926)} 118)">${FACE(72)}${HANDS(9, 72)}</g>`;
  s += board(c, 40, 40, 570, 588) + say(c, 78, 116, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 130 : 112;
  t.title.forEach((l, i) => { s += say(c, 74, (rtl ? 246 : 244) + i * step, l, 524, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 78, 472, t.subtitle[0], 520, { size: 38 }) + say(c, 78, 526, t.subtitle[1], 520, { size: 34, fill: BRICK }) + say(c, 78, 596, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>.${P}-swim{animation:${P}-swim .7s ease-out both}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four pools, five lanes, eight hours ────────────────────────────────
export function creneaux(t, rtl, k0 = WAYS_DEF) {
  const c = ctx(rtl); const P = 'pv1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const xN = 142; const pw = 550; const cw = (pw - xN) / 8; const lh = 50; const hB = 52 + 10 + 44 + 12 + 5 * lh + 14 + 56; const yX = y0 + 2 * (hB + 30); const yL = yX + TILE(1) + 26; const H = yL + LEG(2) + 46;
  let s = sheet(P, H, t) + title(c, P, t); const pos = (d) => { const q = J1.indexOf(d); return [40 + (q % 2) * 570, y0 + Math.floor(q / 2) * (hB + 30)]; }; const XC = (d, h) => pos(d)[0] + xN + (H1.indexOf(h) + 0.5) * cw; const YW = (d) => pos(d)[1] + 118;
  J1.forEach((d) => { const [x, y] = pos(d); const yw = YW(d);
    s += board(c, x, y, pw, 52) + mid(c, x + pw / 2, y + 38, t.jours[d], pw - 20, { size: 36 });
    s += board(c, x + xN, y + 62, pw - xN, 44) + H1.map((h) => num(c, XC(d, h), y + 96, h, { size: 32, weight: 700, fill: SOFT })).join('');
    s += board(c, x, yw, xN - 14, 5 * lh) + GENS[t.l].map((g, p) => mid(c, x + (xN - 14) / 2, yw + p * lh + 36, g, xN - 18, { size: 32, weight: 600 })).join('');
    s += water(c, P, x + xN, yw, pw - xN, 5 * lh);
    s += board(c, x + xN, yw + 5 * lh + 14, pw - xN, 56, TILE2); });
  // the calm stretch across the five lanes, under everything else
  WAYS.forEach((k) => { const L = SLOTS1.filter((q) => propose(k, q)); s += on(k, L.map((q) => slab(c, XC(q.d, q.h) - cw / 2 + 2, YW(q.d) + 3, cw - 4, 5 * lh - 6, WATER2, 8, ` stroke="${LABEL}" stroke-width="3"${libre(q) ? '' : ' stroke-dasharray="7 7"'}`)).join('')); });
  J1.forEach((d) => { const [x] = pos(d); s += span(1, 4).map((p) => rope(c.RX(x + xN, pw - xN), YW(d) + p * lh, pw - xN, 4)).join('') + edge(c, x + xN, YW(d), pw - xN, 5 * lh, 9); });
  const cells = J1.flatMap((d) => span(0, 4).flatMap((p) => H1.map((h) => ({ d, p, h, e: etat(d, p, h) })))).filter((q) => q.e !== '.');
  uniq(cells, (q) => q.e).forEach((e) => { const L = cells.filter((q) => q.e === e); const seen = WAYS.filter((k) => voit(k, e)); const put = (v, id) => L.map((q) => `<g data-nage="${q.d}:${q.p}:${q.h}:${v}" transform="translate(${r1(c.X(XC(q.d, q.h)))} ${r1(YW(q.d) + (q.p + 0.5) * lh)}) scale(${c.rtl ? '-.62 .62' : '.62'})">${v ? an(P, 'swim', use(`${P}${id}`)) : use(`${P}${id}`)}</g>`).join('');
    s += on(seen, put(1, 'S')) + on(WAYS.filter((k) => !seen.includes(k)), put(0, 'U')); });
  WAYS.forEach((k) => { s += on(k, SLOTS1.filter((q) => propose(k, q)).map((q) => `<g data-prop="${q.d}:${q.h}:${libre(q) ? 1 : 0}" transform="translate(${r1(c.X(XC(q.d, q.h)))} ${r1(YW(q.d) + 5 * lh + 42)})">${an(P, 'rise', libre(q) ? RING(14) : `<g transform="translate(-3 1) scale(.82)">${FLAG(P)}</g>`)}</g>`).join('')); });
  s += tiles(c, P, on, yX, t.box, WAYS, [(k) => creneauxOf(k).proposes, (k) => creneauxOf(k).bons, (k) => creneauxOf(k).faux], [INK, TEAL, BRICK]);
  return s + legend(c, yL, [[wet(SWIM()), 40, t.key[0]], [wet(UNDER), 40, t.key[1]], [RING(16), 22, t.key[2]], [FLAG(P), 20, t.key[3]]], t.foot, 2) + close(css, P);
}

// ── 2. two clocks, one lane for each Tuesday ──────────────────────────────
export function horloges(t, rtl, v0 = MO.def) {
  const c = ctx(rtl); const P = 'pv2'; const css = [base(P)]; const VS = span(MO.min, MO.max); const on = maker(P, css, 'data-v', v0); const y0 = 268; const hC = 296; const yH = y0 + hC + 14; const yW = yH + 64; const lh = 84; const xW = 266; const wW = 600; const cw = wW / 4; const yY = yW + 5 * lh + 26; const yX = yY + 196 + 26; const yL = yX + TILE(1) + 26; const H = yL + LEG(1) + 46;
  const CAPL = SWIM(LABEL); const CAPA = SWIM(RED, LABEL); const XC = (h) => xW + (h - 7.5) * cw;
  let s = sheet(P, H, t) + title(c, P, t); const T = (v) => MARDIS.filter((q) => q.m === v);
  [[190, t.lyon], [770, t.alger]].forEach(([x, w], i) => { s += `<g transform="translate(${c.X(x)} ${y0 + 146})">${FACE(138)}${i ? '' : HANDS(10, 138)}</g>` + board(c, x + 156, y0 + 26, 236, 238) + mid(c, x + 274, y0 + 80, w, 224, { size: 40, weight: 800, fill: i ? BRICK : PETROL }); });
  s += num(c, 464, y0 + 166, '10:00', { size: 72 });
  const forme = (v) => { const q = moisOf(v); return q.neuf === 0 ? 'dix' : q.dix === 0 ? 'neuf' : 'deux'; };
  uniq(VS, forme).forEach((f) => { s += on(VS.filter((v) => forme(v) === f), `<g transform="translate(${c.X(770)} ${y0 + 146})">${an(P, 'pop', f === 'deux' ? hand(270, 61, 10, SOFT, ' stroke-dasharray="3 15"') + HANDS(10, 138) : HANDS(f === 'dix' ? 10 : 9, 138))}</g>` + num(c, 1044, y0 + 166, f === 'neuf' ? '09:00' : '10:00', { size: 72 }) + (f === 'deux' ? mid(c, 1044, y0 + 228, `${t.puis} 09:00`, 220, { size: 40, fill: BRICK }) : ''), ` data-forme="${f}"`); });
  s += board(c, xW, yH, wW, 46) + [8, 9, 10, 11].map((h) => num(c, XC(h), yH + 35, hh(h), { weight: 700, fill: SOFT })).join('');
  s += water(c, P, xW, yW, wW, 5 * lh) + [8, 9, 10, 11].map((h) => line(`M${r1(c.X(XC(h)))} ${yW + 6}V${yW + 5 * lh - 6}`, WATER3, 6)).join('') + span(1, 4).map((i) => rope(c.RX(xW, wW), yW + i * lh, wW, 7)).join('') + edge(c, xW, yW, wW, 5 * lh);
  span(0, 4).forEach((i) => { const y = yW + i * lh;
    uniq(VS.filter((v) => T(v)[i]), (v) => T(v)[i].d).forEach((d) => { s += on(VS.filter((v) => T(v)[i] && T(v)[i].d === d), board(c, 40, y + 12, 206, 60) + mid(c, 143, y + 54, `${t.jour} ${d}`, 200), ` data-jour="${i}:${d}"`); });
    s += on(VS.filter((v) => T(v)[i]), at(c, XC(10), y + 24, an(P, 'swim', CAPL), 1, 1));
    [9, 10].forEach((h) => { s += on(VS.filter((v) => T(v)[i] && T(v)[i].alger === h), at(c, XC(h), y + 61, an(P, 'swim', CAPA), 1, 1) + board(c, 886, y + 12, 274, 60) + mid(c, 1023, y + 54, `${t.alger} ${hh(h)}`, 262, { fill: h === 9 ? BRICK : INK }), ` data-alger="${i}:${h}"`); }); });
  s += on(VS.filter((v) => T(v).length === 4), slab(c, xW + 6, yW + 4 * lh + 5, wW - 12, lh - 11, PETROL) + span(0, 9).map((q) => slab(c, xW + 10 + q * 58.6, yW + 4 * lh + 9, 52, lh - 19, TILE2, 3)).join('') + board(c, xW + 70, yW + 4 * lh + 14, wW - 140, 54) + mid(c, xW + wW / 2, yW + 4 * lh + 53, t.ferme, wW - 160, { weight: 600, fill: SOFT }), ' data-ferme="1"');
  // the 52 Tuesdays, counted up to the month
  const same = disc(0, 0, 12, PETROL); const diff = disc(-6, 0, 11, PETROL) + disc(7, 0, 11, RED, ` stroke="${LABEL}" stroke-width="3"`); const wait = disc(0, 0, 9, 'none', ` stroke="${SOFT}" stroke-width="2.6" stroke-dasharray="4 5"`);
  s += board(c, 40, yY, 1120, 192) + mid(c, 600, yY + 48, t.annee, 1060, { fill: SOFT, weight: 600 }); const XF = (i) => 82 + (i % 26) * 41.4; const YF = (i) => yY + 92 + Math.floor(i / 26) * 58;
  VS.forEach((m) => { const L = MARDIS.map((q, i) => ({ ...q, i })).filter((q) => q.m === m); s += on(VS.filter((v) => v >= m), L.map((q) => `<g data-compte="${q.m}:${q.d}:${q.alger}" transform="translate(${r1(c.X(XF(q.i)))} ${YF(q.i)})">${q.alger === 9 ? diff : same}</g>`).join('')) + on(VS.filter((v) => v < m), L.map((q) => `<g transform="translate(${r1(c.X(XF(q.i)))} ${YF(q.i)})">${wait}</g>`).join('')); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => moisOf(v).n, (v) => moisOf(v).dix, (v) => moisOf(v).neuf, (v) => moisOf(v).total], [INK, PETROL, BRICK, BRICK]);
  return s + legend(c, yL, [[wet(CAPL), 40, t.key[0]], [wet(CAPA), 40, t.key[1]], [same, 13, t.key[2]], [diff, 20, t.key[3]]], t.foot) + close(css, P);
}

// ── 3. six lanes, the ropes that are stretched ────────────────────────────
export function besoins(t, rtl, st0 = {}) {
  const c = ctx(rtl); const P = 'pv3'; const css = [base(P)]; const on = makerT(P, css, st0); const y0 = 268; const xW = 340; const wW = 820; const cw = wW / 45; const yW = y0 + 70; const lh = 92; const yS = yW + 6 * lh + 16; const yX = yS + 82 + 26; const yL = yX + TILE(0) + 26; const H = yL + LEG(2) + 46; const XC = (i) => xW + (i + 0.5) * cw;
  let s = sheet(P, H, t) + title(c, P, t);
  s += board(c, 40, y0, 282, 52) + mid(c, 181, y0 + 38, t.tranche, 272, { fill: SOFT, weight: 600 });
  t.jours.forEach((d, j) => { s += board(c, xW + j * 9 * cw + 3, y0, 9 * cw - 6, 52) + mid(c, xW + (j + 0.5) * 9 * cw, y0 + 38, d, 9 * cw - 8); });
  s += water(c, P, xW, yW, wW, 6 * lh);
  // the calm hours, from the first lane to the last
  const libres = S3.filter((q) => !pris('organisateur', q.i)); const sig = (i) => gene(i).join('+'); const besoin = (z) => (z ? Object.fromEntries(z.split('+').map((k) => [k, false])) : {});
  uniq(libres, (q) => sig(q.i)).forEach((z) => { const L = libres.filter((q) => sig(q.i) === z); s += on(besoin(z), L.map((q) => slab(c, XC(q.i) - cw / 2 - 0.4, yW, cw + 0.8, 6 * lh, CALM)).join('')); });
  s += span(1, 4).map((j) => { const x = r1(c.X(xW + j * 9 * cw)); return line(`M${x} ${yW}V${yW + 6 * lh}`, PETROL, 4); }).join('');
  const remous = (k, y) => { let g = ''; let i = 0; while (i < 45) { if (!pris(k, i)) { i += 1; continue; } let e = i; while (e + 1 < 45 && pris(k, e + 1) && (e + 1) % 9) e += 1; const n = e - i + 1; const x = c.RX(xW + i * cw + 1, n * cw - 2); const w = n * cw - 2; g += box(x, y + 12, w, lh - 24, DEEP, 9) + span(0, n - 1).map((q) => line(`M${r1(x + 3 + q * cw)} ${y + 27 + (q % 2) * 6}q3.5-6 6.5 0t6.5 0M${r1(x + 3 + q * cw)} ${y + 59 + (q % 2) * 6}q3.5-6 6.5 0t6.5 0`, FOAM, 2.6)).join('') + (n >= 3 ? `<g transform="translate(${r1(x + w / 2)} ${y + lh / 2}) scale(${c.rtl ? '-.8 .8' : '.8'})">${an(P, 'swim', use(`${P}S`))}</g>` : ''); i = e + 1; } return g; };
  const nom = (i, w, y, x) => say(c, x, y + 57, w, 232, { size: 32 });
  s += board(c, 40, yW + 10, 282, lh - 22) + disc(c.X(70), yW + lh / 2 - 1, 11, PETROL) + nom(0, t.moi, yW, 92) + remous('organisateur', yW);
  BES.forEach((k, q) => { const y = yW + (q + 1) * lh; s += board(c, 40, y + 10, 282, lh - 22) + slab(c, 54, y + lh / 2 - 17, 32, 32, LABEL, 4, ` stroke="${PETROL}" stroke-width="4"`) + nom(q + 1, t.noms[q], y, 98);
    s += on({ [k]: true }, at(c, 70, y + lh / 2, line('M-9 0L-2 8L13-12', RED, 7), 1) + remous(k, y) + rope(c.RX(xW, wW), y, wW, 9), ` data-lane="${k}"`) + on({ [k]: false }, slab(c, xW + 8, y + 10, 62, lh - 20, WATER3, 8) + at(c, xW + 39, y + lh / 2, COIL), ` data-coil="${k}"`); });
  s += edge(c, xW, yW, wW, 6 * lh) + board(c, xW, yS, wW, 78, TILE2);
  // life rings: an hour stays possible as long as none of its busy needs is ticked
  const first = new Map(ETATS3.map((st) => [JSON.stringify(st), reste(st)[0].i])); const ring = `<g transform="scale(.37)">${use(`${P}R`)}</g>`;
  libres.forEach((q) => { const z = sig(q.i); s += on(besoin(z), `<g transform="translate(${r1(c.X(XC(q.i)))} ${yS + 54})">${ring}</g>`, ` data-bouee="${q.i}"`); });
  uniq([...first.values()], (v) => v).forEach((i) => { s += on(ETATS3.filter((st) => first.get(JSON.stringify(st)) === i), `<g transform="translate(${r1(c.X(XC(i) + 9))} ${yS + 24}) scale(${c.rtl ? '-.8 .8' : '.8'})">${FLAG(P)}</g>`, ` data-premier="${i}"`); });
  const n = (st) => BES.filter((k) => st[k]).length; const w3 = [260, 340, 480]; const x3 = [40, 320, 680];
  [[t.box[0], n, PETROL], [t.box[1], (st) => reste(st).length, TEAL], [t.box[2], (st) => { const q = reste(st)[0]; return `${t.court[q.j]} ${hh(q.h)}`; }, BRICK]].forEach(([w, g, col], i) => { s += board(c, x3[i], yX, w3[i], TILE(0)) + mid(c, x3[i] + w3[i] / 2, yX + 50, w, w3[i] - 12, { fill: SOFT, weight: 600 }); uniq(ETATS3, g).forEach((v) => { s += on(ETATS3.filter((st) => g(st) === v), an(P, 'pop', i === 2 ? mid(c, x3[i] + w3[i] / 2, yX + 128, v, w3[i] - 20, { size: 60, weight: 800, fill: col }) : num(c, x3[i] + w3[i] / 2, yX + 146, v, { size: 80, fill: col })), ` data-b${i}="${v}"`); }); });
  return s + legend(c, yL, [[box(-26, -22, 52, 44, DEEP, 9) + line('M-18-4q6-8 12 0t12 0t12 0M-18 10q6-8 12 0t12 0t12 0', FOAM, 3), 26, t.key[0]], [wet(COIL, 28, 28), 28, t.key[1]], [RING(12), 17, t.key[2]], [FLAG(P), 20, t.key[3]]], t.foot, 2) + close(css, P);
}

// ── 4. a lane under its cover ─────────────────────────────────────────────
const FOLD = (n, w) => box(-(n * w) / 2 + 6, -27, n * w, 60, PETROL, 3) + span(0, n - 1).map((i) => box(-(n * w) / 2 + i * w, -33, w - 5, 60, i % 2 ? WATER2 : LABEL, 2)).join('');
const EYE = line('M-20 0Q0-19 20 0Q0 19-20 0Z', BRICK, 4) + disc(0, 0, 6, BRICK);
const NOTE = box(-19, -24, 42, 52, PETROL, 3) + box(-23, -28, 42, 52, LABEL, 3) + line('M-14-14H10M-14-2H10M-14 10H2', SOFT, 4);
export function niveaux(t, rtl, k0 = NIV_DEF) {
  const c = ctx(rtl); const P = 'pv4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const lh = 92; const xW = 300; const wW = 340; const yQ = y0 + 6 * lh + 24; const hQ = 60; const yX = yQ + 62 + 4 * 74 + 8; const yM = yX + TILE(0) + 26; const yL = yM + 128 + 26; const H = yL + LEG(1, 0) + 46; const cx = xW + wW / 2;
  let s = sheet(P, H, t) + title(c, P, t) + water(c, P, xW, y0, wW, 6 * lh) + span(1, 5).map((i) => rope(c.RX(xW, wW), y0 + i * lh, wW, 8)).join('');
  PRIVE.forEach((d, i) => { const y = y0 + i * lh; const yc = y + lh / 2; const [quandR, tit, plein] = t.rdv[i];
    s += board(c, 40, y + 13, 240, lh - 28) + mid(c, 160, y + 57, quandR, 236);
    s += on('rien', slab(c, xW + 4, y + 7, wW - 8, lh - 14, PETROL) + span(0, 5).map((q) => slab(c, xW + 8 + q * 54.6, y + 11, 49, lh - 22, TILE2, 3)).join(''), ` data-bache="${d}:pleine"`);
    s += on('occupe', at(c, cx, yc, an(P, 'pop', FOLD(5, 34)), 1, 1), ` data-bache="${d}:pliee"`);
    s += on('titre', at(c, cx + 22, yc, SWIM(), 1.55, 1) + at(c, cx - 26, yc, an(P, 'pop', FOLD(3, 34)), 1, 1), ` data-bache="${d}:moitie"`);
    s += on('tout', at(c, cx - 26, yc, an(P, 'swim', SWIM()), 1.55, 1) + slab(c, xW + wW - 74, y + 12, 60, lh - 24, DECK2, 5) + at(c, xW + wW - 44, yc + 2, NOTE), ` data-bache="${d}:aucune"`);
    s += board(c, 660, y + 13, 500, lh - 28); const mot = (k) => (k === 'rien' ? t.rien : k === 'occupe' ? t.occupe : k === 'titre' ? tit : plein || tit);
    uniq(NIV, mot).forEach((w) => { const ks = NIV.filter((k) => mot(k) === w); s += on(ks, say(c, 680, y + 57, w, 400, { weight: ks.includes('rien') ? 600 : 700, fill: ks.includes('rien') ? SOFT : INK })); });
    s += on(NIV.filter((k) => expose(k, d)), at(c, 1126, yc, an(P, 'pop', EYE)), ` data-expose="${d}"`); });
  s += edge(c, xW, y0, wW, 6 * lh);
  s += board(c, 40, yQ, 1120, 50) + mid(c, 600, yQ + 37, t.tq, 1080, { fill: SOFT, weight: 600 }); const OK = line('M-12 1L-3 11L15-12', TEAL, 7); const NO = [-12, 0, 12].map((q) => disc(q, 0, 3.6, SOFT)).join('');
  QUEST.forEach((q, i) => { const x = 40 + (i % 2) * 570; const y = yQ + 64 + Math.floor(i / 2) * 74; s += board(c, x, y, 550, hQ) + say(c, x + 72, y + 42, t.questions[i], 468);
    s += on(NIV.filter((k) => repond(k, q)), at(c, x + 38, y + 30, an(P, 'pop', OK)), ` data-rep="${q}:1"`) + on(NIV.filter((k) => !repond(k, q)), at(c, x + 38, y + 30, NO), ` data-rep="${q}:0"`); });
  s += tiles(c, P, on, yX, t.box, NIV, [(k) => niveauOf(k).reponses, (k) => niveauOf(k).exposes], [TEAL, BRICK], (v, i) => `${v}${t.sur}${i ? PRIVE.length : QUEST.length}`, 80);
  s += board(c, 40, yM, 1120, 126) + mid(c, 600, yM + 52, t.milieu[0], 1090) + mid(c, 600, yM + 102, t.milieu[1], 1080, { fill: TEAL });
  return s + legend(c, yL, [[c.rtl ? `<g transform="scale(-1 1)">${OK}</g>` : OK, 16, t.key[0]], [NO, 16, t.key[1]], [EYE, 22, t.key[2]]], '') + close(css, P);
}

// ── 5. two basins and a channel ───────────────────────────────────────────
export function liens(t, rtl, k0 = LIENS_DEF) {
  const c = ctx(rtl); const P = 'pv5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const yW = y0 + 68; const lh = 60; const hW = 12 * lh; const yG = yW + hW + 22; const yX = yG + 64 + 26; const yL = yX + TILE(0) + 26; const H = yL + LEG(1) + 46; const xA = 336; const wB = 220; const xB = 676; const cy = yW + hW / 2;
  let s = sheet(P, H, t) + title(c, P, t);
  s += board(c, xA, y0, wB, 50) + mid(c, xA + wB / 2, y0 + 37, t.gauche, wB - 8) + board(c, xB, y0, wB, 50) + mid(c, xB + wB / 2, y0 + 37, t.droite, wB - 8);
  s += water(c, P, xA, yW, wB, hW) + water(c, P, xB, yW, wB, hW) + edge(c, xA, yW, wB, hW) + edge(c, xB, yW, wB, hW);
  // the channel in the wall between the two basins: closed, half open, open
  const xM = xA + wB + (xB - xA - wB) / 2; const wC = xB - xA - wB + 12; const canal = (h) => slab(c, xM - wC / 2, cy - h / 2, wC, h, WATER) + line(`M${r1(c.X(xM - wC / 2 + 4))} ${cy - h / 2}H${r1(c.X(xM + wC / 2 - 4))}M${r1(c.X(xM - wC / 2 + 4))} ${cy + h / 2}H${r1(c.X(xM + wC / 2 - 4))}`, PETROL, 5);
  const mur = slab(c, xM - 9, cy - 92, 18, 184, PETROL, 3) + slab(c, xM - 5, cy - 88, 10, 176, TILE2, 2);
  s += on('fichier', mur + at(c, xM, cy, an(P, 'pop', shape('M-26-32H12L27-17V32H-26Z', PETROL) + shape('M-22-28H10L23-15V28H-22Z', LABEL) + line('M-12-8H12M-12 4H12M-12 16H4', SOFT, 4))), ' data-porte="fichier"');
  s += on('adresse', canal(130) + slab(c, xM - 9, cy - 65, 18, 66, PETROL, 3) + `<g transform="translate(${r1(c.X(xM))} ${cy - 100})">${an(P, 'pop', FACE(34) + HANDS(9, 34))}</g>`, ' data-porte="adresse"');
  const bulle = shape('M-28-19H28V15H-6L-17 27V15H-28Z', PETROL) + shape('M-23-14H23V10H-23Z', LABEL); const fl = (d) => line(`M${-26 * d} 0H${24 * d}M${14 * d}-10L${26 * d} 0L${14 * d} 10`, LABEL, 7);
  s += on('notif', canal(130) + at(c, xM, cy - 104, an(P, 'pop', bulle + line('M-12-2H12', RED, 5))) + at(c, xM, cy, fl(1), 1, 1), ' data-porte="notif"');
  s += on('complet', canal(210) + at(c, xM, cy - 62, fl(1), 1, 1) + at(c, xM, cy + 62, fl(-1), 1, 1) + at(c, xM, cy, an(P, 'pop', disc(0, 0, 27, PETROL) + disc(0, 0, 22, LABEL) + line('M-10 1L-3 9L12-9', TEAL, 6))), ' data-porte="complet"');
  CHG.forEach((g, i) => { const y = yW + i * lh; const yc = y + lh / 2; const e = (k) => (connu(k, g) ? 0 : g.vise ? 2 : 1);
    s += board(c, 40, y + 5, 276, lh - 12) + num(c, 60, y + 41, hm(g.t), { anchor: 'start', weight: 800 }) + say(c, 168, y + 41, t.types[g.type], 146, { size: 32, weight: 600, fill: SOFT }) + at(c, xA + 60 + (i % 3) * 48, yc, use(`${P}B`));
    uniq(LIENS, e).forEach((v) => { const x = xB + 58 + (i % 3) * 26; s += on(LIENS.filter((k) => e(k) === v), (v === 0 ? at(c, x, yc, an(P, 'swim', use(`${P}B`)), 1, 1) : v === 1 ? at(c, x, yc, HOLE) : at(c, xB + 40, yc, HOLE) + at(c, xB + wB - 34, yc, an(P, 'pop', SPLASH)) + at(c, xB + 128, yc, an(P, 'swim', SWIM(RED, LABEL)), 1, 1)) + board(c, 916, y + 5, 244, lh - 12) + mid(c, 1038, y + 41, t.etats[v], 230, { fill: [TEAL, SOFT, BRICK][v], weight: v === 1 ? 600 : 800 }), ` data-flotteur="${i}:${v}"`); }); });
  s += board(c, 40, yG, 1120, 60); LIENS.forEach((k) => { s += on(k, mid(c, 600, yG + 43, t.porte[k], 1080, { size: 36 })); });
  s += tiles(c, P, on, yX, t.box, LIENS, [(k) => lienOf(k).connus, (k) => lienOf(k).inconnus, (k) => lienOf(k).doubles], [TEAL, SOFT, BRICK]);
  return s + legend(c, yL, [[wet(BUOY, 28), 28, t.key[0]], [wet(HOLE, 28), 28, t.key[1]], [wet(SWIM(RED, LABEL)), 40, t.key[2]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value: String(value), label: q.options[value] })), default: def, readout: q.say }; };
export const creneauxControls = choice('creneaux', WAYS, WAYS_DEF);
export const horlogesControls = (locale) => { const q = of(locale, 'horloges'); return { type: 'range', label: q.label, min: MO.min, max: MO.max, step: MO.step, default: MO.def, format: q.format, readout: q.say }; };
export const besoinsControls = (locale) => { const q = of(locale, 'besoins'); return { type: 'toggles', label: q.label, options: BES.map((value) => ({ value, label: q.options[value], on: false })), readout: q.say }; };
export const niveauxControls = choice('niveaux', NIV, NIV_DEF);
export const liensControls = choice('liens', LIENS, LIENS_DEF);
