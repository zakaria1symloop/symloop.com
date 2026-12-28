// Bespoke animated figures for the 2027 post "Application parking" (the panel says full, and seven spaces are empty).
// One world: a game of pebbles on a slab of pale warm limestone, seen from above in low sunlight. Rows of round hollows cut in the
// stone, thin carved grooves, a gate cut in the edge, smooth matt river pebbles in slate blue, terracotta, olive green and chalk white.
// One hollow is a space, one pebble is a vehicle. No car, no road sign, no face, no hand.
//  coverArt():  the cover; a corner of the slab, away from the title.
//  compteur():  reader-driven toggles (data-t-...: events): the slab, the counter, the gap, the panel.
//  lecture():   reader-driven choice (data-choice, method): ten arrivals, the pebble drops in its hollow or waits outside.
//  abonnes():   reader-driven range (data-v, subscriptions): the slab at the busiest hour, and thirteen grooves, one per hour.
//  sortie():    reader-driven range (data-v, seconds): the winding groove of the exit, and the queue minute by minute.
//  incident():  reader-driven choice (data-choice, event): one gate, and four tablets under it.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no groove runs under a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, clock, watch, signed, SPACES, REAL, CO, CO_DEF, ERR, CON, compteur as compteurOf, ME, ME_DEF, AR, ARN, MEN, WHY, WEAK, lecture as lectureOf,
  AB, abonnes as abonnesOf, SO, sortie as sortieOf, EV, EV_DEF, SIGN, HEADS, DO,
} from './cailloux-strings.mjs';

export const STRINGS = DRAWN;

