import { coverArt, lundi, tri, chaine, panneau, matin, semaines, triControls, chaineControls, panneauControls, semainesControls, STRINGS as SS } from './custom/refonte.mjs';
export const slug = 'refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu';
const T = {
  fr: {
    lundi: 'Figure 1 · Deux semaines de demandes, puis cinq anciennes adresses dont quatre ne mènent plus nulle part. Exemple construit.',
    tri: 'Figure 2 · Choisissez la situation d’une ancienne page : l’enveloppe tombe dans son bac. Exemple construit.',
    chaine: 'Figure 3 · Faites glisser : un tampon par redirection, l’attente et le verdict changent. Durées construites.',
    panneau: 'Figure 4 · Cochez ce qui est prêt : les boîtes et les lampes répondent. Exemple construit.',
    matin: 'Figure 5 · La feuille de route du matin de la mise en ligne, en huit heures. Exemple construit.',
    semaines: 'Figure 6 · Choisissez une histoire : dix semaines de visites et de formulaires. Exemple construit, pas une prévision.',
  },
  en: {
    lundi: 'Figure 1 · Two weeks of requests, then five old addresses, four of which lead nowhere. Constructed example.',
    tri: 'Figure 2 · Choose an old page’s situation: the envelope falls into its tray. Constructed example.',
    chaine: 'Figure 3 · Drag: one postmark per redirect, the wait and the verdict change. Constructed durations.',
    panneau: 'Figure 4 · Tick what is ready: the boxes and the lamps answer. Constructed example.',
    matin: 'Figure 5 · The run sheet of launch morning, in eight hours. Constructed example.',
    semaines: 'Figure 6 · Choose a story: ten weeks of visits and forms. Constructed example, not a forecast.',
  },
  ar: {
    lundi: 'الشكل 1 · أسبوعان من الطلبات ثم خمسة عناوين قديمة أربعة منها لا تقود إلى شيء. مثال افتراضي.',
    tri: 'الشكل 2 · اختر حالة صفحة قديمة: يسقط الظرف في صندوقه. مثال افتراضي.',
    chaine: 'الشكل 3 · حرّك المؤشر: ختم لكل تحويل، ويتغير الانتظار والحكم. المدد افتراضية.',
    panneau: 'الشكل 4 · ضع علامة على ما هو جاهز: تجيب الصناديق والمصابيح. مثال افتراضي.',
    matin: 'الشكل 5 · ورقة صباح الإطلاق في ثماني ساعات. مثال افتراضي.',
    semaines: 'الشكل 6 · اختر قصة: عشرة أسابيع من الزيارات والاستمارات. مثال افتراضي لا توقّع.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      lundi: { svg: lundi(e.lundi, rtl), caption: t.lundi, alt: e.lundi.alt },
      tri: { svg: tri(e.tri, rtl), caption: t.tri, alt: e.tri.alt, controls: triControls(locale) },
      chaine: { svg: chaine(e.chaine, rtl), caption: t.chaine, alt: e.chaine.alt, controls: chaineControls(locale) },
      panneau: { svg: panneau(e.panneau, rtl), caption: t.panneau, alt: e.panneau.alt, controls: panneauControls(locale) },
      matin: { svg: matin(e.matin, rtl), caption: t.matin, alt: e.matin.alt },
      semaines: { svg: semaines(e.semaines, rtl), caption: t.semaines, alt: e.semaines.alt, controls: semainesControls(locale) },
    },
  };
}
