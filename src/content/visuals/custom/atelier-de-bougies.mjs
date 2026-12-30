// Bespoke animated figures for the 2027 post "Logiciel de suivi du temps" (hours per client and per project).
// One world: a candle maker's workshop in the evening, in soft wax crayon on thick blue-grey paper. A candle is a day, an activity, a
// project or a timer; its bands of patterned wax are the clients; the wax that burns is the hours used.
//  coverArt():      the cover; the bench stands beside the title, never behind it.
//  moments():       reader-driven choice (data-choice, moment): the real day, its twelve activities, the candle of the timesheet, the dish of drips.
//  arrondi():       reader-driven choice (data-choice, step): twenty small candles cut to size, twice (to the nearest, always up).
//  signal():        reader-driven range (data-v, percentage): six project candles and a metal ring.
//  minuteur():      reader-driven choice (data-choice, rule): five candles left burning.
//  informations():  reader-driven toggles (data-t-...: six pieces of information): a rack of moulds and eight lamps.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state relies
// on colour alone: wick or no wick, standing or lying candle, hatching, dashed outline, drips, flame or smoke, filled or empty mould.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG)
// every group keeps its written opacity. In Arabic the order runs from right to left; no letter is mirrored.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, JOUR, MO, MO_DEF, noteA, GROS, moments as momentsOf, VINGT, PAS, PAS_DEF, arrondi as arrondiOf, signe, PROJETS, SI, depasse, alerte, signal as signalOf,
  MINUTEURS, RE, RE_DEF, ecartM, minuteur as minuteurOf, decimal, INFO, INFO_DEF, QUESTIONS, informations as infoOf,
} from './atelier-de-bougies-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#26292E'; const SOFT = '#434A52'; const MADDER = '#8A2B2B'; const SAGE = '#35543B'; const PLUM = '#5A2E57';
const IVORY = '#F5EDD8'; const LABEL = '#FBF6E8'; const WAX = '#E9C35C'; const WAX2 = '#CFA63F'; const PAPER = '#66798A'; const PAPER2 = '#56687A'; const PAPER3 = '#8396A5'; const NIGHT = '#435363'; const WOOD = '#3B3F47'; const GLOW = '#F7DC8C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = IVORY, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = IVORY, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const oval = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
const at = (c, x, y, inner, k = 1) => `<g transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const use = (id, x = 0, y = 0, extra = '') => `<use href="#${id}"${x || y ? ` transform="translate(${r1(x)} ${r1(y)})"` : ''}${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-go,svg .${P}-pop,svg .${P}-fl,svg .${P}-ring{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-go,.${P}-pop,.${P}-ring{transform-box:fill-box;transform-origin:50% 100%}`;
const FLAME = (P) => `.${P}-fl{transform-box:fill-box;transform-origin:50% 100%;animation:${P}-fl 1.7s ease-in-out infinite alternate}@keyframes ${P}-fl{0%{transform:scale(1)}40%{transform:scale(.94,1.05) skewX(2deg)}100%{transform:scale(1.04,.95) skewX(-2deg)}}`;
const KEYS = (P) => `@keyframes ${P}-go{0%{transform:translateY(-46px);opacity:.2}75%{transform:translateY(3px);opacity:1}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.94)}100%{opacity:1;transform:none}}@keyframes ${P}-ring{0%{transform:translateY(-70px)}80%{transform:translateY(5px)}100%{transform:none}}`;
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { go: '.6s', pop: '.35s', ring: '.6s' };
// when a group appears, what it holds moves once: a drip falls, a candle is set down, the ring slides to its place
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const uniq = (L, f) => [...new Set(L.map(f))];

// ── crayon and paper ──────────────────────────────────────────────────────
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const flecks = (seed, n, size, len, col, w) => { const q = rnd(seed); return `<path d="${span(1, n).map(() => { const x = q() * size; const y = q() * size; const l = len * (0.4 + q()); return `M${r1(x)} ${r1(y)}l${r1(l)} ${r1(-l * 0.55)}`; }).join('')}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`; };
const pat = (id, w, h, inner) => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${inner}</pattern>`;
const FLAMME = shape('M0 2C-14-6-14-22-6-32C-3-38 1-44 1-52C10-42 15-30 13-17C12-6 7 0 0 2Z', '#F2BC3D', ` stroke="${MADDER}" stroke-width="2" stroke-linejoin="round"`) + shape('M0-1C-7-6-7-16-2-23C0-27 1-30 2-33C7-26 8-16 7-10C6-4 4-1 0-1Z', '#FFF6D8');
const defs = (P) => `<defs>${pat(`${P}A`, 26, 22, box(0, 0, 26, 22, WAX) + flecks(11, 9, 26, 7, WAX2, 1.6))}${pat(`${P}B`, 22, 18, box(0, 0, 22, 18, IVORY) + box(0, 3, 22, 8, '#A83E3A') + flecks(5, 4, 22, 5, IVORY, 1.2))}${pat(`${P}C`, 20, 20, box(0, 0, 20, 20, IVORY) + oval(6, 6, 3.8, 3.8, '#4F7A55') + oval(16, 16, 3.8, 3.8, '#4F7A55'))}${pat(`${P}D`, 24, 16, box(0, 0, 24, 16, IVORY) + line('M0 12L12 3L24 12', '#75426F', 4.5))}${pat(`${P}X`, 14, 14, box(0, 0, 14, 14, '#2F343B') + line('M-3 3L3-3M0 14L14 0M11 17L17 11', '#8C97A1', 3))}${pat(`${P}G`, 230, 210, `<g opacity=".5">${flecks(71, 84, 230, 8, PAPER3, 1.3)}${flecks(1029, 84, 230, 8, PAPER2, 1.6)}</g>`)}<g id="${P}F">${FLAMME}</g><g id="${P}g">${shape('M0-17C8-6 11-1 11 5A11 11 0 0 1-11 5C-11-1-8-6 0-17Z', WAX, ` stroke="${INK}" stroke-width="2.4"`)}${line('M-5 6Q-5 10-1 11', LABEL, 2.4)}</g><radialGradient id="${P}H"><stop offset="0" stop-color="${GLOW}" stop-opacity=".62"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></radialGradient></defs>`;
const halo = (P, y, r) => oval(0, y, r, r, `url(#${P}H)`);
const flame = (P, y, k = 1, glow = 56) => (glow ? halo(P, y - 22 * k, glow) : '') + `<g transform="translate(0 ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"><g class="${P}-fl">${use(`${P}F`)}</g></g>`;
const smoke = (y) => line(`M0 ${r1(y)}q-9-12 0-24t0-24`, IVORY, 3.4, ' opacity=".85"');
const wick = (y, l = 12) => line(`M0 ${r1(y)}q3-6 0-${l}`, INK, 4);
// a candle stands on 0 0; bands from top to bottom: [height, pattern]
const candle = (P, w, bands, o = {}) => { const h = bands.reduce((a, b) => a + b[0], 0); const x = -w / 2; const t = Math.min(9, w * 0.1); let y = -h; let s = '';
  bands.forEach(([bh, p], i) => { s += box(x, y, w, bh + (i < bands.length - 1 ? 0.6 : 0), `url(#${P}${p})`); if (i) s += line(`M${r1(x)} ${r1(y)}q${r1(w / 4)} 3 ${r1(w / 2)} 0t${r1(w / 2)} 0`, INK, 1.8); y += bh; });
  if (!o.small) s += box(x + w * 0.1, -h + 5, Math.max(3, w * 0.07), Math.max(2, h - 10), LABEL, 2, ' opacity=".55"');
  s += line(`M${r1(x)} ${r1(-h)}q-2 ${r1(h / 3)} 0 ${r1(h / 2)}t0 ${r1(h / 2)}q${r1(w / 2)} ${r1(t * 0.9)} ${r1(w)} 0q2-${r1(h / 3)} 0-${r1(h / 2)}t0-${r1(h / 2)}`, INK, 3.2) + oval(0, -h, w / 2, t, bands[0][1] === 'X' ? '#5B646D' : GLOW, ` stroke="${INK}" stroke-width="3"`);
  if (o.wick !== 0) s += wick(-h, o.wick || 12); return s + (o.flame ? flame(P, -h - 9, o.flame, o.glow) : o.smoke ? smoke(-h - 14) : ''); };
const puddle = (w) => shape(`M${-w / 2} -2q${r1(w * 0.08)}-11 ${r1(w * 0.3)}-9q${r1(w * 0.2)}-5 ${r1(w * 0.38)} 1q${r1(w * 0.26)}-1 ${r1(w * 0.32)} 8Z`, WAX, ` stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`);
const shelf = (c, x, y, w) => slab(c, x, y, w, 14, WOOD, 3) + line(`M${r1(c.RX(x, w) + 8)} ${r1(y + 5)}h${r1(w - 16)}`, '#6A7079', 2);
const dish = (w, h) => shape(`M${-w / 2} 0Q${r1(-w * 0.44)} ${h} ${r1(-w * 0.3)} ${h}H${r1(w * 0.3)}Q${r1(w * 0.44)} ${h} ${w / 2} 0Z`, WOOD, ` stroke="${INK}" stroke-width="3"`) + line(`M${r1(-w * 0.4)} ${r1(h * 0.55)}Q${r1(-w * 0.36)} ${r1(h * 0.8)} ${r1(-w * 0.28)} ${r1(h * 0.82)}`, '#7C848D', 3);

// ── the place ─────────────────────────────────────────────────────────────
const board = (c, x, y, w, h, fill = IVORY) => { const X = c.RX(x, w); return box(X + 4, y + 7, w, h, INK, 5, ' opacity=".28"') + box(X, y, w, h, fill, 5, ` stroke="${INK}" stroke-width="3.5"`) + line(`M${r1(X + 12)} ${r1(y + 9)}q${r1(w / 2)} 3 ${r1(w - 24)} 0M${r1(X + 12)} ${r1(y + h - 9)}q${r1(w / 2)}-3 ${r1(w - 24)} 0`, WAX2, 3); };
const plate = (c, x, y, w, h, fill = LABEL, extra = ` stroke="${INK}" stroke-width="2.6"`) => slab(c, x + (c.rtl ? -3 : 3), y + 4, w, h, INK, 5, ' opacity=".25"') + slab(c, x, y, w, h, fill, 5, extra);
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}G)`);
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 28, 1120, 206) + (c.rtl ? mid(c, 600, 100, t.title, 1040, { size: size || 58, weight: 800 }) : mid(c, 600, 102, t.title, 1060, { size: size || 64, weight: 400, font: 'serif' })) + mid(c, 600, 156, a, 1070, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 206, b, 700, { size: 34, fill: MADDER }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${FLAME(P)}${KEYS(P)}${calm(P)}</style></svg>`;
const tile = (c, x, y, w, h, label) => board(c, x, y, w, h) + mid(c, x + w / 2, y + 58, label, w - 30, { size: 34, fill: SOFT, weight: 600 });
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); let s = board(c, 40, y, 1120, 70 + rows * 80); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 14 + room(w) * 34 * (c.rtl ? 0.46 : 0.5)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(70, (1050 - all) / Math.max(1, L.length - 1)); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += `<g transform="translate(${r1(c.X(x + h))} ${y + 52 + q * 80})">${d}</g>` + say(c, x + 2 * h + 14, y + 64 + q * 80, w, 480, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + 46 + rows * 80, foot, 1080, { size: 34, fill: SOFT, weight: 600 }); };
const tiles3 = (c, P, on, y, labels, keys, gets, cols, show = (n) => n) => gets.map((g, i) => { const x = 40 + i * 380; return tile(c, x, y, 360, 184, labels[i]) + uniq(keys, g).map((n) => on(keys.filter((k) => g(k) === n), an(P, 'pop', (/[\u0600-\u06ff]/.test(show(n, i)) ? mid(c, x + 180, y + 146, show(n, i), 340, { size: 72, weight: 800, fill: cols[i] }) : num(c, x + 180, y + 146, show(n, i), { size: 80, fill: cols[i] }))), ` data-b${i}="${n}"`)).join(''); }).join('');

