import { coverArt, facade, douze, photo, second, materiel, facadeControls, douzeControls, photoControls, secondControls, materielControls, STRINGS as SS } from './custom/inventaire-facade.mjs';
export const slug = 'logiciel-inventaire-algerie-2027-application-de-comptage-zones-equipes-ecarts-stock-et-materiel';
const T = {
  fr: {
    facade: 'Figure 1 · Un dépôt de 24 rayons. Tout le monde part de la porte : 12 comptés une fois, 6 deux fois, 6 jamais. Avec des zones : 24 une fois. Exemple construit.',
    douze: 'Figure 2 · Une feuille qui dit « 12 ». Douze cartons de 10 font 12 × 10 = 120 pièces, et l’écart est de 120 − 12 = 108. Exemple construit.',
    photo: 'Figure 4 · La photo du stock à 8 h : 60 lampes. Compté à 16 h : 156. Le panier explique la différence : 60 + 96 = 156. Exemple construit.',
    second: 'Figure 3 · Grand écart et article important : 8 rayons recomptés sur 24, 4 erreurs trouvées sur 6. Avec les quatre règles : 13 rayons, 5 erreurs. Exemple construit.',
    materiel: 'Figure 5 · Le matériel d’une école : 14 + 3 + 3 = 20 objets attendus, 14 + 3 + 2 = 19 vus. Exemple construit.',
  },
  en: {
    facade: 'Figure 1 · A depot of 24 bays. Everyone starts at the door: 12 counted once, 6 twice, 6 never. With zones: 24 once. Constructed example.',
    douze: 'Figure 2 · A sheet that says “12”. Twelve cartons of 10 make 12 × 10 = 120 pieces, and the gap is 120 − 12 = 108. Constructed example.',
    photo: 'Figure 4 · The stock photo at 8:00: 60 lamps. Counted at 16:00: 156. The basket explains the difference: 60 + 96 = 156. Constructed example.',
    second: 'Figure 3 · Large difference and important item: 8 bays of 24 recounted, 4 errors of 6 found. With all four rules: 13 bays, 5 errors. Constructed example.',
    materiel: 'Figure 5 · The equipment of a school: 14 + 3 + 3 = 20 objects expected, 14 + 3 + 2 = 19 seen. Constructed example.',
  },
  ar: {
    facade: 'الشكل 1 · مستودع من 24 رفّاً. الجميع يبدأ من الباب: 12 عُدّت مرة، و6 مرتين، و6 لم تُعدّ أبداً. ومع المناطق: 24 مرة واحدة. مثال مركّب.',
    douze: 'الشكل 2 · ورقة تقول «12». اثنا عشر كرتوناً من 10 تساوي 12 × 10 = 120 قطعة، والفارق 120 − 12 = 108. مثال مركّب.',
    photo: 'الشكل 4 · صورة المخزون عند الساعة 8:00: 60 مصباحاً. والعدّ عند الساعة 16:00: 156. والسلة تشرح الفرق: 60 + 96 = 156. مثال مركّب.',
    second: 'الشكل 3 · فارق كبير وسلعة مهمة: أُعيد عدّ 8 رفوف من 24، واكتُشفت 4 أخطاء من 6. ومع القواعد الأربع: 13 رفّاً و5 أخطاء. مثال مركّب.',
    materiel: 'الشكل 5 · عتاد مدرسة: المنتظر 14 + 3 + 3 = 20، والمشاهَد 14 + 3 + 2 = 19. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      facade: { svg: facade(e.facade, rtl), caption: t.facade, alt: e.facade.alt, controls: facadeControls(locale) },
      douze: { svg: douze(e.douze, rtl), caption: t.douze, alt: e.douze.alt, controls: douzeControls(locale) },
      photo: { svg: photo(e.photo, rtl), caption: t.photo, alt: e.photo.alt, controls: photoControls(locale) },
      second: { svg: second(e.second, rtl), caption: t.second, alt: e.second.alt, controls: secondControls(locale) },
      materiel: { svg: materiel(e.materiel, rtl), caption: t.materiel, alt: e.materiel.alt, controls: materielControls(locale) },
    },
  };
}
