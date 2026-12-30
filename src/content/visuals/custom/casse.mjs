// Bespoke animated figures for the 2027 post "Créer un journal en ligne" (publishing is one button; a newspaper is what happens before and after it).
// One world: the composing room of a letterpress printer, seen close up. A walnut type case with unequal compartments, lead sorts with
// their nick, brass rules, a composing stick with its sliding knee, galleys, pages tied with cord, an ink roller, proofs on a cool
// grey-blue paper, and one process colour, a strong cyan-green. The letters on the sorts are drawn readable, not mirrored.
//  coverArt():  the cover; a corner of the type case, away from the title.
//  minute():    reader-driven range (data-v, readers in the same minute): two piles of proofs, one grows, one never moves.
//  erreur():    reader-driven toggles (data-t-...: what the tool does by itself): a galley with eight slots and one wrong figure.
//  largeur():   reader-driven choice (data-choice, the place): a composing stick as long as the place is wide.
//  quota():     reader-driven range (data-v, free articles): a type case where every compartment is a group of readers.
//  route():     reader-driven choice (data-choice, the kind of text): a tied page goes through a rack of eight galleys.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, pc, RE, MI, minute as minuteOf, sheets, SHEET, WRONG, RIGHT, PLACES, ER_OPT, ER_DEF, OWNER, FOLLOWED, erreur as erreurOf, LA_OPT, LA_DEF, WIDE, LN, largeur as largeurOf, len, CASES, QT, SORT, quota as quotaOf, artAr, STOPS, RO_OPT, RO_DEF, RW, SN, route as routeOf,
} from './casse-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#14181C'; const PAPER = '#DFE8EC'; const PROOF = '#F1F5F7'; const EDGE = '#B4C1C8'; const MUTE = '#46525B'; const LEAD = '#A9B2B8'; const LEADD = '#5B656D'; const LEADL = '#D9DEE1'; const WAL = '#46301F'; const WALD = '#2E1F14'; const WALL = '#6B4C33'; const BRASS = '#C29A48'; const BRASSD = '#7C5C20'; const CYAN = '#00756F'; const PALEC = '#8FE0D6';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// lines of a sentence, at most n; reported when one more would be needed
const para = (c, x, y, str, width, n, lead, o = {}) => { const per = chars(c, width, o.size || 34, o.weight || 500); const L = [[]]; String(str).split(' ').forEach((w) => { const cur = L[L.length - 1]; if (room([...cur, w].join(' ')) > per && cur.length) L.push([w]); else cur.push(w); }); if (L.length > n && globalThis.__optOver) globalThis.__optOver.push(`${L.length} lines>${n} | ${str}`); return L.map((q, i) => say(c, x, y + i * lead, q.join(' '), { size: 34, weight: 500, fill: INK, ...o })).join(''); };
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: INK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-sl{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}.${P}-sl{transition:transform .6s cubic-bezier(.3,.9,.4,1)}.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const at = (o) => `div[${sel}="${o}"]>svg .${k}`; css.push(`${L.map(at).join(',')}{opacity:1}`); if (inner.includes(`${P}-dp`)) css.push(`${L.map((o) => `${at(o)} .${P}-dp`).join(',')}{animation:${P}-drop .7s cubic-bezier(.3,.8,.4,1) both}`); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const picker = (P, css, k0) => maker(P, css, 'data-choice', k0);
const ranger = (P, css, v0) => maker(P, css, 'data-v', v0);
// a piece of brass that slides from one state to the next
const slider = (P, css, sel, list, def, at, inner, extra = '') => { list.forEach((o) => css.push(`div[${sel}="${o}"]>svg .${P}-sl{transform:${at(o).css}}`)); return `<g class="${P}-sl" transform="${at(def).svg}"${extra}>${inner}</g>`; };
const slideX = (x) => ({ css: `translateX(${r1(x)}px)`, svg: `translate(${r1(x)} 0)` }); const slideY = (y) => ({ css: `translateY(${r1(y)}px)`, svg: `translate(0 ${r1(y)})` });
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const isNow = (opts, list, s0) => list.some((q) => opts.every((o) => !!q[o] === !!s0[o]));
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list); css.push(`${R.map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); if (inner.includes(`${P}-dp`)) css.push(`${R.map((q) => `${q}>svg .${k} .${P}-dp`).join(',')}{animation:${P}-drop .7s cubic-bezier(.3,.8,.4,1) both}`); return wrapG(P, k, inner, extra, isNow(opts, list, s0)); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── wood, lead, brass, paper ──────────────────────────────────────────────
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-drop{0%{transform:translateY(-46px) rotate(-7deg)}65%{transform:translateY(4px)}82%{transform:translateY(-3px)}100%{transform:none}}@keyframes ${P}-roll{0%,100%{transform:translateY(0)}50%{transform:translateY(var(--d,300px))}}@keyframes ${P}-spin{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-60}}@keyframes ${P}-tie{0%,100%{transform:none}50%{transform:scale(.985)}}@keyframes ${P}-lift{0%,60%,100%{transform:none}75%{transform:translateY(-9px) rotate(2deg)}}`;
const DEFS = (P, h = '') => `<linearGradient id="${P}-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${LEADL}"/><stop offset=".55" stop-color="${LEAD}"/><stop offset="1" stop-color="#87919A"/></linearGradient><linearGradient id="${P}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7CB86"/><stop offset=".45" stop-color="${BRASS}"/><stop offset="1" stop-color="#94702C"/></linearGradient><linearGradient id="${P}-z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6EBED"/><stop offset="1" stop-color="#C6CFD4"/></linearGradient>`
  + `<pattern id="${P}-w" width="420" height="96" patternUnits="userSpaceOnUse"><path fill="${WAL}" d="M0 0h420v96H0z"/><path d="M0 9q105 9 210 0t210 0M0 33q105-12 210 0t210 0M0 58q105 7 210 0t210 0M0 84q105-8 210 0t210 0" fill="none" stroke="${WALD}" stroke-width="3" opacity=".55"/><path d="M0 21q105 6 210 0t210 0M0 46q105-14 210 0t210 0M0 71q105 10 210 0t210 0" fill="none" stroke="${WALL}" stroke-width="2.5" opacity=".6"/></pattern>`
  // a sort seen from above: the body, its shoulder, the light on two sides, the nick below
  + `<g id="${P}-s"><path d="M5 7h78v98H5z" fill="${WALD}" opacity=".45"/><path d="M0 0h78v98H0z" fill="url(#${P}-l)" stroke="${LEADD}" stroke-width="2.5"/><path d="M2 96V2h74" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/><path d="M9 9h60v72H9z" fill="${PROOF}" opacity=".62"/><path d="M8 89h62" stroke="${LEADD}" stroke-width="5"/></g>`
  + h;
const walnut = (c, P, x, y, w, h) => rect(c, x, y, w, h, `url(#${P}-w)`);
const brassRule = (P, x, y, w, h) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="2" fill="url(#${P}-b)" stroke="${BRASSD}" stroke-width="2"/>`;
const glyph = (x, y, ch, fill, size) => `<text x="${r1(x)}" y="${r1(y)}" style="font-family:Georgia,'Segoe UI',serif;font-size:${size}px;font-weight:800" fill="${fill}" text-anchor="middle">${esc(ch)}</text>`;
const sort = (P, x, y, ch, fill = INK, z = 1, turn = 0, size = 72) => `<g transform="translate(${r1(x)} ${r1(y)})${turn ? ` rotate(${turn})` : ''}${z === 1 ? '' : ` scale(${z})`}"><use href="#${P}-s"/>${ch ? glyph(39, 45 + size * 0.36, ch, fill, ch === 'W' ? size * 0.8 : size) : ''}</g>`;
const drop = (P, inner, d = 0) => `<g class="${P}-mv ${P}-dp" style="animation-delay:${r1(d)}s">${inner}</g>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const cross = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
// a proof: cool paper, trim marks in the corners
const proof = (c, x, y, w, h) => rect(c, x + 8, y + 10, w, h, WALD, ' opacity=".35"') + rect(c, x, y, w, h, PROOF, ` stroke="${EDGE}" stroke-width="2"`) + line(`M${r1(c.RX(x, w) + 12)} ${y + 26}v-14h14M${r1(c.RX(x, w) + w - 12)} ${y + 26}v-14h-14M${r1(c.RX(x, w) + 12)} ${y + h - 26}v14h14M${r1(c.RX(x, w) + w - 12)} ${y + h - 26}v14h-14`, MUTE, 2);
// a page of type tied with cord, seen from above
const tied = (P, x, y, w, h, col = LEADD) => `<g transform="translate(${r1(x)} ${r1(y)})"><path d="M6 8h${w}v${h}H6z" fill="${WALD}" opacity=".4"/><path d="M0 0h${w}v${h}H0z" fill="url(#${P}-l)" stroke="${LEADD}" stroke-width="2"/><path d="${span(1, Math.floor((h - 8) / 15)).map((i) => `M9 ${i * 15}h${i % 5 === 0 ? Math.round(w * 0.55) : w - 18}`).join('')}" stroke="${col}" stroke-width="7" stroke-dasharray="9 3 14 3 6 5" fill="none"/>${mv(P, 'tie 3.6s ease-in-out infinite', `<path d="M-5-4h${w + 10}v${h + 8}H-5zM-5 ${r1(h * 0.42)}h${w + 10}" fill="none" stroke="#E9DFC6" stroke-width="6"/><path d="M${w - 6} ${h + 4}q14 16 30 4M${w - 6} ${h + 4}q2 18 18 26" fill="none" stroke="#E9DFC6" stroke-width="5" stroke-linecap="round"/>`)}</g>`;
const ground = (c, t, H, P, h, low) => open(H, t.title, t.alt) + `<defs>${DEFS(P, h)}</defs>` + rect(c, 0, 0, 1200, H, PAPER) + (low === undefined ? '' : walnut(c, P, 0, low, 1200, H - low)) + rect(c, 0, 0, 1200, 170, PROOF) + rect(c, 0, 170, 1200, 9, `url(#${P}-b)`) + rect(c, 0, 183, 1200, 3, BRASSD) + one(c, 60, 82, t.title, 1090, { size: c.rtl ? 56 : 58, font: 'serif', weight: c.rtl ? 800 : 600 }) + one(c, 60, 142, t.header, 1090, { size: 36, weight: 600, fill: CYAN });
const foot = (c, H, note) => rect(c, 0, H - 76, 1200, 76, INK) + rect(c, 0, H - 80, 1200, 4, BRASS) + one(c, 60, H - 26, note, 1090, { size: 34, weight: 600, fill: PROOF });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cz0'; const H = 670; const X0 = 800; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${DEFS(P)}<clipPath id="${P}-c"><path d="M${rtl ? 0 : X0} 0h400v${H}h-400z"/></clipPath></defs>` + rect(c, 0, 0, 1200, H, PROOF);
  s += `<g clip-path="url(#${P}-c)">` + walnut(c, P, X0, 0, 400, H);
  // compartments of unequal size, as in a real case; each holds its letters
  const L = t.letters; const box = [[816, 16, 176, 196, 0, 2], [1006, 16, 86, 196, 2, 1], [1106, 16, 86, 196, 3, 1], [816, 228, 86, 206, 4, 1], [918, 228, 270, 206, 5, 3], [816, 450, 270, 204, 8, 3], [1102, 450, 90, 204, 11, 1]];
  box.forEach(([x, y, w, h, a, n], b) => { s += rect(c, x, y, w, h, WALD) + rect(c, x + 5, y + 5, w - 5, h - 5, '#5A4230', ' opacity=".55"');
    s += span(0, n - 1).map((i) => { const px = x + 5 + (w - n * 82) / 2 + i * 82; const back = sort(P, c.RX(px + 4, 78), y + 8 + ((i + b) % 2) * 6, '', INK, 0.94, (i + b) % 2 ? 5 : -4); const hot = b === 4 && i === 1; const front = sort(P, c.RX(px, 78), y + h - 106 - ((i * 7 + b * 5) % 16), L[a + i], hot ? CYAN : INK, 1, hot ? 0 : ((i + b) % 3) - 1); return back + (hot || (b * 3 + i) % 4 === 1 ? mv(P, `lift ${r1(5 + b * 0.4)}s ease-in-out ${r1(i * 0.7)}s infinite`, front) : front); }).join(''); });
  s += '</g>' + rect(c, X0 - 12, 0, 12, H, `url(#${P}-b)`) + rect(c, X0 - 20, 0, 3, H, BRASSD);
  s += one(c, 60, 104, t.eyebrow, 700, { size: 32, weight: 700, fill: MUTE });
  t.title.forEach((l, i) => { s += one(c, 56, (rtl ? 226 : 236) + i * (rtl ? 116 : 104), l, 720, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  s += rect(c, 60, 402, 150, 8, `url(#${P}-b)`) + one(c, 60, 472, t.subtitle[0], 710, { size: 38, weight: 700 }) + one(c, 60, 526, t.subtitle[1], 710, { size: 38, weight: 700, fill: CYAN }) + one(c, 60, 622, 'symloop.com', 300, { size: 32, weight: 700, fill: MUTE });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. two piles of proofs ────────────────────────────────────────────────
export function minute(t, rtl, v0 = MI.def) {
  const c = ctx(rtl); const P = 'cz1'; const H = 1716; const css = [base(P)]; const KS = span(MI.min, MI.max); const on = ranger(P, css, v0); const l = t.l; const Y = 1140; const px = 8; const W = 400; const x0 = 262;
  const shift = (i) => [0, 5, -3, 7, 2, -6, 4, -2, 6, -4][i % 10];
  const ten = `<g id="${P}-p">${span(0, 9).map((i) => `<rect x="${shift(i)}" y="${-(i + 1) * px}" width="${W}" height="7" fill="${i % 3 ? '#FBFDFE' : '#CBD6DC'}" stroke="#5E707B" stroke-width="1.5"/>`).join('')}</g>`;
  let s = ground(c, t, H, P, ten, Y);
  const Q = KS.map((i) => { const q = minuteOf(i); return { ...q, i, sh: sheets(q.a) }; });
  s += Q.map((q) => on(q.i, unit(c, 60, 270, nf(l, q.n), t.players, { size: 80, usize: 42 }), ` data-n="${q.n}"`)).join('');
  // the scale, in brass
  s += brassRule(P, c.RX(228, 16), Y - 100 * px - 14, 16, 100 * px + 14) + [1, 2, 3].map((m) => { const y = Y - (m * 1e6 / SHEET) * px; return line(`M${c.X(228)} ${r1(y)}h${rtl ? 26 : -26}`, INK, 4) + num(c, 196, y + 12, nf(l, m * 1e6), { size: 34, weight: 700, anchor: 'end' }); }).join('');
  const cuts = [...new Set(Q.map((q) => q.sh))].sort((a, b) => a - b); let from = 0;
  cuts.forEach((to) => { let g = ''; let i = from; while (i < to) { const y = Y - i * px; if (i % 10 === 0 && to - i >= 10) { g += `<use href="#${P}-p" x="${c.RX(x0, W)}" y="${y}"/>`; i += 10; } else { g += `<rect x="${c.RX(x0, W) + shift(i)}" y="${y - px}" width="${W}" height="7" fill="${i % 3 ? '#FBFDFE' : '#CBD6DC'}" stroke="#5E707B" stroke-width="1.5"/>`; i += 1; } } s += on(KS.filter((k) => Q[k].sh >= to), drop(P, g), ` data-sheets="${to - from}"`); from = to; });
  // the page prepared once: a tied forme, a roller, one offcut
  const fx = 740; const fw = 370; s += rect(c, fx - 18, 366, fw + 36, 520, INK, ' rx="6"') + rect(c, fx - 8, 376, fw + 16, 500, '#2B343B') + tied(P, c.RX(fx + 26, fw - 60), 410, fw - 60, 400, INK);
  s += `<g style="--d:330px">${mv(P, 'roll 7s ease-in-out infinite', `<g transform="translate(${c.RX(fx - 4, fw + 8)} 400)"><path d="M0 0h${fw + 8}v74H0z" fill="${CYAN}"/><path d="M0 8h${fw + 8}" stroke="${PALEC}" stroke-width="5" opacity=".7"/><path class="${P}-mv" style="animation:${P}-spin 2.4s linear infinite" d="M8 30h${fw - 8}M8 54h${fw - 8}" stroke="#04534F" stroke-width="5" stroke-dasharray="22 38"/><path d="M-16 26h16v22h-16zM${fw + 8} 26h16v22h-16z" fill="${LEADD}"/></g>`)}</g>`;
  s += mid(c, fx + fw / 2, 1002, t.fix, 380, { size: 40, weight: 800, fill: CYAN }) + line(`M${c.X(fx + fw / 2)} 1026v66m-15-17l15 17 15-17`, CYAN, 6) + `<rect x="${c.RX(fx + 45, 280)}" y="${Y - 7}" width="280" height="7" fill="${PROOF}" stroke="${CYAN}" stroke-width="2"/>`;
  s += rect(c, 0, Y, 1200, 10, WALL);
  const card = (x, T, hue, rows, ask = t.ask) => proof(c, x, 1186, 548, 356) + T.map((q, i) => one(c, x + 34, 1246 + i * 46, q, 490, { size: 40, weight: 700 })).join('') + rows + one(c, x + 34, 1438, ask, 300, { size: 36, weight: 600 }) + rect(c, x + 34, 1462, 480, 3, EDGE);
  s += card(40, t.a, INK, Q.map((q) => on(q.i, num(c, 74, 1392, nf(l, q.a), { size: 82, fill: INK }) + unit(c, 74, 1512, nf(l, q.as), t.per, { size: 44, usize: 36 }), ` data-a="${q.a}" data-as="${q.as}"`)).join(''));
  s += card(612, t.b, CYAN, num(c, 646, 1392, nf(l, Q[0].b), { size: 82, fill: CYAN }) + unit(c, 646, 1512, Q[0].bs, t.per, { size: 44, usize: 36 }), t.askB || t.ask);
  return s + one(c, 60, 1604, t.scale, 1090, { size: 34, weight: 700, fill: PROOF }) + foot(c, H, t.foot) + close(css, P);
}

// ── 2. eight slots in a galley ────────────────────────────────────────────
export function erreur(t, rtl, s0 = ER_DEF) {
  const c = ctx(rtl); const P = 'cz2'; const H = 1734; const css = [base(P)]; const ALLS = states(ER_OPT); const on = toggler(P, css, s0, ER_OPT); const l = t.l; let s = ground(c, t, H, P, '', 186);
  const y0 = 232; const dy = 129; const gh = dy * 8 + 22;
  // three brass sides and an open end, as on a real galley
  s += rect(c, 50, y0 - 8, 1112, gh + 20, WALD, ' opacity=".5"') + rect(c, 40, y0 - 16, 1112, gh + 20, `url(#${P}-z)`) + brassRule(P, c.RX(40, 1112), y0 - 18, 1112, 18) + brassRule(P, c.RX(40, 1112), y0 + gh - 10, 1112, 18) + brassRule(P, c.RX(40, 18), y0 - 18, 18, gh + 26);
  PLACES.forEach((p, i) => { const y = y0 + 12 + i * dy; const ow = OWNER[p]; if (i) s += line(`M${c.X(76)} ${y - 9}H${c.X(1134)}`, LEAD, 3);
    s += one(c, 204, y + 48, t.place[p], 800, { size: 42, weight: 800 });
    const at = (x, w) => c.RX(x, w); const fol = FOLLOWED.includes(p);
    const good = (p === 'langue' ? sort(P, at(90, 78), y, '…', INK) : fol ? sort(P, at(70, 78), y, WRONG, LEADD) + line(`M${at(70, 78) + 14} ${y + 74}l50-56`, INK, 6) + drop(P, sort(P, at(134, 78 * 0.72), y + 26, RIGHT, INK, 0.72), 0.1) : drop(P, sort(P, at(90, 78), y, RIGHT, INK), i * 0.05))
      + one(c, 204, y + 94, t.ok[p], 800, { size: 36, weight: 600, fill: MUTE }) + (fol ? line(`M${c.X(1056)} ${y + 50}h${rtl ? -52 : 52}m${rtl ? 18 : -18}-18l${rtl ? -18 : 18} 18 ${rtl ? 18 : -18} 18`, INK, 8) : tick(c.X(1080), y + 52, 25, INK, 9));
    const bad = sort(P, at(90, 78), y, WRONG, CYAN) + one(c, 204, y + 94, t.bad, 800, { size: 36, weight: 700, fill: CYAN }) + `<circle cx="${c.X(1080)}" cy="${y + 50}" r="36" fill="${CYAN}"/>` + cross(c.X(1080), y + 50, 14, PROOF, 8);
    const G = ow ? ALLS.filter((q) => q[ow]) : ALLS; const B = ow ? ALLS.filter((q) => !q[ow]) : [];
    s += on(G, good, ` data-ok="${p}"`) + on(B, bad, ` data-bad="${p}"`); });
  // everything right: the page can be tied
  s += on(ALLS.filter((q) => erreurOf(q).done === PLACES.length), mv(P, 'tie 3s ease-in-out infinite', line(`M${c.X(66)} ${y0 + 4}H${c.X(1142)}V${y0 + gh - 14}H${c.X(66)}z`, '#F3E9CF', 9) + line(`M${c.X(1142)} ${y0 + gh - 14}q${rtl ? 14 : -14} 34 ${rtl ? 60 : -60} 40m${rtl ? -60 : 60}-40q${rtl ? -10 : 10} 26-4 52`, '#F3E9CF', 7)), ' data-tied="1"');
  const y1 = y0 + gh + 44; s += proof(c, 40, y1, 1112, 286);
  s += each(on, ALLS, (q) => erreurOf(q).done, (d) => num(c, 80, y1 + 128, `${d} / ${PLACES.length}`, { size: 104, fill: d === PLACES.length ? INK : CYAN }) + one(c, 84, y1 + 190, l === 'ar' && d > 2 ? t.done[1] : s2(l, d, ...t.done), 640, { size: 38, weight: 700 }), (d) => ` data-done="${d}"`);
  s += each(on, ALLS, (q) => erreurOf(q).on.length, (n) => num(c, 1110, y1 + 128, `${n} / ${ER_OPT.length}`, { size: 72, anchor: 'end' }) + one(c, 1110, y1 + 190, l === 'ar' && n > 2 ? t.fn[1] : s2(l, n, ...t.fn), 380, { size: 36, weight: 600, anchor: 'end' }), (n) => ` data-fn="${n}"`);
  s += span(0, 7).map((i) => { const x = 84 + i * 62; return on(ALLS.filter((q) => erreurOf(q).done > i), rect(c, x, y1 + 220, 50, 34, INK)) + on(ALLS.filter((q) => erreurOf(q).done <= i), rect(c, x + 2, y1 + 222, 46, 30, 'none', ` stroke="${CYAN}" stroke-width="4"`)); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the composing stick ────────────────────────────────────────────────
export function largeur(t, rtl, k0 = LA_DEF) {
  const c = ctx(rtl); const P = 'cz3'; const H = 1610; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; const u = 9.6; const x0 = 78; const D = rtl ? -1 : 1;
  const pat = `<pattern id="${P}-t" x="${rtl ? 1200 - x0 : x0}" y="0" width="${u}" height="56" patternUnits="userSpaceOnUse"><path fill="${LEAD}" d="M0 0h${u}v56H0z"/><path fill="${INK}" d="M2.4 14h5v26h-5z"/><path d="M.8 0v56" stroke="${LEADD}" stroke-width="1.6"/></pattern><pattern id="${P}-e" x="${rtl ? 1200 - x0 : x0}" y="0" width="${u}" height="56" patternUnits="userSpaceOnUse"><path fill="#8D979E" d="M0 0h${u}v56H0z"/><path d="M.8 0v56" stroke="${LEADD}" stroke-width="1.6"/></pattern>`;
  let s = ground(c, t, H, P, pat);
  // word by word: a block of sorts for each word, a lower block for each space
  const setLine = (str, y) => { let i = 0; const W = str.split(' '); return W.map((w, j) => { const n = len(w); const a = `<g transform="translate(0 ${y})">${rect(c, x0 + i * u, 0, n * u, 56, `url(#${P}-t)`)}${j < W.length - 1 ? rect(c, x0 + (i + n) * u, 0, u, 56, `url(#${P}-e)`) : ''}</g>`; i += n + 1; return a; }).join(''); };
  s += LA_OPT.map((k) => on(k, one(c, 60, 258, LN[l][k], 700, { size: 50, weight: 800 }) + unit(c, 1140, 258, WIDE[k], l === 'ar' && WIDE[k] % 100 === 10 ? 'أحرف' : t.ch, { size: 54, usize: 38, anchor: 'end', fill: CYAN }), ` data-wide="${WIDE[k]}"`)).join('');
  // the stick: a bed, a rail, a head, and a knee that slides
  const y = 316; const full = 110 * u; const lip = (yy) => rect(c, x0 - 24, yy + 62, full + 56, 24, `url(#${P}-z)`, ` stroke="${LEADD}" stroke-width="2"`);
  s += rect(c, x0 - 20, y + 4, full + 56, 92, WALD, ' opacity=".25"') + rect(c, x0 - 24, y - 6, full + 56, 76, '#7C878E', ` stroke="${LEADD}" stroke-width="2"`) + rect(c, x0 - 26, y - 14, 24, 100, `url(#${P}-b)`, ` stroke="${BRASSD}" stroke-width="2"`) + lip(y);
  s += span(0, 11).map((i) => line(`M${r1(c.X(x0 + i * 10 * u))} ${y + 66}v${i % 5 ? 10 : 18}`, INK, 3)).join('');
  s += LA_OPT.map((k) => { const q = largeurOf(l, k); return on(k, setLine(q.shown, y + 2), ` data-kept="${q.kept}"`); }).join('');
  s += slider(P, css, 'data-choice', LA_OPT, k0, (k) => slideX(D * WIDE[k] * u), rect(c, x0, y - 26, 26, 116, `url(#${P}-b)`, ` stroke="${BRASSD}" stroke-width="2"`) + `<circle cx="${c.X(x0 + 13)}" cy="${y + 74}" r="8" fill="${BRASSD}"/>`);
  // what does not fit stays on the table
  const y2 = 470; LA_OPT.forEach((k) => { const q = largeurOf(l, k); let x = 96; let row = 0; const g = q.lost ? q.lost.split(' ').map((w, i) => { const n = len(w); const wd = Math.max(n * u, 2 * u); if (x + wd > 1110) { x = 120; row += 1; } const a = `<g transform="translate(${r1(c.RX(x, wd))} ${y2 + row * 92 + ((i * 5) % 4) * 6}) rotate(${[-7, 5, -3, 8, -5, 3][i % 6]})"><path d="M4 6h${r1(wd)}v50H4z" fill="${WALD}" opacity=".25"/><path d="M0 0h${r1(wd)}v50H0z" fill="${LEAD}" stroke="${CYAN}" stroke-width="4"/><path d="${span(0, n - 1).map((j) => `M${r1(j * u + 4.8)} 13v24`).join('')}" stroke="${CYAN}" stroke-width="5"/></g>`; x += wd + 44; return a; }).join('') : ''; s += on(k, g ? drop(P, g) : tick(c.X(120), y2 + 34, 24, INK, 9), ` data-loose="${q.lost ? q.lost.split(' ').length : 0}"`); });
  const y3 = 626; const block = (yy, h, label, inner) => proof(c, 40, yy, 1112, h) + one(c, 80, yy + 58, label, 1000, { size: 36, weight: 800, fill: CYAN }) + inner;
  s += block(y3, 212, t.read, LA_OPT.map((k) => { const q = largeurOf(l, k); return on(k, para(c, 80, y3 + 114, q.shown, 1052, 2, 54, { size: 40, weight: 700 })); }).join(''));
  const y4 = 868; s += block(y4, 212, t.lost, LA_OPT.map((k) => { const q = largeurOf(l, k); return on(k, para(c, 80, y4 + 114, q.lost || t.none, 1052, 2, 54, { size: 40, weight: 600, fill: q.lost ? INK : MUTE })); }).join(''));
  const y5 = 1110; s += proof(c, 40, y5, 1112, 384) + LA_OPT.map((k) => { const q = largeurOf(l, k); return on(k, one(c, 80, y5 + 58, q.same ? t.keep : t.re, 700, { size: 36, weight: 800, fill: CYAN }) + num(c, 1112, y5 + 58, `${q.relen} / ${q.w}`, { size: 44, anchor: 'end' }) + para(c, 80, y5 + 122, q.re, 1052, 2, 54, { size: 40, weight: 700 }) + setLine(q.re, y5 + 236) + line(`M${r1(c.X(x0 + q.w * u + 7))} ${y5 + 220}v96`, BRASSD, 9) + line(`M${c.X(x0)} ${y5 + 326}H${r1(c.X(x0 + q.w * u + 7))}`, BRASSD, 4) + one(c, 80, y5 + 364, `${q.w} ${l === 'ar' && q.w % 100 === 10 ? 'أحرف' : t.ch}`, 400, { size: 34, weight: 600, fill: MUTE }), ` data-re="${q.relen}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a type case full of readers ────────────────────────────────────────
export function quota(t, rtl, v0 = QT.def) {
  const c = ctx(rtl); const P = 'cz4'; const css = [base(P)]; const KS = span(QT.min, QT.max); const on = ranger(P, css, v0); const l = t.l;
  const w = 17; const h = 19; const per = 40; const X0 = 262; const y0 = 232; const g = 14; const HT = CASES.map(([, n], i) => (i ? 66 : Math.ceil(n / SORT / per) * h + 18)); const YS = HT.map((_, i) => y0 + HT.slice(0, i).reduce((a, b) => a + b + g, 0)); const end = YS[10] + 66; const H = end + 478;
  const pat = `<pattern id="${P}-t" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><path fill="#C6CED3" d="M1 1h14v16H1z"/><path fill="${INK}" d="M5.5 5h5v7h-5z"/><path d="M2 15.5h12" stroke="${LEADD}" stroke-width="2"/></pattern>`;
  let s = ground(c, t, H, P, pat, 186);
  s += rect(c, 28, y0 - 14, 1144, end - y0 + 28, WALD) + rect(c, 32, y0 - 10, 1136, end - y0 + 20, WALL);
  CASES.forEach(([r, n], i) => { const y = YS[i]; const ht = HT[i]; const m = n / SORT; const rows = Math.floor(m / per); const rem = m % per; const top = y + (ht - Math.ceil(m / per) * h) / 2; const mid1 = y + (i ? 45 : ht / 2 + 12);
    s += rect(c, 42, y, 1116, ht, WALD) + rect(c, 46, y + 5, 206, ht - 5, '#3B281A') + rect(c, X0 - 6, y + 5, 700, ht - 5, '#3B281A') + rect(c, X0 + 700, y + 5, 196, ht - 5, '#3B281A') + one(c, 62, mid1, l === 'ar' ? artAr(r) : `${r} ${s2(l, r, ...t.art)}`, 210, { size: 34, weight: 700, fill: PROOF });
    s += `<g transform="translate(${r1(c.RX(X0 + 4, per * w))} ${r1(top)})" data-case="${r}:${rows * per + rem}">${rows ? `<path fill="url(#${P}-t)" d="M0 0h${per * w}v${rows * h}H0z"/>` : ''}${rem ? `<path fill="url(#${P}-t)" d="M${rtl ? (per - rem) * w : 0} ${rows * h}h${rem * w}v${h}h-${rem * w}z"/>` : ''}</g>`;
    const free = KS.filter((q) => q >= r); const wall = KS.filter((q) => q < r); const v = (col) => num(c, X0 + 884, mid1, nf(l, n), { size: 40, anchor: 'end', fill: col });
    // free: the count in white; beyond the rule: a small gate and the count in cyan
    s += on(free, v(PROOF)) + on(wall, v(PALEC) + rect(c, X0 - 6, y + 5, 700, ht - 5, CYAN, ' opacity=".26"') + line(`M${c.X(X0 + 716) - (rtl ? 26 : 0)} ${mid1 - 30}v34m26-34v34m-26-24h26m-26 13h26`, PALEC, 5), ` data-wall="${r}"`); });
  const at = (q) => YS[q] - g / 2; s += slider(P, css, 'data-v', KS, v0, (q) => slideY(at(q) - at(1)), `<path d="M22 ${at(1) - 7}h1156v18H22z" fill="${WALD}" opacity=".6"/>` + brassRule(P, 14, at(1) - 11, 1172, 20) + `<circle cx="24" cy="${at(1) - 1}" r="17" fill="${BRASS}" stroke="${BRASSD}" stroke-width="3"/><circle cx="1176" cy="${at(1) - 1}" r="17" fill="${BRASS}" stroke="${BRASSD}" stroke-width="3"/>`);
  const y1 = end + 40; s += proof(c, 40, y1, 1112, 288);
  s += KS.map((q) => { const z = quotaOf(q); const big = (x, v, col, lab, W) => num(c, x, y1 + 178, v, { size: 66, fill: col }) + lab.map((a, i) => one(c, x, y1 + 222 + i * 40, a, W, { size: 34, weight: 600 })).join(''); return on(q, one(c, 80, y1 + 76, l === 'ar' ? (q === 1 ? 'مقال مجاني واحد' : q === 2 ? 'مقالان مجانيان' : `${q} مقالات مجانية`) : l === 'fr' ? `${q} ${s2(l, q, 'article libre', 'articles libres')}` : `${q} free ${s2(l, q, 'article', 'articles')}`, 700, { size: 46, weight: 800 }) + num(c, 1112, y1 + 76, pc(l, z.share), { size: 50, anchor: 'end', fill: CYAN }) + big(80, nf(l, z.meet), CYAN, t.meet, 300) + big(446, nf(l, z.never), INK, t.never, 300) + big(812, nf(l, z.beyond), INK, t.beyond, 320), ` data-meet="${z.meet}" data-never="${z.never}" data-beyond="${z.beyond}" data-share="${z.share}"`); }).join('');
  s += one(c, 60, y1 + 340, t.scale, 1090, { size: 34, weight: 700, fill: PROOF });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a rack of eight galleys ────────────────────────────────────────────
export function route(t, rtl, k0 = RO_DEF) {
  const c = ctx(rtl); const P = 'cz5'; const H = 1786; const css = [base(P)]; const on = picker(P, css, k0); const l = t.l; let s = ground(c, t, H, P, '', 186); const w = 546; const h = 224;
  STOPS.forEach((p, i) => { const x = i % 2 ? 612 : 42; const y = 214 + Math.floor(i / 2) * 246; const X = c.RX(x, w); const used = RO_OPT.filter((k) => routeOf(k).stops.includes(p)); const off = RO_OPT.filter((k) => !used.includes(k));
    s += rect(c, x + 8, y + 10, w, h, WALD, ' opacity=".6"');
    // turned over: the wooden back, two battens, a word
    s += on(off, rect(c, x, y, w, h, WALL, ` stroke="${WALD}" stroke-width="3"`) + rect(c, x + 14, y + 18, w - 28, 26, '#5A3F2A') + rect(c, x + 14, y + h - 44, w - 28, 26, '#5A3F2A') + SN[l][p].map((q, j) => one(c, x + 110, y + 92 + j * 40, q, 300, { size: 34, weight: 600, fill: '#E2D3C2' })).join('') + line(`M${c.X(x + 34)} ${y + 104}h${rtl ? -46 : 46}`, '#E2D3C2', 8) + one(c, x + w - 26, y + 160, t.skip, 200, { size: 34, weight: 700, anchor: 'end', fill: '#E2D3C2' }), ` data-off="${p}"`);
    const tray = rect(c, x, y, w, h, `url(#${P}-z)`, ` stroke="${LEADD}" stroke-width="2"`) + brassRule(P, X, y, w, 14) + brassRule(P, X, y + h - 14, w, 14) + brassRule(P, c.RX(x, 14), y, 14, h) + SN[l][p].map((q, j) => one(c, x + 120, y + (SN[l][p].length > 1 ? 104 : 126) + j * 48, q, 305, { size: 38, weight: 800 })).join('');
    s += on(used, tray);
    // the number of the stop in this route, and the page that arrives
    [...new Set(used.map((k) => routeOf(k).stops.indexOf(p)))].forEach((j) => { const ks = used.filter((k) => routeOf(k).stops.indexOf(p) === j); s += on(ks, `<circle cx="${c.X(x + 66)}" cy="${y + 112}" r="37" fill="${p === 'publie' ? CYAN : INK}"/>` + num(c, x + 66, y + 128, j + 1, { size: 46, anchor: 'middle', fill: PROOF }) + drop(P, tied(P, c.RX(x + w - 112, 76), y + 50, 76, 112, p === 'publie' ? CYAN : LEADD), j * 0.14), ` data-step="${p}:${j + 1}"`); }); });
  const y1 = 1224; s += proof(c, 40, y1, 1112, 442);
  s += RO_OPT.map((k) => { const q = routeOf(k); const r = RW[l][k]; return on(k, one(c, 80, y1 + 84, r.nom, 640, { size: 54, weight: 800 }) + (rtl ? num(c, 974, y1 + 84, `${q.n} / ${STOPS.length}`, { size: 60, anchor: 'end', fill: CYAN }) + one(c, 1112, y1 + 84, t.stops, 160, { size: 38, weight: 700, anchor: 'end', fill: CYAN }) : unit(c, 1112, y1 + 84, `${q.n} / ${STOPS.length}`, t.stops, { size: 60, usize: 38, anchor: 'end', fill: CYAN })) + one(c, 80, y1 + 166, t.who, 1000, { size: 36, weight: 800, fill: CYAN }) + para(c, 80, y1 + 214, r.who, 1030, 1, 46, { size: 38, weight: 600 }) + one(c, 80, y1 + 290, t.after, 1000, { size: 36, weight: 800, fill: CYAN }) + para(c, 80, y1 + 338, r.after, 1030, 2, 46, { size: 38, weight: 600 }), ` data-n="${q.n}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── controls ──────────────────────────────────────────────────────────────
const opt = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));
export const minuteControls = (l) => { const k = CONTROLS[l].minute; return { type: 'range', label: k.label, min: MI.min, max: MI.max, step: MI.step, default: MI.def, format: k.format, readout: k.say }; };
export const erreurControls = (l) => { const k = CONTROLS[l].erreur; return { type: 'toggles', label: k.label, options: ER_OPT.map((v) => ({ value: v, label: k.options[v], on: !!ER_DEF[v] })), readout: k.say }; };
export const largeurControls = (l) => { const k = CONTROLS[l].largeur; return { type: 'choice', label: k.label, options: opt(Object.fromEntries(LA_OPT.map((v) => [v, k.options[v]]))), default: LA_DEF, readout: k.say }; };
export const quotaControls = (l) => { const k = CONTROLS[l].quota; return { type: 'range', label: k.label, min: QT.min, max: QT.max, step: QT.step, default: QT.def, format: k.format, readout: k.say }; };
export const routeControls = (l) => { const k = CONTROLS[l].route; return { type: 'choice', label: k.label, options: opt(k.options), default: RO_DEF, readout: k.say }; };
