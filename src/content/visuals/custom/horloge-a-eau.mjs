// Bespoke animated figures for the 2027 post "Application médicament" (building a medication reminder app).
// One world: a water clock, plates of an old book of ingenious machines, in ink line and flat mineral pigments on pale polished paper. A tank
// empties slowly; a bird drops a bronze ball at the hour (the reminder); a bowl receives it (the dose confirmed); a ball resting on the edge is
// "we do not know"; a closed shutter is a reminder that does not ring; bells on cords ring in another room (the relative); a clay token pressed
// against a mould is the box and its code. No known page is copied and no lettering is used as decoration.
//  coverArt():  the cover; the machine stands beside the title, never behind it.
//  reponse():   reader-driven choice (data-choice, way): 28 bowls, seven days and four medicines.
//  places():    reader-driven range (data-v, reminders a day): two channels of 64 balls shared into days.
//  nuits():     reader-driven choice (data-choice, construction): eight little doors.
//  famille():   reader-driven range (data-v, minutes): four tanks, 24 threads, the bells at the water line.
//  boite():     reader-driven choice (data-choice, box): the clay token and the mould.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). Words always sit on
// a paper label. No state relies on colour alone: in the bowl, on the edge or upside down; open, half open, closed or closed with a paper; solid
// or hollow bell. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own
// (the JPG) every group keeps its written opacity. In Arabic the order runs from right to left; no letter is mirrored; codes stay left to right.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, SEMAINE, HEURES, VOIES, VOIES_DEF, affiche, voie, PLACES, PH, places as placesOf, NUITS, CONS, CONS_DEF, nuit, nuits as nuitsOf,
  PROPRE, TARD, FA, famille as familleOf, BOITES, BO_DEF, code, REP, QUI, medName,
} from './horloge-a-eau-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#2B2118'; const SOFT = '#53443A'; const LAPIS = '#23437A'; const VERDI = '#23594B'; const VERM = '#9C2F1B';
const LABEL = '#FCF7E8'; const PLATE2 = '#EFE2BF'; const PAPER = '#EADBB2'; const PAPER2 = '#DFCC9A'; const PAPER3 = '#F2E6C6';
const WATER = '#86AFC0'; const WATER2 = '#5F8FA6'; const GREEN = '#7FA88F'; const GREEN2 = '#55816D'; const BRONZE = '#B07A34'; const BRONZE2 = '#E3BE79'; const OCHRE = '#D9A441'; const CLAY = '#C07F55'; const CLAY2 = '#99592F'; const NICHE = '#34548C';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const AR = /[\u0600-\u06ff]/;
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = LABEL, ...q } = { size: 36, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and codes keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = LABEL, ...q } = { size: 40, weight: 800, fill: INK, anchor: 'middle', ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor) }).replace('direction="rtl"', 'direction="ltr"'); };
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const drawn = (d, fill, w = 2.6) => shape(d, fill, ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`);
const oval = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
const inked = ` stroke="${INK}" stroke-width="2.6"`;
// a drawing placed at x; face = 1 turns it towards the reading direction
const at = (c, x, y, inner, k = 1, face = 0) => { const m = face && c.rtl ? -k : k; return `<g transform="translate(${r1(c.X(x))} ${r1(y)})${k === 1 && m === 1 ? '' : ` scale(${m}${m === k ? '' : ` ${k}`})`}">${inner}</g>`; };
const slab = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const use = (id, x = 0, y = 0, extra = '') => `<use href="#${id}"${x || y ? ` x="${r1(x)}" y="${r1(y)}"` : ''}${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-drop,svg .${P}-pop,svg .${P}-nod,svg .${P}-ring,svg .${P}-sink,svg .${P}-drip{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-pop{transform-box:fill-box;transform-origin:50% 50%}`;
const KEYS = (P) => `.${P}-nod{transform-box:fill-box;transform-origin:30% 90%;animation:${P}-nod 2.4s ease-in-out infinite alternate}@keyframes ${P}-nod{0%,55%{transform:rotate(0)}100%{transform:rotate(9deg)}}.${P}-ring{transform-box:fill-box;transform-origin:50% 0}@keyframes ${P}-ring{0%{transform:rotate(-18deg)}35%{transform:rotate(15deg)}70%{transform:rotate(-7deg)}100%{transform:none}}@keyframes ${P}-drop{0%{opacity:0;transform:translateY(-46px)}70%{opacity:1;transform:translateY(3px)}100%{transform:none}}@keyframes ${P}-pop{0%{opacity:.1;transform:scale(.94)}100%{opacity:1;transform:none}}@keyframes ${P}-sink{0%{transform:translateY(-14px)}100%{transform:none}}.${P}-drip{animation:${P}-drip 1.7s ease-in infinite}@keyframes ${P}-drip{0%{transform:translateY(-10px);opacity:0}25%{opacity:1}85%{opacity:1}100%{transform:translateY(30px);opacity:0}}`;
const an = (P, z, inner, delay = 0) => `<g class="${P}-${z}"${delay ? ` style="animation-delay:${r1(delay)}s"` : ''}>${inner}</g>`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const TIME = { drop: '.45s', pop: '.35s', ring: '.8s', sink: '.5s' };
// when a group appears, what it holds moves once: a ball falls, a bell rings, the water sinks a little
const replay = (P, R, k, inner) => Object.keys(TIME).map((z) => (inner.includes(`${P}-${z}"`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} ${TIME[z]} ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.map(String).includes(String(def))); }; };
const uniq = (L, f) => [...new Set(L.map(f))];
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };

// ── ink, pigments and polished paper ──────────────────────────────────────
const BALL = (r = 17) => oval(0, 0, r, r, BRONZE, inked) + line(`M${r1(-r * 0.5)} ${r1(-r * 0.15)}Q${r1(-r * 0.42)} ${r1(-r * 0.6)} ${r1(r * 0.05)} ${r1(-r * 0.6)}`, BRONZE2, 3.4);
const BACK = oval(0, -6, 42, 9, GREEN2, inked);
const FRONT = drawn('M-42-6Q0 9 42-6Q40 32 14 36V44H-14V36Q-40 32-42-6Z', GREEN) + line('M-30 10Q0 21 30 10', GREEN2, 2.4);
const TURNED = drawn('M-42 44Q-40 6-14 2V-7H14V2Q40 6 42 44Z', GREEN) + line('M-30 28Q0 18 30 28', GREEN2, 2.4);
const TABLET = (r = 12) => oval(0, 0, r, r, '#FFFFFF', inked) + line(`M${r1(-r * 0.62)} ${r1(r * 0.62)}L${r1(r * 0.62)} ${r1(-r * 0.62)}`, INK, 2);
const FLAG = line('M0 0V-52', INK, 3) + drawn('M1-52H31L23-42.5L31-33H1Z', '#C8492F', 2.4);
const HOOK = line('M-26-34H8Q22-34 22-20V-12', INK, 4) + line('M4 20H40', INK, 4) + oval(-26, -34, 4, 4, INK);
// a bird in profile, standing on 0 0
const BIRD = line('M-4-12V0M6-12V0M-10 0H-1M2 0H12', INK, 2.4) + drawn('M-20-24Q-32-26-50-18Q-40-32-22-36Q-8-46 4-52Q14-64 26-58Q32-55 33-50L44-46L33-43Q32-22 12-13Q-8-8-20-24Z', '#5E7FB2') + drawn('M-16-27Q-4-42 14-36Q8-20-10-20Q-15-22-16-27Z', '#F2E6C6', 2.2) + line('M-8-27Q0-34 8-33M-4-23Q2-28 7-28', INK, 1.8) + oval(24, -50, 2.6, 2.6, INK) + line('M16-59Q12-68 6-68M19-60Q18-68 14-72', INK, 2.2);
// a bell hanging from 0 0; hollow: a message for nothing
const BELL = (full) => line('M0 0V7', INK, 2.6) + drawn('M-13 30Q-10 25-10 17Q-10 7 0 7Q10 7 10 17Q10 25 13 30Z', full ? OCHRE : LABEL, 2.6) + oval(0, 33.5, 3.6, 3.4, full ? INK : LABEL, ` stroke="${INK}" stroke-width="2"`) + (full ? '' : line('M-6 21L6 21', INK, 2));
// the mark of medicine A: a pomegranate; the mark of another brand: a bird
const POME = 'M-9-34L-15-52L-5-45L0-56L5-45L15-52L9-34C30-31 42-16 42 4C42 28 24 44 0 44C-24 44-42 28-42 4C-42-16-30-31-9-34Z';
const SEEDS = [[-14, 2], [0, -6], [14, 2], [-8, 18], [8, 18], [0, 8]];
const defs = (P) => `<defs><pattern id="${P}K" width="340" height="280" patternUnits="userSpaceOnUse">${(() => { const q = rnd(4321); return line(span(1, 34).map(() => { const x = q() * 340; const y = q() * 280; const l = 30 + q() * 70; return `M${r1(x)} ${r1(y)}l${r1(l)} ${r1(-l * 0.16)}`; }).join(''), PAPER3, 2.2, ' opacity=".55"') + span(1, 26).map(() => oval(q() * 340, q() * 280, 0.8 + q() * 1.6, 0.8 + q() * 1.2, '#B79C5E', ' opacity=".5"')).join(''); })()}</pattern><g id="${P}O">${BALL()}</g><g id="${P}B">${BACK}</g><g id="${P}F">${FRONT}</g><g id="${P}T">${TURNED}</g><g id="${P}C">${TABLET()}</g><g id="${P}Z">${BIRD}</g></defs>`;

// ── the page ──────────────────────────────────────────────────────────────
// a label: ink edge, a thin lapis line inside
const board = (c, x, y, w, h, fill = LABEL, rule = 1) => { const X = c.RX(x, w); return box(X, y, w, h, fill, 3, ` stroke="${INK}" stroke-width="2.4"`) + (rule && h > 80 ? box(X + 7, y + 7, w - 14, h - 14, 'none', 2, ` stroke="${LAPIS}" stroke-width="1.4" opacity=".7"`) : ''); };
const paper = (P, H) => box(0, 0, 1200, H, PAPER) + box(0, 0, 1200, H, `url(#${P}K)`) + box(11, 11, 1178, H - 22, 'none', 4, ` stroke="${LAPIS}" stroke-width="3.4"`) + box(19, 19, 1162, H - 38, 'none', 3, ` stroke="${VERM}" stroke-width="1.6"`);
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + paper(P, H);
// two birds face the title from the top corners of the label
const title = (c, P, t, size) => { const [a, b] = t.header.split(' · '); return board(c, 40, 36, 1120, 206) + (c.rtl ? mid(c, 600, 108, t.title, 1040, { size: size || 56, weight: 800 }) : mid(c, 600, 110, t.title, 1060, { size: size || 62, weight: 400, font: 'serif' })) + mid(c, 600, 164, a, 1080, { size: 34, fill: SOFT, weight: 600 }) + mid(c, 600, 214, b, 700, { size: 34, fill: VERM }) + at(c, 122, 222, use(`${P}Z`), 0.86).replace(/scale\(([\d.]+)\)/, c.rtl ? 'scale(-$1 $1)' : 'scale($1)') + at(c, 1078, 222, use(`${P}Z`), 0.86).replace(/scale\(([\d.]+)\)/, c.rtl ? 'scale($1)' : 'scale(-$1 $1)'); };
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// legend: [drawing centred on 0 0, half-width, word]
const legend = (c, y, items, foot, rows = 1) => { const per = Math.ceil(items.length / rows); let s = board(c, 40, y, 1120, 82 + rows * 80); span(0, rows - 1).forEach((q) => { const L = items.slice(q * per, (q + 1) * per); const W = L.map(([, h, w]) => 2 * h + 16 + room(w) * 34 * (c.rtl ? 0.46 : 0.51)); const all = W.reduce((a, b) => a + b, 0); const gap = Math.min(80, (1060 - all) / Math.max(1, L.length - 1)); if (globalThis.__optOver && gap < 26) globalThis.__optOver.push(`legend gap ${Math.round(gap)} | ${L[0][2]}`); let x = 600 - (all + gap * (L.length - 1)) / 2; L.forEach(([d, h, w], i) => { s += at(c, x + h, y + 58 + q * 80, d, 1, 1) + say(c, x + 2 * h + 16, y + 70 + q * 80, w, 560, { size: 34, fill: SOFT, weight: 600 }); x += W[i] + gap; }); }); return s + mid(c, 600, y + 52 + rows * 80, foot, 1080, { size: 34, fill: SOFT, weight: 600 }); };
const LEG = (rows) => 82 + rows * 80;
// result tiles; a label may take two lines
const tiles = (c, P, on, y, labels, keys, gets, cols, show = (n) => n) => { const n = gets.length; const w = (1120 - (n - 1) * 20) / n; const two = Array.isArray(labels[0]); const h = two ? 224 : 188; return gets.map((g, i) => { const x = 40 + i * (w + 20); return board(c, x, y, w, h) + [].concat(labels[i]).map((q, j) => mid(c, x + w / 2, y + 56 + j * 44, q, w - 24, { size: 34, fill: SOFT, weight: 600 })).join('') + uniq(keys, g).map((v) => { const z = String(show(v, i)); return on(keys.filter((k) => g(k) === v), an(P, 'pop', AR.test(z) ? mid(c, x + w / 2, y + h - 36, z, w - 20, { size: 60, weight: 800, fill: cols[i] }) : num(c, x + w / 2, y + h - 34, z, { size: 80, fill: cols[i] })), ` data-b${i}="${v}"`); }).join(''); }).join(''); };
const TILE = (two) => (two ? 224 : 188);

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'he0'; const H = 670; const mir = c.rtl ? 'translate(1200 0) scale(-1 1)' : '';
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + paper(P, H);
  // the machine: tank and float, a cord to the bell, the bird's house, the channel, the bowls
  let m = box(688, 92, 176, 250, LABEL, 3, inked) + `<g class="${P}-sink">${shape('M690 196Q712 186 734 196T778 196T822 196T862 196V340H690Z', WATER) + line('M690 196Q712 186 734 196T778 196T822 196T862 196', WATER2, 4) + line('M712 232H760M790 262H842M716 298H752', WATER2, 3) + drawn('M744 178H808L800 200H752Z', CLAY) + line('M776 178V120', INK, 3)}</g>`;
  m += box(676, 82, 200, 16, CLAY2, 2, inked) + box(676, 340, 200, 18, CLAY2, 2, inked) + line('M776 120V56H1000V84', INK, 3) + oval(776, 56, 15, 15, BRONZE2, inked) + oval(776, 56, 4, 4, INK) + oval(1000, 56, 15, 15, BRONZE2, inked) + oval(1000, 56, 4, 4, INK);
  m += `<g transform="translate(1000 78) scale(1.5)"><g class="${P}-ring" style="animation:${P}-ring .8s ease-out 1s both">${BELL(1)}</g></g>`;
  m += line('M864 316H900V372', INK, 11) + line('M864 316H900V372', BRONZE2, 6) + `<g class="${P}-drip">${shape('M900 380Q908 392 900 398Q892 392 900 380Z', WATER2)}</g>`;
  m += drawn('M936 336V212Q936 158 1000 158Q1064 158 1064 212V336Z', NICHE, 3) + box(918, 334, 164, 16, CLAY2, 2, inked) + drawn('M936 212Q936 166 920 172V336H936ZM1064 212Q1064 166 1080 172V336H1064Z', GREEN, 2.6) + `<g transform="translate(992 334) scale(1.45)"><g class="${P}-nod">${BIRD}</g></g>`;
  m += `<g transform="translate(1112 330)">${line('M0 100Q-8 40 2-10', VERDI, 4) + [[-2, 60, 1], [-3, 34, -1], [0, 8, 1], [2, -10, -1]].map(([a, b, d]) => drawn(`M${a} ${b}Q${a + d * 14} ${b - 22} ${a + d * 32} ${b - 18}Q${a + d * 22} ${b + 4} ${a} ${b}Z`, GREEN, 2)).join('')}</g>`;
  m += box(668, 430, 484, 14, CLAY2, 2, inked) + line('M700 444V470M1120 444V470', INK, 5);
  m += `<g transform="translate(772 520) scale(1.35)">${BACK}<g class="${P}-pop"><g transform="translate(0 -13)">${BALL()}</g></g>${FRONT}</g><g transform="translate(916 520) scale(1.35)">${BACK}${FRONT}<g transform="translate(40 -26)">${BALL()}</g></g><g transform="translate(1066 520) scale(1.35)">${TURNED}<g transform="translate(-56 32)">${TABLET(13)}</g></g>`;
  m += box(668, 579, 484, 14, CLAY2, 2, inked) + line('M690 612H760M790 618H880M930 612H1010M1050 618H1130', PAPER2, 4);
  s += `<g${mir ? ` transform="${mir}"` : ''}>${m}</g>`;
  s += board(c, 34, 34, 590, 602) + say(c, 76, 112, t.eyebrow, 500, { size: 32, fill: SOFT }); const step = rtl ? 134 : 108;
  t.title.forEach((l, i) => { s += say(c, 72, (rtl ? 252 : 240) + i * step, l, 536, { size: t.titleSize, weight: rtl ? 800 : 400, ...(rtl ? {} : { font: 'serif' }) }); });
  s += say(c, 76, 478, t.subtitle[0], 530, { size: 38 }) + say(c, 76, 534, t.subtitle[1], 530, { size: 38, fill: VERM }) + say(c, 76, 604, 'symloop.com', 300, { size: 26, fill: SOFT });
  return `${s}<style>.${P}-pop{transform-box:fill-box;transform-origin:50% 50%;animation:${P}-pop .4s ease-out both}.${P}-sink{animation:${P}-sink 1.2s ease-out both}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. 28 bowls ───────────────────────────────────────────────────────────
export function reponse(t, rtl, k0 = VOIES_DEF) {
  const c = ctx(rtl); const P = 'he1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 262; const RH = 190; const xN = 40; const wN = 196; const cw = 131; const X = (j) => 243 + j * cw + cw / 2; const yR = y0 + 74; const yX = yR + 4 * RH + 6; const yL = yX + TILE(1) + 20; const H = yL + LEG(2) + 40;
  let s = sheet(P, H, t) + title(c, P, t);
  s += board(c, xN, y0, wN, 60) + mid(c, xN + wN / 2, y0 + 42, t.coin, wN - 16, { size: 34, fill: SOFT, weight: 600 });
  t.jours.forEach((d, j) => { s += board(c, X(j) - cw / 2 + 4, y0, cw - 8, 60) + mid(c, X(j), y0 + 42, d, cw - 12, { size: rtl ? 32 : 34 }); });
  span(0, 3).forEach((m) => { const y = yR + m * RH; s += slab(c, 243, y, 917, RH - 12, m % 2 ? PAPER3 : '#F6ECD0', 3, ` stroke="${INK}" stroke-width="2"`) + slab(c, 243, y + 142, 917, 12, CLAY2, 0, ` stroke="${INK}" stroke-width="2"`) + board(c, xN, y, wN, RH - 12) + mid(c, xN + wN / 2, y + 84, medName(t.l, m).split(' ').at(-1), 160, { size: 66, weight: 800, fill: LAPIS }) + mid(c, xN + wN / 2, y + 144, t.heure(HEURES[m]), wN - 20, { size: 36, fill: SOFT, weight: 600 }); });
  SEMAINE.forEach((d, i) => { const x = X(d.j); const y = yR + d.m * RH + 98; const sig = (k) => { const r = affiche(k, d); return [r.etat, r.second, +r.faux].join(':'); };
    if (affiche('envoi', d).reste) s += at(c, x - 46, y + 31, use(`${P}C`), 1, 1);
    uniq(VOIES, sig).forEach((z) => { const [etat, second, faux] = z.split(':'); const w = (i % 7) * 0.05;
      let g = etat === 'non' ? use(`${P}T`) + `<g transform="translate(50 30) scale(.8)">${an(P, 'pop', use(`${P}O`), w)}</g>` : etat === 'inconnu' ? use(`${P}B`) + use(`${P}F`) + `<g transform="translate(38 -26)">${an(P, 'drop', use(`${P}O`), w)}</g>` : use(`${P}B`) + (second === 'compte' ? `<g transform="translate(-16 -13)">${an(P, 'drop', use(`${P}O`), w)}</g><g transform="translate(17 -15)">${an(P, 'drop', use(`${P}O`), w + 0.3)}</g>` : `<g transform="translate(0 -13)">${an(P, 'drop', use(`${P}O`), w)}</g>`) + use(`${P}F`);
      if (second === 'arrete') g += `<g transform="translate(-2 -58)">${HOOK}<g transform="translate(22 0)">${an(P, 'pop', use(`${P}O`), 0.4)}</g></g>`;
      if (+faux) g = `<g transform="translate(20 -6)">${FLAG}</g>${g}`;
      s += on(VOIES.filter((k) => sig(k) === z), at(c, x, y, g, 1, 1), ` data-bol="${i}:${z}"`); }); });
  s += tiles(c, P, on, yX, t.box, VOIES, [(k) => voie(k).faux, (k) => voie(k).inconnu, (k) => voie(k).non, (k) => voie(k).arrete], [VERM, LAPIS, INK, VERDI]);
  const bowl = (inner, front = 1) => `<g transform="translate(0 -9) scale(.62)">${BACK}${front ? inner + FRONT : FRONT + inner}</g>`;
  return s + legend(c, yL, [[bowl(`<g transform="translate(0 -13)">${BALL()}</g>`), 28, t.key[0]], [bowl(`<g transform="translate(38 -26)">${BALL()}</g>`, 0), 34, t.key[1]], [`<g transform="translate(0 -11) scale(.62)">${TURNED}</g>`, 28, t.key[2]], [TABLET(15), 17, t.key[3]], [`<g transform="translate(-12 24) scale(.9)">${FLAG}</g>`, 18, t.key[4]], [`<g transform="translate(-10 4) scale(.76)">${HOOK}<g transform="translate(22 0)">${BALL()}</g></g>`, 26, t.key[5]]], t.foot, 2) + close(css, P);
}

// ── 2. 64 balls in a channel ──────────────────────────────────────────────
export function places(t, rtl, v0 = PH.def) {
  const c = ctx(rtl); const P = 'he2'; const css = [base(P)]; const VS = span(PH.min, PH.max, PH.step); const on = maker(P, css, 'data-v', v0); const y0 = 262; const RH = 74; const hB = 76 + 4 * RH + 14; const yB = y0 + hB + 20; const yX = yB + hB + 20; const yL = yX + TILE(0) + 20; const H = yL + LEG(2) + 40; const x0 = 66; const step = 1068 / 16;
  let s = sheet(P, H, t) + title(c, P, t); const XB = (i) => x0 + ((i % 16) + 0.5) * step;
  [[y0, t.un, (v) => v, 'a'], [yB, t.deux, (v) => placesOf(v).g, 'g']].forEach(([y, w, per, id]) => { const YB = (i) => y + 76 + Math.floor(i / 16) * RH + 30;
    s += board(c, 40, y, 1120, 62, LABEL, 0) + mid(c, 600, y + 44, w, 1080, { size: 36 });
    span(0, 3).forEach((r) => { s += slab(c, x0 - 14, y + 76 + r * RH, 1096, 60, r % 2 ? '#CFA877' : '#D8B482', 26, ` stroke="${INK}" stroke-width="2.6"`); });
    s += span(0, PLACES - 1).map((i) => use(`${P}O`, c.X(XB(i)), YB(i))).join('');
    VS.forEach((v) => { const n = per(v); const days = Math.floor(PLACES / n); const last = days * n;
      const dots = span(0, last - 1).filter((i) => Math.floor(i / n) % 2 === 1).map((i) => `M${r1(c.X(XB(i)))} ${r1(YB(i))}h.1`).join('');
      const gates = span(1, days).map((d) => { const i = d * n - 1; const x = r1(c.X(XB(i) + step / 2)); const yy = YB(i); return `M${x} ${r1(yy - 32)}V${r1(yy + 32)}`; }).join('');
      const left = span(last, PLACES - 1).map((i) => oval(c.X(XB(i)), YB(i), 19, 19, PAPER3) + oval(c.X(XB(i)), YB(i), 16, 16, LABEL, ` stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 5"`)).join('');
      s += on(v, an(P, 'pop', line(dots, INK, 13) + line(dots, LABEL, 7) + line(gates, INK, 9) + line(gates, OCHRE, 4)) + left, ` data-canal="${id}:${n}:${days}:${PLACES - last}"`); }); });
  s += tiles(c, P, on, yX, t.box, VS, [(v) => v, (v) => placesOf(v).jours, (v) => placesOf(v).joursG], [INK, LAPIS, VERDI]);
  return s + legend(c, yL, [[BALL(), 18, t.key[0]], [BALL() + line('M0 0h.1', INK, 13) + line('M0 0h.1', LABEL, 7), 18, t.key[1]], [line('M0-24V24', INK, 9) + line('M0-24V24', OCHRE, 4), 6, t.key[2]], [oval(0, 0, 16, 16, LABEL, ` stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 5"`), 18, t.key[3]]], t.foot, 2) + close(css, P);
}

