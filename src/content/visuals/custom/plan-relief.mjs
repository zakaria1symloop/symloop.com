// Bespoke animated figures for the 2027 post "Créer une carte interactive" (a map is an answer to one question, not a decoration).
// One world: the layered wooden relief model on a model-maker's bench. Plates of light wood with a walnut edge, water as a plate of
// cobalt enamel, brass pins, turned pegs with painted heads, a dark petrol-green felt underneath. Seen from above, with one shadow a step.
//  coverArt():   the cover; an invented hill beside a plate of water, four pegs, one stretched thread, away from the title.
//  decimales():  reader-driven range (data-v, number of decimals): six round plates that close in on a peg.
//  piquets():    reader-driven range (data-v, zoom level): 300 invented points on a territory, grouped by distance.
//  quartiers():  reader-driven choice (data-choice, what the colour means): eight districts whose height and tint change.
//  locaux():     reader-driven toggles (data-t-...: conditions): twelve pegs on a model cut in two; those that fail lie down.
//  plate():      reader-driven choice (data-choice, a town): a square of 10 ha and the square read on the flat web map.
// No outline of a country anywhere, no border. A state never relies on colour alone: a height, a letter, a number or a word goes with it.
// Words are mirrored for Arabic; the ground is not: a map keeps its east on the right in every language. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its
// written opacity and its written place.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, dec, seeded, DE, rounding, dist, decimals, FOR, ZO, NEAR, LAKE, frame, zoomed, CO_OPT, CO_DEF, TOWNS, measure, leader, classOf, bounds, CLASSES, LO_OPT, LO_DEF, SHOPS, holding, FL_OPT, FL_DEF, LAT, TRUE_HA, flat, CITY,
} from './plan-relief-strings.mjs';

export const STRINGS = DRAWN;

