// Bespoke animated figures for the 2027 post "Application gestion des tâches" (a task is a promise between two people).
// One world: the washing line on the terrace of an Algiers building, in full white sun. A piece of laundry is a task, the peg is the name
// on it; wet is open, dry is finished, folded is checked.
//  coverArt(): the cover; two lines, a few clothes, a sock without a peg, the basket, a flat band of sea, away from the title.
//  messages(): reader-driven toggles (data-t-...: what a message must say): nine sheets with their pegs, those that lack one slip.
//  seche():    reader-driven range (data-v, tasks open at once): four sheets that dry in stripes, half-day by half-day.
//  revient():  reader-driven choice (data-choice, a rule of repetition): five lines, February to June 2027, a towel at each date.
//  attente():  reader-driven choice (data-choice, a way of sorting): twenty-four socks that travel from one line to another.
//  sonne():    reader-driven toggles (data-t-...: alert rules): twelve lines, one per person, one peg per alert.
// A state never relies on colour alone: a sign, a shape or a word goes with it. Coordinates are logical and mirrored for Arabic (time
// then runs right to left); numbers are drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG
// sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity and its written place.
import { ctx, text, open, wrap } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, dec, ME_OPT, ME_DEF, ASK, MSG, TALK, lacks, sorted, SI, NEED, simulate, moment, RE_OPT, RE_DEF, PLANNED, DONE, off, dates, shortDay, dow, longDay, dated, MONTHS, SO_OPT, SO_DEF, ROLES, LATES, groups, largest, GN, DOIT, AL_OPT, AL_DEF, PEOPLE, alerts,
} from './corde-a-linge-strings.mjs';

export const STRINGS = DRAWN;

