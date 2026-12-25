// Bespoke animated figures for the 2027 post "Plateforme d'examen en ligne" (the exam also examines its questions).
// One world: the optician's test room. A lit wall chart with rows of rings that have one gap (top, right, bottom or left: four options,
// one is right), the two-colour test, half red and half green, round trial lenses with a thin rim and a small tab, a brass rail.
//  coverArt():     the cover; the lit chart, a lens on its rail and the two-colour test, on the far side of the title.
//  lentilles():    reader-driven choice (data-choice: a question): three trial lenses, one per group; the ring is sharp or blurred.
//  hasard():       reader-driven range (data-v, questions): the chart fills line by line; a thousand people who tick at random.
//  tirage():       reader-driven range (data-v, position 1 to 8): two charts side by side, a lens around each shared question.
//  coupure():      reader-driven choice (data-choice: how answers are saved): a 60-minute rail with a missing piece, then the sheet.
//  reclamations(): reader-driven toggles (data-t-...: five things kept): the lens case and six complaint cards.
// A state never relies on colour alone: a sign, a shape or a word goes with it. Coordinates are logical and mirrored for Arabic (time
// then runs right to left); numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG
// sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. Blur is drawn with offset
// translucent rings, never with a filter.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, pct, signed, LE_OPT, LE_DEF, GROUP, VERDICT, shares, HA, luck, rate, pass, TI, BANK, PAPER, common, bankLine, CO_OPT, CO_DEF, LONG, PACE, CUT, BACK, ASKED, MIN, cutOf, sum, RE_OPT, RE_DEF, CLAIMS, NEEDS, answer,
} from './salle-optique-strings.mjs';

export const STRINGS = DRAWN;

const MINT = '#D5EBE0'; const MINTD = '#BBDCCD'; const CHART = '#FFFDF6'; const RING = '#14171B'; const RED = '#CE2418'; const GREEN = '#0B7A41'; const BRASS = '#C49A48'; const BRASSD = '#6B4C16'; const INK = '#0C3049'; const SOFT = '#3A5B6E'; const PALE = '#B9CCC6'; const WHITE = '#FFFFFF';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and equations keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[${sel}="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => {
  if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; const all = 2 ** opts.length; const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o));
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
const hoop = (c, x, y, r, col, w, extra = '') => disc(c, x, y, r, 'none', ` stroke="${col}" stroke-width="${r1(w)}"${extra}`);
const many = (c, segs, col, w = 3, extra = '') => (segs.length ? `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>` : '');
const line = (c, pts, col, w = 4, extra = '') => many(c, [pts], col, w, extra);
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
// rows of round dots, drawn as short dashes of zero length: [x, y, how many], one path
const dots = (c, L, pitch, d, col) => (L.length ? `<path d="${L.map(([x, y, n]) => `M${r1(c.X(x))} ${r1(y)}h${r1((c.rtl ? -1 : 1) * ((n - 1) * pitch + 0.1))}`).join('')}" fill="none" stroke="${col}" stroke-width="${d}" stroke-linecap="round" stroke-dasharray="0 ${pitch}"/>` : '');

// THE RING IS THE QUESTION. Outer diameter d, stroke and gap d/5 with parallel sides, gap to the right, bottom, left or top (0 to 3):
// one path for a whole row
const rings = (c, L, d, col = RING, extra = '') => { if (!L.length) return ''; const R = r1(d / 2); const r = r1(d * 0.3); const g = r1(d / 5); const h = r1(d * 0.207); const o = [d * 0.49, d * 0.1];
  const seg = [[o[0], o[1], `a${R} ${R} 0 1 1 0-${g}h-${h}a${r} ${r} 0 1 0 0 ${g}z`], [-o[1], o[0], `a${R} ${R} 0 1 1 ${g} 0v-${h}a${r} ${r} 0 1 0-${g} 0z`], [-o[0], -o[1], `a${R} ${R} 0 1 1 0 ${g}h${h}a${r} ${r} 0 1 0 0-${g}z`], [o[1], -o[0], `a${R} ${R} 0 1 1-${g} 0v${h}a${r} ${r} 0 1 0 ${g} 0z`]];
  return `<path d="${L.map(([x, y, k]) => `M${r1(c.X(x) + seg[k][0])} ${r1(y + seg[k][1])}${seg[k][2]}`).join('')}" fill="${col}"${extra}/>`; };