// ── 3. eight little doors ─────────────────────────────────────────────────
const ARCH = 'M-52 70V-16Q-52-72 0-72Q52-72 52-16V70Z';
const LEAF = (s) => `M0 70V-72Q${52 * s}-72 ${52 * s}-16V70Z`;
const planks = (s) => line(`M${18 * s} 68V-68M${35 * s} 68V-54`, GREEN2, 2.6) + oval(9 * s, 4, 3.6, 3.6, INK);
const doorOf = (P, e) => { const sill = box(-66, 68, 132, 13, CLAY2, 2, inked); const niche = drawn(ARCH, NICHE, 3);
  if (e === 'h') return `${niche}${drawn('M-52-16Q-52-60-74-52V74L-52 70Z', GREEN)}${drawn('M52-16Q52-60 74-52V74L52 70Z', GREEN)}${sill}<g transform="translate(-6 66) scale(1.02)"><g class="${P}-nod">${BIRD}</g></g><g transform="translate(40 50) scale(.72)">${an(P, 'drop', BALL())}</g>`;
  if (e === 'r') return `${niche}<g transform="translate(-14 66) scale(.95)">${BIRD}</g>${drawn(LEAF(1), GREEN)}${planks(1)}${drawn('M-52-16Q-52-60-74-52V74L-52 70Z', GREEN)}${sill}${line('M-86-84H64Q84-84 84-64V-40', INK, 17)}${line('M-86-84H64Q84-84 84-64V-40', LABEL, 11)}<g transform="translate(20 -84) scale(.62)">${an(P, 'pop', BALL())}</g><g class="${P}-drip">${shape('M84-30Q92-18 84-12Q76-18 84-30Z', WATER2)}</g>`;
  return `${drawn(LEAF(-1), GREEN)}${drawn(LEAF(1), GREEN)}${planks(-1)}${planks(1)}${sill}${drawn('M-60 22H60V34H-60Z', CLAY)}${e === 'd' ? an(P, 'pop', `<g transform="rotate(-4) translate(0 -4)">${drawn('M-34-44H34V34H-34Z', LABEL)}${line('M-22-22H22M-22-8H22M-22 6H8', INK, 3.4)}${line('M-22 20H-8M2 20H22', VERM, 4)}${oval(0, -36, 4.4, 4.4, BRONZE, ` stroke="${INK}" stroke-width="2"`)}</g>`) : ''}`; };
