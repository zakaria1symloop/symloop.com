// Bespoke animated figures for the 2027 post "Application RH" (the leave request, from the first tap to the balance).
// One world: a laid table seen exactly from above. Terracotta floor tiles, linen cloths with a small hem and two woven indigo stripes at
// each end, enamel plates with a thin blue rim, flat grey cutlery, folded napkins, olive-green chairs, thick paper cards, a clay jug and
// olive sprigs. One place is one person, one day, one request or one piece of information, so that every number can be counted.
//  coverArt(): the cover; the table stands beside the title, never behind it.
//  jeudi():    reader-driven toggles (data-t-...: requests): five short tables of eight places, one table for the count.
//  fete():     reader-driven choice (data-choice, first day of the feast): twelve places for 7 to 18 March.
//  ligne():    reader-driven range (data-v, line of the ledger): fourteen places, twelve small cards.
//  circuit():  reader-driven choice (data-choice, route): twelve requests.
//  voit():     reader-driven choice (data-choice, viewpoint): ten cards face up or face down.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: a plate faces up, is turned over under a napkin, or is missing (dashed outline, chair pulled back). Animation is
// CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group
// keeps its written opacity. In Arabic the places run from right to left; no letter and no plate is mirrored.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, dec, TEAM, DEM, DEM_DEF, QUAND, JR, JN, PN, DQ, MINI, semaine, FE, FE_DEF, WD, fete as feteOf,
  LIGNES, LG, LN, AUT, PLACES, releve, jourMois, CI, CI_DEF, CN, circuit as circuitOf, IN, IW, QUI, QUI_DEF, QW, voit as voitOf,
} from './table-dressee-strings.mjs';

export const STRINGS = DRAWN;

