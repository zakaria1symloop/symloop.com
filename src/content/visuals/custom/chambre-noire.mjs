// Bespoke animated figures for the 2027 post "Application scanner document" (building the scan of papers into a company's own application).
// One world: a photographer's darkroom of the 1950s. A workbench in deep warm brown-black, a small safelight at the top edge only, enamel trays seen
// slightly from above, an enlarger on its column, a round timer, wooden tongs, a measuring jug, cardboard boxes of paper, a loupe. The prints are
// documents: lines of text, a stamp, a signature.
// Usable page = a print fully developed, white border intact; refused page = a pale print whose lines fade; retaken = a folded print with a second one
// on top; nothing found = an empty tray; cut edge = a border missing on one side. States differ by their drawing, never by colour alone.
//  coverArt():   the cover; a tray with a print whose corner curls up and shows the back that nobody scanned.
//  cadre():      reader-driven range (data-v, share of the height in %): the enlarger, the frame of the photo, a letter under the loupe.
//  controle():   reader-driven choice (data-choice): three sample prints and three trays for 40 pages.
//  couleurs():   reader-driven choice (data-choice): twelve prints with their marks, and a measuring jug for the weight.
//  classement(): reader-driven choice (data-choice): labelled boxes and twelve question slips.
//  envoi():      reader-driven toggles (data-t-*): 24 prints between the tray of the table and the tray of the office.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on an
// enamel plate or a cream label, never on a print, a tray edge or a tool. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. In Arabic everything runs from right to left.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, dec, CA, PART300, A4, cadre as cadreOf, PAGES2, DESSEINS, DES_DEF, dessein, PAGES3, MODES, MOD_DEF, NM, teinte, mode, QUESTIONS, NOMS, NOM_DEF, nommer,
  VERIFS, VER_DEF, DEFAUTS, ND, verifs, ETATS5,
} from './chambre-noire-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#33241A'; const SOFT = '#5E4A3A'; const RIM = '#2F4F7A'; const GREEN = '#2F5A3C'; const RUST = '#8A3A22';
const NIGHT = '#1D1511'; const NIGHT2 = '#271C16'; const BENCH = '#3A2A1F'; const BENCH2 = '#4B372A'; const ENAMEL = '#EFEBDF'; const ENAMEL2 = '#D5CFBF'; const LABEL = '#F0E4C8'; const PRINT = '#F7F4EA'; const TONE = '#DAD4C5'; const LINES = '#4A3C31'; const FADE = '#B5AD9C';
const CHROME = '#A3A8A8'; const CHROME2 = '#666D6E'; const AMBER = '#B8742E'; const DEV = '#565A4C'; const DEV2 = '#7C806C'; const CARD = '#8E7150'; const CARD2 = '#6A5239'; const WOOD = '#A9834F'; const BLUEI = '#4C6796'; const SKIN = '#B98D68';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = ENAMEL, ...q } = { size: 34, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and Latin names keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = ENAMEL, ...q } = { size: 34, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const disc = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const put = (x, y, inner, k = 1, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k === 1 ? '' : ` scale(${k})`}">${inner}</g>`;
const at = (c, x, y, inner, k = 1) => put(c.X(x), y, inner, k);
const uniq = (L, f) => [...new Set(L.map(f))];
const KEYS = (P) => `.${P}-eau{animation:${P}-eau 3.4s ease-in-out infinite alternate}@keyframes ${P}-eau{0%{transform:translate(-7px,0)}100%{transform:translate(9px,2px)}}.${P}-aig{animation:${P}-aig 12s steps(24) infinite}@keyframes ${P}-aig{to{transform:rotate(360deg)}}@keyframes ${P}-bain{0%{opacity:.12}100%{opacity:1}}@keyframes ${P}-pop{0%{opacity:.1;transform:translate(0,6px)}100%{opacity:1;transform:none}}@keyframes ${P}-pose{0%{opacity:.2;transform:translate(0,-12px)}100%{opacity:1;transform:none}}`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-eau,svg .${P}-aig,svg .${P}-bain,svg .${P}-pop,svg .${P}-pose{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const TIME = { bain: '.7s', pop: '.3s', pose: '.35s' };
const an = (P, z, inner) => `<g class="${P}-${z}">${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, what it holds moves once: a print develops, a sheet is laid down
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
// toggles: want = { item: true or false }, items left out do not matter
const makerT = (P, css, st0) => { let n = 0; return (wants, inner, extra = '') => { const L = [].concat(wants); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((w) => `div${Object.entries(w).map(([q, v]) => (v ? `[data-t-${q}]` : `:not([data-t-${q}])`)).join('')}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((w) => Object.entries(w).every(([q, v]) => !!st0[q] === v))); }; };

