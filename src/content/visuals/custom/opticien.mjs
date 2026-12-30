// Bespoke animated figures for the 2027 post "Logiciel opticien en Algérie" (what optician's software does and how
// it is built). One pair of glasses assembled along a bench, the frames of the shop piece by piece on their display
// racks, and what is entered once in the customer order and reused by three other documents.
//  coverArt():   the cover; a large pair of glasses with one lens fitted and one still to come, the bench with its
//                four stops under it, and the three statuses the whole shop sees.
//  etabli():     reader-driven choice (data-choice): four stages of one pair of glasses. A horizontal bench with four
//                work places; the pair sits at the place of the chosen stage and is drawn as it is at that stage
//                (frame set aside with its tag; lens blanks in their parcel; one lens fitted and one being edged;
//                finished, checked, with its case). Under the bench, three rows say what the customer, the workshop
//                and the till each see = t.views[stage]. Deposit and balance = PAY (constructed, plain units).
//  presentoir(): reader-driven range (data-v, 50 to 300, step 50): frames in the shop. One display rack per 50 frames,
//                one small pair drawn for 5 frames: on display on the shelves, in reserve in the drawer, set aside
//                (tagged), not sold for a long time (dimmed, blinking) = split(v). Four counters, and a panel that
//                says what a yearly count on paper still knows at that size, and whether a frame set aside is still
//                found from memory.
//  saisie():     reader-driven toggles (data-t-*): six pieces of information entered once in the customer order. Three
//                documents under it (the order to the lens supplier, the workshop sheet, the till and pick-up slip)
//                hold eight cells = DOCS. A cell whose information is on is filled from the customer order; one whose
//                information is off is dashed and "retyped by hand". Two lines give 8 - retyped(state) and
//                retyped(state). No prescription value is drawn anywhere.
// Every number is a constructed example in plain units with no currency; no correction value, no validity period and
// no rule of any authority is drawn. Coordinates are logical and mirrored for Arabic; glyphs are drawn around the
// mirrored point, never flipped. Animation is CSS only. A state only switches when the SVG sits inside the page
// wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './opticien-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11171D';
const DEEP = '#090D12';
const EDGE = '#3B4756';
const MIST = '#AEBACA';
const MINT = '#5FE0A8';
const AMBER = '#F5B94A';
const CORAL = '#FF8370';
const SKY = '#79B8FF';
const VIOLET = '#B7A1FF';
const TEAL = '#5CD6DE';
const PEACH = '#FFB37A';
const WOOD = '#6B5238';
const GHOST = 'rgba(255,255,255,.4)';

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__opOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__opOver) globalThis.__opOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// one centred line of at most `chars` characters (station names, counters): reported when longer
const mid = (c, x, y, str, chars, o = {}) => {
  if (String(str).replace(/[⁦⁩]/g, '').length > chars && globalThis.__opOver) globalThis.__opOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: MINT });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// a line of running dashes on a soft bed
