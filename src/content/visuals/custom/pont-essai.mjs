// Bespoke animated figures for the 2027 post "Cahier de recette informatique" (the buyer's own acceptance test of an application).
// One world: the bridge on trial, on the morning before it opens. A flat gouache landscape with visible brush edges: a deep gorge of
// limestone, ochre and rose rock, a teal sky, swifts, a thin river, two pale towers, main cables drawn as true parabolas, evenly spaced
// hangers, a white deck, small loaded lorries, a red-and-white staff, a dial gauge, orange cones, a ribbon at the far end. No face, no
// clipboard, no insect, no shield, and no real bridge. A lorry is a line of the test, the bend is what its load reveals, an orange flag
// is a remark, the ribbon is the acceptance.
//  coverArt():   the cover; the painting sits beside the title, never behind it.
//  familles():   reader-driven toggles (data-t-...: families): six lorries, thirty-six marks, two counts, the best next lorry.
//  mots():       reader-driven choice (data-choice, wording): one lorry, the line as written, ten people, five answers.
//  reponses():   reader-driven choice (data-choice, answer): cars, ribbon and cones, twenty-seven flags, six counts.
//  rejeu():      reader-driven range (data-v, lines replayed): a line of small lorries, seven things that moved, three counts.
//  appareils():  reader-driven toggles (data-t-...: devices): seven lorries, forty users in ten situations, two counts, the next device.
// The deck really bends: a beam on two supports, one load after another (see bend), multiplied so that it can be seen. Each state sets
// fifteen custom properties (--n1 to --n15), and every piece of the bridge follows them. A state never relies on colour alone: a word, a
// sign or a shape goes with it. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps its written opacity and place. Decoration is always drawn before the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, bend, FA, FA_DEF, FS, DEFAUTS, familles as famillesOf, MOTS, MO_DEF, mots as motsOf, REM, GR, REP, REP_DEF, reponse,
  LI, BOUGE, BN, rejeu as rejeuOf, AP, AP_DEF, AN, SITU, SI, appareils as appareilsOf,
} from './pont-essai-strings.mjs';

export const STRINGS = DRAWN;

