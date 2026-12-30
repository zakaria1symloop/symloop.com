// Bespoke animated figures for the 2027 post "Logiciel d'inventaire" (the day of the count: how many, counted by whom, can we
// believe it). One world: a building at night, painted in gouache. The depot is a façade and every bay is a window: a counted bay
// lights up, a bay being counted flickers, a bay nobody visited stays dark, a doubtful bay glows brick. Soft shapes with bowed
// edges, dry brush strokes, moon haze, rooftops, water tanks, laundry lines, curtains, small silhouettes with a torch.
//  coverArt():  the cover; the façade on the far side of the title, a torch walking behind the dark windows.
//  facade():    reader-driven choice (data-choice: how the depot is shared): 24 windows and what the evening total is worth.
//  douze():     reader-driven choice (data-choice: what "12" means): the close-up of one window, a shelf and a sheet.
//  photo():     reader-driven range (data-v, 6 to 15 h: time of the stock photo): a street, a gate, a truck, two containers.
//  second():    reader-driven toggles (data-t-...: four rules): two buildings, the first count and the second.
//  materiel():  reader-driven choice (data-choice: result of one object): the cutaway of four rooms of a school.
// A state never relies on colour alone: each one has a sign or a word. Coordinates are logical and mirrored for Arabic; numbers are
// drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 31 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, AISLES, BAYS, TOTAL, bay, FA_OPT, FA_DEF, PATHS, stateOf, onceN, twiceN, neverN, addedQ, lostQ, foundQ, DO_OPT, DO_DEF, SHEET, SHELF, realOf, doCalc, START, MOVES, COUNT_AT, PH, inPhoto, basket, photoQ, basketQ, SHELFQ, clock, RE_OPT, RE_DEF, RULE, ERRORS, again, caught, escaped, EQ_OPT, EQ_DEF, OBJECTS, howMany,
} from './inventaire-facade-strings.mjs';

export const STRINGS = DRAWN;

const DEEP = '#12143A'; const NIGHT = '#1D2052'; const DUSK = '#3B3470'; const FAR = '#2C2A60'; const WALL = '#6A6391'; const WALL2 = '#575080'; const SHADE = '#443E6B'; const LIGHT = '#8E86B4'; const PANE = '#171A44';
const AMBER = '#F4B04C'; const HONEY = '#FFDC94'; const RUST = '#A9651C'; const JADE = '#5CCB9F'; const MINT = '#BFEBD6'; const BRICK = '#DE7466'; const BLUSH = '#F8CDC2'; const MOON = '#F7EBCF'; const PAPER = '#F1E7D2'; const INK = '#1B1B42'; const SOFTINK = '#4A456F'; const PALE = '#CFC9E6';

const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? '0' : String(v); };
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, weight: 700, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .4s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { if (!conds.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on))); }; };
const states = (opts, test) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1]))).filter(test);

