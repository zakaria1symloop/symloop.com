import { coverArt, parcours, semaine, pilote, parcoursControls, semaineControls, piloteControls, STRINGS as SS } from './custom/servicepublic.mjs';
export const slug = 'digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter';
const T = {
  fr: {
    parcours: 'Figure 1 · Cochez ce qui a été construit : le dossier descend en ligne, puis repasse au papier à la première étape oubliée. Exemple construit.',
    semaine: 'Figure 2 · Faites glisser la part des demandes déposées en ligne : la file du guichet raccourcit, la file des agents reste la même. Exemple construit.',
    pilote: 'Figure 3 · Choisissez la façon de commencer : le nombre de services réellement en usage, semaine après semaine. Exemple construit.',
  },
  en: {
    parcours: 'Figure 1 · Tick what was built: the file runs down online, then goes back to paper at the first step that was forgotten. Constructed example.',
    semaine: 'Figure 2 · Drag the share of requests submitted online: the counter queue gets shorter, the staff queue stays the same. Constructed example.',
    pilote: 'Figure 3 · Choose how to start: the number of services really in use, week after week. Constructed example.',
  },
  ar: {
    parcours: 'الشكل 1 · اختر ما الذي بُني: ينزل الملف رقمياً ثم يعود إلى الورق عند أول مرحلة منسية. مثال افتراضي.',
    semaine: 'الشكل 2 · حرّك نسبة الطلبات المودعة عن بُعد: طابور الشبّاك يقصر وقائمة الأعوان تبقى كما هي. مثال افتراضي.',
    pilote: 'الشكل 3 · اختر طريقة البداية: عدد الخدمات المستعملة فعلاً، أسبوعاً بعد أسبوع. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt, controls: parcoursControls(locale) },
      semaine: { svg: semaine(e.semaine, rtl), caption: t.semaine, alt: e.semaine.alt, controls: semaineControls(locale) },
      pilote: { svg: pilote(e.pilote, rtl), caption: t.pilote, alt: e.pilote.alt, controls: piloteControls(locale) },
    },
  };
}