const LIME = '#FBFAF4'; const WHITE = '#FFFFFF'; const SKY = '#D9ECF5'; const SHADE = '#C3D6E8'; const SEA = '#1F6FA6'; const SEAD = '#174F7C'; const SUN = '#F4BE2A'; const BRICK = '#B4472B'; const SOAP = '#8FC7A0'; const SOAPD = '#1D6A48'; const NAVY = '#10243E'; const SOFT = '#3E566F'; const ROPE = '#7B8794'; const WOOD = '#D9A866'; const WOODD = '#8A5A22';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: NAVY, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: NAVY, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-go{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}.${P}-go{transition:transform .8s cubic-bezier(.3,.9,.4,1)}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[${sel}="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const isNow = (opts, list, s0) => list.some((q) => opts.every((o) => !!q[o] === !!s0[o]));
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${rulesOf(opts, list).map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, isNow(opts, list, s0)); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => (segs.length ? `<path d="${segs.map((p) => `M${p.map(([x, y]) => `${r1(c.X(x))} ${r1(y)}`).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>` : '');
const tick = (c, x, y, s, col, w = 8) => many(c, [[[x - (c.rtl ? -s : s), y], [x - (c.rtl ? -s : s) * 0.25, y + s * 0.75], [x + (c.rtl ? -s : s) * 1.05, y - s * 0.8]]], col, w);
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const sign = (c, yes, x, y, r) => disc(c, x, y, r, yes ? SOAPD : BRICK, ` stroke="${WHITE}" stroke-width="${r1(r * 0.16)}"`) + (yes ? tick(c, x, y, r * 0.42, WHITE, r * 0.2) : cross(c, x, y, r * 0.34, WHITE, r * 0.2));
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-sw{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}@keyframes ${P}-dr{0%{transform:translateY(0)}70%,100%{transform:translateY(26px)}}@keyframes ${P}-pl{0%,100%{opacity:.8}50%{opacity:1}}@keyframes ${P}-se{0%,100%{transform:translateX(0)}50%{transform:translateX(24px)}}`;
// everything that hangs turns around its top edge
const sway = (P, inner, d = 0) => mv(P, `sw ${r1(3.4 + (d % 5) * 0.3)}s ease-in-out -${r1(d * 0.7)}s infinite`, inner, 'transform-box:fill-box;transform-origin:50% 0');
const drops = (c, P, L, col = SEA) => mv(P, 'dr 1.9s ease-in infinite', `<path d="${L.map(([x, y]) => `M${r1(c.X(x))} ${r1(y)}c-9 14-9 22 0 22s9-8 0-22z`).join('')}" fill="${col}"/>`);
// a wooden peg, seen from the side: 16 wide, 52 high, its top at y
const PEG = 'M-8 0h16l-2 52h-4L0 26l-2 26h-4z';
const pegs = (c, L) => (L.length ? `<path d="${L.map(([x, y]) => PEG.replace('M-8 0', `M${r1(c.X(x) - 8)} ${r1(y)}`).replace('L0 26', `L${r1(c.X(x))} ${r1(y + 26)}`)).join('')}" fill="${WOOD}" stroke="${WOODD}" stroke-width="2" stroke-linejoin="round"/>` : '');
// a rope between two hooks, slightly slack
const rope = (c, x1, x2, y, sag = 0) => `<path d="M${r1(c.X(x1))} ${r1(y)}Q${r1(c.X((x1 + x2) / 2))} ${r1(y + sag * 2)} ${r1(c.X(x2))} ${r1(y)}" fill="none" stroke="${ROPE}" stroke-width="5" stroke-linecap="round"/>` + disc(c, x1, y, 9, NAVY) + disc(c, x2, y, 9, NAVY);
// a flat piece of cloth with a wavy hem
const cloth = (c, x, y, w, h, fill, extra = '') => `<path d="M${r1(c.RX(x, w))} ${r1(y)}h${r1(w)}v${r1(h)}q${r1(-w / 8)} 14 ${r1(-w / 4)} 0t${r1(-w / 4)} 0 ${r1(-w / 4)} 0 ${r1(-w / 4)} 0z" fill="${fill}"${extra}/>`;
const shadow = (c, x, y, w, h) => cloth(c, x + (c.rtl ? -16 : 16), y + 16, w, h, SHADE);
// the terrace: sky, a flat band of sea, three far terraces, the lime-washed wall
const terrace = (c, t, H) => open(H, t.title, t.alt) + box(c, 0, 0, 1200, H, LIME) + box(c, 0, 0, 1200, 206, SKY) + box(c, 0, 196, 1200, 16, SEA) + box(c, 0, 212, 1200, 8, WHITE) + one(c, 60, 96, t.title, 1080, { size: 58, weight: 800 }) + one(c, 60, 154, t.header, 1080, { size: 36, fill: SEAD, weight: 600 });
const foot = (c, H, note) => box(c, 0, H - 74, 1200, 74, SEAD) + one(c, 60, H - 26, note, 1080, { size: 34, weight: 700, fill: WHITE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
// a shirt, a sock, centred on their peg at 0 0
const SHIRT = 'M-46 0 -96 34-76 76-54 62V176H54V62L76 76 96 34 46 0C30 18-30 18-46 0z';
const SOCK = 'M-22 0H22V66C22 82 42 86 53 95 66 106 58 124 40 124H4C-14 124-22 111-22 95z';
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cl0'; const H = 670; const at = (x, y, inner) => `<g transform="translate(${r1(c.X(x))} ${y})">${inner}</g>`; const x0 = 748;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(c, 0, 0, 1200, H, LIME) + box(c, x0, 0, 452, H, SKY) + disc(c, 1112, 74, 40, SUN);
  // far away: the sea, three terraces; nearer, the wall with the hard shadows
  s += box(c, x0, 150, 452, 34, SEA) + mv(P, 'se 7s ease-in-out infinite', many(c, [[[800, 162], [850, 162]], [[930, 172], [990, 172]], [[1060, 160], [1110, 160]]], WHITE, 3)) + `<path d="${[[748, 132, 84], [860, 118, 60], [1108, 126, 92]].map(([x, y, w]) => `M${r1(c.RX(x, w))} 196V${y}h${w}V196z`).join('')}" fill="${WHITE}"/>` + box(c, x0, 194, 452, 476, WHITE) + box(c, x0, 194, 452, 14, SHADE);
  const dx = c.rtl ? -22 : 22; const sh = (x, y, d) => `<path transform="translate(${r1(c.X(x) + dx)} ${y + 24})" d="${d}" fill="${SHADE}"/>`;
  s += box(c, 800 + (22), 268 + 24, 150, 190, SHADE) + sh(1062, 262, SHIRT) + sh(990, 494, SOCK);
  s += rope(c, 764, 1186, 262, 5) + sway(P, box(c, 800, 268, 150, 190, WHITE, 0, ` stroke="${SEA}" stroke-width="3"`) + box(c, 800, 300, 150, 16, SEA) + box(c, 800, 326, 150, 7, SEA) + box(c, 800, 420, 150, 16, SEA), 1) + sway(P, at(1062, 266, `<path d="${SHIRT}" fill="${SEA}"/><path d="M-22 11 0 40 22 11M0 40V170" fill="none" stroke="${WHITE}" stroke-width="4"/>`), 3) + pegs(c, [[820, 244], [930, 244], [1020, 246], [1104, 246]]) + drops(c, P, [[1022, 452], [1062, 462], [1098, 450]]);
  s += rope(c, 764, 1186, 488, 4) + `<g transform="translate(${r1(c.X(846))} 494)">${sway(P, `<path d="${SOCK}" fill="${SUN}"/><path d="M-22 14H22M-22 30H22" stroke="${NAVY}" stroke-width="6"/>`, 2)}</g>` + pegs(c, [[846, 472]]);
  // this one had no peg
  s += `<g transform="translate(${r1(c.X(990))} 508) rotate(${c.rtl ? -24 : 24})"><path d="${SOCK}" fill="${BRICK}"/><path d="M-22 14H22M-22 30H22" stroke="${WHITE}" stroke-width="6"/></g>` + `<circle cx="${c.X(948)}" cy="488" r="13" fill="none" stroke="${BRICK}" stroke-width="4" stroke-dasharray="6 6"/>`;
  s += box(c, 1062, 556, 112, 74, WOOD, 10) + many(c, [[[1062, 580], [1174, 580]], [[1062, 604], [1174, 604]]], WOODD, 3) + box(c, 1072, 518, 92, 20, SOAP, 6) + box(c, 1068, 538, 100, 20, WHITE, 6, ` stroke="${SEA}" stroke-width="2.5"`) + tick(c, 1118, 594, 13, WHITE, 6);
  s += one(c, 60, 104, t.eyebrow, 640, { size: 32, weight: 700, fill: SEAD });
  t.title.forEach((l, k) => { s += one(c, 56, (t.title.length > 2 ? 212 : 246) + k * (t.title.length > 2 ? 104 : 118), l, 680, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 502, t.subtitle[0], 680, { size: 35, weight: 700 }) + one(c, 60, 550, t.subtitle[1], 680, { size: 35, weight: 700, fill: BRICK }) + one(c, 60, 634, 'symloop.com', 300, { size: 32, weight: 700, fill: SEAD });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. nine sheets, three kinds of pegs ───────────────────────────────────
// the head of the peg says what the message contains: round, a name; square, a date; triangle, a result
const HEAD = { nom: 'M-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0z', date: 'M-14-14h28v28h-28z', res: 'M0-17 17 13H-17z' }; const HCOL = { nom: SEA, date: SUN, res: SOAPD };
const headed = (c, k, x, y) => `<g transform="translate(${r1(c.X(x))} ${r1(y)})"><path d="${PEG}" fill="${WOOD}" stroke="${WOODD}" stroke-width="2"/><path transform="translate(0-6)" d="${HEAD[k]}" fill="${HCOL[k]}" stroke="${NAVY}" stroke-width="3"/></g>`;
const lost = (c, k, x, y) => `<g transform="translate(${r1(c.X(x))} ${r1(y - 6)})"><path d="${HEAD[k]}" fill="${WHITE}" stroke="${BRICK}" stroke-width="4" stroke-dasharray="7 5"/></g>`;
export function messages(t, rtl, s0 = ME_DEF) {
  const c = ctx(rtl); const P = 'cl1'; const H = 1968; const css = [base(P)]; const ALLS = states(ME_OPT); const on = toggler(P, css, s0, ME_OPT); let s = terrace(c, t, H); const l = t.l;
  // the three pegs and their words, ticked when required
  s += ME_OPT.map((k, i) => { const x = 60 + i * 372; const yes = ALLS.filter((q) => q[k]); return on(yes, box(c, x, 244, 336, 88, WHITE, 14, ` stroke="${NAVY}" stroke-width="5"`) + sign(c, true, x + 308, 288, 22), ` data-on="${k}"`) + on(ALLS.filter((q) => !q[k]), box(c, x, 244, 336, 88, 'none', 14, ` stroke="${ROPE}" stroke-width="3" stroke-dasharray="10 9"`)) + headed(c, k, x + 30, 270) + one(c, x + 60, 301, t.peg[k], 232, { size: 38, weight: 700 }); }).join('');
  const W = 340; const h = 246; const X = (i) => 60 + (i % 3) * 370; const Y = (i) => 408 + Math.floor(i / 3) * 350; const hem = [SEA, SOAP, BRICK]; const sz = 32; const slot = { nom: 60, date: 170, res: 280 };
  s += span(0, 2).map((r) => rope(c, 30, 1170, Y(r * 3), 0)).join('');
  ASK.forEach((q, i) => { const x = X(i); const y = Y(i); const good = ALLS.filter((z) => !lacks(z, i).length); const bad = ALLS.filter((z) => lacks(z, i).length); const L = wrap(MSG[l][i], chars(c, W - 30, sz, 500)); if (L.length > 5 && globalThis.__optOver) globalThis.__optOver.push(`lines ${L.length} ${MSG[l][i]}`); const k = `${P}-g${i}`; const a = c.rtl ? -4 : 4; const px = r1(c.X(x)); const slip = `translate(${c.rtl ? -6 : 6}px,44px) rotate(${a}deg)`;
    // a sheet that lacks a required peg slides down on one side
    css.push(`.${k}{transform-origin:${px}px ${y}px}`); if (bad.length) css.push(`${rulesOf(ME_OPT, bad).map((z) => `${z}>svg .${k}`).join(',')}{transform:${slip}}`); const now = isNow(ME_OPT, bad, s0);
    s += `<g class="${P}-go ${k}"${now ? ` transform="translate(${c.rtl ? -6 : 6} 44) rotate(${a} ${px} ${y})"` : ''}>` + shadow(c, x, y, W, h) + cloth(c, x, y, W, h, WHITE, ` stroke="${ROPE}" stroke-width="2"`) + box(c, x + 1.5, y + h - 16, W - 3, 9, hem[(i + Math.floor(i / 3)) % 3]) + L.map((w, j) => one(c, x + 16, y + 66 + j * 37, w, W - 24, { size: sz, weight: 600 })).join('') + on(good, sign(c, true, x + 225, y + h - 2, 27), ` data-keep="${i}"`) + on(bad, sign(c, false, x + 225, y + h - 2, 27), ` data-fall="${i}"`) + '</g>';
    s += ME_OPT.map((z) => (q[z] ? headed(c, z, x + slot[z], y - 16) : on(ALLS.filter((v) => v[z]), lost(c, z, x + slot[z], y - 16), ` data-lost="${i}${z}"`))).join(''); });
  // how many hold, and what is required
  const y1 = 1440; s += box(c, 60, y1, 1080, 132, NAVY, 18) + each(on, ALLS, (q) => sorted(q).n, (n) => num(c, 92, y1 + 100, n, { size: 104, fill: SUN }) + one(c, 176, y1 + 62, t.held[s2(l, n, 0, 1)], 400, { size: 40, weight: 800, fill: WHITE }) + one(c, 176, y1 + 108, t.of, 300, { size: 38, weight: 600, fill: SKY }), (n) => ` data-n="${n}"`) + each(on, ALLS, (q) => sorted(q).on.length, (n) => num(c, 640, y1 + 86, `${n}/3`, { size: 62, fill: WHITE }) + one(c, 760, y1 + 82, t.on[s2(l, n, 0, 1)], 370, { size: 36, weight: 600, fill: WHITE }), (n) => ` data-req="${n}"`);
  // the basin: nine messages that ask for nothing
  const y2 = 1610; s += `<path d="M${r1(c.RX(40, 1120))} ${y2}h1120l-54 262h-1012z" fill="${SEA}"/>` + box(c, 24, y2 - 12, 1152, 24, SEAD, 12) + one(c, 128, y2 + 54, t.basin, 940, { size: 36, weight: 700, fill: WHITE }) + TALK[l].map((m, i) => { const x = 112 + (i % 3) * 330; const y = y2 + 74 + Math.floor(i / 3) * 58; return box(c, x, y, 316, 48, LIME, 10) + one(c, x + 14, y + 35, m, 300, { size: 32, weight: 500 }); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. four sheets that dry in stripes ────────────────────────────────────
export function seche(t, rtl, v0 = SI.def) {
  const c = ctx(rtl); const P = 'cl2'; const H = 1730; const css = [base(P)]; const KS = span(SI.min, SI.max); const on = ranger(P, css, v0); let s = terrace(c, t, H); const l = t.l; const w = 67.5; const X = (h) => 60 + h * w; const Y = (i) => 440 + i * 232; const hh = 132;
  // eight days, two half-days each
  s += span(1, 8).map((d) => (d % 2 ? box(c, X((d - 1) * 2), 244, 2 * w, 1016, '#EFF4F6') : '') + num(c, X((d - 1) * 2 + 1), 296, d, { size: 40, anchor: 'middle', fill: SEAD })).join('') + one(c, 60, 344, t.day, 300, { size: 34, weight: 700, fill: SEAD }) + many(c, [[[60, 312], [1140, 312]]], SEAD, 4);
  s += span(0, 3).map((i) => rope(c, 40, 1160, Y(i), 0)).join('');
  s += KS.map((k) => { const q = simulate(k); let g = ''; let dry = ''; let wet = []; const digits = [];
    q.end.forEach((d, i) => { const a = q.from[i]; const b = d * 2; const y = Y(i); const n = b - a;
      if (a) g += box(c, 62, y + 16, a * w - 8, hh - 26, 'none', 12, ` stroke="${SEA}" stroke-width="3" stroke-dasharray="12 10"`) + (a > 3 ? one(c, 78, y + 82, t.wait, a * w - 20, { size: 34, weight: 600, fill: SEAD }) : '');
      g += shadow(c, X(a), y, n * w, hh) + cloth(c, X(a), y, n * w, hh, SEA); let part = 0;
      q.work.forEach((j, h) => { if (h < a || h >= b) return; if (j === i) { part += 1; dry += `M${r1(c.RX(X(h), w))} ${y + 0}h${w}v${hh - 2}h-${w}z`; digits.push([h, y, part]); } else wet.push([X(h) + w / 2, y + 48]); });
      g += one(c, 60, y - 30, `${t.task} ${i + 1}`, 220, { size: 38, weight: 800 }) + one(c, l === 'ar' ? 250 : 236, y - 30, `${t.done} : ${moment(l, d)}`.replace(l === 'fr' ? '' : ' :', l === 'fr' ? '' : ':'), 760, { size: 38, weight: 600, fill: SOAPD }); });
    return on([k], g + `<path d="${dry}" fill="${WHITE}" stroke="${SEA}" stroke-width="3"/>` + digits.map(([h, y, p]) => box(c, X(h) + 2, y + hh - 26, w - 4, 11, SUN) + num(c, X(h) + w / 2, y + 74, p, { size: 40, anchor: 'middle' })).join('') + (wet.length ? drops(c, P, wet, WHITE) : '') + q.end.map((d, i) => pegs(c, [[X(q.from[i]) + 14, Y(i) - 20], [X(d * 2) - 14, Y(i) - 20]]) + sign(c, true, X(d * 2) - 8, Y(i) + hh + 2, 25)).join(''), ` data-k="${k}" data-end="${q.end.join(':')}"`); }).join('');
  // two signs, two words
  const ly = 1326; s += box(c, 60, ly - 34, 48, 52, WHITE, 0, ` stroke="${SEA}" stroke-width="3"`) + num(c, 84, ly + 4, 1, { size: 34, anchor: 'middle' }) + one(c, 126, ly + 6, t.leg[0], 440, { size: 36, weight: 600 }) + box(c, 600, ly - 34, 48, 52, SEA) + `<path d="M${r1(c.X(624))} ${ly - 24}c-9 14-9 22 0 22s9-8 0-22z" fill="${WHITE}"/>` + one(c, 666, ly + 6, t.leg[1], 480, { size: 36, weight: 600 });
  // three numbers
  const y1 = 1378; s += box(c, 60, y1, 1080, 246, NAVY, 20) + KS.map((k) => { const q = simulate(k); return on([k], num(c, 100, y1 + 122, k, { size: 104, fill: WHITE }) + num(c, 720, y1 + 122, dec(l, q.avg), { size: 104, fill: SUN }) + one(c, 330, y1 + 116, moment(l, q.first), 370, { size: 40, weight: 800, fill: WHITE }), ` data-avg="${q.avg}"`); }).join('') + [100, 330, 720].map((x, i) => one(c, x, y1 + 190, t.cards[i], [210, 370, 400][i], { size: 36, weight: 600, fill: SKY })).join('') + KS.map((k) => { const a = dec(l, simulate(k).avg); return on([k], one(c, 738 + room(a.replace(/[.,]/, '')) * 62 + (/[.,]/.test(a) ? 30 : 0), y1 + 122, t.days[Number.isInteger(simulate(k).avg) ? 0 : 1], 130, { size: 40, weight: 700, fill: SUN })); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. five months, one towel per date ────────────────────────────────────
export function revient(t, rtl, k0 = RE_DEF) {
  const c = ctx(rtl); const P = 'cl3'; const H = 1964; const css = [base(P)]; const on = picker(P, css, k0); let s = terrace(c, t, H); const l = t.l; const wd = 29.4; const X = (d) => 228 + (d - 0.5) * wd; const Y = (m) => 470 + (m - 2) * 212; const TW = 172;
  s += RE_OPT.map((k) => on(k, box(c, 60, 240, 1080, 84, NAVY, 16) + one(c, 92, 296, t.way[k], 1020, { size: 42, weight: 800, fill: WHITE }), ` data-way="${k}"`)).join('');
  // the wall: a hatched band for each Friday and Saturday
  const fri = []; for (let m = 2; m <= 6; m += 1) for (let d = 1; d <= new Date(Date.UTC(2027, m, 0)).getUTCDate(); d += 1) if (off(new Date(Date.UTC(2027, m - 1, d)))) fri.push([m, d]);
  s += `<path d="${fri.map(([m, d]) => `M${r1(c.RX(X(d) - wd / 2, wd))} ${Y(m) - 26}h${wd}v176h-${wd}z`).join('')}" fill="#DDE7EF"/>` + many(c, fri.map(([m, d]) => [[X(d) - 10, Y(m) + 146], [X(d) + 10, Y(m) + 126]]), ROPE, 2);
  s += span(2, 6).map((m) => { const n = new Date(Date.UTC(2027, m, 0)).getUTCDate(); return rope(c, 216, 236 + n * wd, Y(m), 0) + one(c, 30, Y(m) + 14, MONTHS[l][m - 1], 176, { size: 38, weight: 800, fill: SEAD }) + many(c, span(1, n).map((d) => [[X(d), Y(m) - 7], [X(d), Y(m) + 7]]), ROPE, 2); }).join('');
  // a towel: the peg is on its day, the towel stays inside the wall
  const towel = (x, col, a, d) => { const m = d.getUTCMonth() + 1; const p = X(d.getUTCDate()); const tx = Math.max(222, Math.min(1146 - TW, p - TW / 2)); const y = Y(m); return shadow(c, tx, y, TW, 130) + sway(P, cloth(c, tx, y, TW, 130, col, ` stroke="${SEA}" stroke-width="3"`) + box(c, tx + 1.5, y + 113, TW - 3, 9, a) + num(c, tx + TW / 2, y + 70, x, { size: 46, anchor: 'middle' }) + mid(c, tx + TW / 2, y + 103, dow(l, d), TW + 14, { size: l === 'en' ? 32 : 33, weight: 600 }), d.getUTCDate()) + pegs(c, [[p, y - 20]]); };
  // planned, then done, late
  const y0 = Y(2); s += box(c, X(1) - 12, y0 + 4, 150, 112, 'none', 8, ` stroke="${BRICK}" stroke-width="4" stroke-dasharray="11 9"`) + num(c, X(1) + 63, y0 + 52, 1, { size: 46, anchor: 'middle', fill: BRICK }) + mid(c, X(1) + 63, y0 + 92, t.plan, 146, { size: 32, weight: 700, fill: BRICK }) + towel(9, WHITE, SOAP, DONE) + sign(c, true, X(9) + 80, y0 + 134, 24) + one(c, X(9) + 102, y0 + 58, t.made, 150, { size: 36, weight: 800, fill: SOAPD }) + many(c, [[[X(1), y0 - 40], [X(9), y0 - 40]], [[X(9) - 14, y0 - 52], [X(9), y0 - 40], [X(9) - 14, y0 - 28]]], BRICK, 5) + one(c, X(9) + 18, y0 - 28, t.late, 420, { size: 36, weight: 700, fill: BRICK });
  // the four dates of the rule; a date moved off the weekend leaves an empty ring and an arrow
  s += RE_OPT.map((k) => on(k, dates(k).map((q) => { const y = Y(q.at.getUTCMonth() + 1); const p = X(q.at.getUTCDate()); let g = towel(q.at.getUTCDate(), q.was ? '#FFF1C4' : WHITE, SEA, q.at); if (q.was) { const o = X(q.was.getUTCDate()); const z = Math.sign(p - o); const lab = shortDay(l, q.was); g += `<circle cx="${r1(c.X(o))}" cy="${y}" r="12" fill="${WHITE}" stroke="${BRICK}" stroke-width="4"/>` + many(c, [[[o, y - 16], [o, y - 36], [p, y - 36], [p, y - 24]]], BRICK, 5) + (z > 0 ? one(c, p + 20, y - 28, lab, 260, { size: 34, weight: 700, fill: BRICK }) : one(c, p - 20, y - 28, lab, 260, { size: 34, weight: 700, fill: BRICK, anchor: 'end' })); } return g; }).join(''), ` data-dates="${dates(k).map((q) => q.at.toISOString().slice(5, 10) + (q.was ? `<${q.was.toISOString().slice(5, 10)}`.replace('<', '~') : '')).join(':')}"`)).join('');
  s += box(c, 60, 1490, 44, 40, '#DDE7EF') + many(c, [[[70, 1522], [94, 1498]]], ROPE, 3) + one(c, 122, 1522, t.band, 460, { size: 35, weight: 600, fill: SOFT });
  // in words
  const y1 = 1552; s += box(c, 60, y1, 1080, 316, WHITE, 18, ` stroke="${SHADE}" stroke-width="4"`) + one(c, 92, y1 + 50, t.next, 640, { size: 36, weight: 800, fill: SEAD }) + RE_OPT.map((k) => on(k, dates(k).map((q, i) => (q.was ? `<circle cx="${r1(c.X(106))}" cy="${y1 + 88 + i * 46}" r="11" fill="none" stroke="${BRICK}" stroke-width="4"/>` : disc(c, 106, y1 + 88 + i * 46, 9, SEA)) + one(c, 134, y1 + 100 + i * 46, dated(l, q), 990, { size: 38, weight: 700, fill: q.was ? BRICK : NAVY })).join('') + one(c, 92, y1 + 292, t.good[k], 1030, { size: 36, weight: 700, fill: SOAPD }))).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. twenty-four socks ──────────────────────────────────────────────────
// the pattern says who the task is assigned to: plain, stripes, dots, heel and toe, zigzag
const KNIT = {
  S: [SEA, ''], K: [SOAP, `<path d="M-22 10H22M-20 72H24M-14 88H46M-16 104H60" stroke="${SOAPD}" stroke-width="7"/>`], A: [WHITE, `<path d="M-10 10h.1M10 10h.1M-10 72h.1M8 78h.1M-4 96h.1M18 98h.1M38 104h.1M12 114h.1M-10 112h.1" stroke="${SEA}" stroke-width="9" stroke-linecap="round"/>`],
  W: [BRICK, `<path d="M-22 0H22V14H-22zM46 90C66 104 60 124 40 124H32C40 114 46 104 46 90zM-22 92-22 96C-22 112-12 124 4 124H6C0 108-8 96-22 92z" fill="${WHITE}"/>`], M: [SUN, `<path d="M-22 12-11 4 0 12 11 4 22 12M-20 80-8 70 4 80 16 70 28 88M-14 104-2 94 10 104 22 94 34 106 46 98" fill="none" stroke="${NAVY}" stroke-width="5"/>`],
};
const STAR = 'M0-17 5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6z';
export function attente(t, rtl, k0 = SO_DEF) {
  const c = ctx(rtl); const P = 'cl4'; const H = 2024; const css = [base(P)]; const on = picker(P, css, k0); let s = terrace(c, t, H); const l = t.l; const zone = 1220; const top = 250;
  const pitch = (k) => Math.min(560, zone / groups(k).length); const ropeY = (k, g) => top + 82 + g * pitch(k); const sag = 16; const PX = 81; const place = (k, i) => { let r; groups(k).forEach((g, j) => { const n = g.ix.indexOf(i); if (n >= 0) { const x = 104 + n * PX; const u = (x - 40) / 1120; r = [x, ropeY(k, j) + 4 * sag * u * (1 - u)]; } }); return r; };
  s += `<defs>${ROLES.map((r) => `<g id="${P}-${r}"><path d="${SOCK}" fill="${KNIT[r][0]}" stroke="${NAVY}" stroke-width="2.5"/>${KNIT[r][1]}<path d="M-22 20H22V60H-22z" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/></g>`).join('')}</defs>` + box(c, 0, 220, 34, 1270, SHADE) + box(c, 1166, 220, 34, 1270, SHADE);
  // the lines, their names and their counts
  s += SO_OPT.map((k) => { const b = largest(k).g; return on(k, groups(k).map((g, j) => { const y = ropeY(k, j); const big = g.g === b; return `<path d="M${r1(c.X(40))} ${r1(y)}Q${c.X(600)} ${r1(y + 2 * sag)} ${r1(c.X(1160))} ${r1(y)}" fill="none" stroke="${big ? BRICK : ROPE}" stroke-width="${big ? 7 : 5}"/>` + (big ? box(c, 52, y - 68, 1096, 50, '#F9E3DB', 10) : '') + num(c, 72, y - 30, g.n, { size: 44, fill: big ? BRICK : NAVY }) + one(c, 144, y - 31, GN[l][g.g], 480, { size: 38, weight: 800, fill: big ? BRICK : NAVY }) + (big ? one(c, 1128, y - 31, t.big, 440, { size: 34, weight: 700, fill: BRICK, anchor: 'end' }) : ''); }).join(''), ` data-sort="${k}" data-counts="${groups(k).map((g) => g.n).join(':')}"`); }).join('');
  // each sock travels to its place
  LATES.forEach((q, i) => { const k = `${P}-s${i}`; const at = (o) => { const [x, y] = place(o, i); return [r1(c.X(x)), r1(y)]; }; SO_OPT.forEach((o) => css.push(`div[data-choice="${o}"]>svg .${k}{transform:translate(${at(o).join('px,')}px)}`)); s += `<g class="${P}-go ${k}" transform="translate(${at(k0).join(' ')})">` + sway(P, `<use href="#${P}-${q.by}"/><text x="0" y="51" style="font-family:var(--font-ibm-plex-arabic),Arial,sans-serif;font-size:32px;font-weight:800" fill="${NAVY}" text-anchor="middle">${q.days}</text>` + (q.client ? `<path transform="translate(34 74)" d="${STAR}" fill="${SUN}" stroke="${NAVY}" stroke-width="2.5"/>` : ''), i) + `<path d="${PEG}" transform="translate(0-18) scale(.8)" fill="${WOOD}" stroke="${WOODD}" stroke-width="2"/></g>`; });
  // the largest group and what to do
  const y1 = 1500; s += box(c, 60, y1, 1080, 160, NAVY, 18) + SO_OPT.map((k) => { const b = largest(k); return on(k, num(c, 92, y1 + 114, b.n, { size: 100, fill: SUN }) + DOIT[l][k].map((w, i) => one(c, 236, y1 + 68 + i * 54, w, 890, { size: 38, weight: i ? 600 : 800, fill: WHITE })).join(''), ` data-big="${b.g}:${b.n}"`); }).join('');
  // the legend
  const y2 = 1716; s += one(c, 60, y2, t.leg, 1080, { size: 34, weight: 700, fill: SEAD }) + ROLES.map((r, i) => { const x = [60, 400, 740, 60, 400][i]; const y = y2 + 32 + Math.floor(i / 3) * 80; return `<g transform="translate(${r1(c.X(x + 24))} ${y}) scale(.52)"><use href="#${P}-${r}"/></g>` + one(c, x + 68, y + 42, GN[l][r], 270, { size: 34, weight: 600 }); }).join('') + `<path transform="translate(${r1(c.X(764))} ${y2 + 144})" d="${STAR}" fill="${SUN}" stroke="${NAVY}" stroke-width="2.5"/>` + one(c, 808, y2 + 154, t.star, 340, { size: 34, weight: 600 }) + one(c, 60, y2 + 222, t.num, 1000, { size: 33, weight: 500, fill: SOFT });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one peg per alert ──────────────────────────────────────────────────
export function sonne(t, rtl, s0 = AL_DEF) {
  const c = ctx(rtl); const P = 'cl5'; const H = 1900; const css = [base(P)]; const ALLS = states(AL_OPT); const on = toggler(P, css, s0, AL_OPT); let s = terrace(c, t, H); const l = t.l; const X0 = 140; const px = 24.8; const Y = (p) => 520 + p * 72;
  // the total, per person
  s += each(on, ALLS, (q) => { const a = alerts(q); return [a.total, a.each, a.exact, a.urgent].join(); }, (v) => { const [n, e, ex, u] = v.split(','); return num(c, 60, 372, n, { size: 132, fill: BRICK }) + one(c, 60, 424, t.all[s2(l, +n, 0, 1)], 260, { size: 38, weight: 700 }) + num(c, 430, 362, e, { size: 92 }) + (ex === 'true' ? '' : one(c, 430, 276, t.about, 160, { size: 34, weight: 600, fill: SOFT })) + num(c, 760, 362, u, { size: 92, fill: BRICK }); }, (v) => ` data-total="${v.split(',').filter((_, i) => i !== 2).join(':')}"`) + one(c, 430, 424, t.each, 300, { size: 38, weight: 700 }) + one(c, 760, 424, t.urg, 420, { size: 35, weight: 700 });
  // twelve lines
  s += `<path d="${span(0, PEOPLE - 1).map((p) => `M${r1(c.X(112))} ${Y(p)}H${r1(c.X(1160))}`).join('')}" stroke="${ROPE}" stroke-width="4"/>` + span(0, PEOPLE - 1).map((p) => num(c, 72, Y(p) + 14, p + 1, { size: 36, weight: 700, fill: SOFT, anchor: 'middle' })).join('') + `<path d="M${r1(c.X(112))} ${Y(0) - 24}V${Y(PEOPLE - 1) + 34}" stroke="${NAVY}" stroke-width="8" stroke-linecap="round"/>`;
  const dir = c.rtl ? -1 : 1; const row = (x, y, n) => `M${r1(c.X(x))} ${r1(y)}h${r1(dir * ((n - 1) * px + 0.1))}`; const dash = `stroke-dasharray="0 ${px}" stroke-linecap="round" fill="none"`;
  // urgent: a big round head on a long peg; ordinary: a plain short peg; summary: a folded towel
  s += each(on, ALLS, (q) => JSON.stringify(alerts(q).box), (v) => { const B = JSON.parse(v); const U = B.map((b, p) => [X0, Y(p), b.urgent]).filter((q) => q[2]); const S = B.map((b, p) => (b.held ? [X0 + b.urgent * px, Y(p)] : null)).filter(Boolean); const N = B.map((b, p) => [X0 + b.urgent * px + (b.held ? 58 : 0), Y(p), b.now]).filter((q) => q[2]);
    return (N.length ? `<path d="${N.map(([x, y, n]) => span(0, n - 1).map((i) => `M${r1(c.X(x + i * px))} ${y - 13}v28`).join('')).join('')}" stroke="${SEA}" stroke-width="10" fill="none"/>` : '') + S.map(([x, y]) => box(c, x - 8, y - 20, 48, 40, SUN, 6, ` stroke="${NAVY}" stroke-width="3"`)).join('') + many(c, S.map(([x, y]) => [[x - 6, y - 4], [x + 38, y - 4]]), NAVY, 3) + mv(P, 'pl 1.5s ease-in-out infinite', `<path d="${U.map(([x, y, n]) => span(0, n - 1).map((i) => `M${r1(c.X(x + i * px))} ${y - 14}v40`).join('')).join('')}" stroke="${BRICK}" stroke-width="7" fill="none"/><path d="${U.map(([x, y, n]) => row(x, y - 16, n)).join('')}" stroke="${BRICK}" stroke-width="20" ${dash}/>`); }, (v) => { const B = JSON.parse(v); const add = (k) => B.reduce((a, b) => a + (k === 'held' ? (b.held ? 1 : 0) : b[k]), 0); return ` data-pegs="${add('urgent')}:${add('held')}:${add('now')}"`; });
  // the legend, then the four rules
  const y1 = 1430; const lx = [60, 420, 790]; s += many(c, [[[lx[0] + 14, y1 - 14], [lx[0] + 14, y1 + 22]]], BRICK, 7) + disc(c, lx[0] + 14, y1 - 16, 11, BRICK) + many(c, [[[lx[1] + 10, y1 - 13], [lx[1] + 10, y1 + 15]]], SEA, 10, '').replace('stroke-linecap="round"', '') + box(c, lx[2], y1 - 20, 48, 40, SUN, 6, ` stroke="${NAVY}" stroke-width="3"`) + many(c, [[[lx[2] + 2, y1 - 4], [lx[2] + 46, y1 - 4]]], NAVY, 3) + t.leg.map((w, i) => one(c, lx[i] + [44, 36, 66][i], y1 + 12, w, 270, { size: 36, weight: 600 })).join('');
  AL_OPT.forEach((k, i) => { const y = 1476 + i * 82; const yes = ALLS.filter((q) => q[k]); const no = ALLS.filter((q) => !q[k]); s += on(yes, box(c, 60, y, 1080, 70, WHITE, 12, ` stroke="${SOAPD}" stroke-width="5"`) + sign(c, true, 106, y + 35, 24) + one(c, 152, y + 48, t.rule[k], 970, { size: 38, weight: 800 }), ` data-rule="${k}"`) + on(no, box(c, 60, y, 1080, 70, 'none', 12, ` stroke="${ROPE}" stroke-width="3" stroke-dasharray="10 9"`) + disc(c, 106, y + 35, 21, 'none', ` stroke="${ROPE}" stroke-width="4"`) + one(c, 152, y + 48, t.rule[k], 970, { size: 38, weight: 500, fill: SOFT })); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const W3 = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
const toggles = (k, opts, def) => (l) => { const q = W3(l)[k]; return { type: 'toggles', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v], on: def[v] })), readout: q.say }; };
export const messagesControls = toggles('messages', ME_OPT, ME_DEF);
export const secheControls = (l) => { const q = W3(l).seche; return { type: 'range', label: q.label, min: SI.min, max: SI.max, step: SI.step, default: SI.def, format: q.format, readout: q.say }; };
export const revientControls = choice('revient', RE_OPT, RE_DEF);
export const attenteControls = choice('attente', SO_OPT, SO_DEF);
export const sonneControls = toggles('sonne', AL_OPT, AL_DEF);
