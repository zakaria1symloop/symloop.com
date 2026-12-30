// Bespoke animated figures for the 2027 post "Créer un agent IA" (a job description, a bunch of keys and a stop rule).
// One world: the art-deco lift. A building in section, a cabin that travels, a half-circle floor dial with its needle, a key
// panel, sliding doors, sunbursts and fine brass rules. Black lacquer, jade, ivory, coral and a touch of brass.
//  coverArt(): the cover; a stepped tower with its shaft, on the far side of the title.
//  trajet():   reader-driven choice (data-choice: five messages): the floors each message goes through, one tool per floor.
//  cles():     reader-driven toggles (data-t-...: five keys): the key panel, and the dial of the worst possible mistake.
//  doute():    reader-driven range (data-v, 10 to 90): thirty past requests arranged by doubt, and the gate between them.
//  chemins():  reader-driven toggles (data-t-...: six needs): four doors, each opens when every ticked need is covered.
//  ordre():    reader-driven choice (data-choice: who speaks): the files that leave, without the key and with every key.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers are drawn left to right.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its
// own (the JPG) every group keeps the opacity written on it. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, TR_OPT, TR_DEF, ROUTE, CL_OPT, CL_DEF, held, worst, DOOR, RIGHT, WRONG, ALL, DO, alone, human, slips, RO_OPT, RO_DEF, GIVES, openRoutes, OR_OPT, OR_DEF, LEAVES,
} from './ascenseur-art-deco-strings.mjs';

export const STRINGS = DRAWN;

