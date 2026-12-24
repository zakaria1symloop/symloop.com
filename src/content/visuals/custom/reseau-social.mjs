// Bespoke animated figures for the 2027 post "Créer un réseau social" (community app: feed, messages, moderation, launch).
//  coverArt():     the cover; two rows of empty chairs, one person sitting, one question in a bubble.
//  densite():      reader-driven choice (data-choice: g12, g6, g3, g1): the same sixty members on more or fewer islands;
//                  one of them asks a question, a thread runs to each person able to read it.
//  fil():          reader-driven choice (data-choice: recent, groupes, attente, points): six cards that slide to their new
//                  place when the rule changes, with the reason written on each card.
//  signalement():  reader-driven toggles (data-t-danger, -regle, -deja, -appel): the path of a report, from the flag to the
//                  queue, to a person, to one or two doors, to a second reading.
//  ecritures():    reader-driven range (data-v, 0 to 5): a wall of a thousand pigeonholes that lights up with the followers.
//  immeubles():    reader-driven range (data-v, 1 to 6): two buildings, one window for five sign-ups, lit when they take part.
// Everything is a constructed example. Coordinates are logical and mirrored for Arabic. Animation is CSS only. A
// reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every
// group keeps the opacity and the transform written on it; animated overlays carry opacity 0. No text is under 30 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, big, DE, DE_OPT, DE_DEF, groups, inGroup, readers, answers,
  POSTS, FI_OPT, FI_DEF, mine, waiting, points, order, unseen, MO_OPT, MO_DEF,
  EC, fans, writes, cells, onOpen, IM,
} from './reseau-social-strings.mjs';

export const STRINGS = DRAWN;

const DUSK = '#1B1535';
const DUSK2 = '#2A2150';
const CREAM = '#FFF4E3';
const INK = '#1C1633';
const CORAL = '#FF7A5C';
const MINT = '#59D6AE';
const LEMON = '#FFD257';
const LILAC = '#A78BFA';
const AZUR = '#6CB8FF';
const PINK = '#FF9EC4';
const MUTE = '#6B6390';

