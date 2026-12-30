// Bespoke animated figures for the 2027 post "How to protect an app idea" (who sees what, dated records, accounts, code).
// One world: the rose-water still of Constantine. A copper alembic on a small stove (rounded boiler, domed head, long neck, cooling
// basin, spout), wide woven baskets of rose petals and orange blossoms, long-necked glass flasks with coloured stoppers and small
// hand-written labels, a cabinet of drawers, steam that curls and a drop that falls. No face, no lock, no shield, no light bulb.
// The scent is what everybody may perceive, a flask is one piece given to one person, a drawer is what is kept, the still is the
// server, the small flask in the basket that is carried away is the phone.
//  coverArt():  the cover; the still works on the right, far from the title.
//  gens():      reader-driven choice (data-choice, person): a cabinet of twelve places, three counts, one sentence.
//  pertes():    reader-driven toggles (data-t-...: habits): seven large flasks, thirty small ones, three counts.
//  silence():   reader-driven range (data-v, customers): twenty-four signs, five counts, two people able to build the same.
//  lieu():      reader-driven toggles (data-t-...: ingredients in the phone): a flask on one side or the other, four counts.
//  mois():      reader-driven range (data-v, months): eighteen glass columns, a flat line, a dotted line, the counts.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no line runs through a word.
import { ctx, text, open, wrap } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PIECES, PL, GENS, GENS_DEF, GN, SAY, partage, HA, HA_DEF, HN, INCIDENTS, pertes as pertesOf,
  SI, CLIENTS, silence as silenceOf, IG, IG_DEF, IN, SECRET, lieu as lieuOf, MO, VU, ARRET, mois as moisOf, arret,
} from './alambic-strings.mjs';

export const STRINGS = DRAWN;

