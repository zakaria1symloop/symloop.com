import { coverArt, quelle, cotes, webapp, quelleControls, cotesControls, STRINGS as SS } from './custom/plateforme.mjs';
export const slug = 'creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer';
const T = {
  fr: {
    quelle: "Figure 1 · Choisissez un type de plateforme : le socle commun reste allumé, les blocs propres à ce type s'éclairent, en trait plein pour la première version, en pointillé pour la suite. Schéma de principe.",
    cotes: "Figure 2 · Une plateforme à deux côtés qui se remplit : sous le seuil, les visiteurs ne trouvent rien et repartent ; au-dessus, les commandes arrivent. Exemple construit, chiffres fictifs.",
    webapp: "Figure 3 · Les six premiers mois d'une même plateforme, lancée sur le web ou par une application : quand arrivent les premiers utilisateurs, et combien de changements sont livrés. Exemple construit.",
  },
  en: {
    quelle: 'Figure 1 · Choose a type of platform: the shared core stays lit, the blocks specific to that type light up, solid for the first version, dashed for later. Principle diagram.',
    cotes: 'Figure 2 · A two-sided platform filling up: under the threshold visitors find nothing and leave; above it, orders arrive. Constructed example, fictitious numbers.',
    webapp: 'Figure 3 · The first six months of the same platform, launched on the web or through an app: when the first users arrive, and how many changes are shipped. Constructed example.',
  },
  ar: {
    quelle: 'الشكل 1 · اختاروا نوع المنصة: يبقى الأساس المشترك مضاءً، وتضيء الكتل الخاصة بهذا النوع، بخط متصل للنسخة الأولى وبخط متقطع لما يأتي لاحقاً. مخطط مبدئي.',
    cotes: 'الشكل 2 · منصة ذات جانبين تمتلئ: تحت العتبة لا يجد الزوار شيئاً ويغادرون؛ وفوقها تصل الطلبات. مثال مركَّب، أرقام خيالية.',
    webapp: 'الشكل 3 · الأشهر الستة الأولى للمنصة نفسها، إذا أُطلقت على الويب أو عبر تطبيق: متى يصل المستخدمون الأوائل، وكم تغييراً يُسلَّم. مثال مركَّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      quelle: { svg: quelle(e.quelle, rtl), caption: t.quelle, alt: e.quelle.alt, controls: quelleControls(locale) },
      cotes: { svg: cotes(e.cotes, rtl), caption: t.cotes, alt: e.cotes.alt, controls: cotesControls(locale) },
      webapp: { svg: webapp(e.webapp, rtl), caption: t.webapp, alt: e.webapp.alt },
    },
  };
}