const r1 = (n) => Number(n).toFixed(1);
const iso = (x) => '\u2066' + x + '\u2069';
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const way = (c, p, close = false) => `${p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ')}${close ? ' Z' : ''}`;
const poly = (c, p, fill, stroke = 'none', w = 0) => `<path d="${way(c, p, true)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const trail = (c, p, col, w, extra = '') => `<path d="${way(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u2066\u2069\u064B-\u0652]/g, '').length;
const fit = (c, str, width, size) => { const per = Math.floor(width / (size * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const end = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'end', ...o });
const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 132, t.header, 1050, { size: 32, fill: LEMON });
const foot = (c, t, y) => one(c, 80, y, t.line1, 1050, { size: 34, fill: C.fg }) + one(c, 80, y + 50, t.foot, 1050, { size: 31, fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-go{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const mv = (P, anim, inner, attrs = ' opacity="0"') => `<g class="${P}-mv" style="animation:${anim}"${attrs}>${inner}</g>`;
const picker = (P, css, k0) => (k, inner, extra = '') => { css.push(`div[data-choice="${k}"]>svg .${P}-${k}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${k}"${extra} opacity="${k === k0 ? 1 : 0}">${inner}</g>`; };
const ranger = (P, css, v0) => (name, list, inner, extra = '') => { css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${P}-${name}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${P}-${name}"${extra} opacity="${list.includes(v0) ? 1 : 0}">${inner}</g>`; };
// toggles: a group is shown when one of the conditions holds, e.g. when([{ danger: 1 }, { regle: 0 }], …)
const toggler = (P, css, s0) => { let n = 0; return (conds, inner) => { n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return `<g class="${P}-f ${P}-hid ${k}" opacity="${conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on)) ? 1 : 0}">${inner}</g>`; }; };

const SKIN = ['#E8B48E', '#C98A62', '#F0CBA6', '#A96F4A']; const HAIR = ['#2B1A14', '#51301E', '#17110F', '#6A4228'];
// a small bust: shoulders, head, hair; (x, y) is the middle of the head
const bust = (c, x, y, s, col, k = 0) => { const X = c.X(x); return `<path d="M ${r1(X - s * 1.5)} ${r1(y + s * 2.6)} v ${r1(-s * 0.5)} q 0 ${r1(-s * 0.95)} ${r1(s * 1.05)} ${r1(-s)} h ${r1(s * 0.9)} q ${r1(s * 1.05)} ${r1(s * 0.05)} ${r1(s * 1.05)} ${r1(s)} v ${r1(s * 0.5)} Z" fill="${col}"/>` + circle(c, x, y, s, { fill: SKIN[k % 4] }) + `<path d="M ${r1(X - s * 1.06)} ${r1(y)} a ${r1(s * 1.06)} ${r1(s * 1.06)} 0 0 1 ${r1(s * 2.12)} 0 q ${r1(-s * 1.06)} ${r1(-s * 0.7)} ${r1(-s * 2.12)} 0 Z" fill="${HAIR[k % 4]}"/>`; };
const bubble = (c, x, y, w, h, fill, tail) => rect(c, x, y, w, h, { fill, stroke: 'none', r: Math.min(26, h / 2) }) + poly(c, [[tail - 18, y + h - 3], [tail + 18, y + h - 3], [tail - 6, y + h + 28]], fill);
const tick = (c, x, y, s, col, w = 6) => { const d = c.rtl ? -1 : 1; return trail(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.7], [x + d * s, y - s * 0.75]], col, w); };
const flag = (c, x, y, s, col) => seg(c, x, y, x, y + s * 1.7, col, s * 0.18) + poly(c, [[x, y], [x + s * 1.1, y + s * 0.38], [x, y + s * 0.85]], col, col, 3);

// ── cover ─────────────────────────────────────────────────────────────────
function chair(c, x, y, s, col, dim) {
  const w = 74 * s; const d = dim ? 0.62 : 1;
  return `<g opacity="${d}">${rect(c, x - w / 2, y - 128 * s, w, 60 * s, { fill: col, stroke: 'none', r: 12 * s })}${seg(c, x - w * 0.36, y - 70 * s, x - w * 0.36, y - 40 * s, col, 7 * s)}${seg(c, x + w * 0.36, y - 70 * s, x + w * 0.36, y - 40 * s, col, 7 * s)}${rect(c, x - w * 0.56, y - 44 * s, w * 1.12, 17 * s, { fill: col, stroke: 'none', r: 8 * s })}${seg(c, x - w * 0.46, y - 26 * s, x - w * 0.54, y + 26 * s, col, 8 * s)}${seg(c, x + w * 0.46, y - 26 * s, x + w * 0.54, y + 26 * s, col, 8 * s)}</g>`;
}
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'rs0'; const H = 670; const css = `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + rect(c, 0, 0, 1200, H, { fill: DUSK, stroke: 'none' });
  // the floor, and a pool of light where somebody sits
  s += rect(c, 0, 452, 1200, 218, { fill: DUSK2, stroke: 'none' }) + poly(c, [[840, 0], [930, 0], [1130, 640], [640, 640]], 'rgba(255,210,87,0.10)') + `<ellipse cx="${c.X(885)}" cy="640" rx="246" ry="36" fill="rgba(255,210,87,0.22)"/>`;
  const COL = [CORAL, MINT, LILAC, AZUR, PINK, LEMON];
  span(0, 9).forEach((i) => { const x = 74 + i * 117; if (Math.abs(x - 885) > 88) s += chair(c, x, 522, 0.86, COL[(i * 2 + 1) % 6], true); });
  span(0, 7).forEach((i) => { const x = 82 + i * 160.6; if (i !== 5) s += chair(c, x, 624, 1.18, COL[(i * 5) % 6], i !== 4 && i !== 6); });
  const px = 885; s += chair(c, px, 624, 1.18, LEMON, false) + `<path d="M ${c.X(px) - 40} 584 v -66 q 2 -34 30 -36 h 20 q 28 2 30 36 v 66 Z" fill="${CORAL}"/>` + rect(c, px - 40, 566, 80, 28, { fill: INK, stroke: 'none', r: 12 }) + seg(c, px - 26, 590, px - 26, 642, INK, 20) + seg(c, px + 26, 590, px + 26, 642, INK, 20) + circle(c, px, 446, 33, { fill: SKIN[0] }) + `<path d="M ${c.X(px) - 36} 446 a 36 36 0 0 1 72 0 q -36 -22 -72 0 Z" fill="${HAIR[0]}"/>`;
  s += bubble(c, 714, 288, 404, 92, CREAM, 880) + mid(c, 916, 348, t.ask, 390, { size: 40, fill: INK, weight: 600 });
  s += mv(P, `${P}-b 2.6s ease-in-out infinite`, rect(c, 706, 280, 420, 108, { stroke: LEMON, sw: 5, r: 32 }));
  s += one(c, 80, 78, t.eyebrow, 800, { fill: LEMON }) + end(c, 1130, 78, 'symloop.com', 240, { fill: C.fg55 });
  t.title.forEach((l, k) => { s += one(c, 80, 194 + k * 98, l, 640, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, k) => { s += one(c, 700, 146 + k * 45, l, 470, { size: 32, fill: 'rgba(255,255,255,0.86)' }); });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. sixty members on twelve, six, three islands or one ─────────────────
export function densite(t, rtl, k0 = DE_DEF) {
  const c = ctx(rtl); const P = 'rsd'; const H = 1130; const css = [base(P), `@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`]; const only = picker(P, css, k0); let s = top(c, t, H);
  s += rect(c, 80, 166, 1040, 640, { fill: DUSK, stroke: 'none', r: 28 });
  const GEO = { g12: [4, 3, 94, 40], g6: [3, 2, 146, 41], g3: [3, 1, 168, 34], g1: [1, 1, 306, 36.5] }; const TINT = [LILAC, AZUR, PINK, CORAL, MINT, LEMON];
  const spot = (cx, cy, i, k) => { const r = k * Math.sqrt(i); const a = i * 2.39996 + 0.5; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  DE_OPT.forEach((o) => {
    const [cols, rows, R, k] = GEO[o]; const n = inGroup(o); const ask = o === 'g12' ? 5 : o === 'g6' ? 1 : o === 'g3' ? 1 : 0; let g = '';
    span(0, groups(o) - 1).forEach((j) => {
      const cx = 80 + ((j % cols) + 0.5) * (1040 / cols); const cy = 166 + (Math.floor(j / cols) + 0.5) * (640 / rows); const on = j === ask;
      g += circle(c, cx, cy, R, { fill: on ? '#33285F' : '#241C45', stroke: on ? LEMON : 'rgba(255,255,255,0.10)', sw: on ? 4 : 2 });
      if (on) g += `<g class="${P}-mv" style="animation:${P}-l 1.6s linear infinite" fill="none" stroke="${LEMON}" stroke-width="2.5" stroke-dasharray="5 7" opacity="0.75">${span(1, n - 1).map((i) => { const [x, y] = spot(cx, cy, i, k); return `<path d="M ${r1(c.X(cx))} ${r1(cy)} L ${r1(c.X(x))} ${r1(y)}"/>`; }).join('')}</g>`;
      span(on ? 1 : 0, n - 1).forEach((i) => { const [x, y] = spot(cx, cy, i, k); g += `<g opacity="${on ? 1 : 0.42}">${circle(c, x, y, 13, { fill: on ? MINT : TINT[j % 6], stroke: on ? INK : 'none', sw: 2 })}</g>`; });
      if (on) g += circle(c, cx, cy, 25, { fill: LEMON, stroke: INK, sw: 4 }) + mid(c, cx, cy + 14, rtl ? '؟' : '?', 60, { size: 40, fill: INK, weight: 700 }) + mv(P, `${P}-b 1.8s ease-in-out infinite`, circle(c, cx, cy, 34, { stroke: CREAM, sw: 4 }));
    });
    const a = answers(o); const X = [80, 372, 872];
    [[DE.members, t.big[0], C.fg], [readers(o), t.big[1], MINT], [a, a > 1 ? t.many : t.big[2], a ? LEMON : CORAL]].forEach(([v, w, col], i) => { g += one(c, X[i], 908, fig(c, v), 160, { size: 84, font: 'serif', fill: col }) + one(c, X[i], 958, w, [280, 480, 250][i], { size: 35, fill: col }); });
    s += only(o, g, ` data-readers="${readers(o)}" data-answers="${a}"`);
  });
  return s + foot(c, t, 1034) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 2. six cards that slide when the rule changes ─────────────────────────
export function fil(t, rtl, k0 = FI_DEF) {
  const c = ctx(rtl); const P = 'rsf'; const H = 1244; const css = [base(P), `.${P}-go{transition:transform .7s cubic-bezier(.3,.9,.3,1)}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`]; const only = picker(P, css, k0); let s = top(c, t, H);
  const Y0 = 172; const ST = 140; const HH = 122; const GAP = 74; const yOf = (o, pos) => Y0 + pos * ST + (o === 'recent' && pos >= unseen ? GAP : 0);
  const COL = { olive: MINT, tomato: CORAL, bees: LEMON, tools: AZUR };
  FI_OPT.forEach((o) => { s += only(o, span(0, 5).map((p) => mid(c, 104, yOf(o, p) + 80, fig(c, p + 1), 50, { size: 52, font: 'serif', fill: p ? C.fg55 : LEMON })).join('') + (o === 'recent' ? seg(c, 150, Y0 + unseen * ST + 26, 380, Y0 + unseen * ST + 26, MINT, 4) + seg(c, 890, Y0 + unseen * ST + 26, 1120, Y0 + unseen * ST + 26, MINT, 4) + mid(c, 635, Y0 + unseen * ST + 38, t.done, 490, { size: 36, fill: MINT, weight: 600 }) : ''), ` data-order="${order(o).join(' ')}"`); });
  POSTS.forEach((p, i) => {
    const pos = Object.fromEntries(FI_OPT.map((o) => [o, order(o).indexOf(i)])); FI_OPT.forEach((o) => css.push(`div[data-choice="${o}"]>svg .${P}-c${i}{transform:translateY(${yOf(o, pos[o])}px)}`));
    let g = rect(c, 150, 0, 970, HH, { fill: CREAM, stroke: 'none', r: 22 }) + rect(c, 150, 22, 10, HH - 44, { fill: COL[p.group], stroke: 'none', r: 5 }) + circle(c, 220, 61, 40, { fill: COL[p.group] }) + bust(c, 220, 50, 15, INK, i);
    g += one(c, 282, 54, t.titles[p.id], 560, { size: 38, fill: INK, weight: 600 }) + one(c, 282, 98, `${t.group[p.group]} · ${t.ago[p.min]} · ${t.rep(p.rep)}`, 580, { size: 31, fill: '#5B5377' });
    const tag = { recent: [t.ago[p.min], p.min < 90], groupes: [mine(p) ? t.yours : t.other, mine(p)], attente: [waiting(p) ? t.none : t.rep(p.rep), waiting(p)], points: [t.pts(points(p)), points(p) >= 3] };
    FI_OPT.forEach((o) => { const [w, on] = tag[o]; g += only(o, rect(c, 868, 32, 232, 58, { fill: on ? INK : 'none', stroke: on ? INK : '#B9AFCB', sw: 3, r: 29 }) + mid(c, 984, 72, w, 226, { size: 31, fill: on ? LEMON : '#5B5377', weight: on ? 600 : 400 })); });
    s += `<g class="${P}-go ${P}-c${i}" transform="translate(0 ${yOf(k0, pos[k0])})">${g}</g>`;
  });
  // a soft frame on the first place, whatever the rule
  s += mv(P, `${P}-b 2.4s ease-in-out infinite`, rect(c, 143, Y0 - 7, 984, HH + 14, { stroke: LEMON, sw: 6, r: 28 }));
  return s + foot(c, t, 1150) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 3. the path of a report ───────────────────────────────────────────────
export function signalement(t, rtl, s0 = MO_DEF) {
  const c = ctx(rtl); const P = 'rsm'; const H = 1420; const css = [base(P), `@keyframes ${P}-l{to{stroke-dashoffset:-48}}@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`]; const when = toggler(P, css, s0); let s = top(c, t, H);
  const run = (p, col) => `<g class="${P}-mv" style="animation:${P}-l 1.5s linear infinite">` + trail(c, p, col, 7, ' stroke-dasharray="10 14"') + '</g>';
  // the post, and the two taps
  s += run([[590, 262], [668, 262]], CORAL);
  s += rect(c, 80, 172, 500, 190, { fill: CREAM, stroke: 'none', r: 26 }) + circle(c, 144, 230, 36, { fill: PINK }) + bust(c, 144, 220, 14, INK, 1) + rect(c, 200, 206, 190, 18, { fill: '#C9BFD9', stroke: 'none', r: 9 }) + rect(c, 200, 238, 120, 14, { fill: '#DED5E8', stroke: 'none', r: 7 }) + flag(c, 520, 200, 30, CORAL);
  const veil = [{ danger: 1 }]; s += when([{ danger: 0 }], [0, 1].map((i) => rect(c, 110, 284 + i * 32, i ? 300 : 430, 16, { fill: '#8D83A6', stroke: 'none', r: 8 })).join('')) + when(veil, rect(c, 100, 276, 460, 68, { fill: INK, stroke: 'none', r: 14 }));
  s += when([{ danger: 0 }], one(c, 80, 408, t.seen, 500, { size: 34, fill: MINT })) + when(veil, one(c, 80, 408, t.veil, 500, { size: 34, fill: CORAL }) + seg(c, 130, 310, 530, 310, CORAL, 5, ' stroke-dasharray="3 14"'));
  s += when([{ deja: 1 }], circle(c, 174, 256, 19, { fill: LEMON, stroke: INK, sw: 3 }) + mid(c, 174, 266, '!', 30, { size: 30, fill: INK, weight: 700 }));
  t.tap.forEach((w, i) => { s += rect(c, 680, 172 + i * 100, 440, 82, { fill: DUSK2, stroke: i ? LILAC : CORAL, sw: 3, r: 41 }) + circle(c, 724, 213 + i * 100, 27, { fill: i ? LILAC : CORAL }) + mid(c, 724, 225 + i * 100, fig(c, i + 1), 50, { size: 34, fill: INK, weight: 700 }) + one(c, 770, 225 + i * 100, w, 336, { size: 35, fill: C.fg }); });
  s += one(c, 690, 408, t.taps, 420, { size: 34, fill: C.fg70 });
  // the queue of five tickets, and ours
  const TX = (i) => 470 + (i - 1) * 132; const QY = 470; s += rect(c, 80, QY, 1040, 150, { fill: DUSK, stroke: 'none', r: 26 }) + one(c, 112, QY + 66, t.queue, 330, { size: 38, font: 'serif', fill: C.fg });
  const ticket = (x, col, ours) => rect(c, x, QY + 28, 108, 94, { fill: col, stroke: 'none', r: 14 }) + (ours ? flag(c, x + 42, QY + 48, 28, INK) : rect(c, x + 20, QY + 56, 68, 10, { fill: 'rgba(255,255,255,0.35)', stroke: 'none', r: 5 }) + rect(c, x + 20, QY + 82, 44, 10, { fill: 'rgba(255,255,255,0.22)', stroke: 'none', r: 5 }));
  [[0, 4], [1, 1]].forEach(([d, pos]) => { s += when([{ danger: d }], one(c, 112, QY + 114, t.rank[pos], 330, { size: 35, fill: d ? CORAL : LEMON, weight: 600 }) + span(1, 5).map((i) => ticket(TX(i), i === pos ? (d ? CORAL : LEMON) : MUTE, i === pos)).join('') + mv(P, `${P}-b 2s ease-in-out infinite`, rect(c, TX(pos) - 7, QY + 21, 122, 108, { stroke: CREAM, sw: 5, r: 19 }))); });
  // a person decides
  const HY = 700; s += run([[600, 626], [600, 668]], LEMON) + rect(c, 80, 676, 1040, 170, { fill: LEMON, stroke: 'none', r: 26 }) + circle(c, 196, 762, 66, { fill: '#FFF1C4' }) + bust(c, 196, HY + 34, 27, LILAC, 0) + one(c, 300, HY + 48, t.human[0], 560, { size: 48, font: 'serif', fill: INK }) + one(c, 300, HY + 104, t.human[1], 560, { size: 48, font: 'serif', fill: INK });
  s += rect(c, 880, 706, 200, 110, { fill: '#FFF1C4', stroke: 'none', r: 14 }) + [0, 1, 2].map((i) => rect(c, 904, 728 + i * 26, [150, 118, 136][i], 12, { fill: '#D9B64A', stroke: 'none', r: 6 })).join('');
  // four doors
  const DO = ['rien', 'masquer', 'avertir', 'suspendre']; const DC = { rien: MINT, masquer: LILAC, avertir: AZUR, suspendre: CORAL }; const DX = (i) => 80 + i * 265; const DY = 922; const DW = 245; const DH = 190;
  const conds = { rien: [{ regle: 0 }], masquer: [{ regle: 1 }], avertir: [{ regle: 1, deja: 0 }], suspendre: [{ regle: 1, deja: 1 }] };
  const shut = { rien: [{ regle: 1 }], masquer: [{ regle: 0 }], avertir: [{ regle: 0 }, { deja: 1 }], suspendre: [{ regle: 0 }, { deja: 0 }] };
  DO.forEach((k, i) => {
    const m = DX(i) + DW / 2; const face = (on) => rect(c, DX(i), DY, DW, DH, { fill: on ? DC[k] : 'none', stroke: on ? DC[k] : 'rgba(255,255,255,0.22)', sw: 3, r: 24 }) + circle(c, DX(i) + DW - 30, DY + 34, 8, { fill: on ? INK : 'rgba(255,255,255,0.28)' }) + [0, 1].map((j) => one(c, DX(i) + 24, DY + 88 + j * 46, t.door[k][j], 200, { size: 36, fill: on ? INK : C.fg55, weight: on ? 600 : 300 })).join('');
    s += when(conds[k], run([[m, 850], [m, 914]], DC[k]) + face(1)) + when(shut[k], face(0));
  });
  // the second reading, then the log
  s += when([{ regle: 1, appel: 1 }], rect(c, 80, 1142, 1040, 74, { fill: CREAM, stroke: 'none', r: 37 }) + circle(c, 124, 1179, 25, { fill: AZUR }) + bust(c, 124, 1172, 9, INK, 2) + one(c, 170, 1191, t.again, 920, { size: 36, fill: INK, weight: 600 }));
  s += when([{ appel: 0 }], rect(c, 80, 1142, 1040, 74, { stroke: 'rgba(255,255,255,0.22)', sw: 3, r: 37 }) + one(c, 170, 1191, t.calm, 920, { size: 36, fill: C.fg55 }));
  s += when([{ regle: 0, appel: 1 }], rect(c, 80, 1142, 1040, 74, { stroke: AZUR, sw: 3, r: 37 }) + circle(c, 124, 1179, 25, { fill: AZUR }) + bust(c, 124, 1172, 9, INK, 2) + one(c, 170, 1191, t.moot, 920, { size: 36, fill: C.fg }));
  s += [0, 1, 2].map((i) => rect(c, 80, 1244 + i * 13, 36, 6, { fill: LEMON, stroke: 'none', r: 3 })).join('') + one(c, 140, 1272, t.log, 960, { size: 34, fill: LEMON });
  return s + foot(c, t, 1338) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 4. a wall of a thousand pigeonholes ───────────────────────────────────
export function ecritures(t, rtl, v0 = EC.def) {
  const c = ctx(rtl); const P = 'rse'; const H = 1244; const css = [base(P), `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}@keyframes ${P}-u{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`]; const show = ranger(P, css, v0); const vs = span(EC.min, EC.max); let s = top(c, t, H);
  const N = (n) => fig(c, big(t.lang, n));
  // the sum, written large: posts × followers = writes
  const EX = [150, 470, 910]; s += mid(c, 262, 250, rtl ? iso('×') : '×', 60, { size: 60, fill: C.fg55 }) + mid(c, 690, 250, rtl ? iso('=') : '=', 60, { size: 60, fill: C.fg55 }) + mid(c, EX[0], 254, fig(c, EC.posts), 130, { size: 92, font: 'serif', fill: CORAL });
  t.eq.forEach((w, i) => { s += mid(c, EX[i], 304, w, [210, 300, 400][i], { size: 35, fill: C.fg70 }); });
  // the wall
  const X0 = 100; const Y0 = 348; const U = 20; const id = `${P}-p`; const on = `${P}-q`;
  s += `<defs><pattern id="${id}" x="${X0}" y="${Y0}" width="${U}" height="${U}" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="16" height="16" rx="3" fill="#2F2657"/></pattern><pattern id="${on}" x="${X0}" y="${Y0}" width="${U}" height="${U}" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="16" height="16" rx="3" fill="${LEMON}"/><path d="M 5 7 L 10 11 L 15 7" fill="none" stroke="${INK}" stroke-width="1.6"/></pattern></defs>`;
  s += rect(c, 80, Y0 - 16, 1040, EC.rows * U + 32, { fill: DUSK, stroke: 'none', r: 18 }) + `<rect x="${X0}" y="${Y0}" width="${EC.cols * U}" height="${EC.rows * U}" fill="url(#${id})"/>`;
  const fillWall = (n) => { const full = Math.floor(n / EC.cols); const left = n % EC.cols; return (full ? `<rect x="${X0}" y="${Y0}" width="${EC.cols * U}" height="${full * U}" fill="url(#${on})"/>` : '') + (left ? `<rect x="${c.RX(X0, left * U)}" y="${Y0 + full * U}" width="${left * U}" height="${U}" fill="url(#${on})"/>` : ''); };
  vs.forEach((v) => {
    const w = writes(v); const o = onOpen(v);
    s += show(`v${v}`, [v], mid(c, EX[1], 254, N(fans(v)), 360, { size: 92, font: 'serif', fill: AZUR }) + mid(c, EX[2], 254, N(w), 400, { size: 92, font: 'serif', fill: LEMON }) + fillWall(cells(v))
      + [[80, t.post, t.w(big(t.lang, w)), t.r1, !o, LEMON], [610, t.open, t.w(EC.posts), t.r2, o, MINT]].map(([x, a, b, d, pick, col]) => rect(c, x, 862, 510, 232, { fill: pick ? col : 'none', stroke: pick ? col : 'rgba(255,255,255,0.25)', sw: 3, r: 24 }) + one(c, x + 30, 922, a, 460, { size: 39, font: 'serif', fill: pick ? INK : C.fg70 }) + one(c, x + 30, 976, b, 460, { size: 35, fill: pick ? INK : C.fg70, weight: 500 }) + one(c, x + 30, 1022, d, 470, { size: 32, fill: pick ? INK : C.fg70 }) + (pick ? tick(c, x + 48, 1058, 12, INK, 6) + one(c, x + 78, 1070, t.pick, 400, { size: 34, fill: INK, weight: 700 }) : '')).join(''), ` data-cells="${cells(v)}"`);
  });
  s += mv(P, `${P}-b 2.2s ease-in-out infinite`, `<rect x="${c.RX(X0 - 1, U + 2)}" y="${Y0 - 1}" width="${U + 2}" height="${U + 2}" rx="5" fill="none" stroke="${CORAL}" stroke-width="4"/>`);
  s += rect(c, 100, 792, 32, 32, { fill: LEMON, stroke: 'none', r: 6 }) + trail(c, [[106, 802], [116, 811], [126, 802]], INK, 3) + one(c, 150, 820, t.cell, 900, { size: 34, fill: C.fg70 });
  return s + foot(c, t, 1156) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── 5. two buildings, one window for five sign-ups ────────────────────────
export function immeubles(t, rtl, v0 = IM.def) {
  const c = ctx(rtl); const P = 'rsi'; const H = 1290; const css = [base(P), `@keyframes ${P}-b{0%,100%{opacity:0}50%{opacity:1}}`]; const show = ranger(P, css, v0); const vs = span(IM.min, IM.max); let s = top(c, t, H);
  s += rect(c, 80, 166, 1040, 720, { fill: DUSK, stroke: 'none', r: 28 }) + circle(c, 600, 262, 34, { fill: CREAM }) + circle(c, 614, 252, 30, { fill: DUSK }) + [[130, 300], [560, 380], [690, 420], [1080, 300], [640, 540], [880, 330], [980, 420], [740, 340]].map(([x, y]) => circle(c, x, y, 3, { fill: 'rgba(255,255,255,0.6)' })).join('') + rect(c, 80, 846, 1040, 40, { fill: DUSK2, stroke: 'none', r: 20 });
  const G = 848; const PX = 31; const PY = 45; const BW = IM.cols * PX + 26; const FL = 62; const key = (i) => (i * 7919 + 13) % 9973;
  [['tous', 100, MUTE], ['portes', 640, '#4B3F86']].forEach(([k, x, wall]) => {
    const { all, act } = IM[k]; const n = all.map((a) => a / IM.unit); const lit = act.map((a) => a / IM.unit);
    s += one(c, x, 216, t.name[k], 470, { size: 40, font: 'serif', fill: C.fg });
    // the walls grow with the sign-ups
    vs.forEach((v, j) => { const h = Math.ceil(n[j] / IM.cols) * PY + FL + 18; s += show(`b${k}${v}`, [v], rect(c, x, G - h, BW, h, { fill: '#352A66', stroke: 'none', r: 10 }) + rect(c, x - 8, G - h - 8, BW + 16, 16, { fill: wall, stroke: 'none', r: 6 })); });
    s += rect(c, x + BW / 2 - 26, G - 50, 52, 50, { fill: k === 'tous' ? '#19132F' : LEMON, stroke: 'none', r: 6 });
    const at = (i) => [x + 13 + (i % IM.cols) * PX + 4, G - FL - (Math.floor(i / IM.cols) + 1) * PY + 6];
    // dark windows, by the week they appear
    vs.forEach((v, j) => { const from = j ? n[j - 1] : 0; s += show(`n${k}${v}`, vs.filter((z) => z >= v), span(from, n[j] - 1).map((i) => { const [a, b] = at(i); return `<rect x="${r1(c.RX(a, 23))}" y="${b}" width="23" height="33" rx="3" fill="#1A1433"/>`; }).join('')); });
    vs.forEach((v, j) => {
      const pick = span(0, n[j] - 1).sort((a, b) => key(a) - key(b)).slice(0, lit[j]);
      s += show(`l${k}${v}`, [v], pick.map((i, z) => { const [a, b] = at(i); const w = `<rect x="${r1(c.RX(a, 23))}" y="${b}" width="23" height="33" rx="3" fill="${LEMON}"/>` + circle(c, a + 11.5, b + 17, 5, { fill: INK }) + `<path d="M ${r1(c.X(a + 11.5) - 8)} ${b + 33} q 0 -10 8 -10 q 8 0 8 10 Z" fill="${INK}"/>`; return z % 4 === 1 ? w + mv(P, `${P}-b ${2 + (z % 3) * 0.7}s ease-in-out infinite`, `<rect x="${r1(c.RX(a - 3, 29))}" y="${b - 3}" width="29" height="39" rx="5" fill="none" stroke="${CREAM}" stroke-width="3"/>`) : w; }).join(''), ` data-lit="${lit[j]}" data-all="${n[j]}"`)
        + show(`t${k}${v}`, [v], one(c, x, 950, t.all(all[j]), 480, { size: 42, fill: C.fg70 }) + one(c, x, 1012, t.act(act[j]), 480, { size: 54, font: 'serif', fill: LEMON }));
    });
  });
  // the week, as six steps
  vs.forEach((v) => { s += show(`k${v}`, [v], one(c, 80, 1100, t.week(v), 300, { size: 40, fill: C.fg, weight: 500 }) + vs.map((z) => rect(c, 380 + (z - 1) * 124, 1074, 110, 26, { fill: z <= v ? CORAL : 'none', stroke: z <= v ? CORAL : 'rgba(255,255,255,0.3)', sw: 3, r: 13 })).join('')); });
  s += rect(c, 74, 1124, 35, 45, { fill: '#4B3F86', stroke: 'none', r: 5 }) + rect(c, 80, 1130, 23, 33, { fill: '#1A1433', stroke: 'none', r: 3 }) + one(c, 120, 1158, t.key[0], 420, { size: 33, fill: C.fg70 }) + rect(c, 640, 1130, 23, 33, { fill: LEMON, stroke: 'none', r: 3 }) + one(c, 680, 1158, t.key[1], 420, { size: 33, fill: LEMON });
  return s + foot(c, t, 1218) + `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const choice = (w, opts, def) => ({ type: 'choice', label: w.label, default: def, options: opts.map((value, i) => ({ value, label: w.options[i] })), readout: (v) => w.say(v) });
const range = (w, Q) => ({ type: 'range', label: w.label, min: Q.min, max: Q.max, step: 1, default: Q.def, format: (v) => w.format(v), readout: (v) => w.say(v) });
export const densiteControls = (locale) => choice(words(locale).densite, DE_OPT, DE_DEF);
export const filControls = (locale) => choice(words(locale).fil, FI_OPT, FI_DEF);
export const ecrituresControls = (locale) => range(words(locale).ecritures, EC);
export const immeublesControls = (locale) => range(words(locale).immeubles, IM);
export function signalementControls(locale) {
  const w = words(locale).signalement;
  return { type: 'toggles', label: w.label, options: MO_OPT.map((value, i) => ({ value, label: w.options[i], on: MO_DEF[value] })), readout: (v) => w.say(v) };
}
