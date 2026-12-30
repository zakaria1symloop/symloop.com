import { coverArt, semaine, tri, verres, semaineControls, triControls, verresControls, STRINGS as SS } from './custom/ideesaas.mjs';
export const slug = 'idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire';
const T = {
  fr: {
    semaine: 'Figure 1 · Choisissez un métier : les ronds rouges, la page du carnet et l’écran changent. Exemple construit.',
    tri: 'Figure 2 · Répondez aux six questions : la première trappe fermée envoie l’idée dans son bocal. Jugement construit.',
    verres: 'Figure 3 · Ajoutez des conversations : les verres se remplissent, la décision change. Exemple construit.',
  },
  en: {
    semaine: 'Figure 1 · Choose a trade: the red rings, the notebook page and the screen change. Constructed example.',
    tri: 'Figure 2 · Answer the six questions: the first closed hatch sends the idea to its jar. Constructed judgement.',
    verres: 'Figure 3 · Add conversations: the glasses fill up and the decision changes. Constructed example.',
  },
  ar: {
    semaine: 'الشكل 1 · اختر مهنة: تتغير الدوائر الحمراء وصفحة الدفتر والشاشة. مثال افتراضي.',
    tri: 'الشكل 2 · أجب عن الأسئلة الستة: أول باب مغلق يرسل الفكرة إلى برطمانها. تقدير افتراضي.',
    verres: 'الشكل 3 · أضف محادثات: تمتلئ الكؤوس ويتغير القرار. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      semaine: { svg: semaine(e.semaine, rtl), caption: t.semaine, alt: e.semaine.alt, controls: semaineControls(locale) },
      tri: { svg: tri(e.tri, rtl), caption: t.tri, alt: e.tri.alt, controls: triControls(locale) },
      verres: { svg: verres(e.verres, rtl), caption: t.verres, alt: e.verres.alt, controls: verresControls(locale) },
    },
  };
}