export function nuits(t, rtl, k0 = CONS_DEF) {
  const c = ctx(rtl); const P = 'he3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 262; const RH = 226; const yX = y0 + 4 * RH; const yF = yX + TILE(0) + 20; const H = yF + 76 + 40; const COL = { h: VERDI, r: LAPIS, j: VERM, d: INK };
  let s = sheet(P, H, t) + title(c, P, t);
  NUITS.forEach((n, i) => { const x = 40 + (i % 2) * 570; const y = y0 + Math.floor(i / 2) * RH; const xT = x + 186; s += slab(c, x, y, 550, RH - 16, i % 4 === 0 || i % 4 === 3 ? '#F6ECD0' : PAPER3, 3, ` stroke="${INK}" stroke-width="2.4"`) + board(c, xT, y + 34, 352, 142, LABEL) + mid(c, xT + 176, y + 90, t.noms[n], 336, { size: rtl ? 34 : 32 });
    uniq(CONS, (k) => nuit(k, n)).forEach((e) => { s += on(CONS.filter((k) => nuit(k, n) === e), at(c, x + 98, y + 112, doorOf(P, e), 0.94, 1) + mid(c, xT + 176, y + 146, t.etat[e], 336, { size: 36, fill: COL[e], weight: 800 }), ` data-porte="${n}:${e}"`); }); });
  s += tiles(c, P, on, yX, t.box, CONS, ['h', 'r', 'j', 'd'].map((e) => (k) => nuitsOf(k)[e]), [VERDI, LAPIS, VERM, INK]);
  return s + board(c, 40, yF, 1120, 76) + mid(c, 600, yF + 50, t.foot, 1080, { size: 34, fill: SOFT, weight: 600 }) + close(css, P);
}

