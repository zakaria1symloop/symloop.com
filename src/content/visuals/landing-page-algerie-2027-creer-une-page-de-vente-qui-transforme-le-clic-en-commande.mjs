import { coverArt, fuite, compte, phrase, champs, miroir, essai, fuiteControls, compteControls, phraseControls, champsControls, essaiControls, STRINGS as SS } from './custom/landing.mjs';
export const slug = 'landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande';
const T = {
  fr: {
    fuite: 'Figure 1 · Cochez ce qui est cassé : le tuyau fuit, le nombre de colis livrés change. Exemple construit.',
    compte: 'Figure 2 · Choisissez votre métier : le bouton, les champs et l’arrêt où l’on compte. Exemple construit.',
    phrase: 'Figure 3 · Choisissez où mène l’annonce : les deux moitiés se recollent ou non. Exemple construit.',
    champs: 'Figure 4 · Retirez des champs : chacun part avec sa raison, le bouton remonte. Exemple construit.',
    miroir: 'Figure 5 · La même page en français et en arabe, face à face. Exemple construit.',
    essai: 'Figure 6 · Ajoutez des clics : le brouillard se lève, le verdict change. Taux construits, intervalles calculés.',
  },
  en: {
    fuite: 'Figure 1 · Tick what is broken: the pipe leaks, the number of delivered parcels changes. Constructed example.',
    compte: 'Figure 2 · Choose your business: the button, the fields and the stop where you count. Constructed example.',
    phrase: 'Figure 3 · Choose where the ad leads: the two halves fit or not. Constructed example.',
    champs: 'Figure 4 · Remove fields: each leaves with its reason, the button climbs. Constructed example.',
    miroir: 'Figure 5 · The same page in French and in Arabic, face to face. Constructed example.',
    essai: 'Figure 6 · Add clicks: the fog lifts, the verdict changes. Constructed rates, computed intervals.',
  },
  ar: {
    fuite: 'الشكل 1 · اختر ما هو معطّل: يتسرب الأنبوب ويتغير عدد الطرود المسلّمة. مثال افتراضي.',
    compte: 'الشكل 2 · اختر نشاطك: الزر والخانات والمحطة التي نَعُدّ عندها. مثال افتراضي.',
    phrase: 'الشكل 3 · اختر إلى أين يقود الإعلان: يلتئم النصفان أو لا. مثال افتراضي.',
    champs: 'الشكل 4 · احذف خانات: كل واحدة تغادر مع سببها ويصعد الزر. مثال افتراضي.',
    miroir: 'الشكل 5 · الصفحة نفسها بالفرنسية والعربية وجهاً لوجه. مثال افتراضي.',
    essai: 'الشكل 6 · أضف نقرات: ينقشع الضباب ويتغير الحكم. نسب افتراضية ومجالات محسوبة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      fuite: { svg: fuite(e.fuite, rtl), caption: t.fuite, alt: e.fuite.alt, controls: fuiteControls(locale) },
      compte: { svg: compte(e.compte, rtl), caption: t.compte, alt: e.compte.alt, controls: compteControls(locale) },
      phrase: { svg: phrase(e.phrase, rtl), caption: t.phrase, alt: e.phrase.alt, controls: phraseControls(locale) },
      champs: { svg: champs(e.champs, rtl), caption: t.champs, alt: e.champs.alt, controls: champsControls(locale) },
      miroir: { svg: miroir(e.miroir, rtl), caption: t.miroir, alt: e.miroir.alt },
      essai: { svg: essai(e.essai, rtl), caption: t.essai, alt: e.essai.alt, controls: essaiControls(locale) },
    },
  };
}
