// Bespoke animated figures for the 2027 post "Logiciel boucherie en Algérie" (one carcass in, thirty cuts out).
//  coverArt():   the cover; a half-carcass on its hook, drawn as a plain scheme in seven pieces, and four labelled trays.
//  balance():    reader-driven range (data-v, 0 to 37, kilograms of bones and fat weighed): a two-armed balance whose beam
//                tilts with the missing weight, the bar of what came in and the bar of what was found, the session that
//                can or cannot be closed.
//  rendement():  eight cutting sessions hung from a rail at the height of their saleable kilograms per 100 kg received,
//                two suppliers, and two half-carcasses of the same weight side by side. Animated.
//  etiquette():  the scale, the label and the till line; the thirteen digits taken apart; three ways to connect. Animated.
//  trace():      reader-driven choice (data-choice: label, note, carc): the tree of lots, lit backwards or forwards.
//  commandes():  reader-driven range (data-v, 4 to 24, lambs expected): four cuts, one peg per piece asked for, promised
//                or on the waiting list.
// Every lot, weight, date, supplier, customer and count is a constructed example. No amount of money and no percentage in
// the texts. The carcass is a flat scheme on purpose. Coordinates are logical and mirrored for Arabic (barcodes are not).
// Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on
// its own (the JPG) every group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, BAL, balState, SESS, per100, bySup, PAIR, PAIR_GAP, LAB, CODE,
  TR, TR_OPT, TR_DEF, TR_LIT, TR_COUNT, ORD, ORD_MIN, ORD_MAX, ORD_DEF, ORD_ASK, ordRow, ordSum,
} from './boucherie-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#15120F';
const DEEP = '#0B0908';
const EDGE = '#40372F';
const BONE = '#EFE3CF';
const COPPER = '#E3A477';
const STEEL = '#A3BFD0';
const SAGE = '#ABD38E';
const GOLD = '#F2B544';
const ALERT = '#FF9166';
const INK = '#1C1713';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')} Z" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__bcOver (used by a check script only)
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.46 : 0.5))); if (room(str) > per && globalThis.__bcOver) globalThis.__bcOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 28); return say(c, x, y, str, { size: 28, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 74, t.title, 1040, { size: 44, font: 'serif', fill: C.fg }) + one(c, 80, 124, t.header, 1040, { size: 30, fill: GOLD }) + one(c, 80, 178, t.lead, 1040, { fill: C.fg });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1040, { size: 32, fill: C.fg }) + one(c, 80, y + 46, t.foot, 1040, { size: 29, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-t{transition:none !important}}`;
const panel = (c, x, y, w, h, o = {}) => rect(c, x, y, w, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 10, ...o });
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:0}50%{opacity:.9}}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const stripes = (id, col) => `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${col}" stroke-width="4"/></pattern>`;

// a half-carcass as a flat scheme: seven pieces with a gap between them, hung by the top. Drawn in a 120 x 430 box.
const PIECES = [
  [[50, 0], [72, 0], [78, 56], [104, 92], [106, 134], [12, 142], [18, 92], [44, 56]], // leg
  [[12, 150], [62, 146], [62, 226], [18, 228]], // loin
  [[70, 145], [106, 142], [98, 224], [70, 226]], // flank
  [[18, 236], [62, 234], [60, 312], [12, 312]], // ribs
  [[70, 234], [98, 232], [108, 310], [68, 312]], // brisket
  [[12, 320], [108, 318], [116, 372], [98, 378], [92, 352], [84, 382], [24, 382]], // shoulder and foreleg
  [[26, 390], [82, 390], [70, 430], [38, 430]], // neck
];
const TONE = [BONE, '#E2D2B8', '#CDBB9F', '#E2D2B8', '#CDBB9F', BONE, '#CDBB9F'];
const carcass = (c, x, y, k, tone = TONE) => PIECES.map((p, i) => poly(c, p.map(([a, b]) => [x + (a - 61) * k, y + b * k]), tone[i], tone[i], 5 * k)).join('');
const hook = (c, x, y, h, col = STEEL) => { const X = c.X(x); const d = c.rtl ? -1 : 1; return `<path d="M ${r1(X)} ${r1(y)} L ${r1(X)} ${r1(y + h - 16)} q 0 16 ${12 * d} 16 q ${11 * d} 0 ${11 * d} -11" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; };
const tray = (c, x, y, w, h, col) => { const p = [[x, y], [x + 10, y + h], [x + w - 10, y + h], [x + w, y]]; return poly(c, p, tint(col, 0.16), col, 3); };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'bc0'; const H = 670; const T = 10; const keys = [];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += one(c, 80, 92, t.eyebrow, 640, { fill: GOLD }) + end(c, 1120, 92, 'symloop.com', 300, { fill: C.fg55 });
  t.title.forEach((l, i) => { s += one(c, 80, 226 + i * 92, l, 500, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += one(c, 80, 392 + i * 44, l, 540, { size: 30, fill: C.fg70 }); });
  s += say(c, 80, 578, fig(c, BAL.in), { size: 64, font: 'serif', fill: BONE }) + one(c, 200, 576, t.unit, 300, { size: 30, fill: C.fg70 });
  // the rail, the half-carcass and the four trays
  s += seg(c, 620, 142, 1120, 142, STEEL, 7) + hook(c, 690, 142, 40) + carcass(c, 690, 180, 0.98);
  const vals = [BAL.cuts, BAL.mince, BAL.bones, BAL.dry]; const cols = [SAGE, COPPER, BONE, STEEL];
  vals.forEach((v, i) => {
    const y = 192 + i * 106; const n = `${P}-r${i}`; const a = 4 + i * 16;
    s += tray(c, 806, y, 314, 88, cols[i]) + say(c, 832, y + 59, fig(c, v), { size: 44, font: 'serif', fill: cols[i] }) + one(c, 896, y + 55, t.rows[i], 226, { fill: C.fg });
    s += seg(c, 754, 394 + i * 6 - 9, 798, y + 44, tint(cols[i], 0.6), 3, ' stroke-dasharray="2 9"');
    keys.push(`@keyframes ${n}{0%,${a}%{opacity:0}${a + 6}%,${a + 14}%{opacity:1}${a + 24}%,100%{opacity:0}}`);
    s += mv(P, `${n} ${T}s ease-in-out infinite`, poly(c, [[806, y], [816, y + 88], [1110, y + 88], [1120, y]], tint(cols[i], 0.2), cols[i], 6));
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. the weight balance of a cutting session ────────────────────────────
export function balance(t, rtl, v0 = BAL.def) {
  const c = ctx(rtl); const P = 'bcb'; const H = 1280; const css = [base(P)]; const VS = span(BAL.min, BAL.max);
  const group = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  // geometry of the beam: 0.3 degree per missing kilogram, the two ends follow
  const PX = 600; const PY = 272; const ARM = 300; const DEG = 0.3; const UP = ARM * Math.sin((DEG * Math.PI) / 180); const sg = rtl ? 1 : -1;
  const g0 = balState(v0).gap; const px = (n) => `calc((${BAL.bones} - var(--v)) * ${n}px)`;
  css.push(`.${P}-t{transition:transform .35s ease-out}div>svg .${P}-beam{transform:rotate(calc((${BAL.bones} - var(--v)) * ${sg * DEG}deg));transform-origin:${PX}px ${PY}px}div>svg .${P}-inn{transform:translateY(${px(r1(UP * 100) / 100)})}div>svg .${P}-out{transform:translateY(${px(-r1(UP * 100) / 100)})}`);
  let s = top(c, t, H) + `<defs>${stripes(`${P}-s`, ALERT)}</defs>` + panel(c, 80, 206, 1040, 546);
  // the post
  s += poly(c, [[592, PY], [608, PY], [616, 706], [584, 706]], EDGE) + poly(c, [[500, 728], [540, 704], [660, 704], [700, 728]], EDGE);
  // what came in
  s += `<g class="${P}-t ${P}-inn" transform="translate(0 ${r1(UP * g0)})">${hook(c, PX - ARM, PY, 44)}${carcass(c, PX - ARM, PY + 40, 0.82)}</g>`;
  s += one(c, 104, 300, t.inn, 130, { fill: C.fg70 }) + say(c, 104, 364, fig(c, BAL.in), { size: 62, font: 'serif', fill: BONE }) + one(c, 104, 402, 'kg', 100, { fill: C.fg55 }).replace('>kg<', rtl ? '>كغ<' : '>kg<');
  // what was weighed out: four crates on the other plate
  const RX = PX + ARM; const rows = [[BAL.cuts, SAGE], [BAL.mince, COPPER], [BAL.dry, STEEL], [null, BONE]];
  let right = seg(c, RX, PY, RX - 148, 396, STEEL, 4) + seg(c, RX, PY, RX + 148, 396, STEEL, 4) + seg(c, RX - 160, 662, RX + 160, 662, STEEL, 8);
  rows.forEach(([v, col], i) => {
    const y = 396 + i * 66;
    right += rect(c, RX - 148, y, 296, 60, { fill: tint(col, 0.14), stroke: col, sw: 2.5, r: 5 }) + one(c, RX - 134, y + 40, t.rows[i], 216, { fill: C.fg });
    if (v !== null) right += end(c, RX + 134, y + 41, fig(c, v), 60, { size: 34, fill: col, weight: 500 });
  });
  VS.forEach((v) => { right += group(v, end(c, RX + 134, 396 + 3 * 66 + 41, fig(c, v), 60, { size: 34, fill: BONE, weight: 500 }), ` data-bones="${v}"`); });
  s += `<g class="${P}-t ${P}-out" transform="translate(0 ${r1(-UP * g0)})">${right}</g>`;
  s += `<g class="${P}-t ${P}-beam" transform="rotate(${r1(sg * DEG * g0)} ${PX} ${PY})">${seg(c, PX - ARM, PY, PX + ARM, PY, BONE, 12)}</g>` + circle(c, PX, PY, 17, { fill: PANEL, stroke: BONE, sw: 6 });
  // the gap, on the post
  s += rect(c, 494, 424, 212, 156, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 }) + mid(c, 600, 464, t.gap, 190, { fill: C.fg70 });
  VS.forEach((v) => { const k = balState(v); s += group(v, mid(c, 600, 540, rtl ? `${iso(String(k.gap).replace('-', '−'))} كغ` : `${String(k.gap).replace('-', '−')} kg`, 200, { size: 56, font: 'serif', fill: k.close ? SAGE : ALERT }), ` data-gap="${k.gap}" data-found="${k.found}" data-close="${k.close}"`); });
  // the two bars, 7.8 px per kilogram
  const K = 7.8; const X0 = 104;
  s += panel(c, 80, 774, 1040, 226) + one(c, X0, 814, t.got, 700, { size: 30, fill: C.fg, weight: 500 }) + rect(c, X0, 828, BAL.in * K, 40, { fill: BONE, stroke: 'none', r: 3 });
  const f0 = BAL.cuts + BAL.mince + BAL.dry; let at = X0;
  s += rect(c, X0, 940, BAL.in * K, 40, { fill: DEEP, stroke: C.fg35, sw: 1.5, r: 3 });
  [[BAL.cuts, SAGE], [BAL.mince, COPPER], [BAL.dry, STEEL]].forEach(([v, col]) => { s += rect(c, at, 940, v * K - 2, 40, { fill: col, stroke: 'none', r: 2 }); at += v * K; });
  VS.forEach((v) => {
    const k = balState(v); const x = X0 + f0 * K; const inside = Math.min(v, BAL.bones);
    let g = one(c, X0, 924, t.found(v), 700, { size: 30, fill: k.close ? SAGE : ALERT, weight: 500 });
    if (inside) g += rect(c, x, 940, inside * K - (k.gap > 0 ? 2 : 0), 40, { fill: '#D9CAB0', stroke: 'none', r: 2 });
    if (k.gap > 0) g += rect(c, x + v * K, 940, k.gap * K, 40, { fill: `url(#${P}-s)`, stroke: ALERT, sw: 2, r: 2 });
    if (k.gap < 0) g += rect(c, X0 + BAL.in * K, 932, -k.gap * K, 56, { fill: ALERT, stroke: 'none', r: 2 });
    s += group(v, g);
  });
  // the session: open, or ready to close
  s += panel(c, 80, 1020, 1040, 140);
  VS.forEach((v) => {
    const k = balState(v);
    s += group(v, one(c, 104, 1080, t.state(v), 660, { size: 32, fill: k.close ? SAGE : ALERT, weight: 500 }) + one(c, 104, 1126, t.why(v), 660, { fill: C.fg70 }) + rect(c, 786, 1050, 310, 80, { fill: k.close ? SAGE : 'none', stroke: k.close ? SAGE : C.fg35, sw: 3, r: 40, dash: k.close ? '' : '8 8' }) + mid(c, 941, 1100, t.close, 290, { size: 30, fill: k.close ? INK : C.fg35, weight: 500 }));
  });
  return s + foot(c, t, 1206) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. eight sessions on a rail ───────────────────────────────────────────
export function rendement(t, rtl) {
  const c = ctx(rtl); const P = 'bcr'; const H = 1290; const keys = []; const COL = { 1: SAGE, 2: COPPER };
  const Y = (y) => 372 + (76 - y) * 32;
  let s = top(c, t, H) + `<defs>${stripes(`${P}-s`, ALERT)}</defs>` + panel(c, 80, 206, 1040, 506);
  [1, 2].forEach((k) => { const y = bySup(k).y; s += seg(c, 104, Y(y), 1096, Y(y), tint(COL[k], 0.6), 2, ' stroke-dasharray="3 9"') + one(c, 104, Y(y) - 12, fig(c, y), 60, { size: 32, fill: COL[k], weight: 500 }); });
  s += seg(c, 104, 246, 1096, 246, STEEL, 9);
  SESS.forEach((x, i) => {
    const X = 212 + i * 118; const y = Y(per100(x)); const col = COL[x[1]]; const pair = PAIR.includes(i); const n = `${P}-w${i}`;
    keys.push(`@keyframes ${n}{0%,100%{transform:rotate(${i % 2 ? '-' : ''}1.6deg)}50%{transform:rotate(${i % 2 ? '' : '-'}1.6deg)}}`);
    s += `<g class="${P}-mv" style="animation:${n} ${(3.2 + i * 0.17).toFixed(2)}s ease-in-out infinite;transform-origin:${r1(c.X(X))}px 246px">${circle(c, X, 246, 9, { fill: PANEL, stroke: STEEL, sw: 4 })}${seg(c, X, 255, X, y - 38, C.fg55, 2.5)}${poly(c, [[X - 42, y - 22], [X - 22, y - 42], [X + 22, y - 42], [X + 42, y - 22], [X + 42, y + 34], [X - 42, y + 34]], DEEP, col, pair ? 5 : 3)}${circle(c, X, y - 30, 5, { fill: col })}${mid(c, X, y + 18, fig(c, per100(x)), 84, { size: 38, font: 'serif', fill: col })}</g>`;
    s += mid(c, X, 684, fig(c, x[0]), 112, { fill: pair ? C.fg : C.fg55, weight: pair ? 500 : 300 });
  });
  // the two suppliers
  [1, 2].forEach((k, i) => {
    const y = 734 + i * 96;
    s += panel(c, 80, y, 1040, 84) + rect(c, 80, y, 10, 84, { fill: COL[k], stroke: 'none' }) + one(c, 112, y + 52, t.sup(k), 200, { size: 30, fill: COL[k], weight: 500 }) + one(c, 306, y + 52, t.sum(k), 600, { fill: C.fg70 }) + end(c, 944, y + 58, fig(c, bySup(k).y), 80, { size: 50, font: 'serif', fill: COL[k] }) + one(c, 954, y + 52, t.unit, 152, { fill: C.fg55 });
  });
  // the pair of the same weight
  s += panel(c, 80, 930, 1040, 238) + one(c, 104, 974, t.pair, 960, { size: 30, fill: C.fg, weight: 500 });
  PAIR.forEach((p, i) => {
    const x = SESS[p]; const y = 994 + i * 58; const K = 8;
    s += rect(c, 104, y, x[2] * K, 46, { fill: DEEP, stroke: EDGE, sw: 2, r: 4 }) + rect(c, 104, y, x[3] * K, 46, { fill: COL[x[1]], stroke: 'none', r: 4 }) + one(c, 122, y + 33, `${t.sup(x[1])} · ${t.kg(x[3])}`, 500, { fill: INK, weight: 500 });
  });
  const dx = 104 + SESS[PAIR[1]][3] * 8;
  s += rect(c, dx, 1052, PAIR_GAP * 8, 46, { fill: `url(#${P}-s)`, stroke: ALERT, sw: 2.5, r: 3 }) + mv(P, `${P}-beat 1.8s ease-in-out infinite`, rect(c, dx - 6, 1046, PAIR_GAP * 8 + 12, 58, { fill: 'none', stroke: ALERT, sw: 4, r: 6 }));
  s += one(c, 104, 1144, t.diff, 960, { fill: ALERT, weight: 500 });
  return s + foot(c, t, 1216) + `<style>${base(P)}${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the scale, the label and the till ──────────────────────────────────
const EL = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const EPAR = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
export const eanBits = (code) => {
  const inv = (b) => [...b].map((x) => (x === '1' ? '0' : '1')).join(''); const rev = (b) => [...b].reverse().join('');
  const d = [...code].map(Number); const R = (x) => inv(EL[x]);
  return `101${d.slice(1, 7).map((x, i) => (EPAR[d[0]][i] === 'L' ? EL[x] : rev(R(x)))).join('')}01010${d.slice(7).map(R).join('')}101`;
};
// drawn left to right in every language: x is a physical coordinate
const bars = (x, y, m, h) => [...eanBits(CODE)].map((b, i) => (b === '1' ? `<rect x="${r1(x + i * m)}" y="${y}" width="${m + 0.15}" height="${h}" fill="${INK}"/>` : '')).join('');
const matrix2 = (x, y, m) => { let s = ''; for (let i = 0; i < 9; i += 1) for (let j = 0; j < 9; j += 1) { const eye = (a, b) => i >= a && i < a + 3 && j >= b && j < b + 3; const quiet = (i <= 3 && (j === 3 || j === 5)) || (i === 3 && (j <= 3 || j >= 5)) || (i === 5 && j <= 3) || (i >= 5 && j === 3); if (quiet) continue; const on = eye(0, 0) || eye(0, 6) || eye(6, 0) ? true : (i * 7 + j * 5 + i * j) % 3 === 0; if (on) s += `<rect x="${r1(x + j * m)}" y="${r1(y + i * m)}" width="${m + 0.2}" height="${m + 0.2}" fill="${INK}"/>`; } return s; };

export function etiquette(t, rtl) {
  const c = ctx(rtl); const P = 'bce'; const H = 1294; const T = 9; const keys = [];
  let s = top(c, t, H);
  const arrow = (x, i) => { const n = `${P}-d${i}`; const a = i ? 52 : 14; keys.push(`@keyframes ${n}{0%,${a}%{opacity:0;transform:translateX(0)}${a + 3}%{opacity:1}${a + 16}%{opacity:1;transform:translateX(${rtl ? -46 : 46}px)}${a + 19}%,100%{opacity:0;transform:translateX(${rtl ? -46 : 46}px)}}`); return seg(c, x, 430, x + 46, 430, GOLD, 4) + `<path d="M ${r1(c.X(x + 36))} 420 L ${r1(c.X(x + 47))} 430 L ${r1(c.X(x + 36))} 440" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + mv(P, `${n} ${T}s linear infinite`, circle(c, x, 430, 9, { fill: GOLD })); };
  // the scale
  s += one(c, 80, 252, t.scale, 260, { size: 30, fill: C.fg, weight: 500 });
  s += `<path d="M ${r1(c.X(128))} 384 Q ${r1(c.X(130))} 326 ${r1(c.X(196))} 326 Q ${r1(c.X(288))} 326 ${r1(c.X(292))} 384 Z" fill="${tint(BONE, 0.2)}" stroke="${BONE}" stroke-width="3"/>` + seg(c, 150, 366, 270, 366, tint(BONE, 0.6), 2);
  s += seg(c, 92, 392, 328, 392, STEEL, 10) + poly(c, [[196, 398], [224, 398], [230, 446], [190, 446]], EDGE) + rect(c, 92, 446, 236, 134, { fill: PANEL, stroke: STEEL, sw: 3, r: 12 }) + rect(c, 112, 466, 196, 72, { fill: DEEP, stroke: EDGE, sw: 2, r: 5 }) + mid(c, 210, 517, t.w, 190, { size: 40, fill: SAGE, weight: 500 });
  [0, 1, 2, 3].forEach((i) => { s += circle(c, 150 + i * 40, 559, 7, { fill: i ? EDGE : GOLD }); });
  s += arrow(346, 0);
  // the label
  const lx = 414; s += rect(c, lx, 212, 376, 424, { fill: BONE, stroke: 'none', r: 14 }) + circle(c, lx + 188, 232, 7, { fill: '#000' });
  s += one(c, lx + 24, 272, t.shop, 240, { fill: INK }) + one(c, lx + 24, 326, t.cut, 200, { size: 46, font: 'serif', fill: INK }) + end(c, lx + 352, 326, t.w, 190, { size: 38, fill: INK, weight: 500 }) + seg(c, lx + 24, 346, lx + 352, 346, tint(INK, 0.35), 2) + one(c, lx + 24, 386, t.lot, 330, { size: 30, fill: INK, weight: 500 }) + one(c, lx + 24, 424, t.packed, 330, { fill: INK });
  const bw = 95 * 2.4; const bx = rtl ? 1200 - lx - 352 + 100 : lx + 24; const qx = rtl ? 1200 - lx - 352 : lx + 280;
  s += bars(bx, 446, 2.4, 118) + `<text x="${r1(bx + bw / 2)}" y="600" style="font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:28px;font-weight:500" fill="${INK}" text-anchor="middle" direction="ltr">${CODE}</text>`;
  s += matrix2(qx, 446, 8) + mid(c, rtl ? 1200 - qx - 36 : qx + 36, 556, t.qr, 90, { fill: INK });
  keys.push(`@keyframes ${P}-scan{0%,32%{opacity:0;transform:translateY(0)}35%{opacity:1}46%{opacity:1;transform:translateY(112px)}49%,100%{opacity:0;transform:translateY(112px)}}`);
  s += mv(P, `${P}-scan ${T}s ease-in-out infinite`, `<rect x="${r1(bx - 8)}" y="446" width="${r1(bw + 16)}" height="6" fill="#E2582F"/>`);
  s += arrow(804, 1);
  // the till
  s += one(c, 868, 252, t.till, 240, { size: 30, fill: C.fg, weight: 500 }) + rect(c, 868, 276, 252, 304, { fill: PANEL, stroke: STEEL, sw: 3, r: 12 });
  t.tillRows.forEach((l, i) => { s += one(c, 888, 324 + i * 44, l, 222, { size: 30, fill: i === 2 ? GOLD : C.fg, weight: i ? 300 : 500 }); });
  s += seg(c, 888, 438, 1100, 438, EDGE, 2, ' stroke-dasharray="6 6"') + t.off.map((l, i) => one(c, 888, 486 + i * 40, l, 222, { fill: C.fg70 })).join('');
  keys.push(`@keyframes ${P}-row{0%,70%{opacity:0}75%,94%{opacity:1}100%{opacity:0}}`);
  s += mv(P, `${P}-row ${T}s ease-in-out infinite`, rect(c, 878, 288, 232, 140, { fill: 'none', stroke: SAGE, sw: 4, r: 8 }));
  // the thirteen digits, in reading order from the left in every language
  const B = [[LAB.prefix, 170, GOLD], [LAB.article, 300, COPPER], [String(LAB.grams).padStart(5, '0'), 380, SAGE], [CODE[12], 142, STEEL]]; let at = 80;
  B.forEach(([d, w, col], i) => { const x = rtl ? 1200 - at - w : at; s += rect(c, x, 664, w, 122, { fill: tint(col, 0.1), stroke: col, sw: 3, r: 8 }) + mid(c, x + w / 2, 724, fig(c, d), w - 10, { size: 50, font: 'serif', fill: col }) + mid(c, x + w / 2, 768, t.parts[i], w - 8, { fill: C.fg70 }); at += w + 16; });
  s += one(c, 80, 834, t.note, 1040, { fill: GOLD });
  // three ways to connect a scale
  t.ways.forEach(([h, a, b], i) => {
    const x = 80 + i * 354; const col = [SAGE, STEEL, COPPER][i];
    s += panel(c, x, 866, 332, 300) + one(c, x + 22, 1056, h, 300, { size: 30, fill: col, weight: 500 }) + one(c, x + 22, 1100, a, 304, { fill: C.fg70 }) + one(c, x + 22, 1138, b, 304, { fill: C.fg70 });
    // a scale on one side, a till on the other, and what travels between them
    s += rect(c, x + 26, 958, 64, 44, { fill: DEEP, stroke: C.fg70, sw: 3, r: 6 }) + seg(c, x + 22, 948, x + 94, 948, C.fg70, 5) + rect(c, x + 238, 918, 72, 62, { fill: DEEP, stroke: C.fg70, sw: 3, r: 6 }) + seg(c, x + 254, 1002, x + 294, 1002, C.fg70, 5) + seg(c, x + 274, 982, x + 274, 1000, C.fg70, 5);
    if (i === 0) s += seg(c, x + 102, 938, x + 226, 938, col, 4) + seg(c, x + 102, 970, x + 226, 970, col, 4) + circle(c, x + 226, 938, 7, { fill: col }) + circle(c, x + 102, 970, 7, { fill: col });
    if (i === 1) s += seg(c, x + 102, 954, x + 226, 954, col, 4, ' stroke-dasharray="1 12"') + rect(c, x + 138, 930, 52, 48, { fill: PANEL, stroke: col, sw: 3, r: 5 }) + [0, 1, 2].map((k) => circle(c, x + 152 + k * 12, 954, 3.5, { fill: col })).join('');
    if (i === 2) s += rect(c, x + 120, 920, 90, 68, { fill: BONE, stroke: 'none', r: 5 }) + [0, 7, 12, 22, 28, 38, 43, 52, 62, 67].map((k, j) => rect(c, x + 130 + k, 930, j % 3 ? 3 : 5, 48, { fill: INK, stroke: 'none' })).join('');
  });
  return s + foot(c, t, 1220) + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the tree of lots ───────────────────────────────────────────────────
export function trace(t, rtl, v0 = TR_DEF) {
  const c = ctx(rtl); const P = 'bct'; const H = 1254; const css = [base(P)];
  const when = (vs, inner, extra = '') => { const cls = `${P}-${vs.join('-')}`; css.push(`${vs.map((v) => `div[data-choice="${v}"]>svg .${cls}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${cls}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const lit = (id) => TR_OPT.filter((v) => TR_LIT[v].includes(id));
  const Y0 = 272; const RH = 104; const mid3 = (k) => Y0 + RH * (k * 3 + 1) + 46;
  const N = { s2: [80, mid3(0), 194, 74], s1: [80, mid3(1), 194, 74], l05: [306, mid3(0), 186, 104], l04: [306, mid3(1), 186, 104], cuts: [606, mid3(0), 212, 150], mince: [606, mid3(1), 212, 150] };
  ['c1', 'c2', 'c3', 'm1', 'm2', 'm3'].forEach((id, i) => { N[id] = [862, Y0 + i * RH + 46, 258, 92]; });
  const COL = { s1: STEEL, s2: STEEL, l04: BONE, l05: BONE, cuts: SAGE, mince: COPPER, c1: SAGE, c2: SAGE, c3: SAGE, m1: COPPER, m2: COPPER, m3: COPPER };
  let s = top(c, t, H);
  [80, 306, 606, 862].forEach((x, i) => { s += one(c, x, 246, t.cols[i], [216, 280, 240, 260][i], { fill: C.fg55 }); });
  // links: the resting line, then the lit one running backwards or forwards
  const E = [['s2', 'l05'], ['s1', 'l04'], ['l05', 'cuts', TR.cuts.kg], ['l05', 'mince', TR.mince.from['L-0405']], ['l04', 'mince', TR.mince.from['L-0404']], ['cuts', 'c1'], ['cuts', 'c2'], ['cuts', 'c3'], ['mince', 'm1'], ['mince', 'm2'], ['mince', 'm3']];
  const curve = (a, b) => { const x1 = N[a][0] + N[a][2]; const x2 = N[b][0]; const m = (x1 + x2) / 2; return `M ${r1(c.X(x1))} ${r1(N[a][1])} C ${r1(c.X(m))} ${r1(N[a][1])} ${r1(c.X(m))} ${r1(N[b][1])} ${r1(c.X(x2))} ${r1(N[b][1])}`; };
  css.push(`@keyframes ${P}-fwd{to{stroke-dashoffset:-44}}@keyframes ${P}-back{to{stroke-dashoffset:44}}`);
  E.forEach(([a, b]) => { s += `<path d="${curve(a, b)}" fill="none" stroke="${EDGE}" stroke-width="4"/>`; });
  E.forEach(([a, b]) => {
    TR_OPT.forEach((v) => {
      if (!TR_LIT[v].includes(a) || !TR_LIT[v].includes(b)) return;
      s += when([v], `<path d="${curve(a, b)}" fill="none" stroke="${tint(GOLD, 0.35)}" stroke-width="10" stroke-linecap="round"/><path class="${P}-mv" style="animation:${P}-${v === 'carc' ? 'fwd' : 'back'} 1.4s linear infinite" d="${curve(a, b)}" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 18"/>`, ` data-link="${a}-${b}"`);
    });
  });
  E.forEach(([a, b, k]) => { if (!k) return; const x = a === 'l04' ? 532 : 549; const y = a === 'l05' && b === 'mince' ? (N[a][1] + N[b][1]) / 2 + 10 : N[a][1] - 18; s += (b === 'mince' && a === 'l05' ? rect(c, x - 48, y - 32, 96, 44, { fill: DEEP, stroke: EDGE, sw: 2, r: 22 }) : '') + mid(c, x, y, t.kg(k), a === 'l04' ? 84 : 112, { fill: COL[b], weight: 500 }); });
  const shape = (id, on) => {
    const [x, cy, w, h] = N[id]; const y = cy - h / 2; const col = on ? COL[id] : C.fg35; const bg = on ? tint(COL[id], 0.16) : 'none'; let g = '';
    const under = rect(c, x, y, w, h, { fill: '#000', stroke: 'none', r: 8 });
    if (id[0] === 'l') g = under + poly(c, [[x + 18, y], [x + w, y], [x + w, y + h], [x + 18, y + h], [x, y + h - 22], [x, y + 22]], bg, col, on ? 4 : 2) + circle(c, x + 18, cy, 6, { stroke: col, sw: 3 }); // a tag
    else if (id === 'cuts' || id === 'mince') g = under + poly(c, [[x, y], [x + w, y], [x + w - 10, y + h], [x + 10, y + h]], bg, col, on ? 4 : 2); // a tray
    else g = under + rect(c, x, y, w, h, { fill: bg, stroke: col, sw: on ? 4 : 2, r: id[0] === 's' ? 37 : 6 });
    const L = t.nodes[id]; const lh = 38; const y1 = cy + 10 - ((L.length - 1) * lh) / 2;
    L.forEach((l, i) => { const o = { fill: on ? (i ? C.fg70 : C.fg) : C.fg55, weight: i ? 300 : 500 }; g += id[0] === 's' ? mid(c, x + w / 2, y1 + i * lh, l, w - 8, o) : one(c, x + (id[0] === 'l' ? 38 : 20), y1 + i * lh, l, w - (id[0] === 'l' ? 40 : 24), o); });
    return g;
  };
  Object.keys(N).forEach((id) => { s += shape(id, false); const l = lit(id); if (l.length) s += when(l, shape(id, true), ` data-node="${id}"`); });
  // where the question starts
  [['label', 'm1'], ['note', 'c2'], ['carc', 'l05']].forEach(([v, id]) => { const [x, cy, w, h] = N[id]; s += when([v], mv(P, `${P}-beat 1.6s ease-in-out infinite`, rect(c, x - 8, cy - h / 2 - 8, w + 16, h + 16, { fill: 'none', stroke: GOLD, sw: 5, r: 14 }))); });
  // the answer, in counts
  s += panel(c, 80, 912, 1040, 212);
  TR_OPT.forEach((v) => {
    const n = TR_COUNT[v];
    s += when([v], one(c, 104, 960, t.ask[v], 980, { size: 32, fill: GOLD, weight: 500 }) + n.map((k, i) => { const x = 210 + i * 260; return mid(c, x, 1046, fig(c, k), 200, { size: 64, font: 'serif', fill: C.fg }) + mid(c, x, 1094, t.counts[v][i], 256, { fill: C.fg70 }); }).join(''), ` data-counts="${n.join(',')}"`);
  });
  return s + foot(c, t, 1180) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. what the lambs can give ────────────────────────────────────────────
const lamb = (c, x, y, col, on) => { const f = on ? col : 'none'; const o = { fill: f, stroke: on ? col : C.fg35, sw: 2 }; return rect(c, x + 2, y + 8, 27, 18, { ...o, r: 9 }) + circle(c, x + 31, y + 9, 6, o) + [7, 23].map((d) => seg(c, x + d, y + 27, x + d, y + 36, on ? col : C.fg35, 3)).join(''); };
export function commandes(t, rtl, v0 = ORD_DEF) {
  const c = ctx(rtl); const P = 'bco'; const H = 1382; const css = [base(P)]; const VS = span(ORD_MIN, ORD_MAX);
  const at = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  // one class for "from k lambs on", one for "below k lambs"
  const from = (k, inner) => { if (k <= ORD_MIN) return inner; css.push(`${VS.filter((v) => v >= k).map((v) => `div[data-v="${v}"]>svg .${P}-u${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-u${k}" opacity="${v0 >= k ? 1 : 0}">${inner}</g>`; };
  const below = (k, inner) => { if (k <= ORD_MIN) return ''; css.push(`${VS.filter((v) => v < k).map((v) => `div[data-v="${v}"]>svg .${P}-b${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-b${k}" opacity="${v0 < k ? 1 : 0}">${inner}</g>`; };
  const COLS = [SAGE, COPPER, STEEL, BONE];
  let s = top(c, t, H) + panel(c, 80, 206, 1040, 156) + one(c, 104, 254, t.lambs, 700, { size: 30, fill: C.fg, weight: 500 });
  span(1, ORD_MAX).forEach((i) => { const x = 104 + (i - 1) * 41.5; s += lamb(c, x, 292, GOLD, false) + from(i, lamb(c, x, 292, GOLD, true)); });
  VS.forEach((v) => { s += at(v, end(c, 1096, 262, fig(c, v), 120, { size: 52, font: 'serif', fill: GOLD })); });
  ORD.forEach((r, j) => {
    const [k, per, ask] = r; const y = 380 + j * 162; const col = COLS[j];
    s += panel(c, 80, y, 1040, 148) + one(c, 104, y + 42, t.cut[k], 230, { size: 32, fill: col, weight: 500 }) + one(c, 340, y + 42, t.asked(ask, k), 220, { fill: C.fg }) + one(c, 104, y + 128, t.per(per), 300, { fill: C.fg55 });
    for (let i = 0; i < ask; i += 1) {
      const x = 104 + i * 24.8; const need = Math.ceil((i + 1) / per);
      const peg = (on) => rect(c, x, y + 58, 19, 34, { fill: on ? col : 'none', stroke: on ? col : ALERT, sw: 2, r: 4, dash: on ? '' : '4 3' });
      s += below(need, peg(false)) + from(need, peg(true));
    }
    VS.forEach((v) => { const q = ordRow(r, v); s += at(v, end(c, 1096, y + 42, t.got(q.ok, q.wait, k), 500, { fill: q.wait ? ALERT : col, weight: 500 }) + end(c, 1096, y + 128, t.free(q.free), 420, { fill: q.free ? C.fg : C.fg35 }), ` data-cut="${k}" data-ok="${q.ok}" data-wait="${q.wait}" data-free="${q.free}"`); });
  });
  const y = 1030; s += panel(c, 80, y, 1040, 222); const CX = [253, 600, 947];
  t.counts.forEach((l, i) => { s += mid(c, CX[i], y + 132, l, 330, { fill: C.fg70 }); });
  s += mid(c, CX[0], y + 88, fig(c, ORD_ASK), 200, { size: 62, font: 'serif', fill: C.fg });
  VS.forEach((v) => { const q = ordSum(v); s += at(v, mid(c, CX[1], y + 88, fig(c, q.ok), 200, { size: 62, font: 'serif', fill: SAGE }) + mid(c, CX[2], y + 88, fig(c, q.wait), 200, { size: 62, font: 'serif', fill: q.wait ? ALERT : C.fg35 }) + mid(c, 600, y + 190, t.state(v), 1000, { size: 30, fill: q.wait ? GOLD : SAGE, weight: 500 }), ` data-sum="${q.ok},${q.wait},${q.free}"`); });
  return s + foot(c, t, 1308) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function balanceControls(locale) {
  const w = words(locale).balance;
  return { type: 'range', label: w.label, min: BAL.min, max: BAL.max, step: 1, default: BAL.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function traceControls(locale) {
  const w = words(locale).trace;
  return { type: 'choice', label: w.label, default: TR_DEF, options: TR_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function commandesControls(locale) {
  const w = words(locale).commandes;
  return { type: 'range', label: w.label, min: ORD_MIN, max: ORD_MAX, step: 1, default: ORD_DEF, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
