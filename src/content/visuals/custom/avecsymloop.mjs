// Bespoke animated figures for the 2027 post "Travailler avec Symloop" (what a client receives: a written scope, a
// demonstration every two weeks, and the code and the accounts in the client's name). A table top on which four things are
// placed as the project moves on, a product slab standing on four pillars, and two columns of bars that meet or not.
//  coverArt():  the cover; a scope sheet whose lines get ticked, a screen with the product running, a key with a name tag.
//  mains():     reader-driven range (data-v, 0 to 4): the moment of the project (before the start, after the first
//               demonstration, midway, delivery day, the day the client changes supplier). A track of five moments and a
//               table top with four things: the written scope, the demonstrations, the code repository, the accounts.
//               What is on the table at each moment = HOLD. A constructed order of moments, not a schedule.
//  appuis():    reader-driven toggles (data-t-*): what is opened in the client's company's name (code repository, hosting,
//               domain name, store accounts). The product stands on four pillars; a pillar in the client's name carries a
//               plate and stays, the others fade the day the supplier changes. Pieces in the client's name = mine().
//  dents():     reader-driven choice (data-choice): what was sent to two companies (one sentence, a list of features, the
//               same written specification). Eight lines of a comparison grid; on each line the two answers are bars that
//               meet in the middle only when both answer that exact line = PAIR, count = facing().
// Every drawing is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when
// the SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './avecsymloop-strings.mjs';

