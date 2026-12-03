// Bespoke animated figures for the 2027 post "Idée de SaaS en Algérie" (fifteen weekly jobs, a test before building).
// Paper, oranges and tea: calendar leaves pegged on a string, a sorting tube for oranges, a tray of tea glasses.
//  coverArt(): the cover; a copied list of a hundred ideas, struck out, beside fifteen trade cards pegged on three strings.
//  semaine():  reader-driven choice (data-choice): six trades. Seven calendar leaves show how often the job returns,
//              the notebook page it lives on today and the single screen of version 1. Totals = WEEK.
//  tri():      reader-driven toggles (data-t-*): six questions. One orange drops through five hatches; the first closed
//              hatch sends it to a jar (custom software, service, feature, not yet), the sixth splits micro SaaS and SaaS.
//  verres():   reader-driven range (data-v, 1 to 12): conversations held, one tea glass each. Sugar cubes, totals and the
//              decision are all computed from CONV. Constructed example.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the page
// wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 26 px.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const ORNG = '#F08A24';
const ORLT = '#FFC56B';
const RED = '#D8402F';
const MINT = '#7FB069';
const TEAL = '#1F7F86';
const PAPER = '#FBF6E8';
const RULE = '#BCC9E4';
const WOOD = '#8A5A2E';
const WOODL = '#B98348';
const INK = '#23262D';
const DEEP = '#14181E';
const EDGE = '#343C46';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const poly = (c, pts, fill, stroke = 'none', sw = 1, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, d, fill, stroke = 'none', sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const ell = (c, x, y, rx, ry, fill, stroke = 'none', sw = 1) => `<ellipse cx="${f1(c.X(x))}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
// French spacing before ? ! : ; stays with its word when the text wraps
const lines = (c, x, y, str, max, n, dy, o) => wrap(str.replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l.replace(/~/g, ' '), o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 27, fill: C.fg }) + tx(c, 80, y + 42, t.note, { size: 26, fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t,.${P}-n{transition:none !important}}`;
// an orange and its leaf around (px, py), physical x
const orange = (px, py, r) => `<circle cx="${f1(px)}" cy="${f1(py)}" r="${r}" fill="${ORNG}" stroke="#8A4308" stroke-width="2"/><circle cx="${f1(px - r * 0.3)}" cy="${f1(py - r * 0.34)}" r="${f1(r * 0.3)}" fill="${ORLT}" opacity=".85"/><path d="M${f1(px)} ${f1(py - r)}q${f1(r * 0.6)} ${f1(-r * 0.6)} ${f1(r)} ${f1(-r * 0.2)}q${f1(-r * 0.5)} ${f1(r * 0.4)} ${f1(-r)} ${f1(r * 0.2)}z" fill="#4E8A3C"/>`;
// a wooden peg on a string
const peg = (c, x, y) => rect(c, x - 6, y - 14, 12, 34, { fill: WOODL, stroke: '#4A2D12', sw: 1.5, r: 3 }) + seg(c, x - 5, y - 2, x + 5, y - 2, '#4A2D12', 2);

// ── trade glyphs for the cover, drawn around (0, 0), physical coordinates ─
const GLYPHS = [
  'M-22 -22H22V22H-22Z M0 -22V22 M-22 0H22', // aluminium window
  'M-24 -6H24V14H-24Z M-14 -6V-24H14V-6 M-14 8H14V24H-14Z', // print shop
  'M-24 0A24 24 0 1 0 24 0A24 24 0 1 0 -24 0 M0 0Q14 -14 2 -20 M0 0Q18 4 16 15 M0 0Q-14 14 -18 4', // air-conditioning fan
  'M-10 0A10 10 0 1 0 10 0A10 10 0 1 0 -10 0 M0 -24V-15 M0 15V24 M-24 0H-15 M15 0H24 M-17 -17L-11 -11 M17 -17L11 -11 M-17 17L-11 11 M17 17L11 11', // spare part
  'M-6 -18Q-6 -24 0 -24Q7 -24 6 -17Q5 -12 0 -10V-4L26 16H-26L0 -4', // pressing
  'M-26 22L0 -22L26 22Z M0 -22V22 M-10 22L0 6L10 22', // event hire
  'M-22 -18H22V22H-22Z M-22 -6H22 M-10 -24V-14 M10 -24V-14 M-8 8L-2 14L10 2', // hall calendar
  'M-26 -8L0 -20L26 -8L0 4Z M-14 0V14Q0 24 14 14V0', // tutoring centre
  'M4 -26L0 4 M-14 4H14L20 24H-20Z M-6 10V22 M6 10V22', // cleaning company
  'M-26 6H26L16 22H-18Z M-16 6V-8H-2V6 M0 6V-18H14V6', // shipments
  'M-22 -10L0 -22L22 -10V14L0 26L-22 14Z M-22 -10L0 2L22 -10 M0 2V26', // export box
  'M-8 -24H8V2H-8Z M-18 -4Q-18 14 0 14Q18 14 18 -4 M0 14V24 M-10 24H10', // voice note
  'M-14 24V-22 M-22 -14H26 M18 -14V4 M-24 24H-4 M12 4H24V14H12Z', // site diary
  'M-16 -20Q0 -12 16 -20Q26 -10 16 8L10 24L2 8H-2L-10 24L-16 8Q-26 -10 -16 -20Z', // dental supplies
  'M0 24V0 M0 4Q-22 4 -22 -14Q0 -14 0 4 M0 -4Q22 -4 22 -24Q0 -24 0 -4 M-14 24H14', // plant nursery
];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'isc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  css.push(`@keyframes ${P}-sw{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}@keyframes ${P}-dr{0%,12%{stroke-dashoffset:340}40%,100%{stroke-dashoffset:0}}@keyframes ${P}-ft{0%,100%{transform:translateY(0px)}50%{transform:translateY(8px)}}`);
  s += tx(c, 80, 92, t.eyebrow, { size: 26, fill: C.accent }) + tx(c, 1120, 92, 'symloop.com', { size: 26, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 168 + i * 68, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 288 + i * 36, l, { size: 27, fill: C.fg70 }); });
  // the copied list, struck out
  s += `<g style="animation:${P}-ft 5s ease-in-out infinite">`;
  s += shape(c, 'M 92 378 L 350 368 L 366 424 L 354 486 L 368 556 L 356 632 L 240 622 L 98 636 L 84 560 L 96 480 Z', '#DAD5C6', '#8E8877', 2) + shape(c, 'M 350 368 L 366 424 L 354 486 L 318 432 Z', '#C4BEAD');
  s += tx(c, 216, 428, t.list, { size: 30, font: 'serif', fill: INK, anchor: 'middle' });
  [466, 500, 534, 568, 600].forEach((y, k) => { s += circle(c, 118, y, 5, { fill: '#8E8877' }) + seg(c, 136, y, 136 + [186, 146, 196, 130, 172][k], y, '#A8A290', 7); });
  s += curve(c, 'M 110 616 Q 224 520 342 398', RED, 9) + curve(c, 'M 112 404 Q 230 500 346 612', RED, 9) + '</g>';
  // fifteen trades pegged on three strings
  const HOT = [2, 6, 12];
  [0, 1, 2].forEach((r) => {
    const y0 = 360 + r * 98;
    s += curve(c, `M 414 ${y0 - 8} Q 780 ${y0 + 14} 1150 ${y0 - 8}`, '#B8A88A', 3);
    for (let k = 0; k < 5; k += 1) {
      const i = r * 5 + k; const x = 492 + k * 144; const y = y0 + 4 - Math.abs(k - 2) * 2; const hot = HOT.includes(i); const px = c.X(x);
      s += `<g style="transform-origin:${f1(px)}px ${f1(y)}px;animation:${P}-sw ${f1(3.4 + ((i * 7) % 5) * 0.5)}s ease-in-out ${f1(i * 0.17)}s infinite">` + rect(c, x - 52, y, 104, 80, { fill: hot ? '#FFE3B0' : PAPER, stroke: '#4A2D12', sw: 2, r: 6 }) + `<path transform="translate(${f1(px)} ${f1(y + 46)}) scale(.92)" d="${GLYPHS[i]}" fill="none" stroke="${hot ? '#A14A05' : TEAL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + peg(c, x, y) + '</g>';
      if (hot) s += `<ellipse cx="${f1(px)}" cy="${f1(y + 42)}" rx="62" ry="45" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round" stroke-dasharray="340" style="animation:${P}-dr ${f1(5 + r)}s ease-out ${f1(r * 0.8)}s infinite" transform="rotate(-5 ${f1(px)} ${f1(y + 42)})"/>`;
    }
  });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. six trades, seven leaves, one notebook page, one screen ────────────
export const TRADES = ['alu', 'clim', 'salle', 'import', 'vente', 'chantier'];
// constructed example: how many times the job returns, Saturday to Friday
export const WEEK = {
  alu: [3, 2, 1, 2, 2, 1, 0],
  clim: [1, 3, 2, 3, 2, 2, 0],
  salle: [4, 1, 1, 2, 1, 3, 5],
  import: [0, 4, 3, 3, 3, 4, 0],
  vente: [2, 5, 5, 4, 5, 4, 0],
  chantier: [1, 1, 1, 1, 1, 2, 0],
};
export const weekSum = (k) => WEEK[k].reduce((a, b) => a + b, 0);
export const weekDays = (k) => WEEK[k].filter((n) => n > 0).length;
const T_DEF = 'alu';

