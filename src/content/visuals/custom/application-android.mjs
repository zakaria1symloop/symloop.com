// Bespoke animated figures for the 2027 post "Créer une application Android" (it works on the director's phone; and on the road?).
// One world: a farm road before sunrise, milk cans, a collector's tank truck, and phones drawn as real objects.
//  coverArt():     the cover; five phones stand in the grass like milk cans, each with its own mishap, while the truck comes.
//  cinq():         reader-driven choice (data-choice: five phones): the truck's dashboard, one phone in its holder.
//  permissions():  reader-driven toggles (data-t-camera, -position, -notif, -photos): taps on a milk pipe, five cans to fill.
//  tournee():      reader-driven range (data-v, 1 to 8): the sun climbs, two cans of battery empty, two trails of points.
//  inventaire():   reader-driven range (data-v, 8 to 14): a drawer of 14 phones, and a gate that lets versions in.
//  chemins():      reader-driven choice (data-choice: play, equipe, apk): three roads on a map, from the dairy to the phones.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic; numbers and equations are drawn left
// to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, CI_OPT, CI_DEF, PE_OPT, PE_DEF, JOBS, direct, directs, detours, TO, left, points, IN, VERS, accepted, versions, trials, CH_OPT, CH_DEF,
} from './application-android-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#0D1F26'; const PINE = '#16363A'; const MOSS = '#23524E'; const MILK = '#FBF5E8'; const CORAL = '#FF7A62'; const PEACH = '#FFC7A3';
const STEEL = '#A7B9BC'; const SLATE = '#5F7A7F'; const LEAF = '#7FCFA6'; const PLUM = '#53324F'; const INK = '#0A171C'; const MIST = '#CFE0DC';

const r1 = (n) => Number(n).toFixed(1);
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a smooth curve through points [x, y], drawn as quadratic arcs between the middles
const flow = (c, p) => { let d = `M ${r1(c.X(p[0][0]))} ${r1(p[0][1])}`; for (let i = 1; i < p.length - 1; i += 1) { const last = i === p.length - 2; const ex = last ? p[i + 1][0] : (p[i][0] + p[i + 1][0]) / 2; const ey = last ? p[i + 1][1] : (p[i][1] + p[i + 1][1]) / 2; d += ` Q ${r1(c.X(p[i][0]))} ${r1(p[i][1])} ${r1(c.X(ex))} ${r1(ey)}`; } return d; };
const box = (c, x, y, w, h, fill, r = 0, stroke = 'none', sw = 0, dash = '') => rect(c, x, y, w, h, { fill, stroke, sw, r, dash });
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and equations keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: CORAL });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const KEYS = (P) => `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { n += 1; const L = [].concat(ks); const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${L.includes(k0) ? 1 : 0}">${inner}</g>`; }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };
const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient>`;
const clip = (c, id, x, y, w, h, r = 0) => `<clipPath id="${id}"><rect x="${c.RX(x, w)}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`;

