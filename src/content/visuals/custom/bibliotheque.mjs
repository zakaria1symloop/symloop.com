// Bespoke animated figures for the 2027 post "Logiciel gestion bibliothèque" (catalogue, loans, returns, stocktaking).
//  coverArt():    the cover; a long shelf of spines with one hole and a question.
//  exemplaires(): static animation: a catalogue drawer and its card, four threads, four copies with their own state.
//  pret():        reader-driven toggles (data-t-prof, -max, -res, -closed): the screen of the loan desk, the reader's card
//                 with its slots, and a sheet of five weeks where the due date never falls on a closed day.
//  recherche():   reader-driven choice (data-choice: exact, accent, hamza, latin, faute): a search field above six covers;
//                 the covers found light up, the results are computed by the two search functions of the strings file.
//  inventaire():  reader-driven toggles (data-t-miss, -mis, -back): two boards of one bookcase read by a scanner beam.
//  attente():     reader-driven range (data-v, 0 to 9): the same queue served by one, two or three copies, week by week.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity written on it; animated overlays carry opacity 0. No text is under 29 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, COPIES, LO_OPT, LO_DEF, RULE, GRID, held, planned, dateText,
  BOOKS, SE_OPT, SE_DEF, QUERY, plainFind, smartFind, IN_OPT, IN_DEF, IN_COMBOS, SHELF, expected, scanned, toCheck, sumIn,
  QU, waitWeeks, needed,
} from './bibliotheque-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#161B33';
const NIGHT2 = '#1F2645';
const OAK = '#B07A45';
const OAK2 = '#8B5B30';
const PAPER = '#F7F0DF';
const INK = '#1D2136';
const BRASS = '#EDB94F';
const BRICK = '#E2603F';
const TEAL = '#2C8A86';
const SKY = '#8CC4EA';
const PLUM = '#7C4377';
const LEAF = '#8CCB8B';
const ROSE = '#E7A79B';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '\u2066' + x + '\u2069';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w) => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u2066\u2069\u064B-\u0652]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 30); return say(c, x, y, str, { size: 30, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 31, fill: BRASS });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 33, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 30, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
// toggles: a group is shown when one of the conditions holds, e.g. when([{ max: 1 }, { res: 1 }], …)
const toggler = (P, css, s0) => { let n = 0; return (conds, inner) => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}" opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };

const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const cross = (c, x, y, s, col, w = 6) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x + s, y - s, x - s, y + s, col, w);
const BARS = [3, 2, 5, 2, 3, 6, 2, 4, 2, 3, 5, 2, 2, 6, 3, 2, 4, 3];
const bars = (c, x, y, w, h, col = INK) => { const u = w / (BARS.reduce((a, b) => a + b, 0) + BARS.length * 2.4); let q = ''; let z = x; BARS.forEach((b) => { q += rect(c, z, y, r1(b * u) * 1, h, { fill: col, stroke: 'none' }); z += (b + 2.4) * u; }); return q; };
// the front of a book standing up: spine edge, two waves and a moon, no words
const front = (c, x, y, w, h, col, seed = 0) => rect(c, x, y, w, h, { fill: col, stroke: 'none', r: 6 }) + rect(c, x, y, 16, h, { fill: 'rgba(0,0,0,0.22)', stroke: 'none', r: 4 })
  + circle(c, x + w * 0.62, y + h * 0.3, w * 0.15, { fill: PAPER })
  + [0, 1, 2].map((i) => { const yy = y + h * (0.58 + i * 0.12); const a = x + 30; const b = x + w - 14; const st = (b - a) / 4; const d = c.rtl ? -1 : 1; return `<path d="M ${r1(c.X(a))} ${r1(yy)} q ${r1((d * st) / 2)} ${seed % 2 ? 14 : -14} ${r1(d * st)} 0 t ${r1(d * st)} 0 t ${r1(d * st)} 0 t ${r1(d * st)} 0" fill="none" stroke="${PAPER}" stroke-width="6" stroke-linecap="round" opacity="${0.95 - i * 0.25}"/>`; }).join('');
