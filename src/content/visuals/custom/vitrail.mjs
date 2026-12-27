// Bespoke animated figures for the 2027 post "Créer une visite virtuelle" (each piece of glass is a view; what makes the window is
// the lead that joins the pieces; pieces without lead are a box of pretty glass).
// One world: the stained-glass workshop. A pale light table shines through cobalt, ruby, emerald, amber and milk glass, held by thick
// black lead with small dots of solder; the coloured shadow that the light throws on the table is the signature. A glass cutter, a
// roll of lead, a soldering iron, chalk signs on the pieces that wait.
//  coverArt():  the cover; a leaded panel with one piece missing, away from the title.
//  plan():      reader-driven toggles (data-t-...: views taken): the plan of a flat as a leaded panel, and a shelf of loose pieces.
//  verre():     reader-driven range (data-v, the camera height typed): two triangles of glass, three strips on one scale.
//  finesse():   reader-driven choice (data-choice, the width of the picture): one motif in three finenesses, two bars of time.
//  sorte():     reader-driven choice (data-choice, the kind of tour): a column of seven panes that throw their light or not.
//  essais():    reader-driven range (data-v, people who give up): twenty-four rounds of glass and a band of hours.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, sg, words, VU, VU_DEF, plan as planOf, TRUEH, NICHE, ARM, HA, verre as verreOf,
  FI_OPT, FI_DEF, finesse as finesseOf, FIRST, CELL, cells, grade, KI_OPT, KI_DEF, QS, KN, sorte as sorteOf, PEOPLE, VISMIN, DAYH, GI, essais as essaisOf, dur,
} from './vitrail-strings.mjs';

export const STRINGS = DRAWN;

