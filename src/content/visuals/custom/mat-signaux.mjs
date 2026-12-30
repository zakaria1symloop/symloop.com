// Bespoke animated figures for the 2027 post "Créer un bot Telegram" (a harbour mast answers every ship and hails no stranger).
// One world: a printed signal book. Buff paper with a fine double rule, a white mast with yardarm and halyards on a stone quay,
// square flags in bold invented patterns (not the international code, no country), small boats seen flat from the side, water as
// bands of engraved wavy lines, a log book with ruled lines, a brass bell, bottles with messages.
//  coverArt():    the cover; mast, flags, sea and quay, all away from the title.
//  drisses():     reader-driven choice (data-choice): four halyards, the chosen one goes up; twenty crates on the quay.
//  cloche():      reader-driven range (data-v, seconds): twelve bell ropes above the two halves of a log book.
//  passerelle():  reader-driven toggles (data-t-...: locks): seven people walk past five gates towards the deck.
//  phare():       reader-driven range (data-v, subscribers): the harbour from above, forty boats and the reach of one minute.
//  maree():       reader-driven range (data-v, hours): twelve bottles between the quay, the breakwater and the open sea.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words. Art without words is mirrored for Arabic (art()), words are placed apart.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, ms, ORD, WAY, WAY_DEF, BADFOR, drisses as drissesOf, CL, PAT, cloche as clocheOf, LK, LK_DEF, AT, HONEST, stopAt, passerelle as passerelleOf,
  PH, GRP, phare as phareOf, MA, KEEP, SLOT, START, MSG, maree as mareeOf,
} from './mat-signaux-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#12304A'; const DEEP = '#0A1F33'; const CHALK = '#FBF7EC'; const BUFF = '#EFE3C4'; const BUFFD = '#D9C797'; const YEL = '#F2B72C'; const CORAL = '#C93C22'; const SEA = '#A9C4B8'; const SEAD = '#5F8A80'; const STONE = '#C9BD9F'; const STONED = '#94876A'; const BRASS = '#C98F1E'; const PALE = '#CFDDD3';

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
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears: a hoist goes up (up), a walker or a bottle arrives (st)
const replay = (P, R, k, inner) => [['up', 'hoist .7s cubic-bezier(.3,.8,.4,1)'], ['st', 'step .5s ease-out']].filter(([q]) => inner.includes(`${P}-${q}`)).map(([q, a]) => `${R.map((z) => `${z} .${k} .${P}-${q}`).join(',')}{animation:${P}-${a} both}`).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-hoist{from{transform:translateY(300px)}}@keyframes ${P}-step{from{transform:translateX(-30px)}}@keyframes ${P}-rip{0%,100%{transform:none}50%{transform:skewY(2.4deg) scaleX(.97)}}@keyframes ${P}-wave{to{transform:translateX(60px)}}@keyframes ${P}-rock{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.6deg)}}@keyframes ${P}-ring{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}@keyframes ${P}-glow{0%,100%{opacity:1}50%{opacity:.78}}`;
const mv = (P, name, sec, delay = 0, origin = '50% 50%') => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ${name === 'wave' ? 'linear' : 'ease-in-out'} ${r1(-delay)}s infinite;transform-origin:${origin}"`;