const EARTH = '#6B5237'; const PALE = '#F6EDD9'; const SHADE = '#CDB78E'; const CUT = '#A48A60'; const LIT = '#FFF9EA'; const INK = '#33261A'; const INK2 = '#614A31';
const CLAY = '#8C3618'; const BLUE = '#2C4964'; const GREEN = '#475120'; const BARK = '#3A2E24'; const CHALK = '#FBF5E7';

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
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the pebbles it holds drop once in their hollow
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-drop .5s ease-in both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// drop: a pebble that falls in its hollow; roll: a pebble at the gate; turn: the shadow of the peg
const KEYS = (P) => `@keyframes ${P}-drop{0%{transform:translate(-14px,-26px) scale(1.16)}70%{transform:none}85%{transform:translate(0,-4px)}100%{transform:none}}@keyframes ${P}-roll{0%,100%{transform:none}50%{transform:translateX(15px) rotate(24deg)}}@keyframes ${P}-turn{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}}`;
const mv = (P, name, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ease-in-out ${r1(-delay)}s infinite"`;

// ── parts of the game ─────────────────────────────────────────────────────
// colours of a pebble: light side, dark side
const PEB = { b: ['#7E9AB3', '#3C5872'], t: ['#D58860', '#8E4425'], o: ['#9BA864', '#566129'], c: ['#FCF8EE', '#C6B999'] };
const defs = (P) => `<linearGradient id="${P}h" x1=".1" y1=".05" x2=".85" y2=".95"><stop offset="0" stop-color="#7C613A"/><stop offset=".45" stop-color="#B79D70"/><stop offset="1" stop-color="#DCC99F"/></linearGradient><linearGradient id="${P}r" x1=".1" y1=".05" x2=".85" y2=".95"><stop offset="0" stop-color="#8F754B"/><stop offset=".55" stop-color="#D6C296"/><stop offset="1" stop-color="${LIT}"/></linearGradient><linearGradient id="${P}s" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#F1E9D8"/><stop offset="1" stop-color="#DACDB2"/></linearGradient>${Object.entries(PEB).map(([k, [a, b]]) => `<radialGradient id="${P}g${k}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}<circle id="${P}H" r="26" fill="url(#${P}h)" stroke="url(#${P}r)" stroke-width="5"/>${Object.keys(PEB).map((k) => `<g id="${P}${k}"><ellipse cx="4" cy="6" rx="23" ry="21" fill="#4A3418" opacity=".45"/><path d="M-23 2C-24-13-12-21 3-21 16-21 24-11 23 3 22 15 11 21-3 21-16 21-22 14-23 2Z" fill="url(#${P}g${k})"/></g>`).join('')}`;
const hole = (P, x, y, k = 1) => `<use href="#${P}H" transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"/>`;
const peb = (P, x, y, col, k = 1, i = 0) => `<use href="#${P}${col}" transform="translate(${r1(x)} ${r1(y)}) rotate(${((i * 37) % 5) * 9 - 18})${k === 1 ? '' : ` scale(${k})`}"/>`;
const fall = (P, x, y, col, k = 1, i = 0) => `<g transform="translate(${r1(x)} ${r1(y)})"><g class="${P}-st">${peb(P, 0, 0, col, k, i)}</g></g>`;
const roll = (P, x, y, col, k = 1, sec = 3.4) => `<g transform="translate(${r1(x)} ${r1(y)})"><g${mv(P, 'roll', sec, x / 200)}>${peb(P, 0, 0, col, k, 2)}</g></g>`;
// a carved groove: a lit lower lip, the cut, a paler bottom
const groove = (d, w = 12) => line(d, LIT, w + 3, ' transform="translate(2 3)"') + line(d, '#8F754B', w) + line(d, '#BFA679', w * 0.55, ' transform="translate(1 1)"');
// the peg whose shadow turns with the sun
const peg = (P, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${dot(0, 0, 58, '#E1D0AC')}${line(span(0, 7).map((i) => { const a = (i * Math.PI) / 4; return `M${r1(Math.cos(a) * 46)} ${r1(Math.sin(a) * 46)}L${r1(Math.cos(a) * 55)} ${r1(Math.sin(a) * 55)}`; }).join(''), CUT, 5)}<g${mv(P, 'turn', 16)}><path d="M-7 5L44 38 40 45 4 9Z" fill="#5A4325" opacity=".5"/></g>${dot(0, 0, 12, BARK)}${dot(-3, -3, 7, '#7A6148')}</g>`;
// a raised tablet of stone; dark: the panel at the gate
const slab = (x, y, w, h, o = {}) => box(x + 5, y + 7, w, h, '#8F754B', 12, ' opacity=".55"') + box(x, y, w, h, o.dark ? BARK : PALE, 12, ` stroke="${o.dark ? '#1F1710' : '#CBB588'}" stroke-width="3"`) + line(`M${x + 14} ${y + 5}H${x + w - 14}`, o.dark ? '#6A5644' : LIT, 4);
const tablet = (c, x, y, w, h, o) => art(c, slab(x, y, w, h, o));
// an area sunk in the slab
const sunk = (x, y, w, h) => box(x, y, w, h, '#DECCA6', 16, ` stroke="${CUT}" stroke-width="4"`) + line(`M${x + 16} ${y + h + 4}H${x + w - 12}`, LIT, 4);
const tick = (c, x, y, col, k = 1) => line(`M${r1(c.X(x) - 13 * k)} ${r1(y)}l${r1(10 * k)} ${r1(11 * k)} ${r1(17 * k)}-${r1(24 * k)}`, col, 7 * k);
// the whole picture is the slab: a worn, rounded edge with a visible thickness over dark earth, a few specks in the stone
const wob = (i) => [2, 6, 1, 8, 3, 5, 0, 7, 2, 4][((i * 7) % 10 + 10) % 10];
const ground = (P, H) => { const A = 12; const B = 1184; const C = H - 18; const ny = Math.round(H / 95); const nx = 12; const px = (B - A) / nx; const py = (C - A) / ny;
  const pts = [...span(2, nx - 1).map((i) => [A + px * i, A + wob(i)]), ...span(1, ny - 1).map((i) => [B - wob(i + 3), A + py * i]), ...span(1, nx - 1).map((i) => [B - px * i, C - wob(i + 5)]), ...span(1, ny - 1).map((i) => [A + wob(i + 8), C - py * i]), [A + px, A + wob(1)]];
  // rounded corners: the four corners are left out, and every point is a control point of a smooth line
  const m = pts.map(([x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return [(x + u) / 2, (y + v) / 2]; }); const n = pts.length; const corner = [nx - 3, nx + ny - 4, 2 * nx + ny - 5, n - 2]; const at = [[B, A], [B, C], [A, C], [A, A]];
  const d = `M${m[n - 1].map(r1).join(' ')}${pts.map(([x, y], i) => { const k = corner.indexOf(i); const [u, v] = pts[(i + 1) % n]; return corner.includes(i - 1) ? '' : k < 0 ? `Q${r1(x)} ${r1(y)} ${m[i].map(r1).join(' ')}` : `Q${r1(x)} ${r1(y)} ${r1(x + (at[k][0] - x) * 0.55)} ${r1(y + (at[k][1] - y) * 0.55)}Q${at[k].join(' ')} ${r1(u + (at[k][0] - u) * 0.55)} ${r1(v + (at[k][1] - v) * 0.55)}Q${r1(u)} ${r1(v)} ${m[(i + 1) % n].map(r1).join(' ')}`; }).join('')}Z`;
  return box(0, 0, 1200, H, EARTH) + `<path d="${d}" fill="#4E3B26" transform="translate(9 11)"/><path d="${d}" fill="#A9976F" transform="translate(4 6)"/><path d="${d}" fill="url(#${P}s)" stroke="${LIT}" stroke-width="3"/>` + `<path d="${span(0, Math.round(H / 26)).map((i) => `M${60 + ((i * 397) % 1080)} ${r1(30 + ((i * 263) % (H - 60)))}h${2 + (i % 4) * 2}`).join('')}" stroke="${CUT}" stroke-width="4" stroke-linecap="round" opacity=".1"/>`; };
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + ground(P, H);
const title = (c, t) => mid(c, 600, 100, t.title, 1120, { size: c.rtl ? 54 : 53, weight: 800 }) + mid(c, 600, 156, t.header, 1120, { size: 36, weight: 600, fill: CLAY });
const foot = (c, H, note) => mid(c, 600, H - 46, note, 1120, { size: 36, weight: 600, fill: INK2 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const tile = (c, x, y, w, h, label) => tablet(c, x, y, w, h) + mid(c, x + w / 2, y + 52, label, w - 20, { size: 35, fill: INK2 });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ca0'; const H = 670; const GX = (i) => 910 + i * 76; const GY = (j) => 92 + j * 78;
  const EMPTY = ['2:0', '1:2', '3:2', '0:4', '2:4', '3:5', '1:6']; const COLS = ['b', 't', 'o', 'c', 'b', 'o', 't'];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}</defs>` + ground(P, H);
  let a = groove('M838 656V92', 15) + span(0, 6).map((j) => groove(`M838 ${GY(j)}H862`, 9)).join('');
  span(0, 6).forEach((j) => span(0, 3).forEach((i) => { a += hole(P, GX(i), GY(j), 1.12) + (EMPTY.includes(`${i}:${j}`) ? '' : peb(P, GX(i), GY(j), COLS[(i * 3 + j * 2) % 7], 1.05, i + j)); }));
  a += roll(P, 838, 618, 't', 1.05);
  s += art(c, a) + say(c, 56, 100, t.eyebrow, 740, { size: 34, fill: CLAY });
  t.title.forEach((l, i) => { s += say(c, 50, 252 + i * 128, l, 750, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 498, t.subtitle[0], 740, { size: 42 }) + say(c, 56, 554, t.subtitle[1], 740, { size: 42, fill: CLAY }) + say(c, 56, 622, 'symloop.com', 300, { size: 31, fill: INK2 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the counter drifts ─────────────────────────────────────────────────
export function compteur(t, rtl, s0 = CO_DEF) {
  const c = ctx(rtl); const P = 'ca1'; const css = [base(P)]; const Q = states(CO).map((q) => ({ q, r: compteurOf(q) })); const on = toggler(P, css, s0, CO); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const Y0 = 204; const GX = (i) => 92 + i * 61; const GY = (j) => Y0 + 46 + j * 61 + (j > 4 ? 26 : 0); const y1 = Y0 + 676; const yT = y1 + 24; const yE = yT + 200; const RH = 80; const H = yE + 6 * RH + 116;
  const EMPTY = [53, 57, 68, 71, 76, 84, 92]; const COLS = ['b', 'c', 't', 'o', 'b', 't', 'c', 'o', 'b', 'c', 'o'];
  let s = head(c, t, H, P) + title(c, t);
  let a = sunk(48, Y0, 638, 662) + groove(`M74 ${Y0 + 334}H662`, 7);
  span(0, 99).forEach((i) => { const x = GX(i % 10); const y = GY(Math.floor(i / 10)); a += hole(P, x, y) + (EMPTY.includes(i) ? '' : peb(P, x, y, COLS[(i * 7) % 11], 0.98, i)); });
  s += art(c, a);
  // four tablets: the counter, the spaces, the gap, the panel
  const TX = 716; const TW = 436; const TH = 154; const TY = (i) => Y0 + i * 169;
  [t.shown, t.real, t.gap, t.panel].forEach((w, i) => { s += tablet(c, TX, TY(i), TW, TH, { dark: i === 3 }) + mid(c, TX + TW / 2, TY(i) + 48, w, TW - 24, { size: 36, fill: i === 3 ? '#E3D3B5' : INK2 }); });
  s += num(c, TX + TW / 2, TY(1) + 130, REAL, { size: 78, anchor: 'middle', fill: BLUE });
  // the tray of the gap: dashed rings for what was counted and is not there, red pebbles for what was missed
  s += art(c, sunk(48, yT, 1104, 176));
  [...new Set(Q.map((z) => z.r.gap))].forEach((g) => { const L = when((z) => z.r.gap === g); const q = compteurOf(L[0]); const n = Math.abs(g); const per = n > 15 ? 15 : Math.max(n, 1); const px = 70; const x0 = 600 - ((per - 1) * px) / 2; const yy = (i) => (n > 15 ? yT + 88 + Math.floor(i / 15) * 54 : yT + 114);
    s += on(L, num(c, TX + TW / 2, TY(0) + 130, q.shown, { size: 78, anchor: 'middle', fill: CLAY }) + num(c, TX + TW / 2, TY(2) + 130, signed(g), { size: 78, anchor: 'middle' }) + mid(c, TX + TW / 2, TY(3) + 118, q.full ? t.full : t.free(q.says), TW - 30, { size: q.full ? 62 : c.rtl ? 44 : 54, weight: 800, fill: q.full ? '#F2A67F' : CHALK })
      + (g ? mid(c, 600, yT + 46, g > 0 ? t.more : t.less, 1000, { size: 36, fill: INK2 }) + art(c, span(0, n - 1).map((i) => (g > 0 ? `<circle cx="${r1(x0 + (i % 15) * px)}" cy="${yy(i)}" r="19" fill="none" stroke="${CLAY}" stroke-width="5" stroke-dasharray="9 7"/>` : fall(P, x0 + i * px, yy(i), 't', 0.95, i))).join('')) : ''), ` data-gap="${g}" data-shown="${q.shown}" data-says="${q.full ? 'full' : q.says}"`); });
  s += on(when((z) => z.r.gap === 0 && z.r.left.length > 0), mid(c, 600, yT + 104, t.lucky, 1060, { size: 42, fill: CLAY }), ' data-zero="lucky"');
  s += on(when((z) => z.r.left.length === 0), mid(c, 600, yT + 104, t.right, 1060, { size: 42, fill: GREEN }), ' data-zero="right"');
  CO.forEach((k, i) => { const y = yE + 26 + i * RH; s += art(c, (i ? groove(`M60 ${y - 9}H1140`, 3) : '') + hole(P, 92, y + 32)) + say(c, 142, y + 45, CON[l][k], 690, { size: 38 });
    s += on(when((z) => z.q[k]), art(c, fall(P, 92, y + 32, 'o')) + num(c, 930, y + 46, signed(ERR[k]), { size: 42, anchor: 'end', fill: '#7E684A' }) + tick(c, 972, y + 32, GREEN) + say(c, 996, y + 45, t.on, 150, { size: 36, fill: GREEN }), ` data-on="${k}"`);
    s += on(when((z) => !z.q[k]), num(c, 930, y + 46, signed(ERR[k]), { size: 42, anchor: 'end', fill: CLAY }) + say(c, 954, y + 45, t.off, 190, { size: 36, fill: CLAY }), ` data-off="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. ten arrivals, one method ───────────────────────────────────────────
// five small drawings, 90 wide, centred on 0 0: a ticket, a badge, a plate, a code, a phone with a tick
const MD = {
  ticket: `<path d="M-26-40H26V40l-9-8-8 8-9-8-9 8-9-8-8 8Z" fill="${CHALK}"/>` + line('M-13-20H13M-13-4H13M-13 12H4', BARK, 5),
  badge: box(-28, -38, 56, 76, CHALK, 9) + box(-10, -30, 20, 7, BARK, 3) + dot(0, 0, 11, '#7E9AB3') + line('M-14 24H14', BARK, 5),
  plaque: box(-48, -20, 96, 40, CHALK, 6) + line('M-32-7V7M-18-7V7M-4-7V7M10-7V7M24-7V7M36-7V7', BARK, 6),
  qr: box(-36, -36, 72, 72, CHALK, 5) + [[-26, -26], [8, -26], [-26, 8]].map(([x, y]) => box(x, y, 18, 18, BARK) + box(x + 6, y + 6, 6, 6, CHALK)).join('') + box(8, 8, 8, 8, BARK) + box(20, 14, 8, 14, BARK) + box(8, 22, 8, 6, BARK),
  gardien: box(-24, -40, 48, 80, CHALK, 9) + box(-17, -30, 34, 54, '#7E9AB3', 3) + line('M-9-3l7 8 12-16', CHALK, 6) + dot(0, 32, 4, BARK),
};
export function lecture(t, rtl, k0 = ME_DEF) {
  const c = ctx(rtl); const P = 'ca2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y0 = 340; const RH = 90; const y1 = Y0 + 10 * RH + 24; const H = y1 + 156 + 22 + 140 + 96;
  let s = head(c, t, H, P) + title(c, t) + tablet(c, 48, 188, 1104, 116, { dark: true });
  ME.forEach((k) => { const w = room(MEN[l][k]) * 48 * (c.rtl ? 0.47 : 0.53); s += on(k, art(c, `<g transform="translate(${r1(600 - w / 2 - 62)} 246)">${c.rtl ? `<g transform="scale(-1 1)">${MD[k]}</g>` : MD[k]}</g>`) + mid(c, 624, 262, MEN[l][k], 960, { size: 48, fill: CHALK, weight: 800 }), ` data-me="${k}"`); });
  AR.forEach((r, i) => { const y = Y0 + i * RH; const cy = y + 40; s += art(c, (i % 2 ? '' : box(40, y, 1120, RH - 10, '#E3D2AD', 12)) + hole(P, 616, cy) + groove(`M1070 ${cy - 26}V${cy + 26}`, 7) + hole(P, 1118, cy)) + say(c, 66, cy + 13, ARN[l][r], 510, { size: 36 });
    const ok = ME.filter((k) => lectureOf(k).pass.includes(r)); s += on(ok, art(c, fall(P, 1118, cy, 'o', 1, i)) + tick(c, 692, cy, GREEN) + say(c, 720, cy + 13, t.pass, 330, { size: 36, fill: GREEN }), ` data-pass="${r}"`);
    ME.filter((k) => !ok.includes(k)).forEach((k) => { s += on(k, art(c, fall(P, 616, cy, 't', 1, i)) + say(c, 660, cy + 13, WHY[l][k][r], 405, { size: 36, fill: CLAY }), ` data-help="${r}"`); }); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 561, y1, 543, 156, b); });
  const y2 = y1 + 178; s += tablet(c, 48, y2, 1104, 132) + mid(c, 600, y2 + 48, t.weak, 1060, { size: 35, fill: INK2 });
  ME.forEach((k) => { const q = lectureOf(k); s += on(k, num(c, 319, y1 + 134, q.n, { size: 76, anchor: 'middle', fill: GREEN }) + num(c, 880, y1 + 134, q.help.length, { size: 76, anchor: 'middle', fill: CLAY }) + mid(c, 600, y2 + 104, WEAK[l][k], 1060, { size: 42 }), ` data-n="${q.n}:${q.help.length}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. subscriptions, visitors, spaces ────────────────────────────────────
export function abonnes(t, rtl, v0 = AB.def) {
  const c = ctx(rtl); const P = 'ca3'; const css = [base(P)]; const KS = span(AB.min, AB.max, AB.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const Q = Object.fromEntries(KS.map((n) => [n, abonnesOf(n)]));
  const Y0 = 344; const GX = (i) => 90 + i * 60; const GY = (j) => Y0 + 44 + j * 60; const yC = Y0 + 632 + 60; const yB = yC + 270; const K = 1.75; const CX = (i) => 150 + i * 81; const y1 = yB + 124; const H = y1 + 156 + 96;
  let s = head(c, t, H, P) + title(c, t) + art(c, peg(P, 132, 256));
  s += art(c, sunk(48, Y0, 626, 628) + span(0, 99).map((i) => hole(P, GX(i % 10), GY(Math.floor(i / 10)))).join('') + peb(P, 736, Y0 + 40, 'b') + peb(P, 736, Y0 + 116, 'o') + hole(P, 736, Y0 + 192));
  // outside: a small basket, and the vehicles without a space
  s += art(c, sunk(704, Y0 + 246, 448, 382) + `<g transform="translate(1086 ${Y0 + 314})"><ellipse cx="4" cy="8" rx="46" ry="32" fill="#4A3418" opacity=".35"/><ellipse rx="45" ry="31" fill="#8A6231"/><ellipse rx="36" ry="22" fill="#4A3418"/>${line('M-44 4a45 31 0 0 0 88 0', '#D1A766', 6, ' stroke-dasharray="9 7"')}${peb(P, -13, -2, 'c', 0.55)}${peb(P, 12, 3, 'b', 0.55, 1)}${peb(P, 2, -11, 't', 0.5, 3)}</g>`);
  s += say(c, 48 + 24, yC + 6, t.hours, 1070, { size: 36, fill: INK2 }) + art(c, line(`M118 ${yB - SPACES * K}H1150`, CLAY, 4, ' stroke-dasharray="14 10"') + line(`M118 ${yB + 2}H1150`, CUT, 5)) + num(c, 108, yB - SPACES * K + 12, t.line, { size: 34, anchor: 'end', fill: CLAY });
  Q[AB.min].rows.forEach((r, i) => { s += num(c, CX(i), yB + 44, r.h, { size: 34, anchor: 'middle', fill: INK2 }); });
  KS.forEach((n) => { const q = Q[n]; const b = q.busy; const outs = b.out;
    // subscribers first, then visitors; what does not fit stays outside
    const seated = Math.min(SPACES, b.all); const vis = Math.max(0, Math.min(b.visit, seated - Math.min(b.subs, SPACES - Math.round((SPACES * b.visit) / b.all)))); const subIn = seated - vis;
    s += on(n, art(c, span(0, seated - 1).map((i) => peb(P, GX(i % 10), GY(Math.floor(i / 10)), i < subIn ? 'b' : 'o', 0.98, i)).join('') + span(0, outs - 1).map((i) => peb(P, 742 + (i % 9) * 46, Y0 + 402 + Math.floor(i / 9) * 54, i < b.subs - subIn ? 'b' : 'o', 0.82, i)).join(''))
      + num(c, 470, 300, n, { size: 108, anchor: 'end', fill: CLAY }) + [b.subs, b.visit, b.left].map((v, i) => num(c, 776, Y0 + 55 + i * 76, v, { size: 44 }) + say(c, 776 + String(v).length * 25 + 16, Y0 + 54 + i * 76, [t.subs, t.visit, t.left][i](v), 290, { size: 37 })).join('')
      + (outs ? num(c, 728, Y0 + 332, outs, { size: 60, fill: CLAY }) + say(c, 728 + String(outs).length * 35 + 14, Y0 + 330, t.out, 250, { size: 37, fill: CLAY }) : mid(c, 928, Y0 + 466, t.none, 430, { size: 36, fill: GREEN })), ` data-c="${b.h}:${b.all}:${b.left}:${outs}:${q.quiet.left}"`);
    s += on(n, art(c, line(q.rows.map((r, i) => `M${CX(i)} ${yB - 2}V${r1(yB - r.subs * K)}`).join(''), '#3F5C77', 46, ' style="stroke-linecap:butt"') + line(q.rows.map((r, i) => `M${CX(i)} ${r1(yB - r.subs * K)}V${r1(yB - r.all * K)}`).join(''), '#76843F', 46, ' style="stroke-linecap:butt"')) + q.rows.map((r, i) => num(c, CX(i), yB + 88, r.all, { size: 36, anchor: 'middle', fill: r.out ? CLAY : INK })).join(''), ` data-h="${q.rows.map((r) => r.all).join('.')}"`); });
  [252, 302].forEach((y, i) => { s += say(c, 500, y, t.unit[i], 640, { size: 44 }); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 561, y1, 543, 156, b); });
  // the numbers of the tablets are drawn over them
  KS.forEach((n) => { const q = Q[n]; s += on(n, num(c, 319, y1 + 134, clock(l, q.busy.h * 60), { size: 70, anchor: 'middle' }) + num(c, 880, y1 + 134, q.quiet.left, { size: 76, anchor: 'middle', fill: BLUE })); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. the winding groove of the exit ─────────────────────────────────────
export function sortie(t, rtl, v0 = SO.def) {
  const c = ctx(rtl); const P = 'ca4'; const css = [base(P)]; const KS = span(SO.min, SO.max, SO.step); const on = maker(P, css, 'data-v', v0); const Y0 = 344; const RY = [Y0 + 288, Y0 + 200, Y0 + 112]; const yC = Y0 + 352 + 58; const yB = yC + 262; const K = 7; const MX = (m) => 90 + m * 27.8; const y1 = yB + 78; const H = y1 + 156 + 96;
  const at = (i) => { const r = Math.floor(i / 11); const k = i % 11; return [r % 2 ? 100 + k * 88 : 980 - k * 88, RY[r]]; };
  let s = head(c, t, H, P) + title(c, t) + art(c, peg(P, 132, 256));
  s += art(c, sunk(48, Y0, 1104, 352) + groove(`M100 ${RY[2]}H980Q1024 ${RY[2]} 1024 ${RY[2] + 44}T980 ${RY[1]}H100Q56 ${RY[1]} 60 ${RY[1] + 44}T100 ${RY[0]}H1196`, 16) + box(1082, RY[0] - 52, 20, 26, BARK, 5) + box(1082, RY[0] + 26, 20, 26, BARK, 5) + box(1100, RY[0] - 47, 76, 14, '#F1E3C2', 5, ` stroke="${BARK}" stroke-width="4"`)) + say(c, 72, Y0 + 52, t.worst, 700, { size: 37, fill: INK2 });
  s += art(c, roll(P, 1050, RY[0], 'c'));
  s += say(c, 72, yC, t.curve, 800, { size: 37, fill: INK2 }) + art(c, line(`M72 ${yB + 2}H1138`, CUT, 5)) + [0, 10, 20, 30].map((m) => num(c, MX(m), yB + 46, m, { size: 34, anchor: 'middle', fill: INK2 })).join('') + say(c, 1140, yB + 46, t.min, 190, { size: 34, fill: INK2, anchor: 'end' });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 374, y1, 356, 156, b); });
  KS.forEach((v) => { const q = sortieOf(v); const [u1, u2] = t.unit(v); const bars = q.curve.map((n, m) => (n ? `M${r1(MX(m))} ${yB - 2}V${yB - n * K}` : '')).join('');
    s += on(v, num(c, 470, 300, v, { size: 108, anchor: 'end', fill: CLAY }) + say(c, 500, 252, u1, 640, { size: 44 }) + say(c, 500, 302, u2, 640, { size: 44 }) + art(c, span(0, q.max - 1).map((i) => peb(P, ...at(i), ['b', 't', 'o', 'c'][(i * 5 + 1) % 4], 1, i)).join('') + (bars ? line(bars, '#3F5C77', 20, ' style="stroke-linecap:butt"') : ''))
      + (q.max ? '' : say(c, 1128, Y0 + 52, t.empty, 330, { size: 40, fill: GREEN, anchor: 'end' })) + [q.max, watch(q.last), watch(q.w30)].map((n, i) => num(c, 226 + i * 374, y1 + 134, n, { size: 70, anchor: 'middle', fill: [CLAY, INK, BLUE][i] })).join(''), ` data-c="${q.max}:${q.last}:${q.w30}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one gate, four tablets ─────────────────────────────────────────────
export function incident(t, rtl, k0 = EV_DEF) {
  const c = ctx(rtl); const P = 'ca5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const nb = (w) => (l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : w); const YB = 284; const HB = 392; const Y1 = YB + HB + 28; const HT = 252; const PT = 276; const H = Y1 + 2 * PT + 74; const G = 460;
  let s = head(c, t, H, P) + title(c, t) + art(c, sunk(48, YB, 1104, HB));
  const posts = (x, y) => box(x - 15, y - 62, 30, 30, BARK, 7) + box(x - 15, y + 32, 30, 30, BARK, 7);
  const BAR = '#F1E3C2';
  const shut = (x, y) => posts(x, y) + box(x - 8, y - 56, 16, 112, BAR, 6, ` stroke="${BARK}" stroke-width="4"`);
  const free = (x, y) => posts(x, y) + box(x + 6, y - 55, 118, 16, BAR, 6, ` stroke="${BARK}" stroke-width="4"`);
  const main = groove(`M86 ${G}H1196`, 18);
  const SC = {
    ticket: main + shut(860, G) + [220, 330, 440].map((x, i) => hole(P, x, G - 104) + peb(P, x, G - 104, ['o', 'b', 'c'][i], 0.9, i)).join('') + line(`M352 ${G - 70}Q520 ${G - 30} 716 ${G - 24}`, CLAY, 6, ' stroke-dasharray="4 14"') + `<circle cx="330" cy="${G - 104}" r="42" fill="none" stroke="${CLAY}" stroke-width="7"/>` + `<path d="M560 ${G - 142}h62v88l-10-8-11 8-10-8-10 8-11-8-10 8z" fill="none" stroke="${INK2}" stroke-width="5" stroke-dasharray="10 8"/>` + roll(P, 756, G, 't', 1.25),
    net: main + free(700, G) + box(560, G - 146, 92, 74, BARK, 9) + dot(590, G - 109, 11, '#B9C77A') + line(`M614 ${G - 109}h22`, CHALK, 6) + line(`M606 ${G - 70}V${G - 24}`, GREEN, 7) + line(`M668 ${G - 118}H800M880 ${G - 118}H980`, INK2, 7, ' stroke-dasharray="4 15"') + line(`M824 ${G - 138}l32 40M856 ${G - 138}l-32 40`, CLAY, 8) + hole(P, 1030, G - 118) + peb(P, 330, G, 'b', 1.15) + roll(P, 930, G, 'o', 1.25),
    refus: groove(`M86 ${G}H420Q470 ${G} 500 ${G - 40}T590 ${G - 82}H650Q700 ${G - 82} 730 ${G - 40}T800 ${G}H1196`, 18) + groove(`M420 ${G}Q470 ${G} 500 ${G + 36}T590 ${G + 70}H650Q700 ${G + 70} 730 ${G + 36}T800 ${G}`, 18) + shut(900, G) + `<path d="M596 ${G - 118}l50-8 18 34-14 42-48 4-20-34z" fill="${SHADE}" stroke="${BARK}" stroke-width="5"/>` + peb(P, 360, G, 't', 1.2) + roll(P, 610, G + 70, 't', 1.2),
    plaque: main + shut(860, G) + slab(300, G - 146, 170, 76) + slab(590, G - 146, 170, 76) + line(`M492 ${G - 108}h66m-18-16l18 16-18 16`, CLAY, 8) + roll(P, 756, G, 'b', 1.25),
    courant: main + free(760, G) + line(`M560 ${G - 120}h64M700 ${G - 120}h74`, INK2, 9) + line(`M646 ${G - 138}l32 36M678 ${G - 138}l-32 36`, CLAY, 8) + dot(538, G - 120, 20, '#8F754B') + dot(538, G - 120, 11, BARK) + peb(P, 420, G, 'c', 1.2) + roll(P, 620, G, 'o', 1.2) + peb(P, 1000, G, 'b', 1.2, 3),
    evac: [-122, -36, 50].map((d, i) => groove(`M86 ${G + d}H1196`, 14) + box(745, G + d - 40, 24, 20, BARK, 6) + box(745, G + d + 20, 24, 20, BARK, 6) + box(772, G + d - 37, 104, 13, BAR, 5, ` stroke="${BARK}" stroke-width="3"`) + peb(P, 210 + i * 80, G + d, ['c', 'b', 't'][i], 0.95, i) + peb(P, 470 + i * 60, G + d, ['t', 'o', 'b'][i], 0.95, i + 2) + roll(P, 940 + ((i * 2) % 3) * 60, G + d, ['b', 'c', 'o'][i], 0.95, 2.6 + i * 0.4)).join(''),
  };
  EV.forEach((k) => { s += on(k, art(c, slab(60, 184, 1080, 80, { dark: true }) + SC[k]) + mid(c, 600, 240, CONTROLS[l].incident.options[k], 1060, { size: 46, fill: CHALK, weight: 800 }) + (k === 'plaque' ? num(c, 385, G - 92, '38', { size: 48, anchor: 'middle', fill: CLAY }) + num(c, 675, G - 92, '33', { size: 48, anchor: 'middle', fill: GREEN }) : '') + tablet(c, 340, YB + HB - 92, 520, 70) + mid(c, 600, YB + HB - 43, SIGN[l][k], 500, { size: 42, weight: 800, fill: CLAY }), ` data-scene="${k}"`); });
  const bx = (i) => (i % 2 ? 610 : 48); const by = (i) => Y1 + Math.floor(i / 2) * PT; const W = 542;
  HEADS[l].forEach((h, i) => { s += tablet(c, bx(i), by(i), W, HT) + art(c, box(bx(i) + 24, by(i) + 72, W - 48, 6, [CLAY, BLUE, GREEN, CUT][i], 3)) + mid(c, bx(i) + W / 2, by(i) + 54, h, W - 30, { size: 40, weight: 800 }); });
  EV.forEach((k) => { s += on(k, DO[l][k].map((A, i) => { const Z = A.filter(Boolean); return Z.map((w, j) => mid(c, bx(i) + W / 2, by(i) + 174 + (j - (Z.length - 1) / 2) * 50, nb(w), W - 20, { size: 38, weight: 600 })).join(''); }).join(''), ` data-do="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const compteurControls = (locale) => { const q = of(locale, 'compteur'); return { type: 'toggles', label: q.label, options: CO.map((value) => ({ value, label: q.options[value], on: !!CO_DEF[value] })), readout: q.say }; };
export const lectureControls = choice('lecture', ME, ME_DEF);
export const abonnesControls = range('abonnes', AB);
export const sortieControls = range('sortie', SO);
export const incidentControls = choice('incident', EV, EV_DEF);