const NIGHT = '#0F3F49'; const SKY = '#175561'; const SKY2 = '#2A717A'; const SKY3 = '#5F9C98'; const DAWN = '#F0C39A'; const DAWN2 = '#E9A583';
const ROSE = '#C97B68'; const ROSED = '#A65A50'; const OCHRE = '#D29A4C'; const OCHRED = '#A66C2C'; const STONE = '#F3EADA'; const STONED = '#CDBB9B'; const STONEX = '#8D7C62';
const INK = '#1C2B2E'; const SOFT = '#4D5A58'; const FLAG = '#F2622B'; const FLAGD = '#B53A12'; const LEAF = '#23664A'; const RIVER = '#A9D8D4'; const CREAM = '#FFF9EC'; const RED = '#C8321E';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const r4 = (n) => Math.round(n * 1e4) / 1e4;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f,svg .${P}-b{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-b{transition:transform .7s cubic-bezier(.3,1.7,.5,1)}.${P}-st{transform-box:fill-box;transform-origin:0 100%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a lorry rolls on, a flag is raised
const replay = (P, R, k, inner) => ['st', 'ro'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .6s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-st{0%{transform:scaleY(.2);opacity:.2}70%{transform:scaleY(1.12)}100%{transform:none;opacity:1}}@keyframes ${P}-ro{0%{transform:translateX(-90px);opacity:0}100%{transform:none;opacity:1}}@keyframes ${P}-fly{0%,100%{transform:translate(0,0)}50%{transform:translate(46px,-16px)}}@keyframes ${P}-wave{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}@keyframes ${P}-run{0%{transform:translateX(-24px)}100%{transform:translateX(24px)}}`;
const moves = (P, key, sec, delay = 0) => ` class="${P}-mv" style="animation:${P}-${key} ${sec}s ease-in-out ${delay}s infinite${key === 'run' ? ' alternate' : ''}"`;

// ── gouache ───────────────────────────────────────────────────────────────
// a small seeded generator: the same brush marks at every build
const brush = (seed) => { let a = seed; return () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }; };
// a painted edge from x0 to x1 around the heights given, with the small steps of a flat brush
const edge = (R, x0, x1, ys, amp, n) => span(0, n).map((i) => { const u = i / n; const f = u * (ys.length - 1); const k = Math.min(ys.length - 2, Math.floor(f)); const y = ys[k] + (ys[k + 1] - ys[k]) * (f - k); return `${Math.round(x0 + (x1 - x0) * u)} ${Math.round(y + (R() - 0.5) * 2 * amp)}`; }).join('L');
const band = (R, x0, x1, ys, bottom, amp, n, fill) => shape(`M${edge(R, x0, x1, ys, amp, n)}L${x1} ${bottom}L${x0} ${bottom}Z`, fill);
// dry strokes laid in a region: short, flat, almost horizontal
const strokes = (R, x, y, w, h, n, col, sw, op, len = 90) => line(span(1, n).map(() => { const px = x + R() * w; const py = y + R() * h; const l = len * (0.4 + R()); return `M${Math.round(px)} ${Math.round(py)}q${Math.round(l / 2)} ${Math.round((R() - 0.5) * 7)} ${Math.round(l)} ${Math.round((R() - 0.5) * 5)}`; }).join(''), col, sw, ` opacity="${op}"`).replace(/stroke-linecap="round"/, 'stroke-linecap="butt"');
// a card painted on the dark ground: straight enough to read on, with brush ends on the two sides
const card = (R, x, y, w, h, fill = STONE, back = '#0A2C34') => { const side = (px, s) => span(0, 5).map((i) => `${Math.round(px + (i % 2 ? s * (3 + R() * 5) : -s * R() * 2))} ${Math.round(y + h * (s > 0 ? i / 5 : 1 - i / 5))}`).join('L'); const d = `M${Math.round(x + 6)} ${Math.round(y + R() * 2)}L${side(x + w - 6, 1)}L${side(x + 6, -1)}Z`; return `<path d="${d}" transform="translate(5 7)" fill="${back}" opacity=".5"/>` + shape(d, fill); };
const swift = (x, y, k, P, d) => at(x, y, k, `<g${moves(P, 'fly', 5 + d, -d)}>${shape('M0 0C10-13 26-18 40-15C27-11 17-4 11 5L20 12L8 9C1 13-9 14-20 11L-8 5C-14-4-24-10-38-12C-23-17-8-12 0 0Z', '#0B333C')}</g>`);

// ── lorries, cars, flags ──────────────────────────────────────────────────
// every lorry stands on 0 0, faces the end of the bridge, and is about 84 wide
const wheelsAt = (L, r) => L.map((x) => dot(x, -r, r, '#22262A') + dot(x, -r, r * 0.42, STONED)).join('');
const LOAD = [
  () => box(-40, -44, 23, 22, '#E2B067', 2) + box(-15, -44, 23, 22, '#C98B3C', 2) + box(-28, -66, 23, 21, '#D9A050', 2) + line('M-40-33h23M-15-33h23M-28-56h23', '#8B5A20', 2.4),
  () => [-31, -11, 9].map((x, i) => box(x - 9, -50, 18, 28, ['#3C6E8F', '#2F5A78', '#3C6E8F'][i], 5) + line(`M${x - 9}-42h18M${x - 9}-31h18`, '#BFD8E2', 2.4)).join(''),
  () => [[-30, -30], [-10, -30], [8, -30], [-20, -45], [-1, -45]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="9" fill="${i % 2 ? '#EFE0BF' : '#DCC695'}"/>` + line(`M${x + 9} ${y - 4}l5-4`, '#8D7440', 2.6)).join(''),
  () => box(-42, -54, 58, 32, '#6E9C8E', 15) + line('M-26-54v32M0-54v32', '#3F6B5E', 2.6) + box(-18, -60, 14, 7, '#3F6B5E', 3) + line('M-34-46h34', '#CBE3D8', 3.4),
  () => box(-38, -56, 48, 34, '#8A5A7C', 3) + line('M-38-45h48M-26-56v34M-2-56v34', '#5B3552', 3) + box(-20, -47, 12, 12, '#F0CF7A', 2) + line('M-17-47v-3a3 3 0 0 1 6 0v3', '#F0CF7A', 2.6),
  () => box(-42, -40, 56, 18, '#C4574A', 3) + box(-36, -56, 44, 16, '#E08D6E', 3) + box(-28, -70, 28, 14, '#C4574A', 3) + line('M-30-31h30M-24-48h20', '#7A2A20', 2.4),
];
const cab = (col, dark) => shape('M14-46H28Q33-46 35-41L41-27V-10H14Z', col) + shape('M20-41H27Q30-41 31-38L35-27H20Z', '#D7ECEA') + line('M14-46V-10', dark, 2.4) + box(38, -17, 5, 5, '#F7D774');
const lorry = (load, col, dark) => load + box(-44, -23, 60, 9, '#4A3A30', 2) + cab(col, dark) + wheelsAt([-32, -14, 28], 9.5);
const COLS = [['#D9552F', '#8E2F14'], ['#E0A336', '#93641A'], ['#3C7F86', '#1F5157'], ['#B9473F', '#732520'], ['#3F6FA0', '#234567'], ['#6B8E3D', '#435C22']];
const truck = (i) => lorry(LOAD[i](), ...COLS[i]);
// a flatbed with a device strapped on it
const DEV = {
  android: () => box(-28, -72, 28, 49, '#20343A', 5) + box(-25, -67, 22, 37, '#8FD0C4', 1) + dot(-14, -27, 2, STONED),
  vieux: () => box(-29, -70, 30, 47, '#6B6256', 3) + box(-26, -64, 24, 32, '#C9C2A6', 1) + box(-19, -29, 10, 3.4, STONED) + line('M-22-60l8 12l-4 5l8 9', '#6B6256', 2.4),
  petit: () => box(-24, -59, 20, 36, '#20343A', 4) + box(-21, -55, 14, 27, '#F3C77F', 1),
  iphone: () => box(-28, -73, 28, 50, '#E9E3D6', 7, ' stroke="#7F7A6E" stroke-width="2"') + box(-25, -70, 22, 44, '#4A7FB5', 5) + box(-18, -68, 8, 3.4, '#1C2B2E', 2),
  tablette: () => box(-40, -63, 52, 40, '#33424A', 4) + box(-35, -59, 42, 32, '#BFE0DA', 1) + line('M-30-50h20M-30-42h30M-30-34h24', '#33424A', 2.6),
  arabe: () => box(-28, -72, 28, 49, '#7A2E3E', 5) + box(-25, -67, 22, 37, '#F7EBD2', 1) + line('M-6-60h-13M-6-52h-8M-6-44h-15M-6-36h-10', '#7A2E3E', 3) + shape('M-19-54l-5 3l5 3z', '#7A2E3E'),
  comptoir: () => box(-38, -66, 46, 34, '#C9BFA5', 4) + box(-33, -61, 36, 24, '#28424A', 1) + box(-20, -32, 10, 5, '#A2977B') + box(-30, -28, 30, 5, '#A2977B', 1) + line('M-28-54h16M-28-47h24', '#8FD0C4', 2.6),
};
const flat = (k, i) => lorry(DEV[k](), ...COLS[i % 6]);
const mini = (i) => at(0, 0, 0.4, truck(i % 6));
const car = (x, y, col, k = 1, op = 1) => at(x, y, k, shape('M-13-4.500V-10Q-13-12-10-12L-6-18Q-5-19.500-3-19.500H4Q6-19.500 7-18L10-12Q13-12 13-9V-4.500Z', col) + shape('M-3.500-17L-6-12H0V-17ZM2-17V-12H7.500L5-17Z', '#E6F1EE') + dot(-7, -4, 4, '#22262A') + dot(7, -4, 4, '#22262A'), op === 1 ? '' : ` opacity="${op}"`);
// a flag planted at 0 0
const flag = (h, col, dark, w = 26) => line(`M0 0V${-h}`, dark, 4) + shape(`M1 ${-h}C${w * 0.4} ${-h - 5} ${w * 0.6} ${-h + 6} ${w} ${-h + 1}L${w - 6} ${-h + 10}L${w} ${-h + 19}C${w * 0.6} ${-h + 24} ${w * 0.4} ${-h + 13} 1 ${-h + 18}Z`, col);
const cone = (x, y, k = 1) => at(x, y, k, shape('M-15 0H15V-6H-15ZM-10-6L-3-34H3L10-6Z', FLAG) + shape('M-7.600-16H7.600L5.700-23.500H-5.700Z', CREAM));
const tick = (x, y, k = 1, col = LEAF) => at(x, y, k, line('M-15-2L-4 10L17-15', col, 8));

// ── the bridge ────────────────────────────────────────────────────────────
const X0 = 232; const X1 = 968; const K = 16; const W = (X1 - X0) / K; const TOP = 212; const DY = 446; const LOW = 398;
const nx = (k) => X0 + W * k;
const cab0 = (x) => { const u = (x - 600) / ((X1 - X0) / 2); return LOW - (LOW - TOP) * u * u; };
// the heights of the fifteen inner nodes: every load adds its own curve
export const nodes = (loads) => span(1, K - 1).map((k) => r1(loads.reduce((a, [p, w]) => a + w * bend(k / K, p / K), 0)));
const vars = (L) => L.map((v, i) => `--n${i + 1}:${v}`).join(';');
// one set of classes per figure: a segment shears so that it stays joined to its neighbours, a node only goes up and down
const bridgeCss = (P) => { const v = (k) => (k < 1 || k >= K ? '0' : `var(--n${k})`); return span(0, K - 1).map((k) => `div>svg .${P}-s${k}{transform:matrix(1,calc((${v(k + 1)} - ${v(k)})/${W}),0,1,0,calc(${v(k)} - (${v(k + 1)} - ${v(k)})*${r4(nx(k) / W)}))}`).join('') + span(1, K - 1).map((k) => `div>svg .${P}-n${k}{transform:translateY(calc(${v(k)}*1px))}`).join('') + `div>svg .${P}-ndl{transform:rotate(calc(var(--n8)*3deg))}`; };
const seg = (P, L, k, inner) => { const a = k < 1 ? 0 : L[k - 1]; const b = k + 1 >= K ? 0 : L[k]; const m = (b - a) / W; return `<g class="${P}-b ${P}-s${k}" transform="matrix(1 ${r4(m)} 0 1 0 ${r1(a - m * nx(k))})">${inner}</g>`; };
const node = (P, L, k, inner) => `<g class="${P}-b ${P}-n${k}" transform="translate(0 ${L[k - 1]})">${inner}</g>`;
// something standing on the deck at x: it follows the slope of its segment
const onDeck = (P, L, x, inner, k = 1) => seg(P, L, Math.min(K - 1, Math.floor((x - X0) / W)), at(x, DY - 2, k, inner));
const SH = 640;
const tower = (x) => shape(`M${x - 22} 478L${x - 15} ${TOP - 10}H${x + 15}L${x + 22} 478Z`, STONE) + shape(`M${x + 4} ${TOP - 10}H${x + 15}L${x + 22} 478H${x + 6}Z`, STONED) + box(x - 20, TOP - 20, 40, 12, STONE, 1) + box(x + 2, TOP - 20, 18, 12, STONED) + shape(`M${x - 7} 432V270Q${x - 7} 258 ${x} 258Q${x + 7} 258 ${x + 7} 270V432Z`, '#7C6A52', ' opacity=".5"') + line(`M${x - 17} 300h11M${x - 18} 350h9M${x - 19} 400h11`, STONEX, 2.4, ' opacity=".5"');
// the gorge, seen from the side: sky, far hills, two cliffs, a thread of water
const land = (P, R, sun = '') => { const s = [];
  s.push(box(0, 0, 1200, SH, SKY), band(R, 0, 1200, [246, 214, 236, 206, 230], SH, 5, 34, SKY2), strokes(R, 0, 226, 1100, 70, 12, SKY, 7, 0.35, 130), sun, band(R, 0, 1200, [326, 300, 318, 290, 312], SH, 5, 34, SKY3), strokes(R, 0, 310, 1100, 40, 9, SKY2, 6, 0.4, 120), band(R, 0, 1200, [372, 356, 366, 348, 360], SH, 4, 34, DAWN), strokes(R, 0, 372, 1100, 26, 9, CREAM, 5, 0.45, 110));
  s.push(band(R, 0, 1200, [420, 372, 410, 452, 470, 446, 402, 378, 414], SH, 5, 44, '#D79A86'), strokes(R, 40, 430, 1060, 60, 16, '#E9B9A0', 6, 0.5, 70), band(R, 120, 1080, [452, 480, 540, 574, 580, 566, 530, 470, 446], SH, 5, 36, ROSE), strokes(R, 260, 540, 640, 60, 14, ROSED, 6, 0.4, 70));
  s.push(shape(`M${edge(R, 330, 870, [606, 600, 604, 598, 606], 2, 20)}L900 ${SH}H300Z`, RIVER), `<g${moves(P, 'run', 3.2)}>${line('M430 618h70M540 628h52M640 615h84M700 630h40', CREAM, 3.4, ' opacity=".85"')}</g>`);
  const cliff = (pts, lit, dark, x) => shape(`M${pts}Z`, lit) + strokes(R, x, 480, 120, 145, 12, dark, 7, 0.55, 60) + strokes(R, x, 476, 120, 140, 7, '#EBC07C', 5, 0.6, 46);
  s.push(cliff(`0 454L${edge(R, 20, 252, [456, 455, 457], 1.5, 8)}L266 486L254 512L282 540L270 566L306 596L300 616L330 ${SH}H0`, OCHRE, OCHRED, 10), cliff(`1200 454L${edge(R, 1180, 948, [456, 455, 457], 1.5, 8)}L934 482L948 510L916 536L930 564L892 592L900 616L866 ${SH}H1200`, OCHRE, OCHRED, 1000));
  s.push(line('M34 452q4-16 10-20M44 452q0-12 8-18M1150 452q-2-14-10-20', '#5E7A3A', 4), swift(470, 232, 0.8, P, 0.6), swift(700, 206, 0.62, P, 1.8), swift(560, 292, 0.5, P, 2.6));
  return s.join(''); };
const dial = (P, L, x, y) => at(x, y, 1, dot(3, 5, 46, '#5F3A17', ' opacity=".45"') + dot(0, 0, 45, STONEX) + dot(0, 0, 38, CREAM) + line(span(0, 8).map((i) => { const a = Math.PI * (1 + i / 8); return `M${r1(30 * Math.cos(a))} ${r1(30 * Math.sin(a) + 8)}L${r1(35 * Math.cos(a))} ${r1(35 * Math.sin(a) + 8)}`; }).join(''), INK, 3) + `<g transform="translate(0 8)"><g class="${P}-b ${P}-ndl" transform="rotate(${r1(L[7] * 3)})">${line('M0 0L-26-6', RED, 5)}</g></g>` + dot(0, 8, 5, INK));
// ribbon: "tied" across the road, or "cut" with its two ends hanging
const ribbon = (P, state) => { const post = (x) => box(x - 4, 398, 8, 54, STONE, 2) + dot(x, 397, 6, OCHRED); const wave = (inner) => `<g${moves(P, 'wave', 2.6)}>${inner}</g>`; return state === 'tied' ? wave(line('M1034 408Q1078 430 1122 408', RED, 9) + shape('M1078 419L1056 404V432ZM1078 419L1100 404V432Z', '#E4573D') + dot(1078, 419, 6, '#8E1F10') + line('M1074 424L1066 446M1082 424L1090 446', RED, 6)) + post(1030) + post(1126) : wave(line('M1034 408Q1046 416 1048 440', RED, 9) + line('M1122 408Q1110 416 1108 440', RED, 9)) + post(1030) + post(1126); };
// the whole picture; "extra" is what stands on the deck, "after" what stands in front
const scene = (P, seed, L, extra, o = {}) => { const R = brush(seed); const piece = (k) => { const a = nx(k); const b = nx(k + 1); const y0 = cab0(a); const y1 = cab0(b); const ctl = y0 + (((LOW - TOP) * -2 * (a - 600)) / 368 ** 2) * (W / 2);
    return seg(P, L, k, line(`M${a} ${r1(y0)}Q${a + W / 2} ${r1(ctl)} ${b} ${r1(y1)}`, STONE, 6.5) + (k < K - 1 ? line(`M${b} ${r1(y1)}V${DY - 4}`, STONE, 2.6) : '') + line(`M${a} ${DY - 17}H${b}M${r1(a + W / 2)} ${DY - 17}V${DY - 2}`, '#F9F3E6', 2.2, ' opacity=".8"') + box(a - 0.6, DY - 3, W + 1.2, 13, CREAM) + box(a - 0.6, DY + 9, W + 1.2, 6, STONED)); };
  return land(P, R, o.sun) + line(`M${X0 - 6} ${TOP}Q120 330 6 446M${X1 + 6} ${TOP}Q1080 330 1194 446`, STONE, 6.5) + tower(X0) + tower(X1)
    + `<g>${box(593, 470, 14, 118, CREAM) + span(0, 4).map((i) => box(593, 470 + i * 24, 14, 12, RED)).join('')}</g>` + box(0, DY - 3, X0 + 2, 13, CREAM) + box(X1 - 2, DY - 3, 1200 - X1 + 2, 13, CREAM) + box(0, DY + 9, X0 + 2, 6, STONED) + box(X1 - 2, DY + 9, 1200 - X1 + 2, 6, STONED)
    + span(0, K - 1).map(piece).join('') + seg(P, L, 7, shape(`M${nx(8) - 26} ${DY + 30}L${nx(8) - 9} ${DY + 24}V${DY + 36}Z`, INK)) + dial(P, L, 1096, 548) + extra + (o.ribbon === undefined ? ribbon(P, 'tied') : o.ribbon); };

// ── the page around the picture ───────────────────────────────────────────
const head = (c, t, H, P, pic, seed) => { const R = brush(seed + 7); return open(H, t.title, t.alt) + box(0, 0, 1200, H, NIGHT) + strokes(R, -40, SH + 30, 1180, H - SH - 60, Math.round((H - SH) / 34), '#1B5762', 12, 0.35, 220) + art(c, pic) + art(c, shape(`M${edge(R, 0, 1200, [SH - 10, SH - 14, SH - 8, SH - 13], 5, 46)}L1200 ${SH + 4}H0Z`, NIGHT)); };
const title = (c, t, size) => mid(c, 600, 88, t.title, 1120, { size: size || (c.rtl ? 54 : 53), weight: 800, fill: CREAM }) + mid(c, 600, 142, t.header, 1120, { size: 36, weight: 600, fill: DAWN });
const foot = (c, H, note, up = 44) => mid(c, 600, H - up, note, 1140, { size: 35, weight: 600, fill: '#D3E4E2' });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${bridgeCss(P)}${KEYS(P)}${calm(P)}</style></svg>`;
const tile = (c, R, x, y, w, h, label, size = 34) => art(c, card(R, x, y, w, h)) + mid(c, x + w / 2, y + 48, label, w - 16, { size, fill: SOFT });
const lines = (c, x, y, L, w, lh, o) => L.map((s, i) => mid(c, x, y + i * lh, s, w, o)).join('');
const legend = (c, items, X, y, w, size = 35, fill = CREAM) => items.map(([d, lab], i) => art(c, d(X[i], y)) + say(c, X[i] + 30, y, lab, w[i], { size, fill })).join('');
const unit = (on, c, t, KS, l, x, y, w) => { const one = (n) => (l === 'ar' ? false : l === 'fr' ? n < 2 : n === 1); const T = (L) => say(c, x, y, L[0], w, { size: 42, fill: CREAM }) + say(c, x, y + 54, L[1], w, { size: 42, fill: CREAM }); if (!t.unit1) return T(t.unit); return on(KS.filter(one), T(t.unit1)) + on(KS.filter((n) => !one(n)), T(t.unit)); };
const counts = (list, f) => [...new Set(list.map(f))];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'pe0'; const H = 670; const L = nodes([[4, 15], [8, 21], [12, 15]]); const R = brush(41);
  // the painting has its own side, with a brush edge; nothing is drawn behind the title
  const left = `M690 0L${span(1, 13).map((i) => `${Math.round(690 + (i % 2 ? 9 : -5) + R() * 10)} ${Math.round(i * 51.5)}`).join('L')}L1200 670V0Z`; const Z = 0.66; const TX = 948 - 600 * Z; const TY = 672 - SH * Z;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs><clipPath id="${P}c"><path d="${left}"/></clipPath></defs>` + box(0, 0, 1200, H, NIGHT);
  const pic = scene(P, 11, L, [[4, 0], [8, 5], [12, 1]].map(([n, i]) => onDeck(P, L, nx(n), `<g class="${P}-in">${truck(i)}</g>`, 1.5)).join('') + [6, 10].map((n) => onDeck(P, L, nx(n), flag(66, FLAG, FLAGD, 36))).join(''), { sun: `${dot(760, 296, 66, '#FBE3BC')}${strokes(R, 690, 262, 110, 60, 5, '#FFF3DA', 6, 0.7, 60)}` });
  s += art(c, `<g clip-path="url(#${P}c)">${box(600, 0, 600, H, SKY)}${strokes(R, 640, 30, 560, 230, 14, '#1E6470', 9, 0.5, 130)}<g transform="translate(${r1(TX)} ${r1(TY)}) scale(${Z})">${pic}</g>${swift(850, 150, 0.9, P, 0.4)}${swift(1010, 96, 0.66, P, 1.6)}</g>`);
  s += say(c, 56, 96, t.eyebrow, 600, { size: 33, fill: DAWN });
  t.title.forEach((l, i) => { s += say(c, 52, 206 + i * 112, l, 632, { size: t.titleSize, weight: 800, fill: CREAM }); });
  s += say(c, 56, 512, t.subtitle[0], 610, { size: 40, fill: CREAM }) + say(c, 56, 564, t.subtitle[1], 610, { size: 40, fill: '#FF9C6E' }) + say(c, 56, 618, 'symloop.com', 300, { size: 31, fill: '#BCD6D3' });
  return s + `<style>.${P}-in{animation:${P}-ro 1s ease-out both}${KEYS(P)}${calm(P)}@media (prefers-reduced-motion: reduce){svg .${P}-in{animation:none !important}}</style></svg>`;
}

