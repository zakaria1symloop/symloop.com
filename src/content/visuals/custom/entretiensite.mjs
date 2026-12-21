// Bespoke animated figures for the 2027 post "Maintenance site web en Algérie" (the routine upkeep of a website or a web
// platform after delivery: updates, backups with a restore test, watching, small corrections). A month dial with six
// call-outs, a cover of four panels over a browser window with things falling on it, and two key boards above four padlocks.
//  coverArt():  the cover; a browser window with a pulse line, and four round badges (updates, backups, watching,
//               corrections) that light in turn.
//  derive():    reader-driven range (data-v, 0 to 24, step 2): months since delivery with nothing done. A dial whose hand
//               moves month by month; six call-outs around it, one per thing that silently stops being right at the month
//               given in FAIL. Things no longer in order = off(v), updates waiting = pending(v), alerts received = 0.
//  travaux():   reader-driven toggles (data-t-*): the four jobs carried out. Four things fall on every site; a panel in
//               place stops what falls in its column, a missing panel lets it reach the browser window. Count = covered().
//  cles():      reader-driven choice (data-choice): in whose name the accounts are opened (all the provider's, shared, all
//               the company's). Five keys hang on the provider's board or the company's = MINE; four actions on the day the
//               provider stops answering are padlocked or open, each needing the keys in ACTS. Count = can().
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './entretiensite-strings.mjs';

