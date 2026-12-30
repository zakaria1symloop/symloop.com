import { coverArt, canaux, retards, questions, canauxControls, retardsControls, questionsControls, STRINGS as SS } from './custom/ticketsinternes.mjs';
export const slug = 'logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord';
const T = {
  fr: {
    canaux: 'Figure 1 · Choisissez comment la demande arrive : le dessin montre combien de fois la même panne est notée, si un responsable est écrit, et qui sait où elle en est. Exemple construit.',
    retards: 'Figure 2 · Faites avancer les jours ouvrés : chaque ticket vieillit sur la ligne de son équipe, et devient rouge quand il dépasse le délai que cette équipe s’est fixé. Exemple construit : des délais inventés, pas une norme.',
    questions: 'Figure 3 · Cochez ce qui est saisi sur chaque ticket : le tableau de bord ne répond qu’aux questions dont tous les champs sont saisis. Exemple construit.',
  },
  en: {
    canaux: 'Figure 1 · Choose how the request arrives: the drawing shows how many times the same fault is recorded, whether an owner is written down, and who knows where it stands. Constructed example.',
    retards: 'Figure 2 · Move the working days forward: each ticket ages along its team’s lane, and turns red when it goes past the target that team set for itself. Constructed example: invented targets, not a standard.',
    questions: 'Figure 3 · Tick what is recorded on every ticket: the dashboard only answers the questions whose fields are all recorded. Constructed example.',
  },
  ar: {
    canaux: 'الشكل 1 · اختاروا كيف يصل الطلب: يُظهر الرسم كم مرة يُسجَّل العطل نفسه، وهل كُتب له مسؤول، ومن يعلم أين وصل. مثال افتراضي.',
    retards: 'الشكل 2 · حرّكوا أيام العمل: كل تذكرة تتقدّم في العمر على خط فريقها، وتصير حمراء حين تتجاوز الأجل الذي حدّده ذلك الفريق لنفسه. مثال افتراضي: آجال مختلَقة وليست معياراً.',
    questions: 'الشكل 3 · اختاروا ما يُدخَل في كل تذكرة: لوحة التحكم لا تجيب إلا عن الأسئلة التي أُدخلت كل حقولها. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      canaux: { svg: canaux(e.canaux, rtl), caption: t.canaux, alt: e.canaux.alt, controls: canauxControls(locale) },
      retards: { svg: retards(e.retards, rtl), caption: t.retards, alt: e.retards.alt, controls: retardsControls(locale) },
      questions: { svg: questions(e.questions, rtl), caption: t.questions, alt: e.questions.alt, controls: questionsControls(locale) },
    },
  };
}
