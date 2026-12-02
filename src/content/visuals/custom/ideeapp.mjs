// Bespoke animated figures for the 2027 post "idée d'application" (sixteen problems, ten-day test).
// Night is the material here: blue dusk, amber light. An idea is a lamp; it is lit or it is not.
//  coverArt(): the cover; sixteen doors light up one after another and feed a bulb whose filament is a
//              row of tally strokes (a loss that repeats).
//  circuit():  reader-driven toggles (data-t-*): five knife switches in series on one wire. Each condition
//              ticked closes its switch; the current runs down to the first open one; the bulb lights only
//              when the five are closed (products of CSS variables).
//  rue():      reader-driven choice (data-choice): a street of eight buildings, two problems in each. The
//              chosen building lights up, a walker with a lantern moves to it, two cards give the loss, the
//              first version and who pays. Constructed scenes.
//  essai():    reader-driven range (data-v, 0 to 10): a ten-day test. Weights land on a balance (what holds
//              back, what counts), compliments are bubbles that weigh nothing; the needle moves between
//              stop, change and build. Constructed example.
// Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the SVG is inside the
// page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const NIGHT = '#0e1626';
const DUSK = '#1b2a44';
const BLUE = '#8fb0dc';
const STEEL = '#5b708f';
const CORAL = '#e58a6a';
const GLOW = 'rgba(242,181,68,0.18)';
const INK = '#1a1206';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 17, fill: C.fg }) + tx(c, 80, y + 27, t.note, { size: 14, font: 'mono', fill: C.fg55 });
const poly = (c, pts, fill, stroke, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}"${extra}/>`;
const path = (c, pts, color, sw = 1.6, extra = '') => `<polyline points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;
// a bulb is symmetrical: physical coordinates
const glass = (cx, cy, r, stroke, sw, fill) => `<path d="M ${f1(cx - 0.4 * r)} ${f1(cy + 1.3 * r)} C ${f1(cx - 0.4 * r)} ${f1(cy + 0.85 * r)} ${f1(cx - r)} ${f1(cy + 0.75 * r)} ${f1(cx - r)} ${f1(cy)} A ${r} ${r} 0 0 1 ${f1(cx + r)} ${f1(cy)} C ${f1(cx + r)} ${f1(cy + 0.75 * r)} ${f1(cx + 0.4 * r)} ${f1(cy + 0.85 * r)} ${f1(cx + 0.4 * r)} ${f1(cy + 1.3 * r)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const socket = (c, x, y, w, col) => [0, 1, 2].map((k) => rect(c, x - w / 2 + k * 4, y + k * 14, w - k * 8, 11, { fill: col, stroke: 'none', r: 5 })).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'iac'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 172 + i * 66, l, { size: 56, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 286, t.subtitle, 104, 1, 25, { size: 17, fill: C.fg55 });
  css.push(`@keyframes ${P}-d{0%,4%{opacity:0}6%,90%{opacity:1}97%,100%{opacity:0}}@keyframes ${P}-f{to{stroke-dashoffset:-24}}@keyframes ${P}-g{0%,40%{opacity:.25}70%,92%{opacity:1}100%{opacity:.25}}`);
  // the wire: both rows of doors stand on it
  const main = [[90, 452], [806, 452], [806, 618], [955, 618], [955, 588]];
  s += path(c, main, STEEL, 2) + path(c, [[90, 590], [806, 590]], STEEL, 2);
  s += `<g style="animation:${P}-f 1.4s linear infinite">` + path(c, main, C.accent, 3, ` stroke-dasharray="6 18" style="animation:${P}-f 1.4s linear infinite"`) + path(c, [[90, 590], [806, 590]], C.accent, 3, ` stroke-dasharray="6 18" style="animation:${P}-f 1.4s linear infinite"`) + '</g>';
  // sixteen doors
  for (let k = 0; k < 16; k += 1) {
    const x = 90 + (k % 8) * 84; const y = 344 + Math.floor(k / 8) * 138;
    s += rect(c, x, y, 60, 104, { stroke: STEEL, sw: 1.6, fill: NIGHT, r: 3 }) + circle(c, x + 48, y + 56, 3, { fill: STEEL }) + rect(c, x + 12, y + 12, 36, 28, { stroke: STEEL, sw: 1.2 });
    s += `<g style="animation:${P}-d 16s linear ${f1(k * 0.6)}s infinite" opacity="${k < 11 ? 1 : 0}">` + rect(c, x, y, 60, 104, { stroke: C.accent, sw: 2, fill: '#2a2110', r: 3 }) + rect(c, x + 12, y + 12, 36, 28, { stroke: C.accent, fill: C.accent }) + circle(c, x + 48, y + 56, 3.4, { fill: C.accent }) + tx(c, x + 28, y + 84, num(c, k + 1), { size: 18, font: 'mono', fill: C.accent, anchor: 'middle' }) + '</g>';
  }
  // the bulb, its filament is a tally
  const bx = 955; const px = c.X(bx);
  s += `<g style="animation:${P}-g 8s ease-in-out infinite" opacity="0.9"><circle cx="${f1(px)}" cy="424" r="112" fill="${GLOW}"/></g>` + glass(px, 424, 94, C.accent, 3, 'rgba(242,181,68,0.10)') + socket(c, bx, 548, 78, C.fg70);
  [0, 1, 2, 3].forEach((k) => { s += `<line x1="${f1(px - 39 + k * 26)}" y1="384" x2="${f1(px - 39 + k * 26)}" y2="456" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>`; });
  s += `<line x1="${f1(px - 58)}" y1="444" x2="${f1(px + 58)}" y2="396" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>`;
  s += text(c, 80, 648, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. five switches, one lamp ────────────────────────────────────────────
export const CONDS = ['semaine', 'payeur', 'dix', 'une', 'reseau'];
export const CONDS_ON = ['semaine', 'payeur', 'reseau'];

export function circuit(t, rtl, st = CONDS_ON) {
  const c = ctx(rtl); const P = 'iaw'; const css = []; const H = 846; const WX = 140; const sg = rtl ? -1 : 1;
  const on = (k) => st.includes(k);
  const V = (i) => `var(--${P}-${CONDS[i]},0)`;
  const prod = (n) => (n ? CONDS.slice(0, n).map((_, i) => V(i)).join(' * ') : '1');
  const lit = (n) => CONDS.slice(0, n).every(on);
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .4s ease,transform .5s cubic-bezier(.3,.8,.3,1)}@keyframes ${P}-f{to{stroke-dashoffset:-24}}@keyframes ${P}-ray{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-sp{0%,100%{opacity:.1}12%,20%{opacity:1}30%{opacity:.2}}`);
  for (let n = 1; n <= 5; n += 1) css.push(`div>svg .${P}-p${n}{opacity:calc(${prod(n)})}div>svg .${P}-n${n}{opacity:calc(1 - ${prod(n)})}`);
  const RY = (i) => 196 + i * 104;
  // a stretch of wire and its live copy, visible when the first n switches are closed
  const live = (n, pts) => path(c, pts, STEEL, 4) + `<g class="${P}-t${n ? ` ${P}-p${n}` : ''}" opacity="${lit(n) ? 1 : 0}">` + path(c, pts, C.accent, 5) + path(c, pts, '#fff6df', 4, ` stroke-dasharray="4 20" style="animation:${P}-f .9s linear infinite"`) + '</g>';
  // battery
  s += live(5, [[1004, 622], [1004, 664], [1120, 664], [1120, 146], [200, 146]]);
  s += rect(c, 100, 122, 88, 48, { fill: DUSK, stroke: BLUE, sw: 2, r: 8 }) + rect(c, 188, 134, 10, 24, { fill: BLUE, stroke: 'none', r: 3 }) + tx(c, 144, 152, t.battery[0], { size: 17, fill: C.fg, anchor: 'middle', weight: 500 }) + tx(c, 214, 181, t.battery[1], { size: 17, fill: BLUE });
  s += live(0, [[WX, 170], [WX, RY(0) + 22]]);
  CONDS.forEach((k, i) => {
    const y = RY(i); const top = y + 22; const bot = y + 70; const hx = c.X(WX);
    css.push(`[data-t-${k}] svg{--${P}-${k}:1}div>svg .${P}-on-${k}{opacity:${V(i)}}div>svg .${P}-off-${k}{opacity:calc(1 - ${V(i)})}div>svg .${P}-lv-${k}{transform:rotate(calc((1 - ${V(i)}) * ${-44 * sg}deg));transform-origin:${f1(hx)}px ${bot}px}`);
    s += i < 4 ? live(i + 1, [[WX, bot], [WX, RY(i + 1) + 22]]) : live(5, [[WX, bot], [WX, 722], [956, 722], [956, 622]]);
    // a spark at an open switch
    s += `<g class="${P}-t ${P}-off-${k}" opacity="${on(k) ? 0 : 1}"><g style="animation:${P}-sp 1.8s linear ${f1(i * 0.2)}s infinite">` + [[20, -6], [18, 8], [10, -16]].map(([dx, dy]) => seg(c, WX + dx * 0.5, top + dy * 0.5, WX + dx, top + dy, CORAL, '', 2.4)).join('') + '</g></g>';
    // the lever opens away from the text
    s += `<g class="${P}-t ${P}-lv-${k}"${on(k) ? '' : ` transform="rotate(${-44 * sg} ${f1(hx)} ${bot})"`}>` + seg(c, WX, bot, WX, top, C.fg, '', 7) + circle(c, WX, top + 4, 8, { fill: C.fg }) + '</g>' + circle(c, WX, bot, 9, { fill: NIGHT, stroke: C.fg70, sw: 2.4 }) + circle(c, WX, top - 5, 5, { fill: C.fg70 });
    // the condition
    s += rect(c, 214, y + 4, 560, 88, { stroke: 'none', fill: NIGHT, r: 6 });
    s += `<g class="${P}-t ${P}-on-${k}" opacity="${on(k) ? 1 : 0}">` + rect(c, 214, y + 4, 560, 88, { stroke: C.accent, sw: 1.8, fill: GLOW, r: 6 }) + tx(c, 234, y + 75, t.yes[i], { size: 18.5, fill: '#f6dfae' }) + '</g>';
    s += `<g class="${P}-t ${P}-off-${k}" opacity="${on(k) ? 0 : 1}">` + rect(c, 214, y + 4, 560, 88, { stroke: STEEL, dash: '5 6', r: 6 }) + tx(c, 234, y + 75, t.no[i], { size: 18.5, fill: CORAL }) + '</g>';
    s += tx(c, 234, y + 42, t.conds[i], { size: 22, fill: C.fg, weight: 400 });
  });
  // the lamp
  const bx = 980; const px = c.X(bx); const by = 402;
  const fil = (col) => `<path d="M ${f1(px - 18)} ${by + 120} L ${f1(px - 36)} ${by + 20} l 12 -22 l 12 22 l 12 -22 l 12 22 l 12 -22 l 12 22 L ${f1(px + 18)} ${by + 120}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<g class="${P}-t ${P}-n5" opacity="${lit(5) ? 0 : 1}">` + glass(px, by, 108, STEEL, 3, NIGHT) + fil(STEEL) + '</g>';
  s += `<g class="${P}-t ${P}-p5" opacity="${lit(5) ? 1 : 0}"><circle cx="${f1(px)}" cy="${by}" r="128" fill="${GLOW}"/>`;
  for (let k = 0; k < 9; k += 1) { const a = Math.PI * (1.12 + (k * 0.76) / 8); s += `<line x1="${f1(px + Math.cos(a) * 118)}" y1="${f1(by + Math.sin(a) * 118)}" x2="${f1(px + Math.cos(a) * 136)}" y2="${f1(by + Math.sin(a) * 136)}" stroke="${C.accent}" stroke-width="3.4" stroke-linecap="round" style="animation:${P}-ray 2s ease-in-out ${f1((k % 3) * 0.3)}s infinite"/>`; }
  s += glass(px, by, 108, C.accent, 3.4, 'rgba(242,181,68,0.45)') + fil('#fff3d6') + '</g>' + socket(c, bx, by + 144, 90, '#9fb0c8') + rect(c, bx - 34, by + 188, 68, 34, { fill: DUSK, stroke: STEEL, r: 6 });
  t.verdict.forEach((v, m) => {
    s += `<g class="${P}-t ${P}-${m ? 'p' : 'n'}5" opacity="${(m === 1) === lit(5) ? 1 : 0}">` + v.map((l, k) => tx(c, bx - 20, 196 + k * 29, l, { size: 22, font: 'serif', fill: m ? C.accent : BLUE, anchor: 'middle' })).join('') + '</g>';
  });
  s += footer(c, t, 788);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the street of sixteen doors ────────────────────────────────────────
export const GROUPS = ['commerce', 'chantier', 'sante', 'ferme', 'route', 'immeuble', 'usine', 'diaspora'];
const G_DEF = 'commerce';

export function rue(t, rtl, st = G_DEF) {
  const c = ctx(rtl); const P = 'iar'; const css = []; const H = 998; const G = 396; const sg = rtl ? -1 : 1;
  const BX = (i) => 82 + i * 131;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease,transform .9s cubic-bezier(.4,.1,.2,1)}div>svg .${P}-l{opacity:0}@keyframes ${P}-tw{0%,100%{opacity:.2}50%{opacity:.9}}@keyframes ${P}-sw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-up{0%{transform:translateY(0px);opacity:.8}100%{transform:translateY(-34px);opacity:0}}@keyframes ${P}-sl{0%,100%{transform:translateX(0px)}50%{transform:translateX(${8 * sg}px)}}@keyframes ${P}-fl{0%{transform:translateX(${-8 * sg}px)}100%{transform:translateX(${14 * sg}px)}}`);
  // sky
  s += rect(c, 80, 122, 1040, G - 122, { fill: NIGHT, stroke: 'none', r: 10 });
  [[118, 150], [262, 138], [430, 166], [560, 140], [690, 158], [820, 136], [1080, 150], [350, 148], [940, 168]].forEach(([x, y], k) => { s += `<g style="animation:${P}-tw ${f1(2.4 + (k % 4) * 0.5)}s ease-in-out ${f1(k * 0.3)}s infinite">` + circle(c, x, y, 1.8, { fill: BLUE }) + '</g>'; });
  // the eight buildings; col = outline, fi = walls, w = windows, L = lit (moving) copy
  const win = (x, y, w, h, col, f) => rect(c, x, y, w, h, { stroke: col, sw: 1.4, fill: f });
  const mv = (L, name, d, inner) => (L ? `<g style="animation:${P}-${name} ${d}s ease-in-out infinite${name === 'fl' ? ' alternate' : ''}">${inner}</g>` : inner);
  const B = [
    (x, col, fi, w, L) => rect(c, x + 8, 300, 102, 96, { stroke: col, sw: 2, fill: fi }) + [0, 1, 2, 3, 4].map((k) => poly(c, [[x + 4 + k * 22, 300], [x + 26 + k * 22, 300], [x + 24 + k * 22, 322], [x + 2 + k * 22, 322]], k % 2 ? fi : w, col, ' stroke-width="1.2"')).join('') + win(x + 18, 334, 44, 36, col, w) + win(x + 74, 334, 26, 62, col, fi) + mv(L, 'sl', 3, [0, 1].map((k) => rect(c, x + 14 + k * 24, 378, 20, 18, { stroke: col, sw: 1.4, fill: fi })).join('')),
    (x, col, fi, w, L) => [0, 1, 2].map((k) => seg(c, x + 14 + k * 40, 222, x + 14 + k * 40, G, col, '', 2.4)).join('') + [0, 1, 2, 3].map((k) => seg(c, x + 8, 236 + k * 44, x + 100, 236 + k * 44, col, '', 2)).join('') + seg(c, x + 14, 280, x + 54, 324, col, '', 1.2) + seg(c, x + 54, 324, x + 94, 368, col, '', 1.2) + rect(c, x + 16, 326, 36, 40, { fill: w, stroke: 'none' }) + rect(c, x + 56, 282, 36, 40, { fill: fi, stroke: 'none' }) + seg(c, x + 4, 184, x + 112, 184, col, '', 2) + mv(L, 'sl', 3.4, seg(c, x + 88, 184, x + 88, 214, col, '', 1.4) + rect(c, x + 80, 214, 16, 11, { stroke: col, fill: w })) + seg(c, x + 34, 184, x + 34, 222, col, '', 2.4),
    (x, col, fi, w, L) => rect(c, x + 6, 286, 106, 110, { stroke: col, sw: 2, fill: fi }) + poly(c, [[x + 2, 286], [x + 59, 244], [x + 116, 286]], fi, col, ' stroke-width="2"') + circle(c, x + 59, 270, 10, { stroke: col, sw: 1.8, fill: w }) + [0, 1, 2].map((k) => win(x + 16 + k * 34, 300, 20, 26, col, w)).join('') + win(x + 16, 346, 20, 26, col, w) + win(x + 84, 346, 20, 26, col, w) + win(x + 46, 342, 26, 54, col, fi) + seg(c, x + 59, 244, x + 59, 206, col, '', 2) + mv(L, 'sl', 2.6, poly(c, [[x + 60, 206], [x + 86, 213], [x + 60, 224]], w, col)),
    (x, col, fi, w, L) => rect(c, x + 4, 290, 62, 106, { stroke: col, sw: 2, fill: fi }) + poly(c, [[x, 292], [x + 18, 262], [x + 52, 262], [x + 70, 292]], fi, col, ' stroke-width="2"') + win(x + 20, 338, 30, 58, col, w) + seg(c, x + 20, 338, x + 50, 396, col, '', 1.2) + rect(c, x + 76, 246, 34, 150, { stroke: col, sw: 2, fill: fi, r: 14 }) + [0, 1, 2].map((k) => seg(c, x + 76, 290 + k * 32, x + 110, 290 + k * 32, col, '', 1.2)).join('') + mv(L, 'sl', 3, [0, 1].map((k) => rect(c, x + 56 + k * 22, 378, 20, 18, { stroke: col, sw: 1.4, fill: w })).join('')),
    (x, col, fi, w, L) => rect(c, x + 2, 306, 74, 90, { stroke: col, sw: 2, fill: fi }) + win(x + 14, 336, 50, 60, col, w) + [0, 1, 2].map((k) => seg(c, x + 14, 350 + k * 14, x + 64, 350 + k * 14, col, '', 1.2)).join('') + mv(L, 'sl', 2.4, rect(c, x + 50, 340, 34, 42, { stroke: col, sw: 1.8, fill: fi }) + poly(c, [[x + 84, 354], [x + 98, 354], [x + 107, 368], [x + 107, 382], [x + 84, 382]], w, col, ' stroke-width="1.8"') + circle(c, x + 62, 386, 8, { stroke: col, sw: 2, fill: NIGHT }) + circle(c, x + 95, 386, 8, { stroke: col, sw: 2, fill: NIGHT })),
    (x, col, fi, w, L) => { let g = rect(c, x + 14, 176, 88, 220, { stroke: col, sw: 2, fill: fi }); for (let r = 0; r < 5; r += 1) for (let k = 0; k < 3; k += 1) g += win(x + 24 + k * 26, 190 + r * 34, 16, 20, col, L ? 'none' : w) + (L ? `<g style="animation:${P}-tw ${f1(2.6 + ((r * 3 + k) % 4) * 0.6)}s ease-in-out ${f1((r + k) * 0.3)}s infinite">${win(x + 24 + k * 26, 190 + r * 34, 16, 20, col, w)}</g>` : ''); return g + win(x + 46, 362, 24, 34, col, w); },
    (x, col, fi, w, L) => poly(c, [[x + 4, 396], [x + 4, 312], [x + 34, 286], [x + 34, 312], [x + 64, 286], [x + 64, 312], [x + 92, 288], [x + 92, 396]], fi, col, ' stroke-width="2"') + rect(c, x + 94, 226, 18, 170, { stroke: col, sw: 2, fill: fi }) + [0, 1, 2].map((k) => win(x + 14 + k * 26, 332, 16, 22, col, w)).join('') + win(x + 34, 366, 30, 30, col, w) + [0, 1].map((k) => { const g = circle(c, x + 103 - k * 5, 214 - k * 16, 8 + k * 3, { stroke: col, sw: 1.4 }); return L ? `<g style="animation:${P}-up 2.8s linear ${f1(k * 1.4)}s infinite">${g}</g>` : g; }).join(''),
    (x, col, fi, w, L) => rect(c, x + 14, 310, 90, 86, { stroke: col, sw: 2, fill: fi }) + poly(c, [[x + 6, 312], [x + 59, 270], [x + 112, 312]], fi, col, ' stroke-width="2"') + win(x + 26, 328, 24, 24, col, w) + seg(c, x + 26, 336, x + 50, 336, col, '', 1.2) + seg(c, x + 26, 344, x + 50, 344, col, '', 1.2) + win(x + 68, 328, 24, 24, col, w) + win(x + 46, 362, 26, 34, col, fi) + circle(c, x + 66, 380, 2.4, { fill: col }) + mv(L, 'fl', 3.2, path(c, [[x + 14, 216], [x + 44, 207]], col, 1.4, ' stroke-dasharray="3 6"') + poly(c, [[x + 48, 204], [x + 90, 190], [x + 82, 200], [x + 64, 206], [x + 68, 220], [x + 60, 216], [x + 56, 206]], w, col, ' stroke-width="1.4"')),
  ];
  GROUPS.forEach((k, i) => {
    css.push(`[data-choice="${k}"] svg .${P}-l-${k}{opacity:1}[data-choice="${k}"] svg .${P}-walk{transform:translateX(${f1((BX(i) + 59) * sg)}px)}`);
    s += B[i](BX(i), STEEL, '#131d31', DUSK, false);
    s += `<g class="${P}-t ${P}-l ${P}-l-${k}" opacity="${k === st ? 1 : 0}">` + rect(c, BX(i) - 4, 126, 126, G - 126, { fill: '#1e2030', stroke: 'none', r: 8 }) + B[i](BX(i), C.accent, '#2a2110', C.accent, true) + '</g>';
  });
  // pavement, walker, names
  s += rect(c, 80, G, 1040, 70, { fill: '#171c26', stroke: 'none' }) + seg(c, 80, G, 1120, G, BLUE, '', 2) + seg(c, 100, G + 35, 1100, G + 35, STEEL, '14 18', 1.4);
  const gi = GROUPS.indexOf(st); const ox = rtl ? 1200 : 0;
  s += `<g transform="translate(${ox} 0)"><g class="${P}-t ${P}-walk" transform="translate(${f1((BX(gi) + 59) * sg)} 0)">` + `<circle cx="0" cy="${G + 12}" r="8" fill="${C.fg}"/><path d="M 0 ${G + 20} V ${G + 44} M -9 ${G + 62} L 0 ${G + 44} L 9 ${G + 62} M 0 ${G + 27} L ${22 * sg} ${G + 33}" fill="none" stroke="${C.fg}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><g style="animation:${P}-sw 2.2s ease-in-out infinite;transform-origin:${22 * sg}px ${G + 33}px"><circle cx="${22 * sg}" cy="${G + 45}" r="18" fill="${GLOW}"/><rect x="${22 * sg - 6}" y="${G + 36}" width="12" height="17" rx="3" fill="${C.accent}"/></g></g></g>`;
  GROUPS.forEach((k, i) => {
    s += tx(c, BX(i) + 59, G + 98, t.names[i], { size: 17.5, fill: C.fg70, anchor: 'middle' }) + `<g class="${P}-t ${P}-l ${P}-l-${k}" opacity="${k === st ? 1 : 0}">` + rect(c, BX(i) - 2, G + 78, 122, 28, { fill: C.accent, stroke: 'none', r: 14 }) + tx(c, BX(i) + 59, G + 98, t.names[i], { size: 17.5, fill: INK, anchor: 'middle', weight: 500 }) + '</g>';
  });
  // the two cards
  const CY = 522;
  [0, 1].forEach((m) => { const x = 80 + m * 530; s += rect(c, x, CY, 510, 386, { fill: NIGHT, stroke: DUSK, sw: 2, r: 10 }) + [[92, t.rows[0]], [212, t.rows[1]], [332, t.rows[2]]].map(([dy, r]) => tx(c, x + 26, CY + dy, r, { size: 15.5, font: 'mono', fill: BLUE, weight: 500 })).join('') + seg(c, x + 26, CY + 186, x + 484, CY + 186, DUSK, '', 2) + seg(c, x + 26, CY + 306, x + 484, CY + 306, DUSK, '', 2); });
  GROUPS.forEach((k, i) => {
    s += `<g class="${P}-t ${P}-l ${P}-l-${k}" opacity="${k === st ? 1 : 0}">`;
    [0, 1].forEach((m) => {
      const x = 80 + m * 530; const d = t.doors[i * 2 + m];
      s += circle(c, x + 46, CY + 40, 21, { fill: C.accent }) + tx(c, x + 46, CY + 47, num(c, i * 2 + m + 1), { size: 20, font: 'mono', fill: INK, anchor: 'middle', weight: 500 }) + tx(c, x + 82, CY + 49, d[0], { size: 25, font: 'serif', fill: C.fg });
      s += lines(c, x + 26, CY + 122, d[1], 42, 2, 29, { size: 21, fill: C.fg }) + lines(c, x + 26, CY + 242, d[2], 42, 2, 29, { size: 21, fill: '#f6dfae' }) + tx(c, x + 26, CY + 362, d[3], { size: 21, fill: C.fg });
    });
    s += '</g>';
  });
  s += footer(c, t, 944);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. ten days on a balance ──────────────────────────────────────────────
export const DAYS = 10;
const V_DEF = 6;
// net weight after each day (positive: what counts outweighs what holds back). Constructed example.
export const NET = [0, 0, 1, 0.4, 0.4, 1.2, -2, -1.2, 0.6, 2, 4];
const PRO = [[2, 1], [3, 1], [5, 1], [7, 1], [8, 1], [9, 1], [10, 2]];
const CON = [[3, 1], [6, 2]];
const BUB = [[1, 0], [4, 1], [5, 2], [7, 3]];

export function essai(t, rtl, v = V_DEF) {
  const c = ctx(rtl); const P = 'iae'; const css = []; const H = 946; const sg = rtl ? -1 : 1;
  const PX = 600; const PY = 318; const ARM = 296; const PAN = 466;
  const ang = (n) => NET[n] * 3.1 * sg;
  const dy = (n) => Math.sin((NET[n] * 3.1 * Math.PI) / 180) * ARM;
  const nd = (n) => Math.max(-74, Math.min(74, NET[n] * 18.5)) * sg;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 98, t.header, { size: 15, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease,transform .8s cubic-bezier(.3,1.3,.5,1)}div>svg .${P}-x{opacity:0}@keyframes ${P}-fl{0%,100%{transform:translateY(0px)}50%{transform:translateY(-7px)}}@keyframes ${P}-pu{0%,100%{opacity:.45}50%{opacity:1}}`);
  for (let n = 0; n <= DAYS; n += 1) {
    const q = `[data-v="${n}"] svg`;
    css.push(`${q} .${P}-beam{transform:rotate(${f1(ang(n))}deg)}${q} .${P}-pr{transform:translateY(${f1(dy(n))}px)}${q} .${P}-pl{transform:translateY(${f1(-dy(n))}px)}${q} .${P}-nd{transform:rotate(${f1(nd(n))}deg)}${q} .${P}-j${n}{opacity:1}`);
    const vis = []; for (let d = 1; d <= n; d += 1) vis.push(`${q} .${P}-d${d}`);
    if (vis.length) css.push(`${vis.join(',')}{opacity:1}`);
  }
  css.push(`div>svg .${P}-beam{transform-origin:${f1(c.X(PX))}px ${PY}px}div>svg .${P}-nd{transform-origin:${f1(c.X(PX))}px 606px}`);
  // the ten days
  for (let d = 1; d <= DAYS; d += 1) {
    const x = 80 + (d - 1) * 105; const bad = d === 6; const col = bad ? CORAL : C.accent;
    s += rect(c, x, 126, 95, 62, { fill: NIGHT, stroke: STEEL, sw: 1.6, r: 6 }) + tx(c, x + 47.5, 167, num(c, d), { size: 26, font: 'serif', fill: C.fg55, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-x ${P}-d${d}" opacity="${v >= d ? 1 : 0}">` + rect(c, x, 126, 95, 62, { fill: bad ? '#3a1f18' : '#2e2410', stroke: col, sw: 2, r: 6 }) + tx(c, x + 47.5, 167, num(c, d), { size: 26, font: 'serif', fill: col, anchor: 'middle' }) + '</g>';
    s += seg(c, x + 26, 119, x + 26, 133, BLUE, '', 4) + seg(c, x + 69, 119, x + 69, 133, BLUE, '', 4);
    s += `<g class="${P}-t ${P}-x ${P}-j${d}" opacity="${v === d ? 1 : 0}"><g style="animation:${P}-pu 1.6s ease-in-out infinite">` + rect(c, x - 4, 122, 103, 70, { stroke: C.fg, sw: 2.4, r: 8 }) + '</g></g>';
  }
  // compliments: bubbles, no weight
  BUB.forEach(([d, k]) => {
    const x = [168, 444, 756, 1032][k]; const y = [236, 232, 232, 236][k];
    s += `<g class="${P}-t ${P}-x ${P}-d${d}" opacity="${v >= d ? 1 : 0}"><g style="animation:${P}-fl ${f1(3 + k * 0.4)}s ease-in-out ${f1(k * 0.5)}s infinite">` + `<ellipse cx="${f1(c.X(x))}" cy="${y}" rx="86" ry="24" fill="rgba(143,176,220,0.10)" stroke="${BLUE}" stroke-width="1.6"/>` + tx(c, x, y + 6, t.bubbles[k], { size: 18, fill: BLUE, anchor: 'middle' }) + '</g></g>';
  });
  // the post and the dial
  s += rect(c, PX - 7, PY, 14, 180, { fill: STEEL, stroke: 'none' });
  const DY = 606; const R = 104; const dx = c.X(PX);
  const arc = (a, b, col, w) => { const p = (g) => { const r = ((g - 90) * Math.PI) / 180; return `${f1(dx + R * Math.cos(r))} ${f1(DY + R * Math.sin(r))}`; }; return `<path d="M ${p(a)} A ${R} ${R} 0 0 1 ${p(b)}" fill="none" stroke="${col}" stroke-width="${w}"/>`; };
  const zone = (a, b, col) => (rtl ? arc(-b, -a, col, 22) : arc(a, b, col, 22));
  s += `<path d="M ${f1(dx - 124)} ${DY} A 124 124 0 0 1 ${f1(dx + 124)} ${DY} Z" fill="${NIGHT}"/>` + zone(-86, -47, CORAL) + zone(-43, 43, STEEL) + zone(47, 86, C.accent);
  s += tx(c, PX, DY + 54, t.zones[1], { size: 18.5, fill: BLUE, anchor: 'middle', weight: 500 });
  s += `<g class="${P}-t ${P}-nd" transform="rotate(${f1(nd(v))} ${f1(dx)} ${DY})"><line x1="${f1(dx)}" y1="${DY}" x2="${f1(dx)}" y2="${DY - 96}" stroke="${C.fg}" stroke-width="5" stroke-linecap="round"/></g>` + circle(c, PX, DY, 12, { fill: C.fg }) + rect(c, PX - 130, DY + 14, 260, 12, { fill: STEEL, stroke: 'none', r: 6 });
  s += tx(c, PX - 136, DY - 8, t.zones[0], { size: 18.5, fill: CORAL, anchor: 'end' }) + tx(c, PX + 136, DY - 8, t.zones[2], { size: 18.5, fill: C.accent, anchor: 'start' });
  // the beam
  s += `<g class="${P}-t ${P}-beam" transform="rotate(${f1(ang(v))} ${f1(dx)} ${PY})">` + rect(c, PX - ARM - 8, PY - 7, 2 * ARM + 16, 14, { fill: BLUE, stroke: 'none', r: 7 }) + circle(c, PX - ARM, PY, 8, { fill: C.fg }) + circle(c, PX + ARM, PY, 8, { fill: C.fg }) + '</g>' + circle(c, PX, PY, 18, { fill: NIGHT, stroke: BLUE, sw: 5 });
  // the pans
  const weight = (x, y, d, big, col, ink) => { const w = big ? 66 : 48; const h = big ? 56 : 42; return circle(c, x, y - h - 5, 8, { stroke: col, sw: 4 }) + poly(c, [[x - w / 2 + 6, y - h], [x + w / 2 - 6, y - h], [x + w / 2, y], [x - w / 2, y]], col, NIGHT, ' stroke-width="1.5"') + tx(c, x, y - h / 2 + 8, num(c, d), { size: 21, font: 'mono', fill: ink, anchor: 'middle', weight: 500 }); };
  const pan = (x, cls, off, list, pos, col) => {
    let g = `<g class="${P}-t ${P}-${cls}" transform="translate(0 ${f1(off)})">` + seg(c, x, PY, x - 122, PAN, STEEL, '', 1.8) + seg(c, x, PY, x + 122, PAN, STEEL, '', 1.8);
    list.forEach(([d, w], k) => { g += `<g class="${P}-t ${P}-x ${P}-d${d}" opacity="${v >= d ? 1 : 0}">` + weight(x + pos[k][0], PAN - pos[k][1], d, w > 1, col, col === CORAL ? '#2a0e06' : INK) + '</g>'; });
    const a = c.X(x - 132); const b = c.X(x + 132);
    return g + `<path d="M ${f1(a)} ${PAN} Q ${f1(c.X(x))} ${PAN + 52} ${f1(b)} ${PAN} Z" fill="${DUSK}" stroke="${BLUE}" stroke-width="2.4"/></g>`;
  };
  s += pan(PX - ARM, 'pl', -dy(v), CON, [[-34, 0], [38, 0]], CORAL) + pan(PX + ARM, 'pr', dy(v), PRO, [[-82, 0], [-28, 0], [26, 0], [80, 0], [-62, 42], [-10, 42], [52, 42]], C.accent);
  s += tx(c, 250, 656, t.pans[0], { size: 19.5, fill: CORAL, anchor: 'middle' }) + tx(c, 950, 656, t.pans[1], { size: 19.5, fill: C.accent, anchor: 'middle' });
  // the day's page
  s += rect(c, 80, 686, 1040, 160, { fill: NIGHT, stroke: DUSK, sw: 2, r: 10 });
  for (let n = 0; n <= DAYS; n += 1) {
    const d = t.days[n]; const col = n === 6 ? CORAL : C.accent;
    s += `<g class="${P}-t ${P}-x ${P}-j${n}" opacity="${v === n ? 1 : 0}">` + rect(c, 80, 686, 10, 160, { fill: col, stroke: 'none', r: 4 }) + tx(c, 114, 730, d[0], { size: 25, font: 'serif', fill: col }) + lines(c, 114, 767, d[1], 88, 2, 29, { size: 21, fill: C.fg }) + tx(c, 114, 829, d[2], { size: 18.5, fill: BLUE }) + '</g>';
  }
  s += footer(c, t, 890);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    circuit: { label: 'Votre idée', options: ['La perte revient chaque semaine', 'Quelqu’un paie', 'Dix personnes joignables', 'Une seule chose', 'Tient sans réseau'],
      names: ['une perte qui revient', 'quelqu’un qui paie', 'dix premières personnes à joindre', 'une première version qui ne fait qu’une chose', 'un service qui tient sans réseau'],
      todo: ['Retrouvez la dernière fois où c’est arrivé à une vraie personne, et la fois d’avant.', 'Demandez qui perd, puis qui a le droit de dépenser pour que cela cesse. Ce n’est pas toujours la même personne.', 'Écrivez dix noms et dix numéros. Si vous n’en avez que trois, changez de quartier, de métier ou d’idée.', 'Barrez jusqu’à ce qu’il reste un verbe. Le reste attend la deuxième version.', 'Demandez où se trouve la personne à ce moment-là : cave, chantier, route, hangar. Si elle a toujours du réseau, fermez l’interrupteur.'],
      count: (n) => `${5 - n} condition${5 - n > 1 ? 's' : ''} sur 5. `, miss: 'Il manque : ', first: 'À faire d’abord : ', all: '5 conditions sur 5 : la lampe s’allume. Cela ne prouve pas que l’idée marchera, cela prouve qu’elle mérite dix jours de test.', none: '0 condition sur 5 : c’est une envie, pas encore une idée. À faire d’abord : trouver une personne qui perd quelque chose et l’écouter raconter la dernière fois.', sep: ', ' },
    rue: { label: 'La porte', options: ['Commerce', 'Chantiers et métiers', 'Santé et école', 'Agriculture', 'Transport', 'Immeubles', 'Dans l’entreprise', 'Diaspora'], read: {
      commerce: 'Problèmes 1 et 2. La difficulté cachée : une liste fausse à neuf heures fait perdre la confiance plus vite qu’une absence de liste.',
      chantier: 'Problèmes 3 et 4. La difficulté cachée : des gants, de la poussière, aucun réseau, et une personne qui n’installera rien pour une seule visite.',
      sante: 'Problèmes 5 et 6. La difficulté cachée : des données de familles et d’enfants. Le moins d’informations possible, et rien que l’utilisateur n’ait accepté.',
      ferme: 'Problèmes 7 et 8. La difficulté cachée : une saison courte. Le test se fait avant la récolte, avec la voix et les mots de la région.',
      route: 'Problèmes 9 et 10. La difficulté cachée : un chauffeur change souvent de téléphone et n’a pas toujours de compte. Le lien doit suffire.',
      immeuble: 'Problèmes 11 et 12. La difficulté cachée : celui qui refuse d’installer vit aussi dans l’immeuble. L’affiche et le papier font partie du service.',
      usine: 'Problèmes 13 et 14. Le payeur et les utilisateurs sont dans la même maison : c’est la porte la plus facile à tester, et la plus exigeante sur le hors ligne.',
      diaspora: 'Problèmes 15 et 16. La difficulté cachée : la confiance à distance. Qui est sur place, et comment le sait-on sans surveiller personne ?',
    } },
    essai: { label: 'Jour du test', unit: 'J', read: [
      'Jour 0. Rien ne pèse encore, et c’est normal : une phrase et dix noms ne prouvent rien.',
      'Jour 1. Un compliment est une bulle : il monte, il ne pèse pas. Le test continue.',
      'Jour 2. Premier vrai poids : cinq personnes racontent une date précise. La perte existe.',
      'Jour 3. Un oui et un non de chaque côté. Le refus apprend autant : notez la raison, mot pour mot.',
      'Jour 4. Le service tourne à la main. Aucun nouveau poids : le montrer ne suffit pas, il faut qu’on s’en serve.',
      'Jour 5. Quatre personnes sur six ont ouvert la liste avant de partir. Un usage pèse, « super » non.',
      'Jour 6. Deux personnes arrêtent : la liste était fausse à neuf heures. L’aiguille descend. Changer, pas insister.',
      'Jour 7. Le changement est petit : une heure à côté de chaque ligne. Une personne revient.',
      'Jour 8. Trois personnes réclament la liste avant qu’elle parte. Être attendu pèse plus qu’être apprécié.',
      'Jour 9. Le grossiste écrit lui-même sa liste : le travail caché a trouvé quelqu’un pour le faire. Encore un jour.',
      'Jour 10. Un engagement écrit et un usage quotidien : dans cet exemple construit, on passe au périmètre écrit, pour une version qui ne fait qu’une chose.',
    ] },
  },
  en: {
    circuit: { label: 'Your idea', options: ['The loss returns every week', 'Someone pays', 'Ten reachable people', 'One thing only', 'Works without network'],
      names: ['a loss that returns', 'someone who pays', 'ten first people to reach', 'a first version that does one thing', 'a service that holds without network'],
      todo: ['Find the last time it happened to a real person, and the time before.', 'Ask who loses, then who has the right to spend so that it stops. It is not always the same person.', 'Write ten names and ten numbers. If you have only three, change neighbourhood, trade or idea.', 'Cross out until one verb is left. The rest waits for the second version.', 'Ask where the person is at that moment: cellar, worksite, road, warehouse. If they always have signal, close the switch.'],
      count: (n) => `${5 - n} of 5 conditions. `, miss: 'Missing: ', first: 'Do this first: ', all: '5 of 5 conditions: the lamp lights. That does not prove the idea will work, it proves it deserves a ten-day test.', none: '0 of 5 conditions: it is a wish, not yet an idea. Do this first: find one person who loses something and listen to the last time it happened.', sep: ', ' },
    rue: { label: 'The door', options: ['Shops', 'Worksites and trades', 'Health and school', 'Farming', 'Transport', 'Buildings', 'Inside the company', 'Diaspora'], read: {
      commerce: 'Problems 1 and 2. The hidden difficulty: a list that is wrong at nine o’clock loses trust faster than no list at all.',
      chantier: 'Problems 3 and 4. The hidden difficulty: gloves, dust, no signal, and a person who will install nothing for a single visit.',
      sante: 'Problems 5 and 6. The hidden difficulty: data about families and children. As little information as possible, and nothing the user has not accepted.',
      ferme: 'Problems 7 and 8. The hidden difficulty: a short season. Test before the harvest, with voice and the words of the region.',
      route: 'Problems 9 and 10. The hidden difficulty: a driver often changes phones and may have no account. A link must be enough.',
      immeuble: 'Problems 11 and 12. The hidden difficulty: the person who refuses to install also lives in the building. The notice and the paper are part of the service.',
      usine: 'Problems 13 and 14. The payer and the users are under one roof: the easiest door to test, and the most demanding about working offline.',
      diaspora: 'Problems 15 and 16. The hidden difficulty: trust at a distance. Who is there, and how is it known without watching anyone?',
    } },
    essai: { label: 'Day of the test', unit: 'D', read: [
      'Day 0. Nothing weighs yet, and that is normal: a sentence and ten names prove nothing.',
      'Day 1. A compliment is a bubble: it rises, it weighs nothing. The test goes on.',
      'Day 2. First real weight: five people tell a precise date. The loss exists.',
      'Day 3. One yes and one no, one on each side. The refusal teaches as much: note the reason word for word.',
      'Day 4. The service runs by hand. No new weight: showing it is not enough, people must use it.',
      'Day 5. Four people out of six opened the list before leaving. Use weighs, “great” does not.',
      'Day 6. Two people stop: the list was wrong at nine o’clock. The needle drops. Change, do not insist.',
      'Day 7. The change is small: a time beside each line. One person comes back.',
      'Day 8. Three people ask for the list before it leaves. Being awaited weighs more than being liked.',
      'Day 9. The wholesaler writes his own list: the hidden work has found someone to do it. One more day.',
      'Day 10. A written commitment and daily use: in this constructed example you move to the written scope, for a version that does one thing.',
    ] },
  },
  ar: {
    circuit: { label: 'فكرتك', options: ['الخسارة تتكرر كل أسبوع', 'هناك من يدفع', 'عشرة أشخاص تصل إليهم', 'شيء واحد فقط', 'تعمل دون شبكة'],
      names: ['خسارة تتكرر', 'شخص يدفع', 'أول عشرة أشخاص تصل إليهم', 'نسخة أولى تفعل شيئاً واحداً', 'خدمة تصمد دون شبكة'],
      todo: ['ابحث عن آخر مرة حدث فيها ذلك لشخص حقيقي، وعن المرة التي قبلها.', 'اسأل من يخسر، ثم من يملك حق الإنفاق ليتوقف ذلك. ليسا الشخص نفسه دائماً.', 'اكتب عشرة أسماء وعشرة أرقام. وإذا لم تجد إلا ثلاثة فغيّر الحي أو المهنة أو الفكرة.', 'اشطب حتى يبقى فعل واحد. والباقي ينتظر النسخة الثانية.', 'اسأل أين يكون الشخص في تلك اللحظة: قبو، ورشة، طريق، مستودع. وإذا كانت لديه شبكة دائماً فأغلق القاطع.'],
      count: (n) => `الشروط المتوفرة: ${I(5 - n)} من ${I(5)}. `, miss: 'ينقص: ', first: 'ابدأ بهذا: ', all: `الشروط الخمسة متوفرة: يضيء المصباح. هذا لا يثبت أن الفكرة ستنجح، بل أنها تستحق عشرة أيام من الاختبار.`, none: `لا شرط متوفر من الخمسة: هذه رغبة وليست فكرة بعد. ابدأ بهذا: ابحث عن شخص يخسر شيئاً واستمع إليه يروي آخر مرة.`, sep: '، ' },
    rue: { label: 'الباب', options: ['التجارة', 'الورشات والحرف', 'الصحة والمدرسة', 'الفلاحة', 'النقل', 'العمارات', 'داخل المؤسسة', 'الجالية'], read: {
      commerce: `المشكلتان ${I(1)} و${I(2)}. الصعوبة الخفية: قائمة خاطئة في التاسعة تضيّع الثقة أسرع من غياب القائمة.`,
      chantier: `المشكلتان ${I(3)} و${I(4)}. الصعوبة الخفية: قفازات وغبار ولا شبكة، وشخص لن يثبّت شيئاً من أجل زيارة واحدة.`,
      sante: `المشكلتان ${I(5)} و${I(6)}. الصعوبة الخفية: بيانات عائلات وأطفال. أقل قدر من المعلومات، ولا شيء لم يقبله المستخدم.`,
      ferme: `المشكلتان ${I(7)} و${I(8)}. الصعوبة الخفية: موسم قصير. يُجرى الاختبار قبل الجني، بالصوت وبكلمات المنطقة.`,
      route: `المشكلتان ${I(9)} و${I(10)}. الصعوبة الخفية: السائق يغيّر هاتفه كثيراً وقد لا يكون له حساب. يجب أن يكفيه رابط.`,
      immeuble: `المشكلتان ${I(11)} و${I(12)}. الصعوبة الخفية: من يرفض التثبيت يسكن العمارة أيضاً. الإعلان الورقي جزء من الخدمة.`,
      usine: `المشكلتان ${I(13)} و${I(14)}. من يدفع ومن يستعمل تحت سقف واحد: أسهل باب للاختبار، وأكثرها تطلباً في العمل دون شبكة.`,
      diaspora: `المشكلتان ${I(15)} و${I(16)}. الصعوبة الخفية: الثقة عن بُعد. من الموجود في المكان، وكيف نعرف ذلك دون مراقبة أحد؟`,
    } },
    essai: { label: 'يوم الاختبار', unit: '', read: [
      'اليوم 0. لا شيء له وزن بعد، وهذا طبيعي: جملة وعشرة أسماء لا تثبت شيئاً.',
      'اليوم 1. المجاملة فقاعة: ترتفع ولا وزن لها. يتواصل الاختبار.',
      'اليوم 2. أول وزن حقيقي: خمسة أشخاص يروون تاريخاً محدداً. الخسارة موجودة.',
      'اليوم 3. «نعم» في كفة و«لا» في الأخرى. الرفض يعلّم بالقدر نفسه: سجّل السبب كلمة بكلمة.',
      'اليوم 4. الخدمة تعمل يدوياً. لا وزن جديداً: العرض لا يكفي، يجب أن تُستعمل.',
      'اليوم 5. أربعة من ستة فتحوا القائمة قبل الخروج. الاستعمال له وزن، و«رائع» لا وزن لها.',
      'اليوم 6. شخصان يتوقفان: كانت القائمة خاطئة في التاسعة. تنزل الإبرة. غيّر ولا تُصرّ.',
      'اليوم 7. التغيير صغير: وقت بجانب كل سطر. ويعود شخص واحد.',
      'اليوم 8. ثلاثة أشخاص يطلبون القائمة قبل إرسالها. أن يُنتظر عملك أثقل من أن يُعجب الناس.',
      'اليوم 9. تاجر الجملة يكتب قائمته بنفسه: العمل الخفي وجد من يقوم به. يوم آخر.',
      'اليوم 10. التزام مكتوب واستعمال يومي: في هذا المثال الافتراضي ننتقل إلى النطاق المكتوب، لنسخة تفعل شيئاً واحداً.',
    ] },
  },
};
export function circuitControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).circuit;
  return { type: 'toggles', label: k.label, options: CONDS.map((value, i) => ({ value, label: k.options[i], on: CONDS_ON.includes(value) })), readout: (st) => {
    const off = CONDS.map((_, i) => i).filter((i) => !st[CONDS[i]]);
    if (!off.length) return k.all;
    if (off.length === CONDS.length) return k.none;
    return k.count(off.length) + k.miss + off.map((i) => k.names[i]).join(k.sep) + '. ' + k.first + k.todo[off[0]];
  } };
}
export function rueControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).rue;
  return { type: 'choice', label: k.label, options: GROUPS.map((value, i) => ({ value, label: k.options[i] })), default: G_DEF, readout: (v) => k.read[v] || k.read[G_DEF] };
}
export function essaiControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).essai;
  return { type: 'range', label: k.label, min: 0, max: DAYS, step: 1, default: V_DEF, format: (v) => (locale === 'ar' ? I(`${v} / ${DAYS}`) : `${k.unit}${v} / ${DAYS}`), readout: (v) => k.read[v] || k.read[V_DEF] };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Application mobile · Algérie · 2027', title: ["Idée d'application en Algérie", 'seize problèmes, dix jours de test'],
      subtitle: "Une perte qui revient chaque semaine vaut mieux qu'une idée que personne n'a eue",
    },
    circuit: {
      title: 'Une idée est une lampe, pas une étincelle',
      alt: "Un circuit électrique : une pile nommée « perte », cinq interrupteurs en série et une ampoule. Les cinq conditions : la perte revient chaque semaine, quelqu'un paie, dix premières personnes sont joignables, la première version ne fait qu'une chose, le service tient sans réseau. Le courant s'arrête au premier interrupteur ouvert ; l'ampoule ne s'allume que si les cinq sont fermés. Au départ, la perte, le payeur et le réseau sont cochés. Schéma de principe.",
      header: 'Schéma de principe · cochez ce qui est vrai pour votre idée',
      battery: ['Perte', 'Une personne perd quelque chose'],
      conds: ['La perte revient chaque semaine', 'Quelqu’un paie pour qu’elle cesse', 'Dix premières personnes joignables', 'La première version fait une chose', 'Le service tient sans réseau'],
      yes: ['Vous connaissez la dernière date, et celle d’avant', 'Vous savez son nom, et d’où vient la dépense', 'Dix noms, dix numéros, une même ville', 'Un seul verbe : confirmer, retrouver, prévenir', 'Dans la cave, au chantier, sur la route'],
      no: ['Une gêne qu’on oublie ne fait revenir personne', 'Celui qui l’utilise n’est pas celui qui dépense', '« Tout le monde » n’a pas de numéro', 'Douze fonctions : personne ne les finira', 'Elle s’arrête au moment où l’on en a besoin'],
      verdict: [['La lampe reste éteinte :', 'c’est encore une envie'], ['La lampe s’allume :', 'dix jours de test']],
      line1: 'Un seul interrupteur ouvert suffit. Le courant vous dit lequel régler d’abord.', note: 'Schéma de principe · une aide pour décider, pas une mesure de marché.',
    },
    rue: {
      title: 'La rue des seize problèmes',
      alt: "Une rue la nuit, huit bâtiments : boutique, échafaudage, école, ferme avec silo, quai de chargement, immeuble, usine, maison aux volets fermés avec un avion. Deux problèmes par bâtiment, seize en tout. Le bâtiment choisi s'allume, un passant avec une lanterne s'y rend, et deux fiches donnent la perte, la première version et qui paie. Au départ la boutique : le rayon périmé et le trajet pour rien. Scènes construites, aucun marché mesuré.",
      header: 'Scènes construites · choisissez une porte, deux problèmes s’éclairent',
      names: ['Commerce', 'Chantiers', 'Santé, école', 'Agriculture', 'Transport', 'Immeubles', 'Entreprise', 'Diaspora'],
      rows: ['LA PERTE', 'LA PREMIÈRE VERSION', 'QUI PAIERAIT'],
      doors: [
        ['Le rayon périmé', 'Le commercial découvre des yaourts dépassés. Échange, dispute, visite perdue.', 'L’épicier photographie la date, le commercial la voit avant sa tournée.', 'Le distributeur'],
        ['Le trajet pour rien', 'L’épicier ferme, roule jusqu’au gros : l’article n’y est plus.', 'Une liste chaque matin : là, plus là, et l’heure de la réponse.', 'Le grossiste'],
        ['Le mur refermé', 'On perce, on touche un tuyau : personne ne sait ce qu’il y a derrière.', 'Une photo de chaque mur avant fermeture, rangée par pièce.', 'L’entreprise de bâtiment'],
        ['La visite inutile', 'Le plombier traverse la ville, la pièce n’est pas dans le camion.', 'Un lien envoyé au client : quatre photos, trois réponses.', 'L’artisan ou sa société'],
        ['Le trajet de demain', 'La famille d’un patient appelle six fois : le véhicule passe-t-il ?', 'L’heure confirmée la veille, lue par la famille, suivie par le chauffeur.', 'Le transporteur de patients'],
        ['La classe sans professeur', 'Sept heures quarante, un absent. La directrice appelle toute la liste.', 'Un absent, les professeurs libres à cette heure, une réponse.', 'L’école privée'],
        ['Les caisses au froid', 'Entrées et sorties sur des bons : le solde se discute à la fin.', 'Le bon photographié à chaque passage, un solde par personne.', 'La chambre froide'],
        ['Le tour de la moissonneuse', 'Tous appellent le même conducteur, personne ne connaît l’ordre.', 'Une liste par commune, un ordre visible, un changement annoncé.', 'Le propriétaire de la machine'],
        ['Les camions à la porte', 'Tous à sept heures, aucun à onze. Les quais débordent, puis attendent.', 'Des créneaux par quai, une arrivée confirmée, une file visible.', 'L’usine ou l’entrepôt'],
        ['Le car du personnel', 'Le car attend un absent, en oublie un autre, l’équipe démarre tard.', 'La veille : je viens, je ne viens pas, autre arrêt.', 'L’entreprise qui emploie'],
        ['L’ascenseur en panne', 'Qui a appelé, quel devis, qui a dit oui ? Personne ne sait.', 'Un problème, une photo, un devis, un état que chacun lit.', 'Le gestionnaire de l’immeuble'],
        ['Le colis chez le gardien', 'Le livreur appelle cinq fois, le carton change de main, il se perd.', 'Le gardien photographie, l’habitant vient avec un code.', 'La résidence'],
        ['Le changement d’équipe', 'La nuit arrête une machine, le matin la relance sans savoir pourquoi.', 'Une phrase ou une photo par machine, lue et confirmée.', 'L’usine'],
        ['Le bon signé perdu', 'La livraison est faite, le bon est resté au camion, rien ne se facture.', 'Le bon photographié chez le client, les manquants chaque soir.', 'L’entreprise qui livre'],
        ['Quatre enfants, une mère', 'Lyon croit que Béjaïa a fait les courses, Béjaïa croit que c’est Oran.', 'La liste du jour, qui s’en charge, c’est fait. Rien d’autre.', 'Les enfants'],
        ['L’appartement fermé', 'Onze mois vide, une clé chez un voisin, une fuite vue en juillet.', 'Une visite datée, dix photos dans le même ordre, un rapport.', 'Le propriétaire à l’étranger'],
      ],
      line1: 'Des problèmes à vérifier, pas des promesses : certains ont peut-être déjà leur application.', note: 'Scènes construites · aucun marché mesuré, aucune personne réelle.',
    },
    essai: {
      title: 'Dix jours sur la balance',
      alt: "Un calendrier de dix jours, une balance à deux plateaux et un cadran à trois zones : arrêter, changer, construire. Exemple construit : la liste du matin d'un grossiste, tenue à la main pour six épiciers. Les compliments sont des bulles sans poids. Jour 2, cinq personnes sur sept racontent une date ; jour 3, un oui et un refus ; jour 5, quatre sur six s'en servent ; jour 6, la liste est fausse et deux arrêtent ; jour 7, une revient ; jour 8, trois la réclament ; jour 9, le grossiste l'écrit lui-même ; jour 10, engagement écrit. Au départ, jour 6 : l'aiguille descend vers changer.",
      header: 'Exemple construit · une liste du matin, six épiciers, aucun logiciel',
      zones: ['arrêter', 'changer', 'construire'], pans: ['Ce qui freine', 'Ce qui pèse pour'],
      bubbles: ['« belle idée ! »', '« bravo »', '« super »', 'un j’aime'],
      days: [
        ['Avant de commencer', 'Une phrase : « savoir à six heures ce que le grossiste a encore ». Dix noms d’épiciers du même quartier.', 'Ce qui pèse : rien encore'],
        ['Jour 1 · écouter', 'Trois épiciers racontent leur dernière matinée. On ne parle pas d’application. Un ami trouve l’idée belle.', 'Ce qui pèse : rien, une bulle'],
        ['Jour 2 · compter', 'Quatre épiciers de plus. Cinq sur sept donnent la date de leur dernier trajet pour rien.', 'Ce qui pèse : cinq dates précises'],
        ['Jour 3 · le payeur', 'Deux grossistes rencontrés. L’un accepte de donner sa liste, l’autre refuse : il ne veut pas montrer ses manques.', 'Ce qui pèse : un oui, un refus'],
        ['Jour 4 · à la main', 'À six heures, la liste est recopiée et envoyée à six épiciers par message. On tient le service soi-même.', 'Ce qui pèse : rien encore, un bravo'],
        ['Jour 5 · l’usage', 'Quatre sur six l’ont ouverte avant de partir. Un cousin écrit « super ».', 'Ce qui pèse : quatre usages'],
        ['Jour 6 · la liste est fausse', 'À neuf heures, un article annoncé n’y est plus. Deux épiciers arrêtent d’ouvrir la liste.', 'Ce qui freine : la fraîcheur de l’information'],
        ['Jour 7 · changer', 'Chaque ligne porte son heure, et une seconde liste part à neuf heures. Un épicier revient.', 'Ce qui pèse : un retour'],
        ['Jour 8 · être attendu', 'Un matin, la liste part en retard. Trois épiciers écrivent pour la réclamer.', 'Ce qui pèse : trois réclamations'],
        ['Jour 9 · le travail caché', 'Le grossiste écrit sa liste lui-même, deux fois par jour, sans qu’on le rappelle.', 'Ce qui pèse : quelqu’un fait le travail'],
        ['Jour 10 · décider', 'Le grossiste s’engage par écrit à payer le service. Cinq épiciers sur six l’ouvrent chaque matin.', 'Ce qui pèse : un engagement écrit'],
      ],
      line1: 'Le même test peut finir par « arrêter » : c’est dix jours bien employés, pas un échec.', note: 'Exemple construit · personnes, quartier et chiffres fictifs.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Mobile app · Algeria · 2027', title: ['App ideas for Algeria', 'sixteen problems, a ten-day test'],
      subtitle: 'A loss that comes back every week is worth more than an idea nobody has had',
    },
    circuit: {
      title: 'An idea is a lamp, not a spark',
      alt: 'An electrical circuit: a battery named “loss”, five switches in series and a bulb. The five conditions: the loss returns every week, someone pays, ten first people can be reached, the first version does one thing, the service holds without network. The current stops at the first open switch; the bulb lights only if all five are closed. At the start, loss, payer and network are ticked. Principle diagram.',
      header: 'Principle diagram · tick what is true of your idea',
      battery: ['Loss', 'One person loses something'],
      conds: ['The loss returns every week', 'Someone pays for it to stop', 'Ten first people within reach', 'The first version does one thing', 'The service holds without network'],
      yes: ['You know the last date, and the one before', 'You know the name, and where the spending comes from', 'Ten names, ten numbers, one city', 'A single verb: confirm, find, warn', 'In the cellar, on site, on the road'],
      no: ['A nuisance people forget brings nobody back', 'The one who uses it is not the one who spends', '“Everybody” has no phone number', 'Twelve functions: nobody will finish them', 'It stops at the moment it is needed'],
      verdict: [['The lamp stays off:', 'it is still a wish'], ['The lamp lights:', 'ten days of testing']],
      line1: 'A single open switch is enough. The current tells you which one to settle first.', note: 'Principle diagram · a help to decide, not a market measurement.',
    },
    rue: {
      title: 'The street of sixteen problems',
      alt: 'A street at night, eight buildings: shop, scaffolding, school, farm with a silo, loading dock, block of flats, factory, house with closed shutters and a plane. Two problems per building, sixteen in all. The chosen building lights up, a walker with a lantern goes to it, and two cards give the loss, the first version and who pays. At the start the shop: the expired shelf and the trip for nothing. Constructed scenes, no market measured.',
      header: 'Constructed scenes · choose a door, two problems light up',
      names: ['Shops', 'Worksites', 'Care, school', 'Farming', 'Transport', 'Buildings', 'Company', 'Diaspora'],
      rows: ['THE LOSS', 'THE FIRST VERSION', 'WHO WOULD PAY'],
      doors: [
        ['The expired shelf', 'The sales rep finds out-of-date yoghurt. Exchange, argument, visit lost.', 'The grocer photographs the date, the rep sees it before the round.', 'The distributor'],
        ['The trip for nothing', 'The grocer closes, drives to the wholesaler: the item is gone.', 'A list every morning: in, out, and the time of the answer.', 'The wholesaler'],
        ['The closed wall', 'Someone drills and hits a pipe: nobody knows what is behind.', 'A photo of each wall before it is closed, filed by room.', 'The building company'],
        ['The useless visit', 'The plumber crosses the city, the part is not in the van.', 'A link sent to the customer: four photos, three answers.', 'The tradesperson or the firm'],
        ['Tomorrow’s ride', 'A patient’s family calls six times: is the vehicle coming?', 'The time confirmed the day before, read by the family, followed by the driver.', 'The patient transport company'],
        ['The class with no teacher', 'Seven forty, one absence. The head calls the whole list.', 'One absence, the teachers free at that hour, one answer.', 'The private school'],
        ['Crates in cold storage', 'Entries and exits on slips: the balance is argued at the end.', 'The slip photographed at each passage, a balance per person.', 'The cold store'],
        ['The harvester’s turn', 'Everyone calls the same driver, nobody knows the order.', 'A list per commune, a visible order, changes announced.', 'The owner of the machine'],
        ['Lorries at the gate', 'All at seven, none at eleven. The docks overflow, then wait.', 'Slots per dock, a confirmed arrival, a visible queue.', 'The factory or warehouse'],
        ['The staff coach', 'It waits for someone absent, forgets another, the shift starts late.', 'The day before: coming, not coming, another stop.', 'The employer'],
        ['The broken lift', 'Who called, which quote, who said yes? Nobody knows.', 'One problem, one photo, one quote, a state everyone can read.', 'The building manager'],
        ['The parcel with the caretaker', 'The courier calls five times, the box changes hands, it gets lost.', 'The caretaker photographs it, the resident comes with a code.', 'The residence'],
        ['The shift change', 'The night stops a machine, the morning restarts it without knowing why.', 'A sentence or a photo per machine, read and confirmed.', 'The factory'],
        ['The lost signed slip', 'The delivery is made, the slip stayed in the van, nothing is invoiced.', 'The slip photographed at the customer’s, missing ones every evening.', 'The company that delivers'],
        ['Four children, one mother', 'Lyon thinks Béjaïa did the shopping, Béjaïa thinks it was Oran.', 'The day’s list, who takes it, done. Nothing else.', 'The children'],
        ['The closed flat', 'Empty eleven months, a key with a neighbour, a leak seen in July.', 'A dated visit, ten photos in the same order, one report.', 'The owner abroad'],
      ],
      line1: 'Problems to check, not promises: some may already have their app.', note: 'Constructed scenes · no market measured, no real person.',
    },
    essai: {
      title: 'Ten days on the balance',
      alt: 'A ten-day calendar, a two-pan balance and a dial with three zones: stop, change, build. Constructed example: a wholesaler’s morning list, run by hand for six grocers. Compliments are bubbles without weight. Day 2, five people out of seven tell a date; day 3, one yes and one refusal; day 5, four out of six use it; day 6, the list is wrong and two stop; day 7, one comes back; day 8, three ask for it; day 9, the wholesaler writes it himself; day 10, written commitment. At the start, day 6: the needle drops towards change.',
      header: 'Constructed example · one morning list, six grocers, no software',
      zones: ['stop', 'change', 'build'], pans: ['What holds back', 'What counts'],
      bubbles: ['“lovely idea!”', '“well done”', '“great”', 'a like'],
      days: [
        ['Before starting', 'One sentence: “know at six o’clock what the wholesaler still has”. Ten grocers’ names in one neighbourhood.', 'What weighs: nothing yet'],
        ['Day 1 · listen', 'Three grocers tell their last morning. Nobody mentions an app. A friend finds the idea lovely.', 'What weighs: nothing, a bubble'],
        ['Day 2 · count', 'Four more grocers. Five out of seven give the date of their last trip for nothing.', 'What weighs: five precise dates'],
        ['Day 3 · the payer', 'Two wholesalers met. One agrees to give his list, the other refuses: he will not show what he lacks.', 'What weighs: one yes, one refusal'],
        ['Day 4 · by hand', 'At six o’clock the list is copied and sent to six grocers by message. You run the service yourself.', 'What weighs: nothing yet, a well done'],
        ['Day 5 · use', 'Four out of six opened it before leaving. A cousin writes “great”.', 'What weighs: four uses'],
        ['Day 6 · the list is wrong', 'At nine o’clock an announced item is gone. Two grocers stop opening the list.', 'What holds back: how fresh the information is'],
        ['Day 7 · change', 'Each line carries its time, and a second list leaves at nine o’clock. One grocer comes back.', 'What weighs: one return'],
        ['Day 8 · being awaited', 'One morning the list leaves late. Three grocers write to ask for it.', 'What weighs: three requests'],
        ['Day 9 · the hidden work', 'The wholesaler writes his list himself, twice a day, without being reminded.', 'What weighs: someone does the work'],
        ['Day 10 · decide', 'The wholesaler commits in writing to pay for the service. Five grocers out of six open it every morning.', 'What weighs: a written commitment'],
      ],
      line1: 'The same test may end on “stop”: ten days well spent, not a failure.', note: 'Constructed example · fictitious people, neighbourhood and figures.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'تطبيق هاتف · الجزائر · ' + I('2027'), title: ['أفكار تطبيقات في الجزائر', 'ست عشرة مشكلة، وعشرة أيام اختبار'],
      subtitle: 'خسارة تعود كل أسبوع أثمن من فكرة لم تخطر على بال أحد',
    },
    circuit: {
      title: 'الفكرة مصباح، لا شرارة',
      alt: 'دارة كهربائية: بطارية اسمها «خسارة»، وخمسة قواطع متتالية، ومصباح. الشروط الخمسة: الخسارة تعود كل أسبوع، وهناك من يدفع، وعشرة أشخاص أوائل يمكن الوصول إليهم، والنسخة الأولى تفعل شيئاً واحداً، والخدمة تصمد دون شبكة. يتوقف التيار عند أول قاطع مفتوح؛ ولا يضيء المصباح إلا إذا أُغلقت القواطع الخمسة. في البداية اختيرت الخسارة ومن يدفع والشبكة. رسم توضيحي.',
      header: 'رسم توضيحي · علّم على ما ينطبق على فكرتك',
      battery: ['خسارة', 'شخص يخسر شيئاً'],
      conds: ['الخسارة تعود كل أسبوع', 'هناك من يدفع لتتوقف', 'أول عشرة أشخاص في المتناول', 'النسخة الأولى تفعل شيئاً واحداً', 'الخدمة تصمد دون شبكة'],
      yes: ['تعرف تاريخ آخر مرة، والتي قبلها', 'تعرف اسمه، ومن أين يأتي الإنفاق', 'عشرة أسماء، عشرة أرقام، مدينة واحدة', 'فعل واحد: يؤكد، يجد، ينبّه', 'في القبو، وفي الورشة، وعلى الطريق'],
      no: ['إزعاج يُنسى لا يعيد أحداً', 'من يستعملها ليس من ينفق', '«الجميع» لا رقم هاتف له', 'اثنتا عشرة وظيفة: لن يُكملها أحد', 'تتوقف في اللحظة التي نحتاجها فيها'],
      verdict: [['المصباح مطفأ:', 'ما زالت مجرد رغبة'], ['المصباح مضاء:', 'عشرة أيام اختبار']],
      line1: 'قاطع واحد مفتوح يكفي لإطفائه. والتيار يخبرك بأيها تبدأ.', note: 'رسم توضيحي · يساعد على القرار، ولا يقيس سوقاً.',
    },
    rue: {
      title: 'شارع المشكلات الست عشرة',
      alt: 'شارع ليلي فيه ثمانية مبانٍ: دكان، وسقالة بناء، ومدرسة، ومزرعة بصومعة، ورصيف شحن، وعمارة، ومصنع، وبيت نوافذه مغلقة فوقه طائرة. مشكلتان في كل مبنى، ست عشرة في المجموع. يضيء المبنى المختار، ويتجه إليه عابر يحمل فانوساً، وتعطي بطاقتان الخسارة والنسخة الأولى ومن يدفع. في البداية الدكان: الرف المنتهي الصلاحية والمشوار الضائع. مشاهد افتراضية، دون قياس أي سوق.',
      header: 'مشاهد افتراضية · اختر باباً، فتضيء مشكلتان',
      names: ['التجارة', 'الورشات', 'صحة ومدرسة', 'الفلاحة', 'النقل', 'العمارات', 'المؤسسة', 'الجالية'],
      rows: ['الخسارة', 'النسخة الأولى', 'من قد يدفع'],
      doors: [
        ['الرف المنتهي الصلاحية', 'يكتشف المندوب علب زبادي تجاوزت تاريخها. استبدال وخلاف وزيارة ضائعة.', 'يصوّر البقال التاريخ، ويراه المندوب قبل جولته.', 'الموزّع'],
        ['المشوار الضائع', 'يغلق البقال ويذهب إلى سوق الجملة: المنتج نفد.', 'قائمة كل صباح: متوفر، غير متوفر، ووقت الجواب.', 'تاجر الجملة'],
        ['الجدار المغلق', 'نثقب فنصيب أنبوباً: لا أحد يعرف ما وراء الجدار.', 'صورة لكل جدار قبل إغلاقه، مرتبة حسب الغرفة.', 'مؤسسة البناء'],
        ['الزيارة بلا فائدة', 'يعبر السبّاك المدينة، والقطعة ليست في الشاحنة.', 'رابط يُرسل إلى الزبون: أربع صور وثلاثة أجوبة.', 'الحرفي أو شركته'],
        ['نقل الغد', 'تتصل عائلة المريض ست مرات: هل تمر السيارة؟', 'موعد مؤكد في اليوم السابق، تقرؤه العائلة ويتبعه السائق.', 'شركة نقل المرضى'],
        ['قسم بلا أستاذ', 'السابعة وأربعون دقيقة، غائب واحد. المديرة تتصل بالقائمة كلها.', 'غائب، والأساتذة المتفرغون في تلك الساعة، وجواب.', 'المدرسة الخاصة'],
        ['صناديق غرفة التبريد', 'الدخول والخروج على وصولات: ويُختلف على الرصيد في النهاية.', 'الوصل يُصوَّر عند كل مرور، ورصيد لكل شخص.', 'صاحب غرفة التبريد'],
        ['دور الحاصدة', 'الكل يتصل بالسائق نفسه، ولا أحد يعرف الترتيب.', 'قائمة لكل بلدية، وترتيب ظاهر، وتغيير معلن.', 'مالك الآلة'],
        ['الشاحنات عند الباب', 'الكل في السابعة ولا أحد في الحادية عشرة. ازدحام ثم فراغ.', 'مواعيد لكل رصيف، ووصول مؤكد، وطابور ظاهر.', 'المصنع أو المستودع'],
        ['حافلة العمال', 'تنتظر غائباً وتنسى آخر، وتبدأ الفرقة متأخرة.', 'في اليوم السابق: آتي، لا آتي، موقف آخر.', 'المؤسسة المشغِّلة'],
        ['المصعد المعطل', 'من اتصل، وأي عرض، ومن وافق؟ لا أحد يعرف.', 'مشكلة وصورة وعرض وحالة يقرؤها الجميع.', 'مسيّر العمارة'],
        ['الطرد عند الحارس', 'يتصل عامل التوصيل خمس مرات، وينتقل الطرد من يد إلى يد فيضيع.', 'الحارس يصوّر الطرد، والساكن يأتي برمز.', 'الإقامة السكنية'],
        ['تبديل الفرق', 'الليل أوقف آلة، والصباح أعاد تشغيلها دون أن يعرف السبب.', 'جملة أو صورة لكل آلة، تُقرأ وتُؤكَّد.', 'المصنع'],
        ['الوصل الموقّع الضائع', 'سُلّمت البضاعة، وبقي الوصل في الشاحنة، فلا فاتورة.', 'الوصل يُصوَّر عند الزبون، والناقص يظهر كل مساء.', 'المؤسسة التي توصّل'],
        ['أربعة أبناء وأم', 'ليون تظن أن بجاية اشترت الحاجات، وبجاية تظن أنها وهران.', 'قائمة اليوم، ومن يتكفل بها، تمّ. ولا شيء غير ذلك.', 'الأبناء'],
        ['الشقة المغلقة', 'فارغة أحد عشر شهراً، ومفتاح عند جار، وتسرب يُكتشف في جويلية.', 'زيارة مؤرخة، وعشر صور بالترتيب نفسه، وتقرير.', 'المالك في الخارج'],
      ],
      line1: 'مشكلات تتحقق منها لا وعود: قد يكون لبعضها تطبيق بالفعل.', note: 'مشاهد افتراضية · لا سوق مقيسة ولا أشخاص حقيقيون.',
    },
    essai: {
      title: 'عشرة أيام على الميزان',
      alt: 'رزنامة من عشرة أيام، وميزان بكفتين، وقرص بثلاث مناطق: توقّف، غيّر، ابنِ. مثال افتراضي: قائمة الصباح لتاجر جملة، تُنجز يدوياً لستة بقالين. المجاملات فقاعات بلا وزن. اليوم الثاني: خمسة من سبعة يروون تاريخاً؛ الثالث: موافقة ورفض؛ الخامس: أربعة من ستة يستعملونها؛ السادس: القائمة خاطئة ويتوقف اثنان؛ السابع: يعود واحد؛ الثامن: ثلاثة يطلبونها؛ التاسع: يكتبها تاجر الجملة بنفسه؛ العاشر: التزام مكتوب. في البداية اليوم السادس: تنزل الإبرة نحو التغيير.',
      header: 'مثال افتراضي · قائمة صباحية، ستة بقالين، دون أي برنامج',
      zones: ['توقّف', 'غيّر', 'ابنِ'], pans: ['ما يعيق', 'ما له وزن'],
      bubbles: ['«فكرة جميلة!»', '«أحسنت»', '«رائع»', 'إعجاب'],
      days: [
        ['قبل البداية', 'جملة: «أعرف في السادسة ما بقي عند تاجر الجملة». وعشرة أسماء بقالين من الحي نفسه.', 'ما له وزن: لا شيء بعد'],
        [`اليوم ${I(1)} · استمع`, 'ثلاثة بقالين يروون صباحهم الأخير. لا حديث عن تطبيق. وصديق يجد الفكرة جميلة.', 'ما له وزن: لا شيء، فقاعة'],
        [`اليوم ${I(2)} · عُدّ`, 'أربعة بقالين آخرون. خمسة من سبعة يذكرون تاريخ آخر مشوار ضائع.', 'ما له وزن: خمسة تواريخ محددة'],
        [`اليوم ${I(3)} · من يدفع`, 'لقاء تاجري جملة. أحدهما يقبل تقديم قائمته، والآخر يرفض: لا يريد أن يُظهر ما ينقصه.', 'ما له وزن: موافقة ورفض'],
        [`اليوم ${I(4)} · يدوياً`, 'في السادسة تُنسخ القائمة وتُرسل إلى ستة بقالين برسالة. أنت من يدير الخدمة.', 'ما له وزن: لا شيء بعد، «أحسنت» واحدة'],
        [`اليوم ${I(5)} · الاستعمال`, 'أربعة من ستة فتحوها قبل الخروج. وقريب يكتب «رائع».', 'ما له وزن: أربعة استعمالات'],
        [`اليوم ${I(6)} · القائمة خاطئة`, 'في التاسعة نفد منتج مُعلن. بقالان يتوقفان عن فتح القائمة.', 'ما يعيق: حداثة المعلومة'],
        [`اليوم ${I(7)} · غيّر`, 'كل سطر يحمل وقته، وقائمة ثانية تُرسل في التاسعة. ويعود بقال.', 'ما له وزن: عودة واحدة'],
        [`اليوم ${I(8)} · أن تُنتظر`, 'ذات صباح تتأخر القائمة. ثلاثة بقالين يكتبون لطلبها.', 'ما له وزن: ثلاثة طلبات'],
        [`اليوم ${I(9)} · العمل الخفي`, 'تاجر الجملة يكتب قائمته بنفسه، مرتين في اليوم، دون تذكير.', 'ما له وزن: هناك من يقوم بالعمل'],
        [`اليوم ${I(10)} · قرّر`, 'تاجر الجملة يلتزم كتابياً بالدفع مقابل الخدمة. خمسة بقالين من ستة يفتحونها كل صباح.', 'ما له وزن: التزام مكتوب'],
      ],
      line1: 'قد ينتهي الاختبار نفسه بـ«توقّف»: عشرة أيام لها فائدة، لا إخفاق.', note: 'مثال افتراضي · أشخاص وحي وأرقام غير حقيقية.',
    },
  },
};
