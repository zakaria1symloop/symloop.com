// Bespoke animated figures for the 2027 post "Suivi consommation électrique" (a total cannot be managed, a share can).
// One world: water in an oasis, in warm daylight, painted flat like gouache. Earth walls smoothed by hand, the pale comb that shares
// out the water of a foggara, narrow channels of clear water with moving glints, a basin, a jar, garden plots, palms from above. The
// water stands for the electricity, and its width, its height or its surface is always computed from the figure it shows.
//  coverArt():  the cover; the comb, its channels and the gardens, away from the title.
//  nuit():      reader-driven range (data-v, power left on while closed): a wall section, two mouths, a basin and a jar, one scale.
//  peigne():    reader-driven toggles (data-t-...: sub-meters): the comb from above, six channels as wide as their share.
//  grilles():   reader-driven choice (data-choice, one value per day, hour, ten minutes, minute): a channel under a grating.
//  veille():    reader-driven choice (data-choice, one of four nights): the height of the water from 20:00 to 8:00.
//  niveaux():   reader-driven range (data-v, pieces made): one basin in section, two levels, expected and measured.
// A state never relies on colour alone: a letter, a sign, a hatch or a word goes with it. Animation is CSS only. A reader-driven state
// only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, pc, KW, NU, P_OPEN, OPEN_H, SHUT_H, OPEN_E, nuit as nuitOf, DEP, DK, LET, PE_OPT, PE_DEF, named, DN, GR_OPT, GR_DEF, LENG, WIN, load, slots, pas, SEE, HID, DAY_E, NB, NL, VE_OPT, VE_DEF, RUN, LET2, VW, veille as veilleOf, PCS, NI, FIX, METER, niveau, VERD, verdict,
} from './kesria-strings.mjs';

export const STRINGS = DRAWN;

