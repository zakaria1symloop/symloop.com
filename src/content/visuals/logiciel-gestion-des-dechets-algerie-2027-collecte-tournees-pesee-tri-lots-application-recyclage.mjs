import { coverArt, balle, humidite, bilan, preuves, ecrans, balleControls, humiditeControls, bilanControls, preuvesControls, ecransControls, STRINGS as SS } from './custom/dechets-papier.mjs';
export const slug = 'logiciel-gestion-des-dechets-algerie-2027-collecte-tournees-pesee-tri-lots-application-recyclage';
const T = {
  fr: {
    balle: 'Figure 1 · Quatre balles et les lots dont elles viennent. B-118 : 180 + 140 + 80 = 400 kg, trois lots sur 8. Exemple construit : lots, poids et clients inventés.',
    humidite: 'Figure 2 · Un lot de 900 kg de carton en cent carreaux de 9 kg. À 19 % d’humidité et avec une référence de 10 % : 900 × (100 − 19) ÷ (100 − 10) = 810 kg, soit 90 kg de moins. Exemple construit : référence inventée.',
    bilan: 'Figure 3 · Le bilan d’une journée. Sans erreur : 1 200 + 5 400 = 6 600 kg à retrouver, 2 800 + 3 500 + 270 + 30 = 6 600 kg retrouvés. Avec trois erreurs à la fois : 270 + 300 − 400 = 170 kg d’écart. Exemple construit.',
    preuves: 'Figure 4 · Les six étapes d’un kilo, prouvées ou de mémoire. Avec le téléphone hors ligne et la photo de l’afficheur : 2 étapes prouvées sur 6. Exemple construit : règle écrite pour cette page.',
    ecrans: 'Figure 5 · Dix informations, quatre personnes : le commerce ou le foyer en voit 4, le chauffeur 4, la cour 5, le gérant 10. Exemple construit.',
  },
  en: {
    balle: 'Figure 1 · Four bales and the lots they come from. B-118: 180 + 140 + 80 = 400 kg, three lots out of 8. Constructed example: invented lots, weights and customers.',
    humidite: 'Figure 2 · A lot of 900 kg of cardboard as one hundred tiles of 9 kg. At 19% moisture and with a reference of 10%: 900 × (100 − 19) ÷ (100 − 10) = 810 kg, that is 90 kg less. Constructed example: invented reference.',
    bilan: 'Figure 3 · The balance of one day. With no error: 1,200 + 5,400 = 6,600 kg to find, 2,800 + 3,500 + 270 + 30 = 6,600 kg found. With three errors at once: 270 + 300 − 400 = 170 kg of gap. Constructed example.',
    preuves: 'Figure 4 · The six steps of a kilo, proven or from memory. With the offline phone and the photo of the display: 2 steps proven out of 6. Constructed example: a rule written for this page.',
    ecrans: 'Figure 5 · Ten pieces of information, four people: the shop or household sees 4, the driver 4, the yard 5, the manager 10. Constructed example.',
  },
  ar: {
    balle: 'الشكل 1 · أربع بالات والدفعات التي جاءت منها. B-118: 180 + 140 + 80 = 400 كغ، ثلاث دفعات من 8. مثال مركّب: دفعات وأوزان وزبائن من الخيال.',
    humidite: 'الشكل 2 · دفعة من 900 كغ من الكرتون في مئة مربّع من 9 كغ. عند رطوبة 19% ومع مرجع قدره 10%: 900 × (100 − 19) ÷ (100 − 10) = 810 كغ، أي أقل بـ 90 كغ. مثال مركّب: مرجع من الخيال.',
    bilan: 'الشكل 3 · ميزان يوم واحد. دون خطأ: ما يجب أن نجده 1200 + 5400 = 6600 كغ، وما وجدناه 2800 + 3500 + 270 + 30 = 6600 كغ. ومع ثلاثة أخطاء معاً: الفارق 270 + 300 − 400 = 170 كغ. مثال مركّب.',
    preuves: 'الشكل 4 · المراحل الست لكيلوغرام واحد، مثبتة أو من الذاكرة. مع الهاتف دون اتصال وصورة الشاشة: المراحل المثبتة 2 من 6. مثال مركّب: قاعدة كُتبت لهذه الصفحة.',
    ecrans: 'الشكل 5 · عشر معلومات وأربعة أشخاص: يرى المحل أو البيت 4، والسائق 4، والساحة 5، والمسيّر 10. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      balle: { svg: balle(e.balle, rtl), caption: t.balle, alt: e.balle.alt, controls: balleControls(locale) },
      humidite: { svg: humidite(e.humidite, rtl), caption: t.humidite, alt: e.humidite.alt, controls: humiditeControls(locale) },
      bilan: { svg: bilan(e.bilan, rtl), caption: t.bilan, alt: e.bilan.alt, controls: bilanControls(locale) },
      preuves: { svg: preuves(e.preuves, rtl), caption: t.preuves, alt: e.preuves.alt, controls: preuvesControls(locale) },
      ecrans: { svg: ecrans(e.ecrans, rtl), caption: t.ecrans, alt: e.ecrans.alt, controls: ecransControls(locale) },
    },
  };
}
