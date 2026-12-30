// Bespoke animated figures for the 2027 post "Appel d'offres site web en Algérie" (the technical specification of a
// public body's website or portal). A stone façade with lit and dark windows, two columns of stacked sheets, a home and a
// counter joined by trips, and a line map of old addresses.
//  coverArt():  the cover; a small façade whose windows light in turn, feeding two sheets (one per language) kept level.
//  facade():    reader-driven toggles (data-t-*): the roles written in the specification; six windows, one per section of
//               the site, light up when a role inside the body keeps the section. Who keeps what = HOLDS, count = held().
//  piles():     reader-driven range (data-v, 0 to 12): months after delivery; two columns of sheets, French and Arabic,
//               stacked month by month. Dotted sheets were never translated. Publications = PUB and PUB_AR, gap = gap().
//  demarche():  reader-driven choice (data-choice): what the site offers for one request (information page, form to
//               download, request tracked online); the user's trips between home and counter = TRIPS, and what has to be built.
//  lignes():    reader-driven choice (data-choice): what the specification writes about the old site; five links in
//               circulation run to a buffer stop, merge into the home page, or each reach the page that replaces the old one.
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './portailpublic-strings.mjs';

export const STRINGS = DRAWN;
const NIGHT = '#0B1716';
const PANEL = '#11221F';
const EDGE = '#2E5A50';
const STONE = '#EFE7D3';
const STONED = '#CFC3A4';
const INK = '#1A211E';
const LAMP = '#FFC857';
const GLOW = '#FFE9B0';
const MINT = '#6FE0B4';
const ROSE = '#FF9A8B';
const CLAY = '#E2674A';
const SKY = '#8EC5FF';
const VIOLET = '#C9B6FF';
const SLATE = '#8FA5A0';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const num = (c, n) => (c.rtl ? I(n) : String(n));
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const poly = (c, pts, fill, stroke = 'none', sw = 1) => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// wraps on an estimated width; French spacing before ? ! : ; stays with its word. Too many lines are reported to globalThis.__over.
const cut = (c, str, w, size) => wrap(String(str).replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), Math.floor(w / (size * (c.rtl ? 0.44 : 0.485)))).map((l) => l.replace(/~/g, ' '));
const fit = (c, x, y, str, w, size, n, dy, o = {}) => {
  const L = cut(c, str, w, size);
  if (L.length > n && globalThis.__over) globalThis.__over.push(`${n}<${L.length}: ${str}`);
  return L.slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, { size, ...o })).join('');
};
// one or two lines, centred on the row at height y
const two = (c, x, y, str, w, size, o = {}) => {
  const L = cut(c, str, w, size);
  if (L.length > 2 && globalThis.__over) globalThis.__over.push(`2<${L.length}: ${str}`);
  return L.length === 1 ? tx(c, x, y + 10, L[0], { size, ...o }) : L.slice(0, 2).map((l, k) => tx(c, x, y - 8 + k * 36, l, { size, ...o })).join('');
};
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + fit(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: LAMP });
const footer = (c, t, y) => fit(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + fit(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ppc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: LAMP }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-48}}@keyframes ${P}-win{0%,100%{opacity:.12}35%,75%{opacity:1}}@keyframes ${P}-ln{0%,12%{opacity:.15}40%,100%{opacity:1}}`);
  // the body's façade, six windows lighting in turn
  s += poly(c, [[80, 446], [230, 388], [380, 446]], PANEL, STONE, 3) + rect(c, 80, 446, 300, 20, { fill: STONE, stroke: 'none' }) + rect(c, 96, 466, 268, 130, { fill: NIGHT, stroke: EDGE, sw: 2 }) + rect(c, 64, 596, 332, 12, { fill: STONED, stroke: 'none' });
  for (let i = 0; i < 6; i += 1) {
    const x = 116 + (i % 3) * 84; const y = 480 + Math.floor(i / 3) * 56;
    s += rect(c, x, y, 60, 42, { fill: '#070D0C', stroke: EDGE, sw: 2, r: 3 }) + `<g style="animation:${P}-win 4.8s ease-in-out ${(i * 0.8).toFixed(1)}s infinite">` + rect(c, x, y, 60, 42, { fill: LAMP, stroke: STONE, sw: 2, r: 3 }) + '</g>';
  }
  s += curve(c, 'M 400 520 L 548 520', LAMP, 4, ` stroke-dasharray="8 16" style="animation:${P}-dash 2.2s linear infinite"`);
  // one sheet per language, kept level
  const LW = [176, 140, 164, 104];
  [0, 1].forEach((k) => {
    const x = 560 + k * 320;
    s += rect(c, x, 396, 240, 212, { fill: STONE, stroke: INK, sw: 3, r: 8 }) + rect(c, x, 396, 240, 58, { fill: k ? MINT : LAMP, stroke: INK, sw: 3, r: 8 }) + tx(c, x + 120, 436, t.labels[k], { size: 30, fill: INK, anchor: 'middle', weight: 500 });
    LW.forEach((w, q) => { const lx = k ? x + 216 - w : x + 24; s += `<g style="animation:${P}-ln 4.8s ease-in-out ${(q * 0.6).toFixed(1)}s infinite">` + rect(c, lx, 478 + q * 30, w, 12, { fill: q ? '#8C836C' : INK, stroke: 'none', r: 6 }) + '</g>'; });
  });
  s += curve(c, 'M 812 500 L 868 500', MINT, 4, ` stroke-dasharray="6 10" style="animation:${P}-dash 2.2s linear infinite"`) + curve(c, 'M 868 540 L 812 540', MINT, 4, ` stroke-dasharray="6 10" style="animation:${P}-dash 2.2s linear infinite"`);
  s += tx(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the façade: who keeps which section ────────────────────────────────
export const ROLES = ['com', 'marches', 'services', 'arabe', 'admin'];
export const F_ON = ['com'];
// the role that keeps each of the six sections (same order as the drawn `rubrics`)
export const HOLDS = ['marches', 'com', 'services', 'services', 'arabe', 'admin'];
export const held = (st) => HOLDS.filter((k) => st[k]).length;

export function facade(t, rtl, on0 = F_ON) {
  const c = ctx(rtl); const P = 'ppf'; const css = []; const H = 1070; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-gl{0%,100%{opacity:.2}50%{opacity:.9}}@keyframes ${P}-rot{to{transform:rotate(360deg)}}`);
  ROLES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-l-${k}{opacity:1}div[data-t-${k}]>svg .${P}-d-${k}{opacity:0}`));
  // pediment, frieze, wall, steps
  s += poly(c, [[80, 252], [600, 162], [1120, 252]], PANEL, STONE, 3) + circle(c, 600, 216, 16, { fill: 'none', stroke: STONED, sw: 3 });
  s += rect(c, 80, 252, 1040, 64, { fill: STONE, stroke: 'none' }) + rect(c, 80, 316, 1040, 560, { fill: NIGHT, stroke: EDGE, sw: 2 });
  s += rect(c, 60, 876, 1080, 18, { fill: STONED, stroke: 'none' }) + rect(c, 40, 894, 1120, 18, { fill: STONE, stroke: 'none' });
  // the count on the frieze, one text per number of sections kept
  const base = {}; ROLES.forEach((k) => { base[k] = on(k); });
  for (let n = 0; n <= HOLDS.length; n += 1) {
    const sel = [];
    for (let b = 0; b < 2 ** ROLES.length; b += 1) {
      const st = {}; ROLES.forEach((m, q) => { st[m] = !!(b & (2 ** q)); });
      if (held(st) === n) sel.push(`div${ROLES.map((m) => (st[m] ? `[data-t-${m}]` : `:not([data-t-${m}])`)).join('')}>svg .${P}-n-${n}`);
    }
    if (sel.length) css.push(`${sel.join(',')}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-n-${n}" data-held="${n}" opacity="${held(base) === n ? 1 : 0}">` + tx(c, 600, 295, t.frieze(num(c, n), n), { size: 31, fill: INK, anchor: 'middle', weight: 500 }) + '</g>';
  }
  // six windows
  const ww = 312; const wh = 228;
  HOLDS.forEach((k, i) => {
    const x = 108 + (i % 3) * 336; const y = 344 + Math.floor(i / 3) * 252; const ix = x + ww - 56; const iy = y + 138;
    // dark: nobody inside, a clock turns
    s += `<g class="${P}-t ${P}-d ${P}-d-${k}" opacity="${on(k) ? 0 : 1}">` + rect(c, x, y, ww, wh, { fill: '#070D0C', stroke: EDGE, sw: 3, r: 6 }) + fit(c, x + 20, y + 48, t.rubrics[i], ww - 40, 30, 2, 38, { fill: C.fg55 })
      + circle(c, ix, iy, 26, { fill: 'none', stroke: SLATE, sw: 4 }) + seg(c, ix, iy, ix, iy - 15, SLATE, 4)
      + `<line x1="${f1(c.X(ix))}" y1="${iy}" x2="${f1(c.X(ix))}" y2="${iy - 20}" stroke="${ROSE}" stroke-width="4" stroke-linecap="round" style="animation:${P}-rot ${6 + (i % 3)}s linear infinite;transform-origin:${f1(c.X(ix))}px ${iy}px"/>`
      + fit(c, x + 20, y + 206, t.stale, ww - 40, 29, 1, 0, { fill: ROSE }) + '</g>';
    // lit: someone inside the body keeps the section
    s += `<g class="${P}-t ${P}-x ${P}-l-${k}" opacity="${on(k) ? 1 : 0}">` + `<g style="animation:${P}-gl ${2.6 + (i % 3) * 0.4}s ease-in-out infinite">` + rect(c, x - 8, y - 8, ww + 16, wh + 16, { fill: 'none', stroke: LAMP, sw: 3, r: 10 }) + '</g>'
      + rect(c, x, y, ww, wh, { fill: GLOW, stroke: LAMP, sw: 4, r: 6 }) + fit(c, x + 20, y + 48, t.rubrics[i], ww - 40, 30, 2, 38, { fill: INK, weight: 500 })
      + circle(c, ix, iy - 16, 15, { fill: INK }) + curve(c, `M ${ix - 30} ${iy + 34} Q ${ix - 30} ${iy + 4} ${ix} ${iy + 4} Q ${ix + 30} ${iy + 4} ${ix + 30} ${iy + 34}`, INK, 6)
      + seg(c, x + 20, y + 176, x + ww - 20, y + 176, '#B9A56A', 2) + fit(c, x + 20, y + 210, t.roles[i], ww - 40, 29, 1, 0, { fill: '#5A4300', weight: 500 }) + '</g>';
  });
  s += footer(c, t, 980);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. two columns of sheets, month after month ───────────────────────────
