// Bespoke animated figures for the 2027 post "Application de vote en ligne" (online voting and survey software for an organisation).
// One world: glass marbles and clear jars in morning light. White linen, pale lime plaster, thin brass rails, coloured light on the cloth.
// The idea that carries the subject: everybody can count marbles, nobody can say who dropped which one.
//  coverArt():  the cover; a tall jar under a brass spout, one marble on its way, on the far side of the title.
//  balance():   reader-driven range (data-v, contested ballots): a brass beam scale above two tall jars, 71 against 67.
//  tamis():     reader-driven toggles (data-t-...: groups left in the list): a brass sieve above a tray with five compartments.
//  parcours():  reader-driven choice (data-choice: the counting rule): a marble run with four gates, three jars at the bottom.
//  vitrine():   reader-driven choice (data-choice: who is looking): a cabinet with two separate boxes, panes clear or frosted.
//  etagere():   reader-driven range (data-v, smallest group shown): eight jars on two shelves, linen over the small ones.
// A state never relies on colour alone: each one has a sign, a shape or a word, and marbles of two sides differ by their swirl.
// Coordinates are logical and mirrored for Arabic; numbers are drawn left to right. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, VA, VB, BEAR, BA, worst, UP, GROUP, TA_OPT, TA_DEF, BALLOTS, roll, PJ, PA_OPT, PA_DEF, VOTERS, MAJ, count, VI_OPT, VI_DEF, PANES, view, TEAMS, STAFF, ET, cover,
} from './billes-verre-strings.mjs';

export const STRINGS = DRAWN;

const MINT = '#E9F5EF'; const LINEN = '#FDFAF3'; const FOLD = '#E6DFCF'; const LIME = '#DDE5CF'; const BRASS = '#C89B3C'; const BRASSD = '#8A6520'; const BRASSL = '#F3DC9B'; const INK = '#3A1D40'; const SOFT = '#6B4D70'; const GLASS = '#8FBDB3'; const WHITE = '#FFFFFF'; const TEAL = '#0B6E70'; const TANG = '#C9530C'; const VIO = '#6B3FA8';
const HUE = { a: ['#7FD6D0', '#118284', '#07484B'], b: ['#FFD0A0', '#F0802B', '#A84408'], c: ['#D9C2F7', '#7F55C2', '#43217A'], d: ['#FFF6B8', '#EBC72F', '#A07C0B'] };

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
// toggles: one rule per state, naming only the toggles that matter
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => {
  if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; const all = 2 ** opts.length; const free = opts.filter((o) => { const has = (q, on) => list.some((z) => opts.every((p) => (p === o ? !!z[p] === on : !!z[p] === !!q[p]))); return list.every((q) => has(q, true) && has(q, false)); }); const use = opts.filter((o) => !free.includes(o));
  const rules = list.length === all ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))];
  css.push(`${rules.map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o])));
}; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const rim = (c, x, y, w, h, col, sw = 3, r = 0, extra = '') => box(c, x, y, w, h, 'none', r, ` stroke="${col}" stroke-width="${sw}"${extra}`);
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const ring = (c, x, y, r, col, sw = 3, extra = '') => disc(c, x, y, r, 'none', ` stroke="${col}" stroke-width="${r1(sw)}"${extra}`);
const oval = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const line = (c, pts, col, w = 4, extra = '') => many(c, [pts], col, w, extra);
// a path written with logical points: [letter, ...points]
const path = (c, segs, fill, extra = '') => `<path d="${segs.map(([k, ...p]) => k + p.map((a) => pt(c, a)).join(' ')).join('')}" fill="${fill}"${extra}/>`;
const poly = (c, p, fill, extra = '') => path(c, [['M', p[0]], ['L', ...p.slice(1)], ['Z']], fill, extra);
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const equal = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s * 0.45], [x + s, y - s * 0.45]], [[x - s, y + s * 0.45], [x + s, y + s * 0.45]]], col, w);
const bang = (c, x, y, s, col, w = 9) => line(c, [[x, y - s], [x, y + s * 0.25]], col, w) + disc(c, x, y + s * 0.95, w * 0.62, col);
const lock = (c, x, y, s, col) => path(c, [['M', [x - 11 * s, y]], ['L', [x - 11 * s, y - 10 * s]], ['C', [x - 11 * s, y - 26 * s], [x + 11 * s, y - 26 * s], [x + 11 * s, y - 10 * s]], ['L', [x + 11 * s, y]]], 'none', ` stroke="${col}" stroke-width="${r1(6 * s)}"`) + box(c, x - 18 * s, y - 2 * s, 36 * s, 26 * s, col, 5 * s);
const eye = (c, x, y, s, col) => path(c, [['M', [x - 24 * s, y]], ['Q', [x, y - 26 * s], [x + 24 * s, y]], ['Q', [x, y + 26 * s], [x - 24 * s, y]], ['Z']], WHITE, ` stroke="${col}" stroke-width="${r1(5 * s)}"`) + disc(c, x, y, 8 * s, col);

// ── glass, brass, linen ───────────────────────────────────────────────────
// the four marbles, each with its own swirl: a an S, b two arcs, c a crossed petal, d a small spiral
const SWIRL = {
  a: '<path d="M-13 7C-8 -13 7 13 13 -7" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4.6" stroke-linecap="round"/>',
  b: '<path d="M-14 -3Q0 -13 14 -3M-13 6Q0 -4 13 6" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>',
  c: '<path d="M0 -14Q5 0 0 14Q-5 0 0 -14ZM-14 0Q0 -5 14 0Q0 5 -14 0Z" fill="#fff" fill-opacity=".7"/>',
  d: '<path d="M1 0A4 4 0 1 1 -5 -4A10 10 0 1 1 7 9" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3.6" stroke-linecap="round"/>',
};
const glassDefs = (P, sizes) => `<defs>${Object.entries(HUE).map(([k, [l, m, d]]) => `<radialGradient id="${P}-g${k}" cx=".42" cy=".36" r=".68"><stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></radialGradient><radialGradient id="${P}-l${k}"><stop offset="0" stop-color="${m}" stop-opacity=".55"/><stop offset=".6" stop-color="${l}" stop-opacity=".3"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>`).join('')}<linearGradient id="${P}-br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BRASSL}"/><stop offset=".45" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASSD}"/></linearGradient><linearGradient id="${P}-jr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BFE3DA" stop-opacity=".75"/><stop offset=".14" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/><stop offset=".88" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#A9D3C9" stop-opacity=".8"/></linearGradient><linearGradient id="${P}-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8FCF6"/><stop offset=".55" stop-color="${MINT}"/><stop offset="1" stop-color="#D5E9E0"/></linearGradient><pattern id="${P}-li" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M2 0V8" stroke="#B9AD94" stroke-opacity=".17" stroke-width="1.6"/></pattern><pattern id="${P}-fr" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 4H14" stroke="#7FA79D" stroke-opacity=".38" stroke-width="3"/></pattern>${sizes.map((r) => Object.keys(HUE).map((k) => `<g id="${P}-${k}${r}"><g transform="scale(${r1((r / 20) * 100) / 100})"><circle r="20" fill="url(#${P}-g${k})"/>${SWIRL[k]}<ellipse cx="-7" cy="-9" rx="5" ry="3.4" fill="#fff" fill-opacity=".92" transform="rotate(-35 -7 -9)"/></g></g>`).join('')).join('')}</defs>`;
const bead = (c, P, k, r, x, y) => `<use href="#${P}-${k}${r}" x="${r1(c.X(x))}" y="${r1(y)}"/>`;
// marbles packed in a jar from the bottom, one row shifted out of two. The i-th centre:
const pack = (x, y, r, cols, i) => { const row = Math.floor(i / cols); return [x + r + (i % cols) * r * 2.02 + (row % 2 ? r : 0), y - r - row * r * 1.76]; };
const glow = (c, P, k, x, y, rx, ry) => oval(c, x, y, rx, ry, `url(#${P}-l${k})`);
const jar = (c, P, x, y, w, h, r = 34) => box(c, x, y, w, h, `url(#${P}-jr)`, r) + rim(c, x, y, w, h, GLASS, 4, r) + box(c, x + 14, y + 26, 13, h * 0.62, 'rgba(255,255,255,.75)', 7) + box(c, x + w - 24, y + 34, 7, h * 0.36, 'rgba(255,255,255,.7)', 4) + box(c, x - 8, y - 12, w + 16, 24, '#D6ECE5', 12, ` stroke="${GLASS}" stroke-width="4"`);
const linen = (c, P, x, y, w, h, r = 14) => box(c, x + 3, y + 8, w, h, 'rgba(58,29,64,.13)', r) + box(c, x, y, w, h, LINEN, r) + box(c, x, y, w, h, `url(#${P}-li)`, r);
const card = (c, P, x, y, w, h, r = 14) => linen(c, P, x, y, w, h, r) + rim(c, x + 9, y + 9, w - 18, h - 18, BRASS, 2.5, Math.max(3, r - 7));
const bar = (c, P, x, y, w, h, r = 6) => box(c, x, y, w, h, `url(#${P}-br)`, r);
const shelf = (c, P, y) => box(c, 40, y, 1120, 30, LINEN, 6) + box(c, 40, y, 1120, 30, `url(#${P}-li)`, 6) + bar(c, P, 40, y + 28, 1120, 10, 4) + box(c, 60, y + 38, 1080, 14, 'rgba(58,29,64,.08)', 7);
const badge = (c, kind, x, y, r) => (kind === 'ok' ? disc(c, x, y, r, TEAL) + tick(c, x, y, r * 0.42, WHITE, r * 0.2) : kind === 'eq' ? disc(c, x, y, r, '#F2D45A', ` stroke="${INK}" stroke-width="4"`) + equal(c, x, y, r * 0.42, INK, r * 0.19) : kind === 'no' ? disc(c, x, y, r, TANG) + cross(c, x, y, r * 0.34, WHITE, r * 0.2) : disc(c, x, y, r, TANG) + bang(c, x, y, r * 0.5, WHITE, r * 0.2));

