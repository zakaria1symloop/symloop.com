import { coverArt, cinq, permissions, tournee, inventaire, chemins, cinqControls, permissionsControls, tourneeControls, inventaireControls, cheminsControls, STRINGS as SS } from './custom/application-android.mjs';
export const slug = 'creer-une-application-android-algerie-2027-telephones-modestes-batterie-permissions-apk-google-play';
const T = {
  fr: {
    cinq: 'Figure 1 · La même application à 5 h 40 sur cinq téléphones : stockage plein, écran éteint, notifications refusées, Android ancien, grand texte. Ce qui arrive, et ce qui le règle. Exemple construit : laiterie et téléphones inventés.',
    inventaire: 'Figure 2 · Les 14 téléphones rangés par version d’Android. À partir d’Android 10 : 12 téléphones, 7 versions, 6 gestes, soit 42 essais. Exemple construit.',
    tournee: 'Figure 3 · Six heures écran éteint, départ avec 80 % : en enregistrant toujours, 20 % et 360 points ; à chaque ferme, 50 % et 24 points. Exemple construit : taux inventés.',
    permissions: 'Figure 4 · Quatre permissions, cinq travaux. Un refus ouvre un détour, il ne bloque rien. Les photos passent par le sélecteur du système. Exemple construit.',
    chemins: 'Figure 5 · Google Play, équipe seulement ou fichier APK : qui reçoit la mise à jour, ce qu’on lui demande, ce qu’il faut surveiller. Exemple construit, règles lues en décembre 2026.',
  },
  en: {
    cinq: 'Figure 1 · The same app at 5:40 on five phones: storage full, screen off, notifications refused, old Android, large text. What happens, and what fixes it. Constructed example: invented dairy and phones.',
    inventaire: 'Figure 2 · The 14 phones arranged by Android version. From Android 10 up: 12 phones, 7 versions, 6 actions, that is 42 trials. Constructed example.',
    tournee: 'Figure 3 · Six hours with the screen off, starting at 80%: recording all the time, 20% and 360 points; at each farm, 50% and 24 points. Constructed example: invented rates.',
    permissions: 'Figure 4 · Four permissions, five jobs. A refusal opens a detour, it blocks nothing. Photos go through the system picker. Constructed example.',
    chemins: 'Figure 5 · Google Play, team only or APK file: who gets the update, what is asked of them, what to watch. Constructed example, rules read in December 2026.',
  },
  ar: {
    cinq: 'الشكل 1 · التطبيق نفسه في الساعة 5:40 على خمسة هواتف: ذاكرة ممتلئة، وشاشة مطفأة، وإشعارات مرفوضة، ونسخة Android قديمة، ونص كبير. ما الذي يحدث وما الذي يحلّه. مثال مركّب: الملبنة والهواتف من الخيال.',
    inventaire: 'الشكل 2 · الهواتف وعددها 14 مرتّبة حسب نسخة Android. ابتداءً من Android 10: عدد الهواتف 12 والنسخ 7 والحركات 6، فيكون مجموع التجارب 42. مثال مركّب.',
    tournee: 'الشكل 3 · ست ساعات والشاشة مطفأة، والانطلاق ببطارية 80%: مع التسجيل الدائم يبقى 20% وعدد النقاط 360، ومع التسجيل عند كل مزرعة يبقى 50% وعدد النقاط 24. مثال مركّب: النسب من الخيال.',
    permissions: 'الشكل 4 · أربعة أذونات وخمسة أعمال. الرفض يفتح طريقاً بديلاً ولا يوقف شيئاً. والصور تمرّ عبر منتقي النظام. مثال مركّب.',
    chemins: 'الشكل 5 · متجر Google Play أو الفريق فقط أو ملف APK: من يستلم التحديث، وما المطلوب منه، وما الذي يُراقَب. مثال مركّب، والقواعد قُرئت في ديسمبر 2026.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      cinq: { svg: cinq(e.cinq, rtl), caption: t.cinq, alt: e.cinq.alt, controls: cinqControls(locale) },
      inventaire: { svg: inventaire(e.inventaire, rtl), caption: t.inventaire, alt: e.inventaire.alt, controls: inventaireControls(locale) },
      tournee: { svg: tournee(e.tournee, rtl), caption: t.tournee, alt: e.tournee.alt, controls: tourneeControls(locale) },
      permissions: { svg: permissions(e.permissions, rtl), caption: t.permissions, alt: e.permissions.alt, controls: permissionsControls(locale) },
      chemins: { svg: chemins(e.chemins, rtl), caption: t.chemins, alt: e.chemins.alt, controls: cheminsControls(locale) },
    },
  };
}