export function semaine(t, rtl, st = T_DEF) {
  const c = ctx(rtl); const P = 'iss'; const css = []; const H = 1588;
  let s = open(H, t.title, t.alt) + heading(c, t.title, 68) + tx(c, 80, 114, t.header, { size: 26, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-sw{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}@keyframes ${P}-dr{0%{stroke-dashoffset:300}100%{stroke-dashoffset:0}}@keyframes ${P}-pu{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-pen{0%,100%{transform:translate(0px,0px)}50%{transform:translate(${rtl ? -26 : 26}px,-8px)}}@keyframes ${P}-go{to{stroke-dashoffset:-48}}`);
  TRADES.forEach((k) => css.push(`[data-choice="${k}"] svg .${P}-c-${k}{opacity:1}[data-choice="${k}"] svg .${P}-c-${k} .${P}-an{animation:${P}-dr .9s ease-out both}`));
  const each = (fn) => TRADES.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // name bar
  s += rect(c, 80, 140, 1040, 112, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 12 });
  each((k, i) => tx(c, 106, 188, t.names[i], { size: 38, font: 'serif', fill: ORLT }) + tx(c, 106, 232, t.jobs[i], { size: 28, fill: C.fg }));
  // the string and its seven leaves
  s += curve(c, 'M 60 296 Q 600 322 1140 296', '#B8A88A', 3.5);
  const LX = (d) => 80 + d * 150.6; const LW = 136; const LY = 300;
  for (let d = 0; d < 7; d += 1) {
    const x = LX(d); const mx = x + LW / 2;
    s += `<g style="transform-origin:${f1(c.X(mx))}px ${LY}px;animation:${P}-sw ${f1(3.6 + d * 0.23)}s ease-in-out ${f1(d * 0.2)}s infinite">` + rect(c, x, LY, LW, 182, { fill: PAPER, stroke: '#4A2D12', sw: 2, r: 8 });
    s += `<path d="M${f1(c.RX(x, LW))} ${LY + 56}V${LY + 8}a8 8 0 0 1 8 -8h${LW - 16}a8 8 0 0 1 8 8V${LY + 56}z" fill="${d === 6 ? '#8C949E' : TEAL}"/>` + tx(c, mx, LY + 46, t.days[d], { size: 27, fill: '#FFFFFF', weight: 500, anchor: 'middle' });
    TRADES.forEach((k) => {
      const n = WEEK[k][d]; let g = '';
      if (n) {
        g += tx(c, mx, LY + 124, num(c, n), { size: 60, font: 'serif', fill: INK, anchor: 'middle' });
        for (let j = 0; j < n; j += 1) { const bx = mx + (j - (n - 1) / 2) * 17; g += seg(c, bx - 2, LY + 152, bx + 3, LY + 170, INK, 4); }
        g += `<ellipse class="${P}-an" cx="${f1(c.X(mx))}" cy="${LY + 103}" rx="46" ry="38" fill="none" stroke="${RED}" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="300" transform="rotate(-8 ${f1(c.X(mx))} ${LY + 103})"/>`;
      } else g += seg(c, mx - 22, LY + 114, mx + 22, LY + 114, '#B9B3A2', 5);
      s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-day="${d}" data-n="${n}" opacity="${k === st ? 1 : 0}">${g}</g>`;
    });
    s += peg(c, mx, LY) + '</g>';
  }
  // the total
  each((k) => tx(c, 80, 546, t.total(num(c, weekSum(k)), num(c, weekDays(k))), { size: 31, fill: ORLT, weight: 500 }));
  // notebook
  const NX = 80; const NY = 634; const NW = 520; const NH = 632;
  s += tx(c, NX, 612, t.today, { size: 27, fill: C.fg70, weight: 500 }) + tx(c, 700, 612, t.tomorrow, { size: 27, fill: '#7BD0C8', weight: 500 });
  s += rect(c, NX + 10, NY + 12, NW, NH, { fill: '#3B3A36', stroke: 'none', r: 10 }) + rect(c, NX, NY, NW, NH, { fill: PAPER, stroke: '#7A746A', sw: 2, r: 10 });
  for (let y = NY + 92; y < NY + NH - 10; y += 46) s += seg(c, NX + 16, y, NX + NW - 10, y, RULE, 1.6);
  s += seg(c, NX + 88, NY + 4, NX + 88, NY + NH - 4, '#E59A97', 2.5);
  for (let y = NY + 40; y < NY + NH - 10; y += 54) s += circle(c, NX + 34, y, 9, { fill: '#2A2B2E' }) + curve(c, `M ${NX + 34} ${y} Q ${NX - 24} ${y - 18} ${NX - 6} ${y + 6}`, '#9AA3AB', 5);
  each((k, i) => {
    let g = tx(c, NX + 108, NY + 66, t.pages[i][0], { size: 32, font: 'serif', fill: '#27458F', weight: 500 });
    t.pages[i].slice(1).forEach((l, j) => {
      const out = l.startsWith('~'); const str = out ? l.slice(1) : l; const y = NY + 130 + j * 92;
      g += tx(c, NX + 108, y, str, { size: 31, font: 'serif', fill: out ? '#8A8371' : '#22376F' });
      if (out) g += seg(c, NX + 104, y - 8, NX + 106 + (rtl ? str.length * 12.5 : [...str].reduce((a, ch) => a + (/[ijlft.,:'’? ]/.test(ch) ? 9.5 : /[mwM×]/.test(ch) ? 25 : 17), 0)), y - 12, RED, 4);
    });
    return g;
  });
  s += `<g style="animation:${P}-pen 2.6s ease-in-out infinite">` + poly(c, [[430, 1240], [446, 1218], [560, 1140], [576, 1162], [464, 1242]], ORNG, '#5A2C05', 2.5) + poly(c, [[430, 1240], [446, 1218], [464, 1242]], '#E9CFA0', '#5A2C05', 2) + '</g>';
  // arrow
  s += curve(c, 'M 618 950 L 664 950', ORLT, 6, ` stroke-dasharray="14 10" style="animation:${P}-go 1.6s linear infinite"`) + poly(c, [[662, 932], [688, 950], [662, 968]], ORLT);
  // phone
  const FX = 700; const FW = 420; const FY = 634; const FH = 632;
  s += rect(c, FX, FY, FW, FH, { fill: '#0C0F13', stroke: '#59636E', sw: 4, r: 40 }) + rect(c, FX + 18, FY + 18, FW - 36, FH - 36, { fill: '#EEF3F2', stroke: 'none', r: 26 });
  s += `<path d="M${f1(c.RX(FX + 18, FW - 36))} ${FY + 112}V${FY + 44}a26 26 0 0 1 26 -26h${FW - 88}a26 26 0 0 1 26 26V${FY + 112}z" fill="${TEAL}"/>`;
  const rowY = (j) => FY + 128 + j * 126;
  each((k, i) => {
    const sc = t.screens[i]; let g = tx(c, FX + 42, FY + 80, sc.name, { size: 31, fill: '#FFFFFF', weight: 500 });
    sc.rows.forEach(([a, b], j) => {
      g += rect(c, FX + 34, rowY(j), FW - 68, 114, { fill: '#FFFFFF', stroke: '#C7D3D1', sw: 1.5, r: 12 }) + rect(c, FX + 34, rowY(j), 10, 114, { fill: [ORNG, MINT, '#8AA0B5'][j], stroke: 'none', r: 5 });
      g += tx(c, FX + 62, rowY(j) + 48, a, { size: 28, fill: INK, weight: 500 }) + tx(c, FX + 62, rowY(j) + 90, b, { size: 27, fill: '#3F5A5D' });
    });
    g += rect(c, FX + 34, FY + 516, FW - 68, 80, { fill: ORNG, stroke: '#8A4308', sw: 2, r: 16 }) + tx(c, FX + FW / 2, FY + 566, sc.btn, { size: 30, fill: '#241203', weight: 500, anchor: 'middle' });
    return g;
  });
  s += `<rect x="${f1(c.RX(FX + 34, FW - 68))}" y="${FY + 516}" width="${FW - 68}" height="80" rx="16" fill="none" stroke="#FFF1D6" stroke-width="5" style="animation:${P}-pu 1.9s ease-in-out infinite"/>`;
  // payer and weak point
  s += rect(c, 80, 1304, 1040, 176, { fill: DEEP, stroke: RED, sw: 2, r: 12 });
  each((k, i) => tx(c, 106, 1352, t.payers[i], { size: 30, fill: ORLT, weight: 500 }) + lines(c, 106, 1402, t.fails[i], t.cardMax, 2, 42, { size: 29, fill: C.fg }));
  s += footer(c, t, 1522);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. one orange, five hatches, one fork, six jars ───────────────────────
export const GATES = ['vingt', 'logiciel', 'seul', 'hebdo', 'payeur', 'large'];
export const GATE_ON = ['vingt', 'logiciel', 'seul', 'hebdo', 'payeur'];
// first closed hatch decides; 5 = micro SaaS, 6 = SaaS
export const exitOf = (st) => { const i = GATES.slice(0, 5).findIndex((k) => !st[k]); return i >= 0 ? i : st.large ? 6 : 5; };
// jar reached by each exit; jars in order: SaaS, micro SaaS, not yet, feature, service, custom software
export const JAR = [5, 4, 3, 2, 2, 1, 0];

export function tri(t, rtl, on0 = GATE_ON) {
  const c = ctx(rtl); const P = 'ist'; const css = []; const H = 1572; const on = (k) => on0.includes(k); const sg = rtl ? -1 : 1;
  const ex0 = exitOf(Object.fromEntries(GATES.map((k) => [k, on(k)])));
  let s = open(H, t.title, t.alt) + heading(c, t.title, 68) + tx(c, 80, 114, t.header, { size: 26, fill: C.accent });
  const TX = 452; const RY = (i) => 304 + i * 118; const JX = (j) => [160, 334, 548, 724, 884, 1044][j]; const FORK = 926; const JY = 1040;
  const exitX = (e) => JX(JAR[e]);
  const route = (e) => (e < 5 ? `M ${TX + 48} ${RY(e) + 4} L ${exitX(e)} ${RY(e) + 4} L ${exitX(e)} ${JY}` : `M ${TX} ${FORK} L ${TX} ${FORK + 22} L ${exitX(e)} ${FORK + 22} L ${exitX(e)} ${JY}`);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}`);
  GATES.forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-of-${k}{opacity:0}`));
  for (let e = 0; e < 7; e += 1) {
    const g = GATES.slice(0, 5); const pre = g.slice(0, Math.min(e, 5)).map((k) => `[data-t-${k}]`).join('');
    const own = e < 5 ? `:not([data-t-${g[e]}])` : e === 6 ? '[data-t-large]' : ':not([data-t-large])';
    css.push(`div${pre}${own}>svg .${P}-e${e}{opacity:1}`);
  }
  const ex = (e, inner, attr = '') => `<g class="${P}-t ${P}-x ${P}-e${e}"${attr} opacity="${e === ex0 ? 1 : 0}">${inner}</g>`;
  const pipe = (e, col, w) => `<path d="${pd(c, route(e))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
  // hopper
  s += [-52, -18, 16, 50].map((d, k) => orange(c.X(TX + d), 184 - (k % 2) * 14, 21)).join('') + poly(c, [[TX - 92, 188], [TX + 92, 188], [TX + 40, 246], [TX - 40, 246]], WOOD, '#2B1A0D', 3) + poly(c, [[TX - 92, 188], [TX + 92, 188], [TX + 84, 200], [TX - 84, 200]], WOODL) + rect(c, TX - 36, 242, 72, FORK - 244, { fill: '#1B1714', stroke: 'none' });
  // all the pipes, then the lit one
  for (let e = 0; e < 7; e += 1) s += pipe(e, '#463D33', 46);
  for (let e = 0; e < 7; e += 1) s += pipe(e, '#1D1916', 36);
  for (let e = 0; e < 7; e += 1) s += ex(e, pipe(e, '#E9A85A', 36));
  // the tube
  for (let e = 0; e < 7; e += 1) s += ex(e, rect(c, TX - 18, 246, 36, (e < 5 ? RY(e) : FORK + 4) - 246 + 18, { fill: '#E9A85A', stroke: 'none' }));
  [-46, 34].forEach((d) => { s += rect(c, TX + d, 240, 12, FORK - 240, { fill: WOODL, stroke: '#2B1A0D', sw: 1.5, r: 4 }); });
  // rows: label, state, hatch
  GATES.forEach((k, i) => {
    const y = RY(i); const lab = t.gates[i]; const ly = i < 5 ? y : FORK - 42;
    const L = (fill) => lab.map((l, j) => tx(c, 130, ly + (j - (lab.length - 1) / 2) * 34 + 9, l, { size: 27, fill })).join('');
    const py = y + 28;
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" data-gate="${k}" opacity="${on(k) ? 1 : 0}">` + circle(c, 98, ly, 20, { fill: '#2E8B57' }) + `<path d="M${c.X(98) - 10} ${ly}l8 8l13 -16" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + L(C.fg) + (i < 5 ? rect(c, TX - 34, py, 10, 50, { fill: '#3FB56F', stroke: '#0C2E1C', sw: 1.5, r: 4 }) : '') + '</g>';
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">` + circle(c, 98, ly, 20, { fill: i < 5 ? RED : '#59636E' }) + (i < 5 ? curve(c, `M 91 ${ly - 7} L 105 ${ly + 7}`, '#FFFFFF', 4) + curve(c, `M 105 ${ly - 7} L 91 ${ly + 7}`, '#FFFFFF', 4) : curve(c, `M 89 ${ly} L 107 ${ly}`, '#FFFFFF', 4)) + L(C.fg55) + (i < 5 ? rect(c, TX - 40, py, 80, 16, { fill: RED, stroke: '#4A0F08', sw: 2, r: 4 }) : '') + '</g>';
    const nx = i < 4 ? TX + 60 : 584; const ny = i < 4 ? y - 32 : y + 12;
    if (i < 5) s += `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">` + tx(c, nx, ny, t.notes[i], { size: 26, fill: C.fg55 }) + `</g><g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">` + tx(c, nx, ny, t.notes[i], { size: 26, fill: '#FF9C8A' }) + '</g>';
  });
  // six jars
  for (let j = 0; j < 6; j += 1) {
    const x = JX(j); const col = [ORNG, MINT, '#8AA0B5', '#8AA0B5', '#8AA0B5', '#8AA0B5'][j];
    s += rect(c, x - 72, JY, 144, 158, { fill: '#10171A', stroke: '#8FA4AB', sw: 2.5, r: 22 }) + rect(c, x - 58, JY - 16, 116, 22, { fill: col, stroke: '#22282C', sw: 2, r: 6 }) + seg(c, x - 54, JY + 30, x - 54, JY + 112, 'rgba(255,255,255,.35)', 5) + tx(c, x, JY + 200, t.jars[j], { size: 28, fill: C.fg70, anchor: 'middle' });
  }
  // the jar reached: its oranges, its ring, its name
  for (let e = 0; e < 7; e += 1) {
    const x = JX(JAR[e]);
    s += ex(e, rect(c, x - 72, JY, 144, 158, { fill: '#3A2509', stroke: ORLT, sw: 5, r: 22 }) + [[-38, 124], [0, 128], [38, 124], [-19, 92], [19, 92]].map(([dx, dy]) => orange(c.X(x + dx), JY + dy, 21)).join('') + `<rect x="${c.X(x) - 72}" y="${JY + 172}" width="144" height="40" fill="#000000"/>` + tx(c, x, JY + 200, t.jars[JAR[e]], { size: 28, fill: ORLT, weight: 500, anchor: 'middle' }) + seg(c, x - 48, JY + 216, x + 48, JY + 216, ORLT, 4), ` data-jar="${JAR[e]}"`);
  }
  // the falling orange, one route per exit
  for (let e = 0; e < 7; e += 1) {
    const up = e < 5 ? RY(e) + 4 : FORK + 22; const dx = (exitX(e) - TX) * sg;
    css.push(`@keyframes ${P}-r${e}{0%{transform:translate(0px,0px)}38%{transform:translate(0px,${f1(up - 256)}px)}66%{transform:translate(${f1(dx)}px,${f1(up - 256)}px)}92%,100%{transform:translate(${f1(dx)}px,${JY + 44 - 256}px)}}`);
    s += ex(e, `<g style="animation:${P}-r${e} 4.6s cubic-bezier(.45,.05,.6,1) infinite">` + orange(c.X(TX), 256, 17) + '</g>');
  }
  // result card
  s += rect(c, 80, 1290, 1040, 176, { fill: DEEP, stroke: ORNG, sw: 2, r: 12 });
  for (let e = 0; e < 7; e += 1) s += ex(e, tx(c, 106, 1342, t.cards[e][0], { size: 35, font: 'serif', fill: ORLT }) + lines(c, 106, 1390, t.cards[e][1], t.cardMax, 2, 42, { size: 29, fill: C.fg }));
  s += footer(c, t, 1508);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. twelve conversations, twelve glasses ───────────────────────────────
// constructed example. job: which weekly job the person described (-1 = another subject), dec: decides alone, yes: written yes
export const CONV = [
  { job: 1, dec: 0, yes: 0 }, { job: 0, dec: 1, yes: 0 }, { job: -1, dec: 0, yes: 0 }, { job: 1, dec: 1, yes: 0 },
  { job: 0, dec: 1, yes: 0 }, { job: 0, dec: 0, yes: 0 }, { job: 2, dec: 1, yes: 0 }, { job: 0, dec: 1, yes: 1 },
  { job: 0, dec: 1, yes: 0 }, { job: 2, dec: 1, yes: 0 }, { job: 0, dec: 1, yes: 1 }, { job: 0, dec: 1, yes: 1 },
];
export const tally = (v) => { const g = CONV.slice(0, v); return { jobs: [0, 1, 2].map((j) => g.filter((x) => x.job === j).length), dec: g.filter((x) => x.dec).length, yes: g.filter((x) => x.yes).length }; };
// 0 listen, 1 narrow, 2 serve by hand, 3 ask for the written yes, 4 write version 1
export const stage = (v) => { const q = tally(v); const top = Math.max(...q.jobs); if (v < 4) return 0; if (top < 3) return 1; if (q.yes === 0) return 2; return q.yes < 3 ? 3 : 4; };
const V_DEF = 8; const VMAX = CONV.length;

export function verres(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'isv'; const css = []; const H = 1490;
  let s = open(H, t.title, t.alt) + heading(c, t.title, 68) + tx(c, 80, 114, t.header, { size: 26, fill: C.accent });
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-st{0%{transform:translateY(8px);opacity:0}40%{opacity:.8}100%{transform:translateY(-20px);opacity:0}}@keyframes ${P}-gl{0%,100%{opacity:.4}50%{opacity:1}}`);
  for (let k = 1; k <= VMAX; k += 1) { const from = Array.from({ length: VMAX - k + 1 }, (_, i) => k + i); css.push(`${from.map((v) => `[data-v="${v}"] svg .${P}-g${k}`).join(',')}{opacity:1}${from.map((v) => `[data-v="${v}"] svg .${P}-h${k}`).join(',')}{opacity:0}[data-v="${k}"] svg .${P}-s${k}{opacity:1}`); }
  // brass tray
  s += `<defs><radialGradient id="${P}-br" cx="50%" cy="42%" r="65%"><stop offset="0" stop-color="#E7C069"/><stop offset=".7" stop-color="#B98A3A"/><stop offset="1" stop-color="#7C5A20"/></radialGradient></defs>`;
  s += ell(c, 600, 378, 540, 210, '#3C2B0E') + ell(c, 600, 364, 540, 210, `url(#${P}-br)`, '#5E4314', 4) + ell(c, 600, 364, 504, 188, 'none', '#7A5A1E', 3) + ell(c, 600, 364, 484, 176, 'none', 'rgba(90,62,18,.45)', 8);
  for (let a = 0; a < 48; a += 1) { const r = (a * 7.5 * Math.PI) / 180; s += circle(c, f1(600 + 521 * Math.cos(r)), f1(364 + 198 * Math.sin(r)), 4, { fill: '#F4D88C' }); }
  // glasses: two rows of six
  const GX = (i) => 250 + (i % 6) * 140; const GY = (i) => 214 + Math.floor(i / 6) * 152;
  const glass = (x, y, fill) => ell(c, x, y + 106, 36, 9, 'rgba(60,40,8,.45)') + poly(c, [[x - 39, y], [x + 39, y], [x + 29, y + 104], [x - 29, y + 104]], fill ? 'rgba(240,250,250,.28)' : 'rgba(255,255,255,.12)', fill ? '#F4FAFA' : '#4A3408', fill ? 3 : 2.5, fill ? '' : ' stroke-dasharray="7 7"') + (fill ? poly(c, [[x - 35, y + 22], [x + 35, y + 22], [x + 26, y + 100], [x - 26, y + 100]], fill) + ell(c, x, y + 22, 35, 7, 'rgba(255,255,255,.35)') : '');
  const COL = (q) => (q.job < 0 ? '#6E7A80' : q.dec ? '#4C7A22' : '#A4480F');
  CONV.forEach((q, i) => {
    const x = GX(i); const y = GY(i); const k = i + 1;
    s += `<g class="${P}-t ${P}-o ${P}-h${k}" opacity="${v0 >= k ? 0 : 1}">` + glass(x, y, '') + tx(c, x, y + 70, num(c, k), { size: 32, fill: '#3B2A08', anchor: 'middle', weight: 500 }) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-g${k}" data-glass="${k}" opacity="${v0 >= k ? 1 : 0}">` + glass(x, y, COL(q)) + tx(c, x, y + 74, num(c, k), { size: 34, fill: '#FFFFFF', anchor: 'middle', weight: 500 });
    s += [0, 1].map((j) => curve(c, `M ${x - 10 + j * 20} ${y - 2} Q ${x - 2 + j * 20} ${y - 12} ${x - 10 + j * 20} ${y - 22}`, 'rgba(255,255,255,.8)', 3, ` style="animation:${P}-st 2.8s ease-out ${f1(i * 0.2 + j * 0.5)}s infinite"`)).join('');
    if (q.yes) s += shape(c, `M ${x + 4} ${y + 8} Q ${x - 8} ${y - 24} ${x - 34} ${y - 26} Q ${x - 30} ${y} ${x + 4} ${y + 8} Z`, '#5DBB63', '#123F1B', 2.5) + shape(c, `M ${x + 6} ${y + 10} Q ${x + 10} ${y - 34} ${x + 48} ${y - 36} Q ${x + 48} ${y - 2} ${x + 6} ${y + 10} Z`, '#2F8F3E', '#123F1B', 2.5) + `<g style="animation:${P}-gl 1.8s ease-in-out infinite">` + curve(c, `M ${x + 8} ${y + 6} Q ${x + 18} ${y - 22} ${x + 44} ${y - 33}`, '#C9F2C2', 3) + '</g>';
    s += '</g>';
  });
  // legend
  ['#4C7A22', '#A4480F', '#6E7A80', 'leaf'].forEach((col, j) => { const x = 80 + (j % 2) * 530; const y = 628 + Math.floor(j / 2) * 46; s += (col === 'leaf' ? shape(c, `M ${x} ${y + 8} Q ${x + 4} ${y - 20} ${x + 30} ${y - 20} Q ${x + 28} ${y + 2} ${x} ${y + 8} Z`, '#2F8F3E', '#B9E8B4', 2) : rect(c, x, y - 20, 30, 30, { fill: col, stroke: '#F4FAFA', sw: 1.5, r: 5 })) + tx(c, x + 44, y + 5, t.legend[j], { size: 26, fill: C.fg70 }); });
  // sugar cubes: one per person who described the job
  s += tx(c, 80, 738, t.sugarHead, { size: 28, fill: ORLT, weight: 500 });
  [0, 1, 2].forEach((j) => {
    const y = 758 + j * 88; const ppl = CONV.map((q, i) => (q.job === j ? i + 1 : 0)).filter(Boolean);
    s += rect(c, 80, y, 1040, 76, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 10 }) + tx(c, 104, y + 48, t.jobs[j], { size: 28, fill: C.fg });
    ppl.forEach((k, m) => {
      const x = 590 + m * 74;
      s += rect(c, x, y + 22, 44, 42, { fill: 'none', stroke: 'rgba(255,255,255,.22)', sw: 1.5, r: 4, dash: '5 5' }) + `<g class="${P}-t ${P}-x ${P}-g${k}" data-cube="${j}" opacity="${v0 >= k ? 1 : 0}">` + poly(c, [[x, y + 22], [x + 10, y + 12], [x + 54, y + 12], [x + 44, y + 22]], '#FFFFFF') + poly(c, [[x + 44, y + 22], [x + 54, y + 12], [x + 54, y + 54], [x + 44, y + 64]], '#BFC5CB') + rect(c, x, y + 22, 44, 42, { fill: '#F2F4F6', stroke: '#9AA3AB', sw: 1.5, r: 3 }) + '</g>';
    });
  });
  // totals and decision
  const BX = [[80, '#8FC4E8'], [432, MINT], [784, '#6FD07A']];
  BX.forEach(([x, col], j) => { const L = t.boxes[j]; s += rect(c, x, 1040, 336, 122, { fill: DEEP, stroke: col, sw: 2, r: 12 }) + L.map((l, m) => tx(c, x + 22, 1111 + (m - (L.length - 1) / 2) * 36, l, { size: 28, fill: C.fg70 })).join(''); });
  s += rect(c, 80, 1184, 1040, 192, { fill: DEEP, stroke: ORNG, sw: 2, r: 12 });
  for (let k = 1; k <= VMAX; k += 1) {
    const q = tally(k); const g = stage(k); const vals = [k, q.dec, q.yes];
    s += `<g class="${P}-t ${P}-x ${P}-s${k}" data-sum="${vals.join('-')}" data-stage="${g}" opacity="${k === v0 ? 1 : 0}">` + BX.map(([x, col], j) => tx(c, x + 314, 1124, num(c, vals[j]), { size: 66, font: 'serif', fill: col, anchor: 'end' })).join('') + tx(c, 106, 1238, t.cards[g][0], { size: 37, font: 'serif', fill: ORLT }) + lines(c, 106, 1292, t.cards[g][1], t.cardMax, 2, 44, { size: 29, fill: C.fg }) + '</g>';
  }
  s += footer(c, t, 1422);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    semaine: { label: 'Le métier', options: ['Menuisier alu', 'Climatisation', 'Salle des fêtes', 'Import', 'Commerciaux', 'Chantier'],
      job: ['refaire le devis à partir des mesures', 'savoir quelle machine entretenir', 'dire si la date est libre', 'répondre à la question : où est ma marchandise ?', 'noter ce que dit le client', 'raconter la journée du chantier'],
      pay: ['le patron de l’atelier', 'le gérant de l’entreprise', 'le propriétaire de la salle', 'l’agent d’import', 'le directeur commercial', 'le chef d’entreprise'],
      say: (n, j, s, d, p) => `${n} : « ${j} » revient ${s} fois dans la semaine, ${d} jours sur 7 (exemple construit). Qui s’abonne : ${p}.` },
    tri: { label: 'C’est vrai pour mon idée', options: ['Même travail ailleurs', 'Le logiciel travaille', 'Sert seul', 'Chaque semaine', 'Quelqu’un décide', 'Plusieurs métiers'],
      out: ['un logiciel sur mesure', 'un service', 'une fonction d’un autre produit', 'pas encore un abonnement', 'pas encore un abonnement', 'un micro SaaS', 'un SaaS'],
      why: ['le travail n’existe que chez un client', 'ce sont vos heures qui se vendent', 'sans l’autre produit, l’outil ne sert pas', 'le travail ne revient pas chaque semaine', 'personne ne décide de s’abonner', 'un métier, un travail, une personne qui décide', 'plusieurs métiers ou équipes, donc des rôles et un support'],
      say: (n, o, w) => `${n} réponse${n > 1 ? 's' : ''} positive${n > 1 ? 's' : ''} sur 6. Votre idée : ${o}. Raison : ${w}.` },
    verres: { label: 'Conversations', fmt: (v) => `${v}`, jobs: ['retrouver l’historique', 'refaire le devis', 'savoir qui passe demain'], next: ['écoutez encore', 'resserrez sur un seul travail', 'rendez le service à la main', 'demandez un oui écrit', 'écrivez la version 1'],
      say: (v, q, top, g) => `${v} conversation${v > 1 ? 's' : ''}. ${top}. ${q.dec} décide${q.dec > 1 ? 'nt' : ''} seul${q.dec > 1 ? 's' : ''}, ${q.yes} oui écrit${q.yes > 1 ? 's' : ''}. Prochain geste : ${g}. Exemple construit.`,
      top: (names, n) => (names.length > 1 ? `À égalité, ${n} fois chacun : « ${names.join(' » et « ')} »` : `Travail le plus cité : « ${names[0]} », ${n} fois`) },
  },
  en: {
    semaine: { label: 'The trade', options: ['Aluminium joiner', 'Air conditioning', 'Wedding hall', 'Import', 'Field sales', 'Building site'],
      job: ['redo the quote from the measurements', 'know which machine to service', 'say whether the date is free', 'answer the question: where are my goods?', 'note what the customer says', 'write up the day on site'],
      pay: ['the workshop owner', 'the company manager', 'the hall owner', 'the import agent', 'the sales director', 'the company owner'],
      say: (n, j, s, d, p) => `${n}: “${j}” returns ${s} times in the week, ${d} days out of 7 (constructed example). Who subscribes: ${p}.` },
    tri: { label: 'True for my idea', options: ['Same job elsewhere', 'The software works', 'Useful alone', 'Every week', 'Someone decides', 'Several trades'],
      out: ['custom software', 'a service', 'a feature of another product', 'not a subscription yet', 'not a subscription yet', 'a micro SaaS', 'a SaaS'],
      why: ['the job exists at one client only', 'it is your hours that are sold', 'without the other product, the tool is of no use', 'the job does not return every week', 'nobody decides to subscribe', 'one trade, one job, one person who decides', 'several trades or teams, hence roles and support'],
      say: (n, o, w) => `${n} positive answer${n === 1 ? '' : 's'} out of 6. Your idea: ${o}. Reason: ${w}.` },
    verres: { label: 'Conversations', fmt: (v) => `${v}`, jobs: ['finding the history', 'redoing the quote', 'knowing who goes tomorrow'], next: ['keep listening', 'narrow down to one job', 'do the service by hand', 'ask for a written yes', 'write version 1'],
      say: (v, q, top, g) => `${v} conversation${v > 1 ? 's' : ''}. ${top}. ${q.dec} decide${q.dec === 1 ? 's' : ''} alone, ${q.yes} written yes${q.yes === 1 ? '' : 'es'}. Next step: ${g}. Constructed example.`,
      top: (names, n) => (names.length > 1 ? `Tied, ${n} time${n > 1 ? 's' : ''} each: “${names.join('” and “')}”` : `Job mentioned most: “${names[0]}”, ${n} time${n > 1 ? 's' : ''}`) },
  },
  ar: {
    semaine: { label: 'المهنة', options: ['نجار ألمنيوم', 'التكييف', 'قاعة الأفراح', 'الاستيراد', 'المندوبون', 'الورشة'],
      job: ['إعادة عرض السعر من القياسات', 'معرفة أي جهاز يُصان', 'القول هل التاريخ متاح', 'الجواب عن سؤال: أين بضاعتي؟', 'تدوين ما يقوله الزبون', 'حكاية يوم الورشة'],
      pay: ['صاحب الورشة', 'مسيّر المؤسسة', 'مالك القاعة', 'وكيل الاستيراد', 'مدير المبيعات', 'صاحب المؤسسة'],
      say: (n, j, s, d, p) => `${n}: «${j}». مرات عودته في الأسبوع: ${I(s)}، والأيام: ${I(d)} من ${I(7)} (مثال افتراضي). من يشترك: ${p}.` },
    tri: { label: 'صحيح في فكرتي', options: ['العمل نفسه عند غيره', 'البرنامج يعمل', 'ينفع وحده', 'كل أسبوع', 'هناك من يقرر', 'عدة مهن'],
      out: ['برنامج على المقاس', 'خدمة', 'ميزة في منتج آخر', 'ليست اشتراكاً بعد', 'ليست اشتراكاً بعد', `مشروع ${I('micro SaaS')}`, `مشروع ${I('SaaS')}`],
      why: ['العمل موجود عند زبون واحد فقط', 'ما يُباع هو ساعاتك', 'لا تنفع الأداة دون المنتج الآخر', 'العمل لا يعود كل أسبوع', 'لا أحد يقرر الاشتراك', 'مهنة واحدة وعمل واحد وشخص يقرر', 'عدة مهن أو فرق، فيلزم أدوار ودعم'],
      say: (n, o, w) => `الأجوبة الإيجابية: ${I(n)} من ${I(6)}. فكرتك: ${o}. السبب: ${w}.` },
    verres: { label: 'المحادثات', fmt: (v) => I(v), jobs: ['إيجاد سجل الجهاز', 'إعادة عرض السعر', 'معرفة من يذهب غداً'], next: ['واصل الاستماع', 'ضيّق على عمل واحد', 'قدّم الخدمة باليد', 'اطلب نعم مكتوبة', 'اكتب النسخة الأولى'],
      say: (v, q, top, g) => `المحادثات: ${I(v)}. ${top}. من يقررون وحدهم: ${I(q.dec)}، و«نعم» المكتوبة: ${I(q.yes)}. الخطوة التالية: ${g}. مثال افتراضي.`,
      top: (names, n) => (names.length > 1 ? `بالتساوي، ${I(n)} لكل منهما: «${names.join('» و«')}»` : `العمل الأكثر ذكراً: «${names[0]}»، وعدده ${I(n)}`) },
  },
};
const lang = (l) => CTRL[l] || CTRL.fr;
export function semaineControls(locale) {
  const t = lang(locale).semaine;
  return { type: 'choice', label: t.label, default: T_DEF, options: TRADES.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const i = TRADES.indexOf(st); return t.say(t.options[i], t.job[i], weekSum(st), weekDays(st), t.pay[i]); } };
}
export function triControls(locale) {
  const t = lang(locale).tri;
  return { type: 'toggles', label: t.label, options: GATES.map((value, i) => ({ value, label: t.options[i], on: GATE_ON.includes(value) })), readout: (st) => { const e = exitOf(st); return t.say(GATES.filter((k) => st[k]).length, t.out[e], t.why[e]); } };
}
export function verresControls(locale) {
  const t = lang(locale).verres;
  return { type: 'range', label: t.label, min: 1, max: VMAX, step: 1, default: V_DEF, format: (v) => t.fmt(v), readout: (v) => { const q = tally(v); const n = Math.max(...q.jobs); return t.say(v, q, t.top(t.jobs.filter((_, j) => q.jobs[j] === n), n), t.next[stage(v)]); } };
}

