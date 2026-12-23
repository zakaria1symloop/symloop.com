// Bespoke animated figures for the 2027 "société de développement d'application mobile en Algérie" page.
//  cover():      the life of an app as one strip: the contract, a build every two weeks, the
//                publication, then day 30, 60 and 90. Title above, a small phone at the launch.
//  parc():       twelve test phones in two rows, from a 2 GB entry-level Android to a recent iPhone.
//                A scan passes over each row; eight pass (green), four fail (red: crash at the camera,
//                white screen on 3G, pay button cut with enlarged font, keyboard hiding a field), then
//                version 0.9.4 turns the four green. Fictitious configurations.
//  jours():      the first 90 days after launch: crash rate per 1,000 sessions drawn day by day
//                (8.4 on day 2, a fix on day 6, 0.4 on day 90), five numbered events listed on the
//                side, store reviews received per week underneath (172, all answered). Fictitious.
//  appartient(): six things slide from the vendor's column to the client's: Google Play account,
//                Apple developer account, signing key, back-end hosting, database and backups, source
//                code. What stays on the vendor's side is only an invited, removable access.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes
// are the finished state for the JPG rasteriser (which ignores @keyframes).
import { W, C, ctx, text, rect, line, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 14;
const RED = '#E5484D';
const GREEN = '#46A758';
const RED_T = 'rgba(229,72,77,0.18)';
const GREEN_T = 'rgba(70,167,88,0.16)';
const TINT = 'rgba(242,181,68,0.07)';
const DARK = '#0b0b0b';
const MID = 'rgba(255,255,255,0.5)';
const f1 = (v) => v.toFixed(1);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.5))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `animation:${P}-${id} ${LOOP}s linear infinite`; }
function between(css, P, id, a, b) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, a - 0.4))}%{opacity:0}${f1(a)}%,${f1(b)}%{opacity:1}${f1(b + 0.4)}%,100%{opacity:0}}`); return `animation:${P}-${id} ${LOOP}s linear infinite`; }
function slide(css, P, id, dx, a, dur) { css.push(`@keyframes ${P}-${id}{0%,${f1(a)}%{transform:translateX(${dx}px)}${f1(a + dur)}%,100%{transform:translateX(0px)}}`); return `animation:${P}-${id} ${LOOP}s cubic-bezier(.4,0,.2,1) infinite`; }
function sweep(css, P, id, dx, a, b) { css.push(`@keyframes ${P}-${id}{0%,${f1(a)}%{transform:translateX(0px);opacity:0}${f1(a + 0.5)}%{opacity:1}${f1(b)}%{transform:translateX(${dx}px);opacity:1}${f1(b + 0.5)}%,100%{transform:translateX(${dx}px);opacity:0}}`); return `animation:${P}-${id} ${LOOP}s linear infinite`; }
function draw(css, P, id, a, b) { css.push(`@keyframes ${P}-${id}{0%,${f1(a)}%{stroke-dasharray:1 1;stroke-dashoffset:1}${f1(b)}%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}}`); return `animation:${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}}`;

// a phone outline with its screen; returns the screen box in logical coordinates
function phone(c, x, y, w, h, o = {}) {
  const { stroke = C.line2 } = o;
  let s = rect(c, x, y, w, h, { stroke, fill: DARK, r: 12 });
  s += line(c, x + w / 2 - 10, y + 9, x + w / 2 + 10, y + 9, { stroke: C.fg35, sw: 1.5 });
  s += circle(c, x + w / 2, y + h - 9, 3, { stroke: C.fg35 });
  return { s, sx: x + 6, sy: y + 18, sw: w - 12, sh: h - 36 };
}
// check and cross drawn in absolute coordinates so they never mirror
const check = (cx, cy, color) => `<path d="M ${cx - 10} ${cy} L ${cx - 3} ${cy + 7} L ${cx + 11} ${cy - 8}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy, color) => `<path d="M ${cx - 8} ${cy - 8} L ${cx + 8} ${cy + 8} M ${cx + 8} ${cy - 8} L ${cx - 8} ${cy + 8}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`;

// ───────────────────────────────────────────────────────────────────────────
export function cover(t, rtl) {
  const c = ctx(rtl); const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += text(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: 2.4, upper: !rtl });
  t.title.slice(0, 3).forEach((l, i) => { s += text(c, 80, 182 + i * 68, l, { size: 58, font: 'serif', fill: C.fg }); });
  const subY = 182 + Math.min(t.title.length, 3) * 68 + 2;
  wrap(t.subtitle, 64).slice(0, 2).forEach((l, i) => { s += text(c, 80, subY + i * 28, l, { size: 20, fill: C.fg55 }); });
  // the strip: contract, builds every two weeks, launch, day 30 / 60 / 90
  const y = 568; const xC = 100; const xL = 560; const xs = [760, 940, 1100];
  s += line(c, xC, y, xL, y, { stroke: C.line2, dash: '3 6' });
  s += line(c, xL, y, 1100, y, { stroke: C.accent, sw: 1.5 });
  for (let k = 1; k <= 8; k++) { const x = xC + k * ((xL - xC) / 9); s += line(c, x, y - 7, x, y + 7, { stroke: C.fg55 }); }
  s += circle(c, xC, y, 6, { fill: C.fg }) + circle(c, xC, y, 15, { stroke: C.line2 });
  s += circle(c, xL, y, 7, { fill: C.accent }) + circle(c, xL, y, 18, { stroke: C.accent });
  xs.forEach((x) => { s += circle(c, x, y, 5, { fill: C.bg, stroke: C.accent, sw: 1.5 }); });
  const ph = phone(c, xL - 22, y - 112, 44, 76, { stroke: C.accent });
  s += ph.s + rect(c, ph.sx, ph.sy, ph.sw, ph.sh, { stroke: 'none', fill: TINT });
  s += text(c, xC, y + 36, t.strip.contract, { size: 11, font: 'mono', fill: C.fg, letter: 1.5, upper: !rtl, anchor: 'middle' });
  s += text(c, (xC + xL) / 2, y - 18, t.strip.builds, { size: 11, font: 'mono', fill: C.fg55, anchor: 'middle' });
  s += text(c, xL, y + 36, t.strip.launch, { size: 11, font: 'mono', fill: C.accent, letter: 1.5, upper: !rtl, anchor: 'middle' });
  xs.forEach((x, i) => { s += text(c, x, y + 36, t.strip.days[i], { size: 11, font: 'mono', fill: C.fg, anchor: 'middle' }); });
  s += text(c, 930, y - 18, t.strip.life, { size: 11, font: 'mono', fill: C.accent, anchor: 'middle' });
  s += text(c, 600, 648, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: 2 });
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
export function parc(t, rtl) {
  const c = ctx(rtl); const P = 'pq'; const css = []; const H = 690;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += `<g style="${show(css, P, 'h', 2)}">` + rect(c, 80, 92, 1040, 30, { stroke: C.accent, fill: TINT }) + text(c, 92, 111, t.header, { size: 10, font: 'mono', fill: C.accent }) + '</g>';
  // legend
  const lg = [[C.fg35, t.legend[0]], [RED, t.legend[1]], [GREEN, t.legend[2]]];
  lg.forEach(([col, lab], i) => { const x = 790 + i * 112; s += rect(c, x, 103, 9, 9, { stroke: 'none', fill: col }) + text(c, x + 14, 111, lab, { size: 9.5, fill: C.fg70 }); });
  const colW = 1040 / 6; const PW = 82; const PH = 140; const rows = [144, 380];
  const FIX = 70;
  t.phones.forEach((p, i) => {
    const r = Math.floor(i / 6); const k = i % 6;
    const cx = 80 + k * colW + colW / 2; const x = cx - PW / 2; const y = rows[r];
    const at = 8 + r * 26 + k * 3.6;
    const ph = phone(c, x, y, PW, PH);
    const tiers = Object.keys(NEED).filter((key) => NEED[key].includes(i));
    s += `<g class="pq-ph ${tiers.map((key) => `pq-n-${key}`).join(' ')}">`;
    // ring shown only when the reader's customer base needs this phone (hidden in the JPG)
    s += `<g class="pq-ring" opacity="0">` + rect(c, cx - colW / 2 + 6, y - 12, colW - 12, PH + 82, { stroke: C.accent, fill: 'rgba(242,181,68,0.05)', r: 6 }) + '</g>';
    s += ph.s;
    // idle screen: three grey lines
    s += rect(c, ph.sx, ph.sy, ph.sw, ph.sh, { stroke: 'none', fill: 'rgba(255,255,255,0.04)' });
    for (let j = 0; j < 3; j++) s += line(c, ph.sx + 10, ph.sy + 18 + j * 14, ph.sx + ph.sw - 10 - j * 12, ph.sy + 18 + j * 14, { stroke: 'rgba(255,255,255,0.14)', sw: 3 });
    const scx = c.X(ph.sx + ph.sw / 2); const scy = ph.sy + ph.sh / 2 + 6;
    // green state (finished state for the JPG)
    s += `<g style="${show(css, P, `g${i}`, p.fail ? FIX + k * 0.8 + r * 2 : at)}">` + rect(c, ph.sx, ph.sy, ph.sw, ph.sh, { stroke: 'none', fill: GREEN_T }) + check(scx, scy, GREEN)
      + text(c, ph.sx + ph.sw / 2, ph.sy + ph.sh - 10, t.screen.ok, { size: 9, font: 'mono', fill: GREEN, anchor: 'middle' }) + '</g>';
    if (p.fail) {
      s += `<g opacity="0" style="${between(css, P, `r${i}`, at, FIX + k * 0.8 + r * 2)}">` + rect(c, ph.sx, ph.sy, ph.sw, ph.sh, { stroke: 'none', fill: '#1a0a0b' }) + rect(c, ph.sx, ph.sy, ph.sw, ph.sh, { stroke: 'none', fill: RED_T }) + cross(scx, scy, RED)
        + text(c, ph.sx + ph.sw / 2, ph.sy + ph.sh - 10, t.screen.fail, { size: 9, font: 'mono', fill: RED, anchor: 'middle' }) + '</g>';
    }
    const ly = y + PH + 18;
    s += text(c, cx, ly, p.range, { size: 11, fill: C.fg, anchor: 'middle' });
    s += text(c, cx, ly + 15, p.spec, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle' });
    if (p.fail) {
      s += `<g style="${show(css, P, `fl${i}`, at)}">` + text(c, cx, ly + 31, p.fail, { size: 9.5, fill: RED, anchor: 'middle' }) + '</g>';
      s += `<g style="${show(css, P, `fx${i}`, FIX + k * 0.8 + r * 2)}">` + text(c, cx, ly + 45, p.fix, { size: 9.5, fill: GREEN, anchor: 'middle' }) + '</g>';
    } else {
      s += `<g style="${show(css, P, `ok${i}`, at)}">` + text(c, cx, ly + 31, t.noFail, { size: 9.5, fill: C.fg35, anchor: 'middle' }) + '</g>';
    }
    s += '</g>';
  });
  // reader's choice: dim the phones their customers do not use, ring the ones to keep
  const pick = Object.keys(NEED).map((key) => `[data-choice="${key}"] .pq-n-${key}{opacity:1}[data-choice="${key}"] .pq-n-${key} .pq-ring{opacity:1}`).join('');
  css.push(`.pq-ph{transition:opacity .35s ease}.pq-ring{transition:opacity .35s ease}[data-choice] .pq-ph{opacity:.25}${pick}`);
  // the scan bar of each row
  rows.forEach((y, r) => {
    const a = 7 + r * 26; const b = a + 22; const dx = (rtl ? -1 : 1) * 1040;
    s += `<g opacity="0" style="${sweep(css, P, `sw${r}`, dx, a, b)}">` + rect(c, 80, y - 6, 3, PH + 12, { stroke: 'none', fill: C.accent }) + '</g>';
  });
  // the fix band
  const by = 612;
  s += `<g style="${show(css, P, 'bn', FIX - 3)}">` + rect(c, 80, by, 1040, 40, { stroke: C.line2, fill: C.fill }) + text(c, 96, by + 25, t.band, { size: 11, fill: C.fg }) + '</g>';
  s += text(c, 80, by + 66, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// which test phones (by index in t.phones) each customer base requires
const NEED = { entree: [0, 1, 2, 3, 4, 6], milieu: [1, 3, 4, 5, 6, 10], haut: [5, 7, 8, 9, 10, 11] };

// ───────────────────────────────────────────────────────────────────────────
// crash rate per 1,000 sessions, by day after launch
const CRASH = [[0, 3.2], [1, 5.9], [2, 8.4], [3, 8.1], [4, 7.7], [5, 7.2], [6, 2.6], [7, 2.2], [10, 1.9], [14, 1.8], [18, 1.7], [21, 0.9], [25, 0.8], [30, 0.8], [38, 0.7], [45, 0.7], [50, 0.7], [52, 1.5], [53, 1.6], [55, 0.6], [60, 0.6], [70, 0.5], [80, 0.4], [90, 0.4]];
const EVENTS = [[2, 8.4], [6, 2.6], [21, 0.9], [45, 0.7], [53, 1.6]];
// store reviews received per week, all answered within 48 hours
const REVIEWS = [42, 31, 18, 12, 9, 11, 8, 7, 10, 6, 7, 5, 6];

export function jours(t, rtl) {
  const c = ctx(rtl); const P = 'nj'; const css = []; const H = 700;
  const X0 = 140; const X1 = 840; const YT = 176; const YB = 380; const VMAX = 10;
  const sx = (d) => X0 + (d / 90) * (X1 - X0);
  const sy = (v) => YB - (v / VMAX) * (YB - YT);
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += `<g style="${show(css, P, 'h', 2)}">` + rect(c, 80, 92, 1040, 30, { stroke: C.accent, fill: TINT }) + text(c, 92, 111, t.header, { size: 10, font: 'mono', fill: C.accent }) + '</g>';
  s += rect(c, 80, 136, 790, 266, { stroke: C.fg35, fill: DARK });
  s += text(c, 96, 160, t.yLabel, { size: 11, fill: C.fg, weight: 500 });
  [2, 4, 6, 8].forEach((v) => { s += line(c, X0, sy(v), X1, sy(v), { stroke: C.line, dash: '2 6' }) + text(c, X0 - 10, sy(v) + 4, t.num(v), { size: 9, font: 'mono', fill: C.fg35, anchor: 'end' }); });
  s += line(c, X0, YB, X1, YB, { stroke: C.line2 });
  [0, 15, 30, 45, 60, 75, 90].forEach((d) => { s += line(c, sx(d), YB, sx(d), YB + 5, { stroke: C.line2 }) + text(c, sx(d), YB + 17, t.tick(d), { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' }); });
  // target line
  s += line(c, X0, sy(1), X1, sy(1), { stroke: GREEN, dash: '4 4' }) + text(c, X1 - 4, sy(1) - 6, t.target, { size: 9, font: 'mono', fill: GREEN, anchor: 'end' });
  // the curve, drawn from day 0 to day 90
  const d = CRASH.map(([day, v], i) => `${i ? 'L' : 'M'} ${c.X(sx(day)).toFixed(1)} ${sy(v).toFixed(1)}`).join(' ');
  s += `<path d="${d}" pathLength="1" fill="none" stroke="${C.accent}" stroke-width="2" stroke-linejoin="round" style="${draw(css, P, 'ln', 6, 56)}"/>`;
  // numbered events on the curve and in the side list
  EVENTS.forEach(([day, v], i) => {
    const at = 6 + (day / 90) * 50 + 1;
    s += `<g style="${show(css, P, `e${i}`, at)}">` + line(c, sx(day), sy(v) - 10, sx(day), YB, { stroke: C.line2, dash: '2 3' }) + circle(c, sx(day), sy(v) - 18, 9, { fill: C.bg, stroke: C.accent, sw: 1.5 })
      + text(c, sx(day), sy(v) - 14, String(i + 1), { size: 10, font: 'mono', fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
    const ev = t.events[i]; const ly = 152 + i * 50;
    s += `<g style="${show(css, P, `l${i}`, at + 0.5)}">` + circle(c, 893, ly - 4, 9, { fill: C.bg, stroke: C.accent, sw: 1.5 }) + text(c, 893, ly, String(i + 1), { size: 10, font: 'mono', fill: C.accent, anchor: 'middle', weight: 500 })
      + text(c, 910, ly, ev.title, { size: 10.5, fill: C.fg, weight: 500 });
    wrap(ev.sub, 40).slice(0, 2).forEach((l, k) => { s += text(c, 910, ly + 15 + k * 13, l, { size: 9, font: 'mono', fill: C.fg55 }); });
    s += '</g>';
  });
  // reviews per week
  const RT = 432; const RB = 520; const bw = (X1 - X0) / REVIEWS.length;
  s += text(c, 80, RT - 8, t.reviews, { size: 11, fill: C.fg, weight: 500 });
  s += line(c, X0, RB, X1, RB, { stroke: C.line2 });
  REVIEWS.forEach((n, i) => {
    const h = (n / 42) * (RB - RT - 18); const x = X0 + i * bw;
    const at = 58 + i * 1.6;
    s += `<g style="${show(css, P, `rv${i}`, at)}">` + rect(c, x + 10, RB - h, bw - 20, h, { stroke: GREEN, fill: GREEN_T })
      + text(c, x + bw / 2, RB - h - 5, String(n), { size: 9.5, font: 'mono', fill: C.fg, anchor: 'middle' })
      + text(c, x + bw / 2, RB + 14, t.week(i + 1), { size: 8.5, font: 'mono', fill: C.fg55, anchor: 'middle' }) + '</g>';
  });
  s += `<g style="${show(css, P, 'ra', 80)}">` + text(c, 880, RT + 30, t.answered[0], { size: 13, font: 'mono', fill: GREEN, weight: 500 }) + text(c, 880, RT + 50, t.answered[1], { size: 10, fill: C.fg70 }) + text(c, 880, RT + 66, t.answered[2], { size: 10, fill: C.fg70 }) + '</g>';
  // tiles
  const ky = 560;
  t.tiles.forEach((k, i) => {
    const x = 80 + i * 350;
    s += `<g style="${show(css, P, `k${i}`, 84 + i * 3)}">` + rect(c, x, ky, 340, 62, { stroke: k.hot ? C.accent : C.line2, fill: k.hot ? TINT : C.fill })
      + text(c, x + 12, ky + 24, k.big, { size: 13, font: 'mono', fill: k.hot ? C.accent : C.fg, weight: 500 })
      + text(c, x + 12, ky + 41, k.l1, { size: 9.5, fill: C.fg70 }) + text(c, x + 12, ky + 54, k.l2, { size: 8.5, font: 'mono', fill: C.fg55 }) + '</g>';
  });
  s += text(c, 80, ky + 92, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
export function appartient(t, rtl) {
  const c = ctx(rtl); const P = 'ow'; const css = []; const H = 640;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  const LX = 80; const LW = 360; const RX = 700; const RW = 420; const top = 140; const RH = 62;
  s += text(c, LX, 116, t.vendor, { size: 11, font: 'mono', fill: C.fg55, letter: 1.5, upper: !rtl });
  s += text(c, RX, 116, t.client, { size: 11, font: 'mono', fill: C.accent, letter: 1.5, upper: !rtl });
  s += line(c, LX, 124, LX + LW, 124, { stroke: C.line2 }) + line(c, RX, 124, RX + RW, 124, { stroke: C.accent });
  t.rows.forEach((r, i) => {
    const y = top + i * RH; const at = 8 + i * 11;
    // what stays with the vendor: an invited, removable access
    s += rect(c, LX, y, LW, RH - 12, { stroke: C.line2, dash: '3 4' });
    s += `<g class="ow-v ow-v-${r.key}"><g style="${show(css, P, `v${i}`, at + 6)}">` + text(c, LX + 14, y + 21, r.vendor, { size: 11, fill: C.fg55 }) + text(c, LX + 14, y + 37, r.vendorSub, { size: 9, font: 'mono', fill: C.fg35 }) + '</g></g>';
    // the arrow
    s += `<g style="${show(css, P, `a${i}`, at + 3)}">` + line(c, LX + LW + 14, y + 25, RX - 18, y + 25, { stroke: C.line2, dash: '2 4' })
      + `<path d="M ${c.X(RX - 26)} ${y + 20} L ${c.X(RX - 18)} ${y + 25} L ${c.X(RX - 26)} ${y + 30}" fill="none" stroke="${C.line2}"/>` + '</g>';
    // the item, which travels to the client's side
    const dx = (rtl ? 1 : -1) * (RX - LX);
    s += `<g style="${slide(css, P, `m${i}`, dx, at, 5)}">` + rect(c, RX, y, RW, RH - 12, { stroke: C.accent, fill: TINT })
      + text(c, RX + 14, y + 21, r.name, { size: 13, fill: C.fg, weight: 500 }) + text(c, RX + 14, y + 38, r.sub, { size: 9.5, font: 'mono', fill: C.fg70 })
      // 'already in your name' mark, shown only when the reader ticks it (hidden in the JPG)
      + `<g class="ow-have ow-have-${r.key}" opacity="0">` + rect(c, RX, y, RW, RH - 12, { stroke: GREEN, fill: 'none', sw: 2 })
      + rect(c, RX + RW - 128, y + 7, 116, 20, { stroke: 'none', fill: GREEN_T }) + check(c.X(RX + RW - 112), y + 17, GREEN)
      + text(c, RX + RW - 96, y + 21, t.have, { size: 10, font: 'mono', fill: GREEN, weight: 500 }) + '</g>'
      + '</g>';
    css.push(`[data-t-${r.key}] .ow-have-${r.key}{opacity:1}[data-t-${r.key}] .ow-v-${r.key}{opacity:.3}`);
  });
  css.push('.ow-have,.ow-v{transition:opacity .3s ease}');
  const by = top + t.rows.length * RH + 10;
  s += `<g style="${show(css, P, 'bn', 78)}">` + rect(c, 80, by, 1040, 44, { stroke: C.accent, fill: TINT }) + text(c, 96, by + 27, t.band, { size: 11.5, fill: C.fg }) + '</g>';
  s += text(c, 80, by + 72, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ───────────────────────────────────────────────────────────────────────────
const I = (x) => '⁦' + x + '⁩';

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Application mobile · Algérie · 2027',
      title: ['Choisir qui construit', 'votre application,', 'et qui la fait vivre'],
      subtitle: 'Comptes des stores à votre nom, tests sur petits téléphones, et les 90 jours après le lancement',
      strip: { contract: 'Le contrat', builds: 'une version installable toutes les deux semaines', launch: 'Publication', days: ['J30', 'J60', 'J90'], life: 'plantages, avis, mises à jour' },
    },
    parc: {
      title: 'Le parc de téléphones : quatre échecs trouvés avant les clients',
      alt: 'Douze téléphones de test sur deux rangées, de l’Android d’entrée de gamme à 2 Go de mémoire jusqu’à un iPhone récent. Un balayage passe sur chaque rangée : huit téléphones passent, quatre échouent (plantage à l’ouverture de l’appareil photo sur un Android 9 à 2 Go, écran blanc pendant 14 secondes en 3G, bouton Payer coupé avec la police agrandie, clavier qui masque le champ sur un petit iPhone). La version 0.9.4 corrige les quatre, qui passent au vert. Configurations fictives.',
      header: 'Exemple construit · version de test 0.9.3 puis 0.9.4, deux semaines avant la publication',
      legend: ['à tester', 'échec', 'passe'],
      screen: { ok: 'passe', fail: 'échec' },
      noFail: 'aucun échec',
      phones: [
        { range: 'Entrée de gamme', spec: 'Android 9 · 2 Go', fail: 'plante à la photo', fix: 'photo réduite avant envoi' },
        { range: 'Entrée de gamme', spec: 'Android 10 · 3 Go' },
        { range: 'Entrée de gamme', spec: 'Android 11 · 3G lente', fail: 'écran blanc 14 s', fix: 'liste chargée par pages' },
        { range: 'Milieu de gamme', spec: 'Android 12 · 4 Go' },
        { range: 'Milieu de gamme', spec: 'Android 12 · police XL', fail: 'bouton Payer coupé', fix: 'écran qui défile' },
        { range: 'Milieu de gamme', spec: 'Android 13 · 6 Go' },
        { range: 'Milieu de gamme', spec: 'Android 14 · en arabe' },
        { range: 'Haut de gamme', spec: 'Android 14 · 8 Go' },
        { range: 'Haut de gamme', spec: 'Android 15 · 12 Go' },
        { range: 'Tablette', spec: 'Android 12 · 10 pouces' },
        { range: 'iPhone ancien', spec: 'iOS 16 · petit écran', fail: 'clavier masque le champ', fix: 'champ remonté au-dessus' },
        { range: 'iPhone récent', spec: 'iOS 18 · grand écran' },
      ],
      controls: { label: 'Vos clients ont surtout', options: [['entree', 'Entrée de gamme'], ['milieu', 'Milieu de gamme'], ['haut', 'Haut de gamme']],
        readouts: {
          entree: 'Exemple : gardez au minimum 6 téléphones dans le parc, dont 3 à 2 ou 3 Go de mémoire sous Android 9 à 11, un milieu de gamme avec la police agrandie et un autre en arabe.',
          milieu: 'Exemple : gardez au minimum 6 téléphones, de 3 à 6 Go de mémoire sous Android 10 à 14, avec la police agrandie, l’interface en arabe et un iPhone ancien à petit écran.',
          haut: 'Exemple : gardez au minimum 6 appareils, Android 13 à 15 avec 6 à 12 Go, une tablette, un iPhone ancien et un récent ; un milieu de gamme reste pour ceux qui n’ont pas changé de téléphone.',
        } },
      band: 'Version 0.9.4 installée sur les douze téléphones : les quatre échecs passent. Aucun client ne les a vus.',
      note: 'Exemple construit · configurations, versions et défauts fictifs.',
    },
    jours: {
      title: 'Les 90 jours après le lancement : plantages, versions, avis',
      alt: 'Courbe du taux de plantage pour 1 000 sessions pendant les 90 jours qui suivent la publication. Il monte à 8,4 le jour 2, quand un modèle d’entrée de gamme plante à l’ouverture de l’appareil photo ; la version 1.0.1 du jour 6 le ramène à 2,6 ; la 1.0.2 du jour 21 à 0,9 ; la 1.1 du jour 45, première évolution, le laisse à 0,7 ; le jour 53, un téléphone très vendu fait remonter le taux à 1,6, corrigé par la 1.1.1 ; il finit à 0,4 le jour 90. En dessous, les avis reçus chaque semaine pendant treize semaines : 42, 31, 18, 12, 9, 11, 8, 7, 10, 6, 7, 5 et 6, soit 172 avis, tous répondus en moins de 48 heures.',
      header: 'Exemple construit · application de commande, Android et iOS, du jour de la publication au jour 90',
      yLabel: 'Plantages pour 1 000 sessions, par jour',
      target: 'objectif : moins de 1',
      num: (v) => String(v).replace('.', ','),
      tick: (d) => `J${d}`,
      week: (w) => `S${w}`,
      events: [
        { title: 'J2 · un modèle plante', sub: 'Android 10 à 2 Go, à l’ouverture de l’appareil photo : 64 % des plantages' },
        { title: 'J6 · version 1.0.1', sub: 'photo réduite avant traitement, publiée en quatre jours' },
        { title: 'J21 · version 1.0.2', sub: 'écran de paiement lisible avec la police agrandie' },
        { title: 'J45 · version 1.1', sub: 'première évolution : historique lisible sans réseau, demandé dans les avis' },
        { title: 'J53 · un nouveau téléphone', sub: 'très vendu, ajouté au parc de test ; 1.1.1 trois jours après' },
      ],
      reviews: 'Avis reçus sur les deux stores, par semaine',
      answered: ['172 avis · 172 réponses', 'chaque avis lu et répondu', 'en moins de 48 heures'],
      tiles: [
        { big: '8,4 → 0,4', l1: 'plantages pour 1 000 sessions, du jour 2 au jour 90', l2: 'deux modèles de téléphone en cause' },
        { big: '4 versions en 90 jours', l1: '1.0.1, 1.0.2, 1.1 et 1.1.1', l2: 'deux correctifs publiés en moins de quatre jours' },
        { big: '172 avis, 172 réponses', l1: 'les demandes répétées deviennent la version 1.1', l2: 'une personne nommée répond, en arabe et en français', hot: true },
      ],
      note: 'Exemple construit · application, taux, versions et avis fictifs.',
    },
    appartient: {
      title: 'Ce qui vous appartient : six choses qui passent de leur côté au vôtre',
      alt: 'Deux colonnes. Six éléments partent de la colonne du prestataire et arrivent dans celle du client : le compte Google Play Console, le compte développeur Apple, la clé de signature Android, l’hébergement du back-end, la base de données avec ses sauvegardes, et le code source. Du côté du prestataire ne reste qu’un accès invité, nominatif et retirable. Bandeau : le jour où vous changez de prestataire, vous retirez six accès, et vous n’avez rien à récupérer.',
      vendor: 'Chez le prestataire', client: 'Chez vous, à votre nom',
      rows: [
        { key: 'gplay', name: 'Compte Google Play Console', sub: 'ouvert et payé par votre entreprise', vendor: 'invité, rôle de publication', vendorSub: 'retirable en un clic' },
        { key: 'apple', name: 'Compte développeur Apple', sub: 'compte d’organisation au nom de l’entreprise', vendor: 'invité, rôle développeur', vendorSub: 'certificats générés depuis votre compte' },
        { key: 'cle', name: 'Clé de signature de l’application', sub: 'gardée par le store, clé d’envoi dans votre coffre', vendor: 'copie de la clé d’envoi', vendorSub: 'remplaçable sans republier' },
        { key: 'hebergement', name: 'Back-end et hébergement', sub: 'compte d’hébergement et facture à votre nom', vendor: 'accès technique nominatif', vendorSub: 'journalisé' },
        { key: 'base', name: 'Base de données et sauvegardes', sub: 'dans votre compte, restauration essayée', vendor: 'accès aux journaux', vendorSub: 'pas de copie chez lui' },
        { key: 'code', name: 'Code source', sub: 'votre dépôt, dès la première semaine', vendor: 'droit d’écriture sur le dépôt', vendorSub: 'retiré à la fin du contrat' },
      ],
      have: 'déjà à vous',
      controls: { label: 'Déjà à votre nom', options: ['Compte Google Play', 'Compte Apple', 'Clé de signature', 'Hébergement', 'Base de données', 'Code source'],
        names: ['le compte Google Play', 'le compte Apple', 'la clé de signature', 'l’hébergement du back-end', 'la base de données avec ses sauvegardes', 'le code source'],
        none: 'Cochez ce qui est déjà à votre nom : la liste de ce qui manque s’affiche ici.',
        all: 'Tout est déjà à votre nom : changer de prestataire se fera en retirant des accès, sans rien récupérer.',
        missing: (list, n) => `Encore à mettre à votre nom (${n} sur 6) : ${list}. Demandez-le par écrit avant de signer.`, and: ' et ', sep: ', ' },
      band: 'Le jour où vous changez de prestataire, vous retirez six accès. Vous n’avez rien à récupérer : tout est déjà à vous.',
      note: 'Répartition type · rôles et noms d’outils indicatifs.',
    },
    questions: {
      title: 'Sept questions à poser, et les réponses qui doivent alerter',
      columns: ['Réponse qui rassure', 'Réponse qui doit alerter'],
      rows: [
        { label: 'Quelle technique, et pourquoi ?', cells: ['Flutter, React Native ou natif, justifié par écrit', '« notre technologie maison »'] },
        { label: 'Les comptes des stores, à quel nom ?', cells: ['votre entreprise ; eux, invités', '« sur notre compte, c’est plus simple »'] },
        { label: 'Où seront le serveur et la base ?', cells: ['un hébergement à votre nom', '« sur notre serveur, on s’en occupe »'] },
        { label: 'Sur quels téléphones testez-vous ?', cells: ['une liste écrite, entrée de gamme et réseau faible compris', '« sur nos téléphones »'] },
        { label: 'Quand pourrai-je l’installer ?', cells: ['toutes les deux semaines, sur votre téléphone', '« à la fin, quand tout sera prêt »'] },
        { label: 'Comment saurez-vous qu’elle plante ?', cells: ['suivi des plantages dès la première version de test', '« vos clients nous le diront »'] },
        { label: 'Qui publie et répond aux avis ?', cells: ['un nom et un délai, écrits au contrat', 'pas de réponse précise'] },
      ],
    },
  },
  en: {
    cover: {
      eyebrow: 'Mobile app · Algeria · 2027',
      title: ['Choosing who builds', 'your app, and who', 'keeps it alive'],
      subtitle: 'Store accounts in your name, tests on small phones, and the 90 days after launch',
      strip: { contract: 'The contract', builds: 'an installable build every two weeks', launch: 'Launch', days: ['D30', 'D60', 'D90'], life: 'crashes, reviews, updates' },
    },
    parc: {
      title: 'The phone fleet: four failures found before customers',
      alt: 'Twelve test phones in two rows, from an entry-level Android with 2 GB of memory to a recent iPhone. A scan passes over each row: eight phones pass, four fail (crash when opening the camera on an Android 9 with 2 GB, white screen for 14 seconds on 3G, Pay button cut with enlarged font, keyboard hiding the field on a small iPhone). Version 0.9.4 fixes all four, which turn green. Fictitious configurations.',
      header: 'Constructed example · test build 0.9.3 then 0.9.4, two weeks before launch',
      legend: ['to test', 'fails', 'passes'],
      screen: { ok: 'passes', fail: 'fails' },
      noFail: 'no failure',
      phones: [
        { range: 'Entry-level', spec: 'Android 9 · 2 GB', fail: 'crashes at the camera', fix: 'photo resized before upload' },
        { range: 'Entry-level', spec: 'Android 10 · 3 GB' },
        { range: 'Entry-level', spec: 'Android 11 · slow 3G', fail: 'white screen 14 s', fix: 'list loaded by pages' },
        { range: 'Mid-range', spec: 'Android 12 · 4 GB' },
        { range: 'Mid-range', spec: 'Android 12 · XL font', fail: 'Pay button cut off', fix: 'screen now scrolls' },
        { range: 'Mid-range', spec: 'Android 13 · 6 GB' },
        { range: 'Mid-range', spec: 'Android 14 · in Arabic' },
        { range: 'High-end', spec: 'Android 14 · 8 GB' },
        { range: 'High-end', spec: 'Android 15 · 12 GB' },
        { range: 'Tablet', spec: 'Android 12 · 10 inch' },
        { range: 'Older iPhone', spec: 'iOS 16 · small screen', fail: 'keyboard hides the field', fix: 'field moved above it' },
        { range: 'Recent iPhone', spec: 'iOS 18 · large screen' },
      ],
      controls: { label: 'Your customers mostly have', options: [['entree', 'Entry-level'], ['milieu', 'Mid-range'], ['haut', 'High-end']],
        readouts: {
          entree: 'Example: keep at least 6 phones in the fleet, 3 of them with 2 or 3 GB of memory on Android 9 to 11, one mid-range with enlarged font and another in Arabic.',
          milieu: 'Example: keep at least 6 phones, 3 to 6 GB of memory on Android 10 to 14, with enlarged font, the interface in Arabic and an older small-screen iPhone.',
          haut: 'Example: keep at least 6 devices, Android 13 to 15 with 6 to 12 GB, a tablet, an older and a recent iPhone; one mid-range stays for those who have not changed phones.',
        } },
      band: 'Build 0.9.4 installed on all twelve phones: the four failures pass. No customer ever saw them.',
      note: 'Constructed example · fictitious configurations, builds and defects.',
    },
    jours: {
      title: 'The 90 days after launch: crashes, versions, reviews',
      alt: 'Curve of the crash rate per 1,000 sessions over the 90 days after publication. It rises to 8.4 on day 2, when an entry-level model crashes when opening the camera; version 1.0.1 on day 6 brings it to 2.6; 1.0.2 on day 21 to 0.9; 1.1 on day 45, the first evolution, leaves it at 0.7; on day 53 a best-selling phone pushes it back to 1.6, fixed by 1.1.1; it ends at 0.4 on day 90. Underneath, the reviews received each week for thirteen weeks: 42, 31, 18, 12, 9, 11, 8, 7, 10, 6, 7, 5 and 6, that is 172 reviews, all answered within 48 hours.',
      header: 'Constructed example · an ordering app, Android and iOS, from launch day to day 90',
      yLabel: 'Crashes per 1,000 sessions, per day',
      target: 'target: below 1',
      num: (v) => String(v),
      tick: (d) => `D${d}`,
      week: (w) => `W${w}`,
      events: [
        { title: 'D2 · one model crashes', sub: 'Android 10 with 2 GB, when opening the camera: 64% of crashes' },
        { title: 'D6 · version 1.0.1', sub: 'photo resized before processing, shipped in four days' },
        { title: 'D21 · version 1.0.2', sub: 'payment screen readable with enlarged font' },
        { title: 'D45 · version 1.1', sub: 'first evolution: history readable offline, asked for in reviews' },
        { title: 'D53 · a new phone', sub: 'a best-seller, added to the test fleet; 1.1.1 three days later' },
      ],
      reviews: 'Reviews received on both stores, per week',
      answered: ['172 reviews · 172 replies', 'every review read and answered', 'within 48 hours'],
      tiles: [
        { big: '8.4 → 0.4', l1: 'crashes per 1,000 sessions, from day 2 to day 90', l2: 'two phone models involved' },
        { big: '4 versions in 90 days', l1: '1.0.1, 1.0.2, 1.1 and 1.1.1', l2: 'two fixes shipped in under four days' },
        { big: '172 reviews, 172 replies', l1: 'repeated requests become version 1.1', l2: 'a named person replies, in Arabic and French', hot: true },
      ],
      note: 'Constructed example · fictitious app, rates, versions and reviews.',
    },
    appartient: {
      title: 'What belongs to you: six things that move from their side to yours',
      alt: 'Two columns. Six items leave the vendor’s column and arrive in the client’s: the Google Play Console account, the Apple developer account, the Android signing key, the back-end hosting, the database with its backups, and the source code. On the vendor’s side only an invited, named, removable access remains. Ribbon: the day you change vendor, you remove six accesses, and you have nothing to recover.',
      vendor: 'At the vendor', client: 'With you, in your name',
      rows: [
        { key: 'gplay', name: 'Google Play Console account', sub: 'opened and paid for by your company', vendor: 'invited, release role', vendorSub: 'removable in one click' },
        { key: 'apple', name: 'Apple developer account', sub: 'organisation account in the company’s name', vendor: 'invited, developer role', vendorSub: 'certificates generated from your account' },
        { key: 'cle', name: 'App signing key', sub: 'held by the store, upload key in your vault', vendor: 'copy of the upload key', vendorSub: 'replaceable without republishing' },
        { key: 'hebergement', name: 'Back-end and hosting', sub: 'hosting account and invoice in your name', vendor: 'named technical access', vendorSub: 'logged' },
        { key: 'base', name: 'Database and backups', sub: 'in your account, restore tried', vendor: 'access to the logs', vendorSub: 'no copy on their side' },
        { key: 'code', name: 'Source code', sub: 'your repository, from the first week', vendor: 'write access to the repository', vendorSub: 'removed at the end of the contract' },
      ],
      have: 'already yours',
      controls: { label: 'Already in your name', options: ['Google Play account', 'Apple account', 'Signing key', 'Hosting', 'Database', 'Source code'],
        names: ['the Google Play account', 'the Apple account', 'the signing key', 'the back-end hosting', 'the database with its backups', 'the source code'],
        none: 'Tick what is already in your name: the list of what is missing appears here.',
        all: 'Everything is already in your name: changing vendor will mean removing accesses, with nothing to recover.',
        missing: (list, n) => `Still to put in your name (${n} of 6): ${list}. Ask for it in writing before signing.`, and: ' and ', sep: ', ' },
      band: 'The day you change vendor, you remove six accesses. You have nothing to recover: everything is already yours.',
      note: 'Typical split · roles and tool names indicative.',
    },
    questions: {
      title: 'Seven questions to ask, and the answers that should worry you',
      columns: ['Reassuring answer', 'Answer that should worry you'],
      rows: [
        { label: 'Which technology, and why?', cells: ['Flutter, React Native or native, justified in writing', '“our in-house technology”'] },
        { label: 'Store accounts: in whose name?', cells: ['your company; they are invited', '“on our account, it’s simpler”'] },
        { label: 'Where will the server and database be?', cells: ['a hosting account in your name', '“on our server, we handle it”'] },
        { label: 'On which phones do you test?', cells: ['a written list, entry-level and weak network included', '“on our phones”'] },
        { label: 'When can I install the app?', cells: ['every two weeks, on your own phone', '“at the end, when it’s ready”'] },
        { label: 'How will you know it crashes?', cells: ['crash reporting from the first test build', '“your customers will tell us”'] },
        { label: 'Who publishes and answers reviews?', cells: ['a name and a delay, written in the contract', 'no precise answer'] },
      ],
    },
  },
  ar: {
    cover: {
      eyebrow: 'تطبيق الهاتف · الجزائر · 2027',
      title: ['اختيار من يبني تطبيقكم،', 'ومن يُبقيه حياً', 'بعد الإطلاق'],
      subtitle: 'حسابات المتاجر باسمكم، اختبارات على الهواتف البسيطة، والأيام التسعون بعد الإطلاق',
      strip: { contract: 'العقد', builds: 'نسخة قابلة للتثبيت كل أسبوعين', launch: 'النشر', days: ['اليوم 30', 'اليوم 60', 'اليوم 90'], life: 'أعطال، تقييمات، تحديثات' },
    },
    parc: {
      title: 'مجموعة الهواتف: أربعة أعطال تُكتشَف قبل الزبائن',
      alt: 'اثنا عشر هاتف اختبار في صفين، من هاتف أندرويد بسيط بذاكرة 2 غيغابايت إلى آيفون حديث. يمرّ مسح على كل صف: ثمانية هواتف تنجح، وأربعة تفشل (توقف التطبيق عند فتح الكاميرا على أندرويد 9 بذاكرة 2 غيغابايت، شاشة بيضاء لمدة 14 ثانية على شبكة الجيل الثالث، زر الدفع مقطوع مع الخط المكبَّر، لوحة المفاتيح تخفي الحقل على آيفون صغير). النسخة 0.9.4 تصلح الأربعة، فتصبح خضراء. أجهزة خيالية.',
      header: 'مثال مركَّب · نسخة الاختبار ' + I('0.9.3') + ' ثم ' + I('0.9.4') + '، قبل النشر بأسبوعين',
      legend: ['للاختبار', 'يفشل', 'ينجح'],
      screen: { ok: 'ينجح', fail: 'يفشل' },
      noFail: 'دون عطل',
      phones: [
        { range: 'فئة بسيطة', spec: I('Android 9 · 2 GB'), fail: 'يتوقف عند الكاميرا', fix: 'الصورة تُصغَّر قبل الإرسال' },
        { range: 'فئة بسيطة', spec: I('Android 10 · 3 GB') },
        { range: 'فئة بسيطة', spec: I('Android 11 · 3G'), fail: 'شاشة بيضاء 14 ثانية', fix: 'القائمة تُحمَّل على صفحات' },
        { range: 'فئة متوسطة', spec: I('Android 12 · 4 GB') },
        { range: 'فئة متوسطة', spec: I('Android 12') + ' · خط كبير', fail: 'زر الدفع مقطوع', fix: 'الشاشة صارت تُمرَّر' },
        { range: 'فئة متوسطة', spec: I('Android 13 · 6 GB') },
        { range: 'فئة متوسطة', spec: I('Android 14') + ' · بالعربية' },
        { range: 'فئة عليا', spec: I('Android 14 · 8 GB') },
        { range: 'فئة عليا', spec: I('Android 15 · 12 GB') },
        { range: 'لوحة', spec: I('Android 12') + ' · 10 بوصات' },
        { range: 'آيفون قديم', spec: I('iOS 16') + ' · شاشة صغيرة', fail: 'لوحة المفاتيح تخفي الحقل', fix: 'الحقل يرتفع فوقها' },
        { range: 'آيفون حديث', spec: I('iOS 18') + ' · شاشة كبيرة' },
      ],
      controls: { label: 'زبائنكم يملكون غالباً', options: [['entree', 'هواتف بسيطة'], ['milieu', 'هواتف متوسطة'], ['haut', 'هواتف راقية']],
        readouts: {
          entree: 'مثال: احتفظوا على الأقل بستة هواتف في مجموعة الاختبار، منها ثلاثة بذاكرة 2 أو 3 غيغابايت على ' + I('Android 9') + ' إلى ' + I('11') + '، وهاتف متوسط بالخط المكبَّر وآخر بالعربية.',
          milieu: 'مثال: احتفظوا على الأقل بستة هواتف، بذاكرة من 3 إلى 6 غيغابايت على ' + I('Android 10') + ' إلى ' + I('14') + '، مع الخط المكبَّر، والواجهة بالعربية، وآيفون قديم بشاشة صغيرة.',
          haut: 'مثال: احتفظوا على الأقل بستة أجهزة، ' + I('Android 13') + ' إلى ' + I('15') + ' بذاكرة من 6 إلى 12 غيغابايت، ولوحة، وآيفون قديم وآخر حديث؛ ويبقى هاتف متوسط لمن لم يغيّروا هواتفهم.',
        } },
      band: 'النسخة ' + I('0.9.4') + ' مثبَّتة على الهواتف الاثني عشر: الأعطال الأربعة تنجح. لم يرها أي زبون.',
      note: 'مثال مركَّب · أجهزة ونسخ وأعطال خيالية.',
    },
    jours: {
      title: 'الأيام التسعون بعد الإطلاق: أعطال، نسخ، تقييمات',
      alt: 'منحنى نسبة توقف التطبيق لكل 1000 جلسة خلال التسعين يوماً التي تلي النشر. ترتفع إلى 8,4 في اليوم الثاني، حين يتوقف طراز بسيط عند فتح الكاميرا؛ النسخة 1.0.1 في اليوم السادس تنزل بها إلى 2,6؛ والنسخة 1.0.2 في اليوم 21 إلى 0,9؛ والنسخة 1.1 في اليوم 45، أول تطوير، تتركها عند 0,7؛ وفي اليوم 53 يرفعها هاتف كثير المبيع إلى 1,6، فتصلحه النسخة 1.1.1؛ وتنتهي عند 0,4 في اليوم 90. وتحته التقييمات المستلمة كل أسبوع خلال ثلاثة عشر أسبوعاً: 42، 31، 18، 12، 9، 11، 8، 7، 10، 6، 7، 5، و6، أي 172 تقييماً، رُدّ عليها كلها في أقل من 48 ساعة.',
      header: 'مثال مركَّب · تطبيق طلبيات، أندرويد و' + I('iOS') + '، من يوم النشر إلى اليوم 90',
      yLabel: 'مرات توقف التطبيق لكل ألف جلسة، في اليوم',
      target: 'الهدف: أقل من 1',
      num: (v) => I(String(v).replace('.', ',')),
      tick: (d) => String(d),
      week: (w) => 'أ' + w,
      events: [
        { title: 'اليوم 2 · طراز يتوقف', sub: I('Android 10 · 2 GB') + '، عند فتح الكاميرا: ' + I('64 %') + ' من الأعطال' },
        { title: 'اليوم 6 · النسخة ' + I('1.0.1'), sub: 'الصورة تُصغَّر قبل المعالجة، نُشرت في أربعة أيام' },
        { title: 'اليوم 21 · النسخة ' + I('1.0.2'), sub: 'شاشة الدفع مقروءة مع الخط المكبَّر' },
        { title: 'اليوم 45 · النسخة ' + I('1.1'), sub: 'أول تطوير: السجل مقروء دون شبكة، طلبه المستخدمون في التقييمات' },
        { title: 'اليوم 53 · هاتف جديد', sub: 'كثير المبيع، أُضيف إلى مجموعة الاختبار؛ ' + I('1.1.1') + ' بعد ثلاثة أيام' },
      ],
      reviews: 'التقييمات المستلمة على المتجرين، في كل أسبوع',
      answered: ['172 تقييماً · 172 رداً', 'كل تقييم قُرئ ورُدّ عليه', 'في أقل من 48 ساعة'],
      tiles: [
        { big: 'من ' + I('8,4') + ' إلى ' + I('0,4'), l1: 'مرات التوقف لكل ألف جلسة، من اليوم 2 إلى اليوم 90', l2: 'طرازان من الهواتف هما السبب' },
        { big: '4 نسخ في 90 يوماً', l1: I('1.0.1') + '، ' + I('1.0.2') + '، ' + I('1.1') + '، و' + I('1.1.1'), l2: 'تصحيحان نُشرا في أقل من أربعة أيام' },
        { big: '172 تقييماً، 172 رداً', l1: 'الطلبات المتكررة تصبح النسخة ' + I('1.1'), l2: 'شخص مسمّى يرد، بالعربية والفرنسية', hot: true },
      ],
      note: 'مثال مركَّب · تطبيق ونسب ونسخ وتقييمات خيالية.',
    },
    appartient: {
      title: 'ما يعود إليكم: ستة أشياء تنتقل من جهتهم إلى جهتكم',
      alt: 'عمودان. ستة عناصر تغادر عمود مقدّم الخدمة وتصل إلى عمود الزبون: حساب ' + 'Google Play Console' + '، حساب مطوّر Apple، مفتاح توقيع تطبيق أندرويد، استضافة الخادم الخلفي، قاعدة البيانات مع نسخها الاحتياطية، والكود المصدري. لا يبقى لدى مقدّم الخدمة إلا وصول مدعوّ، باسم شخص، قابل للسحب. الشريط: يوم تغيّرون مقدّم الخدمة، تسحبون ستة وصولات، ولا شيء لاسترجاعه.',
      vendor: 'عند مقدّم الخدمة', client: 'عندكم، باسمكم',
      rows: [
        { key: 'gplay', name: 'حساب ' + I('Google Play Console'), sub: 'تفتحه مؤسستكم وتدفع اشتراكه', vendor: 'مدعوّ، بدور النشر', vendorSub: 'يُسحَب بنقرة' },
        { key: 'apple', name: 'حساب مطوّر ' + I('Apple'), sub: 'حساب مؤسسة باسم الشركة', vendor: 'مدعوّ، بدور المطوّر', vendorSub: 'الشهادات تُنشأ من حسابكم' },
        { key: 'cle', name: 'مفتاح توقيع التطبيق', sub: 'يحفظه المتجر، ومفتاح الرفع في خزنتكم', vendor: 'نسخة من مفتاح الرفع', vendorSub: 'يُستبدَل دون إعادة النشر' },
        { key: 'hebergement', name: 'الخادم الخلفي والاستضافة', sub: 'حساب الاستضافة والفاتورة باسمكم', vendor: 'وصول تقني باسم شخص', vendorSub: 'مسجَّل في السجل' },
        { key: 'base', name: 'قاعدة البيانات والنسخ الاحتياطية', sub: 'في حسابكم، والاسترجاع مجرَّب', vendor: 'اطلاع على السجلات', vendorSub: 'لا نسخة عنده' },
        { key: 'code', name: 'الكود المصدري', sub: 'مستودعكم، منذ الأسبوع الأول', vendor: 'حق الكتابة في المستودع', vendorSub: 'يُسحَب في نهاية العقد' },
      ],
      have: 'لكم من قبل',
      controls: { label: 'ما هو باسمكم من قبل', options: ['حساب Google Play', 'حساب Apple', 'مفتاح التوقيع', 'الاستضافة', 'قاعدة البيانات', 'الكود المصدري'],
        names: ['حساب ' + I('Google Play'), 'حساب ' + I('Apple'), 'مفتاح التوقيع', 'استضافة الخادم الخلفي', 'قاعدة البيانات ونسخها الاحتياطية', 'الكود المصدري'],
        none: 'اختاروا ما هو باسمكم من قبل: قائمة ما ينقص تظهر هنا.',
        all: 'كل شيء باسمكم من قبل: تغيير مقدّم الخدمة سيكون بسحب الوصولات، دون استرجاع أي شيء.',
        missing: (list, n) => `ما بقي ليُوضَع باسمكم (${n} من 6): ${list}. اطلبوه كتابةً قبل التوقيع.`, and: ' و', sep: '، ' },
      band: 'يوم تغيّرون مقدّم الخدمة، تسحبون ستة وصولات. لا شيء لاسترجاعه: كل شيء لكم من قبل.',
      note: 'توزيع نموذجي · الأدوار وأسماء الأدوات للتوضيح.',
    },
    questions: {
      title: 'سبعة أسئلة تُطرَح، والأجوبة التي يجب أن تنبّهكم',
      columns: ['جواب مطمئن', 'جواب يجب أن ينبّهكم'],
      rows: [
        { label: 'أي تقنية، ولماذا لهذا المشروع؟', cells: ['فلاتر أو ' + I('React Native') + ' أو تطوير أصلي، مع تبرير مكتوب', '«تقنيتنا الخاصة»'] },
        { label: 'باسم من ستكون حسابات المتاجر؟', cells: ['باسم مؤسستكم، وهم مدعوّون', '«على حسابنا، أسهل»'] },
        { label: 'أين سيكون الخادم وقاعدة البيانات؟', cells: ['استضافة باسمكم', '«على خادمنا، نتكفّل بذلك»'] },
        { label: 'على أي هواتف تختبرون؟', cells: ['قائمة مكتوبة، تشمل الهواتف البسيطة والشبكة الضعيفة', '«على هواتفنا»'] },
        { label: 'متى أستطيع تثبيت التطبيق؟', cells: ['كل أسبوعين، على هاتفكم', '«في النهاية، حين يجهز كل شيء»'] },
        { label: 'كيف ستعرفون أنه يتوقف؟', cells: ['متابعة الأعطال منذ أول نسخة اختبار', '«زبائنكم سيخبروننا»'] },
        { label: 'من ينشر ومن يرد على التقييمات؟', cells: ['اسم ومهلة، مكتوبان في العقد', 'لا جواب واضح'] },
      ],
    },
  },
};