// ── gouache ───────────────────────────────────────────────────────────────
// a steady little disorder: every edge is a hand-made one and never moves between two renders
const wob = (a, b, j) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 2 * j; };
// a painted shape: the edges bow slightly, the corners are rounded by the brush
const soft = (c, p, fill, r = 7, j = 2, extra = '') => {
  const n = p.length; const q = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; const pt = ([x, y]) => `${r1(c.X(x))} ${r1(y)}`; let d = '';
  p.forEach((a, i) => { const b = p[(i + 1) % n]; const z = p[(i + 2) % n]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const M = Math.hypot(z[0] - b[0], z[1] - b[1]) || 1; const s = q(a, b, Math.min(0.45, r / L)); const e = q(b, a, Math.min(0.45, r / L)); const m = [(s[0] + e[0]) / 2 + wob(a[0], b[1], j), (s[1] + e[1]) / 2 + wob(b[0], a[1], j)]; const nx = q(b, z, Math.min(0.45, r / M)); d += `${i ? 'L' : 'M'}${pt(s)}Q${pt(m)} ${pt(e)}Q${pt(b)} ${pt(nx)}`; });
  return `<path d="${d}Z" fill="${fill}"${extra}/>`;
};
const block = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const box = (c, x, y, w, h, fill, r = 7, j = 2, extra = '') => soft(c, block(x, y, w, h), fill, r, j, extra);
const blob = (c, x, y, rx, ry, fill, j = 2, extra = '') => soft(c, span(0, 9).map((i) => { const a = (i * Math.PI) / 5; return [x + Math.cos(a) * rx + wob(i, rx, j), y + Math.sin(a) * ry + wob(rx, i, j)]; }), fill, Math.min(rx, ry) * 0.3, 1, extra);
// a stroke of the brush; and a wall covered with dry ones
const stroke = (c, pts, col, w = 5, extra = '') => `<path d="M${pts.map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const curve = (c, a, m, b, col, w = 4, extra = '') => `<path d="M${r1(c.X(a[0]))} ${r1(a[1])}Q${r1(c.X(m[0]))} ${r1(m[1])} ${r1(c.X(b[0]))} ${r1(b[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const wash = (c, x, y, w, h, col, n, op, seed = 1, th = 9) => `<path d="${span(1, n).map((i) => { const l = w * (0.12 + Math.abs(wob(i, seed, 0.22))); const a = x + 8 + Math.abs(wob(seed, i, 1)) * (w - l - 16); const b = y + 8 + Math.abs(wob(i, i + seed, 1)) * (h - 16); return `M${r1(c.X(a))} ${r1(b)}Q${r1(c.X(a + l / 2))} ${r1(b + wob(i, 2, 4))} ${r1(c.X(a + l))} ${r1(b + wob(i, 5, 3))}`; }).join('')}" fill="none" stroke="${col}" stroke-width="${th}" stroke-linecap="round" opacity="${op}"/>`;
// one sky per figure: deep above, violet haze near the roofs
const defs = (P) => `<defs><linearGradient id="${P}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NIGHT}"/><stop offset=".62" stop-color="${DUSK}"/><stop offset="1" stop-color="#5A4A80"/></linearGradient><radialGradient id="${P}-hz"><stop offset="0" stop-color="${MOON}" stop-opacity=".5"/><stop offset=".4" stop-color="${MOON}" stop-opacity=".16"/><stop offset="1" stop-color="${MOON}" stop-opacity="0"/></radialGradient><radialGradient id="${P}-gl"><stop offset="0" stop-color="${HONEY}" stop-opacity=".6"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient></defs>`;
const moon = (c, P, x, y, r) => `<circle cx="${r1(c.X(x))}" cy="${y}" r="${r * 3}" fill="url(#${P}-hz)" class="${P}-mv" style="animation:${P}-br 7s ease-in-out infinite"/>` + blob(c, x, y, r, r, MOON, 1) + blob(c, x + r * 0.3, y - r * 0.2, r * 0.22, r * 0.16, '#E2D2B0', 1) + blob(c, x - r * 0.3, y + r * 0.3, r * 0.15, r * 0.12, '#E2D2B0', 1);
const star = (c, P, x, y, i) => `<g class="${P}-mv" style="animation:${P}-tw ${3 + (i % 3)}s ease-in-out ${r1(-i * 0.7)}s infinite">${circle(c, x, y, 2.4 + (i % 2), { fill: MOON })}</g>`;
const stars = (c, P, x, y, w, h, n, seed = 1) => span(1, n).map((i) => star(c, P, x + Math.abs(wob(i, seed, 1)) * w, y + Math.abs(wob(seed, i, 1)) * h, i)).join('');
const halo = (c, P, x, y, r) => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r}" fill="url(#${P}-gl)"/>`;
const KEYS = (P, dir = 1) => `@keyframes ${P}-tw{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-br{0%,100%{opacity:.7}50%{opacity:1}}@keyframes ${P}-fl{0%,100%{opacity:1}18%{opacity:.62}26%{opacity:.95}44%{opacity:.55}60%{opacity:.9}74%{opacity:.7}}@keyframes ${P}-sw{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}@keyframes ${P}-go{0%,8%{transform:translateX(0)}42%,58%{transform:translateX(${dir * 100}%)}92%,100%{transform:translateX(0)}}@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
// someone with a torch; d is the side the torch points to, seen as a silhouette
const person = (c, x, y, h, d = 1, col = DEEP, beam = true) => { const u = h / 100; return (beam ? soft(c, [[x + d * 20 * u, y - 58 * u], [x + d * 118 * u, y - 100 * u], [x + d * 124 * u, y - 22 * u]], HONEY, 4, 1, ' opacity=".5"') : '') + blob(c, x, y - 87 * u, 11 * u, 12 * u, col, 0.6) + soft(c, [[x - 15 * u, y - 72 * u], [x + 15 * u, y - 72 * u], [x + 18 * u, y - 26 * u], [x + 13 * u, y], [x + 2 * u, y], [x, y - 24 * u], [x - 3 * u, y], [x - 14 * u, y], [x - 18 * u, y - 26 * u]], col, 5 * u, 0.6) + stroke(c, [[x + d * 9 * u, y - 64 * u], [x + d * 21 * u, y - 56 * u]], col, 8 * u) + (beam ? stroke(c, [[x + d * 18 * u, y - 57 * u], [x + d * 27 * u, y - 60 * u]], MOON, 6 * u) : ''); };
const tick = (c, x, y, s, col, w = 7) => { const d = c.rtl ? -1 : 1; return stroke(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
// what is on the shelves behind a window, seen against the light
const goods = (c, x, y, w, h, col, seed) => stroke(c, [[x + 4, y + h * 0.5], [x + w - 4, y + h * 0.5]], col, 4) + span(0, 2).map((i) => { const hh = h * (0.17 + Math.abs(wob(i, seed, 0.12))); return box(c, x + 8 + i * (w - 12) * 0.32, y + h * 0.5 - hh, w * 0.24, hh, col, 3, 1) + (wob(seed, i, 1) > -0.4 ? box(c, x + 8 + i * (w - 12) * 0.32, y + h - hh * 1.2, w * 0.25, hh * 1.2, col, 3, 1) : ''); }).join('');
const PANES = { once: [AMBER, '#D98F33'], twice: ['#E89B52', '#C97836'], never: [PANE, '#232658'], doubt: [BRICK, '#BC5548'], busy: [HONEY, '#E7B45C'], jade: [JADE, '#3FA880'] };
// one window: frame, pane, goods, sill
const pane = (c, x, y, w, h, st, seed) => { const [a, b] = PANES[st]; return box(c, x, y, w, h, a, 6, 1.6) + goods(c, x, y, w, h, b, seed) + (st === 'never' && seed % 3 === 0 ? soft(c, [[x + 2, y + 2], [x + w * 0.3, y + 2], [x + w * 0.16, y + h * 0.55], [x + w * 0.24, y + h - 3], [x + 2, y + h - 3]], '#373567', 4, 2) : ''); };
const frame = (c, x, y, w, h) => box(c, x - 8, y - 8, w + 16, h + 16, SHADE, 8, 1.6) + box(c, x - 13, y + h + 7, w + 26, 11, LIGHT, 5, 1.2);
const disc = (c, x, y, r, col) => blob(c, x, y, r, r, col, 0.8);
const badge = (c, x, y, st, r = 25) => (st === 'once' ? disc(c, x, y, r, MOON) + tick(c, x, y, r * 0.46, INK, 6) : st === 'jade' ? disc(c, x, y, r, INK) + tick(c, x, y, r * 0.46, MINT, 6) : st === 'twice' ? disc(c, x, y, r * 1.12, INK) + num(c, x, y + 12, '×2', { size: 34, fill: HONEY, anchor: 'middle' }) : st === 'doubt' ? disc(c, x, y, r, MOON) + num(c, x, y + 13, '?', { size: 38, fill: '#8E2F24', anchor: 'middle' }) : st === 'never' ? num(c, x, y + 14, '0', { size: 42, fill: '#A7A2CC', anchor: 'middle' }) : '');
// roofs, tanks, laundry
const tank = (c, x, y, s = 1, col = SHADE) => stroke(c, [[x - 18 * s, y], [x - 14 * s, y - 24 * s]], col, 5 * s) + stroke(c, [[x + 18 * s, y], [x + 14 * s, y - 24 * s]], col, 5 * s) + box(c, x - 25 * s, y - 68 * s, 50 * s, 46 * s, col, 8 * s, 1.4) + soft(c, [[x - 28 * s, y - 67 * s], [x, y - 84 * s], [x + 28 * s, y - 67 * s]], col, 4, 1) + stroke(c, [[x - 15 * s, y - 58 * s], [x - 15 * s, y - 32 * s]], LIGHT, 5 * s, ' opacity=".5"');
const laundry = (c, P, x1, x2, y, sag = 16) => { const at = (t) => [x1 + (x2 - x1) * t, y + sag * 4 * t * (1 - t)]; const cols = [PALE, BRICK, MOON, JADE, AMBER, PALE, MOON]; const n = Math.max(3, Math.min(7, Math.floor((x2 - x1) / 44))); return stroke(c, [[x1, y + 30], [x1, y - 6]], SHADE, 5) + stroke(c, [[x2, y + 30], [x2, y - 6]], SHADE, 5) + curve(c, [x1, y], [(x1 + x2) / 2, y + sag * 2], [x2, y], PALE, 2.5) + mv(P, 'sw 5s ease-in-out infinite', span(0, n - 1).map((i) => { const [x, b] = at((i + 0.7) / (n + 0.4)); const w = 21 + (i % 3) * 5; return i % 3 === 1 ? soft(c, [[x - w / 2, b], [x + w / 2, b], [x + w / 2 + 7, b + 13], [x + w / 2 - 2, b + 14], [x + w / 2 - 3, b + 32], [x - w / 2 + 3, b + 32], [x - w / 2 + 2, b + 14], [x - w / 2 - 7, b + 13]], cols[i], 3, 1) : box(c, x - w / 2, b, w, 27 + (i % 2) * 8, cols[i], 3, 1.6); }).join(''), 'transform-box:fill-box;transform-origin:50% 0'); };
const roofs = (c, x, w, y, seed, col = FAR) => span(0, Math.ceil(w / 90) - 1).map((i) => { const h = 60 + Math.abs(wob(i, seed, 70)); const a = x + i * 90; const ww = Math.min(96, x + w - a); return box(c, a, y - h, ww, h + 10, col, 5, 2) + (ww > 80 ? span(0, 1).map((k) => (wob(i + k, seed + 2, 1) > 0.1 ? box(c, a + 18 + k * 34, y - h + 20, 16, 20, k ? '#4C4684' : '#8C7450', 3, 1) : '')).join('') : ''); }).join('');
const panel = (c, P, y, h, clip = true) => { const id = `${P}-pn`; return `${clip ? `<clipPath id="${id}"><rect x="80" y="${y}" width="1040" height="${h}" rx="10"/></clipPath>` : ''}<rect x="80" y="${y}" width="1040" height="${h}" rx="10" fill="url(#${P}-sky)"/>`; };
const card = (c, x, y, w, h, col, extra = '') => box(c, x, y, w, h, col, 12, 2.4, extra);

const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 130, t.header, 1050, { size: 32, fill: PALE });
const done = (c, t, y, css, P) => `${one(c, 80, y, t.line1, 1050, { size: 35, fill: C.fg })}${one(c, 80, y + 50, t.foot, 1050, { size: 32, fill: C.fg70 })}<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'if0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P);
  s += rect(c, 0, 0, 1200, H, { fill: `url(#${P}-sky)`, stroke: 'none' });
  s += moon(c, P, 838, 150, 34) + stars(c, P, 790, 96, 380, 90, 9, 4);
  s += roofs(c, 776, 60, 690, 3, '#322F68');
  // the façade: four floors of four windows, a torch walking on the dark floor
  s += box(c, 812, 214, 420, 480, WALL, 6, 3) + box(c, 796, 204, 440, 24, LIGHT, 6, 2) + wash(c, 820, 236, 380, 420, WALL2, 30, 0.5, 5, 12) + wash(c, 820, 236, 380, 420, LIGHT, 12, 0.22, 9, 7);
  s += tank(c, 900, 206, 0.95, '#514A7C') + laundry(c, P, 960, 1156, 150, 14);
  const st = ['once', 'jade', 'once', 'once', 'never', 'never', 'never', 'never', 'once', 'doubt', 'once', 'jade', 'once', 'once', 'once', 'once'];
  const wx = (i) => 846 + (i % 4) * 92; const wy = (i) => 250 + Math.floor(i / 4) * 108; const w = 62; const h = 72;
  s += st.map((k, i) => (k === 'never' ? '' : halo(c, P, wx(i) + w / 2, wy(i) + h / 2, 74))).join('');
  s += st.map((k, i) => frame(c, wx(i), wy(i), w, h) + pane(c, wx(i), wy(i), w, h, k, i + 2)).join('');
  s += `<clipPath id="${P}-row">${span(4, 7).map((i) => rect(c, wx(i), wy(i), w, h, { stroke: 'none', fill: '#fff' })).join('')}</clipPath><g clip-path="url(#${P}-row)"><g class="${P}-mv" style="animation:${P}-walk 14s ease-in-out infinite">${person(c, 868, 430, 62, 1, '#06071C')}</g></g>`;
  s += st.map((k, i) => (k === 'never' || k === 'twice' ? '' : badge(c, wx(i) + w - 6, wy(i) + h - 4, k, 17))).join('');
  s += one(c, 60, 74, t.eyebrow, 640, { fill: PALE, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: MOON, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 230 + k * 140, l, 720, { size: t.titleSize, font: 'serif', fill: MOON }); });
  s += stroke(c, [[62, 430], [250, 427]], AMBER, 9) + stroke(c, [[276, 428], [330, 429]], JADE, 9);
  s += one(c, 60, 512, t.subtitle[0], 700, { size: 43, fill: MOON, weight: 400 }) + one(c, 60, 572, t.subtitle[1], 700, { size: 43, fill: HONEY, weight: 600 });
  return s + `<style>${KEYS(P)}@keyframes ${P}-walk{0%,6%{transform:translateX(0)}46%,54%{transform:translateX(${rtl ? -262 : 262}px)}94%,100%{transform:translateX(0)}}${calm(P)}</style></svg>`;
}

