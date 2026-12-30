// Bespoke animated figures for the 2027 "intégrateur ERP en Algérie" page.
//  reprise(): three rehearsals of the data migration on a copy of the database, for a distributor
//             with 3 412 items, 1 186 customers and 5 240 stock lines (item x depot x lot). The
//             mismatch counters drop from 212 / 87 / 438 (737) to 31 / 9 / 64 (104) to 0 / 0 / 0,
//             and the import time from 9 h 40 to 4 h 10 to 2 h 35. A scan line sweeps each panel.
//  bascule(): the go-live weekend as a four-column board, Thursday 16:00 to Sunday: freeze, final
//             export, import, three counts, depot count, opening stock, twenty real documents,
//             go / no-go, accounts, first orders and invoices. Two lanes underneath: rollback
//             possible until the go, old software kept read-only.
//  garde():   five things that move from the integrator's side to the company's side: database,
//             custom module code, admin accounts, documentation, migration scripts.
// Logical coordinates, mirrored in RTL. CSS-only animation; base attributes are the finished
// state for the JPG (librsvg ignores the animations).
import { C, ctx, text, rect, open, heading } from '../../../lib/visuals/index.mjs';

const LOOP = 14;
const TINT = 'rgba(242,181,68,0.07)';
const DARK = '#0b0b0b';
const I = (x) => '⁦' + x + '⁩';
const motionOff = (P) => `@media (prefers-reduced-motion: reduce){svg [style*="${P}-"]{animation:none !important}}`;
const pc = (x) => Math.max(0, Math.min(100, x)).toFixed(1);

function show(css, P, id, at) { css.push(`@keyframes ${P}-${id}{0%,${pc(at - 0.6)}%{opacity:0}${pc(at)}%,100%{opacity:1}}`); return `animation:${P}-${id} ${LOOP}s linear infinite`; }
function growX(css, P, id, at, dur, rtl) { css.push(`@keyframes ${P}-${id}{0%,${pc(at)}%{transform:scaleX(0)}${pc(at + dur)}%,100%{transform:scaleX(1)}}`); return `transform-box:fill-box;transform-origin:${rtl ? 'right' : 'left'} center;animation:${P}-${id} ${LOOP}s linear infinite`; }
function fmt(x, loc) { const s = String(x).replace(/\B(?=(\d{3})+(?!\d))/g, loc === 'en' ? ',' : ' '); return loc === 'ar' ? I(s) : s; }
function check(c, x, y, color) { return `<path d="M ${c.X(x - 5)} ${y} L ${c.X(x - 1)} ${y + 4} L ${c.X(x + 6)} ${y - 4}" fill="none" stroke="${color}" stroke-width="1.6"/>`; }
function band(c, css, P, y, str, at) { return `<g style="${show(css, P, 'bn', at)}">` + rect(c, 80, y, 1040, 42, { stroke: C.line2, fill: C.fill }) + text(c, 96, y + 26, str, { size: 10.5, fill: C.fg }) + '</g>'; }
function foot(c, y, t) { return text(c, 80, y, t.line1, { size: 12.5, fill: C.fg }) + text(c, 80, y + 20, t.line2, { size: 12.5, fill: C.fg }) + text(c, 80, y + 42, t.note, { size: 10, font: 'mono', fill: C.fg55 }); }
function header(c, css, P, str) { return `<g style="${show(css, P, 'h', 1.5)}">` + rect(c, 80, 96, 1040, 30, { stroke: C.accent, fill: TINT }) + text(c, 92, 115, str, { size: 10, font: 'mono', fill: C.accent }) + '</g>'; }

// ── 1 · rehearsals ─────────────────────────────────────────────────────────
const SOURCE = [3412, 1186, 5240];
const GAPS = [[212, 87, 438], [31, 9, 64], [0, 0, 0]];

