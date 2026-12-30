// Bespoke animated figures for the 2027 post "Logiciel kiné en Algérie" (a physiotherapy practice tool where a
// prescription is a number of sessions that the software counts, and a patient app that carries the practice's own
// home exercise programme between two sessions; and how it is built).
//  coverArt():  the cover; a ring of twelve session dots lighting up one by one, a card with the four counts and a
//               blinking "end of series" flag, and the patient's phone where two exercises get ticked.
//  parcours():  six steps (prescription, initial assessment, sessions, home programme, final assessment, summary) in a
//               vertical rail on one side; each lights up in turn while the other side shows what the file holds at
//               that moment (a document, three assessment cards, twelve session boxes filling, a phone, three readings
//               per field, a PDF summary and its envelope). Same keyframes for both sides, so they stay in step.
//  compteur():  reader-driven range (data-v, 0 to 14 appointments passed): a ring of twelve segments, four counters
//               (prescribed, done, missed, left), the fourteen appointments of the series (4 and 9 missed, ABSENT) and
//               what reception sees (mem). Counts = ktally(v).
//  agenda():    reader-driven choice (data-choice): a day grid with one column per resource (two tables and a room) and
//               practitioner colours; a cancellation filled from the waiting list and a counted no-show, a refused
//               double booking of one table with two offers, or a series of 12 laid out over four weeks.
//  bilan():     three assessment fields chosen by the practitioner, then three small charts that draw themselves (three
//               readings each, values invented) and what the software does and does not do with them.
//  programme(): reader-driven toggles (data-t-*): six planned home exercises (A, B, C on three days) on the patient's
//               phone; the practitioner's view counts the ticks with one CSS class per count (every combination of
//               :not() selectors), shows each day's chips and pain notes, and the patient's message.
// Every count, code, time, value and exercise is a constructed example; no real exercise is drawn. Coordinates are
// logical and mirrored for Arabic. Animation is CSS only. A state only switches when the SVG sits inside the page
// wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './kine-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11161D';
const DEEP = '#06080C';
const BODY = '#1B222B';
const EDGE = '#3A4654';
const MIST = '#C4CDD7';
const STEEL = '#8E9AA9';
const SKY = '#7DB8FF';
const TEAL = '#4FD1C5';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '⁦' + x + '⁩';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// points on a circle (angles in degrees, 0 = to the right, 90 = up), as a polyline so mirroring stays exact
const arc = (cx, cy, r, a0, a1, n = 28) => Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
const band = (c, cx, cy, r, a0, a1, col, w) => `<path d="${pts(c, arc(cx, cy, r, a0, a1, 10))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="butt"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__knOver (used by a check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__knOver) globalThis.__knOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__knOver) globalThis.__knOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__knOver) globalThis.__knOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: TEAL });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;
const phone = (c, x, y, w, h) => rect(c, x, y, w, h, { fill: BODY, stroke: STEEL, sw: 3, r: 30 }) + rect(c, x + 14, y + 18, w - 28, h - 36, { fill: DEEP, stroke: EDGE, sw: 2, r: 18 });
// a play triangle that always points right, as play icons do in every script
const play = (c, x, y, h, col) => { const X = c.X(x); return `<path d="M ${r1(X - h * 0.4)} ${r1(y - h / 2)} L ${r1(X - h * 0.4)} ${r1(y + h / 2)} L ${r1(X + h * 0.5)} ${r1(y)} Z" fill="${col}"/>`; };
const dig = (c, s) => (/\d/.test(s) && !/[⁦]/.test(s) ? fig(c, s) : s);

// the six step pictograms, centred on (x, y)
const ICON = {
  presc: (c, x, y, col) => rect(c, x - 18, y - 24, 36, 48, { fill: 'none', stroke: col, sw: 3, r: 4 }) + [-10, 0, 10].map((d) => seg(c, x - 9, y + d, x + 9, y + d, col, 3)).join(''),
  bilan: (c, x, y, col) => path(c, arc(x, y + 8, 20, 180, 0, 12), col, 3) + seg(c, x, y + 8, x + 12, y - 8, col, 3) + circle(c, x, y + 8, 4, { fill: col }),
  seances: (c, x, y, col) => rect(c, x - 22, y - 18, 44, 40, { fill: 'none', stroke: col, sw: 3, r: 5 }) + seg(c, x - 22, y - 6, x + 22, y - 6, col, 3) + seg(c, x - 10, y - 24, x - 10, y - 14, col, 3) + seg(c, x + 10, y - 24, x + 10, y - 14, col, 3)
    + [[-10, 6], [0, 6], [10, 6], [-10, 14], [0, 14]].map(([dx, dy]) => circle(c, x + dx, y + dy, 2.8, { fill: col })).join(''),
  programme: (c, x, y, col) => rect(c, x - 14, y - 24, 28, 48, { fill: 'none', stroke: col, sw: 3, r: 6 }) + tick(c, x, y, col, 3, 0.6),
  bilanFin: (c, x, y, col) => path(c, [[x - 20, y - 22], [x - 20, y + 20], [x + 22, y + 20]], col, 3) + path(c, [[x - 14, y + 8], [x - 2, y - 2], [x + 8, y + 2], [x + 18, y - 14]], col, 3),
  synthese: (c, x, y, col) => rect(c, x - 22, y - 15, 44, 32, { fill: 'none', stroke: col, sw: 3, r: 4 }) + path(c, [[x - 22, y - 15], [x, y + 3], [x + 22, y - 15]], col, 3),
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'kn0'; const H = 670;
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}`];
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: TEAL }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // twelve sessions on a ring; ten of them light up one by one
  const CX = 210; const CY = 520; const R = 100;
  for (let k = 0; k < 12; k += 1) {
    const a = ((90 - k * 30) * Math.PI) / 180; const x = CX + R * Math.cos(a); const y = CY - R * Math.sin(a);
    s += circle(c, x, y, 15, { fill: DEEP, stroke: EDGE, sw: 3 });
    if (k < 10) {
      const p = 4 + k * 7;
      keys.push(`@keyframes ${P}-d${k}{0%,${p}%{opacity:0}${p + 2}%,92%{opacity:1}97%,100%{opacity:0}}`);
      s += mv(P, `${P}-d${k} 10s ease-out infinite`, circle(c, x, y, 15, { fill: TEAL }));
    }
  }
  s += say(c, CX, CY + 10, fig(c, '10/12'), { size: 46, font: 'serif', fill: C.fg, anchor: 'middle' }) + mid(c, CX, CY + 48, t.ringLabel, 9, { fill: C.fg55 });
  // the four counts and the end-of-series flag
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 326, 520, 384, 520, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += rect(c, 392, 392, 420, 256, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const vals = ['12', '10', '2', '2']; const vc = [MIST, TEAL, ROSE, GOLD];
  t.rows.forEach((l, i) => { s += one(c, 416, 432 + i * 38, l, 18, { fill: C.fg70 }) + say(c, 788, 432 + i * 38, fig(c, vals[i]), { size: 30, anchor: 'end', fill: vc[i], weight: 500 }); });
  s += mv(P, `${P}-blink 2s ease-in-out infinite`, rect(c, 408, 568, 388, 54, { fill: tint(GOLD, 0.16), stroke: GOLD, sw: 2, r: 27 })) + mid(c, 602, 604, t.flag, 27, { fill: GOLD, weight: 500 });
  // the patient's phone
  s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 816, 520, 862, 520, TEAL, 4, ' stroke-dasharray="8 6"'));
  s += phone(c, 868, 380, 240, 270) + mid(c, 988, 432, t.phone, 12, { fill: C.fg, weight: 500 });
  t.ex.forEach((l, i) => {
    const y = 486 + i * 52;
    s += circle(c, 906, y - 10, 15, { fill: 'none', stroke: EDGE, sw: 3 }) + one(c, 932, y, l, 11, { fill: C.fg70 });
    if (i < 2) {
      keys.push(`@keyframes ${P}-t${i}{0%,${30 + i * 20}%{opacity:0}${33 + i * 20}%,92%{opacity:1}97%,100%{opacity:0}}`);
      s += mv(P, `${P}-t${i} 10s ease-out infinite`, circle(c, 906, y - 10, 15, { fill: LIME }) + tick(c, 906, y - 10, DEEP, 3, 0.55));
    }
  });
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 1. from prescription to summary ───────────────────────────────────────
export const STEPS = ['presc', 'bilan', 'seances', 'programme', 'bilanFin', 'synthese'];
const STC = [SKY, LILAC, TEAL, LIME, GOLD, CORAL];
const STILL = 2; // the step shown in the JPG and with reduced motion

