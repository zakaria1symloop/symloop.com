// Bespoke animated figures for the 2027 post "Logiciel ambulance" (the line stays open until the patient is handed over).
// One world: an old telephone switchboard seen from the front, dark walnut and ebonite black, brass jacks, thick braided cloth cords
// in petrol blue, cherry, cream and moss, small amber lamps, enamel number plates, paper tickets held by a clip, a round clock.
// A cord joins a request to a vehicle; a lit lamp means that the line is still open. No siren, no emblem, no face, no body.
//  coverArt():  the cover; a cabinet with its cords, away from the title.
//  proche():    reader-driven choice (data-choice, request): one ticket, six vehicles, the cord goes to the first that suits.
//  marge():     reader-driven range (data-v, minutes): twelve lines, planned time and real time, the cord hangs as the wait grows.
//  fiche():     reader-driven toggles (data-t-...: questions): six questions plugged into six surprises.
//  heures():    reader-driven choice (data-choice, missing moment): seven jacks, and the cord that jumps over the empty one.
//  imprevu():   reader-driven choice (data-choice, event): one panel, and four tickets under it.
// A state never relies on colour alone: a word or a sign goes with it. Animation is CSS only. A reader-driven state only switches when
// the SVG sits inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity.
// Decoration is always drawn before (behind) the words, and no cord runs under a word.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, clock, CARS, GEAR, RQ, RQ_DEF, proche as procheOf, STATE, MA, LONG, LATE, WHY, WHYN, marge as margeOf,
  LG, LG_DEF, SU, WANT, SUN, fiche as ficheOf, ST, ST_DEF, AT, GAP, PART, ASK, SEE, heures as heuresOf, EV, EV_DEF, SIGN, ENDS, HEADS, DO,
} from './standard-strings.mjs';

export const STRINGS = DRAWN;

