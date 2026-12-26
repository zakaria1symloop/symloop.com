// Bespoke animated figures for the 2027 post "Créer une bibliothèque numérique" (a shell without its label is only pretty; a scan
// without its record is only a picture).
// One world: a naturalist's shell cabinet seen straight from above. Shallow drawers lined with deep sea-green felt, Mediterranean
// shells in mother-of-pearl greys with a faint pink and green, white labels with a coral or black border, brass holders and pins,
// cotton wool, a loupe, and once a beach of wet sand.
//  coverArt():  the cover; an open drawer, away from the title.
//  finesse():   reader-driven choice (data-choice, dots per inch): a tiny shell and a letter in the real pixels of the scanner.
//  tiroir():    reader-driven toggles (data-t-...: work done): twelve shells, standing with a label or face down on cotton.
//  plateau():   reader-driven range (data-v, characters read correctly): a tray of one hundred shells and a page of 2,000 signs.
//  maree():     reader-driven range (data-v, pages opened): two waves on the same scale, one follows the reader.
//  portes():    reader-driven choice (data-choice, the kind of document): a cabinet front with six small drawers.
// A state never relies on colour alone: a figure, a sign or a word goes with it. Animation is CSS only. A reader-driven state only
// switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open, esc } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, s2, nf, pc, FI_OPT, FI_DEF, finesse as finesseOf, LOOK, TI_OPT, TI_DEF, DOCS, NDOC, foundBy, tiroir as tiroirOf, PL, OCC, plateau as plateauOf, PG, MA, BOOK, WHOLE, WAIT, maree as mareeOf, DOORS, PO_OPT, PO_DEF, OPEN, DN, PW, portes as portesOf,
} from './coquillier-strings.mjs';

export const STRINGS = DRAWN;

