// Bespoke animated figures for the 2027 post "Automatisation entreprise en Algérie" (which tasks to automate first, and
// how it is built). A map of six tasks over a ranked list, a five-station line a customer order travels along, and three
// bars of minute blocks under a ruler.
//  coverArt():  the cover; one figure typed once at the first node of a chain, then carried to three more documents.
//  taches():    reader-driven toggles (data-t-*): which of six repetitive tasks exist in the company. Each task sits on a
//               map (hours per week across, clarity of the rule upwards) and in a list ranked by score() = hours x clarity
//               of the rule / cost of a mistake. The best ranked task among the ticked ones is circled = firstOf().
//  chemins():   reader-driven choice (data-choice): one customer order handled by hand, by a rule, or by AI with a human
//               approval. Five stations (reading, check, approval, writing, log) show who acts at each = ACTOR, and how
//               many times the order is retyped = TYPED.
//  seuil():     reader-driven range (data-v, 0 to 60, step 4): how many times a week the task happens. Three bars compare
//               minutes per week = mins(k, v) = fixed minutes + minutes each time; the shortest is marked = best(v).
// Every number is a constructed example. Coordinates are logical and mirrored for Arabic; icons and check marks are drawn
// around the mirrored point, never flipped. Animation is CSS only. A state only switches when the SVG sits inside the page
// wrapper ("div > svg"): on its own (the JPG) every group keeps the opacity written on it. No text is smaller than 28 px.
import { C, ctx, text, rect, circle, open, dots, wrap, esc } from '../../../lib/visuals/index.mjs';
import { DRAWN, CONTROLS } from './automatisation-strings.mjs';

export const STRINGS = DRAWN;

const DEEP = '#07100F';
const SLAB = '#0E1A19';
const RIM = '#33504C';
const FOG = '#9FB8B3';
const INK = '#06110F';
const MINT = '#4FE3B1';
const SUN = '#FFC857';
const VIOLET = '#B9A4FF';
const CORAL = '#FF7A66';
const FACE = { sans: "var(--font-ibm-plex-arabic), 'Segoe UI', Arial, sans-serif", mono: "var(--font-jetbrains-mono), Consolas, 'Courier New', monospace" };

