// Bespoke animated figures for the 2027 post "Site web pour association en Algérie" (the public site of an
// association and the management software behind it: members, dues, events, hand-over of the committee).
//  coverArt(): the cover; a phone showing the public site, a column of member cards with their dues status, and the
//              three registers behind the site.
//  ecran():    reader-driven toggles (data-t-*): six pages of the public site drawn as tiles on a phone screen. Facing
//              each tile, the question a newcomer asks. A page that is on answers it (solid link, tick); a page that is
//              off sends the question elsewhere (running dashes, where to ask instead) and leaves a bubble on a
//              volunteer's phone at the bottom. Three pages are on at the start, so the figure reads untouched.
//  registre(): reader-driven range (data-v, 30 to 240, step 30): the season's roll as rows of thirty member cards,
//              each coloured by its dues status (paid, called, late, not renewed) = SPLIT per row, an assumption of
//              the drawing. Four counters = roll(v). One spreadsheet copy up to EASY members, three copies that
//              disagree beyond. A panel says what the spreadsheet can still tell at that size.
//  moments():  reader-driven choice (data-choice): the season drawn as a ring with three marks (start of season, day of
//              an event, hand-over). The chosen mark lights up and its scene is drawn beside the ring: renewal cards,
//              a grid of places with a waiting list, or a key passing from the outgoing committee to the new one above
//              what stays in the association's name. Two panels: what the software does, what is lost without it.
// Nothing here is a measurement: no price, no dues amount, no currency, no market figure, no named tool, and nothing
// about what the law asks of an association. Coordinates are logical and mirrored for Arabic; glyphs are drawn around
// the mirrored point, never flipped. Animation is CSS only. A state only switches when the SVG sits inside the page
// wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './association-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#10161C';
const DEEP = '#080C11';
const EDGE = '#3A4655';
const MIST = '#AEBACA';
const MINT = '#5FE0A8';
const AMBER = '#F5B94A';
const CORAL = '#FF8370';
const SKY = '#79B8FF';
const VIOLET = '#B7A1FF';
const FAINT = 'rgba(255,255,255,.3)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__asOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__asOver) globalThis.__asOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// letters that take room on the line: direction marks and Arabic short-vowel signs take none
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
// one centred line of at most `chars` characters: reported when longer
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__asOver) globalThis.__asOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
// one line that starts at x and must hold in `chars` characters: reported when longer
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__asOver) globalThis.__asOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: MINT });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// one small member card: a head and a line for the name, coloured by the status of the dues
const STATES = ['paid', 'called', 'late', 'gone'];
const SCOL = { paid: MINT, called: AMBER, late: CORAL, gone: EDGE };
const card = (c, x, y, st, w = 28, h = 44) => {
  const col = SCOL[st];
  const box = st === 'gone' ? { fill: 'none', stroke: col, sw: 2, r: 5, dash: '4 5' } : { fill: tint(col, st === 'called' ? 0.08 : 0.26), stroke: col, sw: 2, r: 5 };
  return rect(c, x, y, w, h, box) + circle(c, x + w / 2, y + h * 0.32, w * 0.18, st === 'paid' || st === 'late' ? { fill: col } : { fill: 'none', stroke: col, sw: 2 })
    + seg(c, x + w * 0.28, y + h * 0.7, x + w * 0.72, y + h * 0.7, col, 3);
};
// the small glyph of each page of the public site, drawn around a point (never mirrored, only moved)
const glyph = (c, kind, x, y, col) => {
  const X = c.X(x); const s = c.rtl ? -1 : 1;
  const R = (dx, dy, w, h, r = 4) => `<rect x="${r1(X + dx)}" y="${r1(y + dy)}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${col}" stroke-width="3"/>`;
  const Ln = (x1, y1, x2, y2, w = 3) => `<line x1="${r1(X + x1)}" y1="${r1(y + y1)}" x2="${r1(X + x2)}" y2="${r1(y + y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const Ci = (dx, dy, r, fill = 'none') => `<circle cx="${r1(X + dx)}" cy="${r1(y + dy)}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="3"/>`;
  if (kind === 'qui') return Ci(-10, -7, 7) + Ci(10, -7, 7) + Ln(-19, 13, -1, 13) + Ln(1, 13, 19, 13);
  if (kind === 'agenda') return R(-17, -12, 34, 28) + Ln(-17, -3, 17, -3) + Ln(-8, -18, -8, -9) + Ln(8, -18, 8, -9) + Ci(0, 7, 2, col);
  if (kind === 'adherer') return R(-19, -13, 38, 27) + Ci(-8 * s, -2, 4) + Ln(8 * s, -6, 8 * s, 6) + Ln(8 * s - 6, 0, 8 * s + 6, 0);
  if (kind === 'aider') return `<circle cx="${r1(X - 7)}" cy="${r1(y - 5)}" r="8" fill="${col}"/><circle cx="${r1(X + 7)}" cy="${r1(y - 5)}" r="8" fill="${col}"/><path d="M ${r1(X - 14)} ${r1(y - 1)} L ${r1(X + 14)} ${r1(y - 1)} L ${r1(X)} ${r1(y + 15)} Z" fill="${col}"/>`;
  if (kind === 'actus') return Ln(-16, -10, 16, -10) + Ln(-16, 0, 16, 0) + Ln(-16 * s, 10, 4 * s, 10);
  return R(-18, -14, 36, 23, 9) + `<path d="M ${r1(X - 6 * s)} ${r1(y + 9)} L ${r1(X - 11 * s)} ${r1(y + 18)} L ${r1(X + 3 * s)} ${r1(y + 9)}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'asc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: MINT }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the public site on a phone: four pages
  s += rect(c, 80, 376, 176, 256, { fill: DEEP, stroke: MIST, sw: 4, r: 26 }) + seg(c, 146, 394, 190, 394, MIST, 4);
  ['qui', 'agenda', 'adherer', 'contact'].forEach((k, i) => {
    const y = 412 + i * 52;
    s += rect(c, 98, y, 140, 42, { fill: tint(MINT, 0.14), stroke: MINT, sw: 2, r: 9 }) + seg(c, 150, y + 21, 222, y + 21, MINT, 4);
    s += `<g transform="translate(${r1(c.X(122))} ${y + 21}) scale(.62) translate(${r1(-c.X(122))} ${-(y + 21)})">${glyph(c, k, 122, y + 21, MINT)}</g>`;
  });
  // behind it: the roll of members, each card with the status of its dues
  const ROLL = ['paid', 'paid', 'called', 'paid', 'late', 'paid', 'paid', 'gone', 'called', 'paid', 'paid', 'paid', 'late', 'paid', 'called', 'paid'];
  ROLL.forEach((st, i) => {
    const x = 300 + (i % 4) * 62; const y = 380 + Math.floor(i / 4) * 64; const one1 = card(c, x, y, st, 48, 54);
    s += st === 'called' ? `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + (i % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${one1}</g>` : one1;
  });
  s += `<g class="${P}-mv" style="animation:${P}-run 1.6s linear infinite">${seg(c, 262, 504, 294, 504, MIST, 3, ' stroke-dasharray="5 7"')}</g>`;
  // the three registers
  s += say(c, 1120, 400, t.here, { size: 28, fill: C.fg70, anchor: 'end' });
  const KC = [MINT, AMBER, SKY];
  t.chips.forEach((label, i) => {
    const y = 424 + i * 72;
    s += rect(c, 600, y, 520, 58, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 12 }) + rect(c, 600, y, 12, 58, { fill: KC[i], stroke: 'none', r: 6 }) + say(c, 636, y + 39, label, { size: 30, fill: C.fg, weight: 500 });
  });
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-24}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. six pages on a phone, six questions of a newcomer ──────────────────
export const PAGES = ['qui', 'agenda', 'adherer', 'aider', 'actus', 'contact'];
export const P_ON = ['qui', 'actus', 'contact'];

export function ecran(t, rtl, on0 = P_ON) {
  const c = ctx(rtl); const P = 'ase'; const css = []; const H = 1270;
  const st0 = Object.fromEntries(PAGES.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-32}}@keyframes ${P}-nudge{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`);
  PAGES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-page="${k}" data-online="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-page="${k}" data-online="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the newcomer's phone, open on the association's site
  s += rect(c, 80, 212, 440, 728, { fill: DEEP, stroke: MIST, sw: 4, r: 40 }) + seg(c, 270, 234, 330, 234, MIST, 5);
  s += mid(c, 300, 280, t.site, 26, { fill: C.fg70 }) + seg(c, 104, 296, 496, 296, EDGE, 2);
  const RY = 312; const RH = 102; const TH = 86;
  PAGES.forEach((k, i) => {
    const y = RY + i * RH; const my = y + TH / 2;
    // the page, as a tile on the screen
    s += on(k, rect(c, 104, y, 392, TH, { fill: tint(MINT, 0.14), stroke: MINT, sw: 3, r: 14 }) + glyph(c, k, 146, my, MINT) + one(c, 186, my + 10, t.pages[i], 21, { fill: C.fg, weight: 500 }));
    s += off(k, rect(c, 104, y, 392, TH, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '6 10' }) + glyph(c, k, 146, my, EDGE) + one(c, 186, my + 10, t.pages[i], 21, { fill: FAINT }));
    // the link between the page and the question
    s += on(k, seg(c, 522, my, 640, my, MINT, 3) + circle(c, 580, my, 15, { fill: MINT }) + tick(c, 580, my, DEEP, 4, 0.8));
    s += off(k, `<g class="${P}-mv" style="animation:${P}-run ${(1.3 + (i % 3) * 0.2).toFixed(1)}s linear infinite">${seg(c, 530, my, 620, my, CORAL, 3, ' stroke-dasharray="8 8"')}</g>` + poly(c, [[620, my - 9], [636, my], [620, my + 9]], { fill: CORAL }));
    // the question, and who answers it
    s += on(k, rect(c, 640, y, 480, TH, { fill: PANEL, stroke: MINT, sw: 2, r: 14 }) + one(c, 660, y + 36, t.asks[i], 32, { fill: C.fg, weight: 500 }) + one(c, 660, y + 72, t.answered, 32, { fill: MINT }), ' data-answered-by="the-site"');
    s += off(k, rect(c, 640, y, 480, TH, { fill: tint(CORAL, 0.08), stroke: CORAL, sw: 2, r: 14, dash: '10 7' }) + one(c, 660, y + 36, t.asks[i], 32, { fill: C.fg, weight: 500 }) + one(c, 660, y + 72, t.instead[i], 32, { fill: CORAL }), ' data-answered-by="a-person-to-ask"');
  });
  // a volunteer's phone: one bubble per question left without a page
  const BY = 1012;
  s += put(c, 80, BY - 22, t.inbox, 1040, 28, 1, 0, { fill: C.fg70 });
  PAGES.forEach((k, i) => {
    const x = 80 + i * 176;
    s += off(k, `<g class="${P}-mv" style="animation:${P}-nudge ${(2 + (i % 3) * 0.5).toFixed(1)}s ease-in-out infinite">${rect(c, x, BY, 160, 74, { fill: tint(CORAL, 0.16), stroke: CORAL, sw: 3, r: 22 })}${poly(c, [[x + 24, BY + 72], [x + 18, BY + 92], [x + 50, BY + 72]], { fill: CORAL })}${glyph(c, k, x + 80, BY + 37, CORAL)}</g>`, ' data-lands-on-a-volunteers-phone="1"');
    s += on(k, rect(c, x, BY, 160, 74, { fill: 'none', stroke: EDGE, sw: 2, r: 22, dash: '6 10' }) + tick(c, x + 80, BY + 37, EDGE, 4, 0.9), ' data-lands-on-a-volunteers-phone="0"');
  });
  s += foot(c, t, 1168);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the season's roll: one card per member ─────────────────────────────
