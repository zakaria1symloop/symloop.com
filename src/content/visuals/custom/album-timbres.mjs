// Bespoke animated figures for the 2027 post "Carte de visite numérique" (a letter without a return address gets no answer).
// One world: the stamp collector's album. Black pages with fine ruled frames, glassine strips, hinges, perforated stamps engraved in one
// ink (Prussian blue, brick, bottle green, plum, ochre), round postmarks, envelopes with striped edges, tweezers, a loupe. Every motif
// is invented (lighthouse, swallow, dial telephone, palm tree, bridge, key): no country, no flag, no portrait, no real stamp.
//  coverArt():  the cover; an album page with a few stamps and the tweezers, away from the title.
//  album():     reader-driven range (data-v, months): thirty stamps, one per printed card; a wrong one receives an overprint.
//  tri():       reader-driven toggles (data-t-...: ways): eight envelopes, with the way they took as a postmark.
//  loupe():     reader-driven range (data-v, characters): a grid with the true number of modules, and its place on a card.
//  retour():    reader-driven choice (data-choice, event): two envelopes side by side, card A and card B.
//  bande():     reader-driven range (data-v, meetings per note): a strip of twenty-four stamps, cancelled or blank.
// A state never relies on colour alone: a word, a sign or a figure goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, dec, AL, TEAM, FIRST, album as albumOf, WY, WY_DEF, MT, OKW, tri as triOf, LO, WIDE, CHIP, WRAP, loupe as loupeOf,
  RV, RV_DEF, TAB, FIND, WHO, PRINT, SW, BA, DAY, bande as bandeOf,
} from './album-timbres-strings.mjs';

export const STRINGS = DRAWN;