const spine = (c, x, base0, w, h, col, k = 0) => rect(c, x, base0 - h, w, h, { fill: col, stroke: 'none', r: 5 }) + rect(c, x, base0 - h + 22, w, 7, { fill: k % 2 ? BRASS : 'rgba(255,255,255,0.55)', stroke: 'none' }) + (k % 3 ? rect(c, x, base0 - h + 38, w, 4, { fill: 'rgba(255,255,255,0.4)', stroke: 'none' }) : '');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'bb0'; const H = 670; const css = `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + rect(c, 0, 0, 1200, H, { fill: NIGHT, stroke: 'none' });
  // the bookcase fills the lower half, edge to edge
  const BY = 636; s += rect(c, 0, 356, 1200, 20, { fill: OAK2, stroke: 'none' }) + rect(c, 0, 376, 1200, 260, { fill: '#0E1226', stroke: 'none' }) + rect(c, 0, BY, 1200, 34, { fill: OAK, stroke: 'none' });
  const COL = [TEAL, BRICK, PAPER, PLUM, BRASS, '#4A6FA8', LEAF, ROSE, '#3B5B4F', '#C9874C'];
  let x = 14; let i = 0; const HOLE = [742, 858];
  while (x < 1180) {
    const w = [48, 62, 40, 72, 54, 44, 66][i % 7]; const h = [214, 196, 226, 182, 206, 232, 190, 218][i % 8];
    if (x < HOLE[1] && x + w > HOLE[0]) { x = HOLE[1]; i += 1; continue; }
    if (x + w > 1190) break;
    s += spine(c, x, BY, w, h, COL[(i * 3) % 10], i) + (w > 50 ? rect(c, x + 8, BY - 58, w - 16, 34, { fill: PAPER, stroke: 'none', r: 3 }) + bars(c, x + 14, BY - 52, w - 28, 22) : '');
    x += w + 5; i += 1;
  }
  const hx = HOLE[0] + 4; s += `<g><rect x="${c.RX(hx, 106)}" y="414" width="106" height="218" rx="6" fill="rgba(237,185,79,0.08)" stroke="${BRASS}" stroke-width="4" stroke-dasharray="11 10"/></g>` + mid(c, hx + 53, 556, rtl ? '؟' : '?', 80, { size: 96, font: 'serif', fill: BRASS });
  s += mv(P, `${P}-b 2.6s ease-in-out infinite`, `<rect x="${c.RX(hx - 6, 118)}" y="408" width="118" height="228" rx="9" fill="none" stroke="${PAPER}" stroke-width="4"/>`);
  s += rect(c, 660, 292, 280, 54, { fill: BRASS, stroke: 'none', r: 27 }) + poly(c, [[784, 344], [816, 344], [800, 370]], BRASS) + mid(c, 800, 330, t.hole, 268, { size: 34, fill: INK, weight: 600 });
  s += one(c, 80, 76, t.eyebrow, 760, { fill: BRASS });
  t.title.forEach((l, k) => { s += one(c, 80, 172 + k * 92, l, 690, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, k) => { s += one(c, 762, 132 + k * 44, l, 400, { size: 30, fill: 'rgba(255,255,255,0.82)' }); });
  s += end(c, 1140, 76, 'symloop.com', 240, { fill: C.fg55 });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. one card in the drawer, four copies on the plank ───────────────────
export function exemplaires(t, rtl) {
  const c = ctx(rtl); const P = 'bbe'; const H = 1390; const css = [`@keyframes ${P}-l{to{stroke-dashoffset:-60}}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}`];
  let s = top(c, t, H);
  // the drawer: two older cards behind, the card in front, the oak front with its brass frame
  s += rect(c, 268, 172, 664, 300, { fill: '#CFC3A6', stroke: 'none', r: 10 }) + rect(c, 252, 186, 696, 300, { fill: '#E2D7BC', stroke: 'none', r: 10 });
  const card = rect(c, 236, 202, 728, 300, { fill: PAPER, stroke: 'none', r: 10 }) + seg(c, 260, 288, 940, 288, BRICK, 3) + one(c, 268, 264, t.card[0], 500, { size: 46, font: rtl ? 'sans' : 'serif', fill: INK, weight: 500 }) + one(c, 268, 336, t.card[1], 660, { size: 34, fill: '#414764' }) + one(c, 268, 392, t.card[2], 420, { size: 32, fill: '#6A6F88' }) + bars(c, 716, 356, 212, 54);
  s += mv(P, `${P}-u 4s ease-in-out infinite`, card, '');
  s += rect(c, 190, 440, 820, 118, { fill: OAK, stroke: 'none', r: 10 }) + rect(c, 190, 440, 820, 12, { fill: OAK2, stroke: 'none' }) + rect(c, 470, 466, 260, 62, { fill: PAPER, stroke: BRASS, sw: 6, r: 6 }) + mid(c, 600, 508, t.drawer, 244, { size: 34, fill: INK, weight: 600 });
  // threads and copies
  const cx = [205, 468, 732, 995]; const TOP = 700; const BW = 176; const BH = 246; const COL = { in: LEAF, out: SKY, fix: BRASS, lost: BRICK };
  cx.forEach((x, i) => { const a = 420 + i * 120; s += `<path class="${P}-mv" style="animation:${P}-l 1.8s linear infinite" d="M ${r1(c.X(a))} 558 C ${r1(c.X(a))} 640 ${r1(c.X(x))} 610 ${r1(c.X(x))} ${TOP - 14}" fill="none" stroke="${COL[COPIES[i].st]}" stroke-width="5" stroke-dasharray="14 16" stroke-linecap="round"/>`; });
  COPIES.forEach((k, i) => {
    const x = cx[i] - BW / 2; const col = COL[k.st];
    if (k.st === 'in' || k.st === 'fix') s += front(c, x, TOP, BW, BH, TEAL, 0);
    else s += rect(c, x, TOP, BW, BH, { fill: 'rgba(255,255,255,0.04)', stroke: col, sw: 5, r: 8, dash: '13 12' });
    if (k.st === 'in') s += mv(P, `${P}-b 2.4s ease-in-out infinite`, rect(c, x - 9, TOP - 9, BW + 18, BH + 14, { stroke: LEAF, sw: 6, r: 12 })) + circle(c, x + BW, TOP + 4, 28, { fill: LEAF, stroke: '#000', sw: 4 }) + tick(c, x + BW, TOP + 4, 12, INK, 6);
    if (k.st === 'fix') s += poly(c, [[x + 12, TOP + 92], [x + BW - 26, TOP + 22], [x + BW - 8, TOP + 58], [x + 30, TOP + 128]], '#F2DFA8', '#C99B34', 2) + poly(c, [[x + 20, TOP + 28], [x + 46, TOP + 6], [x + BW - 6, TOP + 118], [x + BW - 30, TOP + 142]], '#FBEBC0', '#C99B34', 2);
    if (k.st === 'out') s += `<g transform="rotate(-9 ${r1(c.X(cx[i]))} ${TOP + 122})">${rect(c, cx[i] - 72, TOP + 84, 144, 74, { stroke: SKY, sw: 5, r: 8 })}${mid(c, cx[i], TOP + 137, fig(c, '26/01'), 136, { size: 44, fill: SKY, weight: 600 })}</g>`;
    if (k.st === 'lost') s += mid(c, cx[i], TOP + 168, rtl ? '؟' : '?', 100, { size: 128, font: 'serif', fill: BRICK });
  });
  s += rect(c, 80, TOP + BH, 1040, 22, { fill: OAK, stroke: 'none', r: 4 });
  COPIES.forEach((k, i) => {
    const col = COL[k.st]; const y = TOP + BH + 44;
    s += rect(c, cx[i] - 96, y, 192, 98, { fill: PAPER, stroke: 'none', r: 8 }) + bars(c, cx[i] - 76, y + 12, 152, 34) + mid(c, cx[i], y + 84, fig(c, k.n), 160, { size: 36, fill: INK, weight: 600 });
    s += mid(c, cx[i], y + 146, t.st[k.st][0], 258, { size: 36, fill: col, weight: 600 }) + mid(c, cx[i], y + 188, t.st[k.st][1], 258, { size: 31, fill: C.fg70 });
  });
  const lend = COPIES.filter((k) => k.st === 'in').length; let zx = 80; [1, COPIES.length, lend].forEach((n, i) => { s += one(c, zx, 1262, fig(c, n), 60, { size: 66, font: 'serif', fill: [C.fg, C.fg, LEAF][i] }) + one(c, zx + 52, 1258, t.tally[i], 420, { size: 36, fill: [C.fg, C.fg, LEAF][i] }); zx += [270, 370, 0][i]; });
  return s + foot(c, t, 1322) + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the loan desk ──────────────────────────────────────────────────────
export function pret(t, rtl, s0 = LO_DEF) {
  const c = ctx(rtl); const P = 'bbp'; const H = 1262; const css = [base(P)]; const when = toggler(P, css, s0); const lang = t.lang;
  const free = { max: 0, res: 0 }; const stop = [{ max: 1 }, { res: 1 }]; let s = top(c, t, H);
  // the screen
  s += rect(c, 80, 168, 1040, 268, { fill: NIGHT, stroke: 'none', r: 18 });
  s += when([free], rect(c, 80, 168, 22, 268, { fill: LEAF, stroke: 'none', r: 8 }) + circle(c, 168, 238, 38, { fill: LEAF }) + tick(c, 168, 238, 17, INK, 9) + one(c, 232, 256, t.ok, 820, { size: 56, font: 'serif', fill: LEAF }));
  s += when(stop, rect(c, 80, 168, 22, 268, { fill: BRICK, stroke: 'none', r: 8 }) + circle(c, 168, 238, 38, { fill: BRICK }) + cross(c, 168, 238, 13, INK, 9) + one(c, 232, 256, t.no, 820, { size: 56, font: 'serif', fill: BRICK }));
  [0, 1].forEach((p) => [0, 1].forEach((z) => { const d = planned({ prof: p }); s += when([{ ...free, prof: p, closed: z }], one(c, 130, 336, t.back(dateText(lang, d + z)), 960, { size: 40, fill: C.fg, weight: 500 }) + one(c, 130, 398, z ? t.moved(dateText(lang, d)) : t.open, 960, { size: 33, fill: z ? BRASS : C.fg70 })); }));
  [0, 1].forEach((p) => { s += when([{ max: 1, prof: p }], one(c, 130, 326, t.max(RULE[p ? 'prof' : 'eleve'].cap), 960, { size: 36, fill: C.fg, weight: 500 })); });
  s += when([{ res: 1, max: 0 }], one(c, 130, 326, t.res, 960, { size: 36, fill: C.fg, weight: 500 })) + when([{ res: 1, max: 1 }], one(c, 130, 370, t.res, 960, { size: 36, fill: C.fg, weight: 500 }));
  s += when([{ res: 1 }], one(c, 130, 416, t.fixRes, 960, { size: 33, fill: BRASS })) + when([{ max: 1, res: 0 }], one(c, 130, 398, t.fixMax, 960, { size: 33, fill: BRASS }));
  // the reader's card
  s += rect(c, 80, 474, 460, 262, { fill: PAPER, stroke: 'none', r: 20 }) + rect(c, 80, 474, 460, 62, { fill: TEAL, stroke: 'none', r: 20 }) + rect(c, 80, 510, 460, 28, { fill: TEAL, stroke: 'none' }) + one(c, 108, 518, t.card, 400, { size: 33, fill: PAPER, weight: 500 });
  s += rect(c, 108, 562, 104, 118, { fill: '#D9CDB0', stroke: 'none', r: 10 }) + circle(c, 160, 606, 25, { fill: INK }) + `<path d="M ${r1(c.X(160) - 42)} 680 q 2 -42 30 -42 h 24 q 28 0 30 42 Z" fill="${INK}"/>`;
  ['eleve', 'prof'].forEach((k, p) => { s += when([{ prof: p }], one(c, 236, 606, t.who[k], 290, { size: 44, font: 'serif', fill: INK }) + one(c, 236, 654, t.rule(RULE[k]), 300, { size: 30, fill: '#414764' })); });
  s += bars(c, 236, 674, 270, 40);
  // its slots: books already out, and the new one
  const SY = 1010; s += rect(c, 80, SY, 460, 20, { fill: OAK, stroke: 'none', r: 4 }); const COL = [PLUM, '#4A6FA8', '#C9874C', TEAL, ROSE];
  [0, 1].forEach((p) => {
    const R = RULE[p ? 'prof' : 'eleve']; const W = p ? 70 : 96; const G = p ? 88 : 130; const x = (i) => 96 + i * G;
    s += when([{ prof: p }], span(0, R.cap - 1).map((i) => rect(c, x(i), SY - 214, W, 210, { stroke: 'rgba(255,255,255,0.35)', sw: 3, r: 6, dash: '9 9' })).join(''));
    [0, 1].forEach((m) => { const h = held({ prof: p, max: m }); s += when([{ prof: p, max: m }], span(0, h - 1).map((i) => spine(c, x(i), SY, W, 212 - (i % 3) * 12, COL[i], i)).join('')); if (m) s += when([{ prof: p, max: 1 }], one(c, 80, SY + 70, t.has(h, R.cap), 480, { size: 36, fill: BRICK, weight: 500 })); else s += when([{ prof: p, max: 0, res: 1 }], one(c, 80, SY + 70, t.has(h, R.cap), 480, { size: 36, fill: BRICK, weight: 500 })) + when([{ prof: p, ...free }], mv(P, `${P}-d 3s ease-in-out infinite`, spine(c, x(h), SY, W, 206, LEAF, 2), '') + one(c, 80, SY + 70, t.plus(h, R.cap), 480, { size: 36, fill: LEAF, weight: 500 })); });
  });
  css.push(`@keyframes ${P}-d{0%{transform:translateY(-46px)}22%,100%{transform:translateY(0)}}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`);
  // the sheet of five weeks
  const CX = 580; const CY = 474; const CW = 74.3; const CH = 88; s += rect(c, CX - 20, CY, 560, 584, { fill: PAPER, stroke: 'none', r: 16 }) + rect(c, CX - 20, CY, 560, 62, { fill: BRICK, stroke: 'none', r: 16 }) + rect(c, CX - 20, CY + 30, 560, 32, { fill: BRICK, stroke: 'none' }) + mid(c, CX + 260, CY + 44, t.cal, 480, { size: 34, fill: '#FFFFFF', weight: 500 });
  t.days.forEach((d, i) => { s += mid(c, CX + (i + 0.5) * CW, CY + 106, d, 60, { size: 32, fill: i > 4 ? '#A89B7D' : INK, weight: 600 }); });
  const cell = (d) => { const i = d - GRID.first; return [CX + (i % 7) * CW, CY + 124 + Math.floor(i / 7) * CH]; };
  for (let i = 0; i < GRID.days; i += 1) { const d = GRID.first + i; const [x, y] = cell(d); const off = i % 7 > 4; s += rect(c, x + 3, y + 3, CW - 6, CH - 6, { fill: off ? '#DED2B5' : '#FFFBF0', stroke: 'none', r: 8 }) + mid(c, x + CW / 2, y + 40, fig(c, d > 31 ? d - 31 : d), 60, { size: 32, fill: off ? '#A0937A' : INK, weight: d === GRID.today ? 600 : 400 }); }
  { const [x, y] = cell(GRID.today); s += rect(c, x + 3, y + 3, CW - 6, CH - 6, { stroke: TEAL, sw: 6, r: 8 }) + circle(c, x + CW / 2, y + 62, 9, { fill: TEAL }); }
  [0, 1].forEach((p) => {
    const d = planned({ prof: p }); const [x, y] = cell(d); const [x2, y2] = cell(d + 1);
    s += when([{ prof: p, closed: 1 }], rect(c, x + 3, y + 3, CW - 6, CH - 6, { fill: INK, stroke: 'none', r: 8 }) + mid(c, x + CW / 2, y + 40, fig(c, d > 31 ? d - 31 : d), 60, { size: 32, fill: '#FFFFFF' }) + cross(c, x + CW / 2, y + 62, 9, BRICK, 5));
    const ring = (a, b, n) => rect(c, a + 3, b + 3, CW - 6, CH - 6, { fill: LEAF, stroke: INK, sw: 4, r: 8 }) + mid(c, a + CW / 2, b + 40, fig(c, n > 31 ? n - 31 : n), 60, { size: 34, fill: INK, weight: 600 }) + tick(c, a + CW / 2, b + 62, 10, INK, 5) + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, a - 3, b - 3, CW + 6, CH + 6, { stroke: '#2E7D3B', sw: 6, r: 12 }));
    s += when([{ ...free, prof: p, closed: 0 }], ring(x, y, d)) + when([{ ...free, prof: p, closed: 1 }], ring(x2, y2, d + 1));
  });
  // the key of the sheet
  const KY = 1106; let kx = 566; [[TEAL, t.today], [LEAF, t.dueK], [INK, t.shut]].forEach(([col, w]) => { s += rect(c, kx, KY - 26, 32, 32, { fill: col === TEAL ? PAPER : col, stroke: col === INK ? 'rgba(255,255,255,0.7)' : col, sw: col === LEAF ? 0 : 5, r: 6 }) + one(c, kx + 46, KY, w, 150, { size: 32, fill: C.fg70 }); kx += 190; });
  return s + foot(c, t, 1184) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. a search field and six covers ──────────────────────────────────────
export function recherche(t, rtl, k0 = SE_DEF) {
  const c = ctx(rtl); const P = 'bbr'; const H = 1222; const css = [base(P), `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`]; const only = picker(P, css, k0); let s = top(c, t, H);
  s += rect(c, 80, 170, 1040, 112, { fill: PAPER, stroke: 'none', r: 56 }) + circle(c, 146, 220, 21, { stroke: INK, sw: 7 }) + seg(c, 161, 236, 178, 254, INK, 8);
  const isAr = (x) => /[\u0600-\u06ff]/.test(x); const wide = (x, z) => room(x) * z * (isAr(x) ? 0.43 : 0.5);
  SE_OPT.forEach((k) => {
    const q = QUERY[k]; const n = plainFind(q).length; const m = smartFind(q).length;
    let g = one(c, 212, 244, q, 860, { size: 52, fill: INK, weight: 500, font: 'sans' }) + mv(P, `${P}-b 1.1s steps(2) infinite`, seg(c, 226 + wide(q, 52), 200, 226 + wide(q, 52), 254, BRICK, 5));
    [[80, n, t.plain, n ? SKY : BRICK], [620, m, t.smart, LEAF]].forEach(([x, v, w, col], i) => { g += rect(c, x, 306, 500, 84, { fill: NIGHT, stroke: 'none', r: 14 }) + rect(c, x, 306, 90, 84, { fill: col, stroke: 'none', r: 14 }) + mid(c, x + 45, 368, fig(c, v), 80, { size: 58, font: 'serif', fill: INK }) + one(c, x + 114, 360, w, 376, { size: 34, fill: i ? LEAF : C.fg70 }); });
    s += only(k, g, ` data-plain="${n}" data-smart="${m}"`);
  });
  const COL = [TEAL, '#3E6FA5', PLUM, '#B9603B', '#52663A', '#8A6A1F']; const W = 330; const HH = 310;
  const at = (i) => [80 + (i % 3) * 355, 426 + Math.floor(i / 3) * 336];
  BOOKS.forEach((b, i) => {
    const [x, y] = at(i); s += rect(c, x, y, W, HH, { fill: COL[i], stroke: 'none', r: 8 }) + rect(c, x, y, 20, HH, { fill: 'rgba(0,0,0,0.25)', stroke: 'none', r: 6 }) + rect(c, x + 36, y + 18, W - 54, HH - 100, { stroke: 'rgba(255,255,255,0.45)', sw: 2, r: 4 });
    const words = b.title.split(' '); const lines = b.title.length > 14 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [b.title];
    lines.forEach((l, j) => { s += text(c, x + 28 + (W - 28) / 2, y + (lines.length > 1 ? 82 : 104) + j * 48, l, { size: 42, font: isAr(l) ? 'sans' : 'serif', fill: '#FFFFFF', anchor: 'middle', weight: isAr(l) ? 500 : 400 }); });
    s += text(c, x + 28 + (W - 28) / 2, y + 188, b.by[0], { size: 31, font: 'sans', fill: 'rgba(255,255,255,0.9)', anchor: 'middle' });
    const lab = t.st[b.st](b.at); s += rect(c, x + 20, y + HH - 66, W - 20, 66, { fill: PAPER, stroke: 'none', r: 4 }) + circle(c, x + 50, y + HH - 33, 10, { fill: { in: '#2E8B47', out: BRICK, site: '#B07A12' }[b.st] }) + one(c, x + 74, y + HH - 22, lab, 250, { size: 32, fill: INK, weight: 500 });
  });
  SE_OPT.forEach((k) => { const hit = smartFind(QUERY[k]); s += only(k, BOOKS.map((b, i) => { const [x, y] = at(i); return hit.includes(b.id) ? rect(c, x - 6, y - 6, W + 12, HH + 12, { stroke: BRASS, sw: 9, r: 13 }) + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, x - 6, y - 6, W + 12, HH + 12, { stroke: '#FFFFFF', sw: 4, r: 13 })) : rect(c, x - 2, y - 2, W + 4, HH + 4, { fill: 'rgba(0,0,0,0.74)', stroke: 'none', r: 8 }); }).join(''), ` data-hit="${hit.join(' ')}"`); });
  return s + foot(c, t, 1144) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. two boards of one bookcase, read by a scanner ──────────────────────
export function inventaire(t, rtl, s0 = IN_DEF) {
  const c = ctx(rtl); const P = 'bbi'; const H = 1280; const css = [base(P)]; const when = toggler(P, css, s0); const sg = rtl ? -1 : 1; let s = top(c, t, H);
  s += rect(c, 80, 168, 1040, 660, { fill: OAK2, stroke: 'none', r: 10 }); const B = [478, 796]; const SW = 125;
  B.forEach((b) => { s += rect(c, 100, b - 284, 1000, 284, { fill: '#2A1B10', stroke: 'none' }) + rect(c, 100, b, 1000, 18, { fill: OAK, stroke: 'none' }); });
  const COL = [TEAL, '#4A6FA8', PLUM, '#C9874C', ROSE, '#52663A', LEAF, '#B9603B']; const spot = (i) => [100 + (i % 8) * SW + 16, B[Math.floor(i / 8)]]; const BW = 94; const tall = (i) => 214 - (i * 37) % 40;
  const bk = (i, col, n) => { const [x, y] = spot(i); return spine(c, x, y, BW, tall(i), col, i) + rect(c, x + 9, y - 70, BW - 18, 48, { fill: PAPER, stroke: 'none', r: 5 }) + mid(c, x + BW / 2, y - 35, fig(c, n), BW - 8, { size: 34, fill: INK, weight: 600 }); };
  const flag = (i, col, ic) => { const [x, y] = spot(i); const yy = y - tall(i) - 32; return circle(c, x + BW / 2, yy, 26, { fill: col, stroke: '#2A1B10', sw: 4 }) + ic(x + BW / 2, yy); };
  for (let i = 0; i < SHELF.own; i += 1) {
    const [x, y] = spot(i);
    if (SHELF.loan.includes(i)) {
      const slip = rect(c, x, y - 150, BW + 4, 150, { fill: 'rgba(140,196,234,0.12)', stroke: SKY, sw: 3, r: 5, dash: '8 8' }) + mid(c, x + BW / 2 + 2, y - 64, t.loan, 122, { size: 30, fill: SKY, weight: 500 });
      s += i === SHELF.back ? when([{ back: 0 }], slip) + when([{ back: 1 }], bk(i, SKY, i + 1) + flag(i, SKY, (a, b) => tick(c, a, b, 10, INK, 6)) ) : slip;
    } else if (SHELF.gone.includes(i)) s += when([{ miss: 0 }], bk(i, COL[i % 8], i + 1)) + when([{ miss: 1 }], rect(c, x, y - 206, BW, 204, { fill: 'rgba(226,96,63,0.10)', stroke: BRICK, sw: 5, r: 6, dash: '12 10' }) + mid(c, x + BW / 2, y - 72, rtl ? '؟' : '?', 80, { size: 88, font: 'serif', fill: BRICK }));
    else s += bk(i, COL[i % 8], i + 1);
  }
  s += when([{ mis: 1 }], `<g transform="rotate(${sg * -6} ${r1(c.X(spot(14)[0] + 47))} ${B[1]})">${spine(c, spot(14)[0], B[1], BW, tall(14), BRASS, 1)}${rect(c, spot(14)[0] + 9, B[1] - 70, BW - 18, 48, { fill: PAPER, stroke: 'none', r: 5 })}${mid(c, spot(14)[0] + BW / 2, B[1] - 35, fig(c, 'D 1'), BW - 14, { size: 34, fill: '#9A5B00', weight: 600 })}</g>` + flag(14, BRASS, (a, b) => mid(c, a, b + 13, '!', 30, { size: 38, fill: INK, weight: 700 })));
  // the beam crosses the first board, then the second
  css.push(`@keyframes ${P}-a{0%{transform:translateX(0);opacity:0}4%,42%{opacity:1}46%,100%{transform:translateX(${sg * 980}px);opacity:0}}@keyframes ${P}-c{0%,50%{transform:translateX(0);opacity:0}54%,92%{opacity:1}96%,100%{transform:translateX(${sg * 980}px);opacity:0}}`);
  B.forEach((b, i) => { s += mv(P, `${P}-${i ? 'c' : 'a'} 8s linear infinite`, rect(c, 82, b - 284, 40, 284, { fill: 'rgba(255,70,60,0.20)', stroke: 'none' }) + rect(c, 100, b - 284, 5, 284, { fill: '#FF4A3D', stroke: 'none' })); });
  // the tally
  const TY = 966; const cols = [80, 440, 800]; [C.fg, SKY, BRASS].forEach((col, i) => { s += rect(c, cols[i], 860, 320, 128, { fill: NIGHT, stroke: 'none', r: 14 }) + one(c, cols[i] + 128, 938, t.tally[i], 186, { size: 34, fill: col }); });
  IN_COMBOS.forEach((q) => { const e = Object.fromEntries(IN_OPT.map((o) => [o, q[o] ? 1 : 0])); s += when([e], [expected, scanned(q), toCheck(q)].map((n, i) => mid(c, cols[i] + 68, TY - 18, fig(c, n), 110, { size: 76, font: 'serif', fill: [C.fg, SKY, BRASS][i] })).join('') + mid(c, 600, 1056, rtl ? iso(sumIn(q)) : sumIn(q), 1000, { size: 54, font: 'serif', fill: C.fg })); });
  // three small jobs
  [['miss', BRICK], ['mis', BRASS], ['back', SKY]].forEach(([k, col], i) => { const box = (o, on) => rect(c, cols[i], 1088, 320, 66, { fill: on ? col : 'none', stroke: on ? col : 'rgba(255,255,255,0.25)', sw: 3, r: 33 }) + mid(c, cols[i] + 160, 1132, t.todo[k], 314, { size: 30, fill: on ? INK : C.fg35, weight: on ? 600 : 300 }); s += when([{ [k]: 0 }], box(k, 0)) + when([{ [k]: 1 }], box(k, 1)); });
  return s + foot(c, t, 1212) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. the same queue, one, two or three copies ───────────────────────────
export function attente(t, rtl, v0 = QU.def) {
  const c = ctx(rtl); const P = 'bba'; const H = 1330; const css = [base(P), `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`]; const vs = span(QU.min, QU.max); let s = top(c, t, H);
  const show = (name, list, inner, extra = '') => { css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${P}-${name}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${name}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; };
  const TINT = [TEAL, PLUM, '#4A6FA8', '#C9874C', '#52663A']; const SK = ['#E3B892', '#C98F66', '#EBC9A6', '#B87B54']; const HR = ['#2A1C14', '#4A2E1C', '#1D1512', '#5E3A22'];
  // the queue, standing on a floor, in front of the wanted book
  s += rect(c, 80, 166, 1040, 292, { fill: NIGHT, stroke: 'none', r: 16 }) + rect(c, 80, 420, 1040, 38, { fill: NIGHT2, stroke: 'none', r: 14 });
  s += rect(c, 104, 372, 150, 16, { fill: OAK, stroke: 'none', r: 3 }) + rect(c, 120, 388, 14, 48, { fill: OAK2, stroke: 'none' }) + rect(c, 224, 388, 14, 48, { fill: OAK2, stroke: 'none' }) + front(c, 128, 222, 104, 150, BRICK, 1);
  s += show('nobody', [0], one(c, 320, 332, t.empty, 760, { size: 46, font: 'serif', fill: C.fg70 }));
  span(1, QU.max).forEach((i) => {
    const x = 326 + (i - 1) * 91; const y = 296; const col = TINT[i % 5];
    s += show(`q${i}`, vs.filter((v) => v >= i), mv(P, `${P}-u ${2 + (i % 3) * 0.4}s ease-in-out infinite`, `<path d="M ${r1(c.X(x) - 38)} 436 v -62 q 2 -36 30 -38 h 16 q 28 2 30 38 v 62 Z" fill="${col}"/>` + circle(c, x, y, 27, { fill: SK[i % 4] }) + `<path d="M ${r1(c.X(x) - 29)} ${y - 2} a 29 29 0 0 1 58 0 q -29 -17 -58 0 Z" fill="${HR[i % 4]}"/>`, '') + rect(c, x - 27, 372, 54, 44, { fill: PAPER, stroke: 'none', r: 6 }) + mid(c, x, 406, fig(c, i), 50, { size: 34, fill: INK, weight: 600 }) + (i === 1 ? mv(P, `${P}-b 2s ease-in-out infinite`, poly(c, [[x - 15, 226], [x + 15, 226], [x, 248]], BRASS)) : ''));
  });
  // three rows on the same scale of weeks
  const X0 = 344; const CW = 86; const ROW = [[1, 556, 84], [2, 662, 138], [3, 822, 192]]; const YB = 1030; const LX = X0 + (QU.limit / QU.weeks) * CW;
  s += rect(c, X0, 506, LX - X0, YB - 506, { fill: 'rgba(140,203,139,0.10)', stroke: 'none' });
  ROW.forEach(([n, y, h]) => { s += rect(c, X0, y, CW * 9, h, { stroke: 'rgba(255,255,255,0.16)', sw: 2, r: 8 }); for (let k = 1; k < 9; k += 1) s += seg(c, X0 + k * CW, y, X0 + k * CW, y + h, 'rgba(255,255,255,0.10)', 2); });
  s += seg(c, LX, 506, LX, YB, BRASS, 5, ' stroke-dasharray="4 13"') + one(c, LX + 18, 538, t.limit, 420, { size: 33, fill: BRASS, weight: 500 });
  ROW.forEach(([n, y, h]) => {
    s += one(c, 80, y + h / 2 - 6, t.copy[n - 1], 256, { size: 35, fill: C.fg, weight: 500 });
    span(1, QU.max).forEach((i) => { const col = Math.ceil(i / n) - 1; const r = (i - 1) % n; const late = waitWeeks(i, n) > QU.limit; s += show(`r${n}-${i}`, vs.filter((v) => v >= i), circle(c, X0 + (col + 0.5) * CW, y + 42 + r * 54, 25, { fill: late ? BRICK : LEAF }) + mid(c, X0 + (col + 0.5) * CW, y + 53 + r * 54, fig(c, i), 44, { size: 31, fill: INK, weight: 600 })); });
  });
  vs.forEach((v) => { s += show(`v${v}`, [v], ROW.map(([n, y, h]) => { const w = waitWeeks(v, n); return one(c, 80, y + h / 2 + 36, v ? t.weeks(w) : t.none, 256, { size: 34, fill: w > QU.limit ? BRICK : LEAF, weight: 500 }); }).join('') + rect(c, 80, 1132, 1040, 74, { fill: v ? (needed(v) > 1 ? BRASS : LEAF) : NIGHT, stroke: 'none', r: 14 }) + mid(c, 600, 1182, v ? t.need(needed(v)) : t.zero, 1000, { size: 38, fill: v ? INK : C.fg70, weight: 600 }), ` data-w="${QU.copies.map((n) => waitWeeks(v, n)).join(' ')}"`); });
  for (let k = 1; k <= 9; k += 1) s += mid(c, X0 + (k - 0.5) * CW, YB + 38, fig(c, k * QU.weeks), 70, { size: 32, fill: C.fg70 });
  s += mid(c, X0 + 4.5 * CW, YB + 80, t.axis, 700, { size: 31, fill: C.fg55 });
  return s + foot(c, t, 1262) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const toggles = (w, opts, def) => ({ type: 'toggles', label: w.label, options: opts.map((value, i) => ({ value, label: w.options[i], on: def[value] })), readout: (v) => w.say(v) });
export const pretControls = (locale) => toggles(words(locale).pret, LO_OPT, LO_DEF);
export const inventaireControls = (locale) => toggles(words(locale).inventaire, IN_OPT, IN_DEF);
export function rechercheControls(locale) {
  const w = words(locale).recherche;
  return { type: 'choice', label: w.label, default: SE_DEF, options: SE_OPT.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) };
}
export function attenteControls(locale) {
  const w = words(locale).attente;
  return { type: 'range', label: w.label, min: QU.min, max: QU.max, step: 1, default: QU.def, format: (v) => w.format(v), readout: (v) => w.say(v) };
}
