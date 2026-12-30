import { coverArt, seuil, photo, test, lieu, liste, seuilControls, photoControls, testControls, lieuControls, listeControls, STRINGS as SS } from './custom/herbier-botaniste.mjs';
import { NS, listSeuil, listPhoto, listTest, listLieu, listListe } from './custom/herbier-botaniste-strings.mjs';
export const slug = 'application-reconnaissance-plante-algerie-2027-photo-nom-maladie-des-feuilles-ia';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    seuil: nb(`Figure 1 · Cent photos prises aux champs. Seuil en % : bons noms/noms faux/« je ne sais pas » · ${listSeuil('fr')}. Exemple construit.`),
    photo: nb(`Figure 2 · Quarante plantes de la liste. Bons noms/noms faux/photos à refaire · ${listPhoto('fr')}. Exemple construit.`),
    test: nb(`Figure 3 · La même application, quatre tests. Annoncé sur 100/rencontré ensuite sur 100/écart en points/plantes des deux côtés · ${listTest('fr')}. Exemple construit.`),
    lieu: nb(`Figure 4 · Une journée de 30 photos. Réponses sur place/en attente du réseau/Mo envoyés/photos sorties du téléphone · ${listLieu('fr')}. Exemple construit.`),
    liste: nb(`Figure 5 · ${NS} photos surprenantes, rangées par la réponse qui leur convient · ${listListe('fr')}. Exemple construit.`),
  },
  en: {
    seuil: `Figure 1 · A hundred photos from the field. Threshold in %: right names/wrong names/“I do not know” · ${listSeuil('en')}. Constructed example.`,
    photo: `Figure 2 · Forty plants from the list. Right names/wrong names/photos to retake · ${listPhoto('en')}. Constructed example.`,
    test: `Figure 3 · The same app, four tests. Shown by the test out of 100/found later out of 100/gap in points/plants on both sides · ${listTest('en')}. Constructed example.`,
    lieu: `Figure 4 · A day of 30 photos. Answers in the field/waiting for the network/MB sent/photos leaving the phone · ${listLieu('en')}. Constructed example.`,
    liste: `Figure 5 · ${NS} surprising photos, arranged by the answer that suits them · ${listListe('en')}. Constructed example.`,
  },
  ar: {
    seuil: `الشكل 1 · مئة صورة من الحقول. العتبة بالمئة: الأسماء الصحيحة/الأسماء الخاطئة/الجواب «لا أعرف» · ${listSeuil('ar')}. مثال مركّب.`,
    photo: `الشكل 2 · أربعون نبتة من القائمة. الأسماء الصحيحة/الأسماء الخاطئة/الصور التي يجب إعادتها · ${listPhoto('ar')}. مثال مركّب.`,
    test: `الشكل 3 · التطبيق نفسه وأربعة اختبارات. نتيجة الاختبار من 100/النتيجة بعد ذلك من 100/الفارق بالنقاط/النباتات الموجودة في الجهتين · ${listTest('ar')}. مثال مركّب.`,
    lieu: `الشكل 4 · يوم من 30 صورة. أجوبة فورية في الحقل/أجوبة تنتظر الشبكة/الميغابايت المرسلة/الصور التي تغادر الهاتف · ${listLieu('ar')}. مثال مركّب.`,
    liste: `الشكل 5 · ${NS} صورة مفاجئة مرتّبة حسب الجواب المناسب لها · ${listListe('ar')}. مثال مركّب.`,
  },
};
const DRAW = { seuil: [seuil, seuilControls], photo: [photo, photoControls], test: [test, testControls], lieu: [lieu, lieuControls], liste: [liste, listeControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