export const MONTHS = 12;
const M_DEF = 6;
// publications per month in the French version, and those that also exist in Arabic (constructed)
export const PUB = [4, 3, 5, 4, 3, 4, 5, 3, 4, 4, 3, 4];
export const PUB_AR = [4, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0];
export const sumTo = (a, v) => a.slice(0, v).reduce((x, y) => x + y, 0);
export const gap = (v) => sumTo(PUB, v) - sumTo(PUB_AR, v);
export const lastAr = (v) => { let m = 0; for (let i = 0; i < v; i += 1) if (PUB_AR[i]) m = i + 1; return m; };

export function piles(t, rtl, v0 = M_DEF) {
  const c = ctx(rtl); const P = 'ppp'; const css = []; const H = 1356;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}`);
  const from = (a) => { const set = []; for (let v = a; v <= MONTHS; v += 1) set.push(v); return set; };
  const base = 984; const step = 16; const total = sumTo(PUB, MONTHS); const top = base - total * step; const CX = [170, 670]; const CW = 450;
  s += tx(c, 80, 204, t.month, { size: 29, fill: SLATE }) + tx(c, CX[0], 204, t.cols[0], { size: 32, fill: LAMP }) + tx(c, CX[1], 204, t.cols[1], { size: 32, fill: MINT });
  CX.forEach((x) => { s += rect(c, x - 6, top - 6, CW + 12, total * step + 12, { fill: NIGHT, stroke: EDGE, sw: 2, r: 6 }); });
  for (let i = 0; i < MONTHS; i += 1) {
    const m = i + 1; const off = sumTo(PUB, i); const n = PUB[i]; const yb = base - off * step; const yt = yb - n * step;
    css.push(`${from(m).map((v) => `div[data-v="${v}"]>svg .${P}-m${m}`).join(',')}{opacity:1}`);
    let g = tx(c, 115, (yb + yt) / 2 + 10, num(c, m), { size: 29, fill: C.fg70, anchor: 'middle' }) + seg(c, 84, yt, 150, yt, 'rgba(255,255,255,.14)', 2);
    for (let j = 0; j < n; j += 1) {
      const y = yb - (j + 1) * step + 2;
      g += rect(c, CX[0], y, CW, 12, { fill: i % 2 ? STONED : STONE, stroke: 'none', r: 3 });
      if (j < PUB_AR[i]) g += rect(c, CX[1], y, CW, 12, { fill: i % 2 ? '#56C39B' : MINT, stroke: 'none', r: 3 });
      else g += `<g class="${P}-an" style="animation:${P}-bl ${2.2 + ((i + j) % 3) * 0.5}s ease-in-out infinite">` + rect(c, CX[1] + 1, y + 1, CW - 2, 10, { fill: 'none', stroke: ROSE, sw: 2, r: 3, dash: '6 8' }) + '</g>';
    }
    s += `<g class="${P}-t ${P}-x ${P}-m${m}" opacity="${v0 >= m ? 1 : 0}">${g}</g>`;
  }
  s += seg(c, 80, base + 8, 1120, base + 8, EDGE, 6);
  // the gap, one reading per month
  s += rect(c, 80, 1016, 1040, 184, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  for (let v = 0; v <= MONTHS; v += 1) {
    const g = gap(v);
    css.push(`div[data-v="${v}"]>svg .${P}-v${v}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-v${v}" data-fr="${sumTo(PUB, v)}" data-ar="${sumTo(PUB_AR, v)}" data-gap="${g}" opacity="${v === v0 ? 1 : 0}">` + tx(c, 112, 1116, num(c, g), { size: 92, font: 'serif', fill: g ? ROSE : MINT })
      + fit(c, 240, 1076, t.gapLine(g), 860, 33, 1, 0, { fill: C.fg }) + fit(c, 240, 1120, t.sub(num(c, sumTo(PUB, v)), num(c, sumTo(PUB_AR, v))), 860, 30, 1, 0, { fill: C.fg70 }) + '</g>';
  }
  s += fit(c, 112, 1172, t.rule, 980, 29, 1, 0, { fill: MINT });
  s += footer(c, t, 1262);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. home, counter, and the trips between them ──────────────────────────