export const R_MIN = 30;
export const R_MAX = 240;
export const R_STEP = 30;
const R_DEF = 120;
export const ROLLS = Array.from({ length: (R_MAX - R_MIN) / R_STEP + 1 }, (_, q) => R_MIN + q * R_STEP);
export const PER_ROW = 30; // member cards drawn on one row
export const EASY = 60; // constructed: up to this many members, one well-kept spreadsheet in one copy is enough
// constructed: the split of one row of thirty cards (an assumption of the drawing, not a measurement)
export const SPLIT = { paid: 18, called: 6, late: 4, gone: 2 };
export const roll = (v) => { const rows = v / PER_ROW; return { rows, paid: SPLIT.paid * rows, called: SPLIT.called * rows, late: SPLIT.late * rows, gone: SPLIT.gone * rows, easy: v <= EASY }; };
// the thirty statuses of a row, then spread along it so that colours mix
const BASE = STATES.flatMap((st) => Array.from({ length: SPLIT[st] }, () => st));
const statusAt = (r, j) => BASE[(j * 7 + r * 11) % PER_ROW];

export function registre(t, rtl, v0 = R_DEF) {
  const c = ctx(rtl); const P = 'asr'; const H = 1244;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-tilt{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  ROLLS.forEach((v) => { const k = roll(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-members-on-the-roll="${v}" data-dues-paid="${k.paid}" data-dues-called="${k.called}" data-dues-late="${k.late}" data-not-renewed="${k.gone}" data-split-is-an-assumption-of-the-drawing="1"`); });
  // the four statuses, named once
  STATES.forEach((st, q) => { const x = 80 + q * 262; s += card(c, x, 204, st) + one(c, x + 42, 236, t.states[q], 15, { fill: st === 'gone' ? MIST : SCOL[st] }); });
  // the roll: thirty cards per row
  const GY = 270; const PITCH = 54; const STEP = 1040 / PER_ROW;
  for (let r = 0; r < R_MAX / PER_ROW; r += 1) {
    const y = GY + r * PITCH;
    s += at(ROLLS.filter((v) => roll(v).rows <= r), rect(c, 80, y, 1034, 44, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '6 10' }), ` data-row="${r + 1}" data-present="0"`);
    let still = ''; let waiting = '';
    for (let j = 0; j < PER_ROW; j += 1) {
      const st = statusAt(r, j); const one1 = card(c, 80 + j * STEP, y, st);
      if (st === 'called') waiting += one1; else still += one1;
    }
    const row = still + `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + (r % 4) * 0.3).toFixed(1)}s ease-in-out infinite">${waiting}</g>`;
    s += at(ROLLS.filter((v) => roll(v).rows > r), row, ` data-row="${r + 1}" data-present="1" data-members="${PER_ROW}" data-paid="${SPLIT.paid}" data-called="${SPLIT.called}" data-late="${SPLIT.late}" data-not-renewed="${SPLIT.gone}"`);
  }
  // four counters
  const CY = 716;
  STATES.forEach((st, j) => {
    const x = 80 + j * 212; const col = st === 'gone' ? MIST : SCOL[st];
    ROLLS.forEach((v) => { s += at([v], say(c, x, CY + 54, fig(c, roll(v)[st]), { size: 60, font: 'serif', fill: col })); });
    s += one(c, x, CY + 94, t.kinds[j], 15, { fill: col });
  });
  // the spreadsheet: one copy, then three copies that no longer agree
  const sheet = (x, y, col) => rect(c, x, y, 74, 84, { fill: DEEP, stroke: col, sw: 3, r: 6 }) + seg(c, x + 12, y + 22, x + 62, y + 22, col, 3) + seg(c, x + 12, y + 42, x + 62, y + 42, col, 3) + seg(c, x + 12, y + 62, x + 44, y + 62, col, 3);
  s += at(ROLLS.filter((v) => roll(v).easy), sheet(993, 720, SKY) + circle(c, 1067, 722, 15, { fill: MINT }) + tick(c, 1067, 722, DEEP, 4, 0.8) + mid(c, 1030, 842, t.copies(true), 13, { fill: SKY }), ' data-spreadsheet-copies="1"');
  s += at(ROLLS.filter((v) => !roll(v).easy), sheet(948, 730, VIOLET) + sheet(1038, 726, AMBER) + sheet(993, 718, SKY)
    + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-tilt 2.6s ease-in-out infinite">${circle(c, 1098, 722, 17, { fill: CORAL })}${seg(c, 1090, 717, 1106, 717, DEEP, 4)}${seg(c, 1090, 727, 1106, 727, DEEP, 4)}${seg(c, 1104, 711, 1092, 733, DEEP, 3)}</g>`
    + mid(c, 1030, 842, t.copies(false), 13, { fill: CORAL }), ' data-spreadsheet-copies="3" data-copies-agree="0"');
  // what the spreadsheet can still tell at that size
  const TY = 862;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: AMBER, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.sheetLabel, 980, 28, 1, 0, { fill: AMBER, weight: 500 });
  ROLLS.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.sheet[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(ROLLS.filter((v) => roll(v).easy), put(c, 112, TY + 204, t.fit(true), 980, 28, 1, 0, { fill: MINT }));
  s += at(ROLLS.filter((v) => !roll(v).easy), put(c, 112, TY + 204, t.fit(false), 980, 28, 1, 0, { fill: CORAL }));
  s += foot(c, t, TY + 236 + 60);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. three moments of the year ──────────────────────────────────────────
export const MOMENTS = ['rentree', 'jour', 'passation'];
const M_DEF = 'rentree';
const MCOL = { rentree: MINT, jour: SKY, passation: VIOLET };

export function moments(t, rtl, m0 = M_DEF) {
  const c = ctx(rtl); const P = 'asm'; const css = []; const H = 1326;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-spin{to{transform:rotate(360deg)}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-drop{0%,100%{transform:translateY(-8px)}50%{transform:translateY(10px)}}@keyframes ${P}-halo{0%,100%{opacity:.25}50%{opacity:.9}}`);
  MOMENTS.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  MOMENTS.forEach((m, k) => { s += when([m], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-moment="${m}"`); });
  // the season as a ring, with three marks on it
  const CX = 330; const CY = 452; const R = 168;
  s += circle(c, CX, CY, R, { fill: 'none', stroke: EDGE, sw: 5 });
  s += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-spin 48s linear infinite"><circle cx="${r1(c.X(CX))}" cy="${CY}" r="${R + 24}" fill="none" stroke="${MIST}" stroke-width="2" stroke-dasharray="4 16"/></g>`;
  s += mid(c, CX, CY + 10, t.season, 14, { fill: C.fg55 });
  const POS = { rentree: [CX, CY - R], jour: [CX + R * 0.866, CY + R * 0.5], passation: [CX - R * 0.866, CY + R * 0.5] };
  const LAB = { rentree: [CX, CY - R - 50, 24], jour: [CX + 158, CY + R + 68, 19], passation: [CX - 148, CY + R + 68, 15] };
  MOMENTS.forEach((m, k) => {
    const [x, y] = POS[m]; const [lx, ly, lc] = LAB[m]; const col = MCOL[m]; const others = MOMENTS.filter((q) => q !== m);
    s += when(others, circle(c, x, y, 24, { fill: DEEP, stroke: MIST, sw: 3 }) + say(c, x, y + 10, fig(c, k + 1), { size: 28, anchor: 'middle', fill: MIST }) + mid(c, lx, ly, t.names[k], lc, { fill: C.fg70 }), ` data-mark="${m}" data-chosen="0"`);
    s += when([m], `<g class="${P}-mv" style="animation:${P}-halo 2.2s ease-in-out infinite">${circle(c, x, y, 38, { fill: 'none', stroke: col, sw: 3 })}</g>` + circle(c, x, y, 26, { fill: col }) + say(c, x, y + 10, fig(c, k + 1), { size: 28, anchor: 'middle', fill: DEEP, weight: 500 }) + mid(c, lx, ly, t.names[k], lc, { fill: col, weight: 500 }), ` data-mark="${m}" data-chosen="1"`);
  });
  // the scene of the chosen moment
  s += rect(c, 640, 214, 480, 500, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  MOMENTS.forEach((m, k) => { s += when([m], rect(c, 640, 214, 12, 500, { fill: MCOL[m], stroke: 'none', r: 6 }) + one(c, 672, 262, t.when[k], 30, { fill: MCOL[m], weight: 500 })); });
  // a. start of the season: four member cards and the state of their dues
  let a = '';
  const RC = [MINT, SKY, AMBER, CORAL];
  t.roll.forEach((word, q) => {
    const y = 286 + q * 104; const col = RC[q];
    a += rect(c, 672, y, 424, 86, { fill: DEEP, stroke: col, sw: 2, r: 12, dash: q === 2 ? '10 7' : '' }) + circle(c, 714, y + 34, 15, { fill: 'none', stroke: MIST, sw: 3 }) + seg(c, 696, y + 66, 732, y + 66, MIST, 3) + one(c, 754, y + 53, word, 19, { fill: col, weight: 500 });
    if (q === 0) a += circle(c, 1056, y + 43, 17, { fill: MINT }) + tick(c, 1056, y + 43, DEEP, 4, 0.9);
    if (q === 1) a += rect(c, 1034, y + 28, 44, 30, { fill: 'none', stroke: SKY, sw: 3, r: 4 }) + path(c, [[1034, y + 30], [1056, y + 46], [1078, y + 30]], SKY, 3);
    if (q === 2) a += `<g class="${P}-mv" style="animation:${P}-beat 1.8s ease-in-out infinite">${circle(c, 1056, y + 43, 15, { fill: 'none', stroke: AMBER, sw: 4 })}${circle(c, 1056, y + 43, 5, { fill: AMBER })}</g>`;
    if (q === 3) a += `<g class="${P}-mv" style="animation:${P}-beat 1.4s ease-in-out infinite">${circle(c, 1056, y + 43, 17, { fill: CORAL })}${seg(c, 1056, y + 34, 1056, y + 45, DEEP, 4)}${circle(c, 1056, y + 53, 2.5, { fill: DEEP })}</g>`;
  });
  s += when(['rentree'], a, ' data-scene="start-of-the-season"');
  // b. the day of an event: twelve places, a door, a waiting list
  let b = '';
  for (let q = 0; q < 12; q += 1) {
    const x = 672 + (q % 4) * 82; const y = 286 + Math.floor(q / 4) * 82; const here = q < 8;
    if (here) b += rect(c, x, y, 70, 70, { fill: tint(MINT, 0.22), stroke: MINT, sw: 3, r: 10 }) + tick(c, x + 35, y + 36, MINT, 5, 1.1);
    else b += `<g class="${P}-mv" style="animation:${P}-beat ${(1.6 + (q % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${rect(c, x, y, 70, 70, { fill: tint(AMBER, 0.08), stroke: AMBER, sw: 3, r: 10 })}${circle(c, x + 35, y + 35, 8, { fill: AMBER })}</g>`;
  }
  [0, 1].forEach((q) => { b += rect(c, 1024, 286 + q * 82, 70, 70, { fill: 'none', stroke: VIOLET, sw: 3, r: 10, dash: '8 7' }) + seg(c, 1047, 321 + q * 82, 1071, 321 + q * 82, VIOLET, 4); });
  b += seg(c, 1010, 286, 1010, 520, EDGE, 2, ' stroke-dasharray="4 8"');
  const DC = [MINT, AMBER, VIOLET];
  t.day.forEach((word, q) => {
    const y = 566 + q * 46;
    b += (q === 0 ? circle(c, 688, y - 9, 12, { fill: MINT }) + tick(c, 688, y - 9, DEEP, 3, 0.6) : q === 1 ? circle(c, 688, y - 9, 8, { fill: AMBER }) : rect(c, 677, y - 20, 22, 22, { fill: 'none', stroke: VIOLET, sw: 3, r: 4, dash: '5 4' }));
    b += one(c, 714, y, word, 28, { fill: DC[q] });
  });
  s += when(['jour'], b, ' data-scene="the-day-of-an-event" data-places="12" data-present-ticked-at-the-door="8" data-registered-not-yet-arrived="4" data-on-the-waiting-list="2"');
  // c. the hand-over: a key passes from the outgoing committee to the new one; what stays in the association's name
  let h = '';
  h += rect(c, 672, 284, 424, 60, { fill: 'none', stroke: MIST, sw: 2, r: 12, dash: '8 8' }) + one(c, 694, 324, t.hand[0], 28, { fill: C.fg70 });
  h += `<g class="${P}-mv" style="animation:${P}-drop 2.4s ease-in-out infinite">${circle(c, 884, 362, 9, { fill: 'none', stroke: AMBER, sw: 4 })}${seg(c, 884, 371, 884, 396, AMBER, 4)}${seg(c, 884, 384, 894, 384, AMBER, 4)}${seg(c, 884, 394, 894, 394, AMBER, 4)}</g>`;
  h += rect(c, 672, 410, 424, 60, { fill: tint(VIOLET, 0.14), stroke: VIOLET, sw: 3, r: 12 }) + one(c, 694, 450, t.hand[1], 28, { fill: C.fg, weight: 500 });
  h += rect(c, 672, 490, 424, 206, { fill: DEEP, stroke: VIOLET, sw: 2, r: 12 }) + one(c, 694, 532, t.hand[2], 28, { fill: VIOLET, weight: 500 });
  t.kept.forEach((word, q) => {
    const x = 684 + (q % 2) * 204; const y = 554 + Math.floor(q / 2) * 66;
    h += rect(c, x, y, 196, 54, { fill: PANEL, stroke: EDGE, sw: 2, r: 10 }) + tick(c, x + 24, y + 28, MINT, 4, 0.8) + one(c, x + 46, y + 37, word, 10, { fill: C.fg });
  });
  s += when(['passation'], h, ' data-scene="the-hand-over" data-accounts-in-the-name-of="the-association"');
  // what the software does, and what is lost without it
  const panel = (y, col, label, rows, attr) => {
    let g = rect(c, 80, y, 1040, 212, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, y, 12, 212, { fill: col, stroke: 'none', r: 6 }) + put(c, 112, y + 48, label, 980, 28, 1, 0, { fill: col, weight: 500 });
    MOMENTS.forEach((m, k) => {
      g += when([m], rows[k].map((row, q) => circle(c, 122, y + 86 + q * 40, 5, { fill: col }) + put(c, 144, y + 96 + q * 40, row, 950, 28, 1, 0, { fill: C.fg })).join(''), ` data-moment="${m}" ${attr}`);
    });
    return g;
  };
  s += panel(736, MINT, t.doLabel, t.does, 'data-what-the-software-does="1"') + panel(964, CORAL, t.lostLabel, t.lost, 'data-what-is-lost-without-it="1"');
  s += foot(c, t, 1238);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function ecranControls(locale) {
  const t = words(locale).ecran;
  return { type: 'toggles', label: t.label, options: PAGES.map((value, i) => ({ value, label: t.options[i], on: P_ON.includes(value) })),
    readout: (st) => { const idx = PAGES.map((_, i) => i); return t.say(idx.filter((i) => st[PAGES[i]]), idx.filter((i) => !st[PAGES[i]]), t); } };
}
export function registreControls(locale) {
  const t = words(locale).registre; const d = drawn(locale).registre;
  return { type: 'range', label: t.label, min: R_MIN, max: R_MAX, step: R_STEP, default: R_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = roll(v); return t.say(v, k, d.sheet[ROLLS.indexOf(v)], d.fit(k.easy)); } };
}
export function momentsControls(locale) {
  const t = words(locale).moments; const d = drawn(locale).moments;
  return { type: 'choice', label: t.label, default: M_DEF, options: MOMENTS.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say(MOMENTS.indexOf(m), d) };
}