// ── 1. the façade: twenty-four windows ────────────────────────────────────
export function facade(t, rtl, k0 = FA_DEF) {
  const c = ctx(rtl); const P = 'iff'; const H = 1484; const L = rtl ? 'ar' : t.once === 'once' ? 'en' : 'fr'; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H) + defs(P) + panel(c, P, 166, 880);
  s += `<g clip-path="url(#${P}-pn)">` + stars(c, P, 100, 180, 1000, 100, 16, 3) + moon(c, P, 1040, 240, 36) + roofs(c, 80, 130, 1050, 7) + roofs(c, 1010, 130, 1050, 5);
  s += box(c, 170, 330, 866, 740, WALL, 6, 3) + box(c, 152, 314, 902, 28, LIGHT, 8, 2) + wash(c, 180, 350, 840, 690, WALL2, 70, 0.45, 5, 13) + wash(c, 180, 350, 840, 690, LIGHT, 26, 0.2, 11, 8);
  s += tank(c, 250, 316, 1.1, '#514A7C') + tank(c, 326, 316, 0.85, '#514A7C') + laundry(c, P, 470, 800, 256, 16) + stroke(c, [[900, 314], [900, 238]], SHADE, 5) + stroke(c, [[874, 252], [926, 244]], SHADE, 4) + stroke(c, [[882, 268], [918, 262]], SHADE, 4);
  // aisle A is the floor nearest to the door, aisle D the last one under the roof
  const w = 92; const h = 100; const X = (i) => 310 + (i % 6) * 118; const Y = (i) => 372 + (3 - Math.floor(i / 6)) * 146;
  AISLES.forEach((a, q) => { const y = Y(q * 6); s += box(c, 192, y + 8, 76, 84, PAPER, 8, 2) + num(c, 230, y + 68, a, { size: 52, fill: INK, anchor: 'middle' }); });
  span(0, BAYS - 1).forEach((i) => {
    const x = X(i); const y = Y(i); s += frame(c, x, y, w, h);
    ['once', 'twice', 'never', 'busy', 'doubt'].forEach((st) => {
      const ks = FA_OPT.filter((k) => stateOf(k, i) === st); if (!ks.length) return;
      const lit = (st === 'never' ? '' : halo(c, P, x + w / 2, y + h / 2, 92)) + pane(c, x, y, w, h, st, i + 1);
      s += on(ks, st === 'busy' ? mv(P, `fl ${2.6 + (i % 3) * 0.5}s linear infinite`, lit) + mv(P, `up ${3 + (i % 2)}s ease-in-out infinite`, person(c, x + 32, y + h - 2, 78, 1, INK)) : lit + badge(c, st === 'never' ? x + w / 2 : x + w - 14, st === 'never' ? y + h / 2 : y + h - 12, st), ` data-bay="${i}:${st}"`);
    });
  });
  // the door, and who stands in front of it
  s += box(c, 520, 946, 168, 110, SHADE, 8, 2) + box(c, 534, 958, 140, 100, DEEP, 6, 2) + halo(c, P, 604, 996, 62) + box(c, 578, 924, 52, 14, MOON, 5, 1);
  s += on('porte', span(0, 4).map((i) => mv(P, `up ${2.4 + i * 0.3}s ease-in-out infinite`, person(c, 420 + i * 82, 1040, 82, i % 2 ? -1 : 1, INK, i !== 2))).join('')) + on('feuilles', [300, 760, 900].map((x, i) => person(c, x, 1040, 82, 1, INK, false) + box(c, x + 12, 966, 34, 44, PAPER, 3, 1) + stroke(c, [[x + 19, 978], [x + 38, 978]], SOFTINK, 3) + stroke(c, [[x + 19, 990], [x + 34, 990]], SOFTINK, 3)).join('')) + on('onze', person(c, 790, 1040, 82, -1, INK, false) + box(c, 754, 972, 24, 38, JADE, 4, 1)) + on('soir', span(0, 5).map((i) => stroke(c, [[540, 972 + i * 14], [668, 972 + i * 14]], LIGHT, 4)).join('') + person(c, 760, 1040, 82, 1, INK, false));
  s += '</g>';
  // three counters, then the total of the evening
  [[80, AMBER, t.once, onceN, INK], [433, BRICK, t.twice, twiceN, INK], [786, SHADE, null, neverN, MOON]].forEach(([x, col, label, f, ink], j) => {
    s += card(c, x, 1070, 334, 112, col);
    [...new Set(FA_OPT.map(f))].forEach((v) => { s += on(FA_OPT.filter((k) => f(k) === v), num(c, x + 76, 1151, String(v), { size: 76, fill: ink, anchor: 'middle' }), ` data-n${j}="${v}"`); });
    if (label) s += one(c, x + 140, 1140, label, 188, { size: 38, fill: ink, weight: 600 }); else [...new Set(Object.values(t.never))].forEach((v) => { s += on(FA_OPT.filter((k) => t.never[k] === v), one(c, x + 132, 1140, v, 196, { size: 36, fill: ink, weight: 600 })); });
  });
  s += card(c, 80, 1206, 1040, 164, PAPER);
  s += one(c, 116, 1264, t.sumL, 330, { size: 36, fill: SOFTINK, weight: 600 }) + one(c, 1084, 1264, `${t.expL} : ${nf(L, TOTAL)}`.replace(' :', L === 'fr' ? ' :' : ':'), 420, { size: 36, fill: SOFTINK, weight: 600, anchor: 'end' });
  FA_OPT.forEach((k) => { s += on(k, num(c, 590, 1270, nf(L, foundQ(k)), { size: 62, fill: INK, anchor: 'middle' }) + one(c, 116, 1336, t.verdict[k], 980, { size: 40, font: 'serif', fill: INK, weight: 600 }), ` data-sum="${foundQ(k)}"`); });
  return s + done(c, t, 1424, css, P);
}

