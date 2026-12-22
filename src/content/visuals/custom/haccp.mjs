// Bespoke animated figures for the 2027 post "Logiciel HACCP en Algérie" (a phone or tablet in the kitchen that
// replaces the binder of hygiene records, and how the app is built).
//  coverArt():  the cover; a binder fading out, a wall tablet with a gauge whose needle stays in the plan's band and
//               a large tick button under a falling drop (wet hands), and three labels hanging on a rail.
//  moments():   reader-driven choice (data-choice): six moments of a kitchen day (delivery, storage, cooking,
//               cooling, service, cleaning) on a timeline with drawn pictograms; the tablet below shows the three
//               fields the app asks for at that moment = rows[i], a large Save button, and what the app keeps.
//  garde():     reader-driven toggles (data-t-*): five safeguards (probe, offline mode, corrective action, locked
//               times, alert to the manager) around one fridge reading outside the plan's range while the network
//               is down. The fridge's gauge is a band with no figures. Each safeguard has a row with a switch, and
//               one node on the reading's path (fridge > reading > tablet > action > record > manager); on = solid
//               running link, off = cut link. The readout (haccp-strings.mjs) combines the five states.
//  sites():     reader-driven range (data-v, 1 to 6): sites of one establishment. On paper, one building and one
//               binder per site, on a dotted road; on the dashboard, one tile per site with five dots (one per cold
//               unit) = UNITS, coloured by LATE / OUT (placed for the drawing). Three counters = tally(v).
//  etiquette(): a rule card (product, shelf life "N days" from the plan), a tablet with a Print button, a label
//               printer feeding out the label (day J, J + N), and the jar that carries it.
//  trace():     six cards in a snake (delivery to service) lighting up in turn, an arrow tracing back, and the PDF file.
// No temperature limit, frequency or duration is drawn as a value: the plan's range is a band, the shelf life is N.
// Counts are constructed examples. Coordinates are logical and mirrored for Arabic; shapes are drawn around the
// mirrored point, never flipped as a block. Animation is CSS only. A state only switches when the SVG sits inside the
// page wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './haccp-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#10171A';
const DEEP = '#070B0D';
const BODY = '#1A2427';
const EDGE = '#3B4B52';
const MIST = '#BCCBD0';
const STEEL = '#8EA2A9';
const PAPER = '#F3EEE3';
const ICE = '#7CCFF0';
const MINT = '#5FD6A8';
const GOLD = '#F2C14E';
const ROSE = '#FF7B72';
const VIOLET = '#B9A3E3';
const AMBER = '#F59E5B';
const BLUE = '#8AB4F8';
const FAINT = 'rgba(255,255,255,.34)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const ell = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
// points on a circle (angles in degrees, 0 = to the right, 90 = up), drawn as a polyline so mirroring stays exact
const arc = (cx, cy, r, a0, a1, n = 28) => Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__hcOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__hcOver) globalThis.__hcOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__hcOver) globalThis.__hcOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__hcOver) globalThis.__hcOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: ICE });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;

// ── small drawn things ─────────────────────────────────────────────────────
// a fridge seen from the front, top-left corner at (x, y)
const fridge = (c, x, y, w, h, col) => rect(c, x, y, w, h, { fill: BODY, stroke: col, sw: 3, r: 10 }) + seg(c, x, y + h * 0.3, x + w, y + h * 0.3, col, 3)
  + seg(c, x + w - 18, y + 14, x + w - 18, y + h * 0.3 - 14, col, 4) + seg(c, x + w - 18, y + h * 0.3 + 16, x + w - 18, y + h * 0.3 + 60, col, 4);
// a padlock, closed or open
const lock = (c, x, y, col, closed = true) => rect(c, x - 13, y - 4, 26, 22, { fill: col, stroke: 'none', r: 4 })
  + path(c, closed ? [[x - 8, y - 4], [x - 8, y - 14], [x - 4, y - 19], [x + 4, y - 19], [x + 8, y - 14], [x + 8, y - 4]] : [[x - 8, y - 4], [x - 8, y - 14], [x - 4, y - 19], [x + 4, y - 19], [x + 8, y - 14], [x + 8, y - 10]], col, 4);
// a bell
const bell = (c, x, y, col) => poly(c, [[x - 14, y + 10], [x - 10, y + 4], [x - 10, y - 6], [x - 5, y - 13], [x + 5, y - 13], [x + 10, y - 6], [x + 10, y + 4], [x + 14, y + 10]], { fill: col }) + circle(c, x, y + 15, 4, { fill: col });
// a pencil
const pencil = (c, x, y, col) => poly(c, [[x - 14, y + 12], [x - 10, y + 2], [x + 8, y - 16], [x + 14, y - 10], [x - 4, y + 8]], { fill: col }) + seg(c, x - 14, y + 12, x - 8, y + 10, DEEP, 2);
// a probe: a handle and a needle
const probe = (c, x, y, col) => rect(c, x - 16, y - 16, 14, 20, { fill: col, stroke: 'none', r: 4 }) + seg(c, x - 4, y + 2, x + 14, y + 16, col, 3);
// a queue: three stacked bars
const queue = (c, x, y, col) => [0, 1, 2].map((q) => rect(c, x - 13, y - 14 + q * 10, 26, 6, { fill: col, stroke: 'none', r: 2 })).join('');
// a network sign, crossed out when down
const wifi = (c, x, y, col, down) => path(c, arc(x, y + 10, 26, 50, 130, 10), col, 4) + path(c, arc(x, y + 10, 16, 50, 130, 8), col, 4) + circle(c, x, y + 10, 4, { fill: col })
  + (down ? seg(c, x - 24, y - 20, x + 24, y + 14, ROSE, 5) : '');
