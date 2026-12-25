// Bespoke animated figures for the 2027 post "Application covoiturage" (a carpooling app for a company, a campus or between towns).
// One world: a child's road rug with wooden toys, seen from above. A thick woven rug, soft charcoal roads with cream stitches, felt
// patches, painted wooden cars with round HOLES for seats and wooden peg people that fit the holes.
// The idea that carries the subject: an empty seat is an empty hole, everybody sees it at a glance.
//  coverArt():  the cover; a big wooden car on a bend, three heads and one empty hole, on the far side of the title.
//  tapis():     reader-driven range (data-v, cars that agree to share): the site, its 50 places, the road in front.
//  boite():     reader-driven range (data-v, people registered): a shape-sorter box of 12 holes against a box of 2.
//  portail():   reader-driven choice (data-choice: what happens on Tuesday evening): the gate, a wooden clock, passenger 7.
//  route():     reader-driven toggles (data-t-...: the requests): four felt towns, three seats cut into three segments.
//  tuiles():    reader-driven choice (data-choice: who is looking): a peg person and eight wooden tiles.
// A state never relies on colour alone: each one has a sign, a shape or a word. Coordinates are logical and mirrored for Arabic;
// numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 32 px.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, CARS, PLACES, TA, lot, BO, AREAS, HOURS, BOXES, FEW, SEATS4, TWO, boxes, dense, PO_OPT, PO_DEF, evening, hm, SEATS, SEGS, RO_OPT, RO_DEF, ASK, no, seats, TU_OPT, TU_DEF, TILES, open8,
} from './tapis-jouets-strings.mjs';

export const STRINGS = DRAWN;

