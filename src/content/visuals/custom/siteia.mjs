// Bespoke animated figures for the 2027 "créer un site internet avec IA ou un outil gratuit" page.
//  coverArt(): the cover; a prompt box with a blinking caret, an arrow into a browser frame that
//              assembles itself block by block, a "live" badge, then five chips of what is still missing
//              (domain, Arabic, speed, CIB / Edahabia payment, visibility per city) light up amber.
//  heure():    "one hour with AI", illustrative. A sixty-minute bar fills; a generation log writes six
//              lines (description, structure, texts, photos, pages, live); a browser mock builds in step
//              with the log (skeleton, texts, photos, nav and contact button, live badge). After minute 60,
//              five "still missing for a business" cards rise one by one, dashed amber and pulsing.
//  besoin():   "what your site must do". Seven needs on the left (data-t-<key> toggles); a three-zone dial
//              on the right (AI or free tool / paid builder / custom site) whose needle points to the zone
//              of the most demanding ticked need; the matching explanation shows under the dial. The JPG
//              has no wrapper: every need ticked, needle on "custom".
//  partir():   "leaving without losing everything". Three current-site rows (AI-generated, free builder,
//              former agency site) by six assets (texts, images, domain, page addresses, contacts, layout
//              and functions), each cell marked recoverable / to redo or ask / to rebuild; a destination
//              strip shows what each asset becomes in the new site. The reader picks a row (data-choice):
//              it lights up and its recoverable assets travel down to the strip. The JPG shows all rows.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes are
// the finished state for the JPG.
import { C, ctx, text, rect, circle, open, heading, dots, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 16;
const TINT = 'rgba(242,181,68,0.08)';
const AMBER = 'rgba(242,181,68,0.15)';
const AG = 'rgba(242,181,68,0.86)';
const DARK = '#0b0b0b';
const SOFT = 'rgba(255,255,255,0.16)';
const PHOTO = 'rgba(255,255,255,0.10)';
const I = (x) => '⁦' + x + '⁩';
const f1 = (n) => n.toFixed(1);
const W0 = 'div[role="img"] > svg';
// Arabic set in the mono face loses its joins in some renderers: Arabic labels use the sans face.
const tx = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl && o.font === 'mono' ? { ...o, font: 'sans' } : o);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(Math.max(0, at - 0.5))}%{opacity:0}${f1(at)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function rise(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{opacity:0;transform:translateY(14px)}${f1(at + 3)}%,100%{opacity:1;transform:translateY(0px)}}`); return `${P}-${id} ${LOOP}s ease-out infinite`; }
function growX(css, P, id, at, dur, rtl) { css.push(`@keyframes ${P}-${id}{0%,${f1(at)}%{transform:scaleX(0)}${f1(at + dur)}%,100%{transform:scaleX(1)}}`); return `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}svg .${P}-pulse,svg .${P}-blink{animation:none !important}.${P}-ndl,.${P}-z,.${P}-on,.${P}-off{transition:none !important}}`;
const pulse = (P) => `@keyframes ${P}-pl{0%,100%{opacity:1}50%{opacity:.45}}.${P}-pulse{animation:${P}-pl 2.4s ease-in-out infinite}`;
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${f1(c.X(x1))}" y1="${y1}" x2="${f1(c.X(x2))}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// marks drawn unmirrored so they read the same in RTL
const tick = (c, x, y) => { const X = c.X(x); return `<circle cx="${f1(X)}" cy="${y}" r="7" fill="${C.fg70}"/><path d="M ${f1(X - 3.4)} ${y} L ${f1(X - 0.8)} ${y + 2.8} L ${f1(X + 3.6)} ${y - 2.8}" fill="none" stroke="${DARK}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`; };
const redo = (c, x, y) => { const X = c.X(x); return `<circle cx="${f1(X)}" cy="${y}" r="7" fill="none" stroke="${C.accent}" stroke-width="1.4"/><circle cx="${f1(X)}" cy="${y}" r="2.6" fill="${C.accent}"/>`; };
const rebuild = (c, x, y) => { const X = c.X(x); return `<rect x="${f1(X - 7)}" y="${y - 7}" width="14" height="14" fill="none" stroke="${C.fg55}" stroke-width="1.2" stroke-dasharray="2.5 2"/><rect x="${f1(X - 2.5)}" y="${y - 2.5}" width="5" height="5" fill="${C.fg55}"/>`; };
const mark = (c, st, x, y) => (st === 'ok' ? tick(c, x, y) : st === 'main' ? redo(c, x, y) : rebuild(c, x, y));
// a photo placeholder: a frame with a hill and a sun
function photo(c, x, y, w, h) {
  const X = (v) => f1(c.X(v));
  return rect(c, x, y, w, h, { stroke: 'none', fill: PHOTO }) + `<path d="M ${X(x + 4)} ${y + h - 4} L ${X(x + w * 0.38)} ${y + h * 0.45} L ${X(x + w * 0.6)} ${y + h - 10} L ${X(x + w * 0.74)} ${y + h * 0.62} L ${X(x + w - 4)} ${y + h - 4} Z" fill="rgba(255,255,255,0.18)"/>`
    + circle(c, x + w * 0.78, y + h * 0.3, Math.max(2.5, h * 0.09), { fill: 'rgba(255,255,255,0.26)' });
}
function footer(c, t, y) {
  return tx(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + (t.line2 ? tx(c, 80, y + 20, t.line2, { size: 12.5, fill: C.fg }) : '') + tx(c, 80, y + (t.line2 ? 46 : 26), t.note, { size: 10, font: 'mono', fill: C.fg55 });
}

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'sic'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle) + dots(H);
  s += tx(c, 80, 96, t.eyebrow, { size: 12, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 2.4, upper: true });
  t.title.forEach((l, i) => { s += tx(c, 80, 178 + i * 70, l, { size: 60, font: 'serif', fill: C.fg }); });
  wrap(t.subtitle, 80).slice(0, 2).forEach((l, i) => { s += tx(c, 80, 296 + i * 26, l, { size: 18, fill: C.fg55 }); });
  // the prompt
  s += tx(c, 80, 384, t.promptLabel, { size: 10, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.5, upper: true });
  s += rect(c, 80, 396, 470, 62, { stroke: C.line2, fill: DARK, r: 4 });
  wrap(t.prompt, 54).slice(0, 2).forEach((l, i) => { s += tx(c, 96, 421 + i * 20, l, { size: 14, fill: C.fg }); });
  s += `<g class="${P}-blink">` + rect(c, 532, 410, 2, 34, { stroke: 'none', fill: C.accent }) + '</g>';
  // arrow into the browser
  s += seg(c, 556, 427, 598, 427, C.fg35, '3 3');
  s += `<path d="M ${f1(c.X(590))} 422 L ${f1(c.X(598))} 427 L ${f1(c.X(590))} 432" fill="none" stroke="${C.fg35}"/>`;
  // what is still missing
  s += tx(c, 80, 492, t.missLabel, { size: 10, font: 'mono', fill: C.accent, letter: rtl ? 0 : 1.5, upper: true, weight: 500 });
  t.chips.forEach((ch, i) => {
    const x = 80 + (i % 3) * 160; const y = 504 + Math.floor(i / 3) * 42;
    s += `<g style="animation:${show(css, P, `ch${i}`, 58 + i * 5)}"><g class="${P}-pulse">` + rect(c, x, y, 150, 32, { stroke: C.accent, sw: 1.2, dash: '4 3', fill: AMBER }) + '</g>'
      + tx(c, x + 12, y + 20, ch, { size: 10.5, fill: C.accent, weight: 500 }) + '</g>';
  });
  // the browser assembling itself
  const BX = 610; const BY = 372; const BW = 510; const BH = 238;
  s += rect(c, BX, BY, BW, BH, { stroke: C.line2, fill: DARK, r: 4 }) + rect(c, BX, BY, BW, 22, { stroke: 'none', fill: 'rgba(255,255,255,0.06)' });
  [0, 1, 2].forEach((i) => { s += circle(c, BX + 12 + i * 9, BY + 11, 2.4, { fill: C.fg35 }); });
  s += tx(c, BX + 46, BY + 15, t.addr, { size: 9, font: 'mono', fill: C.fg55 });
  s += `<g style="animation:${show(css, P, 'nv', 8)}">` + rect(c, BX + 20, BY + 34, 54, 10, { stroke: 'none', fill: C.fg55 }) + [0, 1, 2].map((i) => rect(c, BX + 340 + i * 52, BY + 36, 40, 6, { stroke: 'none', fill: SOFT })).join('') + '</g>';
  s += `<g style="animation:${show(css, P, 'hr', 16)}">` + rect(c, BX + 20, BY + 56, 470, 84, { stroke: C.line, fill: 'rgba(255,255,255,0.03)' }) + photo(c, BX + 330, BY + 64, 150, 68) + '</g>';
  s += `<g style="animation:${show(css, P, 'ht', 24)}">` + rect(c, BX + 36, BY + 72, 210, 12, { stroke: 'none', fill: C.fg70 }) + rect(c, BX + 36, BY + 90, 160, 12, { stroke: 'none', fill: C.fg35 }) + rect(c, BX + 36, BY + 110, 230, 4, { stroke: 'none', fill: SOFT }) + '</g>';
  [0, 1, 2].forEach((i) => {
    const x = BX + 20 + i * 160;
    s += `<g style="animation:${show(css, P, `cd${i}`, 32 + i * 4)}">` + rect(c, x, BY + 152, 150, 72, { stroke: C.line, fill: 'rgba(255,255,255,0.03)' }) + photo(c, x + 8, BY + 160, 52, 36)
      + rect(c, x + 68, BY + 164, 70, 6, { stroke: 'none', fill: C.fg35 }) + rect(c, x + 68, BY + 176, 54, 4, { stroke: 'none', fill: SOFT }) + rect(c, x + 8, BY + 206, 110, 4, { stroke: 'none', fill: SOFT }) + '</g>';
  });
  s += `<g style="animation:${show(css, P, 'bt', 46)}">` + rect(c, BX + 36, BY + 122, 72, 12, { stroke: 'none', fill: C.accent, r: 2 }) + '</g>';
  s += `<g style="animation:${show(css, P, 'lv', 52)}">` + rect(c, BX + BW - 78, BY + 5, 68, 13, { stroke: 'none', fill: C.accent, r: 2 }) + tx(c, BX + BW - 44, BY + 15, t.live, { size: 8.5, font: 'mono', fill: DARK, anchor: 'middle', weight: 500 }) + '</g>';
  s += text(c, 600, 642, 'symloop.com', { size: 11, font: 'mono', fill: C.fg35, anchor: 'middle', letter: rtl ? 0 : 2 });
  css.push(`@keyframes ${P}-bl{0%,49%{opacity:1}50%,100%{opacity:0}}.${P}-blink{animation:${P}-bl 1.1s step-end infinite}`, pulse(P));
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 1. one hour with AI ───────────────────────────────────────────────────
const LOG_AT = [0, 5, 15, 25, 40, 60];

