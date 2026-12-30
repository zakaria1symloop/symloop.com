// Bespoke animated figures for the 2027 post "Logiciel gestion événement" (registered is not present).
// One world: the tray of Algerian sweets prepared for a reception, seen exactly from above. The pleated paper case is the registration,
// the sweet is the person who came: an empty case is somebody absent, a sweet without a case is one too many.
//  coverArt():  the cover; a round copper tray on its lace paper, a few empty cases, one sweet on the edge, away from the title.
//  plateau():   reader-driven range (data-v, registrations): sixty cases for 300 seats, the extra cases around them.
//  boites():    reader-driven choice (data-choice, a way of searching): twenty-four boxes, those found are untied.
//  comptoir():  reader-driven choice (data-choice, a change at 10.40): four rooms, one small tray per workshop, one piece per person.
//  portes():    reader-driven range (data-v, an hour): three long trays, passages, different people, inside now.
//  etiquette(): reader-driven toggles (data-t-...: what is printed): the label of a white box, whose name shrinks.
// A state never relies on colour alone: a sign, a shape or a word goes with it. Coordinates are logical and mirrored for Arabic (time
// then runs right to left); numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG
// sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. Lace and pleats are dotted
// strokes with round ends, so a scalloped edge costs one element.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, dec, PL, SEATS, PIECE, hall, overText, zone, BO_OPT, BO_DEF, LIST, RIGHT, search, typed, firm, CH_OPT, CH_DEF, ALL, SHOP, BOTH, FREE, LOT, SHOPS, LATE, DAY, change, clock, PO, doors, hour, BA_OPT, BA_DEF, BADGE, TAKES, badge,
} from './plateau-gateaux-strings.mjs';

export const STRINGS = DRAWN;

