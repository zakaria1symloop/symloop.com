// Bespoke animated figures for the 2027 post "Accessibilité d'un site web et d'une application" (the steps in front of the door).
// One world: a sloping shopping street of an Algerian town, in daylight, seen from the front and printed like a three-ink risograph on
// uncoated paper: deep blue, warm coral, sunflower yellow, dot screens, inks printed one over another, and colour plates that miss the
// line by two units (never under or over a word). A shop with its door open, at the top of steps. A step is an obstacle, a ramp is a
// repair, a sign is a text, the open door is the finished order. People are plain silhouettes with no face, all of the same size.
//  coverArt():   the cover; the street sits beside the title, never behind it.
//  marches():    reader-driven toggles (data-t-...: steps): six steps that become a ramp, twenty-four visitors, two counts, the next step.
//  contraste():  reader-driven choice (data-choice, colours): one sign in three lights, the real ratio on a scale, two thresholds.
//  voix():       reader-driven choice (data-choice, names): the same shop window, ten spoken lines, five results.
//  texte():      reader-driven range (data-v, text size): a fixed screen and a flexible one, laid out by the same function.
//  essais():     reader-driven toggles (data-t-...: tests): six small shops, thirty paving stones, two counts, the next test.
// Because of the subject, every word is printed at 4.5:1 or more against its background (say() records both colours, the check script
// computes the ratio); the signs of contraste() are the only exception. No state relies on colour alone: a word or a shape goes with it.
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG)
// every group keeps its written opacity and place. Decoration is always drawn before the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, dec, MA, MA_DEF, MS, GROUPES, marches as marchesOf, CO, CO_DEF, PAIRE, contraste as contrasteOf,
  EC, NO, NO_DEF, DIT, voix as voixOf, TX, PAGE, BLOCS, texte as texteOf, wordsOf, ES, ES_DEF, EI, OBST, essais as essaisOf,
} from './trois-marches-strings.mjs';

export const STRINGS = DRAWN;

