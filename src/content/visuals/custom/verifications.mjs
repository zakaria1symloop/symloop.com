// Bespoke animated figures for the 2027 post "Meilleure société de développement en Algérie : 10 vérifications"
// (what a development company's site shows is a claim until it is checked somewhere the company does not control).
//  coverArt():   the cover; a company site with four claims (certificate, apps, stars, partner badge), a magnifier
//                that moves from one claim to the next, and the four places outside the site where each is checked.
//  montre():     reader-driven choice (data-choice): what the site shows (certificate, portfolio, logos, reviews,
//                badge, team). Six tiles at the top, the chosen one lit; below, four cards: what the site shows, the
//                signal to avoid, where to check in two minutes, what a good answer looks like.
//  certificat(): the path of a certificate check in four steps (the logo on the site, the PDF with its number, the
//                public registry, the certification body), a dot travelling down the steps.
//  comptes():    two ways of publishing four clients' apps, side by side: one account (the provider's) or one account
//                per client with the provider as an invited member; the developer name underlined on every app.
//  portfolio():  reader-driven range (data-v, 0 to 8): a portfolio of eight apps; v of them sit under the provider's
//                single account, the others under their client's own account. A split bar, two counters and what it
//                tells the buyer (mem(v)).
//  preuves():    reader-driven toggles (data-t-*): the ten checks of the post; each proof obtained lights a segment of
//                the bar and turns its card from "unknown" to "obtained".
// Every name ("Studio X", clients A to H, apps A to H), number and certificate reference is invented. Coordinates
// are logical and mirrored for Arabic; shapes are drawn around the mirrored point, never flipped as a block.
// Animation is CSS only. A state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own
// (the JPG) every group keeps the opacity written on it. No text is under 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './verifications-strings.mjs';

export const STRINGS = DRAWN;

const PANEL = '#11161D';
const DEEP = '#06080C';
const BODY = '#1B222B';
const EDGE = '#3A4654';
const MIST = '#C4CDD7';
const STEEL = '#8E9AA9';
const PAPER = '#F4F0E8';
const SKY = '#7DB8FF';
const TEAL = '#4FD1C5';
const SAND = '#E9C46A';
const CORAL = '#FF8A65';
const LILAC = '#C3A6FF';
const LIME = '#A8E07E';
const GOLD = '#F2B544';
const ROSE = '#FF6B81';
const OKC = '#6EE7A8';
const ICE = '#9AD0EC';
const FAINT = 'rgba(255,255,255,.34)';

