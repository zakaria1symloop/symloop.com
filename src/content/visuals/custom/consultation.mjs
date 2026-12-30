// Bespoke animated figures for the 2027 post "Appel d'offres développement logiciel en Algérie" (the technical part of a
// public body's specification). Sealed envelopes and a scoring sheet, paper strips, a shelf and a suitcase, a wall calendar, scale weights and a podium.
//  coverArt():   the cover; three sealed offers sent to one scoring sheet, a ruler runs down the sheet.
//  plis():       reader-driven choice (data-choice): how the need is written (one sentence, modules, use cases); three offers
//                as three strips over ten use cases, the lines all three cover are ruled across. Coverage = COVER, count = common().
//  remise():     reader-driven toggles (data-t-*): six clauses; each written clause moves a crate from the provider's suitcase
//                to the body's shelf. The banner turns green only when the six are written.
//  quinzaine():  reader-driven range (data-v, 0 to 6): demonstrations held; a twelve-week wall calendar in three lots fills,
//                acceptance stamps land at the end of each lot. Accepted use cases = ACC.
//  bareme():     reader-driven toggles (data-t-*): which of four technical criteria count triple; three offers keep their marks,
//                the podium is redrawn for each of the 16 combinations. Marks = NOTES, averages = scores().
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 29 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './consultation-strings.mjs';

