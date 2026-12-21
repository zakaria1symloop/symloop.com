import { coverArt, immeuble, parcours, appli, immeubleControls, parcoursControls, appliControls, STRINGS as SS } from './custom/syndic.mjs';
export const slug = 'logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations';
const T = {
  fr: {
    immeuble: 'Figure 1 · Faites varier le nombre de lots : l’immeuble gagne un étage tous les dix lots, chaque fenêtre est un lot à jour ou en retard, et quatre lignes disent ce qui se suit encore à la main. Exemple construit : des seuils inventés, pas une mesure.',
    parcours: 'Figure 2 · Choisissez une réclamation : le dessin montre son chemin, du téléphone du résident au gestionnaire, à l’intervenant, à la note de clôture, puis de nouveau au résident. Exemple construit.',
    appli: 'Figure 3 · Activez les écrans de l’application des résidents : le téléphone se remplit, et chaque écran enlève une question que les résidents posaient au gestionnaire par téléphone. Exemple construit.',
  },
  en: {
    immeuble: 'Figure 1 · Change the number of units: the building gains a floor every ten units, each window is a unit that is up to date or late, and four lines say what can still be followed by hand. Constructed example: invented thresholds, not a measurement.',
    parcours: 'Figure 2 · Choose a complaint: the drawing shows its path, from the resident’s phone to the manager, to the contractor, to the closing note, then back to the resident. Constructed example.',
    appli: 'Figure 3 · Switch on the screens of the residents’ app: the phone fills in, and each screen removes a question residents used to put to the manager by phone. Constructed example.',
  },
  ar: {
    immeuble: 'الشكل 1 · غيّروا عدد الحصص: تزيد العمارة طابقاً كل عشر حصص، وكل نافذة حصة بلا تأخير أو متأخرة، وأربعة أسطر تقول ما الذي ما زال يُتابَع باليد. مثال مركّب: عتبات مخترَعة وليست قياساً.',
    parcours: 'الشكل 2 · اختاروا شكوى: يُظهر الرسم مسارها، من هاتف الساكن إلى المسيّر، ثم المتدخّل، ثم ملاحظة الإغلاق، ثم إلى الساكن من جديد. مثال مركّب.',
    appli: 'الشكل 3 · فعّلوا شاشات تطبيق السكان: يمتلئ الهاتف، وكل شاشة تزيل سؤالاً كان السكان يطرحونه على المسيّر بالهاتف. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      immeuble: { svg: immeuble(e.immeuble, rtl), caption: t.immeuble, alt: e.immeuble.alt, controls: immeubleControls(locale) },
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt, controls: parcoursControls(locale) },
      appli: { svg: appli(e.appli, rtl), caption: t.appli, alt: e.appli.alt, controls: appliControls(locale) },
    },
  };
}