// ── the room: wall, safelight, bench ──────────────────────────────────────
const defsRoom = (P) => `<linearGradient id="${P}G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A3A1C"/><stop offset="1" stop-color="${NIGHT}"/></linearGradient><linearGradient id="${P}E" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F3EA"/><stop offset="1" stop-color="#E9E4D6"/></linearGradient>`;
const LAMP = shape('M-16-4H16V14H-16Z', CHROME2) + shape('M-62 14H62L78 46H-78Z', '#4A3A30', ` stroke="${CHROME2}" stroke-width="2.4"`) + shape('M-66 46H66L58 60H-58Z', '#9A4A26') + line('M-46 53H46', '#C98A54', 3);
const salle = (P, H, lamp = true) => box(0, 0, 1200, H, NIGHT) + box(0, 0, 1200, 190, `url(#${P}G)`, 0, ' opacity=".62"') + line(span(0, 7).map((i) => `M${75 + i * 150} 0V${H}`).join(''), NIGHT2, 3) + (lamp ? put(600, 0, LAMP) : '');
const banc = (y, h) => box(0, y, 1200, h, BENCH) + box(0, y, 1200, 7, BENCH2) + line(`M0 ${y + h * 0.36}H1200M0 ${y + h * 0.7}H1200`, '#2E2018', 3);
const vis = (x, y) => disc(x, y, 5.5, CHROME) + line(`M${r1(x - 3)} ${r1(y - 3)}L${r1(x + 3)} ${r1(y + 3)}`, CHROME2, 1.8);
// an enamel plate: blue rim, four screws
const plaque = (P, c, x, y, w, h, screws = true) => { const X = c.RX(x, w); return box(X + 4, y + 7, w, h, '#0F0A08', 13, ' opacity=".6"') + box(X, y, w, h, RIM, 13) + box(X + 5, y + 5, w - 10, h - 10, `url(#${P}E)`, 9) + (screws ? [[15, 15], [w - 15, 15], [15, h - 15], [w - 15, h - 15]].map(([a, b]) => vis(X + a, y + b)).join('') : ''); };
// a cream paper label
const etiq = (c, x, y, w, h) => { const X = c.RX(x, w); return box(X + 3, y + 4, w, h, '#0F0A08', 3, ' opacity=".45"') + box(X, y, w, h, LABEL, 3, ` stroke="${CARD2}" stroke-width="1.6"`); };
// a tray seen slightly from above: enamel, blue rim, a spout, liquid
const cuve = (P, x, y, w, h, teint = DEV) => shape(`M${r1(x + w - 60)} ${r1(y + h - 4)}h40l-12 16h-16Z`, ENAMEL2) + box(x + 4, y + 12, w, h, '#0F0A08', 24, ' opacity=".55"') + box(x, y, w, h, RIM, 24) + box(x + 5, y + 5, w - 10, h - 10, ENAMEL, 20) + box(x + 15, y + 15, w - 30, h - 28, ENAMEL2, 14) + box(x + 20, y + 24, w - 40, h - 41, teint, 10) + `<g class="${P}-eau">${line(span(0, Math.max(1, Math.round(h / 130))).map((i) => { const yy = r1(y + 40 + (i * (h - 78)) / Math.max(1, Math.round(h / 130))); return `M${r1(x + 44)} ${yy}q${r1(w * 0.12)}-9 ${r1(w * 0.24)} 0t${r1(w * 0.24)} 0t${r1(w * 0.24)} 0`; }).join(''), DEV2, 2.6, ' opacity=".75"')}</g>`;
const TIMER = (P, r) => disc(3, 6, r, '#0F0A08', ' opacity=".5"') + disc(0, 0, r, CHROME2) + disc(0, 0, r * 0.88, ENAMEL) + line(span(0, 11).map((i) => { const a = (i * Math.PI) / 6; return `M${r1(Math.sin(a) * r * 0.78)} ${r1(-Math.cos(a) * r * 0.78)}L${r1(Math.sin(a) * r * (i % 3 ? 0.68 : 0.6))} ${r1(-Math.cos(a) * r * (i % 3 ? 0.68 : 0.6))}`; }).join(''), INK, r1(r * 0.05)) + `<g class="${P}-aig">${line(`M0 ${r1(r * 0.16)}V${r1(-r * 0.62)}`, RUST, r1(r * 0.06))}</g>` + disc(0, 0, r * 0.09, INK);
const LOUPE = (r) => line(`M${r1(r * 0.76)} ${r1(r * 0.76)}L${r1(r * 1.7)} ${r1(r * 1.7)}`, '#2B1E17', r * 0.34) + line(`M${r1(r * 0.76)} ${r1(r * 0.76)}L${r1(r * 1.7)} ${r1(r * 1.7)}`, WOOD, r * 0.2) + `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="${r1(r * 0.24)}"/><circle r="${r}" fill="none" stroke="${CHROME}" stroke-width="${r1(r * 0.13)}"/>`;
const PINCE = line('M0 0L150-26M0 0L150 8', WOOD, 13) + line('M0 0L150-26M0 0L150 8', '#C9A46C', 4) + disc(4, -1, 9, CARD2);
const plume = (x, y, w, s = 1) => { const n = Math.max(2, Math.round(w / (9 * s))); const k = w / n; let d = `M${r1(x)} ${r1(y)}`; for (let i = 0; i < n; i += 1) d += `q${r1(k * 0.25)} ${r1((i % 3 ? -7 : -11) * s)} ${r1(k * 0.5)} 0t${r1(k * 0.5)} 0`; return d; };

// ── small prints, 62 by 80, drawn around their centre ─────────────────────
const L5 = 'M-19-24H8M-19-14H19M-19-4H17M-19 6H19'; const TAMP = '<circle cx="11" cy="21" r="7.5" fill="none" stroke="#4C6796" stroke-width="3"/>'; const SIGN = line('M-20 23q4-9 7 0t7-1', INK, 2.8);
const papier = (tone = TONE) => box(-29, -37, 62, 80, '#0F0A08', 1, ' opacity=".5"') + box(-31, -40, 62, 80, PRINT, 1) + box(-25.5, -34.5, 51, 69, tone);
const NET = papier() + line(L5, LINES, 3.4) + TAMP + SIGN;
const PALE = papier('#E9E5DA') + line('M-19-24H8M-19-14H19', '#8D8474', 3.2) + line('M-19-4H4', FADE, 3) + line('M-19 6H-8', '#CBC4B4', 3);
const REFAIT = `<g transform="rotate(-9) translate(-4 1)">${box(-31, -40, 62, 80, '#CFC8B7', 1)}${line('M-19-24H8M-19-14H19', FADE, 3)}${shape('M-31 18L-9 40H-31Z', '#8F8674')}</g><g transform="rotate(5) translate(4 1) scale(.86)">${NET}</g>`;
const VIDE = `<rect x="-29" y="-37" width="58" height="74" fill="none" stroke="${DEV2}" stroke-width="2.4" stroke-dasharray="6 6"/>`;
const COUPE = box(-29, -37, 62, 80, '#0F0A08', 1, ' opacity=".5"') + shape('M-31-40H25.5V40H-31Z', PRINT) + box(-25.5, -34.5, 51, 69, TONE) + line('M-19-24H8M-19-14H24M-19-4H24M-19 6H24', LINES, 3.4) + shape('M34 6Q14 8 12 19Q12 30 34 32Z', SKIN, ` stroke="${CARD2}" stroke-width="1.8"`) + line('M17 15q-3 4 0 9', '#E6C6A6', 2.4);
const VERSO = NET + shape('M31-40V-2L-6-40Z', '#0F0A08', ' opacity=".35"') + shape('M31-40L-6-40L-4 0Q14-10 31-4Z', '#EDE8DB', ` stroke="${SOFT}" stroke-width="1.8" stroke-linejoin="round"`) + line('M3-30L9-12M12-31L17-13M21-31L24-15', LINES, 2.8);
const MANQUE = `<g transform="translate(-6 -3)"><rect x="-31" y="-40" width="62" height="80" fill="none" stroke="${ENAMEL}" stroke-width="2.6" stroke-dasharray="7 6"/></g><g transform="translate(9 7) scale(.78)">${NET}</g>`;
const FAUX = NET + shape('M-31-40H3V-20H-31Z', LABEL, ` stroke="${INK}" stroke-width="2"`) + line('M-26-30H-3', RUST, 3) + line('M6-38L24-22M24-38L6-22', RUST, 5);
const MINI = { b: NET, r: REFAIT, x: PALE, vide: VIDE, pages: MANQUE, verso: VERSO, net: PALE, bord: COUPE, dossier: FAUX, aucun: NET };
const minis = (P, L) => L.map((k) => `<g id="${P}m-${k}">${MINI[k]}</g>`).join('');
const use = (id, x, y) => `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"/>`;

