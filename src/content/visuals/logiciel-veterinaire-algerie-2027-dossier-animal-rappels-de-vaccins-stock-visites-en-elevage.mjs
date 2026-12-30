import { coverArt, fiches, visite, circuit, fichesControls, visiteControls, circuitControls, STRINGS as VS } from './custom/veterinaire.mjs';
export const slug = 'logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage';
const T = {
  fr: {
    fiches: 'Figure 1 · Faites varier le nombre d’animaux suivis par le cabinet, de 40 à 320 : le mur de fiches se remplit, quarante fiches à la fois, et quatre fiches par bloc portent un repère pour un rappel dû ce mois (répondu, envoyé sans réponse, oublié). Quatre pages de calendrier donnent les nombres ; à côté, le tiroir de fiches papier suffit, puis déborde. Sous le dessin, ce que le tiroir dit encore à cette taille. Exemple construit : la répartition par bloc (2 rappels répondus, 1 envoyé sans réponse, 1 oublié, pour 40 animaux) et la limite de 80 animaux pour le tiroir sont inventées pour le dessin ; ce ne sont ni des mesures, ni des valeurs normales, ni des objectifs.',
    visite: 'Figure 2 · Choisissez une visite : un animal au cabinet, une visite à domicile, une tournée en élevage. En haut, la scène. En dessous, quatre lignes sur trois moments (pendant la visite, au retour le soir, à la date choisie) : où la note est écrite, ce qui sort du stock, quand la facture apparaît, quand le rappel apparaît. Exemple construit : trois visites choisies pour le dessin, et trois fermes numérotées ; aucun produit, aucune dose et aucune date ne sont réels.',
    circuit: 'Figure 3 · Reliez ou coupez six endroits : la fiche de l’animal, le stock, la facture, le rappel, l’espace du propriétaire, le tableau de bord. Un endroit relié reçoit un fil qui part de la fiche de visite, et il est rempli sans ressaisie. Un endroit coupé a un fil interrompu, et il dit où il est retapé plus tard. En bas, la liste de ce qui est saisi une fois et de ce qui est retapé. Exemple construit : six endroits choisis pour le dessin.',
  },
  en: {
    fiches: 'Figure 1 · Change the number of animals followed by the practice, from 40 to 320: the wall of cards fills up forty cards at a time, and four cards per block carry a mark for a reminder due this month (answered, sent with no answer, forgotten). Four calendar pages give the numbers; beside them, the drawer of paper cards holds, then overflows. Under the drawing, what the drawer still tells at that size. Constructed example: the split per block (2 reminders answered, 1 sent with no answer, 1 forgotten, for 40 animals) and the drawer’s limit of 80 animals are invented for the drawing; they are neither measurements, nor normal values, nor targets.',
    visite: 'Figure 2 · Choose a visit: an animal at the practice, a home visit, a farm round. At the top, the scene. Below, four lanes on three moments (during the visit, back that evening, on the chosen date): where the note is written, what leaves the stock, when the invoice appears, when the reminder appears. Constructed example: three visits chosen for the drawing, and three numbered farms; no product, no dose and no date is real.',
    circuit: 'Figure 3 · Link or cut six places: the animal’s record, the stock, the invoice, the reminder, the owner’s space, the dashboard. A linked place gets a line from the visit sheet, and is filled with no retyping. A cut place has a broken line, and says where it is typed again later. At the bottom, the list of what is entered once and what is typed again. Constructed example: six places chosen for the drawing.',
  },
  ar: {
    fiches: 'الشكل 1 · غيّروا عدد الحيوانات التي تتابعها العيادة، من 40 إلى 320: يمتلئ جدار البطاقات، أربعين بطاقة في كل مرة، وأربع بطاقات في كل كتلة تحمل علامة لتذكير مستحق هذا الشهر (تمّ الرد، أُرسل دون رد، نُسي). أربع صفحات رزنامة تعطي الأعداد؛ وبجانبها درج البطاقات الورقية يكفي، ثم لا يعود يكفي. وتحت الرسم، ما يقوله الدرج بعدُ عند هذا الحجم. مثال مركّب: التوزيع في كل كتلة (تذكيران تمّ الرد عليهما، وواحد أُرسل دون رد، وواحد نُسي، لكل 40 حيواناً) وحدّ 80 حيواناً للدرج مخترَعان للرسم؛ ليسا قياساً، ولا قيمة عادية، ولا هدفاً.',
    visite: 'الشكل 2 · اختاروا زيارة: حيوان في العيادة، أو زيارة إلى المنزل، أو جولة في المزارع. في الأعلى، المشهد. وتحته أربعة أسطر على ثلاث لحظات (أثناء الزيارة، عند العودة مساءً، في التاريخ المختار): أين تُكتب الملاحظة، وما يخرج من المخزون، ومتى تظهر الفاتورة، ومتى يظهر التذكير. مثال مركّب: ثلاث زيارات اختيرت للرسم، وثلاث مزارع مرقَّمة؛ لا منتَج ولا جرعة ولا تاريخ حقيقي.',
    circuit: 'الشكل 3 · صِلوا ستة أماكن أو اقطعوها: بطاقة الحيوان، والمخزون، والفاتورة، والتذكير، وفضاء المالك، ولوحة القيادة. المكان الموصول يصله خيط من ورقة الزيارة، ويمتلئ دون إعادة إدخال. والمكان المقطوع خيطه منقطع، ويقول أين يُعاد إدخاله لاحقاً. وفي الأسفل، قائمة ما يُدخَل مرة واحدة وما يُعاد إدخاله. مثال مركّب: ستة أماكن اختيرت للرسم.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = VS[locale] || VS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      fiches: { svg: fiches(e.fiches, rtl), caption: t.fiches, alt: e.fiches.alt, controls: fichesControls(locale) },
      visite: { svg: visite(e.visite, rtl), caption: t.visite, alt: e.visite.alt, controls: visiteControls(locale) },
      circuit: { svg: circuit(e.circuit, rtl), caption: t.circuit, alt: e.circuit.alt, controls: circuitControls(locale) },
    },
  };
}