// ── cover ─────────────────────────────────────────────────────────────────
const ring = (w, k = 1) => [oval(0, 0, w / 2 + 11, 13 * k, 'none', ` stroke="${INK}" stroke-width="13"`), oval(0, 0, w / 2 + 11, 13 * k, 'none', ' stroke="#B9C2C9" stroke-width="7"')].join('');
const snuffer = (P) => shape('M-26 0Q-22-34 0-46Q22-34 26 0Z', '#B9C2C9', ` stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"`) + line('M0-46Q2-66 26-70L62-74', INK, 6) + line('M-14-8Q-12-24-4-32', LABEL, 3.4);
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'bg0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}G)`);
  s += slab(c, 960, 58, 190, 196, NIGHT, 4, ` stroke="${INK}" stroke-width="7"`) + line(`M${c.X(1055)} 60V252M${c.X(962)} 156H${c.X(1148)}`, INK, 5) + at(c, 1102, 106, shape('M8-22A23 23 0 1 0 22 10A19 19 0 0 1 8-22Z', IVORY));
  s += slab(c, 640, 560, 540, 26, WOOD, 4, ` stroke="${INK}" stroke-width="4"`) + slab(c, 676, 586, 26, 84, WOOD) + slab(c, 1118, 586, 26, 84, WOOD) + line(`M${c.X(656)} 569H${c.X(1164)}`, '#7C848D', 3);
  s += at(c, 768, 536, dish(210, 22)) + at(c, 768, 540, candle(P, 116, [[70, 'A'], [30, 'B'], [44, 'C'], [80, 'A'], [40, 'D'], [58, 'B']], { flame: 1.5, glow: 150, wick: 16 }));
  s += at(c, 768, 398, ring(116)) + at(c, 706, 522, use(`${P}g`, 0, 0) + use(`${P}g`, 26, 6)) + at(c, 850, 520, use(`${P}g`));
  s += at(c, 942, 558, candle(P, 72, [[52, 'C'], [66, 'D'], [40, 'A']], { flame: 1.05, glow: 90 })) + at(c, 1040, 558, candle(P, 58, [[44, 'B'], [50, 'A']], { smoke: 1 })) + at(c, 1096, 538, `<g transform="rotate(${rtl ? -90 : 90})">${candle(P, 40, [[34, 'D'], [38, 'B']], { wick: 0 })}</g>`, 1);
  s += board(c, 34, 34, 574, 602) + say(c, 76, 102, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 122 : 108;
  t.title.forEach((l, i) => { s += say(c, 72, (rtl ? 238 : 232) + i * step, l, 530, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 76, 474, t.subtitle[0], 520, { size: 42 }) + say(c, 76, 532, t.subtitle[1], 520, { size: 42, fill: MADDER }) + say(c, 76, 602, 'symloop.com', 300, { size: 26, fill: SOFT });
  return s + `<style>${FLAME(P)}${calm(P)}</style></svg>`;
}

// ── 1. one day, four moments ──────────────────────────────────────────────
export function moments(t, rtl, k0 = MO_DEF) {
  const c = ctx(rtl); const P = 'bg1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const K = 1.9; const y0 = 262; const yT = y0 + 160; const yB = yT + 480 * K; const LH = 82; const yR = y0 + 90; const yD = yB + 58; const yX = yD + 156; const yL = yX + 214; const H = yL + 230 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  [[40, 250], [320, 520], [870, 290]].forEach(([x, w], i) => { s += plate(c, x, y0, w, 64) + mid(c, x + w / 2, y0 + 45, t.cols[i], w - 16, { on: LABEL, size: 36 }); });
  s += shelf(c, 40, yB, 250) + shelf(c, 870, yB, 290);
  s += at(c, 165, yB, candle(P, 140, JOUR.map(([k, m]) => [m * K, k]), { flame: 1.3, glow: 110, wick: 16 }));
  const nom = (k) => (t.letters ? t.letters[k] : k);
  JOUR.forEach((a, i) => { const y = yR + i * LH; s += plate(c, 416, y, 424, 66) + slab(c, 426, y + 9, 48, 48, `url(#${P}${a[0]})`, 4, ` stroke="${INK}" stroke-width="2.4"`) + say(c, 490, y + 46, `${t.client} ${nom(a[0])} · ${t.min(a[1])}`, 344, { on: LABEL, size: 34 });
    const yes = MO.filter((k) => noteA(k, a)); const no = MO.filter((k) => !noteA(k, a));
    s += on(yes, an(P, 'pop', at(c, 364, y + 64, candle(P, 34, [[34, a[0]]], { flame: 0.5, glow: 36, wick: 8 }))), ` data-note="${i}:1"`) + on(no, an(P, 'pop', at(c, 392, y + 46, `<g transform="rotate(-90)">${candle(P, 34, [[52, a[0]]], { wick: 0 })}</g>`.replace('rotate(-90)', rtl ? 'rotate(90)' : 'rotate(-90)'))), ` data-note="${i}:0"`); });
  // the candle of the timesheet: always the same height
  MO.forEach((k) => { s += on(k, an(P, 'pop', at(c, 1015, yB, candle(P, 140, JOUR.map((a) => [a[1] * K, noteA(k, a) ? a[0] : GROS]), { flame: 1.3, glow: 110, wick: 16 }))), ` data-feuille="${momentsOf(k).total}"`); });
  s += plate(c, 40, yD + 30, 250, 64) + mid(c, 165, yD + 75, t.drops, 234, { on: LABEL, size: 36 }) + at(c, 740, yD + 74, dish(840, 48));
  MO.forEach((k) => { const n = momentsOf(k).ailleurs / 5; const per = 26; s += on(k, n ? an(P, 'go', span(0, n - 1).map((i) => { const row = Math.floor(i / per); const len = Math.min(per, n - row * per); return `<g transform="translate(${r1(c.X(740 + ((i % per) - (len - 1) / 2) * 26))} ${r1(yD + 58 - row * 32)})">${use(`${P}g`)}</g>`; }).join('')) : `<g></g>`, ` data-gouttes="${n}"`); });
  s += tiles3(c, P, on, yX, t.box, MO, [(k) => momentsOf(k).notees, (k) => momentsOf(k).ailleurs, (k) => momentsOf(k).total], [SAGE, MADDER, INK], (n, i) => (i === 2 ? n / 60 : n));
  const sw = (k) => box(-24, -24, 48, 48, `url(#${P}${k})`, 4, ` stroke="${INK}" stroke-width="2.4"`);
  return s + legend(c, yL, [[sw('A'), 24, t.key[0]], [sw('B'), 24, t.key[1]], [sw('C'), 24, t.key[2]], [sw('D'), 24, t.key[3]], [`<g transform="translate(0 26)">${candle(P, 32, [[34, 'A']], { flame: 0.45, glow: 0, wick: 8 })}</g>`, 20, t.key[4]], [`<g transform="translate(-26 4) rotate(90)">${candle(P, 32, [[50, 'A']], { wick: 0 })}</g>`, 30, t.key[5]]], t.foot, 2) + close(css, P);
}

// ── 2. twenty durations, two rules ────────────────────────────────────────
export function arrondi(t, rtl, k0 = PAS_DEF) {
  const c = ctx(rtl); const P = 'bg2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const KS = PAS.map(String); const K = 1.35; const LH = 296; const BL = 84 + 2 * LH + 204; const y0 = 266; const yL = y0 + 2 * BL + 10; const H = yL + 150 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  ['pres', 'haut'].forEach((rule, b) => { const yb = y0 + b * BL; s += plate(c, 40, yb, 520, 64) + mid(c, 300, yb + 45, t.rules[b], 500, { on: LABEL, size: 38 });
    [0, 1].forEach((row) => { const y = yb + 60 + row * LH + 218; s += shelf(c, 40, y, 1120) + plate(c, 40, y + 20, 1120, 50);
      span(0, 9).forEach((j) => { const i = row * 10 + j; const x = 96 + j * 112; const yr = y - VINGT[i] * K; uniq(KS, (k) => arrondiOf(k)[rule].L[i]).forEach((n) => { const W = KS.filter((k) => arrondiOf(k)[rule].L[i] === n);
          s += on(W, an(P, 'pop', at(c, x, y, n ? candle(P, 50, [[n * K, 'ABCD'[(i * 3) % 4]]], { flame: 0.55, glow: 0, wick: 8, small: 1 }) : puddle(74))) + num(c, x, y + 57, n, { on: LABEL, size: 34, fill: n ? INK : MADDER }), ` data-${rule}="${i}:${n}"`); });
        { const d = `M${r1(c.X(x) - 49)} ${r1(yr)}h18M${r1(c.X(x) + 31)} ${r1(yr)}h18`; s += line(d, LABEL, 10) + line(d, INK, 5); } }); });
    const yt = yb + 84 + 2 * LH - 8; const gets = [(k) => arrondiOf(k)[rule].total, (k) => arrondiOf(k)[rule].ecart, (k) => arrondiOf(k)[rule].zeros];
    s += tiles3(c, P, on, yt, t.box, KS, gets, [INK, MADDER, PLUM], (n, i) => (i === 1 ? signe(n) : n)).replace(/data-b(\d)/g, (_, d) => `data-b${+d + b * 3}`); });
  return s + legend(c, yL, [[`<g transform="translate(0 24)">${candle(P, 36, [[36, 'A']], { flame: 0.4, glow: 0, wick: 8 })}</g>`, 22, t.key[0]], [`<g transform="translate(0 22)">${candle(P, 34, [[22, 'B']], { wick: 0 })}</g>` + line('M-38 0h16M22 0h16', LABEL, 10) + line('M-38 0h16M22 0h16', INK, 5), 40, t.key[1]], [`<g transform="translate(0 10)">${puddle(64)}</g>`, 34, t.key[2]]], t.foot) + close(css, P);
}

