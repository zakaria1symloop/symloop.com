// Data and words of the figures of classeur-mosaique.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the rental company, its workbook, its six bookings, its
// 320 chairs, its twelve columns and the table of needs are invented to explain how a workbook becomes an application.
// No amount of money, no building time, no real person.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. five things to read in the workbook ────────────────────────────────
export const LE_OPT = ['jaune', 'colonne', 'plus2', 'bouton', 'feuil3'];
export const LE_DEF = 'plus2';
export const SPARE = 2; // two spare tables
export const TENT_DAYS = 3; // the day before, the day, the day after
export const BOOKED = [30, 12, 24, 18]; // tables booked, one number per row of the sheet

// ── 2. six bookings, in the order they arrived; day = rank of their Saturday ──
export const TR_OPT = ['tout', 'colonne', 'app'];
export const TR_DEF = 'colonne';
export const ROWS = [{ id: 'A', day: 2, chairs: 200, st: 'jaune' }, { id: 'B', day: 0, chairs: 120, st: 'orange' }, { id: 'C', day: 3, chairs: 80, st: '' }, { id: 'D', day: 1, chairs: 150, st: 'jaune' }, { id: 'E', day: 4, chairs: 60, st: 'jaune' }, { id: 'F', day: 5, chairs: 100, st: '' }];
const byDay = [...ROWS].sort((a, b) => a.day - b.day);
// each line drawn: the booking it shows, and the booking its date really belongs to
export const sorted = (k) => (k === 'colonne' ? ROWS.map((r, i) => ({ row: r, date: byDay[i] })) : byDay.map((r) => ({ row: r, date: r })));
export const wrong = (k) => sorted(k).filter((l) => l.row.id !== l.date.id).length;

// ── 3. chairs asked by a second person for the same Saturday ──────────────
export const CH = { stock: 320, first: 200, min: 20, max: 240, step: 20, def: 200, tile: 10 };
export const left = CH.stock - CH.first;
export const promised = (n) => CH.first + n;
export const missing = (n) => Math.max(0, promised(n) - CH.stock);
export const accepted = (n) => n <= left;

// ── 4. seven needs, four ways: 2 = covered, 1 = to be checked, 0 = not covered ──
export const BE_OPT = ['plusieurs', 'historique', 'telephone', 'droits', 'horsligne', 'dernieres', 'lien'];
export const COVER = { plusieurs: [2, 2, 2, 2], historique: [2, 2, 2, 2], telephone: [0, 2, 2, 2], droits: [0, 2, 2, 2], horsligne: [0, 2, 1, 2], dernieres: [0, 1, 2, 2], lien: [0, 1, 1, 2] };
export const BE_DEF = { plusieurs: true, historique: false, telephone: true, droits: false, horsligne: false, dernieres: true, lien: false };
// the answer is the first column in which every ticked need has a full tile
export const way = (s) => [0, 1, 2, 3].find((w) => BE_OPT.every((k) => !s[k] || COVER[k][w] === 2)) + 1;

// ── 5. twelve columns, three people ───────────────────────────────────────
export const COLS = ['numero', 'client', 'telephone', 'date', 'materiel', 'quantite', 'adresse', 'camion', 'acompte', 'remise', 'note', 'retour'];
export const RO_OPT = ['reservation', 'chauffeur', 'gerant'];
export const RO_DEF = 'reservation';
export const SEES = { reservation: ['date', 'materiel', 'quantite', 'client', 'telephone', 'acompte', 'note'], chauffeur: ['client', 'telephone', 'adresse', 'materiel', 'quantite', 'retour'], gerant: ['date', 'quantite', 'remise', 'retour'] };
export const seen = (k) => SEES[k].length;
export const spared = (k) => COLS.length - seen(k);

