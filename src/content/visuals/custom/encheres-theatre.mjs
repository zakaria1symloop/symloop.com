// Bespoke animated figures for the 2027 post "Site d'enchères" (the last ten seconds: many people, one result nobody can dispute).
// One world: a small theatre. Velvet, footlights, spotlight cones, ropes and sandbags, a prompter's book, a ticket window, plywood
// scenery of the lots. Edges are painted by hand (ragged but fixed), light is soft.
//  coverArt():   the cover; stage on the far side of the title, a clock with ten seconds left, paddles in the dark.
//  scene():      reader-driven choice (data-choice: how the sale is held): the wide stage, six messages, who believes they won.
//  horloge():    reader-driven range (data-v and --v, 2 to 90 s): backstage, a clock on a rope, a curtain that waits or falls.
//  souffleur():  reader-driven range (data-v, 650 to 750): the prompter's box and the open book, a maximum entered in advance.
//  guichet():    reader-driven choice (data-choice: accident of the network): a hand with a phone, one queue, the server's book.
//  salle():      reader-driven toggles (data-t-...: five rules): the house seen from the balcony, eight disputes.
// A state never relies on colour alone: each one has a sign or a word. Coordinates are logical and mirrored for Arabic; numbers are
// drawn left to right. Animation is CSS only. A reader-driven state only switches when the SVG sits inside the page wrapper
// ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is under 31 px.
import { C, ctx, text, rect, circle, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, WHO, span, nf, at, SC_OPT, SC_DEF, MSGS, hold, CO, LAST, REP, MINUTE, finish, SO, FLOOR, proxy, GU_OPT, GU_DEF, TICKET, BEFORE, MINE, RIVAL, FAST, counter, SA_OPT, SA_DEF, DISPUTES, closedBy, closed, opened,
} from './encheres-theatre-strings.mjs';

export const STRINGS = DRAWN;

const OX = '#8A2032'; const OXL = '#B8434E'; const OXD = '#4A0F1C'; const NIGHT = '#260911'; const CREAM = '#FFF1D2'; const PAPER = '#F7E8CB'; const BRASS = '#D7A750'; const BRASSD = '#8E6428'; const TEAL = '#12525A'; const TEALD = '#0B343C'; const TEALL = '#3A8C8C'; const MIST = '#A9D3CB'; const PINK = '#F2C6BE'; const WOOD = '#95633F'; const WOODD = '#5F3B27'; const INK = '#2B1015'; const SOFT = '#6B4238';

const r1 = (n) => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? '0' : String(v); };
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: 'sans', letter: 0 } : o);
// a text is checked against the room it has; overflows are reported to globalThis.__libOver (used by a check script only)
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const fit = (c, str, width, sz) => { const per = Math.floor(width / (sz * (c.rtl ? 0.47 : 0.51))); if (room(str) > per && globalThis.__libOver) globalThis.__libOver.push(`${room(str)}>${per} | ${str}`); };
const one = (c, x, y, str, width, o = {}) => { fit(c, str, width, o.size || 32); return say(c, x, y, str, { size: 32, ...o }); };
const mid = (c, x, y, str, width, o = {}) => one(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const a = o.anchor || 'start'; const flip = c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a; return text(c, x, y, str, { size: 36, weight: 700, ...o, anchor: flip, ...(c.rtl ? { font: 'sans' } : {}) }).replace('direction="rtl"', 'direction="ltr"'); };
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f,svg .${P}-sl{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .4s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
const picker = (P, css, k0) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${L.map((o) => `div[data-choice="${o}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, L.includes(k0)); }; };
const ranger = (P, css, v0) => { let n = 0; return (list, inner, extra = '') => { if (!list.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${list.map((v) => `div[data-v="${v}"]>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, list.includes(v0)); }; };
const toggler = (P, css, s0) => { let n = 0; return (conds, inner, extra = '') => { if (!conds.length) return ''; n += 1; const k = `${P}-w${n}`; css.push(`${conds.map((q) => `div${Object.entries(q).map(([o, on]) => (on ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}>svg .${k}`).join(',')}{opacity:1}`); return wrapG(P, k, inner, extra, conds.some((q) => Object.entries(q).every(([o, on]) => !!s0[o] === !!on))); }; };
const states = (opts, test) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, (m >> i) & 1]))).filter(test);
// one drawing per distinct value of f over a list of states
const each = (on, list, f, draw, extra) => [...new Set(list.map(f))].map((v) => on(list.filter((k) => f(k) === v), draw(v), extra ? extra(v) : '')).join('');

