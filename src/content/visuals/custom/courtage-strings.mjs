// Words drawn inside the figures of courtage.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one insurance brokerage office: the
// client C-0412 and its three spellings, the insurers "A" to "D", the policy numbers, the receipts Q-2207 to Q-2233,
// the statement B-03, the claim file S-0457, the dates, the delays of the reminders and the counts of lines are
// invented for the drawings. None of them is a measurement, a norm or a rule of the profession. No amount of money,
// no percentage, no commission rate, no law and no insurance product is given: delays, channels and the list of
// documents asked for a claim are settings that the office enters.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const plE = (n) => (n === 1 ? '' : 's');
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);

// the seven positions of the range in the reminders figure, in days relative to the renewal date (constructed)
export const DAYS = [-60, -45, -30, -15, -7, 0, 5];
const dFr = (d) => (d === 0 ? 'J0' : d < 0 ? `J${d}` : `J+${d}`);
const dEn = (d) => (d === 0 ? 'D0' : d < 0 ? `D${d}` : `D+${d}`);
const dAr = (d) => (d === 0 ? 'يوم الاستحقاق' : d < 0 ? `قبل ${iso(-d)} ${-d > 10 ? 'يوماً' : 'أيام'}` : `بعد ${iso(d)} أيام`);
const tAr = (d) => iso(d > 0 ? `+${d}` : String(d));

const LOG = {
  fr: ['J-60 · 6 rappels programmés pour ce contrat', 'J-45 09:00 · tâche créée pour le chargé du client', 'J-30 09:00 · SMS envoyé au client, automatique', 'J-15 11:20 · appel noté : « veut un 2e devis »', 'J-7 09:00 · 2e message et alerte au responsable', 'J0 00:05 · état « échu, non renouvelé »', 'J+5 08:00 · sur la liste à relancer, motif à saisir'],
  en: ['D-60 · 6 reminders scheduled for this contract', 'D-45 09:00 · task created for the account manager', 'D-30 09:00 · SMS sent to the client, automatic', 'D-15 11:20 · call noted: “wants a 2nd quote”', 'D-7 09:00 · 2nd message and alert to the office head', 'D0 00:05 · state “expired, not renewed”', 'D+5 08:00 · on the follow-up list, reason to enter'],
  ar: [`${tAr(-60)} · ستة تذكيرات مبرمجة لهذا العقد`, `${tAr(-45)} ${iso('09:00')} · مهمة أُنشئت للمكلَّف بالزبون`, `${tAr(-30)} ${iso('09:00')} · رسالة ${iso('SMS')} إلى الزبون، آلياً`, `${tAr(-15)} ${iso('11:20')} · مكالمة مسجَّلة: «يريد عرضاً ثانياً»`, `${tAr(-7)} ${iso('09:00')} · رسالة ثانية وتنبيه المسؤول`, `${tAr(0)} ${iso('00:05')} · الحالة «منتهٍ، غير مجدَّد»`, `${tAr(5)} ${iso('08:00')} · في قائمة المتابعة، والسبب يُدخَل`],
};

