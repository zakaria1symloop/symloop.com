import { coverArt, trous, adresses, decalage, trousControls, adressesControls, decalageControls, STRINGS as SS } from './custom/sitelangues.mjs';
export const slug = 'site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue';
const T = {
  fr: {
    trous: 'Figure 1 · Cochez ce qui a été traduit en arabe : le parcours d’un visiteur arabophone s’allume jusqu’à la première pièce restée en français, là où la visite se casse. Exemple construit.',
    adresses: 'Figure 2 · Choisissez comment les langues sont rangées : le dessin montre les adresses des trois versions, ce qu’un moteur de recherche y trouve, et la langue que reçoit un visiteur qui voulait l’arabe. Exemple construit.',
    decalage: 'Figure 3 · Faites varier le nombre de pages modifiées par mois : trois rangées comparent qui traduit, et combien de pages ne sont plus en phase entre les langues. Exemple construit : une formule simple, pas une mesure.',
  },
  en: {
    trous: 'Figure 1 · Tick what has been translated into Arabic: the path of an Arabic-reading visitor lights up as far as the first piece left in French, where the visit breaks. Constructed example.',
    adresses: 'Figure 2 · Choose how the languages are stored: the drawing shows the addresses of the three versions, what a search engine finds there, and the language received by a visitor who wanted Arabic. Constructed example.',
    decalage: 'Figure 3 · Change the number of pages edited per month: three rows compare who translates, and how many pages are out of step between the languages. Constructed example: a simple formula, not a measurement.',
  },
  ar: {
    trous: 'الشكل 1 · اختاروا ما تُرجم إلى العربية: يضيء مسار الزائر الذي يقرأ العربية إلى أول قطعة بقيت بالفرنسية، وهناك تنقطع الزيارة. مثال افتراضي.',
    adresses: 'الشكل 2 · اختاروا كيف تُرتَّب اللغات: يُظهر الرسم روابط النسخ الثلاث، وما يجده محرك البحث، واللغة التي يستلمها زائر أراد العربية. مثال افتراضي.',
    decalage: 'الشكل 3 · غيّروا عدد الصفحات المعدَّلة في الشهر: ثلاثة صفوف تقارن من يترجم، وكم صفحة تأخّرت ترجمتها بين اللغات. مثال افتراضي: معادلة بسيطة وليست قياساً.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      trous: { svg: trous(e.trous, rtl), caption: t.trous, alt: e.trous.alt, controls: trousControls(locale) },
      adresses: { svg: adresses(e.adresses, rtl), caption: t.adresses, alt: e.adresses.alt, controls: adressesControls(locale) },
      decalage: { svg: decalage(e.decalage, rtl), caption: t.decalage, alt: e.decalage.alt, controls: decalageControls(locale) },
    },
  };
}
