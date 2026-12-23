// Bespoke animated figures for the 2027 post "créer une application avec IA" (prototype to live app).
//  coverArt(): the cover; ten people walk towards a phone screen that is only the top slab of an
//              exploded stack; the slabs under it (access, data, network, accounts) fill one by one.
//  pont():     reader-driven choice (data-choice): the prototype as a cardboard bridge over a ravine. The
//              load changes (one person, a team, customers, orders); the cardboard sags, wooden props or a
//              steel truss and piers appear. The strata under the ravine say what it carries, what gives
//              way first and what must exist. Principle diagram.
//  iceberg():  reader-driven toggles (data-t-*): a phone on the tip of an iceberg of eight hidden parts.
//              Each part in place becomes solid; the phone straightens and the gauge climbs with the count
//              (CSS variables). Constructed example as default state.
//  deuxtel():  reader-driven choice (data-choice): five tests with two phones, two accounts and the data
//              between them; a packet travels, is stopped, waits or comes back. Constructed example.
// Logical coordinates, mirrored in RTL. CSS-only animation. The states are switched only when the SVG is
// inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const AMBER = 'rgba(242,181,68,0.16)';
const TINT = 'rgba(242,181,68,0.08)';
const DARK = '#0b0b0b';
const ICE = '#2a1f0c';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const num = (c, n) => (c.rtl ? I(n) : String(n));
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const lines = (c, x, y, str, max, n, dy, o) => wrap(str, max).slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, o)).join('');
const footer = (c, t, y) => tx(c, 80, y, t.line1, { size: 15, fill: C.fg }) + tx(c, 80, y + 27, t.note, { size: 12, font: 'mono', fill: C.fg55 });
const pt = (c, pts) => pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ');
const poly = (c, pts, fill, stroke, extra = '') => `<polygon points="${pt(c, pts)}" fill="${fill}" stroke="${stroke}"${extra}/>`;
const line = (c, pts, color, sw = 1.4, extra = '') => `<polyline points="${pt(c, pts)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
// a tick, drawn unmirrored so it reads the same in RTL
const tick = (c, x, y, color, k = 1) => { const a = c.X(x); return `<polyline points="${f1(a - 6 * k)},${f1(y)} ${f1(a - 1 * k)},${f1(y + 5 * k)} ${f1(a + 7 * k)},${f1(y - 6 * k)}" fill="none" stroke="${color}" stroke-width="${1.8 * k}"/>`; };
const cross = (c, x, y, color, k = 1) => { const a = c.X(x); return `<path d="M ${f1(a - 5 * k)} ${f1(y - 5 * k)} L ${f1(a + 5 * k)} ${f1(y + 5 * k)} M ${f1(a + 5 * k)} ${f1(y - 5 * k)} L ${f1(a - 5 * k)} ${f1(y + 5 * k)}" fill="none" stroke="${color}" stroke-width="${1.8 * k}"/>`; };
const person = (c, x, y, color) => circle(c, x, y - 34, 6, { stroke: color, sw: 1.8 }) + line(c, [[x, y - 28], [x, y - 13]], color, 2) + line(c, [[x - 7, y], [x, y - 13], [x + 7, y]], color, 2) + line(c, [[x - 7, y - 19], [x, y - 25], [x + 7, y - 19]], color, 2);
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}.${P}-t{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'aic'; const css = []; const H = 670; const sg = rtl ? -1 : 1;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.2, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 174 + i * 68, l, { size: 58, font: 'serif', fill: C.fg }); });
  s += lines(c, 80, 290, t.subtitle, 100, 2, 25, { size: 17, fill: C.fg55 });
  // ten people on their way
  const GY = 560;
  s += seg(c, 80, GY + 2, 560, GY + 2, C.fg35, '', 1.4);
  css.push(`@keyframes ${P}-wk{0%,100%{transform:translate(0px,0px)}25%{transform:translate(${6 * sg}px,-5px)}50%{transform:translate(${12 * sg}px,0px)}75%{transform:translate(${6 * sg}px,-4px)}}`);
  for (let i = 0; i < 10; i += 1) s += `<g style="animation:${P}-wk ${f1(2 + (i % 3) * 0.3)}s ease-in-out ${f1(i * 0.13)}s infinite">` + person(c, 100 + i * 40, GY, i === 9 ? C.accent : C.fg70) + '</g>';
  s += tx(c, 80, GY + 36, t.people, { size: 15, fill: C.fg70 });
  // the exploded stack: the screen on top, what carries it underneath
  const CX = 780; const SY = (i) => 386 + i * 56;
  const slab = (y) => [[CX - 150, y + 24], [CX + 80, y + 24], [CX + 150, y - 24], [CX - 80, y - 24]];
  [[CX - 150, 24], [CX + 80, 24], [CX + 150, -24]].forEach(([x, d]) => { s += seg(c, x, SY(0) + d, x, SY(4) + d, C.line2, '2 6'); });
  css.push(`@keyframes ${P}-hang{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}`);
  for (let i = 4; i >= 0; i -= 1) {
    const y = SY(i);
    if (i === 0) {
      s += `<g style="animation:${P}-hang 4s ease-in-out infinite">` + poly(c, slab(y), '#1d160a', C.accent, ' stroke-width="2.4"') + poly(c, [[CX - 98, y + 12], [CX - 10, y + 12], [CX + 26, y - 12], [CX - 62, y - 12]], AMBER, 'none') + seg(c, CX + 20, y + 6, CX + 72, y + 6, C.fg70, '', 2) + seg(c, CX + 36, y - 6, CX + 88, y - 6, C.fg35, '', 2) + '</g>';
    } else {
      const a = 14 + i * 14;
      css.push(`@keyframes ${P}-f${i}{0%,${a}%{opacity:0}${a + 8}%,92%{opacity:1}100%{opacity:0}}`);
      s += poly(c, slab(y), DARK, C.fg55, ' stroke-width="1.4" stroke-dasharray="5 6"') + `<g style="animation:${P}-f${i} 10s ease-in-out infinite" opacity="${i < 3 ? 1 : 0}">` + poly(c, slab(y), ICE, C.accent, ' stroke-width="1.8"') + '</g>';
    }
    s += tx(c, CX + 172, y + 5, t.slabs[i], { size: 16, fill: i === 0 ? C.accent : C.fg70 });
  }
  s += line(c, [[500, GY - 60], [572, SY(0) + 70], [612, SY(0) + 30]], C.accent, 1.8, ' stroke-dasharray="4 5"') + line(c, [[604, SY(0) + 44], [613, SY(0) + 29], [596, SY(0) + 32]], C.accent, 1.8);
  s += text(c, 80, 646, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, letter: rtl ? 0 : 2 });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the cardboard bridge ───────────────────────────────────────────────
export const LOADS = ['seul', 'equipe', 'clients', 'commandes'];
const L_DEF = 'clients';

export function pont(t, rtl) {
  const c = ctx(rtl); const P = 'aip'; const css = []; const H = 770;
  const Y = 356; const A = 300; const B = 900; const FLOOR = 500;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .45s ease}div>svg .${P}-l{opacity:0}@keyframes ${P}-sw{0%,100%{transform:translateY(0px)}50%{transform:translateY(5px)}}@keyframes ${P}-st{0%,100%{transform:translateX(-5px)}50%{transform:translateX(5px)}}`);
  // the ravine
  s += poly(c, [[80, Y], [A, Y], [A - 14, Y + 60], [A + 10, Y + 104], [A + 34, FLOOR], [80, FLOOR]], '#101010', C.line2) + poly(c, [[1120, Y], [B, Y], [B + 16, Y + 52], [B - 8, Y + 98], [B - 30, FLOOR], [1120, FLOOR]], '#101010', C.line2);
  // left bank: the prototype; right bank: the customers' side
  s += rect(c, 152, 218, 76, 136, { stroke: C.accent, sw: 2, r: 10, fill: '#000' }) + rect(c, 163, 236, 54, 34, { stroke: 'none', fill: AMBER }) + seg(c, 165, 284, 215, 284, C.fg70, '', 2) + seg(c, 165, 296, 200, 296, C.fg35, '', 2) + rect(c, 165, 314, 50, 20, { stroke: C.accent, fill: TINT });
  s += tx(c, 186, Y + 34, t.banks[0], { size: 16, fill: C.fg, anchor: 'middle' }) + lines(c, 186, Y + 60, t.banks[1], 22, 2, 20, { size: 13.5, fill: C.fg70, anchor: 'middle' });
  s += poly(c, [[940, 270], [1090, 270], [1078, 238], [952, 238]], AMBER, C.accent, ' stroke-width="1.6"') + rect(c, 954, 270, 122, 84, { stroke: C.fg70, sw: 1.6, fill: '#000' }) + rect(c, 1030, 296, 30, 58, { stroke: C.fg70, sw: 1.4 }) + rect(c, 970, 292, 44, 32, { stroke: C.fg35 });
  s += tx(c, 1015, Y + 34, t.banks[2], { size: 16, fill: C.fg, anchor: 'middle' }) + lines(c, 1015, Y + 60, t.banks[3], 22, 2, 20, { size: 13.5, fill: C.fg70, anchor: 'middle' });
  const deck = (sag, color, dash) => {
    const p = (k, n) => { const u = k / n; return [A + (B - A) * u, Y + 4 * sag * u * (1 - u)]; };
    const top = []; const low = []; const zig = [];
    for (let k = 0; k <= 30; k += 1) { const [x, y] = p(k, 30); top.push([x, y]); low.push([x, y + 20]); zig.push([x, y + (k % 2 ? 18 : 2)]); }
    return line(c, top, color, 2.2, dash) + line(c, low, color, 2.2, dash) + line(c, zig, color, 1.1, dash);
  };
  const at = (sag, x) => { const u = (x - A) / (B - A); return Y + 4 * sag * u * (1 - u); };
  const truss = () => {
    let g = seg(c, A, Y, B, Y, C.accent, '', 6) + seg(c, 360, Y - 84, 840, Y - 84, C.accent, '', 4) + seg(c, A, Y, 360, Y - 84, C.accent, '', 4) + seg(c, B, Y, 840, Y - 84, C.accent, '', 4);
    for (let k = 0; k <= 4; k += 1) { const x = 360 + k * 120; g += seg(c, x, Y - 84, x, Y, C.accent, '', 2); if (k < 4) g += (k < 2 ? seg(c, x, Y - 84, x + 120, Y, C.accent, '', 1.6) : seg(c, x, Y, x + 120, Y - 84, C.accent, '', 1.6)); }
    return g;
  };
  LOADS.forEach((k, i) => {
    s += `<g class="${P}-t ${P}-l ${P}-l${i}" opacity="${k === L_DEF ? 1 : 0}">`;
    const swing = (inner, d) => `<g style="animation:${P}-sw ${d}s ease-in-out infinite">${inner}</g>`;
    const steps = (inner) => `<g style="animation:${P}-st 3.4s ease-in-out infinite">${inner}</g>`;
    if (i === 0) {
      s += swing(deck(10, C.fg70, '') + person(c, 600, at(10, 600) - 4, C.accent), 4);
    } else if (i === 1) {
      s += deck(22, C.fg70, '') + seg(c, 450, at(22, 450) + 20, 420, FLOOR, '#a9814a', '', 6) + seg(c, 750, at(22, 750) + 20, 780, FLOOR, '#a9814a', '', 6);
      s += steps([440, 520, 600, 680, 760].map((x) => person(c, x, at(22, x) - 4, C.fg)).join(''));
    } else {
      s += swing(deck(i === 2 ? 70 : 92, C.fg35, ' stroke-dasharray="6 5"'), 3) + truss();
      if (i === 3) [480, 720].forEach((x) => { s += poly(c, [[x - 12, Y + 4], [x + 12, Y + 4], [x + 22, FLOOR], [x - 22, FLOOR]], ICE, C.accent, ' stroke-width="2"'); });
      const n = i === 2 ? 8 : 10;
      let g = '';
      for (let m = 0; m < n; m += 1) {
        const x = 600 + (m - (n - 1) / 2) * 50;
        g += person(c, x, Y - 5, C.fg) + (i === 2 ? rect(c, x + 8, Y - 24, 11, 14, { stroke: C.accent, fill: '#000', sw: 1.4 }) : rect(c, x + 7, Y - 24, 16, 16, { stroke: C.accent, fill: ICE, sw: 1.4 }) + seg(c, x + 7, Y - 16, x + 23, Y - 16, C.accent));
      }
      s += steps(g);
    }
    s += tx(c, 600, 166, t.loads[i], { size: 20, fill: C.fg, anchor: 'middle', weight: 500 }) + lines(c, 600, 196, t.deck[i], 64, 2, 22, { size: 16, fill: C.accent, anchor: 'middle' });
    // the strata
    t.strata[i].forEach((str, m) => { s += lines(c, 330, FLOOR + 28 + m * 60 + (wrap(str, 110).length > 1 ? 0 : 10), str, 110, 2, 22, { size: 16.5, fill: m === 1 ? C.fg70 : C.fg }); });
    s += '</g>';
    css.push(`[data-choice="${k}"] svg .${P}-l${i}{opacity:1}`);
  });
  const wave = (y, a) => { const p = []; for (let k = 0; k <= 26; k += 1) p.push([80 + k * 40, y + Math.sin(k * 1.1 + a) * 3.5]); return line(c, p, C.line2, 1.2); };
  [0, 1, 2, 3].forEach((m) => { s += wave(FLOOR + m * 60, m); });
  t.rows.forEach((l, m) => { s += tx(c, 80, FLOOR + 38 + m * 60, l, { size: 14, font: 'mono', fill: C.accent }); });
  s += footer(c, t, 722);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. the iceberg of hidden parts ────────────────────────────────────────
