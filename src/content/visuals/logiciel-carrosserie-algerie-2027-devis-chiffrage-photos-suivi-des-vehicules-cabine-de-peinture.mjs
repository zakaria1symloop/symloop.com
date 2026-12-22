import { coverArt, reception, chiffrage, cabine, parcours, suivi, receptionControls, chiffrageControls, cabineControls, STRINGS as CS } from './custom/carrosserie.mjs';
export const slug = 'logiciel-carrosserie-algerie-2027-devis-chiffrage-photos-suivi-des-vehicules-cabine-de-peinture';
const T = {
  fr: {
    reception: 'Figure 1 · Cochez les zones photographiées à la réception : avant, arrière, côté gauche, côté droit, toit, intérieur, tableau de bord. À gauche, la voiture vue de dessus, chaque zone colorée quand elle a sa photo, en pointillés rouges sinon. À droite, la fiche de réception du dossier R-0214, ligne par ligne, avec la signature du client à l’écran. En bas, la rayure contestée au retrait, réglée par la photo du côté droit ou laissée à la parole de chacun. Exemple construit : dossier, heures, kilomètres et zones inventés.',
    parcours: 'Figure 2 · Le parcours d’une voiture dans l’atelier, en onze étapes qui s’allument à tour de rôle : réception, chiffrage, accord, pièces, démontage, tôlerie, préparation, peinture, remontage, contrôle, livraison. Des photos à la réception, au démontage et à la livraison ; une boucle en pointillés du démontage vers l’accord quand un supplément apparaît ; et trois raisons pour lesquelles une voiture est bloquée. Exemple construit : les étapes sont un réglage de l’atelier.',
    chiffrage: 'Figure 3 · Choisissez un cas : pare-choc arrière rayé, portière avant enfoncée ou choc avant. La voiture montre la zone abîmée ; la carte dit la version du devis, les pièces à commander et l’accord du client ; le tableau donne chaque ligne (opération, élément, origine de la pièce, temps) et, pour le choc avant, le supplément v2 trouvé au démontage. En bas, les heures de tôlerie et de montage, les heures de peinture et le nombre de pièces ; aucun montant. Exemple construit : opérations et temps inventés ; les temps et les taux sont des réglages de l’atelier.',
    cabine: 'Figure 4 · Faites varier le nombre de voitures prêtes pour la peinture, de 1 à 8, face à quatre passages de cabine dans la journée. Les voitures qui ont un passage apparaissent dans la cabine à leur heure ; les autres passent dans la file de demain matin. En bas, ce qui passe aujourd’hui, ce qui attend demain, les passages libres, et ce que le chef d’atelier sait le matin. Exemple construit : quatre passages par jour, heures et dossiers inventés ; ni des mesures, ni des valeurs à suivre.',
    suivi: 'Figure 5 · Le suivi du client : le message reçu à la réception avec un lien, la page où les sept étapes se cochent l’une après l’autre, les photos, le message « prête », puis la livraison avec les photos avant et après et la signature. En bas, les quatre messages que l’application envoie d’elle-même. Exemple construit : dossier, heures et photos inventés.',
  },
  en: {
    reception: 'Figure 1 · Tick the zones photographed at reception: front, rear, left side, right side, roof, interior, dashboard. On the left, the car seen from above, each zone in colour when it has its photo, dotted red otherwise. On the right, the reception record of file R-0214, line by line, with the customer’s on-screen signature. At the bottom, the scratch disputed at pickup, settled by the right-side photo or left to each side’s word. Constructed example: file, times, kilometres and zones invented.',
    parcours: 'Figure 2 · A car’s path through the shop, in eleven stages that light up in turn: reception, estimate, approval, parts, dismantling, bodywork, preparation, paint, reassembly, check, delivery. Photos at reception, at dismantling and at delivery; a dotted loop from dismantling back to approval when a supplement appears; and three reasons a car is blocked. Constructed example: the stages are a shop setting.',
    chiffrage: 'Figure 3 · Choose a case: scuffed rear bumper, dented front door or front impact. The car shows the damaged area; the card gives the estimate version, the parts to order and the customer’s approval; the table gives each line (operation, item, part origin, time) and, for the front impact, supplement v2 found at dismantling. At the bottom, bodywork and fitting hours, paint hours and the number of parts; no amount. Constructed example: operations and hours invented; hours and rates are shop settings.',
    cabine: 'Figure 4 · Change the number of cars ready for paint, from 1 to 8, against four booth cycles in the day. Cars that get a cycle appear in the booth at their time; the others move to tomorrow morning’s queue. At the bottom, what goes through today, what waits until tomorrow, the free cycles, and what the workshop manager knows in the morning. Constructed example: four cycles a day, times and files invented; neither measurements nor values to follow.',
    suivi: 'Figure 5 · Customer tracking: the message received at reception with a link, the page where the seven stages are ticked one after another, the photos, the “ready” message, then delivery with before and after photos and the signature. At the bottom, the four messages the app sends on its own. Constructed example: file, times and photos invented.',
  },
  ar: {
    reception: 'الشكل 1 · اختاروا المناطق المصوَّرة عند الاستقبال: الأمام، والخلف، والجانب الأيسر، والجانب الأيمن، والسقف، والداخل، ولوحة العدّادات. على اليمين، السيارة تُرى من الأعلى، وكل منطقة ملوّنة حين تكون لها صورة، ومنقَّطة بالأحمر في غير ذلك. وعلى اليسار، بطاقة استقبال الملف R-0214، سطراً بسطر، مع توقيع الزبون على الشاشة. وفي الأسفل، الخدش المتنازَع عليه عند الاستلام، تحسمه صورة الجانب الأيمن أو يُترك لكلمة كل طرف. مثال مركّب: الملف والساعات والكيلومترات والمناطق مخترَعة.',
    parcours: 'الشكل 2 · مسار سيارة داخل الورشة، في إحدى عشرة مرحلة تضيء بالتناوب: الاستقبال، والتقدير، والموافقة، والقطع، والفكّ، والهيكلة، والتحضير، والطلاء، وإعادة التركيب، والمراقبة، والتسليم. صور عند الاستقبال وعند الفكّ وعند التسليم؛ وحلقة منقَّطة من الفكّ إلى الموافقة حين يظهر ملحق؛ وثلاثة أسباب لتوقّف سيارة. مثال مركّب: المراحل إعداد تضبطه الورشة.',
    chiffrage: 'الشكل 3 · اختاروا حالة: واقٍ خلفي مخدوش، أو باب أمامي منبعج، أو صدمة أمامية. السيارة تُظهر المنطقة المتضرّرة؛ والبطاقة تقول نسخة التقدير، والقطع التي تُطلب، وموافقة الزبون؛ والجدول يعطي كل سطر (العملية، والعنصر، ومصدر القطعة، والوقت)، ومع الصدمة الأمامية، الملحق v2 الذي ظهر عند الفكّ. وفي الأسفل، ساعات الهيكلة والتركيب، وساعات الطلاء، وعدد القطع؛ دون أي مبلغ. مثال مركّب: العمليات والأوقات مخترَعة؛ والأوقات والتعريفات إعدادات تضبطها الورشة.',
    cabine: 'الشكل 4 · غيّروا عدد السيارات الجاهزة للطلاء، من 1 إلى 8، مقابل أربع دورات لغرفة الطلاء في اليوم. السيارات التي تجد دورة تظهر في الغرفة في ساعتها؛ والأخرى تنتقل إلى طابور صباح الغد. وفي الأسفل، ما يمرّ اليوم، وما ينتظر إلى الغد، والدورات الفارغة، وما يعرفه رئيس الورشة في الصباح. مثال مركّب: أربع دورات في اليوم، والساعات والملفات مخترَعة؛ ليست قياساً ولا قيماً تُتَّبع.',
    suivi: 'الشكل 5 · تتبّع الزبون: الرسالة المستلَمة عند الاستقبال مع رابط، والصفحة التي تُؤشَّر فيها المراحل السبع الواحدة بعد الأخرى، والصور، ورسالة «جاهزة»، ثم التسليم مع صور قبل وبعد والتوقيع. وفي الأسفل، الرسائل الأربع التي يرسلها التطبيق من تلقاء نفسه. مثال مركّب: الملف والساعات والصور مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = CS[locale] || CS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      reception: { svg: reception(e.reception, rtl), caption: t.reception, alt: e.reception.alt, controls: receptionControls(locale) },
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt },
      chiffrage: { svg: chiffrage(e.chiffrage, rtl), caption: t.chiffrage, alt: e.chiffrage.alt, controls: chiffrageControls(locale) },
      cabine: { svg: cabine(e.cabine, rtl), caption: t.cabine, alt: e.cabine.alt, controls: cabineControls(locale) },
      suivi: { svg: suivi(e.suivi, rtl), caption: t.suivi, alt: e.suivi.alt },
    },
  };
}
