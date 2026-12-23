import { coverArt, facade, piles, demarche, lignes, facadeControls, pilesControls, demarcheControls, lignesControls, STRINGS as SS } from './custom/portailpublic.mjs';
export const slug = 'appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public';
const T = {
  fr: {
    facade: 'Figure 1 · Cochez les rôles écrits dans le cahier : chaque fenêtre s’allume quand quelqu’un, dans l’organisme, tient la rubrique. Exemple construit.',
    piles: 'Figure 2 · Faites glisser les mois après la livraison : la colonne française monte, la colonne arabe se vide. Exemple construit.',
    demarche: 'Figure 3 · Choisissez ce que le site offre pour une demande : les déplacements de l’usager, et ce qu’il faut construire. Exemple construit.',
    lignes: 'Figure 4 · Choisissez ce que le cahier écrit sur l’ancien site : cinq liens en circulation, et l’endroit où ils arrivent. Exemple construit.',
  },
  en: {
    facade: 'Figure 1 · Tick the roles written in the specification: each window lights up when someone inside the body keeps the section. Constructed example.',
    piles: 'Figure 2 · Drag the months after delivery: the French column rises, the Arabic column empties. Constructed example.',
    demarche: 'Figure 3 · Choose what the site offers for one request: the user’s trips, and what has to be built. Constructed example.',
    lignes: 'Figure 4 · Choose what the specification writes about the old site: five links in circulation, and where they land. Constructed example.',
  },
  ar: {
    facade: 'الشكل 1 · اختر الأدوار المكتوبة في دفتر الشروط: تضيء كل نافذة حين يتولى أحد داخل الهيئة القسم. مثال افتراضي.',
    piles: 'الشكل 2 · حرّك الأشهر بعد التسليم: العمود الفرنسي يرتفع والعمود العربي يفرغ. مثال افتراضي.',
    demarche: 'الشكل 3 · اختر ما يقدّمه الموقع لطلب واحد: تنقلات المواطن، وما يجب بناؤه. مثال افتراضي.',
    lignes: 'الشكل 4 · اختر ما يكتبه دفتر الشروط عن الموقع القديم: خمسة روابط متداولة، والمكان الذي تصل إليه. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      facade: { svg: facade(e.facade, rtl), caption: t.facade, alt: e.facade.alt, controls: facadeControls(locale) },
      piles: { svg: piles(e.piles, rtl), caption: t.piles, alt: e.piles.alt, controls: pilesControls(locale) },
      demarche: { svg: demarche(e.demarche, rtl), caption: t.demarche, alt: e.demarche.alt, controls: demarcheControls(locale) },
      lignes: { svg: lignes(e.lignes, rtl), caption: t.lignes, alt: e.lignes.alt, controls: lignesControls(locale) },
    },
  };
}
