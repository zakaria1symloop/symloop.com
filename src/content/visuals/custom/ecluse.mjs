// Bespoke animated figures for the 2027 post "E-wallet app development" (money that moves and stays, and a true word for the wait).
// One world: a canal lock seen from the side, in section, in morning light. Two basins at different levels, a chamber between them,
// heavy gates painted oxide red with white tips, pale dressed stone, a painted level scale, small flat cargo boats with a coloured
// band and a number, a towpath with grass, a small lock-keeper's house, a plank footbridge. No face, no coin, no banknote.
// The boat is one payment: in the first basin, in the chamber or in the second basin, never in two and never in none.
// The two gates are never open together. The level scale is the balance, the book on the window sill is the register.
//  coverArt():     the cover; a boat waits in the chamber, the water breathes, far from the title.
//  protections():  reader-driven toggles (data-t-...: protections): six numbered parts of the lock, forty payments, five counts.
//  etats():        reader-driven choice (data-choice, state): where the boat is, what each side reads, balance and available amount.
//  seuil():        reader-driven range (data-v, dinars): the water rises along the scale, sixty payments, four counts.
//  portes():       reader-driven toggles (data-t-...: doors): eight sluice gates in three columns, thirty people, four counts.
//  ecarts():       reader-driven range (data-v, hours): eighteen lanes, the hour a person is asked, four counts.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no line runs through a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, grp, dur, PAY, PR, PR_DEF, PRN, soir, ST, ST_DEF, STV, STN, STW, START, SE, MOIS, seuil as seuilOf,
  DO, DO_DEF, SIDE, GENS, portes as portesOf, EC, ECARTS, compte,
} from './ecluse-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#17231F'; const INK2 = '#4A4335'; const RUST = '#8C2A1B'; const RED = '#A8341F'; const REDD = '#6F2014'; const PINE = '#0E4A3B';
const WATER = '#1C6353'; const DEEP = '#0D3F35'; const FOAM = '#BFE3D6'; const STONE = '#F3EAD3'; const STONE2 = '#E2D4B2'; const JOINT = '#BFAE86';
const CREAM = '#FFFBF0'; const GRASS = '#7FA052'; const WOOD = '#8B6234'; const OCHRE = '#B4690E'; const SLATE = '#46586A'; const LILAC = '#5B4A7A';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 100%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: water rises, a gate turns, a boat slides one step
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-in .6s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const IN_KEY = { slide: '0%{transform:translateX(-30px)}100%{transform:none}', turn: '0%{transform:scaleX(.25)}100%{transform:none}', rise: '0%{transform:translateY(12px);opacity:.3}100%{transform:none;opacity:1}', lift: '0%{transform:translateY(26px)}100%{transform:none}' };
const KEYS = (P, kind) => `@keyframes ${P}-in{${IN_KEY[kind]}}@keyframes ${P}-bob{0%,100%{transform:none}50%{transform:translateY(-4px)}}@keyframes ${P}-rip{0%,100%{transform:none;opacity:.55}50%{transform:translateX(14px);opacity:.9}}`;
const mv = (P, name, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${sec}s ease-in-out ${delay}s infinite"`;

// ── the canal ─────────────────────────────────────────────────────────────
const defs = (P) => `<linearGradient id="${P}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3E0EA"/><stop offset=".55" stop-color="#DDEDEE"/><stop offset="1" stop-color="#F6EFDD"/></linearGradient><linearGradient id="${P}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${WATER}"/><stop offset="1" stop-color="${DEEP}"/></linearGradient><linearGradient id="${P}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C24A30"/><stop offset="1" stop-color="#8F2B1A"/></linearGradient>`;
// sky, then at the very bottom the towpath, its grass and a strip of water
const wall = (P, H) => box(0, 0, 1200, H, `url(#${P}k)`) + box(0, H - 34, 1200, 12, GRASS) + box(0, H - 24, 1200, 10, STONE2) + box(0, H - 14, 1200, 14, WATER);
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + wall(P, H);
const title = (c, t, size) => mid(c, 600, 92, t.title, 1130, { size: size || (c.rtl ? 54 : 53), weight: 800 }) + mid(c, 600, 146, t.header, 1120, { size: 36, weight: 600, fill: RUST });
const foot = (c, H, note) => mid(c, 600, H - 62, note, 1140, { size: 35, weight: 600, fill: INK2 });
const close = (css, P, kind) => `<style>${[...new Set(css)].join('')}${KEYS(P, kind)}${calm(P)}</style></svg>`;
// dressed stone: a pale block with its courses and staggered joints, always behind words and very light
const stone = (x, y, w, h, r = 8, fill = STONE, course = 46) => { let d = ''; for (let k = 1; k * course < h - 8; k += 1) d += `M${r1(x + 3)} ${r1(y + k * course)}H${r1(x + w - 3)}`; for (let k = 0; k * course < h - 8; k += 1) for (let u = (k % 2 ? 60 : 118); u < w - 20; u += 132) d += `M${r1(x + u)} ${r1(y + k * course + 3)}V${r1(Math.min(y + (k + 1) * course - 3, y + h - 4))}`; return box(x, y, w, h, fill, r) + line(d, JOINT, 1.8, ' opacity=".42"') + box(x, y, w, h, 'none', r, ` stroke="${JOINT}" stroke-width="2.5"`); };
const slab = (x, y, w, h, fill = CREAM, r = 10, st = JOINT) => box(x + 4, y + 7, w, h, '#6E7F78', r, ' opacity=".28"') + box(x, y, w, h, fill, r, ` stroke="${st}" stroke-width="2.5"`);
const tile = (c, x, y, w, h, label, fill) => art(c, slab(x, y, w, h, fill)) + mid(c, x + w / 2, y + 48, label, w - 16, { size: 34, fill: INK2 });
const ripple = (P, x, y, w, live = true) => `<g${live ? mv(P, 'rip', 5, -x / 200) : ''}>${line(`M${x} ${y}q14-7 28 0t28 0M${r1(x + w * 0.55)} ${y + 14}q12-6 24 0t24 0`, FOAM, 3)}</g>`;
// a basin of water with its bright surface line
const basin = (P, x, y, w, h) => box(x, y, w, h, `url(#${P}a)`) + box(x, y, w, 5, FOAM);
// a gate seen on edge when it is closed, and folded against the wall when it is open
const gate = (P, x, y0, y1, isOpen, st = '') => (isOpen
  ? `<g${st}>${box(x - 58, y0 + 14, 58, y1 - y0 - 14, '#C98670', 3, ` stroke="${REDD}" stroke-width="2.5" opacity=".62"`)}${line(`M${x - 58} ${y0 + 44}H${x}M${x - 58} ${y1 - 30}H${x}M${x - 39} ${y0 + 16}V${y1 - 2}M${x - 19} ${y0 + 16}V${y1 - 2}`, REDD, 2, ' opacity=".55"')}</g>${box(x - 66, y0, 76, 16, `url(#${P}r)`, 3)}${box(x - 80, y0, 18, 16, CREAM, 3, ` stroke="${REDD}" stroke-width="2"`)}`
  : `<g${st}>${box(x - 13, y0 + 10, 26, y1 - y0 - 10, `url(#${P}r)`, 3, ` stroke="${REDD}" stroke-width="2.5"`)}${line(span(1, Math.floor((y1 - y0 - 30) / 34)).map((i) => `M${x - 11} ${y0 + 10 + i * 34}h22`).join(''), REDD, 3)}</g>${box(x - 96, y0, 122, 18, `url(#${P}r)`, 3)}${box(x - 116, y0, 26, 18, CREAM, 3, ` stroke="${REDD}" stroke-width="2"`)}`);
// a flat cargo boat, its waterline at y; the coloured band says which boat, the number is written apart
const boat = (x, y, k, band = '#F0C24B', hull = '#26352F') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="M-74-26H74L62 16H-60Z" fill="${hull}"/><path d="M-74-26H74L71-14H-71Z" fill="${band}"/><path d="M34-26V-54H66V-26Z" fill="${CREAM}" stroke="${hull}" stroke-width="3"/><path d="M28-54H72V-62H28Z" fill="${RED}"/>${box(42, -48, 16, 13, '#9FC7D2')}<path d="M-58-26V-40H20V-26Z" fill="${WOOD}"/><path d="M-32-40V-26M-6-40V-26" stroke="#5B3E1D" stroke-width="3"/></g>`;
// the lock-keeper's small house, with the open book on the window sill
const house = (x, y, k = 1, book = true) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})">${box(-62, -96, 124, 96, '#FAF3E2', 2, ` stroke="${JOINT}" stroke-width="2.5"`)}<path d="M-76-94L0-146 76-94Z" fill="#9A5B3A"/>${box(30, -140, 16, 34, '#9A5B3A')}${box(20, -62, 30, 62, WATER, 2)}${dot(44, -30, 2.5, CREAM)}${box(-46, -70, 46, 34, '#9FC7D2', 1, ` stroke="${WOOD}" stroke-width="4"`)}${box(-54, -34, 62, 7, WOOD)}${book ? BOOK(-23, -35, 0.62) : ''}</g>`;
function BOOK(x, y, k) { return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="M0-6C-10-16-26-16-36-10V-34C-26-40-10-40 0-30C10-40 26-40 36-34V-10C26-16 10-16 0-6Z" fill="${CREAM}" stroke="${INK}" stroke-width="3.5"/>${line('M0-28V-8M-28-28q10-4 20 0M-28-20q10-4 20 0M8-28q10-4 20 0M8-20q10-4 20 0', INK2, 2.5)}</g>`; }
// tufts of grass on the towpath
const tufts = (L, y) => line(L.map((x) => `M${x} ${y}l-5-13M${x} ${y}v-16M${x} ${y}l6-12`).join(''), '#5F8038', 3);

// ── the signs of a small boat ─────────────────────────────────────────────
const HULL = 'M-20 6H20L14 18H-14Z';
const ok = (x, y, k = 1, m = false) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="${WATER}"/>${line(m ? 'M9-8l-7 8-9-14' : 'M-9-8l7 8 9-14', PINE, 5)}</g>`;
const dbl = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="${RED}"/><path d="M-20-14H20L14-2H-14Z" fill="${CREAM}" stroke="${RED}" stroke-width="4"/></g>`;
const half = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="M-20 0H0V18H-13Z" fill="${OCHRE}"/><path d="M4 0H20L13 18H4" fill="none" stroke="${OCHRE}" stroke-width="3" stroke-dasharray="4 4"/>${line('M0-14V20', OCHRE, 3.5)}</g>`;
const unk = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="${SLATE}" opacity=".5"/>${line('M-7-10C-7-19 8-19 8-10C8-4 1-4 1 2', SLATE, 5)}${dot(1, 10, 3.4, SLATE, ` stroke="${CREAM}" stroke-width="1.5"`)}</g>`;
const legend = (c, items, X, y, w, size = 36) => items.map(([d, label], i) => art(c, d(X[i], y - 14, 1, c.rtl)) + say(c, X[i] + 32, y, label, w[i], { size })).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ec0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}</defs>` + box(0, 0, 1200, H, `url(#${P}k)`);
  // the lower basin runs under the words, the chamber stands on the right, the upper basin leaves the page
  const a = dot(980, 84, 34, '#FBE6A8') + `<path d="M690 424C770 330 860 292 950 300C1040 308 1110 232 1200 214V424Z" fill="#A9CDBE" opacity=".6"/>`
    + stone(1120, 306, 100, 370, 0) + basin(P, 1132, 330, 80, 130) + box(1120, 292, 90, 16, GRASS)
    + stone(818, 430, 322, 250, 0) + basin(P, 856, 470, 262, 178) + ripple(P, 890, 500, 150)
    + stone(796, 424, 48, 260, 0) + box(790, 412, 60, 14, GRASS)
    + basin(P, 0, 604, 796, 66) + ripple(P, 90, 628, 260) + ripple(P, 470, 636, 200)
    + gate(P, 1126, 268, 650, false) + gate(P, 848, 396, 650, false)
    + house(944, 412, 0.92) + box(842, 408, 262, 10, WOOD) + box(842, 416, 262, 16, STONE2)
    + `<g${mv(P, 'bob', 4)}>${boat(982, 486, 1.18)}</g>` + tufts([1150, 1172, 1192], 292)
    + box(868, 440, 26, 196, CREAM, 2, ` stroke="${INK}" stroke-width="2.5"`) + line(span(0, 8).map((i) => `M870 ${452 + i * 22}h${i % 2 ? 10 : 18}`).join(''), INK, 3);
  s += art(c, a) + say(c, 56, 96, t.eyebrow, 800, { size: 33, fill: RUST });
  const two = t.title.length === 2;
  t.title.forEach((l, i) => { s += say(c, 52, (two ? 232 : 196) + i * (two ? 112 : 92), l, 760, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 462, t.subtitle[0], 730, { size: 41 }) + say(c, 56, 518, t.subtitle[1], 730, { size: 41, fill: RUST }) + say(c, 56, 578, 'symloop.com', 300, { size: 31, fill: INK2 });
  return s + `<style>${KEYS(P, 'slide')}${calm(P)}</style></svg>`;
}

// ── 1. six parts of the lock, six protections ─────────────────────────────
export function protections(t, rtl, s0 = PR_DEF) {
  const c = ctx(rtl); const P = 'ec1'; const css = [base(P)]; const Q = states(PR).map((q) => ({ q, r: soir(q) })); const on = toggler(P, css, s0, PR); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yS = 186; const y0 = 552; const RH = 74; const yP = y0 + 6 * RH + 60; const yK = yP + 186; const y1 = yK + 38; const H = y1 + 148 + 20 + 132 + 116;
  let s = head(c, t, H, P) + title(c, t);
  // the scene: upper basin, chamber, lower basin; each protection is one part, drawn full or as a dashed outline
  const g0 = 400; const g1 = 838; const yb = yS + 338;
  s += art(c, `<path d="M0 ${yS + 120}C200 ${yS + 92} 420 ${yS + 128} 640 ${yS + 104}S1020 ${yS + 90} 1200 ${yS + 112}V${yS + 200}H0Z" fill="#A9CDBE" opacity=".5"/>` + box(0, yS + 176, 400, 12, GRASS) + stone(0, yS + 186, 1200, 164, 0)
    + basin(P, 0, yS + 206, g0, 120) + basin(P, g0, yS + 236, g1 - g0, 96) + basin(P, g1, yS + 268, 1200 - g1, 64) + ripple(P, 60, yS + 262, 160) + ripple(P, 960, yS + 300, 140)
    + gate(P, g0, yS + 146, yb, false) + gate(P, g1, yS + 146, yb, false) + house(214, yS + 178, 0.86, false) + boat(632, yS + 254, 1.35));
  const ghost = (x, y, w, h, r = 8) => box(x, y, w, h, CREAM, r, ` stroke="${INK2}" stroke-width="3" stroke-dasharray="7 7" opacity=".85"`);
  const PART = {
    num: [box(560, yS + 238, 84, 34, CREAM, 4), ghost(560, yS + 238, 84, 34, 4)],
    deux: [box(g0 - 8, yS + 60, g1 - g0 + 16, 16, RED, 4, ` stroke="${REDD}" stroke-width="2.5"`) + line(`M${g0} ${yS + 76}V${yS + 146}M${g1} ${yS + 76}V${yS + 146}`, REDD, 8), ghost(g0 - 8, yS + 60, g1 - g0 + 16, 16, 4)],
    reserve: [box(1000, yS + 150, 44, 176, CREAM, 3, ` stroke="${INK}" stroke-width="3"`) + line(span(0, 7).map((i) => `M1002 ${yS + 164 + i * 21}h${i % 2 ? 16 : 28}`).join(''), INK, 4) + box(1000, yS + 212, 44, 9, RED), ghost(1000, yS + 150, 44, 176, 3)],
    demande: [line(`M480 ${yS + 80}V${yS + 116}`, INK, 4) + `<path d="M462 ${yS + 126}H498L494 ${yS + 170}H466Z" fill="#F7CF5F" stroke="${INK}" stroke-width="4"/>` + box(460, yS + 114, 40, 12, INK, 3), ghost(460, yS + 114, 40, 56, 6)],
    redonne: [BOOK(190, yS + 146, 0.95), ghost(156, yS + 104, 70, 42, 4)],
    reprend: [line(`M734 ${yS + 224}Q776 ${yS + 206} 788 ${yS + 136}`, WOOD, 7) + box(777, yS + 108, 22, 38, INK, 4), line(`M734 ${yS + 224}Q776 ${yS + 206} 788 ${yS + 136}`, INK2, 3, ' stroke-dasharray="7 9"') + ghost(777, yS + 108, 22, 38, 4)],
  };
  const TAG = { num: [496, yS + 214], deux: [620, yS + 30], reserve: [1078, yS + 236], demande: [532, yS + 142], redonne: [304, yS + 122], reprend: [740, yS + 124] };
  const tag = (x, y, n) => art(c, dot(x, y, 21, INK)) + num(c, x, y + 12, n, { size: 33, anchor: 'middle', fill: CREAM });
  PR.forEach((k, i) => { const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const y = y0 + i * RH;
    s += on(yes, art(c, `<g class="${P}-st">${PART[k][0]}</g>`) + (k === 'num' ? num(c, 602, yS + 267, 417, { size: 32, anchor: 'middle' }) : ''), ` data-on="${k}"`) + on(no, art(c, PART[k][1]), ` data-off="${k}"`) + tag(...TAG[k], i + 1);
    s += art(c, slab(48, y, 1104, RH - 12, i % 2 ? STONE : CREAM, 8)) + tag(84, y + 31, i + 1) + say(c, 122, y + 44, PRN[l][k], 800, { size: 37 });
    s += on(yes, art(c, box(1108, y + 14, 26, 34, RED, 3, ` stroke="${REDD}" stroke-width="2"`)) + say(c, 1094, y + 44, t.on, 200, { size: 35, anchor: 'end', fill: PINE })) + on(no, art(c, box(1108, y + 14, 26, 34, 'none', 3, ` stroke="${INK2}" stroke-width="3" stroke-dasharray="6 5"`)) + say(c, 1094, y + 44, t.off, 200, { size: 35, anchor: 'end', fill: RUST })); });
  s += mid(c, 600, yP - 8, t.people, 1100, { size: 37 }) + art(c, slab(48, yP + 14, 1104, 116, CREAM, 8));
  const SIGN = { ok, dbl, half, unk }; const G = {};
  PAY.forEach((p, i) => { const x = 78 + (i % 20) * 55; const y = yP + 44 + Math.floor(i / 20) * 54; Object.keys(SIGN).forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = k + L.map((z) => PR.map((v) => +z.q[v]).join('')).join(); (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, k }).inner += SIGN[k](x, y, 1, c.rtl); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += g.list.length === Q.length ? `<g data-all="${g.n}">${art(c, g.inner)}</g>` : on(g.list, art(c, g.inner), ` data-${g.k}="${g.n}"`); });
  s += legend(c, [[ok, t.key[0]], [dbl, t.key[1]], [half, t.key[2]], [unk, t.key[3]]], { fr: [130, 350, 600, 870], en: [130, 340, 610, 890], ar: [150, 420, 680, 920] }[l], yK, [180, 200, 220, 260]);
  const F = [['ok', PINE, CREAM], ['dbl', RED, '#F6D9CB'], ['half', '#8A4C05', '#F8E3BD'], ['unk', '#33434F', '#DCE5EA']];
  F.forEach(([k, col, fill], i) => { const x = 48 + i * 280; s += tile(c, x, y1, 264, 148, t.box[i], fill); [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 132, y1 + 126, n, { size: 74, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  const y2 = y1 + 168; s += art(c, slab(48, y2, 1104, 132, STONE)) + mid(c, 600, y2 + 46, t.hand, 1000, { size: 35, fill: INK2 });
  [...new Set(Q.map((z) => z.r.da))].forEach((n) => { s += on(when((z) => z.r.da === n), num(c, 664, y2 + 112, grp(l, n), { size: 66, anchor: 'end', fill: RUST }) + say(c, 680, y2 + 112, t.unit, 200, { size: 42, fill: RUST }), ` data-da="${n}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'rise');
}

// ── 2. one boat, six states ───────────────────────────────────────────────
export function etats(t, rtl, k0 = ST_DEF) {
  const c = ctx(rtl); const P = 'ec2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yS = 190; const g0 = 410; const g1 = 790; const yb = yS + 424; const yT = yb + 92; const yG = yT + 238; const yA = yG + 96; const yC = yA + 172; const H = yC + 2 * 132 + 112;
  let s = head(c, t, H, P) + title(c, t);
  s += art(c, `<path d="M0 ${yS + 150}C200 ${yS + 118} 420 ${yS + 158} 640 ${yS + 130}S1020 ${yS + 112} 1200 ${yS + 142}V${yS + 260}H0Z" fill="#A9CDBE" opacity=".5"/>` + box(0, yS + 164, g0, 12, GRASS) + box(g1, yS + 254, 1200 - g1, 12, GRASS) + stone(0, yS + 174, g0 + 14, yb - yS - 174, 0) + stone(g1 - 14, yS + 264, 1214 - g1, yb - yS - 264, 0) + stone(g0, yS + 330, g1 - g0, yb - yS - 330, 0)
    + tufts([30, 64, 210, 236, 372, 1130, 1160, 846], yS + 166).replace(/M(1130|1160|846) \d+/g, (m, x) => `M${x} ${yS + 256}`) + house(132, yS + 166, 0.95) + basin(P, 0, yS + 214, g0, 126) + basin(P, g1, yS + 304, 1200 - g1, 60) + ripple(P, 96, yS + 280, 110) + ripple(P, 1040, yS + 338, 90));
  // the scale of the balance: ten marks, and the available amount
  const X0 = -6; s += art(c, box(X0 + 30, yS + 180, 40, 156, CREAM, 3, ` stroke="${INK}" stroke-width="3"`) + line(span(0, 10).map((i) => `M${X0 + 33} ${yS + 190 + i * 13.6}h${i % 5 ? 12 : 26}`).join(''), INK, 3));
  // chamber water, two gates never open together, and the boat
  const LV = { envoi: 214, reserve: 258, confirme: 304, refuse: 214, inconnu: 258, rendu: 214 }; const GA = { envoi: [1, 0], reserve: [0, 0], confirme: [0, 1], refuse: [0, 0], inconnu: [0, 0], rendu: [1, 0] };
  const BX = { envoi: [306, 214], reserve: [600, 258], confirme: [940, 304], refuse: [292, 214], inconnu: [600, 258], rendu: [222, 214] };
  const mist = [[520, 226, 60], [600, 206, 74], [690, 230, 58], [560, 268, 66], [650, 272, 70]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${yS + y}" rx="${r}" ry="${r * 0.36}" fill="#F4F8F7" opacity=".82"/>`).join('');
  ST.forEach((k) => { const v = STV[k]; const w = STW[l][k]; const [bx, by] = BX[k]; const [a, b] = GA[k]; const lv = LV[k];
    let g = art(c, basin(P, g0, yS + lv, g1 - g0, 340 - lv) + (k === 'rendu' ? line(`M940 ${yS + 250}C860 ${yS + 40} 460 ${yS + 30} 300 ${yS + 128}`, RED, 6, ' stroke-dasharray="4 14"') + line(`M322 ${yS + 98}L300 ${yS + 130}L340 ${yS + 128}`, RED, 6) : '') + gate(P, g0, yS + 150, yS + 340, !!a, ` class="${P}-tn"`) + gate(P, g1, yS + 150, yS + 372, !!b, ` class="${P}-tn"`) + (k === 'refuse' ? `<g transform="translate(${g0 - 6} ${yS + 100})">${line('M0 26V52', REDD, 8)}${dot(0, 0, 32, RED, ` stroke="${CREAM}" stroke-width="5"`)}${box(-17, -6, 34, 12, CREAM, 2)}</g>` : '')
      + `<g class="${P}-st">${boat(bx, yS + by + 14, 1.18, k === 'refuse' ? '#E8A08D' : '#F0C24B')}</g>` + (k === 'inconnu' ? `<g${mv(P, 'rip', 6)}>${mist}</g>${line(`M582 ${yS + 118}C582 ${yS + 84} 632 ${yS + 84} 632 ${yS + 116}C632 ${yS + 138} 608 ${yS + 138} 608 ${yS + 158}`, SLATE, 11)}${dot(608, yS + 180, 7, SLATE)}` : '')
      + `<path d="M${X0 + 74} ${r1(yS + 190 + ((START - v.dis) / 1000) * 13.6)}l18-11v22z" fill="${RED}"/>`);
    g += mid(c, 600, yb + 58, STN[l][k], 1000, { size: 50, weight: 800, fill: RUST });
    [w.p, w.m].forEach((L, i) => { const n = L.filter(Boolean).length; L.filter(Boolean).forEach((x, j) => { g += mid(c, 319 + i * 561, yT + 104 + j * 46 + (3 - n) * 22, x, 525, { size: 38 }); }); });
    g += (v.goods ? art(c, ok(812, yG + 34, 1.3, c.rtl)) : art(c, line(`M798 ${yG + 22}h28M798 ${yG + 58}h28M802 ${yG + 24}C802 ${yG + 38} 822 ${yG + 42} 822 ${yG + 56}M822 ${yG + 24}C822 ${yG + 38} 802 ${yG + 42} 802 ${yG + 56}`, INK2, 4.5))) + say(c, 850, yG + 54, v.goods ? t.yes : t.no, 280, { size: 42, weight: 800, fill: v.goods ? PINE : RUST });
    g += num(c, 319, yA + 126, grp(l, v.bal), { size: 72, anchor: 'middle' }) + num(c, 880, yA + 126, grp(l, v.dis), { size: 72, anchor: 'middle', fill: v.dis < v.bal ? RUST : INK });
    g += mid(c, 600, yC + 96, w.c, 1070, { size: 38 }) + mid(c, 600, yC + 132 + 96, w.w, 1070, { size: 38 });
    s += on(k, g, ` data-st="${k}:${v.goods ? 'yes' : 'no'}:${v.bal}:${v.dis}"`); });
  // words that do not change are drawn on slabs placed under the groups
  const under = art(c, slab(48, yT, 543, 218, CREAM) + slab(609, yT, 543, 218, CREAM) + slab(48, yG, 1104, 78, STONE) + slab(48, yA, 543, 154, CREAM) + slab(609, yA, 543, 154, CREAM) + slab(48, yC, 1104, 116, CREAM) + slab(48, yC + 132, 1104, 116, CREAM))
    + t.reads.map((x, i) => mid(c, 319 + i * 561, yT + 46, x, 520, { size: 35, fill: RUST })).join('') + say(c, 84, yG + 52, t.goods, 680, { size: 38 }) + mid(c, 319, yA + 46, t.bal, 500, { size: 35, fill: INK2 }) + mid(c, 880, yA + 46, t.dis, 500, { size: 35, fill: INK2 }) + mid(c, 600, yC + 44, t.can, 1000, { size: 35, fill: RUST }) + mid(c, 600, yC + 176, t.next, 1000, { size: 35, fill: RUST });
  const cut = s.indexOf(`<g class="${P}-f`); s = s.slice(0, cut) + under + s.slice(cut);
  s += mid(c, 150, yb - 14, t.side[0], 260, { size: 37 }) + mid(c, 1010, yb - 14, t.side[1], 330, { size: 37 });
  css.push(`.${P}-tn{transform-box:fill-box;transform-origin:100% 50%}`);
  return s + foot(c, H, t.foot) + close(css, P, 'slide');
}

// ── 3. the water rises along the scale ────────────────────────────────────
export function seuil(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'ec3'; const css = [base(P)]; const KS = span(SE.min, SE.max, SE.step); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const RH = 39; const yT = 420; const yB = yT + 20 * RH; const Y = (d) => yB - (d / 500) * RH; const yK = yB + 86; const y1 = yK + 40; const H = y1 + 2 * 168 + 100;
  let s = head(c, t, H, P) + title(c, t, c.rtl ? 54 : l === 'en' ? 50 : 53);
  // the chamber: stone walls, sky above the water
  s += art(c, stone(48, yT - 76, 1104, 20 * RH + 116, 12) + box(262, yT - 58, 868, 20 * RH + 58, '#EAF4F4', 0) + basin(P, 262, yB, 868, 24) + box(96, yT - 30, 150, 20 * RH + 44, CREAM, 4, ` stroke="${INK}" stroke-width="3"`) + line(KS.map((h) => `M246 ${Y(h)}h-${h % 1000 ? 14 : 26}`).join(''), INK, 3.5));
  KS.forEach((h) => { s += on(KS.filter((v) => v >= h), art(c, box(262, Y(h), 868, RH + 1, h % 1000 ? '#2A7564' : '#246D5D')), ` data-lv="${h}"`); });
  KS.filter((h) => h % 1000 === 0).forEach((h) => { s += num(c, 212, Y(h) + 12, grp(l, h), { size: 33, anchor: 'end' }); });
  // each payment is a small boat in the band of its amount; the last row holds those above 10 000
  const G = {}; const seat = {};
  MOIS.forEach((m) => { const b = m > SE.max ? SE.max + 500 : Math.max(500, Math.ceil(m / 500) * 500); seat[b] = (seat[b] || 0) + 1; const x = 306 + (seat[b] - 1) * 60; const y = b > SE.max ? yT - 32 : Y(b) + RH / 2 + 1; (G[b] ||= []).push([x, y]); });
  const small = (x, y) => `<path d="M${r1(x - 19)} ${r1(y - 9)}H${r1(x + 19)}L${r1(x + 13)} ${r1(y + 10)}H${r1(x - 13)}Z" fill="#F0C24B" stroke="${CREAM}" stroke-width="2.5"/>`;
  const asks = (x, y) => box(x - 15, y - 15, 30, 30, RED, 5) + [-7, 0, 7].map((a) => [-7, 0, 7].map((b) => dot(x + a, y + b, 2.3, CREAM)).join('')).join('');
  Object.entries(G).forEach(([b, L]) => { const h = Number(b); s += on(KS.filter((v) => v >= h), art(c, L.map(([x, y]) => small(x, y)).join('')), ` data-tap="${L.length}"`); const no = KS.filter((v) => v < h); s += no.length === KS.length ? `<g data-all="${L.length}">${art(c, L.map(([x, y]) => asks(x, y)).join(''))}</g>` : on(no, art(c, L.map(([x, y]) => asks(x, y)).join('')), ` data-code="${L.length}"`); });
  s += say(c, 640, yT - 20, t.over, 460, { size: 34, fill: INK2 });
  s += legend(c, [[(x, y) => small(x, y), t.key[0]], [(x, y) => asks(x, y), t.key[1]]], { fr: [300, 640], en: [270, 640], ar: [300, 660] }[l], yK, [280, 320]);
  const V = (h) => { const q = seuilOf(h); return [q.geste, q.code, q.sec, q.max]; };
  t.box.forEach((b, i) => { s += tile(c, 48 + (i % 2) * 561, y1 + Math.floor(i / 2) * 168, 543, 150, b, i === 3 ? '#F6D9CB' : CREAM); });
  s += say(c, 600, 226, t.unit[0], 540, { size: 41 }) + say(c, 600, 278, t.unit[1], 540, { size: 41 });
  KS.forEach((h) => { const v = V(h); s += on(h, art(c, `<g class="${P}-st">${box(262, Y(h) - 4, 868, 8, FOAM)}<path d="M250 ${Y(h)}l-22-13v26z" fill="${RED}"/></g>`) + num(c, 576, 272, grp(l, h), { size: 104, anchor: 'end', fill: RUST }) + v.map((n, i) => num(c, 48 + (i % 2) * 561 + 271, y1 + Math.floor(i / 2) * 168 + 128, i === 3 ? grp(l, n) : n, { size: 74, anchor: 'middle', fill: [PINE, RUST, INK, RUST][i] })).join(''), ` data-c="${v.join(':')}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'lift');
}

// ── 4. eight sluice gates in three columns ────────────────────────────────
export function portes(t, rtl, s0 = DO_DEF) {
  const c = ctx(rtl); const P = 'ec4'; const css = [base(P)]; const Q = states(DO).map((q) => ({ q, r: portesOf(q) })); const on = toggler(P, css, s0, DO); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yH = 226; const y0 = 252; const TH = 226; const yP = y0 + 3 * TH + 66; const yK = yP + 196; const y1 = yK + 82; const H = y1 + 148 + 112;
  let s = head(c, t, H, P) + title(c, t) + t.cols.map((x, i) => mid(c, 226 + i * 374, yH, x, 340, { size: 42, weight: 800, fill: RUST })).join('');
  const goes = (x, y, k = 1) => ok(x, y, k, c.rtl);
  const stuck = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="${RED}"/>${box(13, -20, 9, 42, REDD, 2, ` stroke="${CREAM}" stroke-width="2"`)}${line('M-4-14H20', REDD, 6)}</g>`;
  const idle = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="${OCHRE}"/>${line('M-13-8H13M7-14L13-8L7-2M-7-14L-13-8L-7-2', OCHRE, 3.5)}</g>`;
  const outs = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="${HULL}" fill="none" stroke="${SLATE}" stroke-width="3.5" stroke-dasharray="5 4"/></g>`;
  // the empty place of the third column: the lock-keeper's house
  s += art(c, box(796, y0 + 2 * TH + 180, 356, 12, GRASS) + stone(796, y0 + 2 * TH + 190, 356, 20, 0, STONE, 60) + house(960, y0 + 2 * TH + 182, 1.16) + tufts([820, 846, 1084, 1118], y0 + 2 * TH + 182));
  Object.values(SIDE).forEach((L, ci) => L.forEach((k, ri) => { const x = 48 + ci * 374; const y = y0 + ri * TH; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const gx = x + 58; const T = t.door[k];
    s += art(c, slab(x, y, 356, 208, CREAM) + stone(x + 4, y + 4, 118, 200, 7, STONE, 40));
    // the frame, then the gate: raised with water running, or lowered on dry stone
    const frame = box(gx - 40, y + 22, 100, 14, WOOD, 3) + box(gx - 40, y + 22, 12, 164, WOOD) + box(gx + 48, y + 22, 12, 164, WOOD);
    s += on(yes, art(c, box(gx - 28, y + 40, 76, 146, DEEP) + `<g class="${P}-st">${box(gx - 28, y + 104, 76, 82, `url(#${P}a)`)}${box(gx - 28, y + 104, 76, 5, FOAM)}</g>${line(`M${gx - 14} ${y + 134}q10-6 20 0t20 0M${gx - 14} ${y + 158}q10-6 20 0t20 0`, FOAM, 3.5)}` + frame + box(gx - 28, y + 36, 76, 48, `url(#${P}r)`, 2, ` stroke="${REDD}" stroke-width="2.5"`)) + say(c, x + 136, y + 168, t.on, 210, { size: 35, fill: PINE }), ` data-on="${k}"`);
    s += on(no, art(c, box(gx - 28, y + 40, 76, 146, '#D8C79E') + frame + box(gx - 28, y + 60, 76, 126, `url(#${P}r)`, 2, ` stroke="${REDD}" stroke-width="2.5"`) + line(`M${gx - 26} ${y + 92}h72M${gx - 26} ${y + 124}h72M${gx - 26} ${y + 156}h72`, REDD, 3)) + say(c, x + 136, y + 168, t.off, 210, { size: 35, fill: RUST }), ` data-off="${k}"`);
    s += say(c, x + 136, y + 62, T[0], 218, { size: 36 }) + say(c, x + 136, y + 106, T[1], 232, { size: l === 'ar' ? 36 : 34 }); }));
  s += mid(c, 600, yP - 8, t.people, 1100, { size: 37 }) + art(c, slab(48, yP + 14, 1104, 124, CREAM, 8));
  const SIGN = { tour: goes, bloque: stuck, vide: idle, dehors: outs }; const G = {};
  GENS.forEach((p, i) => { const x = 98 + (i % 15) * 72; const y = yP + 46 + Math.floor(i / 15) * 58; Object.keys(SIGN).forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = `${k}${p.in}${p.out}${k === 'tour' || k === 'vide' ? p.use.join() : ''}`; (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, k }).inner += SIGN[k](x, y, 1.08); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += on(g.list, art(c, g.inner), ` data-${g.k}="${g.n}"`); });
  s += legend(c, [[goes, t.key[0]], [stuck, t.key[1]]], [230, 640], yK, [330, 400]) + legend(c, [[idle, t.key[2]], [outs, t.key[3]]], [230, 640], yK + 52, [330, 400]);
  [['tour', PINE, CREAM], ['bloque', RED, '#F6D9CB'], ['vide', '#8A4C05', '#F8E3BD'], ['dehors', '#33434F', '#DCE5EA']].forEach(([k, col, fill], i) => { const x = 48 + i * 280; s += tile(c, x, y1, 264, 148, t.box[i], fill); [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 132, y1 + 126, n, { size: 74, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'rise');
}

// ── 5. eighteen lanes and the hour a person is asked ──────────────────────
export function ecarts(t, rtl, v0 = EC.def) {
  const c = ctx(rtl); const P = 'ec5'; const css = [base(P)]; const KS = span(EC.min, EC.max, EC.step); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const RH = 46; const y0 = 400; const yB = y0 + 18 * RH; const X = (h) => 190 + h * 36; const yK = yB + 156; const y1 = yK + 40; const H = y1 + 2 * 168 + 100;
  let s = head(c, t, H, P) + title(c, t);
  s += say(c, 440, 232, t.unit[0], 700, { size: 41 }) + say(c, 440, 284, t.unit[1], 700, { size: 41 });
  s += art(c, stone(24, y0 - 60, 1152, 18 * RH + 134, 12, STONE, 60)) + mid(c, 104, y0 - 16, t.da, 140, { size: 34, fill: INK2 });
  // the lanes: pale channels, with the amount on the stone
  s += art(c, ECARTS.map((e, i) => box(184, y0 + i * RH + 4, 970, RH - 10, i % 2 ? '#E3EFEE' : '#D3E7E6', 6)).join('') + line([0, 6, 12, 18, 24].map((h) => `M${X(h)} ${yB + 2}v10`).join(''), INK, 4));
  s += [0, 6, 12, 18, 24].map((h) => num(c, X(h), yB + 44, h, { size: 34, anchor: 'middle' })).join('') + mid(c, 600, yB + 108, t.axis, 1000, { size: 36 });
  ECARTS.forEach((e, i) => { s += num(c, 168, y0 + i * RH + 34, grp(l, e.da), { size: 33, anchor: 'end' }); });
  const gone = (x, y) => `<path d="M${r1(x - 17)} ${y - 6}H${r1(x + 17)}L${r1(x + 12)} ${y + 11}H${r1(x - 12)}Z" fill="${CREAM}" stroke="${WATER}" stroke-width="3.5"/>${line(c.rtl ? `M${r1(x + 6)} ${y + 1}l-4 5-7-9` : `M${r1(x - 6)} ${y + 1}l4 5 7-9`, PINE, 3.5)}`;
  const none = (x, y) => dot(x, y, 13, CREAM, ` stroke="${OCHRE}" stroke-width="5"`) + line(`M${r1(x - 5)} ${y}h10`, OCHRE, 4);
  const real = (x, y) => box(x - 15, y - 15, 30, 30, RED, 4) + line(`M${r1(x)} ${y - 8}V${y + 2}`, CREAM, 5) + dot(x, y + 8, 2.8, CREAM);
  // the red post of the chosen hour stands just after it, behind the signs
  KS.forEach((h) => { const xg = X(h); s += on(h, art(c, `<g class="${P}-st">${box(xg, y0 - 18, 8, yB - y0 + 18, RED, 2)}${box(xg - 5, y0 - 50, 18, 34, RED, 3, ` stroke="${REDD}" stroke-width="2"`)}${box(xg - 5, y0 - 50, 18, 10, CREAM, 2, ` stroke="${REDD}" stroke-width="2"`)}</g>`), ` data-post="${h}"`); });
  // water runs in a lane until the difference goes by itself, or until the hour chosen; then the file waits for a person
  ECARTS.forEach((e, i) => { const y = y0 + i * RH + 4; const ym = y + (RH - 10) / 2; const fill = (a, b, col) => box(X(a), y, X(b) - X(a), RH - 10, col, 4);
    const id = (h) => { const r = compte(h).rows[i]; return JSON.stringify(r.k === 'seul' ? r : { ...r, h }); };
    [...new Set(KS.map(id))].forEach((j) => { const r = JSON.parse(j); const L = KS.filter((h) => id(h) === j); const inner = r.k === 'seul' ? fill(0, r.end, WATER) + gone(X(r.end) + 2, ym) : fill(0, L[0], WATER) + fill(L[0] + 8 / 36, r.end, r.k === 'vrai' ? '#E9A792' : '#EBCB8E') + (r.k === 'vrai' ? real : none)(X(r.end) + 4, ym); s += on(L, art(c, inner), ` data-${r.k}="${i + 1}:${r.end}"`); }); });
  s += legend(c, [[(x, y) => gone(x, y), t.key[0]], [(x, y) => none(x, y + 1), t.key[1]], [(x, y) => real(x, y), t.key[2]]], { fr: [90, 450, 840], en: [80, 430, 860], ar: [120, 480, 860] }[l], yK, [310, 340, 260]);
  t.box.forEach((b, i) => { s += tile(c, 48 + (i % 2) * 561, y1 + Math.floor(i / 2) * 168, 543, 150, b, i === 3 ? '#F6D9CB' : CREAM); });
  const short = (h) => (l === 'fr' ? dur(l, h) : l === 'en' ? `${h} h` : h);
  KS.forEach((h) => { const q = compte(h); s += on(h, num(c, 332, 280, h, { size: 108, anchor: 'end', fill: RUST }) + say(c, 350, 280, t.hu, 80, { size: 50, fill: RUST }) + [q.rien, q.vrai, grp(l, q.da), short(q.wait)].map((v, i) => num(c, 48 + (i % 2) * 561 + 271, y1 + Math.floor(i / 2) * 168 + 128, v, { size: 74, anchor: 'middle', fill: [OCHRE, RED, INK, RUST][i] })).join(''), ` data-c="${q.rien}:${q.vrai}:${q.da}:${q.wait}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'lift');
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const protectionsControls = toggles('protections', PR, PR_DEF);
export const etatsControls = choice('etats', ST, ST_DEF);
export const seuilControls = range('seuil', SE);
export const portesControls = toggles('portes', DO, DO_DEF);
export const ecartsControls = range('ecarts', EC);
