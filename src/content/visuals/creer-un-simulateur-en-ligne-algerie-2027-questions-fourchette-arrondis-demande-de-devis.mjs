import { coverArt, questions, largeur, arrondi, telephone, garder, questionsControls, largeurControls, arrondiControls, telephoneControls, garderControls, STRINGS as SS } from './custom/boulier-bois.mjs';
import { QU, CHANTIERS, VU, RECU, CO, BESOIN, JOURS, m2, listQuestions, listLargeur, listArrondi, listTelephone, listGarder } from './custom/boulier-bois-strings.mjs';
export const slug = 'creer-un-simulateur-en-ligne-algerie-2027-questions-fourchette-arrondis-demande-de-devis';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    questions: nb(`Figure 1 · ${QU.length} questions possibles, et le nombre de cartons encore possible. Questions posées seules : fourchette · ${listQuestions('fr')}. Exemple construit, toutes les combinaisons comptées.`),
    arrondi: nb(`Figure 2 · Quatre pièces, ${m2('fr', BESOIN)} m² nécessaires, trois façons d’arrondir. Cartons / m² couverts / cartons manquants pour la quatrième pièce · ${listArrondi('fr')}. Exemple construit.`),
    largeur: nb(`Figure 3 · ${CHANTIERS.length} anciens chantiers et l’écart accepté de chaque côté du calcul. Écart : chantiers dans la fourchette · ${listLargeur('fr')}. Exemple construit, ce n’est pas une garantie.`),
    telephone: nb(`Figure 4 · Trois moments pour demander le numéro. Éléments vus par le visiteur sur ${VU.length} / informations reçues par l’équipe de vente sur ${RECU.length} · ${listTelephone('fr')}. Exemple construit.`),
    garder: nb(`Figure 5 · Trois semaines plus tard, au comptoir, après un changement de règle le ${JOURS.change} décembre. Nombre affiché / questions qui ont une réponse sur ${CO.length} · ${listGarder('fr')}. Exemple construit.`),
  },
  en: {
    questions: `Figure 1 · ${QU.length} possible questions, and the number of boxes still possible. Question asked on its own: range · ${listQuestions('en')}. Constructed example, every combination counted.`,
    arrondi: `Figure 2 · Four rooms, ${m2('en', BESOIN)} m² needed, three ways to round. Boxes / m² covered / boxes missing for the fourth room · ${listArrondi('en')}. Constructed example.`,
    largeur: `Figure 3 · ${CHANTIERS.length} past jobs and the margin accepted on each side of the calculation. Margin: jobs inside the range · ${listLargeur('en')}. Constructed example, not a guarantee.`,
    telephone: `Figure 4 · Three moments to ask for the number. Items seen by the visitor out of ${VU.length} / facts received by the salesperson out of ${RECU.length} · ${listTelephone('en')}. Constructed example.`,
    garder: `Figure 5 · Three weeks later, at the counter, after a change of rule on ${JOURS.change} December. Number shown / questions that have an answer out of ${CO.length} · ${listGarder('en')}. Constructed example.`,
  },
  ar: {
    questions: `الشكل 1 · سبعة أسئلة ممكنة، وعدد العلب الذي يبقى ممكناً. السؤال وحده ثم المجال · ${listQuestions('ar')}. مثال مركّب، حُسبت فيه كل الاحتمالات.`,
    arrondi: `الشكل 2 · أربع غرف، والمطلوب ${m2('ar', BESOIN)} م²، وثلاث طرق للتقريب. العلب / الأمتار المربعة المغطاة / العلب الناقصة للغرفة الرابعة · ${listArrondi('ar')}. مثال مركّب.`,
    largeur: `الشكل 3 · ${CHANTIERS.length} ورشة سابقة والهامش المقبول من كل جهة من الحساب. الهامش ثم الورشات داخل المجال · ${listLargeur('ar')}. مثال مركّب، وليس ضماناً.`,
    telephone: `الشكل 4 · ثلاث لحظات لطلب رقم الهاتف. ما رآه الزائر من أصل ${VU.length} / ما يصل إلى البائع من أصل ${RECU.length} · ${listTelephone('ar')}. مثال مركّب.`,
    garder: `الشكل 5 · بعد ثلاثة أسابيع، عند البائع، وقد تغيّرت القاعدة في ${JOURS.change} ديسمبر. الرقم المعروض / الأسئلة التي لها جواب من أصل ${CO.length} · ${listGarder('ar')}. مثال مركّب.`,
  },
};
const DRAW = { questions: [questions, questionsControls], arrondi: [arrondi, arrondiControls], largeur: [largeur, largeurControls], telephone: [telephone, telephoneControls], garder: [garder, garderControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