const Y0 = 84; const HT = 200; const YC = Y0 + HT + 24;
const sheet = (P, H, t, defs = '') => `${open(H, t.title, t.alt)}<defs>${defsRoom(P)}${defs}</defs>${salle(P, H)}`;
const title = (P, c, t) => { const [a, b] = t.header.split(' · '); return plaque(P, c, 40, Y0, 1120, HT) + mid(c, 600, Y0 + 72, t.title, 1040, { size: 56, weight: 800 }) + mid(c, 600, Y0 + 124, a, 1070, { fill: SOFT, weight: 600 }) + mid(c, 600, Y0 + 170, b, 700, { fill: RIM }); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]
const LEG = (rows, foot = 1) => 34 + rows * 84 + (foot ? 52 : 0);
const legend = (P, c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); const H = LEG(rows, foot ? 1 : 0); let s = plaque(P, c, 40, y, 1120, H); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 18 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1050 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 28) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 60 + q * 84, d) + say(c, x + 2 * h + 18, y + 72 + q * 84, w, 560, { fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + (foot ? mid(c, 600, y + 42 + rows * 84 + 20, foot, 1080, { fill: SOFT, weight: 600 }) : ''); };
// result plates: two lines, then a large number
const tuile = (P, c, x, y, w, L) => plaque(P, c, x, y, w, 214, false) + L.map((q, j) => mid(c, x + w / 2, y + 54 + j * 40, q, w - 30, { fill: SOFT, weight: 600 })).join('');
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n, size = 76) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; return gets.map((g, i) => { const x = 40 + i * (w + 20); return tuile(P, c, x, y, w, labels[i]) + uniq(keys, g).map((v) => on(keys.filter((k) => g(k) === v), an(P, 'pop', num(c, x + w / 2, y + 182, show(v, i), { size, fill: cols[i] })), ` data-b${i}="${v}"`)).join(''); }).join(''); };
const nomPlaque = (P, c, on, keys, noms, y = YC) => plaque(P, c, 40, y, 1120, 78, false) + keys.map((k) => on(k, mid(c, 600, y + 51, noms[k], 1080, { size: 36 }))).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cn0'; const H = 670; const X = rtl ? 40 : 660;
  let s = `${open(H, t.title.join(' '), t.subtitle.join(' '))}<defs>${defsRoom(P)}</defs>${salle(P, H, false)}${put(X + 250, 0, LAMP)}${banc(560, 110)}`;
  // the tray, its print, and the corner that shows the back
  s += cuve(P, X, 96, 500, 420);
  const g = 'M-150-150H60M-150-118H140M-150-86H124M-150-54H140M-150-22H96';
  const page = box(-176 + 8, -196 + 12, 360, 392, '#0F0A08', 2, ' opacity=".45"') + shape('M-180-196H180V96L84 196H-180Z', PRINT) + shape('M-160-176H160V86L74 176H-160Z', TONE) + line(g, LINES, 9) + line('M-150 12H70M-150 40H40', LINES, 9) + `<circle cx="-92" cy="112" r="38" fill="none" stroke="${BLUEI}" stroke-width="8"/><circle cx="-92" cy="112" r="24" fill="none" stroke="${BLUEI}" stroke-width="4"/>` + shape('M-62 60Q-34 92-46 148L-84 158Q-70 104-94 70Z', PRINT, ' opacity=".9"') + shape('M180 96L84 196Q76 128 64 84Q124 104 180 96Z', '#0F0A08', ' opacity=".3"') + shape('M180 96Q110 104 48 62Q80 124 84 196Z', '#EFEADD', ` stroke="${SOFT}" stroke-width="3" stroke-linejoin="round"`) + line('M78 92L98 154M102 100L116 138M126 106L134 122', LINES, 7);
  s += put(X + 250, 302, page, 0.85, rtl ? 4 : -4);
  s += put(X + 322, 366, put(0, 0, PINCE, 1.1, 38));
  // the box: a plain label with the name of the file
  s += box(X + 70, 534, 300, 104, '#0F0A08', 3, ' opacity=".5"') + box(X + 64, 528, 300, 104, CARD, 3) + box(X + 64, 528, 300, 24, CARD2, 3) + box(X + 104, 562, 220, 58, LABEL, 2, ` stroke="${CARD2}" stroke-width="2"`);
  ink(INK, LABEL, t.boite); s += text({ X: (z) => z, A: (a) => a, dir: 'ltr' }, X + 214, 603, t.boite, { size: 36, weight: 800, fill: INK, anchor: 'middle' });
  s += put(X + 440, 578, TIMER(P, 50));
  s += plaque(P, c, 40, 44, 580, 582) + say(c, 84, 126, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 118 : 96;
  t.title.forEach((l, i) => { s += say(c, 80, (rtl ? 262 : 234) + i * step, l, 520, { size: t.titleSize, weight: 800 }); });
  s += say(c, 84, 496, t.subtitle[0], 510, { size: 38 }) + say(c, 84, 546, t.subtitle[1], 510, { size: 38, fill: RUST }) + say(c, 84, 596, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the enlarger, the frame of the photo, a letter ─────────────────────
// an "e" in a body of n pixels: coverage of each cell, three greys, runs of cells joined
const lettre = (n) => { const k = 6; const R = [[], [], []]; const inE = (x, y) => { const u = (x - 0.5) / 0.27; const v = (y - 0.56) / 0.25; const d = Math.hypot(u, v); if (d > 1) return false; const di = Math.hypot((x - 0.5) / 0.175, (y - 0.56) / 0.185); if (Math.abs(y - 0.565) < 0.032 && x > 0.3) return true; if (di < 1) return false; return !(x > 0.52 && y > 0.6 && y < 0.7); };
  for (let j = 0; j < n; j += 1) { let run = null; for (let i = 0; i <= n; i += 1) { let q = 0; if (i < n) for (let a = 0; a < k; a += 1) for (let b = 0; b < k; b += 1) if (inE((i + (a + 0.5) / k) / n, (j + (b + 0.5) / k) / n)) q += 1; const z = Math.round((q / (k * k)) * 3); if (run && run.z !== z) { if (run.z) R[run.z - 1].push(`M${run.i} ${j}h${i - run.i}v1h${run.i - i}z`); run = null; } if (!run) run = { i, z }; } }
  return R.map((L, i) => (L.length ? shape(L.join(''), ['#B9AF9E', '#7D7060', INK][i]) : '')).join(''); };
export function cadre(t, rtl, v0 = CA.def) {
  const c = ctx(rtl); const P = 'cn1'; const css = [base(P)]; const VS = span(CA.min, CA.max, CA.step); const on = maker(P, css, 'data-v', v0); const yT = YC; const hS = 700; const yB = yT + hS - 60; const yX = yT + hS + 30; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  let s = sheet(P, H, t) + title(P, c, t) + banc(yB, 90);
  // the graduated column: numbers on an enamel strip, a green line at the share that reaches 300
  const yOf = (p) => yB - 96 - ((p - 40) / 60) * 390; const yG = (p) => yOf(p) - 68; const m = rtl ? -1 : 1; const xc = c.X(182);
  s += plaque(P, c, 40, yG(100) - 46, 96, yG(40) - yG(100) + 92, false) + [40, 60, 80, 100].map((p) => num(c, 80, yG(p) + 12, p, { size: 32 })).join('') + line(VS.map((p) => `M${c.X(119)} ${r1(yG(p))}H${c.X(130)}`).join(''), INK, 3);
  s += box(xc - 13, yOf(100) - 66, 26, yB - yOf(100) + 66, CHROME2, 4) + box(xc - 7, yOf(100) - 60, 7, yB - yOf(100) + 56, CHROME, 3) + box(c.RX(140, 300), yB - 18, 300, 24, '#5A3F2B', 4, ` stroke="${CARD2}" stroke-width="2"`);
  s += line(`M${c.X(116)} ${r1(yG(PART300))}H${c.X(168)}`, GREEN, 9);
  const xl = c.X(312); const TETE = shape('M-44-150H44L52-70H-52Z', '#3F3A38', ` stroke="${CHROME2}" stroke-width="3"`) + line('M-34-134H34M-38-116H38M-41-98H41', CHROME2, 3) + shape('M-40-70H40L34-56L40-42L32-28H-32L-40-42L-34-56Z', '#2A2523', ` stroke="${CHROME}" stroke-width="2.4"`) + box(-25, -28, 50, 26, CHROME, 4, ` stroke="${CHROME2}" stroke-width="2"`) + box(-18, -4, 36, 8, '#E9D6A8', 2);
  VS.forEach((p) => { const y = yOf(p); const w = 26 + ((p - 40) / 60) * 62; s += on(p, shape(`M${r1(xl - 16)} ${r1(y + 4)}H${r1(xl + 16)}L${r1(xl + w)} ${r1(yB - 20)}H${r1(xl - w)}Z`, '#E9D6A8', ' opacity=".34"') + box(xl - w, yB - 24, 2 * w, 6, PRINT) + box(Math.min(xc, xl - m * 40), y - 78, Math.abs(xl - m * 40 - xc), 20, CHROME2, 4) + box(xc - 20, y - 92, 40, 48, CHROME, 5, ` stroke="${CHROME2}" stroke-width="2.4"`) + put(xl, y, TETE) + shape(`M${r1(xc - m * 46)} ${r1(y - 68)}l${m * 27}-13v26Z`, AMBER, ` stroke="${NIGHT}" stroke-width="2"`)); });
  // the frame of the photo, 3 by 4, and the A4 page inside it
  const hF = 500; const wF = 375; const xF = c.RX(462, wF); const yF = yT + 104; s += plaque(P, c, 462, yT, wF, 78, false) + mid(c, 462 + wF / 2, yT + 51, t.vue, wF - 30);
  s += box(xF - 9, yF - 9, wF + 18, hF + 18, CHROME2, 5) + box(xF, yF, wF, hF, '#5B4636') + line(`M${xF} ${yF + 150}h${wF}M${xF} ${yF + 330}h${wF}`, '#4C392B', 4);
  VS.forEach((p) => { const h = (hF * p) / 100; const w = (h * A4.l) / A4.h; const k = h / 80; const kx = w / 62; s += on(p, an(P, 'bain', `<g transform="translate(${r1(xF + wF / 2)} ${r1(yF + hF / 2)}) scale(${kx.toFixed(3)} ${k.toFixed(3)})">${box(-31, -40, 62, 80, PRINT)}${box(-27, -36, 54, 72, TONE)}${line('M-21-28H6M-21-20H21M-21-12H18M-21-4H21M-21 4H12M-21 12H20', LINES, 2)}<circle cx="13" cy="25" r="6.5" fill="none" stroke="${BLUEI}" stroke-width="2"/>${line('M-21 27q4-9 7 0t7-1', INK, 1.8)}</g>`), ` data-part="${p}"`); });
  // the letter under the loupe
  const wL = 290; const xL = c.RX(870, wL); s += plaque(P, c, 870, yT, wL, 78, false) + mid(c, 870 + wL / 2, yT + 51, t.loupe, wL - 30); const cy = yF + 176; const cx = xL + wL / 2;
  s += line(`M${cx + m * 98} ${cy + 98}L${cx + m * 146} ${cy + 236}`, '#2B1E17', 40) + line(`M${cx + m * 98} ${cy + 98}L${cx + m * 146} ${cy + 236}`, WOOD, 25) + disc(cx, cy, 146, CHROME2) + disc(cx, cy, 134, PRINT) + `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="140" fill="none" stroke="${CHROME}" stroke-width="5"/><clipPath id="${P}C"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="132"/></clipPath>`;
  VS.forEach((p) => { const n = cadreOf(p).px; const z = 400 / n; s += on(p, `<g clip-path="url(#${P}C)">${an(P, 'bain', `<g transform="translate(${r1(cx - 200)} ${r1(cy - 224)}) scale(${z.toFixed(3)})">${lettre(n)}</g>`)}</g>`, ` data-lettre="${n}"`); });
  s += put(c.X(930), yB - 48, TIMER(P, 46));
  const w3 = 360; const cols = [RIM, INK]; [(p) => cadreOf(p).ppp, (p) => cadreOf(p).px].forEach((g, i) => { const x = 40 + i * 380; s += tuile(P, c, x, yX, w3, t.box[i]) + VS.map((p) => on(p, an(P, 'pop', num(c, x + w3 / 2, yX + 182, g(p), { size: 76, fill: cols[i] })), ` data-b${i}="${g(p)}"`)).join(''); });
  s += tuile(P, c, 800, yX, w3, t.box[2]); [true, false].forEach((ok) => { const L = VS.filter((p) => cadreOf(p).assez === ok); s += on(L, an(P, 'pop', mid(c, 1004, yX + 172, ok ? t.oui : t.non, 230, { size: 44, fill: ok ? GREEN : RUST }) + at(c, 858, yX + 158, ok ? line('M-20 2L-6 16L20-16', GREEN, 9) : line('M-15-15L15 15M15-15L-15 15', RUST, 9))), ` data-b2="${ok ? 1 : 0}"`); });
  return s + legend(P, c, yL, [[line('M-26 0H26', GREEN, 9), 28, t.key[0]], [`<rect x="-20" y="-26" width="40" height="52" fill="#5B4636" stroke="${CHROME2}" stroke-width="7"/>`, 26, t.key[1]]], t.foot) + close(css, P);
}

// ── 2. three sample prints, three trays ───────────────────────────────────
const FEUILLE = (o = {}) => box(-62, -80, 124, 160, PRINT) + box(-52, -70, 104, 140, o.ton || TONE) + line('M-40-50H14M-40-32H40M-40-14H34M-40 4H40M-40 22H26', LINES, 6) + `<circle cx="22" cy="46" r="15" fill="none" stroke="${BLUEI}" stroke-width="5"/>` + line('M-42 52q7-17 13 0t13-2', INK, 5);
const TABLE = (inner, P, id) => `<clipPath id="${P}${id}"><rect x="-104" y="-104" width="208" height="208"/></clipPath>${box(-110, -110, 220, 220, PRINT)}<g clip-path="url(#${P}${id})">${box(-104, -104, 208, 208, '#6B5240')}${line('M-104-40H104M-104 38H104', '#59432F', 4)}${inner}</g>`;
const OMBRE = shape('M-104-104H20Q56-20-10 60Q-30 90-50 110H-104Z', '#241812', ' opacity=".55"'); const REFLET = shape('M4 12Q30 4 52 26Q62 56 40 74Q12 78 2 54Q-6 30 4 12Z', '#FFFFFF') + line('M-18 4L-28-6M66 6L78-6M70 74L82 84', '#FFFFFF', 6);
export function controle(t, rtl, k0 = DES_DEF) {
  const c = ctx(rtl); const P = 'cn2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const yP = YC + 98; const hP = 324; const yT = yP + hP + 26; const hT = 780; const yX = yT + hT + 38; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  let s = sheet(P, H, t, minis(P, ['b', 'r', 'x', 'vide'])) + title(P, c, t) + nomPlaque(P, c, on, DESSEINS, t.nom) + banc(yP + 214, 110); const w = 360; const xi = (i) => 40 + i * 380 + w / 2; const cy = yP + 118;
  const CAS = [
    { brute: ['x', TABLE(put(0, 0, FEUILLE(), 1, 17), P, 'a')], 'droite ombre refus': ['b', put(0, 0, FEUILLE(), 1.36)] },
    { brute: ['x', TABLE(put(0, 0, FEUILLE(), 1.08, -6) + OMBRE, P, 'b')], droite: ['x', put(0, 0, FEUILLE() + `<clipPath id="${P}c"><rect x="-62" y="-80" width="124" height="160"/></clipPath><g clip-path="url(#${P}c)">${OMBRE}</g>`, 1.36)], 'ombre refus': ['b', put(0, 0, FEUILLE(), 1.36)] },
    { brute: ['x', TABLE(put(0, 0, FEUILLE() + REFLET, 1.1, 5), P, 'd')], 'droite ombre': ['x', put(0, 0, FEUILLE() + REFLET, 1.36)], refus: ['r', put(-26, 0, FEUILLE({ ton: '#CFC8B7' }) + REFLET, 1.2, -9) + put(20, 2, box(-58, -76, 124, 160, '#0F0A08', 0, ' opacity=".4"') + FEUILLE(), 1.2, 4)] },
  ];
  CAS.forEach((o, i) => { Object.entries(o).forEach(([ks, [z, d]]) => { s += on(ks.split(' '), at(c, xi(i), cy, an(P, 'bain', d)), ` data-cas="${i}:${z}"`); const X = c.X(xi(i)) + 134; s += on(ks.split(' '), disc(X, cy - 86, 26, ENAMEL, ` stroke="${RIM}" stroke-width="4"`) + put(X, cy - 86, z === 'x' ? line('M-9-9L9 9M9-9L-9 9', RUST, 6) : z === 'b' ? line('M-11 1L-3 9L12-9', GREEN, 6) : line('M-9 5A10 10 0 1 1 7 7M7 7L13 3M7 7L5-1', RIM, 4.6))); }); s += etiq(c, xi(i) - 130, yP + 258, 260, 56) + mid(c, xi(i), yP + 298, t.cas[i], 244, { on: LABEL, weight: 600 }); });
  // the trays: 4 by 7 places each
  [['b', 'bonnes'], ['r', 'reprises'], ['x', 'refusees']].forEach(([z, f], i) => { const x0 = 40 + i * 380; const X = c.RX(x0, w); s += cuve(P, X, yT, w, hT, ['#53594A', '#6B6248', '#4B555A'][i]) + etiq(c, x0 + 50, yT + 28, w - 100, 56) + mid(c, x0 + w / 2, yT + 68, t.bacs[i], w - 116, { on: LABEL });
    const pl = (j) => [c.X(x0 + w / 2 - 114 + (j % 4) * 76), yT + 140 + Math.floor(j / 4) * 91]; const vals = uniq(DESSEINS, (k) => dessein(k)[f]);
    vals.forEach((n) => { s += on(DESSEINS.filter((k) => dessein(k)[f] === n), n ? an(P, 'pose', span(0, n - 1).map((j) => use(`${P}m-${z}`, ...pl(j))).join('')) : put(c.X(x0 + w / 2), yT + 300, VIDE, 1.5), ` data-bac${i}="${n}"`); }); });
  s += tiles(c, P, on, yX, t.box, DESSEINS, [(k) => dessein(k).bonnes, (k) => dessein(k).reprises, (k) => dessein(k).refusees], [GREEN, RIM, RUST]);
  return s + legend(P, c, yL, [[use(`${P}m-b`, 0, 0), 32, t.key[0]], [use(`${P}m-r`, 0, 0), 38, t.key[1]], [use(`${P}m-x`, 0, 0), 32, t.key[2]]].map(([d, h, q]) => [put(0, 0, d, 0.84), h, q]), t.foot) + close(css, P);
}

// ── 3. twelve prints, nine marks, a measuring jug ─────────────────────────
const lum = (h) => { const n = parseInt(h.slice(1), 16); const v = Math.round(0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)); return `#${v.toString(16).padStart(2, '0').repeat(3)}`; };
const MARQUE = { // drawn around 0 0, about 96 by 60
  tampon: (q) => `<circle r="27" fill="none" stroke="${q}" stroke-width="6"/>` + line('M-14-6H14M-14 7H14', q, 5), paraphe: (q) => line('M-34 10Q-20-34-12 6Q-6 24 2-12Q8-26 12 8Q18 14 34-6', q, 5), jaune: (q) => box(-46, -13, 92, 26, q), pale: (q) => box(-46, -13, 92, 26, q),
  crayon: (q) => line('M-38 14l14-22l5 20l11-19l7 17l13-21l5 20l15-14', q, 4), numero: (q) => line('M-30-18h20v18h-20v18h20M4-18h20l-13 36', q, 6.5), vert: (q) => line('M-40 12H40M-30-6l9-16l8 16M-6-6q6-18 14-2t18-4', q, 5.4), date: (q) => `<rect x="-42" y="-21" width="84" height="42" fill="none" stroke="${q}" stroke-width="5"/>` + line('M-28-5H28M-28 8H12', q, 5), signature: (q) => line('M-44 14Q-22-44-16 8Q-10 22 0-8Q8-20 12 6Q20 16 46-14M-30 20H34', q, 4.6),
};
export function couleurs(t, rtl, k0 = MOD_DEF) {
  const c = ctx(rtl); const P = 'cn3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const yP = YC + 104; const ch = 312; const yX = yP + 3 * ch + 24; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46; const cw = 212;
  let s = sheet(P, H, t) + title(P, c, t) + nomPlaque(P, c, on, MODES, t.nom) + span(0, 2).map((r) => box(0, yP + r * ch + 170, 1200, 128, BENCH) + box(0, yP + r * ch + 170, 1200, 6, BENCH2)).join('');
  PAGES3.forEach((p) => { const x = 40 + (p.i % 4) * cw + cw / 2; const y = yP + Math.floor(p.i / 4) * ch + 98; const X = c.X(x); s += box(X - 72, y - 86, 156, 188, '#0F0A08', 1, ' opacity=".5"');
    ['c', 'g', 'n'].forEach((z) => { const ks = MODES.filter((k) => teinte(k, p) === z); if (!ks.length) return; const vu = p.m && p.vu.includes(z); const [pa, fo, li] = { c: ['#FBF6E6', '#F3E9CF', LINES], g: ['#ECECEC', '#DCDCDC', '#4E4E4E'], n: ['#FFFFFF', '#FFFFFF', '#000000'] }[z]; const q = !p.m ? '' : z === 'c' ? p.c : z === 'g' ? lum(p.c) : '#000000'; const haut = ['jaune', 'pale'].includes(p.m);
      const m = p.m && (vu || (z === 'g')) ? put(8, 34, MARQUE[p.m](vu ? q : '#D3D3D3')) : p.m && !haut ? put(8, 34, MARQUE[p.m]('#000000').replace(/stroke-width="[\d.]+"/g, 'stroke-width="2.6" stroke-dasharray="1 17"')) : '';
      const signe = !p.m ? '' : vu ? put(8, 34, `<circle r="50" fill="none" stroke="${INK}" stroke-width="9"/><circle r="50" fill="none" stroke="${CHROME}" stroke-width="4.6"/>${line('M36 36L58 58', INK, 15)}${line('M36 36L58 58', WOOD, 8)}`) : put(8, 34, `<circle r="50" fill="none" stroke="${RUST}" stroke-width="5" stroke-dasharray="10 9"/>${put(46, -40, disc(0, 0, 19, ENAMEL, ` stroke="${RUST}" stroke-width="3"`) + line('M-7-7L7 7M7-7L-7 7', RUST, 5))}`);
      const fond = box(-78, -94, 156, 188, pa, 1) + box(-68, -84, 136, 168, fo) + (haut ? m : '') + line('M-56-66H14M-56-50H56M-56-34H44M-56 76H30', li, 5) + (p.m ? (haut ? line('M-32 34H48', li, 5) : '') : line('M-56-18H56M-56-2H48M-56 14H56M-56 30H36M-56 46H52M-56 60H20', li, 5)) + (haut ? '' : m) + signe;
      s += on(ks, put(X, y, an(P, 'bain', fond)), ` data-page="${p.i}:${z}:${p.m ? (vu ? 1 : 0) : 2}"`); });
    s += etiq(c, x - 98, y + 106, 196, 92) + t.marques[p.m].map((q, i) => mid(c, x, y + 143 + i * 39, q, 190, { size: 32, on: LABEL, weight: 600, fill: p.m ? INK : SOFT })).join(''); });
  // the measuring jug: a green scale on enamel, one unit for each million bytes
  const xJ = c.RX(914, 226); const yb = yP + 3 * ch - 60; const yh = (v) => yb - 14 - v * 57; const m = rtl ? -1 : 1; const cx = xJ + 113;
  s += plaque(P, c, 914, yP, 246, 70, false) + mid(c, 1037, yP + 47, t.mo, 220) + line(`M${cx + m * 92} ${yh(10)}q${m * 44} 6 ${m * 34} 110q${-m * 6} 74 ${-m * 34} 96`, CHROME2, 15) + shape(`M${cx - 96} ${yh(12) - 26}H${cx + 96}L${cx + 88} ${yb}H${cx - 88}Z`, '#4A4640', ` stroke="${CHROME}" stroke-width="5" stroke-linejoin="round"`);
  MODES.forEach((k) => { const v = mode(k).mo; const y = yh(v); s += on(k, shape(`M${r1(cx - 90)} ${r1(y)}H${r1(cx + 90)}L${cx + 85} ${yb - 4}H${cx - 85}Z`, '#A98A4E') + `<g class="${P}-eau">${line(`M${cx - 70} ${r1(y + 9)}q18-7 36 0t36 0t36 0`, '#D8BC82', 3.4)}</g>` + line(`M${cx - 92} ${r1(y)}H${cx + 92}`, '#E3CB97', 5) + shape(`M${cx - m * 100} ${r1(y)}l${-m * 24}-13v26Z`, AMBER), ` data-jauge="${v}"`); });
  s += box(cx - 34, yh(12) - 12, 68, yb - yh(12) - 4, ENAMEL, 5, ` stroke="${GREEN}" stroke-width="3"`) + [2, 4, 6, 8, 10, 12].map((v) => num(c, c.rtl ? 1200 - cx : cx, yh(v) + 14, v, { size: 32, fill: GREEN })).join('') + line([1, 3, 5, 7, 9, 11].map((v) => `M${cx - 14} ${yh(v)}H${cx + 14}`).join(''), GREEN, 4);
  s += tiles(c, P, on, yX, t.box, MODES, [(k) => mode(k).mo, (k) => mode(k).vues, (k) => mode(k).enCouleur], [GREEN, INK, RIM], (v, i) => (i === 0 ? dec(t.l, v) : `${v}${t.sur}${i === 1 ? NM : PAGES3.length}`), 72);
  const cle = (vu) => (vu ? `<circle r="24" fill="none" stroke="${INK}" stroke-width="8"/><circle r="24" fill="none" stroke="${CHROME}" stroke-width="4"/>${line('M17 17L31 31', INK, 11)}${line('M17 17L31 31', WOOD, 6)}${line('M-10 0H10', INK, 5)}` : `<circle r="26" fill="none" stroke="${RUST}" stroke-width="4.6" stroke-dasharray="8 7"/>${line('M-8-8L8 8M8-8L-8 8', RUST, 5.4)}`);
  return s + legend(P, c, yL, [[cle(true), 34, t.key[0]], [cle(false), 30, t.key[1]]], t.foot) + close(css, P);
}

// ── 4. the boxes and the twelve question slips ────────────────────────────
export function classement(t, rtl, k0 = NOM_DEF) {
  const c = ctx(rtl); const P = 'cn4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const yB = YC + 100; const hB = 214; const yQ = yB + hB + 52; const ph = 138; const yX = yQ + 6 * ph + 22; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  const PILE = put(-10, -4, NET, 0.8, -12) + put(-2, 0, NET, 0.8, -3) + put(6, 4, NET, 0.8, 6) + put(16, 14, disc(0, 0, 18, '#E8E3D5', ' opacity=".7"') + LOUPE(18)); const BAC = box(-46, -30, 92, 62, RIM, 13) + box(-43, -27, 86, 56, ENAMEL, 11) + box(-35, -18, 70, 40, DEV, 6) + line('M-24-2q9-6 18 0t18 0t12-2', DEV2, 3);
  let s = sheet(P, H, t, `<g id="${P}i-d">${NET}</g><g id="${P}i-p">${PILE}</g><g id="${P}i-n">${BAC}</g>`) + title(P, c, t) + nomPlaque(P, c, on, NOMS, t.nom);
  // the shelf and its boxes
  s += box(24, yB + hB, 1152, 20, BENCH2, 3) + box(24, yB + hB + 20, 1152, 9, '#0F0A08', 0, ' opacity=".5"');
  const LIGNES = { scan: ['Scan 12', 'Scan 13', 'Scan 14', 'Scan 15'], date: ['3-12-2026', '3-12-2026', '8-12-2026', '8-12-2026'], nom: ['Haddad', 'Hadad', 'Belkacim', 'Belkacem'], dossier: ['0187', '0187', '0187', '0187'] };
  span(0, 3).forEach((i) => { const x = 44 + i * 282; const X = c.RX(x, 266); s += box(X + 5, yB + 8, 266, hB - 8, '#0F0A08', 4, ' opacity=".45"') + box(X, yB, 266, hB, CARD, 4) + box(X - 4, yB - 6, 274, 56, CARD2, 4) + line(`M${X + 8} ${yB + 41}H${X + 258}`, CARD, 2.4) + etiq(c, x + 14, yB + 68, 238, 128);
    NOMS.forEach((k) => { const l1 = LIGNES[k][i]; s += on(k, an(P, 'pop', num(c, x + 133, yB + 118, l1, { on: LABEL, size: 36 }) + (k === 'dossier' ? mid(c, x + 133, yB + 166, t.piece[i], 226, { on: LABEL, size: 32, weight: 600 }) : line(`M${X + 44} ${yB + 160}H${X + 222}`, CARD, 2.6, ' stroke-dasharray="4 9"'))), ` data-etiq="${i}:${k}"`); }); });
  // the slips: two columns of six, a small place beside each for the answer
  t.q.forEach((L, i) => { const x = 40 + (i % 2) * 570; const y = yQ + Math.floor(i / 2) * ph; const X = c.RX(x, 550); s += box(X, y, 550, ph - 16, BENCH, 8, ` stroke="${BENCH2}" stroke-width="2"`) + etiq(c, x + 12, y + 11, 412, ph - 38) + L.map((q, j) => { const w = q.match(/^\d+/) && c.rtl; return mid(c, x + 218, y + 52 + j * 42, q, 404, { on: LABEL, weight: j ? 600 : 700, size: w ? 34 : 33 }); }).join('');
    ['d', 'p', 'n'].forEach((z) => { const ks = NOMS.filter((k) => nommer(k).R[i] === z); if (ks.length) s += on(ks, at(c, x + 487, y + (ph - 16) / 2, an(P, 'pose', use(`${P}i-${z}`, 0, 0))), ` data-q="${i}:${z}"`); }); });
  s += tiles(c, P, on, yX, t.box, NOMS, [(k) => nommer(k).vite, (k) => nommer(k).plusieurs, (k) => nommer(k).rien], [GREEN, RIM, RUST], (v) => `${v} / ${QUESTIONS.length}`, 72);
  return s + legend(P, c, yL, [['d', 30], ['p', 46], ['n', 42]].map(([z, h], i) => [put(0, 0, use(`${P}i-${z}`, 0, 0), z === 'n' ? 0.9 : 0.84), h, t.key[i]]), t.foot) + close(css, P);
}

// ── 5. twenty-four prints between the table and the office ────────────────
export function envoi(t, rtl, st0 = VER_DEF) {
  const c = ctx(rtl); const P = 'cn5'; const css = [base(P)]; const on = makerT(P, css, st0); const G = [...VERIFS, 'aucun']; const yH = YC; const yR = yH + 100; const rh = 226; const yX = yR + 6 * rh + 24; const yL = yX + 214 + 28; const H = yL + LEG(1) + 46;
  let s = sheet(P, H, t, minis(P, G)) + title(P, c, t); [0, 1].forEach((j) => { s += plaque(P, c, 40 + j * 570, yH, 550, 78, false) + mid(c, 315 + j * 570, yH + 51, t.lieux[j], 500, { size: 38 }); });
  G.forEach((k, r) => { const y = yR + r * rh; const n = DEFAUTS[k]; s += box(28, y, 1144, rh - 12, BENCH, 10, ` stroke="${BENCH2}" stroke-width="2"`) + etiq(c, 300, y + 9, 600, 54) + (k === 'aucun' ? mid(c, 600, y + 47, t.nom[k], 570, { on: LABEL }) : say(c, 366, y + 47, t.nom[k], 520, { on: LABEL }));
    if (k !== 'aucun') s += on({ [k]: true }, at(c, 334, y + 36, box(-17, -17, 34, 34, GREEN, 4) + line('M-9 1L-3 8L10-8', ENAMEL, 5))) + on({ [k]: false }, at(c, 334, y + 36, `<rect x="-15" y="-15" width="30" height="30" rx="4" fill="none" stroke="${SOFT}" stroke-width="3.6"/>`));
    [0, 1].forEach((j) => { s += cuve(P, c.RX(40 + j * 570, 550), y + 72, 550, 128, j ? '#4B555A' : '#53594A'); });
    const pile = (j) => span(0, n - 1).map((i) => put(c.X(40 + j * 570 + 275 + (i - (n - 1) / 2) * 80), y + 136, `<use href="#${P}m-${k}"/>`, 0.86)).join('');
    if (k === 'aucun') s += `<g data-bureau="${k}:${n}">${pile(1)}</g>`; else s += on({ [k]: true }, an(P, 'pose', pile(0)), ` data-table="${k}:${n}"`) + on({ [k]: false }, an(P, 'pose', pile(1)), ` data-bureau="${k}:${n}"`); });
  const w3 = 360;
  [[(st) => verifs(st).n, INK, VERIFS.length], [(st) => verifs(st).ici, GREEN, ND], [(st) => verifs(st).bureau, RUST, ND]].forEach(([get, col, sur], i) => { const x = 40 + i * 380; s += tuile(P, c, x, yX, w3, t.box[i]); uniq(ETATS5, get).forEach((v) => { s += on(ETATS5.filter((st) => get(st) === v), an(P, 'pop', num(c, x + w3 / 2, yX + 182, `${v}${t.sur}${sur}`, { size: 72, fill: col })), ` data-b${i}="${v}"`); }); });
  return s + legend(P, c, yL, [[box(-20, -20, 40, 40, GREEN, 5) + line('M-11 1L-3 9L12-10', ENAMEL, 6), 22, t.key[0]], [`<rect x="-18" y="-18" width="36" height="36" rx="5" fill="none" stroke="${SOFT}" stroke-width="4"/>`, 22, t.key[1]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const cadreControls = (locale) => { const q = of(locale, 'cadre'); return { type: 'range', label: q.label, min: CA.min, max: CA.max, step: CA.step, default: CA.def, format: q.format, readout: q.say }; };
export const controleControls = choice('controle', DESSEINS, DES_DEF);
export const couleursControls = choice('couleurs', MODES, MOD_DEF);
export const classementControls = choice('classement', NOMS, NOM_DEF);
export const envoiControls = (locale) => { const q = of(locale, 'envoi'); return { type: 'toggles', label: q.label, options: VERIFS.map((value) => ({ value, label: q.options[value], on: !!VER_DEF[value] })), readout: q.say }; };