const SAND = '#EBC893'; const SANDD = '#D9AE70'; const WALL = '#AF6638'; const WALLD = '#8C4C29'; const ROSE = '#DC9C7C'; const STONE = '#F6EAD0'; const STONED = '#D8C39A'; const INK = '#3B2013'; const DIM = '#6B4328'; const WHITE = '#FFFBF0'; const SHADE = '#6E3A1E';
const WATER = '#2FAFAE'; const DEEP = '#0F6E78'; const LIGHT = '#A9EBE0'; const MURK = '#A9AE94'; const LEAF = '#3F7A44'; const LEAFD = '#235232'; const PLOT = '#8FAE57'; const RED = '#A8331F';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// lines of a sentence, at most n; reported when one more would be needed
const para = (c, x, y, str, width, n, lead, o = {}) => { const per = chars(c, width, o.size || 34, o.weight || 500); const L = [[]]; String(str).split(' ').forEach((w) => { const cur = L[L.length - 1]; if (room([...cur, w].join(' ')) > per && cur.length) L.push([w]); else cur.push(w); }); if (L.length > n && globalThis.__optOver) globalThis.__optOver.push(`${L.length} lines>${n} | ${str}`); return L.map((q, i) => say(c, x, y + i * lead, q.join(' '), { size: 34, weight: 500, fill: INK, ...o })).join(''); };
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: INK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[${sel}="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const isNow = (opts, list, s0) => list.some((q) => opts.every((o) => !!q[o] === !!s0[o]));
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${rulesOf(opts, list).map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, isNow(opts, list, s0)); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── gouache ───────────────────────────────────────────────────────────────
// a rectangle whose edges wander a little, as if painted by hand; the seed makes it the same at every build
const rand = (seed) => { let a = seed * 7919 + 13; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; };
const edge = (R, dx, dy, k) => { const L = Math.hypot(dx, dy); const n = Math.max(1, Math.round(L / 170)); let d = ''; for (let i = 0; i < n; i += 1) { const j = (R() - 0.5) * 2 * k; const px = dx / n; const py = dy / n; d += `q${r1(px / 2 + (dy ? j : 0))} ${r1(py / 2 + (dx ? j : 0))} ${r1(px)} ${r1(py)}`; } return d; };
const rough = (x, y, w, h, k = 5) => { const R = rand(Math.round(x + y * 3 + w * 5 + h * 7) + 11); return `M${r1(x)} ${r1(y)}${edge(R, w, 0, k)}${edge(R, 0, h, k)}${edge(R, -w, 0, k)}${edge(R, 0, -h, k)}z`; };
const box = (c, x, y, w, h, fill, k = 5, extra = '') => `<path d="${rough(c.RX(x, w), y, w, h, k)}" fill="${fill}"${extra}/>`;
const slab = (c, x, y, w, h, fill, k = 5, d = 12) => box(c, x + 6, y + d, w, h, SHADE, k, ' opacity=".28"') + box(c, x, y, w, h, fill, k);
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-fl{to{stroke-dashoffset:-176}}@keyframes ${P}-up{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}@keyframes ${P}-lf{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}@keyframes ${P}-pl{0%,100%{opacity:.78}50%{opacity:1}}`;
// glints: short pale strokes that travel along a channel
const glint = (P, d, w = 5, sec = 3.4, o = 0.85) => `<path class="${P}-mv" style="animation:${P}-fl ${sec}s linear infinite" d="${d}" fill="none" stroke="${LIGHT}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="34 54" opacity="${o}"/>`;
const rise = (P, inner, d = 0) => mv(P, `up 1.3s ease-out ${d}s both`, inner);
// sand with wind ripples, earth with traces of a hand, a hatch for what is not known, the rows of a garden
const DEFS = (P) => `<pattern id="${P}-s" width="240" height="66" patternUnits="userSpaceOnUse"><path fill="${SAND}" d="M0 0h240v66H0z"/><path d="M0 14q60-16 120 0t120 0M-40 47q60-14 120 0t120 0 120 0" fill="none" stroke="${SANDD}" stroke-width="5" opacity=".42"/></pattern><pattern id="${P}-e" width="300" height="150" patternUnits="userSpaceOnUse"><path fill="${WALL}" d="M0 0h300v150H0z"/><path d="M20 34q80-22 150 4M190 96q60-20 100 2M40 118q50-14 96 0" fill="none" stroke="${ROSE}" stroke-width="13" stroke-linecap="round" opacity=".2"/></pattern><pattern id="${P}-m" width="26" height="26" patternUnits="userSpaceOnUse"><path fill="${MURK}" d="M0 0h26v26H0z"/><path d="M-4 30L30-4M-17 17L17-17M9 43L43 9" stroke="${DIM}" stroke-width="4" opacity=".5"/></pattern><pattern id="${P}-g" width="34" height="34" patternUnits="userSpaceOnUse"><path fill="${PLOT}" d="M0 0h34v34H0z"/><path d="M0 10q8-9 17 0t17 0M0 27q8-9 17 0t17 0" fill="none" stroke="${LEAF}" stroke-width="7"/></pattern><g id="${P}-p">${span(0, 8).map((i) => `<path transform="rotate(${i * 40})" d="M0 0q48-25 96 0-48 22-96 0z"/>`).join('')}</g>`;
// a palm from above: a star of nine leaves, its soft shadow towards the lower right
const palm = (P, x, y, k, turn = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k}) rotate(${turn})"><use href="#${P}-p" x="16" y="22" fill="${SHADE}" opacity=".3"/>${mv(P, `lf ${5 + (turn % 3)}s ease-in-out infinite`, `<use href="#${P}-p" fill="${LEAFD}"/><use href="#${P}-p" fill="${LEAF}" transform="rotate(20) scale(.74)"/><circle r="12" fill="${SAND}"/>`)}</g>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const mark = (x, y, L, fill, col, r = 24) => disc(x, y, r, fill, ` stroke="${INK}" stroke-width="3"`) + `<text x="${r1(x)}" y="${r1(y + r * 0.5)}" style="font-family:Arial,sans-serif;font-size:${Math.max(32, r1(r * 1.35))}px;font-weight:800" fill="${col}" text-anchor="middle">${L}</text>`;
const ground = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${DEFS(P)}</defs>` + rect(c, 0, 0, 1200, H, `url(#${P}-s)`) + box(c, -10, -20, 1220, 192, WHITE, 7) + one(c, 60, 86, t.title, 1080, { size: 58, weight: 800 }) + one(c, 60, 144, t.header, 1080, { size: 36, weight: 600, fill: DEEP });
const foot = (c, H, note) => box(c, -10, H - 78, 1220, 90, WALLD, 6) + one(c, 60, H - 26, note, 1080, { size: 34, weight: 700, fill: WHITE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ks0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${DEFS(P)}</defs>` + rect(c, 0, 0, 1200, H, WHITE) + box(c, 776, -20, 440, 710, `url(#${P}-s)`, 9);
  // the pool, the comb, six channels as wide as the shares of the figure "peigne", the gardens
  s += slab(c, 806, 34, 368, 118, `url(#${P}-e)`, 5) + box(c, 826, 52, 328, 100, WATER, 4) + [82, 116].map((y) => glint(P, `M${c.X(850)} ${y}H${c.X(1130)}`, 6)).join('');
  const k = 1.75; const gap = 26; let x = 990 - (100 * k + 5 * gap) / 2; const at = DK.map((d) => { const q = [x, DEP[d] * k]; x += DEP[d] * k + gap; return q; });
  s += box(c, 826, 396, 330, 260, `url(#${P}-g)`, 6); at.forEach(([a, w], i) => { const xx = c.X(a + w / 2); s += box(c, a - 5, 196, w + 10, 440, WALLD, 3) + box(c, a, 150, w, 480, WATER, 2) + (w > 40 ? [-w / 4, w / 4] : [0]).map((d, j) => glint(P, `M${r1(xx + d)} ${164 + j * 30}V622`, 5, 3 + i * 0.4)).join(''); });
  s += box(c, 806, 174, 368, 58, SHADE, 3, ' opacity=".25"') + at.map(([a], i) => (i ? box(c, a - gap, 150, gap, 72, STONE, 1) : box(c, 806, 150, a - 806, 72, STONE, 3))).join('') + box(c, x - gap, 150, 1174 - x + gap, 72, STONE, 3) + rect(c, 806, 150, 368, 16, STONE);
  s += [[846, 470, 0.62, 10], [1122, 560, 0.66, 23], [985, 520, 0.46, 5]].map(([a, b, q, r]) => palm(P, c.X(a), b, q, r)).join('');
  s += one(c, 60, 104, t.eyebrow, 690, { size: 32, weight: 700, fill: DEEP });
  t.title.forEach((l, i) => { s += one(c, 56, 222 + i * 112, l, 700, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 526, t.subtitle[0], 690, { size: 38, weight: 700 }) + one(c, 60, 576, t.subtitle[1], 690, { size: 38, weight: 700, fill: DEEP }) + one(c, 60, 636, 'symloop.com', 300, { size: 32, weight: 700, fill: DIM });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. a wall section, a basin and a jar ──────────────────────────────────
export function nuit(t, rtl, v0 = NU.def) {
  const c = ctx(rtl); const P = 'ks1'; const H = 1530; const css = [base(P)]; const KS = span(NU.min, NU.max); const on = ranger(P, css, v0); const l = t.l; let s = ground(c, t, H, P);
  // widths of the falling water: 8 px for a kW; surfaces of the stored water: 2.3 px² for a kWh, in both vessels
  const k = 8; const A = 2.3; const floor = 1090; const bw = 480; const jw = 280; const bh = (OPEN_E * A) / bw; const jh = (q) => (q.shut * A) / jw;
  s += box(c, -10, 196, 1220, 300, SHADE, 7, ' opacity=".3"') + box(c, -10, 184, 1220, 292, `url(#${P}-e)`, 8) + box(c, -10, 178, 1220, 24, ROSE, 6);
  const words = (x, a, h, p) => mid(c, x, 256, a, 500, { size: 42, weight: 800, fill: WHITE }) + mid(c, x, 306, `${nf(l, h)} ${t.hours}`, 500, { size: 36, weight: 600, fill: WHITE }) + p;
  const X1 = 330; const X2 = 880; const ow = P_OPEN * k;
  s += words(X1, t.open, OPEN_H, unit(c, X1, 386, nf(l, P_OPEN), 'kW', { size: 66, usize: 42, fill: WHITE, anchor: 'middle' })) + words(X2, t.shut, SHUT_H, '');
  // the basin of the opening hours
  s += slab(c, X1 - bw / 2 - 34, floor - 372, bw + 68, 414, `url(#${P}-e)`, 6) + rect(c, X1 - bw / 2, floor - 372, bw, 372, SHADE);
  s += box(c, X1 - ow / 2 - 14, 424, ow + 28, 34, SHADE, 2) + rise(P, rect(c, X1 - bw / 2, floor - bh, bw, bh, WATER) + rect(c, X1 - bw / 2, floor - bh, bw, 9, LIGHT)) + rect(c, X1 - ow / 2, 436, ow, floor - bh - 432, WATER, ` data-open="${ow}"`) + span(0, 3).map((i) => glint(P, `M${c.X(X1 - 60 + i * 40)} ${446 + i * 12}V${r1(floor - bh)}`, 6, 1.5 + i * 0.2)).join('');
  s += unit(c, X1, floor - 90, nf(l, OPEN_E), 'kWh', { size: 72, usize: 44, anchor: 'middle' });
  // the jar of the closed hours, cut open: straight inside, so that its height is its surface
  const jx = c.X(X2); const half = `M${jx - 1} 548h85q0 60 60 92q62 42 60 170q-2 170-34 322H${jx - 1}z`;
  s += `<ellipse cx="${jx + 40}" cy="${floor + 40}" rx="230" ry="26" fill="${SHADE}" opacity=".3"/>` + line(`M${jx - 96} 588q-150-10-130 150M${jx + 96} 588q150-10 130 150`, WALLD, 26) + `<path d="${half}" fill="${WALL}"/><path d="${half}" transform="matrix(-1 0 0 1 ${2 * jx} 0)" fill="${WALL}"/>` + `<path d="M${jx - 98} 552h196" stroke="${ROSE}" stroke-width="28" stroke-linecap="round"/>` + `<path d="M${jx - jw / 2} ${floor}V684q0-26 50-40h180q50 14 50 40V${floor}z" fill="${SHADE}"/>` ;
  s += KS.map((i) => { const q = nuitOf(i); const w = q.kw * k; const h = jh(q); const y = floor - h; const inside = h > 120; return on(i, rise(P, rect(c, X2 - jw / 2, y, jw, h, WATER) + rect(c, X2 - jw / 2, y, jw, Math.min(9, h / 2), LIGHT)) + rect(c, X2 - w / 2 - 10, 424, w + 20, 34, SHADE) + rect(c, X2 - w / 2, 436, w, y - 432, WATER) + (w > 12 ? glint(P, `M${jx} 446V${r1(y)}`, Math.min(6, w / 3), 1.5) : '') + unit(c, X2, 386, nf(l, q.kw), 'kW', { size: 66, usize: 42, fill: WHITE, anchor: 'middle' }) + (inside ? '' : box(c, X2 - 128, y - 92, 256, 72, STONE, 3)) + unit(c, X2, inside ? floor - 44 : y - 40, nf(l, q.shut), 'kWh', { size: 48, usize: 34, anchor: 'middle' }), ` data-kw="${q.kw}" data-w="${w}" data-shut="${q.shut}" data-h="${r1(h)}"`); }).join('');
  // the year as one channel, cut where the workshop closes
  const y1 = 1176; s += slab(c, 40, y1, 1120, 254, WHITE, 5) + KS.map((i) => { const q = nuitOf(i); const w = (1040 * q.shut) / q.total; return on(i, rect(c, 80, y1 + 170, 1040 - w, 54, WATER) + rect(c, 1120 - w, y1 + 170, w, 54, `url(#${P}-m)`) + line(`M${r1(c.X(1120 - w))} ${y1 + 158}v78`, INK, 5) + num(c, 80, y1 + 116, pc(l, q.pct), { size: 104, fill: RED }) + glint(P, `M${c.X(96)} ${y1 + 197}H${r1(c.X(1100 - w))}`, 5), ` data-pct="${q.pct}"`); }).join('') + para(c, 520, y1 + 74, t.year, 600, 2, 48, { size: 38, weight: 700 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the comb from above ────────────────────────────────────────────────
export function peigne(t, rtl, s0 = PE_DEF) {
  const c = ctx(rtl); const P = 'ks2'; const H = 1836; const css = [base(P)]; const ALLS = states(PE_OPT); const on = toggler(P, css, s0, PE_OPT); const l = t.l; let s = ground(c, t, H, P); const k = 8; const gap = 40; const x0 = 100;
  let x = x0; const at = Object.fromEntries(DK.map((d) => { const q = [x, DEP[d] * k]; x += DEP[d] * k + gap; return [d, q]; }));
  // the pool of the main meter
  s += slab(c, 60, 200, 1080, 170, `url(#${P}-e)`, 6) + box(c, 92, 226, 1016, 150, WATER, 4) + glint(P, `M${c.X(120)} 336H${c.X(1080)}`, 6) + glint(P, `M${c.X(160)} 248H${c.X(1080)}`, 6, 4.2) + mid(c, 600, 308, t.main, 900, { size: 50, weight: 800 });
  // the gardens, then the channels
  s += box(c, 60, 660, 1080, 270, SHADE, 6, ' opacity=".25"') + box(c, 60, 648, 1080, 270, `url(#${P}-g)`, 8);
  DK.forEach((d, i) => { const [a, w] = at[d]; const xx = c.X(a + w / 2); const yes = ALLS.filter((q) => q[d]); const no = ALLS.filter((q) => !q[d]); s += box(c, a - 10, 440, w + 20, 474, WALLD, 3);
    s += on(no, rect(c, a, 440, w, 468, `url(#${P}-m)`) + mark(xx, 560, '?', STONE, INK), ` data-off="${d}"`) + on(yes, rect(c, a, 440, w, 468, WATER, ` data-px="${w}"`) + (w > 90 ? [-w / 3, 0, w / 3] : [0]).map((q, j) => glint(P, `M${r1(xx + q)} ${456 + j * 26}V900`, 6, 2.6 + i * 0.3)).join('') + rect(c, a - 16, 540, w + 32, 40, STONE, ` stroke="${INK}" stroke-width="3"`) + mark(xx, 560, LET[d], WHITE, DEEP, 28), ` data-on="${d}"`); });
  // the comb itself: teeth between the openings
  s += box(c, 60, 384, 1080, 84, SHADE, 4, ' opacity=".3"') + rect(c, 92, 372, 1016, 78, WATER); let px = 60; DK.forEach((d) => { const [a, w] = at[d]; s += box(c, px, 366, a - px, 92, STONE, 2) + rect(c, px, 446, a - px, 12, STONED); px = a + w; }); s += box(c, px, 366, 1140 - px, 92, STONE, 2) + rect(c, px, 446, 1140 - px, 12, STONED);
  s += [[392, 716, 0.6, 4], [612, 846, 0.52, 21], [796, 720, 0.52, 11], [932, 850, 0.5, 30], [1120, 700, 0.56, 8], [72, 860, 0.5, 15]].map(([a, b, q, r]) => palm(P, c.X(a), b, q, r)).join('');
  // the table: a letter, a name, a share, a state
  const y0 = 966; s += slab(c, 40, y0, 1120, 510, WHITE, 5); DK.forEach((d, i) => { const y = y0 + 64 + i * 78; const yes = ALLS.filter((q) => q[d]); const no = ALLS.filter((q) => !q[d]); s += (i ? line(`M80 ${y - 50}h1040`, STONED, 3) : '') + one(c, 150, y + 6, DN[l][d], 540, { size: 42, weight: 700 }) + num(c, 800, y + 6, pc(l, DEP[d]), { size: 46, anchor: 'end' }) + on(yes, mark(c.X(104), y - 8, LET[d], WATER, INK, 26) + tick(c.X(852), y - 8, 12, LEAFD, 8) + one(c, 884, y + 6, t.yes, 240, { size: 38, weight: 800, fill: LEAFD })) + on(d === 'bureaux' ? ALLS.filter((q) => named(q) < 94) : no, mark(c.X(104), y - 8, '?', `url(#${P}-m)`, INK, 26) + one(c, 838, y + 6, t.no, 290, { size: 38, weight: 600, fill: DIM })) + (d === 'bureaux' ? on(ALLS.filter((q) => named(q) === 94), mark(c.X(104), y - 8, LET[d], STONE, INK, 26) + para(c, 838, y - 12, t.rest, 280, 2, 38, { size: 34, weight: 700, fill: DEEP })) : ''); });
  // the result
  const y1 = 1510; s += slab(c, 40, y1, 1120, 220, WHITE, 5) + each(on, ALLS, named, (a) => { const w = 10.4 * a; return num(c, 80, y1 + 92, pc(l, a), { size: 88, fill: DEEP }) + num(c, 1120, y1 + 92, pc(l, 100 - a), { size: 88, fill: RED, anchor: 'end' }) + (a ? rect(c, 80, y1 + 162, w, 40, WATER) : '') + rect(c, 80 + w, y1 + 162, 1040 - w, 40, `url(#${P}-m)`) + line(`M${r1(c.X(80 + w))} ${y1 + 154}v56`, INK, 5); }, (a) => ` data-named="${a}"`);
  s += one(c, 80, y1 + 142, t.a, 380, { size: 38, weight: 700 }) + one(c, 1120, y1 + 142, t.b, 380, { size: 38, weight: 700, anchor: 'end' }) + each(on, ALLS, (q) => PE_OPT.filter((d) => q[d]).length, (n) => num(c, 600, y1 + 92, n, { size: 72, anchor: 'middle' }) + mid(c, 600, y1 + 142, t.count[s2(l, n, 0, 1)], 330, { size: 36, weight: 700 }), (n) => ` data-count="${n}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. one channel under four gratings ────────────────────────────────────
export function grilles(t, rtl, k0 = GR_DEF) {
  const c = ctx(rtl); const P = 'ks3'; const H = 1614; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; let s = ground(c, t, H, P);
  const x0 = 80; const L = 1040; const px = L / (WIN[1] - WIN[0]); const X = (m) => x0 + (m - WIN[0]) * px; const cy = 474; const z = 11; // 11 px of width for a kW
  // a channel of varying width: the steps above, then back below, relative moves only
  const chan = (S) => { let up = ''; let dn = ''; const D = c.rtl ? -1 : 1; let h = null; const xs = c.X(S[0].x); S.forEach((q) => { const y = r1((q.kw * z) / 2); if (h === null) { up += `M${r1(xs)} ${r1(cy - y)}`; } else if (y !== h) up += `v${r1(h - y)}`; up += `h${r1(q.w * D)}`; h = y; }); up += `v${r1(2 * h)}`; [...S].reverse().forEach((q) => { const y = r1((q.kw * z) / 2); if (y !== h) dn += `v${r1(y - h)}`; dn += `h${r1(-q.w * D)}`; h = y; }); return `${up}${dn}z`; };
  const merge = (A) => A.reduce((R, q) => { const e = R[R.length - 1]; if (e && Math.abs(e.kw - q.kw) < 1e-9) e.w += q.w; else R.push({ ...q }); return R; }, []);
  const cut = (g) => { const S = slots(g).filter((q) => q.to > WIN[0] && q.from < WIN[1]).map((q) => { const a = Math.max(q.from, WIN[0]); const b = Math.min(q.to, WIN[1]); return { x: X(a), w: (b - a) * px, kw: q.kw }; }); return merge(S); };
  s += box(c, 40, 204, 1120, 552, SHADE, 6, ' opacity=".28"') + box(c, 40, 192, 1120, 552, `url(#${P}-e)`, 7) + rect(c, x0, 232, L, 472, '#D9AF75');
  GR_OPT.forEach((g) => { const n = LENG[g] === 1440 ? 1 : (WIN[1] - WIN[0]) / LENG[g]; const bw = { jour: 26, heure: 24, dix: 11, minute: 2.4 }[g]; const bars = span(0, n).map((i) => `M${r1(x0 + (L * i) / n - bw / 2)} 232h${bw}v472h-${bw}z`).join('');
    s += on(g, `<path d="${chan(cut(g))}" fill="${WATER}"/>` + glint(P, `M${c.X(x0)} ${cy}H${c.X(x0 + L)}`, 6, 3.2) + glint(P, `M${c.X(x0 + 30)} ${cy - 16}H${c.X(x0 + L)}`, 5, 4.4) + `<path d="${bars}" fill="${STONE}"${g === 'minute' ? ' opacity=".8"' : ` stroke="${STONED}" stroke-width="2"`}/>`, ` data-grid="${n}"`); });
  s += `<path d="${chan(cut('minute'))}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  // the highest average of the window, at the place where it is
  GR_OPT.forEach((g) => { const S = cut(g); const q = S.reduce((a, b) => (b.kw > a.kw ? b : a)); const h = (q.kw * z) / 2; const mx = c.X(q.x + q.w / 2); s += on(g, line(`M${r1(mx)} ${r1(cy - h + 8)}V${r1(cy + h - 8)}M${r1(mx - 12)} ${r1(cy - h + 20)}l12-14 12 14M${r1(mx - 12)} ${r1(cy + h - 20)}l12 14 12-14`, WHITE, 11) + line(`M${r1(mx)} ${r1(cy - h + 8)}V${r1(cy + h - 8)}M${r1(mx - 12)} ${r1(cy - h + 20)}l12-14 12 14M${r1(mx - 12)} ${r1(cy + h - 20)}l12 14 12-14`, RED, 6), ` data-px="${r1(q.kw * z)}"`); });
  const hh = (h) => (l === 'fr' ? `${h}\u00a0h` : `${h}:00`); s += [10, 11, 12].map((h, i) => num(c, x0 + (L * i) / 2, 804, hh(h), { size: 40, anchor: ['start', 'middle', 'end'][i] })).join('') + mid(c, 600, 856, t.real, 1060, { size: 34, weight: 600, fill: DIM });
  // the four gratings, small; the one in use has a frame and a tick
  GR_OPT.forEach((g, i) => { const x = 40 + i * 284; const n = { jour: 1, heure: 2, dix: 12, minute: 40 }[g]; s += box(c, x, 892, 268, 84, SHADE, 3) + rect(c, x + 10, 916, 248, 36, WATER) + `<path d="${span(0, n).map((q) => `M${r1(c.RX(x, 268) + 10 + (248 * q) / n)} 894v80`).join('')}" stroke="${STONE}" stroke-width="${n > 20 ? 2.5 : 8}"/>` + mid(c, x + 134, 1024, t.opt[g], 220, { size: 38, weight: 700 }) + on(g, `<path d="${rough(c.RX(x, 268) - 6, 886, 280, 96, 3)}" fill="none" stroke="${RED}" stroke-width="8"/>` + tick(c.X(x + 24), 1012, 12, RED, 8), ` data-pick="${g}"`); });
  const y1 = 1064; s += slab(c, 40, y1, 1120, 466, WHITE, 5) + GR_OPT.map((g) => { const q = pas(g); return on(g, num(c, 80, y1 + 104, nf(l, q.n), { size: 100, fill: DEEP }) + one(c, 80, y1 + 156, t.n[s2(l, q.n, 0, 1)], 460, { size: 38, weight: 700 }) + unit(c, 1120, y1 + 104, nf(l, q.top), 'kW', { size: 100, usize: 52, fill: RED, anchor: 'end' }) + `<g transform="translate(0 ${y1 + 240})">${one(c, 80, 0, t.see, 200, { size: 38, weight: 800, fill: LEAFD })}${para(c, 235, 0, SEE[l][g], 885, 1, 44, { size: 35, weight: 600 })}${one(c, 80, 70, t.hid, 200, { size: 38, weight: 800, fill: RED })}${para(c, 235, 70, HID[l][g], 885, 1, 44, { size: 35, weight: 600 })}</g>`, ` data-n="${q.n}" data-top="${q.top}"`); }).join('') + one(c, 1120, y1 + 156, t.top, 560, { size: 38, weight: 700, anchor: 'end' }) + rect(c, 80, y1 + 354, 1040, 6, STONED) + one(c, 80, y1 + 424, t.sum, 720, { size: 38, weight: 700 }) + unit(c, 1120, y1 + 426, nf(l, DAY_E), 'kWh', { size: 60, usize: 38, anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. four nights of water ───────────────────────────────────────────────
export function veille(t, rtl, k0 = VE_DEF) {
  const c = ctx(rtl); const P = 'ks4'; const H = 1610; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; let s = ground(c, t, H, P); const x0 = 100; const px = 1000 / NL; const bot = 868; const z = 25; // 25 px of height for a kW
  const D = c.rtl ? -1 : 1; const wave = (k, x, y, sx, sy) => { let d = `M${r1(x)} ${r1(y)}v-${r1(NB * sy)}`; let m = 0; RUN[k].forEach(([a, b, p]) => { d += `h${r1((a - m) * sx * D)}v-${r1(p * sy)}h${r1((b - a) * sx * D)}v${r1(p * sy)}`; m = b; }); return `${d}h${r1((NL - m) * sx * D)}v${r1(NB * sy)}z`; };
  // four small basins, each with its own water
  VE_OPT.forEach((k, i) => { const x = 40 + i * 284; const X = c.RX(x, 268); s += slab(c, x, 198, 268, 190, `url(#${P}-e)`, 4, 9) + rect(c, x + 16, 214, 236, 108, STONE) + `<path d="${wave(k, c.X(x + 16), 322, 236 / NL, 7)}" fill="${WATER}"/>` + mark(c.X(x + 36), 356, LET2[k], WHITE, INK, 22) + on(k, `<path d="${rough(X - 6, 192, 280, 202, 3)}" fill="none" stroke="${RED}" stroke-width="9"/>` + tick(c.X(x + 232), 358, 13, WHITE, 9), ` data-pick="${k}"`); });
  // the long channel in section, the walls of earth around it
  s += box(c, 40, 442, 1120, 480, SHADE, 6, ' opacity=".28"') + box(c, 40, 430, 1120, 480, `url(#${P}-e)`, 7) + box(c, 100, 462, 1000, bot - 462, STONE, 3) + `<path d="${[3, 6, 9, 12].map((v) => `M100 ${bot - v * z}h1000`).join('')}" stroke="${STONED}" stroke-width="3"/>` + [3, 6, 9, 12].map((v) => num(c, 92, bot - v * z + 12, v, { size: 34, weight: 700, fill: WHITE, anchor: 'end' })).join('');
  VE_OPT.forEach((k) => { s += on(k, rise(P, `<path d="${wave(k, c.X(x0), bot, px, z)}" fill="${WATER}"/>`) + mid(c, 600, 508, VW[l][k].nom, 900, { size: 46, weight: 800 }), ` data-night="${k}"`); });
  s += rect(c, x0, bot - NB * z, 1000, 5, LIGHT) + glint(P, `M${c.X(x0 + 10)} ${bot - 28}H${c.X(x0 + 990)}`, 6, 3.6) + glint(P, `M${c.X(x0 + 50)} ${bot - 50}H${c.X(x0 + 990)}`, 5, 4.6);
  const hh = (h) => (l === 'fr' ? `${h}\u00a0h` : `${h}:00`); s += [20, 22, 0, 2, 4, 6, 8].map((h, i) => num(c, x0 + (1000 * i) / 6, 966, hh(h), { size: 36, weight: 700, anchor: 'middle' })).join('') + line(span(0, 6).map((i) => `M${r1(100 + (1000 * i) / 6)} 892v26`).join(''), WHITE, 6);
  // what is counted, and what is asked
  const y1 = 1000; s += slab(c, 40, y1, 1120, 526, WHITE, 5) + VE_OPT.map((k) => { const q = veilleOf(k); const w = VW[l][k]; const row = (y, a, b, col) => one(c, 80, y, a, 320, { size: 36, weight: 800, fill: col }) + para(c, 410, y, b, 712, 2, 42, { size: 34, weight: 600 }); return on(k, num(c, 80, y1 + 92, nf(l, q.starts), { size: 84, fill: DEEP }) + one(c, 80, y1 + 140, t.starts[s2(l, q.starts, 0, 1)], 330, { size: 36, weight: 700 }) + num(c, 420, y1 + 92, nf(l, q.min), { size: 84, fill: DEEP }) + one(c, 420, y1 + 140, t.min[s2(l, q.min, 0, 1)], 420, { size: 36, weight: 700 }) + unit(c, 1120, y1 + 92, nf(l, q.kwh), 'kWh', { size: 84, usize: 44, fill: RED, anchor: 'end' }) + row(y1 + 222, t.see, w.voit, LEAFD) + row(y1 + 326, t.not, w.pas, RED) + row(y1 + 430, t.go, w.va, DEEP), ` data-stat="${q.starts}:${q.min}:${q.kwh}"`); }).join('') + one(c, 1120, y1 + 140, t.kwh, 300, { size: 36, weight: 700, anchor: 'end' }) + rect(c, 80, y1 + 166, 1040, 5, STONED);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one basin, two levels ──────────────────────────────────────────────
export function niveaux(t, rtl, v0 = NI.def) {
  const c = ctx(rtl); const P = 'ks5'; const H = 1716; const css = [base(P)]; const KS = span(NI.min, NI.max); const on = ranger(P, css, v0); const l = t.l; let s = ground(c, t, H, P); const bot = 1012; const z = 0.02; const w = 400; const xa = 130; const xb = 670; const Y = (v) => bot - v * z;
  s += box(c, 60, 254, 1080, 820, SHADE, 7, ' opacity=".28"') + box(c, 60, 242, 1080, 820, `url(#${P}-e)`, 8) + box(c, 60, 236, 1080, 24, ROSE, 6) + rect(c, xa, 350, w, bot - 350, STONE) + rect(c, xb, 350, w, bot - 350, STONE) + mid(c, xa + w / 2, 322, t.exp, 400, { size: 48, weight: 800, fill: WHITE }) + mid(c, xb + w / 2, 322, t.met, 400, { size: 48, weight: 800, fill: WHITE });
  s += line(span(1, 6).map((i) => `M530 ${Y(i * 5000)}h${i % 2 ? 24 : 140}`).join(''), WHITE, 5) + [10000, 20000, 30000].map((v) => `<path d="M${xa} ${Y(v)}h${w}M${xb} ${Y(v)}h${w}" stroke="${STONED}" stroke-width="3"/>` + num(c, 600, Y(v) - 12, nf(l, v), { size: 34, weight: 700, fill: WHITE, anchor: 'middle' })).join('');
  // measured: always the same
  s += rise(P, rect(c, xb, Y(METER), w, METER * z, WATER, ` data-meter="${METER * z}"`) + rect(c, xb, Y(METER), w, 9, LIGHT)) + glint(P, `M${c.X(xb + 16)} ${Y(METER) + 40}H${c.X(xb + w - 10)}`, 6, 3.4) + unit(c, xb + w / 2, 800, nf(l, METER), 'kWh', { size: 64, usize: 40, anchor: 'middle' });
  // expected: the fixed part below, the part of the pieces above
  s += KS.map((i) => { const q = niveau(i); const y = Y(q.exp); const m = Y(METER); const up = q.gap > 0; const X = c.X(xb + 70); const d = Math.abs(m - y);
    return on(i, rise(P, rect(c, xa, y, w, q.vari * z, WATER) + rect(c, xa, y, w, 9, LIGHT)) + glint(P, `M${c.X(xa + 16)} ${r1(y + 34)}H${c.X(xa + w - 10)}`, 6, 3.4) + unit(c, xa + w / 2, y + 88, nf(l, q.exp), 'kWh', { size: 60, usize: 38, anchor: 'middle' }) + mid(c, xa + w / 2, 714, `${t.vari} ${nf(l, q.vari)}`, 390, { size: 38, weight: 700 })
      + `<path d="M${c.RX(xb, w)} ${r1(y)}h${w}" stroke="${INK}" stroke-width="6" stroke-dasharray="16 12"/>` + (d > 12 ? line(`M${X} ${r1(y + (up ? -4 : 4))}V${r1(m + (up ? 6 : -6))}m-13 ${up ? 14 : -14}l13 ${up ? -14 : 14} 13 ${up ? 14 : -14}`, RED, 8) : ''), ` data-exp="${r1(q.exp * z)}" data-y="${r1(y)}"`); }).join('');
  s += rect(c, xa, Y(FIX), w, FIX * z, DEEP) + mid(c, xa + w / 2, 896, t.fix, 400, { size: 38, weight: 700, fill: WHITE }) + mid(c, xa + w / 2, 950, nf(l, FIX), 400, { size: 46, weight: 800, fill: WHITE });
  // the activity: one basket for a thousand pieces
  const basket = (x, y) => `<path d="M${r1(x)} ${y}h46l-7 34h-32z" fill="${WALLD}"/><path d="M${r1(x + 4)} ${y}q19-26 38 0z" fill="${RED}"/>`; const y0 = 1130; s += KS.map((i) => { const n = PCS[i]; const b = n / 1000; return on(i, num(c, 60, y0 + 36, nf(l, n), { size: 66 }) + span(0, b - 1).map((j) => basket(c.RX(340 + j * 50, 46), y0 - 2)).join(''), ` data-pcs="${n}" data-baskets="${b}"`); }).join('') + one(c, 60, y0 + 86, t.pcs, 420, { size: 36, weight: 700 }) + one(c, 1140, y0 + 86, t.crate, 560, { size: 34, weight: 600, anchor: 'end', fill: DIM });
  // the verdict: a sign, a word, a figure
  const y1 = 1256; s += slab(c, 40, y1, 1120, 366, WHITE, 5) + KS.map((i) => { const q = niveau(i); const v = verdict(q); const col = { less: LEAFD, more: RED, tie: DIM }[v]; const sg = q.gap > 0 ? '+' : '−'; return on(i, disc(c.X(120), y1 + 78, 40, col) + line(v === 'tie' ? `M${c.X(120) - 18} ${y1 + 70}h36m-36 17h36` : v === 'less' ? `M${c.X(120)} ${y1 + 56}v42m-16-16l16 16 16-16` : `M${c.X(120)} ${y1 + 100}v-42m-16 16l16-16 16 16`, WHITE, 8) + one(c, 188, y1 + 96, VERD[l][v], 900, { size: 56, weight: 800, fill: col }) + num(c, 80, y1 + 232, `${sg}${nf(l, q.abs)}`, { size: 92, fill: col }) + num(c, 600, y1 + 232, `${sg}${pc(l, q.pct)}`, { size: 80, fill: col, anchor: 'middle' }) + num(c, 1120, y1 + 232, nf(l, q.each), { size: 92, fill: DEEP, anchor: 'end' }), ` data-gap="${q.gap}" data-verdict="${v}"`); }).join('') + rect(c, 80, y1 + 134, 1040, 5, STONED) + one(c, 80, y1 + 294, 'kWh', 200, { size: 40, weight: 700 }) + one(c, 1120, y1 + 294, `kWh ${t.each}`, 420, { size: 40, weight: 700, anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── controls ──────────────────────────────────────────────────────────────
const lab = (l, k) => CONTROLS[l][k]; const opt = (l, k, keys) => keys.map((v) => ({ value: v, label: lab(l, k).options[v] }));
const range = (k, R) => (l) => ({ type: 'range', label: lab(l, k).label, min: R.min, max: R.max, step: R.step, default: R.def, format: lab(l, k).format, readout: lab(l, k).say });
const choice = (k, keys, def) => (l) => ({ type: 'choice', label: lab(l, k).label, options: opt(l, k, keys), default: def, readout: lab(l, k).say });
export const nuitControls = range('nuit', NU);
export const niveauxControls = range('niveaux', NI);
export const grillesControls = choice('grilles', GR_OPT, GR_DEF);
export const veilleControls = choice('veille', VE_OPT, VE_DEF);
export const peigneControls = (l) => ({ type: 'toggles', label: lab(l, 'peigne').label, options: PE_OPT.map((v) => ({ value: v, label: lab(l, 'peigne').options[v], on: PE_DEF[v] })), readout: lab(l, 'peigne').say });