const PLUM = '#3A1A38'; const PLUM2 = '#5E3F5C'; const ROSE = '#E68CA5'; const ROSEL = '#F6C6D2'; const ROSED = '#A32A54'; const LILAC = '#EFE8F6';
const COP = '#C4703C'; const COPL = '#F0B78C'; const COPD = '#7A3A1B'; const WHITE = '#FFFDF8'; const EDGE = '#CDB9D3'; const LEAF = '#5C8A48'; const LEAFD = '#35602B';
const GLASS = '#EAF3F5'; const RIM = '#7C8FA0'; const WICK = '#DDB67F'; const WICKD = '#9A6F38'; const WOOD = '#D6A878'; const WOODD = '#8A5A31'; const SUN = '#F2C14E';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: PLUM, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: PLUM, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"${extra}>${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st,.${P}-mv{transform-box:fill-box;transform-origin:50% 100%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a stopper lifts, a flask is set down, a liquid rises
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-in .5s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const IN_KEY = { set: '0%{transform:translateY(-14px);opacity:.3}100%{transform:none;opacity:1}', rise: '0%{transform:scaleY(.2)}100%{transform:none}', turn: '0%{transform:rotate(-40deg) scale(.5)}100%{transform:none}' };
const KEYS = (P, kind) => `@keyframes ${P}-in{${IN_KEY[kind]}}@keyframes ${P}-steam{0%,100%{transform:none;opacity:.45}50%{transform:translateY(-9px) scaleX(1.12);opacity:.95}}@keyframes ${P}-drop{0%{transform:none;opacity:0}15%{opacity:1}80%{transform:translateY(40px);opacity:1}100%{transform:translateY(44px);opacity:0}}@keyframes ${P}-sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}}`;
const mv = (P, name, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${sec}s ease-in-out ${delay}s infinite"`;

// ── the distiller's bench ─────────────────────────────────────────────────
const defs = (P) => `<linearGradient id="${P}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F1FB"/><stop offset="1" stop-color="#ECE3F3"/></linearGradient><linearGradient id="${P}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8C4520"/><stop offset=".28" stop-color="${COPL}"/><stop offset=".55" stop-color="${COP}"/><stop offset="1" stop-color="#7F3C1A"/></linearGradient><linearGradient id="${P}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${COPL}"/><stop offset="1" stop-color="#9A4F27"/></linearGradient>`;
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + box(0, 0, 1200, H, `url(#${P}k)`) + art(c, line(`M0 ${H - 22}H1200`, WICK, 14) + span(0, 29).map((i) => petal(i * 41 + 14, H - 25 - (i % 3) * 4, (i * 67) % 180, i % 4 === 1 ? 'w' : 'r', 0.62)).join(''));
const title = (c, t, size) => mid(c, 600, 92, t.title, 1130, { size: size || (c.rtl ? 54 : 53), weight: 800 }) + mid(c, 600, 146, t.header, 1120, { size: 36, weight: 600, fill: ROSED });
const foot = (c, H, note) => mid(c, 600, H - 62, note, 1140, { size: 35, weight: 600, fill: PLUM2 });
const close = (css, P, kind) => `<style>${[...new Set(css)].join('')}${KEYS(P, kind)}${calm(P)}</style></svg>`;
const slab = (x, y, w, h, fill = WHITE, r = 14, st = EDGE) => box(x + 3, y + 6, w, h, '#8C7696', r, ' opacity=".2"') + box(x, y, w, h, fill, r, ` stroke="${st}" stroke-width="2.5"`);
const tile = (c, x, y, w, h, label, fill, size = 34) => art(c, slab(x, y, w, h, fill)) + mid(c, x + w / 2, y + 48, label, w - 16, { size, fill: PLUM2 });
// a petal of rose (r), of orange blossom (w) or a leaf (l)
function petal(x, y, a, kind = 'r', k = 1) { const [f, s] = { r: [ROSE, ROSED], w: [WHITE, '#B9A9C4'], l: [LEAF, LEAFD] }[kind]; return `<path transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${k})" d="M0 12C-15 6-15-12 0-15C15-12 15 6 0 12Z" fill="${f}" stroke="${s}" stroke-width="2" stroke-opacity=".55"/>`; }
const rose = (x, y, k = 1) => at(x, y, k, span(0, 4).map((i) => petal(Math.sin(i * 1.257) * 12, -Math.cos(i * 1.257) * 12, i * 72, 'r', 0.94)).join('') + dot(0, 0, 9, '#C24E74') + line('M-4 1C-3-6 5-6 4 1C3 5-2 5-1 1', ROSEL, 2.5));
const bloom = (x, y, k = 1) => at(x, y, k, span(0, 4).map((i) => petal(Math.sin(i * 1.257) * 13, -Math.cos(i * 1.257) * 13, i * 72, 'w', 0.9)).join('') + dot(0, 0, 6.5, SUN, ' stroke="#A87A1C" stroke-width="1.5"'));
const leaf = (x, y, k = 1) => at(x, y, k, `<path d="M-20 14C-22-10-2-22 22-20C22 4 6 20-20 14Z" fill="${LEAF}" stroke="${LEAFD}" stroke-width="2.5"/>` + line('M-18 13L10-9', WHITE, 2.5));
// a mound of petals and blossoms, always the same for the same numbers
const heap = (x, y, w, h, n, seed = 1) => span(0, n - 1).map((i) => { const u = ((i * 0.618 + seed * 0.37) % 1); const v = ((i * 0.414 + seed * 0.21) % 1); const px = (u - 0.5) * w; const top = h * (1 - (2 * (u - 0.5)) ** 2); const py = -v * top; return i % 9 === 4 ? bloom(x + px, y + py, 0.72) : petal(x + px, y + py, (i * 137 + seed * 50) % 360, i % 5 === 2 ? 'w' : i % 13 === 7 ? 'l' : 'r', 1); }).join('');
const basket = (x, y, k = 1, n = 46, seed = 1) => at(x, y, k, `<ellipse cx="0" cy="-60" rx="112" ry="20" fill="${WICKD}"/>` + heap(0, -58, 196, 66, n, seed) + `<path d="M-116-62C-108-18-92 0-70 2H70C92 0 108-18 116-62C70-42-70-42-116-62Z" fill="${WICK}" stroke="${WICKD}" stroke-width="3"/>` + line('M-108-40C-60-20 60-20 108-40M-98-22C-56-4 56-4 98-22', WICKD, 3, ' opacity=".7"') + line(span(-4, 4).map((i) => `M${i * 23} ${-46 + i * i * -0.6}L${i * 17} 0`).join(''), WICKD, 2.5, ' opacity=".55"'));
// a long-necked flask, its foot at y; stop: 'in' corked, 'up' the stopper lifted, '' none
const flask = (x, y, k, o = {}) => { const { liq = ROSE, col = ROSED, stop = 'in', tag = false, lev = 1, P = '' } = o; const cork = `<path d="M-9-93H9L7-80H-7Z" fill="${col}"/>${dot(0, -100, 9.5, col)}${dot(-3, -103, 3, WHITE, ' opacity=".7"')}`;
  return at(x, y, k, `<path d="M-7-86V-52C-30-46-34-28-32-14C-31-4-22 0-14 0H14C22 0 31-4 32-14C34-28 30-46 7-52V-86Z" fill="${GLASS}" stroke="${RIM}" stroke-width="3"/>` + (lev ? `<path d="M-31-26C-32-6-24-3-14-3H14C24-3 32-6 31-26C14-21-14-31-31-26Z" fill="${liq}" opacity=".92"/>` : '') + line('M-20-36C-24-30-25-24-24-17', WHITE, 4, ' opacity=".9"') + box(-11, -88, 22, 6, RIM, 3)
    + (stop === 'in' ? cork : stop === 'up' ? `<g transform="translate(23 -112) rotate(26) translate(0 92)">${cork}</g>` : '') + (tag ? line('M7-66L30-58', PLUM2, 2.5) + `<path d="M28-66L58-60L54-38L24-44Z" fill="${WHITE}" stroke="${PLUM2}" stroke-width="2.5"/>` + line('M32-56l18 4M31-49l12 3', PLUM2, 2.5) : ''), P ? ` class="${P}"` : ''); };
const curl = (x, y, k = 1, col = ROSE) => at(x, y, k, line('M0 0C-14-12 12-22-2-36C-14-48 8-54 4-66', col, 5) + line('M14-6C6-16 24-26 14-38', col, 3.5, ' opacity=".7"'));
// a flask tipped over, its liquid on the table
const spill = (x, y, k = 1) => at(x, y, k, `<ellipse cx="24" cy="3" rx="24" ry="5.5" fill="${ROSE}" opacity=".85"/>` + `<g transform="translate(-26 -13) rotate(80) scale(.52)">${flask(0, 0, 1, { stop: '', lev: 0 })}</g>` + dot(47, 3, 3.4, ROSE));
const puff = (x, y, k = 1) => at(x, y, k, line('M-6 4C-16-6 6-14-4-26M8 2C0-8 18-14 9-25', PLUM2, 3.6, ' stroke-dasharray="1 7"'));
// the copper still: stove, boiler, domed head, neck, cooling basin, spout
const still = (P, x, y, k = 1, live = true) => at(x, y, k,
  box(-92, -46, 184, 46, '#8B6B7E', 8) + box(-92, -52, 184, 12, '#A98A9C', 5) + box(-40, -34, 80, 34, PLUM, 8) + `<path d="M-24 0C-26-14-14-16-14-28C-4-22-2-14 0-8C4-16 8-20 8-28C20-20 26-12 22 0Z" fill="${SUN}"/><path d="M-10 0C-10-8-2-10 0-16C6-10 10-6 9 0Z" fill="#E2703A"/>`
  + `<path d="M-70-190C-112-168-120-92-84-52H84C120-92 112-168 70-190Z" fill="url(#${P}c)" stroke="${COPD}" stroke-width="3"/>` + line('M-104-120C-60-108 60-108 104-120', COPD, 3, ' opacity=".55"') + span(-4, 4).map((i) => dot(i * 23, -111 - i * i * 0.5, 2.6, COPD)).join('') + line('M-82-150C-90-126-90-100-78-78', '#FBE0C8', 7, ' opacity=".75"')
  + box(-76, -204, 152, 18, `url(#${P}c)`, 7, ` stroke="${COPD}" stroke-width="2.5"`)
  + `<path d="M-62-204C-78-262-40-306 4-306C52-306 74-262 62-204Z" fill="url(#${P}c)" stroke="${COPD}" stroke-width="3"/>` + line('M-46-228C-50-258-32-282-8-290', '#FBE0C8', 6, ' opacity=".75"')
  // the long neck goes down into the basin
  + `<path d="M34-296C96-336 150-318 250-196L230-178C146-276 104-292 58-262Z" fill="url(#${P}n)" stroke="${COPD}" stroke-width="3"/>` + dot(4, -312, 9, COP, ` stroke="${COPD}" stroke-width="3"`)
  + box(186, -200, 150, 150, '#B9805A', 10, ` stroke="${WOODD}" stroke-width="3"`) + line('M211-198V-52M236-198V-52M261-198V-52M286-198V-52M311-198V-52', WOODD, 2.5, ' opacity=".6"') + box(180, -176, 162, 11, COPD, 5) + box(180, -86, 162, 11, COPD, 5) + `<ellipse cx="261" cy="-200" rx="75" ry="13" fill="#A9CFDB" stroke="${WOODD}" stroke-width="3"/>` + line('M226-201q12-5 24 0t24 0', WHITE, 3)
  + `<path d="M334-106H374C384-106 386-100 386-90V-82H374V-92H334Z" fill="url(#${P}n)" stroke="${COPD}" stroke-width="2.5"/>` + box(200, -50, 24, 50, WOODD, 3) + box(300, -50, 24, 50, WOODD, 3)
  + (live ? `<g${mv(P, 'drop', 2.6)}><path d="M380-76C373-66 374-60 380-60C386-60 387-66 380-76Z" fill="${ROSED}"/></g>` : ''));
const table = (y, x0 = 0, x1 = 1200) => box(x0, y, x1 - x0, 16, WOOD, 3, ` stroke="${WOODD}" stroke-width="2.5"`) + box(x0 + 14, y + 16, x1 - x0 - 28, 8, WOODD, 3, ' opacity=".55"');
const lines = (c, x, y, L, w, lh, o) => L.map((s, i) => mid(c, x, y + i * lh, s, w, o)).join('');
const legend = (c, items, X, y, w, size = 36) => items.map(([d, label], i) => art(c, d(X[i], y)) + say(c, X[i] + 38, y, label, w[i], { size })).join('');

// the words beside the big number, singular or plural
const unit = (on, c, t, KS, l, w) => { const one = (n) => (l === 'ar' ? false : l === 'fr' ? n < 2 : n === 1); const T = (L) => say(c, 600, 249, L[0], w, { size: 42 }) + say(c, 600, 303, L[1], w, { size: 42 }); if (!t.unit1) return T(t.unit); return on(KS.filter(one), T(t.unit1)) + on(KS.filter((n) => !one(n)), T(t.unit)); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'al0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}</defs>` + box(0, 0, 1200, H, `url(#${P}k)`);
  const a = `<ellipse cx="996" cy="330" rx="200" ry="246" fill="#E4D6EE" opacity=".7"/>` + box(0, 612, 1200, 58, '#D9C6E2') + table(596, 742, 1200)
    + `<g${mv(P, 'steam', 5)}>${curl(842, 288, 1.35)}</g><g${mv(P, 'steam', 6, -2)}>${curl(884, 268, 1.05, '#C9A6D4')}</g><g${mv(P, 'steam', 6, -3)}>${curl(1136, 480, 0.8)}</g>`
    + still(P, 834, 596, 0.82) + flask(1145, 596, 0.76, { stop: '', lev: 1 })
    + basket(1010, 664, 0.86, 52, 3) + basket(800, 664, 0.6, 40, 2)
    + span(0, 13).map((i) => petal(50 + i * 50, 640 + (i % 3) * 9, (i * 77) % 360, i % 4 === 2 ? 'w' : 'r', 0.9)).join('');
  s += art(c, a) + say(c, 56, 96, t.eyebrow, 700, { size: 33, fill: ROSED });
  const two = t.title.length === 2;
  t.title.forEach((l, i) => { s += say(c, 52, (two ? 232 : 196) + i * (two ? 118 : 105), l, 760, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 486, t.subtitle[0], 680, { size: 40 }) + say(c, 56, 538, t.subtitle[1], 680, { size: 40, fill: ROSED }) + say(c, 56, 592, 'symloop.com', 300, { size: 31, fill: PLUM2 });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 100%}${KEYS(P, 'set')}${calm(P)}</style></svg>`;
}

// ── 1. a cabinet of twelve places ─────────────────────────────────────────
export function gens(t, rtl, k0 = GENS_DEF) {
  const c = ctx(rtl); const P = 'al1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const y0 = 300; const CH = 152; const yK = y0 + 4 * CH + 74; const y1 = yK + 40; const y2 = y1 + 168; const H = y2 + 296 + 104;
  let s = head(c, t, H, P) + title(c, t);
  // the name of the person stands on a paper label above the cabinet
  s += art(c, slab(150, 178, 900, 84, WHITE, 42, COP));
  GENS.forEach((k) => { s += on(k, mid(c, 600, 236, GN[l][k], 840, { size: 48, weight: 800, fill: ROSED })); });
  s += art(c, box(30, y0 - 18, 1140, 4 * CH + 28, WOOD, 14, ` stroke="${WOODD}" stroke-width="4"`));
  const cell = (i) => [44 + (i % 3) * 374, y0 - 4 + Math.floor(i / 3) * CH];
  const SET = { s: (x, y) => box(x, y, 364, CH - 8, WHITE, 8, ` stroke="${WOODD}" stroke-width="2.5"`) + `<g class="${P}-st">${flask(x + 56, y + 134, 0.86, { stop: 'up' })}</g>` + curl(x + 50, y + 56, 0.62),
    r: (x, y) => box(x, y, 364, CH - 8, '#EADFF1', 8, ` stroke="${WOODD}" stroke-width="2.5"`) + `<g class="${P}-st">${flask(x + 50, y + 134, 0.98, { liq: '#BFA3CF', col: PLUM, tag: true })}</g>`,
    k: (x, y) => box(x, y, 364, CH - 8, '#E7C296', 8, ` stroke="${WOODD}" stroke-width="2.5"`) + box(x + 9, y + 9, 346, CH - 26, 'none', 6, ` stroke="${WOODD}" stroke-width="2" opacity=".5"`) + `<g class="${P}-st">${box(x + 34, y + 62, 48, 20, COP, 9, ` stroke="${COPD}" stroke-width="2.5"`)}${dot(x + 58, y + 72, 5, COPD)}</g>` };
  PIECES.forEach((p, i) => { const [x, y] = cell(i); ['s', 'r', 'k'].forEach((q) => { const L = GENS.filter((k) => partage(k).rows[i] === q); if (!L.length) return; s += L.length === GENS.length ? `<g data-all="${q}">${art(c, SET[q](x, y).replaceAll(` class="${P}-st"`, ''))}</g>` : on(L, art(c, SET[q](x, y)), ` data-${q}="${p}"`); });
    const T = PL[l][p]; T.forEach((w, j) => { s += say(c, x + 116, y + 84 + (j - (T.length - 1) / 2) * 44, w, 246, { size: l === 'ar' ? 38 : 35 }); }); });
  s += legend(c, [[(x, y) => flask(x, y + 8, 0.44, { stop: 'up' }), t.key[0]], [(x, y) => flask(x - 6, y + 8, 0.46, { liq: '#BFA3CF', col: PLUM, tag: true }), t.key[1]], [(x, y) => box(x - 24, y - 26, 48, 32, '#E7C296', 5, ` stroke="${WOODD}" stroke-width="2.5"`) + box(x - 10, y - 15, 20, 10, COP, 5), t.key[2]]], { fr: [180, 430, 880], en: [180, 430, 860], ar: [220, 480, 840] }[l], yK, [190, 380, 180]);
  [['s', '#FBE3EA', ROSED], ['r', '#E9DDF1', PLUM], ['k', '#F3DBBD', COPD]].forEach(([q, fill, col], i) => { const x = 48 + i * 374; s += tile(c, x, y1, 356, 150, t.box[i], fill); GENS.forEach((k) => { s += on(k, num(c, x + 178, y1 + 128, partage(k)[q].length, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${partage(k)[q].length}"`); }); });
  s += art(c, slab(48, y2, 1104, 280, WHITE)) + mid(c, 600, y2 + 50, t.say, 1000, { size: 35, fill: ROSED });
  GENS.forEach((k) => { const L = wrap(SAY[l][k], l === 'ar' ? 58 : 51); s += on(k, lines(c, 600, y2 + 110 + (4 - L.length) * 24, L, 1070, 48, { size: 38 }), ` data-say="${k}:${L.length}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'set');
}

// ── 2. seven large flasks, thirty small ones ──────────────────────────────
export function pertes(t, rtl, s0 = HA_DEF) {
  const c = ctx(rtl); const P = 'al2'; const css = [base(P)]; const Q = states(HA).map((q) => ({ q, r: pertesOf(q) })); const on = toggler(P, css, s0, HA); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yS = 400; const y0 = 470; const RH = 74; const yP = y0 + 7 * RH + 62; const yK = yP + 288; const y1 = yK + 42; const H = y1 + 150 + 112;
  let s = head(c, t, H, P) + title(c, t) + art(c, table(yS));
  const COLS = [ROSED, COPD, '#6B4C9A', LEAFD, '#2F6F86', PLUM, '#B07A12']; const LIQ = [ROSE, COPL, '#B7A0DA', '#A9C795', '#9CCBDA', '#A98AA8', '#EBCB74'];
  const tag = (x, y, n) => art(c, dot(x, y, 22, PLUM)) + num(c, x, y + 12, n, { size: 33, anchor: 'middle', fill: WHITE });
  HA.forEach((k, i) => { const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const x = 114 + i * 162; const y = y0 + i * RH;
    const o = { liq: LIQ[i], col: COLS[i] };
    s += on(yes, art(c, `<g class="${P}-st">${flask(x, yS, 1.62, o)}</g>`), ` data-on="${k}"`) + on(no, art(c, `<g${mv(P, 'steam', 5, -i * 0.7)}>${curl(x - 4, yS - 148, 0.78, LIQ[i])}</g>` + flask(x, yS, 1.62, { ...o, stop: 'up', lev: 0 })), ` data-off="${k}"`) + tag(x, yS - 40, i + 1);
    s += art(c, slab(48, y, 1104, RH - 12, i % 2 ? '#F9F1F6' : WHITE, 10)) + tag(86, y + 31, i + 1) + say(c, 124, y + 44, HN[l][k], 800, { size: 36 });
    s += on(yes, art(c, flask(1120, y + 54, 0.42, o)) + say(c, 1092, y + 44, t.on, 200, { size: 35, anchor: 'end', fill: LEAFD })) + on(no, art(c, flask(1116, y + 55, 0.38, { ...o, stop: 'up', lev: 0 })) + say(c, 1092, y + 44, t.off, 200, { size: 35, anchor: 'end', fill: ROSED })); });
  s += mid(c, 600, yP - 6, t.people, 1100, { size: 37 }) + art(c, slab(48, yP + 14, 1104, 214, WHITE, 14));
  const SIGN = { ferme: (x, y) => flask(x, y + 24, 0.5, {}), ouvert: (x, y) => spill(x, y + 20, 0.96), rien: (x, y) => puff(x, y + 16, 1.15) }; const G = {};
  INCIDENTS.forEach((p, i) => { const x = 104 + (i % 10) * 110; const y = yP + 52 + Math.floor(i / 10) * 66; Object.keys(SIGN).forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = k + (p.need || []).join(); (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, k }).inner += SIGN[k](x, y); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += g.list.length === Q.length ? `<g data-all="${g.n}">${art(c, g.inner)}</g>` : on(g.list, art(c, g.inner), ` data-${g.k}="${g.n}"`); });
  s += legend(c, [[(x, y) => SIGN.ferme(x, y - 12), t.key[0]], [(x, y) => SIGN.ouvert(x - 16, y - 14), t.key[1]], [(x, y) => SIGN.rien(x, y - 10), t.key[2]]], { fr: [130, 380, 610], en: [180, 430, 670], ar: [190, 450, 710] }[l], yK, [180, 180, 500]);
  [['ferme', '#E2EFDB', LEAFD], ['ouvert', '#FBE3EA', ROSED], ['rien', '#E9DDF1', PLUM]].forEach(([k, fill, col], i) => { const x = 48 + i * 374; s += tile(c, x, y1, 356, 150, t.box[i], fill); const V = [...new Set(Q.map((z) => z.r[k]))]; V.forEach((n) => { const g = num(c, x + 178, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }); s += V.length === 1 ? g : on(when((z) => z.r[k] === n), g, ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'set');
}

// ── 3. twenty-four signs left by twenty-four people ───────────────────────
export function silence(t, rtl, v0 = SI.def) {
  const c = ctx(rtl); const P = 'al3'; const css = [base(P)]; const KS = span(SI.min, SI.max); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const y0 = 390; const CH = 128; const yK = y0 + 3 * CH + 62; const y1 = yK + 96; const y2 = y1 + 168; const y3 = y2 + 168; const H = y3 + 226 + 104;
  let s = head(c, t, H, P) + title(c, t);
  // the basket receives the petals: the more people, the higher the heap
  s += art(c, basket(196, 356, 0.98, 14, 4));
  [6, 12, 18, 24].forEach((m) => { s += on(KS.filter((v) => v >= m), art(c, `<g class="${P}-st">${heap(196, 296 - m * 1.2, 190 - m * 3, 44, 12, m)}</g>`), ` data-heap="${m}"`); });
  s += unit(on, c, t, KS, l, 560);
  s += art(c, slab(48, y0 - 6, 1104, 3 * CH + 12, WHITE));
  const drop = (x, y, k) => at(x, y, k, petal(0, 0, 40, 'r', 1.35)) + line(`M${r1(x - 21 * k)} ${r1(y + 19 * k)}L${r1(x + 21 * k)} ${r1(y - 19 * k)}`, PLUM, 5);
  const SIGN = { b: (x, y, k = 1) => rose(x, y, 1.02 * k), e: (x, y, k = 1) => bloom(x, y, 1.08 * k), u: (x, y, k = 1) => drop(x, y, 1.05 * k), m: (x, y, k = 1) => leaf(x, y, 1.05 * k), d: (x, y, k = 1) => flask(x, y + 27 * k, 0.5 * k, { liq: '#9CCBDA', col: '#2F6F86' }) };
  const mini = (x, y, k = 1) => at(x, y, k, `<path d="M-15 14C-21 4-18-8-10-12H10C18-8 21 4 15 14Z" fill="${COP}" stroke="${COPD}" stroke-width="3"/><path d="M-9-12C-11-24 9-26 9-12Z" fill="${COP}" stroke="${COPD}" stroke-width="3"/>` + line('M6-21C18-28 26-18 28 0', COPD, 5));
  CLIENTS.forEach((p, i) => { const x = 117 + (i % 8) * 138; const y = y0 + 58 + Math.floor(i / 8) * CH; s += on(KS.filter((v) => v <= i), art(c, dot(x, y, 30, 'none', ` stroke="${EDGE}" stroke-width="3.5" stroke-dasharray="6 8"`)), ` data-no="${i + 1}"`);
    s += on(KS.filter((v) => v > i), art(c, `<g class="${P}-st">${SIGN[p.k](p.able ? x - 22 : x, y)}</g>` + (p.able ? mini(x + 34, y + 6, 1.1) : '')), ` data-yes="${p.k}${p.f || ''}${p.able ? ':able' : ''}"`); });
  const LX = { fr: [90, 440, 846], en: [90, 440, 822], ar: [100, 450, 830] }[l]; const LW = [330, 360, 330];
  s += legend(c, ['b', 'e', 'd'].map((k, i) => [(x, y) => SIGN[k](x, y - 12, 0.8), t.key[i]]), LX, yK, LW, 34) + legend(c, [[(x, y) => SIGN.u(x, y - 12, 0.8), t.key[3]], [(x, y) => SIGN.m(x, y - 12, 0.8), t.key[4]], [(x, y) => mini(x - 4, y - 10, 0.9), t.key[5]]], LX, yK + 58, LW, 34);
  const F = [['besoin', '#FBE3EA', ROSED], ['ailleurs', '#F7F3E6', COPD], ['autre', '#DFEDF2', '#24586B']];
  F.forEach(([k, fill], i) => { s += tile(c, 48 + i * 374, y1, 356, 150, t.box[i], fill); });
  s += tile(c, 48, y2, 543, 150, t.box[3], '#F3DBBD') + tile(c, 609, y2, 543, 150, t.box[4], '#E2EFDB');
  s += art(c, slab(48, y3, 1104, 210, WHITE) + mini(110, y3 + 50, 1.2)) + say(c, 160, y3 + 58, t.able[0], 960, { size: 36 }) + mid(c, 319, y3 + 178, t.able[1], 530, { size: 34, fill: PLUM2 }) + mid(c, 880, y3 + 178, t.able[2], 530, { size: 34, fill: PLUM2 }) + num(c, 880, y3 + 132, 0, { size: 62, anchor: 'middle', fill: LEAFD });
  KS.forEach((n) => { const q = silenceOf(n); s += on(n, num(c, 576, 300, n, { size: 124, anchor: 'end', fill: ROSED }) + F.map(([k, , col], i) => num(c, 48 + i * 374 + 178, y1 + 128, q[k], { size: 74, anchor: 'middle', fill: col })).join('') + num(c, 319, y2 + 128, q.moins, { size: 74, anchor: 'middle', fill: COPD }) + num(c, 880, y2 + 128, q.plus, { size: 74, anchor: 'middle', fill: LEAFD }) + num(c, 319, y3 + 132, q.able, { size: 62, anchor: 'middle', fill: ROSED }), ` data-c="${[q.besoin, q.ailleurs, q.autre, q.moins, q.plus, q.able].join(':')}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'turn');
}

// ── 4. eight flasks, on one side or the other ─────────────────────────────
export function lieu(t, rtl, s0 = IG_DEF) {
  const c = ctx(rtl); const P = 'al4'; const css = [base(P)]; const Q = states(IG).map((q) => ({ q, r: lieuOf(q) })); const on = toggler(P, css, s0, IG); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yS = 440; const y0 = 548; const RH = 118; const y1 = y0 + 8 * RH + 14; const H = y1 + 2 * 168 + 100;
  let s = head(c, t, H, P) + title(c, t);
  s += art(c, table(yS) + `<g${mv(P, 'steam', 5)}>${curl(150, yS - 262, 0.9)}</g>` + still(P, 150, yS, 0.78) + flask(449, yS, 0.62, { stop: '' })
    // the basket that is carried away, with its small flask
    + line(`M914 ${yS - 66}C924 ${yS - 236} 1106 ${yS - 236} 1116 ${yS - 66}`, WICKD, 11) + line(`M914 ${yS - 66}C924 ${yS - 236} 1106 ${yS - 236} 1116 ${yS - 66}`, WICK, 6) + flask(1015, yS - 30, 1.05, {}) + basket(1015, yS, 0.94, 22, 5));
  s += say(c, 48, yS + 78, t.side[0], 400, { size: 42, weight: 800, fill: COPD }) + say(c, 1152, yS + 78, t.side[1], 400, { size: 42, weight: 800, fill: ROSED, anchor: 'end' });
  const GC = { sp: ROSED, ss: LEAFD, cp: LEAFD, cs: PLUM2 };
  IG.forEach((k, i) => { const y = y0 + i * RH; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const sec = SECRET.includes(k) ? 's' : 'c'; const o = sec === 's' ? { liq: COPL, col: COPD } : { liq: '#9CCBDA', col: '#2F6F86' };
    const ghost = (x) => box(x - 34, y + 14, 68, RH - 40, 'none', 12, ` stroke="${EDGE}" stroke-width="3.5" stroke-dasharray="7 8"`);
    s += art(c, slab(48, y, 1104, RH - 14, i % 2 ? '#F9F1F6' : WHITE) + line(`M168 ${y + 14}V${y + RH - 28}M1032 ${y + 14}V${y + RH - 28}`, EDGE, 2.5));
    s += mid(c, 600, y + 46, IN[l][k], 830, { size: 38 });
    s += on(yes, art(c, ghost(108) + `<g class="${P}-st">${flask(1092, y + 92, 0.8, { ...o, stop: sec === 's' ? 'up' : 'in' })}</g>`) + mid(c, 600, y + 88, t.state[`${sec}p`], 830, { size: 34, weight: 600, fill: GC[`${sec}p`] }), ` data-tel="${k}"`);
    s += on(no, art(c, ghost(1092) + `<g class="${P}-st">${flask(108, y + 92, 0.8, o)}</g>`) + mid(c, 600, y + 88, t.state[`${sec}s`], 830, { size: 34, weight: 600, fill: GC[`${sec}s`] }), ` data-srv="${k}"`); });
  [['lu', '#E9DDF1', PLUM], ['garder', '#FBE3EA', ROSED], ['seul', '#E2EFDB', LEAFD], ['appels', '#DFEDF2', '#24586B']].forEach(([k, fill, col], i) => { const x = 48 + (i % 2) * 561; const y = y1 + Math.floor(i / 2) * 168; s += tile(c, x, y, 543, 150, t.box[i], fill); [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 271, y + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'set');
}

// ── 5. eighteen glass columns ─────────────────────────────────────────────
export function mois(t, rtl, v0 = MO.def) {
  const c = ctx(rtl); const P = 'al5'; const css = [base(P)]; const KS = span(MO.min, MO.max); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const yT = 420; const HH = 560; const yB = yT + HH; const Y = (n) => yB - (n / 440) * HH; const X = (m) => 128 + (m - 1) * 58; const yK = yB + 166; const y1 = yK + 42; const y2 = y1 + 168; const H = y2 + 2 * 92 + 116;
  let s = head(c, t, H, P) + title(c, t);
  s += art(c, basket(180, 372, 0.8, 40, 6) + flask(1090, 372, 1.1, { stop: 'up' }) + `<g${mv(P, 'steam', 5)}>${curl(1084, 268, 0.9)}</g>` + slab(48, yT - 34, 1104, HH + 144, WHITE));
  s += unit(on, c, t, KS, l, 440);
  // each column: glass, then the liquid of its month once it is reached
  s += art(c, KS.map((m) => `<path d="M${X(m) - 20} ${yT}V${yB - 12}q0 12 12 12H${X(m) + 8}q12 0 12-12V${yT}" fill="${GLASS}" stroke="#B9C6D0" stroke-width="2.5"/>`).join(''));
  KS.forEach((m) => { const q = moisOf(m); const y = Y(q.cache); s += on(KS.filter((v) => v >= m), art(c, `<g class="${P}-st"><path d="M${X(m) - 17} ${r1(y)}q9-5 17 0t17 0V${yB - 12}q0 9-9 9H${X(m) - 8}q-9 0-9-9Z" fill="${m % 2 ? ROSE : '#DE7C98'}"/></g>`), ` data-col="${m}:${q.cache}"`); });
  // what everybody sees: a flat band of blossoms; the dotted line: a stop at month 6
  s += art(c, line(`M${X(1) - 24} ${r1(Y(VU))}H${X(18) + 24}`, PLUM, 7) + line(`M${X(6)} ${r1(Y(arret(6)))}H${X(18) + 24}`, COPD, 6, ' stroke-dasharray="3 13"'));
  s += art(c, line(span(1, 18).map((m) => `M${X(m)} ${yB + 8}v8`).join(''), PLUM2, 3)) + [1, 3, 6, 9, 12, 15, 18].map((m) => num(c, X(m), yB + 50, m, { size: 35, anchor: 'middle' })).join('') + mid(c, 600, yB + 96, t.axis, 1000, { size: 35, fill: PLUM2 });
  s += legend(c, [[(x, y) => line(`M${x - 24} ${y - 11}h48`, PLUM, 7), t.key[0]], [(x, y) => box(x - 20, y - 28, 40, 34, ROSE, 6), t.key[1]], [(x, y) => line(`M${x - 24} ${y - 11}h50`, COPD, 6, ' stroke-dasharray="3 13"'), t.key[2]]], { fr: [120, 530, 830], en: [120, 540, 830], ar: [130, 480, 740] }[l], yK, [330, 240, 380]);
  [['#EFE8F6', PLUM], ['#FBE3EA', ROSED], ['#F3DBBD', COPD]].forEach(([fill], i) => { s += tile(c, 48 + i * 374, y1, 356, 150, t.box[i], fill); });
  t.part.forEach((w, i) => { const x = 48 + (i % 2) * 561; const y = y2 + Math.floor(i / 2) * 92; s += art(c, slab(x, y, 543, 78, i % 3 ? '#F9F1F6' : WHITE, 10)) + say(c, x + 24, y + 51, w, 420, { size: 35 }); });
  s += num(c, 226, y1 + 128, VU, { size: 74, anchor: 'middle' });
  KS.forEach((m) => { const q = moisOf(m); s += on(m, art(c, `<path d="M${X(m)} ${yT - 4}l-15-22h30z" fill="${ROSED}"/>`) + num(c, 576, 300, m, { size: 124, anchor: 'end', fill: ROSED }) + num(c, 600, y1 + 128, q.cache, { size: 74, anchor: 'middle', fill: ROSED }) + num(c, 974, y1 + 128, arret(m), { size: 74, anchor: 'middle', fill: COPD }) + [q.part, q.regle, q.plainte, q.retour].map((v, i) => num(c, 48 + (i % 2) * 561 + 520, y2 + Math.floor(i / 2) * 92 + 55, v, { size: 46, anchor: 'end', fill: ROSED })).join(''), ` data-c="${[q.cache, arret(m), q.part, q.regle, q.plainte, q.retour].join(':')}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'rise');
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const gensControls = choice('gens', GENS, GENS_DEF);
export const pertesControls = toggles('pertes', HA, HA_DEF);
export const silenceControls = range('silence', SI);
export const lieuControls = toggles('lieu', IG, IG_DEF);
export const moisControls = range('mois', MO);