const iso = (x) => '⁦' + x + '⁩';
const r1 = (n) => Number(n).toFixed(1);
const fig = (c, n) => (c.rtl ? iso(n) : String(n));
// words in the reading language (Arabic never uses the mono face: it would lose its joins)
const say = (c, x, y, str, o = {}) => text(c, x, y, str, c.rtl ? { ...o, font: o.font === 'mono' ? 'sans' : o.font, letter: 0 } : o);
// text that keeps its own direction whatever the reading language (a file type, a multiplier), centred on x
const fixed = (c, x, y, str, dir, o = {}) => `<text x="${r1(c.X(x))}" y="${r1(y)}" style="font-family:${FACE[o.font || 'sans']};font-size:${o.size || 28}px;font-weight:${o.weight || 400}" fill="${o.fill || C.fg}" text-anchor="middle" direction="${dir}">${esc(str)}</text>`;
const bar = (c, x1, y1, x2, y2, col, w = 2, extra = '') => `<line x1="${r1(c.X(x1))}" y1="${r1(y1)}" x2="${r1(c.X(x2))}" y2="${r1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
const hoop = (c, x, y, r, col, w, dash = '') => `<circle cx="${r1(c.X(x))}" cy="${r1(y)}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const check = (c, x, y, k, col, w) => { const X = c.X(x); return `<path d="M ${r1(X - 11 * k)} ${r1(y + k)} L ${r1(X - 3 * k)} ${r1(y + 9 * k)} L ${r1(X + 12 * k)} ${r1(y - 8 * k)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
// who acts at a station: a person, a rule (a cog), the AI (a four-point spark), or nothing at all (a bare dash)
const ICON = {
  person: (X, y, col) => `<circle cx="${r1(X)}" cy="${r1(y - 10)}" r="9" fill="none" stroke="${col}" stroke-width="4"/><path d="M ${r1(X - 18)} ${r1(y + 20)} Q ${r1(X)} ${r1(y - 8)} ${r1(X + 18)} ${r1(y + 20)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`,
  rule: (X, y, col) => `<circle cx="${r1(X)}" cy="${r1(y)}" r="10" fill="none" stroke="${col}" stroke-width="4"/>${Array.from({ length: 8 }, (_, q) => { const a = (q * Math.PI) / 4; return `<line x1="${r1(X + 15 * Math.cos(a))}" y1="${r1(y + 15 * Math.sin(a))}" x2="${r1(X + 23 * Math.cos(a))}" y2="${r1(y + 23 * Math.sin(a))}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; }).join('')}`,
  ai: (X, y, col) => `<path d="M ${r1(X)} ${r1(y - 24)} Q ${r1(X)} ${r1(y)} ${r1(X + 24)} ${r1(y)} Q ${r1(X)} ${r1(y)} ${r1(X)} ${r1(y + 24)} Q ${r1(X)} ${r1(y)} ${r1(X - 24)} ${r1(y)} Q ${r1(X)} ${r1(y)} ${r1(X)} ${r1(y - 24)} Z" fill="${col}"/>`,
  none: (X, y, col) => `<line x1="${r1(X - 14)}" y1="${r1(y)}" x2="${r1(X + 14)}" y2="${r1(y)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`,
};
// words placed on at most `max` lines of an estimated width; French keeps its space before ? ! : ; with the word.
// A text that needs more lines than allowed is reported to globalThis.__auOver (used by the check script only).
const put = (c, x, y, str, width, size, max, gap, o = {}) => {
  const per = Math.floor(width / (size * (c.rtl ? 0.45 : 0.49)));
  const rows = wrap(String(str).replace(/ ([:;?!»])/g, '¤$1').replace(/« /g, '«¤'), per).map((l) => l.replace(/¤/g, ' '));
  if (rows.length > max && globalThis.__auOver) globalThis.__auOver.push(`${rows.length}>${max} | ${str}`);
  return rows.slice(0, max).map((l, k) => say(c, x, y + k * gap, l, { size, ...o })).join('');
};
const top = (c, t, H) => open(H, t.title, t.alt) + say(c, 80, 74, t.title, { size: t.ts || 44, font: 'serif', fill: C.fg }) + put(c, 80, 124, t.header, 1040, 30, 1, 0, { fill: MINT });
const foot = (c, t, y) => put(c, 80, y, t.line1, 1040, 32, 1, 0, { fill: C.fg }) + put(c, 80, y + 46, t.note, 1040, 29, 1, 0, { fill: C.fg55 });
const calm = (P) => `@media (prefers-reduced-motion: reduce){svg .${P}-mv{animation:none !important}svg .${P}-f{transition:none !important}}`;

// ── cover ─────────────────────────────────────────────────────────────────
export function coverArt(t, rtl) {
  const c = ctx(rtl); const P = 'auv'; const H = 670;
  let s = open(H, t.title.join(' '), t.subtitle.join(' ')) + dots(H);
  s += say(c, 80, 92, t.eyebrow, { size: 28, fill: MINT }) + say(c, 1120, 92, 'symloop.com', { size: 28, fill: C.fg55, anchor: 'end' });
  t.title.forEach((l, i) => { s += say(c, 80, 170 + i * 70, l, { size: t.titleSize, font: 'serif', fill: C.fg }); });
  t.subtitle.forEach((l, i) => { s += say(c, 80, 294 + i * 40, l, { size: 30, fill: C.fg70 }); });
  const css = `@keyframes ${P}-flow{to{stroke-dashoffset:-48}}@keyframes ${P}-pop{0%,100%{opacity:.18}12%,64%{opacity:1}}`;
  const NX = [200, 467, 733, 1000]; const NY = 494;
  // one figure, typed once, travels along the chain
  s += bar(c, NX[0], NY, NX[3], NY, RIM, 3) + bar(c, NX[0], NY, NX[3], NY, MINT, 5, ` stroke-dasharray="12 12" class="${P}-mv" style="animation:${P}-flow 1.6s linear infinite"`);
  NX.forEach((x, i) => {
    s += circle(c, x, NY, 42, { fill: SLAB, stroke: i ? RIM : SUN, sw: i ? 3 : 5 });
    if (i === 0) {
      // a key of the keyboard: the only place where the figure is typed
      s += rect(c, x - 19, NY - 19, 38, 38, { fill: 'none', stroke: SUN, sw: 4, r: 8 }) + bar(c, x - 8, NY + 6, x + 8, NY + 6, SUN, 4);
      s += say(c, x, NY - 64, t.once, { size: 28, fill: SUN, anchor: 'middle' });
    } else {
      s += `<g class="${P}-mv" style="animation:${P}-pop 4.8s ease-in-out ${(i * 1.1).toFixed(1)}s infinite">${hoop(c, x, NY, 42, MINT, 5)}${check(c, x, NY, 1.25, MINT, 6)}</g>`;
    }
    s += say(c, x, NY + 86, t.nodes[i], { size: 28, fill: C.fg, anchor: 'middle' });
  });
  s += say(c, 1120, 650, t.here, { size: 30, fill: MINT, anchor: 'end' });
  return s + `<style>${css}${calm(P)}</style></svg>`;
}

// ── 1. six repetitive tasks: which one to automate first ──────────────────
// in ranking order: the first ticked task of this list is the one to automate first
export const TASKS = ['saisie', 'rapport', 'relances', 'tri', 'validation', 'remise'];
// constructed: hours per week, clarity of the rule (1 fuzzy to 3 clear), cost of a mistake (1 small to 3 large)
export const FACTS = { saisie: { h: 10, r: 3, e: 2 }, rapport: { h: 4, r: 3, e: 1 }, relances: { h: 2, r: 3, e: 1 }, tri: { h: 5, r: 1, e: 1 }, validation: { h: 3, r: 2, e: 2 }, remise: { h: 1, r: 1, e: 3 } };
export const score = (k) => Math.round((FACTS[k].h * FACTS[k].r * 10) / FACTS[k].e) / 10;
export const T_ON = TASKS;
export const firstOf = (st) => TASKS.findIndex((k) => st[k]);
const KCOL = { saisie: MINT, rapport: MINT, relances: MINT, tri: VIOLET, validation: SUN, remise: CORAL };

export function taches(t, rtl, on0 = T_ON) {
  const c = ctx(rtl); const P = 'aut'; const css = []; const H = 1640;
  const has = (k) => on0.includes(k);
  const f0 = firstOf(Object.fromEntries(TASKS.map((k) => [k, has(k)])));
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}div>svg .${P}-sh{opacity:1}@keyframes ${P}-halo{0%,100%{transform:scale(1);opacity:.95}50%{transform:scale(1.2);opacity:.35}}@keyframes ${P}-glow{0%,100%{opacity:.5}50%{opacity:1}}`);
  TASKS.forEach((k) => css.push(`div[data-t-${k}]>svg .${P}-on-${k}{opacity:1}div[data-t-${k}]>svg .${P}-off-${k}{opacity:0}`));
  // a task is the first one when it is ticked and no better ranked task is
  const noneBefore = (i) => TASKS.slice(0, i).map((k) => `:not([data-t-${k}])`).join('');
  TASKS.forEach((k, i) => css.push(`div${noneBefore(i)}[data-t-${k}]>svg .${P}-first-${i}{opacity:1}`));
  css.push(`div${noneBefore(TASKS.length)}>svg .${P}-first-none{opacity:1}`);
  const on = (k, inner) => `<g class="${P}-f ${P}-hid ${P}-on-${k}" data-task="${k}" data-exists="1" opacity="${has(k) ? 1 : 0}">${inner}</g>`;
  const off = (k, inner) => `<g class="${P}-f ${P}-sh ${P}-off-${k}" data-task="${k}" data-exists="0" opacity="${has(k) ? 0 : 1}">${inner}</g>`;
  const first = (i, inner, extra = '') => `<g class="${P}-f ${P}-hid ${P}-first-${i}"${extra} opacity="${f0 === i ? 1 : 0}">${inner}</g>`;
  TASKS.forEach((k, i) => { s += first(i, put(c, 80, 178, t.lead[i], 1040, 28, 1, 0, { fill: KCOL[k] }), ` data-automate-first="${k}" data-score="${score(k)}"`); });
  s += `<g class="${P}-f ${P}-hid ${P}-first-none" data-automate-first="nothing" opacity="${f0 === -1 ? 1 : 0}">${put(c, 80, 178, t.leadNone, 1040, 28, 1, 0, { fill: FOG })}</g>`;
  // the map: hours per week across, clarity of the rule upwards
  const MX = (h) => 350 + h * 70; const MY = { 3: 340, 2: 480, 1: 620 };
  s += rect(c, 80, 214, 1040, 546, { fill: SLAB, stroke: RIM, sw: 2, r: 22 }) + say(c, 1096, 262, t.zone, { size: 28, fill: MINT, anchor: 'end' });
  [3, 2, 1].forEach((r, q) => { s += bar(c, 330, MY[r], 1096, MY[r], RIM, 2, ' stroke-dasharray="3 9"') + say(c, 104, MY[r] + 10, t.yLabels[q], { size: 28, fill: FOG }); });
  s += bar(c, 330, 690, 1096, 690, FOG, 2) + say(c, 104, 734, t.xLabel, { size: 28, fill: FOG });
  [5, 10].forEach((h) => { s += bar(c, MX(h), 682, MX(h), 698, FOG, 3) + say(c, MX(h), 734, fig(c, h), { size: 28, fill: FOG, anchor: 'middle' }); });
  TASKS.forEach((k, i) => {
    const x = MX(FACTS[k].h); const y = MY[FACTS[k].r]; const col = KCOL[k];
    s += first(i, `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-halo 1.8s ease-in-out infinite">${hoop(c, x, y, 44, col, 5)}</g>`);
    s += off(k, circle(c, x, y, 28, { fill: DEEP, stroke: RIM, sw: 3 }) + fixed(c, x, y + 10, String(i + 1), 'ltr', { size: 30, weight: 500, fill: RIM }));
    s += on(k, circle(c, x, y, 28, { fill: col, stroke: INK, sw: 3 }) + fixed(c, x, y + 11, String(i + 1), 'ltr', { size: 30, weight: 700, fill: INK }));
  });
  // the six tasks, ranked by score
  s += say(c, 80, 806, t.listLabel, { size: 28, fill: FOG }) + say(c, 1120, 806, t.scoreLabel, { size: 28, fill: FOG, anchor: 'end' });
  TASKS.forEach((k, i) => {
    const y0 = 836 + i * 100; const col = KCOL[k]; const f = FACTS[k];
    const line2 = `${t.facts(f.h, f.r, f.e)} · ${t.how[i]}`;
    const body = (lit) => (lit ? circle(c, 116, y0 + 52, 24, { fill: col, stroke: INK, sw: 2 }) : circle(c, 116, y0 + 52, 24, { fill: DEEP, stroke: RIM, sw: 3 }))
      + fixed(c, 116, y0 + 63, String(i + 1), 'ltr', { size: 30, weight: 700, fill: lit ? INK : RIM })
      + put(c, 160, y0 + 42, t.tasks[i], 810, 30, 1, 0, { fill: lit ? C.fg : 'rgba(255,255,255,.3)', weight: 500 })
      + put(c, 160, y0 + 82, line2, 810, 28, 1, 0, { fill: lit ? FOG : 'rgba(255,255,255,.22)' })
      + say(c, 1100, y0 + 66, t.num(score(k)), { size: 56, font: 'serif', fill: lit ? col : 'rgba(255,255,255,.22)', anchor: 'end' });
    s += bar(c, 80, y0, 1120, y0, 'rgba(255,255,255,.1)', 2);
    s += first(i, `<g class="${P}-mv" style="animation:${P}-glow 2.4s ease-in-out infinite">${rect(c, 84, y0 + 8, 1032, 86, { fill: 'rgba(255,255,255,.04)', stroke: col, sw: 3, r: 14 })}</g>`);
    s += on(k, `<g data-hours-per-week="${f.h}" data-rule-clarity="${f.r}" data-mistake-cost="${f.e}" data-score="${score(k)}">${body(true)}</g>`) + off(k, body(false));
  });
  s += bar(c, 80, 1436, 1120, 1436, 'rgba(255,255,255,.1)', 2) + put(c, 80, 1486, t.rule, 1040, 28, 1, 0, { fill: FOG });
  s += foot(c, t, 1554);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 2. one order, three ways of handling it ───────────────────────────────
