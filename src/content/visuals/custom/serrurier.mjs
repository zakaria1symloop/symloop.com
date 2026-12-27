// Bespoke animated figures for the 2027 post "Créer une application Windows" (a program is like a key: neither beautiful nor ugly,
// cut for one lock, tried in the door before leaving).
// One world: the locksmith's bench. Large flat keys of brass and steel with honest cut teeth and drilled bows, hanging from a board
// covered with bottle-green baize; cream cardboard tags on string; a vice, a file, brass filings. A warm lamp shines from one side:
// each metal edge has a thin highlight and throws a short hard shadow.
//  coverArt():  the cover; three keys on their hooks and a fourth one in the vice, away from the title.
//  besoin():    reader-driven toggles (data-t-...: needs): four blanks above, one big key below that gets a tooth per ticked need.
//  donnees():   reader-driven choice (data-choice, the place of the data): a door plate cut open, the key turns or hits a pin.
//  balance():   reader-driven range (data-v, readings that agree): the teeth of one long key are the readings of a scale.
//  gestes():    reader-driven range (data-v, tickets a day): cream tags on a bill spike beside a brass ruler of minutes.
//  vagues():    reader-driven range (data-v, size of the first wave): a board of twenty-four hooks, day numbers on the tags.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Art without words is drawn from left to right and mirrored as a whole for Arabic (art()); words are placed apart.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, kg, sg, sec1, ms, hm, NE, NE_DEF, LEVEL, FORMS, besoin as besoinOf, DO_OPT, DO_DEF, EV, CELLS, DN, CW, donnees as donneesOf,
  READ, PERS, TRUEW, BA, balance as balanceOf, GE, DAYS, gestes as gestesOf, PCS, VA, vagues as vaguesOf,
} from './serrurier-strings.mjs';

export const STRINGS = DRAWN;

