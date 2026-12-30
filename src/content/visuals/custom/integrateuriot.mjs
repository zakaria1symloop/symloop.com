// Bespoke animated figures for the 2027 "entreprise IoT en Algérie / choisir un intégrateur IoT
// industriel" page. One pilot line, one week, one network cut.
//  cover():   four machines with a sensor each, a gateway, a signal line with a 40-minute gap that
//             loses nothing, and a week of stops split by cause.
//  ligne():   the pilot line: M1 to M3 have a PLC already in place and are read as they are (read
//             only); M4 is an old machine with no PLC and gets two sensors (carton counter, current
//             clamp). Five measuring points appear one by one, readings flow along a bus to the line
//             gateway, then to the server and to two screens (operator, manager).
//  coupure(): 09:00 to 11:00 in twelve ten-minute slots, five points x six readings a minute = 300
//             readings per slot. The network drops from 09:50 to 10:30: the gateway keeps 300, 600,
//             900, 1 200 readings, then replays them at 10:30 with their original time. 3 600 out of
//             3 600 received, none lost, none twice.
//  arrets():  the week (5 days x 2 shifts x 8 h = 4 800 min planned): 1 344 min of stops, first one
//             grey "cause unknown" bar, then split by cause: changeover 410, waiting for material
//             352, micro-stops 284, breakdown 236, not filled in 62. Paper report of the same week:
//             395 min. OEE 61 % (72 % x 88 % x 97 %).
// All counts are a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation;
// base attributes are the finished state for the JPG.
import { C, ctx, text, rect, open, heading, dots, circle } from '../../../lib/visuals/index.mjs';