// ── 3. six projects and a ring ────────────────────────────────────────────
export function signal(t, rtl, v0 = SI.def) {
  const c = ctx(rtl); const P = 'bg3'; const css = [base(P)]; const VS = span(SI.min, SI.max, SI.step); const on = maker(P, css, 'data-v', v0); const FULL = 470; const y0 = 266; const yT = y0 + 214; const yB = yT + FULL; const yR = yB + 236; const yX = yR + 150; const y2 = yX + 208; const yL = y2 + 154; const H = yL + 150 + 34; const Y = (p, h) => yT + (h / p.vendu) * FULL;
  let s = sheet(P, H, t) + title(c, P, t);
  PROJETS.forEach((p, i) => { const x = 40 + i * 188; const w = 180; const cx = x + 74; const fin = p.cumul[p.cumul.length - 1]; const last = Math.max(yB, Y(p, fin));
    s += plate(c, x, y0, w, 112) + mid(c, x + w / 2, y0 + 44, t.noms[p.id], w - 8, { on: LABEL, size: 33 }) + num(c, x + w / 2, y0 + 94, rtl ? `${fin} ← ${p.vendu}` : `${p.vendu} → ${fin}`, { on: LABEL, size: 34, fill: fin > p.vendu ? MADDER : SAGE });
    s += box(c.X(cx) - 40, yT, 80, FULL, PAPER2, 0, ` stroke="${IVORY}" stroke-width="3" stroke-dasharray="4 11" stroke-linecap="round"`);
    if (fin > p.vendu) s += line(`M${r1(c.X(cx))} ${yB + 24}q-7 ${r1((last - yB) / 3)} 0 ${r1((last - yB) / 2)}t0 ${r1((last - yB) / 2 - 8)}`, INK, 13) + line(`M${r1(c.X(cx))} ${yB + 24}q-7 ${r1((last - yB) / 3)} 0 ${r1((last - yB) / 2)}t0 ${r1((last - yB) / 2 - 8)}`, WAX, 7);
    VS.forEach((v) => { const a = alerte(v, p); const wk = a.i < 0 ? p.cumul.length - 1 : a.i; const h = (1 - p.cumul[wk] / p.vendu) * FULL;
      s += on(v, an(P, 'pop', at(c, cx, yB, h > 0 ? candle(P, 80, [[h, 'ABCDBC'[i]]], a.i < 0 ? { smoke: 1 } : { flame: 0.95, glow: 70 }) : puddle(104) + smoke(-22))), ` data-cire="${p.id}:${a.etat}:${wk + 1}"`); });
    s += at(c, cx, yB + 2, dish(118, 20));
    // a notch for the end of each week
    p.cumul.forEach((q) => { const y = r1(Y(p, q)); s += line(`M${r1(c.X(x + 136))} ${y}H${r1(c.X(x + 168))}`, INK, 8) + line(`M${r1(c.X(x + 136))} ${y}H${r1(c.X(x + 168))}`, q > p.vendu ? '#F2A08F' : IVORY, 4); });
    VS.forEach((v) => { s += on(v, an(P, 'ring', at(c, cx, yT + (v / 100) * FULL, ring(80, 0.8))), ` data-anneau="${p.id}:${v}"`); });
    s += plate(c, x, yR, w, 116); uniq(VS, (v) => { const a = alerte(v, p); return `${a.etat}:${a.avance}`; }).forEach((e) => { const [k, n] = e.split(':'); const W = VS.filter((v) => { const a = alerte(v, p); return `${a.etat}:${a.avance}` === e; }); s += on(W, an(P, 'pop', mid(c, x + w / 2, yR + 46, t.res[k], w - 6, { on: LABEL, size: 34, fill: { temps: SAGE, rien: PLUM, tard: MADDER, calme: SOFT }[k] }) + (n === 'null' ? line(`M${r1(c.X(x + w / 2) - 22)} ${yR + 84}h44`, SOFT, 4) : mid(c, x + w / 2, yR + 96, t.sem(+n), w - 6, { on: LABEL, size: rtl ? 32 : 34 }))), ` data-res="${p.id}:${k}"`); }); });
  s += tiles3(c, P, on, yX, t.box, VS, [(v) => signalOf(v).temps, (v) => signalOf(v).rien, (v) => signalOf(v).tard], [SAGE, PLUM, MADDER]);
  s += board(c, 40, y2, 1120, 128) + mid(c, 600, y2 + 54, t.second[0], 1080, { size: 36 }) + mid(c, 600, y2 + 102, t.second[1], 1080, { size: 36, fill: SAGE });
  return s + legend(c, yL, [[ring(44, 0.7), 36, t.key[0]], [line('M-20 0H20', INK, 8) + line('M-20 0H20', IVORY, 4), 24, t.key[1]]], t.foot) + close(css, P);
}

