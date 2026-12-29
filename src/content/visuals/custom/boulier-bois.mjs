// Bespoke animated figures for the 2027 post "Créer un simulateur en ligne" (the calculator of a tile shop, from the first question to the
// request that reaches the company).
// One world: a wooden school counting frame on a sage-green felt cloth. Turned beech posts and beams with brass corner screws, brass rods,
// lacquered beads, brass clips, and small cream cards tied to the rods by a thread. One bead is one box, one job or one fact, so that every
// number can be counted on the drawing.
//  coverArt():    the cover; the frame stands beside the title, never behind it.
//  questions():   reader-driven toggles (data-t-...: questions): seven question cards, thirty certain boxes, one long rod with two clips.
//  largeur():     reader-driven range (data-v, per cent on each side): twenty past jobs placed by their gap, two clips, one counting rod.
//  arrondi():     reader-driven choice (data-choice, places to round): one rod for each room, one rod for the total.
//  telephone():   reader-driven choice (data-choice, moments): two frames, what the visitor has seen, what the salesperson receives.
//  garder():      reader-driven choice (data-choice, what is saved): the number shown at the counter, eight questions answered or not.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: a counted bead has a cream stripe, a possible one has two notches, one left aside is bare wood, a missing one is a
// dashed outline, and the side of the rod says the same thing. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. Threads and rods are drawn before the
// words, and no word is ever placed on a bead or a rod.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, m2, QU, QU_DEF, QN, questions as questionsOf, CHANTIERS, HORS, LA, ecart, largeur as largeurOf, AR, AR_DEF, AN, AIRES, arrondi as arrondiOf,
  TE, TE_DEF, TN, VU, RECU, VN, RN, telephone as telephoneOf, GA, GA_DEF, GN, CO, CN, comptoir,
} from './boulier-bois-strings.mjs';

export const STRINGS = DRAWN;

