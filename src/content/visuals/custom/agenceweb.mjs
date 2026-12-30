// Bespoke animated figures for the 2027 "agence de développement web en Algérie" page.
//  devis():     two quotes for the same website, drawn as two paper sheets with a folded corner.
//               Six lines on each (written scope, mock-up before the quote, code in your repository,
//               accounts in your name, speed budget, after launch). A scan line sweeps down both
//               sheets; each line lights up as written (filled accent mark), vague (dashed mark) or
//               absent (crossed, dimmed). Quote A: 0 written, 3 vague, 3 absent. Quote B: 5 written,
//               1 vague (maintenance). No amounts are shown.
//  propriete(): an ownership map of five accounts (domain, hosting, code repository, analytics,
//               admin access). Each account starts as a solid token in the hatched "agency" zone and
//               slides across to the tinted "in your name" zone; behind it, a dashed chip stays on the
//               agency side to say what the agency keeps (an invitation, a named account).
//  mois():      the first month after signing as a strip of 28 day cells; a tint fills it and a marker
//               runs from day 1 to day 28; five days are pinned (signature, mock-up, demo 1,
//               measurement, demo 2), the two demo days filled. Four week cards appear as the marker
//               reaches them: what you receive, what you check.
// Everything is drawn in logical coordinates and mirrors in RTL. CSS-only animation; base attributes
// are the finished state for the JPG.
import { C, ctx, text, rect, open, heading, wrap } from '../../../lib/visuals/index.mjs';

const LOOP = 14;
const TINT = 'rgba(242,181,68,0.07)';
const DARK = '#0b0b0b';
const I = (x) => '⁦' + x + '⁩';
function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${Math.max(0, at - 0.5).toFixed(1)}%{opacity:0}${at.toFixed(1)}%,100%{opacity:1}}`); return `${P}-${id} ${LOOP}s linear infinite`; }
function slideX(css, P, id, at, dur, dx, ease = 'ease-in-out') { css.push(`@keyframes ${P}-${id}{0%,${at.toFixed(1)}%{transform:translateX(${dx}px)}${(at + dur).toFixed(1)}%,100%{transform:translateX(0px)}}`); return `animation:${P}-${id} ${LOOP}s ${ease} infinite`; }
function growX(css, P, id, at, dur, rtl) { css.push(`@keyframes ${P}-${id}{0%,${at.toFixed(1)}%{transform:scaleX(0)}${(at + dur).toFixed(1)}%,100%{transform:scaleX(1)}}`); return `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-${id} ${LOOP}s linear infinite`; }
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}}`;
const seg = (c, x1, y1, x2, y2, color, dash, sw = 1) => `<line x1="${c.X(x1)}" y1="${y1}" x2="${c.X(x2)}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const poly = (c, pts) => pts.map(([px, py]) => `${c.X(px)} ${py}`).join(' L ');

// a sheet of paper with its top outer corner folded
function sheet(c, x, y, w, h) {
  const f = 24;
  return `<path d="M ${poly(c, [[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]])} Z" fill="${DARK}" stroke="${C.line2}" stroke-width="1"/>`
    + `<path d="M ${poly(c, [[x + w - f, y], [x + w - f, y + f], [x + w, y + f]])} Z" fill="rgba(255,255,255,0.10)" stroke="${C.line2}" stroke-width="1"/>`;
}

// written / vague / absent mark (the tick is drawn unmirrored so it reads the same in RTL)
function mark(c, x, y, s) {
  const X = c.X(x);
  if (s === 'ok') return `<circle cx="${X}" cy="${y}" r="8" fill="${C.accent}"/><path d="M ${X - 3.8} ${y} L ${X - 1} ${y + 3} L ${X + 4} ${y - 3.2}" fill="none" stroke="${DARK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (s === 'flou') return `<circle cx="${X}" cy="${y}" r="8" fill="none" stroke="${C.accent}" stroke-width="1.4" stroke-dasharray="2.5 2.5"/><line x1="${X - 3.5}" y1="${y}" x2="${X + 3.5}" y2="${y}" stroke="${C.accent}" stroke-width="1.4"/>`;
  return `<circle cx="${X}" cy="${y}" r="8" fill="none" stroke="${C.fg35}" stroke-width="1.2"/><path d="M ${X - 3} ${y - 3} L ${X + 3} ${y + 3} M ${X + 3} ${y - 3} L ${X - 3} ${y + 3}" stroke="${C.fg35}" stroke-width="1.2"/>`;
}

