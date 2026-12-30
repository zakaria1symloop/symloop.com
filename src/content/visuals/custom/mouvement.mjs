// Bespoke animated figures for the 2027 post "Source code audit" (keep, repair or rewrite, and the proofs to ask for).
// One world: an opened wall clock on green baize. A white enamel dial with blued-steel hands, brass wheels with real teeth that mesh,
// blued screws, small rubies, brass weights on chains, paper repair labels tied with a thread, a glass dome, a pendulum. No face, no
// magnifying glass, no insect, no shield. The dial is what a demonstration shows, a wheel is one part of the application, two wheels that
// mesh are two parts that depend on each other, a ruby is a test, a tied label is a finding, a weight is a proof.
//  coverArt(): the cover; half dial, half movement, far from the title.
//  preuves():  reader-driven toggles (data-t-...: proofs): eight weights, fourteen questions, three counts, the best missing proof.
//  plans():    reader-driven choice (data-choice, plan): ten meshing wheels, a table of ten parts, four counts.
//  copies():   reader-driven range (data-v, places): nine small dials, three counts.
//  tri():      reader-driven toggles (data-t-...: sorting questions): forty-eight paper labels, three counts, the first of the list.
//  temps():    reader-driven range (data-v, months): a dial of twenty-four months, thirty small wheels, four counts.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no line runs through a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, PR, PR_DEF, PS, QU, QN, preuves as preuvesOf, PARTS, PLANS, PLAN_DEF, TN, plan, dependents,
  LI, EC, copies as copiesOf, TR, TR_DEF, SN, REM, RN, oui, tri as triOf, MO, BIB, temps as tempsOf,
} from './mouvement-strings.mjs';

export const STRINGS = DRAWN;

