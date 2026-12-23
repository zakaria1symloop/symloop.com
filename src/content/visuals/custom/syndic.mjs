// Bespoke animated figures for the 2027 post "Logiciel syndic de copropriété en Algérie" (what a residence management
// software does and how it is built). A building that grows floor by floor, a loop a complaint travels around, and a
// phone whose screens answer the questions residents ask by phone.
//  coverArt():  the cover; three blocks of a residence, one window per lot, a few of them late.
//  immeuble():  reader-driven range (data-v, 10 to 120, step 10): the number of lots. One floor is ten lots; each window
//               is a lot whose state = statusOf(i): up to date, one quarter late, three quarters late or more. Under the
//               building, four jobs of the manager and whether each can still be done by hand = byHand(v).
//  parcours():  reader-driven choice (data-choice): one complaint out of three (lift, water leak, lighting) travels around
//               a loop of five stops: resident, manager, contractor, closing note, confirmation. The card in the middle
//               gives its priority = URGENT, who is in charge = OWNER and who is told = TOLD.
//  appli():     reader-driven toggles (data-t-*): which of six screens the residents' app has. A phone fills in, and facing
//               each screen the question residents ask the manager by phone is either answered in the app or still a call.
// Every number is a constructed example. Coordinates are logical and mirrored for Arabic; icons are drawn around the
// mirrored point, never flipped. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './syndic-strings.mjs';

export const STRINGS = DRAWN;

const DEEP = '#080D18';
const SLAB = '#101A2C';
const RIM = '#35486A';
const FOG = '#A8B8D4';
const TEAL = '#58E0C0';
const AMBER = '#FFC44D';
const ROSE = '#FF7D8C';
const SKY = '#8DB9FF';
const FACE = { sans: "var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif", mono: "var(--font-jetbrains-mono), Consolas, 'Courier New', monospace" };

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const ring = (c, x, y, r, col, w, dash = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tick = (X, y, k, col, w) => `<path d="M ${r1(X - 10 * k)} ${r1(y + k)} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (X, y, k, col, w) => `<path d="M ${r1(X - 8 * k)} ${r1(y - 8 * k)} L ${r1(X + 8 * k)} ${r1(y + 8 * k)} M ${r1(X + 8 * k)} ${r1(y - 8 * k)} L ${r1(X - 8 * k)} ${r1(y + 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
// small drawings placed on a point that is already mirrored: a handset, a screen on a desk, a spanner, a signed sheet
const GLYPH = {
  phone: (X, y, col) => `<rect x="${r1(X - 12)}" y="${r1(y - 21)}" width="24" height="42" rx="6" fill="none" stroke="${col}" stroke-width="4"/><line x1="${r1(X - 4)}" y1="${r1(y + 13)}" x2="${r1(X + 4)}" y2="${r1(y + 13)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`,
  desk: (X, y, col) => `<rect x="${r1(X - 19)}" y="${r1(y - 18)}" width="38" height="26" rx="4" fill="none" stroke="${col}" stroke-width="4"/><line x1="${r1(X)}" y1="${r1(y + 8)}" x2="${r1(X)}" y2="${r1(y + 17)}" stroke="${col}" stroke-width="4"/><line x1="${r1(X - 12)}" y1="${r1(y + 18)}" x2="${r1(X + 12)}" y2="${r1(y + 18)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`,
  spanner: (X, y, col) => `<circle cx="${r1(X - 9)}" cy="${r1(y - 9)}" r="9" fill="none" stroke="${col}" stroke-width="4"/><line x1="${r1(X - 2)}" y1="${r1(y - 2)}" x2="${r1(X + 15)}" y2="${r1(y + 15)}" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`,
  sheet: (X, y, col) => `<rect x="${r1(X - 15)}" y="${r1(y - 20)}" width="30" height="40" rx="4" fill="none" stroke="${col}" stroke-width="4"/><line x1="${r1(X - 7)}" y1="${r1(y - 9)}" x2="${r1(X + 7)}" y2="${r1(y - 9)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><line x1="${r1(X - 7)}" y1="${r1(y)}" x2="${r1(X + 7)}" y2="${r1(y)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><line x1="${r1(X - 7)}" y1="${r1(y + 9)}" x2="${r1(X + 2)}" y2="${r1(y + 9)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`,
  done: (X, y, col) => tick(X, y, 1.5, col, 6),
};
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__syOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__syOver) globalThis.__syOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: SKY });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── the state of a lot ─────────────────────────────────────────────────────
// constructed: a fixed pattern, so that the same lots are late whatever the size of the residence
const mark = (i) => (i * 37 + 11) % 17;
export const statusOf = (i) => (mark(i) === 0 ? 'long' : mark(i) <= 3 ? 'late' : 'ok');
export const counts = (v) => { const n = { ok: 0, late: 0, long: 0 }; for (let i = 0; i < v; i += 1) n[statusOf(i)] += 1; return n; };
const LCOL = { ok: TEAL, late: AMBER, long: ROSE };
const pane = (c, P, x, y, w, h, st, i, r = 5) => {
  const inner = rect(c, x, y, w, h, { fill: st === 'ok' ? 'rgba(88,224,192,.2)' : LCOL[st], stroke: LCOL[st], sw: 2, r });
  if (st === 'ok') return `<g data-lot="${i + 1}" data-status="up-to-date">${inner}</g>`;
  return `<g data-lot="${i + 1}" data-status="${st === 'late' ? 'one-quarter-late' : 'three-quarters-late-or-more'}" class="${P}-mv" style="animation:${P}-${st === 'late' ? 'blink 3.2s' : 'blink 1.5s'} ease-in-out ${((i % 7) * 0.3).toFixed(1)}s infinite">${inner}</g>`;
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'syv'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: SKY }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  s += say(c, 1120, 386, t.here, { size: 30, fill: TEAL, anchor: 'end' });
  // three blocks of one residence: a window is a lot
  const BASE = 604; const FLOORS = [4, 5, 3]; let n = 0;
  s += seg(c, 60, BASE, 1140, BASE, FOG, 3);
  FLOORS.forEach((f, b) => {
    const x0 = 80 + b * 360; const topY = BASE - f * 36 - 14;
    s += rect(c, x0, topY, 320, BASE - topY, { fill: SLAB, stroke: RIM, sw: 3, r: 6 });
    for (let r = 0; r < f; r += 1) for (let k = 0; k < 6; k += 1) { s += pane(c, P, x0 + 16 + k * 50, BASE - 32 - r * 36, 38, 22, statusOf(n), n, 4); n += 1; }
    s += say(c, x0 + 160, BASE + 44, t.blocks[b], { size: 28, fill: C.fg, anchor: 'middle' });
  });
  return s + `<style>@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}${calm(P)}</style></svg>`;
}

