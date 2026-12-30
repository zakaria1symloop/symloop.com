// Bespoke animated figures for the 2027 post "Monétiser une application mobile en Algérie" (an app does not earn, a moment in it does).
// A sewing thread with a travelling till, a cabinet of drawers, a border post, a jar of tokens, a ladder with a wall, a one-month dial.
//  coverArt():  the cover; a thread of moments, one of them opens the till.
//  caisse():    reader-driven choice (data-choice): six revenue models; the till moves to the moment, who pays and what to build.
//  tiroirs():   reader-driven toggles (data-t-*): six models on a cabinet of 18 drawers; drawers opened = parts to build. Counts = parts().
//  douane():    reader-driven toggles (data-t-*): five kinds of things sold; each crate takes its road to one of three gates.
//  bocal():     reader-driven range (data-v, 0 to 10): a seamstress's prepaid jar; one token leaves per order paid in cash.
//  echelle():   reader-driven choice (data-choice): where the paywall stands; 1,000 installs climb to the second payment. Numbers = CLIMB.
//  cadran():    reader-driven choice (data-choice): seven events in the life of a subscription; hand, padlock, app and server.
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 29 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './monetiser-strings.mjs';

export const STRINGS = DRAWN;
const PETROL = '#08262E';
const PANEL = '#0D3640';
const EDGE = '#2F7482';
const SAFF = '#FFA62B';
const SAFFD = '#8A4B00';
const FUCH = '#F0509A';
const FUCHL = '#FFB3D4';
const LIME = '#C9E265';
const LIMED = '#42590C';
const ICE = '#8FE3F0';
const PEARL = '#F3F8F7';
const INK = '#0A2A30';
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
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + tx(c, 80, 124, t.header, { size: 30, fill: SAFF });
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 32, fill: C.fg }) + tx(c, 80, y + 46, t.note, { size: 29, fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
const coin = (c, x, y, r = 20) => circle(c, x, y, r, { fill: SAFF, stroke: SAFFD, sw: 3 }) + circle(c, x, y, r * 0.62, { fill: 'none', stroke: SAFFD, sw: 2 }) + circle(c, x, y, r * 0.2, { fill: SAFFD });
// a till, top-left (x, y), width w; the drawer is drawn out
const till = (c, x, y, w, col = PEARL) => {
  const u = w / 100;
  return rect(c, x + 22 * u, y, 56 * u, 22 * u, { fill: INK, stroke: col, sw: 3, r: 5 }) + seg(c, x + 34 * u, y + 11 * u, x + 64 * u, y + 11 * u, LIME, 4) + poly(c, [[x + 14 * u, y + 24 * u], [x + 86 * u, y + 24 * u], [x + 98 * u, y + 62 * u], [x + 2 * u, y + 62 * u]], col, INK, 3)
    + [0, 1, 2, 3, 4, 5].map((q) => rect(c, x + (27 + (q % 3) * 17) * u, y + (31 + Math.floor(q / 3) * 14) * u, 12 * u, 9 * u, { fill: q === 5 ? FUCH : EDGE, stroke: 'none', r: 2 })).join('')
    + rect(c, x, y + 62 * u, w, 22 * u, { fill: SAFF, stroke: INK, sw: 3, r: 4 }) + rect(c, x + 38 * u, y + 70 * u, 24 * u, 6 * u, { fill: SAFFD, stroke: 'none', r: 3 });
};
const dot = (c, x, y, col) => circle(c, x, y - 10, 7, { fill: col });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'moc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: SAFF }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-56}}@keyframes ${P}-co{0%{transform:translateY(-96px);opacity:0}25%{opacity:1}70%,100%{transform:translateY(0px);opacity:1}}@keyframes ${P}-gl{0%,100%{opacity:.35}50%{opacity:1}}`);
  const bx = [110, 260, 410, 560]; const by = [520, 468, 524, 470];
  const d = `M 60 500 C 90 540 100 540 110 520 S 220 440 260 468 S 370 560 410 524 S 520 430 560 470 S 700 560 790 520`;
  s += curve(c, d, EDGE, 6) + curve(c, d, ICE, 6, ` stroke-dasharray="20 36" style="animation:${P}-dash 2.4s linear infinite"`);
  bx.forEach((x, i) => { s += circle(c, x, by[i], 26, { fill: PETROL, stroke: ICE, sw: 4 }) + tx(c, x, by[i] + (i % 2 ? -52 : 74), t.beads[i], { size: 29, fill: C.fg70, anchor: 'middle' }); });
  s += `<g style="animation:${P}-gl 2.6s ease-in-out infinite">` + circle(c, 900, 478, 118, { fill: 'none', stroke: SAFF, sw: 3 }) + '</g>';
  s += till(c, 800, 416, 200) + `<g style="animation:${P}-co 3s ease-in infinite">` + coin(c, 900, 392, 32) + '</g>';
  s += tx(c, 1120, 634, t.here, { size: 32, fill: LIME, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the travelling till ────────────────────────────────────────────────
export const MODEL = ['usager', 'commission', 'pro', 'pub', 'vente', 'interne'];
const MCOL = { usager: FUCH, commission: SAFF, pro: ICE, pub: '#B49BFF', vente: LIME, interne: '#FF8A6B' };
const M_DEF = 'commission';
// the bead of the day on which each model earns (bead 0 is the install: nobody pays there)
export const BEAD = { usager: 1, pub: 2, pro: 3, interne: 4, commission: 5, vente: 6 };

export function caisse(t, rtl, st = M_DEF) {
  const c = ctx(rtl); const P = 'mok'; const css = []; const H = 1420;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-co{0%{transform:translateY(-38px);opacity:0}30%{opacity:1}70%,100%{transform:translateY(0px);opacity:1}}@keyframes ${P}-th{to{stroke-dashoffset:-48}}`);
  MODEL.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => MODEL.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const y0 = 214; const dy = 160; const tx0 = 250;
  const way = Array.from({ length: 7 }, (_, q) => [tx0 + (q % 2 ? 16 : -16), y0 + q * dy]);
  const d = way.map(([x, y], q) => (q ? `C ${way[q - 1][0]} ${way[q - 1][1] + 70} ${x} ${y - 70} ${x} ${y}` : `M ${x} ${y}`)).join(' ');
  s += curve(c, d, EDGE, 7) + curve(c, d, ICE, 4, ` stroke-dasharray="10 38" style="animation:${P}-th 2.6s linear infinite"`);
  way.forEach(([x, y], q) => {
    s += circle(c, x, y, 20, { fill: PETROL, stroke: q ? ICE : '#62747A', sw: 4 }) + tx(c, 306, y - 10, num(c, t.times[q]), { size: 30, fill: q ? ICE : C.fg55 }) + fit(c, 306, y + 30, t.beads[q], 320, 31, 2, 37, { fill: q ? C.fg : C.fg70 });
  });
  s += seg(c, way[0][0] - 10, y0 - 10, way[0][0] + 10, y0 + 10, FUCH, 5) + seg(c, way[0][0] + 10, y0 - 10, way[0][0] - 10, y0 + 10, FUCH, 5);
  each((k) => {
    const [x, y] = way[BEAD[k]];
    return circle(c, x, y, 27, { fill: MCOL[k], stroke: PEARL, sw: 4 }) + till(c, 80, y - 40, 112) + `<g style="animation:${P}-co 2.4s ease-in infinite">` + coin(c, 136, y - 62, 18) + '</g>' + seg(c, 196, y, x - 30, y, MCOL[k], 4, ' stroke-dasharray="4 10"');
  });
  // the card
  s += rect(c, 660, 160, 460, 1096, { fill: PETROL, stroke: EDGE, sw: 2, r: 18 });
  each((k, i) => {
    const m = t.models[i]; const col = MCOL[k]; const L = 692; const w = 408;
    let g = rect(c, 660, 160, 460, 96, { fill: col, stroke: 'none', r: 18 }) + rect(c, 660, 220, 460, 36, { fill: col, stroke: 'none' }) + fit(c, L, 222, m.name, 420, 36, 1, 40, { fill: INK, font: 'serif', weight: 500 });
    g += tx(c, L, 312, t.labels[0], { size: 30, fill: col }) + fit(c, L, 354, m.who, w, 33, 2, 42, { fill: C.fg });
    g += tx(c, L, 462, t.labels[1], { size: 30, fill: col }) + fit(c, L, 504, m.glad, w, 32, 3, 41, { fill: C.fg });
    g += tx(c, L, 650, t.labels[2], { size: 30, fill: col });
    m.build.forEach((l, q) => { const y = 694 + q * 82; g += rect(c, L, y - 22, 20, 20, { fill: col, stroke: 'none', r: 4 }) + fit(c, L + 38, y, l, w - 38, 31, 2, 37, { fill: C.fg }); });
    g += rect(c, 676, 1024, 428, 216, { fill: '#3A0D26', stroke: FUCH, sw: 2, r: 12 }) + tx(c, L, 1070, t.labels[3], { size: 30, fill: FUCHL }) + fit(c, L, 1112, m.breaks, w, 31, 3, 41, { fill: C.fg });
    return g;
  });
  s += footer(c, t, 1318);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the cabinet of drawers ─────────────────────────────────────────────
// which model opens which drawer (index of PART)
export const PART = ['compte', 'comptepro', 'contenus', 'mur', 'store', 'carte', 'especes', 'solde', 'recus', 'renouv', 'rembours', 'releve', 'espaces', 'rapport', 'stock', 'roles', 'fraude', 'mesure'];
export const NEED = {
  usager: ['compte', 'contenus', 'mur', 'store', 'recus', 'renouv', 'rembours', 'fraude'],
  commission: ['compte', 'comptepro', 'carte', 'especes', 'solde', 'recus', 'rembours', 'releve', 'roles', 'fraude'],
  pro: ['comptepro', 'mur', 'carte', 'recus', 'renouv', 'releve', 'roles'],
  pub: ['espaces', 'rapport', 'roles', 'fraude'],
  vente: ['compte', 'contenus', 'carte', 'especes', 'recus', 'rembours', 'stock', 'roles'],
  interne: ['roles', 'mesure', 'stock'],
};
export const T_ON = ['commission', 'pro'];
export const parts = (st) => PART.filter((p) => MODEL.some((m) => st[m] && NEED[m].includes(p)));
export const shared = (st) => PART.filter((p) => MODEL.filter((m) => st[m] && NEED[m].includes(p)).length > 1);

export function tiroirs(t, rtl, on0 = T_ON) {
  const c = ctx(rtl); const P = 'mod'; const css = []; const H = 1390; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease,transform .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-sw{0%,100%{transform:translateY(0px)}50%{transform:translateY(7px)}}`);
  MODEL.forEach((m) => css.push(`div[data-t-${m}]>svg .${P}-m-${m}{opacity:1}`));
  // model tokens
  MODEL.forEach((m, i) => {
    const x = 80 + (i % 3) * 352; const y = 160 + Math.floor(i / 3) * 86;
    s += rect(c, x, y, 336, 70, { fill: 'none', stroke: EDGE, sw: 2, r: 35 }) + circle(c, x + 36, y + 35, 18, { fill: 'none', stroke: MCOL[m], sw: 4 }) + tx(c, x + 68, y + 46, t.models[i], { size: 31, fill: C.fg55 });
    s += `<g class="${P}-t ${P}-x ${P}-m-${m}" opacity="${on(m) ? 1 : 0}">` + rect(c, x, y, 336, 70, { fill: PANEL, stroke: MCOL[m], sw: 4, r: 35 }) + circle(c, x + 36, y + 35, 18, { fill: MCOL[m] }) + tx(c, x + 68, y + 46, t.models[i], { size: 31, fill: C.fg, weight: 400 }) + '</g>';
  });
  // the cabinet
  s += rect(c, 80, 344, 1040, 766, { fill: '#123F4B', stroke: EDGE, sw: 4, r: 14 }) + rect(c, 110, 1110, 60, 32, { fill: '#123F4B', stroke: EDGE, sw: 3 }) + rect(c, 1030, 1110, 60, 32, { fill: '#123F4B', stroke: EDGE, sw: 3 });
  PART.forEach((p, i) => {
    const x = 100 + (i % 3) * 336; const y = 362 + Math.floor(i / 3) * 124; const w = 324; const h = 112;
    const own = MODEL.filter((m) => NEED[m].includes(p));
    css.push(`${own.map((m) => `div[data-t-${m}]>svg .${P}-p-${i}`).join(',')}{opacity:1}`);
    s += rect(c, x, y, w, h, { fill: '#0B2C35', stroke: '#1F5663', sw: 2, r: 8 }) + fit(c, x + 20, y + 46, t.parts[i], w - 40, 31, 2, 36, { fill: 'rgba(255,255,255,.62)' });
    s += `<g class="${P}-t ${P}-x ${P}-p-${i}" opacity="${own.some(on) ? 1 : 0}">` + `<g transform="translate(0 6)">` + rect(c, x, y, w, h, { fill: PEARL, stroke: SAFF, sw: 4, r: 8 }) + fit(c, x + 20, y + 40, t.parts[i], w - 40, 31, 2, 36, { fill: INK, weight: 500 })
      + own.map((m, q) => `<g class="${P}-t ${P}-x ${P}-m-${m}" opacity="${on(m) ? 1 : 0}">` + circle(c, x + w - 24 - q * 26, y + h - 14, 10, { fill: MCOL[m], stroke: INK, sw: 2 }) + '</g>').join('') + '</g></g>';
  });
  // the count, one text per combination
  for (let b = 0; b < 64; b += 1) {
    const k = {}; MODEL.forEach((m, j) => { k[m] = !!(b & (2 ** j)); });
    css.push(`div${MODEL.map((m) => (k[m] ? `[data-t-${m}]` : `:not([data-t-${m}])`)).join('')}>svg .${P}-n-${b}{opacity:1}`);
    const n = parts(k).length; const sh = shared(k).length; const base = MODEL.every((m) => k[m] === on(m));
    s += `<g class="${P}-t ${P}-x ${P}-n-${b}" data-n="${n}" opacity="${base ? 1 : 0}">` + tx(c, 80, 1236, num(c, n), { size: 92, font: 'serif', fill: n > 12 ? FUCH : n ? SAFF : C.fg55 }) + tx(c, 210, 1206, t.count(num(c, n), n), { size: 34, fill: C.fg }) + tx(c, 210, 1252, t.shared(num(c, sh), sh), { size: 31, fill: LIME }) + '</g>';
  }
  s += footer(c, t, 1312);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the border post ────────────────────────────────────────────────────
export const SOLD = ['numerique', 'objet', 'service', 'cours', 'orga'];
export const S_ON = ['numerique', 'service'];
// gate reached by each crate: 0 the store's payment, 1 your own payment, 2 outside the app
export const GATE = { numerique: 0, objet: 1, service: 1, cours: 1, orga: 2 };
const GCOL = [FUCH, SAFF, ICE];

export function douane(t, rtl, on0 = S_ON) {
  const c = ctx(rtl); const P = 'mog'; const css = []; const H = 1472; const on = (k) => on0.includes(k);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .3s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-o{opacity:1}@keyframes ${P}-go{to{stroke-dashoffset:-60}}@keyframes ${P}-bo{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}`);
  SOLD.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-s-${k}{opacity:1}`));
  [0, 1, 2].forEach((g) => { const own = SOLD.filter((k) => GATE[k] === g); css.push(`${own.map((k) => `div[data-t-${k}]>svg .${P}-g-${g}`).join(',')}{opacity:1}${own.map((k) => `div[data-t-${k}]>svg .${P}-h-${g}`).join(',')}{opacity:0}`); });
  const gy = [186, 566, 946]; const gh = 350; const cy = [170, 408, 646, 884, 1122];
  // roads
  SOLD.forEach((k, i) => {
    const g = GATE[k]; const y1 = cy[i] + 88; const y2 = gy[g] + gh / 2 + (g === 1 ? (i - 2) * 46 : 0);
    const d = `M 470 ${y1} C 580 ${y1} 540 ${y2} 648 ${y2}`;
    s += curve(c, d, 'rgba(143,227,240,.22)', 16) + `<g class="${P}-t ${P}-x ${P}-s-${k}" opacity="${on(k) ? 1 : 0}">` + curve(c, d, GCOL[g], 12) + curve(c, d, PEARL, 4, ` stroke-dasharray="14 16" style="animation:${P}-go 1.6s linear infinite"`) + '</g>';
  });
  // crates
  SOLD.forEach((k, i) => {
    const y = cy[i]; const d = t.crates[i]; const col = GCOL[GATE[k]];
    const box = (lit) => rect(c, 80, y, 392, 206, { fill: lit ? PANEL : '#071C22', stroke: lit ? col : '#1F5663', sw: lit ? 4 : 2, r: 10 }) + [0, 1].map((q) => rect(c, 80, y + 12 + q * 168, 392, 14, { fill: lit ? col : '#123F4B', stroke: 'none' })).join('') + fit(c, 102, y + 66, d[0], 360, 33, 2, 40, { fill: lit ? C.fg : C.fg55, weight: lit ? 400 : 300 }) + fit(c, 102, y + 158, d[1], 366, 29, 1, 34, { fill: lit ? col : 'rgba(255,255,255,.42)' });
    s += box(false) + `<g class="${P}-t ${P}-x ${P}-s-${k}" opacity="${on(k) ? 1 : 0}">${box(true)}</g>`;
  });
  // gates
  [0, 1, 2].forEach((g) => {
    const y = gy[g]; const lit0 = SOLD.some((k) => GATE[k] === g && on(k)); const col = GCOL[g]; const d = t.gates[g];
    const face = (lit) => rect(c, 652, y, 468, gh, { fill: lit ? PETROL : '#05161B', stroke: lit ? col : '#1F5663', sw: lit ? 4 : 2, r: 16 }) + rect(c, 652, y + 2, 26, gh - 4, { fill: lit ? col : '#123F4B', stroke: 'none' }) + fit(c, 704, y + 58, d.name, 400, 36, 1, 40, { font: 'serif', fill: lit ? col : C.fg55 });
    const list = (lit) => d.build.map((l, q) => dot(c, 712, y + 110 + q * 80, lit ? col : C.fg35) + fit(c, 734, y + 110 + q * 80, l, 372, 31, 2, 38, { fill: lit ? C.fg : 'rgba(255,255,255,.45)' })).join('');
    s += `<g class="${P}-t ${P}-o ${P}-h-${g}" opacity="${lit0 ? 0 : 1}">${face(false)}${list(false)}` + seg(c, 638, y + 24, 638, y + gh - 24, '#1F5663', 12) + '</g>';
    s += `<g class="${P}-t ${P}-x ${P}-g-${g}" opacity="${lit0 ? 1 : 0}">${face(true)}${list(true)}` + `<g style="animation:${P}-bo 2.2s ease-in-out infinite">` + seg(c, 638, y + 40, 570, y - 10, PEARL, 14) + seg(c, 624, y + 30, 608, y + 18, col, 14) + seg(c, 592, y + 6, 578, y - 4, col, 14) + '</g>' + circle(c, 638, y + 40, 14, { fill: col, stroke: PEARL, sw: 3 }) + '</g>';
  });
  s += footer(c, t, 1396);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 4. the jar ────────────────────────────────────────────────────────────
export const TOK = 10;
const B_DEF = 4;
// 0 quiet, 1 reminder, 2 new requests paused
export const jarState = (v) => (TOK - v === 0 ? 2 : TOK - v <= 4 ? 1 : 0);
const JCOL = [LIME, SAFF, FUCH];

export function bocal(t, rtl, v0 = B_DEF) {
  const c = ctx(rtl); const P = 'mob'; const css = []; const H = 1330;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease,transform .5s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-sh{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes ${P}-sp{0%{opacity:0;transform:translateY(16px)}50%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}`);
  // the jar
  s += rect(c, 190, 176, 240, 46, { fill: EDGE, stroke: ICE, sw: 4, r: 10 }) + `<path d="${pd(c, 'M 200 222 C 120 262 110 320 110 400 L 110 780 C 110 840 140 860 190 860 L 430 860 C 480 860 510 840 510 780 L 510 400 C 510 320 500 262 420 222 Z')}" fill="rgba(143,227,240,.07)" stroke="${ICE}" stroke-width="5"/>`;
  s += curve(c, 'M 146 330 C 138 400 140 520 144 620', 'rgba(255,255,255,.5)', 7);
  // tokens, bottom to top; token k leaves when v > TOK - 1 - k
  for (let k = 0; k < TOK; k += 1) {
    const row = Math.floor(k / 2); const x = 230 + (k % 2) * 160 + (row % 2 ? 14 : -14); const y = 800 - row * 104;
    const set = []; for (let v = TOK - k; v <= TOK; v += 1) set.push(v);
    css.push(`${set.map((v) => `div[data-v="${v}"]>svg .${P}-k${k}`).join(',')}{opacity:0;transform:translateY(-70px)}${set.map((v) => `div[data-v="${v}"]>svg .${P}-g${k}`).join(',')}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-g${k}" opacity="${v0 >= TOK - k ? 1 : 0}">` + circle(c, x, y, 46, { fill: 'none', stroke: EDGE, sw: 2 }) + '</g>';
    css.push(`div>svg .${P}-k${k}{opacity:1}`);
    s += `<g class="${P}-t ${P}-k${k}" opacity="${v0 >= TOK - k ? 0 : 1}">` + coin(c, x, y, 46) + '</g>';
  }
  // k-rules above must win over the generic one: repeat them after
  for (let k = 0; k < TOK; k += 1) { const set = []; for (let v = TOK - k; v <= TOK; v += 1) set.push(v); css.push(`${set.map((v) => `div[data-v="${v}"]>svg .${P}-k${k}`).join(',')}{opacity:0}`); }
  // the line of the reminder, under the 4th token
  s += seg(c, 96, 640, 450, 640, SAFF, 3, ' stroke-dasharray="10 12"') + rect(c, 452, 616, 122, 48, { fill: PETROL, stroke: SAFF, sw: 2, r: 24 }) + tx(c, 513, 650, t.line3, { size: 29, fill: SAFF, anchor: 'middle' });
  // the ledger
  s += rect(c, 580, 160, 540, 830, { fill: PEARL, stroke: 'none', r: 12 }) + tx(c, 612, 216, t.book, { size: 35, font: 'serif', fill: INK }) + tx(c, 1088, 216, t.left, { size: 30, fill: '#4B6A70', anchor: 'end', weight: 400 }) + seg(c, 604, 238, 1096, 238, SAFF, 4);
  t.rows.forEach((l, q) => {
    const y = 290 + q * 70; const set = []; for (let v = q + 1; v <= TOK; v += 1) set.push(v);
    css.push(`${set.map((v) => `div[data-v="${v}"]>svg .${P}-r${q}`).join(',')}{opacity:1}`);
    s += seg(c, 604, y + 20, 1096, y + 20, '#CBDCDD', 2) + tx(c, 612, y, num(c, q + 1), { size: 30, fill: '#A9BFC2', weight: 400 });
    s += `<g class="${P}-t ${P}-x ${P}-r${q}" opacity="${v0 > q ? 1 : 0}">` + rect(c, 600, y - 32, 496, 48, { fill: PEARL, stroke: 'none' }) + tx(c, 612, y, l, { size: 30, fill: INK, weight: 400 }) + tx(c, 1088, y, num(c, TOK - q - 1), { size: 33, font: 'serif', fill: TOK - q - 1 <= 4 ? '#B3165F' : '#2F6B2A', anchor: 'end', weight: 500 }) + '</g>';
  });
  // status
  s += rect(c, 80, 1024, 1040, 180, { fill: PETROL, stroke: EDGE, sw: 2, r: 14 });
  for (let v = 0; v <= TOK; v += 1) {
    css.push(`div[data-v="${v}"]>svg .${P}-s${v}{opacity:1}`);
    const z = jarState(v);
    s += `<g class="${P}-t ${P}-x ${P}-s${v}" data-left="${TOK - v}" opacity="${v === v0 ? 1 : 0}">` + tx(c, 310, 950, t.tokens(num(c, TOK - v), TOK - v), { size: 38, font: 'serif', fill: JCOL[z], anchor: 'middle' }) + circle(c, 126, 1101, 22, { fill: JCOL[z], stroke: PEARL, sw: 3 }) + tx(c, 170, 1086, t.status[z][0], { size: 38, font: 'serif', fill: JCOL[z] }) + fit(c, 170, 1136, t.status[z][1], 920, 31, 2, 42, { fill: C.fg }) + '</g>';
  }
  s += footer(c, t, 1258);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 5. the ladder and the wall ────────────────────────────────────────────
export const WALL = ['porte', 'compte', 'moment', 'jamais'];
// constructed example: 1,000 installs, accounts, people who reach the moment, first payment, second payment
export const CLIMB = { porte: [1000, 240, 92, 21, 8], compte: [1000, 520, 148, 33, 14], moment: [1000, 610, 312, 64, 38], jamais: [1000, 640, 358, 0, 0] };
// the step (index of the rung reached) on which the wall stands; null = no wall
const WSTEP = { porte: 1, compte: 2, moment: 3, jamais: null };
const E_DEF = 'porte';
const WCOL = { porte: FUCH, compte: SAFF, moment: LIME, jamais: ICE };

export function echelle(t, rtl, st = E_DEF) {
  const c = ctx(rtl); const P = 'moe'; const css = []; const H = 1452;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-up{0%,100%{transform:translateY(0px)}50%{transform:translateY(-10px)}}`);
  WALL.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => WALL.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const yb = 1090; const dy = 218; const cx = 560;
  // rails
  s += seg(c, cx - 256, yb + 50, cx - 150, yb - 4 * dy - 70, EDGE, 14) + seg(c, cx + 256, yb + 50, cx + 150, yb - 4 * dy - 70, EDGE, 14);
  const half = (q) => 246 - q * 24;
  for (let q = 0; q < 5; q += 1) s += seg(c, cx - half(q), yb - q * dy, cx + half(q), yb - q * dy, '#3E8C9B', 12) + fit(c, 850, yb - q * dy - 12, t.steps[q], 270, 32, 2, 39, { fill: C.fg });
  // climbers: one figure for 40 people (at least one when someone is there)
  const person = (x, y, col) => circle(c, x, y - 44, 10, { fill: col }) + `<path d="${pd(c, `M ${x} ${y - 32} L ${x} ${y - 14}`)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/><path d="${pd(c, `M ${x} ${y - 14} L ${x - 7} ${y - 4} M ${x} ${y - 14} L ${x + 7} ${y - 4}`)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  each((k) => {
    let g = '';
    CLIMB[k].forEach((n, q) => {
      const y = yb - q * dy - 6; const m = n ? Math.max(1, Math.round(n / 40)) : 0; const col = q >= 3 ? LIME : ICE;
      const per = 13; for (let z = 0; z < m; z += 1) { const row = Math.floor(z / per); const inRow = Math.min(per, m - row * per); g += person(cx + (z % per - (inRow - 1) / 2) * 32, y - row * 56, col); }
      g += tx(c, 250, yb - q * dy + 16, num(c, n === 1000 ? t.thousand : n), { size: q >= 3 ? 74 : 60, font: 'serif', fill: q >= 3 ? (n ? LIME : FUCH) : C.fg, anchor: 'end' });
    });
    return g;
  });
  // the wall
  each((k, i) => {
    const q = WSTEP[k]; if (q === null) return tx(c, cx, yb - 3 * dy - 30, t.nowall, { size: 33, fill: FUCHL, anchor: 'middle' });
    const y = yb - q * dy + 40; const w = 2 * half(q) + 70; let g = rect(c, cx - w / 2, y, w, 62, { fill: WCOL[k], stroke: INK, sw: 3, r: 4 });
    for (let z = 1; z < 8; z += 1) g += seg(c, cx - w / 2 + (w / 8) * z, y + (z % 2 ? 0 : 31), cx - w / 2 + (w / 8) * z, y + (z % 2 ? 31 : 62), INK, 2);
    g += seg(c, cx - w / 2, y + 31, cx + w / 2, y + 31, INK, 2) + rect(c, cx - 110, y + 6, 220, 50, { fill: INK, stroke: 'none', r: 8 }) + tx(c, cx, y + 42, t.wall, { size: 30, fill: PEARL, anchor: 'middle', weight: 500 });
    return g + `<g style="animation:${P}-up 2s ease-in-out infinite">` + coin(c, cx + w / 2 + 34, y + 30, 20) + '</g>';
  });
  s += rect(c, 80, 1162, 1040, 162, { fill: PETROL, stroke: EDGE, sw: 2, r: 14 });
  each((k, i) => tx(c, 112, 1216, t.verdict[i][0], { size: 38, font: 'serif', fill: WCOL[k] }) + fit(c, 112, 1264, t.verdict[i][1], 976, 31, 2, 42, { fill: C.fg }));
  s += footer(c, t, 1368);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 6. the one-month dial ─────────────────────────────────────────────────
export const EVENT = ['attente', 'paye', 'refus', 'suspendu', 'annule', 'rembourse', 'telephone'];
export const OPEN = { attente: 0, paye: 1, refus: 1, suspendu: 0, annule: 1, rembourse: 0, telephone: 1 };
const C_DEF = 'refus';

export function cadran(t, rtl, st = C_DEF) {
  const c = ctx(rtl); const P = 'mos'; const css = []; const H = 1308; const sg = rtl ? -1 : 1;
  let s = head(c, t, H);
  const cx = 600; const cy = 526; const R = 296;
  css.push(`.${P}-t{transition:opacity .35s ease,transform .6s ease}div>svg .${P}-x{opacity:0}.${P}-h{transform-origin:${c.X(cx)}px ${cy}px}@keyframes ${P}-ti{0%,100%{opacity:.25}50%{opacity:.9}}`);
  EVENT.forEach((k, i) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}div[data-choice="${k}"]>svg .${P}-h{transform:rotate(${f1((sg * 360 * i) / 7)}deg)}`));
  const each = (fn) => EVENT.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  s += circle(c, cx, cy, R, { fill: PETROL, stroke: EDGE, sw: 6 }) + `<g style="animation:${P}-ti 3s ease-in-out infinite">` + circle(c, cx, cy, R - 26, { fill: 'none', stroke: ICE, sw: 2 }) + '</g>';
  for (let q = 0; q < 28; q += 1) { const a = (q / 28) * Math.PI * 2 - Math.PI / 2; s += seg(c, cx + Math.cos(a) * (R - 14), cy + Math.sin(a) * (R - 14), cx + Math.cos(a) * (R - 2), cy + Math.sin(a) * (R - 2), ICE, 3); }
  const pos = (i, r) => { const a = (i / 7) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  EVENT.forEach((k, i) => {
    const [x, y] = pos(i, R); const col = OPEN[k] ? LIME : FUCH; const [lx, ly] = pos(i, R + 46);
    const anchor = i === 0 ? 'middle' : i <= 3 ? 'start' : 'end';
    s += circle(c, x, y, 24, { fill: '#000000', stroke: col, sw: 6 });
    const L = t.names[i]; L.forEach((l, q) => { s += tx(c, lx, ly + 10 + (q - (L.length - 1) / 2) * 38 - (i === 0 ? 12 : 0), l, { size: 32, fill: C.fg, anchor }); });
    s += `<g class="${P}-t ${P}-x ${P}-c-${k}" opacity="${k === st ? 1 : 0}">` + circle(c, x, y, 24, { fill: col, stroke: PEARL, sw: 5 }) + '</g>';
  });
  // the hand
  const i0 = EVENT.indexOf(st);
  s += `<g class="${P}-t ${P}-h" transform="rotate(${f1((sg * 360 * i0) / 7)} ${c.X(cx)} ${cy})">` + poly(c, [[cx - 10, cy - 172], [cx, cy - R + 38], [cx + 10, cy - 172]], SAFF, SAFFD, 2) + seg(c, cx, cy - 170, cx, cy - 180, SAFF, 14) + '</g>';
  // the padlock
  each((k) => {
    const ok = OPEN[k]; const col = ok ? LIME : FUCH;
    const bow = ok ? `M ${cx - 38} ${cy - 22} L ${cx - 38} ${cy - 66} C ${cx - 38} ${cy - 116} ${cx + 38} ${cy - 116} ${cx + 38} ${cy - 72}` : `M ${cx - 38} ${cy - 12} L ${cx - 38} ${cy - 46} C ${cx - 38} ${cy - 96} ${cx + 38} ${cy - 96} ${cx + 38} ${cy - 46} L ${cx + 38} ${cy - 12}`;
    return curve(c, bow, col, 14) + rect(c, cx - 62, cy - 14, 124, 92, { fill: col, stroke: INK, sw: 3, r: 12 }) + circle(c, cx, cy + 24, 12, { fill: INK }) + rect(c, cx - 5, cy + 26, 10, 28, { fill: INK, stroke: 'none' }) + tx(c, cx, cy + 124, ok ? t.open : t.shut, { size: 33, fill: col, anchor: 'middle' });
  });
  // app and server
  s += rect(c, 80, 926, 508, 246, { fill: PANEL, stroke: ICE, sw: 2, r: 14 }) + rect(c, 612, 926, 508, 246, { fill: PANEL, stroke: SAFF, sw: 2, r: 14 }) + tx(c, 108, 976, t.sides[0], { size: 34, font: 'serif', fill: ICE }) + tx(c, 640, 976, t.sides[1], { size: 34, font: 'serif', fill: SAFF });
  each((k, i) => fit(c, 108, 1036, t.app[i], 460, 32, 5, 45, { fill: C.fg }) + fit(c, 640, 1036, t.server[i], 460, 32, 5, 45, { fill: C.fg }));
  s += footer(c, t, 1230);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function caisseControls(locale) {
  const t = lang(locale).caisse; const d = STRINGS[loc(locale)].caisse;
  return { type: 'choice', label: t.label, default: M_DEF, options: MODEL.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const m = d.models[MODEL.indexOf(st)]; return t.say(m.who, d.beads[BEAD[st]], d.times[BEAD[st]], m.build); } };
}
export function tiroirsControls(locale) {
  const t = lang(locale).tiroirs; const d = STRINGS[loc(locale)].tiroirs;
  return { type: 'toggles', label: t.label, options: MODEL.map((value, i) => ({ value, label: d.models[i], on: T_ON.includes(value) })), readout: (st) => { const k = MODEL.filter((m) => st[m]).length; const sh = shared(st); return k ? t.say(k, parts(st).length, sh.map((p) => d.parts[PART.indexOf(p)])) : t.none; } };
}
export function douaneControls(locale) {
  const t = lang(locale).douane; const d = STRINGS[loc(locale)].douane;
  return { type: 'toggles', label: t.label, options: SOLD.map((value, i) => ({ value, label: t.options[i], on: S_ON.includes(value) })), readout: (st) => { const g = [0, 1, 2].filter((q) => SOLD.some((k) => st[k] && GATE[k] === q)); return g.length ? t.say(g.map((q) => `${d.gates[q].name} (${SOLD.map((k, n) => (st[k] && GATE[k] === q ? t.options[n] : '')).filter(Boolean).join(loc(locale) === 'ar' ? '، ' : ', ')})`), g) : t.none; } };
}
export function bocalControls(locale) {
  const t = lang(locale).bocal; const l = loc(locale); const d = STRINGS[l].bocal;
  return { type: 'range', label: t.label, min: 0, max: TOK, step: 1, default: B_DEF, format: (v) => (l === 'ar' ? I(v) : String(v)), readout: (v) => t.say(v, TOK - v, d.status[jarState(v)]) };
}
export function echelleControls(locale) {
  const t = lang(locale).echelle;
  return { type: 'choice', label: t.label, default: E_DEF, options: WALL.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say(CLIMB[st]) };
}
export function cadranControls(locale) {
  const t = lang(locale).cadran; const d = STRINGS[loc(locale)].cadran;
  return { type: 'choice', label: t.label, default: C_DEF, options: EVENT.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => { const i = EVENT.indexOf(st); return t.say(t.options[i], OPEN[st], d.app[i], d.server[i]); } };
}
