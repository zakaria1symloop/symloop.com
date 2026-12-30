// Bespoke animated figures for the 2027 post "IA dans l'administration publique en Algérie" (concrete uses of AI in a public
// body, who stays responsible, and where the files live). A floor plan with the file's route, six hand-over bands that end in
// a signature, and a hemicycle of seats, one per real question.
//  coverArt():   the cover; a small floor plan, a file going from a desk to the server room and back, and a closed way out.
//  trajet():     reader-driven choice (data-choice): where the file goes when a member of staff asks a question (public chatbot
//                on a phone, outside service under contract, private model in the building). The floor plan of a building with
//                an office, a corridor and a server room; the route of the file is drawn for each choice, and three rows say
//                what it means for the files, the connection and the upkeep. Does the file cross the outer wall = LEAVES.
//  signature():  reader-driven toggles (data-t-*): the uses kept (six). One band per use: what the AI prepares travels to a
//                gate, then a person reviews, corrects or signs. The tally lights one mark per use kept = kept(); the row of
//                decisions taken by the AI alone stays empty whatever is ticked.
//  questions():  reader-driven range (data-v, 0 to 5): themes of real questions tested, eight questions each. A hemicycle of
//                40 seats; a tested theme shows the outcome of each question = OUT (right with the right page, "I don't know",
//                wrong), the others stay dotted. Counts = tally(v).
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './iapublique-strings.mjs';