// ── 2. one window, close up ───────────────────────────────────────────────
export function douze(t, rtl, k0 = DO_DEF) {
  const c = ctx(rtl); const P = 'ifd'; const H = 1452; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H) + defs(P) + panel(c, P, 166, 660);
  s += `<g clip-path="url(#${P}-pn)">` + box(c, 60, 150, 1080, 700, WALL, 4, 2) + wash(c, 80, 170, 1040, 640, WALL2, 46, 0.5, 4, 20) + wash(c, 80, 170, 1040, 640, LIGHT, 22, 0.2, 8, 12);
  // the open window: its frame, the lit room, the curtain, the shelf
  s += halo(c, P, 730, 480, 520) + box(c, 384, 196, 700, 560, SHADE, 12, 3) + box(c, 404, 216, 660, 520, HONEY, 8, 3) + wash(c, 414, 226, 640, 500, AMBER, 26, 0.35, 3, 22) + box(c, 360, 752, 748, 30, LIGHT, 9, 3);
  [404, 566, 728].forEach((y) => { s += box(c, 412, y - 8, 644, 16, RUST, 5, 2); });
  s += mv(P, 'sw 7s ease-in-out infinite', soft(c, [[1010, 210], [1070, 210], [1070, 700], [1040, 716], [1020, 560], [1030, 400]], BRICK, 18, 4) + stroke(c, [[1050, 230], [1046, 440], [1056, 680]], '#B95A4D', 6), 'transform-box:fill-box;transform-origin:50% 0');
  // twelve places on two shelves; loose pieces on the third
  const cell = (i) => [430 + (i % 6) * 94, i < 6 ? 312 : 474];
  const carton = (x, y) => box(c, x, y, 84, 84, '#B9803F', 5, 1.8) + box(c, x + 34, y + 2, 16, 80, '#E0B777', 3, 1) + num(c, x + 42, y + 57, '10', { size: 33, fill: INK, anchor: 'middle' });
  const breaker = (x, y) => box(c, x, y, 30, 58, MOON, 5, 1) + box(c, x + 9, y + 12, 12, 20, INK, 3, 0.6) + stroke(c, [[x + 8, y + 46], [x + 22, y + 46]], SOFTINK, 4);
  const opened = (x, y) => soft(c, [[x - 10, y + 16], [x + 4, y + 26], [x + 80, y + 26], [x + 94, y + 16], [x + 84, y + 34], [x, y + 34]], '#E0B777', 3, 1) + span(0, 3).map((i) => box(c, x + 8 + i * 18, y + 2, 14, 40, MOON, 3, 0.8) + box(c, x + 12 + i * 18, y + 10, 6, 12, INK, 2, 0.4)).join('') + box(c, x, y + 32, 84, 52, '#9A6830', 5, 1.8);
  DO_OPT.forEach((k) => {
    const { c: n, p } = SHELF[k]; const isOpen = k === 'ouvert'; let g = span(0, n - 1).filter((i) => i < n).map((i) => { const [x, y] = cell(i); return carton(x, y).replace('<path', '<path data-carton="1"'); }).join('');
    if (isOpen) { const [x, y] = cell(n); g += opened(x, y); } else g += span(0, p - 1).filter((i) => i < p).map((i) => breaker(512 + i * 41, 662).replace('<path', '<path data-piece="1"')).join('');
    s += on(k, g, ` data-shelf="${k}"`);
  });
  // the sheet pinned on the wall, and the counter with the torch
  s += mv(P, 'sw 6s ease-in-out infinite', soft(c, [[112, 236], [334, 226], [342, 492], [120, 502]], PAPER, 6, 3) + disc(c, 226, 244, 11, BRICK) + one(c, 226, 304, t.sheet, 210, { size: 36, fill: SOFTINK, anchor: 'middle', weight: 600 }) + num(c, 226, 438, String(SHEET), { size: 130, fill: INK, anchor: 'middle' }) + stroke(c, [[150, 466], [300, 462]], SOFTINK, 4), 'transform-box:fill-box;transform-origin:50% 0');
  s += person(c, 206, 822, 270, 1, INK) + '</g>';
  // two boxes on the screen of the application
  s += card(c, 80, 852, 1040, 186, INK, ` stroke="${JADE}" stroke-width="4"`) + one(c, 116, 906, t.ask, 960, { size: 36, fill: MINT, weight: 600 });
  [[116, t.carton, (k) => SHELF[k].c], [620, t.piece, (k) => SHELF[k].p]].forEach(([x, label, f], j) => { s += one(c, x, 990, label, 270, { size: 38, fill: MOON }) + box(c, x + 290, 932, 176, 84, PAPER, 8, 2); [...new Set(DO_OPT.map(f))].forEach((v) => { s += on(DO_OPT.filter((k) => f(k) === v), num(c, x + 378, 995, String(v), { size: 60, fill: INK, anchor: 'middle' }), ` data-in${j}="${v}"`); }); });
  // the sheet, the truth, the gap
  [[80, PAPER, t.sheet, () => SHEET, INK], [433, AMBER, t.real, realOf, INK], [786, null, t.gap, (k) => realOf(k) - SHEET, INK]].forEach(([x, col, label, f, ink], j) => {
    if (col) s += card(c, x, 1062, 334, 176, col); else s += on(DO_OPT.filter((k) => f(k)), card(c, x, 1062, 334, 176, BRICK)) + on(DO_OPT.filter((k) => !f(k)), card(c, x, 1062, 334, 176, JADE));
    s += mid(c, x + 167, 1112, label, 300, { size: 36, fill: ink, weight: 600 }); [...new Set(DO_OPT.map(f))].forEach((v) => { s += on(DO_OPT.filter((k) => f(k) === v), num(c, x + 167, 1212, String(v), { size: 96, fill: ink, anchor: 'middle' }), ` data-v${j}="${v}"`); });
  });
  s += card(c, 80, 1262, 1040, 80, SHADE);
  DO_OPT.forEach((k) => { s += on(k, num(c, 600, 1318, doCalc(k), { size: 48, fill: HONEY, anchor: 'middle' }), ` data-calc="${k}"`); });
  return s + done(c, t, 1394, css, P);
}