// ── signs, flags, water, boats ────────────────────────────────────────────
const tickM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const crossM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
// invented flags, 60 × 48
const FL = {
  a: [CHALK, `<path d="M6 36a6 6 0 1 0 12 0 6 6 0 1 0-12 0zM24 24a6 6 0 1 0 12 0 6 6 0 1 0-12 0zM42 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0z" fill="${INK}"/>`],
  b: [CHALK, `<path d="M0 0h20v16H0zM40 0h20v16H40zM20 16h20v16H20zM0 32h20v16H0zM40 32h20v16H40z" fill="${SEAD}"/>`],
  c: [YEL, `<path d="M0 0h16l24 24-24 24H0l24-24z" fill="${INK}"/>`],
  d: [INK, `<path d="M6 6h48L30 24zM6 42h48L30 24z" fill="${YEL}"/>`],
  e: [CHALK, `<path d="M10 8h40v7H10zM10 20.5h40v7H10zM10 33h40v7H10z" fill="${INK}"/>`],
  f: [SEAD, `<path d="M0 0h38L0 32z" fill="${YEL}"/>`],
  g: [CHALK, `<path d="M30 6l22 18-22 18L8 24z" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="30" cy="24" r="5" fill="${INK}"/>`],
  h: [SEAD, `<path d="M4 16q9-9 17 0t17 0 17 0M4 33q9-9 17 0t17 0 17 0" fill="none" stroke="${CHALK}" stroke-width="6"/>`],
  i: [YEL, `<path d="M0 34h60v14H0z" fill="${INK}"/><circle cx="30" cy="17" r="8" fill="${INK}"/>`],
};
const flagDefs = (P, ks) => ks.map((k) => `<g id="${P}-f${k}"><path d="M0 0h60v48H0z" fill="${FL[k][0]}"/>${FL[k][1]}<path d="M0 0h60v48H0z" fill="none" stroke="${INK}" stroke-width="2.6"/></g>`).join('');
const flag = (P, k, x, y, z, i = 0) => at(x, y, `<g${mv(P, 'rip', 3.4 + (i % 4) * 0.5, i * 0.9, '0 50%')}><use href="#${P}-f${k}"/></g>`, ` scale(${r1(z)})`);
const waveDef = (P) => `<pattern id="${P}-w" width="60" height="24" patternUnits="userSpaceOnUse"><path d="M0 8q15-9 30 0t30 0M-30 20q15-7 30 0t30 0 30 0" fill="none" stroke="${CHALK}" stroke-width="2.6" opacity=".75"/></pattern>`;
const water = (P, y, h, col = SEA, sec = 7) => `<path d="M0 ${y}h1200v${h}H0z" fill="${col}"/><g${mv(P, 'wave', sec)}><path d="M-60 ${y}h1260v${h}H-60z" fill="url(#${P}-w)"/></g>`;
// small boats seen from the side, about 90 wide, waterline at 0
const HULL = {
  peche: `<path d="M-42-14h84l-12 22h-60z" fill="${INK}"/><path d="M-14-34h26v20h-26z" fill="${CHALK}" stroke="${INK}" stroke-width="3"/><path d="M20-14v-44M20-56l-24 20M-30-14v-20" fill="none" stroke="${INK}" stroke-width="3"/>`,
  cabot: `<path d="M-52-20h20l6 6h72l-9 24h-82z" fill="${CORAL}"/><path d="M-50-20h18l6 6h72" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-46-42h22v22h-22z" fill="${CHALK}" stroke="${INK}" stroke-width="3"/><path d="M-38-42v-16h8v16M20-14v-38M20-50l20 24" fill="none" stroke="${INK}" stroke-width="3.4"/>`,
};
const boat = (P, k, x, y, z = 1, i = 0) => at(x, y, `<g${mv(P, 'rock', 4 + i, i, '50% 90%')}>${HULL[k]}</g>`, ` scale(${r1(z)})`);
const gulls = (L) => line(L.map(([x, y]) => `M${x - 22} ${y - 8}q12-8 22 6 10-14 24-8`).join(''), INK, 4);
const stones = (y, h) => { const n = Math.round(h / 52); return `<path d="M0 ${y}h1200v${h}H0z" fill="${STONE}"/><path d="${span(1, n - 1).map((i) => `M0 ${r1(y + (i * h) / n)}h1200`).join('')}${span(0, n - 1).map((i) => span(0, 9).map((j) => `M${60 + j * 130 - (i % 2) * 60} ${r1(y + (i * h) / n)}v${r1(h / n)}`).join('')).join('')}" stroke="${STONED}" stroke-width="2" opacity=".45"/><path d="M0 ${y}h1200" stroke="${INK}" stroke-width="7"/>`; };
const mast = (x, y0, y1, half) => `<path d="M${x - 13} ${y1}L${x - 8} ${y0}h16l5 ${y1 - y0}z" fill="${CHALK}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y0 - 8}" r="11" fill="${YEL}" stroke="${INK}" stroke-width="4"/><path d="M${x - half} ${y0 + 40}h${2 * half}v14h${-2 * half}z" fill="${CHALK}" stroke="${INK}" stroke-width="4"/>`;
// people in oilskins, 100 units tall, feet at 0 0, never a face
const MAN = {
  oil: 'M-16-86q3-14 17-14t17 14l5 5h-44zM-7-80h16v7h7q5 3 6 12l5 34h-8l1 27h-13l-2-24-3 24h-13l1-27h-8l5-34q1-9 6-12z',
  cap: 'M-9-97h20v7h7v4h-7v6q0 6-9 6-9 0-11-8zM-9-71h22q6 3 7 12l3 30-6 2-4-16v43H3l-1-26-3 26h-11v-44l-4 16-6-2 5-30q1-8 8-11z',
  bon: 'M-9-88a10 10 0 1 1 20 0v14h-20zM-11-71h24q6 4 7 14l3 30-6 2-4-14 5 32H8l1 7H-6l1-7h-11l5-32-4 14-6-2 4-30q1-10 6-14z',
};
const man = (P, k, x, y, h, fill, o = {}) => at(x, y, `<g${o.st ? ` class="${P}-mv ${P}-st"` : ''}><path d="${MAN[k]}" fill="${fill}"/>${o.bag ? `<path d="M20-34h20v28H20zM24-34v-7h12v7" fill="${BUFFD}" stroke="${INK}" stroke-width="3"/>` : ''}</g>`, ` scale(${r1(h) / 100})`);

