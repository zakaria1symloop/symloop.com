import { coverArt, rosace, metier, quartiers, rosaceControls, metierControls, quartiersControls, STRINGS as SS } from './custom/appcomme.mjs';
export const slug = 'creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire';
const T = {
  fr: {
    rosace: 'Figure 1 · Choisissez le modèle : l’aiguille tourne vers la brique qui décide, les onze autres changent d’émail. Jugement construit.',
    metier: 'Figure 2 · Cochez les conditions de votre ville : chaque bande tissée ajoute des briques et en fait attendre. Jugement construit.',
    quartiers: 'Figure 3 · Ouvrez des quartiers : les mêmes soixante chauffeurs se dispersent. Exemple construit.',
  },
  en: {
    rosace: 'Figure 1 · Choose the model: the needle turns to the brick that decides, the other eleven change glaze. Constructed judgement.',
    metier: 'Figure 2 · Tick the conditions of your city: each woven band adds bricks and makes others wait. Constructed judgement.',
    quartiers: 'Figure 3 · Open districts: the same sixty drivers spread out. Constructed example.',
  },
  ar: {
    rosace: 'الشكل 1 · اختر النموذج: تدور الإبرة نحو اللبنة الحاسمة، وتغيّر القطع الأخرى لونها. تقدير افتراضي.',
    metier: 'الشكل 2 · حدد شروط مدينتك: كل شريط منسوج يضيف لبنات ويؤجل أخرى. تقدير افتراضي.',
    quartiers: 'الشكل 3 · افتح أحياء: السائقون الستون أنفسهم يتفرقون. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      rosace: { svg: rosace(e.rosace, rtl), caption: t.rosace, alt: e.rosace.alt, controls: rosaceControls(locale) },
      metier: { svg: metier(e.metier, rtl), caption: t.metier, alt: e.metier.alt, controls: metierControls(locale) },
      quartiers: { svg: quartiers(e.quartiers, rtl), caption: t.quartiers, alt: e.quartiers.alt, controls: quartiersControls(locale) },
    },
  };
}
