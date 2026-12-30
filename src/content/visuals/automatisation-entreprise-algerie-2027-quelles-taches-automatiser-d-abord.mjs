import { coverArt, taches, chemins, seuil, tachesControls, cheminsControls, seuilControls, STRINGS as SS } from './custom/automatisation.mjs';
export const slug = 'automatisation-entreprise-algerie-2027-quelles-taches-automatiser-d-abord';
const T = {
  fr: {
    taches: 'Figure 1 · Cochez les tâches qui existent chez vous : la carte les place selon les heures par semaine et la clarté de la règle, la liste les classe par score, et la mieux classée est entourée. Exemple construit.',
    chemins: 'Figure 2 · Choisissez comment la commande est traitée : le dessin montre ce qui arrive, qui agit à chacune des cinq étapes, combien de fois la commande est retapée et ce qui reste à une personne. Exemple construit.',
    seuil: 'Figure 3 · Faites varier le nombre de fois par semaine : trois barres comparent les minutes passées à la main, avec une règle simple et avec une liaison entre logiciels. Exemple construit : une formule simple, pas une mesure.',
  },
  en: {
    taches: 'Figure 1 · Tick the tasks that exist in your company: the map places them by hours per week and by how clear the rule is, the list ranks them by score, and the best ranked one is circled. Constructed example.',
    chemins: 'Figure 2 · Choose how the order is handled: the drawing shows what arrives, who acts at each of the five steps, how many times the order is retyped and what stays with a person. Constructed example.',
    seuil: 'Figure 3 · Change the number of times a week: three bars compare the minutes spent by hand, with a simple rule and with a link between programs. Constructed example: a simple formula, not a measurement.',
  },
  ar: {
    taches: 'الشكل 1 · اختاروا المهام الموجودة عندكم: الخريطة تضعها حسب الساعات في الأسبوع ووضوح القاعدة، والقائمة ترتّبها بالنتيجة، والأعلى ترتيباً تُحاط بدائرة. مثال مركّب.',
    chemins: 'الشكل 2 · اختاروا كيف تُعالَج الطلبية: يُظهر الرسم ما الذي يصل، ومن يعمل في كل خطوة من الخطوات الخمس، وكم مرة يُعاد إدخال الطلبية، وما يبقى عند شخص. مثال مركّب.',
    seuil: 'الشكل 3 · غيّروا عدد المرات في الأسبوع: ثلاثة أشرطة تقارن الدقائق باليد، وبقاعدة بسيطة، وبربط بين البرامج. مثال مركّب: معادلة بسيطة وليست قياساً.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      taches: { svg: taches(e.taches, rtl), caption: t.taches, alt: e.taches.alt, controls: tachesControls(locale) },
      chemins: { svg: chemins(e.chemins, rtl), caption: t.chemins, alt: e.chemins.alt, controls: cheminsControls(locale) },
      seuil: { svg: seuil(e.seuil, rtl), caption: t.seuil, alt: e.seuil.alt, controls: seuilControls(locale) },
    },
  };
}