const LACQUER = '#0C1613'; const PINE = '#13322A'; const JADE = '#1C7A5E'; const MINT = '#8FD9BD'; const IVORY = '#F4ECD8'; const BONE = '#DCD2B8'; const CORAL = '#F2705A'; const BRICK = '#B23A29'; const BRASS = '#C8A250'; const GILT = '#EBD396'; const INK = '#10231C'; const MOSS = '#5E7C70'; const FOG = '#A9C2B7';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const path = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${path(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${path(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and formulas keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, ...o, anchor: flip, ...(c.rtl ? { font: 'sans', weight: o.weight || ((o.size || 36) > 90 ? 500 : 400) } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
// every full state of a set of toggles for which a test holds
const states = (opts, test) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1]))).filter(test);
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 130, t.header, 1050, { size: 32, fill: GILT });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-g{0%,60%,100%{opacity:.15}80%{opacity:.9}}@keyframes ${P}-r{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-n{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`;
const done = (c, t, y, css, P) => `${foot(c, t, y)}<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;

// ── ornaments ─────────────────────────────────────────────────────────────
const at = (x, y, r, a) => { const q = (a * Math.PI) / 180; return [x + r * Math.cos(q), y - r * Math.sin(q)]; };
const arc = (x, y, r, a, b, n = 40) => span(0, n).map((i) => at(x, y, r, a + ((b - a) * i) / n));
// a sunburst: wedges between two radii, from angle a to angle b (degrees, 0 = far side, 90 = up)
const burst = (c, x, y, ri, ro, a, b, n, col, extra = '') => span(0, n - 1).map((i) => { const w = (b - a) / n; const u = a + i * w + w * 0.24; const v = u + w * 0.52; return poly(c, [at(x, y, ri, u), at(x, y, ro, u), at(x, y, ro, v), at(x, y, ri, v)], col, 'none', 0, extra); }).join('');
// stepped corners, the signature of the panels
const stepped = (c, x, y, w, h, s, fill, stroke = 'none', sw = 0) => poly(c, [[x + 2 * s, y], [x + w - 2 * s, y], [x + w - 2 * s, y + s], [x + w - s, y + s], [x + w - s, y + 2 * s], [x + w, y + 2 * s], [x + w, y + h - 2 * s], [x + w - s, y + h - 2 * s], [x + w - s, y + h - s], [x + w - 2 * s, y + h - s], [x + w - 2 * s, y + h], [x + 2 * s, y + h], [x + 2 * s, y + h - s], [x + s, y + h - s], [x + s, y + h - 2 * s], [x, y + h - 2 * s], [x, y + 2 * s], [x + s, y + 2 * s], [x + s, y + s], [x + 2 * s, y + s]], fill, stroke, sw);
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const head = (c, x, y, s, col) => circle(c, x, y - s * 0.42, s * 0.36, { fill: col }) + poly(c, [...arc(x, y + s * 0.72, s * 0.66, 0, 180, 16)], col);
const envelope = (c, x, y, w, h, fill, line) => box(c, x - w / 2, y - h / 2, w, h, fill, 5, line, 3) + trail(c, [[x - w / 2 + 4, y - h / 2 + 5], [x, y + h * 0.1], [x + w / 2 - 4, y - h / 2 + 5]], line, 3);
const bell = (c, x, y, s, col) => poly(c, [[x - s, y + s * 0.6], [x - s * 0.7, y + s * 0.25], ...arc(x, y - s * 0.15, s * 0.66, 180, 0, 14), [x + s * 0.7, y + s * 0.25], [x + s, y + s * 0.6]], col) + circle(c, x, y + s * 0.82, s * 0.2, { fill: col });
const spin = (P, c, x, y, inner, anim) => `<g class="${P}-mv" style="transform-origin:${r1(c.X(x))}px ${r1(y)}px;animation:${P}-${anim}">${inner}</g>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'aa0'; const H = 670; const tx = 960; const css = `${KEYS(P)}@keyframes ${P}-c{0%,12%{transform:translateY(0)}28%,40%{transform:translateY(-190px)}58%,72%{transform:translateY(-285px)}90%,100%{transform:translateY(0)}}`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, LACQUER);
  // the sunburst behind the tower, kept on the far side
  s += burst(c, tx, 668, 120, 236, 0, 180, 18, PINE) + span(0, 8).map((i) => mv(P, `${P}-g ${4 + (i % 3)}s ease-in-out ${i * 0.35}s infinite`, burst(c, tx, 668, 120, 236, i * 20, i * 20 + 10, 1, JADE), ' opacity=".5"')).join('');
  // the tower: three setbacks
  [[150, 250, PINE], [122, 186, '#17443A'], [92, 128, JADE]].forEach(([w, y, col]) => { s += box(c, tx - w, y, 2 * w, H - y, col) + rect(c, tx - w, y, 2 * w, H - y + 10, { stroke: BRASS, sw: 3 }); });
  s += poly(c, [[tx - 40, 128], [tx - 26, 106], [tx + 26, 106], [tx + 40, 128]], BRASS);
  // windows on the wings
  span(0, 6).forEach((r) => { [-1, 1].forEach((d) => { s += box(c, tx + d * 121 - 9, 280 + r * 54, 18, 34, (r + (d > 0 ? 1 : 0)) % 3 ? '#0F2A23' : GILT, 2); }); });
  // the shaft, its dial and the cabin
  s += circle(c, tx, 236, 74, { fill: IVORY, stroke: BRASS, sw: 5 }) + box(c, tx - 82, 238, 164, 80, JADE) + seg(c, tx - 78, 238, tx + 78, 238, BRASS, 5);
  s += span(0, 5).map((i) => { const [ax, ay] = at(tx, 234, 66, 180 - i * 36); const [bx, by] = at(tx, 234, 54, 180 - i * 36); return seg(c, ax, ay, bx, by, INK, 4); }).join('') + spin(P, c, tx, 234, seg(c, tx, 234, ...at(tx, 234, 50, 118), CORAL, 7), 'r 5s ease-in-out infinite') + circle(c, tx, 234, 9, { fill: INK });
  s += box(c, tx - 58, 268, 116, 402, LACQUER, 0, BRASS, 4) + span(0, 3).map((r) => seg(c, tx - 58, 364 + r * 95, tx + 58, 364 + r * 95, BRASS, 2)).join('') + seg(c, tx, 270, tx, 566, BONE, 2);
  s += `<g class="${P}-mv" style="animation:${P}-c 11s ease-in-out infinite">${box(c, tx - 47, 564, 94, 84, IVORY, 4, BRASS, 4)}${envelope(c, tx, 606, 60, 42, '#fff', CORAL)}</g>`;
  s += box(c, 700, 648, 500, 22, BRASS) + box(c, 700, 656, 500, 14, LACQUER);
  // the title
  s += one(c, 60, 74, t.eyebrow, 640, { fill: GILT, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: IVORY, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 226 + k * 134, l, 680, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += seg(c, 62, 432, 300, 432, BRASS, 4) + seg(c, 62, 442, 220, 442, BRASS, 2);
  s += one(c, 60, 512, t.subtitle[0], 640, { size: 43, fill: C.fg, weight: 400 }) + one(c, 60, 570, t.subtitle[1], 640, { size: 43, fill: MINT, weight: 600 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. a building in section, one tool per floor ──────────────────────────
export function trajet(t, rtl, k0 = TR_DEF) {
  const c = ctx(rtl); const P = 'aat'; const H = 1392; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  const hh = 124; const Y = (f) => 396 + (5 - f) * hh;
  // the message
  s += stepped(c, 80, 162, 1040, 150, 10, IVORY) + envelope(c, 160, 220, 78, 54, '#fff', BRICK) + one(c, 112, 288, t.from, 260, { size: 31, fill: BRICK, weight: 600 });
  TR_OPT.forEach((k) => { s += on(k, t.msg[k].map((l, i) => one(c, 414, 224 + i * 54, l, 680, { size: 38, fill: INK, weight: 500 })).join(''), ` data-msg="${k}"`); });
  // the building: roof, walls, shaft
  s += poly(c, [[80, 392], [80, 372], [330, 372], [330, 354], [460, 354], [460, 336], [740, 336], [740, 354], [870, 354], [870, 372], [1120, 372], [1120, 392]], PINE, BRASS, 3) + burst(c, 600, 392, 14, 50, 0, 180, 11, GILT);
  s += box(c, 80, 392, 1040, 6 * hh + 8, PINE, 0, BRASS, 4) + box(c, 104, 396, 172, 6 * hh, LACQUER) + seg(c, 104, 396, 104, Y(0) + hh, BRASS, 3) + seg(c, 276, 396, 276, Y(0) + hh, BRASS, 3);
  span(0, 4).forEach((f) => { s += seg(c, 82, Y(f), 1118, Y(f), BRASS, 2); });
  const mark = [
    (x, y, k) => poly(c, [[x - 30, y + 38], [x - 30, y - 8], ...arc(x, y - 8, 30, 180, 0, 14), [x + 30, y + 38]], 'none', k, 5) + seg(c, x, y - 36, x, y + 38, k, 4),
    (x, y, k) => box(c, x - 38, y - 26, 76, 62, 'none', 4, k, 5) + poly(c, [[x - 46, y - 24], [x, y - 48], [x + 46, y - 24]], 'none', k, 5) + box(c, x - 10, y + 6, 20, 30, k),
    (x, y, k) => box(c, x - 28, y - 40, 56, 78, 'none', 4, k, 5) + [-18, 0, 18].map((d) => seg(c, x - 14, y + d, x + 14, y + d, k, 5)).join(''),
    (x, y, k) => box(c, x - 38, y - 30, 76, 68, 'none', 5, k, 5) + seg(c, x - 38, y - 8, x + 38, y - 8, k, 5) + [-18, 0, 18].map((d) => circle(c, x + d, y + 14, 6, { fill: k })).join('') + [-18, 18].map((d) => seg(c, x + d, y - 40, x + d, y - 24, k, 6)).join(''),
    (x, y, k) => circle(c, x, y, 36, { stroke: k, sw: 5 }) + trail(c, [[x, y - 20], [x, y + 2], [x + 16, y + 12]], k, 6),
    (x, y, k) => head(c, x, y, 46, k),
  ];
  span(0, 5).forEach((f) => {
    const y = Y(f); const used = TR_OPT.filter((k) => (f ? ROUTE[k].includes(f) : k !== 'bloquee')); const off = TR_OPT.filter((k) => !used.includes(k) && (f || k !== 'bloquee'));
    const row = (bg, ink, soft, disc) => box(c, 292, y + 8, 812, hh - 16, bg, 4) + circle(c, 352, y + 62, 36, { fill: disc, stroke: BRASS, sw: 3 }) + num(c, 352, y + 76, String(f), { size: 42, fill: disc === LACQUER ? FOG : '#fff', anchor: 'middle', font: 'serif' }) + one(c, 412, y + 56, t.floor[f][0], 480, { size: 38, fill: ink, weight: 600 }) + one(c, 412, y + 98, t.floor[f][1], 480, { size: 32, fill: soft }) + mark[f](960, y + 60, ink);
    if (off.length) s += on(off, row(LACQUER, FOG, FOG, LACQUER), ` data-off="${f}"`);
    s += on(used, row(IVORY, INK, '#41584E', JADE), f ? ` data-lit="${f}"` : '');
    if (f) TR_OPT.filter((k) => ROUTE[k].includes(f)).forEach((k) => { s += on(k, circle(c, 1056, y + 62, 30, { fill: CORAL }) + num(c, 1056, y + 75, String(ROUTE[k].indexOf(f) + 1), { size: 38, fill: INK, anchor: 'middle', weight: 700 }), ` data-order="${ROUTE[k].indexOf(f) + 1}:${f}"`); });
  });
  // the message that never enters the cabin
  s += on('bloquee', box(c, 292, Y(0) + 8, 812, hh - 16, CORAL, 4) + circle(c, 352, Y(0) + 62, 36, { fill: INK }) + num(c, 352, Y(0) + 76, '0', { size: 42, fill: '#fff', anchor: 'middle', font: 'serif' }) + one(c, 412, Y(0) + 56, t.floor[0][0], 480, { size: 38, fill: INK, weight: 700 }) + one(c, 412, Y(0) + 98, t.bell, 480, { size: 34, fill: INK, weight: 600 }) + spin(P, c, 1000, Y(0) + 34, bell(c, 1000, Y(0) + 58, 34, INK), 'r .5s ease-in-out infinite') + mv(P, `${P}-b 1s ease-in-out infinite`, [-1, 1].map((d) => trail(c, arc(1000, Y(0) + 58, 54, d > 0 ? -28 : 152, d > 0 ? 28 : 208, 10), INK, 5)).join(''), ''), ' data-ring="1"');
  // the cabin: one ride per message, resting at its last floor
  s += `<defs><clipPath id="${P}-shaft"><rect x="${c.RX(106, 168)}" y="398" width="168" height="${6 * hh - 4}"/></clipPath></defs><g clip-path="url(#${P}-shaft)">`;
  TR_OPT.forEach((k) => {
    const stops = [0, ...ROUTE[k]]; const last = stops.at(-1); const y = Y(last); const m = stops.length; const name = `${P}-ride-${k}`;
    if (m > 1) css.push(`@keyframes ${name}{${stops.map((f, i) => `${r1((i / m) * 100)}%,${r1(i === m - 1 ? 100 : ((i + 0.55) / m) * 100)}%{transform:translateY(${(last - f) * hh}px)}`).join('')}}`);
    const cab = seg(c, 190, y - 800, 190, y + 10, BONE, 3) + box(c, 116, y + 10, 148, 104, k === 'bloquee' ? MOSS : IVORY, 4, BRASS, 5) + box(c, 126, y + 20, 128, 12, k === 'bloquee' ? LACQUER : GILT, 3) + (k === 'bloquee' ? box(c, 128, y + 40, 60, 66, PINE) + box(c, 192, y + 40, 60, 66, PINE) : envelope(c, 190, y + 72, 78, 52, '#fff', BRICK));
    s += on(k, m > 1 ? `<g class="${P}-mv" style="animation:${name} ${m * 1.9}s ease-in-out infinite">${cab}</g>` : cab, ` data-cabin="${last}"`);
  });
  s += '</g>';
  // the result
  TR_OPT.forEach((k) => { const bad = k === 'bloquee'; s += on(k, box(c, 80, 1164, 1040, 98, bad ? BRICK : JADE, 6, BRASS, 4) + mid(c, 600, 1227, t.res[k], 1000, { size: 42, fill: '#fff', weight: 600 }), ` data-tools="${ROUTE[k].length}"`); });
  return s + done(c, t, 1314, css, P);
}

// ── 2. the key panel and the dial of the worst mistake ────────────────────
export function cles(t, rtl, s0 = CL_DEF) {
  const c = ctx(rtl); const P = 'aac'; const H = 1240; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  // the panel
  s += stepped(c, 80, 162, 560, 920, 14, BONE, BRASS, 4) + rect(c, 108, 190, 504, 864, { stroke: MOSS, sw: 2, r: 4 });
  CL_OPT.forEach((k, i) => {
    const y = 278 + i * 172; const x = 184; const danger = k === 'supprimer';
    const key = (col) => circle(c, x - 16, y, 15, { stroke: col, sw: 8 }) + seg(c, x - 1, y, x + 32, y, col, 8) + seg(c, x + 20, y, x + 20, y + 13, col, 8) + seg(c, x + 32, y, x + 32, y + 13, col, 8);
    [0, 1].forEach((lit) => {
      const col = danger ? BRICK : JADE;
      s += when([{ [k]: lit }], (lit ? box(c, 118, y - 78, 484, 156, danger ? '#F7D5CC' : '#CDE9DC', 8) : '') + circle(c, x, y, 56, { fill: lit ? col : '#C9BE9F', stroke: BRASS, sw: 6 }) + circle(c, x, y, 46, { stroke: lit ? GILT : '#B0A47F', sw: 3 }) + key(lit ? '#fff' : '#9C8F69') + one(c, 256, y - 8, t.key[i], 340, { size: 34, fill: lit ? INK : '#5C5B47', weight: lit ? 700 : 500 }) + one(c, 256, y + 36, lit ? t.on : t.off, 340, { size: 31, fill: lit ? (danger ? BRICK : '#14604A') : '#5C5B47' }), ` data-key="${k}:${lit}"`);
    });
    if (i < 4) s += seg(c, 130, y + 86, 590, y + 86, BRASS, 2);
  });
  // the dial
  const cx = 892; const cy = 452; const R = 188; const shade = ['#2E9C7A', '#5FB08C', '#A9C08A', '#E3C37A', '#EFA067', CORAL, '#CF3F2C'];
  s += stepped(c, 664, 162, 456, 380, 14, PINE, BRASS, 4) + mid(c, cx, 226, t.dial, 400, { size: 40, font: 'serif', fill: GILT });
  span(0, 6).forEach((i) => { const a = 180 - (i * 180) / 7; const b = a - 180 / 7; s += poly(c, [...arc(cx, cy, R, a - 1, b + 1, 8), ...arc(cx, cy, R - 62, b + 1, a - 1, 8)], shade[i]); const [nx, ny] = at(cx, cy, R - 31, (a + b) / 2); s += num(c, nx, ny + 12, String(i), { size: 34, fill: INK, anchor: 'middle', weight: 700 }); });
  s += one(c, 690, 508, t.scale[0], 200, { size: 31, fill: MINT }) + one(c, 1094, 508, t.scale[1], 200, { size: 31, fill: '#FFB3A3', anchor: 'end' });
  span(0, 6).forEach((v) => {
    const L = states(CL_OPT, (q) => worst(q) === v); const a = 180 - ((v + 0.5) * 180) / 7;
    s += when(L, spin(P, c, cx, cy, poly(c, [at(cx, cy, 11, a + 90), at(cx, cy, R - 66, a), at(cx, cy, 11, a - 90)], IVORY), 'n 2.4s ease-in-out infinite') + circle(c, cx, cy, 17, { fill: BRASS }) + box(c, 664, 562, 456, 150, v > 3 ? '#F7D5CC' : IVORY, 6, shade[v], 6) + t.worst[v].map((l, i) => mid(c, cx, 626 + i * 50, l, 440, { size: 36, fill: INK, weight: 600 })).join(''), ` data-worst="${v}"`);
  });
  // the two counts
  [[664, JADE, t.alone], [902, '#2B4A40', t.person]].forEach(([x, col, w]) => { s += stepped(c, x, 732, 218, 350, 10, col, BRASS, 3) + mid(c, x + 109, 1030, w, 214, { size: 30, fill: '#fff', weight: 500 }); });
  span(0, 5).forEach((n) => { s += when(states(CL_OPT, (q) => held(q) === n), num(c, 773, 940, String(n), { size: 170, fill: IVORY, anchor: 'middle', font: 'serif' }) + num(c, 1011, 940, String(5 - n), { size: 170, fill: MINT, anchor: 'middle', font: 'serif' }), ` data-alone="${n}" data-person="${5 - n}"`); });
  return s + done(c, t, 1148, css, P);
}

// ── 3. thirty requests arranged by doubt, and a gate ──────────────────────
export function doute(t, rtl, v0 = DO.def) {
  const c = ctx(rtl); const P = 'aad'; const H = 1300; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); let s = top(c, t, H); const vals = span(DO.min, DO.max, DO.step);
  const X = (d) => 114 + d * 10.8; const floor = 694; const st = 78;
  s += stepped(c, 80, 162, 1040, 640, 14, PINE, BRASS, 4);
  vals.forEach((v) => { s += show([v], box(c, 98, 250, X(v) - 98, floor - 250, '#1B5A48') + seg(c, X(v), 250, X(v), floor, GILT, 9), ` data-gate="${v}"`); });
  vals.forEach((v) => { s += seg(c, X(v), 262, X(v), floor, 'rgba(235,211,150,0.28)', 2) + num(c, X(v), 736, String(v), { size: 32, fill: GILT, anchor: 'middle' }); });
  s += seg(c, 98, floor, 1102, floor, BRASS, 5) + one(c, 128, 782, t.sure, 330, { size: 33, fill: MINT, weight: 600 }) + one(c, 1072, 782, t.unsure, 330, { size: 33, fill: '#FFB3A3', weight: 600, anchor: 'end' });
  // the marks: a jade disc (right), a coral disc (error), an ivory disc with a person (read by someone)
  const good = (x, y, r = 32) => circle(c, x, y, r, { fill: '#39B48D', stroke: GILT, sw: 3 }) + tick(c, x, y, r * 0.42, INK, 7);
  const bad = (x, y, r = 32) => circle(c, x, y, r, { fill: CORAL, stroke: '#fff', sw: 4 }) + cross(c, x, y, r * 0.32, INK, 8);
  const read = (x, y, r = 32) => circle(c, x, y, r, { fill: IVORY, stroke: BRASS, sw: 3 }) + head(c, x, y + 1, r * 0.86, INK);
  span(0, 8).forEach((k) => {
    const d = k * 10 + 5; const col = [...RIGHT.filter((q) => q === d).map(() => 1), ...WRONG.filter((q) => q === d).map(() => 0)];
    col.forEach((ok, i) => { const x = X(d); const y = floor - 42 - i * st; const a = vals.filter((v) => v > d); const b = vals.filter((v) => v <= d); s += show(b, read(x, y), ' data-dot="person"') + show(a, ok ? good(x, y) : bad(x, y) + mv(P, `${P}-b 1.6s ease-in-out infinite`, circle(c, x, y, 40, { stroke: CORAL, sw: 5 })), ` data-dot="${ok ? 'alone' : 'error'}"`); });
  });
  vals.forEach((v) => { s += show([v], circle(c, Math.min(X(v), 1066), 222, 38, { fill: GILT }) + num(c, Math.min(X(v), 1066), 235, String(v), { size: 38, fill: INK, anchor: 'middle', weight: 700 })); });
  // the legend
  s += good(112, 844, 26) + one(c, 154, 855, t.ok, 160, { size: 33, fill: C.fg }) + bad(372, 844, 26) + one(c, 414, 855, t.bad, 160, { size: 33, fill: C.fg }) + read(632, 844, 26) + one(c, 674, 855, t.ask, 430, { size: 33, fill: C.fg });
  // four windows, like the floor counter of an old lift
  const cell = [[BRICK, '#fff'], [IVORY, INK], [JADE, '#fff'], [CORAL, INK]];
  t.box.forEach((l, i) => { const x = 80 + i * 265; s += stepped(c, x, 894, 245, 226, 9, cell[i][0], BRASS, 3) + l.map((w, j) => mid(c, x + 122, 1056 + j * 38, w, 235, { size: 33, fill: cell[i][1], weight: 600 })).join(''); });
  s += num(c, 202, 1006, String(DOOR), { size: 104, fill: '#fff', anchor: 'middle', font: 'serif' });
  vals.forEach((v) => { s += show([v], [human(v), alone(v), slips(v)].map((n, i) => num(c, 467 + i * 265, 1006, String(n), { size: 104, fill: cell[i + 1][1], anchor: 'middle', font: 'serif' })).join('') + num(c, 600, 1168, `${DOOR} + ${human(v)} + ${alone(v)} = ${ALL}`, { size: 40, fill: GILT, anchor: 'middle', weight: 600 }), ` data-human="${human(v)}" data-alone="${alone(v)}" data-slips="${slips(v)}"`); });
  return s + done(c, t, 1224, css, P);
}

// ── 4. four doors ─────────────────────────────────────────────────────────
export function chemins(t, rtl, s0 = RO_DEF) {
  const c = ctx(rtl); const P = 'aap'; const H = 1450; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const w = 244; const X = (i) => 80 + i * 265.3; const cx = (i) => X(i) + w / 2; const Y = 272; const dh = 214;
  span(0, 3).forEach((i) => {
    const x = X(i); const m = cx(i);
    s += stepped(c, x, 160, w, 336, 9, PINE, BRASS, 4) + t.way[i].map((l, j) => mid(c, m, 206 + j * 40, l, w - 12, { size: 34, fill: GILT, weight: 600 })).join('');
    const need = RO_OPT.filter((k) => GIVES[k][i] < 2);
    s += when(need.map((k) => ({ [k]: 1 })), [0, 1].map((d) => box(c, x + 18 + d * 105, Y, 103, dh, '#24594A', 0, BRASS, 2) + span(0, 3).map((r) => trail(c, d ? [[x + 128, Y + 58 + r * 44], [x + 222, Y + 18 + r * 44]] : [[x + 22, Y + 18 + r * 44], [x + 116, Y + 58 + r * 44]], 'rgba(235,211,150,0.4)', 3)).join('')).join('') + circle(c, m, Y + dh / 2, 38, { fill: LACQUER, stroke: BRASS, sw: 3 }) + num(c, m, Y + dh / 2 + 15, 'ABCD'[i], { size: 44, fill: FOG, anchor: 'middle', font: 'serif' }), ` data-door="${i}:0"`);
    s += when([Object.fromEntries(need.map((k) => [k, 0]))], `<clipPath id="${P}-in${i}"><rect x="${r1(c.RX(x + 44, w - 88))}" y="${Y}" width="${w - 88}" height="${dh}"/></clipPath>` + box(c, x + 18, Y, 208, dh, IVORY) + `<g clip-path="url(#${P}-in${i})">${burst(c, m, Y + dh, 62, 230, 10, 170, 13, '#EBD9A8')}</g>` + box(c, x + 18, Y, 26, dh, '#24594A', 0, BRASS, 2) + box(c, x + w - 44, Y, 26, dh, '#24594A', 0, BRASS, 2) + mv(P, `${P}-g 3.4s ease-in-out ${i * 0.4}s infinite`, `<g clip-path="url(#${P}-in${i})">${burst(c, m, Y + dh, 62, 230, 10, 170, 13, GILT)}</g>`, ' opacity="0"') + num(c, m, Y + 142, 'ABCD'[i], { size: 124, fill: JADE, anchor: 'middle', font: 'serif' }) + box(c, x + 44, Y + dh - 14, 156, 14, JADE), ` data-door="${i}:1"`);
  });
  // six needs, each with its four answers right under the doors
  const sign = (v, x, y, lit) => {
    if (v === 2) return poly(c, arc(x, y, 34, 0, 180, 20), lit ? JADE : '#2F4A41') + burst(c, x, y, 9, 30, 0, 180, 5, lit ? GILT : '#5B7A6E');
    if (v === 1) return num(c, x, y, '?', { size: 44, fill: lit ? '#A8590F' : '#6E8A7F', anchor: 'middle', weight: 700 });
    return seg(c, x - 24, y - 14, x + 24, y - 14, lit ? BRICK : '#4A655A', 9);
  };
  RO_OPT.forEach((k, r) => {
    const y = 514 + r * 106;
    [0, 1].forEach((lit) => { s += when([{ [k]: lit }], box(c, 80, y, 1040, 98, lit ? IVORY : '#10211C', 5, lit ? BRASS : '#2F4A41', 3) + (lit ? circle(c, 112, y + 26, 13, { fill: CORAL }) : circle(c, 112, y + 26, 11, { stroke: MOSS, sw: 4 })) + one(c, 142, y + 38, t.need[r], 940, { size: 34, fill: lit ? INK : FOG, weight: lit ? 700 : 400 }) + GIVES[k].map((v, i) => sign(v, cx(i), y + 90, lit)).join(''), ` data-need="${k}:${lit}"`); });
  });
  // the legend
  [[2, t.full, 130], [1, t.half, 500], [0, t.hole, 880]].forEach(([v, l, x]) => { s += (v === 2 ? poly(c, arc(x, 1192, 34, 0, 180, 20), JADE) + burst(c, x, 1192, 9, 30, 0, 180, 5, GILT) : v === 1 ? num(c, x, 1192, '?', { size: 44, fill: '#F0A85A', anchor: 'middle', weight: 700 }) : seg(c, x - 24, 1178, x + 24, 1178, CORAL, 9)) + one(c, x + 52, 1190, l, 240, { size: 33, fill: C.fg }); });
  // the answer
  s += box(c, 80, 1216, 1040, 104, PINE, 6, BRASS, 4) + one(c, 112, 1282, t.first, 330, { size: 38, fill: '#fff' });
  [0, 1, 2, 3].forEach((i) => { s += when(states(RO_OPT, (q) => openRoutes(q)[0] === i), one(c, 440, 1284, t.res[i], 660, { size: 44, fill: GILT, weight: 700 }), ` data-answer="${i}"`); });
  s += when(states(RO_OPT, (q) => !openRoutes(q).length), one(c, 440, 1284, t.none, 660, { size: 42, fill: '#FFB3A3', weight: 700 }), ' data-answer="none"');
  return s + done(c, t, 1372, css, P);
}

// ── 5. who is speaking ────────────────────────────────────────────────────
export function ordre(t, rtl, k0 = OR_DEF) {
  const c = ctx(rtl); const P = 'aao'; const H = 1290; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  const paper = {
    patron: stepped(c, 80, 162, 1040, 290, 14, IVORY, JADE, 7) + rect(c, 116, 198, 968, 218, { stroke: BRASS, sw: 2 }),
    client: poly(c, [[110, 162], [1090, 162], [1120, 192], [1120, 400], [1090, 430], [260, 430], [196, 462], [204, 430], [110, 430], [80, 400], [80, 192]], '#DDF1E7', JADE, 5),
    pdf: poly(c, [[80, 162], [1030, 162], [1120, 252], [1120, 452], [80, 452]], '#FBE3DB', CORAL, 5) + poly(c, [[1030, 162], [1030, 252], [1120, 252]], CORAL),
  };
  const tint = { patron: JADE, client: '#1E6F87', pdf: BRICK };
  OR_OPT.forEach((k) => { s += on(k, paper[k] + one(c, 140, 246, t.who[k], 460, { size: 40, font: 'serif', fill: tint[k] }) + box(c, 660, 202, 330, 62, tint[k], 31) + mid(c, 825, 245, t.is[k], 300, { size: 36, fill: '#fff', weight: 700 }) + t.say[k].map((l, i) => one(c, 140, 330 + i * 60, l, 940, { size: 45, fill: INK, weight: 500 })).join(''), ` data-who="${k}"`); });
  [80, 612].forEach((x, i) => {
    const m = x + 254;
    s += stepped(c, x, 482, 508, 660, 14, i ? '#33201B' : PINE, i ? CORAL : BRASS, 4) + mid(c, m, 550, t.side[i], 470, { size: 38, font: 'serif', fill: i ? '#FFB3A3' : MINT });
    // the cabinet: three drawers, the list is in the middle one
    s += box(c, m - 130, 586, 260, 196, i ? '#5A372E' : '#24594A', 4, BRASS, 4) + [0, 1, 2].map((r) => box(c, m - 116, 598 + r * 60, 232, 52, i ? '#7A4A3D' : '#2F7460', 3, BRASS, 2) + circle(c, m, 624 + r * 60, 8, { fill: GILT })).join('');
    if (!i) s += circle(c, m, 684, 25, { fill: LACQUER, stroke: GILT, sw: 4 }) + circle(c, m, 678, 7, { fill: GILT }) + poly(c, [[m - 4, 680], [m + 4, 680], [m + 8, 698], [m - 8, 698]], GILT);
    OR_OPT.forEach((k) => {
      const n = LEAVES[k][i]; const out = n > 1 ? 5 : n;
      let g = '';
      if (n) { g += box(c, m - 116, 658, 232, 52, LACQUER, 3, GILT, 3); span(0, out - 1).forEach((q) => { const px = m + (n > 1 ? (q - 2) * 58 : 0); g += `<g class="${P}-mv" style="animation:${P}-u ${1.8 + q * 0.2}s ease-in-out infinite">${box(c, px - 24, 624 - (q % 2) * 12, 48, 66, '#fff', 3, CORAL, 4) + seg(c, px - 12, 644 - (q % 2) * 12, px + 12, 644 - (q % 2) * 12, BRICK, 4) + seg(c, px - 12, 658 - (q % 2) * 12, px + 12, 658 - (q % 2) * 12, BRICK, 4)}</g>`; }); }
      g += mid(c, m, 994, t.leave[n > 1 || (n === 0 && t.zeroMany) ? 1 : 0], 470, { size: 34, fill: i ? '#FFB3A3' : MINT, weight: 600 });
      g += (n > 1 ? mid(c, m, 816, t.upto, 300, { size: 31, fill: '#FFB3A3' }) : '') + num(c, m, 940, String(n), { size: c.rtl ? 116 : 114, fill: n ? CORAL : IVORY, anchor: 'middle', font: 'serif' }) + t.verdict[k][i].map((l, q) => mid(c, m, 1052 + q * 50, l, 480, { size: 37, fill: '#fff', weight: 500 })).join('');
      s += on(k, g, ` data-leave${i}="${n}"`);
    });
  });
  return s + done(c, t, 1204, css, P);
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const toggles = (w, opts, def) => ({ type: 'toggles', label: w.label, options: opts.map((value, i) => ({ value, label: w.options[i], on: def[value] })), readout: (v) => w.say(v) });
export const trajetControls = (locale) => choice(words(locale).trajet, TR_OPT, TR_DEF);
export const clesControls = (locale) => toggles(words(locale).cles, CL_OPT, CL_DEF);
export const cheminsControls = (locale) => toggles(words(locale).chemins, RO_OPT, RO_DEF);
export const ordreControls = (locale) => choice(words(locale).ordre, OR_OPT, OR_DEF);
export function douteControls(locale) {
  const w = words(locale).doute;
  return { type: 'range', label: w.label, min: DO.min, max: DO.max, step: DO.step, default: DO.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