const KEYS = (P) => `@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes ${P}-pl{0%,100%{opacity:.78}50%{opacity:1}}@keyframes ${P}-go{0%{transform:translate(0,0)}100%{transform:translate(var(--dx),var(--dy))}}@keyframes ${P}-dr{0%{transform:translateY(0)}70%{transform:translateY(var(--dy))}80%{transform:translateY(calc(var(--dy) - 9px))}90%,100%{transform:translateY(var(--dy))}}@keyframes ${P}-li{0%,100%{transform:translateX(-9px)}50%{transform:translateX(9px)}}`;
const mv = (P, anim, inner, style = '', extra = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}"${extra}>${inner}</g>`;
// the room: pale light through a window, a linen label for the title, a linen hem for the note
const sheet = (c, t, H, P, sizes) => open(H, t.title, t.alt) + glassDefs(P, sizes) + box(c, 0, 0, 1200, H, `url(#${P}-sk)`) + mv(P, 'li 9s ease-in-out infinite', [0, 260, 620].map((d) => poly(c, [[620 + d, 0], [760 + d, 0], [260 + d, H], [60 + d, H]], 'rgba(255,255,255,.34)')).join('')) + card(c, P, 50, 34, 1100, 150) + one(c, 92, 104, t.title, 1020, { size: 54, weight: 800 }) + one(c, 92, 153, t.header, 1020, { size: 35, fill: SOFT, weight: 600 });
const foot = (c, P, H, note) => box(c, 0, H - 100, 1200, 100, LINEN) + box(c, 0, H - 100, 1200, 100, `url(#${P}-li)`) + bar(c, P, 0, H - 104, 1200, 8, 0) + one(c, 72, H - 38, note, 1060, { size: 34, weight: 600, fill: SOFT });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'bv0'; const H = 670; const x0 = 742; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + glassDefs(P, [33]) + box(c, 0, 0, 1200, H, `url(#${P}-sk)`);
  // the bright side: plaster wall, linen table, light through the jar
  let art = box(c, x0, 0, 458, H, LIME) + [0, 210].map((d) => poly(c, [[1000 + d, 0], [1110 + d, 0], [800 + d, H], [640 + d, H]], 'rgba(255,255,255,.45)')).join('') + box(c, x0, 548, 458, 122, LINEN) + box(c, x0, 548, 458, 122, `url(#${P}-li)`) + bar(c, P, x0, 544, 458, 7, 0);
  art += glow(c, P, 'a', 850, 612, 120, 40) + glow(c, P, 'b', 1010, 626, 130, 38) + glow(c, P, 'c', 1130, 604, 90, 32);
  const jx = 806; const jw = 326; const jy = 210; const jh = 362; const kinds = 'abacbadbacabbdacabcba'.split('');
  art += span(0, 14).map((i) => bead(c, P, kinds[i], 33, ...pack(jx + 11, jy + jh - 8, 33, 4, i))).join('') + mv(P, 'dr 3.2s cubic-bezier(.5,0,.8,.6) infinite', bead(c, P, 'b', 33, 972, 176), '--dy:126px;') + jar(c, P, jx, jy, jw, jh, 44);
  // the brass spout and the marble on its way
  art += path(c, [['M', [1200, 22]], ['L', [1040, 62]], ['Q', [972, 78], [972, 128]]], 'none', ` stroke="${BRASSD}" stroke-width="22" stroke-linecap="round"`) + path(c, [['M', [1200, 19]], ['L', [1040, 58]], ['Q', [972, 74], [972, 124]]], 'none', ` stroke="${BRASSL}" stroke-width="8" stroke-linecap="round"`) + path(c, [['M', [936, 122]], ['L', [1008, 122]], ['L', [996, 146]], ['L', [948, 146]], ['Z']], `url(#${P}-br)`);
  s += `<clipPath id="${P}-k"><rect x="${c.RX(x0, 458)}" y="0" width="458" height="${H}"/></clipPath><g clip-path="url(#${P}-k)">${art}</g>` + bar(c, P, x0 - 4, 0, 8, H, 0);
  s += one(c, 60, 84, t.eyebrow, 670, { size: 32, weight: 600, fill: BRASSD });
  t.title.forEach((l, k) => { s += one(c, 56, 206 + k * 112, l, 680, { size: t.titleSize, weight: 800 }); });
  s += bar(c, P, 60, 466, 210, 8, 4) + one(c, 60, 530, t.subtitle[0], 670, { size: 38, weight: 700 }) + one(c, 60, 578, t.subtitle[1], 670, { size: 34 }) + one(c, 60, 636, 'symloop.com', 300, { size: 32, weight: 700, fill: TEAL });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the scale and the two jars ─────────────────────────────────────────
