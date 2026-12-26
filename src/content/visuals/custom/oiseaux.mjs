// Bespoke animated figures for the 2027 post "Créer un quiz en ligne" (writing the question is easy, the ten seconds after it are the work).
// One world: birds on wires, a bird-watcher's field notebook in ink and watercolour. A pale winter sky, dark ink wires with a slight sag,
// a few poles, small swallows and starlings drawn in a few strokes, pencil tallies, a feather. The birds stand for messages, people or
// perfect scores, and their number is always computed from the figure they show; the scale is written wherever one bird is not one person.
//  coverArt():  the cover; a flock settling on four wires, away from the title.
//  envol():     reader-driven range (data-v, phones in the room): a flock taking off, one bird for 1,000 messages, three ways.
//  horloge():   reader-driven choice (data-choice, whose clock): three swallows land on three wires along a time axis.
//  poteaux():   reader-driven toggles (data-t-...: optional questions): a flock that thins out from wire to wire.
//  quatre():    reader-driven choice (data-choice, one of four staff questions): forty birds on four wires.
//  parfaits():  reader-driven range (data-v, number of questions): the perfect scores left on a pylon of ten wires.
// A state never relies on colour alone: a letter, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, pc, PL, EN, envol as envolOf, birds, THINK, NET, HO_OPT, HO_DEF, horloge as horlogeOf, secs, who, START, KEEP, PO_OPT, PO_USE, PO_DEF, ROWS, QN, left, flock, poteaux as poteauxOf, QU_OPT, QU_DEF, LT, QW, quatre as quatreOf, PA, PART, parfaits as parfaitsOf,
} from './oiseaux-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#1E2A3A'; const SLATE = '#3C5A73'; const PENCIL = '#5E646E'; const PAPER = '#FCF8EE'; const RULE = '#E3E8E8'; const CREAM = '#F8ECD8'; const RUST = '#A63D22'; const LEAFY = '#2F6248'; const OCHRE = '#D08A2C'; const BLUE = '#A9C2D3'; const PEACH = '#F4D3B8'; const WOOD = '#5B4A40'; const PALE = '#E4EAEC';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// lines of a sentence, at most n; reported when one more would be needed
const para = (c, x, y, str, width, n, lead, o = {}) => { const per = chars(c, width, o.size || 34, o.weight || 500); const L = [[]]; String(str).split(' ').forEach((w) => { const cur = L[L.length - 1]; if (room([...cur, w].join(' ')) > per && cur.length) L.push([w]); else cur.push(w); }); if (L.length > n && globalThis.__optOver) globalThis.__optOver.push(`${L.length} lines>${n} | ${str}`); return L.map((q, i) => say(c, x, y + i * lead, q.join(' '), { size: 34, weight: 500, fill: INK, ...o })).join(''); };
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: INK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const at = (o) => `div[${sel}="${o}"]>svg .${k}`; css.push(`${L.map(at).join(',')}{opacity:1}`); if (inner.includes(`${P}-ld`)) css.push(`${L.map((o) => `${at(o)} .${P}-ld`).join(',')}{animation:${P}-land .9s ease-out both}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const isNow = (opts, list, s0) => list.some((q) => opts.every((o) => !!q[o] === !!s0[o]));
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${rulesOf(opts, list).map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, isNow(opts, list, s0)); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── ink and watercolour ───────────────────────────────────────────────────
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-tl{0%,70%,100%{transform:rotate(0)}78%{transform:rotate(-7deg)}88%{transform:rotate(5deg)}}@keyframes ${P}-sw{0%,100%{transform:translateY(-1.5px)}50%{transform:translateY(2.5px)}}@keyframes ${P}-dr{0%,100%{transform:translate(0,4px)}50%{transform:translate(9px,-6px)}}@keyframes ${P}-land{0%{transform:translate(-34px,-70px)}60%{transform:translate(0,5px)}78%{transform:translate(0,-7px)}100%{transform:none}}@keyframes ${P}-hd{0%,62%,100%{transform:scaleX(1)}66%,84%{transform:scaleX(-1)}}`;
// a wash: a soft stain whose edge is a little darker, as when the water dries
const wash = (x, y, w, h, col, o, turn = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${turn}) scale(${r1(w / 10) / 10} ${r1(h / 10) / 10})" fill="${col}"><path d="M-48-4c2-14 16-12 20-24 6-14 22-6 30-12 12-8 20 6 30 6 14 2 10 16 16 24 6 12-8 16-10 26-4 14-20 8-28 16-12 10-22-4-34-2-14 2-12-12-18-18-6-6-7-10-6-16z" opacity="${o}"/><path d="M-40-2c4-10 14-10 18-20 8-8 18-2 26-8 12-4 16 6 26 6 8 4 6 12 10 18 2 10-8 12-10 20-6 8-14 4-22 10-10 6-18-4-28-2-10 0-10-10-15-14z" opacity="${o}"/></g>`;
const sky = (c, P, y, h) => rect(c, 0, y, 1200, h, `url(#${P}-y)`) + wash(c.X(300), y + h * 0.16, 520, 170, BLUE, 0.3, -6) + wash(c.X(900), y + h * 0.4, 560, 210, '#FFFFFF', 0.4, 8) + wash(c.X(240), y + h * 0.62, 480, 190, PEACH, 0.35, 4) + wash(c.X(960), y + h * 0.86, 460, 200, BLUE, 0.28, -10);
// a notebook leaf: ruled lines, one margin line in red pencil, a pencil edge drawn twice
const leaf = (c, P, x, y, w, h) => rect(c, x + 7, y + 9, w, h, '#40566B', ' opacity=".2"') + rect(c, x, y, w, h, PAPER) + rect(c, x, y, w, h, `url(#${P}-r)`) + line(`M${r1(c.RX(x, w) - 3)} ${y + 2}h${w + 5}M${r1(c.RX(x, w) + 1)} ${y - 3}v${h + 6}m${w - 2} 0v-${h + 4}M${r1(c.RX(x, w) - 4)} ${y + h}h${w + 9}`, PENCIL, 2.5, ' opacity=".7"');
// five or six strokes for a bird; the feet are at 0,0, the wire passes there. s: swallow in profile, t: starling, f: seen from the front, v: in flight
const DEFS = (P, h) => `<linearGradient id="${P}-y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D8E2"/><stop offset=".55" stop-color="#E6ECEE"/><stop offset="1" stop-color="#F6E3D2"/></linearGradient><pattern id="${P}-r" width="60" height="52" patternUnits="userSpaceOnUse"><path d="M0 51h60" stroke="${RULE}" stroke-width="2"/></pattern>`
  + `<g id="${P}-s"><path fill="${INK}" d="M33-70c-5-12-20-16-30-7-9 8-12 22-16 36-4 13-11 25-20 37l-21 49 15-14 2 25 15-46c14-7 30-22 38-42 5-12 13-18 17-38z"/><path fill="${CREAM}" d="M29-60c7 16 3 36-9 49-7 8-15 11-23 11 0-22 10-46 32-60z"/><path fill="${RUST}" d="M34-68c3 11-3 20-13 20-6-5-4-15 2-20z"/><path fill="${INK}" d="M31-72l17 5-15 5z"/><circle cx="21" cy="-70" r="3" fill="${CREAM}"/><path d="M-4-52c-4 20-13 36-28 54M4 0v7M-5 0v7" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/></g>`
  + `<g id="${P}-t"><path fill="${INK}" d="M30-62c-3-13-17-18-28-11-11 7-14 21-17 35-2 12-5 24-10 34l-9 25 13-3 8-20c20 2 37-9 41-30 2-11 3-20 2-30z"/><path fill="${OCHRE}" d="M29-65l21 5-20 5z"/><path d="M6-40l3 5M16-34l3 5M4-26l3 5M15-20l3 5M22-44l2 5M-6-32l2 5" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/><path d="M-9-44c-3 14-7 28-15 40M6-1v8M-3-2v9" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="-62" r="3" fill="${CREAM}"/></g>`
  + `<g id="${P}-f"><path fill="${INK}" d="M-6-2l-4 27 10-9 10 9-4-27zM0-68c11 0 15 8 15 17 7 9 8 26 4 37-3 9-11 15-19 15s-16-6-19-15c-4-11-3-28 4-37 0-9 4-17 15-17z"/><path fill="${CREAM}" d="M0-42c9 0 12 10 12 21 0 12-5 19-12 19s-12-7-12-19c0-11 3-21 12-21z"/><path fill="${RUST}" d="M-9-50c6-4 12-4 18 0-1 7-5 11-9 11s-8-4-9-11z"/><path fill="${OCHRE}" d="M-4-55h8l-4 8z"/></g>`
  + `<g id="${P}-g"><path fill="${INK}" d="M-6-2l-3 24 9-6 9 6-3-24zM0-67c11 0 15 8 15 17 8 9 9 26 5 37-3 9-12 15-20 15s-17-6-20-15c-4-11-3-28 5-37 0-9 4-17 15-17z"/><path fill="${OCHRE}" d="M-4-56h8l-4 12z"/><path d="M-9-36l2 5M8-38l2 5M-1-28l2 5M-11-18l2 5M9-20l2 5M0-12l2 5" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/></g>`
  + `<path id="${P}-v" d="M-4-1c-9-9-14-22-13-37 7 12 15 20 26 25 9-5 20-7 34-4-11 4-18 11-23 20-5 7-12 10-20 9-9 6-19 9-32 9l12-7-9-9c10 2 18 0 25-6z"/>`
  + (h || '');
const bird = (P, k, x, y, z, flip) => `<use href="#${P}-${k}" transform="translate(${r1(x)} ${r1(y)}) scale(${flip ? `-${z} ${z}` : z})"/>`;
// a bird whose tail balances now and then, the feet stay on the wire
const alive = (P, k, x, y, z, flip, d) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${flip ? `-${z} ${z}` : z})">${mv(P, `${k === 'f' || k === 'g' ? 'tl' : 'tl'} ${r1(4 + (d % 5) * 0.7)}s ease-in-out ${r1(d * 0.4)}s infinite`, `<use href="#${P}-${k}"/>`)}</g>`;
const landing = (P, inner, d = 0) => `<g class="${P}-mv ${P}-ld" style="animation-delay:${r1(d)}s">${inner}</g>`;
const feather = (x, y, z = 1, turn = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${turn}) scale(${z})"><path fill="${SLATE}" d="M-46 20c10-34 44-54 92-50-10 30-34 54-72 56l8-10-16 6 8-10z"/><path d="M-62 34c22-22 54-40 96-58" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/><path d="M-62 34l14-12" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
// a wire that sags a little: its path, and the height of the feet at any place
const sag = (x0, x1, y, k) => { const at = (x) => { const t = (x - x0) / (x1 - x0); return y + 4 * k * t * (1 - t); }; return { d: `M${r1(x0)} ${r1(y)}q${r1((x1 - x0) / 2)} ${r1(2 * k)} ${r1(x1 - x0)} 0`, at }; };
const pole = (x, y0, y1, w = 18) => `<path d="M${r1(x - w / 2)} ${y0}h${w}l3 ${y1 - y0}h-${w + 6}z" fill="${WOOD}"/>` + line(`M${r1(x - w / 5)} ${y0 + 20}v${r1((y1 - y0) * 0.35)}M${r1(x + w / 5)} ${r1(y0 + (y1 - y0) * 0.45)}v${r1((y1 - y0) * 0.4)}`, INK, 2.5, ' opacity=".5"');
const cup = (x, y) => `<path d="M${r1(x - 9)} ${r1(y - 4)}h18l-3 15h-12z" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const letter = (x, y, L, fill, col, r = 30) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="4"/><text x="${r1(x)}" y="${r1(y + r * 0.42)}" style="font-family:Arial,sans-serif;font-size:${r1(r * 1.25)}px;font-weight:800" fill="${col}" text-anchor="middle">${L}</text>`;
// pencil tallies: four strokes, and a fifth across
const tally = (x, y, n, dir = 1, s = 1) => { let d = ''; span(0, n - 1).forEach((i) => { const g = Math.floor(i / 5); const j = i % 5; const gx = g * 60 * s; d += j < 4 ? `M${r1(x + dir * (gx + j * 11 * s))} ${r1(y + (j % 2) * 2)}l${j % 2 ? 1 : -1} ${r1(-34 * s)}` : `M${r1(x + dir * (gx - 7 * s))} ${r1(y - 7 * s)}L${r1(x + dir * (gx + 41 * s))} ${r1(y - 27 * s)}`; }); return line(d, PENCIL, 4 * s); };
const ground = (c, t, H, P, h) => open(H, t.title, t.alt) + `<defs>${DEFS(P, h)}</defs>` + sky(c, P, 0, H) + rect(c, 0, 0, 1200, 172, PAPER) + rect(c, 0, 0, 1200, 172, `url(#${P}-r)`) + line(`M0 172q300-5 600 0t600 0`, PENCIL, 3) + line(`M${c.X(32)} 0v170`, RUST, 3, ' opacity=".45"') + one(c, 60, 82, t.title, 1090, { size: c.rtl ? 56 : 58, font: 'serif', weight: c.rtl ? 800 : 600 }) + one(c, 60, 142, t.header, 1090, { size: 36, weight: 600, fill: SLATE });
const foot = (c, H, note) => rect(c, 0, H - 76, 1200, 76, INK) + one(c, 60, H - 27, note, 1090, { size: 34, weight: 600, fill: PAPER });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// the n-th bird of a flock, from the middle outwards, always at the same density (a sunflower): a larger number is only a larger flock
const seed = (i, full, rx, ry) => { const r = Math.sqrt((i + 0.6) / full); const a = i * 2.39996; const x = rx * r * Math.cos(a); return [x, ry * r * Math.sin(a) + 46 * Math.sin(x / 190) * (rx / 548)]; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ow0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${DEFS(P)}<clipPath id="${P}-c"><path d="M${rtl ? 0 : 790} 0h410v${H}h-410z"/></clipPath></defs>` + rect(c, 0, 0, 1200, H, PAPER) + rect(c, 0, 0, 780, H, `url(#${P}-r)`) + line(`M${c.X(32)} 0v${H}`, RUST, 3, ' opacity=".45"');
  s += `<g clip-path="url(#${P}-c)">` + rect(c, 790, 0, 410, H, `url(#${P}-y)`) + wash(c.X(960), 120, 380, 190, BLUE, 0.35, -8) + wash(c.X(1060), 330, 330, 160, '#FFFFFF', 0.45, 6) + wash(c.X(930), 570, 340, 170, PEACH, 0.4, 5);
  // the flock comes down from the upper corner, then settles on four wires
  s += mv(P, 'dr 7s ease-in-out infinite', `<g fill="${INK}">${span(0, 25).map((i) => { const [a, b] = seed(i, 26, 168, 78); return bird(P, 'v', c.X(1000) + a, 98 + b * 0.95, r1((0.5 + (i % 4) * 0.09) * 10) / 10, i % 5 === 0); }).join('')}</g>`);
  s += pole(c.X(836), 214, 690, 20);
  ['A', 'B', 'C', 'D'].forEach((L, i) => { const y = 300 + i * 104; const w = sag(836, 1240, y, 7); const xs = [[920, 1010, 1130], [964, 1056, 1150], [930, 1092], [900, 990, 1080, 1164]][i]; s += `<path d="${rtl ? `M364 ${y}q-202 14-404 0` : w.d}" fill="none" stroke="${INK}" stroke-width="4"/>` + letter(c.X(836), y, L, PAPER, INK, 23) + xs.map((x, j) => alive(P, ['s', 't', 'f'][(i + j) % 3], c.X(x), w.at(x), 0.8, (i * 2 + j) % 3 === 1, i * 3 + j)).join(''); });
  s += '</g>' + line(`M${c.X(790)} 0q-5 170 0 335t0 335`, PENCIL, 3);
  s += one(c, 60, 104, t.eyebrow, 700, { size: 32, weight: 700, fill: SLATE });
  t.title.forEach((l, i) => { s += one(c, 56, 246 + i * 124, l, 720, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  s += one(c, 60, 474, t.subtitle[0], 700, { size: 38, weight: 700 }) + one(c, 60, 528, t.subtitle[1], 710, { size: 38, weight: 700, fill: RUST }) + one(c, 60, 622, 'symloop.com', 300, { size: 32, weight: 700, fill: PENCIL });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the flock takes off ────────────────────────────────────────────────
export function envol(t, rtl, v0 = EN.def) {
  const c = ctx(rtl); const P = 'ow1'; const H = 1716; const css = [base(P)]; const KS = span(EN.min, EN.max); const on = ranger(P, css, v0); const l = t.l; let s = ground(c, t, H, P);
  const MAX = birds(envolOf(EN.max).a); const Q = KS.map((i) => { const q = envolOf(i); return { ...q, na: birds(q.a), nb: birds(q.b), nc: birds(q.c) }; });
  // flights: nested groups, so that a larger number adds birds around the ones already there
  const fly = (cx, cy, key, z) => { const cuts = [...new Set(Q.map((q) => q[key]))].filter(Boolean).sort((a, b) => a - b); let from = 0; return cuts.map((to) => { const g = span(from, to - 1).map((i) => { const [a, b] = seed(i, MAX, 548, 292); return `<use href="#${P}-${i % 3 ? 'b' : 'u'}" x="${Math.round(cx + a)}" y="${Math.round(cy + b)}"/>`; }).join(''); const w = on(KS.filter((i) => Q[i][key] >= to), mv(P, `dr ${r1(5 + (to % 4))}s ease-in-out infinite`, g), ` data-${key}="${to - from}"`); from = to; return w; }).join('') + on(KS.filter((i) => !Q[i][key]), feather(cx, cy, z * 0.6), ` data-plume="${key}"`); };
  s = s.replace('</defs>', `<g id="${P}-b" fill="${INK}"><use href="#${P}-v" transform="scale(.42)"/></g><g id="${P}-u" fill="${SLATE}"><use href="#${P}-v" transform="rotate(-24) scale(.4 .34)"/></g></defs>`);
  s += Q.map((q, i) => on(i, unit(c, 60, 262, nf(l, q.n), t.players, { size: 84, usize: 42 }), ` data-n="${q.n}"`)).join('');
  s += fly(600, 640, 'na', 1.5);
  const w = sag(70, 1130, 966, 10); s += pole(70, 920, 1010) + pole(1130, 920, 1010) + line(w.d, INK, 5);
  // way 1
  const total = (x, y, key, size, u) => Q.map((q, i) => on(i, num(c, x, y, nf(l, q[key]), { size, fill: key === 'a' ? RUST : INK }), ` data-${key}="${q[key]}"`)).join('') + u;
  s += leaf(c, P, 40, 1010, 1120, 164) + letter(c.X(98), 1092, '1', CREAM, INK) + one(c, 150, 1064, t.a, 960, { size: 36, weight: 700 }) + total(150, 1140, 'a', 74, '') + one(c, 1130, 1140, t.msg, 300, { size: 38, weight: 600, anchor: 'end' });
  // ways 2 and 3
  [[40, 'nb', 'b', '2'], [612, 'nc', 'c', '3']].forEach(([x, key, k, L]) => { const y = 1378; const g = sag(x + 20, x + 528, y, 7); s += fly(c.X(x + 274), 1284, key, 1.1) + line(g.d, INK, 4) + pole(x + 20, y - 36, y + 40, 14) + pole(x + 528, y - 36, y + 40, 14) + leaf(c, P, x, 1410, 548, 162) + letter(c.X(x + 48), 1450, L, CREAM, INK, 26) + t[k].map((q, i) => one(c, x + 88, 1450 + i * 42, q, 455, { size: 34, weight: 700 })).join('') + total(x + 88, 1558, k, 56, '') + one(c, x + 530, 1558, t.msg, 220, { size: 34, weight: 600, anchor: 'end' }); });
  s += one(c, 60, 1620, t.scale, 1090, { size: 34, weight: 700, fill: INK });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. three swallows, two clocks ─────────────────────────────────────────
export function horloge(t, rtl, k0 = HO_DEF) {
  const c = ctx(rtl); const P = 'ow2'; const H = 1760; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; let s = ground(c, t, H, P);
  const x0 = 120; const px = 160; const X = (d) => x0 + (d / 10) * px; const ys = [474, 778, 1082]; const D = rtl ? -1 : 1;
  s += span(0, 6).map((i) => line(`M${c.X(X(i * 10))} 236V1150`, SLATE, 2, ' stroke-dasharray="2 12" opacity=".6"') + num(c, X(i * 10), 1202, i, { size: 38, weight: 700, anchor: 'middle' })).join('') + one(c, 1140, 1202, t.s, 60, { size: 36, weight: 700, anchor: 'end' });
  s += pole(c.X(x0 - 34), 330, 1160, 20);
  ys.forEach((y, i) => { const a = X(THINK[i]); const b = X(THINK[i] + NET[i]); s += line(`M${c.X(x0 - 34)} ${y}H${c.X(1160)}`, INK, 4) + cup(c.X(x0 - 34), y) + one(c, x0 + 6, y - 180, who(l, i + 1), 360, { size: 44, weight: 800 });
    const seg = (p, q, col, w, dash) => line(`M${r1(c.X(p) + 6 * D)} ${y}H${r1(c.X(q) - 6 * D)}`, col, w, dash ? ' stroke-dasharray="3 17"' : '');
    HO_OPT.forEach((k) => { const q = horlogeOf(k); const r = q.R[i]; const end = k === 'aucun' ? X(60) : X(r.t); const E = c.X(end); const rank = q.O.findIndex((z) => z.p === r.p) + 1;
      const cur = `M${c.X(x0)} ${y - 34}Q${r1(c.X((x0 + end) / 2))} ${y - 210} ${r1(E - 34 * D)} ${y - 84}`;
      s += on(k, (k === 'aucun' ? seg(x0, a, PENCIL, 12, 1) + seg(a, b, PENCIL, 12, 1) : seg(x0, a, SLATE, 20) + seg(a, b, k === 'serveur' ? RUST : PENCIL, k === 'serveur' ? 20 : 12, k !== 'serveur'))
        + line(cur, PENCIL, 3, ' stroke-dasharray="9 13"') + landing(P, bird(P, 's', E, y, 1.12, rtl), rank * 0.25)
        + unit(c, 1140, y - 180, nf(l, r.pts), t.pts, { size: 60, usize: 38, anchor: 'end', fill: q.tie || rank === 1 ? LEAFY : INK }), ` data-pts="${r.p}:${r.pts}" data-x="${r1(end)}"`); });
    const lab = (k) => (k === 'serveur' ? [`${t.think} ${nf(l, secs(i))}`, `${t.net} ${nf(l, secs(i, 'net'))}`] : k === 'telephone' ? [`${t.think} ${nf(l, secs(i))}`, t.offNet] : [`${t.think} ${nf(l, secs(i))}${l === 'fr' ? ' :' : ':'} ${t.off}`, '']);
    s += HO_OPT.map((k) => { const [p, q] = lab(k); const e = X(horlogeOf(k).R[i].t); const before = k === 'serveur' || e > 700; return on(k, one(c, x0 + 6, y + 62, p, 640, { size: 36, weight: 700, fill: k === 'aucun' ? PENCIL : SLATE }) + (q ? one(c, before ? e - 64 : e + 44, y + 62, q, 480, { size: 36, weight: 700, anchor: before ? 'end' : 'start', fill: k === 'serveur' ? RUST : PENCIL }) : '')); }).join('');
  });
  // the order, as three birds on one last wire
  const y1 = 1246; s += leaf(c, P, 40, y1, 1120, 416) + HO_OPT.map((k) => { const q = horlogeOf(k); return on(k, one(c, 80, y1 + 60, q.tie ? t.tie : t.order, 460, { size: 42, weight: 800, fill: q.tie ? LEAFY : RUST }) + one(c, 80, y1 + 112, q.tie ? t.noRule : t.rule, 1040, { size: 34, weight: 600 }) + q.O.map((r, j) => { const x = 230 + j * 370; const y = y1 + (q.tie ? 262 : 236 + j * 24); return line(`M${c.X(x - 130)} ${y}H${c.X(x + 130)}`, INK, 5) + landing(P, bird(P, 's', c.X(x + 46), y, 0.88, rtl), j * 0.2) + num(c, x - 62, y - 16, q.tie ? '=' : j + 1, { size: 76, anchor: 'middle', fill: q.tie || !j ? LEAFY : INK }) + mid(c, x, y1 + 356, who(l, r.p), 330, { size: 38, weight: 700 }) + mid(c, x, y1 + 396, `${nf(l, r.pts)} ${t.pts}`, 330, { size: 36, weight: 600 }); }).join(''), ` data-order="${q.tie ? 'tie' : q.O.map((r) => r.p).join('')}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the flock thins out from wire to wire ──────────────────────────────
export function poteaux(t, rtl, s0 = PO_DEF) {
  const c = ctx(rtl); const P = 'ow3'; const H = 1890; const css = [base(P)]; const ALLS = states(PO_OPT); const on = toggler(P, css, s0, PO_OPT); const l = t.l; let s = ground(c, t, H, P);
  const xa = 124; const xb = 968; const y0 = 190; const dy = 148; const gap = 33; const D = rtl ? -1 : 1;
  s += pole(c.X(xa - 22), 214, 1536, 22) + pole(c.X(xb + 12), 262, 1536, 18);
  const row = (i, n) => span(0, n - 1).map((j) => { const x = xa + 30 + j * gap; const y = sag(xa, xb, y0 + i * dy + 130, 6).at(x); const k = j === n - 1 ? (i % 2 ? 's' : 't') : (j * 5 + i) % 3 ? 'f' : 'g'; const f = j < n - 1 ? (j + i) % 3 === 0 : rtl; return (j + i * 2) % 9 === 4 ? alive(P, k, c.X(x), y, 0.62, f, j + i) : bird(P, k, c.X(x), y, 0.62, f); }).join('');
  const wire = (i, dash) => { const y = y0 + i * dy + 130; const g = sag(xa - 22, xb + 12, y, 6); return line(rtl ? `M${1200 - xa + 22} ${y}q-${(xb - xa + 34) / 2} 12-${xb - xa + 34} 0` : g.d, dash ? PENCIL : INK, dash ? 3 : 4, dash ? ' stroke-dasharray="3 14"' : '') + (dash ? '' : cup(c.X(xa - 22), y) + cup(c.X(xb + 12), y)); };
  const cnt = (i, v) => num(c, 1150, y0 + i * dy + 104, nf(l, v), { size: 54, anchor: 'end' }) + one(c, 1150, y0 + i * dy + 142, t.people[1], 160, { size: 32, weight: 600, anchor: 'end' });
  s += one(c, xa + 10, y0 + 40, t.scale, 830, { size: 34, weight: 700, fill: SLATE }) + wire(0) + row(0, flock(0)) + cnt(0, START);
  // k-th question asked at row i: how many are ticked up to there decides how many birds are still on the wire
  ROWS.forEach((q, j) => { const i = j + 1; const y = y0 + i * dy; const kept = KEEP.includes(q); const use = kept || PO_USE.includes(q); const yes = kept ? ALLS : ALLS.filter((z) => z[q]); const no = kept ? [] : ALLS.filter((z) => !z[q]); const rank = (z) => (kept ? i : KEEP.length + PO_OPT.slice(0, PO_OPT.indexOf(q) + 1).filter((o) => z[o]).length);
    const mk = (fill, sign) => `<circle cx="${r1(c.X(44))}" cy="${y + 38}" r="24" fill="${fill}" stroke="${INK}" stroke-width="3"/>` + sign;
    s += on(yes, mk(use ? LEAFY : RUST, use ? tick(c.X(44) - 1, y + 39, 11, PAPER, 6) : cross(c.X(44), y + 38, 9, PAPER, 6)) + one(c, xa + 10, y + 50, QN[l][q], 590, { size: 36, weight: 700 }) + one(c, xb - 8, y + 50, use ? t.yes : t.no, 330, { size: 34, weight: 600, anchor: 'end', fill: use ? LEAFY : RUST }) + wire(i), ` data-row="${q}"`) + each(on, yes, rank, (k) => row(i, flock(k)) + cnt(i, left(k)), (k) => ` data-left="${q}:${left(k)}:${flock(k)}"`)
      + on(no, mk(PALE, line(`M${c.X(44) - 10} ${y + 38}h20`, PENCIL, 5)) + one(c, xa + 10, y + 50, QN[l][q], 590, { size: 36, weight: 600, fill: PENCIL }) + one(c, xb - 8, y + 50, t.off, 330, { size: 34, weight: 600, anchor: 'end', fill: PENCIL }) + wire(i, 1), ` data-none="${q}"`); });
  const y1 = 1562; s += leaf(c, P, 40, y1, 1120, 222) + each(on, ALLS, (z) => poteauxOf(z).n, (n) => num(c, 80, y1 + 118, n, { size: 112 }) + one(c, 80, y1 + 180, t.q[s2(l, n, 0, 1)], 300, { size: 38, weight: 700 }) + num(c, 1120, y1 + 118, nf(l, left(n)), { size: 112, fill: SLATE, anchor: 'end' }), (n) => ` data-n="${n}" data-seen="${left(n)}"`) + each(on, ALLS, (z) => poteauxOf(z).good, (n) => num(c, 540, y1 + 118, n, { size: 112, anchor: 'middle', fill: LEAFY }) + mid(c, 540, y1 + 180, t.good[s2(l, n, 0, 1)], 430, { size: 38, weight: 700 }), (n) => ` data-good="${n}"`) + one(c, 1120, y1 + 180, t.seen, 420, { size: 38, weight: 700, anchor: 'end' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. forty birds, four wires ────────────────────────────────────────────
export function quatre(t, rtl, k0 = QU_DEF) {
  const c = ctx(rtl); const P = 'ow4'; const H = 1590; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; let s = ground(c, t, H, P); const D = rtl ? -1 : 1; const y0 = 194; const dy = 214;
  s += pole(c.X(76), 230, 1056, 24);
  LT.forEach((L, i) => { const y = y0 + i * dy + 176; const g = sag(76, 1230, y, 9); s += line(rtl ? `M1124 ${y}q-577 18-1154 0` : g.d, INK, 5) + letter(c.X(76), y, L, PAPER, INK, 34);
    QU_OPT.forEach((k) => { const q = quatreOf(k); const n = q.n[i]; const isKey = q.key === i; const B = span(0, n - 1).map((j) => { const last = n < 5 && j === n - 1; const x = 146 + j * 26.4 + Math.floor(j / 10) * 20 + (last && j ? 26 : 0); return [x, g.at(x), last ? 's' : (j * 3 + i) % 4 ? 'f' : 'g', last && rtl, j]; });
      s += on(k, num(c, 130, y - 104, n, { size: 76, fill: isKey ? LEAFY : INK }) + tally(c.X(250), y - 108, n, D) + (isKey ? tick(c.X(1128), y - 116, 15, LEAFY, 9) + one(c, 1092, y - 104, t.key, 260, { size: 40, weight: 800, anchor: 'end', fill: LEAFY }) : '')
        + [0, 1, 2, 3].map((h) => landing(P, B.filter(([, , , , j]) => j % 4 === h).map(([x, yy, b, f, j]) => (j % 8 === h * 2 ? alive(P, b, c.X(x), yy, b === 's' ? 0.8 : 0.7, f, j) : bird(P, b, c.X(x), yy, b === 's' ? 0.8 : 0.7, f))).join(''), h * 0.12)).filter((z) => z.includes('<use')).join(''), ` data-wire="${L}:${n}"${isKey ? ` data-key="${L}"` : ''}`); }); });
  const y1 = 1090; s += leaf(c, P, 40, y1, 1120, 398) + QU_OPT.map((k) => { const q = quatreOf(k); const w = QW[l][k]; const r = (y, a, b, col) => one(c, 80, y, a, 240, { size: 36, weight: 800, fill: col }) + para(c, 300, y, b, 846, 1, 44, { size: 34, weight: 600 }); return on(k, num(c, 80, y1 + 110, pc(l, q.pct), { size: 100, fill: LEAFY }) + one(c, 470, y1 + 72, t.share, 640, { size: 38, weight: 700 }) + num(c, 470, y1 + 122, `${q.right} / ${q.total}`, { size: 40, weight: 700, fill: SLATE }) + para(c, 80, y1 + 206, w.lu, 1040, 1, 46, { size: 44, weight: 800 }) + r(y1 + 280, t.see, w.voir, RUST) + r(y1 + 350, t.mon, w.lundi, SLATE), ` data-share="${q.pct}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. what is left on the pylon ──────────────────────────────────────────
export function parfaits(t, rtl, v0 = PA.def) {
  const c = ctx(rtl); const P = 'ow5'; const H = 1566; const css = [base(P)]; const KS = span(PA.min, PA.max); const on = ranger(P, css, v0); const l = t.l; const step = 21.4; const half = 25;
  const yOf = (r) => 942 - r * 72; const B = (j) => `<use href="#${P}-m${j % 3}" x="${r1(50 + j * step)}" y="${r1(1.2 + j * 0.42)}"/>`;
  const small = ['f', 'g', 'f'].map((k, i) => `<g id="${P}-m${i}"><use href="#${P}-${k}" transform="scale(${i === 2 ? '-.5 .5' : '.53'})"/></g>`).join('') + `<g id="${P}-h">${span(0, half - 1).map(B).join('')}</g>`;
  let s = ground(c, t, H, P, small);
  // the pylon: a mast, ten arms, wires that go out of the page on both sides
  s += line(`M570 1010L596 236h8L630 1010M572 960l54-90-48-90 44-90-38-90 34-90-28-90 22-80`, WOOD, 9) + span(0, 9).map((r) => line(`M556 ${yOf(r)}h88`, WOOD, 10) + cup(560, yOf(r)) + cup(640, yOf(r)) + line(`M640 ${yOf(r)}q300 8 570 14M560 ${yOf(r)}q-300 8-570 14`, INK, 3.5)).join('');
  // half wires, from the lowest, right then left; the birds of a smaller number are the first of a larger one
  const side = (h) => { const y = yOf(Math.floor(h / 2)); return `translate(600 ${y})${(h % 2 === 1) !== rtl ? ' scale(-1 1)' : ''}`; };
  const cuts = [...new Set(KS.map((q) => parfaitsOf(q).birds))].filter(Boolean).sort((a, b) => a - b); let from = 0;
  s += cuts.map((to) => { let g = ''; let i = from; while (i < to) { const h = Math.floor(i / half); const end = Math.min(to, (h + 1) * half); const full = i === h * half && end === (h + 1) * half; g += full ? `<use href="#${P}-h" transform="${side(h)}"/>` : `<g transform="${side(h)}">${span(i - h * half, end - 1 - h * half).map(B).join('')}</g>`; i = end; } const w = on(KS.filter((q) => parfaitsOf(q).birds >= to), mv(P, `sw ${r1(4 + (to % 3))}s ease-in-out infinite`, g), ` data-birds="${to - from}"`); from = to; return w; }).join('');
  s += KS.filter((q) => !parfaitsOf(q).birds).map((q) => on(q, leaf(c, P, 150, 560, 900, 116) + mid(c, 600, 632, PART[l][q], 860, { size: 40, weight: 800, fill: RUST }) + feather(c.X(1010), 520, 1.1, rtl ? 180 : 0), ` data-part="${q}"`)).join('');
  const y1 = 1040; s += leaf(c, P, 40, y1, 1120, 424) + KS.map((v) => { const q = parfaitsOf(v); return on(v, (rtl ? one(c, 80, y1 + 78, t.q[0], 260, { size: 42, weight: 800 }) + num(c, 330, y1 + 82, v, { size: 76 }) : unit(c, 80, y1 + 82, v, t.q[s2(l, v, 0, 1)], { size: 76, usize: 42 })) + one(c, 80, y1 + 196, t.about, 250, { size: 42, weight: 700, fill: RUST }) + num(c, 330, y1 + 208, nf(l, q.show), { size: 124, fill: RUST }) + one(c, 1120, y1 + 200, t.res[s2(l, q.show, 0, 1)], 440, { size: 46, weight: 800, anchor: 'end' }) + one(c, 80, y1 + 340, t.one, 560, { size: 40, weight: 700 }) + num(c, 1120, y1 + 344, nf(l, q.one), { size: 78, anchor: 'end', fill: SLATE }) + one(c, 1120 - String(nf(l, q.one)).length * 45 - 26, y1 + 340, t.of, 170, { size: 44, weight: 700, anchor: 'end', fill: SLATE }), ` data-q="${v}" data-show="${q.show}" data-one="${q.one}"`); }).join('') + line(`M80 ${y1 + 256}h1040`, PENCIL, 3, ' opacity=".6"');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── controls ──────────────────────────────────────────────────────────────
const lab = (l, k) => CONTROLS[l][k]; const opt = (l, k, keys) => keys.map((v) => ({ value: v, label: lab(l, k).options[v] }));
const range = (k, R) => (l) => ({ type: 'range', label: lab(l, k).label, min: R.min, max: R.max, step: R.step, default: R.def, format: lab(l, k).format, readout: lab(l, k).say });
const choice = (k, keys, def) => (l) => ({ type: 'choice', label: lab(l, k).label, options: opt(l, k, keys), default: def, readout: lab(l, k).say });
export const envolControls = range('envol', EN);
export const parfaitsControls = range('parfaits', PA);
export const horlogeControls = choice('horloge', HO_OPT, HO_DEF);
export const quatreControls = choice('quatre', QU_OPT, QU_DEF);
export const poteauxControls = (l) => ({ type: 'toggles', label: lab(l, 'poteaux').label, options: PO_OPT.map((v) => ({ value: v, label: lab(l, 'poteaux').options[v], on: PO_DEF[v] })), readout: lab(l, 'poteaux').say });
