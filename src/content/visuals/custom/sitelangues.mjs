// Bespoke animated figures for the 2027 post "Site multilingue en Algérie" (a website in Arabic, French and English, one
// address per language). A zigzag path of six stations, three language sheets over two reader strips, and four rows of pages.
//  coverArt():  the cover; an address bar whose address cycles through /fr/, /ar/ and /en/, over three sheets lit in turn.
//  trous():     reader-driven toggles (data-t-*): which of six pieces of the site are already in Arabic (title shown in
//               Google, menu, page text, form, error message, confirmation e-mail). A visitor who reads Arabic walks down a
//               line; the walk is lit as far as the pieces are in Arabic and breaks at the first forgotten one = firstGap().
//  adresses():  reader-driven choice (data-choice): one single address, one folder per language, or a forced redirect by
//               country. Three sheets (French, Arabic, English) with their addresses; below, what a search engine finds
//               = FOUND and what a visitor who wanted Arabic receives = GOT.
//  decalage():  reader-driven range (data-v, 0 to 20, step 2): pages changed per month in French. Three rows compare who
//               translates: pages out of step = late(k, v) = pages changed x delay in days / 30.
// Every number is a constructed example. Coordinates are logical and mirrored for Arabic; the samples of the site keep their
// own direction. Animation is CSS only. A state only switches when the SVG sits inside the page wrapper ("div > svg"): on
// its own (the JPG) every group keeps the opacity written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap, esc } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS, SAMPLE_AR, SAMPLE_FR, LANG_NAMES, LANG_CODES } from './sitelangues-strings.mjs';

export const STRINGS = DRAWN;