const CREAM = '#FBF0DC'; const LACE = '#FFFDF7'; const PINK = '#F5CDD2'; const PINKM = '#E59AA6'; const ROSE = '#A62C4B'; const PIST = '#A8C67C'; const PISTD = '#3F6A26'; const HONEY = '#EBAA38'; const HONEYD = '#8E4F0E'; const ALMOND = '#FFF1CF'; const COPPER = '#C67D4C'; const COPPERD = '#7E4322'; const PLUM = '#42142F'; const SOFT = '#6E4460'; const PALE = '#E6D3B6'; const SUGAR = '#FFFFFF';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: PLUM, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers, codes and Latin names keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: PLUM, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[${sel}="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => {
  if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; const all = 2 ** opts.length; const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o));
  const rules = list.length === all ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))];
  css.push(`${rules.map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o])));
}; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => (segs.length ? `<path d="${segs.map((p) => `M${p.map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>` : '');
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return many(c, [[[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
// rows of round pieces, drawn as dashes of zero length with round ends: [x, y, how many], one path
const dots = (c, L, pitch, d, col) => { const M = L.filter((q) => q[2] > 0); return M.length ? `<path d="${M.map(([x, y, n]) => `M${r1(c.X(x))} ${r1(y)}h${r1((c.rtl ? -1 : 1) * ((n - 1) * pitch + 0.1))}`).join('')}" fill="none" stroke="${col}" stroke-width="${d}" stroke-linecap="round" stroke-dasharray="0 ${pitch}"/>` : ''; };
// n pieces laid row by row, w per row
const rows = (x, y, n, w, px, py, from = 0) => { const L = []; for (let i = from; i < n;) { const col = i % w; const k = Math.min(w - col, n - i); L.push([x + col * px, y + Math.floor(i / w) * py, k]); i += k; } return L; };
// a ring of n round dots: lace, scalloped edges, pleats
const ringDots = (x, y, r, n, d, col, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="none" stroke="${col}" stroke-width="${r1(d)}" stroke-linecap="round" stroke-dasharray="0 ${((2 * Math.PI * r) / n).toFixed(3)}"${extra}/>`;

// ── the pastry shop ───────────────────────────────────────────────────────
// one symbol per kind of sweet, centred on 0 0, about 60 wide; the pleated case is about 88 wide
const SWEETS = {
  // baklawa: a lozenge, its layers, one almond in the middle
  b: `<path d="M0-37 24 0 0 37-24 0z" fill="${HONEYD}"/><path d="M0-34 22-1 0 31-22-1z" fill="${HONEY}"/><path d="M0-24 15-1 0 21-15-1z" fill="none" stroke="${ALMOND}" stroke-width="2.4" stroke-opacity=".75"/><path d="M0-12C8-5 7 7 0 10-7 7-8-5 0-12z" fill="${ALMOND}" stroke="${HONEYD}" stroke-width="2"/>`,
  // tcharek: a crescent dusted with sugar
  t: `<path d="M-31 13A32 32 0 0 1 31 13C27 23 18 20 14 13A15 13 0 0 0-14 13C-18 20-27 23-31 13z" fill="${ALMOND}" stroke="${COPPER}" stroke-width="2.6"/><path d="M-20-4A25 25 0 0 1 4-15" fill="none" stroke="${SUGAR}" stroke-width="6" stroke-linecap="round"/><path d="M-22 9h.1M-10-6h.1M4-9h.1M15-4h.1M22 8h.1M-3-13h.1" stroke="${COPPER}" stroke-width="3.6" stroke-linecap="round"/>`,
  // a small rose-water square, a lozenge drawn on it
  s: `<rect x="-23" y="-23" width="46" height="46" rx="6" fill="${ROSE}"/><rect x="-22" y="-24" width="44" height="43" rx="6" fill="${PINKM}"/><path d="M0-17 15-2 0 13-15-2z" fill="${LACE}"/><circle cy="-2" r="5" fill="${PIST}"/>`,
  // a pistachio round, three almond petals
  r: `<circle r="26" fill="${PISTD}"/><circle cy="-2" r="25" fill="${PIST}"/><path d="M0-3C-7-9-6-17 0-21 6-17 7-9 0-3zM0-1C9-3 15 2 15 8 9 10 2 7 0-1zM0-1C-9-3-15 2-15 8-9 10-2 7 0-1z" fill="${ALMOND}" stroke="${PISTD}" stroke-width="1.6"/>`,
};
const symbols = (P, ks) => `<defs>${ks.includes('c') ? `<g id="${P}-c">${ringDots(0, 0, 36, 18, 14, PINK)}<circle r="37" fill="${PINK}"/><circle r="31" fill="${LACE}"/>${ringDots(0, 0, 33, 36, 2.6, ROSE)}</g>` : ''}${ks.filter((k) => k !== 'c').map((k) => `<g id="${P}-${k}">${SWEETS[k]}</g>`).join('')}<linearGradient id="${P}-cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0BC92"/><stop offset=".45" stop-color="${COPPER}"/><stop offset="1" stop-color="${COPPERD}"/></linearGradient></defs>`;
const use = (c, P, k, x, y, a = 0, z = 1) => `<use href="#${P}-${k}" transform="translate(${r1(c.X(x))} ${r1(y)})${a ? ` rotate(${Math.round(c.rtl ? -a : a)})` : ''}${z !== 1 ? ` scale(${z})` : ''}"/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-pl{0%,100%{opacity:.8}50%{opacity:1}}@keyframes ${P}-sp{to{transform:rotate(360deg)}}@keyframes ${P}-sw{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}`;
const glow = (P, inner, d = 0) => mv(P, `pl 2.4s ease-in-out ${d}s infinite`, inner);
const turn = (P, inner, x, y) => mv(P, 'sp 90s linear infinite', inner, `transform-origin:${r1(x)}px ${r1(y)}px`);
const sway = (P, inner, d = 0) => mv(P, `sw 3.6s ease-in-out ${d}s infinite`, inner, 'transform-box:fill-box;transform-origin:50% 0');
// a lace paper: a white disc, a scalloped edge, two rows of holes
const doily = (x, y, r, n, hole) => ringDots(x, y, r - 14, n, 34, LACE) + `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r - 12}" fill="${LACE}"/>` + ringDots(x, y, r - 12, n, 10, hole) + ringDots(x, y, r - 32, n, 5, hole);
// a round copper tray
const tray = (P, x, y, r) => `<circle cx="${r1(x + 4)}" cy="${r1(y + 16)}" r="${r}" fill="${PLUM}" fill-opacity=".16"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#${P}-cu)"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r - 14}" fill="#D99566"/>${ringDots(x, y, r - 7, Math.round(r / 6), 4, '#F8D9BC')}`;
// a rectangular copper tray
const slab = (c, P, x, y, w, h, o = {}) => box(c, x + 2, y + 8, w, h, PLUM, 14, ' fill-opacity=".15"') + box(c, x, y, w, h, `url(#${P}-cu)`, 14) + box(c, x + 7, y + 7, w - 14, h - 14, o.fill || '#F3DBBD', 9);
// round signs: right, wrong, question, warning
const sign = (c, kind, x, y, r) => disc(c, x, y, r, { y: PISTD, n: ROSE, q: LACE, w: HONEY, e: PLUM }[kind], ` stroke="${kind === 'q' ? ROSE : LACE}" stroke-width="${r1(r * 0.14)}"`) + (kind === 'y' ? tick(c, x, y, r * 0.42, LACE, r * 0.2) : kind === 'n' ? cross(c, x, y, r * 0.34, LACE, r * 0.2) : text(c, r1(x), r1(y + r * 0.42), kind === 'q' ? (c.rtl ? '؟' : '?') : '!', { size: r1(r * 1.25), weight: 800, fill: { q: ROSE, w: PLUM, e: LACE }[kind], anchor: 'middle' }));
// a ribbon bow, tied
const bow = (c, x, y, z = 1, col = ROSE) => `<path transform="translate(${r1(c.X(x))} ${r1(y)}) scale(${z})" d="M0 0C-12-22-40-26-42-8-43 8-16 9 0 0 12-22 40-26 42-8 43 8 16 9 0 0zM-3 2-20 32-12 32-8 40 3 8 10 40 14 32 22 32 5 2z" fill="${col}" stroke="${LACE}" stroke-width="2"/><circle cx="${r1(c.X(x))}" cy="${r1(y + 1)}" r="${r1(7 * z)}" fill="${LACE}"/>`;
// the page: almond cream, a lace edge on top, the title
const lace = (y, d, col, hole) => `<path d="M0 ${y}h1201" fill="none" stroke="${col}" stroke-width="${d}" stroke-linecap="round" stroke-dasharray="0 40"/>${hole ? `<path d="M0 ${y + d * 0.2}h1201" fill="none" stroke="${hole}" stroke-width="9" stroke-linecap="round" stroke-dasharray="0 40"/>` : ''}`;
const sheet = (c, t, H, P, ks) => open(H, t.title, t.alt) + symbols(P, ks) + box(c, 0, 0, 1200, H, CREAM) + box(c, 0, 0, 1200, 26, PINK) + lace(26, 46, PINK, LACE) + one(c, 60, 130, t.title, 1080, { size: 58, weight: 800 }) + one(c, 60, 184, t.header, 1080, { size: 36, fill: SOFT, weight: 600 });
const foot = (c, H, note) => box(c, 0, H - 74, 1200, 74, PINK) + lace(H - 74, 46, PINK, LACE) + one(c, 60, H - 24, note, 1080, { size: 34, weight: 700 });
const card = (c, x, y, w, h, r = 18, fill = LACE) => box(c, x + 2, y + 8, w, h, PLUM, r, ' fill-opacity=".12"') + box(c, x, y, w, h, fill, r);
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// places on circles around a centre: [radius, how many, angle of the first one]
const around = (cx, cy, R) => R.flatMap(([r, n, a0 = 0]) => span(0, n - 1).map((i) => { const a = a0 + (i * 360) / n; const q = ((a - 90) * Math.PI) / 180; return { x: cx + r * Math.cos(q), y: cy + r * Math.sin(q), a }; }));

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pg0'; const H = 670; const cx = 952; const cy = 288; const ks = ['c', 'b', 't', 's', 'r'];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + symbols(P, ks) + box(c, 0, 0, 1200, H, CREAM) + box(c, 0, 596, 1200, 74, PINK) + lace(596, 46, PINK, LACE);
  s += tray(P, c.X(cx), cy, 226) + turn(P, doily(c.X(cx), cy, 190, 38, '#E9C3A2'), c.X(cx), cy);
  const L = around(cx, cy, [[0.1, 1], [72, 6], [146, 12, 15]]); const empty = [4, 9, 14, 17]; const kind = (i) => (i === 0 ? 'r' : i < 7 ? (i % 2 ? 's' : 'r') : i % 2 ? 'b' : 't');
  s += L.map((p, i) => use(c, P, 'c', p.x, p.y, 0, 0.8) + (empty.includes(i) ? '' : use(c, P, kind(i), p.x, p.y, i ? p.a : 0, 0.84))).join('');
  s += glow(P, use(c, P, 'b', 1128, 480, 40, 1.05));
  s += one(c, 60, 104, t.eyebrow, 600, { size: 32, weight: 700, fill: PISTD });
  t.title.forEach((l, k) => { s += one(c, 56, (t.title.length > 2 ? 212 : 246) + k * 108, l, 600, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 502, t.subtitle[0], 660, { size: 35, weight: 700 }) + one(c, 60, 550, t.subtitle[1], 660, { size: 35, weight: 700, fill: ROSE }) + one(c, 60, 646, 'symloop.com', 300, { size: 32, weight: 700 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the great tray ─────────────────────────────────────────────────────
export function plateau(t, rtl, v0 = PL.def) {
  const c = ctx(rtl); const P = 'pg1'; const H = 1800; const css = [base(P)]; const VS = span(PL.min, PL.max, PL.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, ['c', 'b', 't', 's', 'r']); const cx = 600; const cy = 806;
  s += VS.map((n) => on([n], num(c, 60, 282, n, { size: 84, fill: ROSE }), ` data-n="${n}"`)).join('') + one(c, 226, 276, t.reg, 700, { size: 42, weight: 700 });
  s += tray(P, cx, cy, 508) + turn(P, doily(cx, cy, 412, 72, '#EFD3BA'), cx, cy) + num(c, cx, cy + 14, SEATS, { size: 58, anchor: 'middle' }) + mid(c, cx, cy + 50, t.seats, 130, { size: 32, weight: 600, fill: SOFT });
  // sixty places for 300 seats, on four circles, then the extra registrations on the copper edge
  const IN = around(cx, cy, [[118, 6], [202, 12, 15], [286, 18], [366, 24, 7.5]]); const OUT = around(cx, cy, [[449, 24]]); const KIND = (i) => (i < 6 ? 'r' : i < 18 ? 's' : i < 36 ? 't' : 'b');
  s += IN.map((p) => use(c, P, 'c', p.x, p.y)).join('');
  // the last fifteen places to be filled are spread over the tray
  const LATE15 = [38, 22, 9, 52, 30, 3, 45, 14, 57, 25, 41, 7, 33, 49, 19]; const ORDER = [...span(0, 59).filter((i) => !LATE15.includes(i)), ...LATE15];
  const seatedAt = (n) => hall(n).seated / PIECE; const extraAt = (n) => hall(n).extra / PIECE; const caseAt = (n) => (n - SEATS) / PIECE;
  const batches = [...new Set(VS.map(seatedAt))]; s += batches.map((b, k) => { const from = k ? batches[k - 1] : 0; return on(VS.filter((n) => seatedAt(n) >= b), ORDER.slice(from, b).map((i) => use(c, P, KIND(i), IN[i].x, IN[i].y, IN[i].a)).join(''), ` data-seated="${b - from}"`); }).join('');
  // extra cases: absent people too; those who came without a seat left lie on the edge, without a case
  const OUTO = [0, 12, 6, 18, 3, 15, 9, 21, 1, 13, 7, 19, 4, 16, 10, 22, 2, 14, 8, 20, 5, 17, 11, 23];
  const cb = [...new Set(VS.map((n) => caseAt(n) - extraAt(n)))].filter((x) => x > 0); s += cb.map((b, k) => { const from = k ? cb[k - 1] : 0; return on(VS.filter((n) => caseAt(n) - extraAt(n) >= b), OUTO.slice(from, b).map((i) => use(c, P, 'c', OUT[i].x, OUT[i].y, 0, 0.9)).join(''), ` data-cases="${b - from}"`); }).join('');
  s += VS.filter((n) => extraAt(n) > 0).map((n) => on([n], glow(P, OUTO.slice(caseAt(n) - extraAt(n), caseAt(n)).map((i) => use(c, P, 'b', OUT[i].x, OUT[i].y, OUT[i].a + 90, 1.12)).join('')), ` data-extra="${extraAt(n)}"`)).join('');
  // the legend: three drawings, three words
  const ly = 1356; const lx = [96, 440, 784]; s += use(c, P, 'c', lx[0], ly, 0, 0.8) + use(c, P, 's', lx[0], ly, 0, 0.8) + use(c, P, 'c', lx[1], ly, 0, 0.8) + use(c, P, 'b', lx[2], ly, 90, 1) + t.leg.map((w, i) => one(c, lx[i] + 52, ly + 13, w, 270, { size: 36, weight: 600 })).join('');
  // three numbers and a sentence
  const y1 = 1422; const cw = 344; s += [0, 1, 2].map((i) => card(c, 60 + i * 368, y1, cw, 196)).join('') + VS.map((n) => { const q = hall(n); return on([n], num(c, 88, y1 + 92, q.here, { size: 80 }) + num(c, 456, y1 + 92, dec(t.l, q.emptyR), { size: 80, fill: HONEYD }) + num(c, 824, y1 + 92, overText(t.l, n), { size: overText(t.l, n).length > 7 ? 58 : 80, fill: ROSE }) + t.empty[s2(t.l, q.emptyR, 0, 1)].map((w, i) => one(c, 456, y1 + 136 + i * 40, w, 300, { size: 34, weight: i ? 500 : 700 })).join(''), ` data-here="${q.here}" data-empty="${q.emptyR}"`); }).join('');
  s += [t.here, t.over].map((L, j) => L.map((w, i) => one(c, j ? 824 : 88, y1 + 136 + i * 40, w, 300, { size: 34, weight: i ? 500 : 700 })).join('')).join('');
  s += each(on, VS, zone, (z) => sign(c, { vide: 'n', juste: 'y', deborde: 'w' }[z], 92, 1672, 28) + one(c, 140, 1686, t.dec[z], 980, { size: 42, weight: 800 }), (z) => ` data-zone="${z}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. twenty-four boxes ──────────────────────────────────────────────────
export function boites(t, rtl, k0 = BO_DEF) {
  const c = ctx(rtl); const P = 'pg2'; const H = 1800; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, ['b']);
  // the way of searching, and what the machine compares
  s += box(c, 60, 222, 1080, 128, PLUM, 18) + BO_OPT.map((k) => on(k, one(c, 92, 276, t.way[k], 1000, { size: 44, weight: 800, fill: LACE }) + one(c, 92, 326, t.key, 220, { size: 34, weight: 600, fill: PINK }) + num(c, { fr: 278, en: 280, ar: 270 }[t.l], 326, typed[k], { size: 36, weight: 700, fill: HONEY }), ` data-way="${k}"`)).join('');
  const bw = 344; const bh = 104; const at = (i) => [60 + (i % 3) * 368, 392 + Math.floor(i / 3) * 124]; const arab = (p) => /[\u0621-\u064a]/.test(p.last);
  // shelves, then closed boxes with their ribbon
  s += span(0, 7).map((r) => box(c, 40, at(r * 3)[1] + bh + 4, 1120, 9, PALE, 4)).join('');
  const label = (p, x, y, fill) => { const ar = arab(p); const str = `${p.last} ${p.first}`; const o = { size: 32, weight: 700, fill }; fit(c, str, 262, 32, 600); return (ar === c.rtl ? say(c, x + 80, y + 46, str, o) : text(c, r1(x + 80), y + 46, str, { ...o, anchor: 'end' }).replace(/direction="\w+"/, `direction="${ar ? 'rtl' : 'ltr'}"`)) + one(c, x + 80, y + 86, firm(t.l, p.firm), 230, { size: 32, weight: 500, fill: fill === PLUM ? SOFT : fill }); };
  LIST.forEach((p, i) => { const [x, y] = at(i); const hit = BO_OPT.filter((k) => search(k).hit.includes(i)); const shut = BO_OPT.filter((k) => !hit.includes(k)); const lid = box(c, x, y, bw, bh, SUGAR, 10, ` stroke="${PALE}" stroke-width="3"`);
    const tied = box(c, x + 32, y, 16, bh, PINKM) + bow(c, x + 40, y + 46, 0.62, ROSE); s += lid + (hit.length ? on(shut, tied) : tied) + label(p, x, y, PLUM);
    // found: the box comes forward, its ribbon is untied, a sweet shows
    if (hit.length) { const d = c.rtl ? -1 : 1; s += on(hit, box(c, x - 6, y + 2, bw + 16, bh + 16, PLUM, 14, ' fill-opacity=".2"') + box(c, x - 8, y - 9, bw + 16, bh + 16, i === RIGHT ? '#E3EFCF' : '#FFE9B8', 14, ` stroke="${i === RIGHT ? PISTD : HONEYD}" stroke-width="5"`) + `<path d="M${c.X(x + 14)} ${y + 2}q${d * 14} 26 0 50t${d * 4} 48M${c.X(x + 66)} ${y + 2}q${d * -14} 26 0 50t${d * -4} 48" fill="none" stroke="${PINKM}" stroke-width="9" stroke-linecap="round"/>` + sway(P, use(c, P, 'b', x + 40, y + 50, 0, 0.95)) + label(p, x, y, PLUM) + sign(c, i === RIGHT ? 'y' : 'q', x + bw - 14, y + 74, 27), ` data-hit="${i}"`); } });
  // how many, and what the desk does next
  const y2 = 1402; s += card(c, 60, y2, 1080, 226) + BO_OPT.map((k) => { const n = search(k).n; return on(k, num(c, 96, y2 + 128, n, { size: 124, fill: k === 'code' ? PISTD : ROSE }) + one(c, 96, y2 + 184, t.found[t.l === 'ar' ? (n > 2 ? 1 : 0) : s2(t.l, n, 0, 1)], 330, { size: 36, weight: 700 }) + one(c, 440, y2 + 96, t.next[k][0], 660, { size: 46, weight: 800, fill: k === 'code' ? PISTD : ROSE }) + one(c, 440, y2 + 156, t.next[k][1], 660, { size: 37, weight: 600 }), ` data-lines="${n}"`); }).join('');
  s += sign(c, 'y', 84, 1680, 24) + one(c, 122, 1692, t.leg[0], 400, { size: 35, weight: 600 }) + sign(c, 'q', 584, 1680, 24) + one(c, 622, 1692, t.leg[1], 400, { size: 35, weight: 600 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the counter at 10.40 ───────────────────────────────────────────────
export function comptoir(t, rtl, k0 = CH_DEF) {
  const c = ctx(rtl); const P = 'pg3'; const H = 1830; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, []);
  const LET = { A: 'أ', B: 'ب', C: 'ج', D: 'د' }; const nm = (k) => (t.l === 'ar' ? LET[k] : k); const X = (m) => 78 + (m * 1044) / 210; const RY = (r) => 400 + (r - 1) * 192; const px = 19.8;
  s += CH_OPT.map((k, i) => on(k, box(c, 60, 218, 1080, 88, PLUM, 18) + num(c, 92, 277, clock(t.l, -20), { size: 42, fill: HONEY }) + one(c, c.rtl ? 224 : 270, 276, t.way[k], 860, { size: 44, weight: 800, fill: LACE }), ` data-way="${i}"`)).join('');
  // the hours, then four rooms
  s += many(c, span(0, 7).map((i) => [[X(i * 30), 372], [X(i * 30), i % 2 ? 384 : 1156]]), PALE, 3) + [0, 60, 120, 180].map((m) => num(c, m ? X(m) : 66, 358, clock(t.l, m), { size: 35, weight: 700, fill: SOFT, anchor: m ? 'middle' : 'start' })).join('');
  const rowName = (r, str) => one(c, 78, RY(r) + 32, `${t.room} ${r} · ${str}`, 980, { size: 36, weight: 700 }); const has = (k) => `${t.shop} ${nm(k)}`; const T = CH_OPT;
  s += span(1, 4).map((r) => box(c, 60, RY(r) + 46, 1080, 138, '#F6E3C6', 14)).join('');
  s += on(T.filter((k) => k !== 'salle'), rowName(1, `${has('A')} (${SHOP})`) + rowName(4, t.free)) + on('salle', rowName(1, t.free) + rowName(4, `${has('A')} (${SHOP})`)) + rowName(2, `${has('B')} (${SHOPS.B.reg})${t.l === 'ar' ? '،' : ','} ${t.then} ${has('D')} (${SHOPS.D.reg})`) + rowName(3, `${has('C')} (${SHOPS.C.reg})`);
  // a tray: people are round pieces, a free place is an empty case (a ring)
  const small = (k, dm, n, w, o = {}) => { const q = SHOPS[k]; const r = o.room || q.room; const x = X(q.at + dm) + 2; const y = RY(r) + 50; const x0 = x + 17; const y0 = y + 16; const free = o.free || 0; return slab(c, P, x, y, X(q.long) - X(0) - 4, 130) + dots(c, rows(x0, y0, n, w, px, 19.6), px, 16, o.col || HONEY) + (free ? dots(c, rows(x0, y0, n + free, w, px, 19.6, n), px, 16, o.ring || ROSE) + dots(c, rows(x0, y0, n + free, w, px, 19.6, n), px, 10, o.fill || LACE) : ''); };
  const old = (r, m) => box(c, X(m) + 4, RY(r) + 52, X(60) - X(0) - 8, 126, 'none', 12, ` stroke="${ROSE}" stroke-width="4" stroke-dasharray="12 10"`);
  const stay = T.filter((k) => k !== 'journee');
  s += on(['salle', 'retard'], small('B', 0, SHOPS.B.reg, 12, { free: FREE.B }) + small('C', 0, SHOPS.C.reg, 10, { free: FREE.C })) + on('annule', small('B', 0, SHOPS.B.reg, 12, { free: FREE.B, fill: PIST, ring: PISTD }) + small('C', 0, SHOPS.C.reg, 10, { free: FREE.C, fill: PIST, ring: PISTD })) + on('journee', small('B', DAY, SHOPS.B.reg, 12, { free: FREE.B }) + small('C', DAY, SHOPS.C.reg, 10, { free: FREE.C }) + small('D', DAY, SHOPS.D.reg, 12));
  s += on(['salle', 'annule'], small('D', 0, SHOPS.D.reg, 12));
  // workshop A in its four fates
  const both = (x, y, from, w) => { const L = rows(x + 17, y + 16, from + BOTH, w, px, 19.6, from); return dots(c, L, px, 19, PLUM) + dots(c, L, px, 9, HONEY); };
  s += on('salle', old(1, 0) + glow(P, small('A', 0, SHOP, 14, { room: 4 })), ` data-a="4:0"`);
  s += on('retard', old(1, 0) + glow(P, small('A', LATE, SHOP, 14)) + both(X(LATE) + 2, RY(1) + 50, SHOP - BOTH, 14) + small('D', 0, SHOPS.D.reg, 12) + both(X(SHOPS.D.at) + 2, RY(2) + 50, 0, 12), ` data-a="1:${LATE}" data-both="${BOTH}"`);
  const q3 = change('annule'); s += on('annule', small('A', 0, q3.none, 14, { free: q3.free, col: PINKM }) + glow(P, cross(c, X(30), RY(1) + 115, 44, ROSE, 13)) + one(c, X(60) + 26, RY(1) + 130, `${SHOP} − ${q3.free} = ${q3.none}`, 500, { size: 50, weight: 800, fill: ROSE }).replace('direction="rtl"', 'direction="ltr"').replace(c.rtl ? 'text-anchor="start"' : '\u0000', 'text-anchor="end"'), ` data-a="1:x" data-none="${q3.none}"`);
  s += on('journee', old(1, 0) + glow(P, small('A', DAY, SHOP, 14)), ` data-a="1:${DAY}"`);
  // 612 people, twelve to a square: to tell, or disturbed for nothing
  const y1 = 1196; s += card(c, 60, y1, 1080, 366); const cell = (i) => [92 + (i % 17) * 61, y1 + 26 + Math.floor(i / 17) * 58]; const N = ALL / LOT; const full = (k) => change(k).tell / LOT;
  const sq = (L, fill, st) => `<path d="${L.map((i) => { const [x, y] = cell(i); return `M${r1(c.RX(x, 48))} ${y}h48v46h-48z`; }).join('')}" fill="${fill}" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>`;
  s += each(on, T, full, (n) => sq(span(0, n - 1), HONEY, HONEYD) + (n < N ? sq(span(n, N - 1), LACE, PINKM) + many(c, span(n, N - 1).map((i) => { const [x, y] = cell(i); return [[x + 14, y + 33], [x + 34, y + 13]]; }), PINKM, 5) : ''), (n) => ` data-tell="${n * LOT}"`);
  s += each(on, T, (k) => change(k).tell, (n) => num(c, 92, y1 + 268, n, { size: 76, fill: HONEYD }) + num(c, 92, y1 + 338, ALL - n, { size: 62, fill: ROSE }), (n) => ` data-idle="${ALL - n}"`) + one(c, 250, y1 + 264, t.tell, 860, { size: 40, weight: 700 }) + one(c, 250, y1 + 334, t.idle, 860, { size: 38, weight: 600 });
  // the particular case
  const y2 = 1592; s += T.map((k) => { const n = { retard: BOTH, annule: q3.none }[k]; return on(k, card(c, 60, y2, 1080, 128, 18, '#FFE9B8') + (n ? num(c, 92, y2 + 92, n, { size: 78, fill: ROSE }) : sign(c, k === 'journee' ? 'y' : 'w', 136, y2 + 64, 36)) + one(c, 210, y2 + 56, t.spec[k][0], 900, { size: 40, weight: 800 }) + one(c, 210, y2 + 104, t.spec[k][1], 900, { size: 38, weight: 600 }), ` data-spec="${n || 0}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. three long trays ───────────────────────────────────────────────────
export function portes(t, rtl, v0 = PO.def) {
  const c = ctx(rtl); const P = 'pg4'; const H = 1840; const css = [base(P)]; const VS = span(PO.min, PO.max, PO.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, []);
  // the hours of the day, one knot of the ribbon for each
  const X = (h) => 112 + ((h - 9) * 976) / 8; s += box(c, 60, 250, 1080, 20, PINKM, 10) + span(9, 17).map((h) => disc(c, X(h), 260, 13, LACE, ` stroke="${ROSE}" stroke-width="4"`) + num(c, X(h), 322, h, { size: 36, weight: 700, fill: SOFT, anchor: 'middle' })).join('') + VS.map((h) => on([h], box(c, Math.min(X(h - 1), X(h)), 250, X(h) - X(h - 1), 20, ROSE, 10) + disc(c, X(h), 260, 34, PLUM) + num(c, X(h), 273, h, { size: 38, fill: LACE, anchor: 'middle' }), ` data-h="${h}"`)).join('');
  s += one(c, 60, 384, t.during, 320, { size: 38, weight: 600 }) + VS.map((h) => { const q = doors(h); return on([h], num(c, 350, 385, `+${q.in}`, { size: 44, fill: PISTD }) + one(c, 480, 384, t.ins[s2(t.l, q.in, 0, 1)], 170, { size: 38, weight: 600 }) + num(c, 690, 385, q.out ? `−${q.out}` : '0', { size: 44, fill: ROSE }) + one(c, 820, 384, t.outs[s2(t.l, q.out, 0, 1)], 170, { size: 38, weight: 600 }), ` data-door="${q.in}:${q.out}"`); }).join('');
  // passages, different people, inside now: one piece each, twelve to a row
  const W = 12; const px = 25.6; const py = 23.4; const y0 = 616; const COL = [PIST, HONEY, PINKM]; const EDGE = [PISTD, HONEYD, ROSE]; const KEY = ['passed', 'people', 'inside']; const max = doors(PO.max).passed;
  KEY.forEach((k, j) => { const x = 60 + j * 368; const gx = x + 31; s += slab(c, P, x, y0 - 30, 344, 46 * py + 38, { fill: LACE }) + dots(c, rows(gx, y0, max, W, px, py), px, 6, PALE);
    s += t.col[j].map((w, i) => one(c, x + 6, 526 + i * 38, w, 330, { size: 36, weight: i ? 600 : 800 })).join('');
    // rows shared by several hours are drawn once: the first tray and the second only grow
    s += VS.map((h) => { const n = doors(h)[k]; const L = rows(gx, y0, n, W, px, py); return on([h], num(c, x + 6, 484, n, { size: 88, fill: EDGE[j] }) + (n ? dots(c, L, px, 20, EDGE[j]) + dots(c, L, px, 13, COL[j]) : sign(c, 'e', x + 172, y0 + 500, 60).replace('>!<', '>0<')), ` data-${k}="${n}"`); }).join(''); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. the label ──────────────────────────────────────────────────────────
export function etiquette(t, rtl, s0 = BA_DEF) {
  const c = ctx(rtl); const P = 'pg5'; const H = 1700; const css = [base(P)]; const on = toggler(P, css, s0, BA_OPT); const ALLS = states(BA_OPT); let s = sheet(c, t, H, P, []); const Z = 1000 / BADGE.w; const x0 = 100; const y0 = 330;
  // the white box and its ribbon, then the label: 120 by 72 mm
  s += box(c, 64, 240, 1080, 800, PLUM, 22, ' fill-opacity=".14"') + box(c, 60, 226, 1080, 800, SUGAR, 22, ` stroke="${PALE}" stroke-width="4"`) + box(c, 560, 228, 80, 796, PINKM) + box(c, 62, 590, 1076, 80, PINKM) + sway(P, bow(c, 600, 268, 1.35)) + box(c, x0 + 4, y0 + 12, 1000, BADGE.h * Z, PLUM, 26, ' fill-opacity=".2"') + box(c, x0, y0, 1000, BADGE.h * Z, ALMOND, 26, ` stroke="${COPPER}" stroke-width="6"`) + box(c, 550, y0 + 20, 100, 26, CREAM, 13, ` stroke="${COPPER}" stroke-width="5"`);
  const top = y0 + BADGE.margin * Z; const cx = 600; const mod = 6.4;
  // a drawn code: three corner squares and a scatter of modules
  const code = (x, y) => { const M = []; const eye = (i, j) => (i < 7 && j < 7) || (i > 13 && j < 7) || (i < 7 && j > 13); for (let j = 0; j < 21; j += 1) for (let i = 0; i < 21; i += 1) if (!((i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12)) && ((i * 7 + j * 11 + ((i * j) % 5) * 3 + ((i ^ j) % 7)) % 9) < 4 && !eye(i, j)) M.push([c.rtl ? 20 - i : i, j]); return box(c, x - 8, y - 8, 21 * mod + 16, 21 * mod + 16, SUGAR, 6) + `<path d="${M.map(([i, j]) => `M${r1(c.RX(x + i * mod, mod))} ${r1(y + j * mod)}h${mod}v${mod}h-${mod}z`).join('')}" fill="${PLUM}"/>` + [[0, 0], [14, 0], [c.rtl ? 14 : 0, 14]].map(([i, j]) => box(c, x + (i + 0.5) * mod, y + (j + 0.5) * mod, 6 * mod, 6 * mod, 'none', 0, ` stroke="${PLUM}" stroke-width="${mod}"`) + box(c, x + (i + 2) * mod, y + (j + 2) * mod, 3 * mod, 3 * mod, PLUM)).join(''); };
  // from top to bottom: role, name, company, workshops, code, phone; each band takes its millimetres, the name keeps the rest
  const bands = (q) => { let y = top; const at = {}; ['role', 'nom', 'societe', 'ateliers', 'code', 'tel'].forEach((k) => { if (k !== 'nom' && !q[k]) return; const h = (k === 'nom' ? badge(q).rest : TAKES[k]) * Z; at[k] = [y, h]; y += h; }); return at; };
  const put = {
    role: (y, h) => box(c, x0 + 3, y, 994, h - 6, PISTD) + mid(c, cx, y + h / 2 + 12, t.val.role, 800, { size: 44, weight: 800, fill: LACE }),
    societe: (y, h) => mid(c, cx, y + h / 2 + 14, t.val.societe, 800, { size: 44, weight: 700, fill: SOFT }),
    ateliers: (y, h) => box(c, x0 + 40, y + 5, 920, h - 10, '#F6D9A0', 12) + mid(c, cx, y + h / 2 + 13, t.val.ateliers, 900, { size: 38, weight: 700 }),
    code: (y) => code(cx - 230, y + 8) + one(c, cx - 60, y + 62, t.val.code[0], 300, { size: 36, weight: 600, fill: SOFT }) + num(c, cx - 60, y + 116, t.val.code[1], { size: 48 }),
    tel: (y, h) => mid(c, cx, y + h / 2 + 13, t.val.tel, 700, { size: 38, weight: 700, fill: ROSE }) + sign(c, 'w', cx - 236, y + h / 2, 21),
  };
  Object.keys(put).forEach((k) => { s += each(on, ALLS.filter((q) => q[k]), (q) => bands(q)[k].join(), (v) => put[k](...v.split(',').map(Number)), () => ` data-line="${k}"`); });
  s += each(on, ALLS, (q) => [...bands(q).nom, badge(q).mm].join(), (v) => { const [y, , mm] = v.split(',').map(Number); const cap = mm * Z; const sz = r1(cap / (c.rtl ? 0.8 : 0.71)); const w = (i, str) => text(c, cx, r1(y + cap * (c.rtl ? 1.2 + i * 1.5 : 1.3 + i * 1.6)), str, { size: sz, weight: 800, fill: PLUM, anchor: 'middle' }); const g = x0 + 34; return w(0, t.first) + w(1, t.last) + many(c, [[[g, y + cap * 0.3], [g, y + cap * 1.3]], [[g - 12, y + cap * 0.3], [g + 12, y + cap * 0.3]], [[g - 12, y + cap * 1.3], [g + 12, y + cap * 1.3]]], ROSE, 5); }, (v) => ` data-mm="${r1(+v.split(',')[2])}"`);
  // the height of the letters
  const y1 = 1058; s += card(c, 60, y1, 1080, 168) + each(on, ALLS, (q) => badge(q).mmR, (m) => num(c, 92, y1 + 94, `${dec(t.l, m)}`, { size: 88, fill: m >= BADGE.enough ? PISTD : ROSE }) + one(c, m > 9.9 ? 280 : 232, y1 + 94, t.l === 'ar' ? 'مم' : 'mm', 90, { size: 48, weight: 800, fill: m >= BADGE.enough ? PISTD : ROSE }) + sign(c, m >= BADGE.enough ? 'y' : 'n', 700, y1 + 58, 32) + one(c, 752, y1 + 74, m >= BADGE.enough ? t.ok : t.no, 370, { size: 46, weight: 800, fill: m >= BADGE.enough ? PISTD : ROSE }) + '', (m) => ` data-high="${m}"`) + one(c, 92, y1 + 142, t.high, 560, { size: 35, weight: 600 }) + one(c, 664, y1 + 142, t.rule, 460, { size: 34, weight: 600, fill: SOFT });
  // what the badge allows
  const y2 = 1282; BA_OPT.forEach((k, i) => { const y = y2 + i * 62; const yes = ALLS.filter((q) => q[k]); const no = ALLS.filter((q) => !q[k]); s += on(yes, sign(c, k === 'tel' ? 'w' : 'y', 92, y, 24) + one(c, 140, y + 13, t.give[k], 980, { size: 40, weight: 700, fill: k === 'tel' ? ROSE : PLUM }), ` data-on="${k}"`) + on(no, disc(c, 92, y, 22, 'none', ` stroke="${SOFT}" stroke-width="4" stroke-dasharray="7 6"`) + one(c, 140, y + 13, t.give[k], 980, { size: 40, weight: 500, fill: '#8A6B7E' })); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const W3 = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const slider = (k, R) => (l) => { const q = W3(l)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const plateauControls = slider('plateau', PL);
export const boitesControls = choice('boites', BO_OPT, BO_DEF);
export const comptoirControls = choice('comptoir', CH_OPT, CH_DEF);
export const portesControls = slider('portes', PO);
export const etiquetteControls = (l) => { const q = W3(l).etiquette; return { type: 'toggles', label: q.label, options: BA_OPT.map((v) => ({ value: v, label: q.options[v], on: BA_DEF[v] })), readout: q.say }; };