const FLOOR = '#C67F5E'; const GROUT = '#B06B4B'; const LINEN = '#F1E8D4'; const WEAVE = '#E3D7BC'; const INK = '#1B2350'; const SOFT = '#3E4568'; const INDIGO = '#2F3E85'; const TERRA = '#94361A'; const OLIVE = '#475718';
const ENAMEL = '#FCFBF6'; const BACK = '#D9D5C7'; const RIM = '#4A64B0'; const GREY = '#8B8F99'; const GREY2 = '#B4B8C0'; const NAPKIN = '#C4603D'; const NAPKIN2 = '#A34A2B'; const LEMON = '#F0D257'; const LEMON2 = '#C9A62B'; const PAPER = '#FFFDF7'; const CHAIR = '#75823F'; const CHAIR2 = '#535E29'; const SHADE = '#7E4730'; const CLAY = '#B9653F'; const CLAY2 = '#8D4526';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = LINEN, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and the letters of the team keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = LINEN, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
// places are moved to the other side in Arabic, never mirrored
const put = (c, id, x, y, k = 1, turn = 0) => `<use href="#${id}" transform="translate(${r1(c.X(x))} ${r1(y)})${turn ? ` rotate(${c.rtl ? -turn : turn})` : ''}${k === 1 ? '' : ` scale(${k})`}"/>`;
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-fl,svg .${P}-ch,svg .${P}-cd,svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-fl,.${P}-ch,.${P}-cd,.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}`;
const KEYS = (P) => `@keyframes ${P}-fl{0%{transform:scaleX(.08)}70%{transform:scaleX(1.06)}100%{transform:none}}@keyframes ${P}-ch{0%{transform:translateY(16px)}100%{transform:none}}@keyframes ${P}-cd{0%{transform:translateY(-14px) rotate(-2deg)}100%{transform:none}}@keyframes ${P}-idle{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}`;
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a plate turns over, a chair slides back, a card is laid down
const replay = (P, R, k, inner) => ['fl', 'ch', 'cd'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .4s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const uniq = (L, f) => [...new Set(L.map(f))];

// ── the things on the table, all centred on 0 0 ───────────────────────────
const PLATE = `${disc(2, 4, 38, '#000', ' opacity=".13"')}${disc(0, 0, 37, ENAMEL, ` stroke="${RIM}" stroke-width="3.5"`)}${disc(0, 0, 27, 'none', ' stroke="#DEDCD0" stroke-width="2"')}`;
const FORK = `<path d="M-49-26V-8Q-49-1-46-1V26M-52-26V-9Q-52-1-46-1Q-40-1-40-9V-26M-46-26V-4" fill="none" stroke="${GREY}" stroke-width="2.6" stroke-linecap="round"/>`;
const KNIFE = `<path d="M44-27Q51-24 50 0H44Z" fill="${GREY2}"/><path d="M46.500V26" stroke="${GREY}" stroke-width="4.500" stroke-linecap="round"/>`.replace('M46.500V26', 'M46.5 0V26').replace('4.500', '4.5');
const TURNED = `${disc(2, 4, 38, '#000', ' opacity=".13"')}${disc(0, 0, 37, BACK, ` stroke="${RIM}" stroke-width="2" stroke-dasharray="2 5"`)}${disc(0, 0, 28, 'none', ' stroke="#A9A594" stroke-width="4"')}`;
const ACROSS = `<path d="M-42-15L39-23L42 15L-39 23Z" fill="${NAPKIN}"/><path d="M-41-5L40-13M-40 13L41 5" stroke="${NAPKIN2}" stroke-width="2.5"/>`;
const FOLDED = `<path d="M-27 21L0-25L27 21Z" fill="${LEMON}" stroke="${LEMON2}" stroke-width="2.5" stroke-linejoin="round"/>`;
const BAND = `<path d="M-45-14L44-20L46 14L-43 20Z" fill="${LEMON}" stroke="${LEMON2}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-44-5L45-11M-43 11L45 5" stroke="${LEMON2}" stroke-width="2"/>`;
const SPRIG = `<path d="M-34 8Q0-6 34-10" stroke="${CHAIR2}" stroke-width="3" fill="none" stroke-linecap="round"/>${[[-20, 2, -38], [-6, -4, -42], [9, -7, -46], [-14, 6, 28], [2, 1, 24], [18, -3, 20], [33, -11, -12]].map(([x, y, a]) => `<ellipse cx="0" cy="-8" rx="4.6" ry="10" fill="${CHAIR}" transform="translate(${x} ${y}) rotate(${a < 0 ? a + 40 : a + 130})"/>`).join('')}<circle cx="-2" cy="-1" r="4.5" fill="${CHAIR2}"/>`;
const half = (x, r) => `${disc(x + 1, 3, 21, '#000', ' opacity=".13"')}${disc(x, 0, 20, ENAMEL, ` stroke="${RIM}" stroke-width="3"`)}${r ? `<path d="M${x - 13} 10L${x}-13L${x + 13} 10Z" fill="${LEMON}" stroke="${LEMON2}" stroke-width="2" stroke-linejoin="round"/>` : disc(x, 0, 13, 'none', ' stroke="#DEDCD0" stroke-width="2"')}`;
const ghost = (x, r) => disc(x, 0, r, 'none', ` stroke="${TERRA}" stroke-width="3" stroke-dasharray="8 6"`);
const defs = (P) => `<defs><g id="${P}u">${FORK}${KNIFE}${PLATE}</g><g id="${P}t">${TURNED}${ACROSS}</g><g id="${P}w">${TURNED}</g><g id="${P}n">${FORK}${KNIFE}${PLATE}${FOLDED}</g><g id="${P}v">${FORK}${KNIFE}${PLATE}${BAND}</g><g id="${P}x">${ghost(0, 36)}</g><g id="${P}h">${half(0)}</g><g id="${P}hr">${half(0, 1)}</g><g id="${P}hx">${ghost(0, 19)}</g><g id="${P}s">${SPRIG}</g>`
  + `<g id="${P}c">${box(-33, -22, 66, 44, CHAIR, 11)}${box(-29, -16, 58, 32, '#879550', 7)}${box(-36, -28, 72, 12, CHAIR2, 6)}</g>`
  + `<g id="${P}j">${disc(3, 5, 44, '#000', ' opacity=".14"')}<path d="M34-14Q66-12 62 12Q58 26 34 16" fill="none" stroke="${CLAY2}" stroke-width="9"/>${disc(0, 0, 42, CLAY)}${disc(0, 0, 30, CLAY2)}${disc(0, 0, 25, '#5E8FA8')}<path d="M-14-8Q-4-14 8-10" stroke="#CFE3EA" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-40-10L-56 0L-40 10Z" fill="${CLAY}"/></g>`
  + `<pattern id="${P}k" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 3.5H14M0 10.500H14M3.5 0V14M10.500 0V14" stroke="${WEAVE}" stroke-width="1.6" fill="none"/></pattern><pattern id="${P}f" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M0 0H150M0 0V150M75 0L150 75L75 150L0 75Z" stroke="${GROUT}" stroke-width="3" fill="none"/></pattern><pattern id="${P}b" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 2V10" stroke="${RIM}" stroke-width="4"/></pattern></defs>`.replace(/10\.500/g, '10.5');