// ── 1. a building, lot by lot: what can still be followed by hand ─────────
export const LOT_MIN = 10;
export const LOT_MAX = 120;
export const LOT_STEP = 10;
const LOT_DEF = 40;
export const SIZES = Array.from({ length: (LOT_MAX - LOT_MIN) / LOT_STEP + 1 }, (_, q) => LOT_MIN + q * LOT_STEP);
// constructed: four jobs of the manager, and up to how many lots each can still be done by hand
export const JOBS = ['noter', 'relancer', 'minute', 'releve'];
export const HAND = [60, 40, 20, 10];
export const byHand = (v) => HAND.map((lim) => v <= lim);
// constructed: one call for charges per lot and per quarter
export const callsPerYear = (v) => v * 4;

export function immeuble(t, rtl, v0 = LOT_DEF) {
  const c = ctx(rtl); const P = 'syi'; const H = 1570;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const n = counts(v); s += at([v], put(c, 80, 178, t.lead(v, n.ok, n.late, n.long), 1040, 28, 1, 0, { fill: C.fg }), ` data-lots="${v}" data-up-to-date="${n.ok}" data-one-quarter-late="${n.late}" data-three-quarters-late-or-more="${n.long}" data-calls-per-year="${callsPerYear(v)}"`); });
  // the plot: twelve floors of ten lots, most of them not built yet
  const WX = (k) => 130 + k * 96; const WY = (r) => 772 - r * 44; const GROUND = 816;
  for (let r = 0; r < 12; r += 1) for (let k = 0; k < 10; k += 1) s += rect(c, WX(k), WY(r), 76, 32, { fill: 'none', stroke: 'rgba(255,255,255,.07)', sw: 2, r: 5 });
  // the walls and the roof follow the number of lots
  SIZES.forEach((v) => {
    const y = WY(v / 10 - 1) - 14;
    s += at([v], rect(c, 110, y, 980, GROUND - y, { fill: 'rgba(16,26,44,.55)', stroke: FOG, sw: 3, r: 6 }) + (y > 240 ? rect(c, 900, y - 24, 70, 24, { fill: SLAB, stroke: FOG, sw: 3, r: 4 }) + seg(c, 210, y, 210, y - 34, FOG, 3) + seg(c, 196, y - 24, 224, y - 24, FOG, 3) : ''));
  });
  // one floor appears every ten lots
  for (let r = 0; r < 12; r += 1) {
    let inner = '';
    for (let k = 0; k < 10; k += 1) { const i = r * 10 + k; inner += pane(c, P, WX(k), WY(r), 76, 32, statusOf(i), i); }
    s += at(SIZES.filter((v) => v >= (r + 1) * 10), inner, ` data-floor="${r + 1}"`);
  }
  s += seg(c, 80, GROUND, 1120, GROUND, FOG, 3);
  // three counts
  const KX = [80, 430, 780];
  ['ok', 'late', 'long'].forEach((k, q) => {
    s += rect(c, KX[q], 868, 30, 30, { fill: k === 'ok' ? 'rgba(88,224,192,.2)' : LCOL[k], stroke: LCOL[k], sw: 2, r: 5 }) + put(c, KX[q], 952, t.kinds[q], 336, 28, 1, 0, { fill: LCOL[k] });
    const by = new Map();
    SIZES.forEach((v) => { const n = counts(v)[k]; by.set(n, [...(by.get(n) || []), v]); });
    by.forEach((vs, n) => { s += at(vs, say(c, KX[q] + 46, 904, fig(c, n), { size: 68, font: 'serif', fill: LCOL[k] })); });
  });
  SIZES.forEach((v) => { s += at([v], put(c, 80, 1010, t.calls(callsPerYear(v)), 1040, 28, 1, 0, { fill: FOG })); });
  // four jobs: still by hand, or not any more
  JOBS.forEach((job, q) => {
    const y0 = 1044 + q * 84;
    s += seg(c, 80, y0, 1120, y0, 'rgba(255,255,255,.1)', 2);
    s += `<g data-job="${job}" data-by-hand-up-to-lots="${HAND[q]}">${put(c, 80, y0 + 54, t.jobs[q], 650, 30, 1, 0, { fill: C.fg, weight: 500 })}</g>`;
    s += at(SIZES.filter((v) => v <= HAND[q]), circle(c, 776, y0 + 44, 20, { fill: 'none', stroke: TEAL, sw: 3 }) + tick(c.X(776), y0 + 44, 1, TEAL, 4) + say(c, 812, y0 + 54, t.still, { size: 28, fill: TEAL }));
    s += at(SIZES.filter((v) => v > HAND[q]), `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2s ease-in-out ${(q * 0.3).toFixed(1)}s infinite">${circle(c, 776, y0 + 44, 20, { fill: 'none', stroke: ROSE, sw: 3 })}${cross(c.X(776), y0 + 44, 1, ROSE, 4)}</g>` + say(c, 812, y0 + 54, t.nomore, { size: 28, fill: ROSE }));
  });
  s += seg(c, 80, 1380, 1120, 1380, 'rgba(255,255,255,.1)', 2) + put(c, 80, 1428, t.rule, 1040, 28, 1, 0, { fill: FOG });
  s += foot(c, t, 1484);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one complaint, around the loop ─────────────────────────────────────
