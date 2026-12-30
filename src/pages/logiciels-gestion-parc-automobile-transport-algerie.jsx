// /logiciels-gestion-parc-automobile-transport-algerie/ — source page: verified list of software to manage a
// company's vehicles or its transport work in Algeria (FR / EN / AR).
// Data: src/data/sources/algeria-fleet-software.js. Every count covers only the software checked against the
// criteria; Symloop is listed in addition and not counted. No prices, no transport or insurance rule stated.
// Tracking companies have their own page: /suivi-gps-vehicules-algerie/.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { FLEET_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-fleet-software';

const FLEET_POST = '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/';
const FREIGHT_POST = '/blog/logiciel-transport-marchandises-algerie-2027-voyages-lettre-de-voiture-avances-chauffeur-retours-a-vide-marge/';
const FUEL_POST = '/blog/le-carburant-coute-plus-que-prevu-et-personne-ne-sait-pourquoi-gestion-de-flotte-application-algerie-2027-releves-consommation-entretien-au-km/';
const ROUTES_POST = '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/';
const PASSENGER_POST = '/blog/transporteur-voyageurs-algerie-2027-billets-en-ligne-caisse-receveur-colis/';

const CHECKED = FLEET_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (...keys) => names(CHECKED.filter((x) => keys.every((k) => x.services.includes(k))));
const kind = (...keys) => names(CHECKED.filter((x) => keys.includes(x.focus)));
const flag = (key) => names(CHECKED.filter((x) => x[key]));
const where = (key) => names(CHECKED.filter((x) => x.data === key));
const offer = (key) => names(CHECKED.filter((x) => x.offer === key));

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', fleet: 'Gestion du parc de véhicules', transport: 'Gestion du transport', both: 'Parc et transport' },
  en: { builder: 'Custom-built', fleet: 'Vehicle fleet management', transport: 'Transport management', both: 'Fleet and transport' },
  ar: { builder: 'على المقاس', fleet: 'تسيير حظيرة المركبات', transport: 'تسيير النقل', both: 'الحظيرة والنقل معاً' },
};
const FEATURE_LABELS = {
  fr: { custom: 'parc, voyages, application du chauffeur et facturation construits selon votre façon de travailler', vehiclefile: 'fiche du véhicule', assignment: 'affectations', drivers: 'chauffeurs', deadlines: 'rappels d’échéances', maintenance: 'entretien', parts: 'pièces ou pneus', fuel: 'carburant', costs: 'coûts', accidents: 'sinistres ou amendes', trips: 'missions ou voyages', orders: 'commandes ou devis de transport', waybill: 'documents de transport', routes: 'tournées ou circuits', passengers: 'passagers', billing: 'facturation du transport', margin: 'marge', advances: 'frais de route', gps: 'position GPS', driverapp: 'application du chauffeur', offline: 'sans Internet', reports: 'rapports' },
  en: { custom: 'fleet, trips, driver’s application and billing built around the way you work', vehiclefile: 'vehicle record', assignment: 'assignments', drivers: 'drivers', deadlines: 'due-date reminders', maintenance: 'maintenance', parts: 'parts or tyres', fuel: 'fuel', costs: 'costs', accidents: 'accidents or fines', trips: 'missions or trips', orders: 'transport orders or quotes', waybill: 'transport documents', routes: 'rounds or routes', passengers: 'passengers', billing: 'transport billing', margin: 'margin', advances: 'travel expenses', gps: 'GPS position', driverapp: 'driver’s application', offline: 'without the internet', reports: 'reports' },
  ar: { custom: 'الحظيرة والرحلات وتطبيق السائق والفوترة حسب طريقة عملكم', vehiclefile: 'بطاقة المركبة', assignment: 'التخصيصات', drivers: 'السائقون', deadlines: 'تذكير بالآجال', maintenance: 'الصيانة', parts: 'القطع أو العجلات', fuel: 'الوقود', costs: 'التكاليف', accidents: 'الحوادث أو المخالفات', trips: 'المهام أو الرحلات', orders: 'طلبات النقل أو عروض أسعاره', waybill: 'وثائق النقل', routes: 'الجولات أو المسارات', passengers: 'الركاب', billing: 'فوترة النقل', margin: 'الهامش', advances: 'مصاريف الطريق', gps: 'موقع GPS', driverapp: 'تطبيق السائق', offline: 'بلا إنترنت', reports: 'التقارير' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 26 décembre 2026 : le site de l’éditeur s’ouvre en connexion sécurisée et présente le produit ; ses pages décrivent au moins trois fonctions de gestion du parc ou du transport, sans compter la position GPS, les rapports, l’application du chauffeur et le travail sans Internet ; un lien avec l’Algérie y est écrit. Un site qui répète la même page pour chaque pays n’est retenu que s’il indique un bureau en Algérie. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 26 December 2026: the publisher’s site loads over a secure connection and presents the product; its pages describe at least three fleet or transport management functions, not counting GPS position, reports, the driver’s application and work without the internet; a link to Algeria is written there. A site that repeats the same page for each country is kept only if it states an office in Algeria. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 26 ديسمبر 2026: موقع الناشر يُفتح باتصال آمن ويعرض المنتج؛ وصفحاته تصف ثلاث وظائف على الأقل من تسيير الحظيرة أو النقل، دون احتساب موقع GPS والتقارير وتطبيق السائق والعمل بلا إنترنت؛ وفيها صلة مكتوبة بالجزائر. والموقع الذي يكرر الصفحة نفسها لكل بلد لا نحتفظ به إلا إذا ذكر مكتباً في الجزائر. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};
const FUNCTIONS = ['deadlines', 'assignment', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'orders', 'waybill', 'routes', 'billing', 'margin', 'advances', 'gps', 'driverapp', 'offline'];

const CONTENT = {
  fr: {
    title: `Logiciels de gestion de parc automobile et de transport en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels`,
    seoTitle: `Logiciel gestion parc automobile Algérie 2027 : ${TOTAL} vérifiés`,
    seoDescription: `Logiciels de gestion de parc automobile, de flotte et de transport en Algérie : ${TOTAL} logiciels vérifiés. Échéances, entretien, carburant, missions, facturation.`,
    keywords: 'logiciel gestion parc automobile algérie, logiciel gestion parc automobile, logiciel gestion flotte algérie, logiciel gestion transport algérie, logiciel gestion de flotte camion, TMS algérie, logiciel transport algérie, برنامج تسيير حظيرة السيارات',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels pour gérer des véhicules ou une activité de transport en Algérie : ${kind('fleet').length} pour le parc, ${kind('transport').length} pour le transport et ${kind('both').length} pour les deux. Si les véhicules servent votre métier, cherchez les échéances, l’entretien et le carburant ; si le transport est votre métier, cherchez les commandes, les voyages et la facturation. Symloop, qui publie cette page, y figure en plus et n’est pas comptée ; les autres suivent par ordre alphabétique.`,
    byService: FUNCTIONS.map((k) => [{ deadlines: 'Rappels d’échéances (assurance, contrôle technique, vidange…)', assignment: 'Affectation des véhicules', maintenance: 'Entretien et réparations', parts: 'Pièces ou pneus', fuel: 'Carburant', costs: 'Coûts', accidents: 'Sinistres ou amendes', trips: 'Missions ou voyages', orders: 'Commandes ou devis de transport', waybill: 'Documents de transport', routes: 'Tournées ou circuits', billing: 'Facturation du transport', margin: 'Marge ou rentabilité', advances: 'Frais de route', gps: 'Position GPS', driverapp: 'Application du chauffeur', offline: 'Travail sans Internet' }[k], k]),
    method: [
      'Nous avons cherché en français, en arabe et en anglais, sur le web et dans les magasins d’applications : « logiciel gestion parc automobile », « logiciel gestion de flotte », « logiciel transport algérie », « برنامج تسيير حظيرة السيارات », « برنامج تسيير شركة نقل ». Nous avons ensuite lu les pages de chaque produit, relues le 26 décembre 2026.',
      'Ne sont pas retenus : les services qui ne décrivent que le suivi GPS ; les logiciels d’agence de location ; les applications de taxi ; les sociétés de livraison de colis ; les bourses de fret ; les logiciels de garage ; les sites qui ne parlent pas de l’Algérie ; les sites qui ne se sont pas ouverts.',
      'Une fonction est cochée quand le site l’écrit, pas quand elle semble évidente. Une fonction annoncée pour plus tard n’est pas cochée.',
      'Nous ne reprenons aucun prix, aucune note, aucun nombre de clients et aucun nom de personne. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : le tableau reprend ce que chaque site annonce.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister. Demandez une démonstration avec trois de vos véhicules et un mois de pleins.',
      'Plusieurs sites ne disent pas sur quel appareil le logiciel fonctionne, ni où les données sont gardées : posez les deux questions avant l’essai.',
      'Certaines pages sont anciennes ; nous le signalons quand la page le montre. Vérifiez que le produit est encore vendu et suivi.',
      'Cette page ne dit pas quels papiers ou quelles échéances la loi impose à un véhicule ou à un transporteur : demandez-le aux services compétents et à votre assureur.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de gestion de parc automobile en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés. Gardez ceux qui couvrent votre besoin principal, puis essayez-en deux avec trois vrais véhicules : une assurance qui expire bientôt, un plein, une panne.`],
      ['Quelle différence entre gestion de parc, suivi GPS et TMS ?', 'La gestion de parc garde la vie de chaque véhicule : papiers, chauffeur, entretien, carburant, coûts. Le suivi GPS montre où il se trouve. Un TMS, ou logiciel de gestion de transport, part de la commande du client : voyage, documents, livraison, facture. Certains produits en réunissent plusieurs ; le tableau montre lesquels sont annoncés.'],
      ['Quel logiciel pour une société de transport de marchandises ?', `Annoncent les commandes ou les devis de transport : ${join(has('orders'), 'et')}. Parmi eux, annoncent aussi la facturation : ${join(has('orders', 'billing'), 'et')}.`],
      ['Quels logiciels rappellent l’assurance, le contrôle technique ou la vidange ?', `${has('deadlines').length} logiciels de la liste annoncent des rappels d’échéances : ${join(has('deadlines'), 'et')}. Demandez combien de jours avant arrive l’alerte, et qui la reçoit si le responsable est absent.`],
      ['Quels logiciels suivent le carburant ?', `${has('fuel').length} logiciels l’annoncent : ${join(has('fuel'), 'et')}. Pendant l’essai, saisissez un plein partiel, puis un plein complet, et regardez la consommation calculée.`],
      ['Quels logiciels gèrent les missions et les frais de route ?', `Missions ou voyages : ${join(has('trips'), 'et')}. Frais de route : ${join(has('advances'), 'et')}.`],
      ['Quels logiciels calculent la marge d’un voyage ou d’un camion ?', `Citent la marge ou la rentabilité du transport : ${join(has('margin'), 'et')}. Demandez quelles dépenses entrent dans le calcul, et si le retour à vide y est compté.`],
      ['Quel logiciel pour des engins de chantier ?', `Leurs pages citent les engins : ${join(flag('machines'), 'et')}. Vérifiez que l’entretien peut suivre les heures du moteur et pas seulement les kilomètres.`],
      ['Quel logiciel pour le transport scolaire ?', `Dans cette liste, ${join(has('passengers'), 'et')} décrit les circuits de bus, les arrêts et les élèves, pour les écoles privées.`],
      ['Quels logiciels ont une application pour le chauffeur ?', `L’annoncent : ${join(has('driverapp'), 'et')}. Essayez-la sur le téléphone d’un de vos chauffeurs, dans une zone sans réseau.`],
      ['Quels logiciels fonctionnent sans Internet ?', `L’annoncent : ${join(has('offline'), 'et')}. Pour ${join(where('pc'), 'et')}, les données sont gardées sur l’ordinateur de l’entreprise : demandez comment se fait la copie de secours et testez-la.`],
      ['Existe-t-il un logiciel de gestion de parc en arabe ?', `Oui. Ces logiciels écrivent que leur interface existe en arabe : ${join(flag('arabic'), 'et')}. D’autres ont un site en arabe sans préciser la langue du logiciel.`],
      ['Peut-on essayer un logiciel de gestion de parc avant de payer ?', `Annoncent un essai : ${join(offer('trial'), 'et')}. Une démonstration est annoncée par ${offer('demo').length} autres. Nous n’affichons aucun prix : demandez si le tarif suit le nombre de véhicules, et comment récupérer vos données si vous partez.`],
      ['Excel suffit-il pour gérer un parc de véhicules ?', 'Tant qu’une seule personne tient le fichier et que les véhicules sont peu nombreux, un tableau peut suffire. Il ne suffit plus quand une échéance passe sans que personne ne la voie, quand deux personnes tiennent deux versions, ou quand vous ne savez plus ce qu’un véhicule coûte.'],
      ['Logiciel prêt à l’emploi ou sur mesure ?', 'Pour suivre des papiers, des vidanges et des pleins, commencez par un logiciel de cette liste. Le sur-mesure se justifie quand le voyage doit parler à votre stock, à votre facturation et au téléphone du chauffeur, quand vos règles de prix ou de tournée n’existent dans aucun produit, ou quand vous créez vous-même une plateforme pour des transporteurs. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Gestion de parc automobile : fiche, échéances, affectations, entretien (guide)', FLEET_POST], ['Transport de marchandises : voyages, avances, retours à vide, marge (guide)', FREIGHT_POST], ['Carburant : relevés, consommation, entretien au kilomètre (guide)', FUEL_POST], ['Tournées de livraison : zones, charge, ordre des arrêts (guide)', ROUTES_POST], ['Transport de voyageurs : billets, receveur, colis (guide)', PASSENGER_POST], ['Suivi GPS des véhicules', '/suivi-gps-vehicules-algerie/'], ['Logiciels de location de voiture', '/logiciels-location-voiture-algerie/'], ['Logiciels de maintenance (GMAO)', '/logiciels-gmao-algerie/'], ['Logiciels de distribution', '/logiciels-distribution-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Fleet and transport management software in Algeria 2027: a verified list of ${TOTAL} products`,
    seoTitle: `Fleet management software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Fleet and transport management software in Algeria in 2027: ${TOTAL} verified products. Due dates, maintenance, fuel, trips, transport documents, billing.`,
    keywords: 'fleet management software algeria, transport management software algeria, vehicle management software algeria, tms algeria, trucking software algeria, fleet maintenance software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} software products to manage vehicles or a transport business in Algeria: ${kind('fleet').length} for the fleet, ${kind('transport').length} for transport and ${kind('both').length} for both. If vehicles serve your trade, look for due dates, maintenance and fuel; if transport is your trade, look for orders, trips and billing. Symloop, which publishes this page, is listed in addition and not counted; the others follow in alphabetical order.`,
    byService: FUNCTIONS.map((k) => [{ deadlines: 'Due-date reminders (insurance, inspection, oil change…)', assignment: 'Vehicle assignment', maintenance: 'Maintenance and repairs', parts: 'Parts or tyres', fuel: 'Fuel', costs: 'Costs', accidents: 'Accidents or fines', trips: 'Missions or trips', orders: 'Transport orders or quotes', waybill: 'Transport documents', routes: 'Rounds or routes', billing: 'Transport billing', margin: 'Margin or profitability', advances: 'Travel expenses', gps: 'GPS position', driverapp: 'Driver’s application', offline: 'Work without the internet' }[k], k]),
    method: [
      'We searched in French, Arabic and English, on the web and in application stores: “logiciel gestion parc automobile”, “logiciel gestion de flotte”, “logiciel transport algérie”, “برنامج تسيير حظيرة السيارات”, “برنامج تسيير شركة نقل”. We then read each product’s pages, and read them again on 26 December 2026.',
      'Not kept: services that describe only GPS tracking; rental agency software; taxi applications; parcel delivery companies; freight exchanges; garage software; sites that do not mention Algeria; sites that did not load.',
      'A function is ticked when the site writes it, not when it seems obvious. A function announced for later is not ticked.',
      'We report no price, no rating, no number of customers and no person’s name. The list ranks nobody.',
    ],
    limits: [
      'We installed none of these products: the table reports what each site states.',
      'A function missing from the table was not written on the pages read; it may exist. Ask for a demonstration with three of your vehicles and one month of fuel entries.',
      'Several sites do not say which device the software runs on, or where the data is kept: ask both questions before the trial.',
      'Some pages are old; we say so when the page shows it. Check that the product is still sold and supported.',
      'This page does not say which papers or due dates the law requires for a vehicle or a carrier: ask the relevant authorities and your insurer.',
    ],
    fix: 'Is something wrong, or is your software missing? Write to us with the link to the page that describes it and we will correct it:',
    faq: [
      ['What is the best fleet management software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products. Keep those that cover your main need, then try two of them with three real vehicles: an insurance policy about to expire, a fuel fill, a breakdown.`],
      ['What is the difference between fleet management, GPS tracking and a TMS?', 'Fleet management keeps the life of each vehicle: papers, driver, maintenance, fuel, costs. GPS tracking shows where it is. A TMS, or transport management system, starts from the customer’s order: trip, documents, delivery, invoice. Some products combine several; the table shows which are stated.'],
      ['Which software for a freight transport company?', `These state transport orders or quotes: ${join(has('orders'), 'and')}. Among them, these also state billing: ${join(has('orders', 'billing'), 'and')}.`],
      ['Which products remind you of insurance, inspection or oil changes?', `${has('deadlines').length} products on the list state due-date reminders: ${join(has('deadlines'), 'and')}. Ask how many days ahead the alert comes, and who receives it when the person in charge is away.`],
      ['Which products follow fuel?', `${has('fuel').length} products state it: ${join(has('fuel'), 'and')}. During the trial, enter a partial fill, then a full one, and look at the consumption calculated.`],
      ['Which products handle trips and travel expenses?', `Missions or trips: ${join(has('trips'), 'and')}. Travel expenses: ${join(has('advances'), 'and')}.`],
      ['Which products calculate the margin of a trip or a truck?', `These name the margin or profitability of transport: ${join(has('margin'), 'and')}. Ask which expenses are included, and whether the empty return trip is counted.`],
      ['Which software for construction machines?', `Their pages name machines: ${join(flag('machines'), 'and')}. Check that maintenance can follow engine hours and not only kilometres.`],
      ['Which software for school transport?', `On this list, ${join(has('passengers'), 'and')} describes bus routes, stops and pupils, for private schools.`],
      ['Which products have an application for the driver?', `These state it: ${join(has('driverapp'), 'and')}. Try it on one of your drivers’ phones, in an area with no network.`],
      ['Which products work without the internet?', `These state it: ${join(has('offline'), 'and')}. For ${join(where('pc'), 'and')}, the data is kept on the company’s computer: ask how the backup is made and test it.`],
      ['Is there fleet management software in Arabic?', `Yes. These products write that their interface exists in Arabic: ${join(flag('arabic'), 'and')}. Others have a site in Arabic without stating the language of the software.`],
      ['Can you try fleet software before paying?', `These announce a trial: ${join(offer('trial'), 'and')}. A demo is announced by ${offer('demo').length} others. We show no price: ask whether it follows the number of vehicles, and how to get your data back if you leave.`],
      ['Is Excel enough to manage a fleet?', 'As long as one person keeps the file and there are few vehicles, a spreadsheet may be enough. It no longer is when a due date passes unseen, when two people keep two versions, or when you no longer know what a vehicle costs.'],
      ['Ready-made or custom software?', 'To follow papers, oil changes and fuel, start with a product on this list. Custom software is justified when the trip must talk to your stock, your billing and the driver’s phone, when your pricing or routing rules exist in no product, or when you are creating a platform for carriers yourself. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page that describes your software. Listing is free.'],
    ],
    related: [['Vehicle fleet management: record, due dates, assignments, maintenance (guide)', FLEET_POST], ['Freight transport: trips, advances, empty returns, margin (guide)', FREIGHT_POST], ['Fuel: readings, consumption, maintenance by kilometre (guide)', FUEL_POST], ['Delivery rounds: zones, load, order of stops (guide)', ROUTES_POST], ['Passenger transport: tickets, conductor, parcels (guide)', PASSENGER_POST], ['GPS vehicle tracking', '/suivi-gps-vehicules-algerie/'], ['Car rental software', '/logiciels-location-voiture-algerie/'], ['Maintenance software (CMMS)', '/logiciels-gmao-algerie/'], ['Distribution software', '/logiciels-distribution-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برنامج تسيير حظيرة السيارات والنقل في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً`,
    seoTitle: `برنامج تسيير حظيرة السيارات في الجزائر 2027: ${TOTAL} برنامجاً موثقاً`,
    seoDescription: `برامج تسيير حظيرة السيارات والأسطول والنقل في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً. تذكير بالآجال، صيانة، وقود، مهام، وثائق النقل، فوترة.`,
    keywords: 'برنامج تسيير حظيرة السيارات, برنامج تسيير حظيرة السيارات الجزائر, برنامج تسيير النقل, برنامج ادارة اسطول السيارات, برنامج تسيير شركة نقل, تسيير الأسطول الجزائر, برنامج صيانة السيارات للمؤسسات',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً لتسيير المركبات أو نشاط النقل في الجزائر. عدد البرامج الخاصة بالحظيرة: ${kind('fleet').length}، والخاصة بالنقل: ${kind('transport').length}، والتي تجمع بينهما: ${kind('both').length}. إذا كانت المركبات تخدم نشاطكم فابحثوا عن الآجال والصيانة والوقود؛ وإذا كان النقل هو نشاطكم فابحثوا عن الطلبات والرحلات والفوترة. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: FUNCTIONS.map((k) => [{ deadlines: 'تذكير بالآجال (التأمين، المراقبة التقنية، تغيير الزيت…)', assignment: 'تخصيص المركبات', maintenance: 'الصيانة والتصليح', parts: 'القطع أو العجلات', fuel: 'الوقود', costs: 'التكاليف', accidents: 'الحوادث أو المخالفات', trips: 'المهام أو الرحلات', orders: 'طلبات النقل أو عروض أسعاره', waybill: 'وثائق النقل', routes: 'الجولات أو المسارات', billing: 'فوترة النقل', margin: 'الهامش أو المردودية', advances: 'مصاريف الطريق', gps: 'موقع GPS', driverapp: 'تطبيق السائق', offline: 'العمل بلا إنترنت' }[k], k]),
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية، على الويب وفي متاجر التطبيقات، بكلمات مثل «برنامج تسيير حظيرة السيارات» و«برنامج تسيير شركة نقل» و«logiciel gestion parc automobile» و«logiciel transport algérie». ثم قرأنا صفحات كل منتج، وأعدنا قراءتها في 26 ديسمبر 2026.',
      'لا نُدرج الخدمات التي لا تصف إلا تتبع GPS؛ ولا برامج وكالات الكراء؛ ولا تطبيقات سيارات الأجرة؛ ولا شركات توصيل الطرود؛ ولا بورصات الشحن؛ ولا برامج ورشات التصليح؛ ولا المواقع التي لا تذكر الجزائر؛ ولا المواقع التي لم تُفتح.',
      'تُؤشَّر الوظيفة عندما يكتبها الموقع، لا عندما تبدو بديهية. والوظيفة المعلنة لوقت لاحق لا تُؤشَّر.',
      'لا ننقل أي سعر، ولا تقييم، ولا عدد زبائن، ولا اسم أي شخص. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: الجدول ينقل ما يعلنه كل موقع.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة. اطلبوا عرضاً على ثلاث من مركباتكم وعلى تعبئات وقود شهر واحد.',
      'لا تذكر عدة مواقع الجهاز الذي يعمل عليه البرنامج، ولا مكان حفظ المعطيات: اطرحوا السؤالين قبل التجربة.',
      'بعض الصفحات قديمة، ونذكر ذلك عندما تُظهره الصفحة. تأكدوا من أن المنتج ما زال يُباع وله متابعة.',
      'لا تقول هذه الصفحة ما هي الوثائق أو الآجال التي يفرضها القانون على مركبة أو ناقل: اسألوا المصالح المختصة وشركة التأمين.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لتسيير حظيرة السيارات في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً. احتفظوا بما يغطي حاجتكم الأولى، ثم جرّبوا اثنين منها على ثلاث مركبات حقيقية: تأمين يقترب من نهايته، وتعبئة وقود، وعطل.`],
      ['ما الفرق بين تسيير الحظيرة وتتبع GPS وبرنامج TMS؟', 'تسيير الحظيرة يحفظ حياة كل مركبة: الوثائق والسائق والصيانة والوقود والتكاليف. وتتبع GPS يبيّن أين توجد. أما برنامج تسيير النقل (TMS) فينطلق من طلب الزبون: الرحلة والوثائق والتسليم والفاتورة. وتجمع بعض المنتجات بين أكثر من واحد؛ ويبيّن الجدول ما هو معلن.'],
      ['ما هو البرنامج المناسب لشركة نقل بضائع؟', `البرامج التي تعلن طلبات النقل أو عروض أسعاره: ${joinAr(has('orders'))}. ومنها ما يعلن الفوترة أيضاً: ${joinAr(has('orders', 'billing'))}.`],
      ['ما هي البرامج التي تذكّر بالتأمين أو المراقبة التقنية أو تغيير الزيت؟', `عدد البرامج التي تعلن تذكيراً بالآجال: ${has('deadlines').length}، وهي: ${joinAr(has('deadlines'))}. اسألوا قبل كم يوم يصل التنبيه، ومن يستلمه إذا غاب المسؤول.`],
      ['ما هي البرامج التي تتابع الوقود؟', `عدد البرامج التي تعلن ذلك: ${has('fuel').length}، وهي: ${joinAr(has('fuel'))}. أثناء التجربة سجّلوا تعبئة جزئية ثم تعبئة كاملة، وانظروا إلى الاستهلاك المحسوب.`],
      ['ما هي البرامج التي تسيّر المهام ومصاريف الطريق؟', `المهام أو الرحلات: ${joinAr(has('trips'))}. مصاريف الطريق: ${joinAr(has('advances'))}.`],
      ['ما هي البرامج التي تحسب هامش الرحلة أو الشاحنة؟', `البرامج التي تذكر هامش النقل أو مردوديته: ${joinAr(has('margin'))}. اسألوا عن المصاريف التي تدخل في الحساب، وهل تُحتسب العودة فارغة.`],
      ['ما هو البرنامج المناسب لآليات الورشات؟', `البرامج التي تذكر صفحاتها الآليات: ${joinAr(flag('machines'))}. تحققوا من أن الصيانة يمكن أن تتبع ساعات المحرك لا الكيلومترات فقط.`],
      ['ما هو البرنامج المناسب للنقل المدرسي؟', `في هذه القائمة، يصف ${joinAr(has('passengers'))} مسارات الحافلات والمواقف والتلاميذ، للمدارس الخاصة.`],
      ['ما هي البرامج التي لها تطبيق للسائق؟', `البرامج التي تعلن ذلك: ${joinAr(has('driverapp'))}. جرّبوه على هاتف أحد سائقيكم، في منطقة بلا شبكة.`],
      ['ما هي البرامج التي تعمل بلا إنترنت؟', `البرامج التي تعلن ذلك: ${joinAr(has('offline'))}. وتُحفظ المعطيات على حاسوب المؤسسة في هذه البرامج: ${joinAr(where('pc'))}. اسألوا كيف تتم النسخة الاحتياطية وجرّبوها.`],
      ['هل يوجد برنامج تسيير حظيرة بالعربية؟', `نعم. تكتب البرامج التالية أن واجهتها متوفرة بالعربية: ${joinAr(flag('arabic'))}. ولبرامج أخرى موقع بالعربية دون ذكر لغة البرنامج.`],
      ['هل يمكن تجربة برنامج تسيير الحظيرة قبل الدفع؟', `البرامج التي تعلن نسخة تجريبية: ${joinAr(offer('trial'))}. وعدد البرامج الأخرى التي تعلن عرضاً توضيحياً: ${offer('demo').length}. لا نعرض أي سعر: اسألوا هل يتبع السعر عدد المركبات، وكيف تسترجعون معطياتكم إذا غادرتم.`],
      ['هل يكفي Excel لتسيير حظيرة السيارات؟', 'ما دام شخص واحد يمسك الملف وعدد المركبات قليلاً فقد يكفي الجدول. ولا يعود كافياً عندما يمرّ أجل دون أن يراه أحد، أو عندما يمسك شخصان نسختين، أو عندما لا تعرفون كم تكلّف المركبة.'],
      ['برنامج جاهز أم على المقاس؟', 'لمتابعة الوثائق وتغيير الزيت والوقود، ابدؤوا ببرنامج من هذه القائمة. ويصبح العمل على المقاس مبرَّراً عندما يجب أن ترتبط الرحلة بالمخزون والفوترة وهاتف السائق، أو عندما لا توجد قواعد أسعاركم أو جولاتكم في أي منتج، أو عندما تنشئون بأنفسكم منصة للناقلين. وتبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['تسيير حظيرة السيارات: البطاقة والآجال والتخصيص والصيانة (دليل)', FLEET_POST], ['نقل البضائع: الرحلات والتسبيقات والعودة فارغة والهامش (دليل)', FREIGHT_POST], ['الوقود: القراءات والاستهلاك والصيانة بالكيلومتر (دليل)', FUEL_POST], ['جولات التوصيل: المناطق والحمولة وترتيب المواقف (دليل)', ROUTES_POST], ['نقل المسافرين: التذاكر والقابض والطرود (دليل)', PASSENGER_POST], ['تتبع المركبات بـ GPS', '/suivi-gps-vehicules-algerie/'], ['برامج كراء السيارات', '/logiciels-location-voiture-algerie/'], ['برامج الصيانة (GMAO)', '/logiciels-gmao-algerie/'], ['برامج التوزيع', '/logiciels-distribution-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-gestion-parc-automobile-transport-algerie" content={CONTENT} items={FLEET_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
