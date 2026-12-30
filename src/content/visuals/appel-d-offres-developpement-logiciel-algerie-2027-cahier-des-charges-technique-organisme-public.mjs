import { coverArt, plis, remise, quinzaine, bareme, plisControls, remiseControls, quinzaineControls, baremeControls, STRINGS as SS } from './custom/consultation.mjs';
export const slug = 'appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public';
const T = {
  fr: {
    plis: 'Figure 1 · Choisissez comment le besoin est écrit : les trois offres couvrent ou non les mêmes lignes. Exemple construit.',
    remise: 'Figure 2 · Cochez les clauses écrites dans le cahier : chaque pièce passe de la valise à l’étagère. Exemple construit.',
    quinzaine: 'Figure 3 · Faites glisser les démonstrations tenues : le calendrier se remplit, les recettes tombent. Exemple construit.',
    bareme: 'Figure 4 · Cochez les critères qui comptent triple : les notes restent, le podium change. Exemple construit.',
  },
  en: {
    plis: 'Figure 1 · Choose how the need is written: the three offers cover the same lines or not. Constructed example.',
    remise: 'Figure 2 · Tick the clauses written in the specification: each item moves from the suitcase to the shelf. Constructed example.',
    quinzaine: 'Figure 3 · Drag the demonstrations held: the calendar fills, the acceptance stamps land. Constructed example.',
    bareme: 'Figure 4 · Tick the criteria that count triple: the marks stay, the podium changes. Constructed example.',
  },
  ar: {
    plis: 'الشكل 1 · اختر كيف كُتبت الحاجة: العروض الثلاثة تغطي الأسطر نفسها أو لا تغطيها. مثال افتراضي.',
    remise: 'الشكل 2 · اختر البنود المكتوبة في دفتر الشروط: كل قطعة تنتقل من الحقيبة إلى الرف. مثال افتراضي.',
    quinzaine: 'الشكل 3 · حرّك عدد العروض التجريبية: تمتلئ الرزنامة وتنزل أختام الاستلام. مثال افتراضي.',
    bareme: 'الشكل 4 · اختر المعايير التي تُحسب ثلاث مرات: النقاط تبقى ومنصة الترتيب تتغير. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      plis: { svg: plis(e.plis, rtl), caption: t.plis, alt: e.plis.alt, controls: plisControls(locale) },
      remise: { svg: remise(e.remise, rtl), caption: t.remise, alt: e.remise.alt, controls: remiseControls(locale) },
      quinzaine: { svg: quinzaine(e.quinzaine, rtl), caption: t.quinzaine, alt: e.quinzaine.alt, controls: quinzaineControls(locale) },
      bareme: { svg: bareme(e.bareme, rtl), caption: t.bareme, alt: e.bareme.alt, controls: baremeControls(locale) },
    },
  };
}
