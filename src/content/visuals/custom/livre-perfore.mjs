// Bespoke animated figures for the 2027 post "Logiciel de transcription audio en texte" (transcripts and minutes for a company).
// One world: the fairground organ and its punched music book. Thick straw card folded in zigzag, rounded slots, a brass key frame,
// painted pipes that breathe, a striped valance, carved scrolls. The meeting is the book: a slot is a word, a track is a voice.
//  coverArt():  the cover; the book runs under the brass key frame and five pipes, on the far side of the title.
//  mot():       reader-driven choice (data-choice: which word is wrong): two strips, said and written, the same score, another consequence.
//  distance():  reader-driven range (data-v, metres): a punched ruler, and the pipe of the voice that shrinks towards the room noise.
//  reecoute():  reader-driven toggles (data-t-...: five families): the 60-minute book folded in zigzag, the passages to hear again.
//  source():    reader-driven choice (data-choice: a line of the draft): a thread from the line to its second in the book, or to nothing.
//  jours():     reader-driven range (data-v, days): three niches of an organ front, what is still inside each one.
// A state never relies on colour alone: a sign, a shape or a word goes with it. Coordinates are logical and mirrored for Arabic (the
// strips then read right to left); numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the
// SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, MO_OPT, MO_DEF, SAID, WRONG, ASKED, EXTRA, DI, NOISE, level, RE_OPT, RE_DEF, COUNT, EACH, MEETING, listen, clock, SO_OPT, SO_DEF, STAMP, VERDICT, minuteOf, SIGNABLE, JO, DEL_AUDIO, DEL_TEXT, THINGS, kept,
} from './livre-perfore-strings.mjs';

export const STRINGS = DRAWN;

const SKY = '#BCE3E3'; const SKYD = '#A3D3D4'; const STRAW = '#F1DDAA'; const FOLD = '#E3C685'; const EDGE = '#B08A42'; const HOLE = '#3B2344'; const PLUM = '#2C1236'; const SOFT = '#59405F'; const VERM = '#C5301B'; const GREEN = '#12543F'; const BRASS = '#C8963A'; const BRASSD = '#7C5418'; const CREAM = '#FFFAEE'; const WHITE = '#FFFFFF';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: PLUM, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers, times and scales keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: PLUM, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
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
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const line = (c, pts, col, w = 4, extra = '') => many(c, [pts], col, w, extra);
const poly = (c, p, fill, extra = '') => `<path d="M${p.map((a) => pt(c, a)).join('L')}Z" fill="${fill}"${extra}/>`;
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const arrow = (c, a, b, y, col, w = 9) => { const d = b > a ? 1 : -1; return many(c, [[[a, y], [b, y]], [[b - d * 20, y - 16], [b, y], [b - d * 20, y + 16]]], col, w); };
// a round enamel badge with a brass rim: keep, correct, complete, delete / yes, no
const badge = (c, kind, x, y, r) => disc(c, x, y, r, { y: GREEN, n: VERM, e: '#8A4B00', p: PLUM }[kind], ` stroke="${BRASS}" stroke-width="${r1(r * 0.16)}"`) + (kind === 'y' ? tick(c, x, y, r * 0.42, WHITE, r * 0.2) : kind === 'n' ? cross(c, x, y, r * 0.34, WHITE, r * 0.2) : kind === 'e' ? many(c, [[[x - r * 0.42, y - r * 0.16], [x + r * 0.42, y - r * 0.16]], [[x - r * 0.42, y + r * 0.2], [x + r * 0.42, y + r * 0.2]]], WHITE, r * 0.18) : many(c, [[[x, y - r * 0.42], [x, y + r * 0.42]], [[x - r * 0.42, y], [x + r * 0.42, y]]], WHITE, r * 0.2));

// ── the punched book ──────────────────────────────────────────────────────
// rounded slots: one path for a whole list of [x, y, width]; o.v draws them upright
const slots = (c, L, t, col = HOLE, o = {}) => (L.length ? `<path d="${L.map(([x, y, w]) => { const n = Math.max(0.1, r1(w - t)); return o.v ? `M${r1(c.X(x))} ${r1(y + t / 2)}v${n}` : `M${r1(c.X(x + t / 2))} ${r1(y)}h${c.rtl ? -n : n}`; }).join('')}" stroke="${col}" stroke-width="${t}" stroke-linecap="round" fill="none"${o.extra || ''}/>` : '');
// a slot seen in thick card: a light lower lip, then the hole
const cut = (c, L, t, o = {}) => slots(c, L.map(([x, y, w]) => [x, y + 3, w]), t, '#FFF3D0', o) + slots(c, L, t, HOLE, o);
const ring = (c, L, t, o = {}) => slots(c, L, t, EDGE, o) + slots(c, L, t - 6, STRAW, o);
const lit = (c, L, t, o = {}) => slots(c, L, t + 8, WHITE, o) + slots(c, L, t, VERM, o);
// a flat strip of card, with its fold lines and a row of small guide holes along both edges
const strip = (c, x, y, w, h, folds = 3) => box(c, x + 5, y + 9, w, h, 'rgba(44,18,54,.16)', 6) + box(c, x, y, w, h, STRAW, 6, ` stroke="${EDGE}" stroke-width="2.5"`) + span(1, folds).map((i) => { const u = x + (w * i) / (folds + 1); return box(c, u - 13, y + 2, 13, h - 4, FOLD, 0, ' fill-opacity=".75"') + line(c, [[u, y + 2], [u, y + h - 2]], EDGE, 2); }).join('') + slots(c, [y + 13, y + h - 13].flatMap((v) => span(0, Math.floor((w - 40) / 40)).map((i) => [x + 17 + i * 40, v, 7])), 7, EDGE);
// the book folded in zigzag: n panels, the edge goes up and down by dy
const zig = (n, w, dy) => { const p = w / n; return (u) => { const i = Math.min(n - 1, Math.floor(u / p)); const t = u / p - i; return (i % 2 ? 1 - t : t) * dy; }; };
const folded = (c, x, y, w, h, n, dy) => { const Z = zig(n, w, dy); const p = w / n; const at = (i) => (i % 2 ? dy : 0); const q = (i, a, b) => [[x + i * p, y + at(i) + a], [x + (i + 1) * p, y + at(i + 1) + a], [x + (i + 1) * p, y + at(i + 1) + b], [x + i * p, y + at(i) + b]]; const I = span(0, n - 1);
  return { Z, s: I.map((i) => poly(c, q(i, 14, h + 14), 'rgba(44,18,54,.15)')).join('') + I.map((i) => poly(c, q(i, 0, h), i % 2 ? FOLD : STRAW, ` stroke="${EDGE}" stroke-width="2.5" stroke-linejoin="round"`) + poly(c, q(i, h - 9, h), EDGE, ' fill-opacity=".55"')).join('') }; };

