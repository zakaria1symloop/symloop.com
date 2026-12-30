import { coverArt, moments, garde, sites, etiquette, trace, momentsControls, gardeControls, sitesControls, STRINGS as HS } from './custom/haccp.mjs';
export const slug = 'logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage';
const T = {
  fr: {
    moments: 'Figure 1 · Choisissez un moment de la journée : réception, stockage, cuisson, refroidissement, service ou nettoyage. En haut, la journée en six moments dessinés ; le moment choisi s’allume. En dessous, la tablette de la cuisine montre les trois champs que l’application demande à ce moment et un grand bouton Enregistrer, et le panneau du bas dit ce qu’elle garde. Exemple construit : les moments et les champs sont choisis pour le dessin ; les plages, les heures et les fréquences sont celles du plan de l’établissement, et aucune n’est donnée ici.',
    garde: 'Figure 2 · Allumez ou éteignez cinq garde-fous (sonde, mode hors ligne, action corrective, heures verrouillées, alerte au responsable) autour d’un relevé du frigo 2 sorti de la plage du plan, un matin où le réseau est coupé. À gauche, le frigo et sa jauge : la plage est une bande sans chiffre. À droite, chaque garde-fou et ce qu’il fait. En bas, le chemin du relevé jusqu’au téléphone du responsable : un trait continu quand le garde-fou est allumé, un lien coupé quand il est éteint. Exemple construit : aucune valeur de température n’est donnée.',
    sites: 'Figure 5 · Faites varier le nombre de sites, de 1 à 6. À gauche, sur papier, un bâtiment et un classeur par site, reliés par la route que le responsable doit faire pour les lire. À droite, le tableau de bord : une tuile par site, cinq pastilles par tuile (à jour, en retard, hors plage avec l’action écrite). En bas, les relevés par jour, sur un mois, et ce qu’il faut regarder ce matin. Exemple construit : 5 appareils froids par site, 2 relevés par appareil et par jour selon le plan de chaque site, un mois de 30 jours ; ni des mesures, ni des valeurs à suivre.',
    etiquette: 'Figure 3 · Le chemin d’une étiquette : la règle de l’établissement pour un produit, le bouton Imprimer sur la tablette, l’imprimante d’étiquettes, l’étiquette (produit, préparé le jour J à 10:40, par la personne A, à consommer avant J + N, lot R-0412, code à barres) et le pot qui la porte. Exemple construit : J est le jour de la préparation et N la durée que le plan de l’établissement donne à ce produit ; aucune durée n’est donnée ici.',
    trace: 'Figure 4 · Un lot suivi de la livraison à l’assiette : livraison, chambre froide, préparation, cuisson, refroidissement, service. Les six cartes s’allument l’une après l’autre ; une flèche remonte du service à la livraison. En bas, le dossier du lot en PDF, qui sort aussi par jour, par appareil ou par site. Exemple construit : le lot R-0412, le fournisseur B et les heures sont inventés.',
  },
  en: {
    moments: 'Figure 1 · Choose a moment of the day: delivery, storage, cooking, cooling, service or cleaning. At the top, the day in six drawn moments; the chosen moment lights up. Below, the kitchen tablet shows the three fields the app asks for at that moment and a large Save button, and the bottom panel says what it keeps. Constructed example: the moments and fields are chosen for the drawing; the ranges, times and frequencies are those of the establishment’s plan, and none is given here.',
    garde: 'Figure 2 · Switch five safeguards on or off (probe, offline mode, corrective action, locked times, alert to the manager) around a fridge 2 reading outside the plan’s range, one morning when the network is down. On the left, the fridge and its gauge: the range is a band with no figures. On the right, each safeguard and what it does. At the bottom, the reading’s path to the manager’s phone: a solid line when the safeguard is on, a cut link when it is off. Constructed example: no temperature value is given.',
    sites: 'Figure 5 · Change the number of sites, from 1 to 6. On the left, on paper, one building and one binder per site, linked by the road the manager must travel to read them. On the right, the dashboard: one tile per site, five dots per tile (up to date, late, out of range with the action written). At the bottom, readings per day, over a month, and what to look at this morning. Constructed example: 5 cold units per site, 2 readings per unit per day according to each site’s plan, a 30-day month; neither measurements nor values to follow.',
    etiquette: 'Figure 3 · The path of a label: the establishment’s rule for one product, the Print button on the tablet, the label printer, the label (product, made on day D at 10:40, by person A, use by D + N, batch R-0412, barcode) and the jar that carries it. Constructed example: D is the day the product is made and N the duration the establishment’s plan gives this product; no duration is given here.',
    trace: 'Figure 4 · One batch followed from delivery to the plate: delivery, cold room, preparation, cooking, cooling, service. The six cards light up one after another; an arrow goes back from service to delivery. At the bottom, the batch file as a PDF, which also comes out by day, by unit or by site. Constructed example: batch R-0412, supplier B and the times are invented.',
  },
  ar: {
    moments: 'الشكل 1 · اختاروا وقتاً من اليوم: الاستلام، أو التخزين، أو الطهي، أو التبريد، أو التقديم، أو التنظيف. في الأعلى، اليوم في ستة أوقات مرسومة؛ والوقت المختار يضيء. وتحته، تُظهر لوحة المطبخ الخانات الثلاث التي يطلبها التطبيق في هذا الوقت وزرّاً كبيراً «حفظ»، ويقول الإطار السفلي ما يحفظه. مثال مركّب: الأوقات والخانات اختيرت للرسم؛ والمجالات والساعات والتواتر هي التي يحدّدها مخطط المؤسسة، ولا يُعطى أيّ منها هنا.',
    garde: 'الشكل 2 · فعّلوا أو أطفئوا خمس ضمانات (المسبار، والعمل دون شبكة، والإجراء التصحيحي، والساعات المقفلة، وتنبيه المسؤول) حول قراءة للثلاجة 2 خرجت من مجال المخطط، في صباح انقطعت فيه الشبكة. على اليمين، الثلاجة ومؤشّرها: المجال شريط دون أرقام. وعلى اليسار، كل ضمانة وما تفعله. وفي الأسفل، مسار القراءة حتى هاتف المسؤول: خطّ متصل حين تكون الضمانة مفعَّلة، ورابط مقطوع حين تكون مطفأة. مثال مركّب: لا تُعطى أي قيمة حرارة.',
    sites: 'الشكل 5 · غيّروا عدد المواقع، من 1 إلى 6. على اليمين، على الورق، مبنى وسجلّ لكل موقع، تربطها الطريق التي على المسؤول قطعها ليقرأها. وعلى اليسار، لوحة القيادة: مربّع لكل موقع، وخمس نقاط في كل مربّع (محدَّث، متأخر، خارج المجال مع الإجراء المكتوب). وفي الأسفل، القراءات في اليوم وفي الشهر، وما يجب النظر فيه هذا الصباح. مثال مركّب: 5 أجهزة تبريد في كل موقع، وقراءتان لكل جهاز في اليوم حسب مخطط كل موقع، وشهر من 30 يوماً؛ ليست قياساً ولا قيماً تُتَّبع.',
    etiquette: 'الشكل 3 · مسار ملصق: قاعدة المؤسسة لمنتَج واحد، وزرّ «طباعة» على اللوحة، وطابعة الملصقات، والملصق (المنتَج، حُضّر يوم «ي» على الساعة 10:40، من طرف الشخص أ، يُستهلك قبل «ي + ن»، الدفعة R-0412، رمز شريطي) والعلبة التي تحمله. مثال مركّب: «ي» يوم التحضير و«ن» المدة التي يعطيها مخطط المؤسسة لهذا المنتَج؛ ولا تُعطى أي مدة هنا.',
    trace: 'الشكل 4 · دفعة تُتابَع من الاستلام إلى الطبق: الاستلام، وغرفة التبريد، والتحضير، والطهي، والتبريد، والتقديم. البطاقات الست تضيء الواحدة بعد الأخرى؛ وسهم يعود من التقديم إلى الاستلام. وفي الأسفل، ملف الدفعة بصيغة PDF، الذي يخرج أيضاً حسب اليوم أو الجهاز أو الموقع. مثال مركّب: الدفعة R-0412 والمورّد ب والساعات مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = HS[locale] || HS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      moments: { svg: moments(e.moments, rtl), caption: t.moments, alt: e.moments.alt, controls: momentsControls(locale) },
      garde: { svg: garde(e.garde, rtl), caption: t.garde, alt: e.garde.alt, controls: gardeControls(locale) },
      etiquette: { svg: etiquette(e.etiquette, rtl), caption: t.etiquette, alt: e.etiquette.alt },
      trace: { svg: trace(e.trace, rtl), caption: t.trace, alt: e.trace.alt },
      sites: { svg: sites(e.sites, rtl), caption: t.sites, alt: e.sites.alt, controls: sitesControls(locale) },
    },
  };
}
