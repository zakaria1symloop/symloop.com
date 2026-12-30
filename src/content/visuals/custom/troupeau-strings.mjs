// Words drawn inside the figures of troupeau.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example about a livestock farm (cattle, sheep or
// goats): no price, no currency, no yield, no interval, no weight, no rate, no treatment, no named product or device,
// and nothing about what a law or an authority asks of a farm. The only numbers are counts of drawn things: a shed of
// 20 to 160 animals, a split of 3 births due this month, 2 late at a step, 1 care reminder and 14 with nothing to do
// per pen of 20 (an assumption of the drawing, neither a measurement nor a normal value), a notebook limit of 40 animals
// (also invented for the drawing), two invented ear-tag numbers
// (0412 and 0427), and small squares that are units invented for the drawing (neither litres nor kilos).
const iso = (x) => '⁦' + x + '⁩';
const semi = (a) => a.join(' ; ');

export const CONTROLS = {
  fr: {
    etable: { label: 'Animaux', format: (v) => `${v} animaux`,
      say: (v, k, book, fit) => `${v} animaux dans l’étable. Dans cet exemple construit : ${k.due} mises bas attendues ce mois, ${k.late} animaux en retard à une étape, ${k.care} rappel${k.care > 1 ? 's' : ''} de soin noté${k.care > 1 ? 's' : ''} et ${k.calm} animaux pour lesquels il n’y a rien à faire aujourd’hui (la répartition, comme la limite de 40 animaux pour le cahier, est inventée pour le dessin : ce n’est ni une mesure, ni une valeur normale). Ce que le cahier et la mémoire tiennent encore, à cette taille : ${book} ${fit}` },
    geste: { label: 'L’événement', options: ['Une naissance', 'Un soin noté', 'Une pesée', 'Une vente'],
      say: (e, d) => `${d.lead[e]} Les trois gestes : lire la boucle de l’animal (ici le numéro ${d.tagNo}, inventé pour le dessin), choisir « ${d.s2[e]} », indiquer ${d.s3[e]}, puis valider. Où l’événement apparaît ensuite. ${d.places[0]} : ${d.shows[0][e]} ${d.places[1]} : ${d.shows[1][e]} ${d.places[2]} : ${d.shows[2][e]} ${d.places[3]} : ${d.shows[3][e]} Exemple construit : quatre événements choisis pour le dessin.` },
    colonnes: { label: 'Noté par animal', options: ['Lait', 'Aliment', 'Mises bas', 'Santé', 'Poids', 'Mouvements'],
      sees: [
        'le lait de chaque animal se compare, et l’on voit celui qui donne peu',
        'l’aliment distribué se lit lot par lot, à côté de ce que le lot a produit',
        'chaque femelle a ses dates, et l’on voit celle qui n’a pas mis bas la saison passée',
        'chaque soin est écrit sur la fiche de l’animal, avec sa date et le nom de qui l’a donné',
        'chaque animal a sa courbe de poids, et l’on voit celui qui ne grossit pas',
        'chaque entrée et chaque sortie porte un numéro de boucle, et le compte tombe juste',
      ],
      avg: [
        'le lait est un seul total par jour, et l’animal qui donne peu est invisible',
        'l’aliment est un achat pour toute la ferme, sans que personne sache quel lot l’a mangé',
        'les mises bas sont un nombre pour la saison, sans que personne sache quelles femelles n’ont pas mis bas',
        'le soin se résume à « on a traité », sans que personne retrouve quel animal ni quel jour',
        'le poids est une moyenne le jour de la vente, et l’animal qui ne grossit pas est noyé dans le lot',
        'l’effectif est un nombre de têtes sur le papier, qui ne correspond plus à l’étable',
      ],
      say: (on, off, t) => {
        const tail = 'Exemple construit : les carrés sont des unités inventées pour le dessin (ni litres, ni kilos), et les deux numéros de boucle sont inventés.';
        if (!on.length) return `Rien n’est noté par animal : les deux animaux du dessin se ressemblent en tout, et les six lignes restent des moyennes : ${semi(off.map((i) => t.avg[i]))}. Activez une ligne pour voir les deux animaux devenir différents. ${tail}`;
        const head = `${on.length} ligne${on.length > 1 ? 's' : ''} sur 6 notée${on.length > 1 ? 's' : ''} par animal : ${semi(on.map((i) => t.sees[i]))}.`;
        if (!off.length) return `${head} Plus rien n’est une moyenne : les deux animaux, qui se ressemblaient, ont chacun leur histoire. ${tail}`;
        return `${head} ${off.length} ligne${off.length > 1 ? 's restent' : ' reste'} une moyenne pour tout le troupeau : ${semi(off.map((i) => t.avg[i]))}. ${tail}`;
      } },
  },
  en: {
    etable: { label: 'Animals', format: (v) => `${v} animals`,
      say: (v, k, book, fit) => `${v} animals in the shed. In this constructed example: ${k.due} births due this month, ${k.late} animals late at a step, ${k.care} care reminder${k.care > 1 ? 's' : ''} noted and ${k.calm} animals with nothing to do today (the split, like the notebook’s limit of 40 animals, is invented for the drawing: neither is a measurement or a normal value). What the notebook and memory still hold, at this size: ${book} ${fit}` },
    geste: { label: 'The event', options: ['A birth', 'A treatment noted', 'A weighing', 'A sale'],
      say: (e, d) => `${d.lead[e]} The three taps: read the animal’s ear tag (here number ${d.tagNo}, invented for the drawing), choose “${d.s2[e]}”, enter ${d.s3[e]}, then confirm. Where the event appears next. ${d.places[0]}: ${d.shows[0][e]} ${d.places[1]}: ${d.shows[1][e]} ${d.places[2]}: ${d.shows[2][e]} ${d.places[3]}: ${d.shows[3][e]} Constructed example: four events chosen for the drawing.` },
    colonnes: { label: 'Recorded per animal', options: ['Milk', 'Feed', 'Births', 'Health', 'Weight', 'Movements'],
      sees: [
        'each animal’s milk can be compared, and the one that gives little is seen',
        'the feed given out reads group by group, beside what the group produced',
        'each female has her dates, and the one that did not give birth last season is seen',
        'each treatment is written on the animal’s record, with its date and the name of who gave it',
        'each animal has its weight curve, and the one that is not growing is seen',
        'each entry and each exit carries an ear-tag number, and the count comes out right',
      ],
      avg: [
        'milk is one total per day, and the animal that gives little is invisible',
        'feed is one purchase for the whole farm, and nobody knows which group ate it',
        'births are one number for the season, and nobody knows which females did not give birth',
        'care comes down to “we treated”, and nobody can find which animal or which day',
        'weight is an average on the day of sale, and the animal that is not growing is lost in the group',
        'the herd is a number of head on paper, which no longer matches the shed',
      ],
      say: (on, off, t) => {
        const tail = 'Constructed example: the squares are units invented for the drawing (neither litres nor kilos), and both ear-tag numbers are invented.';
        const semiEn = (a) => a.join('; ');
        if (!on.length) return `Nothing is recorded per animal: the two animals in the drawing look alike in everything, and all six lines stay averages: ${semiEn(off.map((i) => t.avg[i]))}. Switch a line on to see the two animals become different. ${tail}`;
        const head = `${on.length} line${on.length > 1 ? 's' : ''} out of 6 recorded per animal: ${semiEn(on.map((i) => t.sees[i]))}.`;
        if (!off.length) return `${head} Nothing is an average any more: the two animals, which looked alike, each have their own story. ${tail}`;
        return `${head} ${off.length} line${off.length > 1 ? 's stay' : ' stays'} an average for the whole herd: ${semiEn(off.map((i) => t.avg[i]))}. ${tail}`;
      } },
  },
  ar: {
    etable: { label: 'الحيوانات', format: (v) => `${iso(v)} حيواناً`,
      say: (v, k, book, fit) => `عدد الحيوانات في الإسطبل: ${iso(v)}. في هذا المثال المركّب: الولادات المنتظَرة هذا الشهر ${iso(k.due)}، والحيوانات المتأخرة عن مرحلة ${iso(k.late)}، والتذكيرات بعلاج ${iso(k.care)}، والحيوانات التي لا شيء يُفعل لها اليوم ${iso(k.calm)} (مثال مركّب: التوزيع، مثل حدّ ${iso(40)} حيواناً للدفتر، مخترَع للرسم: ليس قياساً ولا قيمة عادية). ما يمسكه الدفتر والذاكرة بعدُ، عند هذا الحجم: ${book} ${fit}` },
    geste: { label: 'الحدث', options: ['ولادة', 'علاج مسجَّل', 'وزن', 'بيع'],
      say: (e, d) => `${d.lead[e]} اللمسات الثلاث: قراءة حلقة أذن الحيوان (هنا الرقم ${iso(d.tagNo)}، وهو مخترَع للرسم)، ثم اختيار «${d.s2[e]}»، ثم إدخال ${d.s3[e]}، ثم التأكيد. وأين يظهر الحدث بعد ذلك. ${d.places[0]}: ${d.shows[0][e]} ${d.places[1]}: ${d.shows[1][e]} ${d.places[2]}: ${d.shows[2][e]} ${d.places[3]}: ${d.shows[3][e]} مثال مركّب: أربعة أحداث اختيرت للرسم.` },
    colonnes: { label: 'مسجَّل لكل حيوان', options: ['الحليب', 'العلف', 'الولادات', 'الصحة', 'الوزن', 'الحركات'],
      sees: [
        'حليب كل حيوان يُقارَن، ويُرى الحيوان الذي يعطي قليلاً',
        'العلف الموزَّع يُقرأ مجموعة بمجموعة، بجانب ما أنتجته المجموعة',
        'لكل أنثى تواريخها، وتُرى التي لم تلد في الموسم الماضي',
        'كل علاج مكتوب في بطاقة الحيوان، مع تاريخه واسم من أعطاه',
        'لكل حيوان منحنى وزنه، ويُرى الحيوان الذي لا يزيد وزنه',
        'كل دخول وكل خروج يحمل رقم حلقة، والعدد يطابق',
      ],
      avg: [
        'الحليب مجموع واحد في اليوم، والحيوان الذي يعطي قليلاً لا يُرى',
        'العلف شراء واحد للمزرعة كلها، ولا أحد يعرف أي مجموعة أكلته',
        'الولادات عدد واحد للموسم، ولا أحد يعرف أي الإناث لم تلد',
        'العلاج يُختصر في «عالجنا»، ولا أحد يجد أي حيوان ولا أي يوم',
        'الوزن معدّل يوم البيع، والحيوان الذي لا يزيد وزنه يضيع في المجموعة',
        'التعداد عدد رؤوس على الورق، لم يعد يطابق ما في الإسطبل',
      ],
      say: (on, off, t) => {
        const tail = 'مثال مركّب: المربعات وحدات مخترَعة للرسم (ليست لترات ولا كيلوغرامات)، ورقما الحلقتين مخترَعان.';
        const semiAr = (a) => a.join('؛ ');
        if (!on.length) return `لا شيء مسجَّل لكل حيوان: الحيوانان في الرسم متشابهان في كل شيء، والأسطر الستة تبقى معدّلات: ${semiAr(off.map((i) => t.avg[i]))}. فعّلوا سطراً لتروا الحيوانين يختلفان. ${tail}`;
        const head = `عدد الأسطر المسجَّلة لكل حيوان: ${iso(on.length)} من ${iso(6)}، وهي: ${semiAr(on.map((i) => t.sees[i]))}.`;
        if (!off.length) return `${head} لم يعد شيء معدّلاً: الحيوانان اللذان كانا متشابهين صار لكل واحد منهما تاريخه. ${tail}`;
        return `${head} عدد الأسطر التي بقيت معدّلاً للقطيع كله: ${iso(off.length)}، وهي: ${semiAr(off.map((i) => t.avg[i]))}. ${tail}`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Application mobile d’élevage · Algérie · 2027', title: ['Logiciel gestion de troupeau :', 'bovin, ovin, reproduction, lait'], titleSize: 58, subtitle: ['Une fiche par animal, saisie dans l’étable,', 'et comment l’application mobile est construite'], tagNo: '0427', chips: ['Une fiche par animal, à la boucle', 'Mises bas, soins et lait datés', 'L’effectif juste, vu de la ville'] },
    etable: {
      title: 'L’étable vue d’en haut, animal par animal', ts: 44,
      alt: 'Une étable dessinée vue d’en haut : un couloir d’alimentation au milieu, quatre cases de chaque côté, vingt animaux par case, de 20 à 160 animaux. Chaque animal est une forme simple, à la couleur de son état : mise bas attendue ce mois, en retard à une étape, rappel de soin noté, ou rien à faire aujourd’hui. Dans cet exemple construit, chaque case de 20 animaux compte 3 mises bas attendues ce mois, 2 animaux en retard à une étape, 1 rappel de soin et 14 animaux pour lesquels il n’y a rien à faire : cette répartition est inventée pour le dessin, ce n’est ni une mesure, ni une valeur normale. Avec 20 animaux : 3, 2, 1 et 14. Avec 80 : 12, 8, 4 et 56. Avec 160 : 24, 16, 8 et 112. Quatre boucles d’oreille donnent ces nombres. À côté, le cahier : dans cet exemple construit, il tient jusqu’à 40 animaux et déborde au-delà, une limite inventée pour le dessin. Sous le dessin, ce que le cahier et la mémoire tiennent encore à cette taille : jusqu’à 40 animaux, un cahier bien tenu suffit ; au-delà, il faut une fiche par animal et un calendrier que le logiciel tient. Exemple construit.',
      header: 'Qui attend quoi aujourd’hui · exemple construit',
      lead: (v) => `${v} animaux dans l’étable · une forme par animal, une couleur par état`,
      states: ['mise bas ce mois', 'en retard', 'rappel de soin', 'rien à faire'],
      kinds: ['mises bas', 'en retard', 'rappels de soin', 'rien à faire'],
      alley: 'couloir d’alimentation',
      book: (ok) => (ok ? 'le cahier tient' : 'il déborde'),
      bookLabel: 'Ce que le cahier et la mémoire tiennent encore, à cette taille',
      books: [
        'Un cahier suffit : celui qui s’occupe des bêtes les connaît toutes, et une seule personne écrit.',
        'Le cahier tient encore. Mais « lesquelles mettent bas ce mois-ci ? » demande déjà de feuilleter chaque page.',
        'Les saillies sont dans un cahier, les soins dans un autre, le lait sur une feuille. Personne ne les rapproche.',
        'Deux personnes écrivent, chacune à sa façon. Une bête vendue le mois dernier est encore sur la liste.',
        'Les bêtes en retard ne se voient plus : il faudrait relire chaque ligne du cahier, chaque semaine.',
        'Un rappel de soin tient à la mémoire d’une seule personne. Le jour où elle est absente, il passe.',
        'Le compte du cahier ne correspond plus à l’étable, et personne ne sait dire depuis quand.',
        'Le cahier donne encore des numéros. Il ne dit plus quelle bête attend quoi, ni depuis combien de temps.',
      ],
      fit: (ok) => (ok ? 'À cette taille, un cahier bien tenu suffit.' : 'Il faut une fiche par animal, et un calendrier que le logiciel tient.'),
      line1: 'Une fiche par animal : l’étable se lit d’un coup d’œil.', note: 'Exemple construit : la répartition est inventée pour le dessin.',
    },
    geste: {
      title: 'Un événement saisi, quatre endroits à jour', ts: 44,
      alt: 'En haut, une boucle d’oreille portant le numéro 0427, inventé pour le dessin, puis trois gros boutons, comme sur l’écran d’un téléphone tenu dans l’étable : 1 lire la boucle, 2 choisir l’événement, 3 indiquer l’essentiel et valider. En dessous, les quatre endroits où l’événement apparaît ensuite : la fiche de l’animal, le calendrier, l’effectif et la vue du propriétaire. Pour une naissance : on indique la mère et le sexe ; une nouvelle fiche s’ouvre, reliée à celle de la mère ; la mère quitte la liste des mises bas attendues ; l’effectif compte un animal de plus, dans la catégorie des jeunes ; les naissances du mois montent d’une unité, le jour même. Pour un soin noté : on indique ce qui a été donné et par qui ; une ligne s’ajoute au journal ; le rappel fixé par le vétérinaire s’inscrit à sa date ; le nombre d’animaux ne change pas ; le soin s’affiche avec sa date et le nom de qui l’a noté. Pour une pesée : on indique le poids lu ; la courbe de l’animal gagne un point ; la prochaine pesée se place au rythme choisi par la ferme ; le nombre ne change pas ; la croissance du lot se met à jour. Pour une vente : on indique la date et l’acheteur ; la fiche se ferme ; les tâches prévues pour cet animal s’effacent ; l’effectif compte un animal de moins, avec le motif écrit ; la sortie s’affiche le jour même, sans attendre un appel. Exemple construit : quatre événements choisis pour le dessin.',
      header: 'Trois gestes dans l’étable, puis tout suit · exemple construit',
      lead: ['Une naissance : trois gestes, et la fiche du jeune existe.', 'Un soin noté : trois gestes, et le journal de santé est à jour.', 'Une pesée : trois gestes, et la courbe de l’animal avance.', 'Une vente : trois gestes, et l’effectif est juste.'],
      tagNo: '0427',
      s1: 'Lire la boucle',
      s2: ['Naissance', 'Soin noté', 'Pesée', 'Vente'],
      s3: ['la mère, le sexe', 'quoi, par qui', 'le poids lu', 'date, acheteur'],
      ok: 'Valider',
      places: ['La fiche de l’animal', 'Le calendrier', 'L’effectif', 'La vue du propriétaire'],
      shows: [
        ['Une nouvelle fiche s’ouvre, reliée à celle de la mère.', 'Une ligne s’ajoute au journal : ce qui a été vu, donné, et par qui.', 'La courbe de poids de l’animal gagne un point.', 'La fiche se ferme, avec la date et la destination.'],
        ['La mère quitte la liste des mises bas attendues.', 'Le rappel fixé par le vétérinaire s’inscrit à sa date.', 'La prochaine pesée se place, au rythme choisi par la ferme.', 'Les tâches prévues pour cet animal s’effacent.'],
        ['Un animal de plus, dans la catégorie des jeunes.', 'Le nombre d’animaux ne change pas.', 'Le nombre ne change pas : le lot gagne une mesure.', 'Un animal de moins, avec le motif écrit : vendu.'],
        ['Les naissances du mois montent d’une unité, le jour même.', 'Le soin s’affiche, avec sa date et le nom de qui l’a noté.', 'La croissance du lot se met à jour, sans appel.', 'La sortie s’affiche le jour même, sans attendre un appel.'],
      ],
      line1: 'Saisi une fois, dans l’étable : tout le reste suit.', note: 'Exemple construit : quatre événements choisis pour le dessin.',
    },
    colonnes: {
      title: 'Deux animaux, ligne par ligne', ts: 44,
      alt: 'Deux animaux dessinés côte à côte, qui se ressemblent, avec leurs boucles d’oreille numérotées 0412 et 0427 (numéros inventés pour le dessin). En dessous, six lignes : le lait, l’aliment par lot, les mises bas, le journal de santé, le poids et les mouvements. Quand une ligne est notée par animal, chaque animal a sa propre case, remplie de petits carrés en nombre différent : les deux animaux, qui se ressemblaient, deviennent différents. Les carrés sont des unités inventées pour le dessin, ni litres ni kilos. Quand une ligne n’est pas notée par animal, une seule bande grise couvre les deux colonnes, et dit ce qui reste une moyenne : un seul total de lait par jour pour tout le troupeau ; un achat d’aliment pour toute la ferme ; un nombre de naissances pour la saison ; « on a traité », sans numéro ni date ; un poids moyen le jour de la vente ; un nombre de têtes sur le papier. Au départ, trois lignes sont notées par animal (les mises bas, le journal de santé, les mouvements) et trois restent des moyennes (le lait, l’aliment, le poids). Exemple construit.',
      header: 'Noté par animal, ou resté une moyenne · exemple construit',
      lead: 'Deux animaux qui se ressemblent. Activez une ligne : ils diffèrent.',
      legOn: 'noté par animal', legOff: 'resté une moyenne',
      tags: ['0412', '0427'],
      rows: ['Le lait', 'L’aliment, par lot', 'Les mises bas', 'Le journal de santé', 'Le poids', 'Les mouvements'],
      flat: ['un seul total par jour, pour tout le troupeau', 'un achat pour toute la ferme', 'un nombre de naissances pour la saison', '« on a traité », sans numéro ni date', 'un poids moyen, le jour de la vente', 'un nombre de têtes, sur le papier'],
      line1: 'Ce qui n’est pas noté par animal reste une moyenne.', note: 'Exemple construit : carrés et numéros inventés pour le dessin.',
    },
  },
  en: {
    cover: { eyebrow: 'Livestock mobile app · Algeria · 2027', title: ['Herd management software:', 'cattle, sheep, breeding, milk'], titleSize: 58, subtitle: ['One record per animal, entered in the shed,', 'and how the mobile app is built'], tagNo: '0427', chips: ['One record per animal, by its tag', 'Births, care and milk, dated', 'The right count, seen from town'] },
    etable: {
      title: 'The shed seen from above, animal by animal', ts: 44,
      alt: 'A shed drawn from above: a feed alley in the middle, four pens on each side, twenty animals per pen, from 20 to 160 animals. Each animal is a simple shape, in the colour of its status: birth due this month, late at a step, care reminder noted, or nothing to do today. In this constructed example, each pen of 20 animals has 3 births due this month, 2 animals late at a step, 1 care reminder and 14 animals with nothing to do: that split is invented for the drawing, it is neither a measurement nor a normal value. With 20 animals: 3, 2, 1 and 14. With 80: 12, 8, 4 and 56. With 160: 24, 16, 8 and 112. Four ear tags give those numbers. Beside them, the notebook: in this constructed example, it holds up to 40 animals and overflows beyond that, a limit invented for the drawing. Under the drawing, what the notebook and memory still hold at that size: up to 40 animals, a well-kept notebook is enough; beyond that, it takes one record per animal and a calendar the software keeps. Constructed example.',
      header: 'Who is waiting for what today · constructed example',
      lead: (v) => `${v} animals in the shed · one shape per animal, one colour per status`,
      states: ['due this month', 'late', 'care reminder', 'nothing to do'],
      kinds: ['births due', 'late', 'care reminders', 'nothing to do'],
      alley: 'feed alley',
      book: (ok) => (ok ? 'notebook holds' : 'it overflows'),
      bookLabel: 'What the notebook and memory still hold, at this size',
      books: [
        'A notebook is enough: the person who looks after the animals knows them all, and only one person writes.',
        'The notebook still holds. But “which ones give birth this month?” already means leafing through every page.',
        'Services are in one notebook, treatments in another, milk on a sheet. Nobody puts them side by side.',
        'Two people write, each in their own way. An animal sold last month is still on the list.',
        'Late animals can no longer be seen: every line of the notebook would have to be read again, every week.',
        'A care reminder rests on one person’s memory. The day that person is away, it is missed.',
        'The count in the notebook no longer matches the shed, and nobody can say since when.',
        'The notebook still gives numbers. It no longer says which animal is waiting for what, or for how long.',
      ],
      fit: (ok) => (ok ? 'At this size, a well-kept notebook is enough.' : 'It takes one record per animal, and a calendar the software keeps.'),
      line1: 'One record per animal: the shed reads at a glance.', note: 'Constructed example: the split is invented for the drawing.',
    },
    geste: {
      title: 'One event entered, four places up to date', ts: 44,
      alt: 'At the top, an ear tag carrying the number 0427, invented for the drawing, then three big buttons, as on the screen of a phone held in the shed: 1 read the tag, 2 choose the event, 3 enter the essentials and confirm. Below, the four places where the event appears next: the animal’s record, the calendar, the herd count and the owner’s view. For a birth: the mother and the sex are entered; a new record opens, linked to the mother’s; the mother leaves the list of births due; the count has one more animal, in the young category; births of the month go up by one, the same day. For a treatment noted: what was given and by whom are entered; a line is added to the journal; the reminder set by the vet is placed at its date; the number of animals does not change; the treatment shows with its date and the name of who noted it. For a weighing: the weight read is entered; the animal’s curve gains a point; the next weighing is placed at the pace the farm chose; the number does not change; the growth of the group is updated. For a sale: the date and the buyer are entered; the record closes; the tasks planned for that animal are cleared; the count has one animal fewer, with the reason written; the exit shows the same day, without waiting for a call. Constructed example: four events chosen for the drawing.',
      header: 'Three taps in the shed, then everything follows · constructed example',
      lead: ['A birth: three taps, and the young animal’s record exists.', 'A treatment noted: three taps, and the health journal is up to date.', 'A weighing: three taps, and the animal’s curve moves on.', 'A sale: three taps, and the count is right.'],
      tagNo: '0427',
      s1: 'Read the tag',
      s2: ['Birth', 'Treatment', 'Weighing', 'Sale'],
      s3: ['mother, sex', 'what, by whom', 'the weight read', 'date, buyer'],
      ok: 'Confirm',
      places: ['The animal’s record', 'The calendar', 'The herd count', 'The owner’s view'],
      shows: [
        ['A new record opens, linked to the mother’s.', 'A line is added to the journal: what was seen, given, and by whom.', 'The animal’s weight curve gains a point.', 'The record closes, with the date and the destination.'],
        ['The mother leaves the list of births due.', 'The reminder set by the vet is placed at its date.', 'The next weighing is placed, at the pace the farm chose.', 'The tasks planned for this animal are cleared.'],
        ['One more animal, in the young category.', 'The number of animals does not change.', 'The number does not change: the group gains a measure.', 'One animal fewer, with the reason written: sold.'],
        ['Births of the month go up by one, the same day.', 'The treatment shows, with its date and who noted it.', 'The growth of the group is updated, with no call.', 'The exit shows the same day, without waiting for a call.'],
      ],
      line1: 'Entered once, in the shed: everything else follows.', note: 'Constructed example: four events chosen for the drawing.',
    },
    colonnes: {
      title: 'Two animals, line by line', ts: 44,
      alt: 'Two animals drawn side by side, which look alike, with their ear tags numbered 0412 and 0427 (numbers invented for the drawing). Below, six lines: milk, feed by group, births, the health journal, weight and movements. When a line is recorded per animal, each animal has its own cell, filled with a different number of small squares: the two animals, which looked alike, become different. The squares are units invented for the drawing, neither litres nor kilos. When a line is not recorded per animal, a single grey band covers both columns, and says what stays an average: one milk total per day for the whole herd; one feed purchase for the whole farm; one number of births for the season; “we treated”, with no number and no date; an average weight on the day of sale; a number of head on paper. At the start, three lines are recorded per animal (births, the health journal, movements) and three stay averages (milk, feed, weight). Constructed example.',
      header: 'Recorded per animal, or left as an average · constructed example',
      lead: 'Two animals that look alike. Switch a line on: they become different.',
      legOn: 'per animal', legOff: 'left as an average',
      tags: ['0412', '0427'],
      rows: ['Milk', 'Feed, by group', 'Births', 'The health journal', 'Weight', 'Movements'],
      flat: ['one total per day, for the whole herd', 'one purchase for the whole farm', 'one number of births for the season', '“we treated”, no number, no date', 'an average weight, on the day of sale', 'a number of head, on paper'],
      line1: 'What is not recorded per animal stays an average.', note: 'Constructed example: squares and numbers invented for the drawing.',
    },
  },
  ar: {
    cover: { eyebrow: `تطبيق جوال لتربية المواشي · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير القطيع:', 'الأبقار، الأغنام، التكاثر، الحليب'], titleSize: 56, subtitle: ['بطاقة لكل حيوان، تُملأ في الإسطبل،', 'وكيف يُبنى تطبيق الجوال'], tagNo: '0427', chips: ['بطاقة لكل حيوان، من حلقة الأذن', 'ولادات وعلاجات وحليب بتواريخها', 'العدد الصحيح، يُرى من المدينة'] },
    etable: {
      title: 'الإسطبل من فوق، حيواناً حيواناً', ts: 44,
      alt: `إسطبل مرسوم من فوق: ممر للعلف في الوسط، وأربع حظائر في كل جهة، وعشرون حيواناً في كل حظيرة، من ${iso(20)} إلى ${iso(160)} حيواناً. كل حيوان شكل بسيط، بلون حالته: ولادة منتظَرة هذا الشهر، أو متأخر عن مرحلة، أو تذكير بعلاج مسجَّل، أو لا شيء يُفعل اليوم. في هذا المثال المركّب، في كل حظيرة من ${iso(20)} حيواناً: ${iso(3)} ولادات منتظَرة هذا الشهر، و${iso(2)} متأخران عن مرحلة، وتذكير واحد (${iso(1)}) بعلاج، و${iso(14)} حيواناً لا شيء يُفعل لها. وهذا التوزيع مخترَع للرسم: ليس قياساً ولا قيمة عادية. مع ${iso(20)} حيواناً: ${iso(3)} و${iso(2)} و${iso(1)} و${iso(14)}. مع ${iso(80)}: ${iso(12)} و${iso(8)} و${iso(4)} و${iso(56)}. مع ${iso(160)}: ${iso(24)} و${iso(16)} و${iso(8)} و${iso(112)}. وأربع حلقات أذن تعطي هذه الأعداد. وبجانبها الدفتر: في هذا المثال المركّب يكفي حتى ${iso(40)} حيواناً، ولا يعود يكفي بعد ذلك، وهو حدّ مخترَع للرسم. وتحت الرسم، ما يمسكه الدفتر والذاكرة بعدُ عند هذا الحجم: حتى ${iso(40)} حيواناً يكفي دفتر ممسوك جيداً؛ وبعد ذلك تلزم بطاقة لكل حيوان ورزنامة يمسكها البرنامج. مثال مركّب.`,
      header: 'من ينتظر ماذا اليوم · مثال مركّب',
      lead: (v) => `عدد الحيوانات في الإسطبل: ${iso(v)} · شكل لكل حيوان، ولون لكل حالة`,
      states: ['ولادة هذا الشهر', 'متأخر', 'تذكير بعلاج', 'لا شيء اليوم'],
      kinds: ['ولادات منتظَرة', 'متأخرة', 'تذكيرات بعلاج', 'لا شيء اليوم'],
      alley: 'ممر العلف',
      book: (ok) => (ok ? 'الدفتر يكفي' : 'لم يعد يكفي'),
      bookLabel: 'ما يمسكه الدفتر والذاكرة بعدُ، عند هذا الحجم',
      books: [
        'يكفي دفتر: من يرعى الحيوانات يعرفها كلها، وشخص واحد فقط يكتب.',
        'ما زال الدفتر يصمد. لكن سؤال «أيّها تلد هذا الشهر؟» يتطلب منذ الآن تصفّح كل الصفحات.',
        'التلقيحات في دفتر، والعلاجات في دفتر آخر، والحليب على ورقة. ولا أحد يقارن بينها.',
        'شخصان يكتبان، كل واحد بطريقته. وحيوان بيع الشهر الماضي ما زال في القائمة.',
        'الحيوانات المتأخرة لم تعد تُرى: يجب إعادة قراءة كل سطر من الدفتر، كل أسبوع.',
        'التذكير بالعلاج معلَّق بذاكرة شخص واحد. ويوم يغيب، يفوت الموعد.',
        'العدد في الدفتر لم يعد يطابق ما في الإسطبل، ولا أحد يعرف منذ متى.',
        'ما زال الدفتر يعطي أرقاماً. لكنه لم يعد يقول أي حيوان ينتظر ماذا، ولا منذ متى.',
      ],
      fit: (ok) => (ok ? 'عند هذا الحجم، يكفي دفتر ممسوك جيداً.' : 'تلزم بطاقة لكل حيوان، ورزنامة يمسكها البرنامج.'),
      line1: 'بطاقة لكل حيوان: الإسطبل يُقرأ بنظرة واحدة.', note: 'مثال مركّب: التوزيع مخترَع للرسم.',
    },
    geste: {
      title: 'حدث واحد يُدخَل، وأربعة أماكن تتحدّث', ts: 44,
      alt: `في الأعلى، حلقة أذن تحمل الرقم ${iso('0427')}، وهو مخترَع للرسم، ثم ثلاثة أزرار كبيرة، كما على شاشة هاتف يُمسَك في الإسطبل: ${iso(1)} قراءة الحلقة، ${iso(2)} اختيار الحدث، ${iso(3)} إدخال الأساسي ثم التأكيد. وتحتها، الأماكن الأربعة التي يظهر فيها الحدث بعد ذلك: بطاقة الحيوان، والرزنامة، وتعداد القطيع، ونظرة المالك. في الولادة: تُدخَل الأم والجنس؛ تُفتح بطاقة جديدة مرتبطة ببطاقة الأم؛ تغادر الأم قائمة الولادات المنتظَرة؛ يزيد التعداد حيواناً واحداً في فئة الصغار؛ وترتفع ولادات الشهر بواحدة في اليوم نفسه. في العلاج المسجَّل: يُدخَل ما أُعطي ومن أعطاه؛ يُضاف سطر إلى السجلّ؛ يُكتب التذكير الذي حدّده البيطري في تاريخه؛ لا يتغيّر عدد الحيوانات؛ ويظهر العلاج مع تاريخه واسم من سجّله. في الوزن: يُدخَل الوزن المقروء؛ يكسب منحنى الحيوان نقطة؛ يوضَع الوزن القادم حسب الإيقاع الذي اختارته المزرعة؛ لا يتغيّر العدد؛ ويتحدّث نموّ المجموعة. في البيع: يُدخَل التاريخ والمشتري؛ تُغلق البطاقة؛ تُمحى المهام المبرمَجة لهذا الحيوان؛ ينقص التعداد حيواناً واحداً مع كتابة السبب؛ ويظهر الخروج في اليوم نفسه، دون انتظار مكالمة. مثال مركّب: أربعة أحداث اختيرت للرسم.`,
      header: 'ثلاث لمسات في الإسطبل، ثم يتبع كل شيء · مثال مركّب',
      lead: ['ولادة: ثلاث لمسات، وبطاقة الصغير موجودة.', 'علاج مسجَّل: ثلاث لمسات، وسجلّ الصحة محدَّث.', 'وزن: ثلاث لمسات، ومنحنى الحيوان يتقدّم.', 'بيع: ثلاث لمسات، والتعداد صحيح.'],
      tagNo: '0427',
      s1: 'قراءة الحلقة',
      s2: ['ولادة', 'علاج مسجَّل', 'وزن', 'بيع'],
      s3: ['الأم، والجنس', 'ماذا، ومن أعطاه', 'الوزن المقروء', 'التاريخ، والمشتري'],
      ok: 'تأكيد',
      places: ['بطاقة الحيوان', 'الرزنامة', 'تعداد القطيع', 'نظرة المالك'],
      shows: [
        ['تُفتح بطاقة جديدة، مرتبطة ببطاقة الأم.', 'يُضاف سطر إلى السجلّ: ما شوهد، وما أُعطي، ومن أعطاه.', 'يكسب منحنى وزن الحيوان نقطة.', 'تُغلق البطاقة، مع التاريخ والوجهة.'],
        ['تغادر الأم قائمة الولادات المنتظَرة.', 'التذكير الذي حدّده البيطري يُكتب في تاريخه.', 'يوضَع الوزن القادم، حسب إيقاع المزرعة.', 'تُمحى المهام المبرمَجة لهذا الحيوان.'],
        ['حيوان إضافي، في فئة الصغار.', 'عدد الحيوانات لا يتغيّر.', 'العدد لا يتغيّر: المجموعة تكسب قياساً.', 'حيوان أقل، مع كتابة السبب: بيع.'],
        ['ترتفع ولادات الشهر بواحدة، في اليوم نفسه.', 'يظهر العلاج، مع تاريخه واسم من سجّله.', 'يتحدّث نموّ المجموعة، دون مكالمة.', 'يظهر الخروج في اليوم نفسه، دون انتظار مكالمة.'],
      ],
      line1: 'يُدخَل مرة واحدة، في الإسطبل: والباقي يتبع.', note: 'مثال مركّب: أربعة أحداث اختيرت للرسم.',
    },
    colonnes: {
      title: 'حيوانان، سطراً بسطر', ts: 44,
      alt: `حيوانان مرسومان جنباً إلى جنب، متشابهان، مع حلقتي أذنيهما المرقَّمتين ${iso('0412')} و${iso('0427')} (رقمان مخترَعان للرسم). وتحتهما ستة أسطر: الحليب، والعلف حسب المجموعة، والولادات، وسجلّ الصحة، والوزن، والحركات. حين يُسجَّل السطر لكل حيوان، يكون لكل حيوان خانته، وفيها مربعات صغيرة بعدد مختلف: الحيوانان اللذان كانا متشابهين يختلفان. والمربعات وحدات مخترَعة للرسم، ليست لترات ولا كيلوغرامات. وحين لا يُسجَّل السطر لكل حيوان، يغطّي شريط رمادي واحد العمودين، ويقول ما يبقى معدّلاً: مجموع واحد للحليب في اليوم للقطيع كله؛ شراء واحد للعلف للمزرعة كلها؛ عدد واحد للولادات في الموسم؛ «عالجنا»، دون رقم ولا تاريخ؛ معدّل وزن يوم البيع؛ عدد رؤوس على الورق. في البداية، ثلاثة أسطر مسجَّلة لكل حيوان (الولادات، وسجلّ الصحة، والحركات) وثلاثة تبقى معدّلات (الحليب، والعلف، والوزن). مثال مركّب.`,
      header: 'مسجَّل لكل حيوان، أو باقٍ معدّلاً · مثال مركّب',
      lead: 'حيوانان متشابهان. فعّلوا سطراً: يصيران مختلفين.',
      legOn: 'مسجَّل لكل حيوان', legOff: 'باقٍ معدّلاً',
      tags: ['0412', '0427'],
      rows: ['الحليب', 'العلف، حسب المجموعة', 'الولادات', 'سجلّ الصحة', 'الوزن', 'الحركات'],
      flat: ['مجموع واحد في اليوم، للقطيع كله', 'شراء واحد للمزرعة كلها', 'عدد واحد للولادات في الموسم', '«عالجنا»، دون رقم ولا تاريخ', 'معدّل وزن، يوم البيع', 'عدد رؤوس، على الورق'],
      line1: 'ما لا يُسجَّل لكل حيوان يبقى معدّلاً.', note: 'مثال مركّب: المربعات والأرقام مخترَعة للرسم.',
    },
  },
};