const PAGE = '#15191A'; const PAGE2 = '#20272A'; const RULE = '#66756F'; const PALE = '#C6D1C8'; const PAPER = '#EDF1EB'; const TXT = '#F2F5F0'; const NAVY = '#1C3F66'; const BRICK = '#B23C26'; const GREEN = '#1D5B45'; const PLUM = '#6B2F56'; const OCHRE = '#9A6410'; const GOLD = '#E3AE45'; const ROSE = '#F09A84'; const DARK = '#1A2224';
const INKS = [NAVY, GREEN, PLUM, OCHRE, '#3D4A78'];

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: TXT, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: TXT, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const nums = (c, size, fill, L) => (L.length ? `<g style="font-family:var(--font-ibm-plex-arabic),'Segoe UI',Arial,sans-serif;font-size:${size}px;font-weight:800" fill="${fill}" text-anchor="middle">${L.map(([x, y, s]) => `<text x="${r1(c.X(x))}" y="${r1(y)}">${s}</text>`).join('')}</g>` : '');
const at = (x, y, inner, more = '') => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const use = (id, x, y, more = '') => `<use href="#${id}" x="${r1(x)}" y="${r1(y)}"${more}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-mv,.${P}-st{transform-box:fill-box}.${P}-st{transform-origin:50% 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, its postmark or its overprint lands once
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-land .4s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-land{from{transform:scale(1.35);opacity:0}}@keyframes ${P}-fly{0%,100%{transform:none}50%{transform:translate(46px,-14px)}}@keyframes ${P}-slide{0%,100%{transform:none}50%{transform:translate(10px,6px)}}@keyframes ${P}-tilt{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}`;
const mv = (P, name, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ease-in-out ${r1(-delay)}s infinite;transform-origin:50% 50%"`;

// ── perforated paper, engraving, postmarks ────────────────────────────────
const f1 = (n) => String(r1(n)).replace(/^0\./, '.').replace(/^-0\./, '-.');
// a stamp of w × h with nx × ny teeth, top left corner at 0 0; every bite goes into the paper
const perf = (w, h, nx, ny, r) => { const side = (len, n, dx, dy) => { const g = (len / n - 2 * r) / 2; const go = (k) => `l${f1(dx * k)} ${f1(dy * k)}`; return span(1, n).map(() => `${go(g)}a${r} ${r} 0 0 0 ${f1(dx * 2 * r)} ${f1(dy * 2 * r)}${go(g)}`).join(''); }; return `M0 0${side(w, nx, 1, 0)}${side(h, ny, 0, 1)}${side(w, nx, -1, 0)}${side(h, ny, 0, -1)}z`.replace(/ -/g, '-'); };
// six engraved motifs, 120 wide, 84 high, centred on 0 0; the ink comes from the <use>
const SKY = 'M-58-38h116M-58-31h116M-58-24h116M-58-17h116M-58-10h116M-58-3h116';
const MOTIF = {
  phare: `<path d="${SKY}" opacity=".4"/><path d="M-13 30L-8-18H8l5 48z" fill="#EDF1EB"/><path d="M-8-18v-14H8v14M-12-18h24M-8-32L0-40 8-32M-11 6l22-6M-12 18l24-6M-9-6l18-5"/><path d="M8-27l48-11M8-23l48 8M-8-27l-48-11M-8-23l-48 8"/><path d="M-58 34q10-8 20 0t20 0 20 0 20 0 20 0 16 0M-58 41q10-8 20 0t20 0 20 0 20 0 20 0 16 0"/>`,
  oiseau: `<path d="${SKY}M-58 4h116M-58 11h116M-58 18h116M-58 25h116M-58 32h116" opacity=".4"/><path class="i" d="M-46-22Q-14-24 4-4 22-26 50-32 34-8 20 6L16 14 38 34 8 20-4 40-4 16Q-24 6-46-22z"/>`,
  tel: `<path d="${SKY}M-58 4h116M-58 11h116M-58 18h116M-58 25h116M-58 32h116" opacity=".35"/><path d="M-34 36Q-32 4-16-8H16Q32 4 34 36z" fill="#EDF1EB"/><path class="i" d="M-50-14q-2-20 14-22h72q16 2 14 22l-18 2q-2-10-10-10h-44q-8 0-10 10z"/><circle cy="14" r="16"/><circle cy="14" r="5" class="i"/><path d="M0 1v1M9 5l0 1M13 14h1M9 23v1M0 27v1M-9 23v1M-14 14h1M-9 5v1" stroke-width="4"/>`,
  palmier: `<path d="${SKY}" opacity=".4"/><path d="M-6 36Q6 8 2-14L8-14Q12 10 6 36z" fill="#EDF1EB"/><path d="M-1 24h7M1 14h7M3 4h6"/><path class="i" d="M4-14Q-20-34-46-14-20-22 4-14zM4-14Q28-36 52-12 28-22 4-14zM4-14Q-16-14-32 12-12-6 4-14zM4-14Q26-12 38 14 20-6 4-14zM4-14Q-4-32-22-40 4-34 4-14zM4-14Q10-34 28-40 8-32 4-14z"/><path d="M-58 36h116M-48 41h96"/>`,
  pont: `<path d="${SKY}" opacity=".4"/><path d="M-58 4H58V14H50Q46 30 40 30V30H34Q32 12 18 12T2 30H-4Q-6 12-20 12T-36 30H-42Q-46 14-58 14z" fill="#EDF1EB"/><path d="M-58 0H58M-50 0v4M-38 0v4M-26 0v4M-14 0v4M-2 0v4M10 0v4M22 0v4M34 0v4M46 0v4M-58 34h116M-52 40h104"/>`,
  cle: `<path d="${SKY}M-58 4h116M-58 11h116M-58 18h116M-58 25h116M-58 32h116" opacity=".35"/><circle cx="-30" r="21" fill="#EDF1EB"/><circle cx="-30" r="11"/><path class="i" d="M-10-5H50V24H40V12H32V20H22V5H-10z"/>`,
};
const MK = Object.keys(MOTIF);
const motifs = (P, L = MK) => L.map((k) => `<g id="${P}-${k}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${MOTIF[k].replace(/class="i"/g, 'fill="currentColor"')}</g>`).join('');
const motif = (P, k, x, y, ink, s = 1) => `<use href="#${P}-${k}" transform="translate(${r1(x)} ${r1(y)})${s === 1 ? '' : ` scale(${s})`}" fill="none" stroke="${ink}" color="${ink}"/>`;
const TWEEZ = `<path d="M-150-16Q-20-24 140-3L142 1Q-20-6-150 4zM-150 16Q-20 24 140 5L142 1Q-20 8-150-4z" fill="#AEBBB6" stroke="${DARK}" stroke-width="3" stroke-linejoin="round"/><path d="M-150-16h-20v32h20z" fill="${RULE}" stroke="${DARK}" stroke-width="3"/>`;
// wavy cancellation lines
const waves = (x, y, w, n, col, sw = 3) => line(span(0, n - 1).map((i) => `M${r1(x)} ${r1(y + i * 12)}q${r1(w / 8)}-9 ${r1(w / 4)} 0t${r1(w / 4)} 0 ${r1(w / 4)} 0 ${r1(w / 4)} 0`).join(''), col, sw);

const head = (c, t, H, defs) => open(H, t.title, t.alt) + `<defs>${defs}</defs><path d="M0 0h1200v${H}H0z" fill="${PAGE}"/><path d="M18 18h1164v${H - 36}H18zM28 28h1144v${H - 56}H28z" fill="none" stroke="${RULE}" stroke-width="2"/>`;
const title = (c, t) => mid(c, 600, 100, t.title, 1100, { size: c.rtl ? 56 : 58, font: c.rtl ? 'sans' : 'serif', weight: c.rtl ? 800 : 700 }) + mid(c, 600, 158, t.header, 1120, { size: 36, weight: 600, fill: GOLD });
const foot = (c, H, note) => line(`M60 ${H - 112}h1080`, RULE, 2) + mid(c, 600, H - 60, note, 1110, { size: 36, weight: 600, fill: PALE });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a mounted label for a count: pale blotter paper, a ruled inner frame
const plates = (c, y, labels) => { const n = labels.length; const g = 16; const w = (1104 - g * (n - 1)) / n; return labels.map((s, i) => { const x = 48 + i * (w + g); return rect(c, x, y, w, 172, PALE) + rect(c, x + 7, y + 7, w - 14, 158, 'none', ` stroke="${DARK}" stroke-width="2"`) + mid(c, x + w / 2, y + 52, s, w - 20, { size: 35, fill: DARK }); }).join(''); };
const plateX = (i, n) => { const w = (1104 - 16 * (n - 1)) / n; return 48 + i * (w + 16) + w / 2; };
const big = (c, i, n, y, v, fill = DARK) => num(c, plateX(i, n), y + 142, v, { size: 88, anchor: 'middle', fill });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'at0'; const H = 670; const X0 = 790;
  const st = (k, x, y, ink, a, s = 1) => at(x, y, `<use href="#${P}-s" x="-80" y="-68" fill="${PAPER}"/><path d="M-66-54H66V54H-66z" fill="none" stroke="${ink}" stroke-width="2.4"/>${motif(P, k, 0, 0, ink, 1)}`, ` rotate(${a}) scale(${s})`);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs><path id="${P}-s" d="${perf(160, 136, 12, 10, 4)}"/>${motifs(P)}<clipPath id="${P}-c"><path d="M${X0} 0h${1200 - X0}v${H}H${X0}z"/></clipPath></defs><path d="M0 0h1200v${H}H0z" fill="${PAGE}"/>`;
  let a = `<g clip-path="url(#${P}-c)"><path d="M${X0} 0h410v${H}H${X0}z" fill="#A9B8AE"/><path d="M${X0 + 24} 24h362v${H - 48}H${X0 + 24}z" fill="${PAGE2}"/><path d="M${X0 + 36} 36h338v${H - 72}H${X0 + 36}z" fill="none" stroke="${RULE}" stroke-width="2"/>`;
  a += [0, 1, 2].map((i) => `<path d="M${X0 + 36} ${206 + i * 176}h338" stroke="${RULE}" stroke-width="2"/>`).join('');
  a += st('phare', 910, 124, NAVY, -2) + st('cle', 1082, 126, PLUM, 1.5) + st('pont', 910, 302, GREEN, 1) + st('tel', 1082, 470, OCHRE, -1.5) + st('palmier', 910, 478, '#3D4A78', 2);
  a += `<path d="M1002 236h160v130h-160z" fill="none" stroke="${RULE}" stroke-width="2" stroke-dasharray="7 7"/>`;
  a += `<g${mv(P, 'tilt', 7)}>${st('oiseau', 1092, 300, BRICK, 7)}${at(1040, 596, TWEEZ, ' rotate(-9) scale(.8)')}</g>`;
  a += `<g fill="none" stroke="${BRICK}" stroke-width="3.4" opacity=".9"><circle cx="982" cy="388" r="46"/><circle cx="982" cy="388" r="36"/></g>${waves(1026, 372, 110, 4, BRICK, 3)}</g><path d="M${X0} 0v${H}" stroke="${RULE}" stroke-width="6"/>`;
  s += art(c, a) + say(c, 56, 84, t.eyebrow, 710, { size: 34, fill: GOLD });
  t.title.forEach((l, i) => { s += say(c, 52, (t.title.length > 2 ? 206 : 254) + i * (t.title.length > 2 ? 122 : 148), l, 720, { size: t.titleSize, font: rtl ? 'sans' : 'serif', weight: rtl ? 800 : 700 }); });
  s += say(c, 56, 540, t.subtitle[0], 710, { size: 41 }) + say(c, 56, 594, t.subtitle[1], 710, { size: 41, fill: ROSE }) + say(c, 56, 642, 'symloop.com', 300, { size: 31, fill: PALE });
  return s + `<style>.${P}-mv{transform-box:fill-box}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. thirty stamps on one page ──────────────────────────────────────────
export function album(t, rtl, v0 = AL.def) {
  const c = ctx(rtl); const P = 'at1'; const css = [base(P)]; const KS = span(AL.min, AL.max); const on = maker(P, css, 'data-v', v0); const H = 1652; const W = 168; const HT = 176; const PX = 183; const PY = 198; const X0 = 59; const Y0 = 316;
  let s = head(c, t, H, `<path id="${P}-s" d="${perf(W, HT, 12, 12, 4.2)}" fill="${PAPER}"/>${motifs(P)}`) + title(c, t);
  KS.forEach((m) => { s += on(m, (m ? num(c, 330, 278, m, { size: 96, anchor: 'end' }) : '') + (m ? say(c, 356, 266, t.mo(m), 620, { size: 42 }) : mid(c, 600, 266, t.mo(m), 700, { size: 46 })), ` data-m="${m}"`); });
  // glassine strips behind the rows
  s += span(0, 4).map((r) => rect(c, 46, Y0 + r * PY + 118, 1108, 68, '#34403F') + rect(c, 46, Y0 + r * PY + 118, 1108, 2.4, RULE)).join('');
  let words = '';
  span(1, TEAM).forEach((p) => { const i = p - 1; const x = X0 + (i % 6) * PX; const y = Y0 + Math.floor(i / 6) * PY; const ink = INKS[Math.floor(i / 6)]; const cx = x + W / 2;
    s += use(`${P}-s`, c.RX(x, W), y) + rect(c, x + 13, y + 13, W - 26, HT - 26, 'none', ` stroke="${ink}" stroke-width="2"`) + (MK[i % 6] === 'oiseau' && p === 2 ? `<g${mv(P, 'slide', 8)}>${motif(P, MK[i % 6], c.X(cx), y + 106, ink)}</g>` : motif(P, MK[i % 6], c.X(cx), y + 106, ink));
    words += nums(c, 36, ink, [[cx, y + 51, p]]);
    const [m0, kind] = FIRST[p]; words += on(KS.filter((m) => m >= m0), `<g class="${P}-st">${rect(c, x - 3, y + 80, W + 6, 56, BRICK, ` stroke="${PAPER}" stroke-width="3"`)}${mid(c, cx, y + 120, t.word[kind], W + 4, { size: c.rtl ? 36 : 35, fill: '#fff' })}</g>`, ` data-wrong="${p}"`); });
  s += words; const y1 = 1326; s += plates(c, y1, t.box);
  KS.forEach((m) => { const q = albumOf(m); s += on(m, big(c, 0, 3, y1, q.wrong, q.wrong ? BRICK : DARK) + big(c, 1, 3, y1, q.came) + big(c, 2, 3, y1, q.fixes, GREEN), ` data-w="${q.wrong}" data-c="${q.came}" data-x="${q.fixes}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. eight envelopes ────────────────────────────────────────────────────
export function tri(t, rtl, s0 = WY_DEF) {
  const c = ctx(rtl); const P = 'at2'; const css = [base(P)]; const Q = states(WY).map((q) => ({ q, r: triOf(q) })); const on = toggler(P, css, s0, WY); const when = (g) => Q.filter(g).map((z) => z.q); const H = 1688; const W = 544; const HE = 214;
  let s = head(c, t, H, `<path id="${P}-t" d="${perf(208, 104, 14, 7, 4.4)}"/><path id="${P}-s" d="${perf(116, 104, 9, 8, 3.6)}" fill="${PAPER}"/><pattern id="${P}-e" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)"><path d="M0 0h48v48H0z" fill="${PAPER}"/><path d="M0 0h13v48H0z" fill="${GREEN}"/><path d="M24 0h13v48H24z" fill="${OCHRE}"/></pattern>${motifs(P)}`) + title(c, t);
  // the five ways: a stamp in ink when ticked, an empty dashed place otherwise
  WY.forEach((k, i) => { const x = 48 + i * 224; const X = c.RX(x, 208); const cx = x + 104; const lab = t.way[k][0];
    s += on(when((z) => z.q[k]), `<use href="#${P}-t" x="${r1(X)}" y="204" fill="${PAPER}"/>` + rect(c, x + 12, 216, 184, 80, 'none', ` stroke="${NAVY}" stroke-width="2.4"`) + line(`M${c.X(x + 34) - 11} 256l9 10 14-20`, GREEN, 6) + mid(c, cx + 18, 269, lab, 140, { size: 36, fill: NAVY }), ` data-way="${k}"`);
    s += on(when((z) => !z.q[k]), rect(c, x + 4, 208, 200, 96, 'none', ` stroke="${RULE}" stroke-width="3" stroke-dasharray="9 9"`) + line(`M${c.X(x + 34) - 10} 256h20`, PALE, 5) + mid(c, cx + 18, 269, lab, 140, { size: 36, fill: PALE })); });
  MT.forEach((m, i) => { const x = 48 + (i % 2) * 560; const y = 344 + Math.floor(i / 2) * 238; const cx = x + W - 104; const cy = y + HE / 2; const X = c.X(cx);
    s += rect(c, x, y, W, HE, `url(#${P}-e)`) + rect(c, x + 13, y + 13, W - 26, HE - 26, '#DCE4DD') + line(`M${r1(c.RX(x + 13, W - 26))} ${y + 13}l${(W - 26) / 2} 70 ${(W - 26) / 2}-70`, '#B7C4BB', 2.4);
    s += use(`${P}-s`, c.RX(x + 20, 116), y + 28) + motif(P, MK[(i * 5 + 1) % 6], c.X(x + 78), y + 80, INKS[i % 5], 0.78) + nums(c, 36, DARK, [[x + 78, y + 180, i + 1]]);
    t.who[m].forEach((w, j) => { s += say(c, x + 146, y + 100 + j * 46, w, 200, { size: 36, fill: DARK }); });
    WY.forEach((k) => { const L = when((z) => z.r.by[m] === k); s += on(L, `<g class="${P}-st"><circle cx="${r1(X)}" cy="${cy}" r="77" fill="#DCE4DD" stroke="${NAVY}" stroke-width="5"/><circle cx="${r1(X)}" cy="${cy}" r="71" fill="none" stroke="${NAVY}" stroke-width="2"/></g>` + mid(c, cx, cy + 13, t.way[k][0], 142, { size: 36, fill: NAVY }), ` data-by="${m}:${k}"`); });
    s += on(when((z) => !z.r.by[m]), rect(c, cx - 76, cy - 58, 152, 116, '#F3E4DF', ` stroke="${BRICK}" stroke-width="4" stroke-dasharray="12 6"`) + (m === 'non' ? t.nope : t.none).map((w, j) => mid(c, cx, cy - 6 + j * 42, w, 148, { size: 36, fill: BRICK })).join(''), ` data-none="${m}"`); });
  const y1 = 1326; s += plates(c, y1, t.box); const box = (f, i, fill, name) => [...new Set(Q.map(({ r }) => f(r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), big(c, i, 2, y1, n, n ? fill : DARK), ` data-${name}="${n}"`); });
  box((r) => r.yes.length, 0, GREEN, 'ny'); box((r) => r.no.length, 1, BRICK, 'nn');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. the engraving under the loupe ──────────────────────────────────────
// a neutral tile of 24 × 24 squares, repeated: the number of squares is true, the drawing carries no message
const TILE = (() => { let x = 7; const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; const out = []; span(0, 23).forEach((r) => { let k = 0; while (k < 24) { let w = 0; while (k + w < 24 && rnd() < 0.5) w += 1; if (w) out.push(`M${k} ${r}h${w}v1h-${w}z`); k += w + 1; } }); return out.join(''); })();
const EYE = 'M-1-1h9v9h-9z'; const EYEI = 'M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2z';
export function loupe(t, rtl, v0 = LO.def) {
  const c = ctx(rtl); const P = 'at3'; const css = [base(P)]; const KS = span(LO.min, LO.max, LO.step); const on = maker(P, css, 'data-v', v0); const H = 1506; const S = 616; const gx = 92; const gy = 330;
  const VS = [...new Set(KS.map((n) => loupeOf(n).v))]; const side = (v) => 17 + 4 * v; const of = (v) => KS.filter((n) => loupeOf(n).v === v);
  // one grid per version, in units of one square; used twice: large, and at its size on the card
  const grid = (v) => { const n = side(v); const tiles = span(0, Math.ceil(n / 24) - 1).flatMap((a) => span(0, Math.ceil(n / 24) - 1).map((b) => use(`${P}-g`, a * 24, b * 24))).join(''); const eye = (x, y) => `<g transform="translate(${x} ${y})"><path d="${EYE}" fill="${PAPER}"/><path d="${EYEI}" fill-rule="evenodd"/></g>`; const al = v > 1 ? `<g transform="translate(${n - 9} ${n - 9})"><path d="M0 0h5v5H0z"/><path d="M1 1h3v3H1z" fill="${PAPER}"/><path d="M2 2h1v1H2z"/></g>` : ''; return `<g id="${P}-v${v}"><clipPath id="${P}-k${v}"><path d="M0 0h${n}v${n}H0z"/></clipPath><g clip-path="url(#${P}-k${v})">${tiles}${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}${al}</g></g>`; };
  let s = head(c, t, H, `<path id="${P}-s" d="${perf(716, 716, 32, 32, 7)}" fill="${PAPER}"/><path id="${P}-g" d="${TILE}" shape-rendering="crispEdges"/>${VS.map(grid).join('')}`) + title(c, t);
  KS.forEach((n) => { s += on(n, num(c, 540, 262, n, { size: 96, anchor: 'end' }) + say(c, 566, 254, t.charsOf ? t.charsOf(n) : t.chars, 420, { size: 44 }), ` data-n="${n}"`); });
  const bx = c.RX(42, 716); s += `<use href="#${P}-s" x="${r1(bx)}" y="280"/><path d="M${r1(bx + 26)} 306h664v664H${r1(bx + 26)}z" fill="none" stroke="${NAVY}" stroke-width="3"/>`;
  // the card, 4 units per millimetre: 85 × 54 mm, and the code 20 mm wide
  const cw = 340; const cx = 796; const cy = 330; const u = 4; const q0 = WIDE * u; const qx = c.RX(cx + 26, q0); const qy = cy + 26; const lx = qx + q0 / 2; const ly = qy + q0 / 2;
  s += rect(c, cx, cy, cw, 216, '#F6F8F4') + rect(c, cx + 8, cy + 8, cw - 16, 200, 'none', ` stroke="${RULE}" stroke-width="2"`) + rect(c, cx + 150, cy + 44, 160, 12, NAVY) + rect(c, cx + 150, cy + 72, 120, 8, RULE) + rect(c, cx + 150, cy + 92, 140, 8, RULE);
  s += `<g${mv(P, 'slide', 6)}><path d="M${r1(lx + (c.rtl ? 48 : -48))} ${ly + 48}l${c.rtl ? 40 : -40} 40" stroke="${DARK}" stroke-width="16" stroke-linecap="round"/><circle cx="${r1(lx)}" cy="${ly}" r="68" fill="none" stroke="${DARK}" stroke-width="12"/><circle cx="${r1(lx)}" cy="${ly}" r="68" fill="none" stroke="${GOLD}" stroke-width="5"/></g>`;
  s += mid(c, cx + cw / 2, cy + 264, t.card, 380, { size: 36, fill: PALE }) + mid(c, cx + cw / 2, cy + 308, t.code, 380, { size: 36, fill: PALE });
  VS.forEach((v) => { const n = side(v); s += on(of(v), `<g fill="${NAVY}" shape-rendering="crispEdges"><use href="#${P}-v${v}" transform="translate(${r1(c.RX(gx, S))} ${gy}) scale(${(S / n).toFixed(4)})"/><use href="#${P}-v${v}" transform="translate(${r1(qx)} ${qy}) scale(${(q0 / n).toFixed(4)})"/></g>`, ` data-ver="${v}" data-side="${n}"`); });
  // one square, a hundred and forty units per millimetre
  s += rect(c, 786, 662, 360, 132, PAGE2, ` stroke="${RULE}" stroke-width="2"`) + say(c, 942, 712, t.sq, 200, { size: 36 });
  VS.forEach((v) => { const m = loupeOf(of(v)[0]).mm; const w = r1(m * 130); s += on(of(v), rect(c, 866 - w / 2, 728 - w / 2, w, w, GOLD) + num(c, 942, 768, `${dec(t.l, m)} mm`, { size: 44, fill: GOLD }).replace(' mm', t.l === 'ar' ? '' : ' mm') + (t.l === 'ar' ? say(c, 1040, 768, 'مم', 80, { size: 40, fill: GOLD }) : ''), ` data-mm="${m}"`); });
  // the chip: 144 places, filled by the wrapping and the text
  const x2 = 786; const pw = 360; s += rect(c, x2, 822, pw, 196, PAGE2, ` stroke="${RULE}" stroke-width="2"`) + mid(c, x2 + pw / 2, 872, t.chip, pw - 16, { size: 36 }); const bw = 320; const ux = bw / CHIP;
  KS.forEach((n) => { const q = loupeOf(n); const w = Math.min(bw, q.bytes * ux); s += on(n, rect(c, x2 + 20, 896, w, 38, q.fits ? '#7FC4A4' : ROSE), ` data-fit="${q.fits ? 1 : 0}"`); });
  s += rect(c, x2 + 20, 896, WRAP * ux, 38, GOLD) + rect(c, x2 + 20, 896, bw, 38, 'none', ` stroke="${TXT}" stroke-width="3"`);
  const F = KS.filter((n) => loupeOf(n).fits); const G = KS.filter((n) => !F.includes(n)); s += on(F, mid(c, x2 + pw / 2, 988, t.yes, pw - 16, { size: 37, fill: '#9BDCBD' })) + on(G, mid(c, x2 + pw / 2, 988, t.no, pw - 6, { size: 37, fill: ROSE }));
  const y1 = 1148; s += plates(c, y1, t.box);
  s += art(c, at(400, 1070, TWEEZ, ' rotate(2)'));
  VS.forEach((v) => { s += on(of(v), big(c, 0, 3, y1, v) + big(c, 1, 3, y1, side(v)) + big(c, 2, 3, y1, dec(t.l, loupeOf(of(v)[0]).mm), BRICK)); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. two envelopes, the same day ────────────────────────────────────────
export function retour(t, rtl, k0 = RV_DEF) {
  const c = ctx(rtl); const P = 'at4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const H = 1378; const W = 540; const l = t.l; const XS = [44, 616]; const Y = 376; const HE = 470;
  const col = { ok: GREEN, old: OCHRE, ret: BRICK, suivi: NAVY, nue: BRICK, off: PLUM };
  let s = head(c, t, H, `<path id="${P}-s" d="${perf(150, 126, 11, 9, 4)}" fill="${PAPER}"/><pattern id="${P}-e0" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)"><path d="M0 0h60v60H0z" fill="${PAPER}"/><path d="M0 0h16v60H0z" fill="${PLUM}"/><path d="M30 0h16v60H30z" fill="${OCHRE}"/></pattern><pattern id="${P}-e1" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)"><path d="M0 0h60v60H0z" fill="${PAPER}"/><path d="M0 0h16v60H0z" fill="${GREEN}"/><path d="M30 0h16v60H30z" fill="${NAVY}"/></pattern>${motifs(P, ['phare', 'tel', 'oiseau'])}`) + title(c, t);
  RV.forEach((k) => { s += on(k, rect(c, 160, 190, 880, 72, GOLD) + mid(c, 600, 241, CONTROLS[l].retour.options[k], 860, { size: 46, fill: DARK }), ` data-ev="${k}"`); });
  XS.forEach((x, i) => { const cx = x + W / 2; s += mid(c, cx, 314, t.name[i][0], W, { size: 46 }) + mid(c, cx, 358, t.name[i][1], W, { size: 36, weight: 600, fill: PALE });
    s += rect(c, x, Y, W, HE, `url(#${P}-e${i})`) + rect(c, x + 16, Y + 16, W - 32, HE - 32, '#E3EAE3');
    s += use(`${P}-s`, c.RX(x + W - 190, 150), Y + 40) + motif(P, i ? 'phare' : 'tel', c.X(x + W - 115), Y + 103, i ? NAVY : PLUM, 1);
    s += line(`M${r1(c.X(x + 44))} ${Y + 96}h${c.rtl ? -230 : 230}M${r1(c.X(x + 44))} ${Y + 126}h${c.rtl ? -170 : 170}`, '#9DADA3', 4);
    s += line(`M${r1(c.X(x + 44))} ${Y + 262}h${c.rtl ? -452 : 452}M${r1(c.X(x + 44))} ${Y + 312}h${c.rtl ? -452 : 452}`, '#B7C4BB', 2.4); });
  RV.forEach((k) => { const q = TAB[k]; let a = ''; XS.forEach((x, i) => { const st = i ? q.b : q.a; const f = col[st]; const cx = x + W / 2; const w = SW[l][st]; const bw = Math.max(250, room(w) * (c.rtl ? 27 : 38) + 60);
    a += FIND[l][k][i].map((z, j) => say(c, x + 46, Y + 250 + j * 50, l === 'fr' ? z.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»') : z, W - 80, { size: 36, fill: DARK })).join('');
    a += `<g class="${P}-st">${rect(c, cx - bw / 2, Y + 346, bw, 84, '#F2F5F0', ` stroke="${f}" stroke-width="6"`)}${rect(c, cx - bw / 2 + 9, Y + 355, bw - 18, 66, 'none', ` stroke="${f}" stroke-width="2"`)}${mid(c, cx, Y + 405, w, bw - 20, { size: c.rtl ? 50 : 46, fill: f, weight: 800 })}</g>`; }); s += on(k, a, ` data-a="${q.a}" data-b="${q.b}"`); });
  // two ruled lines under each envelope
  XS.forEach((x) => { s += rect(c, x, 880, W, 340, PAGE2, ` stroke="${RULE}" stroke-width="2"`) + say(c, x + 28, 934, t.print, W - 50, { size: 36, weight: 600, fill: GOLD }) + line(`M${c.RX(x, W) + 20} 1048h${W - 40}`, RULE, 2) + say(c, x + 28, 1102, t.fix, W - 50, { size: 36, weight: 600, fill: GOLD }); });
  RV.forEach((k) => { const q = TAB[k]; s += on(k, XS.map((x, i) => { const n = i ? q.rb : q.ra; return say(c, x + 28, 1000, PRINT[l](k, n), W - 50, { size: 44, fill: n > 1 ? ROSE : TXT }) + say(c, x + 28, 1172, WHO[l][k][i], W - 50, { size: 44, fill: TXT }); }).join(''), ` data-ra="${q.ra}" data-rb="${q.rb}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a strip of twenty-four stamps ──────────────────────────────────────
export function bande(t, rtl, v0 = BA.def) {
  const c = ctx(rtl); const P = 'at5'; const css = [base(P)]; const KS = span(BA.min, BA.max); const on = maker(P, css, 'data-v', v0); const H = 1424; const W = 126; const HT = 164; const X0 = 96; const YR = (r) => 352 + r * 236;
  // the strip turns at the end of each row: rows one and three go forward, row two comes back
  const pos = (i) => { const r = Math.floor((i - 1) / 8); const k = (i - 1) % 8; return [X0 + (r === 1 ? 7 - k : k) * W, YR(r), r]; };
  let s = head(c, t, H, `<path id="${P}-s" d="${perf(W, HT, 9, 12, 3.8)}"/>${motifs(P, ['oiseau'])}`) + title(c, t);
  KS.forEach((n) => { s += on(n, num(c, 380, 268, n, { size: 96, anchor: 'end' }) + say(c, 408, 236, t.per(n), 660, { size: 42 }), ` data-n="${n}"`); });
  s += say(c, 408, 286, t.day, 700, { size: 36, weight: 600, fill: PALE });
  // the turns of the strip, behind the stamps
  const xe = X0 + 8 * W; const turn = (x, y, d) => `<path d="M${x} ${y + 40}h${d * 8}q${d * 46} 0 ${d * 46} 46v${236 - 4}q0 46 ${-d * 46} 46h${-d * 8}v-84q${d * 8} 0 ${d * 8}-10V${y + 134}q0-10 ${-d * 8}-10z" fill="#8FA097" stroke="${DARK}" stroke-width="3"/>`;
  s += art(c, turn(xe, YR(0), 1) + turn(X0, YR(1), -1));
  s += span(1, DAY).map((i) => { const [x, y] = pos(i); return use(`${P}-s`, c.RX(x, W), y, ` fill="#A9B8AE"`); }).join('');
  s += span(1, DAY).map((i) => { const [x, y] = pos(i); return rect(c, x + 11, y + 11, W - 22, HT - 22, 'none', ` stroke="#6E7F76" stroke-width="2" stroke-dasharray="5 5"`); }).join('');
  // with a next step: fresh paper, engraved swallow, postmark
  span(1, DAY).forEach((i) => { const L = KS.filter((n) => bandeOf(n).list.includes(i)); const [x, y] = pos(i); const X = c.X(x + W / 2); const ink = INKS[(i - 1) % 3];
    s += on(L, `<use href="#${P}-s" x="${r1(c.RX(x, W))}" y="${y}" fill="${PAPER}"/>` + rect(c, x + 11, y + 11, W - 22, HT - 22, 'none', ` stroke="${ink}" stroke-width="2.4"`) + motif(P, 'oiseau', X, y + 106, ink, 0.8) + `<g class="${P}-st" fill="none" stroke="${BRICK}" stroke-width="4"><circle cx="${r1(X)}" cy="${y + 106}" r="40"/><circle cx="${r1(X)}" cy="${y + 106}" r="31" stroke-width="2"/></g>`, ` data-note="${i}"`); });
  s += nums(c, 38, DARK, span(1, DAY).map((i) => { const [x, y] = pos(i); return [x + W / 2, y + 50, i]; }));
  // the pauses: an ochre line with a small foot, on the side where the strip goes on
  KS.forEach((n) => { s += on(n, art(c, bandeOf(n).stops.map((e) => { const [x, y, r] = pos(e); const X = r === 1 ? x : x + W; return `<path d="M${X} ${y - 18}v${HT + 36}" stroke="${PAGE}" stroke-width="14"/><path d="M${X} ${y - 18}v${HT + 36}M${X - 14} ${y - 18}h28" stroke="${GOLD}" stroke-width="7" stroke-linecap="round" fill="none"/>`; }).join('')), ` data-stops="${bandeOf(n).pauses}"`); });
  const y1 = 1082; s += plates(c, y1, t.box);
  KS.forEach((n) => { const q = bandeOf(n); s += on(n, big(c, 0, 3, y1, q.noted, GREEN) + big(c, 1, 3, y1, q.bare, q.bare ? BRICK : DARK) + big(c, 2, 3, y1, q.pauses), ` data-noted="${q.noted}" data-bare="${q.bare}" data-pauses="${q.pauses}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
export const albumControls = range('album', AL);
export const triControls = (locale) => { const q = of(locale, 'tri'); return { type: 'toggles', label: q.label, options: WY.map((value) => ({ value, label: q.options[value], on: !!WY_DEF[value] })), readout: q.say }; };
export const loupeControls = range('loupe', LO);
export const retourControls = (locale) => { const q = of(locale, 'retour'); return { type: 'choice', label: q.label, options: RV.map((value) => ({ value, label: q.options[value] })), default: RV_DEF, readout: q.say }; };
export const bandeControls = range('bande', BA);