export function heure(t, rtl) {
  const c = ctx(rtl); const P = 'sih'; const css = []; const H = 690;
  const at = (m) => 4 + m * 0.9;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  // the sixty-minute bar
  const X0 = 80; const X1 = 1120; const TY = 134;
  s += tx(c, 80, 124, t.ruler, { size: 9, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  s += rect(c, X0, TY, X1 - X0, 8, { stroke: 'none', fill: 'rgba(255,255,255,0.08)' });
  s += `<g style="${growX(css, P, 'tb', at(0), at(60) - at(0), rtl)}">` + rect(c, X0, TY, X1 - X0, 8, { stroke: 'none', fill: AG }) + '</g>';
  t.ticks.forEach((l, k) => {
    const x = X0 + k * ((X1 - X0) / 6);
    s += seg(c, x, TY + 10, x, TY + 15, C.fg35) + tx(c, x, TY + 28, l, { size: 9.5, font: 'mono', fill: C.fg55, anchor: k === 0 ? 'start' : k === 6 ? 'end' : 'middle' });
  });
  // the generation log
  const PY = 186; const PH = 334;
  s += rect(c, 80, PY, 320, PH, { stroke: C.line, fill: DARK });
  s += tx(c, 96, PY + 22, t.logTitle, { size: 9.5, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  t.log.forEach((e, i) => {
    const y = PY + 54 + i * 46;
    s += `<g style="animation:${show(css, P, `lg${i}`, at(LOG_AT[i]) + 0.5)}">` + tx(c, 96, y, e.m, { size: 9.5, font: 'mono', fill: i === 5 ? C.accent : C.fg70, weight: 500 })
      + wrap(e.text, 40).slice(0, 2).map((l, k) => tx(c, 166, y + k * 14, l, { size: 10, fill: C.fg70 })).join('') + '</g>';
  });
  // the browser, built in step with the log
  const BX = 430; const BY = PY; const BW = 330;
  s += rect(c, BX, BY, BW, PH, { stroke: C.line2, fill: DARK, r: 4 }) + rect(c, BX, BY, BW, 20, { stroke: 'none', fill: 'rgba(255,255,255,0.06)' });
  [0, 1, 2].forEach((i) => { s += circle(c, BX + 10 + i * 8, BY + 10, 2.2, { fill: C.fg35 }); });
  s += tx(c, BX + 40, BY + 14, t.addr, { size: 8.5, font: 'mono', fill: C.fg55 });
  // minute 5: the skeleton
  s += `<g style="animation:${show(css, P, 'sk', at(5) + 1)}">` + rect(c, BX + 14, BY + 32, 50, 9, { stroke: 'none', fill: C.fg35 })
    + rect(c, BX + 14, BY + 52, 302, 100, { stroke: C.line2, dash: '3 3' })
    + [0, 1, 2].map((i) => rect(c, BX + 14 + i * 104, BY + 164, 94, 92, { stroke: C.line2, dash: '3 3' })).join('')
    + rect(c, BX + 14, BY + 268, 302, 52, { stroke: C.line2, dash: '3 3' }) + '</g>';
  // minute 15: the texts
  s += `<g style="animation:${show(css, P, 'tx', at(15) + 1)}">` + rect(c, BX + 28, BY + 68, 150, 10, { stroke: 'none', fill: C.fg70 }) + rect(c, BX + 28, BY + 84, 118, 10, { stroke: 'none', fill: C.fg35 })
    + rect(c, BX + 28, BY + 104, 160, 4, { stroke: 'none', fill: SOFT }) + rect(c, BX + 28, BY + 113, 140, 4, { stroke: 'none', fill: SOFT })
    + [0, 1, 2].map((i) => rect(c, BX + 22 + i * 104, BY + 222, 70, 5, { stroke: 'none', fill: C.fg35 }) + rect(c, BX + 22 + i * 104, BY + 233, 56, 4, { stroke: 'none', fill: SOFT })).join('')
    + rect(c, BX + 28, BY + 282, 120, 5, { stroke: 'none', fill: C.fg35 }) + rect(c, BX + 28, BY + 294, 90, 4, { stroke: 'none', fill: SOFT }) + '</g>';
  // minute 25: the photos
  s += `<g style="animation:${show(css, P, 'ph', at(25) + 1)}">` + photo(c, BX + 206, BY + 62, 100, 80) + [0, 1, 2].map((i) => photo(c, BX + 22 + i * 104, BY + 172, 78, 42)).join('') + '</g>';
  // minute 40: three pages and a contact button
  s += `<g style="animation:${show(css, P, 'pg', at(40) + 1)}">` + t.pages.map((p, i) => tx(c, BX + 150 + i * 56, BY + 40, p, { size: 8, fill: C.fg70 })).join('')
    + rect(c, BX + 28, BY + 126, 64, 15, { stroke: 'none', fill: C.accent, r: 2 }) + tx(c, BX + 60, BY + 137, t.call, { size: 8, fill: DARK, anchor: 'middle', weight: 500 })
    + rect(c, BX + 220, BY + 284, 80, 18, { stroke: 'none', fill: C.accent, r: 2 }) + tx(c, BX + 260, BY + 296, t.call, { size: 8, fill: DARK, anchor: 'middle', weight: 500 }) + '</g>';
  // minute 60: live
  s += `<g style="animation:${show(css, P, 'lv', at(60))}">` + rect(c, BX + BW - 70, BY + 4, 62, 13, { stroke: 'none', fill: C.accent, r: 2 }) + tx(c, BX + BW - 39, BY + 14, t.live, { size: 8, font: 'mono', fill: DARK, anchor: 'middle', weight: 500 }) + '</g>';
  // what is still missing for a business
  const MX = 790; const MW = 330;
  s += tx(c, MX, PY + 14, t.missTitle, { size: 9.5, font: 'mono', fill: C.accent, letter: rtl ? 0 : 1.2, upper: true, weight: 500 });
  t.miss.forEach((m, i) => {
    const y = PY + 28 + i * 62;
    s += `<g style="animation:${rise(css, P, `ms${i}`, 62 + i * 5)}"><g class="${P}-pulse">` + rect(c, MX, y, MW, 54, { stroke: C.accent, sw: 1.2, dash: '5 3', fill: AMBER }) + '</g>'
      + tx(c, MX + 12, y + 20, String(i + 1).padStart(2, '0'), { size: 8.5, font: 'mono', fill: C.accent })
      + tx(c, MX + 38, y + 21, m.name, { size: 12, fill: C.fg, weight: 500 }) + tx(c, MX + 38, y + 40, m.sub, { size: 9.5, fill: C.fg70 }) + '</g>';
  });
  // the minute cursor on the bar
  const travel = (X1 - X0) * (rtl ? -1 : 1);
  css.push(`@keyframes ${P}-cur{0%,${f1(at(0))}%{transform:translateX(0px);opacity:1}${f1(at(60))}%{transform:translateX(${f1(travel)}px);opacity:1}${f1(at(60) + 1)}%,100%{transform:translateX(${f1(travel)}px);opacity:0}}`);
  s += `<g opacity="0" style="animation:${P}-cur ${LOOP}s linear infinite">` + seg(c, X0, TY - 6, X0, TY + 14, C.fg, '', 2) + '</g>';
  s += `<g style="animation:${show(css, P, 'bn', 88)}">` + rect(c, 80, 540, 1040, 40, { stroke: C.line2, fill: C.fill }) + tx(c, 96, 565, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += footer(c, t, 614);
  css.push(pulse(P));
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 2. what your site must do ─────────────────────────────────────────────
// Toggle keys, in list order; Visual.jsx writes data-t-<key> on the wrapper.
export const NEEDS = ['villes', 'langues', 'paiement', 'resa', 'espace', 'stock', 'produits'];
// the least that serves each need: 1 = paid builder, 2 = custom site (0 = AI or free tool, when nothing is ticked)
export const TIER = { villes: 1, langues: 1, paiement: 2, resa: 1, espace: 2, stock: 2, produits: 1 };

export function besoin(t, rtl) {
  const c = ctx(rtl); const P = 'sib'; const css = []; const H = 690;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += tx(c, 80, 124, t.listLabel, { size: 9.5, font: 'mono', fill: C.fg55, letter: rtl ? 0 : 1.2, upper: true });
  NEEDS.forEach((k, i) => {
    const y = 136 + i * 54; const r = t.needs[i]; const tier = TIER[k];
    s += `<g style="animation:${rise(css, P, `n${i}`, 3 + i * 3)}">`;
    s += `<g class="${P}-off ${P}-off-${k}" opacity="0">` + rect(c, 80, y, 480, 46, { stroke: C.line, fill: 'none' }) + rect(c, 94, y + 16, 14, 14, { stroke: C.fg35, fill: 'none', r: 2 }) + '</g>';
    s += `<g class="${P}-on ${P}-on-${k}">` + rect(c, 80, y, 480, 46, { stroke: tier === 2 ? C.accent : C.line2, fill: tier === 2 ? TINT : C.fill }) + tick(c, 101, y + 23) + '</g>';
    s += tx(c, 124, y + 20, r.name, { size: 12.5, fill: C.fg, weight: 500 }) + tx(c, 124, y + 37, r.sub, { size: 9.5, fill: C.fg55 });
    s += tx(c, 548, y + 20, t.tiers[tier], { size: 8.5, font: 'mono', fill: tier === 2 ? C.accent : C.fg70, anchor: 'end', weight: 500 });
    s += '</g>';
  });
  // the dial: three zones on a half circle
  const cx = 850; const cy = 392; const R = 180;
  const ang = (th) => (rtl ? -th : th);
  const pt = (th, r) => [cx + r * Math.sin((th * Math.PI) / 180), cy - r * Math.cos((th * Math.PI) / 180)];
  const arc = (a, b, r) => { const [x1, y1] = pt(a, r); const [x2, y2] = pt(b, r); return `M ${f1(c.X(x1))} ${f1(y1)} A ${r} ${r} 0 0 ${rtl ? 0 : 1} ${f1(c.X(x2))} ${f1(y2)}`; };
  const Z = [[-90, -31], [-29, 29], [31, 90]]; const ZC = [-60, 0, 60];
  s += `<g style="animation:${show(css, P, 'dl', 6)}">`;
  Z.forEach(([a, b]) => { s += `<path d="${arc(a, b, R)}" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="24"/>`; });
  for (let th = -90; th <= 90; th += 10) { const [xa, ya] = pt(th, R - 20); const [xb, yb] = pt(th, R - 14); s += `<line x1="${f1(c.X(xa))}" y1="${f1(ya)}" x2="${f1(c.X(xb))}" y2="${f1(yb)}" stroke="${C.fg35}" stroke-width="1"/>`; }
  // zone names: the middle one above the arc, the two others under the arc ends
  t.zones.forEach((z, i) => {
    const [x, y] = i === 1 ? pt(0, R + 44) : [cx + (i === 0 ? -R : R), cy + 32];
    s += tx(c, x, y, z.name, { size: 11.5, fill: C.fg, weight: 500, anchor: 'middle' }) + tx(c, x, y + 14, z.sub, { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' });
  });
  s += '</g>';
  // the lit zone and its explanation (base: the finished state, every need ticked, "custom")
  Z.forEach(([a, b], i) => {
    s += `<g class="${P}-z ${P}-z${i}"${i === 2 ? '' : ' opacity="0"'}><path d="${arc(a, b, R)}" fill="none" stroke="${i === 2 ? C.accent : C.fg70}" stroke-width="24"/>`
      + tx(c, 620, 474, t.zones[i].name, { size: 13, fill: C.accent, weight: 500 })
      + wrap(t.zones[i].why, 80).slice(0, 3).map((l, k) => tx(c, 620, 494 + k * 16, l, { size: 10.5, fill: C.fg70 })).join('') + '</g>';
  });
  // the needle
  const X = f1(c.X(cx));
  s += `<g class="${P}-ndl" transform="rotate(${ang(60)} ${X} ${cy})">` + `<line x1="${X}" y1="${cy}" x2="${X}" y2="${cy - R + 34}" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>`
    + `<circle cx="${X}" cy="${cy - R + 34}" r="4" fill="${C.accent}"/></g>` + `<circle cx="${X}" cy="${cy}" r="9" fill="${C.fg}" stroke="${DARK}" stroke-width="3"/>`;
  // Reader-driven state: inside the page wrapper every need starts unticked; each ticked key restores it,
  // and the most demanding ticked need moves the needle. The JPG has no wrapper, so it keeps every need on.
  css.push(`.${P}-on,.${P}-off,.${P}-z{transition:opacity .35s ease}.${P}-ndl{transform-box:view-box;transform-origin:${X}px ${cy}px;transition:transform .6s cubic-bezier(.3,1.35,.5,1)}`);
  css.push(`${W0} .${P}-on{opacity:0}${W0} .${P}-off{opacity:1}`);
  NEEDS.forEach((k) => css.push(`div[role="img"][data-t-${k}] > svg .${P}-on-${k}{opacity:1}div[role="img"][data-t-${k}] > svg .${P}-off-${k}{opacity:0}`));
  const zone = (sel, z) => `${sel} .${P}-z0{opacity:${z === 0 ? 1 : 0}}${sel} .${P}-z1{opacity:${z === 1 ? 1 : 0}}${sel} .${P}-z2{opacity:${z === 2 ? 1 : 0}}${sel} .${P}-ndl{transform:rotate(${ang(ZC[z])}deg)}`;
  css.push(zone(W0, 0));
  NEEDS.filter((k) => TIER[k] === 1).forEach((k) => css.push(zone(`div[role="img"][data-t-${k}] > svg`, 1)));
  NEEDS.filter((k) => TIER[k] === 2).forEach((k) => css.push(zone(`div[role="img"][data-t-${k}] > svg`, 2)));
  s += `<g style="animation:${show(css, P, 'bn', 30)}">` + rect(c, 80, 560, 1040, 40, { stroke: C.line2, fill: C.fill }) + tx(c, 96, 585, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += footer(c, t, 630);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 3. leaving without losing everything ──────────────────────────────────
export const FROM = ['ia', 'gratuit', 'agence'];
// per current site, per asset (texts, images, domain, addresses, contacts, layout and functions)
const CELLS = [
  ['main', 'main', 'main', 'main', 'main', 'new'],
  ['main', 'ok', 'new', 'main', 'main', 'new'],
  ['ok', 'ok', 'main', 'ok', 'main', 'main'],
];

export function partir(t, rtl) {
  const c = ctx(rtl); const P = 'sip'; const css = []; const H = 700;
  const GX = 350; const GW = (1120 - GX) / 6; const cxj = (j) => GX + (j + 0.5) * GW;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += tx(c, 80, 96, t.header, { size: 10, font: 'mono', fill: C.accent });
  // legend
  ['ok', 'main', 'new'].forEach((st, i) => { const x = 80 + i * 250; s += mark(c, st, x + 7, 120) + tx(c, x + 22, 124, t.legend[i], { size: 10, fill: C.fg70 }); });
  // asset columns
  t.assets.forEach((a, j) => { wrap(a, 18).slice(0, 2).forEach((l, k) => { s += tx(c, cxj(j), 154 + k * 13, l, { size: 10.5, fill: C.fg, anchor: 'middle', weight: 500 }); }); });
  s += seg(c, 80, 178, 1120, 178, C.line2);
  const RY = (k) => 188 + k * 108; const RH = 98;
  t.rows.forEach((r, k) => {
    const y0 = RY(k);
    s += `<g class="${P}-r ${P}-r${k}" style="animation:${show(css, P, `r${k}`, 3 + k * 4)}">`;
    s += rect(c, 80, y0, 1040, RH, { stroke: C.line, fill: 'none' });
    s += tx(c, 96, y0 + 26, r.name, { size: 13.5, fill: C.fg, weight: 500 });
    wrap(r.sub, 36).slice(0, 3).forEach((l, i) => { s += tx(c, 96, y0 + 46 + i * 14, l, { size: 9.5, fill: C.fg55 }); });
    r.cells.forEach((cl, j) => {
      s += mark(c, CELLS[k][j], cxj(j), y0 + 22);
      wrap(cl, 22).slice(0, 3).forEach((l, i) => { s += tx(c, cxj(j), y0 + 48 + i * 13, l, { size: 9, fill: CELLS[k][j] === 'new' ? C.fg55 : C.fg70, anchor: 'middle' }); });
    });
    s += '</g>';
    s += `<g class="${P}-sel ${P}-sel${k}" opacity="0">` + rect(c, 78, y0 - 2, 1044, RH + 4, { stroke: C.accent, sw: 2 })
      + rect(c, 96, y0 + 84, 8, 8, { stroke: 'none', fill: C.accent }) + tx(c, 110, y0 + 92, t.selTag, { size: 9, font: 'mono', fill: C.accent, weight: 500 }) + '</g>';
  });
  // the new site: what each asset becomes
  const DY = 522;
  s += tx(c, 80, DY + 22, t.destLabel, { size: 12.5, fill: C.accent, weight: 500 });
  wrap(t.destSub, 36).slice(0, 2).forEach((l, i) => { s += tx(c, 80, DY + 40 + i * 14, l, { size: 9.5, fill: C.fg55 }); });
  t.dest.forEach((d, j) => {
    const x = GX + j * GW + 4;
    s += `<g style="animation:${show(css, P, `d${j}`, 18 + j * 2)}">` + rect(c, x, DY, GW - 8, 74, { stroke: j === 5 ? C.fg35 : C.accent, fill: j === 5 ? C.fill : TINT, dash: j === 5 ? '4 3' : '' })
      + wrap(d, 22).slice(0, 3).map((l, i) => tx(c, cxj(j), DY + 24 + i * 14, l, { size: 9.5, fill: C.fg, anchor: 'middle' })).join('') + '</g>';
  });
  // packets: for the chosen row, what can be carried travels down to the new site
  const PL = 6;
  t.rows.forEach((_, k) => {
    const y0 = RY(k); const dy = DY + 10 - (y0 + 22);
    s += `<g class="${P}-pk ${P}-pk${k}" opacity="0">`;
    CELLS[k].forEach((st, j) => {
      if (st === 'new') return;
      const d = (j * 9) % 54;
      css.push(`@keyframes ${P}-p${k}${j}{0%,${d}%{transform:translateY(0px);opacity:0}${d + 4}%{opacity:1}${d + 34}%{transform:translateY(${dy}px);opacity:1}${d + 40}%,100%{transform:translateY(${dy}px);opacity:0}}`);
      s += `<g style="animation:${P}-p${k}${j} ${PL}s ease-in-out infinite">` + rect(c, cxj(j) - 4, y0 + 18, 8, 8, { stroke: 'none', fill: st === 'ok' ? C.fg : C.accent }) + '</g>';
    });
    s += '</g>';
  });
  // Reader-driven state (Visual.jsx sets data-choice on the wrapper): the chosen row lights up, the others dim.
  css.push(`[data-choice] .${P}-r{opacity:.26;transition:opacity .35s}.${P}-sel,.${P}-pk{transition:opacity .35s}`);
  FROM.forEach((v, k) => css.push(`[data-choice="${v}"] .${P}-r${k}{opacity:1}[data-choice="${v}"] .${P}-sel${k}{opacity:1}[data-choice="${v}"] .${P}-pk${k}{opacity:1}`));
  s += footer(c, t, 628);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const CTRL = {
  fr: {
    besoin: { label: 'Votre site doit', short: ['pages par service et par ville', 'arabe et français', 'paiement CIB / Edahabia', 'réservation en ligne', 'espace client', 'catalogue relié au stock', 'plus de 100 produits'],
      names: ['des pages par service et par ville', "l'arabe et le français", 'le paiement CIB / Edahabia', 'la réservation en ligne', 'un espace client relié à vos dossiers', 'un catalogue relié au stock', 'plus de 100 produits'],
      sep: ', ', and: ' ainsi que ', and2: ' ainsi que ',
      free: "Outil IA ou gratuit : pour une présentation simple, avec vos services, votre numéro et vos horaires, un générateur IA ou une formule gratuite suffit pour commencer ; réservez quand même votre nom de domaine à votre nom.",
      paid: (list) => `Constructeur payant : pour ${list}, il faut au moins votre propre nom de domaine et la formule payante d'un constructeur en ligne ; vérifiez avant de vous abonner que l'arabe s'affiche de droite à gauche et que vos contenus s'exportent.`,
      custom: (list) => `Site sur mesure : pour ${list}, le site doit être relié à vos propres systèmes (banque, dossiers clients ou stock), ce qu'un générateur IA ou un constructeur en ligne ne fait pas pour vous.` },
    partir: { label: 'Votre site actuel', options: ['généré par IA', 'constructeur gratuit', "ancien site d'agence"], read: {
      ia: "Depuis un site généré par IA : les textes et les images se copient, puis se réécrivent avec vos mots et vos photos ; vérifiez si le nom de domaine a été pris dans l'outil et faites-le transférer à votre nom ; la mise en page et les fonctions se reconstruisent.",
      gratuit: "Depuis un constructeur gratuit : téléchargez vos images et copiez les textes page par page, réservez votre propre nom de domaine si le site vit sur une sous-adresse de l'outil, et listez les adresses, car celles de la sous-adresse ne pourront pas toujours être redirigées.",
      agence: "Depuis un ancien site d'agence : textes, images et adresses se récupèrent avec les accès à l'hébergement ; vérifiez d'abord qui est titulaire du nom de domaine, demandez l'export des contacts, et réutilisez le code seulement si le dépôt est à votre nom.",
    } },
  },
  en: {
    besoin: { label: 'Your site must', short: ['pages per service and city', 'Arabic and French', 'CIB / Edahabia payment', 'online booking', 'customer area', 'catalogue linked to stock', 'over 100 products'],
      names: ['pages per service and per city', 'Arabic and French', 'CIB / Edahabia payment', 'online booking', 'a customer area linked to your records', 'a catalogue linked to stock', 'over 100 products'],
      sep: ', ', and: ', as well as ', and2: ' as well as ',
      free: 'AI or free tool: for a simple presentation with your services, phone number and opening hours, an AI generator or a free plan is enough to start; still register the domain name in your own name.',
      paid: (list) => `Paid builder: for ${list}, you need at least your own domain name and the paid plan of an online builder; before subscribing, check that Arabic displays right to left and that your content can be exported.`,
      custom: (list) => `Custom site: for ${list}, the site has to be connected to your own systems (bank, customer records or stock), which neither an AI generator nor an online builder does for you.` },
    partir: { label: 'Your current site', options: ['AI-generated', 'free builder', 'former agency site'], read: {
      ia: 'From an AI-generated site: texts and images can be copied, then rewritten with your words and your photos; check whether the domain name was taken through the tool and have it transferred to your name; the layout and the functions are rebuilt.',
      gratuit: 'From a free builder: download your images and copy the texts page by page, register your own domain name if the site lives on a sub-address of the tool, and list the addresses, because those on the sub-address cannot always be redirected.',
      agence: 'From a former agency site: texts, images and addresses come back with the hosting access; first check who holds the domain name, ask for the export of the contacts, and reuse the code only if the repository is in your name.',
    } },
  },
  ar: {
    besoin: { label: 'يجب أن يوفّر موقعكم', short: ['صفحات لكل خدمة ومدينة', 'العربية والفرنسية', 'الدفع بـ ' + I('CIB / Edahabia'), 'الحجز عبر الإنترنت', 'فضاء الزبون', 'كتالوج مرتبط بالمخزون', 'أكثر من ' + I('100') + ' منتج'],
      names: ['صفحات لكل خدمة ولكل مدينة', 'العربية والفرنسية', 'الدفع بـ ' + I('CIB / Edahabia'), 'الحجز عبر الإنترنت', 'فضاء زبون مرتبط بملفاتكم', 'كتالوج مرتبط بالمخزون', 'أكثر من ' + I('100') + ' منتج'],
      sep: '، ', and: ' و', and2: ' و',
      free: 'أداة ذكاء اصطناعي أو أداة مجانية: لتقديم بسيط يضم خدماتكم ورقم هاتفكم ومواعيد العمل، يكفي مولّد بالذكاء الاصطناعي أو باقة مجانية للبداية؛ ومع ذلك سجّلوا اسم النطاق باسمكم.',
      paid: (list) => `منشئ مواقع بباقة مدفوعة: من أجل ${list}، تحتاجون على الأقل إلى اسم نطاق خاص بكم وإلى الباقة المدفوعة لمنشئ مواقع؛ وتحققوا قبل الاشتراك من أن العربية تُعرض من اليمين إلى اليسار وأن محتواكم قابل للتصدير.`,
      custom: (list) => `موقع على المقاس: من أجل ${list}، يجب أن يرتبط الموقع بأنظمتكم الخاصة (البنك أو ملفات الزبائن أو المخزون)، وهذا ما لا يقوم به نيابة عنكم مولّد بالذكاء الاصطناعي ولا منشئ مواقع.` },
    partir: { label: 'موقعكم الحالي', options: ['مولَّد بالذكاء الاصطناعي', 'منشئ مواقع مجاني', 'موقع قديم من وكالة'], read: {
      ia: 'من موقع مولَّد بالذكاء الاصطناعي: تُنسخ النصوص والصور، ثم تُعاد كتابتها بكلماتكم وصوركم؛ تحققوا هل سُجّل اسم النطاق عبر الأداة واطلبوا نقله إلى اسمكم؛ أما التصميم والوظائف فيُعاد بناؤها.',
      gratuit: 'من منشئ مواقع مجاني: نزّلوا صوركم وانسخوا النصوص صفحة بصفحة، وسجّلوا اسم نطاق خاصاً بكم إذا كان الموقع على عنوان فرعي تابع للأداة، واكتبوا قائمة العناوين، لأن عناوين العنوان الفرعي لا يمكن إعادة توجيهها دائماً.',
      agence: 'من موقع قديم أنجزته وكالة: تُسترجع النصوص والصور والعناوين بصلاحيات الاستضافة؛ تحققوا أولاً ممن يملك اسم النطاق، واطلبوا تصدير جهات الاتصال، ولا تعيدوا استعمال الكود إلا إذا كان المستودع باسمكم.',
    } },
  },
};

const joinList = (k, items) => (items.length === 1 ? items[0] : items.length === 2 ? items.join(k.and2) : items.slice(0, -1).join(k.sep) + k.and + items[items.length - 1]);

export function besoinControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).besoin;
  return {
    type: 'toggles', label: k.label,
    options: NEEDS.map((value, i) => ({ value, label: k.short[i], on: i < 2 })),
    readout: (state) => {
      const on = NEEDS.map((v, i) => (state && state[v] ? [v, k.names[i]] : null)).filter(Boolean);
      const t2 = on.filter(([v]) => TIER[v] === 2).map(([, n]) => n);
      if (t2.length) return k.custom(joinList(k, t2));
      const t1 = on.filter(([v]) => TIER[v] === 1).map(([, n]) => n);
      if (t1.length) return k.paid(joinList(k, t1));
      return k.free;
    },
  };
}
export function partirControls(locale = 'fr') {
  const k = (CTRL[locale] || CTRL.fr).partir;
  return { type: 'choice', label: k.label, options: FROM.map((value, i) => ({ value, label: k.options[i] })), default: 'ia', readout: (v) => k.read[v] || k.read.ia };
}

export const STRINGS = {
  fr: {
    cover: {
      eyebrow: 'Créer un site internet avec IA · Algérie · 2027', title: ['Un site en une heure.', 'Et pour votre entreprise ?'],
      subtitle: "Ce qu'un générateur IA ou un constructeur gratuit vous donne, ce qui manque à une entreprise en Algérie, et quand passer au sur mesure",
      promptLabel: "votre demande à l'outil", prompt: 'Crée le site de mon entreprise de climatisation à Sétif, avec mes services et mon numéro',
      addr: 'votre-entreprise.adresse-de-l-outil', live: 'en ligne',
      missLabel: 'ce qui manque encore', chips: ['nom de domaine', 'arabe, droite à gauche', 'vitesse sur téléphone', 'paiement CIB / Edahabia', 'visibilité par ville'],
    },
    heure: {
      title: "Une heure avec l'IA : ce qui sort, et ce qui manque encore",
      alt: "Illustration d'une heure type avec un générateur de site IA. Une barre de soixante minutes se remplit. Le journal de génération écrit six lignes : à la minute 0 vous décrivez l'activité, à 5 l'outil propose une structure (accueil, services, contact), à 15 il rédige les textes, à 25 il choisit les photos, à 40 il crée trois pages et un bouton d'appel, à 60 le site est en ligne sur une adresse de l'outil. Le site se construit en même temps dans une fenêtre de navigateur. Ensuite, cinq éléments qui manquent encore à une entreprise s'allument : un nom de domaine à votre nom, l'arabe de droite à gauche, la vitesse sur téléphone en réseau faible, le paiement CIB / Edahabia, la visibilité par service et par ville.",
      header: 'Illustratif · une heure type avec un générateur de site IA, sans outil nommé',
      ruler: 'minutes', ticks: ['0', '10', '20', '30', '40', '50', '60 min'],
      logTitle: 'journal de génération',
      log: [
        { m: '0 min', text: "vous décrivez l'activité : climatisation, Sétif, trois services" },
        { m: '5 min', text: 'structure proposée : accueil, services, contact' },
        { m: '15 min', text: 'textes rédigés pour chaque bloc' },
        { m: '25 min', text: 'photos choisies ou générées' },
        { m: '40 min', text: "trois pages et un bouton d'appel" },
        { m: '60 min', text: "site en ligne, sur une adresse de l'outil" },
      ],
      addr: 'votre-entreprise.adresse-de-l-outil', live: 'en ligne', pages: ['Accueil', 'Services', 'Contact'], call: 'Appeler',
      missTitle: 'ce qui manque encore à une entreprise',
      miss: [
        { name: 'Un nom de domaine à votre nom', sub: "le site vit sur une adresse de l'outil" },
        { name: "L'arabe, de droite à gauche", sub: 'une seule langue, alignée à gauche' },
        { name: 'La vitesse sur téléphone', sub: 'photos lourdes, réseau faible : la page traîne' },
        { name: 'Le paiement CIB / Edahabia', sub: 'aucune passerelle algérienne branchée' },
        { name: 'La visibilité par service et par ville', sub: 'une seule page « services » pour tout' },
      ],
      band: "En une heure, un site qui se montre. Pas encore un site qu'on trouve par ville, qui s'ouvre vite et qui encaisse.",
      line1: "Pour une première présence, c'est utile ; pour une entreprise qui veut des demandes ou des ventes, c'est un brouillon.",
      note: 'Illustratif · déroulé type, minutes indicatives, aucun outil nommé.',
    },
    besoin: {
      title: "Ce que votre site doit faire, et l'outil qui suffit",
      alt: "À gauche, sept besoins qu'une entreprise peut cocher : pages par service et par ville, arabe et français, paiement CIB / Edahabia, réservation en ligne, espace client, catalogue relié au stock, plus de 100 produits. À droite, un cadran en trois zones : outil IA ou gratuit, constructeur payant, site sur mesure. L'aiguille se place sur la zone du besoin le plus exigeant coché. Les pages par service et par ville, les deux langues, la réservation et plus de 100 produits demandent au moins un constructeur payant ; le paiement CIB / Edahabia, l'espace client relié à vos dossiers et le catalogue relié au stock demandent un site sur mesure. Sans aucun besoin coché, un outil IA ou gratuit suffit. Classement indicatif.",
      header: 'Exemple construit · cochez au-dessus de la figure ce dont votre entreprise a besoin',
      listLabel: 'besoins de votre entreprise',
      needs: [
        { name: 'Pages par service et par ville', sub: '« climatisation à Sétif », « chambre froide à Bordj Bou Arreridj »' },
        { name: 'Arabe et français', sub: "deux langues, l'arabe de droite à gauche" },
        { name: 'Paiement CIB / Edahabia', sub: 'encaisser en ligne avec les cartes algériennes' },
        { name: 'Réservation en ligne', sub: 'le client choisit un créneau, vous le confirmez' },
        { name: 'Espace client', sub: 'commandes, documents et historique reliés à vos dossiers' },
        { name: 'Catalogue relié au stock', sub: 'les quantités du site suivent votre logiciel de stock' },
        { name: 'Plus de 100 produits', sub: 'fiches, catégories, filtres et recherche' },
      ],
      tiers: ['outil IA ou gratuit', 'constructeur payant', 'sur mesure'],
      zones: [
        { name: 'Outil IA ou gratuit', sub: 'une présentation simple', why: 'Une page qui dit qui vous êtes, vos services, votre numéro et vos horaires : un générateur IA ou une formule gratuite suffit pour commencer.' },
        { name: 'Constructeur payant', sub: 'domaine, pages, deux langues', why: "Votre nom de domaine, des pages par service et par ville, deux langues ou un catalogue simple : la formule payante d'un constructeur en ligne, si l'arabe s'affiche bien et si les contenus s'exportent." },
        { name: 'Site sur mesure', sub: 'relié à vos systèmes', why: "Paiement CIB / Edahabia, espace client ou stock : le site doit parler à votre banque, à vos dossiers ou à votre logiciel de stock ; c'est le travail d'une société de développement." },
      ],
      band: "Le besoin le plus exigeant décide : un seul besoin relié à vos systèmes suffit à faire passer au sur mesure.",
      line1: "Commencez par ce que le site doit faire, pas par l'outil : le reste se déduit.",
      note: 'Exemple construit · classement indicatif, à vérifier outil par outil.',
    },
    partir: {
      title: 'Partir sans tout perdre : ce qui se récupère',
      alt: "Trois sites actuels, sur six éléments. Site généré par IA : textes à copier puis réécrire, images souvent génériques à remplacer, nom de domaine à transférer s'il a été pris dans l'outil, adresses à lister puis rediriger, contacts à exporter si l'outil le permet, mise en page et fonctions à reconstruire. Constructeur gratuit : textes à copier page par page, images à télécharger en original, sous-adresse de l'outil à remplacer par votre propre domaine, adresses à lister, export des formulaires selon l'outil, mise en page à reconstruire. Ancien site d'agence : textes dans la base du site, images sur l'hébergement, titulaire du domaine à vérifier, liste complète des adresses, export des contacts à demander, code réutilisable si le dépôt est à vous. Dans le nouveau site : textes réécrits par service et par ville, vos photos compressées, le même nom de domaine à votre nom, chaque ancienne adresse redirigée, contacts importés, mise en page reconstruite. Exemple construit.",
      header: 'Exemple construit · choisissez votre site actuel au-dessus de la figure',
      legend: ['se récupère', 'à reprendre ou à demander', 'à reconstruire'],
      assets: ['Textes', 'Images', 'Nom de domaine', 'Adresses des pages', 'Contacts et formulaires', 'Mise en page et fonctions'],
      rows: [
        { name: 'Site généré par IA', sub: "des pages produites par l'outil, sur son adresse ou sur votre domaine", cells: ['à copier, puis à réécrire avec vos mots', 'souvent génériques : à remplacer par vos photos', "à transférer à votre nom s'il a été pris dans l'outil", 'à lister, puis à rediriger', "à exporter, si l'outil le permet", 'à reconstruire'] },
        { name: 'Constructeur gratuit', sub: "un modèle rempli à la main, sur une sous-adresse de l'outil", cells: ['à copier page par page', 'à télécharger en original', "sous-adresse de l'outil : réserver le vôtre", 'à lister ; la sous-adresse ne se redirige pas toujours', "export des formulaires selon l'outil", 'à reconstruire'] },
        { name: "Ancien site d'agence", sub: "un site sur un hébergement, parfois aux comptes de l'agence", cells: ['dans la base ou les fichiers du site', "fichiers originaux sur l'hébergement", 'vérifier le titulaire, transférer si besoin', 'liste complète, redirections une par une', "export à demander à l'agence", 'code réutilisable si le dépôt est à vous'] },
      ],
      selTag: 'votre site actuel',
      destLabel: 'Dans le nouveau site', destSub: 'sur mesure, à votre nom',
      dest: ['repris et réécrits par service et par ville', 'vos photos en original, compressées', 'le même nom, à votre nom', 'chaque ancienne adresse redirigée (301)', 'importés dans la liste des demandes', 'reconstruites, légères sur téléphone'],
      line1: "On garde le nom de domaine et les adresses, redirigées ; on reprend les textes et les images ;",
      line2: 'on reconstruit ce qui doit être rapide et relié à vos systèmes.',
      note: "Exemple construit · dépend de chaque outil et de chaque contrat.",
    },
  },
  en: {
    cover: {
      eyebrow: 'Building a website with AI · Algeria · 2027', title: ['A website in an hour.', 'And for your business?'],
      subtitle: 'What an AI generator or a free builder gives you, what a business in Algeria still lacks, and when to move to a custom site',
      promptLabel: 'your request to the tool', prompt: 'Create the website of my air-conditioning business in Sétif, with my services and my number',
      addr: 'your-business.tool-address', live: 'live',
      missLabel: 'still missing', chips: ['domain name', 'Arabic, right to left', 'speed on a phone', 'CIB / Edahabia payment', 'visibility per city'],
    },
    heure: {
      title: 'One hour with AI: what comes out, and what is still missing',
      alt: 'Illustration of a typical hour with an AI website generator. A sixty-minute bar fills up. The generation log writes six lines: at minute 0 you describe the business, at 5 the tool proposes a structure (home, services, contact), at 15 it writes the texts, at 25 it picks the photos, at 40 it creates three pages and a call button, at 60 the site is live on an address of the tool. The site builds at the same time in a browser window. Then five things a business still lacks light up: a domain name in your name, Arabic right to left, speed on a phone over a weak network, CIB / Edahabia payment, visibility per service and per city.',
      header: 'Illustrative · a typical hour with an AI website generator, no tool named',
      ruler: 'minutes', ticks: ['0', '10', '20', '30', '40', '50', '60 min'],
      logTitle: 'generation log',
      log: [
        { m: '0 min', text: 'you describe the business: air conditioning, Sétif, three services' },
        { m: '5 min', text: 'structure proposed: home, services, contact' },
        { m: '15 min', text: 'texts written for every block' },
        { m: '25 min', text: 'photos picked or generated' },
        { m: '40 min', text: 'three pages and a call button' },
        { m: '60 min', text: 'site live, on an address of the tool' },
      ],
      addr: 'your-business.tool-address', live: 'live', pages: ['Home', 'Services', 'Contact'], call: 'Call',
      missTitle: 'what a business still lacks',
      miss: [
        { name: 'A domain name in your name', sub: 'the site lives on an address of the tool' },
        { name: 'Arabic, right to left', sub: 'one language only, aligned to the left' },
        { name: 'Speed on a phone', sub: 'heavy photos, weak network: the page drags' },
        { name: 'CIB / Edahabia payment', sub: 'no Algerian payment gateway connected' },
        { name: 'Visibility per service and city', sub: 'a single “services” page for everything' },
      ],
      band: 'In one hour, a site that shows itself. Not yet a site people find by city, that opens fast and takes payment.',
      line1: 'As a first presence it is useful; for a business that wants requests or sales, it is a draft.',
      note: 'Illustrative · typical sequence, indicative minutes, no tool named.',
    },
    besoin: {
      title: 'What your site must do, and the tool that is enough',
      alt: 'On the left, seven needs a business can tick: pages per service and per city, Arabic and French, CIB / Edahabia payment, online booking, a customer area, a catalogue linked to stock, over 100 products. On the right, a three-zone dial: AI or free tool, paid builder, custom site. The needle sits on the zone of the most demanding need ticked. Pages per service and per city, two languages, booking and over 100 products need at least a paid builder; CIB / Edahabia payment, a customer area linked to your records and a catalogue linked to stock need a custom site. With no need ticked, an AI or free tool is enough. Indicative classification.',
      header: 'Constructed example · tick above the figure what your business needs',
      listLabel: 'what your business needs',
      needs: [
        { name: 'Pages per service and per city', sub: '“air conditioning in Sétif”, “cold rooms in Bordj Bou Arreridj”' },
        { name: 'Arabic and French', sub: 'two languages, Arabic right to left' },
        { name: 'CIB / Edahabia payment', sub: 'take payment online with Algerian cards' },
        { name: 'Online booking', sub: 'the customer picks a slot, you confirm it' },
        { name: 'Customer area', sub: 'orders, documents and history linked to your records' },
        { name: 'Catalogue linked to stock', sub: 'the quantities on the site follow your stock software' },
        { name: 'Over 100 products', sub: 'product pages, categories, filters and search' },
      ],
      tiers: ['AI or free tool', 'paid builder', 'custom'],
      zones: [
        { name: 'AI or free tool', sub: 'a simple presentation', why: 'A page that says who you are, your services, your number and your opening hours: an AI generator or a free plan is enough to start.' },
        { name: 'Paid builder', sub: 'domain, pages, two languages', why: 'Your domain name, pages per service and per city, two languages or a simple catalogue: the paid plan of an online builder, if Arabic displays properly and the content can be exported.' },
        { name: 'Custom site', sub: 'connected to your systems', why: 'CIB / Edahabia payment, a customer area or stock: the site has to talk to your bank, your records or your stock software; that is the work of a development company.' },
      ],
      band: 'The most demanding need decides: a single need connected to your systems is enough to move to a custom site.',
      line1: 'Start from what the site must do, not from the tool: the rest follows.',
      note: 'Constructed example · indicative classification, to check tool by tool.',
    },
    partir: {
      title: 'Leaving without losing everything: what can be recovered',
      alt: 'Three current sites, on six elements. AI-generated site: texts to copy then rewrite, often generic images to replace, domain name to transfer if it was taken through the tool, addresses to list then redirect, contacts to export if the tool allows it, layout and functions to rebuild. Free builder: texts to copy page by page, images to download in original, the tool sub-address to replace with your own domain, addresses to list, form export depending on the tool, layout to rebuild. Former agency site: texts in the site database, images on the hosting, domain holder to check, full list of addresses, contact export to request, code reusable if the repository is yours. In the new site: texts rewritten per service and per city, your photos compressed, the same domain name in your name, every old address redirected, contacts imported, layout rebuilt. Constructed example.',
      header: 'Constructed example · pick your current site above the figure',
      legend: ['can be recovered', 'to redo or to request', 'to rebuild'],
      assets: ['Texts', 'Images', 'Domain name', 'Page addresses', 'Contacts and forms', 'Layout and functions'],
      rows: [
        { name: 'AI-generated site', sub: 'pages produced by the tool, on its address or on your domain', cells: ['to copy, then rewrite in your words', 'often generic: replace with your photos', 'transfer to your name if taken through the tool', 'to list, then redirect', 'to export, if the tool allows it', 'to rebuild'] },
        { name: 'Free builder', sub: 'a template filled by hand, on a sub-address of the tool', cells: ['to copy page by page', 'to download in original', 'tool sub-address: register your own', 'to list; the sub-address cannot always redirect', 'form export depends on the tool', 'to rebuild'] },
        { name: 'Former agency site', sub: 'a site on a hosting plan, sometimes under the agency’s accounts', cells: ['in the site database or files', 'original files on the hosting', 'check the holder, transfer if needed', 'full list, redirects one by one', 'export to request from the agency', 'code reusable if the repository is yours'] },
      ],
      selTag: 'your current site',
      destLabel: 'In the new site', destSub: 'custom, in your name',
      dest: ['reused and rewritten per service and city', 'your photos in original, compressed', 'the same name, in your name', 'every old address redirected (301)', 'imported into the request list', 'rebuilt, light on a phone'],
      line1: 'You keep the domain name and the addresses, redirected; you reuse the texts and the images;',
      line2: 'you rebuild what has to be fast and connected to your systems.',
      note: 'Constructed example · depends on each tool and each contract.',
    },
  },
  ar: {
    cover: {
      eyebrow: 'إنشاء موقع إلكتروني بالذكاء الاصطناعي · الجزائر · ' + I('2027'), title: ['موقع في ساعة واحدة.', 'وماذا عن مؤسستكم؟'],
      subtitle: 'ما يقدّمه لكم مولّد بالذكاء الاصطناعي أو منشئ مواقع مجاني، وما ينقص مؤسسة في الجزائر، ومتى تنتقلون إلى موقع على المقاس',
      promptLabel: 'طلبكم إلى الأداة', prompt: 'أنشئ موقع مؤسستي للتكييف في سطيف، مع خدماتي ورقم هاتفي',
      addr: I('your-business.tool-address'), live: 'متاح',
      missLabel: 'ما ينقص بعدُ', chips: ['اسم النطاق', 'العربية من اليمين', 'السرعة على الهاتف', 'الدفع بـ ' + I('CIB / Edahabia'), 'الظهور حسب المدينة'],
    },
    heure: {
      title: 'ساعة مع الذكاء الاصطناعي: ما يخرج، وما ينقص بعدُ',
      alt: 'توضيح لساعة نموذجية مع مولّد مواقع بالذكاء الاصطناعي. يمتلئ شريط من ستين دقيقة. ويكتب سجل الإنشاء ستة أسطر: في الدقيقة 0 تصفون النشاط، وفي 5 تقترح الأداة بنية (الرئيسية، الخدمات، الاتصال)، وفي 15 تكتب النصوص، وفي 25 تختار الصور، وفي 40 تنشئ ثلاث صفحات وزر اتصال، وفي 60 يصبح الموقع متاحاً على عنوان تابع للأداة. ويُبنى الموقع في الوقت نفسه داخل نافذة متصفح. ثم تضيء خمسة أشياء ما زالت تنقص المؤسسة: اسم نطاق باسمكم، والعربية من اليمين إلى اليسار، والسرعة على الهاتف في شبكة ضعيفة، والدفع بـ CIB / Edahabia، والظهور حسب الخدمة والمدينة.',
      header: 'توضيحي · ساعة نموذجية مع مولّد مواقع بالذكاء الاصطناعي، دون ذكر أي أداة',
      ruler: 'الدقائق', ticks: [I('0'), I('10'), I('20'), I('30'), I('40'), I('50'), I('60') + ' دقيقة'],
      logTitle: 'سجل الإنشاء',
      log: [
        { m: I('0') + ' د', text: 'تصفون النشاط: التكييف، سطيف، ثلاث خدمات' },
        { m: I('5') + ' د', text: 'بنية مقترحة: الرئيسية، الخدمات، الاتصال' },
        { m: I('15') + ' د', text: 'نصوص مكتوبة لكل جزء' },
        { m: I('25') + ' د', text: 'صور مختارة أو مولَّدة' },
        { m: I('40') + ' د', text: 'ثلاث صفحات وزر اتصال' },
        { m: I('60') + ' د', text: 'الموقع متاح على عنوان تابع للأداة' },
      ],
      addr: I('your-business.tool-address'), live: 'متاح', pages: ['الرئيسية', 'الخدمات', 'الاتصال'], call: 'اتصل',
      missTitle: 'ما ينقص المؤسسة بعدُ',
      miss: [
        { name: 'اسم نطاق باسمكم', sub: 'الموقع على عنوان تابع للأداة' },
        { name: 'العربية من اليمين إلى اليسار', sub: 'لغة واحدة، محاذاة إلى اليسار' },
        { name: 'السرعة على الهاتف', sub: 'صور ثقيلة وشبكة ضعيفة: الصفحة تتأخر' },
        { name: 'الدفع بـ ' + I('CIB / Edahabia'), sub: 'لا بوابة دفع جزائرية مربوطة' },
        { name: 'الظهور حسب الخدمة والمدينة', sub: 'صفحة «خدمات» واحدة لكل شيء' },
      ],
      band: 'في ساعة واحدة، موقع يعرّف بكم. لكنه ليس بعدُ موقعاً يُعثر عليه حسب المدينة، ويُفتح بسرعة، ويقبض الدفع.',
      line1: 'هذا مفيد كحضور أول؛ أما لمؤسسة تريد طلبات أو مبيعات، فهو مسودة.',
      note: 'توضيحي · تسلسل نموذجي، دقائق تقريبية، دون ذكر أي أداة.',
    },
    besoin: {
      title: 'ما يجب أن يفعله موقعكم، والأداة التي تكفي',
      alt: 'على جانب، سبع حاجات يمكن للمؤسسة أن تؤشّر عليها: صفحات لكل خدمة ولكل مدينة، العربية والفرنسية، الدفع بـ CIB / Edahabia، الحجز عبر الإنترنت، فضاء الزبون، كتالوج مرتبط بالمخزون، أكثر من 100 منتج. وعلى الجانب الآخر، مؤشر بثلاث مناطق: أداة ذكاء اصطناعي أو أداة مجانية، منشئ مواقع بباقة مدفوعة، موقع على المقاس. تتجه الإبرة إلى منطقة أكثر حاجة تطلّباً بين المؤشَّر عليها. الصفحات لكل خدمة ومدينة، واللغتان، والحجز، وأكثر من 100 منتج تحتاج على الأقل إلى باقة مدفوعة؛ أما الدفع بـ CIB / Edahabia، وفضاء الزبون المرتبط بملفاتكم، والكتالوج المرتبط بالمخزون فتحتاج إلى موقع على المقاس. ودون أي حاجة، تكفي أداة ذكاء اصطناعي أو أداة مجانية. تصنيف تقريبي.',
      header: 'مثال مركَّب · أشّروا فوق الشكل على ما تحتاجه مؤسستكم',
      listLabel: 'حاجات مؤسستكم',
      needs: [
        { name: 'صفحات لكل خدمة ولكل مدينة', sub: '«تكييف في سطيف»، «غرف تبريد في برج بوعريريج»' },
        { name: 'العربية والفرنسية', sub: 'لغتان، والعربية من اليمين إلى اليسار' },
        { name: 'الدفع بـ ' + I('CIB / Edahabia'), sub: 'القبض عبر الإنترنت بالبطاقات الجزائرية' },
        { name: 'الحجز عبر الإنترنت', sub: 'يختار الزبون موعداً، وتؤكدونه أنتم' },
        { name: 'فضاء الزبون', sub: 'طلبات ووثائق وسجل مرتبطة بملفاتكم' },
        { name: 'كتالوج مرتبط بالمخزون', sub: 'الكميات على الموقع تتبع برنامج المخزون' },
        { name: 'أكثر من ' + I('100') + ' منتج', sub: 'بطاقات منتجات، وفئات، ومرشّحات، وبحث' },
      ],
      tiers: ['أداة ذكاء اصطناعي أو مجانية', 'باقة مدفوعة', 'على المقاس'],
      zones: [
        { name: 'أداة ذكاء اصطناعي أو مجانية', sub: 'تقديم بسيط', why: 'صفحة تقول من أنتم، وما خدماتكم، ورقم هاتفكم ومواعيد عملكم: يكفي مولّد بالذكاء الاصطناعي أو باقة مجانية للبداية.' },
        { name: 'منشئ مواقع بباقة مدفوعة', sub: 'نطاق، صفحات، لغتان', why: 'اسم نطاقكم، وصفحات لكل خدمة ومدينة، ولغتان أو كتالوج بسيط: الباقة المدفوعة لمنشئ مواقع، إذا كانت العربية تُعرض جيداً وكان المحتوى قابلاً للتصدير.' },
        { name: 'موقع على المقاس', sub: 'مرتبط بأنظمتكم', why: 'الدفع بـ ' + I('CIB / Edahabia') + '، أو فضاء الزبون، أو المخزون: يجب أن يتواصل الموقع مع بنككم أو ملفاتكم أو برنامج المخزون؛ وهذا عمل شركة تطوير.' },
      ],
      band: 'الحاجة الأكثر تطلّباً هي التي تحسم: حاجة واحدة مرتبطة بأنظمتكم تكفي للانتقال إلى موقع على المقاس.',
      line1: 'ابدؤوا بما يجب أن يفعله الموقع، لا بالأداة: والباقي يُستنتج.',
      note: 'مثال مركَّب · تصنيف تقريبي، يُتحقق منه أداةً بأداة.',
    },
    partir: {
      title: 'الانتقال دون خسارة كل شيء: ما يمكن استرجاعه',
      alt: 'ثلاثة مواقع حالية، على ستة عناصر. موقع مولَّد بالذكاء الاصطناعي: نصوص تُنسخ ثم تُعاد كتابتها، وصور عامة غالباً تُستبدل، واسم نطاق يُنقل إن سُجّل عبر الأداة، وعناوين تُكتب قائمتها ثم يُعاد توجيهها، وجهات اتصال تُصدَّر إن سمحت الأداة، وتصميم ووظائف يُعاد بناؤها. منشئ مواقع مجاني: نصوص تُنسخ صفحة بصفحة، وصور تُنزَّل بأصلها، وعنوان فرعي تابع للأداة يُستبدل باسم نطاقكم، وعناوين تُكتب قائمتها، وتصدير النماذج حسب الأداة، وتصميم يُعاد بناؤه. موقع قديم من وكالة: نصوص في قاعدة بيانات الموقع، وصور على الاستضافة، ومالك النطاق يُتحقق منه، وقائمة كاملة بالعناوين، وتصدير جهات الاتصال يُطلب، وكود قابل لإعادة الاستعمال إن كان المستودع باسمكم. وفي الموقع الجديد: نصوص مُعاد كتابتها لكل خدمة ومدينة، وصوركم مضغوطة، واسم النطاق نفسه باسمكم، وكل عنوان قديم مُعاد توجيهه، وجهات اتصال مستوردة، وتصميم مُعاد بناؤه. مثال مركَّب.',
      header: 'مثال مركَّب · اختاروا موقعكم الحالي فوق الشكل',
      legend: ['يُسترجع', 'يُعاد العمل عليه أو يُطلب', 'يُعاد بناؤه'],
      assets: ['النصوص', 'الصور', 'اسم النطاق', 'عناوين الصفحات', 'جهات الاتصال والنماذج', 'التصميم والوظائف'],
      rows: [
        { name: 'موقع مولَّد بالذكاء الاصطناعي', sub: 'صفحات أنتجتها الأداة، على عنوانها أو على نطاقكم', cells: ['تُنسخ ثم تُعاد كتابتها بكلماتكم', 'عامة غالباً: تُستبدل بصوركم', 'يُنقل إلى اسمكم إن سُجّل عبر الأداة', 'تُكتب قائمتها ثم يُعاد توجيهها', 'تُصدَّر إن سمحت الأداة', 'يُعاد بناؤه'] },
        { name: 'منشئ مواقع مجاني', sub: 'قالب يُملأ يدوياً، على عنوان فرعي تابع للأداة', cells: ['تُنسخ صفحة بصفحة', 'تُنزَّل بأصلها', 'عنوان فرعي للأداة: سجّلوا نطاقكم', 'تُكتب قائمتها؛ والعنوان الفرعي لا يُعاد توجيهه دائماً', 'تصدير النماذج حسب الأداة', 'يُعاد بناؤه'] },
        { name: 'موقع قديم من وكالة', sub: 'موقع على استضافة، أحياناً بحسابات الوكالة', cells: ['في قاعدة بيانات الموقع أو ملفاته', 'الملفات الأصلية على الاستضافة', 'تحققوا من المالك، وانقلوه إن لزم', 'قائمة كاملة، وإعادة توجيه عنواناً بعنوان', 'يُطلب التصدير من الوكالة', 'الكود قابل لإعادة الاستعمال إن كان المستودع لكم'] },
      ],
      selTag: 'موقعكم الحالي',
      destLabel: 'في الموقع الجديد', destSub: 'على المقاس، وباسمكم',
      dest: ['مُعاد كتابتها لكل خدمة ومدينة', 'صوركم الأصلية، مضغوطة', 'الاسم نفسه، باسمكم', 'كل عنوان قديم مُعاد توجيهه ' + I('(301)'), 'مستوردة إلى قائمة الطلبات', 'مُعاد بناؤها، خفيفة على الهاتف'],
      line1: 'نحتفظ باسم النطاق وبالعناوين مع إعادة توجيهها، ونسترجع النصوص والصور؛',
      line2: 'ونعيد بناء ما يجب أن يكون سريعاً ومرتبطاً بأنظمتكم.',
      note: 'مثال مركَّب · يتوقف على كل أداة وكل عقد.',
    },
  },
};
