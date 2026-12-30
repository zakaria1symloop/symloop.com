// Bespoke animated figures for the 2027 post "Application radio" (the stream passes, the jar keeps).
// One world: hand-built pottery painted with bold bands (triangles, lozenges, combs, zigzags, dots) in black, brick red and chalk
// white, on a dark pine ground, and a stream drawn as one long ribbon of the same painted bands. Mustard glaze for the chosen thing.
// No radio, no phone, no wave of sound, no face.
//  coverArt():    the cover; the stream falls into a double-necked jar, away from the title.
//  heure():       reader-driven range (data-v, minute of arrival): an hour as a winding stream, and the jar that kept it.
//  poids():       reader-driven choice (data-choice, rate): six jars filled to the weight of an hour.
//  reserve():     reader-driven range (data-v, seconds in advance): two shelves with eight holes, and a pitcher.
//  etiquettes():  reader-driven toggles (data-t-...: labels): six labels on the neck of a jar, six bowls.
//  antenne():     reader-driven choice (data-choice, incident): one large jar, and four answers around it.
// A state never relies on colour alone: a word or a sign goes with it. Animation is CSS only. A reader-driven state only switches when
// the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, dec, clock, HR, PIECES, LENS, STARTS, heure as heureOf, RATES, RATE_DEF, poids as poidsOf, RE, HOLES, reserve as reserveOf,
  LB, LB_DEF, WHO, NEED, etiquettes as etiquettesOf, EV, EV_DEF, SIGN, DO, HEADS,
} from './poterie-strings.mjs';

export const STRINGS = DRAWN;

const PINE = '#14211A'; const PINE2 = '#1E3026'; const MOSS = '#33493A'; const SAGE = '#C2CDB6'; const CHALK = '#F3EDDF'; const BRICK = '#B8432F'; const BLACK = '#15120E'; const CLAY = '#C98B5E'; const CLAY2 = '#8E5636'; const MUST = '#E3AE34';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: CHALK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: CHALK, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, extra = '') => `<path d="M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}z" fill="${fill}"${extra}/>`;
const rect = (c, x, y, w, h, fill, extra = '') => box(c.RX(x, w), y, w, h, fill, extra);
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 100%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds rises once
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-rise .5s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// run: the painted ribbon slides by exactly one motif; dash: the same along a bend; drip: a drop falls; rise: a pot fills once
const KEYS = (P, m = 48) => `@keyframes ${P}-run{to{transform:translateX(${m}px)}}@keyframes ${P}-back{to{transform:translateX(-${m}px)}}@keyframes ${P}-dash{to{stroke-dashoffset:-48}}@keyframes ${P}-drip{0%{transform:none}70%,100%{transform:translateY(34px)}}@keyframes ${P}-rise{from{transform:scaleY(.1)}}`;
const mv = (P, name, sec, delay = 0, ease = 'linear') => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ${ease} ${r1(-delay)}s infinite"`;