const BRICK = '#B9442F'; const RED = '#D65A41'; const YEL = '#F7CE5B'; const BLU = '#9CCBE4'; const GRN = '#8FB05F'; const MOSS = '#6F8F45'; const WOOD = '#E6B87F'; const WOODD = '#B47F45'; const INK = '#2F2F36'; const ROAD = '#4B4C54'; const HOLE = '#2B2622'; const CREAM = '#FFF3DA'; const SKIN = '#F0C795'; const WHITE = '#FFFFFF';
const DARK = { [RED]: '#9C3826', [YEL]: '#C99A2A', [BLU]: '#5F93B0', [GRN]: '#5E7C36', [WOOD]: WOODD, [CREAM]: '#D9C79E', [ROAD]: '#2C2D33' };

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
// toggles: a set of states is written as the fewest rules that cover it (a rule only names the toggles that matter)
const shrink = (list, opts) => {
  let level = new Map(list.map((q) => { const s = opts.map((o) => (q[o] ? '1' : '0')).join(''); return [s, s]; })); const all = [...level.keys()]; const prime = new Set();
  while (level.size) { const next = new Map(); const used = new Set(); const A = [...level.keys()]; const has = new Set(A); A.forEach((a) => { for (let i = 0; i < a.length; i += 1) if (a[i] === '0') { const b = `${a.slice(0, i)}1${a.slice(i + 1)}`; if (has.has(b)) { used.add(a); used.add(b); const m = `${a.slice(0, i)}-${a.slice(i + 1)}`; next.set(m, m); } } }); A.forEach((a) => { if (!used.has(a)) prime.add(a); }); level = next; }
  const covers = (p, s) => [...p].every((ch, i) => ch === '-' || ch === s[i]); let left = all; const out = [];
  while (left.length) { let best = null; let m = 0; prime.forEach((p) => { const n = left.filter((s) => covers(p, s)).length; if (n > m) { m = n; best = p; } }); out.push(best); left = left.filter((s) => !covers(best, s)); }
  return out.map((p) => Object.fromEntries(opts.flatMap((o, i) => (p[i] === '-' ? [] : [[o, p[i] === '1']]))));
};
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${shrink(list, opts).map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
const poly = (c, p, fill, extra = '') => `<path d="M${p.map((a) => pt(c, a)).join('L')}Z" fill="${fill}"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const rim = (c, x, y, w, h, col, sw = 3, r = 0, extra = '') => box(c, x, y, w, h, 'none', r, ` stroke="${col}" stroke-width="${sw}"${extra}`);
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const ring = (c, x, y, r, col, sw = 3, extra = '') => disc(c, x, y, r, 'none', ` stroke="${col}" stroke-width="${r1(sw)}"${extra}`);
const line = (c, pts, col, w = 4, extra = '') => `<path d="M${pts.map((a) => pt(c, a)).join('L')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const curve = (c, p, col, w, extra = '') => `<path d="M${pt(c, p[0])}C${p.slice(1).map((a) => pt(c, a)).join(' ')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round"${extra}/>`;
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const go = (c, x, y, s, col, w = 9) => many(c, [[[x - s, y], [x + s, y]], [[x + s * 0.2, y - s * 0.7], [x + s, y], [x + s * 0.2, y + s * 0.7]]], col, w);
const STITCH = ' stroke-dasharray="16 11"';
// a felt patch: a soft shadow, a flat colour, a row of stitches just inside the edge
const felt = (c, x, y, w, h, fill, thread = CREAM, r = 26) => box(c, x, y + 7, w, h, 'rgba(30,20,10,.22)', r) + box(c, x, y, w, h, fill, r) + rim(c, x + 11, y + 11, w - 22, h - 22, thread, 4, Math.max(4, r - 9), STITCH);
// a painted wooden block: its thickness shows below
const block = (c, x, y, w, h, fill, r = 18, d = 12) => box(c, x, y + d, w, h, DARK[fill] || WOODD, r) + box(c, x, y, w, h, fill, r) + line(c, [[x + r, y + 7], [x + w - r, y + 7]], 'rgba(255,255,255,.45)', 5);
const grain = (c, x, y, w, h) => many(c, [0.24, 0.5, 0.78].map((k, i) => [[x + w * (0.06 + i * 0.05), y + h * k], [x + w * (0.8 - i * 0.12), y + h * k]]), 'rgba(140,90,40,.28)', 3);
// a head seen from above in its hole: shoulders, then a wooden ball, or a headscarf around it
const head = (c, x, y, r, col, scarf) => disc(c, x, y, r, col) + (scarf ? disc(c, x, y - r * 0.06, r * 0.8, scarf) + disc(c, x + r * 0.12, y, r * 0.46, SKIN) : disc(c, x, y, r * 0.66, SKIN)) + disc(c, x - r * 0.18, y - r * 0.22, r * 0.16, 'rgba(255,255,255,.7)');
const hole = (c, x, y, r) => disc(c, x, y, r, HOLE) + ring(c, x, y, r, 'rgba(255,255,255,.55)', r * 0.16);
// many empty holes at once, written as dots of a single path
const dots = (c, pts, r) => { const L = pts.map(([x, y]) => [[x, y], [x + 0.1, y]]); return many(c, L, 'rgba(255,255,255,.5)', r * 2.18) + many(c, L, HOLE, r * 1.86); };
// a wooden car from above, driving towards the reading direction. at(i): centre of hole i (0 is the driver)
const holes = (x, y, w, h) => [[x + w * 0.1, y - h * 0.2], [x + w * 0.1, y + h * 0.2], [x - w * 0.24, y - h * 0.2], [x - w * 0.24, y + h * 0.2]];
const car = (c, x, y, w, h, col, extra = '') => {
  const a = x - w / 2; const b = y - h / 2; const d = h * 0.1;
  return [[0.2, -1], [0.72, -1], [0.2, 1], [0.72, 1]].map(([k, s]) => box(c, a + w * k - w * 0.08, y + s * h * 0.5 - h * 0.09 + (s > 0 ? d * 0.5 : 0), w * 0.18, h * 0.18, INK, h * 0.05)).join('') + box(c, a, b + d, w, h, DARK[col] || WOODD, h * 0.3) + box(c, a, b, w, h, col, h * 0.3) + box(c, a + w * 0.76, b + h * 0.16, w * 0.09, h * 0.68, 'rgba(255,255,255,.75)', h * 0.06) + holes(x, y, w, h).map(([p, q]) => hole(c, p, q, h * 0.155)).join('') + extra;
};
// a peg person standing, feet at (x, y), about 150 units tall
const peg = (c, x, y, s, col, o = {}) => {
  const X = (a) => x + a * s; const Y = (b) => y + b * s; const D = DARK[col] || WOODD; const body = (k, dx) => `<path d="M${pt(c, [X(-24 + dx), Y(-8)])}L${pt(c, [X(-17 + dx), Y(-66)])}Q${pt(c, [X(0), Y(-86)])} ${pt(c, [X(17 + dx), Y(-66)])}L${pt(c, [X(24 + dx), Y(-8)])}Q${pt(c, [X(0), Y(8)])} ${pt(c, [X(-24 + dx), Y(-8)])}Z" fill="${k}"/>`;
  const veil = o.scarf ? `<path d="M${pt(c, [X(-26), Y(-100)])}A${r1(26 * s)} ${r1(27 * s)} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [X(26), Y(-100)])}L${pt(c, [X(24), Y(-62)])}Q${pt(c, [X(0), Y(-44)])} ${pt(c, [X(-24), Y(-62)])}Z" fill="${o.scarf}"/>` + disc(c, X(0), Y(-98), 15 * s, SKIN) : disc(c, X(0), Y(-100), 23 * s, SKIN) + disc(c, X(-8), Y(-108), 5 * s, 'rgba(255,255,255,.7)');
  return `<ellipse cx="${r1(c.X(X(6)))}" cy="${r1(Y(0))}" rx="${r1(30 * s)}" ry="${r1(9 * s)}" fill="rgba(30,20,10,.28)"/>` + body(D, 2.5) + body(col, 0) + veil;
};
const house = (c, x, y, s, wall, roof) => box(c, x - 22 * s, y - 34 * s, 44 * s, 34 * s, wall) + poly(c, [[x - 28 * s, y - 32 * s], [x, y - 58 * s], [x + 28 * s, y - 32 * s]], roof) + box(c, x - 7 * s, y - 18 * s, 14 * s, 18 * s, INK);
const tree = (c, x, y, s) => box(c, x - 4 * s, y - 14 * s, 8 * s, 14 * s, WOODD) + disc(c, x, y - 30 * s, 20 * s, '#4F6E2C') + disc(c, x - 5 * s, y - 36 * s, 9 * s, GRN);
const lock = (c, x, y, s, col) => `<path d="M${pt(c, [x - 11 * s, y])}V${r1(y - 10 * s)}A${r1(11 * s)} ${r1(11 * s)} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [x + 11 * s, y - 10 * s])}V${r1(y)}" fill="none" stroke="${col}" stroke-width="${r1(6 * s)}"/>` + box(c, x - 18 * s, y - 2 * s, 36 * s, 26 * s, col, 5 * s);
const eye = (c, x, y, s, col) => `<path d="M${pt(c, [x - 24 * s, y])}Q${pt(c, [x, y - 26 * s])} ${pt(c, [x + 24 * s, y])}Q${pt(c, [x, y + 26 * s])} ${pt(c, [x - 24 * s, y])}Z" fill="${WHITE}" stroke="${col}" stroke-width="${r1(5 * s)}"/>` + disc(c, x, y, 8 * s, col);

// ── the rug: weave, stitched edge, a felt label for the title, a road for the note ──
const weave = (P) => `<defs><pattern id="${P}-we" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M1 3H8M9 9H16" stroke="rgba(255,255,255,.13)" stroke-width="3"/><path d="M9 3H16M1 9H8" stroke="rgba(40,20,0,.07)" stroke-width="3"/></pattern></defs>`;
const KEYS = (P) => `@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes ${P}-pl{0%,100%{opacity:.76}50%{opacity:1}}@keyframes ${P}-go{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--dx))}}@keyframes ${P}-in{0%{transform:translateY(-26px)}100%{transform:translateY(0)}}`;
const mv = (P, anim, inner, style = '', extra = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}"${extra}>${inner}</g>`;
const rug = (c, P, y, H, ground, thread = CREAM) => weave(P) + box(c, 24, y, 1152, H, ground, 20) + box(c, 24, y, 1152, H, `url(#${P}-we)`, 20) + rim(c, 36, y + 12, 1128, H - 24, thread, 5, 14, STITCH);
const sheet = (c, t, H, P, ground, label = CREAM, thread = BRICK) => open(H, t.title, t.alt) + rug(c, P, 20, H - 40, ground) + felt(c, 60, 48, 1080, 138, label, thread) + one(c, 96, 108, t.title, 1010, { size: 54, weight: 800 }) + one(c, 96, 155, t.header, 1010, { size: 35 });
const foot = (c, H, note) => box(c, 60, H - 122, 1080, 74, ROAD, 18) + line(c, [[84, H - 110], [1116, H - 110]], CREAM, 4, ' stroke-dasharray="22 18"') + one(c, 92, H - 68, note, 1010, { size: 34, fill: WHITE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tj0'; const H = 670; const x0 = 742; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + weave(P) + box(c, 0, 0, 1200, H, CREAM);
  const art = box(c, x0, 0, 458, H, BRICK) + box(c, x0, 0, 458, H, `url(#${P}-we)`) + felt(c, 960, -60, 300, 250, GRN) + felt(c, 700, 520, 250, 220, BLU, WHITE)
    + curve(c, [[830, -60], [830, 260], [1060, 420], [1060, 760]], ROAD, 176) + curve(c, [[830, -60], [830, 260], [1060, 420], [1060, 760]], CREAM, 7, ' stroke-dasharray="30 24"') + tree(c, 1112, 120, 1.5) + tree(c, 1048, 92, 1.2) + house(c, 806, 636, 1.3, WHITE, RED);
  s += `<clipPath id="${P}-k"><rect x="${c.RX(x0, 458)}" y="0" width="458" height="${H}"/></clipPath><g clip-path="url(#${P}-k)">${art}`;
  const W = 330; const h = 186; const cx = 968; const cy = 330; const q = holes(cx, cy, W, h); const r = h * 0.155;
  s += mv(P, 'up 2.6s ease-in-out infinite', car(c, cx, cy, W, h, YEL, head(c, ...q[0], r * 1.12, BLU) + head(c, ...q[1], r * 1.12, GRN, RED) + head(c, ...q[2], r * 1.12, RED)) + mv(P, 'pl 1.4s ease-in-out infinite', ring(c, ...q[3], r * 1.34, WHITE, 7, ' stroke-dasharray="13 9"'))) + '</g>';
  s += line(c, [[x0, 0], [x0, H]], YEL, 12) + one(c, 60, 82, t.eyebrow, 670, { size: 32, weight: 600, fill: BRICK });
  t.title.forEach((l, k) => { s += one(c, 56, 222 + k * 118, l, 680, { size: t.titleSize, weight: 800 }); });
  s += line(c, [[62, 398], [330, 398]], BRICK, 9, ' stroke-dasharray="26 20"');
  s += one(c, 60, 474, t.subtitle[0], 660, { size: 46, weight: 700 }) + one(c, 60, 532, t.subtitle[1], 690, { size: 34 }) + one(c, 60, 622, 'symloop.com', 300, { size: 34, weight: 600, fill: BRICK });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the site, its car park, the road ───────────────────────────────────
export function tapis(t, rtl, v0 = TA.def) {
  const c = ctx(rtl); const P = 'tjt'; const H = 1582; const css = [base(P)]; const VS = span(TA.min, TA.max, TA.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, MOSS);
  // the site: wooden blocks
  s += block(c, 70, 218, 330, 74, WOOD) + grain(c, 70, 218, 330, 74) + mid(c, 235, 268, t.site, 310, { size: 40, weight: 700 }) + block(c, 420, 232, 150, 60, RED) + block(c, 590, 212, 110, 80, BLU) + many(c, span(0, 2).map((i) => [[448 + i * 46, 252], [448 + i * 46, 272]]), WHITE, 16) + many(c, span(0, 1).map((i) => [[624 + i * 42, 236], [624 + i * 42, 262]]), WHITE, 16) + tree(c, 770, 296, 1.25) + tree(c, 836, 300, 1) + tree(c, 1100, 298, 1.3);
  // fifty places
  const y0 = 322; const ph = 92; const pw = 106; const X = (i) => 70 + (i % 10) * pw + pw / 2; const Y = (i) => y0 + 14 + Math.floor(i / 10) * ph + ph / 2;
  s += box(c, 58, y0, 1084, 5 * ph + 28, ROAD, 22) + many(c, span(0, 5).flatMap((r) => span(0, 10).map((i) => [[70 + i * pw, y0 + 22 + Math.min(r, 4) * ph], [70 + i * pw, y0 + 6 + (Math.min(r, 4) + 1) * ph]])), CREAM, 4, ' stroke-dasharray="12 10"');
  // the road in front
  const ry = 830; s += box(c, 24, ry, 1152, 118, ROAD) + line(c, [[40, ry + 30], [1160, ry + 30]], CREAM, 6, ' stroke-dasharray="34 26"');
  const col = [BLU, YEL, RED, GRN, WOOD, CREAM]; const spot = (i) => (i < PLACES ? [X(i), Y(i)] : [80 + (i - PLACES) * 94.5, ry + 78]); const cw = 88; const ch = 54; const hr = ch * 0.155 * 1.14;
  s += `<defs>${col.map((k, i) => `<g id="${P}-c${i}">${car(c, 600, 0, cw, ch, k)}</g>`).join('')}</defs>`; const put = (i, x, y) => `<use href="#${P}-c${i}" transform="translate(${r1(c.X(x) - 600)} ${r1(y)})"/>`;
  span(0, CARS - 1).forEach((i) => { const [x, y] = spot(i); const n = (i * 5 + Math.floor(i / 10)) % 6; const k = col[n]; const h4 = holes(x, y, cw, ch); s += on(VS.filter((v) => i < lot(v).cars), put(n, x, y) + head(c, ...h4[0], hr, i % 3 ? INK : WHITE, i % 4 === 1 ? (k === RED ? BLU : RED) : ''), ` data-car="${i < PLACES ? 'in' : 'out'}"`); });
  // the shared ones: two more heads, and a small pennant
  span(0, TA.max - 1).forEach((i) => { const [x, y] = spot(i); const h4 = holes(x, y, cw, ch); s += on(VS.filter((v) => i < v), head(c, ...h4[1], hr, WHITE, i % 2 ? BRICK : '') + head(c, ...h4[2], hr, WHITE, i % 3 ? '' : BLU) + rim(c, x - cw / 2 - 5, y - ch / 2 - 5, cw + 10, ch + 15, WHITE, 5, 18), ' data-shared="1"'); });
  s += one(c, 70, ry + 164, t.out, 1000, { size: 36, weight: 700, fill: WHITE });
  // the sum
  const y1 = 1026; s += felt(c, 60, y1, 1080, 176, CREAM, BRICK); VS.forEach((v) => { const q = lot(v); s += on([v], num(c, 100, y1 + 118, `${CARS} − ${q.less} = ${q.cars}`, { size: 92 }), ` data-eq="${v}:${q.cars}:${q.out}:${q.free}"`); });
  s += one(c, 736, y1 + 84, t.cars, 380, { size: 44, weight: 700 }) + one(c, 736, y1 + 134, t.on, 380, { size: 40 });
  const y2 = y1 + 210; const cell = (i, f, label, fill) => { const x = 60 + i * 366; return block(c, x, y2, 348, 176, fill) + each(on, VS, (v) => f(lot(v)), (n) => num(c, x + 34, y2 + 120, n, { size: 104 }), (n) => ` data-n${i}="${n}"`) + each(on, VS, (v) => (f(lot(v)) > 1 ? 1 : 0), (k) => one(c, x + 164, y2 + 104, label[k], 180, { size: 34, weight: 700 })); };
  s += block(c, 60, y2, 348, 176, YEL) + each(on, VS, (v) => v, (n) => num(c, 94, y2 + 120, n, { size: 104 }), (n) => ` data-n0="${n}"`) + each(on, VS, (v) => (v > 1 ? 1 : 0), (k) => one(c, 224, y2 + 104, t.share[k], 180, { size: 34, weight: 700 })) + cell(1, (q) => q.out, t.left, RED) + cell(2, (q) => q.free, t.free, BLU);
  s += on([6], mv(P, 'pl 1.6s ease-in-out infinite', rim(c, 50, y0 - 8, 1100, 5 * ph + 44, YEL, 10, 28)), ' data-exact="1"');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the shape-sorter ───────────────────────────────────────────────────
export function boite(t, rtl, v0 = BO.def) {
  const c = ctx(rtl); const P = 'tjb'; const H = 1858; const css = [base(P)]; const VS = span(BO.min, BO.max, BO.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, BLU);
  const colr = [RED, YEL, GRN, WHITE, WOOD]; const start = c.rtl || t.per === 'per box' ? ['7:00', '8:00', '9:00'] : ['7\u00a0h', '8\u00a0h', '9\u00a0h'];
  s += one(c, 70, 252, t.wide, 640, { size: 44, weight: 800 }) + block(c, 790, 206, 340, 66, YEL, 16, 8) + each(on, VS, (v) => v, (n) => num(c, 900, 256, n, { size: 52, anchor: 'end' }), (n) => ` data-n="${n}"`) + one(c, 920, 252, t.people, 200, { size: 36, weight: 700 });
  // twelve boxes
  const bx = 60; const by = 300; const cw = 234; const ch = 122; const gx = (i) => bx + 94 + (i % AREAS) * (cw + 6); const gy = (i) => by + 66 + Math.floor(i / AREAS) * (ch + 10); const bh = 66 + HOURS * (ch + 10) + 16;
  s += block(c, bx, by, 1080, bh, WOOD, 24, 26) + t.areas.map((a, i) => mid(c, gx(i) + cw / 2, by + 50, a, cw, { size: 38, weight: 700 })).join('') + start.map((h, i) => num(c, bx + 52, gy(i * AREAS) + ch / 2 + 14, h, { size: 36, anchor: 'middle' })).join('');
  const at = (i, j) => { const g = Math.floor(j / 4); const k = j % 4; return [gx(i) + 30 + g * 92 + (g < 2 ? Math.floor(k / 2) * 40 : 0), gy(i) + 38 + (g < 2 ? k % 2 : k) * 46]; };
  s += span(0, BOXES - 1).map((i) => box(c, gx(i), gy(i), cw, ch, WOODD, 14) + dots(c, span(0, 9).map((j) => at(i, j)), 16)).join('');
  [span(0, 5), span(6, 11)].forEach((ids, h) => {
    const cnt = (v) => boxes(v)[ids[0]];
    [0, 1].forEach((g) => { s += on(VS.filter((v) => cnt(v) >= 4 * (g + 1)), ids.map((i) => rim(c, gx(i) + 7 + g * 92, gy(i) + 12, 86, 98, YEL, 6, 16)).join(''), ` data-full="${ids.length}"`); });
    span(0, 9).forEach((j) => { s += on(VS.filter((v) => cnt(v) > j), ids.map((i) => head(c, ...at(i, j), 16.5, colr[(i + j * 2) % 5], (i + j) % 3 === 1 ? [BRICK, BLU, MOSS][(i + j) % 2] : '')).join(''), ` data-pegs="${ids.length}"`); });
  });
  const y1 = by + bh + 54; s += [[60, 'one', t.one], [610, 'two', t.two]].map(([x, k, w]) => felt(c, x, y1, 530, 118, CREAM, BRICK) + each(on, VS, (v) => dense(v)[k], (n) => num(c, x + 32, y1 + 78, `${n}/${BOXES}`, { size: 54 }), (n) => ` data-${k}="${n}"`) + one(c, x + 206, y1 + 74, w, 318, { size: 32, weight: 700 })).join('');
  // two boxes
  const y2 = y1 + 196; s += one(c, 70, y2, t.few, 1060, { size: 44, weight: 800 }); const fy = y2 + 28; s += block(c, 60, fy, 1080, 222, WOOD, 24, 26);
  const fx = [76, 608]; const pa = (b, j) => [fx[b] + 26 + Math.floor(j / 4) * 33.2, fy + 42 + (j % 4) * 46]; const few = (v) => dense(v).few;
  s += [0, 1].map((b) => box(c, fx[b], fy + 14, 516, 194, WOODD, 14) + dots(c, span(0, 59).map((j) => pa(b, j)), 14)).join('');
  span(0, 14).forEach((g) => { s += on(VS.filter((v) => few(v) >= 4 * (g + 1)), [0, 1].map((b) => rim(c, pa(b, g * 4)[0] - 16, fy + 20, 32, 182, YEL, 4, 14)).join(''), ' data-few="1"'); });
  const cut = [...new Set(VS.map(few))]; cut.forEach((m, k) => { const from = k ? cut[k - 1] : 0; s += on(VS.filter((v) => few(v) >= m), [0, 1].map((b) => span(from, m - 1).map((j) => head(c, ...pa(b, j), 14.4, colr[(j * 2 + b) % 5], (j + b) % 4 === 1 ? BRICK : '')).join('')).join(''), ` data-in="${m - from}"`); });
  const y3 = fy + 320; s += each(on, VS, (v) => v, (v) => num(c, 76, y3, `${v} ÷ ${FEW} = ${v / FEW}`, { size: 60 }), (v) => ` data-half="${v / FEW}"`) + one(c, 540, y3 - 4, t.per, 300, { size: 40, weight: 700 }) + each(on, VS, (v) => dense(v).cars, (n) => num(c, 76, y3 + 78, n, { size: 66 }) + one(c, 180, y3 + 74, n > 1 ? t.cars : t.car, 900, { size: 40, weight: 700 }), (n) => ` data-cars="${n}"`);
  // what it takes for two cars in every box
  const y4 = y3 + 122; s += felt(c, 60, y4, 1080, 208, CREAM, BRICK) + one(c, 100, y4 + 66, t.need, 1000, { size: 40, weight: 800 }) + num(c, 100, y4 + 124, `${TWO} × ${BOXES} = ${TWO * BOXES}`, { size: 50 }) + num(c, 100, y4 + 180, `${TWO} × ${FEW} = ${TWO * FEW}`, { size: 50 }) + one(c, 480, y4 + 122, t.wide, 640, { size: 36 }) + one(c, 480, y4 + 178, t.few.split(/[,:] ?/).pop(), 640, { size: 36 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. Tuesday evening at the gate ────────────────────────────────────────
export function portail(t, rtl, k0 = PO_DEF) {
  const c = ctx(rtl); const P = 'tjp'; const H = 1700; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, BRICK); const l = c.rtl ? 'ar' : t.told.startsWith('Elle') ? 'fr' : 'en'; const T = (x) => hm(l, x);
  // the wooden clock
  const cx = 262; const cy = 402; const R = 176; s += disc(c, cx, cy + 14, R, WOODD) + disc(c, cx, cy, R, WOOD) + disc(c, cx, cy, R - 26, CREAM) + span(0, 11).map((i) => { const a = (i * Math.PI) / 6; return i % 3 ? disc(c, cx + (R - 46) * Math.sin(a), cy - (R - 46) * Math.cos(a), 6, INK) : `<text x="${r1(c.X(cx + (c.rtl ? -1 : 1) * (R - 54) * Math.sin(a)))}" y="${r1(cy - (R - 54) * Math.cos(a) + 14)}" style="font-family:'Segoe UI',Arial,sans-serif;font-size:40px;font-weight:800" fill="${INK}" text-anchor="middle">${i || 12}</text>`; }).join('');
  s += PO_OPT.map((k) => { const [h, m] = evening(k).told.split(':').map(Number); const f = c.rtl ? -1 : 1; const hand = (a, len, w, col) => line(c, [[cx, cy], [cx + f * len * Math.sin(a), cy - len * Math.cos(a)]], col, w); return on(k, hand(((h % 12) + m / 60) * (Math.PI / 6), 72, 17, INK) + hand((m * Math.PI) / 30, 112, 11, RED), ` data-told="${evening(k).told}"`); }).join('') + disc(c, cx, cy, 13, INK);
  // what happened to the morning car
  s += felt(c, 500, 214, 640, 196, BLU, WHITE); const mx = 640; const my = 312; s += car(c, mx, my, 200, 116, RED) + head(c, ...holes(mx, my, 200, 116)[0], 20, INK);
  s += PO_OPT.map((k) => on(k, (k === 'prevu' ? disc(c, 770, 312, 34, WHITE) + tick(c, 770, 312, 15, MOSS, 10) : k === 'panne' ? poly(c, [[770, 270], [812, 346], [728, 346]], YEL, ` stroke="${INK}" stroke-width="7" stroke-linejoin="round"`) + line(c, [[770, 298], [770, 318]], INK, 8) + disc(c, 770, 334, 5, INK) : disc(c, 770, 312, 34, WHITE) + cross(c, 770, 312, 13, BRICK, 10)) + one(c, 828, 304, t.event[k].split(' ').slice(0, Math.ceil(t.event[k].split(' ').length / 2)).join(' '), 300, { size: 42, weight: 800 }) + one(c, 828, 354, t.event[k].split(' ').slice(Math.ceil(t.event[k].split(' ').length / 2)).join(' '), 300, { size: 42, weight: 800 }), ` data-event="${k}"`)).join('');
  // the road, the gate, passenger 7 and the car that takes them
  const ry = 612; s += box(c, 24, ry, 1152, 178, ROAD) + line(c, [[40, ry + 89], [1160, ry + 89]], CREAM, 7, ' stroke-dasharray="36 28"') + block(c, 500, 470, 40, 150, YEL, 10) + block(c, 700, 470, 40, 150, YEL, 10) + block(c, 486, 440, 268, 38, WOOD, 12) + peg(c, 620, 700, 1.32, BLU, { scarf: YEL }) + num(c, 620, 668, 7, { size: 52, anchor: 'middle' });
  const kind = [RED, YEL, GRN, CREAM]; s += PO_OPT.map((k) => { const q = evening(k); const x = 950; const y = ry + 88; const h4 = holes(x, y, 250, 134); return on(k, mv(P, 'go 2.4s ease-in-out infinite', car(c, x, y, 250, 134, kind[q.step], head(c, ...h4[0], 23, INK) + head(c, ...h4[1], 24, BLU, YEL) + (q.step === 3 ? line(c, [[x - 108, y - 84], [x - 108, y - 40]], INK, 6) + poly(c, [[x - 108, y - 86], [x - 60, y - 72], [x - 108, y - 58]], BRICK) : '')), `--dx:${c.rtl ? -14 : 14}px;`), ` data-ride="${q.ride}"`); }).join('');
  // the two hours
  const y1 = 826; s += block(c, 60, y1, 526, 158, CREAM) + block(c, 614, y1, 526, 158, YEL) + one(c, 96, y1 + 54, t.told, 470, { size: 40, weight: 700 }) + one(c, 650, y1 + 54, t.ride, 470, { size: 40, weight: 700 }) + PO_OPT.map((k) => on(k, num(c, 96, y1 + 132, T(evening(k).told), { size: 72 }) + num(c, 650, y1 + 132, T(evening(k).ride), { size: 72 }), ` data-hours="${evening(k).told}-${evening(k).ride}"`)).join('');
  // the order of the answers
  const y2 = 1030; s += felt(c, 60, y2, 1080, 334, CREAM, BRICK) + one(c, 100, y2 + 58, t.order, 700, { size: 38, weight: 700, fill: BRICK });
  s += t.steps.map((w, i) => { const y = y2 + 112 + i * 50; const me = PO_OPT.filter((k) => evening(k).step === i); return disc(c, 122, y - 11, 19, kind[i], ` stroke="${INK}" stroke-width="4"`) + on(PO_OPT.filter((k) => !me.includes(k)), one(c, 164, y, w, 860, { size: 38 })) + on(me, box(c, 92, y - 38, 1016, 50, YEL, 14) + disc(c, 122, y - 13, 19, kind[i], ` stroke="${INK}" stroke-width="4"`) + one(c, 164, y, w, 860, { size: 40, weight: 800 }) + tick(c, 1070, y - 14, 13, INK, 8), ` data-step="${i}"`); }).join('') + one(c, 100, y2 + 308, t.last, 1000, { size: 34, weight: 600, fill: BRICK });
  const y3 = 1396; s += box(c, 60, y3, 1080, 152, INK, 22) + rim(c, 71, y3 + 11, 1058, 130, 'rgba(255,255,255,.5)', 4, 14, STITCH) + one(c, 100, y3 + 66, t.without.split(' ').slice(0, 1).join(' '), 320, { size: 40, weight: 800, fill: YEL }) + one(c, 100, y3 + 114, t.without.split(' ').slice(1).join(' '), 330, { size: 40, weight: 800, fill: YEL }) + PO_OPT.map((k) => on(k, t.alone[k].map((w, i) => one(c, 460, y3 + 66 + i * 50, w, 650, { size: 40, weight: 600, fill: WHITE })).join(''), ` data-alone="${k}"`)).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. four towns, three seats, three segments ────────────────────────────
export function route(t, rtl, s0 = RO_DEF) {
  const c = ctx(rtl); const P = 'tjr'; const H = 1664; const css = [base(P)]; const on = toggler(P, css, s0, RO_OPT); const ALL = states(RO_OPT); let s = sheet(c, t, H, P, YEL);
  const X = [230, 520, 810, 1090]; const Y = [370, 300, 372, 300]; const F = [BLU, GRN, WOOD, RED];
  // the road and its four felt towns
  const path = `M${pt(c, [84, 408])}C${pt(c, [120, 420])} ${pt(c, [160, 400])} ${pt(c, [X[0], Y[0] + 26])}S${pt(c, [430, 300])} ${pt(c, [X[1], Y[1] + 60])}S${pt(c, [720, 440])} ${pt(c, [X[2], Y[2] + 26])}S${pt(c, [1010, 330])} ${pt(c, [X[3], Y[3] + 70])}`;
  s += X.map((x, i) => disc(c, x, Y[i] + 6, 78, 'rgba(30,20,10,.2)') + disc(c, x, Y[i], 78, F[i]) + ring(c, x, Y[i], 67, WHITE, 4, STITCH)).join('') + `<path d="${path}" fill="none" stroke="${ROAD}" stroke-width="58" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${CREAM}" stroke-width="5" stroke-dasharray="22 18"/>`;
  s += X.map((x, i) => house(c, x - 32, Y[i] - 8, 0.95, WHITE, i % 2 ? BRICK : RED) + house(c, x + 26, Y[i] - 14, 0.8, CREAM, BRICK) + disc(c, x, Y[i] + [26, 60, 26, 70][i], 13, WHITE, ` stroke="${INK}" stroke-width="6"`)).join('');
  s += mv(P, 'go 3s ease-in-out infinite', car(c, 126, 408, 132, 76, RED, head(c, ...holes(126, 408, 132, 76)[0], 14, INK)), `--dx:${c.rtl ? -20 : 20}px;`);
  s += t.towns.map((w, i) => mid(c, X[i], 510, w, [200, 220, 350, 160][i], { size: 38, weight: 800 })).join('');
  // the board: a seat is a groove cut into three
  const y0 = 546; const rh = 100; s += block(c, 50, y0, 1100, 3 * rh + 26, WOOD, 24, 20);
  const gy = (i) => y0 + 14 + i * rh; s += span(0, SEATS - 1).map((i) => one(c, 72, gy(i) + 62, `${t.seat} ${i + 1}`, 150, { size: 36, weight: 700 }) + span(0, SEGS - 1).map((g) => box(c, X[g] + 6, gy(i) + 8, X[g + 1] - X[g] - 12, 82, HOLE, 40) + ring(c, (X[g] + X[g + 1]) / 2, gy(i) + 49, 20, 'rgba(255,255,255,.4)', 4, ' stroke-dasharray="8 8"')).join('')).join('');
  const cl = [BLU, RED, GRN, YEL, CREAM, BLU]; const sc = [0, YEL, 0, RED, 0, BRICK];
  RO_OPT.forEach((k, n) => span(0, SEATS - 1).forEach((i) => { const L = ALL.filter((q) => seats(q).chair[k] === i); const [a, b] = ASK[k]; const x = X[a] + 10; const w = X[b + 1] - X[a] - 20; s += on(L, box(c, x, gy(i) + 18, w, 72, DARK[cl[n]] || WOODD, 36) + box(c, x, gy(i) + 10, w, 72, cl[n], 36) + head(c, x + 40, gy(i) + 46, 30, WHITE, sc[n] || '') + num(c, x + 106, gy(i) + 62, k.slice(1), { size: 50, anchor: 'middle' }) + go(c, x + w - 46, gy(i) + 46, 22, INK, 8), ` data-sit="${no(k)}:${i}"`); }));
  // taken, per segment
  const y1 = y0 + 3 * rh + 104; s += one(c, 72, y1, t.taken, 150, { size: 36, weight: 700 }) + span(0, SEGS - 1).map((g) => each(on, ALL, (q) => seats(q).taken[g], (n) => num(c, (X[g] + X[g + 1]) / 2, y1 + 4, `${n}/${SEATS}`, { size: 56, anchor: 'middle' }), (n) => ` data-seg="${g}:${n}"`)).join('');
  // the six requests
  const y2 = y1 + 38; s += felt(c, 50, y2, 1100, 262, CREAM, BRICK); const ar = c.rtl ? '←' : '→';
  RO_OPT.forEach((k, n) => { const x = 86 + (n % 2) * 536; const y = y2 + 68 + Math.floor(n / 2) * 74; const [a, b] = ASK[k]; s += num(c, x + 16, y + 2, k.slice(1), { size: 44, anchor: 'middle' }) + one(c, x + 50, y, `${t.short[a]} ${ar} ${t.short[b + 1]}`, 280, { size: !c.rtl && t.short[0].length > 5 ? 33 : 36, weight: 600 });
    s += on(ALL.filter((q) => seats(q).yes.includes(k)), disc(c, x + 336, y - 12, 21, MOSS) + tick(c, x + 336, y - 12, 9, WHITE, 6) + one(c, x + 368, y, t.ok, 140, { size: 33, weight: 700 }), ` data-yes="${no(k)}"`) + on(ALL.filter((q) => seats(q).wait.includes(k)), disc(c, x + 336, y - 12, 21, WHITE, ` stroke="${BRICK}" stroke-width="6"`) + line(c, [[x + 336, y - 24], [x + 336, y - 12], [x + 345, y - 7]], BRICK, 5) + one(c, x + 368, y, t.wait, 160, { size: 33, weight: 700, fill: BRICK }), ` data-wait="${no(k)}"`) + on(ALL.filter((q) => !q[k]), line(c, [[x + 322, y - 12], [x + 350, y - 12]], INK, 6), ` data-off="${no(k)}"`); });
  // the two counters that go wrong
  const y3 = y2 + 300; const card = (x, title, fill) => block(c, x, y3, 536, 210, fill) + one(c, x + 30, y3 + 56, title, 494, { size: 34, weight: 800 });
  s += card(50, t.a, BLU) + card(614, t.b, WHITE) + each(on, ALL, (q) => seats(q).wrong.length, (n) => num(c, 82, y3 + 174, n, { size: 112 }) + one(c, 176, y3 + 136, t.aNo[n > 1 ? 1 : 0], 390, { size: 38, weight: 700 }) + (n ? disc(c, 540, y3 + 158, 26, WHITE) + cross(c, 540, y3 + 158, 10, BRICK, 8) : ''), (n) => ` data-wrong="${n}"`)
    + each(on, ALL, (q) => seats(q).most, (n) => num(c, 646, y3 + 174, n, { size: 112 }) + one(c, 740, y3 + 118, t.bNo[n > 1 ? 1 : 0], 406, { size: 32, weight: 700 }) + (n > SEATS ? disc(c, 762, y3 + 164, 24, BRICK) + cross(c, 762, y3 + 164, 9, WHITE, 8) + one(c, 804, y3 + 177, t.bad, 330, { size: 38, weight: 800, fill: BRICK }) : disc(c, 762, y3 + 164, 24, MOSS) + tick(c, 762, y3 + 164, 10, WHITE, 7) + one(c, 804, y3 + 177, t.fine, 330, { size: 38, weight: 800 })), (n) => ` data-most="${n}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a peg person and eight tiles ───────────────────────────────────────
export function tuiles(t, rtl, k0 = TU_DEF) {
  const c = ctx(rtl); const P = 'tjw'; const H = 1520; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, GRN);
  s += block(c, 60, 214, 1080, 104, CREAM) + one(c, 96, 280, t.looks, 330, { size: 38, weight: 600, fill: BRICK }) + TU_OPT.map((k) => on(k, one(c, 400, 282, t.who[k], 710, { size: 48, weight: 800 }), ` data-who="${k}"`)).join('');
  const ty = (i) => 356 + (i % 4) * 172; const tx = (i) => (i < 4 ? 60 : 780); const tw = 360; const th = 138;
  // the threads, then the person
  s += many(c, TILES.map((k, i) => [[i < 4 ? tx(i) + tw : tx(i), ty(i) + th / 2], [600, 700]]), CREAM, 5, STITCH) + disc(c, 600, 720, 172, BRICK) + disc(c, 600, 720, 172, `url(#${P}-we)`) + ring(c, 600, 720, 156, CREAM, 5, STITCH) + peg(c, 600, 960, 3.5, BLU, { scarf: YEL });
  s += TILES.map((k, i) => {
    const x = tx(i); const y = ty(i); const seen = TU_OPT.filter((o) => open8(o).seen.includes(k)); const hid = TU_OPT.filter((o) => !seen.includes(o));
    return box(c, x + 6, y + 12, tw - 12, th, 'rgba(30,20,10,.25)', 18) + on(hid, block(c, x, y, tw, th, WOOD) + lock(c, x + tw / 2, y + 42, 1.15, '#6B4420') + mid(c, x + tw / 2, y + 116, t.tiles[k], tw - 8, { size: 33, weight: 700 }), ` data-shut="${k}"`)
      + on(seen, block(c, x, y - 8, tw, th, YEL) + rim(c, x + 9, y + 1, tw - 18, th - 18, INK, 5, 12) + eye(c, x + tw / 2, y + 36, 1.1, INK) + mid(c, x + tw / 2, y + 106, t.tiles[k], tw - 20, { size: 33, weight: 800 }), ` data-open="${k}"`);
  }).join('');
  const y1 = 1068; s += felt(c, 60, y1, 1080, 290, CREAM, BRICK) + each(on, TU_OPT, (k) => open8(k).n, (n) => num(c, 100, y1 + 124, n, { size: 116 }), (n) => ` data-n="${n}"`) + one(c, 196, y1 + 104, t.open, 480, { size: 44, weight: 700 }) + TU_OPT.map((k) => on(k, one(c, 100, y1 + 188, t.say[k], 1000, { size: 42, weight: 700 }), ` data-say="${k}"`)).join('') + lock(c, 122, y1 + 234, 0.9, BRICK) + one(c, 160, y1 + 250, t.never, 940, { size: 38, weight: 600, fill: BRICK });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const choice = (k, opts, def) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const range = (k, R) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const tapisControls = range('tapis', TA);
export const boiteControls = range('boite', BO);
export const portailControls = choice('portail', PO_OPT, PO_DEF);
export const routeControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).route; return { type: 'toggles', label: q.label, options: RO_OPT.map((v) => ({ value: v, label: q.options[v], on: RO_DEF[v] })), readout: q.say }; };
export const tuilesControls = choice('tuiles', TU_OPT, TU_DEF);