// ── 3. the street, the gate and the truck ─────────────────────────────────
export function photo(t, rtl, v0 = PH.def) {
  const c = ctx(rtl); const P = 'ifp'; const H = 1500; const L = rtl ? 'ar' : t.photo === 'The photo' ? 'en' : 'fr'; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vals = span(PH.min, PH.max, PH.step); let s = top(c, t, H) + defs(P) + panel(c, P, 166, 664);
  const X = (q) => 132 + (q - PH.min) * 93; const at = (v) => v.h + v.m / 60; const sg = (q) => (q > 0 ? `+${q}` : `−${-q}`);
  s += `<g clip-path="url(#${P}-pn)">` + stars(c, P, 420, 180, 680, 90, 12, 6) + roofs(c, 400, 740, 520, 9) + box(c, 60, 506, 1080, 340, '#3A3563', 4, 3) + box(c, 60, 500, 1080, 26, WALL2, 5, 2) + wash(c, 90, 540, 1020, 280, '#4B4576', 28, 0.6, 7, 14);
  // the moon goes across the street with the hour
  vals.forEach((v) => { s += show([v], moon(c, P, 470 + (v - PH.min) * 62, 232 + Math.abs(v - 10.5) * 7, 28), ` data-moon="${v}"`); });
  // the depot and its gate
  s += box(c, 60, 232, 336, 292, WALL, 5, 3) + box(c, 60, 218, 352, 24, LIGHT, 6, 2) + wash(c, 90, 250, 296, 250, WALL2, 18, 0.5, 3, 12) + [104, 178, 252, 326].map((x, i) => frame(c, x, 266, 44, 48) + halo(c, P, x + 22, 290, 50) + pane(c, x, 266, 44, 48, i === 2 ? 'busy' : 'once', i + 3)).join('');
  s += box(c, 112, 356, 230, 168, SHADE, 8, 2) + box(c, 126, 370, 202, 154, DEEP, 5, 2) + span(0, 3).map((i) => stroke(c, [[132, 384 + i * 15], [322, 384 + i * 15]], WALL2, 5)).join('') + person(c, 236, 522, 84, 1, '#2E2B5F');
  // the lamp-post and the truck of 11:10
  s += stroke(c, [[452, 520], [452, 330], [476, 316]], INK, 8) + halo(c, P, 484, 330, 80) + blob(c, 484, 324, 14, 9, HONEY, 1);
  const tx = X(at(MOVES[3])); s += mv(P, 'up 1.8s ease-in-out infinite', box(c, tx - 92, 366, 150, 118, BRICK, 8, 2) + stroke(c, [[tx - 76, 394], [tx + 40, 394]], '#F0A294', 5) + box(c, tx + 62, 402, 70, 82, MOON, 10, 2) + box(c, tx + 86, 414, 40, 32, DUSK, 6, 1) + disc(c, tx + 130, 466, 8, HONEY)) + [tx - 58, tx + 16, tx + 96].map((x) => disc(c, x, 492, 21, INK) + disc(c, x, 492, 8, LIGHT)).join('') + mid(c, tx - 17, 452, t.truck, 146, { size: 32, fill: INK, weight: 700 });
  // the pavement is the day: six movements, a bay counted at 16:00
  s += stroke(c, [[X(6) - 20, 640], [X(16) + 24, 640]], PALE, 5) + span(6, 16).map((q) => stroke(c, [[X(q), 630], [X(q), 650]], PALE, 4)).join('');
  vals.forEach((v) => { s += show([v], box(c, 96, 662, Math.max(4, X(v) - 96), 142, '#59502F', 8, 2, ' opacity=".55"') + box(c, X(v) + 4, 662, 1104 - X(v), 142, '#1F5A52', 8, 2, ' opacity=".5"') + stroke(c, [[X(v), 556], [X(v), 800]], MOON, 7) + box(c, X(v) < 200 ? X(v) - 26 : X(v) - 62, 536, 124, 54, MOON, 8, 2) + num(c, X(v) < 200 ? X(v) + 36 : X(v), 576, clock(L, v), { size: 38, fill: INK, anchor: 'middle' }), ` data-cut="${v}"`); });
  MOVES.forEach((v, i) => { const x = X(at(v)); const inn = vals.filter((q) => at(v) <= q); const out = vals.filter((q) => at(v) > q); [[inn, AMBER, 'in'], [out, JADE, 'out']].forEach(([l, col, z]) => { s += show(l, stroke(c, [[x, 640], [x, 674]], col, 5) + box(c, x - 43, 674, 86, 66, col, 7, 2) + num(c, x, 720, sg(v.q), { size: 38, fill: INK, anchor: 'middle' }), ` data-move="${i}:${z}"`); }); s += num(c, x, 786, clock(L, v.h, v.m).replace(/ /g, ''), { size: 31, fill: MOON, anchor: 'middle', weight: 600 }); });
  s += disc(c, X(16), 640, 15, HONEY) + num(c, X(16) + 12, 610, clock(L, COUNT_AT), { size: 32, fill: HONEY, anchor: 'middle' });
  s += '</g>';
  // two containers: the frame of the photo, the basket
  s += card(c, 80, 856, 508, 230, AMBER) + card(c, 96, 872, 476, 198, MOON) + one(c, 126, 926, t.photo, 280, { size: 40, fill: INK, weight: 700 }) + box(c, 484, 890, 62, 44, INK, 7, 1.4) + disc(c, 515, 912, 14, HONEY);
  s += soft(c, [[612, 884], [1120, 884], [1092, 1086], [640, 1086]], JADE, 16, 3) + curve(c, [700, 884], [866, 806], [1032, 884], JADE, 10) + `<g opacity=".35">${span(0, 2).map((i) => stroke(c, [[632 + i * 7, 950 + i * 46], [1100 - i * 7, 950 + i * 46]], '#2E8F6D', 5)).join('')}</g>` + one(c, 656, 936, t.basket, 280, { size: 40, fill: INK, weight: 700 });
  const list = (b, a) => [...a, ...b.map((v) => sg(v.q))].join(' ');
  [...new Set(vals.map((v) => inPhoto(v).length))].forEach((n) => {
    const l = vals.filter((v) => inPhoto(v).length === n); const p = photoQ(l[0]); const b = basketQ(l[0]); const eq = list(inPhoto(l[0]), [START]);
    s += show(l, num(c, 126, 1056, String(p), { size: 84, fill: INK }) + (n ? num(c, 126, 974, eq, { size: 32, fill: SOFTINK, weight: 600 }) : ''), ` data-photo="${p}"`);
    s += show(l, basket(l[0]).length ? num(c, 662, 1062, sg(b), { size: 84, fill: INK }) + num(c, 662, 982, list(basket(l[0]), []), { size: 32, fill: INK, weight: 600 }) : one(c, 666, 1034, t.empty, 300, { size: 56, fill: INK, weight: 600 }), ` data-basket="${b}"`);
    // the count of 16:00, without and with the basket
    const row = (y, col, label, calc, word) => card(c, 80, y, 1040, 118, col) + one(c, 116, y + 50, label, 420, { size: 37, fill: INK, weight: 700 }) + one(c, 116, y + 96, word, 560, { size: 34, fill: INK }) + num(c, 1084, y + 80, calc, { size: 56, fill: INK, anchor: 'end' });
    const g = SHELFQ - p; s += show(l, row(1110, g ? BRICK : JADE, t.no, `${SHELFQ} − ${p} = ${g < 0 ? `−${-g}` : g}`, g > 0 ? t.falseP : g < 0 ? t.falseM : t.false0) + row(1246, JADE, t.yes, g ? `${SHELFQ} − ${p} ${g < 0 ? '+' : '−'} ${Math.abs(g)} = 0` : `${SHELFQ} − ${p} = 0`, t.ok), ` data-gap="${g}"`);
  });
  return s + done(c, t, 1434, css, P);
}