export const STRINGS = DRAWN;
const NAVY = '#0C1A2B';
const PANEL = '#13263D';
const EDGE = '#34557F';
const PAPER = '#F3ECDD';
const PAPERD = '#E2D6BE';
const INK = '#17202B';
const SEAL = '#E0533A';
const SEALD = '#7E2412';
const BRASS = '#E6B450';
const TEAL = '#5AD1B6';
const SLATE = '#8DA2BE';
const ROSE = '#FF9B8A';
const SKY = '#7DB8FF';
const CORAL = '#FF9D7A';
const LILAC = '#C9B6FF';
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
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + fit(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: BRASS });
const footer = (c, t, y) => fit(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + fit(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
// a tick that is never mirrored, centred on the logical point (x, y)
const tick = (c, x, y, k, color, sw = 5) => { const X = c.X(x); return `<path d="M ${f1(X - 8 * k)} ${f1(y)} L ${f1(X - 2 * k)} ${f1(y + 7 * k)} L ${f1(X + 9 * k)} ${f1(y - 7 * k)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// a sealed envelope, top-left (x, y)
const env = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: PAPER, stroke: INK, sw: 3, r: 6 }) + curve(c, `M ${x} ${y} L ${x + w / 2} ${y + h * 0.56} L ${x + w} ${y}`, '#B9AE97', 3) + circle(c, x + w / 2, y + h * 0.56, h * 0.16, { fill: SEAL, stroke: SEALD, sw: 3 });
const OFC = [CORAL, SKY, LILAC];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'coc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: BRASS }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-48}}@keyframes ${P}-sc{0%,100%{transform:translateY(0px)}50%{transform:translateY(150px)}}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}`);
  // the scoring sheet
  s += rect(c, 790, 384, 330, 216, { fill: PAPER, stroke: INK, sw: 3, r: 8 });
  [0, 1, 2].forEach((i) => {
    const y = 434 + i * 56; const x = 80 + i * 210;
    s += curve(c, `M ${x + 85} 414 C ${x + 85} ${362 + i * 12} 690 ${362 + i * 12} 726 ${400 + i * 8} S 744 ${y} 786 ${y}`, OFC[i], 3, ` stroke-dasharray="8 16" style="animation:${P}-dash 2.2s linear infinite"`);
    s += env(c, x, 420, 170, 112) + tx(c, x + 85, 580, t.beads[i], { size: 29, fill: C.fg70, anchor: 'middle' });
    s += circle(c, 824, y, 12, { fill: OFC[i], stroke: INK, sw: 2 });
    [0, 1, 2, 3].forEach((q) => { s += rect(c, 856 + q * 62, y - 16, 46, 32, { fill: (i + q) % 3 === 1 ? PAPERD : '#CFE9DF', stroke: INK, sw: 2, r: 4 }) + ((i + q) % 3 === 1 ? '' : tick(c, 879 + q * 62, y, 1, '#0F5A4B', 4)); });
    if (i < 2) s += seg(c, 806, y + 28, 1104, y + 28, '#B9AE97', 2);
  });
  s += `<g style="animation:${P}-sc 4.5s ease-in-out infinite">` + rect(c, 790, 406, 330, 6, { fill: BRASS, stroke: 'none' }) + '</g>';
  s += tx(c, 1120, 642, t.here, { size: 30, fill: TEAL, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. one sentence, three pieces of software ─────────────────────────────
export const SPEC = ['phrase', 'modules', 'cas'];
const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
// the use cases (index of rows) each offer covers, by the way the need is written
export const COVER = {
  phrase: [[0, 1, 2, 5], [0, 2, 3, 4, 7], [0, 1, 5, 6]],
  modules: [[0, 1, 2, 5, 7], [0, 1, 2, 3, 4, 5, 7], [0, 1, 2, 5, 6, 7]],
  cas: [ALL, ALL, ALL],
};
export const common = (k) => ALL.filter((r) => COVER[k].every((a) => a.includes(r)));
const P_DEF = 'phrase';
const PCOL = { phrase: ROSE, modules: BRASS, cas: TEAL };

export function plis(t, rtl, st = P_DEF) {
  const c = ctx(rtl); const P = 'cop'; const css = []; const H = 1420;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-sc{0%{transform:translateY(0px)}100%{transform:translateY(764px)}}@keyframes ${P}-bl{0%,100%{opacity:.3}50%{opacity:1}}`);
  SPEC.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => SPEC.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // what the specification says
  s += rect(c, 80, 156, 1040, 124, { fill: PAPER, stroke: 'none', r: 10 }) + tx(c, 112, 200, t.said, { size: 29, fill: '#6B6250', weight: 400 });
  each((k, i) => fit(c, 112, 250, t.specs[i], 990, 36, 1, 0, { fill: INK, font: 'serif', weight: 500 }));
  // three strips
  const colX = (j) => 600 + j * 176; const rowY = (r) => 388 + r * 76;
  [0, 1, 2].forEach((j) => {
    s += rect(c, colX(j), 304, 160, 64, { fill: OFC[j], stroke: 'none', r: 32 }) + tx(c, colX(j) + 80, 347, t.offers[j], { size: 30, fill: INK, anchor: 'middle', weight: 500 });
    s += rect(c, colX(j), 384, 160, 768, { fill: NAVY, stroke: EDGE, sw: 2, r: 8 });
  });
  ALL.forEach((r) => { s += tx(c, 80, rowY(r) + 48, t.rows[r], { size: 30, fill: C.fg70 }) + (r ? seg(c, 80, rowY(r), 580, rowY(r), 'rgba(255,255,255,.12)', 2) : ''); });
  each((k) => {
    let g = '';
    common(k).forEach((r) => { g += rect(c, 64, rowY(r) + 4, 1072, 68, { fill: 'rgba(90,209,182,.13)', stroke: TEAL, sw: 2, r: 8 }); });
    ALL.forEach((r) => [0, 1, 2].forEach((j) => {
      const x = colX(j) + 10; const y = rowY(r) + 10;
      if (COVER[k][j].includes(r)) g += rect(c, x, y, 140, 56, { fill: PAPER, stroke: OFC[j], sw: 3, r: 6 }) + tick(c, x + 70, y + 28, 1.5, INK, 6);
      else g += rect(c, x, y, 140, 56, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '8 8' }) + `<g style="animation:${P}-bl ${2 + ((r + j) % 3) * 0.5}s ease-in-out infinite">` + tx(c, x + 70, y + 40, '?', { size: 36, font: 'serif', fill: SLATE, anchor: 'middle' }) + '</g>';
    }));
    return g;
  });
  s += `<g style="animation:${P}-sc 6s linear infinite">` + rect(c, 592, 384, 528, 4, { fill: BRASS, stroke: 'none' }) + '</g>';
  // the count
  each((k, i) => {
    const n = common(k).length;
    return `<g data-n="${n}">` + tx(c, 80, 1262, num(c, n), { size: 92, font: 'serif', fill: PCOL[k] }) + fit(c, 216, 1218, t.lines[i][0], 900, 33, 1, 0, { fill: C.fg }) + fit(c, 216, 1264, t.lines[i][1], 900, 31, 1, 0, { fill: PCOL[k] }) + '</g>';
  });
  s += footer(c, t, 1338);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the shelf and the suitcase ─────────────────────────────────────────
export const ITEMS = ['code', 'heberg', 'domaine', 'stores', 'donnees', 'docs'];
export const R_ON = ['code', 'donnees'];

export function remise(t, rtl, on0 = R_ON) {
  const c = ctx(rtl); const P = 'cor'; const css = []; const H = 1424; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease,transform .45s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-m{transform:translateY(70px)}div>svg .${P}-s{opacity:1}@keyframes ${P}-up{0%{opacity:0;transform:translateY(14px)}50%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}`);
  ITEMS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-m-${k}{opacity:1;transform:translateY(0px)}div[data-t-${k}]>svg .${P}-s-${k}{opacity:0;transform:translateY(-70px)}`));
  const every = ITEMS.map((k) => `[data-t-${k}]`).join('');
  css.push(`div${every}>svg .${P}-grn{opacity:1}div${every}>svg .${P}-amb{opacity:0}`);
  const sx = (i) => 100 + (i % 3) * 344; const w = 312; const h = 150;
  // the body's shelf
  s += tx(c, 80, 196, t.shelf, { size: 32, fill: TEAL }) + seg(c, 84, 214, 84, 590, EDGE, 6) + seg(c, 1116, 214, 1116, 590, EDGE, 6) + seg(c, 80, 394, 1120, 394, EDGE, 10) + seg(c, 80, 590, 1120, 590, EDGE, 10);
  ITEMS.forEach((k, i) => {
    const x = sx(i); const y = 236 + Math.floor(i / 3) * 196;
    s += rect(c, x, y, w, h, { fill: 'none', stroke: EDGE, sw: 2, r: 8, dash: '8 8' }) + fit(c, x + 20, y + 62, t.items[i], w - 40, 30, 2, 38, { fill: 'rgba(255,255,255,.4)' });
    s += `<g class="${P}-t ${P}-x ${P}-m ${P}-m-${k}" opacity="${on(k) ? 1 : 0}">` + rect(c, x, y, w, h, { fill: PAPER, stroke: TEAL, sw: 4, r: 8 }) + fit(c, x + 20, y + 62, t.items[i], w - 84, 30, 2, 38, { fill: INK, weight: 500 }) + circle(c, x + w - 34, y + 34, 18, { fill: TEAL, stroke: INK, sw: 2 }) + tick(c, x + w - 34, y + 34, 1, INK, 4) + '</g>';
  });
  // the way up
  [0, 1, 2].forEach((q) => { const X = c.X(600); const y = 668 - q * 22; s += `<path class="${P}-an" d="M ${X - 26} ${y + 14} L ${X} ${y} L ${X + 26} ${y + 14}" fill="none" stroke="${BRASS}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="animation:${P}-up 1.8s ease-in-out ${q * 0.3}s infinite"/>`; });
  // the provider's suitcase
  s += tx(c, 80, 734, t.bag, { size: 32, fill: ROSE }) + curve(c, 'M 520 772 L 520 752 Q 520 738 534 738 L 666 738 Q 680 738 680 752 L 680 772', SEAL, 9);
  s += rect(c, 80, 772, 1040, 382, { fill: '#2A1410', stroke: SEAL, sw: 4, r: 22 }) + seg(c, 428, 776, 428, 1150, SEALD, 8) + seg(c, 772, 776, 772, 1150, SEALD, 8);
  ITEMS.forEach((k, i) => {
    const x = sx(i); const y = 794 + Math.floor(i / 3) * 178;
    s += rect(c, x, y, w, h, { fill: 'none', stroke: SEALD, sw: 2, r: 8, dash: '8 8' });
    s += `<g class="${P}-t ${P}-s ${P}-s-${k}" opacity="${on(k) ? 0 : 1}">` + rect(c, x, y, w, h, { fill: PAPERD, stroke: SEAL, sw: 4, r: 8 }) + fit(c, x + 20, y + 62, t.items[i], w - 40, 30, 2, 38, { fill: INK, weight: 500 }) + '</g>';
  });
  // the banner
  const full = ITEMS.every(on);
  s += rect(c, 80, 1180, 1040, 116, { fill: NAVY, stroke: EDGE, sw: 2, r: 14 });
  s += `<g class="${P}-t ${P}-amb" opacity="${full ? 0 : 1}">` + circle(c, 124, 1238, 20, { fill: BRASS, stroke: PAPER, sw: 3 }) + fit(c, 164, 1228, t.partial[0], 930, 33, 1, 0, { fill: BRASS }) + fit(c, 164, 1272, t.partial[1], 930, 30, 1, 0, { fill: C.fg }) + '</g>';
  s += `<g class="${P}-t ${P}-x ${P}-grn" opacity="${full ? 1 : 0}">` + circle(c, 124, 1238, 20, { fill: TEAL, stroke: PAPER, sw: 3 }) + fit(c, 164, 1228, t.full[0], 930, 33, 1, 0, { fill: TEAL }) + fit(c, 164, 1272, t.full[1], 930, 30, 1, 0, { fill: C.fg }) + '</g>';
  s += footer(c, t, 1346);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the wall calendar ──────────────────────────────────────────────────
export const DEMOS = 6;
const Q_DEF = 3;
// use cases accepted in writing after v demonstrations (a lot is accepted every second demonstration)
export const ACC = [0, 0, 4, 4, 7, 7, 10];
export const lotsDone = (v) => Math.floor(v / 2);

export function quinzaine(t, rtl, v0 = Q_DEF) {
  const c = ctx(rtl); const P = 'coq'; const css = []; const H = 1340;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-wv{0%,100%{transform:skewY(0deg)}50%{transform:skewY(-7deg)}}@keyframes ${P}-in{0%{transform:scale(1.25);opacity:0}100%{transform:scale(1);opacity:1}}`);
  const from = (a) => { const set = []; for (let v = a; v <= DEMOS; v += 1) set.push(v); return set; };
  [0, 1, 2].forEach((L) => {
    const y0 = 176 + L * 252;
    s += fit(c, 80, y0 + 30, t.lots[L], 860, 30, 1, 0, { fill: BRASS });
    [0, 1, 2, 3].forEach((j) => {
      const wk = L * 4 + j + 1; const x = 80 + j * 218; const y = y0 + 52; const demo = wk % 2 === 0; const need = Math.ceil(wk / 2);
      const flag = (col, fill) => seg(c, x + 152, y + 28, x + 152, y + 104, col, 4) + poly(c, [[x + 152, y + 28], [x + 190, y + 44], [x + 152, y + 60]], fill, col, 3);
      s += rect(c, x, y, 204, 160, { fill: NAVY, stroke: EDGE, sw: 2, r: 10 }) + tx(c, x + 16, y + 44, t.week(wk), { size: 29, fill: SLATE });
      if (demo) s += flag(EDGE, 'none') + tx(c, x + 16, y + 134, t.demo(wk / 2), { size: 29, fill: C.fg55 });
      css.push(`${from(need).map((v) => `div[data-v="${v}"]>svg .${P}-w${wk}`).join(',')}{opacity:1}`);
      s += `<g class="${P}-t ${P}-x ${P}-w${wk}" opacity="${v0 >= need ? 1 : 0}">` + rect(c, x, y, 204, 160, { fill: '#15382F', stroke: TEAL, sw: 3, r: 10 }) + tx(c, x + 16, y + 44, t.week(wk), { size: 29, fill: C.fg })
        + (demo ? `<g style="animation:${P}-wv 2.4s ease-in-out ${(wk % 4) * 0.2}s infinite;transform-origin:${f1(c.X(x + 152))}px ${y + 44}px">` + flag(PAPER, BRASS) + '</g>' + tx(c, x + 16, y + 134, t.demo(wk / 2), { size: 29, fill: BRASS, weight: 500 }) : tick(c, x + 164, y + 110, 1.6, TEAL, 6)) + '</g>';
    });
    // the acceptance stamp of the lot
    const cx = 1040; const cy = y0 + 132;
    s += circle(c, cx, cy, 66, { fill: 'none', stroke: EDGE, sw: 2 }) + tx(c, cx, cy + 10, t.stamp, { size: 29, fill: 'rgba(255,255,255,.3)', anchor: 'middle' });
    css.push(`${from((L + 1) * 2).map((v) => `div[data-v="${v}"]>svg .${P}-s${L}`).join(',')}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-s${L}" opacity="${v0 >= (L + 1) * 2 ? 1 : 0}"><g transform="rotate(${rtl ? 9 : -9} ${f1(c.X(cx))} ${cy})">` + circle(c, cx, cy, 66, { fill: '#3A120B', stroke: SEAL, sw: 6 }) + circle(c, cx, cy, 54, { fill: 'none', stroke: ROSE, sw: 2 }) + tx(c, cx, cy + 10, t.stamp, { size: 29, fill: ROSE, anchor: 'middle', weight: 500 }) + '</g></g>';
  });
  // what has been seen so far
  s += rect(c, 80, 930, 1040, 250, { fill: NAVY, stroke: EDGE, sw: 2, r: 14 });
  for (let v = 0; v <= DEMOS; v += 1) {
    css.push(`div[data-v="${v}"]>svg .${P}-v${v}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-v${v}" data-seen="${v}" data-acc="${ACC[v]}" opacity="${v === v0 ? 1 : 0}">` + tx(c, 112, 1034, num(c, v), { size: 96, font: 'serif', fill: v ? TEAL : SLATE }) + fit(c, 216, 998, t.seen(num(c, v), v), 880, 34, 1, 0, { fill: C.fg }) + fit(c, 216, 1044, t.acc(num(c, ACC[v]), num(c, lotsDone(v)), lotsDone(v)), 880, 30, 1, 0, { fill: TEAL }) + '</g>';
  }
  s += seg(c, 112, 1074, 1088, 1074, EDGE, 2) + fit(c, 112, 1118, t.blind, 980, 30, 1, 0, { fill: ROSE }) + fit(c, 112, 1158, t.rule, 980, 29, 1, 0, { fill: C.fg55 });
  s += footer(c, t, 1246);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 4. the weights and the podium ─────────────────────────────────────────
export const CRIT = ['besoin', 'methode', 'preuve', 'suite'];
export const B_ON = ['besoin'];
// marks out of 10 of offers A, B, C on the four criteria (constructed)
export const NOTES = [[9, 7, 3, 5], [6, 6, 9, 6], [5, 8, 6, 9]];
export const COEF = 3;
export const scores = (st) => { const wgt = CRIT.map((k) => (st[k] ? COEF : 1)); const sum = wgt.reduce((a, b) => a + b, 0); return NOTES.map((n) => n.reduce((a, x, i) => a + x * wgt[i], 0) / sum); };
export const rank = (st) => { const sc = scores(st); return [0, 1, 2].sort((a, b) => sc[b] - sc[a]); };
export const fmt = (x, dec = ',') => (Math.round(x * 10 + 1e-9) / 10).toFixed(1).replace('.', dec);
const CRC = [BRASS, TEAL, SKY, CORAL];

export function bareme(t, rtl, on0 = B_ON) {
  const c = ctx(rtl); const P = 'cob'; const css = []; const H = 1440; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}@keyframes ${P}-gl{0%,100%{opacity:.25}50%{opacity:1}}`);
  CRIT.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-m-${k}{opacity:1}`));
  const times = (n) => (c.rtl ? I('×' + n) : '×' + n);
  // the four weights
  CRIT.forEach((k, i) => {
    const cx = 204 + i * 264;
    s += circle(c, cx, 186, 13, { fill: 'none', stroke: CRC[i], sw: 4 }) + poly(c, [[cx - 44, 200], [cx + 44, 200], [cx + 58, 264], [cx - 58, 264]], NAVY, CRC[i], 3) + tx(c, cx, 244, times(1), { size: 30, fill: CRC[i], anchor: 'middle' });
    s += `<g class="${P}-t ${P}-x ${P}-m-${k}" opacity="${on(k) ? 1 : 0}"><g style="animation:${P}-bob 2.2s ease-in-out ${i * 0.25}s infinite">` + rect(c, cx - 92, 164, 184, 108, { fill: '#000', stroke: 'none' }) + circle(c, cx, 180, 15, { fill: 'none', stroke: CRC[i], sw: 6 }) + poly(c, [[cx - 66, 196], [cx + 66, 196], [cx + 88, 268], [cx - 88, 268]], CRC[i], PAPER, 3) + tx(c, cx, 248, times(COEF), { size: 40, font: 'serif', fill: INK, anchor: 'middle', weight: 500 }) + '</g></g>';
    s += fit(c, cx, 312, t.crits[i], 250, 29, 2, 34, { fill: C.fg, anchor: 'middle' });
  });
  // the three offers and their marks
  [0, 1, 2].forEach((j) => {
    const x = 80 + j * 352;
    s += rect(c, x, 384, 336, 426, { fill: NAVY, stroke: EDGE, sw: 2, r: 14 }) + rect(c, x, 384, 336, 100, { fill: PAPER, stroke: 'none', r: 14 }) + rect(c, x, 452, 336, 32, { fill: PAPER, stroke: 'none' });
    s += tx(c, x + 24, 428, t.offers[j], { size: 36, font: 'serif', fill: INK, weight: 500 }) + tx(c, x + 24, 468, t.nick[j], { size: 29, fill: '#5B5343', weight: 400 });
    CRIT.forEach((k, i) => {
      const y = 536 + i * 72; const n = NOTES[j][i];
      s += circle(c, x + 36, y, 12, { fill: CRC[i] }) + rect(c, x + 64, y - 13, 200, 26, { fill: '#1B2E48', stroke: 'none', r: 13 }) + `<g opacity=".4">` + rect(c, x + 64, y - 13, 20 * n, 26, { fill: CRC[i], stroke: 'none', r: 13 }) + '</g>' + tx(c, x + 314, y + 11, num(c, n), { size: 32, font: 'serif', fill: C.fg70, anchor: 'end' });
      s += `<g class="${P}-t ${P}-x ${P}-m-${k}" opacity="${on(k) ? 1 : 0}">` + rect(c, x + 270, y - 22, 54, 44, { fill: NAVY, stroke: 'none' }) + rect(c, x + 64, y - 13, 20 * n, 26, { fill: CRC[i], stroke: PAPER, sw: 2, r: 13 }) + tx(c, x + 314, y + 11, num(c, n), { size: 32, font: 'serif', fill: CRC[i], anchor: 'end', weight: 500 }) + '</g>';
    });
  });
  // the podium, one drawing per combination of weights
  s += fit(c, 80, 872, t.avg, 1040, 30, 1, 0, { fill: SLATE }) + seg(c, 80, 1300, 1120, 1300, EDGE, 5);
  const PX = [460, 160, 760]; const PT = [1010, 1084, 1146];
  for (let b = 0; b < 16; b += 1) {
    const k = {}; CRIT.forEach((m, q) => { k[m] = !!(b & (2 ** q)); });
    css.push(`div${CRIT.map((m) => (k[m] ? `[data-t-${m}]` : `:not([data-t-${m}])`)).join('')}>svg .${P}-n-${b}{opacity:1}`);
    const sc = scores(k); const order = rank(k); const base = CRIT.every((m) => k[m] === on(m));
    let g = '';
    order.forEach((j, r) => {
      const x = PX[r]; const top = PT[r]; const cx = x + 140;
      g += rect(c, x, top, 280, 1300 - top, { fill: r ? PANEL : BRASS, stroke: r ? EDGE : PAPER, sw: 3, r: 6 }) + tx(c, cx, top + 64, num(c, r + 1), { size: 56, font: 'serif', fill: r ? SLATE : INK, anchor: 'middle', weight: 500 });
      g += tx(c, cx, top - 58, t.offers[j], { size: 36, font: 'serif', fill: C.fg, anchor: 'middle' }) + tx(c, cx, top - 16, num(c, fmt(sc[j], t.dec)), { size: 32, fill: r ? C.fg70 : BRASS, anchor: 'middle', weight: r ? 300 : 500 });
    });
    s += `<g class="${P}-t ${P}-x ${P}-n-${b}" data-order="${order.map((j) => 'ABC'[j]).join('')}" opacity="${base ? 1 : 0}">${g}</g>`;
  }
  s += `<g style="animation:${P}-gl 2.6s ease-in-out infinite">` + rect(c, PX[0] - 8, PT[0] - 8, 296, 1300 - PT[0] + 8, { fill: 'none', stroke: BRASS, sw: 2, r: 10 }) + '</g>';
  s += footer(c, t, 1356);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function plisControls(locale) {
  const t = lang(locale).plis;
  return { type: 'choice', label: t.label, default: P_DEF, options: SPEC.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[SPEC.indexOf(st)] };
}
export function remiseControls(locale) {
  const t = lang(locale).remise; const d = STRINGS[loc(locale)].remise;
  return { type: 'toggles', label: t.label, options: ITEMS.map((value, i) => ({ value, label: t.options[i], on: R_ON.includes(value) })), readout: (st) => { const miss = ITEMS.filter((k) => !st[k]); if (!miss.length) return t.all; if (miss.length === ITEMS.length) return t.none; return t.say(ITEMS.length - miss.length, miss.map((k) => d.items[ITEMS.indexOf(k)])); } };
}
export function quinzaineControls(locale) {
  const t = lang(locale).quinzaine; const l = loc(locale);
  return { type: 'range', label: t.label, min: 0, max: DEMOS, step: 1, default: Q_DEF, format: (v) => (l === 'ar' ? I(v) : String(v)), readout: (v) => (v ? t.say(v, v * 2, lotsDone(v), ACC[v]) : t.zero) };
}
export function baremeControls(locale) {
  const t = lang(locale).bareme; const d = STRINGS[loc(locale)].bareme;
  return { type: 'toggles', label: t.label, options: CRIT.map((value, i) => ({ value, label: d.crits[i], on: B_ON.includes(value) })), readout: (st) => { const sc = scores(st); return t.say(CRIT.filter((k) => st[k]).map((k) => d.crits[CRIT.indexOf(k)]), rank(st).map((j) => ({ name: d.offers[j], s: fmt(sc[j], d.dec) }))); } };
}