const gapOf = (i, seed = 0) => (((i + seed) * 7 + Math.floor((i + seed) / 3) * 5 + ((i * i) % 11)) % 4);
// a ring out of focus: the same ring drawn a few times around its place
const blurred = (c, x, y, d, k, e) => (e < 1.5 ? rings(c, [[x, y, k]], d) : [[1, 9, 0], [0.55, 6, 0.4]].flatMap(([f, n, w]) => span(0, n - 1).map((i) => rings(c, [[x + e * f * Math.cos((i * 2 * Math.PI) / n + w), y + e * f * Math.sin((i * 2 * Math.PI) / n + w), k]], d, RING, ' fill-opacity=".1"'))).join('') + rings(c, [[x, y, k]], d, RING, ` fill-opacity="${r1(Math.max(0.1, 0.9 - e / 28))}"`));

// ── brass, glass, light ───────────────────────────────────────────────────
const defs = (P) => `<defs><linearGradient id="${P}-br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6524"/><stop offset=".28" stop-color="#FFF2C4"/><stop offset=".6" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASSD}"/></linearGradient><radialGradient id="${P}-li" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="${CHART}"/><stop offset="1" stop-color="#F3EDD9"/></radialGradient><linearGradient id="${P}-gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#7FB8C9" stop-opacity=".22"/></linearGradient></defs>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-pl{0%,100%{opacity:.8}50%{opacity:1}}@keyframes ${P}-sw{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}@keyframes ${P}-sl{0%,100%{transform:translate(-7px,0)}50%{transform:translate(7px,0)}}`;
const glow = (P, inner, d = 0) => mv(P, `pl 2.6s ease-in-out ${d}s infinite`, inner);
const swing = (P, inner, d = 0) => mv(P, `sw 4.2s ease-in-out ${d}s infinite`, inner, 'transform-box:fill-box;transform-origin:50% 0');
const slide = (P, inner, d = 0) => mv(P, `sl 5s ease-in-out ${d}s infinite`, inner);
const rail = (c, P, x, y, w, h = 20, ends = true) => box(c, x, y + 7, w, h, 'rgba(12,48,73,.16)', h / 2) + box(c, x, y, w, h, `url(#${P}-br)`, h / 2) + (ends ? disc(c, x, y + h / 2, h * 0.85, `url(#${P}-br)`, ` stroke="${BRASSD}" stroke-width="2"`) + disc(c, x + w, y + h / 2, h * 0.85, `url(#${P}-br)`, ` stroke="${BRASSD}" stroke-width="2"`) : '');
// a lit chart: a thin dark frame, a warm white face, a halo on the wall
const chart = (c, P, x, y, w, h) => box(c, x - 22, y - 22, w + 44, h + 44, WHITE, 34, ' fill-opacity=".35"') + box(c, x - 10, y - 10, w + 20, h + 20, WHITE, 22, ' fill-opacity=".55"') + box(c, x, y, w, h, INK, 14) + box(c, x + 9, y + 9, w - 18, h - 18, `url(#${P}-li)`, 7);
// a trial lens: glass, thin rim, a small tab on top with its number
const lens = (c, P, x, y, r, o = {}) => { const t = r * 0.34; const col = o.rim || BRASSD; return box(c, x - t / 2, y - r - t * 1.05, t, t * 1.25, `url(#${P}-br)`, 6, ` stroke="${BRASSD}" stroke-width="2"`) + disc(c, x + 3, y + 8, r, 'rgba(12,48,73,.14)') + disc(c, x, y, r, o.fill || `url(#${P}-li)`) + (o.inner || '') + disc(c, x, y, r, `url(#${P}-gl)`) + hoop(c, x, y, r, col, Math.max(5, r * 0.07)) + hoop(c, x, y, r - Math.max(4, r * 0.05), '#F4DFA0', 2.5); };
// the two-colour test: one half red, one half green, a ring in each
const twotone = (c, x, y, w, h) => box(c, x - 6, y - 6, w + 12, h + 12, INK, 12) + box(c, x, y, w / 2, h, '#E8392B', 4) + box(c, x + w / 2, y, w / 2, h, '#17A35A', 4) + rings(c, [[x + w / 4, y + h / 2, 0], [x + (w * 3) / 4, y + h / 2, 3]], Math.min(w / 2, h) * 0.62);
// round signs: right, wrong, question
const badge = (c, kind, x, y, r) => disc(c, x, y, r, { y: GREEN, n: RED, q: WHITE, e: INK }[kind], ` stroke="${kind === 'q' ? RED : WHITE}" stroke-width="${r1(r * 0.14)}"`) + (kind === 'y' ? tick(c, x, y, r * 0.42, WHITE, r * 0.2) : kind === 'n' ? cross(c, x, y, r * 0.34, WHITE, r * 0.2) : kind === 'q' ? text(c, r1(x), r1(y + r * 0.42), c.rtl ? '؟' : '?', { size: r1(r * 1.25), weight: 800, fill: RED, anchor: 'middle' }) : many(c, [[[x - r * 0.42, y - r * 0.18], [x + r * 0.42, y - r * 0.18]], [[x - r * 0.42, y + r * 0.2], [x + r * 0.1, y + r * 0.2]]], WHITE, r * 0.18));
// the page: a pale mint wall, a darker dado, the title, the two-colour test as a signature
const sheet = (c, t, H, P) => open(H, t.title, t.alt) + defs(P) + box(c, 0, 0, 1200, H, MINT) + box(c, 0, 0, 1200, 26, MINTD) + many(c, span(1, 7).map((i) => [[i * 150, 26], [i * 150, H - 92]]), MINTD, 2) + box(c, 0, 26, 1200, 4, WHITE) + one(c, 60, 114, t.title, 900, { size: 56, weight: 800 }) + one(c, 60, 166, t.header, 930, { size: 35, fill: SOFT, weight: 600 }) + twotone(c, 1000, 68, 140, 70);
const foot = (c, P, H, note) => box(c, 0, H - 92, 1200, 92, INK) + box(c, 0, H - 98, 1200, 10, `url(#${P}-br)`) + one(c, 60, H - 32, note, 1080, { size: 34, weight: 600, fill: WHITE });
const card = (c, x, y, w, h, r = 16, fill = WHITE) => box(c, x + 3, y + 9, w, h, 'rgba(12,48,73,.13)', r) + box(c, x, y, w, h, fill, r);
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'so0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(c, 0, 0, 1200, H, MINT) + many(c, span(1, 7).map((i) => [[i * 150, 0], [i * 150, 590]]), MINTD, 2) + box(c, 0, 590, 1200, 80, MINTD) + box(c, 0, 588, 1200, 5, WHITE);
  // the lit chart, on the far side of the title
  s += chart(c, P, 800, 40, 340, 424);
  const rows = [[2, 112, 124], [3, 76, 232], [4, 54, 312], [5, 40, 370], [7, 26, 412], [9, 16, 440]]; let i = 0;
  s += rows.map(([n, d, y]) => { const pitch = 296 / n; const L = span(0, n - 1).map((j) => { i += 1; return [822 + pitch * (j + 0.5), y - 4, gapOf(i, 2)]; }); return rings(c, L, d); }).join('');
  s += rail(c, P, 790, 540, 360, 16) + slide(P, lens(c, P, 900, 548, 58, { fill: CHART, inner: rings(c, [[900, 548, 3]], 68) }));
  s += twotone(c, 1016, 512, 128, 64);
  s += one(c, 60, 104, t.eyebrow, 690, { size: 32, weight: 700, fill: GREEN });
  t.title.forEach((l, k) => { s += one(c, 56, (t.title.length > 2 ? 212 : 246) + k * 108, l, 730, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 508, t.subtitle[0], 700, { size: 40, weight: 700 }) + one(c, 60, 558, t.subtitle[1], 700, { size: 40, weight: 700, fill: RED }) + one(c, 60, 642, 'symloop.com', 300, { size: 32, weight: 700, fill: INK });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. three lenses for one question ──────────────────────────────────────
export function lentilles(t, rtl, k0 = LE_DEF) {
  const c = ctx(rtl); const P = 'so1'; const H = 1700; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P);
  // four brass plates: which question is under the lens
  LE_OPT.forEach((k, i) => { const x = 60 + i * 276; const n = k.slice(1); const lab = (fill) => one(c, x + 20, 270, t.q, 160, { size: 34, weight: 700, fill }) + num(c, x + 234, 271, n, { size: 42, fill, anchor: 'end' }); s += box(c, x, 216, 252, 82, MINTD, 14) + on(LE_OPT.filter((z) => z !== k), lab(SOFT)) + on(k, box(c, x, 216, 252, 82, INK, 14) + lab(WHITE) + box(c, x + 24, 306, 204, 8, RED, 4), ` data-q="${n}"`); });
  s += rail(c, P, 70, 352, 1060, 22); const CX = [226, 600, 974]; const R = 158; const cy = 588; const D = 216;
  CX.forEach((x, j) => { s += lens(c, P, x, cy, R) + LE_OPT.map((k, i) => { const p = shares(k).p[j]; return on(k, swing(P, blurred(c, x, cy, D, (i * 3 + 3) % 4, (1 - p / 100) * 46), j * 0.4) + num(c, x, 926, pct(t.l, p), { size: 72, anchor: 'middle' }) + mid(c, x, 978, `${shares(k).n[j]} ${t.of} ${GROUP}`, 330, { size: 38, weight: 600, fill: SOFT }), ` data-share="${j}:${p}"`); }).join('') + mid(c, x, 798, t.who[j][0], 350, { size: 38, weight: 800 }) + mid(c, x, 842, t.who[j][1], 350, { size: 36, weight: 600, fill: SOFT }); });
  // the difference: a lens slides on a rail from -100 to +100
  const y1 = 1010; s += card(c, 60, y1, 1080, 232); const X = (v) => 786 + v * 2.9;
  s += one(c, 96, y1 + 146, t.gap[0], 380, { size: 38, weight: 800 }) + one(c, 96, y1 + 190, t.gap[1], 380, { size: 35, weight: 600, fill: SOFT }) + rail(c, P, X(-100), y1 + 92, 580, 14) + line(c, [[X(0), y1 + 62], [X(0), y1 + 138]], INK, 5) + [-100, 0, 100].map((v) => num(c, X(v), y1 + 172, v === 0 ? '0' : signed(t.l, v), { size: 34, weight: 700, fill: SOFT, anchor: 'middle' })).join('') + mid(c, X(-72), y1 + 212, t.ends[0], 240, { size: 34, weight: 700, fill: RED }) + mid(c, X(72), y1 + 212, t.ends[1], 240, { size: 34, weight: 700, fill: GREEN });
  s += LE_OPT.map((k) => { const g = shares(k).gap; return on(k, num(c, 96, y1 + 98, signed(t.l, g), { size: 80, fill: g < -5 ? RED : g > 20 ? GREEN : INK }) + lens(c, P, X(g), y1 + 99, 31, { fill: WHITE, inner: rings(c, [[X(g), y1 + 99, 3]], 36) }), ` data-gap="${g}"`); }).join('');
  // the decision
  const y2 = 1282; s += card(c, 60, y2, 1080, 270); const KIND = { garder: 'y', corrige: 'n', depart: 'e', reecrire: 'q' };
  s += LE_OPT.map((k) => { const v = KIND[VERDICT[k]]; return on(k, badge(c, v, 164, y2 + 136, 62) + one(c, 262, y2 + 96, t.dec[k][0], 850, { size: 62, weight: 800, fill: { y: GREEN, n: RED, q: RED, e: INK }[v] }) + one(c, 262, y2 + 162, t.dec[k][1], 850, { size: 40, weight: 600 }) + one(c, 262, y2 + 214, t.dec[k][2], 850, { size: 40, weight: 600 }), ` data-dec="${VERDICT[k]}"`); }).join('');
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 2. passing by luck ────────────────────────────────────────────────────
export function hasard(t, rtl, v0 = HA.def) {
  const c = ctx(rtl); const P = 'so2'; const H = 1700; const css = [base(P)]; const VS = span(HA.min, HA.max, HA.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P);
  // the chart: ten lines of four rings, smaller and smaller
  const DS = [90, 83, 76, 69, 62, 56, 50, 44, 38, 33]; const y0 = 226; const ch = 1010; s += chart(c, P, 60, y0, 540, ch); let y = y0 + 34;
  s += DS.map((d, i) => { const cy = y + d / 2; y += d + 37.6; const pitch = d * 1.13; const x0 = 276 - pitch * 1.5; const L = span(0, 3).map((j) => [x0 + j * pitch, cy, gapOf(i * 4 + j)]); const n = (i + 1) * 4; const yes = VS.filter((v) => v >= n); return on(VS.filter((v) => v < n), dots(c, [[x0, cy, 4]], pitch, 12, PALE)) + on(yes, rings(c, L, d) + num(c, 560, cy + 13, n, { size: 36, anchor: 'end', fill: SOFT }), ` data-row="${n}"`); }).join('');
  s += VS.map((n, i) => { const cy = y0 + 34 + DS.slice(0, i).reduce((a, d) => a + d + 37.6, 0) + DS[i] / 2; return on([n], glow(P, box(c, 490, cy - 29, 84, 58, 'none', 12, ` stroke="${RED}" stroke-width="5"`)), ` data-n="${n}"`); }).join('');
  // a thousand people
  const px = 640; s += card(c, px, y0, 500, ch, 16) + one(c, px + 34, y0 + 66, t.people, 440, { size: 44, weight: 800 }) + one(c, px + 34, y0 + 114, t.random, 440, { size: 36, weight: 600, fill: SOFT }); const gx = px + 42; const gy = y0 + 156; const pw = 17.3; const ph = 21; s += dots(c, span(0, 39).map((r) => [gx, gy + r * ph, 25]), pw, 8, PALE);
  s += VS.map((n) => { const k = pass(n).k; const full = Math.floor(k / 25); const L = [...span(0, full - 1).map((r) => [gx, gy + r * ph, 25]), ...(k % 25 ? [[gx, gy + full * ph, k % 25]] : [])]; return on([n], k ? dots(c, L, pw, 16, RED) : hoop(c, gx, gy, 11, RED, 4, ' stroke-dasharray="5 5"'), ` data-people="${k}"`); }).join('');
  // the numbers
  const y1 = 1276; s += card(c, 60, y1, 400, 210) + VS.map((n) => on([n], num(c, 96, y1 + 104, pass(n).need, { size: 88 }) + num(c, c.rtl || n / 2 > 9 ? 214 : 164, y1 + 102, c.rtl ? `${n} /` : `/ ${n}`, { size: 50, fill: SOFT }), ` data-need="${pass(n).need}"`)).join('') + one(c, 96, y1 + 146, t.need[0], 350, { size: 34, weight: 700 }) + one(c, 96, y1 + 186, t.need[1], 350, { size: 32, weight: 600, fill: SOFT });
  s += card(c, 486, y1, 654, 210) + VS.map((n) => { const q = pass(n); return on([n], num(c, 522, y1 + 106, pct(t.l, q.rate), { size: 82, fill: RED }) + (q.k ? num(c, 522, y1 + 178, q.k, { size: 50 }) : one(c, 522, y1 + 176, `${t.less} 1`, 210, { size: 38, weight: 800 })) + one(c, q.k ? 626 : 522 + (c.rtl ? 172 : 216), y1 + 176, t.per[s2(t.l, q.k || 1, 0, 1)], 480, { size: 38, weight: 600, fill: SOFT }), ` data-rate="${q.rate}"`); }).join('') + one(c, 810, y1 + 64, t.admitted[0], 320, { size: 32, weight: 700 }) + one(c, 810, y1 + 104, t.admitted[1], 330, { size: 32, weight: 600, fill: SOFT });
  s += one(c, 60, 1560, t.tf, 700, { size: 40, weight: 700 }) + num(c, c.rtl ? 478 : t.l === 'fr' ? 594 : 590, 1561, pct(t.l, rate(luck(20, 1 / 2))), { size: 46, fill: RED });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 3. two papers ─────────────────────────────────────────────────────────
export function tirage(t, rtl, v0 = TI.def) {
  const c = ctx(rtl); const P = 'so3'; const H = 1690; const css = [base(P)]; const VS = span(TI.min, TI.max, TI.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P);
  s += rail(c, P, 70, 216, 1060, 18) + many(c, [160, 470, 730, 1040].map((x) => [[x, 230], [x, 292]]), BRASSD, 5); const y0 = 286; const cw = 520; const ch = 716;
  s += chart(c, P, 60, y0, cw, ch) + chart(c, P, 620, y0, cw, ch) + one(c, 96, y0 + 66, t.a, 400, { size: 42, weight: 800 }) + one(c, 656, y0 + 66, t.b, 400, { size: 42, weight: 800 });
  const at = (i, k) => [(k ? 620 : 60) + 80 + (i % 4) * 120, y0 + 150 + Math.floor(i / 4) * 122]; const ORDER = [6, 13, 0, 11, 17, 3, 8, 14, 5, 18, 1, 10, 7, 16, 12, 2, 19, 4, 9, 15];
  const ga = (i) => gapOf(i, 5); const gb = (i) => (gapOf(i, 5) + 1 + (i % 3)) % 4;
  s += rings(c, span(0, 19).map((i) => [...at(i, 0), ga(i)]), 66);
  // the second paper: each question becomes the same one when the bank gets small
  ORDER.forEach((i, r) => { const yes = VS.filter((v) => common(v).k > r); const no = VS.filter((v) => common(v).k <= r); const u = [0, 1].map((k) => at(i, k)); s += on(no, rings(c, [[...u[1], gb(i)]], 66)) + on(yes, rings(c, [[...u[1], ga(i)]], 66) + `<path d="${u.map(([x, y]) => `M${r1(c.X(x) - 50)} ${y}a50 50 0 1 1 100 0a50 50 0 1 1-100 0M${r1(c.X(x))} ${y - 50}v-12`).join('')}" fill="${GREEN}" fill-opacity=".1" stroke="${GREEN}" stroke-width="9"/>`, ` data-same="${i}"`); });
  // the bank, dot by dot
  const y1 = 1038; s += card(c, 60, y1, 1080, 306) + dots(c, span(0, 9).map((r) => [92, y1 + 100 + r * 20.4, 40]), 26, 6, PALE);
  s += VS.map((v) => { const N = BANK[v - 1]; const full = Math.floor(N / 40); const L = [...span(0, full - 1).map((r) => [92, y1 + 100 + r * 20.4, 40]), ...(N % 40 ? [[92, y1 + 100 + full * 20.4, N % 40]] : [])]; return on([v], one(c, 92, y1 + 62, bankLine(t.l, N), 900, { size: 44, weight: 800 }) + dots(c, L, 26, 13, INK), ` data-bank="${N}"`); }).join('');
  const y2 = 1382; s += card(c, 60, y2, 1080, 176) + VS.map((v) => { const { N, k } = common(v); return on([v], num(c, 92, y2 + 126, k, { size: 116, fill: GREEN }) + one(c, 260, y2 + 80, t.shared[s2(t.l, k, 0, 1)], 420, { size: 42, weight: 800 }) + num(c, 1108, y2 + 108, `${PAPER} × ${PAPER} ÷ ${N} = ${k}`, { size: 46, anchor: 'end' }), ` data-common="${k}"`); }).join('') + one(c, 260, y2 + 130, t.avg, 420, { size: 37, weight: 600, fill: SOFT });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 4. the missing piece of rail ──────────────────────────────────────────
export function coupure(t, rtl, k0 = CO_DEF) {
  const c = ctx(rtl); const P = 'so4'; const H = 1740; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P); const X = (m) => 90 + (m * 1020) / LONG;
  s += CO_OPT.map((k, i) => on(k, box(c, 60, 212, 1080, 84, INK, 14) + num(c, 92, 269, i + 1, { size: 44, fill: '#F4DFA0' }) + one(c, 144, 268, t.way[k], 960, { size: 42, weight: 700, fill: WHITE }), ` data-way="${i + 1}"`)).join('');
  // the hour: a brass rail, one piece missing
  const ry = 520; s += card(c, 60, 326, 1080, 416) + box(c, X(CUT), 346, X(BACK) - X(CUT), 262, '#F8DAD5', 10) + rail(c, P, X(0), ry, X(CUT) - X(0) - 4, 24, false) + rail(c, P, X(BACK) + 4, ry, X(LONG) - X(BACK) - 4, 24, false) + [[CUT, -1], [BACK, 1]].map(([m, d]) => line(c, [[X(m) + d * 4, ry - 12], [X(m) - d * 5, ry], [X(m) + d * 6, ry + 12], [X(m) - d * 4, ry + 24], [X(m) + d * 4, ry + 36]], RED, 5)).join('');
  s += many(c, span(0, 4).map((i) => [[X(i * 150), ry + 40], [X(i * 150), ry + 54]]), INK, 4) + span(0, 4).map((i) => num(c, X(i * 150), ry + 92, i * 15, { size: 36, anchor: 'middle', fill: SOFT })).join('') + one(c, X(LONG) - 50, ry + 140, t.min, 90, { size: 34, weight: 600, fill: SOFT }) + mid(c, (X(CUT) + X(BACK)) / 2, ry + 142, `${t.cut} · ${MIN.lost} ${t.min}`, 320, { size: 38, weight: 800, fill: RED });
  // the answers, one every 1.4 minutes, on two rows
  const put = (m, i) => [X(m), i % 2 ? 392 : 456, gapOf(i, 1)]; const before = span(1, Math.floor(CUT / PACE)); const T = (L) => many(c, L.map(([x, y]) => [[x, y + 27], [x, ry - 4]]), PALE, 3);
  s += CO_OPT.map((k) => { const q = cutOf(k); const kept = before.filter((i) => i <= q.kept).map((i) => put(i * PACE, i)); const lost = before.filter((i) => i > q.kept).map((i) => put(i * PACE, i)); const wait = span(q.done + 1, q.done + q.during).map((i) => put(i * PACE, i)); const start = k === 'appareil' ? 0 : BACK; const after = k === 'appareil' ? span(q.done + q.during + 1, ASKED).map((i) => put(i * PACE, i)) : span(1, q.after).map((j) => put(start + j * PACE, j));
    return on(k, T([...kept, ...lost, ...wait, ...after]) + rings(c, [...kept, ...after], 44) + rings(c, lost, 44, '#8B9AA3') + many(c, lost.map(([x, y]) => [[x - 20, y + 20], [x + 20, y - 20]]), RED, 6) + (wait.length ? rings(c, wait, 44, GREEN) + many(c, wait.map(([x, y]) => [[x, y - 26], [x, y - 34]]), GREEN, 9) : ''), ` data-rail="${kept.length}:${lost.length}:${wait.length}:${after.length}"`); }).join('');
  s += rings(c, [[92, ry + 184, 0]], 34) + one(c, 120, ry + 196, t.leg.ok, 130, { size: 32, weight: 600 }) + on(['fin', 'page'], rings(c, [[282, ry + 184, 0]], 34, '#8B9AA3') + line(c, [[266, ry + 200], [298, ry + 168]], RED, 5) + one(c, 312, ry + 196, t.leg.no, 140, { size: 32, weight: 600 })) + on('appareil', rings(c, [[282, ry + 184, 0]], 34, GREEN) + line(c, [[282, ry + 163], [282, ry + 158]], GREEN, 8) + one(c, 312, ry + 196, t.leg.wait, 220, { size: 32, weight: 600 }));
  // the sheet: four pages of ten questions
  const y1 = 808; s += chart(c, P, 60, y1, 1080, 476) + one(c, 100, y1 + 70, t.sheet, 700, { size: 42, weight: 800 }) + span(0, 3).map((r) => num(c, 1106, y1 + 152 + r * 88, `${r * 10 + 1}–${r * 10 + 10}`, { size: 34, weight: 700, fill: SOFT, anchor: 'end' })).join('');
  const cell = (i) => [140 + (i % 10) * 88, y1 + 140 + Math.floor(i / 10) * 88]; s += each(on, CO_OPT, (k) => cutOf(k).total, (n) => rings(c, span(0, n - 1).map((i) => [...cell(i), gapOf(i, 1)]), 62) + (n < ASKED ? many(c, span(n, ASKED - 1).map((i) => { const [x, y] = cell(i); return [[x - 13, y], [x + 13, y]]; }), PALE, 8) : ''), (n) => ` data-sheet="${n}"`);
  const y2 = 1326; s += card(c, 60, y2, 1080, 162) + CO_OPT.map((k) => on(k, num(c, 92, y2 + 118, cutOf(k).total, { size: 108, fill: GREEN }) + num(c, 1108, y2 + 100, sum(k), { size: 50, anchor: 'end' }), ` data-total="${cutOf(k).total}"`)).join('') + one(c, 254, y2 + 100, t.out, 400, { size: 46, weight: 800 });
  s += one(c, 60, 1550, t.hyp[0], 1080, { size: 37, weight: 700 }) + one(c, 60, 1602, t.hyp[1], 1080, { size: 37, weight: 700 });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 5. the lens case ──────────────────────────────────────────────────────
export function reclamations(t, rtl, s0 = RE_DEF) {
  const c = ctx(rtl); const P = 'so5'; const H = 1690; const css = [base(P)]; const on = toggler(P, css, s0, RE_OPT); const ALL = states(RE_OPT); let s = sheet(c, t, H, P); const y0 = 214;
  // an open case, bottle blue inside, five grooves
  s += box(c, 60, y0 + 10, 1080, 330, 'rgba(12,48,73,.18)', 26) + box(c, 60, y0, 1080, 330, `url(#${P}-br)`, 26) + box(c, 74, y0 + 14, 1052, 302, INK, 16) + box(c, 74, y0 + 232, 1052, 84, '#154566', 12);
  RE_OPT.forEach((k, i) => { const x = 170 + i * 208; const y = y0 + 142; const R = 74; const yes = ALL.filter((q) => q[k]); const no = ALL.filter((q) => !q[k]); s += disc(c, x, y, R + 12, '#08233A') + on(no, hoop(c, x, y, R - 6, '#7FA3B8', 4, ' stroke-dasharray="10 10"') + num(c, x, y + 16, i + 1, { size: 46, fill: '#9FC0D1', anchor: 'middle' })) + on(yes, lens(c, P, x, y, R, { fill: CHART }) + num(c, x, y + 22, i + 1, { size: 64, anchor: 'middle' }), ` data-kept="${k}"`) + mid(c, x, y0 + 288, t.name[k], 212, { size: 32, weight: 700, fill: WHITE }); });
  // six complaints
  const no0 = (k) => RE_OPT.indexOf(k) + 1; const chips = (x, y, L, ok) => L.map((n, j) => disc(c, x + j * 62, y, 25, ok ? GREEN : WHITE, ` stroke="${ok ? GREEN : RED}" stroke-width="4"${ok ? '' : ' stroke-dasharray="7 6"'}`) + num(c, x + j * 62, y + 13, n, { size: 36, anchor: 'middle', fill: ok ? WHITE : RED })).join('');
  CLAIMS.forEach((k, i) => { const x = 60 + (i % 2) * 554; const y = 596 + Math.floor(i / 2) * 248; const w = 526; const need = NEEDS[k]; const miss = (q) => need.filter((z) => !q[z]).map(no0).join('+');
    s += card(c, x, y, w, 222) + one(c, x + 34, y + 62, t.claim[k][0], 400, { size: 40, weight: 700 }) + one(c, x + 34, y + 112, t.claim[k][1], 400, { size: 40, weight: 700 });
    s += each(on, ALL, miss, (m) => (m === '' ? box(c, x, y, 12, 222, GREEN, 6) + badge(c, 'y', x + w - 60, y + 78, 38) + one(c, x + 34, y + 185, t.ok, 200, { size: 36, weight: 700, fill: GREEN }) + chips(x + (c.rtl ? 170 : 204), y + 173, need.map(no0), true) : box(c, x, y, 12, 222, RED, 6) + badge(c, 'q', x + w - 60, y + 78, 38) + one(c, x + 34, y + 185, t.no, 210, { size: 36, weight: 700, fill: RED }) + chips(x + (c.rtl ? 170 : 268), y + 173, m.split('+'), false)), (m) => ` data-claim="${k}:${m || 'ok'}"`); });
  const y2 = 1372; s += card(c, 60, y2, 1080, 186); const Y = (q) => answer(q).yes.length;
  s += each(on, ALL, Y, (n) => num(c, 96, y2 + 132, n, { size: 118, fill: n ? GREEN : RED }) + one(c, 206, y2 + 86, t.out[s2(t.l, n, 0, 1)], 440, { size: 44, weight: 800 }) + span(0, 5).map((i) => (i < n ? badge(c, 'y', 712 + i * 76, y2 + 92, 28) : badge(c, 'q', 712 + i * 76, y2 + 92, 28))).join(''), (n) => ` data-yes="${n}"`) + one(c, 206, y2 + 138, t.with, 440, { size: 38, weight: 600, fill: SOFT });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const W3 = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const slider = (k, R) => (l) => { const q = W3(l)[k]; return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const lentillesControls = choice('lentilles', LE_OPT, LE_DEF);
export const hasardControls = slider('hasard', HA);
export const tirageControls = slider('tirage', TI);
export const coupureControls = choice('coupure', CO_OPT, CO_DEF);
export const reclamationsControls = (l) => { const q = W3(l).reclamations; return { type: 'toggles', label: q.label, options: RE_OPT.map((v) => ({ value: v, label: q.options[v], on: RE_DEF[v] })), readout: q.say }; };