// ── pipes, brass, scrolls ─────────────────────────────────────────────────
const defs = (P) => `<defs><pattern id="${P}-pl" width="120" height="40" patternUnits="userSpaceOnUse"><path d="M0 0H60V40H0Z" fill="${SKYD}" fill-opacity=".32"/><path d="M0 0V40M60 0V40" stroke="#7FB9BC" stroke-opacity=".5" stroke-width="2"/></pattern><linearGradient id="${P}-sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B0A22" stop-opacity=".5"/><stop offset=".3" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1B0A22" stop-opacity=".55"/></linearGradient><linearGradient id="${P}-br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C6220"/><stop offset=".25" stop-color="#FBEBB2"/><stop offset=".55" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASSD}"/></linearGradient></defs>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-br{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.018)}}@keyframes ${P}-pl{0%,100%{opacity:.8}50%{opacity:1}}@keyframes ${P}-ky{0%,100%{transform:translate(0,0)}50%{transform:translate(0,5px)}}@keyframes ${P}-dr{0%,100%{transform:translate(0,0)}50%{transform:translate(0,-8px)}}@keyframes ${P}-th{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-120}}`;
const breathe = (P, inner, d = 0) => mv(P, `br 3.4s ease-in-out ${d}s infinite`, inner, 'transform-box:fill-box;transform-origin:50% 100%');
const glow = (P, inner, d = 0) => mv(P, `pl 2.4s ease-in-out ${d}s infinite`, inner);
// a painted pipe standing on (x, y): h is its whole height, foot included
const pipe = (c, P, x, y, w, h, col, o = {}) => { const f = Math.min(h * 0.24, w * 0.75); const m = Math.min(w * 0.55, h * 0.22); const X = c.RX(x, w); const top = y - h; const a = o.a ?? 1;
  return `<g${a < 1 ? ` opacity="${a}"` : ''}><path d="M${r1(X)} ${r1(top)}h${w}V${r1(y - f)}l${r1(-w * 0.36)} ${r1(f)}h${r1(-w * 0.28)}L${r1(X)} ${r1(y - f)}Z" fill="${col}"/><path d="M${r1(X)} ${r1(top)}h${w}V${r1(y - f)}l${r1(-w * 0.36)} ${r1(f)}h${r1(-w * 0.28)}L${r1(X)} ${r1(y - f)}Z" fill="url(#${P}-sh)"/><path d="M${r1(X + w * 0.2)} ${r1(y - f - 4)}l${r1(w * 0.3)} ${r1(-m)}l${r1(w * 0.3)} ${r1(m)}Z" fill="${CREAM}" stroke="${BRASSD}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${r1(X + w * 0.18)}" y="${r1(y - f - 5)}" width="${r1(w * 0.64)}" height="8" rx="4" fill="${HOLE}"/><rect x="${r1(X - 4)}" y="${r1(top - 2)}" width="${w + 8}" height="${o.cap || 14}" rx="5" fill="url(#${P}-br)"/></g>`; };
