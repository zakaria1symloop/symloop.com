// Bespoke animated figures for the 2027 post "Créer un site de voyage" (a sand picture is laid colour after colour; the layer you
// forget cannot be added at the end; the photographs are only the top layer).
// One world: the workshop where pictures and bottles of coloured sand are made. A deep violet board, fields of saffron, rose,
// turquoise and chalk sand with a visible grain, black sand for the lines, tin funnels, a wooden stick, a raking light from the left.
//  coverArt():  the cover; a bottle with one layer missing, away from the title.
//  bocal():     reader-driven toggles (data-t-...: questions the page answers): a bottle of eight layers.
//  jour():      reader-driven range (data-v, the month): the path of the sun in two places, and a programme of eleven hours.
//  trace():     reader-driven choice (data-choice, the order of the stops): a tray of sand, a road drawn with a stick.
//  soiree():    reader-driven choice (data-choice, the city): a ring of twenty-four hours.
//  sac():       reader-driven toggles (data-t-...: content of the offline guide): a jar with a scale.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, words, QU, NQ, QU_DEF, PER, bocal as bocalOf, PLACES, PN, PROG, ROAD, VISIT, MEAL, MO, day21, dur, restOf, jour as jourOf,
  STOPS, OR_OPT, OR_DEF, ON, TOTAL, trace as traceOf, road, CI_OPT, CI_DEF, CN, OFFICE, clock, soiree as soireeOf, PK_OPT, PK_DEF, PKN, KG, NP, show, wait, sac as sacOf,
} from './sables-strings.mjs';

export const STRINGS = DRAWN;

const BOARD = '#2B1A57'; const BOARDD = '#1A0F3A'; const BOARDL = '#432C7E'; const CHALK = '#FBF7EE'; const BLACK = '#17101F'; const LILAC = '#D9CDF5'; const WOOD = '#B98A5A'; const WOODD = '#6E4A2A'; const TIN = '#C5CAD6'; const TIND = '#6C7288';
// sand: base, light grain, dark grain
const S = { y: ['#F4B21F', '#FFDD80', '#B97A06'], r: ['#EE5F92', '#FFB0C8', '#A92A5C'], t: ['#1FA796', '#7FE0D0', '#0B665C'], c: ['#F3EDDF', '#FFFFFF', '#B9AD98'], k: ['#221830', '#57466E', '#0C0713'], v: ['#7B57C9', '#B79BF0', '#4C2F92'] };

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: CHALK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: CHALK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: CHALK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const replay = (P, R, k, inner) => [['dp', 'drop .8s cubic-bezier(.3,.8,.4,1)'], ['dw', 'draw 1.8s ease-in-out']].filter(([q]) => inner.includes(`${P}-${q}`)).map(([q, a]) => `${R.map((z) => `${z} .${k} .${P}-${q}`).join(',')}{animation:${P}-${a} both}`).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const use = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const drop = (P, inner, d = 0) => `<g class="${P}-mv ${P}-dp"${d ? ` style="animation-delay:${r1(d)}s"` : ''}>${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-drop{0%{transform:translateY(-40px)}70%{transform:translateY(4px)}100%{transform:none}}@keyframes ${P}-run{to{stroke-dashoffset:-72}}@keyframes ${P}-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes ${P}-light{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}@keyframes ${P}-tap{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}@keyframes ${P}-glow{0%,100%{opacity:1}50%{opacity:.8}}`;

