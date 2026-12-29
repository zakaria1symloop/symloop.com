// Bespoke animated figures for the 2027 post "Application pour livreur" (the minute at the door, and the proof that remains of it).
// One world: wind-up tin toys on a varnished wooden shelf. A delivery van, a scooter with its box and a little town in lithographed
// tin: enamel colours (tomato red, cream, bottle green, sky blue, mustard), folded edges with small tabs, thin printed outlines, printed
// highlights, a soft metallic sheen, rivets and a butterfly key. The driver is a small tin figure with a helmet and no face.
// The key that turns is the action; the flag that rises is a delivery recorded; the parcel is a tin box with a printed string; the proof
// is an enamelled plate that clicks into the side of the box; what waits without network sits on a tin conveyor belt.
//  coverArt():   the cover; the toys sit beside the title, never behind it.
//  preuves():    reader-driven toggles (data-t-...: proofs): six slots, twenty-four disagreements, two counts, the next proof.
//  gestes():     reader-driven choice (data-choice, screens): one tin phone, three racks counted piece by piece, the total of a round.
//  tunnel():     reader-driven range (data-v, minutes): a tunnel that grows, two rows of thirty-two flags, a belt of waiting items.
//  positions():  reader-driven choice (data-choice, rules): one dot per position over ten minutes, two numbers, five questions.
//  retour():     reader-driven toggles (data-t-...: questions): fourteen parcels on two shelves, two counts, the next question.
// Every word goes through say() or num(), which record both colours: the check script computes the contrast (4.5:1 or more). No state
// relies on colour alone: a shape or a word goes with it. Animation is CSS only. A reader-driven state only switches when the SVG sits
// inside the page wrapper ("div > svg"): on its own (the JPG) every group keeps its written opacity and place. Decoration is always
// drawn before the words.
import { ctx, text, open } from '../../../lib/visuals/index.mjs';
import {
  DRAWN, CONTROLS, span, mille, loin, PR, PR_DEF, PS, DESAC, preuves as preuvesOf, FA, FA_DEF, ACTIONS, FB, facons as faconsOf, ARRETS,
  RZ, AVANT, APRES, reseau, PO, PO_DEF, QU, QN, OB, DIX, position, points, NL, NL_DEF, NS, ECHECS, COLIS, nonLivre,
} from './jouets-en-tole-strings.mjs';

export const STRINGS = DRAWN;

const RED = '#D8432E'; const RED2 = '#A92E1E'; const CREAM = '#FFF3D9'; const GREEN = '#1E5A45'; const SKY = '#93C6DD'; const MUST = '#E5AC36';
const OUT = '#3B2A22'; const WALL = '#D9E8E2'; const PLATE = '#FFFBF0'; const INK = '#1F2D3A'; const SOFT = '#40505C'; const LEAF = '#14533B'; const RUST = '#8E2415';
const TIN = '#BFC9CC'; const TIN2 = '#7E8C91'; const WOOD = '#8C552B'; const WOOD2 = '#6A3C1B'; const WOOD3 = '#B77C46'; const BRASS = '#C9962F'; const PINK = '#F3C9B4';

// ── tools ─────────────────────────────────────────────────────────────────
const r1 = (n) => Math.round(n * 10) / 10;
const room = (str) => String(str).replace(/[\u064B-\u0652]/g, '').length;
const over = (str, w, per) => { if (globalThis.__optOver && room(str) * per > w) globalThis.__optOver.push(`${Math.round(room(str) * per)}>${Math.round(w)} | ${str}`); };
const ink = (fill, on, str) => { if (globalThis.__ink) globalThis.__ink.push([fill, on, String(str)]); };
const flip = (c, a) => (c.rtl ? { start: 'end', end: 'start', middle: 'middle' }[a] : a);
const say = (c, x, y, str, width, o = {}) => { if (str === '' || str === undefined) return ''; const { on = PLATE, ...q } = { size: 37, weight: 700, fill: INK, ...o }; over(str, width, q.size * (c.rtl ? 0.47 : 0.53)); ink(q.fill, on, str); return text(c, r1(x), r1(y), str, q); };
const mid = (c, x, y, str, width, o = {}) => say(c, x, y, str, width, { anchor: 'middle', ...o });
// numbers keep their left-to-right order in Arabic
const num = (c, x, y, str, o = {}) => { const { on = PLATE, ...q } = { size: 40, weight: 800, fill: INK, ...o }; ink(q.fill, on, str); return text(c, r1(x), r1(y), str, { ...q, anchor: flip(c, q.anchor || 'start') }).replace('direction="rtl"', 'direction="ltr"'); };
const art = (c, inner) => (c.rtl ? `<g transform="translate(1200) scale(-1 1)">${inner}</g>` : inner);
const box = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
const line = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
const dot = (x, y, r, fill, extra = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra}/>`;
const at = (x, y, k, inner, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)})${k === 1 ? '' : ` scale(${k})`}"${extra}>${inner}</g>`;
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv,svg .${P}-st,svg .${P}-ro{animation:none !important}svg .${P}-f{transition:none !important}}`;
const base = (P) => `.${P}-f{transition:opacity .25s ease}div>svg .${P}-hid{opacity:0}.${P}-st{transform-box:fill-box;transform-origin:50% 100%}.${P}-mv{transform-box:fill-box;transform-origin:center}`;
const wrapG = (P, k, inner, extra, on) => `<g class="${P}-f ${P}-hid ${k}"${extra} opacity="${on ? 1 : 0}">${inner}</g>`;
// when a group appears, the piece it holds moves once: a plate clicks in, a flag rises, a van rolls two units
const replay = (P, R, k, inner) => ['st', 'ro'].map((z) => (inner.includes(`${P}-${z}`) ? `${R.map((q) => `${q} .${k} .${P}-${z}`).join(',')}{animation:${P}-${z} .5s ease-out both}` : '')).join('');
const maker = (P, css, sel, def) => { let n = 0; return (ks, inner, extra = '') => { const L = [].concat(ks); if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = L.map((o) => `div[${sel}="${o}"]>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.includes(def)); }; };
const rulesOf = (opts, L) => { const key = (q, o) => opts.map((p) => (p === o ? +!q[p] : +!!q[p])).join(''); const set = new Set(L.map((q) => key(q))); const need = opts.filter((o) => !L.every((q) => set.has(key(q, o)))); return [...new Set(L.map((q) => `div${need.map((o) => (q[o] ? `[data-t-${o}]` : `:not([data-t-${o}])`)).join('')}`))]; };
const toggler = (P, css, s0, opts) => { let n = 0; return (L, inner, extra = '') => { if (!L.length || !inner) return ''; n += 1; const k = `${P}-w${n}`; const R = rulesOf(opts, L).map((q) => `${q}>svg`); css.push(`${R.map((q) => `${q} .${k}`).join(',')}{opacity:1}`, replay(P, R, k, inner)); return wrapG(P, k, inner, extra, L.some((q) => opts.every((o) => !!q[o] === !!s0[o]))); }; };
const states = (opts) => span(0, 2 ** opts.length - 1).map((m) => Object.fromEntries(opts.map((k, i) => [k, !!((m >> i) & 1)])));
const KEYS = (P) => `@keyframes ${P}-st{0%{transform:scale(1.35);opacity:0}60%{transform:scale(.94)}100%{transform:none;opacity:1}}@keyframes ${P}-ro{0%{transform:translateX(-46px)}70%{transform:translateX(5px)}100%{transform:none}}@keyframes ${P}-key{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.18)}}@keyframes ${P}-roll{0%,100%{transform:translateX(0)}50%{transform:translateX(14px)}}@keyframes ${P}-spin{to{transform:rotate(360deg)}}`;
const moves = (P, key, sec, delay = 0, how = 'ease-in-out') => ` class="${P}-mv" style="animation:${P}-${key} ${sec}s ${how} ${delay}s infinite"`;
const counts = (L, f) => [...new Set(L.map(f))];

