// Bespoke animated figures for the 2027 post "Logiciel affichage dynamique" (the screen is written for the person who passes).
// One world: counted cross-stitch on linen. Ecru linen with a visible weave, floss in cranberry, bottle green, deep blue, saffron and
// black, a round beech hoop with its brass screw, a needle with a tail of floss, a skein, a paper chart, a hem of drawn thread. One
// stitch is one point of the screen: every motif is a small grid of X, written as run-length rows filled with one <pattern>.
//  coverArt():   the cover; a hoop with a loaf being stitched, a chart and a skein, away from the title.
//  boucle():     reader-driven range (data-v, messages in the loop): a long band sampler, one motif per message, 100 beads.
//  pas():        reader-driven choice (data-choice, pitch of a panel): the same loaf stitched fine to coarse, a distance rule.
//  antenne():    reader-driven range (data-v, moment of the day): the hoop as a dial of 24 hours with three rings of stitches.
//  incidents():  reader-driven toggles (data-t-...: safeguards): sixteen squares of linen pinned on a paper chart.
//  mots():       reader-driven choice (data-choice, who reads): three samplers with the 26-, 11- and 4-word versions.
// A state never relies on colour alone: a sign, a number, missing stitches or a word goes with it. Words are set as normal text, never
// as stitched letters: Arabic letters must stay joined. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, dec, LO, MSG, VIEW, loop, PI_OPT, PI_DEF, WIDE, PIECE, pitch, RULES, HOURS, HO, active, onAir, clock, SA_OPT, SA_DEF, INC, seenBy, INCW, PL_OPT, PL_DEF, TXT, wordsOf, LEN, room4, passes,
} from './point-de-croix-strings.mjs';

export const STRINGS = DRAWN;

const LINEN = '#EBE1CB'; const WEAVE = '#D3C5A6'; const PAPER = '#FBF8F0'; const INK = '#211C17'; const DIM = '#6A5D49'; const HOLE = '#B9A985'; const BEECH = '#DDB57F'; const BEECHD = '#8A5F33'; const BRASS = '#C9992F'; const BRASSD = '#6F5112'; const STEEL = '#8E979E';
const FLOSS = { c: '#A5153F', g: '#0E5B3D', b: '#1D3F80', s: '#DA9713', k: INK }; const WHITE = '#FFFDF7';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
// a number followed by an Arabic unit, or a range of hours, is read from the right
const unit = (c, x, y, str, o = {}) => (c.rtl ? say(c, x, y, str, { size: 40, weight: 800, fill: INK, ...o }) : num(c, x, y, str, o));
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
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

