import { coverArt, derive, travaux, cles, deriveControls, travauxControls, clesControls, STRINGS as SS } from './custom/entretiensite.mjs';
export const slug = 'maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois';
const T = {
  fr: {
    derive: 'Figure 1 · Faites avancer les mois depuis la livraison : autour du cadran, chaque point cesse d’être en ordre à son tour, sans qu’aucune alerte n’arrive à l’entreprise. Exemple construit : des mois inventés, pas une règle.',
    travaux: 'Figure 2 · Cochez les travaux assurés : un panneau posé arrête ce qui tombe sur le site, un panneau manquant le laisse passer. Exemple construit.',
    cles: 'Figure 3 · Choisissez au nom de qui les comptes sont ouverts : les clés changent de tableau, et le dessin montre ce que l’entreprise peut encore faire le jour où le prestataire ne répond plus. Exemple construit.',
  },
  en: {
    derive: 'Figure 1 · Move the months forward from delivery: around the dial, each point stops being in order in turn, and no alert ever reaches the company. Constructed example: invented months, not a rule.',
    travaux: 'Figure 2 · Tick the jobs carried out: a panel in place stops what falls on the site, a missing panel lets it through. Constructed example.',
    cles: 'Figure 3 · Choose in whose name the accounts are opened: the keys change board, and the drawing shows what the company can still do the day the provider stops answering. Constructed example.',
  },
  ar: {
    derive: 'الشكل 1 · حرّكوا الأشهر منذ التسليم: حول القرص، تخرج كل نقطة عن وضعها السليم في دورها، دون أن يصل أي تنبيه إلى المؤسسة. مثال افتراضي: أشهر مختلَقة وليست قاعدة.',
    travaux: 'الشكل 2 · اختاروا الأعمال المؤمَّنة: اللوح الموضوع يوقف ما يسقط على الموقع، واللوح الناقص يتركه يمرّ. مثال افتراضي.',
    cles: 'الشكل 3 · اختاروا باسم من فُتحت الحسابات: تنتقل المفاتيح من لوحة إلى أخرى، ويُظهر الرسم ما تستطيع المؤسسة فعله يوم يتوقف المزوّد عن الرد. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      derive: { svg: derive(e.derive, rtl), caption: t.derive, alt: e.derive.alt, controls: deriveControls(locale) },
      travaux: { svg: travaux(e.travaux, rtl), caption: t.travaux, alt: e.travaux.alt, controls: travauxControls(locale) },
      cles: { svg: cles(e.cles, rtl), caption: t.cles, alt: e.cles.alt, controls: clesControls(locale) },
    },
  };
}