export function balance(t, rtl, v0 = BA.def) {
  const c = ctx(rtl); const P = 'bv1'; const H = 1716; const css = [base(P)]; const VS = span(BA.min, BA.max, BA.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, [21]); const A = c.rtl ? 'أ' : 'A'; const B = c.rtl ? 'ب' : 'B';
  // the scale: a fixed pillar, one beam per state
  const by = 306; const px = [250, 950]; s += oval(c, 600, 636, 150, 20, 'rgba(58,29,64,.12)') + bar(c, P, 588, by, 24, 316, 6) + bar(c, P, 500, 612, 200, 22, 11) + bar(c, P, 540, 592, 120, 22, 8);
  VS.forEach((v) => {
    const q = worst(v); const d = Math.max(-46, Math.min(46, (q.left - VB) * 9)); const ys = [by + d, by - d];
    const pan = (i, n) => { const x = px[i]; const y = ys[i]; const f = y + 176; return many(c, [[[x, y], [x - 132, f]], [[x, y], [x + 132, f]]], BRASSD, 4) + path(c, [['M', [x - 138, f]], ['L', [x + 138, f]], ['Q', [x + 110, f + 46], [x, f + 46]], ['Q', [x - 110, f + 46], [x - 138, f]], ['Z']], `url(#${P}-br)`) + bead(c, P, i ? 'b' : 'a', 21, x - 66, f - 22) + num(c, x + 20, f - 8, n, { size: 74, anchor: 'middle' }); };
    s += on([v], line(c, [[px[0], ys[0]], [px[1], ys[1]]], BRASSD, 18) + line(c, [[px[0], ys[0] - 3], [px[1], ys[1] - 3]], BRASSL, 6) + disc(c, px[0], ys[0], 13, BRASS) + disc(c, px[1], ys[1], 13, BRASS) + pan(0, q.left) + pan(1, VB), ` data-pan="${v}:${q.left}:${VB}"`);
  });
  s += disc(c, 600, by, 26, `url(#${P}-br)`) + each(on, VS, (v) => worst(v).state, (k) => badge(c, { sure: 'ok', tie: 'eq', flip: 'bang' }[k], 600, 446, 56), (k) => ` data-sign="${k}"`);
  // two jars, 71 and 67
  const jy = 688; const jh = 372; const jx = [84, 676]; const jw = 440; const foota = jy + jh; s += shelf(c, P, foota - 6) + glow(c, P, 'a', jx[0] + 170, foota + 74, 250, 40) + glow(c, P, 'b', jx[1] + 250, foota + 74, 250, 40);
  const at = (i, k) => pack(jx[i] + 18, foota - 10, 21, 9, k);
  s += span(0, VA - 1).map((k) => bead(c, P, 'a', 21, ...at(0, k))).join('') + span(0, VB - 1).map((k) => bead(c, P, 'b', 21, ...at(1, k))).join('');
  span(1, BA.max).forEach((n) => { const [x, y] = at(0, VA - n); s += on(VS.filter((v) => v >= n), disc(c, x, y, 21.5, 'rgba(253,250,243,.86)') + ring(c, x, y, 18, INK, 4, ' stroke-dasharray="8 6"'), ' data-veil="1"'); });
  s += jar(c, P, jx[0], jy, jw, jh) + jar(c, P, jx[1], jy, jw, jh);
  const ly = foota + 104; s += [[A, VA, 0], [B, VB, 1]].map(([w, n, i]) => card(c, P, jx[i], ly - 52, jw, 86, 12) + mid(c, jx[i] + 58, ly + 8, w, 60, { size: 48, weight: 800, fill: i ? TANG : TEAL }) + num(c, jx[i] + 104, ly + 8, n, { size: 48 }) + one(c, jx[i] + 184, ly + 5, t.jar, 240, { size: 38, weight: 600 })).join('');
  // the verdict
  const y1 = 1236; s += card(c, P, 50, y1, 1100, 214, 18) + VS.map((v) => on([v], num(c, 96, y1 + 100, `${VA} − ${v} = ${worst(v).left}`, { size: 78 }), ` data-eq="${v}:${worst(v).left}"`)).join('') + one(c, 700, y1 + 94, t.against, 180, { size: 40, weight: 600, fill: SOFT }) + num(c, 900, y1 + 100, VB, { size: 78 });
  s += each(on, VS, (v) => worst(v).state, (k) => badge(c, { sure: 'ok', tie: 'eq', flip: 'bang' }[k], 124, y1 + 160, 28) + one(c, 172, y1 + 175, t.state[k], 480, { size: 42, weight: 800 }) + one(c, 660, y1 + 173, t.tail[k], 460, { size: 36, weight: 600, fill: SOFT }), (k) => ` data-state="${k}"`);
  const y2 = y1 + 238; s += card(c, P, 50, y2, 430, 112) + each(on, VS, (v) => v, (n) => num(c, 88, y2 + 80, n, { size: 70 }), (n) => ` data-n="${n}"`) + each(on, VS, (v) => (v > 1 ? 1 : 0), (k) => one(c, 188, y2 + 72, t.doubt[k], 270, { size: 38, weight: 700 }));
  s += card(c, P, 504, y2, 646, 112) + num(c, 542, y2 + 80, BEAR, { size: 70, fill: TEAL }) + one(c, 606, y2 + 50, t.bear[1], 520, { size: 34, weight: 700 }) + one(c, 606, y2 + 92, t.bear[0], 520, { size: 32, fill: SOFT });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 2. the sieve and the tray ─────────────────────────────────────────────
export function tamis(t, rtl, s0 = TA_DEF) {
  const c = ctx(rtl); const P = 'bv2'; const H = 1700; const css = [base(P)]; const on = toggler(P, css, s0, TA_OPT); const ALL = states(TA_OPT); let s = sheet(c, t, H, P, [12]);
  const X = [60, 424, 604, 784, 964]; const W = [350, 170, 170, 170, 176]; const K = { retard: 'b', apres: 'c', partis: 'd', double: 'a' };
  // the sieve: a brass hoop, four chambers, a mesh
  const sy = 236; const sh = 176; s += glow(c, P, 'd', 780, sy + 90, 420, 120) + box(c, 410, sy, 744, sh, 'rgba(255,255,255,.55)', 20) + bar(c, P, 398, sy - 6, 768, 26, 13) + rim(c, 410, sy, 744, sh, BRASS, 7, 20) + many(c, span(1, 3).map((i) => [[X[i + 1] - 6, sy + 22], [X[i + 1] - 6, sy + sh - 8]]), BRASS, 5) + many(c, span(0, 45).map((i) => [[422 + i * 16, sy + sh - 14], [422 + i * 16, sy + sh + 4]]), BRASSD, 4) + bar(c, P, 410, sy + sh - 20, 744, 7, 3);
  s += path(c, [['M', [414, sy + 60]], ['Q', [372, sy + 66], [372, sy + 96]], ['Q', [372, sy + 124], [414, sy + 124]]], 'none', ` stroke="${BRASS}" stroke-width="11"`);
  s += one(c, 60, sy + 74, t.kept[0], 300, { size: 38, weight: 800 }) + one(c, 60, sy + 122, t.kept[1], 300, { size: 36, weight: 600, fill: SOFT });
  // the tray: five compartments
  const ty = 512; const th = 356; s += one(c, 60, ty - 34, t.tray, 660, { size: 38, weight: 800 }) + linen(c, P, 44, ty, 1112, th, 20) + X.map((x, i) => box(c, x, ty + 16, W[i], th - 32, i ? '#EFF6EC' : '#E4F1EC', 14, ` stroke="${GLASS}" stroke-width="4"`)).join('');
  s += many(c, X.slice(1).map((x, i) => [[x + W[i + 1] / 2, sy + sh + 14], [x + W[i + 1] / 2, ty + 4]]), BRASS, 4, ' stroke-dasharray="3 13"');
  const put = (k, n, x, y, cols) => span(0, n - 1).map((i) => bead(c, P, k, 12, ...pack(x, y, 12, cols, i))).join('');
  s += glow(c, P, 'a', 236, ty + th - 40, 170, 60) + put('a', UP, 72, ty + th - 26, 13);
  TA_OPT.forEach((g, i) => { const x = X[i + 1]; const w = W[i + 1]; const cx = x + w / 2; const cols = 6;
    s += on(ALL.filter((q) => !q[g]), put(K[g], GROUP[g], x + (w - 158) / 2, sy + sh - 22, cols) + line(c, [[cx - 24, ty + 96], [cx + 24, ty + 96]], SOFT, 7), ` data-sieve="${g}:${GROUP[g]}"`) + on(ALL.filter((q) => q[g]), glow(c, P, K[g], cx, ty + th - 46, 84, 50) + put(K[g], GROUP[g], x + (w - 158) / 2, ty + th - 26, cols) + disc(c, cx, ty + 78, 34, TEAL) + tick(c, cx, ty + 78, 14, WHITE, 7), ` data-tray="${g}:${GROUP[g]}"`); });
  const ny = ty + th + 66; s += ['up', ...TA_OPT].map((g, i) => num(c, X[i] + W[i] / 2, ny, g === 'up' ? UP : GROUP[g], { size: 54, anchor: 'middle' }) + mid(c, X[i] + W[i] / 2, ny + 44, t.g[g][0], W[i] + 12, { size: 32, weight: 700 }) + mid(c, X[i] + W[i] / 2, ny + 84, t.g[g][1], W[i] + 12, { size: 32, weight: 700 })).join('');
  // the sum
  const y1 = 1048; s += card(c, P, 50, y1, 1100, 152, 18) + ALL.map((q) => { const z = roll(q); return on([q], num(c, 92, y1 + 80, z.eq, { size: 60 }), ` data-eq="${z.n}"`); }).join('') + one(c, 92, y1 + 126, t.lines, 900, { size: 34, weight: 600, fill: SOFT });
  // the tube: 138 ballots, and the quorum mark
  const y2 = 1300; const x0 = 90; const S = (n) => x0 + ((n - 100) / 50) * 1020; s += box(c, x0 - 24, y2, 1068, 74, `url(#${P}-jr)`, 37) + box(c, x0 - 16, y2 + 9, S(BALLOTS) - x0 + 16, 56, '#3FA7A3', 28) + box(c, x0 + 4, y2 + 17, S(BALLOTS) - x0 - 26, 11, 'rgba(255,255,255,.6)', 5) + rim(c, x0 - 24, y2, 1068, 74, GLASS, 4, 37) + num(c, 66, y2 - 24, BALLOTS, { size: 38, fill: TEAL }) + one(c, 140, y2 - 24, t.ballots, 180, { size: 34, weight: 700, fill: TEAL });
  s += many(c, span(0, 5).map((i) => [[S(100 + i * 10), y2 + 84], [S(100 + i * 10), y2 + 98]]), BRASSD, 4) + span(0, 4).map((i) => num(c, S(100 + i * 10), y2 + 134, 100 + i * 10, { size: 32, weight: 600, anchor: 'middle', fill: SOFT })).join('') + num(c, 1132, y2 + 134, 150, { size: 32, weight: 600, anchor: 'end', fill: SOFT });
  s += each(on, ALL, (q) => roll(q).q, (n) => { const x = S(n); const a = n > 128; return bar(c, P, x - 6, y2 - 26, 12, 112, 5) + poly(c, [[x - 16, y2 - 32], [x + 16, y2 - 32], [x, y2 - 6]], BRASSD) + num(c, a ? x - 34 : x + 34, y2 - 22, n, { size: 52, anchor: a ? 'end' : 'start' }) + one(c, a ? x - 134 : x + 134, y2 - 24, t.quorum, 220, { size: 38, weight: 700, anchor: a ? 'end' : 'start' }); }, (n) => ` data-q="${n}"`);
  const y3 = 1462; s += card(c, P, 50, y3, 1100, 112, 18) + each(on, ALL, (q) => (roll(q).ok ? 'ok' : 'no'), (k) => badge(c, k, 122, y3 + 56, 36) + one(c, 186, y3 + 72, t[k], 440, { size: 48, weight: 800 }) + one(c, 830, y3 + 70, k === 'ok' ? t.more : t.miss, 280, { size: 38, weight: 600, fill: SOFT }), (k) => ` data-ok="${k}"`) + each(on, ALL, (q) => roll(q).gap, (n) => num(c, 804, y3 + 76, n, { size: 60, anchor: 'end' }), (n) => ` data-gap="${n}"`);
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 3. the marble run, four gates, three jars ─────────────────────────────
const ICON = {
  c1: (c, x, y, s, col) => path(c, [['M', [x - 24 * s, y - 2 * s]], ['L', [x + 24 * s, y - 2 * s]], ['Q', [x + 20 * s, y + 20 * s], [x, y + 20 * s]], ['Q', [x - 20 * s, y + 20 * s], [x - 24 * s, y - 2 * s]], ['Z']], col) + many(c, [-9, 9].map((d) => [[x + d * s, y - 9 * s], [x + (d + 4) * s, y - 15 * s], [x + d * s, y - 22 * s]]), col, 5 * s),
  c2: (c, x, y, s, col) => box(c, x - 27 * s, y - 19 * s, 54 * s, 32 * s, col, 7 * s) + many(c, [-15, 0, 15].map((d) => [[x + d * s, y - 9 * s], [x + d * s, y - 4 * s]]), WHITE, 9 * s) + disc(c, x - 14 * s, y + 15 * s, 7 * s, col, ` stroke="${WHITE}" stroke-width="${r1(3 * s)}"`) + disc(c, x + 14 * s, y + 15 * s, 7 * s, col, ` stroke="${WHITE}" stroke-width="${r1(3 * s)}"`),
  c3: (c, x, y, s, col) => box(c, x - 17 * s, y - 21 * s, 34 * s, 30 * s, col, 9 * s) + box(c, x - 27 * s, y - 5 * s, 13 * s, 23 * s, col, 6 * s) + box(c, x + 14 * s, y - 5 * s, 13 * s, 23 * s, col, 6 * s) + box(c, x - 17 * s, y + 5 * s, 34 * s, 13 * s, col, 4 * s),
};
export function parcours(t, rtl, k0 = PA_DEF) {
  const c = ctx(rtl); const P = 'bv3'; const H = 1826; const css = [base(P)]; const on = picker(P, css, k0); const G = ['a', 'b', 'c']; const COL = [TEAL, TANG, VIO]; let s = sheet(c, t, H, P, [13, 21]);
  // the hundred people, in three groups with the same preferences
  const gx = [50, 422, 794]; const gw = 356; s += VOTERS.map((g, i) => card(c, P, gx[i], 214, gw, 252, 16) + num(c, gx[i] + 30, 290, g.n, { size: 70, fill: COL[i] }) + one(c, gx[i] + 122, 280, t.people, 150, { size: 32, weight: 600, fill: SOFT }) + bead(c, P, G[i], 21, gx[i] + 316, 268) + g.order.map((p, j) => num(c, gx[i] + 44, 342 + j * 46, j + 1, { size: 34, weight: 800, anchor: 'middle', fill: j ? SOFT : INK }) + one(c, gx[i] + 76, 341 + j * 46, t.p[p], 270, { size: 35, weight: j ? 500 : 800 })).join('')).join('');
  // the run: four rails, four gates
  const ry = (i) => 570 + i * 104; const dir = (i) => (i % 2 ? -1 : 1); const ends = (i) => (dir(i) > 0 ? [[150, ry(i)], [1060, ry(i) + 20]] : [[1050, ry(i)], [140, ry(i) + 20]]);
  s += box(c, 50, 494, 1100, 452, 'rgba(255,255,255,.55)', 24, ` stroke="${GLASS}" stroke-width="4"`) + many(c, gx.map((x, i) => [[x + gw / 2, 470], [x + gw / 2, 492]]), BRASS, 6);
  PA_OPT.forEach((k, i) => { const [a, b] = ends(i); const rest = PA_OPT.filter((o) => o !== k); const gateX = dir(i) > 0 ? 1086 : 114; const yy = ry(i);
    s += on(k, box(c, 74, yy - 62, 1052, 92, '#FFF3C4', 16, ` stroke="${BRASS}" stroke-width="4"`), ` data-gate="${k}"`) + line(c, [a, b], BRASSD, 13) + line(c, [[a[0], a[1] - 3], [b[0], b[1] - 3]], BRASSL, 4);
    s += on(rest, one(c, 330, yy - 12, t.rule[k], 640, { size: 35, weight: 600, fill: SOFT }) + bar(c, P, gateX - 8, yy - 44, 16, 74, 6) + lock(c, dir(i) > 0 ? 190 : 1010, yy - 26, 0.8, SOFT), ` data-shut="${k}"`);
    s += on(k, one(c, 330, yy - 12, t.rule[k], 640, { size: 38, weight: 800 }) + line(c, [[gateX, yy + 26], [gateX + dir(i) * 30, yy - 34]], BRASS, 14) + mv(P, 'go 2.6s ease-in-out infinite alternate', G.map((q, j) => bead(c, P, q, 13, (dir(i) > 0 ? 170 : 1030) + dir(i) * j * 30, yy - 18 + j * 0.6)).join(''), `--dx:${(c.rtl ? -1 : 1) * dir(i) * 46}px;--dy:1px;`) + badge(c, 'ok', dir(i) > 0 ? 1030 : 176, yy - 22, 22), ` data-open="${k}"`); });
  // three jars
  const jy = 1064; const jw = 330; const jh = 300; const jx = [54, 435, 816]; const jb = jy + jh; s += shelf(c, P, jb - 6);
  const lay = (k, p) => { const L = []; count(k).from[p].forEach((g) => span(1, VOTERS[g].n).forEach(() => L.push(g))); const own = PJ.indexOf(p); return [...L.filter((g) => g === own), ...L.filter((g) => g !== own).sort((a, b) => b - a)]; };
  PJ.forEach((p, i) => { const uniq = [...new Set(PA_OPT.map((k) => lay(k, p).join('')))]; uniq.forEach((L) => { const ks = PA_OPT.filter((k) => lay(k, p).join('') === L); const q = L.split('').filter(Boolean); s += on(ks, (q.length ? glow(c, P, G[i], jx[i] + jw / 2, jb + 60, 180, 32) : '') + q.map((g, n) => bead(c, P, G[+g], 13, ...pack(jx[i] + 24, jb - 10, 13, 10, n))).join(''), ` data-jar="${p}:${q.length}"`); }); s += jar(c, P, jx[i], jy, jw, jh); });
  // the brass mark at 51
  const my = pack(0, jb - 10, 13, 10, 50)[1] - 4; s += on('absolue', line(c, [[jx[0] - 12, my], [jx[2] + jw + 12, my]], BRASSD, 7, ' stroke-dasharray="22 12"') + box(c, 454, my - 74, 292, 58, LINEN, 10, ` stroke="${BRASSD}" stroke-width="4"`) + mid(c, 600, my - 33, t.need, 280, { size: 36, weight: 800 }), ` data-need="${MAJ}"`);
  s += PJ.map((p, i) => PA_OPT.map((k) => { const q = count(k); return on(k, (q.win === p ? box(c, jx[i] + 4, jy - 106, jw - 8, 78, '#FFF3C4', 14, ` stroke="${BRASS}" stroke-width="5"`) + badge(c, 'ok', jx[i] + jw - 40, jy - 67, 22) : '') + (q.out === p ? one(c, jx[i] + 26, jy - 52, t.out, 280, { size: 38, weight: 800, fill: TANG }) : num(c, jx[i] + 30, jy - 45, q.t[p], { size: 62 }) + one(c, jx[i] + (q.t[p] > 99 ? 152 : 138), jy - 49, t.unit[k], 130, { size: 32, weight: 600 })), ` data-t="${p}:${q.t[p]}"`); }).join('')).join('');
  s += PJ.map((p, i) => card(c, P, jx[i], jb + 50, jw, 88, 12) + ICON[p](c, jx[i] + 48, jb + 94, 1, COL[i]) + one(c, jx[i] + 84, jb + 107, t.p[p], 240, { size: p === 'c3' && !c.rtl ? 32 : 38, weight: 800 })).join('');
  const y2 = jb + 168; s += card(c, P, 50, y2, 1100, 150, 18) + PA_OPT.map((k) => { const q = count(k); return on(k, badge(c, q.win ? 'ok' : 'no', 132, y2 + 75, 40) + (q.win ? one(c, 206, y2 + 92, t.p[q.win], 400, { size: 52, weight: 800 }) + one(c, 640, y2 + 90, t.win, 170, { size: 42, weight: 600 }) + num(c, 1084, y2 + 96, q.t[q.win], { size: 72, anchor: 'end' }) : one(c, 206, y2 + 92, t.none, 600, { size: 52, weight: 800 }) + num(c, 1084, y2 + 92, `${MAJ} − ${q.t.c1} = ${MAJ - q.t.c1}`, { size: 44, anchor: 'end' })), ` data-win="${q.win || 'none'}"`); }).join('');
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 4. a cabinet, two boxes, seven panes ──────────────────────────────────
export function vitrine(t, rtl, k0 = VI_DEF) {
  const c = ctx(rtl); const P = 'bv4'; const H = 1590; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, [12, 21]);
  s += card(c, P, 50, 208, 1100, 106, 16) + one(c, 92, 274, t.looks, 300, { size: 36, weight: 600, fill: BRASSD }) + VI_OPT.map((k) => on(k, one(c, 386, 276, t.who[k], 740, { size: 44, weight: 800 }), ` data-who="${k}"`)).join('');
  // the cabinet: two closed boxes and a gap
  const y0 = 344; const ch = 836; s += box(c, 56, y0 + 14, 1088, ch, 'rgba(58,29,64,.13)', 24) + box(c, 50, y0, 1100, ch, LIME, 24, ` stroke="${BRASS}" stroke-width="7"`) + box(c, 70, y0 + 82, 330, ch - 104, '#F5F8EE', 16, ` stroke="${BRASS}" stroke-width="5"`) + box(c, 800, y0 + 82, 330, ch - 104, '#F5F8EE', 16, ` stroke="${BRASS}" stroke-width="5"`);
  s += mid(c, 235, y0 + 58, t.left, 320, { size: 38, weight: 800 }) + mid(c, 600, y0 + 58, t.mid, 340, { size: 38, weight: 800 }) + mid(c, 965, y0 + 58, t.right, 320, { size: 38, weight: 800 });
  const top = y0 + 98; const R = { liste: [84, top, 302, 340], emarge: [84, top + 356, 302, 340], lien: [426, top, 348, 464], recu: [426, top + 480, 348, 216], nombre: [814, top, 302, 222], partiel: [814, top + 237, 302, 222], final: [814, top + 474, 302, 222] };
  const rows = (x, y, w, n, ticks) => span(0, n - 1).map((i) => { const yy = y + 34 + i * 40; return bead(c, P, 'd', 12, x + 34, yy) + box(c, x + 62, yy - 7, w - (i % 2 ? 120 : 146), 14, SOFT, 7) + (ticks ? (i % 3 === 1 ? line(c, [[x + w - 46, yy], [x + w - 26, yy]], SOFT, 6) : tick(c, x + w - 36, yy, 11, TEAL, 6)) : ''); }).join('');
  const cups = (x, y, w, h, blur) => ['a', 'b'].map((k, i) => { const cx = x + w * (0.24 + i * 0.36); const n = i ? 6 : 8; return span(0, n - 1).map((j) => bead(c, P, k, 12, ...pack(cx - 37, y + h - 12, 12, 3, j))).join('') + rim(c, cx - 44, y + 14, 88, h - 20, GLASS, 4, 14); }).join('');
  const THING = {
    liste: (x, y, w, h) => rows(x, y, w, 6, false), emarge: (x, y, w, h) => rows(x, y, w, 6, true),
    lien: () => '', recu: (x, y, w, h) => box(c, x + 92, y + 14, w - 184, h - 26, WHITE, 8, ` stroke="${BRASS}" stroke-width="4"`) + many(c, [0, 1].map((i) => [[x + 116, y + 44 + i * 26], [x + w - 116 - i * 26, y + 44 + i * 26]]), SOFT, 7) + tick(c, x + w / 2, y + 112, 15, TEAL, 9),
    nombre: (x, y, w, h) => span(0, 17).map((j) => bead(c, P, 'abcd'[(j * 7) % 4], 12, ...pack(x + 72, y + h - 14, 12, 6, j))).join('') + rim(c, x + 60, y + 14, w - 120, h - 22, GLASS, 4, 18),
    partiel: cups, final: cups,
  };
  PANES.forEach((p) => {
    const [x, y, w, h] = R[p]; const seen = VI_OPT.filter((k) => view(k).seen.includes(p)); const hid = VI_OPT.filter((k) => !seen.includes(k)); const lab = 58; const ih = h - lab;
    s += box(c, x, y, w, h, '#EAF4EC', 12);
    if (seen.length) s += on(seen, box(c, x, y, w, ih, 'rgba(255,255,255,.72)', 12) + THING[p](x, y, w, ih) + rim(c, x + 3, y + 3, w - 6, h - 6, TEAL, 7, 10) + eye(c, x + w - 38, y + 30, 0.95, TEAL), ` data-clear="${p}"`);
    // frosted: only coloured blurs, a hatch, a padlock
    s += on(hid, box(c, x, y, w, ih, '#F4F8F3', 12) + glow(c, P, 'a', x + w * 0.34, y + ih * 0.58, w * 0.3, ih * 0.34) + glow(c, P, p === 'liste' || p === 'emarge' ? 'd' : 'b', x + w * 0.68, y + ih * 0.52, w * 0.28, ih * 0.34) + box(c, x, y, w, ih, `url(#${P}-fr)`, 12) + rim(c, x + 1, y + 1, w - 2, h - 2, GLASS, 4, 12) + disc(c, x + w / 2, y + ih / 2, p === 'lien' ? 74 : 42, 'rgba(253,250,243,.94)') + lock(c, x + w / 2, y + ih / 2 - (p === 'lien' ? 4 : 2), p === 'lien' ? 2 : 1.15, INK), ` data-frost="${p}"`);
    const risk = VI_OPT.filter((k) => view(k).risk.includes(p)); if (risk.length) s += on(risk, rim(c, x + 9, y + 9, w - 18, h - 18, TANG, 7, 8, ' stroke-dasharray="20 13"') + badge(c, 'bang', x + w - 44, y + 44, 28), ` data-risk="${p}"`);
    s += box(c, x + 8, y + h - lab, w - 16, lab - 8, LINEN, 8) + mid(c, x + w / 2, y + h - 21, t.panes[p], w - 14, { size: 33, weight: 700 });
  });
  const y1 = 1210; s += card(c, P, 50, y1, 1100, 250, 18) + each(on, VI_OPT, (k) => view(k).n, (n) => num(c, 92, y1 + 100, n, { size: 98 }), (n) => ` data-n="${n}"`) + one(c, 176, y1 + 86, t.open[1], 560, { size: 44, weight: 700 }) + VI_OPT.map((k) => on(k, one(c, 92, y1 + 160, t.say[k], 1020, { size: 40, weight: 700 }), ` data-say="${k}"`)).join('') + lock(c, 112, y1 + 204, 0.85, BRASSD) + one(c, 150, y1 + 219, t.never, 960, { size: 36, weight: 600, fill: BRASSD });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 5. eight jars and their linen ─────────────────────────────────────────
export function etagere(t, rtl, v0 = ET.def) {
  const c = ctx(rtl); const P = 'bv5'; const H = 1716; const css = [base(P)]; const VS = span(ET.min, ET.max, ET.step); const on = ranger(P, css, v0); const G = ['a', 'b', 'c', 'd']; let s = sheet(c, t, H, P, [17]);
  s += card(c, P, 50, 208, 1100, 118, 16) + one(c, 92, 282, t.min, 640, { size: 46, weight: 800 }) + VS.map((v) => on([v], num(c, 1096, 296, v, { size: 86, anchor: 'end', fill: TANG }), ` data-t="${v}"`)).join('');
  const X = [66, 340, 614, 888]; const jw = 246; const jh = 254; const JY = [392, 798];
  JY.forEach((y) => { s += shelf(c, P, y + jh - 6); });
  TEAMS.forEach((n, i) => {
    const x = X[i % 4]; const y = JY[Math.floor(i / 4)]; const b = y + jh; const k = G[(i + (i > 3 ? 1 : 0)) % 4]; const cols = 6; const hid = VS.filter((v) => cover(v).hid.includes(n)); const guard = VS.filter((v) => cover(v).guard === n); const seen = VS.filter((v) => !hid.includes(v)); const w0 = Math.min(n, cols) * 34.4 + (n > cols ? 17 : 0);
    s += glow(c, P, k, x + jw / 2, b + 54, 140, 26) + span(0, n - 1).map((j) => bead(c, P, k, 17, ...pack(x + (jw - w0) / 2, b - 10, 17, cols, j))).join('') + jar(c, P, x, y, jw, jh, 30);
    // the cloth: opaque, tied with a brass thread, scalloped hem
    s += on(hid, path(c, [['M', [x - 10, y - 8]], ['Q', [x + jw / 2, y - 44], [x + jw + 10, y - 8]], ['L', [x + jw + 11, y + 250]], ['Q', [x + jw * 0.84, y + 274], [x + jw * 0.68, y + 254]], ['Q', [x + jw * 0.5, y + 276], [x + jw * 0.32, y + 254]], ['Q', [x + jw * 0.16, y + 274], [x - 11, y + 250]], ['Z']], LINEN, ` stroke="${FOLD}" stroke-width="5"`) + many(c, [0.2, 0.42, 0.62, 0.82].map((d) => [[x + jw * d, y + 52], [x + jw * (d + (d - 0.5) * 0.12), y + 232]]), FOLD, 7) + line(c, [[x - 9, y + 34], [x + jw / 2, y + 42], [x + jw + 9, y + 34]], BRASS, 9) + disc(c, x + jw / 2, y + 134, 44, LINEN, ` stroke="${INK}" stroke-width="5"`) + lock(c, x + jw / 2, y + 130, 1.15, INK), ` data-hid="${n}"`);
    const ly = b + 92; s += num(c, x + 62, ly + 4, n, { size: 58, anchor: 'middle' }) + on(seen, one(c, x + 112, ly, t.seen, 150, { size: 34, weight: 700, fill: TEAL }), ` data-seen="${n}"`) + on(hid.filter((v) => !guard.includes(v)), one(c, x + 112, ly, t.cov, 160, { size: 34, weight: 700, fill: TANG })) + on(guard, one(c, x + 112, ly, t.guard, 160, { size: 34, weight: 800, fill: VIO }), ` data-guard="${n}"`);
  });
  // counts, then the subtraction
  const y1 = 1186; const cell = (i, f, label, name) => { const x = 50 + i * 372; return card(c, P, x, y1, 356, 158, 16) + each(on, VS, (v) => f(cover(v)), (n) => num(c, x + 34, y1 + 86, n, { size: 78 }), (n) => ` data-${name}="${n}"`) + each(on, VS, (v) => (f(cover(v)) > 1 ? 1 : 0), (k) => one(c, x + 34, y1 + 130, label[k], 316, { size: 34, weight: 700 })); };
  s += cell(0, (q) => q.shown.length, t.shown, 'shown') + cell(1, (q) => q.hid.length, t.hid, 'cov') + cell(2, (q) => q.dark, t.dark, 'dark');
  const y2 = 1368; s += card(c, P, 50, y2, 1100, 220, 18) + one(c, 92, y2 + 56, t.sub, 1000, { size: 36, weight: 600, fill: SOFT }) + each(on, VS, (v) => cover(v).seen, (n) => num(c, 92, y2 + 128, `${STAFF} − ${n} = ${STAFF - n}`, { size: 68 }), (n) => ` data-eq="${n}:${STAFF - n}"`);
  s += each(on, VS, (v) => (cover(v).guard ? 'guard' : cover(v).hid.length ? 'mix' : 'none'), (k) => badge(c, { guard: 'bang', mix: 'ok', none: 'bang' }[k], 116, y2 + 176, 24) + one(c, 160, y2 + 188, t.note[k], 960, { size: 38, weight: 800 }) + (k === 'guard' ? num(c, c.rtl ? 560 : t.note.guard.length > 23 ? 654 : 600, y2 + 190, `${STAFF} − ${cover(ET.def).alone} = ${STAFF - cover(ET.def).alone}`, { size: 42 }) : ''), (k) => ` data-note="${k}"`);
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const choice = (k, opts, def) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const range = (k, R) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const balanceControls = range('balance', BA);
export const tamisControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).tamis; return { type: 'toggles', label: q.label, options: TA_OPT.map((v) => ({ value: v, label: q.options[v], on: TA_DEF[v] })), readout: q.say }; };
export const parcoursControls = choice('parcours', PA_OPT, PA_DEF);
export const vitrineControls = choice('vitrine', VI_OPT, VI_DEF);
export const etagereControls = range('etagere', ET);