export const CONTROLS = {
  fr: {
    echeances: { label: 'Jours avant l’échéance', format: (v) => dFr(DAYS[v]),
      done: ['la tâche « préparer le renouvellement » (J-45)', 'le message au client (J-30)', 'l’appel du chargé, avec son résultat (J-15)', 'le 2e message et l’alerte au responsable (J-7)', 'le passage à l’état « échu » (J0)', 'l’entrée sur la liste à relancer (J+5)'],
      say(v) {
        const d = DAYS[v]; const day = d === 0 ? 'Jour de l’échéance (J0)' : d < 0 ? `${-d} jours avant l’échéance (${dFr(d)})` : `${d} jours après l’échéance (${dFr(d)})`;
        const a = v ? `${v} rappel${pl(v, '', 's')} fait${pl(v, '', 's')} sur 6 : ${listFr(this.done.slice(0, v))}.` : 'Aucun rappel encore : les six sont programmés depuis l’enregistrement du contrat.';
        const b = v < 6 ? ` Prochain : ${this.done[v]}.` : ' Tous les rappels sont passés ; le contrat attend un motif de clôture ou une relance.';
        return `${day}. ${a}${b} Dernière ligne du journal : ${LOG.fr[v]}. Les délais, les canaux (SMS, e-mail, messagerie) et les destinataires sont des réglages de votre cabinet, par branche ou par client ; chaque envoi est noté avec sa date, son canal et son auteur, une personne ou « automatique ». Exemple construit : contrat, dates et délais inventés.`;
      } },
    quittance: { label: 'État de la quittance', options: ['Émise', 'Encaissée', 'Reversée', 'En retard'],
      say: {
        emise: 'Émise. La compagnie A a émis la quittance Q-2207 pour la police A-77310. Dans le logiciel, elle est rattachée au contrat et au client, avec sa période et sa date de paiement, et son état est « émise » : le client reçoit un avis, et un rappel part avant la date si vous le voulez. Exemple construit : numéros et dates inventés ; aucun montant.',
        encaissee: 'Encaissée. Le client a payé au cabinet le 03/03, par chèque : la personne qui a reçu le paiement l’a noté, avec la date et le moyen. La quittance passe à « encaissée », et le logiciel la place sur le prochain bordereau de reversement de la compagnie A. Si votre cabinet n’encaisse pas lui-même, cet état devient « payée à la compagnie », noté quand l’information arrive. Exemple construit : numéros et dates inventés ; aucun montant.',
        reversee: 'Reversée. La quittance figure sur le bordereau B-03 envoyé à la compagnie A le 10/03. Elle reste « reversée » jusqu’à ce que sa ligne soit retrouvée dans le relevé de la compagnie ; elle passe alors à « rapprochée ». Exemple construit : numéros et dates inventés ; aucun montant.',
        retard: 'En retard. La date de paiement est passée depuis 12 jours sans paiement noté. La quittance apparaît dans la liste des quittances en retard ; une relance part au client par son canal, elle est notée au journal, et le responsable est prévenu. La suite (nouveau rappel, échange avec la compagnie) suit les règles de votre cabinet ; le logiciel les trace, il ne les fixe pas. Exemple construit : numéros, dates et délais inventés ; aucun montant.',
      } },
    sinistre: { label: 'Pièces reçues', options: ['Déclaration', 'Constat', 'Photos', 'Permis', 'Carte grise', 'Devis'],
      names: { declaration: 'la déclaration', constat: 'le constat', photos: 'les photos des dégâts', permis: 'le permis de conduire', carte: 'la carte grise', devis: 'le devis de réparation' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `${n} pièce${pl(n, '', 's')} sur 6 dans le dossier S-0457 : ${listFr(on.map((k) => this.names[k]))}.` : 'Aucune pièce reçue dans le dossier S-0457 : seule la déclaration d’ouverture est notée.';
        const b = off.length ? ` Manque${pl(off.length, '', 'nt')} : ${listFr(off.map((k) => this.names[k]))}. La transmission à la compagnie A reste bloquée ; le client reçoit par lien la liste de ce qui manque, et envoie une photo depuis son téléphone.` : ' Le dossier est complet : il peut être transmis à la compagnie A, et l’envoi sera noté au journal.';
        return `${a}${b} La liste des pièces est un réglage par type de sinistre, que le cabinet saisit selon ce que demande chaque compagnie ; le logiciel ne la fixe pas. Exemple construit : pièces, dates et numéros inventés.`;
      } },
  },
  en: {
    echeances: { label: 'Days before renewal', format: (v) => dEn(DAYS[v]),
      done: ['the task “prepare the renewal” (D-45)', 'the message to the client (D-30)', 'the account manager’s call, with its outcome (D-15)', 'the 2nd message and the alert to the office head (D-7)', 'the switch to the state “expired” (D0)', 'the entry on the follow-up list (D+5)'],
      say(v) {
        const d = DAYS[v]; const day = d === 0 ? 'Renewal day (D0)' : d < 0 ? `${-d} days before the renewal date (${dEn(d)})` : `${d} days after the renewal date (${dEn(d)})`;
        const a = v ? `${v} of 6 reminder${plE(v)} done: ${listEn(this.done.slice(0, v))}.` : 'No reminder yet: all six have been scheduled since the contract was recorded.';
        const b = v < 6 ? ` Next: ${this.done[v]}.` : ' Every reminder has passed; the contract waits for a closing reason or a follow-up.';
        return `${day}. ${a}${b} Last line of the log: ${LOG.en[v]}. Delays, channels (SMS, email, messaging) and recipients are your office’s settings, per line of business or per client; each message is recorded with its date, its channel and its author, a person or “automatic”. Constructed example: contract, dates and delays invented.`;
      } },
    quittance: { label: 'Receipt state', options: ['Issued', 'Collected', 'Passed on', 'Late'],
      say: {
        emise: 'Issued. Insurer A has issued premium receipt Q-2207 for policy A-77310. In the software, it is linked to the contract and the client, with its period and its payment date, and its state is “issued”: the client receives a notice, and a reminder goes out before the date if you want one. Constructed example: numbers and dates invented; no amounts.',
        encaissee: 'Collected. The client paid at the office on 03/03, by cheque: the person who received the payment recorded it, with the date and the method. The receipt turns “collected”, and the software puts it on insurer A’s next remittance statement. If your office does not collect premiums itself, this state becomes “paid to the insurer”, recorded when the information arrives. Constructed example: numbers and dates invented; no amounts.',
        reversee: 'Passed on. The receipt is on statement B-03 sent to insurer A on 10/03. It stays “passed on” until its line is found in the insurer’s own statement; it then turns “reconciled”. Constructed example: numbers and dates invented; no amounts.',
        retard: 'Late. The payment date passed 12 days ago with no payment recorded. The receipt appears on the list of late receipts; a reminder goes to the client on their channel, it is recorded in the log, and the office head is told. What happens next (another reminder, a word with the insurer) follows your office’s rules; the software traces them, it does not set them. Constructed example: numbers, dates and delays invented; no amounts.',
      } },
    sinistre: { label: 'Documents received', options: ['Claim form', 'Joint report', 'Photos', 'Licence', 'Registration', 'Repair quote'],
      names: { declaration: 'the claim form', constat: 'the joint accident report', photos: 'photos of the damage', permis: 'the driving licence', carte: 'the vehicle registration', devis: 'the repair quote' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `${n} of 6 document${plE(n)} in claim file S-0457: ${listEn(on.map((k) => this.names[k]))}.` : 'No document received in claim file S-0457: only the opening of the claim is recorded.';
        const b = off.length ? ` Missing: ${listEn(off.map((k) => this.names[k]))}. Sending the file to insurer A stays blocked; the client receives the list of what is missing through a link, and sends a photo from their phone.` : ' The file is complete: it can be sent to insurer A, and the sending will be recorded in the log.';
        return `${a}${b} The list of documents is a setting per type of claim, which the office enters according to what each insurer asks for; the software does not set it. Constructed example: documents, dates and numbers invented.`;
      } },
  },
  ar: {
    echeances: { label: 'الأيام قبل الاستحقاق', format: (v) => tAr(DAYS[v]),
      done: [`مهمة «تحضير التجديد» (${dAr(-45)})`, `الرسالة إلى الزبون (${dAr(-30)})`, `مكالمة المكلَّف ونتيجتها (${dAr(-15)})`, `الرسالة الثانية وتنبيه المسؤول (${dAr(-7)})`, 'الانتقال إلى حالة «منتهٍ» (يوم الاستحقاق)', `الدخول في قائمة المتابعة (${dAr(5)})`],
      say(v) {
        const d = DAYS[v]; const day = d === 0 ? 'يوم الاستحقاق' : d < 0 ? `${dAr(d)} من تاريخ الاستحقاق` : `${dAr(d)} من تاريخ الاستحقاق`;
        const a = v ? `التذكيرات المنجزة: ${iso(v)} من ${iso(6)}، وهي ${listAr(this.done.slice(0, v))}.` : 'لا تذكير بعد: التذكيرات الستة مبرمجة منذ تسجيل العقد.';
        const b = v < 6 ? ` والتالي: ${this.done[v]}.` : ' مرّت كل التذكيرات؛ والعقد ينتظر سبب إغلاق أو متابعة.';
        return `${day}. ${a}${b} آخر سطر في السجلّ: ${LOG.ar[v]}. والمهل والقنوات (${iso('SMS')}، والبريد الإلكتروني، والمراسلة) والمستلمون إعدادات يضبطها مكتبكم، حسب الفرع أو حسب الزبون؛ وكل إرسال يُسجَّل بتاريخه وقناته وصاحبه، شخصاً كان أو «آلياً». مثال مركّب: العقد والتواريخ والمهل مخترَعة.`;
      } },
    quittance: { label: 'حالة وصل القسط', options: ['صادر', 'محصَّل', 'محوَّل', 'متأخر'],
      say: {
        emise: `صادر. أصدرت الشركة ${iso('A')} وصل القسط ${iso('Q-2207')} للوثيقة ${iso('A-77310')}. وفي البرنامج، يُربط الوصل بالعقد وبالزبون، مع فترته وتاريخ دفعه، وحالته «صادر»: يتلقّى الزبون إشعاراً، ويُرسَل تذكير قبل التاريخ إن أردتم. مثال مركّب: الأرقام والتواريخ مخترَعة؛ ولا مبالغ.`,
        encaissee: `محصَّل. دفع الزبون في المكتب يوم ${iso('03/03')}، بصكّ: سجّل الشخص الذي قبض الدفعة ذلك، مع التاريخ والوسيلة. فيصير الوصل «محصَّلاً»، ويضعه البرنامج في كشف التحويل القادم إلى الشركة ${iso('A')}. وإن كان مكتبكم لا يحصّل الأقساط بنفسه، تصير هذه الحالة «مدفوع للشركة»، وتُسجَّل حين تصل المعلومة. مثال مركّب: الأرقام والتواريخ مخترَعة؛ ولا مبالغ.`,
        reversee: `محوَّل. الوصل مدرج في الكشف ${iso('B-03')} المرسَل إلى الشركة ${iso('A')} يوم ${iso('10/03')}. ويبقى «محوَّلاً» إلى أن يوجد سطره في كشف الشركة نفسها؛ فيصير عندئذ «مطابَقاً». مثال مركّب: الأرقام والتواريخ مخترَعة؛ ولا مبالغ.`,
        retard: `متأخر. مرّ تاريخ الدفع منذ ${iso(12)} يوماً دون تسجيل أي دفعة. فيظهر الوصل في قائمة الوصولات المتأخرة؛ وتُرسَل إلى الزبون رسالة تذكير بقناته، وتُسجَّل في السجلّ، ويُنبَّه المسؤول. وما يلي ذلك (تذكير جديد، أو تواصل مع الشركة) يتبع قواعد مكتبكم؛ والبرنامج يتتبّعها ولا يحدّدها. مثال مركّب: الأرقام والتواريخ والمهل مخترَعة؛ ولا مبالغ.`,
      } },
    sinistre: { label: 'الوثائق المستلمة', options: ['التصريح', 'المحضر الودّي', 'الصور', 'رخصة السياقة', 'البطاقة الرمادية', 'تقدير الإصلاح'],
      names: { declaration: 'التصريح', constat: 'المحضر الودّي', photos: 'صور الأضرار', permis: 'رخصة السياقة', carte: 'البطاقة الرمادية', devis: 'تقدير الإصلاح' },
      say(st, items) {
        const on = items.filter((k) => st[k]); const off = items.filter((k) => !st[k]); const n = on.length;
        const a = n ? `الوثائق في ملف الحادث ${iso('S-0457')}: ${iso(n)} من ${iso(6)}، وهي ${listAr(on.map((k) => this.names[k]))}.` : `لا وثيقة مستلمة في ملف الحادث ${iso('S-0457')}: لم يُسجَّل إلا فتح الملف.`;
        const b = off.length ? ` والناقص: ${listAr(off.map((k) => this.names[k]))}. ويبقى إرسال الملف إلى الشركة ${iso('A')} موقوفاً؛ ويتلقّى الزبون عبر رابط قائمة ما ينقص، ويرسل صورة من هاتفه.` : ` الملف كامل: يمكن إرساله إلى الشركة ${iso('A')}، وسيُسجَّل الإرسال في السجلّ.`;
        return `${a}${b} وقائمة الوثائق إعداد لكل نوع من الحوادث، يُدخله المكتب حسب ما تطلبه كل شركة؛ والبرنامج لا يحدّدها. مثال مركّب: الوثائق والتواريخ والأرقام مخترَعة.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Courtage d’assurance · Algérie · 2027', title: ['Logiciel courtier assurance :', 'aucune échéance oubliée'], titleSize: 56, subtitle: ['Le portefeuille, les échéances, les quittances,', 'les bordereaux et les sinistres, au même endroit'], client: 'Client C-0412', rows: [['A', 'Auto · 14/03'], ['B', 'Habitation · 02/06'], ['C', 'Santé · 30/09'], ['D', 'Voyage · 11/11']], due: 'Échéance 14/03', ticks: ['J-45', 'J-30', 'J-15', 'J0'], sent: '3 rappels envoyés', receipt: 'Quittance Q-2207', stamps: ['Émise', 'Encaissée', 'Reversée'] },
    portefeuille: {
      title: 'Un client, une fiche, tous ses contrats', ts: 44,
      alt: 'À gauche, trois saisies du même client faites à trois endroits : « BENALI Karim » dans un tableur, « Benali K. » dans un carnet, « Ben Ali Karim » dans un téléphone. Elles s’entourent d’or l’une après l’autre, puis une étiquette dit « même téléphone : une fiche ». À droite apparaît la fiche client C-0412 : Karim Benali, un téléphone vérifié, les autres orthographes gardées, quatre contrats chez quatre compagnies. En dessous, les quatre contrats se rangent un par un sous la fiche : Auto chez la compagnie A, police A-77310, échéance le 14/03, à renouveler ; Habitation chez la compagnie B, échéance le 02/06 ; Santé chez la compagnie C, échéance le 30/09 ; Voyage chez la compagnie D, échéance le 11/11, ces trois-là en cours. En bas, la prochaine échéance et ses rappels programmés. Exemple construit : noms, numéros, compagnies et dates inventés.',
      header: 'Trois saisies deviennent une fiche · exemple construit',
      lead: 'Les doublons se retrouvent ; les contrats se rangent sous le même client.',
      srcTitle: 'Avant : trois saisies',
      sources: [['BENALI Karim', 'tableur'], ['Benali K.', 'carnet'], ['Ben Ali Karim', 'téléphone']],
      match: 'Même téléphone : une fiche',
      mergedTitle: 'Fiche client C-0412',
      mergedRows: ['Karim Benali', 'Un téléphone, vérifié', 'Autres orthographes gardées', '4 contrats, 4 compagnies'],
      contracts: [
        { cie: 'Cie A', branch: 'Auto', pol: 'Police A-77310', due: 'Échéance 14/03', state: 'à renouveler', hot: true },
        { cie: 'Cie B', branch: 'Habitation', pol: 'Police B-20418', due: 'Échéance 02/06', state: 'en cours' },
        { cie: 'Cie C', branch: 'Santé', pol: 'Police C-55210', due: 'Échéance 30/09', state: 'en cours' },
        { cie: 'Cie D', branch: 'Voyage', pol: 'Police D-09071', due: 'Échéance 11/11', state: 'en cours' },
      ],
      next: 'Prochaine échéance : 14/03 · Auto · Cie A · 6 rappels programmés',
      line1: 'Le client existe une fois ; ses contrats se rangent sous lui.', note: 'Exemple construit : noms, numéros, compagnies et dates inventés.',
    },
    echeances: {
      title: 'Les rappels avant l’échéance', ts: 44,
      alt: 'En haut, le contrat Auto, police A-77310, compagnie A, échéance le 14/03, avec son état (en cours, à renouveler ou échu). Une frise va de J-60 à J+5, où J est le jour de l’échéance ; six rappels y sont posés, numérotés : J-45 une tâche « préparer le renouvellement » pour le chargé du client, J-30 un message au client par son canal, J-15 un appel du chargé dont le résultat est noté, J-7 un deuxième message et une alerte au responsable du cabinet, J0 le passage à l’état « échu » s’il n’y a pas de renouvellement, J+5 l’entrée sur la liste à relancer avec un motif à saisir. Un curseur doré marque aujourd’hui ; les rappels passés s’allument et la liste en dessous passe de « prévu » à « fait ». En bas, la dernière ligne du journal. Au départ, le curseur est à J-30 : deux rappels faits sur six. Exemple construit : contrat, délais, canaux et dates inventés ; ce sont des réglages.',
      header: 'Faites avancer les jours · J = jour de l’échéance · exemple construit',
      lead: (v) => `Aujourd’hui : ${dFr(DAYS[v])} · échéance le 14/03 · police A-77310`,
      contract: 'Auto · police A-77310 · Cie A · échéance 14/03',
      states: ['en cours', 'à renouveler', 'échu'],
      today: 'aujourd’hui',
      ticks: DAYS.map(dFr),
      rulesTitle: 'Les rappels de ce contrat',
      rules: ['J-45 · Tâche : préparer le renouvellement', 'J-30 · Message au client, par son canal', 'J-15 · Appel du chargé, résultat noté', 'J-7 · 2e message, alerte au responsable', 'J0 · Sans renouvellement : état « échu »', 'J+5 · Liste à relancer, motif demandé'],
      pending: 'prévu', done: 'fait',
      progress: (v) => `Rappels faits : ${v} sur 6${v < 6 ? ` · prochain : ${dFr(DAYS[v + 1])}` : ''}`,
      logTag: 'Journal',
      log: LOG.fr,
      line1: 'Chaque rappel a une date, un destinataire, un canal et une trace.', note: 'Exemple construit : délais, canaux et dates inventés ; des réglages.',
    },
    quittance: {
      title: 'Où en est la quittance ?', ts: 44,
      alt: 'Trois colonnes : le client, le cabinet, la compagnie A. La quittance Q-2207 de la police A-77310 est posée dans la colonne où elle se trouve, avec un tampon qui dit son état et sa date ; sous chaque colonne, une ligne d’état. Deux flèches relient les colonnes : le paiement du client au cabinet, puis le reversement du cabinet à la compagnie ; elles s’allument quand l’étape est faite. Quatre situations au choix : émise le 14/02 et à encaisser ; encaissée le 03/03 par chèque et à reverser ; reversée le 10/03 sur le bordereau B-03 et à rapprocher ; en retard de 12 jours, relance envoyée. En bas, la chaîne des états (émise, encaissée, reversée, rapprochée, et la branche « en retard ») avec l’état courant en couleur, et ce que fait le logiciel. Exemple construit : numéros et dates inventés ; aucun montant.',
      header: 'Choisissez un état · quittance Q-2207 · exemple construit',
      lead: { emise: 'Émise par la Cie A, reçue au cabinet : elle attend le paiement du client.', encaissee: 'Le client a payé au cabinet : la quittance attend d’être reversée.', reversee: 'Reversée à la Cie A sur le bordereau B-03 : elle attend le rapprochement.', retard: 'La date de paiement est passée : la quittance passe en retard.' },
      lanes: ['Client', 'Votre cabinet', 'Cie A'],
      token: 'Q-2207',
      stamp: { emise: 'Émise 14/02', encaissee: 'Encaissée 03/03', reversee: 'Reversée 10/03', retard: 'Retard · 12 j' },
      sub: { emise: 'à encaisser', encaissee: 'par chèque', reversee: 'bordereau B-03', retard: 'relance envoyée' },
      status: { emise: ['avis reçu', 'à encaisser', 'quittance émise'], encaissee: ['a payé', 'à reverser', 'en attente'], reversee: ['a payé', 'reversement fait', 'à rapprocher'], retard: ['relancé', 'en retard', 'en attente'] },
      arcs: ['paiement', 'reversement'],
      chainTitle: 'Les états d’une quittance',
      nodes: ['Émise', 'Encaissée', 'Reversée', 'Rapprochée'], late: 'En retard',
      nextTitle: 'Ce que fait le logiciel',
      next: { emise: ['Rattachée à la police A-77310 et au client', 'Rappel au client avant la date de paiement'], encaissee: ['Date, moyen et personne qui a encaissé notés', 'Placée sur le prochain bordereau de la Cie A'], reversee: ['Ligne du bordereau B-03, en attente', 'Rapprochée quand le relevé de la Cie arrive'], retard: ['Sur la liste des quittances en retard', 'Relance notée ; le responsable est prévenu'] },
      line1: 'Une quittance a toujours un état, une date et une personne.', note: 'Exemple construit : numéros, dates et délais inventés ; aucun montant.',
    },
    bordereau: {
      title: 'Le bordereau, ligne par ligne', ts: 44,
      alt: 'À gauche, sept lignes du bordereau de mars de la compagnie A ; à droite, sept lignes de la liste du cabinet. Chaque ligne porte un numéro de police et un numéro de quittance. Les lignes se relient une à une par des traits, même quand elles ne sont pas dans le même ordre : cinq paires concordent. Puis trois écarts s’allument, chacun marqué « à vérifier » : la quittance Q-2219, sur le bordereau mais inconnue au cabinet ; la quittance Q-2226, au cabinet mais absente du bordereau ; la quittance Q-2230, annulée chez la compagnie mais notée reversée au cabinet. En bas, quatre compteurs pour tout le mois : 202 lignes sans écart, 1 état différent, 9 lignes seulement sur le bordereau, 2 lignes seulement au cabinet. Exemple construit : numéros et nombres de lignes inventés ; aucun montant.',
      header: 'Rapprochement de mars · Cie A · exemple construit',
      lead: 'Chaque ligne se cherche par police et par quittance, pas par position.',
      leftTitle: 'Bordereau de la Cie A', rightTitle: 'Liste du cabinet',
      tag: 'à vérifier',
      excTitle: 'Les écarts, un par un',
      exc: ['Q-2219 : sur le bordereau, inconnue au cabinet', 'Q-2226 : au cabinet, absente du bordereau', 'Q-2230 : annulée chez la Cie, reversée chez nous'],
      kinds: ['sans écart', 'état différent', 'bordereau seul', 'cabinet seul'],
      line1: 'Mars : 212 lignes au bordereau, 205 au cabinet, 12 écarts.', note: 'Exemple construit : numéros et lignes inventés ; aucun montant.',
    },
    sinistre: {
      title: 'Le dossier sinistre', ts: 44,
      alt: 'À gauche, le dossier sinistre S-0457 (Auto, dégâts) et ses six pièces en tuiles : déclaration, constat, photos des dégâts, permis de conduire, carte grise, devis de réparation. Une pièce reçue est colorée, cochée, avec sa date et son canal (au bureau ou par lien) ; une pièce manquante reste en pointillés, marquée « manquante ». À droite, un anneau en six parts se remplit avec les pièces reçues et affiche leur nombre sur six ; en dessous, les étapes du dossier : déclaré le 12/04, pièces complètes ou incomplètes, transmission à la compagnie A prête ou bloquée, puis expertise et clôture à venir. En bas, l’étape suivante. Au départ, quatre pièces sur six sont reçues : la carte grise et le devis manquent, la transmission est bloquée. Exemple construit : pièces, dates et numéros inventés ; la liste des pièces est un réglage.',
      header: 'Cochez les pièces reçues · dossier S-0457 · exemple construit',
      lead: 'La liste des pièces est un réglage par type de sinistre.',
      folderTitle: 'Dossier S-0457 · Auto, dégâts', folderSub: 'Pièces demandées : un réglage par type',
      docs: ['Déclaration', 'Constat', 'Photos', 'Permis', 'Carte grise', 'Devis'],
      got: ['bureau · 12/04', 'photo · 12/04', 'lien · 12/04', 'lien · 13/04', 'lien · 13/04', 'lien · 15/04'],
      missing: 'manquante',
      ringLabel: 'pièces reçues',
      steps: { declared: 'Déclaré le 12/04', full: 'Pièces : complètes', part: 'Pièces : incomplètes', ready: 'Transmission : prête', blocked: 'Transmission : bloquée', later: 'Expertise, puis clôture' },
      next: { part: ['Transmission bloquée : il manque des pièces.', 'Le client reçoit la liste de ce qui manque, par lien.'], full: ['Prêt à transmettre à la Cie A, avec les 6 pièces.', 'L’envoi sera noté au journal, avec la date.'] },
      line1: 'Le dossier dit ce qui manque, sans fouiller trois téléphones.', note: 'Exemple construit : pièces, dates et numéros inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Insurance brokerage · Algeria · 2027', title: ['Insurance broker software:', 'no renewal date forgotten'], titleSize: 56, subtitle: ['The portfolio, renewal dates, premium receipts,', 'insurer statements and claims, in one place'], client: 'Client C-0412', rows: [['A', 'Motor · 14/03'], ['B', 'Home · 02/06'], ['C', 'Health · 30/09'], ['D', 'Travel · 11/11']], due: 'Renewal 14/03', ticks: ['D-45', 'D-30', 'D-15', 'D0'], sent: '3 reminders sent', receipt: 'Receipt Q-2207', stamps: ['Issued', 'Collected', 'Passed on'] },
    portefeuille: {
      title: 'One client, one record, every contract', ts: 44,
      alt: 'On the left, three entries for the same client made in three places: “BENALI Karim” in a spreadsheet, “Benali K.” in a notebook, “Ben Ali Karim” in a phone. They are circled in gold one after another, then a label says “same phone: one record”. On the right appears client record C-0412: Karim Benali, one checked phone number, the other spellings kept, four contracts with four insurers. Below, the four contracts are filed one by one under the record: Motor with insurer A, policy A-77310, renewal on 14/03, to renew; Home with insurer B, renewal on 02/06; Health with insurer C, renewal on 30/09; Travel with insurer D, renewal on 11/11, these three active. At the bottom, the next renewal date and its scheduled reminders. Constructed example: names, numbers, insurers and dates invented.',
      header: 'Three entries become one record · constructed example',
      lead: 'Duplicates are found; contracts are filed under the same client.',
      srcTitle: 'Before: three entries',
      sources: [['BENALI Karim', 'spreadsheet'], ['Benali K.', 'notebook'], ['Ben Ali Karim', 'phone']],
      match: 'Same phone: one record',
      mergedTitle: 'Client record C-0412',
      mergedRows: ['Karim Benali', 'One phone number, checked', 'Other spellings kept', '4 contracts, 4 insurers'],
      contracts: [
        { cie: 'Ins. A', branch: 'Motor', pol: 'Policy A-77310', due: 'Renewal 14/03', state: 'to renew', hot: true },
        { cie: 'Ins. B', branch: 'Home', pol: 'Policy B-20418', due: 'Renewal 02/06', state: 'active' },
        { cie: 'Ins. C', branch: 'Health', pol: 'Policy C-55210', due: 'Renewal 30/09', state: 'active' },
        { cie: 'Ins. D', branch: 'Travel', pol: 'Policy D-09071', due: 'Renewal 11/11', state: 'active' },
      ],
      next: 'Next renewal: 14/03 · Motor · Ins. A · 6 reminders scheduled',
      line1: 'The client exists once; their contracts are filed under them.', note: 'Constructed example: names, numbers, insurers and dates invented.',
    },
    echeances: {
      title: 'Reminders before the renewal date', ts: 44,
      alt: 'At the top, the Motor contract, policy A-77310, insurer A, renewal date 14/03, with its state (active, to renew or expired). A timeline runs from D-60 to D+5, where D is the renewal date; six numbered reminders sit on it: D-45 a task “prepare the renewal” for the account manager, D-30 a message to the client on their channel, D-15 a call by the account manager with the outcome recorded, D-7 a second message and an alert to the office head, D0 the switch to “expired” if there is no renewal, D+5 the entry on the follow-up list with a reason to enter. A gold cursor marks today; past reminders light up and the list below turns from “planned” to “done”. At the bottom, the last line of the log. At the start, the cursor is at D-30: two of six reminders done. Constructed example: contract, delays, channels and dates invented; these are settings.',
      header: 'Move the days · D = renewal date · constructed example',
      lead: (v) => `Today: ${dEn(DAYS[v])} · renewal date 14/03 · policy A-77310`,
      contract: 'Motor · policy A-77310 · Ins. A · renewal 14/03',
      states: ['active', 'to renew', 'expired'],
      today: 'today',
      ticks: DAYS.map(dEn),
      rulesTitle: 'This contract’s reminders',
      rules: ['D-45 · Task: prepare the renewal', 'D-30 · Message to the client, on their channel', 'D-15 · Account manager’s call, outcome noted', 'D-7 · 2nd message, alert to the office head', 'D0 · No renewal: state “expired”', 'D+5 · Follow-up list, reason required'],
      pending: 'planned', done: 'done',
      progress: (v) => `Reminders done: ${v} of 6${v < 6 ? ` · next: ${dEn(DAYS[v + 1])}` : ''}`,
      logTag: 'Log',
      log: LOG.en,
      line1: 'Each reminder has a date, a recipient, a channel and a trace.', note: 'Constructed example: delays, channels and dates invented; all settings.',
    },
    quittance: {
      title: 'Where is the premium receipt?', ts: 44,
      alt: 'Three columns: the client, the office, insurer A. Premium receipt Q-2207 for policy A-77310 sits in the column where it is, with a stamp giving its state and date; under each column, a status line. Two arrows link the columns: the client’s payment to the office, then the office passing it on to the insurer; they light up when the step is done. Four situations to choose from: issued on 14/02 and to collect; collected on 03/03 by cheque and to pass on; passed on on 10/03 on statement B-03 and to reconcile; 12 days late, reminder sent. At the bottom, the chain of states (issued, collected, passed on, reconciled, and the “late” branch) with the current state in colour, and what the software does. Constructed example: numbers and dates invented; no amounts.',
      header: 'Choose a state · receipt Q-2207 · constructed example',
      lead: { emise: 'Issued by Ins. A, received at the office: waits for the client’s payment.', encaissee: 'The client paid at the office: the receipt waits to be passed on.', reversee: 'Passed on to Ins. A on statement B-03: it waits to be reconciled.', retard: 'The payment date has passed: the receipt turns late.' },
      lanes: ['Client', 'Your office', 'Ins. A'],
      token: 'Q-2207',
      stamp: { emise: 'Issued 14/02', encaissee: 'Collected 03/03', reversee: 'Passed on 10/03', retard: 'Late · 12 days' },
      sub: { emise: 'to collect', encaissee: 'by cheque', reversee: 'statement B-03', retard: 'reminder sent' },
      status: { emise: ['notice received', 'to collect', 'receipt issued'], encaissee: ['has paid', 'to pass on', 'waiting'], reversee: ['has paid', 'passed on', 'to reconcile'], retard: ['reminded', 'late', 'waiting'] },
      arcs: ['payment', 'passed on'],
      chainTitle: 'The states of a receipt',
      nodes: ['Issued', 'Collected', 'Passed on', 'Reconciled'], late: 'Late',
      nextTitle: 'What the software does',
      next: { emise: ['Linked to policy A-77310 and to the client', 'Reminder to the client before the payment date'], encaissee: ['Date, method and who collected it recorded', 'Put on Ins. A’s next remittance statement'], reversee: ['Line on statement B-03, waiting', 'Reconciled when the insurer’s statement arrives'], retard: ['On the list of late receipts', 'Reminder recorded; the office head is told'] },
      line1: 'A receipt always has a state, a date and a person.', note: 'Constructed example: numbers, dates and delays invented; no amounts.',
    },
    bordereau: {
      title: 'The insurer’s statement, line by line', ts: 44,
      alt: 'On the left, seven lines of insurer A’s March statement; on the right, seven lines of the office’s own list. Each line carries a policy number and a receipt number. The lines are linked one by one, even when they are not in the same order: five pairs match. Then three differences light up, each marked “to check”: receipt Q-2219, on the statement but unknown to the office; receipt Q-2226, at the office but missing from the statement; receipt Q-2230, cancelled at the insurer but recorded as passed on at the office. At the bottom, four counters for the whole month: 202 lines with no difference, 1 different state, 9 lines only on the statement, 2 lines only at the office. Constructed example: numbers and counts of lines invented; no amounts.',
      header: 'March reconciliation · Ins. A · constructed example',
      lead: 'Each line is matched by policy and receipt number, not by position.',
      leftTitle: 'Statement from Ins. A', rightTitle: 'The office’s list',
      tag: 'to check',
      excTitle: 'The differences, one by one',
      exc: ['Q-2219: on the statement, unknown to the office', 'Q-2226: at the office, missing from the statement', 'Q-2230: cancelled at the insurer, passed on by us'],
      kinds: ['no difference', 'state differs', 'statement only', 'office only'],
      line1: 'March: 212 statement lines, 205 office lines, 12 differences.', note: 'Constructed example: numbers and counts of lines invented; no amounts.',
    },
    sinistre: {
      title: 'The claim file', ts: 44,
      alt: 'On the left, claim file S-0457 (Motor, damage) and its six documents as tiles: claim form, joint accident report, photos of the damage, driving licence, vehicle registration, repair quote. A document received is coloured and ticked, with its date and channel (at the office or through a link); a missing document stays dotted, marked “missing”. On the right, a ring in six parts fills with the documents received and shows their number out of six; below it, the steps of the file: reported on 12/04, documents complete or incomplete, sending to insurer A ready or blocked, then assessment and closing to come. At the bottom, the next step. At the start, four of six documents are received: the registration and the quote are missing, sending is blocked. Constructed example: documents, dates and numbers invented; the list of documents is a setting.',
      header: 'Tick the documents received · file S-0457 · constructed example',
      lead: 'The list of documents is a setting per type of claim.',
      folderTitle: 'Claim S-0457 · Motor, damage', folderSub: 'Documents asked for: a setting per type',
      docs: ['Claim form', 'Joint report', 'Photos', 'Licence', 'Registration', 'Repair quote'],
      got: ['office · 12/04', 'photo · 12/04', 'link · 12/04', 'link · 13/04', 'link · 13/04', 'link · 15/04'],
      missing: 'missing',
      ringLabel: 'received',
      steps: { declared: 'Reported on 12/04', full: 'Documents: complete', part: 'Documents: incomplete', ready: 'Sending: ready', blocked: 'Sending: blocked', later: 'Assessment, then closing' },
      next: { part: ['Sending blocked: documents are missing.', 'The client receives the list of what is missing, by link.'], full: ['Ready to send to Ins. A, with all 6 documents.', 'The sending will be recorded in the log, with the date.'] },
      line1: 'The file says what is missing; nobody searches three phones.', note: 'Constructed example: documents, dates and numbers invented.',
    },
  },
  ar: {
    cover: { eyebrow: `سمسرة التأمين · الجزائر · ${iso(2027)}`, title: ['برنامج سمسار التأمين:', 'لا موعد تجديد يُنسى'], titleSize: 54, subtitle: ['المحفظة، ومواعيد الاستحقاق، ووصولات الأقساط،', 'وكشوف الشركات، والحوادث، في مكان واحد'], client: `الزبون ${iso('C-0412')}`, rows: [['A', `سيارة · ${iso('14/03')}`], ['B', `سكن · ${iso('02/06')}`], ['C', `صحة · ${iso('30/09')}`], ['D', `سفر · ${iso('11/11')}`]], due: `الاستحقاق ${iso('14/03')}`, ticks: [-45, -30, -15, 0].map(tAr), sent: 'أُرسلت ثلاثة تذكيرات', receipt: `الوصل ${iso('Q-2207')}`, stamps: ['صادر', 'محصَّل', 'محوَّل'] },
    portefeuille: {
      title: 'زبون واحد، بطاقة واحدة، وكل عقوده', ts: 44,
      alt: `على اليمين، ثلاثة إدخالات للزبون نفسه في ثلاثة أماكن: «بن علي كريم» في جدول بيانات، و«بنعلي ك.» في دفتر، و«كريم بن علي» في هاتف. تُحاط بالذهبي واحداً بعد الآخر، ثم تقول علامة «الهاتف نفسه: بطاقة واحدة». وعلى اليسار تظهر بطاقة الزبون ${iso('C-0412')}: كريم بن علي، وهاتف واحد متحقَّق منه، والكتابات الأخرى محفوظة، وأربعة عقود لدى أربع شركات. وفي الأسفل، تُرتَّب العقود الأربعة واحداً بعد الآخر تحت البطاقة: السيارة لدى الشركة ${iso('A')}، الوثيقة ${iso('A-77310')}، الاستحقاق في ${iso('14/03')}، للتجديد؛ والسكن لدى الشركة ${iso('B')}، الاستحقاق في ${iso('02/06')}؛ والصحة لدى الشركة ${iso('C')}، الاستحقاق في ${iso('30/09')}؛ والسفر لدى الشركة ${iso('D')}، الاستحقاق في ${iso('11/11')}، وهذه الثلاثة سارية. وفي الأسفل، الاستحقاق القادم وتذكيراته المبرمجة. مثال مركّب: الأسماء والأرقام والشركات والتواريخ مخترَعة.`,
      header: 'ثلاثة إدخالات تصير بطاقة واحدة · مثال مركّب',
      lead: 'تُكتشف التكرارات؛ وتُرتَّب العقود تحت الزبون نفسه.',
      srcTitle: 'قبل: ثلاثة إدخالات',
      sources: [['بن علي كريم', 'جدول'], ['بنعلي ك.', 'دفتر'], ['كريم بن علي', 'هاتف']],
      match: 'الهاتف نفسه: بطاقة واحدة',
      mergedTitle: `بطاقة الزبون ${iso('C-0412')}`,
      mergedRows: ['كريم بن علي', 'هاتف واحد، متحقَّق منه', 'الكتابات الأخرى محفوظة', `${iso(4)} عقود لدى ${iso(4)} شركات`],
      contracts: [
        { cie: `شركة ${iso('A')}`, branch: 'سيارة', pol: `وثيقة ${iso('A-77310')}`, due: `الاستحقاق ${iso('14/03')}`, state: 'للتجديد', hot: true },
        { cie: `شركة ${iso('B')}`, branch: 'سكن', pol: `وثيقة ${iso('B-20418')}`, due: `الاستحقاق ${iso('02/06')}`, state: 'سارٍ' },
        { cie: `شركة ${iso('C')}`, branch: 'صحة', pol: `وثيقة ${iso('C-55210')}`, due: `الاستحقاق ${iso('30/09')}`, state: 'سارٍ' },
        { cie: `شركة ${iso('D')}`, branch: 'سفر', pol: `وثيقة ${iso('D-09071')}`, due: `الاستحقاق ${iso('11/11')}`, state: 'سارٍ' },
      ],
      next: `الاستحقاق القادم: ${iso('14/03')} · سيارة · شركة ${iso('A')} · ستة تذكيرات مبرمجة`,
      line1: 'الزبون موجود مرة واحدة؛ وعقوده تُرتَّب تحته.', note: 'مثال مركّب: الأسماء والأرقام والشركات والتواريخ مخترَعة.',
    },
    echeances: {
      title: 'التذكيرات قبل تاريخ الاستحقاق', ts: 44,
      alt: `في الأعلى، عقد السيارة، الوثيقة ${iso('A-77310')}، الشركة ${iso('A')}، الاستحقاق في ${iso('14/03')}، مع حالته (سارٍ، أو للتجديد، أو منتهٍ). وخط زمني من ${iso('-60')} إلى ${iso('+5')}، حيث ${iso('0')} يوم الاستحقاق؛ عليه ستة تذكيرات مرقّمة: قبل ${iso(45)} يوماً مهمة «تحضير التجديد» للمكلَّف بالزبون، وقبل ${iso(30)} يوماً رسالة إلى الزبون بقناته، وقبل ${iso(15)} يوماً مكالمة من المكلَّف تُسجَّل نتيجتها، وقبل ${iso(7)} أيام رسالة ثانية وتنبيه لمسؤول المكتب، ويوم الاستحقاق الانتقال إلى حالة «منتهٍ» إن لم يُجدَّد العقد، وبعد ${iso(5)} أيام الدخول في قائمة المتابعة مع سبب يُدخَل. مؤشّر ذهبي يحدّد اليوم؛ والتذكيرات الماضية تضيء، والقائمة تحتها تنتقل من «مبرمج» إلى «تمّ». وفي الأسفل، آخر سطر في السجلّ. في البداية، المؤشّر عند ${iso('-30')}: تذكيران منجزان من ستة. مثال مركّب: العقد والمهل والقنوات والتواريخ مخترَعة؛ وهي إعدادات.`,
      header: `قدّموا الأيام · ${iso('0')} = يوم الاستحقاق · مثال مركّب`,
      lead: (v) => `اليوم: ${dAr(DAYS[v])} · الاستحقاق في ${iso('14/03')} · الوثيقة ${iso('A-77310')}`,
      contract: `سيارة · الوثيقة ${iso('A-77310')} · الشركة ${iso('A')} · الاستحقاق ${iso('14/03')}`,
      states: ['سارٍ', 'للتجديد', 'منتهٍ'],
      today: 'اليوم',
      ticks: DAYS.map(tAr),
      rulesTitle: 'تذكيرات هذا العقد',
      rules: [`قبل ${iso(45)} يوماً · مهمة: تحضير التجديد`, `قبل ${iso(30)} يوماً · رسالة إلى الزبون بقناته`, `قبل ${iso(15)} يوماً · مكالمة المكلَّف، والنتيجة مسجَّلة`, `قبل ${iso(7)} أيام · رسالة ثانية، وتنبيه المسؤول`, 'يوم الاستحقاق · دون تجديد: الحالة «منتهٍ»', `بعد ${iso(5)} أيام · قائمة المتابعة، والسبب مطلوب`],
      pending: 'مبرمج', done: 'تمّ',
      progress: (v) => `التذكيرات المنجزة: ${iso(v)} من ${iso(6)}${v < 6 ? ` · التالي: ${dAr(DAYS[v + 1])}` : ''}`,
      logTag: 'السجلّ',
      log: LOG.ar,
      line1: 'لكل تذكير تاريخ، ومستلم، وقناة، وأثر.', note: 'مثال مركّب: المهل والقنوات والتواريخ مخترَعة؛ وهي إعدادات.',
    },
    quittance: {
      title: 'ما حالة وصل القسط؟', ts: 44,
      alt: `ثلاثة أعمدة: الزبون، والمكتب، والشركة ${iso('A')}. وصل القسط ${iso('Q-2207')} للوثيقة ${iso('A-77310')} موضوع في العمود الذي يوجد فيه، مع ختم يقول حالته وتاريخه؛ وتحت كل عمود سطر حالة. سهمان يربطان الأعمدة: دفع الزبون إلى المكتب، ثم تحويل المكتب إلى الشركة؛ ويضيئان حين تتمّ المرحلة. أربع حالات للاختيار: صادر في ${iso('14/02')} وينتظر التحصيل؛ ومحصَّل في ${iso('03/03')} بصكّ وينتظر التحويل؛ ومحوَّل في ${iso('10/03')} في الكشف ${iso('B-03')} وينتظر المطابقة؛ ومتأخر ${iso(12)} يوماً، مع تذكير مرسَل. وفي الأسفل، سلسلة الحالات (صادر، محصَّل، محوَّل، مطابَق، وفرع «متأخر») مع الحالة الحالية ملوّنة، وما يفعله البرنامج. مثال مركّب: الأرقام والتواريخ مخترَعة؛ ولا مبالغ.`,
      header: `اختاروا حالة · الوصل ${iso('Q-2207')} · مثال مركّب`,
      lead: { emise: `صادر عن الشركة ${iso('A')} ومستلَم في المكتب: ينتظر دفع الزبون.`, encaissee: 'دفع الزبون في المكتب: الوصل ينتظر التحويل إلى الشركة.', reversee: `محوَّل إلى الشركة ${iso('A')} في الكشف ${iso('B-03')}: ينتظر المطابقة.`, retard: 'مرّ تاريخ الدفع: الوصل يصير متأخراً.' },
      lanes: ['الزبون', 'مكتبكم', `الشركة ${iso('A')}`],
      token: 'Q-2207',
      stamp: { emise: `صادر ${iso('14/02')}`, encaissee: `محصَّل ${iso('03/03')}`, reversee: `محوَّل ${iso('10/03')}`, retard: `متأخر · ${iso(12)} يوماً` },
      sub: { emise: 'ينتظر التحصيل', encaissee: 'بصكّ', reversee: `الكشف ${iso('B-03')}`, retard: 'أُرسل تذكير' },
      status: { emise: ['تلقّى الإشعار', 'ينتظر التحصيل', 'أصدرت الوصل'], encaissee: ['دفع', 'ينتظر التحويل', 'في الانتظار'], reversee: ['دفع', 'تمّ التحويل', 'للمطابقة'], retard: ['تلقّى تذكيراً', 'متأخر', 'في الانتظار'] },
      arcs: ['الدفع', 'التحويل'],
      chainTitle: 'حالات وصل القسط',
      nodes: ['صادر', 'محصَّل', 'محوَّل', 'مطابَق'], late: 'متأخر',
      nextTitle: 'ما يفعله البرنامج',
      next: { emise: [`مربوط بالوثيقة ${iso('A-77310')} وبالزبون`, 'تذكير للزبون قبل تاريخ الدفع'], encaissee: ['التاريخ والوسيلة ومن حصّل، مسجَّلة', `يوضع في الكشف القادم للشركة ${iso('A')}`], reversee: [`سطر في الكشف ${iso('B-03')}، في الانتظار`, 'يُطابَق حين يصل كشف الشركة'], retard: ['في قائمة الوصولات المتأخرة', 'التذكير مسجَّل؛ والمسؤول منبَّه'] },
      line1: 'لوصل القسط دائماً حالة، وتاريخ، وشخص.', note: 'مثال مركّب: الأرقام والتواريخ والمهل مخترَعة؛ ولا مبالغ.',
    },
    bordereau: {
      title: 'كشف الشركة، سطراً بسطر', ts: 44,
      alt: `على اليمين، سبعة أسطر من كشف شهر مارس للشركة ${iso('A')}؛ وعلى اليسار، سبعة أسطر من قائمة المكتب. كل سطر يحمل رقم وثيقة ورقم وصل. تُربط الأسطر واحداً بعد الآخر، حتى حين لا تكون بالترتيب نفسه: خمسة أزواج متطابقة. ثم تضيء ثلاثة فروق، كلّ منها موسوم «للتحقّق»: الوصل ${iso('Q-2219')}، في الكشف لكنه مجهول في المكتب؛ والوصل ${iso('Q-2226')}، في المكتب لكنه غائب عن الكشف؛ والوصل ${iso('Q-2230')}، ملغى لدى الشركة لكنه مسجَّل محوَّلاً في المكتب. وفي الأسفل، أربعة عدّادات للشهر كله: ${iso(202)} سطراً دون فرق، وسطر واحد بحالة مختلفة، و${iso(9)} أسطر في الكشف وحده، وسطران في المكتب وحده. مثال مركّب: الأرقام وعدد الأسطر مخترَعة؛ ولا مبالغ.`,
      header: `مطابقة شهر مارس · الشركة ${iso('A')} · مثال مركّب`,
      lead: 'يُبحث عن كل سطر برقم الوثيقة ورقم الوصل، لا بموضعه.',
      leftTitle: `كشف الشركة ${iso('A')}`, rightTitle: 'قائمة المكتب',
      tag: 'للتحقّق',
      excTitle: 'الفروق، واحداً بعد الآخر',
      exc: [`${iso('Q-2219')}: في الكشف، ومجهول في المكتب`, `${iso('Q-2226')}: في المكتب، وغائب عن الكشف`, `${iso('Q-2230')}: ملغى لدى الشركة، ومحوَّل عندنا`],
      kinds: ['دون فرق', 'حالة مختلفة', 'الكشف وحده', 'المكتب وحده'],
      line1: `مارس: ${iso(212)} سطراً في الكشف، و${iso(205)} في المكتب، و${iso(12)} فرقاً تُسوّى.`, note: 'مثال مركّب: الأرقام وعدد الأسطر مخترَعة؛ ولا مبالغ.',
    },
    sinistre: {
      title: 'ملف الحادث', ts: 44,
      alt: `على اليمين، ملف الحادث ${iso('S-0457')} (سيارة، أضرار) ووثائقه الست في بطاقات: التصريح، والمحضر الودّي، وصور الأضرار، ورخصة السياقة، والبطاقة الرمادية، وتقدير الإصلاح. الوثيقة المستلمة ملوّنة ومؤشَّرة، مع تاريخها وقناتها (في المكتب أو عبر رابط)؛ والوثيقة الناقصة تبقى منقَّطة، موسومة «ناقصة». وعلى اليسار، حلقة من ستة أجزاء تمتلئ بالوثائق المستلمة وتُظهر عددها من ستة؛ وتحتها مراحل الملف: صُرّح به في ${iso('12/04')}، والوثائق كاملة أو ناقصة، والإرسال إلى الشركة ${iso('A')} جاهز أو موقوف، ثم الخبرة والإغلاق لاحقاً. وفي الأسفل، الخطوة التالية. في البداية، أربع وثائق من ست مستلمة: البطاقة الرمادية وتقدير الإصلاح ناقصان، والإرسال موقوف. مثال مركّب: الوثائق والتواريخ والأرقام مخترَعة؛ وقائمة الوثائق إعداد.`,
      header: `أشّروا الوثائق المستلمة · الملف ${iso('S-0457')} · مثال مركّب`,
      lead: 'قائمة الوثائق إعداد لكل نوع من الحوادث.',
      folderTitle: `الملف ${iso('S-0457')} · سيارة، أضرار`, folderSub: 'الوثائق المطلوبة: إعداد لكل نوع',
      docs: ['التصريح', 'المحضر الودّي', 'الصور', 'رخصة السياقة', 'البطاقة الرمادية', 'تقدير الإصلاح'],
      got: [`مكتب · ${iso('12/04')}`, `صورة · ${iso('12/04')}`, `رابط · ${iso('12/04')}`, `رابط · ${iso('13/04')}`, `رابط · ${iso('13/04')}`, `رابط · ${iso('15/04')}`],
      missing: 'ناقصة',
      ringLabel: 'مستلمة',
      steps: { declared: `صُرّح به في ${iso('12/04')}`, full: 'الوثائق: كاملة', part: 'الوثائق: ناقصة', ready: 'الإرسال: جاهز', blocked: 'الإرسال: موقوف', later: 'الخبرة، ثم الإغلاق' },
      next: { part: ['الإرسال موقوف: تنقص وثائق.', 'يتلقّى الزبون قائمة ما ينقص عبر رابط.'], full: [`جاهز للإرسال إلى الشركة ${iso('A')}، بالوثائق الست.`, 'سيُسجَّل الإرسال في السجلّ، مع التاريخ.'] },
      line1: 'الملف يقول ما ينقص؛ ولا أحد يبحث في ثلاثة هواتف.', note: 'مثال مركّب: الوثائق والتواريخ والأرقام مخترَعة.',
    },
  },
};