const FELT = '#12383C'; const FELTD = '#0B282C'; const CREAM = '#FBF3E2'; const SOFT = '#C9DAD3'; const BURNT = '#3A2212'; const WALNUT = '#5E3B20'; const COBALT = '#1E50B5'; const COBALTL = '#5C8BE6'; const BRASS = '#D2A743'; const BRASSD = '#7C5A17'; const CORAL = '#E2583F'; const MUSTARD = '#EBB02D';
// light to dark: the four classes of figure 3, and the storeys of a hill
const WOOD = ['#F4E4C1', '#E6C894', '#CDA066', '#7E4D27'];

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: CREAM, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: CREAM, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-go{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}.${P}-go{transition:transform .7s cubic-bezier(.4,0,.3,1.25)}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[${sel}="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const isNow = (opts, list, s0) => list.some((q) => opts.every((o) => !!q[o] === !!s0[o]));
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${rulesOf(opts, list).map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, isNow(opts, list, s0)); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── the workshop ──────────────────────────────────────────────────────────
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-dp{0%{transform:translateY(-46px)}70%{transform:translateY(5px)}100%{transform:none}}@keyframes ${P}-st{0%{transform:translate(-9px,-15px)}100%{transform:none}}@keyframes ${P}-th{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes ${P}-pl{0%,100%{opacity:.78}50%{opacity:1}}@keyframes ${P}-sw{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}`;
const drop = (P, inner, d = 0) => mv(P, `dp .55s ease-out ${r1(0.1 + d)}s both`, inner);
const settle = (P, inner, d = 0) => mv(P, `st .5s ease-out ${r1(d)}s both`, inner);
// four woods with their grain
const woods = (P) => WOOD.map((w, i) => `<pattern id="${P}-b${i}" width="230" height="72" patternUnits="userSpaceOnUse"><path fill="${w}" d="M0 0h230v72H0z"/><path d="M0 12q57 10 115 0t115 0M0 33q57-8 115 0t115 0M0 47q57 5 115 0t115 0M0 63q57-6 115 0t115 0" fill="none" stroke="${WALNUT}" stroke-width="1.5" opacity="${[0.16, 0.18, 0.22, 0.45][i]}"/></pattern>`).join('');
// a plate: its shadow on what is below, then the wood with its burnt edge
const plate = (P, d, i, sh = 9, sw = 4) => `<path d="${d}" transform="translate(${r1(sh * 0.7)} ${sh})" fill="${FELTD}" opacity=".5"/><path d="${d}" fill="url(#${P}-b${i})" stroke="${WALNUT}" stroke-width="${sw}"/>`;
const enamel = (d) => `<path d="${d}" fill="${COBALT}" stroke="${FELTD}" stroke-width="4"/>`;
const rr = (x, y, w, h, r) => `M${r1(x + r)} ${r1(y)}h${r1(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${r1(h - 2 * r)}a${r} ${r} 0 0 1-${r} ${r}h-${r1(w - 2 * r)}a${r} ${r} 0 0 1-${r}-${r}v-${r1(h - 2 * r)}a${r} ${r} 0 0 1 ${r}-${r}z`;
const slab = (P, c, x, y, w, h, i, r = 10) => plate(P, rr(c.RX(x, w), y, w, h, r), i);
// an irregular closed contour, always the same for the same seed
const shape = (cx, cy, rx, ry, seed, rough = 0.16, n = 11) => { const r = seeded(seed); return span(0, n - 1).map((i) => { const a = (i / n) * 2 * Math.PI; const k = 1 - rough + r() * 2 * rough; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); };
const smooth = (Q) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const f = ([x, y]) => `${Math.round(x)} ${Math.round(y)}`; const n = Q.length; return `M${f(m(Q[n - 1], Q[0]))}${Q.map((p, i) => `Q${f(p)} ${f(m(p, Q[(i + 1) % n]))}`).join('')}z`; };
// a peg seen from above: its shadow, its turned head, a gleam
const head = (x, y, r, col, seat = 1) => (seat ? `<ellipse cx="${r1(x + 4 + r * 0.2)}" cy="${r1(y + 6 + r * 0.22)}" rx="${r1(r)}" ry="${r1(r)}" fill="${FELTD}" opacity=".45"/>` : '') + disc(x, y, r, col, ` stroke="${BURNT}" stroke-width="${r1(Math.max(2.5, r * 0.09))}"`) + line(`M${r1(x - r * 0.6)} ${r1(y - r * 0.2)}a${r1(r * 0.62)} ${r1(r * 0.62)} 0 0 1 ${r1(r * 0.42)}-${r1(r * 0.42)}`, '#FFFFFF', Math.max(2, r * 0.11));
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}M${r1(x + s)} ${r1(y - s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const bench = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${woods(P)}</defs>` + box(c, 0, 0, 1200, H, FELT) + one(c, 60, 92, t.title, 1080, { size: 58, weight: 800 }) + one(c, 60, 150, t.header, 1080, { size: 36, fill: BRASS, weight: 600 });
const foot = (c, H, note) => box(c, 0, H - 74, 1200, 74, FELTD) + one(c, 60, H - 26, note, 1080, { size: 34, weight: 700 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pr0'; const H = 670; const X = (x) => c.X(x);
  const hill = (cx, cy, rx, ry, seed, i, d) => settle(P, plate(P, smooth(shape(X(cx), cy, rx, ry, seed, 0.17, 13)), i, 12, 5), d);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${woods(P)}</defs>` + box(c, 0, 0, 1200, H, FELT);
  // the ground plate and the water, kept to the right of the words
  s += plate(P, rr(c.RX(776, 384), 52, 384, 566, 16), 0, 14, 5) + enamel(smooth(shape(X(852), 548, 58, 52, 5, 0.12))) + line(`M${X(852) - 28} 538q12-9 24 0t24 0M${X(852) - 18} 566q12-9 24 0t24 0`, COBALTL, 5);
  s += hill(968, 292, 158, 196, 41, 1, 0) + hill(974, 286, 124, 156, 41, 0, 0.12) + hill(984, 272, 92, 116, 42, 2, 0.24) + hill(1000, 254, 56, 72, 43, 3, 0.36) + hill(1064, 540, 78, 56, 44, 1, 0.2) + hill(1068, 542, 48, 34, 45, 2, 0.3);
  // one thread between the question and its answer
  s += `<path class="${P}-mv" d="M${X(1016)} 240L${X(1072)} 546" pathLength="1" stroke-dasharray="1" style="animation:${P}-th 1s ease-out .9s both" fill="none" stroke="${CREAM}" stroke-width="5"/>`;
  s += drop(P, head(X(1016), 240, 30, CORAL), 0.5) + drop(P, head(X(1072), 546, 24, MUSTARD), 0.7) + drop(P, head(X(886), 226, 15, CREAM), 0.9) + drop(P, head(X(948), 420, 15, CREAM), 1.1) + drop(P, head(X(1110), 356, 15, CREAM), 1);
  s += one(c, 60, 104, t.eyebrow, 640, { size: 32, weight: 700, fill: BRASS });
  t.title.forEach((l, k) => { s += one(c, 56, 222 + k * 112, l, 690, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 526, t.subtitle[0], 690, { size: 37, weight: 700 }) + one(c, 60, 574, t.subtitle[1], 690, { size: 37, weight: 700, fill: MUSTARD }) + one(c, 60, 640, 'symloop.com', 300, { size: 32, weight: 700, fill: SOFT });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. six plates around a peg ────────────────────────────────────────────
export function decimales(t, rtl, v0 = DE.def) {
  const c = ctx(rtl); const P = 'pr1'; const H = 1700; const css = [base(P)]; const KS = span(DE.min, DE.max); const on = ranger(P, css, v0); let s = bench(c, t, H, P); const l = t.l; const cx = 600; const cy = 806; const R = [452, 384, 316, 248, 180, 112]; const circ = (r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`;
  // the coordinate, burnt into a strip of wood
  s += slab(P, c, 60, 196, 1080, 106, 0) + KS.map((d) => { const q = rounding(d); return on(d, num(c, 100, 270, dec(l, q.lat), { size: 62, fill: BURNT }) + one(c, 390, 268, t.north, 150, { size: 40, weight: 600, fill: WALNUT }) + num(c, 640, 270, dec(l, q.lon), { size: 62, fill: BURNT }) + one(c, 900, 268, t.east, 150, { size: 40, weight: 600, fill: WALNUT }), ` data-pt="${q.lat}:${q.lon}"`); }).join('');
  // a plate stays while the rounding error is no larger than its own; the others leave a dashed ring on the felt
  KS.forEach((k) => { const w = dist(l, rounding(k).ns); const y = cy + R[k] - (k === 5 ? 34 : 22); const i = k % 2;
    s += on(KS.filter((d) => d <= k), settle(P, plate(P, circ(R[k]), i, 10), k * 0.1) + mid(c, cx, y, w, 170, { size: 36, weight: 700, fill: BURNT }), ` data-plate="${k}"`) + on(KS.filter((d) => d > k), line(circ(R[k]), SOFT, 3, ' stroke-dasharray="4 13"') + mid(c, cx, y, w, 170, { size: 34, weight: 500, fill: SOFT })); });
  // the plate we are on: a coral ring and a brass rule from the peg to its edge
  s += KS.map((k) => on(k, line(circ(R[k]), CORAL, 10) + mv(P, 'pl 2.2s ease-in-out infinite', line(`M${cx} ${cy}H${cx + R[k]}`, BRASSD, 16) + line(`M${cx} ${cy}H${cx + R[k]}`, BRASS, 10)) + disc(cx + R[k], cy, 13, BRASS, ` stroke="${BURNT}" stroke-width="4"`), ` data-ring="${k}"`)).join('') + drop(P, head(cx, cy, 34, CORAL), 0.6);
  // the error, in both directions, and what it is enough for
  const y1 = 1306; s += box(c, 60, y1, 1080, 300, FELTD, 18) + one(c, 96, y1 + 52, t.at, 1000, { size: 36, weight: 600, fill: SOFT }) + one(c, 96, y1 + 188, t.ns, 440, { size: 36, weight: 600 }) + one(c, 640, y1 + 188, t.ew, 440, { size: 36, weight: 600 }) + KS.map((d) => { const q = rounding(d); return on(d, one(c, 96, y1 + 140, dist(l, q.ns), 480, { size: 82, weight: 800, fill: MUSTARD }) + one(c, 640, y1 + 140, dist(l, q.ew), 480, { size: 82, weight: 800 }) + one(c, 96, y1 + 260, `${t.enough} ${FOR[l][d]}`, 660, { size: 44, weight: 800, fill: BRASS }) + one(c, 1104, y1 + 260, decimals(l, d), 380, { size: 38, weight: 700, anchor: 'end' }), ` data-err="${q.ns}:${q.ew}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. three hundred points ───────────────────────────────────────────────
// the same invented relief at every level: [x, y, half-width, half-height, wood, seed]; the first shape is water
const HILLS = [[400, 330, 300, 220, 1, 32], [350, 300, 200, 145, 2, 33], [310, 280, 105, 80, 3, 34], [800, 250, 130, 120, 1, 35], [815, 235, 70, 62, 2, 36], [230, 800, 170, 120, 1, 37], [210, 815, 90, 62, 2, 38], [505, 452, 46, 34, 2, 39], [515, 460, 20, 15, 3, 40]];
export function piquets(t, rtl, v0 = ZO.def) {
  const c = ctx(rtl); const P = 'pr2'; const H = 1704; const css = [base(P)]; const KS = span(ZO.min, ZO.max); const on = ranger(P, css, v0); let s = bench(c, t, H, P); const l = t.l; const S = 1000; const x0 = 100; const y0 = 206; const r = (S * NEAR) / 2 - 1.5;
  s += `<defs><clipPath id="${P}-c"><path d="${rr(x0, y0, S, S, 10)}"/></clipPath><g id="${P}-p">${head(0, 0, 16, CORAL)}</g><g id="${P}-q">${head(0, 0, r, MUSTARD)}</g></defs>` + plate(P, rr(x0 - 22, y0 - 16, S + 44, S + 38, 20), 3, 14);
  s += KS.map((z) => { const q = zoomed(z); const f = q.f; const k = S / f.w; const at = ([x, y]) => [x0 + (x - f.x) * k, y0 + (y - f.y) * k]; const blob = ([x, y, a, b], seed) => smooth(shape(...at([x, y]), a * k, b * k, seed));
    const ground = `<path d="${rr(x0, y0, S, S, 10)}" fill="url(#${P}-b0)"/>` + enamel(blob(LAKE, 31)) + HILLS.map((h) => plate(P, blob(h, h[5]), h[4], 9)).join('');
    const pegs = q.marks.map((m) => { const [x, y] = at(m.p); return `<use href="#${P}-${m.n > 1 ? 'q' : 'p'}" x="${r1(x)}" y="${r1(y)}"/>`; }).join(''); const nums = q.marks.filter((m) => m.n > 1).map((m) => { const [x, y] = at(m.p); return `<text x="${r1(x)}" y="${r1(y + 12)}">${m.n}</text>`; }).join('');
    return on(z, `<g clip-path="url(#${P}-c)">${ground}</g>` + drop(P, pegs, 0.2) + `<g style="font-family:Arial,sans-serif;font-size:34px;font-weight:800" fill="${BURNT}" text-anchor="middle">${nums}</g>`, ` data-z="${z}" data-n="${q.n}" data-marks="${q.marks.length}" data-hid="${q.hid}"`); }).join('');
  // the brass rule: what the frame covers
  const y2 = 1262; s += line(`M100 ${y2}H1100M100 ${y2 - 16}v32M1100 ${y2 - 16}v32`, BRASS, 7) + one(c, 100, y2 + 58, t.frame, 420, { size: 36, weight: 600, fill: SOFT }) + KS.map((z) => on(z, one(c, 1100, y2 + 58, t.part(frame(z).part), 480, { size: 38, weight: 800, fill: BRASS, anchor: 'end' }))).join('');
  // the legend, then three numbers
  const y3 = 1390; s += `<use href="#${P}-p" x="${r1(c.X(120))}" y="${y3 - 12}"/>` + one(c, 152, y3, t.leg[0], 300, { size: 34 }) + `<use href="#${P}-q" x="${r1(c.X(520))}" y="${y3 - 12}"/><text x="${r1(c.X(520))}" y="${y3}" style="font-family:Arial,sans-serif;font-size:34px;font-weight:800" fill="${BURNT}" text-anchor="middle">9</text>` + one(c, 576, y3, t.leg[1], 580, { size: 34 });
  const y1 = 1440; s += box(c, 60, y1, 1080, 166, FELTD, 18) + KS.map((z) => { const q = zoomed(z); return on(z, [q.n, q.marks.length, q.hid].map((v, i) => num(c, [92, 410, 710][i], y1 + 94, v, { size: 84, fill: [CREAM, MUSTARD, '#FF8F78'][i] })).join('')); }).join('') + t.cards.map((w, i) => one(c, [92, 410, 710][i], y1 + 140, w, [310, 290, 440][i], { size: 32, weight: 600, fill: SOFT })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. eight districts, higher and darker ─────────────────────────────────
// three rows cut so that the ground of each district follows its km²; every inner side is an S that keeps the surface
const ROWS = [['G', 'H'], ['C', 'A', 'D'], ['B', 'F', 'E']];
export const plots = () => { const out = {}; const tot = ROWS.map((r) => r.reduce((a, d) => a + TOWNS[d][2], 0)); const all = tot.reduce((a, b) => a + b, 0); let y = 344; ROWS.forEach((r, i) => { const h = (700 * tot[i]) / all; let x = 60; r.forEach((d, j) => { const w = (1080 * TOWNS[d][2]) / tot[i]; out[d] = { x, y, w, h, row: i, first: j === 0, last: j === r.length - 1 }; x += w; }); y += h + [96, 44, 0][i]; }); return out; };
export function quartiers(t, rtl, k0 = CO_DEF) {
  const c = ctx(rtl); const P = 'pr3'; const H = 1816; const css = [base(P)]; const on = picker(P, css, k0); let s = bench(c, t, H, P); const l = t.l; const Q = plots(); const UP = 17; const g = 5;
  s += CO_OPT.map((k) => on(k, slab(P, c, 60, 186, 1080, 78, 0) + one(c, 92, 238, t.what[k], 1010, { size: 42, weight: 800, fill: BURNT }), ` data-what="${k}"`)).join('');
  // the river, a strip of enamel between the first two rows
  const ry = Q.C.y - 50; s += `<path d="M40 ${ry}q140-26 280 0t280 0 280 0 280 0" fill="none" stroke="${FELTD}" stroke-width="34"/><path d="M40 ${ry}q140-26 280 0t280 0 280 0 280 0" fill="none" stroke="${COBALT}" stroke-width="27"/>` + mv(P, 'pl 3s ease-in-out infinite', line(`M90 ${ry - 7}q30-8 60 0M470 ${ry - 12}q30 6 60 0M830 ${ry - 7}q30-8 60 0`, COBALTL, 4));
  const path = (d) => { const { x, y, w, h, first, last } = Q[d]; const a = first ? 0 : 22; const b = last ? 0 : 22; const L = x + g; const R = x + w - g; const m = y + h / 2; const q = (R - L) / 2; const v = 15; return `M${r1(L)} ${r1(y)}c${r1(q)}-${v} ${r1(q)} ${v} ${r1(R - L)} 0${b ? `C${r1(R + b)} ${r1(m - 20)} ${r1(R - b)} ${r1(m + 20)} ${r1(R)} ${r1(y + h)}` : `V${r1(y + h)}`}c-${r1(q)} ${v}-${r1(q)}-${v}-${r1(R - L)} 0${a ? `C${r1(L - a)} ${r1(m + 20)} ${r1(L + a)} ${r1(m - 20)} ${r1(L)} ${r1(y)}` : ''}z`; };
  s += `<defs>${Object.keys(TOWNS).map((d) => `<path id="${P}-${d}" d="${path(d)}"/>`).join('')}</defs>`;
  ROWS.flat().forEach((d) => { const { x, y, w, h } = Q[d]; const mx = x + w / 2;
    s += `<use href="#${P}-${d}" x="9" y="12" fill="${FELTD}"/>` + [...new Set(CO_OPT.map((k) => classOf(k, d)))].map((n) => on(CO_OPT.filter((k) => classOf(k, d) === n), span(1, n).map((j) => `<use href="#${P}-${d}" y="-${(j - 1) * UP}" fill="url(#${P}-b${j - 1})" stroke="${WALNUT}" stroke-width="4"/>`).join(''), ` data-class="${d}${n}"`)).join('');
    s += CO_OPT.map((k) => { const n = classOf(k, d); const top = leader(k).d === d; const col = n === CLASSES ? CREAM : BURNT; const Y = y + h / 2 - (n - 1) * UP; return on(k, `<text x="${r1(mx)}" y="${r1(Y - 6)}" style="font-family:Arial,sans-serif;font-size:${top ? 74 : 56}px;font-weight:800" fill="${top ? MUSTARD : col}" text-anchor="middle">${d}</text><text x="${r1(mx)}" y="${r1(Y + (top ? 58 : 46))}" style="font-family:Arial,sans-serif;font-size:${top ? 58 : 44}px;font-weight:700" fill="${col}" text-anchor="middle">${measure(k, d)}</text>`, ` data-v="${d}:${measure(k, d)}"`); }).join(''); });
  // the legend: four classes, one height more each time
  const y2 = 1262; s += one(c, 60, y2 + 6, t.upto, 130, { size: 36, weight: 600, fill: SOFT }) + span(1, CLASSES).map((n) => { const x = 210 + (n - 1) * 236; return span(1, n).map((j) => box(c, x, y2 - 24 - (j - 1) * 11, 92, 42, `url(#${P}-b${j - 1})`, 5, ` stroke="${WALNUT}" stroke-width="3"`)).join('') + CO_OPT.map((k) => on(k, num(c, x + 108, y2 + 10, bounds(k)[n - 1], { size: 42, weight: 700 }))).join(''); }).join('');
  // the leader and the decision
  const y1 = 1318; s += box(c, 60, y1, 1080, 394, FELTD, 18) + CO_OPT.map((k) => { const q = leader(k); return on(k, one(c, 96, y1 + 128, `${t.first} ${q.d}`, 560, { size: 88, weight: 800, fill: MUSTARD }) + num(c, 1104, y1 + 128, q.v, { size: 104, anchor: 'end' }) + one(c, 96, y1 + 326, t.decide[k], 1010, { size: 48, weight: 800 }), ` data-lead="${q.d}:${q.v}"`); }).join('') + line(`M96 ${y1 + 176}H1104`, BRASS, 4) + one(c, 96, y1 + 250, t.help, 700, { size: 38, weight: 600, fill: SOFT });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. twelve pegs on a model cut in two ──────────────────────────────────
export function locaux(t, rtl, s0 = LO_DEF) {
  const c = ctx(rtl); const P = 'pr4'; const H = 1906; const css = [base(P)]; const ALLS = states(LO_OPT); const on = toggler(P, css, s0, LO_OPT); let s = bench(c, t, H, P); const l = t.l; const cw = 156; const X0 = 142; const names = Object.keys(SHOPS);
  // the four conditions, numbered like the rows of holes
  LO_OPT.forEach((k, i) => { const y = 190 + i * 76; const yes = ALLS.filter((q) => q[k]); s += on(yes, slab(P, c, 60, y, 1080, 64, 0) + num(c, 100, y + 46, i + 1, { size: 42, fill: BURNT, anchor: 'middle' }) + one(c, 144, y + 45, t.cond[k], 850, { size: 38, weight: 800, fill: BURNT }) + disc(c.X(1096), y + 32, 23, FELT) + tick(c.X(1096), y + 32, 10, CREAM, 6), ` data-on="${k}"`) + on(ALLS.filter((q) => !q[k]), box(c, 60, y, 1080, 64, 'none', 10, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="10 9"`) + num(c, 100, y + 46, i + 1, { size: 42, fill: SOFT, anchor: 'middle' }) + one(c, 144, y + 45, t.cond[k], 850, { size: 38, weight: 500, fill: SOFT })); });
  // two cuts through the same hill: storeys of wood, then the base with its holes
  const rows = [{ top: 790, high: [2, 3, 4, 4, 3, 1], names: names.slice(0, 6) }, { top: 1320, high: [1, 2, 2, 3, 4, 2], names: names.slice(6) }]; const lay = 30;
  rows.forEach((q) => { const yb = q.top; const W = 6 * cw;
    span(1, 4).forEach((n) => { let a = -1; span(0, 6).forEach((i) => { const up = i < 6 && q.high[i] >= n; if (up && a < 0) a = i; if (!up && a >= 0) { const x = X0 + a * cw + (n - 1) * 4; const w = (i - a) * cw - (n - 1) * 8; s += `<path d="${rr(x, yb - n * lay, w, lay, 6)}" fill="url(#${P}-b${[1, 0, 2, 1][n - 1]})" stroke="${WALNUT}" stroke-width="4"/>`; a = -1; } }); });
    s += `<rect x="${X0 + W}" y="${yb - 16}" width="62" height="16" fill="${COBALT}" stroke="${FELTD}" stroke-width="3"/>` + `<path d="${rr(X0 - 82, yb, W + 144, 216, 10)}" fill="url(#${P}-b2)" stroke="${WALNUT}" stroke-width="5"/>`;
    LO_OPT.forEach((k, i) => { const y = yb + 34 + i * 49; s += on(ALLS.filter((z) => z[k]), `<path d="${rr(X0 - 72, y - 23, W + 124, 46, 8)}" fill="${CREAM}" opacity=".62"/>`) + `<text x="${X0 - 42}" y="${y + 13}" style="font-family:Arial,sans-serif;font-size:36px;font-weight:800" fill="${BURNT}" text-anchor="middle">${i + 1}</text>`; });
    q.names.forEach((d, i) => { const x = X0 + i * cw + cw / 2; const y = yb - q.high[i] * lay; const k = `${P}-g${d}`;
      LO_OPT.forEach((o, j) => { const v = yb + 34 + j * 49; const q = x - 34; s += SHOPS[d][o] ? disc(q, v, 18, BRASS, ` stroke="${BURNT}" stroke-width="3"`) + tick(q, v, 8, BURNT, 5) : disc(q, v, 16, BURNT) + cross(q, v, 6, '#E6C894', 4); });
      // a peg that fails a ticked condition lies down until its head touches the wood
      const bad = ALLS.filter((z) => LO_OPT.some((o) => z[o] && !SHOPS[d][o])); const good = ALLS.filter((z) => !bad.includes(z)); const now = isNow(LO_OPT, bad, s0); const px = r1(x - 34); const T = 100; const R = 34; const A = 70.1;
      css.push(`.${k}{transform-origin:${px}px ${y}px}.${k}t{transform-origin:${px}px ${y - T}px}`); if (bad.length) css.push(`${rulesOf(LO_OPT, bad).map((z) => `${z}>svg .${k}`).join(',')}{transform:rotate(${A}deg)}${rulesOf(LO_OPT, bad).map((z) => `${z}>svg .${k}t`).join(',')}{transform:rotate(-${A}deg)}`);
      const letter = `<g class="${P}-go ${k}t"${now ? ` transform="rotate(-${A} ${px} ${y - T})"` : ''}><text x="${px}" y="${y - T + 14}" style="font-family:Arial,sans-serif;font-size:40px;font-weight:800" fill="${BURNT}" text-anchor="middle">${d}</text></g>`;
      s += `<g class="${P}-go ${k}"${now ? ` transform="rotate(${A} ${px} ${y})"` : ''}><path d="M${px - 7} ${y}v-${T - 20}h14v${T - 20}z" fill="${WOOD[1]}" stroke="${WALNUT}" stroke-width="3"/>` + on(good, head(px, y - T, R, MUSTARD, 0), ` data-up="${d}"`) + on(bad, head(px, y - T, R, SOFT, 0), ` data-down="${d}"`) + letter + '</g>'; }); });
  // the answer
  const y1 = 1562; s += box(c, 60, y1, 1080, 128, FELTD, 18) + each(on, ALLS, (q) => holding(q).join(' '), (v) => { const n = v.split(' ').length; return num(c, 92, y1 + 98, n, { size: 100, fill: MUSTARD }) + one(c, 224, y1 + 58, t.held[s2(l, n, 0, 1)], 330, { size: 40, weight: 800 }) + one(c, 224, y1 + 104, t.of, 260, { size: 36, weight: 600, fill: SOFT }); }, (v) => ` data-held="${v.replace(/ /g, '')}"`) + each(on, ALLS, (q) => LO_OPT.filter((k) => q[k]).length, (n) => num(c, 620, y1 + 84, `${n}/4`, { size: 62 }) + one(c, 748, y1 + 82, t.on[s2(l, n, 0, 1)], 390, { size: 36, weight: 600 }), (n) => ` data-ticked="${n}"`);
  // the layers left aside
  const y2 = 1716; s += one(c, 60, y2 + 26, t.off, 1080, { size: 34, weight: 600, fill: SOFT }) + t.layers.map((w, i) => { const x = 60 + i * 366; return box(c, x, y2 + 48, 348, 56, 'none', 8, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="6 8"`) + mid(c, x + 174, y2 + 88, w, 330, { size: 34, weight: 600 }); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. the same field, read on the flat map ───────────────────────────────
export function plate10(t, rtl, k0 = FL_DEF) {
  const c = ctx(rtl); const P = 'pr5'; const H = 1496; const css = [base(P)]; const on = picker(P, css, k0); let s = bench(c, t, H, P); const l = t.l; const Y = (lat) => 300 + (37.5 - lat) * 53; const rx = 96; const cx = 822; const cy = 700; const A = 400;
  // a brass rule graduated in degrees of latitude
  s += box(c, rx - 26, 236, 52, 942, BRASS, 8, ` stroke="${BRASSD}" stroke-width="4"`) + `<path d="${span(22, 37).map((d) => { const w = d % 5 ? 16 : 30; return `M${c.X(rx - 26)} ${r1(Y(d))}h${c.rtl ? -w : w}`; }).join('')}" stroke="${BURNT}" stroke-width="4"/>` + one(c, 140, 268, t.north, 200, { size: 34, weight: 700, fill: SOFT }) + one(c, 140, 1170, t.south, 200, { size: 34, weight: 700, fill: SOFT });
  FL_OPT.forEach((k) => { const y = Y(LAT[k]); const ly = y + (k === 'annaba' ? 22 : k === 'alger' ? 88 : 0); const W = 384; const z = l === 'ar' ? 34 : 38;
    s += line(`M${c.X(rx + 14)} ${r1(y)}L${c.X(168)} ${r1(ly)}`, CREAM, 4) + on(k, slab(P, c, 168, ly - 36, W, 80, 0) + one(c, 186, ly - 2 + 14, CITY[l][k], 260, { size: z, weight: 800, fill: BURNT }) + num(c, 168 + W - 12, ly + 13, `${dec(l, flat(k).lat)}°`, { size: 32, weight: 700, fill: WALNUT, anchor: 'end' }) + line(`M${c.X(168 + W)} ${r1(ly + 4)}L${c.X(cx - A / 2)} ${cy}`, CREAM, 4), ` data-town="${k}"`) + on(FL_OPT.filter((o) => o !== k), one(c, 186, ly + 12, CITY[l][k], 260, { size: z - 2, weight: 600, fill: SOFT }) + num(c, 168 + W - 12, ly + 12, `${dec(l, flat(k).lat)}°`, { size: 32, weight: 600, fill: SOFT, anchor: 'end' })) + disc(c.X(rx + 8), y, 11, CORAL, ` stroke="${BURNT}" stroke-width="3"`); });
  // the square read on the flat map, cut in dark wood, then the real one on top of it, always the same
  s += FL_OPT.map((k) => { const w = A * flat(k).side; const x = c.X(cx) - w / 2; return on(k, settle(P, plate(P, rr(x, cy - w / 2, w, w, 8), 3, 14, 5)) + line(`M${r1(x)} ${r1(cy - w / 2 - 26)}h${r1(w)}m0-12v24m-${r1(w)}-24v24`, CORAL, 6), ` data-side="${flat(k).side.toFixed(3)}"`); }).join('') + plate(P, rr(c.X(cx) - A / 2, cy - A / 2, A, A, 6), 0, 12, 5) + drop(P, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => head(c.X(cx) + a * (A / 2 - 30), cy + b * (A / 2 - 30), 13, BRASS)).join(''), 0.3) + mid(c, cx, cy + 6, l === 'ar' ? `${TRUE_HA} هكتارات` : `${TRUE_HA} ha`, 380, { size: 76, weight: 800, fill: BURNT }) + mid(c, cx, cy + 66, t.real, 360, { size: 38, weight: 600, fill: WALNUT }) + mid(c, cx, cy - 296, t.read, 520, { size: 38, weight: 700, fill: '#FF9A85' });
  // three numbers
  const y1 = 1206; const xs = [96, 500, 776]; s += box(c, 60, y1, 1080, 188, FELTD, 18) + FL_OPT.map((k) => { const q = flat(k); return on(k, num(c, xs[0], y1 + 104, dec(l, q.ha), { size: 92, fill: '#FF9A85' }) + num(c, xs[2], y1 + 104, `+${dec(l, q.pct)}${l === 'fr' ? ' ' : ''}%`, { size: 80, fill: MUSTARD }), ` data-ha="${q.ha}:${q.pct}"`); }).join('') + num(c, xs[1], y1 + 104, TRUE_HA, { size: 92 }) + t.cards.map((w, i) => one(c, xs[i], y1 + 156, w, [370, 260, 330][i], { size: 36, weight: 600, fill: SOFT })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const W3 = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const slider = (k, R) => (l) => { const q = W3(l)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const decimalesControls = slider('decimales', DE);
export const piquetsControls = slider('piquets', ZO);
export const quartiersControls = choice('quartiers', CO_OPT, CO_DEF);
export const locauxControls = (l) => { const q = W3(l).locaux; return { type: 'toggles', label: q.label, options: LO_OPT.map((v) => ({ value: v, label: q.options[v], on: LO_DEF[v] })), readout: q.say }; };
export const plateControls = choice('plate', FL_OPT, FL_DEF);
