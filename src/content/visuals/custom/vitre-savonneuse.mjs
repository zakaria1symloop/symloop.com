// Bespoke animated figures for the 2027 post "Application femme de ménage" (the same person coming back to the same home every week).
// One world: a soapy window being cleaned. White-blue foam (overlapping bubbles) covers what is unknown or unanswered; a rubber squeegee
// with a brass handle has wiped clean bands, and what has to be read is seen through the clean glass: small doors, a bell, a bucket, a
// yellow cloth, sponges, drops. People are never drawn: only an apron on a hook (one colour, one pattern and one letter for each person),
// a pair of shoes, or a hand in a rubber glove.
//  coverArt():    the cover; the window stands beside the title, never behind it.
//  sonnette():    reader-driven choice (data-choice, rules): twelve doors, the apron of the person who came, three counts.
//  calendrier():  reader-driven choice (data-choice, meanings): twelve weeks, two days, what moves and what is covered over again.
//  duree():       reader-driven toggles (data-t-...: questions): sixteen small panes, wiped or not, and the best next question.
//  journee():     reader-driven range (data-v, minutes): eight requests of one day, the best series, four counts.
//  proteger():    reader-driven toggles (data-t-...: protections): two windows, seven worries each, two separate counts.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: a shape or a word goes with it. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity. Foam is drawn before the words, and
// no word is ever placed on foam.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, heures, SO, SO_DEF, SN, sonnette as sonnetteOf, CA, CA_DEF, CN, calendrier as calendrierOf, DU, DU_DEF, DN, MAL, MN, duree as dureeOf,
  JO, DEM, journee as journeeOf, PR, PR_DEF, PS, SOUCI, WN, proteger as protegerOf,
} from './vitre-savonneuse-strings.mjs';

export const STRINGS = DRAWN;

