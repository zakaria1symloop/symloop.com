import { coverArt, question, autour, fenetre, sac, vie, questionControls, autourControls, fenetreControls, sacControls, vieControls, STRINGS as SS } from './custom/rfid-linogravure.mjs';
export const slug = 'logiciel-rfid-algerie-2027-inventaire-tracabilite-etiquettes-lecteurs-rfid-ou-code-barre';
const T = {
  fr: {
    question: 'Figure 1 · Cinq questions, quatre étiquettes. Pour 300 pièces en sacs fermés : l’UHF, qui lit sans voir. À la caisse : le code-barres. Exemple construit.',
    autour: 'Figure 2 · Les mêmes 24 étiquettes dans cinq situations. Linge mouillé : 15 lues, 24 − 15 = 9 ratées. Puissance trop forte : 24 + 6 = 30 numéros, dont 6 du voisin. Exemple construit : nombres inventés, pas une mesure.',
    fenetre: 'Figure 3 · Quatre chariots, 17 lectures. Fenêtre de 3 s : 6 passages. De 5 à 8 s : 4 passages, le bon compte. À 9 s : 3. Exemple construit.',
    sac: 'Figure 4 · Un sac de 12 + 8 + 4 = 24 pièces, et trois listes. Deux pièces manquantes et deux d’un autre hôtel : 22 + 2 = 24 lues. Le compte est juste, le sac est faux. Exemple construit.',
    vie: 'Figure 5 · Le drap D-0417 et ses cinq points de lecture. Avec la sortie et l’entrée seulement : 3 réponses sur 7. Avec les cinq : 7 sur 7. Exemple construit.',
  },
  en: {
    question: 'Figure 1 · Five questions, four labels. For 300 pieces in closed bags: UHF, which reads without seeing. At the till: the barcode. Constructed example.',
    autour: 'Figure 2 · The same 24 tags in five situations. Wet linen: 15 read, 24 − 15 = 9 missed. Too much power: 24 + 6 = 30 numbers, 6 of them from next door. Constructed example: invented numbers, not a measure.',
    fenetre: 'Figure 3 · Four trolleys, 17 reads. Window of 3 s: 6 passages. From 5 to 8 s: 4 passages, the right count. At 9 s: 3. Constructed example.',
    sac: 'Figure 4 · A bag of 12 + 8 + 4 = 24 pieces, and three lists. Two pieces missing and two from another hotel: 22 + 2 = 24 read. The count is right, the bag is wrong. Constructed example.',
    vie: 'Figure 5 · Sheet D-0417 and its five reading points. With the exit and the entry only: 3 answers out of 7. With all five: 7 out of 7. Constructed example.',
  },
  ar: {
    question: 'الشكل 1 · خمسة أسئلة وأربع بطاقات. لـ 300 قطعة في أكياس مغلقة: UHF التي تقرأ دون أن ترى. وعند الصندوق: الرمز الشريطي. مثال مركّب.',
    autour: 'الشكل 2 · البطاقات الـ 24 نفسها في خمس حالات. بياضات مبلّلة: المقروءة 15، والفائتة 24 − 15 = 9. وقدرة عالية جداً: 24 + 6 = 30 رقماً، منها 6 من الجيران. مثال مركّب: أرقام من الخيال، لا قياس.',
    fenetre: 'الشكل 3 · أربع عربات و17 قراءة. نافذة من 3 ثوانٍ: 6 مرورات. من 5 إلى 8 ثوانٍ: 4 مرورات، وهو العدد الصحيح. وعند 9 ثوانٍ: 3. مثال مركّب.',
    sac: 'الشكل 4 · كيس فيه 12 + 8 + 4 = 24 قطعة، وثلاث قوائم. قطعتان ناقصتان وقطعتان من فندق آخر: المقروء 22 + 2 = 24. العدد صحيح، والكيس خاطئ. مثال مركّب.',
    vie: 'الشكل 5 · الشرشف D-0417 ونقاط قراءته الخمس. مع الخروج والدخول فقط: 3 أجوبة من 7. ومع النقاط الخمس: 7 من 7. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      question: { svg: question(e.question, rtl), caption: t.question, alt: e.question.alt, controls: questionControls(locale) },
      autour: { svg: autour(e.autour, rtl), caption: t.autour, alt: e.autour.alt, controls: autourControls(locale) },
      fenetre: { svg: fenetre(e.fenetre, rtl), caption: t.fenetre, alt: e.fenetre.alt, controls: fenetreControls(locale) },
      sac: { svg: sac(e.sac, rtl), caption: t.sac, alt: e.sac.alt, controls: sacControls(locale) },
      vie: { svg: vie(e.vie, rtl), caption: t.vie, alt: e.vie.alt, controls: vieControls(locale) },
    },
  };
}