const head = (c, t, H, defs) => open(H, t.title, t.alt) + `<defs>${defs}</defs><path d="M0 0h1200v${H}H0z" fill="${BUFF}"/><path d="M16 16h1168v${H - 32}H16z" fill="none" stroke="${INK}" stroke-width="5"/><path d="M27 27h1146v${H - 54}H27z" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
const title = (c, t) => mid(c, 600, 100, t.title, 1100, { size: c.rtl ? 58 : 62, font: c.rtl ? 'sans' : 'serif', weight: c.rtl ? 800 : 700 }) + mid(c, 600, 158, t.header, 1100, { size: 37, weight: 600 });
const foot = (c, H, note) => rect(c, 16, H - 92, 1168, 76, INK) + mid(c, 600, H - 41, note, 1130, { size: 36, weight: 600, fill: CHALK });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a page of the log book: chalk paper, a coral margin, ruled lines kept away from the words
const page = (c, x, y, w, h, rules = []) => rect(c, x + 6, y + 8, w, h, INK, ' opacity=".25"') + rect(c, x, y, w, h, CHALK, ` stroke="${INK}" stroke-width="4"`) + rules.map((v) => `<path d="M${r1(c.RX(x + 14, w - 28))} ${r1(v)}h${r1(w - 28)}" stroke="${SEAD}" stroke-width="2" opacity=".6"/>`).join('');
const three = (c, y, labels, W = [360, 360, 360]) => labels.map((w, i) => { const x = 48 + i * 372; return page(c, x, y, W[i], 176) + mid(c, x + 180, y + 48, w, 340, { size: 37 }); }).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ms0'; const H = 670; const X0 = 790;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${flagDefs(P, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'])}${waveDef(P)}<clipPath id="${P}-c"><path d="M${X0} 0h${1200 - X0}v${H}H${X0}z"/></clipPath></defs><path d="M0 0h1200v${H}H0z" fill="${BUFF}"/>`;
  let a = `<g clip-path="url(#${P}-c)"><path d="M${X0} 0h410v470H${X0}z" fill="${PALE}"/>${gulls([[860, 66], [1140, 96]])}${water(P, 440, 110, SEAD, 9)}${boat(P, 'peche', 868, 500, 1.1, 1)}${boat(P, 'cabot', 1130, 486, 1, 2)}${stones(550, 120)}`;
  a += `<path d="M1000 80L826 552M1000 80l174 472" stroke="${INK}" stroke-width="3"/>${mast(1000, 74, 640, 160)}<path d="M862 126v300M1138 126v300" stroke="${INK}" stroke-width="3"/>`;
  a += ['c', 'g', 'b'].map((k, i) => flag(P, k, 864, 142 + i * 90, 1.6, i)).join('') + ['d', 'a', 'f'].map((k, i) => flag(P, k, 1040, 142 + i * 90, 1.6, i + 3)).join('');
  a += `<ellipse cx="1090" cy="634" rx="44" ry="13" fill="none" stroke="${BRASS}" stroke-width="9"/><ellipse cx="1090" cy="622" rx="36" ry="10" fill="none" stroke="${BRASS}" stroke-width="8"/>${man(P, 'oil', 900, 640, 132, DEEP)}</g><path d="M${X0} 0v${H}" stroke="${INK}" stroke-width="7"/>`;
  s += art(c, a) + say(c, 56, 92, t.eyebrow, 700, { size: 34, fill: CORAL });
  t.title.forEach((l, i) => { s += say(c, 52, 234 + i * 128, l, 730, { size: t.titleSize, font: rtl ? 'sans' : 'serif', weight: rtl ? 800 : 700 }); });
  s += art(c, `<path d="M56 420q14-12 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0" fill="none" stroke="${SEAD}" stroke-width="8"/>`);
  s += say(c, 56, 510, t.subtitle[0], 720, { size: 42 }) + say(c, 56, 566, t.subtitle[1], 720, { size: 42, fill: CORAL }) + say(c, 56, 630, 'symloop.com', 300, { size: 32 });
  return s + `<style>.${P}-mv{transform-box:fill-box}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. four halyards, twenty crates ───────────────────────────────────────
export function drisses(t, rtl, k0 = WAY_DEF) {
  const c = ctx(rtl); const P = 'ms1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1660; const X = [170, 440, 760, 1030];
  const HO = { txt: ['a', 'h', 'e'], cmd: ['d', 'e', 'b'], btn: ['c', 'g', 'i'], frm: ['f', 'b', 'd'] };
  const crate = `<path d="M0 0h100v84H0z" fill="${BUFFD}" stroke="${INK}" stroke-width="4"/><path d="M0 14h100M0 70h100" stroke="${INK}" stroke-width="2.6"/>`;
  const openC = `<path d="M0 6h100v78H0z" fill="${CHALK}" stroke="${CORAL}" stroke-width="5"/><path d="M-2-2L62-20" stroke="${CORAL}" stroke-width="9" stroke-linecap="round"/>`;
  let s = head(c, t, H, flagDefs(P, [...new Set(Object.values(HO).flat())]) + waveDef(P) + `<g id="${P}-c">${crate}</g><g id="${P}-o">${openC}</g><g id="${P}-lo"><path d="M-50 0q50-26 100 0l-6 22q-44 16-88 0z" fill="${CHALK}" stroke="${INK}" stroke-width="4"/><path d="M-16-11l-4 40M18-11l4 40" stroke="${INK}" stroke-width="4"/></g>`);
  s += art(c, `<path d="M27 186h1146v480H27z" fill="${PALE}"/>${gulls([[306, 226], [905, 244], [560, 330]])}<g clip-path="url(#${P}-k)">${water(P, 600, 260, SEAD, 8)}</g>${boat(P, 'cabot', 305, 640, 1.1, 1)}${boat(P, 'peche', 898, 646, 1.1, 2)}`) + `<clipPath id="${P}-k"><path d="M27 600h1146v260H27z"/></clipPath>`;
  s += title(c, t) + art(c, `<g clip-path="url(#${P}-q)">${stones(846, 376)}</g><clipPath id="${P}-q"><path d="M27 840h1146v386H27z"/></clipPath><path d="M600 224L60 846M600 224l540 622" stroke="${INK}" stroke-width="2.6" opacity=".5"/>${mast(600, 214, 850, 530)}${X.map((x) => `<path d="M${x - 64} 268v432" stroke="${INK}" stroke-width="3.4"/>`).join('')}`);
  WAY.forEach((w, i) => { const x = X[i]; const Z = WAY.filter((z) => z !== w); const two = t.way[w].length > 1; const words = (fill) => t.way[w].map((q, j) => mid(c, x, two ? 756 + j * 42 : 776, q, 250, { size: 38, fill })).join('');
    s += on(w, art(c, `<g class="${P}-mv ${P}-up">${HO[w].map((k, j) => flag(P, k, x - 62, 286 + j * 124, 2.3, i + j)).join('')}</g>`) + rect(c, x - 128, 706, 256, 112, YEL, ` stroke="${INK}" stroke-width="5"`) + words(INK) + rect(c, x - 128, 664, 56, 44, INK) + tickM(c.X(x - 100), 686, 13, YEL, 8), ` data-up="${w}"`);
    s += on(Z, art(c, `<use href="#${P}-lo" x="${x - 20}" y="650"/>`) + rect(c, x - 128, 706, 256, 112, CHALK, ` stroke="${INK}" stroke-width="3"`) + words(INK)); });
  s += rect(c, 100, 866, 1000, 58, CHALK, ` stroke="${INK}" stroke-width="3"`) + mid(c, 600, 907, t.crate, 980, { size: 37 });
  ORD.forEach((o, i) => { const x = 61 + (i % 10) * 109; const y = 954 + Math.floor(i / 10) * 138; const ok = WAY.filter((w) => drissesOf(w).L[i].ok); const no = WAY.filter((w) => !ok.includes(w)); const n = num(c, x + (o.n > 9 ? 33 : 36), y + 58, o.n, { size: o.n > 9 ? 40 : 44, anchor: 'middle' });
    s += on(ok, `<use href="#${P}-c" x="${r1(c.RX(x, 100))}" y="${y}"/>` + n + tickM(c.X(x + 77), y + 46, 12, INK, 7), ` data-ok="${i + 1}"`) + on(no, `<use href="#${P}-o" x="${r1(c.RX(x, 100))}" y="${y}"/>` + n + mid(c, x + 78, y + 59, rtl ? '؟' : '?', 40, { size: 44, weight: 800, fill: CORAL }), ` data-no="${i + 1}"`); });
  s += three(c, 1240, t.box); WAY.forEach((w) => { const q = drissesOf(w); s += on(w, num(c, 228, 1388, q.ex, { size: 100, anchor: 'middle' }) + num(c, 566, 1388, q.ok, { size: 100, anchor: 'middle' }) + say(c, 634, 1384, t.of, 180, { size: 37 }) + num(c, 972, 1388, q.ask, { size: 100, anchor: 'middle', fill: CORAL }) + say(c, 60, 1474, t.bad, 1080, { size: 37, fill: CORAL }) + say(c, 60, 1526, BADFOR[l][w].replace(/ (\d)/, '\u00a0$1'), 1080, { size: 38 }), ` data-ex="${q.ex}" data-c="${q.ok}" data-ask="${q.ask}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the bell, twelve ropes, the log book ───────────────────────────────