export const PARTS = ['acces', 'donnees', 'secrets', 'reseau', 'deux', 'maj', 'stores', 'relais'];
export const PARTS_ON = ['acces', 'maj'];

export function iceberg(t, rtl) {
  const c = ctx(rtl); const P = 'aii'; const css = []; const H = 800; const sg = rtl ? -1 : 1;
  const WL = 304; const n0 = PARTS_ON.length;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  const sum = PARTS.map((k) => `var(--${P}-${k},0)`).join(' - ');
  const add = PARTS.map((k) => `var(--${P}-${k},0)`).join(' + ');
  css.push(`.${P}-t{transition:opacity .4s ease,transform .7s cubic-bezier(.3,.8,.3,1)}div>svg .${P}-on{opacity:0}div>svg .${P}-off{opacity:1}div>svg .${P}-tilt{transform-origin:600px 296px;transform:rotate(calc((8 - ${sum}) * ${f1(2.2 * sg)}deg))}div>svg .${P}-mark{transform:translateY(calc((${add}) * -42px))}`);
  css.push(`@keyframes ${P}-sway{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}@keyframes ${P}-wv{0%,100%{transform:translateX(0px)}50%{transform:translateX(-22px)}}@keyframes ${P}-pu{0%,100%{opacity:.45}50%{opacity:1}}`);
  // the phone on the tip, tilted by what is missing (base attribute = default state for the JPG)
  s += `<g class="${P}-t ${P}-tilt" transform="rotate(${f1((8 - n0) * 2.2 * sg)} 600 296)"><g style="animation:${P}-sway 5s ease-in-out infinite;transform-origin:600px 296px">`;
  s += rect(c, 552, 118, 96, 162, { stroke: C.accent, sw: 2.2, r: 12, fill: '#000' }) + rect(c, 564, 136, 72, 46, { stroke: 'none', fill: AMBER }) + seg(c, 566, 198, 634, 198, C.fg70, '', 2) + seg(c, 566, 212, 612, 212, C.fg35, '', 2) + rect(c, 566, 234, 68, 26, { stroke: C.accent, fill: AMBER, r: 4 }) + '</g></g>';
  s += poly(c, [[500, 308], [540, 280], [578, 270], [624, 272], [664, 284], [704, 308]], ICE, C.accent, ' stroke-width="1.4"');
  s += tx(c, 80, 244, t.above, { size: 17, fill: C.fg }) + tx(c, 80, 270, t.aboveSub, { size: 14.5, fill: C.fg70 });
  // the hidden mass
  const Y = [322, 440, 558]; const BH = 112;
  const rowX = [[170, 1030], [214, 986], [330, 870]];
  const lay = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1]];
  PARTS.forEach((k, i) => {
    const [r, q] = lay[i]; const cnt = r === 2 ? 2 : 3; const [x0, x1] = rowX[r]; const w = (x1 - x0) / cnt; const y = Y[r];
    const xa = x0 + q * w; const xb = xa + w; const first = q === 0; const last = q === cnt - 1;
    const pts = [[xa + (first ? 0 : 3), y], [xb - (last ? 0 : 3), y], [xb - (last ? 12 : 3), y + BH * 0.55], [xb - (last ? 30 : 3), y + BH], [xa + (first ? 30 : 3), y + BH], [xa + (first ? 10 : 3), y + BH * 0.5]];
    const mx = (xa + xb) / 2 + (first ? 9 : last ? -9 : 0); const on = PARTS_ON.includes(k);
    const label = c.rtl ? `${num(c, i + 1)} · ${t.parts[i]}` : `${i + 1} · ${t.parts[i]}`;
    const txt = (col, sub) => tx(c, mx, y + 52, label, { size: 17, fill: col, anchor: 'middle', weight: 500 }) + lines(c, mx, y + 78, t.desc[i], 36, 1, 20, { size: 14, fill: sub, anchor: 'middle' });
    s += `<g class="${P}-t ${P}-off ${P}-off-${k}" opacity="${on ? 0 : 1}"><g style="animation:${P}-pu ${f1(3 + (i % 3) * 0.5)}s ease-in-out infinite">` + poly(c, pts, 'none', C.fg55, ' stroke-width="1.4" stroke-dasharray="5 6"') + '</g>' + txt(C.fg70, C.fg55) + '</g>';
    s += `<g class="${P}-t ${P}-on ${P}-on-${k}" opacity="${on ? 1 : 0}">` + poly(c, pts, ICE, C.accent, ' stroke-width="2"') + tick(c, mx, y + 22, C.accent, 1) + txt(C.fg, C.fg) + '</g>';
    css.push(`[data-t-${k}] svg{--${P}-${k}:1}[data-t-${k}] svg .${P}-on-${k}{opacity:1}[data-t-${k}] svg .${P}-off-${k}{opacity:0}`);
  });
  // the water line
  let d = `M -60 ${WL}`; for (let k = 0; k < 34; k += 1) d += ` q 20 ${k % 2 ? 7 : -7} 40 0`;
  s += `<g style="animation:${P}-wv 6s ease-in-out infinite"><path d="${d}" fill="none" stroke="${C.fg70}" stroke-width="1.6"/></g>`;
  s += lines(c, 80, 602, t.below, 24, 3, 23, { size: 16.5, fill: C.fg });
  // the gauge: eight marks, the pointer climbs with the count
  const GX = 1084; const G0 = 666;
  s += seg(c, GX, G0 - 336, GX, G0, C.line2, '', 1.4);
  for (let k = 0; k <= 8; k += 1) s += seg(c, GX - 6, G0 - k * 42, GX + 6, G0 - k * 42, C.fg55, '', 1.4) + tx(c, GX + 16, G0 - k * 42 + 5, num(c, k), { size: 14, font: 'mono', fill: C.fg70 });
  s += `<g class="${P}-t ${P}-mark" transform="translate(0 ${-n0 * 42})">` + poly(c, [[GX - 4, G0], [GX - 20, G0 - 9], [GX - 20, G0 + 9]], C.accent, C.accent) + '</g>';
  s += tx(c, 1120, G0 + 36, t.gauge, { size: 14, fill: C.accent, anchor: 'end' });
  s += footer(c, t, 744);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the two-phones test ────────────────────────────────────────────────