// ── 4. four tanks and the bells of the other room ─────────────────────────
export function famille(t, rtl, v0 = FA.def) {
  const c = ctx(rtl); const P = 'he4'; const css = [base(P)]; const VS = span(FA.min, FA.max, FA.step); const on = maker(P, css, 'data-v', v0); const y0 = 262; const yT = y0 + 78; const top = yT + 58; const K = 2.6; const hT = 58 + 240 * K + 44; const xT = 178; const wT = 230; const gap = 20.7; const yX = yT + hT + 34; const y2 = yX + TILE(0) + 20; const yL = y2 + 196; const H = yL + LEG(1) + 40; const Y = (m) => top + m * K;
  let s = sheet(P, H, t) + title(c, P, t);
  s += board(c, 40, y0, 122, 62, LABEL, 0) + mid(c, 101, y0 + 43, t.min, 112, { size: 34, fill: SOFT, weight: 600 }) + slab(c, 92, yT, 18, hT, CLAY2, 2, inked);
  // the ruler: figures on small labels; the chosen delay slides over them
  s += [0, 60, 120, 180, 240].map((m) => on(VS.filter((v) => Math.abs(v - m) > 20), board(c, 48, Y(m) - 24, 106, 48, LABEL, 0) + num(c, 101, Y(m) + 12, m, { size: 34, fill: SOFT, weight: 700 }))).join('');
  const XT = (m) => xT + m * (wT + gap);
  span(0, 3).forEach((m) => { const x = XT(m); s += board(c, x, y0, wT, 62, LABEL, 0) + mid(c, x + wT / 2, y0 + 47, medName(t.l, m).split(' ').at(-1), wT - 8, { size: 46, fill: LAPIS, weight: 800 }) + slab(c, x, yT, wT, hT, '#F6ECD0', 2, ` stroke="${INK}" stroke-width="3"`); });
  VS.forEach((v) => { s += on(v, an(P, 'sink', span(0, 3).map((m) => { const X0 = c.RX(XT(m), wT) + 2; const w = (wT - 4) / 4; const y = Y(v); const b = yT + hT - 2; return shape(`M${r1(X0)} ${r1(y)}${span(1, 4).map((q) => `q${r1(w / 2)} ${q % 2 ? -8 : 8} ${r1(w)} 0`).join('')}V${r1(b)}H${r1(X0)}Z`, WATER) + line(`M${r1(X0)} ${r1(y)}${span(1, 4).map((q) => `q${r1(w / 2)} ${q % 2 ? -8 : 8} ${r1(w)} 0`).join('')}`, WATER2, 4); }).join('')) + board(c, 44, Y(v) - 32, 114, 64, PLATE2, 0) + num(c, 101, Y(v) + 14, v, { size: 42, fill: VERM, on: PLATE2 }), ` data-limite="${v}"`); });
  TARD.forEach((d, i) => { const x = XT(d.m) + 24 + (i % 6) * 36.4; const X = r1(c.X(x)); s += line(`M${X} ${yT}V${r1(Y(d.min))}`, INK, d.oubli ? 3 : 2, d.oubli ? ' stroke-dasharray="3 8"' : ''); s += `<g transform="translate(${X} ${r1(Y(d.min))}) scale(${d.oubli ? 1.15 : 0.74})">${d.oubli ? use(`${P}C`) : use(`${P}O`)}</g>`;
    VS.filter((v) => d.min > v).forEach((v) => { s += on(v, `<g transform="translate(${X} ${r1(Y(v) - 34)})">${an(P, 'ring', BELL(d.oubli))}</g>`, ` data-cloche="${i}:${d.oubli ? 1 : 0}"`); }); });
  s += span(0, 3).map((m) => slab(c, XT(m) - 7, yT - 8, wT + 14, 12, CLAY2, 2, inked) + slab(c, XT(m) - 7, yT + hT - 4, wT + 14, 14, CLAY2, 2, inked)).join('');
  s += tiles(c, P, on, yX, t.box, VS, [(v) => familleOf(v).rien, (v) => familleOf(v).signales, (v) => familleOf(v).perdues], [VERM, VERDI, INK]);
  s += board(c, 40, y2, 1120, 180) + t.second.map((w, i) => mid(c, 600, y2 + 56 + i * 50, w, 1080, { size: 35, fill: [INK, VERDI, LAPIS][i] })).join('');
  return s + legend(c, yL, [[`<g transform="scale(.9)">${BALL()}</g>`, 17, t.key[0]], [TABLET(15), 17, t.key[1]], [`<g transform="translate(0 -20)">${BELL(1)}</g>`, 15, t.key[2]], [`<g transform="translate(0 -20)">${BELL(0)}</g>`, 15, t.key[3]]], t.foot) + close(css, P);
}

