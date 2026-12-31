// Bespoke animated figures for the 2027 post "Application prise de notes" (building notes into a company's own application).
// One world: a pneumatic tube post room of the 1930s. A wall of cream tiles crossed by polished brass tubes with elbows and flanges, capsules with felt
// rings and leather caps, a small rolled slip behind their window, receiving hoods with a flap, wire baskets, a sorting counter in dark oak covered with
// bottle green felt, a brass date stamp, a desk bell, valves with levers. A note is a slip of ruled paper.
// Read in time = slip unrolled flat under a pince-nez; read too late = slip with a folded corner and a stopped clock; never read = closed capsule at the
// bottom of a basket; lost = open, empty capsule; seen by someone who should not = a slip under a raised flap. States differ by their drawing, never by colour alone.
//  coverArt():  the cover; a hood, a basket and a closed capsule with its slip in the window.
//  champs():    reader-driven range (data-v, compulsory fields): a slip that grows, and 40 visits.
//  versions():  reader-driven choice (data-choice): two tubes, one box, the corrected lines.
//  chemin():    reader-driven choice (data-choice): the journey of a note, and 30 notes on three counters.
//  validite():  reader-driven range (data-v, 1 to 6, an index into the delays): a rack of 60 slips and twelve piles of questions.
//  lecteurs():  reader-driven toggles (data-t-*): five valves and 24 notes.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on an enamel
// plate, a card or plain paper, never on a tube, a flange, a tile joint or a capsule. Animation is CSS only. A reader-driven state only switches when the SVG
// sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, CH, VISITES, etatVisite, champs as champsOf, LIGNES, REP, TEC, NC, REGLES, REG_DEF, versions as versionsOf, LIEUX, LIE_DEF, lieu,
  TYPES, PAR_TYPE, NOTES4, VA, delai, vie, validite as validiteOf, GROUPES, GRO_DEF, TYPES5, NOTES5, lecteurs as lecteursOf, ETATS5,
} from './poste-pneumatique-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#1B2A4A'; const SOFT = '#474C5C'; const GREEN = '#1F4A38'; const OX = '#7A1F24';
const TILE = '#EFE5CC'; const TILE2 = '#F6EFDD'; const JOINT = '#D5C7A4'; const PLATE = '#FCF9F0'; const CARD = '#F4EBD3'; const PAPER = '#FFFDF6'; const RULE = '#A9B7CC';
const BRASS = '#B88A36'; const BRASS2 = '#EBD08A'; const BRASS3 = '#73531B'; const OAK = '#4A2F1D'; const OAK2 = '#6B4729'; const OAK3 = '#2D1B10'; const FELT = '#24523F'; const FELT2 = '#33694F'; const RING = '#8DBB9F'; const SHADE = '#5C4B2C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PLATE, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PLATE, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-file{animation:${P}-file 6s linear infinite}@keyframes ${P}-file{0%{transform:translate(-190px,0)}70%,100%{transform:translate(190px,0)}}.${P}-elif{animation:${P}-elif 6s linear infinite}@keyframes ${P}-elif{0%{transform:translate(190px,0)}70%,100%{transform:translate(-190px,0)}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-pose{0%{opacity:.2;transform:translate(0,-14px)}100%{opacity:1;transform:none}}@keyframes ${P}-deplie{0%{transform:scaleY(.15)}100%{transform:none}}.${P}-deplie{transform-box:fill-box;transform-origin:50% 0}@keyframes ${P}-sonne{0%,100%{transform:none}20%,60%{transform:rotate(-7deg)}40%,80%{transform:rotate(7deg)}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-file,svg .${P}-elif,svg .${P}-pop,svg .${P}-pose,svg .${P}-deplie,svg .${P}-sonne{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { pop: '.3s', pose: '.35s', deplie: '.4s', sonne: '.6s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a slip unrolls, a capsule drops, a bell shakes
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── the room: tiles, brass, oak ───────────────────────────────────────────
const defsRoom = (P) => `<pattern id="${P}T" width="120" height="80" patternUnits="userSpaceOnUse"><rect width="120" height="80" fill="${JOINT}"/><rect x="1.5" y="1.5" width="117" height="77" rx="3" fill="${TILE}"/><path d="M5 5H115" stroke="${TILE2}" stroke-width="3"/></pattern>`;
const pipe = (d, w = 40) => [[OAK3, w + 5], [BRASS3, w], [BRASS, w * 0.78], [BRASS2, w * 0.24]].map(([col, z]) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(z)}" stroke-linejoin="round"/>`).join('');
// a flange across a tube: v = the tube is vertical
const bride = (x, y, w = 40, v = false) => put(x, y, box(-9, -w * 0.76, 18, w * 1.52, BRASS3, 4) + box(-6, -w * 0.72, 9, w * 1.44, BRASS, 3) + disc(-1, -w * 0.58, 3.4, OAK3) + disc(-1, w * 0.58, 3.4, OAK3), 1, v ? 90 : 0);
// a capsule lying on its side, 72 long: felt rings, leather caps, a window with the rolled slip
const CAPS = box(-36, -14, 9, 28, OX, 4) + box(27, -14, 9, 28, OX, 4) + box(-28, -16, 56, 32, BRASS, 3) + box(-28, -16, 11, 32, RING, 2, ` stroke="${GREEN}" stroke-width="1.6"`) + box(17, -16, 11, 32, RING, 2, ` stroke="${GREEN}" stroke-width="1.6"`) + box(-14, -10, 28, 20, PAPER, 3, ` stroke="${BRASS3}" stroke-width="2"`) + line('M-9-4H9M-9 3H5', INK, 2.4);
// open and empty: the cap lies beside, the window is dark
const VIDEC = box(-24, -16, 50, 32, BRASS, 3) + box(-24, -16, 11, 32, RING, 2, ` stroke="${GREEN}" stroke-width="1.6"`) + box(15, -16, 11, 32, RING, 2, ` stroke="${GREEN}" stroke-width="1.6"`) + box(-9, -10, 20, 20, OAK3, 3, ` stroke="${BRASS3}" stroke-width="2"`) + box(26, -14, 9, 28, OX, 4) + `<ellipse cx="-25" cy="0" rx="6" ry="15" fill="${OAK3}" stroke="${BRASS2}" stroke-width="2"/>` + put(-40, 13, box(-5, -13, 10, 26, OX, 4), 1, 62);
const LORGNON = `<circle cx="-12" cy="0" r="10.5" fill="${PAPER}" fill-opacity=".35" stroke="${INK}" stroke-width="3.6"/><circle cx="12" cy="0" r="10.5" fill="${PAPER}" fill-opacity=".35" stroke="${INK}" stroke-width="3.6"/>` + line('M-3-3Q0-9 3-3M22-3Q30 4 27 18', INK, 3);
const HORLOGE = disc(0, 0, 15, BRASS3) + disc(0, 0, 11.5, PAPER) + line('M0-7V0L6 4', INK, 2.8) + line('M-15 15L15-15', OX, 4);
const feuille = (d = 'M-26-36H26V36H-26Z') => shape(d, SHADE, ' transform="translate(3 4)" opacity=".4"') + shape(d, PAPER, ` stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`);
const LIG = 'M-18-26H6M-18-15H18M-18-4H14';
const LUE = feuille() + line(LIG, INK, 3.2) + put(0, 17, LORGNON);
const TARD = feuille('M-26-36H8L26-18V36H-26Z') + shape('M8-36L26-18H8Z', CARD, ` stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + line('M-18-26H0M-18-15H10M-18-4H14', INK, 3.2) + put(10, 20, HORLOGE);
const PANIER = shape('M-35-24H35L27 32H-27Z', CARD, ` stroke="${OAK2}" stroke-width="3" stroke-linejoin="round"`) + put(0, 14, CAPS, 0.68) + line('M-33-8H33M-30 8H30M-19-24L-14 32M0-24V32M19-24L14 32', OAK2, 1.8);
const ANNEAU = `<ellipse cx="0" cy="6" rx="24" ry="16" fill="none" stroke="${BRASS3}" stroke-width="8"/><ellipse cx="0" cy="6" rx="24" ry="16" fill="none" stroke="${BRASS2}" stroke-width="4.6"/>`;
const TAMPON = `<circle r="15" fill="none" stroke="${GREEN}" stroke-width="3.6"/><path d="M-9 0H9M-6-6H6M-6 6H6" stroke="${GREEN}" stroke-width="2.8"/>`;
const VRAIE = feuille() + line(LIG, INK, 3.2) + put(6, 17, TAMPON);
const PERIMEE = put(-3, 0, shape('M-26-36H6L-2-20L6-6L-6 10L2 24L-4 36H-26Z', PAPER, ` stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + line('M-18-26H-8M-18-15H-8M-18-4H-6M-18 8H-12', INK, 3.2)) + put(5, 2, shape('M10-36H26V36H0L6 24L-2 10L10-6L2-20Z', PAPER, ` stroke="${OX}" stroke-width="2.4" stroke-linejoin="round"`) + line('M14-24H20M16-10H20M10 14H19', OX, 3.2), 1, 7);
const PINCE = `<rect x="-24" y="-30" width="48" height="64" fill="none" stroke="${BRASS2}" stroke-width="2.2" stroke-dasharray="4 7"/>` + shape('M-13-41H13L9-26H-9Z', BRASS, ` stroke="${BRASS3}" stroke-width="2"`) + disc(0, -34, 3, OAK3);
const OEIL = shape('M-23 0Q0-19 23 0Q0 19-23 0Z', PAPER, ` stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"`) + disc(0, 0, 6.5, INK);
const VOLET = line('M-37-30L30-47', OAK3, 13) + line('M-37-30L30-47', BRASS2, 7.5) + disc(-37, -30, 7, BRASS, ` stroke="${OAK3}" stroke-width="2.4"`) + put(0, -66, OEIL);
const CLOCHE = shape('M-34 12Q-34-30 0-30Q34-30 34 12Z', BRASS, ` stroke="${BRASS3}" stroke-width="3"`) + line('M-20 4Q-20-16-6-20', BRASS2, 5) + box(-42, 12, 84, 11, OAK, 4) + box(-4, -42, 8, 13, BRASS3, 2) + disc(0, -44, 6.5, BRASS2, ` stroke="${BRASS3}" stroke-width="2"`);
const MINI = { utile: LUE, ecrite: put(0, 0, CAPS, 0.88), sans: ANNEAU, b: LUE, l: TARD, n: PANIER, vraie: VRAIE, perimee: PERIMEE, retiree: PINCE };
const minis = (P, L) => L.map((k) => `<g id="${P}m-${k}">${MINI[k]}</g>`).join('');
const use = (id, x, y, k = 1) => (k === 1 ? `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>` : `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)}) scale(${k})"/>`);

