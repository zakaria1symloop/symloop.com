// Verified dataset: transport apps and sites in Algeria (train, city and intercity bus, metro, tram, air, sea,
// carpooling, freight). Taxi/VTC, parcel delivery and vehicle rental have their own pages.
//
// Selection rule (published on the page): (a) the site or store page opened without login on VERIFIED_ON and
// states that it serves transport in Algeria, with the network, city or routes; (b) a 2026 date, other than a
// copyright year, was read on a store listing, notice or terms page; (c) a publisher is shown; (d) at least two
// functions are described, or the operator itself publishes it.
// official: published by the operator; independent: states it is not affiliated with operators. Individuals are
// shown by store name only, never by personal name. No prices, ratings, counts or ranking.
// Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const TRANSPORT = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: '9itari', by: '9itari', url: 'https://9itari.vercel.app/fr', focus: 'train', services: ['independent', 'timetable', 'map', 'android', 'ios'],
    note: { fr: 'Horaires des trains de grandes lignes et de banlieue, dans l’application.', en: 'Timetables of long-distance and suburban trains, in the app.', ar: 'مواقيت قطارات الخطوط الطويلة والضواحي داخل التطبيق.' } },
  { name: 'Air Algérie', by: 'Air Algérie', url: 'https://airalgerie.dz/', focus: 'airsea', services: ['official', 'timetable', 'ticket', 'pay', 'android', 'ios', 'web'],
    note: { fr: 'Vols et billets ; indique Edahabia et CIB pour les départs d’Algérie.', en: 'Flights and tickets; states Edahabia and CIB for departures from Algeria.', ar: 'رحلات وتذاكر؛ ويذكر الذهبية و CIB للمغادرات من الجزائر.' } },
  { name: 'Alger Go', by: 'AlReDevelop', url: 'https://play.google.com/store/apps/details?id=com.algiers.transit', focus: 'planner', services: ['map', 'planner', 'android'],
    note: { fr: 'Transport public de la wilaya d’Alger ; indique une consultation sans connexion.', en: 'Public transport in Algiers Province; states offline viewing.', ar: 'النقل العمومي في ولاية الجزائر؛ ويذكر الاطلاع دون اتصال.' } },
  { name: 'Algérie Ferries', by: 'ENTMV', url: 'https://algerieferries.com/', focus: 'airsea', services: ['official', 'ticket', 'web'],
    note: { fr: 'Traversées de passagers et de véhicules ; l’outil de réservation n’a pas été lu.', en: 'Crossings for passengers and vehicles; the booking tool was not read.', ar: 'رحلات بحرية للركاب والمركبات؛ ولم تُقرأ أداة الحجز.' } },
  { name: 'CAMIO', by: 'CAMIO LLC', url: 'https://play.google.com/store/apps/details?id=com.camio.camioapp', focus: 'freight', services: ['load', 'live', 'account', 'android', 'ios'],
    note: { fr: 'Place de marché entre chargeurs et transporteurs de marchandises.', en: 'Marketplace between shippers and goods carriers.', ar: 'منصة تجمع أصحاب البضائع والناقلين.' } },
  { name: 'El Metro', by: 'SEMA (Métro d’Alger)', url: 'https://play.google.com/store/apps/details?id=dz.sema.qrcode', focus: 'urban', services: ['official', 'ticket', 'pay', 'android', 'ios'],
    note: { fr: 'Application de l’exploitant du métro d’Alger : achat de billets et QR code.', en: 'App of the Algiers metro operator: ticket purchase and QR code.', ar: 'تطبيق مشغل مترو الجزائر: شراء التذاكر ورمز QR.' } },
  { name: 'Etus Biskra Bus (Mowasalati)', by: 'DevCloud', url: 'https://play.google.com/store/apps/details?id=biskra.routes.devcloud', focus: 'urban', services: ['timetable', 'live', 'ticket', 'map', 'android'],
    note: { fr: 'Bus de Biskra : position, horaires et carte à QR code ; publiée par un éditeur de logiciels.', en: 'Buses in Biskra: position, timetables and QR card; published by a software vendor.', ar: 'حافلات بسكرة: الموقع والمواقيت وبطاقة QR؛ ينشره ناشر برمجيات.' } },
  { name: 'ETUS Bus', by: 'FindApply', url: 'https://play.google.com/store/apps/details?id=dz.etu.bus', focus: 'urban', services: ['live', 'map', 'android'],
    note: { fr: 'Lignes et arrêts de plusieurs villes ; indique une position en direct pour Constantine, Oran, Tiaret, Jijel et Mila. L’éditeur n’est pas un ETUS.', en: 'Lines and stops of several cities; states live positions for Constantine, Oran, Tiaret, Jijel and Mila. The publisher is not an ETUS.', ar: 'خطوط ومواقف عدة مدن؛ ويذكر الموقع المباشر لقسنطينة ووهران وتيارت وجيجل وميلة. والناشر ليس مؤسسة ETUS.' } },
  { name: 'Etus Mila', by: 'DevCloud', url: 'https://play.google.com/store/apps/details?id=dz.milabus.com', focus: 'urban', services: ['independent', 'live', 'map', 'android'],
    note: { fr: 'Position des bus de Mila ; indique ne pas être une application officielle.', en: 'Position of buses in Mila; states it is not an official app.', ar: 'موقع حافلات ميلة؛ ويذكر أنه ليس تطبيقاً رسمياً.' } },
  { name: 'eTWASSEL', by: 'SETRAM', url: 'https://play.google.com/store/apps/details?id=dz.setram.AppEtwassel', focus: 'urban', services: ['official', 'timetable', 'ticket', 'pay', 'map', 'android', 'ios'],
    note: { fr: 'Application de l’exploitant des tramways : horaires, stations et paiement d’abonnement en ligne.', en: 'App of the tramway operator: timetables, stations and online subscription payment.', ar: 'تطبيق مشغل الترامواي: مواقيت ومحطات ودفع الاشتراك عبر الإنترنت.' } },
  { name: 'MAHATATI', by: 'SOGRAL', url: 'https://play.google.com/store/apps/details?id=com.sogral.mobile', focus: 'intercity', services: ['official', 'timetable', 'ticket', 'pay', 'map', 'android', 'ios'],
    note: { fr: 'Application de la société des gares routières : départs de bus entre wilayas et billets ; indique le paiement par CIB et Edahabia.', en: 'App of the bus station company: intercity bus departures and tickets; states payment by CIB and Edahabia.', ar: 'تطبيق شركة محطات الحافلات: رحلات بين الولايات وتذاكر؛ ويذكر الدفع بـ CIB والذهبية.' } },
  { name: 'Massar', by: 'Massar', url: 'https://play.google.com/store/apps/details?id=dz.massar.ys', focus: 'urban', services: ['independent', 'timetable', 'live', 'map', 'android'],
    note: { fr: 'Bus sur la carte et heure à l’arrêt ; la seule ville indiquée est Cheria (Tébessa).', en: 'Buses on the map and arrival at the stop; the only city stated is Cheria (Tébessa).', ar: 'الحافلات على الخريطة ووقت الوصول إلى الموقف؛ والمدينة الوحيدة المذكورة هي الشريعة (تبسة).' } },
  { name: 'Nroho', by: 'SADEEM Informatique', url: 'https://www.nroho.net/fr/products/covoiturage/', focus: 'carpool', services: ['ticket', 'android', 'ios', 'web'],
    note: { fr: 'Covoiturage ; l’éditeur propose aussi un logiciel de transport du personnel.', en: 'Carpooling; the publisher also offers staff transport software.', ar: 'مشاركة السيارات؛ ويعرض الناشر أيضاً برنامجاً لنقل العمال.' } },
  { name: 'Open Tregna', by: 'Cyber Wahraniya', url: 'https://play.google.com/store/apps/details?id=com.open.tregna', focus: 'planner', services: ['independent', 'map', 'planner', 'android'],
    note: { fr: 'Itinéraires dans plusieurs villes, dont Alger, Oran, Constantine, Sétif et Béjaïa ; ne garantit pas les horaires.', en: 'Routes in several cities, including Algiers, Oran, Constantine, Sétif and Béjaïa; does not guarantee schedules.', ar: 'مسارات في عدة مدن منها الجزائر ووهران وقسنطينة وسطيف وبجاية؛ ولا يضمن المواقيت.' } },
  { name: 'Rekba', by: 'Rekba', url: 'https://rekba-landing.web.app/', focus: 'planner', services: ['independent', 'timetable', 'live', 'map', 'planner', 'android', 'ios'],
    note: { fr: 'Bus, trains, tram et métro à Alger, et trains dans le pays ; la position du train est partagée par des voyageurs.', en: 'Buses, trains, tram and metro in Algiers, and trains nationwide; train position is shared by riders.', ar: 'حافلات وقطارات وترامواي ومترو في الجزائر العاصمة، وقطارات في البلاد؛ وموقع القطار يشاركه الركاب.' } },
  { name: 'TANAKOLI Etus Guelma', by: 'CleverSoft', url: 'https://play.google.com/store/apps/details?id=com.cleversoft.tanakoli', focus: 'urban', services: ['live', 'ticket', 'map', 'account', 'android'],
    note: { fr: 'Bus de Guelma : position, lignes et recharge d’une carte de transport ; publiée par un éditeur de logiciels.', en: 'Buses in Guelma: position, lines and transport card top-up; published by a software vendor.', ar: 'حافلات قالمة: الموقع والخطوط وشحن بطاقة النقل؛ ينشره ناشر برمجيات.' } },
  { name: 'Taslim', by: 'Taslim', url: 'https://taslim.dz/', focus: 'freight', services: ['load', 'ticket', 'account', 'android', 'web'],
    note: { fr: 'Transport de marchandises à la demande ; un compte d’entreprise est proposé.', en: 'On-demand goods transport; a company account is offered.', ar: 'نقل البضائع عند الطلب؛ ويُعرض حساب للمؤسسات.' } },
  { name: 'TAYRA', by: 'TAYRA', url: 'https://tayradz.com/', focus: 'carpool', services: ['ticket', 'account', 'android', 'web'],
    note: { fr: 'Covoiturage entre particuliers ; demande une pièce d’identité avant de réserver.', en: 'Carpooling between individuals; asks for an identity document before booking.', ar: 'مشاركة السيارات بين الأفراد؛ ويطلب وثيقة هوية قبل الحجز.' } },
  { name: 'TrakiBus', by: 'trakibus', url: 'https://www.trakibus.com/', focus: 'urban', services: ['timetable', 'live', 'map', 'android', 'ios'],
    note: { fr: 'Transport urbain à Oran ; indique des horaires à titre indicatif et le suivi « quand il est disponible ».', en: 'Urban transport in Oran; states indicative times and tracking “when available”.', ar: 'النقل الحضري في وهران؛ مواقيت للاستدلال وتتبع «عند توفره».' } },
  { name: 'Tramwayn', by: 'Tramwayn', url: 'https://tramwayn.com/fr', focus: 'planner', services: ['independent', 'timetable', 'live', 'map', 'planner', 'android', 'ios'],
    note: { fr: 'Transport public alimenté par ses utilisateurs ; prévient que ses données peuvent être incomplètes.', en: 'Public transport fed by its users; warns that its data may be incomplete.', ar: 'نقل عمومي يغذيه مستخدموه؛ وينبه إلى أن بياناته قد تكون ناقصة.' } },
  { name: 'TruckyDZ', by: 'SARL TRUCKY DZ', url: 'https://www.truckydz.com/', focus: 'freight', services: ['load', 'live', 'ticket', 'account', 'android', 'ios', 'web'],
    note: { fr: 'Réservation de camion et offres de fret entre expéditeurs, chauffeurs et sociétés.', en: 'Truck booking and freight offers between shippers, drivers and companies.', ar: 'حجز شاحنات وعروض شحن بين المرسلين والسائقين والشركات.' } },
  { name: 'Twassalni', by: 'Linoa Technologie EURL', url: 'https://www.twassalni.com/', focus: 'carpool', services: ['ticket', 'android', 'web'],
    note: { fr: 'Covoiturage sur le territoire ; la fiche de l’application cite aussi des villes d’autres pays.', en: 'Carpooling nationwide; the app listing also names cities in other countries.', ar: 'مشاركة السيارات عبر الوطن؛ وتذكر صفحة التطبيق أيضاً مدناً في بلدان أخرى.' } },
  { name: 'Wahran Transport', by: 'Cyber Wahraniya', url: 'https://play.google.com/store/apps/details?id=com.wahrantransport.app', focus: 'urban', services: ['independent', 'map', 'planner', 'android'],
    note: { fr: 'Lignes, arrêts et itinéraires à Oran.', en: 'Lines, stops and routes in Oran.', ar: 'خطوط ومواقف ومسارات في وهران.' } },
  { name: 'Wasly', by: 'Code-it', url: 'https://wasly.app/fr', focus: 'planner', services: ['independent', 'timetable', 'map', 'planner', 'android', 'ios'],
    note: { fr: 'Itinéraires en métro, tram, bus, train et téléphérique ; le réseau de bus couvert dépend de la ville.', en: 'Routes by metro, tram, bus, train and cable car; bus coverage depends on the city.', ar: 'مسارات بالمترو والترامواي والحافلة والقطار والتلفريك؛ وتغطية الحافلات حسب المدينة.' } },
  { name: 'Win rah train', url: 'https://play.google.com/store/apps/details?id=dz.winrah.trainradar', focus: 'train', services: ['independent', 'timetable', 'live', 'map', 'android'],
    note: { fr: 'Trains de banlieue autour d’Alger ; distingue la position partagée de la position estimée.', en: 'Commuter trains around Algiers; separates shared positions from estimated ones.', ar: 'قطارات الضواحي حول الجزائر العاصمة؛ ويميز الموقع المشارَك من الموقع المقدَّر.' } },
  { name: 'WinTrain', by: 'EasyLabsDev', url: 'https://play.google.com/store/apps/details?id=com.easylabsdev.wintrain', focus: 'train', services: ['independent', 'timetable', 'live', 'map', 'android'],
    note: { fr: 'Horaires, gares et position des trains ; la source de la position n’est pas indiquée.', en: 'Timetables, stations and train position; the source of the position is not stated.', ar: 'مواقيت ومحطات وموقع القطارات؛ ومصدر الموقع غير مذكور.' } },
  { name: 'Youshir', by: 'THEAZSHOW', url: 'https://play.google.com/store/apps/details?id=com.youshir.app', focus: 'train', services: ['timetable', 'live', 'map', 'android'],
    note: { fr: 'Horaires et avancée du train à partir de positions partagées par des utilisateurs.', en: 'Timetables and train progress from positions shared by users.', ar: 'مواقيت وتقدم القطار انطلاقاً من مواقع يشاركها المستخدمون.' } },
];
