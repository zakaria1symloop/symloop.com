// Words drawn inside the figures of centre-formation.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example about one private training centre: the
// sessions "Anglais B1 · février" and "Anglais B2 · mars", group E-12, the rooms A to C, the first names of the
// trainers and learners, the dates, the counts of enquiries, seats and sessions, the minimum to open a session and the
// attendance rule for the attestation are invented for the drawings. None of them is a measurement, a norm or a rule
// set by any authority: the minimum, the number of seats and the attendance rule are settings the centre enters.
// No amount of money and no percentage anywhere.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const plE = (n) => (n === 1 ? '' : 's');
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);

// the session of the "opening" figure (constructed): 14 seats, 8 to open, the range goes to 18
export const SEATS = 14;
export const MIN_OPEN = 8;
export const MAX_REG = 18;
// the eight sessions of group E-12 in the attendance figure (constructed), two hours each, rule: 6 of 8
export const SESSIONS = ['05/01', '09/01', '12/01', '16/01', '19/01', '23/01', '26/01', '30/01'];
export const HOURS_EACH = 2;
export const RULE = 6;
export const stOf = (v) => (v < MIN_OPEN ? 0 : v < SEATS ? 1 : v === SEATS ? 2 : 3);

export const CONTROLS = {
  fr: {
    ouverture: { label: 'Inscriptions à la session', format: (v) => `${v} inscrit${pl(v, '', 's')}`,
      say(v) {
        const head = `${v} inscrit${pl(v, '', 's')} pour 14 places, avec un minimum de 8 pour ouvrir.`;
        const st = stOf(v);
        const body = [
          ` La session n’est pas encore ouverte : il manque ${MIN_OPEN - v} inscription${pl(MIN_OPEN - v, '', 's')}. Les inscrits savent qu’elle attend le minimum, et la décision (ouvrir, reporter ou regrouper avec une autre session) est prévue le 27/02.`,
          ` Le minimum est atteint : la session est confirmée, le message « session confirmée » part aux inscrits, et la salle B et le formateur sont réservés à partir du 06/03. Il reste ${SEATS - v} place${pl(SEATS - v, '', 's')}.`,
          ' La session est complète : les inscriptions se ferment, et toute nouvelle demande va sur la liste d’attente, dans l’ordre d’arrivée.',
          ` La session est complète et ${v - SEATS} personne${pl(v - SEATS, '', 's')} attend${pl(v - SEATS, '', 'ent')} sur la liste d’attente. Si une place se libère, elle est proposée au numéro 1 par message ; si la liste atteint le minimum, une deuxième session peut être proposée.`,
        ][st];
        return `${head}${body} Le minimum, le nombre de places et la date de décision sont des réglages du centre, session par session. Exemple construit : session, nombres et dates inventés.`;
      } },
    planning: { label: 'Situation du planning', options: ['Sans conflit', 'Même salle, même heure', 'Formateur à deux endroits', 'Séance déplacée'],
      say: {
        ok: 'Sans conflit. Samedi 06/02, six séances dans trois salles avec quatre formateurs : aucune salle et aucun formateur n’est pris deux fois à la même heure. Le logiciel fait cette vérification à chaque séance créée ou déplacée, et chaque formateur voit son propre planning sur son téléphone. Exemple construit : salles, horaires, formations et prénoms inventés.',
        salle: 'Même salle, même heure. Quelqu’un essaie de placer Allemand A1 en salle B à 14:00, où Anglais B1 a déjà lieu. Le logiciel refuse l’enregistrement, n’écrase rien, et propose la salle C, libre à cette heure. Le choix reste à la personne qui fait le planning. Exemple construit : salles, horaires, formations et prénoms inventés.',
        formateur: 'Formateur à deux endroits. Quelqu’un confie Anglais A1, en salle C à 09:00, à Samia, déjà en salle A à la même heure pour Anglais A2. Le logiciel bloque l’affectation et montre les formateurs libres à 09:00 ; ici, Rachid. Exemple construit : salles, horaires, formations et prénoms inventés.',
        deplacee: 'Séance déplacée. Anglais B1 passe de 14:00 à 16:00, toujours en salle B. Le logiciel vérifie d’abord que la salle et la formatrice sont libres à 16:00, puis prévient Samia et les 12 inscrits par leur canal (SMS, e-mail ou application), et note au journal qui a déplacé la séance, et quand. Exemple construit : salles, horaires, formations et prénoms inventés.',
      } },
    presences: { label: 'Séances suivies', options: SESSIONS.map((d, i) => `S${i + 1} · ${d}`),
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const name = (k) => { const i = items.indexOf(k); return `S${i + 1} (${SESSIONS[i]})`; };
        const a = `${n} séance${pl(n, '', 's')} suivie${pl(n, '', 's')} sur 8, soit ${n * HOURS_EACH} h sur 16.`;
        const b = n >= RULE ? ' La règle de ce centre (6 séances sur 8) est respectée : l’attestation peut être émise depuis la fiche, avec son code de vérification.' : ` Il manque ${RULE - n} séance${pl(RULE - n, '', 's')} pour atteindre la règle de ce centre (6 sur 8) : l’attestation n’est pas proposée.`;
        const c = off.length ? ` Absence${pl(off.length, '', 's')} : ${listFr(off.map(name))} ; chacune a été notée sur la tablette du formateur, et un message est parti le jour même.` : ' Aucune absence.';
        return `${a}${b}${c} La règle est un réglage du centre, formation par formation. Exemple construit : apprenant, dates et règle inventés.`;
      } },
  },
  en: {
    ouverture: { label: 'Registrations for the session', format: (v) => `${v} registered`,
      say(v) {
        const head = `${v} registered for 14 seats, with a minimum of 8 to open.`;
        const st = stOf(v);
        const body = [
          ` The session is not open yet: ${MIN_OPEN - v} more registration${plE(MIN_OPEN - v)} needed. Those registered know it is waiting for the minimum, and the decision (open, postpone or merge with another session) is due on 27/02.`,
          ` The minimum is reached: the session is confirmed, the “session confirmed” message goes to those registered, and room B and the trainer are booked from 06/03. ${SEATS - v} seat${plE(SEATS - v)} left.`,
          ' The session is full: registrations close, and every new enquiry goes on the waiting list, in order of arrival.',
          ` The session is full and ${v - SEATS} ${v - SEATS === 1 ? 'person is' : 'people are'} on the waiting list. If a seat frees up, it is offered to number 1 by message; if the list reaches the minimum, a second session can be offered.`,
        ][st];
        return `${head}${body} The minimum, the number of seats and the decision date are the centre’s settings, session by session. Constructed example: session, numbers and dates invented.`;
      } },
    planning: { label: 'Timetable situation', options: ['No conflict', 'Same room, same time', 'Trainer in two places', 'Class moved'],
      say: {
        ok: 'No conflict. Saturday 06/02, six classes in three rooms with four trainers: no room and no trainer is booked twice at the same time. The software runs this check on every class created or moved, and each trainer sees their own timetable on their phone. Constructed example: rooms, times, courses and first names invented.',
        salle: 'Same room, same time. Someone tries to put German A1 in room B at 14:00, where English B1 already takes place. The software refuses to save, overwrites nothing, and suggests room C, free at that time. The choice stays with the person doing the timetable. Constructed example: rooms, times, courses and first names invented.',
        formateur: 'Trainer in two places. Someone gives English A1, in room C at 09:00, to Samia, who is already in room A at the same time for English A2. The software blocks the assignment and shows the trainers free at 09:00; here, Rachid. Constructed example: rooms, times, courses and first names invented.',
        deplacee: 'Class moved. English B1 moves from 14:00 to 16:00, still in room B. The software first checks that the room and the trainer are free at 16:00, then tells Samia and the 12 registered learners through their channel (SMS, email or app), and records in the log who moved the class, and when. Constructed example: rooms, times, courses and first names invented.',
      } },
    presences: { label: 'Classes attended', options: SESSIONS.map((d, i) => `S${i + 1} · ${d}`),
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const name = (k) => { const i = items.indexOf(k); return `S${i + 1} (${SESSIONS[i]})`; };
        const a = `${n} of 8 class${n === 1 ? '' : 'es'} attended, that is ${n * HOURS_EACH} h of 16.`;
        const b = n >= RULE ? ' This centre’s rule (6 classes of 8) is met: the attestation can be issued from the learner’s record, with its verification code.' : ` ${RULE - n} more class${RULE - n === 1 ? '' : 'es'} needed to meet this centre’s rule (6 of 8): the attestation is not offered.`;
        const c = off.length ? ` Absence${plE(off.length)}: ${listEn(off.map(name))}; each was recorded on the trainer’s tablet, and a message went out the same day.` : ' No absence.';
        return `${a}${b}${c} The rule is the centre’s setting, course by course. Constructed example: learner, dates and rule invented.`;
      } },
  },
  ar: {
    ouverture: { label: 'التسجيلات في الدورة', format: (v) => `المسجَّلون: ${iso(v)}`,
      say(v) {
        const head = `المسجَّلون: ${iso(v)} لـ${iso(14)} مقعداً، والحدّ الأدنى للافتتاح ${iso(8)}.`;
        const st = stOf(v);
        const body = [
          ` الدورة لم تُفتح بعد: التسجيلات الناقصة ${iso(MIN_OPEN - v)}. ويعرف المسجَّلون أنها تنتظر بلوغ الحدّ الأدنى، والقرار (الافتتاح، أو التأجيل، أو الدمج مع دورة أخرى) مقرَّر يوم ${iso('27/02')}.`,
          ` بلغت الدورة الحدّ الأدنى: فهي مؤكَّدة، وتُرسَل رسالة «الدورة مؤكَّدة» إلى المسجَّلين، وتُحجز القاعة ${iso('B')} والمكوِّن ابتداءً من ${iso('06/03')}. المقاعد الباقية: ${iso(SEATS - v)}.`,
          ' الدورة مكتملة: يُغلق التسجيل، وكل طلب جديد يدخل قائمة الانتظار، حسب ترتيب الوصول.',
          ` الدورة مكتملة، وفي قائمة الانتظار: ${iso(v - SEATS)}. وإذا تحرّر مقعد، يُعرض على صاحب الرقم ${iso(1)} برسالة؛ وإذا بلغت القائمة الحدّ الأدنى، يمكن اقتراح دورة ثانية.`,
        ][st];
        return `${head}${body} والحدّ الأدنى وعدد المقاعد وتاريخ القرار إعدادات يضبطها المركز، دورةً بدورة. مثال مركّب: الدورة والأعداد والتواريخ مخترَعة.`;
      } },
    planning: { label: 'حالة جدول الحصص', options: ['دون تعارض', 'القاعة نفسها، الساعة نفسها', 'مكوِّن في مكانين', 'حصة منقولة'],
      say: {
        ok: `دون تعارض. يوم السبت ${iso('06/02')}، ست حصص في ثلاث قاعات مع أربعة مكوِّنين: لا قاعة ولا مكوِّن محجوز مرتين في الساعة نفسها. ويُجري البرنامج هذا التحقّق عند إنشاء كل حصة أو نقلها، ويرى كل مكوِّن جدوله الخاص على هاتفه. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.`,
        salle: `القاعة نفسها، الساعة نفسها. يحاول شخص وضع الألمانية ${iso('A1')} في القاعة ${iso('B')} على الساعة ${iso('14:00')}، حيث تجري حصة الإنجليزية ${iso('B1')}. فيرفض البرنامج التسجيل، ولا يمحو شيئاً، ويقترح القاعة ${iso('C')} الشاغرة في تلك الساعة. ويبقى الاختيار للشخص الذي يُعدّ الجدول. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.`,
        formateur: `مكوِّن في مكانين. يُسند شخص حصة الإنجليزية ${iso('A1')}، في القاعة ${iso('C')} على الساعة ${iso('09:00')}، إلى سامية، وهي في القاعة ${iso('A')} في الساعة نفسها لحصة الإنجليزية ${iso('A2')}. فيمنع البرنامج الإسناد ويُظهر المكوِّنين الشاغرين على الساعة ${iso('09:00')}؛ وهنا رشيد. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.`,
        deplacee: `حصة منقولة. تنتقل حصة الإنجليزية ${iso('B1')} من الساعة ${iso('14:00')} إلى ${iso('16:00')}، في القاعة ${iso('B')} نفسها. يتحقّق البرنامج أولاً من أن القاعة والمكوِّنة شاغرتان على الساعة ${iso('16:00')}، ثم يُعلم سامية والمسجَّلين الـ${iso(12)} عبر قناتهم (رسالة قصيرة، أو بريد إلكتروني، أو التطبيق)، ويسجّل في السجلّ من نقل الحصة ومتى. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.`,
      } },
    presences: { label: 'الحصص المحضورة', options: SESSIONS.map((d, i) => `حصة ${iso(i + 1)} · ${iso(d)}`),
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const name = (k) => { const i = items.indexOf(k); return `الحصة ${iso(i + 1)} (${iso(SESSIONS[i])})`; };
        const a = `الحصص المحضورة: ${iso(n)} من ${iso(8)}، أي ${iso(n * HOURS_EACH)} ساعة من ${iso(16)}.`;
        const b = n >= RULE ? ' قاعدة هذا المركز (ست حصص من ثماني) محترَمة: يمكن إصدار الشهادة من بطاقة المتكوّن، مع رمز التحقّق.' : ` الحصص الناقصة لبلوغ قاعدة هذا المركز (ست من ثماني): ${iso(RULE - n)}، فلا تُقترح الشهادة.`;
        const c = off.length ? ` الغيابات: ${listAr(off.map(name))}؛ وقد سُجّل كلّ منها على لوحة المكوِّن، وأُرسلت رسالة في اليوم نفسه.` : ' لا غياب.';
        return `${a}${b}${c} والقاعدة إعداد يضبطه المركز، تكويناً بتكوين. مثال مركّب: المتكوّن والتواريخ والقاعدة مخترَعة.`;
      } },
  },
};