// a cloth: hem all around, two woven stripes at each end
const cloth = (P, x, y, w, h) => box(x + 5, y + 8, w, h, SHADE, 5, ' opacity=".5"') + box(x, y, w, h, LINEN, 4) + box(x, y, w, h, `url(#${P}k)`, 4) + box(x + 5, y + 5, w - 10, h - 10, 'none', 2, ' stroke="#C9B98F" stroke-width="2" stroke-dasharray="7 5"') + [12, 21, w - 17, w - 24].map((d, i) => box(x + d, y, i === 0 || i === 2 ? 6 : 3, h, INDIGO)).join('');
const table = (c, P, x, y, w, h) => cloth(P, c.RX(x, w), y, w, h);
const card = (c, x, y, w, h, extra = '') => slab(c, x + (c.rtl ? -2 : 2), y + 4, w, h, '#6B5B45', 5, ' opacity=".35"') + slab(c, x, y, w, h, PAPER, 5, extra || ' stroke="#CFC4A6" stroke-width="2"');
const mini = (c, x, y, str, o = {}) => { const w = o.w || 44; return card(c, x - w / 2, y - 21, w, 42) + num(c, x, y + 13, str, { size: o.size || 36, on: PAPER, ...(o.fill ? { fill: o.fill } : {}) }); };
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + box(0, 0, 1200, H, FLOOR) + box(0, 0, 1200, H, `url(#${P}f)`);
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return table(c, P, 40, 26, 1120, 208) + put(c, `${P}s`, 122, 76, 1.1, 20) + put(c, `${P}s`, 1078, 76, 1.1, -20) + mid(c, 600, 98, t.title, 940, { size: size || (c.rtl ? 58 : 54), weight: 800 }) + mid(c, 600, 154, a, 1040, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 204, b, 700, { size: 34, fill: TERRA }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// the last cloth: what each kind of place means, then one note; items: [symbol, words, width of the symbol]
const legend = (c, P, y, items, foot) => { const W = items.map(([, w, k = 1]) => 74 * k + 14 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const gap = Math.min(56, (1040 - W.reduce((a, b) => a + b, 0)) / Math.max(1, items.length - 1)); let x = 600 - (W.reduce((a, b) => a + b, 0) + gap * (items.length - 1)) / 2; let s = table(c, P, 40, y, 1120, 152); items.forEach(([id, w, k = 1], i) => { s += put(c, `${P}${id}`, x + 37 * k, y + 48, 0.72) + say(c, x + 74 * k + 14, y + 60, w, 420, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); return s + mid(c, 600, y + 122, foot, 1050, { size: 34, fill: SOFT, weight: 600 }); };
const tile = (c, P, x, y, w, h, label) => table(c, P, x, y, w, h) + mid(c, x + w / 2, y + 48, label, w - 64, { size: 34, fill: SOFT, weight: 600 });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'td0'; const H = 670; const X = 702; const W = 430; const Y = [112, 230, 348, 466]; const away = ['B', 'C', 'H'];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, FLOOR) + box(0, 0, 1200, H, `url(#${P}f)`);
  // the title is read on its own cloth; the laid table has the other side of the page
  s += table(c, P, 28, 30, 612, 610);
  s += Y.map((y) => put(c, `${P}c`, X - 2, y, 1.05, -90) + put(c, `${P}c`, X + W + 2, y, 1.05, 90)).join('') + an(P, 'mv" style="animation:td0-idle 5s ease-in-out infinite', put(c, `${P}c`, X + W / 2, 638, 1.05, 180));
  s += `<g>${box(c.RX(X, W) + 5, 48, W, 566, SHADE, 5, ' opacity=".5"')}${box(c.RX(X, W), 40, W, 566, LINEN, 4)}${box(c.RX(X, W), 40, W, 566, `url(#${P}k)`, 4)}${box(c.RX(X, W) + 5, 45, W - 10, 556, 'none', 2, ' stroke="#C9B98F" stroke-width="2" stroke-dasharray="7 5"')}${box(c.RX(X, W), 51, W, 5, INDIGO)}${box(c.RX(X, W), 60, W, 3, INDIGO)}</g>`;
  TEAM.forEach((k, i) => { const x = i < 4 ? X + 64 : X + W - 64; const y = Y[i % 4]; s += put(c, `${P}${away.includes(k) ? 't' : 'u'}`, x, y, 1.05) + (away.includes(k) ? mini(c, x, y, k) : num(c, x, y + 14, k, { on: ENAMEL })); });
  s += put(c, `${P}x`, X + W / 2, 556, 1.05) + put(c, `${P}j`, X + W / 2, 408, 0.95) + put(c, `${P}s`, X + W / 2, 316, 1.3);
  s += card(c, X + W / 2 - 84, 112, 168, 150) + mid(c, X + W / 2, 158, t.day, 170, { size: rtl ? 40 : 36, weight: 800, on: PAPER }) + mid(c, X + W / 2, 202, t.post[0], 176, { size: 31, fill: SOFT, on: PAPER, weight: 600 }) + mid(c, X + W / 2, 244, t.post[1], 170, { size: 36, fill: TERRA, on: PAPER });
  s += say(c, 72, 92, t.eyebrow, 520, { size: 30, fill: SOFT }); const n = t.title.length; const step = n === 4 ? 96 : 118;
  t.title.forEach((l, i) => { s += say(c, 68, (n === 4 ? 186 : 208) + i * step, l, 540, { size: t.titleSize, weight: 800 }); });
  s += say(c, 72, 546, t.subtitle[0], 540, { size: 36 }) + say(c, 72, 590, t.subtitle[1], 540, { size: 36, fill: TERRA }) + say(c, 72, 626, 'symloop.com', 300, { size: 26, fill: SOFT });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 0}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. six requests, five short tables ────────────────────────────────────
export function jeudi(t, rtl, s0 = DEM_DEF) {
  const c = ctx(rtl); const P = 'td1'; const css = [base(P)]; const Q = states(DEM).map((q) => ({ q, r: semaine(q) })); const on = toggler(P, css, s0, DEM); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 264; const yD = y0 + 300 + 66; const CH = 284; const PITCH = CH + 80; const yL = yD + 2 * PITCH + CH + 62; const H = yL + 152 + 32;
  let s = sheet(P, H, t) + title(c, P, t) + table(c, P, 40, y0, 1120, 300);
  // six cards, one for each request; the small plate turns over when the request is approved
  DEM.forEach((k, i) => { const x = 78 + (i % 2) * 528; const y = y0 + 20 + Math.floor(i / 2) * 90; s += card(c, x, y, 516, 78) + num(c, x + 122, y + 53, k, { on: PAPER, size: 42, fill: INDIGO }) + say(c, x + 156, y + 52, DQ[l][k], 356, { on: PAPER, size: 34 }) + on(when((z) => !z.q[k]), an(P, 'fl', put(c, `${P}u`, x + 50, y + 39, 0.72)), ` data-off="${k}"`) + on(when((z) => z.q[k]), an(P, 'fl', put(c, `${P}t`, x + 50, y + 39, 0.72)), ` data-on="${k}"`); });
  JR.forEach((_, d) => {
    const x = 40 + (d % 2) * 590; const y = yD + Math.floor(d / 2) * PITCH; const w = 530; const px = (i) => x + 36 + (i % 4 + 0.5) * 114.5; const py = (i) => (i < 4 ? y + 54 : y + CH - 54);
    s += TEAM.map((_k, i) => put(c, `${P}c`, px(i), i < 4 ? y - 2 : y + CH + 2, 1, i < 4 ? 0 : 180)).join('');
    const holes = when((z) => z.r.days[d].trou); if (holes.length) s += on(holes, an(P, 'ch', put(c, `${P}c`, x + w + 14, y + CH / 2, 0.86, 90)));
    s += table(c, P, x, y, w, CH);
    TEAM.forEach((k, i) => { const seat = an(P, 'fl', put(c, `${P}u`, px(i), py(i))) + num(c, px(i), py(i) + 14, k, { on: ENAMEL }); if (!(QUAND[k] || []).includes(d)) { s += seat; return; } s += on(when((z) => !z.q[k]), seat, ` data-la="${d}${k}"`) + on(when((z) => z.q[k]), an(P, 'fl', put(c, `${P}t`, px(i), py(i))) + mini(c, px(i), py(i), k), ` data-abs="${d}${k}"`); });
    s += say(c, x + 44, y + 134, JN[l][d], 380, { size: 38, weight: 800 });
    s += on(when((z) => !z.r.days[d].trou), say(c, x + 44, y + 178, t.tenu, 440, { size: 34, fill: OLIVE }), ` data-jour="${d}:0"`);
    uniq(Q.filter((z) => z.r.days[d].trou), (z) => `${z.r.days[d].trou}-${z.r.days[d].got[z.r.days[d].trou]}`).forEach((v) => { const [p, n] = v.split('-'); s += on(when((z) => z.r.days[d].trou === p && String(z.r.days[d].got[p]) === n), say(c, x + 44, y + 178, `${PN[l][p]}${l === 'fr' ? '\u00a0:' : ':'} ${t.sur(n, MINI[p])}`, 372, { size: 34, fill: TERRA }) + an(P, 'fl', put(c, `${P}x`, x + w - 66, y + CH / 2, 0.9)), ` data-jour="${d}:1"`); });
  });
  { const x = 630; const y = yD + 2 * PITCH; s += table(c, P, x, y, 530, CH) + mid(c, x + 265, y + 66, t.box, 440, { size: 38 }) + mid(c, x + 265, y + 236, t.total, 440, { size: 34, fill: SOFT, weight: 600 }) + put(c, `${P}s`, x + 96, y + 150, 1.1, -30) + put(c, `${P}s`, x + 434, y + 150, 1.1, 30); uniq(Q, (z) => z.r.vides).forEach((n) => { s += on(when((z) => z.r.vides === n), an(P, 'cd', num(c, x + 265, y + 186, n, { size: 116, fill: n ? TERRA : OLIVE })), ` data-b0="${n}"`); }); }
  return s + legend(c, P, yL, [['u', t.key[0]], ['t', t.key[1]], ['x', t.key[2]]], t.foot) + close(css, P);
}

// ── 2. twelve days, three dates ───────────────────────────────────────────
export function fete(t, rtl, k0 = FE_DEF) {
  const c = ctx(rtl); const P = 'td2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yT = 296; const HT = 420; const yN = yT + HT + 62; const yB = yN + 118; const yL = yB + 218; const H = yL + 152 + 32; const px = (i) => 40 + 34 + (i % 7 + 0.5) * 150.3;
  let s = sheet(P, H, t) + title(c, P, t); const D0 = feteOf('calcul').L;
  s += D0.map((_, i) => put(c, `${P}c`, px(i), i < 7 ? yT - 2 : yT + HT + 2, 1.05, i < 7 ? 0 : 180)).join('') + table(c, P, 40, yT, 1120, HT);
  D0.forEach(({ d, w }, i) => {
    const top = i < 7; const y = top ? yT + 58 : yT + HT - 58; const yw = top ? y + 80 : y - 98; const ye = yw + 42; s += mid(c, px(i), yw, WD[l][w], 148, { size: 34 });
    uniq(FE, (k) => feteOf(k).L[i].etat).forEach((e) => { const K = FE.filter((k) => feteOf(k).L[i].etat === e); const face = e === 'we' ? put(c, `${P}t`, px(i), y, 1.05) + mini(c, px(i), y, d, { w: 58 }) : put(c, `${P}u`, px(i), y, 1.05) + (e === 'fete' ? put(c, `${P}s`, px(i), y - 25, 0.95) + num(c, px(i), y + 26, d, { on: ENAMEL, size: 36 }) : num(c, px(i), y + 14, d, { on: ENAMEL })); s += on(K, an(P, 'fl', face) + (e === 'we' ? (d === 12 ? mid(c, (px(i) + px(i + 1)) / 2, ye, t.etat.we, 290, { size: 34, fill: SOFT, weight: 600 }) : '') : mid(c, px(i), ye, t.etat[e], 148, { size: 34, fill: e === 'compte' ? INDIGO : OLIVE })), ` data-${e}="${d}"`); });
  });
  s += put(c, `${P}j`, px(12) - 12, yT + HT - 88, 1.05) + put(c, `${P}s`, px(13) + 4, yT + HT - 84, 1.4, -14);
  s += table(c, P, 40, yN, 1120, 90); FE.forEach((k) => { s += on(k, an(P, 'cd', mid(c, 600, yN + 58, t.note[k], 1040, { size: 38, fill: k === 'oubli' ? TERRA : INDIGO })), ` data-note="${k}"`); });
  ['compte', 'we', 'fete'].forEach((e, i) => { const x = 40 + i * 380; s += tile(c, P, x, yB, 360, 190, t.box[i]); uniq(FE, (k) => feteOf(k)[e]).forEach((n) => { s += on(FE.filter((k) => feteOf(k)[e] === n), num(c, x + 180, yB + 150, n, { size: 96, fill: [INDIGO, SOFT, OLIVE][i] }), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['u', t.etat.compte], ['t', t.etat.we], ['s', t.etat.fete]], t.foot) + close(css, P);
}

// ── 3. twelve lines, fourteen places ──────────────────────────────────────
const moitie = (v) => { const q = releve(v); return span(0, PLACES - 1).map((i) => [0, 1].map((h) => { const n = i + h / 2; return n < q.dispo ? 'a' : n < q.solde ? 'r' : 'x'; }).join('')); };
export function ligne(t, rtl, v0 = LG.def) {
  const c = ctx(rtl); const P = 'td3'; const css = [base(P)]; const KS = span(LG.min, LG.max); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const yR = 264; const HR = 326; const yT = yR + HR + 66; const HT = 282; const yB = yT + HT + 62; const yL = yB + 254; const H = yL + 152 + 32; const px = (i) => 74 + (i % 7 + 0.5) * 150.3;
  let s = sheet(P, H, t) + title(c, P, t) + table(c, P, 40, yR, 1120, HR);
  // twelve small cards: written lines face up, lines to come face down
  KS.forEach((n) => { const x = 82 + (n - 1) * 87; s += on(KS.filter((v) => v > n), card(c, x, yR + 24, 76, 58) + num(c, x + 38, yR + 66, n, { on: PAPER, size: 36, fill: SOFT, weight: 600 }), ` data-ecrite="${n}"`) + on(n, an(P, 'cd', card(c, x - 3, yR + 18, 82, 72, ` stroke="${TERRA}" stroke-width="5"`) + num(c, x + 38, yR + 68, n, { on: PAPER, size: 42, fill: TERRA })), ` data-ici="${n}"`) + on(KS.filter((v) => v < n), card(c, x, yR + 24, 76, 58) + slab(c, x + 7, yR + 31, 62, 44, `url(#${P}b)`, 3), ` data-avenir="${n}"`); });
  s += card(c, 82, yR + 112, 1036, 186);
  KS.forEach((v) => { const q = releve(v); s += on(v, an(P, 'cd', say(c, 112, yR + 162, `${t.ligne(v)}${l === 'ar' ? '، في ' : ' · '}${jourMois(l, q.l)}`, 980, { on: PAPER, size: 36, fill: INDIGO }) + say(c, 112, yR + 218, LN[l][q.l[5]][0].toUpperCase() + LN[l][q.l[5]].slice(1), 980, { on: PAPER, size: 40, weight: 800 }) + say(c, 112, yR + 272, `${t.par} ${AUT[l][q.l[4]]}`, 980, { on: PAPER, size: 34, fill: SOFT, weight: 600 })), ` data-ligne="${v}"`); });
  s += span(0, PLACES - 1).map((i) => put(c, `${P}c`, px(i), i < 7 ? yT - 2 : yT + HT + 2, 1.05, i < 7 ? 0 : 180)).join('') + table(c, P, 40, yT, 1120, HT) + put(c, `${P}j`, 600, yT + HT / 2, 0.8) + put(c, `${P}s`, 330, yT + HT / 2, 1.2) + put(c, `${P}s`, 870, yT + HT / 2, 1.2, 180);
  const small = (z) => ({ a: 'h', r: 'hr', x: 'hx' })[z];
  span(0, PLACES - 1).forEach((i) => { const y = i < 7 ? yT + 60 : yT + HT - 60; uniq(KS, (v) => moitie(v)[i]).forEach((z) => { const K = KS.filter((v) => moitie(v)[i] === z); const one = z[0] === z[1]; s += on(K, one ? (z === 'xx' ? put(c, `${P}x`, px(i), y, 1.1) : an(P, 'fl', put(c, `${P}${z === 'aa' ? 'u' : 'n'}`, px(i), y, 1.1))) : an(P, 'fl', put(c, `${P}${small(z[0])}`, px(i) - 25, y, 1.1) + put(c, `${P}${small(z[1])}`, px(i) + 25, y, 1.1)), ` data-p="${z}"`); }); });
  const f = [(q) => q.solde, (q) => q.reserve, (q) => q.dispo]; f.forEach((g, i) => { const x = 40 + i * 380; s += tile(c, P, x, yB, 360, 226, t.box[i]) + mid(c, x + 180, yB + 198, t.qui[i], 310, { size: 34, fill: SOFT, weight: 600 }); uniq(KS, (v) => g(releve(v))).forEach((n) => { s += on(KS.filter((v) => g(releve(v)) === n), num(c, x + 180, yB + 144, dec(l, n), { size: 92, fill: [INDIGO, TERRA, OLIVE][i] }), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['u', t.key[0]], ['n', t.key[1]], ['x', t.key[2]], ['h', t.key[3], 0.6]], t.foot) + close(css, P);
}

// ── 4. twelve requests, three routes ──────────────────────────────────────
export function circuit(t, rtl, k0 = CI_DEF) {
  const c = ctx(rtl); const P = 'td4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yS = 264; const yT = yS + 196; const HT = 400; const yB = yT + HT + 74; const yL = yB + 254; const H = yL + 152 + 32; const px = (i) => 74 + (i % 6 + 0.5) * 175.3;
  let s = sheet(P, H, t) + title(c, P, t) + table(c, P, 40, yS, 1120, 128);
  CI.forEach((k) => { s += on(k, an(P, 'cd', mid(c, 600, yS + 54, CN[l][k], 1040, { size: 42, weight: 800, fill: INDIGO }) + mid(c, 600, yS + 102, t.note[k], 1050, { size: 34, fill: SOFT, weight: 600 })), ` data-route="${k}"`); });
  const etat = (k, i) => circuitOf(k).L[i].etat; const N = span(0, 11);
  N.forEach((i) => { const top = i < 6; const ye = top ? yT : yT + HT; const O = CI.filter((k) => etat(k, i) === 'ouvert'); const g = (d) => put(c, `${P}c`, px(i), top ? ye - d : ye + d, 1.05, top ? 0 : 180); s += on(CI.filter((k) => !O.includes(k)), g(2)) + on(O, an(P, 'ch', g(24))); });
  s += table(c, P, 40, yT, 1120, HT);
  N.forEach((i) => { const top = i < 6; const y = top ? yT + 62 : yT + HT - 62; const yc = top ? y + 78 : y - 78;
    uniq(CI, (k) => etat(k, i)).forEach((e) => { s += on(CI.filter((k) => etat(k, i) === e), e === 'temps' ? an(P, 'fl', put(c, `${P}u`, px(i), y, 1.1)) + num(c, px(i), y + 14, i + 1, { on: ENAMEL }) : e === 'veille' ? an(P, 'fl', put(c, `${P}v`, px(i), y, 1.1)) + mini(c, px(i), y, i + 1, { w: 54 }) : put(c, `${P}x`, px(i), y, 1.1) + num(c, px(i), y + 14, i + 1, { fill: TERRA }), ` data-${e}="${i + 1}"`); });
    s += card(c, px(i) - 34, yc - 24, 68, 48); uniq(CI, (k) => circuitOf(k).L[i].attente).forEach((n) => { s += on(CI.filter((k) => circuitOf(k).L[i].attente === n), num(c, px(i), yc + 14, n, { on: PAPER, size: 38, fill: SOFT }), ` data-att="${i + 1}:${n}"`); }); });
  s += mid(c, 600, yT + HT / 2 + 12, t.attente, 1040, { size: 34, fill: INK, weight: 600 });
  const f = [(q) => q.avant, (q) => q.ouvert, (q) => q.max]; f.forEach((g, i) => { const x = 40 + i * 380; s += tile(c, P, x, yB, 360, 226, t.box[i]) + mid(c, x + 180, yB + 198, i < 2 ? t.sur : t.jo, 310, { size: 34, fill: SOFT, weight: 600 }); uniq(CI, (k) => g(circuitOf(k))).forEach((n) => { s += on(CI.filter((k) => g(circuitOf(k)) === n), num(c, x + 180, yB + 144, n, { size: 92, fill: [OLIVE, TERRA, INDIGO][i] }), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['u', t.key[0]], ['v', t.key[1]], ['x', t.key[2]]], t.foot) + close(css, P);
}

// ── 5. ten cards, four viewpoints ─────────────────────────────────────────
export function voit(t, rtl, k0 = QUI_DEF) {
  const c = ctx(rtl); const P = 'td5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yS = 264; const yT = yS + 122; const RH = 106; const HT = 5 * RH + 36; const yB = yT + HT + 30; const yL = yB + 258; const H = yL + 152 + 32;
  let s = sheet(P, H, t) + title(c, P, t) + table(c, P, 40, yS, 1120, 92);
  QUI.forEach((k) => { s += on(k, an(P, 'cd', mid(c, 600, yS + 60, QW[l][k], 1000, { size: 44, weight: 800, fill: INDIGO })), ` data-vue="${k}"`); });
  s += table(c, P, 40, yT, 1120, HT); const lines = (x, y) => slab(c, x + 9, y + 11, 40, 5, SOFT, 2) + slab(c, x + 9, y + 21, 32, 5, GREY, 2) + slab(c, x + 9, y + 31, 36, 5, GREY, 2);
  IN.forEach((k, i) => { const x = 74 + (i % 2) * 530; const y = yT + 18 + Math.floor(i / 2) * RH + RH / 2; const V = QUI.filter((q) => voitOf(q).includes(k)); const cx = x + 66;
    s += say(c, x + 140, y + 13, IW[l][k], 380, { size: 36 }) + on(V, an(P, 'fl', put(c, `${P}u`, cx, y, 1.12) + card(c, cx - 29, y - 23, 58, 46) + lines(cx - 29, y - 23)), ` data-lu="${k}"`)
      + on(QUI.filter((q) => !V.includes(q)), an(P, 'fl', put(c, `${P}w`, cx, y, 1.12) + card(c, cx - 29, y - 23, 58, 46) + slab(c, cx - 23, y - 17, 46, 34, `url(#${P}b)`, 2)), ` data-cache="${k}"`); });
  s += table(c, P, 40, yB, 330, 230) + mid(c, 205, yB + 48, t.box, 272, { size: 32, fill: SOFT, weight: 600 }) + mid(c, 205, yB + 200, t.sur, 260, { size: 34, fill: SOFT, weight: 600 }); QUI.forEach((k) => { const n = voitOf(k).length; s += on(k, num(c, 205, yB + 148, n, { size: 96, fill: n ? INDIGO : TERRA }), ` data-b0="${n}"`); });
  s += table(c, P, 390, yB, 770, 230) + say(c, 430, yB + 48, t.ecran, 690, { size: 34, fill: SOFT, weight: 600 }) + card(c, 426, yB + 72, 698, 132); QUI.forEach((k) => { s += on(k, an(P, 'cd', t.phrase[k].map((w, i) => say(c, 448, yB + 122 + i * 54, w, 664, { on: PAPER, size: 34 })).join('')), ` data-dit="${k}"`); });
  s += table(c, P, 40, yL, 1120, 152); const k5 = { fr: [330, 660], en: [330, 660], ar: [400, 660] }[l]; t.key.forEach((w, i) => { const x = k5[i]; s += card(c, x, yL + 24, 58, 46) + (i ? slab(c, x + 6, yL + 30, 46, 34, `url(#${P}b)`, 2) : lines(x, yL + 24)) + say(c, x + 76, yL + 60, w, 200, { size: 34, fill: SOFT, weight: 600 }); });
  return s + mid(c, 600, yL + 122, t.foot, 1050, { size: 34, fill: SOFT, weight: 600 }) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const jeudiControls = (locale) => { const q = of(locale, 'jeudi'); return { type: 'toggles', label: q.label, options: DEM.map((value) => ({ value, label: q.options[value], on: !!DEM_DEF[value] })), readout: q.say }; };
export const feteControls = choice('fete', FE, FE_DEF);
export const ligneControls = (locale) => { const q = of(locale, 'ligne'); return { type: 'range', label: q.label, min: LG.min, max: LG.max, step: LG.step, default: LG.def, format: q.format, readout: q.say }; };
export const circuitControls = choice('circuit', CI, CI_DEF);
export const voitControls = choice('voit', QUI, QUI_DEF);