export function parcours(t, rtl) {
  const c = ctx(rtl); const P = 'knp'; const H = 1080; const N = STEPS.length; const T = 18;
  const win = (i) => {
    const a = (i / N) * 100; const b = ((i + 1) / N) * 100;
    if (i === 0) return `0%,${(b - 0.8).toFixed(2)}%{opacity:1}${b.toFixed(2)}%,99.40%{opacity:0}100%{opacity:1}`;
    return `0%,${a.toFixed(2)}%{opacity:0}${(a + 0.8).toFixed(2)}%,${Math.min(99.4, b - 0.8).toFixed(2)}%{opacity:1}${Math.min(100, b).toFixed(2)}%,100%{opacity:0}`;
  };
  const keys = [`@keyframes ${P}-run{to{stroke-dashoffset:-48}}`];
  for (let i = 0; i < N; i += 1) keys.push(`@keyframes ${P}-w${i}{${win(i)}}`);
  const on = (i, inner) => `<g class="${P}-mv" style="animation:${P}-w${i} ${T}s linear infinite" opacity="${i === STILL ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the rail of six steps
  s += rect(c, 80, 206, 450, 730, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const yc = (i) => 286 + i * 116;
  s += seg(c, 140, yc(0), 140, yc(N - 1), EDGE, 6) + mv(P, `${P}-run 1.6s linear infinite`, seg(c, 140, yc(0), 140, yc(N - 1), tint(GOLD, 0.7), 4, ' stroke-dasharray="14 10"'));
  STEPS.forEach((k, i) => {
    const y = yc(i); const col = STC[i];
    s += circle(c, 140, y, 40, { fill: DEEP, stroke: EDGE, sw: 3 }) + ICON[k](c, 140, y, tint(MIST, 0.6)) + one(c, 200, y - 6, t.stages[i], 22, { size: 30, fill: C.fg70, weight: 500 }) + one(c, 200, y + 32, t.subs[i], 24, { fill: C.fg55 });
    s += on(i, circle(c, 140, y, 40, { fill: tint(col, 0.2), stroke: col, sw: 4 }) + circle(c, 140, y, 52, { fill: 'none', stroke: col, sw: 3 }) + ICON[k](c, 140, y, col) + one(c, 200, y - 6, t.stages[i], 22, { size: 30, fill: col, weight: 500 }));
  });
  // what the file holds at each step
  s += rect(c, 560, 206, 560, 730, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const head = (str) => one(c, 590, 262, str, 34, { size: 30, fill: C.fg, weight: 500 });
  const pics = [];
  // 0. the prescription becomes a counter
  {
    const p = t.presc; let g = head(p.title);
    g += rect(c, 640, 290, 400, 420, { fill: DEEP, stroke: MIST, sw: 2, r: 10 }) + ICON.presc(c, 1000, 330, tint(MIST, 0.5));
    p.rows.forEach(([a, b], i) => { g += one(c, 668, 350 + i * 90, a, 23, { fill: C.fg55 }) + one(c, 668, 388 + i * 90, b, 25, { fill: TEAL, weight: 500 }); });
    g += seg(c, 840, 714, 840, 750, LIME, 3) + rect(c, 640, 754, 400, 64, { fill: tint(LIME, 0.14), stroke: LIME, sw: 2, r: 32 }) + mid(c, 840, 796, p.badge, 27, { fill: LIME, weight: 500 });
    pics.push(g);
  }
  // 1. the initial assessment
  {
    const p = t.b0; let g = head(p.title);
    p.fields.forEach(([name, unit, val], i) => {
      const y = 296 + i * 140;
      g += rect(c, 600, y, 480, 116, { fill: tint(LILAC, 0.08), stroke: LILAC, sw: 2, r: 14 }) + one(c, 628, y + 48, name, 20, { fill: C.fg, weight: 500 }) + one(c, 628, y + 90, unit, 20, { fill: C.fg55 })
        + say(c, 1052, y + 76, val, { size: 48, font: 'serif', fill: LILAC, anchor: 'end' });
    });
    g += put(c, 600, 760, p.note, 480, 28, 2, 36, { fill: C.fg55 });
    pics.push(g);
  }
  // 2. twelve sessions, counted off one by one
  {
    const p = t.s; let g = head(p.title);
    for (let k = 0; k < 12; k += 1) {
      const x = 610 + (k % 4) * 120; const y = 296 + Math.floor(k / 4) * 120;
      g += rect(c, x, y, 100, 100, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + mid(c, x + 50, y + 62, fig(c, k + 1), 3, { fill: C.fg35 });
      const a = 100 / 3 + 1 + k * 1.2;
      keys.push(`@keyframes ${P}-c${k}{0%,${a.toFixed(2)}%{opacity:0}${(a + 0.6).toFixed(2)}%,100%{opacity:1}}`);
      g += `<g class="${P}-mv" style="animation:${P}-c${k} ${T}s linear infinite" opacity="${k < 7 ? 1 : 0}">${rect(c, x, y, 100, 100, { fill: PANEL, stroke: 'none', r: 12 }) + rect(c, x, y, 100, 100, { fill: tint(TEAL, 0.2), stroke: TEAL, sw: 3, r: 12 }) + tick(c, x + 76, y + 24, TEAL, 3, 0.6) + mid(c, x + 50, y + 70, fig(c, k + 1), 3, { size: 36, font: 'serif', fill: C.fg })}</g>`;
    }
    g += rect(c, 610 + 120 - 7, 296 + 120 - 7, 114, 114, { fill: 'none', stroke: GOLD, sw: 3, r: 16 });
    g += put(c, 600, 700, p.mid, 500, 28, 1, 0, { fill: GOLD, weight: 500 }) + put(c, 600, 744, p.note, 500, 28, 2, 36, { fill: C.fg55 });
    pics.push(g);
  }
  // 3. between two sessions: the patient's phone
  {
    const p = t.p; let g = head(p.title);
    g += phone(c, 700, 290, 280, 400) + mid(c, 840, 352, p.phone, 14, { fill: C.fg, weight: 500 });
    p.ex.forEach((l, i) => {
      const y = 420 + i * 80; const done = i < 2;
      g += rect(c, 728, y - 36, 224, 60, { fill: done ? tint(LIME, 0.12) : 'none', stroke: done ? LIME : EDGE, sw: 2, r: 12, dash: done ? '' : '6 6' });
      g += done ? circle(c, 754, y - 6, 14, { fill: LIME }) + tick(c, 754, y - 6, DEEP, 3, 0.5) : circle(c, 754, y - 6, 13, { fill: 'none', stroke: EDGE, sw: 3 });
      g += one(c, 778, y + 4, l, 12, { fill: done ? C.fg : C.fg70 });
    });
    g += put(c, 600, 760, p.note, 500, 28, 2, 36, { fill: C.fg55 });
    pics.push(g);
  }
  // 4. the final assessment: three readings per field
  {
    const p = t.b2; let g = head(p.title);
    t.b0.fields.forEach(([name], i) => {
      const y = 296 + i * 140;
      g += rect(c, 600, y, 480, 116, { fill: tint(GOLD, 0.08), stroke: GOLD, sw: 2, r: 14 }) + one(c, 628, y + 44, name, 30, { fill: C.fg, weight: 500 }) + say(c, 628, y + 94, p.vals[i], { size: 36, font: 'serif', fill: GOLD });
    });
    g += put(c, 600, 760, p.note, 480, 28, 2, 36, { fill: C.fg55 });
    pics.push(g);
  }
  // 5. the summary, sent to the prescribing doctor
  {
    const p = t.syn; let g = head(p.title);
    g += rect(c, 600, 290, 360, 400, { fill: DEEP, stroke: MIST, sw: 2, r: 10 }) + rect(c, 624, 310, 86, 44, { fill: tint(CORAL, 0.16), stroke: CORAL, sw: 2, r: 8 }) + mid(c, 667, 342, t.pdf, 4, { fill: CORAL, weight: 600 });
    p.rows.forEach((l, i) => { g += circle(c, 640, 420 + i * 70 - 9, 8, { fill: STC[i + 1] }) + one(c, 660, 420 + i * 70, l, 20, { fill: C.fg }); });
    g += mv(P, `${P}-run 1.6s linear infinite`, seg(c, 966, 480, 1004, 480, CORAL, 4, ' stroke-dasharray="8 6"'));
    g += rect(c, 1010, 450, 90, 64, { fill: tint(CORAL, 0.12), stroke: CORAL, sw: 3, r: 6 }) + path(c, [[1010, 450], [1055, 486], [1100, 450]], CORAL, 3);
    g += put(c, 600, 750, p.to, 500, 28, 2, 36, { fill: C.fg70 });
    pics.push(g);
  }
  pics.forEach((g, i) => { s += on(i, g); });
  s += foot(c, t, 936 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the session counter ────────────────────────────────────────────────
export const PRESC = 12;
export const RDV_MAX = 14;
export const ABSENT = [4, 9];
const V_DEF = 12;
export const VS = Array.from({ length: RDV_MAX + 1 }, (_, i) => i);
export const ktally = (v) => { const list = ABSENT.filter((a) => a <= v); const done = v - list.length; return { done, missed: list.length, rem: PRESC - done, list }; };

export function compteur(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'knc'; const H = 1310;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  VS.forEach((v) => { const k = ktally(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-passed="${v}" data-done="${k.done}" data-missed="${k.missed}" data-left="${k.rem}" data-constructed-example="1"`); });
  // the ring of prescribed sessions and the four counters
  s += rect(c, 80, 206, 1040, 370, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  const CX = 270; const CY = 392; const R = 128;
  for (let k = 0; k < PRESC; k += 1) {
    const a0 = 90 - k * 30 - 2; const a1 = 90 - (k + 1) * 30 + 2;
    s += band(c, CX, CY, R, a0, a1, EDGE, 26) + at(VS.filter((v) => ktally(v).done > k), band(c, CX, CY, R, a0, a1, TEAL, 26));
  }
  VS.forEach((v) => { s += at([v], say(c, CX, CY + 14, fig(c, `${ktally(v).done}/${PRESC}`), { size: 60, font: 'serif', fill: C.fg, anchor: 'middle' })); });
  s += mid(c, CX, CY + 54, t.ringLabel, 14, { fill: C.fg55 });
  const KC = [MIST, TEAL, ROSE, GOLD]; const KK = ['presc', 'done', 'missed', 'rem'];
  KK.forEach((key, j) => {
    const x = 470 + (j % 2) * 330; const y = 226 + Math.floor(j / 2) * 170; const col = KC[j];
    s += rect(c, x, y, 300, 150, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 });
    if (key === 'presc') s += say(c, x + 150, y + 82, fig(c, PRESC), { size: 56, font: 'serif', fill: col, anchor: 'middle' });
    else VS.forEach((v) => { s += at([v], say(c, x + 150, y + 82, fig(c, ktally(v)[key]), { size: 56, font: 'serif', fill: col, anchor: 'middle' })); });
    if (key === 'rem') s += at(VS.filter((v) => { const r = ktally(v).rem; return r > 0 && r <= 2; }), mv(P, `${P}-blink 1.6s ease-in-out infinite`, rect(c, x - 8, y - 8, 316, 166, { fill: 'none', stroke: GOLD, sw: 4, r: 18 })), ' data-flag="end-of-series"');
    s += mid(c, x + 150, y + 126, t.kinds[j], 20, { fill: col });
  });
  // the fourteen appointments of the series
  s += rect(c, 80, 600, 1040, 370, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 644, t.slotsTitle, 60, { fill: C.fg, weight: 500 });
  for (let j = 1; j <= RDV_MAX; j += 1) {
    const x = 100 + ((j - 1) % 7) * 146; const y = 668 + Math.floor((j - 1) / 7) * 128;
    const miss = ABSENT.includes(j); const n = j - ABSENT.filter((a) => a < j).length;
    s += at(VS.filter((v) => v < j), rect(c, x, y, 136, 112, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '6 6' }) + mid(c, x + 68, y + 88, t.future, 9, { fill: C.fg55 }), ` data-appointment="${j}" data-state="upcoming"`);
    if (miss) s += at(VS.filter((v) => v >= j), rect(c, x, y, 136, 112, { fill: tint(ROSE, 0.14), stroke: ROSE, sw: 2, r: 12 }) + cross(c, x + 116, y + 22, ROSE, 7, 3) + mid(c, x + 68, y + 88, t.absent, 9, { fill: ROSE, weight: 500 }), ` data-appointment="${j}" data-state="missed"`);
    else s += at(VS.filter((v) => v >= j), rect(c, x, y, 136, 112, { fill: tint(TEAL, 0.16), stroke: TEAL, sw: 2, r: 12 }) + tick(c, x + 26, y + 84, TEAL, 3, 0.6) + say(c, x + 68, y + 94, fig(c, n), { size: 40, font: 'serif', fill: C.fg, anchor: 'middle' }), ` data-appointment="${j}" data-state="done" data-session="${n}"`);
    s += mid(c, x + 58, y + 36, t.rdv(j), 8, { fill: C.fg70 });
  }
  s += put(c, 104, 946, t.legend, 1000, 28, 1, 0, { fill: C.fg55 });
  // what reception sees
  const MY = 994;
  s += rect(c, 80, MY, 1040, 176, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, MY, 12, 176, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, MY + 48, t.memLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  VS.forEach((v) => { s += at([v], put(c, 112, MY + 100, t.mem(ktally(v)), 980, 30, 2, 42, { fill: C.fg })); });
  s += foot(c, t, MY + 176 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the diary: one practitioner and one table at a time ─────────────────
export const SITS = ['absence', 'conflit', 'serie'];
const S_DEF = 'absence';
const TIMES = ['08:30', '09:00', '09:30', '10:00', '10:30', '11:00'];
// constructed day: [row (time), column (resource), practitioner, patient]
export const BOOK = [[0, 0, 'K1', 'P-03'], [0, 1, 'K2', 'P-14'], [1, 0, 'K1', 'P-07'], [1, 2, 'K2', 'P-11'], [2, 0, 'K1', 'P-12'], [2, 1, 'K2', 'P-08'], [3, 0, 'K1', 'P-05'], [4, 1, 'K2', 'P-16'], [4, 2, 'K1', 'P-10'], [5, 0, 'K1', 'P-09'], [5, 1, 'K2', 'P-02']];
const KCOL = { K1: SKY, K2: LILAC };
const gx = (j) => 210 + j * 305;
const gy = (r) => 276 + r * 92;

export function agenda(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'kna'; const H = 1320;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-fill{0%,30%{opacity:0;transform:scale(.94)}40%,100%{opacity:1;transform:scale(1)}}`];
  SITS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  const block = (r, j, k, p, o = {}) => {
    const col = o.col || KCOL[k];
    return (o.solid ? rect(c, gx(j), gy(r), 290, 80, { fill: PANEL, stroke: 'none', r: 10 }) : '')
      + rect(c, gx(j), gy(r), 290, 80, { fill: tint(col, 0.14), stroke: col, sw: o.sw || 2, r: 10, dash: o.dash || '' })
      + one(c, gx(j) + 18, gy(r) + 34, t.block(k, p), 19, { fill: C.fg, weight: 500 })
      + (o.line2 ? one(c, gx(j) + 18, gy(r) + 68, o.line2, 19, { fill: o.col2 || col }) : '');
  };
  let s = top(c, t, H);
  SITS.forEach((v, k) => { s += when(v, put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg })); });
  // the day grid
  s += rect(c, 80, 206, 1040, 640, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  t.cols.forEach((h, j) => { s += one(c, gx(j) + 16, 252, h, 19, { fill: C.fg, weight: 500 }); });
  TIMES.forEach((h, r) => {
    s += say(c, 100, gy(r) + 50, fig(c, h), { size: 28, fill: C.fg55 });
    for (let j = 0; j < 3; j += 1) s += rect(c, gx(j), gy(r), 290, 80, { fill: 'none', stroke: tint(MIST, 0.14), sw: 1, r: 10, dash: '4 6' });
  });
  BOOK.forEach(([r, j, k, p]) => { s += block(r, j, k, p); });
  // a cancellation filled from the waiting list, and a no-show counted
  {
    let g = block(2, 0, 'K1', 'P-12', { col: ROSE, sw: 3, line2: t.absent, solid: true });
    g += block(4, 1, 'K2', 'P-16', { col: STEEL, dash: '7 6', line2: t.cancelled, solid: true });
    g += mv(P, `${P}-fill 6s ease-out infinite`, block(4, 1, 'K2', 'P-21', { col: LIME, sw: 3, line2: t.fromList, solid: true }), 'transform-box:fill-box;transform-origin:center;');
    s += when('absence', g, ' data-situation="absence" data-noshow="P-12" data-cancelled="P-16" data-from-waiting-list="P-21"');
  }
  // two practitioners, one table: refused, and two offers
  {
    let g = mv(P, `${P}-blink 1.4s ease-in-out infinite`, rect(c, gx(0) - 6, gy(3) - 6, 302, 92, { fill: 'none', stroke: ROSE, sw: 4, r: 14 }));
    g += one(c, gx(0) + 18, gy(3) + 68, t.refused, 19, { fill: ROSE, weight: 500 });
    g += block(3, 1, 'K2', 'P-19', { col: LIME, dash: '7 6', line2: t.proposed, solid: true }) + block(3, 2, 'K2', 'P-19', { col: LIME, dash: '7 6', line2: t.proposed, solid: true });
    s += when('conflit', g, ' data-situation="conflict" data-refused="K2 P-19 table 1 10:00"');
  }
  // a series of twelve
  s += when('serie', rect(c, gx(0) - 6, gy(1) - 6, 302, 92, { fill: 'none', stroke: GOLD, sw: 4, r: 14 }) + one(c, gx(0) + 18, gy(1) + 68, t.serie, 19, { fill: GOLD, weight: 500 }), ' data-situation="series" data-patient="P-07" data-session="5" data-of="12"');
  // what the software does
  const BY = 870;
  s += rect(c, 80, BY, 1040, 330, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, BY + 46, t.doTitle, 60, { fill: C.fg, weight: 500 });
  const STEPC = { absence: [STEEL, LIME, ROSE], conflit: [ROSE, LIME, GOLD] };
  ['absence', 'conflit'].forEach((v) => {
    let g = '';
    t.steps[v].forEach(([badge, txt], i) => {
      const y = BY + 80 + i * 76; const col = STEPC[v][i];
      g += rect(c, 104, y, 124, 52, { fill: tint(col, 0.14), stroke: col, sw: 2, r: 26 }) + mid(c, 166, y + 36, dig(c, badge), 8, { fill: col, weight: 500 }) + put(c, 250, y + 36, txt, 850, 28, 1, 0, { fill: C.fg });
    });
    s += when(v, g);
  });
  {
    let g = '';
    t.days.forEach((d, j) => { g += mid(c, 254 + j * 100, BY + 92, d, 8, { fill: C.fg55 }); });
    for (let w = 0; w < 4; w += 1) {
      const y = BY + 108 + w * 50;
      g += one(c, 104, y + 32, t.week(w + 1), 7, { fill: C.fg55 });
      for (let j = 0; j < 3; j += 1) {
        const n = w * 3 + j + 1; const x = 210 + j * 100; const today = n === 5; const past = n < 5;
        g += rect(c, x, y, 88, 42, { fill: today ? tint(GOLD, 0.25) : past ? tint(TEAL, 0.16) : 'none', stroke: today ? GOLD : past ? TEAL : EDGE, sw: today ? 3 : 2, r: 8 }) + mid(c, x + 44, y + 31, fig(c, n), 3, { fill: today ? GOLD : C.fg, weight: 500 });
      }
    }
    t.serieLines.forEach((l, i) => { g += circle(c, 552, BY + 98 + i * 52 - 9, 7, { fill: GOLD }) + one(c, 572, BY + 98 + i * 52, l, 38, { fill: C.fg }); });
    s += when('serie', g);
  }
  s += foot(c, t, BY + 330 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 4. the assessment, measured three times ───────────────────────────────
// constructed: three fields chosen by the practitioner, three readings each (start, middle, end); values invented
export const FIELDS = [{ vals: [6, 4, 4], min: 0, max: 10, col: CORAL }, { vals: [80, 95, 100], min: 0, max: 140, col: SKY }, { vals: [14, 18, 17], min: 0, max: 30, col: LIME }];

export function bilan(t, rtl) {
  const c = ctx(rtl); const P = 'knb'; const H = 1320; const D = 8;
  const keys = [];
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the fields, as the practitioner set them
  s += rect(c, 80, 206, 1040, 240, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + one(c, 104, 250, t.fieldsTitle, 60, { fill: C.fg, weight: 500 });
  const CX3 = [104, 430, 720];
  t.cols.forEach((h, j) => { s += one(c, CX3[j], 296, h, 18, { fill: C.fg55 }); });
  s += seg(c, 104, 312, 1096, 312, EDGE, 2);
  t.fields.forEach(([name, unit], i) => {
    const y = 348 + i * 36;
    s += circle(c, CX3[0] + 8, y - 9, 7, { fill: FIELDS[i].col }) + one(c, CX3[0] + 26, y, name, 20, { fill: C.fg }) + one(c, CX3[1], y, unit, 19, { fill: C.fg70 }) + one(c, CX3[2], y, t.moments, 27, { fill: C.fg70 });
  });
  // three charts that draw themselves
  s += rect(c, 80, 470, 1040, 520, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  FIELDS.forEach((f, i) => {
    const x0 = 100 + i * 340; const col = f.col;
    s += one(c, x0 + 16, 514, t.fields[i][0], 20, { fill: col, weight: 500 }) + one(c, x0 + 16, 550, t.fields[i][1], 20, { fill: C.fg55 });
    const PX = [x0 + 80, x0 + 180, x0 + 280]; const Y0 = 880; const YH = 270;
    const py = (v) => Y0 - ((v - f.min) / (f.max - f.min)) * YH;
    [f.min, (f.min + f.max) / 2, f.max].forEach((g) => { s += seg(c, x0 + 50, py(g), x0 + 310, py(g), tint(MIST, 0.12), 1) + say(c, x0 + 42, py(g) + 10, fig(c, g), { size: 28, fill: C.fg35, anchor: 'end' }); });
    const P3 = f.vals.map((v, k) => [PX[k], py(v)]);
    const L = Math.ceil(P3.slice(1).reduce((a, [x, y], k) => a + Math.hypot(x - P3[k][0], y - P3[k][1]), 0)) + 2;
    keys.push(`@keyframes ${P}-d${i}{0%,${(i * 6).toFixed(0)}%{stroke-dashoffset:${L}}${(40 + i * 6).toFixed(0)}%,100%{stroke-dashoffset:0}}`);
    s += `<path class="${P}-mv" d="${pts(c, P3)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${L} ${L}" style="animation:${P}-d${i} ${D}s ease-out infinite"/>`;
    f.vals.forEach((v, k) => {
      const [x, y] = P3[k]; const a = i * 6 + k * 17;
      keys.push(`@keyframes ${P}-p${i}${k}{0%,${a}%{opacity:0}${a + 4}%,100%{opacity:1}}`);
      s += mv(P, `${P}-p${i}${k} ${D}s ease-out infinite`, circle(c, x, y, 11, { fill: col }) + circle(c, x, y, 18, { fill: 'none', stroke: col, sw: 2 }) + say(c, x, y - 28, t.fmt[i](v), { size: 30, anchor: 'middle', fill: C.fg, weight: 500 }));
      s += mid(c, x, 924, t.marks[k], 8, { fill: C.fg70 }) + mid(c, x, 960, dig(c, t.sess[k]), 5, { fill: C.fg55 });
    });
  });
  // what the software does and does not do
  const Y2 = 1014;
  s += rect(c, 80, Y2, 1040, 170, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  s += circle(c, 120, Y2 + 50, 18, { fill: LIME }) + tick(c, 120, Y2 + 50, DEEP, 4, 0.7) + put(c, 152, Y2 + 60, t.does, 410, 28, 3, 36, { fill: C.fg });
  s += circle(c, 640, Y2 + 50, 18, { fill: ROSE }) + cross(c, 640, Y2 + 50, DEEP, 6, 4) + put(c, 672, Y2 + 60, t.doesnt, 410, 28, 3, 36, { fill: C.fg });
  s += foot(c, t, Y2 + 170 + 58);
  return s + `<style>${keys.join('')}${calm(P)}</style></svg>`;
}

// ── 5. the home programme on the patient's phone ──────────────────────────
// constructed: six planned items [key, day index, exercise letter], four ticked at the start; pain noted by the patient
export const ITEMS = [['luna', 0, 'A'], ['lunb', 0, 'B'], ['mera', 1, 'A'], ['merc', 1, 'C'], ['sama', 2, 'A'], ['samb', 2, 'B']];
export const P_ON = ['luna', 'lunb', 'mera', 'sama'];
export const PAIN = { luna: 3, lunb: 4, mera: 3, merc: 5, sama: 2, samb: 3 };
const REPS = { A: '3 × 10', B: '2 × 15', C: '3 × 8' };
const KEYS = ITEMS.map((it) => it[0]);

export function programme(t, rtl, on0 = P_ON) {
  const c = ctx(rtl); const P = 'kng'; const H = 1300;
  const st0 = Object.fromEntries(KEYS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`];
  const names = new Map();
  const state = (on, off, inner, extra = '') => {
    const key = `${on.join('+')}|${off.join('+')}`;
    if (!names.has(key)) { const cls = `${P}-s${names.size}`; names.set(key, cls); css.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${cls}{opacity:1}`); }
    const vis = on.every((k) => st0[k]) && off.every((k) => !st0[k]);
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vis ? 1 : 0}">${inner}</g>`;
  };
  // one class per number of ticks, from every combination of the six toggles
  for (let n = 0; n <= KEYS.length; n += 1) {
    const sels = [];
    for (let m = 0; m < 1 << KEYS.length; m += 1) {
      const on = KEYS.filter((_, i) => m & (1 << i));
      if (on.length !== n) continue;
      const off = KEYS.filter((k) => !on.includes(k));
      sels.push(`div${on.map((k) => `[data-t-${k}]`).join('')}${off.map((k) => `:not([data-t-${k}])`).join('')}>svg .${P}-n${n}`);
    }
    css.push(`${sels.join(',')}{opacity:1}`);
  }
  const count = (n, inner) => `<g class="${P}-f ${P}-hid ${P}-n${n}" data-ticked="${n}" opacity="${n === on0.length ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the patient's phone
  s += phone(c, 80, 206, 420, 820) + one(c, 116, 276, t.phoneTitle, 24, { fill: C.fg, weight: 500 });
  let y = 300;
  [0, 1, 2].forEach((d) => {
    s += one(c, 116, y + 30, t.days[d], 24, { fill: C.fg55 }); y += 40;
    ITEMS.filter((it) => it[1] === d).forEach(([key, , L]) => {
      s += rect(c, 108, y + 4, 364, 84, { fill: tint(MIST, 0.04), stroke: EDGE, sw: 1, r: 12 });
      s += one(c, 170, y + 38, `${t.ex(t.L[L])} · ${t.reps(REPS[L])}`, 20, { fill: C.fg, weight: 500 }) + play(c, 448, y + 37, 26, tint(MIST, 0.4));
      s += state([key], [], circle(c, 136, y + 44, 17, { fill: TEAL }) + tick(c, 136, y + 44, DEEP, 3, 0.6) + one(c, 170, y + 74, t.done(PAIN[key]), 20, { fill: TEAL }), ` data-item="${key}" data-ticked="1"`);
      s += state([], [key], circle(c, 136, y + 44, 16, { fill: 'none', stroke: ROSE, sw: 3 }) + one(c, 170, y + 74, t.notDone, 20, { fill: ROSE }), ` data-item="${key}" data-ticked="0"`);
      y += 92;
    });
  });
  // what the practitioner sees before the next session
  s += rect(c, 530, 206, 590, 820, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + put(c, 554, 254, t.proTitle, 540, 30, 2, 40, { fill: C.fg, weight: 500 });
  for (let n = 0; n <= KEYS.length; n += 1) {
    s += count(n, say(c, 825, 376, t.count(n), { size: 72, font: 'serif', fill: TEAL, anchor: 'middle' }) + say(c, 825, 432, t.pct(n), { size: 34, fill: C.fg70, anchor: 'middle' }));
  }
  s += mid(c, 825, 476, t.adhLabel, 30, { fill: C.fg55 });
  ITEMS.forEach(([key], i) => {
    const x = 560 + i * 90;
    s += rect(c, x, 498, 80, 26, { fill: 'none', stroke: ROSE, sw: 2, r: 6, dash: '5 5' }) + state([key], [], rect(c, x, 498, 80, 26, { fill: TEAL, stroke: TEAL, sw: 2, r: 6 }));
  });
  const DXC = [640, 825, 1010];
  t.dayShort.forEach((d, j) => { s += mid(c, DXC[j], 580, d, 10, { fill: C.fg55 }); });
  ITEMS.forEach(([key, d, L]) => {
    const row = ITEMS.filter((it) => it[1] === d).findIndex((it) => it[0] === key); const yy = 598 + row * 80; const x = DXC[d] - 80;
    s += state([key], [], rect(c, x, yy, 160, 64, { fill: tint(TEAL, 0.16), stroke: TEAL, sw: 2, r: 12 }) + mid(c, DXC[d], yy + 42, t.chip(t.L[L], PAIN[key]), 10, { fill: C.fg, weight: 500 }));
    s += state([], [key], rect(c, x, yy, 160, 64, { fill: 'none', stroke: ROSE, sw: 2, r: 12, dash: '6 6' }) + mid(c, DXC[d], yy + 42, t.chipOff(t.L[L]), 10, { fill: ROSE, weight: 500 }));
  });
  s += rect(c, 554, 770, 542, 120, { fill: DEEP, stroke: EDGE, sw: 2, r: 14 }) + one(c, 578, 810, t.msgTitle, 37, { fill: C.fg55 });
  s += state(['merc'], [], put(c, 578, 856, t.msgOn, 500, 28, 1, 0, { fill: C.fg })) + state([], ['merc'], put(c, 578, 856, t.msgOff, 500, 28, 1, 0, { fill: C.fg }));
  s += put(c, 554, 940, t.decides, 540, 28, 2, 36, { fill: C.fg55 });
  // three build points
  const IY = 1050; const ICOL = [GOLD, SKY, LIME];
  const ic = [
    (x, yy, col) => path(c, [[x - 14, yy + 10], [x - 14, yy - 4], ...arc(x, yy - 4, 14, 180, 0, 10).slice(1), [x + 14, yy + 10]], col, 3) + seg(c, x - 18, yy + 10, x + 18, yy + 10, col, 3) + circle(c, x, yy + 17, 4, { fill: col }),
    (x, yy, col) => circle(c, x, yy, 16, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x - 20, yy + 20, x + 20, yy - 20, col, 3),
    (x, yy, col) => rect(c, x - 18, yy - 14, 36, 28, { fill: 'none', stroke: col, sw: 3, r: 5 }) + play(c, x, yy, 14, col),
  ];
  t.infos.forEach((l, i) => {
    const x = 80 + i * 355; const col = ICOL[i];
    s += rect(c, x, IY, 330, 130, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 }) + ic[i](x + 36, IY + 40, col) + put(c, x + 70, IY + 48, l, 244, 28, 3, 34, { fill: C.fg70 });
  });
  s += foot(c, t, IY + 130 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function compteurControls(locale) {
  const t = words(locale).compteur; const d = drawn(locale).compteur;
  return { type: 'range', label: t.label, min: 0, max: RDV_MAX, step: 1, default: V_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, ktally(v), d.mem(ktally(v))) };
}
export function agendaControls(locale) {
  const t = words(locale).agenda;
  return { type: 'choice', label: t.label, default: S_DEF, options: SITS.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say[v] };
}
export function programmeControls(locale) {
  const t = words(locale).programme;
  return { type: 'toggles', label: t.label, options: ITEMS.map(([value], i) => ({ value, label: t.options[i], on: P_ON.includes(value) })), readout: (st) => t.say(st, ITEMS, PAIN) };
}
