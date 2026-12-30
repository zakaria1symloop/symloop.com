import { coverArt, pont, iceberg, deuxtel, pontControls, icebergControls, deuxtelControls, STRINGS as SS } from './custom/applicationia.mjs';
export const slug = 'creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service';
const T = {
  fr: {
    pont: "Figure 1 · Choisissez qui s'en sert : la charge change, le carton plie, l'acier apparaît. Schéma de principe.",
    iceberg: 'Figure 2 · Cochez ce que votre prototype a déjà : le téléphone se redresse, la jauge monte. Exemple construit.',
    deuxtel: 'Figure 3 · Choisissez un test et refaites-le avec deux vrais téléphones. Exemple construit.',
  },
  en: {
    pont: 'Figure 1 · Choose who uses it: the load changes, the cardboard bends, the steel appears. Principle diagram.',
    iceberg: 'Figure 2 · Tick what your prototype already has: the phone straightens, the gauge climbs. Constructed example.',
    deuxtel: 'Figure 3 · Choose a test and repeat it with two real phones. Constructed example.',
  },
  ar: {
    pont: 'الشكل 1 · اختر من يستعمله: تتغير الحمولة وينثني الكرتون ويظهر الفولاذ. مخطط مبدئي.',
    iceberg: 'الشكل 2 · علّم على ما في نموذجك الأولي: يستقيم الهاتف ويرتفع المؤشر. مثال افتراضي.',
    deuxtel: 'الشكل 3 · اختر اختباراً وأعده بهاتفين حقيقيين. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      pont: { svg: pont(e.pont, rtl), caption: t.pont, alt: e.pont.alt, controls: pontControls(locale) },
      iceberg: { svg: iceberg(e.iceberg, rtl), caption: t.iceberg, alt: e.iceberg.alt, controls: icebergControls(locale) },
      deuxtel: { svg: deuxtel(e.deuxtel, rtl), caption: t.deuxtel, alt: e.deuxtel.alt, controls: deuxtelControls(locale) },
    },
  };
}
