// Bespoke animated figures for the 2027 post "Application de traduction" (a sentence crosses from one language to another).
// One world: a cable car over a gorge, in flat gouache. Two ochre cliffs, morning mist between them, a station on each side. One cabin is
// one sentence (written under each figure); the shapes at its windows are pieces of meaning.
//  coverArt():     the cover; the gorge stands beside the title, never behind it.
//  protections():  reader-driven toggles (data-t-...: six safeguards): twelve cables, a checking platform on a pylon in the middle.
//  chemin():       reader-driven choice (data-choice, route): five cabins leave, five arrive; the English route changes at an islet in the mist.
//  seuil():        reader-driven range (data-v, level of demand): twenty-four cabins on ten cables, one cable for each score.
//  voix():         reader-driven choice (data-choice, moment to start): two cables running down, one line for each beat.
//  memoire():      reader-driven choice (data-choice, rule): four notices, twelve cabins each.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state relies
// on colour alone: filled window, dashed empty window, star in place of a shape, stop on the platform, paper label, pale band, turning arrow.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG)
// every group keeps its written opacity. In Arabic the way goes from right to left; no letter is mirrored.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PROT, PROT_DEF, PH, etat, protections as protOf, CH, CH_DEF, COURTES, perdu, chemin as cheminOf, NOTES, SE, seuil as seuilOf,
  VO, VO_DEF, DIT, AR4, TEMPS, voix as voixOf, NOTICES, ME, ME_DEF, sort, memoire as memoireOf,
} from './telepherique-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#1B2A32'; const SOFT = '#3B4B52'; const BRICK = '#8C2D1F'; const PINE = '#1F4638'; const DEEP = '#234A66';
const CREAM = '#F9F0DA'; const PAPER = '#FFFBF0'; const EDGE = '#5B6A66'; const RED = '#B24A35'; const RED2 = '#963A28'; const MIST = '#EDF2F1';
const SKY = '#C9D6DA'; const FAR = '#AFC1C6'; const ROCK = '#CB9650'; const ROCK2 = '#B07A3A'; const ROCK3 = '#DDB273'; const GLASS = '#F4EBCF'; const TREE = '#2C5344';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CREAM, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// Latin letters and bare numbers keep their left-to-right order in Arabic; an Arabic sentence keeps its own order in French and English
const num = (c, x, y, str, o = {}) => { const { on = CREAM, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const arab = (c, x, y, str, o = {}) => num(c, x, y, str, o).replace('direction="ltr"', 'direction="rtl"');
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const put = (c, id, x, y, k = 1) => `<use href="#${id}" transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 ? '' : ` scale(${Math.round(k * 100) / 100})`}"/>`;
const at = (c, x, y, k, inner) => `<g transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const poly = (c, L) => `M${L.map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join('L')}Z`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-go,svg .${P}-pop,svg .${P}-tag,svg .${P}-mist{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-go,.${P}-pop,.${P}-tag{transform-box:fill-box;transform-origin:50% 0}.${P}-mist{animation:${P}-mist 9s ease-in-out infinite alternate}`;
const KEYS = (P, dir = 1) => `@keyframes ${P}-go{0%{transform:translateX(${-300 * dir}px)}80%{transform:translateX(${6 * dir}px)}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.9)}100%{opacity:1;transform:none}}@keyframes ${P}-tag{0%{transform:rotate(${14 * dir}deg)}50%{transform:rotate(${-7 * dir}deg)}100%{transform:none}}@keyframes ${P}-mist{0%{transform:translateX(-14px)}100%{transform:translateX(14px)}}`;
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { go: '.8s', pop: '.35s', tag: '.7s' };
// when a group appears, what it holds moves once: the cabin crosses, a piece shows, the paper label swings
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const uniq = (L, f) => [...new Set(L.map(f))];

// ── passengers: shapes 28 wide, centred on 0 0 ────────────────────────────
const SH = {
  dit: box(-14, -6, 28, 12, DEEP, 3),
  non: shape('M0-16L15 0L0 16L-15 0Z', INK) + shape('M0-7L6.500 0L0 7L-6.500 0Z'.replace(/00/g, ''), GLASS),
  combien: disc(0, 0, 13.5, PINE),
  genre: shape('M0-15L15 12H-15Z', BRICK),
  objet: box(-12.5, -12.5, 25, 25, '#8A5A1C', 2),
  faux: shape('M0-18L4.600-5.200L18 0L4.600 5.200L0 18L-4.600 5.200L-18 0L-4.600-5.200Z'.replace(/(\.\d)00/g, '$1'), INK) + disc(0, 0, 3.4, GLASS),
};
const WIN = 40; const STEP = 48;
export const wide = (n) => 22 + n * STEP; // width of a cabin with n windows
// a cabin hangs from 0 0 (the wheel on the cable); its floor is 104 lower
const cabin = (P, L, o = {}) => { const w = wide(L.length); const x = -w / 2; const top = 30;
  let s = line(`M0 2V20M-13 0H13`, INK, 5) + disc(-13, 0, 5, INK) + disc(13, 0, 5, INK)
    + shape(`M${r1(x - 5)} ${top}Q${r1(x)} 18 ${r1(x + 16)} 18H${r1(-x - 16)}Q${r1(-x)} 18 ${r1(-x + 5)} ${top}Z`, o.pale ? PINE : CREAM, ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"`)
    + box(x, top, w, 68, RED, 7, ` stroke="${INK}" stroke-width="3"`) + shape(`M${r1(-x - 9)} ${top + 3}H${r1(-x - 5)}Q${r1(-x - 2)} ${top + 3} ${r1(-x - 2)} ${top + 7}V${top + 61}Q${r1(-x - 2)} ${top + 65} ${r1(-x - 6)} ${top + 65}H${r1(x + 12)}V${top + 58}H${r1(-x - 9)}Z`, RED2)
    + (o.pale ? box(x + 1.5, top + 50, w - 3, 14, CREAM, 0, ` stroke="${INK}" stroke-width="2"`) : '') + line(`M${r1(x + 12)} 104H${r1(-x - 12)}`, INK, 5);
  s += L.map((q, i) => { const cx = x + 11 + STEP / 2 + i * STEP; const cy = top + (o.pale ? 28 : 33); const h = o.pale ? 38 : WIN + 2; return q === 'vide' ? box(cx - WIN / 2, cy - h / 2, WIN, h, '#D98F79', 6) + box(cx - WIN / 2, cy - h / 2, WIN, h, 'none', 6, ` stroke="${PAPER}" stroke-width="3.5" stroke-dasharray="7 6"`) : box(cx - WIN / 2, cy - h / 2, WIN, h, GLASS, 6, ` stroke="${INK}" stroke-width="2.5"`) + `<use href="#${P}${q}" transform="translate(${r1(cx)} ${cy})${o.pale ? ' scale(.9)' : ''}"/>`; }).join('');
  if (o.tag && o.side) s += an(P, 'tag', line(`M${r1(-x + 4)} 32Q${r1(-x + 20)} 34 ${r1(-x + 26)} 50`, INK, 2.4) + shape(`M${r1(-x + 7)} 50L${r1(-x + 45)} 46L${r1(-x + 49)} 80L${r1(-x + 11)} 84Z`, PAPER, ` stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`) + disc(-x + 26, 54, 2.4, INK) + (o.tag === 'trait' ? line(`M${r1(-x + 17)} 67L${r1(-x + 40)} 64.6M${r1(-x + 18)} 75L${r1(-x + 34)} 73.4`, BRICK, 3.4) : ''));
  else if (o.tag) s += an(P, 'tag', line(`M${r1(-x - 8)} 98Q${r1(-x + 2)} 104 ${r1(-x)} 110`, INK, 2.4) + shape(`M${r1(-x - 26)} 110L${r1(-x + 14)} 106L${r1(-x + 18)} 134L${r1(-x - 22)} 138Z`, PAPER, ` stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`) + disc(-x - 1, 114, 2.4, INK) + (o.tag === 'trait' ? line(`M${r1(-x - 15)} 126.500L${r1(-x + 9)} 124M${r1(-x - 14)} 132L${r1(-x + 2)} 130.400`.replace(/(\.\d)00/g, '$1'), BRICK, 3) : ''));
  return s; };
const seq = (c, L) => (c.rtl ? [...L].reverse() : L); // the first window is the first one met in the reading direction
const mount = (c, P, x, y, k, L, o) => at(c, x, y, k, cabin(P, seq(c, L), o));
const defs = (P) => `<defs>${Object.entries(SH).map(([k, v]) => `<g id="${P}${k}">${v}</g>`).join('')}<linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKY}"/><stop offset=".55" stop-color="#DFE7E6"/><stop offset="1" stop-color="#EDE9DC"/></linearGradient><g id="${P}T">${shape('M0-62L15-34H8L22-10H12L28 16H-28L-12-10H-22L-8-34H-15Z', TREE)}${box(-4, 14, 8, 14, '#5B3B1E')}</g><g id="${P}V">${box(-17, -10, 34, 24, '#8A5A1C', 4, ` stroke="${INK}" stroke-width="2.5"`)}${line('M-7-10V-16H7V-10M-17 0H17', INK, 2.5)}</g></defs>`;

// ── the place ─────────────────────────────────────────────────────────────
const hills = (c, H, y) => shape(poly(c, [[0, y + 60], [160, y - 20], [330, y + 50], [520, y - 60], [700, y + 40], [880, y - 40], [1060, y + 30], [1200, y - 10], [1200, H], [0, H]]), FAR) + shape(poly(c, [[0, y + 200], [240, y + 110], [460, y + 190], [660, y + 100], [900, y + 200], [1200, y + 120], [1200, H], [0, H]]), '#BCCBCD');
// one cliff: a jagged wall from y to H, lit steps and dark cracks; side 0 = where the sentence leaves, 1 = where it arrives
const cliff = (c, side, w, y, H, seed = 0) => { const q = (x) => (side ? 1200 - x : x); const n = Math.max(3, Math.round((H - y) / 150)); const E = span(0, n).map((i) => [w - (i % 2 ? 34 : 0) - ((i * 37 + seed * 13) % 26), y + ((H - y) * i) / n]); let s = shape(poly(c, [[q(0), y], ...E.map(([a, b]) => [q(a), b]), [q(0), H]]), ROCK);
  E.slice(0, -1).forEach(([a, b], i) => { const [a2, b2] = E[i + 1]; s += shape(poly(c, [[q(a), b], [q(a2), b2], [q(a2 - 30), b2 - 14], [q(a - 44), b + 26]]), i % 2 ? ROCK3 : ROCK2); });
  return s + shape(poly(c, [[q(0), y], [q(w - 6), y], [q(w - 30), y + 16], [q(0), y + 20]]), ROCK3); };
const mist = (P, y, k = 1) => `<g class="${P}-mist" opacity=".8"><ellipse cx="560" cy="${r1(y)}" rx="${r1(430 * k)}" ry="34" fill="${MIST}"/><ellipse cx="760" cy="${r1(y + 34)}" rx="${r1(360 * k)}" ry="26" fill="${MIST}"/><ellipse cx="420" cy="${r1(y + 52)}" rx="${r1(300 * k)}" ry="22" fill="${MIST}"/></g>`;
const board = (c, x, y, w, h, fill = CREAM) => { const X = c.RX(x, w); return box(X + 4, y + 7, w, h, INK, 8, ' opacity=".2"') + box(X, y, w, h, fill, 8, ` stroke="${PINE}" stroke-width="4"`) + box(X + 7, y + 7, w - 14, h - 14, 'none', 4, ` stroke="${PINE}" stroke-width="1.6"`); };
const plate = (c, x, y, w, h, fill = PAPER, extra = ` stroke="${EDGE}" stroke-width="2.5"`) => slab(c, x + (c.rtl ? -3 : 3), y + 4, w, h, INK, 6, ' opacity=".18"') + slab(c, x, y, w, h, fill, 6, extra);
// a station: a brick roof above a cream wall that carries its name
const gare = (c, x, y, w, name, o = {}) => { const X = c.RX(x, w); return shape(`M${r1(X - 14)} ${r1(y + 24)}L${r1(X + 26)} ${r1(y - 8)}H${r1(X + w - 26)}L${r1(X + w + 14)} ${r1(y + 24)}Z`, RED, ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"`) + line(`M${r1(X + 22)} ${r1(y + 10)}H${r1(X + w - 22)}`, RED2, 4) + box(X, y + 24, w, 58, CREAM, 0, ` stroke="${INK}" stroke-width="3"`) + (/[\u0600-\u06ff]/.test(name) ? arab : num)(c, x + w / 2, y + 66, name, { size: o.size || 36, weight: 700 }); };
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + box(0, 0, 1200, H, SKY) + box(0, 0, 1200, H, `url(#${P}s)`);
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 28, 1120, 206) + (c.rtl ? mid(c, 600, 100, t.title, 1040, { size: size || 58, weight: 800 }) : mid(c, 600, 102, t.title, 1060, { size: size || 66, weight: 400, font: 'serif' })) + mid(c, 600, 156, a, 1070, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 206, b, 700, { size: 34, fill: BRICK }); };
const close = (css, P, c) => `<style>${[...new Set(css)].join('')}${KEYS(P, c.rtl ? -1 : 1)}${calm(P)}</style></svg>`;
const tile = (c, x, y, w, h, label) => board(c, x, y, w, h) + mid(c, x + w / 2, y + 56, label, w - 40, { size: 34, fill: SOFT, weight: 600 });
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); let s = board(c, 40, y, 1120, 66 + rows * 78); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 12 + room(w) * 34 * (c.rtl ? 0.46 : 0.5)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(60, (1060 - all) / Math.max(1, L.length - 1)); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += `<g transform="translate(${r1(c.X(x + h))} ${y + 50 + q * 78})">${d}</g>` + say(c, x + 2 * h + 12, y + 62 + q * 78, w, 480, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + 44 + rows * 78, foot, 1070, { size: 34, fill: SOFT, weight: 600 }); };
const mini = (P, L, o, k = 0.56) => `<g transform="translate(0 ${r1(-58 * k)}) scale(${k})">${cabin(P, L, o).replace(new RegExp(` class="${P}-tag"`, 'g'), '')}</g>`;
const tiles3 = (c, P, on, y, labels, keys, gets, cols) => gets.map((g, i) => { const x = 40 + i * 380; return tile(c, x, y, 360, 190, labels[i]) + uniq(keys, g).map((n) => on(keys.filter((k) => g(k) === n), an(P, 'pop', num(c, x + 180, y + 148, n, { size: 82, fill: cols[i] })), ` data-b${i}="${n}"`)).join(''); }).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tp0'; const H = 670; const cab = (x, y, k, L, o) => mount(c, P, x, y, k, L, o);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, SKY) + box(0, 0, 1200, H, `url(#${P}s)`) + hills(c, H, 300);
  s += shape(poly(c, [[640, 330], [776, 330], [768, 400], [790, 470], [764, 560], [782, 670], [640, 670]]), ROCK) + shape(poly(c, [[776, 330], [768, 400], [790, 470], [764, 560], [782, 670], [752, 670], [738, 560], [758, 476], [742, 404], [748, 344]]), ROCK2)
    + shape(poly(c, [[1200, 250], [1064, 250], [1074, 330], [1048, 420], [1076, 520], [1058, 670], [1200, 670]]), ROCK) + shape(poly(c, [[1064, 250], [1074, 330], [1048, 420], [1076, 520], [1058, 670], [1092, 670], [1104, 520], [1080, 424], [1102, 332], [1092, 264]]), ROCK2);
  s += put(c, `${P}T`, 672, 318, 0.9) + put(c, `${P}T`, 1176, 232, 1) + put(c, `${P}T`, 1146, 240, 0.7);
  s += mist(P, 560, 0.8).replace('<g ', `<g transform="translate(${rtl ? -330 : 330} 0)" `).replace(`class="${P}-mist"`, '');
  s += line(`M${c.X(742)} 262Q${c.X(925)} 322 ${c.X(1086)} 172`, INK, 5) + line(`M${c.X(742)} 262Q${c.X(910)} 420 ${c.X(1086)} 172`, INK, 3, ' opacity=".55"');
  s += gare(c, 654, 236, 150, t.gares[0], { size: 32 }) + gare(c, 1034, 130, 150, t.gares[1], { size: 32 });
  s += `<g class="${P}-sw">${cab(934, 283, 1.32, ['combien', 'vide', 'genre'])}</g>` + cab(1010, 477, 0.62, ['objet', 'dit']) + cab(842, 490, 0.52, ['dit', 'faux']) + line(`M${c.X(784)} 500Q${c.X(910)} 505 ${c.X(1066)} 462`, INK, 3);
  s += board(c, 34, 34, 584, 602) + say(c, 76, 100, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 146 : 112;
  t.title.forEach((l, i) => { s += say(c, 72, (rtl ? 224 : 226) + i * step, l, 536, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 76, 488, t.subtitle[0], 530, { size: 42 }) + say(c, 76, 544, t.subtitle[1], 530, { size: 42, fill: BRICK }) + say(c, 76, 600, 'symloop.com', 300, { size: 26, fill: SOFT });
  return s + `<style>.${P}-sw{transform-box:fill-box;transform-origin:50% 0;animation:${P}-sw 5s ease-in-out infinite alternate}@keyframes ${P}-sw{0%{transform:rotate(-1.500deg)}100%{transform:rotate(1.500deg)}}@media (prefers-reduced-motion: reduce){svg .${P}-sw{animation:none !important}}</style></svg>`.replace(/\.500/g, '.5');
}

// ── 1. twelve cables, six safeguards ──────────────────────────────────────
export function protections(t, rtl, s0 = PROT_DEF) {
  const c = ctx(rtl); const P = 'tp1'; const css = [base(P)]; const Q = states(PROT); const on = toggler(P, css, s0, PROT); const LH = 92; const K = 0.72;
  const yP = 262; const yG = yP + 2 * 86 + 34; const y0 = yG + 112; const yB = y0 + 12 * LH + 24; const yL = yB + 224; const H = yL + 144 + 34; const pos = { depart: 420, attente: 668, arrivee: 1010 };
  let s = sheet(P, H, t) + hills(c, H, yG + 160) + mist(P, y0 + 3 * LH) + mist(P, y0 + 8.5 * LH, 1.1) + cliff(c, 0, 372, yG + 70, H) + cliff(c, 1, 300, yG + 70, H, 3) + title(c, P, t);
  PROT.forEach((k, i) => { const x = 40 + (i % 3) * 380; const y = yP + Math.floor(i / 3) * 86; const lever = (a) => line(`M${r1(c.X(x + 40))} ${y + 52}L${r1(c.X(x + (a ? 58 : 22)))} ${y + 18}`, a ? PINE : SOFT, 7) + disc(c.X(x + (a ? 58 : 22)), y + 18, 9, a ? RED : PAPER, ` stroke="${INK}" stroke-width="3"`); s += plate(c, x, y, 360, 72) + box(c.RX(x + 18, 44), y + 48, 44, 12, INK, 4) + on(Q.filter((q) => q[k]), an(P, 'pop', lever(1)), ` data-on="${k}"`) + on(Q.filter((q) => !q[k]), an(P, 'pop', lever(0)), ` data-off="${k}"`) + say(c, x + 80, y + 48, t.prot[k], 274, { on: PAPER, size: 34 }); });
  // the pylon and its twelve small platforms
  s += [646, 690].map((x) => line(`M${c.X(x)} ${yG + 84}V${y0 + 12 * LH}`, TREE, 7)).join('') + PH.map((_, i) => { const y = y0 + i * LH; return line(`M${c.X(646)} ${y + 20}L${c.X(690)} ${y + 76}`, TREE, 3.5) + slab(c, 588, y + 80, 160, 7, TREE, 2) + slab(c, 926, y + 80, 210, 7, INK, 2); }).join('');
  s += gare(c, 60, yG, 270, t.zones[0]) + gare(c, 548, yG, 240, t.zones[1]) + gare(c, 890, yG, 270, t.zones[2]);
  PH.forEach((p, i) => { const y = y0 + i * LH; const L = ['combien', 'objet', 'genre']; const bad = [...L]; bad[i % 3] = p.def === 'negations' ? 'vide' : 'faux'; const raw = p.def ? bad : L;
    s += line(`M${c.X(334)} ${y}Q${c.X(740)} ${y + 12} ${c.X(1150)} ${y}`, INK, 3) + plate(c, 48, y + 4, 286, 62) + (p.id === 'vis' && !rtl ? num(c, 191, y + 47, t.ph[p.id], { on: PAPER, size: 36 }) : mid(c, 191, y + 47, t.ph[p.id], 280, { on: PAPER, size: 36 }));
    ['juste', 'fausse', 'attente', 'lue'].forEach((e) => { const W = Q.filter((q) => etat(p, q) === e); const x = e === 'attente' ? pos.attente : pos.arrivee; s += on(W, an(P, 'go', mount(c, P, x, y + 6, K, e === 'fausse' || e === 'attente' ? raw : L, { tag: e === 'lue' ? (p.def ? 'trait' : 'blanc') : '', side: 1 })), ` data-cab="${p.id}:${e}"`); }); });
  s += tiles3(c, P, on, yB, t.box, Q, [(q) => protOf(q).justes, (q) => protOf(q).attente, (q) => protOf(q).fausses], [PINE, DEEP, BRICK]);
  return s + legend(c, yL, [[mini(P, ['combien', 'objet']), 34, t.key[0]], [mini(P, ['combien', 'faux']) + `<g transform="translate(76 0)">${mini(P, ['vide', 'genre'])}</g>`, 34, t.key[1]], [`<g transform="translate(-13 0)">${mini(P, ['combien', 'objet'], { tag: 'blanc', side: 1 })}</g>`, 48, t.key[2]]].map((x, i) => (i === 1 ? [`<g transform="translate(-38 0)">${x[0]}</g>`, 74, x[2]] : x)), t.foot) + close(css, P, c);
}

// ── 2. five sentences, three routes ───────────────────────────────────────
export function chemin(t, rtl, k0 = CH_DEF) {
  const c = ctx(rtl); const P = 'tp2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const LH = 236; const K = 0.98; const yG = 262; const y0 = yG + 104; const yB = y0 + 5 * LH + 10; const yL = yB + 224; const H = yL + 222 + 34;
  let s = sheet(P, H, t) + hills(c, H, yG + 130) + [0.8, 2, 3.4, 4.5].map((q) => mist(P, y0 + q * LH)).join('') + cliff(c, 0, 330, yG + 70, H) + cliff(c, 1, 330, yG + 70, H, 4) + title(c, P, t) + gare(c, 60, yG, 330, 'Français') + gare(c, 810, yG, 330, 'العربية');
  COURTES.forEach((q, i) => { const y = y0 + i * LH + 6; const yc = y + 92; const plateW = 500;
    s += plate(c, 48, y, plateW, 62) + num(c, 48 + plateW / 2, y + 44, q.fr + (q.id === 'vide' ? ` (${rtl ? 'le camion' : t.de})` : ''), { on: PAPER, size: q.id === 'vide' ? 34 : 38 });
    // direct: one long cable; through English: two cables and an islet in the mist
    s += on('direct', line(`M${c.X(60)} ${yc}Q${c.X(600)} ${yc + 40} ${c.X(1140)} ${yc}`, INK, 4), ` data-cable="${q.id}:direct"`);
    s += on(['anglais', 'contexte'], line(`M${c.X(60)} ${yc}Q${c.X(240)} ${yc + 14} ${c.X(420)} ${yc + 22}M${c.X(780)} ${yc + 22}Q${c.X(960)} ${yc + 14} ${c.X(1140)} ${yc}`, INK, 4) + shape(poly(c, [[400, yc + 74], [800, yc + 74], [764, yc + 104], [736, yc + 112], [712, yc + 142], [640, yc + 134], [590, yc + 146], [520, yc + 132], [470, yc + 138], [446, yc + 104]]), ROCK) + shape(poly(c, [[800, yc + 74], [764, yc + 104], [736, yc + 112], [712, yc + 142], [690, yc + 120], [700, yc + 96]]), ROCK2) + `<ellipse cx="600" cy="${yc + 142}" rx="236" ry="13" fill="${MIST}"/>` + plate(c, 372, yc + 14, 456, 62) + num(c, 600, yc + 57, q.en, { on: PAPER, size: 36 }), ` data-cable="${q.id}:relais"`);
    s += mount(c, P, 196, yc + 5, K, q.P) + '';
    s += on('contexte', an(P, 'pop', put(c, `${P}V`, 330, yc + 92, 1.15) + line(`M${c.X(314)} ${yc + 113}H${c.X(346)}`, INK, 3)), ` data-bagage="${q.id}"`);
    CH.forEach((k) => { const lost = perdu(k, q); const L = q.P.map((p) => (lost.includes(p) ? 'vide' : p)); s += on(k, an(P, 'go', mount(c, P, 1004, yc + 5, K, L)), ` data-arrive="${q.id}:${q.P.length - lost.length}"`); });
    [['ok', CH.filter((k) => !perdu(k, q).length)], ['ko', CH.filter((k) => perdu(k, q).length)]].forEach(([e, W]) => { s += on(W, an(P, 'pop', plate(c, 652, y, plateW, 62, PAPER, e === 'ok' ? ` stroke="${PINE}" stroke-width="4"` : ` stroke="${BRICK}" stroke-width="4" stroke-dasharray="14 9"`) + arab(c, 652 + plateW / 2, y + 45, q[e], { on: PAPER, size: 40, fill: e === 'ok' ? PINE : BRICK })), ` data-phrase="${q.id}:${e}"`); }); });
  [(k) => cheminOf(k).gardees, (k) => cheminOf(k).justes].forEach((g, i) => { const x = 40 + i * 570; s += tile(c, x, yB, 550, 190, t.box[i]); uniq(CH, g).forEach((n) => { const m = i ? COURTES.length : cheminOf('direct').parties; s += on(CH.filter((k) => g(k) === n), an(P, 'pop', rtl ? num(c, x + 170, yB + 148, n, { size: 82, fill: BRICK }) + mid(c, x + 275, yB + 142, t.sur, 90, { size: 40, fill: SOFT }) + num(c, x + 380, yB + 148, m, { size: 82, fill: SOFT }) : num(c, x + 170, yB + 148, n, { size: 82, fill: BRICK }) + mid(c, x + 275, yB + 142, t.sur, 90, { size: 40, fill: SOFT }) + num(c, x + 380, yB + 148, m, { size: 82, fill: SOFT })), ` data-b${i}="${n}"`); }); });
  const w1 = (k) => box(-22, -22, 44, 44, GLASS, 6, ` stroke="${INK}" stroke-width="2.5"`) + `<use href="#${P}${k}"/>`; const none = box(-24, -24, 48, 48, RED, 6) + box(-19, -19, 38, 38, '#D98F79', 5, ` stroke="${PAPER}" stroke-width="3.5" stroke-dasharray="7 6"`);
  return s + legend(c, yL, [...Object.keys(t.key).map((k) => [w1(k), 24, t.key[k]]), [none, 24, t.vide]], t.foot, 2) + close(css, P, c);
}

// ── 3. ten cables, one for each score ─────────────────────────────────────
export function seuil(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'tp3'; const css = [base(P)]; const DS = span(SE.min, SE.max); const on = maker(P, css, 'data-v', v0); const LH = 112; const K = 0.8; const yG = 262; const y0 = yG + 116; const yB = y0 + 10 * LH + 20; const yL = yB + 224; const H = yL + 144 + 34;
  let s = sheet(P, H, t) + hills(c, H, yG + 150) + mist(P, y0 + 3 * LH) + mist(P, y0 + 7 * LH, 1.1) + cliff(c, 0, 600, yG + 70, H, 2) + cliff(c, 1, 96, yG + 70, H, 5) + title(c, P, t) + gare(c, 176, yG, 420, t.zones[0], { size: 34 }) + gare(c, 690, yG, 440, t.zones[1], { size: 34 }) + plate(c, 40, yG + 24, 116, 58) + mid(c, 98, yG + 65, t.note, 114, { on: PAPER, size: 34 });
  span(0, 9).forEach((n) => { const y = y0 + (9 - n) * LH; s += line(`M${c.X(150)} ${y}Q${c.X(660)} ${y + 10} ${c.X(1170)} ${y}`, INK, 3) + slab(c, 176, y + 89, 420, 8, TREE, 2) + plate(c, 52, y + 12, 92, 66) + num(c, 98, y + 62, n, { on: PAPER, size: 46 });
    const G = NOTES.filter((x) => x[0] === n); G.forEach(([, f], i) => { const lu = DS.filter((d) => n < d); const non = DS.filter((d) => n >= d); s += on(lu, an(P, 'pop', mount(c, P, 254 + i * 132, y + 4, K, ['combien'], { tag: f ? 'trait' : 'blanc', side: 1 })), ` data-lue="${n}-${i}:${f}"`) + on(non, an(P, 'go', mount(c, P, 770 + i * 140, y + 5, K, [f ? 'faux' : 'combien'])), ` data-partie="${n}-${i}:${f}"`); }); });
  s += tiles3(c, P, on, yB, t.box, DS, [(d) => seuilOf(d).lues, (d) => seuilOf(d).arretees, (d) => seuilOf(d).parties], [DEEP, PINE, BRICK]);
  return s + legend(c, yL, [[mini(P, ['combien']), 24, t.key[0]], [mini(P, ['faux']), 24, t.key[1]], [`<g transform="translate(-13 0)">${mini(P, ['combien'], { tag: 'blanc', side: 1 })}</g>`, 42, t.key[2]], [`<g transform="translate(-13 0)">${mini(P, ['combien'], { tag: 'trait', side: 1 })}</g>`, 42, t.key[3]]], t.foot) + close(css, P, c);
}

// ── 4. two cables, one line for each beat ─────────────────────────────────
export function voix(t, rtl, k0 = VO_DEF) {
  const c = ctx(rtl); const P = 'tp4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const LH = 64; const yG = 262; const y0 = yG + 104; const yB = y0 + TEMPS * LH + 24; const yL = yB + 224; const H = yL + 144 + 34;
  let s = sheet(P, H, t) + hills(c, H, yG + 150) + mist(P, y0 + 5 * LH) + mist(P, y0 + 13 * LH, 1.1) + cliff(c, 0, 90, yG + 70, H) + cliff(c, 1, 80, yG + 70, H, 4) + title(c, P, t) + gare(c, 120, yG, 400, t.cols[0]) + gare(c, 680, yG, 440, t.cols[1]);
  s += line(`M${c.X(104)} ${yG + 84}V${y0 + DIT.length * LH - 10}M${c.X(664)} ${yG + 84}V${y0 + TEMPS * LH - 10}`, INK, 5);
  const clamp = (x, y) => slab(c, x - 10, y + 18, 32, 18, INK, 4);
  span(0, TEMPS - 1).forEach((i) => { const y = y0 + i * LH; s += disc(c.X(594), y + 27, 25, CREAM, ` stroke="${PINE}" stroke-width="3"`) + num(c, 594, y + 39, i + 1, { size: 32, fill: SOFT, weight: 700 }); });
  DIT.forEach((w, i) => { const y = y0 + i * LH; const g = (t.gf || [])[i]; const X = 126; s += clamp(104, y) + plate(c, X, y, 408, 54); s += g ? num(c, X + 16, y + 39, w, { on: PAPER, size: 34, anchor: 'start' }) + say(c, X + 392, y + 39, g, 220, { on: PAPER, size: 32, fill: SOFT, weight: 500, anchor: 'end' }) : num(c, X + 204, y + 40, w, { on: PAPER, size: 36 }); });
  // what the voice was waiting for: a bracket along the first cable
  VO.forEach((k) => { const V = voixOf(k); const ends = { mot: span(1, 13), groupe: [5, 8, 11, 13], phrase: [13] }[k]; let a = 0; s += on(k, ends.map((e) => { const y1 = y0 + a * LH + 4; const y2 = y0 + e * LH - 14; a = e; return line(`M${c.X(92)} ${y1}H${c.X(74)}V${y2}H${c.X(92)}`, BRICK, 6); }).join(''), ` data-attend="${ends.length}"`);
    s += on(k, V.R.map((r, i) => { const y = y0 + i * LH; const X = 686; if (r.t === 'silence') return slab(c, X, y + 2, 460, 50, '#E3EAE8', 6, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="4 11" stroke-linecap="round"`) + span(-1, 1).map((q) => disc(c.X(X + 230 + q * 26), y + 27, 5, SOFT)).join('');
      const g = t.ga[r.x]; const rep = r.t === 'repris'; const x0 = rep ? X + 60 : X; let z = clamp(664, y) + plate(c, X, y, 460, 54, PAPER, rep ? ` stroke="${BRICK}" stroke-width="4.5"` : ` stroke="${PINE}" stroke-width="3"`); if (rep) { const q = (dx) => r1(c.X(X + 58 - dx)); z += line(`M${q(46)} ${y + 42}H${q(28)}Q${q(12)} ${y + 42} ${q(12)} ${y + 29}Q${q(12)} ${y + 16} ${q(28)} ${y + 16}H${q(42)}M${q(33)} ${y + 7}L${q(43)} ${y + 16}L${q(33)} ${y + 25}`, BRICK, 5); }
      z += g ? arab(c, x0 + 16, y + 40, AR4[r.x], { on: PAPER, size: 36, anchor: rtl ? 'start' : 'end' }) + num(c, X + 444, y + 39, g, { on: PAPER, size: 32, fill: SOFT, weight: 500, anchor: 'end' }) : arab(c, X + 230, y + 40, AR4[r.x], { on: PAPER, size: 36 }); return an(P, 'pop', z); }).join(''), ` data-temps="${V.silence}:${V.R.length - V.silence}:${V.reprises}"`); });
  s += tiles3(c, P, on, yB, t.box, VO, [(k) => voixOf(k).silence, (k) => voixOf(k).reprises, (k) => voixOf(k).apres], [DEEP, BRICK, INK]);
  const pl = (extra) => box(-34, -20, 68, 40, PAPER, 6, extra);
  return s + legend(c, yL, [[box(-34, -20, 68, 40, '#E3EAE8', 6, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="4 11" stroke-linecap="round"`) + [-14, 0, 14].map((q) => disc(q, 0, 4, SOFT)).join(''), 36, t.key[0]], [pl(` stroke="${PINE}" stroke-width="3"`), 36, t.key[1]], [pl(` stroke="${BRICK}" stroke-width="4.5"`) + `<g${rtl ? '' : ' transform="scale(-1 1)"'}>${line('M14 11H-6Q-18 11-18 1Q-18-9-6-9H12M4-16L13-9L4-2', BRICK, 4.5)}</g>`, 36, t.key[2]]], t.foot) + close(css, P, c);
}

// ── 5. four notices, twelve cabins each ───────────────────────────────────
export function memoire(t, rtl, k0 = ME_DEF) {
  const c = ctx(rtl); const P = 'tp5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const LH = 236; const y0 = 266; const yB = y0 + 4 * LH + 10; const yL = yB + 224; const H = yL + 144 + 34;
  let s = sheet(P, H, t) + hills(c, H, y0 + 100) + mist(P, y0 + 1.4 * LH) + mist(P, y0 + 3.2 * LH, 1.1) + cliff(c, 0, 80, y0 + 40, H) + cliff(c, 1, 70, y0 + 40, H, 4) + title(c, P, t);
  NOTICES.forEach((m, i) => { const y = y0 + i * LH; const yc = y + 82; s += plate(c, 48, y, 400, 58) + mid(c, 248, y + 42, t.rang[i], 390, { on: PAPER, size: 36 }) + line(`M${c.X(20)} ${yc}Q${c.X(600)} ${yc + 10} ${c.X(1180)} ${yc}`, INK, 4);
    m.split('').forEach((q, j) => { const x = 86 + j * 93.4; uniq(ME, (k) => sort(k, q)).forEach((e) => { s += on(ME.filter((k) => sort(k, q) === e), an(P, 'pop', mount(c, P, x, yc + 4, 1, [e === 'faux' ? 'faux' : 'objet'], { tag: e === 'traduite' ? 'blanc' : '', pale: e !== 'traduite' })), ` data-sort="${i}-${j}:${e}"`); }); }); });
  s += tiles3(c, P, on, yB, t.box, ME, [(k) => memoireOf(k).traduites, (k) => memoireOf(k).refaites, (k) => memoireOf(k).faux], [DEEP, INK, BRICK]);
  return s + legend(c, yL, [[mini(P, ['objet'], { tag: 'blanc' }, 0.52), 30, t.key[0]], [mini(P, ['objet'], { pale: 1 }), 24, t.key[1]], [mini(P, ['faux'], { pale: 1 }), 24, t.key[2]]], t.foot) + close(css, P, c);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const protectionsControls = (locale) => { const q = of(locale, 'protections'); return { type: 'toggles', label: q.label, options: PROT.map((value) => ({ value, label: q.options[value], on: !!PROT_DEF[value] })), readout: q.say }; };
export const cheminControls = choice('chemin', CH, CH_DEF);
export const seuilControls = (locale) => { const q = of(locale, 'seuil'); return { type: 'range', label: q.label, min: SE.min, max: SE.max, step: SE.step, default: SE.def, format: q.format, readout: q.say }; };
export const voixControls = choice('voix', VO, VO_DEF);
export const memoireControls = choice('memoire', ME, ME_DEF);
