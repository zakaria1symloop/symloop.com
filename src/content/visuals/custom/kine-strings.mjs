// Words drawn inside the figures of kine.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything here is a constructed example about one physiotherapy practice: the patients P-02 to
// P-21, the practitioners K1 and K2, the tables, the clock times, the prescription of 12 sessions, the missed
// appointments 4 and 9, the assessment fields and their values, the exercises A, B and C, their repetitions and the
// pain notes are invented for the drawings. None of them is a measurement, a norm, a result, a number of sessions to
// follow or an exercise to do. No clinical guidance, no tariff, no reimbursement rule, no law and no product is named:
// the fields, the exercises and their videos are the practice's own content entered in the tool.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const plE = (n) => (n === 1 ? '' : 's');
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
const pct = (n) => Math.round((n / 6) * 100);

// what the reception sees, from the counter (k = { done, missed, rem, list })
const memFr = (k) => (k.done === 0 ? 'Aucune séance faite : le compteur part de 12, et la série est posée dans l’agenda.'
  : k.rem === 0 ? 'Série terminée : le dossier demande le bilan de fin et prépare la synthèse pour le médecin.'
    : k.rem <= 2 ? `Fin de série : il reste ${k.rem} séance${pl(k.rem, '', 's')}. L’accueil le voit avant la dernière ; le bilan de fin est prévu.`
      : k.done === 5 ? 'La prochaine séance est la 6e : le bilan intermédiaire y est prévu.'
        : k.done === 6 ? 'Séance 6 faite : le bilan intermédiaire est enregistré. Il reste 6 séances.'
          : `Il reste ${k.rem} séances${k.missed ? ` ; ${k.missed === 1 ? '1 absence est comptée' : `${k.missed} absences sont comptées`} à part` : ''}. Personne ne compte les cases d’une carte.`);
const memEn = (k) => (k.done === 0 ? 'No session done yet: the counter starts at 12 and the series is in the diary.'
  : k.rem === 0 ? 'Series finished: the file asks for the final assessment and prepares the summary for the doctor.'
    : k.rem <= 2 ? `End of series: ${k.rem} session${plE(k.rem)} left. Reception sees it before the last one; the final assessment is planned.`
      : k.done === 5 ? 'The next session is the 6th: the mid-way assessment is planned for it.'
        : k.done === 6 ? 'Session 6 done: the mid-way assessment is recorded. 6 sessions left.'
          : `${k.rem} sessions left${k.missed ? `; ${k.missed === 1 ? '1 missed appointment is' : `${k.missed} missed appointments are`} counted separately` : ''}. Nobody counts the boxes on a card.`);
const memAr = (k) => (k.done === 0 ? `لا حصة منجزة بعد: العدّاد يبدأ من ${iso(12)}، والسلسلة موضوعة في جدول المواعيد.`
  : k.rem === 0 ? 'السلسلة انتهت: الملف يطلب التقييم النهائي ويُعدّ الملخّص للطبيب.'
    : k.rem <= 2 ? `نهاية السلسلة: الحصص المتبقية ${iso(k.rem)}. يرى الاستقبال ذلك قبل الأخيرة؛ والتقييم النهائي مبرمَج.`
      : k.done === 5 ? 'الحصة القادمة هي السادسة: التقييم المرحلي مبرمَج فيها.'
        : k.done === 6 ? `الحصة السادسة منجزة: التقييم المرحلي مسجَّل. الحصص المتبقية: ${iso(6)}.`
          : `الحصص المتبقية: ${iso(k.rem)}${k.missed ? `؛ والغيابات (${iso(k.missed)}) تُحسب على حدة` : ''}. لا أحد يعدّ خانات بطاقة.`);

