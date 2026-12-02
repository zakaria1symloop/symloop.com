import { coverArt, circuit, rue, essai, circuitControls, rueControls, essaiControls, STRINGS as SS } from './custom/ideeapp.mjs';
export const slug = 'idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper';
const T = {
  fr: {
    circuit: 'Figure 1 · Cochez ce qui est vrai : le courant s’arrête au premier interrupteur ouvert. Schéma de principe.',
    rue: 'Figure 2 · Choisissez une porte : deux problèmes, leur première version, et qui paierait. Scènes construites.',
    essai: 'Figure 3 · Déplacez le jour : ce qui pèse, ce qui flotte, et l’aiguille. Exemple construit.',
  },
  en: {
    circuit: 'Figure 1 · Tick what is true: the current stops at the first open switch. Principle diagram.',
    rue: 'Figure 2 · Choose a door: two problems, their first version, and who would pay. Constructed scenes.',
    essai: 'Figure 3 · Move the day: what weighs, what floats, and the needle. Constructed example.',
  },
  ar: {
    circuit: 'الشكل 1 · علّم على ما هو صحيح: يتوقف التيار عند أول قاطع مفتوح. رسم توضيحي.',
    rue: 'الشكل 2 · اختر باباً: مشكلتان، ونسختهما الأولى، ومن قد يدفع. مشاهد افتراضية.',
    essai: 'الشكل 3 · حرّك اليوم: ما له وزن، وما يطفو، والإبرة. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      circuit: { svg: circuit(e.circuit, rtl), caption: t.circuit, alt: e.circuit.alt, controls: circuitControls(locale) },
      rue: { svg: rue(e.rue, rtl), caption: t.rue, alt: e.rue.alt, controls: rueControls(locale) },
      essai: { svg: essai(e.essai, rtl), caption: t.essai, alt: e.essai.alt, controls: essaiControls(locale) },
    },
  };
}
