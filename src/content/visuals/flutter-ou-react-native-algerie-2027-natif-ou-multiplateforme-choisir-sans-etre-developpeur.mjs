import { coverArt, couches, besoins, troisans, couchesControls, besoinsControls, troisansControls, STRINGS as SS } from './custom/flutterrn.mjs';
export const slug = 'flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur';
const T = {
  fr: {
    couches: 'Figure 1 · Choisissez ce que propose le devis : les couches écrites une fois traversent la faille, les autres s’écrivent deux fois.',
    besoins: 'Figure 2 · Allumez ce que l’application doit faire : chaque besoin branche un câble. Jugement construit, à essayer sur le vrai téléphone.',
    troisans: 'Figure 3 · Avancez le train : douze trimestres, quatre sortes d’échéances. Exemple construit.',
  },
  en: {
    couches: 'Figure 1 · Choose what the quote offers: layers written once cross the fault, the others are written twice.',
    besoins: 'Figure 2 · Light what the app must do: each need plugs in one cable. Constructed judgement, to test on the real phone.',
    troisans: 'Figure 3 · Move the train: twelve quarters, four kinds of items. Constructed example.',
  },
  ar: {
    couches: 'الشكل 1 · اختر ما يقترحه العرض: الطبقات المكتوبة مرة واحدة تعبر الصدع، والأخرى تُكتب مرتين.',
    besoins: 'الشكل 2 · أضئ ما على التطبيق أن يفعله: كل حاجة توصل كابلاً. تقدير افتراضي يُجرَّب على الهاتف الحقيقي.',
    troisans: 'الشكل 3 · حرّك القطار: اثنا عشر ثلاثياً وأربعة أنواع من الاستحقاقات. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      couches: { svg: couches(e.couches, rtl), caption: t.couches, alt: e.couches.alt, controls: couchesControls(locale) },
      besoins: { svg: besoins(e.besoins, rtl), caption: t.besoins, alt: e.besoins.alt, controls: besoinsControls(locale) },
      troisans: { svg: troisans(e.troisans, rtl), caption: t.troisans, alt: e.troisans.alt, controls: troisansControls(locale) },
    },
  };
}
