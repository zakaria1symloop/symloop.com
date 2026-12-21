// Words drawn inside the figures of locative.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Every number here belongs to a constructed example: a fictional portfolio of
// rented units, invented late rents, invented delays between reminders, and amounts counted in units, with no currency.
const iso = (x) => '⁦' + x + '⁩';
const semi = (a) => a.join(' ; ');
const semiEn = (a) => a.join('; ');
const semiAr = (a) => a.join('؛ ');

export const CONTROLS = {
  fr: {
    echeancier: { label: 'Biens en gestion', format: (v) => `${v} biens`,
      say: (v, n, dues, late, empty) => `${v} biens en gestion. À jour : ${n.ok} ; payés d’avance : ${n.ahead} ; en retard : ${n.late} ; sans locataire : ${n.empty}. Si chaque loyer est mensuel, cela fait jusqu’à ${dues} échéances à suivre dans l’année. Retard cumulé aujourd’hui : ${late} mois de loyer. Mois passés sans locataire depuis le début de l’année : ${empty}. Exemple construit : un parc fictif, des retards inventés.` },
    loyer: { label: 'Le loyer du mois', options: ['Payé à temps', 'Payé six mois d’avance', 'En retard'],
      say: [
        'Payé à temps : cinq jours avant l’échéance, le locataire reçoit un rappel. Le jour de l’échéance, le paiement est saisi et la quittance numérotée part aussitôt. Aucune relance ne part ensuite, et l’échéance du mois suivant est déjà ouverte. Exemple construit : les délais se règlent, contrat par contrat.',
        'Payé six mois d’avance : le paiement est saisi une fois, et une seule quittance nomme les six mois. Six échéances sont fermées d’un coup, le dossier affiche « payé jusqu’à la fin du mois 9 », et le prochain rappel est déjà daté, cinq jours avant l’échéance du mois 10. Personne n’a à se souvenir de la date. Exemple construit.',
        'En retard : le jour de l’échéance, rien n’est reçu et le retard commence à se compter. Trois jours après, une première relance part ; dix jours après, une deuxième, avec le relevé du locataire ; vingt jours après, les messages automatiques s’arrêtent et le dossier passe au gérant, avec tout l’historique. Exemple construit : les délais se règlent, contrat par contrat.',
      ] },
    releve: { label: 'Lignes du relevé', options: ['Loyers encaissés', 'Jours de vacance', 'Réparation', 'Honoraires', 'Versement'],
      none: 'Aucune ligne activée : le propriétaire reçoit une feuille vide, et il appelle l’agence. Activez une ligne pour voir ce qu’elle ajoute au relevé. Exemple construit.',
      say: (st, solde) => {
        const parts = [];
        if (st.loyers) parts.push('loyers encaissés sur les biens A et B, +180, avec deux quittances');
        if (st.vacance) parts.push('bien C sans locataire pendant 30 jours, annonce publiée depuis 12 jours');
        if (st.reparation) parts.push('réparation dans le bien B, −30, avec la facture de l’artisan');
        if (st.honoraires) parts.push('honoraires de l’agence, −18, selon le mandat');
        const end = solde > 0 ? `Solde du mois : ${solde} unités à reverser au propriétaire${st.versement ? ', versées par virement le 5, référence jointe' : ' ; la ligne du versement manque, et le propriétaire ne sait pas quand il est payé'}.` : `Solde du mois : ${String(solde).replace('-', '−')} unités : rien à reverser${solde < 0 ? ', le solde est reporté sur le mois suivant' : ''}.${st.versement ? ' La ligne du versement le dit : aucun virement ce mois.' : ''}`;
        return `Le relevé du mois montre : ${semi(parts.length ? parts : ['aucune ligne chiffrée'])}. ${end} Montants en unités, sans monnaie : exemple construit.`;
      } },
  },
  en: {
    echeancier: { label: 'Units under management', format: (v) => `${v} units`,
      say: (v, n, dues, late, empty) => `${v} units under management. Up to date: ${n.ok}; paid in advance: ${n.ahead}; late: ${n.late}; without a tenant: ${n.empty}. If every rent is monthly, that makes up to ${dues} due dates to follow in the year. Total arrears today: ${late} months of rent. Months spent without a tenant since the start of the year: ${empty}. Constructed example: a fictional portfolio, invented late rents.` },
    loyer: { label: 'This month’s rent', options: ['Paid on time', 'Paid six months in advance', 'Late'],
      say: [
        'Paid on time: five days before the due date, the tenant receives a reminder. On the due date, the payment is recorded and the numbered receipt is sent at once. No chasing message is sent afterwards, and the next month’s due date is already open. Constructed example: the delays are settings, contract by contract.',
        'Paid six months in advance: the payment is recorded once, and a single receipt names the six months. Six due dates are closed in one go, the record shows “paid until the end of month 9”, and the next reminder is already dated, five days before the due date of month 10. Nobody has to remember the date. Constructed example.',
        'Late: on the due date, nothing is received and the delay starts to be counted. Three days later, a first reminder is sent; ten days later, a second one, with the tenant’s statement; twenty days later, automatic messages stop and the file is handed to the manager, with the whole history. Constructed example: the delays are settings, contract by contract.',
      ] },
    releve: { label: 'Lines of the statement', options: ['Rents collected', 'Vacancy days', 'Repair', 'Agency fee', 'Payout'],
      none: 'No line switched on: the owner receives an empty sheet, and calls the agency. Switch a line on to see what it adds to the statement. Constructed example.',
      say: (st, solde) => {
        const parts = [];
        if (st.loyers) parts.push('rents collected on units A and B, +180, with two receipts');
        if (st.vacance) parts.push('unit C without a tenant for 30 days, listing published for 12 days');
        if (st.reparation) parts.push('repair in unit B, −30, with the contractor’s invoice');
        if (st.honoraires) parts.push('agency fee, −18, according to the management agreement');
        const end = solde > 0 ? `Balance of the month: ${solde} units to pay out to the owner${st.versement ? ', paid by bank transfer on the 5th, reference attached' : '; the payout line is missing, and the owner does not know when the money arrives'}.` : `Balance of the month: ${String(solde).replace('-', '−')} units: nothing to pay out${solde < 0 ? ', the balance is carried over to the next month' : ''}.${st.versement ? ' The payout line says so: no transfer this month.' : ''}`;
        return `The statement of the month shows: ${semiEn(parts.length ? parts : ['no line with a figure'])}. ${end} Amounts in units, with no currency: constructed example.`;
      } },
  },
  ar: {
    echeancier: { label: 'العقارات المسيَّرة', format: (v) => `${iso(v)} عقاراً`,
      say: (v, n, dues, late, empty) => `عدد العقارات المسيَّرة ${iso(v)}. بلا تأخير: ${iso(n.ok)}؛ مدفوعة مسبقاً: ${iso(n.ahead)}؛ متأخرة: ${iso(n.late)}؛ بلا مستأجر: ${iso(n.empty)}. وإذا كان كل إيجار شهرياً، فهذه حتى ${iso(dues)} استحقاقاً تُتابَع في السنة. مجموع التأخر اليوم: ${iso(late)} من أشهر الإيجار. والأشهر التي مرّت بلا مستأجر منذ بداية السنة: ${iso(empty)}. مثال مركّب: عقارات متخيَّلة، وتأخرات مخترَعة.` },
    loyer: { label: 'إيجار الشهر', options: ['دُفع في وقته', 'دُفع ستة أشهر مسبقاً', 'متأخر'],
      say: [
        'دُفع في وقته: قبل الاستحقاق بخمسة أيام، يتلقى المستأجر تذكيراً. ويوم الاستحقاق، يُسجَّل الدفع ويُرسَل وصل الإيجار المرقَّم في الحين. ولا يُرسَل بعد ذلك أي تذكير بالتأخر، واستحقاق الشهر الموالي مفتوح من قبل. مثال مركّب: الآجال تُضبط عقداً بعقد.',
        `دُفع ستة أشهر مسبقاً: يُسجَّل الدفع مرة واحدة، ووصل واحد يذكر الأشهر الستة. تُغلَق ستة استحقاقات دفعة واحدة، ويُظهر الملف «مدفوع إلى نهاية الشهر ${iso(9)}»، والتذكير القادم مؤرَّخ من الآن، قبل استحقاق الشهر ${iso(10)} بخمسة أيام. ولا يحتاج أحد إلى تذكّر التاريخ. مثال مركّب.`,
        'متأخر: يوم الاستحقاق، لا يصل شيء ويبدأ حساب التأخر. بعد ثلاثة أيام، يُرسَل تذكير أول؛ وبعد عشرة أيام، تذكير ثانٍ مع كشف المستأجر؛ وبعد عشرين يوماً، تتوقف الرسائل الآلية ويُحال الملف إلى المسيّر، مع كل ما سبق. مثال مركّب: الآجال تُضبط عقداً بعقد.',
      ] },
    releve: { label: 'أسطر الكشف', options: ['الإيجارات المحصَّلة', 'أيام الشغور', 'إصلاح', 'أتعاب الوكالة', 'التحويل للمالك'],
      none: 'لا سطر مفعَّل: يستلم المالك ورقة فارغة، فيتصل بالوكالة. فعّلوا سطراً لتروا ما يضيفه إلى الكشف. مثال مركّب.',
      say: (st, solde) => {
        const parts = [];
        if (st.loyers) parts.push(`إيجارات محصَّلة عن العقارين أ وب، ${iso('+180')}، مع وصلين`);
        if (st.vacance) parts.push(`العقار ج بلا مستأجر مدة ${iso(30)} يوماً، والإعلان منشور منذ ${iso(12)} يوماً`);
        if (st.reparation) parts.push(`إصلاح في العقار ب، ${iso('−30')}، مع فاتورة الحِرفي`);
        if (st.honoraires) parts.push(`أتعاب الوكالة، ${iso('−18')}، حسب عقد التسيير`);
        const end = solde > 0 ? `رصيد الشهر: ${iso(solde)} وحدة تُحوَّل للمالك${st.versement ? '، حُوّلت بتحويل بنكي يوم الخامس، مع المرجع' : '؛ وسطر التحويل غائب، فلا يعرف المالك متى يُدفع له'}.` : `رصيد الشهر: ${iso(String(solde).replace('-', '−'))} وحدة: لا شيء يُحوَّل${solde < 0 ? '، ويُرحَّل الرصيد إلى الشهر الموالي' : ''}.${st.versement ? ' وسطر التحويل يقول ذلك: لا تحويل هذا الشهر.' : ''}`;
        return `كشف الشهر يُظهر: ${semiAr(parts.length ? parts : ['لا سطر فيه رقم'])}. ${end} المبالغ بالوحدات، دون عملة: مثال مركّب.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Logiciel gestion locative · Loyers, quittances · Algérie · 2027', title: ['Logiciel gestion locative :', 'payé jusqu’à quand ?'], titleSize: 60, subtitle: ['Loyers, quittances, relances, état des lieux, espace locataire :', 'ce que fait le logiciel, et comment il est construit'], units: ['Bien A', 'Bien B', 'Bien C'], states: ['à jour', 'payé d’avance', 'en retard'], here: 'Un bien, un contrat, un échéancier', today: 'aujourd’hui' },
    echeancier: {
      title: 'Chaque loyer est payé jusqu’à quand ?', ts: 44,
      alt: 'Un échéancier dessiné bien par bien, de 4 à 24 biens en gestion. Chaque ligne est un bien, sur douze mois ; un trait vertical marque aujourd’hui, le 10 du mois 7. La barre d’un bien va jusqu’au dernier mois payé : elle s’arrête au trait si le loyer est à jour, le dépasse si le loyer a été payé d’avance, s’arrête avant s’il est en retard, et devient un contour vide quand le bien n’a plus de locataire. Avec 12 biens : 7 à jour, 2 payés d’avance, 2 en retard, 1 sans locataire, jusqu’à 144 échéances à suivre dans l’année si chaque loyer est mensuel, 3 mois de loyer en retard et 3 mois sans locataire. Avec 24 biens : 13 à jour, 5 payés d’avance, 4 en retard, 2 sans locataire, jusqu’à 288 échéances à suivre dans l’année, 7 mois de loyer en retard et 5 mois sans locataire. Exemple construit : un parc fictif, des retards inventés.',
      header: 'Un parc locatif, bien par bien, sur douze mois · exemple construit',
      lead: (v, n) => `${v} biens. À jour : ${n.ok} · d’avance : ${n.ahead} · en retard : ${n.late} · sans locataire : ${n.empty}.`,
      today: 'aujourd’hui',
      kinds: ['à jour', 'payés d’avance', 'en retard', 'sans locataire'],
      dues: (n) => `Jusqu’à ${n} échéances à suivre dans l’année, si chaque loyer est mensuel.`,
      sums: (late, empty) => `Retard cumulé : ${late} mois de loyer. Sans locataire : ${empty} mois.`,
      line1: 'Pas « qui a payé ? », mais « payé jusqu’à quand ? ».', note: 'Exemple construit : un parc fictif, des retards inventés.',
    },
    loyer: {
      title: 'Un loyer, trois cas : ce que fait le logiciel', ts: 44,
      alt: 'Le calendrier d’un loyer dû au mois 4, dans un dossier fictif, avec cinq dates : cinq jours avant l’échéance, le jour de l’échéance, trois jours après, dix jours après et vingt jours après. Trois cas. Payé à temps : rappel cinq jours avant ; le jour de l’échéance, le paiement est saisi et la quittance numérotée part ; aucune relance ensuite ; le dossier affiche payé jusqu’à la fin du mois 4, prochaine échéance au mois 5. Payé six mois d’avance : une seule quittance nomme les mois 4 à 9, six échéances sont fermées d’un coup, aucune relance pendant six mois ; le dossier affiche payé jusqu’à la fin du mois 9, prochaine échéance au mois 10, rappel cinq jours avant. En retard : rien n’est reçu le jour de l’échéance ; première relance trois jours après ; deuxième relance dix jours après, avec le relevé du locataire ; vingt jours après, le dossier passe au gérant, qui appelle. Exemple construit : les délais se règlent, contrat par contrat.',
      header: 'Cinq dates autour d’une échéance · exemple construit',
      sent: ['Payé à temps : la quittance part, le mois suivant s’ouvre, sans relance.', 'Payé six mois d’avance : une quittance, six échéances fermées d’un coup.', 'En retard : deux relances dans un ordre écrit, puis le gérant.'],
      strip: ['Mois 4 payé. Prochaine échéance : mois 5.', 'Mois 4 à 9 payés d’un coup. Prochaine échéance : mois 10.', 'Mois 4 non payé. L’échéance reste ouverte, le retard se compte en jours.'],
      steps: [
        [['5 jours avant : un rappel', 'Le locataire reçoit le montant et la date de l’échéance, sur son téléphone.'], ['Jour de l’échéance : le loyer est encaissé', 'Le paiement est saisi. La quittance numérotée part aussitôt au locataire.'], ['3 jours après : rien à faire', 'Le loyer est payé : la première relance ne part pas.'], ['10 jours après : rien à faire', 'La deuxième relance ne part pas non plus.'], ['20 jours après : rien à faire', 'Le gérant n’est pas dérangé. L’échéance du mois 5 est déjà ouverte.']],
        [['5 jours avant : un rappel', 'Le locataire reçoit le montant et la date de l’échéance, sur son téléphone.'], ['Jour de l’échéance : six mois encaissés', 'Une seule quittance, qui nomme les mois 4 à 9. Six échéances sont fermées d’un coup.'], ['3 jours après : rien à faire', 'Aucune relance : les mois 4 à 9 sont couverts.'], ['10 jours après : rien à faire', 'Le dossier affiche « payé jusqu’à la fin du mois 9 ».'], ['20 jours après : rien à faire', 'Le prochain rappel est déjà daté : 5 jours avant l’échéance du mois 10.']],
        [['5 jours avant : un rappel', 'Le locataire reçoit le montant et la date de l’échéance, sur son téléphone.'], ['Jour de l’échéance : rien n’est reçu', 'L’échéance reste ouverte. Le retard commence à se compter, en jours.'], ['3 jours après : première relance', 'Un message court et poli, avec le montant dû et la façon de payer.'], ['10 jours après : deuxième relance', 'Le même ton, avec le relevé du locataire : ce qui est dû, et depuis quand.'], ['20 jours après : le dossier passe au gérant', 'Fin des messages automatiques. Le gérant appelle ; l’appel et sa suite sont notés.']],
      ],
      afterLabel: 'Ce que dit le dossier ensuite',
      after: [
        'Payé jusqu’à la fin du mois 4. Prochaine échéance : mois 5. Une quittance de plus dans l’espace du locataire.',
        'Payé jusqu’à la fin du mois 9. Prochaine échéance : mois 10. Personne n’a à se souvenir de la date.',
        'Mois 4 dû depuis 20 jours. Deux relances envoyées, datées. Le gérant a la main, avec tout l’historique.',
      ],
      line1: 'Les dates sortent du dossier, pas de la mémoire de quelqu’un.', note: 'Exemple construit : les délais se règlent, contrat par contrat.',
    },
    releve: {
      title: 'Le relevé du propriétaire, ligne par ligne', ts: 44,
      alt: 'Le relevé mensuel d’un propriétaire fictif qui a confié trois biens à une agence, dessiné comme une feuille, avec cinq lignes possibles et une colonne qui montre où vont les unités encaissées. Loyers encaissés sur les biens A et B : +180, avec deux quittances jointes. Bien C sans locataire : 30 jours, annonce publiée depuis 12 jours. Réparation dans le bien B : −30, ticket clos et facture de l’artisan jointe. Honoraires de l’agence : −18, selon le mandat, avec le calcul. Versement au propriétaire : virement du 5, référence jointe. Au départ, trois lignes sont activées, les loyers, les honoraires et le versement : le solde du mois est de 162 unités, reversées au propriétaire. Avec les cinq lignes, le solde est de 132 unités. Sans la ligne des loyers, rien n’est encaissé et rien n’est versé. Montants en unités, sans monnaie. Exemple construit.',
      header: 'Un propriétaire, trois biens, un mois · exemple construit',
      lead: 'Chaque ligne a son chiffre et sa pièce. Montants en unités, sans monnaie.',
      sheetHead: 'Relevé du propriétaire', sheetSub: 'Mois 7 · trois biens en gestion',
      lines: [['Loyers encaissés', 'Biens A et B · 2 quittances jointes'], ['Bien C sans locataire', 'Annonce publiée depuis 12 jours'], ['Réparation, bien B', 'Ticket clos · facture de l’artisan jointe'], ['Honoraires de l’agence', 'Selon le mandat · calcul détaillé'], ['Versement au propriétaire', 'Virement du 5 · référence jointe']],
      days: '30 jours', noPay: 'Aucun versement : rien n’a été encaissé',
      offLabel: 'ligne absente',
      totalLabel: 'Solde du mois', totalSub: ['à reverser au propriétaire', 'à reporter sur le mois suivant', 'aucune ligne chiffrée'],
      colLabel: 'Où vont les 180 unités encaissées', colNone: 'Rien d’encaissé : rien à partager',
      legend: ['reversé', 'honoraires', 'réparation'],
      line1: 'Un relevé se croit quand chaque chiffre s’ouvre sur sa pièce.', note: 'Exemple construit : un propriétaire fictif, des montants inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Rental management software · Rents, receipts · Algeria · 2027', title: ['Rental management software:', 'paid until when?'], titleSize: 58, subtitle: ['Rents, receipts, reminders, inventories, the tenant’s space:', 'what the software does, and how it is built'], units: ['Unit A', 'Unit B', 'Unit C'], states: ['up to date', 'paid in advance', 'late'], here: 'One unit, one contract, one schedule', today: 'today' },
    echeancier: {
      title: 'Each rent is paid until when?', ts: 44,
      alt: 'A schedule drawn unit by unit, from 4 to 24 units under management. Each line is a unit, over twelve months; a vertical line marks today, the 10th of month 7. The bar of a unit runs to the last month paid: it stops at the line if the rent is up to date, goes past it if the rent was paid in advance, stops before it if the rent is late, and becomes an empty outline when the unit no longer has a tenant. With 12 units: 7 up to date, 2 paid in advance, 2 late, 1 without a tenant, up to 144 due dates to follow in the year if every rent is monthly, 3 months of rent in arrears and 3 months without a tenant. With 24 units: 13 up to date, 5 paid in advance, 4 late, 2 without a tenant, up to 288 due dates to follow in the year, 7 months of rent in arrears and 5 months without a tenant. Constructed example: a fictional portfolio, invented late rents.',
      header: 'A rental portfolio, unit by unit, over a year · constructed example',
      lead: (v, n) => `${v} units. Up to date: ${n.ok} · in advance: ${n.ahead} · late: ${n.late} · no tenant: ${n.empty}.`,
      today: 'today',
      kinds: ['up to date', 'paid in advance', 'late', 'without a tenant'],
      dues: (n) => `Up to ${n} due dates to follow in the year, if every rent is monthly.`,
      sums: (late, empty) => `Total arrears: ${late} months of rent. Without a tenant: ${empty} months.`,
      line1: 'The question is not “who has paid?” but “paid until when?”.', note: 'Constructed example: a fictional portfolio, invented late rents.',
    },
    loyer: {
      title: 'One rent, three cases: what the software does', ts: 44,
      alt: 'The calendar of a rent due in month 4, in a fictional rental record, with five dates: five days before the due date, the due date, three days after, ten days after and twenty days after. Three cases. Paid on time: a reminder five days before; on the due date the payment is recorded and the numbered receipt is sent; no chasing message afterwards; the record shows paid until the end of month 4, next due date in month 5. Paid six months in advance: a single receipt names months 4 to 9, six due dates are closed in one go, no reminder for six months; the record shows paid until the end of month 9, next due date in month 10, reminder five days before. Late: nothing is received on the due date; first reminder three days after; second reminder ten days after, with the tenant’s statement; twenty days after, the file is handed to the manager, who calls. Constructed example: the delays are settings, contract by contract.',
      header: 'Five dates around one due date · constructed example',
      sent: ['Paid on time: the receipt is sent, the next month opens, no chasing.', 'Paid six months in advance: one receipt, six due dates closed in one go.', 'Late: two reminders in a written order, then the manager.'],
      strip: ['Month 4 paid. Next due date: month 5.', 'Months 4 to 9 paid in one go. Next due date: month 10.', 'Month 4 not paid. The due date stays open, the delay is counted in days.'],
      steps: [
        [['5 days before: a reminder', 'The tenant receives the amount and the due date, on a phone.'], ['Due date: the rent is collected', 'The payment is recorded. The numbered receipt goes to the tenant at once.'], ['3 days after: nothing to do', 'The rent is paid: the first reminder is not sent.'], ['10 days after: nothing to do', 'The second reminder is not sent either.'], ['20 days after: nothing to do', 'The manager is not disturbed. The due date of month 5 is already open.']],
        [['5 days before: a reminder', 'The tenant receives the amount and the due date, on a phone.'], ['Due date: six months collected', 'A single receipt, which names months 4 to 9. Six due dates are closed in one go.'], ['3 days after: nothing to do', 'No reminder: months 4 to 9 are covered.'], ['10 days after: nothing to do', 'The record shows “paid until the end of month 9”.'], ['20 days after: nothing to do', 'The next reminder is already dated: 5 days before the due date of month 10.']],
        [['5 days before: a reminder', 'The tenant receives the amount and the due date, on a phone.'], ['Due date: nothing is received', 'The due date stays open. The delay starts to be counted, in days.'], ['3 days after: first reminder', 'A short, polite message, with the amount due and how to pay.'], ['10 days after: second reminder', 'The same tone, with the tenant’s statement: what is due, and since when.'], ['20 days after: handed to the manager', 'Automatic messages stop. The manager calls; the call and its outcome are noted.']],
      ],
      afterLabel: 'What the record says next',
      after: [
        'Paid until the end of month 4. Next due date: month 5. One more receipt in the tenant’s space.',
        'Paid until the end of month 9. Next due date: month 10. Nobody has to remember the date.',
        'Month 4 due for 20 days. Two reminders sent, dated. The manager takes over, with the whole history.',
      ],
      line1: 'The dates come out of the record, not out of somebody’s memory.', note: 'Constructed example: the delays are settings, contract by contract.',
    },
    releve: {
      title: 'The owner’s statement, line by line', ts: 44,
      alt: 'The monthly statement of a fictional owner who has entrusted three units to an agency, drawn as a sheet, with five possible lines and a column showing where the collected units go. Rents collected on units A and B: +180, with two receipts attached. Unit C without a tenant: 30 days, listing published for 12 days. Repair in unit B: −30, ticket closed and contractor’s invoice attached. Agency fee: −18, according to the management agreement, with the calculation. Payout to the owner: bank transfer on the 5th, reference attached. At the start, three lines are on, the rents, the fee and the payout: the balance of the month is 162 units, paid out to the owner. With all five lines, the balance is 132 units. Without the rents line, nothing is collected and nothing is paid out. Amounts in units, with no currency. Constructed example.',
      header: 'One owner, three units, one month · constructed example',
      lead: 'Each line has its figure and its document. Amounts in units, no currency.',
      sheetHead: 'Owner’s statement', sheetSub: 'Month 7 · three units under management',
      lines: [['Rents collected', 'Units A and B · 2 receipts attached'], ['Unit C without a tenant', 'Listing published for 12 days'], ['Repair, unit B', 'Ticket closed · invoice attached'], ['Agency fee', 'Per the agreement · calculation shown'], ['Payout to the owner', 'Transfer on the 5th · reference attached']],
      days: '30 days', noPay: 'No payout: nothing was collected',
      offLabel: 'line missing',
      totalLabel: 'Balance of the month', totalSub: ['to pay out to the owner', 'carried over to next month', 'no line with a figure'],
      colLabel: 'Where the 180 units collected go', colNone: 'Nothing collected: nothing to share',
      legend: ['paid out', 'agency fee', 'repair'],
      line1: 'A statement is believed when every figure opens onto its document.', note: 'Constructed example: a fictional owner, invented amounts.',
    },
  },
  ar: {
    cover: { eyebrow: `برنامج تسيير الإيجارات · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير الإيجارات:', 'مدفوع إلى متى؟'], titleSize: 64, subtitle: ['الإيجارات، والوصولات، والتذكيرات، والمعاينة، وفضاء المستأجر:', 'ماذا يفعل البرنامج، وكيف يُبنى'], units: ['العقار أ', 'العقار ب', 'العقار ج'], states: ['بلا تأخير', 'مدفوع مسبقاً', 'متأخر'], here: 'لكل عقار عقد وجدول استحقاقات', today: 'اليوم' },
    echeancier: {
      title: 'كل إيجار مدفوع إلى متى؟', ts: 48,
      alt: `جدول استحقاقات مرسوم عقاراً بعقار، من ${iso(4)} إلى ${iso(24)} عقاراً مسيَّراً. كل سطر عقار، على اثني عشر شهراً؛ وخط عمودي يدلّ على اليوم، وهو العاشر من الشهر ${iso(7)}. شريط العقار يمتد إلى آخر شهر مدفوع: يقف عند الخط إذا كان الإيجار بلا تأخير، ويتجاوزه إذا دُفع الإيجار مسبقاً، ويقف قبله إذا كان متأخراً، ويصير إطاراً فارغاً حين لا يبقى في العقار مستأجر. مع ${iso(12)} عقاراً: ${iso(7)} بلا تأخير، و${iso(2)} مدفوعان مسبقاً، و${iso(2)} متأخران، و${iso(1)} بلا مستأجر، وحتى ${iso(144)} استحقاقاً تُتابَع في السنة إذا كان كل إيجار شهرياً، وثلاثة أشهر من الإيجار المتأخر، وثلاثة أشهر بلا مستأجر. مع ${iso(24)} عقاراً: ${iso(13)} بلا تأخير، و${iso(5)} مدفوعة مسبقاً، و${iso(4)} متأخرة، و${iso(2)} بلا مستأجر، وحتى ${iso(288)} استحقاقاً تُتابَع في السنة، و${iso(7)} أشهر من الإيجار المتأخر، و${iso(5)} أشهر بلا مستأجر. مثال مركّب: عقارات متخيَّلة، وتأخرات مخترَعة.`,
      header: 'عقارات مؤجَّرة، عقاراً بعقار، على اثني عشر شهراً · مثال مركّب',
      lead: (v, n) => `العقارات ${iso(v)}. بلا تأخير: ${iso(n.ok)} · مسبقاً: ${iso(n.ahead)} · متأخرة: ${iso(n.late)} · بلا مستأجر: ${iso(n.empty)}.`,
      today: 'اليوم',
      kinds: ['بلا تأخير', 'مدفوعة مسبقاً', 'متأخرة', 'بلا مستأجر'],
      dues: (n) => `حتى ${iso(n)} استحقاقاً تُتابَع في السنة، إذا كان كل إيجار شهرياً.`,
      sums: (late, empty) => `مجموع التأخر: ${iso(late)} من أشهر الإيجار. بلا مستأجر: ${iso(empty)} من الأشهر.`,
      line1: 'السؤال ليس «من دفع؟»، بل «مدفوع إلى متى؟».', note: 'مثال مركّب: عقارات متخيَّلة، وتأخرات مخترَعة.',
    },
    loyer: {
      title: 'إيجار واحد، وثلاث حالات: ماذا يفعل البرنامج', ts: 46,
      alt: `رزنامة إيجار مستحق في الشهر ${iso(4)}، في ملف إيجار متخيَّل، بخمسة تواريخ: قبل الاستحقاق بخمسة أيام، ويوم الاستحقاق، وبعده بثلاثة أيام، وبعده بعشرة أيام، وبعده بعشرين يوماً. ثلاث حالات. دُفع في وقته: تذكير قبل خمسة أيام؛ ويوم الاستحقاق يُسجَّل الدفع ويُرسَل الوصل المرقَّم؛ ولا تذكير بالتأخر بعد ذلك؛ ويُظهر الملف: مدفوع إلى نهاية الشهر ${iso(4)}، والاستحقاق القادم في الشهر ${iso(5)}. دُفع ستة أشهر مسبقاً: وصل واحد يذكر الأشهر من ${iso(4)} إلى ${iso(9)}، وتُغلَق ستة استحقاقات دفعة واحدة، ولا تذكير مدة ستة أشهر؛ ويُظهر الملف: مدفوع إلى نهاية الشهر ${iso(9)}، والاستحقاق القادم في الشهر ${iso(10)}، مع تذكير قبله بخمسة أيام. متأخر: لا يصل شيء يوم الاستحقاق؛ تذكير أول بعد ثلاثة أيام؛ وتذكير ثانٍ بعد عشرة أيام، مع كشف المستأجر؛ وبعد عشرين يوماً، يُحال الملف إلى المسيّر، فيتصل. مثال مركّب: الآجال تُضبط عقداً بعقد.`,
      header: 'خمسة تواريخ حول استحقاق واحد · مثال مركّب',
      sent: ['دُفع في وقته: يُرسَل الوصل، ويُفتح الشهر الموالي، بلا تذكير.', 'دُفع ستة أشهر مسبقاً: وصل واحد، وستة استحقاقات تُغلَق دفعة واحدة.', 'متأخر: تذكيران بترتيب مكتوب، ثم المسيّر.'],
      strip: [`الشهر ${iso(4)} مدفوع. الاستحقاق القادم: الشهر ${iso(5)}.`, `الأشهر من ${iso(4)} إلى ${iso(9)} مدفوعة دفعة واحدة. الاستحقاق القادم: الشهر ${iso(10)}.`, `الشهر ${iso(4)} غير مدفوع. يبقى الاستحقاق مفتوحاً، ويُحسب التأخر بالأيام.`],
      steps: [
        [['قبل خمسة أيام: تذكير', 'يتلقى المستأجر المبلغ وتاريخ الاستحقاق، على هاتفه.'], ['يوم الاستحقاق: حُصّل الإيجار', 'يُسجَّل الدفع. ويُرسَل الوصل المرقَّم إلى المستأجر في الحين.'], ['بعد ثلاثة أيام: لا شيء', 'الإيجار مدفوع: التذكير الأول لا يُرسَل.'], ['بعد عشرة أيام: لا شيء', 'والتذكير الثاني لا يُرسَل كذلك.'], ['بعد عشرين يوماً: لا شيء', `لا يُزعَج المسيّر. واستحقاق الشهر ${iso(5)} مفتوح من قبل.`]],
        [['قبل خمسة أيام: تذكير', 'يتلقى المستأجر المبلغ وتاريخ الاستحقاق، على هاتفه.'], ['يوم الاستحقاق: حُصّلت ستة أشهر', `وصل واحد يذكر الأشهر من ${iso(4)} إلى ${iso(9)}. وتُغلَق ستة استحقاقات دفعة واحدة.`], ['بعد ثلاثة أيام: لا شيء', `لا تذكير: الأشهر من ${iso(4)} إلى ${iso(9)} مغطّاة.`], ['بعد عشرة أيام: لا شيء', `يُظهر الملف: «مدفوع إلى نهاية الشهر ${iso(9)}».`], ['بعد عشرين يوماً: لا شيء', `التذكير القادم مؤرَّخ من الآن: قبل استحقاق الشهر ${iso(10)} بخمسة أيام.`]],
        [['قبل خمسة أيام: تذكير', 'يتلقى المستأجر المبلغ وتاريخ الاستحقاق، على هاتفه.'], ['يوم الاستحقاق: لم يصل شيء', 'يبقى الاستحقاق مفتوحاً. ويبدأ حساب التأخر، بالأيام.'], ['بعد ثلاثة أيام: التذكير الأول', 'رسالة قصيرة ومهذّبة، فيها المبلغ المستحق وطريقة الدفع.'], ['بعد عشرة أيام: التذكير الثاني', 'بالنبرة نفسها، مع كشف المستأجر: ما المستحق، ومنذ متى.'], ['بعد عشرين يوماً: الملف عند المسيّر', 'تتوقف الرسائل الآلية. يتصل المسيّر؛ وتُدوَّن المكالمة وما تلاها.']],
      ],
      afterLabel: 'ماذا يقول الملف بعد ذلك',
      after: [
        `مدفوع إلى نهاية الشهر ${iso(4)}. الاستحقاق القادم: الشهر ${iso(5)}. ووصل جديد في فضاء المستأجر.`,
        `مدفوع إلى نهاية الشهر ${iso(9)}. الاستحقاق القادم: الشهر ${iso(10)}. ولا يحتاج أحد إلى تذكّر التاريخ.`,
        `الشهر ${iso(4)} مستحق منذ ${iso(20)} يوماً. أُرسل تذكيران مؤرَّخان. والملف عند المسيّر، مع كل ما سبق.`,
      ],
      line1: 'التواريخ تخرج من الملف، لا من ذاكرة شخص.', note: 'مثال مركّب: الآجال تُضبط عقداً بعقد.',
    },
    releve: {
      title: 'كشف المالك، سطراً بسطر', ts: 48,
      alt: `الكشف الشهري لمالك متخيَّل أسند ثلاثة عقارات إلى وكالة، مرسوماً في شكل ورقة، بخمسة أسطر ممكنة وعمود يُظهر أين تذهب الوحدات المحصَّلة. إيجارات محصَّلة عن العقارين أ وب: ${iso('+180')}، مع وصلين مرفقين. العقار ج بلا مستأجر: ${iso(30)} يوماً، والإعلان منشور منذ ${iso(12)} يوماً. إصلاح في العقار ب: ${iso('−30')}، التذكرة مغلقة وفاتورة الحِرفي مرفقة. أتعاب الوكالة: ${iso('−18')}، حسب عقد التسيير، مع الحساب. التحويل للمالك: تحويل بنكي يوم الخامس، والمرجع مرفق. في البداية، ثلاثة أسطر مفعَّلة، الإيجارات والأتعاب والتحويل: رصيد الشهر ${iso(162)} وحدة، حُوّلت للمالك. ومع الأسطر الخمسة، الرصيد ${iso(132)} وحدة. ودون سطر الإيجارات، لا شيء محصَّل ولا شيء محوَّل. المبالغ بالوحدات، دون عملة. مثال مركّب.`,
      header: 'مالك واحد، وثلاثة عقارات، وشهر واحد · مثال مركّب',
      lead: 'لكل سطر مفعَّل رقمه ووثيقته. المبالغ بالوحدات، دون عملة.',
      sheetHead: 'كشف المالك', sheetSub: `الشهر ${iso(7)} · ثلاثة عقارات مسيَّرة`,
      lines: [['الإيجارات المحصَّلة', 'العقاران أ وب · وصلان مرفقان'], ['العقار ج بلا مستأجر', `الإعلان منشور منذ ${iso(12)} يوماً`], ['إصلاح، العقار ب', 'تذكرة مغلقة · فاتورة الحِرفي مرفقة'], ['أتعاب الوكالة', 'حسب عقد التسيير · الحساب مفصَّل'], ['التحويل للمالك', 'تحويل يوم الخامس · المرجع مرفق']],
      days: `${iso(30)} يوماً`, noPay: 'لا تحويل: لم يُحصَّل شيء',
      offLabel: 'سطر غائب',
      totalLabel: 'رصيد الشهر', totalSub: ['يُحوَّل للمالك', 'يُرحَّل إلى الشهر الموالي', 'لا سطر فيه رقم'],
      colLabel: `أين تذهب الوحدات المحصَّلة، وهي ${iso(180)}`, colNone: 'لا شيء محصَّل: لا شيء يُقسَّم',
      legend: ['محوَّل للمالك', 'أتعاب', 'إصلاح'],
      line1: 'يُصدَّق الكشف حين يُفتح كل رقم على وثيقته.', note: 'مثال مركّب: مالك متخيَّل، ومبالغ مخترَعة.',
    },
  },
};
