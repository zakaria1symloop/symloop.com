// Bespoke animated figures for the 2027 post "maquette application mobile" (forgotten states before the code).
// Screens on paper, a red pencil that finds what breaks, mint for what holds. One order app, constructed.
//  coverArt(): the cover; eight phones in a row, one drawn in full, seven empty days; a red pencil goes from
//              one to the next, rings the forgotten day, and the day gets drawn in mint.
//  jours():    reader-driven choice (data-choice): the same order screen on eight days, twice. On one side as
//              it was drawn, on the other once the question is settled. The pencil ring is drawn on selection.
//  niveaux():  reader-driven range (data-v, 1 to 5): sketch, wireframe, mock-up, prototype, app. The sheet
//              changes; one line is pulled and the threads attached to it tighten: 1, 2, 5, 6, 10 threads.
//  carte():    reader-driven toggles (data-t-*): the screen map. Roles add a lane of screens, "offline" and
//              "Arabic" add a state under the screens concerned. Both totals are counted from LANES, the same
//              data the nodes are drawn from; one text per combination.
// Logical coordinates, mirrored in RTL; phone screens have their own direction (local context). CSS-only
// animation. States switch only when the SVG is inside the page wrapper ("div > svg"); on its own (JPG) it
// keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const PAPER = '#F6F3EC';
const INK = '#1B2530';
const SOFT = '#66727F';
const LEAF = '#12695A';
const MINT = '#7ED9C0';
const PEN = '#FF7A66';
const SLATE = '#5C6B78';
const DEEP = '#10171D';
const RULE = '#E2DCCF';
const BLOCKS = ['#CFE6DF', '#F3DCB5', '#D9D3EE'];
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const path = (c, pts, color, sw = 1.6, extra = '') => `<polyline points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 20, fill: C.fg }) + tx(c, 80, y + 30, t.note, { size: 17, font: 'mono', fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-pen{animation:none !important;stroke-dasharray:none !important}.${P}-t{transition:none !important}}`;

// ── the phone screens ─────────────────────────────────────────────────────
const SW = 412;
const SH = 632;
// a local context: px = physical left edge of the screen, rtl = direction of that screen only
const local = (px, rtl) => ({ rtl: !!rtl, X: (x) => (rtl ? px + SW - x : px + x), RX: (x, w) => (rtl ? px + SW - x - w : px + x), A: (a) => a, dir: rtl ? 'rtl' : 'ltr' });
const box = (k, x, y, w, h, fill, r = 10, stroke = 'none', sw = 1) => rect(k, x, y, w, h, { fill, stroke, sw, r });
const plus = (k, x, y, s, col) => seg(k, x - s, y, x + s, y, col, 3.4) + seg(k, x, y - s, x, y + s, col, 3.4);
const status = (k, y, o = {}) => {
  let s = tx(k, 24, y + 32, I('9:41'), { size: 19, fill: o.ink || INK, weight: 500 });
  [0, 1, 2, 3].forEach((j) => { s += box(k, 296 + j * 11, y + 30 - j * 5, 8, 5 + j * 5, o.off ? '#CFC8BA' : o.ink || INK, 2); });
  if (o.off) s += seg(k, 292, y + 8, 340, y + 36, PEN, 4);
  return s + rect(k, 352, y + 15, 34, 18, { stroke: o.ink || INK, sw: 2, r: 4 }) + box(k, 355, y + 18, 23, 12, o.ink || INK, 2);
};
// the back arrow points towards the start of the line; `wrong` keeps it as drawn for the other direction
const back = (k, y, wrong, col = INK) => path(k, wrong ? [[24, y - 12], [36, y], [24, y + 12]] : [[36, y - 12], [24, y], [36, y + 12]], col, 4);
const cart = (k, y, n, col = INK) => path(k, [[346, y - 14], [354, y - 14], [361, y + 6], [383, y + 6], [389, y - 8], [357, y - 8]], col, 3) + circle(k, 364, y + 14, 4, { fill: col }) + circle(k, 380, y + 14, 4, { fill: col }) + (n ? circle(k, 391, y - 16, 12, { fill: LEAF }) + tx(k, 391, y - 10, num(k, n), { size: 17, fill: '#fff', anchor: 'middle', weight: 500 }) : '');
const cta = (k, y, h, label, o = {}) => box(k, 16, y, 380, h, o.fill || LEAF, 14, o.stroke || 'none', 2) + tx(k, 206, y + h / 2 + (o.size || 27) * 0.35, label, { size: o.size || 27, fill: o.ink || '#fff', anchor: 'middle', weight: 500 });
const bar = (k, S, o = {}) => back(k, 80, o.wrong, o.ink) + tx(k, 56, 89, S.title, { size: 27, fill: o.ink || INK, weight: 500 }) + cart(k, 80, o.n, o.ink);
const row = (k, y, name, qty, j, o = {}) => box(k, 16, y, 380, 96, o.card || '#fff', 14, o.edge || RULE, o.edge ? 2.5 : 1.5) + box(k, 28, y + 16, 64, 64, o.pale ? '#EFEBE2' : BLOCKS[j], 10) + tx(k, 106, y + 44, name, { size: 24, fill: o.ink || INK, weight: 500 }) + tx(k, 106, y + 76, qty, { size: 20, fill: o.soft || SOFT, weight: o.strong ? 500 : 300 }) + box(k, 336, y + 24, 48, 48, o.plusFill || '#E5F1ED', 12) + plus(k, 360, y + 48, 9, o.plusInk || LEAF);
const bg = (px, y, fill = PAPER) => `<rect x="${f1(px)}" y="${f1(y)}" width="${SW}" height="${SH}" fill="${fill}"/>`;

// every screen is drawn from y = 0; the caller translates it
function ideal(px, rtl, S) {
  const k = local(px, rtl);
  return bg(px, 0) + status(k, 0) + bar(k, S, { n: 3 }) + tx(k, 20, 142, S.hello, { size: 23, fill: LEAF, weight: 500 }) + S.items.map(([n, q], j) => row(k, 160 + j * 106, n, q, j)).join('') + tx(k, 20, 508, S.count, { size: 21, fill: SOFT }) + cta(k, 528, 66, S.order);
}

export const DAYS = ['ideal', 'reseau', 'arabe', 'nom', 'lettres', 'vide', 'refus', 'soleil'];
const D_DEF = 'reseau';

const glare = (px, P, a = 1) => `<g style="animation:${P}-gl 6s ease-in-out infinite"><polygon points="${f1(px + 60)},0 ${f1(px + 330)},0 ${f1(px + 200)},${SH} ${f1(px - 70)},${SH}" fill="rgba(255,251,230,${0.55 * a})"/><polygon points="${f1(px + 350)},0 ${f1(px + 400)},0 ${f1(px + 270)},${SH} ${f1(px + 220)},${SH}" fill="rgba(255,251,230,${0.4 * a})"/></g>`;

function drawn(day, px, rtl, S, P) {
  const k = local(px, rtl);
  const A = S.ar;
  switch (day) {
    case 'ideal': return ideal(px, rtl, S);
    case 'reseau': return bg(px, 0) + status(k, 0, { off: true }) + bar(k, S) + `<circle cx="${f1(px + 206)}" cy="304" r="46" fill="none" stroke="${RULE}" stroke-width="11"/><g style="animation:${P}-sp 1.2s linear infinite;transform-origin:${f1(px + 206)}px 304px"><path d="M ${f1(px + 206)} 258 A 46 46 0 0 1 ${f1(px + 252)} 304" fill="none" stroke="${SOFT}" stroke-width="11" stroke-linecap="round"/></g>` + cta(k, 528, 66, S.order, { fill: '#D8D2C6', ink: '#8C8577' });
    case 'arabe': { // fr/en: Arabic words poured into the left-to-right screen. ar: mixed lines left to themselves.
      return bg(px, 0) + status(k, 0) + back(k, 80, rtl) + tx(k, 56, 89, A.title, { size: 27, fill: INK, weight: 500 }) + cart(k, 80, 3) + tx(k, 20, 142, A.hello, { size: 23, fill: LEAF, weight: 500 }) + A.raw.map(([n, q], j) => row(k, 160 + j * 106, n, q, j)).join('') + tx(k, 20, 508, A.rawCount, { size: 21, fill: SOFT }) + cta(k, 528, 66, A.order);
    }
    case 'nom': return bg(px, 0) + status(k, 0) + bar(k, S, { n: 3 }) + tx(k, 20, 142, S.longHello, { size: 23, fill: LEAF, weight: 500 }) + [0, 1, 2].map((j) => row(k, 160 + j * 106, S.cut, S.longQty[j], j)).join('') + tx(k, 20, 508, S.count, { size: 21, fill: SOFT }) + cta(k, 528, 66, S.order);
    case 'lettres': return bg(px, 0) + status(k, 0) + back(k, 80) + tx(k, 56, 96, S.title, { size: 48, fill: INK, weight: 500 }) + cart(k, 80, 3) + tx(k, 20, 148, S.hello, { size: 42, fill: LEAF, weight: 500 }) + S.items.map(([n, q], j) => { const y = 160 + j * 106; return box(k, 16, y, 380, 96, '#fff', 14, RULE, 1.5) + box(k, 28, y + 16, 64, 64, BLOCKS[j], 10) + box(k, 336, y + 24, 48, 48, '#E5F1ED', 12) + plus(k, 360, y + 48, 9, LEAF) + tx(k, 106, y + 52, n, { size: 44, fill: INK, weight: 500 }) + tx(k, 106, y + 92, q, { size: 38, fill: SOFT }); }).join('') + tx(k, 20, 516, S.count, { size: 40, fill: SOFT }) + cta(k, 528, 66, S.orderLong, { size: 52 });
    case 'vide': return bg(px, 0) + status(k, 0) + bar(k, S) + tx(k, 20, 142, S.hello, { size: 23, fill: LEAF, weight: 500 }) + box(k, 16, 160, 380, 308, '#fff', 14, RULE, 1.5) + tx(k, 20, 508, S.zero, { size: 21, fill: SOFT }) + cta(k, 528, 66, S.order, { fill: '#D8D2C6', ink: '#8C8577' });
    case 'refus': return bg(px, 0) + status(k, 0) + back(k, 80) + tx(k, 56, 89, S.scan, { size: 27, fill: INK, weight: 500 }) + box(k, 16, 130, 380, 372, '#0C0F12', 14) + [[60, 180, 1, 1], [352, 180, -1, 1], [60, 452, 1, -1], [352, 452, -1, -1]].map(([x, y, a, b]) => path(k, [[x + 34 * a, y], [x, y], [x, y + 34 * b]], '#4B555F', 4)).join('') + `<g style="animation:${P}-sl 2.6s ease-in-out infinite">${seg(k, 76, 220, 336, 220, '#4B555F', 3)}</g>` + cta(k, 528, 66, S.scanBtn, { fill: '#D8D2C6', ink: '#8C8577' });
    default: { // soleil
      const g = '#B9B2A4';
      return bg(px, 0, '#FBF8F0') + status(k, 0, { ink: '#C9C2B4' }) + bar(k, S, { n: 0, ink: g }) + tx(k, 20, 142, S.hello, { size: 23, fill: '#B8D3CB' }) + S.items.map(([n, q], j) => row(k, 160 + j * 106, n, q, j, { ink: g, soft: '#D2CCBF', pale: true, plusFill: '#F3F1E9', plusInk: '#C3DAD3' })).join('') + tx(k, 20, 508, S.count, { size: 21, fill: '#D2CCBF' }) + cta(k, 528, 66, S.order, { fill: '#CBE2DB', ink: '#F3FAF7' }) + glare(px, P);
    }
  }
}

