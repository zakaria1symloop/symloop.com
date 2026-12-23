// Verified dataset: online booking sites and apps for services in Algeria (coach, events, stays,
// health appointments, beauty, restaurants).
//
// Selection rule (published on the page): (a) the platform's own site, or its publisher's store page,
// describes online booking for services in Algeria; (b) the category is clear; (c) a dated sign of
// activity in 2026 (event, article or app update), not just a footer year; (d) a legal, about,
// terms or contact page that opens. Symloop is listed in addition: it publishes the page, builds
// booking platforms and takes no bookings.
//
// No prices, counts, ratings or personal data. Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-02';
const PLAY = 'https://play.google.com/store/apps/details?id=';

export const BOOKING = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', city: 'alger', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Ne prend pas de réservations : société de logiciel à Alger et à Sétif qui construit des plateformes web, des applications iOS et Android et des logiciels sur mesure. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Takes no bookings: a software company in Algiers and Sétif that builds web platforms, iOS and Android apps and custom software. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'لا تستقبل حجوزات: شركة برمجيات في الجزائر العاصمة وسطيف تبني منصات ويب وتطبيقات iOS و Android وبرمجيات على المقاس. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'Algérie Docto', url: 'https://algerie-docto.com/', focus: 'health', services: ['android', 'ios'], activity: PLAY + 'com.algeriedocto.app',
    note: { fr: 'Recherche de professionnels de santé par spécialité et wilaya, et rendez-vous en ligne lorsque le professionnel le propose.', en: 'Search for health professionals by specialty and wilaya, and online appointments where the professional offers them.', ar: 'بحث عن مهنيي الصحة حسب التخصص والولاية، ومواعيد عبر الإنترنت حين يقترحها المهني.' } },
  { name: 'Algérie Tourisme', url: 'https://algerietourism.com/', focus: 'stay', services: ['cib', 'android', 'ios'], activity: PLAY + 'com.algerietourism.app',
    note: { fr: 'Marketplace de logements, voitures, excursions, activités et restaurants en Algérie ; son site cite CIB et Edahabia.', en: 'Marketplace for accommodation, cars, excursions, activities and restaurants in Algeria; its site mentions CIB and Edahabia.', ar: 'سوق للإقامات والسيارات والرحلات والأنشطة والمطاعم في الجزائر؛ ويذكر موقعها CIB و Edahabia.' } },
  { name: 'BookInDZ', url: 'https://bookindz.com/', city: 'bejaia', focus: 'stay', services: ['android', 'ios'], activity: PLAY + 'com.loc.bookindz',
    note: { fr: 'Application pour réserver un logement, une voiture ou une activité ; le site la présente et renvoie aux stores.', en: 'App to book accommodation, a car or an activity; the site presents it and links to the stores.', ar: 'تطبيق لحجز إقامة أو سيارة أو نشاط؛ يعرضه الموقع ويحيل إلى المتاجر.' } },
  { name: 'Darbooking', url: 'https://www.darbooking.com/', focus: 'stay', services: ['android'], activity: PLAY + 'co.median.android.yedpokx',
    note: { fr: 'Réservation d’hôtels et de résidences meublées en Algérie ; l’accueil affiche aussi des voitures et des vols.', en: 'Booking of hotels and furnished residences in Algeria; the homepage also shows cars and flights.', ar: 'حجز فنادق وإقامات مفروشة في الجزائر؛ وتعرض الصفحة الرئيسية أيضاً سيارات ورحلات جوية.' } },
  { name: 'Dz Appart', url: 'https://dzappart.app/', focus: 'stay', services: ['android', 'ios'], activity: PLAY + 'app.dzappart.dzappart',
    note: { fr: 'Application qui met en relation voyageurs et hôtes pour réserver un appartement, un studio, un chalet ou une villa.', en: 'App connecting travellers and hosts to book an apartment, studio, chalet or villa.', ar: 'تطبيق يربط المسافرين بالمضيفين لحجز شقة أو استوديو أو شاليه أو فيلا.' } },
  { name: 'kayIN', url: 'https://www.kayinapp.com/', focus: 'beauty', services: ['onsite', 'restaurant', 'android', 'ios'], activity: PLAY + 'com.kayin.app',
    note: { fr: 'Réservation de coiffure, beauté, spa et loisirs en Algérie ; sa fiche Google Play cite aussi les restaurants.', en: 'Booking of hair, beauty, spa and leisure in Algeria; its Google Play page also mentions restaurants.', ar: 'حجز الحلاقة والتجميل والسبا والترفيه في الجزائر؛ وتذكر صفحته على Google Play المطاعم أيضاً.' } },
  { name: 'MAHATATI', by: 'SOGRAL', url: 'https://play.google.com/store/apps/details?id=com.sogral.mobile', focus: 'coach', services: ['cib', 'android', 'ios'], activity: PLAY + 'com.sogral.mobile',
    note: { fr: 'Sa fiche Google Play la présente comme l’application officielle de SOGRAL : recherche de départs entre wilayas, réservation de billets et paiement par carte CIB ou Edahabia.', en: 'Its Google Play page presents it as SOGRAL’s official app: search for departures between wilayas, ticket booking and payment by CIB or Edahabia card.', ar: 'تقدمه صفحته على Google Play على أنه التطبيق الرسمي لـ SOGRAL: البحث عن الرحلات بين الولايات، حجز التذاكر والدفع ببطاقة CIB أو Edahabia.' } },
  { name: 'Maw3id', url: 'https://maw3id.net/', focus: 'beauty', services: ['health', 'android', 'ios'], activity: 'https://blog.maw3id.net/',
    note: { fr: 'Prise de rendez-vous avec des salons, des instituts, des cliniques et des cabinets en Algérie.', en: 'Appointment booking with salons, beauty institutes, clinics and offices in Algeria.', ar: 'حجز مواعيد مع الصالونات ومعاهد التجميل والعيادات والمكاتب في الجزائر.' } },
  { name: 'Mida', url: 'https://www.mida-food.com/', focus: 'restaurant', services: ['android', 'ios'], activity: PLAY + 'com.midadz.app',
    note: { fr: 'Le site s’adresse aux restaurants ; la réservation d’une table se fait dans l’application.', en: 'The site addresses restaurants; tables are booked in the app.', ar: 'يتوجه الموقع إلى المطاعم؛ ويتم حجز الطاولة في التطبيق.' } },
  { name: 'Namlatic', url: 'https://hotel.namlatic.com/fr', focus: 'stay', services: ['ios'], activity: 'https://apps.apple.com/dz/app/namlatic-booking/id1576382422',
    note: { fr: 'Se présente comme une plateforme de réservation d’hôtels en ligne.', en: 'Presents itself as an online hotel booking platform.', ar: 'تقدم نفسها كمنصة حجز فنادق عبر الإنترنت.' } },
  { name: 'Sacoddo', url: 'https://sacoddo.com/', focus: 'stay', services: ['cib', 'android', 'ios'], activity: PLAY + 'com.sacoddo.app',
    note: { fr: 'Hébergements de courte durée et activités en Algérie ; ses pages citent le paiement CIB et Edahabia.', en: 'Short-term accommodation and activities in Algeria; its pages mention CIB and Edahabia payment.', ar: 'إقامات قصيرة المدة وأنشطة في الجزائر؛ وتذكر صفحاتها الدفع بـ CIB و Edahabia.' } },
  { name: 'Salon DZ', url: 'https://salondz.com/', focus: 'beauty', services: ['android', 'ios'], activity: PLAY + 'dz.salondz.app',
    note: { fr: 'Réservation en ligne d’un coiffeur, d’un barbier ou d’un institut de beauté en Algérie.', en: 'Online booking of a hairdresser, barber or beauty institute in Algeria.', ar: 'حجز حلاق أو صالون أو معهد تجميل عبر الإنترنت في الجزائر.' } },
  { name: 'SIHHATECH', url: 'https://sihhatech.com/', focus: 'health', services: ['android'], activity: PLAY + 'com.sihhatech.mobile',
    note: { fr: 'Recherche d’un médecin et rendez-vous en ligne ; sa fiche Google Play cite aussi la téléconsultation et les soins à domicile.', en: 'Doctor search and online appointments; its Google Play page also mentions teleconsultation and home care.', ar: 'بحث عن طبيب ومواعيد عبر الإنترنت؛ وتذكر صفحتها على Google Play أيضاً الاستشارة عن بعد والعلاج المنزلي.' } },
  { name: 'Tabib', url: 'https://www.t-tabib.dz/', city: 'bejaia', focus: 'health', services: ['android', 'ios'], activity: PLAY + 'dz.tabib.patient',
    note: { fr: 'Recherche d’un professionnel de santé par spécialité ou ville, disponibilités et réservation d’un créneau.', en: 'Search for a health professional by specialty or city, availability and slot booking.', ar: 'بحث عن مهني صحة حسب التخصص أو المدينة، والأوقات المتاحة وحجز موعد.' } },
  { name: 'TickDZ', url: 'https://tickdz.com/', city: 'blida', focus: 'event', services: ['cib', 'android', 'ios'], activity: PLAY + 'com.tickdz.app',
    note: { fr: 'Réservation de places pour des événements partout en Algérie, paiement CIB ou Edahabia et billet QR à l’entrée.', en: 'Booking of places for events across Algeria, CIB or Edahabia payment and a QR ticket at the door.', ar: 'حجز أماكن للفعاليات في كل الجزائر، دفع بـ CIB أو Edahabia وتذكرة QR عند الدخول.' } },
  { name: 'Waqqti', url: 'https://www.waqqti.com/', focus: 'beauty', services: ['ios'], activity: 'https://apps.apple.com/dz/app/waqqti/id6839422629',
    note: { fr: 'Réservation beauté en ligne en Algérie, avec un annuaire de salons.', en: 'Online beauty booking in Algeria, with a salon directory.', ar: 'حجز مواعيد التجميل عبر الإنترنت في الجزائر، مع دليل صالونات.' } },
  { name: 'wintbat', url: 'https://wintbat.com/', city: 'alger', focus: 'stay', services: ['onsite', 'android', 'ios'], activity: 'https://wintbat.com/blog',
    note: { fr: 'Logements, voitures et expériences ; sa fiche Google Play indique un contact direct avec l’hôte et aucun paiement en ligne.', en: 'Accommodation, cars and experiences; its Google Play page states direct contact with the host and no online payment.', ar: 'إقامات وسيارات وتجارب؛ وتذكر صفحتها على Google Play الاتصال المباشر بالمضيف وعدم وجود دفع عبر الإنترنت.' } },
  { name: 'Zayna', url: 'https://zaynadz.com/', focus: 'beauty', services: ['android', 'ios'], activity: PLAY + 'com.rb.zayna',
    note: { fr: 'Application de prise de rendez-vous en ligne dans les salons de beauté et de coiffure.', en: 'App for booking appointments online at beauty and hair salons.', ar: 'تطبيق لحجز المواعيد عبر الإنترنت في صالونات التجميل والحلاقة.' } },
  { name: 'ZinLook', url: 'https://www.zinlook.com/fr', city: 'alger', focus: 'beauty', services: ['onsite', 'android', 'ios'], activity: PLAY + 'com.zinlook.mobile',
    note: { fr: 'Réservation de rendez-vous beauté et bien-être en Algérie : coiffure, barbier, onglerie, esthétique et spa.', en: 'Booking of beauty and wellness appointments in Algeria: hair, barber, nails, aesthetics and spa.', ar: 'حجز مواعيد التجميل والعافية في الجزائر: حلاقة، حلاق رجالي، أظافر، عناية وسبا.' } },
];

// a page needed for the check did not open on VERIFIED_ON (not a judgement on the platform)
export const UNREAD = ['Tadkirati', 'Hora', 'Coiffe-DZ', 'Daaem', 'bookotil'];
