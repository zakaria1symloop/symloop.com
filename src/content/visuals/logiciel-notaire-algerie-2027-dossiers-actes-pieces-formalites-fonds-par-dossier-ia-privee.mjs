import { coverArt, parcours, projet, etagere, parcoursControls, projetControls, etagereControls, STRINGS as NS } from './custom/notaire.mjs';
export const slug = 'logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee';
const T = {
  fr: {
    parcours: 'Figure 1 · Choisissez une étape du dossier : ouvert, pièces réunies, signé, suites faites. En haut, quatre bureaux (accueil, clerc, bureau du notaire, suivi) ; la chemise est posée sur le bureau de l’étape, et un trait montre le chemin parcouru. En dessous, les pièces de la liste de l’étude (reçues ou manquantes) et l’acte avec ses suites (projet relu, rendez-vous, trois étapes de l’étude). En bas, ce que l’on peut dire au client à cette étape. Exemple construit : un dossier, cinq pièces et trois étapes choisis pour le dessin ; les étapes sont numérotées, aucune n’est nommée, et aucune n’est une règle.',
    projet: 'Figure 2 · Choisissez ce que le projet d’acte reprend du dossier : les parties, le bien, les montants en unités, les dates, les clauses du modèle, les annexes. Un élément repris est relié au projet par une flèche, et son bloc se remplit. Un élément retapé a un lien coupé, et son bloc est surligné comme le risque d’un reste de l’acte du mois dernier. En bas, ce qui vient du dossier et ce qui est retapé. Exemple construit : six éléments choisis pour le dessin ; aucun montant ni aucune clause ne sont réels.',
    etagere: 'Figure 3 · Faites varier le nombre de dossiers ouverts à l’étude, de 20 à 160 : les étagères se remplissent, vingt chemises à la fois. Dans chaque bloc de 20, trois chemises portent une étiquette jaune (une pièce manque) et une porte une bande rouge (une étape après signature a passé la date que l’étude avait posée). Trois pastilles donnent les nombres ; à côté, la mémoire d’une personne suit, puis déborde. Sous le dessin, ce qu’elle tient encore à cette taille. Exemple construit : la répartition par bloc (3 et 1 pour 20 dossiers) et la limite de 40 dossiers pour une mémoire sont inventées pour le dessin ; ce ne sont ni des mesures, ni des valeurs normales, ni des objectifs.',
  },
  en: {
    parcours: 'Figure 1 · Choose a stage of the file: opened, documents gathered, signed, steps done. At the top, four desks (front desk, clerk, notary’s office, follow-up); the folder lies on the desk of the stage, and a line shows the way travelled. Below, the documents on the office’s list (received or missing) and the deed with what follows (draft read, appointment, three steps of the office). At the bottom, what the client can be told at that stage. Constructed example: one file, five documents and three steps chosen for the drawing; the steps are numbered, none is named, and none is a rule.',
    projet: 'Figure 2 · Choose what the draft deed takes from the file: the parties, the property, the amounts in units, the dates, the template clauses, the annexes. An item taken from the file is linked to the draft by an arrow, and its block fills in. A retyped item has a cut link, and its block is highlighted as the risk of something left over from last month’s deed. At the bottom, what comes from the file and what is retyped. Constructed example: six items chosen for the drawing; no amount and no clause is real.',
    etagere: 'Figure 3 · Change the number of open files at the office, from 20 to 160: the shelves fill up, twenty folders at a time. In each block of 20, three folders carry a yellow tag (a document is missing) and one carries a red band (a step after signing has passed the date the office had set). Three badges give the numbers; beside them, one person’s memory keeps up, then overflows. Under the drawing, what it still holds at that size. Constructed example: the split per block (3 and 1 for 20 files) and the limit of 40 files for one memory are invented for the drawing; they are neither measurements, nor normal values, nor targets.',
  },
  ar: {
    parcours: 'الشكل 1 · اختاروا مرحلة من مراحل الملف: مفتوح، الوثائق مكتملة، موقَّع، المراحل اللاحقة منجَزة. في الأعلى، أربعة مكاتب (الاستقبال، والمساعد، ومكتب الموثّق، والمتابعة)؛ والحافظة موضوعة على مكتب المرحلة، وخطّ يُظهر الطريق المقطوع. وتحتها، وثائق قائمة المكتب (وصلت أو ناقصة) والعقد وما يليه (مراجعة المشروع، والموعد، وثلاث مراحل للمكتب). وفي الأسفل، ما يمكن قوله للزبون في هذه المرحلة. مثال مركّب: ملف واحد، وخمس وثائق، وثلاث مراحل اختيرت للرسم؛ والمراحل مرقَّمة، ولا تُسمّى أيّ منها، ولا واحدة منها قاعدة.',
    projet: 'الشكل 2 · اختاروا ما يأخذه مشروع العقد من الملف: الأطراف، والعقار، والمبالغ بالوحدات، والتواريخ، وبنود النموذج، والملاحق. العنصر المأخوذ من الملف يربطه سهم بالمشروع، فيمتلئ جزؤه. والعنصر الذي يُعاد كتابته رابطه مقطوع، وجزؤه مظلَّل كخطر بقاء شيء من عقد الشهر الماضي. وفي الأسفل، ما يأتي من الملف وما يُعاد كتابته. مثال مركّب: ستة عناصر اختيرت للرسم؛ لا مبلغ ولا بند حقيقي.',
    etagere: 'الشكل 3 · غيّروا عدد الملفات المفتوحة في المكتب، من 20 إلى 160: تمتلئ الرفوف، عشرين حافظة في كل مرة. في كل كتلة من 20، ثلاث حوافظ تحمل بطاقة صفراء (تنقص وثيقة) وواحدة تحمل شريطاً أحمر (مرحلة بعد التوقيع فات التاريخ الذي وضعه المكتب لها). ثلاث شارات تعطي الأعداد؛ وبجانبها ذاكرة شخص واحد تتابع، ثم لا تعود تكفي. وتحت الرسم، ما تمسكه بعدُ عند هذا الحجم. مثال مركّب: التوزيع في كل كتلة (3 و1 لكل 20 ملفاً) وحدّ 40 ملفاً لذاكرة واحدة مخترَعان للرسم؛ ليسا قياساً، ولا قيمة عادية، ولا هدفاً.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = NS[locale] || NS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt, controls: parcoursControls(locale) },
      projet: { svg: projet(e.projet, rtl), caption: t.projet, alt: e.projet.alt, controls: projetControls(locale) },
      etagere: { svg: etagere(e.etagere, rtl), caption: t.etagere, alt: e.etagere.alt, controls: etagereControls(locale) },
    },
  };
}