// a phone
const phone = (c, x, y, col) => rect(c, x - 12, y - 20, 24, 40, { fill: 'none', stroke: col, sw: 3, r: 5 }) + seg(c, x - 4, y + 14, x + 4, y + 14, col, 3);
// a keypad: a grid of nine dots
const keypad = (c, x, y, col) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => circle(c, x - 10 + i * 10, y - 10 + j * 10, 3, { fill: col })).join('')).join('');
// a sheet of paper
const sheet = (c, x, y, col) => poly(c, [[x - 12, y - 16], [x + 6, y - 16], [x + 12, y - 10], [x + 12, y + 16], [x - 12, y + 16]], { fill: 'none', stroke: col, sw: 3 }) + seg(c, x - 6, y - 4, x + 6, y - 4, col, 2) + seg(c, x - 6, y + 4, x + 6, y + 4, col, 2);

// the six moment pictograms, centred on (x, y)
const ICONS = {
  reception: (c, x, y, col) => rect(c, x - 30, y - 16, 34, 26, { fill: 'none', stroke: col, sw: 3, r: 3 }) + poly(c, [[x + 4, y - 8], [x + 18, y - 8], [x + 28, y + 1], [x + 28, y + 10], [x + 4, y + 10]], { stroke: col, sw: 3 })
    + circle(c, x - 18, y + 16, 6, { fill: DEEP, stroke: col, sw: 3 }) + circle(c, x + 18, y + 16, 6, { fill: DEEP, stroke: col, sw: 3 }),
  stockage: (c, x, y, col) => rect(c, x - 16, y - 26, 32, 52, { fill: 'none', stroke: col, sw: 3, r: 4 }) + seg(c, x - 16, y - 8, x + 16, y - 8, col, 3) + seg(c, x + 9, y - 20, x + 9, y - 13, col, 3) + seg(c, x + 9, y - 2, x + 9, y + 12, col, 3),
  cuisson: (c, x, y, col) => rect(c, x - 24, y - 18, 48, 24, { fill: 'none', stroke: col, sw: 3, r: 4 }) + seg(c, x - 32, y - 18, x + 32, y - 18, col, 3)
    + [-12, 0, 12].map((d) => poly(c, [[x + d - 5, y + 24], [x + d, y + 12], [x + d + 5, y + 24]], { fill: col })).join(''),
  refroidissement: (c, x, y, col) => [0, 60, 120].map((a) => { const r = (a * Math.PI) / 180; return seg(c, x - 24 * Math.cos(r), y - 24 * Math.sin(r), x + 24 * Math.cos(r), y + 24 * Math.sin(r), col, 3); }).join('') + circle(c, x, y, 5, { fill: col }),
  service: (c, x, y, col) => ell(c, x, y + 14, 32, 6, 'none', ` stroke="${col}" stroke-width="3"`) + path(c, arc(x, y + 8, 24, 180, 0, 16), col, 3) + circle(c, x, y - 20, 4, { fill: col }),
  nettoyage: (c, x, y, col) => poly(c, [[x - 20, y - 8], [x + 20, y - 8], [x + 14, y + 22], [x - 14, y + 22]], { stroke: col, sw: 3 }) + path(c, arc(x, y - 8, 18, 160, 20, 10), col, 3)
    + circle(c, x - 10, y - 22, 5, { fill: 'none', stroke: col, sw: 2 }) + circle(c, x + 6, y - 28, 4, { fill: 'none', stroke: col, sw: 2 }),
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'hck'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: ICE }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the binder, fading out, with its rings
  s += mv(P, `${P}-fade 6s ease-in-out infinite`, rect(c, 80, 410, 150, 210, { fill: tint(PAPER, 0.85), stroke: 'none', r: 8 }) + rect(c, 80, 410, 30, 210, { fill: STEEL, stroke: 'none', r: 6 })
    + [450, 515, 580].map((y) => circle(c, 95, y, 7, { fill: DEEP })).join('') + [445, 475, 505, 535].map((y, q) => seg(c, 130, y, 210 - (q % 2) * 26, y, tint(DEEP, 0.3), 4)).join(''));
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 248, 515, 300, 515, ICE, 4, ' stroke-dasharray="10 8"')) + poly(c, [[300, 505], [316, 515], [300, 525]], { fill: ICE });
  // the wall tablet: a gauge whose needle stays inside the plan's band, and a large tick button
  s += rect(c, 330, 386, 300, 250, { fill: BODY, stroke: STEEL, sw: 3, r: 24 }) + rect(c, 350, 404, 260, 214, { fill: DEEP, stroke: EDGE, sw: 2, r: 12 });
  s += path(c, arc(480, 500, 70, 180, 0), EDGE, 12) + path(c, arc(480, 500, 70, 150, 70), MINT, 12);
  s += `<g class="${P}-mv" style="transform-origin:${r1(c.X(480))}px 500px;animation:${P}-sway 3.2s ease-in-out infinite">${seg(c, 480, 500, 480 + 52 * Math.cos((110 * Math.PI) / 180), 500 - 52 * Math.sin((110 * Math.PI) / 180), C.fg, 5)}</g>` + circle(c, 480, 500, 8, { fill: C.fg });
  s += mv(P, `${P}-press 3s ease-in-out infinite`, rect(c, 380, 532, 200, 66, { fill: MINT, stroke: 'none', r: 16 }) + tick(c, 480, 562, DEEP, 7, 1.4), 'transform-box:fill-box;transform-origin:center;');
  s += mv(P, `${P}-drop 2.4s ease-in infinite`, ell(c, 560, 380, 7, 10, ICE));
  // three labels on a rail
  const KC = [ICE, GOLD, MINT];
  s += seg(c, 680, 404, 1120, 404, EDGE, 4);
  t.chips.forEach((label, i) => {
    const y = 436 + i * 72;
    s += mv(P, `${P}-in 6s ease-in-out ${(i * 0.6).toFixed(1)}s infinite`,
      seg(c, 704, i ? y - 20 : 404, 704, y - 6, EDGE, 3) + seg(c, 1096, i ? y - 20 : 404, 1096, y - 6, EDGE, 3) + rect(c, 680, y - 6, 440, 58, { fill: tint(KC[i], 0.12), stroke: KC[i], sw: 2, r: 10 })
      + circle(c, 704, y + 23, 8, { fill: DEEP, stroke: KC[i], sw: 2 }) + one(c, 726, y + 33, label, 28, { fill: C.fg, weight: 500 }));
  });
  return s + `<style>@keyframes ${P}-fade{0%,30%{opacity:1}60%,100%{opacity:.35}}@keyframes ${P}-run{to{stroke-dashoffset:-36}}@keyframes ${P}-sway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}@keyframes ${P}-press{0%,70%,100%{transform:scale(1)}80%{transform:scale(.94)}}@keyframes ${P}-drop{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(150px);opacity:0}}@keyframes ${P}-in{0%,8%{opacity:.35}18%,100%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. one day, six moments, one screen ───────────────────────────────────
export const MOMENTS = ['reception', 'stockage', 'cuisson', 'refroidissement', 'service', 'nettoyage'];
const M_DEF = 'stockage';
const MCOL = { reception: ICE, stockage: MINT, cuisson: AMBER, refroidissement: VIOLET, service: GOLD, nettoyage: BLUE };

export function moments(t, rtl, v0 = M_DEF) {
  const c = ctx(rtl); const P = 'hcm'; const css = []; const H = 1400;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-beat{0%,100%{opacity:.3}50%{opacity:1}}@keyframes ${P}-press{0%,72%,100%{transform:scale(1)}82%{transform:scale(.97)}}@keyframes ${P}-drop{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(60px);opacity:0}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`);
  MOMENTS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  MOMENTS.forEach((v, k) => { s += when(v, put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-moment="${v}"`); });
  // the day, six stations
  const SX = (i) => 150 + i * 180; const LY = 268;
  s += rect(c, 80, 204, 1040, 178, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + seg(c, SX(0), LY, SX(5), LY, EDGE, 4);
  MOMENTS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-b-${v}{opacity:0}`));
  MOMENTS.forEach((v, i) => { s += circle(c, SX(i), LY, 40, { fill: DEEP, stroke: EDGE, sw: 3 }) + ICONS[v](c, SX(i), LY, tint(MIST, 0.55)) + `<g class="${P}-f ${P}-b-${v}" opacity="${v === v0 ? 0 : 1}">${mid(c, SX(i), 356, t.stations[i], 11, { fill: C.fg55 })}</g>`; });
  MOMENTS.forEach((v, k) => {
    const col = MCOL[v]; let g = '';
    if (k > 0) g += mv(P, `${P}-run 1.2s linear infinite`, seg(c, SX(0) + 42, LY, SX(k) - 42, LY, col, 5, ' stroke-dasharray="12 8"'));
    g += circle(c, SX(k), LY, 40, { fill: DEEP, stroke: col, sw: 4 }) + ICONS[v](c, SX(k), LY, col);
    g += mv(P, `${P}-beat 1.8s ease-in-out infinite`, circle(c, SX(k), LY, 52, { fill: 'none', stroke: col, sw: 3 }));
    g += mid(c, SX(k), 356, t.stations[k], 11, { fill: col, weight: 500 });
    s += when(v, g, ` data-station="${v}"`);
  });
  // the kitchen tablet
  const TX = 130; const TW = 940; const TY = 410; const TH = 620; const SX0 = TX + 30; const SW = TW - 60; const SY = TY + 36;
  s += rect(c, TX, TY, TW, TH, { fill: BODY, stroke: STEEL, sw: 3, r: 36 }) + circle(c, TX + TW / 2, TY + 18, 5, { fill: EDGE });
  s += rect(c, SX0, SY, SW, TH - 72, { fill: DEEP, stroke: EDGE, sw: 2, r: 14 }) + rect(c, SX0, SY, SW, 76, { fill: PANEL, stroke: 'none', r: 14 });
  s += one(c, SX0 + SW - 24, SY + 50, t.account, 22, { fill: C.fg55, anchor: 'end' });
  s += mv(P, `${P}-blink 2s ease-in-out infinite`, circle(c, SX0 + 36, SY + 108, 8, { fill: MINT })) + one(c, SX0 + 56, SY + 118, t.offline, 44, { fill: MINT });
  s += mv(P, `${P}-drop 2.6s ease-in infinite`, ell(c, TX + TW - 70, TY + 520, 7, 10, ICE));
  MOMENTS.forEach((v, k) => {
    const col = MCOL[v];
    let g = one(c, SX0 + 24, SY + 50, t.stations[k], 16, { fill: col, weight: 500, size: 30 });
    t.rows[k].forEach(([label, value], i) => {
      const y = SY + 196 + i * 100;
      g += one(c, SX0 + 30, y, label, 26, { fill: C.fg }) + rect(c, 580, y - 46, 430, 70, { fill: tint(col, 0.1), stroke: col, sw: 2, r: 12 })
        + circle(c, 606, y - 11, 9, { fill: col }) + one(c, 628, y, value, 27, { fill: C.fg70 });
    });
    g += mv(P, `${P}-press 3s ease-in-out infinite`, rect(c, SX0 + 30, SY + 430, SW - 60, 90, { fill: col, stroke: 'none', r: 18 }) + tick(c, 600 - 120, SY + 474, DEEP, 7, 1.3)
      + mid(c, 640, SY + 486, t.button, 14, { fill: DEEP, weight: 500, size: 34 }), 'transform-box:fill-box;transform-origin:center;');
    s += when(v, g, ` data-screen="${v}" data-fields="${t.rows[k].length}"`);
  });
  // what the app keeps
  const KY = TY + TH + 30;
  s += rect(c, 80, KY, 1040, 200, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, KY, 12, 200, { fill: ICE, stroke: 'none', r: 6 }) + put(c, 112, KY + 50, t.keepLabel, 980, 28, 1, 0, { fill: ICE, weight: 500 });
  MOMENTS.forEach((v, k) => { s += when(v, put(c, 112, KY + 104, t.keep[k], 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, KY + 200 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. an out-of-range reading and five safeguards ────────────────────────
export const GUARDS = ['sonde', 'horsligne', 'action', 'verrou', 'alerte'];
export const G_ON = ['horsligne', 'action', 'verrou'];
const GCOL = { sonde: ICE, horsligne: MINT, action: GOLD, verrou: VIOLET, alerte: AMBER };
const GICON = {
  sonde: (c, x, y, col, on) => (on ? probe(c, x, y, col) : keypad(c, x, y, col)),
  horsligne: (c, x, y, col, on) => (on ? queue(c, x, y, col) : sheet(c, x, y, col)),
  action: (c, x, y, col, on) => (on ? pencil(c, x, y, col) : circle(c, x, y, 12, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x - 8, y + 8, x + 8, y - 8, col, 3)),
  verrou: (c, x, y, col, on) => lock(c, x, y + 2, col, on),
  alerte: (c, x, y, col, on) => (on ? bell(c, x, y - 2, col) : phone(c, x, y, col)),
};

export function garde(t, rtl, on0 = G_ON) {
  const c = ctx(rtl); const P = 'hcg'; const css = []; const H = 1150;
  const st0 = Object.fromEntries(GUARDS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-ring{0%,100%{transform:rotate(0)}20%{transform:rotate(14deg)}40%{transform:rotate(-14deg)}60%{transform:rotate(8deg)}80%{transform:rotate(0)}}`);
  GUARDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-safeguard="${k}" data-on="1" opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-safeguard="${k}" data-on="0" opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the fridge, its gauge (a band with no figures) and the network that is down
  s += rect(c, 80, 206, 320, 500, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 256, t.fridge, 12, { fill: C.fg, weight: 500 });
  s += mv(P, `${P}-blink 1.6s ease-in-out infinite`, wifi(c, 346, 232, STEEL, true));
  s += fridge(c, 130, 284, 220, 360, STEEL);
  const GX = 240; const GYc = 470;
  s += path(c, arc(GX, GYc, 64, 180, 0), tint(ROSE, 0.45), 14) + path(c, arc(GX, GYc, 64, 165, 85), MINT, 14);
  const na = 30; const nx = GX + 50 * Math.cos((na * Math.PI) / 180); const ny = GYc - 50 * Math.sin((na * Math.PI) / 180);
  s += `<g class="${P}-mv" style="transform-origin:${r1(c.X(GX))}px ${GYc}px;animation:${P}-ring 2.8s ease-in-out infinite">${seg(c, GX, GYc, nx, ny, ROSE, 6)}</g>` + circle(c, GX, GYc, 8, { fill: C.fg });
  s += mid(c, GX, 560, t.band, 13, { fill: MINT, size: 28 }) + mid(c, GX, 686, t.noNet, 17, { fill: ROSE });
  // five safeguards, each with a switch
  GUARDS.forEach((k, i) => {
    const y0 = 206 + i * 100; const col = GCOL[k];
    s += rect(c, 430, y0 + 4, 690, 92, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + one(c, 510, y0 + 44, t.names[i], 30, { fill: C.fg, weight: 500 });
    s += on(k, circle(c, 468, y0 + 50, 24, { fill: tint(col, 0.15), stroke: col, sw: 3 }) + GICON[k](c, 468, y0 + 50, col, true)
      + rect(c, 1040, y0 + 20, 60, 30, { fill: col, stroke: 'none', r: 15 }) + circle(c, 1085, y0 + 35, 11, { fill: DEEP }) + one(c, 510, y0 + 82, t.onLine[i], 44, { fill: col }));
    s += off(k, circle(c, 468, y0 + 50, 24, { fill: 'none', stroke: EDGE, sw: 3, dash: '5 5' }) + GICON[k](c, 468, y0 + 50, FAINT, false)
      + rect(c, 1040, y0 + 20, 60, 30, { fill: EDGE, stroke: 'none', r: 15 }) + circle(c, 1055, y0 + 35, 11, { fill: MIST }) + one(c, 510, y0 + 82, t.offLine[i], 44, { fill: ROSE }));
  });
  // the reading's path: fridge, reading, tablet, action, record, manager
  const CY = 736; const NX = (i) => 160 + i * 176; const NY = CY + 84;
  s += rect(c, 80, CY, 1040, 250, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  t.chain.forEach((name, i) => { s += mid(c, NX(i), NY + 84, name, 12, { fill: C.fg70 }); });
  s += mv(P, `${P}-blink 1.4s ease-in-out infinite`, circle(c, NX(0), NY, 46, { fill: 'none', stroke: ROSE, sw: 3 }));
  s += circle(c, NX(0), NY, 38, { fill: tint(ROSE, 0.15), stroke: ROSE, sw: 3 }) + ICONS.stockage(c, NX(0), NY, ROSE) + mid(c, NX(0), NY + 126, t.out, 12, { fill: ROSE });
  GUARDS.forEach((k, j) => {
    const i = j + 1; const col = GCOL[k];
    s += on(k, mv(P, `${P}-run 1.2s linear infinite`, seg(c, NX(i - 1) + 44, NY, NX(i) - 44, NY, col, 5, ' stroke-dasharray="10 7"'))
      + circle(c, NX(i), NY, 38, { fill: tint(col, 0.15), stroke: col, sw: 3 })
      + (k === 'alerte' ? `<g class="${P}-mv" style="transform-origin:${r1(c.X(NX(i)))}px ${NY - 14}px;animation:${P}-ring 1.6s ease-in-out infinite">${GICON[k](c, NX(i), NY, col, true)}</g>` : GICON[k](c, NX(i), NY, col, true))
      + mid(c, NX(i), NY + 126, t.chainOn[j], 12, { fill: col }));
    const mx = (NX(i - 1) + NX(i)) / 2;
    s += off(k, seg(c, NX(i - 1) + 44, NY, NX(i) - 44, NY, EDGE, 3, ' stroke-dasharray="3 9"') + circle(c, mx, NY, 13, { fill: DEEP, stroke: ROSE, sw: 3 }) + cross(c, mx, NY, ROSE, 5, 3)
      + circle(c, NX(i), NY, 38, { fill: 'none', stroke: EDGE, sw: 3, dash: '6 6' }) + GICON[k](c, NX(i), NY, FAINT, false)
      + mid(c, NX(i), NY + 126, t.chainOff[j], 12, { fill: ROSE }));
  });
  s += foot(c, t, CY + 250 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. several sites, one dashboard ───────────────────────────────────────
export const S_MIN = 1;
export const S_MAX = 6;
const S_DEF = 3;
export const SITES = Array.from({ length: S_MAX - S_MIN + 1 }, (_, q) => S_MIN + q);
// constructed: 5 cold units per site, read twice a day per the site's plan, over a 30-day month
export const UNITS = 5;
export const PER_DAY = 2;
export const DAYS = 30;
// constructed: where a late reading and an out-of-range reading (with its action written) sit this morning
export const LATE = [0, 1, 0, 0, 1, 0];
export const OUT = [0, 0, 0, 1, 0, 1];
export const tally = (v) => {
  let late = 0; let out = 0;
  for (let i = 0; i < v; i += 1) { late += LATE[i]; out += OUT[i]; }
  return { units: UNITS * v, day: UNITS * PER_DAY * v, month: UNITS * PER_DAY * DAYS * v, late, out, look: late + out };
};
const unitState = (i, j) => (LATE[i] && j === (i + 1) % UNITS ? 'late' : OUT[i] && j === (i + 3) % UNITS ? 'out' : 'ok');
const big = (n) => (n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : String(n));

export function sites(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'hcs'; const H = 1330;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.25}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SITES.forEach((v) => { const k = tally(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-sites="${v}" data-cold-units="${k.units}" data-readings-a-day="${k.day}" data-readings-a-month="${k.month}" data-constructed-example="1"`); });
  // legend
  const SCOL = { ok: MINT, late: GOLD, out: ROSE };
  [['ok', 80, 10], ['late', 330, 12], ['out', 600, 30]].forEach(([k, x, n], q) => { s += circle(c, x + 12, 220, 11, { fill: SCOL[k] }) + one(c, x + 34, 230, t.legend[q], n, { fill: SCOL[k] }); });
  // on paper: one building and one binder per site, on a dotted road
  s += rect(c, 80, 256, 500, 530, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 302, t.paperTitle, 30, { fill: C.fg, weight: 500 });
  const slot = (i) => [104 + (i % 2) * 236, 326 + Math.floor(i / 2) * 150];
  const centre = (i) => { const [x, y] = slot(i); return [x + 106, y + 70]; };
  SITES.forEach((v, i) => { if (i > 0) { const [ax, ay] = centre(i - 1); const [bx, by] = centre(i); s += at(SITES.filter((w) => w > i), mv(P, `${P}-run 1.6s linear infinite`, seg(c, ax, ay, bx, by, tint(STEEL, 0.7), 3, ' stroke-dasharray="6 8"'))); } });
  SITES.forEach((v, i) => {
    const [x, y] = slot(i);
    s += at(SITES.filter((w) => w <= i), rect(c, x, y, 212, 136, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }), ` data-site="${i + 1}" data-in-use="0"`);
    s += at(SITES.filter((w) => w > i), rect(c, x, y, 212, 136, { fill: DEEP, stroke: STEEL, sw: 2, r: 12 })
      + poly(c, [[x + 18, y + 70], [x + 54, y + 44], [x + 90, y + 70]], { fill: tint(STEEL, 0.4), stroke: STEEL, sw: 2 }) + rect(c, x + 24, y + 70, 60, 50, { fill: tint(STEEL, 0.25), stroke: STEEL, sw: 2, r: 2 })
      + rect(c, x + 112, y + 46, 78, 76, { fill: tint(PAPER, 0.85), stroke: 'none', r: 4 }) + rect(c, x + 112, y + 46, 16, 76, { fill: STEEL, stroke: 'none', r: 3 })
      + [62, 84, 106].map((d) => circle(c, x + 120, y + d, 4, { fill: DEEP })).join('') + one(c, x + 16, y + 34, t.site(i + 1), 12, { fill: C.fg70 }),
    ` data-site="${i + 1}" data-in-use="1" data-binder="1"`);
  });
  // on the dashboard: one tile per site, five dots per tile
  s += rect(c, 610, 256, 510, 530, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 634, 302, t.boardTitle, 30, { fill: C.fg, weight: 500 });
  s += rect(c, 630, 326, 470, 382, { fill: DEEP, stroke: STEEL, sw: 3, r: 14 }) + rect(c, 835, 708, 60, 36, { fill: STEEL, stroke: 'none', r: 2 }) + rect(c, 780, 744, 170, 12, { fill: STEEL, stroke: 'none', r: 4 });
  const tile = (i) => [646 + (i % 2) * 222, 340 + Math.floor(i / 2) * 120];
  SITES.forEach((v, i) => {
    const [x, y] = tile(i);
    s += at(SITES.filter((w) => w <= i), rect(c, x, y, 214, 108, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '6 6' }));
    let g = rect(c, x, y, 214, 108, { fill: PANEL, stroke: EDGE, sw: 2, r: 10 }) + one(c, x + 14, y + 38, t.site(i + 1), 12, { fill: C.fg70 });
    for (let j = 0; j < UNITS; j += 1) {
      const st = unitState(i, j); const dot = circle(c, x + 28 + j * 39, y + 76, 12, { fill: SCOL[st] });
      g += st === 'ok' ? dot : mv(P, `${P}-blink ${st === 'late' ? 1.4 : 1.1}s ease-in-out infinite`, dot);
    }
    s += at(SITES.filter((w) => w > i), g, ` data-site="${i + 1}" data-late="${LATE[i]}" data-out-of-range="${OUT[i]}"`);
  });
  // three counters
  const KY = 816;
  [['day', C.fg], ['month', ICE], ['look', GOLD]].forEach(([key, col], j) => {
    const x = 80 + j * 360;
    s += rect(c, x, KY, 320, 150, { fill: tint(col === C.fg ? '#FFFFFF' : col, 0.07), stroke: col, sw: 2, r: 14 });
    SITES.forEach((v) => { s += at([v], say(c, x + 160, KY + 74, fig(c, big(tally(v)[key])), { size: 52, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x + 160, KY + 126, t.kinds[j], 20, { fill: col });
  });
  // what the manager knows this morning, with paper
  const TY = KY + 180;
  s += rect(c, 80, TY, 1040, 200, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 200, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.memLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  SITES.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.mems[q], 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, TY + 200 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. a label dated by the plan's rule ───────────────────────────────────
export function etiquette(t, rtl) {
  const c = ctx(rtl); const P = 'hce'; const H = 1200;
  let s = top(c, t, H);
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the rule card
  s += rect(c, 80, 210, 380, 330, { fill: PANEL, stroke: GOLD, sw: 2, r: 14 }) + rect(c, 80, 210, 380, 64, { fill: tint(GOLD, 0.14), stroke: 'none', r: 14 })
    + one(c, 104, 252, t.ruleTitle, 25, { fill: GOLD, weight: 500 });
  s += one(c, 104, 324, t.rule[0], 25, { fill: C.fg }) + one(c, 104, 380, t.rule[1], 25, { fill: C.fg70 });
  s += rect(c, 104, 400, 170, 56, { fill: tint(GOLD, 0.16), stroke: GOLD, sw: 2, r: 10 }) + one(c, 122, 438, t.rule[2], 10, { fill: GOLD, weight: 500 });
  s += one(c, 104, 506, t.rule[3], 25, { fill: C.fg55 });
  s += mv(P, `${P}-run 1.3s linear infinite`, seg(c, 466, 375, 496, 375, GOLD, 4, ' stroke-dasharray="8 6"'));
  // the tablet, with its Print button
  s += rect(c, 500, 210, 230, 330, { fill: BODY, stroke: STEEL, sw: 3, r: 22 }) + rect(c, 516, 230, 198, 290, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 });
  s += mid(c, 615, 290, t.screen, 12, { fill: C.fg, weight: 500 }) + seg(c, 536, 314, 694, 314, EDGE, 2);
  s += mv(P, `${P}-press 3s ease-in-out infinite`, rect(c, 532, 420, 166, 76, { fill: MINT, stroke: 'none', r: 16 }) + mid(c, 615, 468, t.button, 10, { fill: DEEP, weight: 500 }), 'transform-box:fill-box;transform-origin:center;');
  s += mv(P, `${P}-run 1.3s linear infinite`, seg(c, 736, 330, 770, 330, MINT, 4, ' stroke-dasharray="8 6"'));
  // the printer and the label coming out
  s += rect(c, 776, 230, 344, 120, { fill: BODY, stroke: STEEL, sw: 3, r: 18 }) + rect(c, 800, 330, 296, 12, { fill: DEEP, stroke: 'none', r: 4 }) + circle(c, 1090, 262, 7, { fill: MINT });
  const LX = 790; const LY = 340; const LW = 316; const LH = 410;
  let lab = rect(c, LX, LY, LW, LH, { fill: PAPER, stroke: 'none', r: 8 }) + one(c, LX + 20, LY + 52, t.label[0], 18, { fill: DEEP, weight: 500, size: 32 }) + seg(c, LX + 20, LY + 72, LX + LW - 20, LY + 72, tint(DEEP, 0.35), 2);
  lab += one(c, LX + 20, LY + 120, t.label[1], 21, { fill: DEEP }) + one(c, LX + 20, LY + 164, t.label[2], 21, { fill: DEEP });
  lab += rect(c, LX + 12, LY + 186, LW - 24, 96, { fill: tint(ROSE, 0.18), stroke: 'none', r: 6 }) + one(c, LX + 20, LY + 222, t.label[3], 21, { fill: DEEP }) + one(c, LX + 20, LY + 264, t.label[4], 21, { fill: DEEP, weight: 500 });
  lab += one(c, LX + 20, LY + 322, t.label[5], 21, { fill: DEEP });
  lab += Array.from({ length: 26 }, (_, q) => rect(c, LX + 20 + q * 10, LY + 344, q % 3 ? 4 : 7, 46, { fill: DEEP, stroke: 'none' })).join('');
  s += `<g class="${P}-mv" style="animation:${P}-feed 5s ease-out infinite">${lab}</g>`;
  // the jar that carries it
  s += rect(c, 520, 610, 180, 170, { fill: tint(MIST, 0.12), stroke: MIST, sw: 3, r: 16 }) + rect(c, 506, 586, 208, 30, { fill: STEEL, stroke: 'none', r: 8 })
    + rect(c, 548, 660, 124, 72, { fill: PAPER, stroke: 'none', r: 4 }) + seg(c, 560, 680, 650, 680, tint(DEEP, 0.4), 4) + seg(c, 560, 698, 630, 698, tint(DEEP, 0.4), 4) + rect(c, 560, 708, 92, 10, { fill: tint(ROSE, 0.6), stroke: 'none', r: 2 });
  s += mv(P, `${P}-run 1.3s linear infinite`, path(c, [[784, 600], [740, 660], [724, 676]], PAPER, 3, ' stroke-dasharray="8 6"'));
  // three notes
  const NY = 810;
  s += rect(c, 80, NY, 1040, 230, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, NY, 12, 230, { fill: GOLD, stroke: 'none', r: 6 });
  t.notes.forEach((n, i) => { s += circle(c, 128, NY + 60 + i * 64, 12, { fill: GOLD }) + put(c, 156, NY + 70 + i * 64, n, 950, 28, 1, 0, { fill: C.fg }); });
  s += foot(c, t, NY + 230 + 58);
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-press{0%,70%,100%{transform:scale(1)}80%{transform:scale(.94)}}@keyframes ${P}-feed{0%{transform:translateY(-120px);opacity:0}25%{opacity:1}45%,100%{transform:translateY(0);opacity:1}}${calm(P)}</style></svg>`;
}

// ── 5. one batch, from delivery to the plate ──────────────────────────────
const TCOL = [ICE, MINT, GOLD, AMBER, VIOLET, BLUE];
export function trace(t, rtl) {
  const c = ctx(rtl); const P = 'hct'; const H = 1200;
  let s = top(c, t, H);
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  const CW = 300; const CH = 200;
  const card = (i) => (i < 3 ? [80 + i * 370, 220] : [80 + (5 - i) * 370, 500]);
  // links between the cards, in a snake
  const link = (p, col) => mv(P, `${P}-run 1.2s linear infinite`, path(c, p, col, 4, ' stroke-dasharray="10 7"'));
  s += link([[380, 320], [446, 320]], TCOL[0]) + poly(c, [[440, 310], [452, 320], [440, 330]], { fill: TCOL[0] });
  s += link([[750, 320], [816, 320]], TCOL[1]) + poly(c, [[810, 310], [822, 320], [810, 330]], { fill: TCOL[1] });
  s += link([[970, 420], [970, 496]], TCOL[2]) + poly(c, [[960, 490], [970, 502], [980, 490]], { fill: TCOL[2] });
  s += link([[820, 600], [754, 600]], TCOL[3]) + poly(c, [[760, 590], [748, 600], [760, 610]], { fill: TCOL[3] });
  s += link([[450, 600], [384, 600]], TCOL[4]) + poly(c, [[390, 590], [378, 600], [390, 610]], { fill: TCOL[4] });
  // tracing back, from service to delivery
  s += mv(P, `${P}-run 1.6s linear infinite`, path(c, [[230, 496], [230, 426]], ROSE, 4, ' stroke-dasharray="6 6"')) + poly(c, [[220, 432], [230, 420], [240, 432]], { fill: ROSE }) + one(c, 252, 470, t.back, 13, { fill: ROSE });
  t.stations.forEach(([name, a, b], i) => {
    const [x, y] = card(i); const col = TCOL[i];
    s += rect(c, x, y, CW, CH, { fill: PANEL, stroke: tint(col, 0.6), sw: 2, r: 14 }) + circle(c, x + 36, y + 42, 20, { fill: col }) + say(c, x + 36, y + 52, fig(c, i + 1), { size: 28, anchor: 'middle', fill: DEEP, weight: 500 })
      + one(c, x + 68, y + 52, name, 16, { fill: col, weight: 500 }) + one(c, x + 24, y + 116, a, 19, { fill: C.fg }) + one(c, x + 24, y + 164, b, 19, { fill: C.fg70 });
    s += `<g class="${P}-mv" style="animation:${P}-seq 9s ease-in-out ${(i * 1.2).toFixed(1)}s infinite" opacity="0">${rect(c, x - 6, y - 6, CW + 12, CH + 12, { fill: 'none', stroke: col, sw: 4, r: 18 })}</g>`;
  });
  // the file, as a PDF
  const DY = 760;
  s += poly(c, [[80, DY], [290, DY], [330, DY + 40], [330, DY + 290], [80, DY + 290]], { fill: tint(PAPER, 0.9) }) + poly(c, [[290, DY], [290, DY + 40], [330, DY + 40]], { fill: tint(DEEP, 0.25) });
  s += rect(c, 100, DY + 30, 92, 44, { fill: ROSE, stroke: 'none', r: 6 }) + say(c, 146, DY + 62, 'PDF', { size: 28, anchor: 'middle', fill: DEEP, weight: 500, font: 'sans' });
  [110, 140, 170, 200, 230, 260].forEach((d, q) => { s += seg(c, 104, DY + d, 300 - (q % 3) * 40, DY + d, tint(DEEP, q === 2 ? 0.6 : 0.3), 5); });
  s += rect(c, 100, DY + 160, 210, 22, { fill: tint(ROSE, 0.35), stroke: 'none', r: 3 });
  s += rect(c, 360, DY, 760, 290, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 390, DY + 56, t.pdfTitle, 52, { fill: GOLD, weight: 500, size: 30 });
  t.pdf.forEach((n, i) => { s += tick(c, 404, DY + 116 + i * 64, MINT, 4, 0.9) + one(c, 430, DY + 126 + i * 64, n, 49, { fill: C.fg }); });
  s += foot(c, t, DY + 290 + 64);
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-34}}@keyframes ${P}-seq{0%{opacity:0}4%,14%{opacity:1}20%,100%{opacity:0}}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function momentsControls(locale) {
  const t = words(locale).moments; const d = drawn(locale).moments;
  return { type: 'choice', label: t.label, default: M_DEF, options: MOMENTS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(MOMENTS.indexOf(v), d) };
}
export function gardeControls(locale) {
  const t = words(locale).garde;
  return { type: 'toggles', label: t.label, options: GUARDS.map((value, i) => ({ value, label: t.options[i], on: G_ON.includes(value) })), readout: (st) => t.say(st) };
}
export function sitesControls(locale) {
  const t = words(locale).sites; const d = drawn(locale).sites;
  return { type: 'range', label: t.label, min: S_MIN, max: S_MAX, step: 1, default: S_DEF, format: (v) => t.format(v),
    readout: (v) => t.say(v, tally(v), d.mems[SITES.indexOf(v)]) };
}