function solved(day, px, rtl, S, P) {
  const k = local(px, rtl);
  const A = S.ar;
  switch (day) {
    case 'ideal': return ideal(px, rtl, S);
    case 'reseau': return bg(px, 0) + status(k, 0, { off: true }) + bar(k, S, { n: 3 }) + box(k, 16, 112, 380, 46, '#FBE7C2', 10) + tx(k, 32, 143, S.offline, { size: 21, fill: '#6A4A08', weight: 500 }) + S.items.slice(0, 2).map(([n, q], j) => row(k, 170 + j * 106, n, q, j)).join('') + box(k, 16, 388, 380, 120, '#fff', 14, LEAF, 2.5) + `<g style="animation:${P}-pu 1.8s ease-in-out infinite">${circle(k, 46, 424, 11, { fill: '#E0A12B' })}</g>` + tx(k, 70, 432, S.waiting[0], { size: 23, fill: INK, weight: 500 }) + tx(k, 32, 478, S.waiting[1], { size: 20, fill: SOFT }) + cta(k, 528, 66, S.keep);
    case 'arabe': { const r = local(px, true); return bg(px, 0) + status(r, 0) + back(r, 80) + tx(r, 56, 89, A.title, { size: 27, fill: INK, weight: 500 }) + cart(r, 80, 3) + tx(r, 20, 142, A.hello, { size: 23, fill: LEAF, weight: 500 }) + A.items.map(([n, q], j) => row(r, 160 + j * 106, n, q, j)).join('') + tx(r, 20, 508, A.count, { size: 21, fill: SOFT }) + cta(r, 528, 66, A.order); }
    case 'nom': return bg(px, 0) + status(k, 0) + bar(k, S, { n: 3 }) + S.helloTwo.map((l, j) => tx(k, 20, 134 + j * 27, l, { size: 21, fill: LEAF, weight: 500 })).join('') + S.clear.map(([a, b], j) => row(k, 178 + j * 104, a, b, j)).join('') + tx(k, 20, 512, S.count, { size: 21, fill: SOFT }) + cta(k, 528, 66, S.order);
    case 'lettres': return bg(px, 0) + status(k, 0) + back(k, 80) + tx(k, 56, 94, S.titleShort, { size: 42, fill: INK, weight: 500 }) + S.items.slice(0, 2).map(([n, q], j) => { const y = 124 + j * 186; return box(k, 16, y, 380, 172, '#fff', 14, RULE, 1.5) + tx(k, 32, y + 62, n, { size: 44, fill: INK, weight: 500 }) + tx(k, 32, y + 132, q, { size: 38, fill: SOFT }) + box(k, 308, y + 86, 72, 72, '#E5F1ED', 14) + plus(k, 344, y + 122, 15, LEAF); }).join('') + cta(k, 506, 104, S.order, { size: 46 });
    case 'vide': return bg(px, 0) + status(k, 0) + bar(k, S) + tx(k, 20, 142, S.hello, { size: 23, fill: LEAF, weight: 500 }) + `<g style="animation:${P}-fl 3s ease-in-out infinite">` + path(k, [[146, 236], [170, 190], [242, 190], [266, 236]], LEAF, 4) + path(k, [[146, 236], [146, 286], [266, 286], [266, 236], [230, 236], [222, 254], [190, 254], [182, 236], [146, 236]], LEAF, 4) + '</g>' + S.emptyLines.map((l, j) => tx(k, 206, 342 + j * 34, l, { size: j ? 22 : 26, fill: j ? SOFT : INK, anchor: 'middle', weight: j ? 300 : 500 })).join('') + cta(k, 432, 66, S.usual) + cta(k, 514, 66, S.browse, { fill: PAPER, stroke: LEAF, ink: LEAF });
    case 'refus': return bg(px, 0) + status(k, 0) + back(k, 80) + tx(k, 56, 89, S.typeTitle, { size: 27, fill: INK, weight: 500 }) + box(k, 16, 120, 380, 74, '#fff', 14, LEAF, 2.5) + `<text x="${f1(px + 206)}" y="168" style="font-family:var(--font-jetbrains-mono), Consolas, monospace;font-size:32px;font-weight:500" fill="${INK}" text-anchor="middle">6 1 3 0</text><g style="animation:${P}-pu 1.1s steps(2) infinite"><line x1="${f1(px + 288)}" y1="138" x2="${f1(px + 288)}" y2="176" stroke="${LEAF}" stroke-width="3"/></g>` + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, j) => { const x = px + 16 + (j % 3) * 130; const y = 212 + Math.floor(j / 3) * 76; return `<rect x="${f1(x)}" y="${y}" width="120" height="66" rx="12" fill="#fff" stroke="${RULE}" stroke-width="1.5"/>` + `<text x="${f1(x + 60)}" y="${y + 43}" style="font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:28px" fill="${INK}" text-anchor="middle">${n}</text>`; }).join('') + cta(k, 448, 66, S.add) + tx(k, 206, 560, S.settings, { size: 21, fill: LEAF, anchor: 'middle', weight: 500 }) + seg(k, 90, 572, 322, 572, LEAF, 1.6);
    default: return bg(px, 0, '#FFFFFF') + status(k, 0, { ink: '#000' }) + bar(k, S, { n: 3, ink: '#000' }) + tx(k, 20, 142, S.hello, { size: 24, fill: '#063B31', weight: 500 }) + S.items.map(([n, q], j) => row(k, 160 + j * 106, n, q, j, { ink: '#000', soft: '#22303B', strong: true, edge: '#22303B', plusFill: '#063B31', plusInk: '#fff' })).join('') + tx(k, 20, 508, S.count, { size: 22, fill: '#22303B', weight: 500 }) + cta(k, 520, 80, S.order, { fill: '#063B31', size: 32 }) + glare(px, P, 0.5);
  }
}

// pencil rings on the drawn side, in screen coordinates (cx, cy, rx, ry), logical for that screen
const RINGS = { ideal: [], reseau: [[206, 304, 92, 78]], arabe: [[28, 80, 22, 26], [176, 208, 92, 46]], nom: [[336, 130, 66, 30], [196, 196, 108, 22], [196, 302, 108, 22]], lettres: [[330, 208, 76, 54], [206, 561, 194, 40]], vide: [[206, 314, 168, 126]], refus: [[206, 316, 160, 120]], soleil: [[180, 208, 160, 48], [206, 561, 180, 42]] };
const ring = (k, P, [x, y, rx, ry]) => { const cx = k.X(x); return `<path class="${P}-pen" pathLength="1" d="M ${f1(cx - rx)} ${f1(y + 4)} C ${f1(cx - rx - 4)} ${f1(y - ry * 1.25)} ${f1(cx + rx + 6)} ${f1(y - ry * 1.3)} ${f1(cx + rx)} ${f1(y)} C ${f1(cx + rx - 4)} ${f1(y + ry * 1.35)} ${f1(cx - rx + 8)} ${f1(y + ry * 1.3)} ${f1(cx - rx - 6)} ${f1(y - 10)}" fill="none" stroke="${PEN}" stroke-width="5" stroke-linecap="round"/>`; };

