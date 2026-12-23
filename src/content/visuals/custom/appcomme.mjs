// Bespoke animated figures for the 2027 post "Créer une application comme Uber" (twelve bricks, one that decides).
// Fired clay and wool from home: a zellige rosette for the bricks, a loom for the local conditions, hill quarters for
// the cold start.
//  coverArt(): the cover; three quotes each hold a different part of the same twelve-tile rosette around a phone.
//  rosace():   reader-driven choice (data-choice): seven families of models. Twelve tiles take their glaze (decides,
//              build, take ready-made, later, not needed), the needle turns to the tile that decides. Counts = ROLES.
//  metier():   reader-driven toggles (data-t-*): six local conditions, each weaves its band. Knots = bricks added to
//              the first version, spools = bricks put off; both totals are counted from CONDS.
//  quartiers(): reader-driven range (data-v, 1 to 6): sixty drivers shared between districts of twenty requests.
//              Open doors, waiting doors and taxis are all drawn from SERVED. Constructed example.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the page
// wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const SAFF = '#EDB23C';
const EMER = '#1F8A68';
const COBA = '#2C64A8';
const CLAY = '#D9BB93';
const PLAS = '#F3EAD6';
const BRICK = '#C4553A';
const INK = '#1E2420';
const DEEP = '#12171A';
const EDGE = '#2D373C';
const CR = '#F5EAD0';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const RAD = Math.PI / 180;
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const poly = (c, pts, fill, stroke = 'none', sw = 1, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// French spacing before ? ! : ; stays with its word when the text wraps
const lines = (c, x, y, str, max, n, dy, o) => wrap(str.replace(/\s([?!:;»])/g, '~$1'), max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l.replace(/~/g, ' '), o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 23, fill: C.fg }) + tx(c, 80, y + 34, t.note, { size: 20, fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t,.${P}-n{transition:none !important}}`;

// ── the rosette ───────────────────────────────────────────────────────────
const N = 12;
const ang = (i) => -90 + i * 30; // first tile on top, then clockwise
const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * RAD), cy + r * Math.sin(a * RAD)];
// one glazed tile: straight sides, pointed towards the outside
const tilePts = (cx, cy, i, r1, rm, r2, h = 13.9) => [pt(cx, cy, r1, ang(i) - h), pt(cx, cy, rm, ang(i) - h), pt(cx, cy, r2, ang(i)), pt(cx, cy, rm, ang(i) + h), pt(cx, cy, r1, ang(i) + h)];
const starPts = (cx, cy, ro, ri) => Array.from({ length: 24 }, (_, k) => pt(cx, cy, k % 2 ? ri : ro, -90 + k * 15));

// small glyphs for the cover, physical coordinates around (x, y), in the order of the twelve bricks
const GLYPHS = [
  'M -10 12 Q -10 2 0 2 Q 10 2 10 12 M -5 -8 A 5 5 0 1 0 5 -8 A 5 5 0 1 0 -5 -8',
  'M -10 -9 H 10 M -10 0 H 10 M -10 9 H 4',
  'M -9 -2 A 7 7 0 1 0 5 -2 A 7 7 0 1 0 -9 -2 M 4 4 L 11 11',
  'M -10 -7 H 10 V 11 H -10 Z M -10 -1 H 10 M -5 -11 V -5 M 5 -11 V -5',
  'M 0 12 Q -10 0 -10 -4 A 10 9 0 0 1 10 -4 Q 10 0 0 12 M -3 -4 A 3 3 0 1 0 3 -4 A 3 3 0 1 0 -3 -4',
  'M -11 -5 H 8 M 3 -10 L 9 -5 L 3 0 M 11 6 H -8 M -3 1 L -9 6 L -3 11',
  'M -11 -9 H 11 V 6 H -2 L -7 12 V 6 H -11 Z',
  'M -11 0 A 11 11 0 1 0 11 0 A 11 11 0 1 0 -11 0 M 0 -5 V 5 M -4 0 H 4',
  'M -9 6 Q -6 4 -6 -2 A 6 7 0 0 1 6 -2 Q 6 4 9 6 Z M -2 10 H 2',
  'M -11 -9 H 11 V 10 H -11 Z M -11 6 L -4 -1 L 2 5 L 6 2 L 11 6',
  'M 0 -11 L 10 -7 V 1 Q 10 8 0 12 Q -10 8 -10 1 V -7 Z M -4 0 L -1 3 L 5 -3',
  'M -11 10 V -2 M -4 10 V -8 M 4 10 V 2 M 11 10 V -11',
];
const glyph = (k, x, y, col) => `<path transform="translate(${f1(x)} ${f1(y)})" d="${GLYPHS[k]}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'acc'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  css.push(`@keyframes ${P}-in{0%,4%{transform:translate(var(--x),var(--y))}22%,90%{transform:translate(0px,0px)}100%{transform:translate(var(--x),var(--y))}}@keyframes ${P}-gl{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-ft{0%,100%{transform:translateY(0px)}50%{transform:translateY(-7px)}}@keyframes ${P}-go{to{stroke-dashoffset:-60}}`);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 288 + i * 29, l, { size: 20, fill: C.fg55 }); });
  const COL = [EMER, COBA, EMER, COBA, BRICK, SAFF, EMER, COBA, EMER, COBA, EMER, COBA];
  // three quotes, three different parts of the same rosette
  const PART = [[0, 4], [0, 4, 6, 7, 8], [0, 1, 4, 5, 6, 7, 8, 10, 11]];
  PART.forEach((set, q) => {
    const x = 84 + q * 182; const y = 366; const w = 160; const h = 232; const mx = x + w / 2; const my = y + 146;
    s += `<g style="animation:${P}-ft ${f1(4.2 + q * 0.7)}s ease-in-out infinite">` + rect(c, x, y, w, h, { fill: PLAS, stroke: '#CBBD9B', sw: 2, r: 6 }) + tx(c, x + w / 2, y + 36, t.quotes[q], { size: 22, fill: INK, weight: 500, anchor: 'middle' }) + seg(c, x + 22, y + 54, x + w - 22, y + 54, '#C9BB97', 2);
    for (let i = 0; i < N; i += 1) s += poly(c, tilePts(mx, my, i, 27, 58, 70, 12.5), set.includes(i) ? COL[i] : 'none', set.includes(i) ? 'none' : '#B9AB89', 1.5);
    s += tx(c, mx, my + 10, num(c, set.length), { size: 30, font: 'serif', fill: INK, anchor: 'middle' }) + '</g>';
  });
  s += curve(c, 'M 620 486 C 640 482, 650 474, 666 466', SAFF, 5, ` stroke-dasharray="1 14" style="animation:${P}-go 2.4s linear infinite"`);
  // the whole rosette around the phone
  const cx = 902; const cy = 434;
  s += circle(c, cx, cy, 214, { fill: '#1A2023', stroke: EDGE, sw: 2 });
  for (let i = 0; i < N; i += 1) {
    const [gx, gy] = pt(cx, cy, 152, ang(i)); const k = i % 3 === 0 ? 32 : 18; const p = tilePts(cx, cy, i, 98, 178, 208);
    s += `<g style="--x:${f1(Math.cos(ang(i) * RAD) * k * sg)}px;--y:${f1(Math.sin(ang(i) * RAD) * k)}px;animation:${P}-in 9s cubic-bezier(.3,.9,.3,1) ${f1(i * 0.16)}s infinite">` + poly(c, p, COL[i], '#0B0E0F', 2) + poly(c, [p[0], p[1], pt(cx, cy, 140, ang(i))], 'rgba(255,255,255,.10)') + glyph(i, c.X(gx), gy, i === 5 ? INK : '#FFF7E4') + '</g>';
  }
  s += `<g style="animation:${P}-gl 2.6s ease-in-out infinite">` + poly(c, tilePts(cx, cy, 5, 98, 178, 208), 'none', '#FFE7A8', 5) + '</g>';
  s += poly(c, starPts(cx, cy, 94, 78), PLAS) + rect(c, cx - 36, cy - 60, 72, 120, { fill: '#20272A', stroke: '#0B0E0F', sw: 3, r: 12 }) + rect(c, cx - 28, cy - 46, 56, 86, { fill: '#2F6E78', stroke: 'none', r: 4 });
  s += curve(c, `M ${cx - 20} ${cy + 24} L ${cx - 6} ${cy + 6} L ${cx + 8} ${cy + 14} L ${cx + 18} ${cy - 20}`, '#FFF7E4', 4, ` stroke-dasharray="5 7" style="animation:${P}-go 3s linear infinite"`) + circle(c, cx + 18, cy - 24, 7, { fill: SAFF }) + circle(c, cx - 20, cy + 24, 5, { fill: '#FFF7E4' }) + circle(c, cx, cy + 50, 5, { fill: '#8D9AA0' });
  s += tx(c, 80, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. seven families, twelve tiles, one that decides ─────────────────────
export const FAMS = ['trajet', 'livraison', 'annonces', 'rdv', 'message', 'fil', 'boutique'];
// accounts, catalogue, search and feed, calendar, map, matching, messages, payment, status, media, moderation, back office
// K decides, B build, R ready-made, L later, N not needed
export const ROLES = {
  trajet: 'RNNLRKRBBNLB',
  livraison: 'RBLLRBRBKRLB',
  annonces: 'RBBNLNRLRRKB',
  rdv: 'RBLKRNRLBRLB',
  message: 'BNNNNNKNRRBB',
  fil: 'RNKNNNLNRRBB',
  boutique: 'RKBNNNRBBRLB',
};
export const roleCount = (k) => Object.fromEntries(['K', 'B', 'R', 'L', 'N'].map((r) => [r, [...ROLES[k]].filter((x) => x === r).length]));
const F_DEF = 'trajet';

export function rosace(t, rtl, st = F_DEF) {
  const c = ctx(rtl); const P = 'acr'; const css = []; const H = 1474; const cx = 600; const cy = 692; const R1 = 216; const RM = 414; const R2 = 474; const sg = rtl ? -1 : 1;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-gl{0%,100%{opacity:.3}50%{opacity:1}}@keyframes ${P}-or{to{transform:rotate(${360 * sg}deg)}}@keyframes ${P}-in{0%{transform:translate(var(--x),var(--y))}100%{transform:translate(0px,0px)}}`);
  css.push(`.${P}-n{transition:transform .7s cubic-bezier(.3,1.3,.5,1)}`);
  // name bar
  s += rect(c, 80, 122, 1040, 78, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
  // plaster disc
  s += circle(c, cx, cy, 484, { fill: PLAS, stroke: '#CDBB94', sw: 3 });
  for (let i = 0; i < N; i += 1) { const a = ang(i) + 15; s += poly(c, [pt(cx, cy, 424, a), pt(cx, cy, 450, a - 4.2), pt(cx, cy, 476, a), pt(cx, cy, 450, a + 4.2)], i % 2 ? COBA : EMER); }
  const FILL = { K: SAFF, B: EMER, R: COBA, L: CLAY, N: 'none' };
  const TXT = { K: INK, B: '#FFFFFF', R: '#FFFFFF', L: '#4A3216', N: '#746A54' };
  FAMS.forEach((k, fi) => {
    css.push(`[data-choice="${k}"] svg .${P}-c-${k}{opacity:1}[data-choice="${k}"] svg .${P}-n{transform:rotate(${ROLES[k].indexOf('K') * 30 * sg}deg)}[data-choice="${k}"] svg .${P}-c-${k} .${P}-an{animation:${P}-in .55s cubic-bezier(.2,.9,.3,1) both}`);
    s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">`;
    s += tx(c, 104, 173, t.names[fi], { size: t.nameSize, font: 'serif', fill: SAFF }) + tx(c, 1096, 171, t.tags[fi], { size: 23, fill: C.fg, anchor: 'end' });
    [...ROLES[k]].forEach((r, i) => {
      const pts = tilePts(cx, cy, i, R1, RM, R2); const dx = Math.cos(ang(i) * RAD) * 34 * sg; const dy = Math.sin(ang(i) * RAD) * 34; const [lx, ly] = pt(cx, cy, 340, ang(i)); const lb = t.bricks[i];
      s += `<g data-role="${r}"${r === 'N' ? '' : ` class="${P}-an" style="--x:${f1(dx)}px;--y:${f1(dy)}px"`}>` + poly(c, pts, FILL[r], r === 'N' ? '#BCAE8C' : '#2A2116', r === 'N' ? 2 : 2.5, r === 'N' ? ' stroke-dasharray="7 8"' : '');
      if (r === 'K' || r === 'B' || r === 'R') s += poly(c, [pts[0], pts[1], pts[2], pt(cx, cy, 300, ang(i) - 3)], 'rgba(255,255,255,.08)');
      if (r === 'K') s += `<g style="animation:${P}-gl 2s ease-in-out infinite">` + poly(c, pts, 'none', '#B5432F', 7) + '</g>';
      lb.forEach((l, j) => { s += tx(c, lx, ly + 8 + (j - (lb.length - 1) / 2) * 27, l, { size: t.brickSize, fill: TXT[r], weight: r === 'N' ? 400 : 500, anchor: 'middle' }); });
      s += '</g>';
    });
    s += '</g>';
  });
  // needle and star
  s += `<g transform="translate(600 ${cy})"><g class="${P}-n" transform="rotate(${ROLES[st].indexOf('K') * 30 * sg})"><polygon points="0,-268 27,-160 -27,-160" fill="${BRICK}" stroke="#2A2116" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-226" r="5" fill="#FFF3D2"/></g></g>`;
  s += `<g style="transform-origin:600px ${cy}px;animation:${P}-or 26s linear infinite">` + [0, 120, 240].map((a) => { const [x, y] = pt(600, cy, 205, a - 75); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${SAFF}"/>`; }).join('') + '</g>';
  s += poly(c, starPts(cx, cy, 194, 172), '#FFFBF0', '#2A2116', 3) + poly(c, starPts(cx, cy, 182, 162), 'none', SAFF, 2.5);
  t.keyHead.forEach((l, j) => { s += tx(c, cx, cy - 96 + j * 27, l, { size: 22, fill: '#8A3A22', weight: 500, anchor: 'middle' }); });
  FAMS.forEach((k, fi) => { const L = t.keys[fi].split('|'); s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">` + L.map((l, j) => tx(c, cx, cy + 30 + (j - (L.length - 1) / 2) * 46, l, { size: t.keySize, font: 'serif', fill: INK, anchor: 'middle' })).join('') + '</g>'; });
  // corner legends with counts
  [['B', 80, 216, 0], ['R', 1120, 216, 1], ['L', 80, 1064, 0], ['N', 1120, 1064, 1]].forEach(([r, x, y, end], j) => {
    s += rect(c, end ? x - 34 : x, y + 8, 34, 34, { fill: r === 'N' ? 'none' : FILL[r], stroke: r === 'N' ? '#BCAE8C' : 'none', sw: 2, r: 5, dash: r === 'N' ? '6 6' : '' });
    t.legend[j].forEach((l, m) => { s += tx(c, x, y + 72 + m * 27, l, { size: 22, fill: C.fg70, anchor: end ? 'end' : 'start' }); });
    FAMS.forEach((k) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-count="${r}" opacity="${k === st ? 1 : 0}">` + tx(c, end ? x - 48 : x + 48, y + 39, num(c, roleCount(k)[r]), { size: 42, font: 'serif', fill: C.fg, anchor: end ? 'end' : 'start' }) + '</g>'; });
  });
  // two cards
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 1194, 510, 178, { fill: DEEP, stroke: m ? EMER : BRICK, sw: 2, r: 12 }) + tx(c, x + 24, 1234, t.heads[m], { size: 21, fill: m ? '#62C9A5' : '#F0987E', weight: 500 }); });
  FAMS.forEach((k, fi) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">` + [0, 1].map((m) => lines(c, 104 + m * 530, 1276, t.cards[fi][m], t.cardMax, 3, 39, { size: 30, fill: C.fg })).join('') + '</g>'; });
  s += footer(c, t, 1414);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the loom: six local conditions, six bands ──────────────────────────
export const COND = ['cash', 'adresse', 'reseau', 'langues', 'vieux', 'appels'];
// [bricks added to the first version, bricks put off]
export const CONDS = { cash: [2, 1], adresse: [2, 1], reseau: [2, 1], langues: [2, 0], vieux: [1, 1], appels: [1, 1] };
export const COND_ON = ['cash', 'adresse', 'reseau', 'langues'];
export const condTotal = (list, m) => list.reduce((a, k) => a + CONDS[k][m], 0);
const WOOL = ['#C4453A', '#D99A2E', '#2E74A8', '#3C8F63', '#8C5FA8', '#D77B43'];

export function metier(t, rtl, on0 = COND_ON) {
  const c = ctx(rtl); const P = 'acm'; const css = []; const H = 1284; const on = (k) => on0.includes(k); const DK = '#221710';
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-sh{0%,100%{transform:translateX(0px)}50%{transform:translateX(${rtl ? -300 : 300}px)}}@keyframes ${P}-hd{0%,100%{transform:translateY(0px)}50%{transform:translateY(7px)}}@keyframes ${P}-wf{to{stroke-dashoffset:-72}}`);
  COND.forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-of-${k}{opacity:0}`));
  const LX = 112; const LW = 372; const RH = 112; const RY = (i) => 200 + i * RH; const BASE = RY(6);
  // motifs, one per band: 62 x 112 cells
  const M = [
    `<path d="M0 56 L31 16 L62 56 L31 96 Z" fill="${CR}"/><path d="M14 56 L31 34 L48 56 L31 78 Z" fill="${DK}"/><path d="M24 56 L31 47 L38 56 L31 65 Z" fill="${SAFF}"/>`,
    `<path d="M0 100 L31 22 L62 100 Z" fill="${DK}"/><path d="M13 100 L31 54 L49 100 Z" fill="${CR}"/><circle cx="31" cy="88" r="6" fill="${BRICK}"/>`,
    `<path d="M0 34 L31 16 L62 34 V50 L31 32 L0 50 Z M0 92 L31 74 L62 92 V106 L31 88 L0 106 Z" fill="${CR}"/><path d="M0 64 L31 46 L62 64 V76 L31 58 L0 76 Z" fill="${DK}"/>`,
    `<path d="M6 20 H26 V56 H6 Z M36 56 H56 V92 H36 Z" fill="${CR}"/><path d="M36 20 H56 V48 H36 Z M6 64 H26 V92 H6 Z" fill="${DK}"/>`,
    `<path d="M31 18 V94 M12 34 V50 H50 V34 M12 78 V62 H50 V78" fill="none" stroke="${CR}" stroke-width="8"/><circle cx="31" cy="56" r="7" fill="${DK}"/>`,
    `<path d="M4 56 Q31 18 58 56 Q31 94 4 56 Z" fill="${CR}"/><circle cx="31" cy="56" r="13" fill="${DK}"/><circle cx="31" cy="56" r="5" fill="${SAFF}"/>`,
  ];
  s += '<defs>' + M.map((m, i) => `<pattern id="${P}-m${i}" x="${c.RX(LX, LW)}" y="${RY(i)}" width="62" height="112" patternUnits="userSpaceOnUse"><rect width="62" height="112" fill="${WOOL[i]}"/>${m}<path d="M0 4 H62 M0 108 H62" stroke="${CR}" stroke-width="5"/><path d="M0 14 H62 M0 28 H62 M0 42 H62 M0 56 H62 M0 70 H62 M0 84 H62 M0 98 H62" stroke="rgba(0,0,0,.14)" stroke-width="2"/></pattern>`).join('')
    + `<pattern id="${P}-base" x="${c.RX(LX, LW)}" y="${BASE}" width="31" height="26" patternUnits="userSpaceOnUse"><rect width="31" height="26" fill="#8D8272"/><path d="M0 26 L15 4 L31 26 Z" fill="#5E5547"/></pattern></defs>`;
  // frame and warp
  s += rect(c, 78, 132, 30, 850, { fill: '#6B4628', stroke: '#2B1A0D', sw: 2.5, r: 8 }) + rect(c, 488, 132, 30, 850, { fill: '#6B4628', stroke: '#2B1A0D', sw: 2.5, r: 8 });
  for (let x = LX + 4; x < LX + LW; x += 12) s += seg(c, x, 160, x, 962, '#D8CBAA', 2.2, ' opacity=".5"');
  s += `<g style="animation:${P}-hd 1.8s ease-in-out infinite">` + rect(c, 92, 176, 412, 12, { fill: '#B58A56', stroke: '#2B1A0D', sw: 2, r: 6 }) + '</g>';
  s += rect(c, 62, 132, 472, 34, { fill: '#8A5C36', stroke: '#2B1A0D', sw: 2.5, r: 14 });
  // base, always woven
  s += rect(c, LX, BASE, LW, 66, { fill: `url(#${P}-base)`, stroke: '#2B1A0D', sw: 1.5 }) + rect(c, LX + 46, BASE + 10, LW - 92, 46, { fill: '#2A241C', stroke: 'none', r: 8 }) + tx(c, LX + LW / 2, BASE + 41, t.base, { size: 24, fill: CR, weight: 500, anchor: 'middle' });
  s += rect(c, 62, 952, 472, 34, { fill: '#8A5C36', stroke: '#2B1A0D', sw: 2.5, r: 14 }) + seg(c, 560, BASE, 1120, BASE, EDGE, 1.5);
  s += tx(c, 560, BASE + 38, t.baseLine[0], { size: 23, fill: C.fg70 }) + tx(c, 560, BASE + 70, t.baseLine[1], { size: 22, fill: C.fg55 });
  // bands
  COND.forEach((k, i) => {
    const y = RY(i);
    if (i) s += seg(c, 560, y, 1120, y, EDGE, 1.5);
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" data-band="${k}" opacity="${on(k) ? 1 : 0}"><rect x="${c.RX(LX, LW)}" y="${y}" width="${LW}" height="${RH}" fill="url(#${P}-m${i})"/>` + curve(c, `M ${LX + 2} ${y + 56} L ${LX + LW - 2} ${y + 56}`, 'rgba(255,248,225,.75)', 3, ` stroke-dasharray="10 62" style="animation:${P}-wf ${f1(1.6 + i * 0.2)}s linear infinite"`);
    s += circle(c, 572, y + 28, 10, { fill: WOOL[i], stroke: CR, sw: 2 }) + tx(c, 594, y + 37, t.names[i], { size: 27, fill: C.fg, weight: 500 }) + tx(c, 560, y + 68, t.adds[i], { size: t.rowSize, fill: '#F2C66B' }) + tx(c, 560, y + 97, t.waits[i], { size: t.rowSize, fill: C.fg70 }) + '</g>';
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">` + circle(c, 572, y + 28, 10, { fill: 'none', stroke: 'rgba(255,255,255,.4)', sw: 2 }) + tx(c, 594, y + 37, t.names[i], { size: 27, fill: C.fg55 }) + tx(c, 560, y + 74, t.off[i], { size: t.rowSize, fill: C.fg55 }) + '</g>';
  });
  s += `<g style="animation:${P}-sh 3.2s ease-in-out infinite">` + poly(c, [[118, 944], [132, 935], [168, 935], [182, 944], [168, 953], [132, 953]], '#E8D3A2', '#2B1A0D', 2.5) + '</g>';
  // knots and spools, one per brick
  const combos = (m) => {
    const tot = new Map();
    for (let b = 0; b < 64; b += 1) { const set = COND.filter((_, j) => b & (1 << j)); const n = condTotal(set, m); if (!tot.has(n)) tot.set(n, []); tot.get(n).push(set); }
    return [...tot.entries()];
  };
  const box = (m, x, w, col) => {
    s += rect(c, x, 1008, w, 178, { fill: DEEP, stroke: col, sw: 2, r: 12 }) + lines(c, x + 22, 1046, t.boxes[m], 46, 1, 28, { size: 22, fill: C.fg70 });
    let n = 0;
    COND.forEach((k, i) => { for (let j = 0; j < CONDS[k][m]; j += 1) {
      const px = x + 48 + (n % 5) * 62; const py = m ? 1122 : 1090 + Math.floor(n / 5) * 56; n += 1;
      const piece = (fill, st) => (m ? rect(c, px - 20, py - 26, 40, 10, { fill: st ? '#B58A56' : 'none', stroke: '#8A7A5C', sw: 1.5, r: 4 }) + rect(c, px - 14, py - 16, 28, 32, { fill, stroke: '#8A7A5C', sw: 1.5 }) + rect(c, px - 20, py + 16, 40, 10, { fill: st ? '#B58A56' : 'none', stroke: '#8A7A5C', sw: 1.5, r: 4 }) : poly(c, [[px, py - 23], [px + 23, py], [px, py + 23], [px - 23, py]], fill, st ? CR : '#5F594B', st ? 2.5 : 1.5, st ? '' : ' stroke-dasharray="5 5"'));
      s += piece('none', 0) + `<g class="${P}-t ${P}-x ${P}-on-${k}" data-${m ? 'spool' : 'knot'}="${k}" opacity="${on(k) ? 1 : 0}">` + piece(WOOL[i], 1) + '</g>';
    } });
    const cur = condTotal(on0, m);
    combos(m).forEach(([v, sets]) => {
      css.push(sets.map((set) => 'div' + COND.map((k) => (set.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('') + `>svg .${P}-b${m}n${v}`).join(',') + '{opacity:1}');
      s += `<g class="${P}-t ${P}-x ${P}-b${m}n${v}" data-total="${m}" opacity="${v === cur ? 1 : 0}">` + tx(c, x + w - 26, 1140, num(c, v), { size: 66, font: 'serif', fill: v ? col : C.fg55, anchor: 'end' }) + '</g>';
    });
  };
  box(0, 80, 530, '#F2C66B'); box(1, 630, 490, '#B8A88A');
  s += footer(c, t, 1226);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. sixty drivers, one to six districts ────────────────────────────────
export const DRIVERS = 60; export const ASKS = 20; export const DMAX = 6;
// constructed rule: with 60/n drivers in a district, requests out of 20 that find a car in time
export const SERVED = [20, 19, 16, 12, 9, 7];
export const hour = (n) => ({ each: DRIVERS / n, ok: SERVED[n - 1] * n, asks: ASKS * n, wait: (ASKS - SERVED[n - 1]) * n });
const D_DEF = 4;

export function quartiers(t, rtl, v0 = D_DEF) {
  const c = ctx(rtl); const P = 'acq'; const css = []; const H = 1246;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 20, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-up{0%{transform:translate(0px,0px);opacity:0}10%,80%{opacity:1}100%{transform:translate(var(--x),var(--y));opacity:0}}`);
  for (let k = 1; k <= DMAX; k += 1) css.push(`[data-v="${k}"] svg .${P}-s${k}{opacity:1}`);
  const TW = 336; const TH = 296; const X0 = (d) => 80 + (d % 3) * 352; const Y0 = (d) => 124 + Math.floor(d / 3) * 312;
  s += `<defs><linearGradient id="${P}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E4A5C"/><stop offset="1" stop-color="#17323C"/></linearGradient></defs>`;
  // twenty houses on a hill: 8, 7, 5
  const HOUSES = []; [[8, 0], [7, 1], [5, 2]].forEach(([n, r]) => { for (let j = 0; j < n; j += 1) HOUSES.push([TW / 2 + (j - (n - 1) / 2) * 38, 210 - r * 48, r]); });
  const all = HOUSES.map((_, i) => i);
  const orderOf = (d) => all.slice().sort((a, b) => ((a * 7 + d * 9) % 20) - ((b * 7 + d * 9) % 20)); // which doors are served first
  const pathOf = (d, idx, w, h, lift, dome) => idx.map((i) => { const [hx, hy] = HOUSES[i]; const x = c.X(X0(d) + hx) - w / 2; const y = Y0(d) + hy - lift; return `M${f1(x)} ${f1(y)}h${w}v${-h}${dome ? `a${w / 2} ${w / 2} 0 0 0 ${-w} 0` : `h${-w}`}z`; }).join('');
  for (let d = 0; d < DMAX; d += 1) {
    const x = X0(d); const y = Y0(d);
    s += rect(c, x, y, TW, TH, { fill: `url(#${P}-sky)`, stroke: EDGE, sw: 1.5, r: 14 });
    s += `<path d="M${f1(c.X(x + 6))} ${y + 222} Q${f1(c.X(x + 60))} ${y + 60} ${f1(c.X(x + TW / 2))} ${y + 62} Q${f1(c.X(x + TW - 60))} ${y + 60} ${f1(c.X(x + TW - 6))} ${y + 222}Z" fill="#2B4A3A"/>`;
    s += rect(c, x + 2, y + 212, TW - 4, 82, { fill: '#23282B', stroke: 'none', r: 10 }) + seg(c, x + 16, y + 219, x + TW - 16, y + 219, '#5C666B', 2);
    s += tx(c, x + 18, y + 38, t.district + ' ' + num(c, d + 1), { size: 24, fill: '#E9F2F0', weight: 500 });
    // closed
    if (d) {
      css.push(`${Array.from({ length: d }, (_, i) => `[data-v="${i + 1}"] svg .${P}-cl${d}`).join(',')}{opacity:1}`);
      s += `<g class="${P}-t ${P}-x ${P}-cl${d}" opacity="${v0 <= d ? 1 : 0}"><path d="${pathOf(d, all, 36, 44, 0, false)}" fill="none" stroke="rgba(233,242,240,.28)" stroke-width="2" stroke-dasharray="5 5"/>` + tx(c, x + TW / 2, y + 264, t.closed, { size: 22, fill: 'rgba(255,255,255,.65)', anchor: 'middle' }) + '</g>';
    }
    // open: houses do not depend on n, doors and taxis do
    const openAt = Array.from({ length: DMAX - d }, (_, i) => d + 1 + i);
    css.push(`${openAt.map((n) => `[data-v="${n}"] svg .${P}-op${d}`).join(',')}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-op${d}" opacity="${v0 > d ? 1 : 0}">`;
    const px = c.X(x + [52, 290, 46, 284, 50, 288][d]); const py = y + 66;
    s += `<path d="M${f1(px)} ${py + 76}q4 -34 0 -66" fill="none" stroke="#6B4B2C" stroke-width="5" stroke-linecap="round"/><path d="M${f1(px)} ${py + 10}q-20 -14 -30 6M${f1(px)} ${py + 10}q20 -14 30 6M${f1(px)} ${py + 10}q-8 -22 -22 -18M${f1(px)} ${py + 10}q8 -22 22 -18" fill="none" stroke="#5FA36A" stroke-width="6" stroke-linecap="round"/><path d="M${f1(c.X(x + TW / 2) - 18)} ${y + 70}a18 18 0 0 1 36 0z" fill="#F4EDDD" stroke="#1A2A2E" stroke-width="2"/>`;
    [2, 1, 0].forEach((r) => { s += `<path d="${pathOf(d, all.filter((i) => HOUSES[i][2] === r), 36, 44, 0, false)}" fill="${['#F4EDDD', '#E9DFC9', '#DCD0B6'][r]}" stroke="#1A2A2E" stroke-width="2"/>`; });
    s += '</g>';
    const order = orderOf(d);
    openAt.forEach((n) => {
      const ok = order.slice(0, SERVED[n - 1]); const ko = order.slice(SERVED[n - 1]); const each = DRIVERS / n;
      s += `<g class="${P}-t ${P}-x ${P}-s${n}" data-d="${d + 1}" data-n="${n}" data-ok="${ok.length}" data-cars="${each}" opacity="${n === v0 ? 1 : 0}"><path d="${pathOf(d, ok, 16, 20, 1, true)}" fill="#1E8C86"/>`;
      if (ko.length) s += `<path d="${pathOf(d, ko, 16, 20, 1, true)}" fill="#D0492F"/><path style="animation:${P}-bl 1.5s ease-in-out infinite" d="${ko.map((i) => `M${f1(c.X(x + HOUSES[i][0]) - 5)} ${f1(y + HOUSES[i][1] - 37)}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`).join('')}" fill="#FF8A6B" stroke="#5A1508" stroke-width="1.5"/>`;
      const per = Math.min(20, each); const rows = Math.ceil(each / per); const step = Math.min(21, 306 / per); const taxis = [];
      for (let k = 0; k < each; k += 1) taxis.push(`M${f1(c.X(x + TW / 2 + ((k % per) - (per - 1) / 2) * step) - 6.5)} ${f1(y + 252 + (Math.floor(k / per) - (rows - 1) / 2) * 22)}h3l2 -4h4l2 4h2v6h-13z`);
      s += `<path d="${taxis.join('')}" fill="${SAFF}" stroke="#3A2706" stroke-width="1"/>`;
      // one car climbs to a door
      const [hx, hy] = HOUSES[ok[0]]; const sx = c.X(x + TW / 2);
      s += `<circle cx="${f1(sx)}" cy="${y + 236}" r="6" fill="#FFE39A" stroke="#3A2706" stroke-width="1.5" opacity="0" style="--x:${f1(c.X(x + hx) - sx)}px;--y:${hy - 246}px;animation:${P}-up 3.4s ease-in-out ${f1(d * 0.5)}s infinite"/>`;
      s += tx(c, x + TW - 18, y + 40, rtl ? I(`${ok.length}/${ASKS}`) : `${ok.length}/${ASKS}`, { size: 28, font: 'serif', fill: ko.length > 6 ? '#FF9B7E' : '#7FD8CF', anchor: 'end' }) + '</g>';
    });
  }
  // three totals, the bar of requests, the card
  const BX = [[80, '#F2C66B'], [432, '#7FD8CF'], [784, '#FF9B7E']];
  BX.forEach(([x, col], j) => { s += rect(c, x, 752, 336, 118, { fill: DEEP, stroke: col, sw: 2, r: 12 }) + lines(c, x + 20, 802, t.boxes[j], 17, 2, 30, { size: 23, fill: C.fg70 }); });
  const BW = (n) => (n / (ASKS * DMAX)) * 1036;
  s += rect(c, 80, 888, 1040, 46, { fill: '#171D20', stroke: EDGE, sw: 1.5, r: 8 }) + rect(c, 80, 952, 1040, 160, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
  for (let n = 1; n <= DMAX; n += 1) {
    const q = hour(n); const vals = [q.each, q.ok, q.wait];
    s += `<g class="${P}-t ${P}-x ${P}-s${n}" data-sum="${n}" opacity="${n === v0 ? 1 : 0}">` + BX.map(([x, col], j) => tx(c, x + 316, 832, num(c, vals[j]), { size: 60, font: 'serif', fill: col, anchor: 'end' })).join('');
    s += rect(c, 82, 890, BW(q.ok), 42, { fill: '#1E8C86', stroke: 'none', r: 6 }) + (q.wait ? rect(c, 82 + BW(q.ok) + 2, 890, BW(q.wait) - 4, 42, { fill: '#B23A22', stroke: 'none', r: 6 }) : '') + tx(c, 98, 919, t.bar(num(c, q.ok), num(c, q.asks)), { size: 23, fill: '#FFFFFF', weight: 500 });
    s += lines(c, 104, 996, t.cardHead(num(c, n), num(c, q.each), n), 80, 1, 30, { size: 24, fill: '#F2C66B', weight: 500 }) + lines(c, 104, 1042, t.cards[n - 1], t.cardMax, 3, 38, { size: 28, fill: C.fg }) + '</g>';
  }
  s += footer(c, t, 1156);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const pick = (k, r, names) => [...ROLES[k]].map((x, i) => (x === r ? names[i] : null)).filter(Boolean);
const CTRL = {
  fr: {
    rosace: { label: 'Je veux une application', options: ['comme Uber, Yango', 'comme Uber Eats, Talabat', 'comme Vinted, Haraj', 'comme Doctolib, Airbnb', 'comme WhatsApp', 'comme TikTok', 'comme Amazon, Netflix'],
      names: ['comptes', 'catalogue', 'recherche et fil', 'agenda', 'carte et position', 'attribution', 'messages', 'paiement et caisse', 'statuts et alertes', 'photos et vidéos', 'modération', 'back-office'],
      say: (f, g) => `Une application ${f} : la brique décisive est « ${g('K').join(', ')} ». ` + [['B', 'À construire avec elle'], ['R', 'À prendre toutes faites'], ['L', 'À repousser'], ['N', 'Inutiles ici']].map(([r, l]) => (g(r).length ? `${l} : ${g(r).length} (${g(r).join(', ')}).` : `${l} : aucune.`)).join(' ') },
    metier: { label: 'Chez vous', options: ['Argent en main propre', 'Adresses sans numéro', 'Réseau faible', 'Arabe, français, darija', 'Téléphones anciens', 'Appel et WhatsApp'],
      add: ['caisse par chauffeur, clôture du soir', 'point sur la carte, repère écrit', 'file d’attente locale, appel de secours', 'écrans dans les deux sens, note vocale', 'version légère côté chauffeur', 'lien WhatsApp et appel dans la commande'],
      put: ['paiement en ligne', 'saisie automatique d’adresse', 'position à la seconde', '', 'carte animée', 'messagerie maison'],
      none: 'Aucune condition cochée : c’est l’application copiée telle quelle, avec les habitudes d’une autre ville.',
      say: (n, a, p, al, pl) => `${n} condition${n > 1 ? 's' : ''} sur 6 : la première version gagne ${a} brique${a > 1 ? 's' : ''} (${al}) et en repousse ${p}${p ? ` (${pl})` : ''}.` },
    quartiers: { label: 'Quartiers ouverts', fmt: (v) => `${v}`, say: (n, q) => `${n} quartier${n > 1 ? 's' : ''} ouvert${n > 1 ? 's' : ''}, ${q.each} chauffeurs${n > 1 ? ' dans chacun' : ''} : ${q.ok} trajets servis sur ${q.asks} demandes, ${q.wait} en attente. Exemple construit.` },
  },
  en: {
    rosace: { label: 'I want an app', options: ['like Uber, Yango', 'like Uber Eats, Talabat', 'like Vinted, Haraj', 'like Doctolib, Airbnb', 'like WhatsApp', 'like TikTok', 'like Amazon, Netflix'],
      names: ['accounts', 'catalogue', 'search and feed', 'calendar', 'map and location', 'matching', 'messages', 'payment and cash', 'status and alerts', 'photos and video', 'moderation', 'back office'],
      say: (f, g) => `An app ${f}: the brick that decides is “${g('K').join(', ')}”. ` + [['B', 'To build with it'], ['R', 'To take ready-made'], ['L', 'To put off'], ['N', 'Not needed here']].map(([r, l]) => (g(r).length ? `${l}: ${g(r).length} (${g(r).join(', ')}).` : `${l}: none.`)).join(' ') },
    metier: { label: 'Where you are', options: ['Cash in hand', 'No street numbers', 'Weak network', 'Arabic, French, darija', 'Old phones', 'Calls and WhatsApp'],
      add: ['cash book per driver, evening closing', 'pin on the map, landmark in words', 'local queue, fallback call', 'screens in both directions, voice note', 'light version for the driver', 'WhatsApp link and call inside the order'],
      put: ['online payment', 'address autocomplete', 'second-by-second position', '', 'animated map', 'in-house chat'],
      none: 'No condition ticked: this is the app copied as it stands, with the habits of another city.',
      say: (n, a, p, al, pl) => `${n} condition${n > 1 ? 's' : ''} out of 6: the first version gains ${a} brick${a > 1 ? 's' : ''} (${al}) and puts off ${p}${p ? ` (${pl})` : ''}.` },
    quartiers: { label: 'Districts opened', fmt: (v) => `${v}`, say: (n, q) => `${n} district${n > 1 ? 's' : ''} opened, ${q.each} drivers${n > 1 ? ' in each' : ''}: ${q.ok} trips served out of ${q.asks} requests, ${q.wait} waiting. Constructed example.` },
  },
  ar: {
    rosace: { label: 'أريد تطبيقاً', options: ['مثل أوبر ويانغو', 'مثل طلبات', 'مثل حراج وفينتد', `مثل ${I('Doctolib')}`, 'مثل واتساب', 'مثل تيك توك', 'مثل أمازون ونتفليكس'],
      names: ['الحسابات', 'الفهرس', 'البحث والموجز', 'المواعيد', 'الخريطة والموقع', 'الإسناد', 'الرسائل', 'الدفع والصندوق', 'الحالات والتنبيهات', 'الصور والفيديو', 'الإشراف', 'لوحة الإدارة'],
      say: (f, g) => `تطبيق ${f}: اللبنة الحاسمة هي «${g('K').join('، ')}». ` + [['B', 'تُبنى معها'], ['R', 'تُؤخذ جاهزة'], ['L', 'تُؤجَّل'], ['N', 'لا حاجة إليها هنا']].map(([r, l]) => (g(r).length ? `${l}: ${I(g(r).length)} (${g(r).join('، ')}).` : `${l}: لا شيء.`)).join(' ') },
    metier: { label: 'عندك', options: ['دفع نقدي باليد', 'عناوين بلا أرقام', 'شبكة ضعيفة', 'عربية وفرنسية ودارجة', 'هواتف قديمة', 'اتصال وواتساب'],
      add: ['صندوق لكل سائق، وإغلاق المساء', 'نقطة على الخريطة، ومَعلَم مكتوب', 'طابور محلي، واتصال احتياطي', 'شاشات في الاتجاهين، ورسالة صوتية', 'نسخة خفيفة للسائق', 'رابط واتساب واتصال داخل الطلب'],
      put: ['الدفع عبر الإنترنت', 'إكمال العنوان آلياً', 'الموقع بالثانية', '', 'الخريطة المتحركة', 'دردشة خاصة'],
      none: 'لا شرط محدَّداً: هذا هو التطبيق منسوخاً كما هو، بعادات مدينة أخرى.',
      say: (n, a, p, al, pl) => `عدد الشروط: ${I(n)} من ${I(6)}. لبنات تُضاف إلى النسخة الأولى: ${I(a)} (${al}). لبنات تُؤجَّل: ${I(p)}${p ? ` (${pl})` : ''}.` },
    quartiers: { label: 'الأحياء المفتوحة', fmt: (v) => I(v), say: (n, q) => `الأحياء المفتوحة: ${I(n)}، والسائقون في كل حي: ${I(q.each)}. رحلات أُنجزت: ${I(q.ok)} من ${I(q.asks)} طلباً، وفي الانتظار: ${I(q.wait)}. مثال افتراضي.` },
  },
};
const lang = (l) => CTRL[l] || CTRL.fr;
export function rosaceControls(locale) {
  const t = lang(locale).rosace;
  return { type: 'choice', label: t.label, default: F_DEF, options: FAMS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say(t.options[FAMS.indexOf(st)], (r) => pick(st, r, t.names)) };
}
export function metierControls(locale) {
  const t = lang(locale).metier;
  return { type: 'toggles', label: t.label, options: COND.map((value, i) => ({ value, label: t.options[i], on: COND_ON.includes(value) })), readout: (st) => { const on = COND.filter((k) => st[k]); const sep = locale === 'ar' ? '، ' : ', '; return on.length ? t.say(on.length, condTotal(on, 0), condTotal(on, 1), on.map((k) => t.add[COND.indexOf(k)]).join(sep), on.map((k) => t.put[COND.indexOf(k)]).filter(Boolean).join(sep)) : t.none; } };
}
export function quartiersControls(locale) {
  const t = lang(locale).quartiers;
  return { type: 'range', label: t.label, min: 1, max: DMAX, step: 1, default: D_DEF, format: (v) => t.fmt(v), readout: (v) => t.say(v, hour(v)) };
}

// ── drawn strings ─────────────────────────────────────────────────────────
export const STRINGS = {
  fr: {
    cover: { eyebrow: 'Application « comme X » · douze briques · Algérie · 2027', title: ['Créer une application comme Uber', 'douze briques, une décisive'], subtitle: ['Trois devis, trois morceaux du même ensemble :', 'traduire « comme X » brique par brique'], quotes: ['Devis 1', 'Devis 2', 'Devis 3'] },
    rosace: {
      title: 'Créer une application comme X : douze briques, une seule décide',
      alt: "Une rosace de zellige de douze carreaux autour d'une étoile. Les douze briques : comptes, catalogue, recherche et fil, agenda, carte et position, attribution, messages, paiement et caisse, statuts et alertes, photos et vidéos, modération, back-office. Selon le modèle, un carreau décide et les autres sont à construire, à prendre tout faits, à repousser ou inutiles. Trajet : attribution. Livraison : statuts. Annonces : modération. Réservation : agenda. Messagerie : messages. Fil vidéo : fil. Boutique ou catalogue : catalogue. Jugement construit.",
      header: 'L’aiguille montre la brique qui fait marcher le modèle · jugement construit', nameSize: 37,
      names: ['Comme Uber, Yango, inDrive', 'Comme Uber Eats, Talabat, Glovo', 'Comme Leboncoin, Vinted, Haraj', 'Comme Doctolib, Planity, Airbnb', 'Comme WhatsApp, Discord', 'Comme TikTok, Facebook', 'Comme Amazon, Netflix'],
      tags: ['un trajet, maintenant', 'un repas, à l’heure', 'un objet, entre inconnus', 'un créneau, sans erreur', 'un message, à coup sûr', 'une vidéo, puis une autre', 'un rayon, toujours juste'],
      bricks: [['Comptes'], ['Catalogue'], ['Recherche', 'et fil'], ['Agenda'], ['Carte et', 'position'], ['Attribution'], ['Messages'], ['Paiement', 'et caisse'], ['Statuts', 'et alertes'], ['Photos', 'et vidéos'], ['Modération'], ['Back-office']], brickSize: 24,
      keyHead: ['LA BRIQUE', 'QUI DÉCIDE'], keySize: 36,
      keys: ['une voiture|proche, vite', 'le même statut|pour trois|personnes', 'des annonces|vraies|et fraîches', 'un agenda|qui ne ment|jamais', 'un message|qui arrive|toujours', 'la bonne|chose à voir|ensuite', 'un catalogue|toujours|exact'],
      legend: [['à construire', 'avec elle'], ['à prendre', 'toutes faites'], ['à repousser', 'à plus tard'], ['inutiles', 'ici']], heads: ['CE QUE PERSONNE NE VOIT', 'PREMIÈRE VERSION RAISONNABLE'], cardMax: 31,
      cards: [
        ['Le chauffeur qui accepte, puis appelle pour faire annuler.', 'Un quartier, un tarif affiché, des espèces, un répartiteur derrière.'],
        ['La cuisine en retard pendant que le livreur attend dehors.', 'Quelques cuisines proches, un écran de préparation, des espèces.'],
        ['L’objet vendu il y a un mois, l’annonce copiée, le faux vendeur.', 'Une catégorie, une ville, des annonces relues avant parution.'],
        ['Le créneau pris au téléphone et jamais noté dans l’agenda.', 'Un métier, un agenda commun au comptoir et au client, un rappel.'],
        ['Le message reçu deux fois, ou jamais, quand le réseau tombe.', 'Une messagerie privée, dans l’application de votre équipe.'],
        ['Les signalements du soir, et celui qui y répond le vendredi.', 'Un fil vidéo fermé, pour un public que vous avez déjà.'],
        ['Le stock faux, la promotion expirée, le colis revenu.', 'Un rayon tenu à jour, une commande, un suivi, un retour.'],
      ],
      line1: 'Les douze briques sont les mêmes pour tous : c’est la réponse à chacune qui change.', note: 'Jugement construit, pour préparer un devis · les noms cités appartiennent à leurs propriétaires.',
    },
    metier: {
      title: 'La première version, tissée avec la ville où elle vivra',
      alt: "Un métier à tisser. Sous les bandes, un socle toujours tissé : comptes, demande, statut, back-office. Six conditions locales tissent chacune une bande : argent en main propre, adresses sans numéro, réseau faible, arabe français et darija, téléphones anciens, appel et WhatsApp. Chaque bande ajoute une ou deux briques à la première version et en repousse parfois une. Les six ensemble ajoutent dix briques et en repoussent cinq. Jugement construit.",
      header: 'Cochez ce qui est vrai chez vous · une bande non tissée est une habitude copiée', base: 'le socle', baseLine: ['Comptes, demande, statut, back-office :', 'tissés dans tous les cas.'], rowSize: 23,
      names: ['Argent remis en main propre', 'Adresses sans numéro', 'Réseau faible', 'Arabe, français, darija', 'Téléphones anciens', 'On appelle, on écrit sur WhatsApp'],
      adds: ['+ caisse par chauffeur, + clôture du soir', '+ point sur la carte, + repère écrit', '+ file d’attente locale, + appel de secours', '+ écrans dans les deux sens, + note vocale', '+ version légère côté chauffeur', '+ lien WhatsApp et appel dans la commande'],
      waits: ['plus tard : paiement en ligne', 'plus tard : saisie automatique d’adresse', 'plus tard : position à la seconde', 'rien à repousser', 'plus tard : carte animée', 'plus tard : messagerie maison'],
      off: ['copié : chacun paie par carte', 'copié : une rue et un numéro suffisent', 'copié : le réseau est toujours là', 'copié : une seule langue à l’écran', 'copié : chacun a un téléphone récent', 'copié : tout se passe dans l’application'],
      boxes: ['briques ajoutées à la version 1', 'briques repoussées'],
      line1: 'Un losange : une brique de plus à construire. Une bobine : une brique qui attend son tour.', note: 'Jugement construit · une condition fausse chez vous ne se construit pas.',
    },
    quartiers: {
      title: 'Soixante chauffeurs, et la tentation d’ouvrir toute la ville',
      alt: "Six quartiers en colline, vingt maisons chacun, vingt demandes dans l'heure. Soixante chauffeurs se partagent les quartiers ouverts. Un quartier : soixante chauffeurs, vingt trajets servis sur vingt. Deux : trente-huit sur quarante. Trois : quarante-huit sur soixante. Quatre : quarante-huit sur quatre-vingts. Cinq : quarante-cinq sur cent. Six : quarante-deux sur cent vingt. Exemple construit.",
      header: 'Exemple construit · 60 chauffeurs, 20 demandes par quartier dans l’heure', district: 'Quartier', closed: 'pas encore ouvert', boxes: ['chauffeurs par quartier', 'trajets servis', 'trajets en attente'],
      bar: (a, b) => `${a} servis sur ${b}`, cardHead: (n, e, k) => `${n} quartier${k > 1 ? 's' : ''} ouvert${k > 1 ? 's' : ''} · ${e} chauffeurs${k > 1 ? ' dans chacun' : ''}`, cardMax: 68,
      cards: [
        'Chaque demande trouve une voiture. Le service tient ce qu’il promet, sur une petite carte.',
        'Une demande sur vingt attend. C’est le moment de mesurer, avant d’ouvrir ailleurs.',
        'Le troisième quartier apporte encore des trajets servis. Les attentes, elles, deviennent visibles.',
        'Toujours 48 trajets servis, et 32 personnes qui attendent. Le quatrième quartier n’a apporté que des déçus.',
        'Cinq quartiers, et moins de trajets servis qu’avec trois. La carte grandit, le service rétrécit.',
        'Six quartiers sur la carte, et à peu près un client servi sur trois. Les autres ne reviendront pas.',
      ],
      line1: 'Porte verte : un trajet servi. Porte rouge : quelqu’un attend. Voiture jaune : un chauffeur.', note: 'Exemple construit : la règle de service est inventée, seule la forme du phénomène compte.',
    },
  },
  en: {
    cover: { eyebrow: 'An app “like X” · twelve bricks · Algeria · 2027', title: ['Create an app like Uber', 'twelve bricks, one decides'], subtitle: ['Three quotes, three pieces of the same whole:', 'translating “like X” brick by brick'], quotes: ['Quote 1', 'Quote 2', 'Quote 3'] },
    rosace: {
      title: 'Create an app like X: twelve bricks, only one decides',
      alt: 'A zellige rosette of twelve tiles around a star. The twelve bricks: accounts, catalogue, search and feed, calendar, map and location, matching, messages, payment and cash, status and alerts, photos and video, moderation, back office. Depending on the model, one tile decides and the others are to build, to take ready-made, to put off or not needed. Ride: matching. Delivery: status. Classifieds: moderation. Booking: calendar. Messaging: messages. Video feed: feed. Shop or catalogue: catalogue. Constructed judgement.',
      header: 'The needle shows the brick that makes the model work · constructed judgement', nameSize: 37,
      names: ['Like Uber, Yango, inDrive', 'Like Uber Eats, Talabat, Glovo', 'Like Leboncoin, Vinted, Haraj', 'Like Doctolib, Planity, Airbnb', 'Like WhatsApp, Discord', 'Like TikTok, Facebook', 'Like Amazon, Netflix'],
      tags: ['a trip, right now', 'a meal, on time', 'an item, between strangers', 'a slot, without error', 'a message, for certain', 'one video, then another', 'a shelf, always right'],
      bricks: [['Accounts'], ['Catalogue'], ['Search', 'and feed'], ['Calendar'], ['Map and', 'location'], ['Matching'], ['Messages'], ['Payment', 'and cash'], ['Status', 'and alerts'], ['Photos', 'and video'], ['Moderation'], ['Back office']], brickSize: 24,
      keyHead: ['THE BRICK', 'THAT DECIDES'], keySize: 36,
      keys: ['a car close by,|quickly', 'one status|for three|people', 'true and|fresh|listings', 'a calendar|that never|lies', 'a message|that always|arrives', 'the right|thing to see|next', 'a catalogue|that is always|right'],
      legend: [['to build', 'with it'], ['to take', 'ready-made'], ['to put off', 'until later'], ['not needed', 'here']], heads: ['WHAT NOBODY SEES', 'A REASONABLE FIRST VERSION'], cardMax: 31,
      cards: [
        ['The driver who accepts, then calls to have it cancelled.', 'One district, a fare shown, cash, and a dispatcher behind.'],
        ['The kitchen running late while the courier waits outside.', 'A few kitchens close together, a preparation screen, cash.'],
        ['The item sold a month ago, the copied listing, the fake seller.', 'One category, one city, listings read before they appear.'],
        ['The slot taken by phone and never written in the calendar.', 'One trade, one calendar for counter and client, a reminder.'],
        ['The message received twice, or never, when the network drops.', 'Private messaging, inside the app your team already uses.'],
        ['The reports that come at night, and who answers on Friday.', 'A closed video feed, for an audience you already have.'],
        ['The wrong stock, the expired offer, the parcel sent back.', 'One shelf kept right, an order, its tracking, a return.'],
      ],
      line1: 'The twelve bricks are the same for everyone: what changes is the answer to each one.', note: 'Constructed judgement, to prepare a quote · the names quoted belong to their owners.',
    },
    metier: {
      title: 'The first version, woven with the city it will live in',
      alt: 'A loom. Below the bands, a base that is always woven: accounts, request, status, back office. Six local conditions each weave one band: cash in hand, addresses without numbers, weak network, Arabic French and darija, old phones, calls and WhatsApp. Each band adds one or two bricks to the first version and sometimes puts one off. All six add ten bricks and put off five. Constructed judgement.',
      header: 'Tick what is true where you are · a band left unwoven is a copied habit', base: 'the base', baseLine: ['Accounts, request, status, back office:', 'woven in every case.'], rowSize: 23,
      names: ['Cash handed over in person', 'Addresses without numbers', 'Weak network', 'Arabic, French, darija', 'Old phones', 'People call and write on WhatsApp'],
      adds: ['+ cash book per driver, + evening closing', '+ pin on the map, + landmark in words', '+ local queue, + fallback call', '+ screens in both directions, + voice note', '+ light version for the driver', '+ WhatsApp link and call inside the order'],
      waits: ['later: online payment', 'later: address autocomplete', 'later: second-by-second position', 'nothing to put off', 'later: animated map', 'later: in-house chat'],
      off: ['copied: everyone pays by card', 'copied: a street and a number are enough', 'copied: the network is always there', 'copied: one language on the screen', 'copied: everyone has a recent phone', 'copied: everything happens in the app'],
      boxes: ['bricks added to version 1', 'bricks put off'],
      line1: 'A lozenge: one more brick to build. A spool: a brick that waits for its turn.', note: 'Constructed judgement · a condition that is false where you are is not built.',
    },
    quartiers: {
      title: 'Sixty drivers, and the temptation to open the whole city',
      alt: 'Six hillside districts, twenty houses each, twenty requests in the hour. Sixty drivers are shared between the open districts. One district: sixty drivers, twenty trips served out of twenty. Two: thirty-eight out of forty. Three: forty-eight out of sixty. Four: forty-eight out of eighty. Five: forty-five out of a hundred. Six: forty-two out of a hundred and twenty. Constructed example.',
      header: 'Constructed example · 60 drivers, 20 requests per district in the hour', district: 'District', closed: 'not open yet', boxes: ['drivers per district', 'trips served', 'trips waiting'],
      bar: (a, b) => `${a} served of ${b}`, cardHead: (n, e, k) => `${n} district${k > 1 ? 's' : ''} open · ${e} drivers${k > 1 ? ' in each' : ''}`, cardMax: 68,
      cards: [
        'Every request finds a car. The service keeps its promise, on a small map.',
        'One request in twenty waits. This is the moment to measure, before opening elsewhere.',
        'The third district still brings trips served. The waiting, however, begins to show.',
        'Still 48 trips served, and 32 people waiting. The fourth district has brought only disappointment.',
        'Five districts, and fewer trips served than with three. The map grows, the service shrinks.',
        'Six districts on the map, and about one customer served out of three. The others will not come back.',
      ],
      line1: 'Green door: a trip served. Red door: someone is waiting. Yellow car: a driver.', note: 'Constructed example: the service rule is invented, only the shape of the effect matters.',
    },
  },
  ar: {
    cover: { eyebrow: 'تطبيق «مثل كذا» · ' + I(12) + ' لبنة · الجزائر · ' + I(2027), title: ['إنشاء تطبيق مثل أوبر', 'اثنتا عشرة لبنة، وواحدة تحسم'], subtitle: ['ثلاثة عروض، وثلاث قطع مختلفة من الكل نفسه:', 'ترجمة «مثل كذا» لبنةً لبنة'], quotes: ['العرض ' + I(1), 'العرض ' + I(2), 'العرض ' + I(3)] },
    rosace: {
      title: 'إنشاء تطبيق مثل كذا: اثنتا عشرة لبنة، وواحدة تحسم',
      alt: 'زخرفة زليج من اثنتي عشرة قطعة حول نجمة. اللبنات: الحسابات، الفهرس، البحث والموجز، المواعيد، الخريطة والموقع، الإسناد، الرسائل، الدفع والصندوق، الحالات والتنبيهات، الصور والفيديو، الإشراف، لوحة الإدارة. حسب النموذج تحسم قطعة واحدة، والباقي يُبنى أو يُؤخذ جاهزاً أو يُؤجَّل أو لا حاجة إليه. النقل: الإسناد. التوصيل: الحالات. الإعلانات: الإشراف. الحجز: المواعيد. المراسلة: الرسائل. موجز الفيديو: الموجز. المتجر: الفهرس. تقدير افتراضي.',
      header: 'الإبرة تشير إلى اللبنة التي تجعل النموذج يعمل · تقدير افتراضي', nameSize: 35,
      names: ['مثل أوبر ويانغو وإن درايف', 'مثل أوبر إيتس وطلبات وغلوفو', `مثل ${I('Leboncoin')} وفينتد وحراج`, `مثل ${I('Doctolib')} و${I('Planity')} و${I('Airbnb')}`, 'مثل واتساب وديسكورد', 'مثل تيك توك وفيسبوك', 'مثل أمازون ونتفليكس'],
      tags: ['رحلة الآن', 'وجبة في وقتها', 'غرض بين غرباء', 'موعد بلا خطأ', 'رسالة تصل حتماً', 'فيديو ثم آخر', 'رف صحيح دائماً'],
      bricks: [['الحسابات'], ['الفهرس'], ['البحث', 'والموجز'], ['المواعيد'], ['الخريطة', 'والموقع'], ['الإسناد'], ['الرسائل'], ['الدفع', 'والصندوق'], ['الحالات', 'والتنبيهات'], ['الصور', 'والفيديو'], ['الإشراف'], ['لوحة', 'الإدارة']], brickSize: 25,
      keyHead: ['اللبنة', 'الحاسمة'], keySize: 36,
      keys: ['سيارة قريبة|بسرعة', 'حالة واحدة|يراها|ثلاثة أشخاص', 'إعلانات|صادقة|وجديدة', 'رزنامة|لا تكذب|أبداً', 'رسالة|تصل|دائماً', 'الشيء المناسب|لتراه|بعد هذا', 'فهرس|صحيح|دائماً'],
      legend: [['تُبنى', 'معها'], ['تُؤخذ', 'جاهزة'], ['تُؤجَّل', 'إلى لاحق'], ['لا حاجة', 'إليها هنا']], heads: ['ما لا يراه أحد', 'نسخة أولى معقولة'], cardMax: 37,
      cards: [
        ['السائق الذي يقبل ثم يتصل ليطلب الإلغاء.', 'حي واحد، وسعر معروض، ونقد، وموزّع رحلات في الخلف.'],
        ['المطبخ المتأخر بينما ينتظر عامل التوصيل في الخارج.', 'مطابخ قليلة متقاربة، وشاشة تحضير، ونقد.'],
        ['الغرض المبيع منذ شهر، والإعلان المنسوخ، والبائع المزيف.', 'صنف واحد، ومدينة واحدة، وإعلانات تُقرأ قبل ظهورها.'],
        ['الموعد المأخوذ بالهاتف ولم يُكتب قط في الرزنامة.', 'مهنة واحدة، ورزنامة مشتركة بين المكتب والزبون، وتذكير.'],
        ['الرسالة التي تصل مرتين أو لا تصل حين تنقطع الشبكة.', 'مراسلة خاصة داخل تطبيق فريقك.'],
        ['بلاغات الليل، ومن يجيب عنها يوم الجمعة.', 'موجز فيديو مغلق لجمهور عندك من قبل.'],
        ['المخزون الخاطئ، والعرض المنتهي، والطرد المُعاد.', 'رف واحد صحيح، وطلب، وتتبع، وإرجاع.'],
      ],
      line1: 'اللبنات الاثنتا عشرة هي نفسها للجميع: ما يتغير هو الجواب عن كل واحدة.', note: 'تقدير افتراضي لتحضير عرض · الأسماء المذكورة ملك لأصحابها.',
    },
    metier: {
      title: 'النسخة الأولى منسوجة مع المدينة التي ستعيش فيها',
      alt: 'نول نسيج. تحت الأشرطة قاعدة منسوجة دائماً: الحسابات والطلب والحالة ولوحة الإدارة. ستة شروط محلية ينسج كل منها شريطاً: النقد باليد، عناوين بلا أرقام، شبكة ضعيفة، عربية وفرنسية ودارجة، هواتف قديمة، اتصال وواتساب. كل شريط يضيف لبنة أو لبنتين إلى النسخة الأولى ويؤجل أحياناً واحدة. الستة معاً تضيف عشر لبنات وتؤجل خمساً. تقدير افتراضي.',
      header: 'حدد ما هو صحيح عندك · الشريط غير المنسوج عادةٌ منسوخة', base: 'القاعدة', baseLine: ['الحسابات والطلب والحالة ولوحة الإدارة:', 'منسوجة في كل الأحوال.'], rowSize: 23,
      names: ['نقد يُسلَّم باليد', 'عناوين بلا أرقام', 'شبكة ضعيفة', 'عربية وفرنسية ودارجة', 'هواتف قديمة', 'الناس يتصلون ويكتبون على واتساب'],
      adds: ['+ صندوق لكل سائق، + إغلاق المساء', '+ نقطة على الخريطة، + مَعلَم مكتوب', '+ طابور محلي، + اتصال احتياطي', '+ شاشات في الاتجاهين، + رسالة صوتية', '+ نسخة خفيفة للسائق', '+ رابط واتساب واتصال داخل الطلب'],
      waits: ['لاحقاً: الدفع عبر الإنترنت', 'لاحقاً: إكمال العنوان آلياً', 'لاحقاً: الموقع بالثانية', 'لا شيء يُؤجَّل', 'لاحقاً: الخريطة المتحركة', 'لاحقاً: دردشة خاصة'],
      off: ['منسوخ: الجميع يدفع بالبطاقة', 'منسوخ: شارع ورقم يكفيان', 'منسوخ: الشبكة موجودة دائماً', 'منسوخ: لغة واحدة على الشاشة', 'منسوخ: عند الجميع هاتف حديث', 'منسوخ: كل شيء يجري داخل التطبيق'],
      boxes: ['لبنات تُضاف إلى النسخة الأولى', 'لبنات تُؤجَّل'],
      line1: 'معيّن: لبنة إضافية تُبنى. بكرة: لبنة تنتظر دورها.', note: 'تقدير افتراضي · الشرط غير الصحيح عندك لا يُبنى.',
    },
    quartiers: {
      title: 'ستون سائقاً، وإغراء فتح المدينة كلها',
      alt: 'ستة أحياء على تلال، في كل حي عشرون بيتاً وعشرون طلباً في الساعة. ستون سائقاً يتوزعون على الأحياء المفتوحة. حي واحد: ستون سائقاً وعشرون رحلة من عشرين. حيان: ثمان وثلاثون من أربعين. ثلاثة: ثمان وأربعون من ستين. أربعة: ثمان وأربعون من ثمانين. خمسة: خمس وأربعون من مئة. ستة: اثنتان وأربعون من مئة وعشرين. مثال افتراضي.',
      header: 'مثال افتراضي · ' + I(60) + ' سائقاً، و' + I(20) + ' طلباً في كل حي خلال ساعة', district: 'الحي', closed: 'لم يُفتح بعد', boxes: ['سائقون في كل حي', 'رحلات أُنجزت', 'رحلات تنتظر'],
      bar: (a, b) => `${a} من ${b}`, cardHead: (n, e) => `الأحياء المفتوحة: ${n} · السائقون في كل حي: ${e}`, cardMax: 76,
      cards: [
        'كل طلب يجد سيارة. الخدمة تفي بوعدها، على خريطة صغيرة.',
        'طلب واحد من كل عشرين ينتظر. هذا وقت القياس قبل الفتح في مكان آخر.',
        'الحي الثالث ما زال يضيف رحلات منجزة. لكن الانتظار بدأ يظهر.',
        `ما زالت الرحلات المنجزة ${I(48)}، وينتظر ${I(32)} شخصاً. لم يضف الحي الرابع إلا خيبة.`,
        'خمسة أحياء، ورحلات منجزة أقل مما كان مع ثلاثة. الخريطة تكبر والخدمة تصغر.',
        'ستة أحياء على الخريطة، ويُخدَم زبون واحد من ثلاثة تقريباً. والباقون لن يعودوا.',
      ],
      line1: 'باب أخضر: رحلة أُنجزت. باب أحمر: شخص ينتظر. سيارة صفراء: سائق.', note: 'مثال افتراضي: قاعدة الخدمة مخترعة، والمهم شكل الظاهرة فقط.',
    },
  },
};
