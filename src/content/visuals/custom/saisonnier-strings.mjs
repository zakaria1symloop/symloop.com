// Words drawn inside the figures of saisonnier.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one holiday rental business: the
// property "villa B", the properties L1 to L8, the bookings R-12 to R-23, the nights, the clock times, the three
// cleaning teams and their two hours per property, the counts of nights, bookings and receipts are invented for the
// drawings. None of them is a measurement, a norm or a reference time. No amount of money, no rate, no commission
// percentage, no law, no tax and no product is given: the commission rate is a setting agreed with each owner.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const plE = (n) => (n === 1 ? '' : 's');
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
const CAP = 6; // three teams, two properties each between 11:00 and 15:00 (constructed)

// what the manager reads under the counters (k = { dep, ready, late })
const memFr = (k) => (k.late > 0 ? `${k.late} logement${pl(k.late, '', 's')} en retard : le gérant le voit la veille, pas à 15:00.`
  : k.dep === CAP ? 'Planning plein : six logements prêts à 15:00, sans aucune marge.'
    : `Tout est prêt à 15:00 ; il reste ${CAP - k.dep} créneau${pl(CAP - k.dep, '', 'x')} de ménage libre${pl(CAP - k.dep, '', 's')}.`);
const memEn = (k) => (k.late > 0 ? `${k.late} propert${k.late === 1 ? 'y' : 'ies'} late: the manager sees it the day before, not at 15:00.`
  : k.dep === CAP ? 'Schedule full: six properties ready at 15:00, with no margin.'
    : `Everything is ready at 15:00; ${CAP - k.dep} cleaning slot${plE(CAP - k.dep)} still free.`);
const memAr = (k) => (k.late > 0 ? `مساكن متأخرة: ${iso(k.late)}. يرى المسيّر ذلك في العشية، لا في ${iso('15:00')}.`
  : k.dep === CAP ? `البرنامج ممتلئ: ستة مساكن جاهزة في ${iso('15:00')}، دون أي هامش.`
    : `كل شيء جاهز في ${iso('15:00')}؛ وتبقى مواعيد تنظيف حرّة: ${iso(CAP - k.dep)}.`);

