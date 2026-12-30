import { coverArt, lecture, tri, chaises, besoins, roles, lectureControls, triControls, chaisesControls, besoinsControls, rolesControls, STRINGS as SS } from './custom/classeur-mosaique.mjs';
export const slug = 'transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android';
const T = {
  fr: {
    lecture: 'Figure 1 · Cinq détails d’un classeur, ce qu’ils veulent dire et ce qu’ils deviennent : ligne jaune, colonne cachée, « +2 » (30 + 2 = 32), bouton, Feuil3 (3 jours). Exemple construit : entreprise et classeur inventés.',
    tri: 'Figure 2 · Six réservations triées de trois façons. Tout le tableau : 0 ligne fausse sur 6. La seule colonne des samedis : 4 sur 6. Dans l’application : 0 sur 6. Exemple construit.',
    chaises: 'Figure 3 · Le même samedi, avec deux copies ou avec l’application. Pour 200 chaises demandées : 200 + 200 = 400 promises, 400 − 320 = 80 en trop ; l’application répond 320 − 200 = 120. Exemple construit : un carreau vaut 10 chaises.',
    besoins: 'Figure 4 · Sept besoins, quatre façons. La première colonne sans trou est la plus légère qui suffit ; « à vérifier » ne compte pas. Exemple construit : règle écrite pour cette page.',
    roles: 'Figure 5 · Les 12 colonnes du fichier, et ce que chacun reçoit : 7 pour la réservation, 6 pour le chauffeur, 4 pour le gérant. Exemple construit : colonnes inventées.',
  },
  en: {
    lecture: 'Figure 1 · Five details of a workbook, what they mean and what they become: yellow row, hidden column, “+2” (30 + 2 = 32), button, Sheet3 (3 days). Constructed example: invented company and workbook.',
    tri: 'Figure 2 · Six bookings sorted in three ways. The whole table: 0 wrong rows of 6. The Saturday column alone: 4 of 6. In the app: 0 of 6. Constructed example.',
    chaises: 'Figure 3 · The same Saturday, with two copies or with the app. For 200 chairs requested: 200 + 200 = 400 promised, 400 − 320 = 80 too many; the app answers 320 − 200 = 120. Constructed example: one tile stands for 10 chairs.',
    besoins: 'Figure 4 · Seven needs, four ways. The first column with no gap is the lightest one that is enough; “to check” does not count. Constructed example: a rule written for this page.',
    roles: 'Figure 5 · The 12 columns of the file, and what each person receives: 7 for the booking desk, 6 for the driver, 4 for the manager. Constructed example: invented columns.',
  },
  ar: {
    lecture: 'الشكل 1 · خمسة تفاصيل في مصنّف، وما تعنيه، وما تصبح عليه: السطر الأصفر، والعمود المخفي، و«+2» (30 + 2 = 32)، والزر، والورقة Feuil3 (3 أيام). مثال مركّب: شركة ومصنّف من الخيال.',
    tri: 'الشكل 2 · ستة حجوزات مرتّبة بثلاث طرق. الجدول كله: 0 سطر خاطئ من 6. عمود أيام السبت وحده: 4 من 6. في التطبيق: 0 من 6. مثال مركّب.',
    chaises: 'الشكل 3 · السبت نفسه مع نسختين أو مع التطبيق. لطلب 200 كرسي: 200 + 200 = 400 موعودة، و400 − 320 = 80 زائدة، أما التطبيق فيجيب 320 − 200 = 120. مثال مركّب: كل قطعة زليج تساوي 10 كراسي.',
    besoins: 'الشكل 4 · سبع حاجات وأربع طرق. أول عمود دون فراغ هو أخفّ ما يكفي، و«للتحقّق» لا تُحتسب. مثال مركّب: قاعدة كُتبت لهذه الصفحة.',
    roles: 'الشكل 5 · أعمدة الملف وعددها 12، وما يصل إلى كل واحد: 7 للحجز، و6 للسائق، و4 للمسيّر. مثال مركّب: أعمدة من الخيال.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      lecture: { svg: lecture(e.lecture, rtl), caption: t.lecture, alt: e.lecture.alt, controls: lectureControls(locale) },
      tri: { svg: tri(e.tri, rtl), caption: t.tri, alt: e.tri.alt, controls: triControls(locale) },
      chaises: { svg: chaises(e.chaises, rtl), caption: t.chaises, alt: e.chaises.alt, controls: chaisesControls(locale) },
      besoins: { svg: besoins(e.besoins, rtl), caption: t.besoins, alt: e.besoins.alt, controls: besoinsControls(locale) },
      roles: { svg: roles(e.roles, rtl), caption: t.roles, alt: e.roles.alt, controls: rolesControls(locale) },
    },
  };
}
