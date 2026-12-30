// Bespoke animated figures for the 2027 post "Create a streaming platform" (a film is not sent whole, it is cut page by page).
// One world: a flip book and a turning drum on a workshop table painted deep teal green. Small thick cards bound with a red linen
// thread, the same kite in black brush ink on every page, a kraft cardboard drum with vertical slits on a brass pin.
// One page is one piece of film, a card size is a version, an empty place is a piece that has not arrived. No face, no hand, no screen.
//  coverArt():   the cover; the flip book plays, the drum turns by steps, away from the title.
//  versions():   reader-driven toggles (data-t-...: versions): five card sizes, twenty people, the size on disk.
//  premiere():   reader-driven range (data-v, people): one card per 100 Mbit/s, at the origin without and with relay points.
//  droits():     reader-driven choice (data-choice, work): eight cards of a record, the decision, three written answers.
//  catalogue():  reader-driven range (data-v, hours per week): one pile of pages per week, until nothing new is left.
//  etapes():     reader-driven toggles (data-t-...: steps): the pages between the opening and the film.
// A state never relies on colour alone: a word, a sign or a shape goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no thread runs under a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, big, dec, watch, VE, VE_DEF, RATE, PEOPLE, sizeOf, versions as versionsOf, PR, CAP, premiere as premiereOf, WO, WO_DEF, FI, FIN, WON, DO, droits as droitsOf,
  CA, YEAR, left, catalogue as catalogueOf, ST, ST_DEF, STN, COST, PAID, etapes as etapesOf,
} from './feuilletoir-strings.mjs';

export const STRINGS = DRAWN;

const PAGE = '#F8F2E4'; const GREY = '#DAD4C7'; const OCHRE = '#EBD3A0'; const INK = '#17191A'; const INK2 = '#4C4A44'; const RED = '#A3271F'; const PINE = '#1E5A43'; const EDGE = '#B9AE98';
const ONT = '#F6EFDD'; const ONT2 = '#BFD8D0'; const THREAD = '#C8382D'; const KRAFT = '#BC9159'; const BRASS = '#E0B355'; const DARK = '#0A2A28'; const WARM = '#FFC9A8'; const MINT = '#BDEBC4';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: ONT, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: ONT, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the pages it holds turn once
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-leaf .45s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const mv = (P, name, sec, how, delay = 0) => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ${how} ${Math.round(-delay * 100) / 100}s infinite"`;
// leaf: a page that turns; play: one picture of the flip book; turn: the slits of the drum, step by step; ring: the circle that waits
const KEYS = (P, DX = 38) => `@keyframes ${P}-leaf{0%{transform:scaleX(.05) skewY(-14deg)}100%{transform:none}}@keyframes ${P}-play{0%,13.2%{opacity:1}13.3%,100%{opacity:0}}@keyframes ${P}-turn{to{transform:translateX(${DX}px)}}@keyframes ${P}-ring{to{transform:rotate(360deg)}}`;

