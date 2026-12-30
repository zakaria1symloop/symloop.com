import { coverArt, sonnette, calendrier, duree, journee, proteger, sonnetteControls, calendrierControls, dureeControls, journeeControls, protegerControls, STRINGS as SS } from './custom/vitre-savonneuse.mjs';
import { LIBRES, SERIE, DU, MAL, DEM, PR, SOUCI, listSonnette, listCalendrier, listDuree, listJournee, listProteger } from './custom/vitre-savonneuse-strings.mjs';
export const slug = 'application-femme-de-menage-algerie-2027-menage-a-domicile-meme-personne-cles-remplacement';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const worries = SOUCI.client.length;
const T = {
  fr: {
    sonnette: nb(`Figure 1 · Une maison, ${LIBRES.length} lundis, trois règles pour choisir la personne. Personnes entrées / visites faites / fois où la maison est expliquée · ${listSonnette('fr')}. Exemple construit.`),
    calendrier: nb(`Figure 3 · « On passe au mercredi », demandé en semaine ${SERIE.demande} d’une série de ${SERIE.n} visites. Visites déplacées / visites passées réécrites / mercredis sans la personne habituelle / messages · ${listCalendrier('fr')}. Exemple construit.`),
    duree: nb(`Figure 2 · ${DU.length} questions du formulaire, ${MAL.length} malentendus possibles le premier jour. Malentendus évités par chaque question · ${listDuree('fr')}. Trois échappent à toutes les questions. Exemple construit.`),
    journee: nb(`Figure 4 · ${DEM.length} demandes pour une même journée, et le trajet le plus long accepté entre deux maisons. Minutes acceptées : visites · travail · minutes de trajet · minutes d’attente | ${listJournee('fr')}. Exemple construit, toutes les journées possibles essayées.`),
    proteger: nb(`Figure 5 · ${PR.length} protections, ${worries} inquiétudes pour la personne qui ouvre sa porte et ${worries} pour la personne qui entre. Réponses données par chaque protection seule, côté client / côté agent de ménage · ${listProteger('fr')}. Exemple construit.`),
  },
  en: {
    sonnette: `Figure 1 · One home, ${LIBRES.length} Mondays, three rules for choosing the person. People who entered / visits done / times the home was explained · ${listSonnette('en')}. Constructed example.`,
    calendrier: `Figure 3 · “Let us move it to Wednesday”, asked in week ${SERIE.demande} of a series of ${SERIE.n} visits. Visits moved / past visits rewritten / Wednesdays without the usual person / messages · ${listCalendrier('en')}. Constructed example.`,
    duree: `Figure 2 · ${DU.length} questions of the form, ${MAL.length} possible misunderstandings on the first day. Misunderstandings avoided by each question · ${listDuree('en')}. Three are not avoided by any question. Constructed example.`,
    journee: `Figure 4 · ${DEM.length} requests for the same day, and the longest trip accepted between two homes. Minutes accepted: visits · work · minutes of travel · minutes of waiting | ${listJournee('en')}. Constructed example, every possible day tried.`,
    proteger: `Figure 5 · ${PR.length} protections, ${worries} worries for the person who opens their door and ${worries} for the person who enters. Answers given by each protection on its own, client side / cleaner side · ${listProteger('en')}. Constructed example.`,
  },
  ar: {
    sonnette: `الشكل 1 · منزل واحد، و${LIBRES.length} يوم اثنين، وثلاث قواعد لاختيار الشخص. من دخلوا المنزل / الزيارات المنجزة / مرات شرح المنزل · ${listSonnette('ar')}. مثال مركّب.`,
    calendrier: `الشكل 3 · «ننقلها إلى الأربعاء»، طُلبت في الأسبوع الخامس من سلسلة فيها ${SERIE.n} زيارة. الزيارات المنقولة / الزيارات الماضية المعدّلة / أيام الأربعاء دون عامل التنظيف المعتاد / الرسائل · ${listCalendrier('ar')}. مثال مركّب.`,
    duree: `الشكل 2 · ستة أسئلة في الاستمارة، و${MAL.length} سوء فهم ممكناً في اليوم الأول. ما يتفاداه كل سؤال · ${listDuree('ar')}. وثلاث حالات لا يكشفها أي سؤال. مثال مركّب.`,
    journee: `الشكل 4 · ثمانية طلبات في اليوم نفسه، وأطول تنقّل مقبول بين منزلين. الدقائق المقبولة: الزيارات · العمل · دقائق التنقّل · دقائق الانتظار | ${listJournee('ar')}. مثال مركّب، جُرّبت فيه كل الأيام الممكنة.`,
    proteger: `الشكل 5 · سبع حمايات، وسبعة هواجس لدى من يفتح بابه، وسبعة لدى من يدخل. ما تجيب عنه كل حماية وحدها، من جهة الزبون / من جهة عامل التنظيف · ${listProteger('ar')}. مثال مركّب.`,
  },
};
const DRAW = { sonnette: [sonnette, sonnetteControls], duree: [duree, dureeControls], calendrier: [calendrier, calendrierControls], journee: [journee, journeeControls], proteger: [proteger, protegerControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