// ── linen, floss, wood ────────────────────────────────────────────────────
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-rw{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}@keyframes ${P}-nd{0%,100%{transform:none}50%{transform:translate(7px,-9px)}}@keyframes ${P}-pl{0%,100%{opacity:.78}50%{opacity:1}}@keyframes ${P}-sl{0%,100%{transform:none}50%{transform:translateX(24px)}}`;
// stitches appear row by row
const rows = (P, inner, d = 0, n = 11) => mv(P, `rw 1.1s steps(${n}) ${r1(d)}s both`, inner);
// one pattern of the weave for each ground, one pattern of X for each colour and each size of stitch
const weave = (P, k, ground, thread) => `<pattern id="${P}-${k}" width="8" height="8" patternUnits="userSpaceOnUse"><path fill="${ground}" d="M0 0h8v8H0z"/><path d="M0 1h5M4 5h4M2 3v4M6-1v4" stroke="${thread}" stroke-width="1.3" opacity=".6"/></pattern>`;
const xs = (P, col, s) => `<pattern id="${P}-${col}${s}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><path d="M${r1(s * 0.2)} ${r1(s * 0.2)}l${r1(s * 0.6)} ${r1(s * 0.6)}m0-${r1(s * 0.6)}l-${r1(s * 0.6)} ${r1(s * 0.6)}" stroke="${FLOSS[col] || col}" stroke-width="${r1(s * 0.3)}" stroke-linecap="round"/></pattern>`;
// holes of the cloth where a stitch is missing
const holes = (P, s) => `<pattern id="${P}-o${s}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><circle cx="${s / 2}" cy="${s / 2}" r="${r1(s * 0.17)}" fill="${HOLE}"/></pattern>`;
// a grid of letters becomes run-length rows, one path per colour; equal rows are merged in height
const runs = (G, s, k) => { let d = ''; G.forEach((row, y) => { let x = 0; while (x < row.length) { if (row[x] === k) { let e = x; while (row[e] === k) e += 1; d += `M${x * s} ${y * s}h${(e - x) * s}v${s}h-${(e - x) * s}z`; x = e; } else x += 1; } }); return d; };
const stitch = (P, G, s, only) => [...new Set(G.join(''))].filter((k) => k !== '.' && k !== ' ').map((k) => `<path d="${runs(G, s, k)}" fill="url(#${P}-${only || k}${s})"/>`).join('');
const at = (x, y, inner) => `<g transform="translate(${r1(x)} ${r1(y)})">${inner}</g>`;
// a drawn-thread hem: the threads of one direction are pulled out, the others stay
const hem = (P) => `<pattern id="${P}-h" width="12" height="16" patternUnits="userSpaceOnUse"><path fill="${DIM}" opacity=".55" d="M0 0h12v16H0z"/><path d="M2 0l4 8-4 8M10 0L6 8l4 8" stroke="${LINEN}" stroke-width="2.6" fill="none"/></pattern>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}M${r1(x + s)} ${r1(y - s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const sign = (x, y, ok, r = 20) => disc(x, y, r, ok ? FLOSS.g : FLOSS.c, ` stroke="${WHITE}" stroke-width="3"`) + (ok ? tick(x, y, r * 0.44, WHITE, 5) : cross(x, y, r * 0.34, WHITE, 5));
// a needle, its point at 0 0, lying towards the upper right, with a tail of floss
const needle = (P, x, y, col, tail, turn = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${turn})">${mv(P, 'nd 2.6s ease-in-out infinite', line('M0 0L64-64', STEEL, 6) + line('M50-50l8-8', INK, 2.5) + (tail ? line(tail, col, 5) : ''))}</g>`;
const ground = (c, t, H, P, fill, col, col2) => open(H, t.title, t.alt) + `<defs>${weave(P, 'w', LINEN, WEAVE)}${fill === LINEN ? '' : weave(P, 'd', fill, WHITE).replace('opacity=".6"', 'opacity=".09"')}</defs>` + box(c, 0, 0, 1200, H, `url(#${P}-${fill === LINEN ? 'w' : 'd'})`) + one(c, 60, 92, t.title, 1080, { size: 58, weight: 800, fill: col }) + one(c, 60, 150, t.header, 1080, { size: 36, weight: 600, fill: col2 });
const foot = (c, H, note, fill = INK) => box(c, 0, H - 74, 1200, 74, fill) + one(c, 60, H - 26, note, 1080, { size: 34, weight: 700, fill: WHITE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── the grids ─────────────────────────────────────────────────────────────
const M = Object.fromEntries(Object.entries({
  pain: '..k...k..../...k...k.../..k...k..../.........../..sssssss../.ssksskskss/sskssksskss/sssssssssss/.sssssssss./.........../bbbbbbbbbbb',
  tasse: '...k..k..../..k..k...../...k..k..../.........../ccccccccc../cccccccccc./ccccccccc.c/ccccccccc.c/.cccccccc../..cccccc.../bbbbbbbbbb.',
  feuille: '.......ggg./.....ggggg./....gggkgg./...gggkggg./..gggkgggg./..ggkgggg../.ggkgggg.../.gkgggg..../.kggg....../k........../...........',
  cle: '.ssss....../ss..ss...../s....s...../s....s...../ss..ss...../.ssss....../..ss......./..ssss...../..ss......./..sssss..../..ss.......',
  poisson: '.........../....bbb..../..bbbbbb..b/.bbbbbbb.bb/bbkbbbbbbbb/bbbbbbbbbb./bbbbbbbbbbb/.bbbbbbb.bb/..bbbbbb..b/....bbb..../...........',
  bateau: '.....k...../.....kc..../.....kcc.../....skccc../...sskcccc./..ssskccccc/.sssskccccc/.....k...../bbbbbbbbbbb/.bbbbbbbbb./..bbbbbbb..',
  parapluie: '.....k...../...ccccc.../.ccccccccc./ccccccccccc/c.cc.k.cc.c/.....k...../.....k...../.....k...../.....k.k.../.....kkk.../...........',
  cloche: '.....k...../....sss..../...sssss.../...sssss.../..sssssss../..sssssss../..sssssss../.sssssssss./sssssssssss/....kkk..../.....k.....',
  soleil: '.....s...../.s...s...s./..s.....s../....sss..../...sssss.../ss.sssss.ss/...sssss.../....sss..../..s.....s../.s...s...s./.....s.....',
  pomme: '......kg.../.....kggg../....k.g..../.ccc.ccc.../cccccccccc./cccccccccc./cccccccccc./cccccccccc./.cccccccc../..cccccc.../...cc.cc...',
  maison: '.....c...../....ccc..../...ccccc.../..ccccccc../.ccccccccc./ccccccccccc/.bbbbbbbbb./.bkkbbbssb./.bkkbbbssb./.bkkbbbbbb./.bkkbbbbbb.',
  heure: '...bbbbb.../.bb.....bb./.b...k...b./b....k....b/b....k....b/b....kkk..b/b.........b/b.........b/.b.......b./.bb.....bb./...bbbbb...',
  reseau: '..bbbbbbb../.bbbbbbbbb./bb.......bb/...bbbbb.../..bbbbbbb../..b.....b../....bbb..../....b.b..../.........../.....b...../....bbb....',
  courant: '.....sss.../....sss..../....sss..../...sss...../...ssssss../..ssssss.../.....sss.../....sss..../....ss...../...ss....../...s.......',
  fige: 'kkkkkkkkkkk/k.........k/k..bb.bb..k/k..bb.bb..k/k..bb.bb..k/k..bb.bb..k/k..bb.bb..k/k.........k/kkkkkkkkkkk/....kkk..../..kkkkkkk..',
  fichier: '.gggggg..../.g....gg.../.g....ggg../.g......g../.g.gggg.g../.g......g../.g.gggg.g../.g......g../.g.gggg.g../.g......g../.gggggggg..',
  promo: '......ccccc/.....cccccc/....cccc..c/...ccccc..c/..ccccccccc/.cccccccccc/ccccccccccc/.cccccccc../..cccccc.../...cccc..../....cc.....',
  debranche: '...k...k.../...k...k.../..ggggggg../..ggggggg../..ggggggg../...ggggg.../....ggg..../.....g...../.....g...../....g....../..gg.......',
  dalle: 'kkkkkkkkkkk/kbbb.bbbbbk/kbbbb.bbbbk/kbbb.bbbbbk/kbb.bbb.bbk/kb.bbb.bbbk/kbbb.b.bbbk/kbbbb.bbbbk/kkkkkkkkkkk/....kkk..../..kkkkkkk..',
}).map(([k, v]) => [k, v.split('/')]));
// twelve messages, the first one is the reader's
const BAND = ['pain', 'tasse', 'feuille', 'cle', 'poisson', 'bateau', 'parapluie', 'cloche', 'soleil', 'pomme', 'maison', 'heure'];
// the loaf as a shape, so that it can be stitched with any number of points: k steam and cuts, s crust, b the board
const loaf = (u, v) => { const wav = (x0) => Math.abs(u - x0 - 0.03 * Math.sin(v * 24)) < 0.024 && v > 0.07 && v < 0.33; if (wav(0.32) || wav(0.52) || wav(0.72)) return 'k'; const e = ((u - 0.5) / 0.44) ** 2 + ((v - 0.62) / 0.21) ** 2; if (e < 1) { if ([0.3, 0.5, 0.7].some((x) => Math.abs(u - x + (v - 0.55) * 0.55) < 0.026 && v > 0.47 && v < 0.67)) return 'k'; return e > 0.72 && v > 0.62 ? 'c' : 's'; } return v > 0.86 && v < 0.94 && u > 0.04 && u < 0.96 ? 'b' : '.'; };
const sample = (n) => span(0, n - 1).map((y) => span(0, n - 1).map((x) => loaf((x + 0.5) / n, (y + 0.5) / n)).join(''));

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'px0'; const H = 670; const cx = c.X(954); const cy = 318; const R = 196; const n = 26; const s1 = 12;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${weave(P, 'w', LINEN, WEAVE)}${weave(P, 'd', FLOSS.g, WHITE).replace('opacity=".6"', 'opacity=".1"')}${['c', 's', 'b', 'k'].map((k) => xs(P, k, s1)).join('')}${holes(P, s1)}${hem(P)}<pattern id="${P}-p" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16" fill="none" stroke="${FLOSS.b}" stroke-width="1" opacity=".45"/></pattern></defs>`;
  s += box(c, 0, 0, 1200, H, `url(#${P}-w)`) + box(c, 744, 0, 456, H, `url(#${P}-d)`) + `<rect x="${c.RX(728, 16)}" y="0" width="16" height="${H}" fill="url(#${P}-h)"/>`;
  // the paper chart, pinned under the hoop
  s += `<g transform="rotate(${c.rtl ? 5 : -5} ${c.X(1070)} 560)">${box(c, 980, 452, 190, 190, PAPER)}${box(c, 988, 460, 176, 176, `url(#${P}-p)`)}${[0, 1, 2, 3].map((i) => box(c, 1004 + i * 34, 590 - i * 6, 26, 12 + i * 6, [FLOSS.c, FLOSS.s, FLOSS.b, FLOSS.k][i])).join('')}</g>`;
  // the skein
  s += at(c.X(850), 592, [-22, -11, 0, 11, 22].map((d) => line(`M-62 ${d}q62 ${d * 0.5} 124 0`, FLOSS.c, 9)).join('') + `<rect x="-22" y="-32" width="44" height="64" rx="4" fill="${PAPER}"/><path d="M-14-14h28M-14 0h28M-14 14h18" stroke="${INK}" stroke-width="4"/>`);
  // the hoop: two rings of beech, the brass screw at the top
  s += `<rect x="${cx - 24}" y="${cy - R - 58}" width="48" height="34" rx="5" fill="${BRASS}" stroke="${BRASSD}" stroke-width="4"/>` + line(`M${cx - 46} ${cy - R - 41}h92`, BRASSD, 7) + disc(cx + 8, cy + 14, R + 24, '#06301F', ' opacity=".55"') + disc(cx, cy, R + 24, BEECH, ` stroke="${BEECHD}" stroke-width="5"`) + disc(cx, cy, R + 8, 'none', ` stroke="${BEECHD}" stroke-width="3"`) + disc(cx, cy, R, `url(#${P}-w)`, ` stroke="${BEECHD}" stroke-width="4"`);
  const G = sample(n); const x0 = cx - (n * s1) / 2; const y0 = cy - (n * s1) / 2 - 16; s += at(x0, y0, rows(P, stitch(P, G, s1), 0.2, n));
  // four words to stitch: three are done, the needle is on the fourth
  const wy = cy + 142; const W = [5, 4, 1, 4]; let x = 0; const sum = 14 + 3; const wx = cx - (sum * s1) / 2; W.forEach((w, i) => { const X = c.rtl ? sum - x - w : x; const y = 0; const full = i < 3 ? w : 2; s += at(wx + X * s1, wy + y, `<rect width="${w * s1}" height="${s1}" fill="url(#${P}-o${s1})"/><rect x="${c.rtl ? (w - full) * s1 : 0}" width="${full * s1}" height="${s1}" fill="url(#${P}-c${s1})"/>`); x += w + 1; });
  const px = c.rtl ? wx + 2 * s1 : wx + 15 * s1; s += `<g transform="translate(${r1(px)} ${wy + 6})${c.rtl ? ' scale(-1 1)' : ''}">${mv(P, 'nd 2.6s ease-in-out infinite', line('M0 0L78-52', STEEL, 7) + line('M62-41l9-6', INK, 3) + line('M66-44c50-20 40 60 70 70', FLOSS.c, 5))}</g>`;
  s += one(c, 60, 104, t.eyebrow, 640, { size: 32, weight: 700, fill: FLOSS.c });
  t.title.forEach((l, k) => { s += one(c, 56, 226 + k * 116, l, 660, { size: t.titleSize, weight: 800 }); });
  s += one(c, 60, 540, t.subtitle[0], 660, { size: 36, weight: 700 }) + one(c, 60, 588, t.subtitle[1], 660, { size: 36, weight: 700, fill: FLOSS.g }) + one(c, 60, 644, 'symloop.com', 300, { size: 32, weight: 700, fill: DIM });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. a long band sampler ────────────────────────────────────────────────
export function boucle(t, rtl, v0 = LO.def) {
  const c = ctx(rtl); const P = 'px1'; const H = 1376; const css = [base(P)]; const KS = span(LO.min, LO.max); const on = ranger(P, css, v0); let s = ground(c, t, H, P, FLOSS.g, WHITE, '#F3D48B'); const l = t.l; const sec = l === 'ar' ? 'ث' : 's'; const w = 92; const x0 = 48; const y0 = 318; const z = 7;
  s += `<defs>${['c', 'g', 'b', 's', 'k'].map((k) => xs(P, k, z)).join('')}${holes(P, z)}${hem(P)}<pattern id="${P}-e" width="42" height="42" patternUnits="userSpaceOnUse"><circle cx="21" cy="21" r="14" fill="none" stroke="${HOLE}" stroke-width="3"/></pattern><pattern id="${P}-f" width="42" height="42" patternUnits="userSpaceOnUse"><circle cx="21" cy="21" r="17" fill="${FLOSS.c}"/><path d="M14 14l14 14M28 14l-14 14" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/></pattern></defs>`;
  // the band, from one edge to the other, with its two drawn-thread hems
  s += box(c, 0, y0 - 40, 1200, 200, `url(#${P}-w)`) + [y0 - 32, y0 + 128].map((y) => `<rect x="0" y="${y}" width="1200" height="16" fill="url(#${P}-h)"/>`).join('');
  BAND.forEach((k, i) => { const x = c.RX(x0 + i * w, w) + 7.5; s += at(x, y0 + 18, on(KS.filter((n) => n <= i), `<rect width="77" height="77" fill="url(#${P}-o${z})"/>`) + on(KS.filter((n) => n > i), rows(P, stitch(P, M[k], z), i * 0.05), ` data-msg="${i + 1}"`)); });
  s += box(c, x0 + 1, y0 + 8, w - 2, 98, 'none', 8, ` stroke="${FLOSS.c}" stroke-width="5"`) + one(c, x0, y0 + 208, t.yours, 200, { size: 34, weight: 700, fill: WHITE });
  // twenty seconds, at the scale of the band: a person sees this much of it
  const vw = (VIEW / MSG) * w; const bx = c.RX(x0 + 10, vw); s += mv(P, 'sl 6s ease-in-out infinite', line(`M${r1(bx)} ${y0 - 58}v-22h${r1(vw)}v22`, '#F3D48B', 6)) + one(c, x0 + 6, y0 - 96, t.view, 1000, { size: 34, weight: 600, fill: WHITE });
  // where the loop starts again
  s += KS.map((n) => { const x = c.X(x0 + n * w); const a = n < 4 ? 'start' : 'end'; return on(n, line(`M${r1(x)} ${y0 - 14}v160`, FLOSS.c, 6) + unit(c, x0 + n * w + (n < 4 ? 14 : 0), y0 + 208, `${loop(n).len} ${sec}`, { size: 46, fill: '#F3D48B', anchor: a }), ` data-len="${loop(n).len}"`); }).join('').replace(new RegExp(`x="${c.X(x0 + w + 14)}"`), `x="${c.X(x0 + w + 80)}"`);
  // one hundred beads
  const yb = 624; const B = 42; const bx0 = (1200 - 25 * B) / 2; s += box(c, 40, yb - 72, 1120, 292, `url(#${P}-w)`, 12) + one(c, 76, yb - 20, t.beads, 1040, { size: 36, weight: 700 }) + at(bx0, yb + 12, `<rect width="${25 * B}" height="${4 * B}" fill="url(#${P}-e)"/>`);
  s += KS.map((n) => { const p = loop(n).pct; const full = Math.floor(p / 25); const rest = p - full * 25; const rw = r1(rest * B); return on(n, at(bx0, yb + 12, (full ? `<rect width="${25 * B}" height="${full * B}" fill="url(#${P}-f)"/>` : '') + (rest ? `<g transform="translate(${c.rtl ? r1(25 * B - Math.ceil(rest) * B) : 0} ${full * B})"><rect x="${c.rtl ? r1(Math.ceil(rest) * B - rw) : 0}" width="${rw}" height="${B}" fill="url(#${P}-f)"/></g>` : '')), ` data-beads="${p}"`); }).join('');
  // the result, and how it is computed
  const y1 = 884; s += box(c, 40, y1, 1120, 370, PAPER, 12) + KS.map((n) => { const q = loop(n); return on(n, num(c, 80, y1 + 162, dec(l, q.pct), { size: 156, fill: FLOSS.c }) + unit(c, 1120, y1 + 162, `${q.len} ${sec}`, { size: 110, fill: FLOSS.g, anchor: 'end' }) + num(c, 600, y1 + 316, `(${VIEW} − ${MSG}) ÷ ${q.len}${n === 1 ? ' > 1' : ` = ${dec(l, q.pct)}${l === 'fr' ? ' ' : ''}%`}`, { size: 60, weight: 700, anchor: 'middle' }), ` data-pct="${q.pct}"`); }).join('') + one(c, 80, y1 + 218, t.big, 560, { size: 38, weight: 600 }) + one(c, 1120, y1 + 218, t.len, 440, { size: 38, weight: 600, anchor: 'end' }) + `<rect x="80" y="${y1 + 240}" width="1040" height="8" fill="${FLOSS.s}"/>`;
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the same loaf, fine to coarse ──────────────────────────────────────
export function pas(t, rtl, k0 = PI_DEF) {
  const c = ctx(rtl); const P = 'px2'; const H = 1636; const css = [base(P)]; const on = picker(P, css, k0); let s = ground(c, t, H, P, FLOSS.b, WHITE, '#F3D48B'); const l = t.l; const S = 480; const u = l === 'ar' ? 'مم' : 'mm'; const mt = l === 'ar' ? 'م' : 'm';
  const siz = Object.fromEntries(PI_OPT.map((k) => [k, S / pitch(k).n])); s += `<defs>${PI_OPT.map((k) => ['c', 's', 'b', 'k'].map((f) => xs(P, f, siz[k])).join('')).join('')}${PI_OPT.map((k) => { const n = pitch(k).n; return `<g id="${P}-g${n}">${stitch(P, sample(n), siz[k])}</g>`; }).join('')}</defs>`;
  // the large piece
  const x0 = c.RX(76, S); const y0 = 206; s += `<rect x="${x0 - 22}" y="${y0 - 14}" width="${S + 44}" height="${S + 44}" rx="6" fill="#0C1E44"/><rect x="${x0 - 28}" y="${y0 - 22}" width="${S + 56}" height="${S + 44}" rx="6" fill="url(#${P}-w)"/>` + PI_OPT.map((k) => on(k, at(x0, y0, rows(P, `<use href="#${P}-g${pitch(k).n}"/>`, 0, pitch(k).n)), ` data-n="${pitch(k).n}"`)).join('');
  s += line(`M${x0} ${y0 + S + 50}h${S}M${x0} ${y0 + S + 38}v24M${x0 + S} ${y0 + S + 38}v24`, '#F3D48B', 5) + mid(c, 76 + S / 2, y0 + S + 96, t.piece, 520, { size: 36, weight: 700, fill: '#F3D48B' });
  // the four samples, always there; the one we look at has a frame and a tick
  PI_OPT.forEach((k, i) => { const x = 632 + (i % 2) * 262; const y = 184 + Math.floor(i / 2) * 296; const rx = c.RX(x, 230); s += `<rect x="${rx}" y="${y}" width="230" height="196" rx="4" fill="url(#${P}-w)"/>` + `<g transform="translate(${rx + 35} ${y + 14}) scale(${r1(160 / S * 100) / 100})"><use href="#${P}-g${pitch(k).n}"/></g>` + unit(c, x + 6, y + 244, `${dec(l, k)} ${u}`, { size: 42, fill: WHITE }) + on(k, `<rect x="${rx - 6}" y="${y - 6}" width="242" height="208" rx="6" fill="none" stroke="${FLOSS.s}" stroke-width="9"/>` + sign(c.X(x + 204), y + 230, true, 19), ` data-pick="${k}"`); });
  // the distance rule: 0 to 40 metres
  const y1 = 872; const X = (m) => 80 + m * 26; s += one(c, 80, y1 + 4, t.far, 640, { size: 38, weight: 700, fill: WHITE }) + `<rect x="80" y="${y1 + 92}" width="1040" height="34" rx="4" fill="${BEECH}" stroke="${BEECHD}" stroke-width="4"/>` + `<path d="${span(0, 40, 2).map((m) => `M${r1(c.X(X(m)))} ${y1 + 92}v${m % 10 ? 12 : 22}`).join('')}" stroke="${INK}" stroke-width="4"/>` + span(0, 40, 10).map((m) => unit(c, X(m), y1 + 172, `${m}${m === 40 ? ` ${mt}` : ''}`, { size: 36, weight: 700, fill: WHITE, anchor: m === 40 ? 'end' : m ? 'middle' : 'start' })).join('');
  s += PI_OPT.map((k) => { const q = pitch(k); const x = c.X(X(Number(q.m))); return line(`M${r1(x)} ${y1 + 82}v54`, '#F3D48B', 5) + on(k, mv(P, 'pl 2.6s ease-in-out infinite', `<path d="M${c.X(80)} ${y1 + 109}H${r1(x)}" stroke="${FLOSS.c}" stroke-width="14"/>`) + disc(x, y1 + 109, 17, FLOSS.c, ` stroke="${WHITE}" stroke-width="5"`) + unit(c, 1120, y1 + 60, `${dec(l, q.m)} ${mt}`, { size: 88, fill: '#F3D48B', anchor: 'end' }), ` data-m="${q.m}"`); }).join('') + one(c, 80, y1 + 52, t.about, 300, { size: 34, weight: 500, fill: WHITE });
  // points and characters
  const y2 = 1084; s += box(c, 40, y2, 1120, 446, `url(#${P}-w)`, 10) + PI_OPT.map((k) => { const q = pitch(k); return on(k, num(c, 76, y2 + 112, q.pts, { size: 112, fill: FLOSS.b }) + num(c, 640, y2 + 112, q.chars, { size: 112, fill: FLOSS.c }), ` data-pts="${q.pts}:${q.chars}"`); }).join('');
  s += t.pts.map((w, i) => one(c, 76, y2 + 164 + i * 44, w, 520, { size: 38, weight: 600 })).join('') + t.chars.map((w, i) => one(c, 640, y2 + 164 + i * 44, w, 480, { size: 38, weight: 600 })).join('') + one(c, 76, y2 + 286, t.line, 1050, { size: 36, weight: 700 });
  s += PI_OPT.map((k) => { const n = pitch(k).chars; const cw = 1048 / (pitch(k).pts / 12); return on(k, `<path d="${span(0, n - 1).map((i) => `M${r1(c.rtl ? 1124 - (i + 1) * cw : 76 + i * cw)} ${r1(y2 + 352 - Math.max(30, cw * 1.6) / 2)}h${r1(cw * 0.78)}v${r1(Math.max(30, cw * 1.6))}h-${r1(cw * 0.78)}z`).join('')}" fill="${FLOSS.c}"/>`, ` data-line="${n}"`); }).join('') + line(`M76 ${y2 + 410}h1048`, FLOSS.s, 6);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the hoop as a dial of twenty-four hours ────────────────────────────
const RING = { 1: 256, 2: 312, 3: 368 }; const INKOF = { urgent: 'c', matin: 's', midi: 's', soir: 's', base: 'g' }; const ICON = { base: 'maison', matin: 'tasse', midi: 'poisson', urgent: 'cloche', soir: 'cle' };
export function antenne(t, rtl, v0 = HO.def) {
  const c = ctx(rtl); const P = 'px3'; const H = 1862; const css = [base(P)]; const KS = span(HO.min, HO.max); const on = ranger(P, css, v0); let s = ground(c, t, H, P, FLOSS.c, WHITE, '#F9DFA0'); const l = t.l; const cx = 600; const cy = 742; const pol = (r, m) => { const a = (m / 1440) * 2 * Math.PI - Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }; const z = 22;
  s += `<defs>${['c', 'g', 'b', 's', 'k'].map((k) => xs(P, k, z)).join('')}</defs>`;
  s += `<rect x="${cx - 28}" y="${cy - 478}" width="56" height="40" rx="6" fill="${BRASS}" stroke="${BRASSD}" stroke-width="4"/>` + disc(cx + 10, cy + 16, 446, '#5C0A22') + disc(cx, cy, 446, BEECH, ` stroke="${BEECHD}" stroke-width="5"`) + disc(cx, cy, 426, 'none', ` stroke="${BEECHD}" stroke-width="3"`) + disc(cx, cy, 402, `url(#${P}-w)`, ` stroke="${BEECHD}" stroke-width="5"`);
  // hours around the wood, a small notch each
  s += `<path d="${span(0, 23).map((h) => { const [a, b] = pol(404, h * 60); const [d, e] = pol(h % 3 ? 414 : 424, h * 60); return `M${r1(a)} ${r1(b)}L${r1(d)} ${r1(e)}`; }).join('')}" stroke="${INK}" stroke-width="5"/>` + span(0, 21, 3).map((h) => { const [x, y] = pol(496, h * 60); return `<text x="${r1(x + (h === 0 ? 74 : 0))}" y="${r1(y + 15 + (h === 0 ? 8 : 0))}" style="font-family:Arial,sans-serif;font-size:42px;font-weight:800" fill="${WHITE}" text-anchor="middle">${h}</text>`; }).join('');
  // three rings: a faint row of holes, then one X every quarter of an hour where a rule holds
  s += Object.values(RING).map((r) => disc(cx, cy, r, 'none', ` stroke="${HOLE}" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"`)).join('');
  s += Object.keys(RULES).map((k) => { const q = RULES[k]; const r = RING[q.rank]; const f = 7; let d = ''; for (let m = q.from + 7.5; m < q.to; m += 15) { const [x, y] = pol(r, m); d += `M${Math.round(x - f)} ${Math.round(y - f)}l14 14m0-14l-14 14`; } return line(d, FLOSS[INKOF[k]], 5.5); }).join('');
  // what is on the screen, in the middle; the needle crosses the three rings
  s += KS.map((i) => { const m = HOURS[i]; const a = active(m); const w = a[0]; const G = M[ICON[w]]; const deg = (m / 1440) * 360; const crossing = [1, 2, 3].map((r) => { const k = a.find((x) => RULES[x].rank === r); if (!k) return ''; const [x, y] = pol(RING[r], m); return sign(x, y, k === w, 21); }).join('');
    const ndl = `<g transform="translate(${cx} ${cy}) rotate(${r1(deg)})">${mv(P, 'pl 2.4s ease-in-out infinite', line('M0-226V-418', STEEL, 9) + line('M0-396V-412', INK, 4))}</g>`;
    return on(i, at(cx - 121, cy - 190, rows(P, stitch(P, G, z), 0, 11)) + mid(c, cx, cy + 116, t.name[w], 400, { size: l === 'ar' ? 46 : 42, weight: 800 }) + ndl + crossing, ` data-air="${w}" data-t="${m}"`); }).join('');
  s += KS.map((i) => on(i, `<text x="${cx}" y="${cy + 182}" style="font-family:Arial,sans-serif;font-size:58px;font-weight:800" fill="${FLOSS.c}" text-anchor="middle">${clock(l, HOURS[i]).replace(/ /g, '\u00a0')}</text>`)).join('');
  // the order of the rules
  const y1 = 1282; const slot = { matin: 0, midi: 0, soir: 0 }; [1, 2, 3].forEach((r) => { const y = y1 + (r - 1) * 164; s += box(c, 40, y, 1120, 146, `url(#${P}-w)`, 8) + num(c, 86, y + 94, r, { size: 70, anchor: 'middle', fill: FLOSS[{ 1: 'c', 2: 's', 3: 'g' }[r]] === FLOSS.s ? '#8A5A00' : FLOSS[{ 1: 'c', 3: 'g' }[r]] }) + one(c, 134, y + 60, t.rows[r - 1], 420, { size: 44, weight: 800 });
    s += each(on, KS, (i) => active(HOURS[i]).find((k) => RULES[k].rank === r) || '-', (k) => { const q = k === '-' ? null : k; if (q) return one(c, 134, y + 114, t.name[q], 460, { size: 38, weight: 600 }) + unit(c, 1120, y + 114, `${clock(l, RULES[q].from)} – ${clock(l, RULES[q].to)}`, { size: 38, weight: 700, anchor: 'end' }); return one(c, 134, y + 114, t.st.off, 460, { size: 38, weight: 500, fill: DIM }); }, (k) => ` data-row="${r}:${k}"`);
    s += each(on, KS, (i) => { const k = active(HOURS[i]).find((x) => RULES[x].rank === r); return !k ? 'off' : k === onAir(HOURS[i]) ? 'win' : 'wait'; }, (k) => (k === 'off' ? '' : one(c, 1060, y + 60, t.st[k], 420, { size: 40, weight: 800, anchor: 'end', fill: k === 'win' ? FLOSS.g : FLOSS.c }) + sign(c.X(1096), y + 46, k === 'win', 21))); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. sixteen squares of linen on a paper chart ──────────────────────────
export function incidents(t, rtl, s0 = SA_DEF) {
  const c = ctx(rtl); const P = 'px4'; const H = 1706; const css = [base(P)]; const ALLS = states(SA_OPT); const on = toggler(P, css, s0, SA_OPT); const l = t.l; const z = 9;
  let s = open(H, t.title, t.alt) + `<defs>${weave(P, 'w', LINEN, WEAVE)}${['c', 'g', 'b', 's', 'k'].map((k) => xs(P, k, z)).join('')}${holes(P, z)}<pattern id="${P}-p" width="100" height="100" patternUnits="userSpaceOnUse"><path fill="${PAPER}" d="M0 0h100v100H0z"/><path d="M20 0v100M40 0v100M60 0v100M80 0v100M0 20h100M0 40h100M0 60h100M0 80h100" stroke="${FLOSS.b}" stroke-width="1" opacity=".22"/><path d="M0 0h100M0 0v100" stroke="${FLOSS.b}" stroke-width="3" opacity=".35"/></pattern></defs>` + box(c, 0, 0, 1200, H, `url(#${P}-p)`) + box(c, 0, 24, 1200, 146, PAPER) + one(c, 60, 92, t.title, 1080, { size: 58, weight: 800 }) + one(c, 60, 150, t.header, 1080, { size: 36, weight: 600, fill: FLOSS.c });
  // four safeguards: a line of green stitches runs along the ones that are ticked
  SA_OPT.forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = 196 + Math.floor(i / 2) * 104; const yes = ALLS.filter((q) => q[k]); s += box(c, x, y, 550, 88, PAPER, 6, ` stroke="${INK}" stroke-width="3"`) + on(yes, box(c, x, y, 550, 88, FLOSS.g, 6) + line(`M${c.RX(x, 550) + 14} ${y + 12}h522M${c.RX(x, 550) + 14} ${y + 76}h522`, '#F3D48B', 4, ' stroke-dasharray="12 9"') + one(c, x + 78, y + 58, t.sg[k], 460, { size: 38, weight: 800, fill: WHITE }) + tick(c.X(x + 42), y + 46, 13, WHITE, 8), ` data-on="${k}"`) + on(ALLS.filter((q) => !q[k]), box(c, x + 24, y + 28, 34, 34, 'none', 3, ` stroke="${INK}" stroke-width="4"`) + one(c, x + 78, y + 58, t.sg[k], 460, { size: 38, weight: 600 })); });
  // the sixteen squares
  const Y0 = 424; const cw = 860 / 3; const ch = 218; INC.forEach((q, i) => { const x = 40 + (i % 4) * cw; const y = Y0 + Math.floor(i / 4) * ch; const X = c.RX(x, 260); const G = M[q.kind]; const cut = G.map((row, yy) => [...row].map((k, xx) => { const d = xx + yy; return d > 7 && d < 13 ? 'x' : k; }).join('')); const gone = cut.map((r) => r.replace(/[^x]/g, '.')); const left = cut.map((r) => r.replace(/x/g, '.')); const seen = ALLS.filter((v) => seenBy(v).includes(i)); const ok = ALLS.filter((v) => !seen.includes(v));
    s += box(c, x + 6, y + 8, 260, 200, FLOSS.b, 0, ' opacity=".18"') + box(c, x, y, 260, 200, `url(#${P}-w)`) + at(X + 80, y + 24, stitch(P, left, z) + `<path d="${runs(gone, z, 'x')}" fill="url(#${P}-o${z})"/>` + on(ok, rows(P, stitch(P, G, z), 0, 11), ` data-ok="${i}"`)) + mid(c, x + 130, y + 180, INCW[l][q.kind], 254, { size: l === 'ar' ? 34 : 33, weight: 700 });
    s += on(seen, box(c, x + 2, y + 2, 256, 196, 'none', 0, ` stroke="${FLOSS.c}" stroke-width="6"`) + line(`M${X + 150} ${y + 72}q18-20 26 4t26-6`, FLOSS.c, 4) + sign(c.X(x + 34), y + 34, false, 20), ` data-seen="${i}"`) + on(ok, sign(c.X(x + 34), y + 34, true, 20)) + disc(c.X(x + 238), y + 20, 9, BRASS, ` stroke="${BRASSD}" stroke-width="3"`); });
  const y2 = Y0 + 4 * ch + 38; s += box(c, 40, y2 - 34, 1120, 64, PAPER, 6) + sign(c.X(76), y2 - 2, true, 18) + one(c, 108, y2 + 10, t.leg[0], 460, { size: 36, weight: 600 }) + sign(c.X(640), y2 - 2, false, 18) + one(c, 672, y2 + 10, t.leg[1], 460, { size: 36, weight: 600 });
  // the count
  const y1 = y2 + 52; s += box(c, 40, y1, 1120, 206, `url(#${P}-w)`, 8, ` stroke="${INK}" stroke-width="3"`) + each(on, ALLS, (q) => seenBy(q).length, (n) => num(c, 76, y1 + 146, n, { size: 144, fill: FLOSS.c }) + one(c, n > 9 ? 262 : 184, y1 + 86, t.seen[s2(l, n, 0, 1)], 380, { size: 42, weight: 800 }) + one(c, n > 9 ? 262 : 184, y1 + 140, t.by, 400, { size: 36, weight: 600 }), (n) => ` data-n="${n}"`) + each(on, ALLS, (q) => SA_OPT.filter((k) => q[k]).length, (n) => num(c, 1120, y1 + 92, `${n}/4`, { size: 80, fill: FLOSS.g, anchor: 'end' }) + one(c, 1120, y1 + 150, t.on[s2(l, n, 0, 1)], 420, { size: 38, weight: 600, anchor: 'end' }), (n) => ` data-ticked="${n}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one announcement, three samplers ───────────────────────────────────
const few = (l, n) => (l === 'ar' ? (n >= 3 && n <= 10 ? 0 : 1) : s2(l, n, 0, 1));
const lines = (c, W, width, sz, wt) => { const cut = (per) => { const L = [[]]; let n = 0; W.forEach((w, i) => { const k = room(w) + (n ? 1 : 0); if (n + k > per && n) { L.push([]); n = 0; } L[L.length - 1].push(i); n += room(w) + (n ? 1 : 0); }); return L; }; let per = chars(c, width, sz, wt); const N = cut(per).length; while (per > 8 && cut(per - 1).length === N) per -= 1; return cut(per); };
export function mots(t, rtl, k0 = PL_DEF) {
  const c = ctx(rtl); const P = 'px5'; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; const sizes = [42, 50, l === 'ar' ? 84 : 96]; const lead = [58, 68, 104];
  const parts = TXT[l].map((x, i) => { const W = wordsOf(x); const L = lines(c, W, 1090, sizes[i], i ? 800 : 700); return { W, L, h: L.length * lead[i] + 122 }; }); let y = 512; parts.forEach((p) => { p.y = y; y += p.h + 74; }); const H = y + 56;
  let s = ground(c, t, H, P, '#E7B23C', INK, '#6B0F2B') + `<defs>${hem(P)}${['c', 'g', 'b'].map((k) => xs(P, k, 14)).join('')}</defs>`;
  // the card of the reader
  s += box(c, 40, 190, 1120, 250, PAPER, 8, ` stroke="${INK}" stroke-width="3"`) + PL_OPT.map((k) => { const n = room4(k); const wide = { 4: 90, 8: 90, 30: 170, 180: 260 }[n]; return on(k, one(c, 80, 256, t.who[k], 1040, { size: 46, weight: 800 }) + num(c, 80, 400, n, { size: 130, fill: FLOSS.c }) + one(c, 80 + wide + 24, 396, t.max[few(l, n)], 560, { size: 44, weight: 700 }), ` data-max="${n}"`); }).join('');
  const nx = c.X(1050); s += `<g transform="translate(${r1(nx - (c.rtl ? -20 : 20))} 404)${c.rtl ? ' scale(-1 1)' : ''}">${mv(P, 'nd 2.6s ease-in-out infinite', line('M0 0L64-90', STEEL, 8) + line('M52-74l8-11', INK, 3) + line('M56-80c40-40-120-40-150-10s-60 40-90 26', FLOSS.b, 5))}</g>`;
  parts.forEach((p, i) => { const n = LEN[l][i]; const x = 40; const top = p.y; const ok = PL_OPT.filter((k) => passes(l, k)[i]); const no = PL_OPT.filter((k) => !ok.includes(k));
    // a sampler hung from a beech rod
    s += box(c, x + 12, top + 14, 1108, p.h, '#8B6410', 0, ' opacity=".35"') + box(c, x + 8, top, 1104, p.h, `url(#${P}-w)`) + `<rect x="${c.RX(x + 8, 1104)}" y="${top + p.h - 26}" width="1104" height="16" fill="url(#${P}-h)"/>` + `<rect x="24" y="${top - 18}" width="1152" height="22" rx="11" fill="${BEECH}" stroke="${BEECHD}" stroke-width="4"/>`;
    s += num(c, 80, top + 66, n, { size: 54, fill: FLOSS.b }) + one(c, n > 9 ? 158 : 126, top + 64, t.words[few(l, n)], 200, { size: 40, weight: 700, fill: FLOSS.b });
    s += on(ok, sign(c.X(1090), top + 50, true, 24) + one(c, 1050, top + 64, t.yes, 520, { size: 40, weight: 800, fill: FLOSS.g, anchor: 'end' }), ` data-fit="${n}"`) + on(no, sign(c.X(1090), top + 50, false, 24) + one(c, 1050, top + 64, t.no, 520, { size: 40, weight: 800, fill: FLOSS.c, anchor: 'end' }), ` data-long="${n}"`);
    // the words that can be read are dark, the others are faded and struck through by a thread
    const draw = (lim) => p.L.map((I, j) => { const yy = top + 70 + (j + 1) * lead[i] - (i === 2 ? 8 : 0); const a = I.filter((w) => w < lim).map((w) => p.W[w]).join(' '); const b = I.filter((w) => w >= lim).map((w) => p.W[w]).join(' '); fit(c, I.map((w) => p.W[w]).join(' '), 1090, sizes[i], i ? 800 : 700); const T = text(c, 80, yy, '@', { size: sizes[i], weight: i ? 800 : 700, fill: INK }); return T.replace('@', `${a}${a && b ? ' ' : ''}${b ? `<tspan fill="#857658" text-decoration="line-through">${b}</tspan>` : ''}`); }).join('');
    s += each(on, PL_OPT, (k) => Math.min(room4(k), n), draw, (v) => ` data-read="${n}:${v}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── controls ──────────────────────────────────────────────────────────────
const lab = (l, k) => CONTROLS[l][k]; const opt = (l, k, keys) => keys.map((v) => ({ value: v, label: lab(l, k).options[v] }));
export const boucleControls = (l) => ({ type: 'range', label: lab(l, 'boucle').label, min: LO.min, max: LO.max, step: LO.step, default: LO.def, format: lab(l, 'boucle').format, readout: lab(l, 'boucle').say });
export const pasControls = (l) => ({ type: 'choice', label: lab(l, 'pas').label, options: opt(l, 'pas', PI_OPT), default: PI_DEF, readout: lab(l, 'pas').say });
export const antenneControls = (l) => ({ type: 'range', label: lab(l, 'antenne').label, min: HO.min, max: HO.max, step: HO.step, default: HO.def, format: lab(l, 'antenne').format, readout: lab(l, 'antenne').say });
export const incidentsControls = (l) => ({ type: 'toggles', label: lab(l, 'incidents').label, options: SA_OPT.map((v) => ({ value: v, label: lab(l, 'incidents').options[v], on: SA_DEF[v] })), readout: lab(l, 'incidents').say });
export const motsControls = (l) => ({ type: 'choice', label: lab(l, 'mots').label, options: opt(l, 'mots', PL_OPT), default: PL_DEF, readout: lab(l, 'mots').say });