export const TESTS = ['voir', 'meme', 'avion', 'vide', 'depart'];
const D_DEF = 'voir';

export function deuxtel(t, rtl) {
  const c = ctx(rtl); const P = 'aid'; const css = []; const H = 742; const sg = rtl ? -1 : 1;
  const PY = 128; const PH = 366; const AX = 130; const BX = 850; const PW = 220; const MID = 600; const DY = 340;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + tx(c, 80, 96, t.header, { size: 12, font: 'mono', fill: C.accent });
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-l{opacity:0}`);
  // phones
  [[AX, 0], [BX, 1]].forEach(([x, m]) => {
    s += rect(c, x, PY, PW, PH, { stroke: C.fg70, sw: 2, r: 20, fill: '#000' }) + seg(c, x + 84, PY + 16, x + 136, PY + 16, C.fg35, '', 3);
    s += circle(c, x + 36, PY + 52, 12, { stroke: C.accent, sw: 1.8, fill: m ? 'none' : AMBER }) + tx(c, x + 60, PY + 57, t.accounts[m], { size: 16, fill: C.fg, weight: 500 }) + seg(c, x + 18, PY + 78, x + PW - 18, PY + 78, C.line2);
  });
  // the data between them: three discs
  [0, 1, 2].forEach((k) => { const y = DY + 24 - k * 34; s += `<path d="M ${MID - 62} ${y} v 30 a 62 13 0 0 0 124 0 v -30" fill="${DARK}" stroke="${C.fg70}" stroke-width="1.6"/><ellipse cx="${MID}" cy="${y}" rx="62" ry="13" fill="#141414" stroke="${C.fg70}" stroke-width="1.6"/>`; });
  s += tx(c, MID, DY + 96, t.data, { size: 15.5, fill: C.fg70, anchor: 'middle' });
  const anim = (name, frames) => { css.push(`@keyframes ${P}-${name}{${frames}}`); return (inner, dur = 5) => `<g style="animation:${P}-${name} ${dur}s ease-in-out infinite">${inner}</g>`; };
  const dot = (x, y) => rect(c, x - 11, y - 9, 22, 18, { stroke: C.accent, fill: ICE, sw: 1.8, r: 3 }) + seg(c, x - 6, y, x + 6, y, C.accent, '', 1.6);
  const card = (x, y, str, o = {}) => rect(c, x + 18, y, PW - 36, 62, { stroke: o.amber ? C.accent : C.line2, fill: o.amber ? ICE : DARK, r: 6, dash: o.dash || '' }) + lines(c, x + 32, y + (wrap(str, 20).length > 1 ? 27 : 37), str, 20, 2, 20, { size: 15.5, fill: o.dim ? C.fg70 : C.fg });
  const pathA = () => seg(c, AX + PW + 10, DY, MID - 70, DY, C.fg35, '3 6', 1.4);
  const pathB = () => seg(c, MID + 70, DY, BX - 10, DY, C.fg35, '3 6', 1.4);
  const draws = [
    () => { // B asks for A's order and is stopped
      const go = anim('v', `0%,8%{transform:translateX(0px)}40%,62%{transform:translateX(${-100 * sg}px)}85%,100%{transform:translateX(0px)}`);
      let g = pathA() + pathB() + card(AX, PY + 96, t.s.voir[0], { amber: true }) + card(BX, PY + 96, t.s.voir[1]) + card(BX, PY + 176, t.s.voir[2], { dash: '4 5', dim: true });
      g += rect(c, MID + 76, DY - 13, 30, 26, { stroke: C.accent, fill: '#000', sw: 2, r: 4 }) + `<path d="M ${f1(c.X(MID + 91) - 9)} ${DY - 13} v -8 a 9 9 0 0 1 18 0 v 8" fill="none" stroke="${C.accent}" stroke-width="2"/>`;
      return g + go(dot(BX - 26, DY));
    },
    () => { // both press on the same slot
      const ga = anim('ma', `0%,10%{transform:translateX(0px)}40%,100%{transform:translateX(${150 * sg}px)}`);
      const gb = anim('mb', `0%,10%{transform:translateX(0px)}40%,52%{transform:translateX(${-130 * sg}px)}78%,100%{transform:translateX(0px)}`);
      let g = pathA() + pathB() + card(AX, PY + 96, t.s.meme[0], { amber: true }) + card(BX, PY + 96, t.s.meme[0]) + card(AX, PY + 176, t.s.meme[1], { amber: true }) + card(BX, PY + 176, t.s.meme[2], { dim: true });
      return g + ga(dot(AX + PW + 26, DY)) + gb(dot(BX - 26, DY)) + tick(c, AX + PW / 2, PY + 276, C.accent, 2) + cross(c, BX + PW / 2, PY + 276, C.fg70, 1.8);
    },
    () => { // no network on B: the order waits, then leaves once
      const go = anim('a', `0%,45%{transform:translateX(0px)}75%,100%{transform:translateX(${-150 * sg}px)}`);
      const sig = anim('as', '0%,44%{opacity:1}48%,100%{opacity:.15}');
      let g = pathA() + pathB() + card(AX, PY + 96, t.s.avion[0], { amber: true }) + card(BX, PY + 96, t.s.avion[1]) + card(BX, PY + 176, t.s.avion[2], { amber: true });
      const ax = c.X(BX + PW / 2); const ay = PY + 290;
      g += sig(`<path d="M ${f1(ax - 24)} ${ay} H ${f1(ax + 24)} M ${f1(ax + 4)} ${ay} L ${f1(ax - 10)} ${ay - 22} M ${f1(ax + 4)} ${ay} L ${f1(ax - 10)} ${ay + 22} M ${f1(ax - 20)} ${ay} L ${f1(ax - 27)} ${ay - 10} M ${f1(ax - 20)} ${ay} L ${f1(ax - 27)} ${ay + 10}" fill="none" stroke="${C.accent}" stroke-width="3.4" stroke-linecap="round"/>`);
      return g + go(dot(BX - 26, DY));
    },
    () => { // reinstalled phone: what comes back from the data
      const go = anim('r', `0%,10%{transform:translateX(0px);opacity:1}55%{transform:translateX(${130 * sg}px);opacity:1}60%,100%{transform:translateX(${130 * sg}px);opacity:0}`);
      const back = anim('rb', '0%,52%{opacity:0}62%,100%{opacity:1}');
      let g = pathB() + rect(c, BX - 8, PY - 8, PW + 16, PH + 16, { stroke: C.accent, dash: '6 6', r: 26 }) + card(AX, PY + 96, t.s.vide[0]);
      g += card(BX, PY + 96, t.s.vide[1], { dash: '4 5', dim: true }) + back(card(BX, PY + 176, t.s.vide[2], { amber: true }) + card(BX, PY + 256, t.s.vide[3], { amber: true }));
      return g + go(dot(MID + 90, DY));
    },
    () => { // an account is closed: A no longer enters, B carries on
      const go = anim('d', `0%,10%{transform:translateX(0px)}50%,100%{transform:translateX(${-150 * sg}px)}`);
      let g = pathA() + pathB() + card(AX, PY + 96, t.s.depart[0], { dash: '4 5', dim: true }) + card(AX, PY + 176, t.s.depart[1], { dim: true }) + card(BX, PY + 96, t.s.depart[2], { amber: true }) + card(BX, PY + 176, t.s.depart[3], { amber: true });
      return g + cross(c, (AX + PW + 10 + MID - 70) / 2, DY, C.accent, 2.4) + go(dot(BX - 26, DY));
    },
  ];
  TESTS.forEach((k, i) => {
    s += `<g class="${P}-t ${P}-l ${P}-l${i}" opacity="${k === D_DEF ? 1 : 0}">` + draws[i]();
    s += lines(c, MID, 158, t.what[i], 34, 4, 25, { size: 18, fill: C.fg, anchor: 'middle', weight: 500 });
    s += lines(c, 102, 578, t.good[i], 58, 3, 23, { size: 16.5, fill: C.fg }) + lines(c, 632, 578, t.bad[i], 58, 3, 23, { size: 16.5, fill: C.fg70 });
    s += '</g>';
    css.push(`[data-choice="${k}"] svg .${P}-l${i}{opacity:1}`);
  });
  [[80, 0], [610, 1]].forEach(([x, m]) => {
    s += rect(c, x, 520, 510, 124, { stroke: m ? C.line2 : C.accent, fill: m ? 'none' : TINT }) + tx(c, x + 42, 549, t.cols[m], { size: 14, font: 'mono', fill: m ? C.fg70 : C.accent }) + (m ? cross(c, x + 24, 544, C.fg70) : tick(c, x + 24, 544, C.accent));
  });
  s += footer(c, t, 688);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    pont: { label: "Qui s'en sert ?", options: ['Vous seul', 'Votre équipe', "Des clients s'inscrivent", 'Des clients commandent'], read: {
      seul: "Vous seul : le carton suffit. Montrez-le, modifiez-le, jetez une version par jour si cela vous aide ; aucune donnée d'autrui n'est en jeu.",
      equipe: "Votre équipe : quelques étais suffisent, si l'outil ne garde rien de personnel. Une sauvegarde, une personne responsable, et une copie du code dans un dépôt à votre nom.",
      clients: "Des clients s'inscrivent : le carton plie. Dès le premier nom et le premier numéro, il faut des droits vérifiés côté serveur, des sauvegardes essayées et quelqu'un qui répond.",
      commandes: "Des clients commandent : il faut l'acier et les piles. Une commande doit exister une fois et une seule, même sans réseau, même à deux, même pendant une mise à jour.",
    } },
    iceberg: { label: 'Votre prototype a déjà', options: ['Connexion et droits', 'Données sauvegardées', "Clés hors de l'application", 'Sans réseau', 'Deux à la fois', 'Mises à jour', 'Comptes à mon nom', "Quelqu'un qui comprend"],
      parts: ['connexion et droits', 'données sauvegardées', "clés hors de l'application", 'fonctionnement sans réseau', 'deux personnes à la fois', 'mises à jour', 'comptes à votre nom', "quelqu'un qui comprend le code"],
      ask: ["un compte peut-il ouvrir la fiche d'un autre ?", 'qui a déjà restauré une sauvegarde, et quand ?', "quelles clés figurent dans l'application installée ?", "que devient une commande lancée en mode avion ?", 'qui gagne si deux personnes prennent le même créneau ?', 'que deviennent les anciennes données à la prochaine version ?', 'à quelle adresse e-mail chaque compte est-il ouvert ?', 'qui appelez-vous le jour où cela casse ?'],
      count: (n) => (n === 1 ? '1 partie sur 8 en place. ' : `${n} parties sur 8 en place. `), miss: "Encore sous l'eau, à construire : ", first: '. Première question à poser : ', none: "0 partie sur 8 : le prototype montre une idée, et c'est déjà beaucoup. Première question à poser : ", all: "8 parties sur 8 : le prototype est devenu une application. Refaites le test des deux téléphones avant d'ouvrir.", sep: ', ' },
    deuxtel: { label: 'Le test', options: ["Voir la commande de l'autre", 'Le même créneau', 'Mode avion', 'Réinstaller', 'Fermer un accès'], read: {
      voir: "Test 1 sur 5. Avec le compte B, cherchez la commande de A : par la liste, par le lien, par le numéro. Si B la voit, n'ouvrez à personne avant correction.",
      meme: "Test 2 sur 5. Comptez jusqu'à trois et appuyez ensemble sur le dernier créneau. Une seule réservation doit rester, et le perdant doit l'apprendre tout de suite.",
      avion: "Test 3 sur 5. Mettez B en mode avion au milieu d'une commande, validez deux fois, puis rétablissez le réseau. Comptez les commandes : une.",
      vide: "Test 4 sur 5. Désinstallez l'application de B, réinstallez, reconnectez-vous. Ce qui ne revient pas n'existait que dans ce téléphone.",
      depart: "Test 5 sur 5. Fermez le compte A pendant qu'il est ouvert. A doit perdre l'accès, et l'historique de ses commandes doit rester.",
    } },
  },
  en: {
    pont: { label: 'Who uses it?', options: ['You alone', 'Your team', 'Customers sign up', 'Customers order'], read: {
      seul: 'You alone: cardboard is enough. Show it, change it, throw away a version a day if it helps; nobody else’s data is at stake.',
      equipe: 'Your team: a few props are enough, if the tool keeps nothing personal. One backup, one person in charge, and a copy of the code in a repository in your name.',
      clients: 'Customers sign up: the cardboard bends. From the first name and the first phone number, you need rights checked on the server, backups that were tried and someone who answers.',
      commandes: 'Customers order: steel and piers are needed. An order must exist once and only once, even without network, even with two people, even during an update.',
    } },
    iceberg: { label: 'Your prototype already has', options: ['Sign-in and rights', 'Data backed up', 'Keys outside the app', 'No network', 'Two at once', 'Updates', 'Accounts in my name', 'Someone who understands'],
      parts: ['sign-in and rights', 'data backed up', 'keys outside the app', 'working without network', 'two people at once', 'updates', 'accounts in your name', 'someone who understands the code'],
      ask: ['can one account open another’s record?', 'who has already restored a backup, and when?', 'which keys sit inside the installed app?', 'what becomes of an order placed in airplane mode?', 'who wins if two people take the same slot?', 'what happens to existing data in the next version?', 'which email address is each account opened with?', 'who do you call the day it breaks?'],
      count: (n) => (n === 1 ? '1 of 8 parts in place. ' : `${n} of 8 parts in place. `), miss: 'Still under water, to be built: ', first: '. First question to ask: ', none: '0 of 8 parts: the prototype shows an idea, and that is already a lot. First question to ask: ', all: '8 of 8 parts: the prototype has become an application. Run the two-phones test again before opening.', sep: ', ' },
    deuxtel: { label: 'The test', options: ['See the other’s order', 'The same slot', 'Airplane mode', 'Reinstall', 'Close an access'], read: {
      voir: 'Test 1 of 5. With account B, look for A’s order: through the list, the link, the number. If B sees it, open to nobody until it is fixed.',
      meme: 'Test 2 of 5. Count to three and press the last slot together. Only one booking must remain, and the loser must know at once.',
      avion: 'Test 3 of 5. Put B in airplane mode in the middle of an order, confirm twice, then restore the network. Count the orders: one.',
      vide: 'Test 4 of 5. Uninstall the app on B, reinstall, sign in again. Whatever does not come back only existed in that phone.',
      depart: 'Test 5 of 5. Close account A while it is open. A must lose access, and the history of its orders must stay.',
    } },
  },
  ar: {
    pont: { label: 'من يستعمله؟', options: ['أنت وحدك', 'فريقك', 'زبائن يسجّلون', 'زبائن يطلبون'], read: {
      seul: 'أنت وحدك: الكرتون يكفي. اعرضه وغيّره، وارمِ نسخة كل يوم إن أفادك ذلك؛ فلا بيانات لغيرك معرَّضة للخطر.',
      equipe: 'فريقك: تكفي بعض الدعائم إذا كانت الأداة لا تحفظ شيئاً شخصياً. نسخة احتياطية، وشخص مسؤول، ونسخة من الكود في مستودع باسمك.',
      clients: 'زبائن يسجّلون: الكرتون ينثني. من أول اسم وأول رقم هاتف تحتاج إلى صلاحيات يتحقق منها الخادم، ونسخ احتياطية مجرَّبة، وشخص يجيب.',
      commandes: 'زبائن يطلبون: يلزم الفولاذ والأعمدة. يجب أن يوجد الطلب مرة واحدة فقط، حتى دون شبكة، وحتى مع شخصين، وحتى أثناء التحديث.',
    } },
    iceberg: { label: 'في نموذجك الأولي', options: ['الدخول والصلاحيات', 'بيانات محفوظة', 'مفاتيح خارج التطبيق', 'دون شبكة', 'شخصان معاً', 'التحديثات', 'حسابات باسمي', 'من يفهم الكود'],
      parts: ['الدخول والصلاحيات', 'البيانات المحفوظة احتياطياً', 'المفاتيح خارج التطبيق', 'العمل دون شبكة', 'شخصان في الوقت نفسه', 'التحديثات', 'الحسابات باسمك', 'شخص يفهم الكود'],
      ask: ['هل يستطيع حساب أن يفتح بيانات حساب آخر؟', 'من استرجع نسخة احتياطية من قبل، ومتى؟', 'ما المفاتيح الموجودة داخل التطبيق المثبَّت؟', 'ماذا يحدث لطلب أُرسل في وضع الطيران؟', 'من يفوز إذا أخذ شخصان الموعد نفسه؟', 'ماذا يحدث للبيانات القديمة في النسخة القادمة؟', 'بأي بريد إلكتروني فُتح كل حساب؟', 'بمن تتصل يوم يتعطل؟'],
      count: (n) => `الأجزاء الموجودة: ${I(n)} من ${I(8)}. `, miss: 'ما زال تحت الماء ويجب بناؤه: ', first: '. أول سؤال تطرحه: ', none: `الأجزاء الموجودة: ${I(0)} من ${I(8)}. النموذج الأولي يُظهر فكرة، وهذا كثير بالفعل. أول سؤال تطرحه: `, all: `الأجزاء الموجودة: ${I(8)} من ${I(8)}. صار النموذج الأولي تطبيقاً. أعد اختبار الهاتفين قبل الفتح.`, sep: '، ' },
    deuxtel: { label: 'الاختبار', options: ['رؤية طلب الآخر', 'الموعد نفسه', 'وضع الطيران', 'إعادة التثبيت', 'إغلاق حساب'], read: {
      voir: `الاختبار ${I(1)} من ${I(5)}. ابحث بالحساب «ب» عن طلب «أ»: من القائمة، ومن الرابط، ومن الرقم. إذا رآه «ب» فلا تفتح لأحد قبل التصحيح.`,
      meme: `الاختبار ${I(2)} من ${I(5)}. عُدّا إلى ثلاثة واضغطا معاً على آخر موعد. يجب أن يبقى حجز واحد، وأن يعرف الخاسر ذلك فوراً.`,
      avion: `الاختبار ${I(3)} من ${I(5)}. ضع «ب» في وضع الطيران وسط الطلب، وأكّد مرتين، ثم أعد الشبكة. عُدّ الطلبات: طلب واحد.`,
      vide: `الاختبار ${I(4)} من ${I(5)}. احذف التطبيق من هاتف «ب» وأعد تثبيته وادخل من جديد. ما لا يعود لم يكن موجوداً إلا في ذلك الهاتف.`,
      depart: `الاختبار ${I(5)} من ${I(5)}. أغلق الحساب «أ» وهو مفتوح. يجب أن يفقد «أ» الدخول، وأن يبقى سجل طلباته.`,
    } },
  },
};
export function pontControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).pont;
  return { type: 'choice', label: k.label, options: LOADS.map((value, i) => ({ value, label: k.options[i] })), default: L_DEF, readout: (v) => k.read[v] || k.read[L_DEF] };
}
export function icebergControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).iceberg;
  return { type: 'toggles', label: k.label, options: PARTS.map((value, i) => ({ value, label: k.options[i], on: PARTS_ON.includes(value) })), readout: (st) => {
    const miss = PARTS.map((p, i) => i).filter((i) => !st[PARTS[i]]);
    if (!miss.length) return k.all;
    if (miss.length === PARTS.length) return k.none + k.ask[0];
    return k.count(PARTS.length - miss.length) + k.miss + miss.map((i) => k.parts[i]).join(k.sep) + k.first + k.ask[miss[0]];
  } };
}
export function deuxtelControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).deuxtel;
  return { type: 'choice', label: k.label, options: TESTS.map((value, i) => ({ value, label: k.options[i] })), default: D_DEF, readout: (v) => k.read[v] || k.read[D_DEF] };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Application et IA · Algérie · 2027', title: ['Créer une application avec IA', 'en Algérie'],
      subtitle: "Le prototype convainc tout le monde. Puis dix vrais clients arrivent, et l'écran ne suffit plus",
      people: 'les dix premiers clients', slabs: ["l'écran du week-end", 'qui voit quoi', 'les données gardées', 'sans réseau, à deux', 'les comptes à votre nom'],
    },
    pont: {
      title: "Le pont de carton et le pont d'acier",
      alt: "Un prototype dessiné comme un pont de carton au-dessus d'un ravin, entre votre week-end et vos clients. Vous seul : le carton suffit. Votre équipe : quelques étais de bois. Des clients qui s'inscrivent : le carton plie, il faut une poutre d'acier, donc des droits, des sauvegardes et un responsable. Des clients qui commandent : il faut aussi des piles, donc des commandes uniques, un journal et des mises à jour sans casse. Schéma de principe.",
      header: 'Schéma de principe · choisissez qui traverse',
      banks: ['Votre week-end', 'le prototype marche sur votre téléphone', 'Vos clients', 'ils ne savent rien du chantier'],
      loads: ["Vous seul, pour montrer l'idée", 'Votre équipe, quelques personnes', 'Des clients laissent leur nom et leur numéro', 'Des clients commandent et attendent une livraison'],
      deck: ['Le carton tient : gardez-le.', 'Le carton tient avec des étais.', "Le carton plie : il faut une poutre d'acier.", "L'acier ne suffit plus : il faut aussi des piles."],
      rows: ["Ce qu'il porte", "Ce qui cède d'abord", 'Ce qui doit exister'],
      strata: [
        ['Une idée, des écrans, des données inventées.', 'Rien de grave : vous recommencez.', "Une copie du code, et une phrase qui dit ce que l'idée doit prouver."],
        ['Un outil interne, sans donnée personnelle, pour des gens que vous voyez chaque jour.', 'Le fichier effacé par erreur, la version que personne ne sait refaire.', 'Une sauvegarde, une personne responsable, le code dans un dépôt à votre nom.'],
        ['Des noms, des numéros de téléphone, des adresses, confiés par des gens qui ne vous connaissent pas.', "Le compte qui ouvre la fiche d'un autre, et la sauvegarde que personne n'a essayée.", "Des droits vérifiés côté serveur, des sauvegardes restaurées une fois, les clés hors de l'application."],
        ['Des commandes, des créneaux, des sommes à encaisser, à toute heure.', 'La commande en double, le créneau vendu deux fois, la mise à jour qui casse le lundi.', "Une commande unique, un journal de ce qui s'est passé, un retour arrière, quelqu'un qui répond."],
      ],
      line1: "Ce n'est pas le nombre de lignes de code qui change le pont, c'est ce que les gens vous confient.", note: 'Schéma de principe · aucun produit réel représenté.',
    },
    iceberg: {
      title: 'Huit parties que la démo ne montre pas',
      alt: "Un téléphone posé sur la pointe d'un iceberg. Sous l'eau, huit blocs : connexion et droits, données sauvegardées, clés hors de l'application, sans réseau, deux personnes à la fois, mises à jour, comptes à votre nom, quelqu'un qui comprend le code. Chaque bloc coché devient plein, le téléphone se redresse et une jauge de 0 à 8 monte. Au départ, deux blocs sur huit sont en place. Exemple construit.",
      header: 'Exemple construit · cochez ce que votre prototype a déjà, le téléphone se redresse',
      above: 'Ce que la démo montre', aboveSub: 'un écran, un bouton, un sourire', below: "Ce qui porte l'écran quand les clients arrivent", gauge: 'parties en place, sur 8',
      parts: ['Connexion et droits', 'Données sauvegardées', "Clés hors de l'appli", 'Sans réseau', 'Deux à la fois', 'Mises à jour', 'Comptes à votre nom', "Quelqu'un comprend"],
      desc: ['qui entre, et qui voit quoi', 'où, par qui, restaurées une fois', 'rien de secret dans le téléphone', 'rien perdu, rien en double', 'un seul obtient le créneau', "corriger sans casser l'ancien", 'stores, hébergement, code', 'le jour où cela casse'],
      line1: "Un bloc vide n'est pas une faute : c'est une partie à construire avant d'ouvrir à des clients.", note: 'Exemple construit · prototype fictif.',
    },
    deuxtel: {
      title: 'Le test des deux téléphones',
      alt: "Deux téléphones, compte A et compte B, et les données entre les deux. Cinq tests : B cherche la commande de A et doit être arrêté ; A et B prennent le même créneau et un seul l'obtient ; B commande en mode avion et la commande part une seule fois ; B réinstalle et retrouve ses données ; le compte A est fermé et l'historique reste. Exemple construit.",
      header: 'Exemple construit · choisissez un test et faites-le avec deux vrais téléphones',
      accounts: ['Compte A', 'Compte B'], data: 'vos données',
      what: ['B cherche la commande de A, par le lien ou par le numéro', 'A et B appuient ensemble sur le dernier créneau', 'B valide une commande en mode avion', 'B désinstalle, réinstalle et se reconnecte', "Vous fermez le compte A pendant qu'il est ouvert"],
      s: { voir: ['Commande 12 de A', 'Commande 13 de B', 'Commande 12 : accès refusé'], meme: ['Créneau de 10 h', 'Réservé pour vous', 'Déjà pris, choisir 11 h'], avion: ['Commande de B reçue', 'Pas de réseau', 'En attente : 1 commande'], vide: ['Rien ne change', 'Téléphone vidé', 'Commande 13', 'Adresse enregistrée'], depart: ['Compte fermé', 'Accès refusé', 'B travaille', 'Historique de A conservé'] },
      cols: ['Bon signe', "À régler avant d'ouvrir"],
      good: ['B est refusé, quel que soit le chemin, et la réponse ne montre aucun détail de la commande de A.', "Une seule réservation existe. L'autre téléphone propose aussitôt un créneau libre.", "La commande attend dans le téléphone, part au retour du réseau, et n'existe qu'une fois.", "Les commandes et l'adresse reviennent après la connexion.", "A ne voit plus rien à l'action suivante. Ses commandes passées restent lisibles pour vous."],
      bad: ['B lit un nom, un numéro ou une adresse de A, même un instant.', 'Les deux téléphones disent « réservé ». Le client perdant se présentera quand même.', 'La commande disparaît, ou elle arrive deux fois parce que B a appuyé deux fois.', 'Tout est vide : les données vivaient seulement dans ce téléphone.', "A continue comme si de rien n'était, ou tout son historique disparaît avec lui."],
      line1: 'Cinq tests, deux téléphones, des données inventées : aucun outil à installer, aucun code à lire.', note: 'Exemple construit · comptes et commandes fictifs.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Apps and AI · Algeria · 2027', title: ['Build an app with AI', 'in Algeria'],
      subtitle: 'The prototype convinces everyone. Then ten real customers arrive, and the screen is no longer enough',
      people: 'the first ten customers', slabs: ['the weekend’s screen', 'who sees what', 'the data kept', 'no network, two at once', 'accounts in your name'],
    },
    pont: {
      title: 'The cardboard bridge and the steel bridge',
      alt: 'A prototype drawn as a cardboard bridge over a ravine, between your weekend and your customers. You alone: cardboard is enough. Your team: a few wooden props. Customers who sign up: the cardboard bends, a steel beam is needed, meaning rights, backups and someone in charge. Customers who order: piers are needed too, meaning unique orders, a log and updates that break nothing. Principle diagram.',
      header: 'Principle diagram · choose who crosses',
      banks: ['Your weekend', 'the prototype works on your phone', 'Your customers', 'they know nothing of the works'],
      loads: ['You alone, to show the idea', 'Your team, a few people', 'Customers leave their name and number', 'Customers order and expect a delivery'],
      deck: ['The cardboard holds: keep it.', 'The cardboard holds with props.', 'The cardboard bends: a steel beam is needed.', 'Steel is not enough: piers are needed too.'],
      rows: ['What it carries', 'What gives way first', 'What must exist'],
      strata: [
        ['An idea, screens, invented data.', 'Nothing serious: you start again.', 'A copy of the code, and one sentence saying what the idea must prove.'],
        ['An internal tool, with no personal data, for people you see every day.', 'The file deleted by mistake, the version nobody knows how to rebuild.', 'A backup, a person in charge, the code in a repository in your name.'],
        ['Names, phone numbers, addresses, trusted to you by people who do not know you.', 'The account that opens another’s record, and the backup nobody has tried.', 'Rights checked on the server, backups restored once, keys kept outside the app.'],
        ['Orders, time slots, money to collect, at any hour.', 'The duplicate order, the slot sold twice, the update that breaks on Monday.', 'Unique orders, a log of what happened, a way back, someone who answers.'],
      ],
      line1: 'The number of lines of code does not change the bridge; what people entrust to you does.', note: 'Principle diagram · no real product is represented.',
    },
    iceberg: {
      title: 'Eight parts the demo does not show',
      alt: 'A phone standing on the tip of an iceberg. Under water, eight blocks: sign-in and rights, data backed up, keys outside the app, no network, two people at once, updates, accounts in your name, someone who understands the code. Each ticked block becomes solid, the phone straightens and a gauge from 0 to 8 climbs. At the start two of the eight blocks are in place. Constructed example.',
      header: 'Constructed example · tick what your prototype already has, the phone straightens',
      above: 'What the demo shows', aboveSub: 'a screen, a button, a smile', below: 'What carries the screen when customers arrive', gauge: 'parts in place, out of 8',
      parts: ['Sign-in and rights', 'Data backed up', 'Keys outside the app', 'No network', 'Two at once', 'Updates', 'Accounts in your name', 'Someone understands'],
      desc: ['who enters, and who sees what', 'where, by whom, restored once', 'nothing secret inside the phone', 'nothing lost, nothing doubled', 'only one gets the slot', 'fix without breaking the past', 'stores, hosting, code', 'the day it breaks'],
      line1: 'An empty block is not a fault: it is a part to build before opening to customers.', note: 'Constructed example · fictitious prototype.',
    },
    deuxtel: {
      title: 'The two-phones test',
      alt: 'Two phones, account A and account B, and the data between them. Five tests: B looks for A’s order and must be stopped; A and B take the same slot and only one gets it; B orders in airplane mode and the order leaves once; B reinstalls and finds its data again; account A is closed and the history stays. Constructed example.',
      header: 'Constructed example · choose a test and run it with two real phones',
      accounts: ['Account A', 'Account B'], data: 'your data',
      what: ['B looks for A’s order, by link or by number', 'A and B press the last slot together', 'B confirms an order in airplane mode', 'B uninstalls, reinstalls and signs in again', 'You close account A while it is open'],
      s: { voir: ['A’s order 12', 'B’s order 13', 'Order 12: access refused'], meme: ['10 am slot', 'Booked for you', 'Taken, choose 11 am'], avion: ['B’s order received', 'No network', 'Waiting: 1 order'], vide: ['Nothing changes', 'Phone emptied', 'Order 13', 'Saved address'], depart: ['Account closed', 'Access refused', 'B keeps working', 'A’s history kept'] },
      cols: ['Good sign', 'Fix before opening'],
      good: ['B is refused, whatever the route, and the answer shows no detail of A’s order.', 'Only one booking exists. The other phone offers a free slot at once.', 'The order waits in the phone, leaves when the network returns, and exists only once.', 'Orders and address come back after signing in.', 'A sees nothing at the next action. Its past orders stay readable for you.'],
      bad: ['B reads a name, a number or an address of A, even for a moment.', 'Both phones say “booked”. The losing customer will turn up anyway.', 'The order disappears, or arrives twice because B pressed twice.', 'Everything is empty: the data lived only in that phone.', 'A carries on as if nothing had happened, or its whole history vanishes with it.'],
      line1: 'Five tests, two phones, invented data: nothing to install, no code to read.', note: 'Constructed example · fictitious accounts and orders.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'التطبيقات والذكاء الاصطناعي · الجزائر · ' + I('2027'), title: ['إنشاء تطبيق بالذكاء الاصطناعي', 'في الجزائر'],
      subtitle: 'النموذج الأولي يقنع الجميع. ثم يصل عشرة زبائن حقيقيين، فلا تعود الشاشة كافية',
      people: 'أول عشرة زبائن', slabs: ['شاشة نهاية الأسبوع', 'من يرى ماذا', 'البيانات المحفوظة', 'دون شبكة، وشخصان معاً', 'الحسابات باسمك'],
    },
    pont: {
      title: 'جسر الكرتون وجسر الفولاذ',
      alt: 'نموذج أولي مرسوم كجسر من الكرتون فوق وادٍ، بين نهاية أسبوعك وزبائنك. أنت وحدك: الكرتون يكفي. فريقك: بعض الدعائم الخشبية. زبائن يسجّلون: الكرتون ينثني وتلزم عارضة فولاذية، أي صلاحيات ونسخ احتياطية ومسؤول. زبائن يطلبون: تلزم أعمدة أيضاً، أي طلبات لا تتكرر وسجل وتحديثات لا تكسر شيئاً. مخطط مبدئي.',
      header: 'مخطط مبدئي · اختر من يعبر',
      banks: ['نهاية أسبوعك', 'النموذج يعمل على هاتفك', 'زبائنك', 'لا يعرفون شيئاً عن الورشة'],
      loads: ['أنت وحدك، لعرض الفكرة', 'فريقك، بضعة أشخاص', 'زبائن يتركون أسماءهم وأرقامهم', 'زبائن يطلبون وينتظرون التوصيل'],
      deck: ['الكرتون يصمد: احتفظ به.', 'الكرتون يصمد مع دعائم.', 'الكرتون ينثني: تلزم عارضة فولاذية.', 'الفولاذ وحده لا يكفي: تلزم أعمدة أيضاً.'],
      rows: ['ما يحمله', 'أول ما ينكسر', 'ما يجب أن يوجد'],
      strata: [
        ['فكرة وشاشات وبيانات مخترعة.', 'لا شيء خطير: تعيد من جديد.', 'نسخة من الكود، وجملة تقول ما الذي يجب أن تثبته الفكرة.'],
        ['أداة داخلية دون بيانات شخصية، لأشخاص تراهم كل يوم.', 'ملف حُذف خطأً، ونسخة لا يعرف أحد كيف يعيد بناءها.', 'نسخة احتياطية، وشخص مسؤول، والكود في مستودع باسمك.'],
        ['أسماء وأرقام هواتف وعناوين، ائتمنك عليها أناس لا يعرفونك.', 'حساب يفتح بيانات حساب آخر، ونسخة احتياطية لم يجرّبها أحد.', 'صلاحيات يتحقق منها الخادم، ونسخ استُرجعت مرة، ومفاتيح خارج التطبيق.'],
        ['طلبات ومواعيد ومبالغ تُحصَّل، في أي ساعة.', 'طلب مكرر، وموعد بيع مرتين، وتحديث يكسر التطبيق يوم الأحد.', 'طلب لا يتكرر، وسجل لما حدث، وإمكانية الرجوع، وشخص يجيب.'],
      ],
      line1: 'عدد أسطر الكود لا يغيّر الجسر، بل ما يأتمنك عليه الناس.', note: 'مخطط مبدئي · لا يمثّل أي منتج حقيقي.',
    },
    iceberg: {
      title: 'ثمانية أجزاء لا يُظهرها العرض',
      alt: 'هاتف على قمة جبل جليدي. تحت الماء ثماني كتل: الدخول والصلاحيات، والبيانات المحفوظة احتياطياً، والمفاتيح خارج التطبيق، والعمل دون شبكة، وشخصان في الوقت نفسه، والتحديثات، والحسابات باسمك، وشخص يفهم الكود. كل كتلة تعلّم عليها تمتلئ، فيستقيم الهاتف ويرتفع المؤشر من 0 إلى 8. في البداية كتلتان من ثمانٍ. مثال افتراضي.',
      header: 'مثال افتراضي · علّم على ما في نموذجك الأولي، فيستقيم الهاتف',
      above: 'ما يُظهره العرض', aboveSub: 'شاشة وزر وابتسامة', below: 'ما يحمل الشاشة حين يصل الزبائن', gauge: 'الأجزاء الموجودة من ' + I(8),
      parts: ['الدخول والصلاحيات', 'بيانات محفوظة', 'مفاتيح خارج التطبيق', 'دون شبكة', 'شخصان معاً', 'التحديثات', 'حسابات باسمك', 'من يفهم الكود'],
      desc: ['من يدخل، ومن يرى ماذا', 'أين، ومن، واستُرجعت مرة', 'لا سرّ داخل الهاتف', 'لا شيء يضيع ولا يتكرر', 'واحد فقط يأخذ الموعد', 'تصحيح دون كسر القديم', 'المتاجر والاستضافة والكود', 'يوم يتعطل التطبيق'],
      line1: 'الكتلة الفارغة ليست خطأ: إنها جزء يُبنى قبل أن تفتح للزبائن.', note: 'مثال افتراضي · نموذج أولي خيالي.',
    },
    deuxtel: {
      title: 'اختبار الهاتفين',
      alt: 'هاتفان، الحساب أ والحساب ب، والبيانات بينهما. خمسة اختبارات: ب يبحث عن طلب أ ويجب أن يُمنع؛ أ وب يأخذان الموعد نفسه ويحصل عليه واحد فقط؛ ب يطلب في وضع الطيران ويخرج الطلب مرة واحدة؛ ب يعيد التثبيت ويجد بياناته؛ يُغلق الحساب أ ويبقى السجل. مثال افتراضي.',
      header: 'مثال افتراضي · اختر اختباراً وقم به بهاتفين حقيقيين',
      accounts: ['الحساب «أ»', 'الحساب «ب»'], data: 'بياناتك',
      what: ['«ب» يبحث عن طلب «أ» بالرابط أو بالرقم', '«أ» و«ب» يضغطان معاً على آخر موعد', '«ب» يؤكد طلباً في وضع الطيران', '«ب» يحذف التطبيق ويعيد تثبيته ويدخل', 'تغلق الحساب «أ» وهو مفتوح'],
      s: { voir: ['طلب «أ» رقم ' + I(12), 'طلب «ب» رقم ' + I(13), 'طلب ' + I(12) + ': الدخول مرفوض'], meme: ['موعد ' + I('10:00'), 'محجوز لك', 'محجوز، اختر ' + I('11:00')], avion: ['وصل طلب «ب»', 'لا توجد شبكة', 'في الانتظار: طلب واحد'], vide: ['لا شيء يتغير', 'هاتف فارغ', 'طلب رقم ' + I(13), 'العنوان المسجَّل'], depart: ['حساب مغلق', 'الدخول مرفوض', '«ب» يواصل العمل', 'سجل «أ» محفوظ'] },
      cols: ['علامة جيدة', 'يُصحَّح قبل الفتح'],
      good: ['يُرفض «ب» أياً كان الطريق، ولا يُظهر الرد أي تفصيل من طلب «أ».', 'حجز واحد فقط موجود. والهاتف الآخر يقترح فوراً موعداً شاغراً.', 'ينتظر الطلب في الهاتف، ويخرج عند عودة الشبكة، ولا يوجد إلا مرة واحدة.', 'تعود الطلبات والعنوان بعد الدخول.', 'لا يرى «أ» شيئاً عند الإجراء التالي. وتبقى طلباته السابقة مقروءة لك.'],
      bad: ['يقرأ «ب» اسماً أو رقماً أو عنواناً لـ«أ»، ولو للحظة.', 'الهاتفان يقولان «محجوز». وسيحضر الزبون الخاسر رغم ذلك.', 'يختفي الطلب، أو يصل مرتين لأن «ب» ضغط مرتين.', 'كل شيء فارغ: كانت البيانات في ذلك الهاتف فقط.', 'يواصل «أ» كأن شيئاً لم يكن، أو يختفي سجله كله معه.'],
      line1: 'خمسة اختبارات وهاتفان وبيانات مخترعة: لا شيء تثبّته، ولا كود تقرؤه.', note: 'مثال افتراضي · حسابات وطلبات خيالية.',
    },
  },
};
