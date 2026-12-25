import { coverArt, lentilles, hasard, tirage, coupure, reclamations, lentillesControls, hasardControls, tirageControls, coupureControls, reclamationsControls, STRINGS as SS } from './custom/salle-optique.mjs';
export const slug = 'plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction';
const T = {
  fr: {
    lentilles: 'Figure 1 · 240 candidats classés par total, trois groupes de 80. Quatre questions, et la part de bonnes réponses dans chaque groupe. Écart entre les plus hauts et les plus bas totaux : +62,5, −43,8, +1,3 et −1,2 points. Pourcentages arrondis au dixième. Exemple construit.',
    hasard: 'Figure 2 · Questions à quatre choix, une seule bonne réponse, admission à la moitié. Admis en cochant au hasard : 26,2 % avec 4 questions, 11,4 % avec 8, 1,4 % avec 20, 0,06 % avec 40. Calcul de probabilité. Exemple construit.',
    tirage: 'Figure 3 · Deux copies de 20 questions tirées au hasard dans la même banque. Questions communes, en moyenne : 20 × 20 ÷ 40 = 10 ; 20 × 20 ÷ 80 = 5 ; 20 × 20 ÷ 400 = 1. Exemple construit.',
    coupure: 'Figure 4 · 60 minutes, 40 questions, une réponse toutes les 1,4 minute, coupure de la minute 24 à la minute 32, horloge qui ne s’arrête pas. Bilan : 0 + 20 = 20, 10 + 20 = 30, 17 + 20 = 37, ou 17 + 5 + 18 = 40 réponses. Exemple construit.',
    reclamations: 'Figure 5 · Six réclamations et les cinq éléments qui permettent d’y répondre. Règle : le sujet « plus facile » du voisin demande deux preuves, les versions des questions et la fiche de correction. Exemple construit.',
  },
  en: {
    lentilles: 'Figure 1 · 240 candidates sorted by total, three groups of 80. Four questions, and the share of right answers in each group. Difference between the highest and the lowest totals: +62.5, −43.8, +1.3 and −1.2 points. Percentages rounded to one decimal. Constructed example.',
    hasard: 'Figure 2 · Questions with four options, one right answer, pass mark at half. Passing by ticking at random: 26.2% with 4 questions, 11.4% with 8, 1.4% with 20, 0.06% with 40. A probability calculation. Constructed example.',
    tirage: 'Figure 3 · Two papers of 20 questions drawn at random from the same bank. Questions shared, on average: 20 × 20 ÷ 40 = 10; 20 × 20 ÷ 80 = 5; 20 × 20 ÷ 400 = 1. Constructed example.',
    coupure: 'Figure 4 · 60 minutes, 40 questions, one answer every 1.4 minutes, connection cut from minute 24 to minute 32, a clock that does not stop. Result: 0 + 20 = 20, 10 + 20 = 30, 17 + 20 = 37, or 17 + 5 + 18 = 40 answers. Constructed example.',
    reclamations: 'Figure 5 · Six complaints and the five things that make an answer possible. Rule: the neighbour’s “easier” paper needs two proofs, the question versions and the marking sheet. Constructed example.',
  },
  ar: {
    lentilles: 'الشكل 1 · 240 مترشحاً مرتّبين حسب المجموع، في ثلاث مجموعات من 80. أربعة أسئلة، ونسبة الإجابات الصحيحة في كل مجموعة. الفارق بين أعلى المجاميع وأدناها بالنقاط: 62.5 في السؤال 3، وناقص 43.8 في السؤال 7، و1.3 في السؤال 12، وناقص 1.2 في السؤال 18. النسب مقرّبة إلى رقم واحد بعد الفاصلة. مثال مركّب.',
    hasard: 'الشكل 2 · أسئلة بأربعة اختيارات وإجابة صحيحة واحدة، والنجاح عند النصف. نسبة النجاح بالاختيار العشوائي: 26.2% مع 4 أسئلة، و11.4% مع 8، و1.4% مع 20، و0.06% مع 40. حساب احتمالات. مثال مركّب.',
    tirage: 'الشكل 3 · ورقتان من 20 سؤالاً تُسحب عشوائياً من البنك نفسه. الأسئلة المشتركة في المتوسط: 20 × 20 ÷ 40 = 10، ثم 20 × 20 ÷ 80 = 5، ثم 20 × 20 ÷ 400 = 1. مثال مركّب.',
    coupure: 'الشكل 4 · 60 دقيقة، و40 سؤالاً، وإجابة كل 1.4 دقيقة، وانقطاع من الدقيقة 24 إلى الدقيقة 32، وساعة لا تتوقف. الحصيلة: 0 + 20 = 20، أو 10 + 20 = 30، أو 17 + 20 = 37، أو 17 + 5 + 18 = 40 إجابة. مثال مركّب.',
    reclamations: 'الشكل 5 · ست شكاوى والأشياء الخمسة التي تسمح بالإجابة عنها. القاعدة: ورقة الجار «الأسهل» تحتاج دليلين، نسخ الأسئلة وورقة التصحيح. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      lentilles: { svg: lentilles(e.lentilles, rtl), caption: t.lentilles, alt: e.lentilles.alt, controls: lentillesControls(locale) },
      hasard: { svg: hasard(e.hasard, rtl), caption: t.hasard, alt: e.hasard.alt, controls: hasardControls(locale) },
      tirage: { svg: tirage(e.tirage, rtl), caption: t.tirage, alt: e.tirage.alt, controls: tirageControls(locale) },
      coupure: { svg: coupure(e.coupure, rtl), caption: t.coupure, alt: e.coupure.alt, controls: coupureControls(locale) },
      reclamations: { svg: reclamations(e.reclamations, rtl), caption: t.reclamations, alt: e.reclamations.alt, controls: reclamationsControls(locale) },
    },
  };
}