// ── 4. five timers left running ───────────────────────────────────────────
export function minuteur(t, rtl, k0 = RE_DEF) {
  const c = ctx(rtl); const P = 'bg4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const K = 37 / 60; const y0 = 266; const yB = y0 + 64 + 130 + 1110 * K; const yN = yB + 34; const yX = yN + 100; const yL = yX + 212; const H = yL + 150 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  MINUTEURS.forEach((m, i) => { const x = 40 + i * 226; const w = 216; const cx = x + w / 2; const nuit = m.id.startsWith('nuit');
    s += slab(c, x, y0 + 74, w, yB - y0 - 74, nuit ? NIGHT : PAPER2, 4) + (nuit ? at(c, x + 34, y0 + 124, shape('M6-16A17 17 0 1 0 16 8A14 14 0 0 1 6-16Z', IVORY)) + [[176, 110], [190, 210], [24, 236]].map(([a, b]) => at(c, x + a, y0 + b, line('M-5 0H5M0-5V5', IVORY, 2.4))).join('') : '');
    s += plate(c, x, y0, w, 64) + mid(c, cx, y0 + 45, t.noms[m.id], w - 8, { on: LABEL, size: 34 });
    RE.forEach((k) => { const e = ecartM(k, m); const bands = [...(e > 0 ? [[e * K, 'X']] : []), [(m.vrai + Math.min(0, e)) * K, 'A']]; const h = bands.reduce((a, b) => a + b[0], 0); const fire = k === 'garder' && m.trop > 0;
      let z = candle(P, 92, bands, fire ? { flame: 1.1, glow: 90 } : {}); if (e < 0) z += box(-46, -h + e * K - 6, 92, -e * K, 'none', 4, ` stroke="${IVORY}" stroke-width="4" stroke-dasharray="11 9"`);
      if (k === 'fixe') z += `<g transform="translate(0 ${r1(-h + Math.min(0, e) * K - (e < 0 ? 12 : 6))})">${rtl ? `<g transform="scale(-1 1)">${snuffer(P)}</g>` : snuffer(P)}</g>`;
      let q = at(c, cx, yB, z); if (k === 'demander') q += plate(c, cx - 36, yB - h - 98, 72, 72) + line(`M${r1(c.X(cx))} ${r1(yB - h - 24)}v10`, INK, 3) + num(c, cx, yB - h - 45, t.q, { on: LABEL, size: 52, fill: PLUM });
      s += on(k, an(P, 'pop', q), ` data-min="${m.id}:${e}"`) + ''; });
    s += plate(c, x, yN, w, 72); uniq(RE, (k) => ecartM(k, m)).forEach((e) => { const v = decimal(t.l, Math.abs(e)); s += on(RE.filter((k) => ecartM(k, m) === e), an(P, 'pop', num(c, cx, yN + 53, e > 0 ? `+${v}` : e < 0 ? `−${v}` : '0', { on: LABEL, size: 48, fill: e > 0 ? MADDER : e < 0 ? PLUM : SAGE })), ` data-ecart="${m.id}:${e}"`); }); });
  s += shelf(c, 40, yB, 1120);
  s += tiles3(c, P, on, yX, t.box, RE, [(k) => minuteurOf(k).trop, (k) => minuteurOf(k).perdu, (k) => minuteurOf(k).questions], [MADDER, PLUM, INK], (n, i) => (i < 2 ? decimal(t.l, n) : n));
  const sw = (k) => box(-24, -24, 48, 48, `url(#${P}${k})`, 4, ` stroke="${INK}" stroke-width="2.4"`);
  return s + legend(c, yL, [[sw('A'), 24, t.key[0]], [sw('X'), 24, t.key[1]], [box(-24, -24, 48, 48, PAPER2, 4) + box(-19, -19, 38, 38, 'none', 3, ` stroke="${IVORY}" stroke-width="4" stroke-dasharray="9 7"`), 24, t.key[2]]], t.foot) + close(css, P);
}

