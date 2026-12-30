// Bespoke animated figures for the 2027 post "Borne interactive" (a kiosk is a station with no staff on the platform).
// One world: a railway station hall of the 1970s. A split-flap departure board (soot-black flaps, a fine hinge line across the
// middle, warm white condensed capitals, a leaf that falls when a value changes), enamel signs with rounded corners and two screws,
// a platform clock with a red hand, a long wooden bench, pale floor tiles in perspective, tall windows whose light falls at an angle,
// small flat silhouettes of travellers with suitcases, never a face.
//  coverArt():  the cover; window, clock, a three-word board and one traveller looking up, all away from the title.
//  tableau():   reader-driven toggles (data-t-...: requests): the departure board, one row per request, the total at the foot.
//  enseigne():  reader-driven range (data-v, words): one big enamel sign fills up while the bench empties.
//  hauteur():   reader-driven range (data-v, cm): six silhouettes against a tiled wall, a bar that slides up and down.
//  retour():    reader-driven range (data-v, seconds): the platform clock above two platforms of twelve travellers.
//  silence():   reader-driven choice (data-choice, who notices): a week as five tracks of ten hours, with dark tunnels.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Flaps carry whole words: an Arabic word is never cut into letters. Art without words is mirrored for Arabic (art()), words are placed apart.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, RQ, RQ_DEF, REQ, gainOf, tableau as tableauOf, EG, PAT, SIGNW, enseigne as enseigneOf, PP, HA, REACH, BAND, hauteur as hauteurOf,
  RE, PAUSE, GAP, retour as retourOf, SI_OPT, SI_DEF, BR, DAYH, WEEK, OPEN, SN, BN, silence as silenceOf, dayOf, hourOf, hm,
} from './gare-hall-strings.mjs';

export const STRINGS = DRAWN;

