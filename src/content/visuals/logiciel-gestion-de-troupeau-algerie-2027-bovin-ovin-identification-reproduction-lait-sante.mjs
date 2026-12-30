import { coverArt, etable, geste, colonnes, etableControls, gesteControls, colonnesControls, STRINGS as OS } from './custom/troupeau.mjs';
export const slug = 'logiciel-gestion-de-troupeau-algerie-2027-bovin-ovin-identification-reproduction-lait-sante';
const T = {
  fr: {
    etable: 'Figure 1 · Faites varier la taille du troupeau, de 20 à 160 animaux : l’étable dessinée vue d’en haut se remplit, une case de vingt animaux à la fois, chaque animal à la couleur de ce qu’il attend (mise bas attendue ce mois, en retard à une étape, rappel de soin noté, rien à faire aujourd’hui). Quatre boucles d’oreille donnent les nombres ; à côté, le cahier tient, puis déborde. Sous le dessin, ce que le cahier et la mémoire tiennent encore à cette taille. Exemple construit : la répartition par case (3 mises bas attendues, 2 animaux en retard, 1 rappel de soin, 14 animaux sans rien à faire) et la limite de 40 animaux pour le cahier sont inventées pour le dessin ; ce ne sont ni des mesures, ni des valeurs normales.',
    geste: 'Figure 2 · Choisissez un événement : une naissance, un soin noté, une pesée, une vente. En haut, la boucle de l’animal et les trois gros boutons du téléphone : lire la boucle, choisir l’événement, indiquer l’essentiel et valider. En dessous, les quatre endroits que cet événement met à jour : la fiche de l’animal, le calendrier, l’effectif et la vue du propriétaire, chacun avec son petit dessin. Exemple construit : quatre événements choisis pour le dessin, et un numéro de boucle (0427) inventé ; aucun poids, aucun soin et aucune date ne sont réels.',
    colonnes: 'Figure 3 · Activez ou coupez six lignes : le lait, l’aliment par lot, les mises bas, le journal de santé, le poids, les mouvements. Une ligne notée par animal donne à chacun des deux animaux sa propre case, avec un nombre de carrés différent : deux bêtes qui se ressemblaient deviennent différentes. Une ligne coupée devient une seule bande grise, qui dit ce qui reste une moyenne pour tout le troupeau. Exemple construit : les carrés sont des unités inventées pour le dessin, ni litres ni kilos, et les numéros de boucle 0412 et 0427 sont inventés.',
  },
  en: {
    etable: 'Figure 1 · Change the size of the herd, from 20 to 160 animals: the shed, drawn from above, fills up one pen of twenty animals at a time, each animal in the colour of what it is waiting for (birth due this month, late at a step, care reminder noted, nothing to do today). Four ear tags give the numbers; beside them, the notebook holds, then overflows. Under the drawing, what the notebook and memory still hold at that size. Constructed example: the split per pen (3 births due, 2 animals late, 1 care reminder, 14 animals with nothing to do) and the notebook’s limit of 40 animals are invented for the drawing; they are neither measurements nor normal values.',
    geste: 'Figure 2 · Choose an event: a birth, a treatment noted, a weighing, a sale. At the top, the animal’s ear tag and the three big buttons of the phone: read the tag, choose the event, enter the essentials and confirm. Below, the four places this event updates: the animal’s record, the calendar, the herd count and the owner’s view, each with its own small drawing. Constructed example: four events chosen for the drawing, and an invented ear-tag number (0427); no weight, no treatment and no date is real.',
    colonnes: 'Figure 3 · Switch six lines on or off: milk, feed by group, births, the health journal, weight, movements. A line recorded per animal gives each of the two animals its own cell, with a different number of squares: two animals that looked alike become different. A line switched off becomes a single grey band, which says what stays an average for the whole herd. Constructed example: the squares are units invented for the drawing, neither litres nor kilos, and the ear-tag numbers 0412 and 0427 are invented.',
  },
  ar: {
    etable: 'الشكل 1 · غيّروا حجم القطيع، من 20 إلى 160 حيواناً: يمتلئ الإسطبل المرسوم من فوق، حظيرة من عشرين حيواناً في كل مرة، وكل حيوان بلون ما ينتظره (ولادة منتظَرة هذا الشهر، أو متأخر عن مرحلة، أو تذكير بعلاج مسجَّل، أو لا شيء يُفعل اليوم). أربع حلقات أذن تعطي الأعداد؛ وبجانبها الدفتر يكفي، ثم لا يعود يكفي. وتحت الرسم، ما يمسكه الدفتر والذاكرة بعدُ عند هذا الحجم. مثال مركّب: التوزيع في كل حظيرة (3 ولادات منتظَرة، وحيوانان متأخران، وتذكير واحد بعلاج، و14 حيواناً لا شيء يُفعل لها) وحدّ 40 حيواناً للدفتر مخترَعان للرسم؛ ليسا قياساً ولا قيمة عادية.',
    geste: 'الشكل 2 · اختاروا حدثاً: ولادة، أو علاجاً مسجَّلاً، أو وزناً، أو بيعاً. في الأعلى، حلقة أذن الحيوان والأزرار الكبيرة الثلاثة في الهاتف: قراءة الحلقة، واختيار الحدث، وإدخال الأساسي ثم التأكيد. وتحتها، الأماكن الأربعة التي يحدّثها هذا الحدث: بطاقة الحيوان، والرزنامة، وتعداد القطيع، ونظرة المالك، ولكل واحد رسمه الصغير. مثال مركّب: أربعة أحداث اختيرت للرسم، ورقم حلقة (0427) مخترَع؛ لا وزن ولا علاج ولا تاريخ حقيقي.',
    colonnes: 'الشكل 3 · فعّلوا ستة أسطر أو أوقفوها: الحليب، والعلف حسب المجموعة، والولادات، وسجلّ الصحة، والوزن، والحركات. السطر المسجَّل لكل حيوان يعطي كل واحد من الحيوانين خانته، بعدد مختلف من المربعات: حيوانان كانا متشابهين يصيران مختلفين. والسطر الموقَف يصير شريطاً رمادياً واحداً، يقول ما يبقى معدّلاً للقطيع كله. مثال مركّب: المربعات وحدات مخترَعة للرسم، ليست لترات ولا كيلوغرامات، ورقما الحلقتين 0412 و0427 مخترَعان.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = OS[locale] || OS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      etable: { svg: etable(e.etable, rtl), caption: t.etable, alt: e.etable.alt, controls: etableControls(locale) },
      geste: { svg: geste(e.geste, rtl), caption: t.geste, alt: e.geste.alt, controls: gesteControls(locale) },
      colonnes: { svg: colonnes(e.colonnes, rtl), caption: t.colonnes, alt: e.colonnes.alt, controls: colonnesControls(locale) },
    },
  };
}
