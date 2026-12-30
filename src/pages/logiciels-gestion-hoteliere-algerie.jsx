// /logiciels-gestion-hoteliere-algerie/ — source page: verified list of hotel management software
// offered in Algeria (FR / EN / AR). Data: src/data/sources/algeria-hotel-software.js.
// Every count covers only the solutions checked against the criteria; Symloop is listed in addition
// and not counted. No prices, no tax, police-record or classification rule.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { HOTEL_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-hotel-software';

const POST = '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/';
const BOOKING_POST = '/blog/creer-equivalent-booking-algerie-2027-reservation-hotels-depuis-la-france/';
const CHECKED = HOTEL_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const on = (key) => names(CHECKED.filter((x) => (x.platforms || []).includes(key)));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', pms: 'Logiciel de gestion hôtelière', module: 'Module d’une suite de gestion', booking: 'Moteur de réservation et channel manager', integrator: 'Produit proposé par une société algérienne' },
  en: { builder: 'Custom-built', pms: 'Hotel management software', module: 'Module of a business suite', booking: 'Booking engine and channel manager', integrator: 'Product offered by an Algerian company' },
  ar: { builder: 'على المقاس', pms: 'برنامج تسيير فندقي', module: 'وحدة ضمن حزمة تسيير', booking: 'محرّك حجز ومدير قنوات', integrator: 'منتج تقترحه شركة جزائرية' },
};
const FEATURE_LABELS = {
  fr: { custom: 'chambres, réservations, ménage, notes, site de réservation', planning: 'planning des chambres', reservations: 'réservations', groups: 'groupes', checkin: 'arrivées et départs', folio: 'note et facture du client', deposits: 'acomptes', housekeeping: 'ménage', maintenance: 'pannes et entretien', restaurant: 'restaurant ou point de vente', stock: 'stocks', channels: 'lien avec les sites de réservation', engine: 'réservation en ligne', cash: 'caisse', closing: 'clôture de la journée', locks: 'clés ou serrures', sites: 'plusieurs hôtels', roles: 'droits par utilisateur', reports: 'rapports', arabic: 'interface en arabe', onprem: 'installé à l’hôtel', trial: 'démo' },
  en: { custom: 'rooms, reservations, housekeeping, bills, booking site', planning: 'room planning', reservations: 'reservations', groups: 'groups', checkin: 'arrivals and departures', folio: 'guest bill and invoice', deposits: 'deposits', housekeeping: 'housekeeping', maintenance: 'repairs and upkeep', restaurant: 'restaurant or point of sale', stock: 'stock', channels: 'link with booking sites', engine: 'online booking', cash: 'cash desk', closing: 'day closing', locks: 'keys or door locks', sites: 'several hotels', roles: 'rights per user', reports: 'reports', arabic: 'Arabic interface', onprem: 'installed at the hotel', trial: 'demo' },
  ar: { custom: 'الغرف، الحجوزات، النظافة، الحسابات، موقع الحجز', planning: 'مخطط الغرف', reservations: 'الحجوزات', groups: 'المجموعات', checkin: 'الوصول والمغادرة', folio: 'حساب النزيل وفاتورته', deposits: 'الدفعات المسبقة', housekeeping: 'نظافة الغرف', maintenance: 'الأعطال والصيانة', restaurant: 'المطعم أو نقطة البيع', stock: 'المخزون', channels: 'الربط بمواقع الحجز', engine: 'الحجز عبر الإنترنت', cash: 'الصندوق', closing: 'إقفال اليوم', locks: 'المفاتيح أو الأقفال', sites: 'عدة فنادق', roles: 'صلاحيات لكل مستخدم', reports: 'التقارير', arabic: 'واجهة بالعربية', onprem: 'تركيب في الفندق', trial: 'عرض تطبيقي' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} solutions qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre sans erreur de sécurité ; une page y présente un logiciel ou un module pour hôtels et nomme au moins deux fonctions ; le site de l’éditeur, ou celui de la société qui propose le produit, affiche un lien avec l’Algérie. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} solutions that meet three conditions on 24 December 2026: the site loads without a security error; one of its pages presents software or a module for hotels and names at least two functions; the site of the publisher, or of the company offering the product, states a link to Algeria. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} حلاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح دون خطأ أمان؛ وإحدى صفحاته تعرض برنامجاً أو وحدة للفنادق وتذكر وظيفتين على الأقل؛ وموقع الناشر، أو موقع الشركة التي تقترح المنتج، يذكر صلة بالجزائر. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de gestion hôtelière en Algérie 2027 : liste vérifiée de ${TOTAL} solutions`,
    seoTitle: `Logiciel gestion hôtelière Algérie 2027 : ${TOTAL} solutions vérifiées pour hôtels (PMS)`,
    seoDescription: `Logiciels de gestion hôtelière en Algérie en 2027 : ${TOTAL} solutions vérifiées avec les fonctions annoncées (planning des chambres, réservations, ménage, caisse, channel manager, réservation en ligne) et la démo. Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel gestion hôtelière algérie, logiciel hôtel algérie, logiciel gestion hotel, pms hôtel algérie, channel manager algérie, برنامج تسيير الفنادق الجزائر',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels pour hôtels proposés en Algérie : ${join(ALL, 'et')}. Chacun a un site qui s’ouvre, une page qui s’adresse aux hôtels et un lien affiché avec l’Algérie. Le tableau donne les fonctions que chacun annonce, du planning des chambres au lien avec les sites de réservation ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Planning des chambres', 'planning'], ['Groupes', 'groups'], ['Ménage', 'housekeeping'], ['Restaurant ou point de vente', 'restaurant'], ['Lien avec les sites de réservation', 'channels'], ['Réservation en ligne', 'engine'], ['Caisse', 'cash'], ['Clôture de la journée', 'closing'], ['Clés ou serrures', 'locks'], ['Plusieurs hôtels', 'sites'], ['Installé à l’hôtel', 'onprem'], ['Interface en arabe', 'arabic'], ['Démo (selon le site)', 'trial']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel gestion hôtelière Algérie », « logiciel hôtel Algérie », « PMS hôtel Algérie », « channel manager Algérie », « برنامج تسيير الفنادق الجزائر », « hotel management software Algeria ». Nous avons ensuite ouvert la page de chaque logiciel le 24 décembre 2026.',
      'Un produit étranger est retenu quand une société installée en Algérie le propose sur son propre site. Une page « logiciel hôtel Algérie » sans adresse ni société ne suffit pas.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucune mention « seul » ou « numéro 1 » et aucun nom de personne. Le lien de chaque nom mène à la page lue.',
      'La liste ne classe personne : nous n’avons ni noté ni comparé ces logiciels.',
    ],
    limits: [
      'Nous n’avons testé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Avant de choisir, faites passer en démonstration un vrai séjour : réservation, arrivée, changement de chambre, repas porté sur la note, départ.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister dans le logiciel.',
      'Les sites où les voyageurs réservent, les chaînes d’hôtels et les vendeurs de serrures ou de terminaux sans logiciel ne figurent pas ici.',
      'D’autres éditeurs étrangers peuvent avoir un représentant en Algérie que nous n’avons pas trouvé.',
      'Cette page n’explique aucune règle sur les fiches des voyageurs, la taxe de séjour, le classement ou la facturation : posez la question à l’organisme compétent et à votre comptable.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de gestion hôtelière en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} solutions vérifiées avec ce que chaque site annonce. Le bon choix dépend du nombre de chambres, de la présence d’un restaurant, de la qualité de votre connexion et de la part de vos ventes venue des sites de réservation.`],
      ['Qu’est-ce qu’un PMS ?', 'PMS veut dire « Property Management System ». C’est le logiciel qui tient les chambres, les réservations, les arrivées, les notes des clients et le ménage d’un hôtel.'],
      ['Quels logiciels ont un planning des chambres ?', `${join(has('planning'), 'et')} annoncent un planning ou un calendrier des chambres.`],
      ['Quels logiciels se relient à Booking.com ou à d’autres sites de réservation ?', `${join(has('channels'), 'et')} annoncent un channel manager ou une liaison. Le moyen change d’un logiciel à l’autre : Almawarid décrit des calendriers iCal, d’autres une synchronisation des tarifs et des disponibilités. Demandez à voir une réservation arriver en direct.`],
      ['Quels logiciels permettent la réservation en ligne sur le site de l’hôtel ?', `${join(has('engine'), 'et')} annoncent un moteur de réservation.`],
      ['Quels logiciels gèrent le ménage des chambres ?', `${join(has('housekeeping'), 'et')} annoncent un suivi du ménage.`],
      ['Quels logiciels gèrent aussi le restaurant de l’hôtel ?', `${join(has('restaurant'), 'et')} annoncent un restaurant ou un point de vente. Vérifiez que l’addition arrive bien sur la note de la chambre.`],
      ['Quel logiciel choisir pour plusieurs hôtels ?', `${join(has('sites'), 'et')} annoncent la gestion de plusieurs établissements.`],
      ['Peut-on installer le logiciel dans l’hôtel, sans dépendre d’internet ?', `${join(has('onprem'), 'et')} indiquent une installation sur place. Hotelo écrit que sa version locale fonctionne sans connexion ; pour les autres, posez la question.`],
      ['Quels logiciels fonctionnent en ligne ?', `${join(on('web'), 'et')} indiquent un accès par navigateur ou en ligne.`],
      ['Existe-t-il un logiciel hôtelier en arabe ?', `${join(has('arabic'), 'et')} indiquent une utilisation en arabe.`],
      ['Quel logiciel pour un petit hôtel ?', 'OSMANE Group annonce une version Starter pour moins de 25 chambres, et DyAlgerie une version Hop Limited pour moins de 15 chambres. Les autres sites ne fixent pas toujours de taille : demandez-la.'],
      ['Logiciel prêt à l’emploi ou logiciel sur mesure ?', 'Un logiciel prêt à l’emploi convient à un hôtel qui travaille comme la plupart des autres. Le sur-mesure se justifie quand vous gérez plusieurs types de lieux, quand vous voulez votre propre plateforme de réservation, ou quand il faut relier l’hôtel à des outils que vous gardez. Notre guide détaille ce qu’un tel logiciel doit tenir.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Logiciel de gestion hôtelière : chambres, arrivées, ménage, clôture (guide)', POST], ['Créer un équivalent de Booking en Algérie (guide)', BOOKING_POST], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['Sites de réservation en ligne en Algérie', '/sites-reservation-en-ligne-algerie/'], ['Logiciels d’agence de voyage en Algérie', '/logiciels-agence-de-voyage-algerie/'], ['Solutions de paiement en ligne en Algérie', '/solutions-paiement-en-ligne-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Hotel management software in Algeria 2027: a verified list of ${TOTAL} solutions`,
    seoTitle: `Hotel management software Algeria 2027: ${TOTAL} verified solutions (PMS)`,
    seoDescription: `Hotel management software in Algeria in 2027: ${TOTAL} verified solutions with the functions each states (room planning, reservations, housekeeping, cash desk, channel manager, online booking) and the demo. Verified on 24 December 2026.`,
    keywords: 'hotel management software algeria, hotel software algeria, pms algeria, hotel pms algeria, channel manager algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} hotel software products offered in Algeria: ${join(ALL, 'and')}. Each has a site that loads, a page addressed to hotels and a stated link to Algeria. The table gives the functions each one states, from room planning to the link with booking sites; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Room planning', 'planning'], ['Groups', 'groups'], ['Housekeeping', 'housekeeping'], ['Restaurant or point of sale', 'restaurant'], ['Link with booking sites', 'channels'], ['Online booking', 'engine'], ['Cash desk', 'cash'], ['Day closing', 'closing'], ['Keys or door locks', 'locks'], ['Several hotels', 'sites'], ['Installed at the hotel', 'onprem'], ['Arabic interface', 'arabic'], ['Demo (per the site)', 'trial']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel gestion hôtelière Algérie”, “PMS hôtel Algérie”, “برنامج تسيير الفنادق الجزائر” and “hotel management software Algeria”. We then opened each product’s page on 24 December 2026.',
      'A foreign product is kept when a company based in Algeria offers it on its own site. A “hotel software Algeria” page with no address or company is not enough.',
      'We report no prices, no customer counts, no “only” or “number 1” claims and no person’s name. Each name links to the page read.',
      'The list ranks nobody: we have neither scored nor compared these products.',
    ],
    limits: [
      'We tested none of these products: what is shown is what each site states. Before choosing, run one real stay through a demo: reservation, arrival, room change, meal charged to the bill, departure.',
      'A function missing from the table was not written on the pages read; the product may still have it.',
      'Sites where travellers book, hotel chains and sellers of locks or terminals without software are not here.',
      'Other foreign publishers may have a representative in Algeria that we did not find.',
      'This page explains no rule on guest records, tourist tax, classification or invoicing: ask the relevant body and your accountant.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best hotel management software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified solutions with what each site states. The right choice depends on the number of rooms, whether there is a restaurant, the quality of your connection and how much of your sales comes from booking sites.`],
      ['What is a PMS?', 'PMS means “Property Management System”. It is the software that holds a hotel’s rooms, reservations, arrivals, guest bills and housekeeping.'],
      ['Which software has room planning?', `${join(has('planning'), 'and')} state a room plan or calendar.`],
      ['Which software connects to Booking.com or other booking sites?', `${join(has('channels'), 'and')} state a channel manager or a link. The method differs: Almawarid describes iCal calendars, others a synchronisation of rates and availability. Ask to see a booking arrive live.`],
      ['Which software allows online booking on the hotel’s own site?', `${join(has('engine'), 'and')} state a booking engine.`],
      ['Which software manages housekeeping?', `${join(has('housekeeping'), 'and')} state housekeeping tracking.`],
      ['Which software also manages the hotel’s restaurant?', `${join(has('restaurant'), 'and')} state a restaurant or a point of sale. Check that the meal really reaches the room’s bill.`],
      ['Which software suits several hotels?', `${join(has('sites'), 'and')} state the management of several establishments.`],
      ['Can the software be installed in the hotel, without relying on the internet?', `${join(has('onprem'), 'and')} state an installation on site. Hotelo writes that its local version works without a connection; for the others, ask.`],
      ['Which software works online?', `${join(on('web'), 'and')} state access by browser or online.`],
      ['Is there hotel software in Arabic?', `${join(has('arabic'), 'and')} state use in Arabic.`],
      ['Which software for a small hotel?', 'OSMANE Group states a Starter version for under 25 rooms, and DyAlgerie a Hop Limited version for under 15 rooms. The other sites do not always give a size: ask for it.'],
      ['Ready-made or custom software?', 'Ready-made software suits a hotel that works like most others. Custom work is justified when you run several kinds of places, when you want your own booking platform, or when the hotel must connect to tools you are keeping. Our guide details what such software must hold.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Hotel management software: rooms, arrivals, housekeeping, closing (guide)', POST], ['Building a Booking equivalent in Algeria (guide)', BOOKING_POST], ['Custom software by Symloop', '/services/software-engineering/'], ['Online booking sites in Algeria', '/sites-reservation-en-ligne-algerie/'], ['Travel agency software in Algeria', '/logiciels-agence-de-voyage-algerie/'], ['Online payment solutions in Algeria', '/solutions-paiement-en-ligne-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج تسيير الفنادق في الجزائر 2027: قائمة موثقة من ${TOTAL} حلاً`,
    seoTitle: `برنامج تسيير الفنادق في الجزائر 2027: ${TOTAL} حلاً موثقاً (الغرف، الحجوزات، الصندوق)`,
    seoDescription: `برامج تسيير الفنادق في الجزائر سنة 2027: ${TOTAL} حلاً موثقاً مع الوظائف المعلنة (مخطط الغرف، الحجوزات، النظافة، الصندوق، الربط بمواقع الحجز، الحجز عبر الإنترنت) والعرض التطبيقي. تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج تسيير الفنادق الجزائر, برنامج تسيير فندق, برنامج إدارة الفنادق, برنامج فندق, برنامج حجز الفنادق الجزائر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً للفنادق معروضاً في الجزائر: ${joinAr(ALL)}. لكل واحد منها موقع يُفتح، وصفحة موجّهة إلى الفنادق، وصلة معلنة بالجزائر. ويعرض الجدول الوظائف التي يعلنها كل واحد، من مخطط الغرف إلى الربط بمواقع الحجز؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['مخطط الغرف', 'planning'], ['المجموعات', 'groups'], ['نظافة الغرف', 'housekeeping'], ['المطعم أو نقطة البيع', 'restaurant'], ['الربط بمواقع الحجز', 'channels'], ['الحجز عبر الإنترنت', 'engine'], ['الصندوق', 'cash'], ['إقفال اليوم', 'closing'], ['المفاتيح أو الأقفال', 'locks'], ['عدة فنادق', 'sites'], ['تركيب في الفندق', 'onprem'], ['واجهة بالعربية', 'arabic'], ['عرض تطبيقي (حسب الموقع)', 'trial']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير الفنادق الجزائر» و«logiciel gestion hôtelière Algérie» و«PMS hôtel Algérie» و«hotel management software Algeria». ثم فتحنا صفحة كل برنامج في 24 ديسمبر 2026.',
      'يُدرج المنتج الأجنبي حين تقترحه شركة مقرّها في الجزائر على موقعها الخاص. وصفحة «برنامج فندق الجزائر» دون عنوان ولا شركة لا تكفي.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا عبارة «الوحيد» أو «رقم 1»، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
      'القائمة لا تصنّف أحداً: لم ننقّط هذه البرامج ولم نقارن بينها.',
    ],
    limits: [
      'لم نختبر أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. قبل الاختيار، مرّروا في العرض التطبيقي إقامة حقيقية: الحجز، الوصول، تغيير الغرفة، وجبة تُسجَّل في الحساب، ثم المغادرة.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة في البرنامج.',
      'المواقع التي يحجز فيها المسافرون، وسلاسل الفنادق، وبائعو الأقفال أو الأجهزة دون برنامج غير مذكورين هنا.',
      'قد يكون لناشرين أجانب آخرين ممثل في الجزائر لم نعثر عليه.',
      'لا تشرح هذه الصفحة أي قاعدة تخص بطاقات النزلاء أو رسم الإقامة أو التصنيف أو الفوترة: اسألوا الجهة المختصة ومحاسبكم.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير الفنادق في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} حلاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على عدد الغرف، ووجود مطعم، وجودة الاتصال لديكم، ونصيب مواقع الحجز من مبيعاتكم.`],
      ['ما معنى PMS؟', 'PMS اختصار لعبارة «Property Management System». وهو البرنامج الذي يحفظ غرف الفندق وحجوزاته والوصول وحسابات النزلاء ونظافة الغرف.'],
      ['ما هي البرامج التي لها مخطط للغرف؟', `تعلن البرامج التالية مخططاً أو رزنامة للغرف: ${joinAr(has('planning'))}.`],
      ['ما هي البرامج التي ترتبط بـ Booking.com أو بمواقع حجز أخرى؟', `تعلن البرامج التالية مدير قنوات أو ربطاً: ${joinAr(has('channels'))}. والطريقة تختلف: يصف Almawarid رزنامات iCal، وتصف برامج أخرى مزامنة الأسعار والتوفر. اطلبوا رؤية حجز يصل مباشرة أمامكم.`],
      ['ما هي البرامج التي تتيح الحجز على موقع الفندق نفسه؟', `تعلن البرامج التالية محرّك حجز: ${joinAr(has('engine'))}.`],
      ['ما هي البرامج التي تسيّر نظافة الغرف؟', `تعلن البرامج التالية متابعة نظافة الغرف: ${joinAr(has('housekeeping'))}.`],
      ['ما هي البرامج التي تسيّر مطعم الفندق أيضاً؟', `تعلن البرامج التالية مطعماً أو نقطة بيع: ${joinAr(has('restaurant'))}. تأكدوا من أن ثمن الوجبة يصل فعلاً إلى حساب الغرفة.`],
      ['أي برنامج يناسب عدة فنادق؟', `تعلن البرامج التالية تسيير عدة مؤسسات: ${joinAr(has('sites'))}.`],
      ['هل يمكن تركيب البرنامج في الفندق دون الاعتماد على الإنترنت؟', `تذكر البرامج التالية تركيباً في عين المكان: ${joinAr(has('onprem'))}. ويكتب Hotelo أن نسخته المحلية تعمل دون اتصال؛ أما البقية فاسألوا عنها.`],
      ['ما هي البرامج التي تعمل عبر الإنترنت؟', `تذكر البرامج التالية استعمالاً عبر المتصفح أو الإنترنت: ${joinAr(on('web'))}.`],
      ['هل يوجد برنامج فندقي بالعربية؟', `تذكر البرامج التالية استعمالاً بالعربية: ${joinAr(has('arabic'))}.`],
      ['أي برنامج لفندق صغير؟', 'تعلن OSMANE Group نسخة Starter لأقل من 25 غرفة، وتعلن DyAlgerie نسخة Hop Limited لأقل من 15 غرفة. ولا تحدد المواقع الأخرى الحجم دائماً: اسألوا عنه.'],
      ['برنامج جاهز أم برنامج على المقاس؟', 'البرنامج الجاهز يناسب الفندق الذي يعمل مثل أغلب الفنادق. والعمل على المقاس مبرَّر حين تسيّرون أنواعاً مختلفة من الأماكن، أو تريدون منصة حجز خاصة بكم، أو يجب ربط الفندق بأدوات تحتفظون بها. ودليلنا يفصّل ما يجب أن يحفظه برنامج كهذا.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['برنامج تسيير الفندق: الغرف والوصول والنظافة والإقفال (دليل)', POST], ['إنشاء بديل لـ Booking في الجزائر (دليل)', BOOKING_POST], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['مواقع الحجز عبر الإنترنت في الجزائر', '/sites-reservation-en-ligne-algerie/'], ['برامج وكالات السفر في الجزائر', '/logiciels-agence-de-voyage-algerie/'], ['حلول الدفع الإلكتروني في الجزائر', '/solutions-paiement-en-ligne-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-gestion-hoteliere-algerie" content={CONTENT} items={HOTEL_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
