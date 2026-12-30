// Words drawn inside the figures of veterinaire.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example about a veterinary practice (pets in town,
// home visits, a farm round): no price, no currency, no interval, no rate, no dose, no treatment, no vaccination
// schedule, no named product, drug or device, and nothing about what a law or an authority asks of a veterinarian.
// The only numbers are counts of drawn things: a wall of 40 to 320 record cards, a split of 2 reminders answered,
// 1 sent with no answer yet and 1 forgotten per block of 40 animals (an assumption of the drawing, neither a
// measurement, nor a normal value, nor a target), a drawer limit of 80 animals (also invented for the drawing), and
// three farms numbered on a road.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);

export const CONTROLS = {
  fr: {
    fiches: { label: 'Animaux suivis', format: (v) => `${v} animaux`,
      say: (v, k, drawer, fit) => `${v} animaux suivis par le cabinet. Dans cet exemple construit : ${k.due} rappels dus ce mois, dont ${k.answered} ont reçu une réponse (le rendez-vous est pris), ${k.sent} ${pl(k.sent, 'est envoyé', 'sont envoyés')} sans réponse pour l’instant et ${k.forgotten} ${pl(k.forgotten, 'n’est jamais parti, oublié', 'ne sont jamais partis, oubliés')} ; ${k.none} animaux n’ont pas de rappel ce mois. La répartition, comme la limite de 80 animaux pour le tiroir, est inventée pour le dessin : ce n’est ni une mesure, ni une valeur normale, ni un objectif. Ce que le tiroir de fiches dit encore, à cette taille : ${drawer} ${fit}` },
    visite: { label: 'La visite', options: ['Au cabinet', 'À domicile', 'En élevage'],
      say: (e, d) => `${d.lead[e]} ${d.lanes[0]} : ${d.says[e][0]} ${d.lanes[1]} : ${d.says[e][1]} ${d.lanes[2]} : ${d.says[e][2]} ${d.lanes[3]} : ${d.says[e][3]} Exemple construit : trois visites choisies pour le dessin ; aucun produit, aucune dose et aucune date ne sont réels.` },
    circuit: { label: 'Rempli par la visite', options: ['Fiche', 'Stock', 'Facture', 'Rappel', 'Espace propriétaire', 'Tableau de bord'],
      say: (on, off, d) => {
        const tail = 'Exemple construit : six endroits choisis pour le dessin.';
        if (!on.length) return `Rien n’est relié à la fiche de visite : les six endroits sont retapés plus tard. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `${on.length} endroit${pl(on.length, '', 's')} sur 6 rempli${pl(on.length, '', 's')} par la visite, sans ressaisie. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} ${off.length} endroit${pl(off.length, ' est retapé', 's sont retapés')} plus tard. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
  },
  en: {
    fiches: { label: 'Animals followed', format: (v) => `${v} animals`,
      say: (v, k, drawer, fit) => `${v} animals followed by the practice. In this constructed example: ${k.due} reminders due this month, of which ${k.answered} got an answer (the appointment is booked), ${k.sent} ${pl(k.sent, 'was', 'were')} sent with no answer yet and ${k.forgotten} never went out, forgotten; ${k.none} animals have no reminder this month. The split, like the drawer’s limit of 80 animals, is invented for the drawing: it is neither a measurement, nor a normal value, nor a target. What the drawer of cards still tells, at this size: ${drawer} ${fit}` },
    visite: { label: 'The visit', options: ['At the practice', 'At home', 'On the farm'],
      say: (e, d) => `${d.lead[e]} ${d.lanes[0]}: ${d.says[e][0]} ${d.lanes[1]}: ${d.says[e][1]} ${d.lanes[2]}: ${d.says[e][2]} ${d.lanes[3]}: ${d.says[e][3]} Constructed example: three visits chosen for the drawing; no product, no dose and no date is real.` },
    circuit: { label: 'Fed by the visit', options: ['Record', 'Stock', 'Invoice', 'Reminder', 'Owner’s space', 'Dashboard'],
      say: (on, off, d) => {
        const tail = 'Constructed example: six places chosen for the drawing.';
        if (!on.length) return `Nothing is linked to the visit sheet: all six places are typed again later. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `${on.length} place${pl(on.length, '', 's')} out of 6 fed by the visit, with no retyping. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} ${off.length} place${pl(off.length, ' is', 's are')} typed again later. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
  },
  ar: {
    fiches: { label: 'الحيوانات المتابَعة', format: (v) => `${iso(v)} حيواناً`,
      say: (v, k, drawer, fit) => `عدد الحيوانات التي تتابعها العيادة: ${iso(v)}. في هذا المثال المركّب: عدد التذكيرات المستحقة هذا الشهر ${iso(k.due)}، منها ${iso(k.answered)} تمّ الرد عليها (أُخذ الموعد)، و${iso(k.sent)} أُرسلت دون رد حتى الآن، و${iso(k.forgotten)} لم تُرسَل أبداً، أي نُسيت؛ وعدد الحيوانات التي ليس لها تذكير هذا الشهر ${iso(k.none)}. (مثال مركّب: هذا التوزيع، مثل حدّ ${iso(80)} حيواناً للدرج، مخترَع للرسم: ليس قياساً، ولا قيمة عادية، ولا هدفاً). ما يقوله درج البطاقات بعدُ، عند هذا الحجم: ${drawer} ${fit}` },
    visite: { label: 'الزيارة', options: ['في العيادة', 'في المنزل', 'في المزرعة'],
      say: (e, d) => `${d.lead[e]} ${d.lanes[0]}: ${d.says[e][0]} ${d.lanes[1]}: ${d.says[e][1]} ${d.lanes[2]}: ${d.says[e][2]} ${d.lanes[3]}: ${d.says[e][3]} مثال مركّب: ثلاث زيارات اختيرت للرسم؛ لا منتَج ولا جرعة ولا تاريخ حقيقي.` },
    circuit: { label: 'تملؤه الزيارة', options: ['البطاقة', 'المخزون', 'الفاتورة', 'التذكير', 'فضاء المالك', 'لوحة القيادة'],
      say: (on, off, d) => {
        const tail = 'مثال مركّب: ستة أماكن اختيرت للرسم.';
        if (!on.length) return `لا شيء مربوط بورقة الزيارة: الأماكن الستة يُعاد إدخالها لاحقاً. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `عدد الأماكن التي تملؤها الزيارة دون إعادة إدخال: ${iso(on.length)} من ${iso(6)}. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} وعدد الأماكن التي يُعاد إدخالها لاحقاً: ${iso(off.length)}. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Cabinet et clinique vétérinaire · Algérie · 2027', title: ['Logiciel vétérinaire :', 'dossier, rappels, stock, élevage'], titleSize: 58, subtitle: ['Un dossier par animal, chaque visite écrite une fois,', 'et comment le logiciel est construit'], cardDate: 'rappel posé', chips: ['Un dossier par animal', 'Rappels aux dates choisies', 'Visites en élevage sans réseau'] },
    fiches: {
      title: 'Le fichier du cabinet, fiche par fiche', ts: 44,
      alt: 'Un mur de fiches dessinées, une fiche par animal suivi par le cabinet, de 40 à 320 animaux, quarante fiches par bloc. Quatre fiches de chaque bloc portent un repère de couleur pour un rappel dû ce mois : vert quand le propriétaire a répondu et que le rendez-vous est pris, bleu quand le rappel est envoyé sans réponse pour l’instant, rouge quand il n’est jamais parti et a été oublié. Les autres fiches n’ont pas de rappel ce mois. Dans cet exemple construit, chaque bloc de 40 animaux compte 2 rappels qui ont reçu une réponse, 1 envoyé sans réponse et 1 oublié : cette répartition est inventée pour le dessin, ce n’est ni une mesure, ni une valeur normale, ni un objectif. Avec 40 animaux : 4 rappels dus, 2, 1 et 1. Avec 120 : 12, 6, 3 et 3. Avec 320 : 32, 16, 8 et 8. Quatre pages de calendrier donnent ces nombres. À côté, un tiroir de fiches papier : dans cet exemple construit, il suffit jusqu’à 80 animaux et déborde au-delà, une limite inventée pour le dessin. Sous le dessin, ce que le tiroir dit encore à cette taille : jusqu’à 80 animaux, un tiroir bien tenu suffit ; au-delà, il faut un dossier par animal et des rappels que le logiciel tient. Exemple construit.',
      header: 'Les rappels dus ce mois · exemple construit',
      lead: (v) => `${v} animaux suivis · une fiche par animal, un repère par rappel dû ce mois`,
      states: ['répondu', 'envoyé', 'oublié', 'pas de rappel'],
      kinds: ['rappels dus', 'répondus', 'envoyés', 'oubliés'],
      drawer: (ok) => (ok ? 'tiroir suffit' : 'il déborde'),
      drawerLabel: 'Ce que le tiroir de fiches dit encore, à cette taille',
      drawers: [
        'Un tiroir suffit : le vétérinaire connaît chaque animal, et lit la prochaine date en ouvrant la fiche.',
        'Le tiroir tient encore. Mais « qui a un rappel ce mois-ci ? » demande déjà de sortir chaque fiche.',
        'Les dates sont écrites au crayon sur les fiches. Personne ne les relit toutes, chaque semaine.',
        'Deux personnes écrivent, chacune à sa façon. Un propriétaire a changé de numéro, la fiche ne le sait pas.',
        'Un rappel part deux fois, un autre jamais : rien ne dit lequel a déjà été fait.',
        'Le propriétaire appelle pour demander la prochaine date, et il faut chercher la fiche pendant qu’il attend.',
        'Les animaux qui ne reviennent pas ne se voient plus : leur fiche dort au fond du tiroir.',
        'Le tiroir donne encore des noms. Il ne dit plus qui doit revenir, ni qui a déjà été prévenu.',
      ],
      fit: (ok) => (ok ? 'À cette taille, un tiroir bien tenu suffit.' : 'Il faut un dossier par animal, et des rappels que le logiciel tient.'),
      line1: 'Un dossier par animal : les rappels dus se lisent sur un écran.', note: 'Exemple construit : la répartition est inventée pour le dessin.',
    },
    visite: {
      title: 'Trois visites, quatre moments', ts: 44,
      alt: 'Trois visites au choix, chacune avec sa scène : un chien sur la table du cabinet, à côté du bureau et de l’étagère des produits ; une maison avec un chat à la fenêtre, la voiture du vétérinaire, sa trousse et un téléphone ; une route avec trois fermes numérotées et des moutons, la voiture qui va de l’une à l’autre, et un téléphone sans réseau. En dessous, quatre lignes sur trois moments (pendant la visite, au retour le soir, à la date choisie). Au cabinet : la note est écrite sur l’ordinateur pendant la visite ; le produit sort du stock de l’étagère ; la facture est prête au comptoir ; le rappel part à la date fixée par le vétérinaire. À domicile : la note est écrite sur le téléphone ; le produit est pris dans la trousse de la voiture, refaite au retour ; la facture est réglée à la porte ou mise sur le compte du propriétaire ; le rappel part à la date fixée. En élevage : la note est écrite sur le téléphone sans réseau et envoyée le soir ; le produit sort du stock de la voiture, réapprovisionnée au retour ; l’éleveur signe la fiche de visite à l’écran et tout va sur son compte, avec un relevé à la date choisie ; le rappel vise le groupe d’animaux. Exemple construit : trois visites choisies pour le dessin.',
      header: 'La note, le stock, la facture, le rappel · exemple construit',
      lead: ['Un animal au cabinet : tout se fait au comptoir, pendant la visite.', 'Une visite à domicile : la note au téléphone, la trousse de la voiture.', 'Une tournée en élevage : trois fermes, pas de réseau, tout part le soir.'],
      moments: ['Pendant la visite', 'Au retour, le soir', 'À la date choisie'],
      lanes: ['Où la note est écrite', 'Ce qui sort du stock', 'Quand la facture apparaît', 'Quand le rappel apparaît'],
      says: [
        ['Sur l’ordinateur du cabinet, dans le dossier de l’animal, pendant la visite.', 'Le produit donné est pris sur l’étagère du cabinet, et sort du stock avec son lot.', 'La facture est prête au comptoir avant que le propriétaire reparte.', 'À la date fixée par le vétérinaire, un message part au propriétaire, s’il a dit oui.'],
        ['Sur le téléphone, chez le propriétaire, dans le même dossier qu’au cabinet.', 'Pris dans la trousse de la voiture, un petit stock à part ; la trousse est refaite au retour.', 'Réglée à la porte, ou mise sur le compte du propriétaire, depuis le téléphone.', 'Le rappel part à la date fixée ; la prochaine visite peut aller dans l’agenda.'],
        ['Sur le téléphone, sans réseau, animal par animal ou par groupe ; envoyée le soir.', 'Pris dans le stock de la voiture, par lot ; la voiture est réapprovisionnée au retour.', 'L’éleveur signe la fiche de visite à l’écran ; tout va sur son compte, relevé à la date choisie.', 'Le rappel vise le groupe d’animaux, et part à l’éleveur à la date fixée par le vétérinaire.'],
      ],
      line1: 'Trois lieux, une seule fiche, un seul stock, une seule facture.', note: 'Exemple construit : trois visites choisies pour le dessin.',
    },
    circuit: {
      title: 'Une visite écrite une fois, six endroits à jour', ts: 44,
      alt: 'Au centre, la fiche de visite, avec un petit chien et cinq lignes : le motif, ce qui a été constaté, ce qui a été fait, ce qui a été donné et en quelle quantité, et qui l’a fait, puis une signature. Autour, six endroits qu’elle peut remplir sans ressaisie : la fiche de l’animal, le stock, la facture, le rappel, l’espace du propriétaire et le tableau de bord. Un endroit relié reçoit un fil qui part de la fiche de visite : l’historique est à jour, le produit sort du stock avec son lot, la facture est prête au comptoir, la date du rappel est posée, le propriétaire voit la visite, et la visite est comptée une fois. Un endroit coupé a un fil interrompu et dit où il est retapé plus tard : la fiche recopiée le soir, le stock compté une fois l’an, la facture écrite le week-end, le rappel sur un post-it ou oublié, le propriétaire qui téléphone pour demander, les chiffres refaits dans Excel. Au départ, trois endroits sont reliés (la fiche de l’animal, le stock et le rappel) et trois sont coupés (la facture, l’espace du propriétaire et le tableau de bord). Exemple construit.',
      header: 'Saisi une fois, ou retapé plus tard · exemple construit',
      lead: 'La fiche de visite au centre. Coupez un fil : on retape plus tard.',
      sheet: 'La visite',
      fields: ['Motif', 'Constaté', 'Fait', 'Donné, combien', 'Par qui'],
      places: ['Fiche de l’animal', 'Stock', 'Facture', 'Rappel', 'Espace propriétaire', 'Tableau de bord'],
      fed: ['historique à jour', 'sorti, avec le lot', 'prête au comptoir', 'date posée', 'à jour pour lui', 'compté une fois'],
      retyped: ['recopiée le soir', 'compté une fois l’an', 'écrite le week-end', 'post-it, ou oublié', 'il téléphone', 'refait dans Excel'],
      panel: 'Ce qui est saisi une fois, et ce qui est retapé plus tard',
      once: [
        'Fiche de l’animal : l’historique se remplit pendant la visite.',
        'Stock : le produit donné sort du stock, avec son lot et sa date.',
        'Facture : les actes et les produits de la visite y sont déjà.',
        'Rappel : la date fixée par le vétérinaire est posée sur le dossier.',
        'Espace du propriétaire : il voit la visite et la prochaine date.',
        'Tableau de bord : la visite est comptée une fois, le jour même.',
      ],
      twice: [
        'Fiche : recopiée le soir, de mémoire, sur la fiche papier.',
        'Stock : compté une fois l’an ; ce qui manque, personne ne sait où.',
        'Facture : écrite à la main le week-end, d’après le carnet.',
        'Rappel : noté sur un post-it, ou jamais envoyé.',
        'Espace : le propriétaire téléphone pour demander la date.',
        'Tableau de bord : chiffres refaits dans Excel à la fin du mois.',
      ],
      allOn: 'Rien n’est retapé : la visite écrite une fois remplit tout.',
      notAll: 'Chaque fil coupé, c’est une saisie de plus, faite plus tard.',
      line1: 'Écrite une fois, pendant la visite : le reste suit.', note: 'Exemple construit : six endroits choisis pour le dessin.',
    },
  },
  en: {
    cover: { eyebrow: 'Veterinary practice and clinic · Algeria · 2027', title: ['Veterinary software:', 'records, reminders, stock, farms'], titleSize: 58, subtitle: ['One record per animal, each visit written once,', 'and how the software is built'], cardDate: 'date set', chips: ['One record per animal', 'Reminders on chosen dates', 'Farm visits with no network'] },
    fiches: {
      title: 'The practice’s card file, card by card', ts: 44,
      alt: 'A wall of drawn record cards, one card per animal followed by the practice, from 40 to 320 animals, forty cards per block. Four cards in each block carry a coloured mark for a reminder due this month: green when the owner answered and the appointment is booked, blue when the reminder was sent with no answer yet, red when it never went out and was forgotten. The other cards have no reminder this month. In this constructed example, each block of 40 animals has 2 reminders that got an answer, 1 sent with no answer and 1 forgotten: that split is invented for the drawing, it is neither a measurement, nor a normal value, nor a target. With 40 animals: 4 reminders due, 2, 1 and 1. With 120: 12, 6, 3 and 3. With 320: 32, 16, 8 and 8. Four calendar pages give those numbers. Beside them, a drawer of paper cards: in this constructed example, it is enough up to 80 animals and overflows beyond that, a limit invented for the drawing. Under the drawing, what the drawer still tells at that size: up to 80 animals, a well-kept drawer is enough; beyond that, it takes one record per animal and reminders the software keeps. Constructed example.',
      header: 'Reminders due this month · constructed example',
      lead: (v) => `${v} animals followed · one card per animal, one mark per reminder due`,
      states: ['answered', 'sent', 'forgotten', 'no reminder'],
      kinds: ['reminders due', 'answered', 'sent', 'forgotten'],
      drawer: (ok) => (ok ? 'drawer holds' : 'it overflows'),
      drawerLabel: 'What the drawer of cards still tells, at this size',
      drawers: [
        'A drawer is enough: the vet knows each animal, and reads the next date by opening the card.',
        'The drawer still holds. But “who has a reminder this month?” already means taking out every card.',
        'Dates are pencilled on the cards. Nobody reads them all again, every week.',
        'Two people write, each in their own way. An owner changed number, and the card does not know.',
        'One reminder goes out twice, another never: nothing says which one was already done.',
        'The owner calls to ask for the next date, and the card has to be found while they wait.',
        'Animals that do not come back can no longer be seen: their card sleeps at the back of the drawer.',
        'The drawer still gives names. It no longer says who should come back, or who was already told.',
      ],
      fit: (ok) => (ok ? 'At this size, a well-kept drawer is enough.' : 'It takes one record per animal, and reminders the software keeps.'),
      line1: 'One record per animal: reminders due read on one screen.', note: 'Constructed example: the split is invented for the drawing.',
    },
    visite: {
      title: 'Three visits, four moments', ts: 44,
      alt: 'Three visits to choose from, each with its scene: a dog on the practice table, beside the desk and the product shelf; a house with a cat at the window, the vet’s car, the bag and a phone; a road with three numbered farms and sheep, the car going from one to the next, and a phone with no network. Below, four lanes on three moments (during the visit, back that evening, on the chosen date). At the practice: the note is written on the computer during the visit; the product leaves the shelf stock; the invoice is ready at the desk; the reminder goes out on the date set by the vet. At home: the note is written on the phone; the product is taken from the car bag, refilled on return; the invoice is paid at the door or put on the owner’s account; the reminder goes out on the date set. On the farm: the note is written on the phone with no network and sent that evening; the product leaves the car stock, restocked on return; the farmer signs the visit sheet on the screen and everything goes on their account, with a statement on the chosen date; the reminder is for the group of animals. Constructed example: three visits chosen for the drawing.',
      header: 'The note, the stock, the invoice, the reminder · constructed example',
      lead: ['An animal at the practice: all done at the desk, during the visit.', 'A home visit: the note on the phone, the bag from the car.', 'A farm round: three farms, no network, everything goes that evening.'],
      moments: ['During the visit', 'Back, that evening', 'On the chosen date'],
      lanes: ['Where the note is written', 'What leaves the stock', 'When the invoice appears', 'When the reminder appears'],
      says: [
        ['On the practice computer, in the animal’s record, during the visit.', 'The product given is taken from the practice shelf, and leaves the stock with its batch.', 'The invoice is ready at the desk before the owner leaves.', 'On the date set by the vet, a message goes to the owner, if they said yes.'],
        ['On the phone, at the owner’s home, in the same record as at the practice.', 'Taken from the car bag, a small separate stock; the bag is refilled on return.', 'Paid at the door, or put on the owner’s account, from the phone.', 'The reminder goes out on the date set; the next visit can go in the diary.'],
        ['On the phone, with no network, animal by animal or by group; sent that evening.', 'Taken from the car stock, by batch; the car is restocked on return.', 'The farmer signs on screen; it goes on their account, statement on the chosen date.', 'The reminder is for the group of animals, and goes to the farmer on the date set by the vet.'],
      ],
      line1: 'Three places, one record, one stock, one invoice.', note: 'Constructed example: three visits chosen for the drawing.',
    },
    circuit: {
      title: 'One visit written once, six places up to date', ts: 44,
      alt: 'In the middle, the visit sheet, with a small dog and five lines: the reason, what was observed, what was done, what was given and how much, and who did it, then a signature. Around it, six places it can fill with no retyping: the animal’s record, the stock, the invoice, the reminder, the owner’s space and the dashboard. A linked place gets a line running from the visit sheet: the history is up to date, the product leaves the stock with its batch, the invoice is ready at the desk, the reminder date is set, the owner sees the visit, and the visit is counted once. A cut place has a broken line and says where it is typed again later: the card copied out in the evening, the stock counted once a year, the invoice written at the weekend, the reminder on a sticky note or forgotten, the owner who phones to ask, the figures redone in Excel. At the start, three places are linked (the animal’s record, the stock and the reminder) and three are cut (the invoice, the owner’s space and the dashboard). Constructed example.',
      header: 'Entered once, or typed again later · constructed example',
      lead: 'The visit sheet in the middle. Cut a line: it gets typed again later.',
      sheet: 'The visit',
      fields: ['Reason', 'Observed', 'Done', 'Given, how much', 'By whom'],
      places: ['Animal’s record', 'Stock', 'Invoice', 'Reminder', 'Owner’s space', 'Dashboard'],
      fed: ['history up to date', 'out, with its batch', 'ready at the desk', 'date set', 'up to date for them', 'counted once'],
      retyped: ['copied that evening', 'counted once a year', 'written at weekend', 'sticky note, or lost', 'the owner phones', 'redone in Excel'],
      panel: 'What is entered once, and what is typed again later',
      once: [
        'Animal’s record: the history fills in during the visit.',
        'Stock: the product given leaves the stock, with its batch and date.',
        'Invoice: the acts and products of the visit are already on it.',
        'Reminder: the date set by the vet is placed on the record.',
        'Owner’s space: they see the visit and the next date.',
        'Dashboard: the visit is counted once, the same day.',
      ],
      twice: [
        'Record: copied out in the evening, from memory, on the paper card.',
        'Stock: counted once a year; what is missing, nobody knows where.',
        'Invoice: handwritten at the weekend, from the notebook.',
        'Reminder: noted on a sticky note, or never sent.',
        'Owner’s space: the owner phones to ask for the date.',
        'Dashboard: figures redone in Excel at the end of the month.',
      ],
      allOn: 'Nothing is typed again: the visit written once fills everything.',
      notAll: 'Each cut line is one more entry, made later.',
      line1: 'Written once, during the visit: the rest follows.', note: 'Constructed example: six places chosen for the drawing.',
    },
  },
  ar: {
    cover: { eyebrow: `العيادة البيطرية · الجزائر · ${iso(2027)}`, title: ['البرنامج البيطري:', 'الملف، التذكيرات، المخزون، المزارع'], titleSize: 56, subtitle: ['ملف لكل حيوان، وكل زيارة تُكتب مرة واحدة،', 'وكيف يُبنى البرنامج'], cardDate: 'تذكير', chips: ['ملف لكل حيوان', 'تذكيرات في التواريخ المختارة', 'زيارات المزارع دون شبكة'] },
    fiches: {
      title: 'ملفّ العيادة، بطاقة بطاقة', ts: 44,
      alt: `جدار من البطاقات المرسومة، بطاقة لكل حيوان تتابعه العيادة، من ${iso(40)} إلى ${iso(320)} حيواناً، أربعون بطاقة في كل كتلة. أربع بطاقات في كل كتلة تحمل علامة ملوّنة لتذكير مستحق هذا الشهر: أخضر حين ردّ المالك وأُخذ الموعد، وأزرق حين أُرسل التذكير ولم يأتِ رد بعد، وأحمر حين لم يُرسَل أبداً ونُسي. والبطاقات الأخرى ليس لها تذكير هذا الشهر. في هذا المثال المركّب، في كل كتلة من ${iso(40)} حيواناً: ${iso(2)} تذكيران تمّ الرد عليهما، و${iso(1)} أُرسل دون رد، و${iso(1)} نُسي. وهذا التوزيع مخترَع للرسم: ليس قياساً، ولا قيمة عادية، ولا هدفاً. مع ${iso(40)} حيواناً: ${iso(4)} تذكيرات مستحقة، و${iso(2)} و${iso(1)} و${iso(1)}. مع ${iso(120)}: ${iso(12)} و${iso(6)} و${iso(3)} و${iso(3)}. مع ${iso(320)}: ${iso(32)} و${iso(16)} و${iso(8)} و${iso(8)}. وأربع صفحات رزنامة تعطي هذه الأعداد. وبجانبها درج بطاقات ورقية: في هذا المثال المركّب يكفي حتى ${iso(80)} حيواناً، ولا يعود يكفي بعد ذلك، وهو حدّ مخترَع للرسم. وتحت الرسم، ما يقوله الدرج بعدُ عند هذا الحجم: حتى ${iso(80)} حيواناً يكفي درج ممسوك جيداً؛ وبعد ذلك يلزم ملف لكل حيوان وتذكيرات يمسكها البرنامج. مثال مركّب.`,
      header: 'التذكيرات المستحقة هذا الشهر · مثال مركّب',
      lead: (v) => `عدد الحيوانات المتابَعة: ${iso(v)} · بطاقة لكل حيوان، وعلامة لكل تذكير مستحق`,
      states: ['تمّ الرد', 'أُرسل', 'نُسي', 'دون تذكير'],
      kinds: ['تذكيرات مستحقة', 'تمّ الرد', 'أُرسلت', 'نُسيت'],
      drawer: (ok) => (ok ? 'الدرج يكفي' : 'لم يعد يكفي'),
      drawerLabel: 'ما يقوله درج البطاقات الورقية بعدُ، عند هذا الحجم',
      drawers: [
        'يكفي درج: البيطري يعرف كل حيوان، ويقرأ التاريخ القادم حين يفتح البطاقة.',
        'ما زال الدرج يصمد. لكن سؤال «من له تذكير هذا الشهر؟» يتطلب منذ الآن إخراج كل بطاقة.',
        'التواريخ مكتوبة بقلم الرصاص على البطاقات. ولا أحد يعيد قراءتها كلها، كل أسبوع.',
        'شخصان يكتبان، كل واحد بطريقته. ومالك غيّر رقم هاتفه، والبطاقة لا تعرف ذلك.',
        'تذكير يُرسَل مرتين، وآخر لا يُرسَل أبداً: ولا شيء يقول أيّهما أُنجز.',
        'المالك يتصل ليسأل عن التاريخ القادم، ويجب البحث عن البطاقة وهو ينتظر.',
        'الحيوانات التي لا تعود لم تعد تُرى: بطاقتها نائمة في آخر الدرج.',
        'ما زال الدرج يعطي أسماء. لكنه لم يعد يقول من يجب أن يعود، ولا من أُخبر من قبل.',
      ],
      fit: (ok) => (ok ? 'عند هذا الحجم، يكفي درج ممسوك جيداً.' : 'يلزم ملف لكل حيوان، وتذكيرات يمسكها البرنامج.'),
      line1: 'ملف لكل حيوان: التذكيرات المستحقة تُقرأ على شاشة واحدة.', note: 'مثال مركّب: التوزيع مخترَع للرسم.',
    },
    visite: {
      title: 'ثلاث زيارات، وأربع لحظات', ts: 44,
      alt: `ثلاث زيارات للاختيار، لكل واحدة مشهدها: كلب على طاولة العيادة، بجانب المكتب ورفّ المنتجات؛ ومنزل فيه قطّ عند النافذة، وسيارة البيطري، وحقيبته، وهاتف؛ وطريق عليه ثلاث مزارع مرقَّمة وأغنام، والسيارة تذهب من واحدة إلى الأخرى، وهاتف دون شبكة. وتحتها أربعة أسطر على ثلاث لحظات (أثناء الزيارة، عند العودة مساءً، في التاريخ المختار). في العيادة: تُكتب الملاحظة على الحاسوب أثناء الزيارة؛ ويخرج المنتَج من مخزون الرفّ؛ وتكون الفاتورة جاهزة عند المكتب؛ ويُرسَل التذكير في التاريخ الذي حدّده البيطري. في المنزل: تُكتب الملاحظة على الهاتف؛ ويؤخذ المنتَج من حقيبة السيارة، وتُملأ الحقيبة عند العودة؛ وتُدفع الفاتورة عند الباب أو تُسجَّل في حساب المالك؛ ويُرسَل التذكير في التاريخ المحدَّد. في المزرعة: تُكتب الملاحظة على الهاتف دون شبكة وتُرسَل مساءً؛ ويخرج المنتَج من مخزون السيارة، الذي يُعاد ملؤه عند العودة؛ ويوقّع المربّي ورقة الزيارة على الشاشة ويُسجَّل كل شيء في حسابه، مع كشف في التاريخ المختار؛ والتذكير يخصّ مجموعة الحيوانات. مثال مركّب: ثلاث زيارات اختيرت للرسم.`,
      header: 'الملاحظة، المخزون، الفاتورة، التذكير · مثال مركّب',
      lead: ['حيوان في العيادة: كل شيء يُنجَز عند المكتب، أثناء الزيارة.', 'زيارة إلى المنزل: الملاحظة على الهاتف، والحقيبة من السيارة.', 'جولة في المزارع: ثلاث مزارع، دون شبكة، وكل شيء يُرسَل مساءً.'],
      moments: ['أثناء الزيارة', 'عند العودة، مساءً', 'في التاريخ المختار'],
      lanes: ['أين تُكتب الملاحظة', 'ما يخرج من المخزون', 'متى تظهر الفاتورة', 'متى يظهر التذكير'],
      says: [
        ['على حاسوب العيادة، في ملف الحيوان، أثناء الزيارة.', 'المنتَج المعطى يؤخذ من رفّ العيادة، ويخرج من المخزون مع دفعته.', 'الفاتورة جاهزة عند المكتب قبل أن يغادر المالك.', 'في التاريخ الذي حدّده البيطري، تذهب رسالة إلى المالك، إن وافق.'],
        ['على الهاتف، في بيت المالك، في الملف نفسه كما في العيادة.', 'يؤخذ من حقيبة السيارة، وهي مخزون صغير مستقل؛ وتُملأ الحقيبة عند العودة.', 'تُدفع عند الباب، أو تُسجَّل في حساب المالك، من الهاتف.', 'يُرسَل التذكير في التاريخ المحدَّد؛ ويمكن وضع الزيارة القادمة في الأجندة.'],
        ['على الهاتف، دون شبكة، حيواناً حيواناً أو حسب المجموعة؛ وتُرسَل مساءً.', 'يؤخذ من مخزون السيارة، حسب الدفعة؛ ويُعاد ملء السيارة عند العودة.', 'يوقّع المربّي ورقة الزيارة على الشاشة؛ ويُسجَّل كل شيء في حسابه، مع كشف في التاريخ المختار.', 'التذكير يخصّ مجموعة الحيوانات، ويذهب إلى المربّي في التاريخ الذي حدّده البيطري.'],
      ],
      line1: 'ثلاثة أماكن، وملف واحد، ومخزون واحد، وفاتورة واحدة.', note: 'مثال مركّب: ثلاث زيارات اختيرت للرسم.',
    },
    circuit: {
      title: 'زيارة تُكتب مرة واحدة، وستة أماكن تتحدّث', ts: 44,
      alt: `في الوسط، ورقة الزيارة، مع كلب صغير وخمسة أسطر: السبب، وما لوحظ، وما أُنجز، وما أُعطي وبأي كمية، ومن قام بذلك، ثم توقيع. وحولها ستة أماكن يمكن أن تملأها دون إعادة إدخال: بطاقة الحيوان، والمخزون، والفاتورة، والتذكير، وفضاء المالك، ولوحة القيادة. المكان الموصول يصله خيط يخرج من ورقة الزيارة: السجلّ محدَّث، والمنتَج يخرج من المخزون مع دفعته، والفاتورة جاهزة عند المكتب، وتاريخ التذكير مضبوط، والمالك يرى الزيارة، والزيارة تُحسب مرة واحدة. والمكان المقطوع خيطه منقطع، ويقول أين يُعاد إدخاله لاحقاً: البطاقة تُنسخ مساءً، والمخزون يُعدّ مرة في السنة، والفاتورة تُكتب في نهاية الأسبوع، والتذكير على ورقة لاصقة أو يُنسى، والمالك يتصل ليسأل، والأرقام تُعاد في ${iso('Excel')}. في البداية، ثلاثة أماكن موصولة (بطاقة الحيوان، والمخزون، والتذكير) وثلاثة مقطوعة (الفاتورة، وفضاء المالك، ولوحة القيادة). مثال مركّب.`,
      header: 'يُدخَل مرة واحدة، أو يُعاد إدخاله لاحقاً · مثال مركّب',
      lead: 'ورقة الزيارة في الوسط. اقطعوا خيطاً: يُعاد الإدخال لاحقاً.',
      sheet: 'الزيارة',
      fields: ['السبب', 'ما لوحظ', 'ما أُنجز', 'ما أُعطي، وكم', 'من قام بها'],
      places: ['بطاقة الحيوان', 'المخزون', 'الفاتورة', 'التذكير', 'فضاء المالك', 'لوحة القيادة'],
      fed: ['السجلّ محدَّث', 'خرج، مع دفعته', 'جاهزة عند المكتب', 'التاريخ مضبوط', 'محدَّث له', 'تُحسب مرة واحدة'],
      retyped: ['تُنسخ مساءً', 'يُعدّ مرة في السنة', 'تُكتب آخر الأسبوع', 'ورقة لاصقة، أو تُنسى', 'المالك يتصل', `تُعاد في ${iso('Excel')}`],
      panel: 'ما يُدخَل مرة واحدة، وما يُعاد إدخاله لاحقاً',
      once: [
        'بطاقة الحيوان: السجلّ يمتلئ أثناء الزيارة.',
        'المخزون: المنتَج المعطى يخرج من المخزون، مع دفعته وتاريخه.',
        'الفاتورة: الأعمال والمنتجات المسجَّلة في الزيارة موجودة فيها.',
        'التذكير: التاريخ الذي حدّده البيطري مضبوط في الملف.',
        'فضاء المالك: يرى الزيارة والتاريخ القادم.',
        'لوحة القيادة: الزيارة تُحسب مرة واحدة، في اليوم نفسه.',
      ],
      twice: [
        'البطاقة: تُنسخ مساءً، من الذاكرة، على البطاقة الورقية.',
        'المخزون: يُعدّ مرة في السنة؛ وما ينقص، لا أحد يعرف أين ذهب.',
        'الفاتورة: تُكتب باليد في نهاية الأسبوع، من الدفتر.',
        'التذكير: يُكتب على ورقة لاصقة، أو لا يُرسَل أبداً.',
        'فضاء المالك: المالك يتصل ليسأل عن التاريخ.',
        `لوحة القيادة: الأرقام تُعاد في ${iso('Excel')} آخر الشهر.`,
      ],
      allOn: 'لا شيء يُعاد إدخاله: الزيارة المكتوبة مرة واحدة تملأ كل شيء.',
      notAll: 'كل خيط مقطوع إدخال إضافي، يُنجَز لاحقاً.',
      line1: 'تُكتب مرة واحدة، أثناء الزيارة: والباقي يتبع.', note: 'مثال مركّب: ستة أماكن اختيرت للرسم.',
    },
  },
};
