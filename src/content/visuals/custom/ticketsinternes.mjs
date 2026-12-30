// Bespoke animated figures for the 2027 post "Logiciel de gestion de tickets" (an internal ticketing application: employees
// report a problem or ask for something, the right team receives it, management sees what is open and what is late). One fault
// fanning out to the places where it gets written down, four lanes of ageing tickets with a gate per team, and a dashboard
// of six widgets that light up with the fields recorded.
//  coverArt():   the cover; four ways of asking (phone, word of mouth, e-mail, group chat) flow into one ticket card, which
//                feeds a small dashboard.
//  canaux():     reader-driven choice (data-choice): how the request arrives (phone, corridor, e-mail and group chat; one
//                shared mailbox; a ticketing application). One fault reported by three people on the left, the places where
//                it is recorded in the middle, four people with a lamp on the right. Records of the same fault = TRACE,
//                owner written down = OWNER, who knows where it stands = KNOW, count = aware().
//  retards():    reader-driven range (data-v, 0 to 5): working days elapsed. Four lanes, one per team; nine tickets opened on
//                day 0 age along their lane; each lane has a gate at the target the team set for itself = DELAY. An open
//                ticket past the gate is late. Day each ticket is closed = CLOSED, per-team state = board(d), totals(d).
//  questions():  reader-driven toggles (data-t-*): the fields recorded on every ticket (category, site, equipment, closing
//                note). A dashboard of six widgets, one question each; a widget is drawn only when every field it needs is
//                recorded = NEEDS, count = answered().
// Every number is a constructed example. Logical coordinates, mirrored in RTL. CSS-only animation. States switch only when the
// SVG is inside the page wrapper ("div > svg"); on its own (JPG) it keeps its base attributes. No text under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { STRINGS as DRAWN, CTRL } from './ticketsinternes-strings.mjs';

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
const shape = (c, d, fill, stroke = 'none', sw = 1, extra = '') => `<path d="${pd(c, d)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const ring = (c, x, y, r, stroke, sw, dash, fill = 'none') => `<circle cx="${f1(c.X(x))}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`;
const box = (c, x, y, w, h, fill, extra = '', r = 4) => `<rect x="${f1(c.RX(x, w))}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}"${extra}/>`;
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
const person = (c, x, y, col, k = 1, sw = 4) => circle(c, x, y - 12 * k, 10 * k, { fill: NIGHT, stroke: col, sw }) + curve(c, `M ${x - 18 * k} ${y + 20 * k} Q ${x - 18 * k} ${y + 2 * k} ${x} ${y + 2 * k} Q ${x + 18 * k} ${y + 2 * k} ${x + 18 * k} ${y + 20 * k}`, col, sw);
const doc = (c, x, y, col) => shape(c, `M ${x - 11} ${y - 15} L ${x + 5} ${y - 15} L ${x + 11} ${y - 9} L ${x + 11} ${y + 15} L ${x - 11} ${y + 15} Z`, NIGHT, col, 3) + seg(c, x - 5, y - 2, x + 5, y - 2, col, 2.5) + seg(c, x - 5, y + 6, x + 5, y + 6, col, 2.5);
const envelope = (c, x, y, col) => rect(c, x - 17, y - 12, 34, 24, { fill: NIGHT, stroke: col, sw: 3, r: 3 }) + curve(c, `M ${x - 16} ${y - 11} L ${x} ${y + 2} L ${x + 16} ${y - 11}`, col, 3);
const phone = (c, x, y, col) => rect(c, x - 12, y - 19, 24, 38, { fill: NIGHT, stroke: col, sw: 3, r: 6 }) + seg(c, x - 4, y + 11, x + 4, y + 11, col, 3);
const bubble = (c, x, y, col) => shape(c, `M ${x - 17} ${y - 15} L ${x + 17} ${y - 15} L ${x + 17} ${y + 6} L ${x - 2} ${y + 6} L ${x - 11} ${y + 17} L ${x - 11} ${y + 6} L ${x - 17} ${y + 6} Z`, NIGHT, col, 3);
const group = (c, x, y, col) => circle(c, x - 13, y + 5, 7, { fill: NIGHT, stroke: col, sw: 3 }) + circle(c, x + 13, y + 5, 7, { fill: NIGHT, stroke: col, sw: 3 }) + circle(c, x, y - 8, 7, { fill: NIGHT, stroke: col, sw: 3 });
const clock = (c, x, y, col) => circle(c, x, y, 13, { fill: NIGHT, stroke: col, sw: 3 }) + curve(c, `M ${x} ${y - 7} L ${x} ${y} L ${x + 6} ${y + 4}`, col, 3);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'tic'; const css = []; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += tx(c, 80, 92, t.eyebrow, { size: 28, fill: AMBER }) + tx(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += tx(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += tx(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  css.push(`@keyframes ${P}-dash{to{stroke-dashoffset:-36}}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-up{0%,10%{transform:scaleY(.25)}40%,100%{transform:scaleY(1)}}`);
  // four ways of asking
  const WAYS4 = [[phone, 414], [bubble, 472], [envelope, 530], [group, 588]];
  WAYS4.forEach(([fn, y], q) => {
    s += fn(c, 116, y, STONE);
    s += curve(c, `M 150 ${y} C 300 ${y} 300 502 428 502`, q === 2 ? AMBER : EDGE, 3, ` stroke-dasharray="6 12" style="animation:${P}-dash ${(1.6 + q * 0.25).toFixed(2)}s linear infinite"`);
  });
  // one ticket
  s += rect(c, 440, 404, 280, 196, { fill: 'rgba(94,224,181,.08)', stroke: MINT, sw: 5, r: 14 }) + seg(c, 462, 448, 600, 448, MINT, 6);
  s += `<g style="animation:${P}-bl 1.6s ease-in-out infinite">` + circle(c, 692, 446, 9, { fill: AMBER }) + '</g>';
  s += person(c, 478, 492, C.fg, 0.8, 3) + seg(c, 512, 496, 690, 496, C.fg, 5);
  s += clock(c, 478, 548, STONE) + seg(c, 512, 540, 668, 540, EDGE, 5) + seg(c, 512, 560, 620, 560, EDGE, 5);
  s += curve(c, 'M 736 502 L 836 502', MINT, 4, ` stroke-dasharray="6 12" style="animation:${P}-dash 1.8s linear infinite"`);
  // the dashboard
  s += rect(c, 850, 404, 270, 196, { fill: NIGHT, stroke: SKY, sw: 5, r: 14 }) + seg(c, 872, 436, 960, 436, SKY, 6);
  [96, 58, 124, 76].forEach((h, q) => { s += box(c, 878 + q * 58, 580 - h, 38, h, q === 2 ? CORAL : SKY, ` style="transform-box:fill-box;transform-origin:center bottom;animation:${P}-up 5s ease-out ${(q * 0.3).toFixed(1)}s infinite"`, 5); });
  s += tx(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 1. one fault, and the places where it gets written down ───────────────
export const WAYS = ['quatre', 'boite', 'ticket'];
const W_DEF = 'quatre';
export const PEOPLE = 4;
// constructed: one fault reported by three people. How many times it is recorded, whether an owner is written down, and
// who knows where the request stands (requester, technician, team lead, management).
export const TRACE = { quatre: 4, boite: 3, ticket: 1 };
export const OWNER = { quatre: 0, boite: 0, ticket: 1 };
export const KNOW = { quatre: [0, 1, 0, 0], boite: [0, 1, 1, 0], ticket: [1, 1, 1, 1] };
export const aware = (k) => KNOW[k].filter(Boolean).length;
const WCOL = { quatre: CORAL, boite: AMBER, ticket: MINT };

export function canaux(t, rtl, st = W_DEF) {
  const c = ctx(rtl); const P = 'tia'; const css = []; const H = 1290;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-dash{to{stroke-dashoffset:-30}}@keyframes ${P}-bl{0%,100%{opacity:.35}50%{opacity:1}}`);
  WAYS.forEach((k) => css.push(`div[data-choice="${k}"]>svg .${P}-c-${k}{opacity:1}`));
  const each = (fn) => WAYS.forEach((k, i) => { s += `<g class="${P}-t ${P}-x ${P}-c-${k}" data-way="${k}" data-records="${TRACE[k]}" data-owner-written="${OWNER[k]}" data-people-aware="${aware(k)}" opacity="${k === st ? 1 : 0}">${fn(k, i)}</g>`; });
  const flow = (d, col, sw, q) => curve(c, d, col, sw, ` stroke-dasharray="8 7" class="${P}-an" style="animation:${P}-dash ${(1.4 + (q % 3) * 0.3).toFixed(1)}s linear infinite"`);
  const blink = (inner, q = 0) => `<g class="${P}-an" style="animation:${P}-bl ${(1.6 + (q % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${inner}</g>`;
  const PY = (i) => 262 + i * 118; const MID = (i) => PY(i) + 48; const SX = 276; const SY = 548;
  each((k, i) => fit(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: WCOL[k] }));
  s += tx(c, 80, 236, t.cols[0], { size: 28, fill: STONE }) + tx(c, 340, 236, t.cols[1], { size: 28, fill: STONE }) + tx(c, 820, 236, t.cols[2], { size: 28, fill: STONE });
  // the fault, and the three people who report it
  s += rect(c, 80, 262, 200, 190, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 });
  s += rect(c, 118, 300, 124, 52, { fill: NIGHT, stroke: SKY, sw: 4, r: 10 }) + seg(c, 136, 338, 224, 338, SKY, 3) + seg(c, 136, 322, 190, 322, EDGE, 3);
  s += blink(circle(c, 222, 320, 6, { fill: CORAL })) + [150, 180, 210].map((x) => seg(c, x, 364, x, 384, EDGE, 3, ' stroke-dasharray="3 6"')).join('');
  s += circle(c, 256, 290, 17, { fill: CORAL, stroke: INK, sw: 2 }) + text(c, 256, 300, '!', { size: 28, fill: INK, anchor: 'middle', weight: 700 });
  s += tx(c, 180, 426, t.fault, { size: 28, fill: C.fg, anchor: 'middle', weight: 500 });
  s += seg(c, 180, 452, 180, 508, EDGE, 3, ' stroke-dasharray="4 7"');
  [120, 180, 240].forEach((x, q) => { s += person(c, x, SY, q === 1 ? C.fg : STONE); });
  s += tx(c, 180, 616, t.three[0], { size: 28, fill: C.fg70, anchor: 'middle' }) + tx(c, 180, 652, t.three[1], { size: 28, fill: C.fg70, anchor: 'middle' });
  // the four people who may know where the request stands
  t.people.forEach((p, i) => { s += tx(c, 888, MID(i) + 10, p, { size: 28, fill: C.fg }); });
  const lamp = (i, on, col) => (on
    ? blink(ring(c, 846, MID(i), 26, col, 3, '5 6'), i) + circle(c, 846, MID(i), 17, { fill: col, stroke: INK, sw: 2 })
    : ring(c, 846, MID(i), 17, EDGE, 3, '4 6') + tx(c, 846, MID(i) + 10, c.rtl ? '؟' : '?', { size: 28, fill: STONE, anchor: 'middle' }));
  const reach = (y0, i, col) => curve(c, `M 742 ${y0} C 790 ${y0} 778 ${MID(i)} 818 ${MID(i)}`, col, 3);
  // A. four routes: four places, four records
  const drawn = {};
  drawn.quatre = () => {
    let g = '';
    t.places.forEach((p, i) => {
      g += flow(`M ${SX} ${SY} C 316 ${SY} 300 ${MID(i)} 338 ${MID(i)}`, CORAL, 3, i);
      g += rect(c, 340, PY(i), 400, 96, { fill: 'rgba(255,143,122,.06)', stroke: CORAL, sw: 3, r: 12, dash: '8 7' }) + doc(c, 372, MID(i), CORAL);
      g += tx(c, 402, PY(i) + 40, p, { size: 28, fill: C.fg, weight: 500 }) + tx(c, 402, PY(i) + 76, t.how[i], { size: 28, fill: STONE });
    });
    return g + reach(MID(0), 1, CORAL);
  };
  // B. one shared mailbox: one place, three e-mails nothing links
  drawn.boite = () => {
    let g = rect(c, 340, 262, 400, 450, { fill: 'rgba(242,181,68,.05)', stroke: AMBER, sw: 3, r: 14 }) + tx(c, 372, 312, t.inbox, { size: 28, fill: AMBER, weight: 500 });
    t.mails.forEach((m, i) => {
      const y = 338 + i * 96;
      g += flow(`M ${SX} ${SY} C 316 ${SY} 300 ${y + 38} 338 ${y + 38}`, AMBER, 3, i);
      g += rect(c, 364, y, 352, 76, { fill: NIGHT, stroke: AMBER, sw: 3, r: 10, dash: '8 7' }) + envelope(c, 398, y + 38, AMBER) + tx(c, 432, y + 48, m, { size: 28, fill: C.fg });
    });
    g += blink(tx(c, 372, 676, t.who, { size: 28, fill: CORAL, weight: 500 }));
    return g + reach(MID(1), 1, AMBER) + reach(MID(2), 2, AMBER);
  };
  // C. a ticketing application: one ticket, the other reports attached to it
  drawn.ticket = () => {
    let g = flow(`M ${SX} ${SY} C 316 ${SY} 300 487 338 487`, MINT, 5, 0) + curve(c, `M ${SX} ${SY - 16} C 312 ${SY - 30} 300 470 338 474`, STONE, 3, ' stroke-dasharray="3 8"') + curve(c, `M ${SX} ${SY + 16} C 312 ${SY + 30} 300 504 338 500`, STONE, 3, ' stroke-dasharray="3 8"');
    g += rect(c, 340, 262, 400, 450, { fill: 'rgba(94,224,181,.07)', stroke: MINT, sw: 4, r: 14 }) + tx(c, 372, 312, t.ticket, { size: 28, fill: MINT, weight: 500 }) + blink(circle(c, 708, 302, 9, { fill: AMBER }));
    g += seg(c, 364, 334, 716, 334, EDGE, 2) + tx(c, 372, 384, t.card[0], { size: 28, fill: C.fg, weight: 500 });
    const RY4 = (q) => 446 + q * 68;
    g += person(c, 388, RY4(0) - 4, MINT, 0.72, 3) + circle(c, 388, RY4(1), 11, { fill: AMBER, stroke: INK, sw: 2 }) + doc(c, 382, RY4(2) - 2, SKY) + doc(c, 394, RY4(2) + 4, SKY) + clock(c, 388, RY4(3), STONE);
    [1, 2, 3, 4].forEach((q) => { g += tx(c, 424, RY4(q - 1) + 10, t.card[q], { size: 28, fill: C.fg }); });
    return g + [0, 1, 2, 3].map((i) => reach(MID(i), i, MINT)).join('');
  };
  each((k) => drawn[k]());
  each((k) => KNOW[k].map((on, i) => lamp(i, on, WCOL[k])).join(''));
  // three counts
  const KX = [80, 440, 800];
  s += seg(c, 80, 760, 1120, 760, 'rgba(255,255,255,.1)', 2);
  t.kpi.forEach((l, j) => { s += fit(c, KX[j], 908, l, 320, 28, 2, 36, { fill: C.fg70 }); });
  each((k) => [TRACE[k], OWNER[k], `${aware(k)}/${PEOPLE}`].map((v, j) => tx(c, KX[j], 862, num(c, v), { size: 84, font: 'serif', fill: WCOL[k] })).join(''));
  // the next morning
  s += rect(c, 80, 980, 1040, 150, { fill: 'none', stroke: EDGE, sw: 2, r: 14 }) + tx(c, 112, 1030, t.nextLabel, { size: 28, fill: STONE });
  each((k, i) => fit(c, 112, 1078, t.next[i], 976, 29, 2, 38, { fill: C.fg }));
  s += footer(c, t, 1192);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── 2. four lanes: the same age is not the same delay ─────────────────────
export const DAYS = 5;
const R_DEF = 2;
export const TEAMS = ['informatique', 'maintenance', 'generaux', 'achats'];
// constructed: the target, in working days, each team set for itself, and the day each of its tickets is closed
// (null = still open on the last day). Every ticket is opened on day 0.
export const DELAY = [1, 2, 3, 5];
export const CLOSED = [[1, 3, null], [1, null], [2, null], [3, null]];
// per team on day d: tickets still open, and how many of them are past the team's own target
export const board = (d) => TEAMS.map((k, i) => { const n = CLOSED[i].filter((x) => x === null || x > d).length; return { open: n, late: d > DELAY[i] ? n : 0 }; });
export const totals = (d) => board(d).reduce((a, r) => ({ open: a.open + r.open, late: a.late + r.late }), { open: 0, late: 0 });

export function retards(t, rtl, v0 = R_DEF) {
  const c = ctx(rtl); const P = 'tib'; const css = new Set(); const H = 1450;
  let s = head(c, t, H);
  css.add(`.${P}-t{transition:opacity .35s ease}div>svg .${P}-x{opacity:0}@keyframes ${P}-bl{0%,100%{opacity:.25}50%{opacity:1}}`);
  // a group shown for the listed days only
  const G = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const cls = `${P}-s${vs.join('')}`;
    css.add(`${vs.map((v) => `div[data-v="${v}"]>svg .${cls}`).join(',')}{opacity:1}`);
    return `<g class="${P}-t ${P}-x ${cls}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const not = (vs) => span(0, DAYS).filter((v) => !vs.includes(v));
  const XD = (d) => 430 + d * 124; const RY = (i) => 350 + i * 150; const END = 1112;
  // the day reached
  for (let d = 0; d <= DAYS; d += 1) {
    const tt = totals(d);
    s += G([d], fit(c, 80, 178, t.dayLine(d, tt.open, tt.late), 1040, 28, 1, 0, { fill: tt.late ? CORAL : SKY }), ` data-day="${d}" data-open="${tt.open}" data-late="${tt.late}"`);
    s += G(not([d]), tx(c, XD(d), 246, t.day(d), { size: 28, fill: STONE, anchor: 'middle' }));
    s += G([d], rect(c, XD(d) - 46, 262, 92, 618, { fill: 'rgba(242,181,68,.07)', stroke: 'rgba(242,181,68,.4)', sw: 2, r: 12 }) + tx(c, XD(d), 246, t.day(d), { size: 28, fill: AMBER, anchor: 'middle', weight: 500 }));
  }
  // one lane per team, with the gate of its own target
  TEAMS.forEach((k, i) => {
    const y = RY(i); const gx = Math.min(XD(DELAY[i]) + 62, END);
    s += seg(c, 80, y - 75, 1120, y - 75, 'rgba(255,255,255,.08)', 2);
    s += tx(c, 80, y - 22, t.teams[i], { size: 30, fill: C.fg, weight: 500 }) + tx(c, 80, y + 16, t.delay(DELAY[i]), { size: 28, fill: AMBER });
    if (END - gx > 4) s += rect(c, gx, y - 60, END - gx, 120, { fill: 'rgba(255,143,122,.08)', stroke: 'none', r: 6 });
    s += seg(c, XD(0) - 34, y, END, y, EDGE, 3) + seg(c, gx, y - 64, gx, y + 64, AMBER, 4, ' stroke-dasharray="9 7"');
    // the team's state, one line per distinct state
    const by = new Map();
    span(0, DAYS).forEach((d) => { const r = board(d)[i]; const key = `${r.open}|${r.late}`; by.set(key, [...(by.get(key) || []), d]); });
    by.forEach((ds, key) => { const [o, l] = key.split('|').map(Number); s += G(ds, tx(c, 80, y + 54, t.status(o, l), { size: 28, fill: o === 0 ? MINT : l ? CORAL : SKY })); });
    // the tickets
    const offs = CLOSED[i].length === 3 ? [-40, 0, 40] : [-24, 24];
    CLOSED[i].forEach((x, j) => {
      const ty = y + offs[j]; const last = x === null ? DAYS : x - 1;
      for (let d = 0; d <= last; d += 1) {
        const late = d > DELAY[i]; const col = late ? CORAL : SKY;
        let g = d ? seg(c, XD(0), ty, XD(d), ty, col, 3, ' opacity=".5"') : '';
        if (late) g += `<g class="${P}-an" style="animation:${P}-bl 1.4s ease-in-out infinite">` + ring(c, XD(d), ty, 19, CORAL, 3, '5 6') + '</g>';
        g += circle(c, XD(d), ty, 13, { fill: col, stroke: INK, sw: 2 });
        s += G([d], g, ` data-team="${k}" data-ticket="${j + 1}" data-age-days="${d}" data-late="${late ? 1 : 0}"`);
      }
      if (x !== null) {
        const col = x <= DELAY[i] ? MINT : STONE;
        s += G(span(x, DAYS), seg(c, XD(0), ty, XD(x), ty, col, 3, ' opacity=".4"') + circle(c, XD(x), ty, 15, { fill: NIGHT, stroke: col, sw: 3 }) + tick(c, XD(x), ty, 0.5, col, 4), ` data-team="${k}" data-ticket="${j + 1}" data-closed-day="${x}"`);
      }
    });
  });
  s += seg(c, 80, RY(TEAMS.length - 1) + 75, 1120, RY(TEAMS.length - 1) + 75, 'rgba(255,255,255,.08)', 2);
  // legend
  const LX = [80, 470, 830];
  s += circle(c, LX[0] + 14, 926, 13, { fill: SKY, stroke: INK, sw: 2 }) + tx(c, LX[0] + 42, 936, t.legend[0], { size: 28, fill: C.fg70 });
  s += circle(c, LX[1] + 14, 926, 13, { fill: CORAL, stroke: INK, sw: 2 }) + tx(c, LX[1] + 42, 936, t.legend[1], { size: 28, fill: C.fg70 });
  s += circle(c, LX[2] + 14, 926, 15, { fill: NIGHT, stroke: MINT, sw: 3 }) + tick(c, LX[2] + 14, 926, 0.5, MINT, 4) + tx(c, LX[2] + 42, 936, t.legend[2], { size: 28, fill: C.fg70 });
  s += seg(c, 94, 962, 94, 996, AMBER, 4, ' stroke-dasharray="9 7"') + tx(c, 122, 988, t.legend[3], { size: 28, fill: C.fg70 });
  // two counts, and what the manager sees
  s += tx(c, 152, 1082, t.kpi[0], { size: 30, fill: C.fg70 }) + tx(c, 692, 1082, t.kpi[1], { size: 30, fill: C.fg70 });
  s += rect(c, 80, 1130, 1040, 170, { fill: 'none', stroke: EDGE, sw: 2, r: 14 }) + tx(c, 112, 1180, t.seeLabel, { size: 28, fill: STONE });
  for (let d = 0; d <= DAYS; d += 1) {
    const tt = totals(d);
    s += G([d], tx(c, 80, 1092, num(c, tt.open), { size: 84, font: 'serif', fill: SKY }) + tx(c, 620, 1092, num(c, tt.late), { size: 84, font: 'serif', fill: tt.late ? CORAL : MINT })
      + fit(c, 112, 1228, t.see[d], 976, 29, 2, 38, { fill: C.fg }));
  }
  s += footer(c, t, 1360);
  return s + `<style>${[...css].join('')}${motionOff(P)}</style></svg>`;
}

// ── 3. the dashboard: six questions, and the fields each one needs ────────
export const FIELDS = ['categorie', 'site', 'equipement', 'cloture'];
export const Q_ON = ['categorie'];
// the fields each of the six questions needs
export const NEEDS = [['categorie'], ['site'], ['equipement'], ['categorie', 'cloture'], ['categorie', 'site'], ['equipement', 'cloture']];
export const answered = (st) => NEEDS.filter((n) => n.every((k) => st[k])).length;
const FCOL = { categorie: SKY, site: AMBER, equipement: VIOLET, cloture: MINT };
const FTINT = { categorie: 'rgba(143,199,255,.1)', site: 'rgba(242,181,68,.1)', equipement: 'rgba(195,177,255,.1)', cloture: 'rgba(94,224,181,.1)' };

export function questions(t, rtl, on0 = Q_ON) {
  const c = ctx(rtl); const P = 'tid'; const css = []; const H = 1440;
  let s = head(c, t, H);
  css.push(`.${P}-t{transition:opacity .4s ease}div>svg .${P}-x{opacity:0}div>svg .${P}-d{opacity:1}@keyframes ${P}-bl{0%,100%{opacity:.4}50%{opacity:1}}@keyframes ${P}-up{0%,8%{transform:scaleY(.2)}35%,100%{transform:scaleY(1)}}@keyframes ${P}-wide{0%,8%{transform:scaleX(.15)}35%,100%{transform:scaleX(1)}}`);
  FIELDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  NEEDS.forEach((n, i) => { const sel = `div${n.map((k) => `[data-t-${k}]`).join('')}>svg`; css.push(`${sel} .${P}-w${i}{opacity:1}${sel} .${P}-n${i}{opacity:0}`); });
  const has = (k) => on0.includes(k);
  const st0 = Object.fromEntries(FIELDS.map((k) => [k, has(k)]));
  const on = (k, inner) => `<g class="${P}-t ${P}-x ${P}-on-${k}" opacity="${has(k) ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-t ${P}-d ${P}-off-${k}" opacity="${has(k) ? 0 : 1}">${inner}</g>`;
  const blink = (inner, q = 0) => `<g class="${P}-an" style="animation:${P}-bl ${(1.6 + (q % 4) * 0.3).toFixed(1)}s ease-in-out infinite">${inner}</g>`;
  const upY = (q) => ` class="${P}-an" style="transform-box:fill-box;transform-origin:center bottom;animation:${P}-up 6s ease-out ${(q * 0.25).toFixed(2)}s infinite"`;
  const wideX = (q) => ` class="${P}-an" style="transform-box:fill-box;transform-origin:${c.rtl ? 'right' : 'left'} center;animation:${P}-wide 6s ease-out ${(q * 0.25).toFixed(2)}s infinite"`;
  // the four fields of a ticket
  s += tx(c, 80, 178, t.lead, { size: 28, fill: STONE });
  FIELDS.forEach((k, i) => {
    const x = 80 + i * 265; const col = FCOL[k];
    s += on(k, rect(c, x, 204, 245, 132, { fill: FTINT[k], stroke: col, sw: 4, r: 12 }) + circle(c, x + 122.5, 204, 11, { fill: col, stroke: '#000', sw: 4 }) + tx(c, x + 20, 306, t.values[i], { size: 28, fill: col }));
    s += off(k, rect(c, x, 204, 245, 132, { fill: 'none', stroke: EDGE, sw: 3, r: 12, dash: '7 8' }) + circle(c, x + 122.5, 204, 10, { fill: '#000', stroke: col, sw: 3 }) + tx(c, x + 20, 306, t.empty, { size: 28, fill: STONE }));
    s += `<g data-field="${k}">${tx(c, x + 20, 254, t.fields[i], { size: 28, fill: C.fg, weight: 500 })}</g>`;
  });
  // the dashboard and its six widgets
  s += rect(c, 80, 372, 1040, 812, { fill: PANEL, stroke: EDGE, sw: 2, r: 18 }) + tx(c, 112, 422, t.board, { size: 28, fill: STONE }) + [0, 1, 2].map((q) => circle(c, 1084 - q * 24, 412, 7, { fill: q === 0 ? MINT : EDGE })).join('');
  const chart = (i, x0, y0) => {
    if (i === 0) return [112, 58, 86, 40].map((h, q) => box(c, x0 + 26 + q * 62, y0 + 136 - h, 44, h, q === 0 ? SKY : 'rgba(143,199,255,.42)', upY(q))).join('') + seg(c, x0 + 10, y0 + 138, x0 + 270, y0 + 138, EDGE, 3);
    if (i === 1) return [130, 256, 180].map((w, q) => box(c, x0 + 12, y0 + 16 + q * 44, w, 28, q === 1 ? AMBER : 'rgba(242,181,68,.42)', wideX(q), 6)).join('');
    if (i === 2) return [8, 4, 2].map((n, q) => span(0, n - 1).map((d) => circle(c, x0 + 22 + d * 32, y0 + 28 + q * 44, 10, { fill: q === 0 ? VIOLET : 'rgba(195,177,255,.42)' })).join('')).map((row, q) => (q === 0 ? blink(row, 1) : row)).join('');
    if (i === 3) {
      const X = c.X(x0 + 140); const Y = y0 + 72;
      return `<circle cx="${f1(X)}" cy="${Y}" r="46" fill="none" stroke="${EDGE}" stroke-width="24"/><circle cx="${f1(X)}" cy="${Y}" r="46" fill="none" stroke="${MINT}" stroke-width="24" stroke-dasharray="181 289" transform="rotate(-90 ${f1(X)} ${Y})"/>` + blink(circle(c, x0 + 140, Y, 9, { fill: MINT }), 2);
    }
    if (i === 4) return span(0, 2).map((r) => span(0, 4).map((q) => (q === 2 ? blink(box(c, x0 + 8 + q * 54, y0 + 10 + r * 44, 46, 34, AMBER, '', 6), r) : box(c, x0 + 8 + q * 54, y0 + 10 + r * 44, 46, 34, 'rgba(58,70,84,.75)', '', 6))).join('')).join('');
    return seg(c, x0 + 8, y0 + 78, x0 + 272, y0 + 78, EDGE, 3) + [14, 104, 172, 220].map((dx) => circle(c, x0 + dx, y0 + 78, 10, { fill: VIOLET, stroke: INK, sw: 2 })).join('') + blink(ring(c, x0 + 257, y0 + 78, 30, CORAL, 3, '5 6'), 3) + [248, 266].map((dx) => circle(c, x0 + dx, y0 + 78, 10, { fill: CORAL, stroke: INK, sw: 2 })).join('');
  };
  NEEDS.forEach((need, i) => {
    const x = 104 + (i % 3) * 336; const y = 448 + Math.floor(i / 3) * 356; const live = need.every(has);
    s += `<g class="${P}-t ${P}-x ${P}-w${i}" data-question="${i + 1}" data-answered="1" opacity="${live ? 1 : 0}">${rect(c, x, y, 320, 340, { fill: 'rgba(94,224,181,.05)', stroke: MINT, sw: 3, r: 14 }) + chart(i, x + 20, y + 18)}</g>`;
    s += `<g class="${P}-t ${P}-d ${P}-n${i}" data-question="${i + 1}" data-answered="0" opacity="${live ? 0 : 1}">${rect(c, x, y, 320, 340, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '7 8' }) + rect(c, x + 20, y + 18, 280, 140, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '3 9' }) + tx(c, x + 160, y + 112, t.unknown, { size: 64, font: 'serif', fill: EDGE, anchor: 'middle' })}</g>`;
    need.forEach((k, q) => {
      s += on(k, circle(c, x + 32 + q * 34, y + 188, 10, { fill: FCOL[k] })) + off(k, circle(c, x + 32 + q * 34, y + 188, 9, { fill: 'none', stroke: FCOL[k], sw: 3 }));
    });
    s += `<g data-question="${i + 1}" data-needs="${need.join(' ')}">${fit(c, x + 20, y + 238, t.q[i], 270, 28, 3, 36, { fill: C.fg })}</g>`;
  });
  // how many questions the dashboard answers, for each of the sixteen combinations
  s += tx(c, 80, 1262, t.countLabel, { size: 30, fill: C.fg });
  const byCount = new Map();
  span(0, 15).forEach((m) => { const st = Object.fromEntries(FIELDS.map((k, i) => [k, !!((m >> i) & 1)])); const n = answered(st); byCount.set(n, [...(byCount.get(n) || []), m]); });
  const sel = (m) => `div${FIELDS.map((k, i) => ((m >> i) & 1 ? `[data-t-${k}]` : `:not([data-t-${k}])`)).join('')}>svg`;
  byCount.forEach((ms, n) => {
    css.push(`${ms.map((m) => `${sel(m)} .${P}-k${n}`).join(',')}{opacity:1}`);
    const col = n === NEEDS.length ? MINT : n >= 2 ? AMBER : CORAL;
    s += `<g class="${P}-t ${P}-x ${P}-k${n}" data-questions-answered="${n}" opacity="${n === answered(st0) ? 1 : 0}">${tx(c, 1120, 1276, num(c, `${n}/${NEEDS.length}`), { size: 84, font: 'serif', fill: col, anchor: 'end' })}</g>`;
  });
  s += footer(c, t, 1350);
  return s + `<style>${css.join('')}${motionOff(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above the figure) ─────────────
const lang = (l) => CTRL[l] || CTRL.fr;
export function canauxControls(locale) {
  const t = lang(locale).canaux;
  return { type: 'choice', label: t.label, default: W_DEF, options: WAYS.map((value, i) => ({ value, label: t.options[i] })), readout: (st) => t.say[WAYS.indexOf(st)] };
}
export function retardsControls(locale) {
  const t = lang(locale).retards;
  return { type: 'range', label: t.label, min: 0, max: DAYS, step: 1, default: R_DEF, format: (v) => t.format(v), readout: (v) => { const b = board(v); const tt = totals(v); return t.say(v, tt.open, tt.late, TEAMS.map((k, i) => (b[i].late ? t.teams[i] : null)).filter(Boolean)); } };
}
export function questionsControls(locale) {
  const t = lang(locale).questions;
  return { type: 'toggles', label: t.label, options: FIELDS.map((value, i) => ({ value, label: t.options[i], on: Q_ON.includes(value) })), readout: (st) => { const miss = FIELDS.map((k, i) => (st[k] ? -1 : i)).filter((i) => i >= 0); return miss.length === 0 ? t.all : miss.length === FIELDS.length ? t.none : t.say(answered(st), NEEDS.length, miss.map((i) => t.names[i])); } };
}
