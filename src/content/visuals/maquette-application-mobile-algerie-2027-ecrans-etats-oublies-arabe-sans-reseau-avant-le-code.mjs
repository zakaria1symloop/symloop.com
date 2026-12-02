import { coverArt, jours, niveaux, carte, joursControls, niveauxControls, carteControls, STRINGS as SS } from './custom/maquetteapp.mjs';
export const slug = 'maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code';
const T = {
  fr: {
    jours: 'Figure 1 · Choisissez le jour : le même écran, tel que dessiné puis une fois la question réglée. Exemple construit.',
    niveaux: 'Figure 2 · Déplacez le niveau : ce qu’il règle, ce qu’il ne dit pas, et les fils qu’un changement tire. Exemple construit.',
    carte: 'Figure 3 · Ajoutez un rôle, le hors réseau, l’arabe : les écrans et les états se comptent sur le dessin. Exemple construit.',
  },
  en: {
    jours: 'Figure 1 · Choose the day: the same screen, as drawn, then once the question is settled. Constructed example.',
    niveaux: 'Figure 2 · Move the level: what it settles, what it does not say, and the threads a change pulls. Constructed example.',
    carte: 'Figure 3 · Add a role, offline, Arabic: screens and states are counted on the drawing. Constructed example.',
  },
  ar: {
    jours: 'الشكل 1 · اختر اليوم: الشاشة نفسها كما رُسمت، ثم بعد حسم السؤال. مثال افتراضي.',
    niveaux: 'الشكل 2 · حرّك المستوى: ما يحسمه، وما لا يقوله، والخيوط التي يشدها التغيير. مثال افتراضي.',
    carte: 'الشكل 3 · أضف دوراً، ثم العمل دون شبكة، ثم العربية: الشاشات والحالات تُعدّ على الرسم. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      jours: { svg: jours(e.jours, rtl), caption: t.jours, alt: e.jours.alt, controls: joursControls(locale) },
      niveaux: { svg: niveaux(e.niveaux, rtl), caption: t.niveaux, alt: e.niveaux.alt, controls: niveauxControls(locale) },
      carte: { svg: carte(e.carte, rtl), caption: t.carte, alt: e.carte.alt, controls: carteControls(locale) },
    },
  };
}