// ── the tin ───────────────────────────────────────────────────────────────
// a sheen that crosses each piece, brushed metal, and varnished wood
const defs = (P) => { const g = (id, S, v) => `<linearGradient id="${P}${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${S.map(([o, col, a]) => `<stop offset="${o}" stop-color="${col}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
  return `<defs>${g('s', [[0, '#FFF', 0], [0.12, '#FFF', 0.5], [0.24, '#FFF', 0.08], [0.72, '#000', 0], [1, '#000', 0.2]])}${g('v', [[0, '#FFF', 0.42], [0.3, '#FFF', 0.04], [0.75, '#000', 0], [1, '#000', 0.2]], 1)}${g('m', [[0, '#F2F5F5'], [0.45, TIN], [1, TIN2]], 1)}${g('w', [[0, WOOD3], [0.35, WOOD], [1, WOOD2]], 1)}${g('a', [[0, '#E6F0EC'], [1, '#CFE1DA']], 1)}</defs>`; };
const R4 = (x, y, w, h) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`;
const rivet = (x, y, r = 4) => dot(x, y, r, TIN2) + dot(x - r * 0.25, y - r * 0.3, r * 0.5, '#F6F8F8');
// one piece of printed tin: colour, sheen, printed line; "v" lays the sheen from top to bottom
const tin = (P, d, fill, v = 0, w = 3) => shape(d, fill) + shape(d, `url(#${P}${v ? 'v' : 's'})`) + line(d, OUT, w);
const tabs = (x, y, w, n) => span(0, n - 1).map((i) => box(x + (w / n) * (i + 0.5) - 8, y - 2, 16, 8, TIN, 1, ` stroke="${OUT}" stroke-width="2"`)).join('');
// a butterfly key: it turns about its shaft
const key = (P, x, y, k = 1, sec = 2.6) => at(x, y, k, dot(0, 0, 13, TIN2) + dot(0, 0, 13, 'none', ` stroke="${OUT}" stroke-width="3"`) + `<g${moves(P, 'key', sec)}>${shape('M-6-8C-20-34-52-32-52 0S-20 34-6 8ZM6-8C20-34 52-32 52 0S20 34 6 8ZM-20 0a10 9 0 1 0-20 0a10 9 0 1 0 20 0M20 0a10 9 0 1 0 20 0a10 9 0 1 0-20 0', BRASS, ` fill-rule="evenodd" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`)}${line('M-44-10Q-36-22-22-18M16-18Q30-24 40-14', '#F6DFA0', 3.4)}${dot(0, 0, 8, BRASS, ` stroke="${OUT}" stroke-width="3"`)}</g>`);
const wheel = (P, x, r, turn = true) => dot(x, -r, r, OUT) + dot(x, -r, r * 0.74, CREAM) + `<g${turn ? moves(P, 'spin', 5, 0, 'linear') : ''}>${dot(x, -r, r * 0.6, RED)}${line(span(0, 3).map((i) => { const a = (Math.PI * i) / 4 + 0.3; const u = r * 0.56; return `M${r1(x + u * Math.cos(a))} ${r1(-r + u * Math.sin(a))}L${r1(x - u * Math.cos(a))} ${r1(-r - u * Math.sin(a))}`; }).join(''), CREAM, r * 0.1)}</g>` + dot(x, -r, r * 0.2, MUST, ` stroke="${OUT}" stroke-width="2"`);
const helmet = (x, y, k = 1, col = RED) => at(x, y, k, dot(0, 0, 15, CREAM) + shape('M-17 2A17 17 0 0 1 17 2Z', col) + shape('M-17 2H19V8H-17Z', OUT) + line('M-10-9Q-4-14 3-13', '#FFF', 2.4) + line('M-17 2A17 17 0 0 1 17 2', OUT, 2.4) + dot(0, 0, 16, 'none', ` stroke="${OUT}" stroke-width="2.4"`));
// the van, about 312 long and 176 high, standing on 0 0 and facing the direction of reading
const van = (P, col = RED, turn = true) => { const cargo = 'M4-34V-164Q4-174 14-174H196V-34Z'; const cab = 'M196-34V-142H236Q252-142 260-126L276-94L300-86Q308-82 308-72V-34Z';
  return tin(P, cargo, col, 1) + box(16, -160, 168, 74, CREAM, 6, ` stroke="${OUT}" stroke-width="2.4"`) + box(22, -154, 156, 62, 'none', 4, ` stroke="${GREEN}" stroke-width="2.4"`) + box(5, -78, 190, 12, MUST) + line('M5-78H196M5-66H196', OUT, 2) + tin(P, cab, col, 1) + shape('M208-130H233Q243-130 248-120L261-94H208Z', SKY, ` stroke="${OUT}" stroke-width="3"`) + helmet(230, -102, 0.86, GREEN) + line('M214-124L222-98', '#FFF', 4, ' opacity=".7"') + box(196, -78, 112, 12, MUST) + line('M196-78H308M196-66H308', OUT, 2) + dot(300, -56, 7, CREAM, ` stroke="${OUT}" stroke-width="3"`) + line('M210-56h22', OUT, 3) + box(0, -40, 312, 10, TIN, 3, ` stroke="${OUT}" stroke-width="2.4"`) + tabs(92, -30, 120, 3) + [[12, -166], [188, -166], [12, -44], [188, -44]].map(([x, y]) => rivet(x, y, 3.4)).join('') + wheel(P, 62, 30, turn) + wheel(P, 252, 30, turn); };
const scooter = (P) => line('M150-24L132-104', OUT, 9) + line('M150-24L132-104', TIN, 5) + shape('M30-32H96L118-74H134L126-26Q124-16 110-16H42Q30-16 30-32Z', SKY, ` stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`) + line('M40-26H108', '#FFF', 3) + line('M122-106H142', OUT, 6) + tin(P, 'M2-104H62V-46H2Z', MUST) + line('M2-90H62', OUT, 2) + rivet(9, -53, 2.6) + rivet(55, -53, 2.6) + shape('M70-44Q66-86 80-98H92L100-66L114-60L112-44Z', GREEN, ` stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`) + line('M88-90L126-104', OUT, 9) + line('M88-90L124-103', GREEN, 5) + line('M100-52L112-28', OUT, 11) + line('M100-52L112-28', INK, 6) + helmet(86, -114, 0.9) + wheel(P, 34, 22) + wheel(P, 152, 22);
// the driver: a flat tin figure on its base; arms carry a parcel or stay down
const driver = (P, load) => box(-34, -8, 68, 9, TIN, 2, ` stroke="${OUT}" stroke-width="2.4"`) + tin(P, 'M-20-66H-2V-8H-24ZM2-66H20L24-8H2Z', INK, 0, 2.6) + tin(P, 'M-26-136Q0-148 26-136L22-60H-22Z', GREEN) + line('M0-140V-62', MUST, 3) + box(6, -122, 14, 12, CREAM, 1, ` stroke="${OUT}" stroke-width="2"`) + (load ? line('M-20-126L20-92L46-92M22-126L48-98', OUT, 13) + line('M-20-126L20-92L46-92M22-126L48-98', GREEN, 8) : line('M-24-128L-36-84M24-128L36-84', OUT, 13) + line('M-24-128L-36-84M24-128L36-84', GREEN, 8)) + rivet(-22, -130, 3) + rivet(22, -130, 3) + helmet(0, -160, 1.2) + (load ? at(68, -78, 1, parcel(P, 52)) : '');
// a tin parcel: lid, printed string, tabs; it stands on 0 0, centred
function parcel(P, s, col = MUST, w = 3) { const h = s * 0.86; return tin(P, R4(-s / 2, -h, s, h), col, 0, w) + box(-s / 2 - 2, -h - 2, s + 4, h * 0.2, col, 1, ` stroke="${OUT}" stroke-width="${w}"`) + line(`M0 ${r1(-h)}V0M${r1(-s / 2)} ${r1(-h * 0.42)}H${r1(s / 2)}`, CREAM, s * 0.09) + line(`M${r1(-s * 0.2)} ${r1(-h - 4)}Q${r1(-s * 0.12)} ${r1(-h - s * 0.26)} 0 ${r1(-h - 2)}Q${r1(s * 0.12)} ${r1(-h - s * 0.26)} ${r1(s * 0.2)} ${r1(-h - 4)}`, RED2, Math.max(2.2, s * 0.06)); }
const flag = (P, x, y, k = 1, col = GREEN) => at(x, y, k, `<g class="${P}-st">${line('M0 0V-44', OUT, 5)}${shape('M2-44H28L20-34L28-24H2Z', col, ` stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"`)}</g>`);
const socket = (x, y, k = 1) => at(x, y, k, line('M-10 0H10', OUT, 5) + dot(0, -8, 6, 'none', ` stroke="${RUST}" stroke-width="3"`));
// a flag lying on its side
const fallen = (x, y, k = 1) => at(x, y, k, line('M-14-3H22', RUST, 5) + shape('M0-6V-20L8-15L16-20V-6Z', PLATE, ` stroke="${RUST}" stroke-width="3" stroke-linejoin="round"`));
// a house is a tin box: a folded roof, printed windows, a balcony, a door
const win = (x, y, w, h) => box(x, y, w, h, SKY, 2, ` stroke="${OUT}" stroke-width="2.6"`) + line(`M${r1(x + w / 2)} ${y}v${h}M${x} ${r1(y + h / 2)}h${w}`, OUT, 2) + line(`M${r1(x + 4)} ${r1(y + 14)}l9-9`, '#FFF', 3);
const balcony = (x, y, w) => box(x, y, w, 6, OUT, 1) + line(`M${x} ${y - 20}h${w}` + span(0, Math.round(w / 9)).map((i) => `M${r1(x + (i * w) / Math.round(w / 9))} ${y - 20}v20`).join(''), OUT, 2);
const doorP = (P, x, foot, w, h, col = GREEN) => tin(P, `M${x} ${foot}V${foot - h + 14}Q${x} ${foot - h} ${x + 14} ${foot - h}H${x + w - 14}Q${x + w} ${foot - h} ${x + w} ${foot - h + 14}V${foot}Z`, col) + box(x + w * 0.18, foot - h * 0.86, w * 0.64, h * 0.3, SKY, 3, ` stroke="${OUT}" stroke-width="2"`) + dot(x + w * 0.8, foot - h * 0.42, 4, MUST, ` stroke="${OUT}" stroke-width="2"`);
const house = (P, x, foot, w, h, col, o = {}) => { const { cols = 2, rows = 1, door = 0, roof = RED, y0 = 26, gap = 74 } = o; let s = tin(P, R4(x, foot - h, w, h), col) + tin(P, `M${x - 10} ${foot - h}L${x + 12} ${foot - h - 34}H${x + w - 12}L${x + w + 10} ${foot - h}Z`, roof, 1) + tabs(x, foot - h + 2, w, Math.max(2, Math.round(w / 60))); const step = w / cols;
  span(0, rows - 1).forEach((r) => span(0, cols - 1).forEach((q) => { const wx = x + step * (q + 0.5) - 17; const wy = foot - h + y0 + r * gap; s += win(wx, wy, 34, 42) + (r === 0 ? balcony(wx - 6, wy + 46, 46) : ''); })); if (door) s += doorP(P, x + door, foot, 62, 104); return s + rivet(x + 8, foot - 8, 3.4) + rivet(x + w - 8, foot - 8, 3.4); };
const tree = (P, x, foot, k = 1) => at(x, foot, k, box(-4, -34, 8, 34, WOOD, 0, ` stroke="${OUT}" stroke-width="2"`) + tin(P, 'M0-128L30-34H-30Z', GREEN, 0, 2.6) + line('M-12-62H12M-19-44H18', '#7FB49A', 3) + box(-18, -4, 36, 5, TIN, 1, ` stroke="${OUT}" stroke-width="2"`));
// the shelf: a varnished plank seen from the front, soft shadows under the toys
const shelf = (P, y, x = 0, w = 1200) => box(x, y, w, 14, WOOD3) + box(x, y + 12, w, 30, `url(#${P}w)`) + line(`M${x + 30} ${y + 24}q${r1(w * 0.2)} 7 ${r1(w * 0.4)} 0t${r1(w * 0.44)} 3M${x + 90} ${y + 33}q${r1(w * 0.3)}-6 ${r1(w * 0.72)} 2`, WOOD2, 1.6, ' opacity=".6"') + line(`M${x} ${y + 13}h${w}`, '#E5B98A', 2);
const shade = (x, y, w) => `<ellipse cx="${r1(x)}" cy="${r1(y + 5)}" rx="${r1(w / 2)}" ry="7" fill="#4A2A12" opacity=".34"/>`;

// ── pictograms of the enamelled plates, drawn around 0 0 ──────────────────
const bars = (x, y, w, h, col = INK) => [0, 0.13, 0.3, 0.4, 0.55, 0.72, 0.82, 0.94].map((q, i) => box(x + q * w, y, [0.07, 0.11, 0.04, 0.09, 0.11, 0.04, 0.07, 0.06][i] * w, h, col)).join('');
const PIC = {
  scan: () => bars(-27, -20, 54, 34) + line('M-34-30h12M-34-30v12M34-30h-12M34-30v12M-34 26h12M-34 26v-12M34 26h-12M34 26v-12', RED2, 5),
  nom: () => box(-34, -24, 68, 48, PLATE, 5, ` stroke="${INK}" stroke-width="5"`) + box(-34, -24, 68, 15, RED2, 5) + line('M-22 2H22M-22 14H8', INK, 5),
  photo: () => shape('M-34-16H-16L-10-27H10L16-16H34V24H-34Z', INK) + dot(0, 4, 14, PLATE) + dot(0, 4, 7.5, SKY, ` stroke="${INK}" stroke-width="3"`) + box(22, -10, 7, 5, PLATE),
  code: () => box(-35, -18, 70, 36, PLATE, 5, ` stroke="${INK}" stroke-width="5"`) + [-21, -7, 7, 21].map((x) => dot(x, 0, 5, RED2)).join(''),
  signature: () => line('M-32 8C-22-30-14-26-16 2S-4-20 2-10S6 14 14-4S28-2 32-10', INK, 5) + line('M-34 24H34', RED2, 4),
  lieu: () => dot(-10, -4, 22, PLATE, ` stroke="${INK}" stroke-width="5"`) + line('M-10-17V-4L-1 3', INK, 5) + box(16, -10, 20, 36, GREEN, 3, ` stroke="${INK}" stroke-width="3"`) + dot(30, 10, 2.4, PLATE) + line('M-34 28H38', INK, 4),
  motif: () => [-20, 0, 20].map((y, i) => dot(-24, y, 7, i === 1 ? RED2 : PLATE, ` stroke="${INK}" stroke-width="4"`) + line(`M-8 ${y}H30`, INK, 6)).join(''),
  moment: () => box(-30, -22, 60, 48, PLATE, 5, ` stroke="${INK}" stroke-width="5"`) + box(-30, -22, 60, 13, RED2) + line('M-16-30V-18M16-30V-18', INK, 5) + dot(12, 10, 7, GREEN) + dot(-14, 10, 4, INK),
  adresse: () => line('M0 30V-30', INK, 6) + shape('M-30-28H18L30-18L18-8H-30Z', SKY, ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"`) + shape('M26 0H-14L-26 9L-14 18H26Z', MUST, ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"`),
  depot: () => shape('M-34 26V-10L0-30L34-10V26H20V-2H-20V26Z', INK) + bars(-14, 4, 28, 22, RED2),
};
PIC.porte = () => box(-32, -28, 64, 56, PLATE, 5, ` stroke="${INK}" stroke-width="5"`) + box(-12, -16, 24, 42, GREEN, 2, ` stroke="${INK}" stroke-width="3"`) + dot(6, 8, 2.6, PLATE) + line('M-24-20h7M24-20h-7', RED2, 4);
const pic = (k) => (k === 'photoP' ? PIC.porte() : PIC[k]());

// ── the page around the picture ───────────────────────────────────────────
const sheet = (P, H, t) => open(H, t.title, t.alt) + defs(P) + box(0, 0, 1200, H, WALL) + box(0, 0, 1200, 12, RED) + box(0, 12, 1200, 5, CREAM) + box(0, H - 12, 1200, 12, RED);
const title = (c, t, size) => mid(c, 600, 92, t.title, 1140, { size: size || (c.rtl ? 54 : 52), weight: 800, on: WALL }) + mid(c, 600, 146, t.header, 1150, { size: 35, weight: 600, fill: SOFT, on: WALL });
const foot = (c, H, note, up = 38) => mid(c, 600, H - up, note, 1150, { size: 35, weight: 600, fill: SOFT, on: WALL });
const close = (css, P) => `<style>${[...new Set(css)].join('')}${KEYS(P)}${calm(P)}</style></svg>`;
// an enamelled plate: a coloured folded edge, a cream face, four rivets
const card = (x, y, w, h, edge = GREEN) => box(x + 3, y + 6, w, h, '#4A2A12', 10, ' opacity=".2"') + box(x, y, w, h, edge, 10, ` stroke="${OUT}" stroke-width="2.4"`) + box(x + 7, y + 7, w - 14, h - 14, PLATE, 6) + line(`M${r1(x + 14)} ${r1(y + 3.6)}H${r1(x + w * 0.5)}`, '#FFF', 2.4, ' opacity=".55"');
const tile = (c, x, y, w, h, label, edge, size = 34) => art(c, card(x, y, w, h, edge) + rivet(x + 18, y + h - 18, 4) + rivet(x + w - 18, y + h - 18, 4)) + mid(c, x + w / 2, y + 50, label, w - 30, { size, fill: SOFT });
const nextCard = (c, P, on, when, t, y, L, names) => art(c, card(40, y, 1120, 128, MUST) + key(P, 100, y + 64, 0.72)) + on(when((z) => z.r.best && !z.r.tie), mid(c, 620, y + 50, t.best, 900, { size: 34, fill: SOFT })) + on(when((z) => z.r.tie), mid(c, 620, y + 50, t.tie, 900, { size: 34, fill: SOFT })) + on(when((z) => !z.r.best), mid(c, 620, y + 80, t.none, 940, { size: 40, fill: LEAF })) + L.map((k) => on(when((z) => z.r.best === k), mid(c, 620, y + 102, names[k], 900, { size: 43, weight: 800 }), ` data-best="${k}"`)).join('');

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'jt0'; const H = 670; const X = 690; const G = 560;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + defs(P) + box(0, 0, 1200, H, WALL) + box(0, 0, 1200, 14, RED) + box(0, 656, 1200, 14, RED);
  // the toys have their own side of the sheet; nothing is drawn behind the title
  let p = `<defs><clipPath id="${P}k">${box(X, 40, 478, 590, '#000', 18)}</clipPath></defs><g clip-path="url(#${P}k)">` + box(X, 40, 478, 590, `url(#${P}a)`);
  p += shade(790, 176, 190) + tree(P, 938, 176, 0.86) + shelf(P, 176, X, 478) + at(706, 176, 0.96, scooter(P)) + at(1006, 176, 1, parcel(P, 62)) + at(1084, 176, 1, parcel(P, 82, SKY)) + flag(P, 1082, 104, 1, RED);
  p += house(P, 708, G, 140, 232, CREAM, { cols: 2, rows: 1, roof: GREEN, y0: 26 }) + house(P, 960, G, 176, 268, SKY, { cols: 2, rows: 1, door: 98, y0: 34 }) + shade(860, G, 300) + shade(1020, G, 120) + shelf(P, G, X, 478) + box(X, G + 42, 478, 30, '#BFD6CD');
  p += `<g class="${P}-in">${at(684, G, 0.98, van(P) + key(P, 100, -123, 0.62))}</g>` + at(1018, G + 2, 1.08, driver(P, true)) + '</g>' + box(X, 40, 478, 590, 'none', 18, ` stroke="${OUT}" stroke-width="5"`) + [[X + 16, 56], [1152, 56], [X + 16, 614], [1152, 614]].map(([x, y]) => rivet(x, y, 5)).join('');
  s += art(c, p) + say(c, 48, 102, t.eyebrow, 620, { size: 33, fill: SOFT, on: WALL });
  t.title.forEach((l, i) => { s += say(c, 44, (rtl ? 226 : 236) + i * (rtl ? 122 : 106), l, 640, { size: t.titleSize, weight: 800, on: WALL }); });
  s += say(c, 48, 468, t.subtitle[0], 630, { size: 44, on: WALL }) + say(c, 48, 528, t.subtitle[1], 630, { size: 44, fill: RUST, on: WALL }) + say(c, 48, 620, 'symloop.com', 300, { size: 32, fill: SOFT, on: WALL });
  return s + `<style>.${P}-mv{transform-box:fill-box;transform-origin:center}.${P}-st{transform-box:fill-box;transform-origin:50% 100%;animation:${P}-st .7s ease-out both}.${P}-in{animation:${P}-ro .9s ease-out both}${KEYS(P)}${calm(P)}@media (prefers-reduced-motion: reduce){svg .${P}-in{animation:none !important}}</style></svg>`;
}

// ── 1. six slots in the side of a parcel ──────────────────────────────────
const EDGE = { scan: RED, nom: SKY, photo: MUST, code: GREEN, signature: PINK, lieu: SKY };
export function preuves(t, rtl, s0 = PR_DEF) {
  const c = ctx(rtl); const P = 'jt1'; const css = [base(P)]; const Q = states(PR).map((q) => ({ q, r: preuvesOf(q) })); const on = toggler(P, css, s0, PR); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const G = 650; const yC = G + 78; const yV = yC + 3 * 108 + 72; const y1 = yV + 4 * 84 + 126; const y2 = y1 + 176; const H = y2 + 128 + 92; const BX = 346; const BY = 246; const BW = 452;
  let s = sheet(P, H, t); let p = house(P, 6, G, 150, 300, SKY, { cols: 2, rows: 2, y0: 30, gap: 90 }) + house(P, 168, G, 142, 226, CREAM, { cols: 2, roof: GREEN, y0: 26 }) + house(P, 950, G, 214, 372, CREAM, { cols: 3, rows: 2, door: 124, y0: 34, gap: 92 }) + shade(180, G, 330) + shade(BX + BW / 2, G, 500) + shade(880, G, 110);
  p += at(18, G, 0.98, van(P) + key(P, 100, -123, 0.62)) + tin(P, R4(BX, BY, BW, G - BY), MUST) + tin(P, R4(BX - 8, BY - 12, BW + 16, 40), MUST, 1) + line(`M${BX + 40} ${BY - 14}Q${BX + BW * 0.34} ${BY - 66} ${BX + BW / 2} ${BY - 16}Q${BX + BW * 0.66} ${BY - 66} ${BX + BW - 40} ${BY - 14}`, RED2, 9) + dot(BX + BW / 2, BY - 14, 10, RED2) + tabs(BX, G - 4, BW, 6);
  s += art(c, p + shelf(P, G) + at(874, G + 2, 1.14, driver(P, false)));
  // an empty slot shows its two holes; a proof that is kept clicks in as a plate
  PR.forEach((k, i) => { const x = BX + 22 + (i % 3) * 138; const y = BY + 48 + Math.floor(i / 3) * 172; s += art(c, box(x, y, 132, 156, '#B98421', 6, ` stroke="${OUT}" stroke-width="2.4" stroke-dasharray="7 6"`) + dot(x + 20, y + 78, 7, OUT) + dot(x + 112, y + 78, 7, OUT)) + on(when((z) => z.q[k]), art(c, `<g class="${P}-st">${card(x, y, 132, 156, EDGE[k])}${rivet(x + 18, y + 18)}${rivet(x + 114, y + 18)}${rivet(x + 18, y + 138)}${rivet(x + 114, y + 138)}${at(x + 66, y + 78, 1.3, pic(k))}</g>`), ` data-plaque="${k}"`); });
  s += title(c, t);
  PR.forEach((k, i) => { const x = 40 + (i % 2) * 566; const y = yC + Math.floor(i / 2) * 108; s += art(c, card(x, y, 554, 96, EDGE[k]) + at(x + 62, y + 48, 1, pic(k))) + say(c, x + 118, y + 43, PS[l][k], 400, { size: 36 });
    s += on(when((z) => z.q[k]), say(c, x + 118, y + 80, t.on, 300, { size: 32, fill: LEAF }) + art(c, flag(P, x + 498, y + 74, 1.2)), ` data-on="${k}"`) + on(when((z) => !z.q[k]), say(c, x + 118, y + 80, t.off, 300, { size: 32, fill: RUST }) + art(c, socket(x + 508, y + 72, 1.3)), ` data-off="${k}"`); });
  s += mid(c, 600, yV - 20, t.who, 1000, { size: 38, on: WALL }) + art(c, card(40, yV, 1120, 4 * 84 + 26, SKY) + line(`M600 ${yV + 22}V${yV + 4 * 84 + 6}` + span(1, 3).map((i) => `M64 ${yV + 13 + i * 84}H578M622 ${yV + 13 + i * 84}H1136`).join(''), '#C9D6D8', 3));
  DESAC.forEach((g, i) => { const x = 40 + (i > 3 ? 560 : 0); const y = yV + 13 + (i % 4) * 84; const wide = g.V.length > 3; s += say(c, x + 24, y + 54, t.groupes[g.k], wide ? 210 : 350, { size: 34 });
    g.V.forEach((v, j) => { const fx = x + 552 - (g.V.length - j) * (wide ? 43 : 50) + (wide ? 12 : 14); const go = when((z) => !v.autre && v.need.every((k) => z.q[k])); const no = when((z) => v.autre || !v.need.every((k) => z.q[k])); s += on(go, art(c, at(fx, y + 74, 1, parcel(P, 30, MUST, 2.4)) + flag(P, fx - 2, y + 44, 0.72)), ` data-ok="${g.k}"`) + on(no, art(c, box(fx - 16, y + 44, 32, 30, PLATE, 2, ` stroke="${RUST}" stroke-width="3.4" stroke-dasharray="6 5"`)), ` data-stop="${g.k}"`); }); });
  const yK = yV + 4 * 84 + 86; const LX = { fr: [330, 700], en: [340, 710], ar: [350, 700] }[l]; s += art(c, at(LX[0], yK + 6, 1, parcel(P, 30, MUST, 2.4)) + flag(P, LX[0] - 2, yK - 24, 0.5) + box(LX[1] - 16, yK - 24, 32, 30, PLATE, 2, ` stroke="${RUST}" stroke-width="3.4" stroke-dasharray="6 5"`)) + say(c, LX[0] + 32, yK + 4, t.key[0], 320, { size: 34, on: WALL }) + say(c, LX[1] + 32, yK + 4, t.key[1], 300, { size: 34, on: WALL });
  [['ok', LEAF], ['reste', RUST]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, x, y1, 554, 156, t.box[i], i ? RED : GREEN); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 277, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += nextCard(c, P, on, when, t, y2, PR, PS[l]);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 2. one delivery, four screens ─────────────────────────────────────────
const hand = (x, y, k = 1) => at(x, y, k, shape('M-16 26V4L-24-8Q-27-15-20-17L-10-8V-26Q-10-32-5-32T0-26V-10V-28Q0-34 5-34T10-28V-8V-22Q10-28 15-28T20-22V6Q20 18 14 26Z', PINK, ` stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"`) + box(-18, 24, 34, 10, GREEN, 2, ` stroke="${INK}" stroke-width="3"`));
export function gestes(t, rtl, k0 = FA_DEF) {
  const c = ctx(rtl); const P = 'jt2'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l;
  const G = 690; const y0 = G + 76; const RH = 190; const yT = y0 + 3 * RH + 6; const H = yT + 156 + 176 + 92; const TX = 70; const TY = 186; const TW = 300; const TH = 494;
  let s = sheet(P, H, t); let p = house(P, 1000, G, 178, 380, CREAM, { cols: 2, rows: 2, door: 58, y0: 36, gap: 96 }) + house(P, 836, G, 146, 250, SKY, { cols: 2, roof: GREEN, y0: 30 }) + tree(P, 470, G, 1.3) + shade(220, G, 340) + shade(640, G, 130);
  // a tin phone on a stand; its screen changes with the choice
  p += tin(P, `M${TX + 60} ${G}L${TX + 90} ${G - 60}H${TX + TW - 90}L${TX + TW - 60} ${G}Z`, TIN) + tin(P, `M${TX + 26} ${TY}H${TX + TW - 26}Q${TX + TW} ${TY} ${TX + TW} ${TY + 26}V${TY + TH - 60}Q${TX + TW} ${TY + TH - 34} ${TX + TW - 26} ${TY + TH - 34}H${TX + 26}Q${TX} ${TY + TH - 34} ${TX} ${TY + TH - 60}V${TY + 26}Q${TX} ${TY} ${TX + 26} ${TY}Z`, RED) + box(TX + 22, TY + 30, TW - 44, TH - 96, PLATE, 10, ` stroke="${OUT}" stroke-width="3"`) + dot(TX + TW / 2, TY + 15, 5, OUT) + key(P, TX + TW + 16, TY + 220, 0.78) + [[16, 16], [TW - 16, 16], [16, TH - 50], [TW - 16, TH - 50]].map(([x, y]) => rivet(TX + x, TY + y, 4)).join('');
  s += art(c, p); const sx = TX + 40; const sw = TW - 80; const sy = TY + 48; const field = (i, full) => box(sx, sy + i * 40, sw, 30, full ? '#CFE3D8' : PLATE, 4, ` stroke="${INK}" stroke-width="3"`) + (full ? line(`M${sx + 12} ${sy + i * 40 + 15}h${[96, 130, 170, 80, 64, 40, 0, 0, 0][i]}`, INK, 6) : line(`M${sx + 12} ${sy + i * 40 + 8}v14`, RED2, 4));
  const big = (y, col, h = 48) => box(sx, y, sw, h, col, 8, ` stroke="${INK}" stroke-width="3"`);
  const SCREEN = {
    long: span(0, 8).map((i) => field(i, false)).join(''),
    rempli: span(0, 8).map((i) => field(i, i < 6)).join(''),
    question: line(`M${sx + 10} ${sy + 22}h${sw - 60}`, INK, 10) + span(0, 4).map((i) => big(sy + 58 + i * 62, i === 1 ? MUST : '#CFE3D8') + line(`M${sx + 24} ${sy + 82 + i * 62}h${[88, 60, 104, 78, 96][i]}`, INK, 7)).join(''),
    scan: box(sx, sy, sw, 190, '#2B3A46', 8) + box(sx + 34, sy + 50, sw - 68, 90, PLATE, 3) + bars(sx + 48, sy + 62, sw - 96, 66) + line(`M${sx + 16} ${sy + 44}v-26h26M${sx + sw - 16} ${sy + 44}v-26h-26M${sx + 16} ${sy + 146}v26h26M${sx + sw - 16} ${sy + 146}v26h-26`, MUST, 6) + line(`M${sx + 20} ${sy + 95}h${sw - 40}`, RED, 5) + big(sy + 210, GREEN, 72) + line(`M${sx + sw / 2 - 26} ${sy + 246}l18 16l34-34`, PLATE, 9) + big(sy + 298, PLATE, 56) + line(`M${sx + sw / 2} ${sy + 310}v18M${sx + sw / 2} ${sy + 341}v1`, RED2, 8),
  };
  FA.forEach((k) => { s += on(k, art(c, `<g class="${P}-st">${SCREEN[k]}</g>`), ` data-ecran="${k}"`); });
  s += art(c, shelf(P, G) + `<g${moves(P, 'roll', 5)}>${at(640, G + 2, 1.44, driver(P, true))}</g>`) + title(c, t);
  // three racks: every piece on a rack is one tap, one typed word, one moment with the second hand
  const rack = (i, f, edge, piece, none) => { const y = y0 + i * RH; s += art(c, card(40, y, 1120, RH - 18, edge) + line(`M64 ${y + 150}H948`, TIN2, 5)) + say(c, 66, y + 52, t.rack[i], 700, { size: 38 });
    counts(FA, (k) => faconsOf(k)[f]).forEach((n) => { const L = FA.filter((k) => faconsOf(k)[f] === n); s += on(L, (n ? art(c, span(0, n - 1).map((j) => piece(92 + j * 55, y + 108)).join('')) : say(c, 72, y + 130, none, 300, { size: 34, fill: SOFT })) + num(c, 1054, y + 120, n, { size: 88, anchor: 'middle', fill: n ? INK : LEAF }), ` data-b${i}="${n}"`); }); };
  rack(0, 'appuis', RED, (x, y) => dot(x, y + 14, 22, RED2) + dot(x, y + 8, 22, RED, ` stroke="${OUT}" stroke-width="3"`) + line(`M${x - 11} ${y + 1}q8-9 18-6`, '#FFF', 3.4), t.aucun);
  rack(1, 'mots', MUST, (x, y) => box(x - 23, y - 8, 46, 40, MUST, 4, ` stroke="${OUT}" stroke-width="3"`) + line(`M${x - 13} ${y + 6}h26M${x - 13} ${y + 18}h16`, INK, 5), t.aucun);
  rack(2, 'main', SKY, (x, y) => hand(x, y + 2, 0.86), t.aucune);
  s += art(c, card(40, yT, 1120, 146, GREEN) + at(66, yT + 122, 0.6, van(P, RED, false)) + key(P, 126, yT + 48, 0.36)) + say(c, 290, yT + 88, t.tour, 560, { size: 44 });
  FA.forEach((k) => { s += on(k, num(c, 1000, yT + 102, faconsOf(k).tournee, { size: 84, anchor: 'middle', fill: RUST }), ` data-b3="${faconsOf(k).tournee}"`) + on(k, mid(c, 600, yT + 214, FB[l][k][0], 1080, { size: 39 }) + mid(c, 600, yT + 268, FB[l][k][1], 1080, { size: 39 }), ` data-bon="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 3. a tunnel that grows, two rows of flags, a belt ─────────────────────
export function tunnel(t, rtl, v0 = RZ.def) {
  const c = ctx(rtl); const P = 'jt3'; const css = [base(P)]; const KS = span(RZ.min, RZ.max, RZ.step); const on = maker(P, css, 'data-v', v0); const l = t.l; const G = 540; const yA = G + 80; const HA = 300; const yB = yA + HA + 24; const yF = yB + HA + 74; const HF = 236; const yO = yF + HF + 24; const H = yO + 150 + 92;
  let s = sheet(P, H, t); const TX = 392; const LEN = (m) => 90 + (m / RZ.max) * 520;
  let p = house(P, 1024, G, 156, 262, CREAM, { cols: 2, rows: 1, door: 50, y0: 30 }) + tree(P, 350, G, 0.96) + shade(190, G, 330) + shelf(P, G); s += art(c, p + `<g${moves(P, 'roll', 4)}>${at(30, G, 0.98, van(P) + key(P, 100, -123, 0.62))}</g>`);
  KS.forEach((m) => { const w = LEN(m); s += on(m, art(c, m ? shade(TX + w / 2, G, w + 30) + tin(P, `M${TX} ${G}V${G - 160}Q${TX} ${G - 220} ${TX + 60} ${G - 220}H${r1(TX + w - 40)}Q${r1(TX + w)} ${G - 220} ${r1(TX + w)} ${G - 180}V${G}Z`, GREEN, 1) + shape(`M${TX + 8} ${G}V${G - 150}Q${TX + 8} ${G - 200} ${TX + 44} ${G - 200}T${TX + 80} ${G - 150}V${G}Z`, INK) + line(`M${TX + 8} ${G}V${G - 150}Q${TX + 8} ${G - 200} ${TX + 44} ${G - 200}T${TX + 80} ${G - 150}V${G}`, MUST, 6) + tabs(TX + 84, G - 6, w - 90, Math.max(1, Math.round(w / 90))) : line(`M${TX + 20} ${G - 6}H${TX + 560}`, TIN2, 5, ' stroke-dasharray="2 18"')), ` data-tunnel="${m}"`) + on(m, num(c, 700, 250, m, { size: 92, anchor: 'middle', on: WALL, fill: RUST }), ` data-n="${m}"`); });
  s += mid(c, 700, 300, t.min, 620, { size: 36, on: WALL }) + title(c, t);
  // thirty-two flags for each app: the fourteen of the morning, then the eighteen that follow
  [0, 1].forEach((a) => { const y = a ? yB : yA; s += art(c, card(40, y, 1120, HA, a ? GREEN : RED) + line(`M70 ${y + 146}H874M70 ${y + 252}H874`, TIN2, 6)) + say(c, 66, y + 56, t.app[a], 820, { size: 40, weight: 800 });
    span(0, ARRETS - 1).forEach((i) => { const x = 92 + (i % 16) * 50; const fy = y + (i < 16 ? 144 : 250); const late = i >= AVANT && !a ? KS.filter((m) => APRES[i - AVANT][0] <= m) : []; const good = KS.filter((m) => !late.includes(m)); s += late.length ? on(good, art(c, flag(P, x - 10, fy, 1.24)), ` data-leve="${a}"`) + on(late, art(c, fallen(x - 10, fy, 1.3)), ` data-couche="${a}"`) : art(c, flag(P, x - 10, fy, 1.24)); });
    counts(KS, (m) => (a ? reseau(m).porte2 : reseau(m).porte)).forEach((n) => { const L = KS.filter((m) => (a ? reseau(m).porte2 : reseau(m).porte) === n); s += on(L, num(c, 1016, y + 118, n, { size: 84, anchor: 'middle', fill: LEAF }), ` data-p${a}="${n}"`); }); s += mid(c, 1016, y + 160, t.porte, 240, { size: 34, fill: SOFT });
    if (!a) { counts(KS, (m) => reseau(m).memoire).forEach((n) => { s += on(KS.filter((m) => reseau(m).memoire === n), num(c, 1016, y + 234, n, { size: 64, anchor: 'middle', fill: RUST }), ` data-mem="${n}"`); }); s += mid(c, 1016, y + 274, t.tete, 250, { size: 34, fill: SOFT }); } else s += art(c, at(1016, y + 262, 1.2, parcel(P, 52)) + flag(P, 1066, y + 262, 1.3)); });
  // the belt: records and photos that wait on the phone of the second app
  s += mid(c, 600, yF - 20, t.file, 1000, { size: 40, on: WALL }) + art(c, card(40, yF, 1120, HF, MUST) + [0, 1].map((r) => box(64, yF + 92 + r * 94, 820, 16, INK, 8) + span(0, 10).map((i) => dot(78 + i * 79.2, yF + 100 + r * 94, 5, TIN)).join('')).join(''));
  const items = APRES.flatMap(([mn, ph]) => ['f', ...span(1, ph).map(() => 'p')].map((k) => [k, mn])).filter(([, mn]) => mn <= RZ.max);
  items.forEach(([k, mn], i) => { const x = 86 + (i % 16) * 51; const y = yF + 90 + (i > 15 ? 94 : 0); s += on(KS.filter((m) => m >= mn), art(c, `<g class="${P}-st">${k === 'f' ? box(x - 18, y - 50, 36, 48, PLATE, 3, ` stroke="${INK}" stroke-width="3.4"`) + line(`M${x - 9} ${y - 38}h18M${x - 9} ${y - 27}h18M${x - 9} ${y - 16}h10`, RED2, 4) : box(x - 21, y - 38, 42, 34, SKY, 3, ` stroke="${INK}" stroke-width="3.4"`) + shape(`M${x - 17} ${y - 9}l12-15l9 9l6-6l8 12Z`, GREEN) + dot(x + 9, y - 28, 4, MUST)}</g>`), ` data-item="${k}"`); });
  counts(KS, (m) => reseau(m).attente).forEach((n) => { s += on(KS.filter((m) => reseau(m).attente === n), num(c, 1020, yF + 112, n, { size: 92, anchor: 'middle', fill: n ? INK : LEAF }), ` data-q="${n}"`); });
  KS.forEach((m) => { const q = reseau(m); s += on(m, m ? mid(c, 1020, yF + 164, t.fiche(q.n), 230, { size: 34, fill: SOFT }) + mid(c, 1020, yF + 208, t.photo(q.photos), 230, { size: 34, fill: SOFT }) : mid(c, 1020, yF + 180, t.vide, 250, { size: 34, fill: LEAF }), ` data-photos="${q.photos}"`); });
  s += art(c, card(40, yO, 1120, 142, SKY)); [[KS.filter((m) => m), t.bureau, 'coupe'], [[0], t.direct, 'direct']].forEach(([L, w, k]) => { s += on(L, mid(c, 600, yO + 60, w[0], 1060, { size: 39 }) + mid(c, 600, yO + 112, w[1], 1060, { size: 39 }), ` data-bureau="${k}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 4. a toy road, one dot per position ───────────────────────────────────
export function positions(t, rtl, k0 = PO_DEF) {
  const c = ctx(rtl); const P = 'jt4'; const css = [base(P)]; const on = maker(P, css, 'data-choice', k0); const l = t.l; const G = 560; const y1 = G + 260; const yQ = y1 + 190 + 78; const yB = yQ + 5 * 84 + 48; const H = yB + 120 + 92;
  let s = sheet(P, H, t); const drive = DIX.duree - (DIX.a - DIX.de); const X = (z) => 70 + ((z <= DIX.de ? z : z <= DIX.a ? DIX.de : z - (DIX.a - DIX.de)) / drive) * 1060; const SX = X(DIX.de);
  let p = house(P, 40, G, 146, 240, SKY, { cols: 2, y0: 30 }) + house(P, 214, G, 130, 176, CREAM, { cols: 2, roof: GREEN, y0: 22 }) + house(P, SX - 98, G, 196, 324, CREAM, { cols: 2, rows: 1, y0: 26 }) + doorP(P, SX - 34, G, 68, 116) + house(P, 960, G, 180, 270, MUST, { cols: 2, roof: GREEN, y0: 30 }) + tree(P, 384, G, 0.9) + tree(P, 706, G, 1.1) + tree(P, 922, G, 0.8);
  p += shade(820, G, 320) + `<g${moves(P, 'roll', 4)}>${at(680, G, 0.9, van(P) + key(P, 100, -123, 0.62))}</g>` + box(0, G, 1200, 14, WOOD3) + box(24, G + 14, 1152, 112, '#5D6B72', 20, ` stroke="${OUT}" stroke-width="4"`) + box(30, G + 20, 1140, 14, '#FFF', 7, ' opacity=".18"') + line(`M46 ${G + 70}H1154`, CREAM, 5, ' stroke-dasharray="26 22"') + box(SX - 58, G + 14, 116, 112, '#6E7D84', 4) + box(0, G + 126, 1200, 30, `url(#${P}w)`) + line(`M0 ${G + 127}H1200`, '#E5B98A', 2);
  s += art(c, p);
  // the dots of the stop are stacked in front of the door, five in a row
  PO.forEach((k) => { const L = points(k); const st = L.filter((z) => z >= DIX.de && z <= DIX.a); const mv = L.filter((z) => z < DIX.de || z > DIX.a); const R = k === 's5' ? 4.2 : k === 's30' ? 10 : 13; const r2 = st.length > 5 ? 8 : 11; const g = r2 * 2 + 4; const row = Math.min(st.length, 5);
    s += on(k, art(c, `<g class="${P}-ro">` + mv.map((z) => dot(X(z), G + 70, R, MUST, ` stroke="${OUT}" stroke-width="${R < 6 ? 1.6 : 3}"`)).join('') + st.map((z, i) => dot(SX + ((i % 5) - (row - 1) / 2) * g, G + (st.length > 5 ? 34 : 38) + Math.floor(i / 5) * g, r2, RED, ` stroke="${CREAM}" stroke-width="3"`)).join('') + '</g>'), ` data-points="${mv.length}:${st.length}"`); });
  s += title(c, t);
  PO.forEach((k) => { s += on(k, mid(c, 600, G + 214, OB[l][k], 1100, { size: 42, weight: 800, on: WALL }), ` data-usage="${k}"`); });
  [['n', RED], ['metres', SKY]].forEach(([f, edge], i) => { const x = 40 + i * 566; s += tile(c, x, y1, 554, 184, t.box[i], edge, 36); if (i) s += mid(c, x + 277, y1 + 88, t.jusqua, 300, { size: 32, fill: SOFT }); PO.forEach((k) => { const q = position(k); const T = i ? loin(l, q.metres) : mille(l, q.n); s += on(k, i ? mid(c, x + 277, y1 + 158, T, 500, { size: 66, weight: 800 }) : num(c, x + 277, y1 + 144, T, { size: 84, anchor: 'middle' }), ` data-b${i}="${f === 'n' ? q.n : Math.round(q.metres)}"`); }); });
  s += mid(c, 600, yQ - 22, t.q, 1000, { size: 40, on: WALL }) + art(c, card(40, yQ, 1120, 5 * 84 + 22, GREEN) + line(span(1, 4).map((i) => `M64 ${yQ + 11 + i * 84}H1136`).join(''), '#C9D6D8', 3));
  QU.forEach((k, i) => { const y = yQ + 11 + i * 84; s += say(c, 70, y + 55, QN[l][k], 800, { size: 38 }); const Y = PO.filter((q) => position(q).rep.includes(k)); s += on(Y, art(c, flag(P, 1078, y + 68, 1.25)) + say(c, 920, y + 55, t.yes, 130, { size: 40, weight: 800, fill: LEAF }), ` data-oui="${k}"`) + on(PO.filter((q) => !Y.includes(q)), art(c, socket(1090, y + 62, 1.4)) + say(c, 920, y + 55, t.no, 130, { size: 40, weight: 800, fill: RUST }), ` data-non="${k}"`); });
  PO.forEach((k) => { const q = position(k); s += on(k, num(c, 600, yB + 96, `${q.oui}/${QU.length}`, { size: 84, anchor: 'middle', on: WALL, fill: q.oui > 2 ? LEAF : RUST }), ` data-b2="${q.oui}"`); });
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── 5. two shelves, fourteen parcels ──────────────────────────────────────
const EDG5 = { motif: RED, moment: SKY, adresse: MUST, photo: GREEN, depot: PINK };
const phone = (P) => shape('M-58 0L-44-52H44L58 0Z', RED, ` stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`) + shape('M-44-52H44L48-38H-48Z', '#FFF', ' opacity=".28"') + dot(0, -22, 17, CREAM, ` stroke="${OUT}" stroke-width="3"`) + span(0, 7).map((i) => dot(11 * Math.cos((i * Math.PI) / 4), -22 + 11 * Math.sin((i * Math.PI) / 4), 2.4, INK)).join('') + shape('M-60-62Q-62-86-38-84H38Q62-86 60-62L36-60L30-70H-30L-36-60Z', INK, ` stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`) + line('M-30-78H20', '#8FA0AA', 4);
export function retour(t, rtl, s0 = NL_DEF) {
  const c = ctx(rtl); const P = 'jt5'; const css = [base(P)]; const Q = states(NL).map((q) => ({ q, r: nonLivre(q) })); const on = toggler(P, css, s0, NL); const when = (g) => Q.filter(g).map((z) => z.q); const l = t.l;
  const S1 = 424; const S2 = 676; const yC = S2 + 82; const yG = yC + 3 * 108 + 72; const y1 = yG + 4 * 92 + 60; const y2 = y1 + 176; const H = y2 + 128 + 92; const PX = (i) => 392 + i * 57;
  let s = sheet(P, H, t); s += art(c, box(0, 176, 1200, S2 - 176, '#CBDDD5') + shade(180, S1, 320) + shade(180, S2, 180) + shelf(P, S1) + shelf(P, S2) + at(30, S1, 0.98, van(P) + key(P, 100, -123, 0.62)) + at(180, S2, 1.5, phone(P)));
  s += say(c, 392, 236, t.up, 740, { size: 42, weight: 800, fill: LEAF, on: '#CBDDD5' }) + say(c, 392, S1 + 104, t.down, 740, { size: 42, weight: 800, fill: RUST, on: '#CBDDD5' }) + title(c, t);
  const piece = (i, y) => { const s1 = 52; const x = PX(i); return at(x, y, 1, parcel(P, s1).replace(/<path[^>]*stroke="#FFF3D9"[^>]*\/>/, '')) + box(x - 21, y - 34, 42, 32, PLATE, 3, ` stroke="${OUT}" stroke-width="2"`); };
  COLIS.forEach((v, i) => { const go = when((z) => z.r.rows[i]); const no = when((z) => !z.r.rows[i]); const nb = (y) => num(c, PX(i), y - 7, v.id, { size: 32, anchor: 'middle' });
    s += on(go, art(c, piece(i, S1) + flag(P, PX(i) - 2, S1 - 50, 1)) + nb(S1), ` data-part="${v.id}"`) + on(no, art(c, piece(i, S2)) + nb(S2), ` data-reste="${v.id}"`); });
  NL.forEach((k, i) => { const x = i < 4 ? 40 + (i % 2) * 566 : 323; const y = yC + Math.floor(i / 2) * 108; s += art(c, card(x, y, 554, 96, EDG5[k]) + at(x + 62, y + 48, 1, pic(k === 'photo' ? 'photoP' : k))) + say(c, x + 118, y + 43, NS[l][k], 400, { size: 36 });
    s += on(when((z) => z.q[k]), say(c, x + 118, y + 80, t.on, 300, { size: 32, fill: LEAF }) + art(c, flag(P, x + 498, y + 74, 1.2)), ` data-on="${k}"`) + on(when((z) => !z.q[k]), say(c, x + 118, y + 80, t.off, 300, { size: 32, fill: RUST }) + art(c, socket(x + 508, y + 72, 1.3)), ` data-off="${k}"`); });
  // the list of what happened, with the numbers of the parcels
  s += mid(c, 600, yG - 20, t.who, 1000, { size: 38, on: WALL }) + art(c, card(40, yG, 1120, 4 * 92 + 22, SKY) + line(`M600 ${yG + 20}V${yG + 4 * 92 + 2}` + span(1, 3).map((i) => `M64 ${yG + 11 + i * 92}H578` + (i < 3 ? `M622 ${yG + 11 + i * 92}H1136` : '')).join(''), '#C9D6D8', 3)); let id = 0;
  ECHECS.forEach((g, i) => { const x = 40 + (i > 3 ? 560 : 0); const y = yG + 11 + (i % 4) * 92; s += say(c, x + 24, y + 58, t.groupes[g.k], 370, { size: 34 }); g.V.forEach((v, j) => { id += 1; const n = id; const fx = x + 546 - (g.V.length - j) * 52 + 22; const F = when((z) => z.r.rows[n - 1]); const N0 = when((z) => !z.r.rows[n - 1]); s += on(F, art(c, box(fx - 23, y + 24, 46, 44, '#CFE3D8', 4, ` stroke="${LEAF}" stroke-width="4"`))) + on(N0, art(c, box(fx - 23, y + 24, 46, 44, PLATE, 4, ` stroke="${RUST}" stroke-width="3.4" stroke-dasharray="6 5"`))) + num(c, fx, y + 57, n, { size: 32, anchor: 'middle' }); }); });
  [['ok', LEAF], ['appel', RUST]].forEach(([k, col], i) => { const x = 40 + i * 566; s += tile(c, x, y1, 554, 156, t.box[i], i ? RED : GREEN); counts(Q, (z) => z.r[k]).forEach((n) => { s += on(when((z) => z.r[k] === n), num(c, x + 277, y1 + 128, n, { size: 76, anchor: 'middle', fill: col }), ` data-b${i}="${n}"`); }); });
  s += nextCard(c, P, on, when, t, y2, NL, NS[l]);
  return s + foot(c, H, t.foot) + close(css, P);
}

// ── reader controls ───────────────────────────────────────────────────────
const of = (locale, k) => (CONTROLS[locale] || CONTROLS.fr)[k];
const choice = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'choice', label: q.label, options: L.map((value) => ({ value, label: q.options[value] })), default: def, readout: q.say }; };
const range = (k, R) => (locale) => { const q = of(locale, k); return { type: 'range', label: q.label, min: R.min, max: R.max, step: R.step, default: R.def, format: q.format, readout: q.say }; };
const toggles = (k, L, def) => (locale) => { const q = of(locale, k); return { type: 'toggles', label: q.label, options: L.map((value) => ({ value, label: q.options[value], on: !!def[value] })), readout: q.say }; };
export const preuvesControls = toggles('preuves', PR, PR_DEF);
export const gestesControls = choice('gestes', FA, FA_DEF);
export const tunnelControls = range('tunnel', RZ);
export const positionsControls = choice('positions', PO, PO_DEF);
export const retourControls = toggles('retour', NL, NL_DEF);
