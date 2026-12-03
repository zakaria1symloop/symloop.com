import { coverArt, preuve, lampes, arche, preuveControls, lampesControls, archeControls, STRINGS as SS } from './custom/choisiragence.mjs';
export const slug = 'comment-choisir-son-agence-de-developpement-en-algerie-guide-2027';
const T = {
  fr: {
    preuve: 'Figure 1 · Choisissez votre projet : la loupe se pose sur la preuve qui compte le plus, et la fiche change. Schéma de principe.',
    lampes: "Figure 2 · Allumez les sources que vous avez utilisées : ce qu'elles montrent s'éclaire, le reste est encore à vérifier. Schéma de principe.",
    arche: "Figure 3 · Cochez ce que l'agence a passé : les pierres se posent, les vides deviennent vos questions. Exemple construit.",
  },
  en: {
    preuve: 'Figure 1 · Choose your project: the lens settles on the proof that counts most, and the sheet changes. Principle diagram.',
    lampes: 'Figure 2 · Switch on the sources you used: what they show lights up, the rest is still to check. Principle diagram.',
    arche: 'Figure 3 · Tick what the agency passed: the stones settle, the gaps become your questions. Constructed example.',
  },
  ar: {
    preuve: 'الشكل 1 · اختر مشروعك: تستقر العدسة على الدليل الأهم وتتغير البطاقة. مخطط مبدئي.',
    lampes: 'الشكل 2 · أشعل المصادر التي استعملتها: يضيء ما تُظهره، والباقي ما زال يحتاج إلى تحقّق. مخطط مبدئي.',
    arche: 'الشكل 3 · علّم على ما اجتازته الوكالة: توضع الأحجار، وتصبح الفراغات أسئلتك. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      preuve: { svg: preuve(e.preuve, rtl), caption: t.preuve, alt: e.preuve.alt, controls: preuveControls(locale) },
      lampes: { svg: lampes(e.lampes, rtl), caption: t.lampes, alt: e.lampes.alt, controls: lampesControls(locale) },
      arche: { svg: arche(e.arche, rtl), caption: t.arche, alt: e.arche.alt, controls: archeControls(locale) },
    },
  };
}