// ── sand ──────────────────────────────────────────────────────────────────
const patt = (P, ks) => ks.map((k) => `<pattern id="${P}-${k}" width="58" height="58" patternUnits="userSpaceOnUse"><path fill="${S[k][0]}" d="M0 0h58v58H0z"/><use href="#${P}-g1" stroke="${S[k][1]}"/><use href="#${P}-g2" stroke="${S[k][2]}"/></pattern>`).join('');
const DEFS = (P, ks, h = '') => `<path id="${P}-g1" d="M6 9h.1M21 4h.1M39 13h.1M52 6h.1M13 24h.1M30 29h.1M47 26h.1M4 38h.1M24 45h.1M41 42h.1M55 51h.1M15 54h.1M34 55h.1" stroke-width="3.6" stroke-linecap="round"/><path id="${P}-g2" d="M14 14h.1M30 9h.1M46 17h.1M3 21h.1M22 19h.1M37 34h.1M53 36h.1M12 43h.1M31 48h.1M48 54h.1M8 57h.1M19 34h.1" stroke-width="3.2" stroke-linecap="round" opacity=".7"/>${patt(P, ks)}<linearGradient id="${P}-l"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><pattern id="${P}-b" width="90" height="90" patternUnits="userSpaceOnUse"><path fill="${BOARD}" d="M0 0h90v90H0z"/><path d="M12 20h.1M70 8h.1M44 52h.1M82 66h.1M22 78h.1" stroke="${BOARDL}" stroke-width="5" stroke-linecap="round"/><path d="M34 12h.1M58 34h.1M8 50h.1M64 80h.1" stroke="${BOARDD}" stroke-width="5" stroke-linecap="round"/></pattern>${h}`;
// an edge that a hand has poured: short unequal waves, drawn in relative coordinates
const wav = (L, a, seed, v) => { const n = Math.max(1, Math.round(Math.abs(L) / 82)); const st = r1(L / n); return span(0, n - 1).map((i) => { const b = r1((i % 2 ? -1 : 1) * a * (0.55 + (((seed * 7 + i * 5) % 9) / 9))); return v ? `q${b} ${r1(st / 2)} 0 ${st}` : `q${r1(st / 2)} ${b} ${st} 0`; }).join(''); };
const slab = (x, y, w, h, s = 1, a = 9) => `M${r1(x)} ${r1(y)}${wav(w, a, s)}${wav(h, a, s + 1, 1)}${wav(-w, a, s + 2)}${wav(-h, a, s + 3, 1)}z`;
// a field of sand: its shadow, its grain, and loose grains along the edge
const field = (P, d, k, sh = 1) => `${sh ? `<path d="${d}" transform="translate(7 9)" fill="${BLACK}" opacity=".4"/>` : ''}<path d="${d}" fill="url(#${P}-${k})" stroke="${S[k][0]}" stroke-width="6" stroke-dasharray="0 9" stroke-linecap="round"/>`;
const plot = (c, P, x, y, w, h, k, s = 1, a = 9) => field(P, slab(c.RX(x, w), y, w, h, s, a), k);
// a tin funnel, its tip at (x, y), and the sand that runs from it
const funnel = (P, x, y, k, fall, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${z})">${line(`M0-4V${r1(fall / z)}`, S[k][0], 9)}<path class="${P}-mv" d="M0-4V${r1(fall / z)}" stroke="${S[k][1]}" stroke-width="6" stroke-dasharray="4 14 7 11" stroke-linecap="round" style="animation:${P}-run .8s linear infinite"/><path d="M-84-124h168l-66 82 0 42h-36V-42z" fill="${TIN}" stroke="${TIND}" stroke-width="4" stroke-linejoin="round"/><path d="M-62-114h30l24 72v36h-6v-38z" fill="#fff" opacity=".6"/><ellipse cy="-124" rx="84" ry="17" fill="${S[k][0]}" stroke="${TIND}" stroke-width="5"/><path d="M-60-127q30-22 60-22t60 22q-60 16-120 0z" fill="${S[k][1]}"/></g>`;
const stick = (x, y, a, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${a}) scale(${z})"><path d="M8 14L30-268l14 1L20 10z" fill="${BLACK}" opacity=".35"/><path d="M0 0l12-272q8-8 16 0L10 4z" fill="${WOOD}" stroke="${WOODD}" stroke-width="3" stroke-linejoin="round"/><path d="M6-20l13-244" stroke="#E5C69B" stroke-width="3"/></g>`;
const bowl = (x, y, k, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${z})"><ellipse cx="7" cy="12" rx="62" ry="40" fill="${BLACK}" opacity=".4"/><ellipse rx="60" ry="38" fill="${TIN}" stroke="${TIND}" stroke-width="4"/><ellipse cy="-3" rx="48" ry="28" fill="${S[k][2]}"/><path d="M-46-2q16-34 46-34t46 34q-46 34-92 0z" fill="${S[k][0]}"/><path d="M-26-10q10-16 26-18" stroke="${S[k][1]}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const qm = (c) => (c.rtl ? '؟' : '?');