export const MODES = ['main', 'regle', 'ia'];
const M_DEF = 'main';
export const STEPS = ['lecture', 'controle', 'approbation', 'ecriture', 'journal'];
// constructed: who acts at each of the five stations
export const ACTOR = { main: ['person', 'none', 'person', 'person', 'none'], regle: ['rule', 'rule', 'person', 'rule', 'rule'], ia: ['ai', 'rule', 'person', 'rule', 'rule'] };
// constructed: how many times somebody in the company retypes the order
export const TYPED = { main: 3, regle: 0, ia: 0 };
const MCOL = { main: CORAL, regle: MINT, ia: VIOLET };
const ACOL = { person: SUN, rule: MINT, ai: VIOLET, none: CORAL };

export function chemins(t, rtl, m0 = M_DEF) {
  const c = ctx(rtl); const P = 'auc'; const css = []; const H = 1296;
  let s = top(c, t, H);
  css.push(`.${P}-f{transition:opacity .35s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-flow{to{stroke-dashoffset:-48}}@keyframes ${P}-glow{0%,100%{opacity:.4}50%{opacity:1}}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.16)}}`);
  MODES.forEach((m) => css.push(`div[data-choice="${m}"]>svg .${P}-m-${m}{opacity:1}`));
  const when = (ms, inner, extra = '') => (ms.length ? `<g class="${P}-f ${P}-hid ${ms.map((m) => `${P}-m-${m}`).join(' ')}"${extra} opacity="${ms.includes(m0) ? 1 : 0}">${inner}</g>` : '');
  const each = (fn) => MODES.forEach((m, i) => { s += when([m], fn(m, i)); });
  MODES.forEach((m, i) => { s += when([m], put(c, 80, 178, t.sent[i], 1040, 28, 1, 0, { fill: MCOL[m] }), ` data-order-handled="${m}" data-retypings="${TYPED[m]}"`); });
  // what arrives: a free document, or a form with one box per field
  s += rect(c, 80, 214, 300, 190, { fill: SLAB, stroke: RIM, sw: 2, r: 18 }) + rect(c, 108, 232, 156, 154, { fill: DEEP, stroke: FOG, sw: 2, r: 8 });
  const free = [[92, 252], [120, 276], [70, 300], [106, 324], [58, 348]].map(([w, y]) => rect(c, 126, y, w, 10, { fill: RIM, stroke: 'none', r: 5 })).join('');
  s += when(['main', 'ia'], free + fixed(c, 322, 320, 'PDF', 'ltr', { font: 'mono', size: 30, weight: 500, fill: FOG }));
  s += when(['ia'], [252, 276, 324].map((y, q) => `<g class="${P}-mv" style="animation:${P}-glow 2.2s ease-in-out ${(q * 0.5).toFixed(1)}s infinite">${rect(c, 118, y - 8, 136, 26, { fill: 'none', stroke: VIOLET, sw: 3, r: 5, dash: '6 5' })}</g>`).join('') + `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 2s ease-in-out infinite">${ICON.ai(c.X(322), 262, VIOLET)}</g>`);
  s += when(['regle'], [250, 284, 318, 352].map((y) => rect(c, 124, y, 38, 10, { fill: RIM, stroke: 'none', r: 5 }) + rect(c, 172, y - 8, 78, 26, { fill: 'none', stroke: MINT, sw: 3, r: 5 })).join('') + ICON.rule(c.X(322), 300, MINT));
  s += say(c, 420, 252, t.docLabel, { size: 28, fill: C.fg, weight: 500 });
  each((m, i) => put(c, 420, 298, t.doc[i], 700, 28, 3, 38, { fill: FOG }));
  // the line the order travels along, and who acts at each station
  const CX = [176, 388, 600, 812, 1024]; const CY = 506;
  s += bar(c, CX[0], CY, CX[4], CY, RIM, 3, ' stroke-dasharray="3 9"');
  each((m) => bar(c, CX[0], CY, CX[4], CY, MCOL[m], 5, ` stroke-dasharray="12 12" class="${P}-mv" style="animation:${P}-flow ${m === 'main' ? '3.2' : '1.4'}s linear infinite"`));
  STEPS.forEach((st, j) => {
    s += circle(c, CX[j], CY, 46, { fill: DEEP, stroke: RIM, sw: 3 }) + `<g data-step="${st}">${say(c, CX[j], CY + 90, t.steps[j], { size: 28, fill: C.fg, weight: 500, anchor: 'middle' })}</g>`;
    Object.keys(ACOL).forEach((a) => {
      const ms = MODES.filter((m) => ACTOR[m][j] === a);
      s += when(ms, hoop(c, CX[j], CY, 46, ACOL[a], 5, a === 'none' ? '8 7' : '') + ICON[a](c.X(CX[j]), CY, ACOL[a]) + say(c, CX[j], CY + 128, t.actor[a], { size: 28, fill: ACOL[a], anchor: 'middle' }), ` data-step="${st}" data-done-by="${a}"`);
    });
  });
  // by hand, the order is typed three times
  s += when(['main'], `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 1.6s ease-in-out infinite">${circle(c, CX[3] + 44, CY - 44, 25, { fill: CORAL, stroke: INK, sw: 3 })}${fixed(c, CX[3] + 44, CY - 34, t.times, 'ltr', { size: 28, weight: 700, fill: INK })}</g>`);
  // five lines, one per station
  each((m, i) => STEPS.map((st, j) => put(c, 80, 706 + j * 56, `${fig(c, j + 1)} · ${t.detail[i][j]}`, 1040, 28, 1, 0, { fill: ACTOR[m][j] === 'none' ? CORAL : C.fg70 })).join(''));
  // two results
  s += bar(c, 80, 958, 1120, 958, 'rgba(255,255,255,.1)', 2);
  t.kpi.forEach((l, q) => { s += put(c, [80, 600][q], 1100, l, 480, 28, 2, 36, { fill: C.fg70 }); });
  each((m, i) => say(c, 80, 1052, fig(c, TYPED[m]), { size: 84, font: 'serif', fill: MCOL[m] }) + say(c, 600, 1050, t.left[i], { size: 64, font: 'serif', fill: MCOL[m] }));
  s += foot(c, t, 1210);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── 3. how many times a week: by hand, a simple rule, a link between programs ──
export const VMAX = 60;
export const VSTEP = 4;
const V_DEF = 20;
export const WAYS = ['main', 'regle', 'liaison'];
// constructed: fixed minutes per week to look after it, and minutes spent each time the task happens
export const FIXED = { main: 0, regle: 30, liaison: 100 };
export const EACH = { main: 6, regle: 2, liaison: 0.5 };
export const mins = (k, v) => (v === 0 ? 0 : FIXED[k] + EACH[k] * v);
// index of the way that takes the least time; -1 when the task never happens
export const best = (v) => (v === 0 ? -1 : WAYS.reduce((b, k, i) => (mins(k, v) < mins(WAYS[b], v) ? i : b), 0));
const LEVELS = Array.from({ length: VMAX / VSTEP + 1 }, (_, q) => q * VSTEP);
const WCOL = { main: CORAL, regle: SUN, liaison: MINT };
const NB = 36; // blocks in a bar: one block is ten minutes

export function seuil(t, rtl, v0 = V_DEF) {
  const c = ctx(rtl); const P = 'aus'; const H = 1180;
  const css = [`.${P}-f{transition:opacity .3s ease}div>svg .${P}-hid{opacity:0}@keyframes ${P}-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}@keyframes ${P}-rise{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`];
  // a group shown for the listed levels only; equal lists share one class
  const names = new Map();
  const at = (vs, inner, extra = '') => {
    if (!vs.length) return '';
    const key = vs.join('-');
    if (!names.has(key)) { names.set(key, `${P}-q${names.size}`); css.push(`${vs.map((v) => `div[data-v="${v}"]>svg .${names.get(key)}`).join(',')}{opacity:1}`); }
    return `<g class="${P}-f ${P}-hid ${names.get(key)}"${extra} opacity="${vs.includes(v0) ? 1 : 0}">${inner}</g>`;
  };
  const colOf = (v) => (best(v) < 0 ? FOG : WCOL[WAYS[best(v)]]);
  let s = top(c, t, H);
  LEVELS.forEach((v) => { s += at([v], put(c, 80, 178, t.line(v, best(v)), 1040, 28, 1, 0, { fill: colOf(v) }), ` data-times-per-week="${v}" ${WAYS.map((k) => `data-minutes-${k}="${mins(k, v)}"`).join(' ')} data-least-time="${best(v) < 0 ? 'nothing' : WAYS[best(v)]}"`); });
  // the ruler: three zones, and the cursor of the reader
  const sx = (v) => 80 + (v * 1040) / VMAX;
  [[0, 6, 'main'], [6, 46, 'regle'], [46, 60, 'liaison']].forEach(([a, b, k]) => { s += rect(c, sx(a) + 3, 222, sx(b) - sx(a) - 6, 16, { fill: WCOL[k], stroke: 'none', r: 8 }); });
  LEVELS.forEach((v) => { s += at([v], `<g class="${P}-mv" style="transform-box:fill-box;transform-origin:center;animation:${P}-beat 1.8s ease-in-out infinite">${circle(c, sx(v), 230, 17, { fill: C.fg, stroke: INK, sw: 5 })}</g>`); });
  [0, 20, 40, 60].forEach((v) => { s += say(c, sx(v), 284, fig(c, v), { size: 28, fill: FOG, anchor: v === 0 ? 'start' : v === VMAX ? 'end' : 'middle' }); });
  s += say(c, 80, 330, t.zones[0], { size: 28, fill: CORAL }) + say(c, sx(26), 330, t.zones[1], { size: 28, fill: SUN, anchor: 'middle' }) + say(c, 1120, 330, t.zones[2], { size: 28, fill: MINT, anchor: 'end' });
  // three bars of ten-minute blocks
  const slot = (j) => 80 + j * 28.9;
  WAYS.forEach((k, q) => {
    const y0 = 380 + q * 190; const col = WCOL[k]; const nf = Math.ceil(FIXED[k] / 10);
    s += bar(c, 80, y0 - 16, 1120, y0 - 16, 'rgba(255,255,255,.1)', 2);
    s += `<g data-way="${k}" data-fixed-minutes-per-week="${FIXED[k]}" data-minutes-each-time="${EACH[k]}">${put(c, 80, y0 + 34, t.ways[q][0], 700, 30, 1, 0, { fill: C.fg, weight: 500 })}${put(c, 80, y0 + 78, t.ways[q][1], 1040, 28, 1, 0, { fill: FOG })}</g>`;
    // the bar where this way takes the least time is marked on the side
    s += at(LEVELS.filter((v) => best(v) === q), rect(c, 54, y0, 10, 142, { fill: col, stroke: 'none', r: 5 }));
    const byKey = new Map();
    LEVELS.forEach((v) => { const key = `${mins(k, v)}|${best(v) === q ? 1 : 0}`; byKey.set(key, [...(byKey.get(key) || []), v]); });
    byKey.forEach((vs, key) => { const [n, win] = key.split('|'); s += at(vs, say(c, 1120, y0 + 40, t.mins(Number(n)), { size: 52, font: 'serif', fill: win === '1' ? col : FOG, anchor: 'end' })); });
    for (let j = 0; j < NB; j += 1) {
      s += rect(c, slot(j), y0 + 100, 22, 40, { fill: 'none', stroke: 'rgba(255,255,255,.1)', sw: 2, r: 5 });
      const vs = LEVELS.filter((v) => Math.ceil(mins(k, v) / 10) > j);
      const blockSvg = j < nf ? rect(c, slot(j), y0 + 100, 22, 40, { fill: 'none', stroke: col, sw: 3, r: 5 }) : rect(c, slot(j), y0 + 100, 22, 40, { fill: col, stroke: col, sw: 2, r: 5 });
      s += at(vs, j < nf ? blockSvg : `<g class="${P}-mv" style="animation:${P}-rise 2.8s ease-in-out ${(j * 0.09).toFixed(2)}s infinite">${blockSvg}</g>`);
    }
  });
  s += bar(c, 80, 934, 1120, 934, 'rgba(255,255,255,.1)', 2) + put(c, 80, 982, t.rule, 1040, 28, 2, 38, { fill: FOG });
  s += foot(c, t, 1092);
  return s + `<style>${css.join('')}${calm(P)}</style></svg>`;
}

// ── reader controls (rendered by Visual.jsx above each figure) ────────────
const words = (l) => CONTROLS[l] || CONTROLS.fr;
export function tachesControls(locale) {
  const w = words(locale); const t = w.taches;
  return { type: 'toggles', label: t.label, options: TASKS.map((value, i) => ({ value, label: t.options[i], on: T_ON.includes(value) })),
    readout: (st) => {
      const ticked = TASKS.filter((k) => st[k]);
      if (!ticked.length) return t.none;
      const i = firstOf(st);
      if (TASKS[i] === 'remise') return t.onlyHuman;
      const next = ticked.find((k, q) => q > 0 && k !== 'remise');
      return t.say(ticked.length, t.names[i], w.num(score(TASKS[i])), t.why[i], next ? t.names[TASKS.indexOf(next)] : null, !!st.remise);
    } };
}
export function cheminsControls(locale) {
  const t = words(locale).chemins;
  return { type: 'choice', label: t.label, default: M_DEF, options: MODES.map((value, i) => ({ value, label: t.options[i] })), readout: (m) => t.say[MODES.indexOf(m)] };
}
export function seuilControls(locale) {
  const t = words(locale).seuil;
  return { type: 'range', label: t.label, min: 0, max: VMAX, step: VSTEP, default: V_DEF, format: (v) => t.format(v), readout: (v) => t.say(v, mins('main', v), mins('regle', v), mins('liaison', v), best(v) < 0 ? '' : t.ways[best(v)]) };
}