// ── paint ─────────────────────────────────────────────────────────────────
const wob = (a, b, j) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 2 * j; };
const pt = (c, [x, y]) => `${r1(c.X(x))} ${r1(y)}`;
// a painted shape: long edges are cut into short strokes that drift a little
const paint = (c, p, fill, j = 2, extra = '') => {
  const q = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.min(9, Math.round(L / 70))); for (let k = 0; k < n; k += 1) { const t = k / n; const z = k ? j : j * 0.4; q.push([a[0] + (b[0] - a[0]) * t + wob(a[0] + k, b[1], z), a[1] + (b[1] - a[1]) * t + wob(b[0], a[1] + k, z)]); } });
  return `<path d="M${q.map((a) => pt(c, a)).join('L')}Z" fill="${fill}" stroke="${fill.startsWith('url') ? 'none' : fill}" stroke-width="${Math.min(3, j * 1.2)}" stroke-linejoin="round"${extra}/>`;
};
const block = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const slab = (c, x, y, w, h, fill, j = 2, extra = '') => paint(c, block(x, y, w, h), fill, j, extra);
const disc = (c, x, y, r, fill, extra = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const oval = (c, x, y, rx, ry, fill, extra = '') => `<ellipse cx="${r1(c.X(x))}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${extra}/>`;
const line = (c, pts, col, w = 5, extra = '') => `<path d="M${pts.map((a) => pt(c, a)).join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const bend = (c, a, m, b, col, w = 4, extra = '') => `<path d="M${pt(c, a)}Q${pt(c, m)} ${pt(c, b)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
// loaded brush: many dry, slightly tilted strokes inside a rectangle
const dry = (c, x, y, w, h, col, n, op, seed = 1, th = 8, tilt = 0) => `<path d="${span(1, n).map((i) => { const l = w * (0.1 + Math.abs(wob(i, seed, 0.2))); const a = x + 6 + Math.abs(wob(seed, i, 1)) * Math.max(1, w - l - 12); const b = y + 6 + Math.abs(wob(i, i + seed, 1)) * (h - 12); return `M${pt(c, [a, b])}Q${pt(c, [a + l / 2, b + tilt * l * 0.5 + wob(i, 2, 5)])} ${pt(c, [a + l, b + tilt * l])}`; }).join('')}" fill="none" stroke="${col}" stroke-width="${th}" stroke-linecap="round" opacity="${op}"/>`;
const strokesDown = (c, x, y, w, h, col, n, op, seed = 1, th = 6) => `<path d="${span(1, n).map((i) => { const l = h * (0.2 + Math.abs(wob(i, seed, 0.5))); const a = x + Math.abs(wob(seed, i, 1)) * w; const b = y + Math.abs(wob(i, i + seed, 1)) * Math.max(1, h - l); return `M${pt(c, [a, b])}Q${pt(c, [a + wob(i, 3, 5), b + l / 2])} ${pt(c, [a + wob(i, 7, 3), b + l])}`; }).join('')}" fill="none" stroke="${col}" stroke-width="${th}" stroke-linecap="round" opacity="${op}"/>`;
const defs = (P, W2 = 58) => `<defs><linearGradient id="${P}-vel" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W2}" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#5A1220"/><stop offset=".28" stop-color="${OX}"/><stop offset=".5" stop-color="${OXL}"/><stop offset=".66" stop-color="${OX}"/><stop offset="1" stop-color="#5A1220"/></linearGradient><linearGradient id="${P}-dim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NIGHT}" stop-opacity=".62"/><stop offset=".4" stop-color="${NIGHT}" stop-opacity="0"/><stop offset="1" stop-color="${NIGHT}" stop-opacity=".42"/></linearGradient><radialGradient id="${P}-wall" cx=".5" cy=".62" r=".75"><stop offset="0" stop-color="#3C8E8E"/><stop offset=".5" stop-color="${TEAL}"/><stop offset="1" stop-color="${TEALD}"/></radialGradient><linearGradient id="${P}-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CREAM}" stop-opacity=".62"/><stop offset="1" stop-color="${CREAM}" stop-opacity=".1"/></linearGradient><radialGradient id="${P}-gl"><stop offset="0" stop-color="${CREAM}" stop-opacity=".85"/><stop offset=".4" stop-color="#FFD992" stop-opacity=".34"/><stop offset="1" stop-color="#FFD992" stop-opacity="0"/></radialGradient><linearGradient id="${P}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A4C30"/><stop offset="1" stop-color="#C08655"/></linearGradient><linearGradient id="${P}-br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D48C"/><stop offset=".5" stop-color="${BRASS}"/><stop offset="1" stop-color="${BRASSD}"/></linearGradient></defs>`;
const KEYS = (P) => `@keyframes ${P}-fk{0%,100%{opacity:.86}22%{opacity:1}41%{opacity:.74}63%{opacity:.96}80%{opacity:.8}}@keyframes ${P}-sw{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}@keyframes ${P}-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes ${P}-pl{0%,100%{opacity:.55}50%{opacity:1}}@keyframes ${P}-rt{to{transform:rotate(360deg)}}`;
const mv = (P, anim, inner, style = '') => `<g class="${P}-mv" style="animation:${P}-${anim};${style}">${inner}</g>`;
const halo = (c, P, x, y, r, op = 1) => disc(c, x, y, r, `url(#${P}-gl)`, op < 1 ? ` opacity="${op}"` : '');
const tick = (c, x, y, s, col, w = 7) => { const d = c.rtl ? -1 : 1; return line(c, [[x - d * s, y], [x - d * s * 0.25, y + s * 0.75], [x + d * s * 1.05, y - s * 0.8]], col, w); };
const cross = (c, x, y, s, col, w = 7) => line(c, [[x - s, y - s], [x + s, y + s]], col, w) + line(c, [[x + s, y - s], [x - s, y + s]], col, w);
// velvet
const velvet = (c, P, p, extra = '') => paint(c, p, `url(#${P}-vel)`, 3, extra) + paint(c, p, `url(#${P}-dim)`, 3);
const drape = (c, P, x, y, w, h, side) => { // a curtain tied back: side 1 = its free edge is on the far side
  const e = x + (side > 0 ? 0 : w); const f = (t) => e + side * w * t; const ty = y + h * 0.62;
  return velvet(c, P, [[e, y], [f(1), y], [f(0.94), y + h * 0.3], [f(0.72), y + h * 0.5], [f(0.42), ty], [f(0.56), y + h * 0.78], [f(0.66), y + h], [e, y + h]]) + [0.25, 0.45, 0.62, 0.8].map((t, i) => bend(c, [f(t), y + 6], [f(t * 0.94), y + h * 0.42], [f(t * 0.42 + 0.02), ty - 4], i % 2 ? '#5A1220' : '#D0626A', 5, ' opacity=".5"')).join('') + line(c, [[e, ty - 6], [f(0.44), ty + 4]], BRASS, 13) + line(c, [[e, ty - 9], [f(0.43), ty]], '#F3D48C', 4) + line(c, [[f(0.4), ty + 6], [f(0.42), ty + 54]], BRASS, 9);
};
const valance = (c, P, x, y, w, h, n) => { const s = w / n; return slab(c, x, y, w, h * 0.42, `url(#${P}-vel)`, 2) + span(0, n - 1).map((i) => { const a = x + i * s; return `<path d="M${pt(c, [a, y])}L${pt(c, [a + s, y])}L${pt(c, [a + s, y + h * 0.4])}Q${pt(c, [a + s / 2, y + h * 1.5])} ${pt(c, [a, y + h * 0.4])}Z" fill="url(#${P}-vel)"/>` + bend(c, [a, y + h * 0.4], [a + s / 2, y + h * 1.5], [a + s, y + h * 0.4], BRASS, 8) + bend(c, [a + 8, y + h * 0.18], [a + s / 2, y + h * 0.95], [a + s - 8, y + h * 0.18], '#5A1220', 4, ' opacity=".7"'); }).join('') + slab(c, x, y, w, 12, BRASS, 1.5); };
const footlight = (c, P, x, y, i, s = 1) => mv(P, `fk ${2.4 + (i % 4) * 0.45}s linear infinite`, halo(c, P, x, y - 16 * s, 62 * s)) + `<path d="M${pt(c, [x - 21 * s, y])}Q${pt(c, [x, y - 44 * s])} ${pt(c, [x + 21 * s, y])}Z" fill="${CREAM}"/>` + line(c, [[x - 24 * s, y + 3], [x + 24 * s, y + 3]], BRASS, 8 * s);
const cone = (c, P, x, y, x1, x2, y2, i = 0) => mv(P, `sw ${7 + i}s ease-in-out infinite`, paint(c, [[x - 12, y], [x + 12, y], [x2, y2], [x1, y2]], `url(#${P}-cone)`, 1), `transform-box:fill-box;transform-origin:50% 0`);
const boards = (c, P, x, y, w, h) => slab(c, x, y, w, h, `url(#${P}-fl)`, 2) + span(1, 9).map((i) => { const m = x + w / 2; const a = x + (w * i) / 10; return line(c, [[m + (a - m) * 0.86, y + 4], [a, y + h - 4]], WOODD, 3, ' opacity=".6"'); }).join('') + dry(c, x, y, w, h, '#E0AE78', 16, 0.35, 5, 5);
// someone in the audience, from behind; up = the paddle is raised
const back = (c, x, y, s, col, rim) => paint(c, [[x - 62 * s, y], [x - 58 * s, y - 44 * s], [x - 30 * s, y - 66 * s], [x + 30 * s, y - 66 * s], [x + 58 * s, y - 44 * s], [x + 62 * s, y]], col, 2) + slab(c, x - 13 * s, y - 84 * s, 26 * s, 28 * s, col, 1) + oval(c, x, y - 108 * s, 30 * s, 36 * s, col) + bend(c, [x - 29 * s, y - 120 * s], [x, y - 164 * s], [x + 29 * s, y - 120 * s], rim, 4 * s) + bend(c, [x - 58 * s, y - 45 * s], [x - 44 * s, y - 64 * s], [x - 26 * s, y - 67 * s], rim, 4 * s);
const paddle = (c, x, y, r, n, col = CREAM, ink = INK) => line(c, [[x, y + r - 4], [x, y + r + 44]], WOOD, 9) + disc(c, x, y, r + 4, BRASSD) + disc(c, x, y, r, col) + num(c, x, y + r * 0.42, n, { size: Math.max(34, r * 1.15), fill: ink, anchor: 'middle' });
const raised = (c, x, y, s, n, col, sleeve) => line(c, [[x + 48 * s, y - 40 * s], [x + 76 * s, y - 96 * s], [x + 66 * s, y - 150 * s]], sleeve, 24 * s) + disc(c, x + 66 * s, y - 160 * s, 14 * s, PINK) + paddle(c, x + 66 * s, y - 214 * s, 32 * s, n, col);
// ── plywood scenery ───────────────────────────────────────────────────────
const place = (x, y, s) => (p) => p.map(([a, b]) => [x + a * s, y + b * s]);
const wheel = (c, x, y, r) => disc(c, x, y, r, INK) + disc(c, x, y, r * 0.55, BRASS) + disc(c, x, y, r * 0.2, INK);
const forklift = (c, x, y, s) => { const g = place(x, y, s); const L = (p, col, w) => line(c, g(p), col, w * s); return L([[-150, -6], [-70, -150]], WOODD, 10) + L([[-160, -4], [-40, -4]], WOODD, 12)
  + paint(c, g([[-104, -20], [-108, -82], [-86, -104], [-18, -104], [-2, -62], [56, -62], [62, -20]]), BRASS, 2.4) + paint(c, g([[-104, -20], [-107, -62], [-60, -62], [-56, -20]]), '#B9822F', 2) + dry(c, x - 84 * s, y - 100 * s, 130 * s, 74 * s, '#F6DA98', 9, 0.6, 3, 7 * s, 0.1)
  + L([[-84, -104], [-70, -212], [16, -212], [38, -64]], INK, 11) + L([[-76, -216], [26, -216]], INK, 15) + paint(c, g([[-60, -110], [-62, -158], [-46, -158], [-42, -122], [-10, -122], [-10, -106]]), OX, 2) + L([[10, -70], [-6, -128]], INK, 7) + L([[-20, -134], [8, -122]], INK, 7)
  + slab(c, x + 68 * s, y - 238 * s, 11 * s, 232 * s, TEALD, 1.5) + slab(c, x + 88 * s, y - 238 * s, 11 * s, 232 * s, TEALD, 1.5) + L([[70, -190], [98, -190]], TEALD, 8) + L([[70, -120], [98, -120]], TEALD, 8) + L([[102, -92], [102, -40], [196, -40]], INK, 11)
  + slab(c, x + 112 * s, y - 118 * s, 78 * s, 70 * s, WOOD, 2) + L([[114, -84], [188, -84]], WOODD, 5) + L([[150, -116], [150, -50]], WOODD, 5) + wheel(c, x - 66 * s, y - 14 * s, 27 * s) + wheel(c, x + 36 * s, y - 14 * s, 31 * s); };
const generator = (c, x, y, s) => { const g = place(x, y, s); return line(c, g([[-96, -30], [-96, -128], [96, -128], [96, -30]]), INK, 12 * s) + paint(c, g([[-82, -24], [-82, -110], [84, -110], [84, -24]]), TEALL, 2) + dry(c, x - 76 * s, y - 104 * s, 150 * s, 76 * s, MIST, 10, 0.5, 4, 7 * s) + slab(c, x - 66 * s, y - 94 * s, 62 * s, 56 * s, INK, 2) + span(0, 3).map((i) => line(c, g([[-58, -84 + i * 12], [-14, -84 + i * 12]]), TEALL, 5 * s)).join('') + disc(c, x + 36 * s, y - 76 * s, 16 * s, CREAM) + line(c, g([[36, -76], [44, -86]]), OX, 5 * s) + slab(c, x + 14 * s, y - 50 * s, 48 * s, 14 * s, BRASS, 1) + wheel(c, x - 60 * s, y - 14 * s, 18 * s) + wheel(c, x + 60 * s, y - 14 * s, 18 * s); };
const van = (c, x, y, s) => { const g = place(x, y, s); return paint(c, g([[-150, -20], [-152, -138], [40, -140], [88, -132], [128, -80], [156, -70], [158, -20]]), CREAM, 2.4) + dry(c, x - 146 * s, y - 132 * s, 180 * s, 100 * s, '#E6CFA2', 16, 0.7, 6, 8 * s) + paint(c, g([[52, -122], [82, -118], [114, -80], [52, -80]]), TEAL, 2) + slab(c, x - 150 * s, y - 62 * s, 306 * s, 13 * s, OX, 1.5) + line(c, g([[40, -134], [40, -26]]), '#C9AE7E', 4 * s) + disc(c, x + 148 * s, y - 50 * s, 9 * s, BRASS) + wheel(c, x - 92 * s, y - 14 * s, 27 * s) + wheel(c, x + 100 * s, y - 14 * s, 27 * s); };
const sandbag = (c, x, y, w, str, st) => { const col = st === 'late' ? '#6D4A41' : st === 'last' ? BRASS : PAPER; return paint(c, [[x - w * 0.2, y], [x + w * 0.2, y], [x + w * 0.5, y + 22], [x + w * 0.52, y + 66], [x + w * 0.36, y + 80], [x - w * 0.36, y + 80], [x - w * 0.52, y + 66], [x - w * 0.5, y + 22]], col, 2) + line(c, [[x - w * 0.24, y + 4], [x + w * 0.24, y + 4]], OXD, 7) + num(c, x, y + 57, str, { size: 33, fill: st === 'late' ? CREAM : INK, anchor: 'middle' }); };
const card = (c, x, y, w, h, col, extra = '') => slab(c, x, y, w, h, col, 2.4, extra);
// a stage frame; everything inside is clipped
const frame = (c, P, y, h, fill) => `<clipPath id="${P}-pn"><rect x="80" y="${y}" width="1040" height="${h}" rx="8"/></clipPath><rect x="80" y="${y}" width="1040" height="${h}" rx="8" fill="${fill}"/>`;

const top = (c, t, H) => open(H, t.title, t.alt) + one(c, 80, 78, t.title, 1050, { size: 46, font: 'serif', fill: C.fg }) + one(c, 80, 130, t.header, 1050, { size: 32, fill: PINK });
const foot = (c, y, line1, note) => (line1 ? one(c, 80, y, line1, 1050, { size: 35, fill: C.fg }) : '') + one(c, 80, y + 50, note, 1050, { size: 32, fill: C.fg70 });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${calm(P)}</style></svg>`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'en0'; const H = 670; let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P);
  s += `<defs><linearGradient id="${P}-bg" x1="${rtl ? 1 : 0}" y1="0" x2="${rtl ? 0 : 1}" y2="1"><stop offset="0" stop-color="#5C1424"/><stop offset="1" stop-color="#33101A"/></linearGradient></defs><rect width="1200" height="${H}" fill="url(#${P}-bg)"/>`;
  s += slab(c, 800, -10, 420, 700, `url(#${P}-wall)`, 3) + strokesDown(c, 806, 0, 390, 520, TEALL, 34, 0.28, 4, 9);
  s += cone(c, P, 1010, 84, 850, 1170, 540) + boards(c, P, 796, 536, 420, 140) + oval(c, 1010, 560, 170, 24, '#FFE2AC', ' opacity=".55"');
  s += forklift(c, 986, 566, 1.0);
  // the clock: ten seconds left
  s += line(c, [[1010, 0], [1010, 130]], BRASSD, 8) + disc(c, 1010, 210, 92, BRASSD) + disc(c, 1010, 210, 86, `url(#${P}-br)`) + disc(c, 1010, 210, 72, CREAM) + span(0, 11).map((i) => { const a = (i * Math.PI) / 6; return line(c, [[1010 + Math.sin(a) * 63, 210 - Math.cos(a) * 63], [1010 + Math.sin(a) * 68, 210 - Math.cos(a) * 68]], SOFT, 5); }).join('') + num(c, 1010, 236, '10', { size: 74, fill: OX, anchor: 'middle' });
  s += drape(c, P, 1090, -10, 150, 690, -1) + velvet(c, P, [[770, -10], [836, -10], [828, 300], [806, 680], [770, 680]]) + line(c, [[832, 0], [826, 300], [806, 670]], BRASS, 7);
  // paddles in the dark
  s += [[868, 1, 1.0], [996, 2, 1.1], [1120, 3, 1.0]].map(([x, n, k], i) => mv(P, `up ${2.8 + i * 0.5}s ease-in-out infinite`, raised(c, x - 10, 700, k * 0.86, n, n === 2 ? '#FFD98C' : CREAM, '#1D070D')) + back(c, x - 10, 700, k * 0.86, '#1D070D', '#8D5B50')).join('');
  s += one(c, 60, 74, t.eyebrow, 640, { fill: PINK, weight: 500 }) + one(c, 60, 626, 'symloop.com', 300, { fill: PINK });
  t.title.forEach((l, k) => { s += one(c, 60, 226 + k * 140, l, 740, { size: t.titleSize, font: 'serif', fill: CREAM }); });
  s += slab(c, 62, 414, 210, 8, BRASS, 1.6) + slab(c, 286, 414, 60, 8, OXL, 1.6);
  s += one(c, 60, 492, t.subtitle[0], 700, { size: 44, fill: CREAM, weight: 400 }) + one(c, 60, 552, t.subtitle[1], 700, { size: 44, fill: '#F6CE84', weight: 600 });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. the wide stage ─────────────────────────────────────────────────────
export function scene(t, rtl, k0 = SC_DEF) {
  const c = ctx(rtl); const P = 'ens'; const H = 1500; const css = [base(P), KEYS(P)]; const on = picker(P, css, k0); let s = top(c, t, H) + defs(P) + frame(c, P, 166, 560, `url(#${P}-wall)`);
  s += `<g clip-path="url(#${P}-pn)">` + strokesDown(c, 90, 170, 1020, 400, TEALL, 60, 0.22, 7, 12);
  // a painted warehouse wall behind, then light and floor
  s += paint(c, [[300, 560], [300, 420], [420, 366], [540, 420], [540, 380], [660, 326], [780, 380], [780, 420], [900, 380], [900, 560]], '#0F454D', 3) + span(0, 5).map((i) => slab(c, 330 + i * 98, 462, 46, 40, i % 2 ? '#1C666B' : '#C99B55', 2)).join('');
  s += boards(c, P, 80, 548, 1040, 180) + cone(c, P, 420, 170, 440, 800, 600) + cone(c, P, 800, 170, 420, 780, 600, 2) + oval(c, 610, 596, 230, 34, '#FFE2AC', ' opacity=".55"') + forklift(c, 584, 602, 1.02);
  s += drape(c, P, 70, 166, 210, 470, 1) + drape(c, P, 920, 166, 210, 470, -1) + valance(c, P, 80, 166, 1040, 62, 8);
  // the sign that says whose clock closes the sale, hung on two ropes
  s += line(c, [[866, 200], [866, 292]], BRASSD, 6) + line(c, [[1030, 200], [1030, 292]], BRASSD, 6) + card(c, 806, 288, 284, 122, WOODD) + card(c, 814, 296, 268, 106, PAPER);
  SC_OPT.forEach((k) => { s += on(k, mid(c, 948, 340, t.sign[k][0], 262, { fill: INK, weight: 600 }) + mid(c, 948, 384, t.sign[k][1], 262, { fill: OX, weight: 700 })); });
  // the four bidders, from behind; the ones who believe they won stand up in the light
  s += span(0, 8).map((i) => footlight(c, P, 150 + i * 112, 672, i, 0.8)).join('');
  span(0, 3).forEach((i) => {
    const x = 222 + i * 240; const yes = SC_OPT.filter((k) => hold(k).believe.includes(i)); const no = SC_OPT.filter((k) => !yes.includes(k));
    s += on(no, back(c, x, 756, 0.92, '#1D070D', '#7E4A44') + paddle(c, x + 86, 690, 25, i + 1, '#C9A98F'), ` data-seat="${i}:0"`);
    s += on(yes, halo(c, P, x + 58, 520, 92, 0.8) + mv(P, `up ${2.2 + i * 0.3}s ease-in-out infinite`, raised(c, x, 756, 1.06, i + 1, '#FFD98C', '#1D070D')) + back(c, x, 756, 1.06, '#1D070D', '#F0B79B'), ` data-seat="${i}:1"`);
  });
  s += '</g>';
  // the six messages, on a playbill
  const y0 = 744; s += card(c, 80, y0, 1040, 476, PAPER) + dry(c, 90, y0 + 6, 1020, 464, '#EBD6AE', 22, 0.5, 3, 12);
  const col = [112, 330, 484, 668, 862]; const wd = [210, 130, 170, 190, 240];
  t.cols.forEach((h, i) => { s += one(c, col[i], y0 + 48, h, wd[i], { size: 32, fill: SOFT, weight: 600 }); });
  s += line(c, [[108, y0 + 64], [1092, y0 + 64]], OX, 4);
  MSGS.forEach((m, i) => {
    const y = y0 + 112 + i * 66; s += disc(c, 128, y - 11, 23, OX) + num(c, 128, y + 1, m.who + 1, { size: 33, fill: CREAM, anchor: 'middle' }) + one(c, 164, y, WHO[t.l][m.who], 160, { size: 34, fill: INK, weight: 500 });
    s += m.v ? num(c, 330, y, m.v, { size: 38, fill: INK }) : one(c, 330, y, t.me, 130, { size: 34, fill: INK, weight: 600 });
    s += num(c, 484, y, at(m.sent), { size: 32, weight: 400, fill: INK }) + num(c, 668, y, at(m.got, t.l), { size: 32, weight: m.got > 0 ? 700 : 400, fill: m.got > 0 ? OX : INK });
    const mark = (k) => hold(k).marks[i];
    [...new Set(SC_OPT.map(mark))].forEach((v) => {
      const good = v === 'ok'; const soft = v === 'lu' || v === 'note'; const bad = !good && !soft;
      s += on(SC_OPT.filter((k) => mark(k) === v), (good ? card(c, 846, y - 38, 256, 52, TEAL) : bad ? card(c, 846, y - 38, 256, 52, PINK) : '') + one(c, 862, y, t.marks[v], 232, { size: 33, fill: good ? CREAM : INK, weight: soft ? 400 : 700 }), ` data-mark="${i}:${v}"`);
    });
    if (i < 5) s += line(c, [[112, y + 21], [1088, y + 21]], '#D9BE8F', 2);
  });
  // the winner, the bid, and how many people go home happy
  const y1 = 1238; [[80, 420, t.win], [516, 220, t.at], [752, 368, t.believe]].forEach(([x, w, l], j) => { s += card(c, x, y1, w, 148, [BRASS, PAPER, OX][j]) + mid(c, x + w / 2, y1 + 44, l, w - 20, { size: 32, fill: j === 2 ? PINK : SOFT, weight: 600 }); });
  SC_OPT.forEach((k) => { const h = hold(k); s += on(k, mid(c, 290, y1 + 112, h.win < 0 ? t.nobody : WHO[t.l][h.win], 400, { size: h.win < 0 ? 44 : 58, font: 'serif', fill: INK, weight: 600 }) + num(c, 626, y1 + 114, h.price, { size: 62, fill: INK, anchor: 'middle' }) + num(c, 936, y1 + 118, h.believe.length, { size: 76, fill: CREAM, anchor: 'middle' }) + one(c, 80, 1436, t.line1[k], 1050, { size: 35, fill: C.fg }), ` data-believe="${h.believe.length}"`); });
  return s + foot(c, 1430, '', t.foot) + close(css, P);
}

// ── 2. backstage: a clock on a rope and a curtain that waits ──────────────
export function horloge(t, rtl, v0 = CO.def) {
  const c = ctx(rtl); const P = 'enh'; const H = 1396; const D = rtl ? -1 : 1; const VS = span(CO.min, CO.max, CO.step); const css = [base(P), KEYS(P)]; const on = ranger(P, css, v0); let s = top(c, t, H) + defs(P);
  s += frame(c, P, 166, 440, TEALD) + `<g clip-path="url(#${P}-pn)">` + span(0, 12).map((i) => slab(c, 80 + i * 82, 166, 78, 440, i % 3 ? '#0E3F47' : '#124A52', 2)).join('') + strokesDown(c, 90, 170, 1020, 430, TEALL, 46, 0.2, 9, 8);
  // the fly floor: ropes, pins, a ladder of light from the stage
  s += slab(c, 80, 192, 1040, 22, WOOD, 2) + dry(c, 80, 192, 1040, 22, '#C9935F', 14, 0.6, 2, 5) + span(0, 4).map((i) => line(c, [[560 + i * 46, 214], [560 + i * 46 + wob(i, 3, 3), 252]], '#B08A55', 6)).join('');
  s += halo(c, P, 280, 400, 260, 0.55);
  // the weight goes down while the seconds run out
  s += `<clipPath id="${P}-dr"><rect x="${c.RX(930, 160)}" y="214" width="160" height="392"/></clipPath><g clip-path="url(#${P}-dr)"><g class="${P}-sl" transform="translate(0 ${(CO.max - v0) * 1.9})">` + line(c, [[1010, 40], [1010, 246]], '#D9B679', 8) + [0, 1, 2].map((i) => slab(c, 958, 262 + i * 38, 104, 33, [BRASSD, '#7A5524', '#66461D'][i], 2)).join('') + line(c, [[1010, 240], [1010, 372]], INK, 9) + disc(c, 1010, 246, 15, BRASS) + '</g></g>';
  css.push(`.${P}-sl{transition:transform .35s ease}div>svg .${P}-dr{transform:translateY(calc((${CO.max} - var(--v,${v0})) * 1.9px))}`);
  s = s.replace(`<g class="${P}-sl" transform="translate(0`, `<g class="${P}-sl ${P}-dr" transform="translate(0`);
  s += line(c, [[280, 260], [280, 206], [1010, 206]], '#D9B679', 8) + [[280, 206], [1010, 206]].map(([x, y]) => disc(c, x, y, 24, BRASSD) + disc(c, x, y, 16, BRASS) + disc(c, x, y, 5, INK)).join('');
  // the clock face; the wedge of remaining seconds shrinks with the control
  const R = 112; const U = (2 * Math.PI * R) / CO.max;
  s += disc(c, 280, 412, 168, BRASSD) + disc(c, 280, 412, 160, `url(#${P}-br)`) + disc(c, 280, 412, 138, CREAM) + `<circle class="${P}-arc" cx="${c.X(280)}" cy="412" r="${R}" fill="none" stroke="${OX}" stroke-width="22" stroke-dasharray="${r1(v0 * U)} 900" transform="rotate(-90 ${c.X(280)} 412)"/>` + span(0, 17).map((i) => { const a = (i * Math.PI) / 9; return line(c, [[280 + Math.sin(a) * 128, 412 - Math.cos(a) * 128], [280 + Math.sin(a) * 134, 412 - Math.cos(a) * 134]], SOFT, 4); }).join('') + one(c, 280, 470, t.left, 200, { anchor: 'middle', size: 32, fill: SOFT, weight: 600 });
  css.push(`div>svg .${P}-arc{stroke-dasharray:calc(var(--v,${v0}) * ${r1(U * 10) / 10}px) 900px;transition:stroke-dasharray .35s ease}`);
  VS.forEach((v) => { s += on([v], num(c, 280, 434, v, { size: 88, fill: INK, anchor: 'middle' }), ` data-left="${v}"`); });
  // the board where the end is written in chalk
  s += line(c, [[540, 214], [540, 316]], '#B08A55', 6) + line(c, [[844, 214], [844, 316]], '#B08A55', 6) + card(c, 486, 312, 412, 200, WOODD) + card(c, 498, 324, 388, 176, '#173A3F') + dry(c, 504, 330, 376, 164, '#2A5A5E', 12, 0.6, 8, 12);
  const mvd = VS.filter((v) => finish(v, true).first > 0); s += on(mvd, mid(c, 692, 376, t.moves, 380, { size: 35, fill: CREAM })) + on(VS.filter((v) => !mvd.includes(v)), mid(c, 692, 376, t.stays, 380, { size: 35, fill: CREAM }));
  s += each(on, VS, (v) => at(finish(v, true).first), (q) => num(c, 692, 462, q, { size: 72, fill: '#FFD98C', anchor: 'middle' }), (q) => ` data-first="${q}"`) + '</g>';
  // two lanes of the same evening: the curtain falls at the announced end, or waits for a minute of silence
  const K = 4.5; const X0 = 530; const xt = (q) => X0 + q * K; const BW = 60;
  [[628, false, t.without], [894, true, t.withx]].forEach(([y, ext, name], j) => {
    s += `<clipPath id="${P}-l${j}"><rect x="80" y="${y + 58}" width="1040" height="190" rx="6"/></clipPath>` + one(c, 80, y + 38, name, 420, { size: 35, fill: CREAM, weight: 600 });
    s += each(on, VS, (v) => { const f = finish(v, ext); return `${f.lead.who}|${f.lead.v}`; }, (q) => { const [w, a] = q.split('|'); return one(c, 1040, y + 38, WHO[t.l][+w], 220, { size: 35, fill: '#FFD98C', weight: 700, anchor: 'end' }) + num(c, 1120, y + 38, a, { size: 38, fill: '#FFD98C', anchor: 'end' }); }, (q) => ` data-lane${j}="${q}"`);
    s += `<g clip-path="url(#${P}-l${j})">` + slab(c, 76, y + 56, 1050, 196, `url(#${P}-wall)`, 1) + strokesDown(c, 90, y + 60, 1020, 150, TEALL, 24, 0.25, 5 + j, 9) + slab(c, 76, y + 206, 1050, 46, `url(#${P}-fl)`, 2) + slab(c, 76, y + 64, 1050, 14, INK, 1.5);
    const move = (inner) => `<g class="${P}-sl ${P}-go" transform="translate(${r1(-D * v0 * K)} 0)">${inner}</g>`;
    // curtain: fixed at the announced end, or carried along with the last answer
    const wall = (x, w) => velvet(c, P, [[x, y + 50], [x + w, y + 50], [x + w, y + 250], [x - 6, y + 250], [x + 8, y + 150]]) + line(c, [[x + 1, y + 58], [x + 8, y + 150], [x - 5, y + 246]], BRASS, 7);
    const EL = REP[1].t + MINUTE; s += ext ? move(wall(xt(EL), 900)) : wall(X0, 620);
    if (ext) s += line(c, [[X0, y + 80], [X0, y + 204]], CREAM, 4, ' stroke-dasharray="3 12"');
    // the last bid, then the three answers; each is accepted if it hangs before the curtain
    let g = line(c, [[xt(0), y + 78], [xt(0), y + 112]], '#D9B679', 5) + sandbag(c, xt(0), y + 110, BW, LAST.v, 'last');
    REP.forEach((r) => { const ok = VS.filter((v) => finish(v, ext).taken.includes(r)); const no = VS.filter((v) => !ok.includes(v)); const x = xt(r.t); const rope = line(c, [[x, y + 78], [x, y + 112]], '#D9B679', 5); g += on(ok, rope + sandbag(c, x, y + 110, BW, r.v, 'ok') + disc(c, x, y + 212, 21, TEAL) + tick(c, x, y + 211, 9, CREAM, 6), ` data-ans="${j}:${r.v}:1"`) + on(no, rope + sandbag(c, x, y + 110, BW, r.v, 'late') + disc(c, x, y + 212, 21, CREAM) + cross(c, x, y + 212, 8, OX, 6), ` data-ans="${j}:${r.v}:0"`); });
    s += move(g) + '</g>';
  });
  css.push(`div>svg .${P}-go{transform:translateX(calc(var(--v,${v0}) * ${-D * K}px))}`);
  // the two ends, side by side
  const yb = 1160; s += card(c, 80, yb, 510, 116, '#5E2230') + card(c, 610, yb, 510, 116, BRASS) + one(c, 108, yb + 46, t.without, 470, { size: 31, fill: PINK }) + one(c, 638, yb + 46, t.end, 470, { size: 31, fill: INK, weight: 600 }) + num(c, 108, yb + 98, at(0), { size: 48, fill: CREAM }) + each(on, VS, (v) => at(finish(v, true).end), (q) => num(c, 638, yb + 98, q, { size: 48, fill: INK }), (q) => ` data-end="${q}"`);
  // French says 0 réponse, English 0 answers; in Arabic the word comes before its number
  const tally = (dx, n, col) => (rtl ? one(c, 376 + dx, yb + 96, t.ans[1], 130, { size: 33, fill: col }) + num(c, 488 + dx, yb + 98, n, { size: 44, fill: col }) : num(c, 392 + dx, yb + 98, n, { size: 44, fill: col, anchor: 'end' }) + one(c, 408 + dx, yb + 96, t.ans[n === 1 || (!n && t.l === 'fr') ? 0 : 1], 170, { size: 33, fill: col }));
  s += each(on, VS, (v) => finish(v, false).taken.length, (n) => tally(0, n, CREAM), (n) => ` data-n0="${n}"`) + tally(530, 2, INK);
  return s + foot(c, 1326, t.line1, t.foot) + close(css, P);
}

// ── 3. the prompter's box and the open book ───────────────────────────────
export function souffleur(t, rtl, v0 = SO.def) {
  const c = ctx(rtl); const P = 'enp'; const H = 1500; const VS = span(SO.min, SO.max, SO.step); const css = [base(P), KEYS(P)]; const on = ranger(P, css, v0); let s = top(c, t, H) + defs(P) + frame(c, P, 166, 372, `url(#${P}-wall)`);
  s += `<g clip-path="url(#${P}-pn)">` + strokesDown(c, 90, 170, 1020, 260, TEALL, 40, 0.25, 11, 11) + boards(c, P, 76, 420, 1050, 130) + cone(c, P, 300, 160, 170, 430, 480) + oval(c, 300, 470, 140, 20, '#FFE2AC', ' opacity=".6"') + cone(c, P, 800, 160, 590, 1040, 470, 2);
  s += van(c, 800, 474, 0.98);
  // the empty chair with its paddle
  s += slab(c, 252, 300, 96, 78, OX, 2) + slab(c, 246, 292, 108, 14, WOODD, 2) + slab(c, 240, 384, 122, 20, OXL, 2) + [[252, 404], [346, 404]].map(([x, y]) => slab(c, x, y, 12, 72, WOODD, 1.5)).join('') + slab(c, 250, 306, 10, 82, WOODD, 1.5) + slab(c, 342, 306, 10, 82, WOODD, 1.5) + mv(P, 'up 4s ease-in-out infinite', paddle(c, 300, 336, 30, 1, '#FFD98C'));
  s += drape(c, P, 66, 166, 150, 380, 1) + drape(c, P, 1000, 166, 134, 380, -1) + valance(c, P, 80, 166, 1040, 40, 11) + mid(c, 300, 262, t.chair, 330, { size: 32, fill: CREAM, weight: 600 }) + '</g>';
  // the hood of the prompter's box, lit from inside, rises over the book
  s += `<path d="M${pt(c, [440, 560])}Q${pt(c, [600, 372])} ${pt(c, [760, 560])}Z" fill="${WOODD}"/><path d="M${pt(c, [458, 562])}Q${pt(c, [600, 400])} ${pt(c, [742, 562])}Z" fill="${NIGHT}"/>` + halo(c, P, 600, 540, 120) + span(-3, 3).map((i) => bend(c, [600 + i * 14, 470], [600 + i * 30, 482], [600 + i * 46, 556], BRASS, 3, ' opacity=".55"')).join('') + oval(c, 600, 536, 25, 30, PINK) + paint(c, [[572, 536], [576, 506], [600, 498], [624, 506], [628, 536], [618, 520], [582, 520]], INK, 1.5);
  // the book
  const y0 = 566; const hB = 500; s += paint(c, [[70, y0 + 16], [600, y0 + 30], [1130, y0 + 16], [1130, y0 + hB + 10], [600, y0 + hB + 24], [70, y0 + hB + 10]], OXD, 3) + `<path d="M${pt(c, [84, y0 + 4])}Q${pt(c, [350, y0 - 14])} ${pt(c, [600, y0 + 18])}Q${pt(c, [850, y0 - 14])} ${pt(c, [1116, y0 + 4])}L${pt(c, [1116, y0 + hB])}Q${pt(c, [850, y0 + hB - 16])} ${pt(c, [600, y0 + hB + 14])}Q${pt(c, [350, y0 + hB - 16])} ${pt(c, [84, y0 + hB])}Z" fill="${PAPER}"/>` + dry(c, 96, y0 + 14, 480, hB - 30, '#ECD8B2', 16, 0.55, 4, 11) + dry(c, 624, y0 + 14, 480, hB - 30, '#ECD8B2', 16, 0.55, 9, 11) + line(c, [[600, y0 + 20], [600, y0 + hB + 10]], '#C7A676', 8) + slab(c, 590, y0 + 14, 14, 90, OX, 1.5);
  s += one(c, 116, y0 + 60, t.left, 440, { size: 34, fill: OX, weight: 700 }) + one(c, 636, y0 + 60, t.right, 460, { size: 34, fill: OX, weight: 700 }) + line(c, [[116, y0 + 78], [566, y0 + 78]], OX, 3) + line(c, [[636, y0 + 78], [1086, y0 + 78]], OX, 3);
  const steps = (v) => proxy(v).steps;
  span(0, 3).forEach((i) => {
    const y = y0 + 142 + i * 96; const st = steps(v0)[i];
    if (!i) s += one(c, 116, y, t.secret, 330, { size: 34, fill: INK, weight: 600 }); else s += disc(c, 136, y - 12, 23, TEAL) + num(c, 136, y, st.who + 1, { size: 33, fill: CREAM, anchor: 'middle' }) + one(c, 174, y, `${WHO[t.l][st.who]} ${st.who === 2 && t.offerF ? t.offerF : t.offer}`, 270, { size: 34, fill: INK }) + num(c, 566, y + 2, st.v, { size: 42, fill: INK, anchor: 'end' });
    if (!i) VS.forEach((v) => { s += on([v], card(c, 462, y - 44, 112, 60, BRASS) + num(c, 518, y + 2, v, { size: 42, fill: INK, anchor: 'middle' }), ` data-max="${v}"`); });
    s += each(on, VS, (v) => `${steps(v)[i].price}|${steps(v)[i].lead}`, (q) => { const [p, w] = q.split('|').map(Number); return num(c, 636, y + 6, p, { size: 54, fill: INK }) + disc(c, 780, y - 12, 23, w ? TEAL : OX) + num(c, 780, y, w + 1, { size: 33, fill: CREAM, anchor: 'middle' }) + one(c, 816, y, `${WHO[t.l][w]} ${t.leads}`, 280, { size: 34, fill: w ? TEAL : OX, weight: 700 }); }, (q) => ` data-step="${i}:${q}"`);
    if (i < 3) s += line(c, [[116, y + 34], [566, y + 34]], '#DCC190', 2) + line(c, [[636, y + 34], [1086, y + 34]], '#DCC190', 2);
  });
  // the batten: where the price stopped, where the maximum was
  const yb = 1160; const xb = (v) => 130 + ((v - FLOOR) / (SO.max - FLOOR)) * 940; s += slab(c, 100, yb - 9, 1000, 18, WOOD, 2) + span(0, 15).map((i) => line(c, [[xb(FLOOR + i * 10), yb - (i % 5 ? 12 : 20)], [xb(FLOOR + i * 10), yb + 12]], i % 5 ? '#C9935F' : CREAM, 4)).join('');
  VS.forEach((v) => { const r = proxy(v); const a = xb(r.price); const b = xb(v); s += on([v], line(c, [[xb(FLOOR), yb], [a, yb]], BRASS, 12) + disc(c, a, yb, 20, CREAM) + disc(c, a, yb, 11, OX) + num(c, a, yb - 34, r.price, { size: 40, fill: CREAM, anchor: 'middle' }) + paint(c, [[b, yb + 16], [b + 16, yb + 42], [b - 16, yb + 42]], BRASS, 1) + num(c, b, yb + 78, v, { size: 36, fill: BRASS, anchor: b > 1000 ? 'middle' : 'middle' }), ` data-bar="${v}:${r.price}"`); });
  s += one(c, 130, yb + 78, t.max, 200, { size: 32, fill: BRASS });
  const y1 = 1262; s += card(c, 80, y1, 334, 130, PAPER) + card(c, 433, y1, 334, 130, BRASS) + card(c, 786, y1, 334, 130, OX) + mid(c, 247, y1 + 42, t.price, 310, { fill: SOFT, weight: 600 });
  s += each(on, VS, (v) => proxy(v).price, (p) => num(c, 247, y1 + 106, p, { size: 58, fill: INK, anchor: 'middle' }), (p) => ` data-price="${p}"`) + each(on, VS, (v) => proxy(v).win, (w) => mid(c, 600, y1 + 42, t.win[w], 310, { fill: INK, weight: 600 }) + mid(c, 600, y1 + 104, WHO[t.l][w], 310, { size: 50, font: 'serif', fill: INK, weight: 600 }), (w) => ` data-win="${w}"`);
  s += each(on, VS, (v) => (proxy(v).win ? 'x' : proxy(v).spare), (q) => (q === 'x' ? mid(c, 953, y1 + 80, t.passed, 320, { size: 42, font: 'serif', fill: CREAM }) : mid(c, 953, y1 + 42, t.spare, 320, { fill: PINK, weight: 600 }) + num(c, 953, y1 + 106, q, { size: 58, fill: CREAM, anchor: 'middle' })), (q) => ` data-spare="${q}"`);
  return s + foot(c, 1436, t.line1, t.foot) + close(css, P);
}

// ── 4. the ticket window ──────────────────────────────────────────────────
export function guichet(t, rtl, k0 = GU_DEF) {
  const c = ctx(rtl); const P = 'eng'; const H = 1240; const D = rtl ? -1 : 1; const css = [base(P), KEYS(P), `@keyframes ${P}-tk{0%,10%{transform:translateX(0)}60%,100%{transform:translateX(${D * 58}px)}}`]; const on = picker(P, css, k0); let s = top(c, t, H) + defs(P) + frame(c, P, 166, 700, '#5A1826');
  s += `<g clip-path="url(#${P}-pn)">` + span(0, 9).map((i) => slab(c, 80 + i * 106, 166, 52, 560, '#6A2030', 2)).join('') + strokesDown(c, 90, 170, 1020, 540, '#8C3443', 40, 0.35, 6, 8) + slab(c, 76, 716, 1050, 160, `url(#${P}-fl)`, 2) + dry(c, 80, 722, 1040, 140, '#E0AE78', 16, 0.35, 4, 7);
  // the booth: pediment, bulbs, window, counter
  s += slab(c, 636, 290, 456, 440, TEALD, 3) + slab(c, 650, 304, 428, 420, TEAL, 3) + strokesDown(c, 660, 310, 410, 400, TEALL, 24, 0.3, 3, 9) + paint(c, [[616, 296], [864, 196], [1112, 296]], BRASSD, 3) + paint(c, [[652, 288], [864, 206], [1076, 288]], BRASS, 3) + mid(c, 864, 276, t.booth, 230, { size: 38, font: 'serif', fill: INK, weight: 600 });
  s += span(0, 8).map((i) => mv(P, `fk ${2 + (i % 3) * 0.6}s linear infinite`, halo(c, P, 668 + i * 49, 316, 28)) + disc(c, 668 + i * 49, 316, 8, CREAM)).join('');
  s += slab(c, 682, 344, 364, 246, BRASSD, 2) + slab(c, 694, 356, 340, 234, PAPER, 2) + dry(c, 700, 362, 328, 222, '#EBD6AE', 12, 0.55, 5, 11) + mid(c, 864, 402, t.book, 330, { size: 33, fill: OX, weight: 700 }) + line(c, [[716, 418], [1012, 418]], OX, 3);
  s += slab(c, 640, 590, 448, 30, WOOD, 2) + slab(c, 640, 620, 448, 12, WOODD, 2);
  const lineOf = (y, a, b, tm, col) => one(c, 716, y, a, 200, { size: 32, fill: col, weight: 700 }) + num(c, 1012, y, b, { size: 38, fill: col, anchor: 'end' }) + (tm ? num(c, 716, y + 42, tm, { size: 31, weight: 400, fill: SOFT }) : '');
  GU_OPT.forEach((k) => { const r = counter(k); const b = r.book[0]; s += on(k, b ? `${one(c, 716, 472, t.no, 60, { size: 33, fill: INK })}${num(c, 716 + (rtl ? 66 : 56), 472, TICKET, { size: 38, fill: INK })}${num(c, 1012, 472, b.v, { size: 48, fill: INK, anchor: 'end' })}${num(c, 716, 528, at(b.t), { size: 33, weight: 400, fill: SOFT })}${disc(c, 990, 540, 25, TEAL)}${tick(c, 990, 539, 11, CREAM, 6)}` : lineOf(472, t.other, RIVAL, '', SOFT) + one(c, 716, 534, t.none, 300, { size: 33, fill: OX, weight: 700 }), ` data-book="${r.book.length}"`); });
  // the clerk's hand and its stamp on the counter
  s += line(c, [[1060, 700], [1010, 640], [968, 612]], INK, 38) + oval(c, 958, 604, 26, 20, PINK) + slab(c, 926, 566, 26, 34, OX, 1.5) + disc(c, 939, 560, 14, OXL) + slab(c, 914, 598, 50, 12, WOODD, 1);
  // one queue: posts, a velvet rope, tickets on their way
  s += [470, 610].map((x) => slab(c, x - 6, 668, 12, 110, BRASS, 1) + disc(c, x, 662, 13, '#F3D48C') + oval(c, x, 782, 30, 9, BRASSD)).join('') + bend(c, [470, 680], [540, 752], [610, 680], OXL, 13);
  const tk = (x, y, dim) => `<g transform="rotate(${-7 * D} ${r1(c.X(x))} ${y})">${paint(c, [[x - 52, y - 30], [x + 52, y - 30], [x + 52, y - 8], [x + 44, y], [x + 52, y + 8], [x + 52, y + 30], [x - 52, y + 30], [x - 52, y + 8], [x - 44, y], [x - 52, y - 8]], dim ? '#D9B79A' : '#FFD98C', 1.4)}${num(c, x, y + 13, TICKET, { size: 38, fill: INK, anchor: 'middle' })}</g>`;
  s += on(['perdue', 'double', 'avance'], mv(P, 'tk 3.4s ease-in-out infinite', tk(500, 380))) + on(['perdue', 'double'], mv(P, 'tk 3.4s ease-in-out 1.1s infinite', tk(500, 460, true)) + mid(c, 548, 540, t.same, 170, { size: 31, fill: CREAM, weight: 600 }));
  s += on('perdue', line(c, [[596, 320], [560, 320]], CREAM, 6, ' stroke-dasharray="10 12"') + cross(c, 526, 320, 13, CREAM, 8) + line(c, [[492, 320], [456, 320]], CREAM, 6, ' stroke-dasharray="10 12"')) + on('avance', disc(c, 540, 510, 46, BRASSD) + disc(c, 540, 510, 38, CREAM) + line(c, [[540, 510], [540, 484]], INK, 6) + line(c, [[540, 510], [560, 522]], OX, 6) + num(c, 540, 600, `+${FAST} s`.replace(' s', rtl ? '' : ' s'), { size: 36, fill: CREAM, anchor: 'middle' })) + on('coupure', line(c, [[450, 430], [516, 430], [530, 408]], CREAM, 9) + line(c, [[566, 452], [580, 430], [628, 430]], CREAM, 9) + mv(P, 'pl 1.4s ease-in-out infinite', line(c, [[540, 380], [556, 402]], '#FFD98C', 7) + line(c, [[556, 474], [542, 452]], '#FFD98C', 7) + line(c, [[528, 462], [518, 482]], '#FFD98C', 7)));
  // the hand that holds the phone
  s += paint(c, [[196, 880], [210, 736], [176, 640], [196, 560], [420, 560], [446, 650], [398, 740], [410, 880]], PINK, 3) + slab(c, 184, 796, 244, 90, '#1D070D', 3) + slab(c, 130, 206, 310, 508, INK, 2) + slab(c, 144, 222, 282, 476, '#103C43', 1.5) + line(c, [[252, 238], [318, 238]], INK, 9);
  s += [0, 1, 2, 3].map((i) => line(c, [[448, 512 + i * 46], [408 + (i % 2) * 6, 518 + i * 46]], PINK, 33)).join('') + line(c, [[126, 640], [140, 540], [156, 500]], PINK, 40);
  GU_OPT.forEach((k) => {
    const L = t.phone[k]; const off = k === 'coupure'; s += on(k, L.slice(0, 3).map((l, i) => { const y = 296 + i * 84; const n = /^\d\d:/.test(l); return (n ? num(c, 285, y, l, { size: 42, fill: '#FFD98C', anchor: 'middle' }) : mid(c, 285, y, l, 272, { size: 33, fill: i === 1 && k !== 'double' ? PINK : CREAM, weight: 500 })) + (i < 2 ? line(c, [[176, y + 28], [394, y + 28]], '#1F5E66', 3) : ''); }).join('') + card(c, 154, 520, 262, 152, off ? PINK : BRASS) + (off ? num(c, 285, 582, '?', { size: 58, fill: OX, anchor: 'middle' }) : tick(c, 285, 562, 20, TEALD, 10)) + mid(c, 285, 644, L[3], 256, { size: 36, fill: INK, weight: 700 }), ` data-phone="${k}"`);
  });
  s += '</g>';
  const y1 = 884; s += card(c, 80, y1, 510, 136, TEAL) + card(c, 610, y1, 510, 136, BRASS) + one(c, 112, y1 + 82, t.asked, 330, { size: 36, fill: CREAM, weight: 600 }) + one(c, 642, y1 + 82, t.wrote, 330, { size: 36, fill: INK, weight: 600 });
  s += each(on, GU_OPT, (k) => counter(k).asked, (n) => num(c, 526, y1 + 98, n, { size: 88, fill: CREAM, anchor: 'middle' }), (n) => ` data-asked="${n}"`) + each(on, GU_OPT, (k) => counter(k).book.length, (n) => num(c, 1056, y1 + 98, n, { size: 88, fill: INK, anchor: 'middle' }), (n) => ` data-wrote="${n}"`);
  s += card(c, 80, 1038, 1040, 90, PAPER); GU_OPT.forEach((k) => { s += on(k, mid(c, 600, 1096, t.verdict[k], 1000, { size: 40, font: 'serif', fill: INK, weight: 600 })); });
  return s + foot(c, 1140, '', t.foot) + close(css, P);
}

// ── 5. the house, from the balcony ────────────────────────────────────────
export function salle(t, rtl, s0 = SA_DEF) {
  const c = ctx(rtl); const P = 'enb'; const H = 1636; const css = [base(P), KEYS(P)]; const on = toggler(P, css, s0); let s = top(c, t, H) + defs(P, 30) + frame(c, P, 166, 600, '#3A0E19');
  const all = states(SA_OPT, () => true); const need = (i, yes) => { const d = DISPUTES[i]; if (!d) return yes ? [] : [{}]; return yes ? [Object.fromEntries(d.map((r) => [r, 1]))] : d.map((r) => ({ [r]: 0 })); };
  s += `<g clip-path="url(#${P}-pn)">` + strokesDown(c, 90, 170, 1020, 300, '#5E1A28', 40, 0.5, 4, 14);
  // the small bright stage far away, boxes on both sides
  s += halo(c, P, 600, 290, 330, 0.7) + slab(c, 396, 182, 408, 172, BRASSD, 3) + slab(c, 410, 194, 380, 156, `url(#${P}-wall)`, 2) + slab(c, 410, 318, 380, 32, `url(#${P}-fl)`, 1) + cone(c, P, 600, 194, 520, 690, 330) + van(c, 520, 336, 0.42) + forklift(c, 610, 336, 0.42) + generator(c, 712, 336, 0.42) + drape(c, P, 406, 194, 66, 156, 1) + drape(c, P, 728, 194, 66, 156, -1) + valance(c, P, 406, 190, 388, 20, 9);
  [[110, 1], [1090, -1]].forEach(([x, d]) => { [212, 322].forEach((y) => { s += paint(c, [[x - d * 40, y], [x + d * 130, y + 12], [x + d * 130, y + 66], [x - d * 40, y + 80]], NIGHT, 2) + paint(c, [[x - d * 40, y + 50], [x + d * 140, y + 50], [x + d * 140, y + 78], [x - d * 40, y + 96]], `url(#${P}-vel)`, 2) + line(c, [[x - d * 40, y + 50], [x + d * 140, y + 50]], BRASS, 6) + halo(c, P, x + d * 60, y + 30, 40, 0.8); }); });
  // rows of seats, nearer rows are larger
  const row = (y, n, w, h, x0, gap) => span(0, n - 1).map((i) => { const x = x0 + i * gap; return `<path d="M${pt(c, [x - w / 2, y])}L${pt(c, [x - w / 2, y - h * 0.62])}Q${pt(c, [x, y - h * 1.3])} ${pt(c, [x + w / 2, y - h * 0.62])}L${pt(c, [x + w / 2, y])}Z" fill="url(#${P}-sg)" stroke="${OXD}" stroke-width="3"/>` + bend(c, [x - w * 0.36, y - h * 0.62], [x, y - h * 1.08], [x + w * 0.36, y - h * 0.62], '#D9767A', Math.max(2, w / 30), ' opacity=".55"'); }).join('');
  s += `<defs><linearGradient id="${P}-sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${OXL}"/><stop offset=".45" stop-color="${OX}"/><stop offset="1" stop-color="#4F1120"/></linearGradient></defs>` + row(410, 15, 48, 36, 236, 52) + row(452, 14, 60, 44, 178, 65) + row(506, 13, 76, 54, 114, 81);
  const seat = (i) => (i < 4 ? [186 + i * 243, 608, 0.8] : [262 + (i - 4) * 243, 744, 0.96]);
  const person = (i) => {
    const [x, y, k] = seat(i); const yes = need(i, true); const no = need(i, false); const body = ['#2E7F83', '#8C4A55', '#23686D', '#A06A4C', '#3A8C8C', '#93505A', '#2A7276', '#A8734F'][i];
    return on(no, halo(c, P, x + 58 * k, y - 170 * k, 78 * k, 0.75) + mv(P, `up ${2.3 + (i % 4) * 0.35}s ease-in-out infinite`, raised(c, x, y - 14, k, i + 1, '#FFD98C', body) + disc(c, x - 64 * k, y - 132 * k, 25, CREAM) + num(c, x - 64 * k, y - 119 * k, '!', { size: 40, fill: OX, anchor: 'middle' })) + back(c, x, y - 14, k, body, '#F0B79B'), ` data-seat="${i + 1}:0"`)
      + on(yes, back(c, x, y + 18, k * 0.94, body, '#8D5B50') + paddle(c, x + 84 * k, y - (i < 4 ? 108 : 84) * k, 26, i + 1, '#D9B79A') + disc(c, x - 62 * k, y - 86 * k, 24, TEAL) + tick(c, x - 62 * k, y - 87 * k, 10, CREAM, 6), ` data-seat="${i + 1}:1"`);
  };
  s += span(0, 3).map(person).join('') + row(630, 11, 98, 74, 96, 101) + span(4, 7).map(person).join('') + row(772, 9, 124, 80, 86, 130);
  s += '</g>' + slab(c, 72, 752, 1056, 16, BRASS, 2) + slab(c, 72, 768, 1056, 26, `url(#${P}-vel)`, 2);
  // five levers on the fly rail
  const yl = 812; s += slab(c, 80, yl, 1040, 126, TEALD, 2.4);
  SA_OPT.forEach((k, i) => { const x = 184 + i * 208; s += slab(c, x - 34, yl + 50, 68, 20, INK, 1.5) + on([{ [k]: 1 }], line(c, [[x, yl + 58], [x + 20, yl + 18]], CREAM, 9) + disc(c, x + 22, yl + 16, 12, '#FFD98C') + tick(c, x - 50, yl + 40, 10, '#FFD98C', 6)) + on([{ [k]: 0 }], line(c, [[x, yl + 58], [x - 20, yl + 24]], '#5F8A8C', 9) + disc(c, x - 22, yl + 22, 12, '#5F8A8C')) + on([{ [k]: 1 }], mid(c, x, yl + 108, t.rules[i], 206, { size: 32, fill: '#FFD98C', weight: 700 }), ` data-rule="${k}:1"`) + on([{ [k]: 0 }], mid(c, x, yl + 108, t.rules[i], 206, { size: 32, fill: MIST, weight: 400 }), ` data-rule="${k}:0"`); });
  const yc = 956; s += card(c, 80, yc, 510, 104, TEAL) + card(c, 610, yc, 510, 104, PINK);
  s += [...new Set(all.map((q) => closed(q).length))].map((n) => on(all.filter((q) => closed(q).length === n), num(c, 536, yc + 78, n, { size: 76, fill: CREAM, anchor: 'middle' }) + num(c, 1066, yc + 78, DISPUTES.length - n, { size: 76, fill: OX, anchor: 'middle' }), ` data-closed="${n}"`)).join('') + one(c, 112, yc + 66, t.done, 380, { size: 40, fill: CREAM, weight: 600 }) + one(c, 642, yc + 66, t.open, 380, { size: 40, fill: INK, weight: 600 });
  const y0 = 1078; s += card(c, 80, y0, 1040, 448, PAPER) + dry(c, 90, y0 + 6, 1020, 436, '#EBD6AE', 20, 0.5, 8, 12);
  t.items.forEach((l, i) => { const y = y0 + 48 + i * 53; s += disc(c, 128, y - 11, 21, SOFT) + num(c, 128, y + 1, i + 1, { size: 32, fill: CREAM, anchor: 'middle' }) + one(c, 168, y, l, 700, { size: 33, fill: INK, weight: 500 }) + on(need(i, true), disc(c, 916, y - 11, 19, TEAL) + tick(c, 916, y - 12, 8, CREAM, 5) + one(c, 950, y, t.st[1], 150, { size: 33, fill: TEAL, weight: 700 }), ` data-item="${i + 1}:1"`) + on(need(i, false), disc(c, 916, y - 11, 19, OX) + num(c, 916, y, '!', { size: 31, fill: CREAM, anchor: 'middle' }) + one(c, 950, y, t.st[0], 150, { size: 33, fill: OX, weight: 700 }), ` data-item="${i + 1}:0"`) + (i < 7 ? line(c, [[112, y + 15], [1088, y + 15]], '#DCC190', 2) : ''); });
  return s + foot(c, 1572, t.line1, t.foot) + close(css, P);
}

// ── reader controls (declared by the post's visuals module) ───────────────
const said = (locale) => CONTROLS[locale] || CONTROLS.fr;
const choice = (key, OPT, def) => (locale) => { const w = said(locale)[key]; return { type: 'choice', label: w.label, options: OPT.map((value, i) => ({ value, label: w.options[i] })), default: def, readout: w.say }; };
const range = (key, B) => (locale) => { const w = said(locale)[key]; return { type: 'range', label: w.label, min: B.min, max: B.max, step: B.step, default: B.def, format: w.format, readout: w.say }; };
export const sceneControls = choice('scene', SC_OPT, SC_DEF);
export const horlogeControls = range('horloge', CO);
export const souffleurControls = range('souffleur', SO);
export const guichetControls = choice('guichet', GU_OPT, GU_DEF);
export const salleControls = (locale) => { const w = said(locale).salle; return { type: 'toggles', label: w.label, options: SA_OPT.map((value, i) => ({ value, label: w.options[i], on: SA_DEF[value] })), readout: w.say }; };