export const CASES = ['ascenseur', 'fuite', 'eclairage'];
const CASE_DEF = 'ascenseur';
export const STOPS = ['resident', 'gestionnaire', 'intervenant', 'cloture', 'confirmation'];
// constructed: is the complaint urgent, who is in charge of it, who is told
export const URGENT = { ascenseur: true, fuite: true, eclairage: false };
export const OWNER = { ascenseur: 'lift-contractor', fuite: 'plumber', eclairage: 'guard' };
export const TOLD = { ascenseur: 'whole-block', fuite: 'affected-riser', eclairage: 'requester-only' };
const QCOL = { ascenseur: ROSE, fuite: SKY, eclairage: AMBER };

export function parcours(t, rtl, m0 = CASE_DEF) {
  const c = ctx(rtl); const P = 'syp'; const css = []; const H = 1446;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:${rtl ? 60 : -60}}}@keyframes ${P}-halo{0%,100%{opacity:0}8%,26%{opacity:1}40%{opacity:0}}`);
  CASES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (m, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-m-${m}"${extra} opacity="${m === m0 ? 1 : 0}">${inner}</g>`;
  const each = (fn) => CASES.forEach((m, i) => { s += when(m, fn(m, i)); });
  CASES.forEach((m, i) => { s += when(m, put(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: QCOL[m] }), ` data-complaint="${m}" data-urgent="${URGENT[m]}" data-owner="${OWNER[m]}" data-told="${TOLD[m]}"`); });
  // the loop: resident, manager, contractor, closing note, confirmation, and back to the resident
  const RX0 = 250; const RY0 = 320; const RW = 700; const RH = 380;
  s += rect(c, RX0, RY0, RW, RH, { fill: 'none', stroke: RIM, sw: 3, r: 110 });
  each((m) => `<g class="${P}-mv" style="animation:${P}-run ${URGENT[m] ? '1.3' : '3'}s linear infinite">${rect(c, RX0, RY0, RW, RH, { fill: 'none', stroke: QCOL[m], sw: 5, r: 110, dash: '14 16' })}</g>`);
  const AT = [[250, 510], [430, 320], [770, 320], [950, 510], [600, 700]];
  const ICONS = ['phone', 'desk', 'spanner', 'sheet', 'done'];
  AT.forEach(([x, y], j) => {
    s += circle(c, x, y, 46, { fill: DEEP, stroke: FOG, sw: 3 }) + GLYPH[ICONS[j]](c.X(x), y, C.fg);
    each((m) => `<g class="${P}-mv" style="animation:${P}-halo ${URGENT[m] ? '5' : '8'}s linear ${(j * (URGENT[m] ? 1 : 1.6)).toFixed(1)}s infinite">${ring(c, x, y, 52, QCOL[m], 6)}</g>`);
    const lab = { size: 28, fill: C.fg, weight: 500 };
    if (j === 0) s += `<g data-stop="${STOPS[j]}">${say(c, x - 66, y + 10, t.stops[j], { ...lab, anchor: 'end' })}</g>`;
    else if (j === 3) s += `<g data-stop="${STOPS[j]}">${say(c, x + 66, y + 10, t.stops[j], lab)}</g>`;
    else s += `<g data-stop="${STOPS[j]}">${say(c, x, j === 4 ? y + 86 : y - 64, t.stops[j], { ...lab, anchor: 'middle' })}</g>`;
  });
  // the ticket, in the middle of the loop
  s += rect(c, 340, 392, 520, 244, { fill: SLAB, stroke: RIM, sw: 2, r: 20 });
  each((m, i) => rect(c, 340, 392, 12, 244, { fill: QCOL[m], stroke: 'none', r: 6 })
    + put(c, 376, 444, t.card[i][0], 470, 30, 1, 0, { fill: C.fg, weight: 500 })
    + put(c, 376, 496, t.card[i][1], 470, 28, 1, 0, { fill: URGENT[m] ? ROSE : FOG })
    + put(c, 376, 546, t.card[i][2], 470, 28, 1, 0, { fill: C.fg70 })
    + put(c, 376, 596, t.card[i][3], 470, 28, 1, 0, { fill: C.fg70 }));
  // five lines, one per stop
  each((m, i) => STOPS.map((st, j) => put(c, 80, 866 + j * 56, `${fig(c, j + 1)} · ${t.detail[i][j]}`, 1040, 28, 1, 0, { fill: C.fg70 })).join(''));
  // the closing note
  s += rect(c, 80, 1130, 1040, 172, { fill: SLAB, stroke: RIM, sw: 2, r: 18 }) + GLYPH.sheet(c.X(126), 1176, TEAL) + say(c, 164, 1186, t.noteLabel, { size: 28, fill: TEAL, weight: 500 });
  each((m, i) => put(c, 110, 1236, t.notes[i], 980, 28, 2, 38, { fill: C.fg }));
  s += foot(c, t, 1358);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. the residents' app: what it shows, what nobody asks by phone any more ──
