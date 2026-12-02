import { coverArt, rouleau, table, recette, rouleauControls, tableControls, recetteControls, STRINGS as SS } from './custom/cahiersite.mjs';
export const slug = 'cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis';
const T = {
  fr: {
    table: 'Figure 1 · Déplacez le curseur : une phrase précise aligne les trois devis. Exemple construit, aucun montant.',
    rouleau: 'Figure 2 · Cochez ce que fait votre site : le document se déroule et les lignes utiles apparaissent. Exemple construit.',
    recette: 'Figure 3 · Choisissez un contrôle : raté, réussi, et ce que vous écrivez. Exemple construit.',
  },
  en: {
    table: 'Figure 1 · Move the slider: a precise sentence lines up the three quotes. Constructed example, no amount.',
    rouleau: 'Figure 2 · Tick what your site does: the document unrolls and the useful lines appear. Constructed example.',
    recette: 'Figure 3 · Choose a check: failed, passed, and what you write. Constructed example.',
  },
  ar: {
    table: 'الشكل 1 · حرّك المؤشر: الجملة الدقيقة تجعل العروض الثلاثة تصطف. مثال افتراضي دون أي مبلغ.',
    rouleau: 'الشكل 2 · علّم على ما يفعله موقعك: تنبسط الوثيقة وتظهر الأسطر المفيدة. مثال افتراضي.',
    recette: 'الشكل 3 · اختر نقطة تحقّق: إخفاق، ونجاح، وما تكتبه. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      table: { svg: table(e.table, rtl), caption: t.table, alt: e.table.alt, controls: tableControls(locale) },
      rouleau: { svg: rouleau(e.rouleau, rtl), caption: t.rouleau, alt: e.rouleau.alt, controls: rouleauControls(locale) },
      recette: { svg: recette(e.recette, rtl), caption: t.recette, alt: e.recette.alt, controls: recetteControls(locale) },
    },
  };
}