const GREEN = '#14473A'; const GREEND = '#0C3027'; const GREENL = '#1F5F4E'; const CREAM = '#F6ECD5'; const CARDD = '#D9C69B'; const INK = '#2B2118'; const INKS = '#6A563C'; const OX = '#8E2023'; const PALE = '#CFE0D2'; const LAMP = '#FFE3A1'; const WOOD = '#7A4B28'; const WOODD = '#4A2B15'; const LEAF = '#1E6A4C';
const BR = ['#F7DF97', '#CB9A34', '#8A6018', '#5E3F0C']; const ST = ['#EEF3F5', '#A3AEB6', '#66727B', '#3D474E'];

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; const q = { size: 36, weight: 600, fill: INK, ...o }; const per = chars(c, width, q.size, q.weight); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); return say(c, x, y, str, q); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}.${P}-hk{transform-box:fill-box;transform-origin:50% 0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const replay = (P, R, k, inner) => [['st', 'hang .8s cubic-bezier(.3,.8,.4,1)'], ['go', 'slide .7s cubic-bezier(.3,.8,.4,1)'], ['dp', 'drop .6s cubic-bezier(.3,.8,.4,1)']].filter(([q]) => inner.includes(`${P}-${q}`)).map(([q, a]) => `${R.map((z) => `${z} .${k} .${P}-${q}`).join(',')}{animation:${P}-${a} both}`).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const KEYS = (P) => `@keyframes ${P}-hang{0%{transform:translate(0,-34px) rotate(-14deg)}55%{transform:rotate(7deg)}80%{transform:rotate(-3deg)}100%{transform:none}}@keyframes ${P}-slide{from{transform:translateX(-90px)}}@keyframes ${P}-drop{from{transform:translateY(-60px)}70%{transform:translateY(4px)}}@keyframes ${P}-swing{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}@keyframes ${P}-glint{from{stroke-dashoffset:0}to{stroke-dashoffset:-900}}@keyframes ${P}-fall{0%{transform:none}70%,100%{transform:translateY(34px)}}@keyframes ${P}-lamp{0%,100%{opacity:1}50%{opacity:.8}}`;

// ── metal, card and baize ─────────────────────────────────────────────────
const metal = (P, id, m, v) => `<linearGradient id="${P}-${id}" ${v ? 'x2="1" y2="0"' : 'x2="0" y2="1"'}><stop offset="0" stop-color="${m[0]}"/><stop offset=".22" stop-color="${m[1]}"/><stop offset=".78" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>`;
const DEFS = (P, h = '') => `<pattern id="${P}-z" width="26" height="22" patternUnits="userSpaceOnUse"><path fill="${GREEN}" d="M0 0h26v22H0z"/><path d="M4 5l3 2M17 3l-2 3M10 15l3-2M22 17l2 2M2 18l2-2" stroke="${GREENL}" stroke-width="1.6" stroke-linecap="round"/><path d="M13 7l2 1M21 9l-2 2M6 11l2 2" stroke="${GREEND}" stroke-width="1.6" stroke-linecap="round"/></pattern><radialGradient id="${P}-l" cx=".12" cy=".04" r="1.05"><stop offset="0" stop-color="${LAMP}" stop-opacity=".42"/><stop offset=".45" stop-color="${LAMP}" stop-opacity=".06"/><stop offset="1" stop-color="#03130F" stop-opacity=".5"/></radialGradient>${metal(P, 'b', BR)}${metal(P, 's', ST)}${h}`;
// a solid metal shape: short hard shadow, body, dark edge, thin highlight pushed towards the lamp
const solid = (P, dd, m = 'b', sw = 4) => { const M = m === 'b' ? BR : ST; return dd.split('|').map((d) => `<path d="${d}" fill="#04140F" fill-rule="evenodd" opacity=".45" transform="translate(9 12)"/><path d="${d}" fill="url(#${P}-${m})" fill-rule="evenodd" stroke="${M[3]}" stroke-width="${sw}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${M[0]}" stroke-width="${r1(sw / 1.8)}" stroke-linejoin="round" transform="translate(-2 -2)" opacity=".7"/>`).join(''); };
const glint = (P, d, w = 6, s = 7, dl = 0) => `<path class="${P}-mv" style="animation:${P}-glint ${s}s linear ${dl}s infinite" d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="60 840" opacity=".85"/>`;
const ring = (r) => `M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`;
// bows: round, square with cut corners, three lobes, oval; always drilled
const BOW = [
  (r) => `${ring(r)}${ring(r1(r * 0.4))}`,
  (r) => { const a = r1(r * 0.55); const b = r1(r * 0.45); return `M${-r} ${-a}l${b} ${-b}h${2 * a}l${b} ${b}v${2 * a}l${-b} ${b}h${-2 * a}l${-b} ${-b}z${ring(r1(r * 0.42))}`; },
  (r) => { const q = r1(r * 0.62); return `M${r1(r * 0.7)} ${-q}a${q} ${q} 0 1 0 ${r1(-r * 0.85)} ${r1(-r * 0.2)}a${q} ${q} 0 1 0 0 ${r1(2 * q + r * 0.4)}a${q} ${q} 0 1 0 ${r1(r * 0.85)} ${r1(-r * 0.2)}z${ring(r1(r * 0.34))}`; },
  (r) => `M${-r} 0a${r} ${r1(r * 0.8)} 0 1 0 ${2 * r} 0a${r} ${r1(r * 0.8)} 0 1 0 ${-2 * r} 0zM${r1(-r * 0.6)} 0a${r1(r * 0.5)} ${r1(r * 0.36)} 0 1 0 ${r} 0a${r1(r * 0.5)} ${r1(r * 0.36)} 0 1 0 ${-r} 0z`,
];
// a small flat key lying to the right: blade to L with V cuts on the upper edge, then (after the bar) the bow at 0, laid over it
const flat = (bow, r, L, h, cuts) => { const x0 = r1(r * 0.86); const n = cuts.length; const st = (L - x0 - r * 0.5 - h) / n; let d = `M${x0} ${-h}h${r1(r * 0.5)}`; cuts.forEach((k) => { d += `l${r1(st * 0.32)} ${k}h${r1(st * 0.3)}l${r1(st * 0.38)} ${-k}`; }); return `${d}l${h} ${h}l${-h} ${h}H${x0}z|${BOW[bow](r)}`; };
const tagShape = (w, h) => `M22 0H${w}V${h}H22L0 ${r1(h * 0.7)}V${r1(h * 0.3)}z`;
// a cream tag with a hole; the string is drawn by the caller
const card = (x, y, w, h, extra = '', fill = CREAM) => at(x, y, `<path d="${tagShape(w, h)}" fill="#04140F" opacity=".4" transform="translate(7 9)"/><path d="${tagShape(w, h)}" fill="${fill}" stroke="${CARDD}" stroke-width="3" stroke-linejoin="round"${extra}/><circle cx="24" cy="${r1(h / 2)}" r="7" fill="${GREEND}" stroke="${CARDD}" stroke-width="3"/>`);
const slab = (c, x, y, w, h, o = '') => `${rect(c, x + (c.rtl ? -8 : 8), y + 10, w, h, '#04140F', ' opacity=".4" rx="6"')}${rect(c, x, y, w, h, CREAM, ` stroke="${CARDD}" stroke-width="4" rx="6"${o}`)}`;
const str = (d) => line(d, '#EADBB6', 3.5);
const hook = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${BR[2]}" stroke="${BR[3]}" stroke-width="3"/>${line(`M${x} ${y}v14q0 14 14 14`, BR[1], 8)}<circle cx="${x - 3}" cy="${y - 4}" r="3.5" fill="${BR[0]}"/>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const file = (x, y, a, z = 1) => at(x, y, `<path d="M0-13h230l22 13-22 13H0z" fill="url(#PP-s)" stroke="${ST[3]}" stroke-width="3" stroke-linejoin="round"/><path d="${span(0, 21).map((i) => `M${14 + i * 10}-11l-8 22`).join('')}" stroke="${ST[2]}" stroke-width="2.5"/><path d="M0-9h-26l-8-10h-84q-22 19 0 38h84l8-10H0z" fill="${WOOD}" stroke="${WOODD}" stroke-width="4" stroke-linejoin="round"/><path d="M-114-8h74" stroke="#B57B49" stroke-width="5" stroke-linecap="round"/>`, ` rotate(${a}) scale(${z})`);
const filings = (P, x, y, n, w) => span(0, n - 1).map((i) => `<path class="${P}-mv" style="animation:${P}-fall ${r1(2.4 + (i % 4) * 0.5)}s ease-in ${r1(i * 0.4)}s infinite" d="M${r1(x + ((i * 37) % w))} ${r1(y + ((i * 23) % 26))}l${5 + (i % 3) * 2} ${(i % 3) * 3 - 3}" stroke="${BR[i % 2]}" stroke-width="5" stroke-linecap="round"/>`).join('');

// title, header and a saw-tooth line cut differently in each figure
const profile = (c, y, seq) => { let d = `M60 ${y + 20}V${y}`; let n = 0; let x = 60; while (x < 1100) { const k = seq[n % seq.length]; d += `l12 ${k}h14l12 ${-k}h12`; x += 50; n += 1; } return art(c, `<path d="${d}H1140v20z" fill="${BR[1]}" stroke="${BR[3]}" stroke-width="2.5" stroke-linejoin="round"/>`); };
const ground = (c, t, H, P, seq, h) => open(H, t.title, t.alt) + `<defs>${DEFS(P, h)}</defs><path fill="url(#${P}-z)" d="M0 0h1200v${H}H0z"/>${art(c, `<path fill="url(#${P}-l)" d="M0 0h1200v${H}H0z"/>`)}` + one(c, 60, 92, t.title, 1080, { size: c.rtl ? 58 : 62, font: 'serif', weight: c.rtl ? 800 : 600, fill: CREAM }) + one(c, 60, 146, t.header, 1080, { size: 36, weight: 600, fill: PALE }) + profile(c, 168, seq);
const foot = (c, H, note) => `<path fill="${WOOD}" d="M0 ${H - 78}h1200v78H0z"/><path d="M0 ${H - 78}h1200" stroke="#A8703F" stroke-width="6"/><path d="M0 ${H - 40}q300-14 600 0t600 0M0 ${H - 16}q260 10 560 0t640 2" fill="none" stroke="${WOODD}" stroke-width="2.5" opacity=".6"/>` + one(c, 60, H - 26, note, 1080, { size: 34, weight: 600, fill: '#FBF1DC' });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'sr0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' '));
  s += `<defs>${DEFS(P)}</defs><path fill="url(#${P}-z)" d="M0 0h1200v${H}H0z"/>${art(c, `<path class="${P}-mv" style="animation:${P}-lamp 6s ease-in-out infinite" fill="url(#${P}-l)" d="M0 0h1200v${H}H0z"/>`)}`;
  const hang = (x, y, bow, r, L, h, cuts, m, dl) => hook(x, y) + `<g class="${P}-hk" style="animation:${P}-swing ${r1(4 + dl)}s ease-in-out ${-dl}s infinite">${at(x + 6, y + 26 + r * 0.62, solid(P, flat(bow, r, L, h, cuts), m), ' rotate(90)')}</g>`;
  let a = `<path d="M826 34h330v30H826z" fill="${WOOD}" stroke="${WOODD}" stroke-width="4"/><path d="M832 42h318" stroke="#A8703F" stroke-width="4"/>`;
  a += hang(884, 50, 0, 46, 300, 19, [16, 7, 20, 11], 's', 1.1) + hang(994, 50, 1, 52, 372, 23, [12, 24, 9, 20, 15], 'b', 0.4) + hang(1102, 50, 3, 48, 270, 21, [20, 9, 16], 's', 1.8);
  a += filings(P, 1016, 520, 7, 120) + file(910, 606, -7, 0.94).replace(/#PP-/g, `#${P}-`);
  s += art(c, a);
  s += one(c, 60, 92, t.eyebrow, 740, { size: 34, weight: 700, fill: LAMP });
  const three = t.title.length > 2; t.title.forEach((l, i) => { s += one(c, 56, (three ? 200 : 236) + i * (three ? 110 : 136), l, 740, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600, fill: CREAM }); });
  s += art(c, line('M60 466h250l14 12h20l14-12h40l10 8h18l10-8h60', BR[1], 9) + glint(P, 'M60 466h250', 5, 6));
  s += one(c, 60, 540, t.subtitle[0], 760, { size: 38, weight: 700, fill: CREAM }) + one(c, 60, 590, t.subtitle[1], 700, { size: 38, weight: 700, fill: LAMP }) + one(c, 60, 642, 'symloop.com', 300, { size: 32, weight: 700, fill: PALE });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}.${P}-hk{transform-box:fill-box;transform-origin:50% 0}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. one big key, a tooth per ticked need ───────────────────────────────
export function besoin(t, rtl, s0 = NE_DEF) {
  const c = ctx(rtl); const P = 'sr1'; const css = [base(P)]; const Q = states(NE).map((q) => ({ q, r: besoinOf(q) })); const on = toggler(P, css, s0, NE); const H = 1716; const when = (f) => Q.filter(f).map((z) => z.q);
  let s = ground(c, t, H, P, [8, 14, 6]);
  // four blanks, from the thin one to the heavy one
  const X = [192, 464, 736, 1008]; const Rr = [34, 42, 50, 58]; const Hh = [10, 15, 21, 28];
  s += art(c, `<path d="M60 222h1080v22H60z" fill="${WOOD}" stroke="${WOODD}" stroke-width="4"/>`);
  FORMS.forEach((i) => { const r = Rr[i]; const L = 196; const d = flat([0, 3, 2, 1][i], r, L, Hh[i], [0]); const Y = when((z) => z.r.form === i); const N = when((z) => z.r.form !== i); const yb = 266 + r * 0.62;
    s += art(c, hook(X[i], 234));
    s += on(N, art(c, `<g opacity=".75">${at(X[i] + 6, yb, solid(P, d, 's', 3), ' rotate(90)')}</g>`) + art(c, card(X[i] - 132, 496, 264, 118)) + num(c, X[i] - 98, 570, i + 1, { size: 44, fill: INKS }) + t.forms[i].map((w, j) => one(c, X[i] - 60, 546 + j * 42, w, 190, { size: 34, weight: 600, fill: INKS, })).join(''));
    s += on(Y, art(c, `<g class="${P}-hk ${P}-st">${at(X[i] + 6, yb + 16, solid(P, d, 'b', 4) + glint(P, `M${r + 10} 0H${L - 24}`, 5, 5), ' rotate(90) scale(1.1)')}</g>`) + art(c, card(X[i] - 134, 508, 268, 130, ` style="stroke:${BR[1]};stroke-width:8"`)) + num(c, X[i] - 104, 590, i + 1, { size: 48 }) + t.forms[i].map((w, j) => one(c, X[i] - 70, 562 + j * 44, w, 196, { size: 34, weight: 800 })).join('') + (() => { const x = c.X(X[i] + 108); return `<circle cx="${x}" cy="506" r="25" fill="${LEAF}" stroke="${CREAM}" stroke-width="4"/>${tick(x - 1, 507, 11, CREAM, 7)}`; })(), ` data-form="${i}"`); });
  // the big key: bow, shank, and a place for seven teeth
  const yT = 936; const dy = 98; const xs = 114; const yK = 788; const yE = yT + 7 * dy;
  s += art(c, at(xs + 26, yK, solid(P, `M-28 60h56V${yE - yK - 30}l-28 26-28-26z`, 'b', 5) + `<g transform="rotate(90)">${solid(P, BOW[2](74), 'b', 5)}</g>`) + glint(P, `M${xs + 12} ${yK + 110}V${yE - 40}`, 8, 6));
  // two counts beside the bow
  s += slab(c, 330, 690, 810, 176) + line(`M${c.X(735)} 708v140`, CARDD, 4);
  [['plain', 360, t.plain], ['more', 765, t.more]].forEach(([k, x, w]) => { s += each((L, i, e) => on(L.map((z) => z.q), i, e), Q, (z) => z.r[k], (v) => num(c, x, 806, v, { size: 104, fill: k === 'plain' ? LEAF : OX }), (v) => ` data-${k}="${v}"`) + one(c, x + (c.rtl ? 0 : 0), 848, w, 350, { size: 34, weight: 700, fill: INKS }); });
  NE.forEach((k, i) => { const y = yT + i * dy; const lv = LEVEL[k]; const w = 58 + lv * 26; const Y = when((z) => z.q[k]); const N = when((z) => !z.q[k]); const B = when((z) => z.r.by.includes(k)); const x0 = xs + 52; const xt = 330; const tw = 810;
    const tooth = `M${x0 - 3} ${y - 2}l14-12h${w - 22}l12 12v32l-12 12h${22 - w}l-14-12z`;
    s += on(N, art(c, line(tooth, BR[1], 3, ' stroke-dasharray="3 9" opacity=".8"') + `<path d="${tagShape(tw, 78)}" transform="translate(${xt} ${y - 26})" fill="none" stroke="#8FB0A0" stroke-width="3" stroke-dasharray="4 10"/>`) + one(c, xt + 116, y + 26, t.need[k], 560, { size: 38, weight: 600, fill: PALE }) + num(c, xt + 56, y + 26, lv + 1, { size: 40, fill: PALE }));
    s += on(Y, art(c, `<g class="${P}-mv ${P}-go">${solid(P, tooth, 'b', 4)}</g>` + str(`M${x0 + w} ${y + 14}Q${r1((x0 + w + xt) / 2)} ${y + 34} ${xt + 22} ${y + 13}`) + card(xt, y - 26, tw, 78)) + one(c, xt + 116, y + 27, t.need[k], 560, { size: 39, weight: 800 }) + num(c, xt + 56, y + 27, lv + 1, { size: 42 }), ` data-need="${k}"`);
    if (lv) s += on(B, `<rect x="${r1(c.RX(xt + 636, 158))}" y="${y - 14}" width="158" height="54" rx="6" fill="${OX}"/>` + mid(c, xt + 715, y + 25, t.by, 156, { size: 35, weight: 800, fill: CREAM }), ` data-by="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. a door plate cut open, six locks ───────────────────────────────────
export function donnees(t, rtl, k0 = DO_DEF) {
  const c = ctx(rtl); const P = 'sr2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const y0 = 402; const dy = 184; const H = y0 + 6 * dy + 110;
  const D = { un: flat(0, 62, 290, 18, [14, 14, 14]), lo: flat(1, 60, 290, 20, [8, 22, 12]), we: flat(3, 64, 290, 16, [20, 6, 20]), sy: flat(2, 44, 290, 22, [10, 24, 10, 24]) };
  let s = ground(c, t, H, P, [14, 6, 14, 20], DO_OPT.map((k) => `<g id="${P}-k${k}">${solid(P, D[k], k === 'un' || k === 'we' ? 's' : 'b')}</g>`).join(''));
  s += slab(c, 40, 224, 1120, 126) + DO_OPT.map((k) => { const n = donneesOf(k).ok.length; return on(k, one(c, 74, 306, DN[l][k], 700, { size: rtl ? 50 : 52, weight: 800, font: 'serif' }) + num(c, 960, 312, n, { size: 86, anchor: 'end', fill: LEAF }) + one(c, 980, 308, t.of, 176, { size: 40, weight: 700, fill: INKS }), ` data-ok="${n}"`); }).join('');
  // the plate: brass, with six windows cut in it
  const px = 268; const pw = 232; s += art(c, solid(P, `M${px} ${y0 - 24}h${pw}v${6 * dy + 28}h${-pw}z`, 'b', 5) + [y0 - 6, y0 + 6 * dy - 14].flatMap((y) => [px + 18, px + pw - 18].map((x) => `<circle cx="${x}" cy="${y}" r="9" fill="${BR[2]}" stroke="${BR[3]}" stroke-width="3"/><path d="M${x - 6} ${y - 4}l12 8" stroke="${BR[3]}" stroke-width="3"/>`)).join(''));
  EV.forEach((e, i) => { const y = y0 + i * dy + 78; const xs = px + 22; const cut = `M${xs} ${y - 52}h${pw - 44}v104h${44 - pw}z`;
    s += art(c, `<path d="${cut}" fill="#0A211B" stroke="${BR[3]}" stroke-width="5"/><path d="M${px - 4} ${y - 24}h${pw - 20}v48h${20 - pw}z" fill="#04120E"/>`);
    const A = DO_OPT.filter((k) => CELLS[k][e] === 'ok'); const Z = DO_OPT.filter((k) => CELLS[k][e] !== 'ok');
    // driver pins and springs above the channel
    const pins = (up) => [0, 1, 2].map((j) => { const x = xs + 44 + j * 50; return `<path d="M${x - 9} ${y - 50}h18v${up ? 20 : 30}h-18z" fill="${ST[1]}" stroke="${ST[3]}" stroke-width="3"/>`; }).join('');
    s += art(c, on(A, pins(true)) + on(Z, pins(false)));
    A.forEach((k) => { s += on(k, art(c, `<g class="${P}-mv ${P}-go"><use href="#${P}-k${k}" x="150" y="${y}"/></g>` + solid(P, `M${px + pw - 4} ${y - 20}h40l14 14v12l-14 14h-40z`, 's', 4)), ` data-pass="${e}"`); });
    Z.forEach((k) => { s += on(k, art(c, `<g class="${P}-mv ${P}-go"><use href="#${P}-k${k}" x="66" y="${y}"/></g><path d="M${xs + 70} ${y - 34}h34v68h-34z" fill="${OX}" stroke="${CREAM}" stroke-width="4"/>${cross(xs + 87, y, 9, CREAM, 6)}`), ` data-stop="${e}"`); });
    s += one(c, 590, y - 18, t.ev[e], 594, { size: 36, weight: 700, fill: CREAM });
    [...new Set(DO_OPT.map((k) => CELLS[k][e]))].forEach((v) => { const K = DO_OPT.filter((k) => CELLS[k][e] === v); const ok = v === 'ok'; const w = CW[l][v]; const bw = Math.min(560, 112 + room(w) * 22); const x = c.X(626);
      s += on(K, rect(c, 590, y + 6, bw, 66, ok ? CREAM : OX, ` rx="6" stroke="${ok ? CARDD : CREAM}" stroke-width="3"`) + (ok ? tick(x, y + 40, 15, LEAF, 9) : cross(x, y + 39, 12, CREAM, 8)) + one(c, 664, y + 52, w, bw - 80, { size: 39, weight: 800, fill: ok ? INK : CREAM }), ` data-word="${v}"`); });
    if (i < 5) s += line(`M${c.X(590)} ${y + 100}H${c.X(1140)}`, '#8FB0A0', 2.5, ' opacity=".6"'); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the teeth of one long key are the readings of a scale ──────────────
export function balance(t, rtl, v0 = BA.def) {
  const c = ctx(rtl); const P = 'sr3'; const css = [base(P)]; const KS = span(BA.min, BA.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1472; const n = READ.length; const x0 = 200; const st = 52; const yb = 640; const K = 0.2; const top = (v) => yb - 44 - v * K; const X = (i) => x0 + (i + 0.5) * st;
  let s = ground(c, t, H, P, [4, 8, 14, 20, 12, 16]);
  // the long key: the height of each tooth is the reading
  let d = `M${x0 - 40} ${yb}V${yb - 44}H${x0}`; READ.forEach((v, i) => { d += `L${r1(x0 + i * st + 2)} ${r1(top(v) + 24)}l11-24h${st - 26}l11 24`; }); d += `L${x0 + n * st} ${yb - 40}V${yb - 8}L${x0 + n * st - 10} ${yb}z`;
  s += art(c, at(104, yb - 30, solid(P, BOW[1](72), 'b', 5)) + solid(P, d, 'b', 4) + line(`M${x0 - 20} ${yb - 18}H${x0 + n * st - 24}`, BR[3], 5, ' opacity=".55"') + glint(P, `M${x0 - 20} ${yb - 26}H${x0 + n * st - 30}`, 5, 6));
  const yt = top(TRUEW); s += line(`M${c.X(40)} ${yt}H${c.X(1160)}`, CREAM, 5, ' stroke-dasharray="4 14"') + one(c, 60, yt - 20, t.true, 260, { size: 36, weight: 700, fill: CREAM }) + one(c, 60, yt + 46, `${kg(l, TRUEW)}\u00a0${t.kg}`, 240, { size: 38, weight: 800, fill: CREAM });
  s += span(0, 3).map((k) => { const x = X(k * PERS); return line(`M${c.X(x)} ${yb + 12}v18`, PALE, 5) + mid(c, x, yb + 72, `${k} ${t.s}`, 110, { size: 36, weight: 700, fill: PALE }); }).join('');
  KS.forEach((k) => { const q = balanceOf(k); const x = X(q.at); const y = top(q.w) - 14; const xa = x0 + q.from * st + 4; const xb = x0 + (q.at + 1) * st - 4;
    s += on(k, art(c, `<path d="M${r1(xa)} ${yb - 44}v32H${r1(xb)}v-32" fill="none" stroke="${OX}" stroke-width="9" stroke-linejoin="round"/><g class="${P}-mv ${P}-dp"><path d="M${r1(x)} ${r1(y)}l-22-32h13v-36h18v36h13z" fill="${CREAM}" stroke="${OX}" stroke-width="5" stroke-linejoin="round"/></g>`), ` data-at="${q.at}"`); });
  // the same teeth up close, from 12.30 to 12.60 kg
  const zy = 1080; const zh = 214; const a0 = 7; const zs = 1080 / (n - a0); const Z = (v) => zy - 20 - ((v - 1230) / 30) * zh; const ZX = (i) => 60 + (i - a0 + 0.5) * zs;
  s += one(c, 60, 786, t.zoom, 700, { size: 38, weight: 800, fill: LAMP });
  let e = `M60 ${zy}`; READ.slice(a0).forEach((v, j) => { e += `L${r1(60 + j * zs + 3)} ${r1(Z(v) + 20)}l12-20h${r1(zs - 30)}l12 20`; }); e += `L1140 ${zy}z`;
  s += art(c, solid(P, e, 's', 4)) + line(`M${c.X(40)} ${r1(Z(TRUEW))}H${c.X(1160)}`, INK, 4, ' stroke-dasharray="4 12"');
  READ.slice(a0).forEach((v, j) => { s += mid(c, ZX(a0 + j), zy + 42, kg(l, v), 100, { size: 34, weight: 700, fill: PALE }); });
  KS.forEach((k) => { const q = balanceOf(k); if (q.at >= a0) s += on(k, art(c, `<path d="M${r1(60 + (q.from - a0) * zs + 6)} ${zy - 38}v22H${r1(60 + (q.at - a0 + 1) * zs - 6)}v-22" fill="none" stroke="${OX}" stroke-width="9" stroke-linejoin="round"/><path d="M${r1(ZX(q.at))} ${r1(Z(q.w) - 10)}l-18-26h11v-22h14v22h11z" fill="${CREAM}" stroke="${OX}" stroke-width="5" stroke-linejoin="round"/>`)); });
  // three cards: accepted, error, wait
  const y2 = 1156; [[40, 428], [486, 390], [894, 266]].forEach(([x, w], i) => { s += slab(c, x, y2, w, 196) + one(c, x + 28, y2 + 56, [t.got, t.err, t.wait][i], w - 40, { size: 36, weight: 700, fill: INKS }); });
  KS.forEach((k) => { const q = balanceOf(k); const g = q.err ? OX : LEAF; s += on(k, one(c, 68, y2 + 148, `${kg(l, q.w)}\u00a0${t.kg}`, 390, { size: 70, weight: 800 }) + (c.rtl ? num(c, 514, y2 + 146, sg(l, q.err), { size: 64, fill: g }) + one(c, 514 + 44 + room(sg(l, q.err)) * 34, y2 + 146, t.g, 80, { size: 44, weight: 800, fill: g }) : one(c, 514, y2 + 146, `${sg(l, q.err)}\u00a0${t.g}`, 360, { size: 62, weight: 800, fill: g })) + one(c, 922, y2 + 148, `${sec1(l, q.t)}\u00a0${t.s}`, 226, { size: 70, weight: 800 }) + (q.err ? cross(c.X(840), y2 + 44, 13, OX, 8) : tick(c.X(840), y2 + 44, 16, LEAF, 9)), ` data-w="${q.w}" data-err="${q.err}" data-wait="${q.t}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. tags on a bill spike, minutes on a brass ruler ─────────────────────
export function gestes(t, rtl, v0 = GE.def) {
  const c = ctx(rtl); const P = 'sr4'; const css = [base(P)]; const KS = span(GE.min, GE.max, GE.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1590; const yb = 1244; const u = 62; const xc = 300; const N = GE.max / GE.step;
  let s = ground(c, t, H, P, [18, 6]);
  s += art(c, `<path d="M${xc - 170} ${yb + 8}h340l22 34H${xc - 192}z" fill="${WOOD}" stroke="${WOODD}" stroke-width="5" stroke-linejoin="round"/>` + solid(P, `M${xc - 7} ${yb + 8}V${yb - N * u - 32}l7-24 7 24V${yb + 8}z`, 's', 3));
  // each tag stands for twenty tickets: its thickness on the ruler is the time of twenty windows
  span(0, N - 1).forEach((i) => { const y = yb - (i + 1) * u; const dx = ((i * 7) % 5) * 7 - 14; const w = 300 + ((i * 5) % 4) * 12; const x = xc - w / 2 + dx; const A = KS.filter((v) => v > i * GE.step); const a = ((i * 3) % 5) - 2;
    s += on(A, art(c, `<g class="${P}-mv ${P}-dp"><g transform="rotate(${r1(a * 0.5)} ${xc} ${y})"><path d="M${x} ${y + 5}h${w}v${u - 11}h${-w}z" fill="#04140F" opacity=".35" transform="translate(6 8)"/><path d="M${x} ${y + 5}h${w}v${u - 11}h${-w}z" fill="${i % 3 ? CREAM : '#EEDFBC'}" stroke="${CARDD}" stroke-width="3"/><path d="M${x + 22} ${y + 24}h${70 + ((i * 11) % 5) * 9}M${x + 22} ${y + 38}h${40 + ((i * 7) % 5) * 8}" stroke="${INKS}" stroke-width="4" stroke-linecap="round" opacity=".6"/><ellipse cx="${xc}" cy="${y + 30}" rx="13" ry="7" fill="${INKS}"/></g></g>`), ' data-tag="1"'); });
  // the point of the spike stays in front of the pile
  // the brass ruler: 25 minutes for 300 tickets
  const xr = 540; const pm = (N * u) / 25; s += art(c, solid(P, `M${xr} ${yb - 25 * pm - 26}h118V${yb + 26}h-118z`, 'b', 4) + `<path d="${span(0, 25).map((m) => `M${xr} ${r1(yb - m * pm)}h${m % 5 ? 26 : 46}`).join('')}" stroke="${BR[3]}" stroke-width="4"/>`);
  s += span(0, 25, 5).map((m) => num(c, xr + 82, yb - m * pm + 13, m, { size: 38, anchor: 'middle' })).join('') + mid(c, xr + 60, yb + 74, t.rule, 140, { size: 36, weight: 700, fill: PALE });
  KS.forEach((v) => { const y = yb - (gestesOf(v).day / 60) * pm; s += on(v, art(c, `<path d="M${xc} ${r1(y)}H${xr - 6}" stroke="${LAMP}" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/><path class="${P}-mv ${P}-go" d="M${xr - 2} ${r1(y)}l-30-17v34z" fill="${OX}" stroke="${CREAM}" stroke-width="4" stroke-linejoin="round"/>`), ` data-y="${v}"`); });
  // three cards on strings
  const x1 = 716; const W1 = 444; [[262, 222], [548, 222], [834, 222]].forEach(([y, h]) => { s += slab(c, x1, y, W1, h); });
  s += one(c, x1 + 28, 448, t.tick, 400, { size: 38, weight: 700, fill: INKS }) + one(c, x1 + 28, 604, t.day, 400, { size: 38, weight: 700, fill: INKS }) + one(c, x1 + 28, 890, t.month, 400, { size: 38, weight: 700, fill: INKS });
  KS.forEach((v) => { const q = gestesOf(v); const [a, b] = l === 'ar' ? ms(l, q.day).split(/ و(?=\d)/) : [ms(l, q.day)]; const [h, m] = l === 'ar' ? hm(l, q.month).split(/ و(?=\d)/) : [hm(l, q.month)]; const two = (y, p, r, f) => (r ? one(c, x1 + 28, y - 22, p, 400, { size: 50, weight: 800, fill: f }) + one(c, x1 + 28, y + 36, `و${r}`, 400, { size: 44, weight: 800, fill: f }) : one(c, x1 + 28, y + 6, p, 400, { size: l === 'ar' ? 54 : room(p) > 10 ? 60 : 70, weight: 800, fill: f }));
    s += on(v, num(c, x1 + 28, 382, v, { size: 104 }) + two(700, a, b, OX) + two(986, h, m, OX), ` data-n="${v}" data-day="${q.day}" data-month="${q.month}"`); });
  s += one(c, x1 + 4, 1130, t.one, 436, { size: 40, weight: 800, fill: LAMP }) + one(c, x1 + 4, 1182, t.hyp, 436, { size: 36, weight: 600, fill: PALE });
  // a second ruler, laid flat: the hours of the month
  const yh = 1366; const hx = 1080 / 11; s += art(c, solid(P, `M52 ${yh}h1096v84H52z`, 's', 4)); KS.forEach((v) => { s += on(v, art(c, `<path class="${P}-mv ${P}-go" d="M60 ${yh + 8}h${r1((gestesOf(v).month / 60) * hx)}v26H60z" fill="${OX}" stroke="${CREAM}" stroke-width="3"/>`)); });
  s += art(c, `<path d="${span(0, 11).map((h) => `M${r1(60 + h * hx)} ${yh + 34}v14`).join('')}" stroke="${ST[3]}" stroke-width="4"/>`) + span(0, 11).map((h) => num(c, 60 + h * hx + (h === 0 ? 8 : h === 11 ? -8 : 0), yh + 77, h, { size: 34, anchor: h === 0 ? 'start' : h === 11 ? 'end' : 'middle' })).join('') + one(c, 60, yh - 20, `${t.hrs}, ${t.month}`.replace(',', l === 'ar' ? '،' : ','), 700, { size: 36, weight: 700, fill: PALE });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. twenty-four hooks ──────────────────────────────────────────────────
export function vagues(t, rtl, v0 = VA.def) {
  const c = ctx(rtl); const P = 'sr5'; const css = [base(P)]; const KS = span(VA.min, VA.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1722; const y0 = 246; const dx = 184; const dy = 242;
  const D = [flat(0, 30, 116, 11, [9, 5, 9]), flat(1, 30, 116, 12, [5, 11, 7]), flat(3, 32, 116, 11, [11, 4, 8]), flat(2, 27, 116, 12, [6, 10, 4])];
  let s = ground(c, t, H, P, [6, 6, 16], D.map((d, i) => `<g id="${P}-k${i}">${solid(P, d, 'b', 3)}</g><g id="${P}-q${i}">${solid(P, d, 's', 3)}</g>`).join('') + `<g id="${P}-h">${hook(0, 0)}</g>`);
  s += art(c, span(0, 3).map((r) => `<path d="M60 ${y0 - 10 + r * dy}h1080v20H60z" fill="${WOOD}" stroke="${WOODD}" stroke-width="3"/>`).join('') + span(0, PCS - 1).map((i) => `<use href="#${P}-h" x="${140 + (i % 6) * dx}" y="${y0 + Math.floor(i / 6) * dy}"/>`).join(''));
  span(0, PCS - 1).forEach((i) => { const x = 140 + (i % 6) * dx; const y = y0 + Math.floor(i / 6) * dy; const b = (i * 5 + Math.floor(i / 6)) % 4; const F = KS.filter((v) => i < v); const G = KS.filter((v) => i >= v); const key = (q) => at(x + 6, y + 44, `<use href="#${P}-${q}${b}"/>`, ' rotate(90)');
    // first wave: a brass key and an oxblood tag; next waves: a steel key and a cream tag
    s += on(F, art(c, `<g class="${P}-hk ${P}-st">${key('k')}</g>`)) + on(G, art(c, `<g class="${P}-hk ${P}-st">${key('q')}</g>`));
    s += each(on, KS, (v) => `${vaguesOf(v).dayOf[i]}${i < v ? 'f' : ''}`, (z) => { const f = z.endsWith('f'); const day = parseInt(z, 10); return art(c, str(`M${x + 12} ${y + 70}q28 30 16 70`) + at(x - 18, y + 138, `<path d="M0 0h92v72H0z" fill="${f ? OX : CREAM}" stroke="${f ? CREAM : CARDD}" stroke-width="4"/>`)) + mid(c, x + 28, y + 193, day, 80, { size: 52, weight: 800, fill: f ? CREAM : INK }); }, (z) => ` data-day="${parseInt(z, 10)}"`); });
  const y1 = y0 + 4 * dy + 24; [[OX, CREAM, 0, 60], [CREAM, CARDD, 1, 600]].forEach(([f, k, i, x]) => { s += rect(c, x, y1 - 34, 60, 46, f, ` stroke="${k}" stroke-width="4"`) + one(c, x + 82, y1 + 2, t.key[i], 420, { size: 38, weight: 700, fill: CREAM }); });
  const y2 = y1 + 50; s += slab(c, 40, y2, 1120, 102) + slab(c, 40, y2 + 126, 548, 198) + slab(c, 612, y2 + 126, 548, 198) + one(c, 72, y2 + 186, t.all, 500, { size: 38, weight: 700, fill: INKS }) + one(c, 644, y2 + 186, t.stop, 500, { size: 38, weight: 700, fill: INKS });
  KS.forEach((v) => { const q = vaguesOf(v); const line1 = `${q.waves.join(' + ')} = ${PCS}`; s += on(v, mid(c, 600, y2 + 70, line1, 1060, { size: 56, weight: 800 }) + one(c, 72, y2 + 286, `${t.day} ${q.day}`, 440, { size: 76, weight: 800, fill: LEAF }) + tick(c.X(530), y2 + 262, 24, LEAF, 13) + num(c, 644, y2 + 288, v, { size: 92, fill: OX }) + one(c, 644 + (v > 9 ? 128 : 76), y2 + 284, t.of, 260, { size: 44, weight: 700, fill: INKS }) + cross(c.X(1106), y2 + 262, 20, OX, 13), ` data-all="${q.day}" data-stop="${q.stop}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const besoinControls = (locale) => { const q = of(locale, 'besoin'); return { type: 'toggles', label: q.label, options: NE.map((value) => ({ value, label: q.options[value], on: !!NE_DEF[value] })), readout: q.say }; };
export const donneesControls = (locale) => { const q = of(locale, 'donnees'); return { type: 'choice', label: q.label, options: DO_OPT.map((value) => ({ value, label: q.options[value] })), default: DO_DEF, readout: q.say }; };
export const balanceControls = range('balance', BA);
export const gestesControls = range('gestes', GE);
export const vaguesControls = range('vagues', VA);
export { nf };