// three inks, their screens, and what they give when they are printed one over another
const BLUE = '#1A2A66'; const CORAL = '#F26B4E'; const YEL = '#FFC832'; const PAPER = '#F7F2E6'; const CARD = '#FFFDF7';
const B1 = '#D3DBF0'; const B2 = '#A9B6DF'; const B3 = '#6F80BE'; const C1 = '#FBD3C6'; const C2 = '#F7A48F'; const Y1 = '#FFE9AE';
const LEAF = '#1C5A3A'; const RUST = '#9B3119'; const GREEN = '#7FA45C'; const PLUM = '#8E4A57'; const SOFT = '#3A4777';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CARD, ...q } = { size: 37, weight: 700, fill: BLUE, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = CARD, ...q } = { size: 40, weight: 800, fill: BLUE, ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st,svg .${P}-ro{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:0 100%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a ramp unfolds, a pushchair rolls up
const replay = (P, R, k, inner) => ['st', 'ro'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .55s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-st{0%{transform:scaleY(.1)}70%{transform:scaleY(1.08)}100%{transform:none}}@keyframes ${P}-ro{0%{transform:translate(-70px,26px);opacity:0}100%{transform:none;opacity:1}}@keyframes ${P}-sway{0%,100%{transform:translateX(0)}50%{transform:translateX(7px)}}@keyframes ${P}-walk{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}`;
const moves = (P, key, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${key} ${sec}s ease-in-out ${delay}s infinite"`;
const counts = (L, f) => [...new Set(L.map(f))];

// ── the printing ──────────────────────────────────────────────────────────
// dot screens for the three inks, and the grain of the paper
const screens = (P) => { const pat = (id, s, r, col) => `<pattern id="${P}${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="${col}"/></pattern>`;
  return `<defs>${pat('b', 11, 2.6, BLUE)}${pat('l', 13, 1.9, B3)}${pat('c', 11, 3.4, CORAL)}${pat('y', 12, 4.2, YEL)}<pattern id="${P}g" width="170" height="150" patternUnits="userSpaceOnUse">${[[12, 20], [47, 88], [88, 31], [131, 120], [150, 58], [70, 134], [24, 116], [110, 74]].map(([x, y], i) => dot(x, y, i % 3 ? 1.1 : 1.7, i % 2 ? '#DDD2BA' : '#E6DCC6')).join('')}</pattern></defs>`; };
const tone = (P, id, d) => shape(d, `url(#${P}${id})`);
const R4 = (x, y, w, h) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`;
// a colour plate that misses its line by two units, then the line
const plate = (d, fill, w = 3.4) => shape(d, fill, ' transform="translate(2.4 -1.8)"') + line(d, BLUE, w);

// ── the street ────────────────────────────────────────────────────────────
const arch = (x, y, w, h) => `M${r1(x)} ${r1(y + h)}V${r1(y + w / 2)}a${r1(w / 2)} ${r1(w / 2)} 0 0 1 ${r1(w)} 0V${r1(y + h)}Z`;
const window1 = (P, x, y, w, h) => shape(arch(x, y, w, h), B2) + tone(P, 'b', arch(x, y + h * 0.45, w, h * 0.55)) + line(arch(x, y, w, h), BLUE, 2.6) + line(`M${r1(x + w / 2)} ${r1(y + 3)}V${r1(y + h)}`, BLUE, 2);
// a wrought-iron balcony: a rail, bars, small scrolls
const balcony = (x, y, w) => box(x - 5, y, w + 10, 6, BLUE) + line(`M${r1(x)} ${r1(y - 27)}h${r1(w)}` + span(0, Math.floor(w / 13)).map((i) => `M${r1(x + i * 13)} ${r1(y - 27)}V${r1(y)}`).join(''), BLUE, 2.2) + line(span(0, Math.floor(w / 26) - 1).map((i) => `M${r1(x + 6 + i * 26)} ${r1(y - 8)}q7-14 14 0`).join(''), BLUE, 2);
const awning = (P, x, y, w, h, col, n = Math.round(w / 34)) => { const u = w / n; const strip = (i) => `M${r1(x + i * u)} ${y}h${r1(u)}V${r1(y + h)}a${r1(u / 2)} ${r1(u / 3)} 0 0 1 ${r1(-u)} 0Z`; return shape(span(0, n - 1).map(strip).join(''), CARD) + `<g transform="translate(2.4 -1.6)">${shape(span(0, n - 1).filter((i) => !(i % 2)).map(strip).join(''), col)}</g>` + line(span(0, n - 1).map(strip).join(''), BLUE, 2.2); };
// a house front: a flat plate, a cornice, windows, sometimes a balcony; "base" is the level of the street
const house = (P, x, top, w, foot, col, o = {}) => { const { cols = 2, rows = 1, wh = 66, ww = 36, gap = 92, y0 = 40, bal = false, screen = '' } = o; const d = R4(x, top, w, foot - top); const step = w / cols; let s = plate(d, col); if (screen) s += tone(P, screen, R4(x, top + (foot - top) * 0.55, w, (foot - top) * 0.45)); s += box(x - 7, top - 9, w + 14, 12, BLUE) + line(`M${x + 6} ${top + 14}h${w - 12}`, BLUE, 2, ' stroke-dasharray="2 9"');
  span(0, rows - 1).forEach((r) => span(0, cols - 1).forEach((q) => { const wx = x + step * (q + 0.5) - ww / 2; const wy = top + y0 + r * gap; s += window1(P, wx, wy, ww, wh); if (bal && r === rows - 1) s += balcony(wx - 11, wy + wh, ww + 22); })); return s; };
// an open door: light inside, a leaf pushed back
const door = (P, x, foot, w, h, leaf = true) => shape(arch(x, foot - h, w, h), YEL) + tone(P, 'c', arch(x + w * 0.2, foot - h * 0.62, w * 0.6, h * 0.62)) + (leaf ? shape(`M${x} ${foot}V${r1(foot - h + w / 2)}L${r1(x - w * 0.34)} ${r1(foot - h + w / 2 + 12)}V${foot}Z`, CORAL) + line(`M${x} ${foot}V${r1(foot - h + w / 2)}L${r1(x - w * 0.34)} ${r1(foot - h + w / 2 + 12)}V${foot}Z`, BLUE, 3) + dot(x - w * 0.09, foot - h * 0.36, 3.4, BLUE) : '') + line(arch(x, foot - h, w, h), BLUE, 4.4);
const shutter = (P, x, foot, w, h) => shape(arch(x, foot - h, w, h), B1) + line(span(1, Math.floor((h - w / 2) / 15)).map((i) => `M${r1(x + 3)} ${r1(foot - i * 15)}h${r1(w - 6)}`).join(''), BLUE, 2.6) + line(arch(x, foot - h, w, h), BLUE, 4.4);
// n steps up to a door, or a ramp of the same height
const stairs = (x, foot, w, n, h = 15, run = 24) => span(0, n - 1).map((i) => box(x - run * (n - 1 - i), foot - h * (i + 1), w + run * (n - 1 - i), h, BLUE) + box(x - run * (n - 1 - i), foot - h * (i + 1), w + run * (n - 1 - i), 4, B2)).join('');
const slope = (P, x, foot, w, H, run) => { const d = `M${r1(x - run)} ${foot}L${x} ${foot - H}H${x + w}V${foot}Z`; return shape(d, YEL) + tone(P, 'c', d) + line(d, BLUE, 3.6); };
const sky = (P, h, y0 = 0) => tone(P, 'l', R4(0, y0, 1200, h));
const sunDisc = (P, x, y, r) => dot(x + 2.4, y - 1.8, r, YEL) + tone(P, 'c', `M${x - r} ${y}a${r} ${r} 0 0 0 ${2 * r} 0Z`);

// ── people and what they push: silhouettes without a face, all standing on 0 0, all about 118 tall ───
const body = (col, lean = 0) => dot(lean * 1.2, -106, 12, col) + shape(`M${-14 + lean} -88Q${lean} -96 ${14 + lean} -88L15 -46H-15Z`, col) + shape('M-14-50H-1L-3 0H-13ZM1-50H14L15 0H5Z', col);
const wheel = (x, r, col = BLUE) => dot(x, -r, r, PAPER) + dot(x, -r, r - 2, 'none', ` stroke="${col}" stroke-width="4"`) + dot(x, -r, 2.6, col);
const pram = line('M38-66L54-24', BLUE, 4) + shape('M46-44H92Q90-22 70-22H58Q48-24 46-44Z', CORAL) + shape('M70-46A26 26 0 0 1 95-46Z', YEL) + shape('M92-46A24 24 0 0 0 68-70V-46Z', CORAL) + line('M92-46A24 24 0 0 0 68-70V-46ZM46-44H92Q90-22 70-22H58Q48-24 46-44Z', BLUE, 3) + wheel(56, 9) + wheel(84, 9);
// a pushchair on a slope of "a" degrees: the person stays upright, the pram follows the ground
const climb = (a) => { const q = (a * Math.PI) / 180; const h = [r1(40 * Math.cos(q) - 64 * Math.sin(q)), r1(-64 * Math.cos(q) - 40 * Math.sin(q))]; return body(BLUE, 3) + line(`M12-82L${h[0]} ${h[1]}`, BLUE, 8) + (a ? `<g transform="rotate(${-a})">${pram}</g>` : pram); };
const FOLK = {
  poussette: () => climb(0),
  chariot: () => body(BLUE, 3) + line('M12-80L38-66', BLUE, 8) + line('M36-86L52-6H86', BLUE, 5) + box(49, -36, 36, 28, YEL, 1) + box(44, -62, 32, 25, CORAL, 1) + line('M49-36h36v28h-36zM44-62h32v25h-32zM66-36v28M60-62v25', BLUE, 3) + wheel(56, 9),
  valise: () => body(BLUE) + line('M-12-80L-32-52', BLUE, 8) + line('M-32-52V-46', BLUE, 4) + box(-48, -46, 30, 38, CORAL, 4) + line('M-44-46h22a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4h-22a4 4 0 0 1-4-4v-30a4 4 0 0 1 4-4M-40-38v24M-26-38v24', BLUE, 3) + dot(-42, -4, 4, BLUE) + dot(-24, -4, 4, BLUE),
  fauteuil: () => dot(0, -106, 12, BLUE) + shape('M-14-88Q0-96 12-88L16-52H34Q40-52 41-46L46-16H36L31-38H-6Q-16-40-16-52Z', BLUE) + line('M8-80L26-60', BLUE, 7) + line('M-22-84V-34M-22-76h-10M30-14h18', BLUE, 4.4) + wheel(-4, 27) + wheel(32, 8),
  canne: () => body(BLUE) + line('M12-80L30-58', BLUE, 8) + line('M31-62L58-2', BLUE, 8) + line('M31-62L58-2', CARD, 4),
  debout: () => body(BLUE) + line('M-13-82L-20-48M13-82L20-48', BLUE, 7),
  velo: () => wheel(-30, 22) + wheel(32, 22) + line('M-30-22L-8-52L20-52L32-22M-8-52L4-22L20-52M4-22H-30M-14-60h14M20-52L17-66h12', BLUE, 4),
};
const folk = (k, x, y, z = 1) => at(x, y, z, FOLK[k]());
// the same small figure for every visitor: solid when the order is finished, in outline when it stops
const mini = (x, y) => at(x, y, 0.5, body(BLUE));
const miniOut = (x, y) => at(x, y, 0.5, dot(0, -106, 11, CARD, ` stroke="${RUST}" stroke-width="5"`) + shape('M-14-88Q0-96 14-88L15 0H-15Z', CARD, ` stroke="${RUST}" stroke-width="5" stroke-linejoin="round"`)) + box(x - 15, y + 4, 30, 6, RUST);

// ── marks ─────────────────────────────────────────────────────────────────
const tick = (x, y, k = 1, col = LEAF) => at(x, y, k, line('M-15-2L-4 10L17-15', col, 8));
const cross = (x, y, k = 1, col = RUST) => at(x, y, k, line('M-12-12L12 12M12-12L-12 12', col, 8));
const stepIcon = (x, y, k = 1) => at(x, y, k, shape('M-32 0V-13H-11V-26H10V-39H32V0Z', BLUE));
const rampIcon = (x, y, k = 1) => at(x, y, k, shape('M-34 0L32-39V0Z', YEL) + line('M-34 0L32-39V0Z', BLUE, 5));

// ── the page around the picture ───────────────────────────────────────────
const sheet = (P, H, t) => open(H, t.title, t.alt) + screens(P) + box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}g)`);
const title = (c, t, size) => mid(c, 600, 88, t.title, 1130, { size: size || (c.rtl ? 54 : 52), weight: 800, on: PAPER }) + mid(c, 600, 142, t.header, 1140, { size: 35, weight: 600, fill: SOFT, on: PAPER });
const foot = (c, H, note, up = 34) => mid(c, 600, H - up, note, 1140, { size: 35, weight: 600, fill: SOFT, on: PAPER });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a printed card: its colour plate is shifted, its line is not
const card = (x, y, w, h, back = B1, r = 8) => box(x + 8, y + 8, w, h, back, r) + box(x, y, w, h, CARD, r) + box(x, y, w, h, 'none', r, ` stroke="${BLUE}" stroke-width="3.4"`);
const tile = (c, x, y, w, h, label, back, size = 34) => art(c, card(x, y, w, h, back)) + mid(c, x + w / 2, y + 46, label, w - 18, { size, fill: SOFT });
const nextCard = (c, on, when, t, y, L, names) => art(c, card(40, y, 1120, 122, YEL)) + on(when((z) => z.r.best && !z.r.tie), mid(c, 600, y + 46, t.best, 1060, { size: 34, fill: SOFT })) + on(when((z) => z.r.tie), mid(c, 600, y + 46, t.tie, 1060, { size: 34, fill: SOFT })) + on(when((z) => !z.r.best), mid(c, 600, y + 76, t.none, 1060, { size: 40, fill: LEAF })) + L.map((k) => on(when((z) => z.r.best === k), mid(c, 600, y + 98, names[k], 1060, { size: 43, weight: 800 }), ` data-best="${k}"`)).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tm0'; const H = 670; const X = 700; const F = 604;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + screens(P) + box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}g)`);
  // the street has its own side of the sheet; nothing is printed behind the title
  let p = `<defs><clipPath id="${P}k">${box(X, 34, 466, 602, '#000')}</clipPath></defs><g clip-path="url(#${P}k)">` + box(X, 34, 466, 602, Y1) + tone(P, 'l', R4(X, 34, 466, 330)) + sunDisc(P, 772, 104, 44);
  p += house(P, 690, 262, 150, F, C1, { cols: 2, rows: 1, y0: 46, bal: true }) + house(P, 1096, 206, 120, F, B1, { cols: 1, rows: 2, y0: 46, bal: true }) + house(P, 846, 128, 250, F, CARD, { cols: 3, rows: 1, y0: 34, wh: 62, ww: 34, bal: true });
  p += awning(P, 856, 262, 230, 40, CORAL) + door(P, 978, F - 78, 88, 206) + shape(R4(868, 340, 66, 100), B2) + tone(P, 'b', R4(868, 390, 66, 50)) + line(R4(868, 340, 66, 100), BLUE, 3.4);
  p += box(X, F, 466, 40, B2) + tone(P, 'b', R4(X, F, 466, 40)) + line(`M${X} ${F}H1166`, BLUE, 4) + box(944, F - 78, 156, 78, B1) + tone(P, 'l', R4(944, F - 78, 156, 78)) + line(R4(944, F - 78, 156, 78), BLUE, 3.4) + stairs(1030, F, 72, 3, 26, 28);
  p += slope(P, 960, F, 2, 78, 226) + `<g class="${P}-in">${at(838, F - 36, 1, climb(19))}</g>` + '</g>' + line(R4(X, 34, 466, 602), BLUE, 5);
  s += art(c, p) + say(c, 48, 98, t.eyebrow, 630, { size: 33, fill: SOFT, on: PAPER });
  const n = t.title.length; const lh = n > 2 ? 100 : 104; const y0 = n > 2 ? 194 : 238;
  t.title.forEach((l, i) => { s += say(c, 44, y0 + i * lh, l, 640, { size: t.titleSize, weight: 800, on: PAPER }); });
  s += say(c, 48, 484, t.subtitle[0], 630, { size: 44, on: PAPER }) + say(c, 48, 542, t.subtitle[1], 630, { size: 44, fill: RUST, on: PAPER }) + say(c, 48, 624, 'symloop.com', 300, { size: 32, fill: SOFT, on: PAPER });
  return s + `<style>.${P}-in{animation:${P}-ro 1.1s ease-out both}${KEYS(P)}${calm(P)}@media (prefers-reduced-motion: reduce){svg .${P}-in{animation:none !important}}</style></svg>`;
}

// ── 1. six steps, twenty-four visitors ────────────────────────────────────
const G1 = 650; const SX = 318; const SW = 88; const SHH = 36;
export function marches(t, rtl, s0 = MA_DEF) {
  const c = ctx(rtl); const P = 'tm1'; const css = [base(P)]; const Q = states(MA).map((q) => ({ q, r: marchesOf(q) })); const on = toggler(P, css, s0, MA); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yC = 728; const yV = yC + 3 * 104 + 66; const y1 = yV + 5 * 76 + 102; const y2 = y1 + 168; const H = y2 + 122 + 84; const top = G1 - 6 * SHH; const PX = SX + 6 * SW;
  let s = sheet(P, H, t); let p = sky(P, 420, 170) + sunDisc(P, 96, 238, 40);
  p += house(P, -20, 352, 176, G1, C1, { cols: 2, y0: 40, bal: true }) + house(P, 160, 286, 196, G1, CARD, { cols: 2, rows: 2, y0: 38, gap: 104, bal: true }) + house(P, 360, 330, 180, G1, Y1, { cols: 2, y0: 34, bal: true }) + house(P, 544, 262, 214, G1, B1, { cols: 3, y0: 34, ww: 32, bal: true });
  p += awning(P, 2, 508, 136, 32, YEL) + awning(P, 172, 540, 130, 30, CORAL);
  // the shop at the top of the steps
  p += house(P, 806, 206, 380, top, CARD, { cols: 0 }) + awning(P, 822, 232, 348, 44, CORAL) + shape(R4(1050, 300, 108, 92), B2) + tone(P, 'b', R4(1050, 346, 108, 46)) + line(R4(1050, 300, 108, 92) + 'M1104 300v92', BLUE, 3.4) + door(P, 924, top, 82, 140);
  p += box(-10, G1, 1220, 58, B1) + tone(P, 'l', R4(0, G1, 1200, 58)) + box(PX, top, 1200 - PX, G1 - top, B1) + tone(P, 'l', R4(PX, top, 1200 - PX, G1 - top)) + line(`M0 ${G1}H${PX}V${top}H1200`, BLUE, 4);
  MA.forEach((k, i) => { if (i) p += box(SX + i * SW, G1 - i * SHH, SW, i * SHH, B1) + tone(P, 'l', R4(SX + i * SW, G1 - i * SHH, SW, i * SHH)); });
  s += art(c, p);
  // each column of the staircase ends with a step, or with a piece of ramp of the same height
  MA.forEach((k, i) => { const x = SX + i * SW; const y = G1 - i * SHH; const tri = `M${x} ${y}L${x + SW} ${y - SHH}V${y}Z`;
    s += on(when((z) => !z.q[k]), art(c, box(x, y - SHH, SW, SHH, BLUE) + box(x, y - SHH, SW, 5, B2)), ` data-marche="${k}"`) + on(when((z) => z.q[k]), art(c, `<g class="${P}-st">${shape(tri, YEL)}${tone(P, 'c', tri)}${line(tri, BLUE, 4)}</g>`), ` data-rampe="${k}"`); });
  s += art(c, folk('chariot', 58, G1, 0.94) + folk('fauteuil', 1132, top, 0.94));
  // the pushchair goes up to the first step that remains
  const lead = (z) => { const i = MA.findIndex((k) => !z.q[k]); return i < 0 ? 6 : i; };
  span(0, 6).forEach((j) => { const pos = j === 0 ? at(212, G1, 0.94, FOLK.poussette()) : j === 6 ? at(PX + 4, top, 0.94, FOLK.poussette()) : at(SX + (j - 1) * SW + 2, G1 - (j - 1) * SHH - 1, 0.94, climb(22)); s += on(when((z) => lead(z) === j), art(c, `<g class="${P}-ro">${pos}</g>`), ` data-lead="${j}"`); });
  s += art(c, MA.map((k, i) => box(SX + i * SW + 22, G1 + 8, 44, 44, CARD, 22, ` stroke="${BLUE}" stroke-width="3"`)).join('')) + MA.map((k, i) => num(c, SX + i * SW + 44, G1 + 42, i + 1, { size: 34, anchor: 'middle' })).join('') + title(c, t);
  MA.forEach((k, i) => { const x = 40 + (i % 2) * 566; const y = yC + Math.floor(i / 2) * 104; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]);
    s += art(c, card(x, y, 546, 88, i % 2 ? C1 : B1)) + num(c, x + 40, y + 58, i + 1, { size: 44, anchor: 'middle' }) + say(c, x + 78, y + 38, MS[l][k], 370, { size: 34 });
    s += on(yes, art(c, rampIcon(x + 490, y + 64, 1.05)) + say(c, x + 78, y + 76, t.on, 360, { size: 32, fill: LEAF }), ` data-on="${k}"`) + on(no, art(c, stepIcon(x + 490, y + 64, 1.05)) + say(c, x + 78, y + 76, t.off, 360, { size: 32, fill: RUST }), ` data-off="${k}"`); });
  s += mid(c, 600, yV - 20, t.who, 1000, { size: 38, on: PAPER }) + art(c, card(40, yV, 1120, 5 * 76 + 14, Y1) + line(`M600 ${yV + 14}V${yV + 5 * 76}` + span(1, 4).map((i) => `M62 ${yV + 7 + i * 76}H578M622 ${yV + 7 + i * 76}H1138`).join(''), B2, 3));
  GROUPES.forEach((g, i) => { const x = 40 + (i > 4 ? 560 : 0); const y = yV + 7 + (i % 5) * 76; s += say(c, x + 22, y + 50, t.groupes[g.k], 372, { size: 34 });
    g.V.forEach((v, j) => { const fx = x + 540 - (g.V.length - j) * 42 + 12; const go = when((z) => !v.autre && v.need.every((k) => z.q[k])); const no = when((z) => v.autre || !v.need.every((k) => z.q[k])); s += on(go, art(c, mini(fx, y + 68)), ` data-ok="${g.k}"`) + on(no, art(c, miniOut(fx, y + 61)), ` data-stop="${g.k}"`); }); });
  const LX = { fr: [330, 700], en: [340, 720], ar: [350, 720] }[l]; const yK = yV + 5 * 76 + 76; s += art(c, mini(LX[0], yK + 6) + miniOut(LX[1], yK + 2)) + say(c, LX[0] + 28, yK, t.key[0], 320, { size: 34, on: PAPER }) + say(c, LX[1] + 28, yK, t.key[1], 260, { size: 34, on: PAPER });
  [['ok', LEAF], ['stop', RUST]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, x, y1, 546, 148, t.box[i], i ? C1 : B1); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 273, y1 + 122, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += nextCard(c, on, when, t, y2, MA, MS[l]);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. one sign in three lights ───────────────────────────────────────────
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// a veil of light laid over a colour: a drawing effect, not a measure
export const VOILE = 0.62; const veil = (h, to = '#FFF6DC') => `#${hex(h).map((v, i) => Math.round(v + (hex(to)[i] - v) * VOILE).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
export function contraste(t, rtl, k0 = CO_DEF) {
  const c = ctx(rtl); const P = 'tm2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const G = 640; const yL = G + 62; const y1 = yL + 34; const y2 = y1 + 336; const H = y2 + 186 + 132;
  let s = sheet(P, H, t).replace('</defs>', `<filter id="${P}f" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>`); const X = [14, 407, 800]; const WW = 386;
  let p = sky(P, 300, 170) + sunDisc(P, 600, 222, 48);
  X.forEach((x, i) => { p += house(P, x, 206 + [22, 60, 0][i], WW, G, [B1, Y1, C1][i], { cols: 4, y0: 24, wh: 48, ww: 30 }) + awning(P, x + 16, 312, WW - 32, 28, [CORAL, YEL, CORAL][i]) + door(P, x + 214, G, 82, 124) + shape(R4(x + 34, G - 104, 104, 76), B2) + tone(P, 'b', R4(x + 34, G - 66, 104, 38)) + line(R4(x + 34, G - 104, 104, 76), BLUE, 3.4); });
  // shade on the first shop, rays on the second, a doubled line around the third; none of them touches the sign
  p += tone(P, 'b', `M14 206H400V340H14Z`) + line(span(0, 6).map((i) => { const a = Math.PI * (0.14 + i * 0.12); return `M${r1(600 + 64 * Math.cos(a))} ${r1(222 + 64 * Math.sin(a))}L${r1(600 + 88 * Math.cos(a))} ${r1(222 + 88 * Math.sin(a))}`; }).join(''), CORAL, 6) + line(R4(812, 214, 362, 424), B3, 2.4, ' stroke-dasharray="10 8"');
  p += box(-10, G, 1220, 16, BLUE); s += art(c, p);
  CO.forEach((k) => { const [fg, bg] = PAIRE[k]; const one = (x, f, b, extra) => `<g${extra}>${art(c, box(x + 24, 352, WW - 48, 156, b, 4) + box(x + 24, 352, WW - 48, 156, 'none', 4, ` stroke="${BLUE}" stroke-width="4"`))}${text(c, x + WW / 2, 428, t.sign[0], { size: 52, weight: 800, fill: f, anchor: 'middle' })}${text(c, x + WW / 2, 484, t.sign[1], { size: 36, weight: 700, fill: f, anchor: 'middle' })}</g>`;
    s += on(k, one(X[0], fg, bg, '') + one(X[1], veil(fg), veil(bg), '') + one(X[2], fg, bg, ` filter="url(#${P}f)"`), ` data-sign="${k}"`); });
  // the threshold of the three doors follows the verdict
  const deg = (k) => { const q = contrasteOf(k); return q.courant ? 0 : q.grand ? 1 : 3; };
  counts(CO, deg).forEach((n) => { s += on(CO.filter((k) => deg(k) === n), art(c, X.map((x) => (n ? stairs(x + 206, G, 98, n, 14, 20) : `<g class="${P}-st">${slope(P, x + 206, G, 98, 14, 74)}</g>`)).join('')), ` data-seuil="${n}"`); });
  s += art(c, folk('chariot', 470, G, 0.86)) + title(c, t) + t.vue.map((v, i) => mid(c, X[i] + WW / 2, yL, v, 380, { size: 37, on: PAPER })).join('');
  s += art(c, card(40, y1, 1120, 310, B1)) + mid(c, 600, y1 + 48, t.ratio, 1000, { size: 35, fill: SOFT });
  const gx = (v) => 90 + ((v - 1) / 10) * 1020; const yS = y1 + 214;
  s += art(c, box(gx(1), yS, gx(3) - gx(1), 30, C2) + box(gx(3), yS, gx(4.5) - gx(3), 30, Y1) + box(gx(4.5), yS, gx(11) - gx(4.5), 30, B2) + tone(P, 'c', R4(gx(1), yS, gx(3) - gx(1), 30)) + tone(P, 'b', R4(gx(4.5), yS, gx(11) - gx(4.5), 30)) + line(`M${gx(3)} ${yS - 8}V${yS + 40}M${gx(4.5)} ${yS - 8}V${yS + 40}`, BLUE, 5) + line(R4(gx(1), yS, gx(11) - gx(1), 30), BLUE, 3.4));
  s += num(c, gx(3), yS + 74, dec(l, 3).replace(/[.,]0$/, ''), { size: 36, anchor: 'end' }) + num(c, gx(4.5), yS + 74, dec(l, 4.5), { size: 36, anchor: 'middle' }) + say(c, gx(4.5) + 44, yS + 74, t.repere[1], 300, { size: 34 }) + say(c, gx(3) - 34, yS + 74, t.repere[0], 230, { size: 34, anchor: 'end' });
  CO.forEach((k) => { const q = contrasteOf(k); const x = gx(q.exact); s += on(k, art(c, shape(`M${r1(x)} ${yS + 4}l-20-34h40Z`, CORAL) + line(`M${r1(x)} ${yS + 4}l-20-34h40Z`, BLUE, 4)) + num(c, Math.max(x, 220), yS - 48, `${dec(l, q.ratio)}:1`, { size: 84, anchor: 'middle' }), ` data-ratio="${q.ratio}"`); });
  ['courant', 'grand'].forEach((f, i) => { const x = 40 + i * 566; s += art(c, card(x, y2, 546, 186, i ? C1 : Y1)) + mid(c, x + 273, y2 + 48, t.box[i], 500, { size: 37 }) + mid(c, x + 273, y2 + 94, t.seuil[i], 500, { size: 34, fill: SOFT });
    [true, false].forEach((v) => { s += on(CO.filter((k) => contrasteOf(k)[f] === v), art(c, v ? rampIcon(x + 84, y2 + 160, 1.2) : stepIcon(x + 84, y2 + 160, 1.2)) + mid(c, x + 310, y2 + 160, v ? t.yes : t.no, 360, { size: 50, weight: 800, fill: v ? LEAF : RUST }), ` data-${f}="${v}"`); }); });
  return s + foot(c, H, t.foot[0], 82) + foot(c, H, t.foot[1], 34) + close(css, P);
}

// ── 3. one shop window, ten spoken lines ──────────────────────────────────
const teapot = (P, x, y, k) => at(x, y, k, shape('M-66-20C-66-84 66-84 66-20C66 26 40 44 0 44S-66 26-66-20Z', B3) + tone(P, 'b', 'M-60 4C-40 30 40 30 62 0C60 34 36 44 0 44S-56 30-60 4Z') + shape('M62-34Q92-40 106-66L118-60Q112-14 62 4Z', B3) + line('M-60-46C-116-60-116 26-58 14', PLUM, 11) + shape('M-40-66Q0-92 40-66Z', CORAL) + dot(0, -88, 9, CORAL) + line('M-66-20C-66-84 66-84 66-20C66 26 40 44 0 44S-66 26-66-20ZM62-34Q92-40 106-66L118-60Q112-14 62 4M-40-66Q0-92 40-66Z', BLUE, 4));
export function voix(t, rtl, k0 = NO_DEF) {
  const c = ctx(rtl); const P = 'tm3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yA = 176; const y0 = 330; const RH = 82; const yE = y0 + 10 * RH; const G = yE + 168; const y1 = G + 104; const y2 = y1 + 168; const H = y2 + 148 + 84; const LX = 40; const LW = 440; const RX = 512; const RW = 648;
  let s = sheet(P, H, t); let p = box(0, yA, 1200, G - yA, Y1) + tone(P, 'y', R4(0, yA, 1200, 300)) + awning(P, 0, yA, 1200, 62, CORAL, 24) + box(0, yE + 40, 1200, G - yE - 40, B1) + tone(P, 'l', R4(0, yE + 40, 1200, G - yE - 40)) + line(`M0 ${yE + 40}H1200`, BLUE, 4);
  p += card(LX, y0, LW, 10 * RH, B2) + card(RX, y0, RW, 10 * RH, C2) + line(span(1, 9).map((i) => `M${RX + 18} ${y0 + i * RH}H${RX + RW - 18}`).join(''), B2, 3) + box(0, G, 1200, 14, BLUE);
  p += folk('canne', 180, G, 0.98) + folk('valise', 520, G, 0.98) + `<g${moves(P, 'walk', 6)}>${folk('poussette', 760, G, 0.98)}</g>` + folk('velo', 1060, G, 1);
  // what is seen: always the same ten things
  const xi = LX + 74; const btn = (x, y, w, h, col = B1) => box(x + 4, y + 4, w, h, col, 10) + box(x, y, w, h, 'none', 10, ` stroke="${BLUE}" stroke-width="4"`); const yy = [y0 + 20, y0 + 104, y0 + 372, y0 + 432, y0 + 508, y0 + 508, y0 + 508, y0 + 612, y0 + 686, y0 + 686];
  p += btn(xi, yy[0], 74, 60) + line(`M${xi + 52} ${yy[0] + 30}H${xi + 22}M${xi + 36} ${yy[0] + 15}L${xi + 21} ${yy[0] + 30}L${xi + 36} ${yy[0] + 45}`, BLUE, 6) + box(xi, yy[1], 340, 216, C1, 6) + tone(P, 'c', R4(xi + 4, yy[1] + 150, 332, 62)) + teapot(P, xi + 164, yy[1] + 140, 1.12) + box(xi, yy[1], 340, 216, 'none', 6, ` stroke="${BLUE}" stroke-width="4"`);
  p += btn(xi, yy[4], 64, 64) + line(`M${xi + 20} ${yy[4] + 32}h24`, BLUE, 6) + btn(xi + 276, yy[4], 64, 64) + line(`M${xi + 296} ${yy[4] + 32}h24M${xi + 308} ${yy[4] + 20}v24`, BLUE, 6) + line(span(0, 7).map((i) => `M${xi + 26 + i * 37} ${yy[7] + 22}q9-18 18 0t18 0`).join(''), PLUM, 5) + btn(xi, yy[8], 74, 84) + shape(`M${xi + 37} ${yy[8] + 62}C${xi + 2} ${yy[8] + 36} ${xi + 18} ${yy[8] + 14} ${xi + 37} ${yy[8] + 32}C${xi + 56} ${yy[8] + 14} ${xi + 72} ${yy[8] + 36} ${xi + 37} ${yy[8] + 62}Z`, CORAL, ` stroke="${BLUE}" stroke-width="4"`) + box(xi + 92, yy[9], 248, 84, BLUE, 10);
  // small numbered labels in the margin of the window, and on the buttons that share a line
  const N1 = [[LX + 36, yy[0] + 30], [LX + 36, yy[1] + 108], [LX + 36, yy[2] - 6], [LX + 36, yy[3] + 6], [LX + 36, yy[4] + 32], [xi + 168, yy[4] - 2], [xi + 308, yy[4] - 20], [LX + 36, yy[7] + 20], [LX + 36, yy[8] + 42], [xi + 216, yy[9] + 108]];
  s += art(c, p) + title(c, t) + mid(c, LX + LW / 2, y0 - 24, t.voit, LW, { size: 37, on: Y1 }) + mid(c, RX + RW / 2, y0 - 24, t.entend, RW, { size: 37, on: Y1 });
  s += say(c, xi, yy[2] + 8, t.nom, 340, { size: 40, weight: 800 }) + say(c, xi, yy[3] + 20, t.prix, 340, { size: 38 }) + mid(c, xi + 160, yy[5] + 48, t.qte, 186, { size: 32 }) + mid(c, xi + 216, yy[9] + 54, t.go, 236, { size: 38, weight: 800, fill: CARD, on: BLUE });
  s += N1.map(([x, y], i) => num(c, x, y + 11, i + 1, { size: 32, anchor: 'middle', fill: RUST })).join('');
  // what is heard
  span(0, 9).forEach((i) => { const y = y0 + i * RH; s += num(c, RX + 36, y + 53, i + 1, { size: 34, anchor: 'middle', fill: RUST });
    NO.forEach((k) => { const m = voixOf(k).rows[i]; const mark = m === '+' ? tick(c.X(RX + RW - 36), y + 42, 1) : m === '-' ? art(c, cross(RX + RW - 36, y + 41, 0.95)) : art(c, line(`M${RX + RW - 50} ${y + 41}h28`, SOFT, 6)); s += on(k, say(c, RX + 68, y + 53, DIT[l][k][i], 516, { size: 33, fill: m === '+' ? BLUE : m === '-' ? RUST : SOFT }) + mark, ` data-dit="${k}:${i + 1}:${m}"`); }); });
  const KX = { fr: [240, 650], en: [250, 640], ar: [260, 610] }[l]; s += tick(c.X(KX[0]), G + 60, 0.95) + art(c, cross(KX[1], G + 60, 0.9)) + say(c, KX[0] + 32, G + 72, t.key[0], 330, { size: 34, on: PAPER }) + say(c, KX[1] + 32, G + 72, t.key[1], 340, { size: 34, on: PAPER });
  [['lus', BLUE], ['vides', RUST], ['gestes', BLUE]].forEach(([k, col], i) => { const x = 40 + i * 379; s += tile(c, x, y1, 356, 148, t.box[i], [B1, C1, B1][i]); counts(NO, (q) => voixOf(q)[k]).forEach((n) => { s += on(NO.filter((q) => voixOf(q)[k] === n), num(c, x + 178, y1 + 122, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  ['prix', 'seul'].forEach((f, i) => { const x = 40 + i * 566; s += tile(c, x, y2, 546, 148, t.box[3 + i], Y1); [true, false].forEach((v) => { s += on(NO.filter((q) => voixOf(q)[f] === v), mid(c, x + 273, y2 + 118, v ? t.yes : t.no, 300, { size: 64, weight: 800, fill: v ? LEAF : RUST }), ` data-${f}="${v}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a fixed screen and a flexible one ──────────────────────────────────