// ── 5. the clay token and the mould ───────────────────────────────────────
const mark = (d, fill, col, k = 1) => `<g transform="scale(${k})">${shape(d, fill, ` stroke="${col}" stroke-width="${r1(4 / k)}" stroke-linejoin="round"`)}${SEEDS.map(([a, b]) => oval(a, b, 4.6, 6, col)).join('')}</g>`;
const token = (k) => { const disc = shape('M-128 6C-130-66-74-122-2-124C72-126 128-70 128 2C128 74 72 126 0 126C-70 126-126 76-128 6Z', CLAY, ` stroke="${INK}" stroke-width="3.4"`) + line('M-108 8C-108-54-60-104 0-104M108 0C108 58 62 106 6 107', '#DDA47C', 4);
  if (k === 'sans') return disc + line('M-52-30Q-10-40 34-28M-60 14Q0 4 58 18M-36 54Q4 46 44 56', CLAY2, 3.4);
  if (k === 'marque') return disc + `<g transform="translate(4 54) scale(1.75)">${shape('M-20-24Q-32-26-50-18Q-40-32-22-36Q-8-46 4-52Q14-64 26-58Q32-55 33-50L44-46L33-43Q32-22 12-13Q-8-8-20-24Z', '#E2AE88', ` stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`)}${line('M-4-12V0M6-12V0', INK, 2.4)}${oval(24, -50, 2.4, 2.4, INK)}</g>`;
  return disc + mark(POME, '#E2AE88', INK, k === 'dosage' ? 1.95 : 1.4) + (k === 'date' ? line('M-30-122L-14-78L-34-42L-6 0L-24 44L4 84L-8 125', INK, 7) + line('M-6 0L34 16L52 6', INK, 4.4) : ''); };