// ── the kite, in eight pictures ───────────────────────────────────────────
// a page is 100 wide and 126 high, origin at its top left corner
const FR = 8;
const kite = (i) => {
  const u = i / (FR - 1); const x = 32 + u * 34; const y = 74 - u * 40; const a = ((-30 + u * 58) * Math.PI) / 180; const R = (p, q) => [r1(x + p * Math.cos(a) - q * Math.sin(a)), r1(y + p * Math.sin(a) + q * Math.cos(a))];
  const T = R(0, -25); const Q = R(17, -5); const B = R(0, 26); const G = R(-17, -5); const O = R(0, -5);
  const tail = span(0, 6).map((k) => { const v = k / 6; return [r1(B[0] - v * (30 - u * 14) + Math.sin(v * 7 + i * 1.5) * 8 * v), r1(Math.min(116, B[1] + v * (50 - u * 4) * (0.55 + u * 0.5)))]; });
  const mids = tail.slice(0, -1).map(([p, q], k) => [r1((p + tail[k + 1][0]) / 2), r1((q + tail[k + 1][1]) / 2)]);
  const curve = `M${tail[0].join(' ')}${mids.map((m, k) => `Q${tail[k].join(' ')} ${m.join(' ')}`).join('')}L${tail[6].join(' ')}`;
  const bow = (k) => { const [p, q] = mids[k]; return `M${p} ${q}l-7-5v9zl7-4v9z`; };
  return `<path d="M${T}L${Q}L${O}ZM${G}L${O}L${B}Z" fill="${INK}"/>` + line(`M${T}L${Q}L${B}L${G}ZM${T}L${B}M${G}L${Q}`, INK, 3.4) + line(curve, INK, 3) + `<path d="${[1, 3, 5].map(bow).join('')}" fill="${INK}"/>`;
};
const PAPER = { p: PAGE, g: GREY, o: OCHRE };
const defs = (P) => `<linearGradient id="${P}t" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#1F5E58"/><stop offset=".55" stop-color="#174B47"/><stop offset="1" stop-color="#103935"/></linearGradient><linearGradient id="${P}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7E5A2E"/><stop offset=".3" stop-color="#D2A76B"/><stop offset=".62" stop-color="${KRAFT}"/><stop offset="1" stop-color="#6F4E27"/></linearGradient>${Object.entries(PAPER).map(([k, f]) => `<g id="${P}${k}"><path d="M4 6H104V132H4Z" fill="#071F1D" opacity=".4"/><path d="M0 0H100V112L86 126H0Z" fill="${f}" stroke="${EDGE}" stroke-width="1.6"/><path d="M100 112H86V126Z" fill="${EDGE}"/></g>`).join('')}${span(0, FR - 1).map((i) => `<g id="${P}q${i}">${kite(i)}</g>`).join('')}`;
// a page: paper p, g or o; picture i, or none
const page = (P, x, y, w, i, paper = 'p') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(w) / 100})"><use href="#${P}${paper}"/>${i === null ? '' : `<use href="#${P}q${((i % FR) + FR) % FR}"/>`}</g>`;
const leaf = (P, x, y, w, i, paper = 'p') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(w) / 100})"><g class="${P}-st"><use href="#${P}${paper}"/>${i === null ? '' : `<use href="#${P}q${((i % FR) + FR) % FR}"/>`}</g></g>`;
const PH = 1.26;
// the empty place of a page
const gap = (x, y, w, col = '#8FB8AF', sw = 3.4) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(w * PH)}" rx="3" fill="none" stroke="${col}" stroke-width="${sw}" stroke-dasharray="9 8"/>`;
// the flip book that plays: a thick pad bound with red thread, eight pictures shown one after the other
const book = (P, x, y, w) => `<g transform="translate(${x} ${y}) scale(${w / 100})">${span(0, 4).map((k) => `<path d="M${10 - k * 2} ${12 - k * 2.4}H${110 - k * 2}V${138 - k * 2.4}H${10 - k * 2}Z" fill="${k % 2 ? GREY : PAGE}" stroke="${EDGE}" stroke-width="1.4"/>`).join('')}<use href="#${P}p"/>${span(0, FR - 1).map((i) => `<g opacity="${i === 5 ? 1 : 0}"${mv(P, 'play', 1.6, 'linear', (1.6 * (FR - i)) / FR + 0.001)}><use href="#${P}q${i}"/></g>`).join('')}<path d="M-3-4H9V130H-3Z" fill="${KRAFT}"/>${line('M3 8V28M3 44V64M3 80V100M3 112V122', THREAD, 3)}</g>`;
// the drum: kraft cardboard, vertical slits that move by steps, a brass pin
const drum = (P, x, y, k = 1) => { const W = 228; const g = 38; return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="124" cy="196" rx="138" ry="34" fill="#071F1D" opacity=".45"/>${box(106, 150, 16, 74, BRASS, 6)}<ellipse cx="114" cy="224" rx="52" ry="13" fill="${BRASS}"/><path d="M0 34V150A114 30 0 0 0 ${W} 150V34Z" fill="url(#${P}k)"/><ellipse cx="114" cy="34" rx="114" ry="30" fill="#5C4120"/><ellipse cx="114" cy="38" rx="100" ry="23" fill="#33240F"/>${line('M114 34V14', BRASS, 9)}${dot(114, 12, 9, BRASS)}<clipPath id="${P}c"><path d="M4 40V146A114 30 0 0 0 224 146V40A114 30 0 0 1 4 40Z"/></clipPath><g clip-path="url(#${P}c)"><g${mv(P, 'turn', 0.9, 'steps(3)')}>${span(-1, 6).map((i) => { const cx = i * g + 18; const v = (cx - 114) / 114; const dy = 30 * Math.sqrt(Math.max(0, 1 - v * v)); return box(cx - 5, 60 + dy, 10, 62, '#241907', 5); }).join('')}</g></g>${line('M0 34A114 30 0 0 0 228 34', '#E5C08A', 4)}</g>`; };
// the circle that waits
const ring = (P, x, y, r, col) => `<g transform="translate(${r1(x)} ${r1(y)})"><g${mv(P, 'ring', 1.6, 'linear')}><path d="M0-${r}A${r} ${r} 0 1 1-${r} 0" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/></g></g>`;
// the red linen thread, always between two blocks of the figure
const thread = (y, x0 = 56, x1 = 1144) => line(`M${x0} ${y}q${r1((x1 - x0) / 4)} 7 ${r1((x1 - x0) / 2)} 0t${r1((x1 - x0) / 2)} 0`, THREAD, 4.5) + dot(x0, y, 7, THREAD) + dot(x1, y, 7, THREAD);
// a sheet of the workshop, with its folded corner: numbers and words are written on it
const sheet = (x, y, w, h, fill = PAGE) => `<path d="M${x + 6} ${y + 8}h${w}v${h}h-${w}z" fill="#071F1D" opacity=".38"/><path d="M${x} ${y}h${w}v${h - 24}l-24 24h-${w - 24}z" fill="${fill}" stroke="${EDGE}" stroke-width="2"/><path d="M${x + w} ${y + h - 24}h-24v24z" fill="${EDGE}"/>`;
const tile = (c, x, y, w, h, label, fill) => art(c, sheet(x, y, w, h, fill)) + mid(c, x + w / 2, y + 50, label, w - 20, { size: 35, fill: INK2 });
const tick = (c, x, y, col, k = 1) => line(`M${r1(c.X(x) - 13 * k)} ${r1(y)}l${r1(10 * k)} ${r1(11 * k)} ${r1(17 * k)}-${r1(24 * k)}`, col, 7 * k);
// the table: painted wood seen from slightly above, a lighter front edge; nothing under the words
const table = (P, H) => box(0, 0, 1200, H, `url(#${P}t)`) + box(0, H - 16, 1200, 16, DARK) + box(0, H - 19, 1200, 4, '#3D8078');
const head = (c, t, H, P) => open(H, t.title, t.alt) + `<defs>${defs(P)}</defs>` + table(P, H);
const title = (c, t) => mid(c, 600, 96, t.title, 1120, { size: c.rtl ? 54 : 53, weight: 800 }) + mid(c, 600, 152, t.header, 1120, { size: 36, weight: 600, fill: BRASS });
const foot = (c, H, note) => mid(c, 600, H - 48, note, 1120, { size: 36, weight: 600, fill: ONT2 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'fe0'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${defs(P)}</defs>` + table(P, H);
  // the strip of pictures climbs along the edge, the flip book plays, the drum turns
  let a = line('M868 640Q850 420 884 250T900 60', THREAD, 4.5) + book(P, 922, 58, 208) + span(0, 3).map((i) => page(P, 884 + i * 74, 372 - i * 4, 66, i * 2, ['p', 'o', 'g', 'p'][i])).join('') + drum(P, 926, 466, 0.8);
  s += art(c, a) + say(c, 56, 100, t.eyebrow, 740, { size: 34, fill: BRASS });
  t.title.forEach((l, i) => { s += say(c, 52, 244 + i * 116, l, 800, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 474, t.subtitle[0], 760, { size: 42 }) + say(c, 56, 532, t.subtitle[1], 760, { size: 42, fill: WARM }) + say(c, 56, 614, 'symloop.com', 300, { size: 31, fill: ONT2 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. five versions, twenty people ───────────────────────────────────────
// a kite so coarse that only blocks are left
const COARSE = [[3], [2, 3, 4], [1, 2, 3, 5], [0, 1, 3, 4, 5, 6], [1, 3, 4, 5], [2, 3, 4], [3], [2], [1]].map((L, j) => L.map((i) => box(12 + i * 11, 10 + j * 11, 11.4, 11.4, INK)).join('')).join('');
export function versions(t, rtl, s0 = VE_DEF) {
  const c = ctx(rtl); const P = 'fe1'; const css = [base(P)]; const Q = states(VE).map((q) => ({ q, r: versionsOf(q) })); const on = toggler(P, css, s0, VE); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const CW = 220; const X = (i) => 160 + i * CW; const yb = 410; const W = [76, 98, 122, 150, 176];
  const Y1 = 670; const RH = 126; const yK = Y1 + 4 * RH + 62; const yT = yK + 46; const H = yT + 2 * 172 + 92;
  let s = head(c, t, H, P) + title(c, t);
  VE.forEach((v, i) => { const w = W[i]; const x = X(i) - w / 2; const y = yb - w * PH; const yes = when((z) => z.q[v]); const no = when((z) => !z.q[v]);
    s += num(c, X(i), yb + 62, v, { size: 46, anchor: 'middle' }) + num(c, X(i), yb + 108, `${dec(l, RATE[v])} Mbit/s`, { size: 34, anchor: 'middle', fill: ONT2 });
    s += on(yes, art(c, leaf(P, x, y, w, 5, ['g', 'o', 'p', 'p', 'p'][i])) + tick(c, X(i) - room(t.on) * 9 - 24, yb + 146, MINT, 0.9) + mid(c, X(i) + 14, yb + 160, t.on, CW - 50, { size: 36, fill: MINT }), ` data-on="${v}"`);
    s += on(no, art(c, gap(x, y, w)) + mid(c, X(i), yb + 160, t.off, CW - 10, { size: 36, fill: WARM }), ` data-off="${v}"`); });
  s += art(c, thread(Y1 - 74)) + mid(c, 600, Y1 - 22, t.people, 1110, { size: 36 });
  const G = {}; const put = (key, list, inner) => { (G[key] ||= { list, inner: '', n: 0 }).inner += inner; G[key].n += 1; };
  PEOPLE.forEach((p, i) => { const x = 50 + (i % 5) * CW; const y = Y1 + 10 + Math.floor(i / 5) * RH; s += art(c, box(x, y, CW - 10, RH - 14, '#0F3B38', 10, ' stroke="#4E8C83" stroke-width="2"')) + num(c, x + 146, y + 52, dec(l, p[0]), { size: 42, anchor: 'middle' }) + num(c, x + 146, y + 94, p[1], { size: 34, anchor: 'middle', fill: ONT2 });
    ['good', 'less', 'stop'].forEach((k) => { const L = Q.filter((z) => z.r.rows[i] === k); if (!L.length) return; const key = k + L.map((z) => VE.map((v) => +z.q[v]).join('')).join();
      put(key, L.map((z) => z.q), k === 'good' ? page(P, x + 14, y + 10, 70, i, 'p') : k === 'less' ? `<g transform="translate(${x + 14} ${y + 10}) scale(.7)"><use href="#${P}g"/>${COARSE}</g>` : gap(x + 14, y + 10, 70) + ring(P, x + 49, y + 54, 17, WARM)); }); });
  Object.entries(G).forEach(([key, g]) => { s += on(g.list, art(c, g.inner), ` data-${key.slice(0, 4)}="${g.n}"`); });
  // the key of the three signs
  const KX = c.rtl ? [130, 470, 860] : [90, 420, 890]; [page(P, 0, -36, 40, 5), `<g transform="translate(0 -36) scale(.4)"><use href="#${P}g"/>${COARSE}</g>`, gap(0, -36, 40, '#8FB8AF', 3) + ring(P, 20, -11, 10, WARM)].forEach((d, i) => { s += art(c, `<g transform="translate(${KX[i]} ${yK})">${d}</g>`) + say(c, KX[i] + 56, yK + 4, t.key[i], 380, { size: 36 }); });
  t.box.forEach((b, i) => { s += tile(c, 48 + (i % 2) * 561, yT + Math.floor(i / 2) * 172, 543, 152, b, i === 3 ? OCHRE : PAGE); });
  const at = (i) => [48 + (i % 2) * 561 + 271, yT + Math.floor(i / 2) * 172 + 130]; const val = (i, f, col, w = (n) => n) => [...new Set(Q.map((z) => f(z.r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, ...at(i), w(n), { size: 74, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); });
  val(0, (r) => r.watch, PINE); val(1, (r) => r.stop, RED); val(2, (r) => r.less, INK); val(3, (r) => r.size, INK, (n) => `${big(l, n)}${t.unit ? ` ${t.unit}` : ''}`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the evening of the premiere ────────────────────────────────────────
export function premiere(t, rtl, v0 = PR.def) {
  const c = ctx(rtl); const P = 'fe2'; const css = [base(P)]; const KS = span(PR.min, PR.max, PR.step); const on = maker(P, css, 'data-v', v0); const l = t.l;
  const Y0 = 452; const w = 74; const PX = 106; const PY = 108; const CX = (i) => 74 + (i % 10) * PX; const yA = Y0 + 34; const yB = yA + 5 * PY + 108; const y1 = yB + 34 + PY + 40; const H = y1 + 156 + 96;
  let s = head(c, t, H, P) + title(c, t) + art(c, drum(P, 972, 176, 0.62));
  s += mid(c, 600, 388, t.cap, 1110, { size: 36, weight: 600, fill: BRASS }) + say(c, 60, Y0, t.no, 760, { size: 38 }) + say(c, 60, yB, t.yes, 760, { size: 38 });
  const frame = (y) => box(56, y, 1088, PY + 4, '#0E3A36', 10, ` stroke="${BRASS}" stroke-width="5"`);
  s += art(c, frame(yA) + frame(yB + 34)) + art(c, thread(yB - 62));
  const cards = (rate, y0) => { const n = rate / 100; const f = Math.floor(n); const rest = n - f; const y = (i) => y0 + 8 + Math.floor(i / 10) * PY + (i > 9 ? 12 : 0); return span(0, f - 1).map((i) => page(P, CX(i), y(i), w, i, i > 9 ? 'o' : 'p')).join('') + (rest > 0.001 ? box(CX(f), y(f), w * rest, w * PH, f > 9 ? OCHRE : PAGE, 2, ` stroke="${EDGE}" stroke-width="1.5"`) : ''); };
  KS.forEach((n) => { const q = premiereOf(n); s += on(n, num(c, 440, 302, big(l, n), { size: 108, anchor: 'end', fill: WARM }) + art(c, cards(q.all, yA) + cards(q.near, yB + 34)) + say(c, 1140, Y0, q.wait ? t.full : q.full ? t.just : t.ok, 440, { size: 38, anchor: 'end', fill: q.full ? WARM : MINT }), ` data-c="${q.all}:${q.near}:${q.wait}"`); });
  s += say(c, 1140, yB, t.ok, 440, { size: 38, anchor: 'end', fill: MINT });
  [252, 302].forEach((y, i) => { s += say(c, 474, y, t.unit[i], 420, { size: 44 }); });
  t.box.forEach((b, i) => { s += art(c, sheet(48 + i * 374, y1, 356, 156, i === 1 ? OCHRE : PAGE)); });
  return s + capLine(c, t, y1) + KS.map((n) => { const q = premiereOf(n); return on(n, [q.all, q.near, q.wait].map((v, i) => num(c, 226 + i * 374, y1 + 142, big(l, v), { size: 62, anchor: 'middle', fill: [INK, PINE, RED][i] })).join('')); }).join('') + foot(c, H, t.foot) + close(css, P);
}
const capLine = (c, t, y1) => t.box.map((b, i) => { const [a, z] = halves(b); return mid(c, 226 + i * 374, y1 + (z ? 40 : 58), a, 340, { size: 34, fill: INK2 }) + (z ? mid(c, 226 + i * 374, y1 + 78, z, 340, { size: 34, fill: INK2 }) : ''); }).join('');
// a label cut in two lines of similar length
const halves = (w) => { if (room(w) < 17) return [w, '']; const W = w.split(' '); let best = [w, '']; let d = 1e9; for (let i = 1; i < W.length; i += 1) { const a = W.slice(0, i).join(' '); const b = W.slice(i).join(' '); const k = Math.abs(room(a) - room(b)); if (k < d) { d = k; best = [a, b]; } } return best; };

// ── 3. a record of eight fields ───────────────────────────────────────────
export function droits(t, rtl, k0 = WO_DEF) {
  const c = ctx(rtl); const P = 'fe3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y0 = 292; const CW = 280; const RH = 214; const y1 = Y0 + 2 * RH + 14; const y2 = y1 + 176; const PT = 218; const H = y2 + 3 * PT + 78;
  let s = head(c, t, H, P) + title(c, t) + art(c, sheet(56, 180, 1088, 88, OCHRE));
  WO.forEach((k) => { s += on(k, mid(c, 600, 238, WON[l][k], 1040, { size: 44, weight: 800, fill: INK }), ` data-wo="${k}"`); });
  FI.forEach((f, i) => { const x = 48 + (i % 4) * CW; const y = Y0 + Math.floor(i / 4) * RH; s += art(c, box(x, y, CW - 16, RH - 14, '#0F3B38', 12, ' stroke="#4E8C83" stroke-width="2"')) + mid(c, x + 132, y + 46, FIN[l][f], CW - 26, { size: 36 });
    const yes = WO.filter((k) => droitsOf(k).known.includes(f)); const no = WO.filter((k) => !yes.includes(k));
    s += on(yes, art(c, leaf(P, x + 16, y + 66, 92, i, ['p', 'o', 'g'][i % 3])) + say(c, x + 117, y + 138, t.yes, 130, { size: 33, fill: MINT }), ` data-known="${f}"`);
    s += on(no, art(c, gap(x + 16, y + 66, 92, WARM)) + num(c, x + 62, y + 148, '?', { size: 60, anchor: 'middle', fill: WARM }) + say(c, x + 117, y + 138, t.no, 130, { size: 33, fill: WARM }), ` data-miss="${f}"`); });
  s += tile(c, 48, y1, 543, 152, t.known) + tile(c, 609, y1, 543, 152, t.verdict);
  t.heads.forEach((h, i) => { const y = y2 + i * PT; s += art(c, sheet(48, y, 1104, PT - 22, [PAGE, GREY, OCHRE][i])) + mid(c, 600, y + 52, h, 1060, { size: 36, fill: RED }); });
  WO.forEach((k) => { const q = droitsOf(k); s += on(k, num(c, 319, y1 + 132, q.n, { size: 76, anchor: 'middle', fill: INK }) + mid(c, 880, y1 + 126, q.go ? t.go : t.stop, 500, { size: 60, weight: 800, fill: q.go ? PINE : RED }) + DO[l][k].map((A, i) => { const Z = A.filter(Boolean); return Z.map((w, j) => mid(c, 600, y2 + i * PT + 128 + (j - (Z.length - 1) / 2) * 50, w, 1070, { size: 40, weight: 600, fill: INK })).join(''); }).join(''), ` data-n="${q.n}:${q.go ? 'go' : 'wait'}" data-do="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. one pile of pages per week ─────────────────────────────────────────
export function catalogue(t, rtl, v0 = CA.def) {
  const c = ctx(rtl); const P = 'fe4'; const css = [base(P)]; const KS = span(CA.min, CA.max, CA.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const yC = 416; const yB = yC + 330; const K = 2.65; const X = (w) => 84 + w * 20; const y1 = yB + 92; const H = y1 + 156 + 96;
  let s = head(c, t, H, P).replace('</defs>', `<pattern id="${P}s" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="${PAGE}"/><rect y="5.5" width="16" height="2.5" fill="#A99F8A"/></pattern></defs>`) + title(c, t) + art(c, book(P, 1000, 184, 118));
  s += say(c, 60, yC, t.chart, 900, { size: 37 }) + art(c, box(56, yB, 1088, 12, KRAFT, 4)) + [0, 13, 26, 39, 52].map((w) => num(c, X(w) + 7, yB + 54, w, { size: 34, anchor: 'middle', fill: ONT2 })).join('');
  t.box.forEach((b, i) => { s += art(c, sheet(48 + i * 374, y1, 356, 156, i === 2 ? OCHRE : PAGE)); });
  s += capLine(c, t, y1);
  KS.forEach((h) => { const q = catalogueOf(h); const u = t.unit(h); const bars = span(0, YEAR).map((w) => { const n = left(h, w); return n > 0 ? `M${X(w)} ${yB}v-${r1(n * K)}h14v${r1(n * K)}z` : ''; }).join('');
    s += on(h, num(c, 250, 306, h, { size: 116, anchor: 'end', fill: WARM }) + say(c, 284, 252, u[0], 640, { size: 44 }) + say(c, 284, 302, u[1], 640, { size: 44 }) + art(c, `<path d="${bars}" fill="url(#${P}s)"/>` + (q.never || q.weeks > YEAR ? '' : line(`M${X(q.weeks) + 24} ${yB - 4}v-190`, THREAD, 5) + `<path d="M${X(q.weeks) + 24} ${yB - 194}l40 14-40 16z" fill="${THREAD}"/>`))
      + (q.never ? mid(c, 226, y1 + 138, t.never, 330, { size: 52, weight: 800, fill: PINE }) : num(c, 226, y1 + 142, q.weeks, { size: 66, anchor: 'middle', fill: RED })) + num(c, 600, y1 + 142, `${q.seen}${t.h ? ` ${t.h}` : ''}`, { size: 66, anchor: 'middle', fill: INK }) + num(c, 974, y1 + 142, `${q.add}${t.h ? ` ${t.h}` : ''}`, { size: 66, anchor: 'middle', fill: INK }), ` data-c="${q.never ? 'never' : q.weeks}:${q.seen}:${q.add}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. the pages before the first image ───────────────────────────────────
// seven small ink marks on a page of 100 by 126
const MARK = {
  compte: line('M22 34H78M22 56H78M22 78H58', INK, 6) + dot(74, 92, 9, INK),
  adresse: line('M18 40H82V86H18ZM18 40L50 66 82 40', INK, 6),
  formule: line('M20 30H80V48H20ZM20 56H80V74H20Z', INK, 6) + box(20, 82, 60, 20, INK),
  profil: line('M18 36H82V90H18Z', INK, 6) + line('M30 54H70M30 72H54', INK, 6),
  gouts: line('M24 34l7 8 12-16M24 60l7 8 12-16M24 86l7 8 12-16', INK, 6) + line('M56 38H78M56 64H78M56 90H78', INK, 6),
  notif: `<path d="M50 24c-17 0-20 15-20 30 0 14-6 18-10 24H80c-4-6-10-10-10-24 0-15-3-30-20-30Z" fill="${INK}"/>` + dot(50, 90, 9, INK),
  intro: line('M24 32H76V92H24Z', INK, 6) + line('M36 48H64M36 62H64M36 76H52', INK, 5),
};
export function etapes(t, rtl, s0 = ST_DEF) {
  const c = ctx(rtl); const P = 'fe5'; const css = [base(P)]; const Q = states(ST).map((q) => ({ q, r: etapesOf(q) })); const on = toggler(P, css, s0, ST); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const Y0 = 214; const w = 104; const X = (i) => 190 + i * 118; const yR = Y0 + 236; const RH = 84; const y1 = yR + 7 * RH + 26; const H = y1 + 156 + 96;
  let s = head(c, t, H, P) + title(c, t);
  // the strip: a kraft cover, seven places, the first picture of the film
  s += art(c, line(`M60 ${Y0 + 150}H1140`, THREAD, 5) + box(52, Y0, 112, 141, KRAFT, 4, ' stroke="#7E5A2E" stroke-width="3"') + line(`M66 ${Y0 + 12}V${Y0 + 129}`, THREAD, 5, ' stroke-dasharray="14 12"') + page(P, 1026, Y0, 112, 6)) + mid(c, 122, Y0 + 194, t.open, 190, { size: 34, fill: ONT2 }) + mid(c, 1082, Y0 + 194, t.film, 150, { size: 34, fill: ONT2 });
  ST.forEach((k, i) => { const y = yR + i * RH; const yes = when((z) => z.q[k]); const no = when((z) => !z.q[k]); const [sec, tap] = COST[k]; const paid = PAID.includes(k);
    s += art(c, box(48, y, 1104, RH - 12, i % 2 ? '#13443F' : '#0F3B38', 10)) + say(c, 118, y + 50, STN[l][k], 470, { size: 37 }) + num(c, 662, y + 50, `${sec}`, { size: 38, anchor: 'end' }) + say(c, 672, y + 50, t.s, 40, { size: 34, fill: ONT2 }) + num(c, 762, y + 50, tap, { size: 38, anchor: 'end' }) + say(c, 772, y + 50, t.taps(tap), 116, { size: 34, fill: ONT2 });
    s += on(yes, art(c, `<g transform="translate(${X(i)} ${Y0 + 8}) scale(${w / 100})"><g class="${P}-st"><use href="#${P}${['p', 'o', 'g'][i % 3]}"/><g>${MARK[k]}</g></g></g>`) + tick(c, 84, y + 36, MINT) + say(c, 1140, y + 50, paid ? t.stay : t.wait, 256, { size: 34, anchor: 'end', fill: paid ? BRASS : MINT }), ` data-on="${k}"`);
    s += on(no, art(c, gap(X(i), Y0 + 8, w)) + say(c, 1140, y + 50, t.off, 256, { size: 34, anchor: 'end', fill: WARM }) + art(c, line(`M72 ${y + 36}h24`, WARM, 6)), ` data-off="${k}"`); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 374, y1, 356, 156, b, i === 2 ? OCHRE : PAGE); });
  [[(r) => r.sec, watch, RED], [(r) => r.taps, (n) => n, INK], [(r) => r.wait.length, (n) => n, PINE]].forEach(([f, w2, col], i) => { [...new Set(Q.map((z) => f(z.r)))].forEach((n) => { s += on(when((z) => f(z.r) === n), num(c, 226 + i * 374, y1 + 134, w2(n), { size: 72, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (key, R) => (locale) => { const q = of(locale, key); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const versionsControls = toggles('versions', VE, VE_DEF);
export const premiereControls = range('premiere', PR);
export const droitsControls = choice('droits', WO, WO_DEF);
export const catalogueControls = range('catalogue', CA);
export const etapesControls = toggles('etapes', ST, ST_DEF);
