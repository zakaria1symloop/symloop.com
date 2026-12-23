// Bespoke animated figures for the 2027 post "Logiciel notaire en Algérie" (software for a notarial office: the file
// at the centre, the parties entered once, the list of documents per type of file, the deed drafted from the office's
// own templates with the file's data, the signing appointment, the steps after signing, the sums per file, archives).
//  coverArt():  the cover; a cardboard folder with a page of the deed being signed, a checklist that ticks itself,
//               and three steps of what the software keeps.
//  parcours():  reader-driven choice (data-choice): four stages of one file (opened, documents gathered, signed, steps
//               after signing done). A row of four desks (front desk, clerk, notary's office, follow-up); the folder
//               lies on the desk of the stage, a trail shows the way travelled. Two lists below: the documents of the
//               office's list = GOT[stage], and the deed and what follows = ACTE[stage] (the steps after signing are
//               numbered, never named). At the bottom, what the client can be told at that stage.
//  projet():    reader-driven toggles (data-t-*): six items the draft deed takes from the file (parties, property,
//               amounts in units, dates, template clauses, annexes). The file's card on one side, a page of the draft
//               on the other; an item that is on fills its block through an arrow; an item that is off has a cut link
//               and its block is highlighted as the risk of a leftover from last month's deed. Three items are on at
//               the start, so the figure reads untouched.
//  etagere():   reader-driven range (data-v, 20 to 160, step 20): the open files of the office, drawn as upright
//               folders on four shelves, twenty per block. Per block, 3 folders wait for a document and 1 has a step
//               whose date set by the office has passed = SPLIT, an assumption of the drawing. Three badges = counts(v).
//               A head with a bubble of four slots: one person's memory follows up to MEMORY files, then overflows.
// Nothing here is a measurement or a rule: no price, no currency, no amount, no deadline, no named formality, register,
// authority or law. Coordinates are logical and mirrored for Arabic; shapes are drawn around the mirrored point, never
// flipped as a block. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './notaire-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#15131A';
const DEEP = '#0B0A0F';
const EDGE = '#48424F';
const MIST = '#CBC3D6';
const PAPER = '#F4EEE2';
const CARD = '#D9A55B';
const TEAL = '#4FD1C5';
const GOLD = '#F2C14E';
const ROSE = '#FF8A80';
const BLUE = '#8AB4F8';
const VIOLET = '#B39DDB';
const GREEN = '#8BDB9A';
const FAINT = 'rgba(255,255,255,.34)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const ell = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__ntOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__ntOver) globalThis.__ntOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// letters that take room on the line: direction marks and Arabic short-vowel signs take none
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__ntOver) globalThis.__ntOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__ntOver) globalThis.__ntOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const cross = (c, x, y, col, s = 9, w = 4) => seg(c, x - s, y - s, x + s, y + s, col, w) + seg(c, x - s, y + s, x + s, y - s, col, w);
// a small clock: a date has been set
const clock = (c, x, y, col, r = 13) => circle(c, x, y, r, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x, y, x, y - r * 0.6, col, 3) + seg(c, x, y, x + r * 0.5, y, col, 3);
// a cardboard folder lying flat: its tab and its body, drawn from the top-left corner
const folder = (c, x, y, w, h, col) => rect(c, x, y, w * 0.38, 12, { fill: col, stroke: 'none', r: 4 }) + rect(c, x, y + 8, w, h, { fill: col, stroke: 'none', r: 6 })
  + seg(c, x + 10, y + 8 + h * 0.55, x + w - 10, y + 8 + h * 0.55, tint(DEEP, 0.25), 2);
