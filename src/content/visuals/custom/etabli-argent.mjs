// Bespoke animated figures for the 2027 post "Créer un site de rencontre" (a clasp has two halves, and neither closes alone).
// One world: a silversmith's bench seen from above. Slate felt with a stitched edge, a pale wood tray, enamelled silver: lozenges,
// triangular fibulas, round brooches, beads, small chains, twisted wire, coral. Every motif is invented; no known piece is copied.
//  coverArt():   the cover; two halves of a clasp face each other, with their safety chain, away from the title.
//  plateau():    reader-driven range (data-v, zones): a tray whose compartments multiply while the beads stay the same.
//  coupelles():  reader-driven range (data-v, requests): twelve dishes, beads read inside, beads fallen on the felt.
//  maillons():   reader-driven toggles (data-t-...: locks): a vertical chain of five clasps, eight pieces held or let through.
//  broche():     reader-driven choice (data-choice, viewer): one round brooch of twelve enamel fields.
//  sautoir():    reader-driven range (data-v, hours): a necklace of seventy-two hours in three strands.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words. Art without words is mirrored for Arabic (art()), words are placed apart.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, nf, PL, FLOOR, plateau as plateauOf, CO, NP, CAP, coupelles as coupellesOf, LK, LK_DEF, AT, HONEST, maillons as maillonsOf,
  VW, VW_DEF, IT, SEE, broche as brocheOf, SA, WR, RP, sautoir as sautoirOf,
} from './etabli-argent-strings.mjs';

export const STRINGS = DRAWN;

const FELT = '#24384A'; const FELTD = '#182837'; const INK = '#14212D'; const SIL = '#CDD4DA'; const SILL = '#F1F4F6'; const SILD = '#8A97A3'; const BLUE = '#1E4C9A'; const GREEN = '#1F7A50'; const YEL = '#F2C230'; const CORAL = '#D9472B'; const CORL = '#FFA08A'; const WOOD = '#E9D7B4'; const WOODD = '#C2A271';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: SILL, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: SILL, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
// many centred numbers in one style, written once on the group
const nums = (c, size, fill, L) => (L.length ? `<g style="font-family:var(--font-ibm-plex-arabic),'Segoe UI',Arial,sans-serif;font-size:${size}px;font-weight:800" fill="${fill}" text-anchor="middle">${L.map(([x, y, s]) => `<text x="${r1(c.X(x))}" y="${r1(y)}">${s}</text>`).join('')}</g>` : '');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, its bead or its piece settles on the felt
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-settle .5s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-settle{from{transform:translateY(-14px)}}@keyframes ${P}-sway{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}@keyframes ${P}-gleam{0%,100%{opacity:1}50%{opacity:.76}}@keyframes ${P}-near{0%,100%{transform:none}50%{transform:translateX(9px)}}@keyframes ${P}-back{0%,100%{transform:none}50%{transform:translateX(-9px)}}`;
const mv = (P, name, sec, delay = 0, origin = '50% 50%') => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ease-in-out ${r1(-delay)}s infinite;transform-origin:${origin}"`;

