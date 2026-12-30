import { coverArt, route, largeur, minute, erreur, quota, routeControls, largeurControls, minuteControls, erreurControls, quotaControls, STRINGS as SS } from './custom/casse.mjs';
import { nf, ASK, EVERY, MAKES, SHEET, PLACES, WRONG, RIGHT, ALL, SORT, STOPS, HEAD, len, listRoute, listLargeur, listMinute, listErreur, listQuota } from './custom/casse-strings.mjs';
export const slug = 'creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    route: nb(`Figure 1 · Une galée = un arrêt, une galée retournée = un arrêt sauté. Arrêts sur ${STOPS.length} selon le genre, ${listRoute('fr')}. À vous de régler la route de chaque genre. Exemple construit.`),
    largeur: nb(`Figure 2 · Un petit plomb = un caractère, espaces comprises. Titre de ${len(HEAD.fr)} caractères. Place, puis largeur / caractères lus / titre réécrit, ${listLargeur('fr')}. Les largeurs changent avec le téléphone, la police et le service. Exemple construit.`),
    minute: nb(`Figure 3 · Une feuille = ${nf('fr', SHEET)} questions. Une page fabriquée pose ${ASK} questions. Lecteurs, puis questions quand la page est refaite pour chaque personne, ${listMinute('fr')}. Page préparée, refaite toutes les ${EVERY} secondes : ${nf('fr', ASK * MAKES)}, toujours. Exemple construit.`),
    erreur: nb(`Figure 4 · Le chiffre faux est ${WRONG}, le juste est ${RIGHT}. ${PLACES.length} endroits, l’article est corrigé à la main. Endroits corrigés ou suivis par chaque fonction, ${listErreur('fr')}. Un message envoyé est suivi, pas effacé. Exemple construit.`),
    quota: nb(`Figure 5 · Un plomb = ${SORT} personnes, ${nf('fr', ALL)} en un mois. Articles libres, puis personnes qui rencontrent la limite, ${listQuota('fr')}. Exemple construit.`),
  },
  en: {
    route: `Figure 1 · One galley = one stop, a galley turned over = a stop skipped. Stops out of ${STOPS.length} by kind of text, ${listRoute('en')}. The route of each kind is yours to set. Constructed example.`,
    largeur: `Figure 2 · One small sort = one character, spaces included. Headline of ${len(HEAD.en)} characters. Place, then width / characters read / rewritten headline, ${listLargeur('en')}. Widths change with the phone, the font and the service. Constructed example.`,
    minute: `Figure 3 · One sheet = ${nf('en', SHEET)} questions. One page made asks ${ASK} questions. Readers, then questions when the page is rebuilt for each person, ${listMinute('en')}. Page prepared, remade every ${EVERY} seconds: ${nf('en', ASK * MAKES)}, always. Constructed example.`,
    erreur: `Figure 4 · The wrong figure is ${WRONG}, the right one is ${RIGHT}. ${PLACES.length} places, the article is corrected by hand. Places put right or followed up by each function, ${listErreur('en')}. A sent message is followed, not erased. Constructed example.`,
    quota: `Figure 5 · One sort = ${SORT} people, ${nf('en', ALL)} in a month. Free articles, then people who meet the limit, ${listQuota('en')}. Constructed example.`,
  },
  ar: {
    route: `الشكل 1 · اللوح الواحد محطة، واللوح المقلوب محطة متجاوزة. عدد المحطات من أصل ${STOPS.length} بحسب النوع، ${listRoute('ar')}. ومسار كل نوع تضبطه أنت. مثال مركّب.`,
    largeur: `الشكل 2 · كل قطعة رصاص صغيرة حرف واحد، مع المسافات. في العنوان ${len(HEAD.ar)} حرفاً. المكان، ثم العرض / الأحرف المقروءة / العنوان المكتوب من جديد، ${listLargeur('ar')}. ويتغيّر العرض بحسب الهاتف والخط والخدمة. مثال مركّب.`,
    minute: `الشكل 3 · الورقة الواحدة ${nf('ar', SHEET)} سؤال. كل صفحة تُصنع تطرح ${ASK} سؤالاً. عدد القرّاء، ثم الأسئلة حين يُعاد بناء الصفحة لكل شخص، ${listMinute('ar')}. أما الصفحة المحضَّرة التي تُعاد كل ${EVERY} ثوانٍ: ${nf('ar', ASK * MAKES)} دائماً. مثال مركّب.`,
    erreur: `الشكل 4 · الرقم الخاطئ ${WRONG}، والصحيح ${RIGHT}. عدد الأماكن ${PLACES.length}، والمقال يُصحَّح باليد. الأماكن التي تصحّحها كل وظيفة أو تُتبعها بتصحيح، ${listErreur('ar')}. الرسالة المرسلة نُتبعها بتصحيح ولا نمحوها. مثال مركّب.`,
    quota: `الشكل 5 · القطعة الواحدة ${SORT} قرّاء، وعددهم ${nf('ar', ALL)} في شهر. المقالات المجانية، ثم من يصلون إلى الحد، ${listQuota('ar')}. مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      route: { svg: route(e.route, rtl), caption: t.route, alt: e.route.alt, controls: routeControls(locale) },
      largeur: { svg: largeur(e.largeur, rtl), caption: t.largeur, alt: e.largeur.alt, controls: largeurControls(locale) },
      minute: { svg: minute(e.minute, rtl), caption: t.minute, alt: e.minute.alt, controls: minuteControls(locale) },
      erreur: { svg: erreur(e.erreur, rtl), caption: t.erreur, alt: e.erreur.alt, controls: erreurControls(locale) },
      quota: { svg: quota(e.quota, rtl), caption: t.quota, alt: e.quota.alt, controls: quotaControls(locale) },
    },
  };
}
