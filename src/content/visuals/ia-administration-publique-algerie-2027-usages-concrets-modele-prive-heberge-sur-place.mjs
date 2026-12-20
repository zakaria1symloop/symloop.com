import { coverArt, trajet, signature, questions, trajetControls, signatureControls, questionsControls, STRINGS as SS } from './custom/iapublique.mjs';
export const slug = 'ia-administration-publique-algerie-2027-usages-concrets-modele-prive-heberge-sur-place';
const T = {
  fr: {
    trajet: 'Figure 1 · Choisissez un chemin : le plan montre par où passe le dossier, et ce que cela implique pour les dossiers, la connexion et l’entretien. Exemple construit.',
    signature: 'Figure 2 · Cochez les usages retenus : pour chacun, ce que l’IA prépare et l’étape qui reste à une personne. Exemple construit.',
    questions: 'Figure 3 · Faites glisser le nombre de vraies questions testées : les thèmes non testés restent inconnus. Exemple construit.',
  },
  en: {
    trajet: 'Figure 1 · Choose a path: the plan shows which way the file goes, and what it means for the files, the connection and the upkeep. Constructed example.',
    signature: 'Figure 2 · Tick the uses kept: for each one, what the AI prepares and the step that stays with a person. Constructed example.',
    questions: 'Figure 3 · Drag the number of real questions tested: the themes not tested stay unknown. Constructed example.',
  },
  ar: {
    trajet: 'الشكل 1 · اختاروا طريقاً: يُظهر المخطط من أين يمرّ الملف، وما يترتب عن ذلك للملفات والاتصال والصيانة. مثال افتراضي.',
    signature: 'الشكل 2 · اختاروا الاستعمالات: لكل واحد منها ما يحضّره الذكاء الاصطناعي والمرحلة التي تبقى لشخص. مثال افتراضي.',
    questions: 'الشكل 3 · حرّكوا عدد الأسئلة الحقيقية المجرَّبة: المواضيع غير المجرَّبة تبقى مجهولة. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      trajet: { svg: trajet(e.trajet, rtl), caption: t.trajet, alt: e.trajet.alt, controls: trajetControls(locale) },
      signature: { svg: signature(e.signature, rtl), caption: t.signature, alt: e.signature.alt, controls: signatureControls(locale) },
      questions: { svg: questions(e.questions, rtl), caption: t.questions, alt: e.questions.alt, controls: questionsControls(locale) },
    },
  };
}
