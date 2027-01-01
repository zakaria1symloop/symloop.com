import { coverArt, notes, erreur, outils, points, frappe, notesControls, erreurControls, outilsControls, pointsControls, frappeControls, STRINGS as SS } from './custom/poupees-gigognes.mjs';
import { listNotes, listErreur, listOutils, listPoints, listFrappe } from './custom/poupees-gigognes-strings.mjs';
export const slug = 'application-mesure-surface-distance-algerie-2027-largeur-hauteur-photo-plan-gps-commande-juste';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (m²|mm|cm|m)(?![a-zà-ÿ])/g, `$1${N}$2`);
const T = {
  fr: {
    notes: nb(`Figure 1 · 34 fenêtres, quatre façons de les noter. Stores couchés/questions posées sur place · ${listNotes('fr')}. Exemple construit.`),
    outils: nb(`Figure 2 · Ce que valent 4,9 m d’écart de position, à un seul bout, sur cinq longueurs · ${listOutils('fr')}. Tailles construites ; 4,9 m : GPS.gov, lu le 1er janvier 2027.`),
    erreur: nb(`Figure 3 · Une pièce de 24 m². Erreur sur chaque côté : surface lue en m²/boîtes commandées · ${listErreur('fr')}. Exemple construit.`),
    points: nb(`Figure 4 · 34 autres ouvertures. Points par largeur : stores qui coincent/mesures à prendre · ${listPoints('fr')}. Exemple construit.`),
    frappe: nb(`Figure 5 · 34 fenêtres, 68 nombres, cinq passages. Passages reliés : nombres retapés · ${listFrappe('fr')}. Exemple construit.`),
  },
  en: {
    notes: `Figure 1 · 34 windows, four ways to write them down. Blinds made sideways/questions asked on site · ${listNotes('en')}. Constructed example.`,
    outils: `Figure 2 · What a 4.9 m location error, at one end only, is worth on five lengths · ${listOutils('en')}. Constructed sizes; 4.9 m: GPS.gov, read on 1 January 2027.`,
    erreur: `Figure 3 · A room of 24 m². Error on each side: area read in m²/boxes ordered · ${listErreur('en')}. Constructed example.`,
    points: `Figure 4 · 34 other openings. Points on each width: blinds that jam/measurements to take · ${listPoints('en')}. Constructed example.`,
    frappe: `Figure 5 · 34 windows, 68 numbers, five passages. Passages connected: numbers retyped · ${listFrappe('en')}. Constructed example.`,
  },
  ar: {
    notes: `الشكل 1 · 34 فتحة وأربع طرق لكتابتها. الستائر المعكوسة/الأسئلة المطروحة في الموقع · ${listNotes('ar')}. مثال مركّب.`,
    outils: `الشكل 2 · ما يساويه خطأ موقع قدره 4.9 متر في طرف واحد أمام خمسة أطوال · ${listOutils('ar')}. المقاسات مركّبة، وقيمة الخطأ من GPS.gov، قُرئت في الأول من جانفي 2027.`,
    erreur: `الشكل 3 · غرفة مساحتها 24 متراً مربعاً. الخطأ في كل ضلع: المساحة المقروءة/الصناديق المطلوبة · ${listErreur('ar')}. مثال مركّب.`,
    points: `الشكل 4 · 34 فتحة أخرى. عدد النقاط في كل عرض: الستائر العالقة/القياسات التي يجب أخذها · ${listPoints('ar')}. مثال مركّب.`,
    frappe: `الشكل 5 · 34 فتحة و68 رقماً وخمسة انتقالات. الانتقالات المربوطة: الأرقام المعاد كتابتها · ${listFrappe('ar')}. مثال مركّب.`,
  },
};
const DRAW = { notes: [notes, notesControls], outils: [outils, outilsControls], erreur: [erreur, erreurControls], points: [points, pointsControls], frappe: [frappe, frappeControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