export const CONTROLS = {
  fr: {
    compteur: { label: 'Rendez-vous passés', format: (v) => `${v} / 14`,
      say: (v, k, mem) => `${v} rendez-vous passé${pl(v, '', 's')} sur 14 : ${k.done} séance${pl(k.done, '', 's')} faite${pl(k.done, '', 's')}, ${k.missed ? `${k.missed} absence${pl(k.missed, '', 's')} (rendez-vous ${listFr(k.list.map(String))})` : 'aucune absence'}, ${k.rem} séance${pl(k.rem, '', 's')} restante${pl(k.rem, '', 's')} sur 12 prescrites. ${mem} Exemple construit : une prescription de 12 séances, deux absences (rendez-vous 4 et 9) reprogrammées en fin de série ; ni une mesure, ni un nombre de séances à suivre.` },
    agenda: { label: 'Situation', options: ['Annulation et absence', 'Même table', 'Série de séances'],
      say: {
        absence: 'Annulation et absence. À 08:05, P-16 annule son rendez-vous de 10:30 (table 2, K2) en répondant au rappel ; le logiciel propose le créneau au premier patient de la liste d’attente, et P-21 le prend à 08:20 : la demi-heure n’est pas perdue. À 09:30, P-12 ne vient pas (table 1, K1) : l’absence est comptée dans son dossier, et la séance n’est pas décomptée de sa prescription. Exemple construit : patients, praticiens, tables et heures inventés.',
        conflit: 'Même table. K2 veut poser P-19 sur la table 1 à 10:00, où K1 traite déjà P-05. Le logiciel refuse : un rendez-vous demande deux ressources libres à la fois, le praticien et la table (ou la salle, ou l’appareil). Il propose ce qui est libre à la même heure : la table 2 ou la salle d’exercice. Exemple construit : patients, praticiens, tables et heures inventés.',
        serie: 'Série de séances. La prescription de P-07 compte 12 séances. L’accueil les pose en une fois : dimanche, mardi et jeudi à 09:00, avec K1, sur la table 1, pendant quatre semaines. Chaque créneau est vérifié (praticien et table libres) avant d’être créé, un rappel part la veille de chaque rendez-vous, et aujourd’hui est la séance 5 sur 12. Exemple construit : patients, jours et heures inventés ; ni un rythme ni un nombre de séances à suivre.',
      } },
    programme: { label: 'Exercices cochés par le patient', options: ['A · lun', 'B · lun', 'A · mer', 'C · mer', 'A · sam', 'B · sam'], days: ['lundi', 'mercredi', 'samedi'],
      say(st, items, pain) {
        const on = items.filter(([k]) => st[k]); const off = items.filter(([k]) => !st[k]); const n = on.length;
        const name = ([, d, L]) => `exercice ${L} du ${this.days[d]}`;
        const a = `${n} exercice${pl(n, '', 's')} coché${pl(n, '', 's')} sur 6 prévus cette semaine, soit ${pct(n)} % : c’est ce que le praticien voit avant la prochaine séance.`;
        const b = off.length ? ` Non cochés : ${listFr(off.map(name))}.` : ' Tout le programme de la semaine est coché.';
        const d = on.length ? ` Douleur notée par le patient après l’exercice : ${listFr(on.map(([k, day, L]) => `${L} du ${this.days[day]} (${pain[k]}/10)`))}.` : '';
        return `${a}${b}${d} Le logiciel montre ces coches et ces notes ; il ne les interprète pas, et la suite reste la décision du praticien. Exemple construit : exercices A, B et C, jours, répétitions et notes inventés.`;
      } },
  },
  en: {
    compteur: { label: 'Appointments passed', format: (v) => `${v} / 14`,
      say: (v, k, mem) => `${v} of 14 appointment${plE(v)} passed: ${k.done} session${plE(k.done)} done, ${k.missed ? `${k.missed} missed (appointment${plE(k.missed)} ${listEn(k.list.map(String))})` : 'none missed'}, ${k.rem} session${plE(k.rem)} left of the 12 prescribed. ${mem} Constructed example: a prescription of 12 sessions, two missed appointments (4 and 9) rebooked at the end of the series; neither a measurement nor a number of sessions to follow.` },
    agenda: { label: 'Situation', options: ['Cancellation and no-show', 'Same table', 'Series of sessions'],
      say: {
        absence: 'Cancellation and no-show. At 08:05, P-16 cancels their 10:30 appointment (table 2, K2) by replying to the reminder; the software offers the slot to the first patient on the waiting list, and P-21 takes it at 08:20: the half hour is not lost. At 09:30, P-12 does not come (table 1, K1): the no-show is counted in their file, and the session is not deducted from their prescription. Constructed example: patients, practitioners, tables and times invented.',
        conflit: 'Same table. K2 wants to put P-19 on table 1 at 10:00, where K1 is already treating P-05. The software refuses: an appointment needs two free resources at once, the practitioner and the table (or the room, or the device). It offers what is free at the same time: table 2 or the exercise room. Constructed example: patients, practitioners, tables and times invented.',
        serie: 'Series of sessions. P-07’s prescription has 12 sessions. Reception books them in one go: Sunday, Tuesday and Thursday at 09:00, with K1, on table 1, for four weeks. Each slot is checked (practitioner and table free) before it is created, a reminder goes out the day before each appointment, and today is session 5 of 12. Constructed example: patients, days and times invented; neither a rhythm nor a number of sessions to follow.',
      } },
    programme: { label: 'Exercises ticked by the patient', options: ['A · Mon', 'B · Mon', 'A · Wed', 'C · Wed', 'A · Sat', 'B · Sat'], days: ['Monday', 'Wednesday', 'Saturday'],
      say(st, items, pain) {
        const on = items.filter(([k]) => st[k]); const off = items.filter(([k]) => !st[k]); const n = on.length;
        const name = ([, d, L]) => `exercise ${L} on ${this.days[d]}`;
        const a = `${n} exercise${plE(n)} ticked of the 6 planned this week, that is ${pct(n)}%: this is what the practitioner sees before the next session.`;
        const b = off.length ? ` Not ticked: ${listEn(off.map(name))}.` : ' The whole week’s programme is ticked.';
        const d = on.length ? ` Pain noted by the patient after the exercise: ${listEn(on.map(([k, day, L]) => `${L} on ${this.days[day]} (${pain[k]}/10)`))}.` : '';
        return `${a}${b}${d} The software shows these ticks and notes; it does not interpret them, and what comes next stays the practitioner’s decision. Constructed example: exercises A, B and C, days, repetitions and notes invented.`;
      } },
  },
  ar: {
    compteur: { label: 'المواعيد التي مرّت', format: (v) => iso(`${v} / 14`),
      say: (v, k, mem) => `المواعيد التي مرّت: ${iso(v)} من ${iso(14)}. الحصص المنجزة: ${iso(k.done)}؛ والغيابات: ${iso(k.missed)}${k.missed ? ` (${listAr(k.list.map((n) => `الموعد ${iso(n)}`))})` : ''}؛ والحصص المتبقية: ${iso(k.rem)} من ${iso(12)} حصة موصوفة. ${mem} مثال مركّب: وصفة من ${iso(12)} حصة، وغيابان (الموعدان ${iso(4)} و${iso(9)}) أُعيدت برمجتهما في آخر السلسلة؛ ليس قياساً ولا عدد حصص يُتَّبع.` },
    agenda: { label: 'الحالة', options: ['إلغاء وغياب', 'الطاولة نفسها', 'سلسلة حصص'],
      say: {
        absence: `إلغاء وغياب. في الساعة ${iso('08:05')}، يلغي المريض ${iso('P-16')} موعده في ${iso('10:30')} (الطاولة ${iso(2)}، ${iso('K2')}) بالردّ على التذكير؛ فيقترح البرنامج الموعد على أول مريض في قائمة الانتظار، ويأخذه ${iso('P-21')} في ${iso('08:20')}: نصف الساعة لا يضيع. وفي ${iso('09:30')}، لا يأتي ${iso('P-12')} (الطاولة ${iso(1)}، ${iso('K1')}): يُحسب الغياب في ملفه، ولا تُخصم الحصة من وصفته. مثال مركّب: المرضى والمعالجون والطاولات والساعات مخترَعة.`,
        conflit: `الطاولة نفسها. يريد ${iso('K2')} وضع ${iso('P-19')} على الطاولة ${iso(1)} في ${iso('10:00')}، حيث يعالج ${iso('K1')} المريض ${iso('P-05')}. يرفض البرنامج: الموعد يحتاج إلى موردين متاحين معاً، المعالج والطاولة (أو القاعة، أو الجهاز). ويقترح ما هو متاح في الساعة نفسها: الطاولة ${iso(2)} أو قاعة التمارين. مثال مركّب: المرضى والمعالجون والطاولات والساعات مخترَعة.`,
        serie: `سلسلة حصص. وصفة ${iso('P-07')} فيها ${iso(12)} حصة. يبرمجها الاستقبال دفعة واحدة: الأحد والثلاثاء والخميس في ${iso('09:00')}، مع ${iso('K1')}، على الطاولة ${iso(1)}، طوال أربعة أسابيع. كل موعد يُتحقَّق منه (المعالج والطاولة متاحان) قبل إنشائه، ويُرسَل تذكير عشية كل موعد، واليوم هي الحصة ${iso('5')} من ${iso('12')}. مثال مركّب: المرضى والأيام والساعات مخترَعة؛ ليست وتيرة ولا عدد حصص يُتَّبع.`,
      } },
    programme: { label: 'التمارين التي أشّرها المريض', options: ['أ · الاثنين', 'ب · الاثنين', 'أ · الأربعاء', 'ج · الأربعاء', 'أ · السبت', 'ب · السبت'], days: ['الاثنين', 'الأربعاء', 'السبت'], L: { A: 'أ', B: 'ب', C: 'ج' },
      say(st, items, pain) {
        const on = items.filter(([k]) => st[k]); const off = items.filter(([k]) => !st[k]); const n = on.length;
        const name = ([, d, L]) => `التمرين ${this.L[L]} يوم ${this.days[d]}`;
        const a = `التمارين المؤشَّرة هذا الأسبوع: ${iso(n)} من ${iso(6)} مبرمَجة، أي ${iso(`${pct(n)}%`)}؛ وهذا ما يراه المعالج قبل الحصة القادمة.`;
        const b = off.length ? ` غير المؤشَّرة: ${listAr(off.map(name))}.` : ' برنامج الأسبوع كله مؤشَّر.';
        const d = on.length ? ` الألم الذي سجّله المريض بعد التمرين: ${listAr(on.map(([k, day, L]) => `${this.L[L]} يوم ${this.days[day]} (${iso(`${pain[k]}/10`)})`))}.` : '';
        return `${a}${b}${d} البرنامج يُظهر هذه العلامات والملاحظات ولا يفسّرها، وما يلي يبقى قرار المعالج. مثال مركّب: التمارين أ وب وج، والأيام والتكرارات والملاحظات مخترَعة.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Kinésithérapie · Algérie · 2027', title: ['Logiciel kiné :', 'chaque séance compte'], titleSize: 60, subtitle: ['Séances prescrites, faites, restantes, le bilan,', 'et le programme d’exercices sur le téléphone'], ringLabel: 'séances', rows: ['Prescrites', 'Faites', 'Absences', 'Restantes'], flag: 'Fin de série : bilan prévu', phone: 'Programme', ex: ['Exercice A', 'Exercice B', 'Exercice C'] },
    parcours: {
      title: 'De la prescription à la synthèse', ts: 44,
      alt: 'À gauche, six étapes reliées par un trait en pointillés qui avance : prescription (12 séances enregistrées), bilan de départ (champs choisis par le praticien), séances (réservées et décomptées), programme à domicile (exercices du cabinet), bilan de fin (mêmes champs, troisième mesure) et synthèse (pour le médecin). Chaque étape s’allume à son tour, et à droite apparaît ce que le dossier contient à ce moment : la prescription du patient P-07 avec 12 séances, sa date, le prescripteur noté au dossier et le scan joint, puis « compteur créé : 0 / 12 » ; le bilan de départ avec trois champs (douleur sur une échelle de 0 à 10 : 6 ; amplitude en degrés : 80° ; test fonctionnel : 14) ; douze cases de séances qui se remplissent, avec le bilan intermédiaire à la séance 6 ; le téléphone du patient avec les exercices A et B cochés et l’exercice C à faire ; le bilan de fin avec trois mesures par champ (6, 4, 4 ; 80°, 95°, 100° ; 14, 18, 17) ; la synthèse en PDF (séances faites, absences, bilan, conclusion écrite par le praticien) envoyée au médecin prescripteur. Exemple construit : patient, dates et valeurs inventés.',
      header: 'Six étapes, un dossier · exemple construit',
      lead: 'Chaque étape s’allume à son tour ; le dossier se remplit.',
      stages: ['Prescription', 'Bilan de départ', 'Séances', 'Programme à domicile', 'Bilan de fin', 'Synthèse'],
      subs: ['12 séances enregistrées', 'champs du praticien', 'réservées, décomptées', 'exercices du cabinet', 'mêmes champs, 3e mesure', 'pour le médecin'],
      presc: { title: 'Prescription · patient P-07', rows: [['Séances prescrites', '12'], ['Date de la prescription', '02/12 (exemple)'], ['Prescripteur', 'noté au dossier'], ['Document', 'scan joint']], badge: 'Compteur créé : 0 / 12' },
      b0: { title: 'Bilan de départ · séance 1', fields: [['Douleur', 'échelle 0 à 10', '6'], ['Amplitude', 'degrés', '80°'], ['Test fonctionnel', 'score', '14']], note: 'Saisi par le praticien ; valeurs inventées.' },
      s: { title: 'Séances · 12 prescrites', mid: 'Bilan intermédiaire à la séance 6', note: 'Chaque séance faite est décomptée.' },
      p: { title: 'Entre deux séances', phone: 'Programme', ex: ['Exercice A', 'Exercice B', 'Exercice C'], note: 'Vidéos et dessins enregistrés par le cabinet.' },
      b2: { title: 'Bilan de fin · séance 12', vals: ['6 → 4 → 4', '80° → 95° → 100°', '14 → 18 → 17'], note: 'Mêmes champs, trois mesures : début, milieu, fin.' },
      syn: { title: 'Synthèse de fin de traitement', rows: ['Séances faites · 12', 'Absences · 2', 'Bilan · 3 mesures', 'Conclusion écrite'], to: 'Envoyée au médecin prescripteur : lien sécurisé ou papier.' },
      pdf: 'PDF',
      line1: 'La prescription devient un compteur ; le dossier se remplit.', note: 'Exemple construit : patient, dates et valeurs inventés.',
    },
    compteur: {
      title: 'Le compteur de séances', ts: 44,
      alt: 'En haut à gauche, un anneau de douze segments, un par séance prescrite, qui se remplit à mesure que les séances sont faites, avec au centre le nombre de séances faites sur 12. À droite, quatre compteurs : prescrites (12), faites, absences et restantes. Au milieu, les quatorze rendez-vous de la série, sur deux rangées : un rendez-vous passé porte une coche et le numéro de la séance faite ; les rendez-vous 4 et 9 sont des absences, marquées d’une croix rouge et reprogrammées en fin de série ; les autres sont à venir, en pointillés. En bas, ce que l’accueil voit sans compter de cases : le nombre de séances restantes, le bilan intermédiaire à la sixième séance, le signal « fin de série » quand il reste deux séances ou moins, puis « série terminée » à la douzième. Avec 12 rendez-vous passés : 10 séances faites, 2 absences, 2 restantes, et le signal de fin de série. Exemple construit : 12 séances prescrites, absences aux rendez-vous 4 et 9 ; ni une mesure, ni un nombre de séances à suivre.',
      header: 'Faites avancer les rendez-vous · exemple construit',
      lead: (v) => `${v} rendez-vous passé${pl(v, '', 's')} sur 14 · prescription de 12 séances`,
      ringLabel: 'séances faites',
      kinds: ['prescrites', 'faites', 'absences', 'restantes'],
      slotsTitle: 'Les 14 rendez-vous de la série · 2 absences reprogrammées',
      rdv: (n) => `RDV ${n}`, absent: 'absence', future: 'à venir',
      legend: 'Chiffre : séance faite · croix : absence · pointillés : à venir',
      memLabel: 'Ce que l’accueil voit, sans compter de cases',
      mem: memFr,
      line1: 'Le compteur répond à « combien m’en reste-t-il ? » sans calcul.', note: 'Exemple construit : 12 séances prescrites, absences aux RDV 4 et 9.',
    },
    agenda: {
      title: 'L’agenda : praticien et table', ts: 44,
      alt: 'Un agenda du jour en trois colonnes, une par ressource : table 1, table 2 et salle d’exercice, de 08:30 à 11:00 par demi-heure. Chaque rendez-vous porte le praticien (K1 en bleu, K2 en violet) et le patient (P-03, P-07, P-12…). Trois situations au choix. Annulation et absence : P-16 annule le rendez-vous de 10:30 en répondant au rappel à 08:05, le créneau est proposé à la liste d’attente et P-21 le prend à 08:20 ; P-12 ne vient pas à 09:30, son absence est comptée et la séance n’est pas décomptée de sa prescription. Même table : K2 veut poser P-19 sur la table 1 à 10:00, où K1 traite déjà P-05 ; le logiciel refuse et propose la table 2 ou la salle d’exercice à 10:00. Série de séances : le rendez-vous de P-07 à 09:00 fait partie d’une série de 12, posée en une fois le dimanche, le mardi et le jeudi à 09:00 sur quatre semaines ; aujourd’hui est la séance 5. En bas, ce que fait le logiciel dans chaque cas. Exemple construit : praticiens, patients, tables et heures inventés.',
      header: 'Choisissez une situation · K1, K2 : praticiens · exemple construit',
      lead: ['Une annulation remplie par la liste d’attente, et une absence comptée.', 'Deux praticiens veulent la même table à la même heure.', 'Une prescription de 12 séances posée en série, en une fois.'],
      cols: ['Table 1', 'Table 2', 'Salle d’exercice'],
      block: (k, p) => `${k} · ${p}`,
      absent: 'absence comptée', cancelled: 'annulé à 08:05', fromList: 'liste d’attente',
      refused: 'K2 · P-19 : refusé', proposed: 'proposé', serie: 'série · 5 sur 12',
      doTitle: 'Ce que fait le logiciel',
      steps: {
        absence: [['08:05', 'P-16 annule 10:30 en répondant au rappel'], ['08:20', 'P-21, sur la liste d’attente, prend le créneau'], ['09:40', 'P-12 absent à 09:30 : absence comptée, séance non décomptée']],
        conflit: [['refus', 'La table 1 est prise par K1 à 10:00'], ['choix', 'Proposé : table 2 ou salle d’exercice à 10:00'], ['règle', 'Il faut le praticien et la table libres à la fois']],
      },
      days: ['dim', 'mar', 'jeu'], week: (i) => `sem. ${i}`,
      serieLines: ['12 rendez-vous créés en une fois', 'dim, mar, jeu · 09:00 · K1 · table 1', 'Chaque créneau vérifié avant création', 'Rappel la veille de chaque rendez-vous'],
      line1: 'Un créneau libéré retourne à la liste d’attente, pas au vide.', note: 'Exemple construit : praticiens, patients, tables et heures inventés.',
    },
    bilan: {
      title: 'Le bilan, mesuré trois fois', ts: 44,
      alt: 'En haut, les champs du bilan choisis par le praticien : douleur (échelle de 0 à 10), amplitude (en degrés) et test fonctionnel (score du test), chacun mesuré au début, au milieu et à la fin. En dessous, trois petits graphiques qui se tracent, un par champ, avec trois points aux séances 1, 6 et 12. Douleur : 6, 4, 4. Amplitude : 80°, 95°, 100°. Test fonctionnel : 14, 18, 17. En bas, deux cases : le logiciel garde chaque mesure, sa date et son auteur, et trace la courbe ; il n’interprète pas, ne diagnostique pas et ne propose aucun traitement. Exemple construit : patient, champs et valeurs inventés ; ce ne sont ni des résultats ni des valeurs à attendre.',
      header: 'Valeurs inventées · exemple construit',
      lead: 'Le praticien choisit les champs ; le logiciel garde et trace les mesures.',
      fieldsTitle: 'Champs du bilan · choisis par le praticien',
      cols: ['Champ', 'Unité', 'Moments'],
      fields: [['Douleur', 'échelle de 0 à 10'], ['Amplitude', 'degrés'], ['Test fonctionnel', 'score du test']],
      moments: 'début · milieu · fin', marks: ['début', 'milieu', 'fin'], sess: ['S1', 'S6', 'S12'],
      fmt: [(v) => String(v), (v) => `${v}°`, (v) => String(v)],
      does: 'Il garde chaque mesure, sa date et son auteur, et trace la courbe.',
      doesnt: 'Il n’interprète pas, ne diagnostique pas, ne propose aucun traitement.',
      line1: 'Le praticien saisit et lit la courbe ; le logiciel la dessine.', note: 'Exemple construit : valeurs inventées ; S1, S6, S12 = séances 1, 6 et 12.',
    },
    programme: {
      title: 'Le programme à domicile', ts: 44,
      alt: 'À gauche, le téléphone du patient : « Mon programme · semaine », avec six exercices prévus, deux le lundi (exercice A, 3 × 10 ; exercice B, 2 × 15), deux le mercredi (exercice A ; exercice C, 3 × 8) et deux le samedi (exercice A ; exercice B). Un exercice coché porte une coche verte et la douleur notée par le patient après l’exercice, de 2 à 5 sur 10 ; un exercice non coché porte un cercle rouge et « pas coché ». À droite, ce que voit le praticien avant la prochaine séance : le nombre d’exercices cochés sur 6 et le pourcentage, une barre de six cases, la semaine en trois colonnes avec les notes de douleur, et le message du patient. En bas, trois points de construction : le rappel le jour prévu à 18:00, la coche gardée hors ligne puis envoyée, et les vidéos et dessins enregistrés par le cabinet. Au départ, quatre exercices sur six sont cochés (67 %). Exemple construit : exercices A, B et C, jours, répétitions et notes inventés ; aucun exercice réel n’est décrit.',
      header: 'Cochez ce que le patient a fait · exemple construit',
      lead: 'Le praticien a fixé le programme ; le patient coche sur son téléphone.',
      phoneTitle: 'Mon programme · semaine',
      days: ['Lundi', 'Mercredi', 'Samedi'], dayShort: ['lun', 'mer', 'sam'],
      L: { A: 'A', B: 'B', C: 'C' }, ex: (l) => `Exercice ${l}`, reps: (r) => r,
      done: (p) => `fait · douleur ${p}/10`, notDone: 'pas coché',
      proTitle: 'Avant la prochaine séance : ce que voit le praticien',
      count: (n) => `${n} / 6`, pct: (n) => `${pct(n)} %`,
      adhLabel: 'exercices cochés sur 6 prévus',
      chip: (L, p) => `${L} · ${p}/10`, chipOff: (L) => `${L} · —`,
      msgTitle: 'Message du patient', msgOn: '« Exercice C fait mercredi. »', msgOff: '« Exercice C pas fait mercredi. »',
      decides: 'Le logiciel montre ; le praticien décide de la suite.',
      infos: ['Rappel le jour prévu, à 18:00', 'Sans réseau, la coche attend', 'Vidéos et dessins du cabinet'],
      line1: 'Le praticien voit les coches avant la séance, pas après.', note: 'Exemple construit : exercices A, B, C, jours et notes inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Physiotherapy · Algeria · 2027', title: ['Physiotherapy software:', 'every session counts'], titleSize: 60, subtitle: ['Sessions prescribed, done, left; the assessment;', 'and the exercise programme on the patient’s phone'], ringLabel: 'sessions', rows: ['Prescribed', 'Done', 'Missed', 'Left'], flag: 'Series ending: assessment', phone: 'Programme', ex: ['Exercise A', 'Exercise B', 'Exercise C'] },
    parcours: {
      title: 'From prescription to summary', ts: 44,
      alt: 'On the left, six steps linked by a moving dotted line: prescription (12 sessions recorded), initial assessment (fields chosen by the practitioner), sessions (booked and counted), home programme (the practice’s exercises), final assessment (same fields, third reading) and summary (for the doctor). Each step lights up in turn, and on the right appears what the file holds at that moment: patient P-07’s prescription with 12 sessions, its date, the prescriber recorded in the file and the attached scan, then “counter created: 0 / 12”; the initial assessment with three fields (pain on a scale of 0 to 10: 6; range of motion in degrees: 80°; functional test: 14); twelve session boxes filling up, with the mid-way assessment at session 6; the patient’s phone with exercises A and B ticked and exercise C to do; the final assessment with three readings per field (6, 4, 4; 80°, 95°, 100°; 14, 18, 17); the PDF summary (sessions done, missed, assessment, conclusion written by the practitioner) sent to the prescribing doctor. Constructed example: patient, dates and values invented.',
      header: 'Six steps, one file · constructed example',
      lead: 'Each step lights up in turn; the file fills up.',
      stages: ['Prescription', 'Initial assessment', 'Sessions', 'Home programme', 'Final assessment', 'Summary'],
      subs: ['12 sessions recorded', 'practitioner’s fields', 'booked and counted', 'the practice’s exercises', 'same fields, 3rd reading', 'for the doctor'],
      presc: { title: 'Prescription · patient P-07', rows: [['Sessions prescribed', '12'], ['Prescription date', '02/12 (example)'], ['Prescriber', 'recorded in the file'], ['Document', 'scan attached']], badge: 'Counter created: 0 / 12' },
      b0: { title: 'Initial assessment · session 1', fields: [['Pain', 'scale 0 to 10', '6'], ['Range of motion', 'degrees', '80°'], ['Functional test', 'score', '14']], note: 'Entered by the practitioner; values invented.' },
      s: { title: 'Sessions · 12 prescribed', mid: 'Mid-way assessment at session 6', note: 'Each session done is counted off.' },
      p: { title: 'Between two sessions', phone: 'Programme', ex: ['Exercise A', 'Exercise B', 'Exercise C'], note: 'Videos and drawings recorded by the practice.' },
      b2: { title: 'Final assessment · session 12', vals: ['6 → 4 → 4', '80° → 95° → 100°', '14 → 18 → 17'], note: 'Same fields, three readings: start, middle, end.' },
      syn: { title: 'End-of-treatment summary', rows: ['Sessions done · 12', 'Missed · 2', 'Assessments · 3', 'Written conclusion'], to: 'Sent to the prescribing doctor: secure link or paper.' },
      pdf: 'PDF',
      line1: 'The prescription becomes a counter; the file fills up.', note: 'Constructed example: patient, dates and values invented.',
    },
    compteur: {
      title: 'The session counter', ts: 44,
      alt: 'At the top left, a ring of twelve segments, one per prescribed session, filling up as sessions are done, with the number of sessions done out of 12 in the centre. On the right, four counters: prescribed (12), done, missed and left. In the middle, the fourteen appointments of the series, on two rows: a past appointment carries a tick and the number of the session done; appointments 4 and 9 were missed, marked with a red cross and rebooked at the end of the series; the others are upcoming, dotted. At the bottom, what reception sees without counting boxes: the number of sessions left, the mid-way assessment at the sixth session, the “end of series” signal when two sessions or fewer are left, then “series finished” at the twelfth. With 12 appointments passed: 10 sessions done, 2 missed, 2 left, and the end-of-series signal. Constructed example: 12 sessions prescribed, appointments 4 and 9 missed; neither a measurement nor a number of sessions to follow.',
      header: 'Move the appointments forward · constructed example',
      lead: (v) => `${v} of 14 appointments passed · prescription of 12 sessions`,
      ringLabel: 'sessions done',
      kinds: ['prescribed', 'done', 'missed', 'left'],
      slotsTitle: 'The 14 appointments of the series · 2 missed, rebooked',
      rdv: (n) => `Appt ${n}`, absent: 'missed', future: 'upcoming',
      legend: 'Number: session done · cross: missed · dotted: upcoming',
      memLabel: 'What reception sees, without counting boxes',
      mem: memEn,
      line1: 'The counter answers “how many are left?” without any sums.', note: 'Constructed example: 12 sessions prescribed, appointments 4 and 9 missed.',
    },
    agenda: {
      title: 'The diary: practitioner and table', ts: 44,
      alt: 'A day’s diary in three columns, one per resource: table 1, table 2 and the exercise room, from 08:30 to 11:00 by half hour. Each appointment shows the practitioner (K1 in blue, K2 in purple) and the patient (P-03, P-07, P-12…). Three situations to choose from. Cancellation and no-show: P-16 cancels the 10:30 appointment by replying to the reminder at 08:05, the slot is offered to the waiting list and P-21 takes it at 08:20; P-12 does not come at 09:30, the no-show is counted and the session is not deducted from the prescription. Same table: K2 wants to put P-19 on table 1 at 10:00, where K1 is already treating P-05; the software refuses and offers table 2 or the exercise room at 10:00. Series of sessions: P-07’s 09:00 appointment is part of a series of 12, booked in one go on Sundays, Tuesdays and Thursdays at 09:00 over four weeks; today is session 5. At the bottom, what the software does in each case. Constructed example: practitioners, patients, tables and times invented.',
      header: 'Choose a situation · K1, K2: practitioners · constructed example',
      lead: ['A cancellation filled from the waiting list, and a no-show counted.', 'Two practitioners want the same table at the same time.', 'A prescription of 12 sessions booked as a series, in one go.'],
      cols: ['Table 1', 'Table 2', 'Exercise room'],
      block: (k, p) => `${k} · ${p}`,
      absent: 'no-show, counted', cancelled: 'cancelled 08:05', fromList: 'waiting list',
      refused: 'K2 · P-19: refused', proposed: 'offered', serie: 'series · 5 of 12',
      doTitle: 'What the software does',
      steps: {
        absence: [['08:05', 'P-16 cancels 10:30 by replying to the reminder'], ['08:20', 'P-21, on the waiting list, takes the slot'], ['09:40', 'P-12 missed 09:30: counted, session not deducted']],
        conflit: [['refused', 'Table 1 is taken by K1 at 10:00'], ['offered', 'Offered: table 2 or the exercise room at 10:00'], ['rule', 'Practitioner and table must both be free']],
      },
      days: ['Sun', 'Tue', 'Thu'], week: (i) => `wk ${i}`,
      serieLines: ['12 appointments created in one go', 'Sun, Tue, Thu · 09:00 · K1 · table 1', 'Each slot checked before it is created', 'Reminder the day before each one'],
      line1: 'A freed slot goes back to the waiting list, not to waste.', note: 'Constructed example: practitioners, patients, tables and times invented.',
    },
    bilan: {
      title: 'The assessment, measured three times', ts: 44,
      alt: 'At the top, the assessment fields chosen by the practitioner: pain (scale of 0 to 10), range of motion (in degrees) and a functional test (test score), each measured at the start, in the middle and at the end. Below, three small charts that draw themselves, one per field, with three points at sessions 1, 6 and 12. Pain: 6, 4, 4. Range of motion: 80°, 95°, 100°. Functional test: 14, 18, 17. At the bottom, two boxes: the software keeps each reading, its date and its author, and draws the curve; it does not interpret, diagnose or suggest any treatment. Constructed example: patient, fields and values invented; these are neither results nor values to expect.',
      header: 'Values invented · constructed example',
      lead: 'The practitioner picks the fields; the software stores and draws them.',
      fieldsTitle: 'Assessment fields · chosen by the practitioner',
      cols: ['Field', 'Unit', 'When'],
      fields: [['Pain', 'scale of 0 to 10'], ['Range of motion', 'degrees'], ['Functional test', 'test score']],
      moments: 'start · middle · end', marks: ['start', 'middle', 'end'], sess: ['S1', 'S6', 'S12'],
      fmt: [(v) => String(v), (v) => `${v}°`, (v) => String(v)],
      does: 'It keeps each reading, its date and its author, and draws the curve.',
      doesnt: 'It does not interpret, diagnose or suggest any treatment.',
      line1: 'The practitioner enters and reads; the software only draws.', note: 'Constructed example: values invented; S1, S6, S12 = sessions 1, 6, 12.',
    },
    programme: {
      title: 'The home programme', ts: 44,
      alt: 'On the left, the patient’s phone: “My programme · this week”, with six planned exercises, two on Monday (exercise A, 3 × 10; exercise B, 2 × 15), two on Wednesday (exercise A; exercise C, 3 × 8) and two on Saturday (exercise A; exercise B). A ticked exercise carries a green tick and the pain noted by the patient after the exercise, from 2 to 5 out of 10; an unticked one carries a red circle and “not ticked”. On the right, what the practitioner sees before the next session: the number of exercises ticked out of 6 and the percentage, a bar of six boxes, the week in three columns with the pain notes, and the patient’s message. At the bottom, three build points: the reminder on the planned day at 18:00, the tick kept offline then sent, and the videos and drawings recorded by the practice. At the start, four exercises out of six are ticked (67%). Constructed example: exercises A, B and C, days, repetitions and notes invented; no real exercise is described.',
      header: 'Tick what the patient did · constructed example',
      lead: 'The practitioner set the programme; the patient ticks on their phone.',
      phoneTitle: 'My programme · this week',
      days: ['Monday', 'Wednesday', 'Saturday'], dayShort: ['Mon', 'Wed', 'Sat'],
      L: { A: 'A', B: 'B', C: 'C' }, ex: (l) => `Exercise ${l}`, reps: (r) => r,
      done: (p) => `done · pain ${p}/10`, notDone: 'not ticked',
      proTitle: 'Before the next session: what the practitioner sees',
      count: (n) => `${n} / 6`, pct: (n) => `${pct(n)}%`,
      adhLabel: 'exercises ticked of 6 planned',
      chip: (L, p) => `${L} · ${p}/10`, chipOff: (L) => `${L} · —`,
      msgTitle: 'Message from the patient', msgOn: '“Exercise C done on Wednesday.”', msgOff: '“Exercise C not done on Wednesday.”',
      decides: 'The software shows; the practitioner decides what comes next.',
      infos: ['Reminder on the day, at 18:00', 'Offline: the tick is sent later', 'Videos and drawings by the practice'],
      line1: 'The practitioner sees the ticks before the session, not after.', note: 'Constructed example: exercises A, B, C, days and notes invented.',
    },
  },
  ar: {
    cover: { eyebrow: `العلاج الطبيعي · الجزائر · ${iso(2027)}`, title: ['برنامج عيادة العلاج الطبيعي:', 'كل حصة محسوبة'], titleSize: 52, subtitle: ['الحصص الموصوفة والمنجزة والمتبقية، والتقييم،', 'وبرنامج التمارين على هاتف المريض'], ringLabel: 'حصة', rows: ['الموصوفة', 'المنجزة', 'الغيابات', 'المتبقية'], flag: 'نهاية السلسلة قريبة', phone: 'البرنامج', ex: ['التمرين أ', 'التمرين ب', 'التمرين ج'] },
    parcours: {
      title: 'من الوصفة إلى الملخّص', ts: 44,
      alt: `على اليمين، ست مراحل يربطها خط منقَّط يتقدّم: الوصفة (${iso(12)} حصة مسجَّلة)، والتقييم الأولي (حقول يختارها المعالج)، والحصص (محجوزة ومحسوبة)، وبرنامج المنزل (تمارين العيادة)، والتقييم النهائي (الحقول نفسها، قياس ثالث)، والملخّص (للطبيب). كل مرحلة تضيء بدورها، وعلى اليسار يظهر ما يحويه الملف في تلك اللحظة: وصفة المريض ${iso('P-07')} بـ${iso(12)} حصة، وتاريخها، والطبيب الواصف مسجَّلاً في الملف، والنسخة الممسوحة المرفقة، ثم «أُنشئ العدّاد: ${iso('0 / 12')}»؛ والتقييم الأولي بثلاثة حقول (الألم على سلّم من ${iso(0)} إلى ${iso(10)}: ${iso(6)}؛ ومدى الحركة بالدرجات: ${iso('80°')}؛ واختبار وظيفي: ${iso(14)})؛ واثنتا عشرة خانة للحصص تمتلئ، مع التقييم المرحلي في الحصة ${iso(6)}؛ وهاتف المريض مع التمرينين أ وب مؤشَّرين والتمرين ج للإنجاز؛ والتقييم النهائي بثلاثة قياسات لكل حقل (${iso('6, 4, 4')}؛ ${iso('80°, 95°, 100°')}؛ ${iso('14, 18, 17')})؛ والملخّص بصيغة ${iso('PDF')} (الحصص المنجزة، والغيابات، والتقييم، وخلاصة يكتبها المعالج) يُرسَل إلى الطبيب الواصف. مثال مركّب: المريض والتواريخ والقيم مخترَعة.`,
      header: 'ست مراحل، ملف واحد · مثال مركّب',
      lead: 'كل مرحلة تضيء بدورها؛ والملف يمتلئ.',
      stages: ['الوصفة', 'التقييم الأولي', 'الحصص', 'برنامج المنزل', 'التقييم النهائي', 'الملخّص'],
      subs: [`${iso(12)} حصة مسجَّلة`, 'حقول يختارها المعالج', 'محجوزة ومحسوبة', 'تمارين العيادة', 'الحقول نفسها، قياس ثالث', 'للطبيب الواصف'],
      presc: { title: `الوصفة · المريض ${iso('P-07')}`, rows: [['الحصص الموصوفة', iso('12')], ['تاريخ الوصفة', `${iso('02/12')} (مثال)`], ['الطبيب الواصف', 'مسجَّل في الملف'], ['الوثيقة', 'نسخة ممسوحة مرفقة']], badge: `أُنشئ العدّاد: ${iso('0 / 12')}` },
      b0: { title: `التقييم الأولي · الحصة ${iso(1)}`, fields: [['الألم', `سلّم من ${iso(0)} إلى ${iso(10)}`, iso('6')], ['مدى الحركة', 'بالدرجات', iso('80°')], ['اختبار وظيفي', 'نقاط الاختبار', iso('14')]], note: 'يُدخلها المعالج؛ والقيم مخترَعة.' },
      s: { title: `الحصص · ${iso(12)} موصوفة`, mid: `تقييم مرحلي في الحصة ${iso(6)}`, note: 'كل حصة منجزة تُخصم من العدّاد.' },
      p: { title: 'بين حصتين', phone: 'البرنامج', ex: ['التمرين أ', 'التمرين ب', 'التمرين ج'], note: 'فيديوهات ورسوم تسجّلها العيادة.' },
      b2: { title: `التقييم النهائي · الحصة ${iso(12)}`, vals: [`${iso('6')} ← ${iso('4')} ← ${iso('4')}`, `${iso('80°')} ← ${iso('95°')} ← ${iso('100°')}`, `${iso('14')} ← ${iso('18')} ← ${iso('17')}`], note: 'الحقول نفسها، ثلاثة قياسات: البداية، والمنتصف، والنهاية.' },
      syn: { title: 'ملخّص نهاية العلاج', rows: [`الحصص المنجزة · ${iso(12)}`, `الغيابات · ${iso(2)}`, `التقييم · ${iso(3)} قياسات`, 'خلاصة يكتبها المعالج'], to: 'يُرسَل إلى الطبيب الواصف: رابط آمن أو ورقة.' },
      pdf: iso('PDF'),
      line1: 'الوصفة تصير عدّاداً؛ والملف يمتلئ.', note: 'مثال مركّب: المريض والتواريخ والقيم مخترَعة.',
    },
    compteur: {
      title: 'عدّاد الحصص', ts: 44,
      alt: `في الأعلى على اليمين، حلقة من اثني عشر جزءاً، جزء لكل حصة موصوفة، تمتلئ كلما أُنجزت الحصص، وفي وسطها عدد الحصص المنجزة من ${iso(12)}. وعلى اليسار، أربعة عدّادات: الموصوفة (${iso(12)})، والمنجزة، والغيابات، والمتبقية. وفي الوسط، مواعيد السلسلة الأربعة عشر، على صفّين: الموعد الذي مرّ يحمل علامة ورقم الحصة المنجزة؛ والموعدان ${iso(4)} و${iso(9)} غيابان، معلَّمان بعلامة × حمراء وأُعيدت برمجتهما في آخر السلسلة؛ والبقية قادمة، منقَّطة. وفي الأسفل، ما يراه الاستقبال دون عدّ الخانات: عدد الحصص المتبقية، والتقييم المرحلي في الحصة السادسة، وإشارة «نهاية السلسلة» حين تبقى حصتان أو أقل، ثم «السلسلة انتهت» في الحصة الثانية عشرة. مع ${iso(12)} موعداً مرّ: ${iso(10)} حصص منجزة، وغيابان، وحصتان متبقيتان، وإشارة نهاية السلسلة. مثال مركّب: ${iso(12)} حصة موصوفة، وغياب في الموعدين ${iso(4)} و${iso(9)}؛ ليس قياساً ولا عدد حصص يُتَّبع.`,
      header: 'قدّموا المواعيد · مثال مركّب',
      lead: (v) => `المواعيد التي مرّت: ${iso(v)} من ${iso(14)} · وصفة من ${iso(12)} حصة`,
      ringLabel: 'حصص منجزة',
      kinds: ['موصوفة', 'منجزة', 'غيابات', 'متبقية'],
      slotsTitle: `مواعيد السلسلة (${iso(14)}) · غيابان أُعيدت برمجتهما`,
      rdv: (n) => `موعد ${iso(n)}`, absent: 'غياب', future: 'قادم',
      legend: 'الرقم: حصة منجزة · العلامة ×: غياب · المنقَّط: قادم',
      memLabel: 'ما يراه الاستقبال، دون عدّ الخانات',
      mem: memAr,
      line1: 'العدّاد يجيب عن «كم بقي لي؟» دون حساب.', note: `مثال مركّب: ${iso(12)} حصة موصوفة، وغياب في الموعدين ${iso(4)} و${iso(9)}.`,
    },
    agenda: {
      title: 'جدول المواعيد: المعالج والطاولة', ts: 44,
      alt: `جدول مواعيد يوم في ثلاثة أعمدة، عمود لكل مورد: الطاولة ${iso(1)}، والطاولة ${iso(2)}، وقاعة التمارين، من ${iso('08:30')} إلى ${iso('11:00')} كل نصف ساعة. كل موعد يحمل المعالج (${iso('K1')} بالأزرق، ${iso('K2')} بالبنفسجي) والمريض (${iso('P-03')}، ${iso('P-07')}، ${iso('P-12')}…). ثلاث حالات للاختيار. إلغاء وغياب: يلغي ${iso('P-16')} موعد ${iso('10:30')} بالردّ على التذكير في ${iso('08:05')}، فيُقترح الموعد على قائمة الانتظار ويأخذه ${iso('P-21')} في ${iso('08:20')}؛ ولا يأتي ${iso('P-12')} في ${iso('09:30')}، فيُحسب غيابه ولا تُخصم الحصة من وصفته. الطاولة نفسها: يريد ${iso('K2')} وضع ${iso('P-19')} على الطاولة ${iso(1)} في ${iso('10:00')}، حيث يعالج ${iso('K1')} المريض ${iso('P-05')}؛ فيرفض البرنامج ويقترح الطاولة ${iso(2)} أو قاعة التمارين في ${iso('10:00')}. سلسلة حصص: موعد ${iso('P-07')} في ${iso('09:00')} جزء من سلسلة من ${iso(12)} حصة، بُرمجت دفعة واحدة أيام الأحد والثلاثاء والخميس في ${iso('09:00')} طوال أربعة أسابيع؛ واليوم هي الحصة ${iso(5)}. وفي الأسفل، ما يفعله البرنامج في كل حالة. مثال مركّب: المعالجون والمرضى والطاولات والساعات مخترَعة.`,
      header: `اختاروا حالة · ${iso('K1')} و${iso('K2')}: معالجان · مثال مركّب`,
      lead: ['إلغاء تملؤه قائمة الانتظار، وغياب يُحسب.', 'معالجان يريدان الطاولة نفسها في الساعة نفسها.', `وصفة من ${iso(12)} حصة تُبرمَج سلسلةً، دفعة واحدة.`],
      cols: [`الطاولة ${iso(1)}`, `الطاولة ${iso(2)}`, 'قاعة التمارين'],
      block: (k, p) => `${iso(k)} · ${iso(p)}`,
      absent: 'غياب محسوب', cancelled: `أُلغي ${iso('08:05')}`, fromList: 'من قائمة الانتظار',
      refused: `${iso('K2')} · ${iso('P-19')}: مرفوض`, proposed: 'مقترَح', serie: `سلسلة · ${iso('5/12')}`,
      doTitle: 'ما يفعله البرنامج',
      steps: {
        absence: [['08:05', `${iso('P-16')} يلغي موعد ${iso('10:30')} بالردّ على التذكير`], ['08:20', `${iso('P-21')}، من قائمة الانتظار، يأخذ الموعد`], ['09:40', `${iso('P-12')} غائب في ${iso('09:30')}: الغياب محسوب، والحصة لا تُخصم`]],
        conflit: [['رفض', `الطاولة ${iso(1)} يشغلها ${iso('K1')} في ${iso('10:00')}`], ['اقتراح', `المقترَح: الطاولة ${iso(2)} أو قاعة التمارين في ${iso('10:00')}`], ['قاعدة', 'يجب أن يكون المعالج والطاولة متاحين معاً']],
      },
      days: ['الأحد', 'الثلاثاء', 'الخميس'], week: (i) => `أسبوع ${iso(i)}`,
      serieLines: [`${iso(12)} موعداً تُنشأ دفعة واحدة`, `الأحد والثلاثاء والخميس · ${iso('09:00')}`, 'كل موعد يُتحقَّق منه قبل إنشائه', 'تذكير عشية كل موعد'],
      line1: 'الموعد المحرَّر يعود إلى قائمة الانتظار، لا إلى الفراغ.', note: 'مثال مركّب: المعالجون والمرضى والطاولات والساعات مخترَعة.',
    },
    bilan: {
      title: 'التقييم، مقيساً ثلاث مرات', ts: 44,
      alt: `في الأعلى، حقول التقييم التي يختارها المعالج: الألم (سلّم من ${iso(0)} إلى ${iso(10)})، ومدى الحركة (بالدرجات)، واختبار وظيفي (نقاط الاختبار)، وكل منها يُقاس في البداية والمنتصف والنهاية. وتحتها ثلاثة رسوم بيانية صغيرة تُرسم، رسم لكل حقل، بثلاث نقاط في الحصص ${iso(1)} و${iso(6)} و${iso(12)}. الألم: ${iso('6, 4, 4')}. مدى الحركة: ${iso('80°, 95°, 100°')}. الاختبار الوظيفي: ${iso('14, 18, 17')}. وفي الأسفل، خانتان: البرنامج يحفظ كل قياس وتاريخه ومن أدخله، ويرسم المنحنى؛ ولا يفسّر، ولا يشخّص، ولا يقترح أي علاج. مثال مركّب: المريض والحقول والقيم مخترَعة؛ ليست نتائج ولا قيماً تُنتظَر.`,
      header: 'قيم مخترَعة · مثال مركّب',
      lead: 'المعالج يختار الحقول؛ والبرنامج يحفظ القياسات ويرسمها.',
      fieldsTitle: 'حقول التقييم · يختارها المعالج',
      cols: ['الحقل', 'الوحدة', 'متى يُقاس'],
      fields: [['الألم', `سلّم من ${iso(0)} إلى ${iso(10)}`], ['مدى الحركة', 'بالدرجات'], ['اختبار وظيفي', 'نقاط الاختبار']],
      moments: 'البداية · المنتصف · النهاية', marks: ['البداية', 'المنتصف', 'النهاية'], sess: [`ح${iso(1)}`, `ح${iso(6)}`, `ح${iso(12)}`],
      fmt: [(v) => iso(v), (v) => iso(`${v}°`), (v) => iso(v)],
      does: 'يحفظ كل قياس، وتاريخه، ومن أدخله، ويرسم المنحنى.',
      doesnt: 'لا يفسّر، ولا يشخّص، ولا يقترح أي علاج.',
      line1: 'المعالج يُدخل القيم ويقرأ المنحنى؛ والبرنامج يرسمه فقط.', note: `مثال مركّب: القيم مخترَعة؛ ح${iso(1)} وح${iso(6)} وح${iso(12)} = الحصص ${iso(1)} و${iso(6)} و${iso(12)}.`,
    },
    programme: {
      title: 'برنامج التمارين في المنزل', ts: 44,
      alt: `على اليمين، هاتف المريض: «برنامجي · الأسبوع»، فيه ستة تمارين مبرمَجة، اثنان يوم الاثنين (التمرين أ، ${iso('3 × 10')}؛ والتمرين ب، ${iso('2 × 15')})، واثنان يوم الأربعاء (التمرين أ؛ والتمرين ج، ${iso('3 × 8')})، واثنان يوم السبت (التمرين أ؛ والتمرين ب). التمرين المؤشَّر يحمل علامة خضراء والألم الذي سجّله المريض بعد التمرين، من ${iso(2)} إلى ${iso(5)} من ${iso(10)}؛ والتمرين غير المؤشَّر يحمل دائرة حمراء و«لم يُؤشَّر». وعلى اليسار، ما يراه المعالج قبل الحصة القادمة: عدد التمارين المؤشَّرة من ${iso(6)} والنسبة، وشريط من ست خانات، والأسبوع في ثلاثة أعمدة مع ملاحظات الألم، ورسالة المريض. وفي الأسفل، ثلاث نقاط بناء: التذكير في اليوم المبرمَج على الساعة ${iso('18:00')}، والعلامة المحفوظة دون شبكة ثم المرسَلة، والفيديوهات والرسوم التي تسجّلها العيادة. في البداية، أربعة تمارين من ستة مؤشَّرة (${iso('67%')}). مثال مركّب: التمارين أ وب وج، والأيام والتكرارات والملاحظات مخترَعة؛ ولا يوصف أي تمرين حقيقي.`,
      header: 'أشّروا ما أنجزه المريض · مثال مركّب',
      lead: 'المعالج حدّد البرنامج؛ والمريض يؤشّر على هاتفه.',
      phoneTitle: 'برنامجي · الأسبوع',
      days: ['الاثنين', 'الأربعاء', 'السبت'], dayShort: ['الاثنين', 'الأربعاء', 'السبت'],
      L: { A: 'أ', B: 'ب', C: 'ج' }, ex: (l) => `التمرين ${l}`, reps: (r) => iso(r),
      done: (p) => `أُنجز · الألم ${iso(`${p}/10`)}`, notDone: 'لم يُؤشَّر',
      proTitle: 'قبل الحصة القادمة: ما يراه المعالج',
      count: (n) => iso(`${n} / 6`), pct: (n) => iso(`${pct(n)}%`),
      adhLabel: `تمارين مؤشَّرة من ${iso(6)} مبرمَجة`,
      chip: (L, p) => `${L} · ${iso(`${p}/10`)}`, chipOff: (L) => `${L} · —`,
      msgTitle: 'رسالة المريض', msgOn: '«أنجزت التمرين ج يوم الأربعاء.»', msgOff: '«لم أنجز التمرين ج يوم الأربعاء.»',
      decides: 'البرنامج يُظهر؛ والمعالج يقرّر ما يلي.',
      infos: [`تذكير في اليوم المبرمَج، ${iso('18:00')}`, 'دون شبكة: العلامة تُرسَل لاحقاً', 'فيديوهات ورسوم العيادة'],
      line1: 'يرى المعالج العلامات قبل الحصة، لا بعدها.', note: 'مثال مركّب: التمارين أ وب وج، والأيام والملاحظات مخترَعة.',
    },
  },
};