export function devis(t, rtl) {
  const c = ctx(rtl); const P = 'awd'; const css = []; const H = 730;
  const SY = 122; const SH = 510; const SW = 410; const RH = 60; const R0 = SY + 84;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += text(c, 80, 98, t.header, { size: 10, font: 'mono', fill: C.accent });
  const doc = (x, d, rows, score, hot, id, at0) => {
    let out = `<g style="animation:${show(css, P, `${id}p`, at0)}">` + sheet(c, x, SY, SW, SH) + '</g>';
    // marks and highlights first, so the text sits on top of the tint
    rows.forEach((r, i) => {
      const ry = R0 + i * RH; const at = 15 + i * 9;
      out += `<g style="animation:${show(css, P, `${id}m${i}`, at)}">`
        + (r.s === 'ok' ? rect(c, x + 14, ry + 1, SW - 28, RH - 6, { stroke: 'none', fill: TINT }) : '')
        + mark(c, x + 32, ry + 24, r.s)
        + text(c, x + SW - 24, ry + 17, t.tags[r.s], { size: 9, font: 'mono', fill: r.s === 'absent' ? C.fg35 : C.accent, anchor: 'end', letter: c.rtl ? 0 : 1, upper: true, weight: 500 }) + '</g>';
    });
    out += `<g style="animation:${show(css, P, `${id}t`, at0 + 1)}">`
      + text(c, x + 24, SY + 38, d.name, { size: 21, font: 'serif', fill: C.fg })
      + text(c, x + 24, SY + 58, d.sub, { size: 9.5, font: 'mono', fill: C.fg55 })
      + seg(c, x + 24, SY + 72, x + SW - 24, SY + 72, C.line2);
    rows.forEach((r, i) => {
      const ry = R0 + i * RH; const dim = r.s === 'absent';
      out += text(c, x + 52, ry + 17, t.labels[i], { size: 9, font: 'mono', fill: C.fg55, letter: c.rtl ? 0 : 1, upper: true });
      wrap(r.q, 62).slice(0, 2).forEach((l, k) => { out += text(c, x + 52, ry + 35 + k * 15, l, { size: 12, fill: dim ? C.fg35 : C.fg70 }); });
      if (i < rows.length - 1) out += seg(c, x + 24, ry + RH - 3, x + SW - 24, ry + RH - 3, C.line);
    });
    out += '</g>';
    const fy = SY + SH - 52;
    out += `<g style="animation:${show(css, P, `${id}s`, 68)}">` + seg(c, x + 24, fy, x + SW - 24, fy, C.line2)
      + text(c, x + 24, fy + 31, score, { size: 13.5, font: 'mono', fill: hot ? C.accent : C.fg70, weight: 500 }) + '</g>';
    return out;
  };
  s += doc(80, t.a, t.aRows, t.scoreA, false, 'a', 2);
  s += doc(710, t.b, t.bRows, t.scoreB, true, 'b', 4);
  // "Your quote": the middle column follows the reader's toggles (data-t-<key> on the wrapper div that
  // Visual.jsx puts around this SVG). Without a wrapper (the JPG), every chip shows the neutral state.
  const MX = 506; const MW = 188; const CX = MX + 8; const CWd = MW - 16;
  let y = `<g style="animation:${show(css, P, 'yh', 6)}">` + rect(c, MX, SY, MW, SH, { stroke: C.accent, dash: '3 4', fill: 'none' })
    + text(c, MX + MW / 2, SY + 38, t.y.head, { size: 17, font: 'serif', fill: C.accent, anchor: 'middle' })
    + text(c, MX + MW / 2, SY + 58, t.y.sub, { size: 9, font: 'mono', fill: C.fg55, anchor: 'middle' }) + '</g>';
  YOURS.forEach((k, i) => {
    const ry = R0 + i * RH + 4; const cy = ry + 22; const tx = CX + 30;
    y += `<g style="animation:${show(css, P, `y${i}`, 15 + i * 9 + 2)}">`
      + `<g class="${P}-unk">` + rect(c, CX, ry, CWd, 44, { stroke: C.line2, fill: 'none' }) + `<circle cx="${c.X(CX + 16)}" cy="${cy}" r="8" fill="none" stroke="${C.fg55}" stroke-width="1.2"/>` + text(c, CX + 16, cy + 4, '?', { size: 11, font: 'mono', fill: C.fg55, anchor: 'middle' })
      + text(c, tx, ry + 18, t.y.short[i], { size: 11, fill: C.fg70 }) + text(c, tx, ry + 34, t.y.unk, { size: 9, font: 'mono', fill: C.fg55 }) + '</g>'
      + `<g class="${P}-have ${P}-have-${k}" opacity="0">` + rect(c, CX, ry, CWd, 44, { stroke: C.fg35, fill: C.fill }) + mark(c, CX + 16, cy, 'ok')
      + text(c, tx, ry + 18, t.y.short[i], { size: 11, fill: C.fg }) + text(c, tx, ry + 34, t.y.have, { size: 9, font: 'mono', fill: C.fg70 }) + '</g>'
      + `<g class="${P}-miss ${P}-miss-${k}" opacity="0"><g class="${P}-pulse">` + rect(c, CX, ry, CWd, 44, { stroke: C.accent, sw: 1.5, fill: 'rgba(242,181,68,0.14)' }) + '</g>' + mark(c, CX + 16, cy, 'flou')
      + text(c, tx, ry + 18, t.y.short[i], { size: 11, fill: C.accent, weight: 500 }) + text(c, tx, ry + 34, t.y.miss, { size: 9, font: 'mono', fill: C.accent }) + '</g>'
      + '</g>';
  });
  s += y;
  const W0 = `div[role="img"] > svg`;
  css.push(`.${P}-have,.${P}-miss,.${P}-unk{transition:opacity .35s ease}${W0} .${P}-unk{opacity:0}${W0} .${P}-miss{opacity:1}`);
  YOURS.forEach((k) => css.push(`div[role="img"][data-t-${k}] > svg .${P}-miss-${k}{opacity:0}div[role="img"][data-t-${k}] > svg .${P}-have-${k}{opacity:1}`));
  css.push(`@keyframes ${P}-pl{0%,100%{opacity:1}50%{opacity:.35}}.${P}-pulse{animation:${P}-pl 2.4s ease-in-out infinite}@media (prefers-reduced-motion: reduce){.${P}-pulse{animation:none !important}.${P}-have,.${P}-miss,.${P}-unk{transition:none}}`);
  // the scan line: invisible in the still image, it sweeps both sheets row by row
  const travel = 6 * RH - 6;
  css.push(`@keyframes ${P}-scan{0%,9%{opacity:0;transform:translateY(0px)}11%{opacity:1;transform:translateY(0px)}65%{opacity:1;transform:translateY(${travel}px)}67%,100%{opacity:0;transform:translateY(${travel}px)}}`);
  s += `<g opacity="0" style="animation:${P}-scan ${LOOP}s linear infinite">` + rect(c, 86, R0, 1028, 6, { stroke: 'none', fill: 'rgba(242,181,68,0.16)' }) + seg(c, 86, R0 + 6, 1114, R0 + 6, C.accent) + '</g>';
  const ly = SY + SH + 30;
  s += text(c, 80, ly, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, ly + 20, t.line2, { size: 12.5, fill: C.fg }) + text(c, 80, ly + 44, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// Toggle keys of "your quote", in row order; Visual.jsx writes data-t-<key> on the wrapper.
export const YOURS = ['perimetre', 'maquette', 'depot', 'comptes', 'vitesse', 'maintenance'];

export function devisControls(t) {
  const k = t.ctrl;
  const sep = k.and === ' و' ? '، ' : ', ';
  return {
    type: 'toggles', label: k.label,
    options: YOURS.map((value, i) => ({ value, label: t.y.short[i], on: false })),
    readout: (state) => {
      const missing = YOURS.map((v, i) => (state && state[v] ? null : k.names[i])).filter(Boolean);
      if (!missing.length) return k.all;
      const list = missing.length === 1 ? missing[0] : missing.slice(0, -1).join(sep) + k.and + missing[missing.length - 1];
      return k.some(6 - missing.length, list);
    },
  };
}

export function propriete(t, rtl) {
  const c = ctx(rtl); const P = 'awp'; const css = []; const H = 700;
  const ZA = 380; const ZAW = 300; const ZB = 760; const ZBW = 360; const ZY = 120; const ZH = 450;
  const TW = 268; const TX = ZB + (ZBW - TW) / 2; const GX = ZA + (ZAW - TW) / 2; const DX = GX - TX;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += text(c, 80, 98, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += `<defs><pattern id="awp-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="rgba(255,255,255,0.07)" stroke-width="3"/></pattern></defs>`;
  s += rect(c, ZA, ZY, ZAW, ZH, { fill: 'url(#awp-hatch)', stroke: C.line2 }) + rect(c, ZB, ZY, ZBW, ZH, { fill: TINT, stroke: C.accent });
  s += text(c, ZA + 16, ZY + 26, t.zoneA, { size: 10, font: 'mono', fill: C.fg55, letter: c.rtl ? 0 : 1.5, upper: true, weight: 500 });
  s += text(c, ZB + 16, ZY + 26, t.zoneB, { size: 10, font: 'mono', fill: C.accent, letter: c.rtl ? 0 : 1.5, upper: true, weight: 500 });
  t.rows.forEach((r, i) => {
    const ry = ZY + 44 + i * 80; const at = 10 + i * 12; const dur = 6;
    s += text(c, 80, ry + 22, r.name, { size: 15, fill: C.fg });
    wrap(r.check, 44).slice(0, 2).forEach((l, k) => { s += text(c, 80, ry + 41 + k * 14, l, { size: 9.5, font: 'mono', fill: C.fg55 }); });
    // what the agency keeps, once the account has left its side
    s += `<g style="animation:${show(css, P, `g${i}`, at + dur)}">` + rect(c, GX, ry + 4, TW, 48, { stroke: C.line2, dash: '4 4', fill: DARK })
      + text(c, GX + 14, ry + 24, t.keeps, { size: 8.5, font: 'mono', fill: C.fg35, letter: c.rtl ? 0 : 1, upper: true }) + text(c, GX + 14, ry + 41, r.agency, { size: 10.5, fill: C.fg70 }) + '</g>';
    // the crossing
    const ay = ry + 28;
    s += `<g style="animation:${show(css, P, `r${i}`, at)}">` + seg(c, ZA + ZAW + 10, ay, ZB - 12, ay, C.accent, '3 3')
      + `<path d="M ${c.X(ZB - 18)} ${ay - 4} L ${c.X(ZB - 11)} ${ay} L ${c.X(ZB - 18)} ${ay + 4}" fill="none" stroke="${C.accent}" stroke-width="1"/></g>`;
    // the account itself
    s += `<g style="${slideX(css, P, `k${i}`, at, dur, rtl ? -DX : DX)}">` + rect(c, TX, ry + 4, TW, 48, { stroke: 'none', fill: C.accent })
      + text(c, TX + 14, ry + 24, r.token[0], { size: 12, fill: DARK, weight: 500 }) + text(c, TX + 14, ry + 41, r.token[1], { size: 9.5, font: 'mono', fill: DARK }) + '</g>';
  });
  const by = ZY + ZH + 16;
  s += `<g style="animation:${show(css, P, 'bn', 74)}">` + rect(c, 80, by, 1040, 40, { stroke: C.line2, fill: C.fill }) + text(c, 96, by + 25, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += text(c, 80, by + 72, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, by + 96, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

export function mois(t, rtl) {
  const c = ctx(rtl); const P = 'awm'; const css = []; const H = 676;
  const X0 = 80; const X1 = 1120; const N = 28; const DW = (X1 - X0) / N; const SY = 138; const SH = 36;
  const RUN = 60; const at0 = 4; const dayAt = (d) => at0 + (d / N) * RUN;
  let s = open(H, t.title, t.alt) + heading(c, t.title);
  s += text(c, 80, 98, t.header, { size: 10, font: 'mono', fill: C.accent });
  s += `<g style="${growX(css, P, 'pr', at0, RUN, rtl)}">` + rect(c, X0, SY, X1 - X0, SH, { stroke: 'none', fill: TINT }) + '</g>';
  for (let d = 1; d <= N; d++) {
    const x = X0 + (d - 1) * DW; const pin = t.pins.find((p) => p.d === d);
    s += rect(c, x + 2, SY + 2, DW - 4, SH - 4, { stroke: pin ? C.accent : C.line, fill: pin && pin.demo ? C.accent : 'none' });
    s += text(c, x + DW / 2, SY + 23, String(d), { size: 9.5, font: 'mono', fill: pin && pin.demo ? DARK : pin ? C.accent : C.fg55, anchor: 'middle', weight: pin ? 500 : 300 });
  }
  for (let w = 0; w < 4; w++) {
    if (w > 0) s += seg(c, X0 + w * 7 * DW, SY - 6, X0 + w * 7 * DW, SY + SH + 8, C.line2);
    s += text(c, X0 + (w * 7 + 3.5) * DW, SY + SH + 22, `${t.week} ${w + 1}`, { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'middle', letter: c.rtl ? 0 : 1, upper: true });
  }
  t.pins.forEach((p, i) => {
    s += `<g style="animation:${show(css, P, `p${i}`, dayAt(p.d))}">` + text(c, X0 + (p.d - 0.5) * DW, SY - 10, p.l, { size: 9.5, font: 'mono', fill: C.accent, anchor: 'middle', weight: 500 }) + '</g>';
  });
  // the running marker, which ends on the last day
  s += `<g style="${slideX(css, P, 'mk', at0, RUN, rtl ? X1 - X0 : X0 - X1, 'linear')}">` + seg(c, X1, SY - 4, X1, SY + SH + 4, C.accent, '', 2) + '</g>';
  const CY = 214; const CH = 300; const CW = (1040 - 48) / 4;
  t.weeks.forEach((w, i) => {
    const x = 80 + i * (CW + 16); const a = i * 7 + 1; const b = i * 7 + 7;
    let g = rect(c, x, CY, CW, CH, { stroke: w.demo ? C.accent : C.line2, fill: w.demo ? TINT : C.fill });
    g += text(c, x + 16, CY + 26, `${t.week} ${i + 1} · ${t.days} ${rtl ? I(`${a}–${b}`) : `${a}–${b}`}`, { size: 9, font: 'mono', fill: w.demo ? C.accent : C.fg55, letter: c.rtl ? 0 : 1, upper: true });
    if (w.demo) g += text(c, x + CW - 16, CY + 26, t.demoTag, { size: 9, font: 'mono', fill: C.accent, anchor: 'end', letter: c.rtl ? 0 : 1, upper: true, weight: 500 });
    wrap(w.title, 26).slice(0, 2).forEach((l, k) => { g += text(c, x + 16, CY + 56 + k * 20, l, { size: 16, fill: C.fg }); });
    g += text(c, x + 16, CY + 100, t.recv, { size: 8.5, font: 'mono', fill: C.fg55, letter: c.rtl ? 0 : 1, upper: true });
    wrap(w.recv, 38).slice(0, 5).forEach((l, k) => { g += text(c, x + 16, CY + 118 + k * 15, l, { size: 11, fill: C.fg70 }); });
    g += text(c, x + 16, CY + 202, t.check, { size: 8.5, font: 'mono', fill: w.demo ? C.accent : C.fg55, letter: c.rtl ? 0 : 1, upper: true });
    wrap(w.check, 38).slice(0, 5).forEach((l, k) => { g += text(c, x + 16, CY + 220 + k * 15, l, { size: 11, fill: C.fg }); });
    s += `<g style="animation:${show(css, P, `w${i}`, dayAt(i * 7) + 1)}">` + g + '</g>';
  });
  const by = CY + CH + 20;
  s += `<g style="animation:${show(css, P, 'bn', 68)}">` + rect(c, 80, by, 1040, 40, { stroke: C.line2, fill: C.fill }) + text(c, 96, by + 25, t.band, { size: 10.5, fill: C.fg }) + '</g>';
  s += text(c, 80, by + 70, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, by + 90, t.line2, { size: 12.5, fill: C.fg }) + text(c, 80, by + 114, t.note, { size: 10, font: 'mono', fill: C.fg55 });
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

export const STRINGS = {
  fr: {
    devis: {
      title: 'Deux devis pour le même site, comparés ligne par ligne',
      alt: 'Deux devis fictifs pour le même site de quatorze pages avec espace client, comparés sur six lignes : périmètre écrit, maquette avant le devis, code dans votre dépôt, comptes à votre nom, budget de vitesse, après le lancement. Devis A, une page : aucune ligne écrite, trois floues (« site complet », « hébergement et domaine inclus » sans dire au nom de qui, « site rapide » sans chiffre) et trois absentes (maquette, code, après-lancement). Devis B, six pages : cinq lignes écrites, dont quatorze pages et trois formulaires en annexe, une maquette de quatre écrans, un dépôt Git au nom du client dès la semaine 1, les comptes au nom du client et un objectif de 2,5 secondes sur un téléphone de milieu de gamme ; une ligne floue, la maintenance. Entre les deux, une colonne « Votre devis » marque chaque ligne comme écrite ou à demander par écrit, selon ce que le lecteur coche. Aucun montant n’est montré.',
      header: 'Exemple type · le même projet, deux devis reçus la même semaine · devis et agences fictifs',
      a: { name: 'Devis A', sub: 'une page · « site complet, design moderne »' },
      b: { name: 'Devis B', sub: 'six pages · périmètre, maquette et planning joints' },
      labels: ['Périmètre écrit', 'Maquette avant le devis', 'Code dans votre dépôt', 'Comptes à votre nom', 'Budget de vitesse', 'Après le lancement'],
      aRows: [
        { s: 'flou', q: '« Site complet, toutes les pages nécessaires »' },
        { s: 'absent', q: 'Rien : le design commence après la signature' },
        { s: 'absent', q: 'Rien sur le code source' },
        { s: 'flou', q: '« Hébergement et domaine inclus » : au nom de qui ?' },
        { s: 'flou', q: '« Site rapide et optimisé », sans chiffre' },
        { s: 'absent', q: 'Rien après la mise en ligne' },
      ],
      bRows: [
        { s: 'ok', q: '14 pages, 3 formulaires, un espace client : annexe 1' },
        { s: 'ok', q: 'Maquette de 4 écrans jointe, validée avant le chiffrage' },
        { s: 'ok', q: 'Dépôt Git au nom de votre société, dès la semaine 1' },
        { s: 'ok', q: 'Domaine, hébergement, mesure d’audience : vos comptes' },
        { s: 'ok', q: 'Contenu principal affiché en moins de 2,5 s sur un téléphone de milieu de gamme' },
        { s: 'flou', q: '« Maintenance à définir après le lancement »' },
      ],
      tags: { ok: 'écrit', flou: 'flou', absent: 'absent' },
      y: { head: 'Votre devis', sub: 'le vôtre, ligne par ligne', short: ['Périmètre', 'Maquette', 'Dépôt de code', 'Comptes', 'Vitesse', 'Après-lancement'], unk: 'à vérifier', have: 'écrit', miss: 'à demander par écrit' },
      ctrl: {
        label: 'Ce que votre devis écrit',
        names: ['le périmètre', 'la maquette', 'le dépôt de code à votre nom', 'les comptes à votre nom', 'le budget de vitesse', 'la maintenance'],
        all: 'Votre devis couvre les 6 points : vérifiez chaque compte avant la mise en ligne, et tenez le rythme des démos.',
        some: (n, list) => `Votre devis couvre ${n} point${n > 1 ? 's' : ''} sur 6 : demandez ${list} par écrit.`,
        and: ' et ',
      },
      scoreA: '0 écrit · 3 flous · 3 absents', scoreB: '5 écrits · 1 flou · 0 absent',
      line1: 'Le devis A ne dit pas ce que vous achetez : son montant ne se compare à rien. Les montants ne sont pas montrés ici.',
      line2: 'Avant de signer B, demandez une ligne écrite pour l’après-lancement : qui corrige, sous quel délai, pendant combien de temps.',
      note: 'Exemple type · devis, agences et lignes fictifs ; 2,5 s : seuil « bon » de Google pour le contenu principal (web.dev).',
    },
    propriete: {
      title: 'Qui détient quoi : cinq comptes, et le nom du titulaire',
      alt: 'Carte de propriété de cinq comptes : nom de domaine, hébergement, dépôt de code, mesure d’audience, accès administrateur. Chaque compte part de la zone de l’agence et passe dans la zone « à votre nom » : titulaire du domaine, compte d’hébergement, propriétaire du dépôt, propriété de mesure d’audience et administrateur sont votre société. Du côté de l’agence ne restent que des accès invités ou des comptes nommés, que vous pouvez retirer.',
      header: 'Exemple type · ce que le contrat doit dire : le titulaire de chaque compte, et qui y est invité',
      zoneA: 'Chez l’agence', zoneB: 'À votre nom', keeps: 'l’agence garde',
      rows: [
        { name: 'Nom de domaine', check: 'le registrar affiche votre société comme titulaire', agency: 'au plus, contact technique', token: ['Titulaire : votre société', 'renouvelé sur votre compte'] },
        { name: 'Hébergement', check: 'le compte et ses factures sont à votre nom', agency: 'utilisatrice invitée, révocable', token: ['Compte : votre société', 'sauvegardes visibles par vous'] },
        { name: 'Dépôt de code', check: 'l’organisation Git appartient à votre société', agency: 'collaboratrice du dépôt', token: ['Propriétaire : votre société', 'tout l’historique, chaque semaine'] },
        { name: 'Mesure d’audience', check: 'la propriété est créée sur votre compte', agency: 'lectrice ou éditrice invitée', token: ['Propriété : votre compte', 'l’historique reste chez vous'] },
        { name: 'Accès administrateur', check: 'un compte administrateur à votre nom', agency: 'un compte nommé par personne', token: ['Administrateur : vous', 'vous donnez et retirez les accès'] },
      ],
      band: 'Le jour où vous changez d’agence, vous retirez cinq invitations et vous en donnez cinq. Vous ne demandez rien à personne.',
      line1: 'Un mot de passe partagé, envoyé par message, n’est pas un accès : c’est une clé copiée, que personne ne peut retirer.',
      note: 'Exemple type · comptes et rôles génériques ; les noms exacts varient selon le registrar, l’hébergeur et l’outil de mesure.',
    },
    mois: {
      title: 'Le premier mois après la signature, semaine par semaine',
      alt: 'Le premier mois d’un projet en 28 jours. Jour 1 : signature, le dépôt de code et les comptes sont créés au nom du client. Jour 5 : maquette validée. Jour 14 : première démo, le site tourne sur une adresse de test. Jour 19 : première mesure de vitesse sur un téléphone de milieu de gamme. Jour 28 : deuxième démo, formulaires et espace client, parcours complet fait par le client. Pour chaque semaine, ce que vous recevez et ce que vous vérifiez.',
      header: 'Exemple type · les quatre semaines qui suivent la signature · projet et dates fictifs',
      pins: [{ d: 1, l: 'signature' }, { d: 5, l: 'maquette' }, { d: 14, l: 'démo 1', demo: true }, { d: 19, l: 'mesure' }, { d: 28, l: 'démo 2', demo: true }],
      week: 'Semaine', days: 'jours', demoTag: 'démo', recv: 'Vous recevez', check: 'Vous vérifiez',
      weeks: [
        { title: 'Lancement et accès', recv: 'le dépôt de code créé à votre nom ; les comptes de domaine, d’hébergement et de mesure ouverts à votre nom ; la maquette à valider', check: 'que vous êtes titulaire de chaque compte, et que l’agence y est seulement invitée' },
        { title: 'Première démo', recv: 'une adresse de test où tournent les premières pages, et la liste de ce qui a avancé', check: 'sur votre téléphone, que ce qui tourne suit la maquette validée', demo: true },
        { title: 'Contenus et vitesse', recv: 'vos textes et vos photos intégrés ; une première mesure de vitesse sur un téléphone de milieu de gamme', check: 'le temps d’affichage du contenu principal, face au chiffre écrit dans le devis' },
        { title: 'Deuxième démo', recv: 'les formulaires et l’espace client sur l’adresse de test, et la liste des écarts restants', check: 'en faisant vous-même un parcours complet, comme un client', demo: true },
      ],
      band: 'Au bout de quatre semaines, vous avez vu le site tourner deux fois, sur votre téléphone, et chaque compte est à votre nom.',
      line1: 'Une démo, c’est le site qui tourne à une adresse de test ; des captures d’écran ou des diapositives n’en sont pas.',
      line2: 'Si rien ne tourne au bout de deux semaines, vous le savez au bout de deux semaines, et non le jour de la livraison.',
      note: 'Exemple type · projet, dates et contenus fictifs ; le rythme réel dépend du périmètre écrit.',
    },
  },
  en: {
    devis: {
      title: 'Two quotes for the same website, compared line by line',
      alt: 'Two fictitious quotes for the same fourteen-page website with a customer area, compared on six lines: written scope, mock-up before the quote, code in your repository, accounts in your name, speed budget, after launch. Quote A, one page: no line written, three vague (“complete website”, “hosting and domain included” without saying in whose name, “fast website” with no figure) and three absent (mock-up, code, after launch). Quote B, six pages: five lines written, including fourteen pages and three forms in an appendix, a four-screen mock-up, a Git repository in the client’s name from week 1, the accounts in the client’s name and a 2.5-second target on a mid-range phone; one vague line, maintenance. Between them, a “Your quote” column marks each line as written or to ask for in writing, according to what the reader ticks. No amount is shown.',
      header: 'Typical example · the same project, two quotes received the same week · fictitious quotes and agencies',
      a: { name: 'Quote A', sub: 'one page · “complete website, modern design”' },
      b: { name: 'Quote B', sub: 'six pages · scope, mock-up and schedule attached' },
      labels: ['Written scope', 'Mock-up before the quote', 'Code in your repository', 'Accounts in your name', 'Speed budget', 'After launch'],
      aRows: [
        { s: 'flou', q: '“Complete website, all the pages needed”' },
        { s: 'absent', q: 'Nothing: design starts after signing' },
        { s: 'absent', q: 'Nothing about the source code' },
        { s: 'flou', q: '“Hosting and domain included”: in whose name?' },
        { s: 'flou', q: '“Fast, optimised website”, with no figure' },
        { s: 'absent', q: 'Nothing after going live' },
      ],
      bRows: [
        { s: 'ok', q: '14 pages, 3 forms, a customer area: appendix 1' },
        { s: 'ok', q: 'Four-screen mock-up attached, approved before pricing' },
        { s: 'ok', q: 'Git repository in your company’s name, from week 1' },
        { s: 'ok', q: 'Domain, hosting, analytics: your accounts' },
        { s: 'ok', q: 'Main content displayed in under 2.5 s on a mid-range phone' },
        { s: 'flou', q: '“Maintenance to be defined after launch”' },
      ],
      tags: { ok: 'written', flou: 'vague', absent: 'absent' },
      y: { head: 'Your quote', sub: 'yours, line by line', short: ['Scope', 'Mock-up', 'Code repository', 'Accounts', 'Speed', 'After launch'], unk: 'to check', have: 'written', miss: 'ask for it in writing' },
      ctrl: {
        label: 'What your quote writes',
        names: ['the scope', 'the mock-up', 'the code repository in your name', 'the accounts in your name', 'the speed budget', 'maintenance'],
        all: 'Your quote covers all 6 points: check every account before going live, and hold the demo pace.',
        some: (n, list) => `Your quote covers ${n} point${n === 1 ? '' : 's'} out of 6: ask for ${list} in writing.`,
        and: ' and ',
      },
      scoreA: '0 written · 3 vague · 3 absent', scoreB: '5 written · 1 vague · 0 absent',
      line1: 'Quote A does not say what you are buying: its amount compares with nothing. Amounts are not shown here.',
      line2: 'Before signing B, ask for a written line on after launch: who fixes, within what delay, for how long.',
      note: 'Typical example · fictitious quotes, agencies and lines; 2.5 s: Google’s “good” threshold for the main content (web.dev).',
    },
    propriete: {
      title: 'Who holds what: five accounts, and the name of the holder',
      alt: 'Ownership map of five accounts: domain name, hosting, code repository, analytics, admin access. Each account starts in the agency zone and moves to the “in your name” zone: the domain holder, the hosting account, the repository owner, the analytics property and the administrator are your company. On the agency side only invited access or named accounts remain, which you can remove.',
      header: 'Typical example · what the contract must say: the holder of each account, and who is invited to it',
      zoneA: 'With the agency', zoneB: 'In your name', keeps: 'the agency keeps',
      rows: [
        { name: 'Domain name', check: 'the registrar shows your company as the holder', agency: 'at most, technical contact', token: ['Holder: your company', 'renewed on your account'] },
        { name: 'Hosting', check: 'the account and its invoices are in your name', agency: 'invited user, revocable', token: ['Account: your company', 'backups visible to you'] },
        { name: 'Code repository', check: 'the Git organisation belongs to your company', agency: 'repository collaborator', token: ['Owner: your company', 'the full history, every week'] },
        { name: 'Analytics', check: 'the property is created on your account', agency: 'invited viewer or editor', token: ['Property: your account', 'the history stays with you'] },
        { name: 'Admin access', check: 'an administrator account in your name', agency: 'one named account per person', token: ['Administrator: you', 'you grant and remove access'] },
      ],
      band: 'The day you change agency, you remove five invitations and grant five. You ask nobody for anything.',
      line1: 'A shared password sent in a message is not access: it is a copied key that nobody can take back.',
      note: 'Typical example · generic accounts and roles; exact names vary with the registrar, the host and the analytics tool.',
    },
    mois: {
      title: 'The first month after signing, week by week',
      alt: 'The first month of a project in 28 days. Day 1: signature, the code repository and the accounts are created in the client’s name. Day 5: mock-up approved. Day 14: first demo, the site runs on a test address. Day 19: first speed measurement on a mid-range phone. Day 28: second demo, forms and customer area, a full journey made by the client. For each week, what you receive and what you check.',
      header: 'Typical example · the four weeks after signing · fictitious project and dates',
      pins: [{ d: 1, l: 'signature' }, { d: 5, l: 'mock-up' }, { d: 14, l: 'demo 1', demo: true }, { d: 19, l: 'measure' }, { d: 28, l: 'demo 2', demo: true }],
      week: 'Week', days: 'days', demoTag: 'demo', recv: 'You receive', check: 'You check',
      weeks: [
        { title: 'Kick-off and access', recv: 'the code repository created in your name; the domain, hosting and analytics accounts opened in your name; the mock-up to approve', check: 'that you hold every account, and that the agency is only invited to it' },
        { title: 'First demo', recv: 'a test address where the first pages run, and the list of what has moved forward', check: 'on your phone, that what runs follows the approved mock-up', demo: true },
        { title: 'Content and speed', recv: 'your texts and photos in place; a first speed measurement on a mid-range phone', check: 'the display time of the main content, against the figure written in the quote' },
        { title: 'Second demo', recv: 'the forms and the customer area on the test address, and the list of remaining gaps', check: 'by making a full journey yourself, as a customer would', demo: true },
      ],
      band: 'After four weeks, you have seen the site run twice, on your phone, and every account is in your name.',
      line1: 'A demo is the site running at a test address; screenshots or slides are not one.',
      line2: 'If nothing runs after two weeks, you know it after two weeks, not on delivery day.',
      note: 'Typical example · fictitious project, dates and content; the real pace depends on the written scope.',
    },
  },
  ar: {
    devis: {
      title: 'عرضا سعر للموقع نفسه، مقارنة سطراً بسطر',
      alt: 'عرضا سعر خياليان للموقع نفسه، من أربع عشرة صفحة مع فضاء للعملاء، يُقارَنان على ستة أسطر: نطاق عمل مكتوب، نموذج قبل العرض، الكود في مستودعكم، الحسابات باسمكم، ميزانية السرعة، وما بعد الإطلاق. العرض أ، صفحة واحدة: لا سطر مكتوب، ثلاثة غامضة («موقع متكامل»، «الاستضافة واسم النطاق مشمولان» دون ذكر باسم من، «موقع سريع» دون رقم)، وثلاثة غائبة (النموذج، الكود، وما بعد الإطلاق). العرض ب، ست صفحات: خمسة أسطر مكتوبة، منها أربع عشرة صفحة وثلاث استمارات في ملحق، نموذج من أربع شاشات، مستودع Git باسم العميل منذ الأسبوع الأول، الحسابات باسم العميل، وهدف 2,5 ثانية على هاتف متوسط المستوى؛ وسطر واحد غامض، الصيانة. وبينهما عمود «عرضكم» يُظهر كل سطر مكتوباً أو مطلوباً كتابةً، حسب ما يختاره القارئ. ولا يُعرَض أي مبلغ.',
      header: 'مثال نموذجي · المشروع نفسه، عرضان وصلا في الأسبوع نفسه · عروض ووكالات خيالية',
      a: { name: 'العرض أ', sub: 'صفحة واحدة · «موقع متكامل بتصميم عصري»' },
      b: { name: 'العرض ب', sub: 'ست صفحات · نطاق العمل، النموذج، والجدول الزمني مرفقة' },
      labels: ['نطاق عمل مكتوب', 'نموذج قبل العرض', 'الكود في مستودعكم', 'الحسابات باسمكم', 'ميزانية السرعة', 'بعد الإطلاق'],
      aRows: [
        { s: 'flou', q: '«موقع متكامل، بكل الصفحات اللازمة»' },
        { s: 'absent', q: 'لا شيء: التصميم يبدأ بعد التوقيع' },
        { s: 'absent', q: 'لا شيء عن الكود المصدري' },
        { s: 'flou', q: '«الاستضافة واسم النطاق مشمولان»: باسم من؟' },
        { s: 'flou', q: '«موقع سريع ومحسَّن»، دون أي رقم' },
        { s: 'absent', q: 'لا شيء بعد الإطلاق' },
      ],
      bRows: [
        { s: 'ok', q: '14 صفحة، 3 استمارات، وفضاء للعملاء: الملحق 1' },
        { s: 'ok', q: 'نموذج من 4 شاشات مرفق، مصادَق عليه قبل التسعير' },
        { s: 'ok', q: 'مستودع ' + I('Git') + ' باسم شركتكم، منذ الأسبوع الأول' },
        { s: 'ok', q: 'اسم النطاق، الاستضافة، وقياس الزيارات: حساباتكم' },
        { s: 'ok', q: 'المحتوى الرئيسي يُعرَض في أقل من ' + I('2,5') + ' ثانية على هاتف متوسط المستوى' },
        { s: 'flou', q: '«الصيانة تُحدَّد بعد الإطلاق»' },
      ],
      tags: { ok: 'مكتوب', flou: 'غامض', absent: 'غائب' },
      y: { head: 'عرضكم', sub: 'عرضكم، سطراً بسطر', short: ['نطاق العمل', 'النموذج', 'مستودع الكود', 'الحسابات', 'السرعة', 'بعد الإطلاق'], unk: 'للتحقق', have: 'مكتوب', miss: 'اطلبوه كتابةً' },
      ctrl: {
        label: 'ما يكتبه عرضكم',
        names: ['نطاق العمل', 'النموذج', 'مستودع الكود باسمكم', 'الحسابات باسمكم', 'ميزانية السرعة', 'الصيانة'],
        all: 'عرضكم يغطي النقاط الست: تحققوا من كل حساب قبل الإطلاق، وحافظوا على إيقاع العروض التجريبية.',
        some: (n, list) => `عرضكم يغطي ${n} من 6 نقاط: اطلبوا كتابةً ${list}.`,
        and: ' و',
      },
      scoreA: '0 مكتوب · 3 غامضة · 3 غائبة', scoreB: '5 مكتوبة · 1 غامض · 0 غائب',
      line1: 'العرض أ لا يقول ما الذي تشترونه: مبلغه لا يُقارَن بشيء. والمبالغ غير معروضة هنا.',
      line2: 'قبل توقيع العرض ب، اطلبوا سطراً مكتوباً لما بعد الإطلاق: من يصحّح، في أي مهلة، ولأي مدة.',
      note: 'مثال نموذجي · عروض ووكالات وأسطر خيالية؛ ' + I('2,5') + ' ثانية: الحد «الجيد» عند ' + I('Google') + ' لعرض المحتوى الرئيسي.',
    },
    propriete: {
      title: 'من يملك ماذا: خمسة حسابات، واسم المالك',
      alt: 'خريطة ملكية لخمسة حسابات: اسم النطاق، الاستضافة، مستودع الكود، قياس الزيارات، وحساب المدير. كل حساب ينطلق من منطقة الوكالة وينتقل إلى منطقة «باسمكم»: مالك اسم النطاق، حساب الاستضافة، مالك المستودع، خاصية قياس الزيارات، والمدير هي شركتكم. ولا يبقى في جهة الوكالة إلا دعوات أو حسابات بأسماء، يمكنكم سحبها.',
      header: 'مثال نموذجي · ما يجب أن يقوله العقد: مالك كل حساب، ومن هو مدعوّ إليه',
      zoneA: 'عند الوكالة', zoneB: 'باسمكم', keeps: 'ما تحتفظ به الوكالة',
      rows: [
        { name: 'اسم النطاق', check: 'المسجِّل يُظهر شركتكم مالكةً له', agency: 'على الأكثر، جهة اتصال تقنية', token: ['المالك: شركتكم', 'التجديد على حسابكم'] },
        { name: 'الاستضافة', check: 'الحساب وفواتيره باسمكم', agency: 'مستخدِم مدعوّ، يمكن سحبه', token: ['الحساب: شركتكم', 'النسخ الاحتياطية ظاهرة لكم'] },
        { name: 'مستودع الكود', check: 'مؤسسة ' + I('Git') + ' ملك لشركتكم', agency: 'متعاون في المستودع', token: ['المالك: شركتكم', 'السجل كاملاً، كل أسبوع'] },
        { name: 'قياس الزيارات', check: 'الخاصية منشأة على حسابكم', agency: 'قارئ أو محرّر مدعوّ', token: ['الخاصية: حسابكم', 'السجل يبقى عندكم'] },
        { name: 'حساب المدير', check: 'حساب مدير باسمكم', agency: 'حساب باسم كل شخص', token: ['المدير: أنتم', 'تمنحون الصلاحيات وتسحبونها'] },
      ],
      band: 'يوم تغيّرون الوكالة، تسحبون خمس دعوات وتمنحون خمساً. ولا تطلبون شيئاً من أحد.',
      line1: 'كلمة مرور مشتركة تُرسَل في رسالة ليست صلاحية دخول: إنها مفتاح منسوخ لا يستطيع أحد استرجاعه.',
      note: 'مثال نموذجي · حسابات وأدوار عامة؛ والأسماء الدقيقة تختلف حسب المسجِّل، المستضيف، وأداة القياس.',
    },
    mois: {
      title: 'الشهر الأول بعد التوقيع، أسبوعاً بأسبوع',
      alt: 'الشهر الأول من مشروع في 28 يوماً. اليوم 1: التوقيع، ومستودع الكود والحسابات تُنشأ باسم العميل. اليوم 5: المصادقة على النموذج. اليوم 14: أول عرض تجريبي، الموقع يعمل على عنوان تجريبي. اليوم 19: أول قياس للسرعة على هاتف متوسط المستوى. اليوم 28: ثاني عرض تجريبي، الاستمارات وفضاء العملاء، ومسار كامل يقوم به العميل. ولكل أسبوع، ما تستلمونه وما تتحققون منه.',
      header: 'مثال نموذجي · الأسابيع الأربعة التي تلي التوقيع · مشروع وتواريخ خيالية',
      pins: [{ d: 1, l: 'التوقيع' }, { d: 5, l: 'النموذج' }, { d: 14, l: 'العرض 1', demo: true }, { d: 19, l: 'القياس' }, { d: 28, l: 'العرض 2', demo: true }],
      week: 'الأسبوع', days: 'الأيام', demoTag: 'عرض تجريبي', recv: 'تستلمون', check: 'تتحققون من',
      weeks: [
        { title: 'الانطلاق والصلاحيات', recv: 'مستودع الكود منشأً باسمكم؛ حسابات اسم النطاق والاستضافة والقياس مفتوحة باسمكم؛ والنموذج للمصادقة', check: 'أنكم مالكو كل حساب، وأن الوكالة مدعوّة إليه فقط' },
        { title: 'أول عرض تجريبي', recv: 'عنوان تجريبي تعمل عليه الصفحات الأولى، وقائمة بما تقدّم', check: 'على هاتفكم، أن ما يعمل يتبع النموذج المصادَق عليه', demo: true },
        { title: 'المحتويات والسرعة', recv: 'نصوصكم وصوركم مدمجة؛ وأول قياس للسرعة على هاتف متوسط المستوى', check: 'زمن عرض المحتوى الرئيسي، مقارنةً بالرقم المكتوب في العرض' },
        { title: 'ثاني عرض تجريبي', recv: 'الاستمارات وفضاء العملاء على العنوان التجريبي، وقائمة الفوارق المتبقية', check: 'بأن تقوموا بأنفسكم بمسار كامل، كما يفعل عميل', demo: true },
      ],
      band: 'بعد أربعة أسابيع، رأيتم الموقع يعمل مرتين، على هاتفكم، وكل حساب باسمكم.',
      line1: 'العرض التجريبي هو الموقع وهو يعمل على عنوان تجريبي؛ لقطات الشاشة والشرائح ليست عرضاً تجريبياً.',
      line2: 'إذا لم يعمل شيء بعد أسبوعين، فأنتم تعرفون ذلك بعد أسبوعين، لا يوم التسليم.',
      note: 'مثال نموذجي · مشروع وتواريخ ومحتويات خيالية؛ والإيقاع الفعلي يتبع نطاق العمل المكتوب.',
    },
  },
};
