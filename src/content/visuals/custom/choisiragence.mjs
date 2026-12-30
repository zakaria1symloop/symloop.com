// Bespoke animated figures for the 2027 guide "comment choisir son agence de développement en Algérie".
//  coverArt(): the cover; five identical doors, five different keyholes; a key cut from the reader's
//              one-page project passes in front of them and opens only one.
//  preuve():   reader-driven choice (data-choice): five exhibits on a table (site, app, platform, internal
//              software, AI); a lens slides to the chosen one and the sheet below changes: the proof that
//              matters first, what to do yourself, what proves nothing.
//  lampes():   reader-driven toggles (data-t-*): five lamps (where you looked) light six facts about an
//              agency; solid beam = it shows, dashed beam = a hint only. The sixth fact, whether it suits
//              your project, stays dark whatever the lamps. Principle diagram.
//  arche():    reader-driven toggles (data-t-*): ten stones of a gateway (threshold, two pillars, arch,
//              keystone), one per check the agency passed; a missing stone stays a dashed gap and its line
//              on the sheet under the arch turns amber. Constructed example as default state.
// Logical coordinates, mirrored in RTL. CSS-only animation. The states are switched only when the SVG is
// inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const TINT = 'rgba(242,181,68,0.08)';
const AMBER = 'rgba(242,181,68,0.16)';
const DARK = '#0b0b0b';
const STONE = '#3a2c12';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 14, fill: C.fg }) + tx(c, 80, y + 26, t.note, { size: 12, font: 'mono', fill: C.fg55 });
const poly = (c, pts, fill, stroke, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}"${extra}/>`;
const line = (c, pts, color, sw = 1.4, extra = '') => `<polyline points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}"${extra}/>`;
// a tick, drawn unmirrored so it reads the same in RTL
const tick = (c, x, y, color, k = 1) => { const a = c.X(x); return `<polyline points="${f1(a - 6 * k)},${f1(y)} ${f1(a - 1 * k)},${f1(y + 5 * k)} ${f1(a + 7 * k)},${f1(y - 6 * k)}" fill="none" stroke="${color}" stroke-width="${1.8 * k}"/>`; };
const cross = (c, x, y, color, k = 1) => { const a = c.X(x); return `<path d="M ${f1(a - 5 * k)} ${f1(y - 5 * k)} L ${f1(a + 5 * k)} ${f1(y + 5 * k)} M ${f1(a + 5 * k)} ${f1(y - 5 * k)} L ${f1(a - 5 * k)} ${f1(y + 5 * k)}" fill="none" stroke="${color}" stroke-width="${1.8 * k}"/>`; };
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
// the five keyhole shapes, centred on (x, y)
function hole(c, k, x, y, r, fill, stroke) {
  const sw = ' stroke-width="2"';
  if (k === 0) return circle(c, x, y, r, { fill, stroke, sw: 2 });
  if (k === 1) return poly(c, [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], fill, stroke, sw);
  if (k === 2) return poly(c, [[x, y - r * 1.2], [x + r * 1.2, y], [x, y + r * 1.2], [x - r * 1.2, y]], fill, stroke, sw);
  if (k === 3) return poly(c, [[x, y - r * 1.2], [x + r * 1.15, y + r * 0.9], [x - r * 1.15, y + r * 0.9]], fill, stroke, sw);
  return poly(c, [0, 1, 2, 3, 4, 5].map((i) => [x + r * 1.15 * Math.cos((i * Math.PI) / 3), y + r * 1.15 * Math.sin((i * Math.PI) / 3)]), fill, stroke, sw);
}