const vis = (x, y) => disc(x, y, 5, BRASS) + line(`M${r1(x - 3)} ${r1(y - 3)}L${r1(x + 3)} ${r1(y + 3)}`, BRASS3, 1.8);
// an enamel plate: green rim, a brass screw in each corner
const plaque = (P, c, x, y, w, h, screws = true) => { const X = c.RX(x, w); return box(X + 3, y + 6, w, h, SHADE, 10, ' opacity=".4"') + box(X, y, w, h, GREEN, 10) + box(X + 5, y + 5, w - 10, h - 10, PLATE, 6) + `<rect x="${r1(X + 10)}" y="${r1(y + 10)}" width="${r1(w - 20)}" height="${r1(h - 20)}" rx="4" fill="none" stroke="${GREEN}" stroke-width="1.6"/>` + (screws ? [[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]].map(([a, b]) => vis(X + a, y + b)).join('') : ''); };
// a card in a brass holder
const carte = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 2, y + 4, w, h, OAK3, 4, ' opacity=".4"') + box(X, y, w, h, BRASS3, 4) + box(X + 2, y + 2, w - 4, h - 4, BRASS, 3) + box(X + 6, y + 6, w - 12, h - 12, CARD, 1); };
// a counter seen from above: oak frame, green felt
const comptoir = (x, y, w, h) => box(x + 4, y + 8, w, h, SHADE, 8, ' opacity=".45"') + box(x, y, w, h, OAK, 8) + line(`M${r1(x + 12)} ${r1(y + 7)}H${r1(x + w - 12)}`, OAK2, 4) + box(x + 13, y + 13, w - 26, h - 26, FELT, 4) + box(x + 18, y + 18, w - 36, h - 36, 'none', 3, ` stroke="${FELT2}" stroke-width="2.4"`);
// the tube at the top of every figure, with a glass section where a capsule goes by
const fileTube = (P, c, y = 38) => pipe(`M0 ${y}H1200`, 44) + [90, 380, 820, 1110].map((x) => bride(x, y, 44)).join('') + `<clipPath id="${P}V"><rect x="450" y="${y - 17}" width="300" height="34" rx="6"/></clipPath>` + box(444, y - 23, 312, 46, BRASS3, 8) + box(450, y - 17, 300, 34, '#E4EBE2', 6) + `<g clip-path="url(#${P}V)">${put(600, y, `<g class="${P}-${c.rtl ? 'elif' : 'file'}">${put(0, 0, CAPS, 0.9)}</g>`)}</g>` + line(`M460 ${y - 11}H740`, '#FFFFFF', 3, ' opacity=".7"');

