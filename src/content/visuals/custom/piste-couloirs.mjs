// Bespoke animated figures for the 2027 post "Application coach sportif" (a personal trainer's own app).
// One world: an athletics-day poster. Lanes are broad flat bands of colour that bend together, athletes are geometric bodies made of
// thick round-ended bars and a round head, chalk lines, big lane numbers, hurdles, a relay baton.
// The idea that carries the subject: each person followed is a LANE; a logged session is a footprint on it; a silence is a lane where
// the footprints stop; the baton is the next session, handed over by the coach.
//  coverArt():   the cover; a bend, a runner and the baton, on the far side of the title.
//  couloirs():   reader-driven toggles (data-t-...: the sorting rules): 34 lanes from above, the ones to open light up.
//  virage():     reader-driven choice (data-choice: who is reading): a bend with four lanes, four products.
//  soussol():    reader-driven choice (data-choice: state of the phone): a basement gym in section, fifteen sets climb the stairs.
//  barre():      reader-driven choice (data-choice: the client's answer): a long barbell with 24 plates, one per repetition.
//  semaines():   reader-driven range (data-v, week 1 to 8): a straight track in perspective, a hurdle where the exercise changes.
// A state never relies on colour alone: each one has a sign, a shape or a word. Coordinates are logical and mirrored for Arabic;
// numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 32 px.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PEOPLE, LANES, CO_OPT, CO_DEF, hits, lit, triage, VI_OPT, VI_DEF, SO_OPT, SO_DEF, SETS, REST, CALL, phone, BA_OPT, BA_DEF, LOAD, STEP, REPS, bar, SE, GROUP, WEEKS, PER_WEEK, block,
} from './piste-couloirs-strings.mjs';

export const STRINGS = DRAWN;

