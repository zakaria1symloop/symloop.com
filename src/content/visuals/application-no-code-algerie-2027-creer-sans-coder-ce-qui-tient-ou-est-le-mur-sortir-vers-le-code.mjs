import { coverArt, mur, cles, passage, murControls, clesControls, passageControls, STRINGS as SS } from './custom/nocodeapp.mjs';
export const slug = 'application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code';
const T = {
  fr: {
    mur: 'Figure 1 · Choisissez la demande : elle s’empile, demande un pont ou rencontre le mur. Exemple construit, à essayer sur votre outil.',
    cles: 'Figure 2 · Cochez les clés que vous avez : elles passent du tableau du service à votre trousseau.',
    passage: 'Figure 3 · Déplacez l’étape : deux applications côte à côte, et l’écart compté jusqu’à zéro. Nombres construits.',
  },
  en: {
    mur: 'Figure 1 · Choose the request: it stacks, needs a bridge or meets the wall. Constructed example, to try on your own tool.',
    cles: 'Figure 2 · Tick the keys you hold: they move from the service’s board to your ring.',
    passage: 'Figure 3 · Move the step: two apps side by side, and the gap counted down to zero. Constructed numbers.',
  },
  ar: {
    mur: 'الشكل 1 · اختر الطلب: يُركَّب، أو يحتاج إلى جسر، أو يصطدم بالجدار. مثال افتراضي، جرّبه على أداتك.',
    cles: 'الشكل 2 · علّم على المفاتيح التي عندك: تنتقل من لوحة الخدمة إلى حلقتك.',
    passage: 'الشكل 3 · حرّك المرحلة: تطبيقان جنباً إلى جنب، وفارق يُعدّ حتى الصفر. أعداد افتراضية.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      mur: { svg: mur(e.mur, rtl), caption: t.mur, alt: e.mur.alt, controls: murControls(locale) },
      cles: { svg: cles(e.cles, rtl), caption: t.cles, alt: e.cles.alt, controls: clesControls(locale) },
      passage: { svg: passage(e.passage, rtl), caption: t.passage, alt: e.passage.alt, controls: passageControls(locale) },
    },
  };
}