export function texte(t, rtl, v0 = TX.def) {
  const c = ctx(rtl); const P = 'tm4'; const css = [base(P)]; const KS = span(TX.min, TX.max, TX.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const W = PAGE.larg + 40; const XA = 40; const XB = 1160 - W; const y0 = 252; const E = PAGE.ecran; const yT = y0 + E + 118; const MAXH = texteOf(TX.max).page; const H = Math.round(y0 + MAXH + 96);
  let s = sheet(P, H, t); const ys = yT + 2 * 164 + 8; const sh = H - 96 - ys; const G = ys + sh - 26;
  let p = card(XA, y0, W, E, B1, 14) + tone(P, 'l', R4(XB, y0, W, MAXH)) + line(R4(XB, y0, W, MAXH), B3, 3, ' stroke-dasharray="4 12"');
  // the height of one and of two screens, beside the page that gets longer
  p += [1, 2].map((n) => line(`M${XB} ${y0 + n * E}H${XB + W}`, BLUE, 4)).join('') + folk('chariot', XB + 90, y0 + 2 * E, 0.98) + folk('poussette', XB + 300, y0 + 2 * E, 0.98) + folk('fauteuil', XB + 90, y0 + MAXH - 4, 0.98) + folk('valise', XB + 270, y0 + MAXH - 4, 0.98) + folk('velo', XB + 420, y0 + MAXH - 4, 0.98) + line(`M${XB} ${y0 + MAXH - 2}H${XB + W}`, BLUE, 4) + box(XB + 140, y0 + 2 * E - 196, 228, 56, CARD, 28, ` stroke="${BLUE}" stroke-width="3"`);
  // the door under the fixed screen
  p += box(XA, ys, W, sh, Y1, 14) + tone(P, 'l', R4(XA + 6, ys + 6, W - 12, sh * 0.4)) + house(P, XA + 270, ys + 40, 222, G - 78, CARD, { cols: 0 }) + awning(P, XA + 280, ys + 58, 202, 38, CORAL) + door(P, XA + 400, G - 78, 84, 190) + shape(R4(XA + 292, ys + 124, 66, 90), B2) + tone(P, 'b', R4(XA + 292, ys + 168, 66, 46)) + line(R4(XA + 292, ys + 124, 66, 90), BLUE, 3.4) + box(XA + 270, G - 78, 238, 78, B1) + tone(P, 'l', R4(XA + 270, G - 78, 238, 78)) + line(`M${XA + 6} ${G}H${XA + 270}V${G - 78}H${XA + W - 6}`, BLUE, 4) + box(XA + 4, G, W - 8, 22, B2);
  s += art(c, p) + title(c, t) + mid(c, XA + W / 2, y0 - 26, t.fixe, W, { size: 42, weight: 800, on: PAPER }) + mid(c, XB + W / 2, y0 - 26, t.souple, W, { size: 42, weight: 800, on: PAPER }) + mid(c, XB + 254, y0 + 2 * E - 157, t.ecran, 216, { size: 34 });
  const stepsOf = (e) => ({ entier: 0, partie: 1, cache: 3 }[e]);
  ['entier', 'partie', 'cache'].forEach((e) => { const n = stepsOf(e); const x = XA + 270; const L = KS.filter((v) => texteOf(v).etat === e); const drawn = n ? span(0, 2).map((i) => (i < n ? box(x - 50 * (3 - i), G - 26 * (i + 1), 50 * (3 - i), 26, BLUE) + box(x - 50 * (3 - i), G - 26 * (i + 1), 50 * (3 - i), 5, B2) : '')).join('') : ''; const wedge = n === 1 ? `M${x - 150} ${G - 26}L${x} ${G - 78}V${G - 26}Z` : `M${x - 190} ${G}L${x} ${G - 78}V${G}Z`; s += on(L, art(c, drawn + (n < 3 ? `<g class="${P}-st">${shape(wedge, YEL)}${tone(P, 'c', wedge)}${line(wedge, BLUE, 4)}</g>` : '') + `<g class="${P}-ro">${n ? at(XA + 24, G, 0.86, FOLK.poussette()) : at(x - 120, G - 28, 0.86, climb(22))}</g>`), ` data-porte="${e}"`); });
  s += `<defs><clipPath id="${P}k"><rect x="${c.RX(XA + 3, W - 6)}" y="${y0 + 3}" width="${W - 6}" height="${E - 6}" rx="12"/></clipPath></defs>`;
  const col = (n) => PAGE.base * (n / 100); const xi = (x) => x + 20;
  KS.forEach((v) => { const q = texteOf(v); const f = col(v); const put = (x, rows, clip) => { let y = y0 + PAGE.marge; let g = ''; let d = ''; BLOCS.forEach((b, i) => { const W1 = wordsOf(l, i); rows[i].forEach((row, j) => { y += q.lh; const all = q.fixe[i][j]; const str = row.map((w) => W1[w]).join(' '); if (str) { g += text(c, xi(x), r1(y - q.lh * 0.24), str, { size: r1(f), weight: i === 0 ? 800 : 700, fill: BLUE }); ink(BLUE, CARD, str); over(str, PAGE.larg + 4, f * (c.rtl ? 0.47 : 0.53)); } if (clip && row.length < all.length) d += line(`M${x + W - 16} ${r1(y - q.lh * 0.9)}l-12 ${r1(q.lh * 0.2)}l12 ${r1(q.lh * 0.2)}l-12 ${r1(q.lh * 0.2)}l12 ${r1(q.lh * 0.2)}`, RUST, 6); }); y += PAGE.entre; }); return [g, d, y]; };
    const btn = (x, y) => { ink(CARD, BLUE, t.go); over(t.go, PAGE.larg - 10, f * (c.rtl ? 0.47 : 0.53)); return art(c, box(xi(x), y, PAGE.larg, q.hb, BLUE, 10)) + text(c, x + W / 2, r1(y + q.hb / 2 + f * 0.34), t.go, { size: r1(f), weight: 800, fill: CARD, anchor: 'middle' }); };
    const [g, d, yb] = put(XA, q.garde, true); const [g2, , y2b] = put(XB, q.souple, false);
    s += on(v, `<g clip-path="url(#${P}k)">${g}${q.etat === 'cache' ? '' : btn(XA, yb)}</g>` + art(c, d), ` data-fixe="${q.coupes}:${q.etat}"`) + on(v, art(c, card(XB, y0, W, q.page, YEL, 14)) + g2 + btn(XB, y2b), ` data-souple="${q.lignes}"`); });
  s += art(c, box(XA, y0, W, E, 'none', 14, ` stroke="${BLUE}" stroke-width="9"`)) + mid(c, XA + W / 2, y0 + E + 42, t.bord, W, { size: 34, fill: SOFT, on: PAPER });
  KS.forEach((v) => { s += on(v, num(c, XA + W / 2 + 96, y0 + E + 94, `${v}${l === 'fr' ? '\u00a0' : ''}%`, { size: 44, on: PAPER }), ` data-n="${v}"`); });
  s += say(c, XA + W / 2 + 76, y0 + E + 92, t.taille, 270, { size: 36, anchor: 'end', on: PAPER });
  const TW = (W - 20) / 2; const tx = [XA, XA + TW + 20, XA, XA + TW + 20]; const ty = [yT, yT, yT + 164, yT + 164];
  t.box.forEach((b, i) => { s += tile(c, tx[i], ty[i], TW, 146, b, [C1, B1, B1, C1][i], 32); });
  const put = (i, f, show) => counts(KS, f).forEach((n) => { s += on(KS.filter((v) => f(v) === n), show(n), ` data-b${i}="${n}"`); }); const big = (i, col1) => (n) => num(c, tx[i] + TW / 2, ty[i] + 118, i === 2 ? dec(l, n) : n, { size: 68, anchor: 'middle', fill: col1 });
  put(0, (v) => texteOf(v).coupes, big(0, RUST)); put(1, (v) => texteOf(v).lignes, big(1, BLUE)); put(2, (v) => texteOf(v).ecrans, big(2, BLUE)); put(3, (v) => texteOf(v).etat, (e) => mid(c, tx[3] + TW / 2, ty[3] + 108, t.etat[e], TW - 10, { size: 36, weight: 800, fill: e === 'entier' ? LEAF : RUST }));
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. six small shops, thirty paving stones ──────────────────────────────
const SIGNS = {
  outil: () => shape(span(0, 15).map((i) => { const a = (Math.PI * i) / 8; const r = i % 2 ? 19 : 27; const b = a + 0.2; return `${i ? 'L' : 'M'}${r1(r * Math.cos(a - 0.12))} ${r1(r * Math.sin(a - 0.12))}L${r1(r * Math.cos(b))} ${r1(r * Math.sin(b))}`; }).join('') + 'Z', BLUE) + dot(0, 0, 8.5, CARD),
  clavier: () => box(-25, -23, 50, 46, CARD, 7, ` stroke="${BLUE}" stroke-width="5"`) + line('M14 8H-10M-2 0L-11 8L-2 16M14 8V-8', BLUE, 5),
  lecteur: () => shape('M-26-9H-15L-3-20V20L-15 9H-26Z', BLUE) + line('M6-10q8 10 0 20M15-18q15 18 0 36', BLUE, 5),
  grand: () => line('M-24 22L-5-22L14 22M-17 7H7', BLUE, 7) + line('M16 22L23 6L30 22', BLUE, 4),
  soleil: () => dot(0, 0, 12, BLUE) + line(span(0, 7).map((i) => { const a = (Math.PI * i) / 4; return `M${r1(18 * Math.cos(a))} ${r1(18 * Math.sin(a))}L${r1(27 * Math.cos(a))} ${r1(27 * Math.sin(a))}`; }).join(''), BLUE, 5),
  personne: () => [-12, 13].map((x) => dot(x, -14, 8, BLUE) + shape(`M${x - 11} 24V6Q${x - 11}-4 ${x}-4Q${x + 11}-4 ${x + 11} 6V24Z`, BLUE)).join(''),
};
export function essais(t, rtl, s0 = ES_DEF) {
  const c = ctx(rtl); const P = 'tm5'; const css = [base(P)]; const Q = states(ES).map((q) => ({ q, r: essaisOf(q) })); const on = toggler(P, css, s0, ES); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const G = 604; const yC = G + 60; const yG = yC + 3 * 104 + 66; const y1 = yG + 3 * 112 + 84; const y2 = y1 + 168; const H = y2 + 122 + 84; const X = span(0, 5).map((i) => 8 + i * 198); const HW = 190; const HT = [268, 226, 292, 244, 278, 220];
  let s = sheet(P, H, t); let p = sky(P, 330, 170); X.forEach((x, i) => { p += house(P, x, HT[i], HW, G, [C1, CARD, Y1, B1, CARD, C1][i], { cols: 2, y0: 22, wh: 44, ww: 28 }) + awning(P, x + 10, 462 - 16, HW - 20, 26, [CORAL, YEL, CORAL, CORAL, YEL, YEL][i], 6); });
  s += art(c, p);
  // under each roof, a hanging sign; the door opens when the test is done
  ES.forEach((k, i) => { const x = X[i]; s += art(c, line(`M${x + 95} 352V368`, BLUE, 4) + dot(x + 97.4, 402.2, 37, YEL) + dot(x + 95, 404, 37, CARD) + dot(x + 95, 404, 37, 'none', ` stroke="${BLUE}" stroke-width="4"`)) + at(c.X(x + 95), 404, 0.88, SIGNS[k]()) + on(when((z) => z.q[k]), art(c, door(P, x + 62, G, 74, 122)), ` data-porte="${k}"`) + on(when((z) => !z.q[k]), art(c, shutter(P, x + 62, G, 74, 122)), ` data-rideau="${k}"`); });
  s += art(c, box(-10, G, 1220, 14, BLUE) + folk('valise', 178, G, 0.7) + folk('fauteuil', 582, G, 0.7) + folk('canne', 970, G, 0.7)) + title(c, t);
  ES.forEach((k, i) => { const x = 40 + (i % 2) * 566; const y = yC + Math.floor(i / 2) * 104; s += art(c, card(x, y, 546, 88, i % 2 ? C1 : B1)) + at(c.X(x + 46), y + 44, 0.94, SIGNS[k]()) + say(c, x + 96, y + 38, EI[l][k], 430, { size: 35 });
    s += on(when((z) => z.q[k]), tick(c.X(x + 506), y + 46, 1) + say(c, x + 96, y + 76, t.on, 300, { size: 32, fill: LEAF }), ` data-on="${k}"`) + on(when((z) => !z.q[k]), art(c, line(`M${x + 492} ${y + 46}h28`, RUST, 7)) + say(c, x + 96, y + 76, t.off, 300, { size: 32, fill: RUST }), ` data-off="${k}"`); });
  s += mid(c, 600, yG - 20, t.asks, 1000, { size: 38, on: PAPER });
  OBST.forEach((o, i) => { const x = 40 + (i % 10) * 112.6; const y = yG + Math.floor(i / 10) * 112; s += art(c, card(x, y, 100, 96, o.by.length ? B1 : YEL, 6)) + num(c, x + 50, y + 38, o.id, { size: 32, anchor: 'middle', fill: SOFT }); if (!o.by.length) { s += `<g data-jamais="${o.id}">${mid(c, x + 50, y + 84, rtl ? '؟' : '?', 60, { size: 46, weight: 800, fill: RUST })}</g>`; return; }
    const see = (z) => o.by.some((k) => z.q[k]); s += on(when(see), art(c, at(x + 30, y + 84, 0.66, `<g class="${P}-st">${rampIcon(0, 0)}</g>`)) + tick(c.X(x + 74), y + 68, 0.72), ` data-vu="${o.id}"`) + on(when((z) => !see(z)), art(c, stepIcon(x + 50, y + 84, 0.86)), ` data-non="${o.id}"`); });
  const yK = yG + 3 * 112 + 38; const KX = { fr: [170, 460, 810], en: [200, 480, 800], ar: [150, 420, 740] }[l]; s += art(c, rampIcon(KX[0], yK, 0.7) + stepIcon(KX[1], yK, 0.7)) + mid(c, KX[2], yK + 4, rtl ? '؟' : '?', 40, { size: 44, weight: 800, fill: RUST, on: PAPER }) + t.key.map((k, i) => say(c, KX[i] + 36, yK, k, 270, { size: 34, on: PAPER })).join('');
  [['ok', LEAF], ['reste', RUST]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, x, y1, 546, 148, t.box[i], i ? C1 : B1); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 273, y1 + 122, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += nextCard(c, on, when, t, y2, ES, EI[l]);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const marchesControls = toggles('marches', MA, MA_DEF);
export const contrasteControls = choice('contraste', CO, CO_DEF);
export const voixControls = choice('voix', NO, NO_DEF);
export const texteControls = range('texte', TX);
export const essaisControls = toggles('essais', ES, ES_DEF);