const DM = (() => { const q = rnd(977); const n = 12; let d = ''; span(0, n - 1).forEach((y) => span(0, n - 1).forEach((x) => { const edge = x === 0 || y === n - 1; const clock = y === 0 ? x % 2 === 0 : x === n - 1 ? y % 2 === 1 : null; if (edge || (clock === null ? q() > 0.52 : clock)) d += `M${x * 7} ${y * 7}h7v7h-7z`; })); return shape(d, INK); })();
export function boite(t, rtl, k0 = BO_DEF) {
  const c = ctx(rtl); const P = 'he5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const y0 = 262; const yF = y0 + 474; const yA = yF + 168; const yQ = yA + 224; const yL = yQ + 160; const H = yL + LEG(1) + 40; const cy = y0 + 256; const fit = (k) => (code(t.l, k) || {}).attendu;
  let s = sheet(P, H, t) + title(c, P, t) + slab(c, 40, y0, 1120, 454, '#F6ECD0', 3, ` stroke="${INK}" stroke-width="2.6"`);
  [[330, t.moule], [870, t.jeton]].forEach(([x, w]) => { s += board(c, x - 190, y0 + 18, 380, 62, LABEL, 0) + mid(c, x, y0 + 61, w, 370, { size: 36 }); });
  // the mould: a block of pale stone with the mark in hollow
  s += at(c, 330, cy + 24, box(-156, -146, 312, 306, '#B9A884', 10, inked) + box(-156, -146, 312, 288, '#DCCDA8', 10, inked) + shape('M-128 6C-130-66-74-122-2-124C72-126 128-70 128 2C128 74 72 126 0 126C-70 126-126 76-128 6Z', '#A8946A', ` stroke="${INK}" stroke-width="3"`) + mark(POME, '#7F6C45', INK, 1.4));
  s += slab(c, 712, y0 + 408, 316, 14, CLAY2, 2, inked);
  BOITES.forEach((k) => { s += on(k, at(c, 870, cy + 24, an(P, 'pop', token(k)))); });
  // the printed code of the box, on its own label between the two
  s += on(BOITES.filter((k) => k !== 'sans'), board(c, 546, cy - 28, 108, 108, LABEL, 0) + `<g transform="translate(${c.X(600) - 42} ${cy - 16})">${DM}</g>`, ' data-dm="1"') + on('sans', slab(c, 546, cy - 28, 108, 108, LABEL, 3, ` stroke="${INK}" stroke-width="2.4" stroke-dasharray="9 8"`), ' data-dm="0"');
  const YES = line('M-24 0L-7 17L25-18', VERDI, 9); const NO = line('M-20-18L20 18M20-18L-20 18', VERM, 9);
  s += on(BOITES.filter(fit), at(c, 600, cy + 128, an(P, 'pop', YES)), ' data-convient="1"') + on(BOITES.filter((k) => !fit(k)), at(c, 600, cy + 128, an(P, 'pop', NO)), ' data-convient="0"');
  t.champs.forEach((w, i) => { const x = 40 + i * 380; const f = ['produit', 'lot', 'date'][i]; s += board(c, x, yF, 360, 148) + mid(c, x + 180, yF + 54, w, 340, { size: 34, fill: SOFT, weight: 600 }); const g = (k) => (code(t.l, k) || {})[f] || ''; uniq(BOITES, g).forEach((v) => { const ks = BOITES.filter((k) => g(k) === v); s += on(ks, an(P, 'pop', v === '' ? mid(c, x + 180, yF + 116, t.rien, 330, { size: 40, fill: VERM }) : i === 2 ? mid(c, x + 180, yF + 116, v, 340, { size: t.l === 'fr' ? 38 : 40 }) : num(c, x + 180, yF + 118, v, { size: 46 })), ` data-champ="${i}:${v}"`); }); });
  s += board(c, 40, yA, 1120, 204) + mid(c, 600, yA + 52, t.dit, 1000, { size: 34, fill: SOFT, weight: 600 }) + board(c, 40, yQ, 1120, 140) + mid(c, 600, yQ + 50, t.qui, 1000, { size: 34, fill: SOFT, weight: 600 });
  uniq(BOITES, (k) => REP[t.l][k][1]).forEach((w) => { s += on(BOITES.filter((k) => REP[t.l][k][1] === w), mid(c, 600, yA + 168, w, 1080, { size: 38 })); });
  BOITES.forEach((k) => { s += on(k, an(P, 'pop', mid(c, 600, yA + 112, REP[t.l][k][0].replace(/ ([:;?!])/g, '\u00a0$1'), 1080, { size: 38 })), ` data-rep="${k}"`); });
  uniq(BOITES, (k) => QUI[t.l][k]).forEach((w) => { s += on(BOITES.filter((k) => QUI[t.l][k] === w), an(P, 'pop', mid(c, 600, yQ + 106, w, 1080, { size: 40, fill: LAPIS })), ' data-qui="1"'); });
  return s + legend(c, yL, [[`<g transform="scale(${rtl ? -0.8 : 0.8} .8)">${YES}</g>`, 22, t.key[0]], [`<g transform="scale(.8)">${NO}</g>`, 20, t.key[1]]], t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value: String(value), label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const reponseControls = choice('reponse', VOIES, VOIES_DEF);
export const placesControls = range('places', PH);
export const nuitsControls = choice('nuits', CONS, CONS_DEF);
export const familleControls = range('famille', FA);
export const boiteControls = choice('boite', BOITES, BO_DEF);