const TABLE = '#E9E3D9'; const TABLED = '#D3CABC'; const LIGHT = '#FBF8F1'; const INK = '#22242B'; const LEAD = '#25272E'; const LEADL = '#6C717C'; const TIN = '#BFC5CF'; const GREY = '#5E584F'; const CHALK = '#FFFFFF'; const WOOD = '#B4824F'; const WOODD = '#6B4424';
// glass: base, streak, bubble, a darker tone for words on the table
const G = { b: ['#2258C9', '#5C8BEF', '#143C94', '#143C94'], r: ['#C21F3A', '#EA5F72', '#8A1027', '#8A1027'], e: ['#0F8F60', '#4CC294', '#08603F', '#08603F'], a: ['#F0A422', '#FFD071', '#B96F05', '#8A4F00'], m: ['#F7F4EC', '#FFFFFF', '#D5CFC0', '#5E584F'] };
const onGlass = (k) => (k === 'a' || k === 'm' ? INK : CHALK);

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 600); return say(c, x, y, str, { size: 34, weight: 600, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: INK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const replay = (P, R, k, inner) => [['st', 'settle .7s cubic-bezier(.3,.8,.4,1)'], ['dw', 'draw 1s ease-in-out']].filter(([q]) => inner.includes(`${P}-${q}`)).map(([q, a]) => `${R.map((z) => `${z} .${k} .${P}-${q}`).join(',')}{animation:${P}-${a} both}`).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const KEYS = (P) => `@keyframes ${P}-settle{0%{transform:translate(8px,-26px) rotate(-3deg)}75%{transform:translate(0,3px)}100%{transform:none}}@keyframes ${P}-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes ${P}-pass{0%,100%{transform:translateX(-30px)}50%{transform:translateX(30px)}}@keyframes ${P}-shine{0%,100%{opacity:1}50%{opacity:.78}}@keyframes ${P}-beam{0%,100%{transform:translateX(0)}50%{transform:translateX(12px)}}@keyframes ${P}-run{to{stroke-dashoffset:-44}}`;

// ── glass and lead ────────────────────────────────────────────────────────
const patt = (P, ks) => ks.map((k) => `<pattern id="${P}-${k}" width="170" height="130" patternUnits="userSpaceOnUse"><path fill="${G[k][0]}" d="M0 0h170v130H0z"/><use href="#${P}-s" stroke="${G[k][1]}"/><use href="#${P}-u" stroke="${G[k][2]}"/></pattern>`).join('');
const DEFS = (P, ks, h = '') => `<path id="${P}-s" d="M-20 34q42-20 85 0t85 0 85 0M-20 100q42 16 85 0t85 0 85 0M20 66q40-10 74-2" fill="none" stroke-width="7" stroke-linecap="round" opacity=".5"/><path id="${P}-u" d="M44 82h.1M128 52h.1M96 116h.1M14 14h.1M152 88h.1" stroke-width="6" stroke-linecap="round" opacity=".55"/>${patt(P, ks)}<radialGradient id="${P}-t" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="${LIGHT}"/><stop offset=".6" stop-color="${TABLE}"/><stop offset="1" stop-color="${TABLED}"/></radialGradient>${h}`;
const poly = (c, pts, ox = 0, oy = 0) => `M${pts.map(([x, y]) => `${r1(c.X(ox + x))} ${r1(oy + y)}`).join('L')}z`;
// the coloured shadow of a piece on the light table: twice the same shape, pushed away from the light
const shade = (d, k, a = 1) => `<g fill="${G[k][0]}"><path d="${d}" transform="translate(-26 34)" opacity="${r1(0.2 * a * 10) / 10}"/><path d="${d}" transform="translate(-13 17)" opacity="${r1(0.3 * a * 10) / 10}"/></g>`;
const lead = (d, w = 13) => line(d, LEAD, w) + line(d, LEADL, w / 5);
const pane = (P, d, k, w = 13) => `<path d="${d}" fill="url(#${P}-${k})"/>${lead(d, w)}`;
const loose = (P, d, k) => `${shade(d, k)}<path d="${d}" fill="url(#${P}-${k})" stroke="${G[k][2]}" stroke-width="3" stroke-linejoin="round"/>`;
const solder = (P, x, y, r = 13, d = 0) => `<g class="${P}-mv" style="animation:${P}-shine 3.6s ease-in-out ${r1(d)}s infinite"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${TIN}" stroke="${LEAD}" stroke-width="4"/><circle cx="${r1(x - r / 3)}" cy="${r1(y - r / 3)}" r="${r1(r / 3.4)}" fill="#fff"/></g>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const qm = (c) => (c.rtl ? '؟' : '?');
// tools, small and flat, lying on the table
const cutter = (x, y, a, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${z})"><path d="M-9 0h18l5 118q-14 12-28 0z" fill="${WOOD}" stroke="${WOODD}" stroke-width="3"/><path d="M-8 0l3-34h10l3 34z" fill="${TIN}" stroke="${LEAD}" stroke-width="3"/><circle cy="-38" r="8" fill="${LEADL}" stroke="${LEAD}" stroke-width="3"/></g>`;
const iron = (x, y, a, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${z})"><path d="M-6 0L0-26 6 0v74H-6z" fill="${TIN}" stroke="${LEAD}" stroke-width="3" stroke-linejoin="round"/><path d="M-15 74h30l-4 92h-22z" fill="${WOOD}" stroke="${WOODD}" stroke-width="3" stroke-linejoin="round"/><path d="M0 166q4 40 40 46" fill="none" stroke="${LEAD}" stroke-width="6" stroke-linecap="round"/></g>`;
const roll = (x, y, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${z})" fill="none"><circle r="44" stroke="${LEAD}" stroke-width="11"/><circle r="28" stroke="${LEADL}" stroke-width="9"/><circle r="13" stroke="${LEAD}" stroke-width="8"/><path d="M44 0q6 46 70 48" stroke="${LEAD}" stroke-width="11" stroke-linecap="round"/></g>`;

// the strip of small panes under the title: another order in each figure
const strip = (c, P, y, seq) => { let x = 60; return seq.map(([k, w]) => { const d = poly(c, [[x, y], [x + w, y], [x + w - 6, y + 22], [x - 4, y + 22]]); x += w; return `<path d="${d}" fill="url(#${P}-${k})" stroke="${LEAD}" stroke-width="6" stroke-linejoin="round"/>`; }).join(''); };
const ground = (c, t, H, P, ks, seq, h) => open(H, t.title, t.alt) + `<defs>${DEFS(P, ks, h)}</defs><path fill="url(#${P}-t)" d="M0 0h1200v${H}H0z"/>` + one(c, 60, 92, t.title, 1080, { size: c.rtl ? 58 : 62, font: 'serif', weight: c.rtl ? 800 : 600 }) + one(c, 60, 148, t.header, 1080, { size: 36, weight: 600, fill: GREY }) + strip(c, P, 172, seq);
const foot = (c, H, note) => rect(c, 0, H - 74, 1200, 74, LEAD) + one(c, 60, H - 26, note, 1090, { size: 34, weight: 600, fill: '#EDE8DD' });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const ALLG = ['b', 'r', 'e', 'a', 'm'];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'vt0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' '));
  s += `<defs>${DEFS(P, ALLG)}</defs><path fill="url(#${P}-t)" d="M0 0h1200v${H}H0z"/>`;
  const PC = [['b', [[0, 0], [148, 0], [132, 126], [0, 150]]], ['a', [[148, 0], [320, 0], [320, 96], [132, 126]]], ['e', [[0, 150], [132, 126], [150, 262], [0, 286]]], ['?', [[132, 126], [320, 96], [320, 250], [150, 262]]], ['r', [[0, 286], [150, 262], [142, 420], [0, 420]]], ['m', [[150, 262], [320, 250], [320, 334], [146, 346]]], ['b', [[146, 346], [320, 334], [320, 420], [142, 420]]]];
  const ox = 832; const oy = 54; const D = PC.map(([k, p]) => [k, poly(c, p, ox, oy)]);
  s += D.filter(([k]) => k !== '?').map(([k, d]) => shade(d, k)).join('') + D.map(([k, d]) => (k === '?' ? `<path d="${d}" fill="${LIGHT}" opacity=".75"/>` : `<path d="${d}" fill="url(#${P}-${k})"/>`)).join('');
  s += `<g class="${P}-mv" style="animation:${P}-pass 8s ease-in-out infinite">${line(`M${c.X(ox + 60)} ${oy + 30}l-34 90M${c.X(ox + 250)} ${oy + 24}l-22 58M${c.X(ox + 80)} ${oy + 310}l-30 78`, '#fff', 12, ' opacity=".45"')}</g>` + D.map(([, d]) => lead(d, 15)).join('');
  s += [[148, 0], [132, 126], [150, 262], [146, 346], [0, 150], [0, 286], [320, 96], [320, 250], [320, 334], [142, 420]].map(([x, y], i) => solder(P, c.X(ox + x), oy + y, 12, i * 0.35)).join('');
  s += say(c, ox + 230, oy + 212, qm(c), { size: 92, weight: 800, fill: GREY, anchor: 'middle' });
  // the piece that nobody joined
  const lp = poly(c, [[132, 126], [320, 96], [320, 250], [150, 262]].map(([x, y]) => [x * 0.86, y * 0.86]), 706, 416); s += loose(P, lp, 'r') + iron(c.X(1118), 510, rtl ? -34 : 34, 0.72);
  s += one(c, 60, 96, t.eyebrow, 760, { size: 34, weight: 700, fill: GREY });
  const three = t.title.length > 2; t.title.forEach((l, i) => { s += one(c, 56, (three ? 212 : 250) + i * (three ? 112 : 132), l, 740, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  let x = 60; s += ['b', 'a', 'r', 'e'].map((k, i) => { const w = [90, 56, 74, 50][i]; const d = poly(c, [[x, 478], [x + w, 478], [x + w - 6, 498], [x - 4, 498]]); x += w; return `<path d="${d}" fill="url(#${P}-${k})" stroke="${LEAD}" stroke-width="6" stroke-linejoin="round"/>`; }).join('');
  s += one(c, 60, 548, t.subtitle[0], 700, { size: 38, weight: 700 }) + one(c, 60, 596, t.subtitle[1], 700, { size: 38, weight: 700, fill: G.r[3] }) + one(c, 60, 646, 'symloop.com', 300, { size: 32, weight: 700, fill: GREY });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the plan of a flat, one piece of glass per room ────────────────────
const RO = {
  ba: ['a', [[0, 14], [152, 0], [146, 370], [10, 356]], [76, 170]], sa: ['b', [[152, 0], [512, 0], [520, 300], [526, 362], [230, 367], [146, 370]], [334, 170]],
  cu: ['r', [[512, 0], [806, 0], [796, 306], [520, 300]], [660, 140]], c1: ['e', [[806, 0], [1080, 0], [1080, 312], [796, 306]], [940, 140]],
  co: ['a', [[520, 300], [796, 306], [1080, 312], [1080, 452], [838, 446], [532, 440], [526, 362]], [800, 372]], en: ['m', [[230, 367], [526, 362], [532, 440], [540, 760], [222, 760]], [380, 560]],
  c2: ['b', [[532, 440], [838, 446], [846, 760], [540, 760]], [690, 600]], sb: ['e', [[838, 446], [1080, 452], [1080, 760], [846, 760]], [962, 600]],
};
const DOOR = { ensa: [378, 365], enco: [529, 401], saba: [147, 316], cocu: [660, 303], coc1: [1036, 311], coc2: [686, 443], c2sb: [845, 706] };
export function plan(t, rtl, s0 = VU_DEF) {
  const c = ctx(rtl); const P = 'vt1'; const css = [base(P)]; const ALLS = states(VU); const Q = ALLS.map((q) => ({ q, r: planOf(q) })); const on = toggler(P, css, s0, VU); const l = t.l; const H = 1640; const ox = 60; const oy = 232;
  const when = (f) => Q.filter(f).map((z) => z.q); let s = ground(c, t, H, P, ALLG, [['b', 210], ['a', 90], ['r', 170], ['m', 120], ['e', 260], ['a', 80], ['b', 150]]);
  const D = Object.fromEntries(Object.entries(RO).map(([k, [, p]]) => [k, poly(c, p, ox, oy)]));
  const KS = Object.keys(RO); let sh = ''; let gl = ''; let lab = '';
  KS.forEach((k) => { const [g, , [x, y]] = RO[k]; const R = when((z) => z.r.reach.includes(k)); const W = when((z) => z.r.lost.includes(k)); const M = when((z) => z.r.miss.includes(k)); const X = ox + x; const Y = oy + y; const nm = (f) => mid(c, X, Y, t.name[k], k === 'ba' ? 152 : 260, { size: k === 'ba' ? 34 : 40, weight: 800, fill: f }); const sy = k === 'co' ? Y - 14 : Y + 56; const sx = k === 'co' ? X + 172 : X;
    const lit = `<circle cx="${c.X(sx)}" cy="${sy}" r="29" fill="${LIGHT}" stroke="${LEAD}" stroke-width="4"/>` + tick(c.X(sx) - 1, sy + 1, 14, INK, 7);
    sh += on(R, shade(D[k], g)); gl += on(R, `<g class="${P}-mv ${P}-st"><path d="${D[k]}" fill="url(#${P}-${g})"/></g>`, ` data-ok="${k}"`);
    lab += on(R, nm(onGlass(g)) + lit);
    if (k !== 'en') { lab += on(W, nm(GREY) + mid(c, sx, sy + 26, qm(c), 80, { size: 70, weight: 800, fill: G.r[3] }), ` data-hole="${k}"`) + on(M, nm(GREY) + line(`M${c.X(sx) - 20} ${sy}h40`, GREY, 7, ' stroke-dasharray="2 12"'), ` data-miss="${k}"`); } });
  const glass = KS.map((k) => `<path d="${D[k]}" fill="${LIGHT}" opacity=".7"/>`).join('');
  s += sh + glass + gl + `<g class="${P}-mv" style="animation:${P}-pass 9s ease-in-out infinite">${line(`M${c.X(ox + 210)} ${oy + 40}l-30 84M${c.X(ox + 590)} ${oy + 32}l-22 58M${c.X(ox + 270)} ${oy + 640}l-24 66M${c.X(ox + 1010)} ${oy + 640}l-24 70`, '#fff', 11, ' opacity=".5"')}</g>` + KS.map((k) => lead(D[k], 14)).join('') + lab;
  // a link: the lead runs across the wall, and a dot of solder holds it
  s += Object.entries(DOOR).map(([k, [x, y]], i) => { const a = k.slice(0, 2); const b = k.slice(2); const L = when((z) => z.r.reach.includes(a) && z.r.reach.includes(b)); const X = c.X(ox + x); const Y = oy + y; const v = k === 'enco' || k === 'saba' || k === 'c2sb'; const run = v ? `M${X - 44} ${Y}h88` : `M${X} ${Y - 44}v88`; return on(L, line(run, LEAD, 17) + `<path class="${P}-mv ${P}-dw" pathLength="1" d="${run}" fill="none" stroke="${TIN}" stroke-width="6" stroke-dasharray="1"/>` + solder(P, X, Y, 17, i * 0.4), ` data-link="${k}"`); }).join('');
  // the three signs, in the corner outside the flat
  s += [0, 1, 2].map((i) => { const y = oy + 474 + i * 92; const x = 74; const X = c.X(x); return (i === 0 ? `<circle cx="${X}" cy="${y - 12}" r="24" fill="${LIGHT}" stroke="${LEAD}" stroke-width="4"/>${tick(X - 1, y - 11, 12, INK, 6)}` : i === 1 ? mid(c, x, y + 8, qm(c), 60, { size: 58, weight: 800, fill: G.r[3] }) : line(`M${X - 18} ${y - 12}h36`, GREY, 7, ' stroke-dasharray="2 11"')) + one(c, 112, y, t.key[i], 176, { size: 34, weight: 700 }); }).join('');
  // the shelf: pieces that were taken and that nothing joins
  const y1 = 1052; const any = when((z) => z.r.lost.length); const none = when((z) => !z.r.lost.length); const slot = ['cu', 'c1', 'c2', 'sb', 'ba'];
  s += on(any, one(c, 60, y1 + 24, t.wait, 1080, { size: 38, weight: 800, fill: G.r[3] })) + on(none, one(c, 60, y1 + 24, t.none, 1080, { size: 38, weight: 800, fill: G.e[3] }));
  slot.forEach((k, i) => { const x = 60 + i * 219; const g = RO[k][0]; const W = when((z) => z.r.lost.includes(k)); const d = poly(c, [[24, 6 + (i % 2) * 10], [186, 0], [178, 128], [14, 136 - (i % 3) * 8]], x, y1 + 58); s += `<path d="${d}" fill="none" stroke="${GREY}" stroke-width="3" stroke-dasharray="3 12" stroke-linecap="round" opacity=".7"/>` + on(W, `<g class="${P}-mv ${P}-st">${loose(P, d, g)}</g>` + mid(c, x + 100, y1 + 150, qm(c), 80, { size: 84, weight: 800, fill: onGlass(g) }) + mid(c, x + 100, y1 + 240, t.name[k], 214, { size: 36, weight: 800 }), ` data-lost="${k}"`); });
  // three counts
  const y2 = 1344; s += rect(c, 40, y2, 1120, 194, LIGHT, ` stroke="${LEAD}" stroke-width="9"`) + line(`M${c.X(413)} ${y2}v194M${c.X(786)} ${y2}v194`, LEAD, 9) + [[413, y2], [786, y2], [413, y2 + 194], [786, y2 + 194]].map(([x, y], i) => solder(P, c.X(x), y, 12, i * 0.5)).join('');
  [['taken', 226, INK], ['reach', 600, G.e[3]], ['lost', 974, G.r[3]]].forEach(([k, x, f], i) => { s += [...new Set(Q.map((z) => z.r[k].length))].map((n) => on(when((z) => z.r[k].length === n), num(c, x, y2 + 104, n, { size: 98, anchor: 'middle', fill: f }) + mid(c, x, y2 + 164, s2(l, n, ...t.cnt[i]), 360, { size: 36, weight: 700 }), ` data-${k}="${n}"`)).join(''); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. two triangles, three strips ────────────────────────────────────────
export function verre(t, rtl, v0 = HA.def) {
  const c = ctx(rtl); const P = 'vt2'; const css = [base(P)]; const KS = span(HA.min, HA.max, HA.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1550; const K = 4.2; const KY = 2.1; const x0 = 74; const yf = 640; const cm = (v) => `${nf(l, v)} ${t.cm}`; let s = ground(c, t, H, P, ALLG, [['a', 300], ['m', 60], ['b', 420], ['m', 60], ['r', 240]]);
  // the same angle: the ray from the typed height is parallel to the true one
  const tri = (h, w) => poly(c, [[0, -h * KY], [w * K, 0], [0, 0]], x0, yf); const dT = tri(TRUEH, NICHE);
  const under = (L) => KS.filter(L).map((h) => { const d = tri(h, verreOf(h).read); return on(h, shade(d, 'b') + `<path d="${d}" fill="url(#${P}-b)"/>${line(d, LEAD, 8)}`, ` data-tri="${h}"`); }).join('');
  s += shade(dT, 'a') + under((h) => h > TRUEH) + `<path d="${dT}" fill="url(#${P}-a)"/>` + lead(dT, 8) + under((h) => h < TRUEH).replace(/<g fill="[^"]*">.*?<\/g>/g, '');
  s += KS.map((h) => { const q = verreOf(h); return on(h, `<path class="${P}-mv ${P}-dw" pathLength="1" d="M${c.X(x0)} ${r1(yf - h * KY)}L${r1(c.X(x0 + q.read * K))} ${yf}" fill="none" stroke="${G.b[1]}" stroke-width="5" stroke-dasharray="1"/>`); }).join('') + line(`M${c.X(40)} ${yf}H${c.X(1160)}`, LEAD, 11) + solder(P, c.X(x0), yf - TRUEH * KY, 13) + solder(P, c.X(x0 + NICHE * K), yf, 13, 1) + roll(c.X(1056), 486, 0.84) + cutter(c.X(902), 470, rtl ? -62 : 62, 0.86);
  // the two heights, in the empty corner above the ray
  const hh = (y, k, w) => `<path d="${poly(c, [[0, 4], [46, 0], [44, 44], [2, 46]], 590, y - 38)}" fill="url(#${P}-${k})" stroke="${LEAD}" stroke-width="6" stroke-linejoin="round"/>` + one(c, 656, y, w, 300, { size: 38, weight: 700 });
  s += hh(286, 'a', t.th) + one(c, 1140, 286, cm(TRUEH), 230, { size: 48, weight: 800, anchor: 'end', fill: G.a[3] }) + hh(364, 'b', t.wh) + KS.map((h) => on(h, one(c, 1140, 364, cm(h), 230, { size: 48, weight: 800, anchor: 'end', fill: G.b[3] }), ` data-h="${h}"`)).join('');
  // three strips on the scale of the floor
  const y1 = 716; const bar = (y, w, k) => poly(c, [[0, 0], [w * K, 0], [w * K, 104], [0, 104]], x0, y); const wd = (y, k, a, b, o = '') => one(c, x0 + 28, y + 68, a, 520, { size: 42, weight: 800, fill: onGlass(k) }) + (b ? one(c, x0 + 820, y + 70, b, 330, { size: 52, weight: 800, anchor: 'end', fill: onGlass(k) }) : '') + o;
  const B1 = bar(y1, NICHE); const B2 = bar(y1 + 124, ARM); s += shade(B1, 'a') + pane(P, B1, 'a') + wd(y1, 'a', t.real, cm(NICHE)) + shade(B2, 'r') + pane(P, B2, 'r') + wd(y1 + 124, 'r', t.arm, cm(ARM));
  s += KS.map((h) => { const q = verreOf(h); const d = bar(y1 + 248, q.read); return on(h, shade(d, 'b') + `<g class="${P}-mv ${P}-st">${pane(P, d, 'b')}</g>` + wd(y1 + 248, 'b', t.read, cm(q.read)), ` data-read="${q.read}"`); }).join('');
  const xe = c.X(x0 + ARM * K); s += line(`M${xe} ${y1 - 22}V${y1 + 384}`, CHALK, 9) + line(`M${xe} ${y1 - 22}V${y1 + 384}`, G.r[2], 5, ' stroke-dasharray="4 14"');
  s += line(`M${c.X(x0)} ${y1 + 400}H${c.X(x0 + 250 * K)}`, GREY, 5) + `<path d="${span(0, 250, 25).map((v) => `M${r1(c.X(x0 + v * K))} ${y1 + 400}v${v % 50 ? 14 : 24}`).join('')}" stroke="${GREY}" stroke-width="5"/>` + span(0, 250, 50).map((v) => num(c, x0 + v * K, y1 + 462, v, { size: 34, weight: 700, anchor: v === 250 ? 'end' : v ? 'middle' : 'start', fill: GREY })).join('');
  // what the software says, what is true
  const y2 = 1224; const plate = (x, w, f) => rect(c, x, y2, w, 226, f, ` stroke="${LEAD}" stroke-width="9"`);
  s += plate(40, 690, LIGHT) + plate(746, 414, LIGHT) + one(c, 72, y2 + 52, t.soft, 350, { size: 36, weight: 700, fill: GREY }) + one(c, 778, y2 + 52, t.truth, 340, { size: 36, weight: 700, fill: GREY }) + one(c, 778, y2 + 120, t.yes, 270, { size: 48, weight: 800, fill: G.e[3] }) + tick(c.X(1108), y2 + 100, 22, G.e[0], 11) + unit(c, 778, y2 + 188, cm(NICHE - ARM), t.left, { size: 44, usize: 36 });
  s += KS.map((h) => { const q = verreOf(h); const w = q.err === 0 ? cm(0) : cm(Math.abs(q.err)); return on(h, one(c, 72, y2 + 120, q.fits ? t.yes : t.no, 440, { size: 48, weight: 800, fill: q.fits ? G.e[3] : G.r[3] }) + (q.fits ? tick(c.X(676), y2 + 100, 22, G.e[0], 11) : cross(c.X(676), y2 + 96, 20, G.r[0], 11)) + unit(c, 72, y2 + 188, cm(Math.abs(q.gap)), q.fits ? t.left : t.miss, { size: 44, usize: 36 }) + one(c, 698, y2 + 52, `${t.err === 'مقدار الخطأ' ? `${t.err}: ${w}` : `${w} ${t.err}`}`, 340, { size: 36, weight: 800, anchor: 'end', fill: q.err ? G.r[3] : G.e[3] }), ` data-err="${q.err}" data-gap="${q.gap}" data-fits="${+q.fits}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. one motif, three finenesses ────────────────────────────────────────
const ell = (u, v, cx, cy, rx, ry, a) => { const x = (u - cx) * Math.cos(a) + (v - cy) * Math.sin(a); const y = -(u - cx) * Math.sin(a) + (v - cy) * Math.cos(a); return (x / rx) ** 2 + (y / ry) ** 2 <= 1; };
const lemon = (u, v) => { if (ell(u, v, 0.36, 0.52, 0.09, 0.035, -0.5)) return 'm'; if (ell(u, v, 0.5, 0.6, 0.3, 0.215, -0.42) || ell(u, v, 0.785, 0.475, 0.06, 0.045, -0.42)) return ell(u, v, 0.46, 0.55, 0.3, 0.2, -0.42) || u > 0.74 ? 'a' : 'o'; if (ell(u, v, 0.3, 0.2, 0.21, 0.085, 0.42) || ell(u, v, 0.67, 0.2, 0.2, 0.075, -0.32)) return 'e'; if (Math.abs(u - (0.5 - (0.45 - v) * 0.1)) < 0.026 && v > 0.12 && v < 0.42) return 'w'; if (v > 0.86) return 'r'; return 'b'; };
const HUE = { b: 'url(#vt3-b)', m: G.m[0], a: 'url(#vt3-a)', o: '#D07F0B', e: 'url(#vt3-e)', w: WOODD, r: 'url(#vt3-r)' };
const mosaic = (n, X, Y, L) => { const z = L / n; const out = {}; for (let j = 0; j < n; j += 1) { let i = 0; while (i < n) { const k = lemon((i + 0.5) / n, (j + 0.5) / n); let e = i; while (e < n && lemon((e + 0.5) / n, (j + 0.5) / n) === k) e += 1; (out[k] ??= []).push(`M${i} ${j}h${e - i}v1h${i - e}z`); i = e; } } delete out.b; return `<g transform="translate(${X} ${Y}) scale(${Math.round(z * 1000) / 1000})">${Object.entries(out).map(([k, d]) => `<path d="${d.join('')}" fill="${HUE[k].startsWith('url') ? G[k][0] : HUE[k]}"/>`).join('')}<path d="${span(1, n - 1).map((i) => `M${i} 0v${n}M0 ${i}h${n}`).join('')}" stroke="${LEAD}" stroke-width="${[0.13, 0.13, 0.14][n / 12 - 1]}" fill="none"/></g>`; };
export function finesse(t, rtl, k0 = FI_DEF) {
  const c = ctx(rtl); const P = 'vt3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1550; const L = 564; const xw = 70; const X = c.RX(xw, L); const Y = 240; const f = (v) => nf(l, v); let s = ground(c, t, H, P, ALLG, [['e', 110], ['a', 330], ['e', 70], ['b', 380], ['m', 90], ['r', 100]], `<clipPath id="${P}-cl"><path d="M${X} ${Y}h${L}v${L}h-${L}z"/></clipPath>`);
  s += `<g opacity=".3"><path fill="${G.b[0]}" d="M${X - 34} ${Y + 44}h${L}v${L}h-${L}z"/></g><g opacity=".4"><path fill="${G.a[0]}" d="M${X + 90} ${Y + 200}h330v390h-330z" transform="translate(-34 44)"/></g><path fill="${G.b[0]}" d="M${X} ${Y}h${L}v${L}h-${L}z"/>`;
  s += FI_OPT.map((k) => on(k, mosaic(cells(k), X, Y, L), ` data-n="${cells(k)}"`)).join('') + `<g clip-path="url(#${P}-cl)"><g class="${P}-mv" style="animation:${P}-pass 7s ease-in-out infinite"><path d="M${X + 330} ${Y - 10}h70l-150 ${L + 20}h-70z" fill="#fff" opacity=".22"/></g></g>` + lead(`M${X} ${Y}h${L}v${L}h-${L}z`, 24) + [[0, 0], [L, 0], [0, L], [L, L]].map(([x, y], i) => solder(P, X + x, Y + y, 17, i * 0.6)).join('');
  // the counts beside the window
  const xr = 690; s += one(c, xr, 268, t.img, 450, { size: 34, weight: 700, fill: GREY }) + one(c, xr, 460, t.win, 450, { size: 36, weight: 700, fill: GREY }) + one(c, xr, 612, t.one, 450, { size: 36, weight: 700, fill: GREY }) + one(c, xr, 780, t.piece, 450, { size: 34, weight: 700, fill: GREY }) + line(`M${c.X(xr)} 346H${c.X(1140)}M${c.X(xr)} 496H${c.X(1140)}M${c.X(xr)} 716H${c.X(1140)}`, LEAD, 5);
  s += FI_OPT.map((k) => { const q = finesseOf(k); const g = grade(q.ratio); return on(k, num(c, xr, 324, `${f(q.w)} × ${f(q.h)}`, { size: 50 }) + num(c, xr, 418, f(q.px), { size: 72, fill: G.b[3] }) + num(c, xr, 572, f(q.ratio), { size: 72, fill: g ? G.e[3] : G.r[3] }) + one(c, xr + (g ? 62 : 62), 682, t.verdict[g], 390, { size: 40, weight: 800, fill: g ? G.e[3] : G.r[3] }) + (g ? tick(c.X(xr + 24), 668, 20, G.e[0], 10) : cross(c.X(xr + 24), 666, 18, G.r[0], 10)), ` data-px="${q.px}" data-ratio="${q.ratio}"`); }).join('');
  // two bars of time on one scale; the weight beside them
  const W = 1080; const max = finesseOf('12288').s; const y1 = 900; s += rect(c, 40, y1, 1120, 540, LIGHT, ` stroke="${LEAD}" stroke-width="9"`) + one(c, 72, y1 + 62, t.full, 640, { size: 40, weight: 800 });
  const sec = (v) => (l === 'ar' ? words.seAr(v) : `${f(v)} s`); const gl = (y, w, k) => { const w9 = Math.max(w, 16); const d = poly(c, [[0, 0], [w9, 0], [w9, 84], [0, 84]], 72, y); return `<path d="${d}" fill="url(#${P}-${k})" stroke="${LEAD}" stroke-width="8" stroke-linejoin="round"/>`; };
  const WB = W - 24; s += rect(c, 72, y1 + 96, WB, 84, TABLED, ' opacity=".6"') + rect(c, 72, y1 + 372, WB, 84, TABLED, ' opacity=".6"');
  s += FI_OPT.map((k) => { const q = finesseOf(k); return on(k, `<g class="${P}-mv ${P}-st">${gl(y1 + 96, (q.s / max) * WB, 'r')}</g>` + one(c, 72, y1 + 244, sec(q.s), 420, { size: 60, weight: 800, fill: G.r[3] }) + unit(c, 1128, y1 + 240, f(q.mb), t.mb, { size: 50, usize: 40, anchor: 'end' }) + unit(c, 1128, y1 + 62, f(q.mp), t.mp, { size: 40, usize: 36, anchor: 'end', fill: GREY }), ` data-mb="${q.mb}" data-s="${q.s}"`); }).join('');
  s += line(`M${c.X(60)} ${y1 + 276}H${c.X(1140)}`, LEAD, 5) + one(c, 72, y1 + 340, t.first, 800, { size: 40, weight: 800 }) + gl(y1 + 372, (FIRST.s / max) * WB, 'e') + one(c, 72, y1 + 512, sec(FIRST.s), 420, { size: 52, weight: 800, fill: G.e[3] }) + unit(c, 1128, y1 + 512, f(FIRST.mb), t.mb, { size: 50, usize: 40, anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a column of seven panes ────────────────────────────────────────────
export function sorte(t, rtl, k0 = KI_DEF) {
  const c = ctx(rtl); const P = 'vt4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1560; const y0 = 414; const h = 146; const CO = ['a', 'b', 'e', 'r', 'a', 'b', 'e'];
  let s = ground(c, t, H, P, ALLG, [['r', 90], ['b', 90], ['e', 90], ['a', 90], ['m', 360], ['a', 90], ['e', 90], ['b', 90], ['r', 90]], CO.slice(0, 4).map((k) => `<linearGradient id="${P}-f${k}" x1="${rtl ? 1 : 0}" x2="${rtl ? 0 : 1}"><stop offset="0" stop-color="${G[k][0]}" stop-opacity=".5"/><stop offset="1" stop-color="${G[k][0]}" stop-opacity="0"/></linearGradient>`).join(''));
  // the name of the kind, over the column
  s += rect(c, 40, 232, 1120, 146, LIGHT, ` stroke="${LEAD}" stroke-width="9"`) + KI_OPT.map((k) => { const n = sorteOf(k).yes.length; return on(k, one(c, 72, 322, KN[l][k], 700, { size: rtl ? 50 : 52, weight: 800, font: 'serif' }) + unit(c, 1128, 324, n, t.of, { size: 80, usize: 38, anchor: 'end', fill: G.e[3] }), ` data-yes="${n}"`); }).join('');
  QS.forEach((q, i) => { const y = y0 + i * h; const a = i % 2 ? 8 : -8; const d = poly(c, [[0, a], [236, -a], [236, h + a], [0, h - a]], 60, y); const g = CO[i]; const Y = KI_OPT.filter((k) => sorteOf(k).yes.includes(q)); const N = KI_OPT.filter((k) => !sorteOf(k).yes.includes(q)); const cx = c.X(178); const cy = y + h / 2;
    const beam = poly(c, [[236, 6], [1080, 24], [1080, h + 6], [236, h - 12]], 60, y);
    s += on(Y, `<g class="${P}-mv" style="animation:${P}-beam 6s ease-in-out ${r1(-i * 0.7)}s infinite"><path d="${beam}" fill="url(#${P}-f${g})"/></g><g class="${P}-mv ${P}-st"><path d="${d}" fill="url(#${P}-${g})"/></g><circle cx="${cx}" cy="${cy}" r="42" fill="${LIGHT}" stroke="${LEAD}" stroke-width="5"/>` + tick(cx - 1, cy + 2, 20, INK, 10) + one(c, 336, cy + 16, t.q[q], 800, { size: 46, weight: 800 }), ` data-ok="${q}"`);
    s += on(N, `<path d="${d}" fill="#4A4B52"/>` + line(`M${cx - 88} ${y + 34}q40-12 90-4M${cx - 28} ${y + h - 30}q50 10 100-4`, '#5F616A', 7) + cross(cx, cy, 20, '#E6E2DA', 9) + one(c, 336, cy + 16, t.q[q], 800, { size: 46, weight: 600, fill: GREY }), ` data-no="${q}"`); });
  s += QS.map((q, i) => { const y = y0 + i * h; const a = i % 2 ? 8 : -8; return lead(poly(c, [[0, a], [236, -a], [236, h + a], [0, h - a]], 60, y), 15); }).join('') + span(0, 7).map((i) => { const a = i % 2 ? 8 : -8; return solder(P, c.X(60), y0 + i * h + a, 13, i * 0.3) + solder(P, c.X(296), y0 + i * h - a, 13, i * 0.3 + 0.2); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. twenty-four rounds of glass ────────────────────────────────────────
export function essais(t, rtl, v0 = GI.def) {
  const c = ctx(rtl); const P = 'vt5'; const css = [base(P)]; const KS = span(GI.min, GI.max, GI.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1622; const CO = ['b', 'a', 'r', 'e'];
  let s = ground(c, t, H, P, ALLG, [['m', 70], ['r', 70], ['m', 70], ['a', 70], ['m', 70], ['e', 70], ['m', 70], ['b', 590]]);
  const disc = (x, y, r, k) => { const X = r1(c.X(x)); const e = `M${r1(X - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`; return `${shade(e, k)}<path d="${e}" fill="url(#${P}-${k})" stroke="${LEAD}" stroke-width="8"/>${line(`M${r1(X - r * 0.55)} ${r1(y - r * 0.2)}q${r1(r * 0.16)}-${r1(r * 0.38)} ${r1(r * 0.55)}-${r1(r * 0.42)}`, '#fff', 5, ' opacity=".75"')}`; };
  s += one(c, 60, 256, t.stay, 700, { size: 42, weight: 800, fill: G.e[3] });
  // a piece keeps its place on the table, or goes to the tray: the last one leaves first
  const y0 = 334; const seat = (i) => [122 + (i % 8) * 137 + (((i * 5) % 7) - 3) * 2, y0 + Math.floor(i / 8) * 128 + (((i * 3) % 5) - 2) * 4]; const yT = 768;
  s += rect(c, 40, yT - 52, 1120, 236, '#CFC5B4', ` stroke="${WOODD}" stroke-width="7" rx="10"`) + one(c, 72, yT + 2, t.out, 700, { size: 40, weight: 800, fill: G.r[3] }) + KS.map((v) => on(v, num(c, 1128, yT + 6, v, { size: 54, anchor: 'end', fill: G.r[3] }) + num(c, 1140, 262, PEOPLE - v, { size: 64, anchor: 'end', fill: G.e[3] }), ` data-out="${v}" data-left="${PEOPLE - v}"`)).join('');
  span(0, PEOPLE - 1).forEach((i) => { const [x, y] = seat(i); const k = CO[(i + Math.floor(i / 8)) % 4]; const j = PEOPLE - 1 - i; const A = KS.filter((v) => j >= v); const B = KS.filter((v) => j < v); const full = disc(x, y, 47, k) + tick(c.X(x) - 1, y + 4, 17, onGlass(k), 8);
    if (!B.length) { s += full; return; }
    s += on(A, full, ' data-stay="1"') + on(B, `<circle cx="${r1(c.X(x))}" cy="${y}" r="45" fill="none" stroke="${GREY}" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>`, ' data-gone="1"') + on(B, `<g class="${P}-mv ${P}-st"><circle cx="${r1(c.X(98 + (j % 9) * 125))}" cy="${yT + 54 + Math.floor(j / 9) * 82}" r="33" fill="${G[k][0]}" fill-opacity=".38" stroke="${LEAD}" stroke-width="5"/>${cross(c.X(98 + (j % 9) * 125), yT + 54 + Math.floor(j / 9) * 82, 11, INK, 6)}</g>`); });
  // the band of hours: one segment per visit, four visits in a day of six hours
  const y1 = 1072; const W = 1080; const per = (DAYH * 60) / VISMIN; const nd = PEOPLE / per; const dw = W / nd; const sw = dw / per;
  s += span(0, PEOPLE - 1).map((i) => { const x = 60 + i * sw; const A = KS.filter((v) => PEOPLE - v > i); const k = CO[Math.floor(i / per) % 4]; const d = poly(c, [[0, 0], [sw, 0], [sw, 116], [0, 116]], x, y1 + 40); const lit = `<path d="${d}" fill="url(#${P}-${k})"/>`; return `<path d="${d}" fill="${TABLED}"/>` + (A.length === KS.length ? shade(d, k, 0.6) + lit : on(A, lit, ' data-seg="1"')) + line(d, LEAD, 4); }).join('') + span(0, nd - 1).map((i) => lead(poly(c, [[0, 0], [dw, 0], [dw, 116], [0, 116]], 60 + i * dw, y1 + 40), 12) + mid(c, 60 + (i + 0.5) * dw, y1 + 20, `${t.day} ${i + 1}`, 178, { size: 36, weight: 700, fill: GREY })).join('');
  s += pane(P, poly(c, [[0, 0], [45, 0], [45, 52], [0, 52]], 66, 972), 'b', 8) + one(c, 130, 1011, `${t.unit} = ${dur(l, VISMIN)}`, 900, { size: 38, weight: 700 });
  const y2 = 1286; s += rect(c, 40, y2, 1120, 216, LIGHT, ` stroke="${LEAD}" stroke-width="9"`) + KS.map((v) => { const q = essaisOf(v); const hw = dur(l, q.min); const ar = l === 'ar';
    return on(v, (ar ? one(c, 72, y2 + 88, words.viAr(q.left), 480, { size: 60, weight: 800, fill: G.e[3] }) : unit(c, 72, y2 + 92, q.left, s2(l, q.left, ...t.visits), { size: 84, usize: 46, fill: G.e[3] })) + one(c, 72, y2 + 174, hw, 640, { size: 56, weight: 800 }) + (ar ? one(c, 1128, y2 + 88, Number.isInteger(q.days) ? words.dyAr(q.days) : `${nf(l, q.days)} يوم`, 420, { size: 60, weight: 800, anchor: 'end', fill: G.b[3] }) : unit(c, 1128, y2 + 92, nf(l, q.days), s2(l, q.days, ...t.days), { size: 84, usize: 46, anchor: 'end', fill: G.b[3] })) + one(c, 1128, y2 + 170, ar ? `اليوم ${words.hAr(DAYH)}` : l === 'fr' ? `de ${DAYH} h` : `of ${DAYH} h`, 420, { size: 38, weight: 700, anchor: 'end', fill: GREY }), ` data-min="${q.min}" data-days="${q.days}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, opts, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: opts.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const planControls = (locale) => { const q = of(locale, 'plan'); return { type: 'toggles', label: q.label, options: VU.map((value) => ({ value, label: q.options[value], on: !!VU_DEF[value] })), readout: q.say }; };
export const verreControls = range('verre', HA);
export const finesseControls = choice('finesse', FI_OPT, FI_DEF);
export const sorteControls = choice('sorte', KI_OPT, KI_DEF);
export const essaisControls = range('essais', GI);
