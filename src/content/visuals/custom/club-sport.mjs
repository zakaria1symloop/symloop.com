// Bespoke animated figures for the 2027 post "Logiciel club de sport" (teams, call-ups, matches, pitches, files).
//  coverArt():    the cover; a pitch seen from above on match morning, seven places and two of them empty.
//  convocation(): reader-driven choice (data-choice: groupe, appli): a changing room with sixteen hooks, one per player.
//  minutes():     reader-driven range (data-v, 0 to 40 by 10): the mown stripes of a small pitch measure minutes played;
//                 the ribbon of 420 minutes never changes length.
//  terrains():    reader-driven toggles (data-t-demi, -salle, -tard): a club seen from above on a Wednesday, three teams,
//                 the ones refused wait outside the gate.
//  saison():      reader-driven range (data-v, 1 to 4): a pool whose lanes are age groups and columns are seasons; the
//                 swimmers change lane, the file follows as four kickboards.
//  dossier():     reader-driven choice (data-choice: coach, bureau, parent): the same sticker album read by three people,
//                 and the bus that leaves with the players who are ready.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 29 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, CV, CV_OPT, CV_DEF, HOOKS, known, MN, starter, TOTAL, sumText,
  TR_OPT, TR_DEF, TR_COMBOS, trKey, place, refused, SA, SWIM, lane, LANES, visits, DO, FILE, DO_OPT, DO_DEF,
} from './club-sport-strings.mjs';

export const STRINGS = DRAWN;