// a person behind a desk, seen from the front
const person = (c, x, y, col) => ell(c, x, y + 52, 36, 30, col) + circle(c, x, y, 21, { fill: col }) + circle(c, x - 7, y - 3, 2.6, { fill: DEEP }) + circle(c, x + 7, y - 3, 2.6, { fill: DEEP });
const desk = (c, x, y, col) => rect(c, x - 96, y, 192, 14, { fill: col, stroke: 'none', r: 4 }) + seg(c, x - 80, y + 14, x - 80, y + 62, col, 6) + seg(c, x + 80, y + 14, x + 80, y + 62, col, 6);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ntk'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the deed: a page coming out of a cardboard folder, a signature being written on it
  s += rect(c, 120, 392, 230, 168, { fill: PAPER, stroke: 'none', r: 6 });
  [420, 446, 472].forEach((y, q) => { s += seg(c, 144, y, 326 - q * 30, y, tint(DEEP, 0.35), 5); });
  s += `<path class="${P}-mv" d="M ${r1(c.X(150))} 520 q ${rtl ? -18 : 18} -24 ${rtl ? -36 : 36} 0 t ${rtl ? -36 : 36} 0 t ${rtl ? -36 : 36} 0 t ${rtl ? -30 : 30} -8" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" stroke-dasharray="200" style="animation:${P}-sign 3.4s ease-in-out infinite"/>`;
  s += rect(c, 80, 536, 118, 18, { fill: CARD, stroke: 'none', r: 5 }) + rect(c, 80, 548, 310, 96, { fill: CARD, stroke: 'none', r: 8 }) + seg(c, 96, 600, 374, 600, tint(DEEP, 0.25), 2);
  // the list of documents, ticking itself
  s += rect(c, 430, 404, 180, 240, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 });
  [0, 1, 2, 3].forEach((q) => {
    const y = 446 + q * 52;
    s += rect(c, 450, y - 16, 30, 30, { fill: 'none', stroke: MIST, sw: 2, r: 5 }) + seg(c, 496, y, 590 - (q % 2) * 22, y, tint(MIST, 0.5), 5);
    s += `<g class="${P}-mv" style="animation:${P}-tick 6s ease-in-out ${(q * 0.9).toFixed(1)}s infinite">${tick(c, 465, y - 2, TEAL, 4, 0.8)}</g>`;
  });
  // three steps of what the software keeps
  const KC = [GOLD, BLUE, TEAL];
  s += seg(c, 680, 440, 680, 596, EDGE, 3);
  t.chips.forEach((label, i) => {
    const y = 440 + i * 78;
    s += `<g class="${P}-mv" style="animation:${P}-in 6s ease-in-out ${(i * 0.6).toFixed(1)}s infinite">`
      + circle(c, 680, y, 16, { fill: KC[i] }) + rect(c, 712, y - 30, 408, 60, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 14 }) + one(c, 734, y + 10, label, 27, { fill: C.fg, weight: 500 }) + '</g>';
  });
  return s + `<style>@keyframes ${P}-sign{0%{stroke-dashoffset:200}55%,100%{stroke-dashoffset:0}}@keyframes ${P}-tick{0%,10%{opacity:0}20%,100%{opacity:1}}@keyframes ${P}-in{0%,8%{opacity:.35}18%,100%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. one file, four stages, four desks ──────────────────────────────────
export const STAGES = ['ouvert', 'pieces', 'signe', 'suites'];
const S_DEF = 'ouvert';
// the documents of the office's list that are in, per stage (indexes into the five drawn documents)
export const GOT = { ouvert: [0, 2], pieces: [0, 1, 2, 3, 4], signe: [0, 1, 2, 3, 4], suites: [0, 1, 2, 3, 4] };
// the deed and what follows, per stage: the draft read, the appointment, three numbered steps of the office
export const ACTE = {
  ouvert: ['wait', 'wait', 'wait', 'wait', 'wait'],
  pieces: ['done', 'set', 'wait', 'wait', 'wait'],
  signe: ['done', 'done', 'set', 'set', 'set'],
  suites: ['done', 'done', 'done', 'done', 'done'],
};
const SCOL = { ouvert: BLUE, pieces: GOLD, signe: VIOLET, suites: TEAL };

export function parcours(t, rtl, v0 = S_DEF) {
  const c = ctx(rtl); const P = 'ntp'; const css = []; const H = 1290;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-beat{0%,100%{opacity:.3}50%{opacity:1}}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}`);
  STAGES.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (vs, inner, extra = '') => `<g class="${P}-f ${P}-hid ${vs.map((v) => `${P}-v-${v}`).join(' ')}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  const beat = (inner, d = 1.8) => `<g class="${P}-mv" style="animation:${P}-beat ${d}s ease-in-out infinite">${inner}</g>`;
  STAGES.forEach((v, k) => { s += when([v], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-stage="${v}"`); });
  // the row of desks
  const DX = [210, 470, 730, 990]; const SY = 206;
  s += rect(c, 80, SY, 1040, 290, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + seg(c, 100, 432, 1100, 432, EDGE, 3);
  DX.forEach((x, q) => { s += person(c, x, 284, tint(MIST, 0.55)) + desk(c, x, 356, MIST) + mid(c, x, 474, t.desks[q], 17, { fill: C.fg70 }); });
  STAGES.forEach((v, k) => {
    const col = SCOL[v]; let g = '';
    // the way travelled, then the folder on the desk of this stage
    if (k > 0) g += `<g class="${P}-mv" style="animation:${P}-run 1.2s linear infinite">${seg(c, DX[0], 432, DX[k], 432, col, 5, ' stroke-dasharray="12 8"')}</g>`;
    for (let q = 0; q <= k; q += 1) g += circle(c, DX[q], 432, q === k ? 11 : 8, { fill: col });
    g += `<g class="${P}-mv" style="animation:${P}-bob 2.2s ease-in-out infinite">${folder(c, DX[k] - 52, 314, 104, 34, CARD)}${circle(c, DX[k] + 40, 314, 13, { fill: col })}</g>`;
    g += beat(circle(c, DX[k], 284, 30, { fill: 'none', stroke: col, sw: 3 }));
    s += when([v], g, ` data-folder-at="${['front-desk', 'clerk', 'notary-office', 'follow-up'][k]}"`);
  });
  // two lists: the documents of the office's list, and the deed with what follows
  const LY = 524; const RP = 56; const PW = 510;
  const box = (x, y, st, col) => {
    if (st === 'got' || st === 'done') return rect(c, x, y - 24, 30, 30, { fill: col, stroke: 'none', r: 6 }) + tick(c, x + 15, y - 10, DEEP, 4, 0.7);
    if (st === 'miss') return beat(rect(c, x, y - 24, 30, 30, { fill: 'none', stroke: ROSE, sw: 3, r: 6 }) + cross(c, x + 15, y - 9, ROSE, 6, 3), 1.4);
    if (st === 'set') return clock(c, x + 15, y - 9, GOLD, 14);
    return rect(c, x, y - 24, 30, 30, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '4 4' });
  };
  const SC = { got: TEAL, done: TEAL, miss: ROSE, set: GOLD, wait: FAINT };
  [[80, t.piecesTitle, t.pieces], [610, t.acteTitle, t.acte]].forEach(([x, title, rows], side) => {
    s += rect(c, x, LY, PW, 74 + rows.length * RP, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + one(c, x + 24, LY + 46, title, 30, { fill: side ? VIOLET : BLUE, weight: 500 });
    rows.forEach((label, i) => { s += one(c, x + 72, LY + 104 + i * RP, label, 20, { fill: C.fg }); });
    STAGES.forEach((v) => {
      let g = '';
      rows.forEach((_, i) => {
        const st = side ? ACTE[v][i] : (GOT[v].includes(i) ? 'got' : 'miss');
        g += box(x + 24, LY + 104 + i * RP, st, SC[st]) + say(c, x + PW - 20, LY + 104 + i * RP, t.st[st], { size: 28, anchor: 'end', fill: SC[st] });
      });
      s += when([v], g, ` data-list="${side ? 'deed-and-what-follows' : 'documents'}" data-done="${side ? ACTE[v].filter((a) => a === 'done').length : GOT[v].length}"`);
    });
  });
  // what the client can be told
  const TY = LY + 74 + 5 * RP + 30;
  s += rect(c, 80, TY, 1040, 230, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 230, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.clientLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  STAGES.forEach((v, k) => {
    const g = rect(c, 112, TY + 78, 976, 124, { fill: tint(SCOL[v], 0.1), stroke: SCOL[v], sw: 2, r: 18 }) + poly(c, [[136, TY + 202], [160, TY + 202], [136, TY + 222]], { fill: SCOL[v] })
      + put(c, 136, TY + 128, t.client[k], 930, 30, 2, 44, { fill: C.fg });
    s += when([v], g, ` data-client-message="${v}"`);
  });
  s += foot(c, t, TY + 230 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the draft deed, filled from the file ───────────────────────────────
export const ITEMS = ['parties', 'bien', 'montants', 'dates', 'clauses', 'annexes'];
export const I_ON = ['parties', 'bien', 'dates'];
const ICOL = { parties: BLUE, bien: GOLD, montants: TEAL, dates: VIOLET, clauses: GREEN, annexes: MIST };

export function projet(t, rtl, on0 = I_ON) {
  const c = ctx(rtl); const P = 'ntr'; const css = []; const H = 1500;
  const st0 = Object.fromEntries(ITEMS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  const allOn = ITEMS.map((k) => `[data-t-${k}]`).join('');
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}div${allOn}>svg .${P}-all{opacity:1}div${allOn}>svg .${P}-notall{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-30}}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.35}}@keyframes ${P}-fill{0%{stroke-dashoffset:420}40%,100%{stroke-dashoffset:0}}`);
  ITEMS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-item="${k}" data-from-the-file="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-item="${k}" data-from-the-file="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  const every = ITEMS.every((k) => st0[k]);
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the file's card
  const CY = 212; const CH = 650; const BY = (i) => CY + 140 + i * 92;
  s += rect(c, 80, CY, 340, CH, { fill: PANEL, stroke: CARD, sw: 3, r: 14 }) + folder(c, 104, CY + 24, 58, 22, CARD) + one(c, 180, CY + 58, t.card, 14, { fill: C.fg, weight: 500 });
  ITEMS.forEach((k, i) => { s += circle(c, 112, BY(i) - 9, 11, { fill: ICOL[k] }) + one(c, 136, BY(i), t.items[i], 18, { fill: C.fg70 }); });
  // the page of the draft, with its folded corner
  const PX = 500; const PW = 620;
  s += poly(c, [[PX, CY], [PX + PW - 44, CY], [PX + PW, CY + 44], [PX + PW, CY + CH], [PX, CY + CH]], { fill: tint(PAPER, 0.06), stroke: PAPER, sw: 3 })
    + poly(c, [[PX + PW - 44, CY], [PX + PW - 44, CY + 44], [PX + PW, CY + 44]], { fill: tint(PAPER, 0.25), stroke: PAPER, sw: 2 })
    + one(c, PX + 28, CY + 58, t.page, 38, { fill: C.fg, weight: 500 }) + seg(c, PX + 28, CY + 78, PX + PW - 60, CY + 78, tint(PAPER, 0.3), 2);
  ITEMS.forEach((k, i) => {
    const col = ICOL[k]; const y = BY(i);
    s += one(c, PX + 28, y - 18, t.items[i], 20, { fill: FAINT, weight: 500 });
    // taken from the file: an arrow from the card, the block fills in
    s += on(k, `<g class="${P}-mv" style="animation:${P}-run 1.2s linear infinite">${seg(c, 424, y - 9, PX - 16, y - 9, col, 4, ' stroke-dasharray="9 7"')}</g>`
      + poly(c, [[PX - 18, y - 18], [PX - 4, y - 9], [PX - 18, y]], { fill: col })
      + rect(c, PX + 20, y - 52, PW - 40, 84, { fill: tint(col, 0.1), stroke: col, sw: 2, r: 10 }) + one(c, PX + 28, y - 18, t.items[i], 20, { fill: col, weight: 500 })
      + one(c, PX + 28, y + 20, t.filled[i], 30, { fill: C.fg }) + tick(c, PX + PW - 48, y + 8, col, 4, 0.8)
      + `<path class="${P}-mv" d="M ${r1(c.X(PX + 28))} ${y + 28} L ${r1(c.X(PX + 448))} ${y + 28}" stroke="${col}" stroke-width="3" stroke-dasharray="420" style="animation:${P}-fill 4s ease-out infinite"/>`);
    // retyped: a cut link, the block highlighted as a possible leftover from last month's deed
    const mx = (424 + PX) / 2;
    s += off(k, seg(c, 424, y - 9, PX - 6, y - 9, EDGE, 3, ' stroke-dasharray="3 9"') + circle(c, mx, y - 9, 15, { fill: DEEP, stroke: ROSE, sw: 3 }) + cross(c, mx, y - 9, ROSE, 6, 3)
      + `<g class="${P}-mv" style="animation:${P}-blink 1.6s ease-in-out infinite">${rect(c, PX + 20, y - 52, PW - 40, 84, { fill: tint(ROSE, 0.16), stroke: ROSE, sw: 2, r: 10, dash: '8 6' })}</g>`
      + one(c, PX + 28, y - 18, t.items[i], 20, { fill: ROSE, weight: 500 }) + one(c, PX + 28, y + 20, t.leftover[i], 34, { fill: ROSE }));
  });
  // what comes from the file, and what is retyped
  const TY = CY + CH + 36; const TH = 470;
  s += rect(c, 80, TY, 1040, TH, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, TH, { fill: CARD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.panel, 980, 28, 1, 0, { fill: CARD, weight: 500 });
  ITEMS.forEach((k, i) => {
    const y = TY + 110 + i * 54;
    s += on(k, circle(c, 128, y - 9, 14, { fill: ICOL[k] }) + tick(c, 128, y - 9, DEEP, 3, 0.6) + put(c, 160, y, t.once[i], 950, 28, 1, 0, { fill: C.fg }));
    s += off(k, circle(c, 128, y - 9, 14, { fill: 'none', stroke: ROSE, sw: 3 }) + seg(c, 121, y - 9, 135, y - 9, ROSE, 3) + put(c, 160, y, t.twice[i], 950, 28, 1, 0, { fill: ROSE }));
  });
  const ly = TY + 110 + 6 * 54 + 14;
  s += `<g class="${P}-f ${P}-hid ${P}-all" data-everything-from-the-file="1" opacity="${every ? 1 : 0}">${put(c, 112, ly, t.allOn, 980, 28, 1, 0, { fill: TEAL, weight: 500 })}</g>`;
  s += `<g class="${P}-f ${P}-sh ${P}-notall" data-everything-from-the-file="0" opacity="${every ? 0 : 1}">${put(c, 112, ly, t.notAll, 980, 28, 1, 0, { fill: C.fg70 })}</g>`;
  s += foot(c, t, TY + TH + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the open files, folder by folder ───────────────────────────────────
export const F_MIN = 20;
export const F_MAX = 160;
export const F_STEP = 20;
const F_DEF = 60;
export const SIZES = Array.from({ length: (F_MAX - F_MIN) / F_STEP + 1 }, (_, q) => F_MIN + q * F_STEP);
export const PER_BLOCK = 20; // folders drawn in one block (half a shelf)
export const MEMORY = 40; // constructed: up to this many open files, one person's memory still follows them
// constructed: per block of twenty open files, 3 wait for a document and 1 has a step whose date, set by the office, has
// passed (an assumption of the drawing, not a measurement, not a normal value and not a target)
export const SPLIT = { missing: 3, passed: 1 };
export const counts = (v) => { const k = v / PER_BLOCK; return { blocks: k, missing: SPLIT.missing * k, passed: SPLIT.passed * k, clean: (PER_BLOCK - SPLIT.missing - SPLIT.passed) * k, easy: v <= MEMORY }; };
// where the marked folders sit in a block (they move from block to block so the shelves do not look ruled)
export const marksOf = (b) => {
  const taken = []; let p = (3 + b * 7) % PER_BLOCK;
  [0, 1, 2, 3].forEach((q) => { p = (p + [0, 7, 5, 4][q] + b) % PER_BLOCK; while (taken.includes(p)) p = (p + 1) % PER_BLOCK; taken.push(p); });
  return taken; // the first three wait for a document, the last one has a passed date
};

export function etagere(t, rtl, v0 = F_DEF) {
  const c = ctx(rtl); const P = 'nte'; const H = 1440;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.25}}@keyframes ${P}-pulse{0%,100%{opacity:.45}50%{opacity:1}}@keyframes ${P}-tilt{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes ${P}-fall{0%{transform:translateY(-6px)}50%{transform:translateY(6px)}100%{transform:translateY(-6px)}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = counts(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-open-files="${v}" data-waiting-for-a-document="${k.missing}" data-step-date-passed="${k.passed}" data-up-to-date="${k.clean}" data-split-is-an-assumption-of-the-drawing="1"`); });
  // the marks, named once
  s += rect(c, 80, 204, 22, 30, { fill: tint(MIST, 0.12), stroke: MIST, sw: 1.5, r: 3 }) + rect(c, 84, 196, 14, 12, { fill: GOLD, stroke: 'none', r: 2 }) + one(c, 116, 230, t.legend[0], 17, { fill: GOLD });
  s += rect(c, 440, 204, 22, 30, { fill: tint(MIST, 0.12), stroke: MIST, sw: 1.5, r: 3 }) + rect(c, 440, 214, 22, 10, { fill: ROSE, stroke: 'none', r: 2 }) + one(c, 476, 230, t.legend[1], 15, { fill: ROSE });
  s += rect(c, 760, 204, 22, 30, { fill: tint(MIST, 0.12), stroke: MIST, sw: 1.5, r: 3 }) + one(c, 796, 230, t.legend[2], 15, { fill: MIST });
  // four shelves of upright folders, forty a shelf, twenty a block
  const X0 = 84; const PX = 26; const FW = 20; const FH = 96; const SH0 = 280; const SP = 136;
  const spineAt = (b, j) => [X0 + ((b % 2) * PER_BLOCK + j) * PX, SH0 + Math.floor(b / 2) * SP];
  const outline = (x, y) => { const X = c.rtl ? 1200 - x - FW : x; return `M ${X} ${y} h ${FW} v ${FH} h ${-FW} Z `; };
  [0, 1, 2, 3].forEach((q) => { s += rect(c, 80, SH0 + q * SP + FH, 1040, 10, { fill: tint(CARD, 0.55), stroke: 'none', r: 3 }); });
  const nb = F_MAX / PER_BLOCK;
  for (let b = 0; b < nb; b += 1) {
    const marks = marksOf(b); let plain = ''; let empty = ''; let lines = ''; let marked = '';
    for (let j = 0; j < PER_BLOCK; j += 1) {
      const [x, y] = spineAt(b, j);
      empty += outline(x, y);
      plain += outline(x, y);
      lines += `M ${r1(c.X(x + 5))} ${y + 18} L ${r1(c.X(x + 15))} ${y + 18} `;
      const m = marks.indexOf(j);
      if (m < 0) continue;
      if (m < 3) marked += `<g class="${P}-mv" style="animation:${P}-blink ${(1.3 + ((b + m) % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${rect(c, x + 3, y - 14, 14, 16, { fill: GOLD, stroke: 'none', r: 2 })}</g>`;
      else marked += `<g class="${P}-mv" style="animation:${P}-pulse ${(1.5 + (b % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${rect(c, x, y + 40, FW, 16, { fill: ROSE, stroke: 'none', r: 2 })}</g>`;
    }
    s += at(SIZES.filter((v) => counts(v).blocks <= b), `<path d="${empty}" fill="none" stroke="${EDGE}" stroke-width="1.5" stroke-dasharray="4 5"/>`, ` data-block="${b + 1}" data-in-use="0"`);
    s += at(SIZES.filter((v) => counts(v).blocks > b), `<path d="${plain}" fill="${tint(MIST, 0.12)}" stroke="${MIST}" stroke-width="1.5"/><path d="${lines}" stroke="${tint(MIST, 0.6)}" stroke-width="3" stroke-linecap="round"/>${marked}`,
      ` data-block="${b + 1}" data-in-use="1" data-folders="${PER_BLOCK}" data-waiting-for-a-document="${SPLIT.missing}" data-step-date-passed="${SPLIT.passed}"`);
  }
  // three badges
  const CY = SH0 + 3 * SP + FH + 56;
  [['all', C.fg], ['missing', GOLD], ['passed', ROSE]].forEach(([k, col], j) => {
    const x = 190 + j * 250;
    s += circle(c, x, CY + 58, 58, { fill: tint(col === C.fg ? '#FFFFFF' : col, 0.08), stroke: col, sw: 3 });
    SIZES.forEach((v) => { const n = k === 'all' ? v : counts(v)[k]; s += at([v], say(c, x, CY + 74, fig(c, n), { size: 46, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x, CY + 156, t.kinds[j], 17, { fill: col });
  });
  // one person's memory: a head and a bubble of four slots
  const HX = 900; const BX = 960;
  s += circle(c, HX, CY + 74, 34, { fill: tint(MIST, 0.5) }) + ell(c, HX, CY + 122, 46, 20, tint(MIST, 0.5));
  s += circle(c, HX + 40, CY + 30, 6, { fill: MIST }) + circle(c, HX + 54, CY + 14, 9, { fill: MIST });
  s += rect(c, BX, CY - 40, 150, 96, { fill: DEEP, stroke: MIST, sw: 3, r: 22 });
  const slot = (q, col) => rect(c, BX + 16 + q * 31, CY - 22, 24, 60, { fill: col, stroke: 'none', r: 4 });
  SIZES.forEach((v) => {
    const k = counts(v); const full = Math.min(4, v / 10);
    let g = [0, 1, 2, 3].map((q) => slot(q, q < full ? (k.easy ? TEAL : ROSE) : tint(MIST, 0.15))).join('');
    if (!k.easy) {
      const spill = Math.min(4, (v - MEMORY) / 30 + 1);
      for (let q = 0; q < spill; q += 1) g += `<g class="${P}-mv" style="animation:${P}-fall ${(1.6 + q * 0.3).toFixed(1)}s ease-in-out infinite">${rect(c, BX + 20 + q * 30, CY + 70 + (q % 2) * 14, 22, 30, { fill: tint(ROSE, 0.7), stroke: 'none', r: 4 })}</g>`;
    }
    s += at([v], g, ` data-memory-holds="${k.easy ? 1 : 0}"`);
  });
  s += at(SIZES.filter((v) => counts(v).easy), mid(c, 1010, CY + 176, t.memory(true), 12, { fill: TEAL }));
  s += at(SIZES.filter((v) => !counts(v).easy), `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-tilt 2.4s ease-in-out infinite">${circle(c, 846, CY + 20, 16, { fill: ROSE })}${seg(c, 846, CY + 11, 846, CY + 23, DEEP, 4)}${circle(c, 846, CY + 30, 2.5, { fill: DEEP })}</g>` + mid(c, 1010, CY + 176, t.memory(false), 12, { fill: ROSE }));
  // what one person's memory still holds at that size
  const TY = CY + 214;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.memLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  SIZES.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.mems[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(SIZES.filter((v) => counts(v).easy), put(c, 112, TY + 204, t.fit(true), 980, 28, 1, 0, { fill: TEAL }));
  s += at(SIZES.filter((v) => !counts(v).easy), put(c, 112, TY + 204, t.fit(false), 980, 28, 1, 0, { fill: ROSE }));
  s += foot(c, t, TY + 236 + 60);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function parcoursControls(locale) {
  const t = words(locale).parcours; const d = drawn(locale).parcours;
  return { type: 'choice', label: t.label, default: S_DEF, options: STAGES.map((value, i) => ({ value, label: t.options[i] })), readout: (v) => t.say(STAGES.indexOf(v), d) };
}
export function projetControls(locale) {
  const t = words(locale).projet; const d = drawn(locale).projet;
  return { type: 'toggles', label: t.label, options: ITEMS.map((value, i) => ({ value, label: t.options[i], on: I_ON.includes(value) })),
    readout: (st) => { const idx = ITEMS.map((_, i) => i); return t.say(idx.filter((i) => st[ITEMS[i]]), idx.filter((i) => !st[ITEMS[i]]), d); } };
}
export function etagereControls(locale) {
  const t = words(locale).etagere; const d = drawn(locale).etagere;
  return { type: 'range', label: t.label, min: F_MIN, max: F_MAX, step: F_STEP, default: F_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = counts(v); return t.say(v, k, d.mems[SIZES.indexOf(v)], d.fit(k.easy)); } };
}