// ── the sentences under the controls ──────────────────────────────────────
const LE_SAY = {
  fr: {
    jaune: 'La ligne jaune veut dire « acompte reçu ». Elle ne dit ni qui l’a reçu, ni quand. Elle devient un statut avec un nom, une date et un auteur.',
    colonne: 'La colonne cachée contient les remises, masquées à cause des chauffeurs. Elle devient un droit d’accès : le gérant la voit, et le chauffeur ne la reçoit pas.',
    plus2: `Le « +2 », ce sont deux tables toujours gardées au dépôt. Pour ${BOOKED[0]} tables réservées, la feuille compte ${BOOKED[0]} + ${SPARE} = ${BOOKED[0] + SPARE}. Il devient un réglage nommé « Tables de secours ».`,
    bouton: 'Le bouton archive les livraisons de la semaine, puis vide la feuille. Il devient « Clôturer la semaine » : il demande une confirmation et refuse un deuxième clic.',
    feuil3: `Feuil3 contient une règle : une tente se monte la veille et se démonte le lendemain. Elle devient une durée, ${TENT_DAYS} jours, et l’application bloque la tente toute seule.`,
  },
  en: {
    jaune: 'The yellow row means “deposit received”. It does not say who received it, or when. It becomes a status with a name, a date and an author.',
    colonne: 'The hidden column holds the discounts, hidden because of the drivers. It becomes an access right: the manager sees it, and the driver never receives it.',
    plus2: `The “+2” is two tables always kept at the depot. For ${BOOKED[0]} tables booked, the sheet counts ${BOOKED[0]} + ${SPARE} = ${BOOKED[0] + SPARE}. It becomes a setting named “Spare tables”.`,
    bouton: 'The button archives the week’s deliveries, then empties the sheet. It becomes “Close the week”: it asks for a confirmation and refuses a second click.',
    feuil3: `Sheet3 holds a rule: a tent goes up the day before and comes down the day after. It becomes a duration, ${TENT_DAYS} days, and the app blocks the tent by itself.`,
  },
  ar: {
    jaune: 'السطر الأصفر يعني «العربون مستلَم». لا يقول من استلمه ولا متى. يصبح حالة لها اسم وتاريخ وصاحب.',
    colonne: 'العمود المخفي يحوي التخفيضات، وقد أُخفي بسبب السائقين. يصبح حقّ اطّلاع: يراه المسيّر، ولا يصل إلى السائق أصلاً.',
    plus2: `الرقم «+2» هو طاولتان تبقيان دائماً في المستودع. مقابل ${BOOKED[0]} طاولة محجوزة تحسب الورقة ${BOOKED[0]} + ${SPARE} = ${BOOKED[0] + SPARE}. ويصبح إعداداً اسمه «طاولات احتياطية».`,
    bouton: 'الزر يؤرشف توصيلات الأسبوع ثم يفرّغ الورقة. يصبح «إغلاق الأسبوع»: يطلب تأكيداً ويرفض النقرة الثانية.',
    feuil3: `الورقة Feuil3 تحوي قاعدة: الخيمة تُنصب في اليوم السابق وتُفكّ في اليوم التالي. تصبح مدّة من ${TENT_DAYS} أيام، ويحجز التطبيق الخيمة وحده.`,
  },
};
const TR_SAY = {
  fr: { tout: (n) => `Tout le tableau est trié. Lignes fausses : ${n} sur 6. Chaque client garde son samedi, à condition que personne ne trie autrement demain.`, colonne: (n) => `Seule la colonne des samedis est triée. Lignes fausses : ${n} sur 6. Le client A, qui avait le 17 juillet, se retrouve au 3. Les deux dernières lignes sont justes par hasard.`, app: (n) => `Dans l’application, on trie son propre écran. Lignes fausses : ${n} sur 6. La réservation est une seule pièce, et la couleur est devenue un mot.` },
  en: { tout: (n) => `The whole table is sorted. Wrong rows: ${n} of 6. Each client keeps their Saturday, provided nobody sorts differently tomorrow.`, colonne: (n) => `Only the Saturday column is sorted. Wrong rows: ${n} of 6. Client A, who had 17 July, is now on the 3rd. The last two rows are right by luck.`, app: (n) => `In the app, you sort your own screen. Wrong rows: ${n} of 6. The booking is a single piece, and the colour has become a word.` },
  ar: { tout: (n) => `رُتّب الجدول كله. الأسطر الخاطئة: ${n} من 6. يحتفظ كل زبون بسبته، بشرط ألا يرتّب أحد بطريقة أخرى غداً.`, colonne: (n) => `رُتّب عمود أيام السبت وحده. الأسطر الخاطئة: ${n} من 6. الزبون A الذي كان له يوم 17 جويلية صار في يوم 3. والسطران الأخيران صحيحان بالصدفة.`, app: (n) => `في التطبيق يرتّب كل واحد شاشته هو. الأسطر الخاطئة: ${n} من 6. الحجز قطعة واحدة، واللون صار كلمة.` },
};
const CH_SAY = {
  fr: (n) => `Deuxième demande : ${n} chaises. Avec deux copies, on dit oui : ${CH.first} + ${n} = ${promised(n)} chaises promises pour ${CH.stock}. ${missing(n) ? `Il en manque ${promised(n)} − ${CH.stock} = ${missing(n)}.` : 'Cette fois tout tient, par chance.'} L’application compte ${CH.stock} − ${CH.first} = ${left} : ${accepted(n) ? `elle accepte, et il en reste ${left} − ${n} = ${left - n}.` : `elle refuse et propose les ${left} qui restent.`} ${EX.fr}`,
  en: (n) => `Second request: ${n} chairs. With two copies, the answer is yes: ${CH.first} + ${n} = ${promised(n)} chairs promised out of ${CH.stock}. ${missing(n) ? `${promised(n)} − ${CH.stock} = ${missing(n)} are missing.` : 'This time everything fits, by luck.'} The app counts ${CH.stock} − ${CH.first} = ${left}: ${accepted(n) ? `it accepts, and ${left} − ${n} = ${left - n} remain.` : `it refuses and offers the ${left} that remain.`} ${EX.en}`,
  ar: (n) => `الطلب الثاني: ${n} ${n % 100 ? 'كرسياً' : 'كرسي'}. مع نسختين يكون الجواب نعم: ${CH.first} + ${n} = ${promised(n)} ${promised(n) % 100 ? 'كرسياً موعوداً' : 'كرسي موعود'} من أصل ${CH.stock}. ${missing(n) ? `الناقص: ${promised(n)} − ${CH.stock} = ${missing(n)}.` : 'هذه المرّة يكفي العدد، بالحظّ.'} أما التطبيق فيحسب ${CH.stock} − ${CH.first} = ${left}: ${accepted(n) ? `يقبل، ويبقى ${left} − ${n} = ${left - n}.` : `يرفض ويقترح الباقي وهو ${left}.`} ${EX.ar}`,
};
const NEEDS = {
  fr: ['plusieurs à la fois', 'l’historique', 'un écran sur téléphone', 'chacun sa part', 'sans réseau', 'les dernières chaises gardées', 'le lien avec un autre logiciel'],
  en: ['several at once', 'the history', 'a phone screen', 'each their own part', 'no network', 'the last chairs held', 'the link with other software'],
  ar: ['عدّة أشخاص معاً', 'السجلّ', 'شاشة للهاتف', 'لكلٍّ نصيبه', 'دون شبكة', 'حفظ آخر الكراسي', 'الربط ببرنامج آخر'],
};
const WAYS = {
  fr: ['le classeur partagé, fait proprement', 'un outil sans code branché sur la feuille', 'un produit prêt, s’il en existe un pour votre métier', 'une application construite pour vous'],
  en: ['the shared workbook, done properly', 'a no-code tool plugged into the sheet', 'a ready-made product, if one exists for your trade', 'an app built for you'],
  ar: ['مصنّف مشترك مُعدّ بعناية', 'أداة دون برمجة موصولة بالورقة', 'منتج جاهز، إن وُجد واحد لمهنتكم', 'تطبيق يُبنى لكم'],
};
const list = (l, s) => BE_OPT.map((k, i) => (s[k] ? NEEDS[l][i] : '')).filter(Boolean);
const BE_SAY = {
  fr: (s) => { const a = list('fr', s); return `${a.length ? `Besoins cochés, ${a.length} sur 7 : ${a.join(', ')}.` : 'Aucun besoin coché, 0 sur 7.'} Première colonne sans trou : ${way(s)}, ${WAYS.fr[way(s) - 1]}. Règle construite pour l’exemple.`; },
  en: (s) => { const a = list('en', s); return `${a.length ? `Needs ticked, ${a.length} of 7: ${a.join(', ')}.` : 'No need ticked, 0 of 7.'} First column with no gap: ${way(s)}, ${WAYS.en[way(s) - 1]}. Rule constructed for the example.`; },
  ar: (s) => { const a = list('ar', s); return `${a.length ? `الحاجات المختارة ${a.length} من 7: ${a.join('، ')}.` : 'لا حاجة مختارة، 0 من 7.'} أول عمود دون فراغ: ${way(s)}، ${WAYS.ar[way(s) - 1]}. قاعدة مركّبة للمثال.`; },
};
const RO_SAY = {
  fr: { reservation: (a, b) => `La personne qui réserve voit ${a} colonnes sur 12, et 12 − ${a} = ${b} lui sont épargnées. Sa question : puis-je dire oui, là, au téléphone ?`, chauffeur: (a, b) => `Le chauffeur voit ${a} colonnes sur 12, et 12 − ${a} = ${b} lui sont épargnées. Sa question : où vais-je, et avec quoi ? La remise ne lui est jamais envoyée.`, gerant: (a, b) => `Le gérant voit ${a} colonnes sur 12, et 12 − ${a} = ${b} lui sont épargnées. Sa question : que se passe-t-il samedi, et qu’est-ce qui cloche ?` },
  en: { reservation: (a, b) => `The person who books sees ${a} columns out of 12, and is spared 12 − ${a} = ${b}. Their question: can I say yes, right now, on the phone?`, chauffeur: (a, b) => `The driver sees ${a} columns out of 12, and is spared 12 − ${a} = ${b}. Their question: where am I going, and with what? The discount is never sent to them.`, gerant: (a, b) => `The manager sees ${a} columns out of 12, and is spared 12 − ${a} = ${b}. Their question: what happens on Saturday, and what is wrong?` },
  ar: { reservation: (a, b) => `يرى المكلّف بالحجز ${a} أعمدة من 12، ويُعفى من 12 − ${a} = ${b}. سؤاله: هل أستطيع أن أقول نعم الآن على الهاتف؟`, chauffeur: (a, b) => `يرى السائق ${a} أعمدة من 12، ويُعفى من 12 − ${a} = ${b}. سؤاله: إلى أين أذهب، وبماذا؟ ولا يُرسَل إليه التخفيض أبداً.`, gerant: (a, b) => `يرى المسيّر ${a} أعمدة من 12، ويُعفى من 12 − ${a} = ${b}. سؤاله: ماذا سيحدث يوم السبت، وأين الخلل؟` },
};
const leSay = (l) => (k) => `${LE_SAY[l][k]} ${EX[l]}`;
const trSay = (l) => (k) => `${TR_SAY[l][k](wrong(k))} ${EX[l]}`;
const roSay = (l) => (k) => `${RO_SAY[l][k](seen(k), spared(k))} ${EX[l]}`;

