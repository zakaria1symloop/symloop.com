// Bespoke animated figures for the 2027 post "Custom business software" (the rule everybody has, and the exception that makes a trade).
// One world: a luthier's bench where an oud is made to measure. Pale spruce soundboard, walnut and lemonwood ribs, a carved rosette,
// strings over a bone nut, pegs, small clamps, thin shavings, a wall of soft indigo grey lit from one side. No face, no hand, no note.
// One string is a rule, a string that hangs loose is an exception not written, a rib is a piece of information, a peg is a limit.
//  coverArt():  the cover; one string vibrates and settles, two shavings fall, away from the title.
//  regles():    reader-driven toggles (data-t-...: rules): six strings, forty requests, three counts.
//  limite():    reader-driven range (data-v, hours): a peg that turns, forty dots sorted by hours, four counts.
//  phrases():   reader-driven choice (data-choice, sentence): two questions, the written rule, three past cases, the verdict.
//  bascule():   reader-driven range (data-v, day): twelve strips with their pencil marks, and the day the new rule starts.
//  porte():     reader-driven toggles (data-t-...: information): the eight ribs of the back, seconds and requests stopped.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no string runs through a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, REQ, RU, RU_DEF, EXC, RUN, regles as reglesOf, LI, limite as limiteOf, changes, PH, PH_DEF, PHN, PW, VERDICT,
  DA, OPEN, bascule as basculeOf, IN, IN_DEF, INN, SEC, NEED, porte as porteOf,
} from './luthier-strings.mjs';

export const STRINGS = DRAWN;