export function reprise(t, rtl) {
  const c = ctx(rtl); const P = 'rp'; const css = []; const H = 686; const L = t.loc;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + header(c, css, P, t.header);
  const PW = 336; const PY = 144; const PH = 300; const BMAX = 190;
  GAPS.forEach((gaps, r) => {
    const x = 80 + r * (PW + 16); const at = 4 + r * 25; const last = r === GAPS.length - 1; const total = gaps.reduce((a, b) => a + b, 0);
    const R = t.reh[r];
    s += `<g class="rp-pn rp-p${r}">`;
    s += `<g style="${show(css, P, `p${r}`, at)}">` + rect(c, x, PY, PW, PH, { stroke: last ? C.accent : C.fg35, fill: last ? TINT : DARK })
      + text(c, x + 16, PY + 26, R.title, { size: 13, fill: last ? C.accent : C.fg, weight: 500 })
      + text(c, x + 16, PY + 44, R.sub, { size: 9.5, font: 'mono', fill: C.fg55 })
      + text(c, x + PW - 16, PY + 26, R.dur, { size: 9.5, font: 'mono', fill: C.fg70, anchor: 'end' }) + '</g>';
    // scan line sweeping the three counts
    const a0 = at + 1; const a1 = at + 10;
    css.push(`@keyframes ${P}-sw${r}{0%,${pc(a0)}%{opacity:0;transform:translateY(0)}${pc(a0 + 0.2)}%{opacity:1;transform:translateY(0)}${pc(a1)}%{opacity:1;transform:translateY(186px)}${pc(a1 + 0.2)}%,100%{opacity:0;transform:translateY(186px)}}`);
    s += `<g opacity="0" style="animation:${P}-sw${r} ${LOOP}s linear infinite">` + rect(c, x + 2, PY + 62, PW - 4, 2, { stroke: 'none', fill: C.accent }) + '</g>';
    gaps.forEach((g, i) => {
      const y = PY + 66 + i * 64; const ra = at + 2 + i * 3;
      s += `<g style="${show(css, P, `l${r}${i}`, ra)}">` + text(c, x + 16, y + 14, t.rows[i], { size: 11, fill: C.fg })
        + text(c, x + PW - 16, y + 14, (L === 'ar' ? I(fmt(SOURCE[i] - g, 'fr') + ' / ' + fmt(SOURCE[i], 'fr')) : fmt(SOURCE[i] - g, L) + ' / ' + fmt(SOURCE[i], L)), { size: 9.5, font: 'mono', fill: C.fg55, anchor: 'end' }) + '</g>';
      if (g > 0) {
        const w = Math.max(4, (g / 438) * BMAX);
        s += `<g style="${growX(css, P, `b${r}${i}`, ra + 0.5, 2.5, rtl)}">` + rect(c, x + 16, y + 22, w, 11, { stroke: 'none', fill: C.accent }) + '</g>';
        s += `<g style="${show(css, P, `g${r}${i}`, ra + 3)}">` + text(c, x + 16 + w + 8, y + 32, t.gap + ' ' + fmt(g, L), { size: 11, font: 'mono', fill: C.accent, weight: 500 })
          + text(c, x + 16, y + 50, t.reasons[r][i], { size: 8.8, font: 'mono', fill: C.fg55 }) + '</g>';
      } else {
        s += `<g style="${show(css, P, `g${r}${i}`, ra + 3)}">` + rect(c, x + 16, y + 22, BMAX, 11, { stroke: C.line2, fill: 'none', dash: '2 3' }) + check(c, x + 16 + BMAX + 14, y + 28, C.fg)
          + text(c, x + 16 + BMAX + 26, y + 32, t.gap + ' ' + fmt(0, L), { size: 11, font: 'mono', fill: C.fg, weight: 500 })
          + text(c, x + 16, y + 50, t.reasons[r][i], { size: 8.8, font: 'mono', fill: C.fg70 }) + '</g>';
      }
    });
    s += `<g style="${show(css, P, `t${r}`, at + 14)}">` + `<line x1="${c.X(x + 16)}" y1="${PY + PH - 40}" x2="${c.X(x + PW - 16)}" y2="${PY + PH - 40}" stroke="${C.line2}" stroke-width="1"/>`
      + text(c, x + 16, PY + PH - 16, R.total, { size: 11.5, font: 'mono', fill: last ? C.accent : C.fg, weight: 500 }) + '</g>';
    s += '</g>' + `<g class="rp-hl rp-h${r}">` + rect(c, x - 5, PY - 5, PW + 10, PH + 10, { stroke: C.accent, fill: 'none', sw: 2 }) + '</g>';
  });
  // reader control: one rehearsal at a time (wrapper data-choice="1|2|3"); no wrapper in the JPG
  css.push('.rp-pn,.rp-hl{transition:opacity .3s}.rp-hl{opacity:0}[data-choice] .rp-pn{opacity:.22}' + [0, 1, 2].map((r) => `[data-choice="${r + 1}"] .rp-p${r},[data-choice="${r + 1}"] .rp-h${r}{opacity:1}`).join(''));
  s += band(c, css, P, 462, t.band, 84);
  const ky = 522;
  t.tiles.forEach((k, i) => { const x = 80 + i * 350; s += `<g style="${show(css, P, `k${i}`, 87 + i * 2)}">` + rect(c, x, ky, 340, 58, { stroke: k.hot ? C.accent : C.line2, fill: k.hot ? TINT : C.fill }) + text(c, x + 12, ky + 23, k.big, { size: 13, font: 'mono', fill: k.hot ? C.accent : C.fg, weight: 500 }) + text(c, x + 12, ky + 40, k.l1, { size: 9.5, fill: C.fg70 }) + text(c, x + 12, ky + 52, k.l2, { size: 8.5, font: 'mono', fill: C.fg55 }) + '</g>'; });
  s += foot(c, ky + 84, t);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

// ── 2 · the go-live weekend ────────────────────────────────────────────────
export function bascule(t, rtl) {
  const c = ctx(rtl); const P = 'bw'; const css = []; const H = 686;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + header(c, css, P, t.header);
  const CW = 251; const STEP = 263; const TOP = 144;
  // progress across the four days
  s += rect(c, 80, TOP, 1040, 3, { stroke: 'none', fill: C.line });
  s += `<g style="${growX(css, P, 'pr', 3, 80, rtl)}">` + rect(c, 80, TOP, 1040, 3, { stroke: 'none', fill: C.accent }) + '</g>';
  t.days.forEach((d, i) => {
    const x = 80 + i * STEP;
    s += rect(c, x, TOP + 10, CW, 30, { stroke: C.line2, fill: C.fill }) + text(c, x + 12, TOP + 30, d.name, { size: 11.5, fill: C.fg, weight: 500 }) + text(c, x + CW - 12, TOP + 30, d.sub, { size: 9, font: 'mono', fill: C.fg55, anchor: 'end' });
  });
  const slot = [0, 0, 0, 0];
  t.cards.forEach((k, n) => {
    const x = 80 + k.day * STEP; const y = TOP + 50 + slot[k.day] * 72; slot[k.day] += 1;
    s += `<g style="${show(css, P, `c${n}`, 4 + n * 6)}">` + rect(c, x, y, CW, 64, { stroke: k.accent ? C.accent : C.line2, fill: k.accent ? TINT : DARK, sw: k.accent ? 1.5 : 1 })
      + text(c, x + 12, y + 18, k.time, { size: 10, font: 'mono', fill: k.accent ? C.accent : C.fg55, weight: 500 })
      + text(c, x + 12, y + 36, k.label, { size: 12, fill: k.accent ? C.accent : C.fg, weight: 500 })
      + text(c, x + 12, y + 53, k.sub, { size: 9, fill: C.fg55 }) + '</g>';
  });
  // two lanes: rollback until the go, old software kept read-only
  const goX = 80 + 2 * STEP + CW;
  s += `<g style="${show(css, P, 'r1', 5)}">` + rect(c, 80, 492, goX - 80, 22, { stroke: C.accent, fill: TINT, dash: '4 3' }) + text(c, 92, 507, t.lane1, { size: 9.5, fill: C.accent, weight: 500 }) + '</g>';
  s += `<g style="${show(css, P, 'r2', 8)}">` + rect(c, 80, 520, 1040, 22, { stroke: C.line2, fill: C.fill }) + text(c, 92, 535, t.lane2, { size: 9.5, fill: C.fg70 }) + '</g>';
  s += band(c, css, P, 556, t.band, 84);
  s += foot(c, 622, t);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

const HOLD = ['db', 'code', 'admin', 'doc'];

// ── 3 · who keeps what ─────────────────────────────────────────────────────
export function garde(t, rtl) {
  const c = ctx(rtl); const P = 'gk'; const css = []; const H = 686;
  let s = open(H, t.title, t.alt) + heading(c, t.title) + header(c, css, P, t.header);
  const LX = 80; const RX = 690; const CW = 430; const TOP = 144; const DX = RX - LX;
  s += rect(c, LX, TOP, CW, 30, { stroke: C.line2, fill: C.fill }) + text(c, LX + 12, TOP + 20, t.left, { size: 11, fill: C.fg70, weight: 500 });
  s += rect(c, RX, TOP, CW, 30, { stroke: C.accent, fill: TINT }) + text(c, RX + 12, TOP + 20, t.right, { size: 11, fill: C.accent, weight: 500 });
  t.items.forEach((it, i) => {
    const y = TOP + 40 + i * 70; const a = 6 + i * 13;
    // where it sat during the project
    s += rect(c, LX, y, CW, 60, { stroke: C.line2, fill: 'none', dash: '3 4' }) + text(c, LX + 14, y + 35, it.before, { size: 9.5, font: 'mono', fill: C.fg35 });
    s += `<g style="${show(css, P, `a${i}`, a + 6)}">` + `<line x1="${c.X(LX + CW + 10)}" y1="${y + 30}" x2="${c.X(RX - 10)}" y2="${y + 30}" stroke="${C.line2}" stroke-width="1" stroke-dasharray="2 4"/>`
      + `<path d="M ${c.X(RX - 16)} ${y + 26} L ${c.X(RX - 10)} ${y + 30} L ${c.X(RX - 16)} ${y + 34}" fill="none" stroke="${C.line2}"/>` + '</g>';
    // the card travels from the integrator's column to the company's column
    const dx = rtl ? DX : -DX;
    css.push(`@keyframes ${P}-m${i}{0%,${pc(a)}%{opacity:0;transform:translateX(${dx}px)}${pc(a + 1)}%{opacity:1;transform:translateX(${dx}px)}${pc(a + 6)}%,100%{opacity:1;transform:translateX(0)}}`);
    s += `<g style="animation:${P}-m${i} ${LOOP}s ease-in-out infinite">` + rect(c, RX, y, CW, 60, { stroke: C.fg35, fill: DARK })
      + text(c, RX + 14, y + 24, it.name, { size: 12.5, fill: C.fg, weight: 500 }) + text(c, RX + 14, y + 44, it.sub, { size: 9.5, fill: C.fg55 })
      + `<g class="gk-tag gk-h${i}">` + text(c, RX + CW - 42, y + 24, t.have, { size: 9, font: 'mono', fill: C.fg70, anchor: 'end' }) + '</g>'
      + `<g class="gk-tag gk-a${i}">` + text(c, RX + CW - 42, y + 24, t.ask, { size: 9, font: 'mono', fill: C.accent, anchor: 'end', weight: 500 }) + '</g>' + '</g>';
    s += `<g class="gk-ck gk-c${i}"><g style="${show(css, P, `k${i}`, 74 + i * 2)}">` + `<circle cx="${c.X(RX + CW - 22)}" cy="${y + 30}" r="10" fill="none" stroke="${C.accent}" stroke-width="1.2"/>` + check(c, RX + CW - 22, y + 30, C.accent) + '</g></g>';
  });
  // reader control: what the company holds today (wrapper data-t-db|code|admin|doc); no wrapper in the JPG
  css.push('.gk-tag{opacity:0;transition:opacity .25s}.gk-ck{transition:opacity .25s}' + HOLD.map((k, i) => `[data-t-${k}] .gk-h${i}{opacity:1}div[role="img"]:not([data-t-${k}]) .gk-a${i}{opacity:1}div[role="img"]:not([data-t-${k}]) .gk-c${i}{opacity:.3}`).join('') + 'div[role="img"] .gk-a4{opacity:1}div[role="img"] .gk-c4{opacity:.3}');
  s += band(c, css, P, 546, t.band, 86);
  s += foot(c, 612, t);
  s += `<style>${css.join('')}${motionOff(P)}</style>`;
  return s + '</svg>';
}

export const STRINGS = {
  fr: {
    reprise: {
      loc: 'fr',
      title: 'Trois répétitions de reprise : les écarts tombent à zéro',
      alt: 'Trois répétitions de la reprise des données sur une copie de la base, pour un distributeur de 3 412 articles, 1 186 clients et 5 240 lignes de stock. Répétition 1, six semaines avant la bascule : 212 articles, 87 clients et 438 lignes de stock en écart, 737 au total, import en 9 h 40. Répétition 2, trois semaines avant : 31, 9 et 64 écarts, 104 au total, import en 4 h 10. Répétition 3, une semaine avant : zéro écart sur les trois comptes, import en 2 h 35.',
      header: 'Exemple construit · distributeur, deux dépôts · source : ancien logiciel et tableurs · cible : copie du nouvel ERP',
      rows: ['Articles', 'Clients', 'Lignes de stock'],
      gap: 'écart',
      reh: [
        { title: 'Répétition 1', sub: 'six semaines avant la bascule', dur: 'import : 9 h 40', total: 'écart total : 737' },
        { title: 'Répétition 2', sub: 'trois semaines avant', dur: 'import : 4 h 10', total: 'écart total : 104' },
        { title: 'Répétition 3', sub: 'une semaine avant', dur: 'import : 2 h 35', total: '0 écart : date de bascule fixée' },
      ],
      reasons: [
        ['unité manquante, références en double', 'doublons, adresses manquantes', 'article absent, quantité négative'],
        ['unités de conditionnement', 'deux fiches fusionnées à tort', 'lots sans date'],
        ['comptes identiques', 'comptes identiques', 'quantité totale identique'],
      ],
      band: 'Chaque écart a une cause, corrigée à la source. On ne fixe la date de bascule qu’après une répétition complète à zéro écart.',
      tiles: [
        { big: '737 → 104 → 0', l1: 'écarts entre l’ancien et le nouveau, par répétition', l2: 'articles, clients, lignes de stock' },
        { big: '9 h 40 → 2 h 35', l1: 'durée de l’import, mesurée à chaque répétition', l2: 'le week-end se construit sur 2 h 35' },
        { big: 'Répétition 4 = la bascule', l1: 'mêmes gestes, même script, pour de vrai', l2: 'rien n’est improvisé le jeudi soir', hot: true },
      ],
      line1: 'Une répétition, c’est le vrai geste sur une copie : exporter, importer, puis compter des deux côtés.',
      line2: 'Les comptes doivent concorder ligne pour ligne : articles, clients, lignes de stock, quantité totale en stock.',
      note: 'Exemple construit · distributeur, fichiers et écarts fictifs.',
    },
    bascule: {
      title: 'Le week-end de bascule, du jeudi 16 h au dimanche',
      alt: 'Le week-end de bascule en quatre colonnes. Jeudi : gel de l’ancien logiciel à 16 h, export final à 17 h, import à 19 h. Vendredi : les trois comptes à 9 h, comptage de 120 articles au dépôt à 11 h, stock d’ouverture validé à 15 h. Samedi : essai de vingt documents réels à 9 h, corrections et second essai à 13 h, go ou no-go à 16 h, comptes et imprimantes à 18 h. Dimanche : premières commandes à 8 h, premières factures à 10 h, premier bilan à 16 h. Le retour arrière reste possible jusqu’au go ; l’ancien logiciel reste consultable en lecture seule.',
      header: 'Exemple construit · en Algérie, le week-end est le vendredi et le samedi : gel le jeudi, factures le dimanche',
      days: [{ name: 'Jeudi', sub: 'dernier jour' }, { name: 'Vendredi', sub: 'week-end' }, { name: 'Samedi', sub: 'week-end' }, { name: 'Dimanche', sub: 'premier jour' }],
      cards: [
        { day: 0, time: '16:00', label: 'Gel de l’ancien logiciel', sub: 'lecture seule, saisies tardives sur papier' },
        { day: 0, time: '17:00', label: 'Export final', sub: 'articles, clients, stock, commandes ouvertes' },
        { day: 0, time: '19:00', label: 'Import', sub: 'le script de la répétition 3, 2 h 35' },
        { day: 1, time: '09:00', label: 'Les trois comptes', sub: '3 412 · 1 186 · 5 240, écart 0' },
        { day: 1, time: '11:00', label: 'Comptage au dépôt', sub: '120 articles tirés au hasard, écran = rayon' },
        { day: 1, time: '15:00', label: 'Stock d’ouverture validé', sub: 'signé par le responsable du dépôt' },
        { day: 2, time: '09:00', label: 'Vingt documents réels', sub: 'commandes, livraisons, factures, réceptions' },
        { day: 2, time: '13:00', label: 'Corrections, second essai', sub: 'deux documents repris, vingt sur vingt' },
        { day: 2, time: '16:00', label: 'Go / no-go', sub: 'critères écrits, une personne décide', accent: true },
        { day: 2, time: '18:00', label: 'Comptes, droits, imprimantes', sub: 'chaque rôle se connecte une fois' },
        { day: 3, time: '08:00', label: 'Premières commandes', sub: 'l’intégrateur sur place' },
        { day: 3, time: '10:00', label: 'Premières factures', sub: 'comparées à l’ancien modèle' },
        { day: 3, time: '16:00', label: 'Premier bilan', sub: 'incidents notés, délai de réponse tenu' },
      ],
      lane1: 'Retour arrière possible jusqu’au go : l’ancien logiciel rouvre tel qu’au gel',
      lane2: 'Ancien logiciel conservé en lecture seule, consultable, pendant trente jours',
      band: 'Un critère du go manque : no-go. L’ancien logiciel rouvre dimanche, les feuilles du gel y sont reportées, et on fixe une autre date.',
      line1: 'Chaque geste du week-end a déjà été fait trois fois sur une copie : seule la date est nouvelle.',
      line2: 'Le go se décide sur des critères écrits d’avance : zéro écart, vingt documents justes, chaque rôle connecté.',
      note: 'Exemple construit · horaires, comptes et documents fictifs.',
    },
    garde: {
      title: 'Qui garde quoi : cinq choses qui passent chez vous',
      alt: 'Cinq choses passent du côté de l’intégrateur au côté de l’entreprise : la base de données, hébergée au nom de l’entreprise avec une restauration essayée ; le code des modules sur mesure, dans le dépôt de l’entreprise avec son historique ; les comptes administrateur, au nom de l’entreprise, l’intégrateur ayant un compte qu’elle peut fermer ; la documentation du paramétrage et des procédures par rôle ; les scripts de reprise. Chaque transfert se vérifie le jour du démarrage.',
      header: 'Exemple construit · ce qui s’écrit au contrat et se vérifie le jour du démarrage',
      have: 'déjà chez vous', ask: 'à exiger au contrat',
      left: 'Chez l’intégrateur, pendant le projet',
      right: 'Chez l’entreprise, écrit au contrat',
      items: [
        { name: 'La base de données', sub: 'hébergée à votre nom, une restauration essayée devant vous', before: 'sur le serveur de l’intégrateur' },
        { name: 'Le code des modules sur mesure', sub: 'dans votre dépôt, avec tout l’historique', before: 'sur le poste des développeurs' },
        { name: 'Les comptes administrateur', sub: 'à votre nom ; l’intégrateur a le sien, que vous fermez', before: 'un seul compte, celui de l’intégrateur' },
        { name: 'La documentation', sub: 'paramétrage, procédures par rôle, plan de bascule', before: 'dans la tête du chef de projet' },
        { name: 'Les scripts de reprise', sub: 'resservent quand un dépôt rejoint l’ERP', before: 'jetés après le démarrage' },
      ],
      band: 'Ces cinq points se vérifient le jour du démarrage, pas le jour où vous voulez changer d’intégrateur.',
      line1: 'Sans la base et sans le code, une autre équipe ne peut ni corriger ni faire évoluer : vous restez lié à un seul prestataire.',
      line2: 'Une sauvegarde qui n’a jamais été restaurée n’est pas une sauvegarde : faites-en restaurer une, une fois, devant vous.',
      note: 'Exemple construit · liste à adapter à votre contrat.',
    },
  },
  en: {
    reprise: {
      loc: 'en',
      title: 'Three migration rehearsals: the gaps fall to zero',
      alt: 'Three rehearsals of the data migration on a copy of the database, for a distributor with 3,412 items, 1,186 customers and 5,240 stock lines. Rehearsal 1, six weeks before go-live: 212 items, 87 customers and 438 stock lines out of line, 737 in all, import in 9 h 40. Rehearsal 2, three weeks before: 31, 9 and 64 gaps, 104 in all, import in 4 h 10. Rehearsal 3, one week before: zero gap on all three counts, import in 2 h 35.',
      header: 'Constructed example · distributor, two depots · source: old software and spreadsheets · target: copy of the new ERP',
      rows: ['Items', 'Customers', 'Stock lines'],
      gap: 'gap',
      reh: [
        { title: 'Rehearsal 1', sub: 'six weeks before go-live', dur: 'import: 9 h 40', total: 'total gap: 737' },
        { title: 'Rehearsal 2', sub: 'three weeks before', dur: 'import: 4 h 10', total: 'total gap: 104' },
        { title: 'Rehearsal 3', sub: 'one week before', dur: 'import: 2 h 35', total: '0 gap: go-live date set' },
      ],
      reasons: [
        ['missing unit, duplicate references', 'duplicates, missing addresses', 'missing item, negative quantity'],
        ['packaging units', 'two records merged by mistake', 'lots without a date'],
        ['counts identical', 'counts identical', 'total quantity identical'],
      ],
      band: 'Every gap has a cause, fixed at the source. The go-live date is set only after a full rehearsal at zero gap.',
      tiles: [
        { big: '737 → 104 → 0', l1: 'gaps between old and new, per rehearsal', l2: 'items, customers, stock lines' },
        { big: '9 h 40 → 2 h 35', l1: 'import time, measured at every rehearsal', l2: 'the weekend is planned on 2 h 35' },
        { big: 'Rehearsal 4 = go-live', l1: 'same steps, same script, for real', l2: 'nothing improvised on Thursday night', hot: true },
      ],
      line1: 'A rehearsal is the real move on a copy: export, import, then count on both sides.',
      line2: 'The counts must match line for line: items, customers, stock lines, total quantity in stock.',
      note: 'Constructed example · fictitious distributor, files and gaps.',
    },
    bascule: {
      title: 'The go-live weekend, from Thursday 16:00 to Sunday',
      alt: 'The go-live weekend in four columns. Thursday: old software frozen at 16:00, final export at 17:00, import at 19:00. Friday: the three counts at 09:00, count of 120 items at the depot at 11:00, opening stock approved at 15:00. Saturday: test of twenty real documents at 09:00, fixes and second test at 13:00, go or no-go at 16:00, accounts and printers at 18:00. Sunday: first orders at 08:00, first invoices at 10:00, first review at 16:00. Rollback remains possible until the go; the old software stays available read-only.',
      header: 'Constructed example · in Algeria the weekend is Friday and Saturday: freeze on Thursday, invoices on Sunday',
      days: [{ name: 'Thursday', sub: 'last day' }, { name: 'Friday', sub: 'weekend' }, { name: 'Saturday', sub: 'weekend' }, { name: 'Sunday', sub: 'first day' }],
      cards: [
        { day: 0, time: '16:00', label: 'Old software frozen', sub: 'read-only, late entries on paper' },
        { day: 0, time: '17:00', label: 'Final export', sub: 'items, customers, stock, open orders' },
        { day: 0, time: '19:00', label: 'Import', sub: 'the rehearsal 3 script, 2 h 35' },
        { day: 1, time: '09:00', label: 'The three counts', sub: '3,412 · 1,186 · 5,240, gap 0' },
        { day: 1, time: '11:00', label: 'Depot count', sub: '120 random items, screen = shelf' },
        { day: 1, time: '15:00', label: 'Opening stock approved', sub: 'signed by the depot manager' },
        { day: 2, time: '09:00', label: 'Twenty real documents', sub: 'orders, deliveries, invoices, receipts' },
        { day: 2, time: '13:00', label: 'Fixes, second test', sub: 'two documents redone, twenty of twenty' },
        { day: 2, time: '16:00', label: 'Go / no-go', sub: 'written criteria, one person decides', accent: true },
        { day: 2, time: '18:00', label: 'Accounts, rights, printers', sub: 'every role logs in once' },
        { day: 3, time: '08:00', label: 'First orders', sub: 'the integrator on site' },
        { day: 3, time: '10:00', label: 'First invoices', sub: 'compared with the old layout' },
        { day: 3, time: '16:00', label: 'First review', sub: 'incidents logged, response time kept' },
      ],
      lane1: 'Rollback possible until the go: the old software reopens as it was at the freeze',
      lane2: 'Old software kept read-only, available for consultation, for thirty days',
      band: 'One go criterion missing: no-go. The old software reopens on Sunday, the freeze sheets are entered, and another date is set.',
      line1: 'Every step of the weekend has already been done three times on a copy: only the date is new.',
      line2: 'The go is decided on criteria written in advance: zero gap, twenty correct documents, every role logged in.',
      note: 'Constructed example · fictitious times, counts and documents.',
    },
    garde: {
      title: 'Who keeps what: five things that move to your side',
      alt: 'Five things move from the integrator’s side to the company’s side: the database, hosted in the company’s name with a restore tested; the custom module code, in the company’s repository with its history; the admin accounts, in the company’s name, the integrator having an account the company can close; the documentation of the configuration and of the procedures per role; the migration scripts. Every transfer is checked on go-live day.',
      header: 'Constructed example · what goes into the contract and is checked on go-live day',
      have: 'already yours', ask: 'require it in the contract',
      left: 'With the integrator, during the project',
      right: 'With the company, written in the contract',
      items: [
        { name: 'The database', sub: 'hosted in your name, a restore tested in front of you', before: 'on the integrator’s server' },
        { name: 'The custom module code', sub: 'in your repository, with its full history', before: 'on the developers’ machines' },
        { name: 'The admin accounts', sub: 'in your name; the integrator has its own, you can close it', before: 'one account, the integrator’s' },
        { name: 'The documentation', sub: 'configuration, procedures per role, go-live plan', before: 'in the project manager’s head' },
        { name: 'The migration scripts', sub: 'reused when a depot joins the ERP', before: 'thrown away after go-live' },
      ],
      band: 'These five points are checked on go-live day, not on the day you want to change integrator.',
      line1: 'Without the database and the code, another team can neither fix nor extend: you stay tied to a single provider.',
      line2: 'A backup that has never been restored is not a backup: have one restored, once, in front of you.',
      note: 'Constructed example · list to adapt to your contract.',
    },
  },
  ar: {
    reprise: {
      loc: 'ar',
      title: 'ثلاث تجارب لنقل البيانات: الفوارق تنزل إلى الصفر',
      alt: 'ثلاث تجارب لنقل البيانات على نسخة من قاعدة البيانات، لدى موزِّع لديه 3412 صنفاً و1186 زبوناً و5240 سطر مخزون. التجربة الأولى، قبل الانتقال بستة أسابيع: 212 صنفاً و87 زبوناً و438 سطر مخزون فيها فارق، أي 737 في المجموع، واستيراد في تسع ساعات وأربعين دقيقة. التجربة الثانية، قبل ثلاثة أسابيع: 31 و9 و64 فارقاً، أي 104، واستيراد في أربع ساعات وعشر دقائق. التجربة الثالثة، قبل أسبوع: صفر فارق في الأعداد الثلاثة، واستيراد في ساعتين وخمس وثلاثين دقيقة.',
      header: 'مثال مركَّب · موزِّع بمستودعين · المصدر: البرنامج القديم والجداول · الهدف: نسخة من نظام ERP الجديد',
      rows: ['الأصناف', 'الزبائن', 'أسطر المخزون'],
      gap: 'الفارق',
      reh: [
        { title: 'التجربة الأولى', sub: 'قبل الانتقال بستة أسابيع', dur: 'الاستيراد: 9 ساعات و40 دقيقة', total: 'مجموع الفوارق: 737' },
        { title: 'التجربة الثانية', sub: 'قبل ثلاثة أسابيع', dur: 'الاستيراد: 4 ساعات و10 دقائق', total: 'مجموع الفوارق: 104' },
        { title: 'التجربة الثالثة', sub: 'قبل أسبوع', dur: 'الاستيراد: ساعتان و35 دقيقة', total: 'صفر فارق: تاريخ الانتقال محدَّد' },
      ],
      reasons: [
        ['وحدة ناقصة، مراجع مكرَّرة', 'بطاقات مكرَّرة، عناوين ناقصة', 'صنف غير موجود، كمية سالبة'],
        ['وحدات التعبئة', 'بطاقتان دُمجتا خطأً', 'دفعات دون تاريخ'],
        ['الأعداد متطابقة', 'الأعداد متطابقة', 'الكمية الإجمالية متطابقة'],
      ],
      band: 'لكل فارق سبب يُصحَّح من المصدر. ولا يُحدَّد تاريخ الانتقال إلا بعد تجربة كاملة بصفر فارق.',
      tiles: [
        { big: '737 ← 104 ← 0', l1: 'الفوارق بين القديم والجديد، في كل تجربة', l2: 'الأصناف، الزبائن، أسطر المخزون' },
        { big: 'الاستيراد: من 580 إلى 155 دقيقة', l1: 'مدة الاستيراد، مقيسة في كل تجربة', l2: 'العطلة تُبنى على ساعتين و35 دقيقة' },
        { big: 'التجربة الرابعة = الانتقال', l1: 'الخطوات نفسها، والبرنامج النصي نفسه، فعلياً', l2: 'لا ارتجال مساء الخميس', hot: true },
      ],
      line1: 'التجربة هي الخطوة الحقيقية على نسخة: تصدير، ثم استيراد، ثم عدّ في الجهتين.',
      line2: 'الأعداد يجب أن تتطابق سطراً بسطر: الأصناف، الزبائن، أسطر المخزون، والكمية الإجمالية في المخزون.',
      note: 'مثال مركَّب · موزِّع وملفات وفوارق خيالية.',
    },
    bascule: {
      title: 'عطلة الانتقال، من الخميس على الرابعة إلى الأحد',
      alt: 'عطلة الانتقال في أربعة أعمدة. الخميس: تجميد البرنامج القديم على الرابعة مساءً، التصدير الأخير على الخامسة، الاستيراد على السابعة. الجمعة: الأعداد الثلاثة على التاسعة صباحاً، عدّ 120 صنفاً في المستودع على الحادية عشرة، اعتماد مخزون الافتتاح على الثالثة. السبت: تجربة عشرين وثيقة حقيقية على التاسعة، تصحيحات وتجربة ثانية على الواحدة، قرار الانطلاق أو التأجيل على الرابعة، الحسابات والطابعات على السادسة. الأحد: أولى الطلبيات على الثامنة، أولى الفواتير على العاشرة، أول حصيلة على الرابعة. الرجوع إلى القديم ممكن حتى قرار الانطلاق، والبرنامج القديم يبقى للاطلاع فقط.',
      header: 'مثال مركَّب · في الجزائر العطلة الأسبوعية الجمعة والسبت: التجميد يوم الخميس، والفواتير يوم الأحد',
      days: [{ name: 'الخميس', sub: 'آخر يوم' }, { name: 'الجمعة', sub: 'عطلة' }, { name: 'السبت', sub: 'عطلة' }, { name: 'الأحد', sub: 'أول يوم' }],
      cards: [
        { day: 0, time: I('16:00'), label: 'تجميد البرنامج القديم', sub: 'للقراءة فقط، والإدخالات المتأخرة على الورق' },
        { day: 0, time: I('17:00'), label: 'التصدير الأخير', sub: 'الأصناف، الزبائن، المخزون، الطلبيات المفتوحة' },
        { day: 0, time: I('19:00'), label: 'الاستيراد', sub: 'برنامج التجربة الثالثة، ساعتان و35 دقيقة' },
        { day: 1, time: I('09:00'), label: 'الأعداد الثلاثة', sub: 'الأصناف والزبائن وأسطر المخزون: فارق 0' },
        { day: 1, time: I('11:00'), label: 'العدّ في المستودع', sub: '120 صنفاً عشوائياً، الشاشة = الرف' },
        { day: 1, time: I('15:00'), label: 'اعتماد مخزون الافتتاح', sub: 'بتوقيع مسؤول المستودع' },
        { day: 2, time: I('09:00'), label: 'عشرون وثيقة حقيقية', sub: 'طلبيات، تسليمات، فواتير، استلامات' },
        { day: 2, time: I('13:00'), label: 'تصحيحات، تجربة ثانية', sub: 'وثيقتان أُعيدتا، عشرون من عشرين' },
        { day: 2, time: I('16:00'), label: 'الانطلاق أو التأجيل', sub: 'معايير مكتوبة، وشخص واحد يقرر', accent: true },
        { day: 2, time: I('18:00'), label: 'الحسابات، الصلاحيات، الطابعات', sub: 'كل دور يتصل مرة واحدة' },
        { day: 3, time: I('08:00'), label: 'أولى الطلبيات', sub: 'المُدمِج حاضر في الموقع' },
        { day: 3, time: I('10:00'), label: 'أولى الفواتير', sub: 'تُقارَن بالنموذج القديم' },
        { day: 3, time: I('16:00'), label: 'أول حصيلة', sub: 'الحوادث مسجَّلة، ومهلة الرد محترمة' },
      ],
      lane1: 'الرجوع ممكن حتى قرار الانطلاق: البرنامج القديم يُفتَح كما كان عند التجميد',
      lane2: 'البرنامج القديم يبقى للقراءة فقط، متاحاً للاطلاع، مدة ثلاثين يوماً',
      band: 'إذا نقص معيار واحد: تأجيل. البرنامج القديم يُفتَح يوم الأحد، تُنقَل إليه أوراق التجميد، ويُحدَّد تاريخ آخر.',
      line1: 'كل خطوة في العطلة نُفِّذت ثلاث مرات على نسخة: الجديد هو التاريخ فقط.',
      line2: 'قرار الانطلاق يُتَّخذ على معايير مكتوبة مسبقاً: صفر فارق، عشرون وثيقة صحيحة، وكل دور متصل.',
      note: 'مثال مركَّب · مواقيت وأعداد ووثائق خيالية.',
    },
    garde: {
      title: 'من يحتفظ بماذا: خمسة أشياء تنتقل إلى جهتكم',
      alt: 'خمسة أشياء تنتقل من جهة المُدمِج إلى جهة المؤسسة: قاعدة البيانات، مستضافة باسم المؤسسة مع استرجاع مجرَّب؛ كود الوحدات المطوَّرة على المقاس، في مستودع المؤسسة مع تاريخه؛ حسابات المدير، باسم المؤسسة، وللمُدمِج حساب تستطيع إغلاقه؛ توثيق الإعدادات والإجراءات حسب الدور؛ وبرامج نقل البيانات. وكل انتقال يُتحقَّق منه يوم الانطلاق.',
      header: 'مثال مركَّب · ما يُكتَب في العقد ويُتحقَّق منه يوم الانطلاق',
      have: 'عندكم من قبل', ask: 'يُشترَط في العقد',
      left: 'عند المُدمِج، أثناء المشروع',
      right: 'عند المؤسسة، مكتوب في العقد',
      items: [
        { name: 'قاعدة البيانات', sub: 'مستضافة باسمكم، واسترجاع مجرَّب أمامكم', before: 'على خادم المُدمِج' },
        { name: 'كود الوحدات على المقاس', sub: 'في مستودعكم، مع تاريخه كاملاً', before: 'على أجهزة المطوّرين' },
        { name: 'حسابات المدير', sub: 'باسمكم؛ وللمُدمِج حسابه، وأنتم تغلقونه', before: 'حساب واحد، حساب المُدمِج' },
        { name: 'التوثيق', sub: 'الإعدادات، الإجراءات حسب الدور، خطة الانتقال', before: 'في ذهن رئيس المشروع' },
        { name: 'برامج نقل البيانات', sub: 'تُستعمَل من جديد حين ينضم مستودع إلى النظام', before: 'تُرمى بعد الانطلاق' },
      ],
      band: 'هذه النقاط الخمس يُتحقَّق منها يوم الانطلاق، لا يوم تريدون تغيير المُدمِج.',
      line1: 'دون قاعدة البيانات ودون الكود، لا يستطيع فريق آخر أن يصحّح أو يطوّر: تبقون مرتبطين بمزوّد واحد.',
      line2: 'النسخة الاحتياطية التي لم تُسترجَع أبداً ليست نسخة احتياطية: اطلبوا استرجاع واحدة، مرة واحدة، أمامكم.',
      note: 'مثال مركَّب · قائمة تُكيَّف مع عقدكم.',
    },
  },
};

// Reader controls (src/components/blog/Visual.jsx): a rehearsal picker on reprise, holdings toggles on garde.
const listFr = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0]);
const listEn = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]);
const listAr = (a) => (a.length > 1 ? a.slice(0, -1).join('، ') + ' و' + a[a.length - 1] : a[0]);
function holdings(label, options, names, last, join, ask, done) {
  return {
    type: 'toggles', label, options: HOLD.map((value, i) => ({ value, label: options[i], on: false })),
    readout: (st) => { const miss = HOLD.filter((k) => !st[k]).map((k) => names[k]); return miss.length ? ask + join([...miss, last]) + '.' : done; },
  };
}
export const CONTROLS = {
  fr: {
    reprise: { type: 'choice', label: 'Voir la répétition', default: '1', options: [{ value: '1', label: 'Répétition 1' }, { value: '2', label: 'Répétition 2' }, { value: '3', label: 'Répétition 3' }],
      readout: (v) => ({
        1: 'Répétition 1, six semaines avant : 212 articles, 87 clients et 438 lignes de stock encore différents, import en 9 h 40 ; on corrige la source, pas le fichier importé.',
        2: 'Répétition 2, trois semaines avant : 31 articles, 9 clients et 64 lignes de stock encore différents, import en 4 h 10 ; on corrige la source, pas le fichier importé.',
        3: 'Répétition 3, une semaine avant : zéro écart sur les trois comptes, import en 2 h 35 ; la date de bascule peut être fixée.',
      })[v] },
    garde: holdings('Ce que vous détenez aujourd’hui', ['Accès à la base', 'Code des modules spécifiques', 'Comptes administrateur', 'Documentation'],
      { db: 'l’accès complet à la base de données, avec une restauration essayée devant vous', code: 'le code des modules spécifiques dans un dépôt à votre nom', admin: 'des comptes administrateur à votre nom', doc: 'la documentation du paramétrage et des procédures par rôle' },
      'les scripts de reprise', listFr, 'À exiger au contrat : ',
      'Vous détenez déjà l’essentiel : ajoutez au contrat les scripts de reprise, et vérifiez le jour du démarrage que tout est toujours à votre nom.'),
  },
  en: {
    reprise: { type: 'choice', label: 'Show rehearsal', default: '1', options: [{ value: '1', label: 'Rehearsal 1' }, { value: '2', label: 'Rehearsal 2' }, { value: '3', label: 'Rehearsal 3' }],
      readout: (v) => ({
        1: 'Rehearsal 1, six weeks before: 212 items, 87 customers and 438 stock lines still different, import in 9 h 40; you fix the source, not the imported file.',
        2: 'Rehearsal 2, three weeks before: 31 items, 9 customers and 64 stock lines still different, import in 4 h 10; you fix the source, not the imported file.',
        3: 'Rehearsal 3, one week before: zero gap on all three counts, import in 2 h 35; the go-live date can be set.',
      })[v] },
    garde: holdings('What you hold today', ['Database access', 'Custom module code', 'Admin accounts', 'Documentation'],
      { db: 'full access to the database, with a restore tested in front of you', code: 'the custom module code in a repository in your name', admin: 'admin accounts in your name', doc: 'documentation of the configuration and of the procedures per role' },
      'the migration scripts', listEn, 'Require in the contract: ',
      'You already hold the essentials: add the migration scripts to the contract, and check on go-live day that everything is still in your name.'),
  },
  ar: {
    reprise: { type: 'choice', label: 'اعرض التجربة', default: '1', options: [{ value: '1', label: 'التجربة الأولى' }, { value: '2', label: 'التجربة الثانية' }, { value: '3', label: 'التجربة الثالثة' }],
      readout: (v) => ({
        1: 'التجربة الأولى، قبل ستة أسابيع: 212 صنفاً و87 زبوناً و438 سطر مخزون ما زالت مختلفة، والاستيراد في تسع ساعات وأربعين دقيقة؛ نصحّح المصدر، لا الملف المستورَد.',
        2: 'التجربة الثانية، قبل ثلاثة أسابيع: 31 صنفاً و9 زبائن و64 سطر مخزون ما زالت مختلفة، والاستيراد في أربع ساعات وعشر دقائق؛ نصحّح المصدر، لا الملف المستورَد.',
        3: 'التجربة الثالثة، قبل أسبوع: صفر فارق في الأعداد الثلاثة، والاستيراد في ساعتين وخمس وثلاثين دقيقة؛ يمكن تحديد تاريخ الانتقال.',
      })[v] },
    garde: holdings('ما تملكونه اليوم', ['الوصول إلى القاعدة', 'كود الوحدات الخاصة', 'حسابات المدير', 'التوثيق'],
      { db: 'الوصول الكامل إلى قاعدة البيانات، مع استرجاع مجرَّب أمامكم', code: 'كود الوحدات الخاصة في مستودع باسمكم', admin: 'حسابات مدير باسمكم', doc: 'توثيق الإعدادات والإجراءات حسب الدور' },
      'برامج نقل البيانات', listAr, 'اشترطوا في العقد: ',
      'تملكون الأساس من قبل: أضيفوا إلى العقد برامج نقل البيانات، وتحقّقوا يوم الانطلاق من أن كل شيء ما زال باسمكم.'),
  },
};
