// Verified dataset: health apps and platforms for patients in Algeria (find a doctor and book an
// appointment, consultation at a distance, care at home, medicines and pharmacies, follow-up with a
// doctor).
//
// Selection rule (published on the page), applied to every entry except Symloop: (a) the app's own
// site, or its Google Play or App Store page, loads on VERIFIED_ON; (b) that page presents the app
// first as a health service for patients in Algeria and states a link with Algeria; (c) a dated
// sign of activity in 2026 can be read (app update or dated post), not just a footer year.
// `url` is the page read for (a) and (b); `store` lists the store pages read; `activity` is the
// page where the date in `updated` was read. For App Store apps that is Apple's public lookup
// data for the Algerian store, which gives the year the store page leaves out. Google Play pages
// did not open for our reading tool on VERIFIED_ON: an app that could only be dated on Google
// Play is not counted (see UNDATED).
//
// What a page does not state is left out. No prices, no user, download or doctor counts, no
// ratings, no personal data, no medical or legal statement. Symloop is listed in addition: it
// publishes the page, builds such apps to order and is not counted.
// To correct or add an entry: contact@symloop.com.
//
// focus:    builder (Symloop, listed in addition) | doctors (find a doctor, book) |
//           online (sessions at a distance) | home (care and tests at home) |
//           medicines (medicines and pharmacies) | followup (follow-up of a condition with a doctor)
// services: booking (online appointment), search (by specialty and wilaya or city),
//           teleconsult (consultation at a distance: video, audio or text), home (care or tests
//           at home), lab (laboratories or lab tests), pharmacy (find a pharmacy), medicines
//           (medicine search or information), records (medical documents or prescriptions in the
//           app), queue (queue ticket at a distance), reminders, followup (readings shared with a
//           doctor), android, ios (as the site or the store page states)

export const VERIFIED_ON = '2026-12-23';
const APPLE = 'https://apps.apple.com/dz/app/';
const LOOKUP = 'https://itunes.apple.com/lookup?country=dz&id=';