const flow = (c, P, p, col, dur, w = 4) => `<path d="${pts(c, p)}" fill="none" stroke="${tint(col, 0.25)}" stroke-width="${w + 6}" stroke-linejoin="round" stroke-linecap="round"/><g class="${P}-mv" style="animation:${P}-run ${dur}s linear infinite"><path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="12 10" stroke-linejoin="round"/></g>`;
// a pair of glasses around a centre: two lenses, a bridge and the start of the temples. `fills` and `dash` are given
// for the lens on the reading-start side first, so a half-finished pair mirrors with the page.
const lensAt = (c, cx, w, i) => c.X(cx + (i ? 1 : -1) * (w * 0.06 + w * 0.2));
const specs = (c, cx, cy, w, o = {}) => {
  const { col = C.fg, sw = 4, fills = [], dash = [], cols = [] } = o;
  const lw = w * 0.4; const lh = w * 0.29; const gap = w * 0.12; const X = c.X(cx);
  let s = '';
  [0, 1].forEach((i) => {
    const LX = lensAt(c, cx, w, i);
    s += `<rect x="${r1(LX - lw / 2)}" y="${r1(cy - lh / 2)}" width="${r1(lw)}" height="${r1(lh)}" rx="${r1(lh * 0.42)}" fill="${fills[i] || 'none'}" stroke="${cols[i] || col}" stroke-width="${sw}"${dash[i] ? ' stroke-dasharray="8 7"' : ''}/>`;
  });
  s += `<path d="M ${r1(X - gap / 2)} ${r1(cy - lh * 0.12)} Q ${r1(X)} ${r1(cy - lh * 0.44)} ${r1(X + gap / 2)} ${r1(cy - lh * 0.12)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  [-1, 1].forEach((g) => { const ex = X + g * (gap / 2 + lw); s += `<line x1="${r1(ex)}" y1="${r1(cy - lh * 0.2)}" x2="${r1(ex + g * w * 0.07)}" y2="${r1(cy - lh * 0.36)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`; });
  return s;
};
// the paper tag that hangs from a frame set aside for a customer
const tag = (c, x, y, col) => seg(c, x, y - 34, x, y, col, 2) + rect(c, x - 22, y, 44, 28, { fill: col, stroke: 'none', r: 5 }) + circle(c, x, y + 8, 3.5, { fill: DEEP }) + seg(c, x - 12, y + 19, x + 12, y + 19, DEEP, 3);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'opc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: MINT }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the pair: one lens fitted, the other still to come
  s += specs(c, 300, 480, 400, { col: C.fg, sw: 7, fills: [tint(MINT, 0.3), 'none'], cols: [C.fg, C.fg] });
  s += `<g class="${P}-mv" style="animation:${P}-beat 2.6s ease-in-out infinite"><circle cx="${r1(lensAt(c, 300, 400, 1))}" cy="480" r="42" fill="${tint(SKY, 0.12)}" stroke="${SKY}" stroke-width="4" stroke-dasharray="9 8"/></g>`;
  s += tick(c, 196, 482, MINT, 7, 1.5);
  // the bench and its four stops
  s += rect(c, 80, 594, 440, 14, { fill: WOOD, stroke: 'none', r: 7 });
  [0, 1, 2, 3].forEach((i) => {
    const x = 122 + i * 119;
    if (i < 2) s += circle(c, x, 601, 15, { fill: MINT }) + tick(c, x, 601, DEEP, 4, 0.8);
    else if (i === 2) s += circle(c, x, 601, 15, { fill: VIOLET }) + `<g class="${P}-mv" style="animation:${P}-beat 2s ease-in-out infinite">${circle(c, x, 601, 24, { stroke: VIOLET, sw: 3 })}</g>`;
    else s += circle(c, x, 601, 13, { fill: DEEP, stroke: GHOST, sw: 3 });
  });
  // the three statuses the whole shop sees
  s += say(c, 1120, 400, t.here, { size: 28, fill: C.fg70, anchor: 'end' });
  const KC = [AMBER, VIOLET, MINT];
  t.chips.forEach((label, i) => {
    const y = 424 + i * 72;
    s += rect(c, 600, y, 520, 58, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 12 }) + rect(c, 600, y, 12, 58, { fill: KC[i], stroke: 'none', r: 6 }) + say(c, 636, y + 39, label, { size: 30, fill: C.fg, weight: 500 });
  });
  return s + `<style>@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. one pair of glasses, four stages, along the bench ──────────────────
export const STAGES = ['commande', 'verres', 'atelier', 'prete'];
const S_DEF = 'atelier';
const SCOL = { commande: SKY, verres: AMBER, atelier: VIOLET, prete: MINT };
const VCOL = [TEAL, VIOLET, PEACH]; // the customer, the workshop, the till
// constructed, plain units: the total of the order, the deposit paid when ordering, the balance due at pick-up
export const PAY = { total: 100, deposit: 40, balance: 60 };
const SX = [210, 470, 730, 990];

export function etabli(t, rtl, m0 = S_DEF) {
  const c = ctx(rtl); const P = 'ope'; const css = []; const H = 1340;
  const BY = 610; const GY = 470; const GW = 200;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}@keyframes ${P}-bob{0%,100%{transform:translateY(-7px)}50%{transform:translateY(5px)}}@keyframes ${P}-spin{to{transform:rotate(360deg)}}`);
  STAGES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  STAGES.forEach((m, k) => { s += when([m], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: SCOL[m] }), ` data-stage="${m}" data-step="${k + 1}" data-order-total-units="${PAY.total}" data-deposit-paid-units="${PAY.deposit}" data-balance-due-at-pick-up-units="${PAY.balance}"`); });
  // the bench, its legs, and the four work places above it
  s += rect(c, 80, BY, 1040, 18, { fill: WOOD, stroke: 'none', r: 6 }) + rect(c, 112, BY + 18, 16, 30, { fill: WOOD, stroke: 'none', r: 3 }) + rect(c, 1072, BY + 18, 16, 30, { fill: WOOD, stroke: 'none', r: 3 });
  STAGES.forEach((m, i) => {
    const x = SX[i]; const col = SCOL[m]; const others = STAGES.filter((q) => q !== m);
    s += when(others, rect(c, x - 118, 330, 236, 256, { fill: 'none', stroke: EDGE, sw: 2, r: 18, dash: '9 8' }) + specs(c, x, GY + 6, 150, { col: EDGE, sw: 3, dash: [true, true] }), ` data-work-place="${i + 1}" data-the-pair-is-here="0"`);
    s += when([m], rect(c, x - 118, 330, 236, 256, { fill: tint(col, 0.08), stroke: col, sw: 3, r: 18 }) + mid(c, x, 306, t.caps[i], 18, { fill: col, weight: 500 }), ` data-work-place="${i + 1}" data-the-pair-is-here="1"`);
    // the stop on the bench: done, current, or still to come
    const done = STAGES.filter((q, k) => k > i); const todo = STAGES.filter((q, k) => k < i);
    s += when(todo, circle(c, x, BY + 9, 14, { fill: DEEP, stroke: GHOST, sw: 3 }) + mid(c, x, 690, t.stations[i], 18, { fill: GHOST }));
    s += when(done, circle(c, x, BY + 9, 17, { fill: MINT }) + tick(c, x, BY + 9, DEEP, 4, 0.9) + mid(c, x, 690, t.stations[i], 18, { fill: C.fg70 }));
    s += when([m], circle(c, x, BY + 9, 19, { fill: col }) + `<g class="${P}-mv" style="animation:${P}-beat 2s ease-in-out infinite">${circle(c, x, BY + 9, 29, { stroke: col, sw: 3 })}</g>` + mid(c, x, 690, t.stations[i], 18, { fill: col, weight: 500 }));
    if (i < 3) {
      s += when(STAGES.filter((q, k) => k > i), flow(c, P, [[x + 24, BY + 9], [SX[i + 1] - 24, BY + 9]], MINT, 1.4));
      s += when(STAGES.filter((q, k) => k <= i), seg(c, x + 24, BY + 9, SX[i + 1] - 24, BY + 9, GHOST, 3, ' stroke-dasharray="4 12"'));
    }
  });
  // the pair itself, as it is at each stage
  {
    // order taken: the frame alone, set aside, with its tag
    const x = SX[0];
    s += when(['commande'], specs(c, x, GY, GW, { col: C.fg, sw: 5 }) + tag(c, x + 74, GY + 60, AMBER)
      + `<g class="${P}-mv" style="animation:${P}-beat 2.4s ease-in-out infinite">${rect(c, x - 74, 372, 148, 44, { fill: 'none', stroke: SKY, sw: 3, r: 8, dash: '8 7' })}${seg(c, x - 54, 388, x + 20, 388, SKY, 4)}${seg(c, x - 54, 402, x + 54, 402, SKY, 4)}</g>`, ' data-frame="set-aside" data-lenses="not-ordered"');
  }
  {
    // lenses ordered: the frame waits, two round blanks travel in their parcel
    const x = SX[1];
    s += when(['verres'], specs(c, x, GY + 30, GW, { col: C.fg, sw: 5 }) + tag(c, x + 74, GY + 84, AMBER)
      + `<g class="${P}-mv" style="animation:${P}-bob 3s ease-in-out infinite">${rect(c, x - 92, 346, 184, 82, { fill: tint(AMBER, 0.1), stroke: AMBER, sw: 3, r: 12, dash: '10 8' })}${circle(c, x - 42, 387, 28, { fill: tint(SKY, 0.2), stroke: SKY, sw: 4 })}${circle(c, x + 42, 387, 28, { fill: tint(SKY, 0.2), stroke: SKY, sw: 4 })}</g>`, ' data-frame="set-aside" data-lenses="ordered-from-the-supplier"');
  }
  {
    // in the workshop: one lens fitted, the other is a round blank with the shape to cut drawn on it
    const x = SX[2]; const LX = lensAt(c, x, GW, 1); const lw = GW * 0.4; const lh = GW * 0.29;
    s += when(['atelier'], specs(c, x, GY + 30, GW, { col: C.fg, sw: 5, fills: [tint(MINT, 0.32), 'none'], dash: [false, true] })
      + `<circle cx="${r1(LX)}" cy="388" r="44" fill="${tint(SKY, 0.16)}" stroke="${SKY}" stroke-width="4"/>`
      + `<rect x="${r1(LX - lw / 2)}" y="${r1(388 - lh / 2)}" width="${r1(lw)}" height="${r1(lh)}" rx="${r1(lh * 0.42)}" fill="none" stroke="${VIOLET}" stroke-width="3" stroke-dasharray="7 6"/>`
      + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-spin 5s linear infinite"><circle cx="${r1(LX)}" cy="388" r="54" fill="none" stroke="${VIOLET}" stroke-width="4" stroke-dasharray="14 20"/></g>`
      + tick(c, x - 52, GY + 32, MINT, 5, 0.9), ' data-frame="in-the-workshop" data-lenses="received" data-lens-fitted="1" data-lens-being-edged="1"');
  }
  {
    // ready: both lenses fitted, checked, with its case
    const x = SX[3];
    s += when(['prete'], specs(c, x, GY - 20, GW, { col: MINT, sw: 5, fills: [tint(MINT, 0.32), tint(MINT, 0.32)] })
      + circle(c, x, 380, 22, { fill: MINT }) + tick(c, x, 380, DEEP, 5)
      + `<g class="${P}-mv" style="animation:${P}-beat 2.2s ease-in-out infinite">${seg(c, x + 84, 372, x + 84, 396, C.fg, 4)}${seg(c, x + 72, 384, x + 96, 384, C.fg, 4)}${seg(c, x - 90, 366, x - 90, 382, C.fg, 3)}${seg(c, x - 98, 374, x - 82, 374, C.fg, 3)}</g>`
      + rect(c, x - 84, 516, 168, 48, { fill: PANEL, stroke: MIST, sw: 3, r: 24 }) + seg(c, x - 60, 540, x + 60, 540, MIST, 3), ' data-frame="mounted" data-lenses="fitted" data-quality-check="done" data-customer-told="1"');
  }
  // what each of the three sees at this stage
  const VY = 724;
  t.viewLabels.forEach((label, j) => {
    const y = VY + j * 164;
    s += rect(c, 80, y, 1040, 150, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, y, 12, 150, { fill: VCOL[j], stroke: 'none', r: 6 }) + put(c, 112, y + 46, label, 980, 28, 1, 0, { fill: VCOL[j], weight: 500 });
    STAGES.forEach((m) => { s += when([m], put(c, 112, y + 90, t.views[m][j], 980, 28, 2, 38, { fill: C.fg }), ` data-stage="${m}" data-seen-by="${['customer', 'workshop', 'till'][j]}"`); });
  });
  s += foot(c, t, VY + 2 * 164 + 150 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. the frames of the shop, piece by piece ─────────────────────────────
export const V_MIN = 50;
export const V_MAX = 300;
export const V_STEP = 50;
const V_DEF = 150;
export const SIZES = Array.from({ length: (V_MAX - V_MIN) / V_STEP + 1 }, (_, q) => V_MIN + q * V_STEP);
export const PER_RACK = 50; // constructed: frames held by one display rack
export const PER_GLYPH = 5; // one small pair drawn for five frames
export const MEMO = 100; // constructed: up to this many frames, a frame set aside is still found from memory
// constructed split, the same at every size: out of 10 frames, 6 on display, 2 in reserve, 1 set aside, 1 not sold
// for a long time
export const split = (v) => ({ racks: v / PER_RACK, expo: (v * 6) / 10, reserve: (v * 2) / 10, cote: v / 10, dormant: v / 10, memo: v <= MEMO });
const KINDS = ['expo', 'reserve', 'cote', 'dormant'];
const KCOL = { expo: MINT, reserve: SKY, cote: AMBER, dormant: CORAL };

export function presentoir(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'opp'; const H = 1244;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:.9}50%{opacity:.25}}@keyframes ${P}-sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = split(v); s += at([v], put(c, 80, 178, t.lead(v, k), 1040, 28, 1, 0, { fill: C.fg }), ` data-frames-in-the-shop="${v}" data-on-display="${k.expo}" data-in-reserve="${k.reserve}" data-set-aside-for-a-customer="${k.cote}" data-not-sold-for-a-long-time="${k.dormant}" data-a-frame-set-aside-is-found-from-memory="${k.memo ? 1 : 0}"`); });
  // the display racks: one per 50 frames, ten small pairs each
  const RY = 214; const RH = 440; const RW = 160;
  for (let i = 0; i < V_MAX / PER_RACK; i += 1) {
    const x = 80 + i * 176;
    s += at(SIZES.filter((v) => split(v).racks <= i), rect(c, x, RY, RW, RH, { fill: 'none', stroke: EDGE, sw: 2, r: 12, dash: '9 9' }), ` data-rack="${i + 1}" data-present="0"`);
    let g = rect(c, x, RY, RW, RH, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 });
    // six on display, on three shelves
    for (let r = 0; r < 3; r += 1) {
      const y = 262 + r * 70;
      g += specs(c, x + 44, y, 60, { col: MINT, sw: 3, fills: [tint(MINT, 0.18), tint(MINT, 0.18)] }) + specs(c, x + 116, y, 60, { col: MINT, sw: 3, fills: [tint(MINT, 0.18), tint(MINT, 0.18)] });
      g += seg(c, x + 10, y + 30, x + RW - 10, y + 30, EDGE, 3);
    }
    // the drawer: two in reserve, one set aside with its tag, one not sold for a long time
    g += rect(c, x + 8, 452, RW - 16, RH - 246, { fill: DEEP, stroke: EDGE, sw: 2, r: 8 }) + seg(c, x + 62, 464, x + 98, 464, EDGE, 5);
    g += specs(c, x + 44, 506, 60, { col: SKY, sw: 3 }) + specs(c, x + 116, 506, 60, { col: SKY, sw: 3 });
    g += specs(c, x + 44, 580, 60, { col: AMBER, sw: 3, fills: [tint(AMBER, 0.25), tint(AMBER, 0.25)] });
    g += `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:top center;animation:${P}-sway ${(3 + (i % 3) * 0.5).toFixed(1)}s ease-in-out infinite">${seg(c, x + 44, 590, x + 44, 606, AMBER, 2)}${rect(c, x + 32, 606, 24, 18, { fill: AMBER, stroke: 'none', r: 3 })}</g>`;
    g += `<g class="${P}-mv" style="animation:${P}-blink ${(2.6 + (i % 2) * 0.6).toFixed(1)}s ease-in-out infinite">${specs(c, x + 116, 580, 60, { col: CORAL, sw: 3, dash: [true, true] })}${seg(c, x + 100, 612, x + 132, 612, CORAL, 3, ' stroke-dasharray="3 6"')}</g>`;
    s += at(SIZES.filter((v) => split(v).racks > i), g, ` data-rack="${i + 1}" data-present="1" data-frames="${PER_RACK}"`);
  }
  // four counters
  const CY = 686;
  KINDS.forEach((kind, j) => {
    const x = 80 + j * 264; const col = KCOL[kind];
    SIZES.forEach((v) => { s += at([v], say(c, x, CY + 52, fig(c, split(v)[kind]), { size: 60, font: 'serif', fill: col })); });
    s += specs(c, x + 180, CY + 32, 60, { col, sw: 3, fills: kind === 'expo' || kind === 'cote' ? [tint(col, 0.2), tint(col, 0.2)] : [], dash: kind === 'dormant' ? [true, true] : [] });
    s += put(c, x, CY + 92, t.kinds[j][0], 250, 28, 1, 0, { fill: col }) + (t.kinds[j][1] ? put(c, x, CY + 126, t.kinds[j][1], 250, 28, 1, 0, { fill: C.fg70 }) : '');
  });
  // what a yearly count on paper still knows
  const TY = 848;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: MINT, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.sheetLabel, 980, 28, 1, 0, { fill: MINT, weight: 500 });
  SIZES.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.sheet[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(SIZES.filter((v) => split(v).memo), put(c, 112, TY + 204, t.memo(true), 980, 28, 1, 0, { fill: MINT }));
  s += at(SIZES.filter((v) => !split(v).memo), put(c, 112, TY + 204, t.memo(false), 980, 28, 1, 0, { fill: CORAL }));
  s += foot(c, t, TY + 236 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. entered once, reused everywhere ────────────────────────────────────
export const FIELDS = ['client', 'ordonnance', 'mesures', 'monture', 'verres', 'acompte'];
export const F_ON = ['client', 'monture', 'verres'];
const FCOL = { client: SKY, ordonnance: VIOLET, mesures: TEAL, monture: AMBER, verres: MINT, acompte: PEACH };
// the three documents that reuse the customer order, and the information each one needs
export const DOCS = [
  { key: 'fournisseur', cells: ['ordonnance', 'mesures', 'verres'] },
  { key: 'atelier', cells: ['client', 'monture', 'mesures'] },
  { key: 'caisse', cells: ['client', 'acompte'] },
];
export const CELLS = DOCS.reduce((n, d) => n + d.cells.length, 0);
// cells typed again by hand: one per place where an information that is off is needed
export const retyped = (st) => DOCS.reduce((n, d) => n + d.cells.filter((k) => !st[k]).length, 0);
const COMBOS = Array.from({ length: 2 ** FIELDS.length }, (_, b) => Object.fromEntries(FIELDS.map((k, q) => [k, !!(b & (1 << q))])));

export function saisie(t, rtl, on0 = F_ON) {
  const c = ctx(rtl); const P = 'ops'; const css = []; const H = 1326;
  const st0 = Object.fromEntries(FIELDS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-44}}@keyframes ${P}-beat{0%,100%{opacity:.4}50%{opacity:1}}`);
  FIELDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const sel = (cb) => `div${FIELDS.map((k) => (cb[k] ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  for (let n = 0; n <= CELLS; n += 1) { const list = COMBOS.filter((cb) => retyped(cb) === n); if (list.length) css.push(`${list.map((cb) => `${sel(cb)} .${P}-n${n}`).join(',')}{opacity:1}`); }
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-information="${k}" data-reused-from-the-customer-order="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-information="${k}" data-reused-from-the-customer-order="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the customer order: six pieces of information, entered once
  const OY = 214; const OH = 296;
  s += rect(c, 80, OY, 1040, OH, { fill: PANEL, stroke: EDGE, sw: 3, r: 18 }) + put(c, 104, OY + 46, t.order, 990, 28, 1, 0, { fill: MIST, weight: 500 });
  FIELDS.forEach((k, i) => {
    const x = 104 + (i % 3) * 340; const y = OY + 70 + Math.floor(i / 3) * 110; const col = FCOL[k];
    s += rect(c, x, y, 312, 96, { fill: tint(col, 0.1), stroke: col, sw: 2, r: 12 }) + rect(c, x, y, 10, 96, { fill: col, stroke: 'none', r: 5 });
    s += say(c, x + 26, y + 38, t.fields[i][0], { size: 28, fill: col, weight: 500 }) + put(c, x + 26, y + 76, t.fields[i][1], 280, 28, 1, 0, { fill: C.fg });
    s += on(k, circle(c, x + 280, y + 30, 15, { fill: col }) + tick(c, x + 280, y + 30, DEEP, 4, 0.8));
    s += off(k, `<g class="${P}-mv" style="animation:${P}-beat ${(2.2 + (i % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${circle(c, x + 280, y + 30, 15, { fill: 'none', stroke: CORAL, sw: 3 })}${seg(c, x + 272, y + 30, x + 288, y + 30, CORAL, 4)}</g>`);
  });
  // the trunk that carries the order down to the three documents
  const BX = 148; const BW = 972; const DY = 546; const DP = 186; const DH = 170;
  s += flow(c, P, [[108, OY + OH], [108, DY + 2 * DP + DH / 2]], MIST, 1.6, 3);
  DOCS.forEach((d, q) => {
    const y = DY + q * DP;
    s += seg(c, 108, y + DH / 2, BX, y + DH / 2, MIST, 3) + poly(c, [[BX - 14, y + DH / 2 - 9], [BX, y + DH / 2], [BX - 14, y + DH / 2 + 9]], { fill: MIST });
    s += rect(c, BX, y, BW, DH, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + put(c, BX + 24, y + 42, t.docs[q].name, 920, 28, 1, 0, { fill: C.fg, weight: 500 });
    d.cells.forEach((k, j) => {
      const x = BX + 20 + j * 316; const cy = y + 60; const col = FCOL[k]; const [label, onText, offText] = t.docs[q].cells[j];
      s += on(k, rect(c, x, cy, 300, 96, { fill: tint(col, 0.12), stroke: col, sw: 2, r: 12 })
        + `<g class="${P}-mv" style="animation:${P}-run ${(1.3 + (j % 3) * 0.3).toFixed(1)}s linear infinite">${seg(c, x + 14, cy, x + 286, cy, col, 4, ' stroke-dasharray="12 10"')}</g>`
        + say(c, x + 18, cy + 38, label, { size: 28, fill: col, weight: 500 }) + put(c, x + 18, cy + 76, onText, 272, 28, 1, 0, { fill: C.fg }), ` data-document="${d.key}"`);
      s += off(k, rect(c, x, cy, 300, 96, { fill: tint(CORAL, 0.06), stroke: CORAL, sw: 2, r: 12, dash: '8 8' })
        + say(c, x + 18, cy + 38, label, { size: 28, fill: GHOST, weight: 500 }) + put(c, x + 18, cy + 76, offText, 272, 28, 1, 0, { fill: CORAL }), ` data-document="${d.key}" data-typed-again-by-hand="1"`);
    });
  });
  // two lines: cells filled without retyping, cells typed again by hand
  const KY = DY + 2 * DP + DH + 48;
  for (let n = 0; n <= CELLS; n += 1) {
    if (!COMBOS.some((cb) => retyped(cb) === n)) continue;
    s += `<g class="${P}-f ${P}-hid ${P}-n${n}" data-cells-filled-from-the-customer-order="${CELLS - n}" data-cells-typed-again-by-hand="${n}" opacity="${retyped(st0) === n ? 1 : 0}">${put(c, 80, KY, t.countOn(CELLS - n), 1040, 28, 1, 0, { fill: CELLS - n ? MINT : MIST })}${put(c, 80, KY + 40, t.countOff(n), 1040, 28, 1, 0, { fill: n ? CORAL : MINT })}</g>`;
  }
  s += foot(c, t, KY + 40 + 66);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function etabliControls(locale) {
  const t = words(locale).etabli;
  return { type: 'choice', label: t.label, default: S_DEF, options: STAGES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[STAGES.indexOf(m)] };
}
export function presentoirControls(locale) {
  const t = words(locale).presentoir; const d = drawn(locale).presentoir;
  return { type: 'range', label: t.label, min: V_MIN, max: V_MAX, step: V_STEP, default: V_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = split(v); return t.say(v, k, d.sheet[SIZES.indexOf(v)], d.memo(k.memo)); } };
}
export function saisieControls(locale) {
  const t = words(locale).saisie;
  return { type: 'toggles', label: t.label, options: FIELDS.map((value, i) => ({ value, label: t.options[i], on: F_ON.includes(value) })),
    readout: (st) => {
      const on = FIELDS.filter((k) => st[k]); const off = FIELDS.filter((k) => !st[k]); const k = retyped(st);
      if (!on.length) return t.none;
      return t.say(on.map((f) => t.names[f]), off.map((f) => t.where[f]), on.length, off.length, k);
    } };
}
