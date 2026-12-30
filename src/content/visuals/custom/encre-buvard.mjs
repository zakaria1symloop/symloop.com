// Bespoke animated figures for the 2027 post "Logiciel de signature électronique" (signing and approval software for a company).
// One world: ink. Pale laid paper with a watermark, royal-blue ink that swells and thins, pink blotting paper, marbled paper, steel nibs.
// The idea that carries the subject: signing takes ten seconds, the document waits eighteen days; and the question is always "this file?".
//  coverArt():   the cover; a steel nib that ends a loop of ink on blotting paper, a marbled margin, on the far side of the title.
//  empreinte():  reader-driven choice (data-choice: what changed): two sheets, two marbled papers DRAWN FROM THE BYTES of the SHA-256.
//  fil():        reader-driven toggles (data-t-...: three decisions): one line of ink across the five pages of a signature book.
//  marques():    reader-driven choice (data-choice: which mark): five questions answered by a full, a dry or a dotted stroke.
//  annees():     reader-driven range (data-v, years later): three strokes of ink, dark as long as the proof can be checked.
//  table():      reader-driven choice (data-choice: the incident): a signing table seen from above, five places.
// The loops of ink are abstract and stand for nobody's signature. A state never relies on colour alone: a sign, a shape or a word goes with it.
// Coordinates are logical and mirrored for Arabic; numbers and fingerprints are drawn left to right. Animation is CSS only. A reader-driven
// state only switches when the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, EM_OPT, EM_DEF, HASH, SHORT, HEX, differ, WAIT, DESKS, SECONDS, FI_OPT, FI_DEF, route, TR_OPT, TR_DEF, QUEST, RATE, tally, AN, LASTS, RENEW, reopen, TB_OPT, TB_DEF, SIGNED, incident,
} from './encre-buvard-strings.mjs';

export const STRINGS = DRAWN;

