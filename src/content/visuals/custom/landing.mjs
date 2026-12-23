// Bespoke animated figures for the 2027 post "Landing page en Algérie" (the page is the second half of the sentence the ad started).
// A leaking pipe, a torn ticket, an order form that loses fields, a tram line with its true terminus, two facing phones, two patches of fog.
//  coverArt(): the cover; an ad and a parcel joined by a sentence torn in the middle.
//  fuite():    reader-driven toggles (data-t-*): five faults on a pipe; 1,000 paid clicks, what is left after each joint. Numbers = flow().
//  phrase():   reader-driven choice (data-choice): one ad, four first screens; the two halves fit or not, four checks.
//  champs():   reader-driven range (data-v, 0 to 6): an order form on a phone; each removed field leaves with its reason, the button climbs.
//  compte():   reader-driven choice (data-choice): four kinds of page; button, fields, and the line with the stop where counting ends.
//  miroir():   the same page in French and in Arabic, face to face; what flips and what does not.
//  essai():    reader-driven range (data-v, 0 to 5): two versions compared with few clicks; Wilson intervals drawn as fog.
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 29 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './landing-strings.mjs';

export const STRINGS = DRAWN;
const CORAL = '#FF7A59';
const CORALD = '#B23A1E';
const MINT = '#5EE6C1';
const MINTD = '#0F6B55';
const LILAC = '#B7A6FF';
const VIOLET = '#5B3FD6';
const LEMON = '#FFE36E';
const WATER = '#3FB6FF';
const NIGHT = '#0F1430';
const PANEL = '#151B3B';
const EDGE = '#343E73';
const SCREEN = '#F7F5FF';
const INK = '#1B1D3A';
const GREY = '#5E6285';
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
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + tx(c, 80, 124, t.header, { size: 30, fill: LEMON });
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 32, fill: C.fg }) + tx(c, 80, y + 46, t.note, { size: 29, fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
// a parcel, centre (x, y)
const parcel = (c, x, y, w) => rect(c, x - w / 2, y - w * 0.4, w, w * 0.8, { fill: '#D9A066', stroke: '#6B4218', sw: 3, r: 5 }) + rect(c, x - w * 0.1, y - w * 0.4, w * 0.2, w * 0.8, { fill: '#F3D9A8', stroke: 'none' }) + seg(c, x - w / 2, y - w * 0.12, x + w / 2, y - w * 0.12, '#6B4218', 2);
// a sofa with its cover, box (x, y, w, h)
const sofa = (c, x, y, w, h, col, sw = 3) => rect(c, x, y, w, h, { fill: '#E6E0FF', stroke: 'none', r: 8 }) + rect(c, x + w * 0.16, y + h * 0.2, w * 0.68, h * 0.4, { fill: col, stroke: INK, sw, r: 12 }) + rect(c, x + w * 0.08, y + h * 0.4, w * 0.16, h * 0.4, { fill: col, stroke: INK, sw, r: 10 }) + rect(c, x + w * 0.76, y + h * 0.4, w * 0.16, h * 0.4, { fill: col, stroke: INK, sw, r: 10 }) + rect(c, x + w * 0.22, y + h * 0.54, w * 0.56, h * 0.26, { fill: col, stroke: INK, sw, r: 8 }) + seg(c, x + w * 0.5, y + h * 0.54, x + w * 0.5, y + h * 0.8, INK, sw);
const tick = (c, x, y, ok) => circle(c, x, y, 22, { fill: ok ? MINTD : '#4A1A12', stroke: ok ? MINT : CORAL, sw: 3 }) + (ok ? `<path d="M${f1(c.X(x) - 10)} ${y}l7 8l13 -15" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : seg(c, x - 8, y - 8, x + 8, y + 8, '#FFFFFF', 4) + seg(c, x + 8, y - 8, x - 8, y + 8, '#FFFFFF', 4));

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'lpc'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: LEMON }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-a{0%,100%{transform:translateX(0px)}50%{transform:translateX(${sg * 12}px)}}@keyframes ${P}-b{0%,100%{transform:translateX(0px)}50%{transform:translateX(${sg * -12}px)}}@keyframes ${P}-p{0%,100%{transform:translateY(0px)}50%{transform:translateY(-9px)}}`);
  const zz = [[0, 0], [26, 22], [-4, 48], [28, 76], [2, 104], [24, 132], [0, 160]];
  // first half: the ad
  s += `<g style="animation:${P}-a 5s ease-in-out infinite">` + poly(c, [[80, 420], ...zz.map(([x, y]) => [516 + x, 420 + y]), [80, 580]], CORAL, CORALD, 3) + tx(c, 110, 486, t.ad[0], { size: 31, fill: '#3A0E03', weight: 500 }) + tx(c, 110, 540, t.ad[1], { size: 34, font: 'serif', fill: '#3A0E03' }) + '</g>';
  // second half: the page
  s += `<g style="animation:${P}-b 5s ease-in-out infinite">` + poly(c, [...zz.map(([x, y]) => [562 + x, 420 + y]), [938, 580], [938, 420]], MINT, MINTD, 3) + tx(c, 616, 486, t.page[0], { size: 31, fill: '#04382B', weight: 500 }) + tx(c, 616, 540, t.page[1], { size: 34, font: 'serif', fill: '#04382B' }) + '</g>';
  // the delivered parcel
  s += `<g style="animation:${P}-p 3s ease-in-out infinite">` + parcel(c, 1040, 500, 148) + `<path d="M${f1(c.X(1040) - 28)} 506l20 22l38 -44" fill="none" stroke="${VIOLET}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  s += tx(c, 298, 630, t.labels[0], { size: 29, fill: C.fg70, anchor: 'middle' }) + tx(c, 750, 630, t.labels[1], { size: 29, fill: C.fg70, anchor: 'middle' }) + tx(c, 1040, 630, t.labels[2], { size: 29, fill: C.fg, anchor: 'middle' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the leaking pipe ───────────────────────────────────────────────────
export const FAULT = ['lourde', 'promesse', 'formulaire', 'rappel', 'adresse'];
export const FAULT_ON = ['lourde', 'promesse', 'formulaire'];
// constructed example: share of people who pass each joint, [without the fault, with the fault]
export const PASS = { lourde: [0.92, 0.64], promesse: [0.12, 0.06], formulaire: [0.6, 0.36], rappel: [0.8, 0.52], adresse: [0.86, 0.66] };
export const CLICKS = 1000;
export const flow = (st) => FAULT.reduce((a, k) => [...a, Math.round(a[a.length - 1] * PASS[k][st[k] ? 1 : 0])], [CLICKS]);
// the single repair that gives back the most delivered parcels
export const bestFix = (st) => {
  const now = flow(st)[5]; let b = null;
  FAULT.forEach((k) => { if (!st[k]) return; const n = flow({ ...st, [k]: false })[5]; if (!b || n > b.n) b = { k, n }; });
  return b && b.n > now ? b : null;
};

export function fuite(t, rtl, on0 = FAULT_ON) {
  const c = ctx(rtl); const P = 'lpf'; const css = []; const H = 1570; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-go{to{stroke-dashoffset:-64}}@keyframes ${P}-dr{0%{transform:translateY(-44px);opacity:0}25%{opacity:1}100%{transform:translateY(10px);opacity:.2}}`);
  FAULT.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-of-${k}{opacity:0}`));
  // the funnel at the top
  s += poly(c, [[300, 168], [580, 168], [492, 256], [388, 256]], '#22306B', WATER, 4) + poly(c, [[324, 190], [556, 190], [490, 250], [390, 250]], WATER);
  s += tx(c, 440, 236, num(c, t.thousand), { size: 46, font: 'serif', fill: '#04233A', anchor: 'middle' }) + tx(c, 620, 226, t.start, { size: 34, fill: C.fg });
  const Y0 = 306; const DY = 208; const pw = 92;
  s += rect(c, 440 - pw / 2, 254, pw, 1064, { fill: '#0A1026', stroke: EDGE, sw: 4, r: 6 });
  const water = (n) => 8 + 66 * Math.sqrt(n / CLICKS);
  s += rect(c, 440 - water(1000) / 2, 258, water(1000), 44, { fill: WATER, stroke: 'none' });
  FAULT.forEach((k, i) => {
    const y = Y0 + i * DY;
    // what is left after this joint: one drawing per combination of the faults met so far
    for (let m = 0; m < 2 ** (i + 1); m += 1) {
      const st = {}; FAULT.slice(0, i + 1).forEach((q, j) => { st[q] = !!(m & (2 ** j)); });
      const fl = flow(st); const n = fl[i + 1]; const w = water(n);
      css.push(`div${FAULT.slice(0, i + 1).map((q) => (st[q] ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg .${P}-${i}-${m}{opacity:1}`);
      const base = FAULT.slice(0, i + 1).every((q) => st[q] === on(q));
      s += `<g class="${P}-t ${P}-x ${P}-${i}-${m}" opacity="${base ? 1 : 0}">` + rect(c, 440 - w / 2, y + 30, w, i === 4 ? 146 : DY - 46, { fill: WATER, stroke: 'none' }) + tx(c, 80, y + 76, num(c, n), { size: 66, font: 'serif', fill: i === 4 ? MINT : LEMON }) + (i === 4 ? tx(c, 230, 1416, num(c, n), { size: 92, font: 'serif', fill: MINT, anchor: 'middle' }) : '') + '</g>';
    }
    s += fit(c, 80, y + 122, t.stages[i], 290, 31, 2, 38, { fill: C.fg });
    // the joint and its hole
    s += rect(c, 380, y - 10, 120, 40, { fill: '#3A4580', stroke: '#8C99E0', sw: 3, r: 6 }) + circle(c, 398, y + 10, 6, { fill: '#8C99E0' }) + circle(c, 482, y + 10, 6, { fill: '#8C99E0' });
    s += poly(c, [[566, y + 108], [664, y + 108], [650, y + 168], [580, y + 168]], '#2A3158', '#7F8AC9', 3);
    const jet = (bad) => (bad ? [0, 18, 36] : [10]).map((d, q) => curve(c, `M 498 ${y + 8 + d / 3} Q ${560 + d / 2} ${y + 4 + d / 2} ${604 + d / 3} ${y + 100}`, CORAL, bad ? 8 : 3, ` stroke-dasharray="${bad ? '20 12' : '3 29'}" style="animation:${P}-go ${f1(0.9 + q * 0.2)}s linear infinite"`)).join('') + (bad ? [590, 616, 640] : [614]).map((x, q) => `<g style="animation:${P}-dr ${f1(1.1 + q * 0.3)}s linear ${f1(q * 0.25)}s infinite">` + circle(c, x, y + 112, bad ? 9 : 5, { fill: CORAL }) + '</g>').join('') + poly(c, [[572, y + 132], [658, y + 132], [650, y + 168], [580, y + 168]], bad ? CORAL : '#5A3230');
    const say = (bad) => tx(c, 690, y + 46, t.pass(num(c, Math.round(PASS[k][bad ? 1 : 0] * 100))), { size: 36, font: 'serif', fill: bad ? CORAL : MINT }) + fit(c, 690, y + 96, t.faults[i][bad ? 1 : 0], 430, 31, 2, 40, { fill: bad ? '#FFC2B0' : C.fg70 });
    s += `<g class="${P}-t ${P}-o ${P}-of-${k}" opacity="${on(k) ? 0 : 1}">${jet(false)}${say(false)}</g><g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">${jet(true)}${say(true)}</g>`;
  });
  s += rect(c, 80, 1322, 1040, 130, { fill: 'none', stroke: MINT, sw: 3, r: 14 }) + parcel(c, 1030, 1388, 92) + tx(c, 360, 1378, t.final[0], { size: 37, font: 'serif', fill: C.fg }) + tx(c, 360, 1426, t.final[1], { size: 31, fill: C.fg70 });
  s += footer(c, t, 1506);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. four lines, four termini ───────────────────────────────────────────
export const KIND = ['colis', 'devis', 'rdv', 'attente'];
const K_DEF = 'colis';
const KCOL = { colis: CORAL, devis: LEMON, rdv: LILAC, attente: WATER };

export function compte(t, rtl, st = K_DEF) {
  const c = ctx(rtl); const P = 'lpk'; const css = []; const H = 1360;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-tr{0%,6%{transform:translateY(0px)}22%,28%{transform:translateY(192px)}44%,50%{transform:translateY(384px)}66%,72%{transform:translateY(576px)}88%,100%{transform:translateY(768px)}}@keyframes ${P}-fg{0%,100%{opacity:.35}50%{opacity:1}}`);
  KIND.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => KIND.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // the page
  s += rect(c, 80, 156, 470, 946, { fill: '#232B57', stroke: '#8C99E0', sw: 4, r: 44 }) + rect(c, 100, 202, 430, 868, { fill: SCREEN, stroke: 'none', r: 12 }) + rect(c, 255, 174, 120, 14, { fill: '#0A1026', stroke: 'none', r: 7 });
  each((k, i) => {
    const d = t.kinds[i]; const col = KCOL[k];
    let g = rect(c, 100, 202, 430, 178, { fill: col, stroke: 'none', r: 12 }) + fit(c, 124, 262, d.promise, 388, 37, 3, 48, { fill: INK, font: 'serif' });
    g += tx(c, 124, 430, t.fieldsLabel, { size: 30, fill: GREY, weight: 400 });
    d.fields.forEach((l, q) => { g += rect(c, 122, 450 + q * 88, 386, 74, { fill: '#FFFFFF', stroke: '#8B86B8', sw: 2, r: 10 }) + tx(c, 144, 497 + q * 88, l, { size: 31, fill: INK, weight: 400 }); });
    const by = 450 + d.fields.length * 88 + 8;
    g += rect(c, 122, by, 386, 92, { fill: INK, stroke: 'none', r: 14 }) + tx(c, 315, by + 57, d.button, { size: 33, fill: '#FFFFFF', anchor: 'middle', weight: 500 });
    return g + fit(c, 124, by + 136, d.small, 388, 29, 2, 36, { fill: GREY, weight: 400 });
  });
  // the line
  const lx = 640; const y0 = 226; const dy = 192;
  each((k, i) => {
    const d = t.kinds[i]; const col = KCOL[k];
    let g = seg(c, lx, y0, lx, y0 + dy * 4, col, 16);
    d.stops.forEach((l, q) => {
      const y = y0 + q * dy; const end = q === 4;
      g += circle(c, lx, y, end ? 32 : 24, { fill: end ? MINT : '#000000', stroke: end ? MINTD : col, sw: 7 }) + fit(c, 710, y + 12, l, 400, end ? 37 : 34, 1, 40, { fill: end ? MINT : C.fg, font: end ? 'serif' : 'sans' });
      if (q === 1) g += `<g style="animation:${P}-fg 2.2s ease-in-out infinite">` + rect(c, 710, y + 34, 400, 58, { fill: 'none', stroke: CORAL, sw: 2, r: 8, dash: '8 6' }) + '</g>' + tx(c, 728, y + 73, t.usual, { size: 30, fill: '#FFC2B0' });
      if (end) g += rect(c, 710, y + 34, 400, 60, { fill: MINTD, stroke: MINT, sw: 2, r: 8 }) + tx(c, 728, y + 74, t.here, { size: 31, fill: '#FFFFFF', weight: 500 });
    });
    return g + `<g style="animation:${P}-tr 9s ease-in-out infinite">` + rect(c, lx - 20, y0 - 34, 40, 68, { fill: '#FFFFFF', stroke: INK, sw: 4, r: 12 }) + rect(c, lx - 12, y0 - 24, 24, 20, { fill: col, stroke: 'none', r: 4 }) + '</g>';
  });
  s += rect(c, 80, 1134, 1040, 112, { fill: PANEL, stroke: LILAC, sw: 2, r: 14 });
  each((k, i) => fit(c, 112, 1182, t.kinds[i].rule, 980, 31, 2, 44, { fill: C.fg }));
  s += footer(c, t, 1296);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the torn ticket ────────────────────────────────────────────────────
export const SCENE = ['accueil', 'catalogue', 'langue', 'suite'];
// the four checks: same product, same words and language, price and delivery visible, one action
export const CHECK = { accueil: [0, 0, 0, 0], catalogue: [1, 0, 0, 0], langue: [1, 0, 1, 1], suite: [1, 1, 1, 1] };
const P_DEF = 'accueil';
// text whose direction does not follow the figure (a French screen inside an Arabic figure and the reverse); x is logical
const solo = (c, x, y, str, o, r) => `<text x="${f1(c.X(x))}" y="${f1(y)}" direction="${r ? 'rtl' : 'ltr'}" text-anchor="middle" style="font-family:${o.font === 'serif' && !r ? 'var(--font-instrument-serif), Georgia, serif' : "var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif"};font-size:${o.size}px;font-weight:${o.weight || 400}" fill="${o.fill}">${str}</text>`;

export function phrase(t, rtl, st = P_DEF) {
  const c = ctx(rtl); const P = 'lpp'; const css = []; const H = 1430; const sg = rtl ? -1 : 1;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-sh{0%,100%{transform:translateX(0px)}50%{transform:translateX(${sg * 14}px)}}@keyframes ${P}-in{0%,100%{transform:translateX(0px)}50%{transform:translateX(${sg * -3}px)}}@keyframes ${P}-pu{0%,100%{opacity:1}50%{opacity:.55}}`);
  SCENE.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => SCENE.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const top = 168; const bot = 838; const teeth = [0, 34, -10, 36, 4, 40, -6, 30, 0];
  const zig = (x) => teeth.map((d, i) => [x + d, top + (i * (bot - top)) / 8]);
  // the ad
  s += poly(c, [[80, top], ...zig(556), [80, bot]], CORAL, CORALD, 4) + tx(c, 112, 220, t.adTag, { size: 31, fill: '#3A0E03', weight: 500 });
  s += sofa(c, 112, 248, 400, 260, '#7A5BE8');
  s += fit(c, 112, 566, t.adText, 410, 37, 4, 50, { fill: '#2B0A02', font: 'serif' });
  s += rect(c, 112, 752, 260, 64, { fill: INK, stroke: 'none', r: 32 }) + tx(c, 242, 795, t.adBtn, { size: 31, fill: '#FFFFFF', anchor: 'middle', weight: 500 });
  // the first screen, four versions; only the last one carries the same tear
  each((k) => {
    const ok = k === 'suite'; const dx = ok ? 18 : 78;
    const left = ok ? zig(556 + dx) : k === 'accueil' ? [[556 + dx, top], [556 + dx, bot]] : k === 'catalogue' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((q) => [556 + dx + (q % 2 ? 22 : 0), top + (q * (bot - top)) / 10]) : [0, 1, 2, 3, 4].map((q) => [556 + dx + [0, 40, 0, 40, 0][q], top + (q * (bot - top)) / 4]);
    const L = 556 + dx + 56; const R = 1096; const M = (L + R) / 2; const w = R - L;
    let g = `<g style="animation:${P}-${ok ? 'in' : 'sh'} ${ok ? 3 : 2.6}s ease-in-out infinite">` + poly(c, [...left, [1120, bot], [1120, top]], SCREEN, ok ? MINT : '#8B86B8', 4);
    if (k === 'accueil') {
      g += rect(c, L, 204, w, 62, { fill: '#DCD6F5', stroke: 'none', r: 8 }) + [0, 1, 2].map((q) => seg(c, R - 60, 222 + q * 13, R - 20, 222 + q * 13, INK, 4)).join('') + tx(c, L + 18, 246, t.brand, { size: 31, fill: INK, weight: 500 });
      g += rect(c, L, 284, w, 250, { fill: '#BFB6E6', stroke: 'none', r: 8 }) + fit(c, M, 390, t.home[0], w - 40, 38, 2, 48, { fill: INK, anchor: 'middle', font: 'serif' });
      t.home.slice(1).forEach((l, q) => { g += rect(c, L, 556 + q * 90, w, 74, { fill: '#FFFFFF', stroke: '#C9C3E6', sw: 2, r: 8 }) + tx(c, M, 604 + q * 90, l, { size: 31, fill: GREY, anchor: 'middle', weight: 400 }); });
    } else if (k === 'catalogue') {
      g += tx(c, L, 236, t.cat, { size: 33, fill: INK, weight: 500 });
      for (let q = 0; q < 12; q += 1) { const x = L + (q % 3) * (w / 3); const y = 264 + Math.floor(q / 3) * 140; g += sofa(c, x, y, w / 3 - 14, 90, q === 7 ? '#7A5BE8' : ['#9AA3C9', '#C7A58E', '#8FB7A4', '#B99A7C'][q % 4], 2) + rect(c, x, y + 100, w / 3 - 40, 14, { fill: '#CFC9E8', stroke: 'none', r: 6 }); }
    } else if (k === 'langue') {
      const r2 = !rtl;
      g += sofa(c, L, 204, w, 240, '#7A5BE8') + solo(c, M, 520, t.other[0], { size: 37, fill: INK, font: 'serif' }, r2) + solo(c, M, 576, t.other[1], { size: 33, fill: INK }, r2) + solo(c, M, 640, t.other[2], { size: 33, fill: GREY }, r2) + rect(c, L, 700, w, 92, { fill: VIOLET, stroke: 'none', r: 14 }) + solo(c, M, 757, t.other[3], { size: 34, fill: '#FFFFFF', weight: 500 }, r2);
    } else {
      g += sofa(c, L, 204, w, 240, '#7A5BE8') + fit(c, L, 498, t.same[0], w, 37, 2, 46, { fill: INK, font: 'serif' }) + fit(c, L, 600, t.same[1], w, 32, 2, 42, { fill: GREY, weight: 400 }) + `<g style="animation:${P}-pu 2s ease-in-out infinite">` + rect(c, L, 700, w, 92, { fill: MINTD, stroke: 'none', r: 14 }) + tx(c, M, 757, t.same[2], { size: 34, fill: '#FFFFFF', anchor: 'middle', weight: 500 }) + '</g>';
    }
    return g + '</g>';
  });
  s += tx(c, 300, 890, t.halves[0], { size: 31, fill: CORAL, anchor: 'middle' }) + tx(c, 868, 890, t.halves[1], { size: 31, fill: C.fg70, anchor: 'middle' });
  // checks
  t.checks.forEach((l, q) => {
    const x = 80 + (q % 2) * 530; const y = 924 + Math.floor(q / 2) * 108;
    s += rect(c, x, y, 510, 92, { fill: NIGHT, stroke: EDGE, sw: 2, r: 12 }) + tx(c, x + 90, y + 57, l, { size: 31, fill: C.fg });
  });
  each((k) => CHECK[k].map((v, q) => tick(c, 80 + (q % 2) * 530 + 46, 924 + Math.floor(q / 2) * 108 + 46, !!v)).join(''));
  s += rect(c, 80, 1146, 1040, 168, { fill: PANEL, stroke: LILAC, sw: 2, r: 14 });
  each((k, i) => tx(c, 112, 1202, t.verdict[i][0], { size: 38, font: 'serif', fill: k === 'suite' ? MINT : CORAL }) + fit(c, 112, 1250, t.verdict[i][1], 976, 31, 2, 42, { fill: C.fg }));
  s += footer(c, t, 1366);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 4. the order form ─────────────────────────────────────────────────────
// 0 = kept; the others leave in the order of their rank
export const FIELDS = [['civ', 1], ['nom', 0], ['mail', 2], ['tel', 0], ['pays', 3], ['wil', 0], ['com', 0], ['cp', 4], ['adr', 0], ['mdp', 5], ['src', 6]];
export const VMAX = 6;
const V_DEF = 2;
export const left = (v) => FIELDS.length - v;
const FH = 92; const FOLD = 648;
export const onFirst = (v) => left(v) * FH + 90 <= FOLD;

export function champs(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'lph'; const css = []; const H = 1610;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease,transform .45s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-bt{0%,100%{opacity:1}50%{opacity:.7}}@keyframes ${P}-th{0%,100%{transform:translateY(0px)}50%{transform:translateY(-26px)}}`);
  const top = 226;
  // phone
  s += rect(c, 80, 156, 500, FOLD + 120, { fill: '#232B57', stroke: '#8C99E0', sw: 4, r: 44 }) + rect(c, 100, top - 14, 460, FOLD + 4, { fill: SCREEN, stroke: 'none', r: 10 }) + rect(c, 270, 178, 120, 14, { fill: '#0A1026', stroke: 'none', r: 7 });
  s += rect(c, 100, 936, 460, 526, { fill: 'rgba(183,166,255,.10)', stroke: LILAC, sw: 2, r: 10, dash: '10 10' });
  // y of the k-th visible row; rows past the fold jump under the phone
  const slot = (k) => (k < 7 ? top + k * FH : 954 + (k - 7) * FH);
  const rowOf = (i, v) => FIELDS.slice(0, i).filter(([, r]) => !r || r > v).length;
  FIELDS.forEach(([k, r], i) => {
    const y0 = slot(0);
    for (let v = 0; v <= VMAX; v += 1) { const gone = r && r <= v; css.push(`div[data-v="${v}"]>svg .${P}-f${i}{transform:translateY(${f1(slot(rowOf(i, v)) - y0)}px);opacity:${gone ? 0 : 1}}`); }
    const gone0 = r && r <= v0;
    s += `<g class="${P}-t ${P}-f${i}" data-field="${k}" transform="translate(0 ${f1(slot(rowOf(i, v0)) - y0)})" opacity="${gone0 ? 0 : 1}">` + rect(c, 118, y0, 424, FH - 12, { fill: '#FFFFFF', stroke: r ? CORAL : '#8B86B8', sw: r ? 3 : 2, r: 10 }) + tx(c, 138, y0 + 51, t.fields[i], { size: 32, fill: r ? CORALD : INK, weight: r ? 400 : 500 }) + '</g>';
  });
  for (let v = 0; v <= VMAX; v += 1) css.push(`div[data-v="${v}"]>svg .${P}-btn{transform:translateY(${f1(slot(left(v)) - slot(0))}px)}`);
  s += `<g class="${P}-t ${P}-btn" transform="translate(0 ${f1(slot(left(v0)) - slot(0))})"><g style="animation:${P}-bt 2s ease-in-out infinite">` + rect(c, 118, slot(0), 424, FH - 10, { fill: MINTD, stroke: MINT, sw: 3, r: 14 }) + tx(c, 330, slot(0) + 53, t.btn, { size: 33, fill: '#FFFFFF', anchor: 'middle', weight: 500 }) + '</g></g>';
  // removed fields and their reason
  s += tx(c, 640, 190, t.outHead, { size: 33, fill: CORAL, weight: 500 });
  const ranks = FIELDS.map(([, r], i) => ({ i, r })).filter((q) => q.r).sort((a, b) => a.r - b.r);
  ranks.forEach(({ i, r }, q) => {
    const y = 216 + q * 152; const set = []; for (let v = r; v <= VMAX; v += 1) set.push(v);
    css.push(`${set.map((v) => `div[data-v="${v}"]>svg .${P}-r${r}`).join(',')}{opacity:1}${set.map((v) => `div[data-v="${v}"]>svg .${P}-k${r}`).join(',')}{opacity:0}`);
    s += rect(c, 640, y, 480, 138, { fill: NIGHT, stroke: EDGE, sw: 2, r: 12, dash: '8 8' });
    s += `<g class="${P}-t ${P}-o ${P}-k${r}" opacity="${r <= v0 ? 0 : 1}">` + tx(c, 880, y + 80, t.still, { size: 30, fill: C.fg35, anchor: 'middle' }) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-r${r}" opacity="${r <= v0 ? 1 : 0}">` + rect(c, 640, y, 480, 138, { fill: PANEL, stroke: CORAL, sw: 2, r: 12 }) + poly(c, [[640, y + 12], [652, y + 12], [652, y + 126], [640, y + 126]], CORAL) + tx(c, 672, y + 45, t.fields[i], { size: 32, fill: CORAL, weight: 500 }) + fit(c, 672, y + 86, t.why[q], 436, 30, 2, 36, { fill: C.fg }) + '</g>';
  });
  // the verdict
  s += rect(c, 640, 1146, 480, 316, { fill: PANEL, stroke: LEMON, sw: 2, r: 14 });
  for (let v = 0; v <= VMAX; v += 1) {
    css.push(`div[data-v="${v}"]>svg .${P}-s${v}{opacity:1}`);
    const ok = onFirst(v);
    s += `<g class="${P}-t ${P}-x ${P}-s${v}" data-left="${left(v)}" opacity="${v === v0 ? 1 : 0}">` + (ok ? '' : tx(c, 330, 906, t.fold, { size: 29, fill: '#E6E0FF', anchor: 'middle' })) + tx(c, 670, 1252, num(c, left(v)), { size: 104, font: 'serif', fill: ok ? MINT : LEMON }) + tx(c, 800, 1236, t.asked, { size: 33, fill: C.fg }) + fit(c, 670, 1324, ok ? t.up : t.down, 360, 32, 3, 44, { fill: ok ? MINT : '#FFC2B0' }) + '</g>';
  }
  s += `<g style="animation:${P}-th 2.4s ease-in-out infinite">` + `<path d="M${f1(c.X(1074))} 1434v-44m-16 18l16 -18l16 18" fill="none" stroke="${LEMON}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  s += footer(c, t, 1534);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 5. the same page, face to face ────────────────────────────────────────
export function miroir(t, rtl) {
  const c = ctx(rtl); const P = 'lpm'; const css = []; const H = 1500;
  const ROSE = '#FF9BC2'; const TEAL = '#12A594'; const PLUM = '#4A1942'; const CREAM = '#FFF6EC';
  let s = head(c, t, H);
  css.push(`@keyframes ${P}-ax{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-fl{0%,40%{transform:translateX(0px)}55%,100%{transform:translateX(14px)}}@keyframes ${P}-fr{0%,40%{transform:translateX(0px)}55%,100%{transform:translateX(-14px)}}`);
  // absolute coordinates: each phone keeps its own direction whatever the figure's
  const T = (x, y, str, o) => `<text x="${f1(x)}" y="${f1(y)}" direction="${o.r ? 'rtl' : 'ltr'}" text-anchor="${o.a || 'start'}" style="font-family:${o.serif && !o.r ? 'var(--font-instrument-serif), Georgia, serif' : "var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif"};font-size:${o.size}px;font-weight:${o.w || 400}" fill="${o.fill || INK}">${str}</text>`;
  const R = (x, y, w, h, fill, st = 'none', sw = 0, r = 10) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
  const phone = (x, d, r) => {
    // x: left edge; inside, "start" is the left edge in French and the right edge in Arabic
    const L = x + 22; const W0 = 416; const sx = (q) => (r ? L + W0 - q : L + q); const bx = (q, w) => (r ? L + W0 - q - w : L + q);
    let g = R(x, 160, 460, 860, PLUM, ROSE, 4, 44) + R(L, 204, W0, 786, CREAM, 'none', 0, 12) + R(x + 170, 176, 120, 14, '#16060F', 'none', 0, 7);
    g += T(sx(20), 256, d.brand, { r: false, a: r ? 'end' : 'start', size: 31, w: 500, fill: PLUM }) + [0, 1, 2].map((q) => R(bx(W0 - 66, 46), 230 + q * 13, 46, 5, PLUM)).join('');
    // the photo is not mirrored
    g += R(L, 276, W0, 176, '#FBD7E5', 'none', 0, 0) + R(L + 92, 316, 232, 74, TEAL, PLUM, 3, 14) + R(L + 62, 356, 58, 74, TEAL, PLUM, 3, 12) + R(L + 296, 356, 58, 74, TEAL, PLUM, 3, 12) + R(L + 116, 382, 184, 48, TEAL, PLUM, 3, 8) + `<path d="M${L + 356} 300l32 0l0 130" fill="none" stroke="${PLUM}" stroke-width="5"/><circle cx="${L + 356}" cy="302" r="14" fill="${LEMON}" stroke="${PLUM}" stroke-width="3"/>`;
    g += T(sx(20), 504, d.h[0], { r, size: 34, serif: 1 }) + T(sx(20), 546, d.h[1], { r, size: 34, serif: 1 });
    // three steps in reading order
    [0, 1, 2].forEach((q) => {
      const cx = sx(64 + q * 144);
      g += `<circle cx="${f1(cx)}" cy="606" r="28" fill="${ROSE}" stroke="${PLUM}" stroke-width="3"/>` + T(cx, 617, String(q + 1), { r: false, a: 'middle', size: 32, w: 500, fill: PLUM }) + T(cx, 668, d.steps[q], { r, a: 'middle', size: 29, fill: PLUM });
      if (q < 2) g += `<path d="M${f1(sx(100 + q * 144))} 606L${f1(sx(168 + q * 144))} 606" stroke="${PLUM}" stroke-width="3" stroke-dasharray="3 8"/>`;
    });
    // fields
    d.fields.forEach((l, q) => { const y = 696 + q * 84; g += R(L + 18, y, W0 - 36, 70, '#FFFFFF', '#C99BB3', 2) + T(sx(36), y + 45, l, { r, size: 30, fill: '#6B4A60' }); });
    g += T(r ? L + 36 : L + W0 - 36, 825, t.phone, { r: false, a: r ? 'start' : 'end', size: 29, w: 500, fill: PLUM });
    // button and its arrow
    g += R(L + 18, 876, W0 - 36, 88, TEAL, PLUM, 3, 14) + T(sx(50), 931, d.btn, { r, size: 33, w: 500, fill: '#FFFFFF' });
    const ax = r ? L + 92 : L + W0 - 92;
    g += `<g style="animation:${P}-${r ? 'fr' : 'fl'} 2.6s ease-in-out infinite"><path d="${r ? `M${ax + 24} 920H${ax - 20}m18 -18l-18 18l18 18` : `M${ax - 24} 920H${ax + 20}m-18 -18l18 18l-18 18`}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return g;
  };
  s += phone(c.RX(80, 460), t.fr, false) + phone(c.RX(660, 460), t.ar, true);
  s += `<line x1="600" y1="150" x2="600" y2="1030" stroke="${LEMON}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round" style="animation:${P}-ax 2.4s ease-in-out infinite"/>`;
  const col = (x, title, items, color) => { s += rect(c, x, 1064, 508, 300, { fill: NIGHT, stroke: color, sw: 2, r: 14 }) + tx(c, x + 28, 1116, title, { size: 34, font: 'serif', fill: color }); items.forEach((l, q) => { s += circle(c, x + 38, 1168 + q * 54, 7, { fill: color }) + tx(c, x + 60, 1179 + q * 54, l, { size: 31, fill: C.fg }); }); };
  col(80, t.flipHead, t.flip, ROSE); col(612, t.keepHead, t.keep, '#5FD6C6');
  s += footer(c, t, 1422);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 6. two patches of fog ─────────────────────────────────────────────────
// constructed example: out of 100 clicks, version A brings 4 confirmed orders and version B brings 6
export const NCLICK = [100, 200, 400, 800, 1600, 3200];
export const RATE = { a: 0.04, b: 0.06 };
const E_DEF = 2;
// Wilson 95 % interval of a proportion
export const wilson = (p, n) => { const z = 1.96; const d = 1 + (z * z) / n; const m = (p + (z * z) / (2 * n)) / d; const h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d; return [m - h, m + h]; };
// 0 cannot tell (one interval holds the other rate), 1 a hint (they still overlap), 2 clear
export const verdictOf = (n) => { const A = wilson(RATE.a, n); const B = wilson(RATE.b, n); if (A[1] >= RATE.b || B[0] <= RATE.a) return 0; return A[1] >= B[0] ? 1 : 2; };
const VCOL = [CORAL, LEMON, MINT];

export function essai(t, rtl, v0 = E_DEF) {
  const c = ctx(rtl); const P = 'lpe'; const css = []; const H = 1240;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-dr{0%,100%{transform:translateX(-10px)}50%{transform:translateX(10px)}}`);
  const X = (p) => 130 + p * 100 * 72; const lane = { a: 350, b: 606 };
  s += rect(c, 80, 156, 1040, 660, { fill: NIGHT, stroke: EDGE, sw: 2, r: 16 });
  for (let k = 0; k <= 13; k += 1) { s += seg(c, X(k / 100), 236, X(k / 100), 742, 'rgba(183,166,255,.18)', 2); if (k % 2 === 0) s += tx(c, X(k / 100), 788, num(c, k), { size: 30, fill: C.fg70, anchor: 'middle' }); }
  s += seg(c, X(0), 742, X(0.13), 742, LILAC, 3);
  s += tx(c, 112, 210, t.axis, { size: 30, fill: C.fg70 }) + tx(c, 1088, 210, t.zone, { size: 30, fill: CORAL, anchor: 'end' });
  NCLICK.forEach((n, v) => {
    css.push(`div[data-v="${v}"]>svg .${P}-s${v}{opacity:1}`);
    const A = wilson(RATE.a, n); const B = wilson(RATE.b, n); const vd = verdictOf(n);
    let g = '';
    if (A[1] > B[0]) g += rect(c, X(B[0]), 240, X(A[1]) - X(B[0]), 502, { fill: 'rgba(255,122,89,.16)', stroke: CORAL, sw: 2, dash: '6 8' });
    [['a', A, '#4FA9E0'], ['b', B, '#E0669A']].forEach(([k, iv, col]) => {
      const x1 = X(iv[0]); const x2 = X(iv[1]); const cnt = Math.max(3, Math.round((x2 - x1) / 46)); const y = lane[k];
      for (let q = 0; q < cnt; q += 1) { const px = x1 + ((q + 0.5) * (x2 - x1)) / cnt; g += `<g style="animation:${P}-dr ${f1(3 + (q % 3) * 0.7)}s ease-in-out infinite"><ellipse cx="${f1(c.X(px))}" cy="${f1(y + (q % 2 ? 12 : -12))}" rx="${f1(((x2 - x1) / cnt) * 0.78)}" ry="${40 + (q % 3) * 6}" fill="${col}" opacity=".38"/></g>`; }
      g += seg(c, x1, y, x2, y, col, 5) + seg(c, x1, y - 26, x1, y + 26, col, 5) + seg(c, x2, y - 26, x2, y + 26, col, 5);
      g += circle(c, X(RATE[k]), y, 20, { fill: '#FFFFFF', stroke: col, sw: 6 });
      g += rect(c, 104, y + 78, 780, 46, { fill: NIGHT, stroke: 'none', r: 8 }) + tx(c, 112, y + 112, `${t.names[k === 'a' ? 0 : 1]}${t.sep}${t.orders(num(c, Math.round(RATE[k] * n)), num(c, n))}`, { size: 33, fill: k === 'a' ? '#9AD6FF' : '#FFB3D1', weight: 400 });
    });
    g += tx(c, 112, 916, t.verdict[vd][0], { size: 46, font: 'serif', fill: VCOL[vd] }) + fit(c, 112, 976, t.verdict[vd][1], 976, 32, 3, 46, { fill: C.fg });
    s += `<g class="${P}-t ${P}-x ${P}-s${v}" data-verdict="${vd}" opacity="${v === v0 ? 1 : 0}">${g}</g>`;
  });
  s += `<rect x="${f1(c.RX(80, 1040))}" y="846" width="1040" height="250" rx="14" fill="none" stroke="${LILAC}" stroke-width="2"/>`;
  s += footer(c, t, 1156);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function fuiteControls(locale) {
  const t = lang(locale).fuite;
  return { type: 'toggles', label: t.label, options: FAULT.map((value, i) => ({ value, label: t.options[i], on: FAULT_ON.includes(value) })), readout: (st) => { const b = bestFix(st); return t.say(flow(st), b ? t.fix(t.repair[FAULT.indexOf(b.k)], b.n) : FAULT.some((k) => st[k]) ? t.small : t.none); } };
}
export function phraseControls(locale) {
  const t = lang(locale).phrase; const d = STRINGS[loc(locale)].phrase;
  return { type: 'choice', label: t.label, default: P_DEF, options: SCENE.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const i = SCENE.indexOf(st); return t.say(t.options[i], CHECK[st].reduce((a, b) => a + b, 0), CHECK[st].map((v, q) => (v ? null : d.checks[q])).filter(Boolean)); } };
}
export function champsControls(locale) {
  const t = lang(locale).champs; const l = loc(locale); const d = STRINGS[l].champs;
  return { type: 'range', label: t.label, min: 0, max: VMAX, step: 1, default: V_DEF, format: (v) => (l === 'ar' ? I(v) : String(v)), readout: (v) => { const out = FIELDS.map(([, r], i) => ({ r, i })).filter((q) => q.r && q.r <= v).sort((a, b) => a.r - b.r).map((q) => d.fields[q.i]); return t.say(left(v), out, onFirst(v)); } };
}
export function compteControls(locale) {
  const t = lang(locale).compte; const d = STRINGS[loc(locale)].compte;
  return { type: 'choice', label: t.label, default: K_DEF, options: KIND.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const k = d.kinds[KIND.indexOf(st)]; return t.say(k.button, k.fields, k.stops[4]); } };
}
export function essaiControls(locale) {
  const t = lang(locale).essai; const l = loc(locale); const d = STRINGS[l].essai;
  const n = (v) => (l === 'ar' ? I(NCLICK[v]) : String(NCLICK[v]).replace(/(\d)(\d{3})$/, l === 'fr' ? '$1 $2' : '$1,$2'));
  const pc = (x) => { const s = (x * 100).toFixed(1); return l === 'en' ? s : s.replace('.', ','); };
  return { type: 'range', label: t.label, min: 0, max: NCLICK.length - 1, step: 1, default: E_DEF, format: n, readout: (v) => { const N = NCLICK[v]; const A = wilson(RATE.a, N); const B = wilson(RATE.b, N); return t.say(n(v), Math.round(N * RATE.a), Math.round(N * RATE.b), [pc(A[0]), pc(A[1])], [pc(B[0]), pc(B[1])], d.verdict[verdictOf(N)][0]); } };
}