const SKY = '#4DB8EC'; const SKYL = '#D3EFFC'; const GRASS = '#35B06A'; const GRASSD = '#17693A'; const GRASSL = '#C9EFD3';
const TANG = '#FF8136'; const TANGD = '#E8631B'; const TANGB = '#FF9A57'; const SUN = '#FFD23C'; const SUNL = '#FFF0B3';
const NAVY = '#10214F'; const NAVYM = '#3A4C80'; const WHITE = '#FFFFFF';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: NAVY, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 40, weight: 800, fill: NAVY, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { if (!conds.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
const poly = (c, p, fill, extra = '') => `<path d="M${p.map((a) => pt(c, a)).join('L')}Z" fill="${fill}"${extra}/>`;
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const rim = (c, x, y, w, h, col, sw = 3, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="none" stroke="${col}" stroke-width="${sw}"${extra}/>`;
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const ring = (c, x, y, r, col, sw = 3, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="none" stroke="${col}" stroke-width="${sw}"${extra}/>`;
const line = (c, pts, col, w = 4, extra = '') => `<path d="M${pts.map((a) => pt(c, a)).join('L')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// an arc of a circle, angles in degrees (0 = right, 90 = down), mirrored in Arabic
const on0 = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
const arc = (c, cx, cy, r, a0, a1, col, w, extra = '') => `<path d="M${pt(c, on0(cx, cy, r, a0))}A${r1(r)} ${r1(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${(a1 > a0) !== c.rtl ? 1 : 0} ${pt(c, on0(cx, cy, r, a1))}" fill="none" stroke="${col}" stroke-width="${r1(w)}"${extra}/>`;
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const arrow = (c, x, y, s, dir, col, w = 12) => { const v = { up: [0, -1], down: [0, 1], go: [1, 0] }[dir]; const [a, b] = v; return many(c, [[[x - a * s, y - b * s], [x + a * s, y + b * s]], [[x + a * s - (a + b) * s * 0.7, y + b * s - (a + b) * s * 0.7 * (a ? 1 : 1)], [x + a * s, y + b * s], [x + a * s - (a ? a * s * 0.7 : -b * s * 0.7), y + b * s + (a ? s * 0.7 : -b * s * 0.7)]]], col, w); };
const burst = (c, x, y, r, col) => many(c, span(0, 3).map((i) => { const a = i * 45; return [on0(x, y, r, a), on0(x, y, r, a + 180)]; }), col, r * 0.42);
const clip = (c, id, x, y, w, h, inner) => `<clipPath id="${id}"><rect x="${r1(c.RX(x, w))}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
// a relay baton: x, y of its centre, length, angle
const baton = (c, x, y, l, a, col = SUN, w = 18) => { const [p, q] = [on0(x, y, l / 2, a), on0(x, y, l / 2, a + 180)]; const m = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; return line(c, [p, q], NAVY, w + 8) + line(c, [p, q], col, w) + many(c, [[m(0.36), m(0.37)], [m(0.63), m(0.64)]], WHITE, w * 0.8); };
// a footprint seen from above, pointing along the lane: a sole and a heel
const shoe = (c, x, y, s, col) => line(c, [[x + 2 * s, y], [x + 17 * s, y]], col, 17 * s) + line(c, [[x - 17 * s, y], [x - 15 * s, y]], col, 13 * s);
const gap = (c, x, y, s, col) => ring(c, x, y, 13 * s, col, 4 * s, ` stroke-dasharray="${r1(6 * s)} ${r1(7 * s)}"`);
const half = (c, x, y, s, col) => `<path d="M${pt(c, [x - 13 * s, y])}A${r1(13 * s)} ${r1(13 * s)} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [x + 13 * s, y])}Z" fill="${col}"/>` + ring(c, x, y, 13 * s, col, 4 * s);

// ── athletes: thick bars on a grid, a round head. Feet at (x, y), about 205 units tall ──
const BODY = {
  stand: { head: [0, -184], core: [[[0, -140], [0, -96]]], arms: [[[-27, -140], [-36, -92]], [[27, -140], [36, -92]]], legs: [[[-11, -88], [-11, -12]], [[13, -88], [13, -12]]] },
  give: { head: [4, -184], core: [[[0, -140], [0, -96]]], arms: [[[22, -140], [52, -124], [88, -124]], [[-24, -140], [-34, -94]]], legs: [[[-10, -88], [-22, -12]], [[12, -88], [24, -12]]] },
  phone: { head: [4, -184], core: [[[0, -140], [0, -96]]], arms: [[[24, -140], [40, -108], [66, -134]], [[-26, -140], [-36, -92]]], legs: [[[-11, -88], [-11, -12]], [[13, -88], [13, -12]]] },
  run: { head: [32, -182], core: [[[18, -140], [0, -96]]], arms: [[[22, -140], [54, -112], [84, -142]], [[10, -140], [-28, -128], [-44, -92]]], legs: [[[2, -88], [48, -76], [42, -26]], [[-4, -88], [-26, -44], [-76, -50]]] },
  squat: { head: [0, -146], core: [[[0, -104], [0, -72]]], arms: [[[-26, -106], [-58, -88], [-58, -116]], [[26, -106], [58, -88], [58, -116]]], legs: [[[-12, -62], [-52, -46], [-46, -12]], [[12, -62], [52, -46], [46, -12]]], rod: -122 },
  lift: { head: [0, -184], core: [[[0, -140], [0, -96]]], arms: [[[-26, -142], [-58, -164], [-58, -214]], [[26, -142], [58, -164], [58, -214]]], legs: [[[-11, -88], [-30, -12]], [[13, -88], [32, -12]]], rod: -222 },
  jump: { head: [0, -196], core: [[[0, -152], [0, -108]]], arms: [[[-24, -154], [-62, -192]], [[24, -154], [62, -192]]], legs: [[[-10, -100], [-36, -64], [-22, -30]], [[12, -100], [38, -64], [24, -30]]] },
};
const pic = (c, x, y, s, pose, col = NAVY, o = {}) => {
  const B = BODY[pose]; const m = o.back ? -1 : 1; const Q = (a) => a.map((q) => [x + q[0] * s * m, y + q[1] * s]); const [hx, hy] = Q([B.head])[0];
  if (o.empty) return [[NAVY, 0], [o.empty, 9 * s]].map(([k, d]) => many(c, B.legs.map(Q), k, 25 * s - d) + many(c, B.core.map(Q), k, 44 * s - d) + many(c, B.arms.map(Q), k, 20 * s - d) + disc(c, hx, hy, 22 * s - d / 2, k)).join('');
  const scarf = o.scarf ? `<path d="M${pt(c, [hx - 27 * s, hy + 2 * s])}A${r1(27 * s)} ${r1(27 * s)} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [hx + 27 * s, hy + 2 * s])}L${pt(c, [hx + 34 * s, hy + 46 * s])}Q${pt(c, [hx, hy + 62 * s])} ${pt(c, [hx - 34 * s, hy + 46 * s])}Z" fill="${o.scarf}"/>` : '';
  const rod = B.rod && o.rod !== false ? line(c, Q([[-132, B.rod], [132, B.rod]]), o.steel || NAVY, 9 * s) + [[-104, 34], [-122, 24], [104, 34], [122, 24]].map(([a, h]) => line(c, Q([[a, B.rod - h], [a, B.rod + h]]), o.plate || TANG, 13 * s)).join('') : '';
  return rod + many(c, B.legs.map(Q), col, 25 * s) + many(c, B.core.map(Q), col, 44 * s) + many(c, B.arms.map(Q), col, 20 * s) + scarf + disc(c, hx + (o.scarf ? 1 : 0) * s, hy + (o.scarf ? 3 : 0) * s, (o.scarf ? 17 : 22) * s, col);
};

// ── the sheet: a title board and a bend of lanes in its corner ────────────
const KEYS = (P) => `@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes ${P}-pl{0%,100%{opacity:.75}50%{opacity:1}}@keyframes ${P}-go{0%{transform:translate(0,0)}60%,100%{transform:translate(var(--dx),var(--dy))}}@keyframes ${P}-in{0%{opacity:0}100%{opacity:1}}@keyframes ${P}-sh{0%,100%{transform:translateX(-3px)}50%{transform:translateX(3px)}}`;
const mv = (P, anim, inner, style = '', extra = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}"${extra}>${inner}</g>`;
const corner = (c, P, H, cols) => clip(c, `${P}-cr`, 24, 20, 1152, 164, cols.map((k, i) => arc(c, 1176, 20, 60 + i * 40, 90, 180, k, 40)).join('') + cols.map((k, i) => arc(c, 1176, 20, 80 + i * 40, 90, 180, WHITE, 4)).join(''));
const sheet = (c, t, H, P, ground, board = NAVY, cols = [SUN, TANG, GRASS, SKY], ink = WHITE) => open(H, t.title, t.alt) + box(c, 24, 20, 1152, H - 40, ground) + box(c, 24, 20, 1152, 164, board) + corner(c, P, H, cols) + one(c, 66, 96, t.title, 890, { size: 54, weight: 800, fill: ink }) + one(c, 66, 152, t.header, 880, { size: 36, fill: ink });
const foot = (c, H, note) => box(c, 24, H - 100, 1152, 80, NAVY) + one(c, 66, H - 48, note, 900, { size: 33, fill: WHITE }) + baton(c, 1096, H - 60, 84, -30, TANG, 16);
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pc0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, SKY);
  const cx = 1290; const cy = 760; const R = [150, 236, 322, 408, 494]; const K = [SUN, TANG, GRASS, TANG, SUN];
  s += clip(c, `${P}-k`, 740, 0, 460, H, box(c, 740, 0, 460, H, SKY) + disc(c, 1062, 132, 74, SUN) + R.map((r, i) => arc(c, cx, cy, r, 180, 290, K[i], 86)).join('') + R.map((r) => arc(c, cx, cy, r + 43, 180, 290, WHITE, 6)).join('') + arc(c, cx, cy, 107, 180, 290, WHITE, 6) + many(c, [[on0(cx, cy, 107, 205), on0(cx, cy, 533, 205)]], WHITE, 8)
    + mv(P, 'up 1.6s ease-in-out infinite', pic(c, 930, 470, 1.62, 'run') + baton(c, 1072, 232, 96, -45, WHITE, 20)));
  s += one(c, 60, 82, t.eyebrow, 660, { size: 34, weight: 600 });
  t.title.forEach((l, k) => { s += one(c, 56, 226 + k * 122, l, 690, { size: t.titleSize, weight: 800 }); });
  s += box(c, 60, 392, 200, 14, NAVY) + box(c, 272, 392, 60, 14, WHITE);
  s += one(c, 60, 478, t.subtitle[0], 660, { size: 48, weight: 700 }) + one(c, 60, 540, t.subtitle[1], 680, { size: 37, weight: 500 }) + one(c, 60, 622, 'symloop.com', 300, { size: 34, weight: 600 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. thirty-four lanes from above ───────────────────────────────────────
export function couloirs(t, rtl, s0 = CO_DEF) {
  const c = ctx(rtl); const P = 'pcc'; const H = 1790; const css = [base(P)]; const on = toggler(P, css, s0); const ALL = states(CO_OPT); let s = sheet(c, t, H, P, SKY);
  // the board of rules, and the coach with a baton
  s += box(c, 24, 440, 1152, 84, GRASS) + pic(c, 150, 500, 1.26, 'give') + baton(c, 276, 344, 80, 90, SUN, 18);
  s += box(c, 388, 210, 748, 290, WHITE, 14) + rim(c, 388, 210, 748, 290, NAVY, 6, 14);
  s += CO_OPT.map((k, i) => { const y = 252 + i * 64; const n = hits(k).length; return rim(c, 416, y - 26, 44, 44, NAVY, 5, 6) + on([{ [k]: 1 }], box(c, 416, y - 26, 44, 44, NAVY, 6) + tick(c, 438, y - 4, 13, SUN, 7), ` data-rule="${k}"`) + one(c, 484, y + 10, t.rules[k], 500, { size: 38, weight: 600 }) + num(c, 1104, y + 12, n, { size: 42, anchor: 'end' }); }).join('');
  // the lanes: two halves of seventeen
  const y0 = 540; const h = 50; const X = [24, 608]; const w = 568;
  s += box(c, 24, 524, 1152, 17 * h + 32, GRASS);
  LANES.forEach((p, i) => {
    const x = X[i < 17 ? 0 : 1]; const y = y0 + (i % 17) * h; const m = y + h / 2; const xs = [170, 268, 366];
    s += box(c, x, y, w, h, i % 2 ? TANG : TANGB);
    const hot = ALL.filter((q) => lit(p, q)); const row = (col) => [...p.days].map((d, j) => (d === '1' ? shoe(c, x + xs[j], m, 1.12, col) : gap(c, x + xs[j], m, 1.12, col))).join('') + (p.pain ? burst(c, x + 452, m, 15, col) : '') + (p.reps ? half(c, x + 506, m, 1.05, col) : '');
    s += line(c, [[x + 112, y + 2], [x + 112, y + h - 2]], WHITE, 5) + num(c, x + 60, m + 13, p.n, { size: 37, anchor: 'middle' }) + row(NAVY);
    if (hot.length) s += on(hot, box(c, x, y + 2, w, h - 4, NAVY) + poly(c, [[x + 4, y + 7], [x + 26, m], [x + 4, y + h - 7]], SUN) + num(c, x + 66, m + 13, p.n, { size: 40, fill: SUN, anchor: 'middle' }) + mv(P, 'pl 1.8s ease-in-out infinite', row(SUN)), ` data-lane="${p.n}"`);
  });
  s += many(c, span(0, 17).flatMap((i) => X.map((x) => [[x + 2, y0 + i * h], [x + w - 2, y0 + i * h]])), WHITE, 4);
  // the key
  const y1 = y0 + 17 * h + 16; s += box(c, 24, y1, 1152, 76, WHITE) + [[80, 0], [320, 1], [640, 2], [860, 3]].map(([x, k]) => [shoe, gap, (a, b, d, e, f) => burst(a, b, d, 15, f), half][k](c, x, y1 + 38, 1.1, NAVY) + one(c, x + 38, y1 + 49, t.key[k], [190, 260, 170, 270][k], { size: 34 })).join('');
  // the result
  const y2 = y1 + 76; s += box(c, 24, y2, 1152, H - 100 - y2, SUN);
  ALL.forEach((q) => {
    const r = triage(q); const n = r.on.length; const tag = r.on.length ? r.on.join('+') : 'none';
    s += on([q], num(c, 250, y2 + 142, r.read, { size: 150, anchor: 'end' }) + one(c, 276, y2 + 88, n ? t.open : t.all, 260, { size: 44, weight: 800 }) + (n ? one(c, 276, y2 + 138, t.of, 260, { size: 38 }) : '')
      + (n ? (n > 1 ? num(c, 560, y2 + 84, `${r.each.join(' + ')} = ${r.all}`, { size: 46 }) : '') + (n ? num(c, 560, y2 + 142, `${r.all} − ${r.twice} = ${r.open}`, { size: 46 }) + one(c, 790, y2 + 140, t.dup, 360, { size: 36 }) : '') : one(c, 500, y2 + 84, t.none, 640, { size: 40, weight: 700 }) + one(c, 500, y2 + 138, t.noneB, 660, { size: 34 })), ` data-sum="${tag}:${r.read}:${r.list.join('.')}"`);
  });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. a bend with four lanes ─────────────────────────────────────────────
export function virage(t, rtl, k0 = VI_DEF) {
  const c = ctx(rtl); const P = 'pcv'; const H = 1500; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, GRASS, TANG, [SUN, NAVY, WHITE, SKY], NAVY);
  const cx = 720; const cy = 830; const w = 112; const K = [SKY, TANG, SUN, SKYL]; const R = (i) => 590 - i * w; const yb = 1010; const xr = 1176;
  const lane = (i, col, width, extra = '') => { const r = R(i); return `<path d="M${pt(c, [cx - r, yb])}L${pt(c, [cx - r, cy])}A${r} ${r} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [cx, cy - r])}L${pt(c, [xr, cy - r])}" fill="none" stroke="${col}" stroke-width="${width}"${extra}/>`; };
  s += clip(c, `${P}-t`, 24, 184, 1152, yb - 184, VI_OPT.map((k, i) => lane(i, K[i], w)).join('') + [0, 1, 2, 3].map((i) => { const r = R(i) + w / 2; return `<path d="M${pt(c, [cx - r, yb])}L${pt(c, [cx - r, cy])}A${r} ${r} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [cx, cy - r])}L${pt(c, [xr, cy - r])}" fill="none" stroke="${WHITE}" stroke-width="6"/>`; }).join('') + `<path d="M${pt(c, [cx - R(3) + w / 2, yb])}L${pt(c, [cx - R(3) + w / 2, cy])}A${R(3) - w / 2} ${R(3) - w / 2} 0 0 ${c.rtl ? 0 : 1} ${pt(c, [cx, cy - R(3) + w / 2])}L${pt(c, [xr, cy - R(3) + w / 2])}" fill="none" stroke="${WHITE}" stroke-width="6"/>`
    + VI_OPT.map((k, i) => on(k, lane(i, NAVY, w - 6) + mv(P, 'pl 1.6s ease-in-out infinite', lane(i, SUN, 12, ' stroke-dasharray="30 34" stroke-linecap="round"')), ` data-lit="${i + 1}"`)).join(''));
  // chalk start line and big numbers
  s += box(c, 78, 944, 4 * w, 10, WHITE) + VI_OPT.map((k, i) => { const x = cx - R(i); return on(VI_OPT.filter((q) => q !== k), num(c, x, 926, i + 1, { size: 84, anchor: 'middle' })) + on(k, disc(c, x, 898, 48, NAVY) + num(c, x, 926, i + 1, { size: 84, anchor: 'middle', fill: SUN })); }).join('');
  // names on the straight
  s += VI_OPT.map((k, i) => { const y = cy - R(i) + 14; return on(VI_OPT.filter((q) => q !== k), one(c, 716, y, t.lanes[i], 440, { size: 42, weight: 700 })) + on(k, box(c, 690, y - 48, 486, 68, NAVY) + one(c, 716, y, t.lanes[i], 440, { size: 42, weight: 800, fill: SUN })); }).join('');
  // the infield: who is asking
  const who = { moi: pic(c, 850, 960, 1.25, 'run', NAVY, { scarf: SUN }), coach: pic(c, 760, 960, 1.25, 'give') + baton(c, 886, 806, 86, 90, SUN, 18) + pic(c, 1012, 960, 1.25, 'give', WHITE, { back: true }), idee: pic(c, 760, 960, 1.18, 'phone') + pic(c, 1050, 960, 1.18, 'phone', WHITE, { back: true, scarf: SUN }) + many(c, [[[846, 800], [964, 800]]], SUN, 12, ' stroke-dasharray="1 24"'), salle: pic(c, 900, 976, 0.98, 'lift', NAVY, { plate: SUN }) };
  s += VI_OPT.map((k) => on(k, mv(P, 'up 2.4s ease-in-out infinite', who[k]))).join('');
  // the card
  s += box(c, 24, yb, 1152, H - 100 - yb, WHITE) + one(c, 66, yb + 58, t.ask, 700, { size: 36, weight: 700, fill: TANGD }) + one(c, 66, yb + 204, t.does, 700, { size: 36, weight: 700, fill: TANGD });
  s += VI_OPT.map((k, i) => on(k, one(c, 66, yb + 122, t.q[k], 1060, { size: 52, weight: 800 }) + t.do[k].map((l, j) => one(c, 66, yb + 264 + j * 58, l, 860, { size: 44, weight: 600 })).join('') + ring(c, 1060, yb + 260, 64, NAVY, 8) + num(c, 1060, yb + 288, `${i + 1}/${VI_OPT.length}`, { size: 56, anchor: 'middle' }), ` data-pick="${k}"`)).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the basement in section ────────────────────────────────────────────
export function soussol(t, rtl, k0 = SO_DEF) {
  const c = ctx(rtl); const P = 'pcs'; const H = 1540; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, SKY, GRASSD, [SUN, TANG, SKY, WHITE]);
  const gy = 520; const by = 940; const n = 6; const sx = 470; const dx = 66; const dy = (by - gy) / n;
  // sky, sun, street, ground
  s += disc(c, 620, 290, 56, SUN) + box(c, 760, 230, 416, gy - 230, WHITE) + many(c, [0, 1, 2, 3].map((i) => [[810 + i * 100, 272], [810 + i * 100, 340]]), SKY, 44) + many(c, [0, 1, 2, 3].map((i) => [[810 + i * 100, 412], [810 + i * 100, 450]]), SKY, 44);
  const steps = span(0, n - 1).flatMap((i) => [[sx + i * dx, gy + i * dy], [sx + (i + 1) * dx, gy + i * dy]]).concat([[sx + n * dx, by]]);
  s += poly(c, [[24, gy], ...steps, [1176, by], [1176, by + 20], [24, by + 20]], TANG) + poly(c, [[760, gy], [1176, gy], [1176, gy + 44], [760, gy + 44]], TANGD) + poly(c, [...steps, [1176, by], [1176, gy + 44], [760, gy + 44], [760, gy], [sx, gy]], SUNL) + line(c, [[24, gy], ...steps, [1176, by]], WHITE, 8);
  s += many(c, [[[960, gy + 44], [960, gy + 92]]], NAVY, 6) + line(c, [[926, gy + 100], [994, gy + 100]], NAVY, 18);
  // the coach in the street
  s += pic(c, 116, gy - 6, 1.28, 'phone') + box(c, 186, gy - 214, 62, 92, NAVY, 10) + box(c, 194, gy - 204, 46, 72, WHITE, 4);
  s += box(c, 280, gy - 190, 240, 142, WHITE, 14) + rim(c, 280, gy - 190, 240, 142, NAVY, 6, 14) + each(on, SO_OPT, (k) => phone(k).got, (v) => num(c, 400, gy - 106, v, { size: 78, anchor: 'middle' }), (v) => ` data-got="${v}"`) + mid(c, 400, gy - 64, t.got, 220, { size: 36, weight: 600 });
  // the person at the bottom
  s += pic(c, 1022, by - 6, 0.98, 'squat', NAVY, { scarf: SKY, plate: TANG });
  // sets on the stairs
  const climb = (m, col) => span(0, m - 1).map((i) => mv(P, `go 2.6s ease-in-out ${r1(i * 0.35)}s infinite`, baton(c, sx + n * dx - 20 - i * 96, by - 56 - i * 100, 62, -45, col, 14), `--dx:${c.rtl ? 66 : -66}px;--dy:-70px;`)).join('');
  s += on(['reseau', 'ecran'], climb(4, SUN)) + on('soussol', climb(2, SUN) + cross(c, 616, gy + 40, 26, NAVY, 12)) + on('batterie', cross(c, 760, by - 160, 30, NAVY, 14));
  // the state, by a sign
  const wave = (x, y) => [22, 44, 66].map((r) => arc(c, x, y, r, 215, 325, NAVY, 11, ' stroke-linecap="round"')).join('') + disc(c, x, y, 9, NAVY);
  const sg = { reseau: wave(836, 700), soussol: wave(836, 700) + line(c, [[784, 626], [890, 724]], TANGD, 13), ecran: rim(c, 806, 652, 60, 48, NAVY, 10, 6) + arc(c, 836, 652, 20, 180, 360, NAVY, 10) + box(c, 800, 652, 72, 52, NAVY, 8), batterie: rim(c, 792, 652, 84, 46, NAVY, 8, 8) + box(c, 880, 665, 10, 20, NAVY) + cross(c, 834, 675, 13, TANGD, 8) };
  s += SO_OPT.map((k) => on(k, sg[k], ` data-state="${k}"`)).join('');
  // the phone, large, under the stairs
  const px = 60; const py = 600; s += box(c, px, py, 452, 318, NAVY, 26) + box(c, px + 14, py + 14, 424, 290, WHITE, 14) + one(c, px + 34, py + 58, t.phone, 380, { size: 34, weight: 700 });
  s += SO_OPT.map((k) => { const q = phone(k); return on(k, span(0, SETS - 1).map((i) => { const x = px + 66 + (i % 5) * 80; const y = py + 110 + Math.floor(i / 5) * 46; const kept = i < q.saved; const lost = kept && i >= q.got; return !kept ? line(c, [[x - 26, y], [x + 26, y]], NAVYM, 5, ' stroke-dasharray="2 12"') : line(c, [[x - 24, y], [x + 24, y]], lost ? TANG : GRASS, 26) + (lost ? cross(c, x, y, 8, NAVY, 5) : tick(c, x, y, 8, NAVY, 5)); }).join('') + one(c, px + 34, py + 280, t.state[k], 390, { size: 36, weight: 800 }), ` data-kept="${q.saved}"`); }).join('');
  // the counters
  const y1 = by + 20; s += box(c, 24, y1, 1152, H - 100 - y1, NAVY);
  const val = [(q) => q.saved, (q) => q.sends, (q) => q.got, (q) => q.twice]; const col = [WHITE, SKYL, GRASSL, SUN];
  s += val.map((f, i) => { const x = 60 + i * 272; return box(c, x, y1 + 34, 256, 206, col[i], 14) + mid(c, x + 128, y1 + 80, t.box[i], 250, { size: 33, weight: 700 }) + each(on, SO_OPT, (k) => f(phone(k)), (v) => num(c, x + 128, y1 + 200, v, { size: 118, anchor: 'middle' }), (v) => ` data-box="${i}:${v}"`); }).join('');
  s += SO_OPT.map((k) => { const q = phone(k); const y = y1 + 336; return on(k, disc(c, 96, y - 14, 30, q.lost ? TANG : GRASS) + (q.lost ? cross(c, 96, y - 14, 11, NAVY, 7) : tick(c, 96, y - 14, 13, NAVY, 7)) + one(c, 146, y, t.lost[k], q.lost ? 420 : 980, { size: 42, weight: 700, fill: WHITE }) + (q.lost ? num(c, 590, y + 2, `${q.saved} − ${q.got} = ${q.lost}`, { size: 50, fill: SUN }) : '') + (k === 'ecran' ? num(c, 66, y + 72, `${REST} − ${CALL} = ${REST - CALL}`, { size: 46, fill: SUN }) + one(c, 370, y + 70, t.timer, 300, { size: 38, fill: SUN }) : '') + (k === 'reseau' ? num(c, 66, y + 72, `${q.saved} − ${q.got} = ${q.lost}`, { size: 46, fill: SUN }) : '') + (k === 'soussol' ? num(c, 66, y + 72, `${q.got} + ${q.again} = ${q.sends}`, { size: 46, fill: SUN }) : ''), ` data-lost="${q.lost}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. twenty-four plates on one bar ──────────────────────────────────────
export function barre(t, rtl, k0 = BA_DEF) {
  const c = ctx(rtl); const P = 'pcb'; const H = 1560; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P, SUN, NAVY, [TANG, SUN, SKY, GRASS]);
  // the athlete, one posture per answer
  s += clip(c, `${P}-k`, 24, 184, 1152, 396, [0, 1, 2, 3, 4].map((i) => arc(c, 600, 900, 420 + i * 74, 180, 360, i % 2 ? '#FFE07A' : SUNL, 74)).join('')) + box(c, 24, 560, 1152, 20, GRASS);
  const S = 1.5; const man = { facile: mv(P, 'up 1.8s ease-in-out infinite', pic(c, 600, 562, 1.34, 'lift')), dur: mv(P, 'sh .5s linear infinite', pic(c, 600, 562, S, 'squat')) + many(c, [[[466, 330], [440, 306]], [[734, 330], [760, 306]], [[600, 292], [600, 256]]], NAVY, 10), manque: pic(c, 600, 562, S, 'squat'), douleur: pic(c, 600, 562, S, 'stand') + mv(P, 'pl 1.1s ease-in-out infinite', burst(c, c.rtl ? 580 : 620, 482, 40, TANGD)) + line(c, [[356, 545], [844, 545]], NAVY, 13) + [388, 366, 812, 834].map((x) => line(c, [[x, 516], [x, 556]], TANG, 18)).join(''), pasfait: pic(c, 600, 562, S, 'stand', NAVY, { empty: SUNL }) + ring(c, 800, 330, 58, NAVY, 10) + line(c, [[800, 330], [800, 294]], NAVY, 9) + line(c, [[800, 330], [826, 346]], NAVY, 9) };
  s += BA_OPT.map((k) => on(k, man[k], ` data-man="${k}"`)).join('');
  // the bar and its plates
  const y0 = 720; const gx = (i) => 92 + i * 352; s += box(c, 24, 580, 1152, 320, SKY) + line(c, [[40, y0], [1160, y0]], NAVY, 16);
  BA_OPT.forEach((k) => { const q = bar(k); s += on(k, q.sets.map((d, i) => span(0, REPS - 1).map((j) => { const x = gx(i) + 24 + j * 37; const h = 74; return j < d ? line(c, [[x, y0 - h], [x, y0 + h]], NAVY, 32) + line(c, [[x, y0 - h], [x, y0 + h]], TANG, 24) : line(c, [[x, y0 - h], [x, y0 + h]], WHITE, 7, ' stroke-dasharray="2 16"'); }).join('')).join('') + q.sets.map((d, i) => num(c, gx(i) + 150, 878, `${d}/${REPS}`, { size: 54, anchor: 'middle' })).join(''), ` data-did="${q.sets.join('.')}"`); });
  // what the coach reads
  const y1 = 900; s += box(c, 24, y1, 1152, 210, WHITE) + one(c, 66, y1 + 60, t.line, 1000, { size: 36, weight: 700, fill: TANGD });
  s += box(c, 60, y1 + 88, 1080, 96, SKYL, 14) + rim(c, 60, y1 + 88, 1080, 96, NAVY, 5, 14) + num(c, 92, y1 + 154, '19', { size: 50 }) + line(c, [[172, y1 + 104], [172, y1 + 168]], NAVY, 4);
  s += BA_OPT.map((k) => { const q = bar(k); return on(k, one(c, 200, y1 + 152, t.say[k], 640, { size: 44, weight: 700 }) + num(c, 1108, y1 + 153, `${q.did}/${3 * REPS}`, { size: 48, anchor: 'end' }), ` data-line="${k}:${q.did}"`); }).join('');
  // the proposal and the decision
  const y2 = y1 + 210; s += box(c, 24, y2, 720, H - 100 - y2, GRASS) + box(c, 744, y2, 432, H - 100 - y2, TANG) + one(c, 66, y2 + 64, t.prop, 640, { size: 38, weight: 700 }) + one(c, 784, y2 + 64, t.who, 360, { size: 38, weight: 700 });
  s += BA_OPT.map((k) => {
    const q = bar(k); const y = y2 + 170; const sign = { facile: arrow(c, 122, y, 34, 'up', NAVY, 14), dur: many(c, [[[92, y - 14], [152, y - 14]], [[92, y + 14], [152, y + 14]]], NAVY, 14), manque: arrow(c, 122, y, 34, 'down', NAVY, 14), douleur: poly(c, span(0, 7).map((i) => on0(122, y, 48, 22.5 + i * 45)), NAVY) + line(c, [[102, y], [142, y]], SUN, 14), pasfait: arrow(c, 122, y, 34, 'go', NAVY, 14) }[k];
    const eq = q.next === null ? '' : q.next > LOAD ? `${LOAD} + ${STEP} = ${q.next}` : q.next < LOAD ? `${LOAD} − ${STEP} = ${q.next}` : `${q.next}`;
    return on(k, disc(c, 122, y, 66, WHITE) + sign + one(c, 216, y + 18, t.word[k], 500, { size: 54, weight: 800 }) + (eq ? num(c, 66, y + 134, eq, { size: 62 }) + one(c, 66 + eq.length * 30 + 22, y + 132, t.kg, 100, { size: 46, weight: 700 }) : one(c, 66, y + 134, t.stop, 640, { size: 52, weight: 800 })), ` data-next="${q.next ?? 'none'}"`);
  }).join('');
  s += pic(c, 890, H - 116, 0.92, 'give') + baton(c, 982, H - 236, 64, 90, WHITE, 15) + each(on, BA_OPT, (k) => t.dec[k], (v) => one(c, 784, y2 + 114, v, 376, { size: 33, weight: 600 }));
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a straight in perspective, eight weeks ─────────────────────────────
export function semaines(t, rtl, v0 = SE.def) {
  const c = ctx(rtl); const P = 'pcw'; const H = 1730; const css = [base(P)]; const VS = span(SE.min, SE.max, SE.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P, GRASS, SKY, [NAVY, TANG, SUN, WHITE], NAVY);
  const yb = 1240; const yt = 300; const f = 0.52; const wb = 900; const mx = 640;
  const u = (p) => { const z = 1 + p * (1 / f - 1); return (1 - 1 / z) / (1 - f); }; const Y = (p) => yb - (yb - yt) * u(p); const K = (y) => 1 - ((yb - y) / (yb - yt)) * (1 - f); const X = (l, y) => mx + (l / GROUP - 0.5) * wb * K(y);
  s += box(c, 24, 184, 1152, 116, SKYL) + disc(c, 1010, 262, 44, SUN);
  s += span(0, GROUP - 1).map((l) => poly(c, [[X(l, yb), yb], [X(l + 1, yb), yb], [X(l + 1, yt), yt], [X(l, yt), yt]], l % 2 ? TANG : TANGB)).join('') + many(c, span(0, GROUP).map((l) => [[X(l, yb), yb], [X(l, yt), yt]]), WHITE, 5);
  s += many(c, span(0, WEEKS).map((k) => [[X(0, Y(k / WEEKS)), Y(k / WEEKS)], [X(GROUP, Y(k / WEEKS)), Y(k / WEEKS)]]), WHITE, 7);
  // one mark per session: round = old exercise, square on its point = new one
  span(1, WEEKS).forEach((k) => {
    const rows = span(0, PER_WEEK - 1).map((j) => Y((k - 1 + (j + 0.5) / PER_WEEK) / WEEKS)); const size = (y) => 15 * K(y) * (0.62 + 0.38 * K(y));
    const old = rows.map((y) => many(c, span(0, GROUP - 1).map((l) => [[X(l + 0.5, y), y], [X(l + 0.5, y) + 0.1, y]]), NAVY, 2 * size(y))).join('');
    const neu = rows.map((y) => { const q = size(y) * 1.25; return `<path d="${span(0, GROUP - 1).map((l) => { const x = X(l + 0.5, y); return `M${[[x, y - q], [x + q, y], [x, y + q], [x - q, y]].map((a) => pt(c, a)).join('L')}Z`; }).join('')}" fill="${WHITE}" stroke="${NAVY}" stroke-width="${r1(size(y) * 0.3)}"/>`; }).join('');
    const ym = (Y((k - 1) / WEEKS) + Y(k / WEEKS)) / 2; s += on(VS.filter((v) => k < v), old, ` data-old="${k}"`) + on(VS.filter((v) => k >= v), neu, ` data-new="${k}"`);
    s += num(c, X(0, ym) - 50, ym + 14, k, { size: Math.max(38, Math.round(66 * K(ym) * K(ym))), anchor: 'end' });
  });
  s += one(c, 48, yb - 10, t.week, 100, { size: 34, weight: 600 });
  // the hurdle at the line of the change
  VS.forEach((v) => { const y = Y((v - 1) / WEEKS); const k = K(y); const a = X(0, y) - 6; const b = X(GROUP, y) + 6; const h = 62 * k; s += on([v], many(c, [[[a, y + 6], [a, y - h]], [[b, y + 6], [b, y - h]]], NAVY, 12 * k) + box(c, a - 8, y - h - 18 * k, b - a + 16, 26 * k, WHITE) + span(0, 8).map((i) => { const w = (b - a + 16) / 17; return box(c, a - 8 + i * 2 * w, y - h - 18 * k, w, 26 * k, NAVY); }).join('') + rim(c, a - 8, y - h - 18 * k, b - a + 16, 26 * k, NAVY, 4) + mv(P, 'up 1.4s ease-in-out infinite', pic(c, X(8.5, y), y - h - 24 * k, 0.8 * k + 0.1, 'jump')), ` data-hurdle="${v}"`); });
  // the counts
  const y1 = 1270; s += box(c, 24, y1, 576, 230, SKYL) + box(c, 600, y1, 576, 230, WHITE) + disc(c, 88, y1 + 46, 20, NAVY) + poly(c, [[664, y1 + 20], [690, y1 + 46], [664, y1 + 72], [638, y1 + 46]], WHITE, ` stroke="${NAVY}" stroke-width="7"`) + one(c, 126, y1 + 60, t.old, 440, { size: 40, weight: 700 }) + one(c, 708, y1 + 60, t.neu, 440, { size: 40, weight: 700 });
  VS.forEach((v) => { const q = block(v); s += on([v], num(c, 66, y1 + 132, `${q.per} × ${v - 1} = ${q.old}`, { size: 58 }) + num(c, 642, y1 + 132, `${q.per} × ${WEEKS - v + 1} = ${q.neu}`, { size: 58 }) + box(c, 24, y1 + 230, 1152, 130, NAVY) + num(c, 66, y1 + 314, `${q.old} + ${q.neu} = ${q.total}`, { size: 56, fill: SUN }), ` data-eq="${v}:${q.old}:${q.neu}"`); });
  s += one(c, 66, y1 + 196, t.done, 480, { size: 38 }) + one(c, 642, y1 + 196, t.next, 480, { size: 38 }) + one(c, 690, y1 + 312, t.past, 330, { size: 40, weight: 600, fill: WHITE }) + num(c, 1130, y1 + 318, 0, { size: 72, fill: SUN, anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const choice = (k, opts, def) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
export const couloirsControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).couloirs; return { type: 'toggles', label: q.label, options: CO_OPT.map((v) => ({ value: v, label: q.options[v], on: CO_DEF[v] })), readout: q.say }; };
export const virageControls = choice('virage', VI_OPT, VI_DEF);
export const soussolControls = choice('soussol', SO_OPT, SO_DEF);
export const barreControls = choice('barre', BA_OPT, BA_DEF);
export const semainesControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).semaines; return { type: 'range', label: q.label, min: SE.min, max: SE.max, step: SE.step, default: SE.def, format: q.format, readout: q.say }; };
