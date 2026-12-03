// Bespoke animated figures for the 2027 post "Refonte site web en Algérie" (a redesign is a house move with a forwarding address).
// Envelopes, letterboxes, postmarks, a sorting funnel, a launch clock and a postmaster's graph paper.
//  coverArt():  the cover; an old wall of letterboxes, envelopes with a yellow forwarding sticker, the new building.
//  lundi():     five working days before and after launch, then five old addresses still in circulation, four behind a 404 door.
//  tri():       reader-driven choice (data-choice): six situations of an old page; the envelope falls into one of four trays.
//  chaine():    reader-driven range (data-v, 1 to 10): one postmark per redirect hop, the added wait and the verdict.
//  panneau():   reader-driven toggles (data-t-*): six preparations; 24 letterboxes open or not, three lamps. Total = reach().
//  matin():     launch morning; a clock hand visits eight stops, rows light up in turn.
//  semaines():  reader-driven choice (data-choice): four stories of ten weeks; visits and forms drawn from WEEKS.
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 26 px.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './refonte-strings.mjs';

export const STRINGS = DRAWN;
const KRAFT = '#C9A06A';
const KRAFTD = '#7B5A2E';
const PAPER = '#F8F1E0';
const RED = '#D0392B';
const REDL = '#FF8F80';
const BLUE = '#2C5CA6';
const BLUEL = '#8DB9F2';
const BRASS = '#F2C14E';
const GREEN = '#2F9459';
const GREENL = '#7ED9A2';
const STEEL = '#3C4653';
const RUST = '#C2570C';
const INK = '#20252D';
const DEEP = '#12171E';
const EDGE = '#37414D';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
// Latin addresses keep their own direction inside Arabic figures
const ad = (c, x, y, str, o = {}) => tx(c, x, y, c.rtl ? I(str) : str, o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const poly = (c, pts, fill, stroke = 'none', sw = 1) => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// French spacing before ? ! : ; stays with its word when the text wraps
const lines = (c, x, y, str, max, n, dy, o) => wrap(str.replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l.replace(/~/g, ' '), o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 27, fill: C.fg }) + tx(c, 80, y + 42, t.note, { size: 26, fill: C.fg55 });
const head = (c, t, H) => open(H, t.title, t.alt) + heading(c, t.title, 68) + tx(c, 80, 114, t.header, { size: 26, fill: C.accent });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
// airmail edge: red and blue slanted bars along the top and bottom of a paper
const airmail = (c, x, y, w, h) => {
  let s = '';
  for (let k = 0, p = x + 12; p < x + w - 40; k += 1, p += 46) {
    const col = k % 2 ? BLUE : RED;
    s += poly(c, [[p + 8, y + 1], [p + 34, y + 1], [p + 26, y + 11], [p, y + 11]], col) + poly(c, [[p + 8, y + h - 11], [p + 34, y + h - 11], [p + 26, y + h - 1], [p, y + h - 1]], col);
  }
  return s;
};
// a small envelope centred on (x, y)
const letter = (c, x, y, w = 74, h = 50, sticker = true) => rect(c, x - w / 2, y - h / 2, w, h, { fill: PAPER, stroke: KRAFTD, sw: 2, r: 5 }) + curve(c, `M ${x - w / 2 + 3} ${y - h / 2 + 4} L ${x} ${y + 4} L ${x + w / 2 - 3} ${y - h / 2 + 4}`, KRAFTD, 2) + (sticker ? rect(c, x - w / 2 + 8, y + 6, w * 0.5, 14, { fill: BRASS, stroke: '#8A6410', sw: 1.2, r: 2 }) : '');
// a letterbox: open = green, envelope in the slot; shut = grey
const box = (c, x, y, w, h, ok) => rect(c, x, y, w, h, { fill: ok ? '#1F6B41' : '#262D36', stroke: ok ? GREENL : '#5A6572', sw: 2, r: 14 }) + rect(c, x + 14, y + 30, w - 28, 10, { fill: '#0B0E12', stroke: 'none', r: 4 }) + (ok ? rect(c, x + 22, y + 10, w - 44, 28, { fill: PAPER, stroke: KRAFTD, sw: 1.5, r: 3 }) + rect(c, x + 14, y + 36, w - 28, 10, { fill: '#134A2C', stroke: 'none', r: 4 }) : '');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'rfc'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 26, fill: C.accent }) + tx(c, 1120, 92, 'symloop.com', { size: 26, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 168 + i * 68, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 288 + i * 36, l, { size: 27, fill: C.fg70 }); });
  // the old wall
  s += rect(c, 80, 392, 300, 216, { fill: '#5B4630', stroke: '#2C2012', sw: 3, r: 4 });
  [0, 1, 2, 3, 4, 5].forEach((k) => {
    const x = 98 + (k % 3) * 92; const y = 406 + Math.floor(k / 3) * 100;
    s += rect(c, x, y, 80, 86, { fill: STEEL, stroke: '#14181D', sw: 2, r: 12 }) + rect(c, x + 12, y + 20, 56, 9, { fill: '#0B0E12', stroke: 'none', r: 4 }) + seg(c, x + 26, y + 46, x + 54, y + 70, '#98A2AE', 4) + seg(c, x + 54, y + 46, x + 26, y + 70, '#98A2AE', 4);
  });
  s += tx(c, 230, 648, t.old, { size: 28, fill: C.fg70, anchor: 'middle' });
  // the new building
  s += poly(c, [[806, 396], [970, 350], [1134, 396]], '#1B4F8A', '#0D2A4C', 3) + rect(c, 826, 396, 288, 212, { fill: '#E9EEF5', stroke: '#8FA6C2', sw: 3, r: 4 });
  [0, 1, 2, 3].forEach((k) => { s += box(c, 848 + (k % 2) * 130, 412 + Math.floor(k / 2) * 96, 114, 84, true); });
  s += tx(c, 970, 648, t.neu, { size: 28, fill: C.fg, anchor: 'middle' });
  // the forwarding line and its envelopes
  s += curve(c, 'M 394 510 Q 600 420 806 506', BRASS, 4, ' stroke-dasharray="4 14"') + poly(c, [[796, 484], [822, 512], [786, 516]], BRASS);
  css.push(`@keyframes ${P}-f{0%,100%{transform:translate(0px,0px) rotate(-6deg)}50%{transform:translate(${sg * 30}px,-12px) rotate(3deg)}}`);
  [[462, 452], [600, 422], [738, 450]].forEach(([x, y], k) => { s += `<g style="transform-box:fill-box;transform-origin:center;animation:${P}-f ${f1(3.6 + k * 0.5)}s ease-in-out ${f1(k * 0.4)}s infinite">` + letter(c, x, y, 108, 72) + '</g>'; });
  s += rect(c, 426, 548, 348, 58, { fill: BRASS, stroke: '#8A6410', sw: 2, r: 4 }) + tx(c, 600, 587, t.sticker, { size: 29, fill: '#3A2A05', weight: 500, anchor: 'middle' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the Monday after ───────────────────────────────────────────────────
export const BEFORE = [6, 7, 5, 6, 4];
export const AFTER = [2, 1, 2, 1, 1];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const ROUTES = [['/porte-sectionnelle.html', 0], ['/promo-camion', 0], ['/catalogue-2021.pdf', 0], ['/produit.php?id=14', 0], ['/', 1]];

export function lundi(t, rtl) {
  const c = ctx(rtl); const P = 'rfl'; const css = []; const H = 1196; const sg = rtl ? -1 : 1;
  let s = head(c, t, H);
  css.push(`@keyframes ${P}-rg{0%,100%{transform:rotate(-13deg)}50%{transform:rotate(13deg)}}@keyframes ${P}-bk{0%,8%{transform:translateX(0px)}46%{transform:translateX(${sg * 92}px)}54%{transform:translateX(${sg * 78}px)}92%,100%{transform:translateX(0px)}}@keyframes ${P}-in{0%,10%,100%{transform:translateX(0px)}60%,90%{transform:translateX(${sg * 92}px)}}`);
  const bell = (px, py, on) => `<g transform="translate(${f1(px)} ${f1(py)})"><path d="M-11 8Q-8 5 -8 -3A8 8 0 0 1 8 -3Q8 5 11 8Z" fill="${on ? BRASS : 'none'}" stroke="${on ? '#8A6410' : '#56616E'}" stroke-width="1.8"${on ? '' : ' stroke-dasharray="3 4"'}/>${on ? `<circle cx="0" cy="11" r="3.4" fill="${BRASS}"/>` : ''}</g>`;
  const week = (y, label, arr, color) => {
    s += tx(c, 80, y, label, { size: 29, fill: color, weight: 500 });
    arr.forEach((n, i) => {
      const x = 80 + i * 210;
      s += rect(c, x, y + 18, 200, 112, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 10 }) + tx(c, x + 20, y + 60, t.days[i], { size: 27, fill: C.fg70 });
      for (let k = 0; k < BEFORE[i]; k += 1) {
        const on = k < n; const bx = c.X(x + 30 + k * 24);
        s += `<g style="transform-origin:${f1(bx)}px ${y + 84}px;animation:${on ? `${P}-rg ${f1(0.9 + (k % 3) * 0.2)}s ease-in-out infinite` : 'none'}">` + bell(bx, y + 98, on) + '</g>';
      }
    });
  };
  week(164, t.before(num(c, sum(BEFORE))), BEFORE, C.fg);
  week(338, t.after(num(c, sum(AFTER))), AFTER, REDL);
  s += tx(c, 80, 526, t.routesHead, { size: 29, fill: BRASS, weight: 500 });
  ROUTES.forEach(([a, ok], i) => {
    const y = 546 + i * 104;
    s += rect(c, 80, y, 1040, 92, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 10 }) + tx(c, 104, y + 56, t.routes[i], { size: 28, fill: C.fg });
    s += seg(c, 800, y + 46, 962, y + 46, ok ? GREENL : '#5A6572', 3, ' stroke-dasharray="4 10"');
    s += `<g style="animation:${ok ? `${P}-in` : `${P}-bk`} 4s ease-in-out ${f1(i * 0.35)}s infinite">` + rect(c, 410, y + 14, 372, 64, { fill: PAPER, stroke: KRAFTD, sw: 2, r: 6 }) + airmail(c, 410, y + 14, 372, 64) + ad(c, 596, y + 55, a, { size: 27, fill: INK, weight: 500, anchor: 'middle' }) + '</g>';
    s += rect(c, 972, y + 8, 128, 76, { fill: ok ? '#1F6B41' : '#3A1512', stroke: ok ? GREENL : RED, sw: 2.5, r: 6 }) + (ok ? tx(c, 1036, y + 56, t.open, { size: 27, fill: '#E7FFF0', weight: 500, anchor: 'middle' }) : ad(c, 1036, y + 58, '404', { size: 36, font: 'serif', fill: REDL, anchor: 'middle' }));
  });
  s += footer(c, t, 1116);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the sorter ─────────────────────────────────────────────────────────
export const SIT = ['demande', 'double', 'ancien', 'qr', 'arrete', 'vide'];
// tray reached: 0 keep, 1 redirect, 2 merge, 3 retire
export const TRAY = { demande: 0, double: 2, ancien: 1, qr: 1, arrete: 3, vide: 3 };
export const MAPLINE = {
  demande: ['/porte-sectionnelle.html', '/porte-sectionnelle.html'],
  double: ['/porte-garage-alger.html', '/porte-sectionnelle.html'],
  ancien: ['/produit.php?id=14', '/portes-rapides/'],
  qr: ['/promo-camion', '/devis/'],
  arrete: ['/location-nacelle.html', '410'],
  vide: ['/page-test-3.html', '410'],
};
const S_DEF = 'ancien';

export function tri(t, rtl, st = S_DEF) {
  const c = ctx(rtl); const P = 'rft'; const css = []; const H = 1262;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-go{to{stroke-dashoffset:-60}}@keyframes ${P}-pk{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}`);
  SIT.forEach((k) => css.push(`[data-choice="${k}"] svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => SIT.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // the envelope being sorted
  s += rect(c, 88, 156, 1040, 238, { fill: '#2A2418', stroke: 'none', r: 10 }) + rect(c, 80, 146, 1040, 238, { fill: PAPER, stroke: KRAFTD, sw: 2, r: 10 }) + airmail(c, 80, 146, 1040, 238);
  s += rect(c, 962, 182, 124, 104, { fill: BRASS, stroke: '#8A6410', sw: 2, r: 3, dash: '7 5' }) + poly(c, [[984, 262], [1024, 204], [1064, 262]], '#8A6410') + rect(c, 1002, 240, 44, 30, { fill: BRASS, stroke: '#8A6410', sw: 2 }) + circle(c, 968, 270, 46, { stroke: 'rgba(32,37,45,.55)', sw: 3 }) + circle(c, 968, 270, 34, { stroke: 'rgba(32,37,45,.4)', sw: 2 });
  s += tx(c, 112, 204, t.oldLabel, { size: 26, fill: BLUE, weight: 500 });
  each((k, i) => ad(c, 112, 260, MAPLINE[k][0], { size: 42, font: 'serif', fill: INK }) + tx(c, 112, 312, t.facts[i][0], { size: 29, fill: INK, weight: 400 }) + tx(c, 112, 354, t.facts[i][1], { size: 28, fill: '#5A5140', weight: 400 }));
  // funnel, four chutes, four trays
  const TX = (j) => 205 + j * 263.3; const TY = 690;
  const path = (j) => `M 600 470 C 600 560 ${f1(TX(j))} 540 ${f1(TX(j))} ${TY - 30}`;
  [0, 1, 2, 3].forEach((j) => { s += curve(c, path(j), '#2B323B', 30) + curve(c, path(j), '#171C22', 22); });
  each((k) => curve(c, path(TRAY[k]), BRASS, 22) + curve(c, path(TRAY[k]), '#7A5508', 5, ` stroke-dasharray="14 16" style="animation:${P}-go 1.2s linear infinite"`));
  s += poly(c, [[500, 412], [700, 412], [634, 476], [566, 476]], KRAFT, KRAFTD, 3) + poly(c, [[488, 402], [712, 402], [700, 418], [500, 418]], KRAFTD);
  const TCOL = [GREENL, BLUEL, BRASS, REDL];
  const front = (x, fill, stroke, sw) => poly(c, [[x - 108, TY + 34], [x + 108, TY + 34], [x + 96, TY + 92], [x - 96, TY + 92]], fill, stroke, sw);
  [0, 1, 2, 3].forEach((j) => {
    const x = TX(j);
    s += poly(c, [[x - 112, TY - 22], [x + 112, TY - 22], [x + 96, TY + 92], [x - 96, TY + 92]], '#3B2C18', KRAFTD, 3) + [0, 1].map((q) => letter(c, x - 42 + q * 84, TY + 26, 78, 54, false)).join('') + front(x, '#5A4325', KRAFTD, 2) + tx(c, x, TY + 136, t.trays[j], { size: 30, fill: C.fg70, anchor: 'middle' });
  });
  each((k) => {
    const j = TRAY[k]; const x = TX(j);
    return front(x, '#7A5B2E', TCOL[j], 4) + `<g style="transform-box:fill-box;transform-origin:center;animation:${P}-pk 2.2s ease-in-out infinite">` + letter(c, x, TY - 20, 100, 66) + '</g>' + `<rect x="${f1(c.X(x) - 110)}" y="${TY + 106}" width="220" height="42" fill="#000000"/>` + tx(c, x, TY + 136, t.trays[j], { size: 31, fill: TCOL[j], weight: 500, anchor: 'middle' }) + seg(c, x - 60, TY + 154, x + 60, TY + 154, TCOL[j], 4);
  });
  // the decision
  s += rect(c, 80, 872, 1040, 272, { fill: DEEP, stroke: KRAFT, sw: 2, r: 12 });
  each((k, i) => {
    const [a, b] = MAPLINE[k]; const A = c.rtl ? I(a) : a; const B = c.rtl ? I(b) : b;
    const line = b === '410' ? `${A}${t.sep}${t.gone}` : a === b ? `${A}${t.sep}${t.same}` : c.rtl ? `${A} ← ${B}` : `${A} → ${B}`;
    return tx(c, 108, 926, t.titles[i], { size: 36, font: 'serif', fill: TCOL[TRAY[k]] }) + lines(c, 108, 976, t.why[i], t.cardMax, 2, 42, { size: 29, fill: C.fg }) + tx(c, 108, 1072, t.mapLabel, { size: 26, fill: C.fg55 }) + tx(c, 108, 1116, line, { size: 30, fill: BRASS, weight: 500 });
  });
  s += footer(c, t, 1190);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the chain of redirects ─────────────────────────────────────────────
// constructed example: wait added by each stop, in tenths of a second
export const HOP = 3; const HMAX = 10; const H_DEF = 4;
// 0 direct, 1 up to three, 2 four (still fewer than five), 3 five and more
export const band = (v) => (v === 1 ? 0 : v <= 3 ? 1 : v === 4 ? 2 : 3);
const BCOL = [GREENL, BRASS, '#F59A3C', REDL];
const sec = (v, loc) => { const x = ((v * HOP) / 10).toFixed(1); return loc === 'fr' ? x.replace('.', ',') : loc === 'ar' ? I(x.replace('.', ',')) : x; };

export function chaine(t, rtl, v0 = H_DEF) {
  const c = ctx(rtl); const P = 'rfh'; const css = []; const H = 1236;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .25s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-st{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}`);
  for (let k = 1; k <= HMAX; k += 1) { const from = Array.from({ length: HMAX - k + 1 }, (_, i) => k + i); css.push(`${from.map((v) => `[data-v="${v}"] svg .${P}-g${k}`).join(',')}{opacity:1}${from.map((v) => `[data-v="${v}"] svg .${P}-h${k}`).join(',')}{opacity:0}[data-v="${k}"] svg .${P}-s${k}{opacity:1}`); }
  s += rect(c, 88, 156, 1040, 650, { fill: '#2A2418', stroke: 'none', r: 10 }) + rect(c, 80, 146, 1040, 650, { fill: PAPER, stroke: KRAFTD, sw: 2, r: 10 }) + airmail(c, 80, 146, 1040, 650);
  s += tx(c, 112, 204, t.from, { size: 27, fill: '#5A5140', weight: 400 }) + ad(c, 112, 250, '/porte-sectionnelle.html', { size: 36, font: 'serif', fill: INK });
  const CX = (k) => 190 + (k % 5) * 205; const CY = (k) => 356 + Math.floor(k / 5) * 226;
  t.hops.forEach((h, k) => {
    const x = CX(k); const y = CY(k); const px = c.X(x); const n = k + 1; const col = ['#1E7B48', '#8A6410', '#B45A10', RED][band(n)];
    if (k % 5 < 4) s += seg(c, x + 78, y, x + 128, y, '#B9AD93', 4, ' stroke-dasharray="3 12"');
    s += `<g class="${P}-t ${P}-o ${P}-h${n}" opacity="${v0 >= n ? 0 : 1}"><circle cx="${f1(px)}" cy="${y}" r="60" fill="none" stroke="#C9BEA4" stroke-width="3" stroke-dasharray="6 9"/>` + tx(c, x, y + 14, num(c, n), { size: 40, font: 'serif', fill: '#B3A78C', anchor: 'middle' }) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-g${n}" data-hop="${n}" opacity="${v0 >= n ? 1 : 0}"><g style="transform-origin:${f1(px)}px ${y}px;animation:${P}-st ${f1(2.4 + (k % 4) * 0.3)}s ease-in-out infinite"><circle cx="${f1(px)}" cy="${y}" r="62" fill="none" stroke="${col}" stroke-width="5"/><circle cx="${f1(px)}" cy="${y}" r="48" fill="none" stroke="${col}" stroke-width="2.5"/><circle cx="${f1(px)}" cy="${y}" r="55" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="2 9"/>` + tx(c, x, y + 16, num(c, n), { size: 46, font: 'serif', fill: col, anchor: 'middle' }) + '</g></g>';
    s += tx(c, x, y + 102, h, { size: 26, fill: INK, weight: 400, anchor: 'middle' });
  });
  s += tx(c, 112, 750, t.to, { size: 28, fill: '#5A5140', weight: 400 });
  // the wait
  const bw = 104; const by = 866;
  s += tx(c, 80, 846, t.waitHead, { size: 28, fill: C.fg70 });
  for (let k = 1; k <= HMAX; k += 1) s += rect(c, 80 + (k - 1) * bw + 2, by, bw - 4, 46, { fill: '#161B21', stroke: BCOL[band(k)], sw: 1.5, r: 6 }) + `<g class="${P}-t ${P}-x ${P}-g${k}" opacity="${v0 >= k ? 1 : 0}">` + rect(c, 80 + (k - 1) * bw + 2, by, bw - 4, 46, { fill: BCOL[band(k)], stroke: 'none', r: 6 }) + '</g>';
  s += rect(c, 80, 940, 1040, 176, { fill: DEEP, stroke: KRAFT, sw: 2, r: 12 });
  for (let k = 1; k <= HMAX; k += 1) {
    const b = band(k);
    s += `<g class="${P}-t ${P}-x ${P}-s${k}" data-band="${b}" opacity="${k === v0 ? 1 : 0}">` + tx(c, 1092, 998, t.secs(sec(k, t.loc)), { size: 40, font: 'serif', fill: BCOL[b], anchor: 'end' }) + tx(c, 108, 996, t.verdict[b][0], { size: 34, font: 'serif', fill: BCOL[b] }) + lines(c, 108, 1048, t.verdict[b][1], t.cardMax, 2, 42, { size: 28, fill: C.fg }) + '</g>';
  }
  s += footer(c, t, 1164);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 4. twenty-four letterboxes ────────────────────────────────────────────
export const PREP = ['pages', 'pdf', 'papier', 'noindex', 'formulaire', 'mesure'];
export const PREP_ON = ['pages', 'formulaire'];
export const GROUPS = { same: 6, pages: 10, pdf: 4, papier: 4 };
export const reach = (st) => GROUPS.same + ['pages', 'pdf', 'papier'].reduce((a, k) => a + (st[k] ? GROUPS[k] : 0), 0);
export const TOTAL = 24;

export function panneau(t, rtl, on0 = PREP_ON) {
  const c = ctx(rtl); const P = 'rfp'; const css = []; const H = 1090; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-fl{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}}@keyframes ${P}-gl{0%,100%{opacity:.45}50%{opacity:1}}`);
  PREP.forEach((k) => css.push(`[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-of-${k}{opacity:0}`));
  // score, eight combinations
  s += rect(c, 80, 140, 1040, 116, { fill: DEEP, stroke: KRAFT, sw: 2, r: 12 }) + tx(c, 310, 190, t.score[0], { size: 31, fill: C.fg }) + tx(c, 310, 232, t.score[1], { size: 27, fill: C.fg55 });
  for (let m = 0; m < 8; m += 1) {
    const st = { pages: !!(m & 1), pdf: !!(m & 2), papier: !!(m & 4) }; const n = reach(st);
    const sel = ['pages', 'pdf', 'papier'].map((k) => (st[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('');
    css.push(`div${sel}>svg .${P}-n${m}{opacity:1}`);
    const base = ['pages', 'pdf', 'papier'].every((k) => st[k] === on(k));
    s += `<g class="${P}-t ${P}-x ${P}-n${m}" data-reach="${n}" opacity="${base ? 1 : 0}">` + tx(c, 190, 220, c.rtl ? I(`${n}/${TOTAL}`) : `${n}/${TOTAL}`, { size: 64, font: 'serif', fill: n >= 20 ? GREENL : n >= 14 ? BRASS : REDL, anchor: 'middle' }) + '</g>';
  }
  const pitch = 105.3; const W0 = 92; const BH = 92;
  const one = (x, y, ok, i) => box(c, x, y, W0, BH, ok) + (ok ? `<g style="animation:${P}-fl ${f1(2 + (i % 4) * 0.3)}s ease-in-out infinite">` + rect(c, x + W0 - 8, y - 6, 8, 34, { fill: BRASS, stroke: '#8A6410', sw: 1, r: 2 }) + '</g>' + `<path d="M${f1(c.X(x + W0 / 2) - 13)} ${y + 68}l9 9l17 -18" fill="none" stroke="#E7FFF0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ad(c, x + W0 / 2, y + 78, '404', { size: 29, fill: REDL, weight: 500, anchor: 'middle' }));
  const row = (x, y, n, key, label) => {
    s += tx(c, x, y - 18, label, { size: 28, fill: C.fg70 });
    for (let i = 0; i < n; i += 1) {
      const bx = x + i * pitch;
      if (!key) s += one(bx, y, true, i);
      else s += `<g class="${P}-t ${P}-o ${P}-of-${key}" opacity="${on(key) ? 0 : 1}">${one(bx, y, false, i)}</g><g class="${P}-t ${P}-x ${P}-on-${key}" data-box="${key}" opacity="${on(key) ? 1 : 0}">${one(bx, y, true, i)}</g>`;
    }
  };
  row(80, 324, 6, null, t.rows[0]); row(80, 474, 10, 'pages', t.rows[1]); row(80, 624, 4, 'pdf', t.rows[2]); row(711.8, 624, 4, 'papier', t.rows[3]);
  s += seg(c, 598, 586, 598, 716, EDGE, 2);
  // three lamps
  ['noindex', 'formulaire', 'mesure'].forEach((k, j) => {
    const x = 80 + j * 352; const y = 758;
    const lamp = (ok) => rect(c, x, y, 336, 196, { fill: DEEP, stroke: ok ? GREENL : RED, sw: 2, r: 12 }) + circle(c, x + 52, y + 56, 26, { fill: ok ? GREEN : '#4A1612', stroke: ok ? GREENL : REDL, sw: 3 }) + (ok ? `<circle cx="${f1(c.X(x + 52))}" cy="${y + 56}" r="34" fill="none" stroke="${GREENL}" stroke-width="3" style="animation:${P}-gl 2s ease-in-out infinite"/><path d="M${f1(c.X(x + 52) - 11)} ${y + 56}l8 8l14 -16" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : seg(c, x + 42, y + 46, x + 62, y + 66, '#FFFFFF', 4) + seg(c, x + 62, y + 46, x + 42, y + 66, '#FFFFFF', 4)) + tx(c, x + 100, y + 66, t.lamps[j][0], { size: 29, fill: ok ? GREENL : REDL, weight: 500 }) + t.lamps[j][ok ? 1 : 2].map((l, q) => tx(c, x + 24, y + 126 + q * 40, l, { size: 27, fill: C.fg })).join('');
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">${lamp(false)}</g><g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">${lamp(true)}</g>`;
  });
  s += footer(c, t, 1010);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 5. launch morning ─────────────────────────────────────────────────────
export const HOURS = ['06:30', '07:00', '07:30', '08:00', '09:00', '10:00', '12:00', '17:00'];
export function matin(t, rtl) {
  const c = ctx(rtl); const P = 'rfm'; const css = []; const H = 1196;
  let s = head(c, t, H);
  // hour-hand angle of each stop; the hand is drawn at 07:00 and the animation is relative to it
  const ang = HOURS.map((h) => { const [a, b] = h.split(':').map(Number); return (a * 60 + b) / 2 - 210; }); const n = HOURS.length; const D = f1(n * 1.8);
  css.push(`@keyframes ${P}-hd{${ang.map((a, i) => `${f1((i / n) * 100)}%,${f1((i / n) * 100 + 9)}%{transform:rotate(${a}deg)}`).join('')}100%{transform:rotate(${ang[n - 1]}deg)}}@keyframes ${P}-rw{0%,11%{opacity:1}12.5%,100%{opacity:0}}`);
  const cx = 290; const cy = 366; const px = c.X(cx); const R = 206;
  const at = (deg, r) => `${f1(px + Math.sin((deg * Math.PI) / 180) * r)} ${f1(cy - Math.cos((deg * Math.PI) / 180) * r)}`;
  s += circle(c, cx, cy, R + 14, { fill: KRAFTD, stroke: '#2C2012', sw: 3 }) + circle(c, cx, cy, R, { fill: PAPER, stroke: '#2C2012', sw: 3 });
  for (let k = 0; k < 60; k += 1) s += `<path d="M${at(k * 6, k % 5 ? 196 : 188)}L${at(k * 6, 202)}" stroke="${INK}" stroke-width="${k % 5 ? 1.5 : 4}"/>`;
  for (let k = 1; k <= 12; k += 1) { const [x, y] = at(k * 30, 162).split(' ').map(Number); s += `<text x="${f1(x)}" y="${f1(y + 12)}" style="font-family:Georgia,serif;font-size:36px" fill="${INK}" text-anchor="middle">${k}</text>`; }
  s += `<path d="M${at(195, 122)}A122 122 0 0 1 ${at(300, 122)}" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round" opacity=".5"/>`;
  s += `<g transform="rotate(210 ${f1(px)} ${cy})"><g style="transform-origin:${f1(px)}px ${cy}px;animation:${P}-hd ${D}s cubic-bezier(.5,0,.3,1) infinite"><path d="M${f1(px - 10)} ${cy + 30}L${f1(px - 6)} ${cy - 110}L${f1(px)} ${cy - 136}L${f1(px + 6)} ${cy - 110}L${f1(px + 10)} ${cy + 30}Z" fill="${BLUE}" stroke="#12294B" stroke-width="2"/></g></g>` + circle(c, cx, cy, 14, { fill: BRASS, stroke: '#8A6410', sw: 3 });
  // the way back
  s += rect(c, 80, 620, 420, 416, { fill: DEEP, stroke: BRASS, sw: 2, r: 12 }) + tx(c, 106, 674, t.backTitle, { size: 33, font: 'serif', fill: BRASS });
  t.back.forEach((l, i) => { s += tx(c, 106, 728 + i * 42, l, { size: 28, fill: C.fg }); });
  s += rect(c, 146, 956, 288, 26, { fill: '#2B323B', stroke: '#5A6572', sw: 2, r: 13 }) + seg(c, 200, 968, 240, 898, KRAFT, 12) + circle(c, 244, 890, 18, { fill: RED, stroke: '#4A0F08', sw: 3 }) + circle(c, 200, 969, 14, { fill: BRASS, stroke: '#8A6410', sw: 2 }) + tx(c, 290, 1020, t.lever, { size: 26, fill: C.fg55, anchor: 'middle' });
  HOURS.forEach((h, i) => {
    const y = 140 + i * 113;
    s += rect(c, 540, y, 580, 102, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 10 }) + `<rect x="${f1(c.RX(540, 580))}" y="${y}" width="580" height="102" rx="10" fill="none" stroke="${BRASS}" stroke-width="3.5" opacity="${i === 1 ? 1 : 0}" style="animation:${P}-rw ${D}s linear ${f1(i * 1.8)}s infinite"/>`;
    s += ad(c, 562, y + 62, h, { size: 34, font: 'serif', fill: BRASS }) + t.rows[i].map((l, q) => tx(c, 676, y + 43 + q * 39, l, { size: 27, fill: C.fg })).join('');
  });
  s += footer(c, t, 1106);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 6. ten weeks, four stories ────────────────────────────────────────────
export const STORY = ['normal', 'noindex', 'adresses', 'formulaire'];
// constructed example: two weeks before launch, eight after. v = visits from Google (100 = before), f = forms received in the week
export const WEEKS = {
  normal: { v: [100, 98, 84, 76, 79, 85, 90, 93, 96, 98], f: [14, 13, 12, 10, 11, 12, 12, 13, 13, 14] },
  noindex: { v: [100, 98, 82, 54, 31, 17, 10, 6, 4, 3], f: [14, 13, 11, 7, 4, 2, 1, 1, 0, 0] },
  adresses: { v: [100, 98, 63, 49, 43, 39, 37, 36, 35, 35], f: [14, 13, 7, 6, 5, 4, 4, 4, 4, 4] },
  formulaire: { v: [100, 98, 86, 79, 83, 88, 92, 94, 96, 97], f: [14, 13, 0, 0, 0, 0, 0, 0, 0, 0] },
};
const W_DEF = 'normal';

export function semaines(t, rtl, st = W_DEF) {
  const c = ctx(rtl); const P = 'rfw'; const css = []; const H = 1330;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-dr{0%{stroke-dasharray:0 1600}100%{stroke-dasharray:1600 0}}`);
  STORY.forEach((k) => css.push(`[data-choice="${k}"] svg .${P}-c-${k}{opacity:1}[data-choice="${k}"] svg .${P}-c-${k} .${P}-an{animation:${P}-dr 1.4s ease-out both}`));
  const each = (fn) => STORY.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const X = (i) => 172 + i * 98; const Y = (v) => 628 - v * 4; const K = 2.6;
  s += rect(c, 80, 146, 1040, 560, { fill: PAPER, stroke: KRAFTD, sw: 2, r: 8 });
  for (let x = 104; x < 1112; x += 24.5) s += seg(c, x, 152, x, 700, 'rgba(44,92,166,.13)', 1);
  for (let y = 164; y < 704; y += 22) s += seg(c, 84, y, 1116, y, 'rgba(44,92,166,.13)', 1);
  s += seg(c, 120, 628, 1100, 628, INK, 2.5);
  const lx = (X(1) + X(2)) / 2;
  s += seg(c, lx, 168, lx, 628, RED, 3, ' stroke-dasharray="4 10"') + tx(c, lx + 16, 196, t.launch, { size: 27, fill: RED, weight: 500 });
  t.weeks.forEach((w, i) => { s += tx(c, X(i), 676, w, { size: 26, fill: INK, weight: 400, anchor: 'middle' }); });
  const pathOf = (arr, k) => `M ${arr.map((v, i) => `${X(i)} ${f1(Y(v * k))}`).join(' L ')}`;
  each((k) => {
    const { v, f } = WEEKS[k]; const n = 9;
    let g = curve(c, pathOf(v, 1), BLUE, 6, ` class="${P}-an"`) + curve(c, pathOf(f, K), RUST, 6, ` class="${P}-an"`);
    v.forEach((q, i) => { g += circle(c, X(i), Y(q), 8, { fill: BLUE, stroke: PAPER, sw: 2 }); });
    f.forEach((q, i) => { g += rect(c, X(i) - 8, Y(q * K) - 8, 16, 16, { fill: RUST, stroke: PAPER, sw: 2, r: 2 }); });
    const yv = Y(v[n]); const yf = Y(f[n] * K); const near = yf - yv < 50;
    g += tx(c, X(n), yv - (near ? 52 : 20), num(c, v[n]), { size: 30, fill: BLUE, weight: 500, anchor: 'middle' }) + tx(c, X(n), yf - 18, num(c, f[n]), { size: 30, fill: '#A0430A', weight: 500, anchor: 'middle' });
    g += tx(c, X(0), Y(v[0]) - 18, num(c, v[0]), { size: 30, fill: BLUE, weight: 500, anchor: 'middle' }) + tx(c, X(0), Y(f[0] * K) - 18, num(c, f[0]), { size: 30, fill: '#A0430A', weight: 500, anchor: 'middle' });
    return g;
  });
  s += seg(c, 84, 752, 140, 752, BLUEL, 7) + tx(c, 156, 761, t.legend[0], { size: 27, fill: C.fg70 }) + seg(c, 624, 752, 680, 752, '#F59A3C', 7) + tx(c, 696, 761, t.legend[1], { size: 27, fill: C.fg70 });
  [BLUEL, BRASS, GREENL].forEach((col, j) => {
    const y = 796 + j * 146;
    s += rect(c, 80, y, 1040, 134, { fill: DEEP, stroke: col, sw: 1.5, r: 12 }) + rect(c, 80, y, 10, 134, { fill: col, stroke: 'none', r: 4 }) + tx(c, 112, y + 42, t.cards[j], { size: 27, fill: col, weight: 500 });
    each((k, i) => lines(c, 112, y + 80, t.story[i][j], t.cardMax, 2, 38, { size: 28, fill: C.fg }));
  });
  s += footer(c, t, 1264);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function triControls(locale) {
  const t = lang(locale).tri; const d = STRINGS[loc(locale)].tri;
  return { type: 'choice', label: t.label, default: S_DEF, options: SIT.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const i = SIT.indexOf(st); return t.say(t.options[i], d.trays[TRAY[st]], d.why[i]); } };
}
export function chaineControls(locale) {
  const t = lang(locale).chaine; const l = loc(locale);
  return { type: 'range', label: t.label, min: 1, max: HMAX, step: 1, default: H_DEF, format: (v) => (l === 'ar' ? I(v) : String(v)), readout: (v) => t.say(v, sec(v, l), t.advice[band(v)]) };
}
export function panneauControls(locale) {
  const t = lang(locale).panneau;
  return { type: 'toggles', label: t.label, options: PREP.map((value, i) => ({ value, label: t.options[i], on: PREP_ON.includes(value) })), readout: (st) => t.say(reach(st), TOTAL, t.noindex[st.noindex ? 1 : 0], t.formulaire[st.formulaire ? 1 : 0], t.mesure[st.mesure ? 1 : 0]) };
}
export function semainesControls(locale) {
  const t = lang(locale).semaines;
  return { type: 'choice', label: t.label, default: W_DEF, options: STORY.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const { v, f } = WEEKS[st]; return t.say(t.options[STORY.indexOf(st)], Math.min(...v.slice(2)), v[9], f[9], t.next[STORY.indexOf(st)]); } };
}