const ground = (c, t, H, P, ks, h) => open(H, t.title, t.alt) + `<defs>${DEFS(P, ks, h)}</defs><path fill="url(#${P}-b)" d="M0 0h1200v${H}H0z"/><path fill="url(#${P}-l)" d="M0 0h1200v${H}H0z"/>` + one(c, 60, 96, t.title, 1080, { size: c.rtl ? 58 : 60, font: 'serif', weight: c.rtl ? 800 : 600 }) + one(c, 60, 154, t.header, 1080, { size: 36, weight: 600, fill: S.y[1] }) + field(P, slab(c.RX(60, 1080), 180, 1080, 9, 4, 4), 'y', 0);
const foot = (c, H, note) => rect(c, 0, H - 74, 1200, 74, BOARDD) + one(c, 60, H - 26, note, 1090, { size: 34, weight: 600, fill: LILAC });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const COLS = ['y', 'r', 't', 'c'];

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'sb0'; const H = 670; const X0 = 800; const cx = c.X(1000); let s = open(H, t.title.join(' '), t.subtitle.join(' '));
  s += `<defs>${DEFS(P, ['y', 'r', 't', 'c', 'k', 'v'], `<clipPath id="${P}-cl"><path d="M${cx - 38} 208h76v36q0 26 34 46 46 28 46 86v196q0 40-40 40h-156q-40 0-40-40V376q0-58 46-86 34-20 34-46z"/></clipPath>`)}</defs><path fill="${BOARD}" d="M0 0h1200v${H}H0z"/>`;
  // a sand picture fills the side: dunes laid colour after colour, and the bottle in front of them
  const pw = 1200 - X0; const px = c.RX(X0, pw); const dune = (y, k, i) => field(P, `M${px} ${H}V${y}${span(0, 3).map((j) => `q${pw / 8} ${(j + i) % 2 ? 34 : -40} ${pw / 4} 0`).join('')}V${H}z`, k, 0);
  s += rect(c, X0, 0, pw, H, `url(#${P}-v)`) + `<g class="${P}-mv" style="animation:${P}-glow 6s ease-in-out infinite"><circle cx="${c.X(1112)}" cy="104" r="62" fill="url(#${P}-c)" stroke="${S.c[0]}" stroke-width="6" stroke-dasharray="0 9" stroke-linecap="round"/></g>` + dune(330, 'y', 0) + dune(438, 'r', 1) + dune(548, 't', 0) + rect(c, X0 - 12, 0, 14, H, BOARD) + rect(c, X0, 0, 9, H, BLACK);
  s += `<ellipse cx="${cx + 12}" cy="616" rx="136" ry="20" fill="${BLACK}" opacity=".45"/><g clip-path="url(#${P}-cl)"><path fill="${BOARDD}" d="M${cx - 130} 200h260v420h-260z"/>${[[540, 80, 'c'], [470, 74, 'k'], [320, 78, 't'], [240, 84, 'r']].map(([y, h, k], i) => field(P, slab(cx - 140, y, 280, h, i + 2, 12), k, 0)).join('')}${line(`M${cx - 130} 400${wav(260, 14, 3)}M${cx - 130} 468${wav(260, 12, 5)}`, LILAC, 5, ' stroke-dasharray="3 14"')}</g>`;
  s += say(c, 1000, 456, qm(c), { size: 66, weight: 800, fill: CHALK, anchor: 'middle' }) + `<path d="M${cx - 38} 208h76v36q0 26 34 46 46 28 46 86v196q0 40-40 40h-156q-40 0-40-40V376q0-58 46-86 34-20 34-46z" fill="none" stroke="${CHALK}" stroke-width="7"/>` + line(`M${cx - 98} 360q2-34 30-50M${cx - 100} 390v150`, '#fff', 9, ' opacity=".7"') + rect(c, 956, 198, 88, 16, CHALK, ' rx="8"') + funnel(P, cx, 176, 'r', 70, 0.86);
  s += one(c, 60, 96, t.eyebrow, 700, { size: 34, weight: 700, fill: LILAC });
  const three = t.title.length > 2; t.title.forEach((l, i) => { s += one(c, 56, (three ? 214 : 250) + i * (three ? 112 : 136), l, 740, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  s += field(P, slab(c.RX(60, 200), 480, 200, 9, 3, 4), 'y', 0) + one(c, 60, 542, t.subtitle[0], 720, { size: 38, weight: 700 }) + one(c, 60, 592, t.subtitle[1], 720, { size: 38, weight: 700, fill: S.y[1] }) + one(c, 60, 644, 'symloop.com', 300, { size: 32, weight: 700, fill: LILAC });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. a bottle of eight layers ───────────────────────────────────────────
export function bocal(t, rtl, s0 = QU_DEF) {
  const c = ctx(rtl); const P = 'sb1'; const css = [base(P)]; const ALLS = states(QU); const on = toggler(P, css, s0, QU); const l = t.l; const h = 126; const yb = 1486; const bx = 290; const cx = c.X(bx); const top = yb - NQ * h; const H = 1870;
  const glass = `M${cx - 44} 322h88v52q0 24 40 44 120 34 120 118V${yb - 34}q0 40-40 40h-328q-40 0-40-40V${top + 58}q0-84 120-118 40-20 40-44z`;
  let s = ground(c, t, H, P, ['y', 'r', 't', 'c'], `<clipPath id="${P}-cl"><path d="${glass}"/></clipPath>`);
  s += `<ellipse cx="${cx + 14}" cy="${yb + 8}" rx="226" ry="26" fill="${BLACK}" opacity=".5"/><path d="${glass}" fill="${BOARDD}" opacity=".75"/>`;
  const wave = (i) => wav(440, 13, i * 3 + 2);
  let g = ''; let side = '';
  QU.forEach((k, i) => { const y = yb - (i + 1) * h; const A = ALLS.filter((q) => q[k]); const B = ALLS.filter((q) => !q[k]); const kc = COLS[i % 4]; const m = y + h / 2;
    // each layer reaches under the one below, which is drawn after it: nothing is left between them
    const X = cx - 220; const poured = `<path d="M${X} ${y}${wave(i)}V${y + h + 26}H${X}z" fill="url(#${P}-${kc})"/>${line(`M${X} ${y}${wave(i)}`, S[kc][1], 6, ' stroke-dasharray="0 10"')}`;
    g = on(A, drop(P, poured), ` data-ok="${k}"`) + on(B, `<path d="M${X} ${y}${wave(i)}V${y + h + 26}H${X}z" fill="${BOARDD}"/>${line(`M${X} ${y}${wave(i)}`, LILAC, 5, ' stroke-dasharray="3 14"')}`, ` data-bad="${k}"`) + g;
    side += on(A, `<circle cx="${cx}" cy="${m + 8}" r="33" fill="${CHALK}"/>` + num(c, bx, m + 22, i + 1, { size: 40, anchor: 'middle', fill: BLACK }) + line(`M${c.X(bx + 212)} ${m + 8}H${c.X(556)}`, S[kc][0], 7) + tick(c.X(600), m + 8, 18, S.y[1], 9) + one(c, 640, m, t.name[k], 520, { size: 40, weight: 800 }) + one(c, 640, m + 46, t.yes, 520, { size: 34, weight: 600, fill: S.y[1] }));
    side += on(B, mid(c, bx, m + 34, qm(c), 80, { size: 78, weight: 800 }) + line(`M${c.X(bx + 212)} ${m + 8}H${c.X(556)}`, LILAC, 4, ' stroke-dasharray="2 13"') + mid(c, 600, m + 26, qm(c), 60, { size: 52, weight: 800, fill: S.r[1] }) + one(c, 640, m, t.name[k], 520, { size: 40, weight: 600, fill: LILAC }) + one(c, 640, m + 46, t.no, 520, { size: 34, weight: 600, fill: S.r[1] })); });
  s += `<g clip-path="url(#${P}-cl)">${g}</g>` + `<path d="${glass}" fill="none" stroke="${CHALK}" stroke-width="9"/>` + mv(P, 'light 7s ease-in-out infinite', line(`M${cx - 178} ${top + 120}V${yb - 80}M${cx - 150} ${top + 150}V${yb - 420}`, '#fff', 11, ' opacity=".5"')) + `<rect x="${cx - 60}" y="308" width="120" height="22" rx="11" fill="${CHALK}"/>` + side;
  s += funnel(P, cx, 330, 'y', 74, 0.9) + bowl(c.X(560), 296, 'r', 0.9) + bowl(c.X(720), 296, 't', 0.9) + bowl(c.X(880), 296, 'c', 0.9) + stick(c.X(1010), 372, rtl ? -30 : 30, 0.62);
  // the count: open questions, messages, days
  const y1 = 1532; s += plot(c, P, 40, y1, 1120, 230, 'c', 5, 8) + each(on, ALLS, (q) => bocalOf(q).left, (n) => { const msg = Math.ceil(n / PER); const lab = (x, v, w, f, wd) => num(c, x, y1 + 126, v, { size: 104, anchor: 'middle', fill: f }) + mid(c, x, y1 + 188, w, wd, { size: 34, weight: 700, fill: BLACK });
    const T = l === 'ar' ? ['سؤال مفتوح', 'رسائل', 'أيام قبل القرار'].map((w, i) => [n > 2 && n < 11 ? 'أسئلة مفتوحة' : n === 2 ? 'سؤالان مفتوحان' : w, msg > 2 ? 'رسائل' : msg === 2 ? 'رسالتان' : 'رسالة', msg + 1 > 2 ? 'أيام قبل القرار' : msg + 1 === 2 ? 'يومان قبل القرار' : 'يوم قبل القرار'][i]) : [s2(l, n, ...t.open), s2(l, msg, ...t.msg), s2(l, msg + 1, ...t.day)];
    return lab(230, n, T[0], 370, S.r[2]) + lab(560, msg, T[1], 250, BLACK) + lab(908, msg + 1, T[2], 440, BLACK); }, (n) => ` data-open="${n}" data-msg="${Math.ceil(n / PER)}" data-days="${Math.ceil(n / PER) + 1}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. the path of the sun, twice ─────────────────────────────────────────
export function jour(t, rtl, v0 = MO.def) {
  const c = ctx(rtl); const P = 'sb2'; const css = [base(P)]; const KS = span(MO.min, MO.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const K = 66; const H = 1660; const Q = KS.map((m) => ({ m, ...jourOf(m) }));
  let s = ground(c, t, H, P, ['y', 'r', 't', 'c', 'k'], '');
  s += Q.map((q) => on(q.m, one(c, 60, 276, day21(l, q.m), 620, { size: 66, weight: 800, font: 'serif' }))).join('') + one(c, 1140, 272, t.prog, 520, { size: 38, weight: 700, fill: LILAC, anchor: 'end' });
  PLACES.forEach((p, i) => { const y0 = 312 + i * 628; const yh = y0 + 426; const k = i ? 'r' : 'y'; const ink = S[k];
    s += `<path d="${slab(30, y0, 1140, 596, i + 3, 6)}" fill="${BOARDD}" opacity=".8"/>` + one(c, 64, y0 + 66, PN[l][p], 470, { size: 46, weight: 800, fill: ink[1] });
    // the arc: as wide as the day, as high as the sun at noon
    s += Q.map((q) => { const w = (q[p].day / 60) * K; const h = r1(q[p].up * 2.9); const a = r1(w / 2); const T = 34; const d = `M${600 - a} ${yh}A${a} ${h} 0 0 1 ${600 + a} ${yh}H${r1(600 + a - T)}A${r1(a - T)} ${r1(h - T)} 0 0 0 ${r1(600 - a + T)} ${yh}z`;
      return on(q.m, `<path d="M${r1(600 - a)} ${yh}A${a} ${h} 0 0 1 ${r1(600 + a)} ${yh}z" fill="${ink[0]}" opacity=".16"/>` + field(P, d, k, 0) + `<circle class="${P}-mv" style="animation:${P}-glow 5s ease-in-out infinite" cx="600" cy="${r1(yh - h + T / 2)}" r="31" fill="${ink[1]}" stroke="${BLACK}" stroke-width="5"/>` + line(`M${r1(600 - a)} ${yh + 4}v118M${r1(600 + a)} ${yh + 4}v118`, ink[1], 5, ' stroke-dasharray="2 12"'), ` data-w="${q[p].day}"`); }).join('');
    s += Q.map((q) => on(q.m, one(c, 64, y0 + 122, `${dur(l, q[p].day)} ${t.day}`, 620, { size: 42, weight: 800 }) + one(c, 1136, y0 + 66, restOf(l, q[p].rest), 560, { size: 42, weight: 800, anchor: 'end', fill: CHALK }) + (q[p].rest < 0 ? line(`M${c.X(1136) - 16} ${y0 + 108}l-32 32m0-32l32 32`.replace(/^M(-?[\d.]+)/, (_, v) => `M${rtl ? +v + 48 : v}`), S.r[1], 9) : tick(c.X(1136) + (rtl ? 26 : -30), y0 + 122, 20, S.t[1], 9)), ` data-${p}="${q[p].rest}"`)).join('');
    // the horizon and one mark for each hour, counted from noon
    s += line(`M44 ${yh}H1156`, CHALK, 6) + `<path d="${span(-8, 8).map((j) => `M${600 + j * K} ${yh + 5}v${j ? 15 : 24}`).join('')}" stroke="${CHALK}" stroke-width="4"/>`;
    // the programme, eleven hours, in the middle of the day
    const yb = yh + 44; let x = 600 - (PROG * K) / 2; [[ROAD / 2, 't', ''], [VISIT / 2, 'c', ''], [MEAL, 'k', t.meal], [VISIT / 2, 'c', ''], [ROAD / 2, 't', '']].forEach(([n, kc, w], j) => { const wd = n * K; s += `<rect x="${r1(x + 1.5)}" y="${yb}" width="${r1(wd - 3)}" height="66" fill="url(#${P}-${kc})" stroke="${S[kc][0]}" stroke-width="5" stroke-dasharray="0 9" stroke-linecap="round"/>`; const lab = [t.road, t.visit, w, t.visit, t.road][j]; if (j !== 2) s += text({ ...c, X: (v) => v }, r1(x + wd / 2), yb + 46, lab, { size: j === 0 || j === 4 ? 35 : 38, weight: 800, fill: BLACK, anchor: 'middle' }); else s += text({ ...c, X: (v) => v }, r1(x + wd / 2), yb + 112, lab, { size: 34, weight: 700, fill: CHALK, anchor: 'middle' }) + line(`M${r1(x + wd / 2)} ${yb + 70}v12`, CHALK, 4); x += wd; }); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. a road drawn with a stick ──────────────────────────────────────────
const AT = { P: [0, 0], R: [24, 33], G: [80.7, 41], O: [150, 0], V: [61.3, -35] };
const SIGN = {
  P: 'M0-34v52M-20-16h40M-32 4q4 30 32 32q28-2 32-32M0-34a7 7 0 1 0 .1 0',
  R: 'M-34 30h68M-26 22v-44M0 22v-44M26 22v-26M-34-28h44',
  G: 'M-36 30l8-56 14 10 8 46M36 30l-8-60-14 16-8 44M-2 30q8-14 0-28t2-26',
  O: 'M0 32q6-24-2-46M-2-14q-20-16-32 0M-2-14q20-16 32 0M-2-14q-16 2-20 20M-2-14q16 2 20 20M-34 34h68',
  V: 'M-34 32v-26l18-16 18 16v26zM2 32V-6l16-16 16 16v38zM-20 32v-14h8v14M18 6h.1',
};
const curve = (a, b, bend) => { const [x, y] = a; const [u, v] = b; const mx = (x + u) / 2 - (v - y) * bend; const my = (y + v) / 2 + (u - x) * bend; const p = (k) => [(1 - k) ** 2 * x + 2 * k * (1 - k) * mx + k * k * u, (1 - k) ** 2 * y + 2 * k * (1 - k) * my + k * k * v]; let L = 0; for (let i = 0; i < 40; i += 1) { const [q, w] = p(i / 40); const [e, f] = p((i + 1) / 40); L += Math.hypot(e - q, f - w); } return { d: `M${r1(x)} ${r1(y)}Q${r1(mx)} ${r1(my)} ${r1(u)} ${r1(v)}`, L, p }; };
const BEND = { PR: 0.08, PG: -0.1, PO: 0.02, PV: -0.08, RG: 0.08, RO: -0.05, RV: 0.06, GO: 0.1, GV: 0.06, OV: 0.08 }; const PUT = { PR: 0.5, PG: 0.72, PO: 0.76, PV: 0.55, RG: 0.5, RO: 0.6, RV: 0.74, GO: 0.55, GV: 0.66, OV: 0.5 };
export function trace(t, rtl, k0 = OR_DEF) {
  const c = ctx(rtl); const P = 'sb3'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1700; const Z = 6; const pos = (k) => [c.X(150 + AT[k][0] * Z), 650 - AT[k][1] * Z];
  let s = ground(c, t, H, P, ['y', 'r', 't', 'c', 'k'], `<linearGradient id="${P}-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9B07E"/><stop offset="1" stop-color="${WOODD}"/></linearGradient>`);
  const y0 = 232; const hh = 790; s += rect(c, 38, y0 + 12, 1136, hh, BLACK, ' opacity=".45" rx="16"') + rect(c, 30, y0, 1140, hh, `url(#${P}-w)`, ' rx="16"') + rect(c, 56, y0 + 26, 1088, hh - 52, `url(#${P}-y)`, ` stroke="${WOODD}" stroke-width="5"`) + line(`M70 ${y0 + 80}${wav(1060, 20, 2)}M70 ${y0 + 120}${wav(1060, 20, 2)}M70 ${y0 + 712}${wav(1060, 20, 5)}M70 ${y0 + 672}${wav(1060, 20, 5)}`, S.y[2], 5, ' opacity=".45"');
  s += OR_OPT.map((k) => { const q = traceOf(k); const legs = span(0, 4).map((i) => { const [a, b] = [q.path[i], q.path[i + 1]]; const id = BEND[a + b] === undefined ? b + a : a + b; const flip = id !== a + b; const bend = (rtl ? -1 : 1) * BEND[id] * (flip ? -1 : 1); const cv = curve(pos(a), pos(b), bend); const min = road(a, b); const st = cv.L / (min / 5); const f = flip ? 1 - PUT[id] : PUT[id]; return { ...cv, min, st, at: cv.p(f), i }; });
    return on(k, legs.map((e) => line(e.d, S.y[1], 30) + line(e.d, S.y[2], 24) + `<path class="${P}-mv ${P}-dw" pathLength="1" d="${e.d}" fill="none" stroke="${BLACK}" stroke-width="18" stroke-linecap="round" stroke-dasharray="1" style="animation-delay:${r1(e.i * 0.35)}s"/>` + line(e.d, CHALK, 9, ` stroke-dasharray="0 ${Math.round(e.st * 1000) / 1000}" stroke-dashoffset="${r1(-e.st / 2)}"`)).join('') + legs.map((e) => { const [x, y] = e.at; return `<rect x="${r1(x - 52)}" y="${r1(y - 29)}" width="104" height="58" rx="10" fill="${CHALK}" stroke="${BLACK}" stroke-width="4"/>` + num(c, c.X(x), y + 14, e.min, { size: 40, anchor: 'middle', fill: BLACK }); }).join(''), ` data-min="${q.min}" data-legs="${legs.map((e) => e.min).join('+')}"`); }).join('');
  STOPS.forEach((z, i) => { const [x, y] = pos(z); const up = z === 'R' || z === 'G'; const k = ['t', 'c', 'r', 't', 'c'][i]; const ly = up ? y - 92 : y + 104; s += `<circle cx="${r1(x + 5)}" cy="${r1(y + 7)}" r="56" fill="${BLACK}" opacity=".35"/><circle cx="${r1(x)}" cy="${r1(y)}" r="54" fill="url(#${P}-${k})" stroke="${BLACK}" stroke-width="6"/><g transform="translate(${r1(x)} ${r1(y)}) scale(.95)">${line(SIGN[z], BLACK, 6.5)}</g>` + mid(c, c.X(x), ly, t.name[z], 300, { size: 44, weight: 800, fill: BLACK }); });
  // the order badge is drawn above the signs
  s += OR_OPT.map((k) => on(k, [...traceOf(k).o].map((z, i) => { const [x, y] = pos(z); const bx = z === 'V' ? x - 58 : x + 50; const by = z === 'V' ? y + 26 : y - 46; return `<circle cx="${r1(bx)}" cy="${r1(by)}" r="29" fill="${BLACK}" stroke="${CHALK}" stroke-width="4"/>` + num(c, c.X(bx), by + 14, i + 1, { size: 40, anchor: 'middle', fill: CHALK }); }).join(''))).join('');
  s += mv(P, 'tap 4s ease-in-out infinite', stick(c.X(1010), 930, rtl ? -52 : 52, 0.72));
  const y1 = 1070; s += OR_OPT.map((k) => { const q = traceOf(k); const W = 1080; const w = (q.min / TOTAL) * W; return on(k, one(c, 60, y1 + 48, ON[l][k], 660, { size: 50, weight: 800, font: 'serif' }) + one(c, 1140, y1 + 46, t.of, 420, { size: 36, weight: 700, fill: LILAC, anchor: 'end' }) + plot(c, P, 60, y1 + 84, w, 96, 'k', 2, 5) + plot(c, P, 60 + w + 4, y1 + 84, W - w - 4, 96, 't', 4, 5) + one(c, 60, y1 + 252, dur(l, q.min), 520, { size: 58, weight: 800 }) + one(c, 60, y1 + 302, t.road, 500, { size: 38, weight: 700, fill: LILAC }) + one(c, 1140, y1 + 252, dur(l, q.left), 540, { size: 58, weight: 800, fill: S.t[1], anchor: 'end' }) + one(c, 1140, y1 + 302, t.left, 500, { size: 38, weight: 700, fill: S.t[1], anchor: 'end' }), ` data-left="${q.left}"`); }).join('');
  s += `<g>${OR_OPT.map((k) => { const q = traceOf(k); return on(k, plot(c, P, 40, y1 + 354, 1120, 156, q.more ? 'r' : 'c', 6, 7) + (q.more ? one(c, 84, y1 + 452, `+ ${dur(l, q.more)}`.replace('+ ', rtl ? '' : '+ '), 560, { size: 62, weight: 800, fill: BLACK }) + one(c, 1116, y1 + 448, t.more, 520, { size: 40, weight: 800, fill: BLACK, anchor: 'end' }) : tick(c.X(114), y1 + 432, 26, BLACK, 12) + one(c, 170, y1 + 448, t.best, 950, { size: 44, weight: 800, fill: BLACK })), ` data-more="${q.more}"`); }).join('')}</g>`;
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a ring of twenty-four hours ────────────────────────────────────────
const range = (c, l, x, y, a, b, o) => (c.rtl ? say(c, x, y, `من ${clock(l, a)} إلى ${clock(l, b)}`, o) : say(c, x, y, `${clock(l, a)} – ${clock(l, b)}`, o));
const pol = (cx, cy, r, h) => { const a = (h / 24) * 2 * Math.PI; return [r1(cx + r * Math.sin(a)), r1(cy - r * Math.cos(a))]; };
const band = (cx, cy, r, R, a, b) => { const big = b - a > 12 ? 1 : 0; const p = pol(cx, cy, R, a); const q = pol(cx, cy, R, b); const u = pol(cx, cy, r, b); const v = pol(cx, cy, r, a); return `M${p.join(' ')}A${R} ${R} 0 ${big} 1 ${q.join(' ')}L${u.join(' ')}A${r} ${r} 0 ${big} 0 ${v.join(' ')}z`; };
export function soiree(t, rtl, k0 = CI_DEF) {
  const c = ctx(rtl); const P = 'sb4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1560; const cx = 600; const cy = 720; let s = ground(c, t, H, P, ['y', 'r', 't', 'c', 'k'], '');
  s += `<circle cx="${cx + 8}" cy="${cy + 12}" r="470" fill="${BLACK}" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="470" fill="${BOARDD}"/>`;
  s += field(P, `M${cx} ${cy - 392}a392 392 0 1 1-.1 0zM${cx} ${cy - 318}a318 318 0 1 0 .1 0z`, 'k', 0) + field(P, band(cx, cy, 318, 392, ...OFFICE), 't', 0);
  // the night of the ring: hours outside, a mark for each
  s += `<path d="${span(0, 23).map((h) => { const [x, y] = pol(cx, cy, 398, h); const [u, v] = pol(cx, cy, h % 3 ? 408 : 418, h); return `M${x} ${y}L${u} ${v}`; }).join('')}" stroke="${CHALK}" stroke-width="5"/>` + span(0, 21, 3).map((h) => { const [x, y] = pol(cx, cy, 444, h); return num(c, c.X(x), y + 13, h, { size: 38, anchor: 'middle' }); }).join('');
  s += `<circle cx="${cx}" cy="${cy}" r="270" fill="none" stroke="${BOARDL}" stroke-width="74"/>`;
  s += CI_OPT.map((k) => { const q = soireeOf(k); const a = q.a; const b = q.b <= q.a ? q.b + 24 : q.b; 
    const both = q.common ? line(span(q.from, q.to).map((h) => { const [x, y] = pol(cx, cy, 236, h); const [u, v] = pol(cx, cy, 390, h); return `M${x} ${y}L${u} ${v}`; }).join(''), CHALK, 7) : '';
    return on(k, drop(P, field(P, band(cx, cy, 233, 307, a, b), 'r', 0)) + both + mid(c, 600, cy - 156, t.from, 330, { size: 36, weight: 600, fill: LILAC }) + mid(c, 600, cy - 96, CN[l][k], 400, { size: rtl && k === 'alger' ? 46 : 58, weight: 800, font: 'serif' }) + range(c, l, 600, cy - 26, q.a, q.b, { size: rtl ? 44 : 48, weight: 800, fill: S.r[1], anchor: 'middle' }) + mid(c, 600, cy + 24, q.next ? t.next : t.same, 420, { size: 34, weight: 600, fill: S.r[1] }) + mid(c, 600, cy + 114, String(q.common), 200, { size: 80, weight: 800, fill: S.t[1] }), ` data-common="${q.common}" data-a="${q.a}" data-b="${q.b}"`); }).join('');
  // the two stripes are named under the ring
  const y1 = 1226; const cell = (x, k, w, sub) => plot(c, P, x, y1 + 6, 62, 48, k, 3, 5) + one(c, x + 84, y1 + 44, w, 440, { size: 40, weight: 800 }) + (sub ? one(c, x + 84, y1 + 92, sub, 440, { size: 36, weight: 700, fill: LILAC }) : '');
  s += cell(70, 't', t.office, '') + range(c, l, 154, y1 + 92, ...OFFICE, { size: 38, weight: 700, fill: S.t[1] }) + cell(640, 'r', t.eve, '') + CI_OPT.map((k) => { const q = soireeOf(k); return on(k, range(c, l, 724, y1 + 92, q.a, q.b, { size: 38, weight: 700, fill: S.r[1] })); }).join('');
  const w = (q) => (l === 'ar' ? (q.common === 5 ? 'ساعات مشتركة' : q.common === 2 ? 'ساعتان مشتركتان' : 'ساعة مشتركة') : s2(l, q.common, ...t.both));
  const y2 = 1352; s += CI_OPT.map((k) => { const q = soireeOf(k); return on(k, plot(c, P, 40, y2, 1120, 112, q.common ? 't' : 'c', 5, 7) + (q.common ? unit(c, 84, y2 + 76, q.common, w(q), { size: 62, usize: 40, fill: BLACK }) + one(c, 1116, y2 + 72, t.no, 700, { size: l === 'ar' ? 38 : 34, weight: 700, fill: BLACK, anchor: 'end' }) : unit(c, 84, y2 + 76, q.common, w(q), { size: 62, usize: 40, fill: BLACK }) + one(c, 1116, y2 + 74, `${l === 'ar' ? words.hAr(q.wait) : `${q.wait} h`} ${t.wait}`, 640, { size: 42, weight: 800, fill: S.r[2], anchor: 'end' })), ` data-wait="${q.wait}"`); }).join('');
  s += CI_OPT.map((k) => { const q = soireeOf(k); return on(k, mid(c, 600, cy + 158, w(q), 330, { size: 34, weight: 700, fill: S.t[1] })); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a jar with a scale ─────────────────────────────────────────────────
export function sac(t, rtl, s0 = PK_DEF) {
  const c = ctx(rtl); const P = 'sb5'; const css = [base(P)]; const ALLS = states(PK_OPT); const on = toggler(P, css, s0, PK_OPT); const l = t.l; const H = 1690; const K = 2.5; const yb = 1330; const bx = 318; const cx = c.X(bx); const wJ = 380; const CK = { tx: 'c', ph: 'y', a1: 'r', a2: 'c', ca: 't', fi: 'v' };
  const x0 = cx - wJ / 2; const yt = yb - 330 * K; const jar = `M${x0 + 118} ${yt - 60}h144v24q0 20 70 26 48 6 48 40V${yb - 26}q0 30-30 30H${x0 + 30}q-30 0-30-30V${yt + 30}q0-34 48-40 70-6 70-26z`;
  let s = ground(c, t, H, P, ['y', 'r', 't', 'c', 'k', 'v'], `<clipPath id="${P}-cl"><path d="${jar}"/></clipPath>`);
  s += `<ellipse cx="${cx + 12}" cy="${yb + 6}" rx="206" ry="24" fill="${BLACK}" opacity=".5"/><path d="${jar}" fill="${BOARDD}"/>`;
  // a sand rests on the ones already chosen below it: its height is its weight
  let g = ''; PK_OPT.forEach((k, i) => { const below = PK_OPT.slice(0, i); const f = (q) => Math.round(below.reduce((z, p) => z + (q[p] ? KG[p] : 0), 0) * 100) / 100; const L = ALLS.filter((q) => q[k]); g += each(on, L, f, (v) => { const h = Math.max(KG[k] * K, 7); const y = yb - v * K - h; const fd = `<rect x="${x0}" y="${r1(y)}" width="${wJ}" height="${r1(h + 1)}" fill="url(#${P}-${CK[k]})"/>${line(`M${x0} ${r1(y + 2)}${wav(wJ, Math.min(5, h / 6), i + 2)}`, S[CK[k]][1], 5, ' stroke-dasharray="0 10"')}`; return drop(P, fd) + (h > 40 ? `<circle cx="${cx}" cy="${r1(y + h / 2)}" r="${h > 60 ? 27 : 20}" fill="${CHALK}" stroke="${BLACK}" stroke-width="3"/>` + num(c, bx, y + h / 2 + (h > 60 ? 13 : 12), i + 1, { size: h > 60 ? 38 : 34, anchor: 'middle', fill: BLACK }) : ''); }, () => ` data-in="${k}"`); });
  s += `<g clip-path="url(#${P}-cl)">${g}</g><path d="${jar}" fill="none" stroke="${CHALK}" stroke-width="9"/>` + mv(P, 'light 7s ease-in-out infinite', line(`M${x0 + 34} ${yt + 60}V${yb - 60}`, '#fff', 11, ' opacity=".45"')) + `<rect x="${cx - 88}" y="${yt - 76}" width="176" height="22" rx="11" fill="${CHALK}"/>`;
  s += [0, 100, 200, 300].map((m) => { const y = yb - m * K; const D = rtl ? 1 : -1; const X = cx + D * (wJ / 2 + 8); return line(`M${X} ${y}h${D * 22}`, CHALK, 5) + num(c, bx - wJ / 2 - 40, y + 13, m, { size: 36, weight: 700, anchor: 'end' }); }).join('') + one(c, 34, yt - 30, t.mb, 170, { size: 34, weight: 700, fill: LILAC });
  s += funnel(P, cx, yt - 82, 'y', 62, 0.92);
  // what is inside, what is left outside
  PK_OPT.forEach((k, i) => { const y = 236 + i * 182; const A = ALLS.filter((q) => q[k]); const B = ALLS.filter((q) => !q[k]); const v = nf(l, show(KG[k])); const ik = k === 'fi' ? CHALK : BLACK; const row = (ok) => (ok ? plot(c, P, 580, y, 580, 158, CK[k], i + 1, 6) : `<path d="${slab(c.RX(580, 580), y, 580, 158, i + 1, 6)}" fill="none" stroke="${LILAC}" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>`) + `<circle cx="${c.X(640)}" cy="${y + 52}" r="32" fill="${ok ? BLACK : 'none'}" stroke="${ok ? BLACK : LILAC}" stroke-width="4"/>` + num(c, 640, y + 66, i + 1, { size: 40, anchor: 'middle', fill: ok ? CHALK : LILAC }) + one(c, 692, y + 66, PKN[l][k], 450, { size: 36, weight: 800, fill: ok ? ik : LILAC }) + unit(c, 692, y + 128, v, t.mb, { size: 46, usize: 36, fill: ok ? ik : LILAC }) + one(c, 1130, y + 126, ok ? t.in : t.out, 260, { size: 34, weight: 700, anchor: 'end', fill: ok ? ik : S.r[1] });
    s += on(A, row(1), ` data-row="${k}"`) + on(B, row(0), ` data-no="${k}"`); });
  const y1 = 1400; s += plot(c, P, 40, y1, 1120, 176, 'c', 5, 7) + each(on, ALLS, (q) => sacOf(q).mb, (mb) => { const sec = sacOf(ALLS.find((q) => sacOf(q).mb === mb)).sec; return unit(c, 84, y1 + 92, nf(l, show(mb)), t.mb, { size: 80, usize: 44, fill: BLACK }) + one(c, 1116, y1 + 86, wait(l, sec), 560, { size: l === 'ar' ? 50 : 60, weight: 800, anchor: 'end', fill: S.r[2] }); }, (mb) => ` data-mb="${mb}"`) + each(on, ALLS, (q) => sacOf(q).n, (n) => one(c, 84, y1 + 146, `${n} ${l === 'ar' ? (n > 2 ? 'محتويات' : n === 2 ? 'محتويان' : 'محتوى') : s2(l, n, ...t.tick)} ${t.of}`.replace(/^2 (?=محتويان)/, ''), 520, { size: 36, weight: 700, fill: BLACK }), (n) => ` data-n="${n}"`) + one(c, 1116, y1 + 146, t.time, 520, { size: 36, weight: 700, anchor: 'end', fill: BLACK });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const choice = (key, opts, def) => (locale) => { const q = (CONTROLS[locale] || CONTROLS.fr)[key]; return { type: 'choice', label: q.label, options: opts.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const toggles = (key, opts, def) => (locale) => { const q = (CONTROLS[locale] || CONTROLS.fr)[key]; return { type: 'toggles', label: q.label, options: opts.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const bocalControls = toggles('bocal', QU, QU_DEF);
export const jourControls = (locale) => { const q = (CONTROLS[locale] || CONTROLS.fr).jour; return { type: 'range', label: q.label, min: MO.min, max: MO.max, step: MO.step, default: MO.def, format: q.format, readout: q.say }; };
export const traceControls = choice('trace', OR_OPT, OR_DEF);
export const soireeControls = choice('soiree', CI_OPT, CI_DEF);
export const sacControls = toggles('sac', PK_OPT, PK_DEF);