export const HEALTH_APPS = [
  { name: 'Symloop', url: 'https://symloop.com/services/mobile/', city: 'alger', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Ne publie pas d’application médicale : société de logiciel à Alger et à Sétif qui construit à la commande des applications iOS et Android, des plateformes web, des SaaS, des logiciels sur mesure et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés, note de 5,0 sur Clutch.', en: 'Publishes no medical app: a software company in Algiers and Sétif that builds iOS and Android apps, web platforms, SaaS, custom software and AI systems to order. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered, rated 5.0 on Clutch.', ar: 'لا تنشر أي تطبيق طبي: شركة برمجيات في الجزائر العاصمة وسطيف تبني حسب الطلب تطبيقات iOS و Android ومنصات ويب ومنصات SaaS وبرمجيات على المقاس وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، أكثر من 100 مشروع مسلَّم، وتقييم 5.0 على Clutch.' } },
  { name: 'Algérie Docto', url: 'https://algerie-docto.com/', focus: 'doctors', services: ['search', 'booking', 'medicines', 'android', 'ios'],
    store: [APPLE + 'alg%C3%A9rie-docto/id6803615991'], activity: LOOKUP + '6803615991', updated: '2026-11-02',
    note: { fr: 'Recherche de professionnels de santé par spécialité et wilaya, rendez-vous en ligne lorsque le professionnel le propose ou contact du cabinet par WhatsApp ; le site a aussi un catalogue de médicaments.', en: 'Search for health professionals by specialty and wilaya, online appointments where the professional offers them or contact with the practice on WhatsApp; the site also has a medicines catalogue.', ar: 'بحث عن مهنيي الصحة حسب التخصص والولاية، وموعد عبر الإنترنت حين يقترحه المهني أو الاتصال بالعيادة عبر واتساب؛ ويضم الموقع أيضاً دليلاً للأدوية.' } },
  { name: 'Daaem', by: 'MANARA DIGITAL', url: 'https://daaemcare.com/', focus: 'doctors', services: ['search', 'booking', 'ios'],
    store: [APPLE + 'daaem-trouver-un-m%C3%A9decin/id6824314842'], activity: LOOKUP + '6824314842', updated: '2026-11-14',
    note: { fr: 'Recherche d’un médecin par spécialité, nom ou ville, filtre par wilaya, en liste ou sur carte ; rendez-vous dans l’application chez les médecins qui le proposent. Le site offre aussi un annuaire des médecins sans inscription.', en: 'Doctor search by specialty, name or city, filtered by wilaya, as a list or on a map; appointments in the app with doctors who offer them. The site also offers a doctor directory with no sign-up.', ar: 'بحث عن طبيب حسب التخصص أو الاسم أو المدينة، مع تصفية حسب الولاية، في قائمة أو على خريطة؛ وموعد داخل التطبيق لدى الأطباء الذين يقترحونه. ويقدّم الموقع أيضاً دليلاً للأطباء دون تسجيل.' } },
  { name: 'FarmaPlus', url: APPLE + 'farmaplus/id6813683979', focus: 'medicines', services: ['pharmacy', 'medicines', 'ios'],
    store: [APPLE + 'farmaplus/id6813683979'], activity: LOOKUP + '6813683979', updated: '2026-11-29',
    note: { fr: 'Sa fiche App Store la présente comme conçue pour les utilisateurs en Algérie : recherche de pharmacies et informations sur les médicaments disponibles.', en: 'Its App Store page presents it as designed for users in Algeria: pharmacy search and information on available medicines.', ar: 'تقدّمه صفحته على App Store على أنه مصمَّم للمستخدمين في الجزائر: البحث عن الصيدليات ومعلومات عن الأدوية المتوفرة.' } },
  { name: 'Nafsia Clinic', url: 'https://nafsiaclinic.com/', focus: 'online', services: ['booking', 'teleconsult', 'android', 'ios'],
    store: [APPLE + 'nafsia-clinic/id6743121072'], activity: LOOKUP + '6743121072', updated: '2026-12-17',
    note: { fr: 'Séances de soutien psychologique à distance avec des spécialistes algériens, par vidéo, audio ou texte selon le spécialiste ; choix du spécialiste et du créneau, et paiement par carte CIB ou Edahabia lorsque l’option s’affiche.', en: 'Psychological support sessions at a distance with Algerian specialists, by video, audio or text depending on the specialist; choice of specialist and slot, and payment by CIB or Edahabia card when the option is shown.', ar: 'جلسات دعم نفسي عن بعد مع مختصين جزائريين، بالفيديو أو الصوت أو الكتابة حسب المختص؛ اختيار المختص والموعد، والدفع ببطاقة CIB أو Edahabia حين يظهر هذا الخيار.' } },
  { name: 'Tabib', url: 'https://www.t-tabib.dz/', city: 'bejaia', focus: 'doctors', services: ['search', 'booking', 'teleconsult', 'pharmacy', 'records', 'reminders', 'android', 'ios'],
    store: [APPLE + 'tabib-rdv-m%C3%A9decin-alg%C3%A9rie/id6818275776'], activity: LOOKUP + '6818275776', updated: '2026-12-08',
    note: { fr: 'Recherche d’un médecin par spécialité, lieu et disponibilité, rendez-vous pour soi ou pour un proche et rappel la veille ; sa fiche App Store cite aussi les pharmacies de garde, les documents médicaux et la consultation vidéo.', en: 'Doctor search by specialty, place and availability, appointments for yourself or a relative and a reminder the day before; its App Store page also mentions on-duty pharmacies, medical documents and video consultation.', ar: 'بحث عن طبيب حسب التخصص والمكان والأوقات المتاحة، وموعد للنفس أو لقريب مع تذكير قبل يوم؛ وتذكر صفحته على App Store أيضاً صيدليات المناوبة والوثائق الطبية والاستشارة بالفيديو.' } },
  { name: 'Tabibi Med', url: APPLE + 'tabibi-med/id6815837811', focus: 'doctors', services: ['booking', 'teleconsult', 'ios'],
    store: [APPLE + 'tabibi-med/id6815837811'], activity: LOOKUP + '6815837811', updated: '2026-12-19',
    note: { fr: 'Sa fiche App Store la présente comme une plateforme de santé en Algérie : les patients y prennent rendez-vous avec des professionnels de santé, consultent à distance et suivent leur bien-être.', en: 'Its App Store page presents it as a health platform in Algeria: patients book appointments with health professionals, consult at a distance and track their well-being.', ar: 'تقدّمها صفحتها على App Store كمنصة صحية في الجزائر: يحجز فيها المرضى مواعيد مع مهنيي الصحة، ويستشيرون عن بعد ويتابعون حالتهم.' } },
  { name: 'Tahalile', url: APPLE + 'tahalile/id6804283291', focus: 'home', services: ['home', 'lab', 'ios'],
    store: [APPLE + 'tahalile/id6804283291'], activity: LOOKUP + '6804283291', updated: '2026-11-09',
    note: { fr: 'Services médicaux à domicile en Algérie selon sa fiche App Store : demande d’analyses avec prélèvement à domicile, soins infirmiers et visite d’un médecin, avec le suivi de chaque demande.', en: 'Medical services at home in Algeria according to its App Store page: lab tests with sample collection at home, nursing care and a doctor’s visit, with tracking of each request.', ar: 'خدمات طبية في المنزل في الجزائر حسب صفحته على App Store: طلب تحاليل مع أخذ العينات في المنزل، وعلاجات تمريضية وزيارة طبيب، مع متابعة كل طلب.' } },
  { name: 'Wasfa', by: 'AVALON LABS', url: APPLE + 'wasfa/id6761531777', focus: 'medicines', services: ['medicines', 'pharmacy', 'ios'],
    store: [APPLE + 'wasfa/id6761531777'], activity: LOOKUP + '6761531777', updated: '2026-12-22',
    note: { fr: 'Photo de l’ordonnance envoyée aux pharmacies partenaires proches, réponses sur la disponibilité des médicaments et réservation avec un code à présenter en pharmacie ; sa fiche indique une couverture de toute l’Algérie.', en: 'A photo of the prescription is sent to nearby partner pharmacies, which reply on medicine availability, and the medicines are reserved with a code shown at the pharmacy; its page states coverage of all of Algeria.', ar: 'تُرسَل صورة الوصفة إلى الصيدليات الشريكة القريبة فتردّ بتوفّر الأدوية، ثم تُحجز الأدوية برمز يُقدَّم في الصيدلية؛ وتذكر صفحته تغطية كل الجزائر.' } },
  { name: 'Yadoct', url: 'https://yadoct.com/', focus: 'doctors', services: ['search', 'booking', 'queue', 'teleconsult', 'records', 'pharmacy', 'lab', 'reminders', 'android', 'ios'],
    store: [APPLE + 'yadoct/id6807871801'], activity: LOOKUP + '6807871801', updated: '2026-12-03',
    note: { fr: 'Recherche d’un médecin en Algérie et rendez-vous en ligne, ticket de file d’attente à distance avec suivi du tour, consultation vidéo ; sa fiche App Store cite aussi les ordonnances et documents dans l’application, les pharmacies de garde et les laboratoires.', en: 'Doctor search in Algeria and online appointments, a queue ticket at a distance with live tracking of your turn, video consultation; its App Store page also mentions prescriptions and documents in the app, on-duty pharmacies and laboratories.', ar: 'بحث عن طبيب في الجزائر وموعد عبر الإنترنت، وتذكرة طابور عن بعد مع متابعة الدور، واستشارة بالفيديو؛ وتذكر صفحته على App Store أيضاً الوصفات والوثائق داخل التطبيق وصيدليات المناوبة والمخابر.' } },
];

// Health apps whose service was described but for which no 2026 activity date could be read on
// VERIFIED_ON (Google Play page did not open for our tool, no App Store page, no dated post).
export const UNDATED = ['Beesiha', 'DZDOC', 'eSiha', 'eTabib', 'SIHHATECH'];
