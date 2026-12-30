// Bespoke animated figures for the 2027 post "Logiciel psychologue" (the screen lets air and light through, not faces).
// One world: the moucharabieh at different hours, seen from inside a cool room. Turned-wood lattice (beads, spindles, small arches; the
// pattern changes from figure to figure), light in lemon and apricot patches, walnut shutters, a curtain, a door with two leaves, a bench
// and a water jug. No faces: at most a plain shadow.
//  coverArt():  the cover; an arched window and its patches of light, away from the title.
//  volets():    reader-driven choice (data-choice, who looks): twelve shutters, open, half open or closed.
//  couloir():   reader-driven range (data-v, minutes of pause): the day as two corridors of light.
//  rappel():    reader-driven toggles (data-t-...: pieces of the message): the same screen from inside and from the street.
//  facade():    reader-driven range (data-v, hours before): twelve windows, lit in time, lit too late or dark.
//  porte():     reader-driven choice (data-choice, event): what moves in the room, and four answers.
// A state never relies on colour alone: a word or a sign goes with it. Animation is CSS only. A reader-driven state only switches when
// the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, hm, PC, VW, VW_DEF, SEE, volets as voletsOf, PZ, HALVES, couloir as couloirOf, PM, PM_DEF, ASK, FACT, rappel as rappelOf,
  FA, KNOW, facade as facadeOf, EV, EV_DEF, SIGN, DO, HEADS,
} from './moucharabieh-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#0C2329'; const ROOM = '#14363E'; const WALL = '#1E4A53'; const SLATE = '#5F838B'; const PALE = '#C3D8D5'; const TXT = '#F2F6F1';
const LEMON = '#F4E892'; const APRI = '#F3B27C'; const WOOD = '#6B4329'; const WOOD2 = '#4A2C1B'; const WOOD3 = '#2B180F'; const EDGE = '#9A6A45'; const INK = '#12262B';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: TXT, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: TXT, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, extra = '') => `<path d="M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}z" fill="${fill}"${extra}/>`;
const rect = (c, x, y, w, h, fill, extra = '') => box(c.RX(x, w), y, w, h, fill, extra);
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const use = (id, x, y, more = '') => `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"${more}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-mv,.${P}-st{transform-box:fill-box}.${P}-st{transform-origin:0 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, its shutter swings once
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-swing .45s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-swing{from{transform:scaleX(.25)}}@keyframes ${P}-sun{0%,100%{transform:none}50%{transform:translate(12px,4px)}}@keyframes ${P}-air{0%,100%{transform:none}50%{transform:scaleX(1.05)}}@keyframes ${P}-dim{0%,100%{opacity:1}50%{opacity:.8}}`;
const mv = (P, name, sec, delay = 0, origin = '50% 0') => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ease-in-out ${r1(-delay)}s infinite;transform-origin:${origin}"`;
const pat = (id, w, h, inner, more = '') => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${more}>${inner}</pattern>`;

// ── turned wood: five lattices, drawn in wood over the light ──────────────
const LAT = {
  // beads on a square grid, joined by swelling spindles
  carre: (id, col) => pat(id, 40, 40, `<g fill="${col}"><path d="M17 0q-2 5 1 10h4q3-5 1-10zM17 40q-2-5 1-10h4q3 5 1 10zM0 17q5-2 10 1v4q-5 3-10 1zM40 17q-5-2-10 1v4q5 3 10 1z"/><circle cx="20" cy="20" r="11"/></g><circle cx="17" cy="17" r="3" fill="${EDGE}"/>`),
  // the same turned on its corner
  biais: (id, col) => pat(id, 40, 40, `<g fill="${col}"><path d="M17 0q-2 5 1 10h4q3-5 1-10zM17 40q-2-5 1-10h4q3 5 1 10zM0 17q5-2 10 1v4q-5 3-10 1zM40 17q-5-2-10 1v4q5 3 10 1z"/><path d="M20 9L31 20 20 31 9 20z"/></g>`, ' patternTransform="rotate(45)"'),
  // rings linked by short bars
  anneau: (id, col) => pat(id, 48, 48, `<path d="M24 0v10M24 38v10M0 24h10M38 24h10" stroke="${col}" stroke-width="7"/><circle cx="24" cy="24" r="14" fill="none" stroke="${col}" stroke-width="6"/><circle cx="24" cy="24" r="4" fill="${col}"/>`),
  // rows of small arches
  arcs: (id, col) => pat(id, 42, 54, `<path d="M0 54V25Q0 6 21 3 42 6 42 25V54M21 3V-4" fill="none" stroke="${col}" stroke-width="7"/><circle cx="21" cy="6" r="6" fill="${col}"/><path d="M0 51h42" stroke="${col}" stroke-width="6"/>`),
  // eight-sided openings
  etoile: (id, col) => pat(id, 52, 52, `<path fill-rule="evenodd" fill="${col}" d="M0 0h52v52H0zM17 7L7 17v18l10 10h18l10-10V17L35 7zM0 5L5 0H0zM47 0l5 5V0zM0 47l5 5H0zM52 47l-5 5h5z"/>`),
};
// what falls on the floor: the openings of the lattice as patches of light
const dots = (id, col, s = 30, ty = 0) => pat(id, s, s, `<rect x="${s * 0.17}" y="${s * 0.17}" width="${r1(s * 0.66)}" height="${r1(s * 0.66)}" rx="${r1(s * 0.2)}" fill="${col}"/>`, ` patternTransform="translate(0 ${ty}) skewX(-24)"`);
// a turned post, of width 1 and height 1 once scaled: here drawn in place
const post = (x, y, w, h) => { const n = Math.max(3, Math.round(h / 58)); const s = h / n; const a = w / 2; return `<path d="M${r1(x)} ${r1(y)}${span(1, n).map(() => `q${r1(a * 0.75)} ${r1(s * 0.25)} 0 ${r1(s * 0.5)}q${r1(-a * 0.75)} ${r1(s * 0.25)} 0 ${r1(s * 0.5)}`).join('')}h${r1(w)}${span(1, n).map(() => `q${r1(a * 0.75)} ${r1(-s * 0.25)} 0 ${r1(-s * 0.5)}q${r1(-a * 0.75)} ${r1(-s * 0.25)} 0 ${r1(-s * 0.5)}`).join('')}z" fill="${WOOD}"/>`; };
// bench and jug, standing on 0 0
const BENCH = `<path d="M-150-70h300v18h-300z" fill="${WOOD}"/><path d="M-132-52h16l-6 52h-10zM116-52h16v52h-10zM-116-30h232v8h-232z" fill="${WOOD2}"/>`;
const JUG = `<path d="M-14-96h28l-5 22q34 14 30 44-4 26-22 30h-34q-18-4-22-30-4-30 30-44z" fill="#B7674A"/><path d="M12-88q30-4 28 26" fill="none" stroke="#B7674A" stroke-width="8"/><path d="M-37-44q37 12 74 0" fill="none" stroke="${LEMON}" stroke-width="4"/>`;

const head = (c, t, H, defs) => open(H, t.title, t.alt) + `<defs>${defs}</defs>${box(0, 0, 1200, H, NIGHT)}<path d="M0 0h1200v14H0zM0 ${H - 14}h1200v14H0z" fill="${WOOD2}"/>`;
const title = (c, t) => mid(c, 600, 98, t.title, 1120, { size: c.rtl ? 54 : 56, weight: 800 }) + mid(c, 600, 154, t.header, 1130, { size: 36, weight: 600, fill: LEMON });
const foot = (c, H, note) => mid(c, 600, H - 52, note, 1130, { size: 36, weight: 600, fill: PALE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a count, on a plank of walnut with a lemon edge
const planks = (c, y, labels) => { const n = labels.length; const g = 18; const w = (1104 - g * (n - 1)) / n; return labels.map((s, i) => { const x = 48 + i * (w + g); return rect(c, x, y, w, 170, WOOD3) + rect(c, x, y, w, 8, [LEMON, APRI, SLATE][n === 2 && i ? 1 : i]) + mid(c, x + w / 2, y + 56, s, w - 14, { size: 35, fill: PALE }); }).join(''); };
const plankX = (i, n) => { const w = (1104 - 18 * (n - 1)) / n; return 48 + i * (w + 18) + w / 2; };
const big = (c, i, n, y, v, fill = TXT) => num(c, plankX(i, n), y + 142, v, { size: 84, anchor: 'middle', fill });
const plaque = (c, cx, y, w, h, word, dark) => rect(c, cx - w / 2, y, w, h, dark ? WOOD3 : TXT) + mid(c, cx, y + h / 2 + 12, word, w - 6, { size: 35, fill: dark ? PALE : INK });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'mb0'; const H = 670; const X0 = 800;
  const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}Q${x} ${y + w * 0.16} ${x + w / 2} ${y} ${x + w} ${y + w * 0.16} ${x + w} ${y + w / 2}V${y + h}z`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${LAT.carre(`${P}-l`, WOOD2)}${LAT.arcs(`${P}-a`, WOOD2)}${dots(`${P}-d`, LEMON, 34, 520)}</defs>${box(0, 0, 1200, H, NIGHT)}`;
  let a = box(X0, 0, 400, H, WALL) + box(X0, 480, 400, 190, ROOM);
  a += `<path d="${arch(856, 40, 288, 420)}" fill="${WOOD}"/><path d="${arch(876, 66, 248, 374)}" fill="${LEMON}"/><path d="M876 300h248v140H876z" fill="${APRI}"/><path d="${arch(876, 66, 248, 374)}" fill="url(#${P}-l)"/><path d="M876 296h248v12H876zM994 66h12v374h-12z" fill="${WOOD}"/>`;
  // one small shutter, open on the day
  a += box(1012, 316, 104, 116, LEMON) + `<g${mv(P, 'air', 7, 0, '100% 50%')}><path d="M1116 316l-34 14v116l34-14z" fill="${WOOD2}" stroke="${EDGE}" stroke-width="3"/></g>`;
  a += `<g${mv(P, 'sun', 9)}><path d="M850 520h250l-42 102H808z" fill="url(#${P}-d)" opacity=".9"/></g>` + at(1084, 640, BENCH, ' scale(.62)') + at(1130, 597, JUG, ' scale(.7)');
  s += art(c, `<svg x="${X0}" y="0" width="400" height="${H}" viewBox="${X0} 0 400 ${H}">${a}</svg>${box(X0 - 8, 0, 8, H, WOOD)}`) + say(c, 56, 92, t.eyebrow, 720, { size: 34, fill: LEMON });
  t.title.forEach((l, i) => { s += say(c, 52, 254 + i * 138, l, 735, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 516, t.subtitle[0], 730, { size: 40 }) + say(c, 56, 570, t.subtitle[1], 730, { size: 40, fill: APRI }) + say(c, 56, 632, 'symloop.com', 300, { size: 31, fill: PALE });
  return s + `<style>.${P}-mv{transform-box:fill-box}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. twelve shutters ────────────────────────────────────────────────────
