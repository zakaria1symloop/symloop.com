import { coverArt, semaine, heures, trier, heuresControls, trierControls, STRINGS as SS } from './custom/surmesure.mjs';
export const slug = 'entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir';
const T = {
  fr: {
    semaine: 'Figure 1 · Une semaine de contournements qui se posent sur un bureau, puis se rangent par type dans quatre tiroirs. Exemple construit, notes et nombres fictifs.',
    trier: "Figure 2 · Choisissez le type de contournement : la voie s'allume vers acheter, relier ou construire, et une phrase dit quoi faire. Schéma de principe.",
    heures: 'Figure 3 · Déplacez le curseur : les minutes de ressaisie par personne et par jour deviennent des heures par an, pour 6 personnes et 220 jours. Exemple construit.',
  },
  en: {
    semaine: 'Figure 1 · A week of workarounds landing on a desk, then filed by kind in four drawers. Constructed example, fictitious notes and numbers.',
    trier: 'Figure 2 · Choose the type of workaround: the track lights up to buy, connect or build, and one sentence says what to do. Principle diagram.',
    heures: 'Figure 3 · Move the slider: minutes of re-typing per person and per day become hours per year, for 6 people and 220 days. Constructed example.',
  },
  ar: {
    semaine: 'الشكل 1 · أسبوع من الحلول الجانبية تتجمع على مكتب، ثم تُرتَّب حسب النوع في أربعة أدراج. مثال مركَّب، الملاحظات والأرقام خيالية.',
    trier: 'الشكل 2 · اختاروا نوع الحل الجانبي: يضيء المسار نحو الشراء أو الربط أو البناء، وتقول جملة واحدة ما يُفعل. مخطط مبدئي.',
    heures: 'الشكل 3 · حرّكوا المؤشر: تتحول دقائق إعادة الإدخال لكل شخص في اليوم إلى ساعات في السنة، لستة أشخاص و220 يوم عمل. مثال مركَّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      semaine: { svg: semaine(e.semaine, rtl), caption: t.semaine, alt: e.semaine.alt },
      trier: { svg: trier(e.trier, rtl), caption: t.trier, alt: e.trier.alt, controls: trierControls(locale) },
      heures: { svg: heures(e.heures, rtl), caption: t.heures, alt: e.heures.alt, controls: heuresControls(locale) },
    },
  };
}