const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? '⁦' + n + '⁩' : String(n));
const tint = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
const seg = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const pts = (c, p) => p.map(([x, y], k) => `${k ? 'L' : 'M'} ${r1(c.X(x))} ${r1(y)}`).join(' ');
const poly = (c, p, o = {}) => `<path d="${pts(c, p)} Z" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 0}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const path = (c, p, col, w = 3, extra = '') => `<path d="${pts(c, p)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const arc = (cx, cy, r, a0, a1, n = 20) => Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__vfOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__vfOver) globalThis.__vfOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const room = (str) => String(str).replace(/[⁦⁩ً-ْ]/g, '').length;
const mid = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__vfOver) globalThis.__vfOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, anchor: 'middle', ...o });
};
const one = (c, x, y, str, chars, o = {}) => {
  if (room(str) > chars && globalThis.__vfOver) globalThis.__vfOver.push(`>${chars} chars | ${str}`);
  return say(c, x, y, str, { size: 28, ...o });
};
const top = (c, t, H) => {
  if (room(t.title) > 48 && globalThis.__vfOver) globalThis.__vfOver.push(`>48 chars (title) | ${t.title}`);
  return open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: GOLD });
};
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const tick = (c, x, y, col, w = 5, k = 1) => { const X = c.X(x); return `<path d="M ${r1(X - 10 * k)} ${y} L ${r1(X - 3 * k)} ${r1(y + 8 * k)} L ${r1(X + 11 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const mv = (P, anim, inner, extra = '') => `<g class="${P}-mv" style="${extra}animation:${anim}">${inner}</g>`;

// ── small drawn things, centred on (x, y), scale k ─────────────────────────
// a certificate seal with two ribbon tails (from y - 22 k to y + 40 k)
const soft = (col, a) => (col.startsWith('#') ? tint(col, a) : col);
const seal = (c, x, y, col, k = 1) => poly(c, [[x - 12 * k, y + 10 * k], [x - 20 * k, y + 40 * k], [x - 7 * k, y + 32 * k], [x, y + 18 * k]], { fill: soft(col, 0.6) })
  + poly(c, [[x + 12 * k, y + 10 * k], [x + 20 * k, y + 40 * k], [x + 7 * k, y + 32 * k], [x, y + 18 * k]], { fill: soft(col, 0.6) })
  + circle(c, x, y, 22 * k, { fill: DEEP, stroke: col, sw: 3 }) + circle(c, x, y, 13 * k, { fill: 'none', stroke: col, sw: 2 });
// a phone with an app on screen
const phone = (c, x, y, col, k = 1) => rect(c, x - 17 * k, y - 28 * k, 34 * k, 56 * k, { fill: 'none', stroke: col, sw: 3, r: 7 * k })
  + rect(c, x - 9 * k, y - 16 * k, 18 * k, 18 * k, { fill: col, stroke: 'none', r: 4 * k }) + seg(c, x - 6 * k, y + 18 * k, x + 6 * k, y + 18 * k, col, 3);
// a browser window with an "open" arrow
const browser = (c, x, y, col, k = 1) => rect(c, x - 28 * k, y - 22 * k, 56 * k, 44 * k, { fill: 'none', stroke: col, sw: 3, r: 5 * k }) + seg(c, x - 28 * k, y - 10 * k, x + 28 * k, y - 10 * k, col, 2)
  + path(c, [[x - 8 * k, y + 12 * k], [x + 10 * k, y - 4 * k]], col, 3) + path(c, [[x, y - 4 * k], [x + 10 * k, y - 4 * k], [x + 10 * k, y + 6 * k]], col, 3);
// four client logos
const logos = (c, x, y, col, k = 1) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j], n) => (n % 3 ? rect(c, x + i * 14 * k - 10 * k, y + j * 14 * k - 10 * k, 20 * k, 20 * k, { fill: 'none', stroke: col, sw: 3, r: 4 * k }) : circle(c, x + i * 14 * k, y + j * 14 * k, 10 * k, { fill: 'none', stroke: col, sw: 3 }))).join('');
// a five-pointed star
const star = (c, x, y, col, k = 1, fill = 'none') => poly(c, Array.from({ length: 10 }, (_, n) => { const a = ((90 + n * 36) * Math.PI) / 180; const r = (n % 2 ? 11 : 26) * k; return [x + r * Math.cos(a), y - r * Math.sin(a) + 2 * k]; }), { fill, stroke: col, sw: 3 });
// a partner badge (a shield)
const shield = (c, x, y, col, k = 1) => poly(c, [[x, y - 26 * k], [x + 22 * k, y - 17 * k], [x + 19 * k, y + 8 * k], [x, y + 26 * k], [x - 19 * k, y + 8 * k], [x - 22 * k, y - 17 * k]], { stroke: col, sw: 3 }) + tick(c, x, y, col, 3, 0.8);
// two people
const team = (c, x, y, col, k = 1) => [-13, 13].map((d) => circle(c, x + d * k, y - 10 * k, 8 * k, { fill: 'none', stroke: col, sw: 3 }) + path(c, arc(x + d * k, y + 20 * k, 15 * k, 180, 0, 10), col, 3)).join('');
// a quote: a page with lines and a framed scope
const quote = (c, x, y, col, k = 1) => rect(c, x - 20 * k, y - 26 * k, 40 * k, 52 * k, { fill: 'none', stroke: col, sw: 3, r: 4 * k }) + [-14, -5, 4].map((d) => seg(c, x - 11 * k, y + d * k, x + 11 * k, y + d * k, col, 2)).join('') + seg(c, x - 11 * k, y + 15 * k, x + 4 * k, y + 15 * k, col, 4);
// a screen playing a demo
const demo = (c, x, y, col, k = 1) => rect(c, x - 28 * k, y - 22 * k, 56 * k, 36 * k, { fill: 'none', stroke: col, sw: 3, r: 4 * k }) + seg(c, x, y + 14 * k, x, y + 24 * k, col, 3) + seg(c, x - 12 * k, y + 24 * k, x + 12 * k, y + 24 * k, col, 3)
  + poly(c, [[x - 6 * k, y - 13 * k], [x + 9 * k, y - 4 * k], [x - 6 * k, y + 5 * k]], { fill: col });
// a key
const key = (c, x, y, col, k = 1) => circle(c, x - 14 * k, y, 11 * k, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x - 3 * k, y, x + 26 * k, y, col, 3) + seg(c, x + 18 * k, y, x + 18 * k, y + 9 * k, col, 3) + seg(c, x + 25 * k, y, x + 25 * k, y + 7 * k, col, 3);
// a magnifier
const lens = (c, x, y, col, k = 1) => circle(c, x - 5 * k, y - 5 * k, 15 * k, { fill: 'none', stroke: col, sw: 3 }) + seg(c, x + 6 * k, y + 6 * k, x + 18 * k, y + 18 * k, col, 4);
// an envelope
const mail = (c, x, y, col, k = 1) => rect(c, x - 26 * k, y - 18 * k, 52 * k, 36 * k, { fill: 'none', stroke: col, sw: 3, r: 4 * k }) + path(c, [[x - 26 * k, y - 16 * k], [x, y + 4 * k], [x + 26 * k, y - 16 * k]], col, 3);
// a person (an invited member)
const person = (c, x, y, col, k = 1) => circle(c, x, y - 7 * k, 7 * k, { fill: 'none', stroke: col, sw: 2.5 }) + path(c, arc(x, y + 16 * k, 12 * k, 180, 0, 8), col, 2.5);

const ICON = { certificat: seal, comptes: phone, portfolio: phone, projets: browser, logos, avis: star, badge: shield, equipe: team, devis: quote, demos: demo, propriete: key };
// the seal is drawn lower than its centre; lift it so every icon looks centred
const icon = (c, k, x, y, col, s = 1) => (k === 'certificat' ? seal(c, x, y - 9 * s, col, s * 0.85) : ICON[k](c, x, y, col, s));

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'vfk'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: GOLD }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 168 + i * 66, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 290 + i * 40, l, { size: 30, fill: C.fg70 }); });
  // the company's site, with four claims
  s += rect(c, 80, 372, 440, 278, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + rect(c, 80, 372, 440, 44, { fill: BODY, stroke: 'none', r: 14 });
  [ROSE, SAND, OKC].forEach((col, i) => { s += circle(c, 104 + i * 20, 394, 6, { fill: col }); });
  s += one(c, 172, 404, t.site, 18, { fill: C.fg55 });
  const KEYS = ['certificat', 'portfolio', 'avis', 'badge'];
  const COLS = [SAND, SKY, CORAL, TEAL];
  KEYS.forEach((k, i) => {
    const y = 428 + i * 54;
    s += rect(c, 96, y, 408, 46, { fill: DEEP, stroke: EDGE, sw: 1.5, r: 8 }) + icon(c, k, 122, y + 23, COLS[i], 0.62) + one(c, 150, y + 33, t.claims[i], 21, { fill: C.fg });
    s += circle(c, 478, y + 23, 15, { fill: tint(SAND, 0.15), stroke: SAND, sw: 2 }) + mid(c, 478, y + 33, '?', 1, { fill: SAND, weight: 600 });
    // the arrow to the place where this claim is checked
    s += mv(P, `${P}-run 1.4s linear infinite`, seg(c, 520, y + 23, 626, y + 23, COLS[i], 3, ' stroke-dasharray="8 6"'));
    s += poly(c, [[626, y + 15], [638, y + 23], [626, y + 31]], { fill: COLS[i] });
    // the place outside the site, and the tick obtained there
    s += rect(c, 646, y, 474, 46, { fill: tint(COLS[i], 0.1), stroke: COLS[i], sw: 2, r: 8 }) + one(c, 668, y + 33, t.places[i], 27, { fill: C.fg });
    s += mv(P, `${P}-pop 6s ease-out ${(i * 1.4).toFixed(1)}s infinite both`, circle(c, 1094, y + 23, 15, { fill: OKC }) + tick(c, 1094, y + 23, DEEP, 3.5, 0.6), 'transform-box:fill-box;transform-origin:center;');
  });
  s += one(c, 646, 404, t.placesTitle, 30, { fill: C.fg55 });
  // the magnifier that reads one claim after another
  s += mv(P, `${P}-scan 6s ease-in-out infinite`, circle(c, 478, 451, 26, { fill: tint(GOLD, 0.08), stroke: GOLD, sw: 4 }) + seg(c, 496, 470, 512, 488, GOLD, 6));
  return s + `<style>@keyframes ${P}-run{to{stroke-dashoffset:-28}}@keyframes ${P}-scan{0%,14%{transform:translateY(0)}24%,38%{transform:translateY(54px)}48%,62%{transform:translateY(108px)}72%,90%{transform:translateY(162px)}100%{transform:translateY(0)}}@keyframes ${P}-pop{0%,8%{transform:scale(.4);opacity:0}16%,80%{transform:scale(1);opacity:1}92%,100%{opacity:0}}${calm(P)}</style></svg>`;
}

// ── 1. what the site shows, and where to check it (choice) ────────────────
export const SHOWS = ['certificat', 'portfolio', 'logos', 'avis', 'badge', 'equipe'];
const M_DEF = 'certificat';
const SCOL = { certificat: SAND, portfolio: SKY, logos: LILAC, avis: CORAL, badge: TEAL, equipe: LIME };
const CARD_COL = [MIST, ROSE, SKY, OKC];
const CARD_LINES = [2, 2, 3, 2];

export function montre(t, rtl, v0 = M_DEF) {
  const c = ctx(rtl); const P = 'vfm'; const H = 1230;
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-in{0%{transform:translateY(10px);opacity:0}100%{transform:translateY(0);opacity:1}}`];
  SHOWS.forEach((v) => css.push(`div[data-choice="${v}"]>svg .${P}-v-${v}{opacity:1}`));
  const when = (v, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-v-${v}"${extra} opacity="${v === v0 ? 1 : 0}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // six tiles: what a site can show
  SHOWS.forEach((v, i) => {
    const x = 80 + i * 176; const y = 206; const col = SCOL[v];
    s += rect(c, x, y, 160, 132, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 }) + icon(c, v, x + 80, y + 52, FAINT) + mid(c, x + 80, y + 112, t.opts[i], 11, { fill: C.fg55 });
    s += when(v, rect(c, x, y, 160, 132, { fill: DEEP, stroke: 'none', r: 12 }) + rect(c, x, y, 160, 132, { fill: tint(col, 0.16), stroke: col, sw: 3, r: 12 }) + icon(c, v, x + 80, y + 52, col)
      + mid(c, x + 80, y + 112, t.opts[i], 11, { fill: col, weight: 500 }) + mv(P, `${P}-beat 1.8s ease-in-out infinite`, rect(c, x - 6, y - 6, 172, 144, { fill: 'none', stroke: col, sw: 2, r: 16 })), ` data-shows="${v}"`);
  });
  // four cards: shows, signal to avoid, where to check, good answer
  let y = 368;
  t.cardLabels.forEach((label, k) => {
    const n = CARD_LINES[k]; const h = 120 + (n - 1) * 38; const col = CARD_COL[k];
    s += rect(c, 80, y, 1040, h, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + rect(c, 80, y, 12, h, { fill: col, stroke: 'none', r: 6 }) + one(c, 112, y + 46, label, 70, { fill: col, weight: 500 });
    SHOWS.forEach((v) => { s += when(v, mv(P, `${P}-in .5s ease-out ${(k * 0.12).toFixed(2)}s both`, put(c, 112, y + 90, t.rows[v][k], 976, 28, n, 38, { fill: C.fg })), ` data-card="${k}"`); });
    y += h + 16;
  });
  s += foot(c, t, y - 16 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. checking a certificate: site, PDF, registry, certification body ────
const STEP_COL = [SAND, SKY, TEAL, OKC];
const stepArt = [
  (c, x, y) => rect(c, x - 100, y - 62, 200, 124, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 }) + rect(c, x - 100, y - 62, 200, 26, { fill: BODY, stroke: 'none', r: 10 })
    + seal(c, x - 40, y - 4, SAND, 1) + circle(c, x + 52, y + 4, 22, { fill: tint(SAND, 0.15), stroke: SAND, sw: 2 }) + mid(c, x + 52, y + 14, '?', 1, { fill: SAND, weight: 600 }),
  (c, x, y) => rect(c, x - 62, y - 76, 124, 152, { fill: PAPER, stroke: 'none', r: 6 }) + rect(c, x - 62, y - 76, 124, 26, { fill: tint(SKY, 0.8), stroke: 'none', r: 6 })
    + [-30, -12, 6, 24].map((d, i) => seg(c, x - 44, y + d, x + (i % 2 ? 20 : 40), y + d, tint(DEEP, 0.45), 4)).join('') + seal(c, x + 30, y + 44, SKY, 0.55),
  (c, x, y) => rect(c, x - 100, y - 64, 200, 46, { fill: DEEP, stroke: TEAL, sw: 2, r: 23 }) + lens(c, x - 72, y - 41, TEAL, 0.65) + seg(c, x - 44, y - 41, x + 70, y - 41, tint(TEAL, 0.5), 6)
    + rect(c, x - 100, y + 2, 92, 58, { fill: tint(OKC, 0.16), stroke: OKC, sw: 2, r: 12 }) + tick(c, x - 54, y + 31, OKC, 4, 0.9)
    + rect(c, x + 8, y + 2, 92, 58, { fill: tint(SAND, 0.16), stroke: SAND, sw: 2, r: 12 }) + path(c, [[x + 36, y + 31], [x + 72, y + 31]], SAND, 4) + path(c, [[x + 62, y + 21], [x + 72, y + 31], [x + 62, y + 41]], SAND, 4),
  (c, x, y) => mail(c, x - 30, y + 10, OKC, 1.5) + circle(c, x + 58, y - 30, 26, { fill: OKC }) + tick(c, x + 58, y - 30, DEEP, 4, 0.9),
];

export function certificat(t, rtl) {
  const c = ctx(rtl); const P = 'vfc'; const H = 1180;
  const Y0 = 210; const CH = 190; const GAP = 22; const STEP = CH + GAP;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  t.steps.forEach((st, i) => {
    const y = Y0 + i * STEP; const col = STEP_COL[i];
    s += rect(c, 80, y, 1040, CH, { fill: i === 3 ? tint(OKC, 0.06) : PANEL, stroke: EDGE, sw: 2, r: 16 });
    s += mv(P, `${P}-lit 8s ease-in-out ${(i * 2).toFixed(1)}s infinite`, rect(c, 80, y, 1040, CH, { fill: 'none', stroke: col, sw: 3, r: 16 }), 'opacity:.15;');
    s += one(c, 180, y + 56, st.t, 46, { fill: col, weight: 500, size: 30 }) + put(c, 180, y + 100, st.d, 680, 28, 3, 36, { fill: C.fg });
    s += stepArt[i](c, 990, y + CH / 2);
  });
  // the connector, the numbered steps and the dot that walks down them
  s += seg(c, 130, Y0 + 60, 130, Y0 + 3 * STEP + 60, EDGE, 4);
  t.steps.forEach((st, i) => { const y = Y0 + i * STEP; s += circle(c, 130, y + 60, 26, { fill: DEEP, stroke: STEP_COL[i], sw: 3 }) + mid(c, 130, y + 70, fig(c, i + 1), 2, { fill: STEP_COL[i], weight: 600 }); });
  s += mv(P, `${P}-down 8s ease-in-out infinite`, circle(c, 130, Y0 + 60, 32, { fill: 'none', stroke: GOLD, sw: 4 }));
  s += foot(c, t, Y0 + 4 * CH + 3 * GAP + 58);
  return s + `<style>@keyframes ${P}-lit{0%{opacity:.15}5%,22%{opacity:1}30%,100%{opacity:.15}}@keyframes ${P}-down{0%,15%{transform:translateY(0)}25%,40%{transform:translateY(${STEP}px)}50%,65%{transform:translateY(${2 * STEP}px)}75%,95%{transform:translateY(${3 * STEP}px)}100%{transform:translateY(0)}}${calm(P)}</style></svg>`;
}

// ── 3. two store accounts side by side ────────────────────────────────────
const APPC = [SKY, CORAL, TEAL, LILAC, SAND, LIME, GOLD, ICE];
export function comptes(t, rtl) {
  const c = ctx(rtl); const P = 'vfa'; const H = 1180;
  let s = top(c, t, H);
  s += one(c, 80, 190, t.leftTitle, 34, { fill: ROSE, weight: 500 }) + one(c, 620, 190, t.rightTitle, 34, { fill: OKC, weight: 500 });
  // one account: the provider's
  s += rect(c, 80, 210, 500, 76, { fill: tint(ROSE, 0.12), stroke: ROSE, sw: 2, r: 12 }) + key(c, 124, 248, ROSE, 0.9) + one(c, 168, 258, t.provider, 27, { fill: ROSE, weight: 500 });
  s += mv(P, `${P}-pulse 2.4s ease-in-out infinite`, rect(c, 74, 204, 512, 88, { fill: 'none', stroke: ROSE, sw: 2, r: 15 }));
  for (let i = 0; i < 4; i += 1) {
    const y = 302 + i * 122;
    s += rect(c, 80, y, 500, 108, { fill: PANEL, stroke: EDGE, sw: 2, r: 12 }) + rect(c, 102, y + 26, 56, 56, { fill: APPC[i], stroke: 'none', r: 14 }) + mid(c, 130, y + 64, t.letters[i], 2, { fill: DEEP, weight: 600 });
    s += one(c, 180, y + 44, t.apps[i], 27, { fill: C.fg, weight: 500 }) + one(c, 180, y + 86, `${t.dev} ${t.providerName}`, 27, { fill: ROSE });
    s += mv(P, `${P}-read 4.8s ease-in-out ${(i * 0.6).toFixed(1)}s infinite`, seg(c, 180, y + 98, 470, y + 98, ROSE, 3), 'opacity:0;');
  }
  // one account per client, the provider invited as a member
  for (let i = 0; i < 4; i += 1) {
    const y = 210 + i * 146;
    s += rect(c, 620, y, 500, 132, { fill: tint(OKC, 0.06), stroke: OKC, sw: 2, r: 12 }) + key(c, 1084, y + 30, OKC, 0.7);
    s += rect(c, 640, y + 22, 56, 56, { fill: APPC[i], stroke: 'none', r: 14 }) + mid(c, 668, y + 60, t.letters[i], 2, { fill: DEEP, weight: 600 });
    s += one(c, 716, y + 44, t.apps[i], 22, { fill: C.fg, weight: 500 }) + one(c, 716, y + 82, `${t.dev} ${t.clients[i]}`, 27, { fill: OKC });
    s += mv(P, `${P}-read 4.8s ease-in-out ${(2.4 + i * 0.6).toFixed(1)}s infinite`, seg(c, 716, y + 94, 1000, y + 94, OKC, 3), 'opacity:0;');
    s += mv(P, `${P}-pulse 2.4s ease-in-out ${(i * 0.3).toFixed(1)}s infinite`, person(c, 728, y + 112, MIST, 0.8)) + one(c, 748, y + 120, t.member, 26, { fill: C.fg70 });
  }
  // who holds the account holds the app
  const BY = 812;
  s += rect(c, 80, BY, 1040, 228, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, BY, 12, 228, { fill: GOLD, stroke: 'none', r: 6 }) + one(c, 112, BY + 48, t.ownLabel, 66, { fill: GOLD, weight: 500 });
  s += put(c, 112, BY + 100, t.ownLeft, 440, 28, 3, 38, { fill: C.fg }) + seg(c, 600, BY + 76, 600, BY + 204, EDGE, 2) + put(c, 628, BY + 100, t.ownRight, 470, 28, 3, 38, { fill: C.fg });
  s += foot(c, t, BY + 228 + 58);
  return s + `<style>@keyframes ${P}-pulse{0%,100%{opacity:.25}50%{opacity:1}}@keyframes ${P}-read{0%,10%{opacity:0}18%,40%{opacity:1}50%,100%{opacity:0}}${calm(P)}</style></svg>`;
}

// ── 4. a portfolio of eight apps: how many under the provider's account (range) ──
export const N_APPS = 8;
const R_DEF = 6;
export const R_VALUES = Array.from({ length: N_APPS + 1 }, (_, q) => q);

export function portfolio(t, rtl, v0 = R_DEF) {
  const c = ctx(rtl); const P = 'vfp'; const H = 1300;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-blink{0%,100%{opacity:1}50%{opacity:.3}}@keyframes ${P}-scan{0%{transform:translateX(0);opacity:0}10%,90%{opacity:.9}100%{transform:translateX(${rtl ? -1060 : 1060}px);opacity:0}}`];
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const k = vs.join('-');
    if (!names.has(k)) { names.set(k, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(k)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(k)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  let s = top(c, t, H);
  R_VALUES.forEach((v) => { s += at([v], put(c, 80, 178, t.lead(v), 1040, 28, 1, 0, { fill: C.fg }), ` data-provider-account="${v}" data-client-accounts="${N_APPS - v}" data-constructed-example="1"`); });
  // eight store tiles
  for (let i = 0; i < N_APPS; i += 1) {
    const x = 80 + (i % 4) * 265; const y = 206 + Math.floor(i / 4) * 246;
    s += rect(c, x, y, 245, 228, { fill: PANEL, stroke: EDGE, sw: 2, r: 14 }) + rect(c, x + 20, y + 22, 64, 64, { fill: APPC[i], stroke: 'none', r: 16 }) + mid(c, x + 52, y + 64, t.letters[i], 2, { fill: DEEP, weight: 600 });
    s += one(c, x + 100, y + 64, t.apps[i], 9, { fill: C.fg, weight: 500 }) + one(c, x + 20, y + 136, t.dev, 14, { fill: C.fg55 });
    s += at(R_VALUES.filter((v) => v > i), rect(c, x, y, 245, 228, { fill: tint(ROSE, 0.08), stroke: ROSE, sw: 2, r: 14 }) + one(c, x + 20, y + 180, t.provider, 10, { fill: ROSE, weight: 500 })
      + mv(P, `${P}-blink 1.6s ease-in-out infinite`, key(c, x + 200, y + 170, ROSE, 0.8)), ` data-app="${i + 1}" data-account="provider"`);
    s += at(R_VALUES.filter((v) => v <= i), rect(c, x, y, 245, 228, { fill: tint(OKC, 0.06), stroke: OKC, sw: 2, r: 14 }) + one(c, x + 20, y + 180, t.clients[i], 10, { fill: OKC, weight: 500 })
      + circle(c, x + 204, y + 170, 16, { fill: OKC }) + tick(c, x + 204, y + 170, DEEP, 3.5, 0.6), ` data-app="${i + 1}" data-account="client"`);
  }
  // the eye that reads the developer name, tile after tile
  s += mv(P, `${P}-scan 5s linear infinite`, rect(c, 60, 300, 8, 360, { fill: tint(GOLD, 0.5), stroke: 'none', r: 4 }), 'opacity:0;');
  // the split bar
  const BY = 716;
  s += rect(c, 80, BY, 1040, 56, { fill: DEEP, stroke: EDGE, sw: 2, r: 10 });
  R_VALUES.forEach((v) => {
    const w = (1040 * v) / N_APPS;
    s += at([v], (v ? rect(c, 80, BY, w, 56, { fill: tint(ROSE, 0.75), stroke: 'none', r: 10 }) : '') + (v < N_APPS ? rect(c, 80 + w, BY, 1040 - w, 56, { fill: tint(OKC, 0.75), stroke: 'none', r: 10 }) : ''));
  });
  // two counters
  const KY = 796;
  [[ROSE, (v) => v], [OKC, (v) => N_APPS - v]].forEach(([col, f], j) => {
    const x = 80 + j * 535;
    s += rect(c, x, KY, 505, 140, { fill: tint(col, 0.07), stroke: col, sw: 2, r: 14 });
    R_VALUES.forEach((v) => { s += at([v], say(c, x + 252, KY + 70, fig(c, f(v)), { size: 52, font: 'serif', fill: col, anchor: 'middle' })); });
    s += mid(c, x + 252, KY + 118, t.kinds[j], 34, { fill: col });
  });
  // what it tells the buyer
  const TY = 962;
  s += rect(c, 80, TY, 1040, 190, { fill: PANEL, stroke: EDGE, sw: 2, r: 16 }) + rect(c, 80, TY, 12, 190, { fill: GOLD, stroke: 'none', r: 6 }) + put(c, 112, TY + 50, t.memLabel, 980, 28, 1, 0, { fill: GOLD, weight: 500 });
  R_VALUES.forEach((v) => { s += at([v], put(c, 112, TY + 104, t.mem(v), 980, 30, 2, 44, { fill: C.fg })); });
  s += foot(c, t, TY + 190 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 5. what you really know: ten proofs (toggles) ─────────────────────────
export const CHECKS = ['certificat', 'comptes', 'projets', 'logos', 'avis', 'badge', 'equipe', 'devis', 'demos', 'propriete'];
export const T_ON = ['projets', 'devis'];

export function preuves(t, rtl, on0 = T_ON) {
  const c = ctx(rtl); const P = 'vfg'; const H = 1170;
  const st0 = Object.fromEntries(CHECKS.map((k) => [k, on0.includes(k)]));
  const css = [`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-glow{0%,100%{opacity:.35}50%{opacity:1}}`];
  CHECKS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div:not([data-t-${k}])>svg .${P}-off-${k}{opacity:1}`));
  const on = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-on-${k}"${extra} opacity="${st0[k] ? 1 : 0}">${inner}</g>`;
  const off = (k, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-off-${k}"${extra} opacity="${st0[k] ? 0 : 1}">${inner}</g>`;
  let s = top(c, t, H) + put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: C.fg });
  // the bar: one segment per check
  CHECKS.forEach((k, i) => {
    const x = 80 + i * 104;
    s += off(k, rect(c, x, 206, 96, 54, { fill: 'none', stroke: EDGE, sw: 2, r: 8, dash: '6 6' }) + mid(c, x + 48, 243, fig(c, i + 1), 2, { fill: C.fg55 }));
    s += on(k, rect(c, x, 206, 96, 54, { fill: tint(OKC, 0.8), stroke: 'none', r: 8 }) + mid(c, x + 48, 243, fig(c, i + 1), 2, { fill: DEEP, weight: 600 }));
  });
  // ten cards, two columns
  CHECKS.forEach((k, i) => {
    const x = 80 + (i % 2) * 530; const y = 292 + Math.floor(i / 2) * 148;
    s += off(k, rect(c, x, y, 510, 136, { fill: 'none', stroke: EDGE, sw: 2, r: 14, dash: '6 6' }) + icon(c, k, x + 46, y + 62, FAINT, 0.9)
      + one(c, x + 92, y + 46, t.names[i], 29, { fill: C.fg70, weight: 500 }) + put(c, x + 92, y + 86, t.off[i], 400, 28, 2, 34, { fill: ROSE }), ` data-check="${k}" data-proof="0"`);
    s += on(k, rect(c, x, y, 510, 136, { fill: tint(OKC, 0.1), stroke: OKC, sw: 2, r: 14 }) + icon(c, k, x + 46, y + 62, OKC, 0.9)
      + one(c, x + 92, y + 46, t.names[i], 29, { fill: C.fg, weight: 500 }) + put(c, x + 92, y + 86, t.on[i], 400, 28, 2, 34, { fill: OKC })
      + mv(P, `${P}-glow 2.2s ease-in-out infinite`, circle(c, x + 482, y + 26, 7, { fill: OKC })), ` data-check="${k}" data-proof="1"`);
  });
  s += foot(c, t, 292 + 4 * 148 + 136 + 58);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
const drawn = (l) => DRAWN[l] || DRAWN.fr;
export function montreControls(locale) {
  const t = words(locale).montre; const d = drawn(locale).montre;
  return { type: 'choice', label: t.label, default: M_DEF, options: SHOWS.map((value, i) => ({ value, label: d.opts[i] })), readout: (v) => t.say(d.rows[v] || d.rows[M_DEF]) };
}
export function preuvesControls(locale) {
  const t = words(locale).preuves; const d = drawn(locale).preuves;
  return { type: 'toggles', label: t.label, options: CHECKS.map((value, i) => ({ value, label: d.names[i], on: T_ON.includes(value) })), readout: (st) => t.say(st, CHECKS) };
}
export function portfolioControls(locale) {
  const t = words(locale).portfolio;
  return { type: 'range', label: t.label, min: 0, max: N_APPS, step: 1, default: R_DEF, format: (v) => t.format(v, N_APPS), readout: (v) => t.say(v, N_APPS) };
}