export const STRINGS = DRAWN;
const NIGHT = '#0C1016';
const PANEL = '#141B24';
const EDGE = '#3A4654';
const INK = '#10141A';
const MINT = '#5EE0B5';
const AMBER = '#F2B544';
const CORAL = '#FF8F7A';
const SKY = '#8FC7FF';
const VIOLET = '#C3B1FF';
const STONE = '#98A3AE';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => Number(n).toFixed(1);
const num = (c, n) => (c.rtl ? I(n) : String(n));
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, f1(x), f1(y), str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, color, sw = 1, extra = '') => `<line x1="${f1(c.X(x1))}" y1="${f1(y1)}" x2="${f1(c.X(x2))}" y2="${f1(y2)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${extra}/>`;
const pd = (c, d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, x, y) => `${f1(c.X(+x))} ${f1(+y)}`);
const curve = (c, d, color, sw = 2, extra = '') => `<path d="${pd(c, d)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, stroke, sw, dash, fill = 'none') => `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
const dot = (c, x, y, r, o) => circle(c, f1(x), f1(y), r, o);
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
const span = (a, b) => { const o = []; for (let v = a; v <= b; v += 1) o.push(v); return o; };
// a tick, never mirrored: it reads the same way in every language
const tick = (c, x, y, k, color, sw, extra = '') => `<path d="M ${f1(c.X(x) - 12 * k)} ${f1(y + 1 * k)} L ${f1(c.X(x) - 3 * k)} ${f1(y + 10 * k)} L ${f1(c.X(x) + 13 * k)} ${f1(y - 9 * k)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// small drawn things
const keyIcon = (c, x, y, col, extra = '') => `<g${extra}>` + circle(c, x, y, 11, { fill: NIGHT, stroke: col, sw: 4 }) + seg(c, x + 11, y, x + 46, y, col, 4) + seg(c, x + 34, y, x + 34, y + 10, col, 4) + seg(c, x + 44, y, x + 44, y + 10, col, 4) + '</g>';
const lock = (c, x, y, col, opened) => curve(c, opened
  ? `M ${x - 8} ${y - 4} L ${x - 8} ${y - 18} Q ${x - 8} ${y - 28} ${x} ${y - 28} Q ${x + 8} ${y - 28} ${x + 8} ${y - 20}`
  : `M ${x - 8} ${y - 4} L ${x - 8} ${y - 14} Q ${x - 8} ${y - 24} ${x} ${y - 24} Q ${x + 8} ${y - 24} ${x + 8} ${y - 14} L ${x + 8} ${y - 4}`, col, 4)
  + rect(c, x - 14, y - 4, 28, 22, { fill: opened ? NIGHT : col, stroke: col, sw: 3, r: 4 });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'enc'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: AMBER }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-44}}@keyframes ${P}-lit{0%,100%{opacity:.28}12%,38%{opacity:1}55%{opacity:.28}}@keyframes ${P}-turn{to{transform:rotate(360deg)}}`);
  // the site, with a pulse line
  s += rect(c, 80, 404, 390, 196, { fill: NIGHT, stroke: SKY, sw: 5, r: 14 }) + seg(c, 82, 448, 468, 448, SKY, 3);
  [0, 1, 2].forEach((q) => { s += circle(c, 108 + q * 24, 427, 6, { fill: q === 0 ? MINT : EDGE }); });
  s += curve(c, 'M 106 528 L 206 528 L 230 486 L 262 566 L 290 528 L 444 528', EDGE, 4);
  s += curve(c, 'M 106 528 L 206 528 L 230 486 L 262 566 L 290 528 L 444 528', MINT, 4, ` stroke-dasharray="22 22" style="animation:${P}-dash 1.6s linear infinite"`);
  s += seg(c, 486, 502, 1034, 502, EDGE, 3, ' stroke-dasharray="4 10"');
  // four jobs, lit in turn
  const BX = [574, 714, 854, 994]; const COL = [SKY, VIOLET, AMBER, MINT];
  BX.forEach((x, q) => {
    let g = circle(c, x, 502, 50, { fill: NIGHT, stroke: COL[q], sw: 5 });
    if (q === 0) g += `<g style="transform-box:fill-box;transform-origin:center;animation:${P}-turn 9s linear infinite">` + ring(c, x, 502, 24, COL[q], 5, '50 26') + '</g>';
    if (q === 1) g += [0, 1, 2].map((r) => rect(c, x - 24, 480 + r * 17, 48, 11, { fill: r === 0 ? COL[q] : NIGHT, stroke: COL[q], sw: 3, r: 3 })).join('');
    if (q === 2) g += circle(c, x, 502, 9, { fill: COL[q] }) + ring(c, x, 502, 24, COL[q], 4, '6 8');
    if (q === 3) g += tick(c, x, 502, 1.5, COL[q], 6);
    s += `<g style="animation:${P}-lit 6s ease-in-out ${(q * 1.5).toFixed(1)}s infinite">${g}</g>`;
  });
  s += tx(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. the months pass, nothing is done ───────────────────────────────────
export const MONTHS = 24;
export const STEP = 2;
const D_DEF = 14;
export const THINGS = ['maj', 'formulaire', 'sauvegarde', 'certificat', 'langage', 'domaine'];
// constructed: the month from which each thing is silently no longer right, when nobody looks after the site
export const FAIL = { maj: 2, formulaire: 6, sauvegarde: 10, certificat: 14, langage: 18, domaine: 24 };
export const off = (v) => THINGS.filter((k) => v >= FAIL[k]);
// constructed: one more update waiting every two months
export const pending = (v) => Math.floor(v / STEP);
const STATES = span(0, MONTHS / STEP).map((q) => q * STEP);

export function derive(t, rtl, v0 = D_DEF) {
  const c = ctx(rtl); const P = 'ena'; const css = new Set(); const H = 1310;
  let s = head(c, t, H);
  css.add(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-dash{to{stroke-dashoffset:-30}}`);
  // a group shown for the listed months only
  const ids = new Map();
  const G = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join(',');
    if (!ids.has(key)) { ids.set(key, ids.size); css.add(`${vs.map((v) => `div[data-v="${v}"]>svg .${P}-s${ids.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-t ${P}-x ${P}-s${ids.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const from = (m) => STATES.filter((v) => v >= m); const before = (m) => STATES.filter((v) => v < m);
  const blink = (inner, q = 0) => `<g class="${P}-an" style="animation:${P}-bl ${(1.4 + (q % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${inner}</g>`;
  const one = (x, y, str, w, fill, weight = 300) => fit(c, x, y, str, w, 28, 1, 0, { fill, weight });
  const CX = 600; const CY = 500; const R = 170;
  const ANG = (m) => ((-150 + (m / MONTHS) * 300) * Math.PI) / 180;
  const PT = (m, r) => [CX + r * Math.sin(ANG(m)), CY - r * Math.cos(ANG(m))];
  // the month reached
  STATES.forEach((v) => {
    const n = off(v).length;
    s += G([v], fit(c, 80, 178, t.line(v, n), 1040, 28, 1, 0, { fill: n === 0 ? MINT : v >= MONTHS ? CORAL : AMBER }), ` data-month="${v}" data-out-of-order="${n}" data-updates-waiting="${pending(v)}" data-alerts-received="0"`);
  });
  // the dial
  s += circle(c, CX, CY, 190, { fill: PANEL, stroke: EDGE, sw: 2 }) + circle(c, CX, CY, R, { fill: 'none', stroke: 'rgba(255,255,255,.08)', sw: 2 });
  STATES.forEach((m) => { const [x, y] = PT(m, R); s += dot(c, x, y, 5, { fill: EDGE }) + G(from(m), dot(c, x, y, 6, { fill: AMBER })); });
  [0, MONTHS].forEach((m) => { const [x, y] = PT(m, 224); s += tx(c, x, y + 10, num(c, m), { size: 28, fill: STONE, anchor: 'middle' }); });
  STATES.forEach((v) => { const [x, y] = PT(v, 146); s += G([v], seg(c, CX, CY, x, y, AMBER, 6) + dot(c, x, y, 9, { fill: AMBER, stroke: INK, sw: 2 })); });
  s += circle(c, CX, CY, 14, { fill: NIGHT, stroke: AMBER, sw: 4 });
  STATES.forEach((v) => { s += G([v], tx(c, CX, 744, t.month(v), { size: 40, font: 'serif', fill: AMBER, anchor: 'middle' })); });
  // six things, each with the month from which it is no longer right
  const BOX = { maj: [80, 596], formulaire: [80, 416], sauvegarde: [80, 236], certificat: [800, 236], langage: [800, 416], domaine: [800, 596] };
  THINGS.forEach((k, i) => {
    const [bx, by] = BOX[k]; const m = FAIL[k]; const [px, py] = PT(m, R); const [qx, qy] = PT(m, 188);
    const ex = bx < CX ? bx + 320 : bx; const ey = by + 65;
    s += G(before(m), seg(c, qx, qy, ex, ey, EDGE, 3, ' stroke-dasharray="4 8"') + dot(c, px, py, 12, { fill: NIGHT, stroke: MINT, sw: 4 }));
    s += G(from(m), seg(c, qx, qy, ex, ey, CORAL, 3, ` stroke-dasharray="8 7" class="${P}-an" style="animation:${P}-dash 1.6s linear infinite"`) + blink(ring(c, px, py, 21, CORAL, 3, '5 6'), i) + dot(c, px, py, 13, { fill: CORAL, stroke: INK, sw: 2 }));
    s += G(before(m), rect(c, bx, by, 320, 130, { fill: 'rgba(94,224,181,.05)', stroke: MINT, sw: 3, r: 14 }) + one(bx + 22, by + 100, t.ok[i], 280, MINT), ` data-thing="${k}" data-in-order="1"`);
    const bad = (str) => rect(c, bx, by, 320, 130, { fill: 'rgba(255,143,122,.07)', stroke: CORAL, sw: 3, r: 14, dash: '8 7' }) + one(bx + 22, by + 100, str, 280, CORAL);
    if (typeof t.ko[i] === 'function') from(m).forEach((v) => { s += G([v], bad(t.ko[i](pending(v))), ` data-thing="${k}" data-in-order="0" data-waiting="${pending(v)}"`); });
    else s += G(from(m), bad(t.ko[i]), ` data-thing="${k}" data-in-order="0" data-from-month="${m}"`);
    s += `<g data-thing="${k}">${one(bx + 22, by + 50, t.things[i], 280, C.fg, 500)}</g>`;
  });
  // three counts
  const KX = [80, 440, 800];
  s += seg(c, 80, 786, 1120, 786, 'rgba(255,255,255,.1)', 2);
  t.kpi.forEach((l, j) => { s += fit(c, KX[j], 932, l, 320, 28, 2, 36, { fill: C.fg70 }); });
  STATES.forEach((v) => {
    const n = off(v).length;
    s += G([v], tx(c, KX[0], 886, num(c, `${n}/${THINGS.length}`), { size: 84, font: 'serif', fill: n === 0 ? MINT : n < 3 ? AMBER : CORAL }) + tx(c, KX[1], 886, num(c, pending(v)), { size: 84, font: 'serif', fill: pending(v) ? AMBER : MINT }));
  });
  s += tx(c, KX[2], 886, num(c, 0), { size: 84, font: 'serif', fill: STONE });
  // what a visitor lives through
  s += rect(c, 80, 1004, 1040, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 14 }) + tx(c, 112, 1052, t.seenLabel, { size: 28, fill: STONE });
  t.seen.forEach((str, q) => { s += G(STATES.filter((v) => off(v).filter((k) => k !== 'maj').length === q), fit(c, 112, 1098, str, 976, 29, 2, 38, { fill: C.fg })); });
  s += footer(c, t, 1218);
  return s + `<style>${[...css].join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. four jobs: what each one stops ─────────────────────────────────────
export const JOBS = ['maj', 'sauvegarde', 'veille', 'retouches'];
export const T_ON = ['maj'];
export const covered = (st) => JOBS.filter((k) => st[k]).length;
const JCOL = { maj: SKY, sauvegarde: VIOLET, veille: AMBER, retouches: MINT };
const JTINT = { maj: 'rgba(143,199,255,.12)', sauvegarde: 'rgba(195,177,255,.12)', veille: 'rgba(242,181,68,.12)', retouches: 'rgba(94,224,181,.12)' };

export function travaux(t, rtl, on0 = T_ON) {
  const c = ctx(rtl); const P = 'enb'; const css = []; const H = 1340;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-stop{0%{transform:translateY(0);opacity:0}15%,80%{opacity:1}100%{transform:translateY(84px);opacity:0}}@keyframes ${P}-pass{0%{transform:translateY(0);opacity:0}12%,85%{opacity:1}100%{transform:translateY(176px);opacity:0}}`);
  JOBS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const has = (k) => on0.includes(k);
  const st0 = Object.fromEntries(JOBS.map((k) => [k, has(k)]));
  const on = (k, inner) => `<g class="${P}-t ${P}-x ${P}-on-${k}" data-job="${k}" data-carried-out="1" opacity="${has(k) ? 1 : 0}">${inner}</g>`;
  const offg = (k, inner) => `<g class="${P}-t ${P}-d ${P}-off-${k}" data-job="${k}" data-carried-out="0" opacity="${has(k) ? 0 : 1}">${inner}</g>`;
  const blink = (inner, q = 0) => `<g class="${P}-an" style="animation:${P}-bl ${(1.5 + (q % 4) * 0.25).toFixed(2)}s ease-in-out infinite">${inner}</g>`;
  const fall = (x, y, col, name, dur, delay) => `<g class="${P}-an" style="animation:${P}-${name} ${dur}s ease-in ${delay}s infinite">${circle(c, x, y, 8, { fill: col })}</g>`;
  const CXS = [210, 470, 730, 990];
  s += tx(c, 80, 178, t.lead, { size: 28, fill: STONE });
  // the site, under the cover
  s += rect(c, 80, 620, 1040, 180, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + seg(c, 82, 668, 1118, 668, EDGE, 2);
  [0, 1, 2].forEach((q) => { s += circle(c, 112 + q * 24, 644, 7, { fill: q === 0 ? MINT : EDGE }); });
  s += tx(c, 196, 654, t.site, { size: 28, fill: STONE });
  JOBS.forEach((k, i) => {
    const x = CXS[i]; const col = JCOL[k];
    // what falls, whatever is done
    s += tx(c, x, 248, t.falls[i], { size: 28, fill: C.fg70, anchor: 'middle' }) + seg(c, x - 70, 270, x + 70, 270, EDGE, 3);
    s += seg(c, x, 282, x, 390, STONE, 3, ' stroke-dasharray="3 9"') + fall(x, 296, STONE, 'stop', 2.4, (i * 0.4).toFixed(1)) + fall(x, 296, STONE, 'stop', 2.4, (1.2 + i * 0.4).toFixed(1));
    // the panel in place: it stops here
    s += on(k, rect(c, x - 120, 400, 240, 100, { fill: JTINT[k], stroke: col, sw: 4, r: 12 }) + seg(c, x - 26, 392, x + 26, 392, col, 5)
      + circle(c, x, 734, 24, { fill: NIGHT, stroke: MINT, sw: 4 }) + tick(c, x, 734, 0.9, MINT, 5));
    // the panel missing: it reaches the site
    s += offg(k, rect(c, x - 120, 400, 240, 100, { fill: 'none', stroke: EDGE, sw: 3, r: 12, dash: '7 8' })
      + seg(c, x, 510, x, 700, CORAL, 3, ' stroke-dasharray="3 9"') + fall(x, 516, CORAL, 'pass', 2.2, (i * 0.3).toFixed(1)) + fall(x, 516, CORAL, 'pass', 2.2, (1.1 + i * 0.3).toFixed(1))
      + blink(ring(c, x, 734, 34, CORAL, 3, '5 6'), i) + circle(c, x, 734, 24, { fill: CORAL, stroke: INK, sw: 2 }) + text(c, x, 744, '!', { size: 30, fill: INK, anchor: 'middle', weight: 700 }));
    s += `<g data-job="${k}">${tx(c, x, 442, t.jobs[i][0], { size: 28, fill: C.fg, anchor: 'middle', weight: 500 })}${tx(c, x, 478, t.jobs[i][1], { size: 28, fill: C.fg70, anchor: 'middle' })}</g>`;
    // one line per job
    const y = 866 + i * 62;
    s += on(k, circle(c, 94, y - 9, 10, { fill: col }) + fit(c, 124, y, t.on[i], 996, 28, 1, 0, { fill: C.fg }));
    s += offg(k, ring(c, 94, y - 9, 9, CORAL, 3, '4 4') + fit(c, 124, y, t.off[i], 996, 28, 1, 0, { fill: CORAL }));
  });
  // how many jobs are carried out, for each of the sixteen combinations
  s += seg(c, 80, 1096, 1120, 1096, 'rgba(255,255,255,.1)', 2) + tx(c, 80, 1160, t.countLabel, { size: 30, fill: C.fg });
  const byCount = new Map();
  span(0, 15).forEach((m) => { const st = Object.fromEntries(JOBS.map((k, i) => [k, !!((m >> i) & 1)])); const n = covered(st); byCount.set(n, [...(byCount.get(n) || []), m]); });
  const sel = (m) => `div${JOBS.map((k, i) => ((m >> i) & 1 ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  byCount.forEach((ms, n) => {
    css.push(`${ms.map((m) => `${sel(m)} .${P}-k${n}`).join(',')}{opacity:1}`);
    const col = n === JOBS.length ? MINT : n >= 2 ? AMBER : CORAL;
    s += `<g class="${P}-t ${P}-x ${P}-k${n}" data-jobs-carried-out="${n}" opacity="${n === covered(st0) ? 1 : 0}">${tx(c, 1120, 1176, num(c, `${n}/${JOBS.length}`), { size: 84, font: 'serif', fill: col, anchor: 'end' })}</g>`;
  });
  s += footer(c, t, 1246);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. who holds the keys ─────────────────────────────────────────────────
export const HOLD = ['presta', 'mixte', 'entreprise'];
const K_DEF = 'presta';
export const KEYS = ['domaine', 'hebergement', 'code', 'sauvegardes', 'services'];
// constructed: which of the five accounts are opened in the company's name
export const MINE = { presta: [0, 0, 0, 0, 0], mixte: [1, 1, 0, 0, 0], entreprise: [1, 1, 1, 1, 1] };
// what the company may have to do alone the day the provider stops answering, and the keys each action needs:
// renew the domain name, fix a page, put yesterday's copy back online, hand the site to another provider
export const ACTS = [['domaine'], ['hebergement', 'code'], ['hebergement', 'sauvegardes'], ['domaine', 'hebergement', 'code', 'sauvegardes', 'services']];
export const mine = (k) => MINE[k].filter(Boolean).length;
const able = (k, need) => need.every((key) => MINE[k][KEYS.indexOf(key)]);
export const can = (k) => ACTS.filter((need) => able(k, need)).length;
const HCOL = { presta: CORAL, mixte: AMBER, entreprise: MINT };

export function cles(t, rtl, st = K_DEF) {
  const c = ctx(rtl); const P = 'end'; const css = []; const H = 1400;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}`);
  HOLD.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => HOLD.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-accounts="${k}" data-keys-company="${mine(k)}" data-actions-possible="${can(k)}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const blink = (inner, q = 0) => `<g class="${P}-an" style="animation:${P}-bl ${(1.5 + (q % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${inner}</g>`;
  const swing = (q) => ` class="${P}-an" style="transform-box:fill-box;transform-origin:${c.rtl ? 'right' : 'left'} center;animation:${P}-sw ${(2.6 + (q % 3) * 0.4).toFixed(1)}s ease-in-out infinite"`;
  const BX = [80, 620]; const RY = (i) => 352 + i * 64;
  each((k, i) => fit(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: HCOL[k] }));
  // two key boards, five hooks each
  BX.forEach((x, b) => {
    s += rect(c, x, 214, 500, 460, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + tx(c, x + 32, 264, t.boards[b], { size: 28, fill: b ? C.fg : STONE, weight: 500 }) + seg(c, x + 32, 290, x + 468, 290, EDGE, 2);
    KEYS.forEach((key, i) => { s += ring(c, x + 46, RY(i), 11, EDGE, 3, '3 5') + seg(c, x + 46, RY(i) - 26, x + 46, RY(i) - 13, EDGE, 3); });
  });
  each((k) => {
    let g = '';
    KEYS.forEach((key, i) => {
      const b = MINE[k][i]; const x = BX[b]; const col = b ? MINT : CORAL;
      g += `<g data-key="${key}" data-in-company-name="${b}">` + keyIcon(c, x + 46, RY(i), col, swing(i)) + tx(c, x + 112, RY(i) + 10, t.keys[i], { size: 28, fill: C.fg, weight: b ? 500 : 300 }) + '</g>';
    });
    if (k === 'entreprise') g += fit(c, BX[0] + 86, RY(1) + 10, t.guest, 380, 28, 3, 38, { fill: STONE }) + KEYS.map((key, i) => ring(c, BX[0] + 46, RY(i), 11, STONE, 3, '3 5')).join('');
    return g;
  });
  // the day the provider stops answering: four actions, padlocked or not
  s += tx(c, 80, 744, t.dayLabel, { size: 28, fill: STONE });
  ACTS.forEach((need, j) => {
    const y = 808 + j * 68;
    s += seg(c, 80, y - 44, 1120, y - 44, 'rgba(255,255,255,.08)', 2);
    s += `<g data-action="${j + 1}" data-needs="${need.join(' ')}">${fit(c, 146, y, t.acts[j], 760, 28, 1, 0, { fill: C.fg })}</g>`;
  });
  each((k) => ACTS.map((need, j) => {
    const y = 808 + j * 68; const ok = able(k, need);
    return (ok ? lock(c, 104, y - 12, MINT, true) : blink(lock(c, 104, y - 12, CORAL, false), j)) + tx(c, 1120, y, ok ? t.yes : t.no, { size: 28, fill: ok ? MINT : CORAL, anchor: 'end', weight: 500 });
  }).join(''));
  // two counts
  s += seg(c, 80, 1056, 1120, 1056, 'rgba(255,255,255,.1)', 2);
  const KX = [80, 600];
  t.kpi.forEach((l, j) => { s += fit(c, KX[j], 1206, l, 480, 28, 2, 36, { fill: C.fg70 }); });
  each((k) => tx(c, KX[0], 1158, num(c, `${mine(k)}/${KEYS.length}`), { size: 84, font: 'serif', fill: HCOL[k] }) + tx(c, KX[1], 1158, num(c, `${can(k)}/${ACTS.length}`), { size: 84, font: 'serif', fill: HCOL[k] }));
  s += footer(c, t, 1306);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
export function deriveControls(locale) {
  const t = lang(locale).derive;
  return { type: 'range', label: t.label, min: 0, max: MONTHS, step: STEP, default: D_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, off(v).map((k) => t.names[THINGS.indexOf(k)]), pending(v)) };
}
export function travauxControls(locale) {
  const t = lang(locale).travaux;
  return { type: 'toggles', label: t.label, options: JOBS.map((value, i) => ({ value, label: t.options[i], on: T_ON.includes(value) })), readout: (st) => { const miss = JOBS.map((k, i) => (st[k] ? -1 : i)).filter((i) => i >= 0); return miss.length === 0 ? t.all : miss.length === JOBS.length ? t.none : t.say(covered(st), miss.map((i) => t.names[i])); } };
}
export function clesControls(locale) {
  const t = lang(locale).cles;
  return { type: 'choice', label: t.label, default: K_DEF, options: HOLD.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[HOLD.indexOf(st)] };
}