const ONT = '#F8EFDC'; const ONT2 = '#CDD2E4'; const GOLD = '#F2CB80'; const WARM = '#FFC0A6'; const MINT = '#C3E8C8';
const INK = '#231A13'; const INK2 = '#5B4635'; const RED = '#96281A'; const PINE = '#1D5A40';
const SPRUCE = '#F1DBAE'; const EDGE = '#B98F55'; const LEMON = '#E2B45A'; const WALNUT = '#6E452B'; const DARKW = '#452A19'; const BONE = '#FAF4E6'; const STR = '#FFFDF4'; const DEEP = '#232A40';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: ONT, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: ONT, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a string settles, a peg turns, a rib takes its place
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-in .6s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// the single movement of each figure
const IN_KEY = { vib: '0%{transform:translateY(0)}15%{transform:translateY(6px)}30%{transform:translateY(-5px)}45%{transform:translateY(3.5px)}60%{transform:translateY(-2.5px)}80%{transform:translateY(1px)}100%{transform:none}', peg: '0%{transform:rotate(-38deg)}70%{transform:rotate(5deg)}100%{transform:none}', rib: '0%{transform:translateY(-26px);opacity:.2}100%{transform:none;opacity:1}', lay: '0%{transform:translateX(-22px);opacity:.3}100%{transform:none;opacity:1}' };
const KEYS = (P, kind) => `@keyframes ${P}-in{${IN_KEY[kind]}}@keyframes ${P}-fall{0%{transform:translate(0,0) rotate(0);opacity:0}12%{opacity:1}80%{opacity:1}100%{transform:translate(26px,190px) rotate(150deg);opacity:0}}@keyframes ${P}-hum{0%,60%,100%{transform:none}63%{transform:translateX(3px)}66%{transform:translateX(-3px)}69%{transform:translateX(2px)}72%{transform:translateX(-1.5px)}76%{transform:translateX(.8px)}}`;
const mv = (P, name, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${sec}s ease-in-out ${delay}s infinite"`;

// ── the workshop ──────────────────────────────────────────────────────────
const defs = (P) => `<linearGradient id="${P}t" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#566083"/><stop offset=".45" stop-color="#414A69"/><stop offset="1" stop-color="#313952"/></linearGradient><linearGradient id="${P}s" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#FAEAC6"/><stop offset="1" stop-color="#EBCF9A"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A38"/><stop offset="1" stop-color="#543320"/></linearGradient><linearGradient id="${P}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2CC7E"/><stop offset="1" stop-color="#CF9A3E"/></linearGradient>`;
// the wall, then the edge of the bench at the very bottom
const wall = (P, H) => box(0, 0, 1200, H, `url(#${P}t)`) + box(0, H - 18, 1200, 18, DARKW) + box(0, H - 22, 1200, 5, '#A5703F');
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + wall(P, H);
const title = (c, t) => mid(c, 600, 96, t.title, 1120, { size: c.rtl ? 54 : 53, weight: 800 }) + mid(c, 600, 152, t.header, 1120, { size: 36, weight: 600, fill: GOLD });
const foot = (c, H, note) => mid(c, 600, H - 50, note, 1120, { size: 36, weight: 600, fill: ONT2 });
const close = (css, P, kind) => `<style>${[...new Set(css)].join('')}${KEYS(P, kind)}${calm(P)}</style></svg>`;
// a plank of spruce, with a few upright lines of grain, very pale
const plank = (P, x, y, w, h, r = 14, fill = `url(#${P}s)`) => box(x + 5, y + 9, w, h, '#161B2B', r, ' opacity=".35"') + box(x, y, w, h, fill, r, ` stroke="${EDGE}" stroke-width="2.5"`) + line(span(1, Math.floor(w / 90)).map((i) => `M${r1(x + i * 90 - 40 + ((i * 37) % 23))} ${y + 8}V${y + h - 8}`).join(''), '#D9B679', 1.6, ' opacity=".42"');
const tile = (c, P, x, y, w, h, label, fill) => art(c, plank(P, x, y, w, h, 12, fill)) + mid(c, x + w / 2, y + 50, label, w - 20, { size: 35, fill: INK2 });
const two = (c, P, x, y, w, h, label, fill) => { const [a, z] = halves(label); return art(c, plank(P, x, y, w, h, 12, fill)) + mid(c, x + w / 2, y + (z ? 42 : 58), a, w - 16, { size: 34, fill: INK2 }) + (z ? mid(c, x + w / 2, y + 80, z, w - 16, { size: 34, fill: INK2 }) : ''); };
// a label cut in two lines of similar length
const halves = (w) => { if (room(w) < 18) return [w, '']; const W = w.split(' '); let best = [w, '']; let d = 1e9; for (let i = 1; i < W.length; i += 1) { const a = W.slice(0, i).join(' '); const b = W.slice(i).join(' '); const k = Math.abs(room(a) - room(b)); if (k < d) { d = k; best = [a, b]; } } return best; };
// a tuning peg: the flat head and its shaft, lying to the right of the head
const peg = (P, x, y, k, a = 0, st = '') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k}) rotate(${r1(a)})"><g${st}><path d="M16-7L78-4V4L16 7Z" fill="${DARKW}"/><path d="M-34 0C-34-24-14-27-2-22C8-18 10-10 20-9V9C10 10 8 18-2 22C-14 27-34 24-34 0Z" fill="url(#${P}w)" stroke="#2E1B10" stroke-width="2"/>${dot(-14, 0, 6, BONE)}</g></g>`;
// a carved rosette: circles, an eight-pointed star, small cuts
const rosette = (x, y, r, wood = '#7A4E2C') => { const p = (k, R) => { const a = (k * Math.PI) / 8; return `${r1(R * Math.sin(a))} ${r1(-R * Math.cos(a))}`; }; return `<g transform="translate(${x} ${y}) scale(${r / 50})">${dot(0, 0, 50, '#2A1A10')}${dot(0, 0, 47, 'none', ` stroke="${wood}" stroke-width="5"`)}<path d="M${[0, 6, 12, 2, 8, 14, 4, 10].map((k) => p(k, 42)).join('L')}ZM${[1, 7, 13, 3, 9, 15, 5, 11].map((k) => p(k, 42)).join('L')}Z" fill="none" stroke="#D9A85E" stroke-width="3.4"/>${dot(0, 0, 10, '#D9A85E')}${dot(0, 0, 5, '#2A1A10')}</g>`; };
// a thin curl of wood
const curl = (x, y, k = 1, a = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${k})">${line('M-26 6C-20-16 8-18 12-2C15 12-4 14-5 3C-5-4 3-5 5 0', '#F3DCAC', 7)}${line('M-26 6C-20-16 8-18 12-2', '#CFA768', 1.6)}</g>`;
// a small clamp
const clamp = (x, y, k = 1, a = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k}) rotate(${a})">${line('M30-34H-24V34H30', '#8C94AE', 11)}${line('M30-34V-18M30 34V6', '#8C94AE', 11)}${line('M30 6V-6M20-6H40', '#C5CADB', 7)}${box(22, 34, 16, 26, LEMON, 6)}</g>`;
// chisel and small saw, hung on the wall
const chisel = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${dot(0, -8, 5, '#262D45')}<path d="M-9 0H9L11 56H-11Z" fill="url(#XXw)"/><path d="M-6 56H6V112L-6 124Z" fill="#AEB6CC"/></g>`;
const saw = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${dot(0, -8, 5, '#262D45')}<path d="M-14 0H14V34H-14Z" fill="url(#XXl)"/><path d="M-12 34H12L7 140H-7Z" fill="#AEB6CC"/></g>`;
const hung = (P, s) => s.replace(/url\(#XX/g, `url(#${P}`);

// ── the three signs of a request ──────────────────────────────────────────
const good = (x, y, k = 1, m = false) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><path d="M0-21L21 0 0 21-21 0Z" fill="${LEMON}" stroke="${BONE}" stroke-width="2.5"/>${line(m ? 'M8 0l-6 7-10-14' : 'M-8 0l6 7 10-14', INK, 4.5)}</g>`;
const pers = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})">${dot(0, 0, 16, 'none', ` stroke="${ONT2}" stroke-width="5"`)}</g>`;
const bad = (x, y, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})">${box(-18, -18, 36, 36, RED, 5, ` stroke="${WARM}" stroke-width="3"`)}${line('M-8-8L8 8M8-8L-8 8', BONE, 4.5)}</g>`;
const SIGN = { good, pers, bad };
const legend = (c, items, X, y, w) => items.map(([d, label], i) => art(c, d(X[i], y - 12, 1, c.rtl)) + say(c, X[i] + 34, y, label, w[i], { size: 36 })).join('');

// ── cover ─────────────────────────────────────────────────────────────────
const oud = (P, live) => {
  const S = span(0, 4).map((i) => [-34 + i * 17, -13 + i * 6.5]);
  return `<ellipse cx="14" cy="24" rx="162" ry="176" fill="#141A2B" opacity=".3"/>
<path d="M-24-196C-64-150-154-84-154 40C-154 134-82 186 0 186C82 186 154 134 154 40C154-84 64-150 24-196Z" fill="${WALNUT}"/><path d="M-20-196C-58-146-144-80-144 40C-144 128-76 176 0 176C76 176 144 128 144 40C144-80 58-146 20-196Z" fill="url(#${P}s)"/>${line('M-110-30V120M-78-84V150M-46-124V164M46-124V164M78-84V150M110-30V120M-14-170V-80M14-170V-80', '#D7B376', 1.6, ' opacity=".6"')}
<path d="M-18-196L-15-318H15L18-196L10-150H-10Z" fill="${DARKW}"/><path d="M-15-318H15L-62-372-82-352Z" fill="url(#${P}w)"/>${[[-22, -338], [-48, -356]].map(([x, y]) => line(`M${x} ${y}l16-24`, DARKW, 6) + `<ellipse cx="${x + 20}" cy="${y - 30}" rx="8" ry="11" fill="${LEMON}" transform="rotate(34 ${x + 20} ${y - 30})"/>`).join('')}${[[-34, -330], [-60, -348]].map(([x, y]) => line(`M${x} ${y}l-14 22`, DARKW, 6) + `<ellipse cx="${x - 18}" cy="${y + 28}" rx="8" ry="11" fill="${LEMON}" transform="rotate(34 ${x - 18} ${y + 28})"/>`).join('')}
${rosette(0, -26, 46)}${rosette(-66, 56, 19)}${rosette(66, 56, 19)}${box(-17, -324, 34, 9, BONE, 2)}
${line(S.map(([b, n]) => `M${b} 122L${n}-318`).filter((_, i) => i !== 3).join(''), STR, 2.6)}<g${live}>${line(`M${S[3][0]} 122L${S[3][1]}-318`, GOLD, 4)}</g>${box(-62, 114, 124, 18, DARKW, 7)}`;
};
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'lu0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}</defs>` + wall(P, H);
  const a = hung(P, chisel(1150, 62, 0.95) + saw(1098, 60, 0.9) + chisel(872, 62, 0.8)) + `<g transform="translate(1008 420) rotate(7)">${oud(P, mv(P, 'hum', 5))}</g>` + curl(850, 634, 1.1, -10) + curl(1166, 636, 0.9, 24) + [[822, 330, 0, 0.9], [1164, 190, 2.6, 0.8]].map(([x, y, d, k]) => `<g transform="translate(${x} ${y})"><g${mv(P, 'fall', 6, d)}>${curl(0, 0, k, 10)}</g></g>`).join('');
  s += art(c, a) + say(c, 56, 100, t.eyebrow, 740, { size: 34, fill: GOLD });
  t.title.forEach((l, i) => { s += say(c, 52, 244 + i * 116, l, 790, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 474, t.subtitle[0], 740, { size: 42 }) + say(c, 56, 532, t.subtitle[1], 740, { size: 42, fill: GOLD }) + say(c, 56, 606, 'symloop.com', 300, { size: 31, fill: ONT2 });
  return s + `<style>${KEYS(P, 'vib')}${calm(P)}</style></svg>`;
}

// ── 1. six strings: three rules, three exceptions ─────────────────────────
export function regles(t, rtl, s0 = RU_DEF) {
  const c = ctx(rtl); const P = 'lu1'; const css = [base(P)]; const Q = states(RU).map((q) => ({ q, r: reglesOf(q) })); const on = toggler(P, css, s0, RU); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const Y0 = 200; const RH = 104; const yP = Y0 + 6 * RH + 92; const yK = yP + 178; const y1 = yK + 42; const H = y1 + 156 + 100;
  let s = head(c, t, H, P) + title(c, t) + art(c, plank(P, 150, Y0 - 8, 1002, 6 * RH + 22, 18) + box(178, Y0 + 4, 14, 6 * RH - 4, BONE, 4, ` stroke="${EDGE}" stroke-width="1.5"`) + box(1112, Y0 + 4, 18, 6 * RH - 4, DARKW, 5));
  RU.forEach((k, i) => { const y = Y0 + i * RH; const ys = y + 82; const ex = EXC.includes(k); const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]);
    s += art(c, ex ? line(`M218 ${y + 14}V${y + 40}H242`, INK2, 4) : '') + say(c, ex ? 256 : 212, y + 52, RUN[l][k], ex ? 740 : 780, { size: 37, fill: INK });
    s += on(yes, art(c, peg(P, 92, ys, 0.95, 0) + `<g class="${P}-st">${line(`M168 ${ys}H1120`, '#8C6A3A', 5) + line(`M168 ${ys - 1}H1120`, STR, 2.4)}</g>`) + say(c, 1096, y + 52, t.on, 200, { size: 34, anchor: 'end', fill: PINE }), ` data-on="${k}"`);
    s += on(no, art(c, peg(P, 92, ys, 0.95, 62) + line(`M168 ${ys}Q640 ${ys + 34} 1120 ${ys}`, '#A98757', 2.6)) + say(c, 1096, y + 52, t.off, 200, { size: 34, anchor: 'end', fill: RED }), ` data-off="${k}"`); });
  s += mid(c, 600, yP - 22, t.people, 1100, { size: 36 });
  const G = {}; REQ.forEach((q, i) => { const x = 78 + (i % 20) * 55; const y = yP + 26 + Math.floor(i / 20) * 58; ['good', 'pers', 'bad'].forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = k + L.map((z) => RU.map((v) => +z.q[v]).join('')).join(); (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, k }).inner += SIGN[k](x, y, 1, c.rtl); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += on(g.list, art(c, g.inner), ` data-${g.k}="${g.n}"`); });
  s += legend(c, [[good, t.key[0]], [pers, t.key[1]], [bad, t.key[2]]], c.rtl ? [170, 530, 850] : l === 'fr' ? [110, 440, 850] : [90, 490, 840], yK, [320, 300, 300]);
  t.box.forEach((b, i) => { s += tile(c, P, 48 + i * 374, y1, 356, 156, b, i === 2 ? '#F0C9A8' : `url(#${P}s)`); });
  ['good', 'pers', 'bad'].forEach((k, i) => { [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, 226 + i * 374, y1 + 134, n, { size: 76, anchor: 'middle', fill: [PINE, INK, RED][i] }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'vib');
}

// ── 2. the peg that sets a limit ──────────────────────────────────────────
export function limite(t, rtl, v0 = LI.def) {
  const c = ctx(rtl); const P = 'lu2'; const css = [base(P)]; const KS = span(LI.min, LI.max, LI.step); const on = maker(P, css, 'data-v', v0);
  const yB = 430; const BH = 214; const X = (h) => 76 + h * 37; const yF = yB + 178; const yA = yB + BH + 54; const yK = yA + 108; const y1 = yK + 44; const H = y1 + 2 * 172 + 92;
  let s = head(c, t, H, P) + title(c, t);
  // the graduated arc around the peg: ten small pencil marks
  const A = (h) => -120 + ((h - 2) / 18) * 240;
  s += art(c, dot(180, 292, 104, '#2B3249') + KS.map((h) => { const a = ((A(h) - 90) * Math.PI) / 180; return line(`M${r1(180 + 84 * Math.cos(a))} ${r1(292 + 84 * Math.sin(a))}L${r1(180 + 98 * Math.cos(a))} ${r1(292 + 98 * Math.sin(a))}`, GOLD, 5); }).join('') + box(48, yB, 1104, BH, DARKW, 16, ' stroke="#A5703F" stroke-width="3"'));
  s += [2, 6, 10, 14, 20, 28].map((h) => num(c, X(h), yB + BH + 42, h, { size: 34, anchor: 'middle', fill: ONT2 })).join('') + mid(c, 600, yA + 38, t.axis, 1000, { size: 36 });
  const seat = {}; const at = REQ.map((q) => { seat[q.hours] = (seat[q.hours] || 0) + 1; return [X(q.hours), yF - (seat[q.hours] - 1) * 48]; });
  // each request switches from "a person" to "alone" at one precise limit: the groups are shared by step
  const solo = (q, [x, y]) => (changes(q) ? `<g transform="translate(${r1(x)} ${r1(y)}) scale(.86)">${box(-18, -18, 36, 36, RED, 5, ` stroke="${WARM}" stroke-width="3"`)}${line('M0-10V3M0 10V10.5', BONE, 5.5)}</g>` : dot(x, y, 16, LEMON, ` stroke="${BONE}" stroke-width="2.5"`));
  const ring = ([x, y]) => dot(x, y, 14, 'none', ` stroke="${ONT2}" stroke-width="4.5"`);
  [...KS, 99].forEach((h, i) => { const L = REQ.map((q, j) => [q, at[j]]).filter(([q]) => q.hours <= h && q.hours > (i ? KS[i - 1] : 0)); if (!L.length) return; const B = L.filter(([q]) => changes(q)).length; s += on(KS.filter((v) => v >= h), art(c, L.map(([q, p]) => solo(q, p)).join('')), ` data-solo="${L.length}:${B}"`) + on(KS.filter((v) => v < h), art(c, L.map(([, p]) => ring(p)).join('')), ` data-pers="${L.length}"`); });
  s += legend(c, [[(x, y) => dot(x, y, 16, LEMON, ` stroke="${BONE}" stroke-width="2.5"`), t.key[0]], [(x, y) => ring([x, y]), t.key[1]], [(x, y) => solo({ part: false }, [x, y]), t.key[2]]], c.rtl ? [120, 500, 790] : [90, 452, 770], yK, [330, 270, 370]);
  t.box.forEach((b, i) => { s += tile(c, P, 48 + (i % 2) * 561, y1 + Math.floor(i / 2) * 172, 543, 152, b, i === 3 ? '#F0C9A8' : `url(#${P}s)`); });
  s += say(c, 566, 268, t.unit[0], 570, { size: 42 }) + say(c, 566, 322, t.unit[1], 580, { size: 42 });
  KS.forEach((h) => { const q = limiteOf(h); s += on(h, art(c, peg(P, 180, 292, 1.05, A(h) - 90, ` class="${P}-st"`) + line(`M${X(h) + 18.5} ${yB + 10}V${yB + BH - 10}`, STR, 5)) + num(c, 532, 326, h, { size: 116, anchor: 'end', fill: GOLD }) + [q.alone, q.pers, q.min, q.bad].map((v, i) => num(c, 48 + (i % 2) * 561 + 271, y1 + Math.floor(i / 2) * 172 + 130, v, { size: 74, anchor: 'middle', fill: [PINE, INK, INK, RED][i] })).join(''), ` data-c="${q.alone}:${q.pers}:${q.min}:${q.bad}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'peg');
}

// ── 3. a sentence, two questions, a rule, a verdict ───────────────────────
export function phrases(t, rtl, k0 = PH_DEF) {
  const c = ctx(rtl); const P = 'lu3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const LH = 52;
  const HB = [[4, 306], [3, 252], [3, 252]]; const y0 = 300; const Y = HB.map((_, i) => y0 + HB.slice(0, i).reduce((a, b) => a + b[1] + 22, 0)); const yV = Y[2] + HB[2][1] + 66; const H = yV + 236 + 100;
  let s = head(c, t, H, P) + title(c, t) + art(c, plank(P, 48, 186, 1104, 92, 14, '#F2CB80'));
  t.heads.forEach((h, i) => { s += art(c, plank(P, 48, Y[i], 1104, HB[i][1])) + mid(c, 600, Y[i] + 50, h, 1040, { size: 36, fill: RED }); });
  s += mid(c, 600, yV - 20, t.verdict, 600, { size: 38, fill: GOLD });
  const V = ['prog', 'pers', 'out']; const vx = (i) => 48 + i * 374;
  const icon = (k, x, y) => (k === 'prog' ? peg(P, x - 90, y, 0.8, 0) + line(`M${x - 34} ${y}H${x + 116}`, STR, 5) + box(x + 112, y - 24, 12, 48, BONE, 3) : k === 'pers' ? clamp(x - 6, y - 10, 0.9, 0) + box(x - 60, y + 2, 72, 12, LEMON, 3) : curl(x - 50, y + 6, 1.2, -8) + curl(x + 10, y - 6, 1.1, 40) + curl(x + 60, y + 12, 1.2, 12));
  const words = (k, i, fill) => { const [a, b] = t.v[k]; return mid(c, vx(i) + 178, yV + (b ? 172 : 190), a, 340, { size: 35, fill }) + (b ? mid(c, vx(i) + 178, yV + 212, b, 340, { size: 35, fill }) : ''); };
  V.forEach((k, i) => { const yes = PH.filter((p) => VERDICT[p] === k); const no = PH.filter((p) => VERDICT[p] !== k);
    s += on(yes, art(c, plank(P, vx(i), yV, 356, 232, 14, '#5F6A91') + box(vx(i), yV, 356, 232, 'none', 14, ` stroke="${GOLD}" stroke-width="7"`) + `<g class="${P}-st">${icon(k, vx(i) + 178, yV + 70)}</g>`) + words(k, i, BONE), ` data-v="${k}"`) + on(no, art(c, box(vx(i), yV, 356, 232, DEEP, 14, ' stroke="#6C769B" stroke-width="2.5"') + `<g opacity=".4">${icon(k, vx(i) + 178, yV + 70)}</g>`) + words(k, i, '#AEB6D0')); });
  const mark = { fr: (w) => `«\u00a0${w}\u00a0»`, en: (w) => `“${w}”`, ar: (w) => `«${w}»` }[l];
  PH.forEach((k) => { const w = PW[l][k]; const q = w.q; const L = q.flat(); const top = (n, i) => Y[i] + 50 + (HB[i][1] - 50) / 2 - ((n - 1) * LH) / 2 + 8;
    let g = mid(c, 600, 247, mark(PHN[l][k]), 1040, { size: 46, weight: 800, fill: INK }); let j = 0;
    q.forEach((part, qi) => { part.forEach((x) => { g += mid(c, 600, top(L.length, 0) + j * LH + (qi ? 9 : -9), x, 1050, { size: 40, weight: 600, fill: INK }); j += 1; }); });
    w.r.forEach((x, i) => { g += mid(c, 600, top(3, 1) + i * LH, x, 1050, { size: 40, weight: 700, fill: INK }); });
    w.c.forEach((x, i) => { g += mid(c, 600, top(3, 2) + i * LH, x, 1050, { size: 40, weight: 600, fill: INK }); });
    s += on(k, g, ` data-ph="${k}:${VERDICT[k]}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'lay');
}

// ── 4. twelve strips and the day of the new rule ──────────────────────────
export function bascule(t, rtl, v0 = DA.def) {
  const c = ctx(rtl); const P = 'lu4'; const css = [base(P)]; const KS = span(DA.min, DA.max, DA.step); const on = maker(P, css, 'data-v', v0);
  const Y0 = 480; const RH = 60; const X = (d) => 164 + (d - 1) * 36; const y2 = Y0 + 12 * RH; const yK = y2 + 58; const y1 = yK + 40; const H = y1 + 156 + 100;
  const pin = (x, y) => dot(x, y, 14, DARKW, ` stroke="${BONE}" stroke-width="3"`); const tri = (x, y) => `<path d="M${r1(x)} ${y + 14}L${r1(x) - 15} ${y - 13}H${r1(x) + 15}Z" fill="${INK}" stroke="${BONE}" stroke-width="3"/>`;
  let s = head(c, t, H, P) + title(c, t) + art(c, `<g transform="translate(1010 300) rotate(-24)">${box(-118, -13, 190, 26, LEMON, 4)}<path d="M72-13L112 0 72 13Z" fill="${SPRUCE}"/><path d="M98-5L112 0 98 5Z" fill="${INK}"/>${box(-130, -13, 18, 26, RED, 4)}</g>` + curl(1086, 384, 0.9, 18));
  s += say(c, 330, 268, t.day[0], 600, { size: 44 }) + say(c, 330, 322, t.day[1], 600, { size: 44 });
  s += art(c, box(136, Y0 - 84, 740, 52, SPRUCE, 6, ` stroke="${EDGE}" stroke-width="2"`)) + [1, 5, 10, 15, 20].map((d) => num(c, X(d), Y0 - 46, d, { size: 34, anchor: 'middle', fill: INK })).join('') + art(c, line(KS.map((d) => `M${X(d)} ${Y0 - 32}v10`).join(''), GOLD, 3));
  OPEN.forEach(([came, said], i) => { const y = Y0 + i * RH + 22; s += num(c, 88, y + 13, i + 1, { size: 36, anchor: 'middle', fill: ONT2 }) + art(c, box(136, y - 20, 740, 40, i % 2 ? `url(#${P}l)` : `url(#${P}s)`, 18, ` stroke="${EDGE}" stroke-width="1.5"`) + (said ? line(`M${X(said)} ${y}H${X(came)}`, INK2, 3, ' stroke-dasharray="4 8"') + tri(X(said), y) : '') + pin(X(came), y));
    ['old', 'new', 'kept'].forEach((k) => { const L = KS.filter((d) => basculeOf(d).rows[i] === k); s += on(L, say(c, 918, y + 13, t.s[k], 230, { size: 37, fill: { old: ONT2, new: MINT, kept: GOLD }[k] }), ` data-${k}="${i + 1}"`); }); });
  s += legend(c, [[(x, y) => pin(x, y), t.key[0]], [(x, y) => tri(x, y), t.key[1]]], [250, 680], yK, [380, 380]);
  t.box.forEach((b, i) => { s += tile(c, P, 48 + i * 374, y1, 356, 156, b, i === 2 ? '#F2CB80' : `url(#${P}s)`); });
  KS.forEach((d) => { const q = basculeOf(d); const x = X(d) - 18; s += on(d, art(c, line(`M${x} ${Y0 - 18}V${y2 - 8}`, INK, 9) + line(`M${x} ${Y0 - 18}V${y2 - 8}`, WARM, 5) + `<path d="M${x - 14} ${Y0 - 116}h28l-14 22z" fill="${WARM}"/>`) + num(c, 296, 326, d, { size: 116, anchor: 'end', fill: GOLD }) + [q.old, q.fresh, q.kept].map((v, i) => num(c, 226 + i * 374, y1 + 134, v, { size: 76, anchor: 'middle', fill: [INK, PINE, RED][i] })).join(''), ` data-c="${q.old}:${q.fresh}:${q.kept}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'lay');
}

// ── 5. the eight ribs of the back ─────────────────────────────────────────
export function porte(t, rtl, s0 = IN_DEF) {
  const c = ctx(rtl); const P = 'lu5'; const css = [base(P)]; const Q = states(IN).map((q) => ({ q, r: porteOf(q) })); const on = toggler(P, css, s0, IN); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yc = 402; const yR = 688; const RH = 76; const yP = yR + 8 * RH + 62; const y1 = yP + 178; const H = y1 + 156 + 100;
  let s = head(c, t, H, P) + title(c, t);
  // the back of the oud lies on the bench: the tail on the left, the neck on the right
  const edge = (b) => `C${r1(110)} ${r1(yc + b * 1.35)} ${r1(470)} ${r1(yc + b * 1.45)} 880 ${r1(yc + b * 0.09)}`;
  const back = (b) => `C${r1(470)} ${r1(yc + b * 1.45)} ${r1(110)} ${r1(yc + b * 1.35)} 128 ${r1(yc + b * 0.1)}`;
  const B = (i) => -196 + i * 49; const rib = (i) => `M128 ${r1(yc + B(i) * 0.1)}${edge(B(i))}L880 ${r1(yc + B(i + 1) * 0.09)}${back(B(i + 1))}Z`;
  const ny = (i) => { const b = (B(i) + B(i + 1)) / 2; const u = 0.42; return yc + b * (3 * u * (1 - u) ** 2 * 1.35 + 3 * u * u * (1 - u) * 1.45 + u ** 3 * 0.09 + (1 - u) ** 3 * 0.1); }; const nx = 0.58 ** 3 * 128 + 3 * 0.42 * 0.58 ** 2 * 110 + 3 * 0.42 ** 2 * 0.58 * 470 + 0.42 ** 3 * 880;
  s += art(c, `<ellipse cx="450" cy="${yc + 190}" rx="370" ry="26" fill="#161B2B" opacity=".35"/><path d="M876 ${yc - 22}H1060V${yc + 22}H876Z" fill="url(#${P}w)"/><path d="M1056 ${yc - 22}L1096 ${yc - 22} 1122 ${yc + 96} 1088 ${yc + 104} 1056 ${yc + 22}Z" fill="${DARKW}"/>${[0, 1, 2].map((i) => line(`M${1090 + i * 9} ${yc + 8 + i * 30}l34-8`, LEMON, 9)).join('')}<path d="M128 ${yc - 20}${edge(-196)}L880 ${yc + 18}${back(196)}Z" fill="#1E2438" stroke="#7D87AB" stroke-width="3"/>` + clamp(1010, 268, 0.8, 0));
  IN.forEach((k, i) => { const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const walnut = i % 2; const y = yR + i * RH;
    s += on(yes, art(c, `<g class="${P}-st"><path d="${rib(i)}" fill="url(#${P}${walnut ? 'w' : 'l'})" stroke="${DARKW}" stroke-width="2"/></g>`) + num(c, nx, ny(i) + 12, i + 1, { size: 34, anchor: 'middle', fill: walnut ? BONE : INK }), ` data-on="${k}"`);
    s += on(no, art(c, `<path d="${rib(i)}" fill="none" stroke="#9AA3C2" stroke-width="2.5" stroke-dasharray="9 8"/>`) + num(c, nx, ny(i) + 12, i + 1, { size: 34, anchor: 'middle', fill: WARM }), ` data-off="${k}"`);
    s += art(c, box(48, y, 1104, RH - 10, i % 2 ? '#3A4362' : '#2D3550', 10)) + num(c, 84, y + 46, i + 1, { size: 36, anchor: 'middle', fill: GOLD }) + say(c, 120, y + 46, INN[l][k], 520, { size: 37 }) + num(c, 730, y + 46, SEC[k], { size: 38, anchor: 'middle' }) + num(c, 890, y + 46, NEED[k].length, { size: 38, anchor: 'middle' });
    s += on(yes, say(c, 1134, y + 46, t.on, 180, { size: 35, anchor: 'end', fill: MINT })) + on(no, say(c, 1134, y + 46, t.off, 180, { size: 35, anchor: 'end', fill: WARM })); });
  s += mid(c, 712, yR - 22, t.cols[0], 180, { size: 34, fill: ONT2 }) + mid(c, 920, yR - 22, t.cols[1], 240, { size: 34, fill: ONT2 });
  s += mid(c, 600, yP - 6, t.people, 1100, { size: 36 });
  const G = {}; REQ.forEach((q, i) => { const x = 78 + (i % 20) * 55; const y = yP + 44 + Math.floor(i / 20) * 58; [true, false].forEach((st) => { const L = Q.filter((z) => z.r.stop[i] === st); if (!L.length) return; const key = st + IN.filter((k) => NEED[k].includes(q.id)).join(); (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, st }).inner += st ? bad(x, y) : good(x, y, 1, c.rtl); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += g.list.length === Q.length ? art(c, g.inner) : on(g.list, art(c, g.inner), ` data-${g.st ? 'stop' : 'go'}="${g.n}"`); });
  t.box.forEach((b, i) => { s += tile(c, P, 48 + i * 561, y1, 543, 156, b, i ? '#F0C9A8' : `url(#${P}s)`); });
  [[(r) => r.sec, INK], [(r) => r.n, RED]].forEach(([f, col], i) => { [...new Set(Q.map((z) => f(z.r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, 319 + i * 561, y1 + 134, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'rib');
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const reglesControls = toggles('regles', RU, RU_DEF);
export const limiteControls = range('limite', LI);
export const phrasesControls = choice('phrases', PH, PH_DEF);
export const basculeControls = range('bascule', DA);
export const porteControls = toggles('porte', IN, IN_DEF);