// the brass key frame: a bar and its row of small round keys
const keyframe = (c, P, x, y, w, n, o = {}) => box(c, x, y + 10, w, 34, 'rgba(44,18,54,.18)', 12) + box(c, x, y, w, 34, `url(#${P}-br)`, 12, ` stroke="${BRASSD}" stroke-width="2"`) + mv(P, 'ky 1.8s ease-in-out infinite', slots(c, span(0, n - 1).map((i) => [x + ((i + 0.5) * w) / n, y + 22, 30]), 13, BRASSD, { v: 1 }) + slots(c, span(0, n - 1).map((i) => [x + ((i + 0.5) * w) / n, y + 21, 26]), 8, '#F6DE98', { v: 1 })) + (o.ends === 0 ? '' : [x + 18, x + w - 18].map((u) => disc(c, u, y + 17, 7, CREAM, ` stroke="${BRASSD}" stroke-width="2.5"`)).join(''));
// a small carved scroll, drawn once and turned
const scroll = (c, x, y, s, k = 1, col = VERM) => `<g transform="translate(${r1(c.X(x))} ${r1(y)}) scale(${(c.rtl ? -1 : 1) * k * s} ${s})" fill="none" stroke-linecap="round"><path d="M0 0C34 -36 92 -30 92 8C92 38 52 42 48 14C46 -2 66 -6 70 8M8 4C30 14 34 34 20 44C8 50 -2 38 8 32" stroke="${col}" stroke-width="11"/><path d="M4 -4C36 -34 86 -28 88 6" stroke="#F6DE98" stroke-width="3.5"/></g>`;
const valance = (y = 0) => { const q = (k) => span(0, 14).map((i) => `M${(i * 2 + k) * 40} ${y}h40v18a20 18 0 0 1-40 0z`).join(''); return `<path d="${q(0)}" fill="${VERM}"/><path d="${q(1)}" fill="${CREAM}"/><path d="M0 ${y + 2}H1200" stroke="${BRASS}" stroke-width="5"/>`; };
// the page: painted planks, a striped valance, a title over a short length of punched tape
const tape = (c, x, y, w) => box(c, x, y, w, 30, STRAW, 4, ` stroke="${EDGE}" stroke-width="2"`) + slots(c, span(0, Math.floor((w - 30) / 58)).map((i) => [x + 14 + i * 58, y + 9 + (i % 3) * 6, 20 + ((i * 7) % 4) * 8]), 6);
const sheet = (c, t, H, P) => open(H, t.title, t.alt) + defs(P) + box(c, 0, 0, 1200, H, SKY) + box(c, 0, 0, 1200, H, `url(#${P}-pl)`) + valance() + one(c, 62, 112, t.title, 1080, { size: 56, weight: 800 }) + one(c, 62, 164, t.header, 1080, { size: 35, fill: SOFT, weight: 600 }) + tape(c, 62, 188, 420) + scroll(c, 1040, 112, 0.8) + scroll(c, 1030, 112, 0.8, -1);
const foot = (c, P, H, note) => box(c, 0, H - 92, 1200, 92, STRAW) + box(c, 0, H - 92, 1200, 9, VERM) + box(c, 0, H - 83, 1200, 4, BRASS) + one(c, 62, H - 28, note, 1080, { size: 34, weight: 600 });
const card = (c, x, y, w, h, r = 14, fill = CREAM) => box(c, x + 4, y + 9, w, h, 'rgba(44,18,54,.16)', r) + box(c, x, y, w, h, fill, r, ` stroke="${BRASS}" stroke-width="5"`);
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a repeatable scatter of slots along a track (decoration: the ordinary words of the meeting)
const words = (seed, from, to, gap = 1) => { const L = []; let u = from; let k = seed; while (u < to - 30) { k = (k * 73 + 41) % 997; const w = 22 + (k % 5) * 11; if (u + w > to) break; L.push([u, w]); u += w + (14 + (k % 7) * 9) * gap; } return L; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'lp0'; const H = 670; const x0 = 770;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(c, 0, 0, 1200, H, SKY) + box(c, 0, 0, 1200, H, `url(#${P}-pl)`) + valance();
  // the organ front
  s += box(c, x0, 40, 430, 300, '#8CC4C6') + [[784, 74, 210, GREEN], [866, 66, 254, VERM], [940, 74, 288, CREAM], [1022, 66, 254, VERM], [1096, 74, 210, GREEN]].map(([x, w, h, col], i) => breathe(P, pipe(c, P, x, 344, w, h, col), i * 0.35)).join('');
  s += box(c, x0, 340, 430, 30, PLUM);
  // the book comes out under the keys, folds, and falls in a pile
  const n = 5; const py = (i) => 376 + i * 56; const mark0 = words(67, 0, 318, 0.8)[2];
  const quad = (i) => { const a = py(i); const b = py(i + 1); const L = i % 2 ? [[1160, a], [806, a], [790, b], [1178, b]] : [[806, a], [1160, a], [1178, b], [790, b]]; return L; };
  s += box(c, 806, 660, 372, 10, 'rgba(44,18,54,.25)', 4) + span(0, n - 1).map((i) => poly(c, quad(i), i % 2 ? FOLD : STRAW, ` stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"`) + cut(c, [0, 1].flatMap((k) => words(i * 31 + k * 7 + 5, 0, 318, 0.8).map(([u, w]) => [822 + u, py(i) + 17 + k * 22, w])), 11) + line(c, [[790 + (i % 2 ? 16 : 0), py(i + 1)], [1178 - (i % 2 ? 18 : 0), py(i + 1)]], EDGE, 6)).join('');
  s += keyframe(c, P, 780, 350, 410, 13) + glow(P, lit(c, [[822 + mark0[0], py(2) + 17, mark0[1]]], 13));
  s += scroll(c, 1000, 62, 0.62) + scroll(c, 974, 62, 0.62, -1);
  s += one(c, 60, 106, t.eyebrow, 690, { size: 32, weight: 700, fill: GREEN });
  t.title.forEach((l, k) => { s += one(c, 56, (t.title.length > 2 ? 206 : 236) + k * 106, l, 706, { size: t.titleSize, weight: 800 }); });
  s += tape(c, 60, 452, 360) + one(c, 60, 540, t.subtitle[0], 690, { size: 40, weight: 700 }) + one(c, 60, 588, t.subtitle[1], 690, { size: 38, weight: 500 }) + one(c, 60, 640, 'symloop.com', 300, { size: 32, weight: 700, fill: GREEN });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. said, then written ─────────────────────────────────────────────────
export function mot(t, rtl, k0 = MO_DEF) {
  const c = ctx(rtl); const P = 'lp1'; const H = 1650; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P); const W = SAID[t.l];
  const alt = {}; MO_OPT.forEach((k) => { const [i, w] = WRONG[t.l][k]; alt[i] = [k, w]; });
  // twelve slots on two rows of six, as wide as their word
  const len = (i) => Math.max(room(W[i]), alt[i] && alt[i][1] ? room(alt[i][1]) : 0, 3); const pos = [];
  [0, 1].forEach((r) => { const I = span(r * 6, r * 6 + 5); const gap = 30; const u = (1016 - gap * 5) / I.reduce((a, i) => a + len(i), 0); let x = 92; I.forEach((i) => { const w = len(i) * u; pos[i] = [x, r, w]; x += w + gap; }); });
  const SZ = 39; const at = (i, y) => [pos[i][0], y + 104 + pos[i][1] * 124]; const word = (i, y, str, fill = PLUM) => { const [x, v] = at(i, y); return mid(c, x + pos[i][2] / 2, v + (c.rtl ? 55 : 62), str, pos[i][2] + 26, { size: SZ, weight: 700, fill }); };
  const y1 = 246; const y2 = 612; const hh = 312;
  s += strip(c, 60, y1, 1080, hh) + one(c, 92, y1 + 64, t.said, 700, { size: 38, weight: 800, fill: GREEN }) + cut(c, W.map((_, i) => [...at(i, y1), pos[i][2]]), 24) + W.map((x, i) => word(i, y1, x)).join('');
  s += strip(c, 60, y2, 1080, hh) + one(c, 92, y2 + 64, t.wrote, 760, { size: 38, weight: 800, fill: VERM });
  const still = W.map((_, i) => i).filter((i) => !alt[i]); s += cut(c, still.map((i) => [...at(i, y2), pos[i][2]]), 24) + still.map((i) => word(i, y2, W[i])).join('');
  s += Object.entries(alt).map(([j, [k, w]]) => { const i = +j; const [x, v] = at(i, y2); const pw = pos[i][2]; const mx = x + pw / 2;
    return on(MO_OPT.filter((z) => z !== k), cut(c, [[x, v, pw]], 24) + word(i, y2, W[i])) + on(k, box(c, x - 8, v - 20, pw + 16, 40, CREAM, 20, ` stroke="${VERM}" stroke-width="5"${w ? '' : ' stroke-dasharray="10 9"'}`) + (w ? slots(c, [[x, v, pw]], 24, VERM) + word(i, y2, w, VERM) : line(c, [[mx - 26, v + 48], [mx + 26, v + 48]], VERM, 7, ' stroke-dasharray="1 14"')) + glow(P, badge(c, 'n', x + pw + 4, v, 22)), ` data-wrong="${i}:${w || ''}"`); }).join('');
  s += keyframe(c, P, 40, y1 + hh + 6, 1120, 24);
  // the score: it never moves
  const y3 = 962; s += card(c, 60, y3, 1080, 176) + num(c, 104, y3 + 126, 1, { size: 116, fill: VERM }) + one(c, 190, y3 + 76, t.score[0], 270, { size: 40, weight: 800 }) + one(c, 190, y3 + 126, t.score[1], 270, { size: 38, weight: 600, fill: SOFT }) + num(c, 470, y3 + 116, t.rate, { size: 82 }) + line(c, [[738, y3 + 34], [738, y3 + 142]], BRASS, 4) + one(c, 772, y3 + 80, t.same, 350, { size: 40, weight: 800 }) + one(c, 772, y3 + 128, t.cases, 350, { size: 34, weight: 600, fill: SOFT });
  // the consequence: it changes
  const y4 = 1176; s += card(c, 60, y4, 1080, 348, 14, WHITE);
  const pal = (x, y, i0, i1, full) => { const g = span(i0, i1 - 1).map((i) => [x + (i % 25) * 40, y + Math.floor(i / 25) * 56]); return `<path d="${g.map(([a, b]) => `M${r1(c.RX(a, 28))} ${b}h28v32h-28z`).join('')}" fill="${full ? GREEN : WHITE}" stroke="${full ? GREEN : VERM}" stroke-width="4"/>` + (full ? '' : `<path d="${g.map(([a, b]) => `M${r1(c.RX(a, 28))} ${b + 32}l28-32`).join('')}" stroke="${VERM}" stroke-width="4"/>`); };
  const PIC = {
    banal: () => badge(c, 'y', 150, y4 + 178, 46) + slots(c, [[230, y4 + 178, 820]], 14, GREEN),
    quantite: () => pal(104, y4 + 114, 0, ASKED, true) + pal(104, y4 + 114, ASKED, ASKED + EXTRA, false),
    negation: () => line(c, [[104, y4 + 196], [1096, y4 + 196]], PLUM, 5) + box(c, 590, y4 + 156, 20, 80, PLUM, 5) + mid(c, 600, y4 + 142, t.day, 360, { size: 34, weight: 800 }) + arrow(c, 630, 1090, y4 + 196, GREEN, 12) + arrow(c, 570, 110, y4 + 196, VERM, 12) + mid(c, 850, y4 + 244, t.dit, 400, { size: 36, weight: 700, fill: GREEN }) + mid(c, 340, y4 + 244, t.ecrit, 400, { size: 36, weight: 700, fill: VERM }),
    fournisseur: () => box(c, 104, y4 + 134, 250, 92, STRAW, 8, ` stroke="${EDGE}" stroke-width="4"`) + mid(c, 229, y4 + 193, t.order, 240, { size: 38, weight: 800 }) + line(c, [[380, y4 + 180], [760, y4 + 180]], VERM, 8, ' stroke-dasharray="1 22"') + many(c, [[[752, y4 + 162], [774, y4 + 180], [752, y4 + 198]]], VERM, 8) + box(c, 806, y4 + 134, 290, 92, WHITE, 8, ` stroke="${VERM}" stroke-width="5" stroke-dasharray="14 11"`) + mid(c, 951, y4 + 193, t.nobody, 270, { size: 38, weight: 800, fill: VERM }),
  };
  s += MO_OPT.map((k) => on(k, one(c, 104, y4 + 72, t.what[k], 980, { size: 40, weight: 700, fill: SOFT }) + PIC[k]() + one(c, 104, y4 + 312, t.end[k], 980, { size: 54, weight: 800, fill: k === 'banal' ? GREEN : VERM }), ` data-end="${k}"`)).join('');
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 2. the voice and the room ─────────────────────────────────────────────
export function distance(t, rtl, v0 = DI.def) {
  const c = ctx(rtl); const P = 'lp2'; const H = 1640; const css = [base(P)]; const VS = span(DI.min, DI.max, DI.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P);
  const X = (d) => 150 + d * 226; const y0 = 330; const fmt = (d) => (t.l === 'fr' ? String(d).replace('.', ',') : String(d));
  s += strip(c, 60, y0, 1080, 118, 0) + slots(c, span(0, 4).map((d) => [X(d) - 5, y0 + 28, 34]), 10, HOLE, { v: 1 }) + slots(c, span(0, 3).map((d) => [X(d + 0.5) - 4, y0 + 28, 18]), 8, HOLE, { v: 1 }) + span(0, 4).map((d) => num(c, X(d), y0 + 100, d, { size: 36, anchor: 'middle' })).join('') + one(c, X(4) + 34, y0 + 98, t.unit, 50, { size: 34, weight: 700, fill: SOFT });
  s += disc(c, X(0), y0 + 45, 21, VERM, ` stroke="${CREAM}" stroke-width="6"`) + one(c, 62, y0 - 24, t.mouth, 260, { size: 36, weight: 800, fill: VERM });
  s += VS.map((d) => on([d], slots(c, span(1, Math.round(d * 4) - 1).map((i) => [X(i / 4) - 13, y0 + 45, 26]), 9, VERM) + box(c, X(d) - 21, y0 - 12, 42, 142, 'none', 10, ` stroke="${BRASSD}" stroke-width="15"`) + box(c, X(d) - 21, y0 - 12, 42, 142, 'none', 10, ` stroke="#F1CF7C" stroke-width="7"`) + (d < 1.5 ? one(c, X(d) + 32, y0 - 24, `${t.mic} · ${fmt(d)} ${t.unit}`, 500, { size: 40, weight: 800 }) : mid(c, Math.min(X(d), 940), y0 - 24, `${t.mic} · ${fmt(d)} ${t.unit}`, 460, { size: 40, weight: 800 })), ` data-t="${d}"`)).join('');
  // the organ front: the scale starts at 40 dB, and says so
  const yb = 1232; const K = 23; const Y = (db) => yb - (db - 40) * K; s += box(c, 60, 510, 1080, yb - 500, CREAM, 16, ` stroke="${BRASS}" stroke-width="5"`) + [50, 60, 70].map((v) => line(c, [[170, Y(v)], [1116, Y(v)]], '#D9C79A', 3, ' stroke-dasharray="2 10"') + num(c, 92, Y(v) + 12, v, { size: 34, weight: 700, fill: SOFT })).join('') + num(c, 92, yb - 8, 40, { size: 34, weight: 700, fill: SOFT });
  s += pipe(c, P, 216, yb, 150, (level(DI.min).voice - 40) * K, '#D9CFAE', { a: 0.4 });
  s += span(0, 6).map((i) => breathe(P, pipe(c, P, 610 + i * 72, yb, 58, (NOISE - 40) * K, i % 2 ? '#7D9C97' : '#99B4AE', { cap: 10 }), i * 0.3)).join('') + line(c, [[170, Y(NOISE)], [1116, Y(NOISE)]], PLUM, 5, ' stroke-dasharray="16 9"');
  s += box(c, 60, yb, 1080, 26, `url(#${P}-br)`, 6) + one(c, 740, Y(NOISE) - 30, t.noise, 390, { size: 36, weight: 800 }) + num(c, 610, Y(NOISE) - 28, `${NOISE} dB`, { size: 38 });
  s += VS.map((d) => { const q = level(d); const y = Y(q.voice); return on([d], breathe(P, pipe(c, P, 216, yb, 150, (q.voice - 40) * K, VERM)) + many(c, [[[392, y], [440, y]], [[416, y + 4], [416, Y(NOISE) - 6]], [[392, Y(NOISE)], [440, Y(NOISE)]]], GREEN, 9) + num(c, 460, Math.min(y + 18, Y(NOISE) - 84), `${q.voice} dB`, { size: 52, fill: VERM }) + one(c, 640, Math.min(y + 14, Y(NOISE) - 88), t.voice, 260, { size: 42, weight: 800, fill: VERM }), ` data-voice="${q.voice}"`); }).join('');
  s += one(c, 740, 596, t.axis, 390, { size: 32, weight: 600, fill: SOFT });
  const y2 = 1288; s += card(c, 60, y2, 1080, 226, 14, WHITE) + VS.map((d) => { const m = level(d).margin; return on([d], num(c, 104, y2 + 126, m, { size: 124, fill: GREEN }) + slots(c, span(0, m - 1).map((i) => [670 + i * 21, y2 + 58, 48]), 11, GREEN, { v: 1 }), ` data-margin="${m}"`); }).join('') + one(c, 272, y2 + 76, t.margin, 370, { size: 46, weight: 800 }) + one(c, 272, y2 + 126, t.above, 380, { size: 36, weight: 600, fill: SOFT }) + one(c, 104, y2 + 192, t.rule, 1000, { size: 36, weight: 700 });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 3. the folded hour ────────────────────────────────────────────────────
export function reecoute(t, rtl, s0 = RE_DEF) {
  const c = ctx(rtl); const P = 'lp3'; const H = 1690; const css = [base(P)]; const on = toggler(P, css, s0, RE_OPT); const ALL = states(RE_OPT); let s = sheet(c, t, H, P);
  const x = 60; const y = 256; const w = 1080; const h = 330; const B = folded(c, x, y, w, h, 12, 46); s += B.s;
  // the passages of each family, spread over the hour; the same places in every state
  const PL = Object.fromEntries(RE_OPT.map((k, r) => [k, span(0, COUNT[k] - 1).map((i) => { const u = ((i + 0.5) / COUNT[k]) * (w - 70) + 22 + (((i * 37 + r * 53) % 23) - 11); return [x + u - 20, y + 46 + r * 58 + B.Z(u), 40]; })]));
  s += RE_OPT.map((k) => ring(c, PL[k], 24) + on(ALL.filter((q) => q[k]), glow(P, lit(c, PL[k], 24)), ` data-lit="${k}:${COUNT[k]}"`)).join('');
  s += span(0, 4).map((i) => num(c, x + (w * i) / 4 + (i === 0 ? 4 : i === 4 ? -4 : 0), 676, i * 15, { size: 36, anchor: i === 0 ? 'start' : i === 4 ? 'end' : 'middle', fill: SOFT })).join('') + one(c, x + 62, 674, t.min, 100, { size: 34, weight: 600, fill: SOFT });
  // five rows, like five registers to pull
  RE_OPT.forEach((k, i) => { const v = 712 + i * 104; const n = COUNT[k]; const yes = ALL.filter((q) => q[k]); const no = ALL.filter((q) => !q[k]);
    s += box(c, 60, v, 1080, 90, CREAM, 45, ` stroke="${BRASS}" stroke-width="4"`) + one(c, 176, v + 59, t.k[k], 370, { size: 44, weight: 800 });
    s += on(yes, badge(c, 'y', 110, v + 45, 31) + num(c, 910, v + 60, `${n} × ${EACH} = ${n * EACH}`, { size: 46, fill: VERM, anchor: 'end' }) + one(c, 928, v + 59, t.sec, 70, { size: 40, weight: 700 }) + lit(c, [[1040, v + 45, 60]], 24), ` data-row="${k}"`) + on(no, disc(c, 110, v + 45, 27, 'none', ` stroke="${EDGE}" stroke-width="5" stroke-dasharray="9 8"`) + one(c, 600, v + 58, t.none, 420, { size: 38, weight: 500, fill: SOFT }) + ring(c, [[1040, v + 45, 60]], 24)); });
  const y2 = 1252; s += card(c, 60, y2, 1080, 306, 14, WHITE);
  s += each(on, ALL, (q) => listen(q).sec, (v) => { const n = v / EACH; const pw = c.rtl ? (n % 100 >= 3 && n % 100 <= 10 ? t.pass[1] : n > 10 ? t.pass[2] : t.pass[0]) : n > 1 || (t.l === 'en' && n === 0) ? t.pass[1] : t.pass[0];
    return one(c, 104, y2 + 98, clock(t.l, v), 600, { size: c.rtl ? 58 : 70, weight: 800, fill: GREEN }) + num(c, 104 + 640, y2 + 98, n, { size: 70, fill: VERM }) + one(c, 850, y2 + 94, pw, 270, { size: 44, weight: 800 }) + (v ? box(c, 104, y2 + 214, Math.max(8, (v / (MEETING * 60)) * 992), 40, VERM, 6) : ''); }, (v) => ` data-sec="${v}"`);
  s += one(c, 104, y2 + 156, t.out, 520, { size: 40, weight: 700 }) + one(c, 744, y2 + 156, t.of, 380, { size: 38, weight: 600, fill: SOFT }) + box(c, 104, y2 + 214, 992, 40, 'none', 6, ` stroke="${PLUM}" stroke-width="4"`) + many(c, span(1, 11).map((i) => [[104 + (992 * i) / 12, y2 + 262], [104 + (992 * i) / 12, y2 + 274]]), PLUM, 4);
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 4. a line and its second ──────────────────────────────────────────────
export function source(t, rtl, k0 = SO_DEF) {
  const c = ctx(rtl); const P = 'lp4'; const H = 1690; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P); const y0 = 262; const bh = 176; const Yb = (i) => y0 + i * (bh + 18); const KIND = { garder: 'y', corriger: 'e', completer: 'p', supprimer: 'n' };
  // the book stands upright: time goes down, six panels swing left and right
  const bx = 758; const bw = 250; const by = 262; const h = 758; const pn = 6; const ph = h / pn; const dx = 34; const off = (v) => { const i = Math.min(pn - 1, Math.floor(v / ph)); const u = v / ph - i; return (i % 2 ? 1 - u : u) * dx; };
  s += span(0, pn - 1).map((i) => { const a = i % 2 ? dx : 0; const b = i % 2 ? 0 : dx; const q = (d) => [[bx + a + d, by + i * ph + d], [bx + bw + a + d, by + i * ph + d], [bx + bw + b + d, by + (i + 1) * ph + d], [bx + b + d, by + (i + 1) * ph + d]]; return poly(c, q(9), 'rgba(44,18,54,.14)') + poly(c, q(0), i % 2 ? FOLD : STRAW, ` stroke="${EDGE}" stroke-width="2.5" stroke-linejoin="round"`); }).join('');
  const YT = (m) => by + (m / 60) * h; const hits = SO_OPT.filter((k) => STAMP[k]); const free = (y, l, j) => !(j === 1 && hits.some((k) => Math.abs(YT(minuteOf(k)) - (y + l / 2)) < l / 2 + 34));
  s += cut(c, [0, 1, 2].flatMap((j) => words(17 + j * 29, 14, h - 14, 0.9).filter(([u, l]) => free(by + u, l, j)).map(([u, l]) => [bx + 46 + j * 78 + off(u + l / 2), by + u, l])), 17, { v: 1 });
  const hit = (k) => [bx + 124 + off(YT(minuteOf(k)) - by), YT(minuteOf(k))]; s += hits.map((k) => { const [x, y] = hit(k); return ring(c, [[x, y - 24, 48]], 26, { v: 1 }); }).join('');
  s += [0, 15, 30, 45, 60].map((m) => num(c, 1114, YT(m) + (m === 0 ? 26 : m === 60 ? 0 : 12), m, { size: 36, fill: SOFT, anchor: 'middle' }) + (m ? '' : one(c, 1134, YT(0) + 25, t.min, 66, { size: 32, weight: 600, fill: SOFT }))).join('');
  // the four lines of the draft
  SO_OPT.forEach((k, i) => { const y = Yb(i); const lines = (fill) => t.line[k].map((l, j) => one(c, 138, y + 74 + j * 54, l, 470, { size: 41, weight: 700, fill })).join(''); s += on(SO_OPT.filter((z) => z !== k), box(c, 60, y, 560, bh, '#D9EEEC', 12, ` stroke="#6FA7AA" stroke-width="3"`) + num(c, 86, y + 74, i + 1, { size: 38, fill: SOFT }) + lines(SOFT)) + on(k, card(c, 60, y, 560, bh, 12, WHITE) + num(c, 86, y + 74, i + 1, { size: 38, fill: VERM }) + lines(PLUM) + disc(c, 620, y + bh / 2, 15, BRASS, ` stroke="${BRASSD}" stroke-width="4"`), ` data-line="${i + 1}"`); });
  // the thread
  s += SO_OPT.map((k, i) => { const y = Yb(i) + bh / 2; const cur = (a, b, e, f) => { const d = (e - a) / 2; return `<path d="M${pt(c, [a, b])}C${pt(c, [a + d, b])} ${pt(c, [e - d, f])} ${pt(c, [e, f])}" fill="none" stroke="${VERM}" stroke-width="7" stroke-linecap="round"/><path class="${P}-mv" style="animation:${P}-th 3s linear infinite" d="M${pt(c, [a, b])}C${pt(c, [a + d, b])} ${pt(c, [e - d, f])} ${pt(c, [e, f])}" fill="none" stroke="#FFD9CC" stroke-width="3" stroke-linecap="round" stroke-dasharray="14 46"/>`; };
    if (!STAMP[k]) return on(k, `<path d="M${pt(c, [634, y])}C${pt(c, [690, y])} ${pt(c, [672, y + 60])} ${pt(c, [712, y + 76])}" fill="none" stroke="${VERM}" stroke-width="7" stroke-linecap="round"/>` + glow(P, disc(c, 738, y + 94, 27, 'none', ` stroke="${VERM}" stroke-width="6" stroke-dasharray="9 9"`)), ' data-to="none"');
    const [x, v] = hit(k); return on(k, cur(634, y, x - 22, v) + glow(P, lit(c, [[x, v - 24, 48]], 26, { v: 1 })) + box(c, x + 34, v - 30, 138, 60, CREAM, 10, ` stroke="${VERM}" stroke-width="4"`) + num(c, x + 103, v + 15, STAMP[k], { size: 42, anchor: 'middle', fill: VERM }), ` data-to="${STAMP[k]}"`); }).join('');
  // what the reviewer hears, then what the reviewer decides
  const y2 = 1072; s += card(c, 60, y2, 1080, 228, 14, WHITE) + SO_OPT.map((k) => on(k, one(c, 104, y2 + 62, STAMP[k] ? t.heard : t.nothing, 420, { size: 38, weight: 700, fill: SOFT }) + (STAMP[k] ? num(c, 104 + (c.rtl ? 200 : t.l === 'en' ? 186 : 246), y2 + 63, STAMP[k], { size: 42, fill: VERM }) : '') + t.quote[k].map((l, j) => one(c, 104, y2 + 128 + j * 56, l, 1000, { size: 45, weight: 700 })).join(''), ` data-hear="${k}"`)).join('');
  const y3 = 1338; s += box(c, 60, y3, 620, 210, STRAW, 14, ` stroke="${EDGE}" stroke-width="4"`) + SO_OPT.map((k) => on(k, badge(c, KIND[VERDICT[k]], 158, y3 + 105, 56) + one(c, 246, y3 + 128, t.dec[k], 420, { size: 66, weight: 800, fill: { y: GREEN, e: '#8A4B00', p: PLUM, n: VERM }[KIND[VERDICT[k]]] }), ` data-dec="${VERDICT[k]}"`)).join('');
  s += card(c, 706, y3, 434, 210) + num(c, 736, y3 + 92, SIGNABLE, { size: 80, fill: GREEN }) + one(c, 800, y3 + 66, t.count[0], 330, { size: 38, weight: 800 }) + one(c, 800, y3 + 106, t.count[1], 330, { size: 32, weight: 600, fill: SOFT }) + SO_OPT.map((k, i) => badge(c, KIND[VERDICT[k]], 768 + i * 100, y3 + 160, 26)).join('') + SO_OPT.map((k, i) => on(k, disc(c, 768 + i * 100, y3 + 160, 37, 'none', ` stroke="${PLUM}" stroke-width="4" stroke-dasharray="7 6"`))).join('');
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 5. three niches ───────────────────────────────────────────────────────
export function jours(t, rtl, v0 = JO.def) {
  const c = ctx(rtl); const P = 'lp5'; const H = 1630; const css = [base(P)]; const VS = span(JO.min, JO.max, JO.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P); const NX = [60, 430, 800]; const nw = 340; const y0 = 264; const yf = 800;
  const arch = (x, w, y, b) => { const X = c.RX(x, w); return `M${X} ${b}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${b}Z`; };
  s += box(c, 40, yf, 1120, 30, `url(#${P}-br)`, 8);
  THINGS.forEach((k, i) => { const x = NX[i]; const m = x + nw / 2; const good = VS.filter((v) => kept(v).ok[k]); const bad = VS.filter((v) => !kept(v).ok[k]);
    s += `<path d="${arch(x, nw, y0, yf)}" fill="${[VERM, GREEN, PLUM][i]}"/><path d="${arch(x + 14, nw - 28, y0 + 14, yf)}" fill="${BRASS}"/><path d="${arch(x + 22, nw - 44, y0 + 22, yf)}" fill="${CREAM}"/>` + disc(c, m, y0 + 6, 19, `url(#${P}-br)`, ` stroke="${BRASSD}" stroke-width="3"`);
    const draw = {
      audio: () => folded(c, m - 118, 520, 236, 150, 6, 26).s + cut(c, [0, 1, 2].flatMap((r) => words(r * 13 + 3, 12, 224, 0.7).map(([u, l]) => [m - 118 + u, 556 + r * 40 + zig(6, 236, 26)(u + l / 2), l])), 14) + box(c, m - 128, 716, 256, 18, BRASSD, 6),
      texte: () => box(c, m - 88, 470, 190, 270, '#E9DFC4', 4, ` stroke="${EDGE}" stroke-width="2"`) + box(c, m - 102, 456, 190, 270, WHITE, 4, ` stroke="${EDGE}" stroke-width="3"`) + slots(c, span(0, 9).map((r) => [m - 84, 484 + r * 24, 154 - ((r * 41) % 60)]), 8, '#7E6A85'),
      compte: () => box(c, m - 96, 480, 192, 244, WHITE, 6, ` stroke="${BRASS}" stroke-width="12"`) + slots(c, span(0, 2).map((r) => [m - 34, 530 + r * 38, 100]), 10, PLUM) + span(0, 2).map((r) => tick(c, m - 60, 530 + r * 38, 9, GREEN, 6)).join('') + disc(c, m + 46, 672, 30, VERM, ` stroke="${BRASS}" stroke-width="5"`) + tick(c, m + 46, 672, 12, WHITE, 6),
    }[k];
    s += on(good, draw() + badge(c, 'y', m, 392, 30), ` data-ok="${k}"`) + (bad.length ? on(bad, box(c, m - 104, 468, 208, 262, 'none', 10, ` stroke="${SOFT}" stroke-width="5" stroke-dasharray="12 12"`) + badge(c, 'n', m, 600, 44), ` data-no="${k}"`) : '');
    s += mid(c, m, 884, t.name[k], nw + 16, { size: 39, weight: 800 }) + on(good, mid(c, m, 932, t.yes, nw, { size: 38, weight: 700, fill: GREEN })) + (bad.length ? on(bad, mid(c, m, 932, t.no, nw, { size: 38, weight: 700, fill: VERM })) : ''); });
  // one year of card: a long slot per object, as long as it is kept
  const x0 = 108; const X = (v) => x0 + (v / JO.max) * 984; const ry = 984; s += strip(c, 60, ry, 1080, 216, 5) + THINGS.map((k, i) => { const end = [DEL_AUDIO, DEL_TEXT, JO.max][i]; return slots(c, [[X(0) - 9, ry + 56 + i * 52, X(end) - X(0) + 18]], 30, [VERM, GREEN, PLUM][i]) + (i < 2 ? num(c, X(end) + 30, ry + 69 + i * 52, end, { size: 38, fill: [VERM, GREEN][i] }) : ''); }).join('');
  s += VS.map((v) => on([v], line(c, [[X(v), ry - 16], [X(v), ry + 226]], '#F1CF7C', 13) + line(c, [[X(v), ry - 16], [X(v), ry + 226]], BRASSD, 4) + disc(c, X(v), ry - 22, 15, BRASS, ` stroke="${BRASSD}" stroke-width="4"`), ` data-t="${v}"`)).join('');
  s += num(c, X(0), ry + 262, 0, { size: 34, fill: SOFT, anchor: 'middle' }) + num(c, X(JO.max), ry + 262, JO.max, { size: 34, fill: SOFT, anchor: 'middle' });
  const y2 = 1296; s += card(c, 60, y2, 1080, 196, 14, WHITE) + one(c, 104, y2 + 122, t.day, 180, { size: 52, weight: 800 }) + VS.map((v) => on([v], num(c, c.rtl ? 246 : 232, y2 + 128, v, { size: 92, fill: VERM }))).join('') + line(c, [[470, y2 + 36], [470, y2 + 160]], BRASS, 4);
  s += each(on, VS, (v) => kept(v).n, (n) => num(c, 506, y2 + 134, n, { size: 110, fill: GREEN }) + one(c, 596, y2 + 84, t.out[n > 1 ? 1 : 0], 520, { size: 42, weight: 800 }), (n) => ` data-n="${n}"`) + one(c, 596, y2 + 138, t.of, 300, { size: 40, weight: 600, fill: SOFT });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const W3 = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const slide = (k, R) => (l) => { const q = W3(l)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const motControls = choice('mot', MO_OPT, MO_DEF);
export const distanceControls = slide('distance', DI);
export const reecouteControls = (l) => { const q = W3(l).reecoute; return { type: 'toggles', label: q.label, options: RE_OPT.map((v) => ({ value: v, label: q.options[v], on: RE_DEF[v] })), readout: q.say }; };
export const sourceControls = choice('source', SO_OPT, SO_DEF);
export const joursControls = slide('jours', JO);