export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cac'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 174 + i * 68, l, { size: 58, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 290, t.subtitle, 100, 2, 25, { size: 17, fill: C.fg55 });
  const DY = 340; const DH = 200; const DX = (i) => 330 + i * 160; const RIGHT = 2;
  s += seg(c, 60, DY + DH, 1140, DY + DH, C.fg35, '', 1.4);
  // the page, and the key cut from it
  s += rect(c, 84, 362, 130, 160, { stroke: C.line2, fill: DARK }) + tx(c, 149, 388, t.page, { size: 14, fill: C.fg, anchor: 'middle', weight: 500 });
  [408, 426, 444].forEach((y, i) => { s += seg(c, 100, y, 198 - i * 14, y, C.fg35, '', 1.4); });
  s += hole(c, RIGHT, 149, 486, 15, 'none', C.accent);
  for (let i = 0; i < 5; i += 1) {
    const x = DX(i); const ok = i === RIGHT;
    s += rect(c, x, DY, 120, DH, { stroke: ok ? C.accent : C.line2, sw: ok ? 2 : 1.4, fill: DARK });
    if (ok) {
      css.push(`@keyframes ${P}-leaf{0%,62%{opacity:0}68%,100%{opacity:1}}`);
      s += `<g style="animation:${P}-leaf 12s ease-in-out infinite">` + poly(c, [[x + 2, DY + 2], [x + 118, DY + 2], [x + 118, DY + DH - 2], [x + 2, DY + DH - 2]], AMBER, 'none') + poly(c, [[x + 2, DY + 2], [x + 30, DY + 20], [x + 30, DY + DH + 14], [x + 2, DY + DH - 2]], '#1d160a', C.accent, ' stroke-width="1.6"') + '</g>';
    } else {
      s += rect(c, x + 14, DY + 14, 92, 60, { stroke: C.line }) + rect(c, x + 14, DY + 136, 92, 50, { stroke: C.line });
    }
    s += hole(c, i, x + (ok ? 74 : 60), DY + 105, 15, ok ? C.accent : '#000', ok ? C.accent : C.fg70);
    s += tx(c, x + 60, DY + DH + 38, t.doors[i], { size: 15, fill: ok ? C.accent : C.fg70, anchor: 'middle' });
  }
  // the key: a bit of the same shape as the page's, a stem, a bow
  const kx = DX(RIGHT) + 60; const ky = 618;
  css.push(`@keyframes ${P}-key{0%,6%{transform:translate(${f1((149 - kx) * sg)}px,0px)}14%,20%{transform:translate(${f1(-320 * sg)}px,0px)}26%,32%{transform:translate(${f1(-160 * sg)}px,0px)}38%,44%{transform:translate(${f1(320 * sg)}px,0px)}50%,100%{transform:translate(0px,0px)}}`);
  s += `<g style="animation:${P}-key 12s ease-in-out infinite">` + hole(c, RIGHT, kx - 38, ky, 11, C.accent, C.accent) + seg(c, kx - 24, ky, kx + 32, ky, C.accent, '', 4) + circle(c, kx + 44, ky, 12, { stroke: C.accent, sw: 4 }) + seg(c, kx - 6, ky, kx - 6, ky + 10, C.accent, '', 4) + '</g>';
  s += text(c, 149, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. which proof matters for which project ──────────────────────────────
export const PROJ = ['site', 'app', 'plateforme', 'interne', 'ia'];
const P_DEF = 'app';

function exhibit(c, i, x, y) {
  // drawn in a 160 x 160 box at (x, y)
  const m = x + 80; let s = '';
  if (i === 0) { // a page on a small phone, text aligned from the right
    s += rect(c, m - 36, y + 4, 72, 148, { stroke: C.fg70, sw: 1.6, r: 10, fill: '#000' }) + rect(c, m - 26, y + 20, 52, 36, { stroke: 'none', fill: AMBER });
    const ax = c.X(m); [[68, 52], [80, 44], [92, 48], [104, 30]].forEach(([d, w]) => { s += `<line x1="${f1(ax + 26)}" y1="${y + d}" x2="${f1(ax + 26 - w)}" y2="${y + d}" stroke="${C.fg70}" stroke-width="2"/>`; });
    s += rect(c, m - 26, y + 118, 52, 18, { stroke: C.accent, fill: TINT });
  } else if (i === 1) { // a store page: icon, name, date, publisher
    s += rect(c, m - 56, y + 14, 112, 128, { stroke: C.fg70, sw: 1.6, fill: '#000', r: 4 }) + rect(c, m - 44, y + 28, 32, 32, { stroke: C.accent, fill: AMBER, r: 7 }) + seg(c, m - 2, y + 38, m + 42, y + 38, C.fg70, '', 2) + seg(c, m - 2, y + 50, m + 28, y + 50, C.fg35, '', 2);
    s += rect(c, m - 44, y + 76, 26, 22, { stroke: C.accent }) + seg(c, m - 44, y + 83, m - 18, y + 83, C.accent) + seg(c, m - 8, y + 88, m + 40, y + 88, C.fg70, '', 2);
    s += circle(c, m - 31, y + 115, 5, { stroke: C.accent, sw: 1.4 }) + line(c, [[m - 41, y + 131], [m - 38, y + 124], [m - 24, y + 124], [m - 21, y + 131]], C.accent) + seg(c, m - 8, y + 122, m + 34, y + 122, C.fg70, '', 2);
  } else if (i === 2) { // two accounts, one operation
    s += rect(c, m - 66, y + 20, 56, 62, { stroke: C.fg70, sw: 1.6, fill: '#000' }) + rect(c, m + 10, y + 78, 56, 62, { stroke: C.fg70, sw: 1.6, fill: '#000' });
    [[m - 38, y + 40], [m + 38, y + 98]].forEach(([a, b]) => { s += circle(c, a, b, 7, { stroke: C.fg70, sw: 1.4 }); });
    s += seg(c, m - 56, y + 64, m - 20, y + 64, C.fg35, '', 2) + seg(c, m + 20, y + 122, m + 56, y + 122, C.fg35, '', 2);
    s += line(c, [[m - 4, y + 40], [m + 38, y + 40], [m + 38, y + 70]], C.accent, 2) + line(c, [[m + 33, y + 64], [m + 38, y + 72], [m + 43, y + 64]], C.accent, 2);
    s += line(c, [[m + 4, y + 120], [m - 38, y + 120], [m - 38, y + 90]], C.accent, 2) + line(c, [[m - 43, y + 96], [m - 38, y + 88], [m - 33, y + 96]], C.accent, 2);
  } else if (i === 3) { // a person at a screen, every day
    s += rect(c, m - 10, y + 40, 72, 52, { stroke: C.fg70, sw: 1.6, fill: '#000' }) + seg(c, m + 26, y + 92, m + 26, y + 106, C.fg70, '', 2) + seg(c, m - 64, y + 106, m + 66, y + 106, C.fg70, '', 2);
    s += circle(c, m - 40, y + 46, 12, { stroke: C.fg70, sw: 1.6 }) + line(c, [[m - 60, y + 104], [m - 54, y + 68], [m - 28, y + 68], [m - 14, y + 84]], C.fg70, 1.6);
    s += seg(c, m, y + 54, m + 40, y + 54, C.fg35, '', 2) + seg(c, m, y + 66, m + 52, y + 66, C.accent, '', 2) + seg(c, m, y + 78, m + 30, y + 78, C.fg35, '', 2);
    for (let k = 0; k < 5; k += 1) s += rect(c, m - 56 + k * 24, y + 122, 16, 16, { stroke: C.accent, fill: k < 4 ? AMBER : 'none' });
  } else { // questions and answers, with one honest "I don't know"
    [0, 1, 2].forEach((k) => {
      const b = y + 16 + k * 46;
      s += rect(c, m - 62, b, 84, 32, { stroke: C.fg70, sw: 1.4, r: 10, fill: '#000' }) + seg(c, m - 48, b + 12, m + 6, b + 12, C.fg35, '', 2) + seg(c, m - 48, b + 21, m - 14, b + 21, C.fg35, '', 2) + circle(c, m + 46, b + 16, 14, { stroke: k === 2 ? C.accent : C.fg70, sw: 1.4, fill: k === 2 ? AMBER : 'none' });
      s += k === 2 ? text(c, m + 46, b + 22, c.rtl ? '؟' : '?', { size: 18, fill: C.accent, anchor: 'middle', weight: 500 }) : tick(c, m + 46, b + 16, C.fg);
    });
  }
  return s;
}

export function preuve(t, rtl) {
  const c = ctx(rtl); const P = 'cap'; const css = []; const H = 702; const sg = rtl ? -1 : 1;
  const D = PROJ.indexOf(P_DEF); const BX = (i) => 80 + i * 212.5; const W1 = 190;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .35s ease,transform .6s cubic-bezier(.3,.8,.3,1)}div>svg .${P}-e{opacity:.4}div>svg .${P}-l{opacity:0}@keyframes ${P}-br{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}}`);
  PROJ.forEach((k, i) => {
    const x = BX(i); const on = k === P_DEF ? 1 : 0.4;
    s += `<g class="${P}-t ${P}-e ${P}-e${i}" opacity="${on}">` + rect(c, x, 124, W1, 262, { stroke: C.line2, fill: DARK }) + exhibit(c, i, x + 15, 160);
    const ls = wrap(t.names[i], 20).slice(0, 2);
    ls.forEach((l, m) => { s += tx(c, x + W1 / 2, 362 + (m - (ls.length - 1) / 2) * 18, l, { size: 15, fill: C.fg, anchor: 'middle', weight: 500 }); });
    s += '</g>';
    css.push(`[data-choice="${k}"] svg .${P}-e${i}{opacity:1}[data-choice="${k}"] svg .${P}-l${i}{opacity:1}[data-choice="${k}"] svg .${P}-lens{transform:translate(${f1((BX(i) - BX(D)) * sg)}px,0px)}`);
  });
  // the lens
  const lx = BX(D) + W1 / 2; const ly = 238;
  s += `<g class="${P}-t ${P}-lens"><g style="animation:${P}-br 4s ease-in-out infinite">` + circle(c, lx, ly, 92, { stroke: C.accent, sw: 3, fill: 'rgba(242,181,68,0.05)' }) + seg(c, lx + 66, ly + 66, lx + 88, ly + 88, C.accent, '', 9) + '</g></g>';
  // the sheet of the chosen project
  s += rect(c, 80, 412, 1040, 196, { stroke: C.accent, fill: TINT });
  [0, 1, 2].forEach((m) => {
    const x = 104 + m * 345;
    s += (m ? seg(c, x - 22, 430, x - 22, 590, C.line2) : '') + tx(c, x + 26, 446, t.cols[m], { size: 13.5, font: 'mono', fill: m === 2 ? C.fg70 : C.accent });
    s += m === 0 ? circle(c, x + 8, 441, 8, { stroke: C.accent, sw: 2 }) : m === 1 ? tick(c, x + 8, 441, C.accent) : cross(c, x + 8, 441, C.fg70);
  });
  PROJ.forEach((k, i) => {
    s += `<g class="${P}-t ${P}-l ${P}-l${i}" opacity="${k === P_DEF ? 1 : 0}">`;
    t.sheets[i].forEach((str, m) => { s += lines(c, 104 + m * 345, 484, str, 33, 5, 27, { size: 17.5, fill: m === 2 ? C.fg70 : C.fg }); });
    s += '</g>';
  });
  s += footer(c, t, 646);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. where you looked: five lamps, six facts ────────────────────────────
export const LAMPS = ['rech', 'liste', 'annu', 'pers', 'tel'];
// facts: 0 exists, 1 delivered, 2 works today, 3 behaviour when it goes wrong, 4 who holds the accounts, 5 fit
export const FACTS = 6;
export const LIGHT = { rech: { 0: 2 }, liste: { 0: 2, 1: 2 }, annu: { 0: 2, 1: 1, 3: 1 }, pers: { 1: 2, 2: 2, 3: 2, 4: 2 }, tel: { 1: 2, 2: 2, 4: 1 } };
export const level = (state, j) => LAMPS.reduce((m, k) => (state[k] ? Math.max(m, LIGHT[k][j] || 0) : m), 0);

export function lampes(t, rtl) {
  const c = ctx(rtl); const P = 'cal'; const css = []; const H = 690;
  const LX = (i) => 190 + i * 205; const FX = (j) => 80 + j * 176; const FW = 160; const FY = 430;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-on{opacity:0}div>svg .${P}-hf{opacity:0}div>svg .${P}-lt{opacity:0}@keyframes ${P}-fl{0%,100%{opacity:1}50%{opacity:.72}}`);
  // beams first, under everything
  LAMPS.forEach((k, i) => {
    s += `<g class="${P}-t ${P}-on ${P}-o-${k}"><g style="animation:${P}-fl ${f1(3 + i * 0.4)}s ease-in-out infinite">`;
    Object.entries(LIGHT[k]).forEach(([j, v]) => {
      const a = LX(i); const b = FX(Number(j)) + FW / 2;
      s += v === 2
        ? poly(c, [[a - 9, 222], [a + 9, 222], [b + 56, FY], [b - 56, FY]], 'rgba(242,181,68,0.13)', 'rgba(242,181,68,0.35)', ' stroke-width="1"')
        : poly(c, [[a - 5, 222], [a + 5, 222], [b + 26, FY], [b - 26, FY]], 'rgba(242,181,68,0.03)', C.accent, ' stroke-width="1.2" stroke-dasharray="3 6"');
    });
    s += '</g></g>';
    css.push(`[data-t-${k}] svg .${P}-o-${k}{opacity:1}`);
    Object.entries(LIGHT[k]).forEach(([j, v]) => css.push(`[data-t-${k}] svg .${P}-${v === 2 ? 'lt' : 'hf'}${j}{opacity:1}`));
  });
  LAMPS.forEach((k, i) => {
    const x = LX(i);
    tx2(t.lamps[i]).forEach((l, m, all) => { s += tx(c, x, 148 - (all.length - 1 - m) * 18, l, { size: 15.5, fill: C.fg, anchor: 'middle' }); });
    s += seg(c, x, 158, x, 176, C.fg70, '', 2);
    const shade = [[x - 14, 176], [x + 14, 176], [x + 36, 212], [x - 36, 212]];
    s += poly(c, shade, DARK, C.fg70, ' stroke-width="1.6"') + circle(c, x, 216, 9, { stroke: C.fg70, sw: 1.4, fill: DARK });
    s += `<g class="${P}-t ${P}-on ${P}-o-${k}">` + poly(c, shade, STONE, C.accent, ' stroke-width="2"') + circle(c, x, 216, 9, { fill: C.accent }) + '</g>';
  });
  for (let j = 0; j < FACTS; j += 1) {
    const x = FX(j); const never = j === 5;
    s += rect(c, x, FY, FW, 116, { stroke: never ? C.accent : C.line2, fill: DARK, dash: never ? '5 5' : '', sw: never ? 1.6 : 1 });
    if (!never) {
      s += `<g class="${P}-t ${P}-hf ${P}-hf${j}">` + rect(c, x, FY, FW, 116, { stroke: C.accent, dash: '4 5', fill: 'rgba(242,181,68,0.05)' }) + '</g>';
      s += `<g class="${P}-t ${P}-lt ${P}-lt${j}">` + rect(c, x, FY, FW, 116, { stroke: C.accent, sw: 2, fill: '#2a1f0c' }) + '</g>';
    }
    s += lines(c, x + 14, FY + 34, t.facts[j], 17, 4, 22, { size: 15.5, fill: never ? C.fg70 : C.fg });
  }
  s += rect(c, 80, FY + 138, 26, 13, { stroke: C.accent, fill: '#2a1f0c', sw: 1.6 }) + tx(c, 116, FY + 150, t.legend[0], { size: 13.5, fill: C.fg70 });
  s += rect(c, 220, FY + 138, 26, 13, { stroke: C.accent, dash: '3 4' }) + tx(c, 256, FY + 150, t.legend[1], { size: 13.5, fill: C.fg70 });
  s += tx(c, 1120, FY + 150, t.never, { size: 13.5, fill: C.accent, anchor: 'end' });
  s += footer(c, t, 632);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}
