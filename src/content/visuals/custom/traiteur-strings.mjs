// Words drawn inside the figures of traiteur.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one catering business: the clients
// "Famille B.", "Société C.", "Famille D." and "Famille F." are placeholders, and the menus, the guest counts, the
// quantities per portion, the ratios (tables of 10, one tray for 8 guests, one server for 20), the hours, the dates
// and the equipment counts are invented for the drawings. None of them is a measurement, a norm or a rule set by any
// authority: quantities per portion, ratios and preparation lead times are settings the caterer enters.
// No amount of money and no percentage anywhere.
const iso = (x) => '⁦' + x + '⁩';
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);

// the guest range of the "convives" figure (constructed): 80 to 480 in steps of 40, so every quantity is exact
export const G_MIN = 80;
export const G_MAX = 480;
export const G_STEP = 40;
export const G_DEF = 280;
export const GV = Array.from({ length: (G_MAX - G_MIN) / G_STEP + 1 }, (_, i) => G_MIN + i * G_STEP);
// per portion (constructed recipe sheet): semolina 100 g, lamb 150 g, bourek 2 pieces; tables of 10, 1 tray per 8
// guests, 1 server per 20 guests
export const PER = { semoule: 100, agneau: 150, bourek: 2 };
export const TABLE = 10;
export const TRAY = 8;
export const SERVER = 20;
export const qty = (n) => ({ semoule: (n * PER.semoule) / 1000, agneau: (n * PER.agneau) / 1000, bourek: n * PER.bourek, tables: n / TABLE, trays: n / TRAY, servers: n / SERVER });

// the Saturday figure: four situations
export const SAT = ['un', 'deux', 'four', 'camion'];
export const S_DEF = 'four';

// the return figure: [key, sent, back when the line is not complete]
export const ITEMS = [['assiettes', 300, 260], ['verres', 300, 288], ['chauffe', 8, 6], ['plateaux', 36, 34], ['nappes', 30, 29], ['bacs', 12, 11]];
export const I_ON = ['verres', 'plateaux', 'nappes', 'bacs'];
export const SENT_TOTAL = ITEMS.reduce((a, [, n]) => a + n, 0); // 686
export const backOf = (st) => ITEMS.reduce((a, [k, n, b]) => a + (st[k] ? n : b), 0);

const missFr = { assiettes: (n) => `${n} assiette${n > 1 ? 's' : ''}`, verres: (n) => `${n} verre${n > 1 ? 's' : ''}`, chauffe: (n) => `${n} chauffe-plat${n > 1 ? 's' : ''}`, plateaux: (n) => `${n} plateau${n > 1 ? 'x' : ''}`, nappes: (n) => `${n} nappe${n > 1 ? 's' : ''}`, bacs: (n) => `${n} bac${n > 1 ? 's' : ''} isotherme${n > 1 ? 's' : ''}` };
const missEn = { assiettes: (n) => `${n} plate${n > 1 ? 's' : ''}`, verres: (n) => `${n} glass${n > 1 ? 'es' : ''}`, chauffe: (n) => `${n} chafing dish${n > 1 ? 'es' : ''}`, plateaux: (n) => `${n} tray${n > 1 ? 's' : ''}`, nappes: (n) => `${n} tablecloth${n > 1 ? 's' : ''}`, bacs: (n) => `${n} insulated box${n > 1 ? 'es' : ''}` };
const missAr = { assiettes: (n) => `الصحون: ${iso(n)}`, verres: (n) => `الكؤوس: ${iso(n)}`, chauffe: (n) => `سخّانات الأطباق: ${iso(n)}`, plateaux: (n) => `الصواني: ${iso(n)}`, nappes: (n) => `المفارش: ${iso(n)}`, bacs: (n) => `صناديق حافظة: ${iso(n)}` };
const missArSay = { assiettes: 'الصحون', verres: 'الكؤوس', chauffe: 'سخّانات الأطباق', plateaux: 'الصواني', nappes: 'المفارش', bacs: 'الصناديق الحافظة' };
const missing = (st, words) => ITEMS.filter(([k]) => !st[k]).map(([k, n, b]) => words[k](n - b));
export const MISS = { fr: missFr, en: missEn, ar: missAr };