// a small sign per day, in physical coordinates
function sign(day, x, y, s, col) {
  const l = (a, b, d, e, w = 4) => `<line x1="${f1(x + a * s)}" y1="${f1(y + b * s)}" x2="${f1(x + d * s)}" y2="${f1(y + e * s)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const p = (d, w = 4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const at = (a, b) => `${f1(x + a * s)} ${f1(y + b * s)}`;
  const word = (w, size, dy) => `<text x="${f1(x)}" y="${f1(y + dy * s)}" style="font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:${f1(size * s)}px;font-weight:500" fill="${col}" text-anchor="middle">${w}</text>`;
  switch (day) {
    case 'ideal': return p(`M ${at(-0.5, 0.05)} L ${at(-0.12, 0.42)} L ${at(0.55, -0.4)}`, 5);
    case 'reseau': return p(`M ${at(-0.55, -0.15)} Q ${at(0, -0.65)} ${at(0.55, -0.15)}`) + p(`M ${at(-0.3, 0.12)} Q ${at(0, -0.15)} ${at(0.3, 0.12)}`) + `<circle cx="${f1(x)}" cy="${f1(y + 0.38 * s)}" r="${f1(0.09 * s)}" fill="${col}"/>` + l(-0.5, 0.5, 0.5, -0.6, 4);
    case 'arabe': return word('ع', 1.1, 0.3);
    case 'nom': return l(-0.62, -0.18, 0.62, -0.18) + l(-0.62, 0.16, 0.1, 0.16) + [0.32, 0.46, 0.6].map((a) => `<circle cx="${f1(x + a * s)}" cy="${f1(y + 0.16 * s)}" r="3" fill="${col}"/>`).join('');
    case 'lettres': return word('Aa', 0.95, 0.32);
    case 'vide': return `<rect x="${f1(x - 0.45 * s)}" y="${f1(y - 0.45 * s)}" width="${f1(0.9 * s)}" height="${f1(0.9 * s)}" rx="6" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="9 8"/>`;
    case 'refus': return p(`M ${at(-0.55, -0.22)} L ${at(-0.22, -0.22)} L ${at(-0.12, -0.4)} L ${at(0.12, -0.4)} L ${at(0.22, -0.22)} L ${at(0.55, -0.22)} L ${at(0.55, 0.4)} L ${at(-0.55, 0.4)} Z`) + `<circle cx="${f1(x)}" cy="${f1(y + 0.08 * s)}" r="${f1(0.2 * s)}" fill="none" stroke="${col}" stroke-width="4"/>` + l(-0.6, 0.6, 0.6, -0.6);
    default: return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.26 * s)}" fill="none" stroke="${col}" stroke-width="4"/>` + Array.from({ length: 8 }, (_, j) => { const a = (j * Math.PI) / 4; return l(Math.cos(a) * 0.42, Math.sin(a) * 0.42, Math.cos(a) * 0.62, Math.sin(a) * 0.62); }).join('');
  }
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'mqc'; const css = []; const H = 670; const sg = rtl ? -1 : 1; const N = DAYS.length; const T = 16;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 288, t.subtitle, 104, 1, 25, { size: 18, fill: C.fg55 });
  const X = (i) => 80 + i * 132; const Y = 348; const PW = 110; const PH = 206;
  css.push(`@keyframes ${P}-m{0%,3%{opacity:0}6%,92%{opacity:1}98%,100%{opacity:0}}`);
  const stops = [];
  for (let i = 1; i < N; i += 1) { const a = (i - 1) * 12.5 + 0.5; stops.push(`${f1(a)}%,${f1(a + 8)}%{transform:translateX(${f1((i - 1) * 132 * sg)}px)}`); }
  css.push(`@keyframes ${P}-go{${stops.join('')}100%{transform:translateX(0px)}}@keyframes ${P}-wr{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}`);
  for (let i = 0; i < N; i += 1) {
    const x = X(i); const cx = c.X(x + PW / 2);
    s += rect(c, x, Y, PW, PH, { fill: i ? DEEP : PAPER, stroke: i ? SLATE : MINT, sw: i ? 2 : 4, r: 18, dash: i ? '6 7' : '' });
    if (!i) {
      s += rect(c, x + 12, Y + 18, 60, 10, { fill: INK, stroke: 'none', r: 5 }) + [0, 1, 2].map((j) => rect(c, x + 12, Y + 44 + j * 38, PW - 24, 30, { fill: '#fff', stroke: RULE, r: 6 }) + rect(c, x + 18, Y + 50 + j * 38, 18, 18, { fill: BLOCKS[j], stroke: 'none', r: 4 }) + rect(c, x + 42, Y + 56 + j * 38, 38, 7, { fill: SOFT, stroke: 'none', r: 3 })).join('') + rect(c, x + 12, Y + 164, PW - 24, 26, { fill: LEAF, stroke: 'none', r: 8 });
    } else {
      s += sign(DAYS[i], cx, Y + PH / 2, 62, SLATE);
      s += `<g style="animation:${P}-m ${T}s linear ${f1((i - 1) * 2)}s infinite" opacity="${i <= 4 ? 1 : 0}">` + rect(c, x, Y, PW, PH, { fill: '#0F2B26', stroke: MINT, sw: 3, r: 18 }) + sign(DAYS[i], cx, Y + PH / 2, 62, MINT) + `<path d="M ${f1(cx - 45)} ${Y + 104} C ${f1(cx - 50)} ${Y + 18} ${f1(cx + 54)} ${Y + 20} ${f1(cx + 45)} ${Y + 102} C ${f1(cx + 42)} ${Y + 186} ${f1(cx - 44)} ${Y + 182} ${f1(cx - 49)} ${Y + 92}" fill="none" stroke="${PEN}" stroke-width="4" stroke-linecap="round"/></g>`;
    }
    s += tx(c, x + PW / 2, Y + PH + 46, t.days[i], { size: 17, fill: i ? C.fg70 : MINT, anchor: 'middle' });
  }
  // the pencil: physical shape, carried by a translate
  const qx = c.X(X(1) + PW / 2 + 40); const qy = Y + 40;
  s += `<g style="animation:${P}-go ${T}s ease-in-out infinite"><g transform="translate(${f1(qx)} ${qy})"><g style="animation:${P}-wr .9s ease-in-out infinite"><polygon points="0,0 ${10 * sg},-26 ${26 * sg},-10" fill="#E9C9A0"/><polygon points="0,0 ${4 * sg},-11 ${11 * sg},-4" fill="${PEN}"/><polygon points="${10 * sg},-26 ${64 * sg},-80 ${80 * sg},-64 ${26 * sg},-10" fill="${PEN}"/><polygon points="${64 * sg},-80 ${74 * sg},-90 ${90 * sg},-74 ${80 * sg},-64" fill="${C.fg70}"/></g></g></g>`;
  s += text(c, 80, 648, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. one screen, eight days, drawn twice ────────────────────────────────
export function jours(t, rtl, st = D_DEF) {
  const c = ctx(rtl); const P = 'mqj'; const css = []; const H = 1150; const PY = 178; const PX = [80, 680];
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-l{opacity:0}@keyframes ${P}-sp{to{transform:rotate(360deg)}}@keyframes ${P}-pu{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-sl{0%,100%{transform:translateY(0px)}50%{transform:translateY(190px)}}@keyframes ${P}-fl{0%,100%{transform:translateY(0px)}50%{transform:translateY(-9px)}}@keyframes ${P}-gl{0%,100%{transform:translateX(-34px)}50%{transform:translateX(44px)}}@keyframes ${P}-dr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes ${P}-go{to{stroke-dashoffset:-30}}`);
  const px = PX.map((x) => c.RX(x + 14, SW));
  s += `<defs>${px.map((x, i) => `<clipPath id="${P}-c${i}"><rect x="${f1(x)}" y="0" width="${SW}" height="${SH}" rx="34"/></clipPath>`).join('')}</defs>`;
  [0, 1].forEach((m) => { const x = PX[m]; s += tx(c, x + 220, 158, t.sides[m], { size: 24, fill: m ? MINT : PEN, anchor: 'middle', weight: 500 }) + rect(c, x, PY, 440, 660, { fill: '#0B0E11', stroke: m ? MINT : SLATE, sw: 4, r: 48 }); });
  // between the phones: the day
  s += path(c, [[534, 520], [664, 520]], MINT, 3, ` stroke-dasharray="4 11" style="animation:${P}-go 1.6s linear infinite"`) + path(c, [[652, 508], [667, 520], [652, 532]], MINT, 4) + `<circle cx="600" cy="420" r="60" fill="${DEEP}" stroke="${SLATE}" stroke-width="2.5"/>`;
  DAYS.forEach((d, i) => {
    css.push(`[data-choice="${d}"] svg .${P}-l-${d}{opacity:1}[data-choice="${d}"] svg .${P}-l-${d} .${P}-pen{stroke-dasharray:1;animation:${P}-dr 1.1s ease-out .35s both}`);
    s += `<g class="${P}-t ${P}-l ${P}-l-${d}" opacity="${d === st ? 1 : 0}">`;
    s += [0, 1].map((m) => `<g transform="translate(0 ${PY + 14})"><g clip-path="url(#${P}-c${m})">${(m ? solved : drawn)(d, px[m], rtl, t.screen, P)}</g>${m ? '' : RINGS[d].map((r) => ring(local(px[0], rtl), P, r)).join('')}</g>`).join('');
    s += sign(d, 600, 420, 62, d === 'ideal' ? C.accent : PEN) + wrap(t.days[i], 11).slice(0, 2).map((l, j) => tx(c, 600, 578 + j * 32, l, { size: 26, font: 'serif', fill: C.fg, anchor: 'middle' })).join('');
    s += [0, 1].map((m) => { const x = 80 + m * 540; const col = m ? MINT : PEN; return rect(c, x, 866, 500, 192, { fill: DEEP, stroke: col, sw: 2, r: 12 }) + tx(c, x + 24, 906, t.heads[m], { size: 20, fill: col, weight: 500 }) + lines(c, x + 24, 946, t.cards[i][m], t.cardMax, 4, 32, { size: 24, fill: C.fg }); }).join('');
    s += '</g>';
  });
  s += footer(c, t, 1100);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. five levels, and the threads attached to one line ──────────────────
export const LEVELS = 5;
const V_DEF = 3;
// level from which each of the ten things is attached to the line that changes
export const THREADS = [1, 2, 3, 3, 3, 4, 5, 5, 5, 5];
export const threadCount = (v) => THREADS.filter((x) => x <= v).length;

export function niveaux(t, rtl, v = V_DEF) {
  const c = ctx(rtl); const P = 'mqn'; const css = []; const H = 1120; const K = 0.8; const SY = 244; const SX = 92;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-wo{0%,100%{transform:translateY(0px)}25%{transform:translateY(-3px)}75%{transform:translateY(3px)}}@keyframes ${P}-go{to{stroke-dashoffset:-32}}@keyframes ${P}-tap{0%,55%,100%{transform:scale(1);opacity:.5}20%{transform:scale(1.35);opacity:1}}@keyframes ${P}-pop{0%,18%{transform:translateY(190px)}30%,80%{transform:translateY(0px)}94%,100%{transform:translateY(190px)}}@keyframes ${P}-dn{0%,12%{transform:translateY(-110px)}24%,82%{transform:translateY(0px)}94%,100%{transform:translateY(-110px)}}`);
  for (let n = 1; n <= LEVELS; n += 1) {
    const q = `[data-v="${n}"] svg`;
    css.push(`${q} .${P}-l${n}{opacity:1}`);
    const on = THREADS.map((x, i) => (x <= n ? `${q} .${P}-th${i}` : '')).filter(Boolean);
    css.push(`${on.join(',')}{opacity:1}`);
  }
  // five steps
  for (let n = 1; n <= LEVELS; n += 1) {
    const x = 80 + (n - 1) * 210;
    s += rect(c, x, 128, 200, 62, { fill: DEEP, stroke: SLATE, sw: 2, r: 8 }) + tx(c, x + 100, 167, t.levels[n - 1], { size: 23, fill: C.fg55, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-x ${P}-l${n}" opacity="${v === n ? 1 : 0}">` + rect(c, x, 128, 200, 62, { fill: C.accent, stroke: 'none', r: 8 }) + tx(c, x + 100, 167, t.levels[n - 1], { size: 23, fill: '#1a1206', anchor: 'middle', weight: 500 }) + '</g>';
  }
  // the sheet
  const px = c.RX(SX, SW * K); const inner = (g) => `<g transform="translate(${f1(px)} ${SY}) scale(${K})">${g}</g>`;
  const k = local(0, rtl); const S = t.screen;
  s += `<defs><clipPath id="${P}-c"><rect x="0" y="0" width="${SW}" height="${SH}" rx="20"/></clipPath></defs>`;
  const hour = (fill, ink, stroke) => box(k, 16, 478, 380, 44, fill, 10, stroke, 3) + tx(k, 32, 508, t.hour, { size: 24, fill: ink, weight: 500 });
  const wob = (pts, col = '#3B4650', w = 3.4) => path(k, pts, col, w);
  const scrib = (x, y, n, w) => { const p = []; for (let j = 0; j <= n; j += 1) p.push([x + (j * w) / n, y + (j % 2 ? -6 : 6)]); return wob(p, '#6C7781', 3); };
  const sheets = [
    // 1 pencil
    bg(0, 0, '#F3ECDA') + wob([[22, 30], [394, 26], [390, 606], [18, 602], [22, 30]]) + wob([[54, 58], [40, 70], [54, 82]]) + scrib(76, 72, 12, 180) + [0, 1, 2].map((j) => wob([[38, 124 + j * 112], [372, 120 + j * 112], [376, 214 + j * 112], [36, 216 + j * 112], [38, 124 + j * 112]]) + wob([[58, 144 + j * 112], [114, 142 + j * 112], [116, 194 + j * 112], [56, 196 + j * 112], [58, 144 + j * 112]]) + scrib(140, 170 + j * 112, 11, 150) + wob([[326, 168 + j * 112], [350, 168 + j * 112]]) + wob([[338, 156 + j * 112], [338, 180 + j * 112]])).join('') + wob([[40, 476], [372, 470], [370, 520], [38, 522], [40, 476]], PEN, 4.5) + tx(k, 56, 506, t.hour, { size: 24, fill: '#C0402C', weight: 500 }) + wob([[60, 544], [350, 540], [356, 588], [56, 590], [60, 544]], '#3B4650', 5) + scrib(130, 566, 11, 150),
    // 2 grey frames
    bg(0, 0, '#ECEEF0') + box(k, 16, 24, 380, 60, '#fff', 4, '#9AA5AF', 2) + tx(k, 34, 64, t.wire[0], { size: 24, fill: '#3B4650', weight: 500 }) + [0, 1, 2].map((j) => box(k, 16, 104 + j * 120, 380, 106, '#fff', 4, '#9AA5AF', 2) + box(k, 30, 121 + j * 120, 72, 72, '#E1E5E9', 2, '#9AA5AF', 1.5) + seg(k, 30, 121 + j * 120, 102, 193 + j * 120, '#9AA5AF', 1.5) + seg(k, 102, 121 + j * 120, 30, 193 + j * 120, '#9AA5AF', 1.5) + tx(k, 122, 152 + j * 120, t.wire[1], { size: 23, fill: '#3B4650' }) + box(k, 122, 170 + j * 120, 120, 14, '#CBD2D8', 3) + box(k, 336, 132 + j * 120, 48, 48, '#E1E5E9', 4, '#9AA5AF', 1.5)).join('') + hour('#FFE9E4', '#B23A27', PEN) + box(k, 16, 538, 380, 66, '#8A96A1', 4) + tx(k, 206, 579, t.wire[2], { size: 25, fill: '#fff', anchor: 'middle' }),
    // 3 the drawn screen
    bg(0, 0) + status(k, 0) + bar(k, S, { n: 3 }) + S.items.map(([n, q], j) => row(k, 118 + j * 116, n, q, j)).join('') + hour('#FFE9E4', '#B23A27', PEN) + cta(k, 540, 66, S.order),
  ];
  const cxp = k.X(206);
  sheets.push(sheets[2] + `<g style="animation:${P}-tap 4.8s ease-in-out infinite;transform-origin:${f1(cxp)}px 573px"><circle cx="${f1(cxp)}" cy="573" r="40" fill="rgba(242,181,68,.45)" stroke="${C.accent}" stroke-width="5"/></g><g style="animation:${P}-pop 4.8s ease-in-out infinite">` + box(k, 0, 452, 412, 180, '#fff', 26, LEAF, 4) + circle(k, 62, 540, 30, { fill: LEAF }) + path(k, [[48, 540], [59, 552], [78, 528]], '#fff', 5) + t.sent.map((l, j) => tx(k, 112, 530 + j * 36, l, { size: j ? 23 : 28, fill: j ? SOFT : INK, weight: j ? 300 : 500 })).join('') + '</g>');
  sheets.push(sheets[2] + `<g style="animation:${P}-dn 5.6s ease-in-out infinite">` + box(k, 12, 10, 388, 84, INK, 18) + circle(k, 52, 52, 20, { fill: MINT }) + path(k, [[42, 52], [50, 60], [63, 44]], INK, 4) + tx(k, 88, 45, t.notif[0], { size: 23, fill: '#fff', weight: 500 }) + tx(k, 88, 76, t.notif[1], { size: 20, fill: '#BFD2CC' }) + '</g>');
  sheets.forEach((g, i) => {
    const n = i + 1;
    s += `<g class="${P}-t ${P}-x ${P}-l${n}" opacity="${v === n ? 1 : 0}">` + inner(`<g clip-path="url(#${P}-c)">${g}</g>`) + rect(c, SX - (n === 5 ? 10 : 2), SY - (n === 5 ? 10 : 2), SW * K + (n === 5 ? 20 : 4), SH * K + (n === 5 ? 20 : 4), { stroke: n === 5 ? MINT : SLATE, sw: n === 5 ? 6 : 3, r: n === 5 ? 28 : 18 });
    s += tx(c, SX + (SW * K) / 2, SY + SH * K + 46, t.materials[i], { size: 22, fill: C.fg70, anchor: 'middle' }) + '</g>';
  });
  // the threads: from the changed line to what it is attached to
  const ax = SX + SW * K + 8; const ay = SY + 500 * K; const CY = (i) => 236 + i * 56;
  THREADS.forEach((x, i) => {
    const on = x <= v; const y = CY(i) + 23; const d = `M ${f1(c.X(ax))} ${f1(ay)} C ${f1(c.X(ax + 150))} ${f1(ay)} ${f1(c.X(ax + 110))} ${y} ${f1(c.X(680))} ${y}`;
    s += rect(c, 680, CY(i), 440, 46, { fill: DEEP, stroke: '#2B3640', sw: 1.5, r: 23, dash: '4 6' }) + tx(c, 722, CY(i) + 31, t.things[i], { size: 22, fill: '#75838F' });
    s += `<g class="${P}-t ${P}-x ${P}-th${i}" opacity="${on ? 1 : 0}"><path d="${d}" fill="none" stroke="${PEN}" stroke-width="2.6"/><path d="${d}" fill="none" stroke="#FFD9D1" stroke-width="3" stroke-dasharray="4 28" style="animation:${P}-go 1.5s linear infinite"/><g style="animation:${P}-wo ${f1(0.8 + (i % 3) * 0.16)}s ease-in-out infinite">` + rect(c, 680, CY(i), 440, 46, { fill: '#3A1A14', stroke: PEN, sw: 2.2, r: 23 }) + circle(c, 702, CY(i) + 23, 7, { fill: PEN }) + tx(c, 722, CY(i) + 31, t.things[i], { size: 22, fill: C.fg, weight: 400 }) + '</g></g>';
  });
  s += circle(c, ax, ay, 9, { fill: PEN });
  for (let n = 1; n <= LEVELS; n += 1) s += `<g class="${P}-t ${P}-x ${P}-l${n}" opacity="${v === n ? 1 : 0}">` + tx(c, 506, 306, num(c, threadCount(n)), { size: 84, font: 'serif', fill: PEN, anchor: 'middle' }) + tx(c, 506, 362, t.unit[n - 1], { size: 22, fill: C.fg70, anchor: 'middle' }) + '</g>';
  // the two answers
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, 846, 510, 186, { fill: DEEP, stroke: m ? SLATE : MINT, sw: 2, r: 12 }) + tx(c, x + 24, 888, t.heads[m], { size: 20, fill: m ? C.fg55 : MINT, weight: 500 }); });
  for (let n = 1; n <= LEVELS; n += 1) s += `<g class="${P}-t ${P}-x ${P}-l${n}" opacity="${v === n ? 1 : 0}">` + [0, 1].map((m) => lines(c, 104 + m * 530, 930, t.cards[n - 1][m], t.cardMax, 3, 33, { size: 24, fill: m ? C.fg70 : C.fg })).join('') + '</g>';
  s += footer(c, t, 1072);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the screen map ─────────────────────────────────────────────────────
export const ROLES = ['client', 'chef', 'livreur'];
export const OPTS = ['horsligne', 'arabe'];
export const CARTE_ON = ['client', 'chef'];
// per screen: [has an empty state, has an offline state]. Every screen has normal, waiting, error.
export const LOGIN = [0, 1];
export const LANES = { client: [[1, 1], [1, 1], [0, 1], [1, 1]], chef: [[1, 0], [0, 1], [1, 1], [0, 0]], livreur: [[1, 1], [0, 1], [0, 1]] };
export function countCarte(on) {
  const list = [LOGIN, ...ROLES.filter((r) => on.includes(r)).flatMap((r) => LANES[r])];
  const states = list.reduce((a, [e, o]) => a + 3 + e + (on.includes('horsligne') ? o : 0) + (on.includes('arabe') ? 1 : 0), 0);
  return { screens: list.length, states };
}

export function carte(t, rtl, st = CARTE_ON) {
  const c = ctx(rtl); const P = 'mqm'; const css = []; const H = 1128; const on = (k) => st.includes(k);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 102, t.header, { size: 18, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-go{to{stroke-dashoffset:-30}}@keyframes ${P}-in{0%,100%{opacity:.35}50%{opacity:1}}`);
  [...ROLES, ...OPTS].forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}`));
  // the resting lane shows only while its role is off (also before any toggle exists)
  ROLES.forEach((k) => css.push(`div>svg .${P}-off-${k}{opacity:1}[data-t-${k}] svg .${P}-off-${k}{opacity:0}`));
  css.push(`[data-t-client][data-t-chef] svg .${P}-ab,[data-t-chef][data-t-livreur] svg .${P}-bc{opacity:1}`);
  const Q = 24;
  // one glyph per kind of state, 24 px squares
  const glyph = (kind, x, y) => {
    const b = (fill, stroke) => rect(c, x, y, Q, Q, { fill, stroke, sw: 2, r: 5 });
    const g = (inner) => `<g data-state="${kind}">${inner}</g>`;
    switch (kind) {
      case 'normal': return g(b(MINT, MINT));
      case 'wait': return g(b(DEEP, C.accent) + [6, 12, 18].map((d) => circle(c, x + d, y + 12, 2, { fill: C.accent })).join(''));
      case 'error': return g(b(DEEP, PEN) + seg(c, x + 7, y + 7, x + 17, y + 17, PEN, 2.4) + seg(c, x + 17, y + 7, x + 7, y + 17, PEN, 2.4));
      case 'empty': return g(rect(c, x, y, Q, Q, { fill: DEEP, stroke: C.fg70, sw: 2, r: 5, dash: '4 4' }));
      case 'off': return g(b('#4A3A12', C.accent) + seg(c, x + 5, y + 19, x + 19, y + 5, C.accent, 3));
      default: return g(b('#C9BEF2', '#C9BEF2') + `<text x="${f1(c.X(x + 12))}" y="${y + 18}" style="font-family:var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif;font-size:19px;font-weight:500" fill="#211747" text-anchor="middle">ع</text>`);
    }
  };
  const TW = 172; const TH = 92;
  const tile = (x, y, name, [e, o]) => {
    let g = '<g data-screen="1">' + rect(c, x, y, TW, TH, { fill: '#17232B', stroke: MINT, sw: 2, r: 12 }) + rect(c, x + 14, y + 14, 42, 8, { fill: MINT, stroke: 'none', r: 4 }) + circle(c, x + TW - 18, y + 18, 5, { fill: SLATE }) + tx(c, x + TW / 2, y + 64, name, { size: 24, fill: C.fg, anchor: 'middle', weight: 400 }) + '</g>';
    const sy = y + TH + 10; const sx = (j) => x + j * 29.6;
    g += glyph('normal', sx(0), sy) + glyph('wait', sx(1), sy) + glyph('error', sx(2), sy) + (e ? glyph('empty', sx(3), sy) : '');
    if (o) g += `<g class="${P}-t ${P}-x ${P}-on-horsligne" opacity="${on('horsligne') ? 1 : 0}">${glyph('off', sx(4), sy)}</g>`;
    return g + `<g class="${P}-t ${P}-x ${P}-on-arabe" opacity="${on('arabe') ? 1 : 0}">${glyph('ar', sx(5), sy)}</g>`;
  };
  // the sign-in screen and the legend
  s += tile(80, 140, t.login, LOGIN);
  s += '<g data-legend="1">' + rect(c, 330, 134, 790, 138, { fill: DEEP, stroke: '#2B3640', sw: 1.5, r: 12 });
  ['normal', 'wait', 'error', 'empty', 'off', 'ar'].forEach((kind, j) => { const x = 356 + (j % 3) * 258; const y = 162 + Math.floor(j / 3) * 56; s += glyph(kind, x, y) + tx(c, x + 38, y + 20, t.legend[j], { size: 22, fill: C.fg70 }); });
  s += '</g>';
  const LY = [342, 522, 702];
  s += seg(c, 100, 278, 100, LY[2] + 46, SLATE, 2.5);
  ROLES.forEach((r, i) => {
    const y = LY[i];
    s += `<g class="${P}-t ${P}-off-${r}" opacity="${on(r) ? 0 : 1}">` + path(c, [[100, y + 46], [1112, y + 46]], '#2B3640', 2, ' stroke-dasharray="5 8"') + rect(c, 118, y + 22, 190, 48, { fill: C.bg, stroke: 'none' }) + tx(c, 130, y + 54, t.roles[i], { size: 25, font: 'serif', fill: '#75838F' }) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-on-${r}" opacity="${on(r) ? 1 : 0}">` + path(c, [[100, y + 46], [1100, y + 46]], MINT, 2.5, ` stroke-dasharray="6 9" style="animation:${P}-go 1.8s linear infinite"`) + rect(c, 118, y + 20, 190, 52, { fill: C.bg, stroke: 'none' }) + `<g style="animation:${P}-in 2.4s ease-in-out infinite">${circle(c, 100, y + 46, 9, { fill: MINT })}</g>` + tx(c, 130, y + 55, t.roles[i], { size: 27, font: 'serif', fill: MINT });
    LANES[r].forEach((spec, j) => { s += tile(330 + j * 206, y, t.screens[r][j], spec); });
    s += '</g>';
  });
  // the order travels from one lane to the next
  const hop = (cls, vis, x1, y1, x2, y2) => { const m = (y1 + y2) / 2; const pts = [[x1, y1], [x1, m], [x2, m], [x2, y2]]; return `<g class="${P}-t ${P}-x ${P}-${cls}" opacity="${vis ? 1 : 0}">` + path(c, pts, C.accent, 3, ` stroke-dasharray="7 8" style="animation:${P}-go 1.2s linear infinite"`) + path(c, [[x2 - 8, y2 - 10], [x2, y2 - 1], [x2 + 8, y2 - 10]], C.accent, 3) + '</g>'; };
  s += hop('ab', on('client') && on('chef'), 828, LY[0] + TH + 40, 416, LY[1] - 2) + hop('bc', on('chef') && on('livreur'), 622, LY[1] + TH + 40, 416, LY[2] - 2);
  // totals, one text per combination
  s += rect(c, 80, 872, 1040, 150, { fill: DEEP, stroke: '#2B3640', sw: 1.5, r: 12 }) + tx(c, 340, 1002, t.totals[0], { size: 24, fill: C.fg70, anchor: 'middle' }) + tx(c, 860, 1002, t.totals[1], { size: 24, fill: C.fg70, anchor: 'middle' }) + seg(c, 600, 894, 600, 1000, '#2B3640', 2);
  const combos = (keys) => Array.from({ length: 2 ** keys.length }, (_, b) => keys.filter((_, j) => b & (1 << j)));
  const show = (keys, cls, x, val) => combos(keys).forEach((set) => {
    const id = `${cls}${keys.map((k) => (set.includes(k) ? 1 : 0)).join('')}`;
    const sel = keys.map((k) => (set.includes(k) ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('');
    const vis = keys.every((k) => set.includes(k) === on(k));
    css.push(`div${sel}>svg .${P}-${id}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-${id}" data-total="${cls}" opacity="${vis ? 1 : 0}">` + tx(c, x, 946, num(c, val(set)), { size: 80, font: 'serif', fill: cls === 'n' ? MINT : PEN, anchor: 'middle' }) + '</g>';
  });
  show(ROLES, 'n', 340, (set) => countCarte(set).screens);
  show([...ROLES, ...OPTS], 'e', 860, (set) => countCarte(set).states);
  s += footer(c, t, 1072);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    jours: { label: 'Le jour', options: ['Le beau jour', 'Sans réseau', 'En arabe', 'Nom très long', 'Grandes lettres', 'Liste vide', 'Accès refusé', 'Plein soleil'], read: {
      ideal: 'Le beau jour : les deux téléphones montrent la même chose. Bien des maquettes ne contiennent que ce jour-là.',
      reseau: 'Sans réseau, demandez trois dessins : ce que l’on voit encore, ce que l’on peut encore faire, et ce qui se passe quand le réseau revient.',
      arabe: 'En arabe, demandez l’écran en miroir, dessiné pour de bon. Traduire les mots en laissant le reste à gauche donne une application que l’on lit à l’envers.',
      nom: 'Nom très long, demandez l’écran rempli avec votre magasin au nom le plus long et vos trois articles qui se ressemblent le plus.',
      lettres: 'Grandes lettres, demandez le même écran à 200 pour cent. S’il faut couper un mot pour que tout tienne, l’écran en dit trop.',
      vide: 'Liste vide, demandez l’écran du premier matin. C’est le premier que verra chaque nouveau client.',
      refus: 'Accès refusé, demandez le second chemin. Quelqu’un dira non à la caméra, aux notifications ou à la position, et devra quand même travailler.',
      soleil: 'Plein soleil, sortez avec la maquette ouverte sur un téléphone. Ce que vous ne lisez pas dehors à midi n’existe pas.',
    } },
    niveaux: { label: 'Le niveau', names: ['Croquis', 'Wireframe', 'Maquette', 'Prototype', 'Application'], read: [
      'Croquis, 1 fil. On gomme et on recommence. C’est le moment de se tromper d’écran.',
      'Wireframe, 2 fils. On déplace la ligne et ses voisines se poussent. L’ordre des informations se décide ici.',
      'Maquette, 5 fils. La ligne est devenue un composant : elle a des états et trois langues.',
      'Prototype, 6 fils. La nouvelle ligne change un parcours : il faut revoir une personne l’essayer.',
      'Application, 10 fils. La même ligne touche du code, des commandes déjà enregistrées, des contrôles et des téléphones qui ne sont pas tous à jour.',
    ] },
    carte: { label: 'Ajouter', options: ['Client', 'Chef de dépôt', 'Livreur', 'Hors réseau', 'Arabe'],
      none: 'Une porte d’entrée et personne derrière : cochez un rôle.',
      total: (n, e) => `${n} écran${n > 1 ? 's' : ''}, ${e} états à dessiner. `,
      tail: (n, e) => `Une maquette qui montre ${n} image${n > 1 ? 's' : ''} laisse donc ${e - n} décisions à prendre plus tard.` },
  },
  en: {
    jours: { label: 'The day', options: ['The fine day', 'No network', 'In Arabic', 'Very long name', 'Large letters', 'Empty list', 'Access refused', 'Full sun'], read: {
      ideal: 'The fine day: both phones show the same thing. Many mockups contain only this day.',
      reseau: 'No network: ask for three drawings, what people still see, what they can still do, and what happens when the network returns.',
      arabe: 'In Arabic: ask for the mirrored screen, really drawn. Translating the words and leaving the rest on the left gives an app that reads backwards.',
      nom: 'Very long name: ask for the screen filled with your shop with the longest name and your three most similar items.',
      lettres: 'Large letters: ask for the same screen at 200 percent. If a word must be cut for everything to fit, the screen says too much.',
      vide: 'Empty list: ask for the screen of the first morning. It is the first one every new customer will see.',
      refus: 'Access refused: ask for the second path. Someone will say no to the camera, the notifications or the location, and will still have to work.',
      soleil: 'Full sun: go outside with the mockup open on a phone. What you cannot read at noon does not exist.',
    } },
    niveaux: { label: 'The level', names: ['Sketch', 'Wireframe', 'Mockup', 'Prototype', 'App'], read: [
      'Sketch, 1 thread. You erase and start again. This is the time to be wrong about the screen.',
      'Wireframe, 2 threads. You move the line and its neighbours shift. The order of information is decided here.',
      'Mockup, 5 threads. The line has become a component: it has states and three languages.',
      'Prototype, 6 threads. The new line changes a path: you have to watch a person try it again.',
      'App, 10 threads. The same line touches code, orders already stored, checks, and phones that are not all up to date.',
    ] },
    carte: { label: 'Add', options: ['Customer', 'Depot manager', 'Driver', 'Offline', 'Arabic'],
      none: 'A front door and nobody behind it: tick a role.',
      total: (n, e) => `${n} screen${n > 1 ? 's' : ''}, ${e} states to draw. `,
      tail: (n, e) => `A mockup that shows ${n} picture${n > 1 ? 's' : ''} therefore leaves ${e - n} decisions for later.` },
  },
  ar: {
    jours: { label: 'اليوم', options: ['اليوم الجميل', 'دون شبكة', 'نص مختلط', 'اسم طويل جداً', 'حروف كبيرة', 'قائمة فارغة', 'إذن مرفوض', 'تحت الشمس'], read: {
      ideal: 'اليوم الجميل: الهاتفان يعرضان الشيء نفسه. وتصاميم كثيرة لا تحوي غير هذا اليوم.',
      reseau: 'دون شبكة، اطلب ثلاثة رسوم: ما الذي يبقى ظاهراً، وما الذي يمكن فعله، وماذا يحدث حين تعود الشبكة.',
      arabe: 'نص مختلط: اطلب شاشات فيها عربية وأرقام ووحدات لاتينية معاً. فالقالب المُعدّ للفرنسية يقلب السهم ويبعثر الكميات.',
      nom: 'اسم طويل جداً: اطلب الشاشة مملوءة بأطول اسم بين محلاتك وبأكثر ثلاثة منتجات تشابهاً عندك.',
      lettres: 'حروف كبيرة: اطلب الشاشة نفسها بحجم 200 في المئة. وإذا وجب قطع كلمة ليتسع كل شيء فالشاشة تقول أكثر مما يلزم.',
      vide: 'قائمة فارغة: اطلب شاشة الصباح الأول. إنها أول ما يراه كل زبون جديد.',
      refus: 'إذن مرفوض: اطلب الطريق الثاني. سيرفض أحدهم الكاميرا أو الإشعارات أو الموقع، وعليه أن يعمل رغم ذلك.',
      soleil: 'تحت الشمس: اخرج والتصميم مفتوح على هاتف. ما لا تقرؤه في الخارج عند الظهر غير موجود.',
    } },
    niveaux: { label: 'المستوى', names: ['رسم أولي', 'مخطط', 'تصميم', 'نموذج تفاعلي', 'تطبيق'], read: [
      `رسم أولي، خيط واحد. تمحو وتعيد. هذا وقت الخطأ في اختيار الشاشة.`,
      `مخطط الشاشة، خيطان. تحرّك السطر فتتحرك جيرانه. هنا يُحسم ترتيب المعلومات.`,
      `تصميم الواجهة، ${I(5)} خيوط. صار السطر مكوّناً: له حالات وثلاث لغات.`,
      `نموذج تفاعلي، ${I(6)} خيوط. السطر الجديد يغيّر مساراً: يجب أن ترى شخصاً يجرّبه من جديد.`,
      `تطبيق، ${I(10)} خيوط. السطر نفسه يمسّ الكود والطلبيات المسجلة وعمليات التحقق وهواتف لم تُحدَّث كلها.`,
    ] },
    carte: { label: 'أضف', options: ['زبون', 'مسؤول المستودع', 'موصّل', 'دون شبكة', 'العربية'],
      none: 'باب دخول ولا أحد وراءه: علّم على دور.',
      total: (n, e) => `عدد الشاشات: ${I(n)}، وعدد الحالات التي تُرسم: ${I(e)}. `,
      tail: (n, e) => `التصميم الذي يعرض صورة واحدة لكل شاشة يترك إذن ${I(e - n)} من الحالات لتُحسم لاحقاً.` },
  },
};
const lang = (l) => CTRL[l] || CTRL.fr;
export function joursControls(locale) {
  const t = lang(locale).jours;
  return { type: 'choice', label: t.label, default: D_DEF, options: DAYS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.read[st] };
}
export function niveauxControls(locale) {
  const t = lang(locale).niveaux;
  return { type: 'range', label: t.label, min: 1, max: LEVELS, step: 1, default: V_DEF, format: (v) => t.names[v - 1], readout: (v) => t.read[v - 1] };
}
export function carteControls(locale) {
  const t = lang(locale).carte;
  return { type: 'toggles', label: t.label, options: [...ROLES, ...OPTS].map((value, i) => ({ value, label: t.options[i], on: CARTE_ON.includes(value) })), readout: (st) => { const on = [...ROLES, ...OPTS].filter((k) => st[k]); const { screens, states } = countCarte(on); return t.total(screens, states) + (ROLES.some((r) => st[r]) ? t.tail(screens, states) : t.none); } };
}

// ── drawn strings ─────────────────────────────────────────────────────────
// Arabic inside a French or English figure: numbers and units are isolated on the solved side only
const AR_IN_LATIN = {
  title: 'طلبية جديدة', hello: 'مرحباً علي', order: 'أرسل الطلبية', count: I(3) + ' منتجات', rawCount: '3 منتجات',
  raw: [['ماء 1.5 L', '4 كراتين'], ['سميد 25 kg', '2 أكياس'], ['صابون 5 L', '6 قوارير']],
  items: [['ماء ' + I('1.5 L'), I(4) + ' كراتين'], ['سميد ' + I('25 kg'), I(2) + ' أكياس'], ['صابون ' + I('5 L'), I(6) + ' قوارير']],
};
export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Application mobile · Algérie · 2027', title: ['Maquette application mobile', 'un jour dessiné, sept jours oubliés'],
      subtitle: 'Sans réseau, en arabe, en grandes lettres, au soleil : ce qu’il faut dessiner avant le code',
      days: ['le beau jour', 'sans réseau', 'en arabe', 'nom long', 'grand texte', 'liste vide', 'refus', 'au soleil'],
    },
    jours: {
      title: 'Le même écran, un autre jour',
      alt: "Deux téléphones montrent le même écran de commande à un dépôt, exemple construit. D'un côté l'écran tel que dessiné, de l'autre l'écran une fois la question réglée, sur huit jours : le beau jour, sans réseau, en arabe, nom très long, grandes lettres, liste vide, accès refusé à la caméra, plein soleil. Un crayon rouge entoure ce qui casse. Deux cartes disent ce qui casse et ce qu'il faut dessiner.",
      header: 'Exemple construit · choisissez le jour, les deux téléphones le vivent',
      sides: ['Telle que dessinée', 'Une fois la question réglée'], heads: ['CE QUI CASSE', 'À DESSINER'], cardMax: 38,
      days: ['Le beau jour', 'Sans réseau', 'En arabe', 'Nom très long', 'Grandes lettres', 'Liste vide', 'Accès refusé', 'Plein soleil'],
      cards: [
        ['Rien, et c’est le piège : cet écran plaît à tout le monde en réunion.', 'Gardez-le. Puis demandez les sept autres jours de ce même écran.'],
        ['Un rond qui tourne sans fin, un bouton gris. La commande reste dans la tête du client.', 'La dernière liste avec son heure, la commande gardée, et la suite au retour du réseau.'],
        ['Les mots sont en arabe, l’écran est resté à gauche : flèche à l’envers, nombres et unités mêlés.', 'L’écran entier en miroir : flèche, lignes, panier. Les chiffres gardent leur ordre.'],
        ['Le nom du magasin sort de l’écran. Trois articles différents s’affichent pareil.', 'Deux lignes prévues, et ce qui distingue l’article écrit en premier : taille, parfum.'],
        ['Le téléphone est réglé en grandes lettres : les textes se chevauchent, le bouton est coupé.', 'Une carte par article, le texte sur deux lignes, un bouton plus haut. On défile, tout se lit.'],
        ['Premier matin, aucune commande : un grand blanc. On croit l’application en panne.', 'Une phrase qui dit où l’on en est, et deux gestes pour commencer.'],
        ['Le client a refusé la caméra. L’écran reste noir, sans raison et sans sortie.', 'Un second chemin, taper le code, et le moyen de revenir sur le refus.'],
        ['Sur le trottoir à midi, le gris clair disparaît. Le bouton aussi.', 'Du noir sur blanc, des bords visibles, un bouton plus grand.'],
      ],
      screen: {
        title: 'Nouvelle commande', titleShort: 'Commande', hello: 'Bonjour Ali', count: '3 articles', zero: '0 article', order: 'Commander', orderLong: 'Commander maintenant',
        items: [['Eau 1,5 L', '4 packs'], ['Semoule 25 kg', '2 sacs'], ['Savon 5 L', '6 bidons']],
        longHello: 'Bonjour Alimentation générale Abderrahmane et fils', helloTwo: ['Alimentation générale', 'Abderrahmane et fils'],
        cut: 'Détergent lave-…', longQty: ['5 cartons', '2 cartons', '1 carton'], clear: [['5 L · citron', 'Détergent, carton 4'], ['5 L · lavande', 'Détergent, carton 4'], ['1 L · citron', 'Détergent, carton 12']],
        offline: 'Hors réseau · liste de 08:10', waiting: ['1 commande gardée', 'Elle partira au retour du réseau'], keep: 'Garder la commande',
        emptyLines: ['Aucune commande encore', 'Partez de votre liste habituelle'], usual: 'Ma liste habituelle', browse: 'Voir les articles',
        scan: 'Scanner un article', scanBtn: 'Scanner', typeTitle: 'Taper le code', add: 'Ajouter', settings: 'Autoriser la caméra', ar: AR_IN_LATIN,
      },
      line1: 'Chaque jour de la liste est un écran à dessiner, ou une décision à écrire.', note: 'Exemple construit · application, magasin et articles inventés.',
    },
    niveaux: {
      title: 'Du croquis au code : ce qu’un changement tire avec lui',
      alt: "Cinq niveaux : croquis, wireframe, maquette, prototype cliquable, application en service. Une feuille change d'aspect à chaque niveau. On ajoute une ligne, l'heure de livraison, et des fils rouges relient cette ligne à ce qu'elle touche : 1 fil au croquis, 2 au wireframe, 5 à la maquette, 6 au prototype, 10 dans l'application. Deux cartes donnent la question que règle chaque niveau et ce qu'il ne dit pas. Exemple construit.",
      header: 'Exemple construit · on ajoute une ligne : l’heure de livraison',
      levels: ['Croquis', 'Wireframe', 'Maquette', 'Prototype', 'Application'], hour: 'Livraison vers 10:30', wire: ['Titre de l’écran', 'Nom de l’article', 'Action'],
      sent: ['Envoyée', 'Le dépôt la prépare'], notif: ['Commande 2041', 'En route vers le magasin'],
      materials: ['crayon et papier', 'cadres gris', 'écran dessiné', 'écran qui se clique', 'écran en service'],
      things: ['Le trait sur la feuille', 'Les cadres voisins', 'Le composant « ligne »', 'Ses états : vide, erreur, long', 'Les textes en trois langues', 'Le parcours entre les écrans', 'Le code de l’écran', 'Les commandes enregistrées', 'Les contrôles à refaire', 'Les téléphones déjà équipés'],
      unit: ['fil', 'fils', 'fils', 'fils', 'fils'], heads: ['LA QUESTION QU’IL RÈGLE', 'CE QU’IL NE DIT PAS'], cardMax: 38,
      cards: [
        ['De quoi parle l’écran, et que fait-on juste après ?', 'Si tout tient sur un téléphone, et si l’on comprend sans vous.'],
        ['Quelles informations, dans quel ordre, et laquelle d’abord ?', 'La vraie lecture : vrais textes, arabe, soleil, grandes lettres.'],
        ['À quoi ressemble chaque écran, dans chacun de ses états ?', 'Si une personne trouve seule son chemin d’un écran à l’autre.'],
        ['Cinq personnes finissent-elles leur tâche sans aide ?', 'La vitesse, le réseau, les vraies données, la centième fois.'],
        ['Le travail se fait-il chaque jour, avec de vraies commandes ?', 'S’il fallait cet écran. Cette question se posait au croquis.'],
      ],
      line1: 'La même ligne tire un fil sur le croquis, dix dans l’application en service.', note: 'Exemple construit · les fils sont ceux du dessin, aucun délai mesuré.',
    },
    carte: {
      title: 'La carte des écrans, et ce qui se cache dessous',
      alt: "Plan d'écrans d'une application de commande à un dépôt, exemple construit. Un écran de connexion, puis trois rôles : client (catalogue, panier, envoyée, historique), chef de dépôt (reçues, préparation, manquants, comptes), livreur (tournée, livraison, preuve). Sous chaque écran, des carrés : normal, attente, erreur, vide, hors réseau, arabe. Au complet, 12 écrans et 64 états.",
      header: 'Exemple construit · commande à un dépôt · ajoutez un rôle, puis une contrainte',
      login: 'Connexion', legend: ['normal', 'attente', 'erreur', 'vide', 'hors réseau', 'arabe'], roles: ['Client', 'Chef de dépôt', 'Livreur'],
      screens: { client: ['Catalogue', 'Panier', 'Envoyée', 'Historique'], chef: ['Reçues', 'Préparation', 'Manquants', 'Comptes'], livreur: ['Tournée', 'Livraison', 'Preuve'] },
      totals: ['écrans', 'états à dessiner'],
      line1: 'Au complet : 12 écrans et 64 états. Le travail se lit dans le second nombre.', note: 'Exemple construit · les totaux comptent les écrans et les carrés allumés.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Mobile app · Algeria · 2027', title: ['Mobile app mockup', 'one day drawn, seven days forgotten'],
      subtitle: 'No network, in Arabic, in large letters, in the sun: what to draw before the code',
      days: ['the fine day', 'no network', 'in Arabic', 'long name', 'large text', 'empty list', 'refused', 'in the sun'],
    },
    jours: {
      title: 'The same screen, another day',
      alt: 'Two phones show the same depot order screen, constructed example. On one side the screen as drawn, on the other the screen once the question is settled, over eight days: the fine day, no network, in Arabic, very long name, large letters, empty list, camera access refused, full sun. A red pencil rings what breaks. Two cards say what breaks and what to draw.',
      header: 'Constructed example · choose the day, both phones live it',
      sides: ['As drawn', 'Once the question is settled'], heads: ['WHAT BREAKS', 'WHAT TO DRAW'], cardMax: 38,
      days: ['The fine day', 'No network', 'In Arabic', 'Very long name', 'Large letters', 'Empty list', 'Access refused', 'Full sun'],
      cards: [
        ['Nothing, and that is the trap: everyone in the meeting likes this screen.', 'Keep it. Then ask for the seven other days of this same screen.'],
        ['A circle that never stops, a grey button. The order stays in the customer’s head.', 'The last list with its time, the order kept, and what follows when the network returns.'],
        ['The words are Arabic, the screen stayed on the left: arrow backwards, numbers and units mixed.', 'The whole screen mirrored: arrow, rows, basket. Digits keep their order.'],
        ['The shop name runs off the screen. Three different items look the same.', 'Two lines planned, and what sets the item apart written first: size, scent.'],
        ['The phone is set to large letters: texts overlap, the button is cut.', 'One card per item, text on two lines, a taller button. You scroll, everything reads.'],
        ['First morning, no order: a large blank. People think the app is broken.', 'A sentence that says where things stand, and two actions to begin.'],
        ['The customer refused the camera. The screen stays black, no reason, no way out.', 'A second path, typing the code, and a way to change the refusal.'],
        ['On the pavement at noon, light grey disappears. So does the button.', 'Black on white, visible edges, a larger button.'],
      ],
      screen: {
        title: 'New order', titleShort: 'Order', hello: 'Hello Ali', count: '3 items', zero: '0 items', order: 'Order', orderLong: 'Send the order now',
        items: [['Water 1.5 L', '4 packs'], ['Semolina 25 kg', '2 bags'], ['Soap 5 L', '6 cans']],
        longHello: 'Hello Alimentation générale Abderrahmane et fils', helloTwo: ['Alimentation générale', 'Abderrahmane et fils'],
        cut: 'Floor detergent …', longQty: ['5 boxes', '2 boxes', '1 box'], clear: [['5 L · lemon', 'Detergent, box of 4'], ['5 L · lavender', 'Detergent, box of 4'], ['1 L · lemon', 'Detergent, box of 12']],
        offline: 'Offline · list of 08:10', waiting: ['1 order kept', 'It leaves when the network returns'], keep: 'Keep the order',
        emptyLines: ['No order yet', 'Start from your usual list'], usual: 'My usual list', browse: 'See the items',
        scan: 'Scan an item', scanBtn: 'Scan', typeTitle: 'Type the code', add: 'Add', settings: 'Allow the camera', ar: AR_IN_LATIN,
      },
      line1: 'Each day in the list is a screen to draw, or a decision to write down.', note: 'Constructed example · invented app, shop and items.',
    },
    niveaux: {
      title: 'From sketch to code: what one change pulls with it',
      alt: 'Five levels: sketch, wireframe, mockup, clickable prototype, live app. A sheet changes look at each level. One line is added, the delivery time, and red threads link it to what it touches: 1 thread on the sketch, 2 on the wireframe, 5 on the mockup, 6 on the prototype, 10 in the app. Two cards give the question each level settles and what it does not say. Constructed example.',
      header: 'Constructed example · one line is added: the delivery time',
      levels: ['Sketch', 'Wireframe', 'Mockup', 'Prototype', 'App'], hour: 'Delivery around 10:30', wire: ['Screen title', 'Item name', 'Action'],
      sent: ['Sent', 'The depot prepares it'], notif: ['Order 2041', 'On its way to the shop'],
      materials: ['pencil and paper', 'grey frames', 'drawn screen', 'screen you can tap', 'screen in service'],
      things: ['The stroke on the sheet', 'The neighbouring frames', 'The “line” component', 'Its states: empty, error, long', 'The texts in three languages', 'The path between screens', 'The code of the screen', 'The orders already stored', 'The checks to run again', 'The phones already equipped'],
      unit: ['thread', 'threads', 'threads', 'threads', 'threads'], heads: ['THE QUESTION IT SETTLES', 'WHAT IT DOES NOT SAY'], cardMax: 38,
      cards: [
        ['What is the screen about, and what happens just after?', 'Whether it fits a phone, and whether people understand without you.'],
        ['Which information, in which order, and which one first?', 'Real reading: real texts, Arabic, sunlight, large letters.'],
        ['What does each screen look like, in each of its states?', 'Whether a person finds the way from one screen to the next alone.'],
        ['Do five people finish their task without help?', 'Speed, network, real data, the hundredth time.'],
        ['Does the work get done every day, with real orders?', 'Whether this screen was needed. That question belonged to the sketch.'],
      ],
      line1: 'The same line pulls one thread on the sketch, ten in the live app.', note: 'Constructed example · the threads are those drawn, no delay measured.',
    },
    carte: {
      title: 'The screen map, and what hides underneath',
      alt: 'Screen map of a depot order app, constructed example. A sign-in screen, then three roles: customer (catalogue, basket, sent, my orders), depot manager (received, preparation, missing, accounts), driver (round, delivery, proof). Under each screen, squares: normal, waiting, error, empty, offline, Arabic. Complete, 12 screens and 64 states.',
      header: 'Constructed example · ordering from a depot · add a role, then a constraint',
      login: 'Sign in', legend: ['normal', 'waiting', 'error', 'empty', 'offline', 'Arabic'], roles: ['Customer', 'Depot manager', 'Driver'],
      screens: { client: ['Catalogue', 'Basket', 'Sent', 'My orders'], chef: ['Received', 'Preparation', 'Missing', 'Accounts'], livreur: ['Round', 'Delivery', 'Proof'] },
      totals: ['screens', 'states to draw'],
      line1: 'Complete: 12 screens and 64 states. The work is in the second number.', note: 'Constructed example · totals count the lit screens and squares.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'تطبيق هاتف · الجزائر · ' + I('2027'), title: ['تصميم واجهة تطبيق', 'يوم مرسوم وسبعة أيام منسية'],
      subtitle: 'دون شبكة، وبنص مختلط، وبحروف كبيرة، وتحت الشمس: ما يُرسم قبل الكود',
      days: ['اليوم الجميل', 'دون شبكة', 'نص مختلط', 'اسم طويل', 'حروف كبيرة', 'قائمة فارغة', 'إذن مرفوض', 'تحت الشمس'],
    },
    jours: {
      title: 'الشاشة نفسها في يوم آخر',
      alt: 'هاتفان يعرضان شاشة الطلب نفسها من مستودع، مثال افتراضي. في جهة الشاشة كما رُسمت، وفي الأخرى الشاشة بعد حسم السؤال، في ثمانية أيام: اليوم الجميل، ودون شبكة، ونص مختلط، واسم طويل جداً، وحروف كبيرة، وقائمة فارغة، وإذن كاميرا مرفوض، وتحت الشمس. قلم أحمر يحيط بما ينكسر، وبطاقتان تقولان ما ينكسر وما يُرسم.',
      header: 'مثال افتراضي · اختر اليوم، فيعيشه الهاتفان',
      sides: ['كما رُسمت', 'بعد حسم السؤال'], heads: ['ما الذي ينكسر', 'ما الذي يُرسم'], cardMax: 44,
      days: ['اليوم الجميل', 'دون شبكة', 'نص مختلط', 'اسم طويل جداً', 'حروف كبيرة', 'قائمة فارغة', 'إذن مرفوض', 'تحت الشمس'],
      cards: [
        ['لا شيء، وهذا هو الفخ: هذه الشاشة تعجب الجميع في الاجتماع.', 'احتفظ بها. ثم اطلب الأيام السبعة الأخرى للشاشة نفسها.'],
        ['دائرة تدور بلا نهاية وزر رمادي. والطلبية تبقى في ذهن الزبون.', 'آخر قائمة مع وقتها، وطلبية محفوظة، وما يحدث عند عودة الشبكة.'],
        ['قالب أُعدّ للفرنسية: السهم معكوس، والأرقام والوحدات مبعثرة وسط العربية.', 'سهم إلى اليمين، ورقم ووحدة معاً، والكمية في سطرها.'],
        ['اسم المحل يخرج من الشاشة. وثلاثة منتجات مختلفة تظهر متشابهة.', 'سطران للاسم، وما يميّز المنتج يُكتب أولاً: الحجم والرائحة.'],
        ['الهاتف مضبوط على حروف كبيرة: النصوص تتراكب والزر مقطوع.', 'بطاقة لكل منتج، ونص على سطرين، وزر أعلى. نمرّر ونقرأ كل شيء.'],
        ['الصباح الأول ولا طلبية: بياض كبير. فيظن الناس أن التطبيق معطل.', 'جملة تقول أين نحن، وحركتان للبداية.'],
        ['رفض الزبون الكاميرا. فبقيت الشاشة سوداء بلا سبب ولا مخرج.', 'طريق ثانٍ، كتابة الرمز، ووسيلة للتراجع عن الرفض.'],
        ['على الرصيف عند الظهر يختفي الرمادي الفاتح. والزر معه.', 'أسود على أبيض، وحواف ظاهرة، وزر أكبر.'],
      ],
      screen: {
        title: 'طلبية جديدة', titleShort: 'طلبية', hello: 'مرحباً علي', count: I(3) + ' منتجات', zero: I(0) + ' منتج', order: 'أرسل الطلبية', orderLong: 'أرسل الطلبية الآن فوراً',
        items: [['ماء ' + I('1.5 L'), I(4) + ' كراتين'], ['سميد ' + I('25 kg'), 'كيسان'], ['صابون ' + I('5 L'), I(6) + ' قوارير']],
        longHello: 'مرحباً محل المواد الغذائية العامة عبد الرحمن وأبناؤه', helloTwo: ['المواد الغذائية العامة', 'عبد الرحمن وأبناؤه'],
        cut: 'منظف أرضيات معط…', longQty: [I(5) + ' كراتين', 'كرتونان', 'كرتون واحد'], clear: [[I('5 L') + ' · ليمون', 'منظف أرضيات، كرتون ' + I(4)], [I('5 L') + ' · خزامى', 'منظف أرضيات، كرتون ' + I(4)], [I('1 L') + ' · ليمون', 'منظف أرضيات، كرتون ' + I(12)]],
        offline: 'دون شبكة · قائمة ' + I('08:10'), waiting: ['طلبية واحدة محفوظة', 'تُرسل عند عودة الشبكة'], keep: 'احفظ الطلبية',
        emptyLines: ['لا طلبية بعد', 'ابدأ من قائمتك المعتادة'], usual: 'قائمتي المعتادة', browse: 'تصفح المنتجات',
        scan: 'مسح منتج', scanBtn: 'امسح', typeTitle: 'اكتب الرمز', add: 'أضف', settings: 'السماح بالكاميرا',
        ar: { title: 'طلبية جديدة', hello: 'مرحباً علي', order: 'أرسل الطلبية', count: I(3) + ' منتجات', rawCount: 'Total : 3 منتجات', raw: [['ماء 1.5 L × 4', 'Pack 12 · كراتين'], ['سميد 25 kg × 2', 'Sac 1 · أكياس'], ['صابون 5 L × 6', 'Bidon 1 · قوارير']], items: [['ماء ' + I('1.5 L'), I(4) + ' كراتين'], ['سميد ' + I('25 kg'), 'كيسان'], ['صابون ' + I('5 L'), I(6) + ' قوارير']] },
      },
      line1: 'كل يوم في القائمة شاشة تُرسم أو قرار يُكتب.', note: 'مثال افتراضي · التطبيق والمحل والمنتجات غير حقيقية.',
    },
    niveaux: {
      title: 'من الرسم الأولي إلى الكود: ما يجرّه التغيير معه',
      alt: 'خمسة مستويات: رسم أولي، ومخطط شاشة، وتصميم واجهة، ونموذج تفاعلي، وتطبيق في الخدمة. ورقة يتغير شكلها مع كل مستوى. نضيف سطراً هو وقت التسليم، فتربطه خيوط حمراء بما يمسّه: خيط واحد في الرسم الأولي، وخيطان في المخطط، وخمسة في التصميم، وستة في النموذج التفاعلي، وعشرة في التطبيق. بطاقتان تعطيان السؤال الذي يحسمه كل مستوى وما لا يقوله. مثال افتراضي.',
      header: 'مثال افتراضي · نضيف سطراً واحداً: وقت التسليم',
      levels: ['رسم أولي', 'مخطط', 'تصميم', 'نموذج تفاعلي', 'تطبيق'], hour: 'التسليم نحو ' + I('10:30'), wire: ['عنوان الشاشة', 'اسم المنتج', 'الإجراء'],
      sent: ['أُرسلت', 'المستودع يحضّرها'], notif: ['الطلبية ' + I(2041), 'في الطريق إلى المحل'],
      materials: ['قلم وورقة', 'إطارات رمادية', 'شاشة مرسومة', 'شاشة تُنقر', 'شاشة في الخدمة'],
      things: ['الخط على الورقة', 'الإطارات المجاورة', 'مكوّن «السطر»', 'حالاته: فارغ، خطأ، طويل', 'النصوص بثلاث لغات', 'المسار بين الشاشات', 'كود الشاشة', 'الطلبيات المسجلة', 'عمليات تحقق تُعاد', 'الهواتف المجهّزة من قبل'],
      unit: ['خيط', 'خيط', 'خيوط', 'خيوط', 'خيوط'], heads: ['السؤال الذي يحسمه', 'ما لا يقوله'], cardMax: 44,
      cards: [
        ['عمّ تتحدث الشاشة، وماذا نفعل بعدها مباشرة؟', 'هل يتسع لها هاتف، وهل يفهمها الناس من دونك.'],
        ['أي معلومات، وبأي ترتيب، وأيها أولاً؟', 'القراءة الفعلية: نصوص حقيقية، وعربية، وشمس، وحروف كبيرة.'],
        ['كيف تبدو كل شاشة في كل حالة من حالاتها؟', 'هل يجد الشخص وحده طريقه من شاشة إلى أخرى.'],
        ['هل ينهي خمسة أشخاص مهمتهم دون مساعدة؟', 'السرعة والشبكة والبيانات الحقيقية والمرة المئة.'],
        ['هل يُنجز العمل كل يوم بطلبيات حقيقية؟', 'هل كنا بحاجة إلى هذه الشاشة. مكان هذا السؤال في الرسم الأولي.'],
      ],
      line1: 'السطر نفسه يشد خيطاً واحداً في الرسم الأولي، وعشرة في تطبيق في الخدمة.', note: 'مثال افتراضي · الخيوط هي المرسومة هنا، ولا آجال مقيسة.',
    },
    carte: {
      title: 'خريطة الشاشات، وما يختبئ تحتها',
      alt: 'خريطة شاشات لتطبيق طلب من مستودع، مثال افتراضي. شاشة دخول ثم ثلاثة أدوار: الزبون (المنتجات، السلة، أُرسلت، طلبياتي)، ومسؤول المستودع (الواردة، التحضير، النواقص، الحسابات)، والموصّل (الجولة، التسليم، الإثبات). تحت كل شاشة مربعات: عادي، انتظار، خطأ، فارغ، دون شبكة، العربية. في المجموع 12 شاشة و64 حالة.',
      header: 'مثال افتراضي · الطلب من مستودع · أضف دوراً ثم قيداً',
      login: 'الدخول', legend: ['عادي', 'انتظار', 'خطأ', 'فارغ', 'دون شبكة', 'العربية'], roles: ['الزبون', 'مسؤول المستودع', 'الموصّل'],
      screens: { client: ['المنتجات', 'السلة', 'أُرسلت', 'طلبياتي'], chef: ['الواردة', 'التحضير', 'النواقص', 'الحسابات'], livreur: ['الجولة', 'التسليم', 'الإثبات'] },
      totals: ['شاشات', 'حالات تُرسم'],
      line1: 'في المجموع ' + I(12) + ' شاشة و' + I(64) + ' حالة. والعمل يُقرأ في العدد الثاني.', note: 'مثال افتراضي · المجموعان يعدّان الشاشات والمربعات المضاءة.',
    },
  },
};
// the levels figure reuses the order screen of the days figure
['fr', 'en', 'ar'].forEach((l) => { STRINGS[l].niveaux.screen = STRINGS[l].jours.screen; });
