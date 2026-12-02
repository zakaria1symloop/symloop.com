// Bespoke animated figures for the 2027 post "cahier des charges site web" (filled brief, page by page).
// Paper is the material here: cream sheets and ink on the black page.
//  coverArt(): the cover; a brief unrolls, its lines are ticked one by one, and each ticked line places
//              one page tile in a browser frame.
//  rouleau():  reader-driven toggles (data-t-*): the brief as a paper roll. Each need ticked unrolls the
//              paper by one block of lines and lights the part of the site it describes.
//  table():    reader-driven range (data-v, 0 to 5): how many lines of the brief are precise. Vague line:
//              three quotes read three different things, askew. Precise line: the three cells align.
//              Lines of scope only, never amounts. Constructed example.
//  recette():  reader-driven choice (data-choice): five checks on a phone (Arabic, form, old address, weak
//              network, account). The screen shows the failed and the passed state, the clipboard says what
//              to do and what to write. Constructed example.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the
// page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const PAPER = '#efe6d0';
const PAPER2 = '#d9cba8';
const INK = '#2a2118';
const INK2 = '#6a5a44';
const MARK = '#f6d489';
const RUST = '#a5482c';
const DARK = '#0d0d0d';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
// lines centred on y
const mid = (c, x, y, str, max, n, dy, o) => { const ls = wrap(str, max).slice(0, n); return ls.map((l, k) => tx(c, x, y + (k - (ls.length - 1) / 2) * dy, l, o)).join(''); };
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 17, fill: C.fg }) + tx(c, 80, y + 27, t.note, { size: 14, font: 'mono', fill: C.fg55 });
const poly = (c, pts, fill, stroke, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}"${extra}/>`;
const path = (c, pts, color, sw = 1.6, extra = '') => `<polyline points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
// ticks and crosses are drawn unmirrored so they read the same in RTL
const tick = (c, x, y, color, k = 1) => { const a = c.X(x); return `<polyline points="${f1(a - 6 * k)},${f1(y)} ${f1(a - 1 * k)},${f1(y + 5 * k)} ${f1(a + 8 * k)},${f1(y - 7 * k)}" fill="none" stroke="${color}" stroke-width="${f1(2 * k)}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, color, k = 1) => { const a = c.X(x); const d = 5.5 * k; return `<path d="M ${f1(a - d)} ${f1(y - d)} L ${f1(a + d)} ${f1(y + d)} M ${f1(a + d)} ${f1(y - d)} L ${f1(a - d)} ${f1(y + d)}" fill="none" stroke="${color}" stroke-width="${f1(2 * k)}" stroke-linecap="round"/>`; };
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'chc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 286, t.subtitle, 104, 1, 25, { size: 17, fill: C.fg55 });
  // the brief, unrolled
  s += poly(c, [[100, 342], [500, 342], [492, 606], [108, 606]], PAPER, 'none') + rect(c, 92, 600, 416, 20, { fill: PAPER2, stroke: 'none', r: 10 }) + rect(c, 84, 330, 432, 18, { fill: '#8a6a3c', stroke: 'none', r: 9 }) + circle(c, 82, 339, 13, { fill: '#6d5230' }) + circle(c, 518, 339, 13, { fill: '#6d5230' });
  t.lines.forEach((l, i) => {
    const y = 388 + i * 40; const a = 6 + i * 13;
    css.push(`@keyframes ${P}-k${i}{0%,${a}%{opacity:0}${a + 4}%,94%{opacity:1}100%{opacity:0}}`);
    s += rect(c, 130, y - 15, 20, 20, { stroke: INK, sw: 1.8, r: 3 }) + `<g style="animation:${P}-k${i} 12s linear infinite" opacity="${i < 4 ? 1 : 0}">` + tick(c, 140, y - 5, RUST, 1.3) + '</g>';
    s += tx(c, 164, y, l, { size: 18, fill: INK, weight: 400 });
  });
  // the thread from the paper to the site
  s += path(c, [[520, 470], [580, 470], [612, 470]], C.accent, 2, ' stroke-dasharray="4 6"') + path(c, [[603, 462], [613, 470], [603, 478]], C.accent, 2);
  // the site, nine tiles
  s += rect(c, 640, 330, 480, 290, { stroke: C.fg70, sw: 2, r: 12, fill: DARK }) + seg(c, 640, 366, 1120, 366, C.line2);
  [0, 1, 2].forEach((k) => { s += circle(c, 662 + k * 18, 348, 5, { fill: k ? C.fg35 : C.accent }); });
  s += rect(c, 730, 339, 300, 18, { stroke: C.line2, r: 9 });
  for (let k = 0; k < 9; k += 1) {
    const x = 662 + (k % 3) * 148; const y = 382 + Math.floor(k / 3) * 76; const a = 6 + Math.floor((k * 6) / 9) * 13 + (k % 3) * 2;
    css.push(`@keyframes ${P}-p${k}{0%,${a}%{opacity:.12}${a + 5}%,94%{opacity:1}100%{opacity:.12}}`);
    s += `<g style="animation:${P}-p${k} 12s linear infinite" opacity="${k < 6 ? 1 : 0.3}">` + rect(c, x, y, 134, 64, { fill: k === 0 ? C.accent : PAPER, stroke: 'none', r: 4 }) + rect(c, x + 12, y + 12, 34, 40, { fill: k === 0 ? '#7d5a17' : PAPER2, stroke: 'none' }) + seg(c, x + 58, y + 20, x + 118, y + 20, INK, '', 3) + seg(c, x + 58, y + 33, x + 108, y + 33, INK2, '', 2) + seg(c, x + 58, y + 45, x + 92, y + 45, INK2, '', 2) + '</g>';
  }
  s += text(c, 80, 648, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the roll ───────────────────────────────────────────────────────────
export const NEEDS = ['arabe', 'catalogue', 'boutique', 'refonte', 'equipe'];
export const NEEDS_ON = ['arabe', 'refonte'];

export function rouleau(t, rtl, st = NEEDS_ON) {
  const c = ctx(rtl); const P = 'chr'; const css = []; const H = 908; const BH = 84; const BASE = 366; const sg = rtl ? -1 : 1;
  const on = (k) => st.includes(k);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  const sum = (arr) => (arr.length ? arr.map((k) => `var(--${P}-${k},0)`).join(' + ') : '0');
  css.push(`.${P}-t{transition:opacity .4s ease,transform .7s cubic-bezier(.3,.8,.3,1)}div>svg .${P}-on{opacity:0}div>svg .${P}-off{opacity:1}`);
  css.push(`div>svg .${P}-cover{transform:translateY(calc((${sum(NEEDS)}) * ${BH}px))}@keyframes ${P}-bob{0%,100%{transform:translateY(0px)}50%{transform:translateY(4px)}}@keyframes ${P}-go{0%{transform:translateX(0px);opacity:0}20%,70%{opacity:1}100%{transform:translateX(${30 * sg}px);opacity:0}}@keyframes ${P}-bl{0%,49%{opacity:1}50%,100%{opacity:.15}}`);
  // paper
  s += rect(c, 150, 140, 620, 660, { fill: PAPER, stroke: 'none' });
  t.base.forEach((l, i) => {
    const y = 182 + i * 32;
    s += tx(c, 180, y, num(c, i + 1), { size: 17, font: 'mono', fill: RUST, weight: 500 }) + tx(c, 214, y, l, { size: 20, fill: INK, weight: 400 });
  });
  NEEDS.forEach((k, i) => {
    const y = BASE; const prev = NEEDS.slice(0, i); const n = prev.filter(on).length;
    css.push(`div>svg .${P}-b${i}{transform:translateY(calc((${sum(prev)}) * ${BH}px))}`);
    css.push(`[data-t-${k}] svg{--${P}-${k}:1}[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-off-${k}{opacity:0}`);
    s += `<g class="${P}-t ${P}-b${i}" transform="translate(0 ${n * BH})"><g class="${P}-t ${P}-on ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">`;
    s += rect(c, 164, y, 592, BH - 8, { fill: MARK, stroke: 'none' }) + rect(c, 164, y, 6, BH - 8, { fill: RUST, stroke: 'none' });
    s += tx(c, 184, y + 20, t.tags[i], { size: 14, font: 'mono', fill: RUST, weight: 500 }) + tx(c, 184, y + 43, t.blocks[i][0], { size: 19.5, fill: INK, weight: 400 }) + tx(c, 184, y + 67, t.blocks[i][1], { size: 19.5, fill: INK, weight: 400 });
    s += '</g></g>';
  });
  // what is still rolled: a black cover that slides down, with the curl on its edge
  const nOn = NEEDS.filter(on).length;
  s += `<g class="${P}-t ${P}-cover" transform="translate(0 ${nOn * BH})">` + rect(c, 140, BASE + 4, 640, 620, { fill: C.bg, stroke: 'none' }) + `<g style="animation:${P}-bob 4s ease-in-out infinite">` + rect(c, 142, BASE - 6, 636, 24, { fill: PAPER2, stroke: 'none', r: 12 }) + seg(c, 156, BASE + 6, 764, BASE + 6, '#b5a47c', '', 1.6) + '</g></g>';
  // rod
  s += rect(c, 126, 126, 668, 18, { fill: '#8a6a3c', stroke: 'none', r: 9 }) + circle(c, 124, 135, 14, { fill: '#6d5230' }) + circle(c, 796, 135, 14, { fill: '#6d5230' });
  // the parts of the site
  const icon = (k, x, y, col, fill) => {
    const fr = rect(c, x, y, 104, 76, { stroke: col, sw: 1.8, r: 6, fill: DARK }) + seg(c, x, y + 15, x + 104, y + 15, col, '', 1.2);
    if (k === 'arabe') { // an Arabic page always starts on its right side, whatever the figure's direction
      const a = c.X(x + 52); let g = fr;
      [[0, 60], [1, 44], [2, 54]].forEach(([m, w]) => { g += `<line x1="${f1(a + 40)}" y1="${y + 34 + m * 14}" x2="${f1(a + 40 - w)}" y2="${y + 34 + m * 14}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`; });
      return g + `<rect x="${f1(a - 42)}" y="${y + 28}" width="18" height="36" fill="${fill}" stroke="${col}"/>`;
    }
    if (k === 'catalogue') { let g = fr; for (let m = 0; m < 6; m += 1) g += rect(c, x + 12 + (m % 3) * 28, y + 23 + Math.floor(m / 3) * 25, 22, 19, { stroke: col, fill: m === 1 ? fill : 'none' }); return g; }
    if (k === 'boutique') return fr + path(c, [[x + 26, y + 28], [x + 36, y + 28], [x + 46, y + 52], [x + 76, y + 52], [x + 82, y + 34], [x + 39, y + 34]], col, 2.2) + circle(c, x + 50, y + 62, 4.5, { stroke: col, sw: 2, fill }) + circle(c, x + 72, y + 62, 4.5, { stroke: col, sw: 2, fill });
    if (k === 'refonte') return rect(c, x, y + 14, 40, 48, { stroke: col, sw: 1.6, r: 4, dash: '4 4' }) + rect(c, x + 64, y + 4, 40, 66, { stroke: col, sw: 1.8, r: 4, fill }) + path(c, [[x + 44, y + 38], [x + 58, y + 38]], col, 2) + path(c, [[x + 53, y + 33], [x + 59, y + 38], [x + 53, y + 43]], col, 2);
    return fr + path(c, [[x + 30, y + 62], [x + 34, y + 50], [x + 66, y + 24], [x + 74, y + 32], [x + 42, y + 60], [x + 30, y + 62]], col, 2) + seg(c, x + 60, y + 30, x + 68, y + 38, col, '', 2);
  };
  NEEDS.forEach((k, i) => {
    const y = 142 + i * 130; const x = 850;
    s += `<g class="${P}-t ${P}-off ${P}-off-${k}" opacity="${on(k) ? 0 : 1}">` + icon(k, x, y, C.fg35, 'none') + lines(c, x + 122, y + 32, t.parts[i], 17, 3, 23, { size: 18, fill: C.fg55 }) + '</g>';
    s += `<g class="${P}-t ${P}-on ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">` + icon(k, x, y, C.accent, 'rgba(242,181,68,0.35)') + lines(c, x + 122, y + 32, t.parts[i], 17, 3, 23, { size: 18, fill: C.fg, weight: 500 });
    s += `<g style="animation:${P}-go 2.4s ease-in-out ${f1(i * 0.2)}s infinite">` + path(c, [[802, y + 32], [810, y + 38], [802, y + 44]], C.accent, 2.4) + '</g></g>';
  });
  s += footer(c, t, 850);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. three quotes on one table ──────────────────────────────────────────
export const ROWS = 5;
const V_DEF = 2;

export function table(t, rtl, v = V_DEF) {
  const c = ctx(rtl); const P = 'cht'; const css = []; const H = 826; const TOP = 178; const RH = 104; const sg = rtl ? -1 : 1;
  const CX = [434, 668, 902]; const CW = 218;
  const SK = [[-1.6, 7, -2], [1.8, -9, 12], [-1.2, 14, -8], [2, -6, 10], [-2, 10, -12]];
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-w{opacity:1}@keyframes ${P}-fl{0%,100%{transform:translateY(0px)}50%{transform:translateY(5px)}}@keyframes ${P}-ru{0%{opacity:.35}50%{opacity:1}100%{opacity:.35}}`);
  // the brief and the three quotes: heads
  s += rect(c, 80, 124, 320, 34, { fill: '#8a6a3c', stroke: 'none', r: 4 }) + tx(c, 96, 147, t.brief, { size: 18, fill: '#fff', weight: 500 });
  CX.forEach((x, m) => { s += rect(c, x, 124, CW, 34, { fill: PAPER2, stroke: 'none', r: 4 }) + tx(c, x + CW / 2, 147, t.heads[m], { size: 18, fill: INK, weight: 500, anchor: 'middle' }); });
  for (let r = 0; r < ROWS; r += 1) {
    const y = TOP + r * RH; const pr = v > r;
    // selectors: precise when data-v > r
    for (let n = 0; n <= ROWS; n += 1) if (n > r) css.push(`[data-v="${n}"] svg .${P}-x${r}{opacity:1}[data-v="${n}"] svg .${P}-w${r}{opacity:0}`);
    // vague
    s += `<g class="${P}-t ${P}-w ${P}-w${r}" opacity="${pr ? 0 : 1}">` + rect(c, 80, y, 320, 84, { stroke: C.line2, dash: '5 6', r: 4 }) + mid(c, 98, y + 48, t.vague[r], 32, 2, 24, { size: 20, fill: C.fg70 });
    CX.forEach((x, m) => {
      const cx = c.X(x + CW / 2); const dy = SK[r][m] * (m === 0 ? 4 : 1);
      s += `<g transform="rotate(${f1(SK[r][(m + r) % 3] * 0.28 * sg)} ${f1(cx)} ${y + 42})"><g style="animation:${P}-fl ${f1(3 + ((r + m) % 3) * 0.6)}s ease-in-out ${f1(m * 0.4)}s infinite">`;
      s += rect(c, x + 6, y + 8 + Math.max(-7, Math.min(9, dy)), CW - 12, 66, { fill: '#1b1813', stroke: PAPER2, r: 3 }) + mid(c, x + CW / 2, y + 47 + Math.max(-7, Math.min(9, dy)), t.reads[r][m], 23, 2, 22, { size: 18, fill: PAPER, anchor: 'middle' }) + '</g></g>';
    });
    s += '</g>';
    // precise
    s += `<g class="${P}-t ${P}-x ${P}-x${r}" opacity="${pr ? 1 : 0}">` + rect(c, 80, y, 320, 84, { fill: PAPER, stroke: 'none', r: 4 }) + rect(c, 80, y, 7, 84, { fill: RUST, stroke: 'none' }) + mid(c, 100, y + 48, t.precise[r], 29, 2, 25, { size: 20, fill: INK, weight: 400 });
    s += `<g style="animation:${P}-ru 3.4s ease-in-out ${f1(r * 0.3)}s infinite">` + seg(c, 400, y + 42, 1120, y + 42, C.accent, '', 3) + '</g>';
    CX.forEach((x) => { s += rect(c, x + 6, y + 8, CW - 12, 68, { fill: MARK, stroke: C.accent, sw: 2, r: 3 }) + mid(c, x + CW / 2, y + 48, t.same[r], 23, 2, 22, { size: 18, fill: INK, weight: 500, anchor: 'middle' }); });
    s += '</g>';
  }
  // the counter: five beads
  const BY = TOP + ROWS * RH + 22;
  s += tx(c, 80, BY + 6, t.count, { size: 19, fill: C.fg });
  for (let r = 0; r < ROWS; r += 1) {
    const x = 452 + r * 52;
    s += circle(c, x, BY, 14, { stroke: C.fg35, sw: 1.8 }) + `<g class="${P}-t ${P}-x ${P}-x${r}" opacity="${v > r ? 1 : 0}">` + circle(c, x, BY, 14, { fill: C.accent }) + tick(c, x, BY, INK, 1.1) + '</g>';
  }
  s += footer(c, t, 768);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the acceptance test on a phone ─────────────────────────────────────
export const CHECKS = ['arabe', 'formulaire', 'adresse', 'reseau', 'compte'];
const R_DEF = 'formulaire';

export function recette(t, rtl, st = R_DEF) {
  const c = ctx(rtl); const P = 'chk'; const css = []; const H = 830; const sg = rtl ? -1 : 1;
  const PX = 100; const PY = 124; const PW = 300; const PH = 608; const MX = PX + PW / 2;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-l{opacity:0}`);
  // the phone: two stacked screens, failed above, passed below
  s += rect(c, PX, PY, PW, PH, { stroke: C.fg70, sw: 2.4, r: 30, fill: '#000' }) + seg(c, MX - 36, PY + 18, MX + 36, PY + 18, C.fg35, '', 4);
  s += rect(c, PX + 16, PY + 36, PW - 32, 262, { fill: '#1c1210', stroke: RUST, sw: 1.6, r: 8 }) + rect(c, PX + 16, PY + 312, PW - 32, 262, { fill: PAPER, stroke: 'none', r: 8 });
  s += cross(c, PX + 40, PY + 62, '#e0805f', 1.3) + tx(c, PX + 60, PY + 68, t.state[0], { size: 19, fill: '#f0b29c', weight: 500 });
  s += tick(c, PX + 40, PY + 338, RUST, 1.3) + tx(c, PX + 60, PY + 344, t.state[1], { size: 19, fill: INK, weight: 500 });
  const FY = PY + 86; const OY = PY + 362; // drawing areas, 268 x 150 each
  const cap = (a, b) => mid(c, MX, PY + 262, a, 28, 2, 22, { size: 17.5, fill: '#f0b29c', anchor: 'middle' }) + mid(c, MX, PY + 540, b, 28, 2, 22, { size: 17.5, fill: INK, weight: 400, anchor: 'middle' });
  const anim = (name, frames, dur) => { css.push(`@keyframes ${P}-${name}{${frames}}`); return (inner) => `<g style="animation:${P}-${name} ${dur}s ease-in-out infinite">${inner}</g>`; };
  // physical helpers (an Arabic page reads from its right side in both figure directions)
  const px = c.X(MX);
  const hl = (x1, x2, y, col, sw) => `<line x1="${f1(px + x1)}" y1="${y}" x2="${f1(px + x2)}" y2="${y}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const raw = (x, y, str, size, col, anchor, dir) => `<text x="${f1(px + x)}" y="${y}" style="font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:${size}px;font-weight:400;" fill="${col}" text-anchor="${anchor}" direction="${dir}">${str}</text>`;
  const envelope = (x, y, col, fill) => rect(c, x - 24, y - 16, 48, 32, { stroke: col, sw: 2, fill, r: 3 }) + path(c, [[x - 24, y - 14], [x, y + 5], [x + 24, y - 14]], col, 2);
  const key = (x, y, col) => circle(c, x, y, 18, { stroke: col, sw: 4 }) + seg(c, x + 18, y, x + 78, y, col, '', 4) + seg(c, x + 60, y, x + 60, y + 15, col, '', 4) + seg(c, x + 76, y, x + 76, y + 15, col, '', 4);
  const draws = {
    arabe: () => {
      let g = raw(-112, FY + 34, 'أفران المخابز', 22, '#f6ddd2', 'start', 'ltr');
      [[60, 92], [84, 120], [108, 74]].forEach(([d, w]) => { g += hl(-112, -112 + w, FY + d, '#b98a78', 4); });
      g += `<rect x="${f1(px + 60)}" y="${FY + 14}" width="54" height="54" fill="none" stroke="#b98a78" stroke-dasharray="4 5"/>` + `<g style="animation:${P}-nudge 2.8s ease-in-out infinite">` + `<path d="M ${f1(px + 60)} ${FY + 104} h 40 m -9 -8 l 9 8 l -9 8" fill="none" stroke="#e0805f" stroke-width="2.4"/></g>`;
      css.push(`@keyframes ${P}-nudge{0%,100%{transform:translateX(0px)}50%{transform:translateX(8px)}}@keyframes ${P}-nudgel{0%,100%{transform:translateX(0px)}50%{transform:translateX(-8px)}}`);
      g += raw(112, OY + 34, 'أفران المخابز', 22, INK, 'start', 'rtl');
      [[60, 92], [84, 120], [108, 74]].forEach(([d, w]) => { g += hl(112, 112 - w, OY + d, INK2, 4); });
      g += `<rect x="${f1(px - 114)}" y="${OY + 14}" width="54" height="54" fill="${PAPER2}" stroke="${INK2}"/>` + `<g style="animation:${P}-nudgel 2.8s ease-in-out infinite"><path d="M ${f1(px - 60)} ${OY + 104} h -40 m 9 -8 l -9 8 l 9 8" fill="none" stroke="${RUST}" stroke-width="2.4"/></g>`;
      return g;
    },
    formulaire: () => {
      const lose = anim('lose', `0%,10%{transform:translateX(0px);opacity:1}60%{transform:translateX(${120 * sg}px);opacity:1}75%,100%{transform:translateX(${120 * sg}px);opacity:0}`, 4.5);
      const land = anim('land', `0%,10%{transform:translateX(0px);opacity:1}45%{transform:translateX(${100 * sg}px);opacity:1}52%,100%{transform:translateX(${100 * sg}px);opacity:0}`, 4.5);
      const shown = anim('shown', '0%,42%{opacity:.25}54%,100%{opacity:1}', 4.5);
      let g = rect(c, MX + 28, FY + 24, 92, 84, { stroke: '#b98a78', dash: '5 6', sw: 1.8, r: 4 }) + tx(c, MX + 74, FY + 74, c.rtl ? '؟' : '?', { size: 30, fill: '#e0805f', anchor: 'middle' }) + lose(envelope(MX - 84, FY + 66, '#f6ddd2', '#1c1210'));
      g += rect(c, MX - 8, OY + 12, 132, 106, { stroke: INK, sw: 1.8, fill: '#fff8e6', r: 4 }) + shown([0, 1, 2].map((m) => circle(c, MX + 10, OY + 34 + m * 30, 5, { fill: m === 0 ? RUST : INK2 }) + seg(c, MX + 26, OY + 34 + m * 30, MX + (m === 0 ? 108 : 92), OY + 34 + m * 30, m === 0 ? INK : INK2, '', m === 0 ? 4 : 3)).join('')) + land(envelope(MX - 88, OY + 66, INK, '#fff8e6'));
      return g;
    },
    adresse: () => {
      const wob = anim('wob', '0%,100%{opacity:.5}50%{opacity:1}', 2.6);
      const go = anim('goto', `0%,100%{transform:translateX(0px)}50%{transform:translateX(${10 * sg}px)}`, 2.6);
      let g = rect(c, MX - 112, FY + 4, 224, 30, { stroke: '#b98a78', r: 15 }) + raw(0, FY + 25, '/four-a-sole.php', 17, '#f6ddd2', 'middle', 'ltr') + wob(raw(0, FY + 100, '404', 54, '#e0805f', 'middle', 'ltr'));
      g += rect(c, MX - 112, OY + 4, 224, 30, { stroke: INK2, r: 15 }) + raw(0, OY + 25, '/fours-a-sole/', 17, INK, 'middle', 'ltr') + rect(c, MX - 4, OY + 50, 112, 74, { fill: '#fff8e6', stroke: INK, sw: 1.6, r: 4 }) + rect(c, MX + 8, OY + 62, 36, 50, { fill: PAPER2, stroke: 'none' }) + seg(c, MX + 56, OY + 72, MX + 96, OY + 72, INK, '', 4) + seg(c, MX + 56, OY + 88, MX + 88, OY + 88, INK2, '', 3) + rect(c, MX - 110, OY + 62, 44, 50, { stroke: INK2, dash: '4 4', r: 3 }) + go(path(c, [[MX - 54, OY + 87], [MX - 24, OY + 87]], RUST, 2.6) + path(c, [[MX - 33, OY + 79], [MX - 23, OY + 87], [MX - 33, OY + 95]], RUST, 2.6));
      return g;
    },
    reseau: () => {
      css.push(`@keyframes ${P}-spin{to{transform:rotate(360deg)}}`);
      let g = `<g style="animation:${P}-spin 2.2s linear infinite;transform-origin:${f1(px)}px ${FY + 74}px"><circle cx="${f1(px)}" cy="${FY + 74}" r="34" fill="none" stroke="#e0805f" stroke-width="5" stroke-dasharray="130 84" stroke-linecap="round"/></g>`;
      [0, 1, 2, 3].forEach((m) => { g += rect(c, MX + 78 + m * 11, FY + 16 - m * 6, 7, 8 + m * 6, { fill: m === 0 ? '#e0805f' : 'none', stroke: '#b98a78' }); });
      g += tx(c, MX - 112, OY + 30, t.net[0], { size: 19, fill: INK, weight: 500 }) + seg(c, MX - 112, OY + 50, MX + 60, OY + 50, INK2, '', 4) + seg(c, MX - 112, OY + 66, MX + 30, OY + 66, INK2, '', 4) + rect(c, MX - 112, OY + 86, 118, 40, { fill: RUST, stroke: 'none', r: 20 }) + tx(c, MX - 53, OY + 112, t.net[1], { size: 17, fill: '#fff', anchor: 'middle', weight: 500 }) + rect(c, MX + 24, OY + 84, 90, 44, { stroke: INK2, dash: '4 5' });
      [0, 1, 2, 3].forEach((m) => { g += rect(c, MX + 72 + m * 11, OY + 26 - m * 6, 7, 8 + m * 6, { fill: m === 0 ? RUST : 'none', stroke: INK2 }); });
      return g;
    },
    compte: () => {
      const sw1 = anim('sw1', '0%,100%{transform:translateY(0px)}50%{transform:translateY(6px)}', 3.2);
      let g = key(MX - 78, FY + 40, '#e0805f') + seg(c, MX - 78, FY + 58, MX - 78, FY + 78, '#b98a78', '', 1.6) + sw1(rect(c, MX - 112, FY + 78, 224, 40, { stroke: '#b98a78', sw: 1.6, r: 4, fill: '#1c1210' }) + tx(c, MX, FY + 104, t.owner[0], { size: 17, fill: '#f6ddd2', anchor: 'middle' }));
      g += key(MX - 78, OY + 40, RUST) + seg(c, MX - 78, OY + 58, MX - 78, OY + 78, INK2, '', 1.6) + sw1(rect(c, MX - 112, OY + 78, 224, 40, { stroke: INK, sw: 1.6, r: 4, fill: '#fff8e6' }) + tx(c, MX, OY + 104, t.owner[1], { size: 17, fill: INK, anchor: 'middle', weight: 500 }));
      return g;
    },
  };
  // the clipboard
  const KX = 452; const KW = 668;
  s += rect(c, KX, 140, KW, 592, { fill: '#5c4527', stroke: 'none', r: 14 }) + rect(c, KX + 18, 168, KW - 36, 546, { fill: PAPER, stroke: 'none', r: 4 }) + rect(c, KX + KW / 2 - 90, 124, 180, 40, { fill: '#9a9a9a', stroke: 'none', r: 8 }) + rect(c, KX + KW / 2 - 60, 132, 120, 10, { fill: '#6d6d6d', stroke: 'none', r: 5 });
  CHECKS.forEach((k, i) => {
    css.push(`[data-choice="${k}"] svg .${P}-l-${k}{opacity:1}`);
    s += `<g class="${P}-t ${P}-l ${P}-l-${k}" opacity="${k === st ? 1 : 0}">` + draws[k]() + cap(t.fail[i], t.pass[i]);
    s += tx(c, KX + 48, 222, t.names[i], { size: 28, font: 'serif', fill: INK, weight: 400 });
    // which of the five
    for (let m = 0; m < 5; m += 1) s += rect(c, KX + 48 + m * 36, 240, 26, 8, { fill: m === i ? RUST : PAPER2, stroke: 'none', r: 4 });
    [t.do[i], t.ok[i], t.write[i]].forEach((str, m) => {
      const y = 292 + m * 142;
      s += (m === 2 ? rect(c, KX + 34, y - 26, KW - 68, 138, { fill: MARK, stroke: 'none' }) : '') + tx(c, KX + 48, y, t.rows[m], { size: 16, font: 'mono', fill: RUST, weight: 500 }) + lines(c, KX + 48, y + 32, str, 55, 3, 29, { size: 21, fill: INK, weight: 400 }) + (m === 0 ? seg(c, KX + 48, y + 106, KX + KW - 48, y + 106, PAPER2, '', 1.6) : '');
    });
    s += '</g>';
  });
  s += footer(c, t, 778);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    rouleau: { label: 'Votre site', options: ['Aura une version arabe', 'Montre un catalogue', 'Vend en ligne', 'Remplace un ancien site', 'Sera modifié par votre équipe'],
      names: ['arabe', 'catalogue', 'boutique', 'refonte', 'équipe'],
      forgot: ["qui relit l'arabe, et pour quand.", "ce que devient la fiche d'un article qui n'existe plus.", "ce que voit le client quand un article vient d'être vendu.", 'la liste complète des anciennes adresses.', "qui a le droit de publier, et qui relit avant."],
      none: "6 lignes de base : cela suffit pour un site de présentation neuf, en une langue. La ligne qu'on oublie le plus : qui écrit les textes, et pour quand.",
      count: (n, names) => `6 lignes de base et ${2 * n} lignes ajoutées (${names}). `, tail: "À ne pas oublier dans ce cas : ", all: "6 lignes de base et 10 lignes ajoutées : c'est un grand site. Faites deux étapes, et écrivez laquelle passe en premier.", sep: ', ' },
    table: { label: 'Lignes précises dans votre cahier des charges', read: [
      "0 ligne précise sur 5. Les trois agences ont répondu honnêtement à trois sites différents : rien ne se compare.",
      "1 ligne précise sur 5 : les pages. Vous savez combien de pages chacune construit, mais pas qui les remplit.",
      "2 lignes précises sur 5 : les pages et les textes. L'arabe, les anciennes adresses et la fin du chantier restent lus de trois façons.",
      "3 lignes précises sur 5. Il reste les deux lignes qui se découvrent après la mise en ligne : les anciennes adresses et la recette.",
      "4 lignes précises sur 5. Il manque la dernière : à quel moment, et sur quels contrôles, le site est-il fini ?",
      "5 lignes précises sur 5. Les trois devis décrivent le même site : vous pouvez enfin comparer la méthode, l'équipe et la suite.",
    ] },
    recette: { label: 'Le contrôle', options: ["L'arabe", 'Le formulaire', "L'ancienne adresse", 'Le réseau faible', 'Le compte au nom'], read: {
      arabe: "Contrôle 1 sur 5 de la figure. Ouvrez une page en arabe et regardez le menu, les flèches et un numéro de téléphone. Un texte traduit dans une page restée à gauche est un échec.",
      formulaire: "Contrôle 2 sur 5 de la figure. Envoyez une demande d'essai un soir. Elle est réussie quand une personne nommée l'a lue et que vous avez reçu une réponse, pas quand l'écran dit merci.",
      adresse: "Contrôle 3 sur 5 de la figure. Tapez une adresse de l'ancien site, prise au milieu de la liste. Vous devez arriver sur la page qui la remplace, pas sur l'accueil.",
      reseau: "Contrôle 4 sur 5 de la figure. Coupez le wifi, sortez, ouvrez une page. Le titre, l'essentiel et le bouton d'appel doivent se lire avant les photos.",
      compte: "Contrôle 5 sur 5 de la figure. Connectez-vous vous-même au compte du nom de domaine. Si vous ne pouvez pas, ou si le titulaire n'est pas votre entreprise, la recette s'arrête là.",
    } },
  },
  en: {
    rouleau: { label: 'Your site', options: ['Will have an Arabic version', 'Shows a catalogue', 'Sells online', 'Replaces an old site', 'Will be edited by your team'],
      names: ['Arabic', 'catalogue', 'shop', 'redesign', 'team'],
      forgot: ['who proofreads the Arabic, and by when.', 'what happens to the page of an item that no longer exists.', 'what the customer sees when an item has just been sold.', 'the complete list of old addresses.', 'who may publish, and who reads first.'],
      none: '6 base lines: enough for a new presentation site in one language. The line most often forgotten: who writes the texts, and by when.',
      count: (n, names) => `6 base lines and ${2 * n} added lines (${names}). `, tail: 'Not to be forgotten in this case: ', all: '6 base lines and 10 added lines: that is a large site. Make two stages, and write which one comes first.', sep: ', ' },
    table: { label: 'Precise lines in your brief', read: [
      '0 of 5 lines precise. The three agencies honestly answered three different sites: nothing can be compared.',
      '1 of 5 lines precise: the pages. You know how many pages each one builds, but not who fills them.',
      '2 of 5 lines precise: the pages and the texts. Arabic, old addresses and the end of the work are still read in three ways.',
      '3 of 5 lines precise. What remains are the two lines discovered after going live: the old addresses and the acceptance test.',
      '4 of 5 lines precise. The last one is missing: when, and on which checks, is the site finished?',
      '5 of 5 lines precise. The three quotes describe the same site: you can at last compare method, team and what comes after.',
    ] },
    recette: { label: 'The check', options: ['Arabic', 'The form', 'The old address', 'Weak network', 'Account ownership'], read: {
      arabe: 'Check 1 of 5 in the figure. Open a page in Arabic and look at the menu, the arrows and a phone number. Translated text in a page that stayed on the left is a failure.',
      formulaire: 'Check 2 of 5 in the figure. Send a test request one evening. It passes when a named person has read it and you have received an answer, not when the screen says thank you.',
      adresse: 'Check 3 of 5 in the figure. Type an address of the old site, taken from the middle of the list. You must land on the page that replaces it, not on the home page.',
      reseau: 'Check 4 of 5 in the figure. Turn off wifi, go outside, open a page. The title, the essentials and the call button must be readable before the photos.',
      compte: 'Check 5 of 5 in the figure. Sign in yourself to the domain name account. If you cannot, or if the holder is not your company, acceptance stops there.',
    } },
  },
  ar: {
    rouleau: { label: 'موقعك', options: ['له نسخة عربية', 'يعرض دليل منتجات', 'يبيع عبر الإنترنت', 'يحل محل موقع قديم', 'سيعدّله فريقك'],
      names: ['العربية', 'الدليل', 'المتجر', 'التجديد', 'الفريق'],
      forgot: ['من يراجع العربية، وفي أي تاريخ.', 'ماذا يحدث لصفحة منتج لم يعد موجوداً.', 'ماذا يرى الزبون حين يكون المنتج قد بيع للتو.', 'القائمة الكاملة للعناوين القديمة.', 'من يحق له النشر، ومن يراجع قبله.'],
      none: `${I(6)} أسطر أساسية: تكفي لموقع تعريفي جديد بلغة واحدة. وأكثر سطر يُنسى: من يكتب النصوص، وفي أي تاريخ.`,
      count: (n, names) => `${I(6)} أسطر أساسية، وعدد الأسطر المضافة ${I(2 * n)} (${names}). `, tail: 'ما يجب ألا يُنسى في هذه الحالة: ', all: `${I(6)} أسطر أساسية و${I(10)} أسطر مضافة: هذا موقع كبير. قسّمه إلى مرحلتين، واكتب أيهما تأتي أولاً.`, sep: '، ' },
    table: { label: 'الأسطر الدقيقة في دفتر شروطك', read: [
      `الأسطر الدقيقة: ${I(0)} من ${I(5)}. أجابت الوكالات الثلاث بصدق عن ثلاثة مواقع مختلفة: لا شيء قابل للمقارنة.`,
      `الأسطر الدقيقة: ${I(1)} من ${I(5)}، وهو الصفحات. تعرف كم صفحة تبني كل وكالة، ولا تعرف من يملؤها.`,
      `الأسطر الدقيقة: ${I(2)} من ${I(5)}، الصفحات والنصوص. وما زالت العربية والعناوين القديمة ونهاية العمل تُقرأ بثلاث طرق.`,
      `الأسطر الدقيقة: ${I(3)} من ${I(5)}. بقي السطران اللذان يُكتشفان بعد الإطلاق: العناوين القديمة واختبار الاستلام.`,
      `الأسطر الدقيقة: ${I(4)} من ${I(5)}. ينقص الأخير: متى، وبأي نقاط تحقّق، يُعتبر الموقع منتهياً؟`,
      `الأسطر الدقيقة: ${I(5)} من ${I(5)}. العروض الثلاثة تصف الموقع نفسه: يمكنك أخيراً مقارنة الطريقة والفريق وما بعد التسليم.`,
    ] },
    recette: { label: 'نقطة التحقّق', options: ['العربية', 'الاستمارة', 'العنوان القديم', 'الشبكة الضعيفة', 'الحساب باسمك'], read: {
      arabe: `التحقّق ${I(1)} من ${I(5)} في الشكل. افتح صفحة بالعربية وانظر إلى القائمة والأسهم ورقم هاتف. النص المترجم داخل صفحة بقيت من اليسار إلى اليمين إخفاق.`,
      formulaire: `التحقّق ${I(2)} من ${I(5)} في الشكل. أرسل طلباً تجريبياً في المساء. ينجح حين يقرؤه شخص محدد بالاسم وتتلقى جواباً، لا حين تقول الشاشة شكراً.`,
      adresse: `التحقّق ${I(3)} من ${I(5)} في الشكل. اكتب عنواناً من الموقع القديم، مأخوذاً من وسط القائمة. يجب أن تصل إلى الصفحة التي تحل محله، لا إلى الصفحة الرئيسية.`,
      reseau: `التحقّق ${I(4)} من ${I(5)} في الشكل. أوقف الواي فاي، واخرج، وافتح صفحة. يجب أن يُقرأ العنوان والأهم وزر الاتصال قبل الصور.`,
      compte: `التحقّق ${I(5)} من ${I(5)} في الشكل. ادخل بنفسك إلى حساب اسم النطاق. إذا لم تستطع، أو لم تكن مؤسستك هي صاحبته، فالاستلام يتوقف هنا.`,
    } },
  },
};
export function rouleauControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).rouleau;
  return { type: 'toggles', label: k.label, options: NEEDS.map((value, i) => ({ value, label: k.options[i], on: NEEDS_ON.includes(value) })), readout: (st) => {
    const on = NEEDS.map((p, i) => i).filter((i) => st[NEEDS[i]]);
    if (!on.length) return k.none;
    if (on.length === NEEDS.length) return k.all;
    return k.count(on.length, on.map((i) => k.names[i]).join(k.sep)) + k.tail + k.forgot[on[on.length - 1]];
  } };
}
export function tableControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).table;
  return { type: 'range', label: k.label, min: 0, max: ROWS, step: 1, default: V_DEF, format: (v) => (locale === 'ar' ? I(`${v} / ${ROWS}`) : `${v} / ${ROWS}`), readout: (v) => k.read[v] || k.read[V_DEF] };
}
export function recetteControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).recette;
  return { type: 'choice', label: k.label, options: CHECKS.map((value, i) => ({ value, label: k.options[i] })), default: R_DEF, readout: (v) => k.read[v] || k.read[R_DEF] };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Site web · Algérie · 2027', title: ['Cahier des charges site web', 'un exemple rempli, page par page'],
      subtitle: 'Une phrase reçoit trois devis différents. Un document précis en reçoit trois qui se comparent',
      lines: ['Ce que le site fait arriver', 'Neuf pages, neuf rôles', 'Qui écrit, pour quand', 'Les anciennes adresses', 'Les comptes à notre nom', 'La recette sur téléphone'],
    },
    rouleau: {
      title: 'Le document se déroule selon votre site',
      alt: "Un cahier des charges de site web dessiné comme un rouleau de papier. Six lignes de base : ce que chaque visiteur doit pouvoir faire, la liste des pages, qui écrit et pour quand, où arrivent les demandes, les comptes au nom de l'entreprise, la recette sur téléphone. Chaque besoin coché (version arabe, catalogue, vente en ligne, ancien site à remplacer, équipe qui modifie) déroule deux lignes de plus et allume la partie du site concernée. Au départ, arabe et refonte sont cochés. Exemple construit.",
      header: 'Exemple construit · cochez ce que fait votre site, le papier se déroule',
      base: ['Ce que chaque visiteur doit pouvoir faire', 'La liste des pages, un rôle par page', 'Qui écrit, qui photographie, pour quelle date', 'Où arrivent les demandes, et qui répond', "Les comptes au nom de l'entreprise", 'La recette, cochée sur un téléphone'],
      tags: ['ARABE', 'CATALOGUE', 'BOUTIQUE', 'REFONTE', 'ÉQUIPE'],
      blocks: [
        ['Toutes les pages en arabe, lues de droite à gauche.', 'Qui traduit, qui relit, pour quelle date.'],
        ['Les familles, les fiches, et qui les met à jour.', "Ce que devient la fiche d'un article retiré."],
        ["Le stock, la livraison par wilaya, les états d'une commande.", "Le paiement CIB et Edahabia, en intégration à part."],
        ['Chaque ancienne adresse, et celle qui la remplace.', 'Les textes et les photos à reprendre ou à écarter.'],
        ['Qui change un texte, une photo, un article.', "La prise en main, et le mode d'emploi écrit."],
      ],
      parts: ['Une page arabe, tournée pour de vrai', 'Des familles et des fiches', 'Un panier et des états', "L'ancien mène au nouveau", 'Votre équipe modifie'],
      line1: "Une ligne qui n'est pas sur le papier sera découverte plus tard, quand elle manquera.", note: 'Exemple construit · entreprise et site fictifs.',
    },
    table: {
      title: 'Trois devis sur une table',
      alt: "Cinq phrases d'un cahier des charges de site web, et ce que trois agences y lisent. Quand la phrase est vague, les trois lectures diffèrent : 5 pages, une longue page ou « site complet » ; textes fournis par vous, repris ou absents ; arabe en bouton, en accueil seul ou en option. Quand la phrase est précise, les trois cellules s'alignent : 9 pages de la liste, textes du client relus, 9 pages de droite à gauche, 26 adresses une à une, 12 contrôles cochés. Au départ, deux lignes sur cinq sont précises. Exemple construit, aucun montant.",
      header: 'Exemple construit · déplacez le curseur, les phrases deviennent précises une à une',
      brief: 'Ce que vous écrivez', heads: ['Devis A', 'Devis B', 'Devis C'],
      vague: ['« Un site professionnel »', '« Contenu à prévoir »', '« Site bilingue »', '« Refonte du site »', '« Livraison clé en main »'],
      precise: ['9 pages, listées avec leur rôle', 'Textes : nous. Relecture : agence', '9 pages en arabe, de droite à gauche', '26 anciennes adresses, en annexe', '12 contrôles, cochés ensemble'],
      reads: [['5 pages', 'une seule longue page', '« site complet »'], ['écrits par vous', "repris de l'ancien site", "rien d'écrit"], ['un bouton de traduction', "l'accueil seulement", 'en option'], ["rien d'écrit", "tout vers l'accueil", 'à voir ensuite'], ['fini à la mise en ligne', 'fini à votre accord', "rien d'écrit"]],
      same: ['9 pages de la liste', 'textes du client, relus', '9 pages, droite à gauche', '26 adresses, une à une', '12 contrôles cochés'],
      count: 'Lignes lues de la même façon', line1: "Les trois agences n'ont pas changé : c'est la phrase qui a changé.", note: 'Exemple construit · devis et agences fictifs, aucun montant.',
    },
    recette: {
      title: 'La recette tient dans la main',
      alt: "Un téléphone partagé en deux écrans, raté en haut et réussi en bas, et une planche à pince. Cinq contrôles : la page arabe qui se lit de droite à gauche, le formulaire dont la demande arrive chez quelqu'un, l'ancienne adresse qui mène à la page qui la remplace, la page lisible sur un réseau faible, le compte du nom de domaine au nom de l'entreprise. Pour chacun : le geste, le signe de réussite, et la phrase à écrire s'il échoue. Exemple construit.",
      header: 'Exemple construit · choisissez un contrôle et faites-le sur votre téléphone',
      state: ['Raté', 'Réussi'], names: ["La page en arabe", 'Le formulaire', "L'ancienne adresse", 'Le réseau faible', 'Le compte à votre nom'],
      fail: ['Le texte est arabe, la page est restée à gauche', 'Merci, et personne ne reçoit', 'Page introuvable', "Un cercle qui tourne", "Titulaire : quelqu'un d'autre"],
      pass: ['La page entière part de la droite', 'Lue, notée, répondue', 'La bonne page, directement', "L'essentiel avant les photos", 'Titulaire : votre entreprise'],
      net: ['Four à sole', 'Appeler'], owner: ['un prestataire', 'votre entreprise'],
      rows: ['LE GESTE', 'RÉUSSI QUAND', "À ÉCRIRE SI C'EST RATÉ"],
      do: ["Ouvrir trois pages en arabe : l'accueil, une fiche, le contact. Regarder le menu, les flèches, les tableaux, un numéro de téléphone.", "Envoyer une demande d'essai le soir, depuis un téléphone, avec un nom écrit en arabe.", "Taper cinq adresses de l'ancien site, prises dans l'annexe, dont une fiche et un document.", 'Couper le wifi, sortir du showroom, ouvrir la fiche la plus chargée en photos.', "Se connecter soi-même au nom de domaine, à l'hébergement, à la mesure d'audience et au dépôt du code."],
      ok: ["La page entière part de la droite, et le numéro se lit dans le bon ordre.", "La demande est dans la liste, la personne nommée l'a lue, et vous avez reçu sa réponse.", "Chaque adresse ouvre la page qui la remplace, sans passer par l'accueil.", "Le titre, l'essentiel et le bouton d'appel se lisent avant l'arrivée des photos.", "Le titulaire affiché est l'entreprise, avec une adresse e-mail de l'entreprise."],
      write: ['« Page [adresse], en arabe, téléphone [modèle] : le menu est resté à gauche. Capture jointe. »', "« Demande envoyée le [date] à [heure] : elle n'apparaît pas dans la liste, aucune réponse reçue. »", "« Ligne 14 de l'annexe : l'ancienne adresse affiche une page introuvable. »", "« Fiche [nom], réseau mobile devant le showroom : le bouton d'appel n'apparaît qu'après les photos. »", "« Compte [service] : le titulaire affiché n'est pas notre entreprise. Transfert demandé avant de signer la recette. »"],
      line1: 'Cinq gestes sur les douze de la liste. Un contrôle raté se note, se corrige, puis se refait.', note: 'Exemple construit · site, adresses et pages fictifs.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Website · Algeria · 2027', title: ['Website brief in Algeria', 'a filled example, page by page'],
      subtitle: 'One sentence gets three different quotes. A precise document gets three that can be compared',
      lines: ['What the site makes happen', 'Nine pages, nine roles', 'Who writes, by when', 'The old addresses', 'Accounts in our name', 'The test on a phone'],
    },
    rouleau: {
      title: 'The document unrolls with your site',
      alt: 'A website brief drawn as a paper roll. Six base lines: what each visitor must be able to do, the list of pages, who writes and by when, where requests land, accounts in the company’s name, the acceptance test on a phone. Each need ticked (Arabic version, catalogue, online sales, old site to replace, team that edits) unrolls two more lines and lights the part of the site concerned. At the start, Arabic and redesign are ticked. Constructed example.',
      header: 'Constructed example · tick what your site does, the paper unrolls',
      base: ['What each visitor must be able to do', 'The list of pages, one role per page', 'Who writes, who photographs, by which date', 'Where requests land, and who answers', 'Accounts in the company’s name', 'The acceptance test, ticked on a phone'],
      tags: ['ARABIC', 'CATALOGUE', 'SHOP', 'REDESIGN', 'TEAM'],
      blocks: [
        ['Every page in Arabic, read from right to left.', 'Who translates, who proofreads, by which date.'],
        ['Families, item pages, and who updates them.', 'What happens to the page of a withdrawn item.'],
        ['Stock, delivery by wilaya, the states of an order.', 'CIB and Edahabia payment, as a separate integration.'],
        ['Each old address, and the one that replaces it.', 'Texts and photos to carry over or leave behind.'],
        ['Who changes a text, a photo, an item.', 'The handover session, and the written guide.'],
      ],
      parts: ['An Arabic page, truly turned', 'Families and item pages', 'A basket and order states', 'The old leads to the new', 'Your team edits'],
      line1: 'A line that is not on the paper will be discovered later, when it is missing.', note: 'Constructed example · fictitious company and site.',
    },
    table: {
      title: 'Three quotes on one table',
      alt: 'Five sentences of a website brief, and what three agencies read in them. When the sentence is vague, the three readings differ: 5 pages, one long page or “complete site”; texts supplied by you, carried over or absent; Arabic as a button, home page only or optional. When the sentence is precise, the three cells line up: the 9 listed pages, client texts proofread, 9 pages right to left, 26 addresses one by one, 12 checks ticked. At the start two of the five lines are precise. Constructed example, no amount.',
      header: 'Constructed example · move the slider, sentences become precise one by one',
      brief: 'What you write', heads: ['Quote A', 'Quote B', 'Quote C'],
      vague: ['“A professional website”', '“Content to be planned”', '“Bilingual site”', '“Site redesign”', '“Turnkey delivery”'],
      precise: ['9 pages, listed with their role', 'Texts: us. Proofreading: agency', '9 pages in Arabic, right to left', '26 old addresses, in the annex', '12 checks, ticked together'],
      reads: [['5 pages', 'one single long page', '“complete site”'], ['written by you', 'taken from the old site', 'nothing written'], ['a translate button', 'home page only', 'optional'], ['nothing written', 'all to the home page', 'to be seen later'], ['done when live', 'done when you agree', 'nothing written']],
      same: ['the 9 listed pages', 'client texts, proofread', '9 pages, right to left', '26 addresses, one by one', '12 checks ticked'],
      count: 'Lines read the same way', line1: 'The three agencies have not changed: the sentence has.', note: 'Constructed example · fictitious quotes and agencies, no amount.',
    },
    recette: {
      title: 'The acceptance test fits in your hand',
      alt: 'A phone split into two screens, failed above and passed below, and a clipboard. Five checks: the Arabic page that reads from right to left, the form whose request reaches someone, the old address that leads to the page replacing it, the page readable on a weak network, the domain name account in the company’s name. For each: the gesture, the sign of success, and the sentence to write if it fails. Constructed example.',
      header: 'Constructed example · choose a check and run it on your phone',
      state: ['Failed', 'Passed'], names: ['The page in Arabic', 'The form', 'The old address', 'The weak network', 'The account in your name'],
      fail: ['The text is Arabic, the page stayed on the left', 'Thank you, and nobody receives it', 'Page not found', 'A circle that spins', 'Holder: someone else'],
      pass: ['The whole page starts from the right', 'Read, recorded, answered', 'The right page, directly', 'The essentials before photos', 'Holder: your company'],
      net: ['Deck oven', 'Call'], owner: ['a supplier', 'your company'],
      rows: ['THE GESTURE', 'PASSED WHEN', 'TO WRITE IF IT FAILS'],
      do: ['Open three pages in Arabic: home, an item page, contact. Look at the menu, the arrows, the tables, a phone number.', 'Send a test request in the evening, from a phone, with a name written in Arabic.', 'Type five addresses of the old site, taken from the annex, including one item page and one document.', 'Turn off wifi, step outside the showroom, open the page with the most photos.', 'Sign in yourself to the domain name, the hosting, the analytics and the code repository.'],
      ok: ['The whole page starts from the right, and the number reads in the right order.', 'The request is in the list, the named person has read it, and you have received the answer.', 'Each address opens the page that replaces it, without passing through the home page.', 'The title, the essentials and the call button are readable before the photos arrive.', 'The holder shown is the company, with a company email address.'],
      write: ['“Page [address], in Arabic, phone [model]: the menu stayed on the left. Screenshot attached.”', '“Request sent on [date] at [time]: it does not appear in the list, no answer received.”', '“Line 14 of the annex: the old address shows a page not found.”', '“Page [name], mobile network outside the showroom: the call button only appears after the photos.”', '“Account [service]: the holder shown is not our company. Transfer requested before the test is signed.”'],
      line1: 'Five gestures out of the twelve in the list. A failed check is noted, fixed, then run again.', note: 'Constructed example · fictitious site, addresses and pages.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'موقع إلكتروني · الجزائر · ' + I('2027'), title: ['دفتر شروط موقع إلكتروني', 'مثال مملوء، صفحة بصفحة'],
      subtitle: 'جملة واحدة تجلب ثلاثة عروض مختلفة. ووثيقة دقيقة تجلب ثلاثة عروض قابلة للمقارنة',
      lines: ['ما يجب أن يحققه الموقع', 'تسع صفحات وتسعة أدوار', 'من يكتب، وفي أي تاريخ', 'العناوين القديمة', 'الحسابات باسمنا', 'الاستلام على الهاتف'],
    },
    rouleau: {
      title: 'الوثيقة تنبسط بحسب موقعك',
      alt: 'دفتر شروط موقع إلكتروني مرسوم كلفافة ورق. ستة أسطر أساسية: ما يجب أن يستطيع كل زائر فعله، وقائمة الصفحات، ومن يكتب وفي أي تاريخ، وأين تصل الطلبات، والحسابات باسم المؤسسة، واختبار الاستلام على الهاتف. وكل حاجة تعلّم عليها (نسخة عربية، دليل منتجات، بيع عبر الإنترنت، موقع قديم، فريق يعدّل) تبسط سطرين آخرين وتضيء الجزء المعني من الموقع. في البداية اختيرت العربية والتجديد. مثال افتراضي.',
      header: 'مثال افتراضي · علّم على ما يفعله موقعك، فتنبسط الورقة',
      base: ['ما يجب أن يستطيع كل زائر فعله', 'قائمة الصفحات، ودور واحد لكل صفحة', 'من يكتب، ومن يصوّر، وفي أي تاريخ', 'أين تصل الطلبات، ومن يجيب', 'الحسابات باسم المؤسسة', 'اختبار الاستلام، يُعلَّم على هاتف'],
      tags: ['العربية', 'الدليل', 'المتجر', 'التجديد', 'الفريق'],
      blocks: [
        ['كل الصفحات بالعربية، تُقرأ من اليمين إلى اليسار.', 'من يترجم، ومن يراجع، وفي أي تاريخ.'],
        ['العائلات وبطاقات المنتجات، ومن يحدّثها.', 'ماذا يحدث لبطاقة منتج سُحب من البيع.'],
        ['المخزون، والتوصيل حسب الولاية، وحالات الطلب.', `الدفع بـ ${I('CIB')} و${I('Edahabia')}، كربط مستقل.`],
        ['كل عنوان قديم، والعنوان الذي يحل محله.', 'النصوص والصور التي تُنقل أو تُترك.'],
        ['من يغيّر نصاً أو صورة أو منتجاً.', 'حصة التدريب، ودليل الاستعمال المكتوب.'],
      ],
      parts: ['صفحة عربية مقلوبة فعلاً', 'عائلات وبطاقات', 'سلّة وحالات', 'القديم يقود إلى الجديد', 'فريقك يعدّل'],
      line1: 'السطر الغائب عن الورقة يُكتشف لاحقاً، حين يغيب عن الموقع.', note: 'مثال افتراضي · مؤسسة وموقع غير حقيقيين.',
    },
    table: {
      title: 'ثلاثة عروض على طاولة واحدة',
      alt: 'خمس جمل من دفتر شروط موقع إلكتروني، وما تقرؤه فيها ثلاث وكالات. حين تكون الجملة عامة تختلف القراءات الثلاث: خمس صفحات أو صفحة طويلة أو «موقع كامل»؛ نصوص منك أو منقولة أو غائبة؛ عربية بزر أو في الرئيسية فقط أو اختيارية. وحين تكون دقيقة تصطف الخانات الثلاث: الصفحات التسع في القائمة، ونصوص الزبون بعد مراجعتها، وتسع صفحات من اليمين إلى اليسار، وستة وعشرون عنواناً واحداً واحداً، واثنتا عشرة نقطة تحقّق. في البداية سطران من خمسة دقيقان. مثال افتراضي دون أي مبلغ.',
      header: 'مثال افتراضي · حرّك المؤشر، فتصبح الجمل دقيقة واحدة بعد أخرى',
      brief: 'ما تكتبه أنت', heads: ['العرض «أ»', 'العرض «ب»', 'العرض «ج»'],
      vague: ['«موقع احترافي»', '«المحتوى لاحقاً»', '«موقع بلغتين»', '«تجديد الموقع»', '«تسليم جاهز»'],
      precise: [`${I(9)} صفحات، في قائمة بأدوارها`, 'النصوص: منّا. المراجعة: الوكالة', `${I(9)} صفحات عربية، من اليمين`, `${I(26)} عنواناً قديماً، في ملحق`, `${I(12)} نقطة، نعلّم عليها معاً`],
      reads: [[`${I(5)} صفحات`, 'صفحة طويلة واحدة', '«موقع كامل»'], ['تكتبها أنت', 'من الموقع القديم', 'لا شيء مكتوب'], ['زر ترجمة', 'الرئيسية فقط', 'اختياري'], ['لا شيء مكتوب', 'الكل إلى الرئيسية', 'يُنظر فيه لاحقاً'], ['ينتهي عند الإطلاق', 'ينتهي بموافقتك', 'لا شيء مكتوب']],
      same: ['صفحات القائمة التسع', 'نصوص الزبون، مراجَعة', `${I(9)} صفحات، من اليمين`, `${I(26)} عنواناً، واحداً واحداً`, `${I(12)} نقطة معلَّمة`],
      count: 'أسطر تُقرأ بالطريقة نفسها', line1: 'الوكالات الثلاث لم تتغير: الجملة هي التي تغيرت.', note: 'مثال افتراضي · عروض ووكالات غير حقيقية، دون أي مبلغ.',
    },
    recette: {
      title: 'اختبار الاستلام في قبضة اليد',
      alt: 'هاتف مقسوم إلى شاشتين، إخفاق في الأعلى ونجاح في الأسفل، ولوح ورق بمشبك. خمس نقاط تحقّق: الصفحة العربية التي تُقرأ من اليمين إلى اليسار، والاستمارة التي يصل طلبها إلى شخص، والعنوان القديم الذي يقود إلى الصفحة التي تحل محله، والصفحة المقروءة على شبكة ضعيفة، وحساب اسم النطاق باسم المؤسسة. ولكل نقطة: ما تفعله، وعلامة النجاح، والجملة التي تكتبها عند الإخفاق. مثال افتراضي.',
      header: 'مثال افتراضي · اختر نقطة تحقّق وقم بها على هاتفك',
      state: ['إخفاق', 'نجاح'], names: ['الصفحة بالعربية', 'الاستمارة', 'العنوان القديم', 'الشبكة الضعيفة', 'الحساب باسمك'],
      fail: ['النص عربي، والصفحة بقيت من اليسار', 'شكراً، ولا أحد يستلم', 'الصفحة غير موجودة', 'دائرة تدور', 'صاحب الحساب: شخص آخر'],
      pass: ['الصفحة كلها تبدأ من اليمين', 'قُرئ وسُجّل وأُجيب عنه', 'الصفحة الصحيحة مباشرة', 'الأهم قبل الصور', 'صاحب الحساب: مؤسستك'],
      net: ['فرن حجري', 'اتصل'], owner: ['مقدّم خدمة', 'مؤسستك'],
      rows: ['ما تفعله', 'ينجح حين', 'ما تكتبه عند الإخفاق'],
      do: ['افتح ثلاث صفحات بالعربية: الرئيسية، وبطاقة منتج، والتواصل. انظر إلى القائمة والأسهم والجداول ورقم هاتف.', 'أرسل طلباً تجريبياً في المساء، من هاتف، باسم مكتوب بالعربية.', 'اكتب خمسة عناوين من الموقع القديم، مأخوذة من الملحق، منها بطاقة منتج ووثيقة.', 'أوقف الواي فاي، واخرج من قاعة العرض، وافتح أكثر بطاقة فيها صور.', 'ادخل بنفسك إلى اسم النطاق، والاستضافة، وقياس الزيارات، ومستودع الكود.'],
      ok: ['الصفحة كلها تبدأ من اليمين، والرقم يُقرأ بالترتيب الصحيح.', 'الطلب موجود في القائمة، والشخص المحدد قرأه، ووصلك جوابه.', 'كل عنوان يفتح الصفحة التي تحل محله، دون المرور بالرئيسية.', 'العنوان والأهم وزر الاتصال تُقرأ قبل وصول الصور.', 'صاحب الحساب الظاهر هو المؤسسة، ببريد إلكتروني تابع للمؤسسة.'],
      write: ['«الصفحة [العنوان]، بالعربية، هاتف [الطراز]: القائمة بقيت على اليسار. الصورة مرفقة.»', '«طلب أُرسل يوم [التاريخ] على الساعة [الوقت]: لا يظهر في القائمة، ولم يصل أي جواب.»', `«السطر ${I(14)} من الملحق: العنوان القديم يعرض صفحة غير موجودة.»`, '«بطاقة [الاسم]، شبكة الهاتف أمام قاعة العرض: زر الاتصال لا يظهر إلا بعد الصور.»', '«حساب [الخدمة]: صاحب الحساب الظاهر ليس مؤسستنا. نطلب نقله قبل توقيع الاستلام.»'],
      line1: 'خمس حركات من اثنتي عشرة في القائمة. النقطة المخفقة تُسجَّل وتُصحَّح ثم تُعاد.', note: 'مثال افتراضي · موقع وعناوين وصفحات غير حقيقية.',
    },
  },
};