export const CONTROLS = {
  fr: {
    convives: { label: 'Convives confirmés', format: (v) => `${v} convives`,
      say(v) {
        const q = qty(v);
        return `${v} convives confirmés : la fiche de production montre ${v} portions, soit ${q.semoule} kg de semoule (100 g par portion), ${q.agneau} kg d’agneau (150 g par portion) et ${q.bourek} bourek (2 par convive). En salle : ${q.tables} tables de 10, ${q.trays} plateaux (1 pour 8 convives) et ${q.servers} serveurs prévus (1 pour 20). La liste d’achats et la sortie de stock suivent le même nombre. Les quantités par portion et les ratios sont des réglages du traiteur, fiche par fiche. Exemple construit : menu, quantités et ratios inventés.`;
      } },
    samedi: { label: 'Le samedi 12/06', options: ['Un événement', 'Deux qui passent', 'Deux sur le four', 'Deux sur le camion'],
      say: {
        un: 'Un événement. Le mariage de la Famille B. (280 convives, service à 20:00) occupe le four de 10:00 à 15:00, le camion de 16:00 à 18:00 et l’équipe A de 17:00 à minuit. La vérification de capacité ne trouve aucun chevauchement : l’événement peut passer de « option » à « confirmé » quand l’acompte est reçu. Exemple construit : clients, heures et ressources inventés.',
        deux: 'Deux événements qui passent. Le déjeuner de la Société C. (60 convives, service à 12:30) cuit de 07:00 à 10:00, part en camion à 10:30 et le camion rentre à 14:00 ; le mariage de la Famille B. prend le four à 10:00 et le camion à 16:00. Aucune ressource n’est demandée deux fois à la même heure : les deux peuvent être confirmés. Exemple construit : clients, heures et ressources inventés.',
        four: 'Deux événements sur le même four. Le mariage de la Famille D. (200 convives, service à 21:00) demande le four de 12:00 à 16:00, alors que la Famille B. l’occupe jusqu’à 15:00 : trois heures de chevauchement. Le logiciel ne confirme pas le deuxième événement ; il reste en option, et l’écran montre les heures où le four est libre (06:00 à 10:00, puis après 15:00). C’est le gérant qui décide. Exemple construit : clients, heures et ressources inventés.',
        camion: 'Deux événements sur le même camion. Les fiançailles de la Famille F. (120 convives, service à 19:00) demandent le camion de 16:30 à 18:30, alors qu’il livre la Famille B. jusqu’à 18:00. Le logiciel bloque la confirmation telle quelle et montre les créneaux libres du camion (avant 16:00, après 18:00), ou la possibilité d’un deuxième véhicule si le traiteur en a un. Exemple construit : clients, heures et ressources inventés.',
      } },
    retour: { label: 'Revenu au complet', options: ['Assiettes · 300', 'Verres · 300', 'Chauffe-plats · 8', 'Plateaux · 36', 'Nappes · 30', 'Bacs isothermes · 12'],
      say(st) {
        const n = ITEMS.filter(([k]) => st[k]).length; const back = backOf(st); const miss = missing(st, missFr);
        if (!miss.length) return `Tout est revenu : ${back} pièces sur ${SENT_TOTAL}, 6 lignes sur 6 au complet. Le retour est compté, signé par la personne qui l’a fait, et l’événement Mariage · Famille B. peut être clôturé. Exemple construit : articles et quantités inventés.`;
        return `Revenu : ${back} pièces sur ${SENT_TOTAL} ; ${n} ligne${n > 1 ? 's' : ''} sur 6 au complet. Manque : ${listFr(miss)}. Les manquants restent rattachés à l’événement Mariage · Famille B. du 12/06, qui reste ouvert jusqu’à leur retour ou jusqu’à une décision notée au journal, avec son auteur. Exemple construit : articles et quantités inventés.`;
      } },
  },
  en: {
    convives: { label: 'Confirmed guests', format: (v) => `${v} guests`,
      say(v) {
        const q = qty(v);
        return `${v} confirmed guests: the production sheet shows ${v} portions, that is ${q.semoule} kg of semolina (100 g per portion), ${q.agneau} kg of lamb (150 g per portion) and ${q.bourek} bourek (2 per guest). In the hall: ${q.tables} tables of 10, ${q.trays} trays (1 for 8 guests) and ${q.servers} servers planned (1 for 20). The purchase list and the stock issue follow the same number. Quantities per portion and ratios are the caterer’s settings, sheet by sheet. Constructed example: menu, quantities and ratios invented.`;
      } },
    samedi: { label: 'Saturday 12/06', options: ['One event', 'Two that fit', 'Two on the oven', 'Two on the van'],
      say: {
        un: 'One event. The wedding of Family B. (280 guests, service at 20:00) uses the oven from 10:00 to 15:00, the van from 16:00 to 18:00 and team A from 17:00 to midnight. The capacity check finds no overlap: the event can move from “option” to “confirmed” when the deposit is received. Constructed example: clients, hours and resources invented.',
        deux: 'Two events that fit. The lunch for Company C. (60 guests, service at 12:30) cooks from 07:00 to 10:00, leaves by van at 10:30 and the van is back at 14:00; the wedding of Family B. takes the oven at 10:00 and the van at 16:00. No resource is asked for twice at the same time: both can be confirmed. Constructed example: clients, hours and resources invented.',
        four: 'Two events on the same oven. The wedding of Family D. (200 guests, service at 21:00) asks for the oven from 12:00 to 16:00, while Family B. uses it until 15:00: three hours of overlap. The software does not confirm the second event; it stays an option, and the screen shows when the oven is free (06:00 to 10:00, then after 15:00). The manager decides. Constructed example: clients, hours and resources invented.',
        camion: 'Two events on the same van. The engagement party of Family F. (120 guests, service at 19:00) asks for the van from 16:30 to 18:30, while it is delivering Family B. until 18:00. The software blocks the confirmation as it stands and shows the van’s free slots (before 16:00, after 18:00), or a second vehicle if the caterer has one. Constructed example: clients, hours and resources invented.',
      } },
    retour: { label: 'Came back complete', options: ['Plates · 300', 'Glasses · 300', 'Chafing dishes · 8', 'Trays · 36', 'Tablecloths · 30', 'Insulated boxes · 12'],
      say(st) {
        const n = ITEMS.filter(([k]) => st[k]).length; const back = backOf(st); const miss = missing(st, missEn);
        if (!miss.length) return `Everything came back: ${back} pieces of ${SENT_TOTAL}, 6 lines of 6 complete. The return is counted and signed by the person who did it, and the event Wedding · Family B. can be closed. Constructed example: items and quantities invented.`;
        return `Back: ${back} pieces of ${SENT_TOTAL}; ${n} line${n === 1 ? '' : 's'} of 6 complete. Missing: ${listEn(miss)}. The missing items stay attached to the event Wedding · Family B. of 12/06, which stays open until they come back or until a decision is recorded in the log, with its author. Constructed example: items and quantities invented.`;
      } },
  },
  ar: {
    convives: { label: 'المدعوّون المؤكَّدون', format: (v) => `المدعوّون: ${iso(v)}`,
      say(v) {
        const q = qty(v);
        return `المدعوّون المؤكَّدون: ${iso(v)}. تُظهر ورقة الإنتاج ${iso(v)} حصة، أي ${iso(q.semoule)} كلغ من السميد (${iso(100)} غ للحصة)، و${iso(q.agneau)} كلغ من لحم الخروف (${iso(150)} غ للحصة)، و${iso(q.bourek)} قطعة بوراك (قطعتان لكل مدعوّ). وفي القاعة: ${iso(q.tables)} طاولة من ${iso(10)}، و${iso(q.trays)} صينية (واحدة لكل ${iso(8)} مدعوّين)، و${iso(q.servers)} نادلاً مبرمَجاً (واحد لكل ${iso(20)}). وتتبع قائمة المشتريات والخروج من المخزون العدد نفسه. والكميات للحصة والنِّسب إعدادات يضبطها ممون الحفلات، بطاقةً ببطاقة. مثال مركّب: القائمة والكميات والنِّسب مخترَعة.`;
      } },
    samedi: { label: `السبت ${iso('12/06')}`, options: ['مناسبة واحدة', 'مناسبتان تمرّان', 'مناسبتان على الفرن', 'مناسبتان على الشاحنة'],
      say: {
        un: `مناسبة واحدة. عرس العائلة ب. (${iso(280)} مدعوّاً، والخدمة على ${iso('20:00')}) يشغل الفرن من ${iso('10:00')} إلى ${iso('15:00')}، والشاحنة من ${iso('16:00')} إلى ${iso('18:00')}، والفريق ${iso('A')} من ${iso('17:00')} إلى منتصف الليل. ولا يجد التحقّق من الطاقة أي تداخل: يمكن أن تنتقل المناسبة من «خيار» إلى «مؤكَّدة» حين يُستلَم العربون. مثال مركّب: الزبائن والساعات والموارد مخترَعة.`,
        deux: `مناسبتان تمرّان. غداء الشركة ج. (${iso(60)} مدعوّاً، والخدمة على ${iso('12:30')}) يُطهى من ${iso('07:00')} إلى ${iso('10:00')}، وينطلق بالشاحنة على ${iso('10:30')}، وتعود الشاحنة على ${iso('14:00')}؛ وعرس العائلة ب. يأخذ الفرن على ${iso('10:00')} والشاحنة على ${iso('16:00')}. لا مورد مطلوب مرتين في الساعة نفسها: يمكن تأكيد المناسبتين. مثال مركّب: الزبائن والساعات والموارد مخترَعة.`,
        four: `مناسبتان على الفرن نفسه. عرس العائلة د. (${iso(200)} مدعوّ، والخدمة على ${iso('21:00')}) يطلب الفرن من ${iso('12:00')} إلى ${iso('16:00')}، بينما تشغله العائلة ب. إلى ${iso('15:00')}: ثلاث ساعات من التداخل. لا يؤكّد البرنامج المناسبة الثانية؛ فتبقى خياراً، وتُظهر الشاشة الساعات التي يكون فيها الفرن شاغراً (من ${iso('06:00')} إلى ${iso('10:00')}، ثم بعد ${iso('15:00')}). والمسيّر هو من يقرّر. مثال مركّب: الزبائن والساعات والموارد مخترَعة.`,
        camion: `مناسبتان على الشاحنة نفسها. خطوبة العائلة ف. (${iso(120)} مدعوّاً، والخدمة على ${iso('19:00')}) تطلب الشاحنة من ${iso('16:30')} إلى ${iso('18:30')}، بينما تكون في توصيل العائلة ب. إلى ${iso('18:00')}. يمنع البرنامج التأكيد كما هو، ويُظهر الفترات الشاغرة للشاحنة (قبل ${iso('16:00')}، وبعد ${iso('18:00')})، أو إمكانية مركبة ثانية إن كانت لدى ممون الحفلات. مثال مركّب: الزبائن والساعات والموارد مخترَعة.`,
      } },
    retour: { label: 'عاد كاملاً', options: [`صحون · ${iso(300)}`, `كؤوس · ${iso(300)}`, `سخّانات أطباق · ${iso(8)}`, `صوانٍ · ${iso(36)}`, `مفارش · ${iso(30)}`, `صناديق حافظة · ${iso(12)}`],
      say(st) {
        const n = ITEMS.filter(([k]) => st[k]).length; const back = backOf(st); const miss = ITEMS.filter(([k]) => !st[k]).map(([k, n, b]) => `${missArSay[k]} (${iso(n - b)})`);
        if (!miss.length) return `عاد كل شيء: ${iso(back)} قطعة من ${iso(SENT_TOTAL)}، والأسطر الكاملة ${iso(6)} من ${iso(6)}. والإرجاع معدود وموقَّع من الشخص الذي قام به، ويمكن إغلاق مناسبة «عرس · العائلة ب.». مثال مركّب: الأصناف والكميات مخترَعة.`;
        return `القطع العائدة: ${iso(back)} من ${iso(SENT_TOTAL)}؛ والأسطر الكاملة: ${iso(n)} من ${iso(6)}. الناقص: ${listAr(miss)}. ويبقى الناقص مربوطاً بمناسبة «عرس · العائلة ب.» ليوم ${iso('12/06')}، التي تبقى مفتوحة إلى أن يعود أو إلى أن يُسجَّل قرار في السجلّ، مع صاحبه. مثال مركّب: الأصناف والكميات مخترَعة.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Traiteur · Algérie · 2027', title: ['Logiciel traiteur :', 'du devis au matériel revenu'], titleSize: 56, subtitle: ['Le devis par convive, les fiches techniques, la production,', 'les extras, le matériel et les acomptes, au même endroit'], hall: '280 convives · 28 tables', quote: 'V3 accepté', back: 'Retour du matériel', lines: [['Assiettes', '300 / 300'], ['Chauffe-plats', '8 / 8'], ['Plateaux', '36 / 36']] },
    versions: {
      title: 'Un devis, trois versions, une acceptée', ts: 44,
      alt: 'À gauche, la demande de la Famille B., saisie une fois : mariage, le 12/06 à 20:00, dans une salle des fêtes, 300 convives, service à table. À droite, le devis en trois versions côte à côte. V1 du 03/05 : 300 convives, chorba, bourek, couscous, gâteaux et fruits, remplacée. V2 du 10/05 : 320 convives, les fruits barrés parce que le client les a retirés, remplacée. V3 du 20/05 : 280 convives, sans les fruits, acceptée par le client. En dessous, une courbe du nombre de convives : 300 le 03/05, 320 le 10/05, 280 le 20/05, une ligne dorée à la date limite du 05/06, puis une branche en pointillés : 12 convives de plus demandés le 09/06, enregistrés comme demande de modification à valider. La cuisine reçoit la version acceptée : V3, 280 convives. Exemple construit : client, menus, nombres et dates inventés.',
      header: 'La demande, le devis et le nombre de convives · exemple construit',
      lead: 'Chaque version garde ce qui change ; la cuisine reçoit l’acceptée.',
      reqTitle: 'La demande',
      req: [['Client', 'Famille B.'], ['Événement', 'Mariage'], ['Date', '12/06 · 20:00'], ['Lieu', 'Salle des fêtes'], ['Convives', '300'], ['Service', 'À table']],
      verTitle: 'Le devis, version par version',
      vers: [['V1 · 03/05', '300 convives', 'remplacée'], ['V2 · 10/05', '320 convives', 'remplacée'], ['V3 · 20/05', '280 convives', 'acceptée']],
      menu: ['Chorba', 'Bourek', 'Couscous', 'Gâteaux', 'Fruits'],
      countTitle: 'Le nombre de convives et sa date limite',
      dates: ['03/05', '10/05', '20/05', '05/06', '12/06'],
      limit: 'date limite', plus: '+12',
      after: 'Après le 05/06 : +12 le 09/06, enregistré comme demande de modification',
      line1: 'La cuisine reçoit la version acceptée : V3, 280 convives.', note: 'Exemple construit : client, menus, nombres et dates inventés.',
    },
    convives: {
      title: 'Les quantités suivent les convives', ts: 44,
      alt: 'À gauche, la fiche technique du menu V3, par portion : 100 g de semoule, 150 g d’agneau, 2 bourek. Au milieu, le signe multiplié par le nombre de convives confirmés. À droite, le bon de production du poste chaud : les mêmes trois lignes multipliées, avec une barre qui grandit avec le nombre. En dessous, le plan de la salle : des tables rondes de 10 qui se remplissent, jusqu’à 48 tables pour 480 convives. En bas, trois comptes : les tables de 10, les plateaux (1 pour 8 convives) et les serveurs prévus (1 pour 20). Au départ, 280 convives : 28 kg de semoule, 42 kg d’agneau, 560 bourek, 28 tables, 35 plateaux et 14 serveurs. Exemple construit : menu, quantités et ratios inventés ; ce sont des réglages du traiteur.',
      header: 'Faites varier les convives confirmés · exemple construit',
      lead: 'La fiche donne la portion ; le bon de production fait la multiplication.',
      ficheTitle: 'Fiche technique', ficheSub: 'Menu V3 · par portion',
      rows: [['Semoule', '100 g'], ['Agneau', '150 g'], ['Bourek', '2 pièces']],
      bonTitle: 'Bon de production · poste chaud',
      portions: (v) => `${v} portions · ${v} convives`,
      out: (q) => [`${q.semoule} kg`, `${q.agneau} kg`, `${q.bourek} pièces`],
      hallTitle: 'La salle : une table ronde pour 10 convives',
      counts: (q) => [[q.tables, 'tables de 10'], [q.trays, 'plateaux · 1 pour 8'], [q.servers, 'serveurs · 1 pour 20']],
      line1: 'Un nombre confirmé ; cuisine, achats et salle le suivent.', note: 'Exemple construit : menu, quantités et ratios inventés ; des réglages.',
    },
    samedi: {
      title: 'Un samedi, un four, un camion', ts: 44,
      alt: 'Le samedi 12/06, de 06:00 à minuit, quatre lignes de ressources : le four, le camion, l’équipe A et l’équipe B. Le mariage de la Famille B. (280 convives, service à 20:00) occupe le four de 10:00 à 15:00, le camion de 16:00 à 18:00 et l’équipe A de 17:00 à minuit. Quatre situations au choix : un seul événement ; un deuxième qui passe, le déjeuner de la Société C. (four de 07:00 à 10:00, camion de 10:30 à 14:00) ; un deuxième qui demande le four de 12:00 à 16:00, le mariage de la Famille D., avec un chevauchement de 12:00 à 15:00 marqué en rouge ; un deuxième qui demande le camion de 16:30 à 18:30, les fiançailles de la Famille F., avec un chevauchement de 16:30 à 18:00. En bas, ce que dit la vérification de capacité et les heures libres. Exemple construit : clients, heures et ressources inventés.',
      header: 'Choisissez une situation · samedi 12/06 · exemple construit',
      lead: { un: 'Un mariage le samedi : le four, le camion et une équipe suffisent.', deux: 'Un déjeuner le matin, un mariage le soir : rien ne se chevauche.', four: 'Un deuxième mariage demande le four pendant que le premier cuit.', camion: 'Des fiançailles demandent le camion pendant qu’il livre le mariage.' },
      day: 'Samedi 12/06 · capacité',
      hours: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'],
      lanes: ['Four', 'Camion', 'Équipe A', 'Équipe B'],
      e1: 'Mariage · Famille B. · 280',
      e2: { deux: 'Déjeuner · Société C. · 60', four: 'Mariage · Famille D. · 200', camion: 'Fiançailles · Famille F. · 120' },
      clash: 'conflit',
      verdictTitle: 'Ce que dit la vérification',
      verdict: { un: 'Capacité OK', deux: 'Capacité OK', four: 'Conflit four', camion: 'Conflit camion' },
      lines: {
        un: ['1 événement : le four, le camion et l’équipe A suffisent', 'Four 10:00–15:00 · camion 16:00–18:00', 'Il passe en « confirmé » quand l’acompte est reçu'],
        deux: ['2 événements, aucun chevauchement', 'Four : 07:00–10:00, puis 10:00–15:00', 'Le camion rentre à 14:00 et repart à 16:00'],
        four: ['Four demandé deux fois de 12:00 à 15:00', 'Le 2e événement reste en option, non confirmé', 'Four libre : 06:00–10:00, puis après 15:00'],
        camion: ['Camion demandé deux fois de 16:30 à 18:00', 'Le 2e ne peut pas être confirmé tel quel', 'Camion libre avant 16:00 et après 18:00'],
      },
      line1: 'Une ressource, une heure, un seul événement : le reste attend.', note: 'Exemple construit : clients, heures et ressources inventés.',
    },
    retro: {
      title: 'Compté à rebours depuis le service', ts: 44,
      alt: 'Un rétroplanning en cinq colonnes, compté à rebours depuis le service du samedi 12/06 à 20:00. J-3, mercredi 09/06 : achats envoyés aux fournisseurs, extras appelés, liste du matériel prête. J-2, jeudi 10/06 : réception pointée, gâteaux secs à la pâtisserie, extras confirmés. J-1, vendredi 11/06 : farce des bourek au poste froid, sauces au poste chaud, chargement contrôlé. Jour J, le matin : agneau au four à 10:00, couscous au poste chaud, bourek frits. Jour J, le soir : départ à 16:00, montage à 17:30, service à 20:00. Les cartes apparaissent de la dernière à la première, et une flèche remonte le temps. En bas, ce que fait le logiciel : chaque fiche technique porte son délai, chaque poste reçoit sa liste du jour, et le planning se recalcule si l’heure du service change. Exemple construit : tâches, délais et dates inventés.',
      header: 'Le rétroplanning d’un mariage · exemple construit',
      lead: 'Le service est à 20:00 samedi ; le logiciel remonte le temps.',
      boardTitle: 'Mariage · Famille B. · 280 convives',
      cols: [['J-3', 'mer. 09/06'], ['J-2', 'jeu. 10/06'], ['J-1', 'ven. 11/06'], ['Jour J', 'le matin'], ['Jour J', 'le soir']],
      tasks: [
        [['Achats', 'envoyés'], ['Extras', 'appelés'], ['Matériel', 'liste prête']],
        [['Réception', 'pointée'], ['Gâteaux secs', 'pâtisserie'], ['Extras', 'confirmés']],
        [['Farce bourek', 'poste froid'], ['Sauces', 'poste chaud'], ['Chargement', 'contrôlé']],
        [['Agneau', 'four 10:00'], ['Couscous', 'poste chaud'], ['Bourek', 'frits']],
        [['Départ', '16:00'], ['Montage', '17:30'], ['Service', '20:00']],
      ],
      arrow: 'Chaque fiche porte son délai : J-2, J-1 ou jour J',
      doTitle: 'Ce que fait le logiciel',
      does: ['Chaque fiche technique porte son délai, saisi par le traiteur', 'Chaque poste reçoit sa liste du jour, en quantités confirmées', 'Le service bouge ? Le planning se recalcule, chacun est prévenu'],
      line1: 'Personne ne refait le planning de tête la veille.', note: 'Exemple construit : tâches, délais et dates inventés.',
    },
    retour: {
      title: 'Ce qui part doit revenir', ts: 44,
      alt: 'Le matériel du mariage de la Famille B., parti le 12/06 et compté au retour le 13/06, en six lignes : 300 assiettes, 300 verres, 8 chauffe-plats, 36 plateaux, 30 nappes et 12 bacs isothermes. Pour chaque ligne, ce qui est parti, ce qui est revenu et l’écart. Une ligne revenue au complet est cochée ; une ligne incomplète montre ce qui est revenu (260 assiettes, 288 verres, 6 chauffe-plats, 34 plateaux, 29 nappes, 11 bacs) et ce qui manque en rouge. En bas, le nombre de lignes complètes sur six, le nombre de pièces revenues sur 686, et la liste des manquants rattachés à l’événement. Au départ, il manque 40 assiettes et 2 chauffe-plats : 644 pièces sur 686, l’événement reste ouvert. Exemple construit : articles et quantités inventés.',
      header: 'Cochez ce qui est revenu au complet · exemple construit',
      lead: 'La liste de chargement devient la liste de retour, ligne par ligne.',
      boardTitle: 'Mariage · Famille B. · parti le 12/06', backDate: 'retour 13/06',
      cols: ['Article', 'Parti', 'Revenu', 'Écart'],
      names: ['Assiettes', 'Verres', 'Chauffe-plats', 'Plateaux', 'Nappes', 'Bacs isothermes'],
      ok: 'complet',
      linesLabel: 'lignes complètes',
      pieces: (b) => `Pièces revenues : ${b} sur 686`,
      missTitle: 'Manque :',
      closed: 'Retour complet : l’événement peut être clôturé',
      open: 'Événement ouvert : manquants rattachés à Famille B.',
      line1: 'Chaque pièce manquante a un événement, une date et un nom.', note: 'Exemple construit : articles et quantités inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Catering · Algeria · 2027', title: ['Catering software:', 'from quote to equipment back'], titleSize: 56, subtitle: ['The quote per guest, recipe sheets, production,', 'extra staff, equipment and deposits, in one place'], hall: '280 guests · 28 tables', quote: 'V3 accepted', back: 'Equipment back', lines: [['Plates', '300 / 300'], ['Chafing dishes', '8 / 8'], ['Trays', '36 / 36']] },
    versions: {
      title: 'One quote, three versions, one accepted', ts: 44,
      alt: 'On the left, the request from Family B., entered once: a wedding, on 12/06 at 20:00, in a wedding hall, 300 guests, served at the table. On the right, the quote in three versions side by side. V1 of 03/05: 300 guests, chorba, bourek, couscous, pastries and fruit, replaced. V2 of 10/05: 320 guests, the fruit struck out because the client removed it, replaced. V3 of 20/05: 280 guests, without the fruit, accepted by the client. Below, a line of the guest count: 300 on 03/05, 320 on 10/05, 280 on 20/05, a gold line at the cut-off date of 05/06, then a dotted branch: 12 more guests asked for on 09/06, recorded as a change request to approve. The kitchen receives the accepted version: V3, 280 guests. Constructed example: client, menus, numbers and dates invented.',
      header: 'The request, the quote and the guest count · constructed example',
      lead: 'Each version keeps what changed; the kitchen gets the accepted one.',
      reqTitle: 'The request',
      req: [['Client', 'Family B.'], ['Event', 'Wedding'], ['Date', '12/06 · 20:00'], ['Venue', 'Wedding hall'], ['Guests', '300'], ['Service', 'At table']],
      verTitle: 'The quote, version by version',
      vers: [['V1 · 03/05', '300 guests', 'replaced'], ['V2 · 10/05', '320 guests', 'replaced'], ['V3 · 20/05', '280 guests', 'accepted']],
      menu: ['Chorba', 'Bourek', 'Couscous', 'Pastries', 'Fruit'],
      countTitle: 'The guest count and its cut-off date',
      dates: ['03/05', '10/05', '20/05', '05/06', '12/06'],
      limit: 'cut-off', plus: '+12',
      after: 'After 05/06: +12 on 09/06, recorded as a change request',
      line1: 'The kitchen receives the accepted version: V3, 280 guests.', note: 'Constructed example: client, menus, numbers and dates invented.',
    },
    convives: {
      title: 'Quantities follow the guests', ts: 44,
      alt: 'On the left, the recipe sheet of menu V3, per portion: 100 g of semolina, 150 g of lamb, 2 bourek. In the middle, the multiplication sign times the number of confirmed guests. On the right, the production sheet of the hot station: the same three lines multiplied, with a bar that grows with the number. Below, the hall plan: round tables of 10 that fill, up to 48 tables for 480 guests. At the bottom, three counts: tables of 10, trays (1 for 8 guests) and servers planned (1 for 20). At the start, 280 guests: 28 kg of semolina, 42 kg of lamb, 560 bourek, 28 tables, 35 trays and 14 servers. Constructed example: menu, quantities and ratios invented; they are the caterer’s settings.',
      header: 'Change the confirmed guests · constructed example',
      lead: 'The sheet gives the portion; the production sheet does the multiplying.',
      ficheTitle: 'Recipe sheet', ficheSub: 'Menu V3 · per portion',
      rows: [['Semolina', '100 g'], ['Lamb', '150 g'], ['Bourek', '2 pieces']],
      bonTitle: 'Production sheet · hot station',
      portions: (v) => `${v} portions · ${v} guests`,
      out: (q) => [`${q.semoule} kg`, `${q.agneau} kg`, `${q.bourek} pieces`],
      hallTitle: 'The hall: one round table for 10 guests',
      counts: (q) => [[q.tables, 'tables of 10'], [q.trays, 'trays · 1 for 8'], [q.servers, 'servers · 1 for 20']],
      line1: 'One confirmed number; kitchen, purchasing and hall follow it.', note: 'Constructed example: menu, quantities and ratios invented; all settings.',
    },
    samedi: {
      title: 'One Saturday, one oven, one van', ts: 44,
      alt: 'Saturday 12/06, from 06:00 to midnight, four resource lines: the oven, the van, team A and team B. The wedding of Family B. (280 guests, service at 20:00) uses the oven from 10:00 to 15:00, the van from 16:00 to 18:00 and team A from 17:00 to midnight. Four situations to choose from: one event only; a second one that fits, the lunch for Company C. (oven from 07:00 to 10:00, van from 10:30 to 14:00); a second one that asks for the oven from 12:00 to 16:00, the wedding of Family D., with an overlap from 12:00 to 15:00 marked in red; a second one that asks for the van from 16:30 to 18:30, the engagement party of Family F., with an overlap from 16:30 to 18:00. At the bottom, what the capacity check says and the free hours. Constructed example: clients, hours and resources invented.',
      header: 'Choose a situation · Saturday 12/06 · constructed example',
      lead: { un: 'One wedding on Saturday: the oven, the van and one team are enough.', deux: 'A lunch in the morning, a wedding at night: nothing overlaps.', four: 'A second wedding asks for the oven while the first is cooking.', camion: 'An engagement party asks for the van while it delivers the wedding.' },
      day: 'Saturday 12/06 · capacity',
      hours: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'],
      lanes: ['Oven', 'Van', 'Team A', 'Team B'],
      e1: 'Wedding · Family B. · 280',
      e2: { deux: 'Lunch · Company C. · 60', four: 'Wedding · Family D. · 200', camion: 'Engagement · Family F. · 120' },
      clash: 'clash',
      verdictTitle: 'What the check says',
      verdict: { un: 'Capacity OK', deux: 'Capacity OK', four: 'Oven conflict', camion: 'Van conflict' },
      lines: {
        un: ['1 event: the oven, the van and team A are enough', 'Oven 10:00–15:00 · van 16:00–18:00', 'It becomes “confirmed” when the deposit is received'],
        deux: ['2 events, no overlap', 'Oven: 07:00–10:00, then 10:00–15:00', 'The van is back at 14:00 and leaves again at 16:00'],
        four: ['Oven asked for twice from 12:00 to 15:00', 'The 2nd event stays an option, not confirmed', 'Oven free: 06:00–10:00, then after 15:00'],
        camion: ['Van asked for twice from 16:30 to 18:00', 'The 2nd cannot be confirmed as it stands', 'Van free before 16:00 and after 18:00'],
      },
      line1: 'One resource, one hour, one event: the rest waits.', note: 'Constructed example: clients, hours and resources invented.',
    },
    retro: {
      title: 'Counted back from the service', ts: 44,
      alt: 'A backward schedule in five columns, counted back from the service on Saturday 12/06 at 20:00. D-3, Wednesday 09/06: orders sent to the suppliers, extra staff called, equipment list ready. D-2, Thursday 10/06: delivery checked, dry pastries at the pastry station, extra staff confirmed. D-1, Friday 11/06: bourek filling at the cold station, sauces at the hot station, loading checked. Day D, morning: lamb in the oven at 10:00, couscous at the hot station, bourek fried. Day D, evening: departure at 16:00, setup at 17:30, service at 20:00. The cards appear from the last to the first, and an arrow runs back in time. At the bottom, what the software does: each recipe sheet carries its lead time, each station gets its list for the day, and the schedule is recalculated if the service time changes. Constructed example: tasks, lead times and dates invented.',
      header: 'The backward schedule of a wedding · constructed example',
      lead: 'Service is at 20:00 on Saturday; the software counts back in time.',
      boardTitle: 'Wedding · Family B. · 280 guests',
      cols: [['D-3', 'Wed 09/06'], ['D-2', 'Thu 10/06'], ['D-1', 'Fri 11/06'], ['Day D', 'morning'], ['Day D', 'evening']],
      tasks: [
        [['Orders', 'sent'], ['Extra staff', 'called'], ['Equipment', 'list ready']],
        [['Delivery', 'checked'], ['Dry pastries', 'pastry'], ['Extra staff', 'confirmed']],
        [['Bourek fill', 'cold station'], ['Sauces', 'hot station'], ['Loading', 'checked']],
        [['Lamb', 'oven 10:00'], ['Couscous', 'hot station'], ['Bourek', 'fried']],
        [['Departure', '16:00'], ['Setup', '17:30'], ['Service', '20:00']],
      ],
      arrow: 'Each sheet carries its lead time: D-2, D-1 or day D',
      doTitle: 'What the software does',
      does: ['Each recipe sheet carries its lead time, entered by the caterer', 'Each station gets its list for the day, in confirmed quantities', 'Service moves? The schedule is recalculated, everyone is told'],
      line1: 'Nobody rebuilds the schedule from memory the day before.', note: 'Constructed example: tasks, lead times and dates invented.',
    },
    retour: {
      title: 'What goes out must come back', ts: 44,
      alt: 'The equipment of the wedding of Family B., sent out on 12/06 and counted on return on 13/06, in six lines: 300 plates, 300 glasses, 8 chafing dishes, 36 trays, 30 tablecloths and 12 insulated boxes. For each line, what went out, what came back and the difference. A line that came back complete is ticked; an incomplete line shows what came back (260 plates, 288 glasses, 6 chafing dishes, 34 trays, 29 tablecloths, 11 boxes) and what is missing in red. At the bottom, the number of complete lines out of six, the number of pieces back out of 686, and the list of missing items attached to the event. At the start, 40 plates and 2 chafing dishes are missing: 644 pieces of 686, the event stays open. Constructed example: items and quantities invented.',
      header: 'Tick what came back complete · constructed example',
      lead: 'The loading list becomes the return list, line by line.',
      boardTitle: 'Wedding · Family B. · out on 12/06', backDate: 'back 13/06',
      cols: ['Item', 'Out', 'Back', 'Gap'],
      names: ['Plates', 'Glasses', 'Chafing dishes', 'Trays', 'Tablecloths', 'Insulated boxes'],
      ok: 'complete',
      linesLabel: 'complete lines',
      pieces: (b) => `Pieces back: ${b} of 686`,
      missTitle: 'Missing:',
      closed: 'Return complete: the event can be closed',
      open: 'Event open: missing items attached to Family B.',
      line1: 'Every missing piece has an event, a date and a name.', note: 'Constructed example: items and quantities invented.',
    },
  },
  ar: {
    cover: { eyebrow: `ممون الحفلات · الجزائر · ${iso(2027)}`, title: ['برنامج ممون الحفلات:', 'من عرض السعر إلى عودة العتاد'], titleSize: 56, subtitle: ['عرض السعر حسب المدعوّين، والبطاقات التقنية، والإنتاج،', 'والعمّال الإضافيون، والعتاد، والعربون، في مكان واحد'], hall: `${iso(280)} مدعوّاً · ${iso(28)} طاولة`, quote: `${iso('V3')} مقبول`, back: 'عودة العتاد', lines: [['الصحون', iso('300 / 300')], ['سخّانات الأطباق', iso('8 / 8')], ['الصواني', iso('36 / 36')]] },
    versions: {
      title: 'عرض سعر واحد، وثلاث نسخ، ونسخة مقبولة', ts: 44,
      alt: `على اليمين، طلب العائلة ب.، مُدخَل مرة واحدة: عرس، يوم ${iso('12/06')} على ${iso('20:00')}، في قاعة حفلات، ${iso(300)} مدعوّ، والخدمة على الطاولة. وعلى اليسار، عرض السعر في ثلاث نسخ متجاورة. النسخة ${iso('V1')} بتاريخ ${iso('03/05')}: ${iso(300)} مدعوّ، شوربة، وبوراك، وكسكس، وحلويات، وفواكه، وقد استُبدلت. النسخة ${iso('V2')} بتاريخ ${iso('10/05')}: ${iso(320)} مدعوّاً، والفواكه مشطوبة لأن الزبون حذفها، وقد استُبدلت. النسخة ${iso('V3')} بتاريخ ${iso('20/05')}: ${iso(280)} مدعوّاً، دون الفواكه، قبلها الزبون. وتحتها منحنى عدد المدعوّين: ${iso(300)} يوم ${iso('03/05')}، و${iso(320)} يوم ${iso('10/05')}، و${iso(280)} يوم ${iso('20/05')}، وخط ذهبي عند آخر أجل يوم ${iso('05/06')}، ثم فرع منقَّط: ${iso(12)} مدعوّاً إضافياً طُلبوا يوم ${iso('09/06')}، وسُجّلوا طلبَ تعديل ينتظر المصادقة. ويتلقّى المطبخ النسخة المقبولة: ${iso('V3')}، ${iso(280)} مدعوّاً. مثال مركّب: الزبون والقوائم والأعداد والتواريخ مخترَعة.`,
      header: 'الطلب، وعرض السعر، وعدد المدعوّين · مثال مركّب',
      lead: 'كل نسخة تحفظ ما تغيّر؛ والمطبخ يتلقّى النسخة المقبولة.',
      reqTitle: 'الطلب',
      req: [['الزبون', 'العائلة ب.'], ['المناسبة', 'عرس'], ['التاريخ', `${iso('12/06')} · ${iso('20:00')}`], ['المكان', 'قاعة حفلات'], ['المدعوّون', iso(300)], ['الخدمة', 'على الطاولة']],
      verTitle: 'عرض السعر، نسخة بنسخة',
      vers: [[`${iso('V1')} · ${iso('03/05')}`, `المدعوّون: ${iso(300)}`, 'مستبدَلة'], [`${iso('V2')} · ${iso('10/05')}`, `المدعوّون: ${iso(320)}`, 'مستبدَلة'], [`${iso('V3')} · ${iso('20/05')}`, `المدعوّون: ${iso(280)}`, 'مقبولة']],
      menu: ['شوربة', 'بوراك', 'كسكس', 'حلويات', 'فواكه'],
      countTitle: 'عدد المدعوّين وآخر أجل لتغييره',
      dates: ['03/05', '10/05', '20/05', '05/06', '12/06'].map(iso),
      limit: 'آخر أجل', plus: iso('+12'),
      after: `بعد ${iso('05/06')}: ${iso('+12')} يوم ${iso('09/06')}، مسجَّلة طلبَ تعديل`,
      line1: `يتلقّى المطبخ النسخة المقبولة: ${iso('V3')}، و${iso(280)} مدعوّاً.`, note: 'مثال مركّب: الزبون والقوائم والأعداد والتواريخ مخترَعة.',
    },
    convives: {
      title: 'الكميات تتبع عدد المدعوّين', ts: 44,
      alt: `على اليمين، البطاقة التقنية لقائمة ${iso('V3')}، للحصة الواحدة: ${iso(100)} غ من السميد، و${iso(150)} غ من لحم الخروف، وقطعتا بوراك. وفي الوسط، علامة الضرب في عدد المدعوّين المؤكَّدين. وعلى اليسار، ورقة إنتاج مركز الطهي الساخن: الأسطر الثلاثة نفسها مضروبة، مع شريط يكبر مع العدد. وتحتها مخطط القاعة: طاولات مستديرة من ${iso(10)} تمتلئ، حتى ${iso(48)} طاولة لـ${iso(480)} مدعوّاً. وفي الأسفل ثلاثة أعداد: الطاولات من ${iso(10)}، والصواني (واحدة لكل ${iso(8)} مدعوّين)، والنُّدُل المبرمَجون (واحد لكل ${iso(20)}). في البداية، ${iso(280)} مدعوّاً: ${iso(28)} كلغ من السميد، و${iso(42)} كلغ من لحم الخروف، و${iso(560)} قطعة بوراك، و${iso(28)} طاولة، و${iso(35)} صينية، و${iso(14)} نادلاً. مثال مركّب: القائمة والكميات والنِّسب مخترَعة؛ وهي إعدادات يضبطها ممون الحفلات.`,
      header: 'غيّروا عدد المدعوّين المؤكَّدين · مثال مركّب',
      lead: 'البطاقة تعطي الحصة؛ وورقة الإنتاج تقوم بالضرب.',
      ficheTitle: 'البطاقة التقنية', ficheSub: `القائمة ${iso('V3')} · للحصة`,
      rows: [['السميد', `${iso(100)} غ`], ['لحم الخروف', `${iso(150)} غ`], ['البوراك', 'قطعتان']],
      bonTitle: 'ورقة الإنتاج · الطهي الساخن',
      portions: (v) => `الحصص: ${iso(v)} · المدعوّون: ${iso(v)}`,
      out: (q) => [`${iso(q.semoule)} كلغ`, `${iso(q.agneau)} كلغ`, `${iso(q.bourek)} قطعة`],
      hallTitle: `القاعة: طاولة مستديرة لكل ${iso(10)} مدعوّين`,
      counts: (q) => [[q.tables, `طاولة من ${iso(10)}`], [q.trays, `صينية · ${iso(1)} لكل ${iso(8)}`], [q.servers, `نادلاً · ${iso(1)} لكل ${iso(20)}`]],
      line1: 'عدد مؤكَّد واحد؛ والمطبخ والمشتريات والقاعة تتبعه.', note: 'مثال مركّب: القائمة والكميات والنِّسب مخترَعة؛ وهي إعدادات.',
    },
    samedi: {
      title: 'سبت واحد، وفرن واحد، وشاحنة واحدة', ts: 44,
      alt: `يوم السبت ${iso('12/06')}، من ${iso('06:00')} إلى منتصف الليل، أربعة أسطر للموارد: الفرن، والشاحنة، والفريق ${iso('A')}، والفريق ${iso('B')}. عرس العائلة ب. (${iso(280)} مدعوّاً، والخدمة على ${iso('20:00')}) يشغل الفرن من ${iso('10:00')} إلى ${iso('15:00')}، والشاحنة من ${iso('16:00')} إلى ${iso('18:00')}، والفريق ${iso('A')} من ${iso('17:00')} إلى منتصف الليل. أربع حالات للاختيار: مناسبة واحدة؛ ومناسبة ثانية تمرّ، غداء الشركة ج. (الفرن من ${iso('07:00')} إلى ${iso('10:00')}، والشاحنة من ${iso('10:30')} إلى ${iso('14:00')})؛ ومناسبة ثانية تطلب الفرن من ${iso('12:00')} إلى ${iso('16:00')}، عرس العائلة د.، مع تداخل من ${iso('12:00')} إلى ${iso('15:00')} معلَّم بالأحمر؛ ومناسبة ثانية تطلب الشاحنة من ${iso('16:30')} إلى ${iso('18:30')}، خطوبة العائلة ف.، مع تداخل من ${iso('16:30')} إلى ${iso('18:00')}. وفي الأسفل، ما يقوله التحقّق من الطاقة والساعات الشاغرة. مثال مركّب: الزبائن والساعات والموارد مخترَعة.`,
      header: `اختاروا حالة · السبت ${iso('12/06')} · مثال مركّب`,
      lead: { un: 'عرس يوم السبت: الفرن والشاحنة وفريق واحد تكفي.', deux: 'غداء في الصباح، وعرس في المساء: لا شيء يتداخل.', four: 'عرس ثانٍ يطلب الفرن بينما يُطهى الأول.', camion: 'خطوبة تطلب الشاحنة بينما توصل العرس.' },
      day: `السبت ${iso('12/06')} · الطاقة`,
      hours: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'].map(iso),
      lanes: ['الفرن', 'الشاحنة', `الفريق ${iso('A')}`, `الفريق ${iso('B')}`],
      e1: `عرس · العائلة ب. · ${iso(280)}`,
      e2: { deux: `غداء · الشركة ج. · ${iso(60)}`, four: `عرس · العائلة د. · ${iso(200)}`, camion: `خطوبة · العائلة ف. · ${iso(120)}` },
      clash: 'تعارض',
      verdictTitle: 'ما يقوله التحقّق',
      verdict: { un: 'الطاقة كافية', deux: 'الطاقة كافية', four: 'تعارض في الفرن', camion: 'تعارض في الشاحنة' },
      lines: {
        un: [`مناسبة واحدة: الفرن والشاحنة والفريق ${iso('A')} تكفي`, `الفرن ${iso('10:00–15:00')} · الشاحنة ${iso('16:00–18:00')}`, 'تصير «مؤكَّدة» حين يُستلَم العربون'],
        deux: ['مناسبتان، دون أي تداخل', `الفرن: ${iso('07:00–10:00')}، ثم ${iso('10:00–15:00')}`, `تعود الشاحنة على ${iso('14:00')} وتنطلق على ${iso('16:00')}`],
        four: [`الفرن مطلوب مرتين من ${iso('12:00')} إلى ${iso('15:00')}`, 'المناسبة الثانية تبقى خياراً، غير مؤكَّدة', `الفرن شاغر: ${iso('06:00–10:00')}، ثم بعد ${iso('15:00')}`],
        camion: [`الشاحنة مطلوبة مرتين من ${iso('16:30')} إلى ${iso('18:00')}`, 'لا يمكن تأكيد الثانية كما هي', `الشاحنة شاغرة قبل ${iso('16:00')} وبعد ${iso('18:00')}`],
      },
      line1: 'مورد واحد، وساعة واحدة، ومناسبة واحدة: والباقي ينتظر.', note: 'مثال مركّب: الزبائن والساعات والموارد مخترَعة.',
    },
    retro: {
      title: 'عدّ تنازلي من ساعة الخدمة', ts: 44,
      alt: `تخطيط عكسي في خمسة أعمدة، معدود تنازلياً من خدمة يوم السبت ${iso('12/06')} على ${iso('20:00')}. قبل ثلاثة أيام، الأربعاء ${iso('09/06')}: المشتريات مرسَلة إلى المورّدين، والعمّال الإضافيون مُتَّصل بهم، وقائمة العتاد جاهزة. قبل يومين، الخميس ${iso('10/06')}: الاستلام مراجَع، والحلويات الجافة في مركز الحلويات، والعمّال الإضافيون مؤكَّدون. قبل يوم، الجمعة ${iso('11/06')}: حشوة البوراك في المركز البارد، والصلصات في مركز الطهي الساخن، والتحميل مراقَب. يوم المناسبة صباحاً: لحم الخروف في الفرن على ${iso('10:00')}، والكسكس في مركز الطهي الساخن، والبوراك مقليّ. يوم المناسبة مساءً: الانطلاق على ${iso('16:00')}، والتركيب على ${iso('17:30')}، والخدمة على ${iso('20:00')}. تظهر البطاقات من الأخيرة إلى الأولى، وسهم يعود بالزمن إلى الوراء. وفي الأسفل، ما يفعله البرنامج: كل بطاقة تقنية تحمل مهلتها، وكل مركز يتلقّى قائمة يومه، ويُعاد حساب التخطيط إن تغيّرت ساعة الخدمة. مثال مركّب: المهام والمهل والتواريخ مخترَعة.`,
      header: 'التخطيط العكسي لعرس · مثال مركّب',
      lead: `الخدمة على ${iso('20:00')} يوم السبت؛ والبرنامج يعدّ إلى الوراء.`,
      boardTitle: `عرس · العائلة ب. · ${iso(280)} مدعوّاً`,
      cols: [[`قبل ${iso(3)} أيام`, `الأربعاء ${iso('09/06')}`], ['قبل يومين', `الخميس ${iso('10/06')}`], ['قبل يوم', `الجمعة ${iso('11/06')}`], ['يوم المناسبة', 'صباحاً'], ['يوم المناسبة', 'مساءً']],
      tasks: [
        [['المشتريات', 'مرسَلة'], ['الإضافيون', 'مُتَّصل بهم'], ['العتاد', 'القائمة جاهزة']],
        [['الاستلام', 'مراجَع'], ['حلويات جافة', 'مركز الحلويات'], ['الإضافيون', 'مؤكَّدون']],
        [['حشوة البوراك', 'المركز البارد'], ['الصلصات', 'الطهي الساخن'], ['التحميل', 'مراقَب']],
        [['لحم الخروف', `الفرن ${iso('10:00')}`], ['الكسكس', 'الطهي الساخن'], ['البوراك', 'مقليّ']],
        [['الانطلاق', iso('16:00')], ['التركيب', iso('17:30')], ['الخدمة', iso('20:00')]],
      ],
      arrow: 'كل بطاقة تحمل مهلتها: قبل يومين، أو قبل يوم، أو يوم المناسبة',
      doTitle: 'ما يفعله البرنامج',
      does: ['كل بطاقة تقنية تحمل مهلتها، يُدخلها ممون الحفلات', 'كل مركز يتلقّى قائمة يومه، بالكميات المؤكَّدة', 'تغيّرت ساعة الخدمة؟ يُعاد حساب التخطيط ويُعلَم الجميع'],
      line1: 'لا أحد يعيد التخطيط من ذاكرته عشية المناسبة.', note: 'مثال مركّب: المهام والمهل والتواريخ مخترَعة.',
    },
    retour: {
      title: 'ما يخرج يجب أن يعود', ts: 44,
      alt: `عتاد عرس العائلة ب.، خرج يوم ${iso('12/06')} وعُدّ عند العودة يوم ${iso('13/06')}، في ستة أسطر: ${iso(300)} صحن، و${iso(300)} كأس، و${iso(8)} سخّانات أطباق، و${iso(36)} صينية، و${iso(30)} مفرشاً، و${iso(12)} صندوقاً حافظاً للحرارة. لكل سطر ما خرج، وما عاد، والفارق. السطر الذي عاد كاملاً مؤشَّر؛ والسطر الناقص يُظهر ما عاد (${iso(260)} صحناً، و${iso(288)} كأساً، و${iso(6)} سخّانات، و${iso(34)} صينية، و${iso(29)} مفرشاً، و${iso(11)} صندوقاً) وما ينقص بالأحمر. وفي الأسفل، عدد الأسطر الكاملة من ستة، وعدد القطع العائدة من ${iso(686)}، وقائمة الناقص المربوطة بالمناسبة. في البداية، ينقص ${iso(40)} صحناً وسخّانا أطباق: ${iso(644)} قطعة من ${iso(686)}، والمناسبة تبقى مفتوحة. مثال مركّب: الأصناف والكميات مخترَعة.`,
      header: 'أشّروا ما عاد كاملاً · مثال مركّب',
      lead: 'قائمة التحميل تصير قائمة الإرجاع، سطراً بسطر.',
      boardTitle: `عرس · العائلة ب. · خرج يوم ${iso('12/06')}`, backDate: `العودة ${iso('13/06')}`,
      cols: ['الصنف', 'خرج', 'عاد', 'الفارق'],
      names: ['الصحون', 'الكؤوس', 'سخّانات الأطباق', 'الصواني', 'المفارش', 'صناديق حافظة'],
      ok: 'كامل',
      linesLabel: 'أسطر كاملة',
      pieces: (b) => `القطع العائدة: ${iso(b)} من ${iso(686)}`,
      missTitle: 'الناقص:',
      closed: 'الإرجاع كامل: يمكن إغلاق المناسبة',
      open: 'المناسبة مفتوحة: الناقص مربوط بالعائلة ب.',
      line1: 'لكل قطعة ناقصة مناسبة، وتاريخ، واسم.', note: 'مثال مركّب: الأصناف والكميات مخترَعة.',
    },
  },
};

// the missing-item chip of the return figure, per locale
DRAWN.fr.retour.miss = (k, n) => missFr[k](n);
DRAWN.en.retour.miss = (k, n) => missEn[k](n);
DRAWN.ar.retour.miss = (k, n) => missAr[k](n);
