// /logiciels-agence-de-voyage-algerie/ — source page: verified list of travel agency management
// software offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-travel-agency-software.js.
// Every count covers only the products checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no licensing, pilgrimage, tax or invoicing rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { TRAVEL_AGENCY, VERIFIED_ON } from '../data/sources/algeria-travel-agency-software';

const POST = '/blog/logiciel-agence-de-voyage-algerie-2027-un-dossier-par-voyage-places-bloquees-acomptes-echeances-fournisseurs-passeports-marge-par-dossier/';
const OMRA_POST = '/blog/agence-omra-algerie-2027-dossier-pelerin-paiement-par-tranches-suivi-groupes/';
const CHECKED = TRAVEL_AGENCY.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const ALL = names(CHECKED);
const FLIGHTS = has('flights');
const VISAS = has('visas');
const OMRA = has('omra');
const TOURS = has('tours');
const PAY = has('payments');
const SUPPLIERS = has('suppliers');
const SITE = has('booking_site');
const GDS = has('gds');
const BRANCHES = has('branches');
const ARABIC = has('arabic');
const TRIAL = has('trial');
const ONLINE = names(CHECKED.filter((x) => (x.platforms || []).includes('web')));

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', management: 'Gestion quotidienne d’une agence', booking: 'Moteur de réservation pour agences', omra: 'Agences de Omra', suite: 'Suite de gestion générale avec une page agence de voyage' },
  en: { builder: 'Custom-built', management: 'Daily management of an agency', booking: 'Booking engine for agencies', omra: 'Omra agencies', suite: 'General business suite with a travel agency page' },
  ar: { builder: 'على المقاس', management: 'التسيير اليومي للوكالة', booking: 'محرّك حجز للوكالات', omra: 'وكالات العمرة', suite: 'حزمة تسيير عامة بصفحة لوكالات السفر' },
};
const FEATURE_LABELS = {
  fr: { custom: 'dossiers, réservations, acomptes, site de réservation', files: 'fiches clients', bookings: 'réservations', flights: 'billets d’avion', hotels: 'hôtels', visas: 'visas', omra: 'Omra', tours: 'voyages organisés et groupes', suppliers: 'fournisseurs', payments: 'règlements et soldes', invoices: 'factures', cash: 'caisse', booking_site: 'réservation en ligne', gds: 'lien GDS annoncé', branches: 'plusieurs succursales', roles: 'droits par utilisateur', reports: 'tableaux de bord', arabic: 'interface en arabe', trial: 'gratuit, essai ou démo' },
  en: { custom: 'files, bookings, deposits, booking site', files: 'customer files', bookings: 'bookings', flights: 'plane tickets', hotels: 'hotels', visas: 'visas', omra: 'Omra', tours: 'organised tours and groups', suppliers: 'suppliers', payments: 'payments and balances', invoices: 'invoices', cash: 'cash desk', booking_site: 'online booking', gds: 'GDS link stated', branches: 'several branches', roles: 'rights per user', reports: 'dashboards', arabic: 'Arabic interface', trial: 'free, trial or demo' },
  ar: { custom: 'الملفات، الحجوزات، الدفعات المسبقة، موقع الحجز', files: 'بطاقات الزبائن', bookings: 'الحجوزات', flights: 'تذاكر الطيران', hotels: 'الفنادق', visas: 'التأشيرات', omra: 'العمرة', tours: 'الرحلات المنظمة والمجموعات', suppliers: 'الموردون', payments: 'التسديدات والأرصدة', invoices: 'الفواتير', cash: 'الصندوق', booking_site: 'الحجز عبر الإنترنت', gds: 'ربط GDS معلن', branches: 'عدة فروع', roles: 'صلاحيات لكل مستخدم', reports: 'لوحات القيادة', arabic: 'واجهة بالعربية', trial: 'مجاني أو تجربة أو عرض' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 23 décembre 2026 : le site du logiciel ou de son éditeur s’ouvre sans erreur de sécurité ; une de ses pages s’adresse aux agences de voyage ou de Omra et nomme au moins une fonction ; cette page ou ce site indique un lien avec l’Algérie. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 23 December 2026: the site of the product or its publisher loads without a security error; one of its pages addresses travel or Omra agencies and names at least one function; that page or site states a link to Algeria. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برامج تستوفي ثلاثة شروط في 23 ديسمبر 2026: موقع البرنامج أو ناشره يُفتح دون خطأ أمان؛ وإحدى صفحاته موجّهة إلى وكالات السفر أو العمرة وتذكر وظيفة واحدة على الأقل؛ وتلك الصفحة أو الموقع يذكر صلة بالجزائر. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels d’agence de voyage en Algérie 2027 : liste vérifiée de ${TOTAL} solutions`,
    seoTitle: `Logiciel agence de voyage Algérie 2027 : ${TOTAL} solutions vérifiées (billets, visas, Omra)`,
    seoDescription: `Logiciels d’agence de voyage en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les fonctions annoncées (billets, hôtels, visas, Omra, voyages organisés, règlements, réservation en ligne) et l’essai ou la démo. Vérifié le 23 décembre 2026.`,
    keywords: 'logiciel agence de voyage algérie, logiciel agence de voyage, logiciel gestion agence de voyage algérie, logiciel omra algérie, crm agence de voyage algérie, برنامج تسيير وكالة سياحية الجزائر',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels pour agences de voyage proposés en Algérie : ${join(ALL, 'et')}. Chacun a un site qui s’ouvre, une page qui s’adresse aux agences et un lien affiché avec l’Algérie. Le tableau donne les fonctions que chaque éditeur annonce, des billets aux visas, à la Omra et aux règlements ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Billets d’avion', 'flights'], ['Hôtels', 'hotels'], ['Visas', 'visas'], ['Omra', 'omra'], ['Voyages organisés et groupes', 'tours'], ['Règlements et soldes', 'payments'], ['Factures', 'invoices'], ['Fournisseurs', 'suppliers'], ['Caisse', 'cash'], ['Plusieurs succursales', 'branches'], ['Réservation en ligne', 'booking_site'], ['Interface en arabe', 'arabic'], ['Gratuit, essai ou démo (selon le site)', 'trial']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel agence de voyage Algérie », « logiciel gestion agence de voyage », « logiciel omra Algérie », « برنامج تسيير وكالة سياحية الجزائر », « travel agency software Algeria ». Nous avons ensuite ouvert la page de chaque logiciel le 23 décembre 2026.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucune mention « numéro 1 » et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons testé aucun de ces logiciels : ce qui est indiqué est ce que chaque éditeur annonce. Avant de choisir, faites passer en démonstration un vrai dossier de votre agence, du devis au solde.',
      'Une fonction absente du tableau n’était pas écrite sur la page lue ; elle peut exister dans le logiciel. Une ville « non indiquée » veut dire que la page lue n’en donne pas.',
      'Les agences de voyage, les places de marché où les voyageurs réservent et les portails où les agences achètent des séjours ne sont pas des logiciels de gestion : ils ne figurent pas ici.',
      'Cette page n’explique aucune règle d’agrément, de pèlerinage, de facturation ou de change : posez la question à l’organisme compétent et à votre comptable.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel d’agence de voyage en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque éditeur annonce. Le bon choix dépend de ce que vous vendez le plus (billets, Omra, visas, voyages organisés), du nombre de succursales et du besoin de vendre en ligne.`],
      ['Quels logiciels gèrent la Omra ?', `${join(OMRA, 'et')} annoncent une gestion de la Omra. ${join(kind('omra'), 'et')} y est entièrement consacré.`],
      ['Quels logiciels suivent les visas ?', `${join(VISAS, 'et')} annoncent un suivi des visas.`],
      ['Quels logiciels gèrent les billets d’avion ?', `${join(FLIGHTS, 'et')} annoncent les billets ou les vols. Vérifiez en démonstration si le billet est saisi à la main, importé ou réservé depuis le logiciel.`],
      ['Quels logiciels annoncent un lien avec un GDS comme Amadeus ?', `${join(GDS, 'et')} annonce l’intégration de GDS. Travelys annonce autre chose : l’import des réservations Amadeus reçues dans Gmail.`],
      ['Quels logiciels gèrent les voyages organisés et les groupes ?', `${join(TOURS, 'et')} annoncent les voyages organisés, les packages ou les groupes.`],
      ['Quels logiciels suivent les acomptes et les soldes des clients ?', `${join(PAY, 'et')} annoncent les règlements, les versements ou les soldes. ${join(SUPPLIERS, 'et')} annoncent aussi le suivi des fournisseurs.`],
      ['Quels logiciels permettent la réservation en ligne ?', `${join(SITE, 'et')} annoncent des réservations ou des demandes venues du web. ${join(kind('booking'), 'et')} se présente comme un moteur de réservation.`],
      ['Quels logiciels conviennent à plusieurs succursales ?', `${join(BRANCHES, 'et')} annoncent la gestion de plusieurs succursales.`],
      ['Existe-t-il un logiciel d’agence de voyage en arabe ?', `${join(ARABIC, 'et')} indiquent une interface en arabe. D’autres ont un site en arabe sans préciser la langue du logiciel : demandez à la voir.`],
      ['Existe-t-il un logiciel d’agence de voyage gratuit ou à l’essai ?', `${join(TRIAL, 'et')} indiquent une version gratuite, un essai ou une démo. Les conditions changent d’un éditeur à l’autre : lisez-les sur sa page.`],
      ['Ces logiciels fonctionnent-ils en ligne ?', `${join(ONLINE, 'et')} indiquent un accès en ligne.`],
      ['Logiciel prêt à l’emploi ou logiciel sur mesure ?', 'Un logiciel prêt à l’emploi convient quand votre agence travaille comme la plupart des autres. Le sur-mesure se justifie quand vous voulez votre propre site de réservation, vos règles de marge et d’acompte, ou un lien avec vos fournisseurs et votre comptabilité. Notre guide détaille ce qu’un tel logiciel doit tenir.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Logiciel d’agence de voyage : un dossier par voyage (guide)', POST], ['Agence de Omra : dossier pèlerin et paiement par tranches (guide)', OMRA_POST], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Sites de réservation en ligne en Algérie', '/sites-reservation-en-ligne-algerie/'], ['Solutions de paiement en ligne en Algérie', '/solutions-paiement-en-ligne-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Travel agency software in Algeria 2027: a verified list of ${TOTAL} solutions`,
    seoTitle: `Travel agency software Algeria 2027: ${TOTAL} verified solutions (tickets, visas, Omra)`,
    seoDescription: `Travel agency software in Algeria in 2027: ${TOTAL} verified solutions with the functions each states (tickets, hotels, visas, Omra, organised tours, payments, online booking) and the trial or demo. Verified on 23 December 2026.`,
    keywords: 'travel agency software algeria, travel agency management software algeria, omra software algeria, travel agency crm algeria, tour operator software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} travel agency software products offered in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page addressed to agencies and a stated link to Algeria. The table gives the functions each publisher states, from tickets to visas, Omra and payments; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Plane tickets', 'flights'], ['Hotels', 'hotels'], ['Visas', 'visas'], ['Omra', 'omra'], ['Organised tours and groups', 'tours'], ['Payments and balances', 'payments'], ['Invoices', 'invoices'], ['Suppliers', 'suppliers'], ['Cash desk', 'cash'], ['Several branches', 'branches'], ['Online booking', 'booking_site'], ['Arabic interface', 'arabic'], ['Free, trial or demo (per the site)', 'trial']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel agence de voyage Algérie”, “logiciel omra Algérie”, “برنامج تسيير وكالة سياحية الجزائر” and “travel agency software Algeria”. We then opened each product’s page on 23 December 2026.',
      'We report no prices, no customer counts, no “number 1” claims and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We tested none of these products: what is shown is what each publisher states. Before choosing, run one real file of your agency through a demo, from quote to final balance.',
      'A function missing from the table was not written on the page read; the product may still have it. A city marked “not stated” means the page read gives none.',
      'Travel agencies, marketplaces where travellers book and portals where agencies buy stays are not management software: they are not here.',
      'This page explains no licensing, pilgrimage, invoicing or currency rule: ask the relevant body and your accountant.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best travel agency software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products with what each publisher states. The right choice depends on what you sell most (tickets, Omra, visas, organised tours), the number of branches and the need to sell online.`],
      ['Which software manages Omra?', `${join(OMRA, 'and')} state Omra management. ${join(kind('omra'), 'and')} is entirely devoted to it.`],
      ['Which software tracks visas?', `${join(VISAS, 'and')} state visa tracking.`],
      ['Which software manages plane tickets?', `${join(FLIGHTS, 'and')} state tickets or flights. Check in a demo whether the ticket is typed by hand, imported or booked from the software.`],
      ['Which software states a link to a GDS such as Amadeus?', `${join(GDS, 'and')} states GDS integration. Travelys states something else: importing Amadeus bookings received in Gmail.`],
      ['Which software manages organised tours and groups?', `${join(TOURS, 'and')} state organised tours, packages or groups.`],
      ['Which software tracks customer deposits and balances?', `${join(PAY, 'and')} state payments, instalments or balances. ${join(SUPPLIERS, 'and')} also state supplier tracking.`],
      ['Which software allows online booking?', `${join(SITE, 'and')} state bookings or requests coming from the web. ${join(kind('booking'), 'and')} presents itself as a booking engine.`],
      ['Which software suits several branches?', `${join(BRANCHES, 'and')} state the management of several branches.`],
      ['Is there travel agency software in Arabic?', `${join(ARABIC, 'and')} state an Arabic interface. Others have a site in Arabic without stating the language of the software: ask to see it.`],
      ['Is there free or trial travel agency software?', `${join(TRIAL, 'and')} state a free version, a trial or a demo. Conditions differ between publishers: read them on each page.`],
      ['Does this software work online?', `${join(ONLINE, 'and')} state online access.`],
      ['Ready-made or custom software?', 'Ready-made software suits an agency that works like most others. Custom work is justified when you want your own booking site, your own margin and deposit rules, or a link with your suppliers and accounting. Our guide details what such software must hold.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Travel agency software: one file per trip (guide)', POST], ['Omra agencies: pilgrim file and instalment payments (guide)', OMRA_POST], ['Custom software by Symloop', '/services/software-engineering/'], ['Online booking sites in Algeria', '/sites-reservation-en-ligne-algerie/'], ['Online payment solutions in Algeria', '/solutions-paiement-en-ligne-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير وكالات السياحة والسفر في الجزائر 2027: قائمة موثقة من ${TOTAL} حلول`,
    seoTitle: `برنامج تسيير وكالة سياحية في الجزائر 2027: ${TOTAL} حلول موثقة (التذاكر، التأشيرات، العمرة)`,
    seoDescription: `برامج تسيير وكالات السياحة والسفر في الجزائر سنة 2027: ${TOTAL} حلول موثقة مع الوظائف المعلنة (التذاكر، الفنادق، التأشيرات، العمرة، الرحلات المنظمة، التسديدات، الحجز عبر الإنترنت) والتجربة أو العرض. تم التحقق في 23 ديسمبر 2026.`,
    keywords: 'برنامج تسيير وكالة سياحية الجزائر, برنامج تسيير وكالة سياحية, برنامج وكالة سياحية, برنامج وكالات السفر والسياحة, برنامج العمرة الجزائر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برامج لوكالات السياحة والسفر معروضة في الجزائر: ${joinAr(ALL)}. لكل واحد منها موقع يُفتح، وصفحة موجّهة إلى الوكالات، وصلة معلنة بالجزائر. ويعرض الجدول الوظائف التي يعلنها كل ناشر، من التذاكر إلى التأشيرات والعمرة والتسديدات؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['تذاكر الطيران', 'flights'], ['الفنادق', 'hotels'], ['التأشيرات', 'visas'], ['العمرة', 'omra'], ['الرحلات المنظمة والمجموعات', 'tours'], ['التسديدات والأرصدة', 'payments'], ['الفواتير', 'invoices'], ['الموردون', 'suppliers'], ['الصندوق', 'cash'], ['عدة فروع', 'branches'], ['الحجز عبر الإنترنت', 'booking_site'], ['واجهة بالعربية', 'arabic'], ['مجاني أو تجربة أو عرض (حسب الموقع)', 'trial']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير وكالة سياحية الجزائر» و«logiciel agence de voyage Algérie» و«logiciel omra Algérie» و«travel agency software Algeria». ثم فتحنا صفحة كل برنامج في 23 ديسمبر 2026.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا عبارة «رقم 1»، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نختبر أياً من هذه البرامج: المذكور هو ما يعلنه كل ناشر. قبل الاختيار، مرّروا في العرض التطبيقي ملفاً حقيقياً من وكالتكم، من عرض السعر إلى الرصيد الأخير.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحة المقروءة؛ وقد تكون موجودة في البرنامج. والمدينة «غير المذكورة» تعني أن الصفحة المقروءة لا تذكرها.',
      'وكالات السفر، والأسواق الإلكترونية التي يحجز فيها المسافرون، والبوابات التي تشتري منها الوكالات الإقامات، ليست برامج تسيير: فهي غير مذكورة هنا.',
      'لا تشرح هذه الصفحة أي قاعدة تخص الاعتماد أو الحج والعمرة أو الفوترة أو الصرف: اسألوا الجهة المختصة ومحاسبكم.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير وكالة سياحية في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برامج موثقة مع ما يعلنه كل ناشر. والاختيار الصحيح يتوقف على أكثر ما تبيعونه (التذاكر، العمرة، التأشيرات، الرحلات المنظمة)، وعدد الفروع، والحاجة إلى البيع عبر الإنترنت.`],
      ['ما هي البرامج التي تسيّر العمرة؟', `تعلن البرامج التالية تسيير العمرة: ${joinAr(OMRA)}. أما ${joinAr(kind('omra'))} فمخصص لها بالكامل.`],
      ['ما هي البرامج التي تتابع التأشيرات؟', `تعلن البرامج التالية متابعة التأشيرات: ${joinAr(VISAS)}.`],
      ['ما هي البرامج التي تسيّر تذاكر الطيران؟', `تعلن البرامج التالية التذاكر أو الرحلات الجوية: ${joinAr(FLIGHTS)}. تأكدوا في العرض التطبيقي هل تُكتب التذكرة يدوياً أم تُستورد أم تُحجز من البرنامج.`],
      ['ما هي البرامج التي تعلن الربط بنظام GDS مثل Amadeus؟', `يعلن ${joinAr(GDS)} الربط بأنظمة GDS. أما Travelys فيعلن شيئاً آخر: استيراد حجوزات Amadeus الواردة في Gmail.`],
      ['ما هي البرامج التي تسيّر الرحلات المنظمة والمجموعات؟', `تعلن البرامج التالية الرحلات المنظمة أو الباقات أو المجموعات: ${joinAr(TOURS)}.`],
      ['ما هي البرامج التي تتابع الدفعات المسبقة وأرصدة الزبائن؟', `تعلن البرامج التالية التسديدات أو الدفعات أو الأرصدة: ${joinAr(PAY)}. وتعلن البرامج التالية أيضاً متابعة الموردين: ${joinAr(SUPPLIERS)}.`],
      ['ما هي البرامج التي تتيح الحجز عبر الإنترنت؟', `يعلن البرنامجان التاليان حجوزات أو طلبات قادمة من الويب: ${joinAr(SITE)}. ويقدّم ${joinAr(kind('booking'))} نفسه كمحرّك حجز.`],
      ['ما هي البرامج المناسبة لعدة فروع؟', `تعلن البرامج التالية تسيير عدة فروع: ${joinAr(BRANCHES)}.`],
      ['هل يوجد برنامج لوكالات السفر بالعربية؟', `يذكر البرنامجان التاليان واجهة بالعربية: ${joinAr(ARABIC)}. ولبرامج أخرى موقع بالعربية دون تحديد لغة البرنامج: اطلبوا رؤيته.`],
      ['هل يوجد برنامج مجاني أو تجريبي لوكالات السفر؟', `تذكر البرامج التالية نسخة مجانية أو تجربة أو عرضاً: ${joinAr(TRIAL)}. والشروط تختلف من ناشر إلى آخر: اقرؤوها في صفحته.`],
      ['هل تعمل هذه البرامج عبر الإنترنت؟', `تذكر البرامج التالية استعمالاً عبر الإنترنت: ${joinAr(ONLINE)}.`],
      ['برنامج جاهز أم برنامج على المقاس؟', 'البرنامج الجاهز يناسب الوكالة التي تعمل مثل أغلب الوكالات. والعمل على المقاس مبرَّر حين تريدون موقع حجز خاصاً بكم، أو قواعدكم الخاصة للهامش والدفعة المسبقة، أو ربطاً بمورديكم ومحاسبتكم. ودليلنا يفصّل ما يجب أن يحفظه برنامج كهذا.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['برنامج وكالة السفر: ملف لكل رحلة (دليل)', POST], ['وكالة العمرة: ملف المعتمر والدفع بالأقساط (دليل)', OMRA_POST], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['مواقع الحجز عبر الإنترنت في الجزائر', '/sites-reservation-en-ligne-algerie/'], ['حلول الدفع الإلكتروني في الجزائر', '/solutions-paiement-en-ligne-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-agence-de-voyage-algerie" content={CONTENT} items={TRAVEL_AGENCY} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