const BAIZE = '#14463A'; const DEEP = '#0B2B23'; const ENAMEL = '#FBFAF4'; const EDGE = '#C9C6B8'; const INK = '#17261F'; const SOFT = '#48584F';
const STEEL = '#27489A'; const STEELD = '#172C66'; const STEELL = '#7E9BE0'; const RUBY = '#A90F36'; const RUBYL = '#E8506F';
const BRASS = '#D8B255'; const BRASSL = '#F6E3A4'; const BRASSD = '#7E5E16'; const PAPER = '#F4EAD0'; const PAPERD = '#A8905A'; const LEAF = '#1F6B45';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st,svg .${P}-sp{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 50%}.${P}-sp,.${P}-mv{transform-origin:0 0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a weight is hung, a label is tied, a hand moves
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-in .5s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const IN_KEY = { hang: '0%{transform:translateY(26px);opacity:.3}100%{transform:none;opacity:1}', tie: '0%{transform:rotate(-16deg)}60%{transform:rotate(8deg)}100%{transform:none}', turn: '0%{transform:rotate(-60deg)}100%{transform:none}' };
const KEYS = (P, kind) => `@keyframes ${P}-in{${IN_KEY[kind]}}@keyframes ${P}-spin{to{transform:rotate(360deg)}}@keyframes ${P}-swing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}`;
const swing = (P, sec) => ` class="${P}-mv" style="animation:${P}-swing ${sec}s ease-in-out infinite"`;
const spin = (P, sec, back) => ` class="${P}-sp" style="animation:${P}-spin ${r1(sec)}s linear infinite${back ? ' reverse' : ''}"`;

// ── wheels that really mesh ───────────────────────────────────────────────
// a wheel of z teeth and module m: pitch radius m z / 2; two wheels mesh when they share the module, when their centres are at the sum of
// the two pitch radii, and when a tooth of one faces a gap of the other
const TAU = Math.PI * 2;
export const pitch = (z, m) => (z * m) / 2;
const pt = (r, a) => `${r1(r * Math.cos(a))} ${r1(r * Math.sin(a))}`;
const teeth = (z, m) => { const R = pitch(z, m); const h = TAU / z / 4; const root = R - 1.2 * m; const tip = R + 0.92 * m; return `M${span(0, z - 1).map((i) => { const a = (i * TAU) / z; return [pt(root, a - h * 1.42), pt(R, a - h * 0.94), pt(tip, a - h * 0.5), pt(tip, a + h * 0.5), pt(R, a + h * 0.94), pt(root, a + h * 1.42)].join('L'); }).join('L')}Z`; };
const windows = (r0, r2, n) => span(0, n - 1).map((i) => { const a = (i * TAU) / n + 0.17; const b = ((i + 1) * TAU) / n - 0.17; return `M${pt(r2, a)}A${r1(r2)} ${r1(r2)} 0 0 1 ${pt(r2, b)}L${pt(r0, b - 0.1)}A${r1(r0)} ${r1(r0)} 0 0 0 ${pt(r0, a + 0.1)}Z`; }).join('');
const wheel = (z, m, fill, edge, n = 5) => { const R = pitch(z, m); const r2 = R - 1.2 * m - Math.max(7, R * 0.13); const r0 = Math.max(R * 0.4, 8); return `<path d="${teeth(z, m)}${r2 - r0 > 9 ? windows(r0, r2, n) : ''}" fill="${fill}" fill-rule="evenodd" stroke="${edge}" stroke-width="2"/>` + dot(0, 0, r2 + 4, 'none', ` stroke="${edge}" stroke-width="1.6" opacity=".55"`); };
// the phase of B so that its gap receives the tooth of A; phi: direction from A to B, pA: angle of a tooth of A
export const phase = (zA, pA, zB, phi) => { const u = ((phi - pA) * zA) / TAU; return phi + Math.PI - (TAU / zB) * (0.5 - u); };
const deg = (a) => r1((a * 180) / Math.PI * 10) / 10;

// ── the clockmaker's table ────────────────────────────────────────────────
const defs = (P) => `<linearGradient id="${P}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A5546"/><stop offset="1" stop-color="${BAIZE}"/></linearGradient><pattern id="${P}w" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 2h3M5 6h3" stroke="#0E3A2F" stroke-width="1.2" opacity=".5"/></pattern><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BRASSL}"/><stop offset=".5" stop-color="${BRASS}"/><stop offset="1" stop-color="#A97F28"/></linearGradient><linearGradient id="${P}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${STEELL}"/><stop offset=".55" stop-color="${STEEL}"/><stop offset="1" stop-color="${STEELD}"/></linearGradient><linearGradient id="${P}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A7422"/><stop offset=".3" stop-color="${BRASSL}"/><stop offset=".6" stop-color="${BRASS}"/><stop offset="1" stop-color="#8A6619"/></linearGradient>`;
const cloth = (P, H) => box(0, 0, 1200, H, `url(#${P}k)`) + box(0, 0, 1200, H, `url(#${P}w)`);
const screw = (x, y, r = 11) => dot(x, y, r, STEEL, ` stroke="${STEELD}" stroke-width="2"`) + line(`M${r1(x - r * 0.55)} ${r1(y + r * 0.4)}L${r1(x + r * 0.55)} ${r1(y - r * 0.4)}`, '#C6D4F6', 2.6);
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + cloth(P, H) + box(0, H - 26, 1200, 26, `url(#${P}c)`) + line(span(0, 59).map((i) => `M${i * 20 + 4} ${H - 5}l12-16`).join(''), BRASSD, 1.6, ' opacity=".6"') + screw(30, 34) + screw(1170, 34);
const title = (c, t, size) => mid(c, 600, 92, t.title, 1110, { size: size || (c.rtl ? 54 : 53), weight: 800, fill: ENAMEL }) + mid(c, 600, 146, t.header, 1120, { size: 36, weight: 600, fill: BRASSL });
const foot = (c, H, note, up = 54) => mid(c, 600, H - up, note, 1140, { size: 35, weight: 600, fill: '#D5E3DA' });
const close = (css, P, kind) => `<style>${[...new Set(css)].join('')}${KEYS(P, kind)}${calm(P)}</style></svg>`;
const slab = (x, y, w, h, fill = ENAMEL, r = 12, st = EDGE) => box(x + 3, y + 6, w, h, '#04130F', r, ' opacity=".35"') + box(x, y, w, h, fill, r, ` stroke="${st}" stroke-width="2.5"`);
const tile = (c, x, y, w, h, label, fill = ENAMEL, size = 34) => art(c, slab(x, y, w, h, fill)) + mid(c, x + w / 2, y + 48, label, w - 16, { size, fill: SOFT });
const jewel = (x, y, r = 13) => dot(x, y, r + 5, BRASS, ` stroke="${BRASSD}" stroke-width="2"`) + dot(x, y, r, RUBY) + `<path d="M${r1(x - r * 0.6)} ${r1(y - r * 0.2)}L${r1(x - r * 0.1)} ${r1(y - r * 0.7)}L${r1(x + r * 0.3)} ${r1(y - r * 0.4)}L${r1(x - r * 0.3)} ${r1(y + r * 0.1)}Z" fill="#FFB9C8"/>`;
const hole = (x, y, r = 13) => dot(x, y, r + 5, BRASSL, ` stroke="${BRASSD}" stroke-width="2"`) + dot(x, y, r - 1, '#EFEDE2', ` stroke="${BRASSD}" stroke-width="2.5"`);
const dash = (x, y) => line(`M${x - 13} ${y}h26`, SOFT, 6);
// a leaf-shaped blued hand, pointing up from 0 0
const hand = (len, w = 7) => `<path d="M${r1(-w * 0.35)} ${r1(len * 0.14)}L${r1(-w * 0.4)} ${r1(-len * 0.35)}Q${r1(-w * 1.25)} ${r1(-len * 0.6)} 0 ${-len}Q${r1(w * 1.25)} ${r1(-len * 0.6)} ${r1(w * 0.4)} ${r1(-len * 0.35)}L${r1(w * 0.35)} ${r1(len * 0.14)}Z" fill="${STEEL}" stroke="${STEELD}" stroke-width="1.5"/>`;
const turned = (a, inner, extra = '') => `<g transform="rotate(${r1(a)})"${extra}>${inner}</g>`;
const face = (r, o = {}) => dot(3, 6, r + 9, '#04130F', ' opacity=".35"') + dot(0, 0, r + 8, BRASS, ` stroke="${BRASSD}" stroke-width="2.5"`) + dot(0, 0, r, ENAMEL, ` stroke="${EDGE}" stroke-width="2"`) + line(span(0, (o.n || 12) - 1).map((i) => { const a = (i * TAU) / (o.n || 12) - Math.PI / 2; const big = i % (o.major || 3) === 0; return `M${pt(r * (big ? 0.8 : 0.87), a)}L${pt(r * 0.94, a)}`; }).join(''), INK, Math.max(2, r * 0.03));
const hands = (r, h, m) => turned(h, hand(r * 0.52, r * 0.1)) + turned(m, hand(r * 0.78, r * 0.075)) + dot(0, 0, r * 0.07 + 2, STEELD);
// a paper label tied with a thread
const label = (x, y, k = 1, mark = RUBY) => at(x, y, k, line('M0 0C6 10 4 16 10 22', PAPERD, 3) + `<path d="M4 22L18 14H58V46H4Z" fill="${PAPER}" stroke="${PAPERD}" stroke-width="2.5"/>` + dot(14, 27, 3.4, '#8C7440') + line('M24 26h24M24 36h16', mark, 3.6));
const dome = (x, y, w, h) => `<path d="M${r1(x - w)} ${r1(y + h * 0.5)}V${r1(y - h * 0.1)}C${r1(x - w)} ${r1(y - h * 0.72)} ${r1(x + w)} ${r1(y - h * 0.72)} ${r1(x + w)} ${r1(y - h * 0.1)}V${r1(y + h * 0.5)}Z" fill="#D9F0F4" fill-opacity=".34" stroke="#E9FBFF" stroke-width="4"/>` + line(`M${r1(x - w * 0.72)} ${r1(y + h * 0.2)}V${r1(y - h * 0.08)}C${r1(x - w * 0.7)} ${r1(y - h * 0.3)} ${r1(x - w * 0.5)} ${r1(y - h * 0.42)} ${r1(x - w * 0.36)} ${r1(y - h * 0.46)}`, '#FFFFFF', 5, ' opacity=".8"') + dot(x, y - h * 0.62, Math.max(5, w * 0.1), '#E9FBFF') + box(x - w - 8, y + h * 0.5 - 2, 2 * w + 16, 9, BRASS, 4, ` stroke="${BRASSD}" stroke-width="1.5"`);
const lines = (c, x, y, L, w, lh, o) => L.map((s, i) => mid(c, x, y + i * lh, s, w, o)).join('');
const legend = (c, items, X, y, w, size = 35) => items.map(([d, lab], i) => art(c, d(X[i], y)) + say(c, X[i] + 38, y, lab, w[i], { size, fill: ENAMEL })).join('');
// the words beside the big number, singular or plural
const unit = (on, c, t, KS, l, x, y, w) => { const one = (n) => (l === 'ar' ? false : l === 'fr' ? n < 2 : n === 1); const T = (L) => say(c, x, y, L[0], w, { size: 42, fill: ENAMEL }) + say(c, x, y + 54, L[1], w, { size: 42, fill: ENAMEL }); if (!t.unit1) return T(t.unit); return on(KS.filter(one), T(t.unit1)) + on(KS.filter((n) => !one(n)), T(t.unit)); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'mv0'; const H = 670; const cx = 944; const cy = 288; const R = 212; const m = 8;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}<clipPath id="${P}l"><rect x="${-R - 2}" y="${-R - 2}" width="${R + 2}" height="${2 * R + 4}"/></clipPath><clipPath id="${P}r"><circle r="${R}"/></clipPath></defs>` + cloth(P, H);
  // the movement: four wheels on the brass plate, meshing
  const A = { z: 24, x: 74, y: -84, p: 0 }; const link = (a, z, phi) => { const d = pitch(a.z, m) + pitch(z, m); return { z, x: a.x + d * Math.cos(phi), y: a.y + d * Math.sin(phi), p: phase(a.z, a.p, z, phi), back: !a.back }; };
  const B = link(A, 18, 1.42); const D = link(B, 12, 2.2);
  const W = [A, B, D].map((g, i) => at(g.x, g.y, 1, turned(deg(g.p), `<g${spin(P, g.z * 0.8, g.back)}>${wheel(g.z, m, `url(#${P}${i === 1 ? 's' : 'b'})`, i === 1 ? STEELD : BRASSD)}</g>`) + dot(0, 0, 15, BRASS, ` stroke="${BRASSD}" stroke-width="2"`) + dot(0, 0, 8, RUBY)));
  const a = box(cx - 7, cy + R, 14, 60, BRASSD) + `<g transform="translate(${cx} ${cy + R + 14})"><g${swing(P, 2.4)}>${line('M0 0V92', BRASSD, 8) + dot(0, 104, 38, `url(#${P}b)`, ` stroke="${BRASSD}" stroke-width="3"`) + dot(0, 104, 26, 'none', ` stroke="${BRASSD}" stroke-width="1.6" opacity=".6"`)}</g></g>`
    + at(cx, cy, 1, dot(4, 10, R + 20, '#04130F', ' opacity=".4"') + dot(0, 0, R + 18, `url(#${P}c)`, ` stroke="${BRASSD}" stroke-width="4"`) + `<g clip-path="url(#${P}r)">${dot(0, 0, R, '#CFA94C') + line(span(-14, 14).map((i) => `M${i * 16 - 90} 230L${i * 16 + 90}-230`).join(''), '#B58B31', 2, ' opacity=".55"')}${W.join('')}</g>` + screw(180, 12)
      // the left half keeps its dial, cut straight, as a door half open
      + `<g clip-path="url(#${P}l)">${dot(0, 0, R, ENAMEL) + line(span(30, 60).map((i) => { const q = (i * TAU) / 60 - Math.PI / 2; return `M${pt(R * (i % 5 ? 0.93 : 0.9), q)}L${pt(R * 0.97, q)}`; }).join(''), INK, 3)}</g>` + line(`M0 ${-R}V${R}`, BRASSD, 5)
      + hands(R, 266, 315) + label(B.x + 18, B.y + 16, 1.25));
  s += art(c, a) + [7, 8, 9, 10, 11].map((h) => { const k = rtl ? 12 - h : h; const q = (h * TAU) / 12 - Math.PI / 2; return num(c, cx + R * 0.76 * Math.cos(q), cy + R * 0.76 * Math.sin(q) + 14, k, { size: 40, weight: 400, anchor: 'middle' }); }).join('');
  s += say(c, 56, 96, t.eyebrow, 620, { size: 33, fill: BRASSL });
  t.title.forEach((l, i) => { s += say(c, 52, 206 + i * 112, l, 660, { size: t.titleSize, weight: 800, fill: ENAMEL }); });
  s += say(c, 56, 512, t.subtitle[0], 640, { size: 40, fill: ENAMEL }) + say(c, 56, 564, t.subtitle[1], 640, { size: 40, fill: '#FF9DB2' }) + say(c, 56, 618, 'symloop.com', 300, { size: 31, fill: '#BFD3C8' });
  return s + `<style>.${P}-sp,.${P}-mv{transform-origin:0 0}${KEYS(P, 'tie')}${calm(P)}</style></svg>`;
}

