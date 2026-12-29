// Bespoke animated figures for the 2027 post "Application de suivi de colis" (parcels sent with several carriers).
// One world: tracks in the snow, a page of a naturalist's field book, in gouache and pencil on warm brown wrapping paper, in a cedar forest
// of the Atlas. A line of prints is what the scans of a parcel leave; smooth snow is the silence between two scans; a post with a label is a
// depot; a lantern is an alert; fresh snow over old prints is news that arrives late; a small door is the buyer's. Each animal (hare, fox,
// partridge, wild boar) has its own print, as each carrier has its own words.
//  coverArt():  the cover; the clearing stands beside the title, never behind it.
//  page():      reader-driven choice (data-choice, page): the tracking page, the line of prints, ten field tags that turn over.
//  silence():   reader-driven range (data-v, hours): twenty tracks, their smooth snow and the lanterns.
//  visites():   reader-driven choice (data-choice, rhythm): four posts, the prints of a bird over one day.
//  numero():    reader-driven choice (data-choice, entry): eight prints with their weights, and a ninth that fits or not.
//  ordre():     reader-driven choice (data-choice, rule): six tracks under fresh snow.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit
// on a paper label. No state relies on colour alone: print or smooth snow, dotted or full print, lit lantern or none, straight or tilted tag.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG)
// every group keeps its written opacity. In Arabic the order runs from right to left; no letter is mirrored; a postal number stays left to right.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PAGES, PAGES_DEF, DIX, repond, page as pageOf, PROPRE, VINGT, SI, BLOQUES, silence as silenceOf, LOTS, VI, VI_DEF, pas, visites as visitesOf, duree,
  POIDS, NU, NU_DEF, numero as numeroOf, REP, SIX, OR, OR_DEF, suivre, ordre as ordreOf,
} from './traces-dans-la-neige-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2A2826'; const SOFT = '#4A4540'; const RUST = '#86361B'; const GREEN = '#24452F'; const BLUE = '#34495C';
const LABEL = '#FBF6E9'; const TAG = '#E9D9B8'; const KRAFT = '#B98E5E'; const KRAFT2 = '#A67A4B'; const KRAFT3 = '#CBA478'; const SNOW = '#F3F4F1'; const SHADE = '#B4C1CB'; const MARK = '#5C7183'; const WOOD = '#6B4A2E'; const OCHRE = '#E0A02F'; const CEDAR = '#2C5038'; const CEDAR2 = '#1F3B2A';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const AR = /[\u0600-\u06ff]/;
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = LABEL, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = LABEL, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const oval = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
// a drawing placed at x; face = 1 turns it towards the reading direction
const at = (c, x, y, inner, k = 1, face = 0) => { const m = face && c.rtl ? -k : k; return `<g transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 && m === 1 ? '' : ` scale(${m}${m === k ? '' : ` ${k}`})`}">${inner}</g>`; };
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const use = (id, x = 0, y = 0, extra = '') => `<use href="#${id}"${x || y ? ` x="${r1(x)}" y="${r1(y)}"` : ''}${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-turn,svg .${P}-pop,svg .${P}-swing,svg .${P}-step,svg .${P}-flake{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-turn,.${P}-pop,.${P}-step{transform-box:fill-box;transform-origin:50% 50%}`;
const KEYS = (P) => `.${P}-swing{transform-box:fill-box;transform-origin:50% 0;animation:${P}-swing 1.9s ease-in-out infinite alternate}@keyframes ${P}-swing{0%{transform:rotate(-5deg)}100%{transform:rotate(5deg)}}@keyframes ${P}-turn{0%{transform:scaleY(.1)}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.94)}100%{opacity:1;transform:none}}@keyframes ${P}-step{0%{opacity:0;transform:scale(1.5)}100%{opacity:1;transform:none}}.${P}-flake{animation:${P}-flake 3.4s linear infinite}@keyframes ${P}-flake{0%{transform:translateY(-26px);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateY(26px);opacity:0}}`;
const an = (P, z, inner, delay = 0) => `<g class="${P}-${z}"${delay ? ` style="animation-delay:${r1(delay)}s"` : ''}>${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { turn: '.4s', pop: '.35s', step: '.3s' };
// when a group appears, what it holds moves once: a tag turns over, prints appear one after the other
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
const uniq = (L, f) => [...new Set(L.map(f))];

// ── gouache, pencil and wrapping paper ────────────────────────────────────
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const fibres = (seed, n, w, h, col, len, sw) => { const q = rnd(seed); return `<path d="${span(1, n).map(() => { const a = q() * 6.28; const l = len * (0.4 + q()); return `M${r1(q() * w)} ${r1(q() * h)}q${r1(Math.cos(a) * l * 0.5 + q() * 3)} ${r1(Math.sin(a) * l * 0.5)} ${r1(Math.cos(a) * l)} ${r1(Math.sin(a) * l)}`; }).join('')}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" fill="none"/>`; };
// a patch of snow painted with a wide brush: uneven edge, a blue-grey shadow below
const patch = (x, y, w, h, seed) => { const q = rnd(seed); const j = () => q() * 12 - 6; const nx = Math.max(3, Math.round(w / 110)); const ny = Math.max(2, Math.round(h / 70)); const pts = [...span(0, nx).map((i) => [x + (w * i) / nx, y + j()]), ...span(1, ny).map((i) => [x + w + j(), y + (h * i) / ny]), ...span(1, nx).map((i) => [x + w - (w * i) / nx, y + h + j()]), ...span(1, ny - 1).map((i) => [x + j(), y + h - (h * i) / ny])];
  let d = `M${r1((pts[0][0] + pts[1][0]) / 2)} ${r1((pts[0][1] + pts[1][1]) / 2)}`; pts.slice(1).concat([pts[0]]).forEach((p, i, L) => { const n = L[(i + 1) % L.length]; d += `Q${r1(p[0])} ${r1(p[1])} ${r1((p[0] + n[0]) / 2)} ${r1((p[1] + n[1]) / 2)}`; }); return `${d}Z`; };
const snow = (c, x, y, w, h, seed) => { const X = c.RX(x, w); const d = patch(X, y, w, h, seed); const q = rnd(seed * 7 + 3); const n = Math.round(w / 90); return `<g transform="translate(${seed % 2 ? 3 : -3} 7)">${shape(d, SHADE)}</g>${shape(d, SNOW, ` stroke="${MARK}" stroke-width="1.4" stroke-opacity=".5"`)}${line(span(1, n).map((i) => { const a = X + (w * (i - 0.7 + q() * 0.4)) / n; return `M${r1(a)} ${r1(y + h - 7 - q() * 5)}l${r1(14 + q() * 16)} ${r1(-2 + q() * 4)}`; }).join(''), SHADE, 3)}`; };
const FOX = shape('M-17 0C-17-6-10-9-5-7C1-5 2-2 2 0C2 2 1 5-5 7C-10 9-17 6-17 0Z', MARK) + oval(4, -9.5, 5.6, 3.7, MARK) + oval(4, 9.5, 5.6, 3.7, MARK) + oval(14, -4.6, 6, 3.6, MARK) + oval(14, 4.6, 6, 3.6, MARK) + line('M22.5-5.4l4.5-1M22.5 5.4l4.5 1', MARK, 2);
const HARE = oval(12, -9, 13, 5, MARK) + oval(12, 9, 13, 5, MARK) + oval(-10, -2, 6, 4.2, MARK) + oval(-24, 2, 6, 4.2, MARK);
const BIRD = line('M4 0H22M4-5L14-17M4 5L14 17M-7 1L-13 3', MARK, 4.2) + oval(-1, 0, 4, 4.4, MARK);
const BOAR = shape('M-11-2C-10-10 6-12 16-3C10-1 0-1-11-2Z', MARK) + shape('M-11 2C-10 10 6 12 16 3C10 1 0 1-11 2Z', MARK) + oval(-19, -8, 4, 2.6, MARK) + oval(-19, 8, 4, 2.6, MARK);
const defs = (P) => `<defs><pattern id="${P}K" width="320" height="260" patternUnits="userSpaceOnUse"><g opacity=".6">${fibres(71, 95, 320, 260, KRAFT2, 9, 1.1)}${fibres(913, 95, 320, 260, KRAFT3, 8, 1.2)}${fibres(4411, 7, 320, 260, KRAFT2, 26, 0.9)}</g></pattern><g id="${P}F">${FOX}</g><g id="${P}H">${HARE}</g><g id="${P}B">${BIRD}</g><g id="${P}S">${BOAR}</g><radialGradient id="${P}G"><stop offset="0" stop-color="#FFD977" stop-opacity=".95"/><stop offset="1" stop-color="#FFD977" stop-opacity="0"/></radialGradient></defs>`;
// a lantern hangs from 0 0
const lantern = (P, lit = 1) => `<g class="${P}-swing">${lit ? oval(0, 34, 34, 34, `url(#${P}G)`) : ''}${line('M0 0V10', INK, 3)}${shape('M-11 18Q0 4 11 18Z', INK)}${box(-10, 18, 20, 26, lit ? OCHRE : '#7C858B', 3, ` stroke="${INK}" stroke-width="3"`)}${lit ? shape('M0 23C5 30 5 38 0 40C-5 38-5 30 0 23Z', '#FFF3C4') : ''}${line('M-13 46H13', INK, 4)}</g>`;
const post = (h) => box(-8, -h, 16, h, WOOD, 3, ` stroke="${INK}" stroke-width="2.4"`) + line(`M-3 ${-h + 14}V-10`, '#8A6543', 2) + oval(0, 2, 24, 6, SNOW, ` stroke="${MARK}" stroke-width="1.6"`) + shape(`M-12 ${-h}Q-10 ${-h - 11} 0 ${-h - 11}Q10 ${-h - 11} 12 ${-h}Z`, SNOW, ` stroke="${MARK}" stroke-width="1.6"`);
// the buyer's door, at the end of a track
const door = () => shape('M-22 14V-10Q-22-32 0-32Q22-32 22-10V14Z', WOOD, ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"`) + line('M-8-28V13M8-28V13', '#8A6543', 2.4) + oval(13, -6, 3, 3, OCHRE) + shape('M-28-14Q-26-42 0-42Q26-42 28-14Q18-32 0-32Q-18-32-28-14Z', SNOW, ` stroke="${MARK}" stroke-width="1.8"`);
const cedar = (h, seed) => { const q = rnd(seed); const u = h / 100; const T = [[-96, 24, 28], [-80, 46, 18], [-68, 20, 50], [-52, 54, 24], [-38, 26, 56]];
  let s = shape(`M${r1(-7 * u)} 0Q${r1(-4 * u)} ${r1(-20 * u)} ${r1(-3.4 * u)} ${r1(-92 * u)}H${r1(3 * u)}Q${r1(4 * u)} ${r1(-20 * u)} ${r1(8 * u)} 0Z`, WOOD, ` stroke="${INK}" stroke-width="2.2"`) + line(T.map(([y, a, b]) => `M0 ${r1((y + 11) * u)}L${r1((a > b ? -a : b) * 0.7 * u)} ${r1((y + 2) * u)}`).join(''), WOOD, r1(2.6 * u));
  T.slice().reverse().forEach(([y, a, b], i) => { const A = -a * u * (0.94 + q() * 0.12); const B = b * u * (0.94 + q() * 0.12); const Y = y * u; const e = 5 * u; const m = (z) => r1(A + (B - A) * z); s += shape(`M${r1(A)} ${r1(Y)}Q${m(0.12)} ${r1(Y - e * 1.5)} ${m(0.5)} ${r1(Y - e * 1.4)}Q${m(0.88)} ${r1(Y - e * 1.5)} ${r1(B)} ${r1(Y)}Q${m(0.92)} ${r1(Y + e)} ${m(0.8)} ${r1(Y + e * 0.5)}Q${m(0.7)} ${r1(Y + e * 1.3)} ${m(0.58)} ${r1(Y + e * 0.6)}Q${m(0.45)} ${r1(Y + e * 1.3)} ${m(0.34)} ${r1(Y + e * 0.6)}Q${m(0.2)} ${r1(Y + e * 1.2)} ${r1(A)} ${r1(Y)}Z`, i % 2 ? CEDAR : CEDAR2, ` stroke="${INK}" stroke-width="1.8"`) + shape(`M${m(0.05)} ${r1(Y - e * 0.5)}Q${m(0.16)} ${r1(Y - e * 1.7)} ${m(0.5)} ${r1(Y - e * 1.6)}Q${m(0.84)} ${r1(Y - e * 1.7)} ${m(0.95)} ${r1(Y - e * 0.5)}Q${m(0.75)} ${r1(Y - e * 0.9)} ${m(0.6)} ${r1(Y - e * 0.5)}Q${m(0.4)} ${r1(Y - e)} ${m(0.25)} ${r1(Y - e * 0.5)}Q${m(0.14)} ${r1(Y - e * 0.8)} ${m(0.05)} ${r1(Y - e * 0.5)}Z`, SNOW); });
  return s; };
