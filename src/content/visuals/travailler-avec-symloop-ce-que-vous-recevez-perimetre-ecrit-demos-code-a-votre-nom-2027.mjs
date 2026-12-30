import { coverArt, mains, appuis, dents, mainsControls, appuisControls, dentsControls, STRINGS as SS } from './custom/avecsymloop.mjs';
export const slug = 'travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027';
const T = {
  fr: {
    mains: 'Figure 1 · Faites glisser le moment du projet : la table montre ce qui est entre vos mains, du périmètre écrit aux comptes à votre nom. Exemple construit : l’ordre des moments, pas un calendrier.',
    appuis: 'Figure 2 · Cochez ce qui est ouvert au nom de votre entreprise : le dessin montre ce qui reste en place le jour où vous changez de prestataire. Exemple construit.',
    dents: 'Figure 3 · Choisissez ce que vous avez envoyé aux deux sociétés : les lignes où leurs réponses se font face sont celles que vous pouvez comparer. Exemple construit.',
  },
  en: {
    mains: 'Figure 1 · Drag the moment of the project: the table shows what is in your hands, from the written scope to the accounts in your name. Constructed example: the order of the moments, not a schedule.',
    appuis: 'Figure 2 · Tick what is opened in your company’s name: the drawing shows what stays in place the day you change supplier. Constructed example.',
    dents: 'Figure 3 · Choose what you sent to both companies: the lines where their answers face each other are the ones you can compare. Constructed example.',
  },
  ar: {
    mains: 'الشكل 1 · حرّكوا لحظة المشروع: تُظهر الطاولة ما بين أيديكم، من نطاق العمل المكتوب إلى الحسابات باسمكم. مثال افتراضي: ترتيب اللحظات وليس جدولاً زمنياً.',
    appuis: 'الشكل 2 · اختاروا ما هو مفتوح باسم مؤسستكم: يُظهر الرسم ما يبقى في مكانه يوم تغيّرون المزوّد. مثال افتراضي.',
    dents: 'الشكل 3 · اختاروا ما أرسلتموه إلى الشركتين: الأسطر التي يتقابل فيها الجوابان هي التي تستطيعون مقارنتها. مثال افتراضي.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      mains: { svg: mains(e.mains, rtl), caption: t.mains, alt: e.mains.alt, controls: mainsControls(locale) },
      appuis: { svg: appuis(e.appuis, rtl), caption: t.appuis, alt: e.appuis.alt, controls: appuisControls(locale) },
      dents: { svg: dents(e.dents, rtl), caption: t.dents, alt: e.dents.alt, controls: dentsControls(locale) },
    },
  };
}