export const LEVELS = ['page', 'fichier', 'suivi'];
const D_DEF = 'page';
// the trips to the counter (index into the drawn `trips`) left to the user at each level of service
export const TRIPS = { page: [0, 1, 2], fichier: [1, 2], suivi: [2] };
const TC = [LAMP, SKY, VIOLET];
const DCOL = { page: ROSE, fichier: LAMP, suivi: MINT };

export function demarche(t, rtl, st = D_DEF) {
  const c = ctx(rtl); const P = 'ppd'; const css = []; const H = 1160;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-go{to{stroke-dashoffset:-52}}@keyframes ${P}-on{to{stroke-dashoffset:-36}}`);
  LEVELS.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => LEVELS.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // home
  s += poly(c, [[92, 444], [170, 384], [248, 444]], CLAY, STONE, 3) + rect(c, 110, 444, 120, 78, { fill: STONE, stroke: INK, sw: 3 }) + rect(c, 154, 474, 32, 48, { fill: INK, stroke: 'none' }) + tx(c, 170, 568, t.home, { size: 30, fill: C.fg, anchor: 'middle' });
  // counter
  s += poly(c, [[940, 430], [1030, 380], [1120, 430]], PANEL, STONE, 3) + rect(c, 940, 430, 180, 16, { fill: STONE, stroke: 'none' }) + rect(c, 952, 446, 156, 76, { fill: NIGHT, stroke: EDGE, sw: 2 });
  [0, 1, 2, 3].forEach((q) => { s += rect(c, 964 + q * 40, 446, 12, 76, { fill: STONED, stroke: 'none' }); });
  s += tx(c, 1030, 568, t.desk, { size: 30, fill: C.fg, anchor: 'middle' }) + seg(c, 80, 524, 1120, 524, EDGE, 4);
  // the trips left at each level
  each((k) => {
    let g = '';
    const list = TRIPS[k];
    list.forEach((trip, q) => {
      const slot = list.length - 1 - q; const rise = [70, 140, 226][slot]; const d = `M 256 470 Q 600 ${470 - 2 * rise} 944 470`;
      g += curve(c, d, TC[trip], 5, ' opacity=".35"') + curve(c, d, TC[trip], 6, ` stroke-dasharray="18 34" style="animation:${P}-go ${2.4 + q * 0.4}s linear infinite"`);
      g += tx(c, 600, 470 - rise - 14, t.trips[trip], { size: 29, fill: TC[trip], anchor: 'middle' });
    });
    if (k === 'suivi') g += curve(c, 'M 256 604 L 944 604', MINT, 5, ` stroke-dasharray="4 14" style="animation:${P}-on 1.6s linear infinite"`) + circle(c, 256, 604, 9, { fill: MINT }) + circle(c, 944, 604, 9, { fill: MINT }) + tx(c, 600, 650, t.online, { size: 29, fill: MINT, anchor: 'middle' });
    return g;
  });
  // what it means for the user, and what the body orders
  s += rect(c, 80, 684, 1040, 322, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + seg(c, 112, 838, 1088, 838, EDGE, 2) + fit(c, 112, 884, t.buildTitle, 980, 29, 1, 0, { fill: SLATE });
  each((k, i) => {
    const n = TRIPS[k].length;
    return `<g data-trips="${n}">` + tx(c, 112, 800, num(c, n), { size: 104, font: 'serif', fill: DCOL[k] }) + fit(c, 196, 754, t.unit(n), 890, 33, 1, 0, { fill: C.fg }) + fit(c, 196, 800, t.user[i], 890, 30, 1, 0, { fill: C.fg70 })
      + fit(c, 112, 930, t.build[i][0], 980, 30, 1, 0, { fill: C.fg }) + fit(c, 112, 972, t.build[i][1], 980, 30, 1, 0, { fill: DCOL[k] }) + '</g>';
  });
  s += footer(c, t, 1066);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 4. the line map of old addresses ──────────────────────────────────────
export const OLD = ['rien', 'accueil', 'chaque'];
const O_DEF = 'rien';
// links, out of five, that open the page the reader expected
export const LANDED = { rien: 0, accueil: 0, chaque: 5 };
const LC = [LAMP, SKY, MINT, VIOLET, CLAY];
const OCOL = { rien: ROSE, accueil: LAMP, chaque: MINT };

export function lignes(t, rtl, st = O_DEF) {
  const c = ctx(rtl); const P = 'ppl'; const css = []; const H = 1180;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-48}}@keyframes ${P}-bl{0%,100%{opacity:.4}50%{opacity:1}}`);
  OLD.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => OLD.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const rowY = (r) => 226 + r * 136; const HY = rowY(2);
  const run = (d, r) => curve(c, d, LC[r], 8) + curve(c, d, '#000', 3, ` stroke-dasharray="6 18" style="animation:${P}-run ${1.8 + r * 0.25}s linear infinite"`);
  // the five links in circulation
  [0, 1, 2, 3, 4].forEach((r) => { s += two(c, 80, rowY(r), t.sources[r], 390, 30, { fill: C.fg }) + (r ? seg(c, 80, rowY(r) - 68, 470, rowY(r) - 68, 'rgba(255,255,255,.1)', 2) : ''); });
  each((k) => {
    let g = '';
    [0, 1, 2, 3, 4].forEach((r) => {
      const y = rowY(r);
      if (k === 'rien') g += run(`M 516 ${y} L 684 ${y}`, r) + seg(c, 700, y - 24, 700, y + 24, CLAY, 10) + `<g style="animation:${P}-bl ${2 + (r % 3) * 0.4}s ease-in-out infinite">` + tx(c, 730, y + 10, t.lost, { size: 30, fill: ROSE }) + '</g>';
      if (k === 'accueil') g += run(`M 516 ${y} C 610 ${y} 600 ${HY} 684 ${HY}`, r);
      if (k === 'chaque') g += run(`M 516 ${y} L 742 ${y}`, r) + circle(c, 760, y, 17, { fill: LC[r], stroke: STONE, sw: 3 }) + two(c, 794, y, t.dest[r], 326, 29, { fill: C.fg });
    });
    if (k === 'accueil') g += circle(c, 708, HY, 28, { fill: STONE, stroke: INK, sw: 4 }) + circle(c, 708, HY, 10, { fill: INK }) + tx(c, 756, HY - 6, t.home[0], { size: 36, font: 'serif', fill: C.fg }) + fit(c, 756, HY + 36, t.home[1], 364, 29, 1, 0, { fill: LAMP });
    return g;
  });
  [0, 1, 2, 3, 4].forEach((r) => { s += circle(c, 500, rowY(r), 17, { fill: '#000', stroke: LC[r], sw: 6 }); });
  // how many reach the right page
  s += rect(c, 80, 868, 1040, 150, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  each((k, i) => `<g data-landed="${LANDED[k]}">` + tx(c, 112, 976, num(c, LANDED[k]), { size: 96, font: 'serif', fill: OCOL[k] }) + fit(c, 196, 932, t.lines[i][0], 900, 33, 1, 0, { fill: C.fg }) + fit(c, 196, 978, t.lines[i][1], 900, 30, 1, 0, { fill: OCOL[k] }) + '</g>');
  s += footer(c, t, 1086);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function facadeControls(locale) {
  const t = lang(locale).facade; const d = STRINGS[loc(locale)].facade;
  return { type: 'toggles', label: t.label, options: ROLES.map((value, i) => ({ value, label: t.options[i], on: F_ON.includes(value) })), readout: (st) => { const miss = HOLDS.map((k, i) => (st[k] ? null : d.rubrics[i])).filter(Boolean); if (!miss.length) return t.all; if (miss.length === HOLDS.length) return t.none; return t.say(HOLDS.length - miss.length, miss); } };
}
export function pilesControls(locale) {
  const t = lang(locale).piles; const l = loc(locale);
  return { type: 'range', label: t.label, min: 0, max: MONTHS, step: 1, default: M_DEF, format: (v) => (l === 'ar' ? I(v) : String(v)), readout: (v) => (v ? t.say(v, sumTo(PUB, v), sumTo(PUB_AR, v), gap(v), lastAr(v)) : t.zero) };
}
export function demarcheControls(locale) {
  const t = lang(locale).demarche;
  return { type: 'choice', label: t.label, default: D_DEF, options: LEVELS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[LEVELS.indexOf(st)] };
}
export function lignesControls(locale) {
  const t = lang(locale).lignes;
  return { type: 'choice', label: t.label, default: O_DEF, options: OLD.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[OLD.indexOf(st)] };
}