// ── painted bands: every motif is 48 wide and 48 high ─────────────────────
const pat = (id, inner, more = '') => `<pattern id="${id}" width="48" height="48" patternUnits="userSpaceOnUse"${more}>${inner}</pattern>`;
const BAND = {
  peigne: `<path d="M0 0h48v48H0z" fill="${CHALK}"/><path d="M4 0v34M16 0v34M28 0v34M40 0v34" stroke="${BLACK}" stroke-width="6"/><path d="M0 0h48v8H0z" fill="${BLACK}"/>`,
  losange: `<path d="M0 0h48v48H0z" fill="${CHALK}"/><path d="M24 3l21 21-21 21L3 24z" fill="${BRICK}"/><path d="M24 15l9 9-9 9-9-9z" fill="${BLACK}"/>`,
  zigzag: `<path d="M0 0h48v48H0z" fill="${BRICK}"/><path d="M-4 20L12 6l24 30L52 20M-4 40l16-14M36 56l16-16" fill="none" stroke="${CHALK}" stroke-width="7"/>`,
  points: `<path d="M0 0h48v48H0z" fill="${BLACK}"/><g fill="${CHALK}"><circle cx="12" cy="12" r="6"/><circle cx="36" cy="12" r="6"/><circle cx="24" cy="36" r="6"/></g><circle cx="0" cy="36" r="6" fill="${BRICK}"/><circle cx="48" cy="36" r="6" fill="${BRICK}"/>`,
  dents: `<path d="M0 0h48v48H0z" fill="${CHALK}"/><path d="M0 48L24 8l24 40z" fill="${BLACK}"/><path d="M14 48l10-17 10 17z" fill="${BRICK}"/>`,
  damier: `<path d="M0 0h48v48H0z" fill="${BLACK}"/><path d="M0 0h24v24H0zM24 24h24v24H24z" fill="${BRICK}"/><path d="M36 4l8 8-8 8-8-8zM12 28l8 8-8 8-8-8z" fill="${CHALK}"/>`,
};
const KIND = ['peigne', 'losange', 'zigzag', 'points', 'dents', 'damier'];
const bands = (P, more = '') => KIND.map((k, i) => pat(`${P}-${i}`, BAND[k], more)).join('');
// a stretch of the stream: a window over a wider painted strip that slides by one motif; two chalk banks
const flow = (P, i, x, y, w, h, dir = 1, sec = 5, m = 48, dy = 0) => `<svg x="${r1(x)}" y="${y}" width="${r1(w)}" height="${h}" viewBox="0 0 ${r1(w)} ${h}"><g${mv(P, dir > 0 ? 'run' : 'back', sec)}><g transform="translate(0 ${dy})">${box(dir > 0 ? -m : 0, 0, w + m, h - 2 * dy, `url(#${P}-${i})`)}</g></g>${box(0, 0, w, 5, CHALK)}${box(0, h - 5, w, 5, CHALK)}</svg>`;
// ── pots, standing on 0 0 ─────────────────────────────────────────────────
// a big belly with a neck; 300 wide, 400 high
const JAR = 'M-52-400h104l-8 24q-6 30 34 56 74 44 72 138-2 100-84 182H-66q-82-82-84-182-2-94 72-138 40-26 34-56z';
// two necks on one belly; 300 wide, 400 high
const TWIN = 'M-126-400h76l-4 26q-4 40 22 50h64q26-10 22-50l-4-26h76l-6 26q-6 34 14 60 18 40 16 100-4 122-84 214H-66q-80-92-84-214-2-60 16-100 20-26 14-60z';
const BOWL = 'M-90-84H90Q84-22 40 0H-40Q-84-22-90-84z';
const DROP = 'M0-16Q12 2 0 8-12 2 0-16z';
const potDefs = (P, id, d) => `<clipPath id="${P}-c${id}"><path d="${d}"/></clipPath>`;
// a pot filled with painted bands up to a height, bare clay above
const pot = (P, id, d, half, H, inner, rim = CHALK, body = CLAY) => `<path d="${d}" fill="${body}"/><g clip-path="url(#${P}-c${id})">${inner}</g><path d="${d}" fill="none" stroke="${rim}" stroke-width="7" stroke-linejoin="round"/>`;
const stripe = (P, i, half, y, h) => box(-half, y, half * 2, h, `url(#${P}-${i})`) + box(-half, y, half * 2, 5, BLACK);
const plank = (x, y, w, h = 26) => box(x, y, w, h, CLAY2) + box(x, y, w, 6, CLAY);

const head = (c, t, H, defs) => open(H, t.title, t.alt) + `<defs>${defs}</defs>${box(0, 0, 1200, H, PINE)}<path d="M0 0h1200v16H0z" fill="${BRICK}"/><path d="M0 16${span(0, 24).map(() => 'l24 16 24-16').join('')}z" fill="${BRICK}"/><path d="M0 ${H - 14}h1200v14H0z" fill="${BRICK}"/>`;
const title = (c, t) => mid(c, 600, 104, t.title, 1130, { size: c.rtl ? 54 : 55, weight: 800 }) + mid(c, 600, 160, t.header, 1130, { size: 36, weight: 600, fill: MUST });
const foot = (c, H, note) => mid(c, 600, H - 50, note, 1130, { size: 36, weight: 600, fill: SAGE });
const close = (css, P, m) => `<style>${[...new Set(css)].join('')}${KEYS(P, m)}${calm(P)}</style></svg>`;
// a count on a tile of dark clay, with a toothed upper edge
const tile = (c, x, y, w, h, label, i = 0) => { const X = c.RX(x, w); const n = Math.round(w / 32); const s = w / n; return box(X, y, w, h, PINE2) + `<path d="M${r1(X)} ${y}${span(1, n).map(() => `l${r1(s / 2)} 16 ${r1(s / 2)}-16`).join('')}z" fill="${[MUST, BRICK, SAGE, CHALK][i]}"/>` + mid(c, x + w / 2, y + 62, label, w - 14, { size: 35, fill: SAGE }); };
const plate = (c, cx, y, w, h, word, dark, size = 36) => rect(c, cx - w / 2, y, w, h, dark ? BLACK : CHALK, dark ? ` stroke="${SAGE}" stroke-width="3" stroke-dasharray="10 7"` : '') + mid(c, cx, y + h / 2 + size * 0.34, word, w - 6, { size, fill: dark ? SAGE : BLACK });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'po0'; const H = 670; const X0 = 800;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${bands(P)}${potDefs(P, 't', TWIN)}</defs>${box(0, 0, 1200, H, PINE)}`;
  let a = box(X0, 0, 400, H, PINE2);
  // the stream falls from the top into one neck
  a += `<svg x="878" y="0" width="64" height="206" viewBox="0 0 64 206"><g transform="translate(56 0) rotate(90)"><g${mv(P, 'run', 4)}>${box(-48, 0, 320, 48, `url(#${P}-1)`)}</g></g><path d="M2 0h6v206H2zM56 0h6v206h-6z" fill="${CHALK}"/></svg>`;
  a += plank(812, 600, 376, 34) + at(1000, 600, pot(P, 't', TWIN, 160, 400, stripe(P, 4, 160, -58, 58) + stripe(P, 3, 160, -112, 54) + stripe(P, 1, 160, -164, 52) + stripe(P, 2, 160, -216, 52) + box(-160, -224, 320, 8, CHALK)), ' scale(1.02)');
  a += `<g${mv(P, 'drip', 3, 0, 'ease-in')}><path d="${DROP}" fill="${MUST}" transform="translate(1090 150) scale(1.5)"/></g>`;
  s += art(c, `<svg x="${X0}" y="0" width="400" height="${H}" viewBox="${X0} 0 400 ${H}">${a}</svg>${box(X0 - 10, 0, 10, H, BRICK)}`) + say(c, 56, 92, t.eyebrow, 720, { size: 34, fill: MUST });
  t.title.forEach((l, i) => { s += say(c, 52, 254 + i * 138, l, 735, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 516, t.subtitle[0], 730, { size: 40 }) + say(c, 56, 570, t.subtitle[1], 730, { size: 40, fill: MUST }) + say(c, 56, 632, 'symloop.com', 300, { size: 31, fill: SAGE });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. an hour, seen from above ───────────────────────────────────────────
export function heure(t, rtl, v0 = HR.def) {
  const c = ctx(rtl); const P = 'po1'; const css = [base(P)]; const KS = span(HR.min, HR.max, HR.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const U = 47; const XA = 130; const RH = 82; const YR = [352, 620, 888]; const JY = 1636; const H = 1752;
  // from a minute to a place: the second bend runs the other way
  const row = (m) => Math.min(2, Math.floor(m / 20)); const X = (r, m) => (r === 1 ? XA + 940 - (m - 20) * U : XA + (m - r * 20) * U);
  let s = head(c, t, H, bands(P, ' patternTransform="scale(1.5)"') + KIND.map((k, i) => pat(`${P}-n${i}`, BAND[k])).join('') + potDefs(P, 'j', JAR)) + title(c, t);
  KS.forEach((n) => { s += on(n, num(c, c.rtl ? 560 : 590, 268, clock(l, n), { size: 84, anchor: 'end', fill: MUST }) + say(c, c.rtl ? 590 : 620, 262, t.come, 520, { size: 42 }), ` data-n="${n}"`); });
  // the two bends
  const bend = (d) => line(d, CHALK, RH, ' style="stroke-linecap:butt"') + line(d, BLACK, RH - 12, ' style="stroke-linecap:butt"') + `<path d="${d}" fill="none" stroke="${BRICK}" stroke-width="30" stroke-dasharray="26 22"${mv(P, 'dash', 5)}/>`;
  const b1 = `M${XA + 940} ${YR[0] + 42}h12q46 0 46 46v${YR[1] - YR[0] - 92}q0 46-46 46h-12`; const b2 = `M${XA} ${YR[1] + 42}h-12q-46 0-46 46v${YR[2] - YR[1] - 92}q0 46 46 46h12`;
  let a = bend(b1) + bend(b2); let w = '';
  PIECES.forEach((p, i) => { const r = row(STARTS[i]); const x = r === 1 ? X(1, STARTS[i] + LENS[i]) : X(r, STARTS[i]); const W = LENS[i] * U; a += flow(P, i, x, YR[r], W, RH, r === 1 ? -1 : 1, 7, 72, 5) + box(r === 1 ? x + W - 4 : x, YR[r], 4, RH, MUST);
    const cx = x + W / 2; const px = cx + (i > 3 ? 70 : 0); w += rect(c, px - 62, YR[r] + 15, 124, 52, CHALK) + mid(c, px, YR[r] + 54, `${LENS[i]}${c.rtl ? ' ' : '\u00a0'}${t.min}`, 122, { size: 36, fill: BLACK }) + mid(c, cx, YR[r] + RH + 46, t.name[p], W + 20, { size: 38 }); });
  s += art(c, a);
  // what has already passed is in the shade
  span(0, 11).forEach((k) => { const m = k * 5; const r = row(m); s += on(KS.filter((n) => n > m), art(c, box(r === 1 ? X(1, m + 5) : X(r, m), YR[r], 5 * U, RH, PINE, ' fill-opacity=".72"'))); });
  [[20, b1], [40, b2]].forEach(([m, d]) => { s += on(KS.filter((n) => n >= m), art(c, line(d, PINE, RH + 2, ' style="stroke-linecap:butt" stroke-opacity=".72"'))); });
  // the bowl that reaches the stream
  KS.forEach((n) => { const r = row(n); s += on(n, art(c, box(X(r, n) - 4, YR[r] - 12, 8, RH + 20, MUST) + at(X(r, n), YR[r] - 12, `<path d="${BOWL}" fill="${CLAY}" stroke="${MUST}" stroke-width="12"/><path d="M-84-58H84L78-40H-78z" fill="${BLACK}"/>`, ' scale(.5)')), ` data-bowl="${n}"`); });
  s += w;
  PIECES.forEach((p, i) => { const r = row(STARTS[i]); const cx = (r === 1 ? X(1, STARTS[i] + LENS[i]) : X(r, STARTS[i])) + (LENS[i] * U) / 2; ['manque', 'milieu', 'entier'].forEach((st) => { s += on(KS.filter((n) => heureOf(n).st[i] === st), plate(c, cx, YR[r] + RH + 62, 186, 54, t.st[st][i] || t.st[st][0], st === 'manque'), ` data-st="${i}:${st}"`); }); });
  // the jar that kept what the stream gave: one band per piece, from the bottom
  s += art(c, plank(48, JY, 1104)); const bh = 52; const jx = 220; const JS = 1.12;
  s += art(c, at(jx, JY, `<path d="${JAR}" fill="${CLAY}"/>`, ` scale(${JS})`));
  PIECES.forEach((p, i) => { const yb = -(i + 1) * bh; s += on(KS.filter((n) => STARTS[i] < n), art(c, at(jx, JY, `<g clip-path="url(#${P}-cj)">${stripe(P, `n${i}`, 160, yb, bh)}</g>`, ` scale(${JS})`)), ` data-jar="${i}"`); });
  s += art(c, at(jx, JY, `<g clip-path="url(#${P}-cj)">${line(span(1, 6).map((i) => `M-160 ${-i * bh}h320`).join(''), BLACK, 4, ' stroke-dasharray="9 9"')}</g><path d="${JAR}" fill="none" stroke="${CHALK}" stroke-width="7"/>`, ` scale(${JS})`));
  PIECES.forEach((p, i) => { const y = JY - (i + 0.5) * bh * JS + 12; s += say(c, 420, y, t.jar[i], 206, { size: 36 }); s += on(KS.filter((n) => STARTS[i] < n), plate(c, 700, y - 38, 150, 50, t.in[i] || t.in[0], false, 35)); s += on(KS.filter((n) => STARTS[i] >= n), plate(c, 700, y - 38, 150, 50, t.out[i] || t.out[0], true, 35)); });
  t.box.forEach((b, i) => { s += tile(c, 806, 1136 + i * 164, 346, 150, b, i); });
  KS.forEach((n) => { const q = heureOf(n); s += on(n, [q.missed.length, q.left, q.jar.length].map((v, i) => num(c, 979, 1136 + i * 164 + 132, v, { size: 68, anchor: 'middle', fill: [MUST, CHALK, CHALK][i] })).join(''), ` data-c="${q.missed.length}:${q.left}:${q.jar.length}"`); });
  return s + foot(c, H, t.foot) + close(css, P, 72);
}

// ── 2. six jars, six weights ──────────────────────────────────────────────
export function poids(t, rtl, k0 = RATE_DEF) {
  const c = ctx(rtl); const P = 'po2'; const css = [base(P)]; const KS = RATES.map(String); const on = maker(P, css, 'data-choice', k0); const l = t.l; const CW = 184; const Y = 860; const Z = 4.7; const TALL = 'M-44-486h88l-6 22q-2 22 18 34 18 12 18 40v350q0 40-34 40h-80q-34 0-34-40v-350q0-28 18-40 20-12 18-34z';
  const y1 = 1022; const H = y1 + 2 * 196 + 100;
  let s = head(c, t, H, bands(P) + potDefs(P, 'v', TALL)) + title(c, t) + art(c, plank(36, Y, 1128, 30)); let w = '';
  RATES.forEach((k, i) => { const cx = 48 + CW / 2 + i * CW; const q = poidsOf(k); const hh = q.h * Z; const n = Math.ceil(hh / 48);
    const fill = span(0, n - 1).map((j) => box(-90, -(j + 1) * 48, 180, 48, `url(#${P}-${[4, 2, 3, 1, 0, 5][j % 6]})`)).join('');
    s += art(c, at(cx, Y, `<path d="${TALL}" fill="${CLAY}"/><g clip-path="url(#${P}-cv)"><svg x="-90" y="${r1(-hh)}" width="180" height="${r1(hh)}" viewBox="-90 ${r1(-hh)} 180 ${r1(hh)}">${fill}</svg>${box(-90, -hh - 7, 180, 7, CHALK)}</g><path d="${TALL}" fill="none" stroke="${CHALK}" stroke-width="6"/>`));
    s += on(String(k), art(c, at(cx, Y, `<path d="${TALL}" fill="none" stroke="${MUST}" stroke-width="15"/>`) + `<g${mv(P, 'drip', 2.6, 0, 'ease-in')}><path d="${DROP}" fill="${MUST}" transform="translate(${cx} 318) scale(1.3)"/></g>` + `<path d="M${cx - 80} ${Y + 40}h160v98h-160z" fill="${MUST}"/>`) + rect(c, cx - 82, 214, 164, 66, MUST) + num(c, cx, 262, dec(l, q.h), { size: 48, anchor: 'middle', fill: BLACK }) + num(c, cx, Y + 88, k, { size: 48, anchor: 'middle', fill: BLACK }) + mid(c, cx, Y + 128, t.unit, 158, { size: 35, fill: BLACK }), ` data-k="${k}"`);
    s += on(KS.filter((z) => z !== String(k)), num(c, cx, 262, dec(l, q.h), { size: 42, anchor: 'middle', fill: SAGE }) + num(c, cx, Y + 88, k, { size: 44, anchor: 'middle' }) + mid(c, cx, Y + 128, t.unit, 158, { size: 35, fill: SAGE })); });
  s += w; const bx = (i) => 48 + (i % 2) * 561; const by = (i) => y1 + Math.floor(i / 2) * 196;
  t.box.forEach((b, i) => { s += tile(c, bx(i), by(i), 543, 178, b, i); });
  KS.forEach((k) => { const q = poidsOf(k); s += on(k, [q.h, q.hours, q.month, q.flow].map((v, i) => num(c, bx(i) + 271, by(i) + 150, dec(l, v), { size: 78, anchor: 'middle', fill: i ? CHALK : MUST })).join(''), ` data-q="${[q.h, q.hours, q.month, q.flow].map(r1).join(':')}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. eight holes, one pitcher ───────────────────────────────────────────
export function reserve(t, rtl, v0 = RE.def) {
  const c = ctx(rtl); const P = 'po3'; const css = [base(P)]; const KS = span(RE.min, RE.max, RE.step); const on = maker(P, css, 'data-v', v0); const U = 7; const YS = [640, 960]; const RH = 48; const y1 = 1226; const H = y1 + 170 + 104;
  const PIT = 'M-70-250h132l-8 26q-8 28 12 50 30 34 26 90-6 60-46 84H-54q-40-24-46-84-4-56 26-90 20-22 12-50z';
  let s = head(c, t, H, bands(P) + potDefs(P, 'p', PIT)) + title(c, t);
  // the pitcher and its reserve
  s += art(c, plank(48, 484, 420) + at(210, 484, `<path d="M66-206q66 4 56 74-8 44-34 50" fill="none" stroke="${CLAY}" stroke-width="20"/><path d="${PIT}" fill="${CLAY}"/>`));
  KS.forEach((r) => { const hh = r * 3.6; const n = Math.ceil(hh / 48); s += on(r, (r ? art(c, at(210, 484, `<g clip-path="url(#${P}-cp)"><svg x="-110" y="${r1(-hh)}" width="220" height="${r1(hh)}" viewBox="-110 ${r1(-hh)} 220 ${r1(hh)}">${span(0, n - 1).map((j) => box(-110, -(j + 1) * 48, 220, 48, `url(#${P}-${[1, 0, 2, 4, 3][j % 5]})`)).join('')}</svg>${box(-110, -hh - 8, 220, 8, MUST)}</g>`)) : '') + num(c, 700, 416, r, { size: 170, anchor: 'end', fill: MUST }) + say(c, 736, 350, t.unit(r)[0], 420, { size: 48 }) + say(c, 736, 410, t.unit(r)[1], 420, { size: 48 }), ` data-r="${r}"`); });
  s += art(c, at(210, 484, `<path d="${PIT}" fill="none" stroke="${CHALK}" stroke-width="7"/>`));
  // two shelves in section, four holes each
  [0, 1].forEach((g) => { const y = YS[g]; const HS = HOLES.slice(g * 4, g * 4 + 4); const solid = (1104 - HS.reduce((a, b) => a + b, 0) * U) / 5; let x = 48; let a = ''; let w = '';
    HS.forEach((h, i) => { const W = h * U; const gx = x + solid; const cx = gx + W / 2; const id = g * 4 + i;
      a += flow(P, 1 + g, x, y - RH, solid, RH) + box(x, y, solid, 46, CLAY2) + box(x, y, solid, 8, CLAY) + line(`M${r1(gx + 1)} ${y + 8}v74M${r1(gx + W - 1)} ${y + 8}v74`, MOSS, 3, ' stroke-dasharray="7 7"');
      w += mid(c, cx, y + 132, t.sec(h), 200, { size: 46, weight: 800 });
      const ok = KS.filter((r) => r >= h); s += on(ok, art(c, flow(P, 1 + g, gx, y - RH, W, RH) + box(gx, y - 4, W, 6, MUST)) + mid(c, cx, y + 180, t.ok[0], 206, { size: 37, fill: MUST }), ` data-g="${id}:0"`);
      KS.filter((r) => r < h).forEach((r) => { const cut = h - r; const wet = r * U; s += on(r, art(c, (wet ? flow(P, 1 + g, gx, y - RH, wet, RH) : '') + `<g${mv(P, 'drip', 1.8, id * 0.3, 'ease-in')}><path d="${DROP}" fill="${CHALK}" transform="translate(${r1(gx + Math.min(wet + 10, W - 8))} ${y + 14}) scale(${h > 6 ? 1.1 : 0.8})"/></g>`) + plate(c, cx, y + 146, 150, 50, t.cut(cut)[0], false, 38) + mid(c, cx, y + 234, t.cut(cut)[1], 206, { size: 37 }), ` data-g="${id}:${cut}"`); });
      x = gx + W; });
    a += flow(P, 1 + g, x, y - RH, solid, RH) + box(x, y, solid, 46, CLAY2) + box(x, y, solid, 8, CLAY); s += art(c, a) + w; });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 374, y1, 356, 170, b, i); });
  KS.forEach((r) => { const q = reserveOf(r); s += on(r, [q.heard, q.silence, q.delay].map((v, i) => num(c, 226 + i * 374, y1 + 145, v, { size: 80, anchor: 'middle', fill: i ? CHALK : MUST })).join(''), ` data-c="${q.heard}:${q.silence}:${q.delay}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. six labels, six bowls ──────────────────────────────────────────────
export function etiquettes(t, rtl, s0 = LB_DEF) {
  const c = ctx(rtl); const P = 'po4'; const css = [base(P)]; const Q = states(LB).map((q) => ({ q, r: etiquettesOf(q) })); const on = toggler(P, css, s0, LB); const when = (g) => Q.filter(g).map((z) => z.q); const JY = 640; const Y0 = 706; const CH = 412; const H = Y0 + 2 * CH + 84;
  let s = head(c, t, H, bands(P) + potDefs(P, 'j', JAR) + potDefs(P, 'b', BOWL)) + title(c, t);
  // strings first, then the jar, then the labels
  const LX = (i) => (i < 3 ? 48 : 800); const LY = (i) => 214 + (i % 3) * 124;
  s += art(c, line(LB.map((_, i) => `M${i < 3 ? 560 : 640} 262Q${i < 3 ? 470 : 730} ${LY(i) + 10} ${i < 3 ? 400 : 800} ${LY(i) + 48}`).join(''), SAGE, 5) + plank(410, JY, 380) + at(600, JY, pot(P, 'j', JAR, 160, 400, '') + `<path d="M-50-372H50" stroke="${MUST}" stroke-width="12"/>`));
  LB.forEach((k, i) => { s += on(when((z) => z.q[k]), art(c, at(600, JY, `<g clip-path="url(#${P}-cj)">${stripe(P, i, 160, -54 * (i + 1), 54)}</g>`)), ` data-band="${k}"`); });
  s += art(c, at(600, JY, `<path d="${JAR}" fill="none" stroke="${CHALK}" stroke-width="7"/>`));
  LB.forEach((k, i) => { const x = LX(i); const y = LY(i); const nx = x + 40; const lab = (fill) => say(c, x + 78, y + 61, t.lab[k], 268, { size: room(t.lab[k]) > 12 ? 35 : 38, fill });
    s += on(when((z) => z.q[k]), rect(c, x, y, 352, 96, CHALK) + rect(c, x, y, 66, 96, MUST) + num(c, nx - 7, y + 64, i + 1, { size: 46, anchor: 'middle', fill: BLACK }) + lab(BLACK) + rect(c, x + 78, y + 76, 250, 8, BRICK), ` data-on="${k}"`);
    s += on(when((z) => !z.q[k]), rect(c, x + 2, y + 2, 348, 92, PINE2, ` stroke="${SAGE}" stroke-width="4" stroke-dasharray="12 9"`) + num(c, nx - 7, y + 64, i + 1, { size: 46, anchor: 'middle', fill: SAGE }) + lab(SAGE)); });
  // the count, on the belly of the jar
  span(0, 6).forEach((n) => { s += on(when((z) => z.r.ok.length === n), rect(c, 500, 432, 200, 146, BLACK, ` stroke="${CHALK}" stroke-width="5"`) + num(c, 600, 514, n, { size: 78, anchor: 'middle', fill: MUST }) + mid(c, 600, 560, t.count, 190, { size: 37 }), ` data-ok="${n}"`); });
  WHO.forEach((k, i) => { const x = 48 + (i % 3) * 376; const y = Y0 + Math.floor(i / 3) * CH; const cx = x + 176; const need = NEED[k]; s += rect(c, x, y, 352, CH - 22, PINE2) + t.who[k].map((w, j) => mid(c, cx, y + 52 + j * 44, w, 344, { size: 37 })).join('');
    const nx = (j) => cx + (j - (need.length - 1) / 2) * 74;
    need.forEach((p, j) => { const no = LB.indexOf(p) + 1; s += on(when((z) => z.q[p]), rect(c, nx(j) - 31, y + 118, 62, 62, MUST) + num(c, nx(j), y + 164, no, { size: 44, anchor: 'middle', fill: BLACK }), ` data-need="${k}:${p}"`); s += on(when((z) => !z.q[p]), rect(c, nx(j) - 29, y + 120, 58, 58, BLACK, ` stroke="${SAGE}" stroke-width="4" stroke-dasharray="9 7"`) + num(c, nx(j), y + 164, no, { size: 44, anchor: 'middle', fill: SAGE })); });
    const by = y + 306; const X = c.X(cx);
    s += on(when((z) => z.r.ok.includes(k)), at(X, by, pot(P, 'b', BOWL, 100, 84, `<g class="${P}-st">${box(-96, -76, 192, 76, `url(#${P}-${i})`)}</g>`, MUST), ' scale(1.16)') + plate(c, cx, by + 14, 210, 54, t.yes, false, 38), ` data-yes="${k}"`);
    s += on(when((z) => !z.r.ok.includes(k)), at(X, by, `<path d="${BOWL}" fill="${BLACK}" stroke="${SAGE}" stroke-width="5" stroke-dasharray="12 8"/>`, ' scale(1.16)') + plate(c, cx, by + 14, 210, 54, t.no, true, 38), ` data-no="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one large jar, one incident, four answers ──────────────────────────
export function antenne(t, rtl, k0 = EV_DEF) {
  const c = ctx(rtl); const P = 'po5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y = 306; const HB = 348; const JY = Y + 2 * HB + 22; const H = JY + 176; const JS = 1.02; const CX = 600;
  let s = head(c, t, H, bands(P) + potDefs(P, 'j', JAR) + potDefs(P, 't', TWIN)) + title(c, t) + art(c, plank(446, JY - 34, 308, 30));
  EV.forEach((k) => { s += on(k, rect(c, 140, 196, 920, 78, MUST) + mid(c, 600, 251, CONTROLS[l].antenne.options[k], 900, { size: 46, fill: BLACK, weight: 800 }), ` data-ev="${k}"`); });
  // the stream falls from the top: a window, painted, sliding down
  const fall = (x, y, h, i = 1, still = false) => `<svg x="${x - 32}" y="${y}" width="64" height="${h}" viewBox="0 0 64 ${h}"><g transform="translate(56 0) rotate(90)"><g${still ? '' : mv(P, 'run', 4)}>${box(-48, 0, h + 96, 48, i === null ? CHALK : `url(#${P}-${i})`)}</g></g><path d="M2 0h6v${h}H2zM56 0h6v${h}h-6z" fill="${CHALK}"/></svg>`;
  const ST = [4, 3, 1, 2, 0]; const full = (skip = -1) => ST.map((b, i) => (i === skip ? '' : stripe(P, b, 160, -56 * (i + 1), 56))).join('') + box(-160, -288, 320, 8, CHALK); const J = (inner, id = 'j', d = JAR) => at(CX, JY - 34, pot(P, id, d, 160, 400, inner), ` scale(${JS})`); const top = JY - 34 - 400 * JS; const T0 = Y - 8;
  const SC = {
    net: fall(CX, T0, 60) + `<path d="M${CX - 32} ${T0 + 60}l16 16 16-16 16 16 16-16" fill="none" stroke="${MUST}" stroke-width="7"/>` + `<g${mv(P, 'drip', 2, 0, 'ease-in')}><path d="${DROP}" fill="${MUST}" transform="translate(${CX} ${T0 + 104})"/></g>` + J(full() + `<path d="M40-330l-26 46 34 34-30 44 22 34" fill="none" stroke="${MUST}" stroke-width="9"/><path d="M4-296l32 14M20-246l38-6M0-204l36 6" stroke="${BLACK}" stroke-width="7"/>`),
    pc: fall(CX, T0, top - T0 + 8, 2, true) + J(full()) + `<path d="M${CX - 92} ${T0 + 58}h184v26h-184z" fill="${CLAY2}" stroke="${CHALK}" stroke-width="6"/><path d="M${CX - 18} ${T0 + 84}h36v24h-36z" fill="${CLAY2}" stroke="${CHALK}" stroke-width="6"/>`,
    tel: fall(CX - 90, T0, top - T0 + 10) + J(full().replace(box(-160, -288, 320, 8, CHALK), ''), 't', TWIN) + `<path d="M${CX + 58} ${T0}v${r1(top - T0 - 14)}M${CX + 122} ${T0}v${r1(top - T0 - 14)}" stroke="${SAGE}" stroke-width="5" stroke-dasharray="11 11"/>`,
    abs: J(line(span(1, 5).map((i) => `M-160 ${-56 * i}h320`).join(''), BLACK, 4, ' stroke-dasharray="9 9"')) + `<path d="M${CX - 32} ${T0}v${r1(top - T0 - 14)}M${CX + 32} ${T0}v${r1(top - T0 - 14)}" stroke="${SAGE}" stroke-width="5" stroke-dasharray="11 11"/>`,
    ret: fall(CX, T0, top - T0 + 8) + J(full(2) + box(-160, -168, 320, 56, PINE) + line('M-160-168h320M-160-112h320', MUST, 7, ' stroke-dasharray="14 10"')),
    sil: fall(CX, T0, top - T0 + 8, null) + J(ST.slice(0, 3).map((b, i) => stripe(P, b, 160, -56 * (i + 1), 56)).join('') + box(-160, -280, 320, 112, CHALK) + box(-160, -224, 320, 4, BLACK)),
  };
  EV.forEach((k) => { s += on(k, art(c, SC[k]) + plate(c, CX, JY + 14, 400, 66, SIGN[l][k], false, 42), ` data-scene="${k}"`); });
  // four answers around the jar, two on each side
  const W = 388; const bx = (i) => (i % 2 ? 1152 - W : 48); const by = (i) => Y + Math.floor(i / 2) * (HB + 22);
  HEADS[l].forEach((h, i) => { const x = bx(i); const y = by(i); s += rect(c, x, y, W, HB, PINE2) + rect(c, x, y, W, 84, i === 3 ? BLACK : [CHALK, MUST, BRICK][i]) + mid(c, x + W / 2, y + 56, h, W - 16, { size: 40, fill: i > 1 ? CHALK : BLACK, weight: 800 }); });
  EV.forEach((k) => { s += on(k, DO[l][k].map((L, i) => L.filter(Boolean).map((w, j) => mid(c, bx(i) + W / 2, by(i) + 152 + j * 62, l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1') : w, W - 12, { size: 38, weight: 600 })).join('')).join(''), ` data-do="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const heureControls = range('heure', HR);
export const poidsControls = choice('poids', RATES.map(String), RATE_DEF);
export const reserveControls = range('reserve', RE);
export const etiquettesControls = (locale) => { const q = of(locale, 'etiquettes'); return { type: 'toggles', label: q.label, options: LB.map((value) => ({ value, label: q.options[value], on: !!LB_DEF[value] })), readout: q.say }; };
export const antenneControls = choice('antenne', EV, EV_DEF);