const FELT = '#B9CDAE'; const FELT2 = '#A8BE9C'; const CREAM = '#FCF5E3'; const INK = '#2B1A0E'; const SOFT = '#4E3825'; const TOMATO = '#8F2317'; const BLUE = '#1E4875';
const BEECH = '#E2C196'; const BEECH2 = '#C89D68'; const BEECH3 = '#A87B48'; const BRASS = '#D0A347'; const BRASS2 = '#8D6724'; const RED = '#C9402F'; const RED2 = '#97281A'; const NAVY = '#2F639B'; const NAVY2 = '#1D4573'; const MUST = '#E0AC2B'; const MUST2 = '#A97A12';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = CREAM, ...q } = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = CREAM, ...q } = { size: 40, weight: 800, fill: INK, ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const use = (id, x, y, k = 1) => `<use href="#${id}"${k === 1 ? ` x="${r1(x)}" y="${r1(y)}"` : ` transform="translate(${r1(x)} ${r1(y)}) scale(${k})"`}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-sl,svg .${P}-sw{animation:none !important}svg .${P}-f,svg .${P}-tr{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}.${P}-tr{transition:transform .5s cubic-bezier(.3,1.15,.5,1)}div>svg .${P}-hid{opacity:0}.${P}-sw,.${P}-mv{transform-box:fill-box;transform-origin:50% 0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a bead slides along its rod, a card swings on its thread
const replay = (P, R, k, inner) => ['sl', 'sw'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .5s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
// something that stays on the drawing and slides to another place: f(state) is the distance from its place in the default state
const mover = (P, css, sel, L, def) => { let n = 0; return (f, inner) => { n += 1; const k = `${P}-m${n}`; L.filter((v) => r1(f(v)) !== r1(f(def))).forEach((v) => css.push(`div[${sel}="${v}"]>svg .${k}{transform:translateX(${r1(f(v) - f(def))}px)}`)); return `<g class="${P}-tr ${k}">${inner}</g>`; }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-sl{0%{transform:translateX(70px)}70%{transform:translateX(-5px)}100%{transform:none}}@keyframes ${P}-sw{0%{transform:rotate(5deg)}45%{transform:rotate(-3deg)}75%{transform:rotate(1.4deg)}100%{transform:none}}@keyframes ${P}-idle{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}`;
const counts = (L, f) => [...new Set(L.map(f))];

// ── the counting frame ────────────────────────────────────────────────────
// a lacquered bead seen from the side, threaded on a rod that runs from left to right: 28 wide, 52 high, centred on 0 0
const lacquer = (id, col, dark, mark) => `<g id="${id}">${oval(0, 0, 13, 26, col, ` stroke="${dark}" stroke-width="2"`)}<path d="M3-25A13 26 0 0 1 3 25A17 34 0 0 0 3-25Z" fill="${dark}"/>${mark}<ellipse cx="-6" cy="-12" rx="2.4" ry="5" fill="#FFF" opacity=".8"/></g>`;
const STRIPE = `<path d="M0-24.5V24.5" stroke="${CREAM}" stroke-width="4" fill="none"/>`;
const NOTCH = `<path d="M-6-25L0-14L6-25ZM-6 25L0 14L6 25Z" fill="${INK}"/>`;
const defs = (P, extra = '') => `<defs>${lacquer(`${P}r`, RED, RED2, STRIPE)}${lacquer(`${P}b`, NAVY, NAVY2, STRIPE)}${lacquer(`${P}m`, MUST, MUST2, NOTCH)}<g id="${P}p">${oval(0, 0, 13, 26, '#F1E1C4', ` stroke="${BEECH3}" stroke-width="2"`)}<path d="M4-24A13 26 0 0 1 4 24A17 34 0 0 0 4-24Z" fill="${BEECH2}"/></g><g id="${P}g">${oval(0, 0, 12, 25, CREAM, ` stroke="${TOMATO}" stroke-width="3" stroke-dasharray="7 5"`)}</g><g id="${P}s"><circle r="10" fill="${BRASS}" stroke="${BRASS2}" stroke-width="2"/><path d="M-6-3L6 3" stroke="${BRASS2}" stroke-width="3" stroke-linecap="round"/></g><pattern id="${P}w" width="46" height="38" patternUnits="userSpaceOnUse"><path d="M6 8l9 4M30 22l8-5M14 30l7 2M38 4l3 6" stroke="${FELT2}" stroke-width="2" stroke-linecap="round" fill="none"/></pattern>${extra}</defs>`;
const rod = (x1, x2, y) => line(`M${r1(x1)} ${r1(y)}H${r1(x2)}`, BRASS2, 9) + line(`M${r1(x1)} ${r1(y - 1.5)}H${r1(x2)}`, '#EBCB7C', 3);
const vrod = (x, y1, y2) => line(`M${r1(x)} ${r1(y1)}V${r1(y2)}`, BRASS2, 9) + line(`M${r1(x - 1.5)} ${r1(y1)}V${r1(y2)}`, '#EBCB7C', 3);
// a turned post: three rings near each end and one in the middle
const post = (x, y, h) => box(x - 17, y, 34, h, BEECH, 12) + box(x + 5, y + 4, 8, h - 8, BEECH2, 4) + [26, 38, h / 2 - 6, h / 2 + 6, h - 38, h - 26].map((d) => line(`M${x - 16} ${r1(y + d)}Q${x} ${r1(y + d + 5)} ${x + 16} ${r1(y + d)}`, BEECH3, 2.5)).join('');
const beam = (P, x, y, w, h = 44) => box(x, y, w, h, BEECH, 16) + box(x + 8, y + h - 12, w - 16, 6, BEECH2, 3) + use(`${P}s`, x + 26, y + h / 2) + use(`${P}s`, x + w - 26, y + h / 2);
// x, y, w and h are the outside of the frame; rods is the list of the heights of the rods, middle posts can be added
const frame = (P, x, y, w, h, rods, o = {}) => { const { top = 44, bottom = 44, posts = [] } = o; return box(x + 8, y + 14, w - 4, h, '#7F9A74', 20, ' opacity=".55"') + box(x + 20, y + 20, w - 40, h - 40, FELT2) + rods.map((q) => rod(x + 30, x + w - 30, q)).join('') + [x + 30, ...posts, x + w - 30].map((q) => post(q, y + 20, h - 40)).join('') + beam(P, x, y, w, top) + beam(P, x, y + h - bottom, w, bottom); };
// a cream card; the thread goes up to its rod or beam
const card = (x, y, w, h, thread = 0) => (thread ? line(`M${r1(x + w / 2)} ${r1(y + 9)}V${r1(y - thread)}`, SOFT, 2.5) : '') + box(x + 3, y + 5, w, h, '#5E7753', 9, ' opacity=".45"') + box(x, y, w, h, CREAM, 9, ` stroke="${BEECH3}" stroke-width="2"`) + (thread ? `<circle cx="${r1(x + w / 2)}" cy="${r1(y + 10)}" r="4.5" fill="${FELT2}" stroke="${BEECH3}" stroke-width="2"/>` : '');
const clip = (h) => box(-5, -h / 2, 10, h, BRASS, 4, ` stroke="${BRASS2}" stroke-width="2"`) + box(-11, -h / 2 - 12, 22, 18, BRASS, 6, ` stroke="${BRASS2}" stroke-width="2"`) + box(-11, h / 2 - 6, 22, 18, BRASS, 6, ` stroke="${BRASS2}" stroke-width="2"`);

// ── the page around the picture ───────────────────────────────────────────
const sheet = (P, H, t, extra) => open(H, t.title, t.alt) + defs(P, extra) + box(0, 0, 1200, H, FELT) + box(0, 0, 1200, H, `url(#${P}w)`) + box(9, 9, 1182, H - 18, 'none', 14, ` stroke="${BEECH3}" stroke-width="3" stroke-dasharray="16 10"`);
// the title is a card tied to a beech beam by two threads
const title = (c, P, t, size) => art(c, beam(P, 40, 26, 1120, 40) + line('M190 60V92M1010 60V92', SOFT, 3) + box(83, 91, 1040, 134, '#5E7753', 12, ' opacity=".45"') + box(80, 84, 1040, 134, CREAM, 12, ` stroke="${BEECH3}" stroke-width="2"`) + [190, 1010].map((x) => `<circle cx="${x}" cy="96" r="5" fill="${FELT2}" stroke="${BEECH3}" stroke-width="2"/>`).join('')) + mid(c, 600, 150, t.title, 1000, { size: size || (c.rtl ? 54 : 50), weight: 800 }) + mid(c, 600, 200, t.header, 1010, { size: 34, weight: 600, fill: SOFT });
const strip = (c, y, str, o = {}) => { const { size = 38, fill = INK, weight = 700, x = 600 } = o; const w = Math.min(1120, room(str) * size * (c.rtl ? 0.47 : 0.54) + 60); return art(c, card(x - w / 2, y - size - 8, w, size + 30)) + mid(c, x, y, str, w, { size, fill, weight }); };
const foot = (c, H, note) => strip(c, H - 46, note, { size: 34, weight: 600, fill: SOFT });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const tile = (c, x, y, w, h, label, size = 34) => art(c, card(x, y, w, h)) + mid(c, x + w / 2, y + 50, label, w - 20, { size, fill: SOFT, weight: 600 });
// a short rod with one bead, pushed to the start (yes) or left at the end (no)
const mini = (x, y, w) => rod(x, x + w, y) + box(x - 9, y - 24, 14, 48, BEECH, 5, ` stroke="${BEECH3}" stroke-width="2"`) + box(x + w - 5, y - 24, 14, 48, BEECH, 5, ` stroke="${BEECH3}" stroke-width="2"`);
const yes = (P, id, x, y, k = 0.8) => `<g class="${P}-sl">${use(`${P}${id}`, x + 22, y, k)}</g>`;
const no = (P, x, y, w, k = 0.8) => use(`${P}p`, x + w - 22, y, k);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'bb0'; const H = 670; const X = 640; const Y = [146, 242, 338, 434];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, FELT) + box(0, 0, 1200, H, `url(#${P}w)`);
  // the title is read on its own cream card; the frame has the other side of the page
  s += art(c, box(31, 40, 584, 602, '#5E7753', 16, ' opacity=".45"') + box(26, 32, 584, 602, CREAM, 16, ` stroke="${BEECH3}" stroke-width="2"`));
  let p = frame(P, X, 44, 530, 474, Y); const b = (i, y) => X + 74 + i * 36 + (y === 3 && i > 6 ? 62 : 0);
  Y.forEach((y, r) => span(0, 9).forEach((i) => { const far = r === 3 && i > 6; p += far ? `<g class="${P}-mv" style="animation:${P}-idle ${2.6 + i * 0.2}s ease-in-out infinite">${use(`${P}m`, b(i, 3), y, 1.3)}</g>` : use(`${P}r`, b(i, r), y, 1.3); }));
  p += at(b(6, 3) + 48, 434, 1, clip(92)) + card(X + 12, 550, 250, 92, 34) + card(X + 274, 550, 250, 92, 34);
  s += art(c, p) + num(c, X + 24, 612, '37', { size: 56, fill: TOMATO }) + say(c, X + 98, 607, t.a, 160, { size: t.as || 32, fill: SOFT }) + num(c, X + 284, 612, '40', { size: 56, fill: BLUE }) + say(c, X + 356, 607, t.b, 176, { size: t.bs || 25, fill: SOFT });
  s += say(c, 56, 98, t.eyebrow, 540, { size: 30, fill: SOFT });
  t.title.forEach((l, i) => { s += say(c, 52, 212 + i * 108, l, 546, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 520, t.subtitle[0], 540, { size: 40 }) + say(c, 56, 570, t.subtitle[1], 540, { size: 40, fill: TOMATO }) + say(c, 56, 618, 'symloop.com', 300, { size: 30, fill: SOFT });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 0}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. seven questions, one long rod ──────────────────────────────────────
export function questions(t, rtl, s0 = QU_DEF) {
  const c = ctx(rtl); const P = 'bb1'; const css = [base(P)]; const Q = states(QU).map((q) => ({ q, r: questionsOf(q) })); const on = toggler(P, css, s0, QU); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 252; const yF = y0 + 4 * 98 + 6; const R = [yF + 86, yF + 148, yF + 210]; const yL = yF + 372; const HF = 562; const y1 = yF + HF + 30; const y2 = y1 + 200; const H = y2 + 92 + 92;
  let s = sheet(P, H, t) + title(c, P, t);
  QU.forEach((k, i) => { const x = i === 6 ? 40 : 40 + (i % 2) * 570; const y = y0 + Math.floor(i / 2) * 98; s += art(c, card(x, y, 550, 82) + mini(x + 28, y + 41, 96)) + say(c, x + 150, y + 53, QN[l][k], 396, { size: 34 }) + on(when((z) => z.q[k]), art(c, yes(P, 'b', x + 28, y + 41)), ` data-on="${k}"`) + on(when((z) => !z.q[k]), art(c, no(P, x + 28, y + 41, 96)), ` data-off="${k}"`); });
  { const y = y0 + 3 * 98; const X2 = { fr: 860, en: 870, ar: 860 }[l]; s += art(c, card(610, y, 550, 82) + use(`${P}b`, 646, y + 41, 0.8) + use(`${P}p`, X2, y + 41, 0.8)) + say(c, 674, y + 53, t.key[0], 170, { size: 34, fill: SOFT, weight: 600 }) + say(c, X2 + 28, y + 53, t.key[1], 260, { size: 34, fill: SOFT, weight: 600 }); }
  // the frame: thirty boxes that are always counted, then one long rod from the 31st to the 60th
  s += art(c, frame(P, 30, yF, 1140, HF, [yL], { bottom: 62 }) + box(60, yF + 262, 1080, 26, BEECH, 6) + box(60, yF + 280, 1080, 5, BEECH2) + R.map((y) => rod(77, 440, y) + span(0, 9).map((i) => use(`${P}r`, 98 + i * 33, y)).join('')).join('') + post(440, yF + 36, 232) + card(470, yF + 62, 306, 172) + card(792, yF + 62, 330, 172) + use(`${P}r`, 820, yF + 92, 0.8) + use(`${P}m`, 820, yF + 148, 0.8) + use(`${P}p`, 820, yF + 204, 0.8));
  t.trente.forEach((w, i) => { s += say(c, 488, yF + 114 + i * 46, w, 280, { size: 34 }); }); t.leg.forEach((w, i) => { s += say(c, 846, yF + 104 + i * 56, w, 270, { size: 34 }); });
  const p = 31.4; const X = (i) => 95 + i * p;
  counts(Q, (z) => `${z.r.min}-${z.r.max}`).forEach((v) => { const [a, b] = v.split('-').map(Number); const na = a - 30; const nb = b - 30; const L = when((z) => z.r.min === a && z.r.max === b); const ca = X(na - 1) + 28; const cb = X(nb - 1) + (nb > na ? 24 : 0) + 28 + (nb === na ? 13 : 0);
    let g = span(0, 29).map((i) => (i < na ? use(`${P}r`, X(i), yL) : i < nb ? use(`${P}m`, X(i) + 24, yL) : use(`${P}p`, X(i) + 64, yL))).join('') + `<g class="${P}-sl">${at(ca, yL, 1, clip(84))}${at(cb, yL, 1, clip(84))}</g>`;
    if (a === b) g += card(ca - 46 + 6, yL + 62, 92, 60, 18); else g += card(ca - 86, yL + 62, 92, 60, 0) + card(cb - 6, yL + 62, 92, 60, 0);
    s += on(L, art(c, g) + (a === b ? num(c, ca + 6, yL + 108, a, { size: 42, anchor: 'middle', fill: BLUE }) : num(c, ca - 40, yL + 108, a, { size: 42, anchor: 'middle', fill: BLUE }) + num(c, cb + 40, yL + 108, b, { size: 42, anchor: 'middle', fill: TOMATO })), ` data-r="${v}"`); });
  s += num(c, 78, yF + HF - 18, '31', { size: 34, anchor: 'start', on: BEECH }) + num(c, 1122, yF + HF - 18, '60', { size: 34, anchor: 'end', on: BEECH });
  const BX = [40, 384, 832]; const BW = [328, 432, 328]; t.box.forEach((w, i) => { s += tile(c, BX[i], y1, BW[i], 182, w, 34); });
  counts(Q, (z) => z.r.on.length).forEach((n) => { s += on(when((z) => z.r.on.length === n), num(c, BX[0] + 164, y1 + 124, n, { size: 70, anchor: 'middle', fill: BLUE }), ` data-b0="${n}"`); }); s += mid(c, BX[0] + 164, y1 + 166, t.sur, 300, { size: 34, fill: SOFT, weight: 600 });
  counts(Q, (z) => `${z.r.min}-${z.r.max}`).forEach((v) => { const [a, b] = v.split('-').map(Number); const L = when((z) => z.r.min === a && z.r.max === b); s += on(L, a === b || !rtl ? num(c, BX[1] + 216, y1 + 138, t.a(a, b), { size: a === b ? 74 : 62, anchor: 'middle', fill: INK }) : num(c, BX[1] + 130, y1 + 138, a, { size: 66, anchor: 'middle' }) + mid(c, BX[1] + 216, y1 + 134, 'إلى', 70, { size: 38, fill: SOFT }) + num(c, BX[1] + 302, y1 + 138, b, { size: 66, anchor: 'middle' }), ` data-b1="${v}"`); });
  counts(Q, (z) => z.r.ecart).forEach((n) => { s += on(when((z) => z.r.ecart === n), num(c, BX[2] + 164, y1 + 140, n, { size: 78, anchor: 'middle', fill: n > 4 ? TOMATO : BLUE }), ` data-b2="${n}"`); });
  s += on(when((z) => !z.q.reprise), strip(c, y2 + 46, t.rep[0], { size: 36, weight: 600, fill: SOFT }), ' data-rep="0"') + on(when((z) => z.q.reprise), `<g class="${P}-sw">${strip(c, y2 + 46, t.rep[1], { size: 36, fill: BLUE })}</g>`, ' data-rep="1"');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. twenty past jobs, two clips ────────────────────────────────────────
export function largeur(t, rtl, v0 = LA.def) {
  const c = ctx(rtl); const P = 'bb2'; const css = [base(P)]; const KS = span(LA.min, LA.max, LA.step); const on = maker(P, css, 'data-v', v0); const move = mover(P, css, 'data-v', KS, v0);
  const yF = 252; const RY = span(0, 4).map((i) => yF + 164 + i * 78); const HF = 164 + 4 * 78 + 60 + 66; const yC = yF + HF + 30; const yK = yC + 158; const y1 = yK + 100; const y2 = y1 + 202; const H = y2 + 250 + 92;
  const U = 15.6; const X0 = 512; const X = (d) => X0 + d * U; const by = yF + HF;
  let s = sheet(P, H, t) + title(c, P, t);
  s += art(c, frame(P, 30, yF, 1140, HF, [], { top: 84, bottom: 66 }));
  KS.forEach((h) => { const w = h * U + 24; s += on(h, art(c, box(X0 - w, yF + 90, 2 * w, HF - 160, '#D8E3C9')), ` data-l="${h}"`); });
  s += art(c, RY.map((y) => rod(77, 1123, y)).join('') + line(`M${X0} ${yF + 84}V${by - 66}`, SOFT, 2.5, ' stroke-dasharray="4 9"'));
  s += say(c, 78, yF + 55, t.moins, 400, { size: 33, on: BEECH }) + say(c, 622, yF + 55, t.plus, 460, { size: 33, on: BEECH });
  [-20, -10, 0, 10, 20, 30].forEach((d) => { s += num(c, X(d), by - 20, `${d > 0 ? '+' : ''}${d}${t.l === 'fr' ? '\u00a0%' : '%'}`.replace('-', '−'), { size: 34, anchor: 'middle', on: BEECH }); });
  // the jobs, four on each rod, in an order that keeps neighbours apart
  const ORD = [0, 9, 14, 17, 1, 4, 12, 18, 2, 7, 15, 11, 3, 10, 6, 13, 16, 5, 8, 19]; const POS = place();
  function place() { const L = []; const used = RY.map(() => []); CHANTIERS.map((j, i) => ({ i, d: ecart(j) })).sort((a, b) => a.d - b.d || a.i - b.i).forEach((j) => { const x = X(j.d); const r = [0, 2, 4, 1, 3].map((q) => (q + ORD[j.i]) % 5).find((q) => used[q].every((z) => Math.abs(z - x) > 40)); used[r].push(x); L[j.i] = { x, y: RY[r] }; }); return L; }
  CHANTIERS.forEach((j, i) => { const { x, y } = POS[i]; const In = KS.filter((h) => largeurOf(h).L[i].dans); s += on(In, art(c, use(`${P}r`, x, y)), ` data-in="${i}"`) + on(KS.filter((h) => !In.includes(h)), art(c, use(`${P}p`, x, y)), ` data-out="${i}"`);
    if (HORS[i]) { const w = ['angles', 'piece', 'mesure'].indexOf(HORS[i]); s += art(c, card(x + 24, y - 26, 48, 50)) + mid(c, x + 48, y + 12, t.hors[w][0], 46, { size: 34, fill: TOMATO }); } });
  s += art(c, move((h) => -h * U, at(X0 - v0 * U - 24, (RY[0] + RY[4]) / 2, 1, clip(390))) + move((h) => h * U, at(X0 + v0 * U + 24, (RY[0] + RY[4]) / 2, 1, clip(390))));
  // the counting rod: the jobs inside are pushed to the start
  s += art(c, frame(P, 30, yC, 1140, 128, [yC + 64], { top: 26, bottom: 26 })); const SORT = CHANTIERS.map((j, i) => ({ i, d: Math.abs(ecart(j)) })).sort((a, b) => a.d - b.d || a.i - b.i);
  SORT.forEach(({ i }, n) => { const In = KS.filter((h) => largeurOf(h).L[i].dans); const dx = (h) => (In.includes(h) ? 0 : 190); const x = 96 + n * 42; s += art(c, move(dx, at(x + dx(v0), yC + 64, 1, on(In, use(`${P}r`, 0, 0), ` data-ci="${n}"`) + on(KS.filter((h) => !In.includes(h)), use(`${P}p`, 0, 0), ` data-co="${n}"`)))); });
  const kx = { fr: [350, 760], en: [370, 740], ar: [390, 720] }[t.l]; s += art(c, card(kx[0] - 60, yK, { fr: 670, en: 570, ar: 480 }[t.l], 76) + use(`${P}r`, kx[0] - 28, yK + 38) + use(`${P}p`, kx[1] - 28, yK + 38)) + t.key.map((w, i) => say(c, kx[i], yK + 50, w, 380, { size: 34 })).join('');
  const BX = [40, 460, 820]; const BW = [404, 344, 340]; t.box.forEach((w, i) => { s += tile(c, BX[i], y1, BW[i], 182, w, 33); });
  KS.forEach((h) => { const q = largeurOf(h); s += on(h, (q.bas === q.haut || !rtl ? num(c, BX[0] + 202, y1 + 136, t.a(q.bas, q.haut), { size: 66, anchor: 'middle' }) : num(c, BX[0] + 118, y1 + 136, q.bas, { size: 66, anchor: 'middle' }) + mid(c, BX[0] + 202, y1 + 132, 'إلى', 70, { size: 38, fill: SOFT }) + num(c, BX[0] + 286, y1 + 136, q.haut, { size: 66, anchor: 'middle' })) + num(c, BX[1] + 172, y1 + 122, q.dans, { size: 70, anchor: 'middle', fill: BLUE }) + num(c, BX[2] + 170, y1 + 136, q.dehors, { size: 74, anchor: 'middle', fill: TOMATO }), ` data-b="${h}:${q.bas}:${q.haut}:${q.dans}:${q.dehors}"`); }); s += mid(c, BX[1] + 172, y1 + 166, t.sur, 300, { size: 34, fill: SOFT, weight: 600 });
  s += art(c, card(40, y2, 1120, 232)) + mid(c, 600, y2 + 54, t.horsT, 1080, { size: 36 }) + t.hors.map((w, i) => say(c, 300, y2 + 108 + i * 48, w, 640, { size: 35, weight: 600, fill: SOFT })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. four rooms, three ways to round ────────────────────────────────────
export function arrondi(t, rtl, k0 = AR_DEF) {
  const c = ctx(rtl); const P = 'bb3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yF = 330; const RY = span(0, 3).map((i) => yF + 104 + i * 104); const HF = 522; const yT = yF + HF + 26; const yK = yT + 168; const y1 = yK + 98; const H = y1 + 2 * 172 + 92; const X = (i) => 420 + i * 39;
  let s = sheet(P, H, t) + title(c, P, t); AR.forEach((k) => { s += on(k, `<g class="${P}-sw">${strip(c, 290, AN[l][k], { size: 40 })}</g>`, ` data-regle="${k}"`); });
  s += art(c, frame(P, 30, yF, 1140, HF, RY, { posts: [372] }) + RY.map((y) => box(56, y - 12, 296, 24, FELT2) + card(58, y - 41, 294, 82)).join(''));
  RY.forEach((y, i) => { s += say(c, 74, y - 3, `${t.piece} ${i + 1}`, 180, { size: 34 }) + say(c, 74, y + 32, `${m2(l, AIRES[i])} ${rtl ? 'م²' : 'm²'}`, 200, { size: 33, weight: 600, fill: SOFT });
    const need = arrondiOf('piece').pieces[i].need; const G = counts(AR, (k) => arrondiOf(k).pieces[i].got);
    G.forEach((g) => { s += on(AR.filter((k) => arrondiOf(k).pieces[i].got === g), art(c, span(0, need - 1).map((b) => (b < g ? use(`${P}r`, X(b), y) : `<g class="${P}-sl">${use(`${P}g`, X(b) + 80, y)}</g>`)).join('')) + num(c, 314, y + 14, g, { size: 44, anchor: 'middle', fill: g < need ? TOMATO : BLUE }), ` data-p${i}="${g}:${need - g}"`); }); });
  // the total, forty places on one rod, with a wider space after each ten
  s += art(c, frame(P, 30, yT, 1140, 140, [yT + 70], { top: 30, bottom: 30 })); const XT = (i) => 92 + i * 23.8 + Math.floor(i / 10) * 13;
  AR.forEach((k) => { const q = arrondiOf(k); s += on(k, art(c, span(0, 39).map((i) => (i < q.n ? use(`${P}r`, XT(i), yT + 70, 0.86) : `<g class="${P}-sl">${use(`${P}g`, XT(i) + 26, yT + 70, 0.86)}</g>`)).join('')), ` data-t="${q.n}:${40 - q.n}"`); });
  const kx = { fr: [285, 690], en: [320, 710], ar: [370, 690] }[l]; s += art(c, card(kx[0] - 60, yK, { fr: 790, en: 690, ar: 570 }[l], 76) + use(`${P}r`, kx[0] - 28, yK + 38) + use(`${P}g`, kx[1] - 28, yK + 38)) + t.key.map((w, i) => say(c, kx[i], yK + 50, w, 320, { size: 34 })).join('');
  const B = (i) => [40 + (i % 2) * 570, y1 + Math.floor(i / 2) * 172]; s += tile(c, ...B(0), 550, 154, t.box[0]) + tile(c, ...B(1), 550, 154, t.box[1]) + art(c, card(...B(2), 550, 154)) + tile(c, ...B(3), 550, 154, t.box[4]);
  AR.forEach((k) => { const q = arrondiOf(k); const short = q.reste < 0; const big = (i, v, fill) => num(c, B(i)[0] + 275, B(i)[1] + 126, v, { size: 70, anchor: 'middle', fill }); s += on(k, big(0, q.n, INK) + big(1, m2(l, q.couvre), INK) + mid(c, B(2)[0] + 275, B(2)[1] + 50, short ? t.box[3] : t.box[2], 530, { size: 34, fill: SOFT, weight: 600 }) + big(2, m2(l, Math.abs(q.reste)), short ? TOMATO : BLUE) + big(3, q.manque, q.manque ? TOMATO : BLUE), ` data-b="${q.n}:${q.couvre}:${q.reste}:${q.manque}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. what each side knows ───────────────────────────────────────────────
export function telephone(t, rtl, k0 = TE_DEF) {
  const c = ctx(rtl); const P = 'bb4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const RH = 80;
  const yA = 330; const HA = 5 * RH + 108; const yB = yA + HA + 30; const HB = 9 * RH + 108; const yK = yB + HB + 28; const H = yK + 76 + 114;
  let s = sheet(P, H, t) + title(c, P, t); TE.forEach((k) => { s += on(k, `<g class="${P}-sw">${strip(c, 290, TN[l][k], { size: 40 })}</g>`, ` data-moment="${k}"`); });
  [[yA, HA, VU, VN[l], 'vu', 'b'], [yB, HB, RECU, RN[l], 'recu', 'r']].forEach(([y, h, L, W, f, id], j) => {
    const rows = L.map((_, i) => y + 94 + i * RH); s += art(c, frame(P, 30, y, 1140, h, [], { posts: [840] }) + rows.map((q) => rod(560, 823, q) + card(62, q - 33, 520, 66)).join('') + card(872, y + h / 2 - 150, 252, 300));
    L.forEach((k, i) => { const T = TE.filter((z) => telephoneOf(z)[f].includes(k)); s += say(c, 80, rows[i] + 13, W[k], 490, { size: 34 }) + on(T, art(c, `<g class="${P}-sl">${use(`${P}${id}`, 610, rows[i], 1.08)}</g>`), ` data-ok${j}="${k}"`) + on(TE.filter((z) => !T.includes(z)), art(c, use(`${P}p`, 798, rows[i], 1.08)), ` data-non${j}="${k}"`); });
    const cy = y + h / 2; const W2 = t.cote[j].split(' '); const cut = [W2.slice(0, Math.ceil(W2.length / 2)).join(' '), W2.slice(Math.ceil(W2.length / 2)).join(' ')]; cut.forEach((w, i) => { s += mid(c, 998, cy - 96 + i * 42, w, 246, { size: 34 }); });
    counts(TE, (z) => telephoneOf(z)[f].length).forEach((n) => { s += on(TE.filter((z) => telephoneOf(z)[f].length === n), num(c, 998, cy + 60, n, { size: 104, anchor: 'middle', fill: n > 3 ? BLUE : TOMATO }), ` data-b${j}="${n}"`); }); s += mid(c, 998, cy + 116, t.sur[j], 220, { size: 34, fill: SOFT, weight: 600 }); });
  s += art(c, card(400, yK, 400, 76) + use(`${P}b`, 440, yK + 38) + use(`${P}r`, 474, yK + 38) + use(`${P}p`, 640, yK + 38)) + say(c, 504, yK + 50, t.key[0], 110, { size: 34 }) + say(c, 670, yK + 50, t.key[1], 110, { size: 34 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. the counter, three weeks later ─────────────────────────────────────
export function garder(t, rtl, k0 = GA_DEF) {
  const c = ctx(rtl); const P = 'bb5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yF = 330; const RY = span(0, 4).map((i) => yF + 96 + i * 74); const HF = 96 + 4 * 74 + 90; const yQ = yF + HF + 34; const QH = 132; const yK = yQ + 4 * (QH + 14) + 8; const y1 = yK + 98; const H = y1 + 182 + 114;
  let s = sheet(P, H, t) + title(c, P, t); GA.forEach((k) => { s += on(k, `<g class="${P}-sw">${strip(c, 290, GN[l][k], { size: 40 })}</g>`, ` data-garde="${k}"`); });
  s += art(c, frame(P, 30, yF, 1140, HF, [], { posts: [660] }) + RY.map((y) => rod(77, 643, y)).join('') + card(694, yF + 70, 432, HF - 140)) + mid(c, 910, yF + 126, t.ecran, 420, { size: 34, fill: SOFT, weight: 600 });
  GA.forEach((k) => { const q = comptoir(k); const n = Math.max(...q.montre); const first = q.montre[0]; const two = q.montre.length > 1;
    s += on(k, art(c, span(0, 49).map((i) => { const r = Math.floor(i / 10); const x = 112 + (i % 10) * 46; return i < first ? use(`${P}r`, x, RY[r], 1.12) : i < n ? `<g class="${P}-sl">${use(`${P}m`, x, RY[r], 1.12)}</g>` : use(`${P}p`, x + (i < 40 ? 0 : 58), RY[r], 1.12); }).join(''))
      + (two ? num(c, 810, yF + 226, q.montre[0], { size: 96, anchor: 'middle', fill: TOMATO }) + mid(c, 910, yF + 216, t.puis, 80, { size: 36, fill: SOFT, weight: 600 }) + num(c, 1014, yF + 226, q.montre[1], { size: 96, anchor: 'middle', fill: BLUE }) + mid(c, 910, yF + 286, t.cart, 400, { size: 36 }) + mid(c, 910, yF + 336, t.aujourdhui, 410, { size: 34, fill: SOFT, weight: 600 })
        : num(c, 910, yF + 250, q.montre[0], { size: 120, anchor: 'middle', fill: k === 'resultat' ? TOMATO : BLUE }) + mid(c, 910, yF + 312, t.cart, 400, { size: 36 })), ` data-n="${q.montre.join('+')}"`); });
  // eight questions; the little rod stands upright, and the bead is up when there is an answer
  CO.forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = yQ + Math.floor(i / 2) * (QH + 14); const T = GA.filter((z) => comptoir(z).ok.includes(k)); const turn = (id, yy) => at(x + 52, yy, 0.86, `<g transform="rotate(90)">${use(`${P}${id}`, 0, 0)}</g>`);
    s += art(c, card(x, y, 550, QH) + vrod(x + 52, y + 14, y + QH - 14) + box(x + 24, y + 6, 56, 12, BEECH, 5, ` stroke="${BEECH3}" stroke-width="2"`) + box(x + 24, y + QH - 18, 56, 12, BEECH, 5, ` stroke="${BEECH3}" stroke-width="2"`)) + say(c, x + 104, y + QH / 2 + 12, CN[l][k], 436, { size: 36 }) + on(T, art(c, `<g class="${P}-sw">${turn('b', y + 32)}</g>`), ` data-ok="${k}"`) + on(GA.filter((z) => !T.includes(z)), art(c, turn('p', y + QH - 32)), ` data-non="${k}"`); });
  const kx = { fr: [340, 670], en: [390, 690], ar: [420, 690] }[l]; s += art(c, card(kx[0] - 84, yK, { fr: 690, en: 590, ar: 500 }[l], 80) + at(kx[0] - 44, yK + 28, 0.8, `<g transform="rotate(90)">${use(`${P}b`, 0, 0)}</g>`) + at(kx[1] - 44, yK + 54, 0.8, `<g transform="rotate(90)">${use(`${P}p`, 0, 0)}</g>`)) + t.key.map((w, i) => say(c, kx[i], yK + 52, w, 290, { size: 34 })).join('');
  s += tile(c, 300, y1, 600, 182, t.box, 36) + mid(c, 600, y1 + 166, t.sur, 300, { size: 34, fill: SOFT, weight: 600 }); counts(GA, (z) => comptoir(z).ok.length).forEach((n) => { s += on(GA.filter((z) => comptoir(z).ok.length === n), num(c, 600, y1 + 124, n, { size: 72, anchor: 'middle', fill: n > 1 ? BLUE : TOMATO }), ` data-b0="${n}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const questionsControls = toggles('questions', QU, QU_DEF);
export const largeurControls = range('largeur', LA);
export const arrondiControls = choice('arrondi', AR, AR_DEF);
export const telephoneControls = choice('telephone', TE, TE_DEF);
export const garderControls = choice('garder', GA, GA_DEF);