const GLASS = '#EDF8FC'; const INK = '#0E3B47'; const SOFT = '#3B5F6B'; const LEAF = '#22602F'; const RUST = '#9A3420'; const PAPER = GLASS;
const SOAP = '#8CC5DD'; const EDGE = '#6FA9C2'; const FRAME = '#FFFFFF'; const GREEN = '#4E9A51'; const GREEN2 = '#37753B'; const BRASS = '#D2A443'; const BRASS2 = '#9A7022'; const RUBBER = '#1F4B57'; const YEL = '#F6CB3C'; const YEL2 = '#D9A41C'; const BRICK = '#C4553B';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PAPER, ...q } = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PAPER, ...q } = { size: 40, weight: 800, fill: INK, ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const use = (id, x, y, k = 1) => `<use href="#${id}"${k === 1 ? ` x="${r1(x)}" y="${r1(y)}"` : ` transform="translate(${r1(x)} ${r1(y)}) scale(${k})"`}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st,svg .${P}-ro{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 100%}.${P}-ro{transform-box:fill-box;transform-origin:center}.${P}-mv{transform-box:fill-box;transform-origin:50% 0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: an apron is hung, a pane is wiped
const replay = (P, R, k, inner) => ['st', 'ro'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .5s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-st{0%{transform:scale(1.2,.6)}60%{transform:scale(.96,1.05)}100%{transform:none}}@keyframes ${P}-ro{0%{transform:translateX(-60px)}100%{transform:none}}@keyframes ${P}-nod{0%,60%,100%{transform:rotate(0)}68%{transform:rotate(16deg)}76%{transform:rotate(-13deg)}84%{transform:rotate(7deg)}92%{transform:rotate(-3deg)}}`;
const moves = (P, key, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${key} ${sec}s ease-in-out ${delay}s infinite"`;
const counts = (L, f) => [...new Set(L.map(f))];

// ── the soapy window ──────────────────────────────────────────────────────
const drops = (P) => `@keyframes ${P}-run{0%{transform:translateY(0);opacity:0}15%{opacity:1}80%{opacity:1}100%{transform:translateY(46px);opacity:0}}@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}`;
const defs = (P, extra = '') => `<defs><radialGradient id="${P}b" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#FFF"/><stop offset=".62" stop-color="#F4FAFD"/><stop offset="1" stop-color="#C9E2EE"/></radialGradient><linearGradient id="${P}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D88F"/><stop offset=".45" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASS2}"/></linearGradient><g id="${P}f" stroke="#A5CADB" stroke-width="1.4" fill="url(#${P}b)">${FOAM.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g id="${P}d"><path d="M0-13Q9 0 9 6A9 9 0 0 1-9 6Q-9 0 0-13Z" fill="#CBE8F4" stroke="#5F9DB8" stroke-width="1.6"/><path d="M-4 6A5 5 0 0 0 0 11" fill="none" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></g>${extra}</defs>`;
// one clump of foam, about 120 wide and 64 high, centred on 0 0
const FOAM = [[-44, 10, 20], [-20, 16, 22], [10, 18, 21], [38, 12, 20], [56, 2, 12], [-56, -4, 13], [-34, -14, 18], [-8, -14, 24], [22, -12, 20], [44, -14, 13], [-14, 4, 11], [16, 2, 9], [-2, -26, 10], [30, -28, 7], [-48, -20, 7]];
// a row of clumps; s changes the rhythm so that no two rows look the same
const suds = (P, x1, x2, y, k = 1, s = 1) => span(0, Math.max(0, Math.round((x2 - x1) / (78 * k)))).map((i, _, L) => use(`${P}f`, x1 + ((x2 - x1) * i) / Math.max(1, L.length - 1), y + Math.sin(i * 2.3 + s) * 9 * k, r1(k * (0.86 + 0.26 * Math.abs(Math.sin(i * 1.7 + s)))))).join('');
// a pane of clean glass in a white wooden frame
const pane = (x, y, w, h, r = 12) => box(x + 3, y + 6, w, h, '#2F6C85', r + 5, ' opacity=".25"') + box(x, y, w, h, FRAME, r + 5) + box(x + 9, y + 9, w - 18, h - 18, GLASS, r) + box(x + 9, y + 9, w - 18, h - 18, 'none', r, ' stroke="#BCD8E4" stroke-width="2"');
// the squeegee stands upright: the rubber blade is on the left of 0, the brass handle goes to the right
const squeegee = (P, h, len = 86) => box(-13, -h / 2, 9, h, RUBBER, 3) + box(-6, -h / 2 + 3, 16, h - 6, `url(#${P}h)`, 5) + shape(`M10-22L34-13V13L10 22Z`, BRASS2) + box(28, -13, len, 26, `url(#${P}h)`, 13) + line(`M44-4H${len + 8}`, '#FFF', 3, ' opacity=".6"');
const bucket = (P) => oval(0, 4, 62, 9, '#2F6C85', ' opacity=".22"') + line('M-50-84A50 58 0 0 1 50-84', '#7F9AA4', 5) + shape('M-54-86H54L42 0Q0 8-42 0Z', '#5F9DB8') + shape('M-54-86H-26L-22 3Q-34 3-42 0Z', '#FFF', ' opacity=".3"') + oval(0, -86, 54, 12, '#3E7C97') + use(`${P}f`, -4, -100, 0.86);
const cloth = (k = 1) => at(0, 0, k, shape('M-34-22Q-10-32 8-24T36-20Q30 0 36 22Q14 30-4 22T-36 24Q-28 2-34-22Z', YEL) + line('M-24-10Q0-18 24-10M-24 10Q-2 2 24 10', YEL2, 4));
const sponge = (on, k = 1) => at(0, 0, k, on ? box(-34, -20, 68, 44, YEL2, 10) + box(-34, -24, 68, 40, YEL, 10) + [[-18, -10, 4], [4, -14, 3], [18, -4, 5], [-6, 2, 4], [-22, 6, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${YEL2}"/>`).join('') : box(-34, -24, 68, 48, 'none', 10, ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="8 7"`));
// a tick keeps its usual direction in the mirrored Arabic drawing
let MIR = 1;
const tick = (x, y, k = 1, col = LEAF) => line(`M${r1(x - 14 * k * MIR)} ${r1(y + 1 * k)}L${r1(x - 4 * k * MIR)} ${r1(y + 12 * k)}L${r1(x + 15 * k * MIR)} ${r1(y - 12 * k)}`, col, 6.5 * k);
const door = (P, w, h) => box(-w / 2 - 8, -h - 10, w + 16, h + 10, FRAME, 6) + box(-w / 2 - 8, -h - 10, w + 16, h + 10, 'none', 6, ' stroke="#BCD8E4" stroke-width="2"') + box(-w / 2, -h, w, h, GREEN, 3) + box(-w * 0.32, -h * 0.88, w * 0.64, h * 0.34, '#CFE9F5', 3) + line(`M0 ${r1(-h * 0.88)}V${r1(-h * 0.54)}`, GREEN2, 4) + box(-w * 0.32, -h * 0.42, w * 0.64, h * 0.3, 'none', 3, ` stroke="${GREEN2}" stroke-width="4"`) + `<circle cx="${r1(w * 0.36)}" cy="${r1(-h * 0.47)}" r="${r1(w * 0.06)}" fill="${BRASS}"/>` + box(-w / 2 - 14, -4, w + 28, 9, '#A9BFC8', 3);
const bell = (P, k = 1) => at(0, 0, k, line('M0-30V-20', BRASS2, 5) + shape('M-22 14Q-16 8-16-6A16 16 0 0 1 16-6Q16 8 22 14Z', `url(#${P}h)`) + `<circle cy="19" r="5.5" fill="${BRASS2}"/>`);
const shoes = (k = 1) => at(0, 0, k, [-34, 34].map((x) => at(x, 0, 1, shape('M-20-62Q0-74 18-62L22-14Q24 6 0 6T-22-14Z', '#33606E') + shape('M-13-58Q0-64 12-58L13-40H-14Z', '#CFE9F5') + line('M-13-30H13M-12-21H12', '#FFF', 3))).join(''));
// an apron on its hook: one colour, one pattern for each person; the letter is written apart, on the pocket
const APRON = { A: '#2C7D91', B: '#4E9A51', C: '#D9822B', D: '#C8A21F', E: '#8A4F7D' };
const APD = 'M-28-58H28L34-14Q50-6 52 10V66Q0 78-52 66V10Q-50-6-34-14Z';
const PAT = { A: '', B: line('M-34-10V68M-12-58V72M12-58V72M34-10V68', '#D7EED6', 9), C: [[-14, -40], [14, -40], [0, -20], [-36, 6], [36, 6], [-38, 48], [38, 48], [-18, 62], [18, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#FFF3DF"/>`).join(''), D: line('M-30-38H30M-34-14H34M-51 14H51M-51 42H51M-34-14V68M-12-58V72M12-58V72M34-14V68', '#FFF6CF', 5), E: line('M-29-44L-15-32L0-44L15-32L29-44M-34-18L-17-6L0-18L17-6L34-18M-50 16L-38 26M50 16L38 26M-50 50L-32 60L-16 52L0 62L16 52L32 60L50 50', '#F0D9EA', 6) };
const apron = (k, s = 1) => at(0, 0, s, line('M-26-58Q-20-92 0-92T26-58', APRON[k], 6) + shape(APD, APRON[k]) + PAT[k] + box(-25, 4, 50, 46, '#FFFFFF', 7) + line('M-8-92Q0-104 8-92', BRASS2, 5));
const ghost = (s = 1) => at(0, 0, s, line('M-26-58Q-20-92 0-92T26-58' + APD, BRICK, 5, ' stroke-dasharray="10 9"') + line('M-8-92Q0-104 8-92', BRASS2, 5));
const speech = (k = 1) => at(0, 0, k, shape('M-26-22H26Q34-22 34-14V10Q34 18 26 18H2L-14 34V18H-26Q-34 18-34 10V-14Q-34-22-26-22Z', '#FFFFFF') + line('M-26-22H26Q34-22 34-14V10Q34 18 26 18H2L-14 34V18H-26Q-34 18-34 10V-14Q-34-22-26-22Z', RUST, 4) + line('M-20-10H20M-20 5H10', RUST, 5));
// a small pane that is either wiped and ticked, or still under foam
const okPane = () => box(-29, -29, 58, 58, FRAME, 9) + box(-29, -29, 58, 58, 'none', 9, ' stroke="#7FB2C8" stroke-width="3"') + box(-22, -22, 44, 44, '#CDEBD0', 5) + tick(0, 0, 0.9);
const noPane = (P) => box(-29, -29, 58, 58, FRAME, 9) + box(-29, -29, 58, 58, 'none', 9, ' stroke="#7FB2C8" stroke-width="3"') + box(-22, -22, 44, 44, SOAP, 5) + use(`${P}f`, 1, 2, 0.5);

// ── the page around the picture ───────────────────────────────────────────
const FR = 14;
const sheet = (P, H, t, extra) => open(H, t.title, t.alt) + defs(P, extra) + box(0, 0, 1200, H, '#D8E9F0') + box(FR, FR, 1200 - 2 * FR, H - 2 * FR, SOAP, 26) + box(FR, FR, 1200 - 2 * FR, H - 2 * FR, 'none', 26, ' stroke="#FFF" stroke-width="10"');
// foam that stays along the edges and in the gaps, drawn before the panes
const lather = (P, H, ys) => suds(P, 60, 1140, H - 40, 1.1, 3) + ys.map((y, i) => suds(P, 44, 1156, y, 0.9, i + 1)).join('') + [[30, 0.27], [1172, 0.4], [28, 0.62], [1174, 0.8]].map(([x, f], i) => use(`${P}f`, x, H * f, 0.7 + (i % 2) * 0.2)).join('');
// the title is read on a band that the squeegee has just wiped
const title = (c, P, t, size) => art(c, suds(P, 60, 1130, 44, 1.15, 2) + suds(P, 60, 1130, 182, 1.15, 5) + box(34, 44, 1040, 140, GLASS, 12) + at(1086, 114, 1, `<g class="${P}-ro">${squeegee(P, 168, 74)}</g>`) + `<g${moves(P, 'run', 4)}>${use(`${P}d`, 1070, 196, 0.8)}</g>`) + mid(c, 560, 104, t.title, 960, { size: size || (c.rtl ? 54 : 50), weight: 800 }) + mid(c, 560, 158, t.header, 1000, { size: 34, weight: 600, fill: SOFT });
// a heading or a note on its own wiped strip, as wide as its words
const strip = (c, y, str, o = {}) => { const { size = 38, fill = INK, weight = 700, x = 600 } = o; const w = Math.min(1120, room(str) * size * (c.rtl ? 0.47 : 0.54) + 60); return art(c, box(x - w / 2, y - size - 8, w, size + 30, GLASS, 14) + box(x - w / 2, y - size - 8, w, size + 30, 'none', 14, ' stroke="#FFF" stroke-width="4"')) + mid(c, x, y, str, w, { size, fill, weight }); };
const foot = (c, H, note) => strip(c, H - 52, note, { size: 34, weight: 600, fill: SOFT });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${drops(P)}${calm(P)}</style></svg>`;
const tile = (c, x, y, w, h, label, size = 34) => art(c, pane(x, y, w, h)) + mid(c, x + w / 2, y + 56, label, w - 30, { size, fill: SOFT });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs0'; const H = 670; const X = 696;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, GLASS);
  // the window has its own side of the page; nothing is drawn behind the title
  let p = `<defs><clipPath id="${P}k">${box(X + 16, 46, 456, 562, '#000', 10)}</clipPath></defs>` + box(X + 6, 44, 488, 594, '#2F6C85', 20, ' opacity=".25"') + box(X, 34, 488, 590, FRAME, 18) + box(X, 34, 488, 590, 'none', 18, ' stroke="#BCD8E4" stroke-width="3"') + `<g clip-path="url(#${P}k)">` + box(X, 34, 488, 590, SOAP);
  p += [70, 128, 190, 252, 314, 376, 438, 500, 560, 612].map((y, i) => suds(P, X + 4, X + 486, y, 1.25, i + 2)).join('');
  // the wiped part: a wide band where the door, the bell and the apron are seen
  p += shape(`M${X + 34} 190Q${X + 40} 92 ${X + 130} 88H${X + 398}Q${X + 440} 92 ${X + 440} 150V640H${X + 34}Z`, '#DDF1F9') + shape(`M${X + 34} 560H${X + 440}V640H${X + 34}Z`, '#B9D6B4') + line(`M${X + 34} 200Q${X + 40} 92 ${X + 130} 88H${X + 398}Q${X + 440} 92 ${X + 440} 160V640M${X + 34} 200V640`, '#FFF', 7, ' opacity=".9"');
  p += at(X + 140, 566, 1, door(P, 142, 300)) + at(X + 252, 262, 1.25, `<g${moves(P, 'nod', 3)}>${bell(P)}</g>`) + at(X + 338, 348, 1.45, apron('A')) + at(X + 382, 600, 0.86, bucket(P)) + at(X + 262, 578, 1.05, cloth(1)) + '</g>';
  p += at(X + 146, 122, 1, `<g transform="rotate(90)">${squeegee(P, 176, 74)}</g>`);
  s += art(c, p) + num(c, X + 338, 400, 'A', { size: 50, anchor: 'middle', on: '#FFFFFF' });
  s += say(c, 48, 98, t.eyebrow, 660, { size: 33, fill: SOFT });
  t.title.forEach((l, i) => { s += say(c, 44, (rtl ? 206 : 206) + i * (rtl ? 112 : 100), l, 640, { size: t.titleSize, weight: 800 }); });
  s += say(c, 48, 516, t.subtitle[0], 640, { size: 38 }) + say(c, 48, 568, t.subtitle[1], 670, { size: 38, fill: RUST }) + say(c, 48, 630, 'symloop.com', 300, { size: 32, fill: SOFT });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 0}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. twelve Mondays, twelve doors ───────────────────────────────────────
export function sonnette(t, rtl, k0 = SO_DEF) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const y0 = 322; const TW = 268; const TH = 292; const yK = y0 + 3 * (TH + 16); const y1 = yK + 98; const H = y1 + 206 + 110; const X = (i) => 40 + (i % 4) * 284; const Y = (i) => y0 + Math.floor(i / 4) * (TH + 16);
  let s = sheet(P, H, t) + art(c, lather(P, H, [262, 626, 934, 1244, y1 + 180])) + title(c, P, t);
  SO.forEach((k) => { s += on(k, strip(c, 280, SN[l][k], { size: 40 }), ` data-regle="${k}"`); });
  span(0, 11).forEach((i) => { const x = X(i); const y = Y(i); const R = (k) => sonnetteOf(k).L[i]; s += art(c, pane(x, y, TW, TH) + at(x + 76, y + 206, 1, door(P, 78, 160)) + at(x + 142, y + 62, 0.62, bell(P)));
    counts(SO, (k) => R(k).who + R(k).present).forEach((v) => { const L = SO.filter((k) => R(k).who + R(k).present === v); const w = v[0]; const two = v[1];
      s += on(L, w ? art(c, `<g class="${P}-st">${two ? at(x + 220, y + 138, 0.76, apron(two)) : ''}${at(x + (two ? 158 : 196), y + (two ? 116 : 126), two ? 0.78 : 1, apron(w))}</g>`) + num(c, x + (two ? 158 : 196), y + (two ? 149 : 166), w, { size: two ? 32 : 40, anchor: 'middle', on: '#FFFFFF' }) + (two ? num(c, x + 220, y + 170, two, { size: 32, anchor: 'middle', on: '#FFFFFF' }) : '')
        : art(c, at(x + 76, y + 106, 1.02, use(`${P}f`, 0, 0)) + use(`${P}f`, x + 72, y + 154, 0.94) + use(`${P}f`, x + 80, y + 62, 0.8) + at(x + 196, y + 108, 0.8, ghost())) + mid(c, x + 182, y + 210, t.vide, 160, { size: 33, fill: RUST }), ` data-porte="${w ? v : '-'}"`); });
    s += say(c, x + 26, y + 266, `${t.jour} ${i + 1}`, 190, { size: 34 });
    const E = SO.filter((k) => R(k).explique); s += on(E, art(c, `<g class="${P}-st">${at(x + 226, y + 254, 0.72, speech())}</g>`), ` data-explique="${i + 1}"`); });
  const KX = { fr: [120, 520, 820], en: [120, 480, 838], ar: [160, 540, 860] }[l];
  s += art(c, pane(40, yK, 1120, 84) + at(KX[0] - 38, yK + 40, 0.72, speech()) + at(KX[1] - 34, yK + 46, 0.36, apron('A')) + at(KX[2] - 34, yK + 46, 0.36, apron('B'))); t.key.forEach((w, i) => { s += say(c, KX[i], yK + 54, w, 330, { size: 34 }); });
  [['personnes', INK], ['visites', LEAF], ['explications', RUST]].forEach(([k, col], i) => { const x = 40 + i * 380; s += tile(c, x, y1, 360, 206, t.box[i]); counts(SO, (z) => sonnetteOf(z)[k]).forEach((n) => { s += on(SO.filter((z) => sonnetteOf(z)[k] === n), num(c, x + 180, y1 + (i === 1 ? 130 : 146), n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); if (i === 1) s += mid(c, x + 180, y1 + 178, t.sur, 300, { size: 34, fill: SOFT }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. one sentence, three meanings ───────────────────────────────────────
export function calendrier(t, rtl, k0 = CA_DEF) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const yG = 322; const yL = yG + 104; const yM = yL + 176; const HG = 516; const yK = yG + HG + 18; const y1 = yK + 158; const y2 = y1 + 2 * 172; const H = y2 + 158 + 112; const X = (w) => 232 + (w - 1) * 77.4;
  const sym = `<g id="${P}c">${box(-33, -58, 66, 116, FRAME, 9)}${box(-33, -58, 66, 116, 'none', 9, ' stroke="#9CC4D5" stroke-width="2.5"')}${box(-26, -51, 52, 102, '#D9EFF8', 5)}</g>`;
  let s = sheet(P, H, t, sym) + art(c, lather(P, H, [262, yK - 10, y1 - 12, y1 + 164, y2 - 12])) + title(c, P, t);
  CA.forEach((k) => { s += on(k, strip(c, 280, CN[l][k], { size: 40 }), ` data-sens="${k}"`); });
  s += art(c, pane(40, yG, 1120, HG) + line(`M196 ${yG + 82}H1120`, '#BCD8E4', 3)) + say(c, 66, yG + 60, t.sem, 130, { size: 33, fill: SOFT, weight: 600 }) + say(c, 66, yL + 66, t.jours[0], 126, { size: 33 }) + say(c, 66, yM + 66, t.jours[1], 140, { size: 33 });
  const S = (k, w) => calendrierOf(k).L[w - 1];
  span(1, 12).forEach((w) => { const x = X(w); s += num(c, x, yG + 60, w, { size: 34, anchor: 'middle' }) + art(c, line(`M${r1(x - 30)} ${yL}H${r1(x + 30)}V${yL + 108}H${r1(x - 30)}ZM${r1(x - 30)} ${yM}H${r1(x + 30)}V${yM + 108}H${r1(x - 30)}Z`, '#8FB6C6', 2.4, ' stroke-dasharray="7 7"'));
    const mark = (y) => (w < 5 ? tick(x, y, 1.05) : at(x, y, 0.62, cloth()));
    s += on(CA.filter((k) => !S(k, w).mer), art(c, use(`${P}c`, x, yL + 54) + `<g class="${P}-st">${mark(yL + 54)}</g>`), ` data-lundi="${w}"`);
    // a past visit that is rewritten: foam comes back over the glass that was clean
    s += on(CA.filter((k) => S(k, w).reecrite), art(c, `${box(x - 30, yL, 60, 108, SOAP, 6)}<g class="${P}-st">${use(`${P}f`, x, yL + 26, 0.56)}${use(`${P}f`, x, yL + 58, 0.6)}${use(`${P}f`, x, yL + 88, 0.52)}</g>`), ` data-efface="${w}"`);
    s += on(CA.filter((k) => S(k, w).mer), art(c, use(`${P}c`, x, yM + 54) + `<g class="${P}-ro">${S('tout', w).manque ? at(x, yM + 62, 0.44, ghost()) : at(x, yM + 54, 0.62, cloth())}</g>`), ` data-mercredi="${w}${S('tout', w).manque ? 'x' : ''}"`); });
  // the request of week 5, under the two rows
  s += art(c, line(`M${X(5)} ${yM + 160}V${yM + 128}M${X(5) - 13} ${yM + 140}L${X(5)} ${yM + 126}L${X(5) + 13} ${yM + 140}`, INK, 6)) + mid(c, X(5), yM + 200, t.demande, 240, { size: 34 });
  const KX = [[150, 0], [690, 0], [150, 1], [690, 1]]; s += art(c, pane(40, yK, 1120, 142) + tick(108, yK + 42, 1.1) + at(648, yK + 44, 0.62, cloth()) + at(108, yK + 104, 0.32, ghost()) + use(`${P}f`, 648, yK + 98, 0.5)); t.key.forEach((w, i) => { s += say(c, KX[i][0], yK + 56 + KX[i][1] * 54, w, 460, { size: 34 }); });
  ['deplacees', 'reecrites', 'manques', 'messages'].forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = y1 + Math.floor(i / 2) * 172; s += tile(c, x, y, 550, 156, t.box[i]); counts(CA, (z) => calendrierOf(z)[k]).forEach((n) => { s += on(CA.filter((z) => calendrierOf(z)[k] === n), num(c, x + 275, y + 130, n, { size: 72, anchor: 'middle', fill: i === 1 && n ? RUST : i === 0 ? LEAF : INK }), ` data-b${i}="${n}"`); }); });
  s += art(c, pane(40, y2, 1120, 144)) + mid(c, 600, y2 + 54, t.tech, 1000, { size: 34, fill: SOFT }); CA.forEach((k) => { s += on(k, t.code[k] ? num(c, 600, y2 + 108, t.code[k], { size: 42, anchor: 'middle' }) : mid(c, 600, y2 + 108, t.jamais, 1060, { size: 40, fill: RUST }), ` data-code="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. six sponges, sixteen panes ─────────────────────────────────────────
export function duree(t, rtl, s0 = DU_DEF) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs3'; const css = [base(P)]; const Q = states(DU).map((q) => ({ q, r: dureeOf(q) })); const on = toggler(P, css, s0, DU); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 222; const yW = y0 + 3 * 104 + 66; const yP = yW + 34; const RH = 76; const yK = yP + 8 * RH + 46; const y1 = yK + 96; const y2 = y1 + 222; const H = y2 + 186 + 112;
  const sym = `<g id="${P}o">${okPane()}</g><g id="${P}n">${noPane(P)}</g>`;
  let s = sheet(P, H, t, sym) + art(c, lather(P, H, [y0 + 96, y0 + 200, yW - 14, yK - 10, y1 - 10, y2 - 12])) + title(c, P, t);
  DU.forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = y0 + Math.floor(i / 2) * 104; s += art(c, pane(x, y, 550, 92)) + say(c, x + 122, y + 58, DN[l][k], 440, { size: 34 }) + on(when((z) => z.q[k]), art(c, `<g class="${P}-st">${at(x + 66, y + 47, 0.94, sponge(true))}${tick(x + 66, y + 44, 1.05, INK)}</g>`), ` data-on="${k}"`) + on(when((z) => !z.q[k]), art(c, at(x + 66, y + 47, 0.94, sponge(false))), ` data-off="${k}"`); });
  s += strip(c, yW + 4, t.who) + art(c, pane(40, yP, 1120, 8 * RH + 34) + line(`M600 ${yP + 26}V${yP + 8 * RH + 10}`, '#BCD8E4', 3));
  MAL.forEach((m, i) => { const x = i > 7 ? 612 : 58; const y = yP + 17 + (i % 8) * RH; const ok = when((z) => m.q && z.q[m.q]); s += say(c, x + 92, y + 49, MN[l][m.k], 490, { size: 34 }); if (m.q) s += on(ok, art(c, `<g class="${P}-st">${use(`${P}o`, x + 44, y + 38)}</g>`), ` data-evite="${m.k}"`) + on(when((z) => !z.q[m.q]), art(c, use(`${P}n`, x + 44, y + 38)), ` data-reste="${m.k}"`); else s += art(c, use(`${P}n`, x + 44, y + 38)); });
  const KX = { fr: [350, 640], en: [350, 640], ar: [340, 660] }[l]; s += art(c, pane(KX[0] - 90, yK, { fr: 670, en: 640, ar: 635 }[l], 84) + use(`${P}o`, KX[0] - 40, yK + 42, 0.86) + use(`${P}n`, KX[1] - 40, yK + 42, 0.86)) + t.key.map((w, i) => say(c, KX[i], yK + 54, w, 290, { size: 34 })).join('');
  [['evites', LEAF], ['on', INK]].forEach(([k, col], i) => { const x = 40 + i * 570; const f = (r) => (k === 'on' ? r.on.length : r[k]); s += tile(c, x, y1, 550, 206, t.box[i]) + mid(c, x + 275, y1 + 178, t.sur[i], 300, { size: 34, fill: SOFT }); counts(Q, (z) => f(z.r)).forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, x + 275, y1 + 130, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += art(c, pane(40, y2, 1120, 186));
  s += on(when((z) => z.r.max), mid(c, 600, y2 + 54, t.best, 1040, { size: 34, fill: SOFT }), ' data-suite="1"') + on(when((z) => !z.r.max), mid(c, 600, y2 + 54, t.finT, 1040, { size: 34, fill: SOFT }), ' data-suite="0"');
  counts(Q, (z) => z.r.best.length ? `${z.r.best.join('+')}:${z.r.max}` : '').forEach((v) => { const L = when((z) => (z.r.best.length ? `${z.r.best.join('+')}:${z.r.max}` : '') === v); if (!v) { s += on(L, mid(c, 600, y2 + 106, t.fin[0], 1060, { size: 38 }) + mid(c, 600, y2 + 154, t.fin[1], 1060, { size: 38 }), ' data-fin="1"'); return; } const [ks, n] = v.split(':'); const W = ks.split('+').map((k) => DN[l][k]); const one = W.length === 1; s += on(L, (one ? mid(c, 520, y2 + 132, W[0], 760, { size: 42, weight: 800 }) : mid(c, 520, y2 + 108, W[0], 800, { size: 38, weight: 800 }) + mid(c, 520, y2 + 154, `${t.ou} ${W[1][0].toLowerCase()}${W[1].slice(1)}`, 800, { size: 38, weight: 800 })) + num(c, 1040, y2 + 140, t.plus(n), { size: 64, anchor: 'middle', fill: LEAF }), ` data-best="${ks}:${n}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. eight requests, one day ────────────────────────────────────────────
export function journee(t, rtl, v0 = JO.def) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs4'; const css = [base(P)]; const KS = span(JO.min, JO.max, JO.step); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const yT = 222; const yG = yT + 190; const y0 = yG + 86; const RH = 84; const HG = 86 + 8 * RH + 30; const yK = yG + HG + 16; const y1 = yK + 98; const H = y1 + 2 * 172 + 104; const X = (m) => 384 + ((m - 480) / 600) * 736; const hh = (m) => `${m / 60}`.replace(/^(\d+)\.5$/, '$1:30').replace(/^(\d+)$/, '$1:00');
  let s = sheet(P, H, t) + art(c, lather(P, H, [yT + 176, yK - 8, y1 - 10, y1 + 164])) + title(c, P, t) + art(c, pane(40, yT, 1120, 174) + at(140, yT + 158, 0.72, door(P, 100, 176)) + at(1060, yT + 158, 0.72, door(P, 100, 176)) + line(`M206 ${yT + 142}H994`, BRASS2, 5, ' stroke-dasharray="2 16"'));
  KS.forEach((m) => { const q = journeeOf(m); s += on(m, num(c, 420, yT + 114, m, { size: 88, anchor: 'middle', fill: RUST }) + say(c, 492, yT + 70, m <= 10 && t.maxF ? t.maxF : t.max, 500, { size: 34 }) + say(c, 492, yT + 118, t.dispo(q.liaisons, q.sur), 500, { size: 34, fill: SOFT, weight: 600 }), ` data-n="${m}:${q.liaisons}"`); });
  s += art(c, pane(40, yG, 1120, HG) + line(span(480, 1080, 120).map((m) => `M${r1(X(m))} ${yG + 74}V${yG + HG - 28}`).join(''), '#C6DFEA', 3)); span(480, 1080, 120).forEach((m) => { s += num(c, X(m), yG + 60, m / 60, { size: 34, anchor: 'middle', fill: SOFT }); }); s += say(c, 66, yG + 60, t.quartier, 320, { size: 33, fill: SOFT, weight: 600 });
  // the trips: from the end of a visit to the start of the next one, behind the bars
  const legs = new Map(); KS.forEach((m) => journeeOf(m).legs.forEach((g) => { const k = `${g.de}-${g.a}`; legs.set(k, [...(legs.get(k) || []), m]); }));
  const yB = (i) => y0 + i * RH + 8; legs.forEach((L, k) => { const [a, b] = k.split('-').map(Number); const xa = X(DEM[a].f) - 9; const xb = X(DEM[b].s) + 9; const ya = yB(a) + 33; const yb = yB(b) + 33; s += on(L, art(c, line(`M${r1(xa)} ${ya}V${r1((ya + yb) / 2)}H${r1(xb)}V${yb}`, BRASS2, 8) + line(`M${r1(xa)} ${ya}V${r1((ya + yb) / 2)}H${r1(xb)}V${yb}`, '#F3D88F', 3)), ` data-leg="${k}"`); });
  DEM.forEach((d) => { const y = yB(d.i); const x = X(d.s); const w = X(d.f) - x; const has = KS.filter((m) => journeeOf(m).S.includes(d.i)); const bar = box(x, y, w, 66, FRAME, 9) + box(x, y, w, 66, 'none', 9, ' stroke="#7FB2C8" stroke-width="3"');
    s += num(c, 92, y + 45, d.q, { size: 38, anchor: 'middle' }) + num(c, 246, y + 45, `${hh(d.s)}–${hh(d.f)}`, { size: 34, anchor: 'middle', weight: 700 });
    s += on(has, art(c, `<g class="${P}-ro">${bar}${box(x + 24, y + 8, w - 48, 50, '#CDEBD0', 4)}${box(x + 6, y + 7, 15, 52, GREEN, 3)}${box(x + w - 21, y + 7, 15, 52, GREEN, 3)}${tick(x + w / 2, y + 33, 1.1)}</g>`), ` data-garde="${d.i}"`);
    s += on(KS.filter((m) => !has.includes(m)), art(c, bar + box(x + 7, y + 7, w - 14, 52, SOAP, 5) + span(0, Math.round((w - 60) / 52)).map((i, _, A) => use(`${P}f`, x + 34 + ((w - 68) * i) / Math.max(1, A.length - 1), y + 34, 0.52)).join('')), ` data-non="${d.i}"`); });
  const KX = { fr: [380, 740], en: [400, 720], ar: [390, 740] }[l]; s += art(c, pane(KX[0] - 130, yK, { fr: 720, en: 620, ar: 670 }[l], 84) + box(KX[0] - 98, yK + 20, 74, 46, '#CDEBD0', 7, ' stroke="#7FB2C8" stroke-width="3"') + tick(KX[0] - 61, yK + 43, 0.8) + box(KX[1] - 92, yK + 20, 74, 46, SOAP, 7, ' stroke="#7FB2C8" stroke-width="3"') + use(`${P}f`, KX[1] - 55, yK + 43, 0.5)) + t.key.map((w, i) => say(c, KX[i], yK + 54, w, 300, { size: 34 })).join('');
  ['visites', 'travail', 'trajets', 'attente'].forEach((k, i) => { const x = 40 + (i % 2) * 570; const y = y1 + Math.floor(i / 2) * 172; s += tile(c, x, y, 550, 156, t.box[i]); counts(KS, (m) => journeeOf(m)[k]).forEach((n) => { s += on(KS.filter((m) => journeeOf(m)[k] === n), num(c, x + 275, y + 130, i === 1 ? heures(l, n) : n, { size: 72, anchor: 'middle', fill: [INK, LEAF, RUST, INK][i] }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. two windows, seven worries each ────────────────────────────────────
export function proteger(t, rtl, s0 = PR_DEF) {
  MIR = rtl ? -1 : 1; const c = ctx(rtl); const P = 'vs5'; const css = [base(P)]; const Q = states(PR).map((q) => ({ q, r: protegerOf(q) })); const on = toggler(P, css, s0, PR); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const y0 = 222; const yW = y0 + 4 * 98 + 14; const RH = 108; const HW = 250 + 7 * RH + 16; const yK = yW + HW + 16; const H = yK + 84 + 116;
  const sym = `<g id="${P}o">${okPane()}</g><g id="${P}n">${noPane(P)}</g>`;
  let s = sheet(P, H, t, sym) + art(c, lather(P, H, [y0 + 90, y0 + 190, y0 + 288, y0 + 340, y0 + 384, yK - 8])) + title(c, P, t);
  PR.forEach((k, i) => { const x = i === 6 ? 325 : 40 + (i % 2) * 570; const y = y0 + Math.floor(i / 2) * 98; const plate = (z) => box(x + 26, y + 23, 72, 42, z ? `url(#${P}h)` : '#FFFFFF', 8) + box(x + 26, y + 23, 72, 42, 'none', 8, z ? ` stroke="${BRASS2}" stroke-width="3"` : ` stroke="${SOFT}" stroke-width="3" stroke-dasharray="8 7"`); s += art(c, pane(x, y, 550, 88)) + say(c, x + 120, y + 56, PS[l][k], 410, { size: 34 }) + on(when((z) => z.q[k]), art(c, `<g class="${P}-st">${plate(true)}${tick(x + 62, y + 44, 0.95, INK)}</g>`), ` data-on="${k}"`) + on(when((z) => !z.q[k]), art(c, plate(false)), ` data-off="${k}"`); });
  ['client', 'agent'].forEach((z, j) => { const x = 40 + j * 570; s += art(c, pane(x, yW, 550, HW) + at(x + 90, yW + 214, 1, j ? shoes(1.05) : door(P, 92, 164)) + line(`M${x + 30} ${yW + 236}H${x + 520}`, '#BCD8E4', 3)) + mid(c, x + 340, yW + 66, t.cote[j], 350, { size: 36, weight: 800 }) + mid(c, x + 340, yW + 200, t.sur, 300, { size: 34, fill: SOFT });
    counts(Q, (q) => q.r[z]).forEach((n) => { s += on(when((q) => q.r[z] === n), num(c, x + 340, yW + 152, n, { size: 84, anchor: 'middle', fill: n ? LEAF : RUST }), ` data-b${j}="${n}"`); });
    SOUCI[z].forEach(([k, A], i) => { const y = yW + 246 + i * RH; WN[l][k].forEach((w, n) => { s += say(c, x + 104, y + 46 + n * 42, w, 440, { size: 34, weight: 600 }); }); const ok = when((q) => A.some((a) => q.q[a])); if (A.length) s += on(ok, art(c, `<g class="${P}-st">${use(`${P}o`, x + 56, y + 54)}</g>`), ` data-rep${j}="${k}"`) + on(when((q) => !A.some((a) => q.q[a])), art(c, use(`${P}n`, x + 56, y + 54)), ` data-sans${j}="${k}"`); else s += art(c, use(`${P}n`, x + 56, y + 54)); }); });
  const KX = { fr: [380, 740], en: [390, 740], ar: [420, 720] }[l]; s += art(c, pane(KX[0] - 100, yK, { fr: 700, en: 645, ar: 560 }[l], 84) + use(`${P}o`, KX[0] - 42, yK + 42, 0.86) + use(`${P}n`, KX[1] - 42, yK + 42, 0.86)) + t.key.map((w, i) => say(c, KX[i], yK + 54, w, 290, { size: 34 })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const sonnetteControls = choice('sonnette', SO, SO_DEF);
export const calendrierControls = choice('calendrier', CA, CA_DEF);
export const dureeControls = toggles('duree', DU, DU_DEF);
export const journeeControls = range('journee', JO);
export const protegerControls = toggles('proteger', PR, PR_DEF);
