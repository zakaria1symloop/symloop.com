import { coverArt, moments, arrondi, signal, minuteur, informations, momentsControls, arrondiControls, signalControls, minuteurControls, informationsControls, STRINGS as SS } from './custom/atelier-de-bougies.mjs';
import { JOUR, VINGT, REEL, PROJETS, MINUTEURS, QUESTIONS, heures, minuteur as minuteurOf, listMoments, listArrondi, listSignal, listMinuteur, listInfo } from './custom/atelier-de-bougies-strings.mjs';
export const slug = 'logiciel-de-suivi-du-temps-algerie-2027-feuille-de-temps-heures-par-client-et-par-projet';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const vrai = minuteurOf('garder').vrai;
const T = {
  fr: {
    moments: nb(`Figure 1 · Une journée de ${JOUR.length} activités pour quatre clients. Activités notées/minutes chez le mauvais client · ${listMoments('fr')}. Exemple construit ; la règle d’oubli est la nôtre.`),
    arrondi: nb(`Figure 2 · ${VINGT.length} activités, ${REEL} minutes réelles. Pas : total au plus proche/activités à zéro/total vers le haut · ${listArrondi('fr')}. Exemple construit.`),
    signal: nb(`Figure 3 · ${PROJETS.length} projets, un signal en part des heures vendues. À temps/pour rien/trop tard · ${listSignal('fr')}. Exemple construit.`),
    minuteur: nb(`Figure 4 · ${MINUTEURS.length} minuteurs, ${heures('fr', vrai)} de vrai travail. Heures en trop/heures perdues/questions · ${listMinuteur('fr')}. Exemple construit.`),
    informations: nb(`Figure 5 · Six informations, ${QUESTIONS.length} questions. Questions qui ont leur réponse/informations sans usage · ${listInfo('fr')}. Exemple construit.`),
  },
  en: {
    moments: `Figure 1 · A day of ${JOUR.length} activities for four clients. Activities noted/minutes under the wrong client · ${listMoments('en')}. Constructed example; the rule of forgetting is ours.`,
    arrondi: `Figure 2 · ${VINGT.length} activities, ${REEL} real minutes. Step: total to the nearest/activities at zero/total always up · ${listArrondi('en')}. Constructed example.`,
    signal: `Figure 3 · ${PROJETS.length} projects, a warning set as a share of the hours sold. In time/needless/too late · ${listSignal('en')}. Constructed example.`,
    minuteur: `Figure 4 · ${MINUTEURS.length} timers, ${heures('en', vrai)} of real work. Hours too many/hours lost/questions · ${listMinuteur('en')}. Constructed example.`,
    informations: `Figure 5 · Six pieces of information, ${QUESTIONS.length} questions. Questions answered/pieces with no use · ${listInfo('en')}. Constructed example.`,
  },
  ar: {
    moments: `الشكل 1 · يوم من ${JOUR.length} نشاطاً لأربعة عملاء. الأنشطة المسجّلة/الدقائق لدى العميل الخطأ · ${listMoments('ar')}. مثال مركّب، وقاعدة النسيان من وضعنا.`,
    arrondi: `الشكل 2 · ${VINGT.length} نشاطاً، والمدة الحقيقية ${REEL} دقيقة. الخطوة بالدقائق: المجموع إلى الأقرب/أنشطة صارت صفراً/المجموع إلى الأعلى · ${listArrondi('ar')}. مثال مركّب.`,
    signal: `الشكل 3 · ستة مشاريع، وتنبيه محدد بنسبة من الساعات المتفق عليها. في الوقت المناسب/بلا داعٍ/بعد فوات الأوان · ${listSignal('ar')}. مثال مركّب.`,
    minuteur: `الشكل 4 · خمسة مؤقّتات، والعمل الحقيقي ${heures('ar', vrai)}. ساعات زائدة/ساعات ضائعة/أسئلة · ${listMinuteur('ar')}. مثال مركّب.`,
    informations: `الشكل 5 · ست معلومات وثمانية أسئلة. أسئلة وجدت جواباً/معلومات بلا فائدة · ${listInfo('ar')}. مثال مركّب.`,
  },
};
const DRAW = { moments: [moments, momentsControls], arrondi: [arrondi, arrondiControls], signal: [signal, signalControls], minuteur: [minuteur, minuteurControls], informations: [informations, informationsControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
