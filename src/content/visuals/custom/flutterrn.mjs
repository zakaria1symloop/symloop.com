// Bespoke animated figures for the 2027 post "Flutter ou React Native" (choosing without being a developer).
// A geological section for what is written once or twice, an operator's patch bay for what the app needs, a railway
// line for three years of upkeep.
//  coverArt(): the cover; three quotes wired to one portable printer, which prints the only answer that counts.
//  couches():  reader-driven choice (data-choice): native, Flutter, React Native, Kotlin Multiplatform. Five layers
//              cut open on both sides of a fault. One colour across the fault = written once; two colours = twice.
//  besoins():  reader-driven toggles (data-t-*): eight needs, each plugs one cable into one of three panels.
//              Cables drawn in a panel = number shown on it.
//  troisans(): reader-driven range (data-v, 1 to 12): twelve quarters as stations. Every count comes from EVENTS.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the page
// wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const SAND = '#E6BC74';
const MOSS = '#8DC07C';
const LAKE = '#7FB4E3';
const AMET = '#B59BE8';
const GRAN = '#A3ADB5';
const DEEP = '#10171D';
const EDGE = '#2B3640';
const SLATE = '#5C6B78';
const INK = '#17202A';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
// absolute path of x,y pairs only (M L C Q Z), mirrored in RTL
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, d, fill, stroke = 'none', sw = 1, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
// French spacing before ? ! : ; stays with its word when the text wraps
const lines = (c, x, y, str, max, n, dy, o) => wrap(str.replace(/\s([?!:;»])/g, '~$1'), max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l.replace(/~/g, ' '), o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 23, fill: C.fg }) + tx(c, 80, y + 34, t.note, { size: 20, fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'frc'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 290, t.subtitle, 100, 1, 25, { size: 20, fill: C.fg55 });
  css.push(`@keyframes ${P}-go{to{stroke-dashoffset:-48}}@keyframes ${P}-tk{0%,6%{transform:translateY(188px)}62%,94%{transform:translateY(0px)}100%{transform:translateY(188px)}}@keyframes ${P}-bl{0%,100%{opacity:.15}50%{opacity:1}}@keyframes ${P}-ft{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}`);
  // bench
  s += rect(c, 60, 600, 1080, 10, { fill: '#6A4A2C', stroke: 'none', r: 3 }) + rect(c, 60, 610, 1080, 6, { fill: '#3F2B18', stroke: 'none', r: 3 });
  // three quotes, three cables to the printer
  const Q = [[92, 372, LAKE], [222, 352, AMET], [352, 380, MOSS]];
  const ends = [572, 596, 620].map((x, i) => [660, 510 + i * 26]);
  Q.forEach(([x, y, col], i) => {
    const d = `M ${x + 56} ${y + 150} C ${x + 60} ${y + 250}, ${560 - i * 20} ${470 + i * 50}, ${ends[i][0]} ${ends[i][1]}`;
    s += curve(c, d, '#05080A', 11) + curve(c, d, col, 6) + curve(c, d, '#FFFFFF', 3, ` stroke-dasharray="8 40" opacity=".85" style="animation:${P}-go ${f1(1.6 + i * 0.3)}s linear infinite"`);
  });
  Q.forEach(([x, y, col], i) => {
    s += `<g style="animation:${P}-ft ${f1(4 + i * 0.6)}s ease-in-out infinite">` + rect(c, x, y, 112, 150, { fill: '#F4EEDF', stroke: '#CFC4A8', sw: 2, r: 6 }) + rect(c, x, y, 112, 34, { fill: col, stroke: 'none', r: 6 }) + tx(c, x + 56, y + 24, t.quotes[i], { size: t.quoteSize, fill: INK, weight: 500, anchor: 'middle' });
    [56, 76, 96].forEach((dy, j) => { s += seg(c, x + 16, y + dy, x + [96, 80, 90][j], y + dy, '#B9AF97', 5); });
    s += seg(c, x + 60, y + 126, x + 96, y + 126, col, 7) + '</g>';
  });
  // the ticket, behind the printer mouth
  s += `<defs><clipPath id="${P}-cl"><rect x="${f1(c.RX(690, 210))}" y="306" width="210" height="184"/></clipPath></defs><g clip-path="url(#${P}-cl)"><g style="animation:${P}-tk 9s ease-out infinite">`;
  s += rect(c, 704, 314, 182, 220, { fill: '#FBF7EA', stroke: 'none', r: 3 });
  t.ticket.forEach((l, i) => { const y = 350 + i * 38; s += tx(c, 722, y, l, { size: 20, fill: INK, weight: 500 }) + curve(c, `M 844 ${y - 8} L 852 ${y} L 868 ${y - 16}`, '#2F8F5B', 4); });
  s += '</g></g>';
  // printer
  s += rect(c, 660, 486, 270, 114, { fill: '#2C3844', stroke: '#10171D', sw: 3, r: 20 }) + rect(c, 690, 480, 210, 14, { fill: '#0B1014', stroke: '#546270', sw: 2, r: 7 }) + rect(c, 684, 514, 116, 60, { fill: '#1B242C', stroke: '#3C4A56', sw: 2, r: 10 });
  s += circle(c, 846, 544, 20, { fill: SAND }) + circle(c, 892, 544, 12, { fill: '#D9674F' }) + `<circle cx="${f1(c.X(712))}" cy="544" r="7" fill="${MOSS}" style="animation:${P}-bl 1.4s ease-in-out infinite"/>` + seg(c, 734, 536, 782, 536, SLATE, 5) + seg(c, 734, 552, 766, 552, SLATE, 5);
  ends.forEach(([x, y], i) => { s += rect(c, x - 12, y - 9, 26, 18, { fill: '#C9D2D9', stroke: '#10171D', sw: 2, r: 4 }); });
  // the oldest phone of the team, cracked, talking to the printer
  s += rect(c, 1010, 440, 92, 160, { fill: '#20272D', stroke: '#8895A0', sw: 3, r: 14 }) + rect(c, 1020, 462, 72, 108, { fill: '#2E5C73', stroke: 'none', r: 4 }) + curve(c, 'M 1020 480 L 1042 494 L 1036 510 L 1058 528', '#DCEBF2', 2) + curve(c, 'M 1042 494 L 1062 484', '#DCEBF2', 2) + circle(c, 1056, 586, 6, { fill: '#8895A0' }) + rect(c, 1032, 540, 48, 16, { fill: SAND, stroke: 'none', r: 4 });
  [0, 1, 2].forEach((k) => { s += curve(c, `M ${992 - k * 17} ${496 - k * 10} Q ${980 - k * 17} 520 ${992 - k * 17} ${544 + k * 10}`, LAKE, 5, ` style="animation:${P}-bl 1.8s ease-in-out ${f1(k * 0.3)}s infinite"`); });
  s += tx(c, 80, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the layers of a mobile app, cut open ───────────────────────────────
export const CHOICES = ['natif', 'flutter', 'rn', 'kmp'];
export const KIND = {
  natif: ['two', 'two', 'two', 'phone', 'phone'],
  flutter: ['one', 'one', 'small', 'frame', 'phone'],
  rn: ['one', 'one', 'small', 'phone', 'phone'],
  kmp: ['opt', 'one', 'small', 'either', 'phone'],
};
const C_DEF = 'flutter';
// counts of layers; "opt" is the KMP screens layer: twice with native screens, once with Compose Multiplatform;
// "either" is who draws: the phone's controls, or Compose
export function layerCounts(k) {
  const n = (x) => KIND[k].filter((v) => v === x).length;
  const opt = n('opt');
  return { one: [n('one'), n('one') + opt], two: [n('two') + n('small'), n('two') + n('small') + opt], frame: [n('frame'), n('frame') + n('either')], phone: [n('phone'), n('phone') + n('either')] };
}
const span = (a, or) => (a[0] === a[1] ? String(a[0]) : `${a[0]} ${or} ${a[1]}`);

export function couches(t, rtl, st = C_DEF) {
  const c = ctx(rtl); const P = 'frl'; const css = []; const H = 1390;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}`);
  [0, 1, 2, 3, 4].forEach((i) => css.push(`@keyframes ${P}-e${i}{0%,100%{transform:translateY(0px)}50%{transform:translateY(${(i - 2) * 4}px)}}`));
  css.push(`@keyframes ${P}-dr{0%{transform:translateY(0px);opacity:0}8%{opacity:1}78%{transform:translateY(630px);opacity:1}86%,100%{transform:translateY(640px);opacity:0}}@keyframes ${P}-ri{0%,76%{transform:scale(.2);opacity:0}80%{opacity:.9}100%{transform:scale(1.6);opacity:0}}`);
  // textures
  const pat = (id, body, w = 40, h = 40) => `<pattern id="${P}-${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${body}</pattern>`;
  s += '<defs>' + pat('one', '<path d="M0 12 Q10 6 20 12 T40 12 M0 30 Q10 24 20 30 T40 30" fill="none" stroke="rgba(90,55,10,.22)" stroke-width="3"/>')
    + pat('and', '<path d="M0 40 L40 0 M-10 10 L10 -10 M30 50 L50 30" stroke="rgba(20,60,20,.22)" stroke-width="4"/>')
    + pat('ios', '<circle cx="10" cy="10" r="4" fill="rgba(15,45,85,.22)"/><circle cx="30" cy="30" r="4" fill="rgba(15,45,85,.22)"/>')
    + pat('frame', '<path d="M4 30 L14 8 L24 30 Z M26 36 L34 18 L40 36" fill="none" stroke="rgba(50,25,95,.26)" stroke-width="3"/>')
    + pat('phone', '<path d="M6 8 h6 M24 14 h4 M14 26 h5 M32 32 h5 M4 36 h3" stroke="rgba(20,28,34,.35)" stroke-width="4" stroke-linecap="round"/>') + '</defs>';
  // the name of the choice, and its line
  s += rect(c, 80, 122, 1040, 84, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
  // ground
  const A0 = 372; const A1 = 734; const B0 = 762; const B1 = 1120; const TOP = 330; const LH = 112; const GAP = 20;
  const wave = (x, k) => Math.sin(x / 74 + k * 1.7) * 8 + Math.sin(x / 31 + k) * 3;
  const edgeY = (k, i) => (x) => TOP + i * (LH + GAP) + (k ? LH : 0) + wave(x, i + k * 0.35);
  const body = (a, b, i) => {
    const up = []; const dn = []; const top = edgeY(0, i); const bot = edgeY(1, i);
    for (let x = a; x < b; x += 14) { up.push([x, top(x)]); dn.push([x, bot(x)]); }
    up.push([b, top(b)]); dn.push([b, bot(b)]);
    return 'M ' + up.concat(dn.reverse()).map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ') + ' Z';
  };
  const slab = (a, b, i, col, tex) => shape(c, body(a, b, i), col, '#0A0E11', 2.5) + shape(c, body(a, b, i), `url(#${P}-${tex})`);
  // surface: grass lip and the two phones
  const gTop = (x) => TOP - 30 + wave(x, -1) * 0.6;
  const lip = (a, b) => { const up = []; for (let x = a; x <= b; x += 14) up.push(`${f1(x)} ${f1(gTop(x))}`); return `M ${up.join(' L ')} L ${b} ${TOP - 16} L ${a} ${TOP - 16} Z`; };
  s += shape(c, lip(A0, A1), '#4D6B4B') + shape(c, lip(B0, B1), '#4D6B4B');
  [[(A0 + A1) / 2, t.sides[0], MOSS], [(B0 + B1) / 2, t.sides[1], LAKE]].forEach(([x, l, col]) => { s += rect(c, x - 150, 232, 44, 74, { fill: '#1B242B', stroke: col, sw: 3, r: 9 }) + rect(c, x - 143, 244, 30, 46, { fill: col, stroke: 'none', r: 3 }) + tx(c, x - 90, 284, l, { size: 30, font: 'serif', fill: col }); });
  s += tx(c, 80, 284, t.yours, { size: 22, fill: C.fg55 });
  const mid = (i) => TOP + i * (LH + GAP) + LH / 2;
  // layer names
  t.rows.forEach((r, i) => { s += tx(c, 80, mid(i) - 4, r[0], { size: 27, fill: C.fg, weight: 500 }) + tx(c, 80, mid(i) + 28, r[1], { size: 21, fill: C.fg55 }); });
  const COL = { one: SAND, frame: AMET, phone: GRAN };
  const two = (x, i, a, b, w, col, pw = 290) => (col ? rect(c, x - pw / 2, mid(i) - 36, pw, 76, { fill: col, stroke: 'none', r: 38 }) : '') + tx(c, x, mid(i) - 2, a, { size: w, fill: INK, weight: 500, anchor: 'middle' }) + tx(c, x, mid(i) + 28, b, { size: 22, fill: INK, weight: 500, anchor: 'middle' });
  const layer = (k, i, v, cells) => {
    let g = '';
    const ma = (A0 + A1) / 2; const mb = (B0 + B1) / 2;
    if (v === 'one' || v === 'frame') g += slab(A0, B1, i, COL[v], v) + two((A0 + B1) / 2, i, cells[0], t.kinds[v], 29, COL[v], v === 'frame' ? 470 : 400);
    else if (v === 'phone' || v === 'either') g += slab(A0, A1, i, GRAN, 'phone') + slab(B0, B1, i, GRAN, 'phone') + two(ma, i, cells[0], t.kinds[v], 27, GRAN) + two(mb, i, cells[1], t.kinds[v], 27, GRAN) + (v === 'either' ? shape(c, body(A0 + 10, B1 - 10, i), 'none', AMET, 5, ' stroke-dasharray="14 12"') : '');
    else if (v === 'small') {
      g += slab(A0, A1, i, '#3B4348', 'phone') + slab(B0, B1, i, '#3B4348', 'phone');
      [[ma, MOSS, 0], [mb, LAKE, 1]].forEach(([x, col, j]) => { const e = (f) => `<ellipse cx="${f1(c.X(x))}" cy="${f1(mid(i) + 4)}" rx="150" ry="46" fill="${f}" stroke="#0A0E11" stroke-width="2"/>`; g += e(col) + two(x, i, cells[j], t.kinds.small, 27); });
    } else {
      g += slab(A0, A1, i, MOSS, 'and') + slab(B0, B1, i, LAKE, 'ios');
      if (v === 'opt') { g += two(ma, i, cells[0], t.sideOf[0], 29, MOSS, 210) + two(mb, i, cells[1], t.sideOf[1], 29, LAKE, 210) + shape(c, body(A0 + 10, B1 - 10, i), 'none', SAND, 5, ' stroke-dasharray="14 12"'); } else g += two(ma, i, cells[0], t.sideOf[0], 29, MOSS, 210) + two(mb, i, cells[1], t.sideOf[1], 29, LAKE, 210);
    }
    return `<g data-kind="${v}" style="animation:${P}-e${i} 6s ease-in-out infinite">${g}</g>`;
  };
  CHOICES.forEach((k) => { css.push(`[data-choice="${k}"] svg .${P}-c-${k}{opacity:1}`); });
  CHOICES.forEach((k, ki) => {
    s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">` + tx(c, 104, 178, t.names[ki], { size: 40, font: 'serif', fill: SAND }) + tx(c, 1096, 174, t.tags[ki], { size: 25, fill: C.fg, anchor: 'end' });
    KIND[k].forEach((v, i) => { if (i < 4) s += layer(k, i, v, t.cells[k][i]); });
    s += '</g>';
  });
  s += layer('', 4, 'phone', t.system);
  // a tap goes down through the layers
  [430, 1066].forEach((x, j) => { s += `<g style="animation:${P}-dr 4.6s ease-in ${f1(j * 0.9)}s infinite" opacity="0"><circle cx="${f1(c.X(x))}" cy="${TOP - 14}" r="10" fill="#FFF6DC" stroke="#17202A" stroke-width="3"/></g><circle cx="${f1(c.X(x))}" cy="${TOP + 4 * (LH + GAP) + 60}" r="30" fill="none" stroke="#FFF6DC" stroke-width="4" opacity="0" style="transform-box:fill-box;transform-origin:center;animation:${P}-ri 4.6s linear ${f1(j * 0.9)}s infinite"/>`; });
  // legend with counts
  const LY = 1000; const LG = [['one', SAND], ['two', null], ['frame', AMET], ['phone', GRAN]];
  LG.forEach(([k, col], j) => {
    const x = 80 + j * 264; s += rect(c, x, LY, 248, 104, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
    s += col ? rect(c, x + 16, LY + 18, 34, 34, { fill: col, stroke: 'none', r: 6 }) : rect(c, x + 16, LY + 18, 17, 34, { fill: MOSS, stroke: 'none' }) + rect(c, x + 33, LY + 18, 17, 34, { fill: LAKE, stroke: 'none' });
    s += lines(c, x + 16, LY + 84, t.legend[j], 24, 1, 26, { size: 22, fill: C.fg70 });
    CHOICES.forEach((ck) => { s += `<g class="${P}-t ${P}-x ${P}-c-${ck}" data-count="${k}" opacity="${ck === st ? 1 : 0}">` + tx(c, x + 232, LY + 50, rtl ? span(layerCounts(ck)[k], t.or).replace(/\d+/g, (m) => I(m)) : span(layerCounts(ck)[k], t.or), { size: 36, font: 'serif', fill: C.fg, anchor: 'end' }) + '</g>'; });
  });
  // two cards
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 1122, 510, 180, { fill: DEEP, stroke: m ? SAND : EDGE, sw: 2, r: 12 }) + tx(c, x + 24, 1164, t.heads[m], { size: 21, fill: m ? SAND : C.fg55, weight: 500 }); });
  CHOICES.forEach((k, ki) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">` + [0, 1].map((m) => lines(c, 104 + m * 530, 1206, t.cards[ki][m], t.cardMax, 3, 37, { size: 28, fill: C.fg })).join('') + '</g>'; });
  s += footer(c, t, 1340);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the patch bay: eight needs, three panels ───────────────────────────
export const NEEDS = ['scan', 'imprimante', 'base', 'fond', 'carte', 'lecteur', 'notif', 'video'];
export const PANEL = { scan: 0, base: 0, carte: 0, notif: 0, imprimante: 1, lecteur: 1, fond: 2, video: 2 };
export const NEEDS_ON = ['scan', 'imprimante', 'base', 'fond'];
const PCOL = ['#1F8A82', '#C8871E', '#B5432F'];
const PINK = ['#14615B', '#8A5806', '#9A3423'];

export function besoins(t, rtl, on0 = NEEDS_ON) {
  const c = ctx(rtl); const P = 'frb'; const css = []; const H = 1270; const on = (k) => on0.includes(k);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-go{to{stroke-dashoffset:-60}}@keyframes ${P}-la{0%,100%{opacity:.55}50%{opacity:1}}`);
  NEEDS.forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-of-${k}{opacity:0}`));
  // cabinet
  s += rect(c, 80, 124, 1040, 806, { fill: '#4A2F1D', stroke: '#2A1A0F', sw: 3, r: 22 }) + rect(c, 98, 142, 1004, 770, { fill: '#EFE6D2', stroke: '#C9B994', sw: 2, r: 12 });
  [[116, 160], [116, 894]].forEach(([x, y]) => { s += circle(c, x, y, 7, { fill: '#B79A5B', stroke: '#7B6433', sw: 1.5 }) + seg(c, x - 4, y, x + 4, y, '#7B6433', 2); });
  const RY = (i) => 214 + i * 88; const JX = 606;
  // three panels
  const PL = [[164, 318, 4], [498, 190, 2], [704, 190, 2]]; const PX = 800; const PW = 282;
  const socketY = (v, j) => PL[v][0] + (v === 0 ? 54 : 56) + j * (v === 0 ? 70 : 78);
  PL.forEach(([y, h, n], v) => {
    s += rect(c, PX, y, PW, h, { fill: '#F8F2E4', stroke: PCOL[v], sw: 3, r: 14 });
    for (let j = 0; j < n; j += 1) s += circle(c, PX + 34, socketY(v, j), 19, { fill: '#C6AE73', stroke: '#7B6433', sw: 2 }) + circle(c, PX + 34, socketY(v, j), 11, { fill: '#1B1410' });
    s += lines(c, PX + 74, y + 48, t.panels[v], t.panelMax, 3, 30, { size: 25, fill: PINK[v], weight: 500 });
    // one text per number of cables plugged
    const mine = NEEDS.filter((k) => PANEL[k] === v);
    for (let m = 0; m <= n; m += 1) {
      const sel = [];
      for (let b = 0; b < 2 ** n; b += 1) { const set = mine.filter((_, j) => b & (1 << j)); if (set.length === m) sel.push('div' + mine.map((k) => (set.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('') + `>svg .${P}-p${v}n${m}`); }
      css.push(`${sel.join(',')}{opacity:1}`);
      s += `<g class="${P}-t ${P}-x ${P}-p${v}n${m}" data-panel="${v}" data-n="${m}" opacity="${mine.filter(on).length === m ? 1 : 0}">` + tx(c, PX + PW - 22, y + h - 24, num(c, m), { size: 54, font: 'serif', fill: m ? PINK[v] : '#8B8068', anchor: 'end' }) + '</g>';
    }
  });
  // needs: lamp, name, jack
  NEEDS.forEach((k, i) => {
    const y = RY(i); const v = PANEL[k];
    if (i) s += seg(c, 122, y - 44, JX + 34, y - 44, '#D8CBAD', 2);
    s += circle(c, 138, y, 13, { fill: '#8D836C', stroke: '#5E563F', sw: 2 });
    s += tx(c, 168, y - 4, t.names[i], { size: 27, fill: '#241C12', weight: 500 });
    s += circle(c, JX, y, 19, { fill: '#C6AE73', stroke: '#7B6433', sw: 2 }) + circle(c, JX, y, 11, { fill: '#1B1410' });
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">` + tx(c, 168, y + 27, t.off, { size: 21, fill: '#665C48' }) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">` + circle(c, 138, y, 13, { fill: PCOL[v] }) + `<circle cx="${f1(c.X(138))}" cy="${y}" r="7" fill="#FFE9B8" style="animation:${P}-la 1.6s ease-in-out infinite"/>` + tx(c, 168, y + 27, t.notes[i], { size: 22, fill: PINK[v], weight: 500 }) + '</g>';
  });
  // cables on top, one per need
  NEEDS.forEach((k, i) => {
    const v = PANEL[k]; const j = NEEDS.filter((n) => PANEL[n] === v).indexOf(k); const y1 = RY(i); const x2 = PX + 34; const y2 = socketY(v, j);
    const sag = 40 + Math.abs(y2 - y1) * 0.12;
    const d = `M ${JX} ${y1} C ${JX + 78} ${y1 + sag}, ${x2 - 92} ${y2 + sag}, ${x2} ${y2}`;
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" data-cable="${k}" opacity="${on(k) ? 1 : 0}">` + curve(c, d, '#17100A', 13) + curve(c, d, PCOL[v], 9) + curve(c, d, '#FFF6DC', 3.5, ` stroke-dasharray="12 48" style="animation:${P}-go 1.5s linear infinite"`);
    [[JX, y1], [x2, y2]].forEach(([x, y]) => { s += circle(c, x, y, 13, { fill: PCOL[v], stroke: '#17100A', sw: 2.5 }) + circle(c, x, y, 5, { fill: '#FFF6DC' }); });
    s += '</g>';
  });
  // three cards: what to ask for
  [0, 1, 2].forEach((v) => {
    const x = 80 + v * 354; const mine = NEEDS.filter((k) => PANEL[k] === v); const any = mine.some(on);
    const card = (lit) => rect(c, x, 950, 332, 218, { fill: lit ? '#1A1611' : DEEP, stroke: lit ? ['#4FC3B8', '#F0B44F', '#F08A73'][v] : EDGE, sw: lit ? 2.5 : 1.5, r: 12 }) + lines(c, x + 20, 988, t.askHeads[v], 28, 1, 28, { size: 24, fill: ['#4FC3B8', '#F0B44F', '#F08A73'][v], weight: 500 }) + lines(c, x + 20, 1026, t.asks[v], t.askMax, 4, 35, { size: 26, fill: lit ? C.fg : C.fg55 });
    css.push(`${mine.map((k) => `[data-t-${k}] svg .${P}-y${v}`).join(',')}{opacity:1}`);
    s += card(false) + `<g class="${P}-t ${P}-x ${P}-y${v}" opacity="${any ? 1 : 0}">${card(true)}</g>`;
  });
  s += footer(c, t, 1214);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. three years of upkeep, as a railway line ───────────────────────────
export const TYPES = ['store', 'cadre', 'paquet', 'tel'];
// what falls due at each quarter; every count on the drawing is computed from this list
export const EVENTS = [[], ['cadre'], ['store'], ['store'], ['paquet'], ['cadre'], ['store'], ['store', 'tel'], ['paquet'], ['cadre'], ['store'], ['store', 'tel']];
export const tally = (v) => { const all = EVENTS.slice(0, v).flat(); return { by: TYPES.map((k) => all.filter((x) => x === k).length), total: all.length }; };
const V_DEF = 8;
const TCOL = { store: '#F2C14E', cadre: '#8FD0F0', paquet: '#F29B7F', tel: '#B8D8A0' };
function token(k, x, y, r = 25) {
  const D = '#14202A'; const p = (d, f = 'none', w = 3.2) => `<path d="${d}" fill="${f}" stroke="${D}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${TCOL[k]}" stroke="#0A1210" stroke-width="2.5"/>`;
  x = Math.round(x); y = Math.round(y);
  if (k === 'store') g += p(`M ${x - 11} ${y - 5} H ${x + 11} L ${x + 9} ${y + 12} H ${x - 9} Z M ${x - 5} ${y - 5} Q ${x - 5} ${y - 14} ${x} ${y - 14} Q ${x + 5} ${y - 14} ${x + 5} ${y - 5}`);
  else if (k === 'cadre') g += p(`M ${x} ${y - 13} L ${x + 11} ${y - 6} V ${y + 6} L ${x} ${y + 13} L ${x - 11} ${y + 6} V ${y - 6} Z`) + `<circle cx="${x}" cy="${y}" r="4.5" fill="none" stroke="${D}" stroke-width="3"/>`;
  else if (k === 'paquet') g += p(`M ${x - 12} ${y - 6} L ${x} ${y - 12} L ${x + 12} ${y - 6} V ${y + 8} L ${x} ${y + 14} L ${x - 12} ${y + 8} Z M ${x - 12} ${y - 6} L ${x} ${y} L ${x + 12} ${y - 6} M ${x} ${y} V ${y + 14}`, 'none', 2.8);
  else g += `<rect x="${x - 8}" y="${y - 14}" width="16" height="28" rx="4" fill="none" stroke="${D}" stroke-width="3"/>` + p(`M ${x - 2} ${y + 9} H ${x + 2}`);
  return g;
}

export function troisans(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'frt'; const css = []; const H = 1350; const N = EVENTS.length; const sg = rtl ? -1 : 1;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-wh{to{transform:rotate(360deg)}}@keyframes ${P}-pf{0%{transform:translate(0px,0px) scale(.4);opacity:0}20%{opacity:.8}100%{transform:translate(${-34 * sg}px,-52px) scale(1.5);opacity:0}}@keyframes ${P}-sh{0%,100%{transform:translateY(0px)}50%{transform:translateY(-2px)}}@keyframes ${P}-bl{0%,100%{opacity:.4}50%{opacity:1}}`);
  for (let k = 1; k <= N; k += 1) { css.push(`[data-v="${k}"] svg .${P}-s${k}{opacity:1}`); css.push(`${Array.from({ length: N - k + 1 }, (_, i) => `[data-v="${k + i}"] svg .${P}-g${k}`).join(',')}{opacity:1}`); }
  // valley
  s += `<defs><linearGradient id="${P}-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17352F"/><stop offset="1" stop-color="#0F231F"/></linearGradient><clipPath id="${P}-cl"><rect x="80" y="122" width="1040" height="712" rx="18"/></clipPath></defs><rect x="80" y="122" width="1040" height="712" rx="18" fill="url(#${P}-v)"/><g clip-path="url(#${P}-cl)">`;
  for (let i = 0; i < 9; i += 1) s += `<path d="M 60 ${150 + i * 84} Q 300 ${100 + i * 84} 560 ${160 + i * 84} T 1160 ${140 + i * 84}" fill="none" stroke="rgba(160,215,190,.09)" stroke-width="3"/>`;
  s += '</g>';
  // serpentine
  const RYS = [330, 546, 762]; const XS = [230, 480, 730, 980];
  const pos = (k) => { const i = k - 1; const r = Math.floor(i / 4); const j = i % 4; return { r, x: r === 1 ? XS[3 - j] : XS[j], y: RYS[r], dir: r === 1 ? -1 : 1 }; };
  const track = `M 120 ${RYS[0]} L 1000 ${RYS[0]} C 1120 ${RYS[0]}, 1120 ${RYS[1]}, 1000 ${RYS[1]} L 200 ${RYS[1]} C 84 ${RYS[1]}, 84 ${RYS[2]}, 200 ${RYS[2]} L 1080 ${RYS[2]}`;
  s += curve(c, track, '#0A1512', 30) + curve(c, track, '#6E5238', 24, ' stroke-dasharray="7 13" style="stroke-linecap:butt"') + curve(c, track, '#D8E2DC', 13) + curve(c, track, '#22332E', 8);
  t.years.forEach((y, r) => { s += tx(c, 605, RYS[r] - 100, y, { size: 27, font: 'serif', fill: '#CFE8DC', anchor: 'middle' }); });
  // stations, signal masts, tokens
  for (let k = 1; k <= N; k += 1) {
    const q = pos(k); const ev = EVENTS[k - 1];
    s += rect(c, q.x - 40, q.y + 18, 80, 34, { fill: '#0E1A17', stroke: '#3E5A50', sw: 2, r: 8 }) + tx(c, q.x, q.y + 43, num(c, t.q + k), { size: 23, fill: '#CFE8DC', anchor: 'middle' });
    const spread = ev.length === 2 ? 32 : 0;
    ev.forEach((e, j) => {
      const tx0 = q.x + (j ? spread : -spread); const ty = q.y - 110;
      s += seg(c, tx0, q.y - 10, tx0, ty + 26, '#5E7A70', 4);
      s += `<g opacity=".28">${token(e, c.X(tx0), ty)}</g><g class="${P}-t ${P}-x ${P}-g${k}" data-token="${e}" data-q="${k}" opacity="${k <= v0 ? 1 : 0}">${token(e, c.X(tx0), ty)}</g>`;
    });
    if (!ev.length) s += seg(c, q.x, q.y - 10, q.x, q.y - 84, '#5E7A70', 4) + shape(c, `M ${q.x} ${q.y - 128} L ${q.x + 52} ${q.y - 112} L ${q.x} ${q.y - 96} Z`, '#F4EEDF', '#0A1210', 2) + seg(c, q.x, q.y - 84, q.x, q.y - 128, '#5E7A70', 4);
  }
  // the train
  const engine = () => `<g style="animation:${P}-sh .7s ease-in-out infinite"><rect x="-58" y="-44" width="40" height="34" rx="5" fill="#8E2F24" stroke="#140806" stroke-width="2.5"/><rect x="-50" y="-37" width="24" height="15" rx="2" fill="#FBE7B2"/><rect x="-18" y="-36" width="58" height="26" rx="10" fill="#C9483A" stroke="#140806" stroke-width="2.5"/><rect x="16" y="-52" width="13" height="18" rx="3" fill="#2A1512"/><circle cx="43" cy="-24" r="5" fill="#FFE9B8"/><path d="M 40 -12 L 54 -2 L 40 -2 Z" fill="#2A1512"/><rect x="-60" y="-12" width="102" height="8" rx="3" fill="#2A1512"/></g>`
    + [-44, -20, 8, 30].map((x) => `<g transform="translate(${x} -2)"><g style="animation:${P}-wh 1.1s linear infinite"><circle cx="0" cy="0" r="10" fill="#E8DCC0" stroke="#140806" stroke-width="3"/><path d="M -8 0 H 8 M 0 -8 V 8" stroke="#140806" stroke-width="2"/></g></g>`).join('')
    + [0, 1, 2].map((k) => `<circle cx="22" cy="-60" r="9" fill="#E6EEEA" opacity="0" style="transform-box:fill-box;transform-origin:center;animation:${P}-pf 2.1s ease-out ${f1(k * 0.7)}s infinite"/>`).join('');
  for (let k = 1; k <= N; k += 1) { const q = pos(k); s += `<g class="${P}-t ${P}-x ${P}-s${k}" opacity="${k === v0 ? 1 : 0}"><g transform="translate(${f1(c.X(q.x))} ${q.y}) scale(${q.dir * sg} 1)">${engine()}</g>` + rect(c, q.x - 40, q.y + 18, 80, 34, { fill: '#F2C14E', stroke: 'none', r: 8 }) + tx(c, q.x, q.y + 43, num(c, t.q + k), { size: 23, fill: INK, anchor: 'middle', weight: 500 }) + '</g>'; }
  // four depots
  TYPES.forEach((k, j) => {
    const x = 80 + j * 264; s += rect(c, x, 850, 248, 124, { fill: DEEP, stroke: TCOL[k], sw: 2, r: 12 }) + token(k, c.X(x + 46), 896) + lines(c, x + 20, 956, t.types[j], 26, 1, 24, { size: 22, fill: C.fg70 });
    for (let v = 1; v <= N; v += 1) s += `<g class="${P}-t ${P}-x ${P}-s${v}" data-depot="${k}" opacity="${v === v0 ? 1 : 0}">` + tx(c, x + 226, 914, num(c, tally(v).by[j]), { size: 46, font: 'serif', fill: TCOL[k], anchor: 'end' }) + '</g>';
  });
  // total
  s += rect(c, 80, 992, 1040, 70, { fill: '#13201C', stroke: EDGE, sw: 1.5, r: 12 });
  // cards
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 1080, 510, 182, { fill: DEEP, stroke: m ? '#8FD0F0' : EDGE, sw: 2, r: 12 }) + tx(c, x + 24, 1120, t.heads[m], { size: 21, fill: m ? '#8FD0F0' : C.fg55, weight: 500 }); });
  for (let v = 1; v <= N; v += 1) s += `<g class="${P}-t ${P}-x ${P}-s${v}" opacity="${v === v0 ? 1 : 0}">` + tx(c, 104, 1037, t.total(num(c, tally(v).total), num(c, v)), { size: 28, font: 'serif', fill: '#F2C14E' }) + [0, 1].map((m) => lines(c, 104 + m * 530, 1162, t.cards[v - 1][m], t.cardMax, 3, 37, { size: 28, fill: C.fg })).join('') + '</g>';
  s += footer(c, t, 1302);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    couches: { label: 'Le devis propose', options: ['Natif (Swift, Kotlin)', 'Flutter', 'React Native', 'Kotlin Multiplatform'], read: {
      natif: 'Natif : trois couches écrites deux fois, deux fournies par le téléphone. Vous payez deux fois le travail et vous touchez chaque système sans intermédiaire. Demandez qui tient les deux codes à jour.',
      flutter: 'Flutter : écrans et règles écrits une fois, le moteur dessine lui-même les boutons. Une pièce par système s’ajoute si un appareil l’exige. Demandez laquelle.',
      rn: 'React Native : écrans et règles écrits une fois, et ce sont les vues du téléphone qui s’affichent. Une pièce par système s’ajoute si un appareil l’exige. Demandez laquelle.',
      kmp: 'Kotlin Multiplatform : les règles écrites une fois. Les écrans restent natifs, donc deux fois, ou se partagent avec Compose Multiplatform. Demandez laquelle des deux voies est dans le devis.',
    } },
    besoins: { label: 'L’application doit', options: ['Scanner', 'Imprimer en Bluetooth', 'Travailler sans réseau', 'Suivre écran éteint', 'Afficher une carte', 'Lire par gâchette', 'Notifier', 'Passer de la vidéo'],
      none: 'Aucun besoin branché : une application qui affiche et remplit des fiches se fait très bien des deux côtés, et parfois en page installable.',
      sum: (a, b, d) => `${a + b + d} besoin${a + b + d > 1 ? 's' : ''} branché${a + b + d > 1 ? 's' : ''} : ${a} avec un paquet prêt, ${b} avec une petite partie native, ${d} à essayer d’abord sur le vrai téléphone. `,
      tail: ['Rien ici ne sépare vraiment Flutter et React Native : regardez l’équipe.', 'La partie native se demande noir sur blanc : qui l’écrit, pour quels modèles, et qui la reprend.', 'Commencez par l’essai : c’est lui qui décidera, avant le nom du cadre.'] },
    troisans: { label: 'Le trimestre', fmt: (v) => `T${v}`, read: (v, q, ev) => `Trimestre ${v} : ${ev}. Depuis la mise en service, ${q.total} échéance${q.total > 1 ? 's' : ''} : ${q.by[0]} des stores, ${q.by[1]} du cadre, ${q.by[2]} de paquet, ${q.by[3]} de téléphone.`, none: 'rien à faire, les versions viennent d’être écrites', names: { store: 'une demande des stores', cadre: 'une nouvelle version du cadre', paquet: 'un paquet à remplacer', tel: 'un vieux modèle qui sort de la liste' }, and: ' et ' },
  },
  en: {
    couches: { label: 'The quote offers', options: ['Native (Swift, Kotlin)', 'Flutter', 'React Native', 'Kotlin Multiplatform'], read: {
      natif: 'Native: three layers written twice, two supplied by the phone. The work is done twice and you reach each system with nothing in between. Ask who keeps both codebases up to date.',
      flutter: 'Flutter: screens and rules written once, and the engine draws the buttons itself. One piece per system is added if a device requires it. Ask which.',
      rn: 'React Native: screens and rules written once, and the phone’s own views are shown. One piece per system is added if a device requires it. Ask which.',
      kmp: 'Kotlin Multiplatform: rules written once. Screens stay native, hence twice, or are shared with Compose Multiplatform. Ask which of the two routes is in the quote.',
    } },
    besoins: { label: 'The app must', options: ['Scan', 'Print over Bluetooth', 'Work offline', 'Track, screen off', 'Show a map', 'Read by trigger', 'Notify', 'Play video'],
      none: 'No need plugged in: an app that shows and fills records is done very well on either side, and sometimes as an installable page.',
      sum: (a, b, d) => `${a + b + d} need${a + b + d > 1 ? 's' : ''} plugged in: ${a} with a ready-made package, ${b} with a small native part, ${d} to test first on the real phone. `,
      tail: ['Nothing here really separates Flutter from React Native: look at the team.', 'Have the native part written down: who writes it, for which models, and who takes it over.', 'Start with the test: it will decide, ahead of the name of the framework.'] },
    troisans: { label: 'The quarter', fmt: (v) => `Q${v}`, read: (v, q, ev) => `Quarter ${v}: ${ev}. Since going live, ${q.total} item${q.total === 1 ? '' : 's'}: ${q.by[0]} from the stores, ${q.by[1]} from the framework, ${q.by[2]} for packages, ${q.by[3]} for phones.`, none: 'nothing due, the versions have just been written down', names: { store: 'a store requirement', cadre: 'a new framework version', paquet: 'a package to replace', tel: 'an old model leaving the list' }, and: ' and ' },
  },
  ar: {
    couches: { label: 'يقترح العرض', options: ['أصلي (Swift وKotlin)', 'Flutter', 'React Native', 'Kotlin Multiplatform'], read: {
      natif: `التطبيق الأصلي: ${I(3)} طبقات تُكتب مرتين، وطبقتان يوفرهما الهاتف. يُنجز العمل مرتين، وتصل إلى كل نظام بلا وسيط. اسأل من يبقي الكودين محدَّثين.`,
      flutter: `${I('Flutter')}: الشاشات والقواعد تُكتب مرة واحدة، والمحرك يرسم الأزرار بنفسه. وتضاف قطعة لكل نظام إذا فرضها جهاز ما. اسأل أي قطعة.`,
      rn: `${I('React Native')}: الشاشات والقواعد تُكتب مرة واحدة، وما يظهر هو عناصر الهاتف نفسها. وتضاف قطعة لكل نظام إذا فرضها جهاز ما. اسأل أي قطعة.`,
      kmp: `${I('Kotlin Multiplatform')}: القواعد تُكتب مرة واحدة. وتبقى الشاشات أصلية، أي مرتين، أو تُشارَك بواسطة ${I('Compose Multiplatform')}. اسأل أي الطريقين في العرض.`,
    } },
    besoins: { label: 'على التطبيق أن', options: ['يمسح الرمز', 'يطبع بالبلوتوث', 'يعمل دون شبكة', 'يتتبع والشاشة مطفأة', 'يعرض خريطة', 'يقرأ بزر القارئ', 'يرسل إشعارات', 'يعرض فيديو'],
      none: 'لا حاجة موصولة: التطبيق الذي يعرض بطاقات ويملؤها يُنجز جيداً من الجهتين، وأحياناً صفحةً قابلة للتثبيت.',
      sum: (a, b, d) => `الحاجات الموصولة: ${I(a + b + d)}. بحزمة جاهزة: ${I(a)}، بجزء أصلي صغير: ${I(b)}، تُجرَّب أولاً على الهاتف الحقيقي: ${I(d)}. `,
      tail: [`لا شيء هنا يفصل حقاً بين ${I('Flutter')} و${I('React Native')}: انظر إلى الفريق.`, 'اطلب الجزء الأصلي مكتوباً: من يكتبه، ولأي طرازات، ومن يستلمه بعده.', 'ابدأ بالتجربة: هي التي ستحسم قبل اسم الإطار.'] },
    troisans: { label: 'الثلاثي', fmt: (v) => `${I(v)}`, read: (v, q, ev) => `الثلاثي ${I(v)}: ${ev}. ومنذ الانطلاق بلغ عدد الاستحقاقات ${I(q.total)}: المتاجر ${I(q.by[0])}، والإطار ${I(q.by[1])}، والحزم ${I(q.by[2])}، والهواتف ${I(q.by[3])}.`, none: 'لا شيء مستحق، فقد كُتبت النسخ للتو', names: { store: 'طلب من المتاجر', cadre: 'نسخة جديدة من الإطار', paquet: 'حزمة تُستبدل', tel: 'طراز قديم يخرج من القائمة' }, and: '، و' },
  },
};
const lang = (l) => CTRL[l] || CTRL.fr;
export function couchesControls(locale) {
  const t = lang(locale).couches;
  return { type: 'choice', label: t.label, default: C_DEF, options: CHOICES.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.read[st] };
}
export function besoinsControls(locale) {
  const t = lang(locale).besoins;
  return { type: 'toggles', label: t.label, options: NEEDS.map((value, i) => ({ value, label: t.options[i], on: NEEDS_ON.includes(value) })), readout: (st) => { const [a, b, d] = [0, 1, 2].map((v) => NEEDS.filter((k) => st[k] && PANEL[k] === v).length); return a + b + d ? t.sum(a, b, d) + t.tail[d ? 2 : b ? 1 : 0] : t.none; } };
}
export function troisansControls(locale) {
  const t = lang(locale).troisans;
  return { type: 'range', label: t.label, min: 1, max: EVENTS.length, step: 1, default: V_DEF, format: (v) => t.fmt(v), readout: (v) => { const ev = EVENTS[v - 1]; return t.read(v, tally(v), ev.length ? ev.map((e) => t.names[e]).join(t.and) : t.none); } };
}

// ── drawn strings ─────────────────────────────────────────────────────────
export const STRINGS = {
  fr: {
    cover: { eyebrow: 'Application mobile · trois devis · Algérie · 2027', title: ['Flutter ou React Native', 'trois devis, un vrai essai'], subtitle: 'Choisir sans être développeur : ce que le téléphone doit faire, qui maintiendra, comment sortir', quotes: ['Flutter', 'React N.', 'Natif'], quoteSize: 19, ticket: ['scan', 'sans réseau', 'arabe', 'imprimé'] },
    couches: {
      title: 'Ce qui s’écrit une fois, deux fois, ou vient tout fait',
      alt: "Coupe géologique d'une application mobile, Android d'un côté d'une faille, iPhone de l'autre. Cinq couches : écrans, règles et données, pièces pour les appareils, dessin des boutons, système et matériel. En natif, trois couches s'écrivent deux fois. Avec Flutter, écrans et règles s'écrivent une fois et le moteur Flutter dessine. Avec React Native, écrans et règles s'écrivent une fois et les vues du téléphone s'affichent. Avec Kotlin Multiplatform, les règles s'écrivent une fois, les écrans une ou deux fois.",
      header: 'Une couleur qui traverse la faille : écrit une fois. Deux couleurs : écrit deux fois.', yours: 'VU DE VOTRE CÔTÉ', sides: ['Android', 'iPhone'],
      names: ['Natif', 'Flutter', 'React Native', 'Kotlin Multiplatform'], tags: ['deux applications, deux langages', 'un code, un moteur qui dessine', 'un code, les vues du téléphone', 'des règles communes, écrans au choix'],
      rows: [['Écrans', 'ce que l’on voit'], ['Règles et données', 'calculs, base, envois'], ['Pièces d’appareil', 'imprimante, lecteur'], ['Dessin des boutons', 'qui trace l’écran'], ['Système', 'et matériel']],
      kinds: { one: 'écrit une fois', frame: 'fourni par le cadre', phone: 'fourni par le téléphone', small: 'si un appareil l’exige', either: 'le téléphone, ou Compose' }, sideOf: ['pour Android', 'pour iPhone'],
      cells: { natif: [['Kotlin', 'Swift'], ['Kotlin', 'Swift'], ['Kotlin', 'Swift'], ['commandes Android', 'commandes iOS']], flutter: [['Dart'], ['Dart'], ['Kotlin', 'Swift'], ['moteur Flutter, dans l’application']], rn: [['React, en JavaScript'], ['JavaScript'], ['Kotlin', 'Swift'], ['vues Android', 'vues iOS']], kmp: [['Kotlin', 'Swift'], ['Kotlin, partagé'], ['Kotlin', 'Swift'], ['dessin Android', 'dessin iOS']] },
      system: ['caméra · Bluetooth', 'caméra · Bluetooth'], legend: ['écrit une fois', 'écrit deux fois', 'vient du cadre', 'vient du téléphone'], or: 'ou', heads: ['CE QUE CELA VOUS DONNE', 'À DEMANDER DANS LE DEVIS'], cardMax: 34,
      cards: [
        ['Aucun intermédiaire avec le système. Chaque nouveauté est là tout de suite.', 'Deux personnes ou une seule ? Qui écrit chaque règle la seconde fois ?'],
        ['Le même écran partout, dessiné par le moteur embarqué dans l’application.', 'Les pièces Kotlin et Swift prévues, et l’écran en arabe montré.'],
        ['Les vues du téléphone, commandées par un code que lit une équipe React.', 'Les pièces Kotlin et Swift prévues, la version et sa date de fin de suivi.'],
        ['Une application Kotlin existante garde ses règles et gagne l’iPhone.', 'Écrans natifs ou Compose sur iPhone ? Qui lit le Swift chez vous ?'],
      ],
      line1: 'Le téléphone, lui, ne change pas : la dernière couche est la même pour les quatre.', note: 'D’après les documentations officielles lues le 3 décembre 2026 · schéma simplifié.',
    },
    besoins: {
      title: 'Huit besoins, trois prises : ce que chacun demande',
      alt: "Un standard à fiches. Huit besoins à gauche : scanner à la caméra, imprimante Bluetooth, base hors réseau, position écran éteint, carte, gâchette d'un terminal, notifications, vidéo. Chaque besoin allumé branche un câble dans l'un de trois panneaux : paquet prêt, petite partie native, à essayer d'abord. Le nombre écrit sur chaque panneau est celui des câbles branchés. Jugement construit.",
      header: 'Jugement construit, pour préparer vos questions · à vérifier sur le vrai téléphone', off: 'pas demandé',
      names: ['Scanner à la caméra', 'Imprimante Bluetooth', 'Base sans réseau', 'Position, écran éteint', 'Carte et itinéraire', 'Gâchette d’un terminal', 'Notifications', 'Vidéo longue ou en direct'],
      notes: ['étiquette pliée, peu de lumière', 'le modèle exact décide', 'la règle de conflit reste à écrire', 'le système peut l’endormir', 'compte et clé à votre nom', 'souvent propre à la marque', 'à vérifier application fermée', 'le réseau et la chaleur décident'],
      panels: ['Paquet prêt', 'Petite partie native', 'À essayer d’abord'], panelMax: 14, askHeads: ['Paquet prêt', 'Petite partie native', 'À essayer d’abord'], askMax: 23,
      asks: ['Son nom, sa dernière version, son propriétaire, et ce qui le remplacerait.', 'Qui l’écrit, en Kotlin et en Swift, pour quels modèles, et qui la reprend.', 'Deux jours, l’appareil exact, le téléphone le plus ancien de l’équipe.'],
      line1: 'Les mêmes prises existent en Flutter et en React Native. En natif, la pièce native est le code lui-même.', note: 'Exemple construit : la société de distribution allume les quatre premiers besoins.',
    },
    troisans: {
      title: 'Trois ans après la mise en service : ce qui arrive en gare',
      alt: "Une ligne de chemin de fer de douze gares, douze trimestres. À chaque gare, des échéances : demande des stores, version du cadre, paquet à remplacer, vieux téléphone qui sort de la liste. Total au douzième trimestre : treize échéances, six des stores, trois du cadre, deux de paquet, deux de téléphone. Exemple construit.",
      header: 'Exemple construit · les échéances réelles se lisent sur les pages officielles', years: ['Année 1', 'Année 2', 'Année 3'], q: 'T', types: ['stores', 'cadre et outils', 'paquets', 'téléphones'],
      total: (n, v) => `Après ${v} trimestre${v === '1' ? '' : 's'} : ${n} échéance${n === '1' || n === '0' ? '' : 's'} traitée${n === '1' || n === '0' ? '' : 's'}`, heads: ['CE TRIMESTRE', 'À ÉCRIRE AU CONTRAT'], cardMax: 34,
      cards: [
        ['Mise en service. Toutes les versions sont notées, avec leur date.', 'Le fichier des versions fait partie de ce qui vous est remis.'],
        ['Première montée de version du cadre, pendant qu’elle est petite.', 'Une montée de version prévue, testée sur vos téléphones.'],
        ['Le store Android demande un niveau cible plus récent.', 'Qui lit les pages des stores, et qui vous prévient ?'],
        ['Le store d’Apple demande un outil de construction plus récent.', 'Sur quel ordinateur construit-on, et à qui est-il ?'],
        ['Le paquet de l’imprimante n’est plus suivi : on le remplace.', 'La liste des paquets est relue deux fois par an.'],
        ['Deuxième montée de version. Les écrans d’arabe sont revus.', 'Une liste d’écrans à rejouer après chaque montée.'],
        ['Nouveau niveau cible : la position écran éteint est à retester.', 'Chaque échéance a un nom, une date et un essai.'],
        ['Outil d’Apple à jour, et un vieux modèle sort de la liste.', 'La liste des modèles couverts, revue chaque année.'],
        ['Le paquet de carte change de propriétaire : on tranche.', 'Pour chaque paquet important, un remplaçant connu.'],
        ['Troisième montée de version, sur un code resté à jour.', 'Construire depuis zéro sur un ordinateur neuf, montré.'],
        ['Le store Android demande encore un niveau de plus.', 'Le compte de store est au nom de votre entreprise.'],
        ['Outil d’Apple, un second vieux modèle, et le bilan des trois ans.', 'La passation est rejouée avec une autre personne.'],
      ],
      line1: 'En natif, la case « cadre » devient celle des langages et des outils. Les trois autres restent.', note: 'Exemple construit : treize échéances en douze trimestres, aucune durée annoncée.',
    },
  },
  en: {
    cover: { eyebrow: 'Mobile app · three quotes · Algeria · 2027', title: ['Flutter or React Native', 'three quotes, one real test'], subtitle: 'Choosing without being a developer: what the phone must do, who will maintain, how to leave', quotes: ['Flutter', 'React N.', 'Native'], quoteSize: 19, ticket: ['scan', 'offline', 'Arabic', 'printed'] },
    couches: {
      title: 'What is written once, twice, or comes ready-made',
      alt: 'A geological section of a mobile app, Android on one side of a fault, iPhone on the other. Five layers: screens, rules and data, device pieces, drawing of the buttons, system and hardware. Native: three layers are written twice. Flutter: screens and rules once, the Flutter engine draws. React Native: screens and rules once, the phone’s views are shown. Kotlin Multiplatform: rules once, screens once or twice.',
      header: 'One colour across the fault: written once. Two colours: written twice.', yours: 'SEEN FROM YOUR SIDE', sides: ['Android', 'iPhone'],
      names: ['Native', 'Flutter', 'React Native', 'Kotlin Multiplatform'], tags: ['two apps, two languages', 'one code, an engine that draws', 'one code, the phone’s own views', 'shared rules, screens as you choose'],
      rows: [['Screens', 'what people see'], ['Rules and data', 'sums, database, sync'], ['Device pieces', 'printer, reader'], ['Drawing buttons', 'who paints the screen'], ['System', 'and hardware']],
      kinds: { one: 'written once', frame: 'supplied by the framework', phone: 'supplied by the phone', small: 'if a device needs it', either: 'the phone, or Compose' }, sideOf: ['for Android', 'for iPhone'],
      cells: { natif: [['Kotlin', 'Swift'], ['Kotlin', 'Swift'], ['Kotlin', 'Swift'], ['Android controls', 'iOS controls']], flutter: [['Dart'], ['Dart'], ['Kotlin', 'Swift'], ['Flutter engine, inside the app']], rn: [['React, in JavaScript'], ['JavaScript'], ['Kotlin', 'Swift'], ['Android views', 'iOS views']], kmp: [['Kotlin', 'Swift'], ['Kotlin, shared'], ['Kotlin', 'Swift'], ['drawn on Android', 'drawn on iOS']] },
      system: ['camera · Bluetooth', 'camera · Bluetooth'], legend: ['written once', 'written twice', 'from the framework', 'from the phone'], or: 'or', heads: ['WHAT IT GIVES YOU', 'TO ASK IN THE QUOTE'], cardMax: 34,
      cards: [
        ['Nothing between you and the system. Every novelty is there at once.', 'Two people or one? Who writes each rule the second time?'],
        ['The same screen everywhere, drawn by the engine carried in the app.', 'The Kotlin and Swift pieces planned, and the Arabic screen shown.'],
        ['The phone’s own views, driven by code that a React team can read.', 'The Kotlin and Swift pieces planned, the version and its support end.'],
        ['An existing Kotlin app keeps its rules and gains the iPhone.', 'Native screens or Compose on iPhone? Who reads Swift on your side?'],
      ],
      line1: 'The phone itself does not change: the last layer is the same for all four.', note: 'From the official documentation read on 3 December 2026 · simplified drawing.',
    },
    besoins: {
      title: 'Eight needs, three panels: what each one asks for',
      alt: 'An operator’s patch bay. Eight needs on the left: camera scanning, Bluetooth printer, offline database, location with the screen off, map, terminal trigger, notifications, video. Each lit need plugs one cable into one of three panels: ready-made package, small native part, test first. The number on each panel is the number of cables plugged in. Constructed judgement.',
      header: 'Constructed judgement, to prepare your questions · check it on the real phone', off: 'not requested',
      names: ['Scan with the camera', 'Bluetooth printer', 'Offline database', 'Location, screen off', 'Map and route', 'Terminal trigger', 'Notifications', 'Long or live video'],
      notes: ['creased label, poor light', 'the exact model decides', 'the conflict rule is yours to write', 'the system may put it to sleep', 'account and key in your name', 'often specific to the maker', 'check with the app closed', 'network and heat decide'],
      panels: ['Ready-made package', 'Small native part', 'Test first'], panelMax: 13, askHeads: ['Ready-made package', 'Small native part', 'Test first'], askMax: 23,
      asks: ['Its name, latest release, owner, and what would replace it.', 'Who writes it, in Kotlin and Swift, for which models, and who takes it over.', 'Two days, the exact device, the oldest phone in your team.'],
      line1: 'The same panels exist in Flutter and in React Native. In native, the native part is the code itself.', note: 'Constructed example: the distribution company lights the first four needs.',
    },
    troisans: {
      title: 'Three years after going live: what pulls into the station',
      alt: 'A railway line with twelve stations, twelve quarters. At each station, items due: a store requirement, a framework version, a package to replace, an old phone leaving the list. Total at the twelfth quarter: thirteen items, six from the stores, three from the framework, two packages, two phones. Constructed example.',
      header: 'Constructed example · the real dates are on the official pages', years: ['Year 1', 'Year 2', 'Year 3'], q: 'Q', types: ['stores', 'framework, tools', 'packages', 'phones'],
      total: (n, v) => `After ${v} quarter${v === '1' ? '' : 's'}: ${n} item${n === '1' ? '' : 's'} dealt with`, heads: ['THIS QUARTER', 'TO PUT IN THE CONTRACT'], cardMax: 34,
      cards: [
        ['Going live. Every version is written down, with its date.', 'The file of versions is part of what is handed to you.'],
        ['First framework upgrade, while it is still small.', 'One planned upgrade, tested on your phones.'],
        ['The Android store asks for a more recent target level.', 'Who reads the store pages, and who tells you?'],
        ['Apple’s store asks for a more recent build tool.', 'Which computer builds the app, and whose is it?'],
        ['The printer package is no longer followed: it is replaced.', 'The package list is reviewed twice a year.'],
        ['Second upgrade. The Arabic screens are checked again.', 'A list of screens to replay after each upgrade.'],
        ['New target level: location with the screen off is retested.', 'Each item has a name, a date and a test.'],
        ['Apple’s tool updated, and one old model leaves the list.', 'The list of models covered, reviewed every year.'],
        ['The map package changes owner: a decision is made.', 'For each important package, a known replacement.'],
        ['Third upgrade, on code that stayed up to date.', 'Building from zero on a new computer, shown to you.'],
        ['The Android store asks for one more level.', 'The store account is in your company’s name.'],
        ['Apple’s tool, a second old model, and the three-year review.', 'The handover is replayed with another person.'],
      ],
      line1: 'In native, the “framework” box becomes languages and tools. The other three stay.', note: 'Constructed example: thirteen items in twelve quarters, no duration announced.',
    },
  },
  ar: {
    cover: { eyebrow: 'تطبيق هاتف · ثلاثة عروض · الجزائر · ' + I('2027'), title: [I('Flutter') + ' أم ' + I('React Native'), 'ثلاثة عروض وتجربة حقيقية'], subtitle: 'الاختيار دون أن تكون مبرمجاً: ما على الهاتف أن يفعله، ومن سيتولى الصيانة، وكيف تخرج', quotes: ['Flutter', I('React N.'), 'أصلي'], quoteSize: 19, ticket: ['مسح', 'دون شبكة', 'عربية', 'طباعة'] },
    couches: {
      title: 'ما يُكتب مرة، وما يُكتب مرتين، وما يأتي جاهزاً',
      alt: `مقطع جيولوجي لتطبيق هاتف: أندرويد على جانب صدع، وآيفون على الجانب الآخر. خمس طبقات: الشاشات، والقواعد والبيانات، وقطع الأجهزة، ورسم الأزرار، والنظام والعتاد. في الأصلي تُكتب ثلاث طبقات مرتين. مع ${I('Flutter')} تُكتب الشاشات والقواعد مرة ويرسم المحرك. مع ${I('React Native')} تُكتب الشاشات والقواعد مرة وتظهر عناصر الهاتف. مع ${I('Kotlin Multiplatform')} تُكتب القواعد مرة، والشاشات مرة أو مرتين.`,
      header: 'لون واحد يعبر الصدع: كُتب مرة واحدة. لونان: كُتب مرتين.', yours: 'من جهتك أنت', sides: ['أندرويد', 'آيفون'],
      names: ['أصلي', I('Flutter'), I('React Native'), I('Kotlin Multiplatform')], tags: ['تطبيقان بلغتين', 'كود واحد ومحرك يرسم', 'كود واحد وعناصر الهاتف', 'قواعد مشتركة والشاشات باختيارك'],
      rows: [['الشاشات', 'ما يراه الناس'], ['القواعد والبيانات', 'حساب وقاعدة وإرسال'], ['قطع الأجهزة', 'طابعة، قارئ'], ['رسم الأزرار', 'من يرسم الشاشة'], ['النظام', 'والعتاد']],
      kinds: { one: 'يُكتب مرة واحدة', frame: 'يوفره الإطار', phone: 'يوفره الهاتف', small: 'إذا فرضها جهاز', either: 'الهاتف أو ' + I('Compose') }, sideOf: ['لأندرويد', 'لآيفون'],
      cells: { natif: [[I('Kotlin'), I('Swift')], [I('Kotlin'), I('Swift')], [I('Kotlin'), I('Swift')], ['عناصر أندرويد', 'عناصر ' + I('iOS')]], flutter: [[I('Dart')], [I('Dart')], [I('Kotlin'), I('Swift')], ['محرك ' + I('Flutter') + ' داخل التطبيق']], rn: [[I('React') + ' بلغة ' + I('JavaScript')], [I('JavaScript')], [I('Kotlin'), I('Swift')], ['عناصر أندرويد', 'عناصر ' + I('iOS')]], kmp: [[I('Kotlin'), I('Swift')], [I('Kotlin') + ' مشترك'], [I('Kotlin'), I('Swift')], ['رسم أندرويد', 'رسم ' + I('iOS')]] },
      system: ['كاميرا · بلوتوث', 'كاميرا · بلوتوث'], legend: ['يُكتب مرة', 'يُكتب مرتين', 'يوفره الإطار', 'يوفره الهاتف'], or: 'أو', heads: ['ما يمنحك إياه', 'ما تطلبه في العرض'], cardMax: 38,
      cards: [
        ['لا وسيط بينك وبين النظام. كل جديد متاح فوراً.', 'شخصان أم واحد؟ ومن يكتب كل قاعدة للمرة الثانية؟'],
        ['الشاشة نفسها في كل مكان، يرسمها المحرك المحمول داخل التطبيق.', 'القطع المكتوبة بـ' + I('Kotlin') + ' و' + I('Swift') + '، وشاشة عربية تُعرض أمامك.'],
        ['عناصر الهاتف نفسها، يقودها كود يقرؤه فريق ' + I('React') + '.', 'القطع المكتوبة بـ' + I('Kotlin') + ' و' + I('Swift') + '، والنسخة وتاريخ نهاية متابعتها.'],
        ['تطبيق ' + I('Kotlin') + ' موجود يحتفظ بقواعده ويكسب آيفون.', 'شاشات أصلية أم ' + I('Compose') + ' على آيفون؟ ومن يقرأ ' + I('Swift') + ' عندك؟'],
      ],
      line1: 'أما الهاتف فلا يتغير: الطبقة الأخيرة هي نفسها في الحالات الأربع.', note: 'من الوثائق الرسمية المقروءة يوم ' + I('3') + ' ديسمبر ' + I('2026') + ' · رسم مبسّط.',
    },
    besoins: {
      title: 'ثماني حاجات وثلاث لوحات: ماذا تطلب كل حاجة',
      alt: 'لوحة توصيل قديمة. ثماني حاجات: مسح بالكاميرا، طابعة بلوتوث، قاعدة دون شبكة، موقع والشاشة مطفأة، خريطة، زر قارئ، إشعارات، فيديو. كل حاجة مضاءة توصل كابلاً بإحدى ثلاث لوحات: حزمة جاهزة، جزء أصلي صغير، تجربة أولاً. العدد المكتوب على كل لوحة هو عدد الكابلات الموصولة. تقدير افتراضي.',
      header: 'تقدير افتراضي لتحضير أسئلتك · يُتحقق منه على الهاتف الحقيقي', off: 'غير مطلوب',
      names: ['المسح بالكاميرا', 'طابعة بلوتوث', 'قاعدة دون شبكة', 'الموقع والشاشة مطفأة', 'خريطة ومسار', 'زر القارئ المدمج', 'الإشعارات', 'فيديو طويل أو مباشر'],
      notes: ['ملصق مجعّد وضوء قليل', 'الطراز بالضبط هو الحاسم', 'قاعدة التعارض تكتبها أنت', 'قد ينيمه النظام', 'الحساب والمفتاح باسمك', 'كثيراً ما يخص الصانع', 'تُفحص والتطبيق مغلق', 'الشبكة والحرارة تحسمان'],
      panels: ['حزمة جاهزة', 'جزء أصلي صغير', 'تجربة أولاً'], panelMax: 14, askHeads: ['حزمة جاهزة', 'جزء أصلي صغير', 'تجربة أولاً'], askMax: 26,
      asks: ['اسمها وآخر إصدار لها وصاحبها، وما الذي يحل محلها.', 'من يكتبه بـ' + I('Kotlin') + ' و' + I('Swift') + '، ولأي طرازات، ومن يستلمه بعده.', 'يومان، والجهاز نفسه، وأقدم هاتف في فريقك.'],
      line1: 'اللوحات نفسها موجودة في ' + I('Flutter') + ' و' + I('React Native') + '. وفي الأصلي، الجزء الأصلي هو الكود نفسه.', note: 'مثال افتراضي: شركة التوزيع تضيء الحاجات الأربع الأولى.',
    },
    troisans: {
      title: 'ثلاث سنوات بعد الانطلاق: ما الذي يصل إلى المحطة',
      alt: 'خط سكة حديد من اثنتي عشرة محطة، أي اثني عشر ثلاثياً. في كل محطة استحقاقات: طلب من المتاجر، نسخة من الإطار، حزمة تُستبدل، هاتف قديم يخرج من القائمة. المجموع في الثلاثي الثاني عشر: ثلاثة عشر استحقاقاً، ستة من المتاجر، ثلاثة من الإطار، اثنان للحزم، اثنان للهواتف. مثال افتراضي.',
      header: 'مثال افتراضي · المواعيد الحقيقية تُقرأ في الصفحات الرسمية', years: ['السنة ' + I(1), 'السنة ' + I(2), 'السنة ' + I(3)], q: '', types: ['المتاجر', 'الإطار والأدوات', 'الحزم', 'الهواتف'],
      total: (n, v) => `عدد الثلاثيات: ${v} · عدد الاستحقاقات المعالَجة: ${n}`, heads: ['في هذا الثلاثي', 'ما يُكتب في العقد'], cardMax: 38,
      cards: [
        ['الانطلاق. كل النسخ مكتوبة مع تواريخها.', 'ملف النسخ جزء مما يُسلَّم إليك.'],
        ['أول ترقية للإطار وهي ما زالت صغيرة.', 'ترقية مبرمجة ومجرَّبة على هواتفكم.'],
        ['متجر أندرويد يطلب مستوى استهداف أحدث.', 'من يقرأ صفحات المتاجر، ومن ينبّهك؟'],
        ['متجر ' + I('Apple') + ' يطلب أداة بناء أحدث.', 'على أي حاسوب يُبنى التطبيق، ولمن هو؟'],
        ['حزمة الطابعة لم تعد متابَعة: نستبدلها.', 'تُراجَع قائمة الحزم مرتين في السنة.'],
        ['الترقية الثانية. تُراجَع شاشات العربية.', 'قائمة شاشات تُعاد تجربتها بعد كل ترقية.'],
        ['مستوى استهداف جديد: يُعاد فحص الموقع والشاشة مطفأة.', 'لكل استحقاق اسم وتاريخ وتجربة.'],
        ['تحديث أداة ' + I('Apple') + '، وطراز قديم يخرج من القائمة.', 'قائمة الطرازات المغطاة تُراجَع كل سنة.'],
        ['حزمة الخريطة تغيّر صاحبها: نحسم الأمر.', 'لكل حزمة مهمة بديل معروف.'],
        ['الترقية الثالثة على كود بقي محدَّثاً.', 'البناء من الصفر على حاسوب جديد، أمامك.'],
        ['متجر أندرويد يطلب مستوى إضافياً.', 'حساب المتجر باسم مؤسستك.'],
        ['أداة ' + I('Apple') + '، وطراز قديم ثانٍ، وحصيلة السنوات الثلاث.', 'تُعاد تجربة التسليم مع شخص آخر.'],
      ],
      line1: 'في الأصلي تصير خانة «الإطار» خانة اللغات والأدوات. وتبقى الخانات الثلاث الأخرى.', note: 'مثال افتراضي: ثلاثة عشر استحقاقاً في اثني عشر ثلاثياً، دون أي مدة معلنة.',
    },
  },
};