export const STRINGS = DRAWN;
const NIGHT = '#0B0F14';
const PANEL = '#12181F';
const EDGE = '#35404C';
const PAPER = '#F1ECE1';
const WALL = '#D8D0BF';
const INK = '#12161C';
const TEAL = '#4FD8C4';
const CORAL = '#FF8A73';
const GOLD = '#F4C95D';
const LILAC = '#B9ABFF';
const STONE = '#96A1AC';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const num = (c, n) => (c.rtl ? I(n) : String(n));
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, d, fill, stroke = 'none', sw = 1, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, stroke, sw, dash, fill = 'none') => `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
// an arc of a circle centred on (cx, cy), from angle a to angle b (degrees, counter-clockwise from the right), over the top
const arc = (c, cx, cy, r, a, b, color, sw, extra = '') => {
  const p = (d) => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)];
  const [x1, y1] = p(a); const [x2, y2] = p(b);
  return `<path d="M ${f1(c.X(x1))} ${f1(y1)} A ${r} ${r} 0 0 ${c.rtl ? 0 : 1} ${f1(c.X(x2))} ${f1(y2)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
};
// wraps on an estimated width; French spacing before ? ! : ; stays with its word. Too many lines are reported to globalThis.__over.
const cut = (c, str, w, size) => wrap(String(str).replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), Math.floor(w / (size * (c.rtl ? 0.44 : 0.485)))).map((l) => l.replace(/~/g, ' '));
const fit = (c, x, y, str, w, size, n, dy, o = {}) => {
  const L = cut(c, str, w, size);
  if (L.length > n && globalThis.__over) globalThis.__over.push(`${n}<${L.length}: ${str}`);
  return L.slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, { size, ...o })).join('');
};
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + fit(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const footer = (c, t, y) => fit(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + fit(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
// a sheet of the file, drawn around the origin and moved by a CSS animation; `at` is its resting place when nothing animates
const sheet = (at, anim, fill = PAPER) => `<g transform="translate(${f1(at[0])},${f1(at[1])})" style="animation:${anim}"><path d="M -14 -18 L 6 -18 L 14 -10 L 14 18 L -14 18 Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><line x1="-7" y1="-3" x2="7" y2="-3" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><line x1="-7" y1="6" x2="3" y2="6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
// keyframes that carry an element along a polyline at constant speed, fading in and out at the ends
const along = (name, pts) => {
  const d = pts.map((p, i) => (i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
  const total = d.reduce((a, b) => a + b, 0) || 1; let run = 0;
  const frames = pts.map((p, i) => { run += d[i]; const pct = 4 + (run / total) * 88; return `${f1(pct)}%{transform:translate(${f1(p[0])}px,${f1(p[1])}px);opacity:1}`; });
  const a = pts[0]; const z = pts[pts.length - 1];
  return `@keyframes ${name}{0%{transform:translate(${f1(a[0])}px,${f1(a[1])}px);opacity:0}${frames.join('')}100%{transform:translate(${f1(z[0])}px,${f1(z[1])}px);opacity:0}}`;
};
// points along a cubic curve, so that a sheet can follow it
const bez = (p0, p1, p2, p3, n = 16) => Array.from({ length: n + 1 }, (_, k) => {
  const t = k / n; const u = 1 - t; const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((q) => w[0] * p0[q] + w[1] * p1[q] + w[2] * p2[q] + w[3] * p3[q]);
});
// a tick, never mirrored: it reads the same way in every language
const tick = (c, x, y, k, color, sw) => `<path d="M ${f1(c.X(x) - 12 * k)} ${f1(y + 1 * k)} L ${f1(c.X(x) - 3 * k)} ${f1(y + 10 * k)} L ${f1(c.X(x) + 13 * k)} ${f1(y - 9 * k)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const span = (a, b) => { const o = []; for (let v = a; v <= b; v += 1) o.push(v); return o; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ipc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-36}}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}`);
  // the building, seen from above: an office and a server room
  s += rect(c, 80, 404, 520, 200, { fill: PANEL, stroke: WALL, sw: 6 }) + seg(c, 360, 404, 360, 468, WALL, 5) + seg(c, 360, 540, 360, 604, WALL, 5);
  s += rect(c, 124, 474, 120, 60, { fill: NIGHT, stroke: WALL, sw: 3, r: 6 }) + circle(c, 184, 568, 14, { fill: WALL });
  s += rect(c, 470, 436, 76, 136, { fill: 'rgba(79,216,196,.1)', stroke: TEAL, sw: 4, r: 5 });
  [0, 1, 2, 3].forEach((q) => { s += seg(c, 484, 458 + q * 30, 520, 458 + q * 30, EDGE, 6) + `<g style="animation:${P}-bl ${1.8 + q * 0.4}s ease-in-out ${(q * 0.3).toFixed(1)}s infinite">` + circle(c, 534, 458 + q * 30, 4, { fill: TEAL }) + '</g>'; });
  s += curve(c, 'M 244 504 L 470 504', TEAL, 4, ` stroke-dasharray="6 12" style="animation:${P}-dash 1.8s linear infinite"`);
  const way = [[c.X(262), 504], [c.X(450), 504]];
  css.push(along(`${P}-go`, [...way, ...way.slice().reverse()]));
  s += sheet(way[0], `${P}-go 6s linear infinite`);
  // the way out, closed
  s += rect(c, 590, 470, 20, 68, { fill: TEAL, stroke: INK, sw: 3, r: 4 });
  s += seg(c, 632, 504, 850, 504, CORAL, 4, ' stroke-dasharray="4 14" opacity=".55"') + seg(c, 716, 484, 756, 524, CORAL, 6) + seg(c, 756, 484, 716, 524, CORAL, 6);
  s += rect(c, 860, 436, 260, 136, { fill: 'none', stroke: EDGE, sw: 3, r: 16, dash: '8 8' });
  [0, 1, 2].forEach((q) => { s += circle(c, 940 + q * 50, 504, 9, { fill: EDGE }); });
  s += tx(c, 1120, 650, t.here, { size: 30, fill: TEAL, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the floor plan: which way the file goes ────────────────────────────
export const WAYS = ['telephone', 'contrat', 'surplace'];
const WAY_DEF = 'telephone';
// does the file cross the outer wall of the building?
export const LEAVES = { telephone: true, contrat: true, surplace: false };
const WCOL = { telephone: CORAL, contrat: GOLD, surplace: TEAL };
const WTINT = { telephone: 'rgba(255,138,115,.1)', contrat: 'rgba(244,201,93,.1)', surplace: 'rgba(79,216,196,.12)' };

export function trajet(t, rtl, st = WAY_DEF) {
  const c = ctx(rtl); const P = 'ipt'; const css = []; const H = 1150;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-dash{to{stroke-dashoffset:-40}}@keyframes ${P}-bl{0%,100%{opacity:.3}50%{opacity:1}}`);
  WAYS.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => WAYS.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-leaves="${LEAVES[k] ? 1 : 0}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  // one line that says the route
  each((k, i) => fit(c, 80, 174, t.ways[i], 1040, 28, 1, 0, { fill: WCOL[k] }));
  // the plan: outer wall, two inner walls with their doors
  const X0 = 80; const X1 = 740; const Y0 = 200; const Y1 = 640; const XW = 470; const YW = 424;
  s += rect(c, X0, Y0, X1 - X0, Y1 - Y0, { fill: PANEL, stroke: WALL, sw: 7 });
  s += seg(c, XW, Y0, XW, 376, WALL, 5) + seg(c, XW, 446, XW, Y1, WALL, 5) + seg(c, 566, YW, X1, YW, WALL, 5);
  s += tx(c, 104, 248, t.rooms[0], { size: 28, fill: C.fg55 }) + tx(c, 580, 398, t.rooms[1], { size: 28, fill: C.fg55 }) + tx(c, 492, 620, t.rooms[2], { size: 28, fill: C.fg55 });
  // the desk, the file, the phone and the member of staff
  s += rect(c, 150, 380, 150, 64, { fill: NIGHT, stroke: WALL, sw: 3, r: 6 });
  s += rect(c, 168, 391, 32, 42, { fill: PAPER, stroke: INK, sw: 2, r: 3 }) + seg(c, 176, 404, 192, 404, INK, 3) + seg(c, 176, 415, 187, 415, INK, 3);
  s += rect(c, 250, 394, 22, 38, { fill: NIGHT, stroke: STONE, sw: 3, r: 5 });
  s += circle(c, 225, 486, 16, { fill: WALL }) + shape(c, 'M 197 540 Q 197 506 225 506 Q 253 506 253 540 Z', WALL);
  // the machine in the server room, and the body's network exit on the outer wall
  s += rect(c, 640, 486, 70, 90, { fill: NIGHT, stroke: STONE, sw: 3, r: 4 }) + [0, 1, 2].map((q) => seg(c, 653, 508 + q * 23, 684, 508 + q * 23, EDGE, 6)).join('');
  s += rect(c, 726, 442, 28, 40, { fill: NIGHT, stroke: STONE, sw: 3, r: 4 });
  // outside the building
  s += tx(c, 960, 218, t.outside, { size: 28, fill: STONE, anchor: 'middle' });
  const NY = [236, 420];
  NY.forEach((y, q) => { s += rect(c, 800, y, 320, 86, { fill: 'none', stroke: EDGE, sw: 3, r: 14, dash: '8 8' }) + tx(c, 960, y + 53, t.nodes[q], { size: 28, fill: C.fg55, anchor: 'middle' }); });
  const lit = (q, col, tint) => rect(c, 800, NY[q], 320, 86, { fill: NIGHT, stroke: 'none', r: 14 }) + rect(c, 800, NY[q], 320, 86, { fill: tint, stroke: col, sw: 4, r: 14 }) + tx(c, 960, NY[q] + 53, t.nodes[q], { size: 28, fill: col, anchor: 'middle' });
  const phone = bez([272, 400], [400, 250], [620, 230], [800, 279]);
  const ROUTE = { telephone: phone, contrat: [[300, 412], [533, 412], [533, 462], [800, 462]], surplace: [[300, 412], [533, 412], [533, 531], [640, 531]] };
  each((k, i) => {
    const col = WCOL[k]; let g = '';
    if (k === 'telephone') {
      g += curve(c, 'M 272 400 C 400 250 620 230 800 279', col, 5, ` stroke-dasharray="3 13" style="animation:${P}-dash 1.6s linear infinite"`);
      g += `<g class="${P}-an" style="animation:${P}-bl 1.8s ease-in-out infinite">` + ring(c, 261, 413, 31, col, 3, '6 8') + '</g>';
      const hit = phone.reduce((a, p) => (Math.abs(p[0] - X1) < Math.abs(a[0] - X1) ? p : a));
      g += circle(c, X1, hit[1], 11, { fill: col, stroke: INK, sw: 3 }) + lit(0, col, WTINT[k]);
    }
    if (k === 'contrat') {
      g += curve(c, 'M 300 412 L 533 412 L 533 462 L 800 462', col, 5, ` stroke-dasharray="12 10" style="animation:${P}-dash 1.8s linear infinite"`);
      g += rect(c, 726, 442, 28, 40, { fill: col, stroke: INK, sw: 3, r: 4 }) + lit(1, col, WTINT[k]);
    }
    if (k === 'surplace') {
      g += rect(c, X0, Y0, X1 - X0, Y1 - Y0, { fill: 'none', stroke: col, sw: 7 });
      g += curve(c, 'M 300 412 L 533 412 L 533 531 L 640 531', col, 5, ` stroke-dasharray="12 10" style="animation:${P}-dash 1.8s linear infinite"`);
      g += rect(c, 640, 486, 70, 90, { fill: WTINT[k], stroke: col, sw: 4, r: 4 });
      g += [0, 1, 2].map((q) => `<g class="${P}-an" style="animation:${P}-bl ${1.6 + q * 0.4}s ease-in-out ${(q * 0.3).toFixed(1)}s infinite">` + circle(c, 697, 508 + q * 23, 4, { fill: col }) + '</g>').join('');
      g += rect(c, 726, 442, 28, 40, { fill: NIGHT, stroke: col, sw: 3, r: 4 }) + seg(c, 733, 451, 747, 473, col, 4) + seg(c, 747, 451, 733, 473, col, 4);
    }
    g += fit(c, 960, 566, t.marks[i], 320, 28, 2, 36, { fill: col, anchor: 'middle' });
    // the file itself, following the route
    const way = ROUTE[k].map(([x, y]) => [c.X(x), y]);
    css.push(along(`${P}-go-${k}`, k === 'surplace' ? [...way, ...way.slice().reverse()] : way));
    g += sheet(way[0], `${P}-go-${k} ${k === 'surplace' ? 7 : 5.5}s linear infinite`);
    return g;
  });
  // what each route means
  const RY = 712;
  [0, 1, 2].forEach((q) => { s += seg(c, 80, RY + q * 118 - 44, 1120, RY + q * 118 - 44, 'rgba(255,255,255,.1)', 2) + tx(c, 80, RY + q * 118, t.rows[q], { size: 30, fill: C.fg, weight: 500 }); });
  each((k) => [0, 1, 2].map((q) => fit(c, 330, RY + q * 118, t.cells[k][q], 790, 29, 2, 38, { fill: WCOL[k] })).join(''));
  s += footer(c, t, 1058);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. six bands: what the AI prepares, and the step that stays with a person ─
export const USES = ['questions', 'courrier', 'formulaire', 'resume', 'brouillon', 'public'];
export const U_ON = ['questions', 'courrier'];
// uses kept; there is one human step for each, and no decision taken by the AI alone
export const kept = (st) => USES.filter((k) => st[k]);

export function signature(t, rtl, on0 = U_ON) {
  const c = ctx(rtl); const P = 'ips'; const css = []; const H = 1436;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-dash{to{stroke-dashoffset:-36}}@keyframes ${P}-sign{0%{stroke-dashoffset:420}55%,100%{stroke-dashoffset:0}}@keyframes ${P}-bl{0%,100%{opacity:.5}50%{opacity:1}}`);
  USES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  s += tx(c, 80, 176, t.cols[0], { size: 28, fill: LILAC }) + tx(c, 640, 176, t.cols[1], { size: 28, fill: GOLD });
  USES.forEach((k, i) => {
    const y = 196 + i * 150; const ty = y + 84; const live = on0.includes(k);
    s += seg(c, 80, y, 1120, y, 'rgba(255,255,255,.1)', 2);
    // kept: the draft travels to the gate, then a person takes it
    let g = tx(c, 80, y + 42, t.uses[i], { size: 32, fill: C.fg, weight: 500 });
    g += rect(c, 80, ty - 20, 40, 40, { fill: NIGHT, stroke: LILAC, sw: 3, r: 8 }) + [0, 1, 2, 3].map((q) => circle(c, 92 + (q % 2) * 16, ty - 8 + Math.floor(q / 2) * 16, 3.5, { fill: LILAC })).join('');
    g += curve(c, `M 134 ${ty} L 566 ${ty}`, LILAC, 4, ` stroke-dasharray="4 14" style="animation:${P}-dash 1.8s linear infinite"`);
    css.push(along(`${P}-go${i}`, [[c.X(152), ty], [c.X(548), ty]]));
    g += sheet([c.X(152), ty], `${P}-go${i} ${(4.2 + (i % 3) * 0.5).toFixed(1)}s linear ${(i * 0.4).toFixed(1)}s infinite`);
    g += rect(c, 580, ty - 28, 10, 56, { fill: PAPER, stroke: 'none', r: 3 });
    g += circle(c, 628, ty - 12, 12, { fill: GOLD }) + shape(c, `M 608 ${ty + 26} Q 608 ${ty + 4} 628 ${ty + 4} Q 648 ${ty + 4} 648 ${ty + 26} Z`, GOLD);
    g += curve(c, `M 676 ${ty + 8} C 700 ${ty - 30} 716 ${ty + 30} 744 ${ty + 2} C 768 ${ty - 22} 782 ${ty + 26} 812 ${ty + 2} C 836 ${ty - 16} 852 ${ty + 18} 884 ${ty + 4} L 980 ${ty + 4}`, GOLD, 4, ` stroke-dasharray="420" style="animation:${P}-sign ${(3.6 + (i % 2) * 0.6).toFixed(1)}s ease-in-out ${(i * 0.3).toFixed(1)}s infinite"`);
    g += circle(c, 1080, ty, 26, { fill: 'rgba(244,201,93,.12)', stroke: GOLD, sw: 4 }) + tick(c, 1080, ty, 1, GOLD, 5);
    g += fit(c, 80, y + 134, t.prepares[i], 500, 29, 1, 0, { fill: LILAC }) + fit(c, 640, y + 134, t.human[i], 480, 29, 1, 0, { fill: GOLD });
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${live ? 1 : 0}">${g}</g>`;
    // not kept
    let o = tx(c, 80, y + 42, t.uses[i], { size: 32, fill: STONE });
    o += rect(c, 80, ty - 20, 40, 40, { fill: NIGHT, stroke: EDGE, sw: 3, r: 8 }) + seg(c, 134, ty, 1120, ty, EDGE, 3, ' stroke-dasharray="3 13"');
    o += tx(c, 80, y + 134, t.off, { size: 29, fill: STONE });
    s += `<g class="${P}-t ${P}-d ${P}-off-${k}" opacity="${live ? 0 : 1}">${o}</g>`;
  });
  // the tally: one mark per use kept, and a row that stays empty
  const PY = 1116;
  s += rect(c, 80, PY, 1040, 160, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  s += fit(c, 112, PY + 62, t.tally[0], 500, 30, 1, 0, { fill: C.fg }) + fit(c, 112, PY + 126, t.tally[1], 500, 30, 1, 0, { fill: C.fg });
  USES.forEach((k, i) => {
    const x = 650 + i * 62; const live = on0.includes(k);
    s += ring(c, x, PY + 52, 18, STONE, 3, '5 6') + circle(c, x, PY + 116, 18, { fill: 'none', stroke: EDGE, sw: 3 });
    s += `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${live ? 1 : 0}"><g class="${P}-an" style="animation:${P}-bl ${(2.2 + (i % 3) * 0.4).toFixed(1)}s ease-in-out infinite">` + circle(c, x, PY + 52, 19, { fill: GOLD, stroke: INK, sw: 2 }) + tick(c, x, PY + 52, 0.75, INK, 4) + '</g></g>';
  });
  s += tx(c, 1090, PY + 134, num(c, 0), { size: 56, font: 'serif', fill: TEAL, anchor: 'end' });
  s += footer(c, t, 1336);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the hemicycle: what the question set lights up ─────────────────────
export const THEMES = 5;
export const PER = 8;
export const TOTAL = THEMES * PER;
const Q_DEF = 1;
// outcome of each question of each theme (constructed): 0 right with the right page, 1 "I don't know", 2 wrong
export const OUT = [
  [0, 0, 1, 0, 0, 2, 0, 0],
  [0, 1, 0, 0, 2, 0, 1, 0],
  [0, 0, 0, 1, 0, 0, 0, 0],
  [2, 0, 0, 1, 0, 2, 0, 0],
  [0, 0, 2, 0, 0, 0, 1, 0],
];
export const tally = (v) => {
  const r = [0, 0, 0];
  OUT.slice(0, v).forEach((w) => w.forEach((o) => { r[o] += 1; }));
  return { ok: r[0], idk: r[1], bad: r[2], tested: v * PER, left: TOTAL - v * PER };
};

export function questions(t, rtl, v0 = Q_DEF) {
  const c = ctx(rtl); const P = 'ipq'; const css = []; const H = 1276;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.3}50%{opacity:.95}}@keyframes ${P}-pulse{0%,100%{opacity:1}50%{opacity:.5}}@keyframes ${P}-spin{to{stroke-dashoffset:-56}}`);
  const when = (cls, vs) => { if (vs.length) css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${cls}`).join(',')}{opacity:1}`); };
  const CX = 600; const CY = 650; const RAD = [200, 262, 324, 386];
  const pt = (r, a) => [CX + r * Math.cos((a * Math.PI) / 180), CY - r * Math.sin((a * Math.PI) / 180)];
  const mid = (k) => 162 - k * 36;
  // the floor of the hemicycle, the rostrum and the lines between themes
  s += seg(c, 150, CY + 32, 1050, CY + 32, EDGE, 4);
  s += `<path d="M ${f1(c.X(CX - 140))} ${CY + 32} A 140 140 0 0 ${c.rtl ? 0 : 1} ${f1(c.X(CX + 140))} ${CY + 32} Z" fill="${PANEL}" stroke="${EDGE}" stroke-width="3"/>`;
  for (let k = 1; k < THEMES; k += 1) { const a = 180 - k * 36; const [x1, y1] = pt(172, a); const [x2, y2] = pt(416, a); s += seg(c, x1, y1, x2, y2, EDGE, 2); }
  s += tx(c, CX, CY + 20, t.tested, { size: 28, fill: STONE, anchor: 'middle' });
  // the seats, theme by theme
  for (let k = 0; k < THEMES; k += 1) {
    const a = mid(k); let lit = ''; let dark = '';
    RAD.forEach((r, j) => [0, 1].forEach((sd) => {
      const [x, y] = pt(r, a + (sd ? -6.5 : 6.5)); const o = OUT[k][j * 2 + sd];
      dark += `<g class="${P}-an" style="animation:${P}-bl ${(2.2 + ((j + sd + k) % 4) * 0.4).toFixed(1)}s ease-in-out ${((j * 2 + sd) * 0.15).toFixed(2)}s infinite">` + ring(c, x, y, 16, STONE, 3, '4 6') + '</g>';
      if (o === 0) lit += `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="16" fill="${TEAL}"/>`;
      if (o === 1) lit += ring(c, x, y, 15, GOLD, 4, 'none', NIGHT) + seg(c, x - 7, y, x + 7, y, GOLD, 4);
      if (o === 2) lit += `<g class="${P}-an" style="animation:${P}-pulse 1.6s ease-in-out infinite"><circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="16" fill="${CORAL}"/>` + seg(c, x - 6, y - 6, x + 6, y + 6, INK, 4) + seg(c, x - 6, y + 6, x + 6, y - 6, INK, 4) + '</g>';
    }));
    lit += arc(c, CX, CY, 420, a + 15, a - 15, TEAL, 5);
    dark += arc(c, CX, CY, 420, a + 15, a - 15, EDGE, 4, ' stroke-dasharray="3 11"');
    const [nx, ny] = pt(454, a);
    lit += tx(c, nx, ny + 10, num(c, k + 1), { size: 30, fill: TEAL, anchor: 'middle', weight: 500 });
    dark += tx(c, nx, ny + 10, num(c, k + 1), { size: 30, fill: STONE, anchor: 'middle' });
    // the theme, named under the hemicycle
    const x = 80 + k * 211; const label = `${num(c, k + 1)} · ${t.themes[k]}`;
    lit += rect(c, x, 706, 196, 56, { fill: 'rgba(79,216,196,.1)', stroke: TEAL, sw: 3, r: 10 }) + tx(c, x + 98, 744, label, { size: 28, fill: C.fg, anchor: 'middle' });
    dark += rect(c, x, 706, 196, 56, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '4 8' }) + tx(c, x + 98, 744, label, { size: 28, fill: STONE, anchor: 'middle' });
    when(`${P}-l-${k}`, span(k + 1, THEMES));
    when(`${P}-u-${k}`, span(0, k));
    s += `<g class="${P}-t ${P}-x ${P}-l-${k}" opacity="${v0 > k ? 1 : 0}">${lit}</g><g class="${P}-t ${P}-x ${P}-u-${k}" opacity="${v0 > k ? 0 : 1}">${dark}</g>`;
  }
  // three counts, with the seat that stands for each
  const KIND = [['ok', TEAL], ['idk', GOLD], ['bad', CORAL]];
  KIND.forEach(([, col], q) => {
    const x = 80 + q * 352; const gx = x + 290; const gy = 838;
    s += rect(c, x, 786, 336, 136, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + fit(c, x + 24, 902, t.kinds[q], 290, 28, 1, 0, { fill: C.fg70 });
    if (q === 0) s += circle(c, gx, gy, 18, { fill: col });
    if (q === 1) s += circle(c, gx, gy, 17, { fill: NIGHT, stroke: col, sw: 4 }) + seg(c, gx - 8, gy, gx + 8, gy, col, 4);
    if (q === 2) s += circle(c, gx, gy, 18, { fill: col }) + seg(c, gx - 7, gy - 7, gx + 7, gy + 7, INK, 4) + seg(c, gx - 7, gy + 7, gx + 7, gy - 7, INK, 4);
  });
  s += rect(c, 80, 1046, 1040, 76, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + `<g class="${P}-an" style="animation:${P}-spin 2.4s linear infinite">` + ring(c, 124, 1084, 17, LILAC, 5, '18 10') + '</g>' + fit(c, 164, 1094, t.update, 930, 29, 1, 0, { fill: C.fg });
  // one reading per number of themes tested
  for (let v = 0; v <= THEMES; v += 1) {
    const r = tally(v); const state = v === 0 ? 0 : v === THEMES ? 2 : 1;
    when(`${P}-v-${v}`, [v]);
    let g = tx(c, CX, CY - 22, c.rtl ? I(`${r.tested}/${TOTAL}`) : `${r.tested}/${TOTAL}`, { size: 58, font: 'serif', fill: C.fg, anchor: 'middle' });
    KIND.forEach(([key, col], q) => { g += tx(c, 104 + q * 352, 864, num(c, r[key]), { size: 72, font: 'serif', fill: col }); });
    g += fit(c, 80, 974, t.unknown[state](num(c, r.left), num(c, TOTAL)), 1040, 32, 1, 0, { fill: state === 2 ? TEAL : CORAL }) + fit(c, 80, 1016, t.hint[state], 1040, 29, 1, 0, { fill: C.fg70 });
    s += `<g class="${P}-t ${P}-x ${P}-v-${v}" data-tested="${r.tested}" data-right="${r.ok}" data-unsure="${r.idk}" data-wrong="${r.bad}" opacity="${v === v0 ? 1 : 0}">${g}</g>`;
  }
  s += footer(c, t, 1182);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
export function trajetControls(locale) {
  const t = lang(locale).trajet;
  return { type: 'choice', label: t.label, default: WAY_DEF, options: WAYS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[WAYS.indexOf(st)] };
}
export function signatureControls(locale) {
  const t = lang(locale).signature;
  return { type: 'toggles', label: t.label, options: USES.map((value, i) => ({ value, label: t.options[i], on: U_ON.includes(value) })), readout: (st) => { const on = USES.map((k, i) => (st[k] ? i : -1)).filter((i) => i >= 0); return on.length ? t.say(on.length, on.map((i) => t.steps[i])) : t.none; } };
}
export function questionsControls(locale) {
  const t = lang(locale).questions; const ar = locale === 'ar';
  return { type: 'range', label: t.label, min: 0, max: THEMES, step: 1, default: Q_DEF, format: (v) => (ar ? I(v * PER) : `${v * PER}`), readout: (v) => { const r = tally(v); return v === 0 ? t.zero : v === THEMES ? t.all(r) : t.say(r); } };
}