export function volets(t, rtl, k0 = VW_DEF) {
  const c = ctx(rtl); const P = 'mb1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const W = 352; const HC = 262; const X0 = 48; const Y0 = 300; const PX = 376; const PY = 278; const iw = W - 32; const ih = 136;
  const y1 = Y0 + 4 * PY + 14; const H = y1 + 170 + 116;
  // the three states of a shutter, inside a frame of iw × ih
  const leaf = (x, w) => box(x, 0, w, ih, WOOD) + `<path d="M${x + 10} 12h${w - 20}v${ih - 24}h${20 - w}zM${x + 10} ${ih / 2}h${w - 20}" fill="none" stroke="${WOOD3}" stroke-width="5"/>`;
  const slim = (x, d) => `<path d="M${x} 0l${d * 30} -10v${ih + 20}l${d * -30} -10z" fill="${WOOD}" stroke="${WOOD3}" stroke-width="4"/>`;
  const defs = LAT.carre(`${P}-l`, WOOD2) + dots(`${P}-d`, LEMON) + `<g id="${P}-2">${box(0, 0, iw, ih, LEMON)}${box(0, 0, iw, ih, `url(#${P}-l)`)}${slim(0, 1)}${slim(iw, -1)}</g><g id="${P}-1">${box(0, 0, iw, ih, APRI)}${box(0, 0, iw, ih, `url(#${P}-l)`)}${leaf(0, iw / 2)}${slim(iw, -1)}</g><g id="${P}-0">${leaf(0, iw / 2)}${leaf(iw / 2, iw / 2)}</g>`;
  let s = head(c, t, H, defs) + title(c, t);
  VW.forEach((k) => { s += on(k, rect(c, 150, 188, 900, 76, LEMON) + mid(c, 600, 242, CONTROLS[l].volets.options[k], 880, { size: 48, fill: INK, weight: 800 }), ` data-who="${k}"`); });
  // a slow patch of light behind the screen
  s += `<g${mv(P, 'sun', 9)}><path d="M20 ${Y0 + 40}h1130l-50 ${4 * PY - 90}H-20z" fill="url(#${P}-d)" opacity=".16"/></g>`;
  let words = '';
  PC.forEach((p, i) => { const x = X0 + (i % 3) * PX; const y = Y0 + Math.floor(i / 3) * PY; const cx = x + W / 2;
    s += rect(c, x, y, W, HC, WOOD3) + rect(c, x + 6, y + 6, W - 12, HC - 12, ROOM);
    [2, 1, 0].forEach((v) => { const L = VW.filter((k) => SEE[k][i] === v); s += on(L, `<g class="${P}-st">${use(`${P}-${v}`, c.RX(x + 16, iw), y + 18)}</g>` + plaque(c, cx, y + 58, 196, 56, t.st[v], !v), ` data-see="${i}:${v}"`); });
    t.cell[p].forEach((w, j) => { words += mid(c, cx, y + 196 + j * 43, w, W - 24, { size: 37 }); }); });
  s += words + planks(c, y1, t.box);
  VW.forEach((k) => { const q = voletsOf(k); s += on(k, big(c, 0, 3, y1, q.open.length, LEMON) + big(c, 1, 3, y1, q.half.length, APRI) + big(c, 2, 3, y1, q.shut.length), ` data-n="${q.open.length}:${q.half.length}:${q.shut.length}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the day along the corridor ─────────────────────────────────────────
export function couloir(t, rtl, v0 = PZ.def) {
  const c = ctx(rtl); const P = 'mb2'; const css = [base(P)]; const KS = span(PZ.min, PZ.max, PZ.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const U = 1080 / 210; const X0 = 60; const YR = [312, 722]; const HT = 210; const y1 = 1136; const H = y1 + 170 + 116;
  const X = (h, m) => X0 + (m - HALVES[h][0]) * U;
  let s = head(c, t, H, LAT.biais(`${P}-l`, WOOD2) + `<path id="${P}-s" d="M-24 0v-46q0-22 14-27a18 18 0 1 1 20 0q14 5 14 27v46z" fill="${INK}" stroke="${TXT}" stroke-width="4"/>` + dots(`${P}-d`, LEMON, 34, 486) + dots(`${P}-e`, APRI, 34, 488)) + title(c, t);
  KS.forEach((p) => { s += on(p, p ? num(c, 400, 268, p, { size: 96, anchor: 'end', fill: LEMON }) + say(c, 428, 260, t.unit(p), 640, { size: 46 }) : mid(c, 600, 260, t.unit(p), 700, { size: 52, fill: LEMON }), ` data-p="${p}"`); });
  HALVES.forEach((_, h) => { const y = YR[h]; s += say(c, 60, y + 24, t.half[h], 500, { size: 40, fill: PALE }) + (c.rtl ? num(c, 1140, y + 24, t.range[h], { size: 36, weight: 600, fill: PALE, anchor: 'end' }) : say(c, 1140, y + 24, t.range[h], 500, { size: 36, weight: 600, fill: PALE, anchor: 'end' }));
    // wall, floor, and the wooden rail
    s += box(48, y + 46, 1104, HT, WALL) + box(48, y + 46 + 122, 1104, HT - 122, ROOM) + box(48, y + 40, 1104, 12, WOOD); });
  KS.forEach((p) => { const q = couloirOf(p); let a = ''; let w = '';
    q.S.forEach((z, i) => { const y = YR[z.h] + 52; const x = X(z.h, z.a); const W = 50 * U; a += box(x + 3, y, W - 6, 116, z.h ? APRI : LEMON) + box(x + 3, y, W - 6, 116, `url(#${P}-l)`) + `<g${mv(P, 'sun', 8, i)}><path d="M${r1(x + 26)} ${y + 122}h${r1(W - 52)}l-20 70h${r1(52 - W)}z" fill="url(#${P}-${z.h ? 'e' : 'd'})"/></g>`; const label = hm(l, z.a); w += rect(c, x + W / 2 - 74, y + 30, 148, 56, TXT) + (c.rtl ? num(c, x + W / 2, y + 71, label, { size: 38, anchor: 'middle', fill: INK }) : mid(c, x + W / 2, y + 71, l === 'fr' ? label.replace(/ /g, '\u00a0') : label, 146, { size: 38, fill: INK })); });
    q.gaps.forEach((g) => { const y = YR[g.h] + 52; const x = X(g.h, g.from); const W = p * U; if (W) { const n = Math.max(1, Math.round(W / 46)); a += box(x, y, W, 198, WOOD3) + span(0, n - 1).map((i) => post(x + (i + 0.2) * (W / n), y, (W / n) * 0.6, 198)).join(''); }
      if (g.meet) { const cx = x + W / 2; a += `<g data-meet="${g.i}">${use(`${P}-s`, cx - 21, y + 194)}${use(`${P}-s`, cx + 21, y + 194)}</g>`; w += rect(c, cx - 104, y + 212, 208, 52, TXT) + mid(c, cx, y + 250, t.meet, 206, { size: 36, fill: INK }); } });
    s += on(p, art(c, a) + w, ` data-s="${q.n}" data-m="${q.meet}" data-end="${q.end}"`); });
  s += planks(c, y1, t.box);
  KS.forEach((p) => { const q = couloirOf(p); const e = hm(l, q.end); s += on(p, big(c, 0, 3, y1, q.n, LEMON) + big(c, 1, 3, y1, q.meet, q.meet ? APRI : TXT) + num(c, plankX(2, 3), y1 + 138, l === 'fr' ? e.replace(/ /g, '\u00a0') : e, { size: 72, anchor: 'middle' })); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the same screen, from inside and from the street ───────────────────
export function rappel(t, rtl, s0 = PM_DEF) {
  const c = ctx(rtl); const P = 'mb3'; const css = [base(P)]; const Q = states(PM).map((q) => ({ q, r: rappelOf(q) })); const on = toggler(P, css, s0, PM); const when = (g) => Q.filter(g).map((z) => z.q); const W = 544; const XS = [48, 608]; const Y = 424; const y1 = 1216; const H = y1 + 170 + 116;
  let s = head(c, t, H, LAT.anneau(`${P}-l`, WOOD) + dots(`${P}-d`, LEMON)) + title(c, t);
  // the six pieces: a small opening that is lit or closed
  PM.forEach((k, i) => { const x = 48 + (i % 3) * 376; const y = 192 + Math.floor(i / 3) * 100; const lab = (fill) => mid(c, x + 206, y + 55, t.opt[k], 288, { size: room(t.opt[k]) > 13 ? 34 : 36, fill }); const mx = c.X(x + 36);
    s += on(when((z) => z.q[k]), rect(c, x, y, 352, 84, LEMON) + line(`M${mx - 13} ${y + 42}l10 11 17-23`, INK, 7) + lab(INK), ` data-on="${k}"`);
    s += on(when((z) => !z.q[k]), rect(c, x + 2, y + 2, 348, 80, WOOD3, ` stroke="${EDGE}" stroke-width="4"`) + line(`M${mx - 12} ${y + 42}h24`, PALE, 6) + lab(PALE)); });
  // left: inside, everything is clear; right: the street, through the lattice
  XS.forEach((x, i) => { const X = c.RX(x, W); s += box(X, Y, W, 760, WOOD) + box(X + 14, Y + 14, W - 28, 732, i ? ROOM : WALL);
    if (i) s += box(X + 14, Y + 14, W - 28, 732, `url(#${P}-l)`); else s += `<g${mv(P, 'sun', 8)}><path d="M${r1(X + 60)} ${Y + 150}h400l-24 580H${r1(X + 40)}z" fill="url(#${P}-d)" opacity=".14"/></g>`;
    s += rect(c, x + 14, Y + 14, W - 28, 116, WOOD3) + mid(c, x + W / 2, Y + 64, t.side[i], W - 40, { size: 42 }) + mid(c, x + W / 2, Y + 110, t.sub[i], W - 40, { size: 36, weight: 600, fill: LEMON }); });
  ASK.forEach((a, i) => { const x = XS[0] + 34; const y = Y + 150 + i * 196; const w = W - 68; s += rect(c, x, y, w, 180, ROOM) + say(c, x + 24, y + 62, t.ask[a], w - 40, { size: 46 });
    s += on(when((z) => z.r.ask.includes(a)), rect(c, x + 20, y + 90, w - 40, 70, LEMON) + mid(c, x + w / 2, y + 138, t.yes, w - 50, { size: 38, fill: INK }), ` data-ask="${a}"`);
    s += on(when((z) => !z.r.ask.includes(a)), rect(c, x + 22, y + 92, w - 44, 66, WOOD3, ` stroke="${EDGE}" stroke-width="4" stroke-dasharray="12 8"`) + mid(c, x + w / 2, y + 138, t.later, w - 50, { size: 38, fill: TXT }), ` data-later="${a}"`); });
  FACT.forEach((f, i) => { const x = XS[1] + 34; const y = Y + 146 + i * 98; const w = W - 68; const mw = 158; const lab = (fill) => say(c, x + mw + 20, y + 55, t.fact[f], w - mw - 24, { size: 36, fill });
    s += on(when((z) => z.r.fact.includes(f)), rect(c, x, y + 6, w, 72, APRI) + rect(c, x + 8, y + 14, mw - 8, 56, INK) + mid(c, x + 8 + (mw - 8) / 2, y + 55, t.seen, mw - 10, { size: 35, fill: APRI }) + lab(INK), ` data-fact="${f}"`);
    s += on(when((z) => !z.r.fact.includes(f)), rect(c, x, y + 6, w, 72, WOOD3) + rect(c, x + 8, y + 14, mw - 8, 56, WOOD2) + mid(c, x + 8 + (mw - 8) / 2, y + 55, t.not, mw - 10, { size: 35, fill: PALE }) + lab(PALE), ` data-hide="${f}"`); });
  s += planks(c, y1, t.box); const count = (g, i, name) => [...new Set(Q.map(({ r }) => g(r)))].forEach((n) => { s += on(when((z) => g(z.r) === n), big(c, i, 2, y1, n, i ? (n ? APRI : TXT) : LEMON), ` data-${name}="${n}"`); });
  count((r) => r.ask.length, 0, 'na'); count((r) => r.fact.length, 1, 'nf');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. twelve windows along a façade ──────────────────────────────────────
export function facade(t, rtl, v0 = FA.def) {
  const c = ctx(rtl); const P = 'mb4'; const css = [base(P)]; const KS = span(FA.min, FA.max, FA.step); const on = maker(P, css, 'data-v', v0); const W = 258; const PX = 282; const X0 = 48; const Y0 = 306; const PY = 332; const HW = 214; const y1 = Y0 + 3 * PY + 8; const H = y1 + 170 + 116;
  const arch = (w, h, r) => `M0 ${h}V${r}Q${w * 0.04} ${r1(r * 0.3)} ${w / 2} 0 ${r1(w * 0.96)} ${r1(r * 0.3)} ${w} ${r}V${h}z`;
  const iw = W - 28; const ih = HW - 16;
  const defs = LAT.arcs(`${P}-l`, WOOD2) + `<path id="${P}-f" d="${arch(W, HW, 74)}"/><path id="${P}-g" d="${arch(iw, ih, 66)}"/><g id="${P}-ok"><use href="#${P}-g" fill="${LEMON}"/><use href="#${P}-g" fill="url(#${P}-l)"/></g><g id="${P}-tard"><use href="#${P}-g" fill="${WOOD3}"/><path d="M0 ${ih - 100}h${iw}v100H0z" fill="${APRI}"/><use href="#${P}-g" fill="url(#${P}-l)"/></g><g id="${P}-non"><use href="#${P}-g" fill="${NIGHT}"/><use href="#${P}-g" fill="url(#${P}-l)" opacity=".75"/></g>`;
  let s = head(c, t, H, defs) + title(c, t);
  // courses of the wall, behind everything
  s += box(0, 292, 1200, y1 - 304, WALL) + line(span(0, 2).map((i) => `M0 ${Y0 + i * PY + 314}h1200`).join(''), ROOM, 10);
  KS.forEach((n) => { s += on(n, num(c, 330, 268, n, { size: 96, anchor: 'end', fill: LEMON }) + say(c, 356, 260, t.leadOf ? t.leadOf(n) : t.lead, 760, { size: 46 }), ` data-h="${n}"`); });
  let words = '';
  KNOW.forEach((k, i) => { const x = X0 + (i % 4) * PX; const y = Y0 + Math.floor(i / 4) * PY; const cx = x + W / 2; const X = c.RX(x, W);
    s += use(`${P}-f`, X, y, ` fill="${WOOD}"`);
    ['ok', 'tard', 'non'].forEach((st) => { const L = KS.filter((n) => facadeOf(n).P[i].st === st); s += on(L, `<g${st === 'ok' && i === 5 ? mv(P, 'dim', 6) : ''}>${use(`${P}-${st}`, X + 14, y + 16)}</g>` + plaque(c, cx, y + 136, W - 34, 58, t.st[st], st !== 'ok'), ` data-w="${i}:${st}"`); });
    // the hour of the answer, on its own small plate
    const seen = [...new Set(KS.map((n) => facadeOf(n).P[i]).filter((p) => p.st !== 'non').map((p) => p.t))]; seen.forEach((h) => { const L = KS.filter((n) => { const p = facadeOf(n).P[i]; return p.st !== 'non' && p.t === h; }); s += on(L, rect(c, cx - 72, y + 66, 144, 58, INK) + mid(c, cx, y + 107, t.ans(h), 142, { size: 37, fill: LEMON }), ` data-t="${i}:${h}"`); });
    const L2 = k === null ? t.never : [t.knows, t.before(k)]; words += L2.map((w, j) => mid(c, cx, y + 250 + j * 42, w, PX - 6, { size: 35, weight: 600, fill: j ? TXT : PALE })).join(''); });
  s += words + planks(c, y1, t.box);
  KS.forEach((n) => { const q = facadeOf(n); s += on(n, big(c, 0, 3, y1, q.ok, q.ok ? LEMON : TXT) + big(c, 1, 3, y1, q.late, q.late ? APRI : TXT) + big(c, 2, 3, y1, q.none), ` data-c="${q.ok}:${q.late}:${q.none}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a room, a curtain, a door with two leaves ──────────────────────────
export function porte(t, rtl, k0 = EV_DEF) {
  const c = ctx(rtl); const P = 'mb5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y = 292; const HR = 500; const y1 = Y + HR + 24; const HP = 250; const H = y1 + 2 * (HP + 18) + 92;
  let s = head(c, t, H, LAT.etoile(`${P}-l`, WOOD2) + dots(`${P}-d`, LEMON, 36, 666) + dots(`${P}-e`, APRI, 36, 666)) + title(c, t);
  EV.forEach((k) => { s += on(k, rect(c, 150, 188, 900, 76, LEMON) + mid(c, 600, 242, CONTROLS[l].porte.options[k], 880, { size: 46, fill: INK, weight: 800 }), ` data-ev="${k}"`); });
  const FL = Y + 348; let a = box(48, Y, 1104, HR, WALL) + box(48, FL, 1104, HR - 348, ROOM) + box(48, FL - 8, 1104, 10, WOOD2);
  // the window, on the left
  const wx = 96; const wy = Y + 44; const ww = 300; const wh = 244; a += box(wx - 16, wy - 16, ww + 32, wh + 32, WOOD);
  const lit = (col) => box(wx, wy, ww, wh, col) + box(wx, wy, ww, wh, `url(#${P}-l)`); const patch = (id) => `<g${mv(P, 'sun', 8)}><path d="M120 ${FL + 26}h290l-46 104H70z" fill="url(#${P}-${id})"/></g>`;
  const shutW = [0, 1].map((i) => `<g class="${P}-st">${box(wx + i * 150, wy, 150, wh, WOOD)}<path d="M${wx + i * 150 + 16} ${wy + 18}h118v${wh - 36}h-118zM${wx + i * 150 + 16} ${wy + wh / 2}h118" fill="none" stroke="${WOOD3}" stroke-width="6"/></g>`).join('');
  // the door, in the middle
  const dx = 520; const dw = 280; const dy = Y + 40; const dh = 308; const leaf = (x) => box(x, dy, dw / 2, dh, WOOD) + `<path d="M${x + 16} ${dy + 18}h${dw / 2 - 32}v120h${32 - dw / 2}zM${x + 16} ${dy + 160}h${dw / 2 - 32}v128h${32 - dw / 2}z" fill="${WOOD2}"/>`;
  a += box(dx - 18, dy - 18, dw + 36, dh + 18, WOOD2) + box(dx, dy, dw, dh, WOOD3);
  const shut = leaf(dx) + leaf(dx + dw / 2) + `<circle cx="${dx + dw / 2 - 14}" cy="${dy + 150}" r="8" fill="${LEMON}"/><circle cx="${dx + dw / 2 + 14}" cy="${dy + 150}" r="8" fill="${LEMON}"/>`;
  const ajar = (x, dir) => `<g class="${P}-st"><path d="M${x} ${dy}l${dir * 58} 22v${dh}l${dir * -58}-22z" fill="${WOOD}" stroke="${WOOD3}" stroke-width="5"/></g>`;
  const behind = (col) => box(dx, dy, dw, dh, col); const wide = behind(LEMON) + ajar(dx, 1) + ajar(dx + dw, -1) + `<path d="M${dx} ${FL + 2}h${dw}l-40 118H${dx - 60}z" fill="url(#${P}-d)"/>`;
  // a plain shadow: a rounded shape, no face
  const shade = (x, y, h, op = 1) => `<path d="M${x - 38} ${y}v${-h + 70}q0-26 22-32a26 26 0 1 1 32 0q22 6 22 32v${h - 70}z" fill="${INK}" opacity="${op}"/>`;
  // the curtain, on the right: folded, or drawn across the bench
  const rod = line(`M856 ${Y + 48}h276`, EDGE, 10); const fold = (x, w, n) => `<g${mv(P, 'air', 7, 2)}>${box(x, Y + 52, w, 306, SLATE)}${line(span(1, n).map((i) => `M${r1(x + (i * w) / (n + 1))} ${Y + 60}v290`).join(''), ROOM, 6)}</g>`;
  const seat = at(990, FL + 70, BENCH, ' scale(.86)') + at(1070, FL + 10, JUG, ' scale(.72)');
  a += `<g data-room="1">${rod}${seat}</g>`; s += art(c, a);
  const SC = {
    reseau: [shutW + shut + fold(1096, 40, 1) + line(`M300 ${FL + 60}q26 24 0 48M336 ${FL + 44}q48 40 0 80M372 ${FL + 28}q70 56 0 112`, LEMON, 8)],
    piece: [lit(LEMON) + patch('d') + behind(APRI) + shade(dx + dw / 2, dy + dh, 236) + ajar(dx, 1) + ajar(dx + dw, -1) + fold(862, 270, 8)],
    batterie: [lit(NIGHT) + shut + fold(1096, 40, 1) + `<g data-lamp="0"><path d="M940 ${Y + 150}h92l22 70H918z" fill="${WOOD3}" stroke="${EDGE}" stroke-width="5"/>${line(`M986 ${Y + 220}v66M954 ${Y + 288}h64`, EDGE, 8)}</g>`],
    lien: [lit(LEMON) + patch('d') + shut + box(dx, FL + 4, dw, 12, LEMON) + `<path d="M${dx + 92} ${FL + 4}h96v12h-96zM${dx + 78} ${FL + 24}h124l-22 92H${dx + 30}z" fill="${INK}"/>` + fold(1096, 40, 1)],
    absent: [lit(APRI) + patch('e') + wide + fold(1096, 40, 1)],
    malade: [shutW + shut + fold(862, 270, 8) + `<path d="M${dx + dw / 2} ${dy + 150}l-54 54h108z" fill="none" stroke="${LEMON}" stroke-width="6"/>`],
  };
  EV.forEach((k) => { const sign = SIGN[l][k]; const sw = Math.max(230, room(sign) * (c.rtl ? 21 : 23.5) + 40); s += on(k, art(c, SC[k][0]) + rect(c, dx + dw / 2 - sw / 2, dy + 196, sw, 74, TXT) + mid(c, dx + dw / 2, dy + 247, sign, sw - 10, { size: 40, fill: INK, weight: 800 }), ` data-scene="${k}"`); });
  // four answers
  HEADS[l].forEach((h, i) => { const x = 48 + (i % 2) * 561; const y = y1 + Math.floor(i / 2) * (HP + 18); s += rect(c, x, y, 543, HP, i === 3 ? NIGHT : ROOM, i === 3 ? ` stroke="${EDGE}" stroke-width="4" stroke-dasharray="14 9"` : '') + rect(c, x, y, 10, HP, [LEMON, APRI, PALE, EDGE][i]) + say(c, x + 34, y + 58, h, 490, { size: 40, fill: [LEMON, APRI, TXT, TXT][i], weight: 800 }); });
  EV.forEach((k) => { s += on(k, DO[l][k].map((L, i) => { const x = 48 + (i % 2) * 561; const y = y1 + Math.floor(i / 2) * (HP + 18); return L.map((w, j) => say(c, x + 34, y + 118 + j * 48, l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) h (\d)/g, '$1\u00a0h\u00a0$2') : w, 500, { size: 37, weight: 600 })).join(''); }).join(''), ` data-do="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const voletsControls = choice('volets', VW, VW_DEF);
export const couloirControls = range('couloir', PZ);
export const rappelControls = (locale) => { const q = of(locale, 'rappel'); return { type: 'toggles', label: q.label, options: PM.map((value) => ({ value, label: q.options[value], on: !!PM_DEF[value] })), readout: q.say }; };
export const facadeControls = range('facade', FA);
export const porteControls = choice('porte', EV, EV_DEF);