// the three lines of "what the software does" in the opening figure, for v registrations
const actFr = (v) => [
  [`Il manque ${MIN_OPEN - v} inscription${pl(MIN_OPEN - v, '', 's')} pour ouvrir`, 'Les inscrits sont prévenus : session à confirmer', 'Décision le 27/02 : ouvrir, reporter ou regrouper'],
  [`Confirmée : ${SEATS - v} place${pl(SEATS - v, '', 's')} encore libre${pl(SEATS - v, '', 's')}`, 'Message « session confirmée » envoyé aux inscrits', 'Salle B et formateur réservés à partir du 06/03'],
  ['Complète : les inscriptions sont fermées', 'Toute nouvelle demande va en liste d’attente', 'Les 14 inscrits reçoivent l’horaire et la salle'],
  [`Complète, et ${v - SEATS} en liste d’attente`, 'Une place libérée est proposée au n° 1, par message', 'Assez de demandes ? Une 2e session peut s’ouvrir'],
][stOf(v)];
const actEn = (v) => [
  [`${MIN_OPEN - v} more registration${plE(MIN_OPEN - v)} needed to open`, 'Those registered are told: session to confirm', 'Decision on 27/02: open, postpone or merge'],
  [`Confirmed: ${SEATS - v} seat${plE(SEATS - v)} still free`, '“Session confirmed” message sent to those registered', 'Room B and trainer booked from 06/03'],
  ['Full: registrations are closed', 'Every new enquiry goes on the waiting list', 'The 14 registered get the time and the room'],
  [`Full, and ${v - SEATS} on the waiting list`, 'A freed seat is offered to number 1, by message', 'Enough enquiries? A 2nd session can open'],
][stOf(v)];
const actAr = (v) => [
  [`التسجيلات الناقصة للافتتاح: ${iso(MIN_OPEN - v)}`, 'يُعلَم المسجَّلون: الدورة في انتظار التأكيد', `القرار يوم ${iso('27/02')}: افتتاح، أو تأجيل، أو دمج`],
  [`مؤكَّدة: المقاعد الشاغرة ${iso(SEATS - v)}`, 'أُرسلت رسالة «الدورة مؤكَّدة» إلى المسجَّلين', `القاعة ${iso('B')} والمكوِّن محجوزان من ${iso('06/03')}`],
  ['مكتملة: التسجيل مغلق', 'كل طلب جديد يدخل قائمة الانتظار', `المسجَّلون الـ${iso(14)} يتلقّون الساعة والقاعة`],
  [`مكتملة، وفي قائمة الانتظار: ${iso(v - SEATS)}`, `يُعرض المقعد المتحرّر على الرقم ${iso(1)} برسالة`, 'طلبات كافية؟ يمكن فتح دورة ثانية'],
][stOf(v)];

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Centre de formation · Algérie · 2027', title: ['Logiciel centre de formation :', 'chaque place, chaque présence'], titleSize: 56, subtitle: ['Les demandes, les sessions, le planning, les présences,', 'les tranches et les attestations, au même endroit'], session: 'Anglais B2 · mars', wait: '7 / 14 · en attente', open: '9 / 14 · confirmée', plan: 'Samedi 06/02', rooms: ['A', 'B', 'C'], ok: 'aucun conflit', att: 'Attestation', valid: 'valide' },
    demandes: {
      title: 'Quarante demandes, une seule liste', ts: 44,
      alt: 'À gauche, les trois endroits d’où arrivent les demandes pour la session Anglais B1 de février : le formulaire du site (18 demandes), le téléphone (14) et les messages (8), soit 40. Des points partent de chacun vers une seule liste à droite, où cinq demandes sont visibles avec leur prénom, leur source et leur étape : Yasmine B., site, appel fait ; Karim D., téléphone, pré-inscription ; Lina M., message, à rappeler ; Sofiane H., site, inscription ; Meriem A., message, à rappeler. En dessous, quatre barres disent où en sont les 40 demandes : 40 reçues, 31 avec un appel fait, 16 pré-inscriptions, 12 inscriptions. En bas, une alerte : 9 demandes sans appel depuis plus de 48 heures, à rappeler aujourd’hui. Exemple construit : prénoms, nombres et dates inventés.',
      header: 'Toutes les demandes au même endroit · exemple construit',
      lead: 'Site, téléphone et messages arrivent dans la même liste, avec un rappel.',
      srcTitle: 'D’où elles viennent',
      sources: [['Site', 18], ['Téléphone', 14], ['Messages', 8]],
      listTitle: 'Anglais B1 · session de février',
      listSub: '40 demandes, une seule liste',
      rows: [['Yasmine B.', 'site', 1], ['Karim D.', 'téléphone', 2], ['Lina M.', 'message', 0], ['Sofiane H.', 'site', 3], ['Meriem A.', 'message', 0]],
      stages: ['À rappeler', 'Appel fait', 'Pré-inscription', 'Inscription'],
      funnelTitle: 'Où en sont les 40 demandes',
      funnel: [['Demandes reçues', 40], ['Appel fait', 31], ['Pré-inscriptions', 16], ['Inscriptions', 12]],
      alert: '9 demandes sans appel depuis plus de 48 h : à rappeler aujourd’hui',
      line1: '12 inscriptions : le minimum de 8 pour ouvrir est atteint.', note: 'Exemple construit : prénoms, nombres et dates inventés.',
    },
    ouverture: {
      title: 'Une session ouvre quand le groupe est là', ts: 44,
      alt: 'La session Anglais B2 de mars, en salle B, et son état : pas encore ouverte, confirmée, complète, ou complète avec liste d’attente. Un plan de salle montre 14 places en deux rangées de sept ; chaque inscription remplit une place. À droite, une liste d’attente de quatre places numérotées. En dessous, une jauge de 0 à 18 inscrits, avec une marque au minimum de 8 pour ouvrir et une autre aux 14 places. En bas, le nombre d’inscrits et ce que fait le logiciel : prévenir les inscrits que la session attend le minimum et fixer une date de décision, envoyer « session confirmée » et réserver la salle et le formateur, fermer les inscriptions quand la session est complète, ou proposer une place libérée au premier de la liste d’attente. Au départ, 6 inscrits : il en manque 2. Exemple construit : session, nombres et dates inventés ; le minimum et les places sont des réglages du centre.',
      header: 'Faites varier les inscriptions · exemple construit',
      lead: 'La session ouvre à 8 inscrits ; au-delà de 14, c’est la liste d’attente.',
      session: 'Anglais B2 · mars · salle B',
      states: ['Pas encore ouverte', 'Confirmée', 'Complète', 'Complète · attente'],
      waitTitle: 'Liste d’attente',
      slot: (j) => `n° ${j + 1}`,
      marks: ['0', '8 · minimum', '14 · places', '18'],
      actTitle: 'Ce que fait le logiciel',
      unit: 'inscrits',
      act: actFr,
      line1: 'Le minimum, les places et la liste d’attente décident.', note: 'Exemple construit : session, nombres et dates inventés ; des réglages.',
    },
    planning: {
      title: 'Le planning vérifie chaque séance', ts: 44,
      alt: 'Le planning du samedi 06/02 par salle : trois rangées (salles A, B et C) et quatre créneaux (09:00, 11:00, 14:00, 16:00). Six séances y sont posées : Anglais A2 avec Samia en salle A à 09:00, Excel avec Yacine en salle A à 14:00, Français B1 avec Nadia en salle B à 09:00, Anglais B1 avec Samia en salle B à 14:00, Bureautique avec Yacine en salle C à 11:00, Prépa examen avec Rachid en salle C à 16:00. Quatre situations au choix : sans conflit ; même salle à la même heure, quand on essaie de placer Allemand A1 en salle B à 14:00, et le logiciel propose la salle C, libre ; formateur à deux endroits, quand on confie Anglais A1 en salle C à 09:00 à Samia, déjà en salle A, et le logiciel propose Rachid, libre ; séance déplacée, quand Anglais B1 passe à 16:00 et que Samia et les 12 inscrits sont prévenus. En bas, ce que dit le logiciel. Exemple construit : salles, horaires, formations et prénoms inventés.',
      header: 'Choisissez une situation · samedi 06/02 · exemple construit',
      lead: { ok: 'Six séances, trois salles, quatre formateurs : tout est à sa place.', salle: 'Une deuxième séance demande la salle B à 14:00, déjà prise.', formateur: 'Samia est demandée en salle C à 09:00, alors qu’elle est en salle A.', deplacee: 'Anglais B1 passe de 14:00 à 16:00 : le groupe et Samia sont prévenus.' },
      day: 'Samedi 06/02 · par salle',
      rooms: ['Salle A', 'Salle B', 'Salle C'],
      slots: ['09:00', '11:00', '14:00', '16:00'],
      blocks: { a0: ['Anglais A2', 'Samia'], a2: ['Excel', 'Yacine'], b0: ['Français B1', 'Nadia'], b2: ['Anglais B1', 'Samia'], c1: ['Bureautique', 'Yacine'], c3: ['Prépa examen', 'Rachid'], extraSalle: 'Allemand A1', extraForm: ['Anglais A1', 'Samia'] },
      free: 'libre', proposed: 'proposée', moved: 'déplacée', was: 'avant : 14:00', twice: 'Samia ×2', rachid: 'Rachid : libre',
      verdictTitle: 'Ce que dit le logiciel',
      verdict: { ok: 'Aucun conflit', salle: 'Conflit de salle', formateur: 'Conflit formateur', deplacee: 'Séance déplacée' },
      lines: {
        ok: ['6 séances, 3 salles, 4 formateurs : aucun chevauchement', 'Chaque séance a une salle, un formateur et un groupe', 'Le planning se publie : chacun voit le sien'],
        salle: ['Salle B déjà prise à 14:00 par Anglais B1', 'Enregistrement refusé : rien n’est écrasé', 'Proposée : la salle C, libre à 14:00'],
        formateur: ['Samia est déjà en salle A à 09:00 (Anglais A2)', 'Anglais A1 ne peut pas lui être confiée à cette heure', 'Formateur libre à 09:00 : Rachid'],
        deplacee: ['Anglais B1 passe de 14:00 à 16:00, salle B', 'Salle B et Samia libres à 16:00 : vérifié', 'Samia et les 12 inscrits prévenus ; noté au journal'],
      },
      line1: 'Une salle, un formateur, une heure : pas de doublon.', note: 'Exemple construit : salles, horaires, formations et prénoms inventés.',
    },
    presences: {
      title: 'Les présences comptent toutes seules', ts: 44,
      alt: 'L’apprenante Amel S., formation Excel avancé, groupe E-12, session terminée le 30/01. Huit séances de deux heures, du 05/01 au 30/01, en tuiles : une séance suivie est colorée et cochée « suivie », une séance manquée reste en pointillés, marquée « absente ». En dessous, le compte des séances suivies sur huit, une barre de huit cases qui se remplit, une marque à six cases pour la règle du centre, et les heures suivies sur seize. En bas, la décision : l’attestation peut être émise quand six séances au moins sont suivies ; sinon, le nombre de séances qui manquent. Au départ, cinq séances sur huit : il en manque une. Exemple construit : apprenante, dates et règle inventées ; la règle est un réglage du centre.',
      header: 'Cochez les séances suivies · groupe E-12 · exemple construit',
      lead: 'La règle de ce centre : 6 séances sur 8 pour l’attestation.',
      learner: 'Amel S. · Excel avancé · groupe E-12',
      ended: 'terminée le 30/01',
      tile: (i) => `S${i + 1}`,
      present: 'suivie', absent: 'absente',
      countLabel: 'séances suivies',
      ruleMark: 'règle du centre : 6',
      hours: (n) => `Heures suivies : ${n * HOURS_EACH} h sur 16`,
      yes: (n) => ['L’attestation peut être émise', `${n} séances sur 8 : la règle du centre est respectée`, 'Elle se génère depuis la fiche, avec un code'],
      no: (n) => [`Pas encore d’attestation : il manque ${RULE - n} séance${pl(RULE - n, '', 's')}`, `Absences : ${8 - n} · chacune notée, avec un message`, 'La règle est un réglage du centre, par formation'],
      line1: 'Le registre se compte tout seul, sans feuilles à additionner.', note: 'Exemple construit : apprenante, dates et règle inventées.',
    },
    attestation: {
      title: 'L’attestation vient des données', ts: 44,
      alt: 'À gauche, la fiche de l’apprenante : nom vérifié sur la pièce d’identité à l’inscription (Rania BOUZID), formation Excel avancé, session E-12 du 05/01 au 30/01, 7 séances suivies sur 8, 14 heures sur 16, et la règle du centre (6 sur 8) respectée. Chaque ligne s’allume à son tour et passe dans l’attestation à droite : « Attestation de formation, délivrée à Rania BOUZID, pour la formation Excel avancé, du 05/01 au 30/01, 14 h », avec le numéro CF-27-0193, un QR code, un code de vérification 7K4-Q9M et la date d’émission du 01/02. En bas, un téléphone lit le QR code et affiche « Attestation valide », avec le numéro, le nom, la formation et la date ; un code inconnu s’afficherait « introuvable ». Exemple construit : nom, numéros, codes et dates inventés.',
      header: 'Rien n’est retapé · exemple construit',
      lead: 'Chaque ligne de l’attestation vient de la fiche de l’apprenante.',
      fileTitle: 'Fiche de l’apprenante',
      fields: [['Nom, vérifié sur la pièce', 'Rania BOUZID'], ['Formation', 'Excel avancé'], ['Session', 'E-12 · 05/01 → 30/01'], ['Présences', '7 séances sur 8'], ['Heures suivies', '14 h sur 16']],
      rule: 'Règle 6 sur 8 : respectée',
      docTitle: 'Attestation de formation',
      doc: ['délivrée à', 'Rania BOUZID', 'pour la formation', 'Excel avancé', 'du 05/01 au 30/01 · 14 h', 'N° CF-27-0193'],
      codeLabel: 'Code de vérification', code: '7K4-Q9M', issued: 'Émise le 01/02',
      scanTitle: 'Le QR code ouvre la page de vérification du centre',
      result: ['Attestation valide', 'CF-27-0193 · Rania BOUZID · Excel avancé', 'Émise le 01/02 · non modifiée depuis'],
      unknown: 'Un code inconnu s’affiche « introuvable »',
      line1: 'Le nom vient de la fiche vérifiée : il n’est jamais retapé.', note: 'Exemple construit : nom, numéros, codes et dates inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Training centre · Algeria · 2027', title: ['Training centre software:', 'every seat, every attendance'], titleSize: 56, subtitle: ['Enquiries, sessions, the timetable, attendance,', 'instalments and attestations, in one place'], session: 'English B2 · March', wait: '7 / 14 · waiting', open: '9 / 14 · confirmed', plan: 'Saturday 06/02', rooms: ['A', 'B', 'C'], ok: 'no conflict', att: 'Attestation', valid: 'valid' },
    demandes: {
      title: 'Forty enquiries, one list', ts: 44,
      alt: 'On the left, the three places enquiries for the February English B1 session come from: the website form (18 enquiries), the phone (14) and messages (8), 40 in all. Dots travel from each to a single list on the right, where five enquiries are visible with their first name, source and stage: Yasmine B., website, called; Karim D., phone, pre-registration; Lina M., message, to call back; Sofiane H., website, registration; Meriem A., message, to call back. Below, four bars show where the 40 enquiries stand: 40 received, 31 called, 16 pre-registrations, 12 registrations. At the bottom, an alert: 9 enquiries with no call for more than 48 hours, to call back today. Constructed example: first names, numbers and dates invented.',
      header: 'Every enquiry in one place · constructed example',
      lead: 'Website, phone and messages land in the same list, with a follow-up.',
      srcTitle: 'Where they come from',
      sources: [['Website', 18], ['Phone', 14], ['Messages', 8]],
      listTitle: 'English B1 · February session',
      listSub: '40 enquiries, one list',
      rows: [['Yasmine B.', 'website', 1], ['Karim D.', 'phone', 2], ['Lina M.', 'message', 0], ['Sofiane H.', 'website', 3], ['Meriem A.', 'message', 0]],
      stages: ['To call back', 'Called', 'Pre-registration', 'Registration'],
      funnelTitle: 'Where the 40 enquiries stand',
      funnel: [['Enquiries received', 40], ['Called', 31], ['Pre-registrations', 16], ['Registrations', 12]],
      alert: '9 enquiries with no call for more than 48 h: call back today',
      line1: '12 registrations: the minimum of 8 to open the session is reached.', note: 'Constructed example: first names, numbers and dates invented.',
    },
    ouverture: {
      title: 'A session opens when the group is there', ts: 44,
      alt: 'The March English B2 session, in room B, and its state: not open yet, confirmed, full, or full with a waiting list. A room plan shows 14 seats in two rows of seven; each registration fills a seat. On the right, a waiting list of four numbered places. Below, a gauge from 0 to 18 registered, with a mark at the minimum of 8 to open and another at the 14 seats. At the bottom, the number registered and what the software does: tell those registered that the session is waiting for the minimum and set a decision date, send “session confirmed” and book the room and the trainer, close registrations when the session is full, or offer a freed seat to the first person on the waiting list. At the start, 6 registered: 2 more needed. Constructed example: session, numbers and dates invented; the minimum and the seats are the centre’s settings.',
      header: 'Change the number registered · constructed example',
      lead: 'The session opens at 8 registered; beyond 14, the waiting list takes over.',
      session: 'English B2 · March · room B',
      states: ['Not open yet', 'Confirmed', 'Full', 'Full · waiting'],
      waitTitle: 'Waiting list',
      slot: (j) => `no. ${j + 1}`,
      marks: ['0', '8 · minimum', '14 · seats', '18'],
      actTitle: 'What the software does',
      unit: 'registered',
      act: actEn,
      line1: 'The minimum, the seats and the waiting list decide, not a guess.', note: 'Constructed example: session, numbers and dates invented; all settings.',
    },
    planning: {
      title: 'The timetable checks every class', ts: 44,
      alt: 'The timetable for Saturday 06/02 by room: three rows (rooms A, B and C) and four slots (09:00, 11:00, 14:00, 16:00). Six classes sit on it: English A2 with Samia in room A at 09:00, Excel with Yacine in room A at 14:00, French B1 with Nadia in room B at 09:00, English B1 with Samia in room B at 14:00, Office tools with Yacine in room C at 11:00, Exam prep with Rachid in room C at 16:00. Four situations to choose from: no conflict; same room at the same time, when someone tries to put German A1 in room B at 14:00, and the software suggests room C, which is free; a trainer in two places, when English A1 in room C at 09:00 is given to Samia, already in room A, and the software suggests Rachid, who is free; a class moved, when English B1 moves to 16:00 and Samia and the 12 registered learners are told. At the bottom, what the software says. Constructed example: rooms, times, courses and first names invented.',
      header: 'Choose a situation · Saturday 06/02 · constructed example',
      lead: { ok: 'Six classes, three rooms, four trainers: everything is in its place.', salle: 'A second class asks for room B at 14:00, which is already taken.', formateur: 'Samia is asked for in room C at 09:00, while she is in room A.', deplacee: 'English B1 moves from 14:00 to 16:00: the group and Samia are told.' },
      day: 'Saturday 06/02 · by room',
      rooms: ['Room A', 'Room B', 'Room C'],
      slots: ['09:00', '11:00', '14:00', '16:00'],
      blocks: { a0: ['English A2', 'Samia'], a2: ['Excel', 'Yacine'], b0: ['French B1', 'Nadia'], b2: ['English B1', 'Samia'], c1: ['Office tools', 'Yacine'], c3: ['Exam prep', 'Rachid'], extraSalle: 'German A1', extraForm: ['English A1', 'Samia'] },
      free: 'free', proposed: 'suggested', moved: 'moved', was: 'before: 14:00', twice: 'Samia ×2', rachid: 'Rachid: free',
      verdictTitle: 'What the software says',
      verdict: { ok: 'No conflict', salle: 'Room conflict', formateur: 'Trainer conflict', deplacee: 'Class moved' },
      lines: {
        ok: ['6 classes, 3 rooms, 4 trainers: no overlap', 'Each class has a room, a trainer and a group', 'The timetable is published: each person sees their own'],
        salle: ['Room B already taken at 14:00 by English B1', 'Saving refused: nothing is overwritten', 'Suggested: room C, free at 14:00'],
        formateur: ['Samia is already in room A at 09:00 (English A2)', 'English A1 cannot be given to her at that time', 'Trainer free at 09:00: Rachid'],
        deplacee: ['English B1 moves from 14:00 to 16:00, room B', 'Room B and Samia free at 16:00: checked', 'Samia and the 12 registered told; recorded in the log'],
      },
      line1: 'One room, one trainer, one hour: no double booking.', note: 'Constructed example: rooms, times, courses and first names invented.',
    },
    presences: {
      title: 'Attendance adds itself up', ts: 44,
      alt: 'The learner Amel S., Advanced Excel course, group E-12, session ended on 30/01. Eight two-hour classes, from 05/01 to 30/01, as tiles: a class attended is coloured and ticked “present”, a class missed stays dotted, marked “absent”. Below, the count of classes attended out of eight, a bar of eight cells that fills, a mark at six cells for the centre’s rule, and the hours attended out of sixteen. At the bottom, the decision: the attestation can be issued when at least six classes are attended; otherwise, the number of classes missing. At the start, five classes of eight: one is missing. Constructed example: learner, dates and rule invented; the rule is the centre’s setting.',
      header: 'Tick the classes attended · group E-12 · constructed example',
      lead: 'This centre’s rule: 6 classes of 8 for the attestation.',
      learner: 'Amel S. · Advanced Excel · group E-12',
      ended: 'ended on 30/01',
      tile: (i) => `S${i + 1}`,
      present: 'present', absent: 'absent',
      countLabel: 'attended',
      ruleMark: 'centre’s rule: 6',
      hours: (n) => `Hours attended: ${n * HOURS_EACH} h of 16`,
      yes: (n) => ['The attestation can be issued', `${n} classes of 8: the centre’s rule is met`, 'It is generated from the record, with a code'],
      no: (n) => [`No attestation yet: ${RULE - n} more class${RULE - n === 1 ? '' : 'es'} needed`, `Absences: ${8 - n} · each recorded, with a message`, 'The rule is the centre’s setting, per course'],
      line1: 'The register adds itself up; no sheets to count by hand.', note: 'Constructed example: learner, dates and rule invented.',
    },
    attestation: {
      title: 'The attestation comes from the data', ts: 44,
      alt: 'On the left, the learner’s record: name checked on the identity document at registration (Rania BOUZID), Advanced Excel course, session E-12 from 05/01 to 30/01, 7 of 8 classes attended, 14 hours of 16, and the centre’s rule (6 of 8) met. Each line lights up in turn and passes into the attestation on the right: “Training attestation, issued to Rania BOUZID, for the course Advanced Excel, from 05/01 to 30/01, 14 h”, with number CF-27-0193, a QR code, a verification code 7K4-Q9M and the issue date of 01/02. At the bottom, a phone reads the QR code and shows “Attestation valid”, with the number, the name, the course and the date; an unknown code would show “not found”. Constructed example: name, numbers, codes and dates invented.',
      header: 'Nothing is retyped · constructed example',
      lead: 'Every line of the attestation comes from the learner’s record.',
      fileTitle: 'The learner’s record',
      fields: [['Name, checked on the ID', 'Rania BOUZID'], ['Course', 'Advanced Excel'], ['Session', 'E-12 · 05/01 → 30/01'], ['Attendance', '7 classes of 8'], ['Hours attended', '14 h of 16']],
      rule: 'Rule 6 of 8: met',
      docTitle: 'Training attestation',
      doc: ['issued to', 'Rania BOUZID', 'for the course', 'Advanced Excel', 'from 05/01 to 30/01 · 14 h', 'No. CF-27-0193'],
      codeLabel: 'Verification code', code: '7K4-Q9M', issued: 'Issued on 01/02',
      scanTitle: 'The QR code opens the centre’s verification page',
      result: ['Attestation valid', 'CF-27-0193 · Rania BOUZID · Advanced Excel', 'Issued on 01/02 · not changed since'],
      unknown: 'An unknown code shows “not found”',
      line1: 'The name comes from the checked record: it is never retyped.', note: 'Constructed example: name, numbers, codes and dates invented.',
    },
  },
  ar: {
    cover: { eyebrow: `مركز التكوين · الجزائر · ${iso(2027)}`, title: ['برنامج مركز التكوين:', 'كل مقعد، وكل حضور'], titleSize: 56, subtitle: ['الطلبات، والدورات، وجدول الحصص، والحضور،', 'والأقساط، والشهادات، في مكان واحد'], session: `الإنجليزية ${iso('B2')} · مارس`, wait: `${iso(7)} من ${iso(14)} · في الانتظار`, open: `${iso(9)} من ${iso(14)} · مؤكَّدة`, plan: `السبت ${iso('06/02')}`, rooms: ['A', 'B', 'C'], ok: 'لا تعارض', att: 'الشهادة', valid: 'صالحة' },
    demandes: {
      title: 'أربعون طلباً، وقائمة واحدة', ts: 44,
      alt: `على اليمين، الأماكن الثلاثة التي تصل منها طلبات دورة الإنجليزية ${iso('B1')} لشهر فيفري: استمارة الموقع (${iso(18)} طلباً)، والهاتف (${iso(14)})، والرسائل (${iso(8)})، أي ${iso(40)}. تنطلق نقاط من كل منها نحو قائمة واحدة على اليسار، تظهر فيها خمسة طلبات بالاسم والمصدر والمرحلة: ياسمين ب.، الموقع، تمّ الاتصال؛ كريم د.، الهاتف، تسجيل مسبق؛ لينا م.، رسالة، للاتصال؛ سفيان ح.، الموقع، تسجيل؛ مريم أ.، رسالة، للاتصال. وتحتها أربعة أشرطة تقول أين وصلت الطلبات الأربعون: ${iso(40)} مستلَماً، و${iso(31)} تمّ الاتصال بأصحابها، و${iso(16)} تسجيلاً مسبقاً، و${iso(12)} تسجيلاً. وفي الأسفل تنبيه: ${iso(9)} طلبات دون اتصال منذ أكثر من ${iso(48)} ساعة، للاتصال اليوم. مثال مركّب: الأسماء والأعداد والتواريخ مخترَعة.`,
      header: 'كل الطلبات في مكان واحد · مثال مركّب',
      lead: 'الموقع والهاتف والرسائل تصل إلى القائمة نفسها، مع تذكير بالمتابعة.',
      srcTitle: 'من أين تأتي',
      sources: [['الموقع', 18], ['الهاتف', 14], ['الرسائل', 8]],
      listTitle: `الإنجليزية ${iso('B1')} · دورة فيفري`,
      listSub: `${iso(40)} طلباً، وقائمة واحدة`,
      rows: [['ياسمين ب.', 'الموقع', 1], ['كريم د.', 'الهاتف', 2], ['لينا م.', 'رسالة', 0], ['سفيان ح.', 'الموقع', 3], ['مريم أ.', 'رسالة', 0]],
      stages: ['للاتصال', 'تمّ الاتصال', 'تسجيل مسبق', 'تسجيل'],
      funnelTitle: 'أين وصلت الطلبات الأربعون',
      funnel: [['الطلبات المستلَمة', 40], ['تمّ الاتصال', 31], ['التسجيلات المسبقة', 16], ['التسجيلات', 12]],
      alert: `طلبات دون اتصال منذ أكثر من ${iso(48)} ساعة: ${iso(9)}، للاتصال اليوم`,
      line1: `التسجيلات: ${iso(12)}، فقد بُلغ الحدّ الأدنى لافتتاح الدورة (${iso(8)}).`, note: 'مثال مركّب: الأسماء والأعداد والتواريخ مخترَعة.',
    },
    ouverture: {
      title: 'تُفتح الدورة حين يكتمل الفوج', ts: 44,
      alt: `دورة الإنجليزية ${iso('B2')} لشهر مارس، في القاعة ${iso('B')}، وحالتها: لم تُفتح بعد، أو مؤكَّدة، أو مكتملة، أو مكتملة مع قائمة انتظار. يُظهر مخطط القاعة ${iso(14)} مقعداً في صفين من سبعة؛ وكل تسجيل يملأ مقعداً. وعلى اليسار، قائمة انتظار من أربعة أماكن مرقّمة. وتحتها مقياس من ${iso(0)} إلى ${iso(18)} مسجَّلاً، مع علامة عند الحدّ الأدنى للافتتاح (${iso(8)}) وأخرى عند المقاعد الأربعة عشر. وفي الأسفل، عدد المسجَّلين وما يفعله البرنامج: إعلام المسجَّلين بأن الدورة تنتظر الحدّ الأدنى وتحديد تاريخ للقرار، أو إرسال «الدورة مؤكَّدة» وحجز القاعة والمكوِّن، أو إغلاق التسجيل حين تكتمل الدورة، أو عرض المقعد المتحرّر على أول من في قائمة الانتظار. في البداية، المسجَّلون ستة: ينقص اثنان. مثال مركّب: الدورة والأعداد والتواريخ مخترَعة؛ والحدّ الأدنى والمقاعد إعدادات يضبطها المركز.`,
      header: 'غيّروا عدد التسجيلات · مثال مركّب',
      lead: `تُفتح الدورة عند ${iso(8)} مسجَّلين؛ وبعد ${iso(14)}، قائمة الانتظار.`,
      session: `الإنجليزية ${iso('B2')} · مارس · القاعة ${iso('B')}`,
      states: ['لم تُفتح بعد', 'مؤكَّدة', 'مكتملة', 'مكتملة · انتظار'],
      waitTitle: 'قائمة الانتظار',
      slot: (j) => `رقم ${iso(j + 1)}`,
      marks: [iso('0'), `${iso(8)} · الحدّ الأدنى`, `${iso(14)} · المقاعد`, iso('18')],
      actTitle: 'ما يفعله البرنامج',
      unit: 'مسجَّلاً',
      act: actAr,
      line1: 'الحدّ الأدنى والمقاعد وقائمة الانتظار تقرّر، لا الانطباع.', note: 'مثال مركّب: الدورة والأعداد والتواريخ مخترَعة؛ وهي إعدادات.',
    },
    planning: {
      title: 'جدول الحصص يتحقّق من كل حصة', ts: 44,
      alt: `جدول حصص يوم السبت ${iso('06/02')} حسب القاعة: ثلاثة صفوف (القاعات ${iso('A')} و${iso('B')} و${iso('C')}) وأربع فترات (${iso('09:00')}، ${iso('11:00')}، ${iso('14:00')}، ${iso('16:00')}). عليه ست حصص: الإنجليزية ${iso('A2')} مع سامية في القاعة ${iso('A')} على ${iso('09:00')}، و${iso('Excel')} مع ياسين في القاعة ${iso('A')} على ${iso('14:00')}، والفرنسية ${iso('B1')} مع نادية في القاعة ${iso('B')} على ${iso('09:00')}، والإنجليزية ${iso('B1')} مع سامية في القاعة ${iso('B')} على ${iso('14:00')}، والإعلام الآلي المكتبي مع ياسين في القاعة ${iso('C')} على ${iso('11:00')}، وتحضير الامتحان مع رشيد في القاعة ${iso('C')} على ${iso('16:00')}. أربع حالات للاختيار: دون تعارض؛ والقاعة نفسها في الساعة نفسها، حين يحاول شخص وضع الألمانية ${iso('A1')} في القاعة ${iso('B')} على ${iso('14:00')}، فيقترح البرنامج القاعة ${iso('C')} الشاغرة؛ ومكوِّن في مكانين، حين تُسند الإنجليزية ${iso('A1')} في القاعة ${iso('C')} على ${iso('09:00')} إلى سامية الموجودة في القاعة ${iso('A')}، فيقترح البرنامج رشيد الشاغر؛ وحصة منقولة، حين تنتقل الإنجليزية ${iso('B1')} إلى ${iso('16:00')} ويُعلَم سامية والمسجَّلون الـ${iso(12)}. وفي الأسفل، ما يقوله البرنامج. مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.`,
      header: `اختاروا حالة · السبت ${iso('06/02')} · مثال مركّب`,
      lead: { ok: 'ست حصص، وثلاث قاعات، وأربعة مكوِّنين: كل شيء في مكانه.', salle: `حصة ثانية تطلب القاعة ${iso('B')} على ${iso('14:00')}، وهي محجوزة.`, formateur: `سامية مطلوبة في القاعة ${iso('C')} على ${iso('09:00')}، وهي في القاعة ${iso('A')}.`, deplacee: `الإنجليزية ${iso('B1')} تنتقل من ${iso('14:00')} إلى ${iso('16:00')}: يُعلَم الفوج وسامية.` },
      day: `السبت ${iso('06/02')} · حسب القاعة`,
      rooms: [`القاعة ${iso('A')}`, `القاعة ${iso('B')}`, `القاعة ${iso('C')}`],
      slots: ['09:00', '11:00', '14:00', '16:00'].map(iso),
      blocks: { a0: [`الإنجليزية ${iso('A2')}`, 'سامية'], a2: [iso('Excel'), 'ياسين'], b0: [`الفرنسية ${iso('B1')}`, 'نادية'], b2: [`الإنجليزية ${iso('B1')}`, 'سامية'], c1: ['إعلام آلي', 'ياسين'], c3: ['تحضير امتحان', 'رشيد'], extraSalle: `الألمانية ${iso('A1')}`, extraForm: [`الإنجليزية ${iso('A1')}`, 'سامية'] },
      free: 'شاغرة', proposed: 'مقترحة', moved: 'منقولة', was: `قبل: ${iso('14:00')}`, twice: `سامية ${iso('×2')}`, rachid: 'رشيد: شاغر',
      verdictTitle: 'ما يقوله البرنامج',
      verdict: { ok: 'لا تعارض', salle: 'تعارض في القاعة', formateur: 'تعارض في المكوِّن', deplacee: 'حصة منقولة' },
      lines: {
        ok: [`${iso(6)} حصص، و${iso(3)} قاعات، و${iso(4)} مكوِّنين: لا تداخل`, 'لكل حصة قاعة، ومكوِّن، وفوج', 'يُنشر الجدول: كلّ يرى جدوله'],
        salle: [`القاعة ${iso('B')} محجوزة على ${iso('14:00')} للإنجليزية ${iso('B1')}`, 'التسجيل مرفوض: لا شيء يُمحى', `المقترح: القاعة ${iso('C')}، شاغرة على ${iso('14:00')}`],
        formateur: [`سامية في القاعة ${iso('A')} على ${iso('09:00')} (الإنجليزية ${iso('A2')})`, `لا يمكن إسناد الإنجليزية ${iso('A1')} إليها في هذه الساعة`, `مكوِّن شاغر على ${iso('09:00')}: رشيد`],
        deplacee: [`الإنجليزية ${iso('B1')} من ${iso('14:00')} إلى ${iso('16:00')}، القاعة ${iso('B')}`, `القاعة ${iso('B')} وسامية شاغرتان على ${iso('16:00')}: تمّ التحقّق`, `أُعلمت سامية والمسجَّلون الـ${iso(12)}؛ ومسجَّل في السجلّ`],
      },
      line1: 'قاعة واحدة، ومكوِّن واحد، وساعة واحدة: لا حجز مزدوج.', note: 'مثال مركّب: القاعات والساعات والتكوينات والأسماء مخترَعة.',
    },
    presences: {
      title: 'الحضور يُحسب وحده', ts: 44,
      alt: `المتكوّنة أمال س.، تكوين ${iso('Excel')} المتقدّم، الفوج ${iso('E-12')}، دورة انتهت في ${iso('30/01')}. ثماني حصص من ساعتين، من ${iso('05/01')} إلى ${iso('30/01')}، في بطاقات: الحصة المحضورة ملوّنة ومؤشَّرة «حاضرة»، والحصة الفائتة تبقى منقَّطة، موسومة «غائبة». وتحتها عدد الحصص المحضورة من ثماني، وشريط من ثماني خانات يمتلئ، وعلامة عند الخانة السادسة لقاعدة المركز، والساعات المحضورة من ست عشرة. وفي الأسفل، القرار: يمكن إصدار الشهادة حين تُحضر ست حصص على الأقل؛ وإلا فعدد الحصص الناقصة. في البداية، خمس حصص من ثماني: تنقص واحدة. مثال مركّب: المتكوّنة والتواريخ والقاعدة مخترَعة؛ والقاعدة إعداد يضبطه المركز.`,
      header: `أشّروا الحصص المحضورة · الفوج ${iso('E-12')} · مثال مركّب`,
      lead: 'قاعدة هذا المركز: ست حصص من ثماني للحصول على الشهادة.',
      learner: `أمال س. · ${iso('Excel')} المتقدّم · الفوج ${iso('E-12')}`,
      ended: `انتهت في ${iso('30/01')}`,
      tile: (i) => `حصة ${iso(i + 1)}`,
      present: 'حاضرة', absent: 'غائبة',
      countLabel: 'الحصص المحضورة',
      ruleMark: `قاعدة المركز: ${iso(6)}`,
      hours: (n) => `الساعات المحضورة: ${iso(n * HOURS_EACH)} من ${iso(16)}`,
      yes: (n) => ['يمكن إصدار الشهادة', `${iso(n)} حصص من ${iso(8)}: قاعدة المركز محترَمة`, 'تُولَّد من البطاقة، مع رمز للتحقّق'],
      no: (n) => [`لا شهادة بعد: الحصص الناقصة ${iso(RULE - n)}`, `الغيابات: ${iso(8 - n)} · كلّ منها مسجَّل، مع رسالة`, 'القاعدة إعداد يضبطه المركز، لكل تكوين'],
      line1: 'السجلّ يُحسب وحده، دون أوراق تُجمع باليد.', note: 'مثال مركّب: المتكوّنة والتواريخ والقاعدة مخترَعة.',
    },
    attestation: {
      title: 'الشهادة تأتي من البيانات', ts: 44,
      alt: `على اليمين، بطاقة المتكوّنة: الاسم متحقَّق منه على وثيقة الهوية عند التسجيل (رانية بوزيد)، وتكوين ${iso('Excel')} المتقدّم، والدورة ${iso('E-12')} من ${iso('05/01')} إلى ${iso('30/01')}، و${iso(7)} حصص محضورة من ${iso(8)}، و${iso(14)} ساعة من ${iso(16)}، وقاعدة المركز (ست من ثماني) محترَمة. يضيء كل سطر بدوره وينتقل إلى الشهادة على اليسار: «شهادة تكوين، مسلَّمة إلى رانية بوزيد، عن تكوين ${iso('Excel')} المتقدّم، من ${iso('05/01')} إلى ${iso('30/01')}، ${iso(14)} ساعة»، مع الرقم ${iso('CF-27-0193')}، ورمز ${iso('QR')}، ورمز التحقّق ${iso('7K4-Q9M')}، وتاريخ الإصدار ${iso('01/02')}. وفي الأسفل، هاتف يقرأ رمز ${iso('QR')} ويُظهر «شهادة صالحة» مع الرقم والاسم والتكوين والتاريخ؛ والرمز المجهول يُظهر «غير موجودة». مثال مركّب: الاسم والأرقام والرموز والتواريخ مخترَعة.`,
      header: 'لا شيء يُعاد كتابته · مثال مركّب',
      lead: 'كل سطر في الشهادة يأتي من بطاقة المتكوّنة.',
      fileTitle: 'بطاقة المتكوّنة',
      fields: [['الاسم، متحقَّق منه على الوثيقة', 'رانية بوزيد'], ['التكوين', `${iso('Excel')} المتقدّم`], ['الدورة', `${iso('E-12')} · من ${iso('05/01')} إلى ${iso('30/01')}`], ['الحضور', `${iso(7)} حصص من ${iso(8)}`], ['الساعات المحضورة', `${iso(14)} ساعة من ${iso(16)}`]],
      rule: `القاعدة ${iso(6)} من ${iso(8)}: محترَمة`,
      docTitle: 'شهادة تكوين',
      doc: ['مسلَّمة إلى', 'رانية بوزيد', 'عن تكوين', `${iso('Excel')} المتقدّم`, `من ${iso('05/01')} إلى ${iso('30/01')} · ${iso(14)} ساعة`, `رقم ${iso('CF-27-0193')}`],
      codeLabel: 'رمز التحقّق', code: iso('7K4-Q9M'), issued: `صدرت في ${iso('01/02')}`,
      scanTitle: `رمز ${iso('QR')} يفتح صفحة التحقّق الخاصة بالمركز`,
      result: ['شهادة صالحة', `${iso('CF-27-0193')} · رانية بوزيد · ${iso('Excel')} المتقدّم`, `صدرت في ${iso('01/02')} · لم تُعدَّل منذ ذلك`],
      unknown: 'الرمز المجهول يُظهر «غير موجودة»',
      line1: 'الاسم يأتي من البطاقة المتحقَّق منها: لا يُعاد كتابته أبداً.', note: 'مثال مركّب: الاسم والأرقام والرموز والتواريخ مخترَعة.',
    },
  },
};