// ── 5. six moulds, eight lamps ────────────────────────────────────────────
// the shape at the bottom of each mould, centred on 0 0
const MOULE = { debut: 'M-15-17H-5V17H-15ZM5-17H15V17H5Z', client: 'M-17 15V-4L0-18L17-4V15Z', type: 'M0-18L5-6L18-6L8 3L12 16L0 8L-12 16L-8 3L-18-6L-5-6Z', reste: 'M-17-2A17 17 0 0 1 17-2V4H-17ZM-17 9H17V15H-17Z', photo: 'M-18-13H18V13H-18Z', position: 'M0 19C-10 6-13 0-13-6A13 13 0 0 1 13-6C13 0 10 6 0 19Z' };
export function informations(t, rtl, s0 = INFO_DEF) {
  const c = ctx(rtl); const P = 'bg5'; const css = [base(P)]; const Q = states(INFO); const on = toggler(P, css, s0, INFO); const y0 = 262; const LH = 112; const yQ = y0 + 2 * 118 + 30; const yX = yQ + 8 * LH + 14; const yL = yX + 212; const H = yL + 150 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  const token = (k, full) => box(-29, -29, 58, 58, full ? WAX : WOOD, 8, ` stroke="${INK}" stroke-width="3"`) + shape(MOULE[k], full ? MADDER : '#20242A', full ? ` stroke="${INK}" stroke-width="2"` : ' stroke="#A9B3BB" stroke-width="2.4" stroke-dasharray="5 5"');
  INFO.forEach((k, i) => { const x = 40 + (i % 3) * 380; const y = y0 + Math.floor(i / 3) * 118; s += plate(c, x, y, 360, 98) + on(Q.filter((q) => q[k]), an(P, 'pop', at(c, x + 48, y + 49, token(k, 1), 1.15)), ` data-plein="${k}"`) + on(Q.filter((q) => !q[k]), an(P, 'pop', at(c, x + 48, y + 49, token(k, 0), 1.15)), ` data-vide="${k}"`) + say(c, x + 96, y + 61, t.moules[k], 258, { on: LABEL, size: 34 }); });
  s += shelf(c, 40, y0 + 220, 1120);
  QUESTIONS.forEach((q, i) => { const y = yQ + i * LH; const oui = Q.filter((z) => q.faut.every((k) => z[k])); const non = Q.filter((z) => !q.faut.every((k) => z[k]));
    s += slab(c, 40, y + 92, 1120, 6, WOOD, 3); const lamp = (a) => shape('M-34 2Q-34 22-14 24H14Q34 22 34 2Z', a ? '#B9C2C9' : '#7B858E', ` stroke="${INK}" stroke-width="3"`) + oval(0, 2, 34, 7, a ? GLOW : '#4A5159', ` stroke="${INK}" stroke-width="3"`) + wick(2, 10) + (a ? flame(P, -6, 0.95, 74) : smoke(-12));
    s += on(oui, an(P, 'pop', at(c, 92, y + 66, lamp(1))), ` data-lampe="${q.id}:1"`) + on(non, an(P, 'pop', at(c, 92, y + 66, lamp(0))), ` data-lampe="${q.id}:0"`);
    s += plate(c, 150, y + 12, 774, 72) + say(c, 172, y + 60, t.q[q.id], 740, { on: LABEL, size: 36 });
    q.faut.forEach((k, j) => { const x = 974 + j * 76; s += on(Q.filter((z) => z[k]), at(c, x, y + 48, token(k, 1)), ` data-jeton="${q.id}:${k}:1"`) + on(Q.filter((z) => !z[k]), at(c, x, y + 48, token(k, 0)), ` data-jeton="${q.id}:${k}:0"`); }); });
  s += tiles3(c, P, on, yX, t.box, Q, [(z) => infoOf(z).reponses, (z) => infoOf(z).on.length, (z) => infoOf(z).vides.length], [SAGE, INK, MADDER], (n, i) => (i === 2 ? n : `${n} ${t.sur || '/'} ${i ? 6 : 8}`));
  const lampe = (a) => `<g transform="translate(0 14) scale(.72)">${shape('M-34 2Q-34 22-14 24H14Q34 22 34 2Z', a ? '#B9C2C9' : '#7B858E', ` stroke="${INK}" stroke-width="3"`)}${oval(0, 2, 34, 7, a ? GLOW : '#4A5159', ` stroke="${INK}" stroke-width="3"`)}${wick(2, 10)}${a ? flame(P, -6, 0.95, 0) : line('M0-12q-9-10 0-20t0-18', SOFT, 3.4)}</g>`;
  return s + legend(c, yL, [[lampe(1), 26, t.key[0]], [lampe(0), 26, t.key[1]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value: String(value), label: q.options[value] })), default: def, readout: q.say }; };
export const momentsControls = choice('moments', MO, MO_DEF);
export const arrondiControls = choice('arrondi', PAS, PAS_DEF);
export const signalControls = (locale) => { const q = of(locale, 'signal'); return { type: 'range', label: q.label, min: SI.min, max: SI.max, step: SI.step, default: SI.def, format: q.format, readout: q.say }; };
export const minuteurControls = choice('minuteur', RE, RE_DEF);
export const informationsControls = (locale) => { const q = of(locale, 'informations'); return { type: 'toggles', label: q.label, options: INFO.map((value) => ({ value, label: q.options[value], on: !!INFO_DEF[value] })), readout: q.say }; };