const INK = '#13201F'; const CARD = '#F4F7F6'; const FELT = '#0E4B50'; const FELTD = '#093438'; const FELTL = '#17646A'; const DEEP = '#06262A'; const MUTE = '#4C5D5D'; const PEARL = '#E3E8E6'; const SHADE = '#A9B7B5'; const LINE = '#6F817F'; const BRASS = '#C9A24E'; const BRASSD = '#76591F'; const CORAL = '#BE3527'; const CORALL = '#FF9D8C'; const SAND = '#C9CDC4'; const SANDW = '#98A5A0';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => { const s = text(c, r1(x), r1(y), str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o); return o.hand && !c.rtl ? s.replace('style="', 'style="font-style:italic;') : s; };
// a text is checked against the room it has; overflows are reported to globalThis.__optOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const chars = (c, width, sz, wt) => Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0))));
const fit = (c, str, width, sz, wt) => { const per = chars(c, width, sz, wt); if (room(str) > per && globalThis.__optOver) globalThis.__optOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: INK, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
const para = (c, x, y, str, width, n, lead, o = {}) => { const per = chars(c, width, o.size || 34, o.weight || 500); const L = [[]]; String(str).split(' ').forEach((w) => { const cur = L[L.length - 1]; if (room([...cur, w].join(' ')) > per && cur.length) L.push([w]); else cur.push(w); }); if (L.length > n && globalThis.__optOver) globalThis.__optOver.push(`${L.length} lines>${n} | ${str}`); return L.map((q, i) => say(c, x, y + i * lead, q.join(' '), { size: 34, weight: 500, fill: INK, ...o })).join(''); };
// numbers keep their left-to-right order in Arabic; a number and its unit are one text, so that they can never touch or overlap
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: INK, ...o, anchor: flip }).replace('direction="rtl"', 'direction="ltr"'); };
const unit = (c, x, y, v, u, o = {}) => { const q = { size: 40, weight: 800, fill: INK, ...o }; return say(c, x, y, '@', q).replace('@', `${esc(v)}\u00a0<tspan font-size="${o.usize || Math.max(34, r1(q.size * 0.5))}">${esc(u)}</tspan>`); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-sl{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}.${P}-sl{transition:transform .7s cubic-bezier(.3,.8,.4,1)}.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const replay = (P, R, k) => `${R.map((q) => `${q} .${k} .${P}-dp`).join(',')}{animation:${P}-drop .7s cubic-bezier(.3,.8,.4,1) both}`;
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`); if (inner.includes(`${P}-dp`)) css.push(replay(P, R, k)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
// toggles: one rule per state, naming only the toggles that matter
const rulesOf = (opts, list) => { const same = (a, b, o) => opts.every((p) => (p === o ? !!a[p] !== !!b[p] : !!a[p] === !!b[p])); const free = opts.filter((o) => list.every((q) => list.some((z) => same(q, z, o)))); const use = opts.filter((o) => !free.includes(o)); return list.length === 2 ** opts.length ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`); if (inner.includes(`${P}-dp`)) css.push(replay(P, R, k)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

const rect = (c, x, y, w, h, fill, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const drop = (P, inner, d = 0) => `<g class="${P}-mv ${P}-dp" style="animation-delay:${r1(d)}s">${inner}</g>`;
const KEYS = (P) => `@keyframes ${P}-drop{0%{transform:translateY(-34px) rotate(-6deg)}65%{transform:translateY(3px)}100%{transform:none}}@keyframes ${P}-turn{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}@keyframes ${P}-slide{0%,100%{transform:translate(0,0)}50%{transform:translate(9px,-7px)}}@keyframes ${P}-tide{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--d,8px))}}@keyframes ${P}-foam{0%,100%{opacity:1}50%{opacity:.78}}`;

// ── the shells, each drawn inside a box of about 120 around its centre ────
const pol = (cx, cy, r, a) => [r1(cx + r * Math.sin((a * Math.PI) / 180)), r1(cy - r * Math.cos((a * Math.PI) / 180))];
const pts = (L) => L.map(([x, y]) => `${x} ${y}`).join('L');
const FAN = (() => { const n = 11; const w = 144 / n; let d = 'M-11 46L'; const A = span(0, n).map((i) => pol(0, 44, 92 - Math.abs(i - n / 2) * 4.4, -72 + i * w)); d += A[0].join(' '); A.slice(1).forEach(([x, y]) => { d += `A8 8 0 0 1 ${x} ${y}`; }); d += 'L11 46Q0 56-11 46z'; const ribs = span(1, n - 1).map((i) => { const [x, y] = A[i]; const [u, v] = pol(0, 44, 11, -72 + i * w); return `M${u} ${v}L${x} ${y}`; }).join(''); return { d, ribs }; })();
const arcs = (cx, cy, R, a) => R.map((r) => { const [x, y] = pol(cx, cy, r, -a); const [u, v] = pol(cx, cy, r, a); return `M${x} ${y}A${r} ${r} 0 0 1 ${u} ${v}`; }).join('');
const STAR = span(0, 4).map((i) => { const a = i * 72; const L = span(0, 6).map((j) => pol(0, 0, 14 + j * 6.4, a - (3 + 7 * Math.sin((j / 6) * 3)))); const R = span(0, 6).map((j) => pol(0, 0, 14 + j * 6.4, a + (3 + 7 * Math.sin((j / 6) * 3)))); return [...L, ...R].map(([x, y]) => `M${x} ${y}h.1`).join(''); }).join('');
const TW = [[0, 13, 17], [15, 18, 22], [35, 24, 28], [59, 30, 33]];
// [outline, details in dark, details in light, tint]
const SHELL = {
  peigne: [`${FAN.d}M-11 46l-17-2 4-14 11 4zM11 46l17-2-4-14-11 4z`, FAN.ribs + arcs(0, 44, [40, 58, 72], 50), '', 'p'],
  cone: ['M-6-58Q0-64 6-58L14-46Q38-42 38-30Q34 14 4 58Q0 62-4 58Q-34 14-38-30Q-38-42-14-46z', 'M-37-30Q0-16 37-30M-14-46Q0-40 14-46M-9-54Q0-50 9-54M4 57Q18 10 20-22', 'M-31-6Q-8 4 14-2M-24 14Q-6 22 10 17M-17 32Q-4 38 5 34', 'n'],
  porcelaine: ['M0-56C30-56 42-26 42 2C42 34 24 56 0 56C-24 56-42 34-42 2C-42-26-30-56 0-56z', `M3-54C-7-20-7 22 4 54${span(-4, 4).map((i) => `M-2 ${i * 11}l-11-2M6 ${i * 11}l11 2`).join('')}`, 'M-30-16C-32 4-28 24-20 36', 'p'],
  turritelle: [`M0-62${TW.map(([y, a, b]) => `L${r1(a * 0.62)} ${y - 44}Q${r1(b * 0.86)} ${y - 36} ${r1(b * 0.7)} ${y - 26}`).join('')}Q30 50 4 60Q-22 58-23 33${[...TW].reverse().map(([y, a, b]) => `L-${r1(b * 0.7)} ${y - 26}Q-${r1(b * 0.86)} ${y - 36}-${r1(a * 0.62)} ${y - 44}`).join('')}z`, TW.map(([y, , b]) => `M-${r1(b * 0.7)} ${y - 26}Q0 ${y - 17} ${r1(b * 0.7)} ${y - 26}`).join('') + 'M2 58Q-8 44 8 36Q18 40 17 48', TW.map(([y, a]) => `M-${r1(a * 0.5)} ${y - 36}Q0 ${y - 30} ${r1(a * 0.5)} ${y - 36}`).join(''), 'n'],
  couteau: ['M-12-60Q0-64 12-60Q17 0 13 58Q0 64-13 58Q-9 0-12-60z', 'M-10-36Q2-42 13-38M-10-12Q2-18 14-14M-11 12Q2 6 14 10M-12 36Q2 30 13 34', 'M-6-52Q-2 0-7 50', 'g'],
  murex: ['M-4-62L2-46 16-54 14-38 36-40 26-24 48-14 30-6 42 10 22 10 22 24 10 24Q8 44 5 62L-4 62Q-4 40-8 26L-24 28-20 12-42 12-30-4-48-14-28-22-36-40-16-36-16-54z', 'M-16-34Q0-24 18-36M-28-20Q0-6 28-22M-26 0Q-4 14 24 4M2 8Q14 12 8 24M4 12Q-6 30 0 58', 'M-18-10Q-4-2 10-6', 'p'],
  patelle: [`M${pts(span(0, 21).map((i) => { const a = (i * 360) / 22; const k = i % 2 ? 0.94 : 1; return [r1(54 * k * Math.sin((a * Math.PI) / 180)), r1(-45 * k * Math.cos((a * Math.PI) / 180))]; }))}z`, `${span(0, 10).map((i) => { const a = (i * 360) / 11; return `M${r1(9 * Math.sin((a * Math.PI) / 180))} ${r1(-8 * Math.cos((a * Math.PI) / 180) - 4)}L${r1(50 * Math.sin((a * Math.PI) / 180))} ${r1(-41 * Math.cos((a * Math.PI) / 180))}`; }).join('')}M-30 0a30 25 0 1 0 60 0a30 25 0 1 0-60 0`, 'M-7-4a7 6 0 1 0 14 0a7 6 0 1 0-14 0', 'g'],
  oursin: ['M-54 0a54 54 0 1 0 108 0a54 54 0 1 0-108 0z', 'M-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0', '', 'p', STAR],
  os: ['M0-62C20-54 27-26 27 4C27 36 14 58 0 62C-14 58-27 36-27 4C-27-26-20-54 0-62z', 'M-18 30Q0 12 18 30M-20 16Q0-4 20 16M-20 0Q0-22 20 0M-18-16Q0-38 18-16', 'M-19-26C-24 4-20 34-8 50', 'g'],
  moule: ['M-6-60C16-62 34-34 32 4C30 36 16 58 0 60C-20 58-30 36-26 8C-22-20-18-46-6-60z', 'M-6-56C10-40 20-14 18 10C16 32 8 48 0 56M-6-56C2-36 8-10 6 14C5 32 2 44-2 54', 'M-14-26C-20 4-18 28-10 44', 's'],
  telline: ['M-58 6C-50-26-18-44 8-42C36-40 58-16 58 4C54 26 26 38-6 36C-32 34-52 24-58 6z', 'M4-42C-20-14-34 8-44 24M4-42C-6-10-10 14-12 36M4-42C12-14 18 12 20 34M4-42C26-22 40 0 48 20', 'M-38 2C-14-22 26-22 46-4', 'p'],
  natice: ['M6-52C36-52 54-26 52 4C50 36 24 54-6 50C-36 46-52 22-46-2C-42-20-28-28-16-28C-18-42-8-52 6-52z', 'M-16-28C6-32 26-18 26 2C26 18 12 28-2 26C-16 24-22 12-18 2C-14-8 0-10 6-2M26 2C30 20 24 38 8 50', 'M8-42C28-40 40-22 41-4', 'n'],
};
const SK = Object.keys(SHELL);
const TINT = { p: '#F0DDDC', g: '#D8E6DD', n: '#E4E1D8', s: '#7E939C' };
const symbols = (P, ks = SK) => ks.map((k) => { const [o, d, l, t, dots] = SHELL[k]; return `<path id="${P}-o${k}" d="${o}"/><g id="${P}-s${k}"><use href="#${P}-o${k}" x="4" y="7" fill="${DEEP}" opacity=".5"/><use href="#${P}-o${k}" fill="${TINT[t]}" stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round"/><use href="#${P}-o${k}" fill="url(#${P}-n)"/>${line(d, t === 's' ? '#33474F' : LINE, 2.2, ' opacity=".8"')}${l ? line(l, '#fff', 4, ' opacity=".75"') : ''}${dots ? line(dots, CORAL, 5) : ''}</g>`; }).join('');
const DEFS = (P, h = '', ks = SK) => `<linearGradient id="${P}-n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3F5A5C" stop-opacity=".45"/></linearGradient><linearGradient id="${P}-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0DA9E"/><stop offset=".45" stop-color="${BRASS}"/><stop offset="1" stop-color="#8E6C2B"/></linearGradient><pattern id="${P}-f" width="46" height="46" patternUnits="userSpaceOnUse"><path fill="${FELT}" d="M0 0h46v46H0z"/><path d="M4 7l5 2M20 3l3 5M37 9l5-3M11 20l-4 4M28 17l5 1M42 25l-3 4M6 35l5-2M21 31l2 5M34 39l5 1M15 43l4-2" stroke="${FELTL}" stroke-width="2"/><path d="M13 9l3 3M30 7l-3 3M3 17l3-1M20 24l4 1M36 30l-3 2M12 32l1 4M27 43l3 1M43 41l1-3" stroke="${FELTD}" stroke-width="2.4"/></pattern>${symbols(P, ks)}${h}`;
const shell = (P, k, x, y, z = 1, turn = 0) => `<use href="#${P}-s${k}" transform="translate(${r1(x)} ${r1(y)})${turn ? ` rotate(${turn})` : ''}${z === 1 ? '' : ` scale(${z})`}"/>`;
// the same shell, face down: a dull hollow
const facedown = (P, k, x, y, z = 1, turn = 0) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${turn}) scale(${z})"><use href="#${P}-o${k}" fill="#8B9B99" stroke="#4E615F" stroke-width="3"/><use href="#${P}-o${k}" transform="scale(.74)" fill="#5D706E"/></g>`;
const cotton = (x, y, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${z})"><path d="M-74 14q-18-22 6-34q2-28 32-24q18-24 44-8q30-10 38 16q30 6 20 34q10 28-20 30q-14 24-42 12q-28 16-44-4q-34 4-34-22z" fill="#EDF2F0"/><path d="M-58-8q14-14 30-4M10-38q16-6 24 8M34 22q14-2 16-16M-44 30q14 6 22-4M-6 34q10 8 22 0" fill="none" stroke="#B9C7C4" stroke-width="3.5" stroke-linecap="round"/></g>`;
const pin = (x, y) => `<circle cx="${r1(x + 2)}" cy="${r1(y + 4)}" r="8" fill="${DEEP}" opacity=".45"/><circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="${BRASS}" stroke="${BRASSD}" stroke-width="2"/><circle cx="${r1(x - 2.5)}" cy="${r1(y - 2.5)}" r="2.4" fill="#fff"/>`;
// a label: white card, a thin double border, coral or black
const label = (c, x, y, w, h, col = CORAL, turn = 0) => `<g${turn ? ` transform="rotate(${turn} ${r1(c.X(x + w / 2))} ${r1(y + h / 2)})"` : ''}>${rect(c, x + 5, y + 8, w, h, DEEP, ' opacity=".45"')}${rect(c, x, y, w, h, CARD)}${rect(c, x + 8, y + 8, w - 16, h - 16, 'none', ` stroke="${col}" stroke-width="3.5"`)}${rect(c, x + 14, y + 14, w - 28, h - 28, 'none', ` stroke="${col}" stroke-width="1.4"`)}</g>`;
const tick = (x, y, s, col, w) => line(`M${r1(x - s)} ${r1(y)}l${r1(s * 0.75)} ${r1(s * 0.75)} ${r1(s * 1.3)}-${r1(s * 1.55)}`, col, w);
const lock = (x, y, z = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${z})"><path d="M-15-4v-14a15 15 0 0 1 30 0v14" fill="none" stroke="#4D605D" stroke-width="7"/><rect x="-24" y="-6" width="48" height="38" rx="4" fill="${BRASS}" stroke="${BRASSD}" stroke-width="3"/><path d="M0 8v12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
const ground = (c, t, H, P, h, ks) => open(H, t.title, t.alt) + `<defs>${DEFS(P, h, ks)}</defs><path fill="url(#${P}-f)" d="M0 0h1200v${H}H0z"/>` + label(c, 36, 32, 1128, 158, INK) + one(c, 72, 102, t.title, 1050, { size: c.rtl ? 54 : 56, font: 'serif', weight: c.rtl ? 800 : 600 }) + one(c, 72, 158, t.header, 1050, { size: 36, weight: 600, fill: CORAL, hand: 1 }) + pin(56, 52) + pin(1144, 52);
const foot = (c, H, note) => rect(c, 0, H - 72, 1200, 72, DEEP) + rect(c, 0, H - 78, 1200, 6, BRASS) + one(c, 60, H - 25, note, 1090, { size: 34, weight: 600, fill: CARD });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
const strip = (c, x, y, w, h) => rect(c, x, y, w, h, '#B9C6C3') + rect(c, x, y, Math.min(w, h) === w ? 4 : w, Math.min(w, h) === w ? h : 4, '#F1F5F3');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'cq0'; const H = 670; const X0 = 772; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + `<defs>${DEFS(P)}</defs>` + rect(c, 0, 0, 1200, H, '#E9EFED');
  s += `<path fill="url(#${P}-f)" d="M${rtl ? 0 : X0} 0h428v${H}h-428z"/>` + strip(c, X0, 0, 14, H);
  // three columns of compartments of unequal height, one shell in each, and the empty label that waits for its four answers
  const cell = (x, y, w, h) => rect(c, x, y, w, h, FELTD, ' opacity=".55"') + rect(c, x + 6, y + 8, w - 6, h - 8, `url(#${P}-f)`);
  const box = [['peigne', 796, 16, 188, 196, 1.12, -6], ['turritelle', 996, 16, 88, 196, 1.3, 4], ['couteau', 1096, 16, 88, 196, 1.36, -5], ['oursin', 1052, 224, 132, 150, 1.02, 0], ['murex', 796, 502, 132, 152, 1.08, 8], ['porcelaine', 940, 502, 112, 152, 1.04, -8], ['cone', 1064, 502, 120, 152, 1.06, 7], ['natice', 1052, 386, 132, 104, 0.8, 0]];
  box.forEach(([k, x, y, w, h, z, a], i) => { const g = shell(P, k, c.X(x + w / 2 + 3), y + h / 2 + 4, z, a); s += cell(x, y, w, h) + (i % 3 === 0 ? mv(P, `turn ${6 + i}s ease-in-out infinite`, g) : g); });
  s += cell(796, 224, 244, 266) + label(c, 810, 238, 220, 240, CORAL, rtl ? 2 : -2) + t.label.map((q, i) => one(c, 836, 292 + i * 50, q, 150, { size: 34, weight: 700, font: 'serif', hand: 1 }) + line(`M${c.X(836)} ${303 + i * 50}h${rtl ? -168 : 168}`, SHADE, 2)).join('') + pin(c.X(920), 246);
  s += one(c, 60, 96, t.eyebrow, 690, { size: 32, weight: 700, fill: MUTE });
  const lead = t.title.length > 2 ? 104 : 128; const y0 = t.title.length > 2 ? 206 : 236;
  t.title.forEach((l, i) => { s += one(c, 56, y0 + i * lead, l, 700, { size: t.titleSize, font: 'serif', weight: rtl ? 800 : 600 }); });
  s += rect(c, 60, 454, 150, 7, CORAL) + rect(c, 60, 465, 150, 2, CORAL) + one(c, 60, 522, t.subtitle[0], 690, { size: 38, weight: 700 }) + one(c, 60, 574, t.subtitle[1], 690, { size: 38, weight: 700, fill: CORAL }) + one(c, 60, 636, 'symloop.com', 300, { size: 32, weight: 700, fill: MUTE });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:50% 50%}${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the pixels of the scanner ──────────────────────────────────────────
// distance from a point to a stroke; a letter is a few strokes in a square of 0..1, and its height is exactly 1
const seg = (x, y, a, b, u, v) => { const dx = u - a; const dy = v - b; const k = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a - k * dx, y - b - k * dy); };
const ring = (x, y, cx, cy, rx, ry, from, to) => { const L = span(0, 22).map((i) => { const a = ((from + ((to - from) * i) / 22) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }); let m = 9; for (let i = 0; i < 22; i += 1) m = Math.min(m, seg(x, y, ...L[i], ...L[i + 1])); return m; };
const GLYPH = {
  'é': { w: 0.62, f: (x, y) => ring(x, y, 0.31, 0.68, 0.24, 0.265, 38, 360) < 0.055 || seg(x, y, 0.07, 0.68, 0.55, 0.68) < 0.045 || seg(x, y, 0.29, 0.25, 0.44, 0.06) < 0.055 },
  e: { w: 0.94, f: (x, y) => ring(x, y, 0.47, 0.5, 0.39, 0.42, 38, 360) < 0.08 || seg(x, y, 0.1, 0.5, 0.84, 0.5) < 0.062 },
  'ث': { w: 1.24, f: (x, y) => ring(x, y, 0.62, 0.58, 0.55, 0.35, 0, 180) < 0.062 || seg(x, y, 1.17, 0.5, 1.17, 0.6) < 0.062 || seg(x, y, 0.07, 0.5, 0.07, 0.6) < 0.062 || Math.hypot(x - 0.62, y - 0.07) < 0.07 || Math.hypot(x - 0.51, y - 0.27) < 0.07 || Math.hypot(x - 0.73, y - 0.27) < 0.07 },
};
// a tiny scallop in a square of 0..1: 0 outside, then four tones
const scallop = (x, y) => { const u = x - 0.5; const v = 0.93 - y; const r = Math.hypot(u, v); const a = Math.atan2(u, v); const lim = 0.87 - 0.12 * a * a + 0.018 * Math.cos(a * 17); if (y > 0.8 && y < 0.95 && Math.abs(u) < 0.24 - (0.95 - y) * 0.35) return 0.62; if (Math.abs(a) > 1.2 || r > lim) return 0; const rib = 0.5 + 0.5 * Math.cos(a * 17); return 0.95 - 0.62 * rib ** 2 - (r % 0.2 < 0.018 ? 0.18 : 0); };
const RAMP = ['#4D6466', '#8DA09F', '#C9D4D1', '#F2F1EE']; const GREY = ['#E3E8E6', '#B4C0BE', '#7C8C8B', '#44524F', '#18211F'];
// the picture as the scanner keeps it: one flat tone for each pixel, equal neighbours joined
const raster = (f, w, px, size, tones, seuil) => { const nx = Math.ceil(w * px); const ny = Math.ceil(px); const D = tones.map(() => ''); const S = 5; for (let j = 0; j < ny; j += 1) { let run = -1; let from = 0; for (let i = 0; i <= nx; i += 1) { let q = -1; if (i < nx) { let sum = 0; let hit = 0; for (let a = 0; a < S; a += 1) for (let b = 0; b < S; b += 1) { const v = Number(f((i + (a + 0.5) / S) / px, (j + (b + 0.5) / S) / px)); sum += v; if (v) hit += 1; } if (hit > seuil * S * S) q = Math.min(tones.length - 1, Math.floor((seuil > 0.3 ? sum / hit : sum / (S * S)) * tones.length * 0.999)); } if (q !== run) { if (run >= 0) D[run] += `M${from} ${j}h${i - from}`; run = q; from = i; } } } return `<g transform="scale(${Math.round((size / px) * 1000) / 1000})">${D.map((d, i) => (d ? `<path d="${d}" stroke="${tones[i]}" stroke-width="1.04"/>` : '')).join('')}</g>`; };
export function finesse(t, rtl, k0 = FI_DEF) {
  const c = ctx(rtl); const P = 'cq1'; const H = 1560; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Q = FI_OPT.map((k) => ({ ...finesseOf(k), k }));
  const cell = Q.map((q) => { const z = r1((370 / q.px) * 10) / 10; return `<pattern id="${P}-g${q.d}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><path d="M0 0h${z}M0 0v${z}" stroke="#fff" stroke-width="${q.d > 300 ? 1.2 : 2}" opacity=".3"/></pattern>`; }).join('');
  let s = ground(c, t, H, P, `${cell}<clipPath id="${P}-c"><circle r="250"/></clipPath>`, ['turritelle', 'patelle']);
  // the loupe on its shell
  const cx = c.X(322); const cy = 522; const hx = rtl ? 1 : -1;
  s += `<g transform="translate(${cx} ${cy})">` + mv(P, 'slide 7s ease-in-out infinite', line(`M${hx * 190} 200l${hx * 88} 92`, DEEP, 54, ' opacity=".4"') + line(`M${hx * 186} 190l${hx * 86} 90`, '#23312F', 46) + line(`M${hx * 192} 182l${hx * 78} 82`, '#5C6E6B', 8) + line(`M${hx * 178} 182l${hx * 22} 22`, `url(#${P}-b)`, 54) + `<circle r="272" fill="${DEEP}" opacity=".4" cx="6" cy="12"/><circle r="258" fill="${FELTD}"/><g clip-path="url(#${P}-c)">${Q.map((q) => on(q.k, `<g transform="translate(-185-185)">${raster(scallop, 1, q.px, 370, RAMP, 0.45)}</g><path fill="url(#${P}-g${q.d})" d="M-185-185h370v370h-370z"/>`, ` data-cell="${q.d}"`)).join('')}</g><circle r="258" fill="none" stroke="url(#${P}-b)" stroke-width="24"/><circle r="246" fill="none" stroke="${BRASSD}" stroke-width="3"/><circle r="270" fill="none" stroke="${BRASSD}" stroke-width="3"/>`) + '</g>';
  // the printed letter on its label, and its height
  s += label(c, 620, 246, 540, 560); const G = GLYPH[t.glyph]; const gs = t.glyph === 'ث' ? 330 : 400; const gw = G.w * gs; const gx = 660 + (400 - gw) / 2; const gy = 288 + (400 - gs) / 2;
  s += Q.map((q) => on(q.k, `<g transform="translate(${r1(c.RX(gx, gw))} ${r1(gy)})">${raster(G.f, G.w, q.px, gs, GREY, 0.1)}</g>`, ` data-px="${q.px}"`)).join('');
  const bx = 1082; s += line(`M${c.X(bx - 14)} ${gy}h28M${c.X(bx - 14)} ${gy + gs}h28M${c.X(bx)} ${gy}v${gs}`.replace(/h28/g, rtl ? 'h-28' : 'h28'), CORAL, 5);
  s += `<g transform="translate(${rtl ? 100 : 1128} ${gy + gs / 2}) rotate(-90)">${text({ ...c, X: () => 0 }, 0, 0, t.mm, { size: 38, weight: 800, fill: CORAL, anchor: 'middle' })}</g>` + Q.map((q) => on(q.k, unit(c, 660, 768, nf(l, q.px), t.px, { size: 58, usize: 40 }))).join('');
  // the numbers of the page
  const y1 = 856; s += label(c, 40, y1, 1120, 300, INK) + Q.map((q) => on(q.k, unit(c, 84, y1 + 96, q.d, t.dpi, { size: 78, usize: 40 }) + para(c, 84, y1 + 164, LOOK[l][q.k], 1030, 2, 44, { size: 36, weight: 600, fill: CORAL, hand: 1 }) + one(c, 84, y1 + 262, t.page, 300, { size: 36, weight: 600, fill: MUTE }) + unit(c, 1116, y1 + 262, `@@`, t.pix, { size: 48, usize: 36, anchor: 'end' }).replace('@@', rtl ? `<tspan direction="ltr" unicode-bidi="embed">${nf(l, q.w)} × ${nf(l, q.h)}</tspan>` : `${nf(l, q.w)} × ${nf(l, q.h)}`), ` data-w="${q.w}" data-h="${q.h}" data-mp="${q.mp}" data-mb="${q.mb}"`)).join('');
  // the weight: a razor clam as long as the megabytes, ten units for one
  const y2 = 1230; s += one(c, 60, y2, t.w, 1080, { size: 38, weight: 700, fill: CARD });
  s += Q.map((q) => { const w = q.mb * 10; const x = r1(c.RX(60, w)); return on(q.k, drop(P, `<rect x="${x + 4}" y="${y2 + 48}" width="${r1(w)}" height="72" rx="14" fill="${DEEP}" opacity=".5"/><rect x="${x}" y="${y2 + 40}" width="${r1(w)}" height="72" rx="14" fill="${PEARL}" stroke="${LINE}" stroke-width="3"/><path d="${span(rtl && w > 620 ? 6 : 1, Math.max(0, Math.floor((w > 620 ? w - (rtl ? 0 : 280) : w) / 58) - (w % 58 < 14 ? 1 : 0))).map((i) => `M${r1(x + i * 58 - 8)} ${y2 + 44}q14 32 0 64`).join('')}" fill="none" stroke="${SHADE}" stroke-width="4"/><path d="M${r1(x + 12)} ${y2 + 54}h${r1(Math.max(2, w - 24))}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`) + (w > 620 ? unit(c, 60 + w - 32, y2 + 92, nf(l, q.mb), t.mb, { size: 50, usize: 36, anchor: 'end' }) : unit(c, 60 + w + 26, y2 + 94, nf(l, q.mb), t.mb, { size: 56, usize: 38, fill: CARD }))); }).join('');
  s += rect(c, 60, y2 + 134, 1080, 8, `url(#${P}-b)`) + [0, 25, 50, 75, 100].map((m) => line(`M${c.X(60 + m * 10)} ${y2 + 136}v18`, BRASS, 5) + num(c, 60 + m * 10, y2 + 194, m, { size: 34, weight: 700, anchor: m ? 'middle' : 'start', fill: CARD })).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. a drawer of twelve shells ──────────────────────────────────────────
export function tiroir(t, rtl, s0 = TI_DEF) {
  const c = ctx(rtl); const P = 'cq2'; const css = [base(P)]; const ALLS = states(TI_OPT); const on = toggler(P, css, s0, TI_OPT); const l = t.l; const y0 = 236; const w = 368; const h = 296; const H = y0 + 4 * h + 390;
  let s = ground(c, t, H, P, `<g id="${P}-q">${cotton(0, 0, 1.12)}</g>`);
  s += rect(c, 34, y0 - 14, 1125, 4 * h + 21, DEEP);
  DOCS.forEach(([k, need], i) => { const x = 48 + (i % 3) * w; const y = y0 + Math.floor(i / 3) * h; const mx = c.X(x + w / 2); const sh = SK[(i * 5 + 0) % 12]; const G = ALLS.filter((q) => foundBy(q, need)); const B = ALLS.filter((q) => !foundBy(q, need)); const a = ((i * 7) % 5) * 5 - 10;
    s += rect(c, x + 4, y + 4, w - 8, h - 8, `url(#${P}-f)`);
    const card = label(c, x + 24, y + 170, w - 48, 110, CORAL) + t.doc[k].map((q, j) => mid(c, x + w / 2, y + 217 + j * 40, q, w - 64, { size: 35, weight: 700, font: 'serif', hand: 1 })).join('');
    s += on(G, `<ellipse cx="${mx}" cy="${y + 88}" rx="104" ry="78" fill="${FELTL}" opacity=".7"/>` + shell(P, sh, mx, y + 88, 1.22, a) + drop(P, card, (i % 4) * 0.08) + tick(c.X(x + w - 52), y + 48, 17, CARD, 9), ` data-ok="${k}"`);
    s += on(B, `<use href="#${P}-q" x="${mx}" y="${y + 92}"/>` + facedown(P, sh, mx, y + 90, 0.92, a + 160) + `<circle cx="${c.X(x + w - 52)}" cy="${y + 46}" r="27" fill="${CARD}"/>` + mid(c, x + w - 52, y + 60, rtl ? '؟' : '?', 60, { size: 42, weight: 800, fill: CORAL }) + (B.length ? mid(c, x + w / 2, y + 222, t.need, w - 40, { size: 34, weight: 500, fill: PEARL }) + mid(c, x + w / 2, y + 264, t.lack[k], w - 24, { size: 36, weight: 700, fill: '#fff' }) : ''), ` data-bad="${k}"`); });
  s += span(0, 3).map((i) => strip(c, 34 + (i ? 7 : 0) + i * w, y0 - 14, 14, 4 * h + 21)).join('') + span(0, 4).map((i) => strip(c, 34, y0 - 14 + i * h + (i ? 7 : 0), 1125, 14)).join('');
  const y1 = y0 + 4 * h + 44; s += label(c, 40, y1, 1120, 226, INK);
  s += each(on, ALLS, (q) => tiroirOf(q).n, (d) => num(c, 88, y1 + 124, `${d} / ${NDOC}`, { size: 100, fill: d === NDOC ? INK : CORAL }) + one(c, 90, y1 + 184, l === 'ar' && d > 10 ? 'وثيقة موجودة' : s2(l, d, ...t.found), 520, { size: 38, weight: 700 }), (d) => ` data-n="${d}"`);
  s += each(on, ALLS, (q) => tiroirOf(q).on.length, (n) => num(c, 1112, y1 + 120, `${n} / ${TI_OPT.length}`, { size: 70, anchor: 'end' }) + one(c, 1112, y1 + 184, l === 'ar' && n > 2 ? t.jobs[1] : s2(l, n, ...t.jobs), 420, { size: 36, weight: 600, anchor: 'end' }), (n) => ` data-jobs="${n}"`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. a tray of one hundred shells, a page of 2,000 signs ────────────────
// a fixed shuffle: the same places are lost first in every state
const shuffle = (n, seed) => { let x = seed; const L = span(0, n - 1); for (let i = n - 1; i > 0; i -= 1) { x = (x * 1103515245 + 12345) % 2147483648; const j = Math.floor((x / 2147483648) * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
export function plateau(t, rtl, v0 = PL.def) {
  const c = ctx(rtl); const P = 'cq3'; const css = [base(P)]; const KS = span(PL.min, PL.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const Q = KS.map(plateauOf); const H = 1822; const u = 104; const x0 = 80; const y0 = 344; const KIN = ['telline', 'natice', 'patelle', 'moule'];
  let s = ground(c, t, H, P, `${KIN.map((k) => `<g id="${P}-m${k}"><use href="#${P}-o${k}" fill="${FELTD}" stroke="${SHADE}" stroke-width="5" stroke-dasharray="12 9"/><path d="M-22-30l16 22-14 14 20 26" fill="none" stroke="${CORALL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}<path id="${P}-e" d="M0-7v14" stroke="${CORAL}" stroke-width="13"/>`, KIN);
  s += KS.map((k) => on(k, unit(c, 72, 280, pc(l, Q[k].a), t.right, { size: 74, usize: 40, fill: CARD }))).join('');
  s += rect(c, x0 - 26, y0 - 26, u * 10 + 52, u * 6.4 + 52, DEEP) + rect(c, x0 - 14, y0 - 14, u * 10 + 28, u * 6.4 + 28, `url(#${P}-f)`) + [[x0 - 26, y0 - 26, u * 10 + 52, 12], [x0 - 26, y0 + u * 6.4 + 14, u * 10 + 52, 12], [x0 - 26, y0 - 26, 12, u * 6.4 + 52], [x0 + u * 10 + 14, y0 - 26, 12, u * 6.4 + 52]].map((q) => strip(c, ...q)).join('');
  // ten columns, ten rows; shells found and shells missed, grouped by the states in which they change
  const R = shuffle(OCC, 77); const cuts = [...new Set(Q.map((q) => q.ok))].sort((a, b) => a - b); const place = (i) => { const col = i % 10; const row = Math.floor(i / 10); return [c.X(x0 + col * u + u / 2), y0 + row * u * 0.64 + u * 0.32]; }; const kin = (i) => KIN[(i * 7 + Math.floor(i / 10)) % 4];
  const draw = (rank, sym) => { const i = R[rank]; const [x, y] = place(i); return `<use href="#${P}-${sym}${kin(i)}" transform="translate(${r1(x)} ${r1(y)}) rotate(${((i * 37) % 9) * 8 - 32}) scale(.5)"/>`; };
  let from = 0; [...cuts, OCC].forEach((to) => { const G = span(from, to - 1); if (!G.length) return; const good = KS.filter((k) => Q[k].ok >= to); const bad = KS.filter((k) => Q[k].ok < to); s += on(good, G.map((r) => draw(r, 's')).join(''), ` data-ok="${G.length}"`) + on(bad, G.map((r) => draw(r, 'm')).join(''), ` data-miss="${G.length}"`); from = to; });
  const y1 = y0 + u * 6.4 + 58; s += label(c, 40, y1, 1120, 150, INK) + KS.map((k) => on(k, unit(c, 84, y1 + 98, Q[k].ok, l === 'ar' && Q[k].ok === 100 ? '' : t.ok[1], { size: 78, usize: 40 }) + (l === 'ar' && Q[k].miss === 1 ? one(c, 1116, y1 + 98, 'موضع واحد ضائع', 420, { size: 40, weight: 800, anchor: 'end', fill: CORAL }) : unit(c, 1116, y1 + 98, Q[k].miss, l === 'ar' && Q[k].miss > 10 ? 'موضعاً ضائعاً' : s2(l, Q[k].miss, ...t.miss), { size: 64, usize: 40, anchor: 'end', fill: CORAL })))).join('');
  // the page: 40 lines of 50 signs, an error is a coral bar
  const y2 = y1 + 196; const pw = 660; const dx = 12.4; const dy = 9.6; const lx = 40 + (pw - 50 * dx) / 2; s += rect(c, 46, y2 + 8, pw, 460, DEEP, ' opacity=".45"') + rect(c, 40, y2, pw, 460, CARD) + `<path d="${span(0, 39).map((r) => `M${r1(c.RX(lx, 50 * dx) + 2)} ${r1(y2 + 38 + r * dy)}h${r1(50 * dx - 4)}`).join('')}" stroke="#8C9C9A" stroke-width="5" stroke-dasharray="8.4 4"/>`;
  const E = shuffle(2000, 5); const ec = [...new Set(Q.map((q) => q.err))].sort((a, b) => a - b); let f0 = 0; ec.forEach((to) => { const g = span(f0, to - 1).map((r) => { const i = E[r]; return `M${r1(c.RX(lx, 50 * dx) + (i % 50) * dx)} ${r1(y2 + 38 + Math.floor(i / 50) * dy)}h12`; }).join(''); s += on(KS.filter((k) => Q[k].err >= to), `<path d="${g}" stroke="${CORAL}" stroke-width="12"/>`, ` data-err="${to - f0}"`); f0 = to; });
  s += KS.map((k) => { const n = Q[k].err; return on(k, num(c, 750, y2 + 130, n, { size: 110, fill: CORALL }) + one(c, 752, y2 + 190, l === 'ar' ? (n > 10 && n < 100 ? 'خطأً في الصفحة' : n < 3 ? 'خطآن في الصفحة' : n <= 10 ? t.err[1] : t.err[0]) : s2(l, n, ...t.err), 400, { size: 40, weight: 700, fill: CARD })); }).join('');
  s += para(c, 752, y2 + 290, t.page, 400, 2, 46, { size: 36, weight: 600, fill: PEARL }) + `<g transform="translate(${c.X(900)} ${y2 + 410})">${mv(P, 'turn 6s ease-in-out infinite', shell(P, 'telline', 0, 0, 0.9))}</g>`;
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. two waves on the same scale ────────────────────────────────────────
export function maree(t, rtl, v0 = MA.def) {
  const c = ctx(rtl); const P = 'cq4'; const css = [base(P)]; const KS = span(MA.min, MA.max); const on = maker(P, css, 'data-v', v0); const l = t.l; const Q = KS.map(mareeOf); const H = 1660; const K = 5.6; const x0 = 96; const D = rtl ? -1 : 1;
  const sand = `<pattern id="${P}-a" width="64" height="64" patternUnits="userSpaceOnUse"><path fill="${SAND}" d="M0 0h64v64H0z"/><path d="M8 10h.1M30 6h.1M52 18h.1M18 30h.1M42 36h.1M6 50h.1M28 56h.1M58 48h.1" stroke="#8F9A92" stroke-width="4.5" stroke-linecap="round"/><path d="M20 14h.1M46 8h.1M34 24h.1M10 40h.1M50 58h.1M22 46h.1" stroke="#EEF0EA" stroke-width="4.5" stroke-linecap="round"/></pattern><path id="${P}-u" d="M-4 16L-14-3A5 5 0 0 1-6-11A6 6 0 0 1 6-11A5 5 0 0 1 14-3L4 16z"/>`;
  let s = open(H, t.title, t.alt) + `<defs>${DEFS(P, sand, ['peigne', 'os', 'telline', 'oursin'])}</defs><path fill="url(#${P}-a)" d="M0 0h1200v${H}H0z"/>`;
  s += label(c, 36, 32, 1128, 158, INK) + one(c, 72, 102, t.title, 1050, { size: rtl ? 54 : 56, font: 'serif', weight: rtl ? 800 : 600 }) + one(c, 72, 158, t.header, 1050, { size: 36, weight: 600, fill: CORAL, hand: 1 }) + pin(56, 52) + pin(1144, 52);
  // a wave seen from above: water, wet sand ahead of it, two lines of foam. Its front is exactly at the weight it carries
  const wave = (y, h, mb, dur) => { const w = mb * K; const X = c.X(x0 + w); const a = Math.min(16, 3 + w / 8); const n = 6; const st = h / n; const edge = (off) => `M${r1(X + D * off)} ${y}${span(0, n - 1).map((i) => `q${r1(D * (i % 2 ? -a : a) * 0.5)} ${r1(st / 2)} 0 ${r1(st)}`).join('')}`; const back = `H${c.X(0)}V${y}z`; return `<path d="${edge(9)}${back}" fill="${SANDW}" opacity=".55"/>` + mv(P, `tide ${dur}s ease-in-out infinite`, `<path d="${edge(0)}${back}" fill="#1E7278"/>${w > 300 ? line(span(0, 11).filter((i) => (i * 173) % 420 > 330 || (i * 53) % 172 < 90).map((i) => `M${r1(c.X(560 + (i * 173) % 420) - 30)} ${y + 24 + ((i * 53) % 172)}q15-9 30 0t30 0`).join(''), '#4E9A9C', 4) : ''}<path d="${edge(0)}" fill="none" stroke="#fff" stroke-width="9"/>${w > 60 ? `<path d="${edge(-34)}M${r1(X - D * 74)} ${y + 20}v${h - 40}" fill="none" stroke="#BFE0DC" stroke-width="5" stroke-dasharray="46 20" opacity=".7"/>` : ''}`, `--d:${-D * Math.min(7, w / 8)}px`); };
  const y1 = 300; const y2 = 712; const hh = 220;
  s += rect(c, 0, y1 - 74, 1200, 60, CARD, ' opacity=".82"') + one(c, 60, y1 - 30, t.whole, 700, { size: 44, weight: 800 });
  s += wave(y1, hh, WHOLE, 6) + unit(c, 120, y1 + 96, WHOLE, t.mb, { size: 84, usize: 46, fill: '#fff' }) + unit(c, 120, y1 + 170, WAIT, `${t.s[1]}, ${t.min}`.replace(', ', rtl ? '، ' : ', '), { size: 48, usize: 38, fill: '#fff' });
  s += rect(c, 0, y2 - 74, 1200, 60, CARD, ' opacity=".82"') + one(c, 60, y2 - 30, t.part, 700, { size: 44, weight: 800 });
  s += Q.map((q, i) => { const w = q.mb * K; return on(i, wave(y2, hh, q.mb, 4) + unit(c, x0 + Math.max(w, 40) + 60, y2 + 96, nf(l, q.mb), t.mb, { size: 84, usize: 46 }) + unit(c, x0 + Math.max(w, 40) + 60, y2 + 170, nf(l, q.t), s2(l, q.t, ...t.s), { size: 48, usize: 38 }), ` data-mb="${q.mb}" data-t="${q.t}"`); }).join('');
  s += shell(P, 'peigne', c.X(850), y2 + 128, 1.2, -14) + shell(P, 'oursin', c.X(1010), y2 + 70, 0.8, 20) + shell(P, 'os', c.X(1096), y2 + 150, 1, 58) + shell(P, 'telline', c.X(968), y2 + 184, 0.6, 12);
  // the scale, in brass, between the two
  const ys = 560; s += rect(c, x0, ys, WHOLE * K, 10, `url(#${P}-b)`, ` stroke="${BRASSD}" stroke-width="1.5"`) + num(c, x0, ys + 62, 0, { size: 34, weight: 700 }) + [0, 60, 120, 180].map((m) => line(`M${c.X(x0 + m * K)} ${ys + 2}v24`, BRASSD, 6)).join('') + [60, 120, 180].map((m) => unit(c, x0 + m * K, ys + 62, m, t.mb, { size: 34, usize: 34, weight: 700, anchor: m === 180 ? 'end' : 'middle' })).join('');
  // the book: 240 small shells, the pages that were opened are filled and rayed
  const y3 = 1000; s += label(c, 40, y3, 1120, 540, INK) + KS.map((k) => on(k, unit(c, 84, y3 + 84, Q[k].n, l === 'ar' ? (Q[k].n > 10 ? 'صفحة مفتوحة' : Q[k].n < 3 ? t.open[0] : t.open[1]) : s2(l, Q[k].n, ...t.open), { size: 66, usize: 42 }))).join('') + one(c, 1112, y3 + 84, t.of, 260, { size: 42, weight: 700, anchor: 'end', fill: MUTE });
  const at = (i) => [r1(c.X(98 + (i % 30) * 34.6)), r1(y3 + 138 + Math.floor(i / 30) * 44)]; const cuts = PG; let from = 0;
  cuts.forEach((to) => { const G = span(from, to - 1); const U = G.map((i) => { const [x, y] = at(i); return `<use href="#${P}-u" x="${x}" y="${y}"/>`; }).join(''); const rays = `<path d="${G.map((i) => { const [x, y] = at(i); return `M${x} ${y + 9}v-19m-3 19l-4-15m14 0l-4 15`; }).join('')}" stroke="#fff" stroke-width="2" fill="none"/>`; s += on(KS.filter((k) => PG[k] >= to), `<g fill="${CORAL}" stroke="#7E2018" stroke-width="2">${U}</g>${rays}`, ` data-pages="${to - from}"`) + on(KS.filter((k) => PG[k] < to), `<g fill="${PEARL}" stroke="${SHADE}" stroke-width="2">${U}</g>`, ` data-shut="${to - from}"`); from = to; });
  s += one(c, 84, y3 + 506, t.tiny, 800, { size: 36, weight: 600, fill: MUTE, hand: 1 });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. a cabinet front ────────────────────────────────────────────────────
export function portes(t, rtl, k0 = PO_DEF) {
  const c = ctx(rtl); const P = 'cq5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const H = 1664; const KIN = ['peigne', 'cone', 'murex', 'porcelaine', 'natice', 'oursin']; let s = ground(c, t, H, P, `<linearGradient id="${P}-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D5DEDB"/><stop offset="1" stop-color="#AFBDBA"/></linearGradient>`, KIN);
  const w = 546; const h = 264; const y0 = 236; s += rect(c, 26, y0 - 16, 1148, 3 * 280 + 16, '#7F918E') + rect(c, 32, y0 - 10, 1136, 3 * 280 + 4, '#5F7370');
  DOORS.forEach((d, i) => { const x = i % 2 ? 612 : 42; const y = y0 + Math.floor(i / 2) * 280; const A = PO_OPT.filter((k) => OPEN[k].includes(d)); const B = PO_OPT.filter((k) => !A.includes(k)); const mx = x + w / 2;
    const plate = (yy, col = INK) => rect(c, x + 62, yy + 4, w - 124, 78, DEEP, ' opacity=".3"') + rect(c, x + 62, yy, w - 124, 76, `url(#${P}-b)`, ` stroke="${BRASSD}" stroke-width="2.5" rx="6"`) + rect(c, x + 80, yy + 10, w - 160, 56, CARD) + mid(c, mx, yy + 51, DN[l][d], w - 164, { size: 38, weight: 700, fill: col });
    // closed: the plain front, its holder, a padlock and the word
    s += rect(c, x, y, w, h, `url(#${P}-d)`, ` stroke="#48605D" stroke-width="3"`) + rect(c, x + 12, y + 12, w - 24, h - 24, 'none', ' stroke="#8FA19D" stroke-width="3"');
    if (B.length) s += on(B, plate(y + 44, MUTE) + lock(c.X(mx - 104), y + 186, 1.15) + one(c, mx - 56, y + 206, t.shut, 220, { size: 42, weight: 800 }), ` data-shut="${d}"`);
    // open: the drawer has come forward, its felt and its shell are visible above the front
    s += on(A, rect(c, x - 2, y - 2, w + 4, h + 4, DEEP) + rect(c, x + 14, y + 10, w - 28, 150, `url(#${P}-f)`) + strip(c, x + 2, y + 2, 12, 160) + strip(c, x + w - 14, y + 2, 12, 160) + `<g transform="translate(${c.X(mx - 96)} ${y + 86})">${mv(P, `turn ${6 + i}s ease-in-out infinite`, shell(P, KIN[i], 0, 0, 1.06, i % 2 ? 6 : -6))}</g>` + one(c, mx, y + 102, t.on, 220, { size: 44, weight: 800, fill: '#fff' }) + drop(P, rect(c, x - 6, y + 160, w + 12, 108, `url(#${P}-d)`, ` stroke="#48605D" stroke-width="3"`) + plate(y + 176)), ` data-open="${d}"`); });
  const y1 = y0 + 3 * 280 + 34; s += label(c, 40, y1, 1120, 442);
  s += PO_OPT.map((k) => { const q = portesOf(k); const r = PW[l][k]; return on(k, one(c, 84, y1 + 84, r.nom, 700, { size: 46, weight: 800 }) + (rtl ? num(c, 1112, y1 + 92, `${q.n} / ${DOORS.length}`, { size: 72, anchor: 'end', fill: CORAL }) : num(c, 1112, y1 + 92, `${q.n} / ${DOORS.length}`, { size: 72, anchor: 'end', fill: CORAL })) + one(c, 1112, y1 + 142, l === 'ar' && q.n > 2 ? t.open[1] : s2(l, q.n, ...t.open), 330, { size: 36, weight: 700, anchor: 'end', fill: CORAL }) + one(c, 84, y1 + 150, t.rec, 660, { size: 36, weight: 700, fill: MUTE }) + r.note.map((z, i) => one(c, 84, y1 + 212 + i * 52, z, 1030, { size: 40, weight: 600, hand: 1, font: 'serif' }) + line(`M${c.X(84)} ${y1 + 226 + i * 52}H${c.X(1112)}`, SHADE, 2)).join('') + one(c, 84, y1 + 392, r.next, 1030, { size: 36, weight: 700, fill: CORAL }), ` data-n="${q.n}"`); }).join('');
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── controls ──────────────────────────────────────────────────────────────
const opt = (o) => Object.entries(o).map(([value, label0]) => ({ value, label: label0 }));
export const finesseControls = (l) => { const k = CONTROLS[l].finesse; return { type: 'choice', label: k.label, options: FI_OPT.map((v) => ({ value: v, label: v })), default: FI_DEF, readout: k.say }; };
export const tiroirControls = (l) => { const k = CONTROLS[l].tiroir; return { type: 'toggles', label: k.label, options: TI_OPT.map((v) => ({ value: v, label: k.options[v], on: !!TI_DEF[v] })), readout: k.say }; };
export const plateauControls = (l) => { const k = CONTROLS[l].plateau; return { type: 'range', label: k.label, min: PL.min, max: PL.max, step: PL.step, default: PL.def, format: k.format, readout: k.say }; };
export const mareeControls = (l) => { const k = CONTROLS[l].maree; return { type: 'range', label: k.label, min: MA.min, max: MA.max, step: MA.step, default: MA.def, format: k.format, readout: k.say }; };
export const portesControls = (l) => { const k = CONTROLS[l].portes; return { type: 'choice', label: k.label, options: opt(k.options), default: PO_DEF, readout: k.say }; };