const WALL = '#1D5B69'; const WALLD = '#123F4B'; const DEEP = '#0B2F3A'; const WARM = '#F7EDD6'; const SOOT = '#15171A'; const FLAP = '#212429'; const FLAPH = '#2F343A'; const INK = '#0A0B0C'; const MUST = '#E3AA34'; const MUSTD = '#8E6310'; const RED = '#BF2A1C'; const REDL = '#FF8A73'; const TILE = '#D9E1D6'; const TILED = '#A9BDB6'; const PALE = '#CFE3E2'; const GREEN = '#14603F'; const WOOD = '#8A5730'; const WOODD = '#51300F'; const GREY = '#5F6B70';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 36, weight: 700, fill: WARM, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: WARM, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
// condensed capitals of the flaps (Latin); Arabic keeps its whole joined words at their natural width
const CON = 0.84;
const cap = (c, x, y, str, width, o = {}) => { const q = { size: 42, weight: 800, fill: WARM, ...o }; if (c.rtl && /[\u0600-\u06FF]/.test(str)) { over(str, width, q.size * 0.47); return text(c, r1(x), r1(y - 2), str, q); } const S = String(str).toUpperCase(); over(S, width, q.size * 0.64 * CON); const a = flip(c, q.anchor || 'start'); return text({ X: () => 0, A: (z) => z, dir: 'ltr' }, 0, 0, S, { ...q, anchor: c.rtl ? a : q.anchor || 'start' }).replace('<text ', `<text transform="translate(${r1(c.X(x))} ${r1(y)}) scale(${CON} 1)" `); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-sl{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box;transform-origin:50% 100%}.${P}-lf{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, its leaves fall (lf), its walkers step in (st)
const replay = (P, R, k, inner) => [['lf', 'leaf .5s ease-in'], ['st', 'step .5s ease-out']].filter(([q]) => inner.includes(`${P}-${q}`)).map(([q, a]) => `${R.map((z) => `${z} .${k} .${P}-${q}`).join(',')}{animation:${P}-${a} both}`).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-leaf{0%{opacity:1;transform:none}98%{opacity:1;transform:scaleY(-1)}100%{opacity:0;transform:scaleY(-1)}}@keyframes ${P}-step{from{transform:translateX(-26px)}}@keyframes ${P}-sway{0%,100%{transform:none}50%{transform:rotate(1.6deg)}}@keyframes ${P}-beam{0%,100%{opacity:1;transform:none}50%{opacity:.78;transform:translateX(26px)}}@keyframes ${P}-tick{to{transform:rotate(360deg)}}`;

// ── flaps, enamel, light, floor ───────────────────────────────────────────
// a flap: body, lighter upper half; the hinge line stays behind the words (in front it reads as crossed out), its two clips are drawn after. leaf(): the upper half that falls over the lower one
const back = (c, x, y, w, h) => rect(c, x, y, w, h, INK, ' rx="8"') + rect(c, x + 3, y + 3, w - 6, h - 6, FLAP, ' rx="6"') + rect(c, x + 3, y + 3, w - 6, h / 2 - 3, FLAPH, ' rx="6"') + `<path d="M${r1(c.RX(x, w))} ${r1(y + h / 2)}h${r1(w)}" stroke="${INK}" stroke-width="2.4"/>`;
const hinge = (c, x, y, w, h) => { const a = c.RX(x, w); return `<path d="M${r1(a + 1)} ${r1(y + h / 2 - 9)}h8v18h-8zM${r1(a + w - 9)} ${r1(y + h / 2 - 9)}h8v18h-8z" fill="#6D757B"/>`; };
const leaf = (P, c, x, y, w, h) => `<rect class="${P}-mv ${P}-lf" x="${r1(c.RX(x + 4, w - 8))}" y="${r1(y + 4)}" width="${r1(w - 8)}" height="${r1(h / 2 - 5)}" rx="5" fill="#3A4047" opacity="0"/>`;
const screw = (x, y, d = 1) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="#B9C3C2" stroke="#4C5A5E" stroke-width="2.5"/><path d="M${r1(x - 5)} ${r1(y - 3 * d)}l10 ${6 * d}" stroke="#4C5A5E" stroke-width="3"/>`;
const enamel = (c, x, y, w, h, fill = DEEP, edge = WARM, rx = 18) => { const a = c.RX(x, w); return `<rect x="${r1(a + 5)}" y="${r1(y + 8)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="#04161B" opacity=".4"/><rect x="${r1(a)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}"/><rect x="${r1(a + 7)}" y="${r1(y + 7)}" width="${r1(w - 14)}" height="${r1(h - 14)}" rx="${rx - 6}" fill="none" stroke="${edge}" stroke-width="4"/>`; };
const tickM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const crossM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
// floor tiles in perspective between y and H
const floor = (y, H) => { const h = H - y; const rows = [0, 0.14, 0.34, 0.62, 1].map((k) => r1(y + k * h)); return `<path fill="${TILE}" d="M0 ${y}h1200v${h}H0z"/><path d="${rows.slice(1, -1).map((v) => `M0 ${v}h1200`).join('')}${span(-9, 9).map((i) => `M${600 + i * 74} ${y}L${600 + i * 150} ${H}`).join('')}" stroke="${TILED}" stroke-width="3"/><path d="M0 ${y}h1200" stroke="${DEEP}" stroke-width="8"/>`; };
const beams = (P, H, xs, o = 0.1) => xs.map(([x, w], i) => `<path class="${P}-mv" style="animation:${P}-beam ${11 + i * 3}s ease-in-out ${-i * 4}s infinite" d="M${x} 0h${w}l${-H * 0.42} ${H}h${-w * 1.4}z" fill="#FFE9B0" fill-opacity="${o}"/>`).join('');
// travellers, 100 units tall, feet at 0 0, never a face
const T = {
  coat: 'M-6-93a7 7 0 1 0 14 0 7 7 0 1 0-14 0zM-11-79q1-6 8-6h8q7 0 8 6l4 38h-6v37q4 1 5 4H6L1-37-4 0h-10q1-3 4-4l1-37h-6z',
  long: 'M-6-93a7 7 0 1 0 14 0 7 7 0 1 0-14 0zM-10-79q1-6 8-6h6q7 0 8 6l7 69h-8l1 6q3 1 4 4H5l-3-10-3 10h-10q1-3 4-4l1-6h-9z',
  veil: 'M1-101q10 0 10 11 0 7 3 12l7 68h-8l1 6q3 1 4 4H7l-4-10-3 10h-10q1-3 4-4l1-6h-10l7-68q4-5 3-12 0-11 9-11z',
  walk: 'M-3-93a7 7 0 1 0 14 0 7 7 0 1 0-14 0zM-9-78q2-7 9-7h7q7 0 8 7l3 34-6 2 14 34 3 5q0 2-3 3l-6 0-15-33-12 33h-11q0-3 5-5l9-34z',
};
// the same people seen from the side, facing the button
const SIDE = {
  coat: 'M-6-93a6.6 6.6 0 1 0 13.2 0 6.6 6.6 0 1 0-13.2 0zM-7-78q0-7 6-7h3q6 0 6.5 7l1.5 34-2 18 1 22q6 1 6 4H-4l-1-26-2-24z',
  long: 'M-6-93a6.6 6.6 0 1 0 13.2 0 6.6 6.6 0 1 0-13.2 0zM-7-78q0-7 6-7h3q6 0 6.5 7l3.5 68h-3v6q5 1 5 4H-3l-1-10h-6z',
  veil: 'M1-101q8 0 8 9 0 4-2 7 3 4 3 9l3 66h-3v6q5 1 5 4H-3l-1-10h-7l1-64q1-8 3-12-1-4-1-7 0-8 9-8z',
};
const KIND = ['coat', 'long', 'walk', 'veil'];
const hand = (fill) => `<path d="M-22-20h15v13h-15zM-18-20v-4h7v4" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
const bagD = 'M0 0v-26q0-3 3-3h20q3 0 3 3V0zM8-29v-6h10v6M0-17h26';
const bag = (x, fill = WOOD) => `<path transform="translate(${x})" d="${bagD}" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
const man = (P, k, x, y, h, fill, o = {}) => at(x, y, `<g${o.still ? '' : ` class="${P}-mv${o.st ? ` ${P}-st` : ''}"${o.st ? '' : ` style="animation:${P}-sway ${r1(4 + (x % 5) * 0.7)}s ease-in-out ${-r1(x % 7)}s infinite"`}`}><path d="${(o.side ? SIDE : T)[k]}" fill="${fill}"/></g>${o.bag ? bag(o.bag, o.bagc) : ''}${o.hand ? hand(WOOD) : ''}`, ` scale(${r1((h / 100) * 100) / 100})`);

const head = (c, t, H, P, wall, extra = '') => open(H, t.title, t.alt) + `${extra}<path fill="${wall}" d="M0 0h1200v${H}H0z"/>` + art(c, beams(P, H, [[420, 170], [820, 120], [1130, 190]]));
const title = (c, t) => enamel(c, 40, 34, 1120, 100) + screw(66, 84) + screw(1134, 84, -1) + mid(c, 600, c.rtl ? 100 : 101, t.title, 1010, { size: c.rtl ? 50 : 52, weight: 800 }) + say(c, 60, 188, t.header, 1090, { size: 37, weight: 600, fill: PALE });
const foot = (c, H, note) => rect(c, 0, H - 74, 1200, 74, DEEP) + say(c, 60, H - 26, note, 1090, { size: 35, weight: 600, fill: WARM });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// clock: a white dial with sixty marks; the hand turns about the centre of the dial
const dial = (x, y, r) => `<circle cx="${x + 5}" cy="${y + 9}" r="${r + 14}" fill="#04161B" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r + 14}" fill="${SOOT}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${WARM}"/>`;
const marks = (x, y, r) => `<path d="${span(0, 59).map((i) => { const a = (i * Math.PI) / 30; const q = i % 5 ? 0.94 : 0.86; return `M${r1(x + Math.sin(a) * r * q)} ${r1(y - Math.cos(a) * r * q)}L${r1(x + Math.sin(a) * r * 0.98)} ${r1(y - Math.cos(a) * r * 0.98)}`; }).join('')}" stroke="${SOOT}" stroke-width="${r1(r / 34)}"/>`;
const arc = (x, y, r, sec, col, w) => { if (sec >= 60) return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"/>`; const a = (sec * Math.PI) / 30; return `<path d="M${x} ${y - r}A${r} ${r} 0 ${sec > 30 ? 1 : 0} 1 ${r1(x + Math.sin(a) * r)} ${r1(y - Math.cos(a) * r)}" fill="none" stroke="${col}" stroke-width="${w}"/>`; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'gh0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<path fill="${WALL}" d="M0 0h1200v${H}H0z"/>`;
  // everything stays right of x = 800 (left of it in Arabic): the title keeps a plain wall
  let a = `<path d="M800 0h400v${H}H800z" fill="${WALLD}"/><path d="M836 0v250h132V0zM1000 0v250h132V0z" fill="#F3D793"/><path d="M836 82h132M836 166h132M902 0v250M1000 82h132M1000 166h132M1066 0v250" stroke="${DEEP}" stroke-width="8"/><path class="${P}-mv" style="animation:${P}-beam 9s ease-in-out infinite" d="M1000 250h132l68 310v110h-150zM836 250h132l96 420H900z" fill="#FFE9B0" fill-opacity=".16"/>`;
  a += `<path d="M800 560h400v110H800z" fill="${TILE}"/><path d="M800 582h400M800 616h400M880 560l-40 110M960 560l-10 110M1040 560l20 110M1120 560l50 110" stroke="${TILED}" stroke-width="3"/><path d="M800 560h400" stroke="${DEEP}" stroke-width="8"/><path d="M796 0h8v670h-8z" fill="${DEEP}"/>`;
  s += art(c, a);
  s += art(c, `<path d="M880 250v26M1120 250v26" stroke="${SOOT}" stroke-width="8"/><path d="M832 274h336v212H832z" fill="${SOOT}"/>`);
  t.board.forEach((w, i) => { const y = 286 + i * 64; const ar = /[\u0600-\u06FF]/.test(w); const X = c.X(1000); s += back(c, 844, y, 312, 58) + (ar ? text({ ...c, X: (x) => x, dir: 'rtl' }, X, y + 42, w, { size: 40, weight: 800, fill: WARM, anchor: 'middle' }) : text({ X: () => 0, A: (z) => z, dir: 'ltr' }, 0, 0, w, { size: 44, weight: 800, fill: i ? WARM : MUST, anchor: 'middle' }).replace('<text ', `<text transform="translate(${X} ${y + 45}) scale(.88 1)" `)) + hinge(c, 844, y, 312, 58); });
  const x = c.X(1084); s += dial(x, 100, 74) + marks(x, 100, 74) + line(`M${x} 100V58`, SOOT, 9) + line(`M${x} 100l30 22`, SOOT, 9) + `<g class="${P}-ck" style="animation:${P}-tick 60s steps(60) infinite;transform-origin:${x}px 100px"><path d="M${x} 118V40" stroke="${RED}" stroke-width="5"/><circle cx="${x}" cy="46" r="9" fill="${RED}"/></g>`;
  s += art(c, man(P, 'coat', 930, 640, 146, INK, { bag: 18, bagc: WOOD }));
  s += say(c, 60, 92, t.eyebrow, 720, { size: 34, weight: 700, fill: MUST });
  t.title.forEach((l, i) => { s += say(c, 56, 236 + i * 134, l, 730, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  s += art(c, `<path d="M60 432h420v14H60z" fill="${MUST}"/>`);
  s += say(c, 60, 526, t.subtitle[0], 720, { size: 42, weight: 700 }) + say(c, 60, 580, t.subtitle[1], 720, { size: 42, weight: 700, fill: MUST }) + say(c, 60, 638, 'symloop.com', 300, { size: 32, weight: 700, fill: PALE });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 100%}${KEYS(P)}${calm(P)}@media (prefers-reduced-motion: reduce){svg .${P}-ck{animation:none !important}}</style></svg>`;
}

// ── 1. the departure board ────────────────────────────────────────────────
export function tableau(t, rtl, s0 = RQ_DEF) {
  const c = ctx(rtl); const P = 'gh1'; const css = [base(P)]; const Q = states(RQ).map((q) => ({ q, r: tableauOf(q) })); const on = toggler(P, css, s0, RQ); const l = t.l; const f = (v) => nf(l, v); const H = 1560; const when = (g) => Q.filter(g).map((z) => z.q);
  const y0 = 296; const dy = 98; const h = 86; const cols = [[62, 74], [146, 604], [760, 132], [902, 236]]; const yb = y0 + 7 * dy;
  let s = head(c, t, H, P, WALL) + title(c, t);
  s += art(c, `<path d="M180 214v20M1020 214v20" stroke="${SOOT}" stroke-width="12"/>`) + rect(c, 40, 226, 1120, yb - 226 + 16, SOOT, ' rx="14"');
  s += say(c, 156, 278, t.col[0], 500, { size: 35, fill: MUST }) + mid(c, 826, 278, t.col[1], 170, { size: 35, fill: MUST }) + mid(c, 1020, 278, t.col[2], 230, { size: 35, fill: MUST });
  let hinges = '';
  RQ.forEach((k, i) => { const y = y0 + i * dy; const Y = when((z) => z.q[k]); const Z = when((z) => !z.q[k]); const W = when((z) => z.r.worst === k);
    cols.forEach(([x, w]) => { s += back(c, x, y, w, h); hinges += hinge(c, x, y, w, h); });
    s += num(c, 826, y + 58, REQ[k].n, { size: 46, anchor: 'middle' });
    s += on(Z, cap(c, 166, y + 59, t.name[k], 560, { size: rtl ? 42 : 44, fill: '#8C979C' }) + line(`M${c.X(86)} ${y + 28}h${c.rtl ? -26 : 26}`, '#8C979C', 7) + line(`M${c.X(996)} ${y + 28}h${c.rtl ? -48 : 48}`, '#8C979C', 7) + cols.filter((q, j) => j !== 2).map(([x, w]) => leaf(P, c, x, y, w, h)).join(''));
    s += on(Y, cap(c, 166, y + 59, t.name[k], 400, { size: rtl ? 42 : 44 }) + tickM(c.X(98), y + 42, 17, MUST, 9) + num(c, t.min ? 992 : 1020, y + 60, f(gainOf(k)), { size: 50, anchor: t.min ? 'end' : 'middle', fill: MUST }) + say(c, 1006, y + 57, t.min, 130, { size: 35, fill: MUST }) + cols.filter((q, j) => j !== 2).map(([x, w]) => leaf(P, c, x, y, w, h)).join(''), ` data-need="${k}"`);
    s += on(W, rect(c, 550, y + 8, 190, h - 16, RED, ` rx="8" stroke="${WARM}" stroke-width="3"`) + mid(c, 645, y + 56, t.out, 186, { size: 35, weight: 800 }), ` data-worst="${k}"`); });
  s += hinges;
  // three totals at the foot: given back, minus reading, left
  const y1 = yb + 78; const box = [[40, 350], [425, 350], [810, 350]]; [t.gain, t.cost, t.net].forEach((w, i) => { s += say(c, box[i][0] + 8, y1 - 16, w, 346, { size: 35, fill: i === 2 ? MUST : WARM }) + back(c, box[i][0], y1, box[i][1], 150); });
  css.push(`.${P}-n{font-family:var(--font-ibm-plex-arabic),'Segoe UI',Arial,sans-serif;font-size:100px;font-weight:800;text-anchor:middle}`);
  s += `<defs><g id="${P}-lv">${box.map(([x, w]) => `<path d="M${r1(c.RX(x, w) + 5)} ${y1 + 4}h340v70h-340z" fill="#3A4047"/>`).join('')}</g></defs><g fill="${WARM}">`;
  const tail = '</g>'; let deco = line(`M${c.X(396)} ${y1 + 75}h${c.rtl ? -22 : 22}`, WARM, 8) + line(`M${c.X(781)} ${y1 + 67}h${c.rtl ? -22 : 22}m0 17h${c.rtl ? 22 : -22}`, WARM, 7);
  const ys = y1 + 196; s += enamel(c, 40, ys, 735, 92, DEEP, MUST, 16);
  s += deco; Q.forEach(({ q, r }) => { const V = [r.gain, r.cost, r.net]; s += on([q], V.map((v, i) => `<text class="${P}-n" x="${c.X(box[i][0] + 175)}" y="${y1 + 108}"${i === 2 ? ` fill="${MUST}"` : ''}>${f(v)}</text>`).join('') + `<use href="#${P}-lv" class="${P}-mv ${P}-lf" opacity="0"/>`, ` data-gain="${r.gain}" data-cost="${r.cost}" data-net="${r.net}" data-lose="${r.lose}"`); });
  s += tail;
  [...new Set(Q.map((z) => z.r.n))].forEach((n) => { s += on(when((z) => z.r.n === n), (l === 'ar' ? say(c, 76, ys + 59, t.btn[0], 160, { size: 36 }) + num(c, 214, ys + 60, n, { size: 46, fill: MUST }) : num(c, 92, ys + 60, n, { size: 46, fill: MUST }) + say(c, 134, ys + 59, t.btn[l === 'fr' ? +(n > 1) : +(n !== 1)], 200, { size: 36 })) + num(c, l === 'en' ? 420 : 460, ys + 60, `${f(n * 1.5)}${l === 'ar' ? '' : ' s'}`, { size: 46, anchor: 'end', fill: MUST }) + say(c, l === 'en' ? 440 : 480, ys + 59, l === 'ar' ? `ث ${t.sec}` : t.sec, 280, { size: 36 }), ` data-n="${n}"`); });
  s += box.map(([x, w]) => hinge(c, x, y1, w, 150)).join('');
  s += art(c, floor(ys + 130, H) + man(P, 'veil', 860, H - 100, 214, INK, { bag: 17 }) + man(P, 'coat', 1000, H - 92, 226, WALLD) + man(P, 'long', 1100, H - 104, 204, INK));
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. one big sign, ten people on the bench ──────────────────────────────
export function enseigne(t, rtl, v0 = EG.def) {
  const c = ctx(rtl); const P = 'gh2'; const css = [base(P)]; const KS = span(EG.min, EG.max, EG.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const H = 1826; const y0 = 222; const dy = 62; const hs = 12 * dy + 88;
  let s = head(c, t, H, P, WALL) + title(c, t);
  s += enamel(c, 40, y0, 1120, hs, WARM, WALLD, 30) + screw(68, y0 + 27) + screw(1132, y0 + 27, -1) + screw(68, y0 + hs - 27, -1) + screw(1132, y0 + hs - 27);
  SIGNW[l].forEach((w, i) => { const y = y0 + 88 + i * dy; const Y = KS.filter((v) => v > i * 5); const Z = KS.filter((v) => v <= i * 5); const x = c.X(100);
    s += on(Z, line(`M${x} ${y - 6}H${c.X(1090)}`, '#B9B093', 4, ' stroke-dasharray="1 16"')) + on(Y, say(c, 100, y + 6, w, 1000, { size: i ? 43 : 48, weight: i ? 600 : 800, fill: i ? DEEP : RED }) + rect(c, 72, y - 28, 12, 36, MUST, ' rx="4"'), ` data-line="${i + 1}"`); });
  // three flaps: words, seconds, people still there
  const y1 = y0 + hs + 74; const box = [[40, 300], [365, 385], [775, 385]]; const lab = [t.w, `${t.t}`, t.here]; box.forEach(([x, w], i) => { s += say(c, x + 8, y1 - 16, lab[i], w - 8, { size: 36, fill: i === 2 ? MUST : WARM }) + back(c, x, y1, w, 140); });
  KS.forEach((v) => { const q = enseigneOf(v); s += on(v, num(c, 190, y1 + 102, v, { size: 96, anchor: 'middle' }) + num(c, 610, y1 + 102, nf(l, q.t), { size: 96, anchor: 'end' }) + say(c, 628, y1 + 100, t.s, 90, { size: 56, weight: 800 }) + num(c, 906, y1 + 102, q.n, { size: 96, anchor: 'end', fill: MUST }) + say(c, 926, y1 + 98, t.of, 226, { size: 46, weight: 800, fill: MUST }) + box.map(([x, w]) => leaf(P, c, x, y1, w, 140)).join(''), ` data-w="${v}" data-t="${q.t}" data-here="${q.n}"`); });
  s += box.map(([x, w]) => hinge(c, x, y1, w, 140)).join('');
  // the bench: ten places, each with a patience; a person who leaves stands up and walks
  const yb = y1 + 434; const dx = 108; const X = (i) => 114 + i * dx; s += art(c, floor(yb + 6, H)) + say(c, 60, y1 + 200, t.pat, 1080, { size: 36, fill: PALE });
  s += art(c, `<path d="M44 ${yb - 74}h1112v22H44zM44 ${yb - 154}h1112v18H44zM44 ${yb - 122}h1112v18H44z" fill="${WOOD}" stroke="${WOODD}" stroke-width="3"/><path d="M90 ${yb - 52}l-10 66h16l12-66zM600 ${yb - 52}l-8 66h16l8-66zM1110 ${yb - 52}l10 66h-16l-12-66z" fill="${WOODD}"/>`);
  const sit = (x, i) => at(x, yb + 10, `<path class="${P}-mv" style="animation:${P}-sway ${r1(4 + (i % 4) * 0.8)}s ease-in-out ${-i}s infinite" d="${i % 3 === 1 ? 'M0-188q17 0 17 19 0 11 7 17l8 62v18l-4 62h-22l-1-58h-10l-1 58h-22l-4-62v-18l8-62q7-6 7-17 0-19 17-19z' : 'M-15-172a15 15 0 1 0 30 0 15 15 0 1 0-30 0zM-30-140q2-13 15-13h30q13 0 15 13l4 56v18l-4 58q6 2 7 8H5l-2-60h-6l-2 60h-32q1-6 7-8l-4-58v-18z'}" fill="${i % 2 ? '#0F2D36' : INK}"/>`);
  PAT.forEach((p, i) => { const A = KS.filter((v) => enseigneOf(v).here[i]); const Z = KS.filter((v) => !enseigneOf(v).here[i]); const x = X(i); const bx = c.X(x);
    s += on(A, art(c, sit(x, i)) + enamel(c, x - 46, yb + 44, 92, 108, DEEP, WARM, 12) + mid(c, x, yb + 98, p, 80, { size: 44, weight: 800 }) + tickM(bx, yb + 126, 11, '#8FE0B0', 7), ` data-sit="${p}"`);
    s += on(Z, art(c, `<g opacity=".8">${man(P, 'walk', x - 4, yb + 16, 222, RED, { st: 1 })}</g>`) + enamel(c, x - 46, yb + 44, 92, 108, RED, WARM, 12) + mid(c, x, yb + 98, p, 80, { size: 44, weight: 800 }) + crossM(bx, yb + 124, 9, WARM, 7), ` data-gone="${p}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. six people against the tiled wall ──────────────────────────────────
export function hauteur(t, rtl, v0 = HA.def) {
  const c = ctx(rtl); const P = 'gh3'; const css = [base(P)]; const KS = span(HA.min, HA.max, HA.step); const on = maker(P, css, 'data-v', v0); const H = 1500; const K = 3.6; const yf = 960; const Yc = (cm) => yf - cm * K; const cw = 170; const X = (i) => 200 + i * cw; const dx = 26 * K;
  let s = head(c, t, H, P, WALL, `<defs><pattern id="${P}-t" width="72" height="36" patternUnits="userSpaceOnUse" y="${yf % 36}"><path fill="#C9D6CE" d="M0 0h72v36H0z"/><path d="M0 0h72M0 0v18M36 18v18M0 18h72" stroke="#AFC1B8" stroke-width="2"/></pattern></defs>`) + title(c, t);
  s += `<path fill="url(#${P}-t)" d="M0 222h1200v${yf - 222}H0z"/><path d="M0 222h1200" stroke="${DEEP}" stroke-width="10"/>`;
  s += `<path fill="#FFF6DC" d="M0 ${r1(Yc(BAND[1]))}h1200v${r1((BAND[1] - BAND[0]) * K)}H0z"/><path d="M0 ${r1(Yc(BAND[1]))}h1200M0 ${r1(Yc(BAND[0]))}h1200" stroke="${MUSTD}" stroke-width="3" stroke-dasharray="12 8"/>` + art(c, at(0, 226, beams(P, yf - 226, [[560, 150], [1010, 150]], 0.26)));
  // people: drawn in cm, feet on the floor
  const body = {
    enf: (x) => man(P, 'coat', x, yf, 122 * K, INK, { still: 1, side: 1 }),
    fau: (x) => at(x, yf, `<circle cx="-12" cy="-28" r="25" fill="none" stroke="${RED}" stroke-width="6"/><circle cx="20" cy="-7" r="6" fill="none" stroke="${RED}" stroke-width="5"/><path d="M-22-84v34h30l10 36" fill="none" stroke="${RED}" stroke-width="5"/><path d="M-15-114a10.5 10.5 0 1 0 21 0 10.5 10.5 0 1 0-21 0zM-18-90q1-10 10-10h5q9 0 9 10l1 32h12q8 0 9 8l4 38h7q3 1 3 6H22l-5-34H-9q-9 0-9-9z" fill="${INK}"/>`, ` scale(${K})`),
    pet: (x) => man(P, 'veil', x, yf, 148 * K, INK, { still: 1, side: 1 }),
    gra: (x) => man(P, 'coat', x, yf, 186 * K, INK, { still: 1, side: 1 }),
    bra: (x) => man(P, 'long', x, yf, 168 * K, INK, { still: 1, side: 1 }) + at(x, yf, `<path d="M-28-138a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0zM-29-124q1-6 7-6h5q6 1 6 7v24q0 7-8 7h-3q-7 0-7-7z" fill="${RED}"/><path d="M-6-134q-16 10-20 32l20 6" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`, ` scale(${K})`),
    age: (x) => man(P, 'long', x, yf, 160 * K, INK, { still: 1, side: 1 }) + at(x, yf, `<path d="M-22-3v-75q0-6 6-6" fill="none" stroke="${WOODD}" stroke-width="5" stroke-linecap="round"/><path d="M-6-128q-10 22-12 44" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`, ` scale(${K})`),
  };
  const SH = { enf: 98, fau: 90, pet: 120, gra: 150, bra: 136, age: 128 };
  // the bar slides with the value (CSS variable set by the page): the rail runs behind the people, the buttons in front of them
  s += `<g class="${P}-sl"><path d="M0 ${r1(Yc(v0) - 6)}h1200v12H0z" fill="${MUSTD}"/></g>`;
  PP.forEach((k, i) => { const x = X(i); s += art(c, body[k](x)); const [a, b] = REACH[k]; const xr = c.X(x + dx + 26);
    s += `<path d="M${xr} ${r1(Yc(b))}V${r1(Yc(a))}M${xr - 9} ${r1(Yc(b))}h18M${xr - 9} ${r1(Yc(a))}h18" stroke="${WALL}" stroke-width="6" fill="none"/>`;
    const yes = KS.filter((v) => hauteurOf(v).yes.includes(k)); const no = KS.filter((v) => !yes.includes(v)); const y0 = Yc(SH[k]);
    yes.forEach((v) => { const y = Yc(v); const bend = v < SH[k] - 30 ? 22 : v > SH[k] ? 40 : 46; s += on(v, art(c, line(`M${x + 6} ${r1(y0)}Q${x + bend} ${r1((y + y0) / 2 + 24)} ${r1(x + dx - 12)} ${r1(y)}`, INK, 24)), ` data-arm="${k}"`); });
    s += on(no, art(c, line(`M${x + 4} ${r1(y0)}q34 60 22 ${r1(Math.min(150, (SH[k] - 40) * K * 0.62))}`, INK, 24)));
    s += mid(c, x + 10, yf + 58, t.who[k][0], 168, { size: 36 }) + mid(c, x + 10, yf + 98, t.who[k][1], 168, { size: 36 }) + back(c, x - 68, yf + 118, 156, 74) + on(yes, cap(c, x - 8, yf + 170, t.yes, 84, { size: 40, fill: MUST }) + tickM(c.X(x - 36), yf + 156, 13, MUST, 8) + leaf(P, c, x - 68, yf + 118, 156, 74), ` data-yes="${k}"`) + on(no, cap(c, x - 8, yf + 170, t.no, 84, { size: 40, fill: REDL }) + crossM(c.X(x - 36), yf + 155, 11, REDL, 8) + leaf(P, c, x - 68, yf + 118, 156, 74), ` data-no="${k}"`) + hinge(c, x - 68, yf + 118, 156, 74); });
  // height scale, in cm
  s += rect(c, 36, Yc(192), 92, 192 * K, DEEP, ' rx="8"') + span(20, 180, 20).map((v) => num(c, 74, Yc(v) + 13, v, { size: 35, anchor: 'middle' }) + line(`M${c.X(112)} ${r1(Yc(v))}H${c.X(128)}`, WARM, 5)).join('');
  s += `<path d="M0 ${yf}h1200" stroke="${DEEP}" stroke-width="10"/>`;
  css.push(`.${P}-sl{transition:transform .45s cubic-bezier(.3,.8,.4,1)}div>svg .${P}-sl{transform:translateY(calc((${v0} - var(--v, ${v0}))*${K}px))}`);
  s += `<g class="${P}-sl">${art(c, PP.map((k, i) => `<rect x="${r1(X(i) + dx - 20)}" y="${r1(Yc(v0) - 20)}" width="40" height="40" rx="9" fill="${MUST}" stroke="${INK}" stroke-width="5"/>`).join('') + `<path d="M22 ${r1(Yc(v0))}l22-18v36z" fill="${MUST}" stroke="${INK}" stroke-width="4"/>`)}</g>`;
  const y1 = yf + 282; const box = [[40, 350], [425, 350], [810, 350]]; [t.btn, t.reach, t.gap].forEach((w, i) => { s += say(c, box[i][0] + 8, y1 - 16, w, 346, { size: 36, fill: i === 1 ? MUST : WARM }) + back(c, box[i][0], y1, 350, 134); });
  KS.forEach((v) => { const q = hauteurOf(v); s += on(v, num(c, 244, y1 + 98, v, { size: 88, anchor: 'end' }) + say(c, 262, y1 + 96, t.cm, 110, { size: 52, weight: 800 }) + num(c, 540, y1 + 98, q.n, { size: 88, anchor: 'end', fill: MUST }) + say(c, 560, y1 + 94, t.of, 208, { size: 44, weight: 800, fill: MUST }) + num(c, 1000, y1 + 98, q.gap, { size: 88, anchor: 'end' }) + say(c, 1018, y1 + 96, t.cm, 110, { size: 52, weight: 800 }) + box.map(([x, w]) => leaf(P, c, x, y1, w, 134)).join(''), ` data-h="${v}" data-n="${q.n}" data-gap="${q.gap}"`); });
  s += box.map(([x, w]) => hinge(c, x, y1, w, 134)).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. the platform clock and two platforms ───────────────────────────────
export function retour(t, rtl, v0 = RE.def) {
  const c = ctx(rtl); const P = 'gh4'; const css = [base(P)]; const KS = span(RE.min, RE.max, RE.step); const on = maker(P, css, 'data-v', v0); const H = 1804; const cx = c.X(280); const cy = 440; const R = 206;
  let s = head(c, t, H, P, WALL) + title(c, t);
  s += art(c, `<path d="M272 214h16v30h-16z" fill="${SOOT}"/>`) + dial(cx, cy, R);
  KS.forEach((v) => { s += on(v, arc(cx, cy, 142, Math.min(60, v), MUST, 52) + (v > 60 ? arc(cx, cy, 86, v - 60, MUSTD, 46) : ''), ` data-arc="${v}"`); });
  s += marks(cx, cy, R);
  css.push(`.${P}-sl{transition:transform .6s cubic-bezier(.3,.8,.4,1);transform-origin:${cx}px ${cy}px}div>svg .${P}-sl{transform:rotate(calc((var(--v, ${v0}) - ${v0})*6deg))}`);
  s += `<g class="${P}-sl"><g transform="rotate(${v0 * 6} ${cx} ${cy})"><path d="M${cx} ${cy + 46}V${cy - R + 34}" stroke="${RED}" stroke-width="10" stroke-linecap="round"/><circle cx="${cx}" cy="${cy - R + 52}" r="20" fill="${RED}"/></g></g><circle cx="${cx}" cy="${cy}" r="16" fill="${SOOT}"/>`;
  s += back(c, 560, 260, 600, 200); KS.forEach((v) => { s += on(v, num(c, 950, 416, v, { size: 164, anchor: 'end' }) + say(c, 978, 412, t.s, 150, { size: 100, weight: 800 }) + leaf(P, c, 560, 260, 600, 200), ` data-t="${v}"`); }); s += hinge(c, 560, 260, 600, 200);
  s += t.big.map((w, i) => say(c, 568, 520 + i * 52, w, 590, { size: 44, fill: i ? WARM : MUST })).join('');
  const quay = (y, q, k, C, arr, test, kind) => { const yf = y + 368; const dx = 93; const X = (i) => 88 + i * dx; let z = enamel(c, 40, y, 690, 84) + say(c, 74, y + 56, q, 640, { size: 42, weight: 800 }) + back(c, 750, y - 6, 410, 96);
    KS.forEach((v) => { const n = retourOf(v)[kind]; z += on(v, num(c, 866, y + 66, n, { size: 70, anchor: 'end', fill: n ? REDL : MUST }) + say(c, 882, y + 61, t.of, 270, { size: 42, weight: 800 }) + leaf(P, c, 750, y - 6, 410, 96), ` data-${kind}="${n}"`); });
    z += hinge(c, 750, y - 6, 410, 96) + say(c, 60, y + 136, k, 800, { size: 36, fill: PALE }) + `<path d="M0 ${yf}h1200v144H0z" fill="${TILE}"/><path d="M0 ${yf + 9}h1200" stroke="${MUST}" stroke-width="14" stroke-dasharray="40 10"/><path d="M0 ${yf}h1200" stroke="${DEEP}" stroke-width="5"/>`;
    arr.forEach((p, i) => { const x = X(i); const Y = KS.filter((v) => test(v)[i]); const Z = KS.filter((v) => !test(v)[i]); const who = kind === 'nc' ? KIND[[0, 1, 3, 0, 3, 1][i % 6]] : 'walk'; const hh = 176 + ((i * 7) % 4) * 8; const b = kind === 'ns' && i % 2 === 0 ? { hand: 1 } : {};
      const plate = (bad) => enamel(c, x - 43, yf + 22, 86, 104, bad ? RED : DEEP, WARM, 12) + mid(c, x, yf + 73, p, 76, { size: p > 99 ? 36 : 41, weight: 800 }) + (bad ? crossM(c.X(x), yf + 100, 9, WARM, 7) : tickM(c.X(x), yf + 101, 11, '#8FE0B0', 7));
      z += on(Z, art(c, man(P, who, x, yf + 4, hh, INK, { ...b, still: i % 3 !== 0 })) + plate(false)) + on(Y, art(c, man(P, who, x, yf + 4, hh, RED, { ...b, st: 1 })) + plate(true), ` data-${kind}x="${p}"`); });
    return z; };
  s += quay(676, t.q1, t.k1, t.c1, PAUSE, (v) => retourOf(v).cut, 'nc') + quay(1206, t.q2, t.k2, t.c2, GAP, (v) => retourOf(v).see, 'ns');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. five tracks of ten hours, and tunnels ──────────────────────────────
export function silence(t, rtl, k0 = SI_DEF) {
  const c = ctx(rtl); const P = 'gh5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const y0 = 484; const dy = 206; const H = y0 + WEEK * dy + 92; const x0 = 262; const u = 88; const X = (m) => x0 + (m / 60) * u;
  let s = head(c, t, H, P, WALLD) + title(c, t);
  // the board: who notices, and the hours out of order
  s += back(c, 40, 220, 680, 150) + back(c, 744, 220, 416, 150) + SI_OPT.map((o) => { const q = silenceOf(o); const w = SN[l][o]; const L = l === 'ar' || room(w) < 21 ? [w] : ((a) => { const i = Math.ceil(a.length / 2); return [a.slice(0, i).join(' '), a.slice(i).join(' ')]; })(w.replace(/\u00a0/g, ' ').split(' ')); const d = hm(l, q.out); const D = l === 'ar' ? d.split(/ و(?=\d)/) : [d];
    return on(o, (L.length > 1 ? cap(c, 66, 280, L[0], 640, { size: 44 }) + cap(c, 66, 346, L[1], 640, { size: 44 }) : cap(c, 66, 311, L[0], 640, { size: 46 })) + (D[1] ? say(c, 768, 280, D[0], 380, { size: 48, weight: 800, fill: MUST }) + say(c, 768, 346, `و${D[1]}`, 380, { size: 48, weight: 800, fill: MUST }) : num(c, 952, 322, D[0].replace(' min', l === 'en' ? ' min' : ' min'), { size: l === 'en' ? 62 : 80, anchor: 'middle', fill: MUST })) + leaf(P, c, 40, 220, 680, 150) + leaf(P, c, 744, 220, 416, 150), ` data-out="${q.out}"`); }).join('') + hinge(c, 40, 220, 680, 150) + hinge(c, 744, 220, 416, 150);
  s += say(c, 768, 412, `${t.out} ${t.of}`, 400, { size: 35, fill: PALE });
  s += span(0, DAYH, 2).map((h) => num(c, x0 + h * u, 468, `${OPEN + h}`, { size: 36, anchor: 'middle', fill: MUST })).join('');
  span(0, WEEK - 1).forEach((d) => { const y = y0 + d * dy; const yt = y + 116; s += art(c, `<path d="M0 ${yt + 22}h1200v22H0z" fill="#3B2B1C"/><path d="${span(0, 46).map((i) => `M${8 + i * 26} ${yt + 14}h12v14h-12z`).join('')}" fill="${WOODD}"/><path d="M0 ${yt + 12}h1200" stroke="${TILED}" stroke-width="7"/>${span(0, DAYH).map((h) => `<path d="M${x0 + h * u} ${yt - 40}v34" stroke="${PALE}" stroke-width="${h % 2 ? 2.5 : 5}" opacity=".8"/>`).join('')}`) + enamel(c, 34, yt - 74, 178, 76, DEEP, WARM, 12) + mid(c, 123, yt - 22, t.day[d], 166, { size: 40, weight: 800 }); });
  // the breakdowns, and one tunnel per arrangement
  SI_OPT.forEach((o) => { silenceOf(o).L.forEach((b) => { span(dayOf(b.at), Math.min(WEEK - 1, dayOf(b.end - 1))).forEach((d) => { const a = Math.max(b.at, d * DAYH * 60) - d * DAYH * 60; const e = Math.min(b.end, (d + 1) * DAYH * 60) - d * DAYH * 60; const xa = X(a); const w = X(e) - xa; const yt = y0 + d * dy + 116; const r = Math.min(26, w / 2);
    s += on(o, art(c, `<path d="M${r1(xa)} ${yt + 30}v-${66 - r}q0-${r1(r)} ${r1(r)}-${r1(r)}h${r1(w - 2 * r)}q${r1(r)} 0 ${r1(r)} ${r1(r)}v${66 - r}z" fill="${INK}" stroke="${RED}" stroke-width="6" stroke-linejoin="round"/>${w > 90 ? `<path d="${span(1, Math.floor((w - 20) / 44)).map((i) => `M${r1(xa + i * 44)} ${yt - 22}l-16 34`).join('')}" stroke="#5B1D16" stroke-width="7"/>` : ''}`), ` data-tun="${b.k}:${e - a}"`); });
    const d = dayOf(b.at); const yt = y0 + d * dy + 116; s += on(o, say(c, X(b.at - d * DAYH * 60) + 6, yt + 78, hm(l, b.out), 420, { size: l === 'ar' ? 34 : 42, weight: 800, fill: b.self ? '#8FE0B0' : REDL }), ` data-dur="${b.k}:${b.out}"`); }); });
  BR.forEach((b) => { const d = dayOf(b.at); const yt = y0 + d * dy + 116; const x = X(b.at - d * DAYH * 60); const hand = b.k !== 'app'; s += art(c, `<path d="M${x} ${yt + 14}v-104" stroke="${WARM}" stroke-width="7"/><path d="M${x} ${yt - 94}h-46v26h46z" fill="${RED}" stroke="${WARM}" stroke-width="4"/>`) + say(c, x - 60, yt - 62, l === 'ar' ? `${BN[l][b.k]}، الساعة ${hourOf(b.at)}` : `${BN[l][b.k]}, ${hourOf(b.at)}${l === 'fr' ? '\u00a0h' : t.h}`, x - 60 - 226, { size: 37, weight: 700, anchor: 'end' }) + say(c, x - 16, yt + 78, hand ? t.hand : t.self, x - 40, { size: 35, weight: 600, fill: hand ? PALE : '#8FE0B0', anchor: 'end' }); });
  s += say(c, 240, y0 + 4 * dy + 54, t.ok, 700, { size: 36, weight: 600, fill: '#8FE0B0' });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const tableauControls = (locale) => { const q = of(locale, 'tableau'); return { type: 'toggles', label: q.label, options: RQ.map((value) => ({ value, label: q.options[value], on: !!RQ_DEF[value] })), readout: q.say }; };
export const enseigneControls = range('enseigne', EG);
export const hauteurControls = range('hauteur', HA);
export const retourControls = range('retour', RE);
export const silenceControls = (locale) => { const q = of(locale, 'silence'); return { type: 'choice', label: q.label, options: SI_OPT.map((value) => ({ value, label: q.options[value] })), default: SI_DEF, readout: q.say }; };