const LOOP = 14;
function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${Math.max(0, at - 0.5).toFixed(1)}%{opacity:0}${at.toFixed(1)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function growY(css, P, id, at, dur) { css.push(`@keyframes ${P}-${id}{0%,${at.toFixed(1)}%{transform:scaleY(0)}${(at + dur).toFixed(1)}%,100%{transform:scaleY(1)}}`); return `transform-box:fill-box;transform-origin:center bottom;animation:${P}-${id} ${LOOP}s linear infinite`; }
function growX(css, P, id, at, dur, rtl) { css.push(`@keyframes ${P}-${id}{0%,${at.toFixed(1)}%{transform:scaleX(0)}${(at + dur).toFixed(1)}%,100%{transform:scaleX(1)}}`); return `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-${id} ${LOOP}s linear infinite`; }
const TINT = 'rgba(242,181,68,0.06)';
const DARK = '#0b0b0b';
const MID = 'rgba(255,255,255,0.55)';
const I = (x) => '⁦' + x + '⁩';
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}}`;
const seg = (c, x1, y1, x2, y2, color, dash, style) => `<line x1="${c.X(x1)}" y1="${y1}" x2="${c.X(x2)}" y2="${y2}" stroke="${color}" stroke-width="1"${dash ? ` stroke-dasharray="${dash}"` : ''}${style ? ` style="${style}"` : ''}/>`;
// a dashed line whose dashes travel from (x1,y1) to (x2,y2): readings on the move
const flow = (c, P, x1, y1, x2, y2, color = C.accent) => seg(c, x1, y1, x2, y2, color, '5 7', `animation:${P}-flow 1.2s linear infinite`);

function tiles(c, css, P, ky, ts, at0) {
  let s = '';
  ts.forEach((k, i) => { const x = 80 + i * 350; s += (k.cls ? `<g class="${k.cls}">` : '') + `<g style="animation:${show(css, P, `k${i}`, at0 + i * 2)}">` + rect(c, x, ky, 340, 58, { stroke: k.hot ? C.accent : C.line2, fill: k.hot ? TINT : C.fill }) + text(c, x + 12, ky + 23, k.big, { size: 13, font: 'mono', fill: k.hot ? C.accent : C.fg, weight: 500 }) + text(c, x + 12, ky + 40, k.l1, { size: 9.5, fill: C.fg70 }) + text(c, x + 12, ky + 52, k.l2, { size: 8.5, font: 'mono', fill: C.fg55 }) + '</g>' + (k.cls ? '</g>' : ''); });
  return s;
}
function closing(c, t, y) {
  return text(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, y + 20, t.line2, { size: 12.5, fill: C.fg }) + text(c, 80, y + 42, t.note, { size: 10, font: 'mono', fill: C.fg55 });
}
function band(c, css, P, y, str, at) {
  return `<g style="animation:${show(css, P, 'bn', at)}">` + rect(c, 80, y, 1040, 42, { stroke: C.line2, fill: C.fill }) + text(c, 96, y + 26, str, { size: 10.5, fill: C.fg }) + '</g>';
}
function header(c, css, P, str) {
  return `<g style="animation:${show(css, P, 'h', 2)}">` + rect(c, 80, 96, 1040, 30, { stroke: C.accent, fill: TINT }) + text(c, 92, 115, str, { size: 10, font: 'mono', fill: C.accent }) + '</g>';
}

// ───────────────────────────────────────────────────────────────────────────
// Cover
export function cover(t, rtl) {
  const c = ctx(rtl); const P = 'iotc'; const css = []; const H = 670;
  css.push(`@keyframes ${P}-flow{to{stroke-dashoffset:-24}}`);
  css.push(`@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:0.35}}`);
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += text(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.4, upper: true });
  t.title.forEach((l, i) => { s += text(c, 80, 190 + i * 70, l, { size: 60, font: 'serif', fill: C.fg }); });
  s += text(c, 80, 190 + t.title.length * 70 - 6, t.subtitle, { size: 19, fill: C.fg55 });
  // four machines, one sensor each, a bus to the gateway
  const my = 420; const mw = 76;
  for (let i = 0; i < 4; i++) {
    const x = 80 + i * 92; const cx = x + mw / 2;
    s += rect(c, x, my, mw, 52, { stroke: C.line2, fill: DARK });
    s += text(c, x + 10, my + 20, `M${i + 1}`, { size: 11, font: 'mono', fill: C.fg70 });
    s += seg(c, cx, my + 52, cx, my + 76, C.accent, '2 3');
    s += circle(c, cx, my + 82, 6, { stroke: C.accent, sw: 1.5 }) + circle(c, cx, my + 82, 2.5, { fill: C.accent });
    s += flow(c, P, cx, my + 88, cx, 530);
  }
  s += seg(c, 80 + mw / 2, 530, 470, 530, C.accent) + flow(c, P, 80 + mw / 2, 530, 470, 530);
  s += rect(c, 470, 506, 92, 48, { stroke: C.accent, fill: TINT }) + text(c, 516, 535, t.gateway, { size: 10, font: 'mono', fill: C.accent, anchor: 'middle' });
  // the signal line, with a forty-minute gap that loses nothing
  s += seg(c, 562, 530, 740, 530, C.fg) + flow(c, P, 562, 530, 740, 530, C.fg);
  s += rect(c, 740, 506, 140, 48, { stroke: C.accent, fill: 'none', dash: '4 4' });
  s += `<g style="animation:${P}-blink 2.4s linear infinite">` + text(c, 810, 526, t.cutTop, { size: 10, font: 'mono', fill: C.accent, anchor: 'middle' }) + '</g>';
  s += text(c, 810, 544, t.cutBottom, { size: 10, font: 'mono', fill: C.fg, anchor: 'middle' });
  s += seg(c, 880, 530, 1120, 530, C.fg) + flow(c, P, 880, 530, 1120, 530, C.fg);
  // a week of stops, by cause
  const parts = [[410, C.accent], [352, '#d9d9d9'], [284, '#9a9a9a'], [236, '#6a6a6a'], [62, '#2e2e2e']];
  let x = 640; const k = 480 / 1344;
  s += text(c, 640, 412, t.week, { size: 10, font: 'mono', fill: C.fg55 });
  parts.forEach(([m, col]) => { const w = m * k; s += rect(c, x, 424, w, 30, { stroke: DARK, fill: col }); x += w; });
  s += text(c, 80, 596, t.left, { size: 11, font: 'mono', fill: C.fg35, letter: 1.5, upper: true });
  s += text(c, 1120, 596, t.right, { size: 11, font: 'mono', fill: C.fg35, letter: 1.5, upper: true, anchor: 'end' });
  s += text(c, 600, 640, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: 2 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
// Figure 1 · the pilot line
const MX = (i) => 80 + i * 270; const MW = 230; const MY = 150; const MH = 104;

export function ligne(t, rtl) {
  const c = ctx(rtl); const P = 'iotl'; const css = []; const H = 652;
  css.push(`@keyframes ${P}-flow{to{stroke-dashoffset:-24}}`);
  css.push(`@keyframes ${P}-belt{from{transform:translateX(0)}to{transform:translateX(${rtl ? -60 : 60}px)}}`);
  css.push(`@keyframes ${P}-pulse{0%{transform:scale(0.6);opacity:0.9}100%{transform:scale(1.9);opacity:0}}`);
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += header(c, css, P, t.header);
  // conveyor and products moving along it
  s += seg(c, 80, 272, 1120, 272, C.line2);
  for (let x = 96; x <= 1104; x += 48) s += circle(c, x, 277, 3, { stroke: C.line2 });
  let prods = '';
  for (let x = 92; x <= 1040; x += 60) prods += rect(c, x, 259, 14, 11, { stroke: 'none', fill: 'rgba(255,255,255,0.35)' });
  s += `<g style="animation:${P}-belt 1.6s linear infinite">${prods}</g>`;
  // Reader's line (control "Votre ligne a"): three layouts are drawn; 'both' is the base state (the
  // worked example, and the JPG); 'plc' and 'old' start hidden and show under [data-choice].
  //   both: M1–M3 PLC read, M4 two sensors · plc: four PLCs read, no sensor · old: two sensors per machine
  const HAS_PLC = { both: [1, 1, 1, 0], plc: [1, 1, 1, 1], old: [0, 0, 0, 0] };
  const LAYOUT = {
    both: [[0, 115, 'r0'], [1, 115, 'r1'], [2, 115, 'r2'], [3, 55, 'pass'], [3, 175, 'amp']],
    plc: [[0, 115, 'r0'], [1, 115, 'r1'], [2, 115, 'r2'], [3, 115, 'r0']],
    old: [0, 1, 2, 3].flatMap((i) => [[i, 55, 'pass2'], [i, 175, 'amp']]),
  };
  const vg = (v, inner) => `<g class="${P}-v-${v}"${v === 'both' ? '' : ' opacity="0"'}>${inner}</g>`;
  // machines
  t.machines.forEach((m, i) => {
    const x = MX(i);
    let subs = '';
    ['both', 'plc', 'old'].forEach((v) => {
      const plc = HAS_PLC[v][i];
      subs += vg(v, (plc ? '' : rect(c, x, MY, MW, MH, { stroke: C.accent, fill: 'none', dash: '4 3' }))
        + text(c, x + 14, MY + 45, plc ? t.subPlc : (i === 3 ? m.sub : t.subOld), { size: 9.5, font: 'mono', fill: plc ? C.fg55 : C.accent }));
    });
    s += `<g style="animation:${show(css, P, `m${i}`, 3 + i * 1.5)}">` + rect(c, x, MY, MW, MH, { stroke: C.line2, fill: DARK })
      + subs
      + text(c, x + 14, MY + 26, m.name, { size: 13, fill: C.fg, weight: 500 })
      + circle(c, x + 18, MY + 79, 4, { fill: m.stop ? C.accent : C.fg })
      + text(c, x + 30, MY + 83, m.state, { size: 10, font: 'mono', fill: m.stop ? C.accent : C.fg70 }) + '</g>';
  });
  // measuring points, one by one, for each layout
  Object.entries(LAYOUT).forEach(([v, pts]) => {
    let inner = '';
    pts.forEach(([mi, off, kind], k) => {
      const x = MX(mi) + off; const at = 12 + k * (v === 'old' ? 3 : 5); const p = t.kinds[kind];
      inner += `<g style="animation:${show(css, P, `${v}p${k}`, at)}">` + seg(c, x, MY + MH, x, 293, C.accent, '2 3')
        + `<circle cx="${c.X(x)}" cy="300" r="11" fill="none" stroke="${C.accent}" stroke-width="1" style="transform-box:fill-box;transform-origin:center;animation:${P}-pulse 2s linear infinite"/>`
        + circle(c, x, 300, 7, { stroke: C.accent, sw: 1.5, fill: DARK }) + circle(c, x, 300, 3, { fill: C.accent })
        + text(c, x, 328, p.label, { size: 9.5, fill: C.fg, anchor: 'middle', weight: 500 })
        + text(c, x, 342, p.sub, { size: 8.5, font: 'mono', fill: C.fg55, anchor: 'middle' })
        + flow(c, P, x, 350, x, 376) + '</g>';
    });
    s += vg(v, inner);
  });
  css.push(`[data-choice] .${P}-v-both{opacity:0}[data-choice="both"] .${P}-v-both,[data-choice="plc"] .${P}-v-plc,[data-choice="old"] .${P}-v-old{opacity:1}`);
  css.push(`.${P}-v-both,.${P}-v-plc,.${P}-v-old,.${P}-tw{transition:opacity .35s}[data-choice="plc"] .${P}-tw,[data-choice="old"] .${P}-tw{opacity:0.22}`);
  // the bus to the gateway
  const xFirst = MX(0) + 55; const xLast = MX(3) + 175;
  s += `<g style="animation:${show(css, P, 'bus', 38)}">` + seg(c, xFirst, 376, xLast, 376, 'rgba(242,181,68,0.35)') + flow(c, P, xLast, 376, xFirst, 376) + flow(c, P, 220, 376, 220, 404) + '</g>';
  s += `<g style="animation:${show(css, P, 'gw', 42)}">` + rect(c, 80, 404, 280, 72, { stroke: C.accent, fill: TINT })
    + text(c, 96, 426, t.gateway.name, { size: 13, fill: C.accent, weight: 500 })
    + text(c, 96, 446, t.gateway.l1, { size: 9.5, font: 'mono', fill: C.fg70 })
    + text(c, 96, 462, t.gateway.l2, { size: 9.5, font: 'mono', fill: C.fg70 }) + '</g>';
  s += `<g style="animation:${show(css, P, 'sv', 48)}">` + flow(c, P, 360, 440, 420, 440, C.fg) + rect(c, 420, 404, 290, 72, { stroke: C.line2, fill: C.fill })
    + text(c, 436, 426, t.server.name, { size: 13, fill: C.fg, weight: 500 })
    + text(c, 436, 446, t.server.l1, { size: 9.5, font: 'mono', fill: C.fg70 })
    + text(c, 436, 462, t.server.l2, { size: 9.5, font: 'mono', fill: C.fg70 }) + '</g>';
  s += `<g style="animation:${show(css, P, 'sc', 54)}">` + flow(c, P, 710, 440, 736, 440, C.fg) + seg(c, 736, 420, 736, 460, C.fg55) + flow(c, P, 736, 420, 760, 420, C.fg) + flow(c, P, 736, 460, 760, 460, C.fg)
    + rect(c, 760, 404, 360, 32, { stroke: C.line2, fill: C.fill }) + text(c, 772, 424, t.screens[0], { size: 10.5, fill: C.fg })
    + rect(c, 760, 444, 360, 32, { stroke: C.line2, fill: C.fill }) + text(c, 772, 464, t.screens[1], { size: 10.5, fill: C.fg }) + '</g>';
  s += tiles(c, css, P, 498, t.tiles.map((k, i) => (i < 2 ? { ...k, cls: `${P}-tw` } : k)), 60);
  s += closing(c, t, 584);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
// Figure 2 · forty minutes without network
const SLOT = 300; const CUT = [5, 6, 7, 8];
const HOURS = ['09:00', '09:10', '09:20', '09:30', '09:40', '09:50', '10:00', '10:10', '10:20', '10:30', '10:40', '10:50'];

export function coupure(t, rtl) {
  const c = ctx(rtl); const P = 'iotn'; const css = []; const H = 762;
  const X0 = 136; const SW = 76; const BASE = 418; const K = 0.5; const h = SLOT * K;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += header(c, css, P, t.header);
  s += `<g style="animation:${show(css, P, 'pa', 3)}">` + rect(c, 80, 144, 1040, 330, { stroke: C.fg35, fill: DARK }) + text(c, 96, 170, t.chartTitle, { size: 11, fill: C.fg, weight: 500 })
    + rect(c, 820, 160, 11, 11, { stroke: 'none', fill: MID }) + text(c, 838, 170, t.legend[0], { size: 9.5, fill: C.fg70 })
    + rect(c, 960, 160, 11, 11, { stroke: 'none', fill: C.accent }) + text(c, 978, 170, t.legend[1], { size: 9.5, fill: C.accent })
    + seg(c, X0, BASE, X0 + 12 * SW, BASE, C.line2) + '</g>';
  // the forty minutes without network
  const cx0 = X0 + CUT[0] * SW;
  s += `<g style="animation:${show(css, P, 'cut', 20)}">` + rect(c, cx0, 200, CUT.length * SW, BASE - 200, { stroke: C.accent, fill: TINT, dash: '4 4' })
    + text(c, cx0 + CUT.length * SW / 2, 194, t.offline, { size: 10, fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
  let buf = 0;
  HOURS.forEach((hr, i) => {
    const x = X0 + i * SW; const off = CUT.includes(i);
    const hrs = rtl ? I(hr) : hr;
    s += text(c, x + SW / 2, BASE + 15, hrs, { size: 8.5, font: 'mono', fill: C.fg55, anchor: 'middle' });
    if (!off) {
      const at = i < CUT[0] ? 6 + i * 2.4 : 44 + (i - 9) * 2.4;
      s += `<g style="${growY(css, P, `b${i}`, at, 1.4)}">` + rect(c, x + 10, BASE - h, SW - 20, h, { stroke: 'none', fill: MID }) + '</g>';
      s += `<g style="animation:${show(css, P, `n${i}`, at + 1.4)}">` + text(c, x + SW / 2, BASE - h - 6, String(SLOT), { size: 10, font: 'mono', fill: C.fg, anchor: 'middle', weight: 500 }) + '</g>';
    } else {
      buf += SLOT; const k = CUT.indexOf(i); const at = 22 + k * 3;
      // kept in the gateway: drawn as an outline while the network is down…
      s += `<g style="animation:${show(css, P, `o${i}`, at)}">` + rect(c, x + 10, BASE - h, SW - 20, h, { stroke: C.accent, fill: 'none', dash: '3 3' })
        + text(c, x + SW / 2, BASE + 34, rtl ? I(t.thousands(buf)) : t.thousands(buf), { size: 10, font: 'mono', fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
      // …then filled when the replay lands, at their original time
      s += `<g style="${growY(css, P, `f${i}`, 37, 2)}">` + rect(c, x + 10, BASE - h, SW - 20, h, { stroke: 'none', fill: C.accent }) + '</g>';
      s += `<g style="animation:${show(css, P, `v${i}`, 39.5)}">` + text(c, x + SW / 2, BASE - h - 6, String(SLOT), { size: 10, font: 'mono', fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
    }
  });
  s += `<g style="animation:${show(css, P, 'bl', 24)}">` + text(c, cx0 + CUT.length * SW / 2, BASE + 50, t.bufferNote, { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' }) + '</g>';
  s += `<g style="animation:${show(css, P, 'zero', 36)}">` + text(c, X0 + 9 * SW + SW / 2, BASE + 34, '0', { size: 10, font: 'mono', fill: C.fg, anchor: 'middle', weight: 500 }) + '</g>';
  // the moment the link returns and the gateway replays
  const rx = X0 + 9 * SW;
  s += `<g style="animation:${show(css, P, 'rp', 34)}">` + seg(c, rx, 204, rx, BASE + 20, C.accent, '2 3') + text(c, rx + 8, 216, t.replay, { size: 9.5, fill: C.accent, weight: 500 }) + text(c, rx + 8, 230, t.replay2, { size: 9, font: 'mono', fill: C.fg55 }) + '</g>';
  // the reader's cut (control "Durée de la coupure", 5 to 120 min): the gateway memory, 30 readings per
  // minute of cut. Base state = the 40-minute example; under [data-v] the fill scales to --v minutes.
  const GX = 420; const GW = 680; const GMAX = 120; const fillW = GW * 40 / GMAX;
  s += `<g style="animation:${show(css, P, 'gg', 46)}">` + `<g class="${P}-gbox">` + rect(c, 80, 488, 1040, 52, { stroke: C.line2, fill: C.fill }) + '</g>'
    + text(c, 96, 509, t.gauge.title, { size: 11, fill: C.fg, weight: 500 }) + text(c, 96, 527, t.gauge.sub, { size: 9, font: 'mono', fill: C.fg55 })
    + rect(c, GX, 498, GW, 14, { stroke: C.line2, fill: 'none' })
    + `<g class="${P}-gfill" style="transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center">` + rect(c, GX, 498, fillW, 14, { stroke: 'none', fill: C.accent }) + '</g>'
    + `<g class="${P}-glabel">` + text(c, GX + fillW + 8, 509, t.gauge.example, { size: 9.5, font: 'mono', fill: C.accent, weight: 500 }) + '</g>';
  t.gauge.ticks.forEach((lab, k) => { const tx = GX + GW * (k * 30) / GMAX; s += seg(c, tx, 512, tx, 517, C.line2) + text(c, tx, 530, lab, { size: 8.5, font: 'mono', fill: C.fg55, anchor: k === 0 ? 'start' : k === 4 ? 'end' : 'middle' }); });
  s += '</g>';
  css.push(`.${P}-gfill{transition:transform .3s}.${P}-glabel{transition:opacity .3s}[data-v] .${P}-gfill{transform:scaleX(calc(var(--v) / 40))}[data-v] .${P}-glabel{opacity:0}[data-v] .${P}-gbox rect{stroke:${C.accent}}`);
  s += band(c, css, P, 554, t.band, 52);
  s += tiles(c, css, P, 612, t.tiles, 56);
  s += closing(c, t, 698);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
// Figure 3 · a week of stops, from one grey bar to causes
const CAUSES = [[410, C.accent, DARK], [352, '#d9d9d9', DARK], [284, '#9a9a9a', DARK], [236, '#6a6a6a', C.fg], [62, '#2e2e2e', C.fg]];

export function arrets(t, rtl) {
  const c = ctx(rtl); const P = 'iota'; const css = []; const H = 728;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += header(c, css, P, t.header);
  // panel A: the week as one bar
  const BX = 96; const BW = 1008; const KA = BW / 1344;
  s += `<g style="animation:${show(css, P, 'pa', 3)}">` + rect(c, 80, 144, 1040, 120, { stroke: C.fg35, fill: DARK }) + text(c, 96, 170, t.chartA, { size: 11, fill: C.fg, weight: 500 }) + '</g>';
  s += `<g style="animation:${show(css, P, 'grey', 6)}">` + rect(c, BX, 186, BW, 44, { stroke: C.line2, fill: '#2e2e2e', dash: '4 3' }) + text(c, BX + BW / 2, 213, t.unknown, { size: 12, font: 'mono', fill: C.fg70, anchor: 'middle' }) + '</g>';
  let x = BX;
  CAUSES.slice(0, 4).forEach(([m, col, ink], i) => {
    const w = m * KA; const at = 18 + i * 6;
    s += `<g style="animation:${show(css, P, `s${i}`, at)}">` + rect(c, x, 186, w, 44, { stroke: DARK, fill: col })
      + text(c, x + w / 2, 213, rtl ? I(`${m} ${t.min}`) : `${m} ${t.min}`, { size: 11, font: 'mono', fill: ink, anchor: 'middle', weight: 500 }) + '</g>';
    x += w;
  });
  s += `<g style="animation:${show(css, P, 's4', 42)}">` + rect(c, x, 186, BX + BW - x, 44, { stroke: C.line2, fill: '#2e2e2e', dash: '4 3' }) + text(c, x + (BX + BW - x) / 2, 213, '62', { size: 10, font: 'mono', fill: C.fg, anchor: 'middle' }) + '</g>';
  s += `<g style="animation:${show(css, P, 'ax', 44)}">` + text(c, BX, 250, t.axis[0], { size: 9, font: 'mono', fill: C.fg55 }) + text(c, BX + BW, 250, t.axis[1], { size: 9, font: 'mono', fill: C.fg55, anchor: 'end' }) + '</g>';
  // panel B: the same minutes, ranked by cause
  s += `<g style="animation:${show(css, P, 'pb', 46)}">` + rect(c, 80, 278, 1040, 230, { stroke: C.fg35, fill: DARK }) + text(c, 96, 304, t.chartB, { size: 11, fill: C.fg, weight: 500 }) + '</g>';
  const LX = 420; const KB = 560 / 410;
  t.rows.forEach((r, i) => {
    const y = 322 + i * 36; const [m, col] = CAUSES[i]; const w = m * KB;
    s += `<g style="animation:${show(css, P, `r${i}`, 48 + i * 2)}">` + text(c, 96, y + 13, r.label, { size: 11.5, fill: C.fg }) + text(c, 96, y + 27, r.sub, { size: 8.5, font: 'mono', fill: C.fg55 }) + '</g>';
    s += `<g style="${growX(css, P, `g${i}`, 48 + i * 2, 2, rtl)}">` + rect(c, LX, y + 2, w, 22, { stroke: i === 4 ? C.line2 : 'none', fill: col, dash: i === 4 ? '4 3' : '' }) + '</g>';
    s += `<g style="animation:${show(css, P, `rv${i}`, 50 + i * 2)}">` + text(c, LX + w + 10, y + 18, rtl ? I(`${m} ${t.min}`) : `${m} ${t.min}`, { size: 11, font: 'mono', fill: i === 0 ? C.accent : C.fg, weight: 500 }) + '</g>';
  });
  s += band(c, css, P, 522, t.band, 60);
  s += tiles(c, css, P, 580, t.tiles, 63);
  s += closing(c, t, 666);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

const frN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const enN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const STRINGS = {
  fr: {
    cover: { eyebrow: 'Entreprise IoT · Algérie · 2027', title: ['Choisir un intégrateur IoT', 'sur une ligne pilote'], subtitle: 'Capteurs sur les automates en place, coupure réseau sans perte, arrêts comptés par cause', gateway: 'passerelle', cutTop: '40 min sans réseau', cutBottom: '0 relevé perdu', week: 'une semaine d’arrêts, par cause', left: 'automates déjà en place', right: 'une semaine, une ligne' },
    ligne: {
      title: 'Une ligne pilote : quatre machines, cinq points de mesure',
      alt: 'Une ligne de conditionnement de quatre machines sur un convoyeur. Les machines M1 à M3 ont un automate en place, lu tel quel en lecture seule ; la machine M4, ancienne et sans automate, reçoit deux capteurs, un capteur de passage qui compte les cartons et une pince de courant qui dit si le moteur tourne. Les cinq points de mesure apparaissent un par un, les relevés suivent un câble jusqu’à la passerelle de ligne, qui horodate chaque relevé et le garde en mémoire si le réseau coupe, puis vont au serveur et à deux écrans : celui de l’opérateur et celui du responsable.',
      header: 'Exemple construit · ligne de conditionnement, quatre machines, deux postes de huit heures',
      machines: [
        { name: 'M1 · Remplisseuse', sub: 'automate en place', state: 'en marche · 118 /min' },
        { name: 'M2 · Boucheuse', sub: 'automate en place', state: 'en marche · 117 /min' },
        { name: 'M3 · Étiqueteuse', sub: 'automate en place', state: 'arrêt · cause à choisir', stop: true },
        { name: 'M4 · Encartonneuse', sub: 'ancienne, sans automate', state: 'en marche · 9 cartons /min' },
      ],
      subPlc: 'automate en place', subOld: 'sans automate',
      kinds: {
        r0: { label: 'lecture de l’automate', sub: 'état, cadence, compteur' },
        r1: { label: 'lecture de l’automate', sub: 'état, cadence, compteur' },
        r2: { label: 'lecture de l’automate', sub: 'état, cadence, rebuts' },
        pass: { label: 'capteur de passage', sub: 'cartons comptés' },
        pass2: { label: 'capteur de passage', sub: 'pièces comptées' },
        amp: { label: 'pince de courant', sub: 'moteur en marche ou non' },
      },
      gateway: { name: 'Passerelle de ligne', l1: 'horodate chaque relevé', l2: 'garde 72 h en mémoire si coupure' },
      server: { name: 'Serveur', l1: 'chez vous ou chez l’hébergeur choisi', l2: 'base de données à votre nom' },
      screens: ['Écran opérateur : sa machine, l’arrêt en cours, sa cause', 'Écran responsable : arrêts par cause, TRS, alarmes'],
      tiles: [
        { big: '3 automates lus', l1: 'en lecture seule : leur programme ne change pas', l2: 'M1, M2, M3 · le protocole déjà disponible' },
        { big: '2 capteurs ajoutés', l1: 'sur la seule machine qui n’a pas d’automate', l2: 'M4 · passage des cartons, courant moteur' },
        { big: '1 passerelle par ligne', l1: 'horodate, garde en mémoire, envoie toutes les 10 s', l2: 'elle lit, elle n’écrit jamais dans un automate', hot: true },
      ],
      line1: 'L’intégrateur se branche sur ce qui existe : les automates restent, la supervision en place reste, rien n’est reprogrammé.',
      line2: 'Seule la machine qui ne dit rien reçoit des capteurs. La ligne pilote se pose en quelques jours, sans arrêter la production.',
      note: 'Exemple construit · ligne, machines et cadences fictives.',
    },
    coupure: {
      title: 'Quarante minutes sans réseau : 1 200 relevés gardés, aucun perdu',
      alt: 'Deux heures de relevés, de 9 h à 11 h, par tranches de dix minutes : cinq points de mesure, six relevés par minute chacun, soit 300 relevés par tranche. Le réseau est coupé de 9 h 50 à 10 h 30 : la passerelle garde en mémoire 300, puis 600, 900 et 1 200 relevés. À 10 h 30, le lien revient, la passerelle renvoie les 1 200 relevés avec leur heure d’origine, et les quatre tranches se remplissent. 3 600 relevés sur 3 600 reçus, aucun perdu, aucun en double.',
      header: 'Exemple construit · la ligne pilote, mardi, 9 h à 11 h, coupure provoquée exprès pendant l’essai',
      chartTitle: 'Relevés reçus par le serveur, par tranche de dix minutes',
      legend: ['reçus en direct', 'renvoyés après la coupure'],
      offline: 'réseau coupé de 9 h 50 à 10 h 30 : 40 minutes',
      bufferNote: 'en mémoire dans la passerelle, cumulé',
      replay: '10 h 30 : retour du réseau, 1 200 relevés renvoyés',
      replay2: 'en deux minutes, chacun avec son heure d’origine',
      thousands: frN,
      gauge: { title: 'Mémoire de la passerelle', sub: '30 relevés par minute de coupure', example: '40 min → 1 200 relevés', ticks: ['0', '30 min', '1 h', '1 h 30', '2 h'] },
      band: 'Chaque relevé porte l’heure de la passerelle et un numéro de séquence : renvoyé deux fois, il n’est compté qu’une ; arrivé en retard, il se range à sa place.',
      tiles: [
        { big: '1 200 relevés en mémoire', l1: '40 minutes × 5 points × 6 relevés par minute', l2: 'la passerelle tient 72 h dans l’exemple' },
        { big: '3 600 sur 3 600 reçus', l1: 'aucun perdu, aucun en double', l2: 'un numéro de séquence par relevé', hot: true },
        { big: '2 arrêts pendant la coupure', l1: 'M3 micro-arrêt de 3 min, M1 attente de matière de 11 min', l2: 'affichés à leur heure réelle, pas à l’arrivée' },
      ],
      line1: 'Pendant la coupure, l’opérateur voit toujours l’écran de sa ligne : il est servi par la passerelle, pas par le serveur.',
      line2: 'La question à poser à l’intégrateur : « Si je débranche le câble une heure pendant l’essai, que perd-on ? » La bonne réponse est : rien.',
      note: 'Exemple construit · horaires, relevés et arrêts fictifs.',
    },
    arrets: {
      title: 'Une semaine d’arrêts : d’une barre grise à des causes',
      alt: 'La semaine de la ligne pilote, cinq jours de deux postes, 4 800 minutes prévues. Les capteurs mesurent 1 344 minutes d’arrêt. Le premier jour, c’est une seule barre grise : cause inconnue. Au fil de la semaine, l’opérateur choisit la cause à la reprise et les micro-arrêts se classent seuls ; la barre se découpe : changement de format 410 minutes, attente de matière 352, micro-arrêts de moins de cinq minutes 284, panne 236, non renseigné 62. Le rapport de poste papier de la même semaine notait 395 minutes. TRS de la semaine : 61 %.',
      header: 'Exemple construit · ligne pilote, cinq jours, deux postes de huit heures, 4 800 min prévues',
      chartA: 'La semaine en une barre : 1 344 minutes d’arrêt mesurées par les capteurs',
      unknown: 'jour 1 · 1 344 min d’arrêt · cause inconnue',
      min: 'min',
      axis: ['0 min', '1 344 min'],
      chartB: 'Les mêmes minutes, rangées par cause, en fin de semaine',
      rows: [
        { label: 'Changement de format', sub: '14 changements, 29 min en moyenne' },
        { label: 'Attente de matière', sub: '23 attentes : bouteilles, étiquettes, cartons' },
        { label: 'Micro-arrêts de moins de 5 min', sub: '131 arrêts, classés sans saisie' },
        { label: 'Panne', sub: '6 pannes, dont une de 95 min' },
        { label: 'Non renseigné', sub: '9 arrêts sans cause choisie' },
      ],
      band: 'La cause se choisit à l’écran en une touche, à la reprise, dans une liste de six. Les arrêts de moins de cinq minutes se classent sans saisie.',
      tiles: [
        { big: '395 min sur le papier', l1: 'le rapport de poste de la même semaine', l2: 'moins d’un tiers des arrêts mesurés' },
        { big: '1 344 min mesurées', l1: 'sur 4 800 min prévues : 183 arrêts', l2: 'disponibilité 72 %' },
        { big: 'TRS 61 %', l1: 'disponibilité 72 % × performance 88 % × qualité 97 %', l2: 'une première mesure, pas un objectif', hot: true },
      ],
      line1: 'Avant la semaine, on disait « la ligne s’arrête souvent ». Après, on sait que les changements de format et l’attente de matière font 57 % des arrêts.',
      line2: 'Ni l’un ni l’autre ne se règle avec un capteur de plus : l’un relève de la méthode de changement, l’autre de l’approvisionnement de la ligne.',
      note: 'Exemple construit · ligne, arrêts et durées fictifs.',
    },
  },
  en: {
    cover: { eyebrow: 'IoT company · Algeria · 2027', title: ['Choosing an IoT integrator', 'on one pilot line'], subtitle: 'Sensors on the PLCs already in place, a network cut that loses nothing, stops counted by cause', gateway: 'gateway', cutTop: '40 min offline', cutBottom: '0 reading lost', week: 'one week of stops, by cause', left: 'PLCs already in place', right: 'one week, one line' },
    ligne: {
      title: 'One pilot line: four machines, five measuring points',
      alt: 'A packaging line of four machines on a conveyor. Machines M1 to M3 have a PLC in place, read as it is, read only; machine M4, old and without a PLC, gets two sensors, a presence sensor counting cartons and a current clamp telling whether the motor runs. The five measuring points appear one by one, readings travel along a cable to the line gateway, which time-stamps each reading and keeps it in memory if the network drops, then go to the server and to two screens: the operator’s and the manager’s.',
      header: 'Constructed example · packaging line, four machines, two eight-hour shifts',
      machines: [
        { name: 'M1 · Filler', sub: 'PLC in place', state: 'running · 118 /min' },
        { name: 'M2 · Capper', sub: 'PLC in place', state: 'running · 117 /min' },
        { name: 'M3 · Labeller', sub: 'PLC in place', state: 'stopped · cause to pick', stop: true },
        { name: 'M4 · Case packer', sub: 'old, no PLC', state: 'running · 9 cartons /min' },
      ],
      subPlc: 'PLC in place', subOld: 'no PLC',
      kinds: {
        r0: { label: 'PLC reading', sub: 'state, rate, counter' },
        r1: { label: 'PLC reading', sub: 'state, rate, counter' },
        r2: { label: 'PLC reading', sub: 'state, rate, rejects' },
        pass: { label: 'presence sensor', sub: 'cartons counted' },
        pass2: { label: 'presence sensor', sub: 'parts counted' },
        amp: { label: 'current clamp', sub: 'motor running or not' },
      },
      gateway: { name: 'Line gateway', l1: 'time-stamps every reading', l2: 'keeps 72 h in memory if cut off' },
      server: { name: 'Server', l1: 'on your premises or at a chosen host', l2: 'database in your name' },
      screens: ['Operator screen: their machine, the current stop, its cause', 'Manager screen: stops by cause, OEE, alarms'],
      tiles: [
        { big: '3 PLCs read', l1: 'read only: their program does not change', l2: 'M1, M2, M3 · the protocol already available' },
        { big: '2 sensors added', l1: 'on the only machine without a PLC', l2: 'M4 · cartons passing, motor current' },
        { big: '1 gateway per line', l1: 'time-stamps, keeps in memory, sends every 10 s', l2: 'it reads, it never writes to a PLC', hot: true },
      ],
      line1: 'The integrator plugs into what exists: the PLCs stay, the supervision in place stays, nothing is reprogrammed.',
      line2: 'Only the machine that says nothing gets sensors. The pilot line is installed in a few days, without stopping production.',
      note: 'Constructed example · fictitious line, machines and rates.',
    },
    coupure: {
      title: 'Forty minutes without network: 1,200 readings kept, none lost',
      alt: 'Two hours of readings, from 09:00 to 11:00, in ten-minute slots: five measuring points, six readings a minute each, that is 300 readings per slot. The network is down from 09:50 to 10:30: the gateway keeps 300, then 600, 900 and 1,200 readings in memory. At 10:30 the link returns, the gateway replays the 1,200 readings with their original time, and the four slots fill in. 3,600 readings out of 3,600 received, none lost, none twice.',
      header: 'Constructed example · the pilot line, Tuesday, 09:00 to 11:00, a cut caused on purpose during the trial',
      chartTitle: 'Readings received by the server, per ten-minute slot',
      legend: ['received live', 'replayed after the cut'],
      offline: 'network down from 09:50 to 10:30: 40 minutes',
      bufferNote: 'kept in the gateway memory, cumulative',
      replay: '10:30: network back, 1,200 readings replayed',
      replay2: 'in two minutes, each with its original time',
      thousands: enN,
      gauge: { title: 'Gateway memory', sub: '30 readings per minute of cut', example: '40 min → 1,200 readings', ticks: ['0', '30 min', '1 h', '1 h 30', '2 h'] },
      band: 'Each reading carries the gateway’s time and a sequence number: sent twice, it is counted once; arriving late, it falls into its place.',
      tiles: [
        { big: '1,200 readings in memory', l1: '40 minutes × 5 points × 6 readings a minute', l2: 'the gateway holds 72 h in the example' },
        { big: '3,600 of 3,600 received', l1: 'none lost, none twice', l2: 'one sequence number per reading', hot: true },
        { big: '2 stops during the cut', l1: 'M3 micro-stop of 3 min, M1 waiting for material 11 min', l2: 'shown at their real time, not on arrival' },
      ],
      line1: 'During the cut, the operator still sees the line screen: it is served by the gateway, not by the server.',
      line2: 'The question to ask the integrator: “If I unplug the cable for an hour during the trial, what do we lose?” The right answer is: nothing.',
      note: 'Constructed example · fictitious times, readings and stops.',
    },
    arrets: {
      title: 'One week of stops: from one grey bar to causes',
      alt: 'The pilot line’s week, five days of two shifts, 4,800 minutes planned. The sensors measure 1,344 minutes of stops. On day one it is a single grey bar: cause unknown. Through the week, the operator picks the cause on restart and micro-stops classify themselves; the bar splits: changeover 410 minutes, waiting for material 352, micro-stops under five minutes 284, breakdown 236, not filled in 62. The paper shift report for the same week noted 395 minutes. OEE for the week: 61%.',
      header: 'Constructed example · pilot line, five days, two eight-hour shifts, 4,800 min planned',
      chartA: 'The week as one bar: 1,344 minutes of stops measured by the sensors',
      unknown: 'day 1 · 1,344 min of stops · cause unknown',
      min: 'min',
      axis: ['0 min', '1,344 min'],
      chartB: 'The same minutes, ranked by cause, at the end of the week',
      rows: [
        { label: 'Changeover', sub: '14 changeovers, 29 min on average' },
        { label: 'Waiting for material', sub: '23 waits: bottles, labels, cartons' },
        { label: 'Micro-stops under 5 min', sub: '131 stops, classified with no input' },
        { label: 'Breakdown', sub: '6 breakdowns, one of them 95 min' },
        { label: 'Not filled in', sub: '9 stops with no cause picked' },
      ],
      band: 'The cause is picked on screen with one touch, on restart, from a list of six. Stops under five minutes are classified with no input.',
      tiles: [
        { big: '395 min on paper', l1: 'the shift report for the same week', l2: 'under a third of the measured stops' },
        { big: '1,344 min measured', l1: 'out of 4,800 min planned: 183 stops', l2: 'availability 72%' },
        { big: 'OEE 61%', l1: 'availability 72% × performance 88% × quality 97%', l2: 'a first measurement, not a target', hot: true },
      ],
      line1: 'Before the week, people said “the line stops a lot”. After it, we know changeovers and waiting for material make 57% of the stops.',
      line2: 'Neither is fixed with one more sensor: one belongs to the changeover method, the other to how the line is supplied.',
      note: 'Constructed example · fictitious line, stops and durations.',
    },
  },
  ar: {
    cover: { eyebrow: 'شركة إنترنت الأشياء · الجزائر · 2027', title: ['اختيار مُدمِج إنترنت الأشياء', 'على خط تجريبي واحد'], subtitle: 'مستشعرات على الآلات المبرمجة الموجودة، انقطاع شبكة دون ضياع، وتوقفات محسوبة حسب السبب', gateway: 'البوابة', cutTop: '40 دقيقة دون شبكة', cutBottom: 'لا قراءة ضائعة', week: 'أسبوع من التوقفات، حسب السبب', left: 'الآلات المبرمجة الموجودة', right: 'أسبوع واحد، خط واحد' },
    ligne: {
      title: 'خط تجريبي: أربع آلات، وخمس نقاط قياس',
      alt: 'خط تعبئة من أربع آلات على ناقل. الآلات M1 إلى M3 فيها آلة مبرمجة موجودة، تُقرأ كما هي، قراءة فقط؛ والآلة M4، قديمة ودون آلة مبرمجة، تُزوَّد بمستشعرين: مستشعر مرور يعدّ الكراتين، وملقط تيار يبيّن هل المحرك يدور. تظهر نقاط القياس الخمس واحدة بعد الأخرى، وتسير القراءات عبر كابل إلى بوابة الخط، التي تؤرّخ كل قراءة وتحفظها في الذاكرة إذا انقطعت الشبكة، ثم تذهب إلى الخادم وإلى شاشتين: شاشة المشغّل وشاشة المسؤول.',
      header: 'مثال مركَّب · خط تعبئة، أربع آلات، فترتا عمل من ثماني ساعات',
      machines: [
        { name: 'M1 · آلة الملء', sub: 'آلة مبرمجة موجودة', state: 'تعمل · ' + I('118 /min') },
        { name: 'M2 · آلة الإغلاق', sub: 'آلة مبرمجة موجودة', state: 'تعمل · ' + I('117 /min') },
        { name: 'M3 · آلة الملصقات', sub: 'آلة مبرمجة موجودة', state: 'متوقفة · السبب يُختار', stop: true },
        { name: 'M4 · آلة التعليب', sub: 'قديمة، دون آلة مبرمجة', state: 'تعمل · 9 كراتين في الدقيقة' },
      ],
      subPlc: 'آلة مبرمجة موجودة', subOld: 'دون آلة مبرمجة',
      kinds: {
        r0: { label: 'قراءة الآلة المبرمجة', sub: 'الحالة، الوتيرة، العدّاد' },
        r1: { label: 'قراءة الآلة المبرمجة', sub: 'الحالة، الوتيرة، العدّاد' },
        r2: { label: 'قراءة الآلة المبرمجة', sub: 'الحالة، الوتيرة، المرفوض' },
        pass: { label: 'مستشعر مرور', sub: 'الكراتين المعدودة' },
        pass2: { label: 'مستشعر مرور', sub: 'القطع المعدودة' },
        amp: { label: 'ملقط تيار', sub: 'المحرك يدور أم لا' },
      },
      gateway: { name: 'بوابة الخط', l1: 'تؤرّخ كل قراءة', l2: 'تحفظ ' + I('72 h') + ' في الذاكرة عند الانقطاع' },
      server: { name: 'الخادم', l1: 'عندكم أو عند المستضيف المختار', l2: 'قاعدة بيانات باسمكم' },
      screens: ['شاشة المشغّل: آلته، التوقف الجاري، وسببه', 'شاشة المسؤول: التوقفات حسب السبب، المردود، والإنذارات'],
      tiles: [
        { big: '3 آلات مبرمجة تُقرأ', l1: 'قراءة فقط: برنامجها لا يتغيّر', l2: 'M1، M2، M3 · بالبروتوكول المتوفر أصلاً' },
        { big: 'مستشعران يُضافان', l1: 'على الآلة الوحيدة التي لا آلة مبرمجة فيها', l2: 'M4 · مرور الكراتين، تيار المحرك' },
        { big: 'بوابة واحدة لكل خط', l1: 'تؤرّخ، تحفظ، وترسل كل 10 ثوانٍ', l2: 'تقرأ، ولا تكتب أبداً في آلة مبرمجة', hot: true },
      ],
      line1: 'المُدمِج يتصل بما هو موجود: الآلات المبرمجة تبقى، ونظام الإشراف الموجود يبقى، ولا يُعاد برمجة شيء.',
      line2: 'الآلة التي لا تقول شيئاً هي وحدها التي تُزوَّد بمستشعرات. والخط التجريبي يُركَّب في أيام قليلة، دون إيقاف الإنتاج.',
      note: 'مثال مركَّب · خط وآلات ووتائر خيالية.',
    },
    coupure: {
      title: 'أربعون دقيقة دون شبكة: 1200 قراءة محفوظة، ولا شيء ضائع',
      alt: 'ساعتان من القراءات، من التاسعة إلى الحادية عشرة، في فترات من عشر دقائق: خمس نقاط قياس، ست قراءات في الدقيقة لكل واحدة، أي 300 قراءة في كل فترة. الشبكة مقطوعة من التاسعة وخمسين دقيقة إلى العاشرة والنصف: البوابة تحفظ 300، ثم 600، 900 و1200 قراءة. عند العاشرة والنصف يعود الاتصال، وتعيد البوابة إرسال القراءات الـ1200 بوقتها الأصلي، فتمتلئ الفترات الأربع. 3600 قراءة من 3600 وصلت، لا ضائعة ولا مكررة.',
      header: 'مثال مركَّب · الخط التجريبي، يوم الثلاثاء، انقطاع مقصود أثناء التجربة',
      chartTitle: 'القراءات التي استلمها الخادم، في كل فترة من عشر دقائق',
      legend: ['مستلَمة مباشرة', 'مُعادة بعد الانقطاع'],
      offline: 'الشبكة مقطوعة 40 دقيقة',
      bufferNote: 'محفوظة في ذاكرة البوابة، بالتراكم',
      replay: 'عودة الشبكة: إعادة إرسال ' + I('1 200') + ' قراءة',
      replay2: 'في دقيقتين، كل قراءة بوقتها الأصلي',
      thousands: frN,
      gauge: { title: 'ذاكرة البوابة', sub: '30 قراءة لكل دقيقة انقطاع', example: I('40 min') + ' ← ' + I('1 200') + ' قراءة', ticks: ['0', I('30 min'), I('1 h'), I('1 h 30'), I('2 h')] },
      band: 'كل قراءة تحمل وقت البوابة ورقماً تسلسلياً: إذا أُرسلت مرتين تُحسَب مرة واحدة، وإذا وصلت متأخرة تأخذ مكانها.',
      tiles: [
        { big: I('1 200') + ' قراءة في الذاكرة', l1: '40 دقيقة × 5 نقاط × 6 قراءات في الدقيقة', l2: 'البوابة تتسع لـ' + I('72 h') + ' في المثال' },
        { big: I('3 600') + ' من ' + I('3 600') + ' وصلت', l1: 'لا ضائعة ولا مكررة', l2: 'رقم تسلسلي لكل قراءة', hot: true },
        { big: 'توقفان أثناء الانقطاع', l1: 'M3 توقف قصير 3 دقائق، M1 انتظار مادة 11 دقيقة', l2: 'يظهران في وقتهما الحقيقي، لا عند الوصول' },
      ],
      line1: 'أثناء الانقطاع، يبقى المشغّل يرى شاشة خطه: تخدمها البوابة، لا الخادم.',
      line2: 'السؤال الذي يُطرح على المُدمِج: «إذا نزعتُ الكابل ساعة أثناء التجربة، ماذا نفقد؟» والجواب الصحيح: لا شيء.',
      note: 'مثال مركَّب · مواقيت وقراءات وتوقفات خيالية.',
    },
    arrets: {
      title: 'أسبوع من التوقفات: من شريط رمادي إلى أسباب',
      alt: 'أسبوع الخط التجريبي، خمسة أيام من فترتين، 4800 دقيقة مبرمجة. المستشعرات تقيس 1344 دقيقة من التوقف. في اليوم الأول هو شريط رمادي واحد: سبب مجهول. وعلى مدى الأسبوع، يختار المشغّل السبب عند الاستئناف وتُصنَّف التوقفات القصيرة وحدها؛ فينقسم الشريط: تغيير المقاس 410 دقائق، انتظار المادة 352، توقفات قصيرة أقل من خمس دقائق 284، أعطال 236، وغير مصرَّح 62. تقرير الفترة الورقي للأسبوع نفسه سجّل 395 دقيقة. مردود التجهيزات الإجمالي للأسبوع: 61 بالمئة.',
      header: 'مثال مركَّب · الخط التجريبي، خمسة أيام، فترتا عمل من ثماني ساعات، ' + I('4 800') + ' دقيقة مبرمجة',
      chartA: 'الأسبوع في شريط واحد: ' + I('1 344') + ' دقيقة توقف قاستها المستشعرات',
      unknown: 'اليوم 1 · ' + I('1 344') + ' دقيقة توقف · سبب مجهول',
      min: 'min',
      axis: [I('0 min'), I('1 344 min')],
      chartB: 'الدقائق نفسها، مرتبة حسب السبب، في نهاية الأسبوع',
      rows: [
        { label: 'تغيير المقاس', sub: '14 تغييراً، 29 دقيقة في المتوسط' },
        { label: 'انتظار المادة', sub: '23 انتظاراً: قوارير، ملصقات، كراتين' },
        { label: 'توقفات قصيرة أقل من 5 دقائق', sub: '131 توقفاً، تُصنَّف دون إدخال' },
        { label: 'عطل', sub: '6 أعطال، منها عطل من 95 دقيقة' },
        { label: 'غير مصرَّح', sub: '9 توقفات دون سبب مختار' },
      ],
      band: 'السبب يُختار على الشاشة بلمسة واحدة، عند الاستئناف، من قائمة من ستة. والتوقفات الأقل من خمس دقائق تُصنَّف دون إدخال.',
      tiles: [
        { big: '395 دقيقة على الورق', l1: 'تقرير الفترة للأسبوع نفسه', l2: 'أقل من ثلث التوقفات المقيسة' },
        { big: I('1 344') + ' دقيقة مقيسة', l1: 'من ' + I('4 800') + ' دقيقة مبرمجة: 183 توقفاً', l2: 'التوفر ' + I('72 %') },
        { big: 'المردود ' + I('61 %'), l1: 'التوفر ' + I('72 %') + ' × الأداء ' + I('88 %') + ' × الجودة ' + I('97 %'), l2: 'قياس أول، لا هدف', hot: true },
      ],
      line1: 'قبل الأسبوع، كان يقال «الخط يتوقف كثيراً». وبعده، نعرف أن تغيير المقاس وانتظار المادة يمثلان ' + I('57 %') + ' من التوقفات.',
      line2: 'ولا يُعالَج أيّ منهما بمستشعر إضافي: الأول يخص طريقة التغيير، والثاني تموين الخط.',
      note: 'مثال مركَّب · خط وتوقفات ومدد خيالية.',
    },
  },
};