const WALNUT = '#2B1B12'; const WALNUT2 = '#3A2518'; const WALNUT3 = '#54371F'; const EBONY = '#120E0C'; const BRASS = '#C39A45'; const BRASS2 = '#EBD08C'; const CREAM = '#F2E8D2'; const SAND = '#D3BF9B';
const PETROL = '#3C93A8'; const CHERRY = '#CE4551'; const MOSS = '#8AA352'; const LINEN = '#E6D6B0'; const AMBER = '#FFB63E'; const SLATE = '#8D97C9'; const COPPER = '#D98046'; const INK = '#1B1410';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const q = { size: 37, weight: 700, fill: CREAM, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => text(c, r1(x), r1(y), str, { size: 40, weight: 800, fill: CREAM, ...o, anchor: flip(c, o.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"');
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const rect = (c, x, y, w, h, fill, r = 0, extra = '') => box(c.RX(x, w), y, w, h, fill, r, extra);
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}"${extra}/>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the cord it holds settles once
const replay = (P, R, k, inner) => (inner.includes(`${P}-st`) ? `${R.map((z) => `${z} .${k} .${P}-st`).join(',')}{animation:${P}-settle .55s ease-out both}` : '');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, list) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(list.map((q) => key(q))); const need = opts.filter((o) => !list.every((q) => set.has(key(q, o)))); return [...new Set(list.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (list, inner, extra = '') => { if (!list.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, list).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, list.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
// blink: the glow of a lamp; settle: a cord that has just been plugged; turn: the hand of the clock; sway: a loose plug
const KEYS = (P) => `@keyframes ${P}-blink{0%,100%{opacity:.28}50%{opacity:.75}}@keyframes ${P}-settle{0%{transform:translateY(-16px)}60%{transform:translateY(5px)}100%{transform:none}}@keyframes ${P}-turn{to{transform:rotate(360deg)}}@keyframes ${P}-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}`;
const mv = (P, name, sec, delay = 0, more = '') => ` class="${P}-mv" style="animation:${P}-${name} ${r1(sec)}s ${name === 'turn' ? 'linear' : 'ease-in-out'} ${r1(-delay)}s infinite;${more}"`;

// ── parts of the switchboard ──────────────────────────────────────────────
const dark = { [PETROL]: '#1C5361', [CHERRY]: '#7A2029', [MOSS]: '#4D5E29', [LINEN]: '#9C8A5F', [SLATE]: '#4B5385', [COPPER]: '#80431E', [AMBER]: '#8A5C12' };
// a thick braided cloth cord: a dark edge, the colour, a light braid
const cord = (d, col, w = 18, extra = '') => `<g${extra}>${line(d, EBONY, w + 8)}${line(d, col, w)}${line(d, dark[col] || WALNUT3, w * 0.55, ' stroke-dasharray="3 13"')}${line(d, '#FFFFFF', w * 0.2, ' stroke-opacity=".45" stroke-dasharray="7 9"')}</g>`;
const loose = (d, col, w = 14, extra = '') => `<g${extra}>${line(d, EBONY, w + 8)}${line(d, col, w, ' stroke-dasharray="20 18"')}</g>`;
const jack = (x, y, r = 22, empty = false) => dot(x, y, r, BRASS) + dot(x, y, r - 5, BRASS2) + dot(x, y, r - 9, EBONY) + (empty ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r + 9}" fill="none" stroke="${SAND}" stroke-width="4" stroke-dasharray="9 8"/>` : '');
const plug = (x, y, col, r = 20) => dot(x, y, r + 4, EBONY) + dot(x, y, r, col) + dot(x, y, r * 0.52, BRASS) + dot(x - r * 0.12, y - r * 0.14, r * 0.2, BRASS2);
// a plug pulled out, seen from the side, tip down
const tip = (P, x, y, col, k = 1, up = false) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k}${up ? ` ${-k}` : ''})"><g${mv(P, 'sway', 3.4)}><path d="M-15-6h30v44h-30z" fill="${col}" stroke="${EBONY}" stroke-width="4"/><path d="M-9 38h18v16h-18zM-6 54h12l-2 20-4 6-4-6z" fill="${BRASS}" stroke="${EBONY}" stroke-width="3"/><path d="M-15 8h30M-15 22h30" stroke="${EBONY}" stroke-width="4"/></g></g>`;
const lamp = (P, x, y, on, r = 17) => (on ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * 1.75)}" fill="${AMBER}"${mv(P, 'blink', 2.2, (x + y) / 300, 'opacity:.5')}/>` : '') + dot(x, y, r + 4, BRASS) + dot(x, y, r, on ? AMBER : '#4A3522') + (on ? dot(x - r * 0.25, y - r * 0.3, r1(r * 0.35), '#FFF1CC') : line(`M${r1(x - r * 0.5)} ${r1(y)}h${r1(r)}`, SAND, 4));
// a small enamel plate with a number or a word
const enamel = (c, x, y, w, h, label, o = {}) => rect(c, x, y, w, h, o.dark ? EBONY : '#F6F1E4', 10, ` stroke="${o.dark ? SAND : '#2B5560'}" stroke-width="4"${o.dark ? ' stroke-dasharray="11 8"' : ''}`) + (o.num ? num(c, x + w / 2, y + h / 2 + (o.size || 38) * 0.36, label, { size: o.size || 38, anchor: 'middle', fill: o.dark ? SAND : INK }) : mid(c, x + w / 2, y + h / 2 + (o.size || 36) * 0.34, label, w - 14, { size: o.size || 36, fill: o.dark ? SAND : INK }));
// a paper ticket held by a brass clip
const ticket = (c, x, y, w, h, fill = CREAM) => { const X = c.RX(x, w); return `<path d="M${r1(X)} ${y}h${w}v${h}l${span(1, Math.round(w / 34)).map(() => `${r1(-w / Math.round(w / 34) / 2)}-9 ${r1(-w / Math.round(w / 34) / 2)} 9`).join(' ')}z" fill="${fill}"/>${box(X + w / 2 - 44, y - 16, 88, 30, BRASS, 6)}${box(X + w / 2 - 30, y - 9, 60, 8, BRASS2, 4)}`; };
// the clock is never mirrored: in Arabic it is turned back inside the mirrored drawing
const dial = (c, P, x, y, r, sec = 14) => { const d = face(P, x, y, r, sec); return c.rtl ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${d}</g>` : d; };
const face = (P, x, y, r, sec) => dot(x, y, r + 9, BRASS) + dot(x, y, r, CREAM) + line(span(0, 11).map((i) => { const a = (i * Math.PI) / 6; return `M${r1(x + Math.sin(a) * r * 0.8)} ${r1(y - Math.cos(a) * r * 0.8)}L${r1(x + Math.sin(a) * r * 0.92)} ${r1(y - Math.cos(a) * r * 0.92)}`; }).join(''), INK, r > 60 ? 6 : 4) + line(`M${x} ${y}l${r1(-r * 0.42)} ${r1(-r * 0.2)}`, INK, r * 0.1) + `<g transform="translate(${x} ${y})"><g${mv(P, 'turn', sec)}>${line(`M0 ${r1(r * 0.16)}V${r1(-r * 0.76)}`, CHERRY, r * 0.055)}</g></g>` + dot(x, y, r1(r * 0.1), INK);
// a tick keeps its own direction in Arabic
const tick = (c, x, y, col, k = 1) => line(`M${r1(c.X(x) - 13 * k)} ${r1(y)}l${r1(10 * k)} ${r1(11 * k)} ${r1(17 * k)}-${r1(24 * k)}`, col, 7 * k);
// a cabinet: walnut ground, a carved cornice, two posts; the middle stays plain behind the words
const head = (c, t, H, defs = '') => open(H, t.title, t.alt) + (defs ? `<defs>${defs}</defs>` : '') + `${box(0, 0, 1200, H, WALNUT)}${box(0, 0, 1200, 24, WALNUT3)}${box(0, 24, 1200, 6, BRASS)}${box(0, 0, 18, H, WALNUT3)}${box(1182, 0, 18, H, WALNUT3)}${box(0, H - 20, 1200, 20, WALNUT3)}${box(0, H - 25, 1200, 5, BRASS)}${span(0, 1).map((i) => dot(i ? 1191 : 9, 60, 5, BRASS) + dot(i ? 1191 : 9, H - 60, 5, BRASS)).join('')}`;
const title = (c, t) => mid(c, 600, 106, t.title, 1120, { size: c.rtl ? 54 : 53, weight: 800 }) + mid(c, 600, 162, t.header, 1120, { size: 36, weight: 600, fill: AMBER });
const foot = (c, H, note) => mid(c, 600, H - 52, note, 1120, { size: 36, weight: 600, fill: SAND });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// a counter window: ebonite with a brass edge
const tile = (c, x, y, w, h, label, i = 0) => rect(c, x, y, w, h, EBONY, 12, ` stroke="${BRASS}" stroke-width="5"`) + rect(c, x + 14, y + 12, w - 28, 6, [AMBER, CHERRY, LINEN, MOSS][i], 3) + mid(c, x + w / 2, y + 60, label, w - 24, { size: 36, fill: SAND });

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'st0'; const H = 670; const X0 = 804;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + box(0, 0, 1200, H, WALNUT);
  const JX = (i) => 852 + i * 74; const JY = (j) => 250 + j * 78;
  let a = box(X0, 0, 396, H, WALNUT2) + box(X0, 0, 12, H, WALNUT3) + box(X0 + 12, 0, 5, H, BRASS) + dial(c, P, 1000, 92, 68);
  a += box(828, 206, 344, 316, EBONY, 14, ` stroke="${BRASS}" stroke-width="5"`);
  span(0, 3).forEach((j) => span(0, 4).forEach((i) => { a += j === 0 ? lamp(P, JX(i), JY(j), i === 1 || i === 3, 13) : jack(JX(i), JY(j), 20); }));
  a += box(828, 536, 344, 30, WALNUT3, 6) + box(828, 536, 344, 6, BRASS);
  const cv = (x1, y1, x2, y2, col, dy) => cord(`M${x1} ${y1}C${x1} ${y1 + dy} ${x2} ${y2 + dy} ${x2} ${y2}`, col, 16);
  a += cv(JX(3), JY(1), JX(4), JY(3), MOSS, 130) + cv(JX(0), JY(2), JX(2), JY(3), CHERRY, 120) + cv(JX(1), JY(1), JX(3), JY(2), PETROL, 210);
  a += plug(JX(3), JY(1), MOSS, 17) + plug(JX(4), JY(3), MOSS, 17) + plug(JX(0), JY(2), CHERRY, 17) + plug(JX(2), JY(3), CHERRY, 17) + plug(JX(1), JY(1), PETROL, 17) + plug(JX(3), JY(2), PETROL, 17);
  a += cord(`M${JX(0)} 550V590`, LINEN, 15) + tip(P, JX(0), 590, LINEN, 0.9) + [1, 2, 3].map((i) => cord(`M${JX(i)} 552V${590 + (i % 2) * 14}`, [0, PETROL, CHERRY, MOSS][i], 13) + `<path d="M${JX(i) - 20} ${590 + (i % 2) * 14}h40l6 42h-52z" fill="${BRASS}" stroke="${EBONY}" stroke-width="4"/>`).join('');
  s += art(c, a) + say(c, 56, 92, t.eyebrow, 720, { size: 34, fill: AMBER });
  t.title.forEach((l, i) => { s += say(c, 50, 256 + i * 134, l, 745, { size: t.titleSize, weight: 800 }); });
  s += say(c, 56, 508, t.subtitle[0], 730, { size: 42 }) + say(c, 56, 564, t.subtitle[1], 730, { size: 42, fill: AMBER }) + say(c, 56, 630, 'symloop.com', 300, { size: 31, fill: SAND });
  return s + `<style>${KEYS(P)}${calm(P)}</style></svg>`;
}

// ── 1. one ticket, six vehicles ───────────────────────────────────────────
// four drawings of equipment, 52 wide, centred on 0 0
const GD = {
  seat: line('M-14-20v26h26v16M-14 6v16', CREAM, 7),
  stretcher: line('M-24-4h48M-16-4l22 20M16-4l-22 20', CREAM, 6) + line('M-24-14h14', CREAM, 9) + dot(-14, 20, 4, CREAM) + dot(14, 20, 4, CREAM),
  ramp: `<path d="M-24 18L22-14v32z" fill="${CREAM}"/>`,
  chair: line('M-10-22v28h22v16M-10 6v16M-24-14h14M12 6h12', CREAM, 6),
};
const gear = (x, y, k, on) => `<g transform="translate(${r1(x)} ${r1(y)})">${on ? box(-31, -31, 62, 62, WALNUT3, 10, ` stroke="${BRASS}" stroke-width="3"`) + GD[k] : box(-29, -29, 58, 58, EBONY, 10, ` stroke="${SAND}" stroke-width="3" stroke-dasharray="8 7" stroke-opacity=".7"`)}</g>`;
export function proche(t, rtl, k0 = RQ_DEF) {
  const c = ctx(rtl); const P = 'st1'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y0 = 304; const PH = 184; const BH = 170; const CY = Y0 + 3 * PH - 7; const JX = 424; const y1 = Y0 + 6 * PH + 12; const H = y1 + 164 + 100;
  const R = Object.fromEntries(RQ.map((k) => [k, procheOf(k)]));
  let s = head(c, t, H) + title(c, t) + art(c, dial(c, P, 166, 424, 84));
  // what the four drawings mean
  const LX = c.rtl ? [60, 300, 560, 830] : l === 'fr' ? [60, 262, 540, 764] : [60, 262, 570, 804];
  GEAR.forEach((g, i) => { s += art(c, gear(LX[i] + 31, 236, g, true)) + say(c, LX[i] + 78, 249, t.gear[g], 300, { size: 37 }); });
  // six drawers, one per vehicle
  CARS.forEach((v, i) => { const y = Y0 + i * PH; s += rect(c, JX + 6, y, 1152 - JX - 6, BH, WALNUT2, 12, ` stroke="${WALNUT3}" stroke-width="4"`) + art(c, jack(JX, y + 85)) + enamel(c, 466, y + 14, 62, 58, v.n, { num: true, size: 42 }) + art(c, GEAR.map((g, j) => gear(796 + j * 70, y + 44, g, !!v[g])).join('') + span(1, v.crew).map((j) => box(1050 + j * 24, y + 20, 13, 48, LINEN, 5)).join('')) + say(c, 466, y + 112, STATE[l][v.state](v.until), 410, { size: 36, weight: 600, fill: v.state === 'free' ? CREAM : AMBER }); });
  RQ.forEach((k) => { const q = R[k]; const same = q.near.n === q.first.n; const RY = (n) => Y0 + (n - 1) * PH + 85;
    // the ticket and its cords
    let a = ''; const path = (n) => `M300 ${CY}C362 ${CY + 46} ${JX - 78} ${RY(n) + 46} ${JX} ${RY(n)}`;
    if (!same) { const y2 = RY(q.near.n); const by = CY - y2 < PH && y2 < CY && RY(q.first.n) < y2; const up = y2 < CY && !by; const yy = by ? CY + 128 : y2 + (up ? 70 : -70); a += loose(by ? `M300 ${CY}C340 ${CY + 20} 352 ${CY + 60} 352 ${yy}` : `M300 ${CY}C352 ${CY} 352 ${yy + (up ? 90 : -90)} 352 ${yy}`, CHERRY, 12) + tip(P, 352, yy, CHERRY, 0.85, up); }
    a += `<g class="${P}-st">${cord(path(q.first.n), PETROL, 18)}</g>` + plug(JX, RY(q.first.n), PETROL);
    s += on(k, art(c, a), ` data-first="${q.first.n}" data-near="${q.near.n}"`);
    s += on(k, ticket(c, 40, CY - 142, 252, 284) + t.ticket[k].map((w, j) => mid(c, 166, CY - 34 + 12 + (j - (t.ticket[k].length - 1) / 2) * 50 + 34, w, 240, { size: 38, fill: INK })).join(''));
    s += on(k, art(c, plug(300, CY, PETROL)));
    q.rows.forEach((v) => { const y = Y0 + (v.n - 1) * PH; const near = v.n === q.near.n; const first = v.n === q.first.n; const why = [v.gear ? '' : t.short[q.q.gear], v.crewOk ? '' : t.crew(v.crew)].filter(Boolean).join(c.rtl ? '، ' : ', ');
      s += on(k, (first ? rect(c, JX + 6, y, 1152 - JX - 6, BH, 'none', 12, ` stroke="${PETROL}" stroke-width="8"`) : '') + num(c, 546, y + 58, `${v.road}`, { size: 50, fill: near ? AMBER : CREAM }) + say(c, 546 + String(v.road).length * 30 + 12, y + 57, t.min, 80, { size: 37, fill: SAND }) + (near ? enamel(c, 1152 - 14 - (c.rtl ? 160 : 268), y + 78, c.rtl ? 160 : 268, 45, t.near, { size: 34, dark: true }) : '') + (first ? rect(c, 1152 - 14 - 178, y + 120 + (near ? 6 : 0), 178, 40, PETROL, 8) + mid(c, 1049, y + 151 + (near ? 6 : 0), t.pick, 176, { size: 35 }) : '') + (v.ok ? tick(c, 484, y + 144, MOSS) : art(c, line(`M470 ${y + 145}h26`, CHERRY, 8))) + say(c, 514, y + 157, v.ok ? t.ok : why || t.wait, first ? 440 : 632, { size: 35, fill: v.ok ? CREAM : SAND }), ` data-row="${v.n}:${v.road}:${+v.ok}"`); }); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 561, y1, 543, 158, b, i ? 3 : 0); });
  RQ.forEach((k) => { const q = R[k]; s += on(k, [q.more, q.count].map((v, i) => num(c, 48 + i * 561 + 271, y1 + 136, v, { size: 76, anchor: 'middle', fill: i ? CREAM : AMBER })).join(''), ` data-c="${q.more}:${q.count}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. twelve lines, one vehicle ──────────────────────────────────────────
export function marge(t, rtl, v0 = MA.def) {
  const c = ctx(rtl); const P = 'st2'; const css = [base(P)]; const KS = span(MA.min, MA.max, MA.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const Q = Object.fromEntries(KS.map((m) => [m, margeOf(m)])); const Y0 = 424; const RH = 78; const y1 = Y0 + 12 * RH + 18; const H = y1 + 164 + 100; const X1 = 286; const X2 = 432;
  let s = head(c, t, H) + title(c, t) + art(c, dial(c, P, 132, 272, 62, 12));
  KS.forEach((m) => { s += on(m, num(c, 470, 306, m, { size: 104, anchor: 'end', fill: AMBER }) + say(c, 500, 262, t.unit(m)[0], 640, { size: 44 }) + say(c, 500, 312, t.unit(m)[1], 640, { size: 44 }), ` data-m="${m}"`); });
  const HX = [184, 526, 660, 760]; t.head.forEach((h, i) => { s += i < 3 ? mid(c, HX[i], 398, h, 140, { size: 36, fill: SAND }) : say(c, HX[i], 398, h, 392, { size: 36, fill: SAND }); });
  span(0, 11).forEach((i) => { const y = Y0 + i * RH; const cy = y + 34; s += rect(c, 40, y, 1120, RH - 10, i % 2 ? WALNUT2 : EBONY, 8) + enamel(c, 48, y + 8, 60, 52, i + 1, { num: true, size: 37 }) + art(c, jack(X1, cy, 19) + jack(X2, cy, 19));
    const here = KS.filter((m) => Q[m].placed > i); const none = KS.filter((m) => Q[m].placed <= i);
    // the planned and the real time, the wait: one group per different value
    const by = (key) => here.reduce((a, m) => { const v = Q[m].rows[i][key]; (a.find((z) => z[0] === v) || a[a.push([v, []]) - 1])[1].push(m); return a; }, []);
    by('plan').forEach(([v, L]) => { s += on(L, num(c, 184, cy + 13, clock(l, v), { size: 37, anchor: 'middle' })); });
    by('real').forEach(([v, L]) => { s += on(L, num(c, 526, cy + 13, clock(l, v), { size: 37, anchor: 'middle' })); });
    by('wait').forEach(([w, L]) => { const r = { wait: w }; const late = r.wait > 0; const sag = Math.min(30, 6 + r.wait * 0.45); const colr = late ? (r.wait > 20 ? CHERRY : LINEN) : MOSS; s += on(L, art(c, `<g class="${P}-st">${cord(`M${X1} ${cy}Q${(X1 + X2) / 2} ${r1(cy + sag * (late ? 1.6 : 0))} ${X2} ${cy}`, colr, 12)}</g>${plug(X1, cy, colr, 15)}${plug(X2, cy, colr, 15)}`) + (late ? num(c, c.rtl ? 664 : 672, cy + 13, r.wait, { size: 39, anchor: 'end', fill: AMBER }) + say(c, c.rtl ? 674 : 682, cy + 13, t.min, 70, { size: 35, fill: AMBER }) : tick(c, 658, cy, MOSS, 0.9)), ` data-r="${i}:${r.wait}"`); });
    s += on(here, LATE[i] ? say(c, 760, cy + 13, `${WHYN[l][WHY[i]]}${c.rtl ? '، ' : ', '}${LATE[i]}`, 392, { size: 35, weight: 600 }) : say(c, 760, cy + 13, t.zero, 392, { size: 35, weight: 600, fill: SAND }));
    s += on(none, art(c, cord(`M${X1} ${cy}q14 18 40 12`, SLATE, 10) + plug(X1, cy, SLATE, 15)) + mid(c, 800, cy + 13, t.none, 700, { size: 37, fill: SAND }), ` data-none="${i}"`); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 374, y1, 356, 158, b, i); });
  KS.forEach((m) => { const q = Q[m]; s += on(m, [q.placed, q.late, q.wait].map((v, i) => num(c, 226 + i * 374, y1 + 136, v, { size: 76, anchor: 'middle', fill: i === 2 ? AMBER : CREAM })).join(''), ` data-c="${q.placed}:${q.late}:${q.wait}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. six questions, six surprises ───────────────────────────────────────
export function fiche(t, rtl, s0 = LG_DEF) {
  const c = ctx(rtl); const P = 'st3'; const css = [base(P)]; const Q = states(LG).map((q) => ({ q, r: ficheOf(q) })); const on = toggler(P, css, s0, LG); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l; const Y0 = 222; const PH = 178; const BH = 160; const XA = 470; const XB = 700; const y1 = Y0 + 6 * PH + 14; const H = y1 + 164 + 100; const COL = [PETROL, CHERRY, LINEN, MOSS, COPPER, SLATE];
  let s = head(c, t, H) + title(c, t);
  // the drawers first, then the cords in the gap, then the plugs and the words
  LG.forEach((k, i) => { const y = Y0 + i * PH; s += rect(c, 40, y, XA - 40, BH, WALNUT2, 12, ` stroke="${WALNUT3}" stroke-width="4"`); });
  SU.forEach((k, i) => { const y = Y0 + i * PH; s += rect(c, XB, y, 1160 - XB, BH, EBONY, 12, ` stroke="${WALNUT3}" stroke-width="4"`); });
  const jy = (k, p) => { const L = WANT[k]; const y = Y0 + SU.indexOf(k) * PH + BH / 2; return L.length === 1 ? y : y + (L.indexOf(p) ? 36 : -36); };
  const pairs = SU.flatMap((k) => WANT[k].map((p) => [k, p]));
  s += art(c, pairs.map(([k, p]) => jack(XB, jy(k, p), 20)).join('') + LG.map((k, i) => jack(XA, Y0 + i * PH + BH / 2, 24)).join(''));
  pairs.forEach(([k, p]) => { const i = LG.indexOf(p); const ya = Y0 + i * PH + BH / 2; const yb = jy(k, p); s += on(when((z) => z.q[p]), art(c, `<g class="${P}-st">${cord(`M${XA} ${ya}C${XA + 86} ${ya + 40} ${XB - 86} ${yb + 40} ${XB} ${yb}`, COL[i], 15)}</g>${plug(XB, yb, COL[i], 16)}`), ` data-need="${k}:${p}"`); });
  LG.forEach((k, i) => { const y = Y0 + i * PH; const cy = y + BH / 2; const L = t.lab[k]; const lab = (fill) => L.map((w, j) => say(c, 128, cy + 13 + (j - (L.length - 1) / 2) * 46, w, 300, { size: 37, fill })).join('');
    s += on(when((z) => z.q[k]), rect(c, 52, y + 12, XA - 88, BH - 24, CREAM, 8) + rect(c, 116, y + BH - 26, 270, 8, i === 2 ? dark[LINEN] : COL[i], 4) + enamel(c, 60, cy - 28, 54, 56, i + 1, { num: true }) + lab(INK) + art(c, plug(XA, cy, COL[i], 20)), ` data-on="${k}"`);
    s += on(when((z) => !z.q[k]), enamel(c, 60, cy - 28, 54, 56, i + 1, { num: true, dark: true }) + lab(SAND)); });
  SU.forEach((k, i) => { const y = Y0 + i * PH; s += SUN[l][k].map((w, j) => say(c, 738, y + 48 + j * 44, l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1') : w, 414, { size: 36 })).join('');
    s += on(when((z) => z.r.ok.includes(k)), art(c, lamp(P, 760, y + 128, false, 13)) + tick(c, 1132, y + 126, MOSS) + say(c, 792, y + 140, t.yes, 300, { size: 36, fill: '#B9D07E' }), ` data-yes="${k}"`);
    s += on(when((z) => !z.r.ok.includes(k)), art(c, lamp(P, 760, y + 128, true, 13)) + say(c, 792, y + 140, t.no, 300, { size: 36, fill: AMBER }), ` data-no="${k}"`); });
  t.box.forEach((b, i) => { s += tile(c, 48 + i * 561, y1, 543, 158, b, i ? 0 : 3); });
  span(0, 6).forEach((n) => { s += on(when((z) => z.r.ok.length === n), num(c, 319, y1 + 136, n, { size: 76, anchor: 'middle' }) + num(c, 880, y1 + 136, SU.length - n, { size: 76, anchor: 'middle', fill: AMBER }), ` data-ok="${n}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. seven moments on one cord ──────────────────────────────────────────
export function heures(t, rtl, k0 = ST_DEF) {
  const c = ctx(rtl); const P = 'st4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const Y0 = 274; const PH = 132; const X = 300; const cy = (i) => Y0 + i * PH; const y1 = Y0 + 7 * PH - 32; const H = y1 + 2 * 196 + 108; const nb = (w) => (l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1') : w);
  let s = head(c, t, H) + title(c, t) + rect(c, X - 48, Y0 - 62, 104, 6 * PH + 124, EBONY, 16, ` stroke="${BRASS}" stroke-width="5"`) + rect(c, 40, Y0 - 62, 196, 6 * PH + 124, WALNUT2, 12) + rect(c, X + 66, Y0 - 62, 786, 6 * PH + 124, WALNUT2, 12);
  s += art(c, ST.map((_, i) => jack(X, cy(i), 23)).join(''));
  ST.forEach((k, i) => { const L = t.lab[k]; const lab = (fill) => L.map((w, j) => say(c, 440, cy(i) + 13 + (j - (L.length - 1) / 2) * 44, w, 260, { size: 37, fill })).join('');
    s += on(ST.filter((z) => z !== k), num(c, 138, cy(i) + 15, clock(l, AT[i]), { size: 44, anchor: 'middle' }) + lab(CREAM) + art(c, lamp(P, 398, cy(i), false, 14)), ` data-at="${i}"`);
    s += on(k, enamel(c, 52, cy(i) - 27, 172, 54, t.no, { size: c.rtl ? 33 : 34, dark: true }) + lab(AMBER) + art(c, lamp(P, 398, cy(i), true, 14)), ` data-miss="${i}"`); });
  // the stretches of time between two moments
  GAP.forEach((g, i) => { s += on(ST.filter((_, j) => j !== i && j !== i + 1), art(c, line(`M690 ${cy(i) + 26}h14v${PH - 52}h-14`, BRASS, 5) + cord(`M${X} ${cy(i)}C${X + 26} ${cy(i) + 40} ${X + 26} ${cy(i + 1) - 40} ${X} ${cy(i + 1)}`, PETROL, 14)) + num(c, 778, cy(i) + PH / 2 + 14, g, { size: 42, anchor: 'end' }) + say(c, 790, cy(i) + PH / 2 + 13, `${t.min} ${PART[l][i]}`, 356, { size: 36, weight: 600 }), ` data-gap="${i}:${g}"`); });
  ST.forEach((k, i) => { const q = heuresOf(k); if (q.block !== null) { s += on(k, art(c, line(`M690 ${cy(i - 1) + 26}h14v${2 * PH - 52}h-14`, AMBER, 6, ' stroke-dasharray="14 10"') + `<g class="${P}-st">${cord(`M${X} ${cy(i - 1)}C${X + 58} ${cy(i - 1) + 70} ${X + 58} ${cy(i + 1) - 70} ${X} ${cy(i + 1)}`, CHERRY, 14)}</g>` + `<circle cx="${X - 4}" cy="${cy(i)}" r="29" fill="none" stroke="${SAND}" stroke-width="4" stroke-dasharray="9 8"/>`) + num(c, 778, cy(i) + 15, q.block, { size: 48, anchor: 'end', fill: AMBER }) + say(c, 790, cy(i) + 13, `${t.min} ${t.block}`, 356, { size: 37, fill: AMBER }), ` data-block="${q.block}"`); } else { const up = i === 0; s += on(k, art(c, line(`M690 ${up ? cy(0) + 26 : cy(5) + 26}h14v${PH - 52}h-14`, AMBER, 6, ' stroke-dasharray="14 10"') + (up ? jack(X, cy(0), 23, true) : `<g class="${P}-st">${cord(`M${X} ${cy(5)}q30 30 2 52`, CHERRY, 14)}</g>` + tip(P, X + 2, cy(5) + 52, CHERRY, 0.55) + jack(X, cy(6), 23, true))) + say(c, 730, (up ? cy(0) : cy(5)) + PH / 2 + 13, up ? t.lost : t.end, 380, { size: 37, fill: AMBER }), ` data-block="none"`); } });
  // the plugs, over the cords
  ST.forEach((k, i) => { s += on(ST.filter((z) => z !== k), art(c, plug(X, cy(i), PETROL, 18))); });
  [t.ask, t.see].forEach((h, j) => { const y = y1 + j * 196; s += rect(c, 48, y, 1104, 178, j ? WALNUT2 : CREAM, 10, j ? ` stroke="${BRASS}" stroke-width="4"` : '') + say(c, 80, y + 50, h, 1040, { size: 36, fill: j ? AMBER : '#8A3A1E', weight: 800 }); });
  ST.forEach((k) => { s += on(k, [ASK, SEE].map((W, j) => W[l][k].map((w, m) => say(c, 80, y1 + j * 196 + 102 + m * 50, nb(w), 1040, { size: 40, weight: 600, fill: j ? CREAM : INK })).join('')).join(''), ` data-ask="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. one panel, four tickets ────────────────────────────────────────────
export function imprevu(t, rtl, k0 = EV_DEF) {
  const c = ctx(rtl); const P = 'st5'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const nb = (w) => (l === 'fr' ? w.replace(/ ([:;?!»])/g, '\u00a0$1') : w); const YB = 292; const HB = 400; const Y1 = 770; const HT = 262; const PT = 320; const H = Y1 + 2 * PT + 60; const LX = 196; const RX = 1004; const JY = 430;
  let s = head(c, t, H) + title(c, t);
  // four short cords from the panel to the tickets, in the gaps only
  const CC = [PETROL, LINEN, MOSS, COPPER];
  s += art(c, cord(`M309 ${YB + HB - 20}V${Y1 - 4}`, CC[0], 14) + cord(`M891 ${YB + HB - 20}V${Y1 - 4}`, CC[1], 14) + cord(`M586 ${YB + HB - 20}V${Y1 + PT - 50}Q586 ${Y1 + PT - 30} 540 ${Y1 + PT - 30}H330Q309 ${Y1 + PT - 30} 309 ${Y1 + PT - 6}`, CC[2], 12) + cord(`M614 ${YB + HB - 20}V${Y1 + PT - 50}Q614 ${Y1 + PT - 30} 660 ${Y1 + PT - 30}H870Q891 ${Y1 + PT - 30} 891 ${Y1 + PT - 6}`, CC[3], 12));
  s += rect(c, 40, YB, 1120, HB, EBONY, 16, ` stroke="${BRASS}" stroke-width="6"`) + rect(c, 40, YB + HB - 34, 1120, 34, WALNUT3, 10);
  EV.forEach((k) => { s += on(k, rect(c, 60, 196, 1080, 76, AMBER, 10) + mid(c, 600, 250, CONTROLS[l].imprevu.options[k], 1060, { size: 44, fill: INK, weight: 800 }), ` data-ev="${k}"`); });
  const hang = (x1, y1, x2, y2, col, dy, w = 20) => `<g class="${P}-st">${cord(`M${x1} ${y1}C${x1 + (x2 - x1) * 0.18} ${y1 + dy} ${x2 - (x2 - x1) * 0.18} ${y2 + dy} ${x2} ${y2}`, col, w)}</g>`; const L = jack(LX, JY, 30); const Rj = jack(RX, JY, 30); const pl = (col) => plug(LX, JY, col, 26); const pr = (col) => plug(RX, JY, col, 26);
  const SC = {
    net: L + Rj + line(`M700 ${JY + 8}Q850 ${JY + 60} ${RX - 40} ${JY}`, SAND, 7, ' stroke-dasharray="4 18"') + hang(LX, JY, 600, JY + 30, PETROL, 120) + pl(PETROL) + box(530, JY - 58, 140, 112, WALNUT3, 12, ` stroke="${BRASS}" stroke-width="5"`) + box(552, JY - 40, 96, 12, BRASS2, 5) + lamp(P, 600, JY + 12, true, 20) + jack(RX, JY, 30, true),
    pret: L + Rj + hang(LX, JY, RX, JY, PETROL, 186) + pl(PETROL) + pr(PETROL) + dial(c, P, 600, JY - 20, 76, 7) + lamp(P, 760, JY - 20, true, 18),
    adresse: L + jack(RX, JY, 30, true) + jack(640, JY - 34, 30) + hang(LX, JY, 640, JY - 34, CHERRY, 190) + pl(CHERRY) + plug(640, JY - 34, CHERRY, 26) + line(`M700 ${JY - 34}C800 ${JY - 80} 880 ${JY - 40} ${RX - 60} ${JY - 10}`, SAND, 7, ' stroke-dasharray="4 18"') + line(`M${RX - 84} ${JY - 40}l26 28-34 18`, SAND, 7),
    service: L + jack(RX, JY, 34) + `<path d="M${RX - 40} ${JY}a40 40 0 0 1 80 0z" fill="${BRASS}" stroke="${EBONY}" stroke-width="4"/>` + hang(LX, JY, 800, JY - 22, PETROL, 170) + pl(PETROL) + tip(P, 800, JY - 24, PETROL, 1.1) + lamp(P, 600, JY - 34, true, 22),
    panne: L + Rj + jack(420, JY - 38, 26) + `<g class="${P}-st">${cord(`M420 ${JY - 38}q20 84 104 70`, CHERRY, 18)}</g>` + plug(420, JY - 38, CHERRY, 22) + tip(P, 524, JY + 28, CHERRY, 0.9) + hang(LX, JY, RX, JY, PETROL, 186) + pl(PETROL) + pr(PETROL) + lamp(P, 700, JY - 38, true, 18),
    etat: L + Rj + cord(`M${LX} ${JY}H${RX}`, CHERRY, 24) + pl(CHERRY) + pr(CHERRY) + dot(600, JY, 78, EBONY) + dot(600, JY, 72, BRASS) + dot(600, JY, 56, AMBER, mv(P, 'blink', 1.8, 0, 'opacity:1').replace('st5-blink', 'st5-press')) + dot(582, JY - 18, 14, '#FFF1CC'),
  };
  EV.forEach((k) => { const [a, b] = ENDS[l][k]; const w = 292; s += on(k, art(c, SC[k]) + enamel(c, LX - w / 2 + 8, YB + 24, w, 58, a, { size: 37 }) + enamel(c, RX - w / 2 - 8, YB + 24, w, 58, b, { size: 37 }) + rect(c, 380, YB + HB - 92, 440, 66, PETROL, 10, ` stroke="${EBONY}" stroke-width="5"`) + mid(c, 600, YB + HB - 46, SIGN[l][k], 430, { size: 42, weight: 800 }), ` data-scene="${k}"`); });
  const bx = (i) => (i % 2 ? 634 : 48); const by = (i) => Y1 + Math.floor(i / 2) * PT; const W = 518;
  HEADS[l].forEach((h, i) => { s += ticket(c, bx(i), by(i), W, HT) + rect(c, bx(i) + 22, by(i) + 74, W - 44, 7, i === 1 ? dark[LINEN] : CC[i], 3) + mid(c, bx(i) + W / 2, by(i) + 58, h, W - 30, { size: 40, fill: INK, weight: 800 }); });
  EV.forEach((k) => { s += on(k, DO[l][k].map((A, i) => { const Z = A.filter(Boolean); return Z.map((w, j) => mid(c, bx(i) + W / 2, by(i) + 174 + (j - (Z.length - 1) / 2) * 52, nb(w), W - 24, { size: 38, weight: 600, fill: INK })).join(''); }).join(''), ` data-do="${k}"`); });
  css.push(`@keyframes ${P}-press{0%,100%{transform:none}50%{transform:translateY(4px)}}`);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, key) => (CONTROLS[locale] || CONTROLS.fr)[key];
const choice = (key, L, def) => (locale) => { const q = of(locale, key); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
export const procheControls = choice('proche', RQ, RQ_DEF);
export const margeControls = (locale) => { const q = of(locale, 'marge'); return { type: 'range', label: q.label, min: MA.min, max: MA.max, step: MA.step, default: MA.def, format: q.format, readout: q.say }; };
export const ficheControls = (locale) => { const q = of(locale, 'fiche'); return { type: 'toggles', label: q.label, options: LG.map((value) => ({ value, label: q.options[value], on: !!LG_DEF[value] })), readout: q.say }; };
export const heuresControls = choice('heures', ST, ST_DEF);
export const imprevuControls = choice('imprevu', EV, EV_DEF);
