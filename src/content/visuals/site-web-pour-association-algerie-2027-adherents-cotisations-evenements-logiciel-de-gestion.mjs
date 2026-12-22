import { coverArt, ecran, registre, moments, ecranControls, registreControls, momentsControls, STRINGS as OS } from './custom/association.mjs';
export const slug = 'site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion';
const T = {
  fr: {
    ecran: 'Figure 1 · Activez les pages du site public : « Qui sommes-nous », « Calendrier », « Adhérer », « Nous aider », « Actualités », « Contact ». Sur l’écran du téléphone, chaque page activée devient une tuile pleine, et la question qu’un nouveau venu se pose trouve sa réponse sur le site, à toute heure. Chaque page absente laisse un pointillé : la question part ailleurs (un membre, le groupe de discussion, le secrétaire, le président, le réseau social, une connaissance) et une bulle arrive sur le téléphone d’un bénévole. Exemple construit : six pages et six questions choisies pour le dessin.',
    registre: 'Figure 2 · Faites varier le nombre d’adhérents, de 30 à 240 : le registre de la saison se remplit, une fiche par adhérent, trente par rangée, chacune à la couleur de sa cotisation (payée, appelée, en retard, non renouvelée). Quatre compteurs donnent le détail ; à côté, le tableur passe d’une copie à trois copies qui ne disent plus la même chose. Sous le dessin, ce que le tableur sait encore dire à cette taille. Exemple construit : la répartition par rangée (18 payées, 6 appelées, 4 en retard, 2 non renouvelées) est inventée pour le dessin, ce n’est pas une mesure.',
    moments: 'Figure 3 · Choisissez un moment de l’année : la rentrée et les renouvellements, le jour d’un événement, le changement de bureau. Sur le cercle de la saison, le repère choisi s’allume, et sa scène se dessine à côté : quatre fiches d’adhérents et l’état de leur cotisation, douze places avec les présents pointés et la liste d’attente, ou la clé qui passe du bureau sortant au nouveau bureau au-dessus de ce qui reste au nom de l’association. Dessous, ce que fait le logiciel à ce moment, et ce qui se perd sans lui. Exemple construit : trois moments choisis pour le dessin.',
  },
  en: {
    ecran: 'Figure 1 · Switch the pages of the public site on: “About us”, “Calendar”, “Join”, “Help us”, “News”, “Contact”. On the phone screen, each page switched on becomes a solid tile, and the question a newcomer asks finds its answer on the site, at any hour. Each missing page leaves a dashed outline: the question goes elsewhere (a member, the group chat, the secretary, the president, the social network, someone you know) and a bubble lands on a volunteer’s phone. Constructed example: six pages and six questions chosen for the drawing.',
    registre: 'Figure 2 · Change the number of members, from 30 to 240: the season’s roll fills up, one card per member, thirty per row, each in the colour of its dues (paid, called, late, not renewed). Four counters give the detail; beside them, the spreadsheet goes from one copy to three copies that no longer say the same thing. Under the drawing, what the spreadsheet can still tell at that size. Constructed example: the split per row (18 paid, 6 called, 4 late, 2 not renewed) is invented for the drawing, it is not a measurement.',
    moments: 'Figure 3 · Choose a moment of the year: the start of the season and renewals, the day of an event, the change of committee. On the ring of the season, the chosen mark lights up, and its scene is drawn beside it: four member cards and the state of their dues, twelve places with those present ticked and the waiting list, or the key passing from the outgoing committee to the new one above what stays in the association’s name. Below, what the software does at that moment, and what is lost without it. Constructed example: three moments chosen for the drawing.',
  },
  ar: {
    ecran: 'الشكل 1 · فعّلوا صفحات الموقع العمومي: «من نحن»، «الرزنامة»، «الانخراط»، «ساعدونا»، «الأخبار»، «اتصلوا بنا». على شاشة الهاتف، كل صفحة مفعَّلة تصير مربعاً ممتلئاً، والسؤال الذي يطرحه القادم الجديد يجد جوابه في الموقع، في أي ساعة. وكل صفحة غائبة تترك إطاراً متقطعاً: يذهب السؤال إلى مكان آخر (أحد الأعضاء، أو مجموعة المحادثة، أو الكاتب العام، أو الرئيس، أو الشبكة الاجتماعية، أو أحد المعارف) وتصل فقاعة إلى هاتف أحد المتطوعين. مثال مركّب: ست صفحات وستة أسئلة اختيرت للرسم.',
    registre: 'الشكل 2 · غيّروا عدد المنخرطين، من 30 إلى 240: يمتلئ سجلّ الموسم، بطاقة لكل منخرط، ثلاثون في كل صف، وكل بطاقة بلون اشتراكها (مدفوع، مطلوب، متأخر، غير مجدَّد). أربعة عدّادات تعطي التفصيل؛ وبجانبها ينتقل الجدول من نسخة واحدة إلى ثلاث نسخ لم تعد تقول الشيء نفسه. وتحت الرسم، ما يستطيع الجدول أن يقوله بعدُ عند هذا الحجم. مثال مركّب: التوزيع في كل صف (18 مدفوعة، 6 مطلوبة، 4 متأخرة، 2 غير مجدَّدة) مخترَع للرسم، وليس قياساً.',
    moments: 'الشكل 3 · اختاروا لحظة من السنة: بداية الموسم والتجديدات، أو يوم النشاط، أو تغيير المكتب. على دائرة الموسم تضيء العلامة المختارة، ويُرسم مشهدها بجانبها: أربع بطاقات منخرطين وحالة اشتراك كل واحد، أو اثنا عشر مكاناً مع الحاضرين المسجَّلين وقائمة الانتظار، أو المفتاح الذي ينتقل من المكتب المنتهية عهدته إلى المكتب الجديد فوق ما يبقى باسم الجمعية. وتحته، ما يفعله البرنامج في هذه اللحظة، وما يضيع دونه. مثال مركّب: ثلاث لحظات اختيرت للرسم.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = OS[locale] || OS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      ecran: { svg: ecran(e.ecran, rtl), caption: t.ecran, alt: e.ecran.alt, controls: ecranControls(locale) },
      registre: { svg: registre(e.registre, rtl), caption: t.registre, alt: e.registre.alt, controls: registreControls(locale) },
      moments: { svg: moments(e.moments, rtl), caption: t.moments, alt: e.moments.alt, controls: momentsControls(locale) },
    },
  };
}