// ── 1. six lorries, thirty-six defects ────────────────────────────────────
export const SLOT = { jour: 3, erreur: 5, deux: 7, reseau: 9, droits: 11, soir: 13 }; export const PUSH = 11;
export function familles(t, rtl, s0 = FA_DEF) {
  const c = ctx(rtl); const P = 'pe1'; const css = [base(P)]; const Q = states(FA).map((q) => ({ q, r: famillesOf(q) })); const on = toggler(P, css, s0, FA); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l; const R = brush(101);
  // the loads add up: one property per family, and each node is the sum of their curves
  css.push(FA.map((k) => `div[data-t-${k}]>svg{--${k}:1}`).join(''), `div>svg{${span(1, K - 1).map((n) => `--n${n}:calc(${FA.map((k) => `var(--${k},0)*${r1(PUSH * bend(n / K, SLOT[k] / K))}`).join(' + ')})`).join(';')}}`);
  const L = nodes(FA.filter((k) => s0[k]).map((k) => [SLOT[k], PUSH]));
  const yC = SH + 18; const RH = 106; const yG = yC + 3 * RH + 60; const y1 = yG + 262; const y2 = y1 + 170; const H = y2 + 124 + 84;
  const pic = scene(P, 21, L, FA.map((k, i) => on(when((z) => z.q[k]), onDeck(P, L, nx(SLOT[k]), `<g class="${P}-ro">${truck(i)}</g>`), ` data-lorry="${k}"`)).join(''));
  let s = head(c, t, H, P, pic, 21) + title(c, t);
  FA.forEach((k, i) => { const x = 40 + (i % 2) * 566; const y = yC + Math.floor(i / 2) * RH; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]);
    s += art(c, card(R, x, y, 554, RH - 14)) + on(yes, art(c, line(`M${x + 20} ${y + 80}h78M${x + 84} ${y + 70}l14 10l-14 10`, STONEX, 5)) + say(c, x + 134, y + 82, t.on, 390, { size: 32, fill: LEAF }), ` data-on="${k}"`) + on(no, art(c, at(x + 68, y + 80, 0.98, truck(i))) + say(c, x + 134, y + 82, t.off, 390, { size: 32, fill: FLAGD }), ` data-off="${k}"`) + say(c, x + 134, y + 42, FS[l][k], 410, { size: 34 }); });
  s += mid(c, 600, yG - 12, t.asks, 1000, { size: 37, fill: CREAM }) + art(c, card(R, 40, yG + 6, 1120, 178));
  const spot = (i) => [84 + (i % 18) * 60.6, yG + 82 + Math.floor(i / 18) * 82];
  const ring = (x, y) => dot(x, y - 10, 12, 'none', ` stroke="${STONEX}" stroke-width="4"`);
  s += art(c, line(`M62 ${yG + 84}H1138M62 ${yG + 166}H1138`, STONED, 5));
  const G = {}; DEFAUTS.forEach((d, i) => { if (!d.need.length) return; const [x, y] = spot(i); const key = d.need.join(); const g = (G[key] ||= { d, up: '', down: '', n: 0 }); g.up += `<g transform="translate(${r1(x - 8)} ${y})"><g class="${P}-st">${flag(50, FLAG, FLAGD, 26)}</g></g>`; g.down += ring(x, y); g.n += 1; });
  Object.values(G).forEach((g) => { const see = (z) => g.d.need.every((k) => z.q[k]); s += on(when(see), art(c, g.up), ` data-vu="${g.n}"`) + on(when((z) => !see(z)), art(c, g.down), ` data-non="${g.n}"`); });
  DEFAUTS.forEach((d, i) => { if (d.need.length) return; const [x, y] = spot(i); s += `<g data-jamais="${d.id}">${mid(c, x, y - 2, rtl ? '؟' : '?', 60, { size: 46, weight: 800, fill: RED })}</g>`; });
  s += legend(c, [[(x, y) => at(x - 6, y + 4, 0.8, flag(46, FLAG, FLAGD, 26)), t.key[0]], [(x, y) => dot(x + 4, y - 12, 11, 'none', ` stroke="${STONED}" stroke-width="4"`), t.key[1]], [(x) => at(x, 0, 1, ''), t.key[2]]], { fr: [110, 430, 850], en: [150, 480, 820], ar: [150, 450, 790] }[l], yG + 226, [250, 330, 290]) + mid(c, { fr: 858, en: 828, ar: 798 }[l], yG + 228, rtl ? '؟' : '?', 40, { size: 42, weight: 800, fill: '#FF9C6E' });
  [['vus', LEAF], ['apres', RED]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, R, x, y1, 554, 152, t.box[i]); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 277, y1 + 126, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += art(c, card(R, 40, y2, 1120, 122, DAWN)) + on(when((z) => z.r.best && !z.r.tie), mid(c, 600, y2 + 46, t.best, 1000, { size: 34, fill: SOFT })) + on(when((z) => z.r.tie), mid(c, 600, y2 + 46, t.tie, 1000, { size: 34, fill: SOFT })) + on(when((z) => !z.r.best), mid(c, 600, y2 + 76, t.none, 1000, { size: 40, fill: LEAF }));
  FA.forEach((k) => { s += on(when((z) => z.r.best === k), mid(c, 600, y2 + 96, FS[l][k], 1000, { size: 42, weight: 800, fill: '#7E2A10' }), ` data-best="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. one lorry, four ways to write the line ─────────────────────────────
// the load is one, plus the number of people who found the real defect
export const poids = (k) => 1 + motsOf(k).trouve; export const PUSH2 = 4.4;
export function mots(t, rtl, k0 = MO_DEF) {
  const c = ctx(rtl); const P = 'pe2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const R = brush(202);
  const curve = (k) => nodes([[8, PUSH2 * poids(k)]]); MOTS.forEach((k) => css.push(`div[data-choice="${k}"]>svg{${vars(curve(k))}}`)); const L = curve(k0);
  const LOADS = { tester: '', marche: `<ellipse cx="-14" cy="-31" rx="13" ry="9" fill="#EFE0BF"/>` + line('M-5-35l5-4', '#8D7440', 2.6), douze: box(-40, -44, 23, 22, '#E2B067', 2) + box(-15, -44, 23, 22, '#C98B3C', 2) + line('M-40-33h23M-15-33h23', '#8B5A20', 2.4), complete: [0, 1, 2].map((r) => [0, 1].map((q) => box(-41 + q * 26, -45 - r * 23, 25, 22, (r + q) % 2 ? '#C98B3C' : '#E2B067', 2) + line(`M${-41 + q * 26} ${-34 - r * 23}h25`, '#8B5A20', 2.4)).join('')).join('') };
  const yC = SH + 18; const CH = 348; const yP = yC + CH + 66; const y1 = yP + 226; const y2 = y1 + 170; const H = y2 + 152 + 84;
  const pic = scene(P, 22, L, MOTS.map((k) => on(k, onDeck(P, L, nx(8), `<g class="${P}-ro">${lorry(LOADS[k], ...COLS[0])}</g>`, 1.45), ` data-load="${k}"`)).join(''));
  let s = head(c, t, H, P, pic, 22) + title(c, t) + art(c, card(R, 40, yC, 1120, CH) + box(74, yC + 66, 1052, 4, STONED)) + mid(c, 600, yC + 48, t.card, 900, { size: 35, fill: SOFT });
  MOTS.forEach((k) => { const T = t.text[k]; const big = T.length < 3; const y = big ? yC + (T.length === 1 ? 218 : 184) : yC + 118; s += on(k, T.map((w, i) => mid(c, 600, y + i * (big ? 68 : 49), w, 1080, { size: big ? 52 : 37, weight: big ? 800 : 700 })).join(''), ` data-text="${k}"`); });
  s += mid(c, 600, yP - 14, t.ten, 1000, { size: 37, fill: CREAM }) + art(c, card(R, 40, yP + 4, 1120, 140));
  const px = (i) => 96 + i * 112;
  span(0, 9).forEach((i) => { s += num(c, px(i), yP + 130, i + 1, { size: 32, anchor: 'middle', fill: SOFT }); [['P', (x) => tick(c.X(x), yP + 60, 1.2)], ['F', (x) => art(c, at(x - 12, yP + 88, 1, `<g class="${P}-st">${flag(58, FLAG, FLAGD, 32)}</g>`))], ['?', (x) => mid(c, x, yP + 84, rtl ? '؟' : '?', 90, { size: 64, weight: 800, fill: '#2B5F8C' })]].forEach(([z, d]) => { s += on(MOTS.filter((k) => motsOf(k).rows[i].toUpperCase() === z), d(px(i)), ` data-${{ P: 'ok', F: 'ko', '?': 'q' }[z]}="${i + 1}"`); }); });
  const LX = { fr: [200, 490, 780], en: [230, 480, 760], ar: [220, 480, 740] }[l]; s += legend(c, [[(x) => at(x, 0, 1, ''), t.key[0]], [(x, y) => at(x - 8, y + 4, 0.85, flag(46, FLAG, '#FFB08C', 28)), t.key[1]], [(x) => at(x, 0, 1, ''), t.key[2]]], LX, yP + 190, [190, 190, 330]) + tick(c.X(LX[0]), yP + 180, 0.85, '#8FD6AE') + mid(c, LX[2] + 6, yP + 192, rtl ? '؟' : '?', 40, { size: 42, weight: 800, fill: '#A9D3F2' });
  [['passe', LEAF], ['echoue', FLAGD], ['demande', '#2B5F8C']].forEach(([k, col], i) => { const x = 40 + i * 379; s += tile(c, R, x, y1, 362, 152, t.box[i]); counts(MOTS, (q) => motsOf(q)[k]).forEach((n) => { s += on(MOTS.filter((q) => motsOf(q)[k] === n), num(c, x + 181, y1 + 126, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += tile(c, R, 40, y2, 554, 152, t.box[3]) + tile(c, R, 606, y2, 554, 152, t.box[4]);
  counts(MOTS, (q) => motsOf(q).trouve).forEach((n) => { s += on(MOTS.filter((q) => motsOf(q).trouve === n), num(c, 317, y2 + 126, n, { size: 76, anchor: 'middle', fill: FLAGD }), ` data-b3="${n}"`); });
  [true, false].forEach((v) => { s += on(MOTS.filter((q) => motsOf(q).rejouable === v), mid(c, 883, y2 + 122, v ? t.yes : t.no, 400, { size: 64, weight: 800, fill: v ? LEAF : RED }), ` data-again="${v}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. twenty-seven flags, four answers ───────────────────────────────────
export const PUSH3 = 1.9;
export function reponses(t, rtl, k0 = REP_DEF) {
  const c = ctx(rtl); const P = 'pe3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const R = brush(303);
  const GC = { N: '#D9552F', S: '#2F7C86', R: '#7C4B8C' }; const where = (n, i) => 1.1 + (i * 13.8) / Math.max(1, n - 1);
  const curve = (k) => { const n = reponse(k).part; return nodes(span(0, n - 1).map((i) => [where(24, i), PUSH3])); }; REP.forEach((k) => css.push(`div[data-choice="${k}"]>svg{${vars(curve(k))}}`)); const L = curve(k0);
  // twenty-four cars on the deck, one per person; group after group, the first ten are the North depot
  const people = GR.flatMap((g) => span(1, g.n).map(() => g.k)); const cars = (gk) => people.map((g, i) => (g === gk ? onDeck(P, L, nx(where(24, i)), car(0, 0, GC[g], 1)) : '')).join('');
  const has = (gk) => REP.filter((k) => reponse(k).groupes.includes(gk)); const cut = REP.filter((k) => k !== 'pas');
  const pic = scene(P, 23, L, GR.map((g) => on(has(g.k), `<g class="${P}-ro">${cars(g.k)}</g>`, ` data-cars="${g.k}:${g.n}"`)).join('') + on('pas', cone(150, DY - 2, 1.1) + cone(186, DY - 2, 1.1), ' data-cones="1"'), { ribbon: on(cut, ribbon(P, 'cut'), ' data-ribbon="cut"') + on('pas', ribbon(P, 'tied'), ' data-ribbon="tied"') });
  const yC = SH + 18; const RH = 78; const yF = yC + 3 * RH + 60; const FH = 100; const yK = yF + 3 * FH + 62; const y1 = yK + 34; const H = y1 + 3 * 168 + 70;
  let s = head(c, t, H, P, pic, 23) + title(c, t, l === 'ar' ? 53 : 0);
  GR.forEach((g, j) => { const y = yC + j * RH; s += art(c, card(R, 40, y, 1120, RH - 12)) + say(c, 70, y + 45, t.groups[g.k], 350, { size: 35 }) + num(c, 460, y + 46, g.n, { size: 40, anchor: 'end' });
    s += art(c, span(0, g.n - 1).map((i) => car(505 + i * 42, y + 47, GC[g.k], 1.3)).join('')) + on(has(g.k), say(c, 1136, y + 45, t.on, 190, { size: 33, anchor: 'end', fill: LEAF }), ` data-go="${g.k}"`) + on(REP.filter((k) => !has(g.k).includes(k)), art(c, box(488, y + 14, 42 * g.n, RH - 40, STONE, 0, ' opacity=".62"')) + say(c, 1136, y + 45, t.off, 190, { size: 33, anchor: 'end', fill: FLAGD }), ` data-stay="${g.k}"`); });
  s += mid(c, 600, yF - 14, t.asks, 1000, { size: 37, fill: CREAM });
  const spot = (i) => [44 + (i % 9) * 124.2, yF + 8 + Math.floor(i / 9) * FH];
  const FL = { A: () => flag(62, RED, '#7E1608', 38) + line('M8-53h20', CREAM, 5), G: () => flag(62, '#E0A336', '#8A5C12', 38), D: () => flag(62, '#A9BDB4', '#5F746B', 38) }; const LO = { A: () => flag(62, '#EE5B40', '#9DBDBE', 38) + line('M8-53h20', CREAM, 5), G: () => flag(62, '#E0A336', '#9DBDBE', 38), D: () => flag(62, '#A9BDB4', '#9DBDBE', 38) };
  const wrote = REP.filter((k) => reponse(k).ecrites > 0); const lost = REP.filter((k) => !reponse(k).ecrites);
  s += on(wrote, art(c, REM.map((r, i) => { const [x, y] = spot(i); return box(x, y, 116, FH - 14, STONE, 4) + at(x + 16, y + 78, 1, FL[r.g]()); }).join('')) + REM.map((r, i) => { const [x, y] = spot(i); return num(c, x + 108, y + 78, r.id, { size: 32, anchor: 'end', fill: SOFT }); }).join(''), ` data-ecrit="${REM.length}"`);
  s += on(lost, art(c, REM.map((r, i) => { const [x, y] = spot(i); return box(x + 1, y + 1, 114, FH - 16, 'none', 4, ' stroke="#5F8A90" stroke-width="2.5" stroke-dasharray="3 9"') + at(x + 40, y + 78, 1, LO[r.g](), ' opacity=".72"'); }).join('')), ` data-perdu="${REM.length}"`);
  REM.filter((r) => r.g === 'A').forEach((r) => { const [x, y] = spot(r.id - 1); s += on(REP.filter((k) => reponse(k).met.includes(r.id)), art(c, box(x - 4, y - 4, 124, FH - 6, 'none', 10, ` stroke="#FF8A5C" stroke-width="6"`)), ` data-met="${r.id}"`); });
  s += legend(c, [[(x, y) => box(x - 16, y - 34, 38, 44, STONE, 4) + at(x - 9, y + 5, 0.6, FL.A()), t.key[0]], [(x, y) => box(x - 16, y - 34, 38, 44, STONE, 4) + at(x - 9, y + 5, 0.6, FL.G()), t.key[1]], [(x, y) => box(x - 16, y - 34, 38, 44, STONE, 4) + at(x - 9, y + 5, 0.6, FL.D()), t.key[2]], [(x, y) => box(x - 14, y - 32, 34, 38, 'none', 6, ' stroke="#FF8A5C" stroke-width="5"'), t.key[3]]], { fr: [80, 310, 520, 780], en: [80, 300, 550, 780], ar: [80, 310, 540, 780] }[l], yK, [180, 170, 170, 350]);
  [['part', LEAF], ['reste', INK], ['arret', RED], ['detour', '#8A5C12'], ['ecrites', LEAF], ['perdues', RED]].forEach(([k, col], i) => { const x = 40 + (i % 2) * 566; const y = y1 + Math.floor(i / 2) * 168; s += tile(c, R, x, y, 554, 152, t.box[i]); counts(REP, (q) => reponse(q)[k]).forEach((n) => { s += on(REP.filter((q) => reponse(q)[k] === n), num(c, x + 277, y + 126, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a line of small lorries, seven things that moved ───────────────────
export const PUSH4 = 3.1;
export function rejeu(t, rtl, v0 = LI.def) {
  const c = ctx(rtl); const P = 'pe4'; const css = [base(P)]; const KS = span(LI.min, LI.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const R = brush(404);
  // the first line is the first lorry across: it stands nearest the far end
  const place = (i) => 15.2 - ((i - 1) * 14.4) / 19; const curve = (n) => nodes(span(1, n).map((i) => [place(i), PUSH4])); KS.forEach((n) => css.push(`div[data-v="${n}"]>svg{${vars(curve(n))}}`)); const L = curve(v0);
  const pic = scene(P, 24, L, span(1, LI.max).map((i) => on(KS.filter((n) => n >= i), onDeck(P, L, nx(place(i)), `<g class="${P}-ro">${mini(i)}</g>`), ` data-line="${i}"`)).join(''));
  const yN = SH + 20; const yT = yN + 140; const HR = 60; const RH = 74; const y1 = yT + HR + 7 * RH + 30; const H = y1 + 152 + 84;
  let s = head(c, t, H, P, pic, 24) + title(c, t) + unit(on, c, t, KS, l, 520, yN + 48, 600); KS.forEach((n) => { s += on(n, num(c, 486, yN + 104, n, { size: 124, anchor: 'end', fill: '#FFB48E' }), ` data-n="${n}"`); });
  const CX = { fr: [140, 288, 370], en: [140, 268, 350], ar: [126, 244, 330] }[l];
  s += art(c, card(R, 40, yT, 1120, HR + 7 * RH + 10) + box(46, yT + 4, 1108, HR - 6, DAWN)) + mid(c, CX[0], yT + 42, t.cols[0], 190, { size: 33, fill: '#7E2A10' }) + mid(c, CX[1], yT + 42, t.cols[1], 120, { size: 33, fill: '#7E2A10' }) + say(c, CX[2], yT + 42, t.cols[2], 420, { size: 33, fill: '#7E2A10' });
  BOUGE.forEach((b, i) => { const y = yT + HR + i * RH; if (i) s += art(c, box(70, y, 1060, 2.5, STONED)); s += num(c, CX[0], y + 50, b.c, { size: 38, anchor: 'middle' }) + num(c, CX[1], y + 50, b.l, { size: 38, anchor: 'middle' }) + say(c, CX[2], y + 49, BN[l][b.l], 500, { size: 34 });
    s += on(KS.filter((n) => n >= b.l), art(c, at(1094, y + 62, 1, `<g class="${P}-st">${flag(50, FLAG, FLAGD, 28)}</g>`)) + say(c, 1078, y + 49, t.st[0], 290, { size: 32, anchor: 'end', fill: LEAF }), ` data-vu="${b.l}"`) + on(KS.filter((n) => n < b.l), art(c, car(1108, y + 54, '#6C7B80', 1.5)) + say(c, 1078, y + 49, t.st[1], 290, { size: 32, anchor: 'end', fill: RED }), ` data-client="${b.l}"`); });
  [['vus', LEAF], ['client', RED], ['total', INK]].forEach(([k, col], i) => { const x = 40 + i * 379; s += tile(c, R, x, y1, 362, 152, t.box[i]); counts(KS, (n) => rejeuOf(n)[k]).forEach((v) => { s += on(KS.filter((n) => rejeuOf(n)[k] === v), num(c, x + 181, y1 + 126, v, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${v}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. seven devices, forty users ─────────────────────────────────────────
export const SLOT5 = { android: 2, vieux: 4, petit: 6, iphone: 8, tablette: 10, arabe: 12, comptoir: 14 }; export const PUSH5 = 10;
export function appareils(t, rtl, s0 = AP_DEF) {
  const c = ctx(rtl); const P = 'pe5'; const css = [base(P)]; const Q = states(AP).map((q) => ({ q, r: appareilsOf(q) })); const on = toggler(P, css, s0, AP); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l; const R = brush(505);
  css.push(AP.map((k) => `div[data-t-${k}]>svg{--${k}:1}`).join(''), `div>svg{${span(1, K - 1).map((n) => `--n${n}:calc(${AP.map((k) => `var(--${k},0)*${r1(PUSH5 * bend(n / K, SLOT5[k] / K))}`).join(' + ')})`).join(';')}}`);
  const L = nodes(AP.filter((k) => s0[k]).map((k) => [SLOT5[k], PUSH5]));
  const pic = scene(P, 25, L, AP.map((k, i) => on(when((z) => z.q[k]), onDeck(P, L, nx(SLOT5[k]), `<g class="${P}-ro">${flat(k, i)}</g>`, 1.02), ` data-lorry="${k}"`)).join(''));
  const yC = SH + 18; const RH = 68; const y1 = yC + SITU.length * RH + 34; const y2 = y1 + 170; const H = y2 + 124 + 84;
  let s = head(c, t, H, P, pic, 25) + title(c, t) + art(c, card(R, 40, yC, 1120, SITU.length * RH + 14));
  SITU.forEach((u, i) => { const y = yC + 7 + i * RH; if (i) s += art(c, box(70, y, 1060, 2.5, STONED)); const see = (z) => u.need.every((k) => z.q[k]);
    s += say(c, 72, y + 46, SI[l][i], 470, { size: 34 }) + num(c, 610, y + 47, u.n, { size: 38, anchor: 'end' });
    const row = (col) => art(c, span(0, u.n - 1).map((j) => car(652 + j * 36, y + 50, col, 1.12)).join(''));
    s += on(when(see), row(COLS[i % 6][0]) + say(c, 1136, y + 46, t.st[0], 170, { size: 32, anchor: 'end', fill: LEAF }), ` data-vu="${u.n}"`) + on(when((z) => !see(z)), row('#C9BDA4') + say(c, 1136, y + 46, t.st[1], 170, { size: 32, anchor: 'end', fill: FLAGD }), ` data-non="${u.n}"`); });
  [['vus', LEAF], ['reste', RED]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, R, x, y1, 554, 152, t.box[i]); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 277, y1 + 126, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += art(c, card(R, 40, y2, 1120, 122, DAWN)) + on(when((z) => z.r.best && !z.r.tie), mid(c, 600, y2 + 46, t.best, 1000, { size: 34, fill: SOFT })) + on(when((z) => z.r.tie), mid(c, 600, y2 + 46, t.tie, 1000, { size: 34, fill: SOFT })) + on(when((z) => !z.r.best), mid(c, 600, y2 + 76, t.none, 1000, { size: 40, fill: LEAF }));
  AP.forEach((k) => { s += on(when((z) => z.r.best === k), mid(c, 600, y2 + 96, AN[l][k], 1060, { size: 40, weight: 800, fill: '#7E2A10' }), ` data-best="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const famillesControls = toggles('familles', FA, FA_DEF);
export const motsControls = choice('mots', MOTS, MO_DEF);
export const reponsesControls = choice('reponses', REP, REP_DEF);
export const rejeuControls = range('rejeu', LI);
export const appareilsControls = toggles('appareils', AP, AP_DEF);