export const SCREENS = ['solde', 'recus', 'annonces', 'reclamations', 'documents', 'decisions'];
export const S_ON = ['solde', 'annonces', 'reclamations'];
const SCOL = { solde: TEAL, recus: TEAL, annonces: SKY, reclamations: AMBER, documents: SKY, decisions: AMBER };

export function appli(t, rtl, on0 = S_ON) {
  const c = ctx(rtl); const P = 'sya'; const css = []; const H = 1310;
  const has = (k) => on0.includes(k);
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:${rtl ? 32 : -32}}}@keyframes ${P}-ring{0%,100%{transform:rotate(0deg)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}`);
  SCREENS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-screen="${k}" data-in-app="1" opacity="${has(k) ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-screen="${k}" data-in-app="0" opacity="${has(k) ? 0 : 1}">${inner}</g>`;
  const ringing = (x, y, col, d) => `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-ring 1.6s ease-in-out ${d.toFixed(1)}s infinite">${GLYPH.phone(c.X(x), y, col)}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the phone
  s += rect(c, 80, 214, 420, 846, { fill: DEEP, stroke: FOG, sw: 4, r: 50 }) + seg(c, 250, 240, 330, 240, RIM, 6) + seg(c, 240, 1034, 340, 1034, RIM, 6);
  s += say(c, 112, 302, t.phoneHead, { size: 28, fill: FOG });
  s += say(c, 560, 302, t.askLabel, { size: 28, fill: FOG });
  SCREENS.forEach((k, i) => {
    const y0 = 334 + i * 112; const col = SCOL[k];
    // the tile on the screen
    s += off(k, rect(c, 104, y0, 372, 96, { fill: 'none', stroke: RIM, sw: 2, r: 16, dash: '8 8' }) + put(c, 150, y0 + 58, t.tiles[i], 316, 28, 1, 0, { fill: 'rgba(255,255,255,.28)' }));
    s += on(k, rect(c, 104, y0, 372, 96, { fill: SLAB, stroke: col, sw: 3, r: 16 }) + rect(c, 104, y0, 14, 96, { fill: col, stroke: 'none', r: 7 }) + put(c, 150, y0 + 58, t.tiles[i], 316, 28, 1, 0, { fill: C.fg, weight: 500 }));
    // the question, on the manager's side
    s += on(k, seg(c, 484, y0 + 48, 548, y0 + 48, col, 4, ` stroke-dasharray="8 8" class="${P}-mv" style="animation:${P}-run 1.2s linear infinite"`)
      + put(c, 560, y0 + 40, t.asks[i], 500, 28, 1, 0, { fill: C.fg55 }) + put(c, 560, y0 + 80, t.inApp, 500, 28, 1, 0, { fill: TEAL }) + tick(c.X(1096), y0 + 50, 1.3, TEAL, 5));
    s += off(k, put(c, 560, y0 + 40, t.asks[i], 500, 28, 1, 0, { fill: C.fg, weight: 500 }) + put(c, 560, y0 + 80, t.byPhone, 500, 28, 1, 0, { fill: ROSE }) + ringing(1096, y0 + 50, ROSE, i * 0.2));
  });
  // what is left on the manager's phone
  s += seg(c, 80, 1096, 1120, 1096, 'rgba(255,255,255,.1)', 2) + put(c, 80, 1154, t.leftLabel, 680, 28, 1, 0, { fill: FOG });
  SCREENS.forEach((k, i) => {
    const x = 810 + i * 58;
    s += on(k, GLYPH.phone(c.X(x), 1144, RIM)) + off(k, ringing(x, 1144, ROSE, i * 0.2));
  });
  s += foot(c, t, 1222);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function immeubleControls(locale) {
  const t = words(locale).immeuble;
  return { type: 'range', label: t.label, min: LOT_MIN, max: LOT_MAX, step: LOT_STEP, default: LOT_DEF, format: (v) => t.format(v),
    readout: (v) => { const n = counts(v); const h = byHand(v); return t.say(v, n.ok, n.late, n.long, callsPerYear(v), t.jobs.filter((_, q) => h[q]), t.jobs.filter((_, q) => !h[q])); } };
}
export function parcoursControls(locale) {
  const t = words(locale).parcours;
  return { type: 'choice', label: t.label, default: CASE_DEF, options: CASES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[CASES.indexOf(m)] };
}
export function appliControls(locale) {
  const t = words(locale).appli;
  return { type: 'toggles', label: t.label, options: SCREENS.map((value, i) => ({ value, label: t.options[i], on: S_ON.includes(value) })),
    readout: (st) => {
      const idx = SCREENS.map((k, i) => (st[k] ? i : -1)).filter((i) => i >= 0);
      if (!idx.length) return t.none;
      if (idx.length === SCREENS.length) return t.all;
      const rest = SCREENS.map((_, i) => i).filter((i) => !idx.includes(i));
      return t.say(idx.length, idx.map((i) => t.names[i]), idx.map((i) => t.asks[i]), rest.map((i) => t.asks[i]));
    } };
}