const DEEP = '#0A0911';
const SLAB = '#15131F';
const RIM = '#3D3A55';
const FOG = '#A29FB8';
const INK = '#100E18';
const TEAL = '#35D6CE';
const LIME = '#C9F45C';
const ROSE = '#FF86B8';
const FLAME = '#FF6A55';
const LCOL = [TEAL, LIME, ROSE];
const FACE = { sans: "var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif", mono: "var(--font-jetbrains-mono), Consolas, 'Courier New', monospace" };

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
// text that keeps its own direction whatever the reading language: an address, a sample of the site, a language name.
// at: 'middle' centres it on x; 'lead' starts it on the side where reading starts.
const fixed = (c, x, y, str, dir, o = {}) => {
  const anchor = o.at === 'lead' ? (dir === c.dir ? 'start' : 'end') : 'middle';
  return `<text x="${r1(c.X(x))}" y="${r1(y)}" style="font-family:${FACE[o.font || 'sans']};font-size:${o.size || 28}px;font-weight:${o.weight || 400}" fill="${o.fill || C.fg}" text-anchor="${anchor}" direction="${dir}">${esc(str)}</text>`;
};
const bar = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const quad = (c, a, k, b, col, w = 3, extra = '') => `<path d="M ${r1(c.X(a[0]))} ${r1(a[1])} Q ${r1(c.X(k[0]))} ${r1(k[1])} ${r1(c.X(b[0]))} ${r1(b[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const poly = (c, pts, col, w = 4) => `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'} ${r1(c.X(p[0]))} ${r1(p[1])}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hoop = (c, x, y, r, col, w, dash = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
// a check mark reads the same way in every language: it is drawn around the mirrored point, never flipped
const check = (c, x, y, k, col, w) => { const X = c.X(x); return `<path d="M ${r1(X - 11 * k)} ${r1(y + k)} L ${r1(X - 3 * k)} ${r1(y + 9 * k)} L ${r1(X + 12 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// a block in physical coordinates (text lines of a sheet keep the side of their own language)
const block = (px, y, w, h, fill) => `<rect x="${r1(px)}" y="${r1(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__slOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__slOver) globalThis.__slOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: LIME });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'slc'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: LIME }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  const css = `@keyframes ${P}-turn{0%{opacity:0}4%,30%{opacity:1}36%,100%{opacity:0}}`;
  const turn = (i, inner) => `<g class="${P}-mv" opacity="${i === 0 ? 1 : 0}" style="animation:${P}-turn 9s linear ${i * 3}s infinite">${inner}</g>`;
  // the address bar: one page, three addresses in turn
  s += rect(c, 80, 388, 1040, 66, { fill: SLAB, stroke: RIM, sw: 3, r: 33 }) + circle(c, 118, 421, 9, { fill: LIME });
  ['fr', 'ar', 'en'].forEach((code, i) => { s += turn(i, fixed(c, 148, 432, `exemple.dz/${code}/services`, 'ltr', { font: 'mono', size: 30, fill: LCOL[i], at: 'lead' })); });
  // three sheets, one per language, lit in turn
  [240, 600, 960].forEach((cx, i) => {
    const left = c.RX(cx - 160, 320);
    s += bar(c, cx, 454, cx, 480, RIM, 3) + rect(c, cx - 160, 480, 320, 124, { fill: SLAB, stroke: RIM, sw: 2, r: 16 });
    s += turn(i, rect(c, cx - 160, 480, 320, 124, { fill: 'rgba(255,255,255,.05)', stroke: LCOL[i], sw: 5, r: 16 }));
    s += fixed(c, cx, 528, LANG_NAMES[i], i === 1 ? 'rtl' : 'ltr', { size: 34, weight: 500, fill: LCOL[i] });
    [200, 130].forEach((w, q) => { s += block(i === 1 ? left + 292 - w : left + 28, 552 + q * 22, w, 10, RIM); });
  });
  s += say(c, 1120, 650, t.here, { size: 30, fill: LIME, anchor: 'end' });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. six pieces: where the Arabic visit breaks ──────────────────────────
export const PIECES = ['titre', 'menu', 'texte', 'formulaire', 'erreur', 'email'];
export const P_ON = ['menu', 'texte'];
export const done = (st) => PIECES.filter((k) => st[k]).length;
// index of the first piece still in French along the visit; -1 when the six are in Arabic
export const firstGap = (st) => PIECES.findIndex((k) => !st[k]);

export function trous(t, rtl, on0 = P_ON) {
  const c = ctx(rtl); const P = 'slt'; const css = []; const H = 1460;
  const has = (k) => on0.includes(k);
  const g0 = firstGap(Object.fromEntries(PIECES.map((k) => [k, has(k)])));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-flow{to{stroke-dashoffset:-52}}@keyframes ${P}-throb{0%,100%{transform:scale(1)}50%{transform:scale(1.24)}}`);
  PIECES.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  // the walk is lit up to a station when every piece before it is in Arabic; it breaks at the first one that is not
  const before = (i) => PIECES.slice(0, i).map((k) => `[data-t-${k}]`).join('');
  PIECES.forEach((k, i) => {
    if (i) css.push(`div${before(i)}>svg .${P}-go-${i}{opacity:1}`);
    css.push(`div${before(i)}:not([data-t-${k}])>svg .${P}-gap-${i}{opacity:1}`);
  });
  css.push(`div${before(PIECES.length)}>svg .${P}-gap-none{opacity:1}`);
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-piece="${k}" data-in-arabic="1" opacity="${has(k) ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-piece="${k}" data-in-arabic="0" opacity="${has(k) ? 0 : 1}">${inner}</g>`;
  const SX = 600; const TOP = 232; const STEP = 140; const CW = 460; const CH = 190;
  const stop = (i) => TOP + i * STEP + 95;
  const walk = (y1, y2) => bar(c, SX, y1, SX, y2, LIME, 5, ` stroke-dasharray="14 12" class="${P}-mv" style="animation:${P}-flow 1.8s linear infinite"`);
  s += put(c, 80, 178, t.lead, 1040, 28, 1, 0, { fill: FOG });
  // the line the visitor walks down, and the visitor (the Arabic letter ain)
  s += bar(c, SX, 266, SX, stop(PIECES.length - 1), RIM, 3, ' stroke-dasharray="3 9"') + walk(266, stop(0));
  PIECES.forEach((k, i) => { if (i) s += `<g class="${P}-f ${P}-hid ${P}-go-${i}" opacity="${g0 === -1 || g0 >= i ? 1 : 0}">${walk(stop(i - 1), stop(i))}</g>`; });
  s += circle(c, SX, 236, 30, { fill: DEEP, stroke: LIME, sw: 4 }) + fixed(c, SX, 249, 'ع', 'rtl', { size: 36, weight: 500, fill: LIME });
  PIECES.forEach((k, i) => {
    const near = i % 2 === 0; const x = near ? 80 : 660; const y = TOP + i * STEP; const sy = stop(i); const mid = x + CW / 2;
    s += bar(c, SX, sy, near ? 540 : 660, sy, RIM, 3) + rect(c, x, y, CW, CH, { fill: SLAB, stroke: RIM, sw: 2, r: 18 });
    s += `<g data-piece="${k}">${put(c, x + 24, y + 46, `${fig(c, i + 1)} · ${t.pieces[i]}`, CW - 40, 28, 1, 0, { fill: C.fg, weight: 500 })}</g>`;
    s += on(k, rect(c, x + 20, y + 64, CW - 40, 70, { fill: 'rgba(201,244,92,.09)', stroke: LIME, sw: 3, r: 12 }) + fixed(c, mid, y + 109, SAMPLE_AR[i], 'rtl', { fill: LIME })
      + say(c, x + 24, y + 170, t.okWord, { size: 28, fill: LIME }) + circle(c, SX, sy, 22, { fill: LIME, stroke: INK, sw: 3 }) + check(c, SX, sy, 0.85, INK, 5));
    s += off(k, rect(c, x + 20, y + 64, CW - 40, 70, { fill: 'rgba(255,106,85,.08)', stroke: FLAME, sw: 3, r: 12, dash: '9 7' }) + fixed(c, mid, y + 109, SAMPLE_FR[i], 'ltr', { fill: FLAME })
      + say(c, x + 24, y + 170, t.koWord, { size: 28, fill: FLAME })
      + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-throb ${(1.6 + (i % 3) * 0.3).toFixed(1)}s ease-in-out infinite">${hoop(c, SX, sy, 30, FLAME, 3, '5 6')}</g>`
      + circle(c, SX, sy, 22, { fill: DEEP, stroke: FLAME, sw: 4 }) + fixed(c, SX, sy + 10, '!', 'ltr', { size: 30, weight: 700, fill: FLAME }));
  });
  // where the visit breaks first
  const gy = TOP + (PIECES.length - 1) * STEP + CH + 66;
  PIECES.forEach((k, i) => { s += `<g class="${P}-f ${P}-hid ${P}-gap-${i}" data-visit-breaks-at="${k}" opacity="${g0 === i ? 1 : 0}">${put(c, 80, gy, t.gap[i], 1040, 28, 1, 0, { fill: FLAME })}</g>`; });
  s += `<g class="${P}-f ${P}-hid ${P}-gap-none" data-visit-breaks-at="nowhere" opacity="${g0 === -1 ? 1 : 0}">${put(c, 80, gy, t.gapNone, 1040, 28, 1, 0, { fill: LIME })}</g>`;
  // six pips, one per piece
  s += bar(c, 80, gy + 38, 1120, gy + 38, 'rgba(255,255,255,.1)', 2) + say(c, 80, gy + 98, t.pipsLabel, { size: 30, fill: C.fg });
  PIECES.forEach((k, i) => {
    const x = 1120 - (PIECES.length - i) * 62 + 10;
    s += on(k, rect(c, x, gy + 70, 52, 38, { fill: LIME, stroke: LIME, sw: 2, r: 8 })) + off(k, rect(c, x, gy + 70, 52, 38, { fill: 'none', stroke: FLAME, sw: 3, r: 8, dash: '6 5' }));
  });
  s += foot(c, t, gy + 180);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one address, a folder per language, or a forced redirect ───────────
export const MODES = ['une', 'dossier', 'forcee'];
const M_DEF = 'une';
// constructed: which versions (French, Arabic, English) a search engine can reach in each case
export const FOUND = { une: [1, 0, 0], dossier: [1, 1, 1], forcee: [0, 0, 1] };
// constructed: the version received by a visitor in France who opens the link to the Arabic page (index in LANG_CODES)
export const GOT = { une: 0, dossier: 1, forcee: 0 };
export const found = (m) => FOUND[m].filter(Boolean).length;
const ROUTES = ['/fr/services', '/ar/services', '/en/services'];
const MCOL = { une: FLAME, dossier: LIME, forcee: FLAME };

export function adresses(t, rtl, m0 = M_DEF) {
  const c = ctx(rtl); const P = 'sla'; const css = []; const H = 1452;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-flow{to{stroke-dashoffset:-40}}@keyframes ${P}-fade{0%,100%{opacity:.3}50%{opacity:.75}}@keyframes ${P}-lit{0%,100%{opacity:.45}50%{opacity:1}}`);
  MODES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>`;
  const each = (fn) => MODES.forEach((m, i) => { s += when([m], fn(m, i)); });
  const CX = [240, 600, 960]; const SY = 214; const SH = 232; const RY = 622; const VY = 868;
  // a language has an address of its own in these cases
  const withAddress = (j) => (j === 0 ? MODES : ['dossier', 'forcee']);
  MODES.forEach((m, i) => { s += when([m], put(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: MCOL[m] }), ` data-languages-stored="${m}" data-versions-found="${found(m)}" data-visitor-receives="${LANG_CODES[GOT[m]]}"`); });
  CX.forEach((cx, j) => {
    const dir = j === 1 ? 'rtl' : 'ltr'; const left = c.RX(cx - 160, 320);
    const lines = (col) => [230, 264, 170].map((w, q) => block(j === 1 ? left + 292 - w : left + 28, SY + 76 + q * 24, w, 11, col)).join('');
    // the sheet when it has its own address
    s += when(withAddress(j), rect(c, cx - 160, SY, 320, SH, { fill: SLAB, stroke: LCOL[j], sw: 4, r: 18 }) + fixed(c, cx, SY + 50, LANG_NAMES[j], dir, { size: 32, weight: 500, fill: LCOL[j] }) + lines(RIM), ` data-version="${LANG_CODES[j]}" data-own-address="1"`);
    // the sheet when it only appears after a click, at the address of the French page
    if (j) s += when(['une'], `<g class="${P}-mv" style="animation:${P}-fade 3.2s ease-in-out ${j * 0.8}s infinite" opacity=".5">${rect(c, cx - 160, SY, 320, SH, { fill: 'none', stroke: FOG, sw: 3, r: 18, dash: '9 8' }) + fixed(c, cx, SY + 50, LANG_NAMES[j], dir, { size: 32, weight: 500, fill: FOG }) + lines(RIM)}</g>`, ` data-version="${LANG_CODES[j]}" data-own-address="0"`);
    // the two sister versions each page announces
    [0, 1, 2].filter((q) => q !== j).forEach((q, n) => {
      const tx = cx - 52 + n * 104;
      s += when(['une'], rect(c, tx - 44, SY + 164, 88, 46, { fill: 'none', stroke: RIM, sw: 2, r: 23, dash: '5 6' }));
      s += when(['dossier', 'forcee'], `<g class="${P}-mv" style="animation:${P}-lit 2.6s ease-in-out ${((j * 2 + n) * 0.35).toFixed(2)}s infinite">${rect(c, tx - 44, SY + 164, 88, 46, { fill: DEEP, stroke: LCOL[q], sw: 3, r: 23 })}</g>` + fixed(c, tx, SY + 197, LANG_CODES[q], 'ltr', { font: 'mono', size: 28, weight: 500, fill: LCOL[q] }), ` data-version="${LANG_CODES[j]}" data-announces="${LANG_CODES[q]}"`);
    });
    // the address under the sheet
    s += when(['dossier', 'forcee'], fixed(c, cx, SY + SH + 48, ROUTES[j], 'ltr', { font: 'mono', size: 28, fill: LCOL[j] }));
    s += when(['une'], j === 0 ? fixed(c, cx, SY + SH + 48, '/services', 'ltr', { font: 'mono', size: 28, fill: LCOL[0] }) : say(c, cx, SY + SH + 48, t.noAddr, { size: 28, fill: FOG, anchor: 'middle' }));
    // the lane that leads from the address down to the two readers
    [[566, RY], [RY + 190, VY]].forEach(([y1, y2]) => {
      s += bar(c, cx, y1, cx, y2, RIM, 3, ' stroke-dasharray="3 8"');
      s += when(withAddress(j), bar(c, cx, y1, cx, y2, LCOL[j], 5, ` stroke-dasharray="10 10" class="${P}-mv" style="animation:${P}-flow 1.6s linear infinite"`));
    });
  });
  each((m, i) => put(c, 80, 546, t.mech[i], 1040, 28, 1, 0, { fill: FOG }));
  // what a search engine finds
  s += rect(c, 80, RY, 1040, 190, { fill: SLAB, stroke: RIM, sw: 2, r: 26 }) + put(c, 112, RY + 48, t.robotLabel, 900, 28, 1, 0, { fill: C.fg, weight: 500 });
  s += hoop(c, 1070, RY + 38, 13, FOG, 4) + bar(c, 1079, RY + 47, 1091, RY + 59, FOG, 4);
  each((m, i) => {
    let g = put(c, 112, RY + 88, t.robotGot[i], 976, 28, 1, 0, { fill: MCOL[m] });
    CX.forEach((cx, j) => {
      g += FOUND[m][j]
        ? `<g data-search-engine-finds="${LANG_CODES[j]}">${circle(c, cx, RY + 142, 22, { fill: LCOL[j], stroke: INK, sw: 3 }) + check(c, cx, RY + 142, 0.85, INK, 5)}</g>`
        : circle(c, cx, RY + 142, 22, { fill: DEEP, stroke: FOG, sw: 3 }) + bar(c, cx - 9, RY + 142, cx + 9, RY + 142, FOG, 4);
    });
    return g;
  });
  // what the visitor who wanted Arabic receives
  s += rect(c, 80, VY, 1040, 200, { fill: SLAB, stroke: RIM, sw: 2, r: 26 }) + put(c, 112, VY + 48, t.visitLabel, 976, 28, 1, 0, { fill: C.fg, weight: 500 });
  s += hoop(c, CX[1], VY + 150, 31, LIME, 3, '6 6');
  each((m, i) => {
    let g = put(c, 112, VY + 88, t.visitGot[i], 976, 28, 1, 0, { fill: MCOL[m] });
    if (GOT[m] === 1) g += circle(c, CX[1], VY + 150, 22, { fill: LIME, stroke: INK, sw: 3 }) + check(c, CX[1], VY + 150, 0.85, INK, 5);
    else {
      g += quad(c, [CX[1] - 38, VY + 142], [420, VY + 104], [CX[0] + 40, VY + 138], FLAME, 4, ` stroke-dasharray="10 9" class="${P}-mv" style="animation:${P}-flow 1.2s linear infinite"`);
      g += poly(c, [[CX[0] + 60, VY + 122], [CX[0] + 38, VY + 139], [CX[0] + 64, VY + 147]], FLAME, 4);
      g += circle(c, CX[0], VY + 150, 22, { fill: DEEP, stroke: FLAME, sw: 4 }) + fixed(c, CX[0], VY + 160, '!', 'ltr', { size: 30, weight: 700, fill: FLAME });
    }
    return g;
  });
  // two results
  s += bar(c, 80, 1104, 1120, 1104, 'rgba(255,255,255,.1)', 2);
  t.kpi.forEach((l, q) => { s += put(c, [80, 600][q], 1246, l, 480, 28, 2, 36, { fill: C.fg70 }); });
  each((m, i) => say(c, 80, 1198, fig(c, `${found(m)}/3`), { size: 84, font: 'serif', fill: MCOL[m] }) + say(c, 600, 1198, t.gotWord[i], { size: 76, font: 'serif', fill: MCOL[m] }));
  s += foot(c, t, 1362);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. pages out of step when the French version changes ──────────────────
export const PMAX = 20;
export const PSTEP = 2;
const V_DEF = 8;
export const WHO = ['personne', 'lot', 'changement'];
// constructed: days between a change in the French page and its translation
export const DELAY = { personne: 30, lot: 15, changement: 3 };
export const late = (k, v) => Math.ceil((v * DELAY[k]) / 30);
const LEVELS = Array.from({ length: PMAX / PSTEP + 1 }, (_, q) => q * PSTEP);

export function decalage(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'sld'; const H = 1192;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}`];
  // a group shown for the listed numbers of pages only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const slotX = (j) => 86 + j * 52;
  const page = (j, y, col, filled) => rect(c, slotX(j), y, 40, 54, { fill: filled ? col : 'none', stroke: col, sw: 2, r: 6 }) + bar(c, slotX(j) + 10, y + 18, slotX(j) + 30, y + 18, filled ? INK : col, 3) + bar(c, slotX(j) + 10, y + 30, slotX(j) + 24, y + 30, filled ? INK : col, 3);
  const row = (y) => Array.from({ length: PMAX }, (_, j) => page(j, y, RIM, false)).join('');
  let s = top(c, t, H);
  LEVELS.forEach((v) => { s += at([v], put(c, 80, 178, t.line(v), 1040, 28, 1, 0, { fill: v ? TEAL : LIME }), ` data-pages-changed-per-month="${v}" ${WHO.map((k) => `data-out-of-step-${k}="${late(k, v)}"`).join(' ')}`); });
  // the French pages changed this month
  s += put(c, 80, 238, t.srcLabel, 1040, 28, 1, 0, { fill: FOG }) + row(260);
  for (let j = 0; j < PMAX; j += 1) s += at(LEVELS.filter((v) => v > j), page(j, 260, TEAL, true));
  // three ways of translating them
  WHO.forEach((k, q) => {
    const y0 = 372 + q * 206;
    s += bar(c, 80, y0 - 22, 1120, y0 - 22, 'rgba(255,255,255,.1)', 2);
    s += `<g data-who-translates="${k}" data-delay-days="${DELAY[k]}">${put(c, 80, y0 + 38, t.who[q][0], 720, 30, 1, 0, { fill: C.fg, weight: 500 })}${put(c, 80, y0 + 78, t.who[q][1], 720, 28, 1, 0, { fill: FOG })}</g>`;
    s += say(c, 1120, y0 + 82, t.unit, { size: 28, fill: C.fg70, anchor: 'end' }) + row(y0 + 104);
    const byCount = new Map();
    LEVELS.forEach((v) => { const n = late(k, v); byCount.set(n, [...(byCount.get(n) || []), v]); });
    byCount.forEach((vs, n) => { s += at(vs, say(c, 1120, y0 + 44, fig(c, n), { size: 64, font: 'serif', fill: n ? FLAME : LIME, anchor: 'end' })); });
    for (let j = 0; j < PMAX; j += 1) {
      s += at(LEVELS.filter((v) => late(k, v) > j), `<g class="${P}-mv" style="animation:${P}-bob 2.6s ease-in-out ${(j * 0.13).toFixed(2)}s infinite">${page(j, y0 + 104, FLAME, true)}</g>`);
    }
  });
  s += bar(c, 80, 978, 1120, 978, 'rgba(255,255,255,.1)', 2) + put(c, 80, 1030, t.rule, 1040, 28, 1, 0, { fill: FOG });
  s += foot(c, t, 1102);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function trousControls(locale) {
  const t = words(locale).trous;
  return { type: 'toggles', label: t.label, options: PIECES.map((value, i) => ({ value, label: t.options[i], on: P_ON.includes(value) })),
    readout: (st) => {
      const n = done(st);
      if (n === PIECES.length) return t.all;
      if (n === 0) return t.none;
      return t.say(n, t.names[firstGap(st)], PIECES.map((k, i) => (st[k] ? null : t.names[i])).filter(Boolean));
    } };
}
export function adressesControls(locale) {
  const t = words(locale).adresses;
  return { type: 'choice', label: t.label, default: M_DEF, options: MODES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[MODES.indexOf(m)] };
}
export function decalageControls(locale) {
  const t = words(locale).decalage;
  return { type: 'range', label: t.label, min: 0, max: PMAX, step: PSTEP, default: V_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, late('personne', v), late('lot', v), late('changement', v)) };
}
