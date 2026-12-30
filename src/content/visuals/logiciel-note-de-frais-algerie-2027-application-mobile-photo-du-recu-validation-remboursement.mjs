import { coverArt, recu, parcours, pile, recuControls, parcoursControls, pileControls, STRINGS as NS } from './custom/notefrais.mjs';
export const slug = 'logiciel-note-de-frais-algerie-2027-application-mobile-photo-du-recu-validation-remboursement';
const T = {
  fr: {
    pile: 'Figure 1 · Faites varier le nombre d’employés qui se déplacent : la pile de reçus monte sur son pique-notes, une feuille de frais par employé attend sa signature, et l’écran du comptable se remplit d’une case par feuille ressaisie. Sous le dessin, le tableur de fin de mois dit ce qu’il tient encore à ce volume. Exemple construit : 8 reçus par employé et par mois, un chiffre inventé.',
    recu: 'Figure 2 · Activez les champs que le téléphone lit sur la photo : le marchand, la date, le montant, le mode de paiement, la catégorie proposée, la mission rattachée. Un champ activé est repéré sur le reçu et remplit la fiche ; un champ éteint reste à taper à la main. Dans tous les cas, l’employé confirme. Exemple construit : un reçu fictif, un marchand et un numéro de mission inventés, un montant sans devise.',
    parcours: 'Figure 3 · Choisissez une dépense : dans la politique, au-dessus du plafond, ou sans reçu. Le dessin montre le téléphone de l’employé (le montant face au plafond fixé par l’entreprise, le reçu, le statut affiché) et le parcours entre l’employé, le manager, la finance et le remboursement, avec l’endroit où la dépense s’arrête et ce qui la débloque. Exemple construit : des montants et des plafonds inventés, sans devise.',
  },
  en: {
    pile: 'Figure 1 · Change the number of employees who travel: the pile of receipts climbs its spike, one expense sheet per employee waits to be signed, and the accountant’s screen fills with one cell per sheet retyped. Under the drawing, the month-end spreadsheet says what it still holds at that volume. Constructed example: 8 receipts per employee per month, an invented figure.',
    recu: 'Figure 2 · Switch on the fields the phone reads from the photo: the merchant, the date, the amount, the payment method, the category proposed, the mission attached. A field that is on is located on the receipt and fills the form; a field that is off is left to type by hand. In every case, the employee confirms. Constructed example: a fictional receipt, an invented merchant and mission number, an amount with no currency.',
    parcours: 'Figure 3 · Choose an expense: within the policy, over the ceiling, or with no receipt. The drawing shows the employee’s phone (the amount against the ceiling set by the company, the receipt, the status displayed) and the route between the employee, the manager, finance and payback, with the place where the expense stops and what unblocks it. Constructed example: invented amounts and ceilings, with no currency.',
  },
  ar: {
    pile: 'الشكل 1 · غيّروا عدد الموظفين الذين يتنقلون: تعلو كومة الوصولات على مِغرزها، وتنتظر ورقة مصاريف لكل موظف توقيعها، وتمتلئ شاشة المحاسب بخانة لكل ورقة تُعاد كتابتها. وتحت الرسم، يقول جدول نهاية الشهر ما يزال يتحمّله عند هذا الحجم. مثال مركّب: ثمانية وصولات لكل موظف في الشهر، وهو رقم مخترَع.',
    recu: 'الشكل 2 · فعّلوا الخانات التي يقرؤها الهاتف من الصورة: التاجر، والتاريخ، والمبلغ، وطريقة الدفع، والصنف المقترَح، والمهمة المربوطة. الخانة المفعَّلة تُحدَّد على الوصل وتملأ البطاقة؛ والخانة المطفأة تبقى للكتابة باليد. وفي كل الحالات، الموظف يؤكد. مثال مركّب: وصل متخيَّل، وتاجر ورقم مهمة مخترَعان، ومبلغ دون عملة.',
    parcours: 'الشكل 3 · اختاروا مصروفاً: ضمن السياسة، أو فوق السقف، أو دون وصل. يُظهر الرسم هاتف الموظف (المبلغ مقابل السقف الذي حدّدته المؤسسة، والوصل، والحالة المعروضة) والمسار بين الموظف والمسؤول المباشر والمالية والتعويض، مع المكان الذي يتوقف فيه المصروف وما يفتح له الطريق. مثال مركّب: مبالغ وأسقف مخترَعة، دون عملة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = NS[locale] || NS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      pile: { svg: pile(e.pile, rtl), caption: t.pile, alt: e.pile.alt, controls: pileControls(locale) },
      recu: { svg: recu(e.recu, rtl), caption: t.recu, alt: e.recu.alt, controls: recuControls(locale) },
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt, controls: parcoursControls(locale) },
    },
  };
}