export function cloche(t, rtl, v0 = CL.def) {
  const c = ctx(rtl); const P = 'ms2'; const css = [base(P)]; const KS = span(CL.min, CL.max, CL.step); const on = maker(P, css, 'data-v', v0); const H = 1488; const X = (i) => 94 + i * 92;
  let s = head(c, t, H, `<g id="${P}-g"><path d="M-13 0h26l5 54q-18 12-36 0z" stroke="${INK}" stroke-width="4"/><path d="M-14 10h28" stroke="${INK}" stroke-width="3"/></g><path id="${P}-e" d="M-34 0h68v50h-68z" stroke-width="4"/>`) + title(c, t);
  // the bell on its bracket, and the seconds
  s += art(c, `<path d="M96 214h270v20H96z" fill="${INK}"/><path d="M110 234v120l70-120" fill="none" stroke="${INK}" stroke-width="10"/><g${mv(P, 'ring', 2.6, 0, '50% 0')}><path d="M262 234v22" stroke="${INK}" stroke-width="10"/><path d="M232 256h60q10 0 12 22 4 60 40 88v18H180v-18q36-28 40-88 2-22 12-22z" fill="${BRASS}" stroke="${INK}" stroke-width="6"/><path d="M240 276q-4 50-26 82" fill="none" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/><circle cx="262" cy="398" r="15" fill="${INK}"/></g>`);
  s += page(c, 430, 210, 330, 190); KS.forEach((v) => { s += on(v, num(c, 638, 360, v, { size: 150, anchor: 'end' }) + say(c, 658, 356, t.s, 100, { size: 90, weight: 800 }), ` data-d="${v}"`); });
  s += say(c, 790, 296, t.big[0], 360, { size: 44 }) + say(c, 790, 350, t.big[1], 370, { size: 44 });
  // ropes: one grip per pull
  s += `<path d="M44 436h1112v26H44z" fill="${INK}"/>`;
  PAT.forEach((p, i) => { const x = X(i); const xx = c.X(x); s += `<path d="M${xx} 462v284" stroke="${STONED}" stroke-width="7"/>`; [0, 1, 2].slice(0, p.more ? 3 : 2).forEach((j) => { const y = 486 + j * 86; const Y = KS.filter((v) => clocheOf(v).p[i] > j); const Z = KS.filter((v) => !Y.includes(v)); const g = (fill, more = '') => `<use href="#${P}-g" x="${xx}" y="${y}" fill="${fill}"${more}/>`;
    s += on(Z, g(BUFF, ' opacity=".8"')) + on(Y, g(j ? CORAL : YEL) + text(c, x, y + 45, String(j + 1), { size: 35, weight: 800, fill: j ? CHALK : INK, anchor: 'middle' }), ` data-pull="${i + 1}.${j + 1}"`); });
    s += rect(c, x - 38, 746, 76, 62, CHALK, ` stroke="${INK}" stroke-width="4"`) + num(c, x, 791, p.w, { size: 42, anchor: 'middle' }); });
  // the log book: two halves
  s += page(c, 44, 838, 1112, 336) + page(c, 44, 1198, 1112, 172);
  s += say(c, 72, 896, t.no, 640, { size: 42, weight: 800 }) + say(c, 72, 1254, t.yes, 640, { size: 42, weight: 800 });
  const tot = (v, y, n, fill, name) => (c.rtl ? say(c, 850, y, t.ord, 170, { size: 38 }) + num(c, 1080, y + 6, n, { size: 66, anchor: 'middle', fill }) : num(c, 900, y + 6, n, { size: 66, anchor: 'end', fill }) + say(c, 918, y, t.ord, 230, { size: 38 }));
  KS.forEach((v) => { const q = clocheOf(v); s += on(v, tot(v, 896, q.raw, q.raw > q.key ? CORAL : INK), ` data-raw="${q.raw}" data-again="${q.again}" data-third="${q.third}"`); }); s += tot(0, 1254, PAT.length, INK);
  const cell = (x, y, bad) => `<use href="#${P}-e" x="${c.X(x)}" y="${y}" fill="${bad ? '#F6D9CF' : PALE}" stroke="${bad ? CORAL : INK}"/>${bad ? crossM(c.X(x), y + 25, 13, CORAL, 8) : tickM(c.X(x), y + 27, 14, INK, 8)}`;
  s += PAT.map((p, i) => cell(X(i), 932, false) + `<use href="#${P}-e" x="${c.X(X(i))}" y="1290" fill="${YEL}" stroke="${INK}"/>` + num(c, X(i), 1329, i + 1, { size: 38, anchor: 'middle' })).join('');
  PAT.forEach((p, i) => { [1, 2].slice(0, p.more ? 2 : 1).forEach((j) => { const Y = KS.filter((v) => clocheOf(v).p[i] > j); s += on(Y, cell(X(i), 932 + j * 82, true), ` data-twice="${i + 1}.${j}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. a gangway with five gates ──────────────────────────────────────────
export function passerelle(t, rtl, s0 = LK_DEF) {
  const c = ctx(rtl); const P = 'ms3'; const css = [base(P)]; const Q = states(LK).map((q) => ({ q, r: passerelleOf(q) })); const on = toggler(P, css, s0, LK); const H = 1732; const when = (g) => Q.filter(g).map((z) => z.q);
  const GX = [350, 490, 630, 770, 910]; const y0 = 340; const dy = 152; const KIND = { col: 'oil', cou: 'cap', oct: 'cap', prix: 'oil', nouv: 'bon', pret: 'bon', nom: 'cap' };
  let s = head(c, t, H, `<g id="${P}-r"><path d="M27 0h285v15H27z" fill="${STONED}"/><path d="M312 0h668v12H312z" fill="${BUFFD}"/><path d="M27 0h953" stroke="${INK}" stroke-width="5"/><path d="M980-84h193V15H980z" fill="${SEA}"/><path d="M980-84V15M980 0h193" stroke="${INK}" stroke-width="8"/><path d="M1000-46h160M1000-46v46M1080-46v46M1160-46v46" stroke="${CHALK}" stroke-width="5"/></g><g id="${P}-b"><path d="M-7-78H7V0H-7z" fill="${YEL}" stroke="${INK}" stroke-width="3.4"/><path d="M-22-62h44v14h-44zM-22-34h44v14h-44z" fill="${INK}"/></g><path id="${P}-n" d="M0-76V0" stroke="${STONED}" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>`) + title(c, t);
  // the five gates, named at the top
  LK.forEach((k, i) => { const x = GX[i]; const pl = (fill, more) => rect(c, x - 66, 200, 132, 104, fill, more) + mid(c, x, 246, t.gate[k], 128, { size: rtl ? 35 : 38 });
    s += on(when((z) => z.q[k]), pl(YEL, ` stroke="${INK}" stroke-width="5"`) + tickM(c.X(x), 278, 13, INK, 7), ` data-lock="${k}"`) + on(when((z) => !z.q[k]), pl(CHALK, ` stroke="${INK}" stroke-width="3" stroke-dasharray="8 7"`) + line(`M${c.X(x) - 14} 278h28`, STONED, 6)); });
  AT.forEach((a, i) => { const y = y0 + i * dy + 122; s += art(c, `<use href="#${P}-r" y="${y}"/>`); });
  LK.forEach((k, i) => { const g = (id) => art(c, AT.map((a, j) => `<use href="#${P}-${id}" x="${GX[i]}" y="${y0 + j * dy + 122}"/>`).join('')); s += on(when((z) => z.q[k]), g('b')) + on(when((z) => !z.q[k]), g('n')); });
  AT.forEach((a, i) => { const y = y0 + i * dy; const yf = y + 121; const good = HONEST.includes(a); s += say(c, 48, y + 20, t.who[a], 830, { size: 37 });
    [null, ...LK].forEach((k) => { const L = when((z) => z.r.stop[a] === k); if (!L.length) return; const aboard = !k; const bad = aboard ? !good : good; const x = aboard ? 1052 : GX[LK.indexOf(k)] - 52; const word = aboard ? (bad ? t.st.bad : t.st.in) : bad ? t.st.wrong : t.st.out;
      s += on(L, art(c, man(P, KIND[a], x, yf - 1, 80, bad ? CORAL : INK, { st: 1 })) + say(c, 1150, y + 20, word, 270, { size: 37, weight: 800, anchor: 'end', fill: bad ? CORAL : INK }) + (aboard ? (bad ? crossM(c.X(1124), yf - 56, 13, CORAL, 9) : tickM(c.X(1124), yf - 56, 14, INK, 9)) : ''), ` data-${aboard ? 'in' : 'stop'}="${a}${k ? `:${k}` : ''}"${bad ? ` data-bad="${a}"` : ''}`); }); });
  const y1 = y0 + 7 * dy + 28; s += three(c, y1, t.box); const box = (f, x, fill, name) => [...new Set(Q.map(({ r }) => f(r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, x, y1 + 148, n, { size: 100, anchor: 'middle', fill: n ? fill : INK }), ` data-${name}="${n}"`); });
  box((r) => r.inn.length, 228, INK, 'n'); box((r) => r.extra.length, 600, CORAL, 'x'); box((r) => r.wrong.length, 972, CORAL, 'wr');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. the harbour from above ─────────────────────────────────────────────
export function phare(t, rtl, v0 = PH.def) {
  const c = ctx(rtl); const P = 'ms4'; const css = [base(P)]; const KS = span(PH.min, PH.max, PH.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1546; const cx = 600; const cy = 860;
  // forty places in five fans of eight angles, filled from one side to the other
  const PL = span(0, 39).map((k) => { const a = Math.floor(k / 4); const r = 226 + (k % 4) * 102 + (a % 2) * 20; const g = ((180 - 9 - a * 18) * Math.PI) / 180; return [r1(cx + Math.cos(g) * r * 0.96), r1(cy - Math.sin(g) * r)]; });
  const sect = (g0, g1, r) => { const p = (g) => `${r1(cx + Math.cos((g * Math.PI) / 180) * r)} ${r1(cy - Math.sin((g * Math.PI) / 180) * r)}`; return `M${cx} ${cy}L${p(g0)}A${r} ${r} 0 0 1 ${p(g1)}z`; };
  let s = head(c, t, H, `${waveDef(P)}<clipPath id="${P}-k"><path d="M27 190h1146v710H27z"/></clipPath><path id="${P}-b" d="M0-38q23 21 17 58h-34q-6-37 17-58z" stroke-width="5"/><path id="${P}-m" d="M0-20q12 11 9 32h-18q-3-21 9-32z" stroke="${INK}" stroke-width="3.4"/>`) + title(c, t);
  s += art(c, `<g clip-path="url(#${P}-k)"><g opacity="1">${water(P, 190, 710, SEAD, 12)}</g><path d="M27 190h1146v710H27z" fill="${SEAD}" opacity=".55"/><path d="${[226, 328, 430, 532].map((r) => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`).join('')}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 10" opacity=".5"/><path${mv(P, 'glow', 4)} d="${sect(180, 162, 660)}" fill="${YEL}" stroke="${INK}" stroke-width="3"/><path d="M27 900v-44q70-20 120 4 150 26 260 2 60-40 130-46 60-40 130 0 70 6 130 46 120 24 250-4 60-20 126-4v46z" fill="${BUFFD}" stroke="${INK}" stroke-width="5"/><circle cx="${cx}" cy="${cy - 10}" r="42" fill="${CHALK}" stroke="${INK}" stroke-width="6"/><circle cx="${cx}" cy="${cy - 10}" r="24" fill="${CORAL}" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="${cy - 10}" r="9" fill="${YEL}"/></g><path d="M27 190h1146v710H27z" fill="none" stroke="${INK}" stroke-width="4"/>`);
  s += `<path d="${PL.map(([x, y]) => `M${r1(c.X(x))} ${y}h.1`).join('')}" stroke="${CHALK}" stroke-width="12" stroke-linecap="round" opacity=".55"/>`;
  PL.forEach(([x, y], k) => { const lit = k * GRP < 1800; s += on(KS.filter((v) => v > k * GRP), `<use href="#${P}-b" x="${r1(c.X(x))}" y="${y}" fill="${lit ? CHALK : DEEP}" stroke="${lit ? INK : PALE}"/>${lit ? tickM(c.X(x), y + 3, 10, INK, 6) : ''}`, ` data-boat="${k + 1}"`); });
  // numbers: subscribers, everybody, after one minute
  const y1 = 926; s += page(c, 48, y1, 536, 176) + page(c, 616, y1, 536, 176) + say(c, 72, y1 + 50, t.all, 490, { size: 37 }) + say(c, 640, y1 + 50, t.one, 490, { size: 37 });
  const dur = (sec, x, y, w, size, o = {}) => (l === 'ar' ? say(c, x, y, ms(l, sec), w, { size: size > 60 ? 46 : 37, weight: 800, ...o }) : num(c, x, y, ms(l, sec), { size, ...o }));
  KS.forEach((v) => { const q = phareOf(v); s += on(v, dur(q.all, 72, y1 + 140, 490, 74) + num(c, 640, y1 + 140, nf(l, q.min1), { size: 74 }) + say(c, 1130, y1 + 138, `${t.sur} ${nf(l, v)}`, 300, { size: 46, anchor: 'end' }), ` data-n="${v}" data-all="${q.all}" data-one="${q.min1}"`); });
  // the 150 people concerned, fifteen small boats of ten
  const row = (y, w, bright) => { let z = say(c, 60, y, w, 1080, { size: 38 }); span(0, 14).forEach((k) => { const L = bright ? KS : KS.filter((v) => phareOf(v).near1 >= (k + 1) * 10); const D = KS.filter((v) => !L.includes(v)); const u = (f) => `<use href="#${P}-m" x="${r1(c.X(80 + k * 38))}" y="${y + 48}" fill="${f}"/>`; z += bright ? u(YEL) : on(L, u(YEL)) + on(D, u(SEAD)); }); return z; };
  s += say(c, 640, 1166, t.after, 250, { size: 36, weight: 600 }) + say(c, 1140, 1166, t.last, 250, { size: 36, weight: 600, anchor: 'end' }) + row(1222, t.mix, false) + row(1348, t.first, true);
  KS.forEach((v) => { const q = phareOf(v); s += on(v, num(c, 656, 1288, q.near1, { size: 52 }) + dur(q.last, 1140, 1288, 380, 50, { anchor: 'end', fill: CORAL }), ` data-near="${q.near1}" data-last="${q.last}"`); });
  s += num(c, 656, 1414, 150, { size: 52 }) + dur(phareOf(v0).first, 1140, 1414, 380, 50, { anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. forty-eight hours, twelve bottles ──────────────────────────────────
export function maree(t, rtl, v0 = MA.def) {
  const c = ctx(rtl); const P = 'ms5'; const css = [base(P)]; const KS = span(MA.min, MA.max, MA.step); const on = maker(P, css, 'data-v', v0); const H = 1384; const x0 = 60; const u = 90; const X = (i) => x0 + i * u; const LV = { now: 396, late: 676, lost: 1024 };
  let s = head(c, t, H, `${waveDef(P)}<clipPath id="${P}-k"><path d="M27 350h1146v946H27z"/></clipPath><path id="${P}-b" d="M-10-116h20v26q24 10 24 34v50q0 10-10 10h-48q-10 0-10-10v-50q0-24 24-34z" stroke="${INK}" stroke-width="4.4"/><path id="${P}-c" d="M-8-128h16v14H-8z" fill="${BRASS}" stroke="${INK}" stroke-width="3"/>`) + title(c, t);
  s += art(c, `<g clip-path="url(#${P}-k)">${stones(350, 270)}${water(P, 620, 340, SEA, 10)}${water(P, 960, 340, SEAD, 6)}<path d="M0 960q40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0 40-34 80 0v26H0z" fill="${STONED}" stroke="${INK}" stroke-width="4"/></g><path d="M27 620h1146M27 350h1146" stroke="${INK}" stroke-width="6"/>`);
  // hours at the top, days above them, the bar of the stop between
  const hs = span(0, 11).map((i) => (START + i * SLOT) % 24); const dx = [0, 1.5, 7.5]; const dw = [1.5, 6, 4.5];
  s += dx.map((d, i) => (i ? `<path d="M${c.X(X(d))} 188v72" stroke="${INK}" stroke-width="3"/>` : '') + mid(c, X(d) + (dw[i] * u) / 2, 222, t.day[i], dw[i] * u - 6, { size: 37 })).join('');
  s += rect(c, x0, 238, 12 * u, 34, CHALK, ` stroke="${INK}" stroke-width="3"`);
  KS.forEach((h) => { const w = (h / SLOT) * u; const xe = c.X(x0 + w); s += on(h, (w ? rect(c, x0, 238, w, 34, CORAL, ` stroke="${INK}" stroke-width="3"`) : '') + `<path d="M${xe} 234v42" stroke="${INK}" stroke-width="9"/><circle cx="${xe}" cy="255" r="13" fill="${YEL}" stroke="${INK}" stroke-width="5"/>`, ` data-h="${h}"`); });
  s += hs.map((h, i) => num(c, X(i) + u / 2, 322, h, { size: 38, anchor: 'middle' })).join('');
  // three levels, each with its count
  ['now', 'late', 'lost'].forEach((k) => { const y = LV[k]; const fill = k === 'lost' ? CORAL : INK; s += rect(c, 48, y - 34, 1104, 72, CHALK, ` stroke="${fill}" stroke-width="4"`) + say(c, 74, y + 16, t[k], 850, { size: 40, weight: 800, fill }); KS.forEach((h) => { const q = mareeOf(h); s += on(h, num(c, 1130, y + 22, q[k], { size: 62, anchor: 'end', fill }), ` data-${k}="${q[k]}"`); }); });
  MSG.forEach((m, i) => { const x = X(i) + u / 2; ['now', 'late', 'lost'].forEach((k) => { const L = KS.filter((h) => mareeOf(h).st[i] === k); if (!L.length) return; const y = LV[k] + 194; const fill = k === 'now' ? CHALK : k === 'late' ? YEL : '#F3C3B5'; const b = `<use href="#${P}-c"/><use href="#${P}-b" fill="${fill}"/>`; const body = at(c.X(x), y, k === 'lost' ? `<g${mv(P, 'rock', 3 + (i % 3), i, '50% 100%')}><g transform="rotate(${c.rtl ? -12 : 12})">${b}</g></g>` : `<g class="${P}-mv ${P}-st">${b}</g>`);
    s += on(L, body + num(c, x + (k === 'lost' ? 6 : 0), y - 26, m, { size: 42, anchor: 'middle' }) + (k === 'lost' ? crossM(c.X(x), y + 40, 13, CHALK, 9) : k === 'late' ? line(`M${c.X(x) - 13} ${y + 16}h26M${c.X(x) - 13} ${y + 42}h26M${c.X(x) - 11} ${y + 18}l22 22M${c.X(x) + 11} ${y + 18}l-22 22`, INK, 4.5) : ''), ` data-${k}b="${i + 1}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const drissesControls = (locale) => { const q = of(locale, 'drisses'); return { type: 'choice', label: q.label, options: WAY.map((value) => ({ value, label: q.options[value] })), default: WAY_DEF, readout: q.say }; };
export const clocheControls = range('cloche', CL);
export const passerelleControls = (locale) => { const q = of(locale, 'passerelle'); return { type: 'toggles', label: q.label, options: LK.map((value) => ({ value, label: q.options[value], on: !!LK_DEF[value] })), readout: q.say }; };
export const phareControls = range('phare', PH);
export const mareeControls = range('maree', MA);