export const STRINGS = DRAWN;
const NIGHT = '#0B0F14';
const PANEL = '#131A22';
const EDGE = '#37424E';
const PAPER = '#F3EEE3';
const WALL = '#D9D2C2';
const INK = '#12161C';
const MINT = '#5EE0B5';
const AMBER = '#F2B544';
const CORAL = '#FF8F7A';
const SKY = '#8FC7FF';
const STONE = '#98A3AE';
const GREEN = '#0E7C66';
const RUST = '#C2452D';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const num = (c, n) => (c.rtl ? I(n) : String(n));
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, d, fill, stroke = 'none', sw = 1, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, stroke, sw, dash, fill = 'none') => `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
// wraps on an estimated width; French spacing before ? ! : ; stays with its word. Too many lines are reported to globalThis.__over.
const cut = (c, str, w, size) => wrap(String(str).replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), Math.floor(w / (size * (c.rtl ? 0.44 : 0.485)))).map((l) => l.replace(/~/g, ' '));
const fit = (c, x, y, str, w, size, n, dy, o = {}) => {
  const L = cut(c, str, w, size);
  if (L.length > n && globalThis.__over) globalThis.__over.push(`${n}<${L.length}: ${str}`);
  return L.slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, { size, ...o })).join('');
};
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + fit(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: AMBER });
const footer = (c, t, y) => fit(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + fit(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
const span = (a, b) => { const o = []; for (let v = a; v <= b; v += 1) o.push(v); return o; };
// a tick and the "code" sign, never mirrored: they read the same way in every language
const tick = (c, x, y, k, color, sw, extra = '') => `<path d="M ${f1(c.X(x) - 12 * k)} ${f1(y + 1 * k)} L ${f1(c.X(x) - 3 * k)} ${f1(y + 10 * k)} L ${f1(c.X(x) + 13 * k)} ${f1(y - 9 * k)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const cross = (c, x, y, k, color, sw) => seg(c, x - k, y - k, x + k, y + k, color, sw) + seg(c, x - k, y + k, x + k, y - k, color, sw);
const glyph = (c, x, y, color, k = 1, sw = 4) => {
  const X = c.X(x);
  return `<path d="M ${f1(X - 9 * k)} ${f1(y - 11 * k)} L ${f1(X - 21 * k)} ${f1(y)} L ${f1(X - 9 * k)} ${f1(y + 11 * k)} M ${f1(X + 9 * k)} ${f1(y - 11 * k)} L ${f1(X + 21 * k)} ${f1(y)} L ${f1(X + 9 * k)} ${f1(y + 11 * k)} M ${f1(X + 4 * k)} ${f1(y - 14 * k)} L ${f1(X - 4 * k)} ${f1(y + 14 * k)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
// the name tag: what carries it is opened in the client's company's name
const tagAt = (c, x, y) => shape(c, `M ${x} ${y} L ${x + 14} ${y - 16} L ${x + 62} ${y - 16} L ${x + 62} ${y + 16} L ${x + 14} ${y + 16} Z`, 'rgba(242,181,68,.16)', AMBER, 3)
  + circle(c, x + 16, y, 3.5, { fill: AMBER }) + seg(c, x + 28, y - 5, x + 52, y - 5, AMBER, 3) + seg(c, x + 28, y + 5, x + 44, y + 5, AMBER, 3);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'asc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: AMBER }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-36}}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-tk{0%,12%{stroke-dashoffset:44}30%,100%{stroke-dashoffset:0}}`);
  // the written scope: lines ticked one after the other, and one line kept out
  s += shape(c, 'M 96 408 L 206 408 L 232 434 L 232 600 L 96 600 Z', PAPER, INK, 3);
  [0, 1, 2].forEach((q) => { const y = 450 + q * 34; s += seg(c, 146, y, 214, y, INK, 5) + tick(c, 122, y, 0.6, GREEN, 5, ` stroke-dasharray="44" style="animation:${P}-tk 5s ease-out ${(q * 0.5).toFixed(1)}s infinite"`); });
  s += seg(c, 110, 548, 218, 548, '#8C8676', 2, ' stroke-dasharray="5 6"') + seg(c, 146, 574, 214, 574, '#8C8676', 5) + cross(c, 122, 574, 7, RUST, 4);
  s += curve(c, 'M 252 504 L 392 504', MINT, 4, ` stroke-dasharray="6 12" style="animation:${P}-dash 1.8s linear infinite"`);
  // the product, running on a screen
  s += rect(c, 412, 424, 232, 148, { fill: NIGHT, stroke: SKY, sw: 5, r: 12 }) + seg(c, 432, 452, 520, 452, SKY, 6);
  s += rect(c, 432, 474, 88, 78, { fill: 'rgba(143,199,255,.16)', stroke: 'none', r: 6 }) + rect(c, 536, 474, 88, 32, { fill: 'rgba(143,199,255,.16)', stroke: 'none', r: 6 }) + rect(c, 536, 520, 88, 32, { fill: 'rgba(94,224,181,.22)', stroke: 'none', r: 6 });
  s += `<g style="animation:${P}-bl 1.6s ease-in-out infinite">` + circle(c, 616, 452, 8, { fill: MINT }) + '</g>';
  s += seg(c, 528, 572, 528, 598, STONE, 6) + seg(c, 484, 600, 572, 600, STONE, 6);
  s += curve(c, 'M 664 504 L 804 504', MINT, 4, ` stroke-dasharray="6 12" style="animation:${P}-dash 1.8s linear infinite"`);
  // the key, with the client's name tag
  s += circle(c, 860, 492, 32, { fill: 'none', stroke: MINT, sw: 8 }) + seg(c, 892, 492, 1040, 492, MINT, 8) + seg(c, 1002, 492, 1002, 524, MINT, 8) + seg(c, 1036, 492, 1036, 516, MINT, 8);
  s += curve(c, 'M 860 524 Q 862 552 884 566', AMBER, 3) + tagAt(c, 884, 570);
  s += tx(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the table top: what is in the client's hands at each moment ────────
export const LAST = 4;
const M_DEF = 1;
// constructed order: screens drawn for the demonstrations seen, levels of the repository, accounts opened
export const HOLD = [
  { screens: 0, code: 0, keys: 0 },
  { screens: 1, code: 1, keys: 0 },
  { screens: 3, code: 2, keys: 1 },
  { screens: 5, code: 3, keys: 3 },
  { screens: 5, code: 3, keys: 3 },
];
const since = (key, n) => span(0, LAST).filter((v) => HOLD[v][key] >= n);

export function mains(t, rtl, v0 = M_DEF) {
  const c = ctx(rtl); const P = 'asm'; const css = new Set(); const H = 1320;
  let s = head(c, t, H);
  css.add(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.3}50%{opacity:1}}@keyframes ${P}-tk{0%,10%{stroke-dashoffset:44}28%,100%{stroke-dashoffset:0}}`);
  // a group shown for the listed moments only
  const G = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const cls = `${P}-s${vs.join('')}`;
    css.add(`${vs.map((v) => `div[data-v="${v}"]>svg .${cls}`).join(',')}{opacity:1}`);
    return `<g class="${P}-t ${P}-x ${cls}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const not = (vs) => span(0, LAST).filter((v) => !vs.includes(v));
  // the track of five moments
  const KX = (k) => 160 + k * 220; const TY = 214;
  s += seg(c, KX(0), TY, KX(LAST), TY, EDGE, 5);
  for (let k = 0; k <= LAST; k += 1) {
    s += circle(c, KX(k), TY, 13, { fill: NIGHT, stroke: STONE, sw: 3 });
    s += G(not([k]), tx(c, KX(k), TY + 56, t.moments[k], { size: 28, fill: C.fg55, anchor: 'middle' }));
    s += G([k], tx(c, KX(k), TY + 56, t.moments[k], { size: 28, fill: AMBER, anchor: 'middle', weight: 500 }));
  }
  // the table top
  const PT = 356; const PH = 452; const CXS = [210, 470, 730, 990];
  s += rect(c, 80, PT, 1040, PH, { fill: PANEL, stroke: EDGE, sw: 2, r: 18 });
  s += G(span(0, LAST - 1), tx(c, 112, PT + 48, t.table, { size: 28, fill: STONE }));
  s += G([LAST], rect(c, 80, PT, 1040, PH, { fill: 'none', stroke: MINT, sw: 4, r: 18 }) + tx(c, 112, PT + 48, t.tableStay, { size: 28, fill: MINT, weight: 500 }));
  // A. the written scope, on the table from the first moment
  s += shape(c, 'M 150 440 L 246 440 L 270 464 L 270 640 L 150 640 Z', PAPER, INK, 3);
  [0, 1, 2, 3].forEach((q) => { const y = 484 + q * 28; s += seg(c, 192, y, 254, y, INK, 4) + tick(c, 170, y, 0.55, GREEN, 4, ` stroke-dasharray="44" style="animation:${P}-tk 6s ease-out ${(q * 0.45).toFixed(2)}s infinite"`); });
  s += seg(c, 162, 590, 258, 590, '#8C8676', 2, ' stroke-dasharray="5 6"') + seg(c, 192, 614, 254, 614, '#8C8676', 4) + cross(c, 170, 614, 6, RUST, 4);
  // B. the demonstrations: one screen, then the screens seen behind it
  const screenAt = (j, col, sw) => rect(c, 396 + 12 * j, 500 - 12 * j, 140, 100, { fill: NIGHT, stroke: col, sw, r: 8 });
  const stand = (col) => seg(c, 466, 600, 466, 622, col, 5) + seg(c, 436, 622, 496, 622, col, 5);
  s += G(not(since('screens', 1)), rect(c, 396, 500, 140, 100, { fill: 'none', stroke: EDGE, sw: 3, r: 8, dash: '6 8' }) + stand(EDGE));
  s += G(since('screens', 5), screenAt(4, EDGE, 3) + screenAt(3, EDGE, 3));
  s += G(since('screens', 3), screenAt(2, STONE, 3) + screenAt(1, STONE, 3));
  s += G(since('screens', 1), stand(STONE) + screenAt(0, SKY, 4) + seg(c, 412, 522, 470, 522, SKY, 5)
    + rect(c, 412, 538, 50, 46, { fill: 'rgba(143,199,255,.18)', stroke: 'none', r: 4 }) + rect(c, 472, 538, 50, 18, { fill: 'rgba(143,199,255,.18)', stroke: 'none', r: 4 }) + rect(c, 472, 566, 50, 18, { fill: 'rgba(94,224,181,.24)', stroke: 'none', r: 4 })
    + `<g class="${P}-an" style="animation:${P}-bl 1.6s ease-in-out infinite">` + circle(c, 518, 520, 6, { fill: MINT }) + '</g>');
  // C. the code repository: a folder that fills, with the client's name tag
  const folder = (col, fill, dash) => shape(c, 'M 660 502 L 660 482 L 712 482 L 728 502 Z', fill, col, dash ? 3 : 4, dash ? ' stroke-dasharray="6 8"' : '') + rect(c, 660, 502, 140, 136, { fill, stroke: col, sw: dash ? 3 : 4, r: 8, dash: dash ? '6 8' : '' });
  s += G(not(since('code', 1)), folder(EDGE, 'none', true));
  s += G(since('code', 1), folder(SKY, 'rgba(143,199,255,.08)', false) + glyph(c, 730, 532, SKY) + [0, 1, 2].map((q) => rect(c, 680, 608 - q * 22, 100, 13, { fill: EDGE, stroke: 'none', r: 6 })).join('')
    + curve(c, 'M 796 506 Q 800 480 812 464', AMBER, 3) + tagAt(c, 812, 462));
  [1, 2, 3].forEach((n) => { s += G(since('code', n), rect(c, 680, 608 - (n - 1) * 22, 100, 13, { fill: MINT, stroke: 'none', r: 6 })); });
  // D. the accounts: three keys on a ring (hosting, domain name, stores)
  const keyAt = (q, col, dash) => {
    const x = 930 + q * 60; const d = dash ? ' stroke-dasharray="5 7"' : '';
    return curve(c, `M 990 482 Q ${(990 + x) / 2} 500 ${x} 524`, col, 3, d) + `<circle cx="${f1(c.X(x))}" cy="540" r="16" fill="none" stroke="${col}" stroke-width="5"${d}/>` + seg(c, x, 556, x, 640, col, 5, d) + seg(c, x, 640, x + 14, 640, col, 5, d) + seg(c, x, 620, x + 10, 620, col, 5, d);
  };
  s += circle(c, 990, 462, 20, { fill: 'none', stroke: STONE, sw: 4 });
  [1, 2, 3].forEach((n) => { s += G(not(since('keys', n)), keyAt(n - 1, EDGE, true)) + G(since('keys', n), keyAt(n - 1, MINT, false)); });
  s += G(since('keys', 1), curve(c, 'M 1006 450 Q 1020 438 1030 426', AMBER, 3) + tagAt(c, 1030, 420));
  // names and states of the four things
  const NY = 700; const SY = 740;
  t.names.forEach((n, i) => { s += tx(c, CXS[i], NY, n, { size: 28, fill: C.fg, anchor: 'middle', weight: 500 }); });
  const stat = (i, vs, str, col) => G(vs, fit(c, CXS[i], SY, str, 250, 28, 2, 34, { fill: col, anchor: 'middle' }));
  s += fit(c, CXS[0], SY, t.status.scope, 250, 28, 2, 34, { fill: MINT, anchor: 'middle' });
  s += stat(1, not(since('screens', 1)), t.status.later, STONE) + stat(1, since('screens', 1).filter((v) => HOLD[v].screens === 1), t.status.demo1, SKY) + stat(1, since('screens', 2), t.status.demoN, SKY);
  s += stat(2, not(since('code', 1)), t.status.later, STONE) + stat(2, since('code', 1).filter((v) => HOLD[v].code < 3), t.status.repo, AMBER) + stat(2, since('code', 3), t.status.repoFull, AMBER);
  s += stat(3, not(since('keys', 1)), t.status.later, STONE) + stat(3, since('keys', 1).filter((v) => HOLD[v].keys < 3), t.status.acc, AMBER) + stat(3, since('keys', 3), t.status.accFull, AMBER);
  // the legend of the tag, and what the client holds and decides
  s += tagAt(c, 82, 852) + tx(c, 162, 862, t.legend, { size: 28, fill: AMBER });
  s += tx(c, 80, 930, t.holdLabel, { size: 28, fill: MINT, weight: 500 }) + tx(c, 80, 1076, t.decideLabel, { size: 28, fill: SKY, weight: 500 });
  for (let v = 0; v <= LAST; v += 1) {
    let g = v ? seg(c, KX(0), TY, KX(v), TY, MINT, 7) : '';
    for (let k = 0; k < v; k += 1) g += circle(c, KX(k), TY, 13, { fill: MINT, stroke: INK, sw: 2 });
    g += `<g class="${P}-an" style="animation:${P}-bl 1.8s ease-in-out infinite">` + ring(c, KX(v), TY, 25, AMBER, 3, '6 7') + '</g>' + circle(c, KX(v), TY, 15, { fill: AMBER, stroke: INK, sw: 2 });
    g += fit(c, 80, 328, t.says[v], 1040, 30, 1, 0, { fill: C.fg });
    g += fit(c, 80, 972, t.hold[v], 1040, 30, 2, 40, { fill: C.fg }) + fit(c, 80, 1118, t.decide[v], 1040, 30, 2, 40, { fill: C.fg });
    s += G([v], g, ` data-moment="${v}" data-screens="${HOLD[v].screens ? 1 : 0}" data-repository="${HOLD[v].code ? 1 : 0}" data-accounts="${HOLD[v].keys ? 1 : 0}"`);
  }
  s += footer(c, t, 1228);
  return s + `<style>${[...css].join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. four pillars: in whose name each piece is opened ───────────────────
export const PIECES = ['depot', 'hebergement', 'domaine', 'stores'];
export const A_ON = ['depot', 'hebergement', 'domaine', 'stores'];
// the pieces opened in the client's company's name
export const mine = (st) => PIECES.filter((k) => st[k]);
const icon = (c, k, x, y, col) => {
  if (k === 'depot') return shape(c, `M ${x - 34} ${y - 18} L ${x - 34} ${y - 32} L ${x - 8} ${y - 32} L ${x + 2} ${y - 18} Z`, NIGHT, col, 4) + rect(c, x - 34, y - 18, 68, 50, { fill: NIGHT, stroke: col, sw: 4, r: 5 }) + glyph(c, x, y + 7, col, 0.8);
  if (k === 'hebergement') return [0, 1].map((q) => rect(c, x - 34, y - 30 + q * 34, 68, 26, { fill: NIGHT, stroke: col, sw: 4, r: 5 }) + circle(c, x - 20, y - 17 + q * 34, 4, { fill: col }) + seg(c, x - 6, y - 17 + q * 34, x + 22, y - 17 + q * 34, col, 4)).join('');
  if (k === 'domaine') return circle(c, x, y, 31, { fill: NIGHT, stroke: col, sw: 4 }) + `<ellipse cx="${f1(c.X(x))}" cy="${y}" rx="13" ry="31" fill="none" stroke="${col}" stroke-width="3"/>` + seg(c, x - 31, y, x + 31, y, col, 3);
  return rect(c, x - 23, y - 35, 46, 70, { fill: NIGHT, stroke: col, sw: 4, r: 9 }) + [0, 1, 2, 3].map((q) => rect(c, x - 13 + (q % 2) * 15, y - 22 + Math.floor(q / 2) * 15, 11, 11, { fill: col, stroke: 'none', r: 2 })).join('') + seg(c, x - 7, y + 24, x + 7, y + 24, col, 3);
};

export function appuis(t, rtl, on0 = A_ON) {
  const c = ctx(rtl); const P = 'asa'; const css = []; const H = 1430;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-leave{0%,18%{opacity:.95}62%,100%{opacity:.12}}@keyframes ${P}-bl{0%,100%{opacity:.55}50%{opacity:1}}`);
  PIECES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  css.push(`div${PIECES.map((k) => `[data-t-${k}]`).join('')}>svg .${P}-all{opacity:1}div${PIECES.map((k) => `[data-t-${k}]`).join('')}>svg .${P}-some{opacity:0}`);
  const full = PIECES.every((k) => on0.includes(k));
  // the ground and the pillars
  const PX = [228, 476, 724, 972]; const TOP = 284; const FOOT = 564;
  s += seg(c, 80, FOOT, 1120, FOOT, EDGE, 4);
  PIECES.forEach((k, i) => {
    const x = PX[i]; const live = on0.includes(k);
    // in the client's name: a full pillar with a name plate
    let g = rect(c, x - 82, TOP, 164, 22, { fill: NIGHT, stroke: MINT, sw: 4, r: 4 }) + rect(c, x - 64, TOP + 22, 128, FOOT - TOP - 44, { fill: 'rgba(94,224,181,.1)', stroke: MINT, sw: 4 }) + rect(c, x - 82, FOOT - 22, 164, 22, { fill: NIGHT, stroke: MINT, sw: 4, r: 4 });
    g += icon(c, k, x, 372, MINT);
    g += `<g class="${P}-an" style="animation:${P}-bl ${(2.4 + i * 0.3).toFixed(1)}s ease-in-out infinite">` + rect(c, x - 48, 442, 96, 58, { fill: 'rgba(242,181,68,.18)', stroke: AMBER, sw: 3, r: 6 }) + seg(c, x - 28, 462, x + 28, 462, AMBER, 4) + seg(c, x - 28, 480, x + 12, 480, AMBER, 4) + '</g>';
    g += tx(c, x, 652, t.mine, { size: 28, fill: MINT, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${live ? 1 : 0}">${g}</g>`;
    // in another name: the pillar fades the day the supplier changes
    let o = `<g class="${P}-an" style="animation:${P}-leave ${(4.6 + i * 0.4).toFixed(1)}s ease-in-out infinite">` + rect(c, x - 82, TOP, 164, 22, { fill: 'none', stroke: CORAL, sw: 3, r: 4, dash: '7 8' }) + rect(c, x - 64, TOP + 22, 128, FOOT - TOP - 44, { fill: 'rgba(255,143,122,.07)', stroke: CORAL, sw: 3, dash: '7 8' }) + rect(c, x - 82, FOOT - 22, 164, 22, { fill: 'none', stroke: CORAL, sw: 3, r: 4, dash: '7 8' }) + icon(c, k, x, 372, CORAL) + '</g>';
    o += tx(c, x, 652, t.notmine, { size: 28, fill: CORAL, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-d ${P}-off-${k}" opacity="${live ? 0 : 1}">${o}</g>`;
    s += tx(c, x, 612, t.names[i], { size: 28, fill: C.fg, anchor: 'middle', weight: 500 });
  });
  // the product, on top
  s += tx(c, 120, 186, t.product, { size: 30, fill: C.fg, weight: 500 }) + rect(c, 120, 204, 960, 80, { fill: PANEL, stroke: WALL, sw: 5, r: 10 }) + [0, 1, 2].map((q) => circle(c, 1046 - q * 24, 244, 7, { fill: q === 0 ? MINT : EDGE })).join('');
  PIECES.forEach((k, i) => { const x = PX[i]; s += `<g class="${P}-t ${P}-d ${P}-off-${k}" opacity="${on0.includes(k) ? 0 : 1}">` + curve(c, `M ${x - 8} 207 L ${x + 8} 232 L ${x - 6} 256 L ${x + 8} 281`, CORAL, 4) + '</g>'; });
  // what happens to each piece the day the supplier changes
  s += fit(c, 80, 722, t.day, 1040, 30, 1, 0, { fill: AMBER, weight: 500 });
  PIECES.forEach((k, i) => {
    const y = 794 + i * 112; const live = on0.includes(k);
    s += seg(c, 80, y - 46, 1120, y - 46, 'rgba(255,255,255,.1)', 2) + tx(c, 80, y, t.names[i], { size: 30, fill: C.fg, weight: 500 });
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" data-piece="${k}" data-in-client-name="1" opacity="${live ? 1 : 0}">${fit(c, 380, y, t.on[i], 740, 29, 2, 38, { fill: MINT })}</g>`;
    s += `<g class="${P}-t ${P}-d ${P}-off-${k}" data-piece="${k}" data-in-client-name="0" opacity="${live ? 0 : 1}">${fit(c, 380, y, t.off[i], 740, 29, 2, 38, { fill: CORAL })}</g>`;
  });
  s += rect(c, 80, 1200, 1040, 84, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  s += `<g class="${P}-t ${P}-x ${P}-all" opacity="${full ? 1 : 0}">${tick(c, 122, 1242, 1, MINT, 5) + fit(c, 156, 1252, t.all, 940, 30, 1, 0, { fill: MINT })}</g>`;
  s += `<g class="${P}-t ${P}-d ${P}-some" opacity="${full ? 0 : 1}">${cross(c, 122, 1242, 10, CORAL, 5) + fit(c, 156, 1252, t.some, 940, 30, 1, 0, { fill: CORAL })}</g>`;
  s += footer(c, t, 1340);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. two columns of bars: do the two answers face each other? ───────────
export const SENT = ['phrase', 'liste', 'cahier'];
const D_DEF = 'phrase';
export const LINES = 8;
// what each company wrote on each line of the grid (constructed): 0 nothing, 1 in its own words, 2 an answer to that exact line
export const PAIR = {
  phrase: [[1, 1], [0, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 1], [2, 2]],
  liste: [[2, 2], [1, 0], [2, 2], [0, 1], [1, 2], [0, 1], [1, 0], [2, 2]],
  cahier: [[2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2]],
};
// lines on which both companies answer the same thing
export const facing = (k) => PAIR[k].filter(([a, b]) => a === 2 && b === 2).length;
const DCOL = { phrase: CORAL, liste: AMBER, cahier: MINT };

export function dents(t, rtl, st = D_DEF) {
  const c = ctx(rtl); const P = 'asd'; const css = []; const H = 1264;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-dash{to{stroke-dashoffset:-26}}@keyframes ${P}-bl{0%,100%{opacity:.45}50%{opacity:1}}`);
  SENT.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => SENT.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-sent="${k}" data-lines-facing="${facing(k)}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  each((k, i) => fit(c, 80, 174, t.sent[i], 1040, 28, 1, 0, { fill: DCOL[k] }));
  // the grid: eight lines, and the middle where two answers can meet
  const MID = 820; const A0 = 560; const B1 = 1080; const RY = (i) => 300 + i * 70;
  s += tx(c, 80, 240, t.cols[0], { size: 28, fill: STONE }) + tx(c, (A0 + MID) / 2, 240, t.cols[1], { size: 28, fill: STONE, anchor: 'middle' }) + tx(c, (MID + B1) / 2, 240, t.cols[2], { size: 28, fill: STONE, anchor: 'middle' });
  s += seg(c, MID, 262, MID, RY(LINES - 1) + 34, EDGE, 2, ' stroke-dasharray="3 9"');
  t.lines.forEach((l, i) => { s += seg(c, 80, RY(i) - 35, 1120, RY(i) - 35, 'rgba(255,255,255,.07)', 2) + tx(c, 80, RY(i) + 10, l, { size: 28, fill: C.fg }); });
  // one bar per company and per line; its length says how precisely the line was answered
  const bar = (side, y, lvl, met, q) => {
    const len = [58, 150, 252][lvl]; const x = side ? B1 - len : A0;
    if (lvl === 2) return rect(c, x, y - 15, len, 30, { fill: met ? 'rgba(94,224,181,.2)' : 'rgba(143,199,255,.12)', stroke: met ? MINT : SKY, sw: 3, r: 15 });
    if (lvl === 1) return `<g class="${P}-an" style="animation:${P}-dash ${(1.6 + (q % 3) * 0.3).toFixed(1)}s linear infinite">` + rect(c, x, y - 15, len, 30, { fill: 'none', stroke: STONE, sw: 3, r: 15, dash: '7 6' }) + '</g>';
    return rect(c, x, y - 15, len, 30, { fill: 'none', stroke: EDGE, sw: 3, r: 15, dash: '3 8' });
  };
  each((k) => PAIR[k].map(([a, b], i) => {
    const y = RY(i); const met = a === 2 && b === 2;
    let g = bar(0, y, a, met, i) + bar(1, y, b, met, i + 1);
    if (met) g += `<g class="${P}-an" style="animation:${P}-bl ${(1.8 + (i % 4) * 0.3).toFixed(1)}s ease-in-out infinite">` + circle(c, MID, y, 11, { fill: MINT, stroke: INK, sw: 3 }) + '</g>';
    return `<g data-line="${i + 1}" data-facing="${met ? 1 : 0}">${g}</g>`;
  }).join(''));
  // the count, and what the reader can decide
  each((k, i) => {
    const n = facing(k); const col = DCOL[k];
    let g = tx(c, 1120, 934, c.rtl ? I(`${n}/${LINES}`) : `${n}/${LINES}`, { size: 84, font: 'serif', fill: col, anchor: 'end' });
    g += fit(c, 80, 898, t.count[i], 830, 32, 2, 42, { fill: col });
    g += fit(c, 112, 1088, t.decide[i], 976, 29, 2, 38, { fill: C.fg });
    return g;
  });
  s += rect(c, 80, 990, 1040, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 14 }) + tx(c, 112, 1040, t.decideLabel, { size: 28, fill: STONE });
  s += footer(c, t, 1196);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
export function mainsControls(locale) {
  const t = lang(locale).mains;
  return { type: 'range', label: t.label, min: 0, max: LAST, step: 1, default: M_DEF, format: (v) => t.options[v], readout: (v) => t.say[v] };
}
export function appuisControls(locale) {
  const t = lang(locale).appuis;
  return { type: 'toggles', label: t.label, options: PIECES.map((value, i) => ({ value, label: t.options[i], on: A_ON.includes(value) })), readout: (st) => { const off = PIECES.map((k, i) => (st[k] ? -1 : i)).filter((i) => i >= 0); return off.length === 0 ? t.all : off.length === PIECES.length ? t.none : t.say(PIECES.length - off.length, off.map((i) => t.asks[i])); } };
}
export function dentsControls(locale) {
  const t = lang(locale).dents;
  return { type: 'choice', label: t.label, default: D_DEF, options: SENT.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[SENT.indexOf(st)] };
}
