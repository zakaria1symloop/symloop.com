// Bespoke animated figures for the 2027 post "Créer un site WordPress en Algérie" (WordPress, a rented shop
// platform or a custom site: how to choose). Three families of tools are compared, never a named tool's conditions.
//  coverArt(): the cover; three small houses on one ground (one owned, one rented, one still under scaffolding) and
//              the three ways of having a site.
//  maison():   reader-driven choice (data-choice): the site drawn as a house with six numbered things (address plate =
//              domain name, land = hosting, walls = software or code, roof and door = design, furniture = content,
//              safe = customers and orders). For the chosen way each thing is drawn as owned (solid), rented (running
//              dashes) or "yours if written / to check" = HOLD. A cart beside the house carries the numbered boxes you
//              take with you the day you leave = TAKE. Six rows under the house say the same in words.
//  besoins():  reader-driven toggles (data-t-*): six needs. Three towers, one per way, stand on one ground; each need
//              is a floor in a fixed slot, drawn as ready in the tool (tick), an add-on to check (plus) or to build
//              (scaffold hatch) = FIT. A need that is off leaves a dashed empty slot. The ground floor (pages and
//              blog) is always there, so the figure reads before any toggle is touched.
//  pile():     reader-driven range (data-v, 5 to 30, step 5): extensions installed on one site. A leaning pile of
//              bricks, five per row, stands on the core software and the theme; each brick has an update dot, bolts
//              mark parts that can clash; a phone fills with bars (weight of the page, no unit). Three counters =
//              load(v): extensions, updates to try each month (one per extension, an assumption of the drawing) and
//              pairs n(n-1)/2 (arithmetic). A panel says what the month's work is at that size.
// Nothing here is a measurement: no price, no plan, no loading time, no market figure, and nothing about what a named
// tool supports in a country. Coordinates are logical and mirrored for Arabic; glyphs are drawn around the mirrored
// point, never flipped. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './sitewp-strings.mjs';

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
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__swOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__swOver) globalThis.__swOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
// letters that take room on the line: direction marks and Arabic short-vowel signs take none
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
// one centred line of at most `chars` characters: reported when longer
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__swOver) globalThis.__swOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
// one line that starts at x and must hold in `chars` characters: reported when longer
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__swOver) globalThis.__swOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: MINT });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const plus = (c, x, y, col, w = 4, k = 9) => seg(c, x - k, y, x + k, y, col, w) + seg(c, x, y - k, x, y + k, col, w);
// a numbered badge: the same number names one thing on the house, in the rows and on the boxes
const badge = (c, x, y, n, col, fillCol = DEEP) => circle(c, x, y, 19, { fill: fillCol, stroke: col, sw: 3 }) + say(c, x, y + 10, fig(c, n), { size: 28, anchor: 'middle', fill: col, weight: 500 });
// a small house around a centre on a base line: walls and a roof
const hut = (c, cx, by, w, col, o = {}) => {
  const h = w * 0.62; const { fill = 'none', dash = '', sw = 4 } = o;
  return rect(c, cx - w / 2, by - h, w, h, { fill, stroke: col, sw, r: 4, dash })
    + poly(c, [[cx - w / 2 - 10, by - h], [cx, by - h - w * 0.42], [cx + w / 2 + 10, by - h]], { fill, stroke: col, sw, dash })
    + rect(c, cx - w * 0.1, by - h * 0.52, w * 0.2, h * 0.52, { fill: 'none', stroke: col, sw: 3, r: 3 });
};

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'swc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: MINT }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // one ground, three houses: owned, rented, still being built
  s += rect(c, 80, 600, 460, 12, { fill: WOOD, stroke: 'none', r: 6 });
  s += hut(c, 160, 600, 112, MINT, { fill: tint(MINT, 0.16) }) + circle(c, 160, 500, 16, { fill: MINT }) + tick(c, 160, 500, DEEP, 4, 0.8);
  s += `<g class="${P}-mv" style="animation:${P}-run 1.6s linear infinite">${hut(c, 310, 600, 112, AMBER, { fill: tint(AMBER, 0.07), dash: '10 8' })}</g>`;
  s += hut(c, 460, 600, 112, SKY, { fill: tint(SKY, 0.1) });
  // the scaffold beside the third house
  s += seg(c, 532, 600, 532, 470, VIOLET, 3) + seg(c, 518, 560, 546, 560, VIOLET, 3) + seg(c, 518, 520, 546, 520, VIOLET, 3) + seg(c, 518, 480, 546, 480, VIOLET, 3);
  s += `<g class="${P}-mv" style="animation:${P}-beat 2.2s ease-in-out infinite">${circle(c, 460, 500, 16, { fill: 'none', stroke: VIOLET, sw: 3 })}${plus(c, 460, 500, VIOLET, 4, 8)}</g>`;
  // the three ways
  s += say(c, 1120, 400, t.here, { size: 28, fill: C.fg70, anchor: 'end' });
  const KC = [MINT, AMBER, SKY];
  t.chips.forEach((label, i) => {
    const y = 424 + i * 72;
    s += rect(c, 600, y, 520, 58, { fill: tint(KC[i], 0.1), stroke: KC[i], sw: 2, r: 12 }) + rect(c, 600, y, 12, 58, { fill: KC[i], stroke: 'none', r: 6 }) + say(c, 636, y + 39, label, { size: 30, fill: C.fg, weight: 500 });
  });
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-36}}@keyframes ${P}-beat{0%,100%{opacity:.35}50%{opacity:1}}${calm(P)}</style></svg>`;
}

// ── 1. the site as a house: what is yours, what is rented, what you take away ──
export const WAYS = ['installe', 'loue', 'mesure'];
const W_DEF = 'installe';
export const PARTS = ['domaine', 'hebergement', 'logiciel', 'design', 'contenu', 'donnees'];
// constructed, by family of tools: own = yours, rent = rented, writ = yours if it is written, or to check
export const HOLD = {
  installe: { domaine: 'own', hebergement: 'rent', logiciel: 'own', design: 'writ', contenu: 'own', donnees: 'own' },
  loue: { domaine: 'own', hebergement: 'rent', logiciel: 'rent', design: 'rent', contenu: 'own', donnees: 'writ' },
  mesure: { domaine: 'own', hebergement: 'rent', logiciel: 'writ', design: 'writ', contenu: 'own', donnees: 'own' },
};
// what goes on the cart the day you leave
export const TAKE = {
  installe: ['domaine', 'logiciel', 'design', 'contenu', 'donnees'],
  loue: ['domaine', 'contenu', 'donnees'],
  mesure: ['domaine', 'logiciel', 'design', 'contenu', 'donnees'],
};
const HCOL = { own: MINT, rent: AMBER, writ: SKY };
const KINDS = ['own', 'rent', 'writ'];

export function maison(t, rtl, m0 = W_DEF) {
  const c = ctx(rtl); const P = 'swm'; const css = []; const H = 1380;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-run{to{stroke-dashoffset:-36}}@keyframes ${P}-beat{0%,100%{opacity:.4}50%{opacity:1}}@keyframes ${P}-roll{to{stroke-dashoffset:-48}}`);
  WAYS.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  const waysOf = (part, kind) => WAYS.filter((m) => HOLD[m][part] === kind);
  WAYS.forEach((m, k) => { s += when([m], put(c, 80, 178, t.lead[k], 1040, 28, 1, 0, { fill: C.fg }), ` data-way="${m}" data-things-taken-away-on-leaving="${TAKE[m].length}" data-things-in-all="${PARTS.length}"`); });
  // a part drawn once per kind of holding; rented parts carry running dashes
  const look = (kind) => ({ col: HCOL[kind], fill: tint(HCOL[kind], kind === 'rent' ? 0.07 : 0.15), dash: kind === 'rent' ? '10 8' : '' });
  const held = (part, draw) => KINDS.map((kind) => {
    const ms = waysOf(part, kind); if (!ms.length) return '';
    const inner = draw(look(kind), kind);
    return when(ms, kind === 'rent' ? `<g class="${P}-mv" style="animation:${P}-run 1.8s linear infinite">${inner}</g>` : inner, ` data-thing="${part}" data-held="${kind === 'own' ? 'yours' : kind === 'rent' ? 'rented' : 'yours-if-written-or-to-check'}"`);
  }).join('');
  const num = (part, x, y) => KINDS.map((kind) => when(waysOf(part, kind), kind === 'writ' ? `<g class="${P}-mv" style="animation:${P}-beat 2.2s ease-in-out infinite">${badge(c, x, y, PARTS.indexOf(part) + 1, HCOL[kind])}</g>` : badge(c, x, y, PARTS.indexOf(part) + 1, HCOL[kind]))).join('');
  // 2 · the land = hosting
  s += held('hebergement', (k) => rect(c, 110, 548, 640, 38, { fill: k.fill, stroke: k.col, sw: 3, r: 8, dash: k.dash }));
  // 3 · the walls = software or code
  s += held('logiciel', (k) => rect(c, 300, 350, 400, 198, { fill: k.fill, stroke: k.col, sw: 4, r: 4, dash: k.dash }));
  // 4 · the roof and the door = design
  s += held('design', (k) => poly(c, [[272, 350], [500, 236], [728, 350]], { fill: k.fill, stroke: k.col, sw: 4, dash: k.dash })
    + rect(c, 464, 452, 72, 96, { fill: k.fill, stroke: k.col, sw: 3, r: 6, dash: k.dash }) + circle(c, 522, 502, 5, { fill: k.col }));
  // 5 · the furniture = content
  s += held('contenu', (k) => rect(c, 326, 404, 104, 64, { fill: k.fill, stroke: k.col, sw: 3, r: 4, dash: k.dash })
    + seg(c, 352, 412, 352, 460, k.col, 4) + seg(c, 374, 412, 374, 460, k.col, 4) + seg(c, 396, 418, 408, 460, k.col, 4)
    + seg(c, 326, 530, 430, 530, k.col, 4) + seg(c, 340, 530, 340, 546, k.col, 3) + seg(c, 416, 530, 416, 546, k.col, 3));
  // 6 · the safe = customers and orders
  s += held('donnees', (k) => rect(c, 572, 444, 96, 96, { fill: k.fill, stroke: k.col, sw: 3, r: 10, dash: k.dash })
    + circle(c, 620, 492, 22, { fill: 'none', stroke: k.col, sw: 3 }) + seg(c, 620, 492, 634, 478, k.col, 4));
  // 1 · the address plate = domain name
  s += held('domaine', (k) => seg(c, 190, 548, 190, 456, k.col, 4) + rect(c, 132, 404, 116, 52, { fill: k.fill, stroke: k.col, sw: 3, r: 8, dash: k.dash })
    + seg(c, 148, 422, 232, 422, k.col, 4) + seg(c, 148, 440, 208, 440, k.col, 4));
  s += num('domaine', 190, 372) + num('hebergement', 136, 567) + num('logiciel', 334, 378) + num('design', 500, 306) + num('contenu', 378, 498) + num('donnees', 620, 414);
  // the cart: the numbered boxes you take with you
  s += mid(c, 945, 254, t.cart, 21, { fill: C.fg70 });
  s += path(c, [[734, 500], [796, 500]], MIST, 3, ' stroke-dasharray="4 10"') + poly(c, [[784, 491], [798, 500], [784, 509]], { fill: MIST });
  PARTS.forEach((part, i) => {
    const x = 806 + (i % 3) * 96; const y = 292 + Math.floor(i / 3) * 84; const yes = WAYS.filter((m) => TAKE[m].includes(part)); const no = WAYS.filter((m) => !TAKE[m].includes(part));
    s += when(yes, rect(c, x, y, 84, 68, { fill: tint(MINT, 0.16), stroke: MINT, sw: 3, r: 8 }) + seg(c, x + 8, y + 16, x + 76, y + 16, MINT, 2) + say(c, x + 42, y + 52, fig(c, i + 1), { size: 30, anchor: 'middle', fill: C.fg, weight: 500 }), ` data-thing="${part}" data-taken-away-on-leaving="1"`);
    s += when(no, rect(c, x, y, 84, 68, { fill: 'none', stroke: EDGE, sw: 2, r: 8, dash: '8 8' }) + say(c, x + 42, y + 52, fig(c, i + 1), { size: 30, anchor: 'middle', fill: GHOST }), ` data-thing="${part}" data-taken-away-on-leaving="0"`);
  });
  s += rect(c, 794, 464, 300, 14, { fill: WOOD, stroke: 'none', r: 7 }) + seg(c, 1094, 471, 1112, 420, WOOD, 6);
  s += circle(c, 846, 500, 20, { fill: DEEP, stroke: MIST, sw: 4 }) + circle(c, 846, 500, 5, { fill: MIST }) + circle(c, 1042, 500, 20, { fill: DEEP, stroke: MIST, sw: 4 }) + circle(c, 1042, 500, 5, { fill: MIST });
  s += `<g class="${P}-mv" style="animation:${P}-roll 1.4s linear infinite">${seg(c, 780, 526, 1120, 526, MIST, 3, ' stroke-dasharray="14 10"')}</g>`;
  WAYS.forEach((m) => { s += when([m], mid(c, 945, 580, t.count(TAKE[m].length), 21, { fill: TAKE[m].length > 3 ? MINT : AMBER, weight: 500 })); });
  // six rows: the same six things in words
  const LY = 612; const RH = 68;
  s += rect(c, 80, LY, 1040, RH * 6 + 24, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 });
  PARTS.forEach((part, i) => {
    const y = LY + 12 + i * RH;
    if (i) s += seg(c, 104, y, 1096, y, EDGE, 2);
    s += num(part, 122, y + 34) + one(c, 156, y + 44, t.parts[i], 22, { fill: C.fg, weight: 500 });
    WAYS.forEach((m) => { s += when([m], put(c, 470, y + 44, t.hold[m][i], 630, 28, 1, 0, { fill: HCOL[HOLD[m][part]] }), ` data-way="${m}" data-thing="${part}"`); });
  });
  // the day you leave
  const VY = LY + RH * 6 + 24 + 16;
  s += rect(c, 80, VY, 1040, 176, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, VY, 12, 176, { fill: VIOLET, stroke: 'none', r: 6 }) + put(c, 112, VY + 48, t.leaveLabel, 980, 28, 1, 0, { fill: VIOLET, weight: 500 });
  WAYS.forEach((m, k) => { s += when([m], put(c, 112, VY + 96, t.leave[k], 980, 28, 2, 40, { fill: C.fg }), ` data-way="${m}" data-the-day-you-leave="1"`); });
  s += foot(c, t, VY + 176 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. six needs, three towers ────────────────────────────────────────────
export const NEEDS = ['boutique', 'livraison', 'langues', 'compte', 'reservation', 'marketplace'];
export const N_ON = ['boutique', 'livraison'];
// constructed, by family of tools: ready in the tool, an add-on to check, or to build. `base` is the ground floor.
export const FIT = {
  installe: { base: 'ready', boutique: 'add', livraison: 'add', langues: 'add', compte: 'build', reservation: 'add', marketplace: 'build' },
  loue: { base: 'ready', boutique: 'ready', livraison: 'add', langues: 'add', compte: 'build', reservation: 'add', marketplace: 'build' },
  mesure: { base: 'build', boutique: 'build', livraison: 'build', langues: 'build', compte: 'build', reservation: 'build', marketplace: 'build' },
};
const FCOL = { ready: MINT, add: AMBER, build: VIOLET };
// how many of the needs that are on fall in each kind, for one way
export const tally = (way, st) => NEEDS.reduce((n, k) => { if (st[k]) n[FIT[way][k]] += 1; return n; }, { ready: 0, add: 0, build: 0 });

export function besoins(t, rtl, on0 = N_ON) {
  const c = ctx(rtl); const P = 'swb'; const css = []; const H = 1166;
  const st0 = Object.fromEntries(NEEDS.map((k) => [k, on0.includes(k)]));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-run{to{stroke-dashoffset:-32}}@keyframes ${P}-beat{0%,100%{opacity:.4}50%{opacity:1}}`);
  NEEDS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-need="${k}" data-asked-for="1"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-need="${k}" data-asked-for="0"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  const TX = [80, 440, 800]; const TW = 320; const FH = 88; const PITCH = 96; const GY = 960;
  // the mark of each kind: a tick, a plus, a scaffold hatch
  const mark = (kind, x, y, k = 0) => {
    const col = FCOL[kind];
    if (kind === 'ready') return circle(c, x, y, 15, { fill: col }) + tick(c, x, y, DEEP, 4, 0.8);
    if (kind === 'add') return `<g class="${P}-mv" style="animation:${P}-beat ${(2 + (k % 3) * 0.4).toFixed(1)}s ease-in-out infinite">${circle(c, x, y, 15, { fill: 'none', stroke: col, sw: 3 })}${plus(c, x, y, col, 4, 8)}</g>`;
    return `<g class="${P}-mv" style="animation:${P}-run ${(1.4 + (k % 3) * 0.3).toFixed(1)}s linear infinite">${seg(c, x - 16, y + 14, x - 2, y - 14, col, 4, ' stroke-dasharray="8 8"')}${seg(c, x - 2, y + 14, x + 12, y - 14, col, 4, ' stroke-dasharray="8 8"')}${seg(c, x + 12, y + 14, x + 26, y - 14, col, 4, ' stroke-dasharray="8 8"')}</g>`;
  };
  const floor = (kind, x, y, name, word, k) => {
    const col = FCOL[kind];
    return rect(c, x, y, TW, FH, { fill: tint(col, kind === 'ready' ? 0.16 : 0.09), stroke: col, sw: 3, r: 10, dash: kind === 'add' ? '12 7' : '' })
      + one(c, x + 18, y + 36, name, 21, { fill: C.fg, weight: 500 }) + one(c, x + 18, y + 72, word, 18, { fill: col })
      + mark(kind, x + TW - (kind === 'build' ? 44 : 30), y + 62, k);
  };
  s += rect(c, 60, GY + 4, 1080, 10, { fill: WOOD, stroke: 'none', r: 5 });
  WAYS.forEach((way, q) => {
    const x = TX[q];
    s += mid(c, x + TW / 2, 262, t.ways[q], 22, { fill: C.fg, weight: 500 }) + seg(c, x + 40, 276, x + TW - 40, 276, MIST, 3);
    // the ground floor is always there
    s += `<g data-way="${way}" data-need="pages-and-blog" data-kind="${FIT[way].base}">${floor(FIT[way].base, x, GY - FH, t.base, t.words[FIT[way].base], q)}</g>`;
    NEEDS.forEach((k, i) => {
      const y = GY - FH - (i + 1) * PITCH; const kind = FIT[way][k];
      s += on(k, floor(kind, x, y, t.needs[i], t.words[kind], i + q), ` data-way="${way}" data-kind="${kind === 'ready' ? 'ready-in-the-tool' : kind === 'add' ? 'add-on-to-check' : 'to-build'}"`);
      s += off(k, rect(c, x, y, TW, FH, { fill: 'none', stroke: EDGE, sw: 2, r: 10, dash: '6 10' }) + one(c, x + 18, y + 54, t.needs[i], 21, { fill: 'rgba(255,255,255,.28)' }), ` data-way="${way}"`);
    });
  });
  // the three kinds, named once under the ground
  ['ready', 'add', 'build'].forEach((kind, q) => {
    const x = TX[q];
    s += mark(kind, x + (kind === 'build' ? 20 : 18), 1012, q) + one(c, x + 56, 1022, t.words[kind], 18, { fill: FCOL[kind] });
  });
  s += foot(c, t, 1088);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. extensions pile up ─────────────────────────────────────────────────
export const V_MIN = 5;
export const V_MAX = 30;
export const V_STEP = 5;
const V_DEF = 20;
export const SIZES = Array.from({ length: (V_MAX - V_MIN) / V_STEP + 1 }, (_, q) => V_MIN + q * V_STEP);
export const PER_ROW = 5; // bricks drawn on one row of the pile
export const EASY = 10; // constructed: up to this many extensions, one person handles the month's work on a fixed date
// constructed: one update per extension each month (an assumption); pairs among v extensions = v(v-1)/2 (arithmetic)
export const load = (v) => ({ rows: v / PER_ROW, updates: v, pairs: (v * (v - 1)) / 2, level: v / PER_ROW - 1, easy: v <= EASY });
const LEAN = [0, 4, 12, 26, 46, 72];
const WCOL = [MINT, MINT, AMBER, AMBER, CORAL, CORAL];

export function pile(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'swp'; const H = 1280;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:1}50%{opacity:.25}}@keyframes ${P}-sway{0%,100%{transform:rotate(-0.7deg)}50%{transform:rotate(0.9deg)}}@keyframes ${P}-spin{to{transform:rotate(360deg)}}`];
  // a group shown for the listed sizes only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  SIZES.forEach((v) => { const k = load(v); s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-extensions-installed="${v}" data-updates-to-try-each-month-if-each-publishes-one="${k.updates}" data-possible-pairs-of-extensions="${k.pairs}" data-one-person-handles-it-on-a-fixed-date="${k.easy ? 1 : 0}"`); });
  // what the pile stands on: the core software, then the theme
  s += rect(c, 110, 640, 520, 52, { fill: PANEL, stroke: MIST, sw: 3, r: 8 }) + mid(c, 370, 676, t.core, 30, { fill: MIST });
  s += rect(c, 130, 584, 480, 48, { fill: tint(VIOLET, 0.12), stroke: VIOLET, sw: 3, r: 8 }) + mid(c, 370, 618, t.theme, 28, { fill: VIOLET });
  // the bricks: five per row, each row a little further off its base
  for (let r = 0; r < V_MAX / PER_ROW; r += 1) {
    const y = 532 - r * 50; const x0 = 134 + LEAN[r];
    s += at(SIZES.filter((v) => load(v).rows <= r), rect(c, x0, y, 472, 44, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '6 10' }), ` data-row="${r + 1}" data-present="0"`);
    let g = '';
    for (let j = 0; j < PER_ROW; j += 1) {
      const x = x0 + j * 96;
      g += rect(c, x, y, 88, 44, { fill: tint(SKY, 0.14), stroke: SKY, sw: 2, r: 6 }) + seg(c, x + 12, y + 22, x + 48, y + 22, SKY, 4);
      g += `<g class="${P}-mv" style="animation:${P}-beat ${(1.8 + ((r + j) % 4) * 0.4).toFixed(1)}s ease-in-out infinite">${circle(c, x + 70, y + 22, 8, { fill: AMBER })}</g>`;
    }
    // bolts where two parts can get in each other's way: more of them on every new row
    for (let j = 0; j < Math.min(r, PER_ROW); j += 1) {
      const x = x0 + j * 96 + 30;
      g += `<g class="${P}-mv" style="animation:${P}-beat ${(1.3 + (j % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${path(c, [[x + 8, y + 34], [x - 4, y + 44], [x + 10, y + 46], [x - 2, y + 58]], CORAL, 5)}</g>`;
    }
    const row = r >= 3 ? `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:50% 100%;animation:${P}-sway ${(4 + (r % 2)).toFixed(1)}s ease-in-out infinite">${g}</g>` : g;
    s += at(SIZES.filter((v) => load(v).rows > r), row, ` data-row="${r + 1}" data-present="1" data-extensions="${PER_ROW}"`);
  }
  // the phone: the page gets heavier, with no unit
  s += mid(c, 945, 222, t.phone, 21, { fill: C.fg70 });
  s += rect(c, 820, 240, 250, 420, { fill: DEEP, stroke: MIST, sw: 4, r: 30 }) + seg(c, 915, 262, 975, 262, MIST, 5);
  for (let q = 0; q < SIZES.length; q += 1) {
    const y = 596 - q * 54;
    s += at(SIZES.filter((v) => load(v).level < q), rect(c, 846, y, 198, 42, { fill: 'none', stroke: EDGE, sw: 2, r: 6, dash: '6 10' }));
    s += at(SIZES.filter((v) => load(v).level >= q), rect(c, 846, y, 198, 42, { fill: tint(WCOL[q], 0.3), stroke: WCOL[q], sw: 2, r: 6 }) + seg(c, 860, y + 21, 860 + 40 + q * 24, y + 21, WCOL[q], 5));
  }
  s += at(SIZES.filter((v) => load(v).level >= 3), `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-spin 2.4s linear infinite"><circle cx="${r1(c.X(945))}" cy="292" r="15" fill="none" stroke="${CORAL}" stroke-width="5" stroke-dasharray="20 14"/></g>`, ' data-the-page-is-slow-to-open="1"');
  SIZES.forEach((v, q) => { s += at([v], mid(c, 945, 706, t.weights[q], 21, { fill: WCOL[q], weight: 500 }), ` data-weight-of-the-page-on-a-phone="${q + 1}-of-${SIZES.length}-no-unit"`); });
  // three counters
  const CY = 740; const KC = [SKY, AMBER, CORAL];
  ['v', 'updates', 'pairs'].forEach((key, j) => {
    const x = 80 + j * 350;
    SIZES.forEach((v) => { s += at([v], say(c, x, CY + 54, fig(c, key === 'v' ? v : load(v)[key]), { size: 60, font: 'serif', fill: KC[j] })); });
    s += one(c, x, CY + 94, t.kinds[j][0], 24, { fill: KC[j] }) + one(c, x, CY + 128, t.kinds[j][1], 24, { fill: C.fg70 });
  });
  // the month's work at that size
  const TY = 900;
  s += rect(c, 80, TY, 1040, 236, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 236, { fill: AMBER, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.sheetLabel, 980, 28, 1, 0, { fill: AMBER, weight: 500 });
  SIZES.forEach((v, q) => { s += at([v], put(c, 112, TY + 104, t.sheet[q], 980, 30, 2, 42, { fill: C.fg, weight: 500 })); });
  s += at(SIZES.filter((v) => load(v).easy), put(c, 112, TY + 204, t.fit(true), 980, 28, 1, 0, { fill: MINT }));
  s += at(SIZES.filter((v) => !load(v).easy), put(c, 112, TY + 204, t.fit(false), 980, 28, 1, 0, { fill: CORAL }));
  s += foot(c, t, TY + 236 + 62);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function maisonControls(locale) {
  const t = words(locale).maison;
  return { type: 'choice', label: t.label, default: W_DEF, options: WAYS.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[WAYS.indexOf(m)] };
}
export function besoinsControls(locale) {
  const t = words(locale).besoins;
  return { type: 'toggles', label: t.label, options: NEEDS.map((value, i) => ({ value, label: t.options[i], on: N_ON.includes(value) })),
    readout: (st) => {
      const on = NEEDS.filter((k) => st[k]);
      if (!on.length) return t.none;
      return t.say(on.map((k) => t.names[k]), on.length, Object.fromEntries(WAYS.map((w) => [w, tally(w, st)])));
    } };
}
export function pileControls(locale) {
  const t = words(locale).pile; const d = drawn(locale).pile;
  return { type: 'range', label: t.label, min: V_MIN, max: V_MAX, step: V_STEP, default: V_DEF, format: (v) => t.format(v),
    readout: (v) => { const k = load(v); const q = SIZES.indexOf(v); return t.say(v, k, d.sheet[q], d.fit(k.easy), d.weights[q]); } };
}
