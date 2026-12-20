// Bespoke animated figures for the 2027 post "Digitalisation des services publics en Algérie" (what a software company
// has to build when a public body puts one service online, and how to choose who builds it). Two vertical rails (online and
// paper) with five stations, a counter queue above the agents' screen, and a step chart of services in use.
//  coverArt():  the cover; a paper form, a rail of five stations lighting in turn with a file sliding along, an agents' screen.
//  parcours():  reader-driven toggles (data-t-*): what was built (deposit form, agents' queue, missing-piece return, decision
//               on screen, message and delivery). One file with a missing piece runs down the online rail and crosses to the
//               paper rail at the first step that was not built. Steps done online = reach().
//  semaine():   reader-driven range (data-v, 0 to 9): share of the week's requests filed online, in tenths. Ten people at the
//               counter, each worth PER requests; those who file online leave the queue, and the ten cards of the agents'
//               screen change door, never number. Requests at the counter = counter(v), online = online(v).
//  pilote():    reader-driven choice (data-choice): how the project starts (all forms first, six services at once, one pilot
//               service first); a step chart of services in use over WEEKS weeks, six service chips with their state = STATUS,
//               services in use at the end = LIVE.
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './servicepublic-strings.mjs';

export const STRINGS = DRAWN;
const NIGHT = '#0A1420';
const PANEL = '#101E2E';
const EDGE = '#2B4A6B';
const PAPER = '#F3EDE0';
const PAPERD = '#CFC6B2';
const INK = '#141A22';
const AMBER = '#FFC24D';
const GLOW = '#FFE7A8';
const MINT = '#5FE3B0';
const ROSE = '#FF8F86';
const SKY = '#8CC8FF';
const SLATE = '#93A4B5';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const num = (c, n) => (c.rtl ? I(n) : String(n));
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const poly = (c, pts, fill, stroke = 'none', sw = 1) => `<polygon points="${pts.map(([x, y]) => `${f1(c.X(x))},${f1(y)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (c, d, fill, stroke = 'none', sw = 1, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, stroke, sw, dash, fill = 'none') => `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
// wraps on an estimated width; French spacing before ? ! : ; stays with its word. Too many lines are reported to globalThis.__over.
const cut = (c, str, w, size) => wrap(String(str).replace(/\s([?!:;»])/g, '~$1').replace(/«\s/g, '«~'), Math.floor(w / (size * (c.rtl ? 0.44 : 0.485)))).map((l) => l.replace(/~/g, ' '));
const fit = (c, x, y, str, w, size, n, dy, o = {}) => {
  const L = cut(c, str, w, size);
  if (L.length > n && globalThis.__over) globalThis.__over.push(`${n}<${L.length}: ${str}`);
  return L.slice(0, n).map((l, k) => tx(c, x, y + k * dy, l, { size, ...o })).join('');
};
const head = (c, t, H) => open(H, t.title, t.alt) + tx(c, 80, 74, t.title, { size: t.ts || 43, font: 'serif', fill: C.fg }) + fit(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: AMBER });
const footer = (c, t, y) => fit(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + fit(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"],svg .${P}-an{animation:none !important}.${P}-t{transition:none !important}}`;
// a small file (folder) drawn around the origin, moved by a CSS animation; `at` is its resting place when nothing animates
const folder = (at, anim, fill = AMBER) => `<g transform="translate(${f1(at[0])},${f1(at[1])})" style="animation:${anim}"><path d="M -19 -13 L -5 -13 L -1 -8 L 19 -8 L 19 14 L -19 14 Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><line x1="-10" y1="1" x2="10" y2="1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
// keyframes that carry an element along a polyline at constant speed, fading in and out at the ends
const along = (name, pts) => {
  const d = pts.map((p, i) => (i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
  const total = d.reduce((a, b) => a + b, 0) || 1; let run = 0;
  const frames = pts.map((p, i) => { run += d[i]; const pct = 4 + (run / total) * 88; return `${f1(pct)}%{transform:translate(${f1(p[0])}px,${f1(p[1])}px);opacity:1}`; });
  const a = pts[0]; const z = pts[pts.length - 1];
  return `@keyframes ${name}{0%{transform:translate(${f1(a[0])}px,${f1(a[1])}px);opacity:0}${frames.join('')}100%{transform:translate(${f1(z[0])}px,${f1(z[1])}px);opacity:0}}`;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'spc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: AMBER }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-lit{0%,100%{opacity:.15}30%,70%{opacity:1}}@keyframes ${P}-row{0%,20%{opacity:.25}50%,100%{opacity:1}}@keyframes ${P}-dash{to{stroke-dashoffset:-40}}`);
  // the paper form the applicant used to bring
  s += rect(c, 80, 404, 150, 200, { fill: PAPER, stroke: INK, sw: 3, r: 8 });
  [120, 96, 110, 70].forEach((w, q) => { s += rect(c, 98, 430 + q * 30, w, 10, { fill: q ? '#9A917C' : INK, stroke: 'none', r: 5 }); });
  s += ring(c, 190, 566, 20, ROSE, 4, '6 6');
  // the path of one request: five stations lighting in turn
  const y = 506; const sx = (i) => 300 + i * 120;
  s += seg(c, 250, y, 830, y, 'rgba(95,227,176,.25)', 8) + curve(c, `M 250 ${y} L 830 ${y}`, MINT, 4, ` stroke-dasharray="6 14" style="animation:${P}-dash 2s linear infinite"`);
  for (let i = 0; i < 5; i += 1) {
    s += circle(c, sx(i), y, 24, { fill: NIGHT, stroke: EDGE, sw: 3 }) + `<g style="animation:${P}-lit 6s ease-in-out ${(i * 1.1).toFixed(1)}s infinite">` + circle(c, sx(i), y, 24, { fill: MINT, stroke: PAPER, sw: 3 }) + '</g>'
      + tx(c, sx(i), y + 10, num(c, i + 1), { size: 28, fill: INK, anchor: 'middle', weight: 500 });
  }
  css.push(along(`${P}-go`, [[c.X(274), y - 50], [c.X(816), y - 50]]));
  s += folder([c.X(274), y - 50], `${P}-go 6s linear infinite`);
  // the agents' screen where the request arrives
  s += rect(c, 850, 404, 270, 200, { fill: PANEL, stroke: EDGE, sw: 3, r: 12 }) + rect(c, 850, 404, 270, 44, { fill: EDGE, stroke: 'none', r: 12 });
  [0, 1, 2, 3].forEach((q) => {
    const ry = 470 + q * 32;
    s += `<g style="animation:${P}-row 6s ease-in-out ${(q * 1.2).toFixed(1)}s infinite">` + circle(c, 878, ry, 8, { fill: [MINT, AMBER, MINT, SKY][q] }) + rect(c, 900, ry - 6, [180, 140, 164, 120][q], 12, { fill: PAPERD, stroke: 'none', r: 6 }) + '</g>';
  });
  s += tx(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. one file, two rails: where the request leaves the screen ───────────
export const STEPS = ['depot', 'agents', 'retour', 'decision', 'remise'];
export const P_ON = ['depot'];
// number of steps done online: the file stays on screen until the first step that was not built
export const reach = (st) => { let r = 0; while (r < STEPS.length && st[STEPS[r]]) r += 1; return r; };
// options switched on beyond the point where the file left the screen
export const unused = (st) => STEPS.map((k, i) => (st[k] && i > reach(st) ? i : -1)).filter((i) => i >= 0);

export function parcours(t, rtl, on0 = P_ON) {
  const c = ctx(rtl); const P = 'spp'; const css = []; const H = 1250; const N = STEPS.length;
  const st0 = {}; STEPS.forEach((k) => { st0[k] = on0.includes(k); }); const r0 = reach(st0);
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-dash{to{stroke-dashoffset:-44}}@keyframes ${P}-bl{0%,100%{opacity:.45}50%{opacity:1}}`);
  const upTo = (i) => `div${STEPS.slice(0, i + 1).map((k) => `[data-t-${k}]`).join('')}>svg`;
  const exactly = (r) => `div${STEPS.slice(0, r).map((k) => `[data-t-${k}]`).join('')}${r < N ? `:not([data-t-${STEPS[r]}])` : ''}>svg`;
  const OX = 140; const PX = 290; const Y0 = 222; const yy = (i) => 290 + i * 138; const YE = yy(N - 1) + 54; const TX = 370;
  s += tx(c, OX, 192, t.rails[0], { size: 28, fill: MINT, anchor: 'middle' }) + tx(c, PX, 192, t.rails[1], { size: 28, fill: PAPER, anchor: 'middle' });
  s += seg(c, OX, Y0, OX, YE, 'rgba(95,227,176,.2)', 8) + seg(c, PX, Y0, PX, YE, 'rgba(243,237,224,.16)', 8);
  // the route of the file, one drawing per number of steps done online
  for (let r = 0; r <= N; r += 1) {
    let g = ''; const pts = [];
    if (r === 0) { pts.push([PX, Y0], [PX, YE]); g += curve(c, `M ${PX} ${Y0} L ${PX} ${YE}`, PAPER, 5, ` stroke-dasharray="4 14" style="animation:${P}-dash 2.6s linear infinite"`); }
    else if (r === N) { pts.push([OX, Y0], [OX, YE]); g += curve(c, `M ${OX} ${Y0} L ${OX} ${YE}`, MINT, 6, ` stroke-dasharray="14 8" style="animation:${P}-dash 1.6s linear infinite"`); }
    else {
      const ya = yy(r - 1); const yb = yy(r);
      pts.push([OX, Y0], [OX, ya], [PX, yb], [PX, YE]);
      g += curve(c, `M ${OX} ${Y0} L ${OX} ${ya}`, MINT, 6, ` stroke-dasharray="14 8" style="animation:${P}-dash 1.6s linear infinite"`)
        + curve(c, `M ${OX} ${ya} C ${OX} ${ya + 80} ${PX} ${yb - 80} ${PX} ${yb}`, ROSE, 5, ` stroke-dasharray="10 10" style="animation:${P}-dash 2s linear infinite"`)
        + (yb < YE ? curve(c, `M ${PX} ${yb} L ${PX} ${YE}`, PAPER, 5, ` stroke-dasharray="4 14" style="animation:${P}-dash 2.6s linear infinite"`) : '');
    }
    // the barrier just above the first step that was not built
    if (r < N) g += seg(c, OX - 30, yy(r) - 46, OX + 30, yy(r) - 46, ROSE, 9);
    const way = pts.map(([x, y]) => [c.X(x), y]);
    css.push(along(`${P}-go${r}`, way));
    g += folder(way[0], `${P}-go${r} ${r === 0 || r === N ? 6 : 7.5}s linear infinite`);
    css.push(`${exactly(r)} .${P}-r-${r}{opacity:1}`);
    s += `<g class="${P}-t ${P}-x ${P}-r-${r}" data-reach="${r}" opacity="${r === r0 ? 1 : 0}">${g}</g>`;
  }
  // five stations
  for (let i = 0; i < N; i += 1) {
    const y = yy(i); const live = i < r0;
    if (i) s += seg(c, TX, y - 68, 1120, y - 68, 'rgba(255,255,255,.1)', 2);
    s += tx(c, TX, y - 10, t.steps[i], { size: 33, fill: C.fg, weight: 500 });
    css.push(`${upTo(i)} .${P}-on-${i}{opacity:1}${upTo(i)} .${P}-off-${i}{opacity:0}`);
    // on screen
    s += `<g class="${P}-t ${P}-x ${P}-on-${i}" opacity="${live ? 1 : 0}">` + circle(c, OX, y, 25, { fill: MINT, stroke: PAPER, sw: 3 }) + tx(c, OX, y + 10, num(c, i + 1), { size: 28, fill: INK, anchor: 'middle', weight: 500 })
      + fit(c, TX, y + 34, t.online[i], 750, 29, 1, 0, { fill: MINT }) + '</g>';
    // on paper
    s += `<g class="${P}-t ${P}-d ${P}-off-${i}" opacity="${live ? 0 : 1}">` + ring(c, OX, y, 25, SLATE, 3, '6 7', NIGHT) + tx(c, OX, y + 10, num(c, i + 1), { size: 28, fill: SLATE, anchor: 'middle' })
      + `<g class="${P}-an" style="animation:${P}-bl ${2.4 + (i % 3) * 0.4}s ease-in-out infinite">` + rect(c, PX - 21, y - 28, 42, 56, { fill: PAPER, stroke: INK, sw: 3, r: 4 }) + [0, 1, 2].map((q) => rect(c, PX - 12, y - 16 + q * 13, q === 2 ? 14 : 24, 5, { fill: '#8C836C', stroke: 'none', r: 2 })).join('') + '</g>'
      + fit(c, TX, y + 34, t.paper[i], 750, 29, 1, 0, { fill: ROSE }) + '</g>';
  }
  // how far the file goes on screen
  s += rect(c, 80, 936, 1040, 150, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  for (let r = 0; r <= N; r += 1) {
    const col = r === N ? MINT : r ? AMBER : ROSE;
    s += `<g class="${P}-t ${P}-x ${P}-r-${r}" opacity="${r === r0 ? 1 : 0}">` + tx(c, 112, 1046, num(c, r), { size: 96, font: 'serif', fill: col }) + fit(c, 196, 1000, t.count(r), 890, 33, 1, 0, { fill: C.fg }) + fit(c, 196, 1046, t.stop[r], 890, 30, 1, 0, { fill: r === N ? MINT : ROSE }) + '</g>';
  }
  s += footer(c, t, 1154);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. one week: the counter queue and the agents' screen ─────────────────
export const SLOTS = 10;
export const PER = 20;
export const W_MAX = 9;
const W_DEF = 3;
export const online = (v) => v * PER;
export const counter = (v) => (SLOTS - v) * PER;

export function semaine(t, rtl, v0 = W_DEF) {
  const c = ctx(rtl); const P = 'sps'; const css = []; const H = 1234;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes ${P}-dash{to{stroke-dashoffset:-36}}@keyframes ${P}-bl{0%,100%{opacity:.3}50%{opacity:1}}`);
  const when = (cls, vs) => { if (vs.length) css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${cls}`).join(',')}{opacity:1}`); };
  const span = (a, b) => { const o = []; for (let v = a; v <= b; v += 1) o.push(v); return o; };
  s += tx(c, 80, 206, t.legend, { size: 28, fill: SLATE }) + tx(c, 1022, 206, t.desk, { size: 30, fill: C.fg, anchor: 'middle' });
  // the counter
  s += poly(c, [[925, 270], [1022, 224], [1120, 270]], PANEL, PAPER, 3) + rect(c, 935, 270, 175, 212, { fill: NIGHT, stroke: EDGE, sw: 3 }) + rect(c, 960, 298, 125, 100, { fill: GLOW, stroke: AMBER, sw: 3, r: 4 })
    + circle(c, 1022, 340, 16, { fill: INK }) + shape(c, 'M 992 398 Q 992 362 1022 362 Q 1052 362 1052 398 Z', INK) + rect(c, 948, 398, 149, 12, { fill: PAPER, stroke: 'none', r: 3 });
  s += seg(c, 80, 484, 1120, 484, EDGE, 4);
  // ten people; those who file online leave the queue
  for (let i = 0; i < SLOTS; i += 1) {
    const x = 850 - i * 80; const body = `M ${x - 23} 482 Q ${x - 23} 424 ${x} 424 Q ${x + 23} 424 ${x + 23} 482 Z`;
    when(`${P}-p-${i}`, span(0, Math.min(W_MAX, SLOTS - 1 - i)));
    when(`${P}-g-${i}`, span(SLOTS - i, W_MAX));
    s += `<g class="${P}-t ${P}-x ${P}-p-${i}" opacity="${v0 <= SLOTS - 1 - i ? 1 : 0}"><g style="animation:${P}-bob ${2.6 + (i % 4) * 0.35}s ease-in-out ${(i * 0.2).toFixed(1)}s infinite">` + circle(c, x, 400, 17, { fill: i % 2 ? PAPERD : PAPER }) + shape(c, body, i % 2 ? PAPERD : PAPER) + '</g></g>';
    s += `<g class="${P}-t ${P}-x ${P}-g-${i}" opacity="${v0 > SLOTS - 1 - i ? 1 : 0}">` + ring(c, x, 400, 17, MINT, 2, '4 6') + shape(c, body, 'none', MINT, 2, ' stroke-dasharray="4 6" opacity=".7"')
      + curve(c, `M ${x} 492 L ${x} 548`, MINT, 4, ` stroke-dasharray="4 14" style="animation:${P}-dash 1.8s linear infinite"`) + circle(c, x, 556, 7, { fill: MINT }) + '</g>';
  }
  s += curve(c, 'M 1022 492 L 1022 548', AMBER, 4, ` stroke-dasharray="4 14" style="animation:${P}-dash 1.8s linear infinite"`) + circle(c, 1022, 556, 7, { fill: AMBER });
  // the agents' screen: ten cards, whatever the door
  s += rect(c, 80, 556, 1040, 336, { fill: PANEL, stroke: EDGE, sw: 3, r: 14 }) + fit(c, 112, 606, t.screen, 980, 29, 1, 0, { fill: SLATE });
  for (let j = 0; j < SLOTS; j += 1) {
    const x = 106 + (j % 5) * 200; const y = 632 + Math.floor(j / 5) * 116; const w = 188; const h = 100;
    when(`${P}-o-${j}`, span(j + 1, W_MAX));
    when(`${P}-k-${j}`, span(0, Math.min(j, W_MAX)));
    // filed online: a phone
    s += `<g class="${P}-t ${P}-x ${P}-o-${j}" opacity="${j < v0 ? 1 : 0}">` + rect(c, x, y, w, h, { fill: 'rgba(95,227,176,.1)', stroke: MINT, sw: 3, r: 10 }) + rect(c, x + 16, y + 24, 28, 52, { fill: NIGHT, stroke: MINT, sw: 3, r: 6 }) + circle(c, x + 30, y + 66, 3, { fill: MINT })
      + tx(c, x + 58, y + 60, t.card[0], { size: 28, fill: MINT }) + `<g class="${P}-an" style="animation:${P}-bl ${2 + (j % 3) * 0.5}s ease-in-out infinite">` + circle(c, x + w - 16, y + 16, 5, { fill: MINT }) + '</g></g>';
    // entered at the counter: a small booth
    s += `<g class="${P}-t ${P}-x ${P}-k-${j}" opacity="${j < v0 ? 0 : 1}">` + rect(c, x, y, w, h, { fill: 'rgba(255,194,77,.08)', stroke: AMBER, sw: 3, r: 10 }) + poly(c, [[x + 12, y + 42], [x + 30, y + 26], [x + 48, y + 42]], AMBER) + rect(c, x + 16, y + 42, 28, 32, { fill: NIGHT, stroke: AMBER, sw: 3 })
      + tx(c, x + 58, y + 60, t.card[1], { size: 28, fill: AMBER }) + '</g>';
  }
  // the count, one reading per share
  s += rect(c, 80, 920, 1040, 150, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  for (let v = 0; v <= W_MAX; v += 1) {
    when(`${P}-v-${v}`, [v]);
    s += `<g class="${P}-t ${P}-x ${P}-v-${v}" data-counter="${counter(v)}" data-online="${online(v)}" opacity="${v === v0 ? 1 : 0}">` + tx(c, 112, 1030, num(c, counter(v)), { size: 92, font: 'serif', fill: AMBER })
      + fit(c, 290, 984, t.unit, 810, 33, 1, 0, { fill: C.fg }) + fit(c, 290, 1030, t.sub(num(c, online(v)), num(c, SLOTS * PER)), 810, 30, 1, 0, { fill: MINT }) + '</g>';
  }
  s += footer(c, t, 1138);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the pilot: services in use, week after week ────────────────────────
export const PLANS = ['formulaires', 'tout', 'pilote'];
const PL_DEF = 'tout';
export const WEEKS = 24;
// weeks at which a service goes into use when one pilot service is built first (constructed)
export const GO = [8, 14, 20];
// services in use at the end of the period
export const LIVE = { formulaires: 0, tout: 0, pilote: GO.length };
// state of the six services at the end: 0 not started, 1 being built, 2 in use, 3 form only
export const STATUS = { formulaires: [3, 3, 3, 3, 3, 3], tout: [1, 1, 1, 1, 1, 1], pilote: [2, 2, 2, 1, 0, 0] };
const PCOL = { formulaires: ROSE, tout: AMBER, pilote: MINT };

export function pilote(t, rtl, st = PL_DEF) {
  const c = ctx(rtl); const P = 'spl'; const css = []; const H = 1344;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-48}}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}`);
  PLANS.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => PLANS.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-live="${LIVE[k]}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const wx = (w) => 170 + (w * 920) / WEEKS; const sy = (n) => 690 - n * 68;
  // the grid
  s += tx(c, 80, 204, t.yaxis, { size: 28, fill: SLATE });
  for (let n = 0; n <= 6; n += 1) s += seg(c, 170, sy(n), 1090, sy(n), n ? 'rgba(255,255,255,.1)' : EDGE, n ? 2 : 4) + tx(c, 146, sy(n) + 10, num(c, n), { size: 28, fill: C.fg55, anchor: 'end' });
  for (let w = 0; w <= WEEKS; w += 4) s += seg(c, wx(w), sy(0), wx(w), sy(0) + 10, EDGE, 3) + tx(c, wx(w), 734, num(c, w), { size: 28, fill: C.fg55, anchor: 'middle' });
  s += tx(c, 1090, 778, t.xaxis, { size: 28, fill: SLATE, anchor: 'end' });
  const run = (d, color, sw = 8) => curve(c, d, color, sw) + curve(c, d, '#000', 3, ` stroke-dasharray="6 18" style="animation:${P}-run 1.8s linear infinite"`);
  each((k) => {
    let g = '';
    if (k === 'formulaires') {
      g += curve(c, `M ${wx(0)} ${sy(0)} L ${wx(6)} ${sy(0)} L ${wx(6)} ${sy(6)} L ${wx(24)} ${sy(6)}`, SKY, 5, ` stroke-dasharray="3 12" style="animation:${P}-run 2.4s linear infinite"`)
        + tx(c, wx(6) + 18, sy(6) + 44, t.forms, { size: 29, fill: SKY }) + run(`M ${wx(0)} ${sy(0)} L ${wx(24)} ${sy(0)}`, ROSE) + fit(c, wx(6) + 18, sy(0) - 24, t.none, 650, 29, 1, 0, { fill: ROSE });
    }
    if (k === 'tout') {
      g += curve(c, `M ${wx(0)} ${sy(0)} L ${wx(24)} ${sy(0)}`, AMBER, 8, ` stroke-dasharray="16 14" style="animation:${P}-run 2.2s linear infinite"`) + fit(c, wx(1), sy(0) - 24, t.building, 860, 29, 1, 0, { fill: AMBER })
        + curve(c, `M ${wx(24)} ${sy(0)} L ${wx(24)} ${sy(6)}`, SLATE, 4, ' stroke-dasharray="4 12"') + `<g class="${P}-an" style="animation:${P}-bl 2.4s ease-in-out infinite">` + ring(c, wx(24), sy(6), 13, SLATE, 4, '5 5') + '</g>'
        + tx(c, wx(24) - 26, sy(6) + 44, t.later, { size: 29, fill: SLATE, anchor: 'end' });
    }
    if (k === 'pilote') {
      let d = `M ${wx(0)} ${sy(0)}`;
      GO.forEach((w, q) => { d += ` L ${wx(w)} ${sy(q)} L ${wx(w)} ${sy(q + 1)}`; });
      d += ` L ${wx(24)} ${sy(GO.length)}`;
      g += run(d, MINT);
      g += tx(c, wx(GO[0]) + 14, sy(1) - 18, t.stepsLbl[0], { size: 28, fill: MINT }) + tx(c, wx(GO[1]) + 14, sy(2) - 18, t.stepsLbl[1], { size: 28, fill: MINT }) + tx(c, wx(24), sy(3) - 18, t.stepsLbl[2], { size: 28, fill: MINT, anchor: 'end' });
      g += circle(c, wx(11), sy(1), 11, { fill: PAPER, stroke: INK, sw: 3 }) + tx(c, wx(11), sy(1) + 42, t.measure, { size: 28, fill: PAPER, anchor: 'middle' });
    }
    g += `<g class="${P}-an" style="animation:${P}-bl 1.8s ease-in-out infinite">` + circle(c, wx(24), sy(LIVE[k]), 13, { fill: PCOL[k], stroke: PAPER, sw: 3 }) + '</g>';
    return g;
  });
  // six services and their state at the end
  each((k, i) => {
    let g = '';
    STATUS[k].forEach((state, q) => {
      const x = 80 + (q % 3) * 355; const y = 812 + Math.floor(q / 3) * 84; const w = 330; const h = 66;
      if (state === 2) g += rect(c, x, y, w, h, { fill: 'rgba(95,227,176,.12)', stroke: MINT, sw: 3, r: 10 }) + circle(c, x + 34, y + 33, 13, { fill: MINT });
      if (state === 1) g += rect(c, x, y, w, h, { fill: 'none', stroke: AMBER, sw: 3, r: 10, dash: '10 8' }) + ring(c, x + 34, y + 33, 12, AMBER, 4, '5 5');
      if (state === 0) g += rect(c, x, y, w, h, { fill: 'none', stroke: EDGE, sw: 2, r: 10 }) + circle(c, x + 34, y + 33, 12, { fill: 'none', stroke: SLATE, sw: 3 });
      if (state === 3) g += rect(c, x, y, w, h, { fill: 'none', stroke: SKY, sw: 3, r: 10, dash: '3 9' }) + rect(c, x + 23, y + 17, 22, 30, { fill: 'none', stroke: SKY, sw: 3, r: 3 });
      g += tx(c, x + 62, y + 43, t.services[q], { size: 29, fill: state === 2 ? C.fg : state === 0 ? C.fg55 : C.fg70 });
    });
    return g + fit(c, 80, 1004, t.legend[i], 1040, 29, 1, 0, { fill: PCOL[k] });
  });
  // what is in use at the end
  s += rect(c, 80, 1034, 1040, 150, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  each((k, i) => tx(c, 112, 1144, num(c, LIVE[k]), { size: 96, font: 'serif', fill: PCOL[k] }) + fit(c, 196, 1098, t.unit(LIVE[k]), 890, 33, 1, 0, { fill: C.fg }) + fit(c, 196, 1144, t.lines[i], 890, 30, 1, 0, { fill: PCOL[k] }));
  s += footer(c, t, 1248);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
const loc = (l) => (CTRL[l] ? l : 'fr');
export function parcoursControls(locale) {
  const t = lang(locale).parcours;
  return { type: 'toggles', label: t.label, options: STEPS.map((value, i) => ({ value, label: t.options[i], on: P_ON.includes(value) })), readout: (st) => { const idle = unused(st); return t.say[reach(st)] + (idle.length ? ` ${t.idle(idle.map((i) => t.options[i]))}` : '') + ` ${t.tag}`; } };
}
export function semaineControls(locale) {
  const t = lang(locale).semaine; const l = loc(locale);
  return { type: 'range', label: t.label, min: 0, max: W_MAX, step: 1, default: W_DEF, format: (v) => (l === 'ar' ? I(`${v * 10} %`) : `${v * 10} %`), readout: (v) => (v ? t.say(v * 10, online(v), counter(v), SLOTS - v) : t.zero) };
}
export function piloteControls(locale) {
  const t = lang(locale).pilote;
  return { type: 'choice', label: t.label, default: PL_DEF, options: PLANS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[PLANS.indexOf(st)] };
}
