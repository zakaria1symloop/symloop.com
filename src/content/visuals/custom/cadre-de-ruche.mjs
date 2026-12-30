// Bespoke animated figures for the 2027 post "Application de gestion de budget" (a household's money between two incomes).
// One world: a frame taken out of a beehive and held up to the light. Pale pine bars with two ears at the top, regular wax cells, warm
// light behind. One cell is 1 000 DA (or one expense, or one repayment: written under each figure), so that every number can be counted.
//  coverArt(): the cover; the frame stands beside the title, never behind it.
//  libre():    reader-driven toggles (data-t-...: what the app knows): the 34 cells of the balance, and four that have not arrived.
//  cash():     reader-driven choice (data-choice, treatment of a withdrawal): the comb of the bank and the comb of the wallet.
//  deux():     reader-driven choice (data-choice, rule): twenty expenses written on two phones, five pairs that look identical.
//  annee():    reader-driven range (data-v, months of preparation): twelve small frames, one for each month.
//  partage():  reader-driven choice (data-choice, way of settling): five people, one path for each repayment, a comb that counts them.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: honey with a light meniscus, lined wax cap, empty cell with its three-sided bottom, double outline, dashed
// outline, or torn comb with bare wood behind. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the
// page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic the cells run from right to left; no
// letter is mirrored.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, da, nbr, U, SOLDE, INFO, INFO_DEF, VAL, libre as libreOf, CA, CA_DEF, ACHATS, ECRIT, RETRAIT, cash as cashOf, RG, RG_DEF,
  PAIRES, SEULS, reste, deux as deuxOf, PREP, MARGE, AN, annee as anneeOf, PG, PG_DEF, AMIS, partage as partageOf,
} from './cadre-de-ruche-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#33200F'; const SOFT = '#573A1E'; const RUST = '#86300F'; const MOSS = '#3C4A22'; const SLATE = '#2E4A66'; const SAGE = '#5C7349';
const PINE = '#EFD8AE'; const PINE2 = '#D9B67E'; const PINE3 = '#B98E54'; const PLATE = '#FBF0D2'; const PAPER = '#FFFBEF'; const WAX = '#D39A3A'; const WAXD = '#A86F1F'; const SHADE = '#7A4E1E';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PINE, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// Latin letters and bare numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PINE, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const put = (c, id, x, y, k = 1, turn = 0) => `<use href="#${id}" transform="translate(${r1(c.X(x))} ${r1(y)})${turn ? ` rotate(${c.rtl ? -turn : turn})` : ''}${k === 1 ? '' : ` scale(${r1(k * 100) / 100})`}"/>`;
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-fl,svg .${P}-cp,svg .${P}-cd,svg .${P}-by,svg .${P}-dr,svg .${P}-mv{animation:none !important}svg .${P}-dr path{stroke-dashoffset:0 !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-fl,.${P}-cp,.${P}-cd,.${P}-by,.${P}-mv{transform-box:fill-box;transform-origin:50% 100%}.${P}-cp{transform-origin:50% 50%}`;
const KEYS = (P, dir = 1) => `@keyframes ${P}-fl{0%{opacity:.2;transform:scaleY(.55)}100%{opacity:1;transform:none}}@keyframes ${P}-cp{0%{opacity:0;transform:scale(1.12)}100%{opacity:1;transform:none}}@keyframes ${P}-cd{0%{transform:translateY(-12px)}100%{transform:none}}@keyframes ${P}-dr{0%{opacity:0}100%{opacity:1}}@keyframes ${P}-by{0%{transform:translate(${-190 * dir}px,-46px)}60%{transform:translate(${-40 * dir}px,-70px)}100%{transform:none}}`;
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { fl: '.5s', cp: '.35s', cd: '.4s', by: '1.1s', dr: '.6s' };
// when a group appears, what it holds moves once: honey rises, a cap closes, a label drops, the bee crosses
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const uniq = (L, f) => [...new Set(L.map(f))];

// ── the comb: every symbol is a regular hexagon of radius 50, centred on 0 0, one point at the top ─
const Q3 = Math.sqrt(3); export const HW = (r) => Q3 * r; // width of a cell, and the step between two cells of a row
const hexa = (r) => [[0, -r], [Q3 * r / 2, -r / 2], [Q3 * r / 2, r / 2], [0, r], [-Q3 * r / 2, r / 2], [-Q3 * r / 2, -r / 2]];
const pt = ([x, y]) => `${Math.round(x * 100) / 100} ${Math.round(y * 100) / 100}`;
const hd = (r) => `M${hexa(r).map(pt).join('L')}Z`;
const hex = (r, fill, extra = '') => `<path d="${hd(r)}" fill="${fill}"${extra}/>`;
const wall = (w = 7) => hex(50, 'none', ` stroke="${WAXD}" stroke-width="${w + 2}" stroke-linejoin="round"`) + hex(50, 'none', ` stroke="${WAX}" stroke-width="${w - 1}" stroke-linejoin="round"`);
const bottom = (col) => line('M0 0V-34M0 0L29.4 17M0 0L-29.4 17', col, 2.4);
const HONEY = (P) => hex(50, '#C97F12') + hex(45, `url(#${P}h)`) + `<path d="M-37-11L0-32L37-11" fill="none" stroke="#FFF0B4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="M-30 18Q-26 27-14 32" fill="none" stroke="#FFE08A" stroke-width="5" stroke-linecap="round" opacity=".8"/><ellipse cx="17" cy="-5" rx="6" ry="4" fill="#FFF6D2" opacity=".85"/>` + wall();
const CAPPED = (P) => hex(50, '#D9B06A') + hex(43, `url(#${P}c)`) + ['M-25-15Q0-29 25-15', 'M-32-2Q0-17 32-2', 'M-32 11Q0-4 32 11', 'M-24 23Q0 11 24 23'].map((d) => line(d, '#B98B45', 2.6)).join('') + wall();
const EMPTY = (P) => hex(50, `url(#${P}v)`) + `<path d="M-38-22L0-44L38-22L31-18L0-35L-31-18L-31 18L-38 22Z" fill="#8A5A20" opacity=".55"/>` + bottom('#A9752F') + wall();
const DASHED = hex(44, PLATE, ` stroke="${RUST}" stroke-width="4" stroke-dasharray="9 8" stroke-linejoin="round"`);
const DOUBLE = (P) => hex(50, `url(#${P}v)`) + bottom('#A9752F') + wall() + hex(38, 'none', ` stroke="${RUST}" stroke-width="4.5" stroke-linejoin="round"`);
const TORN = hex(48, '#B98A4C') + line('M-22-34V32M-8-40V38M7-41V36M21-33V34', '#8F6430', 2.8) + line('M-15-22V-2M14 4V24', '#D3A868', 2.8) + `<path d="M0-50L22-37.300L14-31L6-36L-2-29L-12-36L-20-30L-22-37.300ZM43.300-25V-4L36-9L33-18L25-24L31-32.100ZM43.300 25L24 36.100L27 27L35 23L34 12L43.300 6ZM0 50L-23 36.700L-15 31L-8 37L1 30L9 36L17 30L21 37.900ZM-43.300 25V3L-36 9L-37 18L-28 23L-31 32.100ZM-43.300-25L-29-33.300L-32-24L-38-19L-35-9L-43.300-6Z" fill="${WAX}" stroke="${WAXD}" stroke-width="2.4" stroke-linejoin="round"/>`.replace(/(\.\d)00/g, '$1');
const TRACE = hex(47, '#F9E7B8', ` stroke="#C99A48" stroke-width="2.6" stroke-linejoin="round"`) + bottom('#DDB66C');
const PLAIN = hex(50, PLATE) + wall(8);
const BEE = `<g stroke="${INK}" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M-6-11L-15-22L-20-20M2-12L2-25L-3-29M9-10L18-20L24-19M-6 11L-15 22L-20 20M2 12L2 25L-3 29M9 10L18 20L24 19M28-4Q36-7 40-13M28 4Q36 7 40 13"/></g>`
  + `<path d="M-44 0Q-40-13-22-14Q-6-13-5 0Q-6 13-22 14Q-40 13-44 0Z" fill="#B97A24"/><path d="M-14-13.500Q-9 0-14 13.500M-23-14Q-18 0-23 14M-32-11.500Q-28 0-32 11.500M-39-7Q-37 0-39 7" fill="none" stroke="${INK}" stroke-width="4.600"/>`.replace(/(\d)\.(5|6)00/g, '$1.$2')
  + `<ellipse cx="5" cy="0" rx="12.500" ry="12" fill="#7A5423"/><ellipse cx="4" cy="0" rx="8" ry="7.500" fill="#A67A3A"/><ellipse cx="22" cy="0" rx="7.500" ry="8.500" fill="${INK}"/>`.replace(/\.500/g, '.5')
  + `<g fill="#FFFDF5" fill-opacity=".72" stroke="#8C7550" stroke-width="1.6"><path d="M6-8Q-8-40-32-38Q-42-30-2-7Z"/><path d="M0-8Q-22-26-38-21Q-38-13-4-5Z"/><path d="M6 8Q-8 40-32 38Q-42 30-2 7Z"/><path d="M0 8Q-22 26-38 21Q-38 13-4 5Z"/></g>`;
const defs = (P) => `<defs><linearGradient id="${P}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC94F"/><stop offset=".55" stop-color="#F3A524"/><stop offset="1" stop-color="#D9820F"/></linearGradient><radialGradient id="${P}c" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#FFF6DD"/><stop offset=".6" stop-color="#F3DDAE"/><stop offset="1" stop-color="#DDB873"/></radialGradient><linearGradient id="${P}v" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#C08F49"/><stop offset="1" stop-color="#EBCB8E"/></linearGradient><radialGradient id="${P}l" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#FFF3C9"/><stop offset=".7" stop-color="#FBD98D"/><stop offset="1" stop-color="#EDB95A"/></radialGradient><radialGradient id="${P}g"><stop offset="0" stop-color="#FFF4CE" stop-opacity=".85"/><stop offset="1" stop-color="#FFF4CE" stop-opacity="0"/></radialGradient><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E6BF"/><stop offset="1" stop-color="#E5C184"/></linearGradient>`
  + `<g id="${P}m">${HONEY(P)}</g><g id="${P}o">${CAPPED(P)}</g><g id="${P}e">${EMPTY(P)}</g><g id="${P}n">${DASHED}</g><g id="${P}d">${DOUBLE(P)}</g><g id="${P}x">${TORN}</g><g id="${P}t">${TRACE}</g><g id="${P}p">${PLAIN}</g><g id="${P}b">${BEE}</g>`
  + `<g id="${P}A">${disc(0, 0, 17, SLATE)}${disc(0, 0, 23, 'none', ` stroke="${SLATE}" stroke-width="3.5"`)}</g><g id="${P}B">${box(-17, -17, 34, 34, SAGE, 3)}${box(-23, -23, 46, 46, 'none', 5, ` stroke="${SAGE}" stroke-width="3.5"`)}</g></defs>`;
// a bar of pine: grain close to the edges only, so that no line runs behind the words
const bar = (x, y, w, h, r = 6) => box(x, y, w, h, PINE, r, ` stroke="${PINE3}" stroke-width="2.5"`) + (w > h ? line(`M${r1(x + 14)} ${r1(y + 6)}H${r1(x + w * 0.62)}M${r1(x + w * 0.3)} ${r1(y + h - 6)}H${r1(x + w - 14)}`, PINE2, 2.4) : line(`M${r1(x + w / 2 - 3)} ${r1(y + 12)}V${r1(y + h * 0.6)}M${r1(x + w / 2 + 4)} ${r1(y + h * 0.35)}V${r1(y + h - 12)}`, PINE2, 2.4));
// a frame: top bar with its two ears, two sides, bottom bar, and the light behind
const frame = (c, P, x, y, w, h, top = 60, ear = 24) => { const X = c.RX(x, w); return box(X - 2, y + 12, w + 10, h, SHADE, 8, ' opacity=".28"') + box(X + 10, y + top - 6, w - 20, h - top, `url(#${P}l)`) + bar(X, y + top - 8, 20, h - top + 6, 3) + bar(X + w - 20, y + top - 8, 20, h - top + 6, 3) + bar(X, y + h - 22, w, 22, 4) + box(X - ear, y + 4, w + 2 * ear, 26, PINE2, 5, ` stroke="${PINE3}" stroke-width="2.5"`) + bar(X, y, w, top, 6); };
const board = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 4, y + 8, w, h, SHADE, 9, ' opacity=".28"') + bar(X, y, w, h, 9) + [[X + 20, y + 20], [X + w - 20, y + 20], [X + 20, y + h - 20], [X + w - 20, y + h - 20]].map(([a, b]) => disc(a, b, 5, PINE3)).join(''); };
const card = (c, x, y, w, h, fill = PAPER, extra = ` stroke="${PINE3}" stroke-width="2"`) => slab(c, x + (c.rtl ? -2 : 2), y + 4, w, h, SHADE, 6, ' opacity=".25"') + slab(c, x, y, w, h, fill, 6, extra);
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + box(0, 0, 1200, H, '#F6D899') + box(0, 0, 1200, H, `url(#${P}s)`) + `<ellipse cx="600" cy="${r1(H * 0.45)}" rx="900" ry="${r1(H * 0.55)}" fill="url(#${P}g)"/>`;
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 28, 1120, 206) + (c.rtl ? mid(c, 600, 100, t.title, 1040, { size: size || 58, weight: 800 }) : mid(c, 600, 100, t.title, 1060, { size: size || 66, weight: 400, font: 'serif' })) + mid(c, 600, 156, a, 1070, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 206, b, 700, { size: 34, fill: RUST }); };
const close = (css, P, dir) => `<style>${[...new Set(css)].join('')}${KEYS(P, dir)}${calm(P)}</style></svg>`;
const legend = (c, P, y, items, foot) => { const W = items.map(([, w]) => 74 + room(w) * 34 * (c.rtl ? 0.47 : 0.52)); const gap = Math.min(56, (1006 - W.reduce((a, b) => a + b, 0)) / Math.max(1, items.length - 1)); let x = 600 - (W.reduce((a, b) => a + b, 0) + gap * (items.length - 1)) / 2; let s = board(c, 40, y, 1120, 156); items.forEach(([id, w], i) => { s += put(c, `${P}${id}`, x + 28, y + 50, /[AB]/.test(id) ? 1 : 0.6) + say(c, x + 66, y + 62, w, 460, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); return s + mid(c, 600, y + 128, foot, 1070, { size: 34, fill: SOFT, weight: 600 }); };
const tile = (c, x, y, w, h, label) => board(c, x, y, w, h) + mid(c, x + w / 2, y + 54, label, w - 56, { size: 34, fill: SOFT, weight: 600 });
// centres of the cells of a comb: rows of n and n - 1 cells (or shifted rows of n), counted in the reading direction
const comb = (n, r, x, y, w, even = false) => { const L = []; const full = Math.ceil(n / w) + 2; for (let q = 0; q < full && L.length < n; q += 1) { const shift = q % 2; const m = shift && !even ? w - 1 : w; for (let i = 0; i < m && L.length < n; i += 1) L.push([x + (i + 0.5 + (shift ? 0.5 : 0)) * HW(r), y + r + q * 1.5 * r]); } return L; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cr0'; const H = 670; const X = 706; const W = 430; const r = 42;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, '#F6D899') + box(0, 0, 1200, H, `url(#${P}s)`) + `<ellipse cx="${c.X(920)}" cy="335" rx="520" ry="460" fill="url(#${P}g)"/>`;
  s += board(c, 34, 34, 606, 602) + frame(c, P, X, 34, W, 606, 40, 30);
  const L = comb(SOLDE, r, X + (W - 5 * HW(r)) / 2, 92, 5); const V = VAL.loyer + VAL.ecole + VAL.telecom + VAL.annuel;
  s += L.map(([x, y], i) => put(c, `${P}${i < V ? 'o' : i < V + VAL.autre ? 'e' : 'm'}`, x, y, r / 50)).join('');
  s += an(P, 'mv" style="animation:cr0-idle 6s ease-in-out infinite', put(c, `${P}b`, X + 306, 566, 0.95, rtl ? 194 : -14));
  s += say(c, 76, 98, t.eyebrow, 520, { size: 32, fill: SOFT }); const step = rtl ? 108 : 110;
  t.title.forEach((l, i) => { s += say(c, 72, (rtl ? 208 : 214) + i * step, l, 550, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 76, 524, t.subtitle[0], 540, { size: 40 }) + say(c, 76, 572, t.subtitle[1], 540, { size: 40, fill: RUST }) + say(c, 76, 611, 'symloop.com', 300, { size: 26, fill: SOFT });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}@keyframes ${P}-idle{0%,100%{transform:none}50%{transform:translate(${rtl ? 8 : -8}px,-5px)}}${calm(P)}</style></svg>`;
}

// ── 1. thirty-four cells, six pieces of information ───────────────────────
export function libre(t, rtl, s0 = INFO_DEF) {
  const c = ctx(rtl); const P = 'cr1'; const css = [base(P)]; const Q = states(INFO).map((q) => ({ q, r: libreOf(q) })); const on = toggler(P, css, s0, INFO); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yC = 264; const yF = yC + 3 * 96 + 22; const r = 63; const HF = 60 + 30 + 2 * r + 4.5 * r + 46; const yB = yF + HF + 34; const yL = yB + 236; const H = yL + 156 + 34;
  const sym = (k) => (k === 'autre' ? 'e' : k === 'remb' ? 'm' : 'o');
  let s = sheet(P, H, t) + title(c, P, t);
  INFO.forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = yC + Math.floor(i / 2) * 96; const [w, n] = t.rows[k]; s += card(c, x, y, 550, 82) + on(when((z) => !z.q[k]), an(P, 'cp', put(c, `${P}${k === 'remb' ? 'n' : 'm'}`, x + 50, y + 41, 0.64)), ` data-off="${k}"`) + on(when((z) => z.q[k]), an(P, 'cp', put(c, `${P}${sym(k)}`, x + 50, y + 41, 0.64)), ` data-on="${k}"`) + say(c, x + 96, y + 54, w, 374, { on: PAPER, size: 36 }) + num(c, x + 508, y + 56, n, { on: PAPER, size: 42, fill: RUST }); });
  s += frame(c, P, 60, yF, 1080, HF, 60) + mid(c, 600, yF + 42, t.cadre, 1000, { size: 36 });
  // the balance: rent, school, telephone, the other purchase, the yearly share, then what stays free
  const L = comb(SOLDE, r, 600 - 4.5 * HW(r), yF + 90, 9); let i0 = 0;
  [...INFO.filter((k) => k !== 'remb'), 'reste'].forEach((k) => { const n = VAL[k] || SOLDE - i0; const G = L.slice(i0, i0 + n); i0 += n; const draw = (id, z) => G.map(([x, y]) => an(P, z, put(c, `${P}${id}`, x, y, r / 50))).join(''); if (k === 'reste') { s += draw('m', 'fl'); return; } s += on(when((z) => !z.q[k]), draw('m', 'fl'), ` data-libre="${k}:${n}"`) + on(when((z) => z.q[k]), draw(sym(k), 'cp'), ` data-pris="${k}:${n}"`); });
  // four cells that have not arrived: a separate piece of comb
  s += frame(c, P, 60, yB, 400, 206, 60) + mid(c, 260, yB + 42, t.attente, 380, { size: 34 }); const G = comb(4, 42, 260 - 2 * HW(42), yB + 84, 4);
  s += on(when((z) => !z.q.remb), G.map(([x, y]) => put(c, `${P}n`, x, y, 0.84)).join(''), ' data-attente="4"') + on(when((z) => z.q.remb), G.map(([x, y]) => an(P, 'fl', put(c, `${P}m`, x, y, 0.72) + put(c, `${P}n`, x, y, 0.84).replace('<use', '<use opacity="0"'))).join('') + G.map(([x, y]) => `<path d="${hd(40)}" transform="translate(${r1(c.X(x))} ${r1(y)})" fill="none" stroke="${RUST}" stroke-width="4" stroke-dasharray="9 8"/>`).join(''), ' data-compte="4"');
  s += tile(c, 500, yB, 320, 206, t.box[0]) + tile(c, 840, yB, 320, 206, t.box[1]);
  uniq(Q, (z) => z.r.libre).forEach((n) => { s += on(when((z) => z.r.libre === n), an(P, 'cd', mid(c, 660, yB + 140, da(l, n), 300, { size: 56, weight: 800, fill: MOSS })), ` data-b0="${n}"`); });
  uniq(Q, (z) => z.r.jour).forEach((n) => { s += on(when((z) => z.r.jour === n), an(P, 'cd', mid(c, 1000, yB + 140, da(l, n), 300, { size: 56, weight: 800, fill: RUST })), ` data-b1="${n}"`); });
  return s + legend(c, P, yL, [['m', t.key[0]], ['o', t.key[1]], ['e', t.key[2]], ['n', t.key[3]]], t.foot) + close(css, P);
}

// ── 2. the comb of the bank, the comb of the wallet ───────────────────────
export function cash(t, rtl, k0 = CA_DEF) {
  const c = ctx(rtl); const P = 'cr2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const r = 46;
  const yN = 264; const yF = yN + 122; const HF = 60 + 30 + 2 * r + 1.5 * r + 48; const yS = yF + HF + 34; const yB = yS + 160; const yL = yB + 232; const H = yL + 156 + 34; const xF = [40, 640]; const WF = 520;
  let s = sheet(P, H, t) + title(c, P, t) + board(c, 40, yN, 1120, 90); CA.forEach((k) => { s += on(k, an(P, 'cd', mid(c, 600, yN + 58, t.note[k], 1050, { size: 38, fill: k === 'deplacer' ? MOSS : RUST })), ` data-note="${k}"`); });
  s += xF.map((x, i) => frame(c, P, x, yF, WF, HF, 60, 16) + mid(c, x + WF / 2, yF + 43, t.lieu[i], 460, { size: 38 })).join('');
  const C2 = xF.map((x) => comb(RETRAIT, r, x + WF / 2 - 2.75 * HW(r), yF + 90, 5, true)); const cell = (id, [x, y], z = 'cp') => an(P, z, put(c, `${P}${id}`, x, y, r / 50));
  // small wax bridges between the twins
  s += on('double', [0, 1].map((q) => { const [x, y] = C2[0][q * 5 + 4]; const [a] = C2[1][q * 5]; const x0 = c.X(x + HW(r) / 2 - 2); const x1 = c.X(a - HW(r) / 2 + 2); const m = (x0 + x1) / 2; return line(`M${r1(x0)} ${r1(y - 9)}Q${r1(m)} ${r1(y + 5)} ${r1(x1)} ${r1(y - 9)}M${r1(x0)} ${r1(y + 9)}Q${r1(m)} ${r1(y + 23)} ${r1(x1)} ${r1(y + 9)}`, WAXD, 11) + line(`M${r1(x0)} ${r1(y - 9)}Q${r1(m)} ${r1(y + 5)} ${r1(x1)} ${r1(y - 9)}M${r1(x0)} ${r1(y + 9)}Q${r1(m)} ${r1(y + 23)} ${r1(x1)} ${r1(y + 9)}`, WAX, 7); }).join(''));
  s += on('double', C2[0].map((p) => cell('d', p)).join(''), ' data-banque="double:10"') + on('retrait', C2[0].map((p) => cell('e', p)).join(''), ' data-banque="depense:10"') + on('deplacer', C2[0].map((p) => cell('t', p)).join(''), ' data-banque="deplace:10"');
  s += on('double', C2[1].map((p, i) => cell(i < ECRIT ? 'd' : 'n', p)).join(''), ` data-poche="${ECRIT}:${RETRAIT - ECRIT}"`) + on('retrait', C2[1].map((p) => cell('n', p)).join(''), ` data-poche="0:${RETRAIT}"`) + on('deplacer', C2[1].map((p, i) => cell(i < ECRIT ? 'e' : 'n', p)).join(''), ` data-poche="${ECRIT}:${RETRAIT - ECRIT}"`);
  s += on('deplacer', an(P, 'by', put(c, `${P}b`, 600, yF + 128, 0.92, rtl ? 180 : 0)));
  s += card(c, 40, yS, 1120, 126) + say(c, 76, yS + 54, t.liste[0], 1060, { on: PAPER, size: 34 }) + say(c, 76, yS + 102, t.liste[1], 1060, { on: PAPER, size: 34, fill: RUST });
  [(q) => q.app, (q) => q.reel, (q) => q.explique].forEach((g, i) => { const x = 40 + i * 380; s += tile(c, x, yB, 360, 200, t.box[i]); uniq(CA, (k) => g(cashOf(k))).forEach((n) => { s += on(CA.filter((k) => g(cashOf(k)) === n), an(P, 'cd', mid(c, x + 180, yB + 140, da(l, n * U), 330, { size: 58, weight: 800, fill: [n === cashOf('retrait').reel ? INK : RUST, INK, MOSS][i] })), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['e', t.key[0]], ['d', t.key[1]], ['n', t.key[2]], ['t', t.key[3]]], t.foot) + close(css, P, rtl ? -1 : 1);
}

// ── 3. twenty expenses, five pairs that look identical ────────────────────
export function deux(t, rtl, k0 = RG_DEF) {
  const c = ctx(rtl); const P = 'cr3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const r = 52; const r2 = 46;
  const y1 = 264; const H1 = 60 + 24 + 2 * r + 12 + 142 + 44; const y2 = y1 + H1 + 36; const RH = 2 * r2 + 10 + 98 + 20; const H2 = 60 + 24 + 2 * RH + 24; const yB = y2 + H2 + 34; const yL = yB + 232; const H = yL + 156 + 34; const cx = (i) => 66 + (i % 5 + 0.5) * 213.6;
  let s = sheet(P, H, t) + title(c, P, t) + frame(c, P, 40, y1, 1120, H1, 60, 20) + mid(c, 600, y1 + 43, t.paires, 900, { size: 36 }) + frame(c, P, 40, y2, 1120, H2, 60, 20) + mid(c, 600, y2 + 43, t.seuls, 900, { size: 36 });
  const quand = (j, a) => `${t.jour(j)} · ${nbr(l, a * U)}`; const cell = (id, x, y, q, p) => an(P, 'cp', put(c, `${P}${id}`, x, y, q / 50) + (p ? put(c, `${P}${p}`, x, y, 0.9) : ''));
  PAIRES.forEach((p, i) => { const [k, j, a, vrai] = p; const x = cx(i); const y = y1 + 84 + r; const g = HW(r) / 2; const yt = y + r + 12;
    s += cell('e', x - g, y, r, 'A').replace(/ class="[^"]*"/, '');
    const etat = (q) => (q === 'garder' ? (vrai ? 'trop' : 'deux') : q === 'fusion' ? (vrai ? 'bon' : 'perdu') : vrai ? 'bon' : 'deux');
    uniq(RG, etat).forEach((e) => { const K = RG.filter((q) => etat(q) === e); const twin = { trop: cell('d', x + g, y, r, 'B') + cell('d', x - g, y, r, 'A'), deux: cell('e', x + g, y, r, 'B'), bon: cell('o', x + g, y, r), perdu: cell('x', x + g, y, r) }[e]; s += on(K, twin, ` data-paire="${k}${j}:${e}"`); });
    s += card(c, x - 101, yt, 202, 142, PLATE) + mid(c, x, yt + 40, t.noms[k], 196, { on: PLATE, size: 36 }) + mid(c, x, yt + 84, quand(j, a), 200, { on: PLATE, size: 32, fill: SOFT, weight: 600 });
    uniq(RG, etat).forEach((e) => { s += on(RG.filter((q) => etat(q) === e), mid(c, x, yt + 126, t.etat[e], 200, { on: PLATE, size: 32, fill: e === 'bon' || e === 'deux' ? MOSS : RUST })); }); });
  SEULS.forEach(([k, j, a, p], i) => { const x = cx(i); const y = y2 + 84 + r2 + Math.floor(i / 5) * RH; const yt = y + r2 + 10; s += put(c, `${P}e`, x, y, r2 / 50) + put(c, `${P}${p}`, x, y, 0.86) + card(c, x - 101, yt, 202, 98, PLATE) + mid(c, x, yt + 40, t.noms[k], 196, { on: PLATE, size: 36 }) + mid(c, x, yt + 84, quand(j, a), 200, { on: PLATE, size: 32, fill: SOFT, weight: 600 }); });
  [(q) => q.total, (q) => q.vrai, (q) => q.questions].forEach((g, i) => { const x = 40 + i * 380; s += tile(c, x, yB, 360, 200, t.box[i]); uniq(RG, (k) => g(deuxOf(k))).forEach((n) => { const o = { size: i === 2 ? 78 : 58, weight: 800, fill: [n === deuxOf('garder').vrai ? INK : RUST, INK, SLATE][i] }; s += on(RG.filter((k) => g(deuxOf(k)) === n), an(P, 'cd', i === 2 ? num(c, x + 180, yB + 148, n, o) : mid(c, x + 180, yB + 140, da(l, n * U), 330, o)), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['A', t.key[0]], ['B', t.key[1]], ['o', t.key[2]], ['x', t.key[3]]], t.foot) + close(css, P);
}

// ── 4. twelve small frames ────────────────────────────────────────────────
export function annee(t, rtl, v0 = PREP.def) {
  const c = ctx(rtl); const P = 'cr4'; const css = [base(P)]; const KS = span(PREP.min, PREP.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const r = 34; const w = 356;
  const y0 = 264; const HT = 272; const PITCH = HT + 26; const yB = y0 + 4 * PITCH + 6; const yL = yB + 232; const H = yL + 156 + 34;
  let s = sheet(P, H, t) + title(c, P, t);
  t.mois.forEach((m, i) => { const x = 40 + (i % 3) * 382; const y = y0 + Math.floor(i / 3) * PITCH; s += frame(c, P, x, y, w, HT, 56, 10) + mid(c, x + w / 2, y + 40, m, 320, { size: 36 }); const G = comb(9, r, x + w / 2 - 2.5 * HW(r) + (c.rtl ? 0 : 0), y + 70, 5, false); const top = G.slice(5, 9); const low = span(0, 4).map((q) => [G[q][0], top[0][1] + 1.5 * r]); const row1 = top.map(([a, b]) => [a, b - 1.5 * r]); const row2 = low.map(([a, b]) => [a, b - 1.5 * r]);
    span(0, MARGE - 1).forEach((q) => { const K = KS.filter((k) => anneeOf(k).charge[i] > q); s += on(K, an(P, 'cp', put(c, `${P}o`, ...row1[q], r / 50)), ` data-pris="${i}:${q}"`) + on(KS.filter((k) => !K.includes(k)), an(P, 'fl', put(c, `${P}m`, ...row1[q], r / 50)), ` data-reste="${i}:${q}"`); });
    span(0, Math.max(...KS.map((k) => anneeOf(k).trou[i])) - 1).forEach((q) => { s += on(KS.filter((k) => anneeOf(k).trou[i] > q), an(P, 'cp', put(c, `${P}x`, ...row2[q], r / 50)), ` data-manque="${i}:${q}"`); });
    const e = AN.find((a) => a[1] === i + 1); if (e) s += card(c, x + 28, y + HT - 72, w - 56, 48) + mid(c, x + w / 2, y + HT - 36, `${t.noms[e[0]]}${l === 'fr' ? '\u00a0:' : ':'} ${e[2]}`, 296, { on: PAPER, size: 33, fill: RUST }); });
  [(q) => q.manque, (q) => q.fond, (q) => q.haut].forEach((g, i) => { const x = 40 + i * 380; s += tile(c, x, yB, 360, 200, t.box[i]); uniq(KS, (k) => g(anneeOf(k))).forEach((n) => { const o = { size: i ? 58 : 82, weight: 800, fill: i < 2 ? (n ? RUST : MOSS) : INK }; s += on(KS.filter((k) => g(anneeOf(k)) === n), i ? mid(c, x + 180, yB + 140, da(l, n * U), 330, o) : num(c, x + 180, yB + 150, n, o), ` data-b${i}="${n}"`); }); });
  return s + legend(c, P, yL, [['m', t.key[0]], ['o', t.key[1]], ['x', t.key[2]]], t.foot) + close(css, P);
}

// ── 5. five people, one path for each repayment ───────────────────────────
export function partage(t, rtl, k0 = PG_DEF) {
  const c = ctx(rtl); const P = 'cr5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yF = 270; const HF = 772; const cy = yF + 60 + 374; const R = 278; const r = 56; const yT = yF + HF + 34; const HT = 60 + 26 + 2 * 42 + 1.5 * 42 + 44; const yB = yT + HT + 34; const yL = yB + 232; const H = yL + 92 + 34;
  const pos = Object.fromEntries(AMIS.map((p, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [p, [600 + R * 1.42 * Math.cos(a), cy + R * Math.sin(a)]]; }));
  let s = sheet(P, H, t) + title(c, P, t) + frame(c, P, 40, yF, 1120, HF, 60, 20) + mid(c, 600, yF + 42, t.payeurs, 1050, { size: 36 }) + slab(c, 84, yF + 82, 1032, HF - 126, '#FCEBBD', 16, ` stroke="${WAX}" stroke-width="3"`);
  const path = (f, g, off) => { const [ax, ay] = pos[f]; const [bx, by] = pos[g]; const X0 = c.X(ax); const X1 = c.X(bx); const d = Math.hypot(X1 - X0, by - ay); const ux = (X1 - X0) / d; const uy = (by - ay) / d; const nx = -uy; const ny = ux; const o = off * 0.55; const sx = X0 + ux * (r + 10) + nx * o; const sy = ay + uy * (r + 10) + ny * o; const ex = X1 - ux * (r + 26) + nx * o; const ey = by - uy * (r + 26) + ny * o; const mx = (sx + ex) / 2 + nx * off * 0.9; const my = (sy + ey) / 2 + ny * off * 0.9; const tx = ex - mx; const ty = ey - my; const q = Math.hypot(tx, ty); const vx = tx / q; const vy = ty / q; return { d: `M${r1(sx)} ${r1(sy)}Q${r1(mx)} ${r1(my)} ${r1(ex)} ${r1(ey)}`, head: `M${r1(ex + vx * 16)} ${r1(ey + vy * 16)}L${r1(ex - vy * 9)} ${r1(ey + vx * 9)}L${r1(ex + vy * 9)} ${r1(ey - vx * 9)}Z`, mid: [(sx + 2 * mx + ex) / 4, (sy + 2 * my + ey) / 4] }; };
  PG.forEach((k) => { const q = partageOf(k); const seen = {}; const key = (a, b) => [a, b].sort().join(''); const tot = {}; q.T.forEach(([a, b]) => { tot[key(a, b)] = (tot[key(a, b)] || 0) + 1; });
    const inner = q.T.map(([a, b]) => { const K = key(a, b); const i = seen[K] || 0; seen[K] = i + 1; const off = (i - (tot[K] - 1) / 2) * 34 * (a < b ? 1 : -1); const z = path(a, b, off); return line(z.d, RUST, k === 'groupe' ? 8 : 4.5) + `<path d="${z.head}" fill="${RUST}" stroke="${RUST}" stroke-width="3" stroke-linejoin="round"/>`; }).join('');
    s += on(k, an(P, 'dr', inner), ` data-traits="${q.n}"`);
    if (k === 'groupe') s += on(k, q.T.map(([a, b, v]) => { const [mx, my] = path(a, b, 0).mid; const w = 206; const x = c.X(mx) - w / 2; return card(c, x, my - 27, w, 54) + mid(c, x + w / 2, my + 13, da(l, v), 200, { on: PAPER, size: 36 }); }).join(''), ` data-montants="${q.n}"`); });
  AMIS.forEach((p) => { const [x, y] = pos[p]; s += put(c, `${P}p`, x, y, r / 50) + num(c, x, y + 20, p, { on: PLATE, size: 58 }); });
  s += on('groupe', an(P, 'by', put(c, `${P}b`, 600, cy + 92, 1.15, rtl ? 188 : -8)));
  s += frame(c, P, 40, yT, 1120, HT, 60, 20) + mid(c, 600, yT + 42, t.compte, 1000, { size: 36 }); const G = comb(20, 42, 600 - 5.25 * HW(42), yT + 86, 10, true);
  G.forEach(([x, y], i) => { const K = PG.filter((k) => partageOf(k).n > i); s += on(K, an(P, 'fl', put(c, `${P}m`, x, y, 0.84)), ` data-plein="${i}"`) + on(PG.filter((k) => !K.includes(k)), put(c, `${P}e`, x, y, 0.84), ` data-vide="${i}"`); });
  [(q) => q.n, (q) => q.total].forEach((g, i) => { const x = 40 + i * 570; s += tile(c, x, yB, 550, 200, t.box[i]); PG.forEach((k) => { const n = g(partageOf(k)); s += on(k, an(P, 'cd', i ? mid(c, x + 275, yB + 146, da(l, n), 500, { size: 66, weight: 800, fill: MOSS }) : num(c, x + 275, yB + 150, n, { size: 84, fill: RUST })), ` data-b${i}="${n}"`); }); });
  return s + board(c, 40, yL, 1120, 92) + mid(c, 600, yL + 58, t.foot, 1050, { size: 34, fill: SOFT, weight: 600 }) + close(css, P, rtl ? -1 : 1);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const libreControls = (locale) => { const q = of(locale, 'libre'); return { type: 'toggles', label: q.label, options: INFO.map((value) => ({ value, label: q.options[value], on: !!INFO_DEF[value] })), readout: q.say }; };
export const cashControls = choice('cash', CA, CA_DEF);
export const deuxControls = choice('deux', RG, RG_DEF);
export const anneeControls = (locale) => { const q = of(locale, 'annee'); return { type: 'range', label: q.label, min: PREP.min, max: PREP.max, step: PREP.step, default: PREP.def, format: q.format, readout: q.say }; };
export const partageControls = choice('partage', PG, PG_DEF);