// ── 4. two buildings ──────────────────────────────────────────────────────
export function second(t, rtl, s0 = RE_DEF) {
  const c = ctx(rtl); const P = 'ifs'; const H = 1416; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H) + defs(P) + panel(c, P, 166, 720);
  const w = 52; const h = 74; const X = (b, i) => (b ? 684 : 124) + (i % 6) * 68; const Y = (i) => 378 + (3 - Math.floor(i / 6)) * 118; const hit = (i) => states(RE_OPT, (q) => again(q).includes(i)); const not = (i) => states(RE_OPT, (q) => !again(q).includes(i));
  const only = (i) => RE_OPT.filter((k) => RULE[k].includes(i)); // the rules that can send this bay: conditions stay short
  const yes = (i) => only(i).map((k) => ({ [k]: 1 })); const no = (i) => [Object.fromEntries(only(i).map((k) => [k, 0]))];
  s += `<g clip-path="url(#${P}-pn)">` + stars(c, P, 100, 180, 1000, 110, 16, 8) + moon(c, P, 604, 236, 32) + roofs(c, 540, 130, 900, 4) + roofs(c, 60, 60, 900, 2) + roofs(c, 1080, 70, 900, 6);
  [[100, WALL, '#575080', t.first], [660, '#5F6A94', '#4C5680', t.secondT]].forEach(([x, col, dark, label], b) => { s += box(c, x, 340, 446, 560, col, 6, 3) + box(c, x - 14, 328, 474, 22, LIGHT, 7, 2) + wash(c, x + 6, 356, 430, 500, dark, 34, 0.5, 4 + b, 12) + box(c, x + 48, 284, 350, 58, PAPER, 8, 2.4) + mid(c, x + 223, 325, label, 340, { size: 36, fill: INK, weight: 700 }); });
  s += tank(c, 126, 330, 0.8, '#514A7C') + tank(c, 1082, 330, 0.8, '#4C5680');
  // the rope between the two roofs, and the second team on its way
  s += curve(c, [560, 352], [604, 388], [648, 352], PALE, 3) + mv(P, 'sw 4s ease-in-out infinite', box(c, 582, 368, 18, 28, MOON, 3, 1) + box(c, 606, 369, 20, 24, BRICK, 3, 1), 'transform-box:fill-box;transform-origin:50% 0');
  span(0, BAYS - 1).forEach((i) => {
    const bad = ERRORS.includes(i); const x = X(0, i); const y = Y(i); const z = X(1, i); const alone = !only(i).length;
    s += frame(c, x, y, w, h) + halo(c, P, x + w / 2, y + h / 2, 58) + pane(c, x, y, w, h, 'once', i + 1) + frame(c, z, y, w, h);
    const miss = box(c, x, y, w, h, BRICK, 6, 1.4) + num(c, x + w / 2, y + 54, '!', { size: 50, fill: INK, anchor: 'middle' });
    if (bad) s += alone ? `<g data-missed="${i}">${miss}</g>` : when(no(i), miss, ` data-missed="${i}"`);
    const dark = pane(c, z, y, w, h, 'never', i + 1); if (alone) s += dark; else {
      s += when(no(i), dark, ` data-again="${i}:0"`);
      s += when(yes(i), halo(c, P, z + w / 2, y + h / 2, 58) + box(c, z, y, w, h, bad ? BLUSH : JADE, 6, 1.4) + (bad ? num(c, z + w / 2, y + 55, '≠', { size: 52, fill: '#8E2F24', anchor: 'middle' }) : tick(c, z + w / 2, y + h / 2, 15, INK, 7)), ` data-again="${i}:1"`);
    }
  });
  s += mv(P, 'up 3s ease-in-out infinite', person(c, 604, 882, 72, 1, INK)) + '</g>';
  // the four rules, each with the bays it sends
  RE_OPT.forEach((k, i) => { const x = 80 + (i % 2) * 530; const y = 908 + Math.floor(i / 2) * 92; const body = (ink) => one(c, x + 92, y + 51, t.rules[i], 330, { size: 36, fill: ink, weight: 600 }) + num(c, x + 480, y + 54, String(RULE[k].length), { size: 46, fill: ink, anchor: 'end' }); s += when([{ [k]: 0 }], box(c, x, y, 510, 78, SHADE, 10, 2) + `<path d="${`M${r1(c.X(x + 28))} ${y + 22}H${r1(c.X(x + 62))}V${y + 56}H${r1(c.X(x + 28))}Z`}" fill="none" stroke="${PALE}" stroke-width="4"/>` + body(PALE), ` data-rule="${k}:0"`) + when([{ [k]: 1 }], box(c, x, y, 510, 78, HONEY, 10, 2) + box(c, x + 26, y + 20, 38, 38, INK, 6, 1) + tick(c, x + 45, y + 39, 11, HONEY, 6) + body(INK), ` data-rule="${k}:1"`); });
  // three counters
  [[80, AMBER, t.again, (q) => again(q).length, BAYS], [433, BLUSH, t.caught, (q) => caught(q).length, ERRORS.length], [786, BRICK, t.escaped, (q) => escaped(q).length, ERRORS.length]].forEach(([x, col, label, f, of], j) => {
    s += card(c, x, 1106, 334, 176, col) + mid(c, x + 167, 1258, label, 310, { size: 36, fill: INK, weight: 600 }) + num(c, rtl ? x + 156 : x + 178, 1200, `/ ${of}`, { size: 46, fill: INK, anchor: rtl ? 'end' : 'start' });
    [...new Set(states(RE_OPT, () => true).map(f))].forEach((v) => { s += when(states(RE_OPT, (q) => f(q) === v), num(c, rtl ? x + 174 : x + 160, 1206, String(v), { size: 92, fill: INK, anchor: rtl ? 'start' : 'end' }), ` data-c${j}="${v}"`); });
  });
  return s + done(c, t, 1346, css, P);
}

