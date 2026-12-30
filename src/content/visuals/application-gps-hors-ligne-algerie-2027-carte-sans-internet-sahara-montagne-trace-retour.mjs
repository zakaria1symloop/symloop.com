import { coverArt, niveaux, formes, points, alertes, sac, niveauxControls, formesControls, pointsControls, alertesControls, sacControls, STRINGS as SS } from './custom/puzzle-sur-la-table.mjs';
import { ROUTE_KM, DETOUR_KM, DEMANDES, KO, listNiveaux, listFormes, listPoints, listAlertes, listSac } from './custom/puzzle-sur-la-table-strings.mjs';
export const slug = 'application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    niveaux: nb(`Figure 1 · Un rectangle de 60 km sur 40 km. Niveau : morceaux à ce niveau/total depuis le niveau 6/mètres par pixel/Mo à ${KO} ko le morceau · ${listNiveaux('fr')}. Calcul réel, région et poids construits.`),
    formes: nb(`Figure 2 · ${ROUTE_KM} km d’itinéraire, ${DETOUR_KM} km de détour. Km d’itinéraire avec carte détaillée/km de détour avec carte/pièces enregistrées · ${listFormes('fr')}. Exemple construit.`),
    points: nb(`Figure 3 · Un chemin de 12,0 km. Points enregistrés/km annoncés/écart en km · ${listPoints('fr')}. Exemple construit.`),
    alertes: nb(`Figure 4 · La même marche, quatre règles. Fausses alertes/mètres parcourus avant la vraie alerte · ${listAlertes('fr')}. Exemple construit.`),
    sac: nb(`Figure 5 · Cinq choses à enregistrer, ${DEMANDES.length} questions. Questions résolues par cette chose seule/taille en Mo · ${listSac('fr')}. Exemple construit.`),
  },
  en: {
    niveaux: `Figure 1 · A rectangle of 60 km by 40 km. Level: tiles at this level/total since level 6/metres per pixel/MB at ${KO} kB a tile · ${listNiveaux('en')}. Real arithmetic, constructed region and weight.`,
    formes: `Figure 2 · A ${ROUTE_KM} km route, a ${DETOUR_KM} km detour. Km of the route with a detailed map/km of the detour with a map/pieces saved · ${listFormes('en')}. Constructed example.`,
    points: `Figure 3 · A path of 12.0 km. Points recorded/km shown/difference in km · ${listPoints('en')}. Constructed example.`,
    alertes: `Figure 4 · The same walk, four rules. False alerts/metres walked before the real alert · ${listAlertes('en')}. Constructed example.`,
    sac: `Figure 5 · Five things to save, ${DEMANDES.length} questions. Questions answered by this thing alone/size in MB · ${listSac('en')}. Constructed example.`,
  },
  ar: {
    niveaux: `الشكل 1 · مستطيل من 60 كيلومتراً على 40. المستوى: المربعات في هذا المستوى/المجموع منذ المستوى السادس/متر لكل بكسل/الحجم بالميغابايت إذا كان وزن المربع ${KO} كيلوبايت · ${listNiveaux('ar')}. حساب حقيقي، والمنطقة والوزن من مثال مركّب.`,
    formes: `الشكل 2 · مسار من ${ROUTE_KM} كيلومتراً وطريق بديل من تسعة كيلومترات. كيلومترات المسار بخريطة مفصّلة/كيلومترات الطريق البديل بخريطة/القطع المحفوظة · ${listFormes('ar')}. مثال مركّب.`,
    points: `الشكل 3 · مسار طوله 12.0 كيلومتر، ونقطة كل مدة. النقاط المسجّلة/الطول المعروض بالكيلومتر ثم الفرق · ${listPoints('ar')}. مثال مركّب.`,
    alertes: `الشكل 4 · المشي نفسه وأربع قواعد. التنبيهات الخاطئة/الأمتار قبل التنبيه الصحيح · ${listAlertes('ar')}. مثال مركّب.`,
    sac: `الشكل 5 · خمسة أشياء تُحفظ وعشرة أسئلة. الأسئلة التي يجيب عنها هذا الشيء وحده/الحجم بالميغابايت · ${listSac('ar')}. مثال مركّب.`,
  },
};
const DRAW = { niveaux: [niveaux, niveauxControls], formes: [formes, formesControls], points: [points, pointsControls], alertes: [alertes, alertesControls], sac: [sac, sacControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
