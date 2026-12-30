import { coverArt, scene, horloge, souffleur, guichet, salle, sceneControls, horlogeControls, souffleurControls, guichetControls, salleControls, STRINGS as SS } from './custom/encheres-theatre.mjs';
export const slug = 'site-d-encheres-en-ligne-algerie-2027-creer-plateforme-application-lots-mises-minuteur-preuves';
const T = {
  fr: {
    scene: 'Figure 1 · Un chariot, six messages. Dans le groupe : 660, et 2 personnes se croient gagnantes. Avec la montre du téléphone : 3. Avec une seule horloge et une seule file : Karim, à 660 + 10 = 670. Exemple construit, montants inventés.',
    horloge: 'Figure 2 · Le groupe électrogène. Une mise à 10 secondes de la fin : la fin passe à 20:00:50, deux réponses arrivent, la vente finit à 20:01:45 à 330. Sans prolongation : 310. Exemple construit, montants inventés.',
    souffleur: 'Figure 3 · La fourgonnette. Maximum de Nadia : 750. Dernière offre de Karim : 720. Prix final : 720 + 10 = 730, et 750 − 730 = 20 restent cachés. Exemple construit, montants inventés.',
    guichet: 'Figure 4 · Les rayonnages. Une mise de 160, un numéro, 41. La réponse se perd, le téléphone redemande : 2 demandes, 1 mise écrite. Exemple construit, montants inventés.',
    salle: 'Figure 5 · Huit réclamations, cinq règles. Avec l’accès vérifié, la prolongation et le journal : 4 réglées, 4 ouvertes. Avec les cinq : 7 réglées, 8 − 7 = 1 ouverte. Exemple construit.',
  },
  en: {
    scene: 'Figure 1 · One forklift, six messages. In the group: 660, and 2 people believe they won. With the phone’s own clock: 3. With one clock and one queue: Karim, at 660 + 10 = 670. Constructed example, invented amounts.',
    horloge: 'Figure 2 · The generator. A bid 10 seconds before the end: the end moves to 20:00:50, two answers arrive, the sale ends at 20:01:45 at 330. Without extension: 310. Constructed example, invented amounts.',
    souffleur: 'Figure 3 · The van. Nadia’s maximum: 750. Karim’s last offer: 720. Final price: 720 + 10 = 730, and 750 − 730 = 20 stay hidden. Constructed example, invented amounts.',
    guichet: 'Figure 4 · The shelving. A bid of 160, one number, 41. The answer is lost, the phone asks again: 2 requests, 1 bid written. Constructed example, invented amounts.',
    salle: 'Figure 5 · Eight complaints, five rules. With checked access, the extension and the journal: 4 closed, 4 open. With all five: 7 closed, 8 − 7 = 1 open. Constructed example.',
  },
  ar: {
    scene: 'الشكل 1 · رافعة واحدة وست رسائل. في المجموعة: 660، ويظن 2 أنهما فازا. وبساعة الهاتف: 3. ومع ساعة واحدة وطابور واحد: كريم، بمبلغ 660 + 10 = 670. مثال مركّب، ومبالغ مخترعة.',
    horloge: 'الشكل 2 · المولّد الكهربائي. عرض قبل النهاية بـ10 ثوانٍ: تنتقل النهاية إلى 20:00:50، ويصل ردّان، وينتهي البيع عند 20:01:45 بمبلغ 330. ومن دون تمديد: 310. مثال مركّب، ومبالغ مخترعة.',
    souffleur: 'الشكل 3 · الشاحنة الصغيرة. حدّ نادية الأقصى: 750. وآخر عرض من كريم: 720. السعر النهائي: 720 + 10 = 730، ويبقى مخفياً 750 − 730 = 20. مثال مركّب، ومبالغ مخترعة.',
    guichet: 'الشكل 4 · الرفوف المعدنية. عرض بمبلغ 160 ورقم واحد هو 41. يضيع الجواب فيسأل الهاتف من جديد: الطلبات 2، والعروض المكتوبة 1. مثال مركّب، ومبالغ مخترعة.',
    salle: 'الشكل 5 · ثماني شكاوى وخمس قواعد. مع الدخول المتحقَّق منه والتمديد والسجل: 4 محلولة و4 مفتوحة. ومع القواعد الخمس: 7 محلولة، وتبقى مفتوحة 8 − 7 = 1. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      scene: { svg: scene(e.scene, rtl), caption: t.scene, alt: e.scene.alt, controls: sceneControls(locale) },
      horloge: { svg: horloge(e.horloge, rtl), caption: t.horloge, alt: e.horloge.alt, controls: horlogeControls(locale) },
      souffleur: { svg: souffleur(e.souffleur, rtl), caption: t.souffleur, alt: e.souffleur.alt, controls: souffleurControls(locale) },
      guichet: { svg: guichet(e.guichet, rtl), caption: t.guichet, alt: e.guichet.alt, controls: guichetControls(locale) },
      salle: { svg: salle(e.salle, rtl), caption: t.salle, alt: e.salle.alt, controls: salleControls(locale) },
    },
  };
}