const envelope = () => box(-24, -16, 48, 32, LABEL, 2, ` stroke="${INK}" stroke-width="3"`) + line('M-23-14L0 4L23-14', INK, 3) + line('M-32 24H32', RUST, 4, ' stroke-dasharray="7 7"');
const bell = () => shape('M-16 12Q-12 6-12-4Q-12-18 0-18Q12-18 12-4Q12 6 16 12Z', OCHRE, ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"`) + oval(0, 16, 4.5, 4, INK) + line('M0-18V-24', INK, 3.4) + line('M-24-8Q-28 0-24 8M24-8Q28 0 24 8', RUST, 3);

// ── the field book ────────────────────────────────────────────────────────
// a sheet stuck on the wrapping paper, with a pencil line inside
const board = (c, x, y, w, h, fill = LABEL) => { const X = c.RX(x, w); return box(X + 4, y + 6, w, h, INK, 2, ' opacity=".25"') + shape(`M${r1(X)} ${y + 3}L${r1(X + w * 0.4)} ${y}L${r1(X + w)} ${y + 2}V${y + h - 2}L${r1(X + w * 0.55)} ${y + h}L${r1(X + 2)} ${y + h - 1}Z`, fill, ` stroke="${SOFT}" stroke-width="1.8" stroke-linejoin="round"`); };
const strip = (x, y, a) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a})">${box(-46, -13, 92, 26, '#D8E0E2', 1, ` stroke="${MARK}" stroke-width="1" opacity=".92"`)}</g>`;
// a field tag: two cut corners and a hole for the string
const tag = (c, x, y, w, h, fill = LABEL, extra = '') => { const X = c.RX(x, w); const k = Math.min(16, h * 0.25); const d = c.rtl ? `M${r1(X)} ${r1(y)}H${r1(X + w - k)}L${r1(X + w)} ${r1(y + k)}V${r1(y + h - k)}L${r1(X + w - k)} ${r1(y + h)}H${r1(X)}Z` : `M${r1(X + k)} ${r1(y)}H${r1(X + w)}V${r1(y + h)}H${r1(X + k)}L${r1(X)} ${r1(y + h - k)}V${r1(y + k)}Z`; return `<g transform="translate(3 4)" opacity=".25">${shape(d, INK)}</g>${shape(d, fill, ` stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"${extra}`)}`; };
const hole = (c, x, y) => oval(c.X(x), y, 7, 7, KRAFT2, ` stroke="${INK}" stroke-width="2.2"`);
const paper = (P, H) => box(0, 0, 1200, H, KRAFT) + box(0, 0, 1200, H, `url(#${P}K)`) + line(`M600 0Q596 ${r1(H / 2)} 602 ${H}`, KRAFT2, 3, ' opacity=".6"') + line(`M606 0Q602 ${r1(H / 2)} 608 ${H}`, KRAFT3, 2, ' opacity=".7"') + span(1, Math.max(1, Math.round(H / 640) - 1)).map((i) => { const y = (H * i) / Math.max(2, Math.round(H / 640)); return line(`M0 ${r1(y)}Q600 ${r1(y + 5)} 1200 ${r1(y - 2)}`, KRAFT2, 3, ' opacity=".6"') + line(`M0 ${r1(y + 5)}Q600 ${r1(y + 10)} 1200 ${r1(y + 3)}`, KRAFT3, 2, ' opacity=".7"'); }).join('');
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + paper(P, H);
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 28, 1120, 206) + strip(86, 32, -8) + strip(1114, 32, 8) + (c.rtl ? mid(c, 600, 100, t.title, 1040, { size: size || 56, weight: 800 }) : mid(c, 600, 102, t.title, 1060, { size: size || 62, weight: 400, font: 'serif' })) + mid(c, 600, 156, a, 1080, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 206, b, 700, { size: 34, fill: RUST }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); let s = board(c, 40, y, 1120, 70 + rows * 80); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 16 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 26) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 52 + q * 80, d, 1, 1) + say(c, x + 2 * h + 16, y + 64 + q * 80, w, 560, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + 46 + rows * 80, foot, 1080, { size: 34, fill: SOFT, weight: 600 }); };
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; return gets.map((g, i) => { const x = 40 + i * (w + 20); return board(c, x, y, w, 184) + mid(c, x + w / 2, y + 56, labels[i], w - 20, { size: 34, fill: SOFT, weight: 600 }) + uniq(keys, g).map((v) => { const z = String(show(v, i)); return on(keys.filter((k) => g(k) === v), an(P, 'pop', AR.test(z) ? mid(c, x + w / 2, y + 144, z, w - 20, { size: 60, weight: 800, fill: cols[i] }) : num(c, x + w / 2, y + 150, z, { size: 80, fill: cols[i] })), ` data-b${i}="${v}"`); }).join(''); }).join(''); };
const flakes = (P, seed, n, x, y, w, h) => { const q = rnd(seed); return span(1, n).map((i) => `<g class="${P}-flake" style="animation-delay:-${r1(i * 0.61)}s">${oval(x + q() * w, y + q() * h, 3 + q() * 2.4, 3 + q() * 2.4, SNOW, ` stroke="${MARK}" stroke-width="1.2"`)}</g>`).join(''); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tn0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + paper(P, H);
  s += line(`M${c.X(636)} 262Q${c.X(720)} 176 ${c.X(800)} 214Q${c.X(880)} 120 ${c.X(960)} 190Q${c.X(1050)} 128 ${c.X(1190)} 214`, KRAFT2, 5) + shape(`M${c.X(836)} 180Q${c.X(880)} 128 ${c.X(926)} 162Q${c.X(900)} 164 ${c.X(884)} 176Q${c.X(866)} 160 ${c.X(836)} 180ZM${c.X(1010)} 166Q${c.X(1060)} 142 ${c.X(1106)} 170Q${c.X(1076)} 164 ${c.X(1058)} 178Q${c.X(1040)} 162 ${c.X(1010)} 166Z`, SNOW, ` stroke="${KRAFT2}" stroke-width="2"`) + snow(c, 640, 300, 530, 344, 31) + at(c, 742, 344, cedar(240, 7), 0.8) + at(c, 1072, 380, cedar(290, 19), 0.8);
  s += at(c, 880, 420, post(150)) + tag(c, 800, 292, 160, 62) + line(`M${c.X(832)} 314H${c.X(930)}M${c.X(832)} 334H${c.X(900)}`, SOFT, 4) + at(c, 1004, 252, lantern(P, 1), 1.25);
  [[690, 606], [734, 584], [776, 566], [832, 546], [884, 520]].forEach(([x, y], i) => { s += at(c, x, y, an(P, 'step', use(`${P}H`), i * 0.12), 1, 1); });
  s += [[946, 508], [1000, 520], [1050, 540]].map(([x, y]) => at(c, x, y, `<g fill="none">${oval(12, -9, 13, 5, 'none', ` stroke="${MARK}" stroke-width="2.4" stroke-dasharray="4 5"`)}${oval(12, 9, 13, 5, 'none', ` stroke="${MARK}" stroke-width="2.4" stroke-dasharray="4 5"`)}</g>`, 1, 1)).join('') + at(c, 1112, 592, door(), 1.35);
  s += flakes(P, 77, 9, rtl ? 60 : 660, 70, 470, 190);
  s += board(c, 34, 34, 574, 602) + strip(c.X(100), 38, -8) + strip(c.X(544), 38, 8) + say(c, 76, 112, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 124 : 106;
  t.title.forEach((l, i) => { s += say(c, 72, (rtl ? 246 : 238) + i * step, l, 530, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 76, 474, t.subtitle[0], 526, { size: 38 }) + say(c, 76, 530, t.subtitle[1], 520, { size: 38, fill: RUST }) + say(c, 76, 602, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>.${P}-step{transform-box:fill-box;transform-origin:50% 50%;animation:${P}-step .4s ease-out both}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four pages, ten questions ──────────────────────────────────────────
export function page(t, rtl, k0 = PAGES_DEF) {
  const c = ctx(rtl); const P = 'tn1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 262; const yS = y0 + 4 * 78 + 14; const yQ = yS + 296; const LH = 128; const yX = yQ + 5 * LH + 6; const yL = yX + 212; const H = yL + 150 + 34; const from = (i) => PAGES.slice(i); const upto = (i) => PAGES.slice(0, i);
  let s = sheet(P, H, t) + title(c, P, t);
  t.lignes.forEach((w, i) => { const y = y0 + i * 78; s += on(from(i), an(P, 'turn', board(c, 40, y, 1120, 68) + say(c, 68, y + 46, w, 1070, { size: 36, fill: i === 3 ? GREEN : INK })), ` data-ligne="${i}"`) + (i ? on(upto(i), slab(c, 40, y + 2, 1120, 64, KRAFT2, 3, ` stroke="${INK}" stroke-width="2" stroke-dasharray="10 9"`), ` data-pli="${i}"`) : ''); });
  // the line of prints: Sétif, Oran, then smooth snow
  s += snow(c, 40, yS, 1120, 266, 47) + at(c, 1094, yS + 232, cedar(120, 11), 0.8); const X = [130, 640, 1010]; const yP = yS + 196;
  X.forEach((x, i) => { s += at(c, x, yS + 168, post(74)) + tag(c, x - 92, yS + 26, 184, 72); s += i === 0 ? mid(c, x, yS + 74, t.lieux[0], 170, { size: 36 }) : on(from(i + 1), an(P, 'pop', mid(c, x, yS + 74, t.lieux[i], 170, { size: 36 })), ` data-lieu="${i}"`) + on(upto(i + 1), mid(c, x, yS + 74, t.inconnu, 170, { size: 36 }), ` data-inconnu="${i}"`); });
  s += span(0, 6).map((i) => at(c, 186 + i * 68, yP + 24 + (i % 2 ? 8 : -6), an(P, 'step', use(`${P}F`), i * 0.08), 1.25, 1)).join('');
  const dot = (d) => d.replace(/fill="[^"]+"/g, `fill="none" stroke="${MARK}" stroke-width="2.6" stroke-dasharray="4 4"`);
  s += on('etape', span(0, 3).map((i) => at(c, 716 + i * 72, yP + 24 + (i % 2 ? 8 : -6), an(P, 'step', dot(oval(-4, 0, 13, 10, MARK)), i * 0.1), 1.2, 1)).join(''), ' data-suite="1"');
  DIX.forEach((q, i) => { const x = 40 + (i % 2) * 570; const y = yQ + Math.floor(i / 2) * LH; const oui = PAGES.filter((k) => repond(k, q)); const non = PAGES.filter((k) => !repond(k, q)); const [a, b] = t.q[q.id];
    s += on(oui, an(P, 'turn', tag(c, x, y, 550, 114) + hole(c, x + 24, y + 57) + say(c, x + 48, y + 46, a, 492, { size: 36 }) + say(c, x + 48, y + 94, b, 492, { size: 34, fill: GREEN })), ` data-q="${q.id}:1"`);
    s += on(non, an(P, 'turn', tag(c, x, y, 550, 114, TAG, ' stroke-dasharray="11 7"') + hole(c, x + 24, y + 57) + say(c, x + 48, y + 46, a, 492, { size: 36, on: TAG }) + say(c, x + 48, y + 94, t.appel, 400, { size: 34, fill: RUST, on: TAG }) + at(c, x + 508, y + 84, bell(), 0.85)), ` data-q="${q.id}:0"`); });
  s += tiles(c, P, on, yX, t.box, PAGES, [(k) => pageOf(k).reponses, (k) => pageOf(k).appels], [GREEN, RUST]);
  return s + legend(c, yL, [[use(`${P}F`, 0, 0, ' transform="scale(1.2)"'), 26, t.key[0]], [dot(oval(0, 0, 16, 12, MARK)), 18, t.key[1]], [`<g transform="translate(0 24)">${post(50)}</g>`, 24, t.key[2]]], t.foot) + close(css, P);
}

// ── 2. twenty tracks and one limit ────────────────────────────────────────
export function silence(t, rtl, v0 = SI.def) {
  const c = ctx(rtl); const P = 'tn2'; const css = [base(P)]; const VS = span(SI.min, SI.max, SI.step); const on = maker(P, css, 'data-v', v0); const RH = 74; const y0 = 262; const K = 370 / 96; const X0 = 66; const SW = 550;
  const cols = [['livraison', 'depot'], ['court', 'long']]; const nb = (e) => VINGT.filter((p) => p.etape === e); const y1 = y0 + 76; const hA = 6 * RH + 26; const yB = y1 + 76 + hA + 20; const hB = 4 * RH + 26; const yA = yB + 76 + hB + 16; const yX = yA + 84; const y2 = yX + 208; const yL = y2 + 154; const H = yL + 150 + 34;
  let s = sheet(P, H, t) + title(c, P, t); const print = { livraison: 'B', court: 'F', depot: 'H', long: 'S' };
  cols.forEach((L, j) => { const x = 40 + j * 570; const XL = (v) => x + X0 + v * K;
    L.forEach((e, g) => { const y = g ? yB : y1; const h = g ? hB : hA; s += tag(c, x, y, SW, 64) + say(c, x + 26, y + 44, t.noms[e], 260, { size: 36 }) + say(c, x + SW - 18, y + 44, t.propre(PROPRE[e]), 266, { size: 34, fill: SOFT, weight: 600, anchor: 'end' }) + snow(c, x, y + 76, SW, h, 13 + j * 7 + g * 3);
      VS.forEach((v) => { s += on(v, line(`M${r1(c.X(XL(v)))} ${y + 84}V${y + 68 + h}`, RUST, 4, ' stroke-dasharray="3 12"')); });
      nb(e).forEach((p, i) => { const yr = y + 76 + 50 + i * RH; const end = XL(p.h); const id = `${P}${print[e]}`; s += at(c, x + 26, yr - 5, use(id), 0.62, 1) + at(c, x + 52, yr + 5, use(id), 0.62, 1) + line(`M${r1(c.X(XL(0) + 8))} ${yr + 22}H${r1(c.X(Math.max(XL(0) + 10, end - 8)))}`, SHADE, 3);
        s += p.bloque ? at(c, end + 18, yr + 6, door(), 0.8) : [0, 1, 2].filter((z) => end + 14 + z * 30 < x + SW - 18).map((z) => at(c, end + 14 + z * 30, yr + (z % 2 ? 5 : -5), use(id), 0.62, 1)).join('');
        VS.filter((v) => p.h > v).forEach((v) => { s += on(v, an(P, 'pop', at(c, XL(v), yr - 34, lantern(P, 1), 0.86)), ` data-lanterne="${p.i}:${p.bloque ? 1 : 0}"`); }); }); });
    VS.forEach((v) => { s += on(v, an(P, 'pop', tag(c, Math.min(x + SW - 170, Math.max(x, XL(v) - 85)), y0, 170, 62, TAG) + mid(c, Math.min(x + SW - 85, Math.max(x + 85, XL(v))), y0 + 43, t.h(v), 160, { size: 36, fill: RUST, on: TAG })), ` data-limite="${v}"`); });
    s += board(c, x, yA, SW, 58) + [0, 24, 48, 72, 96].map((v) => num(c, XL(v), yA + 42, v, { size: 34, fill: SOFT, weight: 700 })).join(''); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => silenceOf(v).trouves, (v) => silenceOf(v).rien, (v) => silenceOf(v).perdues], [GREEN, RUST, INK], (n, i) => (i ? n : c.rtl ? `${n} من ${BLOQUES}` : `${n}/${BLOQUES}`));
  s += board(c, 40, y2, 1120, 128) + mid(c, 600, y2 + 54, t.second[0], 1080, { size: 36 }) + mid(c, 600, y2 + 102, t.second[1], 1080, { size: 36, fill: GREEN });
  return s + legend(c, yL, [[use(`${P}F`, 0, 0, ' transform="scale(1.1)"'), 26, t.key[0]], [`<g transform="translate(0 8) scale(.85)">${door()}</g>`, 26, t.key[1]], [`<g transform="translate(0 -26)">${lantern(P, 1)}</g>`, 24, t.key[2]]], t.foot) + close(css, P);
}

// ── 3. four posts and a bird ──────────────────────────────────────────────
const SONNE = { prepare: [9.5, 15], depot: [3, 11, 20.5], route: [2.5, 9, 15.4, 21], livraison: [8.5, 11, 13.8, 16.4] };
export function visites(t, rtl, k0 = VI_DEF) {
  const c = ctx(rtl); const P = 'tn3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const RH = 190; const y0 = 266; const xS = 356; const wS = 804; const XH = (h) => xS + 30 + h * (744 / 24); const yA = y0 + 4 * RH; const yX = yA + 84; const yN = yX + 208; const yL = yN + 96; const H = yL + 150 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  LOTS.forEach(([id, n], i) => { const y = y0 + i * RH; s += snow(c, xS, y, wS, 164, 21 + i * 5) + at(c, 70, y + 168, post(70)) + tag(c, 40, y + 4, 296, 118) + mid(c, 188, y + 50, t.noms[id], 276, { size: 35 }) + num(c, 188, y + 104, n, { size: 50, fill: BLUE });
    s += span(1, 3).map((q) => line(`M${r1(c.X(XH(q * 6)))} ${y + 12}V${y + 150}`, SHADE, 2.4)).join('');
    uniq(VI, (k) => `${pas(k, id)}`).forEach((m) => { const ks = VI.filter((k) => pas(k, id) === +m); const N = 1440 / m; const w = 744 / N; const y1 = y + 88; let d;
      if (N === 96) { d = [0, 1].map((r) => span(0, 47).map((q) => `M${r1(c.X(XH(0) + (q * 2 + r + 0.5) * w))} ${y1 - 26 + r * 44}`).map((M) => { const f = c.rtl ? -1 : 1; return `${M}m${-3 * f} 0h${8 * f}m${-5 * f} 0l${4 * f}-6m${-4 * f} 6l${4 * f} 6`; }).join('')).map((z) => line(z, MARK, 2.6)).join(''); }
      else d = span(0, N - 1).map((q) => at(c, XH(0) + (q + 0.5) * w, y1 + (N > 4 ? (q % 2 ? 24 : -16) : N === 2 ? 22 : q % 2 ? 14 : -10), use(`${P}B`), N > 4 ? 1 : 1.8, 1)).join('');
      s += on(ks, an(P, 'pop', d), ` data-visites="${id}:${N}"`); });
    s += on('appel', an(P, 'pop', SONNE[id].map((h) => at(c, XH(h), y + 44, bell(), 1.05)).join('')), ` data-cloche="${id}"`); });
  s += board(c, xS, yA, wS, 58) + board(c, 40, yA, 296, 58) + mid(c, 188, yA + 42, t.axe, 270, { size: 34, fill: SOFT, weight: 600 }) + [0, 6, 12, 18, 24].map((h) => num(c, XH(h), yA + 42, h, { size: 34, fill: SOFT, weight: 700 })).join('');
  s += tiles(c, P, on, yX, t.box, VI, [(k) => visitesOf(k).jour, (k) => visitesOf(k).livraison, (k) => visitesOf(k).autres], [RUST, INK, INK], (n, i) => (i ? duree(rtl ? 'ar' : 'fr', n) : n));
  s += on('appel', an(P, 'turn', board(c, 40, yN, 1120, 72, TAG) + mid(c, 600, yN + 48, t.perdu, 1080, { size: 35, fill: RUST, on: TAG })), ' data-perdu="1"') + on(VI.filter((k) => k !== 'appel'), slab(c, 40, yN + 2, 1120, 68, KRAFT2, 3, ` stroke="${INK}" stroke-width="2" stroke-dasharray="10 9"`), ' data-perdu="0"');
  return s + legend(c, yL, [[use(`${P}B`, 0, 0, ' transform="scale(1.3)"'), 22, t.key[0]], [bell(), 28, t.key[1]]], t.foot) + close(css, P);
}

// ── 4. eight digits and one to check them ─────────────────────────────────
// a postal number is read from left to right in the three languages
export function numero(t, rtl, k0 = NU_DEF) {
  const c = ctx(rtl); const g = ctx(false); const P = 'tn4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 268; const cw = 118; const X = (i) => 40 + i * 125.2 + cw / 2; const yR = y0 + 354; const yX = yR + 92; const yT = yX + 210; const yL = yT + 236; const H = yL + 150 + 34;
  const L = numeroL(c, P); let s = sheet(P, H, t) + title(c, P, t);
  s += span(0, 8).map((i) => snow(g, X(i) - cw / 2, y0, cw, 328, 5 + i * 11)).join('');
  span(0, 8).forEach((i) => { const seen = uniq(NU, (k) => numeroOf(k).tape[i] ?? ''); const x = X(i);
    seen.forEach((d) => { const ks = NU.filter((k) => (numeroOf(k).tape[i] ?? '') === d); const odd = ks.filter((k) => { const q = numeroOf(k); return k === 'lettre' ? q.lettre === i : q.tape.length === 9 && q.tape[i] !== q.vrai[i]; }); const plain = ks.filter((k) => !odd.includes(k));
      [[plain, 0], [odd, 1]].forEach(([K, o]) => { s += on(K, an(P, 'step', d === '' ? L.blank(x, y0 + 52) : L.digit(x, y0 + 52, d, o, i === 8)), ` data-chiffre="${i}:${d}"`); }); });
    if (i < 8) { s += board(g, x - 44, y0 + 186, 88, 54, TAG) + num(g, x, y0 + 226, `×${POIDS[i]}`, { size: 38, fill: SOFT, on: TAG });
      uniq(NU, (k) => { const q = numeroOf(k); return q.complet ? +q.serie[i] * POIDS[i] : ''; }).forEach((v) => { s += on(NU.filter((k) => { const q = numeroOf(k); return (q.complet ? +q.serie[i] * POIDS[i] : '') === v; }), v === '' ? line(`M${x - 16} ${y0 + 284}h32`, MARK, 5) : an(P, 'pop', board(g, x - 44, y0 + 252, 88, 58) + num(g, x, y0 + 295, v, { size: 40 })), ` data-produit="${i}:${v}"`); }); }
  });
  // the ninth print: its outline is the expected digit
  { const x = X(8); s += on(NU.filter((k) => numeroOf(k).tient), an(P, 'step', L.trou(x, y0 + 236) + L.pied(x, y0 + 236)), ' data-tient="1"') + on(NU.filter((k) => numeroOf(k).complet && !numeroOf(k).tient), an(P, 'step', L.trou(x - 12, y0 + 176) + `<g transform="rotate(28 ${x + 6} ${y0 + 274})">${L.pied(x + 6, y0 + 274)}</g>`), ' data-tient="0"') + on(NU.filter((k) => !numeroOf(k).complet), L.trou(x, y0 + 236), ' data-tient="vide"'); }
  s += board(c, 40, yR, 1120, 72) + uniq(NU, (k) => { const q = numeroOf(k); return q.complet ? (q.tient ? 'tient' : 'non') : 'vide'; }).map((e) => on(NU.filter((k) => { const q = numeroOf(k); return (q.complet ? (q.tient ? 'tient' : 'non') : 'vide') === e; }), an(P, 'pop', mid(c, 600, yR + 49, `${t.neuf}${rtl ? ': ' : t.l === 'fr' ? '\u00a0: ' : ': '}${t[e]}`, 1080, { size: 36, fill: e === 'tient' ? GREEN : RUST })), ` data-mot="${e}"`)).join('');
  const val = (f) => (k) => { const q = numeroOf(k); return q.complet ? f(q) : '—'; };
  s += tiles(c, P, on, yX, t.box, NU, [val((q) => q.somme), val((q) => q.reste), val((q) => q.attendu)], [INK, INK, GREEN]);
  s += board(c, 40, yT, 740, 210) + say(c, 70, yT + 50, t.dit, 660, { size: 34, fill: SOFT, weight: 600 }) + board(c, 800, yT, 360, 210, TAG) + mid(c, 980, yT + 50, t.etiquette, 330, { size: 34, fill: SOFT, weight: 600, on: TAG });
  uniq(NU, (k) => REP[t.l][k].join('|')).forEach((r) => { const [a, b] = r.split('|'); s += on(NU.filter((k) => REP[t.l][k].join('|') === r), an(P, 'turn', say(c, 70, yT + 114, a, 690, { size: 36 }) + say(c, 70, yT + 170, b, 690, { size: 36 })), ' data-rep="1"'); });
  uniq(NU, (k) => numeroOf(k).vrai).forEach((v) => { s += on(NU.filter((k) => numeroOf(k).vrai === v), an(P, 'pop', num(c, 980, yT + 134, `${v.slice(0, 8)} ${v[8]}`, { size: 50, on: TAG })), ` data-vrai="${v}"`); });
  return s + legend(c, yL, [[`<g transform="scale(.62)">${L.trou(0, 0)}${L.pied(0, 0)}</g>`, 26, t.tient], [`<g transform="scale(.62)">${L.trou(-22, 0)}<g transform="rotate(38 26 8)">${L.pied(26, 8)}</g></g>`, 44, t.non]], t.foot) + close(css, P);
}
const numeroL = (c, P) => { const g = ctx(false); const PIED = (x, y) => `M${r1(x - 22)} ${r1(y + 26)}C${r1(x - 34)} ${r1(y + 6)} ${r1(x - 16)} ${r1(y - 10)} ${r1(x)} ${r1(y - 10)}C${r1(x + 16)} ${r1(y - 10)} ${r1(x + 34)} ${r1(y + 6)} ${r1(x + 22)} ${r1(y + 26)}C${r1(x + 12)} ${r1(y + 40)} ${r1(x - 12)} ${r1(y + 40)} ${r1(x - 22)} ${r1(y + 26)}Z`; const doigts = [[-26, -16], [-9, -30], [9, -30], [26, -16]];
  return {
    digit: (x, y, d, odd, last) => board(g, x - 40, y - 34, 80, 78, odd ? TAG : LABEL) + (odd ? box(x - 47, y - 41, 94, 92, 'none', 6, ` stroke="${RUST}" stroke-width="4" stroke-dasharray="9 7"`) : '') + num(g, x, y + 26, d, { size: 62, fill: odd ? RUST : INK, on: odd ? TAG : LABEL }) + (last ? '' : `<g transform="translate(${r1(x)} ${r1(y + 92)}) rotate(-90)">${use(`${P}F`)}</g>`),
    blank: (x, y) => box(x - 40, y - 34, 80, 78, 'none', 4, ` stroke="${MARK}" stroke-width="3" stroke-dasharray="7 7"`),
    trou: (x, y) => [PIED(x, y)].map((d) => shape(d, SHADE, ` stroke="${INK}" stroke-width="2.8" stroke-dasharray="7 5"`)).join('') + doigts.map(([a, b]) => oval(x + a, y + b, 9, 12, SHADE, ` stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 4"`)).join(''),
    pied: (x, y) => shape(PIED(x, y + 1), MARK) + doigts.map(([a, b]) => oval(x + a, y + b, 7, 10, MARK)).join(''),
  }; };

// ── 5. six tracks under fresh snow ────────────────────────────────────────
export function ordre(t, rtl, k0 = OR_DEF) {
  const c = ctx(rtl); const P = 'tn5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const RH = 196; const y0 = 262; const yR = y0 + 80; const yX = yR + 6 * RH + 4; const yL = yX + 212; const H = yL + 230 + 34; const xS = 128; const wS = 556; const xP = 704; const wP = 236; const xV = 960; const wV = 200;
  let s = sheet(P, H, t) + title(c, P, t); const COL = [[40, 76], [xS, wS], [xP, wP], [xV, wV]];
  COL.slice(1).forEach(([x, w], i) => { s += board(c, x, y0, w, 62) + mid(c, x + w / 2, y0 + 43, t.cols[i + 1], w - 8, { size: 34, fill: SOFT, weight: 600 }); }); s += board(c, 40, y0, 76, 62) + mid(c, 78, y0 + 43, rtl ? t.cols[0] : { fr: 'N°', en: 'No.' }[t.l], 74, { size: 34, fill: SOFT, weight: 600 });
  SIX.forEach((p, i) => { const y = yR + i * RH; s += snow(c, xS, y, wS, 172, 17 + i * 9) + tag(c, 40, y + 46, 76, 76) + num(c, 82, y + 102, p.id, { size: 50, fill: BLUE });
    const R = OR.map((k) => suivre(k, p)); const sig = (r) => r.ordre.map((q) => q.join('/')).join('|');
    uniq(R, sig).forEach((z) => { const ks = OR.filter((_, j) => sig(R[j]) === z); const L = R[OR.indexOf(ks[0])].ordre; const w = 176; const gap = (wS - 3 * w) / 4;
      s += on(ks, L.map((q, j) => { const x = xS + gap + j * (w + gap); const late = q[1] - q[0] > 1; const cx = x + w / 2; return an(P, 'step', at(c, cx, y + 138, use(`${P}F`), 1.5, 1) + (late ? at(c, cx, y + 138, shape('M-46 20Q-44 2-28 1Q-16-9-4 2Q6 4 4 12Q-10 24-46 20Z', '#FFFFFF', ` stroke="${MARK}" stroke-width="2"`) + [[-52, -10], [46, -16], [54, 8], [-30, -18]].map(([a, b]) => oval(a, b, 4, 4, '#FFFFFF', ` stroke="${MARK}" stroke-width="1.6"`)).join(''), 1, 1) : '') + tag(c, x, y + 10, w, 96, late ? TAG : LABEL) + mid(c, cx, y + 48, t.etat[q[2]], w - 8, { size: rtl ? 33 : t.l === 'en' ? 33 : 35, on: late ? TAG : LABEL }) + mid(c, cx, y + 92, t.h(q[0]), w - 6, { size: 34, fill: SOFT, weight: 600, on: late ? TAG : LABEL }), j * 0.12); }).join(''), ` data-suite="${p.id}:${L.map((q) => q[2]).join('-')}"`); });
    // the state shown by the page: a straight tag, or a tilted one when it is wrong; a lantern when a person checks
    uniq(R, (r) => `${r.etat}:${+r.juste}:${+r.cas}:${r.faux}`).forEach((z) => { const ks = OR.filter((_, j) => { const r = R[j]; return `${r.etat}:${+r.juste}:${+r.cas}:${r.faux}` === z; }); const r = R[OR.indexOf(ks[0])]; const cx = xP + wP / 2; const body = tag(c, xP + 8, y + 30, wP - 16, 70, r.juste ? LABEL : TAG, r.juste ? '' : ' stroke-dasharray="11 7"') + mid(c, cx + 6, y + 78, t.etat[r.etat], wP - 34, { size: 38, fill: r.juste ? (r.cas ? BLUE : GREEN) : RUST, on: r.juste ? LABEL : TAG });
      s += on(ks, an(P, 'pop', (r.juste ? body : `<g transform="rotate(${rtl ? -7 : 7} ${r1(c.X(cx))} ${y + 65})">${body}</g>`) + (r.cas ? at(c, cx, y + 110, lantern(P, 1), 1.1) : '') + (r.faux ? at(c, cx, y + 142, envelope(), 0.95) : '')), ` data-etat="${p.id}:${r.etat}:${+r.juste}:${+r.cas}:${r.faux}"`); });
    s += tag(c, xV, y + 30, wV, 70) + mid(c, xV + wV / 2 + 6, y + 78, t.etat[R[0].vrai], wV - 22, { size: 38 }); });
  s += tiles(c, P, on, yX, t.box, OR, [(k) => ordreOf(k).etats, (k) => ordreOf(k).messages, (k) => ordreOf(k).cas], [RUST, RUST, BLUE]);
  const late = shape('M-34 18Q-32 2-20 1Q-10-7 0 3Q6 5 4 12Q-10 20-34 18Z', '#FFFFFF', ` stroke="${MARK}" stroke-width="2"`);
  return s + legend(c, yL, [[use(`${P}F`, 0, 0, ' transform="scale(1.2)"'), 26, t.key[0]], [use(`${P}F`, 0, 0, ' transform="scale(1.2)"') + late, 30, t.key[1]], [envelope(), 32, t.key[2]], [`<g transform="translate(0 -26)">${lantern(P, 1)}</g>`, 24, t.key[3]]], t.foot, 2) + close(css, P);
}


// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value: String(value), label: q.options[value] })), default: def, readout: q.say }; };
export const pageControls = choice('page', PAGES, PAGES_DEF);
export const silenceControls = (locale) => { const q = of(locale, 'silence'); return { type: 'range', label: q.label, min: SI.min, max: SI.max, step: SI.step, default: SI.def, format: q.format, readout: q.say }; };
export const visitesControls = choice('visites', VI, VI_DEF);
export const numeroControls = choice('numero', NU, NU_DEF);
export const ordreControls = choice('ordre', OR, OR_DEF);