const PAPER = '#E3EAEF'; const SHEET = '#F7F9FA'; const EDGE = '#B9C7D1'; const NAVY = '#0F1A3C'; const SOFT = '#45536F'; const ROYAL = '#1E3FA6'; const WET = '#7E9BEA'; const PINK = '#F2C0C6'; const PINKL = '#F9DDE0'; const PINKD = '#C9727F'; const PETROL = '#0E5866'; const OCHRE = '#D59B2D'; const MADDER = '#A52C3A'; const STEEL = '#8D9CA8'; const WHITE = '#FFFFFF';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz, wt) => { const per = Math.floor(width / (sz * ((c.rtl ? 0.47 : 0.51) + (wt >= 600 ? 0.035 : 0)))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { if (!str) return ''; fit(c, str, width, o.size || 34, o.weight || 500); return say(c, x, y, str, { size: 34, weight: 500, fill: NAVY, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers and fingerprints keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 40, weight: 800, fill: NAVY, ...o, anchor: flip, ...(c.rtl && o.font !== 'mono' ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
// toggles: one rule per state, naming only the toggles that matter
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => {
  if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; const all = 2 ** opts.length; const free = opts.filter((o) => { const has = (q, on) => list.some((z) => opts.every((p) => (p === o ? !!z[p] === on : !!z[p] === !!q[p]))); return list.every((q) => has(q, true) && has(q, false)); }); const use = opts.filter((o) => !free.includes(o));
  const rules = list.length === all ? ['div'] : [...new Set(list.map((q) => `div${use.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))];
  css.push(`${rules.map((q) => `${q}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o])));
}; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── shapes ────────────────────────────────────────────────────────────────
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
const box = (c, x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(c.RX(x, w))}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r1(r)}"` : ''} fill="${fill}"${extra}/>`;
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const many = (c, segs, col, w = 3, extra = '') => `<path d="${segs.map((p) => `M${p.map((a) => pt(c, a)).join('L')}`).join('')}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const line = (c, pts, col, w = 4, extra = '') => many(c, [pts], col, w, extra);
const poly = (c, p, fill, extra = '') => `<path d="M${p.map((a) => pt(c, a)).join('L')}Z" fill="${fill}"${extra}/>`;
const tick = (c, x, y, s, col, w = 8) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 8) => many(c, [[[x - s, y - s], [x + s, y + s]], [[x + s, y - s], [x - s, y + s]]], col, w);
const wave = (c, x, y, s, col, w = 8) => line(c, span(0, 8).map((i) => [x - s + (i * s) / 4, y - Math.sin((i / 8) * Math.PI * 2) * s * 0.36]), col, w);

// ── ink ───────────────────────────────────────────────────────────────────
// a closed smooth outline through points
const soft = (c, p, fill, extra = '', d = 10) => { const n = p.length; const I = p.map((a) => [Math.round(c.X(a[0]) * d), Math.round(a[1] * d)]); const M = I.map((a, i) => { const b = I[(i + 1) % n]; return [Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2)]; }); const z = M[n - 1]; let u = z; let out = ''; const w = (v) => { const t = String(v / d).replace(/^(-?)0\./, '$1.'); return out && t[0] !== '-' ? ` ${t}` : t; }; I.forEach((a, i) => { [a[0] - u[0], a[1] - u[1], M[i][0] - u[0], M[i][1] - u[1]].forEach((v) => { out += w(v); }); u = M[i]; }); return `<path d="M${z[0] / d} ${z[1] / d}q${out}Z" fill="${fill}"${extra}/>`; };
// Catmull-Rom curve through the points of a stroke
const curve = (p, step = 9) => { const out = []; const g = (i) => p[Math.max(0, Math.min(p.length - 1, i))]; for (let i = 0; i < p.length - 1; i += 1) { const [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; const n = Math.max(3, Math.round(Math.hypot(d[0] - b[0], d[1] - b[1]) / step)); for (let k = 0; k < n; k += 1) { const t = k / n; const f = (j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t); out.push([f(0), f(1)]); } } out.push(p[p.length - 1]); return out; };
// a stroke drawn with a nib held at an angle: thick across it, thin along it, pointed where it starts
const ink = (c, p, w, col = ROYAL, o = {}) => {
  const q = curve(p, o.step || 14); const n = q.length; const L = []; const R = [];
  q.forEach((a, i) => { const u = q[Math.max(0, i - 1)]; const v = q[Math.min(n - 1, i + 1)]; const an = Math.atan2(v[1] - u[1], v[0] - u[0]); const t = i / (n - 1); const press = 0.42 + 0.58 * Math.abs(Math.sin(an - (o.nib ?? -0.7))); const ends = Math.min(1, 0.25 + t * 9, o.bead ? 1 : 0.2 + (1 - t) * 9); const h = (w / 2) * press * ends * (1 + 0.09 * Math.sin(i * 1.7)); L.push([a[0] - Math.sin(an) * h, a[1] + Math.cos(an) * h]); R.unshift([a[0] + Math.sin(an) * h, a[1] - Math.cos(an) * h]); });
  const e = q[n - 1]; return soft(c, [...L, ...R], col, o.extra || '', w > 24 ? 1 : 2) + (o.bead ? drop(c, e[0], e[1], o.bead, col) : '');
};
// a drop that has spread a little into the paper: never a perfect circle
const drop = (c, x, y, r, col = ROYAL, seed = 1, extra = '') => soft(c, span(0, 13).map((i) => { const a = (i / 14) * Math.PI * 2; const k = r * (1.02 + 0.035 * Math.sin(a * 2 + seed * 1.9) + 0.02 * Math.cos(a * 5 + seed)); return [x + Math.cos(a) * k, y + Math.sin(a) * k]; }), col, extra);
const bead = (c, x, y, r, col = ROYAL, seed = 1) => drop(c, x, y, r, col, seed) + disc(c, x - r * 0.28, y - r * 0.32, r * 0.24, WHITE, ' fill-opacity=".75"');
// the abstract loop of this post: a coil of ink that shrinks, in a box of 200 by 70. It is no letter and nobody's signature.
const coil = (n, w, h, k = 1) => span(0, n * 12).map((i) => { const u = i / (n * 12); const a = i * (Math.PI / 6); const f = 1 - 0.42 * u * k; return [w * (0.1 + 0.74 * u) - Math.sin(a) * w * 0.115 * f, h * 0.5 + Math.cos(a) * h * 0.46 * f]; }).concat([[w * 0.93, h * 0.6], [w, h * 0.42]]);
const LOOP = coil(4, 200, 70);
const loop = (c, x, y, s, col, w, o = {}) => ink(c, LOOP.map(([a, b]) => [x + a * s, y + b * s]), w, col, { step: 9, bead: w * 0.55, ...o });
// marbled paper: drops of colour that push the ones before (each drop keeps its area), then a comb. Every byte of the hash is used.
const MARB = ['#0E5866', '#F3F0E4', '#D59B2D', '#A52C3A', '#6FA3AC', '#1E3FA6'];
const marble = (hash, w, h) => {
  const B = span(0, 31).map((i) => parseInt(hash.slice(i * 2, i * 2 + 2), 16)); const S = []; const K = w / 480;
  span(0, 7).forEach((g) => { const [x, y, r, k] = B.slice(g * 4, g * 4 + 4); const cx = (x / 255) * w; const cy = (y / 255) * h; [1, 0.74, 0.46].forEach((f, j) => { const rr = (58 + (r / 255) * 62) * f * K; S.forEach((z) => { z.p = z.p.map(([a, b]) => { const dx = a - cx; const dy = b - cy; const d2 = Math.max(1, dx * dx + dy * dy); const m = Math.sqrt(1 + (rr * rr) / d2); return [cx + dx * m, cy + dy * m]; }); }); S.push({ col: MARB[(k + j * (1 + (k >> 5))) % 6], p: span(0, 31).map((i) => [cx + Math.cos(i * 0.19635) * rr, cy + Math.sin(i * 0.19635) * rr]) }); }); });
  // the comb: five teeth, each one moved by bytes of the hash
  const teeth = span(0, 4).map((i) => ({ x: ((i + 0.5) / 5) * w + ((B[i * 5] - 128) / 255) * 40 * K, z: (i % 2 ? -1 : 1) * (26 + (B[i * 6 + 1] / 255) * 52) * K }));
  const move = ([a, b]) => [a, b + teeth.reduce((s, t) => s + t.z * Math.exp(-(((a - t.x) / (34 * K)) ** 2)), 0)]; const id = { X: (v) => v };
  return `<rect width="${w}" height="${h}" fill="${MARB[B[31] % 6]}"/>${S.map((z) => soft(id, z.p.map(move), z.col, '', 1)).join('')}`;
};
const marbled = (c, id, hash, x, y, w, h, r = 0) => `<g transform="translate(${r1(c.RX(x, w))} ${r1(y)})"><clipPath id="${id}"><rect width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/></clipPath><g clip-path="url(#${id})">${marble(hash, w, h)}</g></g>`;

// ── paper, blotting paper, steel ──────────────────────────────────────────
const defs = (P) => `<defs><pattern id="${P}-la" width="96" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5H96" stroke="#8CA3B3" stroke-opacity=".2" stroke-width="1.6"/><path d="M48 0V7" stroke="#8CA3B3" stroke-opacity=".17" stroke-width="2"/></pattern><pattern id="${P}-bu" width="46" height="38" patternUnits="userSpaceOnUse"><path d="M5 8l9 3M27 5l6 7M38 20l-8 4M12 27l8-2M30 33l7 1M3 19l4 5" stroke="#B65F6D" stroke-opacity=".24" stroke-width="2" stroke-linecap="round"/><path d="M20 15l5 3M41 9l3 4M8 35l5-2" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></pattern><linearGradient id="${P}-st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E6D79"/><stop offset=".35" stop-color="#E9EFF3"/><stop offset=".6" stop-color="#A9B6C0"/><stop offset="1" stop-color="#55636E"/></linearGradient></defs>`;
const leaf = (c, x, y, w, h, r = 5, fill = SHEET) => box(c, x + 4, y + 7, w, h, 'rgba(15,26,60,.12)', r) + box(c, x, y, w, h, fill, r, ` stroke="${EDGE}" stroke-width="2"`);
// a page of blotting paper with one soft irregular edge at the top
const blot = (c, P, x, y, w, h, fill = PINK) => { const p = [[x, y + h], [x, y + 3], ...span(1, 23).map((i) => [x + (w * i) / 24, y + 3 + Math.sin(i * 2.3) * 1.6 + Math.cos(i * 5.1)]), [x + w, y + 3], [x + w, y + h]]; return poly(c, p, fill) + poly(c, p, `url(#${P}-bu)`); };
const mark = (c, x, y, s) => [1, 0.68, 0.36].map((k) => `<ellipse cx="${r1(c.X(x))}" cy="${y}" rx="${r1(92 * s * k)}" ry="${r1(66 * s * k)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${r1(9 * s)}"/>`).join('');
// a steel nib, point at (x, y), leaning by a degrees
const nib = (c, P, x, y, s, a) => `<g transform="translate(${r1(c.X(x))} ${r1(y)}) scale(${c.rtl ? -s : s} ${s}) rotate(${a})"><path d="M0 0C-5 -26 -27 -58 -27 -96C-27 -122 -20 -146 -18 -178H18C20 -146 27 -122 27 -96C27 -58 5 -26 0 0Z" fill="url(#${P}-st)" stroke="#4C5A65" stroke-width="2.5"/><path d="M0 -4V-84" stroke="#2B3641" stroke-width="2.6"/><circle cy="-90" r="8" fill="#2B3641"/><path d="M-15 -112C-6 -104 6 -104 15 -112" fill="none" stroke="#4C5A65" stroke-width="3"/><path d="M-22 -174H22L26 -420H-26Z" fill="${NAVY}"/><path d="M-12 -178L-15 -416" stroke="#5B6FB4" stroke-width="5" stroke-linecap="round"/><rect x="-24" y="-196" width="48" height="16" rx="5" fill="${OCHRE}"/></g>`;
const badge = (c, kind, x, y, r) => (kind === 'y' ? drop(c, x, y, r, PETROL, 2) + tick(c, x, y, r * 0.42, WHITE, r * 0.2) : kind === 'p' ? drop(c, x, y, r, '#F0C872', 3) + wave(c, x, y, r * 0.52, NAVY, r * 0.2) : drop(c, x, y, r, MADDER, 4) + cross(c, x, y, r * 0.34, WHITE, r * 0.2));

const KEYS = (P) => `@keyframes ${P}-pl{0%,100%{opacity:.78}50%{opacity:1}}@keyframes ${P}-sw{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}@keyframes ${P}-fl{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-240}}@keyframes ${P}-dr{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-6px)}}`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const swell = (P, inner, d = 0) => mv(P, `sw 3.6s ease-in-out ${d}s infinite`, inner, 'transform-box:fill-box;transform-origin:center');
// the wet light that runs along a line of ink
const shine = (P, c, pts, w) => `<path class="${P}-mv" style="animation:${P}-fl 5s linear infinite" d="M${pts.map((a) => pt(c, a)).join('L')}" fill="none" stroke="${WET}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 214"/>`;
// the page: laid paper, a watermark, a title underlined by one stroke of ink
const sheet = (c, t, H, P) => open(H, t.title, t.alt) + defs(P) + box(c, 0, 0, 1200, H, PAPER) + box(c, 0, 0, 1200, H, `url(#${P}-la)`) + mark(c, 1090, 96, 0.9) + one(c, 62, 92, t.title, 960, { size: 56, weight: 800 }) + one(c, 62, 144, t.header, 960, { size: 35, fill: SOFT, weight: 600 }) + ink(c, [[62, 176], [240, 171], [420, 178], [640, 172]], 13, ROYAL, { nib: 1.2, step: 30 }) + swell(P, bead(c, 648, 172, 11));
const foot = (c, P, H, note) => blot(c, P, 0, H - 96, 1200, 96) + one(c, 62, H - 34, note, 1080, { size: 34, weight: 600 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'eb0'; const H = 670; const x0 = 760;
  const big = coil(3, 330, 214, 1.1).map(([x, y]) => [x + 806, y + 300]);
  let art = `<g transform="translate(${c.rtl ? 0 : x0} 0)">${marble(HASH.fr.chiffres, 440, H)}</g>` + box(c, 806, 166, 356, 470, 'rgba(15,26,60,.28)', 4) + blot(c, P, 794, 150, 356, 470) + drop(c, 850, 562, 32, '#A9B1DC', 5) + drop(c, 850, 562, 21, ROYAL, 6) + drop(c, 905, 584, 9, ROYAL, 7);
  art += ink(c, big, 32, ROYAL, { step: 8, bead: 1 }) + shine(P, c, curve(big, 14), 6);
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(c, 0, 0, 1200, H, PAPER) + box(c, 0, 0, 1200, H, `url(#${P}-la)`) + `<clipPath id="${P}-k"><rect x="${c.RX(x0, 440)}" y="0" width="440" height="${H}"/></clipPath><g clip-path="url(#${P}-k)">${art}${swell(P, bead(c, 1136, 390, 18))}${mv(P, 'dr 4.5s ease-in-out infinite', nib(c, P, 1136, 384, 1, -16))}</g>`;
  s += one(c, 60, 88, t.eyebrow, 670, { size: 32, weight: 600, fill: PETROL });
  t.title.forEach((l, k) => { s += one(c, 56, 204 + k * 108, l, 690, { size: t.titleSize, weight: 800 }); });
  s += ink(c, [[60, 470], [150, 465], [260, 472], [330, 467]], 13, ROYAL, { nib: 1.2, step: 24, bead: 9 }) + one(c, 60, 532, t.subtitle[0], 680, { size: 38, weight: 700 }) + one(c, 60, 580, t.subtitle[1], 680, { size: 36 }) + one(c, 60, 636, 'symloop.com', 300, { size: 32, weight: 700, fill: PETROL });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. two sheets, two marbled papers ─────────────────────────────────────
export function empreinte(t, rtl, k0 = EM_DEF) {
  const c = ctx(rtl); const P = 'eb1'; const H = 1590; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P); const X = [50, 612]; const w = 538; const y = 226; const h = 742; const h0 = HASH[t.l].rien;
  const other = EM_OPT.filter((k) => k !== 'rien');
  s += X.map((x, i) => leaf(c, x, y, w, h) + one(c, x + 26, y + 54, i ? t.b : t.a, 480, { size: 40, weight: 800, fill: i ? NAVY : PETROL })).join('');
  const rows = (x, k) => t.rows[k].map((r, j) => one(c, x + 26, y + 112 + j * 48, r, 502, { size: 34, weight: 500 })).join('');
  s += rows(X[0], 'rien') + each(on, EM_OPT, (k) => t.rows[k].join('|'), (v) => rows(X[1], EM_OPT.find((k) => t.rows[k].join('|') === v)));
  // what changed, said in words under the line, with a sign
  s += EM_OPT.map((k) => on(k, (k === 'rien' ? tick(c, X[1] + 42, y + 210, 12, PETROL, 6) : cross(c, X[1] + 42, y + 208, 10, MADDER, 6)) + one(c, X[1] + 68, y + 220, t.note[k], 460, { size: 32, weight: 700, fill: k === 'rien' ? PETROL : MADDER }), ` data-what="${k}"`)).join('');
  const my = y + 248; const mw = 486; const mh = 352; const id0 = `${P}-m0`;
  s += `<g id="${P}-o">${marbled(c, id0, h0, X[0] + 26, my, mw, mh, 4)}</g>`;
  s += on('rien', `<use href="#${P}-o" x="${c.rtl ? X[0] - X[1] : X[1] - X[0]}"/>`, ` data-marb="${h0}"`) + other.map((k) => on(k, marbled(c, `${P}-m-${k}`, HASH[t.l][k], X[1] + 26, my, mw, mh, 4), ` data-marb="${HASH[t.l][k]}"`)).join('');
  const fy = my + mh + 48; const fp = (x, v) => num(c, x + 26, fy + 64, v, { size: 50, weight: 700, font: 'mono' });
  // the fingerprint is written left to right, also in Arabic
  s += X.map((x) => one(c, x + 26, fy, t.begin, 480, { size: 32, weight: 600, fill: SOFT })).join('') + fp(X[0], h0.slice(0, SHORT)) + EM_OPT.map((k) => on(k, fp(X[1], HASH[t.l][k].slice(0, SHORT)), ` data-fp="${HASH[t.l][k].slice(0, SHORT)}"`)).join('');
  s += each(on, EM_OPT, (k) => (k === 'rien' ? 'y' : 'n'), (k) => disc(c, 600, my + mh / 2, 46, SHEET, ` stroke="${EDGE}" stroke-width="2"`) + many(c, [[[582, my + mh / 2 - 10], [618, my + mh / 2 - 10]], [[582, my + mh / 2 + 10], [618, my + mh / 2 + 10]], ...(k === 'n' ? [c.rtl ? [[612, my + mh / 2 + 28], [588, my + mh / 2 - 28]] : [[588, my + mh / 2 + 28], [612, my + mh / 2 - 28]]] : [])], k === 'y' ? PETROL : MADDER, 9), (k) => ` data-sign="${k}"`);
  // the 64 characters: a solid dot where they differ, a ring where they are the same (first character on the left, always)
  const gy = 1048; s += one(c, 62, gy - 14, t.cells, 900, { size: 34, weight: 700 }); const at = (i) => [c.rtl ? 1200 - (92 + (i % 32) * 33) : 92 + (i % 32) * 33, gy + 34 + Math.floor(i / 32) * 44];
  s += `<defs>${[0, 1, 2].map((i) => drop({ X: (v) => v }, 0, 0, 13, ROYAL, i, ` id="${P}-d${i}"`)).join('')}</defs><g fill="none" stroke="${STEEL}" stroke-width="3">${span(0, HEX - 1).map((i) => `<circle cx="${92 + (i % 32) * 33}" cy="${at(i)[1]}" r="10"/>`).join('')}</g>` + other.map((k) => on(k, differ(t.l, k).map((i) => `<use href="#${P}-d${i % 3}" x="${92 + (i % 32) * 33}" y="${at(i)[1]}"/>`).join(''), ` data-dots="${differ(t.l, k).length}"`)).join('');
  const y2 = 1184; s += leaf(c, 50, y2, 1100, 262) + each(on, EM_OPT, (k) => differ(t.l, k).length, (n) => num(c, 92, y2 + 128, n, { size: 124, fill: n ? ROYAL : PETROL }), (n) => ` data-n="${n}"`) + one(c, 262, y2 + 74, t.out[0], 400, { size: 46, weight: 800 }) + one(c, 262, y2 + 124, t.out[1], 500, { size: 38, weight: 600, fill: SOFT });
  s += each(on, EM_OPT, (k) => (k === 'rien' ? 'y' : 'n'), (k) => badge(c, k, 124, y2 + 200, 32) + one(c, 178, y2 + 218, k === 'y' ? t.same : t.other, 700, { size: 50, weight: 800 }), (k) => ` data-verdict="${k}"`) + loop(c, 846, y2 + 92, 1.25, '#A9BCE8', 18);
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 2. one line of ink across the signature book ──────────────────────────
export function fil(t, rtl, s0 = FI_DEF) {
  const c = ctx(rtl); const P = 'eb2'; const H = 1610; const css = [base(P)]; const on = toggler(P, css, s0, FI_OPT); const ALL = states(FI_OPT); let s = sheet(c, t, H, P);
  const x0 = 330; const U = 44; const X = (d) => x0 + d * U; const y0 = 330; const bh = 150; const Y = (i) => y0 + i * bh + 92;
  // five pages of blotting paper, cut into steps like the tabs of a signature book
  s += box(c, 44, y0 - 14, 1112, bh * 5 + 30, NAVY, 14) + DESKS.map((k, i) => blot(c, P, 58, y0 + i * bh, 1084, bh - 6, i % 2 ? PINKL : PINK) + box(c, 58, y0 + i * bh + 8, 244, bh - 20, SHEET, 6, ' fill-opacity=".9"') + one(c, 78, Y(i) - 14, t.desk[k], 224, { size: 38, weight: 800 }) + num(c, 78, Y(i) + 34, i + 1, { size: 34, weight: 700, fill: PINKD })).join('');
  s += many(c, span(0, 18).map((d) => [[X(d), y0 - 30], [X(d), y0 - (d % 6 ? 42 : 50)]]), STEEL, 4) + [0, 6, 12, 18].map((d) => num(c, X(d), y0 - 62, d, { size: 34, weight: 700, anchor: 'middle', fill: SOFT })).join('');
  const seg = (a, b, i, dy, lost) => { const p = [[X(a), Y(i) + dy], [X(a + (b - a) * 0.33), Y(i) + dy - 4], [X(a + (b - a) * 0.66), Y(i) + dy + 4], [X(b), Y(i) + dy]]; return ink(c, p, lost ? 11 : 17, lost ? MADDER : ROYAL, { nib: 1.35, step: 22, bead: 1 }) + span(a + 1, b).map((d) => (lost ? disc(c, X(d), Y(i) + dy, 10, SHEET, ` stroke="${MADDER}" stroke-width="5"`) : disc(c, X(d), Y(i) + dy, 13, ROYAL) + disc(c, X(d) - 4, Y(i) + dy - 4, 3.4, WHITE))).join(''); };
  const down = (d, i, j, dy, lost) => ink(c, [[X(d), Y(i) + dy], [X(d) + 7, (Y(i) + Y(j)) / 2 + dy], [X(d), Y(j) + dy]], lost ? 10 : 14, lost ? MADDER : ROYAL, { nib: 0.1, step: 24, bead: 1 });
  // one passage through the desks, from day d0; stop: the desk where the file is sent back
  const pass = (q, d0, dy, lost) => { let out = ''; let d = d0; const path = [];
    if (q.ensemble) { out += seg(d, d + 1, 0, dy, lost) + down(d + 1, 0, 1, dy, lost) + down(d + 1, 1, 2, dy, lost) + down(d + 1, 2, 3, dy, lost); path.push([X(d), Y(0) + dy], [X(d + 1), Y(0) + dy], [X(d + 1), Y(1) + dy], [X(d + 4), Y(1) + dy]);
      [1, 2, 3].forEach((i) => { const w = WAIT[DESKS[i]]; out += seg(d + 1, d + 1 + w, i, dy, lost); if (w < 3) out += line(c, [[X(d + 1 + w) + 16, Y(i) + dy], [X(d + 4), Y(i) + dy]], lost ? MADDER : ROYAL, 4, ' stroke-dasharray="2 11"'); }); d += 4;
      if (!lost) { out += down(d, 1, 2, dy) + down(d, 2, 3, dy) + down(d, 3, 4, dy); path.push([X(d), Y(4) + dy]); }
    } else { const L = lost ? 3 : 4; span(0, L - 1).forEach((i) => { const w = WAIT[DESKS[i]]; out += seg(d, d + w, i, dy, lost); path.push([X(d), Y(i) + dy], [X(d + w), Y(i) + dy]); d += w; if (i < L - 1 || !lost) out += down(d, i, i + 1, dy, lost); }); }
    return { out, d, path }; };
  ALL.forEach((q) => { const r = route(q); let g = '';
    if (r.lost) { const a = pass(q, 0, 0, true); const yb = q.ensemble ? Y(3) : Y(2); const x = X(r.lost); g += a.out + ink(c, [[x, yb], [x + 34, yb - 60], [x + 30, Y(0) + 60], [x + 2, Y(0) + 8]], 11, MADDER, { nib: 0.1, step: 24 }) + line(c, [[x - 2, Y(0) + 32], [x, Y(0) + 6], [x + 25, Y(0) + 17]], MADDER, 6); }
    const b = pass(q, r.lost, 0, false); g += b.out + seg(b.d, b.d + r.last, 4, 0) + shine(P, c, [...b.path, [X(b.d), Y(4)], [X(b.d + r.last), Y(4)]], 5) + swell(P, bead(c, X(r.total), Y(4), 20, ROYAL, 3));
    s += on([q], g, ` data-line="${r.lost}:${r.rest}"`); });
  s += each(on, ALL, (q) => route(q).total, (n) => line(c, [[X(n), y0 - 44], [X(n), Y(4) - 24]], NAVY, 3, ' stroke-dasharray="4 10"') + poly(c, [[X(n) - 14, y0 - 48], [X(n) + 14, y0 - 48], [X(n), y0 - 24]], ROYAL) + (n % 6 ? num(c, X(n), y0 - 62, n, { size: 44, anchor: 'middle', fill: ROYAL }) : ''), (n) => ` data-at="${n}"`);
  s += each(on, ALL, (q) => (route(q).lost ? 1 : 0), (k) => (k ? box(c, X(8.3) - 14, Y(0) - 72, 426, 52, SHEET, 6) + cross(c, X(8.3) + 14, Y(0) - 46, 10, MADDER, 6) + one(c, X(8.3) + 40, Y(0) - 34, t.back, 366, { size: 34, weight: 700, fill: MADDER }) : ''), (k) => ` data-back="${k}"`);
  s += on(ALL.filter((q) => q.delegue), box(c, 78, Y(4) + 6, 216, 40, PETROL, 6) + mid(c, 186, Y(4) + 37, t.deleg, 212, { size: 32, weight: 700, fill: WHITE }), ' data-deleg="1"');
  // the sum
  const y1 = 1132; s += leaf(c, 50, y1, 1100, 226) + each(on, ALL, (q) => route(q).total, (n) => num(c, 92, y1 + 138, n, { size: 138, fill: ROYAL }) + one(c, 286, y1 + 72, t.days[c.rtl && n > 10 ? 1 : c.rtl ? 0 : 1], 330, { size: 44, weight: 800 }), (n) => ` data-total="${n}"`);
  s += each(on, ALL, (q) => route(q).eq, (v) => num(c, 286, y1 + 134, v, { size: 46, weight: 700 }), (v) => ` data-eq="${v}"`);
  s += each(on, ALL, (q) => route(q).lost, (n) => (n ? badge(c, 'n', 114, y1 + 186, 24) + num(c, 156, y1 + 201, n, { size: 44, fill: MADDER }) + one(c, 200, y1 + 199, t.lost[n > 1 ? 1 : 0], 400, { size: 38, weight: 700, fill: MADDER }) : badge(c, 'y', 114, y1 + 186, 24) + one(c, 156, y1 + 199, t.none, 440, { size: 38, weight: 700, fill: PETROL })), (n) => ` data-lost="${n}"`);
  s += each(on, ALL, (q) => route(q).on.length, (n) => span(0, 2).map((i) => (i < n ? drop(c, 1096 - (2 - i) * 74, y1 + 70, 26, PETROL, i + 2) + tick(c, 1096 - (2 - i) * 74, y1 + 70, 11, WHITE, 6) : disc(c, 1096 - (2 - i) * 74, y1 + 70, 24, 'none', ` stroke="${STEEL}" stroke-width="4" stroke-dasharray="7 8"`))).join(''), (n) => ` data-on="${n}"`);
  const y2 = 1386; s += leaf(c, 50, y2, 1100, 104, 5, PINKL) + loop(c, 86, y2 + 28, 0.72, ROYAL, 12) + one(c, 268, y2 + 66, t.sign, 440, { size: 40, weight: 700 }) + num(c, 720, y2 + 70, DESKS.length * SECONDS, { size: 58 }) + one(c, 806, y2 + 66, t.sec, 300, { size: 40, weight: 600 });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 3. one mark, five questions ───────────────────────────────────────────
export function marques(t, rtl, k0 = TR_DEF) {
  const c = ctx(rtl); const P = 'eb3'; const H = 1660; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P);
  // the mark, on a sheet laid over blotting paper
  s += blot(c, P, 30, 220, 1140, 330) + leaf(c, 66, 246, 1068, 274);
  const MARK = {
    image: () => box(c, 664, 288, 420, 190, '#E9EDF3', 0, ` stroke="${STEEL}" stroke-width="4" stroke-dasharray="14 11"`) + [[664, 288], [1084, 288], [664, 478], [1084, 478]].map(([x, y]) => box(c, x - 9, y - 9, 18, 18, SHEET, 0, ` stroke="${NAVY}" stroke-width="4"`)).join('') + loop(c, 714, 326, 1.6, '#6B7FB8', 25),
    case: () => box(c, 664, 316, 96, 96, WHITE, 8, ` stroke="${NAVY}" stroke-width="7"`) + ink(c, [[682, 362], [706, 394], [736, 344], [782, 296]], 24, ROYAL, { nib: 0.4 }) + one(c, 806, 382, t.tick, 300, { size: 46, weight: 700 }),
    code: () => box(c, 700, 268, 330, 236, NAVY, 26) + box(c, 716, 284, 298, 204, SHEET, 14) + span(0, 5).map((i) => num(c, 749 + (c.rtl ? 5 - i : i) * 46, 402, '402718'[i], { size: 54, anchor: 'middle' }) + line(c, [[733 + i * 46, 424], [765 + i * 46, 424]], ROYAL, 6)).join('') + disc(c, 865, 322, 8, ROYAL) + many(c, [[[838, 322], [846, 322]], [[884, 322], [892, 322]]], ROYAL, 6),
    cle: () => disc(c, 722, 352, 44, 'none', ` stroke="${OCHRE}" stroke-width="19"`) + many(c, [[[764, 368], [916, 428]], [[878, 412], [864, 446]], [[912, 426], [896, 462]]], OCHRE, 19) + leaf(c, 934, 276, 176, 216, 5, WHITE) + mid(c, 1022, 324, t.cert, 180, { size: 32, weight: 800 }) + many(c, [[[960, 354], [1084, 354]], [[960, 382], [1060, 382]]], STEEL, 8) + drop(c, 1022, 440, 30, PETROL, 3) + tick(c, 1022, 440, 12, WHITE, 7),
  };
  s += TR_OPT.map((k) => on(k, one(c, 100, 372, t.name[k], 556, { size: 42, weight: 800 }) + ink(c, [[100, 408], [220, 402], [360, 410], [470, 404]], 14, PETROL, { nib: 1.2, step: 26 }) + MARK[k](), ` data-mark="${k}"`)).join('');
  // five questions; the stroke is full, runs dry half-way, or stays a dotted line
  const y0 = 606; const rh = 146; const DRY = [[62, 1], [250, 1], [430, 1], [560, 0.75], [700, 0.5], [820, 0.36], [930, 0.22]];
  const stroke = (v, y) => (v === 'y' ? ink(c, [[62, y], [300, y - 5], [640, y + 5], [980, y - 3], [1118, y]], 26, ROYAL, { nib: 1.35, step: 40, bead: 1 }) + bead(c, 1122, y, 17) : v === 'p' ? ink(c, [[62, y], [260, y - 4], [470, y + 3], [600, y]], 26, ROYAL, { nib: 1.35, step: 34 }) + DRY.slice(3).map(([x, k], i) => many(c, [-7, 0, 7].map((d, j) => [[x + 34 + j * 14, y + d], [x + 34 + j * 14 + 110 * k, y + d + 1]]), ROYAL, 5 * k + 1.5, ` stroke-opacity="${1 - i * 0.16}"`)).join('') : line(c, [[64, y], [1130, y]], STEEL, 5, ' stroke-dasharray="1 17"'));
  QUEST.forEach((q, i) => { const y = y0 + i * rh; s += one(c, 62, y + 40, t.q[q], 740, { size: 44, weight: 700 }); s += ['y', 'p', 'n'].map((v) => { const ks = TR_OPT.filter((k) => RATE[k][q] === v); return ks.length ? on(ks, stroke(v, y + 86) + badge(c, v, 842, y + 28, 29) + one(c, 888, y + 42, t.w[v], 270, { size: 44, weight: 800, fill: { y: PETROL, p: NAVY, n: MADDER }[v] }), ` data-ans="${q}:${v}"`) : ''; }).join(''); });
  const y2 = 1352; ['y', 'p', 'n'].forEach((v, i) => { const x = 50 + i * 372; s += leaf(c, x, y2, 356, 156) + badge(c, v, x + 60, y2 + 80, 34) + each(on, TR_OPT, (k) => tally(k)[v], (n) => num(c, x + 116, y2 + 108, n, { size: 84 }), (n) => ` data-${v}="${n}"`) + one(c, x + 182, y2 + 98, t.w[v], 178, { size: 35, weight: 700 }); });
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 4. three strokes of ink, fifteen years ────────────────────────────────
export function annees(t, rtl, v0 = AN.def) {
  const c = ctx(rtl); const P = 'eb4'; const H = 1660; const css = [base(P)]; const VS = span(AN.min, AN.max, AN.step); const on = ranger(P, css, v0); let s = sheet(c, t, H, P);
  const x0 = 92; const X = (v) => x0 + v * 67.6; const y0 = 420; const rh = 292;
  s += blot(c, P, 30, 220, 1140, 118, PINKL) + one(c, 72, 296, t.when, 560, { size: 46, weight: 800 }) + VS.map((v) => on([v], (c.rtl ? one(c, 1090, 298, t.years[v], 400, { size: 50, weight: 800, anchor: 'end', fill: ROYAL }) : num(c, 984, 302, v, { size: 88, anchor: 'end', fill: ROYAL }) + one(c, 1004, 298, t.year[Math.min(v, 2)], 140, { size: 44, weight: 700 })), ` data-t="${v}"`)).join('');
  t.f.forEach((name, i) => {
    const y = y0 + i * rh; const end = Math.min(AN.max, LASTS[i]); const good = VS.filter((v) => reopen(v).ok[i]); const bad = VS.filter((v) => !reopen(v).ok[i]); const ly = y + 186;
    s += leaf(c, 50, y - 48, 1100, 270) + num(c, 84, y + 12, i + 1, { size: 44, fill: PINKD }) + one(c, 128, y + 10, name, 560, { size: 44, weight: 800 });
    // the loop on the file: dark, or faded with a dotted outline
    s += on(good, loop(c, 860, y - 28, 1.12, ROYAL, 20) + badge(c, 'y', 746, y + 74, 27) + one(c, 788, y + 88, t.ok, 350, { size: 36, weight: 800, fill: PETROL }), ` data-ok="${i}"`) + on(bad, loop(c, 860, y - 28, 1.12, '#CBD4E4', 20) + badge(c, 'n', 746, y + 74, 27) + one(c, 788, y + 88, t.no, 360, { size: 36, weight: 800, fill: MADDER }), ` data-no="${i}"`);
    // fifteen years of ink: a full stroke, then a dry dotted line
    s += line(c, [[X(0), ly], [X(AN.max), ly]], STEEL, 5, ' stroke-dasharray="1 15"') + ink(c, [[X(0), ly], [X(end * 0.3), ly - 4], [X(end * 0.7), ly + 4], [X(end), ly]], 26, ROYAL, { nib: 1.35, step: 36, bead: i === 2 ? 1 : 15 }) + shine(P, c, [[X(0) + 14, ly], [X(end) - 10, ly]], 5) + disc(c, X(0), ly, 12, ROYAL);
    if (i < 2) s += num(c, X(end), ly - 34, end, { size: 38, anchor: 'middle' }); else s += bead(c, X(RENEW), ly, 24, PETROL, 4) + num(c, X(RENEW), ly - 38, RENEW, { size: 38, anchor: 'middle', fill: PETROL }) + one(c, X(RENEW) - 34, ly - 38, t.renew, 260, { size: 34, weight: 700, anchor: 'end', fill: PETROL });
  });
  // the steel rule: today, in year v
  const yb = y0 + 3 * rh - 66; s += VS.map((v) => on([v], [0, 1, 2].map((i) => { const ly = y0 + i * rh + 186; const x = X(v); return line(c, [[x, ly - 26], [x, ly + 26]], NAVY, 9) + poly(c, [[x - 15, ly + 40], [x + 15, ly + 40], [x, ly + 22]], NAVY); }).join(''), ` data-rule="${v}"`)).join('');
  s += [0, 5, 10, 15].map((v) => num(c, X(v), yb + 42, v, { size: 34, weight: 700, anchor: 'middle', fill: SOFT })).join('') + many(c, VS.map((v) => [[X(v), yb], [X(v), yb + (v % 5 ? 8 : 14)]]), STEEL, 4);
  const y2 = 1370; s += leaf(c, 50, y2, 1100, 160) + each(on, VS, (v) => reopen(v).n, (n) => num(c, 96, y2 + 116, n, { size: 112, fill: ROYAL }) + one(c, 200, y2 + 76, t.out[n > 1 ? 1 : 0], 640, { size: 42, weight: 800 }) + one(c, 200, y2 + 126, n > 1 ? t.cans : t.can, 640, { size: 38, weight: 600, fill: SOFT }) + span(0, 2).map((i) => (i < 3 - n ? drop(c, 876 + i * 96, y2 + 80, 33, '#D5DDE8', i + 2) + cross(c, 876 + i * 96, y2 + 80, 11, SOFT, 6) : bead(c, 876 + i * 96, y2 + 80, 33, ROYAL, i + 2))).join(''), (n) => ` data-n="${n}"`);
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── 5. the signing table, from above ──────────────────────────────────────
export function table(t, rtl, k0 = TB_DEF) {
  const c = ctx(rtl); const P = 'eb5'; const H = 1630; const css = [base(P)]; const on = picker(P, css, k0); let s = sheet(c, t, H, P); const cx = 600; const cy = 640;
  s += blot(c, P, 30, 220, 1140, 112, PINKL) + TB_OPT.map((k) => on(k, one(c, 72, 294, t.ev[k], 1040, { size: 50, weight: 800 }), ` data-ev="${k}"`)).join('');
  // the table: marbled paper under glass, a ring of navy, a blotter in the middle
  const tw = 1060; const th = 620; const ty = 372; s += box(c, 76, ty + 12, tw - 4, th, 'rgba(15,26,60,.2)', 300) + marbled(c, `${P}-tb`, HASH.fr.rien, 70, ty, tw, th, 300) + box(c, 70, ty, tw, th, 'none', 300, ` stroke="${NAVY}" stroke-width="14"`) + box(c, 92, ty + 22, tw - 44, th - 44, 'rgba(227,234,239,.5)', 278);
  const seats = [[62, 420], [446, 350], [830, 420], [742, 826], [150, 826]]; const w = 308; const h = 190;
  const seat = (k, i) => { const q = incident(k); if (i < SIGNED) return q.fresh ? 'redo' : k === 'depart' && i === 1 ? 'part' : 'ok'; if (i === 2 && k === 'refus') return 'refus'; if (i === 2 && k === 'absence') return 'absent'; if (i === 4 && k === 'lien') return 'lien'; return 'wait'; };
  seats.forEach(([x, y], i) => {
    s += leaf(c, x, y, w, h, 8) + num(c, x + 20, y + 44, i + 1, { size: 38, fill: PINKD }) + one(c, x + 52, y + 43, t.seat[i], 252, { size: 34, weight: 800 });
    s += each(on, TB_OPT, (k) => seat(k, i), (v) => { const lx = x + 58; const ly = y + 62; const dots = line(c, [[x + 30, y + 116], [x + w - 30, y + 116]], STEEL, 5, ' stroke-dasharray="1 14"');
      const kind = { ok: 'y', part: 'y', redo: 'n', refus: 'n', absent: 'p', lien: 'p' }[v];
      return (v === 'ok' || v === 'part' ? loop(c, lx, ly, 0.92, ROYAL, 17) : v === 'redo' ? loop(c, lx, ly, 0.92, '#C6D0E4', 17) + ink(c, [[x + 36, y + 112], [x + 130, y + 90], [x + w - 34, y + 74]], 13, MADDER, { nib: 1.2, step: 20 }) : v === 'refus' ? cross(c, x + w / 2, y + 90, 22, MADDER, 11) : v === 'lien' ? dots + many(c, [[[x + 176, y + 84], [x + 226, y + 84], [x + 210, y + 70]], [[x + 226, y + 84], [x + 210, y + 98]]], MADDER, 8) + disc(c, x + 140, y + 84, 13, 'none', ` stroke="${ROYAL}" stroke-width="8"`) : dots) + (kind ? badge(c, kind, x + 38, y + 156, 21) + one(c, x + 70, y + 168, t.st[v], 246, { size: 32, weight: 700, fill: { y: PETROL, n: MADDER, p: NAVY }[kind] }) : disc(c, x + 38, y + 156, 17, 'none', ` stroke="${STEEL}" stroke-width="4" stroke-dasharray="7 7"`) + one(c, x + 70, y + 168, t.st.wait, 230, { size: 33, weight: 600, fill: SOFT })); }, (v) => ` data-seat="${i + 1}:${v}"`);
  });
  // the file in the middle, with its version
  s += leaf(c, cx - 104, cy - 58, 208, 214, 6, WHITE) + mid(c, cx, cy - 8, t.ver, 190, { size: 36, weight: 700, fill: SOFT }) + each(on, TB_OPT, (k) => incident(k).version, (n) => num(c, cx, cy + 98, n, { size: 112, anchor: 'middle', fill: n > 1 ? MADDER : ROYAL }), (n) => ` data-ver="${n}"`) + swell(P, bead(c, cx + 74, cy + 130, 11));
  // the count, then what the software does
  const y1 = 1112; const cell = (i, f, label, name, kind) => { const x = 50 + i * 372; return leaf(c, x, y1, 356, 150) + badge(c, kind, x + 54, y1 + 78, 27) + each(on, TB_OPT, (k) => f(incident(k)), (n) => num(c, x + 100, y1 + 104, n, { size: 80 }) + one(c, x + 162, y1 + 92, typeof label === 'string' ? label : label[Math.min(n, 2)], 200, { size: 32, weight: 700 }), (n) => ` data-${name}="${n}"`); };
  s += cell(0, (q) => q.stand, t.stand, 'stand', 'y') + cell(1, (q) => q.redo, t.redo, 'redo', 'n') + cell(2, (q) => q.left, t.left, 'left', 'p');
  const y2 = 1290; s += blot(c, P, 50, y2, 1100, 204) + nib(c, P, 122, y2 + 170, 0.42, 14) + TB_OPT.map((k) => on(k, t.act[k].map((l, j) => one(c, 214, y2 + 88 + j * 62, l, 910, { size: 46, weight: 700 })).join(''), ` data-act="${k}"`)).join('');
  return s + foot(c, P, H, t.foot) + close(css, P);
}

// ── the controls above each figure ────────────────────────────────────────
const choice = (k, opts, def) => (l) => { const q = (CONTROLS[l] || CONTROLS.fr)[k]; return { type: 'choice', label: q.label, options: opts.map((v) => ({ value: v, label: q.options[v] })), default: def, readout: q.say }; };
export const empreinteControls = choice('empreinte', EM_OPT, EM_DEF);
export const filControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).fil; return { type: 'toggles', label: q.label, options: FI_OPT.map((v) => ({ value: v, label: q.options[v], on: FI_DEF[v] })), readout: q.say }; };
export const marquesControls = choice('marques', TR_OPT, TR_DEF);
export const anneesControls = (l) => { const q = (CONTROLS[l] || CONTROLS.fr).annees; return { type: 'range', label: q.label, min: AN.min, max: AN.max, step: AN.step, default: AN.def, format: q.format, readout: q.say }; };
export const tableControls = choice('table', TB_OPT, TB_DEF);
