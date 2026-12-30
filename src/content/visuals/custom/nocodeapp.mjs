// Bespoke animated figures for the 2027 post "application no code" (where the wall is, and keeping the key).
// Toy bricks in isometric for what stacks, brass keys on a pegboard for what stays yours, a canal lock for leaving.
//  coverArt(): the cover; a brick hops up a staircase of bricks and meets a stone wall; a key swings beside it.
//  mur():      reader-driven choice (data-choice): eight requests of a constructed training centre. The brick
//              lands on the tower (mint), crosses a bridge to a service next door (amber) or hits the wall (coral).
//  cles():     reader-driven toggles (data-t-*): six keys. A key hangs on the service's board or on your ring.
//              The count is one text per number of keys lit; keys drawn on the ring = number shown.
//  passage():  reader-driven range (data-v, 1 to 8): leaving, as a canal lock. Water level = number of rows, drawn
//              to scale from STEPS; every total and gap on the drawing is computed from STEPS.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the page
// wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const MINT = '#7ED9C0';
const AMBER = '#F2B544';
const CORAL = '#FF8A76';
const DEEP = '#10171D';
const EDGE = '#2B3640';
const SLATE = '#5C6B78';
const BRASS = '#E7B85A';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const path = (c, pts, color, sw = 1.6, extra = '') => `<polyline points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
const poly = (c, pts, fill, stroke = 'none', sw = 1) => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 22, fill: C.fg }) + tx(c, 80, y + 32, t.note, { size: 18, font: 'mono', fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;

// ── isometric bricks ──────────────────────────────────────────────────────
const PAL = {
  mint: { t: '#9BE7D2', l: '#45AE94', r: '#2C7F6B' },
  amber: { t: '#F9D189', l: '#DDA03A', r: '#A9761F' },
  coral: { t: '#FFB0A1', l: '#E76A55', r: '#B24736' },
  lilac: { t: '#D5CBF8', l: '#9A8ADB', r: '#6E5FB4' },
  sky: { t: '#B5DDF6', l: '#5BA3CF', r: '#3C7AA3' },
  stone: { t: '#9BA6B0', l: '#65717C', r: '#4B5762' },
  base: { t: '#2E4A44', l: '#1E332F', r: '#172824' },
};
const isoP = (ox, oy, u) => (x, y, z) => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
function brick(c, p, u, x, y, z, w, d, h, pal, studs = true) {
  const k = PAL[pal];
  let s = poly(c, [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)], k.l, '#0B1115', 1);
  s += poly(c, [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)], k.r, '#0B1115', 1);
  s += poly(c, [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)], k.t, '#0B1115', 1);
  if (studs) {
    const rx = u * 0.34; const ry = rx * 0.56; const sh = u * 0.16;
    for (let i = 0; i < w; i += 1) for (let j = 0; j < d; j += 1) {
      const [a, b] = p(x + i + 0.5, y + j + 0.5, z + h); const X = f1(c.X(a));
      s += `<ellipse cx="${X}" cy="${f1(b)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${k.l}"/><rect x="${f1(c.X(a) - rx)}" y="${f1(b - sh)}" width="${f1(rx * 2)}" height="${f1(sh)}" fill="${k.l}"/><ellipse cx="${X}" cy="${f1(b - sh)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${k.t}" stroke="${k.l}" stroke-width="1"/>`;
    }
  }
  return s;
}
// a stone wall of courses, long along x
function wall(c, p, u, n, levels, h) {
  let s = '';
  for (let l = 0; l < levels; l += 1) {
    const off = l % 2 ? 0.5 : 0;
    const xs = l % 2 ? [[0, 0.5], ...Array.from({ length: n - 1 }, (_, i) => [0.5 + i, 1]), [n - 0.5, 0.5]] : Array.from({ length: n }, (_, i) => [i + off, 1]);
    xs.forEach(([x, w]) => { s += brick(c, p, u, x, 0, l * h, w, 0.8, h, 'stone', false); });
  }
  return s;
}

// ── keys, drawn pointing down from the hole at (0,0), physical coordinates ─
const KCOL = { donnees: '#7ED9C0', domaine: '#8FC7EE', store: '#FFA493', fichiers: '#F2C56B', textes: '#C9BEF2', code: '#E9E4D8' };
function keySign(k, x, y) {
  const D = '#14202A';
  const ln = (a, b, d, e, w = 3.4) => `<line x1="${x + a}" y1="${y + b}" x2="${x + d}" y2="${y + e}" stroke="${D}" stroke-width="${w}" stroke-linecap="round"/>`;
  const p = (d, w = 3.4, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${D}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  switch (k) {
    case 'donnees': return `<ellipse cx="${x}" cy="${y - 10}" rx="14" ry="5" fill="none" stroke="${D}" stroke-width="3.2"/>` + p(`M ${x - 14} ${y - 10} V ${y + 11} Q ${x} ${y + 20} ${x + 14} ${y + 11} V ${y - 10} M ${x - 14} ${y + 1} Q ${x} ${y + 10} ${x + 14} ${y + 1}`, 3.2);
    case 'domaine': return `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${D}" stroke-width="3.2"/><ellipse cx="${x}" cy="${y}" rx="6" ry="15" fill="none" stroke="${D}" stroke-width="2.8"/>` + ln(-15, 0, 15, 0, 2.8);
    case 'store': return p(`M ${x - 14} ${y - 6} H ${x + 14} L ${x + 12} ${y + 15} H ${x - 12} Z M ${x - 6} ${y - 6} Q ${x - 6} ${y - 16} ${x} ${y - 16} Q ${x + 6} ${y - 16} ${x + 6} ${y - 6}`, 3.2);
    case 'fichiers': return p(`M ${x - 15} ${y - 10} H ${x - 4} L ${x} ${y - 5} H ${x + 15} V ${y + 13} H ${x - 15} Z`, 3.2);
    case 'textes': return ln(-13, -9, 13, -9) + ln(-13, 0, 13, 0) + ln(-13, 9, 4, 9);
    default: return p(`M ${x - 6} ${y - 9} L ${x - 15} ${y} L ${x - 6} ${y + 9} M ${x + 6} ${y - 9} L ${x + 15} ${y} L ${x + 6} ${y + 9}`, 3.4);
  }
}
const TEETH = { donnees: [[148, 22], [172, 14]], domaine: [[140, 14], [160, 22], [180, 14]], store: [[156, 24]], fichiers: [[144, 18], [176, 24]], textes: [[138, 12], [156, 12], [174, 12]], code: [[146, 24], [166, 10], [182, 20]] };
function keyShape(k) {
  const col = KCOL[k];
  let s = `<circle cx="0" cy="44" r="36" fill="${col}" stroke="#0B1115" stroke-width="2"/><circle cx="0" cy="12" r="6" fill="#0B1115"/>`;
  s += `<rect x="-8" y="78" width="16" height="116" rx="4" fill="${col}" stroke="#0B1115" stroke-width="1.5"/>`;
  s += TEETH[k].map(([y, w]) => `<rect x="7" y="${y}" width="${w}" height="10" rx="2" fill="${col}"/>`).join('');
  return s + keySign(k, 0, 46);
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ncc'; const css = []; const H = 670; const sg = rtl ? -1 : 1; const u = 34; const h = 0.72;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 290, t.subtitle, 104, 1, 25, { size: 20, fill: C.fg55 });
  // staircase of bricks
  const PX = (i) => 160 + i * 142; const OY = 574; const cols = ['mint', 'sky', 'amber', 'lilac', 'mint'];
  for (let i = 0; i < 5; i += 1) {
    const p = isoP(PX(i), OY, u);
    for (let l = 0; l <= i; l += 1) s += brick(c, p, u, 0, 0, l * h, 2, 2, h, cols[(i + l) % 5], l === i);
  }
  // the wall
  const wp = isoP(884, 566, u);
  s += wall(c, wp, u, 4, 10, 0.72);
  // the hopping brick: lands on each column, then bounces on the wall
  const top = (i) => OY - (i + 1) * h * u;
  const pos = [...Array(5)].map((_, i) => [(PX(i) - PX(0)) * sg, top(i) - top(0)]);
  const kf = [];
  pos.forEach(([x, y], i) => {
    const a = 4 + i * 15;
    kf.push(`${a}%,${a + 5}%{transform:translate(${f1(x)}px,${f1(y)}px)}`);
    if (i < 4) kf.push(`${a + 10}%{transform:translate(${f1(x + 71 * sg)}px,${f1(y - 74)}px)}`);
  });
  kf.push(`78%{transform:translate(${f1(pos[4][0] + 72 * sg)}px,${f1(pos[4][1] - 30)}px)}86%,94%{transform:translate(${f1(pos[4][0])}px,${f1(pos[4][1])}px)}100%{transform:translate(0px,0px)}`);
  css.push(`@keyframes ${P}-hop{0%{transform:translate(0px,0px)}${kf.join('')}}@keyframes ${P}-sw{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}@keyframes ${P}-hit{0%,75%,84%,100%{opacity:.25}78%{opacity:1}}`);
  s += `<g style="animation:${P}-hop 11s ease-in-out infinite" transform="translate(${f1(pos[4][0])} ${f1(pos[4][1])})">` + brick(c, isoP(PX(0), top(0), u), u, 0, 0, 0, 2, 2, h, 'coral') + '</g>';
  s += `<g style="animation:${P}-hit 11s linear infinite" opacity=".9">` + [[812, 394, 836, 408], [806, 424, 834, 426], [812, 454, 836, 444]].map(([a, b, d, e]) => seg(c, a, b, d, e, CORAL, 4)).join('') + '</g>';
  // the key beside the wall
  const kx = c.X(1078);
  s += `<line x1="${f1(kx)}" y1="330" x2="${f1(kx)}" y2="372" stroke="${SLATE}" stroke-width="3"/><circle cx="${f1(kx)}" cy="330" r="7" fill="${SLATE}"/>`;
  s += `<g transform="translate(${f1(kx)} 372)"><g style="animation:${P}-sw 3.4s ease-in-out infinite"><circle cx="0" cy="6" r="20" fill="none" stroke="${C.fg70}" stroke-width="5"/><g transform="translate(0 14)">${keyShape('fichiers')}</g></g></g>`;
  s += text(c, 80, 652, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. eight requests: stacks, needs a bridge, meets the wall ─────────────
export const NEEDS = ['inscrits', 'presence', 'groupe', 'recu', 'arabe', 'paiement', 'rattrapage', 'reseau'];
export const VERDICT = { inscrits: 0, presence: 0, groupe: 0, recu: 1, arabe: 1, paiement: 1, rattrapage: 2, reseau: 2 };
const M_DEF = 'reseau';

export function mur(t, rtl, st = M_DEF) {
  const c = ctx(rtl); const P = 'ncm'; const css = []; const H = 1164; const sg = rtl ? -1 : 1; const u = 46; const h = 0.86;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-x{opacity:0}`);
  css.push(`@keyframes ${P}-dp{0%{transform:translateY(-120px);opacity:0}12%{opacity:1}34%,100%{transform:translateY(0px);opacity:1}}`);
  css.push(`@keyframes ${P}-br{0%,8%{transform:translateX(${-310 * sg}px)}44%,100%{transform:translateX(0px)}}`);
  css.push(`@keyframes ${P}-wl{0%,6%{transform:translate(${-470 * sg}px,0px)}32%{transform:translate(0px,0px)}42%{transform:translate(${-52 * sg}px,4px) rotate(${-7 * sg}deg)}58%,100%{transform:translate(${-66 * sg}px,128px) rotate(${-16 * sg}deg)}}`);
  css.push(`@keyframes ${P}-hit{0%,28%,56%,100%{opacity:.2}34%,44%{opacity:1}}@keyframes ${P}-go{to{stroke-dashoffset:-30}}`);
  const COL = [MINT, AMBER, CORAL]; const PC = ['mint', 'amber', 'coral'];
  // the request, in words
  s += rect(c, 80, 126, 1040, 66, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 10 });
  // the scene
  s += rect(c, 80, 206, 1040, 460, { fill: '#0B1318', stroke: EDGE, sw: 1.5, r: 14 });
  const OY = 482; const main = isoP(300, OY, u); const side = isoP(610, OY, u); const wp = isoP(888, OY - 12, u);
  s += brick(c, main, u, -1, -1, -0.3, 4, 4, 0.3, 'base');
  // the app already standing: four courses
  ['sky', 'lilac', 'sky', 'lilac'].forEach((pal, l) => { s += brick(c, main, u, 0, 0, l * h, 2, 2, h, pal, l === 3); });
  // a dashed place for a service next door, and the wall
  const ghost = [side(0, 2, 0), side(2, 2, 0), side(2, 0, 0), side(0, 0, 0), side(0, 2, 0)];
  s += path(c, ghost, SLATE, 2, ' stroke-dasharray="6 8"');
  s += wall(c, wp, u, 4, 6, h * 0.94);
  const topY = OY - 4 * h * u;
  const on = (v) => VERDICT[st] === v;
  const cls = (v) => `${P}-t ${P}-x ${P}-v${v}`;
  // stack
  s += `<g class="${cls(0)}" opacity="${on(0) ? 1 : 0}"><g style="animation:${P}-dp 4s ease-in infinite">` + brick(c, isoP(300, topY, u), u, 0, 0, 0, 2, 2, h, PC[0]) + '</g></g>';
  // bridge: the service next door, the deck, the brick
  s += `<g class="${cls(1)}" opacity="${on(1) ? 1 : 0}">`;
  [0, 1, 2, 3].forEach((l) => { s += brick(c, side, u, 0, 0, l * h, 2, 2, h, 'amber', l === 3); });
  const dy = topY + u;
  s += seg(c, 372, dy + 10, 538, dy + 10, '#6B4A12', 16) + seg(c, 372, dy, 538, dy, '#C98F32', 14) + path(c, [[372, dy - 8], [400, dy - 34], [455, dy - 52], [510, dy - 34], [538, dy - 8]], BRASS, 3.5) + [400, 428, 455, 482, 510].map((x, j) => seg(c, x, dy - 4, x, dy - [34, 44, 52, 44, 34][j], BRASS, 2)).join('');
  s += `<g style="animation:${P}-br 4.4s ease-in-out infinite">` + brick(c, isoP(610, topY, u), u, 0, 0, 0, 2, 2, h, PC[1]) + '</g></g>';
  // wall: the brick flies, hits, falls
  s += `<g class="${cls(2)}" opacity="${on(2) ? 1 : 0}"><g style="animation:${P}-wl 4.6s ease-in infinite;transform-origin:${f1(c.X(768))}px ${f1(topY + 90)}px">` + brick(c, isoP(768, topY + 44, u), u, 0, 0, 0, 2, 2, h, PC[2]) + `</g><g style="animation:${P}-hit 4.6s linear infinite" opacity=".9">` + [[844, 344, 872, 360], [834, 386, 868, 388], [844, 430, 872, 416]].map(([a, b, d, e]) => seg(c, a, b, d, e, CORAL, 5)).join('') + '</g></g>';
  // scene labels
  s += tx(c, 300, 653, t.places[0], { size: 20, fill: C.fg70, anchor: 'middle' }) + `<g class="${P}-t ${P}-p1" opacity="${on(1) ? 1 : 0.45}">` + tx(c, 610, 653, t.places[1], { size: 20, fill: C.fg70, anchor: 'middle' }) + '</g>' + tx(c, 946, 653, t.places[2], { size: 20, fill: C.fg70, anchor: 'middle' });
  // three columns: the eight requests by verdict
  const CX = [80, 434, 788];
  [0, 1, 2].forEach((v) => {
    const list = NEEDS.filter((n) => VERDICT[n] === v); const x = CX[v];
    s += `<g data-col="${v}">` + rect(c, x, 684, 332, 208, { fill: DEEP, stroke: COL[v], sw: 2, r: 12 }) + tx(c, x + 22, 724, t.verdicts[v], { size: 26, font: 'serif', fill: COL[v] }) + tx(c, x + 310, 724, num(c, list.length), { size: 28, font: 'serif', fill: COL[v], anchor: 'end' });
    list.forEach((n, j) => {
      const y = 746 + j * 46; const i = NEEDS.indexOf(n);
      s += rect(c, x + 12, y, 308, 40, { fill: '#17232B', stroke: 'none', r: 8 }) + tx(c, x + 26, y + 28, t.names[i], { size: 23, fill: C.fg70 });
      s += `<g class="${P}-t ${P}-x ${P}-n-${n}" opacity="${n === st ? 1 : 0}">` + rect(c, x + 12, y, 308, 40, { fill: COL[v], stroke: 'none', r: 8 }) + tx(c, x + 26, y + 28, t.names[i], { size: 23, fill: '#14202A', weight: 500 }) + '</g>';
    });
    s += '</g>';
  });
  // two cards
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 910, 510, 172, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 }) + tx(c, x + 24, 950, t.heads[m], { size: 20, fill: m ? AMBER : C.fg55, weight: 500 }); });
  NEEDS.forEach((n, i) => {
    const v = VERDICT[n];
    css.push(`[data-choice="${n}"] svg .${P}-v${v},[data-choice="${n}"] svg .${P}-n-${n}{opacity:1}`);
    if (v === 1) css.push(`[data-choice="${n}"] svg .${P}-p1{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-n-${n}" opacity="${n === st ? 1 : 0}">` + tx(c, 104, 170, t.asks[i], { size: 29, font: 'serif', fill: COL[v] }) + [0, 1].map((m) => lines(c, 104 + m * 530, 988, t.cards[i][m], t.cardMax, 3, 33, { size: 26, fill: C.fg })).join('') + '</g>';
  });
  s += footer(c, t, 1116);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. six keys: on the service's board, or on your ring ──────────────────
export const KEYS = ['donnees', 'domaine', 'store', 'fichiers', 'textes', 'code'];
export const CLES_ON = ['donnees', 'domaine'];

export function cles(t, rtl, st = CLES_ON) {
  const c = ctx(rtl); const P = 'nck'; const css = []; const H = 1216; const sg = rtl ? -1 : 1; const on = (k) => st.includes(k);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-sw{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}@keyframes ${P}-ti{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}`);
  KEYS.forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-of-${k}{opacity:0}`));
  // your side: cloth and ring
  s += rect(c, 80, 126, 520, 520, { fill: '#16211D', stroke: MINT, sw: 2.5, r: 18 }) + tx(c, 340, 172, t.sides[0], { size: 27, font: 'serif', fill: MINT, anchor: 'middle' });
  // the service's pegboard
  s += rect(c, 630, 126, 490, 520, { fill: '#2A221A', stroke: '#5E4B34', sw: 2.5, r: 18 });
  for (let i = 0; i < 12; i += 1) for (let j = 0; j < 11; j += 1) s += circle(c, 660 + i * 39, 210 + j * 40, 3, { fill: '#17120D' });
  s += tx(c, 875, 172, t.sides[1], { size: 27, font: 'serif', fill: BRASS, anchor: 'middle' });
  const ANG = [-60, -36, -12, 12, 36, 60];
  const ring = [c.X(340), 318];
  KEYS.forEach((k, i) => {
    // on the board
    const bx = c.X(706 + (i % 3) * 169); const by = 216 + Math.floor(i / 3) * 214;
    s += `<circle cx="${f1(bx)}" cy="${by}" r="9" fill="#8A6C45"/><path d="M ${f1(bx)} ${by + 10} v 168" stroke="#4A3B29" stroke-width="3" stroke-dasharray="4 8"/><circle cx="${f1(bx)}" cy="${by + 52}" r="36" fill="none" stroke="#4A3B29" stroke-width="3" stroke-dasharray="4 8"/>`;
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" data-board="${k}" opacity="${on(k) ? 0 : 1}"><g transform="translate(${f1(bx)} ${by})"><g style="animation:${P}-ti ${f1(3.4 + i * 0.3)}s ease-in-out infinite"><g transform="scale(.98)">${keyShape(k)}</g></g></g></g>`;
  });
  // the ring, keys fanned around it
  s += `<circle cx="${f1(ring[0])}" cy="${ring[1]}" r="112" fill="none" stroke="#3D4A52" stroke-width="13"/><circle cx="${f1(ring[0])}" cy="${ring[1]}" r="112" fill="none" stroke="#B9C4CC" stroke-width="9"/>`;
  KEYS.forEach((k, i) => {
    const a = ANG[i] * sg; const rad = (a * Math.PI) / 180;
    const x = ring[0] - Math.sin(rad) * -112; const y = ring[1] + Math.cos(rad) * 112;
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" data-ring="${k}" opacity="${on(k) ? 1 : 0}"><g transform="translate(${f1(x)} ${f1(y)}) rotate(${-a})"><g style="animation:${P}-sw ${f1(2.6 + i * 0.25)}s ease-in-out infinite"><g transform="translate(0 -11) scale(.92)">${keyShape(k)}</g></g></g></g>`;
  });
  // the count, one text per number of keys
  s += rect(c, 80, 664, 1040, 92, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 }) + tx(c, 220, 722, t.unit, { size: 27, fill: C.fg }) + tx(c, 1096, 722, t.rule, { size: 22, fill: C.fg55, anchor: 'end' });
  for (let n = 0; n <= KEYS.length; n += 1) {
    const sel = [];
    for (let b = 0; b < 2 ** KEYS.length; b += 1) { const set = KEYS.filter((_, j) => b & (1 << j)); if (set.length === n) sel.push('div' + KEYS.map((k) => (set.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('') + `>svg .${P}-n${n}`); }
    css.push(`${sel.join(',')}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-n${n}" data-total="${n}" opacity="${st.length === n ? 1 : 0}">` + tx(c, 152, 732, num(c, n + ' / ' + KEYS.length), { size: 52, font: 'serif', fill: n ? MINT : CORAL, anchor: 'middle' }) + '</g>';
  }
  // six cards
  KEYS.forEach((k, i) => {
    const x = 80 + (i % 2) * 530; const y = 776 + Math.floor(i / 2) * 124;
    const card = (lit) => rect(c, x, y, 510, 112, { fill: lit ? '#122A25' : DEEP, stroke: lit ? MINT : EDGE, sw: lit ? 2 : 1.5, r: 12 }) + `<circle cx="${f1(c.X(x + 50))}" cy="${y + 56}" r="30" fill="${lit ? KCOL[k] : SLATE}"/>` + keySign(k, Math.round(c.X(x + 50)), y + 57) + tx(c, x + 100, y + 36, t.names[i], { size: 23, fill: lit ? MINT : C.fg, weight: 500 }) + lines(c, x + 100, y + 67, t.cards[i][lit ? 0 : 1], t.cardMax, 2, 29, { size: 24, fill: lit ? C.fg : C.fg70 });
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">${card(false)}</g><g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">${card(true)}</g>`;
  });
  s += footer(c, t, 1168);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. leaving: a canal lock, counts reconciled ───────────────────────────
// [enrolments, receipts, attendance] in the old app and in the new one. Every number on the drawing comes from here.
export const STEPS = [
  { o: [1200, 2300, 18500], n: [0, 0, 0] },
  { o: [1210, 2330, 18700], n: [0, 0, 0] },
  { o: [1220, 2350, 18930], n: [1214, 2350, 18930] },
  { o: [1220, 2350, 18930], n: [1220, 2350, 18930] },
  { o: [1250, 2400, 19350], n: [1250, 2388, 19350] },
  { o: [1262, 2418, 19420], n: [1258, 2412, 19330] },
  { o: [1262, 2418, 19420], n: [1262, 2418, 19420] },
  { o: [1262, 2418, 19420], n: [1264, 2423, 19473] },
];
const sum = (a) => a.reduce((x, y) => x + y, 0);
export const totals = (v) => { const s = STEPS[v - 1]; const o = sum(s.o); const n = sum(s.n); return { o, n, gap: n - o }; };
const V_DEF = 5;
const group = (n, sep) => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
export const fmt = (n, loc) => group(n, loc === 'fr' ? ' ' : ',');
const signed = (n, loc) => (n === 0 ? '0' : `${n > 0 ? '+' : '−'}${fmt(n, loc)}`);

export function passage(t, rtl, v = V_DEF) {
  const c = ctx(rtl); const P = 'ncp'; const css = []; const H = 1290; const N = STEPS.length; const loc = t.loc; const n2 = (x) => (rtl ? I(x) : x);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .5s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-wv{to{transform:translateX(${rtl ? 60 : -60}px)}}@keyframes ${P}-bo{0%,100%{transform:translateY(0px) rotate(-1deg)}50%{transform:translateY(5px) rotate(1.2deg)}}@keyframes ${P}-go{to{stroke-dashoffset:-36}}@keyframes ${P}-fl{0%,100%{transform:skewY(0deg)}50%{transform:skewY(6deg)}}`);
  // steps
  for (let k = 1; k <= N; k += 1) {
    const x = 80 + (k - 1) * 62;
    css.push(`[data-v="${k}"] svg .${P}-s${k}{opacity:1}`);
    s += rect(c, x, 124, 52, 52, { fill: DEEP, stroke: SLATE, sw: 2, r: 10 }) + tx(c, x + 26, 159, num(c, k), { size: 25, fill: C.fg55, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-x ${P}-s${k}" opacity="${k === v ? 1 : 0}">` + rect(c, x, 124, 52, 52, { fill: AMBER, stroke: 'none', r: 10 }) + tx(c, x + 26, 159, num(c, k), { size: 25, fill: '#14202A', anchor: 'middle', weight: 500 }) + tx(c, 600, 162, t.steps[k - 1], { size: 36, font: 'serif', fill: AMBER }) + '</g>';
  }
  // sky, stone bed
  const T = 198; const FL = 640; const FULL = 236; const MAX = totals(N).n;
  s += `<defs><linearGradient id="${P}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14263A"/><stop offset="1" stop-color="#23455A"/></linearGradient></defs>`;
  s += `<rect x="80" y="${T}" width="1040" height="${FL - T + 92}" rx="14" fill="url(#${P}-sky)"/>`;
  const B = [[104, 424], [486, 714], [776, 1096]];
  s += `<defs>${B.map(([a, b], i) => `<clipPath id="${P}-b${i}"><rect x="${f1(c.RX(a, b - a))}" y="${T}" width="${b - a}" height="${FL - T}"/></clipPath>`).join('')}</defs>`;
  B.forEach(([a, b]) => { s += rect(c, a, FL - FULL - 30, b - a, FULL + 30, { fill: '#0E1C28', stroke: 'none' }); });
  const water = (i, y) => {
    const [a, b] = B[i]; const L = Math.min(c.X(a), c.X(b)); const R = L + (b - a);
    let d = `M ${f1(L - 60)} ${f1(y)}`;
    for (let x = L - 60; x < R + 120; x += 30) d += ` q 15 ${(Math.round((x - L) / 30) % 2) ? 9 : -9} 30 0`;
    return `<g clip-path="url(#${P}-b${i})"><g style="animation:${P}-wv 3.2s linear infinite"><path d="${d} V ${FL} H ${f1(L - 60)} Z" fill="#2E8FB0"/><path d="${d}" fill="none" stroke="#A9E2F2" stroke-width="3"/></g><rect x="${f1(L)}" y="${f1(y + 46)}" width="${b - a}" height="${f1(FL - y - 46)}" fill="#1F6E8C"/></g>`;
  };
  const lvl = (n) => FL - (FULL * n) / MAX;
  // stone
  s += rect(c, 80, FL, 1040, 92, { fill: '#39434C', stroke: 'none' });
  const stone = (x, w) => { let g = ''; for (let y = FL - 300, r = 0; y < FL; y += 30, r += 1) { g += rect(c, x, y, w, 30, { fill: r % 2 ? '#4A555F' : '#414C56', stroke: '#2B343C', sw: 1 }); } return g; };
  // per step: water, boat, gates, pipe
  const gate = (x, openG) => { const y = openG ? FL - 470 + 60 : FL - 290; return `<g>` + rect(c, x - 7, y, 14, openG ? 170 : 290, { fill: BRASS, stroke: '#5B4216', sw: 2, r: 3 }) + [0.2, 0.5, 0.8].map((q) => seg(c, x - 7, y + (openG ? 170 : 290) * q, x + 7, y + (openG ? 170 : 290) * q, '#5B4216', 3)).join('') + '</g>'; };
  for (let k = 1; k <= N; k += 1) {
    const q = totals(k); const lo = lvl(q.o); const ln = lvl(q.n); const ll = k >= 7 ? ln : lo;
    const side = k <= 5 ? 0 : k <= 7 ? 1 : 2; const bx = (B[side][0] + B[side][1]) / 2; const by = [lo, ll, ln][side];
    s += `<g class="${P}-t ${P}-x ${P}-s${k}" opacity="${k === v ? 1 : 0}">` + water(0, lo) + water(1, ll) + (q.n ? water(2, ln) : '');
    const X = c.X(bx);
    s += `<g transform="translate(${f1(X)} ${f1(by)})"><g style="animation:${P}-bo 2.8s ease-in-out infinite"><path d="M -78 -14 H 78 L 56 26 H -56 Z" fill="#B24736" stroke="#0B1115" stroke-width="2"/><path d="M -78 -14 H 78 L 75 -8 H -75 Z" fill="#FFD9C9"/><rect x="-52" y="-46" width="32" height="32" rx="3" fill="${KCOL.donnees}" stroke="#0B1115" stroke-width="2"/><rect x="-16" y="-46" width="32" height="32" rx="3" fill="${KCOL.fichiers}" stroke="#0B1115" stroke-width="2"/><rect x="20" y="-46" width="32" height="32" rx="3" fill="${KCOL.textes}" stroke="#0B1115" stroke-width="2"/></g></g>`;
    s += tx(c, bx, by - 62, t.boat, { size: 21, fill: C.fg, anchor: 'middle' });
    s += gate(455, false) + gate(745, k === 8);
    if ([3, 4, 5, 7].includes(k)) { const pp = [[150, lo + 24], [150, 262], [1050, 262], [1050, ln - 8]]; s += path(c, pp, '#0B1115', 20) + path(c, pp, '#7C8A96', 15) + path(c, pp, '#DDF4FB', 5, ` stroke-dasharray="10 26" style="animation:${P}-go 1.1s linear infinite"`) + path(c, [[1036, ln - 26], [1050, ln - 8], [1064, ln - 26]], '#DDF4FB', 5) + tx(c, 600, 238, t.pipe[k === 3 || k === 4 ? 0 : k === 5 ? 1 : 2], { size: 21, fill: '#DDF4FB', anchor: 'middle' }); }
    [0, 2].forEach((m) => { const j = m / 2; const x = (B[m][0] + B[m][1]) / 2; s += tx(c, x, FL + 72, t.states[k - 1][j], { size: 20, fill: j ? (k === 8 ? MINT : C.fg70) : k >= 6 ? CORAL : C.fg70, anchor: 'middle' }); });
    s += '</g>';
  }
  s += stone(424, 24) + stone(462, 24) + stone(714, 24) + stone(752, 24) + stone(80, 24) + stone(1096, 24);
  // open sluice at the last step: the two waters meet
  const y8 = lvl(totals(N).n);
  s += `<g class="${P}-t ${P}-x ${P}-s${N}" opacity="${v === N ? 1 : 0}">` + rect(c, 713, y8 - 2, 64, FL - y8 + 2, { fill: '#2E8FB0', stroke: 'none' }) + rect(c, 713, y8 + 46, 64, FL - y8 - 46, { fill: '#1F6E8C', stroke: 'none' }) + seg(c, 714, y8 - 1, 776, y8 - 1, '#A9E2F2', 3) + '</g>';
  s += tx(c, 264, FL + 38, t.basins[0], { size: 25, font: 'serif', fill: C.fg, anchor: 'middle' }) + tx(c, 600, FL + 38, t.basins[1], { size: 23, font: 'serif', fill: C.fg70, anchor: 'middle' }) + tx(c, 936, FL + 38, t.basins[2], { size: 25, font: 'serif', fill: C.fg, anchor: 'middle' });
  // the counts
  const TY = 752; const COLX = [560, 820, 1080];
  s += rect(c, 80, TY, 1040, 252, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
  t.cols.forEach((l, j) => { s += tx(c, COLX[j], TY + 40, l, { size: 22, fill: [C.fg70, C.fg70, AMBER][j], anchor: 'end' }); });
  t.rows.forEach((l, i) => { const y = TY + 88 + i * 42; s += tx(c, 108, y, l, { size: 24, fill: C.fg70 }); });
  s += seg(c, 104, TY + 192, 1096, TY + 192, EDGE, 2) + tx(c, 108, TY + 230, t.total, { size: 26, fill: C.fg, weight: 500 });
  for (let k = 1; k <= N; k += 1) {
    const S = STEPS[k - 1]; const q = totals(k);
    s += `<g class="${P}-t ${P}-x ${P}-s${k}" opacity="${k === v ? 1 : 0}">`;
    S.o.forEach((o, i) => { const y = TY + 88 + i * 42; const g = S.n[i] - o; s += tx(c, COLX[0], y, n2(fmt(o, loc)), { size: 24, fill: C.fg, anchor: 'end' }) + tx(c, COLX[1], y, n2(fmt(S.n[i], loc)), { size: 24, fill: C.fg, anchor: 'end' }) + tx(c, COLX[2], y, n2(signed(g, loc)), { size: 24, fill: g ? AMBER : MINT, anchor: 'end' }); });
    s += tx(c, COLX[0], TY + 232, n2(fmt(q.o, loc)), { size: 30, font: 'serif', fill: C.fg, anchor: 'end' }) + tx(c, COLX[1], TY + 232, n2(fmt(q.n, loc)), { size: 30, font: 'serif', fill: C.fg, anchor: 'end' }) + tx(c, COLX[2], TY + 232, n2(signed(q.gap, loc)), { size: 34, font: 'serif', fill: q.gap ? AMBER : MINT, anchor: 'end' });
    s += '</g>';
  }
  // two cards
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 1022, 510, 188, { fill: DEEP, stroke: m ? MINT : EDGE, sw: 2, r: 12 }) + tx(c, x + 24, 1062, t.heads[m], { size: 20, fill: m ? MINT : C.fg55, weight: 500 }); });
  for (let k = 1; k <= N; k += 1) s += `<g class="${P}-t ${P}-x ${P}-s${k}" opacity="${k === v ? 1 : 0}">` + [0, 1].map((m) => lines(c, 104 + m * 530, 1102, t.cards[k - 1][m], t.cardMax, 3, 34, { size: 26, fill: C.fg })).join('') + '</g>';
  s += footer(c, t, 1246);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    mur: { label: 'La demande', options: ['Liste des inscrits', 'Cocher la présence', 'Son groupe seulement', 'Reçu numéroté', 'Écran en arabe', 'Paiement CIB', 'Règle de rattrapage', 'Saisie sans réseau'], read: {
      inscrits: 'Liste des inscrits : elle s’empile. C’est le terrain naturel du no code. Essayez-la quand même avec 5 000 lignes, puisque c’est là que la lenteur se montre.',
      presence: 'Cocher la présence : elle s’empile, avec du réseau. Vérifiez à deux, au même moment, que personne n’efface l’autre.',
      groupe: 'Son groupe seulement : il s’empile si le droit est contrôlé par le service et pas seulement masqué à l’écran. Ouvrez un second compte et cherchez ce que vous ne devez pas voir.',
      recu: 'Reçu numéroté : il demande un pont vers un service de documents. Un pont tient bien, à condition de savoir ce qui se passe le jour où il tombe.',
      arabe: 'Écran en arabe : dans l’exemple, un pont, car il faut tenir deux jeux d’écrans. Certains outils le gèrent mieux, d’autres moins : essayez le vôtre avec une vraie fiche.',
      paiement: 'Paiement CIB ou Edahabia : un pont vers la passerelle. Demandez à voir la confirmation arriver côté serveur, page fermée, avant d’y croire.',
      rattrapage: 'Règle de rattrapage : dans l’exemple, le mur. Quatre automatismes s’appellent l’un l’autre et plus personne n’ose y toucher.',
      reseau: 'Saisie sans réseau : dans l’exemple, le mur. Selon l’outil, on lit hors réseau, on écrit, ou rien : faites l’essai du mode avion avant de construire autour.',
    } },
    cles: { label: 'Dans votre main', options: ['Données', 'Domaine', 'Compte de store', 'Fichiers', 'Textes et écrans', 'Code'],
      total: (n) => `${n} clé${n > 1 ? 's' : ''} sur 6. `, next: 'Prochaine clé à demander : ', done: 'Les six sont à vous. Essayez-les une fois par an, une clé jamais essayée peut ne rien ouvrir.',
      how: { donnees: 'les données, par un export complet ouvert et relu.', domaine: 'le nom de domaine, acheté et renouvelé depuis votre compte.', store: 'le compte de store, ouvert au nom de l’entreprise.', fichiers: 'les fichiers, téléchargés en bloc avec le nom de la fiche.', textes: 'les textes et les écrans, copiés et photographiés.', code: 'le code, s’il s’exporte, lancé une fois ailleurs.' } },
    passage: { label: 'L’étape', steps: ['Inventaire', 'Cœur', 'Essai', 'Rejouer', 'Côte à côte', 'Gel', 'Dernier lot', 'En service'], read: (v, q, f) => [
      `Inventaire : ${f(q.o)} lignes dans l’ancienne, 0 dans la nouvelle. On ne déplace rien, on compte.`,
      `Reconstruire le cœur : ${f(q.o)} lignes dans l’ancienne, qui continue de travailler. La nouvelle est encore vide, et c’est normal.`,
      `Reprise d’essai : ${f(q.n)} lignes reprises sur ${f(q.o)}. Les ${f(q.gap)} qui manquent ont un nom : six inscriptions sans groupe.`,
      `Corriger, rejouer : ${f(q.n)} des deux côtés, écart 0. On recommence une fois pour vérifier que ce n’était pas de la chance.`,
      `Côte à côte : ${f(q.o)} dans l’ancienne, ${f(q.n)} dans la nouvelle. Les ${f(q.gap)} reçus d’écart ont été saisis après l’envoi du soir : expliqué, donc accepté.`,
      `Gel : l’ancienne ne s’écrit plus. Il reste ${f(q.gap)} lignes à passer, elles sont comptées avant de partir.`,
      `Dernier lot : ${f(q.o)} et ${f(q.n)}, écart 0 sur les trois lignes. C’est le moment de signer le compte.`,
      `En service : ${f(q.n)} dans la nouvelle, soit ${f(q.gap)} lignes nées chez elle. L’ancienne reste lisible jusqu’à une date écrite.`,
    ][v - 1] },
  },
  en: {
    mur: { label: 'The request', options: ['List of learners', 'Tick attendance', 'Own group only', 'Numbered receipt', 'Arabic screen', 'CIB payment', 'Catch-up rule', 'Entry offline'], read: {
      inscrits: 'List of learners: it stacks. This is the natural ground of no code. Try it with 5,000 rows all the same, because that is where slowness shows.',
      presence: 'Tick attendance: it stacks, with a network. Check with two people at the same moment that nobody erases the other.',
      groupe: 'Own group only: it stacks if the right is enforced by the service and not merely hidden on screen. Open a second account and look for what you should not see.',
      recu: 'Numbered receipt: it needs a bridge to a document service. A bridge holds well, provided you know what happens on the day it falls.',
      arabe: 'Arabic screen: in the example, a bridge, because two sets of screens must be kept in step. Some tools handle it better, others less: try yours with a real record.',
      paiement: 'CIB or Edahabia payment: a bridge to the gateway. Ask to see the confirmation arrive on the server, with the page closed, before believing it.',
      rattrapage: 'Catch-up rule: in the example, the wall. Four automations call one another and nobody dares touch them.',
      reseau: 'Entry offline: in the example, the wall. Depending on the tool, you read offline, you write, or neither: run the flight-mode test before building around it.',
    } },
    cles: { label: 'In your hand', options: ['Data', 'Domain', 'Store account', 'Files', 'Texts and screens', 'Code'],
      total: (n) => `${n} key${n === 1 ? '' : 's'} out of 6. `, next: 'Next key to ask for: ', done: 'All six are yours. Try them once a year, a key never tried may open nothing.',
      how: { donnees: 'the data, through a full export opened and read back.', domaine: 'the domain name, bought and renewed from your account.', store: 'the store account, opened in the company’s name.', fichiers: 'the files, downloaded in bulk with the name of the record.', textes: 'the texts and screens, copied and captured.', code: 'the code, if it can be exported, run once elsewhere.' } },
    passage: { label: 'The step', steps: ['Inventory', 'Core', 'Trial', 'Replay', 'Side by side', 'Freeze', 'Last batch', 'In service'], read: (v, q, f) => [
      `Inventory: ${f(q.o)} rows in the old app, 0 in the new one. Nothing moves, everything is counted.`,
      `Rebuild the core: ${f(q.o)} rows in the old app, which keeps working. The new one is still empty, as it should be.`,
      `Trial move: ${f(q.n)} rows taken over out of ${f(q.o)}. The ${f(q.gap)} missing ones have a name: six enrolments without a group.`,
      `Fix, replay: ${f(q.n)} on both sides, gap 0. It is done once more, to check it was not luck.`,
      `Side by side: ${f(q.o)} in the old app, ${f(q.n)} in the new one. The ${f(q.gap)} receipts of difference were entered after the evening transfer: explained, therefore accepted.`,
      `Freeze: nobody writes in the old app any more. ${f(q.gap)} rows remain to be moved, counted before they leave.`,
      `Last batch: ${f(q.o)} and ${f(q.n)}, gap 0 on all three lines. This is the moment to sign the count.`,
      `In service: ${f(q.n)} in the new app, including ${f(q.gap)} rows born there. The old one stays readable until a written date.`,
    ][v - 1] },
  },
  ar: {
    mur: { label: 'الطلب', options: ['قائمة المسجّلين', 'تسجيل الحضور', 'فوجه فقط', 'وصل مرقّم', 'شاشة بالعربية', 'الدفع ببطاقة CIB', 'قاعدة الاستدراك', 'الإدخال دون شبكة'], read: {
      inscrits: `قائمة المسجّلين: تُركَّب. هذا هو الميدان الطبيعي للإنشاء بدون برمجة. وجرّبها مع ذلك بـ${I('5,000')} سطر، فهناك يظهر البطء.`,
      presence: 'تسجيل الحضور: يُركَّب مع وجود الشبكة. تحقق مع شخص ثانٍ، في اللحظة نفسها، من أن أحداً لا يمحو عمل الآخر.',
      groupe: 'فوجه فقط: يُركَّب إذا كانت الخدمة نفسها تراقب الصلاحية ولا تكتفي بإخفائها على الشاشة. افتح حساباً ثانياً وابحث عما لا يحق لك رؤيته.',
      recu: 'وصل مرقّم: يحتاج إلى جسر نحو خدمة وثائق. والجسر يصمد جيداً بشرط أن تعرف ما يحدث يوم يسقط.',
      arabe: 'شاشة بالعربية: في المثال جسر، لأن عليك إبقاء مجموعتي شاشات متطابقتين. بعض الأدوات تحسن ذلك أكثر من غيرها: جرّب أداتك ببطاقة حقيقية.',
      paiement: `الدفع ببطاقة ${I('CIB')} أو الذهبية: جسر نحو بوابة الدفع. اطلب أن ترى التأكيد يصل إلى الخادم والصفحة مغلقة قبل أن تطمئن.`,
      rattrapage: 'قاعدة الاستدراك: في المثال جدار. أربع عمليات آلية ينادي بعضها بعضاً، ولم يعد أحد يجرؤ على لمسها.',
      reseau: 'الإدخال دون شبكة: في المثال جدار. حسب الأداة تقرأ دون شبكة أو تكتب أو لا شيء: جرّب وضع الطيران قبل أن تبني حوله.',
    } },
    cles: { label: 'في يدك', options: ['البيانات', 'النطاق', 'حساب المتجر', 'الملفات', 'النصوص والشاشات', 'الكود'],
      total: (n) => `عدد المفاتيح في يدك: ${I(n)} من ${I(6)}. `, next: 'المفتاح التالي الذي تطلبه: ', done: 'المفاتيح الستة لك. جرّبها مرة في السنة، فالمفتاح الذي لم يُجرَّب قد لا يفتح شيئاً.',
      how: { donnees: 'البيانات، بتصدير كامل يُفتح ويُقرأ من جديد.', domaine: 'اسم النطاق، يُشترى ويُجدَّد من حسابك.', store: 'حساب المتجر، يُفتح باسم المؤسسة.', fichiers: 'الملفات، تُنزَّل دفعة واحدة مع اسم البطاقة.', textes: 'النصوص والشاشات، تُنسخ وتُصوَّر.', code: 'الكود، إذا كان يُصدَّر، يُشغَّل مرة في مكان آخر.' } },
    passage: { label: 'المرحلة', steps: ['الجرد', 'النواة', 'تجربة', 'إعادة', 'جنباً إلى جنب', 'تجميد', 'آخر دفعة', 'في الخدمة'], read: (v, q, f) => [
      `الجرد: ${I(f(q.o))} سطر في القديم و${I(0)} في الجديد. لا ننقل شيئاً، بل نعدّ.`,
      `بناء النواة: بلغت الأسطر ${I(f(q.o))} في القديم وهو يواصل العمل. والجديد ما زال فارغاً، وهذا طبيعي.`,
      `نقل تجريبي: انتقل ${I(f(q.n))} من ${I(f(q.o))} سطر. والناقص، وعدده ${I(f(q.gap))}، معروف بالاسم: تسجيلات بلا فوج.`,
      `تصحيح وإعادة: ${I(f(q.n))} في الجهتين، والفارق ${I(0)}. ونعيد مرة أخرى لنتأكد أنها لم تكن صدفة.`,
      `جنباً إلى جنب: ${I(f(q.o))} في القديم و${I(f(q.n))} في الجديد. الفارق ${I(f(q.gap))} وصلاً أُدخلت بعد إرسال المساء: فارق مفسَّر، إذن مقبول.`,
      `تجميد: لم يعد أحد يكتب في القديم. بقي ${I(f(q.gap))} سطر للنقل، وهي معدودة قبل أن تنطلق.`,
      `آخر دفعة: ${I(f(q.o))} و${I(f(q.n))}، والفارق ${I(0)} في الأسطر الثلاثة. هذا وقت توقيع العدّ.`,
      `في الخدمة: ${I(f(q.n))} في الجديد، منها ${I(f(q.gap))} سطراً وُلدت فيه. ويبقى القديم قابلاً للقراءة حتى تاريخ مكتوب.`,
    ][v - 1] },
  },
};
const lang = (l) => CTRL[l] || CTRL.fr;
export function murControls(locale) {
  const t = lang(locale).mur;
  return { type: 'choice', label: t.label, default: M_DEF, options: NEEDS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.read[st] };
}
export function clesControls(locale) {
  const t = lang(locale).cles;
  return { type: 'toggles', label: t.label, options: KEYS.map((value, i) => ({ value, label: t.options[i], on: CLES_ON.includes(value) })), readout: (st) => { const miss = KEYS.find((k) => !st[k]); return t.total(KEYS.filter((k) => st[k]).length) + (miss ? t.next + t.how[miss] : t.done); } };
}
export function passageControls(locale) {
  const t = lang(locale).passage; const loc = CTRL[locale] ? locale : 'fr';
  return { type: 'range', label: t.label, min: 1, max: STEPS.length, step: 1, default: V_DEF, format: (v) => t.steps[v - 1], readout: (v) => t.read(v, totals(v), (n) => fmt(n, loc)) };
}

// ── drawn strings ─────────────────────────────────────────────────────────
export const STRINGS = {
  fr: {
    cover: { eyebrow: 'Application sans coder · Algérie · 2027', title: ['Application no code', 'ce qui tient, le mur, la clé'], subtitle: 'Savoir où est le mur avant d’y arriver, et garder la clé pour en sortir' },
    mur: {
      title: 'Huit demandes, une pile de blocs et un mur',
      alt: "Un jeu de blocs : une tour représente une application no code d'un centre de formation, exemple construit. Huit demandes. Trois s'empilent : liste des inscrits, cocher la présence, voir son groupe seulement. Trois demandent un pont : reçu numéroté, écran en arabe, paiement CIB. Deux rencontrent le mur : règle de rattrapage, saisie sans réseau. Cela dépend de l'outil : à essayer.",
      header: 'Exemple construit · centre de formation · cela dépend de l’outil : essayez-le',
      names: ['Liste des inscrits', 'Cocher la présence', 'Son groupe seulement', 'Reçu numéroté', 'Écran en arabe', 'Paiement CIB', 'Règle de rattrapage', 'Saisie sans réseau'],
      asks: ['« Je veux la liste des inscrits, avec une recherche. »', '« Le formateur coche la présence à chaque séance. »', '« Chaque formateur ne voit que son groupe. »', '« Un reçu numéroté part après chaque versement. »', '« Les mêmes écrans en arabe, de droite à gauche. »', '« Les familles paient avec leur carte CIB. »', '« Un absent excusé rattrape, sauf la dernière semaine. »', '« À l’annexe, on coche la présence sans réseau. »'],
      verdicts: ['S’empile', 'Demande un pont', 'Rencontre le mur'], places: ['l’application', 'un service à côté', 'le mur'], heads: ['DANS L’EXEMPLE', 'À ESSAYER SUR VOTRE OUTIL'], cardMax: 38,
      cards: [
        ['Un tableau, un formulaire, une recherche. Posé le premier jour.', 'Importez 5 000 lignes et cherchez un nom depuis un téléphone.'],
        ['Une case par personne et par séance. Le bloc existe déjà.', 'Cochez à deux, la même minute, sur la même séance.'],
        ['Un rôle « formateur » et un filtre posé sur son groupe.', 'Avec un compte formateur, cherchez à voir un autre groupe.'],
        ['Un service de documents, branché à côté, fabrique le PDF.', 'Coupez ce service : l’inscription passe-t-elle quand même ?'],
        ['Un second jeu d’écrans, à garder d’accord avec le premier.', 'Changez un champ en français, puis cherchez-le en arabe.'],
        ['Une page de paiement à côté, et sa confirmation à recevoir.', 'Payez en essai, fermez la page trop tôt : le reçu suit-il ?'],
        ['Trois conditions, une exception, quatre automatismes.', 'Écrivez la règle en une phrase et jouez-la sur dix cas.'],
        ['L’annexe n’a pas de réseau : la feuille de papier revient.', 'Mode avion, trois fiches, fermer, rouvrir : comptez-les.'],
      ],
      line1: 'Trois s’empilent, trois demandent un pont, deux rencontrent le mur. Un autre outil donnerait un autre dessin.', note: 'Exemple construit · aucun outil nommé, aucun outil classé.',
    },
    cles: {
      title: 'Si le service ferme demain, quelles clés avez-vous ?',
      alt: "Un tableau de clés appartenant au service, et votre trousseau. Six clés peuvent passer du tableau à votre anneau : données, nom de domaine, compte de store, fichiers, textes et écrans, code. Le nombre de clés sur l'anneau est compté sur 6. Six cartes disent ce que chaque clé permet si elle est à vous, et ce qui arrive sinon.",
      header: 'Cochez ce que vous avez vraiment dans la main aujourd’hui', sides: ['Votre trousseau', 'Le tableau du service'], unit: 'dans votre main', rule: 'Une clé compte quand vous l’avez essayée.', cardMax: 35,
      names: ['Données', 'Nom de domaine', 'Compte de store', 'Fichiers', 'Textes et écrans', 'Code'],
      cards: [
        ['Un fichier ouvert, avec les liens entre les fiches.', 'On ressaisit, ou l’on recopie écran par écran.'],
        ['Votre adresse suit : on la fait pointer ailleurs.', 'L’adresse connue de vos clients ne vous suit pas.'],
        ['Fiche, avis et mises à jour restent à votre nom.', 'Une nouvelle fiche, et chacun réinstalle.'],
        ['Photos et PDF en bloc, rangés par fiche.', 'Des liens qui ne s’ouvrent plus.'],
        ['Libellés, messages, captures : le dessin est prêt.', 'On retrouve les écrans de mémoire.'],
        ['Un dépôt, lancé une fois ailleurs que chez eux.', 'Les règles se réécrivent depuis votre liste.'],
      ],
      line1: 'Les données d’abord : sans elles, les cinq autres clés ouvrent des pièces vides.', note: 'Situation générale · les conditions exactes sont dans la documentation de votre outil.',
    },
    passage: {
      loc: 'fr', title: 'Passer de l’ancienne à la nouvelle, écluse fermée',
      alt: "Coupe d'un canal : le bassin de l'ancienne application, une écluse, le bassin de la nouvelle. Le niveau de l'eau suit le nombre de lignes. Huit étapes : inventaire, reconstruire le cœur, reprise d'essai, corriger et rejouer, côte à côte, gel, dernier lot, en service. Un tableau donne inscriptions, reçus, présences dans l'ancienne et la nouvelle, et l'écart. Nombres construits.",
      header: 'Exemple construit · le niveau de l’eau suit le nombre de lignes', steps: ['Inventaire', 'Reconstruire le cœur', 'Reprise d’essai', 'Corriger, rejouer', 'Côte à côte', 'Gel de l’ancienne', 'Dernier lot', 'En service'],
      boat: 'le travail du jour', basins: ['L’ancienne', 'L’écluse', 'La nouvelle'], pipe: ['copie datée, rechargée', 'chaque soir, la journée passe', 'le dernier lot, 100 lignes'],
      states: [['on y travaille', 'vide'], ['on y travaille', 'en construction'], ['on y travaille', 'copie d’essai'], ['on y travaille', 'copie d’essai'], ['on y travaille', 'suit, un soir plus tard'], ['lecture seule', 'prête'], ['lecture seule', 'compte final'], ['lecture seule', 'on y travaille']],
      cols: ['Ancienne', 'Nouvelle', 'Écart'], rows: ['Inscriptions', 'Reçus', 'Présences'], total: 'Total des lignes', heads: ['CE QU’ON FAIT', 'ON PASSE À LA SUITE QUAND'], cardMax: 38,
      cards: [
        ['Tout compter : fiches, fichiers, règles, comptes, automatismes.', 'Chaque nombre est écrit, avec sa date et son auteur.'],
        ['Les écrans et les règles du cœur, sur un périmètre écrit.', 'La règle de rattrapage passe sur dix cas préparés.'],
        ['On recharge une copie. Six inscriptions sans groupe sont refusées.', 'On sait nommer les six, une par une.'],
        ['Les six reçoivent leur groupe, la copie corrigée est rechargée.', 'L’écart vaut 0, deux fois de suite.'],
        ['Le travail reste dans l’ancienne. 12 reçus saisis après l’envoi du soir.', 'Chaque écart du soir a son explication écrite.'],
        ['L’ancienne passe en lecture seule. Reste un lot de 100 lignes.', 'Plus personne ne peut y écrire, et c’est vérifié.'],
        ['Les 100 lignes passent, puis on compte ligne par ligne.', 'Écart 0, et dix fiches ouvertes au hasard sont justes.'],
        ['Le travail se fait dans la nouvelle : 60 lignes y sont nées.', 'Plus personne n’ouvre l’ancienne pour chercher une réponse.'],
      ],
      line1: 'Un écart expliqué se note. Un écart inexpliqué arrête le passage.', note: 'Exemple construit · nombres inventés, niveaux dessinés à l’échelle du total.',
    },
  },
  en: {
    cover: { eyebrow: 'App without coding · Algeria · 2027', title: ['No code app', 'what holds, the wall, the key'], subtitle: 'Know where the wall is before reaching it, and keep the key to get out' },
    mur: {
      title: 'Eight requests, a stack of bricks and a wall',
      alt: 'A set of toy bricks: a tower stands for the no-code app of a training centre, constructed example. Eight requests. Three stack: list of learners, tick attendance, own group only. Three need a bridge: numbered receipt, Arabic screen, CIB payment. Two meet the wall: catch-up rule, entry offline. It depends on the tool: try it.',
      header: 'Constructed example · training centre · it depends on the tool: try it',
      names: ['List of learners', 'Tick attendance', 'Own group only', 'Numbered receipt', 'Arabic screen', 'CIB payment', 'Catch-up rule', 'Entry offline'],
      asks: ['“I want the list of learners, with a search.”', '“The teacher ticks attendance at every session.”', '“Each teacher sees only their own group.”', '“A numbered receipt goes out after each payment.”', '“The same screens in Arabic, from right to left.”', '“Families pay with their CIB card.”', '“An excused absence is made up, except the last week.”', '“At the annexe, attendance is ticked offline.”'],
      verdicts: ['Stacks', 'Needs a bridge', 'Meets the wall'], places: ['the app', 'a service next door', 'the wall'], heads: ['IN THE EXAMPLE', 'TO TRY ON YOUR TOOL'], cardMax: 38,
      cards: [
        ['A table, a form, a search. In place on the first day.', 'Import 5,000 rows and look for a name from a phone.'],
        ['One box per person and per session. The block already exists.', 'Two people tick, the same minute, on the same session.'],
        ['A “teacher” role and a filter set on their group.', 'With a teacher account, try to see another group.'],
        ['A document service, plugged in next door, makes the PDF.', 'Cut that service: does the enrolment still go through?'],
        ['A second set of screens, to keep in step with the first.', 'Change a field in French, then look for it in Arabic.'],
        ['A payment page next door, and its confirmation to receive.', 'Pay in test mode, close the page early: does the receipt follow?'],
        ['Three conditions, one exception, four automations.', 'Write the rule in one sentence and play it on ten cases.'],
        ['The annexe has no network: the paper sheet comes back.', 'Flight mode, three records, close, reopen: count them.'],
      ],
      line1: 'Three stack, three need a bridge, two meet the wall. Another tool would give another drawing.', note: 'Constructed example · no tool named, no tool ranked.',
    },
    cles: {
      title: 'If the service closes tomorrow, which keys do you hold?',
      alt: 'A key board belonging to the service, and your key ring. Six keys can move from the board to your ring: data, domain name, store account, files, texts and screens, code. The number of keys on the ring is counted out of 6. Six cards say what each key allows if it is yours, and what happens otherwise.',
      header: 'Tick what you really hold in your hand today', sides: ['Your key ring', 'The service’s board'], unit: 'in your hand', rule: 'A key counts once you have tried it.', cardMax: 35,
      names: ['Data', 'Domain name', 'Store account', 'Files', 'Texts and screens', 'Code'],
      cards: [
        ['An open file, with the links between records.', 'You type again, or copy screen by screen.'],
        ['Your address follows: it is pointed elsewhere.', 'The address your customers know stays behind.'],
        ['Listing, reviews and updates stay in your name.', 'A new listing, and everyone reinstalls.'],
        ['Photos and PDFs in bulk, sorted by record.', 'Links that no longer open.'],
        ['Labels, messages, captures: the drawing is ready.', 'Screens are recalled from memory.'],
        ['A repository, run once somewhere else.', 'Rules are rewritten from your own list.'],
      ],
      line1: 'Data first: without it, the five other keys open empty rooms.', note: 'General situation · the exact terms are in your tool’s documentation.',
    },
    passage: {
      loc: 'en', title: 'From the old app to the new one, lock closed',
      alt: 'Cross-section of a canal: the basin of the old app, a lock, the basin of the new one. The water level follows the number of rows. Eight steps: inventory, rebuild the core, trial move, fix and replay, side by side, freeze, last batch, in service. A table gives enrolments, receipts and attendance in the old and new app, and the gap. Constructed numbers.',
      header: 'Constructed example · the water level follows the number of rows', steps: ['Inventory', 'Rebuild the core', 'Trial move', 'Fix, replay', 'Side by side', 'Freeze the old one', 'Last batch', 'In service'],
      boat: 'the day’s work', basins: ['The old app', 'The lock', 'The new app'], pipe: ['dated copy, reloaded', 'each evening, the day moves over', 'the last batch, 100 rows'],
      states: [['people work here', 'empty'], ['people work here', 'being built'], ['people work here', 'trial copy'], ['people work here', 'trial copy'], ['people work here', 'follows, one evening later'], ['read only', 'ready'], ['read only', 'final count'], ['read only', 'people work here']],
      cols: ['Old', 'New', 'Gap'], rows: ['Enrolments', 'Receipts', 'Attendance'], total: 'Total rows', heads: ['WHAT IS DONE', 'MOVE ON WHEN'], cardMax: 38,
      cards: [
        ['Count everything: records, files, rules, accounts, automations.', 'Each number is written, with its date and author.'],
        ['The screens and rules of the core, on a written scope.', 'The catch-up rule passes on ten prepared cases.'],
        ['A copy is reloaded. Six enrolments without a group are refused.', 'You can name the six, one by one.'],
        ['The six receive their group, the corrected copy is reloaded.', 'The gap is 0, twice in a row.'],
        ['Work stays in the old app. 12 receipts entered after the evening transfer.', 'Each evening gap has its written explanation.'],
        ['The old app becomes read only. A batch of 100 rows remains.', 'Nobody can write there, and it is checked.'],
        ['The 100 rows move, then the count is made line by line.', 'Gap 0, and ten records opened at random are right.'],
        ['Work happens in the new app: 60 rows were born there.', 'Nobody opens the old app to look for an answer.'],
      ],
      line1: 'An explained gap is written down. An unexplained gap stops the move.', note: 'Constructed example · invented numbers, levels drawn to the scale of the total.',
    },
  },
  ar: {
    cover: { eyebrow: 'تطبيق بدون برمجة · الجزائر · ' + I('2027'), title: ['إنشاء تطبيق بدون برمجة', 'ما يصمد، والجدار، والمفتاح'], subtitle: 'أن تعرف أين الجدار قبل بلوغه، وأن تحتفظ بالمفتاح لتخرج' },
    mur: {
      title: 'ثمانية طلبات، وكومة مكعبات، وجدار',
      alt: 'لعبة مكعبات: برج يمثل تطبيقاً بدون برمجة لمركز تكوين، مثال افتراضي. ثمانية طلبات. ثلاثة تُركَّب: قائمة المسجّلين، وتسجيل الحضور، ورؤية فوجه فقط. ثلاثة تحتاج إلى جسر: وصل مرقّم، وشاشة بالعربية، والدفع ببطاقة CIB. واثنان يصطدمان بالجدار: قاعدة الاستدراك، والإدخال دون شبكة. ويتوقف ذلك على الأداة: جرّبها.',
      header: 'مثال افتراضي · مركز تكوين · يتوقف الأمر على الأداة: جرّبها',
      names: ['قائمة المسجّلين', 'تسجيل الحضور', 'فوجه فقط', 'وصل مرقّم', 'شاشة بالعربية', 'الدفع ببطاقة ' + I('CIB'), 'قاعدة الاستدراك', 'الإدخال دون شبكة'],
      asks: ['«أريد قائمة المسجّلين مع بحث.»', '«يسجّل المكوّن الحضور في كل حصة.»', '«كل مكوّن لا يرى إلا فوجه.»', '«يُرسل وصل مرقّم بعد كل دفعة.»', '«الشاشات نفسها بالعربية من اليمين إلى اليسار.»', '«تدفع العائلات ببطاقة ' + I('CIB') + '.»', '«الغائب بعذر يستدرك، إلا في الأسبوع الأخير.»', '«في الملحق نسجّل الحضور دون شبكة.»'],
      verdicts: ['يُركَّب', 'يحتاج إلى جسر', 'يصطدم بالجدار'], places: ['التطبيق', 'خدمة مجاورة', 'الجدار'], heads: ['في المثال', 'جرّبه على أداتك'], cardMax: 42,
      cards: [
        ['جدول واستمارة وبحث. جاهزة من اليوم الأول.', 'استورد ' + I('5,000') + ' سطر وابحث عن اسم من هاتف.'],
        ['خانة لكل شخص ولكل حصة. والمكعب موجود.', 'سجّلا معاً، في الدقيقة نفسها، على الحصة نفسها.'],
        ['دور «مكوّن» ومرشّح موضوع على فوجه.', 'بحساب مكوّن، حاول أن ترى فوجاً آخر.'],
        ['خدمة وثائق موصولة بجانبه تصنع ملف ' + I('PDF') + '.', 'اقطع هذه الخدمة: هل يمر التسجيل رغم ذلك؟'],
        ['مجموعة شاشات ثانية يجب أن تبقى مطابقة للأولى.', 'غيّر حقلاً بالفرنسية، ثم ابحث عنه بالعربية.'],
        ['صفحة دفع مجاورة، وتأكيد يجب أن يصل منها.', 'ادفع تجريبياً وأغلق الصفحة باكراً: هل يصل الوصل؟'],
        ['ثلاثة شروط واستثناء وأربع عمليات آلية.', 'اكتب القاعدة في جملة وجرّبها على عشر حالات.'],
        ['لا شبكة في الملحق: فعادت ورقة الحضور.', 'وضع الطيران، ثلاث بطاقات، أغلق ثم افتح: عُدّها.'],
      ],
      line1: 'ثلاثة تُركَّب، وثلاثة تحتاج إلى جسر، واثنان يصطدمان بالجدار. وأداة أخرى تعطي رسماً آخر.', note: 'مثال افتراضي · لا أداة مذكورة ولا أداة مرتّبة.',
    },
    cles: {
      title: 'إذا أُغلقت الخدمة غداً، فأي مفاتيح في يدك؟',
      alt: 'لوحة مفاتيح تخص الخدمة، وحلقة مفاتيحك. ستة مفاتيح يمكن أن تنتقل من اللوحة إلى حلقتك: البيانات، واسم النطاق، وحساب المتجر، والملفات، والنصوص والشاشات، والكود. ويُعدّ ما في الحلقة من ستة. ست بطاقات تقول ما يتيحه كل مفتاح إذا كان لك، وما يحدث إن لم يكن.',
      header: 'علّم على ما هو في يدك فعلاً اليوم', sides: ['حلقة مفاتيحك', 'لوحة الخدمة'], unit: 'في يدك', rule: 'يُحسب المفتاح حين تكون قد جرّبته.', cardMax: 40,
      names: ['البيانات', 'اسم النطاق', 'حساب المتجر', 'الملفات', 'النصوص والشاشات', 'الكود'],
      cards: [
        ['ملف مفتوح، مع الروابط بين البطاقات.', 'تعيد الإدخال أو تنسخ شاشة بعد شاشة.'],
        ['عنوانك يتبعك: نوجّهه إلى مكان آخر.', 'العنوان الذي يعرفه زبائنك لا يتبعك.'],
        ['الصفحة والآراء والتحديثات تبقى باسمك.', 'صفحة جديدة، وعلى الجميع إعادة التثبيت.'],
        ['صور وملفات ' + I('PDF') + ' دفعة واحدة، مرتبة حسب البطاقة.', 'روابط لم تعد تُفتح.'],
        ['كلمات ورسائل وصور شاشات: الرسم جاهز.', 'تستعيد الشاشات من الذاكرة.'],
        ['مستودع شُغّل مرة خارج الخدمة.', 'تُكتب القواعد من جديد انطلاقاً من قائمتك.'],
      ],
      line1: 'البيانات أولاً: من دونها تفتح المفاتيح الخمسة الأخرى غرفاً فارغة.', note: 'حالة عامة · الشروط الدقيقة في وثائق أداتك.',
    },
    passage: {
      loc: 'ar', title: 'من القديم إلى الجديد، والقفل المائي مغلق',
      alt: 'مقطع قناة: حوض التطبيق القديم، وقفل مائي، وحوض الجديد. مستوى الماء يتبع عدد الأسطر. ثماني مراحل: الجرد، وبناء النواة، ونقل تجريبي، وتصحيح وإعادة، وجنباً إلى جنب، وتجميد القديم، وآخر دفعة، وفي الخدمة. وجدول يعطي التسجيلات والوصولات والحضور في القديم والجديد، والفارق. أعداد افتراضية.',
      header: 'مثال افتراضي · مستوى الماء يتبع عدد الأسطر', steps: ['الجرد', 'بناء النواة', 'نقل تجريبي', 'تصحيح وإعادة', 'جنباً إلى جنب', 'تجميد القديم', 'آخر دفعة', 'في الخدمة'],
      boat: 'عمل اليوم', basins: ['القديم', 'القفل المائي', 'الجديد'], pipe: ['نسخة مؤرخة يُعاد تحميلها', 'كل مساء ينتقل عمل اليوم', 'آخر دفعة، ' + I(100) + ' سطر'],
      states: [['العمل هنا', 'فارغ'], ['العمل هنا', 'قيد البناء'], ['العمل هنا', 'نسخة تجريبية'], ['العمل هنا', 'نسخة تجريبية'], ['العمل هنا', 'يتبع بعد مساء واحد'], ['للقراءة فقط', 'جاهز'], ['للقراءة فقط', 'العدّ النهائي'], ['للقراءة فقط', 'العمل هنا']],
      cols: ['القديم', 'الجديد', 'الفارق'], rows: ['التسجيلات', 'الوصولات', 'الحضور'], total: 'مجموع الأسطر', heads: ['ما نفعله', 'ننتقل إلى ما بعده حين'], cardMax: 42,
      cards: [
        ['نعدّ كل شيء: البطاقات والملفات والقواعد والحسابات والعمليات الآلية.', 'يُكتب كل عدد مع تاريخه وصاحبه.'],
        ['شاشات النواة وقواعدها، على نطاق مكتوب.', 'تنجح قاعدة الاستدراك في عشر حالات محضّرة.'],
        ['نعيد تحميل نسخة. فتُرفض ستة تسجيلات بلا فوج.', 'نعرف الستة بأسمائها واحداً واحداً.'],
        ['يأخذ الستة أفواجهم، ثم يُعاد تحميل النسخة المصححة.', 'يصير الفارق ' + I(0) + ' مرتين متتاليتين.'],
        ['يبقى العمل في القديم. ' + I(12) + ' وصلاً أُدخلت بعد إرسال المساء.', 'لكل فارق مسائي تفسير مكتوب.'],
        ['يصير القديم للقراءة فقط. وتبقى دفعة من ' + I(100) + ' سطر.', 'لم يعد أحد يستطيع الكتابة فيه، وقد تحققنا.'],
        ['تنتقل الأسطر المئة، ثم نعدّ سطراً بعد سطر.', 'الفارق ' + I(0) + '، وعشر بطاقات مفتوحة عشوائياً صحيحة.'],
        ['العمل في الجديد: وُلد فيه ' + I(60) + ' سطراً.', 'لم يعد أحد يفتح القديم بحثاً عن جواب.'],
      ],
      line1: 'الفارق المفسَّر يُكتب. والفارق غير المفسَّر يوقف الانتقال.', note: 'مثال افتراضي · أعداد غير حقيقية، ومستويات مرسومة بمقياس المجموع.',
    },
  },
};