// ── silver, enamel, wire ──────────────────────────────────────────────────
const tickM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const crossM = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y - s)}l${r1(2 * s)} ${r1(2 * s)}m0-${r1(2 * s)}l-${r1(2 * s)} ${r1(2 * s)}`, col, w);
const lozP = (x, y, a, b) => `M${r1(x)} ${r1(y - b)}l${r1(a)} ${r1(b)}-${r1(a)} ${r1(b)}-${r1(a)}-${r1(b)}z`;
const wire = (d, w = 9) => line(d, INK, w + 4) + line(d, SIL, w) + `<path d="${d}" fill="none" stroke="${SILD}" stroke-width="${w}" stroke-dasharray="2.5 6.5"/>`;
const chain = (d) => line(d, INK, 13) + `<path d="${d}" fill="none" stroke="${SIL}" stroke-width="9" stroke-dasharray="15 7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-dasharray="9 13" stroke-dashoffset="-3"/>`;
const hatch = (P) => `<pattern id="${P}-h" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0v13M0 0h13" stroke="${SILD}" stroke-width="2.4"/></pattern>`;
// one bead: a disc of dots drawn three times (edge, enamel, glint); L is a list of centres
const dots = (L) => { let px = 0; let py = 0; return L.map(([x, y], i) => { const a = r1(x); const b = r1(y); const s = i ? `m${r1(a - px)} ${r1(b - py)}h0` : `M${a} ${b}h0`; px = a; py = b; return s; }).join('').replace(/ -/g, '-'); };
const bead = (id, L, d, fill, glint) => (L.length ? `<g fill="none" stroke-linecap="round"><g stroke="${INK}" stroke-width="${r1(d)}"><path id="${id}" d="${dots(L)}"/></g><use href="#${id}" stroke="${fill}" stroke-width="${r1(d - 6)}"/><use href="#${id}" x="${r1(-d * 0.15)}" y="${r1(-d * 0.17)}" stroke="${glint}" stroke-width="${r1(d * 0.2)}"/></g>` : '');
// a triangular fibula, point up, 100 wide, 96 high, invented
const FIBULA = `<path d="M0-92L50 0H-50z" fill="${SIL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M0-72L15-44H-15z" fill="${BLUE}"/><path d="M-18-38H18L35-8H-35z" fill="${GREEN}"/><path d="M0-36L15-9H-15z" fill="${YEL}"/><path d="M0-72L15-44H-15zM-18-38H18L35-8H-35zM0-36L15-9H-15z" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cy="-100" r="10" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>`;
// bench tools, seen from above
const LOUPE = `<path d="M-14 40h28l-5 62h-18z" fill="${WOODD}" stroke="${INK}" stroke-width="4"/><circle r="44" fill="${SIL}" stroke="${INK}" stroke-width="4"/><circle r="32" fill="#BFD3DC" stroke="${INK}" stroke-width="3"/><path d="M-18-8a20 20 0 0 1 14-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const SPOOL = `<path d="M-44-40h88v80h-88z" fill="${SIL}" stroke="${INK}" stroke-width="4"/><path d="${span(0, 7).map((i) => `M-44 ${-34 + i * 10}l88-5`).join('')}" stroke="${SILD}" stroke-width="3"/><path d="M-54-52h108v14H-54zM-54 38h108v14H-54z" fill="${WOODD}" stroke="${INK}" stroke-width="4"/><path d="M44 30q40 6 36 40t-34 26" fill="none" stroke="${SIL}" stroke-width="4"/>`;
const TWEEZ = `<path d="M-120-14Q-20-20 110-3L112 1Q-20-4-120 4zM-120 14Q-20 20 110 5L112 1Q-20 6-120-4z" fill="${SIL}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-120-14h-14v28h14z" fill="${SILD}" stroke="${INK}" stroke-width="3"/>`;

const head = (c, t, H, defs) => open(H, t.title, t.alt) + `<defs>${defs}</defs><path d="M0 0h1200v${H}H0z" fill="${FELT}"/><path d="M20 20h1160v${H - 40}H20z" fill="none" stroke="${SILD}" stroke-width="4" stroke-dasharray="17 11"/>`;
const title = (c, t) => mid(c, 600, 100, t.title, 1100, { size: c.rtl ? 58 : 62, font: c.rtl ? 'sans' : 'serif', weight: c.rtl ? 800 : 700 }) + mid(c, 600, 158, t.header, 1110, { size: 37, weight: 600, fill: YEL });
const foot = (c, H, note) => rect(c, 34, H - 108, 1132, 74, FELTD) + mid(c, 600, H - 58, note, 1110, { size: 36, weight: 600 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// an engraved silver plate for a count: cut corners, a fine inner line
const plate = (c, x, y, w, h) => { const X = r1(c.RX(x, w)); const p = (i, k, extra) => `<path d="M${r1(X + i + k)} ${y + i}h${r1(w - 2 * i - 2 * k)}l${k} ${k}v${h - 2 * i - 2 * k}l-${k} ${k}h-${r1(w - 2 * i - 2 * k)}l-${k}-${k}v-${h - 2 * i - 2 * k}z"${extra}/>`; return p(0, 18, ` fill="${SILL}" stroke="${INK}" stroke-width="4"`) + p(8, 14, ` fill="none" stroke="${SILD}" stroke-width="2"`); };
const plates = (c, y, labels) => { const n = labels.length; const g = 14; const w = (1112 - g * (n - 1)) / n; return labels.map((s, i) => plate(c, 44 + i * (w + g), y, w, 172) + mid(c, 44 + i * (w + g) + w / 2, y + 52, s, w - 20, { size: n > 3 ? 36 : 35, fill: INK })).join(''); };
const plateX = (i, n) => { const w = (1112 - 14 * (n - 1)) / n; return 44 + i * (w + 14) + w / 2; };

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'ea0'; const H = 670; const X0 = 760; const y = 262;
  const half = (g) => `<path d="M-4-92A92 92 0 0 0-4 92z" fill="${SIL}" stroke="${INK}" stroke-width="5"/><path d="M-14-74A75 75 0 0 0-72-22L-14-10z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/><path d="M-14 74A75 75 0 0 1-72 22L-14 10z" fill="${g}" stroke="${INK}" stroke-width="3"/><path d="M-76-14L-22 0-76 14Q-80 0-76-14z" fill="${YEL}" stroke="${INK}" stroke-width="3"/><circle cx="-34" cy="-46" r="11" fill="${CORAL}" stroke="${INK}" stroke-width="3"/><circle cx="-34" cy="46" r="11" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>`;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs><clipPath id="${P}-c"><path d="M${X0} 0h${1200 - X0}v${H}H${X0}z"/></clipPath></defs><path d="M0 0h1200v${H}H0z" fill="${FELT}"/>`;
  let a = `<g clip-path="url(#${P}-c)"><path d="M${X0} 0h440v${H}H${X0}z" fill="${WOOD}"/><path d="${span(0, 8).map((i) => `M${X0} ${34 + i * 78}q120-${10 + (i % 3) * 6} 230 0t230 ${4 - i}`).join('')}" fill="none" stroke="${WOODD}" stroke-width="3" opacity=".6"/>`;
  a += at(1112, 582, SPOOL, ' rotate(8) scale(.92)') + at(900, 606, TWEEZ, ' rotate(-9)');
  a += `<g${mv(P, 'near', 5)}>${chain(`M806-10Q786 120 838 ${y}`)}<path d="M${lozP(797, 96, 19, 30).slice(1)}" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>${at(930, y, `<path d="M-4-20h48l16 20-16 20H-4z" fill="${SILL}" stroke="${INK}" stroke-width="4"/>${half(GREEN)}`)}</g>`;
  a += `<g${mv(P, 'back', 5)}>${chain(`M1158-10Q1178 120 1126 ${y}`)}<path d="${lozP(1167, 96, 19, 30)}" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>${at(1034, y, `${half(GREEN)}<path d="M0-26h-18v52H0z" fill="${INK}"/>`, ' scale(-1 1)')}</g>`;
  a += `<g${mv(P, 'sway', 6, 1, '50% 0')}>${wire(`M900 ${y + 90}Q982 ${y + 210} 1064 ${y + 90}`, 7)}${at(982, y + 262, FIBULA, ' scale(1.1)')}</g></g>`;
  a += `<path d="M${X0} 0v${H}" stroke="${INK}" stroke-width="7"/><path d="M${X0 - 14} 0v${H}" stroke="${SILD}" stroke-width="4" stroke-dasharray="17 11"/>`;
  s += art(c, a) + say(c, 56, 84, t.eyebrow, 680, { size: 34, fill: YEL });
  t.title.forEach((l, i) => { s += say(c, 52, (t.title.length > 2 ? 206 : 254) + i * (t.title.length > 2 ? 122 : 148), l, 690, { size: t.titleSize, font: rtl ? 'sans' : 'serif', weight: rtl ? 800 : 700 }); });
  s += say(c, 56, 540, t.subtitle[0], 690, { size: 42 }) + say(c, 56, 594, t.subtitle[1], 690, { size: 42, fill: CORL }) + say(c, 56, 642, 'symloop.com', 300, { size: 31, fill: SIL });
  return s + `<style>.${P}-mv{transform-box:fill-box}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the tray: more and more compartments ───────────────────────────────
export function plateau(t, rtl, v0 = PL.def) {
  const c = ctx(rtl); const P = 'ea1'; const css = [base(P)]; const KS = span(PL.min, PL.max); const on = maker(P, css, 'data-v', v0); const H = 1606; const l = t.l; const TX = 62; const TY = 336; const TW = 1076; const TH = 896;
  let s = head(c, t, H, '') + title(c, t);
  s += art(c, at(130, 246, LOUPE, ' rotate(-58)') + at(1010, 250, TWEEZ, ' rotate(-14)'));
  KS.forEach((n) => { s += on(n, num(c, 440, 288, n, { size: 118, anchor: 'end' }) + say(c, 466, 246, t.zone(n), 320, { size: 40 }), ` data-n="${n}"`); });
  s += say(c, 466, 294, t.total, 330, { size: 38, fill: SIL, weight: 600 });
  s += `<path d="M40 314h1120v940H40z" fill="${WOODD}" stroke="${INK}" stroke-width="5"/><path d="M${TX} ${TY}h${TW}v${TH}H${TX}z" fill="${WOOD}" stroke="${INK}" stroke-width="4"/><path${mv(P, 'gleam', 5)} d="${span(0, 10).map((i) => `M${TX + 6} ${TY + 40 + i * 80}q270-22 530 0t530 0`).join('')}" fill="none" stroke="${WOODD}" stroke-width="2.4" opacity=".4"/>`;
  KS.forEach((n) => {
    const q = plateauOf(n); const rows = n < 4 ? 1 : n < 9 ? 2 : n < 16 ? 3 : 4; const per = span(0, rows - 1).map((r) => Math.floor(n / rows) + (r < n % rows ? 1 : 0)); const h = TH / rows;
    const cells = []; per.forEach((m, r) => span(0, m - 1).forEach((j) => cells.push({ x: TX + (j * TW) / m, y: TY + r * h, w: TW / m })));
    // the bead size that lets the fullest compartment keep all its beads
    const fits = (p) => cells.every((z, i) => Math.floor((z.w - 34) / p) * Math.floor((h - 134) / p) >= q.fit[i]); let p = 54; while (!fits(p)) p -= 1;
    const good = []; const low = []; const top = []; const okN = []; const lowN = []; let tri = '';
    cells.forEach((z, i) => { const nc = Math.floor((z.w - 34) / p); const cx = z.x + z.w / 2; const f = q.fit[i]; const R = Math.ceil(f / nc); const y0 = z.y + 60 + (h - 130 - R * p) / 2 + p / 2; span(0, f - 1).forEach((k) => { const r = Math.floor(k / nc); const m = Math.min(nc, f - r * nc); (f < FLOOR ? low : good).push([r1(c.X(cx + ((k % nc) - (m - 1) / 2) * p)), y0 + r * p]); });
      top.push([cx, z.y + 46, nf(l, q.size[i])]); (f < FLOOR ? lowN : okN).push([f < FLOOR ? cx + 18 : cx, z.y + h - 20, f]); if (f < FLOOR) { const X = c.X(cx - 26); tri += `M${r1(X)} ${r1(z.y + h - 26)}l-15-26h30z`; } });
    const walls = per.map((m, r) => (r ? `M${TX} ${r1(TY + r * h)}h${TW}` : '') + span(1, m - 1).map((j) => `M${r1(c.X(TX + (j * TW) / m))} ${r1(TY + r * h)}v${r1(h)}`).join('')).join('');
    s += on(n, (walls ? `<path d="${walls}" stroke="${INK}" stroke-width="13"/><path d="${walls}" stroke="${SIL}" stroke-width="7"/>` : '') + `<g class="${P}-mv ${P}-st">${bead(`${P}-b${n}`, good, p - 6, BLUE, '#9DC0F2')}${bead(`${P}-c${n}`, low, p - 6, CORAL, '#FFD2C6')}</g>` + (tri ? `<path d="${tri}" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>` : '') + nums(c, 38, INK, top) + nums(c, 50, BLUE, okN) + nums(c, 50, '#A92C14', lowN), ` data-cells="${n}" data-beads="${good.length + low.length}"`);
  });
  const y1 = 1290; s += plates(c, y1, t.box);
  KS.forEach((n) => { const q = plateauOf(n); s += on(n, num(c, plateX(0, 3), y1 + 144, q.med, { size: 92, anchor: 'middle', fill: INK }) + num(c, plateX(1, 3), y1 + 144, q.low, { size: 92, anchor: 'middle', fill: q.low ? CORAL : INK }) + num(c, plateX(2, 3), y1 + 144, q.lastFit, { size: 92, anchor: 'middle', fill: q.lastFit < FLOOR ? CORAL : INK }), ` data-med="${q.med}" data-low="${q.low}" data-last="${q.lastFit}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. twelve dishes ──────────────────────────────────────────────────────