// ── 5. the cutaway of four rooms ──────────────────────────────────────────
const THING = {
  pc: (c, x, y, a, b) => box(c, x - 34, y - 62, 68, 46, a, 6, 1.2) + box(c, x - 27, y - 55, 54, 32, b, 3, 0.8) + box(c, x - 6, y - 18, 12, 12, a, 2, 0.5) + box(c, x - 22, y - 8, 44, 8, a, 3, 0.6),
  chair: (c, x, y, a) => box(c, x - 20, y - 66, 10, 66, a, 4, 1) + box(c, x - 20, y - 36, 42, 11, a, 4, 1) + box(c, x + 13, y - 30, 9, 30, a, 3, 1) + box(c, x - 18, y - 66, 13, 28, a, 4, 1),
  print: (c, x, y, a, b) => box(c, x - 20, y - 62, 40, 22, b, 3, 1) + box(c, x - 34, y - 44, 68, 36, a, 6, 1.2) + box(c, x - 22, y - 22, 44, 20, b, 3, 1) + disc(c, x + 24, y - 34, 4, b),
  phone: (c, x, y, a, b) => box(c, x - 28, y - 34, 56, 34, a, 8, 1.2) + soft(c, [[x - 34, y - 52], [x + 34, y - 52], [x + 34, y - 34], [x + 18, y - 36], [x + 14, y - 42], [x - 14, y - 42], [x - 18, y - 36], [x - 34, y - 34]], a, 5, 1) + disc(c, x, y - 16, 9, b),
  beam: (c, x, y, a, b) => box(c, x - 34, y - 42, 68, 34, a, 8, 1.2) + disc(c, x + 16, y - 25, 11, b) + stroke(c, [[x - 22, y - 6], [x - 22, y]], a, 6) + stroke(c, [[x + 22, y - 6], [x + 22, y]], a, 6),
  drill: (c, x, y, a, b) => box(c, x - 26, y - 56, 48, 24, a, 7, 1.2) + stroke(c, [[x + 24, y - 44], [x + 40, y - 44]], b, 6) + soft(c, [[x - 20, y - 36], [x - 2, y - 36], [x - 6, y - 12], [x - 22, y - 12]], a, 4, 1) + box(c, x - 28, y - 14, 30, 14, a, 4, 1),
};
export function materiel(t, rtl, k0 = EQ_DEF) {
  const c = ctx(rtl); const P = 'ifm'; const H = 1500; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H) + defs(P) + panel(c, P, 166, 756);
  s += `<g clip-path="url(#${P}-pn)">` + stars(c, P, 100, 176, 1000, 50, 12, 5) + moon(c, P, 1010, 214, 24) + box(c, 104, 268, 992, 680, SHADE, 6, 3) + soft(c, [[84, 276], [160, 240], [1040, 240], [1116, 276]], LIGHT, 6, 2) + tank(c, 230, 246, 0.6, '#514A7C');
  const RW = 474; const RH = 296; const RX = (r) => 118 + (r % 2) * (RW + 16); const RY = (r) => 286 + Math.floor(r / 2) * (RH + 18); const tones = ['#6E5F8E', '#5C6796', '#75607F', '#5A5F86'];
  t.rooms.forEach((name, r) => { const x = RX(r); const y = RY(r); s += box(c, x, y, RW, RH, tones[r], 5, 2) + wash(c, x + 6, y + 6, RW - 12, RH - 40, LIGHT, 10, 0.18, r + 2, 14) + box(c, x, y + RH - 26, RW, 26, '#3A3460', 4, 2) + stroke(c, [[x + RW - 70, y], [x + RW - 70, y + 24]], INK, 4) + halo(c, P, x + RW - 70, y + 48, 110) + soft(c, [[x + RW - 96, y + 42], [x + RW - 80, y + 22], [x + RW - 60, y + 22], [x + RW - 44, y + 42]], HONEY, 5, 1) + one(c, x + 22, y + 46, name, 300, { size: 36, fill: MOON, weight: 700 }); });
  // each object lit when it belongs to the chosen result; its sign says which one
  const seen = [0, 0, 0, 0]; const per = [0, 1, 2, 3].map((r) => OBJECTS.filter((o) => o[0] === r).length);
  const sign = (k, x, y) => ({ place: disc(c, x, y, 19, JADE) + tick(c, x, y, 9, INK, 5), ailleurs: disc(c, x, y, 19, AMBER) + stroke(c, [[x - 10, y], [x + 9, y]], INK, 5) + stroke(c, [[x + 1, y - 8], [x + 10, y], [x + 1, y + 8]], INK, 5), absent: disc(c, x, y, 19, BRICK) + stroke(c, [[x - 8, y - 8], [x + 8, y + 8]], INK, 5) + stroke(c, [[x + 8, y - 8], [x - 8, y + 8]], INK, 5), inconnu: disc(c, x, y, 19, MOON) + num(c, x, y + 11, '?', { size: 32, fill: INK, anchor: 'middle' }) }[k]);
  OBJECTS.forEach(([r, kind, st], i) => {
    const q = seen[r]; seen[r] += 1; const x = RX(r) + ((q + 0.5) * RW) / per[r]; const y = RY(r) + RH - 24; const rest = EQ_OPT.filter((k) => k !== st);
    const ghost = (a, op) => `<g opacity="${op}">${THING[kind](c, x, y, a, tones[r])}</g>`;
    s += on(rest, st === 'absent' ? ghost('#4A4572', 0.6) : ghost('#A8A1C8', 0.55));
    s += on(st, (st === 'absent' ? ghost(BRICK, 0.42) : halo(c, P, x, y - 34, 78) + THING[kind](c, x, y, st === 'inconnu' ? MOON : HONEY, INK)) + mv(P, `up ${2.6 + (i % 3) * 0.4}s ease-in-out infinite`, stroke(c, [[x, y - 76], [x, y - 92]], MOON, 4) + sign(st, x, y - 112)), ` data-obj="${st}"`);
  });
  s += '</g>';
  // four tallies, then where it is written, who is asked and what comes next
  const cols = { place: JADE, ailleurs: AMBER, absent: BRICK, inconnu: MOON };
  EQ_OPT.forEach((k, i) => { const x = 80 + i * 264; const words = (a) => num(c, x + 124, 1022, String(howMany(k)), { size: 74, fill: a, anchor: 'middle' }) + mid(c, x + 124, 1072, t.names[i], 240, { size: 36, fill: a, weight: 600 }); s += on(EQ_OPT.filter((z) => z !== k), card(c, x, 948, 248, 146, SHADE) + words(PALE)) + on(k, card(c, x, 948, 248, 146, cols[k]) + words(INK), ` data-tally="${k}:${howMany(k)}"`); });
  s += card(c, 80, 1118, 1040, 256, PAPER);
  t.rows.forEach((r, i) => { const y = 1184 + i * 76; s += one(c, 116, y, r, 200, { size: 36, fill: '#8A4A1E', weight: 700 }) + (i < 2 ? stroke(c, [[116, y + 26], [1084, y + 26]], '#D5C8AB', 3) : ''); EQ_OPT.forEach((k) => { s += on(k, one(c, 366, y, t.cells[k][i], 724, { size: 36, fill: INK, weight: 400 }), ` data-cell="${k}:${i}"`); }); });
  return s + done(c, t, 1434, css, P);
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
export const facadeControls = (locale) => choice(words(locale).facade, FA_OPT, FA_DEF);
export const douzeControls = (locale) => choice(words(locale).douze, DO_OPT, DO_DEF);
export const materielControls = (locale) => choice(words(locale).materiel, EQ_OPT, EQ_DEF);
export function secondControls(locale) {
  const w = words(locale).second;
  return { type: 'toggles', label: w.label, options: RE_OPT.map((value, i) => ({ value, label: w.options[i], on: RE_DEF[value] })), readout: (v) => w.say(v) };
}
export function photoControls(locale) {
  const w = words(locale).photo;
  return { type: 'range', label: w.label, min: PH.min, max: PH.max, step: PH.step, default: PH.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