const GRASS = '#2C7A4B';
const GRASS2 = '#256B41';
const CHALK = '#F4F7EC';
const INK = '#17211B';
const SUN = '#F6C444';
const CORAL = '#F0674A';
const SKY = '#78C6EE';
const MINT = '#8FE0A8';
const WOOD = '#5B3B26';
const WOOD2 = '#6E4930';
const POOL = '#0F6E95';
const PAPER = '#F5EEDC';
const SKIN = ['#E3B892', '#C98F66', '#EBC9A6', '#B87B54'];
const HAIR = ['#2A1C14', '#4A2E1C', '#1D1512', '#5E3A22'];

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '\u2066' + x + '\u2069';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0, extra = '') => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${extra}/>`;
const trail = (c, p, col, w, dash = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const oval = (c, x, y, rx, ry, fill, stroke = 'none', w = 0) => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__clubOver (used by a check script only)
const room = (str) => String(str).replace(/[\u2066\u2069\u064B-\u0652]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__clubOver) globalThis.__clubOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 30); return say(c, x, y, str, { size: 30, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 31, fill: SUN });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 33, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 30, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-go{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };

const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 6) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x + s, y - s, x - s, y + s, col, w);
// a plain team shirt, no crest; s is its half width
const SHIRT = [[-0.3, -0.92], [-0.14, -0.78], [0.14, -0.78], [0.3, -0.92], [1, -0.56], [0.8, -0.02], [0.54, -0.16], [0.54, 0.95], [-0.54, 0.95], [-0.54, -0.16], [-0.8, -0.02], [-1, -0.56]];
const shirt = (c, x, y, s, fill, stroke = 'none', w = 0, dash = '') => poly(c, SHIRT.map(([a, b]) => [x + a * s, y + b * s]), fill, stroke, w, dash ? ` stroke-dasharray="${dash}"` : '');
const ball = (c, x, y, r) => circle(c, x, y, r, { fill: CHALK, stroke: INK, sw: 2 }) + poly(c, [0, 1, 2, 3, 4].map((i) => [x + Math.sin(i * 1.2566) * r * 0.45, y - Math.cos(i * 1.2566) * r * 0.45]), INK);
// a child seen from the front down to the chest, neutral; k is the scale
const bust = (c, x, y, k, i, col) => (i % 2 ? oval(c, x, y + 4 * k, 43 * k, 47 * k, HAIR[i % 4]) : '')
  + `<path d="M ${r1(c.X(x) - 58 * k)} ${r1(y + 96 * k)} q ${r1(2 * k)} ${r1(-56 * k)} ${r1(40 * k)} ${r1(-60 * k)} l ${r1(36 * k)} 0 q ${r1(38 * k)} ${r1(4 * k)} ${r1(40 * k)} ${r1(60 * k)} Z" fill="${col}"/>`
  + rect(c, x - 13 * k, y + 20 * k, 26 * k, 26 * k, { fill: SKIN[i % 4], stroke: 'none', r: 8 * k }) + circle(c, x, y, 34 * k, { fill: SKIN[i % 4] })
  + `<path d="M ${r1(c.X(x) - 36 * k)} ${r1(y - 4 * k)} a ${r1(36 * k)} ${r1(36 * k)} 0 0 1 ${r1(72 * k)} 0 q ${r1(-36 * k)} ${r1(-22 * k)} ${r1(-72 * k)} 0 Z" fill="${HAIR[i % 4]}"/>`
  + circle(c, x - 12 * k, y + 4 * k, 3.6 * k, { fill: INK }) + circle(c, x + 12 * k, y + 4 * k, 3.6 * k, { fill: INK })
  + `<path d="M ${r1(c.X(x) - 10 * k)} ${r1(y + 15 * k)} q ${r1(10 * k)} ${r1(9 * k)} ${r1(20 * k)} 0" fill="none" stroke="${INK}" stroke-width="${r1(3 * k)}" stroke-linecap="round"/>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cs0'; const H = 670; const css = `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + rect(c, 0, 0, 1200, H, { fill: '#0C1A12', stroke: 'none' });
  // the pitch, seen from above, running off the page
  s += rect(c, 640, 0, 560, H, { fill: GRASS, stroke: 'none' });
  for (let i = 0; i < 4; i += 1) s += rect(c, 640, 84 + i * 168, 560, 84, { fill: GRASS2, stroke: 'none' });
  const L = tint(CHALK, 0.75);
  s += seg(c, 676, 40, 676, H, L, 5) + seg(c, 676, 40, 1200, 40, L, 5) + rect(c, 836, 40, 270, 96, { stroke: L, sw: 5 }) + seg(c, 676, 460, 1200, 460, L, 5) + circle(c, 971, 460, 96, { stroke: L, sw: 5 });
  const at = [[971, 92, 1], [800, 226, 0], [1120, 226, 1], [971, 306, 1], [780, 418, 1], [1146, 430, 1], [971, 534, 0]];
  at.forEach(([x, y, on], i) => {
    if (on) s += oval(c, x, y + 50, 40, 9, 'rgba(0,0,0,0.25)') + shirt(c, x, y, 48, SUN, INK, 2) + mid(c, x, y + 18, fig(c, [1, 4, 5, 6, 8, 11, 9][i]), 60, { size: 36, fill: INK, weight: 600 });
    else s += shirt(c, x, y, 48, 'rgba(0,0,0,0.18)', CHALK, 4, '9 9') + mid(c, x, y + 20, rtl ? '؟' : '?', 60, { size: 46, fill: CHALK, weight: 600 }) + mv(P, `${P}-b 2.6s ease-in-out infinite`, shirt(c, x, y, 60, 'none', CORAL, 5));
  });
  s += ball(c, 1072, 574, 17);
  s += one(c, 80, 92, t.eyebrow, 540, { fill: SUN });
  t.title.forEach((l, i) => { s += one(c, 80, 218 + i * 98, l, 545, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += one(c, 80, 400 + i * 45, l, 545, { size: 32, fill: 'rgba(255,255,255,0.8)' }); });
  s += one(c, 80, 606, 'symloop.com', 300, { fill: C.fg55 });
  s += rect(c, 690, 606, 300, 48, { fill: INK, stroke: 'none', r: 24 }) + mid(c, 840, 640, t.hole, 280, { size: 30, fill: SUN, weight: 500 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. sixteen hooks on a Thursday evening ────────────────────────────────
export function convocation(t, rtl, k0 = CV_DEF) {
  const c = ctx(rtl); const P = 'csv'; const H = 1420; const css = [base(P)]; const only = picker(P, css, k0);
  const COL = { y: MINT, n: '#B9A79A', h: SUN, u: 'none' };
  let s = top(c, t, H);
  // what arrives on the phone
  s += rect(c, 80, 166, 1040, 306, { fill: '#121B16', stroke: 'none', r: 22 });
  const useful = [3, 11, 18, 27, 34, 40, 52]; let wall = one(c, 112, 220, t.top.groupe, 980, { size: 36, fill: C.fg, weight: 500 });
  for (let i = 0; i < CV.messages; i += 1) { const u = useful.indexOf(i); const x = 112 + (i % 15) * 65.6; const y = 246 + Math.floor(i / 15) * 52; const col = i === 40 ? CORAL : u >= 0 ? MINT : '#38463D'; wall += rect(c, x, y, 54, 34, { fill: col, stroke: 'none', r: 10 }) + poly(c, [[x + 8, y + 30], [x + 22, y + 32], [x + 8, y + 43]], col) + (u >= 0 ? '' : seg(c, x + 11, y + 13, x + 42, y + 13, '#5E7166', 4) + seg(c, x + 11, y + 23, x + 31, y + 23, '#5E7166', 4)); }
  s += only('groupe', wall);
  let card = one(c, 112, 220, t.top.appli, 980, { size: 36, fill: C.fg, weight: 500 }) + rect(c, 112, 248, 976, 196, { fill: PAPER, stroke: 'none', r: 18 }) + one(c, 144, 306, t.card[0], 420, { size: 40, fill: INK, weight: 600 }) + one(c, 144, 354, t.card[1], 420, { size: 32, fill: '#4C584F' }) + one(c, 144, 416, t.close, 460, { size: 31, fill: '#A23B22', weight: 500 });
  t.btn.forEach((b, i) => { card += rect(c, 640 + i * 146, 292, 132, 92, { fill: [MINT, '#D8CDB6', SUN][i], stroke: 'none', r: 16 }) + mid(c, 706 + i * 146, 349, b, 128, { size: 32, fill: INK, weight: 600 }); });
  css.push(`@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`);
  s += only('appli', card + mv(P, `${P}-b 2.4s ease-in-out infinite`, rect(c, 633, 285, 146, 106, { stroke: '#1F7A45', sw: 5, r: 21 })));
  // the wooden wall and its hooks
  const WY = 496; s += rect(c, 80, WY, 1040, 560, { fill: WOOD, stroke: 'none', r: 10 });
  for (let i = 1; i < 8; i += 1) s += seg(c, 80 + i * 130, WY + 4, 80 + i * 130, WY + 556, '#4B2F1E', 4);
  [0, 1].forEach((r) => { s += rect(c, 80, WY + 26 + r * 262, 1040, 22, { fill: WOOD2, stroke: 'none' }); });
  const spot = (i) => [145 + (i % 8) * 130, WY + 158 + Math.floor(i / 8) * 262];
  for (let i = 0; i < CV.called; i += 1) { const [x, y] = spot(i); s += `<path d="M ${r1(c.X(x))} ${y - 112} v 26 q 0 14 12 14" fill="none" stroke="#D8C6A2" stroke-width="6" stroke-linecap="round"/>`; }
  CV_OPT.forEach((k) => {
    let q = '';
    HOOKS[k].forEach((h, i) => {
      const [x, y] = spot(i);
      if (h === 'u') q += shirt(c, x, y, 54, 'rgba(0,0,0,0.16)', '#E9D9B8', 4, '8 9') + mid(c, x, y + 26, rtl ? '؟' : '?', 60, { size: 50, fill: '#E9D9B8', weight: 500 });
      else {
        q += shirt(c, x, y, 54, COL[h], INK, 2) + mid(c, x, y + 20, fig(c, i + 1), 60, { size: 38, fill: h === 'n' ? '#6F6056' : INK, weight: 600 });
        const by = y + 74; q += circle(c, x, by, 21, { fill: h === 'y' ? '#1F7A45' : h === 'n' ? '#7A3322' : '#8A6300', stroke: CHALK, sw: 3 }) + (h === 'y' ? tick(c, x, by, 9, CHALK, 5) : h === 'n' ? cross(c, x, by, 7, CHALK, 5) : seg(c, x - 9, by, x + 9, by, CHALK, 6) + seg(c, x, by - 9, x, by + 9, CHALK, 6));
      }
    });
    s += only(k, q, ` data-known="${known(k)}"`);
  });
  // the bench and the reserve
  const BY = 1108; s += rect(c, 80, BY + 78, 460, 18, { fill: '#C79A5E', stroke: 'none', r: 6 }) + [120, 480].map((x) => rect(c, x, BY + 96, 16, 34, { fill: '#8D6A3E', stroke: 'none' })).join('');
  CV_OPT.forEach((k) => {
    const on = CV[k].reserve > 0; let q = '';
    [[170, 0], [290, 3]].forEach(([x, i], j) => { q += `<g${on ? '' : ' opacity="0.55"'}>${bust(c, x, BY + 14, 0.68, i, on ? MINT : '#7B8A80')}</g>` + (on ? circle(c, x + 44, BY - 2, 15, { fill: '#1F7A45', stroke: CHALK, sw: 3 }) + tick(c, x + 44, BY - 2, 7, CHALK, 4) : ''); if (j === 1) q += ''; });
    q += one(c, 80, BY + 170, t.reserve[k], 520, { size: 32, fill: on ? MINT : '#E3C39B', weight: 500 });
    q += one(c, 660, BY + 104, rtl ? iso(`${known(k)} / ${CV.called}`) : `${known(k)} / ${CV.called}`, 440, { size: 118, font: 'serif', fill: on ? MINT : CORAL });
    s += only(k, q);
    let lx = 660; const list = Object.entries(t.legend).map(([h, w]) => [h, w[k] || w, HOOKS[k].filter((z) => z === h).length]).filter((z) => z[2]);
    s += only(k, list.map(([h, w, n]) => { const lab = `${fig(c, n)} ${w}`; const g = one(c, lx, BY + 170, lab, 330, { size: 32, fill: h === 'y' ? MINT : h === 'h' ? SUN : h === 'n' ? '#D6C3B4' : C.fg }); lx += room(lab) * (rtl ? 18 : 13.5) + (rtl ? 14 : 18); return g; }).join(''));
  });
  s += one(c, 660, BY - 4, t.count, 440, { size: 32, fill: C.fg70 });
  return s + foot(c, t, 1340) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. the mown stripes measure the minutes ───────────────────────────────
export function minutes(t, rtl, v0 = MN.def) {
  const c = ctx(rtl); const P = 'csm'; const H = 1360; const css = [base(P)]; const vs = span(MN.min, MN.max, MN.step); const sg = rtl ? -1 : 1;
  const at = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  const X0 = 150; const SW = 97; const Y0 = 910; const U = 10.4; const Y = (m) => Y0 - m * U; const TOP = 196;
  const kind = (i) => (i === 0 ? 'k' : i <= MN.starters ? 's' : 'b'); const mins = (i, v) => ({ k: MN.match, s: starter(v), b: v }[kind(i)]); const COL = { k: SKY, s: MINT, b: SUN };
  s += rect(c, X0, TOP, SW * 10, Y0 - TOP, { fill: GRASS, stroke: 'none' });
  for (let i = 0; i < 10; i += 2) s += rect(c, X0 + i * SW, TOP, SW, Y0 - TOP, { fill: GRASS2, stroke: 'none' });
  // the played part of every stripe slides behind a window shaped like the pitch
  s += `<defs><clipPath id="${P}-c"><rect x="${c.RX(X0, SW * 10)}" y="${TOP}" width="${SW * 10}" height="${Y0 - TOP}"/></clipPath></defs><g clip-path="url(#${P}-c)">`;
  const slide = (k, inner) => `<g class="${P}-go ${P}-g${k}" transform="translate(0 ${r1((MN.match - mins({ k: 0, s: 1, b: 9 }[k], v0)) * U)})">${inner}</g>`;
  ['k', 's', 'b'].forEach((k) => { s += slide(k, span(0, 9).filter((i) => kind(i) === k).map((i) => rect(c, X0 + i * SW + 6, Y(60), SW - 12, 60 * U + 10, { fill: tint(COL[k], 0.78), stroke: 'none' })).join('')); });
  s += '</g>';
  const L = tint(CHALK, 0.8);
  s += rect(c, X0, TOP, SW * 10, Y0 - TOP, { stroke: L, sw: 5 }) + seg(c, X0, Y(30), X0 + SW * 10, Y(30), L, 4) + circle(c, X0 + SW * 5, Y(30), 104, { stroke: L, sw: 4 });
  [0, 15, 30, 45, 60].forEach((m) => { s += end(c, X0 - 16, Y(m) + 11, fig(c, m), 60, { size: 31, fill: C.fg70 }) + (m % 30 ? seg(c, X0, Y(m), X0 + SW * 10, Y(m), tint(CHALK, 0.28), 2, ' stroke-dasharray="4 12"') : ''); });
  css.push(`.${P}-go{transition:transform .8s cubic-bezier(.3,.8,.3,1)}`);
  vs.forEach((v) => ['k', 's', 'b'].forEach((k, j) => css.push(`div[data-v="${v}"]>svg .${P}-g${k}{transform:translate(0px,${r1((MN.match - mins([0, 1, 9][j], v)) * U)}px)}`)));
  ['k', 's', 'b'].forEach((k) => { s += slide(k, span(0, 9).filter((i) => kind(i) === k).map((i) => { const x = X0 + (i + 0.5) * SW; return shirt(c, x, Y(60) - 2, 37, COL[k], INK, 3) + mid(c, x, Y(60) + 11, fig(c, i + 1), 50, { size: 30, fill: INK, weight: 600 }); }).join('')); });
  // minutes written in the stripe, or above the shirt when the stripe is too short
  vs.forEach((v) => { s += at(v, span(0, 9).map((i) => { const m = mins(i, v); return mid(c, X0 + (i + 0.5) * SW, m >= 20 ? Y(m) + 92 : Y(m) - 48, fig(c, m), 80, { size: 40, font: 'serif', fill: m >= 20 ? INK : CHALK, weight: 600 }); }).join('')); });
  // the bench under the pitch
  s += [[0, 1, 'k', 0], [1, 6, 's', 1], [7, 3, 'b', 2]].map(([a, n, k, w]) => { const x1 = X0 + a * SW + 8; const x2 = X0 + (a + n) * SW - 8; return trail(c, [[x1, 954], [x1, 970], [x2, 970], [x2, 954]], COL[k], 4) + (k === 'k' ? mid(c, X0 + SW * 0.5 - 14, 1012, t.who[w], 150, { size: 31, fill: COL[k], weight: 500 }) : mid(c, (x1 + x2) / 2, 1012, t.who[w], 300, { size: 31, fill: COL[k], weight: 500 })); }).join('');
  // the ribbon: ten pieces, the same length whatever the choice
  const RY = 1084; const UW = 1040 / TOTAL; s += one(c, 80, RY - 14, t.total, 1040, { size: 32, fill: C.fg });
  vs.forEach((v) => { let x = 80; let q = ''; span(0, 9).forEach((i) => { const w = mins(i, v) * UW; if (w > 0) q += rect(c, x + 1.5, RY + 6, w - 3, 58, { fill: COL[kind(i)], stroke: 'none', r: 5 }) + (w > 40 ? mid(c, x + w / 2, RY + 46, fig(c, mins(i, v)), w + 14, { size: 30, fill: INK, weight: 600 }) : ''); x += w; }); q += mid(c, 600, RY + 142, rtl ? iso(sumText(v)) : sumText(v), 1040, { size: 58, font: 'serif', fill: C.fg }); s += at(v, q, ` data-sum="${MN.match + MN.starters * starter(v) + MN.subs * v}"`); });
  css.push(`@keyframes ${P}-r{0%{transform:translateX(0);opacity:0}10%,90%{opacity:.5}100%{transform:translateX(${sg * 1000}px);opacity:0}}`);
  s += mv(P, `${P}-r 5s linear infinite`, rect(c, 80, RY + 6, 40, 58, { fill: '#FFFFFF', stroke: 'none', r: 5 }));
  return s + foot(c, t, 1288) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. a club seen from above, on a Wednesday ─────────────────────────────
export function terrains(t, rtl, s0 = TR_DEF) {
  const c = ctx(rtl); const P = 'cst'; const H = 1240; const css = [base(P)]; const COL = { a: SUN, b: SKY, c: CORAL };
  const state = (m, inner, extra = '') => { const k = trKey(m); css.push(`div${TR_OPT.map((o) => (m[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${P}-s${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-s${k}"${extra} opacity="${k === trKey(s0) ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  // the land around: warm ground, a path, trees
  s += rect(c, 80, 164, 1040, 854, { fill: '#D9C9A3', stroke: 'none', r: 14 }) + rect(c, 806, 164, 30, 854, { fill: '#EADFC2', stroke: 'none' });
  const PX = 104; const PW = 682; const PH = 330; const R1 = 234; const R2 = 664;
  const pitch = (y) => { let g = rect(c, PX, y, PW, PH, { fill: GRASS, stroke: 'none' }); for (let i = 0; i < 6; i += 2) g += rect(c, PX + (i * PW) / 6, y, PW / 6, PH, { fill: GRASS2, stroke: 'none' }); const L = tint(CHALK, 0.8); return g + rect(c, PX + 12, y + 12, PW - 24, PH - 24, { stroke: L, sw: 4 }) + seg(c, PX + PW / 2, y + 12, PX + PW / 2, y + PH - 12, L, 4) + circle(c, PX + PW / 2, y + PH / 2, 52, { stroke: L, sw: 4 }) + rect(c, PX + 12, y + 95, 76, 140, { stroke: L, sw: 4 }) + rect(c, PX + PW - 88, y + 95, 76, 140, { stroke: L, sw: 4 }); };
  s += one(c, PX, R1 - 22, `${t.t1} · ${t.pitch}`, 500, { size: 34, fill: INK, weight: 600 }) + pitch(R1) + one(c, PX, R2 - 22, `${t.t2} · ${t.pitch}`, 500, { size: 34, fill: INK, weight: 600 }) + pitch(R2);
  // the hall, its wooden floor and its roof line
  const HX = 850; const HW = 250; s += one(c, HX, R1 - 22, `${t.t1} · ${t.hall}`, 260, { size: 34, fill: INK, weight: 600 }) + rect(c, HX, R1, HW, PH, { fill: '#C58F56', stroke: '#8A5C30', sw: 6 });
  for (let i = 1; i < 6; i += 1) s += seg(c, HX + 6, R1 + (i * PH) / 6, HX + HW - 6, R1 + (i * PH) / 6, '#B17D47', 2); s += circle(c, HX + HW / 2, R1 + PH / 2, 40, { stroke: tint(CHALK, 0.6), sw: 4 });
  // outside: the gate
  const GY = 664; s += one(c, HX, GY - 22, t.gate, 260, { size: 34, fill: INK, weight: 600 }) + rect(c, HX, GY, HW, PH, { fill: '#C9B78E', stroke: 'none' });
  const fence = Array.from({ length: 11 }, (_, i) => seg(c, HX + 5 + i * 24, GY - 4, HX + 5 + i * 24, GY + 44, '#5E5847', 5)).join('') + seg(c, HX, GY + 6, HX + HW, GY + 6, '#5E5847', 6) + seg(c, HX, GY + 34, HX + HW, GY + 34, '#5E5847', 6);
  s += fence;
  // a team: seven children seen from above and its name
  const KID = [[-46, -28], [0, -36], [46, -26], [-60, 8], [-20, 2], [22, 6], [62, 10]];
  const team = (id, x, y, no = false) => KID.map(([dx, dy], i) => circle(c, x + dx, y + dy - 22, 13, { fill: COL[id], stroke: INK, sw: 2.5 }) + circle(c, x + dx, y + dy - 22, 6, { fill: HAIR[i % 4] })).join('') + rect(c, x - 102, y + 16, 204, 46, { fill: no ? '#7A2616' : INK, stroke: COL[id], sw: 3, r: 23 }) + mid(c, x, y + 49, t.team[id], 196, { size: 31, fill: no ? CHALK : COL[id], weight: 600 });
  const AT = { full: [PX + PW / 2, R1 + PH / 2], half1: [PX + PW * 0.25 + 10, R1 + PH / 2], half2: [PX + PW * 0.75 - 10, R1 + PH / 2], hall: [HX + HW / 2, R1 + PH / 2], late: [PX + PW / 2, R2 + PH / 2] };
  css.push(`@keyframes ${P}-j{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`);
  const free = (x, y, str, w) => rect(c, x - w / 2, y - 30, w, 58, { fill: 'rgba(23,33,27,0.72)', stroke: 'none', r: 29 }) + mid(c, x, y + 10, str, w - 16, { size: 31, fill: CHALK });
  TR_COMBOS.forEach((m) => {
    const p = place(m); const out = refused(m); let q = ''; let gi = 0; const halves = Object.values(p).filter((x) => x.startsWith('half'));
    if (m.demi) q += seg(c, PX + PW / 2, R1 + 6, PX + PW / 2, R1 + PH - 6, SUN, 9, ' stroke-dasharray="4 20"');
    Object.entries(p).forEach(([id, where]) => {
      if (where === 'refused') { const y = out === 1 ? GY + 196 : GY + 122 + gi * 143; gi += 1; q += mv(P, `${P}-j 1.6s ease-in-out ${gi * 0.4}s infinite`, team(id, HX + HW / 2, y, true), ''); }
      else { const [x, y] = AT[where]; q += team(id, x, y); }
    });
    if (halves.length === 1) q += free(AT.half2[0], AT.half2[1], t.idle, 170);
    if (!m.salle) q += free(HX + HW / 2, R1 + PH / 2, t.idle, 150);
    if (!m.tard) q += free(PX + PW / 2, R2 + PH / 2, out ? t.empty : t.idle, out ? 440 : 170);
    if (!out) q += mid(c, HX + HW / 2, GY + 190, t.nobody, 246, { size: 31, fill: '#4A4331' });
    if (out) q += mv(P, `${P}-b 1.8s ease-in-out infinite`, rect(c, HX - 5, GY - 9, HW + 10, PH + 14, { stroke: CORAL, sw: 6, r: 8 }));
    q += rect(c, 80, 1038, 1040, 78, { fill: out ? '#3A1710' : '#12301E', stroke: out ? CORAL : MINT, sw: 3, r: 14 }) + mid(c, 600, 1090, t.res[out], 1000, { size: 40, fill: out ? '#FFC1AE' : MINT, weight: 500 });
    s += state(m, q, ` data-refused="${out}"`);
  });
  return s + foot(c, t, 1168) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. a pool, three lanes, four seasons ──────────────────────────────────
export function saison(t, rtl, v0 = SA.def) {
  const c = ctx(rtl); const P = 'css'; const H = 1316; const css = [base(P)]; const sg = rtl ? -1 : 1; const vs = span(SA.min, SA.max); const COL = { ryma: CORAL, lina: SUN, adam: MINT };
  const at = (v, inner, extra = '') => { css.push(`div[data-v="${v}"]>svg .${P}-n${v}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-n${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`; };
  let s = top(c, t, H);
  const X0 = 236; const CW = 221; const LY = 236; const LH = 178; const X = (i) => X0 + (i - 0.5) * CW; const OFF = { ryma: -52, lina: 2, adam: 56 };
  const yOf = (sw, i) => LY + (2 - lane(sw.born, i)) * LH + LH / 2 + OFF[sw.id];
  // the water, the ropes, the starting blocks: the oldest group on top, one climbs with the years
  s += rect(c, 80, LY, 1040, LH * 3, { fill: POOL, stroke: 'none', r: 8 });
  for (let i = 0; i < 9; i += 1) s += `<path d="M ${r1(c.X(260 + (i * 97) % 800))} ${LY + 34 + i * 56} q 14 -10 28 0 t 28 0" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="4" stroke-linecap="round"/>`;
  vs.forEach((v) => { s += at(v, rect(c, X0 + (v - 1) * CW + 3, LY, CW - 6, LH * 3, { fill: 'rgba(255,255,255,0.13)', stroke: 'none' }) + rect(c, X0 + (v - 1) * CW + 10, LY - 58, CW - 20, 48, { fill: SUN, stroke: 'none', r: 24 }) + mid(c, X(v), LY - 24, rtl ? iso(SA.seasons[v - 1]) : SA.seasons[v - 1], 200, { size: 32, fill: INK, weight: 600 })); });
  SA.seasons.forEach((x, i) => { css.push(`div[data-v]>svg .${P}-o${i + 1}{opacity:1}`, `div[data-v="${i + 1}"]>svg .${P}-o${i + 1}{opacity:0}`); s += `<g class="${P}-f ${P}-o${i + 1}" opacity="${i + 1 === v0 ? 0 : 1}">${mid(c, X(i + 1), LY - 24, rtl ? iso(x) : x, 200, { size: 32, fill: C.fg70 })}</g>`; });
  [1, 2].forEach((i) => { const y = LY + i * LH; s += trail(c, [[X0, y], [1116, y]], CHALK, 12, '2 26') + trail(c, [[X0 + 13, y], [1116, y]], CORAL, 12, '2 26'); });
  LANES.forEach((g, i) => { const y = LY + (2 - i) * LH; s += rect(c, 80, y + 10, 148, LH - 20, { fill: '#DCE7EA', stroke: 'none', r: 10 }) + mid(c, 154, y + LH / 2 + 2, rtl ? iso(g) : g, 146, { size: 42, font: 'serif', fill: '#0B3E55', weight: 600 }) + mid(c, 154, y + LH / 2 + 44, Array.isArray(t.years) ? t.years[i] : t.years, 120, { size: 30, fill: '#0B3E55' }); });
  SWIM.forEach((sw) => { s += trail(c, vs.map((i) => [X(i) + 50, yOf(sw, i)]), tint(COL[sw.id], sw.id === 'lina' ? 0.6 : 0.32), 4, '3 12'); });
  css.push(`.${P}-go{transition:transform 1s cubic-bezier(.35,.7,.3,1)}@keyframes ${P}-w{0%,100%{transform:translateX(0)}50%{transform:translateX(${sg * 7}px)}}`);
  SWIM.forEach((sw) => {
    const x0 = X(1) + 68; const y0 = yOf(sw, 1); const col = COL[sw.id]; vs.forEach((v) => css.push(`div[data-v="${v}"]>svg .${P}-m${sw.id}{transform:translate(${sg * (v - 1) * CW}px,${yOf(sw, v) - y0}px)}`));
    const big = sw.id === 'lina'; const k = big ? 1.1 : 0.95;
    const body = oval(c, x0 - 34 * k, y0, 30 * k, 11 * k, SKIN[1]) + trail(c, [[x0 - 6 * k, y0 - 10 * k], [x0 + 14 * k, y0 - 24 * k], [x0 + 34 * k, y0 - 16 * k]], SKIN[1], 8 * k) + trail(c, [[x0 - 10 * k, y0 + 10 * k], [x0 - 26 * k, y0 + 20 * k]], SKIN[1], 8 * k) + circle(c, x0, y0, 17 * k, { fill: col, stroke: INK, sw: 3 }) + trail(c, [[x0 - 68 * k, y0 - 6], [x0 - 84 * k, y0 - 9]], CHALK, 4) + trail(c, [[x0 - 68 * k, y0 + 6], [x0 - 84 * k, y0 + 9]], CHALK, 4);
    s += `<g class="${P}-go ${P}-m${sw.id}" transform="translate(${sg * (v0 - 1) * CW} ${yOf(sw, v0) - y0})">${mv(P, `${P}-w 1.9s ease-in-out ${(sw.born - 2014) * 0.4}s infinite`, body, '')}${end(c, x0 - 84 * k - 10, y0 + 10, t.names[sw.id], 110, { size: big ? 33 : 30, fill: col, weight: big ? 600 : 400 })}</g>`;
  });
  // the file: four kickboards, one per season
  const FY = 806; s += one(c, 80, FY + 20, t.file, 700, { size: 38, font: 'serif', fill: SUN });
  const bx = (i) => 80 + i * 264; const board = (i, on) => { const x = bx(i); const w = 248; const g = `<path d="M ${r1(c.X(x))} ${FY + 230} v -110 q 0 -76 ${(rtl ? -1 : 1) * 76} -76 h ${(rtl ? -1 : 1) * (w - 152)} q ${(rtl ? -1 : 1) * 76} 0 ${(rtl ? -1 : 1) * 76} 76 v 110 Z" fill="${on ? '#0F4C66' : 'none'}" stroke="${on ? SUN : 'rgba(255,255,255,0.25)'}" stroke-width="4" stroke-linejoin="round"${on ? '' : ' stroke-dasharray="8 10"'}/>`; const cx = x + w / 2; return g + (on ? mid(c, cx, FY + 126, fig(c, SA.visits[i]), 180, { size: 66, font: 'serif', fill: C.fg }) + mid(c, cx, FY + 168, t.seen, 220, { size: 30, fill: C.fg }) + mid(c, cx, FY + 210, t.coach(SA.coach[i]), 240, { size: 30, fill: SUN }) : ''); };
  span(0, 3).forEach((i) => { s += board(i, false); });
  vs.forEach((v) => { s += at(v, span(0, v - 1).map((i) => board(i, true)).join('') + one(c, 80, FY + 336, fig(c, visits(v)), 230, { size: 104, font: 'serif', fill: SUN }) + one(c, 290, FY + 334, t.sum, 400, { size: 34, fill: C.fg }), ` data-visits="${visits(v)}"`); });
  s += rect(c, 700, FY + 268, 420, 76, { fill: '#12301E', stroke: MINT, sw: 3, r: 14 }) + mid(c, 910, FY + 317, t.typed, 400, { size: 33, fill: MINT, weight: 500 });
  return s + foot(c, t, 1230) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. one album, three readers, and the bus ──────────────────────────────
export function dossier(t, rtl, k0 = DO_DEF) {
  const c = ctx(rtl); const P = 'csd'; const H = 1510; const css = [base(P)]; const only = picker(P, css, k0); const sg = rtl ? -1 : 1;
  let s = top(c, t, H);
  // the open album
  s += rect(c, 80, 166, 1040, 836, { fill: PAPER, stroke: 'none', r: 10 }) + rect(c, 80, 166, 1040, 74, { fill: '#C9422B', stroke: 'none', r: 10 }) + rect(c, 80, 220, 1040, 20, { fill: '#C9422B', stroke: 'none' }) + mid(c, 600, 217, t.match, 980, { size: 38, fill: CHALK, weight: 600 });
  const SW = 240; const SH = 356; const spot = (i) => [104 + (i % 4) * 250.6, 262 + Math.floor(i / 4) * 370];
  DO_OPT.forEach((k) => {
    let q = '';
    DO.kids.forEach((id, i) => {
      const [x, y] = spot(i); const f = FILE[id]; const st = f ? f.st : 'ok'; const hide = k === 'parent' && id !== 'nassim'; const cx = x + SW / 2;
      if (hide) { q += rect(c, x, y, SW, SH, { stroke: '#BBAE8F', sw: 3, r: 10, dash: '9 9' }) + mid(c, cx, y + SH / 2 + 14, '·  ·  ·', 160, { size: 40, fill: '#A89A79' }); return; }
      q += rect(c, x + 4, y + 6, SW, SH, { fill: 'rgba(60,45,20,0.22)', stroke: 'none', r: 10 }) + rect(c, x, y, SW, SH, { fill: '#FFFFFF', stroke: 'none', r: 10 }) + rect(c, x + 10, y + 10, SW - 20, 186, { fill: [GRASS, '#2E86AB', '#D98E2B', '#6D5BA8'][(i + (i > 3 ? 1 : 0)) % 4], stroke: 'none', r: 6 }) + bust(c, cx, y + 88, 1.1, i, CHALK);
      q += mid(c, cx, y + 238, t.names[id], 220, { size: 36, fill: INK, weight: 600 });
      const bad = st === 'no'; const col = bad ? '#B23A1D' : '#1C6B3C';
      if (k === 'coach') q += rect(c, x + 14, y + 262, SW - 28, 76, { fill: bad ? '#FBD8CB' : '#CFEFD8', stroke: 'none', r: 38 }) + mid(c, cx + (bad ? 0 : 18), y + 313, bad ? t.no : t.ok, 200, { size: 36, fill: col, weight: 600 }) + (bad ? '' : tick(c, cx - 58, y + 301, 13, col, 7));
      else {
        const l1 = k === 'parent' ? t.todo[0] : f ? t.doc[f.doc] : t.full; const l2 = k === 'parent' ? t.todo[1] : !f ? '' : f.st === 'soon' ? t.until(f.until) : f.until ? t.ended(f.until) : t.never; const c2 = st === 'soon' ? '#8A5B00' : col;
        q += rect(c, x + 8, y + 256, SW - 16, 90, { fill: bad ? '#FBD8CB' : st === 'soon' ? '#FCE9B4' : '#E3F4E7', stroke: 'none', r: 10 }) + (l2 ? mid(c, cx, y + 294, l1, 222, { size: 31, fill: c2, weight: 600 }) + mid(c, cx, y + 332, l2, 226, { size: 30, fill: c2 }) : mid(c, cx + 16, y + 312, l1, 180, { size: 32, fill: col }) + tick(c, cx - room(l1) * (rtl ? 7.5 : 8.4) - 12, y + 301, 10, col, 6));
      }
    });
    s += only(k, q);
  });
  css.push(`@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-d{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes ${P}-l{to{stroke-dashoffset:${-sg * 84}}}`);
  DO.kids.forEach((id, i) => { if (FILE[id] && FILE[id].st === 'no') { const [x, y] = spot(i); const g = mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, x - 4, y - 4, SW + 8, SH + 8, { stroke: '#E2502D', sw: 6, r: 13 })); s += id === 'nassim' ? g : only('coach', g) + only('bureau', g); } });
  // the bus and the road
  const BY = 1040; const BX = 170; const BW = 860; s += rect(c, 80, BY + 206, 1040, 44, { fill: '#2B302C', stroke: 'none', r: 6 }) + `<g class="${P}-mv" style="animation:${P}-l 1.4s linear infinite" stroke-dasharray="44 40">${`<line x1="${c.X(96)}" y1="${BY + 228}" x2="${c.X(1104)}" y2="${BY + 228}" stroke="${CHALK}" stroke-width="5"/>`}</g>`;
  let bus = rect(c, BX, BY, BW, 182, { fill: SUN, stroke: 'none', r: 26 }) + rect(c, BX, BY + 120, BW, 18, { fill: CHALK, stroke: 'none' }) + rect(c, BX + BW - 92, BY + 26, 74, 84, { fill: '#BFE3F2', stroke: INK, sw: 3, r: 10 }) + circle(c, BX + BW - 14, BY + 152, 11, { fill: '#FFF7D6', stroke: INK, sw: 2 });
  bus += [BX + 150, BX + BW - 170].map((x) => circle(c, x, BY + 184, 40, { fill: INK }) + circle(c, x, BY + 184, 17, { fill: '#C9CFC8' })).join('');
  const wx = (i) => BX + 24 + i * 92;
  DO.kids.forEach((id, i) => { bus += rect(c, wx(i), BY + 26, 80, 80, { fill: '#17303A', stroke: INK, sw: 3, r: 10 }); });
  DO_OPT.forEach((k) => {
    bus += only(k, DO.kids.map((id, i) => { const bad = FILE[id] && FILE[id].st === 'no'; const x = wx(i) + 40; if (k === 'parent' && id !== 'nassim') return ''; return bad ? mid(c, x, BY + 82, rtl ? '؟' : '?', 60, { size: 46, fill: SUN, weight: 600 }) + rect(c, wx(i), BY + 26, 80, 80, { stroke: '#D13F22', sw: 6, r: 10 }) : rect(c, wx(i) + 3, BY + 29, 74, 74, { fill: '#BFE3F2', stroke: 'none', r: 8 }) + circle(c, x, BY + 66, 20, { fill: SKIN[i % 4] }) + `<path d="M ${r1(c.X(x) - 22)} ${BY + 62} a 22 22 0 0 1 44 0 q -22 -13 -44 0 Z" fill="${HAIR[i % 4]}"/>` + `<path d="M ${r1(c.X(x) - 28)} ${BY + 103} q 2 -18 20 -18 h 16 q 18 0 20 18 Z" fill="${CHALK}"/>`; }).join(''));
  });
  s += mv(P, `${P}-d 1.1s ease-in-out infinite`, bus, '');
  DO_OPT.forEach((k) => { s += only(k, mid(c, 600, BY + 318, t.res[k], 1000, { size: 46, font: 'serif', fill: k === 'parent' ? SUN : C.fg })); });
  return s + foot(c, t, 1424) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function convocationControls(locale) {
  const w = words(locale).convocation;
  return { type: 'choice', label: w.label, default: CV_DEF, options: CV_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function minutesControls(locale) {
  const w = words(locale).minutes;
  return { type: 'range', label: w.label, min: MN.min, max: MN.max, step: MN.step, default: MN.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function terrainsControls(locale) {
  const w = words(locale).terrains;
  return { type: 'toggles', label: w.label, options: TR_OPT.map((value, i) => ({ value, label: w.options[i], on: TR_DEF[value] })), readout: (v) => w.say(v) };
}
export function saisonControls(locale) {
  const w = words(locale).saison;
  return { type: 'range', label: w.label, min: SA.min, max: SA.max, step: 1, default: SA.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
export function dossierControls(locale) {
  const w = words(locale).dossier;
  return { type: 'choice', label: w.label, default: DO_DEF, options: DO_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