export function coupelles(t, rtl, v0 = CO.def) {
  const c = ctx(rtl); const P = 'ea2'; const css = [base(P)]; const KS = span(CO.min, CO.max); const on = maker(P, css, 'data-v', v0); const H = 1484; const CX = (i) => 44 + (i % 4) * 280; const CY = (i) => [326, 650, 904][Math.floor(i / 4)];
  const pet = span(0, 11).map((i) => { const g = (i * Math.PI) / 6; const p = (r, d) => `${r1(Math.cos(g + d) * r)} ${r1(Math.sin(g + d) * r)}`; return `M${p(82, -0.17)}L${p(82, 0.17)}L${p(70, 0)}z`; }).join('');
  let s = head(c, t, H, `<g id="${P}-d"><circle r="90" fill="${SIL}" stroke="${INK}" stroke-width="5"/><path d="${pet}" fill="${GREEN}" stroke="${INK}" stroke-width="2"/><circle r="67" fill="${SILL}" stroke="${INK}" stroke-width="3.4"/><path d="M-50-28a57 57 0 0 1 30-26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`) + title(c, t);
  s += art(c, at(150, 240, SPOOL, ' scale(.78)') + at(1056, 250, FIBULA, ' translate(0 44) scale(.95)'));
  KS.forEach((v) => { s += on(v, num(c, 430, 292, v, { size: 118, anchor: 'end' }) + say(c, 456, 246, t.per(v), 480, { size: 40 }), ` data-per="${v}"`); });
  s += say(c, 456, 294, t.week, 460, { size: 38, fill: SIL, weight: 600 });
  s += art(c, span(0, NP - 1).map((i) => `<use href="#${P}-d" x="${CX(i) + 96}" y="${CY(i) + 100}"/>`).join(''));
  // ten places in a dish, twelve beads per row on the felt
  const place = [[-15, 0], [15, 0], [0, -29], [0, 29], [-30, -29], [30, 29], [30, -29], [-30, 29], [-45, 0], [45, 0]];
  KS.forEach((v) => { const q = coupellesOf(v); const a = []; const b = []; const big = []; const plus = [];
    q.got.forEach((g, i) => { span(0, q.read[i] - 1).forEach((k) => a.push([c.X(CX(i) + 96 + place[k][0]), CY(i) + 100 + place[k][1]])); span(0, g - q.read[i] - 1).forEach((k) => b.push([c.X(CX(i) + 18 + (k % 12) * 21), CY(i) + 212 + Math.floor(k / 12) * 21])); if (g) big.push([CX(i) + 234, CY(i) + 74, q.read[i]]); if (g > q.read[i]) plus.push([CX(i) + 232, CY(i) + 140, c.rtl ? `${g - q.read[i]}+` : `+${g - q.read[i]}`]); });
    s += on(v, `<g class="${P}-mv ${P}-st">${bead(`${P}-a${v}`, a, 29, BLUE, '#9DC0F2')}${bead(`${P}-b${v}`, b, 20, CORAL, '#FFD2C6')}</g>` + nums(c, 60, SILL, big) + nums(c, 46, CORL, plus), ` data-read="${a.length}" data-un="${b.length}"`); });
  // a dish with nothing keeps its word
  span(0, NP - 1).forEach((i) => { const L = KS.filter((v) => !coupellesOf(v).got[i]); s += on(L, nums(c, 60, SILL, [[CX(i) + 234, CY(i) + 74, 0]]) + mid(c, CX(i) + 96, CY(i) + 112, t.none, 130, { size: 36, fill: INK }), ` data-none="${i + 1}"`); });
  const y1 = 1150; s += plates(c, y1, t.box);
  KS.forEach((v) => { const q = coupellesOf(v); s += on(v, [q.sent, q.nr, q.un, q.none].map((n, i) => num(c, plateX(i, 4), y1 + 142, n, { size: 88, anchor: 'middle', fill: i > 1 && n ? CORAL : i === 1 ? BLUE : INK })).join(''), ` data-sent="${q.sent}" data-nr="${q.nr}" data-nu="${q.un}" data-nn="${q.none}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. a safety chain of five clasps ──────────────────────────────────────
export function maillons(t, rtl, s0 = LK_DEF) {
  const c = ctx(rtl); const P = 'ea3'; const css = [base(P)]; const Q = states(LK).map((q) => ({ q, r: maillonsOf(q) })); const on = toggler(P, css, s0, LK); const H = 1668; const when = (g) => Q.filter(g).map((z) => z.q);
  const y0 = 256; const dy = 132; const LY = (i) => 364 + i * 206; const W = 440;
  let s = head(c, t, H, `${hatch(P)}<path id="${P}-p" d="M16 0h${W - 32}l16 16v84l-16 16H16L0 100V16z"/>`) + title(c, t);
  s += art(c, `<g${mv(P, 'sway', 7, 0, '50% 0')}>${chain('M600 196V1308')}</g>`);
  s += mid(c, 44 + W / 2, 232, t.side[0], W, { size: 42, fill: SIL }) + mid(c, 716 + W / 2, 232, t.side[1], W, { size: 42, fill: CORL });
  // empty places on the felt
  s += AT.map((a, i) => [44, 716].map((x) => `<use href="#${P}-p" x="${c.RX(x, W)}" y="${y0 + i * dy}" fill="none" stroke="${SILD}" stroke-width="2.4" stroke-dasharray="6 10" opacity=".6"/>`).join('')).join('');
  // the five clasps: closed and enamelled, or open and bare
  const col = { tel: BLUE, video: GREEN, flou: YEL, msg: BLUE, hum: GREEN };
  LK.forEach((k, i) => { const y = LY(i); const X = c.X(600); const f = col[k]; const ink = f === YEL ? INK : SILL; const name = (fill) => mid(c, 600, y + 41, t.lock[k][0], 192, { size: 36, fill });
    const shell = (d) => `<path d="M${X - 94} ${y - 58}h${188}q16 58 0 ${128}h-188q-16-70 0-128z" ${d}/>`;
    s += on(when((z) => z.q[k]), shell(`fill="${f}" stroke="${INK}" stroke-width="12"`) + shell(`fill="none" stroke="${SIL}" stroke-width="6"`) + num(c, 566, y - 4, i + 1, { size: 52, anchor: 'middle', fill: ink }) + tickM(c.X(634), y - 22, 17, ink, 9) + name(ink), ` data-lock="${k}"`);
    s += on(when((z) => !z.q[k]), shell(`fill="${FELTD}" stroke="${SIL}" stroke-width="5" stroke-dasharray="150 34"`) + num(c, 566, y - 4, i + 1, { size: 52, anchor: 'middle', fill: SIL }) + line(`M${c.X(634) - 16} ${y - 20}h32`, SIL, 7) + name(SIL)); });
  // each attempt is one engraved piece, on one side of the chain
  AT.forEach((a, i) => { const y = y0 + i * dy; const good = a === HONEST; const words = (x, fill) => t.who[a].map((w, j) => say(c, x + 92, y + 48 + j * 44, w, W - 100, { size: 36, fill })).join('');
    [null, ...LK].forEach((k) => { const L = when((z) => z.r.stop[a] === k); if (!L.length) return; const x = k ? 44 : 716; const alarm = good ? !!k : !k; const jx = c.X(x + 47); const jew = `<path d="${lozP(jx, y + 58, 34, 46)}" fill="${alarm ? CORAL : k ? SIL : GREEN}" stroke="${INK}" stroke-width="4"/>`;
      s += on(L, `<g class="${P}-mv ${P}-st"><use href="#${P}-p" x="${c.RX(x, W)}" y="${y}" fill="${SILL}" stroke="${alarm ? CORAL : INK}" stroke-width="${alarm ? 7 : 4}"/>${jew}</g>` + (k ? num(c, x + 47, y + 74, LK.indexOf(k) + 1, { size: 44, anchor: 'middle', fill: alarm ? '#fff' : INK }) : good ? tickM(jx, y + 60, 14, '#fff', 8) : crossM(jx, y + 58, 12, '#fff', 8)) + words(x, INK), ` data-${k ? 'stop' : 'pass'}="${a}${k ? `:${k}` : ''}"${alarm ? ` data-alarm="${a}"` : ''}`); }); });
  const y1 = 1340; s += plates(c, y1, t.box); const box = (f, i, fill, name) => [...new Set(Q.map(({ r }) => f(r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, plateX(i, 3), y1 + 144, n, { size: 92, anchor: 'middle', fill: n ? fill : INK }), ` data-${name}="${n}"`); });
  box((r) => r.pass.length, 0, CORAL, 'np'); box((r) => r.held.length, 1, INK, 'nh'); box((r) => r.hurt, 2, CORAL, 'nx');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. one round brooch, twelve fields ────────────────────────────────────
export function broche(t, rtl, k0 = VW_DEF) {
  const c = ctx(rtl); const P = 'ea4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const H = 1528; const cx = 600; const cy = 810; const R = 506; const r0 = 172;
  // the wide words sit on the sides of the brooch
  const ORDER = ['prenom', 'nom', 'cherche', 'messages', 'verif', 'claire', 'age', 'floue', 'tel', 'signal', 'adresse', 'wilaya']; const FILL = [BLUE, YEL, GREEN];
  const pt = (g, r) => { const a = (g * Math.PI) / 180; return [cx + Math.sin(a) * r, cy - Math.cos(a) * r]; }; const xy = (p) => `${r1(p[0])} ${r1(p[1])}`;
  const wedge = (i, g, a, b) => { const m = i * 30; const da = (g / a) * 57.3; const db = (g / b) * 57.3; return `M${xy(pt(m - 15 + da, a))}L${xy(pt(m - 15 + db, b))}A${b} ${b} 0 0 1 ${xy(pt(m + 15 - db, b))}L${xy(pt(m + 15 - da, a))}A${a} ${a} 0 0 0 ${xy(pt(m - 15 + da, a))}z`; };
  let s = head(c, t, H, hatch(P)) + title(c, t);
  s += `<circle cx="${cx}" cy="${cy}" r="${R + 26}" fill="${SIL}" stroke="${INK}" stroke-width="6"/><g${mv(P, 'gleam', 4.5)}><circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="none" stroke="${SILD}" stroke-width="12" stroke-dasharray="4 9"/></g>`;
  ORDER.forEach((k, i) => { const Y = VW.filter((w) => SEE[w].includes(k)); const Z = VW.filter((w) => !Y.includes(w)); const d = wedge(i, 7, r0 + 16, R); const f = FILL[i % 3]; const ink = f === YEL ? INK : SILL; const g = i * 30; const L = t.field[k]; const [wx, wy] = pt(g, g % 180 === 90 ? 344 : g % 180 === 0 ? 372 : 362); const [sx, sy] = pt(g, g % 180 === 90 ? 474 : 468); const y0 = wy + 13 - ((L.length - 1) * 40) / 2; const w = Math.max(...L.map((q) => q.length)) * (c.rtl ? 18 : 20) + 20;
    const words = (fill) => L.map((q, j) => mid(c, wx, y0 + j * 40, q, 250, { size: 36, fill })).join('');
    s += on(Y, art(c, `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="4"/><path class="${P}-mv" style="animation:${P}-gleam ${r1(3 + (i % 4) * 0.6)}s ease-in-out infinite" d="${wedge(i, 22, R - 24, R - 14)}" fill="#fff" opacity=".5"/>`) + words(ink) + tickM(c.X(sx), sy, 13, ink, 8), ` data-see="${k}"`);
    s += on(Z, art(c, `<path d="${d}" fill="${SIL}"/><path d="${d}" fill="url(#${P}-h)" stroke="${INK}" stroke-width="4"/>`) + rect(c, wx - w / 2, y0 - 36, w, L.length * 40 + 8, SIL) + words('#3A4854') + `<path d="${lozP(c.X(sx), sy, 20, 20)}" fill="${SIL}"/>` + line(`M${r1(c.X(sx) - 12)} ${r1(sy)}h24`, '#3A4854', 7), ` data-hide="${k}"`); });
  // coral cabochons between the fields, and the count in the middle
  s += span(0, 11).map((i) => { const [x, y] = pt(i * 30 + 15, R - 2); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="13" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>`; }).join('');
  s += `<circle cx="${cx}" cy="${cy}" r="${r0}" fill="${SILL}" stroke="${INK}" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${r0 - 13}" fill="none" stroke="${SILD}" stroke-width="8" stroke-dasharray="3 7"/>`;
  VW.forEach((w) => { const q = brocheOf(w); const a = q.vis.length; s += on(w, num(c, 600, cy + 6, a, { size: 138, anchor: 'middle', fill: INK }) + mid(c, 600, cy + 62, t.vis[a > 1 ? 1 : 0], 260, { size: 38, fill: INK }) + mid(c, 600, cy + 108, t.of, 200, { size: 36, weight: 600, fill: INK }) + mid(c, 600, 234, t.who[w], 1000, { size: 46 }), ` data-a="${a}" data-b="${q.hid.length}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a necklace of seventy-two hours ────────────────────────────────────
export function sautoir(t, rtl, v0 = SA.def) {
  const c = ctx(rtl); const P = 'ea5'; const css = [base(P)]; const KS = span(SA.min, SA.max, SA.step); const on = maker(P, css, 'data-v', v0); const H = 1360; const x0 = 84; const u = 43; const Y0 = (d) => 290 + d * 246; const SAG = 92;
  const pos = (h, d = Math.min(2, Math.floor(h / 24))) => { const e = (h - d * 24) / 24; return [x0 + e * 24 * u, Y0(d) + 4 * SAG * e * (1 - e)]; };
  let s = head(c, t, H, `<path id="${P}-l" d="M0-32l22 32-22 32-22-32z" stroke="${INK}" stroke-width="4"/>`) + title(c, t);
  const curve = (d) => `M${x0} ${Y0(d)}Q600 ${Y0(d) + 2 * SAG} ${x0 + 24 * u} ${Y0(d)}`;
  s += art(c, `${[0, 1, 2].map((d) => `<g${mv(P, 'sway', 7 + d, d * 2, '50% 0')}>${chain(curve(d))}</g>`).join('')}`);
  // days and hours, away from the strand
  s += [0, 1, 2].map((d) => mid(c, 600, Y0(d) + 32, t.day[d], 300, { size: 40 })).join('');
  s += nums(c, 36, SIL, [0, 1, 2].flatMap((d) => [0, 6, 12, 18, 24].map((h) => { const [x, y] = pos(d * 24 + h, d); return [x, y + 78, d * 24 + h]; })));
  // people contacted: coral with a cross; not contacted because the account was stopped in time: empty silver
  WR.forEach((w, i) => { const [x, y] = pos(w); const X = r1(c.X(x)); const Y = KS.filter((h) => h > w); const Z = KS.filter((h) => h < w); s += on(Y, `<g class="${P}-mv ${P}-st"><circle cx="${X}" cy="${r1(y)}" r="20" fill="${CORAL}" stroke="${INK}" stroke-width="4"/></g>` + crossM(X, y, 7, '#fff', 5), ` data-w="${i + 1}"`) + on(Z, `<circle cx="${X}" cy="${r1(y)}" r="15" fill="${FELT}" stroke="${SIL}" stroke-width="4"/>`, ` data-z="${i + 1}"`); });
  // the three reports sit on the first strand
  s += RP.map((h, i) => { const [x, y] = pos(h); return `<use href="#${P}-l" x="${r1(c.X(x))}" y="${r1(y)}" fill="${i === RP.length - 1 ? YEL : SILL}"/>` + num(c, x, y + 13, i + 1, { size: 36, anchor: 'middle', fill: INK }); }).join('');
  // the clasp at the hour when a person reads
  KS.forEach((h) => { const d = h && h % 24 === 0 ? h / 24 - 1 : Math.floor(h / 24); const [xh, y] = pos(h, d); const x = h ? xh : xh - 38; const X = c.X(x); const w = 104; const px = Math.max(44, Math.min(1156 - w, x - w / 2)); s += on(h, `<path d="M${r1(X - 13)} ${r1(y - 44)}h26v88h-26z" fill="${YEL}" stroke="${INK}" stroke-width="5"/>` + rect(c, px, y - 96, w, 52, YEL, ` stroke="${INK}" stroke-width="5"`) + mid(c, px + w / 2, y - 58, t.read, w - 8, { size: 36, fill: INK }), ` data-h="${h}"`); });
  const y1 = 1030; s += plates(c, y1, t.box);
  KS.forEach((h) => { const q = sautoirOf(h); s += on(h, num(c, plateX(0, 3), y1 + 144, q.hand, { size: 92, anchor: 'middle', fill: q.hand ? CORAL : INK }) + num(c, plateX(1, 3), y1 + 144, q.auto, { size: 92, anchor: 'middle', fill: INK }) + (c.rtl ? num(c, plateX(2, 3) - 36, y1 + 144, q.wait, { size: 92, anchor: 'middle', fill: q.wait ? CORAL : INK }) + say(c, plateX(2, 3) + 42, y1 + 140, t.h('').trim(), 90, { size: 50, fill: INK }) : num(c, plateX(2, 3), y1 + 144, t.h(q.wait), { size: 88, anchor: 'middle', fill: q.wait ? CORAL : INK })), ` data-hand="${q.hand}" data-auto="${q.auto}" data-wait="${q.wait}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const plateauControls = range('plateau', PL);
export const coupellesControls = range('coupelles', CO);
export const maillonsControls = (locale) => { const q = of(locale, 'maillons'); return { type: 'toggles', label: q.label, options: LK.map((value) => ({ value, label: q.options[value], on: !!LK_DEF[value] })), readout: q.say }; };
export const brocheControls = (locale) => { const q = of(locale, 'broche'); return { type: 'choice', label: q.label, options: VW.map((value) => ({ value, label: q.options[value] })), default: VW_DEF, readout: q.say }; };
export const sautoirControls = range('sautoir', SA);