// ── 1. eight weights, fourteen questions ──────────────────────────────────
export function preuves(t, rtl, s0 = PR_DEF) {
  const c = ctx(rtl); const P = 'mv1'; const css = [base(P)]; const Q = states(PR).map((q) => ({ q, r: preuvesOf(q) })); const on = toggler(P, css, s0, PR); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const yT = 452; const y0 = 492; const RH = 114; const yQ = y0 + 4 * RH + 56; const QH = 59; const y1 = yQ + 14 * QH + 50; const y2 = y1 + 168; const H = y2 + 126 + 100;
  let s = head(c, t, H, P) + title(c, t);
  // the clock, always right: it is the demonstration. Around it, the weights: hung when the proof has been seen
  s += art(c, box(40, 184, 1120, 16, `url(#${P}c)`, 7, ` stroke="${BRASSD}" stroke-width="2"`) + box(0, yT, 1200, 12, '#0D382D') + at(600, 318, 1, line('M0-118V-84', BRASSD, 8) + face(76) + hands(76, 305, 60)));
  const WX = [92, 206, 320, 434, 766, 880, 994, 1108];
  const weight = (x, y) => box(x - 9, y - 118, 18, 22, 'none', 9, ` stroke="${BRASSD}" stroke-width="5"`) + box(x - 37, y - 98, 74, 98, `url(#${P}c)`, 11, ` stroke="${BRASSD}" stroke-width="2.5"`) + line(`M${x - 37} ${y - 84}h74M${x - 37} ${y - 13}h74`, BRASSD, 2, ' opacity=".7"') + dot(x, y - 48, 25, ENAMEL, ` stroke="${BRASSD}" stroke-width="2"`);
  PR.forEach((k, i) => { const x = WX[i]; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const n = (y) => num(c, x, y - 36, i + 1, { size: 36, anchor: 'middle' });
    s += on(yes, art(c, line(`M${x} 200V268`, BRASSL, 5, ' stroke-dasharray="1 9"') + `<g class="${P}-st">${weight(x, 382)}</g>`) + n(382), ` data-on="${k}"`) + on(no, art(c, line(`M${x} 200v24q0 13 11 13t11-13`, BRASSL, 4.5) + weight(x, yT)) + n(yT), ` data-off="${k}"`);
    const px = 48 + (i % 2) * 561; const py = y0 + Math.floor(i / 2) * RH; s += art(c, slab(px, py, 543, RH - 14) + dot(px + 48, py + 50, 25, BRASSL, ` stroke="${BRASSD}" stroke-width="2.5"`)) + num(c, px + 48, py + 62, i + 1, { size: 35, anchor: 'middle' }) + say(c, px + 92, py + 45, PS[l][k], 440, { size: 34 });
    s += on(yes, say(c, px + 92, py + 85, t.on, 300, { size: 32, fill: LEAF })) + on(no, say(c, px + 92, py + 85, t.off, 300, { size: 32, fill: RUBY })); });
  s += mid(c, 600, yQ - 6, t.asks, 1000, { size: 37, fill: ENAMEL }) + art(c, slab(48, yQ + 14, 1104, 14 * QH + 12));
  QU.forEach((need, i) => { const y = yQ + 20 + i * QH; if (i % 2) s += art(c, box(52, y, 1096, QH, '#EEEDE1')); s += say(c, 126, y + 42, QN[l][i], 790, { size: 34 }); const R = (str, fill) => say(c, 1128, y + 42, str, 270, { size: 33, anchor: 'end', fill });
    if (!need.length) { s += art(c, dash(88, y + 30)) + R(t.st[2], SOFT); return; }
    s += on(when((z) => z.r.rows[i]), art(c, `<g class="${P}-st">${jewel(88, y + 30)}</g>`) + R(t.st[0], LEAF), ` data-rep="${i + 1}"`) + on(when((z) => !z.r.rows[i]), art(c, hole(88, y + 30)) + R(t.st[1], RUBY), ` data-ouv="${i + 1}"`); });
  [['done', LEAF], ['open', RUBY]].forEach(([k, col], i) => { const x = 48 + i * 374; s += tile(c, x, y1, 356, 150, t.box[i]); [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 178, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += tile(c, 796, y1, 356, 150, t.box[2]) + num(c, 974, y1 + 128, 2, { size: 76, anchor: 'middle', fill: SOFT });
  s += art(c, slab(48, y2, 1104, 124, PAPER, 12, PAPERD));
  s += on(when((z) => z.r.best && !z.r.tie), mid(c, 600, y2 + 47, t.best, 1000, { size: 34, fill: SOFT })) + on(when((z) => z.r.tie), mid(c, 600, y2 + 47, t.tie, 1000, { size: 34, fill: SOFT })) + on(when((z) => !z.r.best), mid(c, 600, y2 + 76, t.none, 1000, { size: 40, fill: LEAF }));
  PR.forEach((k) => { s += on(when((z) => z.r.best === k), mid(c, 600, y2 + 98, PS[l][k], 1000, { size: 42, weight: 800, fill: STEELD }), ` data-best="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'hang');
}

// ── 2. ten wheels that mesh ───────────────────────────────────────────────
export const MODULE = 10;
// the first wheel, then each wheel placed against one it touches, at the right distance and in the right phase
export const TRAIN = (() => { const G = { commandes: { z: 32, x: 583, y: 470, p: 0, dir: 0 } }; [['connexion', 'commandes', 18, 180], ['administration', 'connexion', 16, 180], ['catalogue', 'commandes', 16, 240], ['paiement', 'commandes', 15, 302], ['stock', 'commandes', 17, 121], ['notifications', 'commandes', 14, 60], ['factures', 'commandes', 20, 0], ['livraison', 'factures', 18, 312], ['rapports', 'factures', 14, 50]].forEach(([k, a, z, d]) => { const A = G[a]; const phi = (d * Math.PI) / 180; const D = pitch(A.z, MODULE) + pitch(z, MODULE); G[k] = { z, x: A.x + D * Math.cos(phi), y: A.y + D * Math.sin(phi), p: phase(A.z, A.p, z, phi), dir: 1 - A.dir, to: a, phi }; }); return G; })();
export function plans(t, rtl, k0 = PLAN_DEF) {
  const c = ctx(rtl); const P = 'mv2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yK = 820; const y0 = 858; const HR = 62; const RH = 62; const y1 = y0 + HR + 10 * RH + 34; const H = y1 + 2 * 168 + 86;
  const touched = (k) => PLANS.filter((q) => plan(q).parts.includes(k)); const fate = (q, k) => (!plan(q).parts.includes(k) ? 0 : q === 'reparer' ? 1 : 2);
  let s = head(c, t, H, P) + title(c, t);
  const g = (k, col, edge) => { const w = TRAIN[k]; return at(w.x, w.y, 1, turned(deg(w.p), `<g${spin(P, w.z * 0.9, w.dir)}>${wheel(w.z, MODULE, col, edge)}</g>`)); };
  s += art(c, PARTS.map((p) => `<g data-wheel="${p.k}">${g(p.k, `url(#${P}b)`, BRASSD)}</g>`).join(''));
  PARTS.forEach((p) => { s += on(PLANS.filter((q) => fate(q, p.k) === 2), art(c, g(p.k, `url(#${P}s)`, STEELD)), ` data-new="${p.k}"`); });
  s += art(c, PARTS.map((p) => { const w = TRAIN[p.k]; return dot(w.x, w.y, 30, ENAMEL, ` stroke="${BRASSD}" stroke-width="3"`) + (p.t ? jewel(w.x - 27, w.y - 27, 9) : ''); }).join(''));
  // rewriting three parts one after another freezes one at a time: the first of the three; rewriting everything freezes the ten
  const under = (k) => PLANS.filter((q) => (q === 'trois' && plan(q).parts[0] === k) || q === 'tout');
  PARTS.forEach((p) => { const w = TRAIN[p.k]; const R = pitch(w.z, MODULE); s += on(under(p.k), art(c, `<g class="${P}-st">${dome(w.x, w.y + 4, R * 0.62 + 12, R * 1.25 + 14)}</g>`), ` data-dome="${p.k}"`); });
  PARTS.forEach((p, i) => { const w = TRAIN[p.k]; const R = pitch(w.z, MODULE); s += on(PLANS.filter((q) => fate(q, p.k) === 1), art(c, `<g class="${P}-st">${label(w.x + 20, w.y + 18, Math.min(1.15, R / 80))}</g>`), ` data-tag="${p.k}"`) + num(c, w.x, w.y + 13, i + 1, { size: 38, anchor: 'middle' }); });
  css.push(`div[data-choice="tout"]>svg .${P}-sp{animation-play-state:paused !important}`);
  s += legend(c, [[(x, y) => jewel(x, y - 12, 12), t.key[0]], [(x, y) => label(x - 34, y - 42, 0.95), t.key[1]], [(x, y) => at(x - 4, y - 12, 1, wheel(12, 3.7, `url(#${P}s)`, STEELD)), t.key[2]], [(x, y) => dome(x, y - 14, 17, 34), t.key[3]]], { fr: [80, 540, 770, 1000], en: [80, 510, 740, 975], ar: [100, 440, 660, 960] }[l], yK, [390, 160, 170, 130]);
  // the table: tests, rules known only by the code, incidents, parts that rely on it, what the plan does
  const CX = { fr: [445, 550, 688, 890], en: [455, 560, 690, 868], ar: [440, 560, 690, 860] }[l];
  s += art(c, slab(48, y0, 1104, HR + 10 * RH + 6) + box(50, y0 + 1, 1100, HR, BRASSL, 10)) + t.cols.slice(0, 4).map((w, i) => mid(c, CX[i], y0 + 42, w, [110, 110, 170, 230][i], { size: 33, fill: BRASSD })).join('') + say(c, 1134, y0 + 42, t.cols[4], 140, { size: 33, anchor: 'end', fill: BRASSD });
  PARTS.forEach((p, i) => { const y = y0 + HR + i * RH; if (i % 2) s += art(c, box(52, y, 1096, RH, '#EEEDE1'));
    s += on(touched(p.k), art(c, box(52, y + 3, 10, RH - 6, RUBY)));
    s += num(c, 98, y + 43, i + 1, { size: 34, anchor: 'middle', fill: BRASSD }) + say(c, 130, y + 43, TN[l][p.k], 326, { size: 34 }) + art(c, p.t ? jewel(CX[0], y + 31, 11) : dash(CX[0], y + 31)) + [p.r, p.i, dependents(p.k)].map((n, j) => num(c, CX[j + 1], y + 43, n, { size: 36, anchor: 'middle', fill: j === 1 && n >= 3 ? RUBY : INK })).join('');
    [0, 1, 2].forEach((f) => { s += on(PLANS.filter((q) => fate(q, p.k) === f), say(c, 1134, y + 43, t.sort[f], 190, { size: 33, anchor: 'end', fill: [SOFT, RUBY, STEELD][f] }), ` data-fate="${p.k}:${f}"`); }); });
  [['n', STEELD], ['inc', RUBY], ['regles', INK], ['gel', STEELD]].forEach(([k, col], i) => { const x = 48 + (i % 2) * 561; const y = y1 + Math.floor(i / 2) * 168; s += tile(c, x, y, 543, 150, t.box[i]); [...new Set(PLANS.map((q) => plan(q)[k]))].forEach((n) => { s += on(PLANS.filter((q) => plan(q)[k] === n), num(c, x + 271, y + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'tie');
}

// ── 3. nine dials that should agree ───────────────────────────────────────
export function copies(t, rtl, v0 = LI.def) {
  const c = ctx(rtl); const P = 'mv3'; const css = [base(P)]; const KS = span(LI.min, LI.max); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const y0 = 362; const CH = 292; const y1 = y0 + 3 * CH + 14; const H = y1 + 150 + 172;
  let s = head(c, t, H, P) + title(c, t) + unit(on, c, t, KS, l, 560, 238, 560);
  const WRONG = [[0, 0], [35, 160], [330, 210], [20, 120], [280, 330], [75, 250], [300, 150]];
  EC[l].forEach((name, i) => { const n = i + 1; const x = 48 + (i % 3) * 374; const y = y0 + Math.floor(i / 3) * CH; const own = KS.filter((v) => v >= n && !copiesOf(v).oubli.includes(n)); const share = KS.filter((v) => v < n); const bad = KS.filter((v) => copiesOf(v).oubli.includes(n));
    const crown = box(-9, -86, 18, 14, BRASSD, 3) + box(-19, -105, 38, 23, `url(#${P}c)`, 6, ` stroke="${BRASSD}" stroke-width="2"`) + line('M-10-102v17M0-102v17M10-102v17', BRASSD, 2);
    const word = (str, fill) => mid(c, x + 178, y + 262, str, 340, { size: 33, fill });
    s += art(c, slab(x, y, 356, CH - 16) + at(x + 178, y + 110, 1, face(64)));
    s += mid(c, x + 178, y + 224, name, 344, { size: 35 });
    s += on(own, art(c, at(x + 178, y + 110, 1, crown + hands(64, 305, 60))) + word(t.st[0], STEELD), ` data-own="${n}"`);
    s += on(share, art(c, at(x + 178, y + 110, 1, hands(64, 305, 60))) + word(t.st[1], SOFT), ` data-share="${n}"`);
    s += on(bad, art(c, box(x + 4, y + 4, 348, CH - 24, 'none', 10, ` stroke="${RUBYL}" stroke-width="5"`) + at(x + 178, y + 110, 1, crown + `<g class="${P}-st">${hands(64, ...(WRONG[i] || WRONG[1]))}</g>`)) + word(t.st[2], RUBY), ` data-bad="${n}"`); });
  [['retouches', INK], ['verif', INK], ['faux', RUBY]].forEach(([k, col], i) => { const x = 48 + i * 374; s += tile(c, x, y1, 356, 150, t.box[i]); [...new Set(KS.map((v) => copiesOf(v)[k]))].forEach((n) => { s += on(KS.filter((v) => copiesOf(v)[k] === n), num(c, x + 178, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  KS.forEach((v) => { s += on(v, num(c, 520, 296, v, { size: 130, anchor: 'end', fill: BRASSL })); });
  return s + foot(c, H, t.foot, 104) + foot(c, H, t.foot2, 56) + close(css, P, 'turn');
}

// ── 4. forty-eight paper labels ───────────────────────────────────────────
export function tri(t, rtl, s0 = TR_DEF) {
  const c = ctx(rtl); const P = 'mv4'; const css = [base(P)]; const Q = states(TR).map((q) => ({ q, r: triOf(q) })); const on = toggler(P, css, s0, TR); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 186; const RH = 84; const yG = y0 + 5 * RH + 26; const GH = 98; const yK = yG + 6 * GH + 46; const y1 = yK + 36; const y2 = y1 + 168; const H = y2 + 136 + 100;
  let s = head(c, t, H, P) + title(c, t);
  TR.forEach((k, i) => { const y = y0 + i * RH; s += art(c, slab(48, y, 1104, RH - 14)) + say(c, 130, y + 47, SN[l][k], 620, { size: 35 }) + (rtl ? say(c, 1062, y + 47, t.yes, 80, { size: 33, fill: SOFT }) + num(c, 1046, y + 48, oui(k), { size: 40, anchor: 'end' }) : num(c, 1068, y + 48, oui(k), { size: 40, anchor: 'end' }) + say(c, 1078, y + 47, t.yes, 80, { size: 33, fill: SOFT }));
    s += on(when((z) => z.q[k]), art(c, `<g class="${P}-st">${jewel(92, y + 35, 15)}</g>`) + say(c, 956, y + 47, t.on, 200, { size: 33, anchor: 'end', fill: LEAF }), ` data-on="${k}"`) + on(when((z) => !z.q[k]), art(c, hole(92, y + 35, 15)) + say(c, 956, y + 47, t.off, 200, { size: 33, anchor: 'end', fill: RUBY }), ` data-off="${k}"`); });
  const tag = (x, y, fill, st) => line(`M${x + 14} ${y + 8}C${x + 4} ${y - 2} ${x + 2} ${y - 8} ${x + 10} ${y - 14}`, '#E9DDBB', 3) + `<path d="M${x} ${y + 18}L${x + 20} ${y}H${x + 122}V${y + 72}H${x}Z" fill="${fill}" stroke="${st}" stroke-width="2.5"/>` + dot(x + 18, y + 17, 5, BAIZE);
  const SIGN = { now: (x, y) => tag(x, y, '#FFFDF3', BRASSD) + `<g class="${P}-st">${jewel(x + 98, y + 38, 11)}</g>`, pass: (x, y) => tag(x, y, PAPER, PAPERD) + at(x + 98, y + 48, 1, turned(35, hand(32, 7)) + dot(0, 0, 4, STEELD)), left: (x, y) => tag(x, y, '#9DB1A6', '#6E887B') + line(`M${x + 86} ${y + 38}h24`, '#4E655A', 5) };
  const G = {}; REM.forEach((p, i) => { const x = 48 + (i % 8) * 140; const y = yG + 14 + Math.floor(i / 8) * GH; ['now', 'pass', 'left'].forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = `${k}:${p.yes.join()}`; (G[key] ||= { list: L.map((z) => z.q), inner: '', n: 0, k }).inner += SIGN[k](x, y); G[key].n += 1; }); });
  Object.values(G).forEach((g) => { s += g.list.length === Q.length ? `<g data-all="${g.n}">${art(c, g.inner)}</g>` : on(g.list, art(c, g.inner), ` data-${g.k}="${g.n}"`); });
  s += REM.map((p, i) => num(c, 48 + (i % 8) * 140 + 52, yG + 14 + Math.floor(i / 8) * GH + 52, p.id, { size: 35, anchor: 'middle' })).join('');
  s += legend(c, [[(x, y) => jewel(x, y - 12, 12), t.key[0]], [(x, y) => at(x, y - 2, 1, box(-22, -30, 44, 38, PAPER, 5) + turned(35, hand(26, 6))), t.key[1]], [(x, y) => box(x - 22, y - 32, 44, 38, '#9DB1A6', 5) + line(`M${x - 10} ${y - 13}h20`, '#4E655A', 5), t.key[2]]], { fr: [210, 530, 850], en: [230, 480, 800], ar: [220, 450, 810] }[l], yK, [230, 270, 240]);
  [['now', RUBY], ['pass', STEELD], ['left', SOFT]].forEach(([k, col], i) => { const x = 48 + i * 374; s += tile(c, x, y1, 356, 150, t.box[i]); [...new Set(Q.map((z) => z.r[k]))].forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 178, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += art(c, slab(48, y2, 1104, 134, PAPER, 12, PAPERD)) + on(when((z) => !z.r.on.length), lines(c, 600, y2 + 57, t.none, 1040, 50, { size: 37 }), ' data-first="0"');
  [...new Set(Q.map((z) => z.r.first).filter(Boolean))].forEach((n) => { s += on(when((z) => z.r.first === n), mid(c, 600, y2 + 50, `${t.first}${l === 'fr' ? '\u00a0: n°\u00a0' : l === 'en' ? ': no. ' : ': رقم '}${n}`, 1040, { size: 34, fill: SOFT }) + mid(c, 600, y2 + 102, RN[l][n], 1080, { size: 35, weight: 800, fill: RUBY }), ` data-first="${n}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 'turn');
}

// ── 5. a dial of twenty-four months, thirty small wheels ──────────────────
export function temps(t, rtl, v0 = MO.def) {
  const c = ctx(rtl); const P = 'mv5'; const css = [base(P)]; const KS = span(MO.min, MO.max); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const DX = 252; const DY = 340; const DR = 150; const y0 = 524; const CH = 112; const yK = y0 + 3 * CH + 62; const y1 = yK + 40; const H = y1 + 2 * 168 + 86;
  // the dial of months always runs clockwise: only its place changes in Arabic
  const real = (inner) => at(c.X(DX), DY, 1, inner);
  let s = head(c, t, H, P).replace('</defs>', `<g id="${P}g">${wheel(12, 6.6, `url(#${P}b)`, BRASSD, 4)}</g></defs>`) + title(c, t) + real(face(DR, { n: 24, major: 6 }));
  s += [[0, 0, -1], [6, 1, 0], [12, 0, 1], [18, -1, 0]].map(([n, dx, dy]) => num(c, DX + (rtl ? -dx : dx) * DR * 0.62, DY + dy * DR * 0.64 + 13, n, { size: 36, weight: 500, anchor: 'middle' })).join('');
  KS.forEach((m) => { s += on(m, real(turned(m * 15, `<g class="${P}-st">${hand(DR * 0.5, 12)}</g>`) + dot(0, 0, 13, STEELD)) + num(c, 660, 372, m, { size: 130, anchor: 'end', fill: BRASSL }), ` data-m="${m}"`); });
  s += unit(on, c, t, KS, l, 692, 322, 460);
  s += art(c, slab(48, y0, 1104, 3 * CH + 16, '#0F3A2F', 14, BRASSD));
  const U = (x, y, back) => at(x, y, 1, `<g${spin(P, 9, back)}><use href="#${P}g"/></g>` + dot(0, 0, 9, ENAMEL, ` stroke="${BRASSD}" stroke-width="2"`)); const still = (x, y) => at(x, y, 1, `<use href="#${P}g" opacity=".62"/>`);
  const SIGN = { ok: (x, y, i = 0) => U(x, y, i % 2), M: (x, y) => still(x, y) + at(x, y, 1, turned(-40, hand(46, 9)) + dot(0, 0, 6, STEELD)).replaceAll(STEELD, '#DDE6FF'), S: (x, y) => still(x, y) + label(x - 26, y - 26, 0.98), E: (x, y) => dot(x, y, 37, 'none', ' stroke="#C9D8CF" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"') + line(`M${x - 12} ${y}h24`, '#C9D8CF', 5) };
  BIB.forEach((b, i) => { const x = 104 + (i % 10) * 110; const y = y0 + 64 + Math.floor(i / 10) * CH; Object.keys(SIGN).forEach((k) => { const L = KS.filter((m) => tempsOf(m).rows[i] === k); if (!L.length) return; const inner = art(c, SIGN[k](x, y, i)); s += L.length === KS.length ? `<g data-all="${k}">${inner}</g>` : on(L, inner, ` data-${k}="${b.id}"`); }); });
  s += legend(c, ['ok', 'M', 'S', 'E'].map((k, i) => [(x, y) => at(x, y - 12, 0.6, SIGN[k](0, 0)), t.key[i]]), { fr: [84, 290, 545, 830], en: [70, 340, 545, 865], ar: [100, 330, 580, 860] }[l], yK, [190, 190, 230, 280]);
  [['ok', LEAF], ['retard', STEELD], ['avis', RUBY], ['fin', INK]].forEach(([k, col], i) => { const x = 48 + (i % 2) * 561; const y = y1 + Math.floor(i / 2) * 168; s += tile(c, x, y, 543, 150, t.box[i]); [...new Set(KS.map((m) => tempsOf(m)[k]))].forEach((n) => { s += on(KS.filter((m) => tempsOf(m)[k] === n), num(c, x + 271, y + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P, 'turn');
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const preuvesControls = toggles('preuves', PR, PR_DEF);
export const plansControls = choice('plans', PLANS, PLAN_DEF);
export const copiesControls = range('copies', LI);
export const triControls = toggles('tri', TR, TR_DEF);
export const tempsControls = range('temps', MO);