export const CONTROLS = {
  fr: {
    lecture: { label: 'Le détail', options: ['Ligne jaune', 'Colonne cachée', 'Le « +2 »', 'Bouton', 'Feuil3'], say: leSay('fr') },
    tri: { label: 'On trie', options: ['Tout le tableau', 'Une seule colonne', 'Dans l’application'], say: trSay('fr') },
    chaises: { label: 'Deuxième demande', format: (v) => String(v), say: CH_SAY.fr },
    besoins: { label: 'Il faut', options: ['Plusieurs à la fois', 'Historique', 'Écran sur téléphone', 'Chacun sa part', 'Sans réseau', 'Dernières chaises gardées', 'Lien avec un logiciel'], say: BE_SAY.fr },
    roles: { label: 'Qui ouvre ?', options: ['La réservation', 'Le chauffeur', 'Le gérant'], say: roSay('fr') },
  },
  en: {
    lecture: { label: 'The detail', options: ['Yellow row', 'Hidden column', 'The “+2”', 'Button', 'Sheet3'], say: leSay('en') },
    tri: { label: 'Sort', options: ['The whole table', 'One column only', 'In the app'], say: trSay('en') },
    chaises: { label: 'Second request', format: (v) => String(v), say: CH_SAY.en },
    besoins: { label: 'It needs', options: ['Several at once', 'History', 'Phone screen', 'Each their own part', 'No network', 'Last chairs held', 'Link with software'], say: BE_SAY.en },
    roles: { label: 'Who opens it?', options: ['The booking desk', 'The driver', 'The manager'], say: roSay('en') },
  },
  ar: {
    lecture: { label: 'التفصيل', options: ['سطر أصفر', 'عمود مخفي', 'الرقم +2', 'الزر', 'الورقة Feuil3'], say: leSay('ar') },
    tri: { label: 'نرتّب', options: ['الجدول كله', 'عموداً واحداً', 'داخل التطبيق'], say: trSay('ar') },
    chaises: { label: 'الطلب الثاني', format: (v) => String(v), say: CH_SAY.ar },
    besoins: { label: 'نحتاج إلى', options: ['عدّة أشخاص معاً', 'سجلّ', 'شاشة للهاتف', 'لكلٍّ نصيبه', 'العمل دون شبكة', 'حفظ آخر الكراسي', 'ربط ببرنامج'], say: BE_SAY.ar },
    roles: { label: 'من يفتح؟', options: ['الحجز', 'السائق', 'المسيّر'], say: roSay('ar') },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'DU CLASSEUR À L’APPLICATION · ALGÉRIE · 2027', title: ['Transformer un fichier', 'Excel en application'], titleSize: 80, subtitle: ['Chaque case est une décision.', 'Il reste à la lire.'], name: 'Client', cell: ['Client A', 'Client B'] },
    lecture: {
      title: 'Lire le classeur comme un mur ancien', header: 'Choisissez un détail · exemple construit',
      alt: 'Un classeur dessiné en carreaux, avec cinq détails à lire. La ligne jaune : acompte reçu, elle devient un statut daté et signé. La colonne cachée : les remises, elle devient un droit d’accès. La formule +2 : deux tables de secours, 30 + 2 = 32, elle devient un réglage nommé. Le bouton Ne pas toucher : il archive la semaine, il devient un bouton avec confirmation. Feuil3 : une tente est prise 3 jours, elle devient une durée. Exemple construit.',
      cols: ['Client', 'Samedi', 'Tables', 'Occupées'], day: ['17 juil.', '3 juil.', '24 juil.', '10 juil.'], client: 'Client', button: 'NE PAS TOUCHER', tabs: ['Réservations', 'Matériel', 'Calculs', 'Feuil3'],
      file: 'Dans le fichier', app: 'Dans l’application',
      mean: { jaune: ['Une ligne peinte', 'en jaune : l’acompte', 'est arrivé. Par qui,', 'quel jour ? Mystère.'], colonne: ['Une colonne masquée :', 'les remises, « à cause', 'des chauffeurs ». Deux', 'clics la font revenir.'], plus2: ['Un « +2 » dans la', 'formule : deux tables', 'restent au dépôt, au', 'cas où l’une casse.'], bouton: ['Un bouton gris : il', 'archive la semaine et', 'vide la feuille. Deux', 'clics, archive vide.'], feuil3: ['Une feuille oubliée :', 'la tente se monte la', 'veille, se démonte', 'le lendemain.'] },
      ui: { status: 'Acompte reçu', by: '2 juin · par Samia', prev: 'avant : à rappeler', boss: 'Gérant', driver: 'Chauffeur', sees: 'voit la remise', none: 'rien ne lui arrive', spare: 'Tables de secours', since: 'réglé le 4 mai, gérant', close: 'Clôturer la semaine', ask: ['Archiver les livraisons', 'et vider la liste ?'], yes: 'Oui', no: 'Non', tent: 'Tente prise : 3 jours', days: ['Avant', 'Fête', 'Après'], block: 'bloquée toute seule' },
      line1: 'Rien n’est posé par hasard dans un bon fichier.', foot: 'Exemple construit : entreprise et classeur inventés.',
    },
    tri: {
      title: 'Ce qu’un tri fait à six réservations', header: 'Choisissez comment trier · exemple construit',
      alt: 'Six réservations, une couleur de carreau par client. Tri de tout le tableau : 0 ligne fausse sur 6. Tri de la seule colonne des samedis : 4 lignes fausses sur 6, chaque date porte la couleur d’un autre client. Dans l’application : 0 ligne fausse, chaque réservation est une seule pièce et la couleur est devenue un statut écrit. Exemple construit.',
      cols: ['Client', 'Samedi', 'Chaises', 'Statut'], client: 'Client', days: ['3 juil.', '10 juil.', '17 juil.', '24 juil.', '31 juil.', '7 août'], st: { jaune: 'Acompte reçu', orange: 'À rappeler', '': 'En attente' }, wrong: 'Lignes fausses', of: 'sur 6',
      verdict: { tout: 'Les lignes tiennent, pour cette fois.', colonne: 'Les dates ont changé de client.', app: 'Une réservation ne se casse pas.' },
      line1: 'Une ligne vaut par ses cases qui restent ensemble.', foot: 'Exemple construit : six réservations inventées.',
    },
    chaises: {
      title: 'Le même samedi, promis deux fois', header: 'Déplacez le curseur · un carreau = 10 chaises',
      alt: 'Un patio de 32 carreaux, un carreau pour 10 chaises, 320 en tout. Un premier client en a pris 200. Avec deux copies du fichier, une deuxième demande de 200 est acceptée : 200 + 200 = 400 promises, il en manque 400 − 320 = 80, dessinées hors du patio. Dans l’application, il reste 320 − 200 = 120 et la demande de 200 est refusée. Exemple construit.',
      file: 'Deux copies du fichier', app: 'L’application', first: 'premier client : 200', second: 'deuxième demande', outside: 'hors du stock', free: 'encore libres', prom: 'chaises promises', miss: 'il en manque', fits: 'ça tient, par chance', yes: 'Oui', no: 'Non', stay: 'il en restera', only: 'il en reste',
      line1: 'Les dernières chaises ne partent qu’une fois.', foot: 'Exemple construit : 320 chaises, un seul samedi.',
    },
    besoins: {
      title: 'La première colonne sans trou', header: 'Cochez vos besoins · règle construite',
      alt: 'Un tableau de carreaux : sept besoins, quatre façons. Plusieurs à la fois et historique : couverts par les quatre. Écran sur téléphone et chacun sa part : à partir de la façon 2. Sans réseau : 2 et 4, à vérifier pour 3. Dernières chaises gardées : 3 et 4, à vérifier pour 2. Lien avec un logiciel : 4, à vérifier pour 2 et 3. La première colonne sans trou est la réponse. Règle construite pour l’exemple.',
      way: [['Classeur', 'partagé'], ['Outil', 'no-code'], ['Produit', 'prêt'], ['Sur', 'mesure']], need: ['Plusieurs à la fois', 'Historique', 'Écran sur téléphone', 'Chacun sa part', 'Travail sans réseau', 'Dernières chaises gardées', 'Lien avec un logiciel'],
      first: 'Première colonne sans trou :', res: ['Classeur partagé', 'Outil sans code', 'Produit prêt', 'Application sur mesure'], full: 'couvert', half: 'à vérifier', hole: 'non couvert',
      line1: 'Le plus léger qui suffit est le bon.', foot: 'Règle construite. « À vérifier » ne compte pas.',
    },
    roles: {
      title: 'Douze colonnes, et ce que chacun en reçoit', header: 'Choisissez qui ouvre · exemple construit',
      alt: 'Douze colonnes du fichier en carreaux. La réservation en reçoit 7 : samedi, matériel, quantité, client, téléphone, acompte, note. Le chauffeur en reçoit 6 : client, téléphone, adresse, matériel, quantité, retour. Le gérant en reçoit 4 : samedi, quantité, remise, retour. Exemple construit.',
      col: { numero: 'Numéro', client: 'Client', telephone: 'Téléphone', date: 'Samedi', materiel: 'Matériel', quantite: 'Quantité', adresse: 'Adresse', camion: 'Camion', acompte: 'Acompte', remise: 'Remise', note: 'Note', retour: 'Retour' },
      val: { client: 'Client A', telephone: 'Appeler', date: '17 juil.', materiel: 'Chaises', quantite: '200', adresse: 'Salle B', acompte: 'Reçu', remise: 'Accordée', note: 'Livrer tôt', retour: 'À compter' },
      ask: { reservation: 'Puis-je dire oui ?', chauffeur: 'Où, avec quoi ?', gerant: 'Que se passe-t-il samedi ?' }, seen: ['colonnes', 'à l’écran'], spared: ['colonnes', 'épargnées'],
      line1: 'Une application n’est pas la grille en plus petit.', foot: 'Exemple construit : douze colonnes inventées.',
    },
  },
  en: {
    cover: { eyebrow: 'FROM WORKBOOK TO APP · ALGERIA · 2027', title: ['Turn an Excel file', 'into an app'], titleSize: 92, subtitle: ['Every cell is a decision.', 'Someone has to read it.'], name: 'Client', cell: ['Client A', 'Client B'] },
    lecture: {
      title: 'Reading the workbook like an old wall', header: 'Choose a detail · constructed example',
      alt: 'A workbook drawn in tiles, with five details to read. The yellow row: deposit received, it becomes a dated and signed status. The hidden column: the discounts, it becomes an access right. The +2 formula: two spare tables, 30 + 2 = 32, it becomes a named setting. The Do not touch button: it archives the week, it becomes a button with a confirmation. Sheet3: a tent is taken for 3 days, it becomes a duration. Constructed example.',
      cols: ['Client', 'Saturday', 'Tables', 'In use'], day: ['17 July', '3 July', '24 July', '10 July'], client: 'Client', button: 'DO NOT TOUCH', tabs: ['Bookings', 'Equipment', 'Calculations', 'Sheet3'],
      file: 'In the file', app: 'In the app',
      mean: { jaune: ['A row painted yellow:', 'the deposit has come', 'in. From whom, on', 'which day? Unknown.'], colonne: ['A hidden column: the', 'discounts, “because of', 'the drivers”. Two', 'clicks bring it back.'], plus2: ['A “+2” in the formula:', 'two tables always stay', 'at the depot, in case', 'one breaks.'], bouton: ['A grey button: it', 'archives the week and', 'empties the sheet. Two', 'clicks, empty archive.'], feuil3: ['A forgotten sheet: the', 'tent goes up the day', 'before, comes down', 'the day after.'] },
      ui: { status: 'Deposit received', by: '2 June · by Samia', prev: 'before: to call back', boss: 'Manager', driver: 'Driver', sees: 'sees the discount', none: 'receives nothing', spare: 'Spare tables', since: 'set on 4 May, manager', close: 'Close the week', ask: ['Archive the deliveries', 'and empty the list?'], yes: 'Yes', no: 'No', tent: 'Tent taken: 3 days', days: ['Before', 'Party', 'After'], block: 'blocked by itself' },
      line1: 'Nothing is there by accident in a good file.', foot: 'Constructed example: invented company and workbook.',
    },
    tri: {
      title: 'What a sort does to six bookings', header: 'Choose how to sort · constructed example',
      alt: 'Six bookings, one tile colour per client. Sorting the whole table: 0 wrong rows out of 6. Sorting only the Saturday column: 4 wrong rows out of 6, each date carries another client’s colour. In the app: 0 wrong rows, each booking is a single piece and the colour has become a written status. Constructed example.',
      cols: ['Client', 'Saturday', 'Chairs', 'Status'], client: 'Client', days: ['3 July', '10 July', '17 July', '24 July', '31 July', '7 Aug.'], st: { jaune: 'Deposit in', orange: 'Call back', '': 'Waiting' }, wrong: 'Wrong rows', of: 'of 6',
      verdict: { tout: 'The rows hold, this time.', colonne: 'The dates have changed client.', app: 'A booking does not break apart.' },
      line1: 'A row is only a row while its cells stay together.', foot: 'Constructed example: six invented bookings.',
    },
    chaises: {
      title: 'The same Saturday, promised twice', header: 'Move the slider · one tile = 10 chairs',
      alt: 'A courtyard of 32 tiles, one tile for 10 chairs, 320 in all. A first client has taken 200. With two copies of the file, a second request for 200 is accepted: 200 + 200 = 400 promised, 400 − 320 = 80 are missing, drawn outside the courtyard. In the app, 320 − 200 = 120 remain and the request for 200 is refused. Constructed example.',
      file: 'Two copies of the file', app: 'The app', first: 'first client: 200', second: 'second request', outside: 'beyond the stock', free: 'still free', prom: 'chairs promised', miss: 'missing', fits: 'it fits, by luck', yes: 'Yes', no: 'No', stay: 'will remain', only: 'remain',
      line1: 'The last chairs can only leave once.', foot: 'Constructed example: 320 chairs, a single Saturday.',
    },
    besoins: {
      title: 'The first column with no gap', header: 'Tick your needs · constructed rule',
      alt: 'A table of tiles: seven needs, four ways. Several at once and history: covered by all four. Phone screen and each their own part: from way 2. No network: 2 and 4, to be checked for 3. Last chairs held: 3 and 4, to be checked for 2. Link with software: 4, to be checked for 2 and 3. The first column with no gap is the answer. Rule constructed for the example.',
      way: [['Shared', 'file'], ['No-code', 'tool'], ['Ready', 'product'], ['Built', 'for you']], need: ['Several at once', 'History', 'Phone screen', 'Each their own part', 'Work with no network', 'Last chairs held', 'Link with software'],
      first: 'First column with no gap:', res: ['Shared workbook', 'No-code tool', 'Ready-made product', 'App built for you'], full: 'covered', half: 'to check', hole: 'not covered',
      line1: 'The lightest one that is enough is the right one.', foot: 'Constructed rule. “To check” does not count.',
    },
    roles: {
      title: 'Twelve columns, and what each person gets', header: 'Choose who opens it · constructed example',
      alt: 'Twelve columns of the file as tiles. The booking desk receives 7: Saturday, equipment, quantity, client, phone, deposit, note. The driver receives 6: client, phone, address, equipment, quantity, return. The manager receives 4: Saturday, quantity, discount, return. Constructed example.',
      col: { numero: 'Number', client: 'Client', telephone: 'Phone', date: 'Saturday', materiel: 'Equipment', quantite: 'Quantity', adresse: 'Address', camion: 'Truck', acompte: 'Deposit', remise: 'Discount', note: 'Note', retour: 'Return' },
      val: { client: 'Client A', telephone: 'Call', date: '17 July', materiel: 'Chairs', quantite: '200', adresse: 'Hall B', acompte: 'Received', remise: 'Granted', note: 'Come early', retour: 'To count' },
      ask: { reservation: 'Can I say yes?', chauffeur: 'Where, with what?', gerant: 'What happens on Saturday?' }, seen: ['columns', 'on screen'], spared: ['columns', 'spared'],
      line1: 'An app is not a smaller grid.', foot: 'Constructed example: twelve invented columns.',
    },
  },
  ar: {
    cover: { eyebrow: 'من المصنّف إلى التطبيق · الجزائر · 2027', title: ['تحويل ملف اكسل', 'إلى تطبيق'], titleSize: 100, subtitle: ['كل خانة قرار اتُّخذ يوماً.', 'ويبقى أن نقرأه.'], name: 'الزبون', cell: ['الزبون A', 'الزبون B'] },
    lecture: {
      title: 'قراءة المصنّف كما يُقرأ جدار قديم', header: 'اختاروا تفصيلاً · مثال مركّب',
      alt: 'مصنّف مرسوم بقطع الزليج وفيه خمسة تفاصيل تُقرأ. السطر الأصفر: العربون مستلَم، ويصبح حالة لها تاريخ وصاحب. العمود المخفي: التخفيضات، ويصبح حقّ اطّلاع. الصيغة +2: طاولتان احتياطيتان، 30 + 2 = 32، وتصبح إعداداً له اسم. زر «لا تلمس»: يؤرشف الأسبوع، ويصبح زرّاً مع تأكيد. الورقة Feuil3: الخيمة تُحجز 3 أيام، وتصبح مدّة. مثال مركّب.',
      cols: ['الزبون', 'السبت', 'الطاولات', 'المشغولة'], day: ['17 جويلية', '3 جويلية', '24 جويلية', '10 جويلية'], client: 'الزبون', button: 'لا تلمس', tabs: ['الحجوزات', 'العتاد', 'الحسابات', 'Feuil3'],
      file: 'في الملف', app: 'في التطبيق',
      mean: { jaune: ['سطر ملوّن بالأصفر:', 'وصل العربون.', 'من استلمه، وفي', 'أي يوم؟ لا نعرف.'], colonne: ['عمود مخفي فيه', 'التخفيضات، «بسبب', 'السائقين». نقرتان', 'تكفيان ليظهر.'], plus2: ['«+2» داخل الصيغة:', 'طاولتان تبقيان في', 'المستودع، تحسّباً', 'لكسر إحداها.'], bouton: ['زر رمادي: يؤرشف', 'الأسبوع ويفرّغ', 'الورقة. نقرتان', 'فالأرشيف فارغ.'], feuil3: ['ورقة منسيّة: الخيمة', 'تُنصب في اليوم', 'السابق وتُفكّ في', 'اليوم التالي.'] },
      ui: { status: 'العربون مستلَم', by: '2 جوان · سامية', prev: 'من قبل: للاتصال به', boss: 'المسيّر', driver: 'السائق', sees: 'يرى التخفيض', none: 'لا يصله شيء', spare: 'طاولات احتياطية', since: 'ضبطه المسيّر يوم 4 ماي', close: 'إغلاق الأسبوع', ask: ['أرشفة التوصيلات', 'وتفريغ القائمة؟'], yes: 'نعم', no: 'لا', tent: 'الخيمة محجوزة 3 أيام', days: ['قبل', 'الحفل', 'بعد'], block: 'تُحجز وحدها' },
      line1: 'لا شيء موضوع بالصدفة في ملف جيّد.', foot: 'مثال مركّب: شركة ومصنّف من الخيال.',
    },
    tri: {
      title: 'ماذا يفعل الترتيب بستة حجوزات', header: 'اختاروا طريقة الترتيب · مثال مركّب',
      alt: 'ستة حجوزات، ولكل زبون لون من الزليج. ترتيب الجدول كله: 0 سطر خاطئ من 6. ترتيب عمود أيام السبت وحده: 4 أسطر خاطئة من 6، وكل تاريخ يحمل لون زبون آخر. في التطبيق: 0 سطر خاطئ، وكل حجز قطعة واحدة، واللون صار حالة مكتوبة. مثال مركّب.',
      cols: ['الزبون', 'السبت', 'الكراسي', 'الحالة'], client: 'الزبون', days: ['3 جويلية', '10 جويلية', '17 جويلية', '24 جويلية', '31 جويلية', '7 أوت'], st: { jaune: 'العربون وصل', orange: 'للاتصال به', '': 'في الانتظار' }, wrong: 'الأسطر الخاطئة', of: 'من 6',
      verdict: { tout: 'الأسطر متماسكة هذه المرّة.', colonne: 'التواريخ غيّرت أصحابها.', app: 'الحجز لا يتفكّك.' },
      line1: 'السطر سطر ما دامت خاناته معاً.', foot: 'مثال مركّب: ستة حجوزات من الخيال.',
    },
    chaises: {
      title: 'السبت نفسه، موعود مرّتين', header: 'حرّكوا المؤشّر · القطعة = 10 كراسي',
      alt: 'فناء من 32 قطعة زليج، كل قطعة 10 كراسي، والمجموع 320. زبون أول أخذ 200. مع نسختين من الملف يُقبل طلب ثانٍ بـ200: 200 + 200 = 400 موعودة، والناقص 400 − 320 = 80 مرسوم خارج الفناء. في التطبيق يبقى 320 − 200 = 120 ويُرفض طلب 200. مثال مركّب.',
      file: 'نسختان من الملف', app: 'التطبيق', first: 'الزبون الأول: 200', second: 'الطلب الثاني', outside: 'خارج المخزون', free: 'ما زالت متاحة', prom: 'كراسي موعودة', miss: 'الناقص', fits: 'العدد يكفي بالحظّ', yes: 'نعم', no: 'لا', stay: 'سيبقى', only: 'يبقى',
      line1: 'آخر الكراسي لا تخرج إلا مرّة واحدة.', foot: 'مثال مركّب: 320 كرسياً ويوم سبت واحد.',
    },
    besoins: {
      title: 'أول عمود دون فراغ', header: 'اختاروا حاجاتكم · قاعدة مركّبة',
      alt: 'جدول من قطع الزليج: سبع حاجات وأربع طرق. عدّة أشخاص معاً والسجلّ: تغطّيهما الطرق الأربع. شاشة للهاتف ولكلٍّ نصيبه: ابتداءً من الطريقة 2. دون شبكة: 2 و4، وتُراجَع في 3. حفظ آخر الكراسي: 3 و4، وتُراجَع في 2. الربط ببرنامج: 4، وتُراجَع في 2 و3. أول عمود دون فراغ هو الجواب. قاعدة مركّبة للمثال.',
      way: [['مصنّف', 'مشترك'], ['أداة دون', 'برمجة'], ['منتج', 'جاهز'], ['حسب', 'الطلب']], need: ['عدّة أشخاص معاً', 'سجلّ التغييرات', 'شاشة للهاتف', 'لكلٍّ نصيبه', 'العمل دون شبكة', 'حفظ آخر الكراسي', 'الربط ببرنامج آخر'],
      first: 'أول عمود دون فراغ:', res: ['مصنّف مشترك', 'أداة دون برمجة', 'منتج جاهز', 'تطبيق حسب الطلب'], full: 'مغطّى', half: 'للتحقّق', hole: 'غير مغطّى',
      line1: 'أخفّ ما يكفي هو المناسب.', foot: 'قاعدة مركّبة. و«للتحقّق» لا تُحتسب.',
    },
    roles: {
      title: 'اثنا عشر عموداً، وما يصل إلى كل واحد', header: 'اختاروا من يفتح · مثال مركّب',
      alt: 'اثنا عشر عموداً من الملف على شكل زليج. يصل إلى الحجز 7: السبت والعتاد والكمية والزبون والهاتف والعربون والملاحظة. ويصل إلى السائق 6: الزبون والهاتف والعنوان والعتاد والكمية والإرجاع. ويصل إلى المسيّر 4: السبت والكمية والتخفيض والإرجاع. مثال مركّب.',
      col: { numero: 'الرقم', client: 'الزبون', telephone: 'الهاتف', date: 'السبت', materiel: 'العتاد', quantite: 'الكمية', adresse: 'العنوان', camion: 'الشاحنة', acompte: 'العربون', remise: 'التخفيض', note: 'ملاحظة', retour: 'الإرجاع' },
      val: { client: 'الزبون A', telephone: 'اتصال', date: '17 جويلية', materiel: 'كراسي', quantite: '200', adresse: 'القاعة B', acompte: 'مستلَم', remise: 'ممنوح', note: 'توصيل مبكّر', retour: 'للعدّ' },
      ask: { reservation: 'هل أقول نعم؟', chauffeur: 'إلى أين، وبماذا؟', gerant: 'ماذا يحدث يوم السبت؟' }, seen: ['أعمدة', 'على الشاشة'], spared: ['أعمدة', 'لا تظهر'],
      line1: 'التطبيق ليس الجدول نفسه بحجم أصغر.', foot: 'مثال مركّب: اثنا عشر عموداً من الخيال.',
    },
  },
};