function tx2(str) { return wrap(str, 24).slice(0, 2); }

// ── 3. the gateway of ten checks ──────────────────────────────────────────
export const CHECKS = ['page', 'ouvre', 'arabe', 'nom', 'equipe', 'questions', 'exclu', 'code', 'suite', 'etape'];
export const CHECKS_ON = ['ouvre', 'arabe', 'equipe', 'questions', 'exclu'];

export function arche(t, rtl) {
  const c = ctx(rtl); const P = 'caa'; const css = []; const H = 826;
  const CX = 600; const SY = 452; const R1 = 222; const R2 = 306;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .35s ease,transform .5s cubic-bezier(.3,.8,.3,1)}div>svg .${P}-s{opacity:0;transform:translateY(-26px)}div>svg .${P}-y{opacity:0}div>svg .${P}-n{opacity:1}@keyframes ${P}-pu{0%,100%{opacity:.45}50%{opacity:1}}@keyframes ${P}-in{from{opacity:0;transform:translateY(-40px)}to{opacity:1;transform:translateY(0px)}}`);
  const box = (x, y, w, h) => ({ pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], at: [x + w / 2, y + h / 2] });
  const wedge = (a0, a1) => {
    const pts = []; const p = (r, d) => [CX + r * Math.cos((d * Math.PI) / 180), SY - r * Math.sin((d * Math.PI) / 180)];
    for (let k = 0; k <= 8; k += 1) pts.push(p(R2, a0 + ((a1 - a0) * k) / 8));
    for (let k = 8; k >= 0; k -= 1) pts.push(p(R1, a0 + ((a1 - a0) * k) / 8));
    return { pts, at: p((R1 + R2) / 2, (a0 + a1) / 2) };
  };
  const G = 4; // joint between stones
  const stones = [
    box(264, 664, 672, 50),
    box(CX - R2, 562, R2 - R1, 98), box(CX - R2, SY + G, R2 - R1, 102),
    box(CX + R1, 562, R2 - R1, 98), box(CX + R1, SY + G, R2 - R1, 102),
    wedge(180, 145), wedge(144, 108), wedge(35, 0), wedge(72, 36), wedge(107, 73),
  ];
  CHECKS.forEach((k, i) => {
    const st = stones[i]; const on = CHECKS_ON.includes(k);
    s += `<g style="animation:${P}-pu ${f1(2.6 + (i % 3) * 0.4)}s ease-in-out infinite">` + poly(c, st.pts, 'none', C.fg55, ' stroke-width="1.4" stroke-dasharray="5 6"') + '</g>';
    s += `<g class="${P}-t ${P}-s ${P}-s-${k}" opacity="${on ? 1 : 0}"><g style="animation:${P}-in .7s ease-out ${f1(0.2 + i * 0.22)}s both">` + poly(c, st.pts, STONE, C.accent, ' stroke-width="1.8"') + '</g></g>';
    if (i > 0) s += tx(c, st.at[0], st.at[1] + 9, num(c, i + 1), { size: 26, font: 'serif', fill: C.fg, anchor: 'middle' });
    css.push(`[data-t-${k}] svg .${P}-s-${k}{opacity:1;transform:translateY(0px)}[data-t-${k}] svg .${P}-y-${k}{opacity:1}[data-t-${k}] svg .${P}-n-${k}{opacity:0}`);
  });
  s += tx(c, 300, 698, num(c, 1), { size: 26, font: 'serif', fill: C.fg, anchor: 'middle' }) + tx(c, 600, 695, t.slab, { size: 16, fill: C.fg, anchor: 'middle' });
  // the sheet under the arch
  const X0 = 416; const W0 = 368; const Y0 = 330;
  s += rect(c, X0, Y0, W0, 318, { stroke: C.line2, fill: '#101010' });
  CHECKS.forEach((k, i) => {
    const y = Y0 + 29 + i * 30; const on = CHECKS_ON.includes(k);
    const label = c.rtl ? `${num(c, i + 1)} · ${t.checks[i]}` : `${i + 1} · ${t.checks[i]}`;
    s += `<g class="${P}-t ${P}-y ${P}-y-${k}" opacity="${on ? 1 : 0}">` + tick(c, X0 + 20, y - 5, C.fg70, 0.8) + tx(c, X0 + 40, y, label, { size: 16, fill: C.fg70 }) + '</g>';
    s += `<g class="${P}-t ${P}-n ${P}-n-${k}" opacity="${on ? 0 : 1}">` + text(c, X0 + 20, y, rtl ? '؟' : '?', { size: 16, fill: C.accent, anchor: 'middle', weight: 500 }) + tx(c, X0 + 40, y, label, { size: 16, fill: C.accent }) + '</g>';
  });
  // what each group of stones stands for
  const cap = (x, y, i, anchor) => lines(c, x, y, t.caps[i], 24, 3, 22, { size: 15.5, fill: C.fg70, anchor });
  s += cap(276, 540, 0, 'end') + cap(924, 540, 1, 'start') + cap(276, 262, 2, 'end') + cap(924, 262, 3, 'start') + tx(c, 600, 132, t.caps[4], { size: 15.5, fill: C.fg70, anchor: 'middle' });
  // all ten: the sheet lights
  const all = CHECKS.map((k) => `[data-t-${k}]`).join('');
  css.push(`div>svg .${P}-all{opacity:0}${all} svg .${P}-all{opacity:1}`);
  s += `<g class="${P}-t ${P}-all" opacity="0">` + rect(c, X0 - 2, Y0 - 2, W0 + 4, 322, { stroke: C.accent, sw: 2.4 }) + '</g>';
  s += footer(c, t, 764);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    preuve: { label: 'Votre projet', options: ['Site web', 'Application mobile', 'Plateforme ou SaaS', 'Logiciel interne', 'IA'], read: {
      site: "Site web : ouvrez trois sites livrés sur votre propre téléphone, puis passez en arabe ; ce que vous voyez compte plus qu'une maquette.",
      app: "Application mobile : installez une application livrée, lisez la date de la dernière mise à jour et le nom de l'éditeur sur le store.",
      plateforme: "Plateforme ou SaaS : demandez un compte d'essai de chaque côté et menez une opération jusqu'au bout, annulation comprise.",
      interne: "Logiciel interne : parlez à une personne qui s'en sert chaque jour, et demandez-lui comment s'est passée la première semaine.",
      ia: "IA : faites répondre le système à vos propres questions, dont quelques-unes sans réponse ; il doit savoir dire qu'il ne sait pas.",
    } },
    lampes: { label: 'Où avez-vous regardé ?', options: ['Un moteur de recherche', 'Une liste sourcée', 'Un annuaire', "Un client de l'agence", 'Votre téléphone'],
      facts: ['elle existe', 'elle a livré', 'ce qu’elle a livré marche encore', 'sa réaction à un problème', 'qui tient le code et les comptes'],
      none: "Tout est dans l'ombre : allumez une première lampe, celle que vous avez utilisée.", lit: 'Montré : ', hint: 'Indice seulement : ', dark: "Encore dans l'ombre : ",
      end: "L'accord avec votre projet ne s'éclaire qu'au premier rendez-vous.", sep: ', ' },
    arche: { label: "L'agence a passé", options: ['Page lue', 'Réalisation ouverte', 'Arabe, petit téléphone', 'Compte du client', 'Adresse, équipe', 'Questions posées', 'Exclusions', 'Code à mon nom', 'Essais, suite', 'Petite étape'],
      ask: ['ce que votre page ne dit pas encore', 'une réalisation à ouvrir devant vous', 'la même réalisation en arabe et sur un petit téléphone', 'à quel nom sont publiées les applications livrées', "l'adresse et les personnes qui travailleront pour vous", "ce qu'elle veut savoir de vos utilisateurs", 'ce que la proposition ne comprend pas', 'le code et les comptes à votre nom, par écrit', 'les essais, les dates et la suite après la livraison', 'une petite première étape avant le grand contrat'],
      none: "Aucune pierre posée : commencez par votre page, puis par une réalisation qui s'ouvre.", all: 'Les dix pierres sont là : rien de plus à demander sur cette liste. Elle ne remplace pas la lecture complète de la proposition.',
      head: 'Encore à demander : ', sep: ' ; ', end: '.' },
  },
  en: {
    preuve: { label: 'Your project', options: ['Website', 'Mobile app', 'Platform or SaaS', 'Internal software', 'AI'], read: {
      site: 'Website: open three delivered sites on your own phone, then switch to Arabic; what you see counts for more than a mock-up.',
      app: 'Mobile app: install a delivered app, read the date of the last update and the publisher name on the store.',
      plateforme: 'Platform or SaaS: ask for a test account on each side and carry one operation to the end, cancellation included.',
      interne: 'Internal software: speak with a person who uses it every day, and ask how the first week went.',
      ia: 'AI: have the system answer your own questions, including a few with no answer; it must be able to say that it does not know.',
    } },
    lampes: { label: 'Where did you look?', options: ['A search engine', 'A sourced list', 'A directory', 'A client of the agency', 'Your phone'],
      facts: ['it exists', 'it has delivered', 'what it delivered still works', 'how it reacts to a problem', 'who holds the code and the accounts'],
      none: 'Everything is in the dark: switch on a first lamp, the one you used.', lit: 'Shown: ', hint: 'A hint only: ', dark: 'Still in the dark: ',
      end: 'Whether it suits your project only lights up at the first meeting.', sep: ', ' },
    arche: { label: 'The agency passed', options: ['Page read', 'Delivered work opened', 'Arabic, small phone', 'Client’s account', 'Address, team', 'Questions asked', 'Exclusions', 'Code in my name', 'Testing, after', 'Small step'],
      ask: ['what your page does not say yet', 'something delivered, opened in front of you', 'the same work in Arabic and on a small phone', 'under whose name delivered apps are published', 'the address and the people who will work for you', 'what it wants to know about your users', 'what the proposal does not include', 'the code and the accounts in your name, in writing', 'testing, dates and what happens after delivery', 'a small first step before the big contract'],
      none: 'No stone in place: start with your page, then with something delivered that opens.', all: 'All ten stones are there: nothing more to ask on this list. It does not replace reading the whole proposal.',
      head: 'Still to ask: ', sep: '; ', end: '.' },
  },
  ar: {
    preuve: { label: 'مشروعك', options: ['موقع ويب', 'تطبيق هاتف', 'منصة أو ' + I('SaaS'), 'برنامج داخلي', 'ذكاء اصطناعي'], read: {
      site: 'موقع ويب: افتح ثلاثة مواقع مسلَّمة على هاتفك أنت، ثم انتقل إلى العربية؛ ما تراه أهم من أي نموذج مرسوم.',
      app: 'تطبيق هاتف: ثبّت تطبيقاً مسلَّماً، واقرأ تاريخ آخر تحديث واسم الناشر في المتجر.',
      plateforme: 'منصة أو ' + I('SaaS') + ': اطلب حساباً تجريبياً في كل طرف وأكمل عملية واحدة إلى نهايتها، بما فيها الإلغاء.',
      interne: 'برنامج داخلي: تحدّث مع شخص يستعمله كل يوم، واسأله كيف مرّ الأسبوع الأول.',
      ia: 'ذكاء اصطناعي: اجعل النظام يجيب عن أسئلتك أنت، ومنها أسئلة بلا جواب؛ يجب أن يعرف كيف يقول إنه لا يعلم.',
    } },
    lampes: { label: 'أين بحثت؟', options: ['محرك بحث', 'قائمة بمصادر', 'دليل شركات', 'زبون سابق للوكالة', 'هاتفك'],
      facts: ['أنها موجودة', 'أنها سلّمت عملاً', 'أن ما سلّمته ما زال يعمل', 'كيف تتصرف أمام مشكلة', 'من يملك الكود والحسابات'],
      none: 'كل شيء في الظل: أشعل أول مصباح، وهو المصدر الذي استعملته.', lit: 'ظهر: ', hint: 'مؤشر فقط: ', dark: 'ما زال في الظل: ',
      end: 'أما ملاءمتها لمشروعك فلا تظهر إلا في أول اجتماع.', sep: '، ' },
    arche: { label: 'اجتازت الوكالة', options: ['قرأت الصفحة', 'عمل مسلَّم يُفتح', 'العربية وهاتف صغير', 'حساب الزبون', 'العنوان والفريق', 'طرحت أسئلة', 'المستثنى مكتوب', 'الكود باسمي', 'الاختبار وما بعده', 'خطوة صغيرة'],
      ask: ['ما الذي لا تقوله صفحتك بعد', 'عمل مسلَّم يُفتح أمامك', 'العمل نفسه بالعربية وعلى هاتف صغير', 'باسم من نُشرت التطبيقات المسلَّمة', 'العنوان والأشخاص الذين سيعملون معك', 'ما الذي تريد معرفته عن مستعمليك', 'ما الذي لا يشمله العرض', 'الكود والحسابات باسمك كتابةً', 'الاختبارات والمواعيد وما بعد التسليم', 'خطوة أولى صغيرة قبل العقد الكبير'],
      none: 'لم يوضع أي حجر: ابدأ بصفحتك، ثم بعمل مسلَّم يُفتح.', all: 'الأحجار العشرة موجودة: لا شيء آخر يُطلب في هذه القائمة. وهي لا تعوّض قراءة العرض كاملاً.',
      head: 'ما زال عليك أن تطلب: ', sep: '؛ ', end: '.' },
  },
};
export function preuveControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).preuve;
  return { type: 'choice', label: k.label, options: PROJ.map((value, i) => ({ value, label: k.options[i] })), default: P_DEF, readout: (v) => k.read[v] || k.read[P_DEF] };
}
export function lampesControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).lampes;
  return { type: 'toggles', label: k.label, options: LAMPS.map((value, i) => ({ value, label: k.options[i], on: value === 'rech' || value === 'annu' })), readout: (st) => {
    if (!LAMPS.some((x) => st[x])) return k.none;
    const by = (n) => k.facts.filter((_, j) => level(st, j) === n);
    const part = (h, a) => (a.length ? h + a.join(k.sep) + '. ' : '');
    const on = LAMPS.filter((x) => st[x]).length;
    const count = { fr: `Sources allumées : ${on} sur ${LAMPS.length}. `, en: `Sources switched on: ${on} of ${LAMPS.length}. `, ar: `المصادر المضاءة: ${I(on)} من ${I(LAMPS.length)}. ` }[locale] || '';
    return count + part(k.lit, by(2)) + part(k.hint, by(1)) + part(k.dark, by(0)) + k.end;
  } };
}
export function archeControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).arche;
  return { type: 'toggles', label: k.label, options: CHECKS.map((value, i) => ({ value, label: k.options[i], on: CHECKS_ON.includes(value) })), readout: (st) => {
    const miss = k.ask.filter((_, i) => !st[CHECKS[i]]);
    if (!miss.length) return k.all;
    if (miss.length === CHECKS.length) return k.none;
    return k.head + miss.join(k.sep) + k.end;
  } };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Agence de développement · Algérie · Guide 2027', title: ['Comment choisir son agence', 'de développement en Algérie'],
      subtitle: "La meilleure agence n'existe que pour un projet précis : écrivez-le, puis vérifiez dans l'ordre",
      page: 'votre page', doors: ['site web', 'application', 'votre projet', 'logiciel', 'IA'],
    },
    preuve: {
      title: 'La preuve qui compte dépend de votre projet',
      alt: "Cinq projets, cinq preuves. Site web : un site livré, rapide sur votre téléphone, en arabe aussi. Application mobile : une application publiée, mise à jour, au nom du client. Plateforme ou SaaS : une opération complète entre deux comptes. Logiciel interne : une personne qui s'en sert chaque jour. IA : des réponses à vos propres questions, avec des « je ne sais pas ». Schéma de principe.",
      header: 'Schéma de principe · choisissez votre projet au-dessus de la figure',
      names: ['Site web', 'Application mobile', 'Plateforme ou SaaS', 'Logiciel interne', 'IA'],
      cols: ["La preuve à voir d'abord", 'À faire vous-même', 'Ne prouve rien seul'],
      sheets: [
        ["Un site livré, en ligne aujourd'hui, rapide sur un téléphone ordinaire, en arabe comme en français.", 'Ouvrir trois sites livrés sur votre téléphone, hors wifi, puis passer en arabe.', "Une maquette, une capture d'écran, une page d'accueil vue sur grand écran."],
        ["Une application publiée, mise à jour récemment, au nom de l'entreprise cliente.", "L'installer, lire la date de mise à jour, le nom de l'éditeur et les avis les plus bas.", 'Un nombre de téléchargements annoncé en réunion.'],
        ["Une opération menée jusqu'au bout entre deux comptes : celui qui demande, celui qui répond.", "Obtenir un compte d'essai de chaque côté : commander, confirmer, annuler.", 'Une belle page publique, sans compte pour entrer.'],
        ["Une personne qui s'en sert chaque jour et dit ce qui a changé dans son travail.", 'Lui parler sans intermédiaire : la première semaine, la première erreur, la correction.', 'Une liste de modules et de fonctions.'],
        ["Des réponses justes à vos questions, sur vos documents, et des « je ne sais pas » quand il le faut.", 'Préparer vos vraies questions, dont quelques-unes sans réponse, et les poser.', 'Une démonstration où la personne qui présente choisit les questions.'],
      ],
      line1: "Une même agence peut convenir à l'un de ces projets et pas à un autre : regardez la preuve du vôtre.", note: 'Schéma de principe · aucune agence réelle représentée.',
    },
    lampes: {
      title: 'Ce que chaque source éclaire, et ce qui reste dans le noir',
      alt: "Cinq sources et six faits. Un moteur de recherche montre que l'agence existe. Une liste sourcée montre qu'elle existe et qu'elle a livré. Un annuaire montre qu'elle existe et donne un indice sur ce qu'elle a livré et sur sa réaction à un problème. Un client de l'agence montre ce qu'elle a livré, si cela marche encore, sa réaction à un problème et qui tient le code et les comptes. Votre téléphone montre ce qui est livré et si cela marche, et donne un indice sur les comptes. Aucune source ne montre si elle convient à votre projet. Schéma de principe.",
      header: 'Schéma de principe · allumez les lampes que vous avez utilisées',
      lamps: ['Un moteur de recherche', 'Une liste sourcée', 'Un annuaire', "Un client de l'agence", 'Votre téléphone'],
      facts: ['Elle existe et on peut la joindre', 'Elle a livré quelque chose', "Ce qu'elle a livré marche encore", 'Comment elle réagit à un problème', 'Qui tient le code et les comptes', 'Elle convient à votre projet'],
      never: "Aucune lampe n'éclaire le dernier point : seul le premier rendez-vous le fait.", legend: ['montré', 'indice seulement'],
      line1: 'Une source montre une partie. Croisez-en au moins deux avant de prendre rendez-vous.', note: 'Schéma de principe · aucune source notée.',
    },
    arche: {
      title: 'Dix vérifications, dix pierres',
      alt: "Une arche de dix pierres. Seuil : votre page lue et commentée. Pilier gauche : une réalisation s'ouvre, elle marche en arabe et sur un petit téléphone. Pilier droit : l'application livrée est au nom du client, l'adresse et l'équipe sont visibles. Arc : des questions sur vos utilisateurs, les exclusions écrites, le code et les comptes à votre nom, les essais, les dates et la suite. Clé de voûte : une petite étape avant le grand contrat. Une pierre manquante devient une question à poser. Exemple construit.",
      header: "Exemple construit · cochez ce que l'agence a déjà passé, les vides sont vos questions",
      slab: 'Ce que vous apportez : votre projet sur une page', caps: ['Ce que vous ouvrez vous-même', 'Ce que vous lisez sans rien demander', "Ce qu'elle demande, ce qu'elle exclut", "Ce qu'elle met par écrit", "Ce qu'elle propose d'abord"],
      checks: ['Elle a lu et commenté ma page', "Une réalisation s'ouvre aujourd'hui", 'En arabe, sur un petit téléphone', 'Application au nom du client', 'Adresse et équipe visibles', 'Des questions sur mes utilisateurs', 'Les exclusions sont écrites', 'Code et comptes à mon nom', 'Essais, dates et suite décrits', "Une petite étape d'abord"],
      line1: "Ce n'est pas une note : une pierre manquante est une question à poser, pas une condamnation.", note: 'Exemple construit · agence fictive.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Development agency · Algeria · 2027 guide', title: ['How to choose a development', 'agency in Algeria'],
      subtitle: 'The best agency only exists for a given project: write it down, then check in the right order',
      page: 'your page', doors: ['website', 'app', 'your project', 'software', 'AI'],
    },
    preuve: {
      title: 'The proof that counts depends on your project',
      alt: 'Five projects, five proofs. Website: a delivered site, fast on your phone, in Arabic too. Mobile app: a published app, updated, in the client’s name. Platform or SaaS: a complete operation between two accounts. Internal software: a person who uses it every day. AI: answers to your own questions, with some “I don’t know”. Principle diagram.',
      header: 'Principle diagram · choose your project above the figure',
      names: ['Website', 'Mobile app', 'Platform or SaaS', 'Internal software', 'AI'],
      cols: ['The proof to see first', 'Do it yourself', 'Proves nothing alone'],
      sheets: [
        ['A delivered site, online today, fast on an ordinary phone, in Arabic as well as in French.', 'Open three delivered sites on your phone, off wifi, then switch to Arabic.', 'A mock-up, a screenshot, a home page seen on a large screen.'],
        ['A published app, updated recently, in the name of the client company.', 'Install it, read the update date, the publisher name and the lowest reviews.', 'A number of downloads announced in a meeting.'],
        ['One operation carried to the end between two accounts: the one who asks, the one who answers.', 'Get a test account on each side: order, confirm, cancel.', 'A fine public page, with no account to get in.'],
        ['A person who uses it every day and says what changed in their work.', 'Speak to them directly: the first week, the first error, the correction.', 'A list of modules and features.'],
        ['Right answers to your questions, on your documents, and “I don’t know” when that is the truth.', 'Prepare your real questions, a few of them with no answer, and ask them.', 'A demonstration where the presenter chooses the questions.'],
      ],
      line1: 'One agency may suit one of these projects and not another: look at the proof for yours.', note: 'Principle diagram · no real agency is represented.',
    },
    lampes: {
      title: 'What each source lights up, and what stays dark',
      alt: 'Five sources and six facts. A search engine shows that the agency exists. A sourced list shows that it exists and has delivered. A directory shows that it exists and gives a hint about what it delivered and how it reacts to a problem. A client of the agency shows what it delivered, whether that still works, how it reacts to a problem and who holds the code and the accounts. Your phone shows what is delivered and whether it works, and gives a hint about the accounts. No source shows whether it suits your project. Principle diagram.',
      header: 'Principle diagram · switch on the lamps you have used',
      lamps: ['A search engine', 'A sourced list', 'A directory', 'A client of the agency', 'Your phone'],
      facts: ['It exists and can be reached', 'It has delivered something', 'What it delivered still works', 'How it reacts to a problem', 'Who holds the code and accounts', 'It suits your project'],
      never: 'No lamp lights the last point: only the first meeting does.', legend: ['shown', 'a hint only'],
      line1: 'One source shows one part. Cross at least two before you book a meeting.', note: 'Principle diagram · no source is scored.',
    },
    arche: {
      title: 'Ten checks, ten stones',
      alt: 'An arch of ten stones. Threshold: your page read and commented. Left pillar: something delivered opens, it works in Arabic and on a small phone. Right pillar: the delivered app is in the client’s name, the address and the team are visible. Arch: questions about your users, exclusions in writing, code and accounts in your name, testing, dates and what comes after. Keystone: a small step before the big contract. A missing stone becomes a question to ask. Constructed example.',
      header: 'Constructed example · tick what the agency has already passed, the gaps are your questions',
      slab: 'What you bring: your project on one page', caps: ['What you open yourself', 'What you read without asking', 'What it asks, what it excludes', 'What it puts in writing', 'What it proposes first'],
      checks: ['It read my page and commented', 'Something delivered opens today', 'In Arabic, on a small phone', 'App in the client’s name', 'Address and team are visible', 'It asks about my users', 'Exclusions are in writing', 'Code and accounts in my name', 'Testing, dates, after: described', 'A small step comes first'],
      line1: 'This is not a score: a missing stone is a question to ask, not a verdict.', note: 'Constructed example · fictitious agency.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'وكالة تطوير · الجزائر · دليل ' + I('2027'), title: ['كيف تختار وكالة تطوير', 'في الجزائر'],
      subtitle: 'أفضل وكالة لا توجد إلا لمشروع محدد: اكتبه، ثم تحقّق بالترتيب',
      page: 'صفحتك', doors: ['موقع ويب', 'تطبيق', 'مشروعك', 'برنامج', 'ذكاء اصطناعي'],
    },
    preuve: {
      title: 'الدليل المهم يتوقف على مشروعك',
      alt: 'خمسة مشاريع وخمسة أدلة. موقع ويب: موقع مسلَّم سريع على هاتفك وبالعربية أيضاً. تطبيق هاتف: تطبيق منشور ومحدَّث وباسم الزبون. منصة أو SaaS: عملية كاملة بين حسابين. برنامج داخلي: شخص يستعمله كل يوم. ذكاء اصطناعي: أجوبة عن أسئلتك أنت، ومنها «لا أعلم». مخطط مبدئي.',
      header: 'مخطط مبدئي · اختر مشروعك فوق الشكل',
      names: ['موقع ويب', 'تطبيق هاتف', 'منصة أو ' + I('SaaS'), 'برنامج داخلي', 'ذكاء اصطناعي'],
      cols: ['الدليل الذي تراه أولاً', 'افعل ذلك بنفسك', 'لا يثبت شيئاً وحده'],
      sheets: [
        ['موقع مسلَّم ومفتوح اليوم، سريع على هاتف عادي، بالعربية كما بالفرنسية.', 'افتح ثلاثة مواقع مسلَّمة على هاتفك دون واي فاي، ثم انتقل إلى العربية.', 'نموذج مرسوم، أو صورة شاشة، أو صفحة رئيسية على شاشة كبيرة.'],
        ['تطبيق منشور، حُدِّث حديثاً، باسم المؤسسة الزبونة.', 'ثبّته، واقرأ تاريخ التحديث واسم الناشر وأدنى التقييمات.', 'عدد تنزيلات يُذكر في اجتماع.'],
        ['عملية واحدة تُنجز إلى نهايتها بين حسابين: من يطلب ومن يجيب.', 'خذ حساباً تجريبياً في كل طرف: اطلب، وأكّد، وألغِ.', 'صفحة عامة جميلة دون حساب للدخول.'],
        ['شخص يستعمله كل يوم ويقول ما الذي تغيّر في عمله.', 'تحدّث معه مباشرة: الأسبوع الأول، وأول خطأ، وكيف صُحّح.', 'قائمة وحدات ووظائف.'],
        ['أجوبة صحيحة عن أسئلتك، من وثائقك، و«لا أعلم» حين يكون ذلك هو الجواب.', 'حضّر أسئلتك الحقيقية، ومنها أسئلة بلا جواب، واطرحها.', 'عرض يختار فيه المقدِّم الأسئلة.'],
      ],
      line1: 'قد تناسب الوكالة نفسها واحداً من هذه المشاريع ولا تناسب غيره: انظر إلى دليل مشروعك.', note: 'مخطط مبدئي · لا يمثّل أي وكالة حقيقية.',
    },
    lampes: {
      title: 'ما الذي يضيئه كل مصدر، وما الذي يبقى في الظل',
      alt: 'خمسة مصادر وستة أمور. محرك البحث يُظهر أن الوكالة موجودة. القائمة بمصادر تُظهر أنها موجودة وأنها سلّمت عملاً. دليل الشركات يُظهر أنها موجودة ويعطي مؤشراً على ما سلّمته وعلى تصرفها أمام مشكلة. الزبون السابق للوكالة يُظهر ما سُلِّم، وهل ما زال يعمل، وكيف تتصرف أمام مشكلة، ومن يملك الكود والحسابات. هاتفك يُظهر ما سُلِّم وهل يعمل، ويعطي مؤشراً على الحسابات. ولا مصدر يُظهر هل تناسب مشروعك. مخطط مبدئي.',
      header: 'مخطط مبدئي · أشعل المصابيح التي استعملتها',
      lamps: ['محرك بحث', 'قائمة بمصادر', 'دليل شركات', 'زبون سابق للوكالة', 'هاتفك'],
      facts: ['موجودة ويمكن الاتصال بها', 'سلّمت عملاً من قبل', 'ما سلّمته ما زال يعمل', 'كيف تتصرف أمام مشكلة', 'من يملك الكود والحسابات', 'تناسب مشروعك'],
      never: 'لا مصباح يضيء النقطة الأخيرة: أول اجتماع وحده يفعل.', legend: ['ظاهر', 'مؤشر فقط'],
      line1: 'كل مصدر يُظهر جزءاً. قاطع مصدرين على الأقل قبل أن تحدد موعداً.', note: 'مخطط مبدئي · لا تنقيط لأي مصدر.',
    },
    arche: {
      title: 'عشر نقاط تحقّق، عشرة أحجار',
      alt: 'قوس من عشرة أحجار. العتبة: صفحتك قُرئت وعُلِّق عليها. الدعامة الأولى: عمل مسلَّم يُفتح، ويعمل بالعربية وعلى هاتف صغير. الدعامة الثانية: التطبيق المسلَّم باسم الزبون، والعنوان والفريق ظاهران. القوس: أسئلة عن مستعمليك، والمستثنى مكتوب، والكود والحسابات باسمك، والاختبارات والمواعيد وما بعد التسليم. حجر المفتاح: خطوة صغيرة قبل العقد الكبير. الحجر الناقص سؤال تطرحه. مثال افتراضي.',
      header: 'مثال افتراضي · علّم على ما اجتازته الوكالة، والفراغات هي أسئلتك',
      slab: 'ما تحضره أنت: مشروعك في صفحة واحدة', caps: ['ما تفتحه بنفسك', 'ما تقرؤه دون أن تسأل', 'ما تسأل عنه وما تستثنيه', 'ما تكتبه', 'ما تقترحه أولاً'],
      checks: ['قرأت صفحتي وعلّقت عليها', 'عمل مسلَّم يُفتح اليوم', 'بالعربية وعلى هاتف صغير', 'التطبيق باسم الزبون', 'العنوان والفريق ظاهران', 'تسأل عن مستعملي البرنامج', 'المستثنى مكتوب', 'الكود والحسابات باسمي', 'الاختبار والمواعيد وما بعدها', 'خطوة صغيرة أولاً'],
      line1: 'هذا ليس تنقيطاً: الحجر الناقص سؤال تطرحه، لا حكم.', note: 'مثال افتراضي · وكالة خيالية.',
    },
  },
};