// ── drawn strings ─────────────────────────────────────────────────────────
export const STRINGS = {
  fr: {
    cover: { eyebrow: 'SaaS et micro SaaS · par métier · 2027', title: ['Idée de SaaS en Algérie :', 'quinze travaux qui reviennent'], titleSize: 60, subtitle: ['Un métier, un travail pénible, une personne qui décide :', 'collecter, trier, tester avant de construire'], list: '100 SaaS ideas' },
    semaine: {
      title: 'Le travail qui revient, la page du carnet, l’écran de la version 1',
      alt: "Sept feuilles de calendrier pendues à une corde, du samedi au vendredi : le nombre de fois où le travail pénible revient. Dessous, la page de carnet d'aujourd'hui et l'unique écran de la version 1. Six métiers : menuisier aluminium (devis refait à partir des mesures), climatisation (machines à entretenir), salle des fêtes (dates et options), import (où est ma marchandise), commerciaux (notes de visite à la voix), chantier (journal du jour). Exemple construit.",
      header: 'Chaque rond rouge est un jour où l’on reprend le même travail',
      names: ['Menuisier aluminium et PVC', 'Climatisation, groupes électrogènes', 'Salle des fêtes et traiteur', 'Agent d’import', 'Commerciaux sur la route', 'Sous-traitant de chantier'],
      jobs: ['Refaire le devis à partir des mesures', 'Savoir quelle machine entretenir, et quand', 'Dire au téléphone si la date est libre', 'Répondre à « où est ma marchandise ? »', 'Noter ce que le client vient de dire', 'Raconter la journée, photos à l’appui'],
      days: ['Sam', 'Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
      total: (s, d) => `${s} fois dans la semaine, ${d} jours sur 7 · exemple construit`,
      today: 'AUJOURD’HUI', tomorrow: 'VERSION 1, UN ÉCRAN',
      pages: [
        ['Villa, 2e étage', '~fenêtre 120 × 110', 'fenêtre 118 × 110 ?', 'porte : remesurer', '~devis envoyé', 'rappeler jeudi'],
        ['Entretiens', 'clinique, 3 splits', '~hôtel : fait en mai ?', 'filtre à changer', 'qui a le numéro ?', 'groupe : 250 h ?'],
        ['Dates d’été', '~12 juillet : option', '12 juillet : acompte ?', '19 : famille de Sétif', '~19 : libre', 'menu ?'],
        ['Clients', 'lot A : au port ?', '~lot B : bateau mardi', 'lot B : jeudi ?', 'il a rappelé 2 fois', 'le papier ?'],
        ['Visites', 'épicerie : 4 cartons', '~retour : 2 abîmés', 'veut un autre format', 'qui a dit ça ?', 'repasser lundi'],
        ['Bloc C', '5 là, 2 absents', '~béton à 9 h', 'béton à 14 h', 'on attend le plan', 'photo : WhatsApp'],
      ],
      screens: [
        { name: 'Une ouverture', rows: [['Photo, l × h, type', 'à contrôler'], ['Devis prêt', 'à envoyer'], ['Accepté', 'feuille d’atelier']], btn: 'Faire le devis' },
        { name: 'Cette semaine', rows: [['Clinique, split 2', 'à faire lundi'], ['Hôtel, groupe', 'fait, photo jointe'], ['École, split 1', 'dans 12 jours']], btn: 'Machine faite' },
        { name: 'Cet été', rows: [['12 juillet', 'option, 3 jours'], ['19 juillet', 'confirmé'], ['26 juillet', 'libre']], btn: 'Poser une option' },
        { name: 'Lot B', rows: [['En mer', 'arrivée : à vérifier'], ['Papiers reçus', '3 sur 4'], ['Client prévenu', 'hier, 10 h']], btn: 'Prévenir le client' },
        { name: 'Après la visite', rows: [['Note vocale', '40 secondes'], ['Commande lue', 'à vérifier'], ['À rappeler', 'lundi']], btn: 'Je valide' },
        { name: 'Aujourd’hui', rows: [['Présents', '5 sur 7'], ['Fait', 'coulage, 3 photos'], ['Bloqué par', 'le plan attendu']], btn: 'Clore la journée' },
      ],
      payers: ['Qui s’abonne : le patron de l’atelier', 'Qui s’abonne : le gérant de l’entreprise', 'Qui s’abonne : le propriétaire de la salle', 'Qui s’abonne : l’agent d’import', 'Qui s’abonne : le directeur commercial', 'Qui s’abonne : le chef d’entreprise'],
      fails: ['Peut échouer : chaque atelier calcule à sa façon et y tient.', 'Peut échouer : le technicien ne note rien si la note prend plus d’une minute.', 'Peut échouer : hors saison, le carnet suffit et l’abonnement s’arrête.', 'Peut échouer : l’état affiché est faux, car personne ne le met à jour.', 'Peut échouer : le commercial croit qu’on le surveille et cesse de parler.', 'Peut échouer : le chantier n’a pas de réseau et le chef écrit le soir, de mémoire.'], cardMax: 74,
      line1: 'Plus les ronds rouges sont nombreux, plus l’abonnement a une raison d’exister.', note: 'Exemple construit : vos ronds se comptent dans un vrai carnet, pendant une semaine.',
    },
    tri: {
      title: 'Une idée, cinq trappes, six bocaux : ce que vous tenez vraiment',
      alt: "Une orange tombe dans un tube à cinq trappes. Première trappe fermée, l'idée sort : un seul client mène au logiciel sur mesure, vos heures mènent au service, un outil qui ne sert pas seul mène à la fonction d'un autre produit, un travail qui ne revient pas chaque semaine ou sans personne qui décide mène à pas encore. Cinq trappes ouvertes : micro SaaS, ou SaaS si plusieurs métiers ou équipes sont concernés. Jugement construit.",
      header: 'La première trappe fermée décide · touchez les six réponses', cardMax: 74,
      gates: [['Le même travail', 'dans vingt entreprises'], ['Le logiciel travaille,', 'pas vos heures'], ['L’outil sert seul'], ['Cela revient', 'chaque semaine'], ['Une personne', 'décide de payer'], ['Plusieurs métiers', 'ou équipes']],
      notes: ['un seul client le demande', 'c’est vous qui travaillez', 'il dépend d’un autre', 'trop rare', 'personne'],
      jars: ['SaaS', 'Micro SaaS', 'Pas encore', 'Fonction', 'Service', 'Sur mesure'],
      cards: [
        ['Un logiciel sur mesure', 'Un client a le problème : construisez-le pour lui, périmètre écrit. C’est un beau projet, pas un abonnement.'],
        ['Un service', 'Vendez-le à l’heure ou au forfait, et gardez l’outil en interne pour travailler plus vite.'],
        ['Une fonction d’un autre produit', 'Proposez-la à l’équipe de ce produit, ou cherchez le travail qui l’entoure.'],
        ['Pas encore : rien ne revient', 'Un travail annuel se paie une fois. Cherchez, dans le même métier, ce qui pèse chaque semaine.'],
        ['Pas encore : personne ne décide', 'Celui qui souffre ne paie pas. Trouvez qui perd du temps ou un client à cause de ce travail.'],
        ['Un micro SaaS', 'Un métier, un travail, un écran : testez-le trois semaines à la main, puis écrivez la version 1.'],
        ['Un SaaS', 'Plusieurs métiers ou équipes : commencez quand même par un seul, et préparez rôles et support.'],
      ],
      line1: 'Aucun bocal n’est mauvais : le modèle change, et ce qu’il faut construire aussi.', note: 'Jugement construit · une idée change de bocal quand une réponse change.',
    },
    verres: {
      title: 'Douze conversations, douze verres, une décision écrite d’avance',
      alt: "Un plateau de douze verres de thé, un par conversation. Vert : la personne décrit un travail et décide seule. Brun : elle décrit un travail mais ne décide pas. Gris : elle parle d'autre chose. Une feuille de menthe : un oui écrit. Dessous, un morceau de sucre par personne pour chacun des trois travaux entendus, les totaux et le prochain geste. Exemple construit avec des installateurs de climatisation.",
      header: 'Exemple construit · douze installateurs de climatisation, un thé chacun', cardMax: 74,
      legend: ['décrit le travail et décide seul', 'décrit le travail, ne décide pas', 'parle d’autre chose', 'a écrit « oui, je commence »'],
      sugarHead: 'Un sucre par personne qui décrit ce travail',
      jobs: ['Retrouver l’historique', 'Refaire le devis', 'Savoir qui passe demain'], boxes: [['conversations', 'tenues'], ['décident', 'seuls'], ['oui écrits']],
      cards: [
        ['Écoutez encore', 'Trop tôt pour conclure. Faites raconter la dernière fois, sans demander un avis sur une application.'],
        ['Resserrez', 'Les récits se dispersent. Choisissez un métier plus étroit, ou un seul des travaux entendus.'],
        ['Rendez le service à la main', 'Un travail se détache. Tenez-le vous-même trois semaines, avec un tableau et un téléphone.'],
        ['Demandez un oui écrit', 'Quelqu’un s’est engagé. Posez la même question aux autres et notez chaque refus.'],
        ['Écrivez la version 1', 'Trois oui écrits pour le même travail : le seuil fixé avant de commencer est atteint.'],
      ],
      line1: 'Les seuils sont écrits avant le premier verre, et ne bougent plus en route.', note: 'Exemple construit · vos seuils dépendent de votre métier.',
    },
  },
  en: {
    cover: { eyebrow: 'SaaS and micro SaaS · by trade · 2027', title: ['SaaS ideas for Algeria:', 'fifteen jobs that keep returning'], titleSize: 60, subtitle: ['One trade, one painful job, one person who decides:', 'collect, sort, test before you build'], list: '100 SaaS ideas' },
    semaine: {
      title: 'The job that returns, the notebook page, the screen of version 1',
      alt: 'Seven calendar leaves pegged on a string, Saturday to Friday: how many times the painful job returns. Below, today’s notebook page and the single screen of version 1. Six trades: aluminium joiner (quote redone from measurements), air conditioning (machines to service), wedding hall (dates and options), import (where are my goods), field sales (visit notes by voice), building site (daily diary). Constructed example.',
      header: 'Each red ring is a day when the same job has to be done again',
      names: ['Aluminium and PVC joiner', 'Air conditioning and generators', 'Wedding hall and caterer', 'Import agent', 'Sales people on the road', 'Building-site subcontractor'],
      jobs: ['Redo the quote from the measurements', 'Know which machine to service, and when', 'Say on the phone whether the date is free', 'Answer “where are my goods?”', 'Note what the customer has just said', 'Write up the day, with photos'],
      days: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      total: (s, d) => `${s} times in the week, ${d} days out of 7 · constructed example`,
      today: 'TODAY', tomorrow: 'VERSION 1, ONE SCREEN',
      pages: [
        ['Villa, 2nd floor', '~window 120 × 110', 'window 118 × 110?', 'door: measure again', '~quote sent', 'call back Thu'],
        ['Servicing', 'clinic, 3 split units', '~hotel: done in May?', 'filter to change', 'who has the number?', 'generator: 250 h?'],
        ['Summer dates', '~12 July: option', '12 July: deposit?', '19: family from Sétif', '~19: free', 'menu?'],
        ['Customers', 'lot A: at the port?', '~lot B: ship Tuesday', 'lot B: Thursday?', 'he called twice', 'the paper?'],
        ['Visits', 'grocer: 4 boxes', '~return: 2 damaged', 'wants another size', 'who said that?', 'back on Monday'],
        ['Block C', '5 here, 2 away', '~concrete at 9', 'concrete at 2 pm', 'drawing missing', 'photo: WhatsApp'],
      ],
      screens: [
        { name: 'One opening', rows: [['Photo, w × h, type', 'to check'], ['Quote ready', 'to send'], ['Accepted', 'workshop sheet']], btn: 'Make the quote' },
        { name: 'This week', rows: [['Clinic, unit 2', 'due Monday'], ['Hotel, generator', 'done, photo added'], ['School, unit 1', 'in 12 days']], btn: 'Machine done' },
        { name: 'This summer', rows: [['12 July', 'option, 3 days'], ['19 July', 'confirmed'], ['26 July', 'free']], btn: 'Place an option' },
        { name: 'Lot B', rows: [['At sea', 'arrival: to check'], ['Papers received', '3 out of 4'], ['Customer told', 'yesterday, 10 am']], btn: 'Tell the customer' },
        { name: 'After the visit', rows: [['Voice note', '40 seconds'], ['Order read', 'to check'], ['Call back', 'Monday']], btn: 'I confirm' },
        { name: 'Today', rows: [['Present', '5 out of 7'], ['Done', 'pouring, 3 photos'], ['Blocked by', 'the drawing']], btn: 'Close the day' },
      ],
      payers: ['Who subscribes: the workshop owner', 'Who subscribes: the company manager', 'Who subscribes: the hall owner', 'Who subscribes: the import agent', 'Who subscribes: the sales director', 'Who subscribes: the company owner'],
      fails: ['May fail: each workshop calculates its own way and wants to keep it.', 'May fail: the technician writes nothing if the note takes more than a minute.', 'May fail: out of season the notebook is enough and the subscription stops.', 'May fail: the status on show is wrong because nobody updates it.', 'May fail: the sales person feels watched and stops talking.', 'May fail: no network on site, so the foreman writes in the evening, from memory.'], cardMax: 74,
      line1: 'The more red rings, the more reason the subscription has to exist.', note: 'Constructed example: count your rings in a real notebook, over one week.',
    },
    tri: {
      title: 'One idea, five hatches, six jars: what you are really holding',
      alt: 'An orange drops down a tube with five hatches. The first closed hatch sends the idea out: a single client leads to custom software, your hours lead to a service, a tool that is of no use alone leads to a feature of another product, a job that does not return weekly or has nobody deciding leads to not yet. Five hatches open: micro SaaS, or SaaS if several trades or teams are concerned. Constructed judgement.',
      header: 'The first closed hatch decides · press the six answers', cardMax: 74,
      gates: [['The same job', 'in twenty companies'], ['The software works,', 'not your hours'], ['Useful on its own'], ['It comes back', 'every week'], ['One person', 'decides to pay'], ['Several trades', 'or teams']],
      notes: ['a single client asks for it', 'you do the work yourself', 'it depends', 'too rare', 'nobody'],
      jars: ['SaaS', 'Micro SaaS', 'Not yet', 'Feature', 'Service', 'Custom'],
      cards: [
        ['Custom software', 'One client has the problem: build it for them, with a written scope. A fine project, not a subscription.'],
        ['A service', 'Sell it by the hour or at a fixed scope, and keep the tool in-house to work faster.'],
        ['A feature of another product', 'Offer it to the team behind that product, or look for the job around it.'],
        ['Not yet: nothing returns', 'A yearly job is paid for once. Look in the same trade for what weighs every week.'],
        ['Not yet: nobody decides', 'The person who suffers does not pay. Find who loses time or a customer over this job.'],
        ['A micro SaaS', 'One trade, one job, one screen: test it by hand for three weeks, then write version 1.'],
        ['A SaaS', 'Several trades or teams: still start with a single one, and prepare roles and support.'],
      ],
      line1: 'No jar is a bad jar: the model changes, and so does what has to be built.', note: 'Constructed judgement · an idea changes jar when one answer changes.',
    },
    verres: {
      title: 'Twelve conversations, twelve glasses, a decision written beforehand',
      alt: 'A tray of twelve tea glasses, one per conversation. Green: the person describes a job and decides alone. Brown: describes a job but does not decide. Grey: talks about something else. A mint leaf: a written yes. Below, one sugar cube per person for each of the three jobs heard, the totals and the next step. Constructed example with air-conditioning installers.',
      header: 'Constructed example · twelve air-conditioning installers, one tea each', cardMax: 74,
      legend: ['describes the job, decides alone', 'describes the job, does not decide', 'talks about something else', 'wrote “yes, I start”'],
      sugarHead: 'One sugar cube per person who describes this job',
      jobs: ['Finding the history', 'Redoing the quote', 'Knowing who goes tomorrow'], boxes: [['conversations', 'held'], ['decide', 'alone'], ['written yeses']],
      cards: [
        ['Keep listening', 'Too early to conclude. Ask about the last time, never for an opinion on an app.'],
        ['Narrow down', 'The stories scatter. Choose a narrower trade, or a single one of the jobs you heard.'],
        ['Do the service by hand', 'One job stands out. Run it yourself for three weeks, with a spreadsheet and a phone.'],
        ['Ask for a written yes', 'Someone has committed. Put the same question to the others and note every refusal.'],
        ['Write version 1', 'Three written yeses for the same job: the threshold set before starting is reached.'],
      ],
      line1: 'The thresholds are written before the first glass and stay as they are.', note: 'Constructed example · your thresholds depend on your trade.',
    },
  },
  ar: {
    cover: { eyebrow: `${I('SaaS')} و${I('micro SaaS')} · حسب المهنة · ${I(2027)}`, title: [`فكرة ${I('SaaS')} في الجزائر:`, 'خمسة عشر عملاً يعود كل أسبوع'], titleSize: 54, subtitle: ['مهنة واحدة وعمل متعب وشخص يقرر:', 'اجمع وافرز وجرّب قبل أن تبني'], list: I('100 SaaS ideas') },
    semaine: {
      title: 'العمل الذي يعود، وصفحة الدفتر، وشاشة النسخة الأولى',
      alt: 'سبع أوراق رزنامة معلقة على حبل من السبت إلى الجمعة: كم مرة يعود العمل المتعب. وتحتها صفحة دفتر اليوم والشاشة الوحيدة للنسخة الأولى. ست مهن: نجار ألمنيوم (عرض سعر يُعاد من القياسات)، وتكييف (أجهزة تُصان)، وقاعة أفراح (تواريخ وحجوزات مؤقتة)، واستيراد (أين بضاعتي)، ومندوبون (ملاحظات صوتية بعد الزيارة)، وورشة بناء (يوميات). مثال افتراضي.',
      header: 'كل دائرة حمراء يوم يُعاد فيه العمل نفسه',
      names: [`نجار ألمنيوم و${I('PVC')}`, 'تكييف ومولّدات كهرباء', 'قاعة أفراح ومموّن حفلات', 'وكيل استيراد', 'مندوبون على الطريق', 'مقاول فرعي في ورشة'],
      jobs: ['إعادة عرض السعر انطلاقاً من القياسات', 'معرفة أي جهاز يُصان ومتى', 'القول في الهاتف هل التاريخ متاح', 'الجواب عن «أين بضاعتي؟»', 'تدوين ما قاله الزبون قبل قليل', 'حكاية اليوم بالصور'],
      days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      total: (s, d) => `مرات في الأسبوع: ${s} · أيام: ${d} من ${I(7)} · مثال افتراضي`,
      today: 'اليوم', tomorrow: 'النسخة الأولى: شاشة واحدة',
      pages: [
        ['فيلا، الطابق الثاني', '~نافذة 110 في 120', 'نافذة 110 في 118؟', 'الباب: يُقاس من جديد', '~عرض السعر أُرسل', 'اتصال الخميس'],
        ['الصيانة', 'عيادة، 3 مكيفات', '~فندق: تمّ في ماي؟', 'مصفاة تُبدَّل', 'من عنده الرقم؟', 'المولّد: كم ساعة؟'],
        ['تواريخ الصيف', '~12 جويلية: مؤقت', '12 جويلية: عربون؟', '19: عائلة من سطيف', '~19: متاح', 'القائمة؟'],
        ['الزبائن', 'الدفعة أ: في الميناء؟', '~الدفعة ب: الثلاثاء', 'الدفعة ب: الخميس؟', 'اتصل مرتين', 'الوثيقة؟'],
        ['الزيارات', 'بقالة: 4 علب', '~مرتجع: 2 تالفة', 'يريد حجماً آخر', 'من قال هذا؟', 'عودة الاثنين'],
        ['العمارة ج', '5 حاضرون، 2 غائبان', '~الخرسانة صباحاً', 'الخرسانة ظهراً', 'ننتظر المخطط', 'الصورة: واتساب'],
      ],
      screens: [
        { name: 'فتحة واحدة', rows: [['صورة وقياس ونوع', 'للمراجعة'], ['عرض السعر جاهز', 'للإرسال'], ['مقبول', 'ورقة الورشة']], btn: 'أنجز عرض السعر' },
        { name: 'هذا الأسبوع', rows: [['العيادة، مكيف 2', 'يوم الاثنين'], ['الفندق، المولّد', 'تمّ، مع صورة'], ['المدرسة، مكيف 1', 'بعد 12 يوماً']], btn: 'تمّ الجهاز' },
        { name: 'هذا الصيف', rows: [['12 جويلية', 'مؤقت، 3 أيام'], ['19 جويلية', 'مؤكد'], ['26 جويلية', 'متاح']], btn: 'حجز مؤقت' },
        { name: 'الدفعة ب', rows: [['في البحر', 'الوصول: يُراجع'], ['الوثائق', '3 من 4'], ['أُخبر الزبون', 'أمس صباحاً']], btn: 'أخبر الزبون' },
        { name: 'بعد الزيارة', rows: [['رسالة صوتية', '40 ثانية'], ['الطلب المقروء', 'للمراجعة'], ['معاودة الاتصال', 'الاثنين']], btn: 'أصادق' },
        { name: 'اليوم', rows: [['الحاضرون', '5 من 7'], ['أُنجز', 'صبّ، 3 صور'], ['متوقف على', 'المخطط']], btn: 'أغلق اليوم' },
      ],
      payers: ['من يشترك: صاحب الورشة', 'من يشترك: مسيّر المؤسسة', 'من يشترك: مالك القاعة', 'من يشترك: وكيل الاستيراد', 'من يشترك: مدير المبيعات', 'من يشترك: صاحب المؤسسة'],
      fails: ['قد تفشل: لكل ورشة طريقة حساب تتمسك بها.', 'قد تفشل: لا يكتب التقني شيئاً إن أخذت الملاحظة أكثر من دقيقة.', 'قد تفشل: خارج الموسم يكفي الدفتر فيتوقف الاشتراك.', 'قد تفشل: الحالة المعروضة خاطئة لأن أحداً لا يحدّثها.', 'قد تفشل: يظن المندوب أنه مراقَب فيتوقف عن الكلام.', 'قد تفشل: لا شبكة في الورشة، فيكتب المسؤول مساءً من الذاكرة.'], cardMax: 72,
      line1: 'كلما كثرت الدوائر الحمراء زاد سبب وجود الاشتراك.', note: 'مثال افتراضي: دوائرك تُعدّ في دفتر حقيقي خلال أسبوع.',
    },
    tri: {
      title: 'فكرة واحدة وخمسة أبواب وستة برطمانات: ماذا في يدك حقاً',
      alt: 'برتقالة تسقط في أنبوب فيه خمسة أبواب. أول باب مغلق يُخرج الفكرة: زبون واحد يعني برنامجاً على المقاس، وساعاتك تعني خدمة، وأداة لا تنفع وحدها تعني ميزة في منتج آخر، وعمل لا يعود كل أسبوع أو لا أحد يقرر فيه يعني ليس بعد. وإذا فُتحت الأبواب الخمسة فهي micro SaaS، أو SaaS إن كانت عدة مهن أو فرق. تقدير افتراضي.',
      header: 'أول باب مغلق يحسم · اضغط الأجوبة الستة', cardMax: 72,
      gates: [['العمل نفسه', 'في عشرين مؤسسة'], ['البرنامج يعمل،', 'لا ساعاتك'], ['ينفع وحده'], ['يعود كل أسبوع'], ['شخص واحد', 'يقرر الدفع'], ['عدة مهن', 'أو عدة فرق']],
      notes: ['زبون واحد فقط يطلبه', 'أنت من يقوم بالعمل', 'تابع لغيره', 'نادر', 'لا أحد'],
      jars: [I('SaaS'), I('micro SaaS'), 'ليس بعد', 'ميزة', 'خدمة', 'على المقاس'],
      cards: [
        ['برنامج على المقاس', 'المشكلة عند زبون واحد: ابنه له بنطاق مكتوب. مشروع جيد، لكنه ليس اشتراكاً.'],
        ['خدمة', 'بِعها بالساعة أو بنطاق محدد، واحتفظ بالأداة داخلياً لتعمل أسرع.'],
        ['ميزة في منتج آخر', 'اعرضها على فريق ذلك المنتج، أو ابحث عن العمل الذي يحيط بها.'],
        ['ليس بعد: لا شيء يعود', 'العمل السنوي يُدفع مرة واحدة. ابحث في المهنة نفسها عما يثقل كل أسبوع.'],
        ['ليس بعد: لا أحد يقرر', 'من يتعب لا يدفع. ابحث عمن يخسر وقتاً أو زبوناً بسبب هذا العمل.'],
        [`مشروع ${I('micro SaaS')}`, 'مهنة وعمل وشاشة: جرّبها ثلاثة أسابيع باليد ثم اكتب النسخة الأولى.'],
        [`مشروع ${I('SaaS')}`, 'عدة مهن أو فرق: ابدأ مع ذلك بواحدة، وحضّر الأدوار والدعم.'],
      ],
      line1: 'لا برطمان سيئ: يتغير النموذج ويتغير معه ما يجب بناؤه.', note: 'تقدير افتراضي · تغيّر الفكرة برطمانها حين يتغير جواب.',
    },
    verres: {
      title: 'اثنتا عشرة محادثة، واثنا عشر كأساً، وقرار مكتوب مسبقاً',
      alt: 'صينية عليها اثنا عشر كأس شاي، كأس لكل محادثة. الأخضر: يصف العمل ويقرر وحده. البني: يصف العمل ولا يقرر. الرمادي: يتكلم عن شيء آخر. ورقة النعناع: نعم مكتوبة. وتحتها قطعة سكر لكل شخص في كل عمل من الأعمال الثلاثة، والمجاميع والخطوة التالية. مثال افتراضي مع مركّبي مكيفات.',
      header: `مثال افتراضي · ${I(12)} من مركّبي المكيفات، شاي لكل واحد`, cardMax: 72,
      legend: ['يصف العمل ويقرر وحده', 'يصف العمل ولا يقرر', 'يتكلم عن شيء آخر', 'كتب «نعم، أبدأ»'],
      sugarHead: 'قطعة سكر لكل شخص يصف هذا العمل',
      jobs: ['إيجاد سجل الجهاز', 'إعادة عرض السعر', 'معرفة من يذهب غداً'], boxes: [['محادثات', 'أُجريت'], ['يقررون', 'وحدهم'], ['نعم مكتوبة']],
      cards: [
        ['واصل الاستماع', 'الوقت مبكر للحكم. اسأل عن آخر مرة، ولا تسأل عن رأي في تطبيق.'],
        ['ضيّق', 'الحكايات متفرقة. اختر مهنة أضيق، أو عملاً واحداً مما سمعت.'],
        ['قدّم الخدمة باليد', 'برز عمل واحد. قم به بنفسك ثلاثة أسابيع بجدول وهاتف.'],
        ['اطلب «نعم» مكتوبة', 'التزم أحدهم. اطرح السؤال نفسه على الآخرين ودوّن كل رفض.'],
        ['اكتب النسخة الأولى', 'ثلاث «نعم» مكتوبة للعمل نفسه: بُلغ الحد المكتوب قبل البداية.'],
      ],
      line1: 'تُكتب الحدود قبل الكأس الأول ولا تتغير في الطريق.', note: 'مثال افتراضي · حدودك تتبع مهنتك.',
    },
  },
};