const Y0 = 88; const HT = 200; const YC = Y0 + HT + 24;
const sheet = (P, c, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${defsRoom(P)}${defs}</defs>${box(0, 0, 1200, H, `url(#${P}T)`)}${box(0, H - 26, 1200, 26, OAK)}${box(0, H - 26, 1200, 5, OAK2)}${fileTube(P, c)}`;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return plaque(P, c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 74, t.title, 1040, { size: 56, weight: 800 }) + mid(c, 600, Y0 + 124, a, 1070, { fill: SOFT, weight: 600 }) + mid(c, 600, Y0 + 170, b, 700, { fill: OX }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]
const LEG = 34 + 84 + 52;
const legend = (P, c, y, L, foot) => { let s = plaque(P, c, 40, y, 1120, LEG, false); const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 28) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 60, d) + say(c, x + 2 * h + 18, y + 72, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); return s + mid(c, 600, y + 146, foot, 1080, { fill: SOFT, weight: 600 }); };
// result plates: two lines, then a large number
const tuile = (P, c, x, y, w, L) => plaque(P, c, x, y, w, 214, false) + L.map((q, j) => mid(c, x + w / 2, y + 56 + j * 40, q, w - 34, { fill: SOFT, weight: 600 })).join('');
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n) => { const w = 360; return gets.map((g, i) => { const x = 40 + i * 380; return tuile(P, c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 182, show(v, i), { size: 76, fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };
const nomPlaque = (P, c, on, keys, nom, y = YC) => plaque(P, c, 40, y, 1120, 82, false) + keys.map((k) => on(k, mid(c, 600, y + 54, typeof nom === 'function' ? nom(k) : nom[k], 1070, { size: 38 }))).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pp0'; const H = 670; const X = rtl ? 0 : 640; const cx = X + 280;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${defsRoom(P)}</defs>${box(0, 0, 1200, H, `url(#${P}T)`)}`;
  // two tubes come down from the ceiling: one elbow, one straight into the hood
  s += pipe(`M${X + 30} 0V96Q${X + 30} 130 ${X + 64} 130H${cx + 146}Q${cx + 180} 130 ${cx + 180} 164V560`, 34) + bride(X + 30, 50, 34, true) + bride(cx + 180, 260, 34, true) + bride(cx + 180, 430, 34, true) + bride(cx + 78, 130, 34) + bride(cx - 130, 130, 34);
  s += pipe(`M${cx} 0V214`, 78) + bride(cx, 40, 78, true) + bride(cx, 176, 78, true);
  // the receiving hood and its flap, open
  s += shape(`M${cx - 66} 200H${cx + 66}L${cx + 104} 296H${cx - 104}Z`, BRASS3) + shape(`M${cx - 58} 206H${cx + 58}L${cx + 92} 290H${cx - 92}Z`, BRASS) + line(`M${cx - 40} 216L${cx - 68} 280`, BRASS2, 9) + box(cx - 112, 288, 224, 15, BRASS3, 5) + line(`M${cx + 104} 304L${cx + 146} 382`, OAK3, 17) + line(`M${cx + 104} 304L${cx + 146} 382`, BRASS, 11) + disc(cx + 104, 302, 10, BRASS3);
  // the sorting counter, the basket, and the capsule that nobody has opened
  s += box(X, 556, 560, 114, OAK) + box(X, 556, 560, 10, OAK2) + line(`M${X + 10} 600H${X + 550}M${X + 10} 640H${X + 550}`, OAK3, 3);
  s += shape(`M${cx - 150} 372H${cx + 128}L${cx + 104} 560H${cx - 126}Z`, CARD, ` opacity=".75"`) + an(P, 'pose', put(cx - 10, 494, CAPS, 2.9, rtl ? 7 : -7));
  s += line(`M${cx - 150} 372H${cx + 128}L${cx + 104} 560H${cx - 126}Z`, OAK2, 8) + line(`M${cx - 144} 416H${cx + 122}M${cx - 138} 462H${cx + 116}M${cx - 132} 510H${cx + 110}` + [-96, -44, 8, 62].map((a) => `M${cx + a} 372L${cx + a * 0.86} 560`).join(''), OAK2, 3.4);
  s += put(X + 66, 530, CLOCHE, 1.15);
  s += plaque(P, c, 40, 44, 580, 582) + say(c, 84, 122, t.eyebrow, 480, { size: 32, fill: SOFT }); const step = rtl ? 122 : 100;
  t.title.forEach((l, i) => { s += say(c, 80, (rtl ? 262 : 230) + i * step, l, 520, { size: t.titleSize, weight: 800 }); });
  s += say(c, 84, 494, t.subtitle[0], 510, { size: 38 }) + say(c, 84, 544, t.subtitle[1], 510, { size: 38, fill: OX }) + say(c, 84, 592, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. a slip that grows, and forty visits ────────────────────────────────
export function champs(t, rtl, v0 = CH.def) {
  const c = ctx(rtl); const P = 'pp1'; const css = [base(P)]; const VS = span(CH.min, CH.max); const on = maker(P, css, 'data-v', v0); const yT = YC + 110; const hT = 690; const yX = yT + hT + 32; const yL = yX + 214 + 26; const H = yL + LEG + 58;
  let s = sheet(P, c, H, t, minis(P, ['utile', 'ecrite', 'sans'])) + title(P, c, t) + nomPlaque(P, c, on, VS, t.nom);
  // the pad on the counter: the application's own lines, the sentence, then one box for each compulsory field
  s += comptoir(c.RX(40, 430), yT, 430, hT); const xs = 72; const ws = 366; const ys = yT + 44; const hOf = (f) => 206 + f * 66;
  VS.forEach((f) => { const X = c.RX(xs, ws); const h = hOf(f); s += on(f, box(X + 5, ys + 8, ws, h, OAK3, 2, ' opacity=".45"') + shape(`M${X} ${ys}h${ws}v${h}` + span(1, 12).map((i) => `l${r1(-ws / 24)} ${-9}l${r1(-ws / 24)} 9`).join('') + 'Z', PAPER, ` stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"`)); });
  s += box(c.RX(xs - 8, ws + 16), ys - 18, ws + 16, 28, OAK2, 5) + box(c.RX(xs - 8, ws + 16), ys - 18, ws + 16, 7, BRASS, 4);
  t.auto.forEach((q, j) => { s += say(c, xs + 22, ys + 52 + j * 40, q, ws - 34, { on: PAPER, fill: GREEN, size: 33, weight: 700 }); });
  s += line(`M${c.X(xs + 22)} ${ys + 112}H${c.X(xs + ws - 22)}`, RULE, 2) + say(c, xs + 22, ys + 152, t.phrase, ws - 40, { on: PAPER, size: 33 }) + line(`M${c.X(xs + 22)} ${ys + 176}H${c.X(xs + ws - 22)}`, INK, 2.6);
  t.cases.forEach((q, i) => { const y = ys + 190 + i * 66; const X = c.RX(xs + 18, ws - 36); s += on(VS.filter((f) => f > i), an(P, 'deplie', box(X, y, ws - 36, 56, PAPER, 3, ` stroke="${OX}" stroke-width="3"`) + say(c, xs + 34, y + 39, q, ws - 120, { on: PAPER, size: 33, weight: 600 }) + box(c.RX(xs + ws - 64, 30), y + 13, 30, 30, PAPER, 2, ` stroke="${OX}" stroke-width="2.6" stroke-dasharray="5 4"`)), ` data-case="${i + 1}"`); });
  // forty visits, five in a row
  s += comptoir(c.RX(494, 666), yT, 666, hT);
  VISITES.forEach((v) => { const x = 494 + 60 + (v.i % 8) * 78; const y = yT + 86 + Math.floor(v.i / 8) * 130; uniq(VS, (f) => etatVisite(v, f)).forEach((e) => { s += on(VS.filter((f) => etatVisite(v, f) === e), an(P, 'pose', use(`${P}m-${e}`, c.X(x), y)), ` data-visite="${v.i}:${e}"`); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(f) => champsOf(f).ecrites, (f) => champsOf(f).utiles, (f) => champsOf(f).sans], [INK, GREEN, OX]);
  return s + legend(P, c, yL, [[use(`${P}m-utile`, 0, 0, 0.88), 28, t.key[0]], [use(`${P}m-ecrite`, 0, 0), 38, t.key[1]], [use(`${P}m-sans`, 0, -6), 30, t.key[2]]], t.foot) + close(css, P);
}

// ── 2. two tubes, one box ─────────────────────────────────────────────────
const TRI = shape('M-11 10L0-11L11 10Z', OX, ` stroke="${PAPER}" stroke-width="1.6" stroke-linejoin="round"`); const ROND = disc(0, 0, 10, PAPER, ` stroke="${GREEN}" stroke-width="6"`);
const ecrit = (x, y, w, z = 1) => { const n = Math.round(w / 13); const k = w / n; let d = `M${r1(x)} ${r1(y)}`; for (let i = 0; i < n; i += 1) d += `q${r1(k * 0.3)} ${(i * z) % 3 ? -8 : -13} ${r1(k * 0.5)} 0t${r1(k * 0.5)} 0`; return d; };
export function versions(t, rtl, k0 = REG_DEF) {
  const c = ctx(rtl); const P = 'pp2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const yQ = YC + 112; const yB = yQ + 250; const yN = yB + 90; const hN = 630; const yX = yN + hN + 32; const yL = yX + 214 + 26; const H = yL + LEG + 58;
  let s = sheet(P, c, H, t) + title(P, c, t) + nomPlaque(P, c, on, REGLES, t.nom);
  // the tubes run behind the two plates and meet at the box
  s += pipe(`M230 ${yQ + 60}V${yQ + 156}Q230 ${yQ + 190} 264 ${yQ + 190}H546Q580 ${yQ + 190} 580 ${yQ + 224}V${yB + 20}`, 34) + pipe(`M970 ${yQ + 60}V${yQ + 156}Q970 ${yQ + 190} 936 ${yQ + 190}H654Q620 ${yQ + 190} 620 ${yQ + 224}V${yB + 20}`, 34) + [[320, 0], [470, 0], [730, 0], [880, 0]].map(([x]) => bride(x, yQ + 190, 34)).join('');
  t.qui.forEach((L, i) => { const x = i ? 780 : 40; s += plaque(P, c, x, yQ, 380, 124, false) + mid(c, x + 212, yQ + 54, L[0], 270) + mid(c, x + 212, yQ + 98, L[1], 290, { fill: SOFT, weight: 600 }) + at(c, x + 44, yQ + 62, i ? ROND : TRI, 1.5); });
  // the lever of the technician's valve: across the tube when the note is locked
  const xV = c.X(805); s += disc(xV, yQ + 190, 26, BRASS3) + disc(xV, yQ + 190, 20, BRASS); s += on(REGLES.filter((k) => k !== 'verrou'), line(`M${xV - 40} ${yQ + 190}H${xV + 40}`, OAK3, 13) + line(`M${xV - 40} ${yQ + 190}H${xV + 40}`, OX, 8), ' data-vanne="1"') + on('verrou', an(P, 'pose', line(`M${xV} ${yQ + 150}V${yQ + 232}`, OAK3, 15) + line(`M${xV} ${yQ + 150}V${yQ + 232}`, OX, 10) + box(xV - 24, yQ + 183, 48, 14, OAK3, 2)), ' data-vanne="0"');
  s += box(470, yB, 260, 74, OAK, 8) + box(478, yB + 8, 244, 14, OAK2, 4) + box(500, yB + 38, 200, 20, OAK3, 8) + bride(580, yB, 34, true) + bride(620, yB, 34, true);
  s += comptoir(40, yN, 1120, hN);
  // a slip of ten numbered lines; M = the marks it carries
  const page = (x, M, relire = []) => { const w = 500; const X = c.RX(x, w); const y0 = yN + 36; let q = box(X + 5, y0 + 7, w, 562, OAK3, 2, ' opacity=".45"') + box(X, y0, w, 562, PAPER, 2, ` stroke="${INK}" stroke-width="1.8"`) + line(`M${c.X(x + 74)} ${y0 + 8}V${y0 + 554}`, '#D9A3A0', 2.4);
    span(1, LIGNES).forEach((n) => { const y = y0 + n * 54 - 4; const a = (M.rep || []).includes(n); const b = (M.tec || []).includes(n); q += line(`M${X + 12} ${y + 12}H${X + w - 12}`, RULE, 1.8) + num(c, x + 40, y + 2, n, { on: PAPER, fill: SOFT, size: 32, weight: 700 });
      const seg = (g, wd, col, z) => line(ecrit(c.RX(x + g, wd), y, wd, z), col, 3.4);
      if (a && b) q += seg(94, 106, OX, 2) + at(c, x + 224, y - 6, TRI) + seg(250, 106, GREEN, 1) + at(c, x + 380, y - 6, ROND); else q += seg(94, a || b ? 300 : 220 + ((n * 47) % 110), a ? OX : b ? GREEN : INK, a ? 2 : 1) + (a ? at(c, x + 434, y - 6, TRI) : b ? at(c, x + 434, y - 6, ROND) : ''); });
    return `<g data-page="${(M.rep || []).length}:${(M.tec || []).length}:${relire.length}">${q}${relire.map((n) => at(c, x + (relire.length === 1 ? 442 : 474), y0 + n * 54 - 10, LORGNON, relire.length === 1 ? 1.15 : 0.72)).join('')}</g>`; };
  s += on('dernier', an(P, 'deplie', page(72, { tec: TEC }))) + on('verrou', an(P, 'deplie', page(72, { rep: REP }))) + on('ligne', an(P, 'deplie', page(72, { rep: REP, tec: TEC }, REP.filter((n) => TEC.includes(n))))) + on('copies', an(P, 'deplie', page(72, { rep: REP }, span(1, LIGNES)) + page(628, { tec: TEC }, span(1, LIGNES))));
  Object.entries(t.cote).forEach(([k, L]) => { const X = 880; const d = k === 'dernier' ? an(P, 'pose', [-1, 0, 1].map((i) => put(c.X(X) + i * 158, yN + 352, VIDEC, 1.75, i * 6)).join('')) : k === 'verrou' ? an(P, 'pose', put(c.X(X), yN + 332, pipe('M-190 0H190', 66) + bride(-150, 0, 66) + bride(150, 0, 66) + line('M0-74V74', OAK3, 26) + line('M0-74V74', OX, 18) + disc(0, -80, 17, BRASS, ` stroke="${BRASS3}" stroke-width="4"`))) : an(P, 'sonne', put(c.X(X), yN + 352, CLOCHE, 2.1)); s += on(k, carte(c, X - 230, yN + 78, 460, 128) + L.map((q, j) => mid(c, X, yN + 132 + j * 44, q, 430, { on: CARD, size: 36 })).join('') + d, ` data-cote="${k}"`); });
  s += tiles(c, P, on, yX, t.box, REGLES, [(k) => versionsOf(k).gardees, (k) => versionsOf(k).relire, (k) => versionsOf(k).perdues], [GREEN, INK, OX], (v, i) => (i ? v : `${v}${t.sur}${NC}`));
  return s + legend(P, c, yL, [[put(0, 0, TRI, 1.5), 18, t.key[0]], [put(0, 0, ROND, 1.5), 18, t.key[1]], [put(0, 0, LORGNON, 1.2), 32, t.key[2]]], t.foot) + close(css, P);
}

// ── 3. the journey of a note, and three counters ──────────────────────────
export function chemin(t, rtl, k0 = LIE_DEF) {
  const c = ctx(rtl); const P = 'pp3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const yR = YC + 112; const hR = 330; const yT = yR + hR + 26; const hT = 800; const yX = yT + hT + 32; const yL = yX + 214 + 26; const H = yL + LEG + 58; const m = rtl ? -1 : 1;
  let s = sheet(P, c, H, t, minis(P, ['b', 'l', 'n'])) + title(P, c, t) + nomPlaque(P, c, on, LIEUX, t.nom);
  // the shelf of the journey: from the writer to the reader
  const y = yR + 150; const X = c.X; s += box(40, yR + 246, 1120, 20, OAK) + box(40, yR + 246, 1120, 5, OAK2);
  const seg = (a, b) => pipe(`M${X(a)} ${y}H${X(b)}`, 46); const casier = (x) => put(X(x), y, box(-92, -92, 184, 188, OAK, 6) + [0, 1, 2, 3].map((i) => put(-44 + (i % 2) * 88, -46 + Math.floor(i / 2) * 90, box(-38, -38, 76, 78, OAK3, 3) + (i === 1 ? put(0, 2, feuille() + line(LIG, INK, 3.2), 0.8) : put(0, 14, line('M-22 0H22M-22 8H22M-22 16H22', CARD, 4))))).join(''));
  const corbeille = put(X(600), y + 14, shape('M-176-70H176L146 82H-146Z', CARD, ` stroke="${OAK2}" stroke-width="7" stroke-linejoin="round"`) + span(0, 13).map((i) => put(-126 + (i % 7) * 42, i < 7 ? 38 : -8, i % 5 === 3 ? put(0, 6, CAPS, 0.8) : box(-19, -24, 38, 48, PAPER, 1, ` stroke="${INK}" stroke-width="1.6"`) + line('M-12-12H12M-12-3H8M-12 6H12', INK, 2.4), 1, ((i * 37) % 50) - 25)).join('') + line('M-168-28H168M-160 12H160M-152 50H152M-110-70L-92 82M-38-70L-32 82M38-70L32 82M110-70L92 82', OAK2, 3));
  // the pocket of the author: a leather case with the capsule inside
  const POCHE = put(X(170), y, box(-84, -84, 168, 180, OX, 16) + box(-74, -74, 148, 160, 'none', 11, ` stroke="${CARD}" stroke-width="2.4" stroke-dasharray="8 7"`) + put(0, 26, CAPS, 1.55) + shape('M-84-68Q0 4 84-68Q84-84 68-84H-68Q-84-84-84-68Z', '#5E161A') + disc(0, -34, 8, BRASS));
  const depart = put(X(170), y, put(0, 0, CAPS, 1.5)); const lit = (x, k) => put(X(x), y + 12, use(`${P}m-${k}`, 0, 0, 1.9)); const vide = (x) => put(X(x), y + 28, ANNEAU, 1.7);
  s += on('tel', POCHE + seg(300, 470) + bride(X(300), y, 46) + shape(`M${X(462)} ${y - 26}l${m * 18} 12l${-m * 10} 12l${m * 14} 14l${-m * 22} 14Z`, BRASS3) + seg(760, 890) + bride(X(890), y, 46) + shape(`M${X(768)} ${y - 26}l${-m * 18} 12l${m * 10} 12l${-m * 14} 14l${m * 22} 14Z`, BRASS3) + an(P, 'pose', vide(1030)), ' data-route="tel"');
  s += on('groupe', seg(230, 440) + bride(X(280), y, 46) + depart + seg(760, 900) + bride(X(880), y, 46) + corbeille + an(P, 'pose', lit(1030, 'l')), ' data-route="groupe"');
  s += on('fiche', seg(230, 520) + bride(X(300), y, 46) + bride(X(440), y, 46) + depart + casier(600) + an(P, 'pose', vide(1030)), ' data-route="fiche"');
  s += on('moment', seg(230, 520) + bride(X(300), y, 46) + bride(X(440), y, 46) + depart + seg(690, 900) + bride(X(760), y, 46) + casier(600) + an(P, 'sonne', put(X(870), y + 74, CLOCHE, 1.05)) + an(P, 'pose', lit(1050, 'b')), ' data-route="moment"');
  [[170, 0], [1030, 1]].forEach(([x, i]) => { s += carte(c, x - 120, yR + 272, 240, 58) + mid(c, x, yR + 313, t.bouts[i], 220, { on: CARD }); });
  // three counters, four slips in a row
  const w = 360; [['b', 'temps'], ['l', 'tard'], ['n', 'jamais']].forEach(([z, f], i) => { const x0 = 40 + i * 380; s += comptoir(c.RX(x0, w), yT, w, hT) + carte(c, x0 + 50, yT + 30, w - 100, 60) + mid(c, x0 + w / 2, yT + 72, t.bacs[i], w - 124, { on: CARD });
    const pl = (j) => [c.X(x0 + w / 2 - 117 + (j % 4) * 78), yT + 146 + Math.floor(j / 4) * 95]; uniq(LIEUX, (k) => lieu(k)[f]).forEach((n) => { s += on(LIEUX.filter((k) => lieu(k)[f] === n), an(P, 'pose', span(0, n - 1).map((j) => use(`${P}m-${z}`, ...pl(j))).join('')), ` data-bac${i}="${n}"`); }); });
  s += tiles(c, P, on, yX, t.box, LIEUX, [(k) => lieu(k).temps, (k) => lieu(k).tard, (k) => lieu(k).jamais], [GREEN, INK, OX]);
  return s + legend(P, c, yL, [['b', 28], ['l', 28], ['n', 36]].map(([z, h], i) => [use(`${P}m-${z}`, 0, 0, 0.88), h, t.key[i]]), t.foot) + close(css, P);
}

// ── 4. a rack of sixty slips and twelve piles of questions ────────────────
export function validite(t, rtl, v0 = VA.def) {
  const c = ctx(rtl); const P = 'pp4'; const css = [base(P)]; const VS = span(VA.min, VA.max); const on = maker(P, css, 'data-v', v0); const yR = YC + 112; const rh = 188; const yB = yR + 4 * rh + 44; const hB = 330; const yX = yB + hB + 32; const yL = yX + 214 + 26; const H = yL + LEG + 58;
  let s = sheet(P, c, H, t, minis(P, ['vraie', 'perimee', 'retiree'])) + title(P, c, t) + nomPlaque(P, c, on, VS, t.nom) + comptoir(40, yR, 1120, 4 * rh + 24);
  TYPES.forEach((ty, r) => { const y = yR + 26 + r * rh; s += carte(c, 270, y, 660, 58) + mid(c, 600, y + 41, t.types[ty], 630, { on: CARD }) + line(`M70 ${y + 170}H1130`, FELT2, 3); });
  NOTES4.forEach((n) => { const r = Math.floor(n.i / PAR_TYPE); const x = 96 + (n.i % PAR_TYPE) * 72; const y = yR + 26 + r * rh + 116; const E = (v) => vie(n, delai(v)).etat; uniq(VS, E).forEach((e) => { s += on(VS.filter((v) => E(v) === e), e === 'vraie' ? use(`${P}m-${e}`, c.X(x), y) : an(P, 'pose', use(`${P}m-${e}`, c.X(x), y)), ` data-note="${n.i}:${e}"`); }); });
  // the piles: one sheet of the pile is one question
  s += box(40, yB, 1120, hB, OAK, 8) + carte(c, 270, yB + 18, 660, 58) + mid(c, 600, yB + 59, t.bande, 630, { on: CARD }); const yb = yB + hB - 74; s += box(64, yb, 1072, 9, BRASS, 3) + box(64, yb + 9, 1072, 50, CARD, 3) + span(1, 12).map((m) => num(c, 64 + (m - 0.5) * 89.3, yb + 46, m, { on: CARD, size: 32 })).join('');
  VS.forEach((v) => { s += on(v, an(P, 'pop', validiteOf(v).mois.map((q, i) => { const x = c.X(64 + (i + 0.5) * 89.3); const h = q * 3; return q ? box(x - 31, yb - h, 62, h, PAPER, 1) + line(span(1, q).map((j) => `M${r1(x - 31)} ${r1(yb - j * 3)}h62`).join(''), INK, 0.8) : ''; }).join('')), ` data-mois="${validiteOf(v).mois.join('-')}"`); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => validiteOf(v).perimees, (v) => validiteOf(v).questions, (v) => validiteOf(v).retirees], [OX, INK, GREEN]);
  return s + legend(P, c, yL, [[use(`${P}m-vraie`, 0, 0, 0.88), 28, t.key[0]], [use(`${P}m-perimee`, 0, 0, 0.88), 32, t.key[1]], [put(0, 4, PINCE.replace(BRASS2, BRASS3), 0.88), 26, t.key[2]]], t.foot) + close(css, P);
}

// ── 5. five valves, twenty-four notes ─────────────────────────────────────
export function lecteurs(t, rtl, st0 = GRO_DEF) {
  const c = ctx(rtl); const P = 'pp5'; const css = [base(P)]; const on = makerT(P, css, st0); const yV = YC; const hV = 400; const yR = yV + hV + 24; const rh = 166; const yX = yR + 4 * rh + 28 + 32; const yL = yX + 214 + 26; const H = yL + LEG + 58; const cw = 234; const x0 = 15;
  let s = sheet(P, c, H, t, minis(P, ['utile', 'ecrite']) + `<g id="${P}m-volet">${VOLET}</g>`) + title(P, c, t);
  s += pipe(`M0 ${yV + 44}H1200`, 50);
  GROUPES.forEach((g, i) => { const x = c.X(x0 + i * cw + cw / 2); const yv = yV + 130; s += pipe(`M${x} ${yV + 60}V${yV + 220}`, 42) + bride(x, yV + 78, 42, true) + disc(x, yv, 34, BRASS3) + disc(x, yv, 27, BRASS) + shape(`M${x - 34} ${yV + 214}H${x + 34}L${x + 62} ${yV + 268}H${x - 62}Z`, BRASS, ` stroke="${BRASS3}" stroke-width="4" stroke-linejoin="round"`);
    // open: the lever follows the tube, the flap hangs, a capsule has come down; closed: the lever lies across, the flap is shut
    s += on({ [g]: true }, line(`M${x} ${yv - 46}V${yv + 46}`, OAK3, 17) + line(`M${x} ${yv - 46}V${yv + 46}`, OX, 11) + line(`M${x + 62} ${yV + 270}L${x + 84} ${yV + 310}`, BRASS3, 9) + an(P, 'pose', put(x - 6, yV + 296, CAPS, 1.05)), ` data-vanne="${g}:1"`) + on({ [g]: false }, line(`M${x - 62} ${yv}H${x + 62}`, OAK3, 17) + line(`M${x - 62} ${yv}H${x + 62}`, OX, 11) + box(x - 66, yV + 266, 132, 12, BRASS3, 4), ` data-vanne="${g}:0"`);
    s += carte(c, x0 + i * cw + 3, yV + 326, cw - 6, 70) + mid(c, x0 + i * cw + cw / 2, yV + 372, t.nom[g], cw - 26, { size: 32, on: CARD, weight: 600 }); });
  s += comptoir(40, yR, 1120, 4 * rh + 28);
  TYPES5.forEach((ty, r) => { const y = yR + 14 + r * rh + rh / 2; s += carte(c, 68, y - 31, 246, 62) + mid(c, 191, y + 12, t.types[ty], 222, { on: CARD }) + (r ? line(`M70 ${y - rh / 2}H1130`, FELT2, 3) : ''); NOTES5.filter((n) => n.t === ty).forEach((n, j) => { const x = c.X(386 + j * 112);
    s += on(Object.fromEntries(n.besoin.map((g) => [g, true])), an(P, 'pose', use(`${P}m-utile`, x, y + 28)), ` data-note="${n.i}:1"`) + on(n.besoin.map((g) => ({ [g]: false })), use(`${P}m-ecrite`, x, y + 28), ` data-note="${n.i}:0"`) + (n.cacher.length ? on(n.cacher.map((g) => ({ [g]: true })), an(P, 'pose', use(`${P}m-volet`, x, y + 28)), ` data-volet="${n.i}"`) : ''); }); });
  const w = 360; [[(st) => lecteursOf(st).n, INK, GROUPES.length], [(st) => lecteursOf(st).arrivent, GREEN, NOTES5.length], [(st) => lecteursOf(st).trop, OX, NOTES5.length]].forEach(([get, col, sur], i) => { const x = 40 + i * 380; s += tuile(P, c, x, yX, w, t.box[i]); uniq(ETATS5, get).forEach((v) => { s += on(ETATS5.filter((st) => get(st) === v), an(P, 'pop', num(c, x + w / 2, yX + 182, `${v}${t.sur}${sur}`, { size: 72, fill: col })), ` data-b${i}="${v}"`); }); });
  return s + legend(P, c, yL, [[use(`${P}m-utile`, 0, 0, 0.88), 28, t.key[0]], [use(`${P}m-ecrite`, 0, 0), 38, t.key[1]], [put(0, 44, VOLET, 0.86), 36, t.key[2]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const champsControls = range('champs', CH);
export const versionsControls = choice('versions', REGLES, REG_DEF);
export const cheminControls = choice('chemin', LIEUX, LIE_DEF);
export const validiteControls = range('validite', VA);
export const lecteursControls = (locale) => { const q = of(locale, 'lecteurs'); return { type: 'toggles', label: q.label, options: GROUPES.map((value) => ({ value, label: q.options[value], on: !!GRO_DEF[value] })), readout: q.say }; };