export const CONTROLS = {
  fr: {
    calendrier: { label: 'Situation', options: ['Mêmes nuits, deux demandes', 'Import en retard', 'Départ et arrivée le même jour'],
      say: {
        double: 'Mêmes nuits, deux demandes. À 10:02, une famille réserve par téléphone les nuits 11 à 13 de la villa B : le logiciel tient ces nuits pendant la saisie, puis confirme la réservation R-21. À 10:03, le gérant veut accepter une demande reçue sur une plateforme pour les nuits 12 à 14 : le verrou refuse, parce que les nuits 12 et 13 sont déjà prises. Une nuit n’existe qu’une fois dans le calendrier, quel que soit le canal par lequel elle est demandée. Le ménage du jour 14 est créé avec R-21. Exemple construit : logement, nuits, heures et codes inventés.',
        import: 'Import en retard. À 10:05, des voyageurs réservent les nuits 4 à 6 sur une plateforme. Le logiciel ne l’apprend qu’en relisant le lien iCal de cette plateforme, ici à 10:40. Entre les deux, à 10:20, une demande directe pour les nuits 5 et 6 a trouvé le calendrier libre et a été confirmée (R-22). À l’import, le chevauchement est signalé au gérant, qui le règle avec les voyageurs. En général, un lien iCal ne transporte que des dates occupées, et avec un délai ; une connexion directe dépend des conditions de partenariat de chaque plateforme, qui se vérifient projet par projet. Exemple construit : nuits, heures et délai inventés.',
        rotation: 'Départ et arrivée le même jour. R-15 part le matin du jour 10, et R-23 arrive le même jour. Le logiciel crée la tâche de ménage et de linge du jour 10 avec sa fenêtre (départ à 11:00, arrivée à 15:00), l’assigne à une équipe, et le gérant voit le logement passer à « prêt » ; s’il ne l’est pas à l’heure fixée, une alerte part. Exemple construit : nuits, heures et codes inventés.',
      } },
    rotation: { label: 'Départs le même jour', format: (v) => `${v} / 8`,
      say: (v, k, mem) => `${v} départ${pl(v, '', 's')} le même jour, 3 équipes de ménage, 2 heures par logement, départs à 11:00 et arrivées à 15:00 : ${k.ready} logement${pl(k.ready, '', 's')} prêt${pl(k.ready, '', 's')} à temps, ${k.late ? `${k.late} en retard (prêt${pl(k.late, '', 's')} vers 17:00)` : 'aucun en retard'}. ${mem} Le logiciel fait ce calcul dès la veille, à partir des réservations : le gérant peut ajouter une équipe, ou prévenir à l’avance les voyageurs concernés d’une arrivée plus tardive. Exemple construit : nombre d’équipes, durée du ménage et horaires inventés ; ce ne sont ni des normes ni des temps de référence.` },
    releve: { label: 'Rubriques du relevé', options: ['Nuits', 'Canaux', 'Commission', 'Dépenses', 'Incidents', 'Mois prochain'],
      names: { nuits: 'les nuits réservées', canaux: 'les réservations par canal', commission: 'la ligne de commission', depenses: 'les dépenses avec justificatifs', incidents: 'les incidents', avenir: 'le calendrier du mois prochain' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `${n} rubrique${pl(n, '', 's')} sur 6 dans le relevé de ce mois : ${listFr(on.map((k) => this.names[k]))}.` : 'Aucune rubrique cochée : le relevé ne garde que son en-tête et la ligne de solde.';
        const b = off.length && n ? ` Non incluses : ${listFr(off.map((k) => this.names[k]))}.` : '';
        return `${a}${b} Le relevé se génère depuis les réservations, les dépenses et les incidents enregistrés dans le mois ; les montants viennent des réservations et du taux de commission convenu avec le propriétaire, qui est un réglage. Le dessin ne montre aucun montant : ce sont des emplacements. Exemple construit : logement, nuits et nombre de justificatifs inventés.`;
      } },
  },
  en: {
    calendrier: { label: 'Situation', options: ['Same nights, two requests', 'Late import', 'Departure and arrival on one day'],
      say: {
        double: 'Same nights, two requests. At 10:02, a family books nights 11 to 13 of villa B by phone: the software holds those nights while the booking is entered, then confirms booking R-21. At 10:03, the manager wants to accept a request received on a platform for nights 12 to 14: the lock refuses, because nights 12 and 13 are already taken. A night exists only once in the calendar, whatever the channel it is requested through. The cleaning of day 14 is created with R-21. Constructed example: property, nights, times and codes invented.',
        import: 'Late import. At 10:05, guests book nights 4 to 6 on a platform. The software only learns of it when it reads that platform’s iCal link again, here at 10:40. In between, at 10:20, a direct request for nights 5 and 6 found the calendar free and was confirmed (R-22). On import, the overlap is flagged to the manager, who settles it with the guests. In general, an iCal link carries only busy dates, and with a delay; a direct connection depends on each platform’s partner conditions, which are checked project by project. Constructed example: nights, times and delay invented.',
        rotation: 'Departure and arrival on one day. R-15 leaves on the morning of day 10, and R-23 arrives the same day. The software creates the cleaning and linen task for day 10 with its window (departure at 11:00, arrival at 15:00), assigns it to a team, and the manager sees the property turn “ready”; if it is not ready by the set time, an alert goes out. Constructed example: nights, times and codes invented.',
      } },
    rotation: { label: 'Departures on one day', format: (v) => `${v} / 8`,
      say: (v, k, mem) => `${v} departure${plE(v)} on the same day, 3 cleaning teams, 2 hours per property, departures at 11:00 and arrivals at 15:00: ${k.ready} propert${k.ready === 1 ? 'y' : 'ies'} ready on time, ${k.late ? `${k.late} late (ready around 17:00)` : 'none late'}. ${mem} The software does this sum the day before, from the bookings: the manager can add a team, or tell the guests concerned in advance about a later arrival. Constructed example: number of teams, cleaning time and hours invented; these are neither norms nor reference times.` },
    releve: { label: 'Statement sections', options: ['Nights', 'Channels', 'Commission', 'Expenses', 'Incidents', 'Next month'],
      names: { nuits: 'the nights booked', canaux: 'bookings by channel', commission: 'the commission line', depenses: 'expenses with receipts', incidents: 'incidents', avenir: 'next month’s calendar' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `${n} of 6 section${plE(n)} in this month’s statement: ${listEn(on.map((k) => this.names[k]))}.` : 'No section ticked: the statement keeps only its heading and the balance line.';
        const b = off.length && n ? ` Left out: ${listEn(off.map((k) => this.names[k]))}.` : '';
        return `${a}${b} The statement is generated from the bookings, expenses and incidents recorded in the month; the amounts come from the bookings and from the commission rate agreed with the owner, which is a setting. The drawing shows no amount: these are placeholders. Constructed example: property, nights and number of receipts invented.`;
      } },
  },
  ar: {
    calendrier: { label: 'الحالة', options: ['الليالي نفسها، طلبان', 'استيراد متأخّر', 'مغادرة ووصول في اليوم نفسه'],
      say: {
        double: `الليالي نفسها، طلبان. في ${iso('10:02')}، تحجز عائلة بالهاتف الليالي ${iso(11)} إلى ${iso(13)} في الفيلا ${iso('B')}: يحجز البرنامج هذه الليالي مؤقتاً أثناء الإدخال، ثم يؤكّد الحجز ${iso('R-21')}. وفي ${iso('10:03')}، يريد المسيّر قبول طلب وصله على منصّة لليالي ${iso(12)} إلى ${iso(14)}: فيرفض القفل، لأن الليلتين ${iso(12)} و${iso(13)} محجوزتان. الليلة لا توجد إلا مرة واحدة في التقويم، أيّاً كانت القناة التي طُلبت منها. ويُنشأ تنظيف اليوم ${iso(14)} مع ${iso('R-21')}. مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة.`,
        import: `استيراد متأخّر. في ${iso('10:05')}، يحجز ضيوف الليالي ${iso(4)} إلى ${iso(6)} على منصّة. ولا يعلم البرنامج بذلك إلا حين يعيد قراءة رابط ${iso('iCal')} لهذه المنصّة، هنا في ${iso('10:40')}. وبين الوقتين، في ${iso('10:20')}، وجد طلب مباشر لليلتين ${iso(5)} و${iso(6)} التقويمَ متاحاً فأُكّد (${iso('R-22')}). وعند الاستيراد، يُنبَّه المسيّر إلى التداخل، فيسوّيه مع الضيوف. وفي العموم، لا يحمل رابط ${iso('iCal')} إلا التواريخ المشغولة، ومع تأخير؛ أما الربط المباشر فيتوقّف على شروط الشراكة لدى كل منصّة، ويُتحقَّق منها مشروعاً بمشروع. مثال مركّب: الليالي والساعات والتأخير مخترَعة.`,
        rotation: `مغادرة ووصول في اليوم نفسه. يغادر ${iso('R-15')} صباح اليوم ${iso(10)}، ويصل ${iso('R-23')} في اليوم نفسه. يُنشئ البرنامج مهمة التنظيف والبياضات لليوم ${iso(10)} مع نافذتها (المغادرة ${iso('11:00')}، والوصول ${iso('15:00')})، ويسندها إلى فريق، ويرى المسيّر المسكن يصير «جاهزاً»؛ وإن لم يكن جاهزاً في الوقت المحدّد، أُرسل تنبيه. مثال مركّب: الليالي والساعات والرموز مخترَعة.`,
      } },
    rotation: { label: 'المغادرات في اليوم نفسه', format: (v) => iso(`${v} / 8`),
      say: (v, k, mem) => `المغادرات في اليوم نفسه: ${iso(v)}، مع ${iso(3)} فرق تنظيف، وساعتين لكل مسكن، والمغادرة في ${iso('11:00')} والوصول في ${iso('15:00')}. المساكن الجاهزة في الوقت: ${iso(k.ready)}؛ والمتأخرة: ${iso(k.late)}${k.late ? ` (تجهز نحو ${iso('17:00')})` : ''}. ${mem} يُجري البرنامج هذا الحساب منذ العشية، انطلاقاً من الحجوزات: فيستطيع المسيّر إضافة فريق، أو إعلام الضيوف المعنيين مسبقاً بوصول أكثر تأخّراً. مثال مركّب: عدد الفرق ومدة التنظيف والمواقيت مخترَعة؛ وليست معايير ولا أزمنة مرجعية.` },
    releve: { label: 'أبواب الكشف', options: ['الليالي', 'القنوات', 'العمولة', 'المصاريف', 'الأعطال', 'الشهر القادم'],
      names: { nuits: 'الليالي المحجوزة', canaux: 'الحجوزات حسب القناة', commission: 'سطر العمولة', depenses: 'المصاريف مع وصولاتها', incidents: 'الأعطال', avenir: 'تقويم الشهر القادم' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `الأبواب في كشف هذا الشهر: ${iso(n)} من ${iso(6)}، وهي ${listAr(on.map((k) => this.names[k]))}.` : 'لا باب مؤشَّر: لا يبقى في الكشف إلا عنوانه وسطر الرصيد.';
        const b = off.length && n ? ` وغير المدرجة: ${listAr(off.map((k) => this.names[k]))}.` : '';
        return `${a}${b} يُولَّد الكشف من الحجوزات والمصاريف والأعطال المسجَّلة خلال الشهر؛ والمبالغ تأتي من الحجوزات ومن نسبة العمولة المتّفق عليها مع المالك، وهي إعداد. ولا يُظهر الرسم أي مبلغ: إنها مواضع فارغة. مثال مركّب: المسكن والليالي وعدد الوصولات مخترَعة.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Location saisonnière · Algérie · 2027', title: ['Logiciel location saisonnière :', 'une nuit se vend une fois'], titleSize: 56, subtitle: ['Un calendrier par logement, le ménage, les clés,', 'le livret d’accueil et le relevé du propriétaire'], direct: 'Direct', platform: 'Plateforme', ok: '1re demande : confirmée', refused: '2e demande : refusée', card: 'Villa B · 15:00', tasks: ['Ménage, linge', 'Clés, code', 'Lien envoyé'], ready: 'Prête à 14:20', phone: 'Bienvenue', items: ['Wi-Fi', 'Règles', 'Numéros'] },
    parcours: {
      title: 'De la demande au relevé du propriétaire', ts: 44,
      alt: 'En haut, sept étapes sur un parcours en lacet, reliées par un trait en pointillés qui avance : demande, réservation, préparation, arrivée, séjour, départ et relevé, puis un trait qui revient au début (« et le cycle reprend »). Chaque étape s’allume à son tour, et en dessous apparaît ce que la fiche de la réservation contient à ce moment. Demande : villa B, nuits 10 à 12, 4 personnes, calendrier vérifié, nuits tenues pendant la réponse. Réservation R-21, canal direct : voyageur, montant convenu, reçu et reste dû, caution à recevoir ; les nuits sont fermées dans le calendrier. Préparation : ménage et linge assignés à une équipe, boîte à code, lien envoyé au voyageur, statut « prêt » avant 15:00. Arrivée à 15:00 : accueil, état des lieux avec photos et signature, caution reçue, reste dû réglé ou noté. Séjour : livret d’accueil, messages, incident avec photo, prolongation vérifiée sur le calendrier. Départ à 11:00 : état des lieux de sortie comparé à l’entrée, caution rendue ou retenue avec motif, ménage pour l’arrivée suivante. Relevé du propriétaire en fin de mois : nuits comptées, taux de commission convenu en réglage, dépenses avec justificatifs, PDF dans l’espace du propriétaire. Exemple construit : logement, nuits, heures et codes inventés ; aucun montant.',
      header: 'Sept étapes, une réservation · exemple construit',
      lead: 'Chaque étape s’allume à son tour ; la fiche de la réservation se remplit.',
      loop: 'Et le cycle reprend',
      stages: ['Demande', 'Réservation', 'Préparation', 'Arrivée', 'Séjour', 'Départ', 'Relevé'],
      cards: [
        { title: 'Demande · par téléphone, nuits 10 à 12', rows: [['Logement', 'Villa B'], ['Dates', 'nuits 10, 11 et 12'], ['Personnes', '4'], ['Calendrier', 'vérifié : les trois nuits sont libres']], badge: 'Les nuits sont tenues pendant la réponse' },
        { title: 'Réservation R-21 · canal : direct', rows: [['Voyageur', 'nom, téléphone, langue'], ['Montant convenu', 'un champ, saisi une fois'], ['Reçu · reste dû', 'deux champs, à jour à chaque paiement'], ['Caution', 'statut : à recevoir à l’arrivée']], badge: 'Les nuits 10 à 12 sont fermées dans le calendrier' },
        { title: 'Préparation · la veille et le jour J', rows: [['Ménage et linge', 'tâche créée, assignée à une équipe'], ['Clés', 'boîte à code : code du séjour'], ['Instructions', 'lien envoyé au voyageur'], ['Statut du logement', 'en préparation, puis « prêt »']], badge: 'Le gérant voit « prêt » avant 15:00' },
        { title: 'Arrivée · jour J, 15:00', rows: [['Accueil', 'agent sur place ou boîte à clés'], ['État des lieux', 'photos pièce par pièce, signature'], ['Caution', 'reçue, moyen de paiement noté'], ['Reste dû', 'réglé, ou noté comme dû']], badge: 'État des lieux d’entrée signé sur l’écran' },
        { title: 'Séjour · nuits 10 à 12', rows: [['Livret d’accueil', 'Wi-Fi, règles, appareils, numéros'], ['Messages', 'dans le fil de la réservation'], ['Incident', 'photo, personne assignée, clôture'], ['Prolongation', 'vérifiée sur le calendrier']], badge: 'Une question à minuit trouve sa réponse' },
        { title: 'Départ · jour J+3, 11:00', rows: [['État des lieux', 'photos comparées à celles d’entrée'], ['Caution', 'rendue, ou retenue avec motif'], ['Ménage', 'tâche générée pour l’arrivée suivante'], ['Avis', 'demandé par message, si vous le voulez']], badge: 'Le séjour se ferme en un écran' },
        { title: 'Relevé du propriétaire · fin du mois', rows: [['Nuits réservées', 'comptées depuis le calendrier'], ['Commission', 'taux convenu, en réglage'], ['Dépenses', 'avec leurs justificatifs'], ['Document', 'PDF dans l’espace du propriétaire']], badge: 'Généré depuis les réservations, pas recopié' },
      ],
      line1: 'Une réservation est une fiche qui se remplit, étape par étape.', note: 'Exemple construit : nuits, heures et codes inventés ; aucun montant.',
    },
    calendrier: {
      title: 'Un calendrier par logement', ts: 44,
      alt: 'Le calendrier de quatorze nuits de la villa B, en quatre lignes : le calendrier du logement, les demandes directes, le côté plateforme, et le ménage. Deux réservations y sont déjà : R-12 (nuits 1 à 3) et R-15 (nuits 7 à 9), avec un ménage après chaque départ, aux jours 4 et 10. Trois situations au choix. Mêmes nuits, deux demandes : à 10:02, une demande directe pour les nuits 11 à 13 est tenue puis confirmée (R-21) ; à 10:03, une demande reçue sur une plateforme pour les nuits 12 à 14 est refusée par le verrou, marquée d’un cadenas. Import en retard : une réservation prise sur une plateforme à 10:05 pour les nuits 4 à 6 n’arrive dans le logiciel qu’à 10:40, par le lien iCal ; entre-temps, à 10:20, une demande directe pour les nuits 5 et 6 a été confirmée (R-22) ; le chevauchement des nuits 5 et 6 clignote et est signalé au gérant. Départ et arrivée le même jour : R-15 part le matin du jour 10 et R-23 arrive le même jour ; un trait doré marque le jour 10, et le ménage de ce jour, entre 11:00 et 15:00, est encadré. En bas, ce que fait le logiciel dans chaque cas. Exemple construit : logement, nuits, heures et codes inventés.',
      header: 'Choisissez une situation · villa B · exemple construit',
      lead: ['Deux demandes pour les mêmes nuits, à une minute d’écart.', 'Une réservation prise sur une plateforme, importée en retard.', 'Un départ et une arrivée le même jour.'],
      nights: 'Nuits',
      lanes: { cal: 'Calendrier', direct: 'Direct', plat: 'Plateforme', menage: 'Ménage' },
      legend: 'R-12, R-15… : réservations · coche : ménage après un départ',
      doTitle: 'Ce que fait le logiciel',
      steps: {
        double: [['10:02', 'Direct, nuits 11 à 13 : tenues, puis R-21 confirmée'], ['10:03', 'Plateforme, nuits 12 à 14 : refusée par le verrou'], ['règle', 'Une nuit n’existe qu’une fois, quel que soit le canal']],
        import: [['10:05', 'Réservée sur une plateforme : le logiciel ne le sait pas'], ['10:20', 'Demande directe, nuits 5 et 6 : le calendrier paraît libre'], ['10:40', 'Import du lien iCal : chevauchement signalé au gérant']],
        rotation: [['11:00', 'Départ de R-15 : état des lieux de sortie'], ['11:05', 'Ménage et linge créés, assignés à une équipe'], ['15:00', 'Arrivée de R-23 : le logement doit être « prêt »']],
      },
      line1: 'Une nuit existe une fois ; chaque canal passe par le verrou.', note: 'Exemple construit : logement, nuits, heures et codes inventés.',
    },
    rotation: {
      title: 'Le jour des rotations', ts: 44,
      alt: 'En haut, une grille horaire de 11:00 à 17:00 avec trois équipes de ménage, une par ligne ; chaque logement qui se libère le jour même devient un bloc de deux heures, posé dans l’ordre sur les équipes. Un trait doré marque les arrivées à 15:00 : les blocs finis avant sont verts, ceux qui finissent après sont rouges. Au milieu, huit tuiles de logements, L1 à L8 : prêt à 13:00, prêt à 15:00, en retard à 17:00, ou un tiret quand le logement n’a pas de départ ce jour-là. En bas, trois compteurs (départs, prêts à 15:00, en retard) et la phrase que lit le gérant. Avec 7 départs : 6 logements prêts à temps, 1 en retard, vu dès la veille. Exemple construit : trois équipes, deux heures par logement, départs à 11:00 et arrivées à 15:00 inventés ; ni des normes ni des temps de référence.',
      header: 'Faites varier les départs du jour · exemple construit',
      lead: (v) => `${v} départ${pl(v, '', 's')} le même jour · 3 équipes · arrivées à 15:00`,
      gridTitle: 'Jour J · 3 équipes de ménage · 2 heures par logement',
      team: (k) => `Équipe ${k}`,
      job: (n, late) => `L${n} · ${late ? 'en retard' : 'prêt'}`,
      arrivals: 'Arrivées : 15:00',
      tilesTitle: 'Les logements du jour : prêts avant l’arrivée ?',
      ready: 'prêt', late: 'retard',
      kinds: ['départs', 'prêts à 15:00', 'en retard'],
      mem: memFr,
      line1: 'Le logiciel compte la charge du ménage dès la veille.', note: 'Exemple construit : équipes, durée du ménage et horaires inventés.',
    },
    arrivee: {
      title: 'Le lien du voyageur', ts: 44,
      alt: 'Au centre, le téléphone du voyageur, ouvert sur un lien reçu par message, sans application à installer. Quatre écrans se suivent. Votre arrivée : adresse et carte, arrivée à 15:00, code de la boîte à clés reçu à 12:00, place de parking. Livret d’accueil : quatre tuiles (Wi-Fi, règles, appareils, numéros), écrit par le gérant une fois pour chaque logement. État des lieux : six photos prises qui se cochent une à une, une signature tracée sur l’écran, « signé à 15:20 », et un bouton pour valider. Messages : à 00:10, le voyageur demande le code Wi-Fi ; la réponse, tirée du livret, arrive aussitôt. À gauche, les quatre étapes du voyageur s’allument tour à tour ; à droite, le journal du gérant se remplit : lien envoyé et ouvert la veille, arrivée notée à 15:05, état des lieux signé avec six photos à 15:20, question Wi-Fi et réponse à 00:12. Exemple construit : logement, heures et textes inventés.',
      header: 'Un lien, pas d’application à installer · exemple construit',
      lead: 'Quatre écrans tour à tour ; le gérant voit chaque étape dans son journal.',
      guestTitle: 'Le voyageur',
      steps: ['Les instructions d’arrivée', 'Le livret d’accueil', 'L’état des lieux d’entrée', 'Un message à minuit'],
      instr: { title: 'Votre arrivée', rows: ['Adresse et carte', 'Arrivée : 15:00', 'Code reçu à 12:00', 'Parking : place 4'] },
      book: { title: 'Livret d’accueil', tiles: ['Wi-Fi', 'Règles', 'Appareils', 'Numéros'], note: 'Écrit par le gérant, une fois, pour chaque logement.' },
      inv: { title: 'État des lieux', photos: '6 photos prises', signed: 'Signé à 15:20', send: 'Valider' },
      msg: { title: 'Messages', ask: 'Code Wi-Fi ?', answer: 'Le code est dans le livret, page Wi-Fi.', tag: 'depuis le livret', thanks: 'Merci !' },
      mgrTitle: 'Le gérant voit',
      log: [['J-1 18:00', 'Lien envoyé, ouvert par le voyageur'], ['J 15:05', 'Arrivée notée par l’agent'], ['J 15:20', 'État des lieux signé, 6 photos'], ['00:12', 'Question Wi-Fi : réponse envoyée']],
      line1: 'Le voyageur n’installe rien ; le gérant voit tout dans le journal.', note: 'Exemple construit : logement, heures et textes inventés.',
    },
    releve: {
      title: 'Le relevé du propriétaire', ts: 44,
      alt: 'À gauche, les six rubriques que le propriétaire peut recevoir, chacune cochée ou non : nuits réservées, réservations par canal, commission, dépenses, incidents, mois prochain ; en dessous, le nombre de rubriques incluses sur six. À droite, l’aperçu du relevé en PDF pour la villa B : nuits réservées (18 sur 30, en cases), réservations par canal (3 en direct, 4 par plateformes, en barre), commission au taux convenu en réglage, dépenses avec trois justificatifs joints, un incident clos (fuite réparée, photo jointe), et le mois prochain avec 9 nuits déjà réservées. Une rubrique décochée devient un cadre en pointillés « rubrique masquée ». En bas, la ligne « Solde du mois : — » et la mention « Généré depuis les réservations du mois ». Aucun montant n’apparaît : seulement des barres et des tirets. Au départ, quatre rubriques sur six sont cochées. Exemple construit : logement, nuits et justificatifs inventés.',
      header: 'Cochez les rubriques · aucun montant affiché · exemple construit',
      lead: 'Généré depuis les réservations ; vous choisissez ses rubriques.',
      leftTitle: 'Ce que reçoit le propriétaire',
      items: ['Nuits réservées', 'Par canal', 'Commission', 'Dépenses', 'Incidents', 'Mois prochain'],
      countLabel: 'rubriques incluses',
      docTitle: 'Relevé · villa B', docSub: 'mois : exemple construit',
      hidden: 'rubrique masquée',
      sec: { nuits: 'Nuits réservées : 18 sur 30', canaux: 'Canaux : 3 en direct, 4 par plateformes', commission: 'Commission : taux convenu, en réglage', depenses: 'Dépenses : 3 justificatifs joints', incidents: 'Incidents : 1, clos', avenir: 'Mois prochain : 9 nuits déjà réservées' },
      incNote: 'fuite réparée · photo jointe',
      balance: 'Solde du mois : —', gen: 'Généré depuis les réservations du mois',
      line1: 'Le propriétaire lit son relevé ; personne ne le recopie.', note: 'Exemple construit : nuits et justificatifs inventés ; aucun montant.',
    },
  },
  en: {
    cover: { eyebrow: 'Holiday rentals · Algeria · 2027', title: ['Holiday rental software:', 'a night is sold once'], titleSize: 56, subtitle: ['One calendar per property, cleaning, keys,', 'the welcome booklet and the owner’s statement'], direct: 'Direct', platform: 'Platform', ok: '1st request: confirmed', refused: '2nd request: refused', card: 'Villa B · 15:00', tasks: ['Cleaning, linen', 'Keys, code', 'Link sent'], ready: 'Ready at 14:20', phone: 'Welcome', items: ['Wi-Fi', 'Rules', 'Contacts'] },
    parcours: {
      title: 'From enquiry to the owner’s statement', ts: 44,
      alt: 'At the top, seven steps on a winding track, linked by a moving dotted line: enquiry, booking, preparation, arrival, stay, departure and statement, then a line back to the start (“and the cycle starts again”). Each step lights up in turn, and below appears what the booking record holds at that moment. Enquiry: villa B, nights 10 to 12, 4 people, calendar checked, nights held during the reply. Booking R-21, direct channel: guest, agreed amount, received and still due, deposit to receive; the nights are closed in the calendar. Preparation: cleaning and linen assigned to a team, key box with a code, link sent to the guest, “ready” status before 15:00. Arrival at 15:00: welcome, inventory with photos and signature, deposit received, balance paid or recorded. Stay: welcome booklet, messages, incident with a photo, extension checked against the calendar. Departure at 11:00: check-out inventory compared with check-in, deposit returned or withheld with a reason, cleaning for the next arrival. Owner’s statement at the end of the month: nights counted, agreed commission rate as a setting, expenses with receipts, PDF in the owner’s space. Constructed example: property, nights, times and codes invented; no amounts.',
      header: 'Seven steps, one booking · constructed example',
      lead: 'Each step lights up in turn; the booking record fills up.',
      loop: 'And the cycle starts again',
      stages: ['Enquiry', 'Booking', 'Preparation', 'Arrival', 'Stay', 'Departure', 'Statement'],
      cards: [
        { title: 'Enquiry · by phone, nights 10 to 12', rows: [['Property', 'Villa B'], ['Dates', 'nights 10, 11 and 12'], ['Guests', '4'], ['Calendar', 'checked: all three nights are free']], badge: 'The nights are held during the reply' },
        { title: 'Booking R-21 · channel: direct', rows: [['Guest', 'name, phone, language'], ['Agreed amount', 'one field, entered once'], ['Received · due', 'two fields, updated at each payment'], ['Deposit', 'status: to receive on arrival']], badge: 'Nights 10 to 12 are closed in the calendar' },
        { title: 'Preparation · the day before and day D', rows: [['Cleaning and linen', 'task created, assigned to a team'], ['Keys', 'key box: code for this stay'], ['Instructions', 'link sent to the guest'], ['Property status', 'in preparation, then “ready”']], badge: 'The manager sees “ready” before 15:00' },
        { title: 'Arrival · day D, 15:00', rows: [['Welcome', 'agent on site or key box'], ['Inventory', 'photos room by room, signature'], ['Deposit', 'received, payment method recorded'], ['Balance', 'paid, or recorded as due']], badge: 'Check-in inventory signed on the screen' },
        { title: 'Stay · nights 10 to 12', rows: [['Welcome booklet', 'Wi-Fi, rules, appliances, numbers'], ['Messages', 'in the booking’s own thread'], ['Incident', 'photo, person assigned, closed'], ['Extension', 'checked against the calendar']], badge: 'A question at midnight finds its answer' },
        { title: 'Departure · day D+3, 11:00', rows: [['Inventory', 'photos compared with check-in'], ['Deposit', 'returned, or withheld with a reason'], ['Cleaning', 'task generated for the next arrival'], ['Review', 'asked for by message, if you wish']], badge: 'The stay is closed on one screen' },
        { title: 'Owner’s statement · end of the month', rows: [['Nights booked', 'counted from the calendar'], ['Commission', 'agreed rate, as a setting'], ['Expenses', 'with their receipts'], ['Document', 'PDF in the owner’s space']], badge: 'Generated from the bookings, not copied out' },
      ],
      line1: 'A booking is a record that fills up, step by step.', note: 'Constructed example: nights, times and codes invented; no amounts.',
    },
    calendrier: {
      title: 'One calendar per property', ts: 44,
      alt: 'The fourteen-night calendar of villa B, in four lanes: the property’s calendar, direct requests, the platform side, and cleaning. Two bookings are already there: R-12 (nights 1 to 3) and R-15 (nights 7 to 9), with a cleaning after each departure, on days 4 and 10. Three situations to choose from. Same nights, two requests: at 10:02, a direct request for nights 11 to 13 is held then confirmed (R-21); at 10:03, a request received on a platform for nights 12 to 14 is refused by the lock, marked with a padlock. Late import: a booking made on a platform at 10:05 for nights 4 to 6 only reaches the software at 10:40, through the iCal link; in the meantime, at 10:20, a direct request for nights 5 and 6 was confirmed (R-22); the overlap on nights 5 and 6 blinks and is flagged to the manager. Departure and arrival on one day: R-15 leaves on the morning of day 10 and R-23 arrives the same day; a gold line marks day 10, and that day’s cleaning, between 11:00 and 15:00, is framed. At the bottom, what the software does in each case. Constructed example: property, nights, times and codes invented.',
      header: 'Choose a situation · villa B · constructed example',
      lead: ['Two requests for the same nights, one minute apart.', 'A booking made on a platform, imported late.', 'A departure and an arrival on the same day.'],
      nights: 'Nights',
      lanes: { cal: 'Calendar', direct: 'Direct', plat: 'Platform', menage: 'Cleaning' },
      legend: 'R-12, R-15…: bookings · tick: cleaning after a departure',
      doTitle: 'What the software does',
      steps: {
        double: [['10:02', 'Direct, nights 11 to 13: held, then R-21 confirmed'], ['10:03', 'Platform, nights 12 to 14: refused by the lock'], ['rule', 'A night exists only once, whatever the channel']],
        import: [['10:05', 'Booked on a platform: the software does not know yet'], ['10:20', 'Direct request, nights 5 and 6: the calendar looks free'], ['10:40', 'iCal link imported: overlap flagged to the manager']],
        rotation: [['11:00', 'R-15 leaves: check-out inventory'], ['11:05', 'Cleaning and linen created, assigned to a team'], ['15:00', 'R-23 arrives: the property must be “ready”']],
      },
      line1: 'A night exists once; every channel goes through the lock.', note: 'Constructed example: property, nights, times and codes invented.',
    },
    rotation: {
      title: 'The day of turnovers', ts: 44,
      alt: 'At the top, a time grid from 11:00 to 17:00 with three cleaning teams, one per row; each property freed that day becomes a two-hour block, placed in order across the teams. A gold line marks arrivals at 15:00: blocks finished before it are green, those that finish after it are red. In the middle, eight property tiles, L1 to L8: ready at 13:00, ready at 15:00, late at 17:00, or a dash when the property has no departure that day. At the bottom, three counters (departures, ready at 15:00, late) and the sentence the manager reads. With 7 departures: 6 properties ready on time, 1 late, seen the day before. Constructed example: three teams, two hours per property, departures at 11:00 and arrivals at 15:00 invented; neither norms nor reference times.',
      header: 'Change the day’s departures · constructed example',
      lead: (v) => `${v} departure${plE(v)} on the same day · 3 teams · arrivals at 15:00`,
      gridTitle: 'Day D · 3 cleaning teams · 2 hours per property',
      team: (k) => `Team ${k}`,
      job: (n, late) => `L${n} · ${late ? 'late' : 'ready'}`,
      arrivals: 'Arrivals: 15:00',
      tilesTitle: 'The day’s properties: ready before arrival?',
      ready: 'ready', late: 'late',
      kinds: ['departures', 'ready at 15:00', 'late'],
      mem: memEn,
      line1: 'The software counts the cleaning load the day before.', note: 'Constructed example: teams, cleaning time and hours invented.',
    },
    arrivee: {
      title: 'The guest’s link', ts: 44,
      alt: 'In the centre, the guest’s phone, open on a link received by message, with no app to install. Four screens follow each other. Your arrival: address and map, arrival at 15:00, key box code received at 12:00, parking space. Welcome booklet: four tiles (Wi-Fi, rules, devices, contacts), written by the manager once for each property. Inventory: six photos taken, ticked one by one, a signature drawn on the screen, “signed at 15:20”, and a button to confirm. Messages: at 00:10, the guest asks for the Wi-Fi code; the answer, taken from the booklet, arrives at once. On the left, the guest’s four steps light up in turn; on the right, the manager’s log fills up: link sent and opened the day before, arrival recorded at 15:05, inventory signed with six photos at 15:20, Wi-Fi question and answer at 00:12. Constructed example: property, times and texts invented.',
      header: 'A link, no app to install · constructed example',
      lead: 'Four screens in turn; the manager sees every step in the log.',
      guestTitle: 'The guest',
      steps: ['Arrival instructions', 'The welcome booklet', 'The check-in inventory', 'A message at midnight'],
      instr: { title: 'Your arrival', rows: ['Address and map', 'Arrival: 15:00', 'Code at 12:00', 'Parking: space 4'] },
      book: { title: 'Welcome booklet', tiles: ['Wi-Fi', 'Rules', 'Devices', 'Contacts'], note: 'Written by the manager, once, for each property.' },
      inv: { title: 'Inventory', photos: '6 photos taken', signed: 'Signed at 15:20', send: 'Confirm' },
      msg: { title: 'Messages', ask: 'Wi-Fi code?', answer: 'The code is in the booklet, Wi-Fi page.', tag: 'from the booklet', thanks: 'Thanks!' },
      mgrTitle: 'The manager sees',
      log: [['D-1 18:00', 'Link sent, opened by the guest'], ['D 15:05', 'Arrival recorded by the agent'], ['D 15:20', 'Inventory signed, 6 photos'], ['00:12', 'Wi-Fi question: answer sent']],
      line1: 'The guest installs nothing; the manager sees it all in the log.', note: 'Constructed example: property, times and texts invented.',
    },
    releve: {
      title: 'The owner’s statement', ts: 44,
      alt: 'On the left, the six sections the owner can receive, each ticked or not: nights booked, bookings by channel, commission, expenses, incidents, next month; below, the number of sections included out of six. On the right, the preview of the PDF statement for villa B: nights booked (18 of 30, in boxes), bookings by channel (3 direct, 4 through platforms, as a bar), commission at the agreed rate as a setting, expenses with three receipts attached, one incident closed (leak repaired, photo attached), and next month with 9 nights already booked. A section that is unticked becomes a dotted frame, “section hidden”. At the bottom, the line “Balance for the month: —” and the note “Generated from the month’s bookings”. No amount appears: only bars and dashes. At the start, four sections out of six are ticked. Constructed example: property, nights and receipts invented.',
      header: 'Tick the sections · no amount shown · constructed example',
      lead: 'Generated from the bookings; you choose its sections.',
      leftTitle: 'What the owner receives',
      items: ['Nights booked', 'By channel', 'Commission', 'Expenses', 'Incidents', 'Next month'],
      countLabel: 'sections included',
      docTitle: 'Statement · villa B', docSub: 'month: constructed example',
      hidden: 'section hidden',
      sec: { nuits: 'Nights booked: 18 of 30', canaux: 'Channels: 3 direct, 4 through platforms', commission: 'Commission: agreed rate, a setting', depenses: 'Expenses: 3 receipts attached', incidents: 'Incidents: 1, closed', avenir: 'Next month: 9 nights already booked' },
      incNote: 'leak repaired · photo attached',
      balance: 'Balance for the month: —', gen: 'Generated from the month’s bookings',
      line1: 'The owner reads the statement; nobody copies it out.', note: 'Constructed example: nights and receipts invented; no amounts.',
    },
  },
  ar: {
    cover: { eyebrow: `الإيجار الموسمي · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير الإيجار الموسمي:', 'الليلة تُباع مرة واحدة'], titleSize: 52, subtitle: ['تقويم لكل مسكن، والتنظيف، والمفاتيح،', 'ودليل الترحيب، وكشف المالك'], direct: 'مباشر', platform: 'منصّة', ok: 'الطلب الأول: مؤكَّد', refused: 'الطلب الثاني: مرفوض', card: `فيلا ${iso('B')} · ${iso('15:00')}`, tasks: ['تنظيف، بياضات', 'المفاتيح، الرمز', 'أُرسل الرابط'], ready: `جاهزة ${iso('14:20')}`, phone: 'مرحباً', items: [iso('Wi-Fi'), 'القواعد', 'الأرقام'] },
    parcours: {
      title: 'من الطلب إلى كشف المالك', ts: 44,
      alt: `في الأعلى، سبع مراحل على مسار متعرّج، يربطها خط منقَّط يتقدّم: الطلب، والحجز، والتحضير، والوصول، والإقامة، والمغادرة، والكشف، ثم خط يعود إلى البداية («ثم تعود الدورة»). كل مرحلة تضيء بدورها، وتحتها يظهر ما تحويه بطاقة الحجز في تلك اللحظة. الطلب: الفيلا ${iso('B')}، الليالي ${iso(10)} إلى ${iso(12)}، ${iso(4)} أشخاص، والتقويم متحقَّق منه، والليالي محجوزة مؤقتاً أثناء الردّ. الحجز ${iso('R-21')}، القناة المباشرة: الضيف، والمبلغ المتّفق عليه، والمقبوض والباقي، ومبلغ الضمان الذي يُستلم؛ والليالي مغلقة في التقويم. التحضير: التنظيف والبياضات مسندة إلى فريق، وعلبة مفاتيح برمز، ورابط مرسَل إلى الضيف، وحالة «جاهز» قبل ${iso('15:00')}. الوصول في ${iso('15:00')}: الاستقبال، ومعاينة الحالة بالصور والتوقيع، ومبلغ الضمان مستلَم، والباقي مسدَّد أو مسجَّل. الإقامة: دليل الترحيب، والرسائل، وعطل بصورة، وتمديد يُتحقَّق منه في التقويم. المغادرة في ${iso('11:00')}: معاينة الخروج مقارَنة بالدخول، ومبلغ الضمان يُعاد أو يُحتجز مع السبب، والتنظيف للوصول التالي. كشف المالك في نهاية الشهر: الليالي محسوبة، ونسبة العمولة المتّفق عليها إعداد، والمصاريف مع وصولاتها، والوثيقة ${iso('PDF')} في فضاء المالك. مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة؛ ولا مبالغ.`,
      header: 'سبع مراحل، حجز واحد · مثال مركّب',
      lead: 'كل مرحلة تضيء بدورها؛ وبطاقة الحجز تمتلئ.',
      loop: 'ثم تعود الدورة',
      stages: ['الطلب', 'الحجز', 'التحضير', 'الوصول', 'الإقامة', 'المغادرة', 'الكشف'],
      cards: [
        { title: `الطلب · بالهاتف، الليالي ${iso(10)} إلى ${iso(12)}`, rows: [['المسكن', `فيلا ${iso('B')}`], ['التواريخ', `الليالي ${iso(10)} و${iso(11)} و${iso(12)}`], ['عدد الأشخاص', iso('4')], ['التقويم', 'تحقّق: الليالي الثلاث متاحة']], badge: 'الليالي محجوزة مؤقتاً أثناء الردّ' },
        { title: `الحجز ${iso('R-21')} · القناة: مباشر`, rows: [['الضيف', 'الاسم والهاتف واللغة'], ['المبلغ المتّفق عليه', 'حقل يُدخَل مرة واحدة'], ['المقبوض · الباقي', 'حقلان يُحدَّثان مع كل دفعة'], ['مبلغ الضمان', 'الحالة: يُستلم عند الوصول']], badge: `الليالي ${iso(10)} إلى ${iso(12)} مغلقة في التقويم` },
        { title: 'التحضير · العشية ويوم الوصول', rows: [['التنظيف والبياضات', 'مهمة مُنشأة ومسندة إلى فريق'], ['المفاتيح', 'علبة برمز: رمز هذه الإقامة'], ['التعليمات', 'رابط مرسَل إلى الضيف'], ['حالة المسكن', 'قيد التحضير، ثم «جاهز»']], badge: `المسيّر يرى «جاهز» قبل ${iso('15:00')}` },
        { title: `الوصول · يوم الوصول، ${iso('15:00')}`, rows: [['الاستقبال', 'عون في المكان أو علبة مفاتيح'], ['معاينة الحالة', 'صور غرفة بغرفة، وتوقيع'], ['مبلغ الضمان', 'مستلَم، ووسيلة الدفع مسجَّلة'], ['الباقي', 'مسدَّد، أو مسجَّل كمستحَق']], badge: 'معاينة الدخول موقَّعة على الشاشة' },
        { title: `الإقامة · الليالي ${iso(10)} إلى ${iso(12)}`, rows: [['دليل الترحيب', `${iso('Wi-Fi')}، القواعد، الأجهزة، الأرقام`], ['الرسائل', 'في سلسلة الحجز نفسه'], ['عطل', 'صورة، وشخص مكلَّف، وإغلاق'], ['التمديد', 'يُتحقَّق منه في التقويم']], badge: 'سؤال في منتصف الليل يجد جوابه' },
        { title: `المغادرة · اليوم الثالث، ${iso('11:00')}`, rows: [['معاينة الخروج', 'صور تُقارَن بصور الدخول'], ['مبلغ الضمان', 'يُعاد، أو يُحتجز مع السبب'], ['التنظيف', 'مهمة تُنشأ للوصول التالي'], ['الرأي', 'يُطلب برسالة، إن أردتم']], badge: 'الإقامة تُغلق في شاشة واحدة' },
        { title: 'كشف المالك · نهاية الشهر', rows: [['الليالي المحجوزة', 'تُحسب من التقويم'], ['العمولة', 'النسبة المتّفق عليها، إعداد'], ['المصاريف', 'مع وصولاتها'], ['الوثيقة', `${iso('PDF')} في فضاء المالك`]], badge: 'يُولَّد من الحجوزات، ولا يُنسخ باليد' },
      ],
      line1: 'الحجز بطاقة تمتلئ مرحلة بعد مرحلة.', note: 'مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة؛ ولا مبالغ.',
    },
    calendrier: {
      title: 'تقويم واحد لكل مسكن', ts: 44,
      alt: `تقويم أربع عشرة ليلة للفيلا ${iso('B')}، في أربعة أسطر: تقويم المسكن، والطلبات المباشرة، وجهة المنصّة، والتنظيف. فيه حجزان أصلاً: ${iso('R-12')} (الليالي ${iso(1)} إلى ${iso(3)}) و${iso('R-15')} (الليالي ${iso(7)} إلى ${iso(9)})، مع تنظيف بعد كل مغادرة، في اليومين ${iso(4)} و${iso(10)}. ثلاث حالات للاختيار. الليالي نفسها، طلبان: في ${iso('10:02')}، يُحجز طلب مباشر لليالي ${iso(11)} إلى ${iso(13)} مؤقتاً ثم يُؤكَّد (${iso('R-21')})؛ وفي ${iso('10:03')}، يرفض القفل طلباً وصل على منصّة لليالي ${iso(12)} إلى ${iso(14)}، ويُعلَّم بقفل. استيراد متأخّر: حجز تمّ على منصّة في ${iso('10:05')} لليالي ${iso(4)} إلى ${iso(6)} لا يصل إلى البرنامج إلا في ${iso('10:40')}، عبر رابط ${iso('iCal')}؛ وفي الأثناء، في ${iso('10:20')}، أُكّد طلب مباشر لليلتين ${iso(5)} و${iso(6)} (${iso('R-22')})؛ فيومض التداخل على الليلتين ${iso(5)} و${iso(6)} ويُنبَّه المسيّر. مغادرة ووصول في اليوم نفسه: يغادر ${iso('R-15')} صباح اليوم ${iso(10)} ويصل ${iso('R-23')} في اليوم نفسه؛ وخط ذهبي يحدّد اليوم ${iso(10)}، وتنظيف ذلك اليوم، بين ${iso('11:00')} و${iso('15:00')}، مؤطَّر. وفي الأسفل، ما يفعله البرنامج في كل حالة. مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة.`,
      header: `اختاروا حالة · الفيلا ${iso('B')} · مثال مركّب`,
      lead: ['طلبان لليالي نفسها، بفارق دقيقة.', 'حجز تمّ على منصّة، واستُورد متأخّراً.', 'مغادرة ووصول في اليوم نفسه.'],
      nights: 'الليالي',
      lanes: { cal: 'التقويم', direct: 'مباشر', plat: 'المنصّة', menage: 'التنظيف' },
      legend: `${iso('R-12')}، ${iso('R-15')}…: حجوزات · العلامة: تنظيف بعد مغادرة`,
      doTitle: 'ما يفعله البرنامج',
      steps: {
        double: [['10:02', `مباشر، الليالي ${iso(11)} إلى ${iso(13)}: محجوزة مؤقتاً، ثم أُكّد ${iso('R-21')}`], ['10:03', `منصّة، الليالي ${iso(12)} إلى ${iso(14)}: رفضها القفل`], ['قاعدة', 'الليلة لا توجد إلا مرة واحدة، أيّاً كانت القناة']],
        import: [['10:05', 'حُجزت على منصّة: البرنامج لا يعلم بعد'], ['10:20', `طلب مباشر، الليلتان ${iso(5)} و${iso(6)}: التقويم يبدو متاحاً`], ['10:40', `استيراد رابط ${iso('iCal')}: تنبيه المسيّر إلى التداخل`]],
        rotation: [['11:00', `مغادرة ${iso('R-15')}: معاينة الخروج`], ['11:05', 'التنظيف والبياضات أُنشئا وأُسندا إلى فريق'], ['15:00', `وصول ${iso('R-23')}: يجب أن يكون المسكن «جاهزاً»`]],
      },
      line1: 'الليلة توجد مرة واحدة؛ وكل قناة تمرّ بالقفل.', note: 'مثال مركّب: المسكن والليالي والساعات والرموز مخترَعة.',
    },
    rotation: {
      title: 'يوم تبديل الضيوف', ts: 44,
      alt: `في الأعلى، شبكة زمنية من ${iso('11:00')} إلى ${iso('17:00')} مع ثلاث فرق تنظيف، فريق في كل سطر؛ وكل مسكن يُخلى في ذلك اليوم يصير كتلة من ساعتين، توضع بالترتيب على الفرق. خط ذهبي يحدّد الوصول في ${iso('15:00')}: الكتل المنتهية قبله خضراء، والتي تنتهي بعده حمراء. وفي الوسط، ثماني بطاقات للمساكن، من ${iso('L1')} إلى ${iso('L8')}: جاهز في ${iso('13:00')}، أو جاهز في ${iso('15:00')}، أو متأخر إلى ${iso('17:00')}، أو شرطة حين لا مغادرة في المسكن ذلك اليوم. وفي الأسفل، ثلاثة عدّادات (المغادرات، والجاهزة في ${iso('15:00')}، والمتأخرة) والجملة التي يقرؤها المسيّر. مع ${iso(7)} مغادرات: ${iso(6)} مساكن جاهزة في الوقت، ومسكن واحد متأخر، يُرى منذ العشية. مثال مركّب: ثلاث فرق، وساعتان لكل مسكن، والمغادرة في ${iso('11:00')} والوصول في ${iso('15:00')} مخترَعة؛ وليست معايير ولا أزمنة مرجعية.`,
      header: 'غيّروا عدد مغادرات اليوم · مثال مركّب',
      lead: (v) => `المغادرات في اليوم نفسه: ${iso(v)} · ${iso(3)} فرق · الوصول في ${iso('15:00')}`,
      gridTitle: `اليوم نفسه · ${iso(3)} فرق تنظيف · ساعتان لكل مسكن`,
      team: (k) => `الفريق ${iso(k)}`,
      job: (n, late) => `${iso(`L${n}`)} · ${late ? 'متأخر' : 'جاهز'}`,
      arrivals: `الوصول: ${iso('15:00')}`,
      tilesTitle: 'مساكن اليوم: هل هي جاهزة قبل الوصول؟',
      ready: 'جاهز', late: 'متأخر',
      kinds: ['المغادرات', `جاهزة في ${iso('15:00')}`, 'متأخرة'],
      mem: memAr,
      line1: 'يحسب البرنامج حِمل التنظيف منذ العشية.', note: 'مثال مركّب: الفرق ومدة التنظيف والمواقيت مخترَعة.',
    },
    arrivee: {
      title: 'رابط الضيف', ts: 44,
      alt: `في الوسط، هاتف الضيف، مفتوح على رابط وصله في رسالة، دون تطبيق يُثبَّت. تتتابع أربع شاشات. وصولكم: العنوان والخريطة، والوصول في ${iso('15:00')}، ورمز علبة المفاتيح يصل في ${iso('12:00')}، ومكان الركن. دليل الترحيب: أربع بطاقات (${iso('Wi-Fi')}، والقواعد، والأجهزة، والأرقام)، يكتبه المسيّر مرة واحدة لكل مسكن. معاينة الحالة: ست صور تُلتقط وتُؤشَّر واحدة بعد الأخرى، وتوقيع يُرسم على الشاشة، و«وُقّع في ${iso('15:20')}»، وزرّ للتأكيد. الرسائل: في ${iso('00:10')}، يسأل الضيف عن رمز ${iso('Wi-Fi')}؛ فيصل الجواب المأخوذ من الدليل في الحال. على اليمين، تضيء خطوات الضيف الأربع بالتناوب؛ وعلى اليسار، يمتلئ سجلّ المسيّر: رابط أُرسل وفُتح في العشية، ووصول سُجّل في ${iso('15:05')}، ومعاينة وُقّعت مع ست صور في ${iso('15:20')}، وسؤال ${iso('Wi-Fi')} وجوابه في ${iso('00:12')}. مثال مركّب: المسكن والساعات والنصوص مخترَعة.`,
      header: 'رابط، لا تطبيق يُثبَّت · مثال مركّب',
      lead: 'أربع شاشات بالتناوب؛ والمسيّر يرى كل خطوة في سجلّه.',
      guestTitle: 'الضيف',
      steps: ['تعليمات الوصول', 'دليل الترحيب', 'معاينة الحالة عند الدخول', 'رسالة في منتصف الليل'],
      instr: { title: 'وصولكم', rows: ['العنوان والخريطة', `الوصول: ${iso('15:00')}`, `الرمز في ${iso('12:00')}`, `الركن: المكان ${iso(4)}`] },
      book: { title: 'دليل الترحيب', tiles: [iso('Wi-Fi'), 'القواعد', 'الأجهزة', 'الأرقام'], note: 'يكتبه المسيّر مرة واحدة لكل مسكن.' },
      inv: { title: 'معاينة الحالة', photos: `${iso(6)} صور مُلتقطة`, signed: `وُقّع في ${iso('15:20')}`, send: 'تأكيد' },
      msg: { title: 'الرسائل', ask: `رمز ${iso('Wi-Fi')}؟`, answer: `الرمز في الدليل، صفحة ${iso('Wi-Fi')}.`, tag: 'من الدليل', thanks: 'شكراً!' },
      mgrTitle: 'المسيّر يرى',
      log: [[`العشية ${iso('18:00')}`, 'أُرسل الرابط، وفتحه الضيف'], [iso('15:05'), 'سجّل العون الوصول'], [iso('15:20'), `وُقّعت المعاينة، ${iso(6)} صور`], ['00:12', `سؤال ${iso('Wi-Fi')}: أُرسل الجواب`]],
      line1: 'الضيف لا يثبّت شيئاً؛ والمسيّر يرى كل شيء في السجلّ.', note: 'مثال مركّب: المسكن والساعات والنصوص مخترَعة.',
    },
    releve: {
      title: 'كشف المالك', ts: 44,
      alt: `على اليمين، الأبواب الستة التي يمكن أن يستلمها المالك، كلّ منها مؤشَّر أو لا: الليالي المحجوزة، والحجوزات حسب القناة، والعمولة، والمصاريف، والأعطال، والشهر القادم؛ وتحتها عدد الأبواب المدرجة من ستة. وعلى اليسار، معاينة الكشف بصيغة ${iso('PDF')} للفيلا ${iso('B')}: الليالي المحجوزة (${iso('18')} من ${iso('30')}، في خانات)، والحجوزات حسب القناة (${iso(3)} مباشرة، و${iso(4)} عبر المنصّات، في شريط)، والعمولة بالنسبة المتّفق عليها كإعداد، والمصاريف مع ثلاثة وصولات مرفقة، وعطل واحد مُغلق (تسرّب أُصلح، وصورة مرفقة)، والشهر القادم مع ${iso(9)} ليالٍ محجوزة سلفاً. والباب غير المؤشَّر يصير إطاراً منقَّطاً «باب مخفيّ». وفي الأسفل، سطر «رصيد الشهر: —» وعبارة «يُولَّد من حجوزات الشهر». لا يظهر أي مبلغ: أشرطة وشرطات فقط. في البداية، أربعة أبواب من ستة مؤشَّرة. مثال مركّب: المسكن والليالي والوصولات مخترَعة.`,
      header: 'أشّروا الأبواب · لا مبلغ معروض · مثال مركّب',
      lead: 'يُولَّد من الحجوزات؛ وأنتم تختارون أبوابه.',
      leftTitle: 'ما يستلمه المالك',
      items: ['الليالي المحجوزة', 'حسب القناة', 'العمولة', 'المصاريف', 'الأعطال', 'الشهر القادم'],
      countLabel: 'أبواب مدرجة',
      docTitle: `الكشف · الفيلا ${iso('B')}`, docSub: 'الشهر: مثال مركّب',
      hidden: 'باب مخفيّ',
      sec: { nuits: `الليالي المحجوزة: ${iso('18')} من ${iso('30')}`, canaux: `القنوات: ${iso(3)} مباشرة، ${iso(4)} عبر المنصّات`, commission: 'العمولة: النسبة المتّفق عليها، إعداد', depenses: `المصاريف: ${iso(3)} وصولات مرفقة`, incidents: `الأعطال: ${iso(1)}، مُغلق`, avenir: `الشهر القادم: ${iso(9)} ليالٍ محجوزة` },
      incNote: 'تسرّب أُصلح · صورة مرفقة',
      balance: 'رصيد الشهر: —', gen: 'يُولَّد من حجوزات الشهر',
      line1: 'المالك يقرأ كشفه؛ ولا أحد ينسخه.', note: 'مثال مركّب: الليالي والوصولات مخترَعة؛ ولا مبالغ.',
    },
  },
};