// ── shared drawings ───────────────────────────────────────────────────────
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 7) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const DAWN = [[0, '#0D1F26'], [0.42, '#3A2F4D'], [0.72, '#B65A5C'], [1, '#FFB48C']];
// a strip of dawn: sky, two ridges and a field; the sun sits at (sx, sy)
function dawn(c, P, x, y, w, h, o = {}) {
  const hz = y + h * (o.hz || 0.62); const at = (f) => x + w * f;
  return `<defs>${grad(`${P}-sky`, DAWN)}${clip(c, `${P}-cs`, x, y, w, h, o.r ?? 18)}</defs><g clip-path="url(#${P}-cs)"><rect x="${c.RX(x, w)}" y="${y}" width="${w}" height="${r1(hz - y + 20)}" fill="url(#${P}-sky)"/>`
    + (o.sun === false ? '' : circle(c, at(o.sx || 0.7), hz - (o.sy || 0), o.sr || 54, { fill: PEACH }) + circle(c, at(o.sx || 0.7), hz - (o.sy || 0), (o.sr || 54) * 0.68, { fill: '#FFE3C8' }))
    + (o.stars || [[0.08, 0.12], [0.2, 0.3], [0.33, 0.1], [0.47, 0.22], [0.86, 0.14], [0.95, 0.3]]).map(([a, b]) => circle(c, at(a), y + (hz - y) * b, 3, { fill: MIST })).join('')
    + `<path d="${flow(c, o.ridge ? o.ridge.map(([a, b]) => [at(a), hz + b]) : [[x, hz - 30], [at(0.12), hz - 78], [at(0.3), hz - 18], [at(0.5), hz - 66], [at(0.72), hz - 4], [at(0.9), hz - 52], [x + w, hz - 20]])} L ${c.X(x + w)} ${y + h} L ${c.X(x)} ${y + h} Z" fill="${PLUM}"/>`
    + `<path d="${flow(c, [[x, hz + 16], [at(0.2), hz - 28], [at(0.42), hz + 26], [at(0.66), hz - 16], [at(0.86), hz + 20], [x + w, hz - 2]])} L ${c.X(x + w)} ${y + h} L ${c.X(x)} ${y + h} Z" fill="${PINE}"/>${o.inner || ''}</g>`;
}
// a milk can: (x, y) is the middle of its base, 150 s wide and 236 s high; level from 0 to 1
function can(c, P, id, x, y, s, level, o = {}) {
  const w = 128 * s; const h = 150 * s; const bx = x - w / 2; const by = y - h; const col = o.col || STEEL; const lv = Math.max(0, Math.min(1, level));
  return poly(c, [[bx + 4 * s, by + 6 * s], [x - 40 * s, by - 40 * s], [x + 40 * s, by - 40 * s], [bx + w - 4 * s, by + 6 * s]], col) + box(c, x - 38 * s, by - 62 * s, 76 * s, 26 * s, col, 4 * s) + box(c, x - 50 * s, by - 78 * s, 100 * s, 20 * s, o.lid || SLATE, 9 * s)
    + trail(c, [[bx + 6 * s, by + 26 * s], [bx - 14 * s, by + 14 * s], [bx - 8 * s, by - 18 * s], [bx + 22 * s, by - 16 * s]], o.lid || SLATE, 8 * s) + trail(c, [[bx + w - 6 * s, by + 26 * s], [bx + w + 14 * s, by + 14 * s], [bx + w + 8 * s, by - 18 * s], [bx + w - 22 * s, by - 16 * s]], o.lid || SLATE, 8 * s)
    + box(c, bx, by, w, h, col, 14 * s) + box(c, bx + 12 * s, by + 12 * s, w - 24 * s, h - 24 * s, INK, 8 * s) + (lv > 0 ? box(c, bx + 12 * s, by + 12 * s + (h - 24 * s) * (1 - lv), w - 24 * s, (h - 24 * s) * lv, o.milk || MILK, 8 * s) : '');
}
// the collector's tank truck, driving to the end side; about 330 s wide, wheels on y
function truck(c, x, y, s, o = {}) {
  const b = (a, w, t, h, f, r = 4) => box(c, x + a * s, y - t * s, w * s, h * s, f, r * s); const wheel = (a) => circle(c, x + a * s, y - 20 * s, 21 * s, { fill: INK }) + circle(c, x + a * s, y - 20 * s, 9 * s, { fill: STEEL });
  return b(4, 300, 44, 14, INK) + b(0, 196, 134, 92, MILK, 40) + b(0, 196, 96, 16, CORAL, 6) + b(76, 40, 146, 16, STEEL, 5) + poly(c, [[x + 206 * s, y - 38 * s], [x + 206 * s, y - 138 * s], [x + 262 * s, y - 138 * s], [x + 294 * s, y - 88 * s], [x + 318 * s, y - 80 * s], [x + 318 * s, y - 38 * s]], o.col || LEAF, o.col || LEAF, 5 * s)
    + poly(c, [[x + 222 * s, y - 90 * s], [x + 222 * s, y - 124 * s], [x + 256 * s, y - 124 * s], [x + 276 * s, y - 90 * s]], INK) + circle(c, x + 312 * s, y - 62 * s, 8 * s, { fill: PEACH }) + [44, 100, 262].map(wheel).join('');
}
const farm = (c, x, y, s, col = CORAL, roof = MILK) => box(c, x - 24 * s, y - 34 * s, 48 * s, 34 * s, col) + poly(c, [[x - 32 * s, y - 32 * s], [x - 18 * s, y - 58 * s], [x + 18 * s, y - 58 * s], [x + 32 * s, y - 32 * s]], roof) + box(c, x - 8 * s, y - 22 * s, 16 * s, 22 * s, INK);
// a phone seen from the front; the inner drawing is up to the caller. Screen: x+12, y+14, w-24, h-28
const phone = (c, x, y, w, h, scr = MILK, o = {}) => box(c, x + w - 3, y + h * 0.24, 9, h * 0.13, o.edge || SLATE, 4) + box(c, x, y, w, h, o.body || INK, w * 0.13, o.edge || SLATE, o.sw || 5) + box(c, x + w * 0.05, y + w * 0.055, w * 0.9, h - w * 0.11, scr, w * 0.085) + circle(c, x + w / 2, y + w * 0.12, w * 0.024, { fill: SLATE });
const bell = (c, x, y, s, col) => `<path d="M ${r1(c.X(x) - 22 * s)} ${r1(y + 12 * s)} q ${7 * s} ${-6 * s} ${7 * s} ${-24 * s} a ${15 * s} ${15 * s} 0 0 1 ${30 * s} 0 q 0 ${18 * s} ${7 * s} ${24 * s} Z" fill="${col}"/>` + circle(c, x, y + 19 * s, 6 * s, { fill: col });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'an0'; const H = 670; const css = KEYS(P);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dawn(c, P, 0, 0, 1200, H, { hz: 0.65, ridge: [[0, -34], [0.12, -44], [0.3, -26], [0.5, -64], [0.72, -14], [0.9, -66], [1, -40]], stars: [[0.42, 0.06], [0.55, 0.13], [0.965, 0.3], [0.9, 0.42], [0.64, 0.05]], sx: 0.82, sr: 76, sy: 16, r: 0, inner: `<path d="${flow(c, [[-20, 640], [260, 560], [620, 610], [900, 540], [1220, 480]])}" fill="none" stroke="${NIGHT}" stroke-width="86"/><path class="${P}-mv" style="animation:${P}-l 2.4s linear infinite" d="${flow(c, [[-20, 640], [260, 560], [620, 610], [900, 540], [1220, 480]])}" fill="none" stroke="${PEACH}" stroke-width="5" stroke-dasharray="26 22"/>` });
  s += `<g class="${P}-mv" style="animation:${P}-u 1.1s ease-in-out infinite">${truck(c, 60, 604, 0.98)}</g>`;
  // five phones stand on the verge, as cans do
  const px = (i) => 476 + i * 136; const py = (i) => 452 - i * 13; const W0 = 104; const H0 = 194;
  span(0, 4).forEach((i) => {
    const x = px(i); const y = py(i); const m = x + W0 / 2; const scr = i === 1 ? '#0A1216' : MILK;
    s += phone(c, x, y, W0, H0, scr);
    if (i === 0) s += can(c, P, 'a', m, y + 116, 0.36, 0.9) + box(c, x + 16, y + 138, W0 - 32, 14, CORAL, 7);
    if (i === 1) s += [[-24, 148], [-8, 122]].map(([a, b]) => circle(c, m + a, y + b, 6, { fill: LEAF })).join('') + trail(c, [[m, 108 + y], [m + 28, 60 + y]], CORAL, 4, ' stroke-dasharray="3 12"');
    if (i === 2) s += bell(c, m, y + 90, 1.05, SLATE) + seg(c, m - 28, y + 122, m + 28, y + 58, CORAL, 7);
    if (i === 3) s += trail(c, [[x + 20, y + 40], [m + 4, y + 84], [m - 14, y + 104], [x + W0 - 16, y + 160]], CORAL, 6) + trail(c, [[m + 4, y + 84], [x + W0 - 18, y + 62]], CORAL, 4);
    if (i === 4) s += box(c, x + 14, y + 40, 76, 30, INK, 5) + box(c, x + 14, y + 82, 52, 30, INK, 5) + box(c, x + 14, y + 168, 76, 15, LEAF, 4);
    s += mv(P, `${P}-b 2.8s ease-in-out ${i * 0.45}s infinite`, rect(c, x - 9, y - 9, W0 + 18, H0 + 18, { stroke: PEACH, sw: 5, r: 20 }));
  });
  s += one(c, 60, 74, t.eyebrow, 800, { fill: PEACH, weight: 500 }) + one(c, 1140, 74, 'symloop.com', 240, { fill: PEACH, anchor: 'end' });
  t.title.forEach((l, k) => { s += one(c, 60, 168 + k * 92, l, 1060, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  s += one(c, 60, 322, t.subtitle[0], 520, { size: 38, fill: C.fg, weight: 400 }) + one(c, 60, 370, t.subtitle[1], 640, { size: 38, fill: C.fg, weight: 600 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. one phone in the holder, at 5:40 ───────────────────────────────────
export function cinq(t, rtl, k0 = CI_DEF) {
  const c = ctx(rtl); const P = 'anc'; const H = 1280; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H); const u = t.ui;
  // the windscreen and the dashboard
  s += dawn(c, P, 80, 166, 1040, 780, { hz: 0.27, sx: 0.88, sr: 42, sy: 6, r: 26, inner: poly(c, [[560, 392], [640, 392], [900, 600], [380, 600]], NIGHT) + trail(c, [[600, 398], [636, 590]], PEACH, 5, ' stroke-dasharray="16 16"') + farm(c, 1000, 408, 1.1) });
  s += box(c, 80, 476, 1040, 470, NIGHT, 26) + box(c, 80, 476, 1040, 40, NIGHT) + seg(c, 100, 478, 1100, 478, SLATE, 5);
  // the holder and the phone
  const X = 124; const Y = 208; const W0 = 336; const H0 = 684; const sx = X + 17; const sy = Y + 19; const sw = W0 - 34; const sh = H0 - 38; const m = X + W0 / 2;
  s += box(c, m - 40, 880, 80, 66, SLATE, 8) + box(c, X - 14, 640, W0 + 28, 34, SLATE, 10) + phone(c, X, Y, W0, H0, MILK, { sw: 7 }) + `<defs>${clip(c, `${P}-sc`, sx, sy, sw, sh, 26)}</defs>`;
  const bar = (str, col = MOSS) => box(c, sx, sy + 40, sw, 76, col) + mid(c, m, sy + 90, str, sw - 16, { size: 34, fill: MILK, weight: 600 });
  const scr = (k, inner) => on(k, `<g clip-path="url(#${P}-sc)">${inner}</g>`, ` data-phone="${k}"`);
  s += scr('plein', bar(u.photo) + box(c, sx + 26, sy + 146, sw - 52, 230, MIST, 12) + can(c, P, 'p', m, sy + 358, 1.02, 0.86) + box(c, sx + 26, sy + 408, sw - 52, 34, STEEL, 17) + box(c, sx + 26, sy + 408, sw - 52, 34, CORAL, 17) + mid(c, m, sy + 488, u.full, sw - 16, { size: 33, fill: INK }) + mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, sx + 18, sy + 138, sw - 36, 246, { stroke: CORAL, sw: 8, r: 16 })) + box(c, sx + 26, sy + 532, sw - 52, 74, INK, 14) + mid(c, m, sy + 580, u.lost, sw - 60, { size: 33, fill: CORAL, weight: 600 }));
  s += scr('veille', box(c, sx, sy, sw, sh, '#070E11') + mid(c, m, sy + 96, u.off, sw - 16, { size: 34, fill: STEEL }) + trail(c, [[sx + 60, sy + 560], [sx + 96, sy + 470]], LEAF, 10) + [[60, 560], [96, 470]].map(([a, b]) => circle(c, sx + a, sy + b, 15, { fill: LEAF })).join('') + trail(c, [[sx + 116, sy + 434], [sx + 170, sy + 330], [sx + 150, sy + 240], [sx + 226, sy + 176]], CORAL, 7, ' stroke-dasharray="4 20"') + farm(c, sx + 236, sy + 170, 0.8, SLATE, STEEL) + mid(c, sx + 214, sy + 420, u.hole, 160, { size: 38, fill: CORAL, weight: 600 }) + mv(P, `${P}-b 2.4s ease-in-out infinite`, circle(c, sx + 96, sy + 470, 30, { stroke: LEAF, sw: 6 })));
  s += scr('muet', bar(u.route) + [[u.old, CORAL, 160], [u.next, STEEL, 266]].map(([str, col, dy], i) => box(c, sx + 22, sy + dy, sw - 44, 86, i ? 'none' : MIST, 12, col, 5, i ? '10 10' : '') + farm(c, sx + 66, sy + dy + 68, 0.85, col, i ? SLATE : INK) + one(c, sx + 108, sy + dy + 55, str, 172, { size: 34, fill: i ? SLATE : INK, weight: i ? 400 : 600 })).join('') + bell(c, m, sy + 462, 2.1, STEEL) + seg(c, m - 58, sy + 524, m + 58, sy + 404, CORAL, 13) + mid(c, m, sy + 596, u.mute, sw - 16, { size: 34, fill: INK, weight: 600 }));
  s += scr('ancien', bar(u.big[0], STEEL) + [150, 210, 270].map((d) => box(c, sx + 26, sy + d, sw - 52, 38, MIST, 8)).join('') + trail(c, [[sx + 10, sy + 130], [sx + 120, sy + 250], [sx + 84, sy + 320], [sx + 200, sy + 420], [sx + sw, sy + 610]], SLATE, 4) + trail(c, [[sx + 120, sy + 250], [sx + sw, sy + 196]], SLATE, 3) + box(c, sx + 18, sy + 286, sw - 36, 252, INK, 18) + u.crash.map((l, i) => mid(c, m, sy + 344 + i * 44, l, sw - 44, { size: 35, fill: MILK, weight: 600 })).join('') + box(c, sx + 58, sy + 436, sw - 116, 70, CORAL, 12) + mid(c, m, sy + 482, u.close, sw - 126, { size: 33, fill: INK, weight: 600 }) + mv(P, `${P}-b 1.5s ease-in-out infinite`, rect(c, sx + 12, sy + 280, sw - 24, 264, { stroke: CORAL, sw: 7, r: 22 })));
  s += scr('grand', bar(u.old) + u.big.map((l, i) => one(c, sx + 18, sy + 206 + i * 84, l, 400, { size: 82, font: 'serif', fill: INK })).join('') + box(c, sx + 22, sy + 340, sw - 44, 206, 'none', 14, INK, 6) + num(c, m, sy + 498, '85', { size: 150, fill: INK, anchor: 'middle', font: 'serif' }) + box(c, sx + 22, sy + 602, sw - 44, 120, LEAF, 16));
  s += on('grand', rect(c, X + 40, Y + H0 + 4, W0 - 80, 58, { stroke: LEAF, sw: 5, r: 12, dash: '12 10', fill: NIGHT }) + mid(c, m, Y + H0 + 45, u.ok, 250, { size: 34, fill: LEAF, weight: 600 }));
  // the clock and the two notes stuck on the dashboard
  s += box(c, 512, 206, 250, 96, INK, 16) + num(c, 637, 276, t.clock, { size: 66, fill: PEACH, anchor: 'middle', font: 'serif' }) + box(c, 512, 512, 570, 62, PINE, 10) + one(c, 534, 555, t.place, 540, { size: 32, fill: MIST });
  CI_OPT.forEach((k) => {
    s += on(k, box(c, 512, 592, 570, 160, CORAL, 12) + one(c, 534, 638, t.happens, 520, { size: 36, font: 'serif', fill: INK }) + t.what[k].map((l, i) => one(c, 534, 686 + i * 44, l, 540, { size: 32, fill: INK, weight: 500 })).join('')
      + box(c, 512, 766, 570, 160, MILK, 12) + one(c, 534, 812, t.cures, 520, { size: 36, font: 'serif', fill: '#1C6B52' }) + t.cure[k].map((l, i) => one(c, 534, 860 + i * 44, l, 540, { size: 32, fill: INK, weight: 500 })).join(''), ` data-note="${k}"`);
  });
  // the five phones on the seat
  CI_OPT.forEach((k, i) => { const x = 146 + i * 200; const y = 976;
    const small = (yy, lit) => phone(c, x, yy, 62, 104, lit ? CORAL : MIST, { sw: 3, edge: lit ? PEACH : SLATE });
    s += on(CI_OPT.filter((o) => o !== k), small(y, 0) + mid(c, x + 31, 1128, t.tab[i], 196, { size: 32, fill: STEEL })) + on(k, small(y - 12, 1) + mid(c, x + 31, 1128, t.tab[i], 196, { size: 34, fill: CORAL, weight: 600 }) + box(c, x - 20, 1140, 102, 6, CORAL, 3)); });
  return s + foot(c, t, 1202) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. taps on a milk pipe ────────────────────────────────────────────────
export function permissions(t, rtl, s0 = PE_DEF) {
  const c = ctx(rtl); const P = 'anp'; const H = 1265; const css = [base(P), KEYS(P)]; const when = toggler(P, css, s0); let s = top(c, t, H);
  s += box(c, 80, 166, 1040, 906, PINE, 24) + box(c, 80, 820, 1040, 252, MOSS, 24) + box(c, 80, 820, 1040, 40, MOSS) + span(0, 12).map((i) => seg(c, 80 + i * 86.6, 172, 80 + i * 86.6, 816, 'rgba(207,224,220,0.05)', 3)).join('');
  // the pipe runs along the parlour
  const PX = 80; s += box(c, PX, 322, 1040, 40, STEEL, 6) + box(c, PX, 330, 1040, 10, MILK, 5);
  const cx = (i) => 186 + i * 207;
  JOBS.forEach((j, i) => {
    const x = cx(i); const label = (col) => t.perm[i].filter(Boolean).map((l, k, a) => mid(c, x, (a.length === 1 ? 262 : 240) + k * 40, l, 204, { size: 32, fill: col, weight: 600 })).join('');
    s += box(c, x - 16, 356, 32, 44, STEEL) + box(c, x - 30, 396, 60, 40, SLATE, 8) + box(c, x - 13, 434, 26, 26, STEEL, 3);
    const stream = seg(c, x, 462, x, 640, MILK, 15) + `<g class="${P}-mv" style="animation:${P}-l 1s linear infinite">${seg(c, x, 462, x, 640, MIST, 5, ' stroke-dasharray="10 14"')}</g>`;
    const wide = box(c, x - 52, 378, 104, 16, LEAF, 8); const shut = box(c, x - 8, 340, 16, 78, CORAL, 8) + cross(c, x, 486, 13, CORAL, 7);
    const full = can(c, P, `f${i}`, x, 812, 1.0, 1) + mid(c, x, 756, t.yes, 110, { size: 32, fill: INK, weight: 600 });
    const way2 = box(c, x - 97, 974, 194, 84, CORAL, 10) + t.by[i].map((l, k) => mid(c, x, 1009 + k * 37, l, 194, { size: 31, fill: INK, weight: 600 })).join('');
    const side = trail(c, [[x + 30, 342], [x + 84, 392], [x + 84, 560], [x + 24, 640]], LEAF, 10);
    if (j === 'litres') s += label(MILK) + wide + stream + full + `<g data-job="${j}" data-way="direct"></g>`;
    else if (j === 'photos') s += when([{ photos: 1 }], label(LEAF) + wide + stream, ` data-tap="${j}:1"`) + when([{ photos: 0 }], label(CORAL) + shut, ` data-tap="${j}:0"`) + side + `<g class="${P}-mv" style="animation:${P}-l 1.2s linear infinite">${trail(c, [[x + 30, 342], [x + 84, 392], [x + 84, 560], [x + 24, 640]], MILK, 4, ' stroke-dasharray="8 16"')}</g>` + full + box(c, x - 97, 974, 194, 84, LEAF, 10) + t.by[i].map((l, k) => mid(c, x, 1009 + k * 37, l, 194, { size: 31, fill: INK, weight: 600 })).join('') + `<g data-job="${j}" data-way="direct"></g>`;
    else s += when([{ [j]: 1 }], label(LEAF) + wide + stream + full, ` data-tap="${j}:1" data-way="direct"`) + when([{ [j]: 0 }], label(CORAL) + shut + can(c, P, `h${i}`, x, 812, 1.0, 0.42, { milk: PEACH }) + way2 + trail(c, [[x, 966], [x, 944]], CORAL, 6) + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, x - 102, 969, 204, 94, { stroke: MILK, sw: 5, r: 14 })), ` data-tap="${j}:0" data-way="detour"`);
    s += t.job[i].map((l, k) => mid(c, x, 876 + k * 40, l, 204, { size: 33, fill: MILK, weight: 500 })).join('');
  });
  // the count: three taps change it
  span(0, 7).forEach((b) => { const q = { camera: b & 1, position: (b >> 1) & 1, notif: (b >> 2) & 1 }; const line = t.sum(directs(q), detours(q)); s += when([q], mid(c, 600, 1122, line, 1040, { size: 38, font: 'serif', fill: detours(q) ? PEACH : LEAF }), ` data-sum="${directs(q)}:${detours(q)}"`); });
  return s + foot(c, t, 1186) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. the sun climbs, the cans empty ─────────────────────────────────────
export function tournee(t, rtl, v0 = TO.def) {
  const c = ctx(rtl); const P = 'ant'; const H = 1190; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(TO.min, TO.max); let s = top(c, t, H);
  const TX = 316; const HW = 96; const tx = (h) => TX + h * HW;
  s += dawn(c, P, 80, 166, 1040, 300, { hz: 0.72, sun: false, r: 24 });
  // daylight grows with the hours
  vs.forEach((v) => { s += show([v], `<g clip-path="url(#${P}-cs)"><rect x="${c.RX(80, 1040)}" y="166" width="1040" height="300" fill="#8FC3CF" opacity="${(0.06 + v * 0.095).toFixed(2)}"/></g>`); });
  // the sun, one place for each hour
  vs.forEach((v) => { const x = tx(v); const y = 372 - Math.sin((v / 8) * 1.35) * 136; s += show([v], mv(P, `${P}-b 3s ease-in-out infinite`, circle(c, x, y, 62, { stroke: PEACH, sw: 4 })) + circle(c, x, y, 46, { fill: PEACH }) + circle(c, x, y, 32, { fill: '#FFE3C8' }), ` data-sun="${v}"`); });
  s += `<path d="${flow(c, [[80, 400], [300, 372], [560, 414], [820, 376], [1120, 398]])} L ${c.X(1120)} 474 L ${c.X(80)} 474 Z" fill="${PINE}"/>`;
  vs.forEach((v) => { s += show([v], truck(c, tx(v) - 168, 448, 0.5)); });
  // the hours
  s += seg(c, TX, 500, tx(8), 500, SLATE, 4) + span(0, 8).map((h) => seg(c, tx(h), 490, tx(h), 510, STEEL, 4) + (h % 2 ? '' : num(c, tx(h), 552, t.hour(TO.leave + h), { size: 32, fill: STEEL, anchor: 'middle' }))).join('');
  [1, 0].forEach((all, i) => {
    const y = 580 + i * 246; const col = all ? CORAL : LEAF;
    s += box(c, 80, y, 1040, 228, NIGHT, 20, all ? CORAL : LEAF, 3) + one(c, TX, y + 50, t.lane[i], 330, { size: 40, font: 'serif', fill: col });
    vs.forEach((v) => { const b = left(v, all); const pt = points(v, all);
      s += show([v], can(c, P, `${i}${v}`, 188, y + 214, 0.88, b / 100, { milk: b <= 20 ? CORAL : MILK, col: b ? STEEL : SLATE }) + box(c, 132, y + 118, 112, 54, INK, 12, col, 3) + num(c, 188, y + 158, `${b}%`, { size: 40, fill: MILK, anchor: 'middle', weight: 600 })
        + num(c, 1092, y + 58, String(pt), { size: 60, fill: C.fg, anchor: 'end', font: 'serif' }) + one(c, 1092 - 20 - String(pt).length * 32, y + 56, t.pts, 200, { size: 34, fill: STEEL, anchor: 'end' })
        + num(c, TX, y + 206, `${TO.start} − ${TO.own + (all ? TO.rec : TO.stop)} × ${v} = ${b} %`, { size: 36, fill: MIST }), ` data-lane="${all}" data-left="${b}" data-points="${pt}"`);
      // the trail of this hour
      const x0 = tx(v - 1); const from = vs.filter((z) => z >= v);
      s += show(from, all ? span(0, 5).map((k) => box(c, x0 + 5 + k * 15.4, y + 82, 9, 72, CORAL, 4)).join('') : span(0, 3).map((k) => farm(c, x0 + 13 + k * 23.4, y + 148, 0.36, LEAF, MILK) + circle(c, x0 + 13 + k * 23.4, y + 100, 5, { fill: LEAF }) + seg(c, x0 + 13 + k * 23.4, y + 104, x0 + 13 + k * 23.4, y + 122, LEAF, 3)).join(''), ` data-mark="${all}"`); });
    s += seg(c, TX, y + 118, tx(8), y + 118, 'rgba(167,185,188,0.22)', 3, ' stroke-dasharray="4 12"');
  });
  s += show([TO.max], box(c, tx(8) - 192, 655, 196, 86, INK, 12, CORAL, 5) + mid(c, tx(8) - 95, 711, t.off, 180, { size: 36, fill: CORAL, weight: 600 }), ' data-off="1"');
  return s + one(c, 1092, 786, t.key[0], 420, { size: 31, fill: STEEL, anchor: 'end' }) + one(c, 1092, 1032, t.key[1], 420, { size: 31, fill: STEEL, anchor: 'end' }) + foot(c, t, 1116) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. the drawer ─────────────────────────────────────────────────────────
export function inventaire(t, rtl, v0 = IN.def) {
  const c = ctx(rtl); const P = 'ani'; const H = 1258; const css = [base(P), KEYS(P)]; const show = ranger(P, css, v0); const vs = span(IN.min, IN.max); let s = top(c, t, H);
  // the drawer: a wooden box with nine slots and a handle
  s += box(c, 80, 166, 1040, 620, '#3B2A2E', 20) + box(c, 98, 184, 1004, 526, '#241A1E', 12) + box(c, 470, 728, 260, 30, STEEL, 15) + box(c, 490, 738, 220, 10, SLATE, 5);
  const CW = 1004 / 9; const cx = (v) => 98 + (v - 8) * CW + CW / 2; const pw = 74; const ph = 126;
  VERS.forEach((v, i) => {
    if (i) s += seg(c, 98 + i * CW, 190, 98 + i * CW, 704, '#3B2A2E', 6);
    const inn = vs.filter((m) => v >= m); const outt = vs.filter((m) => v < m);
    span(0, IN.stock[v] - 1).forEach((k) => { const x = cx(v) - pw / 2; const y = 500 - k * 142;
      s += show(inn, phone(c, x, y, pw, ph, MILK, { sw: 3 }) + can(c, P, `${v}${k}`, cx(v), y + 84, 0.27, 0.8) + tick(c, cx(v), y + 104, 10, '#1C6B52', 6), ' data-in="1"')
        + show(outt, box(c, x, y, pw, ph, '#4C3C41', 10, SLATE, 3) + box(c, x + 10, y + 10, 24, 34, '#241A1E', 8) + circle(c, x + 22, y + 20, 6, { fill: SLATE }) + circle(c, x + 22, y + 34, 6, { fill: SLATE }), ' data-out="1"'); });
    s += show(inn, num(c, cx(v), 686, String(v), { size: 42, fill: PEACH, anchor: 'middle', font: 'serif' })) + show(outt, num(c, cx(v), 686, String(v), { size: 38, fill: SLATE, anchor: 'middle', font: 'serif' }));
  });
  // the gate slides from slot to slot
  vs.forEach((m) => { const x = 98 + (m - 8) * CW + (m === 8 ? 4 : 0); s += show([m], box(c, x - 6, 176, 12, 540, CORAL, 6) + poly(c, [[x + 6, 196], [x + 52, 214], [x + 6, 232]], CORAL) + mv(P, `${P}-b 2s ease-in-out infinite`, box(c, x - 13, 170, 26, 552, 'rgba(255,122,98,0.35)', 12)), ` data-gate="${m}"`); });
  s += one(c, 112, 757, t.axis, 340, { size: 33, fill: PEACH });
  // three counts
  [0, 1, 2].forEach((i) => { const x = 80 + i * 352; const col = [LEAF, PEACH, CORAL][i];
    s += box(c, x, 810, 336, 250, NIGHT, 18, col, 3) + t.num[i].map((l, k) => mid(c, x + 168, 988 + k * 42, l, 326, { size: 33, fill: MIST })).join('');
    vs.forEach((m) => { const n = [accepted(m), versions(m), trials(m)][i]; s += show([m], num(c, x + 168, 930, String(n), { size: 118, fill: col, anchor: 'middle', font: 'serif' }), ` data-num${i}="${n}"`); }); });
  vs.forEach((m) => { s += show([m], num(c, 600, 1112, `${versions(m)} × ${IN.checks} = ${trials(m)}`, { size: 42, fill: C.fg, anchor: 'middle', font: 'serif' })); });
  return s + foot(c, t, 1180) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. three roads on a map ───────────────────────────────────────────────
export function chemins(t, rtl, k0 = CH_DEF) {
  const c = ctx(rtl); const P = 'anr'; const H = 1235; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H);
  // the map: fields seen from above
  s += `<defs>${clip(c, `${P}-m`, 80, 166, 1040, 520, 24)}</defs><g clip-path="url(#${P}-m)">${box(c, 80, 166, 1040, 520, PINE)}${poly(c, [[80, 166], [420, 166], [350, 330], [80, 380]], MOSS)}${poly(c, [[760, 166], [1120, 166], [1120, 300], [820, 340]], '#1B4543')}${poly(c, [[300, 686], [380, 520], [720, 560], [760, 686]], MOSS)}${span(0, 7).map((i) => seg(c, 96 + i * 38, 196, 84 + i * 32, 350, 'rgba(207,224,220,0.10)', 5)).join('')}${span(0, 9).map((i) => seg(c, 400 + i * 36, 560 + i * 3, 372 + i * 40, 684, 'rgba(207,224,220,0.10)', 5)).join('')}</g>`;
  const road = [[[214, 400], [300, 268], [520, 242], [680, 268], [836, 372]], [[214, 426], [420, 432], [560, 416], [700, 430], [836, 426]], [[214, 452], [320, 604], [520, 620], [700, 596], [836, 480]]];
  const RY = [256, 424, 608]; const LX = 440;
  CH_OPT.forEach((k, i) => {
    const d = flow(c, road[i]); const p = (col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
    s += p(NIGHT, 44) + p(SLATE, 34) + p(NIGHT, 4, ' stroke-dasharray="16 18"');
    s += on(k, p(CORAL, 48) + p(MILK, 32) + `<path class="${P}-mv" style="animation:${P}-l 1.1s linear infinite" d="${d}" fill="none" stroke="${CORAL}" stroke-width="8" stroke-dasharray="20 28"/>`, ` data-road="${k}"`);
    const sign = (bg, fg) => box(c, LX - 122, RY[i] - 34, 244, 68, bg, 12, NIGHT, 4) + mid(c, LX, RY[i] + 13, t.road[i], 236, { size: 38, font: 'serif', fill: fg });
    s += on(CH_OPT.filter((o) => o !== k), sign(PINE, MIST)) + on(k, sign(CORAL, INK) + box(c, 574, RY[i] - 32, 194, 64, INK, 32, PEACH, 4) + mid(c, 671, RY[i] + 11, t.gate[i], 188, { size: 32, fill: PEACH, weight: 600 }));
  });
  // the dairy
  s += box(c, 112, 376, 128, 100, MILK, 8) + poly(c, [[100, 380], [176, 316], [252, 380]], CORAL) + box(c, 156, 420, 40, 56, INK, 4) + box(c, 222, 340, 34, 136, STEEL, 17) + mid(c, 180, 298, t.home, 180, { size: 34, fill: MILK, weight: 600 });
  // the 14 phones of the collectors
  span(0, 13).forEach((n) => { const x = 858 + (n % 5) * 48; const y = 306 + Math.floor(n / 5) * 86; const lit = (col) => phone(c, x, y, 38, 72, col, { sw: 2.5 });
    s += on(['play', 'equipe'], lit(LEAF) + tick(c, x + 19, y + 38, 9, INK, 5)) + on('apk', lit(PEACH) + circle(c, x + 19, y + 38, 6, { fill: INK })); });
  s += num(c, 972, 288, '14', { size: 44, fill: MILK, anchor: 'middle', font: 'serif' }) + CH_OPT.map((k) => on(k, box(c, 782, 182, 324, 56, INK, 12) + mid(c, 944, 221, t.ends[k], 328, { size: 30, fill: k === 'apk' ? PEACH : LEAF, weight: 600 }))).join('');
  // the three questions, answered for the chosen road
  [0, 1, 2].forEach((r) => { const y = 706 + r * 128; s += box(c, 80, y, 1040, 116, r % 2 ? NIGHT : PINE, 14) + box(c, 80, y, 12, 116, [LEAF, PEACH, CORAL][r], 6) + one(c, 116, y + 70, t.row[r], 290, { size: 36, font: 'serif', fill: [LEAF, PEACH, CORAL][r] }); });
  CH_OPT.forEach((k) => { s += on(k, [0, 1, 2].map((r) => t.cell[k][r].map((l, i) => one(c, 440, 754 + r * 128 + i * 44, l, 660, { size: 36, fill: MILK })).join('')).join(''), ` data-cells="${k}"`); });
  return s + foot(c, t, 1146) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const range = (w, Q) => ({ type: 'range', label: w.label, min: Q.min, max: Q.max, step: 1, default: Q.def, format: (v) => w.format(v), readout: (v) => w.say(v) });
export const cinqControls = (locale) => choice(words(locale).cinq, CI_OPT, CI_DEF);
export const cheminsControls = (locale) => choice(words(locale).chemins, CH_OPT, CH_DEF);
export const tourneeControls = (locale) => range(words(locale).tournee, TO);
export const inventaireControls = (locale) => range(words(locale).inventaire, IN);
export function permissionsControls(locale) {
  const w = words(locale).permissions;
  return { type: 'toggles', label: w.label, options: PE_OPT.map((value, i) => ({ value, label: w.options[i], on: PE_DEF[value] })), readout: (v) => w.say(v) };
}
